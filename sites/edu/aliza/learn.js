// Chapter learning content: short lessons, games and checked links.
// Keys are the chapter names used in the syllabus. Kept apart from the code so
// new chapters (or another child's books) can be added without touching app.js.
// Games: ["order", prompt, [items in the right order]]
//        ["match", prompt, [[left, right], ...]]
//        ["sort", prompt, [binA, binB], [[item, 0|1], ...]]
// Links: [title, url, who made it]
window.LEARN = {
  "গদ্য ১৪: অমল ও দইওয়ালা": {
    t: "‘অমল ও দইওয়ালা’ নেওয়া হয়েছে রবীন্দ্রনাথ ঠাকুরের ‘ডাকঘর’ নাটক থেকে। অসুস্থ ছেলে অমল ঘরের জানালার পাশে বসে থাকে, বাইরে যেতে পারে না। জানালা দিয়ে সে দইওয়ালার সঙ্গে গল্প করে আর তার দূরের গ্রামের কথা শুনতে চায়। পড়ার সময় ভাবো: অমলের মনে কেমন লাগছে, আর কেন সে বাইরের পৃথিবী দেখতে চায়?",
  },
  "পদ্য ১৭: লিচু চোর": {
    t: "‘লিচু চোর’ কবিতাটি লিখেছেন কাজী নজরুল ইসলাম। এটি একটি মজার কবিতা: একটি ছেলে লিচু পাড়তে গিয়ে বিপদে পড়ে আর ভয় পেয়ে পালায়। কবিতাটি জোরে জোরে পড়ো, ছন্দ শোনো, আর কবির নামসহ চার লাইন মুখস্থ লেখার অভ্যাস করো।",
  },
  "পদ্য ১২: কাজলা দিদি": {
    t: "‘কাজলা দিদি’ কবিতাটি লিখেছেন যতীন্দ্রমোহন বাগচী। এটি একটি মন খারাপের কবিতা, যেখানে ছোট্ট একজন তার দিদিকে খুঁজছে। পড়ার পর নিজের ভাষায় কবিতার মূলভাব দুই-তিন বাক্যে লেখো।",
  },
  "রচনা: বাংলাদেশের ষড়ঋতু": {
    t: "বাংলাদেশে ছয়টি ঋতু, প্রতিটি দুই মাসের। গ্রীষ্ম (বৈশাখ-জ্যৈষ্ঠ), বর্ষা (আষাঢ়-শ্রাবণ), শরৎ (ভাদ্র-আশ্বিন), হেমন্ত (কার্তিক-অগ্রহায়ণ), শীত (পৌষ-মাঘ), বসন্ত (ফাল্গুন-চৈত্র)। বসন্তকে বলা হয় ঋতুরাজ। রচনায় প্রতিটি ঋতুর জন্য দুই-তিন বাক্য লেখো: আবহাওয়া কেমন, কী ফুল-ফল হয়, মানুষ কী করে।",
    g: [
      "order",
      "ঋতুগুলো ঠিক ক্রমে সাজাও। প্রথমটি আগে চাপো।",
      ["গ্রীষ্ম", "বর্ষা", "শরৎ", "হেমন্ত", "শীত", "বসন্ত"],
    ],
  },
  "ব্যাকরণ ২৬: বিরাম চিহ্ন": {
    t: "বিরাম চিহ্ন বাক্য পড়তে সাহায্য করে। দাঁড়ি (।) বাক্যের শেষে বসে। প্রশ্ন করলে বসে প্রশ্নবোধক চিহ্ন (?)। আনন্দ, দুঃখ বা অবাক হলে বসে বিস্ময়সূচক চিহ্ন (!)। একটু থামতে হলে বসে কমা (,)।",
    g: [
      "match",
      "চিহ্নের সঙ্গে তার কাজ মেলাও।",
      [
        ["।", "বাক্যের শেষ"],
        ["?", "প্রশ্ন"],
        ["!", "আনন্দ বা বিস্ময়"],
        [",", "একটু থামা"],
      ],
    ],
  },
  "ব্যাকরণ ২৭: বাগধারা": {
    t: "বাগধারা হলো এমন কয়েকটি শব্দ, যার মানে শব্দগুলোর সাধারণ মানে থেকে আলাদা। যেমন ‘ব্যাঙের সর্দি’ মানে সত্যিকারের সর্দি নয়, মানে অসম্ভব ঘটনা। প্রতিটি বাগধারা দিয়ে একটি করে বাক্য লেখার অভ্যাস করো।",
    g: [
      "match",
      "বাগধারার সঙ্গে অর্থ মেলাও।",
      [
        ["গোবর গণেশ", "মূর্খ"],
        ["ব্যাঙের সর্দি", "অসম্ভব ঘটনা"],
        ["সাপে নেউলে", "চিরশত্রু"],
        ["অকাল কুষ্মাণ্ড", "অপদার্থ"],
      ],
    ],
  },
  "রচনা: ছাত্র জীবনের কর্তব্য": {
    t: "রচনা লেখার সহজ নিয়ম: প্রথমে একটি ছোট ভূমিকা, তারপর কয়েকটি অনুচ্ছেদ, শেষে একটি উপসংহার। ছাত্র জীবনের কর্তব্য নিয়ে লেখার পয়েন্ট: মনোযোগ দিয়ে পড়াশোনা, শিক্ষক ও বাবা-মাকে সম্মান, সময়মতো কাজ, নিয়ম মেনে চলা, খেলাধুলা ও স্বাস্থ্যের যত্ন, অন্যকে সাহায্য করা।",
  },
  "16 The Oompa-Loompas": {
    t: "Mr Wonka tells the visitors about his workers, the Oompa-Loompas. They come from Loompaland, where they had very little good food and loved cacao beans most of all. Mr Wonka brought them to his factory, where they are paid in cacao beans and are very happy.",
  },
  "17 Augustus Gloop Goes up the Pipe": {
    t: "In the Chocolate Room, greedy Augustus Gloop leans over the chocolate river to drink from it. He falls in and is sucked up a big glass pipe. The Oompa-Loompas sing a song about him. Think: what lesson does Roald Dahl want us to learn about greed?",
    g: [
      "order",
      "Put the children in the order they leave the tour.",
      ["Augustus Gloop", "Violet Beauregarde", "Veruca Salt", "Mike Teavee"],
    ],
  },
  "18 Down the Chocolate River": {
    t: "The visitors ride down the chocolate river in a pink boat made from a huge boiled sweet. They pass rooms with funny names as the boat goes faster and faster.",
  },
  "19 The Inventing Room": {
    t: "In the Inventing Room, Mr Wonka shows his new ideas. One is the Everlasting Gobstopper: a sweet that never gets smaller, however long you suck it.",
  },
  "21 Goodbye Violet": {
    t: "Violet loves chewing gum. Mr Wonka has a gum that tastes like a whole three-course dinner, but he says it is not ready. Violet chews it anyway and turns into a giant blueberry. The Oompa-Loompas roll her away to be squeezed.",
    g: [
      "match",
      "Match each child to what happened to them.",
      [
        ["Augustus Gloop", "sucked up a pipe"],
        ["Violet Beauregarde", "turned into a blueberry"],
        ["Veruca Salt", "thrown down the rubbish chute"],
        ["Mike Teavee", "sent by television and shrunk"],
      ],
    ],
  },
  "24 Veruca in the Nut Room": {
    t: "In the Nut Room, trained squirrels crack nuts. Spoilt Veruca Salt wants a squirrel and runs in to grab one. The squirrels decide she is a bad nut and push her down the rubbish chute, and her parents follow her.",
  },
  "25 The Great Glass Lift": {
    t: "Mr Wonka takes the visitors in the Great Glass Lift. It has hundreds of buttons and can go sideways, slantways and any way you can think of, not just up and down.",
  },
  "27 Mike Teavee is Sent by Television": {
    t: "Mike Teavee loves television more than anything. In the Television-Chocolate Room, he sends himself by television and comes out very, very small.",
  },
  "30 Charlie's Chocolate Factory": {
    t: "Charlie is the only child left. Mr Wonka explains that he wanted to find a good child to take over his factory. He gives the factory to Charlie, and Charlie's whole family come to live there. Think: why did Charlie win when the others did not?",
  },
  "19 Homophones": {
    t: "Homophones sound the same but are spelt differently and mean different things. see (with your eyes) and sea (the ocean). there (a place), their (belongs to them), they're (they are). Tip: say 'they are' in the sentence. If it fits, write they're.",
    g: [
      "match",
      "Match each word to its meaning.",
      [
        ["see", "look with your eyes"],
        ["sea", "the ocean"],
        ["their", "belongs to them"],
        ["they're", "they are"],
      ],
    ],
  },
  "20 ious, eous, cious, tious": {
    t: "Many describing words end in -ious: famous, delicious, curious. Say the word slowly and listen for 'shus' or 'ee-us'. Delicious ends in -cious, and famous is spelt with -ous after m.",
  },
  "16 Ough": {
    t: "The letters ough make many different sounds: enough (uff), thought (or), through (oo), dough (oh). Learn them as a group and practise writing each one three times.",
  },
  "6 Energy": {
    t: "Energy is what makes things happen. The Sun gives us light and heat. Food gives our bodies energy to move and grow. Electricity gives energy to lights and televisions. Energy can change from one form to another: a torch changes energy stored in its battery into light.",
    v: [
      [
        "What Are Sources of Energy? (Dr Binocs)",
        "https://www.youtube.com/watch?v=ViXtT8c4z-c",
        "Peekaboo Kidz, YouTube",
      ],
    ],
  },
  "7 Properties of light": {
    t: "Light travels in straight lines. When an object blocks the light, it makes a shadow on the other side. Transparent things like clear glass let light through. Opaque things like wood and brick block it. Mirrors reflect light back.",
    g: [
      "sort",
      "Does light go through it?",
      ["Lets light through", "Blocks light"],
      [
        ["clear glass", 0],
        ["clean water", 0],
        ["clear plastic", 0],
        ["wood", 1],
        ["brick", 1],
        ["cardboard", 1],
      ],
    ],
    v: [
      [
        "Making shadows (lesson video)",
        "https://thenational.academy/pupils/lessons/making-shadows/video",
        "Oak National Academy",
      ],
      [
        "Light and shadows lessons",
        "https://www.thenational.academy/pupils/lessons/what-is-light-c4w30d/intro",
        "Oak National Academy",
      ],
    ],
  },
  "8 Electrical circuits": {
    t: "A circuit is a path for electricity. It needs a power source such as a battery, wires and something to work, like a bulb. The circuit must be a complete loop with no gaps, or the bulb will not light. A switch opens or closes the gap. Metals like copper are conductors and let electricity through. Plastic and rubber are insulators.",
    g: [
      "sort",
      "Conductor or insulator?",
      ["Conductor", "Insulator"],
      [
        ["copper wire", 0],
        ["iron nail", 0],
        ["steel spoon", 0],
        ["aluminium foil", 0],
        ["plastic ruler", 1],
        ["rubber band", 1],
        ["wooden stick", 1],
      ],
    ],
    v: [
      [
        "The Power of Circuits! (SciShow Kids)",
        "https://www.youtube.com/watch?v=HOFp8bHTN30",
        "SciShow Kids, YouTube",
      ],
      [
        "Simple electrical circuits lessons",
        "https://www.thenational.academy/pupils/lessons/what-are-circuit-diagrams-6ngk0c/intro",
        "Oak National Academy",
      ],
    ],
  },
  "9 The Solar System": {
    t: "The Sun is a star at the centre of our Solar System. Eight planets travel around it. The Earth spins once about every 24 hours, which gives us day and night. It travels once around the Sun in about 365 days, which is one year. The Moon travels around the Earth.",
    g: [
      "order",
      "Put the planets in order, starting nearest the Sun.",
      [
        "Mercury",
        "Venus",
        "Earth",
        "Mars",
        "Jupiter",
        "Saturn",
        "Uranus",
        "Neptune",
      ],
    ],
    v: [
      [
        "Solar System (Dr Binocs)",
        "https://www.youtube.com/watch?v=w36yxLgwUOc",
        "Peekaboo Kidz, YouTube",
      ],
      [
        "Planets and the Solar System",
        "https://spaceplace.nasa.gov/menu/solar-system/",
        "NASA Space Place",
      ],
      [
        "The movement of the planets around the Sun",
        "https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/earth-sun-and-moon/lessons/the-movement-of-the-planets-around-the-sun",
        "Oak National Academy",
      ],
    ],
  },
  "10 Structure of the Earth": {
    t: "The Earth has layers, a bit like an egg. We live on the crust, the thin rocky outside. Under it is the thick, very hot mantle. In the middle is the core: the outer core is liquid metal and the inner core is solid metal.",
    g: [
      "order",
      "Put the layers in order, from the outside to the centre.",
      ["Crust", "Mantle", "Outer core", "Inner core"],
    ],
    v: [
      [
        "Structure of the Earth (Dr Binocs)",
        "https://www.youtube.com/watch?v=eXiVGEEPQ6c",
        "Peekaboo Kidz, YouTube",
      ],
    ],
  },
  "8 Zakah, the purifying dues": {
    t: "Zakah is one of the five pillars of Islam. A Muslim who has enough savings for a whole year gives 2.5 percent of it to people in need, such as the poor. Zakah helps others and keeps our wealth clean.",
  },
  "10 Fasting": {
    t: "Fasting (sawm) means not eating or drinking from dawn until sunset. Before dawn we eat Suhoor (Sehri). At sunset we break the fast with Iftar. Fasting teaches patience and helps us feel for people who are hungry.",
    g: [
      "match",
      "Match each word to its meaning.",
      [
        ["Suhoor", "meal before dawn"],
        ["Iftar", "meal at sunset"],
        ["Sawm", "fasting"],
        ["Zakah", "giving to people in need"],
      ],
    ],
  },
  "11 The fast of Ramadan": {
    t: "Ramadan is the 9th month of the Islamic calendar. Muslims fast every day of Ramadan, read more Quran and try to do more good deeds.",
    v: [
      [
        "Ramadan and harmony (Year 3 lesson)",
        "https://www.thenational.academy/teachers/programmes/religious-education-primary-ks2/units/muslims-how-does-prayer-and-fasting-help-muslims-find-harmony/lessons/ramadan-and-harmony",
        "Oak National Academy",
      ],
    ],
  },
  "12 Eid ul Fitr": {
    t: "Eid ul Fitr is the happy day at the end of Ramadan. Before the Eid prayer, Muslims give Zakat ul-Fitr so that poor families can celebrate too.",
    v: [
      [
        "Why people celebrate Eid (lesson video)",
        "https://www.thenational.academy/pupils/lessons/to-understand-why-people-celebrate-eid-6hj32e/video",
        "Oak National Academy",
      ],
    ],
  },
  "13 Hajj and Eid ul Adha": {
    t: "Hajj is the journey to Makkah that Muslims make if they are able. It takes place in the month of Dhul Hijjah. Eid ul Adha remembers Prophet Ibrahim (AS), who was ready to sacrifice for Allah.",
    v: [
      [
        "Hajj, a sacred duty for Muslims (Year 4 lesson)",
        "https://www.thenational.academy/teachers/programmes/religious-education-primary-ks2/units/pilgrimage-why-might-some-people-visit-jerusalem-karbala-or-makkah/lessons/hajj-a-sacred-duty-for-muslims",
        "Oak National Academy",
      ],
    ],
  },
  "21 The obligatory acts of Salah": {
    t: "Muslims pray five times a day: Fajr, Dhuhr, Asr, Maghrib and Isha. Before Salah we make Wudhu. Some acts of Salah are obligatory, such as standing, Ruku (bowing) and Sujud (prostration). Check the full list in your book.",
    g: [
      "order",
      "Put the five daily prayers in order.",
      ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"],
    ],
  },
  "24 The Islamic Calendar": {
    t: "The Islamic calendar follows the Moon, so each month starts with a new moon. It has 12 months and starts from the Hijrah, when the Prophet ﷺ moved from Makkah to Madinah. The first month is Muharram and the 9th is Ramadan.",
    g: [
      "order",
      "Put the first six Islamic months in order.",
      [
        "Muharram",
        "Safar",
        "Rabi al-Awwal",
        "Rabi al-Thani",
        "Jumada al-Ula",
        "Jumada al-Thani",
      ],
    ],
  },
  "41 Fatima bint Muhammad": {
    t: "Fatima (RA) was the daughter of Prophet Muhammad ﷺ and Khadijah (RA). She married Ali (RA), and their sons were Hasan and Husayn. She is remembered for her kindness, patience and love for her father.",
  },
  "Lesson 6 Nominal and verbal sentences": {
    t: "In Arabic, a nominal sentence (جملة اسمية) starts with a noun. A verbal sentence (جملة فعلية) starts with a verb. Look at the first word to decide.",
    g: [
      "match",
      "Match the Arabic term to its meaning.",
      [
        ["جملة اسمية", "starts with a noun"],
        ["جملة فعلية", "starts with a verb"],
        ["الفاعل", "the subject"],
        ["المفعول به", "the object"],
      ],
    ],
  },
};
// Maths topics: a method to remember and a link to practise.
window.MATH_LEARN = {
  "Times tables":
    "Practise one table a day, saying it aloud. Use facts you know: 6 × 7 is 6 × 5 (30) plus 6 × 2 (12), which makes 42.",
  "Add and subtract":
    "Line the digits up in columns: hundreds, tens, ones. Start from the ones. Carry or exchange when you need to, and check by doing the opposite sum.",
  Multiply:
    "Split the bigger number: 23 × 4 is 20 × 4 (80) plus 3 × 4 (12), which makes 92.",
  "Divide with remainders":
    "Ask how many times the small number fits. 29 ÷ 4: 4 × 7 is 28, so the answer is 7 with 1 left over, written 7 r 1.",
  "Fractions of amounts":
    "To find a quarter, divide by 4. To find a third, divide by 3. ¼ of 20 is 20 ÷ 4, which is 5.",
  Perimeter:
    "Perimeter is the distance all the way round. For a rectangle, add all four sides: long + short + long + short.",
  "Word problems":
    "Read it twice. Underline the numbers. Decide: is it add, take away, times or share? Write the answer with its unit.",
};
