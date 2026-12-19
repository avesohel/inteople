/**
 * Every 10 minutes (production only): if an application is still missing from
 * Drive, start the background function. A scheduled function has 30 seconds, so
 * it does not copy anything itself.
 */
import { driveTarget, unsynced } from "../lib/drive.mjs";
import { startDriveJob } from "../lib/jobs.mjs";
import { applicationStore } from "../lib/store.mjs";

export default async (request, context) => {
  if (!driveTarget(context)) return;
  const store = applicationStore(context);
  const waiting = await unsynced(store);
  if (!waiting.length) return;

  const origin = context.site?.url || process.env.URL;
  const started = await startDriveJob(store, origin, { retry: true });
  console.log(`Drive retry: ${waiting.length} waiting, started: ${started}`);
};

export const config = { schedule: "*/10 * * * *" };
