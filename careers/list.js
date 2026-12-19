import { closedReason } from "./config.js";
import { campaignTags } from "./utm.js";

campaignTags();

for (const link of document.querySelectorAll("[data-keep-query]"))
  link.href += location.search;

const status = document.getElementById("roleStatus");
const reason = closedReason();
if (status && reason) status.textContent = `Applications ${reason}`;
