// Presentation only: final date, paused or closed labels and the step indicator.
import { CAREERS, closedReason } from "./config.js";

const finalDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "Asia/Dhaka",
}).format(new Date(CAREERS.deadline));

for (const node of document.querySelectorAll("[data-deadline]"))
  node.textContent = finalDate;

const reason = closedReason();
if (reason) {
  const label = `Applications ${reason}`;
  document.getElementById("hiring").textContent = label;
  document.getElementById("applyLabel").textContent = label;
  document.getElementById("applyNote").hidden = true;
}

const links = [...document.querySelectorAll(".progress a")];
const sections = links.map((link) => document.querySelector(link.hash));

// The current step is the last section that has reached the sticky bars.
function markStep() {
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= 180) current = i;
  });
  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", markStep, { passive: true });
markStep();
