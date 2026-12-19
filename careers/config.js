/* Careers settings shared by the browser and the Netlify functions. */

export const CAREERS = {
  // PAUSE / RESUME: false stops new applications, true reopens them.
  applicationsOpen: true,
  pauseMessage:
    "Applications are paused – all seats for this intake are filled. Follow us on LinkedIn for the next intake.",

  // Final close date, automatic even while open (+06:00 is Dhaka time).
  deadline: "2027-01-31T23:59:59+06:00",

  tracks: [
    "AI & LLM Engineering",
    "Full-Stack Web",
    "Mobile Apps",
    "IoT & Embedded",
    "UI/UX & Product Design",
    "DevOps, Cloud & QA",
  ],

  sources: ["LinkedIn", "Facebook", "Friend", "University", "Other"],

  // Photos are resized to JPEG in the browser before upload.
  photos: {
    photo: {
      label: "profile photo",
      maxSide: 900,
      minSide: 400,
      maxBytes: 1024 * 1024,
    },
    poster: {
      label: "poster photo",
      maxSide: 2000,
      minSide: 1000,
      maxBytes: 2.5 * 1024 * 1024,
    },
    maxSourceBytes: 15 * 1024 * 1024,
  },

  cv: {
    maxBytes: 5 * 1024 * 1024,
    // A function request carries about 4.5 MB of binary, so larger CVs
    // are sent in two parts of at most this size.
    partBytes: 2.5 * 1024 * 1024,
  },
};

/** "closed" (final date passed), "paused" (switched off) or "" (open). */
export function closedReason(now = Date.now()) {
  if (now > Date.parse(CAREERS.deadline)) return "closed";
  return CAREERS.applicationsOpen ? "" : "paused";
}
