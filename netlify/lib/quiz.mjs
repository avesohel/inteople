import { CAREERS } from "../../careers/config.js";

/*
 * Screening questions: 5 aptitude plus 5 for the primary role.
 * The repository is public, so the answers are NOT here. They are in the
 * QUIZ_ANSWER_KEY environment variable: one digit (0-3, the option's position)
 * per question, in the order the questions appear below.
 *
 * Never reorder or delete a set: the key is positional, and earlier applications
 * are still scored with the sets of roles that are no longer offered. Add new
 * sets at the end.
 */
export const QUIZ = {
  Aptitude: [
    {
      id: "a1",
      q: "What comes next: 2, 6, 12, 20, 30, …?",
      options: ["36", "40", "42", "44"],
    },
    {
      id: "a2",
      q: "A task takes 3 people 8 days. At the same pace, how many days do 6 people need?",
      options: ["4", "6", "12", "16"],
    },
    {
      id: "a3",
      q: "All builds that pass tests are deployed. Build X was not deployed. What must be true?",
      options: [
        "X passed tests",
        "X did not pass tests",
        "X was never built",
        "Nothing can be concluded",
      ],
    },
    {
      id: "a4",
      q: "A price rises by 20% and then falls by 20%. Compared with the start, it is now:",
      options: ["The same", "4% higher", "2% lower", "4% lower"],
    },
    {
      id: "a5",
      q: "You are stuck on a task for half a day. What is the best next step?",
      options: [
        "Keep trying quietly until it works",
        "Ask for another task",
        "Share what you tried and ask a specific question",
        "Wait for the next meeting",
      ],
    },
  ],
  "AI Engineer": [
    {
      id: "ai1",
      q: "What does retrieval-augmented generation (RAG) do?",
      options: [
        "Retrains the model for every question",
        "Adds relevant retrieved text to the prompt before the model answers",
        "Compresses the model to run faster",
        "Removes the need for any data",
      ],
    },
    {
      id: "ai2",
      q: "In pgvector, what is an embedding?",
      options: [
        "A list of numbers representing meaning",
        "An encrypted copy of the text",
        "A database index name",
        "A prompt template",
      ],
    },
    {
      id: "ai3",
      q: "What is a sensible way to reduce made-up answers?",
      options: [
        "Ask the model to sound confident",
        "Raise the temperature",
        "Give it sources and let it say it does not know",
        "Make the prompt as short as possible",
      ],
    },
    {
      id: "ai4",
      q: "What makes an LLM application an agent?",
      options: [
        "It has a chat window",
        "It uses a large model",
        "It answers in JSON",
        "It can choose and call tools in steps to reach a goal",
      ],
    },
    {
      id: "ai5",
      q: "How do you check whether a prompt change is an improvement?",
      options: [
        "Try one question and ship",
        "Run the same test set before and after and compare",
        "Count the words in the prompt",
        "Ask the model if it is better",
      ],
    },
  ],
  "Full-Stack Product Engineer": [
    {
      id: "fs1",
      q: "Which HTTP status means the request was not authenticated?",
      options: ["200", "301", "401", "500"],
    },
    {
      id: "fs2",
      q: "Where should a private API key live in a Next.js app?",
      options: [
        "In server-side environment variables",
        "In a client component",
        "In localStorage",
        "In the public folder",
      ],
    },
    {
      id: "fs3",
      q: "What does `await` do in JavaScript?",
      options: [
        "Starts a new thread",
        "Blocks the whole browser",
        "Retries a failed request",
        "Pauses the async function until the promise settles",
      ],
    },
    {
      id: "fs4",
      q: "What best prevents SQL injection?",
      options: [
        "Hiding the table names",
        "Parameterised queries",
        "Using POST instead of GET",
        "Checking input only in the browser",
      ],
    },
    {
      id: "fs5",
      q: "What does TypeScript mainly add to JavaScript?",
      options: [
        "Faster network requests",
        "A database",
        "Static type checking",
        "Automatic styling",
      ],
    },
  ],
  "Mobile Apps": [
    {
      id: "m1",
      q: "In Flutter, which widget type holds state that can change?",
      options: [
        "StatefulWidget",
        "StatelessWidget",
        "Container",
        "MaterialApp",
      ],
    },
    {
      id: "m2",
      q: "A network call runs when the user opens a screen. What should the screen show meanwhile?",
      options: [
        "A blank page",
        "The last screen, frozen",
        "A loading state",
        "An error",
      ],
    },
    {
      id: "m3",
      q: "How should an app store a login token?",
      options: [
        "In a plain text file",
        "In secure storage (Keychain or Keystore)",
        "In the source code",
        "In the app name",
      ],
    },
    {
      id: "m4",
      q: "What is the main benefit of an offline-first app?",
      options: [
        "It never needs a server",
        "It uses no storage",
        "It has no bugs",
        "It stays usable on a poor connection and syncs later",
      ],
    },
    {
      id: "m5",
      q: "A long list scrolls slowly. What is the usual fix?",
      options: [
        "Build only the items that are visible",
        "Build all items at start",
        "Add more animations",
        "Use bigger images",
      ],
    },
  ],
  "IoT & Embedded Engineer": [
    {
      id: "i1",
      q: "What is MQTT mainly used for?",
      options: [
        "Editing circuit boards",
        "Charging batteries",
        "Lightweight publish and subscribe messaging",
        "Rendering web pages",
      ],
    },
    {
      id: "i2",
      q: "What is BLE designed for?",
      options: [
        "Short-range, low-power wireless",
        "Long-range video streaming",
        "Wired power delivery",
        "Satellite positioning",
      ],
    },
    {
      id: "i3",
      q: "How do you save the most power on a battery ESP32 sensor that reports every 10 minutes?",
      options: [
        "Keep Wi-Fi always connected",
        "Deep sleep between readings",
        "Raise the CPU clock",
        "Poll the sensor continuously",
      ],
    },
    {
      id: "i4",
      q: "Why debounce a push button?",
      options: [
        "To make it brighter",
        "To increase voltage",
        "To save flash memory",
        "One press can produce several rapid signals",
      ],
    },
    {
      id: "i5",
      q: "What makes an over-the-air firmware update safe?",
      options: [
        "A larger file",
        "Verifying a signature and keeping a way to roll back",
        "Updating only at night",
        "Skipping checks to finish faster",
      ],
    },
  ],
  "Product Designer (UI/UX)": [
    {
      id: "u1",
      q: "What should come first when designing a feature?",
      options: [
        "Choosing colours",
        "Drawing the logo",
        "Understanding the user's problem",
        "Adding animation",
      ],
    },
    {
      id: "u2",
      q: "What is a design system?",
      options: [
        "Shared tokens, components and rules for using them",
        "One finished screen",
        "A drawing tool",
        "A list of fonts only",
      ],
    },
    {
      id: "u3",
      q: "Why does text contrast matter?",
      options: [
        "It makes files smaller",
        "It keeps text readable for more people",
        "It speeds up the server",
        "It is only a brand choice",
      ],
    },
    {
      id: "u4",
      q: "How do you find out whether a flow is usable?",
      options: [
        "Ask the designer",
        "Count the screens",
        "Add more help text",
        "Watch real users try it",
      ],
    },
    {
      id: "u5",
      q: "In Figma, what is a component for?",
      options: [
        "Exporting video",
        "Reusing an element so changes apply everywhere",
        "Writing backend code",
        "Storing passwords",
      ],
    },
  ],
  "DevOps, Cloud & QA": [
    {
      id: "d1",
      q: "What does a Docker image contain?",
      options: [
        "The app and what it needs to run",
        "Only the source code comments",
        "A physical server",
        "The user's data backups",
      ],
    },
    {
      id: "d2",
      q: "What does continuous integration do?",
      options: [
        "Deploys without any checks",
        "Replaces code review",
        "Builds and tests changes automatically when they are pushed",
        "Writes the features",
      ],
    },
    {
      id: "d3",
      q: "A secret was committed to a public repository. What do you do first?",
      options: [
        "Delete the file in a new commit",
        "Revoke and replace the secret",
        "Make the commit message vague",
        "Wait to see if it is misused",
      ],
    },
    {
      id: "d4",
      q: "What is a regression test for?",
      options: [
        "Measuring internet speed",
        "Designing screens",
        "Choosing a cloud provider",
        "Checking that something that worked has not broken",
      ],
    },
    {
      id: "d5",
      q: "A release breaks production. What is usually the best first move?",
      options: [
        "Roll back to the last good version",
        "Debug in production for a few hours",
        "Turn off the logs",
        "Ship another feature",
      ],
    },
  ],
  "Client Success & Operations Associate": [
    {
      id: "cs1",
      q: "A doctor says patients cannot see their appointment slots. What do you do first?",
      options: [
        "Promise that it will be fixed today",
        "Ask what they see and when it started, then try it yourself",
        "Tell them to reinstall the app",
        "Tell a developer that the app is broken",
      ],
    },
    {
      id: "cs2",
      q: "On a sales call a doctor says, “I'm too busy to learn new software.” What is the best reply?",
      options: [
        "“Don't worry, it is very easy.”",
        "Offer a discount straight away",
        "Ask what takes most of their day and show how one of those tasks gets shorter",
        "Go through every feature so they see the value",
      ],
    },
    {
      id: "cs3",
      q: "An AI tool drafted a reply to a doctor. What do you do before sending it?",
      options: [
        "Check the facts and remove anything private or made up",
        "Send it at once so the doctor is not kept waiting",
        "Make it longer so it looks thorough",
        "Add that AI wrote it, then send it unchecked",
      ],
    },
    {
      id: "cs4",
      q: "These arrive at the same time. Which do you handle first?",
      options: [
        "A request for a new report format",
        "A question about next month's invoice",
        "An update to the onboarding slides",
        "A doctor cannot open today's patient list during clinic hours",
      ],
    },
    {
      id: "cs5",
      q: "Which best shows that a new doctor's onboarding worked?",
      options: [
        "They received the welcome email",
        "They attended the training call",
        "They completed a real booking or consultation on their own",
        "Their account has been created",
      ],
    },
  ],
};

