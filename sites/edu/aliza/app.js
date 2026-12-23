{
  const SUB = {
    bn: { n: "Bangla", c: "#c9353a", l: "#ff7b7f" },
    ma: { n: "Maths", c: "#2459c7", l: "#7aa5f5" },
    el: { n: "English Literature", c: "#6a3fc6", l: "#a98bf0" },
    en: { n: "English Language", c: "#6a3fc6", l: "#a98bf0" },
    sp: { n: "Spelling", c: "#8a3fb0", l: "#c58be0" },
    is: { n: "Islamic Studies", c: "#0b7f5f", l: "#4fd3a8" },
    sc: { n: "Science", c: "#a86500", l: "#f0b050" },
    ar: { n: "Arabic", c: "#08788a", l: "#4fc8db" },
    qu: { n: "Al Quran", c: "#0b7f5f", l: "#4fd3a8" },
    rd: { n: "Reading", c: "#8a6608", l: "#e0c060" },
    mx: { n: "My mistakes", c: "#c9353a", l: "#ff7b7f" },
  };
  // Bangla and Arabic text get their own language so screen readers and
  // "Read to me" use the right voice.
  const langOf = (t) =>
    /[\u0980-\u09FF]/.test(t) ? "bn" : /[\u0600-\u06FF]/.test(t) ? "ar" : "";
  const LT = (t) => {
    const g = langOf(t);
    return g
      ? `<span lang="${g}"${g === "ar" ? ' dir="rtl"' : ""}>${esc(t)}</span>`
      : esc(t);
  };
  const canSpeak = () => "speechSynthesis" in window;
  function speak(t) {
    try {
      const u = new SpeechSynthesisUtterance(t),
        g = langOf(t);
      u.lang = g === "bn" ? "bn-BD" : g === "ar" ? "ar-SA" : "en-GB";
      u.rate = 0.9;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch {
      /* no voice */
    }
  }
  const sayBtn = (t) =>
    canSpeak()
      ? `<button class="mini speak" data-say="${esc(t)}">🔊 Read to me</button>`
      : "";
  const tc = (k) => `light-dark(${SUB[k].c},${SUB[k].l})`;
  const QSUB = ["bn", "el", "is", "ma", "sc", "sp", "en", "ar"];
  const L = {
    oakMaths:
      "https://thenational.academy/pupils/programmes/maths-primary-year-4/units",
    oakY4: "https://www.thenational.academy/pupils/years/year-4/subjects",
    oakCirc:
      "https://www.thenational.academy/pupils/lessons/what-are-circuit-diagrams-6ngk0c/intro",
    khan: "https://support.khanacademy.org/hc/en-us/articles/202487460-If-my-child-is-younger-than-age-13-what-login-options-are-there",
    nctb: "https://www.nctb.gov.bd",
  };
  const DAYS = {
    0: [
      [
        "bn",
        "Bangla",
        "One lesson or poem from Amar Bangla Boi, then write 3 short answers.",
        "nctb",
      ],
      [
        "ma",
        "Maths",
        "Practise this week's class topic. Show every step.",
        "oakMaths",
      ],
      "Charlie and the Chocolate Factory",
    ],
    1: [
      [
        "el",
        "English Literature",
        "Read one Charlie chapter, then write 3 answers in full sentences.",
      ],
      [
        "is",
        "Islamic Studies",
        "Learn one chapter, then write 3 short answers.",
      ],
      "A Bangla story or poem",
    ],
    2: [
      [
        "ma",
        "Maths",
        "Word problems, and fix the mistakes from class work.",
        "oakMaths",
      ],
      [
        "bn",
        "Bangla grammar",
        "Idioms, punctuation or one word with different meanings, plus spelling.",
      ],
      "Charlie and the Chocolate Factory",
    ],
    3: [
      [
        "is",
        "Islamic Studies practical",
        "One dua, hadith, or the steps of Wudhu or Salah. Say it aloud, then write it.",
      ],
      ["en", "English and spelling", "One unit page and 10 spelling words."],
      "A Bangla story or poem",
    ],
    4: [
      [
        "bn",
        "Bangla writing",
        "An essay, a letter or an English to Bangla translation (take turns each week).",
      ],
      null,
      "Any book you like",
    ],
  };
  const QMAP = {
    bn: "bn",
    ma: "ma",
    el: "el",
    is: "is",
    en: "en",
    sc: "sc",
    ar: "ar",
  };
  const GROUP = { bn: 0, el: 1, en: 3, is: 4, sc: 6, ar: 7, ma: 8 };
  const nextCh = (gi) => {
    const g = SYL[gi];
    if (!g) return 0;
    const id = planOrder(gi).find((x) => !S.syl.includes(x));
    return id ? +id.split("-")[1] : 0;
  };
  const EXAM = ["bn", "el", "is", "ma"];
  const DN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const SYL = [
    [
      "bn",
      "Bangla",
      [
        "গদ্য ১৪: অমল ও দইওয়ালা",
        "গদ্য ১৬: সোনার থালা",
        "গদ্য ১৮: মহিয়সী নারী",
        "গদ্য ২২: খলিফা উমর (রা.)",
        "পদ্য ৯: বৃষ্টির ছড়া",
        "পদ্য ১২: কাজলা দিদি",
        "পদ্য ১৫: প্রিয় স্বাধীনতা",
        "পদ্য ১৭: লিচু চোর",
        "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
        "ব্যাকরণ ২৬: বিরাম চিহ্ন",
        "ব্যাকরণ ২৭: বাগধারা",
        "রচনা: বাংলাদেশের ষড়ঋতু",
        "রচনা: ছাত্র জীবনের কর্তব্য",
        "অনুবাদ: English to Bangla",
        "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
        "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      ],
    ],
    [
      "el",
      "English Literature",
      [
        "16 The Oompa-Loompas",
        "17 Augustus Gloop Goes up the Pipe",
        "18 Down the Chocolate River",
        "19 The Inventing Room",
        "20 The Great Gum Machine",
        "21 Goodbye Violet",
        "22 Along the Corridor",
        "23 Square Sweets That Look Round",
        "24 Veruca in the Nut Room",
        "25 The Great Glass Lift",
        "26 The Television-Chocolate Room",
        "27 Mike Teavee is Sent by Television",
        "28 Only Charlie Left",
        "29 The Other Children Go Home",
        "30 Charlie's Chocolate Factory",
        "Learner's Book 9.1 The Mist",
      ],
    ],
    [
      "en",
      "English Language",
      [
        "Unit 5 Making the News (book and workbook)",
        "Unit 7 What Would You Do? (book and workbook)",
        "Unit 8 Food For Thought (book and workbook)",
      ],
    ],
    [
      "sp",
      "Spelling (Nelson Book 5)",
      [
        "15 Hyphens and apostrophes",
        "16 Ough",
        "18 Same letters, different sounds",
        "19 Homophones",
        "20 ious, eous, cious, tious",
        "21 cal, cial, tial",
        "22 ie",
        "24 Ey endings",
        "26 E or -e",
        "27 Tricky words",
        "28 Using a thesaurus",
      ],
    ],
    [
      "is",
      "Islamic Studies",
      [
        "8 Zakah, the purifying dues",
        "10 Fasting",
        "11 The fast of Ramadan",
        "12 Eid ul Fitr",
        "13 Hajj and Eid ul Adha",
        "17 Tahaarah, ritual purity",
        "18 Cleanliness",
        "21 The obligatory acts of Salah",
        "22 The Sunan acts of Salah",
        "24 The Islamic Calendar",
        "41 Fatima bint Muhammad",
      ],
    ],
    [
      "is",
      "Islamic practical guide",
      [
        "Islamic Aqidah: questions 7 to 11",
        "Islamic etiquettes: main points",
        "How to perform Wudhu, with supplications",
        "How to offer Salah: stages, duas and Dua of Witr",
        "Daily duas 12, 13, 15, 16, 18, 19, 20, 21",
        "Halal and haram lists",
        "Forty Hadith: hadith 7 and 11",
        "Sirah: questions 26 to 45 and 63 to 66",
        "Cleanliness in Islam: hadith 1 and 2",
      ],
    ],
    [
      "sc",
      "Science",
      [
        "6 Energy",
        "7 Properties of light",
        "8 Electrical circuits",
        "9 The Solar System",
        "10 Structure of the Earth",
      ],
    ],
    [
      "ar",
      "Arabic (Madinah Reader 3)",
      [
        "Lesson 6 Nominal and verbal sentences",
        "Lesson 7 Adverbials",
        "Lesson 8 Subject and object",
        "Lesson 9 Sentence and phrase",
        "Lesson 10 Use of li'anna (because)",
      ],
    ],
  ];
  const MT = [
    "Times tables",
    "Add and subtract",
    "Multiply",
    "Divide with remainders",
    "Fractions of amounts",
    "Perimeter",
    "Word problems",
  ];
  SYL.push(["ma", "Maths practice", MT]);

  const pad = (n) => String(n).padStart(2, "0");
  const ymd = (d) =>
    d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const at = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d, 12);
  };
  const weeksFrom = (d, base) =>
    Math.floor(Math.round((at(ymd(d)) - at(base)) / 864e5) / 7);
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c]
    );
  const R = (n) => Math.floor(Math.random() * n);
  const ri = (a, b) => a + R(b - a + 1);
  const shuf = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = R(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // ---------- storage ----------
  let S = { days: {}, syl: [], att: [], plan: null };
  try {
    const r = localStorage.getItem("aliza-plan-v1");
    if (r) S = Object.assign(S, JSON.parse(r));
  } catch {
    /* storage off */
  }
  if (!Array.isArray(S.att)) S.att = [];
  if (!S.plan || typeof S.plan !== "object")
    S.plan = { now: [], later: [], done: {}, tests: [] };
  let DB = null,
    where = "this device";
  const saveLocal = () => {
    try {
      localStorage.setItem("aliza-plan-v1", JSON.stringify(S));
    } catch {
      /* storage off */
    }
  };
  const put = (path, val) => {
    if (DB)
      DB.doc(path)
        .set(val)
        .catch(() => {});
  };
  // Hosted version: a small server keeps progress behind a family password.
  const API = window.ALIZA_API || "";
  let TOKEN = "";
  try {
    TOKEN = localStorage.getItem("aliza-token") || "";
  } catch {
    /* storage off */
  }
  let skipLogin = false,
    loginMsg = "",
    syncing = false;
  if (!S.dirty) S.dirty = { days: {}, syl: 0, att: {} };
  async function call(method, path, body) {
    const r = await fetch(API + path, {
      method,
      headers: Object.assign(
        { "Content-Type": "application/json" },
        TOKEN ? { Authorization: "Bearer " + TOKEN } : {}
      ),
      body: body ? JSON.stringify(body) : undefined,
    });
    if (r.status === 401 && path !== "/login") {
      TOKEN = "";
      try {
        localStorage.removeItem("aliza-token");
      } catch {
        /* storage off */
      }
      where = "this device";
      draw();
    }
    if (!r.ok)
      throw new Error((await r.json().catch(() => ({}))).error || "Not saved");
    return r.json();
  }
  async function pushDirty() {
    if (!API || !TOKEN) return;
    for (const k of Object.keys(S.dirty.days)) {
      try {
        await call("PUT", "/day/" + k, { done: S.days[k] || [] });
        delete S.dirty.days[k];
      } catch {
        break;
      }
    }
    if (S.dirty.syl) {
      try {
        await call("PUT", "/syl", { done: S.syl });
        S.dirty.syl = 0;
      } catch {
        /* try later */
      }
    }
    if (S.dirty.plan) {
      try {
        await call("PUT", "/plan", { plan: PL() });
        S.dirty.plan = 0;
      } catch {
        /* try later */
      }
    }
    for (const id of Object.keys(S.dirty.att)) {
      const a = S.att.find((t) => t.id === id);
      if (!a) {
        delete S.dirty.att[id];
        continue;
      }
      try {
        await call("POST", "/att", a);
        delete S.dirty.att[id];
      } catch {
        break;
      }
    }
    saveLocal();
  }
  async function serverSync() {
    if (!API || !TOKEN || syncing) return;
    syncing = true;
    try {
      const st = await call("GET", "/state");
      for (const k in st.days) if (!S.dirty.days[k]) S.days[k] = st.days[k];
      for (const k in S.days) if (!(k in st.days)) S.dirty.days[k] = 1;
      if (!S.dirty.syl) {
        if (st.syl.length) S.syl = st.syl;
        else if (S.syl.length) S.dirty.syl = 1;
      }
      if (!S.dirty.plan) {
        if (st.plan) S.plan = st.plan;
        else if (planUsed()) S.dirty.plan = 1;
      }
      const ids = new Set(st.att.map((a) => a.id));
      for (const a of st.att)
        if (!S.att.some((t) => t.id === a.id)) S.att.push(a);
      for (const a of S.att) if (!ids.has(a.id)) S.dirty.att[a.id] = 1;
      S.att.sort((x, y) => (x.at < y.at ? -1 : 1));
      where = "your family account online";
      await pushDirty();
      draw();
    } catch {
      /* offline: keep working on this device */
    }
    syncing = false;
  }
  async function login(pw) {
    loginMsg = "";
    try {
      const r = await call("POST", "/login", { password: pw });
      TOKEN = r.token;
      try {
        localStorage.setItem("aliza-token", TOKEN);
      } catch {
        /* storage off */
      }
      await serverSync();
    } catch (e) {
      loginMsg = e.message || "Could not sign in.";
    }
    draw();
  }
  function saveDay(k) {
    if (API) S.dirty.days[k] = 1;
    saveLocal();
    put("days/" + k, { done: S.days[k] || [] });
    pushDirty();
  }
  function saveSyl() {
    if (API) S.dirty.syl = 1;
    saveLocal();
    put("syl/main", { done: S.syl });
    pushDirty();
  }
  function savePlan() {
    if (API) S.dirty.plan = 1;
    saveLocal();
    put("syl/plan", PL());
    pushDirty();
  }
  function saveAtt(a) {
    if (API) S.dirty.att[a.id] = 1;
    saveLocal();
    put("att/" + a.id, a);
    pushDirty();
  }
  async function connect() {
    try {
      const use = window.claude && window.claude.use;
      if (!use) return;
      const db = await use("db");
      if (!db) return;
      const timer = new Promise((_, no) =>
        setTimeout(() => no(new Error("slow")), 10000)
      );
      const [d, s, a, pl] = await Promise.race([
        Promise.all([
          db.collection("days").get(),
          db.doc("syl/main").get(),
          db.collection("att").get(),
          db.doc("syl/plan").get(),
        ]),
        timer,
      ]);
      if (d.metadata && d.metadata.fromCache) return;
      const seen = {};
      for (const x of d.docs) {
        const k = x.id;
        seen[k] = 1;
        const v = x.data();
        if (v && Array.isArray(v.done)) S.days[k] = v.done.slice();
      }
      DB = db;
      where = "your Claude account";
      for (const k in S.days)
        if (!seen[k]) put("days/" + k, { done: S.days[k] });
      if (s.exists) {
        const v = s.data();
        if (v && Array.isArray(v.done)) S.syl = v.done.slice();
      } else if (S.syl.length) put("syl/main", { done: S.syl });
      const ids = {};
      for (const x of a.docs) {
        const v = x.data();
        if (v && v.id) {
          ids[v.id] = 1;
          if (!S.att.some((t) => t.id === v.id))
            S.att.push(JSON.parse(JSON.stringify(v)));
        }
      }
      for (const t of S.att) if (!ids[t.id]) put("att/" + t.id, t);
      if (pl && pl.exists) {
        const v = pl.data();
        if (v && typeof v === "object") S.plan = JSON.parse(JSON.stringify(v));
      } else if (planUsed()) put("syl/plan", PL());
      S.att.sort((x, y) => (x.at < y.at ? -1 : 1));
      saveLocal();
      draw();
    } catch {
      DB = null;
      where = "this device";
    }
  }

  // ---------- weekly plan ----------
  // The final term syllabus is spread over the weeks from Dec 26 to Apr 30, so
  // May is free for revision. Weeks start on Saturday. Winter vacation weeks get
  // a little more, Ramadan weeks a little less. Chapters taught in class "now"
  // come first, chapters moved "later" go last, and what is left is spread
  // again over the weeks that remain, so she still finishes by April 30.
  const WK0 = "2026-12-26",
    WKN = 18;
  function PL() {
    const p = S.plan;
    p.now = Array.isArray(p.now) ? p.now : [];
    p.later = Array.isArray(p.later) ? p.later : [];
    p.done = p.done && typeof p.done === "object" ? p.done : {};
    p.tests = Array.isArray(p.tests) ? p.tests : [];
    return p;
  }
  const planUsed = () => {
    const p = PL();
    return !!(
      p.now.length ||
      p.later.length ||
      p.tests.length ||
      Object.keys(p.done).length
    );
  };
  const today = () => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    return d;
  };
  const wkOf = (d) => Math.max(0, weeksFrom(d, WK0));
  const wkStart = (w) => {
    const d = at(WK0);
    d.setDate(d.getDate() + 7 * w);
    return d;
  };
  const wkFrom = (w) => (w === 0 ? "2026-12-01" : ymd(wkStart(w)));
  const wkWeight = (w) => {
    const s = ymd(wkStart(w));
    return s < "2027-01-09"
      ? 1.3
      : s >= "2027-02-06" && s <= "2027-03-06"
        ? 0.7
        : 1;
  };
  const MON = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const short = (d) => d.getDate() + " " + MON[d.getMonth()];
  const wkLabel = (w) => {
    const a = wkStart(w),
      b = new Date(a);
    b.setDate(a.getDate() + 6);
    return short(a) + " to " + short(b);
  };
  const chName = (id) => {
    const [g, i] = id.split("-").map(Number);
    return (SYL[g] && SYL[g][2][i]) || "";
  };
  const doneDay = (id) =>
    S.syl.includes(id) ? PL().done[id] || "2026-01-01" : null;
  function planOrder(gi) {
    const p = PL(),
      ids = SYL[gi][2].map((_, i) => gi + "-" + i);
    const now = p.now.filter((x) => ids.includes(x)),
      later = p.later.filter((x) => ids.includes(x) && !now.includes(x));
    return now.concat(
      ids.filter((x) => !now.includes(x) && !later.includes(x)),
      later
    );
  }
  // Week number for every chapter still to do at the start of week `from`.
  function assign(from, base) {
    const map = {},
      last = WKN - 1;
    SYL.forEach((g, gi) => {
      const order = base ? g[2].map((_, i) => gi + "-" + i) : planOrder(gi);
      const left = base
        ? order
        : order.filter((id) => {
            const d = doneDay(id);
            return !d || d >= wkFrom(from);
          });
      const ws = [];
      for (let w = from; w <= last; w++) ws.push(w);
      if (!ws.length) {
        left.forEach((id) => {
          map[id] = from;
        });
        return;
      }
      const tot = ws.reduce((a, w) => a + wkWeight(w), 0);
      left.forEach((id, i) => {
        let c = 0;
        for (const w of ws) {
          c += wkWeight(w);
          if (c / tot >= (i + 0.5) / left.length) {
            map[id] = w;
            break;
          }
        }
      });
    });
    return map;
  }
  const BASE = assign(0, true);
  function weekInfo(w) {
    const map = assign(w),
      items = Object.keys(map).filter((id) => map[id] === w);
    const from = wkFrom(w),
      to = ymd(wkStart(w + 1));
    const extra = Object.keys(PL().done).filter(
      (id) =>
        S.syl.includes(id) &&
        !items.includes(id) &&
        PL().done[id] >= from &&
        PL().done[id] < to
    );
    const all = items.concat(extra),
      done = all.filter((id) => doneDay(id));
    return { items: all, done, map };
  }
  // How far she is against the first plan (before any changes).
  function pace(gi) {
    const w = wkOf(today()),
      ids = SYL[gi][2].map((_, i) => gi + "-" + i);
    const want = ids.filter((id) => BASE[id] < w).length,
      have = ids.filter((id) => S.syl.includes(id)).length;
    return { total: ids.length, have, want, diff: have - want };
  }
  function markDone(id, on) {
    const p = PL(),
      i = S.syl.indexOf(id);
    if (on && i < 0) {
      S.syl.push(id);
      p.done[id] = ymd(today());
      p.now = p.now.filter((x) => x !== id);
    }
    if (!on && i >= 0) {
      S.syl.splice(i, 1);
      delete p.done[id];
    }
    saveSyl();
    savePlan();
  }
  const testsSoon = () =>
    PL()
      .tests.filter((t) => t.d >= ymd(today()))
      .sort((a, b) => (a.d < b.d ? -1 : 1));
  let WV = null,
    planMsg = "";
  function vWeek() {
    const tw = wkOf(today()),
      w = WV === null ? tw : WV,
      info = weekInfo(w),
      p = PL();
    const n = info.items.length,
      dn = info.done.length;
    const ahead = SYL.map((_, gi) => pace(gi)),
      behind = ahead.reduce((a, x) => a + Math.max(0, -x.diff), 0);
    let h = `<h2>My week</h2>`;
    if (w < WKN)
      h += `<div class="wkhead"><button class="mini" data-wv="${w - 1}" ${w <= 0 ? "disabled" : ""} aria-label="Week before">‹</button><b>Week ${w + 1} of ${WKN}</b><small>${wkLabel(w)}${w === tw ? " · this week" : ""}</small><button class="mini" data-wv="${w + 1}" aria-label="Next week">›</button></div>`;
    else
      h += `<div class="wkhead"><button class="mini" data-wv="${WKN - 1}" aria-label="Week before">‹</button><b>Revision month</b><small>May: practise every subject and do practice exams</small></div>`;
    if (w === tw)
      h += behind
        ? `<div class="note"><b>A little behind: ${behind} chapter${behind > 1 ? "s" : ""} to catch up.</b>They are in this week's list, so just follow it and you will be back on track.</div>`
        : `<div class="note good"><b>On track to finish by April 30!</b>Keep following your week.</div>`;
    h += `<small>${dn} of ${n} chapters done${w === tw ? " this week" : ""}</small><div class="prog"><i style="width:${n ? (dn / n) * 100 : 0}%"></i></div>`;
    const next = info.items.find((id) => !doneDay(id));
    if (next && w <= tw)
      h += `<button class="go" data-open="${next.replace("-", "|")}">Next: ${esc(chName(next))}</button>`;
    const gs = [...new Set(info.items.map((id) => +id.split("-")[0]))].sort(
      (a, b) => a - b
    );
    h += gs
      .map(
        (gi) =>
          `<div class="sub-h"><span style="color:${tc(SYL[gi][0])}">${esc(SYL[gi][1])}</span></div>` +
          info.items
            .filter((id) => +id.split("-")[0] === gi)
            .map((id) => {
              const d = doneDay(id),
                q = quizTried(id);
              const why = p.now.includes(id)
                ? "Taught in class"
                : BASE[id] < w && !d
                  ? "Catch up"
                  : "";
              return `<div class="chr"><button class="ch tickonly${d ? " done" : ""}" data-s="${id}" aria-pressed="${!!d}" aria-label="Done: ${esc(chName(id))}"><span class="box">${d ? "✓" : ""}</span></button><button class="chopen" data-open="${id.replace("-", "|")}"><span>${esc(chName(id))}</span><small>${d ? "Done" : q ? "Quiz tried, try again for 2 stars" : "Not started"}${why ? " · " + why : ""}</small></button></div>`;
            })
            .join("")
      )
      .join("");
    if (!n)
      h += `<p class="lead">${w >= WKN ? "No new chapters. This month is for revision." : "Nothing planned for this week."}</p>`;
    const tests = p.tests.filter(
      (t) => t.d >= wkFrom(w) && t.d < ymd(wkStart(w + 1))
    );
    if (tests.length)
      h +=
        `<h3>Class tests this week</h3>` +
        tests
          .map(
            (t) =>
              `<div class="note"><b>${esc(short(at(t.d)))}: ${esc(SYL[t.g] ? SYL[t.g][1] : "")}</b>${esc(t.note || "")}</div>`
          )
          .join("");
    if (w === tw) {
      h +=
        `<h3>Whole syllabus by April 30</h3>` +
        SYL.map((g, gi) => {
          const x = ahead[gi];
          return `<div class="sub-h"><span style="color:${tc(g[0])}">${esc(g[1])}</span><small>${x.have} of ${x.total}${x.diff < 0 ? ` · ${-x.diff} behind` : x.diff > 0 ? ` · ${x.diff} ahead` : " · on track"}</small></div><div class="prog"><i style="width:${(x.have / x.total) * 100}%;background:${SUB[g[0]].c}"></i></div>`;
        }).join("");
      h += vPlanEdit();
    }
    return h;
  }
  const quizTried = (id) => {
    const [g] = id.split("-").map(Number),
      c = chName(id);
    return S.att.some((a) => a.sub === SYL[g][0] && a.ch === c);
  };
  function vPlanEdit() {
    const p = PL(),
      soon = testsSoon();
    let h = `<h3>Match the plan to school</h3><p><small>Open a chapter in Learn and tap "We are doing this in class" or "Move it later". The rest of the plan moves to still finish by April 30.</small></p>`;
    const ch = p.now
      .map((id) => [id, "Doing in class now"])
      .concat(p.later.map((id) => [id, "Moved later"]));
    if (ch.length)
      h += `<div class="list">${ch.map(([id, t]) => `<div class="row2"><span>${esc(chName(id))}<br><small>${t}</small></span><button class="mini" data-pundo="${id}">Undo</button></div>`).join("")}</div>`;
    h += `<h3>Class tests</h3>`;
    if (soon.length)
      h += `<div class="list">${soon.map((t) => `<div class="row2"><span><b>${esc(short(at(t.d)))}</b> ${esc(SYL[t.g] ? SYL[t.g][1] : "")}<br><small>${esc(t.note || "")}</small></span><button class="mini" data-tdel="${esc(t.id)}">Remove</button></div>`).join("")}</div>`;
    h += `<form id="testf" class="recform"><input id="td" type="date" required aria-label="Test date" min="${ymd(today())}"><select id="tg" aria-label="Subject">${SYL.map((g, gi) => `<option value="${gi}">${esc(g[1])}</option>`).join("")}</select><input id="tn" maxlength="120" placeholder="What is in the test (optional)" aria-label="What is in the test"><button class="go">Add test</button></form>${planMsg ? `<div class="fb good">${esc(planMsg)}</div>` : ""}`;
    return h;
  }

  // ---------- day plan ----------
  let cur = new Date();
  cur.setHours(12, 0, 0, 0);
  let tab = "day",
    Q = null;
  function plan(d) {
    const k = ymd(d),
      w = d.getDay(),
      vac = k < "2027-01-11";
    const it = [],
      note = [];
    const add = (id, t, name, what, o = {}) =>
      it.push(Object.assign({ id, t, name, what }, o));
    if (k >= "2027-02-09" && k <= "2027-03-10")
      note.push([
        "Ramadan",
        "If you are fasting, do Block 1 only and rest more. A good month to learn the chapters on fasting, Ramadan and Eid ul-Fitr.",
      ]);
    if (vac)
      note.unshift([
        "Winter vacation",
        k <= "2026-12-30"
          ? "Catch-up week: practise the question types you lost marks on, Bangla spelling and conjunct letters, times tables to 12, Wudhu steps and Arabic words from lessons 1 to 5."
          : k <= "2027-01-06"
            ? "Head start week: Charlie chapters 16 to 19, Bangla prose 14 and poem 9, Islamic Studies chapters 8 and 10, Science chapter 6, Spelling units 15 and 16."
            : "Getting ready for school: light review, and wake up at 6:30 AM.",
      ]);
    const rev = k >= "2027-05-01";
    if (!vac && !rev)
      note.push([
        "Final term chapters",
        "About one new chapter a week in each subject. All chapters done by the end of April.",
      ]);
    if (rev)
      note.push([
        "Revision month",
        "All chapters are done. Each block revises one chapter you found hard, then do its quick quiz. Practice exams on Wednesday and Saturday.",
      ]);
    if (w === 5) {
      add(
        "fri1",
        "All day",
        "Rest day",
        "Jumu'ah, family time and outdoor play.",
        { calm: 1 }
      );
      add("sal", "Evening", "Fill in my Salah report", "", {
        sub: "is",
        tick: 1,
      });
      add(
        "read",
        "Before bed",
        "Reading for 15 minutes",
        "Any book you like.",
        { sub: "rd", tick: 1 }
      );
      return { it, note, label: "Rest day" };
    }
    if (w === 6) {
      const s = EXAM[((weeksFrom(d, "2026-12-26") % 4) + 4) % 4];
      add(
        "x1",
        "10:00 to 10:30 AM",
        "Practice exam: " + SUB[s].n,
        "Write your answers like in the real exam. Leave no question blank.",
        { sub: s, tick: 1, quiz: s }
      );
      add("x2", "10:30 to 10:40 AM", "Break", "", { calm: 1 });
      add(
        "x3",
        "10:40 to 10:55 AM",
        "Mark it together",
        "Fix the mistakes with a grown-up.",
        { tick: 1 }
      );
      add(
        "x4",
        "10:55 to 11:00 AM",
        "Check my diary and next week",
        "School diary, Salah report and next week's plan.",
        { tick: 1 }
      );
      add("qu", "After Maghrib", "Quran recitation", "10 minutes.", {
        sub: "qu",
        tick: 1,
      });
      add(
        "read",
        "Before bed",
        "Reading for 15 minutes",
        "Charlie and the Chocolate Factory.",
        { sub: "rd", tick: 1 }
      );
      return { it, note, label: "Saturday review" };
    }
    if (k === "2026-12-23") {
      note.unshift([
        "Your first day!",
        "Tonight is short and fun: one Bangla chapter and a Maths game. Then the full plan starts tomorrow morning.",
      ]);
      add(
        "f1",
        "7:00 to 7:25 PM",
        "Block 1: Bangla, the six seasons",
        "Tap Learn below to open ‘রচনা: বাংলাদেশের ষড়ঋতু’. Read the lesson, play the seasons game, then take its quiz.",
        { sub: "bn", tick: 1, quiz: "bn", learn: 0, learnAt: 11 }
      );
      add("f2", "7:25 to 7:35 PM", "Break: water and a snack", "", { calm: 1 });
      add(
        "f3",
        "7:35 to 7:55 PM",
        "Block 2: Maths times tables",
        "Take the Maths quiz on Times tables. Try for 3 stars!",
        { sub: "ma", tick: 1, quiz: "ma", learn: 8, learnAt: 0 }
      );
      add("sal", "Evening", "Fill in my Salah report", "", {
        sub: "is",
        tick: 1,
      });
      add("read", "8:30 to 8:45 PM", "Reading", "Any book you like.", {
        sub: "rd",
        tick: 1,
      });
      add("bed", "9:00 PM", "Bedtime", "", { calm: 1 });
      return { it, note, label: "First day" };
    }
    const D = DAYS[w].slice();
    let b2 = D[1];
    if (w === 4)
      b2 =
        weeksFrom(d, "2026-12-24") % 2 === 0
          ? [
              "sc",
              "Science",
              "One chapter and its activity book page.",
              "oakCirc",
            ]
          : ["ar", "Arabic", "One lesson from Madinah Arabic Reader 3."];
    if (rev) {
      const r = (b) => [
        b[0],
        b[1] + " revision",
        "Revise one chapter you found hard, then do the quick quiz.",
        b[3],
      ];
      D[0] = r(D[0]);
      b2 =
        w === 3
          ? [
              EXAM[(weeksFrom(d, "2026-12-26") + 3) % 4],
              "Practice exam: " +
                SUB[EXAM[(weeksFrom(d, "2026-12-26") + 3) % 4]].n,
              "30 minutes, like the real exam. Mark it together after.",
            ]
          : r(b2);
    }
    const blk = (id, t, b) =>
      add(id, t, "Block " + id.slice(1) + ": " + b[1], b[2], {
        sub: b[0],
        tick: 1,
        link: b[3],
        quiz: QMAP[b[0]],
        learn: /practical/i.test(b[1]) ? 5 : GROUP[b[0]],
      });
    if (vac) {
      add(
        "w",
        k >= "2027-01-07" ? "6:30 AM" : "8:00 AM",
        "Wake up and breakfast",
        "",
        { calm: 1 }
      );
      blk("b1", "10:00 to 10:30 AM", D[0]);
      add("br", "10:30 to 10:45 AM", "Break and a snack", "", { calm: 1 });
      blk("b2", "10:45 to 11:10 AM", b2);
      add(
        "wp",
        "11:10 to 11:30 AM",
        "Written practice",
        "3 exam-style answers or 10 spelling words.",
        { tick: 1 }
      );
      add("pl", "Afternoon", "Play and family time", "", { calm: 1 });
      add(
        "vid",
        "5:00 to 5:20 PM",
        "One video lesson (extra)",
        "With a grown-up nearby. See Links.",
        { tick: 1, opt: 1 }
      );
      add("qu", "After Maghrib", "Quran recitation", "10 minutes.", {
        sub: "qu",
        tick: 1,
      });
      add("sal", "Evening", "Fill in my Salah report", "", {
        sub: "is",
        tick: 1,
      });
      add("read", "8:00 to 8:20 PM", "Reading", D[2] + ".", {
        sub: "rd",
        tick: 1,
      });
      add("bed", "9:00 PM", "Bedtime", "", { calm: 1 });
    } else {
      add("w", "6:30 AM", "Wake up, Fajr, wash", "", { calm: 1 });
      add(
        "sp",
        "7:00 AM",
        "Breakfast and today's spelling words",
        "5 minutes on the spelling words.",
        { tick: 1 }
      );
      add("sch", "8:15 AM to 2:00 PM", "School", "", { calm: 1 });
      add("pl", "2:00 to 4:00 PM", "Lunch, rest and play", "", { calm: 1 });
      blk("b1", "4:00 to 4:25 PM", D[0]);
      add("br", "4:25 to 4:35 PM", "Break: water and a snack", "", { calm: 1 });
      blk("b2", "4:35 to 4:55 PM", b2);
      add("qu", "After Maghrib", "Quran recitation", "10 minutes.", {
        sub: "qu",
        tick: 1,
      });
      add(
        "hw",
        "7:00 to 7:30 PM",
        "School homework",
        "If there's a lot, skip Block 2 that day.",
        { tick: 1 }
      );
      add("sal", "Evening", "Fill in my Salah report", "", {
        sub: "is",
        tick: 1,
      });
      add("read", "8:15 to 8:30 PM", "Reading", D[2] + ".", {
        sub: "rd",
        tick: 1,
      });
      add("bag", "8:45 PM", "Pack my school bag", "", { tick: 1 });
      add("bed", "9:00 PM", "Bedtime", "", { calm: 1 });
    }
    return {
      it,
      note,
      label: vac ? "Vacation day" : rev ? "Revision day" : "School day",
    };
  }
  const need = (p) => p.it.filter((i) => i.tick && !i.opt);
  const doneOn = (k, id) => (S.days[k] || []).includes(id);
  const full = (d) => {
    const p = plan(d),
      k = ymd(d),
      n = need(p);
    return n.length > 0 && n.every((i) => doneOn(k, i.id));
  };
  function streak() {
    const days = new Set(S.att.map((a) => a.day));
    for (const k in S.days) if (full(at(k))) days.add(k);
    let d = new Date();
    d.setHours(12, 0, 0, 0);
    if (!days.has(ymd(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (days.has(ymd(d)) || (d.getDay() === 5 && n > 0)) {
      if (days.has(ymd(d))) n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  const points = () => S.att.reduce((s, a) => s + (a.stars || 0), 0);

  // ---------- quiz ----------
  function mathQ(topic) {
    const t = topic || MT[R(MT.length)];
    let q, a;
    let why = "";
    if (t === "Times tables") {
      const x = ri(2, 12),
        y = ri(2, 12);
      q = `${x} × ${y} = ?`;
      a = x * y;
      why = `${x} × ${y} = ${a}. If you forget, use a fact you know: ${x} × ${y - 1} = ${x * (y - 1)}, then add one more ${x}.`;
    } else if (t === "Add and subtract") {
      if (R(2)) {
        const x = ri(120, 699),
          y = ri(100, 299);
        q = `${x} + ${y} = ?`;
        a = x + y;
        why = `Write them in columns and add the ones first, then tens, then hundreds. Carry 1 when a column makes 10 or more. ${x} + ${y} = ${a}. Check: ${a} − ${y} = ${x}.`;
      } else {
        const x = ri(400, 999),
          y = ri(100, x - 50);
        q = `${x} − ${y} = ?`;
        a = x - y;
        why = `Write them in columns and take away the ones first. If the top digit is smaller, exchange 1 ten for 10 ones. ${x} − ${y} = ${a}. Check: ${a} + ${y} = ${x}.`;
      }
    } else if (t === "Multiply") {
      const x = ri(12, 99),
        y = ri(3, 9);
      q = `${x} × ${y} = ?`;
      a = x * y;
      const tn = x - (x % 10),
        on = x % 10;
      why = `Split ${x} into ${tn} and ${on}. ${tn} × ${y} = ${tn * y} and ${on} × ${y} = ${on * y}. Add them: ${tn * y} + ${on * y} = ${a}.`;
    } else if (t === "Divide with remainders") {
      const y = ri(3, 9),
        qq = ri(4, 12),
        r = ri(1, y - 1),
        x = y * qq + r;
      const right = `${qq} r ${r}`;
      const opts = [
        right,
        `${qq} r ${r === 1 ? 2 : r - 1}`,
        `${qq + 1} r ${r}`,
      ];
      return {
        q: `${x} ÷ ${y} = ?`,
        o: shuf(opts),
        a: right,
        ch: t,
        sub: "ma",
        why: `${y} × ${qq} = ${y * qq}. ${x} − ${y * qq} = ${r} left over. So the answer is ${qq} r ${r}. The remainder must be smaller than ${y}.`,
      };
    } else if (t === "Fractions of amounts") {
      const f = [
          [2, "½"],
          [4, "¼"],
          [3, "⅓"],
          [5, "⅕"],
        ][R(4)],
        n = f[0] * ri(2, 12);
      q = `What is ${f[1]} of ${n}?`;
      a = n / f[0];
      why = `To find ${f[1]}, divide by ${f[0]}: ${n} ÷ ${f[0]} = ${a}.`;
    } else if (t === "Perimeter") {
      const l = ri(4, 15),
        w = ri(2, l);
      q = `A rectangle is ${l} cm long and ${w} cm wide. What is its perimeter in cm?`;
      a = 2 * (l + w);
      why = `Perimeter is all the way round. Add all four sides: ${l} + ${w} + ${l} + ${w} = ${a} cm.`;
    } else {
      const k = R(4);
      if (k === 0) {
        const b = ri(3, 9),
          p = ri(4, 12);
        q = `Aliza has ${b} boxes with ${p} pencils in each box. How many pencils does she have?`;
        a = b * p;
        why = `Same number in each box means multiply: ${b} × ${p} = ${a}.`;
      } else if (k === 1) {
        const t2 = ri(150, 500),
          s = ri(20, t2 - 30);
        q = `A shop had ${t2} mangoes. It sold ${s}. How many are left?`;
        a = t2 - s;
        why = `"How many are left" means take away: ${t2} − ${s} = ${a}.`;
      } else if (k === 2) {
        const p = ri(15, 60),
          n = ri(2, 6);
        q = `A pen costs ${p} taka. How much do ${n} pens cost, in taka?`;
        a = p * n;
        why = `${n} pens at ${p} taka each means multiply: ${p} × ${n} = ${a} taka.`;
      } else {
        const g = ri(3, 8),
          e = ri(4, 9),
          n = g * e;
        q = `${n} sweets are shared equally between ${g} children. How many does each child get?`;
        a = e;
        why = `Sharing equally means divide: ${n} ÷ ${g} = ${e}.`;
      }
    }
    return { q, a: String(a), typed: 1, ch: t, sub: "ma", why };
  }
  function bankQs(sub, ch) {
    const b = (window.BANK && window.BANK[sub]) || [];
    return b
      .filter((x) => !ch || x[0] === ch)
      .map((x) => ({
        q: x[1],
        o: shuf(x[2]),
        a: x[2][0],
        ch: x[0],
        why: x[3] || "",
        sub,
      }));
  }
  function writeCards(sub, ch) {
    const w = (window.WRITE && window.WRITE[sub]) || [];
    return w
      .filter((x) => !ch || x[0] === ch)
      .map((x) => ({ q: x[1], m: x[2], ch: x[0] }));
  }
  function chapters(sub) {
    if (sub === "ma") return MT;
    const set = [];
    for (const x of ((window.BANK && window.BANK[sub]) || []).concat(
      (window.WRITE && window.WRITE[sub]) || []
    ))
      if (!set.includes(x[0])) set.push(x[0]);
    return set;
  }
  function startQuiz(sub, ch) {
    let qs,
      wr = [];
    if (sub === "ma") {
      qs = [];
      for (let i = 0; i < 8; i++) qs.push(mathQ(ch));
    } else if (sub === "mx") {
      qs = mistakes()
        .slice(0, 8)
        .map((m) => Object.assign({}, m, { o: m.o ? shuf(m.o) : undefined }));
    } else {
      qs = shuf(bankQs(sub, ch)).slice(0, 8);
      wr = shuf(writeCards(sub, ch)).slice(0, ch ? 2 : 1);
    }
    if (!qs.length && !wr.length) {
      Q = { sub, phase: "empty" };
      return;
    }
    Q = {
      sub,
      ch: ch || "",
      qs,
      i: 0,
      res: [],
      wr,
      wi: 0,
      wres: [],
      phase: qs.length ? "q" : "write",
      given: "",
      show: 0,
    };
  }
  function answer(given) {
    const q = Q.qs[Q.i];
    const norm = (s) => String(s).trim().replace(/\s+/g, " ").toLowerCase();
    const ok = q.typed ? norm(given) === norm(q.a) : given === q.a;
    Q.res.push({
      q: q.q,
      a: q.a,
      given,
      ok,
      o: q.o,
      typed: q.typed,
      ch: q.ch,
      sub: q.sub || Q.sub,
      why: q.why || "",
      retry: q.retry ? 1 : 0,
    });
    if (q.retry && ok && Q.res[q.of]) Q.res[q.of].fixed = 1;
    Q.given = given;
    Q.phase = "fb";
  }
  function similar(q) {
    const sub = q.sub || Q.sub;
    if (sub === "ma") return mathQ(q.ch);
    const asked = new Set(Q.qs.map((x) => x.q));
    const pool = bankQs(sub, q.ch).filter((x) => !asked.has(x.q));
    return pool.length
      ? pool[R(pool.length)]
      : Object.assign({}, q, { o: q.o ? shuf(q.o) : undefined });
  }
  function next() {
    if (Q.phase === "fb") {
      const r = Q.res[Q.res.length - 1],
        q = Q.qs[Q.i];
      if (!r.ok && !q.retry) {
        Q.qs.splice(
          Q.i + 1,
          0,
          Object.assign(similar(q), { retry: 1, of: Q.res.length - 1 })
        );
      }
      Q.i++;
      Q.given = "";
      Q.phase = Q.i < Q.qs.length ? "q" : Q.wr.length ? "write" : "done";
    } else if (Q.phase === "write") {
      Q.wi++;
      Q.show = 0;
      if (Q.wi >= Q.wr.length) Q.phase = "done";
    }
    if (Q.phase === "done") finish();
  }
  function finish() {
    const first = Q.res.filter((r) => !r.retry),
      n = first.length,
      c = first.filter((r) => r.ok).length,
      pct = n ? c / n : 1;
    const stars = pct >= 0.8 ? 3 : pct >= 0.6 ? 2 : 1;
    const now = new Date();
    const a = {
      id: now.getTime().toString(36) + R(1e6).toString(36),
      at: ymd(now) + " " + pad(now.getHours()) + ":" + pad(now.getMinutes()),
      day: ymd(now),
      sub: Q.sub,
      ch: Q.ch,
      score: c,
      total: n,
      stars,
      wrong: first
        .filter((r) => !r.ok)
        .map((r) => ({
          q: r.q,
          a: r.a,
          given: r.given,
          o: r.o || null,
          typed: r.typed ? 1 : 0,
          sub: r.sub,
          ch: r.ch || "",
          why: r.why || "",
          fixed: r.fixed ? 1 : 0,
        })),
      learned: first.filter((r) => r.fixed).length,
      wr: { got: Q.wres.filter(Boolean).length, total: Q.wres.length },
    };
    if (Q.sub === "mx") a.right = first.filter((r) => r.ok).map((r) => r.q);
    S.att.push(a);
    saveAtt(a);
    Q.att = a;
    if (a.ch && stars >= 2) {
      const gi = SYL.findIndex((g) => g[0] === Q.sub && g[2].includes(a.ch));
      if (gi >= 0) {
        const id = gi + "-" + SYL[gi][2].indexOf(a.ch);
        if (!S.syl.includes(id)) {
          markDone(id, true);
          a.marked = 1;
        }
      }
    }
  }
  function mistakes() {
    const fixed = new Set(),
      out = [],
      seen = new Set();
    for (let i = S.att.length - 1; i >= 0; i--) {
      const a = S.att[i];
      if (a.sub === "mx") continue;
      for (const w of a.wrong || []) {
        if (seen.has(w.q) || w.fixed) continue;
        seen.add(w.q);
        out.push({
          q: w.q,
          a: w.a,
          o: w.o || undefined,
          typed: w.typed,
          sub: w.sub || a.sub,
          ch: w.ch || a.ch,
          why: w.why || "",
        });
      }
    }
    // drop mistakes answered right in a later "My mistakes" quiz
    for (const a of S.att)
      if (a.sub === "mx") for (const r of a.right || []) fixed.add(r);
    return out.filter((m) => !fixed.has(m.q)).slice(0, 20);
  }

  // ---------- views ----------
  function head() {
    const k = ymd(cur),
      t = ymd(new Date()),
      h = new Date().getHours();
    document.getElementById("hi").textContent =
      k === t
        ? h < 12
          ? "Good morning, Aliza!"
          : h < 17
            ? "Good afternoon, Aliza!"
            : "Good evening, Aliza!"
        : "Aliza's plan";
    document.getElementById("date").textContent = cur.toLocaleDateString(
      "en-GB",
      { weekday: "long", day: "numeric", month: "long" }
    );
    document.getElementById("mode").textContent = plan(cur).label;
    document.getElementById("score").textContent =
      (streak()
        ? `Streak: ${streak()} day${streak() > 1 ? "s" : ""}`
        : "Start your streak today!") + ` · Quiz stars: ${points()}`;
    const s = new Date(cur);
    s.setDate(s.getDate() - s.getDay());
    let h2 = "";
    for (let i = 0; i < 7; i++) {
      const d = new Date(s);
      d.setDate(s.getDate() + i);
      const ok = full(d);
      h2 += `<button class="wd${ymd(d) === k ? " on" : ""}" data-d="${ymd(d)}" aria-label="${DN[i]}${ok ? ", all done" : ""}"><b>${DN[i]}</b><span class="${ok ? "st" : ""}">${ok ? "★" : i === 5 ? "☾" : "·"}</span></button>`;
    }
    document.getElementById("week").innerHTML = h2;
  }
  function vDay() {
    const p = plan(cur),
      k = ymd(cur),
      n = need(p),
      dn = n.filter((i) => doneOn(k, i.id)).length;
    let h = "";
    const nowI = k === ymd(today()) ? n.find((i) => !doneOn(k, i.id)) : null;
    if (nowI) {
      const la =
        nowI.learn !== undefined ? (nowI.learnAt ?? nextCh(nowI.learn)) : null;
      h += `<div class="now"><small>Do this now</small><h3>${LT(nowI.name)}</h3><small>${esc(nowI.t)}</small><div class="acts">${la !== null ? `<button class="go" data-open="${nowI.learn}|${la}">Start: ${LT(SYL[nowI.learn][2][la])}</button>` : nowI.quiz && QSUB.includes(nowI.quiz) ? `<button class="go" data-q="${nowI.quiz}">Start the quiz</button>` : ""}</div><p><small>Tick it below when you finish.</small></p></div>`;
    } else if (k === ymd(today()) && n.length)
      h += `<div class="yay"><span class="st">★</span> All done for today!</div>`;
    h += p.note
      .map((x) => `<div class="note"><b>${esc(x[0])}</b>${esc(x[1])}</div>`)
      .join("");
    if (k === ymd(today())) {
      const wi = weekInfo(wkOf(today())),
        nx = wi.items.find((id) => !doneDay(id));
      for (const t of testsSoon().filter(
        (t) => (at(t.d) - today()) / 864e5 <= 7
      ))
        h += `<div class="note"><b>Class test ${t.d === k ? "today" : "on " + DN[at(t.d).getDay()] + " " + short(at(t.d))}: ${esc(SYL[t.g] ? SYL[t.g][1] : "")}</b>${esc(t.note || "Revise this subject's chapters and take its quiz.")}</div>`;
      if (wi.items.length)
        h += `<div class="note good"><b>My week: ${wi.done.length} of ${wi.items.length} chapters done</b>${nx ? `Next: ${esc(chName(nx))}` : "All done this week. Brilliant!"}<div class="acts">${nx ? `<button class="mini" data-open="${nx.replace("-", "|")}">Learn it now</button> ` : ""}<button class="mini" data-tab="week">See my week</button></div></div>`;
    }
    h += `<small>${dn} of ${n.length} done today</small><div class="prog"><i style="width:${n.length ? (dn / n.length) * 100 : 0}%"></i></div>`;
    h += p.it
      .map((i) => {
        const d = i.tick && doneOn(k, i.id),
          s = i.sub && SUB[i.sub];
        return `<div class="it${d ? " done" : ""}${i.calm ? " calm" : ""}"><div class="tm">${esc(i.t)}</div><div>${s ? `<span class="tag" style="background:${s.c}">${esc(s.n)}</span>` : ""}<h3>${esc(i.name)}</h3>${i.what ? `<p>${esc(i.what)}</p>` : ""}<div class="acts">${i.learn !== undefined ? `<button class="mini learnb" data-open="${i.learn}|${i.learnAt ?? nextCh(i.learn)}">Learn: ${esc(SYL[i.learn][2][i.learnAt ?? nextCh(i.learn)])}</button>` : ""}${i.quiz && QSUB.includes(i.quiz) ? `<button class="mini" data-q="${i.quiz}">Quick quiz</button>` : ""}${i.link ? `<a class="mini" href="${L[i.link]}" target="_blank" rel="noopener">Video help</a>` : ""}</div>${i.opt ? `<span class="optnote">Extra, not needed for today's star</span>` : ""}</div>${i.tick ? `<button class="tick${d ? " done" : ""}" data-t="${i.id}" aria-pressed="${!!d}" aria-label="Mark ${esc(i.name)} done">${d ? "✓" : ""}</button>` : "<span></span>"}</div>`;
      })
      .join("");
    if (n.length && dn === n.length)
      h += `<div class="yay"><span class="st">★</span> Well done, Aliza! You earned today's star.</div>`;
    const s = new Date(cur);
    s.setDate(s.getDate() - s.getDay());
    let c = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(s);
      d.setDate(s.getDate() + i);
      if (full(d)) c++;
    }
    if (c >= 5)
      h += `<div class="note"><b>${c} stars this week!</b>Show a grown-up: 5 stars means a small treat.</div>`;
    return h;
  }
  function vQuiz() {
    if (!Q || Q.phase === "pick") {
      const mc = mistakes().length;
      return `<h2>Quiz time</h2><p class="lead">Pick a subject. No timer, no rush. Each quiz gives you up to 3 stars.</p><div class="grid">${QSUB.map((s) => `<button class="sbtn" style="--c:${SUB[s].c}" data-qs="${s}"><b>${esc(SUB[s].n)}</b><small>${s === "ma" ? "New sums every time" : chapters(s).length + " chapters"}</small></button>`).join("")}${mc ? `<button class="sbtn" style="--c:${SUB.mx.c}" data-qs="mx"><b>My mistakes</b><small>${mc} to practise again</small></button>` : ""}</div><p><small>Maths and the four weak subjects come first. Al Quran and ICT have no quizzes yet.</small></p>`;
    }
    if (Q.phase === "ch") {
      const chs = chapters(Q.sub);
      return `<button class="back" data-go="pick">‹ Subjects</button><h2 style="color:${tc(Q.sub)}">${esc(SUB[Q.sub].n)}</h2><p class="lead">Which part do you want to practise?</p><div class="list"><button class="row" data-qc="">Everything mixed</button>${chs.map((c, i) => `<button class="row" data-qc="${i}">${esc(c)}</button>`).join("")}</div>`;
    }
    if (Q.phase === "empty")
      return `<button class="back" data-go="pick">‹ Subjects</button><p class="lead">No questions here yet.</p>`;
    const top = `<div class="qtop"><span class="tag" style="background:${SUB[Q.sub].c}">${esc(SUB[Q.sub].n)}</span> <small>${esc(Q.ch)}</small><button class="back" data-go="pick">Stop</button></div>`;
    const tot = Q.qs.length + Q.wr.length,
      pos = Q.phase === "write" ? Q.qs.length + Q.wi : Q.i;
    const bar = `<div class="prog"><i style="width:${tot ? (Math.min(pos, tot) / tot) * 100 : 0}%"></i></div>`;
    if (Q.phase === "q" || Q.phase === "fb") {
      const q = Q.qs[Q.i],
        fb = Q.phase === "fb",
        r = fb ? Q.res[Q.res.length - 1] : null;
      let h =
        top +
        bar +
        (q.retry
          ? `<small class="again">Try a similar one, so you really learn it</small>`
          : `<small>Question ${Q.qs.slice(0, Q.i + 1).filter((x) => !x.retry).length} of ${Q.qs.filter((x) => !x.retry).length}</small>`) +
        `<p class="qq">${esc(q.q)}</p>`;
      if (q.typed) {
        h += `<form id="tf"><input id="ta" inputmode="numeric" autocomplete="off" aria-label="Your answer" ${fb ? "disabled" : ""} value="${esc(fb ? r.given : "")}"><button class="go" ${fb ? "disabled" : ""}>Check</button></form>`;
      } else {
        h += `<div class="opts">${q.o
          .map((o, i) => {
            let c = "";
            if (fb) {
              if (o === q.a) c = " right";
              else if (o === r.given) c = " wrong";
            }
            return `<button class="opt${c}" data-o="${i}" ${fb ? "disabled" : ""}>${esc(o)}</button>`;
          })
          .join("")}</div>`;
      }
      if (fb) {
        const more =
          Q.i + 1 < Q.qs.length || Q.wr.length || (!r.ok && !q.retry);
        h += `<div class="fb ${r.ok ? "good" : "nope"}">${r.ok ? (q.retry ? "You've learned it! Well done." : ["Great job!", "Brilliant!", "Yes, that's right!", "Super!"][R(4)]) : `Not quite. The right answer is <b>${esc(q.a)}</b>.`}</div>`;
        if (!r.ok) {
          h += `<div class="model why"><small>Why</small><p>${esc(q.why || "Look at this chapter's lesson again, then try once more.")}</p>${r.given && !q.typed ? `<p><small>“${esc(r.given)}” is not right here.</small></p>` : ""}</div>`;
        }
        h += `<button class="go" data-next="1">${!r.ok && !q.retry ? "Try a similar question" : more ? "Next" : "See my stars"}</button>`;
      }
      return h;
    }
    if (Q.phase === "write") {
      const w = Q.wr[Q.wi];
      return (
        top +
        bar +
        `<div class="note"><b>Write it in your copy</b>Like in the exam. Then check with a grown-up.</div><p class="qq">${esc(w.q)}</p>${Q.show ? `<div class="model"><small>A good answer</small><p>${esc(w.m)}</p></div><div class="opts"><button class="opt" data-w="1">I got it right</button><button class="opt" data-w="0">I need more practice</button></div>` : `<button class="go" data-show="1">I've written it. Show the answer</button>`}`
      );
    }
    if (Q.phase === "done") {
      const a = Q.att;
      const msg =
        a.stars === 3
          ? "Amazing work, Aliza!"
          : a.stars === 2
            ? "Good work! A little more practice and you'll get 3 stars."
            : "Well tried! Let's practise these again soon.";
      return `<div class="qdone"><div class="stars" role="img" aria-label="${a.stars} of 3 stars">${[1, 2, 3].map((i) => `<span class="${i <= a.stars ? "st" : "off"}">★</span>`).join("")}</div><h2>${esc(msg)}</h2><p class="lead">${a.total ? `${a.score} of ${a.total} right.` : ""}${a.wr.total ? ` Written answers: ${a.wr.got} of ${a.wr.total} right.` : ""}${a.learned ? ` You fixed ${a.learned} mistake${a.learned > 1 ? "s" : ""} on a second try.` : ""}</p>${a.marked ? `<div class="fb good">This chapter is now done in your week plan! <span class="st">★</span></div>` : ""}<div class="opts"><button class="opt" data-again="1">Try again</button>${a.marked ? `<button class="opt" data-tab="week">See my week</button>` : ""}${(() => {
        const nx = weekInfo(wkOf(today())).items.find((id) => !doneDay(id));
        return nx
          ? `<button class="go" data-open="${nx.replace("-", "|")}">Next: ${LT(chName(nx))}</button>`
          : "";
      })()}<button class="opt" data-go="pick">Another quiz</button><button class="opt" data-tab="res">See my results</button></div></div>`;
    }
    return "";
  }
  function vRes() {
    const A = S.att.filter((a) => a.total || (a.wr && a.wr.total));
    let h = `<h2>My results</h2><p class="lead">Saved on ${esc(where)}. Grown-ups can check here how Aliza is doing.</p>`;
    if (!A.length)
      return h + `<p>No quizzes yet. Try one from the Quiz tab!</p>`;
    h +=
      `<div class="sum">` +
      [...QSUB, "mx"]
        .map((s) => {
          const xs = A.filter((a) => a.sub === s && a.total);
          if (!xs.length) return "";
          const last = xs.slice(-6),
            avg = Math.round(
              (xs.reduce((t, a) => t + a.score / a.total, 0) / xs.length) * 100
            );
          return `<div class="sr"><div class="srh"><b style="color:${tc(s)}">${esc(SUB[s].n)}</b><small>${xs.length} quiz${xs.length > 1 ? "zes" : ""} · average ${avg}%</small></div><div class="bars">${last.map((a) => `<span title="${esc(a.at)}" style="height:${Math.max(8, (a.score / a.total) * 100)}%;background:${SUB[s].c}"></span>`).join("")}</div></div>`;
        })
        .join("") +
      `</div>`;
    const mc = mistakes();
    if (mc.length)
      h += `<h3>Questions to practise again</h3><ul class="mist">${mc
        .slice(0, 8)
        .map(
          (m) =>
            `<li>${esc(m.q)}<br><small>Answer: ${esc(m.a)}${m.why ? `. ${esc(m.why)}` : ""}</small></li>`
        )
        .join(
          ""
        )}</ul><button class="go" data-qs="mx">Practise my mistakes</button>`;
    h += `<h3>All quizzes</h3><div class="scroll"><table><thead><tr><th>When</th><th>Subject</th><th>Part</th><th>Score</th></tr></thead><tbody>${A.slice()
      .reverse()
      .slice(0, 40)
      .map(
        (a) =>
          `<tr><td>${esc(a.at)}</td><td>${esc(SUB[a.sub] ? SUB[a.sub].n : a.sub)}</td><td>${esc(a.ch || "Mixed")}</td><td>${a.total ? `${a.score}/${a.total}` : ""}${a.wr && a.wr.total ? ` · written ${a.wr.got}/${a.wr.total}` : ""}</td></tr>`
      )
      .join("")}</tbody></table></div>`;
    return h;
  }
  const LN = () => window.LEARN || {},
    ML = () => window.MATH_LEARN || {};
  let OPEN = null,
    G = null;
  const hasLearn = (sub, c) => true;
  const GUIDE = {
    bn: (c) =>
      /পদ্য/.test(c)
        ? "কবিতাটি তিনবার জোরে পড়ো। কবির নাম মুখস্থ করো। চার লাইন না দেখে লেখো। তারপর কবিতার মূলভাব দুই-তিন বাক্যে নিজের ভাষায় লেখো।"
        : /গদ্য/.test(c)
          ? "গল্পটি জোরে পড়ো। পাঁচটি নতুন শব্দ আর তার অর্থ খাতায় লেখো। তারপর গল্পে কী হলো তিনটি বাক্যে লেখো, আর বইয়ের প্রশ্নের উত্তর লেখো।"
          : /রচনা/.test(c)
            ? "রচনাটি পড়ো। পাঁচটি মূল পয়েন্ট খাতায় লেখো। তারপর বই না দেখে ভূমিকা, কয়েকটি অনুচ্ছেদ আর উপসংহার লেখো।"
            : "বইয়ের অধ্যায়টি পড়ো, নিয়ম খাতায় লেখো, তারপর তিনটি উদাহরণ নিজে তৈরি করো।",
    el: () =>
      "Read the chapter aloud with a grown-up. Then say what happened in 3 sentences, and write 3 answers in full sentences. Write down 3 new words and what they mean.",
    en: () =>
      "Read the unit in your Learner's Book, then do its Workbook page. Write 3 sentences using what you learned.",
    sp: () =>
      "Look, say, cover, write, check: look at each word, say it, cover it, write it, then check it. Do the 10 words twice.",
    is: () =>
      "Read the chapter with a grown-up. Underline the key words. Say the main points aloud, then write 3 short answers. Check them with the book.",
    sc: () =>
      "Read the chapter, then do the Activity Book page. Draw and label one picture that explains the topic.",
    ar: () =>
      "Read the lesson aloud, learn its new words, and write 3 sentences of your own like the examples.",
    ma: () => "Practise this topic from your class book.",
  };
  function vSyl() {
    if (OPEN) return vChapter();
    const tw = wkOf(today()),
      wk = assign(tw),
      nx = weekInfo(tw).items.find((id) => !doneDay(id));
    let h = `<h2>Learn</h2><p class="lead">Tap a chapter to learn it, play a game and take its quiz. Tick the box when you can write answers about it.</p>`;
    if (nx)
      h += `<div class="note"><b>Next in your week plan</b><button class="go" data-open="${nx.replace("-", "|")}">${esc(chName(nx))}</button></div>`;
    SYL.forEach((g, gi) => {
      const ids = g[2].map((_, i) => gi + "-" + i),
        dn = ids.filter((x) => S.syl.includes(x)).length,
        qc = chapters(g[0]),
        open = ids.some((id) => !S.syl.includes(id) && wk[id] === tw);
      h += `<details class="subj"${open ? " open" : ""}><summary><div class="sub-h"><span style="color:${tc(g[0])}">${esc(g[1])}</span><small>${dn} of ${ids.length} done</small></div><div class="prog"><i style="width:${(dn / ids.length) * 100}%;background:${SUB[g[0]].c}"></i></div></summary>`;
      h +=
        g[2]
          .map((c, i) => {
            const id = gi + "-" + i,
              d = S.syl.includes(id),
              has = hasLearn(g[0], c) || qc.includes(c);
            const L2 = LN()[c] || {},
              P2 = PX(c),
              tags = [
                P2.steps ? "Pictures" : "",
                L2.t || P2.t || g[0] === "ma" ? "Lesson" : "",
                L2.v || (window.VIDS || {})[c] ? "Video" : "",
                L2.g || P2.g || bankQs(g[0], c).length || g[0] === "ma"
                  ? "Game"
                  : "",
                qc.includes(c) ? "Quiz" : "",
              ]
                .filter(Boolean)
                .join(" · ");
            return `<div class="chr"><span class="ch tickonly${d ? " done" : ""}" aria-hidden="true"><span class="box">${d ? "✓" : ""}</span></span><button class="chopen" data-open="${gi}|${i}"><span>${LT(c)}${d ? `<span class="sr-only"> (done)</span>` : ""}${!d && wk[id] === tw ? `<span class="ptag">This week</span>` : ""}</span><small>${esc(tags || "Study guide")}</small></button></div>`;
          })
          .join("") + `</details>`;
    });
    h += `<p><small>Al Quran and ICT pages were not in the syllabus pages we have. Follow your class for these.</small></p>`;
    return h;
  }
  const ytId = (u) => {
    const m = /youtube\.com\/watch\?v=([\w-]{11})/.exec(u || "");
    return m ? m[1] : "";
  };
  const YTDONE = {};
  let ytApi = null,
    ytPlayer = null;
  function loadYT() {
    if (ytApi) return ytApi;
    ytApi = new Promise((ok, no) => {
      if (window.YT && window.YT.Player) return ok(window.YT);
      window.onYouTubeIframeAPIReady = () => ok(window.YT);
      const sc = document.createElement("script");
      sc.src = "https://www.youtube.com/iframe_api";
      sc.onerror = () => {
        ytApi = null;
        no(new Error("The video could not load."));
      };
      document.head.appendChild(sc);
    });
    return ytApi;
  }
  async function playYT(id) {
    const box = document.getElementById("yt-" + id);
    if (!box) return;
    box.innerHTML = `<div class="ytframe"><div id="ytp-${id}"></div></div><button class="mini" data-ytstop="${id}">Close the video</button>`;
    try {
      const YT = await loadYT();
      if (ytPlayer) {
        try {
          ytPlayer.destroy();
        } catch {
          /* already gone */
        }
      }
      ytPlayer = new YT.Player("ytp-" + id, {
        host: "https://www.youtube-nocookie.com",
        videoId: id,
        width: "100%",
        height: "100%",
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          iv_load_policy: 3,
          fs: 1,
        },
        events: {
          onError: () => {
            const b = document.getElementById("yt-" + id);
            if (b)
              b.innerHTML =
                "<p>This video can't play here. Try another one.</p>";
          },
          onStateChange: (e) => {
            if (e.data === 0) {
              YTDONE[id] = 1;
              try {
                ytPlayer.destroy();
              } catch {
                /* gone */
              }
              ytPlayer = null;
              draw();
            }
          },
        },
      });
    } catch (e) {
      box.innerHTML = `<p>${esc(e.message)}</p>`;
    }
  }
  let PIC = { c: "", i: 0, n: 0 },
    SIM = "";
  const PX = (c) => (window.PICS || {})[c] || {};
  const games = (c) => [(LN()[c] || {}).g, PX(c).g].filter(Boolean);
  // Simulations that may be shown inside the website (not inside the Claude app, which blocks other sites).
  const SIMS = {
    "https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc-virtual-lab":
      "https://phet.colorado.edu/sims/html/circuit-construction-kit-dc-virtual-lab/latest/circuit-construction-kit-dc-virtual-lab_en.html",
  };
  function vPics(P) {
    const st = P.steps[PIC.i],
      last = PIC.i === PIC.n - 1;
    return `<div class="pic" role="img" aria-label="Picture ${PIC.i + 1} of ${PIC.n}">${st.svg}</div><div class="dots" aria-hidden="true">${P.steps.map((_, i) => `<i class="${i <= PIC.i ? "on" : ""}"></i>`).join("")}</div><p class="say">${LT(st.say)}</p><p>${sayBtn(st.say)}${document.fullscreenEnabled ? ` <button class="mini" data-full="1">Bigger picture</button>` : ""}</p><div class="picnav"><button class="go alt" data-pic="-1" ${PIC.i ? "" : "disabled"}>‹ Back</button><small>${PIC.i + 1} of ${PIC.n}</small>${/<animate|<set /.test(st.svg) ? `<button class="mini" data-replay="1" aria-label="Play the moving picture again">▶ Play again</button>` : ""}${last ? `<span class="st" aria-label="Finished">★</span>` : `<button class="go" data-pic="1">Next ›</button>`}</div>${last ? `<div class="fb good">You finished the picture lesson! Now play a game or take the quiz below.</div>` : ""}`;
  }
  function vPlanBox(id, d) {
    const p = PL(),
      tw = wkOf(today()),
      m = assign(tw)[id],
      inNow = p.now.includes(id),
      inLater = p.later.includes(id);
    let t = d
      ? `Done on ${short(at(PL().done[id] || ymd(today())))}. Well done!`
      : m === undefined
        ? ""
        : m === tw
          ? "This chapter is in this week's plan."
          : m >= WKN
            ? "Planned for revision month."
            : `Planned for week ${m + 1} (${wkLabel(m)}).`;
    if (inNow && !d) t += " You are doing it in class now.";
    if (inLater && !d) t += " You moved it later.";
    return `<div class="planbox"><p>${esc(t)}</p>${d ? "" : `<button class="mini" data-pnow="${id}">${inNow ? "Undo: not in class now" : "We are doing this in class"}</button> <button class="mini" data-plater="${id}">${inLater ? "Undo: keep it in order" : "Move it later"}</button>`}</div>`;
  }
  function vChapter() {
    const g = SYL[OPEN[0]],
      c = g[2][OPEN[1]],
      sub = g[0],
      L = LN()[c] || {},
      P = PX(c),
      id = OPEN[0] + "-" + OPEN[1],
      d = S.syl.includes(id);
    if (PIC.c !== c) PIC = { c, i: 0, n: (P.steps || []).length };
    const story = L.t || P.t || (sub === "ma" ? ML()[c] : "") || "";
    const guide = GUIDE[sub] ? GUIDE[sub](c) : "";
    let h = `<button class="back" data-close="1">‹ All chapters</button><span class="tag" style="background:${SUB[sub].c}">${esc(SUB[sub].n)}</span><h2>${LT(c)}</h2>`;
    h += `<div class="steps"><span>1 Learn</span><span>2 Play</span><span>3 Quiz</span></div>`;
    if (PIC.n) h += `<h3>Learn with pictures</h3>` + vPics(P);
    if (story)
      h += `<h3>${PIC.n ? "Read" : "Learn"}</h3><div class="model"><p>${LT(story)}</p></div>${sayBtn(story)}`;
    if (guide && !(sub === "ma" && story))
      h += `<h3>${story || PIC.n ? "How to study it" : "Learn"}</h3><div class="model"><p>${LT(guide)}</p></div>`;
    const VV = (L.v || []).concat((window.VIDS || {})[c] || []);
    if (VV.length)
      h += `<h3>Watch</h3><ul class="vids">${VV.map((v) => {
        const yid = ytId(v[1]);
        if (yid && API)
          return `<li><b>${esc(v[0])}</b><br><small>${esc(v[2])}. Plays here in the app.</small><div class="yt" id="yt-${yid}">${YTDONE[yid] ? `<p>Finished! Well done.</p><button class="mini" data-yt="${yid}">Watch again</button>` : `<button class="go alt" data-yt="${yid}">Play the video</button>`}</div></li>`;
        return `<li><a href="${esc(v[1])}" target="_blank" rel="noopener">${esc(v[0])}</a><br><small>${esc(v[2])}. Watch with a grown-up.</small></li>`;
      }).join("")}</ul>`;
    if (sub === "ma" && !VV.length)
      h += `<h3>Watch</h3><ul class="vids"><li><a href="https://thenational.academy/pupils/programmes/maths-primary-year-4/units" target="_blank" rel="noopener">Oak Year 4 Maths video lessons</a><br><small>Oak National Academy. Pick this topic.</small></li></ul>`;
    if (P.src && P.src.length)
      h += `<h3>Read and explore</h3><ul class="vids">${P.src
        .map((x) => {
          const sim = SIMS[x[1]];
          if (sim && API)
            return `<li><b>${esc(x[0])}</b><br><small>${esc(x[2])}. Try it here in the app.</small>${SIM === sim ? `<iframe class="simframe" src="${esc(sim)}" title="${esc(x[0])}" allowfullscreen></iframe><br><button class="mini" data-sim="-">Close it</button>` : `<br><button class="go alt" data-sim="${esc(sim)}">Open the lab</button>`}</li>`;
          return `<li><a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a><br><small>${esc(x[2])}. Read it with a grown-up.</small></li>`;
        })
        .join("")}</ul>`;
    const cards = sub === "ma" ? 1 : bankQs(sub, c).length,
      gl = games(c);
    if (gl.length || cards) {
      h += `<h3>Play</h3>`;
      if (G && G.ch === c) h += vGame();
      else {
        h += gl
          .map(
            (x, k) =>
              `<button class="go" data-play="${k}">${{ order: "Play: put in order", match: "Play: match the pairs", sort: "Play: sort them" }[x[0]] || "Play"}</button> `
          )
          .join("");
        if (cards)
          h += `<button class="go alt" data-cards="1">Flash cards</button>`;
      }
    }
    const qc = chapters(sub);
    if (qc.includes(c))
      h += `<h3>Quiz</h3><button class="go" data-qq="${sub}|${qc.indexOf(c)}">Take the quiz for this chapter</button><p><small>Get 2 or 3 stars and this chapter is done in your week plan.</small></p>`;
    h += `<p style="margin-top:18px"><button class="ch${d ? " done" : ""}" data-s="${id}" aria-pressed="${d}"><span class="box">${d ? "✓" : ""}</span><span>I have learned this chapter</span></button></p>`;
    h += `<details class="more"><summary>Change my plan for this chapter</summary>${vPlanBox(id, d)}</details>`;
    return h;
  }
  function startGame(c, k) {
    const gm = games(c)[k || 0];
    if (!gm) return;
    if (gm[0] === "order")
      G = {
        ch: c,
        k: k || 0,
        type: "order",
        prompt: gm[1],
        want: gm[2],
        pool: shuf(gm[2]),
        got: [],
        msg: "",
      };
    if (gm[0] === "match")
      G = {
        ch: c,
        k: k || 0,
        type: "match",
        prompt: gm[1],
        pairs: gm[2],
        right: shuf(gm[2].map((p) => p[1])),
        sel: null,
        got: [],
        msg: "",
      };
    if (gm[0] === "sort")
      G = {
        ch: c,
        k: k || 0,
        type: "sort",
        prompt: gm[1],
        bins: gm[2],
        items: shuf(gm[3]),
        i: 0,
        ok: 0,
        msg: "",
      };
  }
  function startCards(sub, c) {
    const items =
      sub === "ma"
        ? Array.from({ length: 6 }, () => mathQ(c))
        : shuf(bankQs(sub, c));
    G = {
      ch: c,
      type: "cards",
      prompt: "Read the question, say your answer aloud, then turn the card.",
      items: items.map((q) => ({ q: q.q, a: q.a, why: q.why || "" })),
      i: 0,
      flip: 0,
      knew: 0,
    };
  }
  function vGame() {
    let h = `<div class="game"><p class="lead">${esc(G.prompt)}</p>`;
    if (G.type === "cards") {
      if (G.i < G.items.length) {
        const it = G.items[G.i];
        h += `<small>Card ${G.i + 1} of ${G.items.length}</small><div class="card"><p class="qq">${esc(it.q)}</p>${G.flip ? `<p class="ans">${esc(it.a)}</p>${it.why ? `<p><small>${esc(it.why)}</small></p>` : ""}` : ""}</div>`;
        h += G.flip
          ? `<div class="opts"><button class="opt" data-gk="1">I knew it</button><button class="opt" data-gk="0">Not yet</button></div>`
          : `<button class="go" data-gf="1">Turn the card</button>`;
      } else
        h += `<div class="fb good">You knew ${G.knew} of ${G.items.length}! <span class="st">★</span></div><button class="go" data-cards="1">Play again</button>`;
      return h + `</div>`;
    }
    const won =
      G.type === "order"
        ? G.got.length === G.want.length
        : G.type === "match"
          ? G.got.length === G.pairs.length
          : G.i >= G.items.length;
    if (G.type === "order") {
      h += `<div class="chips">${G.got.map((x, i) => `<span class="chip2 ok">${i + 1}. ${esc(x)}</span>`).join("")}</div>`;
      if (!won)
        h += `<div class="opts">${G.pool
          .filter((x) => !G.got.includes(x))
          .map(
            (x) => `<button class="opt" data-gp="${esc(x)}">${esc(x)}</button>`
          )
          .join("")}</div>`;
    }
    if (G.type === "match" && !won) {
      h += `<div class="mgrid"><div class="opts">${G.pairs.map((p, i) => (G.got.includes(i) ? `<span class="opt right">${esc(p[0])}</span>` : `<button class="opt${G.sel === i ? " sel" : ""}" data-gl="${i}">${esc(p[0])}</button>`)).join("")}</div><div class="opts">${G.right
        .map((r) => {
          const i = G.pairs.findIndex((p) => p[1] === r);
          return G.got.includes(i)
            ? `<span class="opt right">${esc(r)}</span>`
            : `<button class="opt" data-gr="${esc(r)}">${esc(r)}</button>`;
        })
        .join("")}</div></div>`;
    }
    if (G.type === "sort" && !won) {
      h += `<p class="qq">${esc(G.items[G.i][0])}</p><div class="opts">${G.bins.map((b, i) => `<button class="opt" data-gb="${i}">${esc(b)}</button>`).join("")}</div>`;
    }
    if (G.msg)
      h += `<div class="fb ${G.msgOk ? "good" : "nope"}">${esc(G.msg)}</div>`;
    if (won)
      h += `<div class="fb good">You did it! <span class="st">★</span></div><button class="go" data-play="${G.k || 0}">Play again</button>`;
    return h + `</div>`;
  }
  function vLinks() {
    return `<div class="links"><h2>Helpful links</h2><p class="lead">Use these with a grown-up, for about 20 minutes a day. Your school books come first.</p><ul>
<li><a href="${L.oakY4}" target="_blank" rel="noopener">Oak National Academy, Year 4</a>: free video lessons with quizzes for Maths, Science and English.</li>
<li><a href="${L.oakMaths}" target="_blank" rel="noopener">Oak Year 4 Maths units</a>: pick the topic your class is doing.</li>
<li><a href="${L.oakCirc}" target="_blank" rel="noopener">Oak: simple electrical circuits</a>: for Science chapter 8.</li>
<li><a href="${L.nctb}" target="_blank" rel="noopener">NCTB website</a>: a spare copy of Amar Bangla Boi online.</li>
<li><a href="${L.khan}" target="_blank" rel="noopener">Khan Academy</a> for Maths practice: a grown-up sets up your child account first.</li>
</ul><div class="note"><b>For grown-ups</b>ChatGPT and Gauth are not meant for children under 13. Use AI yourself to make practice questions or to explain a step simply, then teach it together.</div>${API && TOKEN ? `<p><button class="back" data-out="1">Sign this device out</button></p>` : ""}</div>`;
  }
  function vLogin() {
    return `<h2>Welcome, Aliza!</h2><p class="lead">Type the family PIN once on this device. Then your ticks, stars and quiz results are saved and follow you to other devices.</p><form id="lf"><input id="pw" type="password" inputmode="numeric" autocomplete="current-password" aria-label="Family PIN" placeholder="Family PIN"><button class="go">Sign in</button></form>${loginMsg ? `<div class="fb nope">${esc(loginMsg)}</div>` : ""}<p><button class="back" data-skip="1">Skip for now (saves on this device only)</button></p>`;
  }
  // ---------- records (website version, behind the family password) ----------
  let REC = null,
    recMsg = "",
    recBusy = false,
    recView = null;
  async function loadRecords() {
    try {
      REC = (await call("GET", "/rec")).records;
    } catch (e) {
      recMsg = e.message || "Could not load records.";
    }
    draw();
  }
  function shrink(file) {
    return new Promise((ok, no) => {
      if (!/^image\//.test(file.type)) {
        const fr = new FileReader();
        fr.onload = () =>
          ok({ type: file.type, data: String(fr.result).split(",")[1] });
        fr.onerror = () => no(new Error("Could not read the file."));
        fr.readAsDataURL(file);
        return;
      }
      const img = new Image(),
        url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, 1800 / Math.max(img.width, img.height)),
          c = document.createElement("canvas");
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        ok({
          type: "image/jpeg",
          data: c.toDataURL("image/jpeg", 0.85).split(",")[1],
        });
      };
      img.onerror = () => no(new Error("That picture could not be opened."));
      img.src = url;
    });
  }
  async function addRecords(files, title, note) {
    recBusy = true;
    recMsg = "";
    draw();
    try {
      let i = 0;
      for (const f of files) {
        i++;
        if (f.size > 15e6) throw new Error(f.name + " is too big.");
        const d = await shrink(f);
        if (d.data.length > 5.5e6)
          throw new Error(
            f.name + " is too big. Try a photo instead of a PDF."
          );
        await call("POST", "/rec", {
          title: files.length > 1 ? `${title} (${i})` : title,
          note,
          day: ymd(new Date()),
          file: d,
        });
      }
      recMsg = "Saved.";
      await loadRecords();
    } catch (e) {
      recMsg = e.message || "Not saved.";
    }
    recBusy = false;
    draw();
  }
  async function openRecord(id) {
    try {
      const r = await fetch(API + "/rec/" + encodeURIComponent(id) + "/file", {
        headers: { Authorization: "Bearer " + TOKEN },
      });
      if (!r.ok) throw new Error("Could not open it.");
      const b = await r.blob();
      if (recView) URL.revokeObjectURL(recView.url);
      recView = { id, url: URL.createObjectURL(b), type: b.type };
      draw();
      window.scrollTo(0, 0);
    } catch (e) {
      recMsg = e.message;
      draw();
    }
  }
  function vRec() {
    if (!(API && TOKEN))
      return `<p>Records are only on the website version, after signing in.</p>`;
    if (REC === null) {
      loadRecords();
      return `<p>Loading records…</p>`;
    }
    let h = `<h2>Aliza's records</h2><p class="lead">Report cards, syllabus pages and notes. Only people with the family PIN can see these.</p>`;
    if (recView) {
      const r = REC.find((x) => x.id === recView.id) || {};
      h += `<div class="model"><b>${esc(r.title || "")}</b> <button class="back" data-recclose="1">Close</button>${/^image\//.test(recView.type) ? `<img class="recimg" src="${recView.url}" alt="${esc(r.title || "Record")}">` : `<p><a href="${recView.url}" target="_blank" rel="noopener">Open the file</a></p>`}${r.note ? `<p>${esc(r.note)}</p>` : ""}</div>`;
    }
    h += `<div class="list">${REC.length ? REC.map((r) => `<div class="recrow"><button class="row" data-rec="${esc(r.id)}"><b>${esc(r.title)}</b><br><small>${esc(r.day)}${r.note ? " · " + esc(r.note) : ""}</small></button><button class="mini" data-recdel="${esc(r.id)}" aria-label="Delete ${esc(r.title)}">Delete</button></div>`).join("") : `<p>No records yet. Add the mid-term report and the syllabus pages below.</p>`}</div>`;
    h += `<h3>Add a record</h3><form id="rf" class="recform"><input id="rt" required placeholder="Title, for example Mid-term report 2026" aria-label="Title"><input id="rn" placeholder="Note (optional)" aria-label="Note"><input id="rfile" type="file" accept="image/*,application/pdf" multiple required aria-label="Photos or PDF"><button class="go" ${recBusy ? "disabled" : ""}>${recBusy ? "Saving…" : "Save"}</button></form>${recMsg ? `<div class="fb ${recMsg === "Saved." ? "good" : "nope"}">${esc(recMsg)}</div>` : ""}<p><small>Photos are made smaller before saving. You can pick several photos at once.</small></p><p><button class="mini" data-tab="syl">Open the final term syllabus</button> <button class="mini" data-tab="res">Open quiz results</button></p>`;
    return h;
  }
  // Picture lessons may move (SVG animation). People who ask their device for
  // less motion see the finished picture at once.
  function motion() {
    const still =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still)
      document.querySelectorAll(".pic svg").forEach((sv) => {
        try {
          sv.setCurrentTime(60);
          sv.pauseAnimations();
        } catch {
          /* not supported */
        }
      });
  }
  function draw() {
    draw0();
    motion();
  }
  let lastTab = "";
  function focusKey() {
    const a = document.activeElement;
    if (!a || !a.dataset) return null;
    const k = Object.keys(a.dataset)[0];
    return k ? [k, a.dataset[k]] : null;
  }
  function draw0() {
    const fk = focusKey();
    head();
    const v = document.getElementById("view");
    if (API && !TOKEN && !skipLogin) {
      v.innerHTML = vLogin();
      return;
    }
    v.innerHTML =
      tab === "day"
        ? vDay()
        : tab === "week"
          ? vWeek()
          : tab === "quiz"
            ? vQuiz()
            : tab === "syl"
              ? vSyl()
              : tab === "res"
                ? vRes()
                : tab === "rec"
                  ? vRec()
                  : vLinks();
    const rt = document.getElementById("t-rec");
    if (rt) rt.hidden = !(API && TOKEN);
    for (const t of ["day", "week", "quiz", "syl", "res", "links", "rec"]) {
      const b = document.getElementById("t-" + t);
      if (b) b.setAttribute("aria-selected", t === tab);
    }
    document.getElementById("daynav").hidden = tab !== "day";
    const ta = document.getElementById("ta");
    if (ta && !ta.disabled) ta.focus({ preventScroll: true });
    else if (tab !== lastTab) {
      const h2 = v.querySelector("h2");
      if (h2 && lastTab) {
        h2.tabIndex = -1;
        h2.focus({ preventScroll: true });
      }
    } else if (fk) {
      const attr =
        "data-" + fk[0].replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
      const el =
        [...v.querySelectorAll("[" + attr + "]")].find(
          (x) => x.getAttribute(attr) === fk[1]
        ) || v.querySelector("[" + attr + "]");
      if (el) el.focus({ preventScroll: true });
    }
    lastTab = tab;
    const fb = v.querySelector(".fb"),
      live = document.getElementById("live");
    if (live) live.textContent = fb ? fb.textContent : "";
  }
  const goQuiz = (sub, ch) => {
    tab = "quiz";
    if (
      ch === undefined &&
      sub !== "ma" &&
      sub !== "mx" &&
      chapters(sub).length > 1
    ) {
      Q = { sub, phase: "ch" };
    } else if (ch === undefined && sub === "ma") {
      Q = { sub, phase: "ch" };
    } else startQuiz(sub, ch);
    draw();
    window.scrollTo(0, 0);
  };
  document.addEventListener("submit", (e) => {
    if (e.target.id === "testf") {
      e.preventDefault();
      const d = document.getElementById("td").value,
        g = +document.getElementById("tg").value,
        n = document.getElementById("tn").value.trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
        PL().tests.push({
          id: Date.now().toString(36),
          d,
          g,
          note: n.slice(0, 120),
        });
        planMsg = "Test added.";
        savePlan();
        draw();
      }
      return;
    }
    if (e.target.id === "rf") {
      e.preventDefault();
      const fs = [...document.getElementById("rfile").files];
      if (fs.length)
        addRecords(
          fs,
          document.getElementById("rt").value.trim(),
          document.getElementById("rn").value.trim()
        );
      return;
    }
    if (e.target.id === "lf") {
      e.preventDefault();
      const p = document.getElementById("pw").value;
      if (p) login(p);
      return;
    }
    if (e.target.id === "tf") {
      e.preventDefault();
      const v = document.getElementById("ta").value;
      if (v.trim()) {
        answer(v);
        draw();
      }
    }
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const ds = b.dataset;
    if (ds.t) {
      const k = ymd(cur),
        a = S.days[k] || (S.days[k] = []),
        i = a.indexOf(ds.t);
      if (i < 0) a.push(ds.t);
      else a.splice(i, 1);
      saveDay(k);
      draw();
      return;
    }
    if (ds.s) {
      markDone(ds.s, !S.syl.includes(ds.s));
      draw();
      return;
    }
    if (ds.wv !== undefined) {
      WV = Math.max(0, Math.min(WKN, +ds.wv));
      if (WV === wkOf(today())) WV = null;
      draw();
      return;
    }
    if (ds.pnow || ds.plater) {
      const p = PL(),
        id = ds.pnow || ds.plater,
        list = ds.pnow ? p.now : p.later,
        other = ds.pnow ? p.later : p.now;
      const i = list.indexOf(id);
      if (i < 0) {
        list.push(id);
        const j = other.indexOf(id);
        if (j >= 0) other.splice(j, 1);
      } else list.splice(i, 1);
      savePlan();
      draw();
      return;
    }
    if (ds.pundo) {
      const p = PL();
      p.now = p.now.filter((x) => x !== ds.pundo);
      p.later = p.later.filter((x) => x !== ds.pundo);
      savePlan();
      draw();
      return;
    }
    if (ds.tdel) {
      const p = PL();
      p.tests = p.tests.filter((t) => t.id !== ds.tdel);
      planMsg = "";
      savePlan();
      draw();
      return;
    }
    if (ds.say !== undefined) {
      speak(ds.say);
      return;
    }
    if (ds.full) {
      const el = document.querySelector(".pic");
      try {
        el && el.requestFullscreen && el.requestFullscreen();
      } catch {
        /* not allowed */
      }
      return;
    }
    if (ds.replay) {
      draw();
      return;
    }
    if (ds.pic) {
      PIC.i = Math.max(0, Math.min(PIC.n - 1, PIC.i + +ds.pic));
      draw();
      return;
    }
    if (ds.sim) {
      SIM = ds.sim === "-" ? "" : ds.sim;
      draw();
      return;
    }
    if (ds.d) {
      cur = at(ds.d);
      tab = "day";
      draw();
      return;
    }
    if (ds.q) {
      goQuiz(ds.q);
      return;
    }
    if (ds.qs) {
      goQuiz(ds.qs);
      return;
    }
    if (ds.qq) {
      const [s, i] = ds.qq.split("|");
      goQuiz(s, chapters(s)[+i]);
      return;
    }
    if (ds.qc !== undefined) {
      startQuiz(Q.sub, ds.qc === "" ? "" : chapters(Q.sub)[+ds.qc]);
      draw();
      return;
    }
    if (ds.o !== undefined) {
      answer(Q.qs[Q.i].o[+ds.o]);
      draw();
      return;
    }
    if (ds.next) {
      next();
      draw();
      window.scrollTo(0, 0);
      return;
    }
    if (ds.show) {
      Q.show = 1;
      draw();
      return;
    }
    if (ds.w !== undefined) {
      Q.wres.push(ds.w === "1");
      next();
      draw();
      return;
    }
    if (ds.open) {
      OPEN = ds.open.split("|").map(Number);
      G = null;
      tab = "syl";
      draw();
      window.scrollTo(0, 0);
      return;
    }
    if (ds.close) {
      try {
        ytPlayer && ytPlayer.destroy();
      } catch {
        /* gone */
      }
      ytPlayer = null;
      OPEN = null;
      G = null;
      draw();
      return;
    }
    if (ds.yt) {
      playYT(ds.yt);
      return;
    }
    if (ds.ytstop) {
      try {
        ytPlayer && ytPlayer.destroy();
      } catch {
        /* gone */
      }
      ytPlayer = null;
      draw();
      return;
    }
    if (ds.cards) {
      const g = SYL[OPEN[0]];
      startCards(g[0], g[2][OPEN[1]]);
      draw();
      return;
    }
    if (ds.gf) {
      G.flip = 1;
      draw();
      return;
    }
    if (ds.gk !== undefined) {
      if (ds.gk === "1") G.knew++;
      G.i++;
      G.flip = 0;
      draw();
      return;
    }
    if (ds.play !== undefined) {
      startGame(SYL[OPEN[0]][2][OPEN[1]], +ds.play);
      draw();
      return;
    }
    if (ds.gp !== undefined) {
      const want = G.want[G.got.length];
      if (ds.gp === want) {
        G.got.push(want);
        G.msg = "";
      } else {
        G.msg = "Not yet. Which one comes next?";
        G.msgOk = 0;
      }
      draw();
      return;
    }
    if (ds.gl !== undefined) {
      G.sel = +ds.gl;
      G.msg = "";
      draw();
      return;
    }
    if (ds.gr !== undefined) {
      if (G.sel === null) {
        G.msg = "Tap a word on the left first.";
        G.msgOk = 0;
      } else if (G.pairs[G.sel][1] === ds.gr) {
        G.got.push(G.sel);
        G.sel = null;
        G.msg = "Yes!";
        G.msgOk = 1;
      } else {
        G.msg = "Not a match. Try again.";
        G.msgOk = 0;
      }
      draw();
      return;
    }
    if (ds.gb !== undefined) {
      const it = G.items[G.i];
      if (+ds.gb === it[1]) {
        G.ok++;
        G.msg = "Right!";
        G.msgOk = 1;
      } else {
        G.msg = `Not quite: ${it[0]} goes in "${G.bins[it[1]]}".`;
        G.msgOk = 0;
      }
      G.i++;
      draw();
      return;
    }
    if (ds.rec) {
      openRecord(ds.rec);
      return;
    }
    if (ds.recclose) {
      if (recView) URL.revokeObjectURL(recView.url);
      recView = null;
      draw();
      return;
    }
    if (ds.recdel) {
      const wait = b.dataset.sure;
      if (!wait) {
        b.dataset.sure = 1;
        b.textContent = "Tap again to delete";
        return;
      }
      call("DELETE", "/rec/" + encodeURIComponent(ds.recdel))
        .then(loadRecords)
        .catch((er) => {
          recMsg = er.message;
          draw();
        });
      return;
    }
    if (ds.skip) {
      skipLogin = true;
      draw();
      return;
    }
    if (ds.out) {
      TOKEN = "";
      try {
        localStorage.removeItem("aliza-token");
      } catch {
        /* storage off */
      }
      where = "this device";
      skipLogin = false;
      draw();
      return;
    }
    if (ds.again) {
      startQuiz(Q.sub, Q.ch);
      draw();
      return;
    }
    if (ds.go === "pick") {
      Q = null;
      tab = "quiz";
      draw();
      return;
    }
    if (ds.tab) {
      tab = ds.tab;
      draw();
      window.scrollTo(0, 0);
      return;
    }
    if (b.id === "prev" || b.id === "next") {
      cur.setDate(cur.getDate() + (b.id === "prev" ? -1 : 1));
      draw();
      return;
    }
    if (b.id === "today") {
      cur = new Date();
      cur.setHours(12, 0, 0, 0);
      draw();
      return;
    }
    if (b.id.startsWith("t-")) {
      tab = b.id.slice(2);
      if (tab === "quiz" && Q && Q.phase === "done") Q = null;
      draw();
      window.scrollTo(0, 0);
    }
  });
  const hot = window.claude && window.claude.hot;
  const start = (d) => {
    if (d && d.tab) {
      tab = d.tab;
      if (d.cur) cur = at(d.cur);
      if (d.Q) Q = d.Q;
      if (d.OPEN) OPEN = d.OPEN;
      if (d.G) G = d.G;
    }
    draw();
    if (API) serverSync();
    else connect();
  };
  if (hot && hot.snapshot)
    hot.snapshot(() =>
      JSON.parse(JSON.stringify({ tab, cur: ymd(cur), Q, OPEN, G }))
    );
  if (hot && hot.ready) hot.ready(start);
  else start(hot && hot.data);
}
