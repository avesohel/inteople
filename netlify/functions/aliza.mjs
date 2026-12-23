/**
 * Saved progress for the study planner at /sites/edu/aliza (also served at
 * edu.inteople.com/aliza). One family PIN (4 or more digits, or a longer
 * password), set as ALIZA_PASSWORD in Netlify, signs a device in; the device
 * then keeps a signed token for 180 days. Wrong tries are limited: 5 from one
 * address lock it for 15 minutes, and 30 in a day lock sign-in for an hour.
 *
 *   POST /api/aliza/login        { password } -> { token }
 *   GET  /api/aliza/state        -> { days, syl, att }
 *   PUT  /api/aliza/day/<date>   { done: [...] }  ticks for one day
 *   PUT  /api/aliza/syl          { done: [...] }  syllabus checklist
 *   PUT  /api/aliza/plan         { plan: {...} }  weekly-plan changes and class tests
 *   POST /api/aliza/att          { ...attempt }   one quiz result
 *   GET  /api/aliza/rec          -> { records }   report cards, syllabus pages
 *   POST /api/aliza/rec          { title, note, day, file: { type, data } }
 *   GET  /api/aliza/rec/<id>/file
 *   DELETE /api/aliza/rec/<id>
 *
 * Progress is kept in a private Netlify Blobs store. Changing ALIZA_PASSWORD
 * signs every device out.
 */
import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { alizaStore } from "../lib/store.mjs";

const TOKEN_DAYS = 180;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9]{6,24}$/;
const ITEM = /^[a-z0-9-]{1,12}$/;
const FILE_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const MAX_FILE = 4 * 1024 * 1024;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
const fail = (status, message) => json({ error: message }, status);
const digest = (value) => createHash("sha256").update(value).digest();

/** Random signing key, created on first use and kept in the private store. */
async function tokenSecret(store) {
  await store.set("meta/token-secret", randomBytes(32).toString("hex"), {
    onlyIfNew: true,
  });
  return store.get("meta/token-secret");
}

/** The password is part of the signature, so a new password ends old tokens. */
const sign = (secret, password, expires) =>
  createHmac("sha256", secret)
    .update(`aliza/${expires}/${digest(password).toString("hex")}`)
    .digest("base64url");

async function issueToken(store, password) {
  const expires = Date.now() + TOKEN_DAYS * 864e5;
  return `${expires}.${sign(await tokenSecret(store), password, expires)}`;
}

async function signedIn(request, store, password) {
  const [scheme, token] = (request.headers.get("authorization") || "").split(
    " "
  );
  if (scheme !== "Bearer" || !token) return false;
  const [expires, signature] = token.split(".");
  if (!(Number(expires) > Date.now()) || !signature) return false;
  const expected = sign(await tokenSecret(store), password, Number(expires));
  return timingSafeEqual(digest(signature), digest(expected));
}

const cleanList = (list, pattern, max) =>
  Array.isArray(list) &&
  list.length <= max &&
  list.every((x) => pattern.test(x))
    ? list
    : null;

const text = (value, max) =>
  typeof value === "string" ? value.slice(0, max) : "";

/** Keeps only the fields the app writes, with size limits. */
// Weekly-plan changes: chapters taught in class now, chapters moved later,
// the day each chapter was finished, and class test dates.
const CH = /^\d{1,2}-\d{1,2}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
function cleanPlan(p) {
  if (!p || typeof p !== "object") return null;
  const now = cleanList(p.now || [], CH, 200);
  const later = cleanList(p.later || [], CH, 200);
  if (!now || !later) return null;
  const done = {};
  for (const [k, v] of Object.entries(p.done || {}).slice(0, 300))
    if (CH.test(k) && DAY.test(String(v))) done[k] = String(v);
  const tests = [];
  for (const t of Array.isArray(p.tests) ? p.tests.slice(0, 60) : []) {
    if (
      !t ||
      !DAY.test(String(t.d)) ||
      !Number.isInteger(t.g) ||
      t.g < 0 ||
      t.g > 20
    )
      continue;
    tests.push({
      id: String(t.id || "").slice(0, 24),
      d: String(t.d),
      g: t.g,
      note: String(t.note || "").slice(0, 120),
    });
  }
  return { now, later, done, tests };
}

