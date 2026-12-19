/**
 * Password-protected (HTTP Basic auth) access to applications.
 *   GET /api/admin/export        CSV of all applications
 *   GET /api/admin/sync-drive    copies unsynced applications to Google Drive
 *   GET /api/admin/cv?ref=INT27- one CV (also /photo and /poster)
 * File links in the CSV are signed and work without the password for an hour.
 */
import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { driveTarget, syncToDrive } from "../lib/drive.mjs";
import { score } from "../lib/quiz.mjs";
import { applicationStore } from "../lib/store.mjs";

const COLUMNS = [
  "ref",
  "submittedAt",
  "fullName",
  "email",
  "phone",
  "location",
  "university",
  "degree",
  "graduation",
  "primaryTrack",
  "secondTrack",
  "github",
  "linkedin",
  "portfolio",
  "project",
  "why",
  "writingTask",
  "startDate",
  "source",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "aptitudeScore",
  "trackScore",
  "environment",
  "acknowledge",
  "consent",
];

const FILE_KINDS = ["cv", "photo", "poster"];
const LINK_SECONDS = 60 * 60;

const digest = (value) => createHash("sha256").update(value).digest();

function authorised(request) {
  const password = process.env.ADMIN_PASSWORD || "";
  if (password.length < 12) return false;
  const [scheme, encoded] = (request.headers.get("authorization") || "").split(
    " "
  );
  if (scheme !== "Basic" || !encoded) return false;
  const decoded = Buffer.from(encoded, "base64").toString();
  const given = decoded.slice(decoded.indexOf(":") + 1);
  return timingSafeEqual(digest(given), digest(password));
}

/** Random signing key, created on first use and kept in the private store. */
async function linkSecret(store) {
  const fresh = randomBytes(32).toString("hex");
  await store.set("meta/link-secret", fresh, { onlyIfNew: true });
  return store.get("meta/link-secret");
}

const sign = (secret, kind, ref, expires) =>
  createHmac("sha256", secret)
    .update(`${kind}/${ref}/${expires}`)
    .digest("base64url");

async function hasValidSignature(store, kind, params) {
  const signature = params.get("sig");
  const expires = Number(params.get("expires"));
  if (
    !signature ||
    !FILE_KINDS.includes(kind) ||
    !(expires > Date.now() / 1000)
  )
    return false;
  const expected = sign(
    await linkSecret(store),
    kind,
    params.get("ref"),
    expires
  );
  return timingSafeEqual(digest(signature), digest(expected));
}

/** Every application, oldest first. */
async function loadRecords(store) {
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
 * Sends what is not yet in Drive. A function may run for 60s, so one request
 * stops starting new uploads after 30s and the page reloads for the rest.
 */
async function syncDrive(store, context) {
  const target = driveTarget(context);
  if (!target)
    return new Response(
      "Drive sync is not set up: add the GOOGLE_SYNC variables, then redeploy.",
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );

  const started = Date.now();
  // Never-tried first, so one that keeps failing cannot hold up the others.
  const pending = (await loadRecords(store))
    .filter(({ record }) => record.drive_sync !== "ok")
    .sort(
      (a, b) =>
        Number(Boolean(a.record.drive_sync)) -
        Number(Boolean(b.record.drive_sync))
    );
  let synced = 0;
  const failed = [];
  for (const { key, record } of pending) {
    if (Date.now() - started > 30000) break;
    const drive_sync = await syncToDrive(store, target, record, 25000);
    // Read again: the applicant's own request may have updated it meanwhile.
    const latest = await store.get(key, { type: "json" });
    if (latest) await store.setJSON(key, { ...latest, drive_sync });
    if (drive_sync === "ok") synced++;
    else failed.push(record.ref);
  }

  const remaining = pending.length - synced - failed.length;
  return Response.json(
    { synced, failed, remaining },
    {
      headers: {
        "Cache-Control": "no-store",
        // Carry on by itself, but stop if nothing is getting through.
        ...(remaining && synced ? { Refresh: "2" } : {}),
      },
    }
  );
}

/** Quote for CSV and stop spreadsheets running applicant text as a formula. */
function cell(value) {
  let text = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

async function exportCsv(store, origin) {
  // Drop CV parts left behind by abandoned submissions.
  const { blobs: parts } = await store.list({ prefix: "part/" });
  for (const { key } of parts) {
    const found = await store.getMetadata(key);
    if (found && Date.now() - found.metadata.at > 24 * 60 * 60 * 1000)
      await store.delete(key);
  }

  const records = (await loadRecords(store)).map(({ record }) => record);

  const secret = await linkSecret(store);
  const expires = Math.floor(Date.now() / 1000) + LINK_SECONDS;
  const link = (kind, ref) =>
    `${origin}/api/admin/${kind}?ref=${ref}&expires=${expires}&sig=${sign(secret, kind, ref, expires)}`;

  const header = [
    ...COLUMNS,
    "cvLink",
    "photoLink",
    "posterPhotoLink",
    "confirmationEmailed",
    "teamEmailed",
    "drive_sync",
  ];
  const rows = records.map((r) => [
    ...COLUMNS.map(
      (column) => ({ ...r, ...score(r.answers, r.primaryTrack) })[column]
    ),
    link("cv", r.ref),
    r.hasPhoto ? link("photo", r.ref) : "",
    r.hasPoster ? link("poster", r.ref) : "",
    r.emailed?.applicant ?? false,
    r.emailed?.team ?? false,
    r.drive_sync ?? "",
  ]);
  const csv = [header, ...rows]
    .map((row) => row.map(cell).join(","))
    .join("\r\n");

  return new Response(`\uFEFF${csv}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="internship-2027-applications.csv"',
      "Cache-Control": "no-store",
    },
  });
}

export default async (request, context) => {
  const url = new URL(request.url);
  const store = applicationStore(context);
  const kind = url.pathname.split("/").pop();

  // A signed, unexpired file link works on its own. Everything else needs
  // the password.
  if (
    !authorised(request) &&
    !(await hasValidSignature(store, kind, url.searchParams))
  )
    return new Response("Password required, or this link has expired.", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Inteople careers", charset="UTF-8"',
        "Cache-Control": "no-store",
      },
    });

  if (url.pathname.endsWith("/export")) return exportCsv(store, url.origin);
  if (kind === "sync-drive") return syncDrive(store, context);

  if (FILE_KINDS.includes(kind)) {
    const ref = url.searchParams.get("ref") || "";
    if (!/^INT27-[2-9A-Z]{8}$/.test(ref))
      return new Response("Not found.", { status: 404 });
    const file = await store.get(`${kind}/${ref}`, { type: "arrayBuffer" });
    if (!file) return new Response("Not found.", { status: 404 });
    const [type, extension] =
      kind === "cv" ? ["application/pdf", "pdf"] : ["image/jpeg", "jpg"];
    return new Response(file, {
      headers: {
        "Content-Type": type,
        "Content-Disposition": `attachment; filename="${ref}-${kind}.${extension}"`,
        "Cache-Control": "no-store",
      },
    });
  }

  return new Response("Not found.", { status: 404 });
};

export const config = {
  path: "/api/admin/*",
  rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