// Names used before the roles changed, still present on stored applications.
const FORMER_NAMES = {
  "AI & LLM Engineering": "AI Engineer",
  "Full-Stack Web": "Full-Stack Product Engineer",
  "IoT & Embedded": "IoT & Embedded Engineer",
  "UI/UX & Product Design": "Product Designer (UI/UX)",
};

/** The questions for a role that is open now, or null. */
export function questionsFor(role) {
  if (!CAREERS.tracks.includes(role)) return null;
  return [...QUIZ.Aptitude, ...QUIZ[role]];
}

/**
 * Returns "correct/total" per section, or blanks where the key does not cover
 * it. A key without the last five digits still scores every other set.
 */
export function score(answers, role, key = process.env.QUIZ_ANSWER_KEY || "") {
  const ids = Object.values(QUIZ)
    .flat()
    .map((question) => question.id);
  const valid =
    /^[0-3]+$/.test(key) &&
    (key.length === ids.length || key.length === ids.length - 5);
  const count = (list) =>
    valid && list?.every(({ id }) => ids.indexOf(id) < key.length)
      ? `${list.filter(({ id }) => answers?.[id] === Number(key[ids.indexOf(id)])).length}/${list.length}`
      : "";
  const set = FORMER_NAMES[role] ?? role;
  return {
    aptitudeScore: Object.hasOwn(QUIZ, set) ? count(QUIZ.Aptitude) : "",
    trackScore: Object.hasOwn(QUIZ, set) ? count(QUIZ[set]) : "",
  };
}