function cleanAttempt(a) {
  if (!a || !ID.test(a.id) || !DATE.test(a.day)) return null;
  const wrong = Array.isArray(a.wrong) ? a.wrong.slice(0, 20) : [];
  return {
    id: a.id,
    at: text(a.at, 16),
    day: a.day,
    sub: text(a.sub, 4),
    ch: text(a.ch, 80),
    score: Math.max(0, Math.min(50, Number(a.score) || 0)),
    total: Math.max(0, Math.min(50, Number(a.total) || 0)),
    stars: Math.max(0, Math.min(3, Number(a.stars) || 0)),
    wr: {
      got: Math.max(0, Math.min(10, Number(a.wr?.got) || 0)),
      total: Math.max(0, Math.min(10, Number(a.wr?.total) || 0)),
    },
    wrong: wrong.map((w) => ({
      q: text(w.q, 240),
      a: text(w.a, 120),
      given: text(w.given, 120),
      o: Array.isArray(w.o) ? w.o.slice(0, 5).map((o) => text(o, 120)) : null,
      typed: w.typed ? 1 : 0,
      sub: text(w.sub, 4),
      ch: text(w.ch, 80),
      why: text(w.why, 400),
      fixed: w.fixed ? 1 : 0,
    })),
    learned: Math.max(0, Math.min(50, Number(a.learned) || 0)),
    right: Array.isArray(a.right)
      ? a.right.slice(0, 20).map((q) => text(q, 240))
      : undefined,
  };
}

async function readState(store) {
  const days = {};
  const att = [];
  const { blobs } = await store.list({ prefix: "days/" });
  for (const { key } of blobs) {
    const value = await store.get(key, { type: "json" });
    if (value && Array.isArray(value.done)) days[key.slice(5)] = value.done;
  }
  const attempts = await store.list({ prefix: "att/" });
  for (const { key } of attempts.blobs) {
    const value = await store.get(key, { type: "json" });
    if (value) att.push(value);
  }
  att.sort((x, y) => (x.at < y.at ? -1 : 1));
  const syl = (await store.get("syl", { type: "json" }))?.done || [];
  const plan = (await store.get("plan", { type: "json" })) || null;
  return { days, syl, att, plan };
}

async function listRecords(store) {
  const records = [];
  const { blobs } = await store.list({ prefix: "rec/" });
  for (const { key } of blobs) {
    if (!key.endsWith("/meta")) continue;
    const meta = await store.get(key, { type: "json" });
    if (meta) records.push(meta);
  }
  records.sort((x, y) => (x.added < y.added ? 1 : -1));
  return { records };
}

async function addRecord(store, body) {
  const title = text(body.title, 120).trim();
  const type = body.file?.type;
  const data = typeof body.file?.data === "string" ? body.file.data : "";
  if (!title || !FILE_TYPES.includes(type) || !data)
    return fail(400, "Add a title and a photo or PDF.");
  const bytes = Buffer.from(data, "base64");
  if (!bytes.length || bytes.length > MAX_FILE)
    return fail(413, "That file is too big. Try a photo instead.");
  const id = Date.now().toString(36) + randomBytes(4).toString("hex");
  const meta = {
    id,
    title,
    note: text(body.note, 300),
    day: DATE.test(body.day || "")
      ? body.day
      : new Date().toISOString().slice(0, 10),
    type,
    size: bytes.length,
    added: new Date().toISOString(),
  };
  await store.set(`rec/${id}/file`, bytes, { metadata: { type } });
  await store.setJSON(`rec/${id}/meta`, meta);
  return json({ ok: true, record: meta });
}

async function recordFile(store, id) {
  const meta = await store.get(`rec/${id}/meta`, { type: "json" });
  const file = await store.get(`rec/${id}/file`, { type: "arrayBuffer" });
  if (!meta || !file) return fail(404, "Not found.");
  return new Response(file, {
    headers: {
      "Content-Type": meta.type,
      "Cache-Control": "private, no-store",
    },
  });
}

const LOCAL_TRIES = 5;
const LOCAL_LOCK_MS = 15 * 60 * 1000;
const GLOBAL_TRIES = 30;
const GLOBAL_LOCK_MS = 60 * 60 * 1000;

