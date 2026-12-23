{
  const SUB = {
    bn: { n: "Bangla", c: "#e2474c" },
    ma: { n: "Maths", c: "#2f6fe4" },
    el: { n: "English Literature", c: "#7a4fd6" },
    en: { n: "English", c: "#7a4fd6" },
    sp: { n: "Spelling", c: "#9b4fc0" },
    is: { n: "Islamic Studies", c: "#0f9a73" },
    sc: { n: "Science", c: "#d98200" },
    ar: { n: "Arabic", c: "#0b93a8" },
    qu: { n: "Al Quran", c: "#0f9a73" },
    rd: { n: "Reading", c: "#b7860b" },
    mx: { n: "My mistakes", c: "#e2474c" },
  };
  const QSUB = ["bn", "el", "is", "ma", "sc", "sp", "ar"];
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
    en: "sp",
    sc: "sc",
    ar: "ar",
  };
  const GROUP = { bn: 0, el: 1, en: 3, is: 4, sc: 6, ar: 7, ma: 8 };
  const nextCh = (gi) => {
    const g = SYL[gi];
    if (!g) return 0;
    const i = g[2].findIndex((_, j) => !S.syl.includes(gi + "-" + j));
    return i < 0 ? 0 : i;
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
  SYL.push([
    "ma",
    "Maths practice (the school's Maths pages were not sent)",
    MT,
  ]);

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
  let S = { days: {}, syl: [], att: [] };
  try {
    const r = localStorage.getItem("aliza-plan-v1");
    if (r) S = Object.assign(S, JSON.parse(r));
  } catch {
    /* storage off */
  }
  if (!Array.isArray(S.att)) S.att = [];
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
      const [d, s, a] = await Promise.race([
        Promise.all([
          db.collection("days").get(),
          db.doc("syl/main").get(),
          db.collection("att").get(),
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
      S.att.sort((x, y) => (x.at < y.at ? -1 : 1));
      saveLocal();
      draw();
    } catch {
      DB = null;
      where = "this device";
    }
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
        "Open Syllabus, then ‘রচনা: বাংলাদেশের ষড়ঋতু’. Read the lesson, play the seasons game, then take its quiz.",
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
      `Streak: ${streak()} days · Quiz stars: ${points()}`;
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
    let h = p.note
      .map((x) => `<div class="note"><b>${esc(x[0])}</b>${esc(x[1])}</div>`)
      .join("");
    h += `<small>${dn} of ${n.length} done today</small><div class="prog"><i style="width:${n.length ? (dn / n.length) * 100 : 0}%"></i></div>`;
    h += p.it
      .map((i) => {
        const d = i.tick && doneOn(k, i.id),
          s = i.sub && SUB[i.sub];
        return `<div class="it${d ? " done" : ""}${i.calm ? " calm" : ""}"><div class="tm">${esc(i.t)}</div><div>${s ? `<span class="tag" style="background:${s.c}">${esc(s.n)}</span>` : ""}<h3>${esc(i.name)}</h3>${i.what ? `<p>${esc(i.what)}</p>` : ""}<div class="acts">${i.learn !== undefined ? `<button class="mini learnb" data-open="${i.learn}|${i.learnAt ?? nextCh(i.learn)}">Learn: ${esc(SYL[i.learn][2][i.learnAt ?? nextCh(i.learn)])}</button>` : ""}${i.quiz && QSUB.includes(i.quiz) ? `<button class="mini" data-q="${i.quiz}">Quick quiz</button>` : ""}${i.link ? `<a class="mini" href="${L[i.link]}" target="_blank" rel="noopener">Video help</a>` : ""}</div>${i.opt ? `<span class="opt">Extra, not needed for today's star</span>` : ""}</div>${i.tick ? `<button class="tick${d ? " done" : ""}" data-t="${i.id}" aria-pressed="${!!d}" aria-label="Mark ${esc(i.name)} done">${d ? "✓" : ""}</button>` : "<span></span>"}</div>`;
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
      return `<h2>Quiz time</h2><p class="lead">Pick a subject. No timer, no rush. Each quiz gives you up to 3 stars.</p><div class="grid">${QSUB.map((s) => `<button class="sbtn" style="--c:${SUB[s].c}" data-qs="${s}"><b>${esc(SUB[s].n)}</b><small>${s === "ma" ? "New sums every time" : chapters(s).length + " chapters"}</small></button>`).join("")}${mc ? `<button class="sbtn" style="--c:${SUB.mx.c}" data-qs="mx"><b>My mistakes</b><small>${mc} to practise again</small></button>` : ""}</div><p><small>Maths and the four weak subjects come first. English Language, Al Quran and ICT have no quizzes yet.</small></p>`;
    }
    if (Q.phase === "ch") {
      const chs = chapters(Q.sub);
      return `<button class="back" data-go="pick">‹ Subjects</button><h2 style="color:${SUB[Q.sub].c}">${esc(SUB[Q.sub].n)}</h2><p class="lead">Which part do you want to practise?</p><div class="list"><button class="row" data-qc="">Everything mixed</button>${chs.map((c, i) => `<button class="row" data-qc="${i}">${esc(c)}</button>`).join("")}</div>`;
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
      return `<div class="done"><div class="stars">${[1, 2, 3].map((i) => `<span class="${i <= a.stars ? "st" : "off"}">★</span>`).join("")}</div><h2>${esc(msg)}</h2><p class="lead">${a.total ? `${a.score} of ${a.total} right.` : ""}${a.wr.total ? ` Written answers: ${a.wr.got} of ${a.wr.total} right.` : ""}${a.learned ? ` You fixed ${a.learned} mistake${a.learned > 1 ? "s" : ""} on a second try.` : ""}</p><div class="opts"><button class="opt" data-again="1">Try again</button><button class="opt" data-go="pick">Another quiz</button><button class="opt" data-tab="res">See my results</button></div></div>`;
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
          return `<div class="sr"><div class="srh"><b style="color:${SUB[s].c}">${esc(SUB[s].n)}</b><small>${xs.length} quiz${xs.length > 1 ? "zes" : ""} · average ${avg}%</small></div><div class="bars">${last.map((a) => `<span title="${esc(a.at)}" style="height:${Math.max(8, (a.score / a.total) * 100)}%;background:${SUB[s].c}"></span>`).join("")}</div></div>`;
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
    let h = `<h2>Learn</h2><p class="lead">Tap a chapter to learn it, play a game and take its quiz. Tick the box when you can write answers about it.</p>`;
    SYL.forEach((g, gi) => {
      const ids = g[2].map((_, i) => gi + "-" + i),
        dn = ids.filter((x) => S.syl.includes(x)).length,
        qc = chapters(g[0]);
      h += `<div class="sub-h"><span style="color:${SUB[g[0]].c}">${esc(g[1])}</span><small>${dn} of ${ids.length}</small></div><div class="prog"><i style="width:${(dn / ids.length) * 100}%;background:${SUB[g[0]].c}"></i></div>`;
      h += g[2]
        .map((c, i) => {
          const id = gi + "-" + i,
            d = S.syl.includes(id),
            has = hasLearn(g[0], c) || qc.includes(c);
          const L2 = LN()[c] || {},
            tags = [
              L2.t || g[0] === "ma" ? "Lesson" : "",
              L2.v ? "Video" : "",
              L2.g || bankQs(g[0], c).length || g[0] === "ma" ? "Game" : "",
              qc.includes(c) ? "Quiz" : "",
            ]
              .filter(Boolean)
              .join(" · ");
          return `<div class="chr"><button class="ch tickonly${d ? " done" : ""}" data-s="${id}" aria-pressed="${d}" aria-label="Learned ${esc(c)}"><span class="box">${d ? "✓" : ""}</span></button><button class="chopen" data-open="${gi}|${i}"><span>${esc(c)}</span><small>${esc(tags || "Study guide")}</small></button></div>`;
        })
        .join("");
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
  function vChapter() {
    const g = SYL[OPEN[0]],
      c = g[2][OPEN[1]],
      sub = g[0],
      L = LN()[c] || {},
      d = S.syl.includes(OPEN[0] + "-" + OPEN[1]);
    const story = L.t || (sub === "ma" ? ML()[c] : "") || "";
    const guide = GUIDE[sub] ? GUIDE[sub](c) : "";
    let h = `<button class="back" data-close="1">‹ All chapters</button><span class="tag" style="background:${SUB[sub].c}">${esc(SUB[sub].n)}</span><h2>${esc(c)}</h2>`;
    h += `<div class="steps"><span>1 Learn</span><span>2 Play</span><span>3 Quiz</span></div>`;
    if (story)
      h += `<h3>Learn</h3><div class="model"><p>${esc(story)}</p></div>`;
    if (guide && !(sub === "ma" && story))
      h += `<h3>${story ? "How to study it" : "Learn"}</h3><div class="model"><p>${esc(guide)}</p></div>`;
    if (L.v && L.v.length)
      h += `<h3>Watch</h3><ul class="vids">${L.v
        .map((v) => {
          const id = ytId(v[1]);
          if (id && API)
            return `<li><b>${esc(v[0])}</b><br><small>${esc(v[2])}. Plays here in the app.</small><div class="yt" id="yt-${id}">${YTDONE[id] ? `<p>Finished! Well done.</p><button class="mini" data-yt="${id}">Watch again</button>` : `<button class="go alt" data-yt="${id}">Play the video</button>`}</div></li>`;
          return `<li><a href="${esc(v[1])}" target="_blank" rel="noopener">${esc(v[0])}</a><br><small>${esc(v[2])}. Watch with a grown-up.</small></li>`;
        })
        .join("")}</ul>`;
    if (sub === "ma")
      h += `<h3>Watch</h3><ul class="vids"><li><a href="https://thenational.academy/pupils/programmes/maths-primary-year-4/units" target="_blank" rel="noopener">Oak Year 4 Maths video lessons</a><br><small>Oak National Academy. Pick this topic.</small></li></ul>`;
    const cards = sub === "ma" ? 1 : bankQs(sub, c).length;
    if (L.g || cards) {
      h += `<h3>Play</h3>`;
      if (G && G.ch === c) h += vGame();
      else {
        if (L.g)
          h += `<button class="go" data-play="1">Play: ${esc(L.g[1])}</button> `;
        if (cards)
          h += `<button class="go alt" data-cards="1">Flash cards</button>`;
      }
    }
    const qc = chapters(sub);
    if (qc.includes(c))
      h += `<h3>Quiz</h3><button class="go" data-qq="${sub}|${qc.indexOf(c)}">Take the quiz for this chapter</button>`;
    h += `<p style="margin-top:18px"><button class="ch${d ? " done" : ""}" data-s="${OPEN[0]}-${OPEN[1]}" aria-pressed="${d}"><span class="box">${d ? "✓" : ""}</span><span>I have learned this chapter</span></button></p>`;
    return h;
  }
  function startGame(c) {
    const gm = LN()[c].g;
    if (gm[0] === "order")
      G = {
        ch: c,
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
      h += `<div class="fb good">You did it! <span class="st">★</span></div><button class="go" data-play="1">Play again</button>`;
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
  function draw() {
    head();
    const v = document.getElementById("view");
    if (API && !TOKEN && !skipLogin) {
      v.innerHTML = vLogin();
      return;
    }
    v.innerHTML =
      tab === "day"
        ? vDay()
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
    for (const t of ["day", "quiz", "syl", "res", "links", "rec"]) {
      const b = document.getElementById("t-" + t);
      if (b) b.setAttribute("aria-selected", t === tab);
    }
    document.getElementById("daynav").hidden = tab !== "day";
    const ta = document.getElementById("ta");
    if (ta && !ta.disabled) ta.focus({ preventScroll: true });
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
      const i = S.syl.indexOf(ds.s);
      if (i < 0) S.syl.push(ds.s);
      else S.syl.splice(i, 1);
      saveSyl();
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
    if (ds.play) {
      startGame(SYL[OPEN[0]][2][OPEN[1]]);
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
