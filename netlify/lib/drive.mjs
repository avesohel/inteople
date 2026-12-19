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

/** Returns "ok" or "failed". Never throws. */
export async function syncToDrive(store, target, record, timeoutMs = 10000) {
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
