import { CAREERS, closedReason } from "./config.js";
import { campaignTags } from "./utm.js";
import { CHECKBOXES, cvError, validate } from "./validate.js";

const form = document.getElementById("applyForm");
const formError = document.getElementById("formError");
const button = document.getElementById("submitBtn");
const tags = campaignTags();
let turnstileId;
const quiz = document.getElementById("quiz");
let quizTrack = "";

function element(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function question({ id, q, options }, number) {
  const name = `q_${id}`;
  return element(
    "fieldset",
    { className: "question" },
    element("legend", { textContent: `${number}. ${q}` }),
    ...options.map((option, value) =>
      element(
        "label",
        { className: "option" },
        element("input", { type: "radio", name, value: String(value) }),
        ` ${option}`
      )
    ),
    element("p", { className: "error", id: `${name}-error` })
  );
}

async function loadQuiz() {
  const track = form.elements.primaryTrack.value;
  if (track === quizTrack) return;
  quizTrack = track;
  if (!track) {
    quiz.replaceChildren(
      element("p", {
        className: "hint",
        textContent: "Choose a primary role above to see the questions.",
      })
    );
    return;
  }
  quiz.replaceChildren(
    element("p", { className: "hint", textContent: "Loading questions…" })
  );
  try {
    const response = await fetch(
      `/api/careers/quiz?track=${encodeURIComponent(track)}`
    );
    if (!response.ok) throw new Error();
    const { questions } = await response.json();
    if (track !== quizTrack) return; // The track changed while loading.
    quiz.replaceChildren(...questions.map((item, i) => question(item, i + 1)));
  } catch {
    quizTrack = "";
    const retry = element("button", {
      type: "button",
      className: "btn btn-ghost btn-sm",
      textContent: "Try again",
    });
    retry.addEventListener("click", loadQuiz);
    quiz.replaceChildren(
      element("p", {
        className: "error",
        textContent: "The questions didn't load.",
      }),
      retry
    );
  }
}

/** Shows only the fields the chosen primary role asks for. */
function showRoleFields() {
  const role = form.elements.primaryTrack.value;
  const writing = role === CAREERS.writingRole;
  const show = (id, visible) => (document.getElementById(id).hidden = !visible);
  show("githubField", !writing && role !== CAREERS.portfolioRole);
  show("portfolioField", !writing);
  show("writingField", writing);
  document.getElementById("portfolioNote").textContent =
    role === CAREERS.portfolioRole ? "(required)" : "(one of these required)";
  document.getElementById("projectLabel").textContent = writing
    ? "Something you ran or organised, and what you did"
    : "A project you built and what you did on it";
}

document.getElementById("writingPrompt").textContent = CAREERS.writingPrompt;
form.elements.primaryTrack.addEventListener("change", () => {
  showRoleFields();
  loadQuiz();
});
showRoleFields(); // The browser may restore the role after a reload.
loadQuiz();

/** Re-encodes a photo as a JPEG of a sensible size, which also drops GPS data. */
async function preparePhoto(file, rule) {
  if (!/^image\/(jpeg|png)$/.test(file.type))
    throw new Error("Use a JPG or PNG image.");
  if (file.size > CAREERS.photos.maxSourceBytes)
    throw new Error("Use an image under 15 MB.");
  const image = await createImageBitmap(file).catch(() => {
    throw new Error("We couldn't read that image. Try another one.");
  });
  const longest = Math.max(image.width, image.height);
  if (longest < rule.minSide)
    throw new Error(
      `Use a larger image: at least ${rule.minSide} pixels on the long side.`
    );

  const scale = Math.min(1, rule.maxSide / longest);
  const canvas = element("canvas", {
    width: Math.round(image.width * scale),
    height: Math.round(image.height * scale),
  });
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff"; // Transparent PNG areas would turn black.
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.86)
  );
  if (!blob || blob.size > rule.maxBytes)
    throw new Error("That image is too large. Try another one.");
  return blob;
}

function showClosed(reason) {
  if (reason === "paused") {
    document.getElementById("closedTitle").hidden = true;
    document.getElementById("closedText").textContent = CAREERS.pauseMessage;
  }
  form.hidden = true;
  document.querySelector(".ready").hidden = true;
  document.getElementById("closed").hidden = false;
}

function loadTurnstile(sitekey) {
  window.onTurnstileLoad = () => {
    turnstileId = window.turnstile.render("#turnstile", { sitekey });
  };
  const script = document.createElement("script");
  script.src =
    "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad";
  script.async = true;
  document.head.append(script);
}

