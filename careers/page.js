// Presentation only: deadline text, closed badge and the step indicator.
import { CAREERS, isClosed } from "./config.js";

const format = (month) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month,
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date(CAREERS.deadline));

for (const node of document.querySelectorAll("[data-deadline]"))
  node.textContent = format(
    node.dataset.deadline === "short" ? "short" : "long"
  );

if (isClosed())
  document.getElementById("hiring").textContent = "Applications closed";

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
