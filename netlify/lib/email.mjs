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

/** Sends both emails. Never throws: the application is already saved. */
export async function sendApplicationEmails(record, origin) {
  // Comma-separated list in CAREERS_ADMIN_EMAILS.
  const listed = (process.env.CAREERS_ADMIN_EMAILS || "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  const admins = listed.length ? listed : ["hello@inteople.com"];

  // Anything outside production is a test.
  const tag = record.environment === "production" ? "" : "[TEST] ";

  const confirmation = {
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
  };

  const notification = {
    to: admins,
    reply_to: record.email,
    subject: `${tag}New internship application: ${record.fullName} (${record.primaryTrack})`,
    text: [
      ...(record.drive_sync === "failed"
        ? [
            "WARNING: the copy to Google Drive failed. The application is saved.",
            `Retry: ${origin}/api/admin/sync-drive`,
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
  };

  const [applicant, team] = await Promise.allSettled([
    send(confirmation),
    send(notification),
  ]);
  for (const result of [applicant, team])
    if (result.status === "rejected")
      console.error("Email failed:", result.reason.message);

  return {
    applicant: applicant.status === "fulfilled",
    team: team.status === "fulfilled",
  };
}
