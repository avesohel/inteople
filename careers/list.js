import { isClosed } from "./config.js";
import { campaignTags } from "./utm.js";

campaignTags();

for (const link of document.querySelectorAll("[data-keep-query]"))
  link.href += location.search;

const status = document.getElementById("roleStatus");
if (status && isClosed()) status.textContent = "Applications closed";
