import { privateSecret } from "./store.mjs";

/** Starts drive-sync-background. Returns false if it could not be started. */
export async function startDriveJob(store, origin, job) {
  try {
    const response = await fetch(new URL("/api/drive-sync", origin), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...job,
        secret: await privateSecret(store, "job-secret"),
      }),
      signal: AbortSignal.timeout(5000),
    });
    // A background function answers 202 before it runs.
    if (response.status !== 202) throw new Error(`HTTP ${response.status}`);
    return true;
  } catch (error) {
    console.error("Drive job did not start:", error.message);
    return false;
  }
}