/** Counts wrong tries per address and overall, so a short PIN can't be guessed. */
async function lockState(store, ip) {
  const key = `meta/fails/${digest(ip || "unknown")
    .toString("hex")
    .slice(0, 16)}`;
  const now = Date.now();
  const local = (await store.get(key, { type: "json" })) || { n: 0, until: 0 };
  const all = (await store.get("meta/fails-all", { type: "json" })) || {
    n: 0,
    since: now,
    until: 0,
  };
  if (now - all.since > 864e5) Object.assign(all, { n: 0, since: now });
  return { key, local, all, now };
}

async function noteFailure(store, state) {
  const { key, local, all, now } = state;
  local.n += 1;
  if (local.n >= LOCAL_TRIES)
    Object.assign(local, { n: 0, until: now + LOCAL_LOCK_MS });
  all.n += 1;
  if (all.n >= GLOBAL_TRIES)
    Object.assign(all, { n: 0, since: now, until: now + GLOBAL_LOCK_MS });
  await store.setJSON(key, local);
  await store.setJSON("meta/fails-all", all);
}

export default async (request, context) => {
  const password = process.env.ALIZA_PASSWORD || "";
  if (password.length < 4)
    return fail(503, "Saving is not set up yet. Ask a grown-up.");

  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  if (request.method !== "GET" && origin && origin !== url.origin)
    return fail(403, "Not allowed.");

  const parts = url.pathname.split("/").slice(3); // after /api/aliza/
  const route = `${request.method} ${parts[0] || ""}`;
  const store = alizaStore(context);

  try {
    if (route === "POST login") {
      const state = await lockState(store, context?.ip);
      const waitMs = Math.max(state.local.until, state.all.until) - state.now;
      if (waitMs > 0)
        return fail(
          429,
          `Too many wrong tries. Please wait ${Math.ceil(waitMs / 60000)} minutes and try again.`
        );
      const body = await request.json().catch(() => ({}));
      const given =
        typeof body.password === "string" ? body.password.trim() : "";
      if (!timingSafeEqual(digest(given), digest(password))) {
        await noteFailure(store, state);
        return fail(401, "That PIN isn't right. Try again.");
      }
      if (state.local.n) await store.setJSON(state.key, { n: 0, until: 0 });
      return json({ token: await issueToken(store, password) });
    }

    if (!(await signedIn(request, store, password)))
      return fail(401, "Please sign in again.");

    if (route === "GET state") return json(await readState(store));
    if (route === "GET rec" && !parts[1]) return json(await listRecords(store));
    if (route === "GET rec" && ID.test(parts[1] || "") && parts[2] === "file")
      return await recordFile(store, parts[1]);
    if (route === "DELETE rec" && ID.test(parts[1] || "")) {
      await store.delete(`rec/${parts[1]}/meta`);
      await store.delete(`rec/${parts[1]}/file`);
      return json({ ok: true });
    }

    const body = await request.json().catch(() => null);
    if (!body) return fail(400, "Nothing to save.");

    if (route === "PUT day" && DATE.test(parts[1] || "")) {
      const done = cleanList(body.done, ITEM, 30);
      if (!done) return fail(400, "Not saved.");
      await store.setJSON(`days/${parts[1]}`, { done });
      return json({ ok: true });
    }
    if (route === "PUT syl") {
      const done = cleanList(body.done, /^\d{1,2}-\d{1,2}$/, 200);
      if (!done) return fail(400, "Not saved.");
      await store.setJSON("syl", { done });
      return json({ ok: true });
    }
    if (route === "PUT plan") {
      const plan = cleanPlan(body.plan);
      if (!plan) return fail(400, "Not saved.");
      await store.setJSON("plan", plan);
      return json({ ok: true });
    }
    if (route === "POST rec") return await addRecord(store, body);
    if (route === "POST att") {
      const attempt = cleanAttempt(body);
      if (!attempt) return fail(400, "Not saved.");
      await store.setJSON(`att/${attempt.id}`, attempt);
      return json({ ok: true });
    }
    return fail(404, "Not found.");
  } catch (error) {
    console.error(error);
    return fail(
      500,
      "Something went wrong. Your work is still on this device."
    );
  }
};

export const config = {
  path: "/api/aliza/*",
  // Slows down password guessing; a family uses only a few calls a minute.
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
