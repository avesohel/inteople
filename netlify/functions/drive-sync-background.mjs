/**
 * Background function (up to 15 minutes): the slow work after an application.
 *   { secret, key }        copy one new application to Drive and email the team
 *   { secret, retry: true } copy everything still missing from Drive
 * The secret lives in the private store, so only our own functions can call it.
 */
import {
  driveTarget,
  syncRecord,
  unsynced,
  SYNC_TIMEOUT,
} from "../lib/drive.mjs";
import { sendTeamEmail } from "../lib/email.mjs";
import { score } from "../lib/quiz.mjs";
import { applicationStore, privateSecret } from "../lib/store.mjs";

// The team email waits this long for Drive, then goes out saying "pending".
const EMAIL_WAIT = Number(process.env.DRIVE_EMAIL_WAIT_MS) || 45000;

async function newApplication(store, target, key, origin) {
  const record = await store.get(key, { type: "json" });
  if (!record) return;

  const copy = target
    ? syncRecord(store, key, record, target)
    : Promise.resolve(null);
  let timer;
  const status = await Promise.race([
    copy,
    new Promise((resolve) => {
      timer = setTimeout(resolve, EMAIL_WAIT, "pending");
    }),
  ]);
  clearTimeout(timer);

  // Netlify may run this again after an error, so never email twice.
  const emailed =
    record.emailed?.team ||
    (await sendTeamEmail(
      {
        ...record,
        ...score(record.answers, record.primaryTrack),
        drive_sync: status,
      },
      origin
    ));

  await copy; // Let it finish before writing the record again.
  const latest = await store.get(key, { type: "json" });
  if (latest)
    await store.setJSON(key, {
      ...latest,
      emailed: { ...latest.emailed, team: emailed },
    });
}

/** One at a time; stops starting new copies when time is short. */
async function retry(store, target) {
  const started = Date.now();
  for (const { key, record } of await unsynced(store)) {
    if (Date.now() - started > 15 * 60 * 1000 - SYNC_TIMEOUT - 30000) break;
    await syncRecord(store, key, record, target);
  }
}

export default async (request, context) => {
  const store = applicationStore(context);
  const job = await request.json().catch(() => ({}));
  if (job.secret !== (await privateSecret(store, "job-secret"))) {
    console.warn("Drive job rejected: wrong secret.");
    return;
  }

  const target = driveTarget(context);
  if (job.retry) {
    if (target) await retry(store, target);
  } else if (/^application\/[0-9a-f]{64}$/.test(job.key)) {
    await newApplication(store, target, job.key, new URL(request.url).origin);
  }
};

export const config = { path: "/api/drive-sync" };
