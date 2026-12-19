/* Plain-text mail through Resend. Text only, so applicant input is never HTML. */

async function send(message) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        process.env.CAREERS_FROM_EMAIL ||
        "INTEOPLE Careers <careers@mail.inteople.com>",
      ...message,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok)
    throw new Error(`Resend ${response.status}: ${await response.text()}`);
}

// Anything outside production is a test.
const tagFor = (record) =>
  record.environment === "production" ? "" : "[TEST] ";

/** Never throws: the application is already saved. Returns whether it sent. */
async function attempt(message) {
  try {
    await send(message);
    return true;
  } catch (error) {
    console.error("Email failed:", error.message);
    return false;
  }
}

export function sendApplicantEmail(record) {
  const tag = tagFor(record);
  return attempt({
    to: record.email,
    reply_to: "hello@inteople.com",
    subject: `${tag}We received your application (${record.ref})`,
    text: [
      `Hi ${record.fullName},`,
      "",
      "Thank you for applying to the Inteople Internship 2027.",
      `Your reference ID is ${record.ref}.`,
      `Role: ${record.primaryTrack}`,
      "",
      "We review applications as they arrive. If you're shortlisted, we'll email you to book an interview.",
      "",
      "Inteople",
      "https://inteople.com/careers/internship-2027/",
    ].join("\n"),
  });
}

export function sendTeamEmail(record, origin) {
  // Comma-separated list in CAREERS_ADMIN_EMAILS.
  const listed = (process.env.CAREERS_ADMIN_EMAILS || "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  const admins = listed.length ? listed : ["hello@inteople.com"];
  const tag = tagFor(record);

  return attempt({
    to: admins,
    reply_to: record.email,
    subject: `${tag}New internship application: ${record.fullName} (${record.primaryTrack})`,
    text: [
      ...(record.drive_sync && record.drive_sync !== "ok"
        ? [
            record.drive_sync === "failed"
              ? "Drive copy pending: the first try failed. The application is saved."
              : "Drive copy pending: it is still running. The application is saved.",
            "It is retried automatically every 10 minutes if needed.",
            `Retry now: ${origin}/api/admin/sync-drive`,
            "",
          ]
        : []),
      `Reference: ${record.ref}`,
      `Name: ${record.fullName}`,
      `Email: ${record.email}`,
      `Phone: ${record.phone}`,
      `Lives during internship: ${record.location}`,
      `University: ${record.university}`,
      `Degree and year: ${record.degree}`,
      `Graduation: ${record.graduation}`,
      `Role: ${record.primaryTrack}`,
      `Second role: ${record.secondTrack || "-"}`,
      `GitHub: ${record.github || "-"}`,
      `LinkedIn: ${record.linkedin || "-"}`,
      `Portfolio: ${record.portfolio || "-"}`,
      `Earliest start: ${record.startDate}`,
      "",
      `Aptitude: ${record.aptitudeScore || "not scored"}`,
      `Role questions: ${record.trackScore || "not scored"}`,
      "",
      "Project:",
      record.project,
      "",
      "Why this role:",
      record.why,
      ...(record.writingTask
        ? ["", "Writing task (reply to the doctor):", record.writingTask]
        : []),
      "",
      `CV (password needed): ${origin}/api/admin/cv?ref=${record.ref}`,
      record.hasPhoto
        ? `Profile photo: ${origin}/api/admin/photo?ref=${record.ref}`
        : "Profile photo: not provided",
      record.hasPoster
        ? `Poster photo: ${origin}/api/admin/poster?ref=${record.ref}`
        : "Poster photo: not provided",
    ].join("\n"),
  });
}
