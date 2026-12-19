/**
 * Public application API.
 *   GET  /api/careers/config  open, paused or closed, and the Turnstile site key
 *   GET  /api/careers/quiz    screening questions for a role (no answers)
 *   POST /api/careers/part    one file, or half of a large CV
 *   POST /api/careers/apply   the application itself
 */
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { CAREERS, closedReason } from "../../careers/config.js";
import { validate } from "../../careers/validate.js";
import { driveTarget } from "../lib/drive.mjs";
import { sendApplicantEmail, sendTeamEmail } from "../lib/email.mjs";
import { startDriveJob } from "../lib/jobs.mjs";
import { questionsFor, score } from "../lib/quiz.mjs";
import { applicationStore } from "../lib/store.mjs";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const DUPLICATE =
  "We already have an application from this email address. You're all set. Write to hello@inteople.com if you need to change something.";

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const fail = (status, message, errors) => json({ message, errors }, status);

/** Six characters without look-alikes (no 0/O, 1/I). */
function newRef() {
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  return `INT27-${[...randomBytes(8)].map((b) => alphabet[b % 32]).join("")}`;
}

async function passesTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  // Both keys are needed: without a site key the page cannot show the widget.
  if (!secret || !process.env.TURNSTILE_SITE_KEY) return true;
  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(10000),
    }
  );
  return (await response.json()).success === true;
}

async function savePart(request, context) {
  const body = await request.arrayBuffer();
  if (!body.byteLength || body.byteLength > CAREERS.cv.partBytes)
    return fail(413, "That file is too large.");

  const uploadId = randomUUID();
  await applicationStore(context).set(`part/${uploadId}`, body, {
    metadata: { at: Date.now() },
  });
  return json({ uploadId });
}

/** Joins the uploaded parts named in `ids`, or returns null. */
async function readUpload(store, ids, maxParts) {
  const list = String(ids || "")
    .split(",")
    .filter(Boolean);
  if (
    !list.length ||
    list.length > maxParts ||
    !list.every((id) => UUID.test(id))
  )
    return null;
  const parts = await Promise.all(
    list.map((id) => store.get(`part/${id}`, { type: "arrayBuffer" }))
  );
  if (parts.some((part) => !part)) return null;
  return Buffer.concat(parts.map((part) => Buffer.from(part)));
}

const isJpeg = (bytes) => bytes.subarray(0, 3).toString("hex") === "ffd8ff";

async function apply(request, context) {
  const form = await request.formData();
  const input = Object.fromEntries(
    [...form].filter(([, value]) => typeof value === "string")
  );

  // Honeypot: people never see this field. Tell bots nothing.
  if (input.company_website) return json({ ref: newRef() });

  const { data, errors } = validate(input);
  const store = applicationStore(context);

  const cv = await readUpload(store, input.cvUpload, 2);
  if (!cv) errors.cv = "Attach your CV as a PDF.";
  else if (cv.length > CAREERS.cv.maxBytes)
    errors.cv = "Your CV must be 5 MB or smaller.";
  else if (cv.subarray(0, 5).toString() !== "%PDF-")
    errors.cv = "Your CV must be a PDF file.";

  const photos = {};
  for (const [name, rule] of [
    ["photo", CAREERS.photos.photo],
    ["poster", CAREERS.photos.poster],
  ]) {
    const id = input[`${name}Upload`];
    if (!id) continue; // Both photos are optional.
    const bytes = await readUpload(store, id, 1);
    if (!bytes || bytes.length > rule.maxBytes || !isJpeg(bytes))
      errors[name] = `Attach your ${rule.label} again.`;
    else photos[name] = bytes;
  }

  const answers = {};
  for (const { id } of questionsFor(data.primaryTrack) ?? []) {
    const value = String(input[`q_${id}`] ?? "");
    if (/^[0-3]$/.test(value)) answers[id] = Number(value);
    else errors[`q_${id}`] = "Choose an answer.";
  }

  if (Object.keys(errors).length)
    return fail(422, "Check the highlighted fields.", errors);

  if (
    !(await passesTurnstile(
      String(input["cf-turnstile-response"] || ""),
      context.ip
    ))
  )
    return fail(403, "The anti-spam check failed. Complete it again.");

  const emailKey = `application/${createHash("sha256").update(data.email).digest("hex")}`;
  if (await store.get(emailKey)) return fail(409, DUPLICATE);

  const ref = newRef();
  const record = {
    ref,
    submittedAt: new Date().toISOString(),
    ...data,
    answers,
    hasPhoto: Boolean(photos.photo),
    hasPoster: Boolean(photos.poster),
    environment: context.deploy?.context || "unknown",
  };

  const files = [["cv", cv], ...Object.entries(photos)];
  for (const [kind, bytes] of files)
    await store.set(`${kind}/${ref}`, new Blob([bytes]));
  // onlyIfNew makes the duplicate check atomic when two submissions race.
  const { modified } = await store.setJSON(emailKey, record, {
    onlyIfNew: true,
  });
  if (!modified) {
    for (const [kind] of files) await store.delete(`${kind}/${ref}`);
    return fail(409, DUPLICATE);
  }
  const used = [input.cvUpload, input.photoUpload, input.posterUpload]
    .filter(Boolean)
    .join(",")
    .split(",")
    .filter((id) => UUID.test(id));
  for (const id of used) await store.delete(`part/${id}`);

  // The applicant only waits for their own confirmation. The Drive copy and the
  // team email happen in the background.
  const { origin } = new URL(request.url);
  const emailed = { applicant: await sendApplicantEmail(record) };
  const saved = {
    ...record,
    emailed,
    ...(driveTarget(context) ? { drive_sync: "pending" } : {}),
  };
  await store.setJSON(emailKey, saved);

  if (!(await startDriveJob(store, origin, { key: emailKey }))) {
    // Still tell the team; the scheduled retry will make the Drive copy.
    emailed.team = await sendTeamEmail(
      { ...saved, ...score(answers, data.primaryTrack) },
      origin
    );
    await store.setJSON(emailKey, saved);
  }

  return json({ ref, confirmationSent: emailed.applicant });
}

export default async (request, context) => {
  const route = `${request.method} ${new URL(request.url).pathname.split("/").pop()}`;
  try {
    if (route === "GET config")
      return json({
        closed: closedReason(),
        turnstileSiteKey: process.env.TURNSTILE_SECRET_KEY
          ? process.env.TURNSTILE_SITE_KEY || ""
          : "",
      });
    if (route === "GET quiz") {
      const track = new URL(request.url).searchParams.get("track");
      const questions = questionsFor(track);
      return questions ? json({ questions }) : fail(404, "Unknown role.");
    }
    if (route !== "POST part" && route !== "POST apply")
      return fail(404, "Not found.");

    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin)
      return fail(403, "Not allowed.");
    const reason = closedReason();
    if (reason)
      return fail(
        403,
        reason === "paused" ? CAREERS.pauseMessage : "Applications are closed."
      );

    return route === "POST part"
      ? await savePart(request, context)
      : await apply(request, context);
  } catch (error) {
    console.error(error);
    return fail(
      500,
      "Something went wrong. Try again, or email hello@inteople.com."
    );
  }
};

export const config = {
  path: "/api/careers/*",
  // High enough for a shared university network, low enough to stop floods.
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
