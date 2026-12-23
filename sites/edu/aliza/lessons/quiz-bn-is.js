// Extra quiz questions for Bangla and Islamic Studies chapters that had no quiz yet.
// Same format as bank.js: [chapter, question, [correct, wrong, wrong], why]  (first option is correct; the app shuffles)
// Write-it cards: [chapter, task, model answer]
// Facts come only from the checked lessons in lessons/bn.js, lessons/is.js and learn.js.
(function () {
  const B = window.BANK,
    W = window.WRITE;
  const add = (s, a) => {
    B[s] = (B[s] || []).concat(a);
  };
  const addW = (s, a) => {
    W[s] = (W[s] || []).concat(a);
  };

  add("bn", [
    // ---------- গদ্য ১৬: সোনার থালা ----------
    [
      "গদ্য ১৬: সোনার থালা",
      "‘সোনার থালা’ গল্পে কয়জন ফেরিওয়ালা ছিল?",
      ["দুজন", "একজন", "চারজন"],
      "গল্পে দুই ফেরিওয়ালা ছিল: একজন সৎ, আরেকজন লোভী।",
    ],
    [
      "গদ্য ১৬: সোনার থালা",
      "ঠাকুরমার ঘরের পুরোনো ময়লা থালাটি আসলে কিসের তৈরি ছিল?",
      ["সোনার", "মাটির", "কাঠের"],
      "ভাঙা বাসনের মধ্যে পড়ে থাকা ময়লা থালাটি আসলে ছিল সোনার। ঠাকুরমা আর নাতনি তা জানত না।",
    ],
    [
      "গদ্য ১৬: সোনার থালা",
      "লোভী ফেরিওয়ালা কীভাবে বুঝল যে থালাটি সোনার?",
      ["থালায় আঁচড় দিয়ে", "থালাটি পানিতে ধুয়ে", "ঠাকুরমাকে জিজ্ঞেস করে"],
      "লোভী ফেরিওয়ালা থালায় আঁচড় দিয়ে বুঝেছিল এটা সোনা।",
    ],
    [
      "গদ্য ১৬: সোনার থালা",
      "লোভী ফেরিওয়ালা থালা সম্পর্কে কী মিথ্যা বলল?",
      ["এর কোনো দাম নেই", "এটা অনেক দামি সোনার থালা", "থালাটি সে এখনই কিনবে"],
      "সে জানত থালাটি সোনার, তবু মিথ্যা বলল যে এর কোনো দাম নেই, যাতে পরে সস্তায় নিতে পারে।",
    ],
    [
      "গদ্য ১৬: সোনার থালা",
      "সৎ ফেরিওয়ালা কীভাবে থালাটি কিনল?",
      ["নিজের প্রায় সব জিনিস ও টাকা দিয়ে", "খুব কম দামে", "বিনা পয়সায়"],
      "সৎ ফেরিওয়ালা সত্যি বলল যে থালাটি দামি, আর নিজের প্রায় সব জিনিস ও টাকা দিয়ে ন্যায্য দামে কিনল।",
    ],
    [
      "গদ্য ১৬: সোনার থালা",
      "লোভী ফেরিওয়ালা নদীর ঘাটে ছুটে গিয়ে কী দেখল?",
      [
        "সৎ ফেরিওয়ালার নৌকা চলে গেছে",
        "থালাটি ঘাটে পড়ে আছে",
        "ঠাকুরমা তার জন্য অপেক্ষা করছে",
      ],
      "সে ঘাটে পৌঁছানোর আগেই সৎ ফেরিওয়ালার নৌকা চলে গিয়েছিল। তাই সে কিছুই পেল না।",
    ],
    [
      "গদ্য ১৬: সোনার থালা",
      "‘সোনার থালা’ গল্পের শিক্ষা কী?",
      [
        "লোভে ক্ষতি, সততায় পুরস্কার",
        "যে আগে আসে, সে-ই জেতে",
        "পুরোনো জিনিস ফেলে দেওয়া উচিত",
      ],
      "লোভী ফেরিওয়ালা মিথ্যা বলে কিছুই পেল না, আর সৎ ফেরিওয়ালা সত্য বলে থালাটি পেল। তাই শিক্ষা: লোভে ক্ষতি, সততায় পুরস্কার।",
    ],

    // ---------- গদ্য ১৮: মহিয়সী নারী ----------
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "‘মহীয়সী’ শব্দের অর্থ কী?",
      ["মহান, গুণে অনেক বড়", "খুব সুন্দরী", "অনেক ধনী"],
      "‘মহীয়সী’ মানে মহান, যিনি গুণে অনেক বড়। ‘মহীয়সী নারী’ মানে মহান নারী।",
    ],
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "বেগম রোকেয়াকে কী বলা হয়?",
      ["নারী জাগরণের অগ্রদূত", "জাতীয় কবি", "ছড়ার রাজা"],
      "মেয়েদের শিক্ষার জন্য কাজ করায় বেগম রোকেয়াকে নারী জাগরণের অগ্রদূত বলা হয়।",
    ],
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "বেগম রোকেয়ার জন্ম কোথায়?",
      ["রংপুরের পায়রাবন্দে", "ঢাকায়", "চট্টগ্রামে"],
      "বেগম রোকেয়া ১৮৮০ সালে রংপুরের পায়রাবন্দে জন্মান।",
    ],
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "ছোটবেলায় রোকেয়াকে রাতে লুকিয়ে কে পড়াতেন?",
      ["তাঁর বড় ভাই", "স্কুলের শিক্ষক", "পাশের বাড়ির মেয়েরা"],
      "বড় ভাই রাতে মোমবাতির আলোয় রোকেয়াকে বাংলা ও ইংরেজি পড়াতেন।",
    ],
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "অবরোধ প্রথার কারণে সেকালে মেয়েদের কী করতে হতো?",
      [
        "ঘরের ভেতরে থাকতে হতো",
        "প্রতিদিন স্কুলে যেতে হতো",
        "মাঠে খেলতে যেতে হতো",
      ],
      "অবরোধ প্রথার কারণে মেয়েদের ঘরের ভেতরে থাকতে হতো, তাদের স্কুলে যেতে দেওয়া হতো না।",
    ],
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "রোকেয়া কার নামে মেয়েদের স্কুল খোলেন?",
      ["স্বামী সাখাওয়াত হোসেনের নামে", "নিজের বাবার নামে", "বড় ভাইয়ের নামে"],
      "স্বামী সাখাওয়াত হোসেন মারা যাওয়ার পর রোকেয়া তাঁর নামে ‘সাখাওয়াত মেমোরিয়াল গার্লস স্কুল’ খোলেন।",
    ],
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "কোন দিনটি ‘রোকেয়া দিবস’?",
      ["৯ ডিসেম্বর", "১৬ ডিসেম্বর", "২১ ফেব্রুয়ারি"],
      "বেগম রোকেয়া ৯ ডিসেম্বর জন্মান, আবার ৯ ডিসেম্বরেই মারা যান। তাই ৯ ডিসেম্বর রোকেয়া দিবস।",
    ],
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "কোনটি বেগম রোকেয়ার লেখা বই?",
      ["সুলতানার স্বপ্ন", "ডাকঘর", "পাখির বাসা"],
      "‘সুলতানার স্বপ্ন’ বেগম রোকেয়ার লেখা। তাঁর আরও বই: মতিচূর, পদ্মরাগ, অবরোধবাসিনী।",
    ],

    // ---------- গদ্য ২২: খলিফা উমর (রা.) ----------
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "হযরত উমর (রা.) ইসলামের কততম খলিফা ছিলেন?",
      ["দ্বিতীয়", "প্রথম", "চতুর্থ"],
      "হযরত উমর (রা.) ছিলেন ইসলামের দ্বিতীয় খলিফা।",
    ],
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "‘ফারুক’ মানে কী?",
      [
        "সত্য ও মিথ্যার পার্থক্যকারী",
        "সবচেয়ে ধনী মানুষ",
        "সবচেয়ে বড় যোদ্ধা",
      ],
      "‘ফারুক’ মানে যিনি সত্য আর মিথ্যার পার্থক্য করেন। উমর (রা.) ন্যায়বিচারের জন্য বিখ্যাত।",
    ],
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "খলিফা উমর (রা.) রাতে একা পথে হাঁটতেন কেন?",
      [
        "মানুষ কেমন আছে, কারও কষ্ট আছে কি না দেখতে",
        "দোকান থেকে কিছু কিনতে",
        "আকাশের তারা গুনতে",
      ],
      "তিনি নিজের চোখে দেখতে চাইতেন, মানুষ কেমন আছে আর কারও কোনো কষ্ট আছে কি না।",
    ],
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "ক্ষুধার্ত শিশুদের জন্য খলিফা কী করলেন?",
      [
        "নিজের পিঠে আটার বস্তা বয়ে নিয়ে গেলেন",
        "ভৃত্যকে দিয়ে খাবার পাঠালেন",
        "শিশুদের প্রাসাদে ডেকে আনলেন",
      ],
      "খলিফা হয়েও তিনি অন্যকে দিয়ে কাজটি করাননি, নিজের পিঠে আটার বস্তা বয়ে নিয়ে গেছেন।",
    ],
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "জেরুজালেম যাওয়ার পথে খলিফা আর ভৃত্য উটে কীভাবে চড়তেন?",
      ["পালা করে", "শুধু খলিফা চড়তেন", "দুজনেই হেঁটে যেতেন"],
      "তাঁদের একটি মাত্র উট ছিল, তাই খলিফা আর ভৃত্য পালা করে উটে চড়তেন।",
    ],
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "জেরুজালেমে পৌঁছানোর সময় লোকেরা প্রথমে কাকে খলিফা ভেবেছিল?",
      ["ভৃত্যকে", "উটের মালিককে", "শহরের নেতাকে"],
      "শহরে পৌঁছানোর সময় উটে চড়ার পালা ছিল ভৃত্যের, তাই লোকেরা প্রথমে ভৃত্যকেই খলিফা ভেবেছিল।",
    ],
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "দূত এসে খলিফাকে কোথায় বিশ্রাম নিতে দেখল?",
      ["খেজুর গাছের ছায়ায়", "সোনার রাজপ্রাসাদে", "উঁচু সিংহাসনে"],
      "খলিফার কোনো রাজপ্রাসাদ ছিল না। তিনি সাধারণ মানুষের মতো খেজুর গাছের ছায়ায় বিশ্রাম নিতেন।",
    ],
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "এই পাঠের প্রধান শিক্ষা কী?",
      [
        "নেতা হবেন মানুষের সেবক",
        "নেতা সবসময় প্রাসাদে থাকবেন",
        "নেতার কাজ শুধু আদেশ দেওয়া",
      ],
      "উমর (রা.) ন্যায়বিচার, সরল জীবন, দয়া আর দায়িত্ববোধ দেখিয়েছেন। নেতা হবেন মানুষের সেবক।",
    ],

    // ---------- পদ্য ৯: বৃষ্টির ছড়া ----------
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "‘বৃষ্টির ছড়া’ কবিতাটি কে লিখেছেন?",
      ["ফররুখ আহমদ", "শামসুর রাহমান", "কাজী নজরুল ইসলাম"],
      "‘বৃষ্টির ছড়া’ লিখেছেন কবি ফররুখ আহমদ।",
    ],
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "কবি ফররুখ আহমদ কোন জেলায় জন্মান?",
      ["মাগুরা", "রংপুর", "নরসিংদী"],
      "ফররুখ আহমদ ১৯১৮ সালের ১০ জুন মাগুরা জেলার মাঝআইল গ্রামে জন্মান।",
    ],
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "কবিতায় কোন ঋতুর ছবি আছে?",
      ["বর্ষা", "শীত", "বসন্ত"],
      "কবিতায় বর্ষার গ্রামের ছবি আছে: মেঘ, বৃষ্টি, কাশবন, খেয়া নৌকা আর কেয়া ফুল।",
    ],
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "‘দেয়া’ শব্দের অর্থ কী?",
      ["মেঘ", "নদী", "ফুল"],
      "কবিতায় ‘দেয়া’ মানে মেঘ।",
    ],
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "‘খেয়া’ মানে কী?",
      ["নদী পারের নৌকা", "একরকম ফুল", "গ্রাম"],
      "‘খেয়া’ হলো নদী পার হওয়ার নৌকা। ‘কেয়া’ একরকম ফুল, আর ‘গাঁ’ মানে গ্রাম।",
    ],
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "‘গাঁ’ শব্দের অর্থ কী?",
      ["গ্রাম", "গান", "গাছ"],
      "‘গাঁ’ মানে গ্রাম।",
    ],
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "কাশবন, ঘাসবন, বাঁশবন — শেষে একই ধ্বনি থাকাকে কী বলে?",
      ["অন্ত্যমিল", "বিরাম চিহ্ন", "বাগধারা"],
      "লাইনের শেষে একই ধ্বনি থাকলে তাকে অন্ত্যমিল বলে। ছড়ার মজা এই ছন্দ আর মিলে।",
    ],
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "ফররুখ আহমদের লেখা ছোটদের একটি বই কোনটি?",
      ["পাখির বাসা", "সুলতানার স্বপ্ন", "ডাকঘর"],
      "‘পাখির বাসা’ ফররুখ আহমদের লেখা ছোটদের বই। ‘সুলতানার স্বপ্ন’ বেগম রোকেয়ার, ‘ডাকঘর’ রবীন্দ্রনাথের।",
    ],

    // ---------- পদ্য ১৫: প্রিয় স্বাধীনতা ----------
    [
      "পদ্য ১৫: প্রিয় স্বাধীনতা",
      "‘প্রিয় স্বাধীনতা’ কবিতাটি কে লিখেছেন?",
      ["শামসুর রাহমান", "ফররুখ আহমদ", "যতীন্দ্রমোহন বাগচী"],
      "‘প্রিয় স্বাধীনতা’ লিখেছেন কবি শামসুর রাহমান।",
    ],
    [
      "পদ্য ১৫: প্রিয় স্বাধীনতা",
      "শামসুর রাহমান কত সালে জন্মান?",
      ["১৯২৯", "১৯১৮", "১৮৮০"],
      "শামসুর রাহমান ১৯২৯ সালে ঢাকায় জন্মান।",
    ],
    [
      "পদ্য ১৫: প্রিয় স্বাধীনতা",
      "কবির পৈতৃক গ্রামের নাম কী?",
      ["পাড়াতলী", "পায়রাবন্দ", "মাঝআইল"],
      "শামসুর রাহমানের পৈতৃক গ্রাম পাড়াতলী। পায়রাবন্দ বেগম রোকেয়ার, মাঝআইল ফররুখ আহমদের জন্মস্থান।",
    ],
    [
      "পদ্য ১৫: প্রিয় স্বাধীনতা",
      "পাড়াতলী গ্রাম কোন জেলায়?",
      ["নরসিংদী", "মাগুরা", "রংপুর"],
      "কবির পৈতৃক গ্রাম পাড়াতলী নরসিংদী জেলায়।",
    ],
    [
      "পদ্য ১৫: প্রিয় স্বাধীনতা",
      "গ্রামে যেতে কবি কোন নদী পার হতে চান?",
      ["মেঘনা", "পদ্মা", "যমুনা"],
      "কবি নৌকায় মেঘনা নদী পার হয়ে নিজের গ্রাম পাড়াতলীতে যেতে চান।",
    ],
    [
      "পদ্য ১৫: প্রিয় স্বাধীনতা",
      "গ্রামে ফিরে কবি কী দেখতে চান?",
      [
        "পুকুরপাড়, বাঁশবন আর জোনাকি",
        "উঁচু দালান আর গাড়ি",
        "বড় কারখানা আর রাস্তা",
      ],
      "কবি দেখতে চান পুকুরপাড়, বাঁশবন, জোনাকির আলো আর শুনতে চান পাখির ডাক। এগুলো তাঁকে ছোটবেলার কথা মনে করায়।",
    ],
    [
      "পদ্য ১৫: প্রিয় স্বাধীনতা",
      "কবিতার মূল কথা কী?",
      [
        "স্বাধীন দেশে নিজের গ্রামে মুক্তভাবে ঘোরার আনন্দ",
        "শহরের ব্যস্ত জীবনের গল্প",
        "বর্ষার বৃষ্টির ছবি",
      ],
      "স্বাধীন দেশে কবি মুক্তভাবে নিজের গ্রামে ঘুরে বেড়াতে পারেন। এই আনন্দই তাঁর কাছে প্রিয় স্বাধীনতা।",
    ],

    // ---------- ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ ----------
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "‘বইয়ের পাতা উল্টাও।’ — এখানে ‘পাতা’ মানে কী?",
      ["পৃষ্ঠা", "গাছের পাতা", "বিছানো"],
      "বইয়ের কথা বলছে, তাই এখানে ‘পাতা’ মানে পৃষ্ঠা।",
    ],
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "‘মা মাদুর পাতলেন।’ — এখানে ‘পাতলেন’ মানে কী?",
      ["বিছালেন", "ছিঁড়লেন", "ধুলেন"],
      "মাদুর পাতা মানে মাদুর বিছানো।",
    ],
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "‘তিনি গ্রামের মাথা।’ — এখানে ‘মাথা’ মানে কী?",
      ["প্রধান", "শরীরের মাথা", "গাছের চূড়া"],
      "গ্রামের মাথা মানে গ্রামের প্রধান মানুষ।",
    ],
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "‘গাছের মাথায় পাখি বসেছে।’ — এখানে ‘মাথা’ মানে কী?",
      ["গাছের চূড়া, সবচেয়ে ওপরের অংশ", "গাছের শিকড়", "গাছের ফল"],
      "গাছের মাথা মানে গাছের চূড়া বা সবচেয়ে ওপরের অংশ।",
    ],
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "‘সে সাঁতার কাটছে।’ — এখানে ‘কাটা’ মানে কী?",
      ["সাঁতার দেওয়া", "টুকরা করা", "সময় পার হওয়া"],
      "সাঁতার কাটা মানে সাঁতার দেওয়া। আপেল কাটা হলে মানে টুকরা করা।",
    ],
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "‘ছুটি আনন্দে কাটল।’ — এখানে ‘কাটল’ মানে কী?",
      ["সময় পার হলো", "টুকরা হলো", "ছিঁড়ে গেল"],
      "ছুটি কাটল মানে ছুটির সময় পার হলো।",
    ],
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "‘শীত পড়েছে।’ — এখানে ‘পড়েছে’ মানে কী?",
      ["শুরু হয়েছে", "ওপর থেকে নিচে পড়েছে", "পাঠ করেছে"],
      "শীত পড়েছে মানে শীত শুরু হয়েছে। আম পড়ল মানে নিচে পড়ল, বই পড়া মানে পাঠ করা।",
    ],
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "একটি শব্দ বাক্যে কোন অর্থে আছে, তা কীভাবে বোঝা যায়?",
      [
        "বাক্যের আগে-পরের শব্দ দেখে",
        "শব্দটির বানান দেখে",
        "শব্দের প্রথম অক্ষর দেখে",
      ],
      "শব্দটির আগে-পরের শব্দ পড়লে বোঝা যায় কোন অর্থ। তারপর অর্থটি বসিয়ে দেখো, ঠিক লাগছে কি না।",
    ],

    // ---------- রচনা: ছাত্র জীবনের কর্তব্য ----------
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "একটি রচনার তিনটি অংশ কী কী?",
      ["ভূমিকা, মূল অংশ, উপসংহার", "প্রশ্ন, উত্তর, নম্বর", "কবিতা, গল্প, নাটক"],
      "রচনা শুরু হয় ভূমিকা দিয়ে, তারপর কয়েকটি অনুচ্ছেদে মূল অংশ, শেষে উপসংহার।",
    ],
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "ভূমিকায় ছাত্রজীবনকে কিসের সঙ্গে তুলনা করা যায়?",
      ["বীজ বোনার সময়", "লম্বা ছুটির সময়", "খেলার মাঠ"],
      "ছাত্রজীবন বীজ বোনার সময়। এখন ভালো অভ্যাস গড়লে পরে জীবন বড় গাছের মতো সুন্দর হয়।",
    ],
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "সময় মেনে নিয়মমতো কাজ করাকে কী বলে?",
      ["সময়ানুবর্তিতা", "অবরোধ", "অন্ত্যমিল"],
      "ঠিক সময়ে ঘুম থেকে ওঠা, পড়া, খেলা আর ঘুমানো — নিয়ম মেনে চলাই সময়ানুবর্তিতা।",
    ],
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "কোনটি ভালো ছাত্রের কাজ নয়?",
      ["বাড়ির কাজ ফেলে রাখা", "শিক্ষককে সম্মান করা", "বন্ধুকে সাহায্য করা"],
      "বাড়ির কাজ ফেলে রাখা ঠিক নয়। শিক্ষককে সম্মান আর বন্ধুকে সাহায্য করা ছাত্রের ভালো কাজ।",
    ],
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "খেলাধুলা কেন ছাত্রের কর্তব্যের মধ্যে পড়ে?",
      ["শরীর ও স্বাস্থ্য ভালো রাখতে", "পড়া ফাঁকি দিতে", "সারাদিন সময় কাটাতে"],
      "খেলাধুলা শরীর ও স্বাস্থ্য ভালো রাখে। তাই ‘খেলা ও স্বাস্থ্যের যত্ন’ একটি কর্তব্য।",
    ],
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "রচনার মূল অংশে প্রতিটি কর্তব্যের জন্য কী লিখবে?",
      ["একটি অনুচ্ছেদ", "শুধু একটি শব্দ", "একটি কবিতা"],
      "মূল অংশে প্রতিটি কর্তব্যের জন্য একটি করে অনুচ্ছেদ লেখো, শিরোনাম দিয়ে।",
    ],
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "উপসংহারে কোন কথাটি লেখা যায়?",
      [
        "আজকের ছাত্ররাই আগামী দিনে দেশ গড়বে",
        "ছাত্রদের খেলাধুলা করা উচিত নয়",
        "পড়াশোনা শুধু পরীক্ষার জন্য",
      ],
      "উপসংহারে ছোট করে বলো: আজকের ছাত্ররাই আগামী দিনে দেশ গড়বে, তাই কর্তব্য মেনে চলা জরুরি।",
    ],
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "রচনা লেখা শেষ হলে কী করা উচিত?",
      [
        "বানান আর হাতের লেখা মিলিয়ে দেখা",
        "সঙ্গে সঙ্গে খাতা বন্ধ করা",
        "শেষ অনুচ্ছেদ মুছে ফেলা",
      ],
      "লেখা শেষে অনুচ্ছেদের শিরোনাম, হাতের লেখা আর বানান একবার মিলিয়ে নাও।",
    ],

    // ---------- Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী ----------
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "পার্বত্য চট্টগ্রামে কোন নৃ-গোষ্ঠীগুলো থাকে?",
      ["চাকমা, মারমা ও ত্রিপুরা", "সাঁওতাল ও ওঁরাও", "মণিপুরি ও খাসি"],
      "পার্বত্য চট্টগ্রামে থাকে চাকমা, মারমা ও ত্রিপুরা। সাঁওতাল-ওঁরাও উত্তরবঙ্গে, মণিপুরি-খাসি সিলেটে।",
    ],
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "পার্বত্য চট্টগ্রামের তিনটি জেলা কোনগুলো?",
      [
        "রাঙামাটি, খাগড়াছড়ি, বান্দরবান",
        "রংপুর, দিনাজপুর, বগুড়া",
        "সিলেট, ময়মনসিংহ, ঢাকা",
      ],
      "পার্বত্য চট্টগ্রামের তিন জেলা: রাঙামাটি, খাগড়াছড়ি ও বান্দরবান।",
    ],
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "গারোরা প্রধানত কোন অঞ্চলে থাকে?",
      ["ময়মনসিংহ অঞ্চলে", "পার্বত্য চট্টগ্রামে", "উত্তরবঙ্গে"],
      "গারোরা থাকে ময়মনসিংহ অঞ্চলে।",
    ],
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "‘বৈসাবি’ নামটি কোন তিনটি উৎসবের নাম মিলে হয়েছে?",
      [
        "বৈসু, সাংগ্রাই আর বিজু",
        "ওয়ানগালা, সোহরাই আর বিজু",
        "বৈসু, ওয়ানগালা আর সোহরাই",
      ],
      "ত্রিপুরাদের বৈসু, মারমাদের সাংগ্রাই আর চাকমাদের বিজু — তিনটির প্রথম অংশ মিলে ‘বৈসাবি’।",
    ],
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "চাকমাদের বর্ষবরণ উৎসবের নাম কী?",
      ["বিজু", "সাংগ্রাই", "বৈসু"],
      "চাকমাদের উৎসব বিজু, মারমাদের সাংগ্রাই, ত্রিপুরাদের বৈসু।",
    ],
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "ওয়ানগালা কাদের উৎসব?",
      ["গারোদের", "সাঁওতালদের", "মারমাদের"],
      "নতুন ফসল তোলার পর গারোরা ওয়ানগালা উৎসব পালন করে। সাঁওতালদের একটি বড় উৎসব সোহরাই।",
    ],
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "জুম চাষ কোথায় করা হয়?",
      ["পাহাড়ের ঢালে", "নদীর পানিতে", "শহরের ছাদে"],
      "জুম চাষে পাহাড়ের ঢালে একই জমিতে ধান, সবজি, ফলসহ নানা ফসল একসঙ্গে ফলানো হয়।",
    ],
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "মাচাং ঘর কেমন ঘর?",
      ["খুঁটির ওপর বানানো ঘর", "মাটির নিচের ঘর", "নৌকার ওপর বানানো ঘর"],
      "বন্য প্রাণী আর ভেজা মাটি থেকে বাঁচতে পাহাড়ে খুঁটির ওপর মাচাং ঘর বানানো হয়।",
    ],

    // ---------- Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য ----------
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "পৃথিবীতে মোট কয়টি মহাদেশ?",
      ["৭টি", "৫টি", "৯টি"],
      "পৃথিবীতে সাতটি মহাদেশ। তার মধ্যে এশিয়া সবচেয়ে বড়।",
    ],
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "আয়তনে সবচেয়ে বড় মহাদেশ কোনটি?",
      ["এশিয়া", "আফ্রিকা", "উত্তর আমেরিকা"],
      "এশিয়া আয়তনে সবচেয়ে বড় মহাদেশ, আর সবচেয়ে বেশি মানুষও থাকে এশিয়ায়।",
    ],
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "বাংলাদেশ এশিয়ার কোন অঞ্চলে?",
      ["দক্ষিণ এশিয়া", "পূর্ব এশিয়া", "পশ্চিম এশিয়া"],
      "বাংলাদেশ দক্ষিণ এশিয়ার একটি দেশ। ভারতও দক্ষিণ এশিয়ায়।",
    ],
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "পৃথিবীর সবচেয়ে উঁচু পর্বতশৃঙ্গ কোনটি?",
      ["এভারেস্ট", "গোবি", "ইয়াংসি"],
      "এভারেস্ট পৃথিবীর সবচেয়ে উঁচু শৃঙ্গ, হিমালয়ে। গোবি একটি মরুভূমি, ইয়াংসি একটি নদী।",
    ],
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "গোবি মরুভূমি কোন দুই দেশে?",
      ["মঙ্গোলিয়া ও চীন", "বাংলাদেশ ও ভারত", "জাপান ও থাইল্যান্ড"],
      "বিশাল গোবি মরুভূমি মঙ্গোলিয়া ও চীনে।",
    ],
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "এশিয়ার দীর্ঘতম নদী কোনটি?",
      ["ইয়াংসি", "মেঘনা", "পদ্মা"],
      "এশিয়ার দীর্ঘতম নদী ইয়াংসি, চীনে।",
    ],
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "এশিয়ার কোন অঞ্চলে খুব ঠান্ডা?",
      ["সাইবেরিয়া", "আরব দেশ", "বাংলাদেশ"],
      "সাইবেরিয়ায় খুব ঠান্ডা, আরবের মরুভূমিতে খুব গরম, বাংলাদেশে বর্ষা আর সবুজ।",
    ],
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "কিমোনো কোন দেশের পোশাক?",
      ["জাপান", "বাংলাদেশ", "নেপাল"],
      "কিমোনো জাপানের পোশাক। এশিয়ার মানুষ নানা রকম পোশাক পরে, যেমন শাড়ি, পাঞ্জাবি, কিমোনো।",
    ],
  ]);

  add("is", [
    // ---------- 18 Cleanliness ----------
    [
      "18 Cleanliness",
      "What did the Prophet ﷺ say about cleanliness?",
      [
        "It is half of faith",
        "It is only for Fridays",
        "It is only for grown-ups",
      ],
      "The Prophet ﷺ said that cleanliness is half of faith (Sahih Muslim). Keeping clean is part of being a good Muslim.",
    ],
    [
      "18 Cleanliness",
      "What can we use to clean our teeth?",
      ["A toothbrush or a miswak", "A comb", "A towel"],
      "We brush our teeth or use a miswak every day to keep our mouth clean.",
    ],
    [
      "18 Cleanliness",
      "When should we wash our hands?",
      ["Before and after eating", "Only once a week", "Only on Eid"],
      "Islam teaches us to wash our hands before and after eating.",
    ],
    [
      "18 Cleanliness",
      "Which one is a clean habit?",
      [
        "Cutting your nails",
        "Leaving the tap running",
        "Wearing dirty socks again",
      ],
      "Cutting your nails keeps your body clean. Leaving the tap running wastes water, and dirty socks are not clean.",
    ],
    [
      "18 Cleanliness",
      "Where should rubbish go?",
      ["In the bin", "On the road", "Under the desk"],
      "Put rubbish in the bin, never on the ground. Islam teaches us to keep shared places clean too.",
    ],
    [
      "18 Cleanliness",
      "Which places does Islam teach us to keep clean?",
      [
        "Our body, our home and shared places like the masjid",
        "Only our face",
        "Only the masjid",
      ],
      "We keep our body, clothes and room clean, and also shared places like the masjid, the school and the road.",
    ],
    [
      "18 Cleanliness",
      "Why should we turn the tap off?",
      [
        "So we do not waste water",
        "Because water is dirty",
        "Because taps are only for grown-ups",
      ],
      "Islam teaches us not to waste water, so we turn the tap off when we finish.",
    ],

    // ---------- 22 The Sunan acts of Salah ----------
    [
      "22 The Sunan acts of Salah",
      "What is a Sunnah act of Salah?",
      [
        "Something the Prophet ﷺ did in his prayer that brings extra reward",
        "Something we do only on Eid",
        "Something we say after eating",
      ],
      "Sunnah acts are things the Prophet ﷺ did in his prayer. They make our Salah more complete and bring extra reward.",
    ],
    [
      "22 The Sunan acts of Salah",
      "In the Hanafi school, which one is a Sunnah act?",
      ["Reading the Thana", "Sujud", "The last sitting"],
      "In the Hanafi school, reading the Thana (Subhanakallahumma...) is Sunnah. Sujud and the last sitting are Fard.",
    ],
    [
      "22 The Sunan acts of Salah",
      "In the Hanafi school, which one is Fard, not Sunnah?",
      ["Ruku", "Raising the hands", "Saying Ameen"],
      "In the Hanafi school, ruku is Fard. Raising the hands for the first takbir and saying Ameen are Sunnah.",
    ],
    [
      "22 The Sunan acts of Salah",
      "What do we say quietly after Al-Fatihah?",
      ["Ameen", "Allahu Akbar", "Assalamu alaikum"],
      "After Al-Fatihah we say Ameen quietly (Hanafi list).",
    ],
    [
      "22 The Sunan acts of Salah",
      "What do we say in ruku?",
      ["Subhana Rabbiyal Azim", "Subhana Rabbiyal A'la", "Bismillah"],
      "In ruku we say Subhana Rabbiyal Azim three times. Subhana Rabbiyal A'la is for sujud.",
    ],
    [
      "22 The Sunan acts of Salah",
      "What do we say in sujud?",
      ["Subhana Rabbiyal A'la", "Subhana Rabbiyal Azim", "Ameen"],
      "In sujud we say Subhana Rabbiyal A'la three times. Subhana Rabbiyal Azim is for ruku.",
    ],
    [
      "22 The Sunan acts of Salah",
      "What do we say when we rise up from ruku?",
      [
        "Sami Allahu liman hamidah, Rabbana lakal hamd",
        "Subhana Rabbiyal A'la",
        "Assalamu alaikum",
      ],
      "Rising up from ruku we say Sami Allahu liman hamidah, Rabbana lakal hamd.",
    ],
    [
      "22 The Sunan acts of Salah",
      "At the end of Salah, what do we read after At-Tahiyyat?",
      [
        "The Durood (Salawat on the Prophet ﷺ)",
        "The Thana",
        "Surah Al-Fatihah",
      ],
      "After At-Tahiyyat we read the Durood, then a dua, then give salam to the right and then the left.",
    ],

    // ---------- Islamic Aqidah: questions 7 to 11 ----------
    [
      "Islamic Aqidah: questions 7 to 11",
      "What does Aqidah mean?",
      [
        "What a Muslim believes in the heart",
        "The way we wash before Salah",
        "A month of fasting",
      ],
      "Aqidah means what a Muslim believes in the heart.",
    ],
    [
      "Islamic Aqidah: questions 7 to 11",
      "Aqidah is like which part of a tree?",
      ["The roots", "The leaves", "The flowers"],
      "Aqidah is like the roots of a tree: strong roots of belief help the tree of good deeds grow.",
    ],
    [
      "Islamic Aqidah: questions 7 to 11",
      "How many articles of faith (Iman) are there?",
      ["Six", "Five", "Four"],
      "There are six: belief in Allah, His angels, His books, His messengers, the Last Day, and Qadr (Allah's decree).",
    ],
    [
      "Islamic Aqidah: questions 7 to 11",
      "Which one is an article of faith?",
      ["Belief in Allah's angels", "Fasting in Ramadan", "Giving Zakah"],
      "Belief in the angels is one of the six articles of faith. Fasting and Zakah are things we do, not articles of faith.",
    ],
    [
      "Islamic Aqidah: questions 7 to 11",
      "What does 'Malaikah' mean?",
      ["Angels", "Messengers", "Books"],
      "Malaikah means angels. Rusul means messengers and Kutub means Allah's books.",
    ],
    [
      "Islamic Aqidah: questions 7 to 11",
      "What does 'Qadr' mean?",
      ["Allah's decree", "The Last Day", "Allah's books"],
      "Qadr means Allah's decree. The Last Day is Al-Yawm al-Akhir.",
    ],
    [
      "Islamic Aqidah: questions 7 to 11",
      "What does 'Rusul' mean?",
      ["Messengers", "Angels", "The Last Day"],
      "Rusul means Allah's messengers.",
    ],
    [
      "Islamic Aqidah: questions 7 to 11",
      "What is a good way to learn an Aqidah question?",
      [
        "Underline the key word, say it in your own words, then cover it and say it",
        "Read it once and close the book",
        "Copy it without reading it",
      ],
      "Read it, underline the key word, say the answer in your own words, then cover the book and say it. Test yourself again tomorrow.",
    ],

    // ---------- Islamic etiquettes: main points ----------
    [
      "Islamic etiquettes: main points",
      "What do we say before we start eating?",
      ["Bismillah", "Alhamdulillah", "Yarhamukallah"],
      "We say Bismillah before eating and Alhamdulillah when we finish.",
    ],
    [
      "Islamic etiquettes: main points",
      "Which hand do we eat with?",
      ["The right hand", "The left hand", "Both hands together"],
      "The Prophet ﷺ taught us to eat with the right hand (Sahih al-Bukhari).",
    ],
    [
      "Islamic etiquettes: main points",
      "From which part of the dish should we eat?",
      ["The part near you", "The middle of the dish", "Other people's side"],
      "The Prophet ﷺ taught a boy to eat from the part of the dish near him (Sahih al-Bukhari).",
    ],
    [
      "Islamic etiquettes: main points",
      "Someone says As-salamu alaikum. What is the reply?",
      ["Wa alaikumus salam", "JazakAllahu khairan", "In sha Allah"],
      "The reply is Wa alaikumus salam, which means 'and upon you be peace'.",
    ],
    [
      "Islamic etiquettes: main points",
      "What does the person who sneezes say?",
      ["Alhamdulillah", "Yarhamukallah", "Bismillah"],
      "The sneezer says Alhamdulillah. The listener says Yarhamukallah.",
    ],
    [
      "Islamic etiquettes: main points",
      "What does Yarhamukallah mean?",
      [
        "May Allah have mercy on you",
        "Peace be upon you",
        "In the name of Allah",
      ],
      "Yarhamukallah means 'may Allah have mercy on you'. We say it when we hear someone say Alhamdulillah after sneezing.",
    ],
    [
      "Islamic etiquettes: main points",
      "What do we say to thank someone?",
      ["JazakAllahu khairan", "Bismillah", "Yahdikumullah"],
      "We say JazakAllahu khairan to thank someone.",
    ],
    [
      "Islamic etiquettes: main points",
      "What should you do before going into someone's room?",
      ["Knock and ask", "Run straight in", "Shout loudly"],
      "Good manners: knock and ask before going in.",
    ],

    // ---------- How to offer Salah: stages, duas and Dua of Witr ----------
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "What do we say when we raise our hands to start Salah?",
      ["Allahu Akbar", "Assalamu alaikum", "Ameen"],
      "We raise our hands and say Allahu Akbar to start the Salah.",
    ],
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "What is bowing in Salah called?",
      ["Ruku", "Sujud", "Jalsah"],
      "Bowing is ruku. Sujud is putting the forehead on the ground, and jalsah is sitting.",
    ],
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "What is standing up straight again after ruku called?",
      ["Qawmah", "Jalsah", "Sujud"],
      "After ruku we stand up straight again: this is qawmah.",
    ],
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "What is sitting between the two sujud called?",
      ["Jalsah", "Ruku", "Qawmah"],
      "Between the first and second sujud we sit up: this is jalsah.",
    ],
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "In the last sitting, what do we read first?",
      ["At-Tahiyyat", "The Thana", "Dua Qunut"],
      "In the last sitting we read At-Tahiyyat, then the Durood Ibrahim, then a short dua.",
    ],
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "How do we finish the Salah?",
      [
        "Say Assalamu alaikum wa rahmatullah to the right, then the left",
        "Say Ameen and stand up",
        "Say Bismillah and sit",
      ],
      "We turn our face to the right and then the left, saying Assalamu alaikum wa rahmatullah each time.",
    ],
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "In the Hanafi way, how many rak'ahs does Witr have?",
      ["3", "2", "4"],
      "In the Hanafi way, Witr has 3 rak'ahs, prayed after Isha.",
    ],
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "In the Hanafi way, when do we read Dua Qunut in Witr?",
      [
        "In the 3rd rak'ah, before ruku",
        "In the 1st rak'ah, before Al-Fatihah",
        "After the salam",
      ],
      "In the 3rd rak'ah, after Al-Fatihah and a surah, we raise our hands saying Allahu Akbar, read Dua Qunut, then go to ruku.",
    ],

    // ---------- Daily duas 12, 13, 15, 16, 18, 19, 20, 21 ----------
    [
      "Daily duas 12, 13, 15, 16, 18, 19, 20, 21",
      "What is the first step when you learn a new dua?",
      [
        "Read its English meaning",
        "Learn all the Arabic at once",
        "Say it to a parent",
      ],
      "Step 1 is the meaning: what does this dua ask Allah for, and when do we say it? A dua you understand is easier to remember.",
    ],
    [
      "Daily duas 12, 13, 15, 16, 18, 19, 20, 21",
      "How should you learn the Arabic of a dua?",
      [
        "In small parts of two or three words",
        "All in one go",
        "Only the last word",
      ],
      "Split the Arabic into small parts of two or three words, repeat each part, then join them together.",
    ],
    [
      "Daily duas 12, 13, 15, 16, 18, 19, 20, 21",
      "How many times should you repeat each small part?",
      ["Three times", "Only once", "Never, just look at it"],
      "Listen to each part and repeat it three times, then join the parts.",
    ],
    [
      "Daily duas 12, 13, 15, 16, 18, 19, 20, 21",
      "How many duas does the plan ask you to learn each week?",
      ["Two", "Eight", "None"],
      "Learn two duas each week: 12 and 13, then 15 and 16, then 18 and 19, then 20 and 21.",
    ],
    [
      "Daily duas 12, 13, 15, 16, 18, 19, 20, 21",
      "When should you say each dua?",
      [
        "At its real time every day, like before sleeping",
        "Only in the exam",
        "Only on Fridays",
      ],
      "Say each dua at its real time every day, like before sleeping or after eating. Using it helps you remember it.",
    ],
    [
      "Daily duas 12, 13, 15, 16, 18, 19, 20, 21",
      "How can you test yourself on a dua?",
      [
        "Cover the book and say it to a parent",
        "Read it from the book",
        "Ask a friend to say it for you",
      ],
      "Cover the book and say the dua to a parent. If you get it right, tick it in the app.",
    ],
    [
      "Daily duas 12, 13, 15, 16, 18, 19, 20, 21",
      "What helps you never forget a dua you have learnt?",
      [
        "Saying it again after a few days",
        "Never saying it again",
        "Learning it only once",
      ],
      "Say it again after a few days so you never forget it.",
    ],

    // ---------- Halal and haram lists ----------
    [
      "Halal and haram lists",
      "What does halal mean?",
      ["Allowed by Allah", "Not allowed", "Only for Eid"],
      "Halal means allowed by Allah. Haram means not allowed.",
    ],
    [
      "Halal and haram lists",
      "Are most things halal or haram?",
      [
        "Most things are halal; only a few are haram",
        "Most things are haram",
        "Everything is haram",
      ],
      "Allah has given us many good things: most things are halal, and only a few are haram.",
    ],
    [
      "Halal and haram lists",
      "Which food is halal?",
      ["Fish", "Pork", "Blood"],
      "Fish is halal. Pork and blood are haram (Surah Al-Ma'idah 5:3).",
    ],
    [
      "Halal and haram lists",
      "Which one is haram?",
      ["Alcohol", "Rice and dal", "Milk and eggs"],
      "Alcohol is haram (Surah Al-Ma'idah 5:90). Rice, dal, milk and eggs are halal.",
    ],
    [
      "Halal and haram lists",
      "Which action is haram?",
      ["Backbiting", "Helping others", "Honest work"],
      "Backbiting is haram. Helping others and honest work are good.",
    ],
    [
      "Halal and haram lists",
      "What does backbiting mean?",
      [
        "Saying bad things about someone behind their back",
        "Carrying a heavy bag on your back",
        "Looking back at someone",
      ],
      "Backbiting means saying bad things about someone behind their back. It is haram.",
    ],
    [
      "Halal and haram lists",
      "You are not sure if a sweet is halal. What should you do?",
      ["Leave it, or ask a grown-up", "Eat it quickly", "Guess and eat it"],
      "If you are not sure whether something is halal, leave it or ask a grown-up. Check the label for a halal sign.",
    ],
    [
      "Halal and haram lists",
      "Which surah tells us about haram foods like pork and blood?",
      ["Surah Al-Ma'idah", "Surah Al-Fatihah", "Surah Al-Ikhlas"],
      "Surah Al-Ma'idah (5:3 and 5:90) tells us about haram foods and drinks.",
    ],

    // ---------- Forty Hadith: hadith 7 and 11 ----------
    [
      "Forty Hadith: hadith 7 and 11",
      "Why should you check which forty-hadith book you have?",
      [
        "Different collections number the hadith differently",
        "All books are exactly the same",
        "The numbers do not matter at all",
      ],
      "There are different collections of forty hadith, and they are numbered differently. Use your own book's hadith 7 and 11.",
    ],
    [
      "Forty Hadith: hadith 7 and 11",
      "In Imam Nawawi's Forty Hadith, hadith 7 says 'The religion is...'",
      ["sincere advice (naseehah)", "only prayer", "only fasting"],
      "Nawawi's hadith 7 says 'The religion is sincere advice': to Allah, His Book, His Messenger, the leaders of the Muslims and all Muslims (Sahih Muslim).",
    ],
    [
      "Forty Hadith: hadith 7 and 11",
      "Who narrated Imam Nawawi's hadith 7?",
      ["Tamim ad-Dari (RA)", "al-Hasan ibn Ali (RA)", "Umar (RA)"],
      "Nawawi's hadith 7, about sincere advice, was narrated by Tamim ad-Dari (RA).",
    ],
    [
      "Forty Hadith: hadith 7 and 11",
      "What does Imam Nawawi's hadith 11 teach?",
      [
        "Leave what makes you doubt for what does not make you doubt",
        "Do whatever you are not sure about",
        "Never ask any questions",
      ],
      "Nawawi's hadith 11 says: leave what makes you doubt for what does not make you doubt.",
    ],
    [
      "Forty Hadith: hadith 7 and 11",
      "Who narrated Imam Nawawi's hadith 11?",
      [
        "al-Hasan ibn Ali (RA), the Prophet's ﷺ grandson",
        "Tamim ad-Dari (RA)",
        "Fatima (RA)",
      ],
      "Nawawi's hadith 11 was narrated by al-Hasan ibn Ali (RA), the Prophet's ﷺ grandson.",
    ],
    [
      "Forty Hadith: hadith 7 and 11",
      "You are not sure if a sweet has gelatin in it. What does Nawawi's hadith 11 teach you to do?",
      ["Leave it", "Eat it anyway", "Hide it in your bag"],
      "Hadith 11 teaches: leave what makes you doubt. If you are not sure, leave it.",
    ],
    [
      "Forty Hadith: hadith 7 and 11",
      "When you learn a hadith, what should you know?",
      [
        "Who narrated it and what it means",
        "Only the page number",
        "Only the first word",
      ],
      "Know who narrated it, its meaning in your own words, the Arabic in small parts, which book it is from, and one thing you will do because of it.",
    ],

    // ---------- Sirah: questions 26 to 45 and 63 to 66 ----------
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "In which city was the Prophet ﷺ born?",
      ["Makkah", "Madinah", "Jerusalem"],
      "The Prophet ﷺ was born in Makkah, in about 570 CE.",
    ],
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "How old was the Prophet ﷺ when the first revelation came?",
      ["40", "63", "10"],
      "The first revelation came when he ﷺ was 40, in the Cave of Hira.",
    ],
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "Where did the first revelation come?",
      ["The Cave of Hira", "Masjid an-Nabawi", "Jerusalem"],
      "The first revelation came in the Cave of Hira, near Makkah.",
    ],
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "The Hijrah was a journey from Makkah to which city?",
      ["Madinah", "Jerusalem", "Cairo"],
      "In the Hijrah (622 CE), the Prophet ﷺ moved from Makkah to Madinah.",
    ],
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "In which year was the Hijrah?",
      ["622 CE", "570 CE", "700 CE"],
      "The Hijrah to Madinah was in 622 CE. 570 CE is about when the Prophet ﷺ was born.",
    ],
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "How old was the Prophet ﷺ when he passed away?",
      ["63", "40", "70"],
      "He ﷺ passed away in Madinah in 11 AH, aged 63.",
    ],
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "In which city is Masjid an-Nabawi?",
      ["Madinah", "Makkah", "Jerusalem"],
      "Masjid an-Nabawi, the Prophet's ﷺ Masjid, is in Madinah. The Kaaba is in Makkah.",
    ],
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "How many Sirah questions does the plan say to learn each day?",
      ["4", "All 24 in one night", "1 a month"],
      "Questions 26 to 45 and 63 to 66 make 24. Learn 4 a day: in 6 days you finish, and on day 7 you test yourself on all 24.",
    ],

    // ---------- Cleanliness in Islam: hadith 1 and 2 ----------
    [
      "Cleanliness in Islam: hadith 1 and 2",
      "What should you write on a hadith card?",
      [
        "Who narrated it, its meaning, which book, and what you will do",
        "Only a picture",
        "Only the page number",
      ],
      "A hadith card has: who narrated it, its meaning in your own words, which book it is from, and one thing you will do because of it.",
    ],
    [
      "Cleanliness in Islam: hadith 1 and 2",
      "How many hadith cards should you make for this chapter?",
      ["Two: one for each hadith", "One card for both", "Ten cards"],
      "Make one card for hadith 1 and one card for hadith 2.",
    ],
    [
      "Cleanliness in Islam: hadith 1 and 2",
      "What should you learn first, so the Arabic words make sense?",
      ["The meaning", "The last word", "The page number"],
      "Learn the meaning first, so the Arabic words make sense.",
    ],
    [
      "Cleanliness in Islam: hadith 1 and 2",
      "How should you learn the Arabic of a hadith?",
      [
        "Split it into small parts and say each part three times",
        "Read the whole thing once only",
        "Write it without reading it",
      ],
      "Split the Arabic into small parts, say each part three times, then join them.",
    ],
    [
      "Cleanliness in Islam: hadith 1 and 2",
      "How often should you say both hadith?",
      ["Once every day for a week", "Only once ever", "Only in the exam"],
      "Say both hadith once every day for a week, and tick each day you do it.",
    ],
    [
      "Cleanliness in Islam: hadith 1 and 2",
      "Which clean action could you do each day this week?",
      [
        "Washing your hands well",
        "Leaving rubbish on the floor",
        "Skipping brushing your teeth",
      ],
      "Do one clean action each day, like washing your hands well or tidying your room.",
    ],
  ]);

  addW("bn", [
    [
      "গদ্য ১৬: সোনার থালা",
      "‘সোনার থালা’ গল্পের শিক্ষা দুই-তিন বাক্যে লেখো।",
      "লোভী ফেরিওয়ালা মিথ্যা বলে সোনার থালাটি সস্তায় নিতে চেয়েছিল, কিন্তু শেষে কিছুই পেল না। সৎ ফেরিওয়ালা সত্যি দাম বলে থালাটি কিনল। তাই গল্পের শিক্ষা: লোভে ক্ষতি, সততায় পুরস্কার।",
    ],
    [
      "গদ্য ১৬: সোনার থালা",
      "সৎ ফেরিওয়ালা আর লোভী ফেরিওয়ালার মধ্যে পার্থক্য লেখো।",
      "লোভী ফেরিওয়ালা থালায় আঁচড় দিয়ে বুঝেছিল এটা সোনার, তবু মিথ্যা বলল যে এর কোনো দাম নেই। সৎ ফেরিওয়ালা সত্যি কথা বলল যে এটা দামি সোনার থালা, আর নিজের প্রায় সব জিনিস ও টাকা দিয়ে থালাটি কিনল।",
    ],
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "বেগম রোকেয়াকে কেন ‘নারী জাগরণের অগ্রদূত’ বলা হয়? দুই-তিন বাক্যে লেখো।",
      "সেকালে মেয়েদের পড়াশোনা করতে দেওয়া হতো না। বেগম রোকেয়া রাতে বড় ভাইয়ের কাছে লুকিয়ে পড়তে শেখেন, পরে মেয়েদের জন্য স্কুল খোলেন আর অনেক বই লেখেন। মেয়েদের শিক্ষার জন্য সারা জীবন কাজ করায় তাঁকে নারী জাগরণের অগ্রদূত বলা হয়।",
    ],
    [
      "গদ্য ১৮: মহিয়সী নারী",
      "বেগম রোকেয়ার লেখা দুটি বইয়ের নাম লেখো।",
      "সুলতানার স্বপ্ন, মতিচূর। (আরও আছে: পদ্মরাগ, অবরোধবাসিনী।)",
    ],
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "খলিফা উমর (রা.)-এর দুটি গুণ উদাহরণসহ লেখো।",
      "দয়া: ক্ষুধার্ত শিশুদের জন্য তিনি নিজের পিঠে আটার বস্তা বয়ে নিয়ে গিয়েছিলেন। সরল জীবন: তাঁর কোনো রাজপ্রাসাদ ছিল না, তিনি সাধারণ মানুষের মতো খেজুর গাছের ছায়ায় বিশ্রাম নিতেন।",
    ],
    [
      "গদ্য ২২: খলিফা উমর (রা.)",
      "জেরুজালেম যাওয়ার পথের ঘটনাটি দুই-তিন বাক্যে লেখো।",
      "জেরুজালেম যাওয়ার পথে খলিফা উমর (রা.) আর তাঁর ভৃত্যের একটি মাত্র উট ছিল। তাঁরা পালা করে উটে চড়তেন। শহরে পৌঁছানোর সময় ভৃত্যের পালা ছিল, তাই লোকেরা প্রথমে ভৃত্যকেই খলিফা ভেবেছিল।",
    ],
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "‘বৃষ্টির ছড়া’ কবিতার মূলভাব নিজের ভাষায় লেখো।",
      "বর্ষা এলে গ্রামবাংলার প্রকৃতি বদলে যায়। মেঘ, বৃষ্টি, কাশবন, কেয়া ফুল, বকের সারি আর নদীর খেয়া মিলে সুন্দর ছবি তৈরি হয়, আর মানুষের মনও উতলা হয়ে ওঠে।",
    ],
    [
      "পদ্য ৯: বৃষ্টির ছড়া",
      "অর্থ লেখো: দেয়া, খেয়া, গাঁ, আঁধার।",
      "দেয়া = মেঘ, খেয়া = নদী পারের নৌকা, গাঁ = গ্রাম, আঁধার = অন্ধকার।",
    ],
    [
      "পদ্য ১৫: প্রিয় স্বাধীনতা",
      "‘প্রিয় স্বাধীনতা’ কবিতার মূলভাব দুই-তিন বাক্যে লেখো।",
      "কবি নৌকায় মেঘনা নদী পার হয়ে নিজের গ্রাম পাড়াতলীতে ফিরে যেতে চান। সেখানে পুকুরপাড়, বাঁশবন, জোনাকি আর পাখির ডাক তাঁকে ছোটবেলার কথা মনে করিয়ে দেয়। স্বাধীন দেশে নিজের গ্রামে মুক্তভাবে ঘুরে বেড়ানোর আনন্দই কবির কাছে প্রিয় স্বাধীনতা।",
    ],
    [
      "পদ্য ১৫: প্রিয় স্বাধীনতা",
      "কবি শামসুর রাহমানের পরিচয় দুই বাক্যে লেখো।",
      "শামসুর রাহমান ১৯২৯ সালে ঢাকায় জন্মান। তাঁর পৈতৃক গ্রাম নরসিংদীর পাড়াতলী, আর তিনি স্বাধীনতা নিয়ে অনেক বিখ্যাত কবিতা লিখেছেন।",
    ],
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "‘পাতা’ শব্দটি তিনটি আলাদা অর্থে তিনটি বাক্যে লেখো।",
      "আমগাছের পাতা সবুজ। (গাছের পাতা) বইয়ের পাতা উল্টাও। (পৃষ্ঠা) মা মাদুর পাতলেন। (বিছানো)",
    ],
    [
      "ব্যাকরণ ২৩: একই শব্দের ভিন্নার্থক প্রয়োগ",
      "‘মাথা’ শব্দটি তিনটি আলাদা অর্থে তিনটি বাক্যে লেখো।",
      "মাথায় টুপি পরো। (শরীরের মাথা) গাছের মাথায় পাখি বসেছে। (চূড়া) তিনি গ্রামের মাথা। (প্রধান)",
    ],
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "‘ছাত্র জীবনের কর্তব্য’ রচনার জন্য একটি ভূমিকা লেখো (দুই-তিন বাক্য)।",
      "ছাত্রজীবন হলো বীজ বোনার সময়। বীজের যত্ন নিলে যেমন একদিন বড় গাছ হয়, তেমনি এখন ভালো অভ্যাস গড়লে ভবিষ্যৎ জীবন সুন্দর হয়। তাই ছাত্রজীবনের কর্তব্যগুলো জানা ও মেনে চলা খুব জরুরি।",
    ],
    [
      "রচনা: ছাত্র জীবনের কর্তব্য",
      "সময়ানুবর্তিতা বোঝাতে একজন ভালো ছাত্রের দিনের রুটিন লেখো।",
      "ভোরে ঘুম থেকে ওঠা, সকালে স্কুলে যাওয়া, বিকেলে খেলা, সন্ধ্যায় পড়া আর রাতে তাড়াতাড়ি ঘুমানো। এভাবে নিয়ম মেনে চলাই সময়ানুবর্তিতা।",
    ],
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "বৈসাবি উৎসব সম্পর্কে দুই-তিন বাক্য লেখো।",
      "বৈসাবি পাহাড়ের বর্ষবরণ উৎসব। ত্রিপুরাদের বৈসু, মারমাদের সাংগ্রাই আর চাকমাদের বিজু — তিনটির প্রথম অংশ মিলে ‘বৈসাবি’ নাম হয়েছে। চৈত্রের শেষ আর বৈশাখের শুরুতে এ উৎসব হয়।",
    ],
    [
      "Worksheet ৮: বাংলাদেশের ক্ষুদ্র নৃ-গোষ্ঠী",
      "তিনটি ক্ষুদ্র নৃ-গোষ্ঠীর নাম লেখো, আর তারা কোথায় থাকে।",
      "চাকমা থাকে পার্বত্য চট্টগ্রামে, গারো থাকে ময়মনসিংহ অঞ্চলে, সাঁওতাল থাকে উত্তরবঙ্গে।",
    ],
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "এশিয়ার ভৌগোলিক বৈচিত্র্য নিয়ে তিনটি বাক্য লেখো।",
      "এশিয়া আয়তনে পৃথিবীর সবচেয়ে বড় মহাদেশ। এখানে আছে সবচেয়ে উঁচু পর্বতশৃঙ্গ এভারেস্ট, গোবি মরুভূমি আর দীর্ঘ নদী ইয়াংসি। সাইবেরিয়ায় খুব ঠান্ডা, আরবের মরুভূমিতে খুব গরম, আর বাংলাদেশে বর্ষা ও সবুজ।",
    ],
    [
      "Worksheet ৯: এশিয়ার ভৌগোলিক ও সাংস্কৃতিক বৈচিত্র্য",
      "এশিয়ার সাংস্কৃতিক বৈচিত্র্যের দুটি উদাহরণ দাও।",
      "এশিয়ার মানুষ নানা ভাষায় কথা বলে, যেমন বাংলা, আরবি, চীনা, জাপানি। তারা নানা পোশাক পরে, যেমন শাড়ি, পাঞ্জাবি, কিমোনো; আর ঈদ, পহেলা বৈশাখ, চীনা নববর্ষের মতো নানা উৎসব পালন করে।",
    ],
  ]);

  addW("is", [
    [
      "18 Cleanliness",
      "Write 3 ways you can keep clean, as Islam teaches.",
      "I brush my teeth or use a miswak, and wash my hands before and after eating. I bathe, keep my hair clean and cut my nails. I keep my room tidy and put rubbish in the bin.",
    ],
    [
      "18 Cleanliness",
      "What did the Prophet ﷺ say about cleanliness? Say which book it is from.",
      "The Prophet ﷺ said that cleanliness is half of faith. It is in Sahih Muslim.",
    ],
    [
      "22 The Sunan acts of Salah",
      "What is a Sunnah act of Salah? Write 2 sentences.",
      "Sunnah acts are things the Prophet ﷺ did in his prayer. They make our Salah more complete and bring extra reward, so we try never to leave them.",
    ],
    [
      "22 The Sunan acts of Salah",
      "In the Hanafi school, write 4 Sunnah acts of Salah.",
      "Raising the hands for the first takbir, reading the Thana, saying Ameen quietly after Al-Fatihah, saying Subhana Rabbiyal Azim in ruku, saying Subhana Rabbiyal A'la in sujud, and reading the Durood at the end. (Check the list in your book.)",
    ],
    [
      "Islamic Aqidah: questions 7 to 11",
      "Write the six articles of faith (Iman).",
      "Belief in Allah, His angels, His books, His messengers, the Last Day, and Qadr (Allah's decree).",
    ],
    [
      "Islamic Aqidah: questions 7 to 11",
      "What is Aqidah? Write 2 sentences.",
      "Aqidah means what a Muslim believes in the heart. It is like the roots of a tree: strong roots of belief help the tree of good deeds grow.",
    ],
    [
      "Islamic etiquettes: main points",
      "Write 3 Islamic manners of eating.",
      "Say Bismillah before eating. Eat with the right hand and from the part of the dish near you. Say Alhamdulillah when you finish.",
    ],
    [
      "Islamic etiquettes: main points",
      "What do we say when someone sneezes? Write all three parts.",
      "The sneezer says Alhamdulillah. The listener says Yarhamukallah (may Allah have mercy on you). The sneezer replies Yahdikumullah wa yuslihu balakum (may Allah guide you and set your affairs right).",
    ],
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "Write the stages of one rak'ah in order.",
      "Standing (qiyam) and reciting, ruku (bowing), qawmah (standing up straight), first sujud, jalsah (sitting), second sujud.",
    ],
    [
      "How to offer Salah: stages, duas and Dua of Witr",
      "How is Witr prayed in the Hanafi way? Write 2 or 3 sentences.",
      "In the Hanafi way, Witr has 3 rak'ahs and is prayed after Isha. In the 3rd rak'ah, after Al-Fatihah and a surah, we raise our hands saying Allahu Akbar and read Dua Qunut. Then we go to ruku and finish the prayer.",
    ],
    [
      "Daily duas 12, 13, 15, 16, 18, 19, 20, 21",
      "Write 4 steps to learn a new dua.",
      "1. Read the English meaning. 2. Split the Arabic into small parts and repeat each part three times. 3. Join the parts and say the dua at its real time every day. 4. Cover the book and say it to a parent, then tick it.",
    ],
    [
      "Halal and haram lists",
      "Write 3 halal foods and 3 haram things.",
      "Halal: fish, rice and dal, milk and eggs. Haram: pork, alcohol, blood.",
    ],
    [
      "Halal and haram lists",
      "Write 2 actions that are good and 2 actions that are haram.",
      "Good: telling the truth, helping others. Haram: lying, stealing (also cheating and backbiting).",
    ],
    [
      "Forty Hadith: hadith 7 and 11",
      "In Imam Nawawi's Forty Hadith, what does hadith 7 say, and who narrated it?",
      "Hadith 7 says the religion is sincere advice (naseehah): to Allah, His Book, His Messenger, the leaders of the Muslims and all Muslims. It was narrated by Tamim ad-Dari (RA) and is in Sahih Muslim. (If your book uses a different collection, write your book's hadith 7.)",
    ],
    [
      "Forty Hadith: hadith 7 and 11",
      "In Imam Nawawi's Forty Hadith, what does hadith 11 teach? Write one way you can follow it.",
      "Hadith 11 teaches: leave what makes you doubt for what does not make you doubt. It was narrated by al-Hasan ibn Ali (RA). For example, if I am not sure a sweet is halal, I leave it.",
    ],
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "Write 4 important events in the life of the Prophet ﷺ, with the year or his age.",
      "He ﷺ was born in Makkah in about 570 CE. The first revelation came at age 40 in the Cave of Hira. The Hijrah to Madinah was in 622 CE. He ﷺ passed away in Madinah in 11 AH, aged 63.",
    ],
    [
      "Sirah: questions 26 to 45 and 63 to 66",
      "Write 2 things about Makkah and 2 things about Madinah from the Sirah.",
      "Makkah: the Prophet ﷺ was born there, and the Kaaba and the Cave of Hira are there. Madinah: the Prophet ﷺ moved there in the Hijrah, and Masjid an-Nabawi is there.",
    ],
    [
      "Cleanliness in Islam: hadith 1 and 2",
      "Write the 4 things a hadith card should have.",
      "1. Who narrated it. 2. Its meaning in my own words. 3. Which book it is from. 4. One thing I will do because of it.",
    ],
    [
      "Cleanliness in Islam: hadith 1 and 2",
      "Write one clean action you will do every day this week, and why.",
      "I will wash my hands well before eating every day, because Islam teaches us to keep clean. The Prophet ﷺ said that cleanliness is half of faith.",
    ],
  ]);
})();
