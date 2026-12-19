/* One set of form rules, run in the browser and again on the server. */
import { CAREERS } from "./config.js";

const TEXT = {
  fullName: ["your full name", 80],
  email: ["your email address", 120],
  phone: ["your phone or WhatsApp number", 30],
  location: ["where you will live during the internship", 120],
  university: ["your university", 120],
  degree: ["your degree and current year", 120],
  graduation: ["your expected graduation", 40],
  primaryTrack: ["a primary role", 40],
  secondTrack: ["", 40],
  github: ["", 200],
  linkedin: ["", 200],
  portfolio: ["", 200],
  project: ["a project you built and what you did on it", 800],
  why: ["why you chose this role", 500],
  writingTask: ["your reply to the doctor", 600],
  startDate: ["your earliest start date", 10],
  source: ["", 20],
  utm_source: ["", 100],
  utm_medium: ["", 100],
  utm_campaign: ["", 100],
};

const OPTIONAL = new Set([
  "secondTrack",
  "github",
  "linkedin",
  "portfolio",
  "writingTask",
  "source",
  "utm_source",
  "utm_medium",
  "utm_campaign",
]);

export const CHECKBOXES = ["acknowledge", "consent"];

function isWebUrl(value) {
  try {
    const url = new URL(value);
    return (
      /^https?:$/.test(url.protocol) &&
      url.hostname.includes(".") &&
      !/\s/.test(value)
    );
  } catch {
    return false;
  }
}

/** Returns { data, errors }. `errors` is keyed by field name. */
export function validate(input) {
  const data = {};
  const errors = {};

  // Fields a role does not ask for are dropped, so hidden input cannot block it.
  const role = String(input.primaryTrack ?? "").trim();
  const skipped = new Set();
  if (role === CAREERS.writingRole) skipped.add("github").add("portfolio");
  else skipped.add("writingTask");
  if (role === CAREERS.portfolioRole) skipped.add("github");

  for (const [name, [label, max]] of Object.entries(TEXT)) {
    // Line breaks count as one character, matching the textarea's maxlength.
    const value = String((skipped.has(name) ? "" : input[name]) ?? "")
      .replace(/\r\n/g, "\n")
      .trim();
    data[name] = value;
    if (!value && !OPTIONAL.has(name)) errors[name] = `Enter ${label}.`;
    else if (value.length > max)
      errors[name] = `Use ${max} characters or fewer.`;
  }

  for (const name of CHECKBOXES) {
    data[name] = input[name] === true || input[name] === "on";
    if (!data[name]) errors[name] = "Tick this box to apply.";
  }

  data.email = data.email.toLowerCase();
  // The name is echoed in the confirmation email, so it must not carry links.
  if (!errors.fullName && /https?:|www\.|[<>\n/]/i.test(data.fullName))
    errors.fullName = "Enter your name without links or symbols.";
  if (
    !errors.email &&
    !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[a-z]{2,}$/.test(data.email)
  )
    errors.email = "Enter a valid email, like name@example.com.";
  if (!errors.phone && !/^\+?[\d\s()-]{7,}$/.test(data.phone))
    errors.phone = "Enter a valid phone number.";

  if (data.primaryTrack && !CAREERS.tracks.includes(data.primaryTrack))
    errors.primaryTrack = "Choose a role from the list.";
  if (data.secondTrack && !CAREERS.tracks.includes(data.secondTrack))
    errors.secondTrack = "Choose a role from the list.";
  else if (data.secondTrack && data.secondTrack === data.primaryTrack)
    errors.secondTrack = "Choose a different second role, or leave it empty.";
  if (data.source && !CAREERS.sources.includes(data.source))
    errors.source = "Choose an option from the list.";

  for (const name of ["github", "linkedin", "portfolio"]) {
    if (!data[name]) continue;
    if (!/^[a-z]+:\/\//i.test(data[name])) data[name] = `https://${data[name]}`;
    if (!errors[name] && !isWebUrl(data[name]))
      errors[name] = "Enter a valid link.";
  }
  if (role === CAREERS.writingRole) {
    if (!data.writingTask)
      errors.writingTask = "Write your reply to the doctor.";
  } else if (role === CAREERS.portfolioRole) {
    if (!data.portfolio) errors.portfolio = "Add your portfolio link.";
  } else if (!data.github && !data.portfolio)
    errors.github = "Add a GitHub link or a portfolio link.";

  if (!errors.startDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.startDate))
    errors.startDate = "Enter a valid date.";

  return { data, errors };
}

export function cvError(file) {
  if (!file || !file.size) return "Attach your CV as a PDF.";
  if (!/\.pdf$/i.test(file.name || "")) return "Your CV must be a PDF file.";
  if (file.size > CAREERS.cv.maxBytes)
    return "Your CV must be 5 MB or smaller.";
  return "";
}