// The local clock decides first; the server's answer is authoritative.
if (closedReason()) showClosed(closedReason());
fetch("/api/careers/config")
  .then((response) => response.json())
  .then((state) => {
    if (state.closed) showClosed(state.closed);
    else if (state.turnstileSiteKey) loadTurnstile(state.turnstileSiteKey);
  })
  .catch(() => {});

function setError(name, message) {
  const field = form.elements[name];
  const slot = document.getElementById(`${name}-error`);
  if (!field || !slot) return;
  slot.textContent = message;
  // Radio groups come back as a list.
  for (const control of field instanceof RadioNodeList ? field : [field]) {
    if (message) control.setAttribute("aria-invalid", "true");
    else control.removeAttribute("aria-invalid");
  }
}

function values() {
  const input = Object.fromEntries(new FormData(form));
  for (const name of CHECKBOXES) input[name] = form.elements[name].checked;
  return { ...input, ...tags };
}

function showErrors(errors) {
  for (const element of form.elements)
    if (element.name) setError(element.name, "");
  for (const [name, message] of Object.entries(errors)) setError(name, message);
  const first = form.querySelector('[aria-invalid="true"]');
  if (first) first.focus();
}

function showMessage(message) {
  formError.textContent = message;
  formError.hidden = !message;
  if (message) formError.focus();
}

// Clear a field's error as soon as the person edits it.
form.addEventListener("input", (event) => setError(event.target.name, ""));

async function post(url, body) {
  // A file slice has no type, and some servers drop an untyped body.
  const headers =
    body instanceof Blob ? { "Content-Type": "application/octet-stream" } : {};
  const response = await fetch(url, { method: "POST", headers, body });
  const result = await response.json().catch(() => ({}));
  if (response.ok) return result;
  const error = new Error(
    response.status === 429
      ? "Too many attempts. Wait a minute, then try again."
      : result.message ||
          "Something went wrong. Try again, or email hello@inteople.com."
  );
  error.fields = result.errors;
  throw error;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage("");

  const { errors } = validate(values());
  const cv = form.elements.cv.files[0];
  const cvProblem = cvError(cv);
  if (cvProblem) errors.cv = cvProblem;

  const groups = [...quiz.querySelectorAll(".question")];
  for (const group of groups)
    if (!group.querySelector("input:checked"))
      errors[group.querySelector("input").name] = "Choose an answer.";
  if (form.elements.primaryTrack.value && !groups.length)
    errors.primaryTrack = "Wait for the questions to load, then answer them.";

  button.disabled = true;
  button.textContent = "Submitting…";
  try {
    const photos = {};
    for (const name of ["photo", "poster"]) {
      const file = form.elements[name].files[0];
      const rule = CAREERS.photos[name];
      if (!file) continue; // Both photos are optional.
      try {
        photos[name] = await preparePhoto(file, rule);
      } catch (error) {
        errors[name] = error.message;
      }
    }
    showErrors(errors);
    if (Object.keys(errors).length) return;

    const body = new FormData(form);
    for (const name of ["cv", "photo", "poster"]) body.delete(name);
    for (const [name, value] of Object.entries(tags)) body.set(name, value);

    const upload = async (blob) =>
      (await post("/api/careers/part", blob)).uploadId;
    const { partBytes } = CAREERS.cv;
    const cvIds = [await upload(cv.slice(0, partBytes))];
    if (cv.size > partBytes) cvIds.push(await upload(cv.slice(partBytes)));
    body.set("cvUpload", cvIds.join(","));
    for (const [name, blob] of Object.entries(photos))
      body.set(`${name}Upload`, await upload(blob));

    const result = await post("/api/careers/apply", body);
    form.hidden = true;
    document.getElementById("refId").textContent = result.ref;
    document.getElementById("mailNote").textContent = result.confirmationSent
      ? "We've emailed you a confirmation. Check your spam folder if you don't see it."
      : "Your application is saved. We couldn't send the confirmation email, so note the ID above.";
    const success = document.getElementById("success");
    success.hidden = false;
    success.focus();
  } catch (error) {
    if (error.fields) showErrors(error.fields);
    showMessage(error.message);
    // A Turnstile token works only once.
    if (turnstileId !== undefined) window.turnstile.reset(turnstileId);
  } finally {
    button.disabled = false;
    button.textContent = "Submit application";
  }
});
