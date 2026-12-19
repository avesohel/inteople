/* Copies a saved application to Google Drive through the Apps Script web app
   in netlify/apps-script/Code.gs. Blobs stays the source of truth.

   Size: the largest CV (5 MB) and both photos (3.5 MB) are about 11 MB as
   base64, well inside the 50 MB an Apps Script request may carry. */
import { score } from "./quiz.mjs";

/**
 * Production writes to the real sheet. Every other context can only use the
 * separate TEST variables, so a preview can never touch real data.
 */
export function driveTarget(context) {
  const prefix =
    context?.deploy?.context === "production"
      ? "GOOGLE_SYNC"
      : "GOOGLE_SYNC_TEST";
  const url = process.env[`${prefix}_URL`];
  const secret = process.env[`${prefix}_SECRET`];
  return url && secret ? { url, secret } : null;
}

function totalScore({ aptitudeScore, trackScore }) {
  if (!aptitudeScore || !trackScore) return "";
  const [a, outOfA] = aptitudeScore.split("/").map(Number);
  const [t, outOfT] = trackScore.split("/").map(Number);
  return `${a + t}/${outOfA + outOfT}`;
}

// Generous: nobody is waiting, and Apps Script stops after 6 minutes.
export const SYNC_TIMEOUT = 4 * 60 * 1000;

/** Every application, oldest first. */
export async function loadRecords(store) {
  const { blobs } = await store.list({ prefix: "application/" });
  const records = [];
  for (let i = 0; i < blobs.length; i += 20) {
    const batch = blobs.slice(i, i + 20).map(async ({ key }) => ({
      key,
      record: await store.get(key, { type: "json" }),
    }));
    records.push(...(await Promise.all(batch)));
  }
  return records.sort((a, b) =>
    a.record.submittedAt.localeCompare(b.record.submittedAt)
  );
}

/**
 * Applications still missing from Drive, never-tried first so one that keeps
 * failing cannot hold up the others. Very new ones are probably being copied.
 */
export async function unsynced(store, minAgeMs = 5 * 60 * 1000) {
  return (await loadRecords(store))
    .filter(
      ({ record }) =>
        record.drive_sync !== "ok" &&
        Date.now() - Date.parse(record.submittedAt) >= minAgeMs
    )
    .sort(
      (a, b) =>
        Number(a.record.drive_sync === "failed") -
        Number(b.record.drive_sync === "failed")
    );
}

/** Copies one application and records the result on it. */
export async function syncRecord(store, key, record, target, timeoutMs) {
  const drive_sync = await syncToDrive(store, target, record, timeoutMs);
  // Read again: something else may have updated the record meanwhile.
  const latest = await store.get(key, { type: "json" });
  // A late failure must not undo a success from another attempt.
  if (latest && latest.drive_sync !== "ok")
    await store.setJSON(key, { ...latest, drive_sync });
  return drive_sync;
}

/** Returns "ok" or "failed". Never throws. */
export async function syncToDrive(
  store,
  target,
  record,
  timeoutMs = SYNC_TIMEOUT
) {
  try {
    const files = {};
    const kinds = [
      "cv",
      record.hasPhoto && "photo",
      record.hasPoster && "poster",
    ].filter(Boolean);
    for (const kind of kinds) {
      const bytes = await store.get(`${kind}/${record.ref}`, {
        type: "arrayBuffer",
      });
      if (!bytes) throw new Error(`${kind} is missing for ${record.ref}`);
      files[kind] = Buffer.from(bytes).toString("base64");
    }

    // Delivery status is bookkeeping, not part of the application.
    const application = { ...record };
    delete application.drive_sync;
    delete application.emailed;
    const scores = score(record.answers, record.primaryTrack);
    const response = await fetch(target.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: target.secret,
        application: {
          ...application,
          ...scores,
          totalScore: totalScore(scores),
        },
        files,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    // Apps Script answers 200 even for errors, so read the body.
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "not ok");
    return "ok";
  } catch (error) {
    console.error("Drive sync failed:", record.ref, error.message);
    return "failed";
  }
}
