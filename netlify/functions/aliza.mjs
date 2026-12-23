/**
 * Saved progress for the study planner at /sites/edu/aliza (also served at
 * edu.inteople.com/aliza). One family password, set as ALIZA_PASSWORD in
 * Netlify, signs a device in; the device then keeps a signed token for 180 days.
 *
 *   POST /api/aliza/login        { password } -> { token }
 *   GET  /api/aliza/state        -> { days, syl, att }
 *   PUT  /api/aliza/day/<date>   { done: [...] }  ticks for one day
 *   PUT  /api/aliza/syl          { done: [...] }  syllabus checklist
 *   POST /api/aliza/att          { ...attempt }   one quiz result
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
    })),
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
  return { days, syl, att };
}

export default async (request, context) => {
  const password = process.env.ALIZA_PASSWORD || "";
  if (password.length < 8)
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
      const body = await request.json().catch(() => ({}));
      const given = typeof body.password === "string" ? body.password : "";
      if (!timingSafeEqual(digest(given), digest(password)))
        return fail(401, "That password isn't right. Try again.");
      return json({ token: await issueToken(store, password) });
    }

    if (!(await signedIn(request, store, password)))
      return fail(401, "Please sign in again.");

    if (route === "GET state") return json(await readState(store));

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
