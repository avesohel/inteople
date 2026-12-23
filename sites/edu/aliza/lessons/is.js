// Picture lessons: Islamic Studies and Islamic practical guide.
// No people's faces are drawn: only objects, places, maps, hands and plain stick figures.
(function () {
  var FF = ' font-family="Baloo Da 2, sans-serif"';
  function E(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
  function S(b, bg) {
    return (
      '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="200" fill="' +
      (bg || "#fffaf0") +
      '"/>' +
      b +
      "</svg>"
    );
  }
  // text; "|" makes a new line
  function T(x, y, s, z, c, a, b) {
    z = z || 13;
    var L = String(s).split("|"),
      o =
        '<text x="' +
        x +
        '" y="' +
        y +
        '" font-size="' +
        z +
        '" fill="' +
        (c || "#333") +
        '" text-anchor="' +
        (a || "middle") +
        '"' +
        (b ? ' font-weight="bold"' : "") +
        FF +
        ">";
    if (L.length == 1) return o + E(L[0]) + "</text>";
    for (var i = 0; i < L.length; i++)
      o +=
        '<tspan x="' +
        x +
        '"' +
        (i ? ' dy="1.15em"' : "") +
        ">" +
        E(L[i]) +
        "</tspan>";
    return o + "</text>";
  }
  function H(s, c) {
    return (
      '<rect width="320" height="32" fill="' +
      (c || "#1f8a70") +
      '"/>' +
      T(160, 22, s, 16, "#fff", "middle", 1)
    );
  }
  function R(x, y, w, h, f, rx, st) {
    return (
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" rx="' +
      (rx == null ? 8 : rx) +
      '" fill="' +
      f +
      '"' +
      (st ? ' stroke="' + st + '" stroke-width="2"' : "") +
      "/>"
    );
  }
  function B(x, y, w, h, f, s, z, c, st, b) {
    z = z || 12;
    var n = String(s).split("|").length;
    return (
      R(x, y, w, h, f, 8, st) +
      T(
        x + w / 2,
        Math.round(y + h / 2 - (n - 1) * z * 0.575 + z * 0.36),
        s,
        z,
        c,
        "middle",
        b
      )
    );
  }
  function C(x, y, r, f, st) {
    return (
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="' +
      r +
      '" fill="' +
      f +
      '"' +
      (st ? ' stroke="' + st + '" stroke-width="2"' : "") +
      "/>"
    );
  }
  function N(x, y, n, f) {
    return (
      C(x, y, 10, f || "#e67e22") + T(x, y + 4, n, 12, "#fff", "middle", 1)
    );
  }
  function P(d, c, w, f) {
    return (
      '<path d="' +
      d +
      '" stroke="' +
      (c || "#555") +
      '" stroke-width="' +
      (w || 3) +
      '" fill="' +
      (f || "none") +
      '" stroke-linecap="round" stroke-linejoin="round"/>'
    );
  }
  function A(x1, y1, x2, y2, c) {
    c = c || "#888";
    var a = Math.atan2(y2 - y1, x2 - x1),
      k = 7,
      p = function (t) {
        return (
          (x2 - k * Math.cos(a + t)).toFixed(1) +
          "," +
          (y2 - k * Math.sin(a + t)).toFixed(1)
        );
      };
    return (
      P("M" + x1 + " " + y1 + "L" + x2 + " " + y2, c, 3) +
      '<polygon points="' +
      x2 +
      "," +
      y2 +
      " " +
      p(0.5) +
      " " +
      p(-0.5) +
      '" fill="' +
      c +
      '"/>'
    );
  }
  function TK(x, y) {
    return P("M" + (x - 6) + " " + y + "l4 5l9-11", "#2e9e5b", 4);
  }
  function XX(x, y) {
    return P(
      "M" +
        (x - 6) +
        " " +
        (y - 6) +
        "l12 12M" +
        (x + 6) +
        " " +
        (y - 6) +
        "l-12 12",
      "#e74c3c",
      4
    );
  }
  function DR(x, y, c) {
    return (
      '<path d="M' +
      x +
      " " +
      (y - 8) +
      "Q" +
      (x + 7) +
      " " +
      (y + 1) +
      " " +
      x +
      " " +
      (y + 5) +
      "Q" +
      (x - 7) +
      " " +
      (y + 1) +
      " " +
      x +
      " " +
      (y - 8) +
      'Z" fill="' +
      (c || "#4aa3df") +
      '"/>'
    );
  }
  function MO(x, y, r, c, bg) {
    return (
      C(x, y, r, c || "#f7c948") +
      C(x + r * 0.45, y - r * 0.2, r * 0.85, bg || "#fffaf0")
    );
  }
  function KA(x, y, s) {
    s = s || 1;
    return (
      R(x, y, 34 * s, 34 * s, "#222", 2) +
      R(x, y + 8 * s, 34 * s, 5 * s, "#d4a017", 0)
    );
  }
  function COIN(x, y, r) {
    return C(x, y, r || 8, "#f5c542", "#c99a1a");
  }
  // stick figures, plain round head with no face
  function FG(t, x, g, c) {
    c = c || "#2c6e8f";
    var d, h;
    if (t == "takbir") {
      d =
        "M" +
        x +
        " " +
        (g - 52) +
        "L" +
        x +
        " " +
        (g - 26) +
        "L" +
        (x - 6) +
        " " +
        g +
        "M" +
        x +
        " " +
        (g - 26) +
        "L" +
        (x + 6) +
        " " +
        g +
        "M" +
        x +
        " " +
        (g - 50) +
        "L" +
        (x - 10) +
        " " +
        (g - 64) +
        "M" +
        x +
        " " +
        (g - 50) +
        "L" +
        (x + 10) +
        " " +
        (g - 64);
      h = [x, g - 64];
    } else if (t == "stand") {
      d =
        "M" +
        x +
        " " +
        (g - 52) +
        "L" +
        x +
        " " +
        (g - 26) +
        "L" +
        (x - 6) +
        " " +
        g +
        "M" +
        x +
        " " +
        (g - 26) +
        "L" +
        (x + 6) +
        " " +
        g +
        "M" +
        x +
        " " +
        (g - 50) +
        "L" +
        (x - 8) +
        " " +
        (g - 40) +
        "L" +
        (x + 6) +
        " " +
        (g - 36);
      h = [x, g - 64];
    } else if (t == "up") {
      d =
        "M" +
        x +
        " " +
        (g - 52) +
        "L" +
        x +
        " " +
        (g - 26) +
        "L" +
        (x - 6) +
        " " +
        g +
        "M" +
        x +
        " " +
        (g - 26) +
        "L" +
        (x + 6) +
        " " +
        g +
        "M" +
        x +
        " " +
        (g - 50) +
        "L" +
        (x - 7) +
        " " +
        (g - 28) +
        "M" +
        x +
        " " +
        (g - 50) +
        "L" +
        (x + 7) +
        " " +
        (g - 28);
      h = [x, g - 64];
    } else if (t == "ruku") {
      d =
        "M" +
        x +
        " " +
        g +
        "L" +
        x +
        " " +
        (g - 30) +
        "L" +
        (x + 28) +
        " " +
        (g - 30) +
        "M" +
        (x + 24) +
        " " +
        (g - 30) +
        "L" +
        (x + 3) +
        " " +
        (g - 15);
      h = [x + 38, g - 30];
    } else if (t == "sujud") {
      d =
        "M" +
        (x - 16) +
        " " +
        g +
        "L" +
        x +
        " " +
        g +
        "L" +
        (x - 3) +
        " " +
        (g - 22) +
        "L" +
        (x + 20) +
        " " +
        (g - 9) +
        "L" +
        (x + 25) +
        " " +
        g;
      h = [x + 29, g - 6];
    } else {
      d =
        "M" +
        (x - 9) +
        " " +
        g +
        "L" +
        (x + 14) +
        " " +
        g +
        "L" +
        (x - 4) +
        " " +
        (g - 8) +
        "L" +
        (x - 4) +
        " " +
        (g - 40) +
        "M" +
        (x - 4) +
        " " +
        (g - 36) +
        "L" +
        (x + 12) +
        " " +
        (g - 8);
      h = [x - 4, g - 50];
    }
    return P(d, c, 4) + C(h[0], h[1], t == "sujud" ? 7 : 8, c);
  }
  // front body outline for wudu; hl = list of parts to colour
  function BODY(x, y, hl) {
    var on = function (p) {
        return hl.indexOf(p) > -1 ? "#4aa3df" : "#e3e9ee";
      },
      st = "#8a9aa8";
    return (
      C(x - 15, y + 16, 4, on("ears"), st) +
      C(x + 15, y + 16, 4, on("ears"), st) +
      C(x, y + 16, 13, on("head"), st) +
      R(x - 17, y + 34, 34, 58, "#e3e9ee", 10, st) +
      R(x - 30, y + 36, 10, 50, on("arms"), 5, st) +
      R(x + 20, y + 36, 10, 50, on("arms"), 5, st) +
      C(x - 25, y + 91, 6, on("hands"), st) +
      C(x + 25, y + 91, 6, on("hands"), st) +
      R(x - 15, y + 94, 13, 52, "#e3e9ee", 5, st) +
      R(x + 2, y + 94, 13, 52, "#e3e9ee", 5, st) +
      '<ellipse cx="' +
      (x - 10) +
      '" cy="' +
      (y + 150) +
      '" rx="10" ry="5" fill="' +
      on("feet") +
      '" stroke="' +
      st +
      '" stroke-width="2"/>' +
      '<ellipse cx="' +
      (x + 10) +
      '" cy="' +
      (y + 150) +
      '" rx="10" ry="5" fill="' +
      on("feet") +
      '" stroke="' +
      st +
      '" stroke-width="2"/>'
    );
  }
  function HAND(x, y, c) {
    c = c || "#f2c9a0";
    var o = R(x, y + 12, 22, 22, c, 6, "#c79b72");
    for (var i = 0; i < 4; i++)
      o += R(x + 1 + i * 5.3, y + (i % 3), 5, 16, c, 2.5, "#c79b72");
    return o + R(x - 7, y + 16, 12, 6, c, 3, "#c79b72");
  }
  function ST(svg, say) {
    return { svg: svg, say: say };
  }
  var G = "#1f8a70",
    BL = "#3a7bd5",
    OR = "#e67e22",
    RD = "#e74c3c",
    PU = "#8e44ad",
    PK = "#d35d8e";

  // ---------- Islamic Studies ----------
  var L = {};

  L["8 Zakah, the purifying dues"] = {
    steps: [
      ST(
        S(
          H("Zakah: a pillar of Islam", G) +
            '<polygon points="36,74 160,40 284,74" fill="#f39c12"/>' +
            T(160, 66, "ISLAM", 15, "#fff", "middle", 1) +
            (function () {
              var o = "",
                n = ["Shahadah", "Salah", "Zakah", "Sawm", "Hajj"];
              for (var i = 0; i < 5; i++) {
                var cx = 64 + i * 48;
                o +=
                  R(cx - 12, 76, 24, 80, i == 2 ? "#2e9e5b" : "#cdbb9c", 3) +
                  T(
                    cx,
                    178,
                    n[i],
                    12,
                    i == 2 ? "#2e9e5b" : "#555",
                    "middle",
                    i == 2
                  );
              }
              return o;
            })() +
            R(36, 156, 248, 8, "#a08660", 2)
        ),
        "Zakah is one of the five pillars of Islam. Like posts holding up a roof, the five pillars hold up a Muslim's life: Shahadah, Salah, Zakah, Sawm (fasting) and Hajj."
      ),
      ST(
        S(
          H("Who pays Zakah?", G) +
            B(30, 44, 186, 36, "#e8f6ef", "A Muslim", 13) +
            TK(16, 62) +
            B(
              30,
              88,
              186,
              42,
              "#e8f6ef",
              "whose savings are more|than the nisab (a set amount)",
              12
            ) +
            TK(16, 109) +
            B(
              30,
              138,
              186,
              42,
              "#e8f6ef",
              "and have stayed with them|for one whole Islamic year",
              12
            ) +
            TK(16, 159) +
            COIN(250, 150, 14) +
            COIN(272, 150, 14) +
            COIN(261, 134, 14) +
            COIN(239, 134, 14) +
            COIN(283, 134, 14) +
            COIN(250, 118, 14) +
            COIN(272, 118, 14) +
            COIN(261, 102, 14) +
            T(261, 80, "savings", 13, "#8a6d1a")
        ),
        "A Muslim pays Zakah when their savings are more than a set amount called the nisab, and they have kept them for one whole Islamic year. Your teacher can tell you how the nisab is worked out."
      ),
      ST(
        S(
          H("2.5% = 1 out of every 40", G) +
            (function () {
              var o = "";
              for (var r = 0; r < 5; r++)
                for (var c = 0; c < 8; c++)
                  o += C(
                    26 + c * 19,
                    56 + r * 19,
                    8,
                    r == 0 && c == 0 ? "#2e9e5b" : "#f5c542"
                  );
              return o;
            })() +
            T(90, 166, "40 coins: give 1", 14, "#2e9e5b", "middle", 1) +
            B(186, 50, 122, 44, "#fff1d6", "4,000 taka|gives 100 taka", 13) +
            B(
              186,
              104,
              122,
              44,
              "#fff1d6",
              "40,000 taka|gives 1,000 taka",
              13
            ) +
            T(247, 176, "divide by 40", 13, "#8a6d1a", "middle", 1)
        ),
        "Zakah is 2.5 percent. That means 1 part out of every 40 parts. If someone's zakah savings were 4,000 taka, they would give 100 taka. A quick way: divide by 40."
      ),
      ST(
        S(
          H("8 groups who can receive Zakah", G) +
            (function () {
              var n = [
                  "1 The|poor",
                  "2 The|needy",
                  "3 Zakah|workers",
                  "4 Bringing|hearts close",
                  "5 Freeing|captives",
                  "6 People|in debt",
                  "7 In Allah's|cause",
                  "8 Stranded|travellers",
                ],
                f = [
                  "#fde8e8",
                  "#fde8e8",
                  "#eaf2fd",
                  "#f3e8fb",
                  "#fff1d6",
                  "#e8f6ef",
                  "#eaf2fd",
                  "#fff1d6",
                ],
                o = "";
              for (var i = 0; i < 8; i++) {
                var x = 8 + (i % 4) * 77,
                  y = 40 + Math.floor(i / 4) * 68;
                o += B(x, y, 72, 60, f[i], n[i], 12);
              }
              return o;
            })() +
            T(160, 192, "Surah At-Tawbah 9:60", 12, "#555", "middle", 1)
        ),
        "The Quran (Surah At-Tawbah, 9:60) names eight groups who can receive Zakah. The poor and the needy come first in the list."
      ),
      ST(
        S(
          H("Zakah = to purify and to grow", G) +
            COIN(50, 100, 22) +
            P("M38 88l6 6M58 108l6 6M60 86l-4 6", "#7a5c12", 3) +
            T(50, 146, "greed", 13, "#7a5c12") +
            A(84, 100, 124, 100, G) +
            COIN(160, 100, 22) +
            P("M146 72l-6-8M160 68v-10M174 72l6-8", "#f39c12", 3) +
            T(160, 146, "pure", 13, "#2e9e5b", "middle", 1) +
            A(196, 100, 236, 100, G) +
            P("M270 160V110", "#2e9e5b", 4) +
            '<ellipse cx="258" cy="112" rx="12" ry="7" fill="#2e9e5b"/><ellipse cx="282" cy="104" rx="12" ry="7" fill="#2e9e5b"/>' +
            R(252, 160, 36, 18, "#a0522d", 3) +
            T(270, 192, "grows", 13, "#2e9e5b", "middle", 1)
        ),
        "The word Zakah means to purify and to grow. Giving it cleans our heart from greed, keeps our wealth pure, and helps the whole community grow stronger."
      ),
    ],
    g: [
      "match",
      "Match the Zakah words.",
      [
        ["Nisab", "the set minimum amount"],
        ["2.5 percent", "1 part out of 40"],
        ["One year", "how long savings are kept"],
        ["At-Tawbah 9:60", "the verse naming 8 groups"],
      ],
    ],
    src: [
      [
        "Surah At-Tawbah 9:60 (who receives Zakah)",
        "https://quran.com/9/60",
        "Quran.com",
      ],
    ],
  };

  L["10 Fasting"] = {
    steps: [
      ST(
        S(
          H("One day of fasting", BL) +
            P("M30 150Q160 10 290 150", "#f39c12", 3) +
            R(0, 150, 320, 50, "#e8f6ef", 0) +
            C(160, 62, 16, "#f7c948") +
            MO(36, 120, 12, "#5a6fb0", "#fffaf0") +
            B(6, 158, 92, 36, "#eaf2fd", "Suhoor|before dawn", 12) +
            B(114, 158, 92, 36, "#fff1d6", "No food or drink|all day", 12) +
            B(222, 158, 92, 36, "#fde8e8", "Iftar|at sunset", 12) +
            C(284, 138, 10, "#e67e22") +
            T(160, 100, "fasting time", 13, "#b9770e", "middle", 1)
        ),
        "A fast starts at dawn (Fajr time) and ends at sunset (Maghrib time). We eat Suhoor before dawn and break the fast with Iftar at sunset."
      ),
      ST(
        S(
          H("Does it break the fast?", BL) +
            B(10, 40, 145, 28, RD, "Breaks the fast", 14, "#fff", 0, 1) +
            B(
              165,
              40,
              145,
              28,
              "#2e9e5b",
              "Does NOT break it",
              14,
              "#fff",
              0,
              1
            ) +
            B(30, 74, 125, 34, "#fde8e8", "Eating on purpose", 12) +
            XX(18, 91) +
            B(30, 114, 125, 34, "#fde8e8", "Drinking on purpose", 12) +
            XX(18, 131) +
            B(
              185,
              74,
              125,
              34,
              "#e8f6ef",
              "Eating by mistake|because you forgot",
              11
            ) +
            TK(174, 91) +
            B(185, 114, 125, 34, "#e8f6ef", "Taking a bath", 12) +
            TK(174, 131) +
            B(185, 154, 125, 34, "#e8f6ef", "Sleeping", 12) +
            TK(174, 171)
        ),
        "Eating or drinking on purpose breaks the fast. If you forget and eat, stop as soon as you remember and carry on: most scholars, including the Hanafi school, say the fast is still fine."
      ),
      ST(
        S(
          H("Who does not have to fast?", BL) +
            B(8, 42, 96, 44, "#fde8e8", "Ill (sick)", 13) +
            B(112, 42, 96, 44, "#eaf2fd", "Travelling", 13) +
            B(216, 42, 96, 44, "#fff1d6", "Women at|certain times", 12) +
            A(160, 92, 160, 108, "#888") +
            B(
              30,
              110,
              260,
              30,
              "#e8f6ef",
              "They make up the missed days later",
              12,
              0,
              0,
              1
            ) +
            B(
              8,
              150,
              148,
              42,
              "#f3e8fb",
              "Very old and weak:|feed a poor person",
              12
            ) +
            B(
              164,
              150,
              148,
              42,
              "#f3e8fb",
              "Young children: not yet,|but they can practise",
              12
            )
        ),
        "Allah made it easy. People who are ill or travelling may miss a fast and make it up later. Very old people who cannot fast feed a poor person instead. Young children do not have to fast, but they can practise."
      ),
      ST(
        S(
          H("Fasting is more than food", BL) +
            B(10, 44, 145, 64, "#fde8e8", "No lies, no bad words", 12) +
            XX(82, 60) +
            B(165, 44, 145, 64, "#fde8e8", "No fighting", 12) +
            XX(237, 60) +
            B(10, 118, 145, 64, "#e8f6ef", "Be kind and patient", 12) +
            TK(82, 136) +
            B(165, 118, 145, 64, "#e8f6ef", "Read Quran, give charity", 12) +
            TK(237, 136)
        ),
        "Fasting is more than not eating. A fasting person also keeps away from lying, bad words and fighting, and tries to be extra kind, patient and generous."
      ),
    ],
  };

  L["11 The fast of Ramadan"] = {
    steps: [
      ST(
        S(
          H("Ramadan: the 9th month", PU) +
            B(14, 90, 84, 50, "#eaf2fd", "8|Sha'ban", 13) +
            B(110, 76, 100, 78, "#8e44ad", "9|RAMADAN", 16, "#fff", 0, 1) +
            B(222, 90, 84, 50, "#fff1d6", "10|Shawwal", 13) +
            MO(104, 58, 11, "#f7c948") +
            MO(216, 58, 11, "#f7c948") +
            T(104, 176, "new moon:|fasting starts", 11, "#555") +
            T(216, 176, "new moon:|Eid ul Fitr", 11, "#555")
        ),
        "Ramadan is the 9th month of the Islamic calendar. It begins when the new crescent moon is seen after Sha'ban, and it lasts 29 or 30 days."
      ),
      ST(
        S(
          H("The month of the Quran", PU) +
            P(
              "M160 70L160 150M160 70Q120 56 80 66L80 146Q120 136 160 150Q200 136 240 146L240 66Q200 56 160 70Z",
              "#8e44ad",
              3,
              "#f3e8fb"
            ) +
            P(
              "M95 86h50M95 100h50M95 114h50M175 86h50M175 100h50M175 114h50",
              "#b08cc4",
              3
            ) +
            P("M160 60v-18M130 62l-8-14M190 62l8-14", "#f39c12", 3) +
            T(160, 176, "Surah Al-Baqarah 2:185", 13, "#8e44ad", "middle", 1)
        ),
        "Ramadan is special because the Quran was first sent down in this month (Surah Al-Baqarah 2:185). Muslims try to read more Quran in Ramadan."
      ),
      ST(
        S(
          H("The last ten nights", PU) +
            (function () {
              var o = "";
              for (var r = 0; r < 3; r++) {
                o += T(
                  30,
                  66 + r * 28,
                  r * 10 + 1 + "-" + (r * 10 + 10),
                  11,
                  "#555"
                );
                for (var c = 0; c < 10; c++)
                  o += R(
                    52 + c * 25,
                    50 + r * 28,
                    21,
                    21,
                    r == 2 ? "#2c3e7a" : "#e5dcef",
                    4
                  );
              }
              return o;
            })() +
            T(
              166,
              146,
              "Laylatul Qadr is in these nights",
              13,
              "#2c3e7a",
              "middle",
              1
            ) +
            T(
              166,
              168,
              "better than 1,000 months",
              14,
              "#8e44ad",
              "middle",
              1
            ) +
            T(166, 188, "(Surah Al-Qadr 97:3)", 11, "#555")
        ),
        "The last ten nights of Ramadan are the most special. One of them is Laylatul Qadr, the Night of Power, which the Quran says is better than a thousand months (Surah Al-Qadr 97:3)."
      ),
      ST(
        S(
          H("A Ramadan day", PU) +
            B(8, 44, 92, 40, "#eaf2fd", "1 Suhoor", 13) +
            A(100, 64, 114, 64) +
            B(114, 44, 92, 40, "#eaf2fd", "2 Fajr prayer", 13) +
            A(206, 64, 220, 64) +
            B(220, 44, 92, 40, "#fff1d6", "3 School and|good deeds", 12) +
            A(266, 86, 266, 104) +
            B(220, 106, 92, 40, "#fde8e8", "4 Iftar", 13) +
            A(220, 126, 206, 126) +
            B(114, 106, 92, 40, "#f3e8fb", "5 Maghrib", 13) +
            A(114, 126, 100, 126) +
            B(8, 106, 92, 40, "#f3e8fb", "6 Isha and|Taraweeh", 12) +
            T(
              160,
              176,
              "Tick each one you do today!",
              13,
              "#8e44ad",
              "middle",
              1
            )
        ),
        "A Ramadan day: Suhoor before dawn, Fajr prayer, school and good deeds, Iftar at sunset, then the Maghrib, Isha and Taraweeh prayers at night."
      ),
      ST(
        S(
          H("Ramadan ends, Eid comes", PU) +
            P("M40 150L40 100Q60 86 80 100L80 150Z", "#a0522d", 3, "#d9a066") +
            T(60, 130, "food", 12, "#fff", "middle", 1) +
            T(60, 172, "Zakat ul-Fitr", 12, "#555", "middle", 1) +
            A(96, 120, 136, 120, "#8e44ad") +
            P("M150 150V110L180 88L210 110V150Z", "#555", 3, "#fff1d6") +
            T(180, 172, "poor families", 12, "#555") +
            A(224, 120, 250, 120, "#8e44ad") +
            MO(276, 110, 20, "#f7c948") +
            T(280, 172, "Eid ul Fitr!", 13, "#8e44ad", "middle", 1)
        ),
        "Before Ramadan ends, families give Zakat ul-Fitr so poor people can also enjoy Eid. When the new moon of Shawwal is seen, Ramadan is over and Eid ul Fitr comes!"
      ),
    ],
  };

  L["12 Eid ul Fitr"] = {
    steps: [
      ST(
        S(
          H("Eid ul Fitr: 1st of Shawwal", OR) +
            R(110, 50, 100, 110, "#fff", 8, "#e67e22") +
            R(110, 50, 100, 26, "#e67e22", 8) +
            T(160, 69, "Shawwal", 14, "#fff", "middle", 1) +
            T(160, 135, "1", 54, "#e67e22", "middle", 1) +
            MO(52, 96, 24, "#f7c948") +
            T(266, 96, "Thank you,|Allah!", 15, "#e67e22", "middle", 1)
        ),
        "Eid ul Fitr is on the 1st day of Shawwal, the month after Ramadan. It is a day of joy, when we thank Allah for helping us fast."
      ),
      ST(
        S(
          H("Zakat ul-Fitr first", OR) +
            P("M40 160L40 100Q65 82 90 100L90 160Z", "#a0522d", 3, "#d9a066") +
            T(65, 136, "food", 13, "#fff", "middle", 1) +
            A(104, 124, 150, 124, OR) +
            P("M168 160V108L208 80L248 108V160Z", "#555", 3, "#fff1d6") +
            R(198, 128, 20, 32, "#a0522d", 3) +
            B(
              14,
              44,
              292,
              28,
              "#fff1d6",
              "for each family member, even babies",
              12
            ) +
            T(160, 188, "given BEFORE the Eid prayer", 13, OR, "middle", 1)
        ),
        "Zakat ul-Fitr is given for each member of the family, even babies, before the Eid prayer. It helps poor families celebrate Eid too."
      ),
      ST(
        S(
          H("Eid morning", OR) +
            B(10, 42, 145, 68, "#eaf2fd", "1 Take a bath|(ghusl)", 13) +
            DR(40, 92) +
            DR(56, 96) +
            B(
              165,
              42,
              145,
              68,
              "#f3e8fb",
              "2 Wear your best|clean clothes",
              13
            ) +
            B(
              10,
              118,
              145,
              72,
              "#fff1d6",
              "3 Eat a few dates|(an odd number)",
              13
            ) +
            B(165, 118, 145, 72, "#e8f6ef", "4 Say Allahu Akbar|on the way", 13)
        ),
        "On Eid morning we bathe, wear our best clean clothes and eat something sweet. The Prophet ﷺ ate a few dates, in an odd number, before going to the Eid ul Fitr prayer (Sahih al-Bukhari)."
      ),
      ST(
        S(
          H("The Eid prayer", OR) +
            R(0, 160, 320, 40, "#cfe8c0", 0) +
            P("M120 160V100Q160 56 200 100V160Z", "#2e9e5b", 3, "#e8f6ef") +
            R(222, 70, 14, 90, "#2e9e5b", 3) +
            MO(229, 62, 6, "#f7c948") +
            FG("stand", 60, 160) +
            FG("stand", 84, 160) +
            FG("stand", 266, 160) +
            B(110, 166, 100, 28, "#fff", "2 rak'ahs", 13, OR, 0, 1) +
            T(160, 48, "morning, then the khutbah", 13, "#555")
        ),
        "The Eid prayer has two rak'ahs and is prayed in the morning, often in a big open Eidgah. After it the imam gives a khutbah (talk). The Eid prayer has extra takbirs: check your book for how many."
      ),
      ST(
        S(
          H("Share the joy", OR) +
            B(10, 44, 145, 60, "#fde8e8", "Say Eid Mubarak!", 13) +
            B(165, 44, 145, 60, "#eaf2fd", "Visit relatives", 13) +
            B(10, 112, 145, 60, "#e8f6ef", "Give gifts and|share food", 13) +
            B(165, 112, 145, 60, "#fff1d6", "No fasting|on Eid day", 13) +
            XX(290, 124)
        ),
        "After the prayer we greet each other with 'Eid Mubarak', visit relatives, give gifts and share food. Fasting is not allowed on the day of Eid: it is a day to enjoy Allah's blessings."
      ),
    ],
  };

  L["13 Hajj and Eid ul Adha"] = {
    steps: [
      ST(
        S(
          H("Hajj: the 5th pillar", BL) +
            KA(30, 60, 2.4) +
            T(71, 165, "the Kaaba,|Makkah", 12, "#555") +
            B(140, 44, 172, 26, "#e8f6ef", "a grown-up Muslim", 12) +
            TK(156, 57) +
            B(140, 76, 172, 26, "#e8f6ef", "healthy enough", 12) +
            TK(156, 89) +
            B(140, 108, 172, 26, "#e8f6ef", "has enough money", 12) +
            TK(156, 121) +
            B(
              140,
              140,
              172,
              40,
              "#eaf2fd",
              "must go once|in their life",
              13,
              0,
              0,
              1
            )
        ),
        "Hajj is the fifth pillar of Islam. It is the journey to the Kaaba in Makkah. A grown-up Muslim who is healthy and has enough money must go once in their life. The Quran says Hajj is for those who are able (3:97)."
      ),
      ST(
        S(
          H("Ihram and the Talbiyah", BL) +
            R(30, 50, 70, 46, "#fff", 3, "#bbb") +
            R(30, 104, 70, 60, "#fff", 3, "#bbb") +
            T(65, 184, "2 white cloths|(men)", 11, "#555") +
            P(
              "M130 60h176a10 10 0 0 1 10 10v60a10 10 0 0 1 -10 10h-150l-16 16v-16h-10a10 10 0 0 1 -10-10v-60a10 10 0 0 1 10-10Z",
              "#3a7bd5",
              2,
              "#eaf2fd"
            ) +
            T(
              220,
              88,
              "Labbayk Allahumma labbayk",
              13,
              "#3a7bd5",
              "middle",
              1
            ) +
            T(220, 114, "Here I am, O Allah,|here I am!", 13)
        ),
        "Pilgrims enter ihram, a special state. Men wear two plain white cloths and women wear simple modest clothes, so everyone looks equal before Allah. They call out: Labbayk Allahumma labbayk (Here I am, O Allah)."
      ),
      ST(
        S(
          H("The Hajj journey", BL) +
            R(0, 32, 320, 168, "#f6ead2", 0) +
            KA(26, 138, 1) +
            T(43, 190, "Makkah", 12, "#333", "middle", 1) +
            C(112, 72, 8, "#3a7bd5") +
            T(112, 58, "Mina", 13, "#333", "middle", 1) +
            C(280, 72, 8, "#2e9e5b") +
            T(280, 58, "Arafat", 13, "#333", "middle", 1) +
            C(200, 146, 8, "#8e44ad") +
            T(200, 172, "Muzdalifah", 13, "#333", "middle", 1) +
            A(60, 140, 104, 80, "#555") +
            T(66, 104, "8th", 12, "#c0392b", "middle", 1) +
            A(122, 72, 268, 72, "#555") +
            T(196, 66, "9th: Arafat", 12, "#c0392b", "middle", 1) +
            A(274, 82, 210, 140, "#555") +
            T(250, 126, "9th night", 12, "#c0392b", "start", 1) +
            A(192, 140, 118, 82, "#555") +
            T(138, 122, "10th", 12, "#c0392b", "middle", 1)
        ),
        "The Hajj journey: on the 8th of Dhul Hijjah pilgrims go to Mina. On the 9th they stand and pray at Arafat until sunset, then spend the night at Muzdalifah, where they collect pebbles. On the 10th they go back to Mina."
      ),
      ST(
        S(
          H("10th Dhul Hijjah and after", BL) +
            N(22, 56, 1) +
            T(
              40,
              61,
              "Throw 7 pebbles at the big pillar (Jamarat)",
              12,
              "#333",
              "start"
            ) +
            N(22, 84, 2) +
            T(40, 89, "Sacrifice an animal", 12, "#333", "start") +
            N(22, 112, 3) +
            T(40, 117, "Shave or cut the hair", 12, "#333", "start") +
            N(22, 140, 4) +
            T(
              40,
              145,
              "Tawaf: 7 rounds of the Kaaba, then Sa'i",
              12,
              "#333",
              "start"
            ) +
            B(
              10,
              156,
              300,
              36,
              "#eaf2fd",
              "11th to 13th: stone all 3 pillars in Mina,|then a farewell Tawaf",
              12
            )
        ),
        "On the 10th, pilgrims throw seven pebbles at the biggest pillar (Jamarat), sacrifice an animal, cut their hair and walk seven times around the Kaaba. On the next days they stone all three pillars in Mina."
      ),
      ST(
        S(
          H("Eid ul Adha: 10th Dhul Hijjah", BL) +
            P("M0 170Q80 120 160 160T320 150V200H0Z", "#cfe8c0", 0, "#cfe8c0") +
            '<ellipse cx="160" cy="120" rx="40" ry="24" fill="#f4f1ea" stroke="#999" stroke-width="2"/>' +
            C(200, 104, 13, "#f4f1ea", "#999") +
            P("M196 94q-10-10 2-14M206 94q10-10-2-14", "#8b5a2b", 3) +
            P("M136 140v22M150 142v22M170 142v22M184 140v22", "#777", 4) +
            B(10, 44, 110, 30, "#fff1d6", "Ibrahim (AS)", 13) +
            B(200, 44, 110, 30, "#fff1d6", "Ismail (AS)", 13) +
            T(160, 188, "Allah sent a ram", 13, "#2e9e5b", "middle", 1)
        ),
        "Eid ul Adha is on the 10th of Dhul Hijjah. It remembers Prophet Ibrahim (AS), who was ready to obey Allah and sacrifice his son Ismail (AS). Allah saved Ismail and sent a ram instead."
      ),
      ST(
        S(
          H("Qurbani: sharing the meat", BL) +
            C(90, 118, 56, "#fde8e8", "#fff") +
            P("M90 118V62M90 118L138 146M90 118L42 146", "#fff", 4) +
            T(90, 92, "family", 13, "#c0392b", "middle", 1) +
            T(118, 132, "relatives|and friends", 11, "#c0392b") +
            T(62, 132, "the poor", 12, "#c0392b", "middle", 1) +
            B(170, 50, 140, 30, "#e8f6ef", "goat or sheep", 13) +
            B(170, 88, 140, 30, "#e8f6ef", "cow", 13) +
            B(170, 126, 140, 30, "#e8f6ef", "camel", 13) +
            T(240, 176, "animals for Qurbani", 12, "#555")
        ),
        "Families who can afford it sacrifice a goat, sheep, cow or camel (Qurbani). Many people share the meat in three parts: for the family, for relatives and friends, and for the poor."
      ),
    ],
  };

  L["17 Tahaarah, ritual purity"] = {
    steps: [
      ST(
        S(
          H("Tahaarah = purity", G) +
            B(10, 50, 92, 70, "#eaf2fd", "clean|body", 14) +
            B(114, 50, 92, 70, "#f3e8fb", "clean|clothes", 14) +
            B(218, 50, 92, 70, "#fff1d6", "clean|place", 14) +
            TK(56, 138) +
            TK(160, 138) +
            TK(264, 138) +
            T(
              160,
              180,
              "before Salah, all three must be clean",
              13,
              G,
              "middle",
              1
            )
        ),
        "Tahaarah means purity. Before Salah, three things must be clean: our body, our clothes and the place where we pray."
      ),
      ST(
        S(
          H("Water that makes us pure", G) +
            (function () {
              var n = ["rain", "well", "river", "sea", "tap"],
                o = "";
              for (var i = 0; i < 5; i++) {
                var x = 36 + i * 62;
                o += DR(x, 68, "#4aa3df") + T(x, 96, n[i], 13);
              }
              return o;
            })() +
            B(
              10,
              112,
              300,
              30,
              "#e8f6ef",
              "Clean water can be used for wudu and ghusl",
              12
            ) +
            B(
              10,
              150,
              300,
              40,
              "#fde8e8",
              "Najasah (dirt like urine, stool or blood)|must be washed off body, clothes and place",
              12
            )
        ),
        "Clean natural water, like rain, well, river, sea or tap water, can be used for wudu and ghusl. Najasah means dirt like urine, stool or blood: it must be washed off our body, clothes and place."
      ),
      ST(
        S(
          H("Three ways to become pure", G) +
            B(
              8,
              44,
              96,
              100,
              "#eaf2fd",
              "WUDU|washing face,|arms, head|and feet",
              12
            ) +
            B(
              112,
              44,
              96,
              100,
              "#f3e8fb",
              "GHUSL|washing the|whole body|when needed",
              12
            ) +
            B(
              216,
              44,
              96,
              100,
              "#fff1d6",
              "TAYAMMUM|clean earth|when there|is no water",
              12
            ) +
            N(56, 44, 1, BL) +
            N(160, 44, 2, PU) +
            N(264, 44, 3, OR) +
            T(
              160,
              176,
              "Allah loves those who keep pure (2:222)",
              12,
              G,
              "middle",
              1
            )
        ),
        "We become pure in three ways: Wudu before Salah, Ghusl (a full bath) when it is needed, and Tayammum with clean earth when there is no water. The Quran says Allah loves those who keep themselves pure (2:222)."
      ),
      ST(
        S(
          H("Toilet manners", G) +
            B(
              10,
              44,
              145,
              60,
              "#fde8e8",
              "Go in with the|LEFT foot first",
              13
            ) +
            B(
              165,
              44,
              145,
              60,
              "#e8f6ef",
              "Come out with the|RIGHT foot first",
              13
            ) +
            B(
              10,
              112,
              145,
              72,
              "#eaf2fd",
              "Clean yourself well|with water|(istinja)",
              12
            ) +
            DR(40, 172) +
            B(
              165,
              112,
              145,
              72,
              "#fff1d6",
              "Wash hands|with soap|afterwards",
              12
            )
        ),
        "Toilet manners: go in with the left foot and come out with the right foot. Clean yourself well with water (istinja), then wash your hands. Learn the toilet duas from your book."
      ),
      ST(
        S(
          H("Tayammum (Hanafi way)", G) +
            R(110, 150, 100, 30, "#d9b38c", 6) +
            T(160, 170, "clean earth", 12, "#6b4a2b") +
            HAND(124, 112) +
            HAND(174, 112) +
            N(20, 52, 1) +
            T(36, 57, "Make the intention", 12, "#333", "start") +
            N(20, 78, 2) +
            T(36, 83, "Strike hands on clean earth", 12, "#333", "start") +
            N(20, 104, 3) +
            T(36, 109, "Wipe the face", 12, "#333", "start") +
            N(220, 52, 4) +
            T(236, 57, "Strike again", 12, "#333", "start") +
            N(220, 78, 5) +
            T(236, 83, "Wipe both arms", 12, "#333", "start") +
            T(236, 99, "to the elbows", 12, "#333", "start")
        ),
        "Tayammum is used when there is no water, or water would make you ill. In the Hanafi way: make the intention, strike your hands on clean earth, wipe your face, strike again and wipe your arms to the elbows."
      ),
    ],
    t: "Tahaarah means purity. Before Salah, our body, our clothes and the place where we pray must be clean. We become pure with Wudu, with Ghusl (a full bath) when it is needed, and with Tayammum using clean earth when there is no water. Dirt like urine, stool or blood (najasah) must be washed off.",
    g: [
      "sort",
      "Pure, or does it need washing?",
      ["Pure", "Needs washing (najasah)"],
      [
        ["Rain water", 0],
        ["River water", 0],
        ["Clean sand", 0],
        ["Urine", 1],
        ["Stool (poo)", 1],
        ["Blood on a shirt", 1],
      ],
    ],
  };

  L["18 Cleanliness"] = {
    steps: [
      ST(
        S(
          H("Cleanliness is half of faith", G) +
            P(
              "M160 176C70 120 40 70 90 52C120 42 150 60 160 80C170 60 200 42 230 52C280 70 250 120 160 176Z",
              "#2e9e5b",
              3,
              "#e8f6ef"
            ) +
            P(
              "M160 80V176C70 120 40 70 90 52C120 42 150 60 160 80Z",
              "#2e9e5b",
              0,
              "#2e9e5b"
            ) +
            T(110, 104, "clean", 15, "#fff", "middle", 1) +
            T(212, 104, "faith", 15, "#2e9e5b", "middle", 1) +
            T(160, 194, "(Sahih Muslim)", 11, "#555")
        ),
        "The Prophet ﷺ said that cleanliness is half of faith (Sahih Muslim). Keeping clean is part of being a good Muslim."
      ),
      ST(
        S(
          H("My clean body", G) +
            (function () {
              var n = [
                  "Brush teeth|or miswak",
                  "Wash hands|before and|after eating",
                  "Bath and|clean hair",
                  "Cut nails",
                  "Clean nose|and ears",
                  "Wudu for|Salah",
                ],
                f = [
                  "#eaf2fd",
                  "#e8f6ef",
                  "#f3e8fb",
                  "#fff1d6",
                  "#fde8e8",
                  "#eaf2fd",
                ],
                o = "";
              for (var i = 0; i < 6; i++) {
                var x = 8 + (i % 3) * 104,
                  y = 42 + Math.floor(i / 3) * 78;
                o += B(x, y, 96, 70, f[i], n[i], 12) + TK(x + 84, y + 12);
              }
              return o;
            })()
        ),
        "Keep your body clean every day: brush your teeth or use a miswak, wash your hands before and after eating, bathe, keep your hair clean and cut your nails."
      ),
      ST(
        S(
          H("Clean clothes, clean room", G) +
            R(20, 50, 120, 80, "#eaf2fd", 8) +
            R(34, 62, 40, 30, "#8e44ad", 4) +
            R(80, 62, 46, 30, "#3a7bd5", 4) +
            R(34, 96, 92, 24, "#e67e22", 4) +
            T(80, 150, "fold your clothes", 12) +
            R(180, 50, 120, 80, "#fff1d6", 8) +
            R(196, 98, 60, 26, "#a0522d", 3) +
            R(260, 74, 26, 50, "#2e9e5b", 3) +
            P("M206 72h40", "#a0522d", 4) +
            T(240, 150, "tidy your desk", 12) +
            T(160, 184, "Put things back where they belong", 13, G, "middle", 1)
        ),
        "Keep your clothes clean and fold them. Keep your room and desk tidy, and put things back where they belong. A clean place is a nice place to pray and study."
      ),
      ST(
        S(
          H("Clean places for everyone", G) +
            R(200, 90, 60, 80, "#2e9e5b", 6) +
            R(194, 82, 72, 12, "#1f6f45", 4) +
            T(230, 136, "BIN", 15, "#fff", "middle", 1) +
            P("M60 160c10-30 40-30 50 0", "#999", 3) +
            R(66, 118, 28, 20, "#e74c3c", 3) +
            A(100, 124, 188, 116, "#2e9e5b") +
            T(80, 186, "rubbish goes in the bin", 12) +
            B(
              10,
              44,
              170,
              40,
              "#eaf2fd",
              "Keep the masjid, school|and road clean",
              12
            ) +
            T(234, 188, "do not waste water", 12, BL, "middle", 1)
        ),
        "Islam teaches us to keep shared places clean too: the masjid, the school and the road. Put rubbish in the bin, never on the ground, and do not waste water."
      ),
    ],
    t: "Islam teaches us to keep clean: our body, our clothes, our home and the places around us. The Prophet ﷺ said that cleanliness is half of faith (Sahih Muslim). Brush your teeth, wash your hands before and after eating, bathe, cut your nails, keep your room tidy and put rubbish in the bin.",
    g: [
      "sort",
      "Clean habit or not clean?",
      ["Clean habit", "Not clean"],
      [
        ["Washing hands before eating", 0],
        ["Cutting nails", 0],
        ["Folding clothes", 0],
        ["Throwing wrappers on the road", 1],
        ["Leaving the tap running", 1],
        ["Wearing dirty socks again", 1],
      ],
    ],
  };

  L["21 The obligatory acts of Salah"] = {
    steps: [
      ST(
        S(
          H("Before Salah: get ready", PU) +
            (function () {
              var n = [
                  "Clean body",
                  "Clean clothes",
                  "Clean place",
                  "Body covered",
                  "Face the Qiblah",
                  "Right time",
                  "Intention|(niyyah)",
                ],
                o = "";
              for (var i = 0; i < 7; i++) {
                var r = i < 4 ? 0 : 1,
                  c = r ? i - 4 : i,
                  w = r ? 96 : 72,
                  x = r ? 14 + c * 102 : 8 + c * 78,
                  y = 44 + r * 72;
                o +=
                  B(x, y, w, 60, r ? "#f3e8fb" : "#eaf2fd", n[i], 12) +
                  N(x + 10, y + 10, i + 1, PU);
              }
              return o;
            })() +
            T(
              160,
              192,
              "all 7 are needed before you start",
              12,
              PU,
              "middle",
              1
            )
        ),
        "Before Salah we must be ready: body, clothes and place clean, body properly covered, facing the Qiblah (towards the Kaaba), at the right time, and with the intention in our heart."
      ),
      ST(
        S(
          H("Fard inside Salah (Hanafi)", PU) +
            R(0, 150, 320, 4, "#bbb", 0) +
            FG("takbir", 30, 150) +
            FG("stand", 90, 150) +
            FG("ruku", 148, 150) +
            FG("sujud", 224, 150) +
            FG("sit", 292, 150) +
            T(30, 170, "1 First|takbir", 11, "#333") +
            T(90, 170, "2 Standing|3 Reciting", 11, "#333") +
            T(166, 170, "4 Ruku", 11, "#333") +
            T(232, 170, "5 Two|sujud", 11, "#333") +
            T(290, 170, "6 Last|sitting", 11, "#333")
        ),
        "In the Hanafi school, six things inside Salah are fard: the first Allahu Akbar, standing, reciting Quran, ruku, both sujud, and the last sitting. Lists differ a little between schools, so check the list in your book."
      ),
      ST(
        S(
          H("How many fard rak'ahs?", PU) +
            (function () {
              var n = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"],
                k = [2, 4, 4, 3, 4],
                o = "";
              for (var i = 0; i < 5; i++) {
                var y = 46 + i * 29;
                o += T(60, y + 16, n[i], 14, "#333", "end", 1);
                for (var j = 0; j < k[i]; j++)
                  o += R(72 + j * 44, y, 38, 22, "#b48fd0", 5);
                o += T(256, y + 16, k[i], 15, PU, "middle", 1);
              }
              return o;
            })()
        ),
        "The fard rak'ahs of the five daily prayers: Fajr 2, Dhuhr 4, Asr 4, Maghrib 3 and Isha 4. That makes 17 fard rak'ahs every day."
      ),
      ST(
        S(
          H("Fard and Sunnah", PU) +
            B(
              10,
              44,
              145,
              104,
              "#fde8e8",
              "FARD|must be done.|If one is left out,|the Salah must be|prayed again.",
              12
            ) +
            B(
              165,
              44,
              145,
              104,
              "#e8f6ef",
              "SUNNAH|the Prophet's way.|It makes Salah|complete and brings|extra reward.",
              12
            ) +
            B(
              10,
              158,
              300,
              32,
              "#fff1d6",
              "Schools list them a little differently: check your book!",
              12
            )
        ),
        "Fard acts must be done: if one is left out, the Salah is not complete and must be prayed again. Sunnah acts follow the Prophet's ﷺ way and bring extra reward. Check the exact list in your book."
      ),
    ],
  };

  L["22 The Sunan acts of Salah"] = {
    steps: [
      ST(
        S(
          H("What is a Sunnah act?", G) +
            P("M60 150Q60 60 160 60Q260 60 260 150", "#2e9e5b", 3) +
            B(
              80,
              96,
              160,
              52,
              "#e8f6ef",
              "Done by the|Prophet ﷺ in Salah",
              13
            ) +
            B(10, 160, 145, 32, "#eaf2fd", "brings extra reward", 12) +
            B(165, 160, 145, 32, "#fff1d6", "try never to leave it", 12)
        ),
        "Sunnah acts of Salah are things the Prophet ﷺ did in his prayer. They make our Salah more complete and bring extra reward, so we try never to leave them."
      ),
      ST(
        S(
          H("Sunnah at the start (Hanafi)", G) +
            HAND(30, 52) +
            HAND(70, 52) +
            T(62, 108, "raise hands|for takbir", 12) +
            N(140, 52, 1, G) +
            T(156, 57, "Thana: Subhanakallahumma", 12, "#333", "start") +
            N(140, 82, 2, G) +
            T(156, 87, "A'udhu billah", 12, "#333", "start") +
            N(140, 112, 3, G) +
            T(156, 117, "Bismillah", 12, "#333", "start") +
            N(140, 142, 4, G) +
            T(156, 147, "Ameen (quietly)", 12, "#333", "start") +
            T(160, 186, "after Al-Fatihah we say Ameen", 12, G, "middle", 1)
        ),
        "At the start of Salah (Hanafi list): raise your hands for the first takbir, read the Thana (Subhanakallahumma...), say A'udhu billah and Bismillah, and after Al-Fatihah say Ameen quietly."
      ),
      ST(
        S(
          H("Sunnah in ruku and sujud", G) +
            FG("ruku", 8, 80) +
            B(
              90,
              42,
              222,
              44,
              "#e8f6ef",
              "Ruku: Subhana Rabbiyal Azim|(3 times)",
              12
            ) +
            FG("up", 66, 140) +
            B(
              90,
              94,
              222,
              44,
              "#eaf2fd",
              "Rising: Sami Allahu liman hamidah,|Rabbana lakal hamd",
              12
            ) +
            FG("sujud", 26, 188) +
            B(
              90,
              146,
              222,
              44,
              "#fff1d6",
              "Sujud: Subhana Rabbiyal A'la|(3 times)",
              12
            )
        ),
        "Say Allahu Akbar each time you move. In ruku say Subhana Rabbiyal Azim three times. Rising up, say Sami Allahu liman hamidah, Rabbana lakal hamd. In sujud say Subhana Rabbiyal A'la three times."
      ),
      ST(
        S(
          H("Sunnah at the end", G) +
            FG("sit", 40, 150) +
            N(100, 54, 1, G) +
            T(116, 59, "Durood after At-Tahiyyat", 12, "#333", "start") +
            N(100, 86, 2, G) +
            T(116, 91, "A dua after the Durood", 12, "#333", "start") +
            N(100, 118, 3, G) +
            T(
              116,
              123,
              "Turn your face right, then left,",
              12,
              "#333",
              "start"
            ) +
            T(116, 139, "for the salam", 12, "#333", "start") +
            B(
              10,
              160,
              300,
              30,
              "#fff1d6",
              "Your book may list them a little differently: check it!",
              12
            )
        ),
        "At the end: read the Durood (Salawat on the Prophet ﷺ) after At-Tahiyyat, then a dua, then turn your face right and then left for the salam. Your book may list the Sunnah acts a little differently, so check it."
      ),
    ],
    t: "Sunnah acts of Salah are things the Prophet ﷺ did in his prayer. They make our Salah more complete and bring extra reward. In the Hanafi school they include raising the hands for the first takbir, reading the Thana, saying Ameen quietly, saying Subhana Rabbiyal Azim in ruku and Subhana Rabbiyal A'la in sujud, and reading the Durood at the end. Check the list in your book.",
    g: [
      "sort",
      "Hanafi school: Fard or Sunnah?",
      ["Fard", "Sunnah"],
      [
        ["The first takbir", 0],
        ["Ruku", 0],
        ["Sujud", 0],
        ["The last sitting", 0],
        ["Raising the hands", 1],
        ["Reading the Thana", 1],
        ["Saying Ameen", 1],
        ["Durood at the end", 1],
      ],
    ],
  };

  L["24 The Islamic Calendar"] = {
    steps: [
      ST(
        S(
          H("Months follow the Moon", BL, "#1d2b53") +
            MO(50, 100, 22, "#f7c948", "#1d2b53") +
            C(130, 100, 22, "#f7c948") +
            C(210, 100, 22, "#3a4a78") +
            MO(276, 100, 22, "#f7c948", "#1d2b53") +
            T(50, 146, "new moon:|month starts", 12, "#fff") +
            T(130, 146, "full moon", 12, "#fff") +
            T(210, 146, "dark", 12, "#fff") +
            T(276, 146, "new moon:|next month", 12, "#fff") +
            T(
              160,
              190,
              "each month has 29 or 30 days",
              13,
              "#f7c948",
              "middle",
              1
            ),
          "#1d2b53"
        ),
        "The Islamic calendar follows the Moon. A new month starts when the thin new crescent moon is seen, so each month has 29 or 30 days."
      ),
      ST(
        S(
          H("The 12 Islamic months", BL) +
            MO(156, 112, 16, "#f7c948") +
            (function () {
              var n = [
                  "Muharram",
                  "Safar",
                  "Rabi al-Awwal",
                  "Rabi al-Thani",
                  "Jumada al-Ula",
                  "Jumada al-Thani",
                  "Rajab",
                  "Sha'ban",
                  "Ramadan",
                  "Shawwal",
                  "Dhul Qa'dah",
                  "Dhul Hijjah",
                ],
                hi = { 8: RD, 9: OR, 11: G },
                o = "";
              for (var i = 0; i < 12; i++) {
                var a = (i * Math.PI) / 6,
                  s = Math.sin(a),
                  c = Math.cos(a),
                  x = 160 + 48 * s,
                  y = 112 - 48 * c,
                  lx = 160 + 60 * s,
                  ly = i == 0 ? 48 : 116 - 62 * c,
                  an = Math.abs(s) < 0.2 ? "middle" : s > 0 ? "start" : "end",
                  col = hi[i] || "#3a7bd5";
                x = Math.round(x);
                y = Math.round(y);
                o +=
                  C(x, y, 6, col) +
                  T(
                    Math.round(lx),
                    Math.round(ly),
                    i + 1 + " " + n[i],
                    hi[i] ? 13 : 11,
                    hi[i] ? col : "#333",
                    an,
                    !!hi[i]
                  );
              }
              return o;
            })()
        ),
        "The 12 months are: Muharram, Safar, Rabi al-Awwal, Rabi al-Thani, Jumada al-Ula, Jumada al-Thani, Rajab, Sha'ban, Ramadan (9th), Shawwal (10th), Dhul Qa'dah and Dhul Hijjah (12th)."
      ),
      ST(
        S(
          H("A shorter year", BL) +
            T(14, 66, "Sun year", 13, "#333", "start", 1) +
            R(90, 52, 220, 22, "#f39c12", 5) +
            T(200, 68, "365 days", 13, "#fff", "middle", 1) +
            T(14, 106, "Moon year", 13, "#333", "start", 1) +
            R(90, 92, 213, 22, "#3a7bd5", 5) +
            T(196, 108, "354 or 355 days", 13, "#fff", "middle", 1) +
            B(
              10,
              130,
              300,
              58,
              "#eaf2fd",
              "The Moon year is about 11 days shorter,|so Ramadan and Eid come about|11 days earlier each year.",
              12
            )
        ),
        "The Moon year has about 354 days, about 11 days fewer than the Sun year. That is why Ramadan and Eid come about 11 days earlier every year."
      ),
      ST(
        S(
          H("Year 1: the Hijrah", BL) +
            R(0, 32, 320, 168, "#f6ead2", 0) +
            KA(40, 110, 1) +
            T(57, 164, "Makkah", 14, "#333", "middle", 1) +
            P("M248 110h36v34h-36ZM266 98v12", "#2e9e5b", 3, "#e8f6ef") +
            T(266, 164, "Madinah", 14, "#333", "middle", 1) +
            P("M84 120Q160 60 240 120", "#c0392b", 3) +
            A(230, 112, 242, 122, "#c0392b") +
            T(160, 76, "Hijrah", 14, "#c0392b", "middle", 1) +
            B(90, 170, 140, 24, "#fff", "622 CE = year 1 AH", 12)
        ),
        "The Islamic calendar starts with the Hijrah, when the Prophet ﷺ moved from Makkah to Madinah in 622 CE. That year is year 1 AH (After Hijrah)."
      ),
      ST(
        S(
          H("Special days in the year", BL) +
            B(10, 42, 300, 26, "#eaf2fd", "10 Muharram: Ashura", 12) +
            B(10, 74, 300, 26, "#f3e8fb", "Ramadan: the month of fasting", 12) +
            B(10, 106, 300, 26, "#fff1d6", "1 Shawwal: Eid ul Fitr", 12) +
            B(10, 138, 300, 26, "#e8f6ef", "9 Dhul Hijjah: Day of Arafah", 12) +
            B(10, 170, 300, 26, "#e8f6ef", "10 Dhul Hijjah: Eid ul Adha", 12)
        ),
        "Some special days: 10 Muharram is Ashura, Ramadan is the month of fasting, 1 Shawwal is Eid ul Fitr, 9 Dhul Hijjah is the Day of Arafah and 10 Dhul Hijjah is Eid ul Adha."
      ),
    ],
  };

  L["41 Fatima bint Muhammad"] = {
    steps: [
      ST(
        S(
          H("Fatima (RA): her family", PK) +
            B(20, 42, 130, 34, "#eaf2fd", "Prophet Muhammad ﷺ", 12) +
            B(170, 42, 130, 34, "#f3e8fb", "Khadijah (RA)", 13) +
            P("M150 59h20", "#999", 3) +
            P("M160 59v24M100 83h120", "#999", 3) +
            B(90, 90, 90, 30, "#d35d8e", "Fatima (RA)", 14, "#fff", 0, 1) +
            B(200, 90, 96, 30, "#eaf2fd", "Ali (RA)", 13) +
            P("M180 105h20", "#999", 3) +
            P("M190 105v34M120 139h140M120 139v10M260 139v10", "#999", 3) +
            B(70, 150, 100, 32, "#fff1d6", "Hasan (RA)", 13) +
            B(210, 150, 100, 32, "#fff1d6", "Husain (RA)", 13)
        ),
        "Fatima (RA) was the daughter of Prophet Muhammad ﷺ and Khadijah (RA). She married Ali (RA), and their sons were Hasan (RA) and Husain (RA), the Prophet's ﷺ grandsons."
      ),
      ST(
        S(
          H("Loved by her father", PK) +
            P(
              "M160 172C70 116 44 70 92 52C122 42 150 60 160 78C170 60 198 42 228 52C276 70 250 116 160 172Z",
              "#d35d8e",
              3,
              "#fbe3ee"
            ) +
            T(160, 104, "Fatima is a", 15, "#d35d8e", "middle", 1) +
            T(160, 124, "part of me", 15, "#d35d8e", "middle", 1) +
            T(160, 194, "(Sahih al-Bukhari)", 11, "#555")
        ),
        "The Prophet ﷺ loved Fatima (RA) very much. He said, 'Fatima is a part of me' (Sahih al-Bukhari). She also loved and cared for her father."
      ),
      ST(
        S(
          H("What we learn from her", PK) +
            B(
              10,
              44,
              145,
              64,
              "#fbe3ee",
              "Love and care|for your parents",
              13
            ) +
            B(165, 44, 145, 64, "#eaf2fd", "Be patient", 13) +
            B(10, 116, 145, 64, "#e8f6ef", "Help at home", 13) +
            B(165, 116, 145, 64, "#fff1d6", "Be kind and|simple", 13)
        ),
        "Fatima (RA) is remembered for her kindness, patience, simple life and love for her father. We can follow her by caring for our parents, helping at home and being patient."
      ),
      ST(
        S(
          H("Remember the key facts", PK) +
            N(22, 56, 1, PK) +
            T(38, 61, "Mother: Khadijah (RA)", 13, "#333", "start") +
            N(22, 88, 2, PK) +
            T(38, 93, "Father: Prophet Muhammad ﷺ", 13, "#333", "start") +
            N(22, 120, 3, PK) +
            T(38, 125, "Husband: Ali (RA)", 13, "#333", "start") +
            N(22, 152, 4, PK) +
            T(
              38,
              157,
              "Sons: Hasan (RA) and Husain (RA)",
              13,
              "#333",
              "start"
            ) +
            T(
              160,
              190,
              "She lived 6 months after the Prophet ﷺ",
              12,
              PK,
              "middle",
              1
            )
        ),
        "Say these out loud: her mother was Khadijah (RA), her father was Prophet Muhammad ﷺ, her husband was Ali (RA), and her sons were Hasan and Husain. She passed away six months after the Prophet ﷺ (Sahih al-Bukhari)."
      ),
    ],
  };

  // ---------- Islamic practical guide ----------
  L["Islamic Aqidah: questions 7 to 11"] = {
    steps: [
      ST(
        S(
          H("What is Aqidah?", G) +
            P("M160 140V90", "#8b5a2b", 10) +
            C(160, 78, 34, "#2e9e5b") +
            C(126, 92, 24, "#2e9e5b") +
            C(194, 92, 24, "#2e9e5b") +
            T(160, 86, "good deeds", 13, "#fff", "middle", 1) +
            P(
              "M160 140l-40 30M160 140l-14 40M160 140l14 40M160 140l40 30",
              "#8b5a2b",
              5
            ) +
            R(0, 140, 320, 4, "#8b5a2b", 0) +
            T(240, 182, "roots = belief", 13, "#8b5a2b", "middle", 1) +
            T(62, 182, "Aqidah", 16, "#8b5a2b", "middle", 1)
        ),
        "Aqidah means what a Muslim believes in the heart. It is like the roots of a tree: strong roots of belief help the tree of good deeds grow."
      ),
      ST(
        S(
          H("The 6 articles of faith", G) +
            (function () {
              var n = [
                  "Allah",
                  "Angels",
                  "Allah's|books",
                  "Messengers",
                  "The Last|Day",
                  "Qadr|(Allah's decree)",
                ],
                o = "";
              for (var i = 0; i < 6; i++) {
                var x = 8 + (i % 3) * 104,
                  y = 42 + Math.floor(i / 3) * 70;
                o +=
                  B(
                    x,
                    y,
                    96,
                    62,
                    i == 0 ? "#2e9e5b" : "#e8f6ef",
                    n[i],
                    13,
                    i == 0 ? "#fff" : "#333",
                    0,
                    i == 0
                  ) + N(x + 10, y + 10, i + 1, OR);
              }
              return o;
            })() +
            T(160, 192, "from the hadith of Jibril (Sahih Muslim)", 11, "#555")
        ),
        "The six articles of faith (Iman) are belief in Allah, His angels, His books, His messengers, the Last Day, and Qadr (Allah's decree). See which of these your questions 7 to 11 talk about."
      ),
      ST(
        S(
          H("Learn one question a day", G) +
            (function () {
              var d = ["Mon", "Tue", "Wed", "Thu", "Fri"],
                o = "";
              for (var i = 0; i < 5; i++) {
                var x = 10 + i * 61;
                o +=
                  B(x, 46, 56, 30, "#eaf2fd", d[i], 13) +
                  B(x, 82, 56, 46, "#fff1d6", "Q" + (7 + i), 16, OR, 0, 1) +
                  R(x + 16, 136, 24, 24, "#fff", 5, "#2e9e5b");
              }
              return o;
            })() +
            T(160, 186, "tick the box when you can say it", 13, G, "middle", 1)
        ),
        "Questions 7 to 11 are five questions: learn one each school day, Monday to Friday. On Saturday, say all five to a parent."
      ),
      ST(
        S(
          H("How to learn a question", G) +
            N(22, 54, 1, G) +
            T(
              38,
              59,
              "Read the question and answer in your book",
              12,
              "#333",
              "start"
            ) +
            N(22, 84, 2, G) +
            T(
              38,
              89,
              "Find the KEY WORD and underline it",
              12,
              "#333",
              "start"
            ) +
            N(22, 114, 3, G) +
            T(
              38,
              119,
              "Say the answer in your own words",
              12,
              "#333",
              "start"
            ) +
            N(22, 144, 4, G) +
            T(
              38,
              149,
              "Cover it, then say the book's answer",
              12,
              "#333",
              "start"
            ) +
            N(22, 174, 5, G) +
            T(38, 179, "Check, and try again tomorrow", 12, "#333", "start")
        ),
        "To learn an Aqidah question: read it, underline the key word, say the answer in your own words, then cover the book and say the book's answer. Check, and test yourself again tomorrow."
      ),
    ],
    g: [
      "match",
      "Match each belief to its meaning.",
      [
        ["Malaikah", "angels"],
        ["Kutub", "Allah's books"],
        ["Rusul", "messengers"],
        ["Al-Yawm al-Akhir", "the Last Day"],
        ["Qadr", "Allah's decree"],
      ],
    ],
  };

  L["Islamic etiquettes: main points"] = {
    steps: [
      ST(
        S(
          H("Eating manners", OR) +
            '<ellipse cx="160" cy="130" rx="70" ry="30" fill="#fff" stroke="#bbb" stroke-width="3"/>' +
            C(140, 126, 10, "#e67e22") +
            C(166, 132, 9, "#2e9e5b") +
            C(184, 122, 8, "#c0392b") +
            B(10, 42, 120, 30, "#e8f6ef", "1 Say Bismillah", 12) +
            B(190, 42, 120, 30, "#e8f6ef", "2 Use the right hand", 12) +
            B(10, 168, 150, 26, "#eaf2fd", "3 Eat from what is near you", 11) +
            B(170, 168, 140, 26, "#fff1d6", "4 Say Alhamdulillah", 12)
        ),
        "The Prophet ﷺ taught a boy: say Bismillah, eat with your right hand, and eat from the part of the dish near you (Sahih al-Bukhari). When we finish, we say Alhamdulillah."
      ),
      ST(
        S(
          H("Greeting with Salam", OR) +
            P(
              "M20 50h130a8 8 0 0 1 8 8v40a8 8 0 0 1 -8 8h-100l-12 12v-12h-18a8 8 0 0 1 -8-8v-40a8 8 0 0 1 8-8Z",
              "#3a7bd5",
              2,
              "#eaf2fd"
            ) +
            T(85, 84, "As-salamu alaikum", 13, "#3a7bd5", "middle", 1) +
            P(
              "M170 120h130a8 8 0 0 1 8 8v40a8 8 0 0 1 -8 8h-18v12l-12-12h-100a8 8 0 0 1 -8-8v-40a8 8 0 0 1 8-8Z",
              "#2e9e5b",
              2,
              "#e8f6ef"
            ) +
            T(235, 154, "Wa alaikumus salam", 13, "#2e9e5b", "middle", 1) +
            T(240, 70, "Peace be|upon you", 12, "#555") +
            T(80, 150, "And upon you|be peace", 12, "#555")
        ),
        "When we meet someone we say As-salamu alaikum (peace be upon you). The reply is Wa alaikumus salam (and upon you be peace). Smile when you greet!"
      ),
      ST(
        S(
          H("When someone sneezes", OR) +
            N(22, 58, 1, OR) +
            B(40, 44, 270, 30, "#eaf2fd", "Sneezer: Alhamdulillah", 13) +
            N(22, 104, 2, OR) +
            B(40, 90, 270, 30, "#e8f6ef", "Listener: Yarhamukallah", 13) +
            N(22, 150, 3, OR) +
            B(
              40,
              136,
              270,
              30,
              "#fff1d6",
              "Sneezer: Yahdikumullah wa yuslihu balakum",
              12
            ) +
            T(160, 188, "(Sahih al-Bukhari)", 11, "#555")
        ),
        "When you sneeze, say Alhamdulillah. The person who hears says Yarhamukallah (may Allah have mercy on you). You reply Yahdikumullah wa yuslihu balakum (may Allah guide you and set your affairs right)."
      ),
      ST(
        S(
          H("Good manners every day", OR) +
            (function () {
              var n = [
                  "Obey and help|your parents",
                  "Respect elders,|be kind to the young",
                  "Speak gently,|no shouting",
                  "Knock and ask|before entering",
                  "Say JazakAllahu|khairan to thank",
                  "Masjid: go in|right foot first",
                ],
                f = [
                  "#fde8e8",
                  "#eaf2fd",
                  "#e8f6ef",
                  "#fff1d6",
                  "#f3e8fb",
                  "#e8f6ef",
                ],
                o = "";
              for (var i = 0; i < 6; i++) {
                var x = 8 + (i % 3) * 104,
                  y = 42 + Math.floor(i / 3) * 78;
                o += B(x, y, 96, 70, f[i], n[i], 11);
              }
              return o;
            })()
        ),
        "Good manners every day: obey and help your parents, respect elders, be kind to younger children, speak gently, knock and ask before going in, and say JazakAllahu khairan to thank someone. Check the main points in your book."
      ),
    ],
    g: [
      "match",
      "When do we say it?",
      [
        ["Bismillah", "before we start eating"],
        ["Alhamdulillah", "after eating or sneezing"],
        ["As-salamu alaikum", "when we meet someone"],
        ["JazakAllahu khairan", "to thank someone"],
        ["In sha Allah", "about something we plan to do"],
      ],
    ],
  };

  L["How to perform Wudhu, with supplications"] = {
    steps: [
      ST(
        S(
          H("Before Wudhu", BL) +
            BODY(70, 36, []) +
            N(170, 56, 1, BL) +
            T(186, 61, "Make the intention", 12, "#333", "start") +
            T(186, 77, "in your heart", 12, "#333", "start") +
            N(170, 104, 2, BL) +
            T(186, 109, "Say Bismillah", 12, "#333", "start") +
            N(170, 146, 3, BL) +
            T(186, 151, "Use clean water", 12, "#333", "start") +
            DR(200, 172) +
            DR(220, 176) +
            DR(240, 172)
        ),
        "Before Wudhu, make the intention in your heart to make Wudhu for Allah, and say Bismillah. Use clean water and do not waste it."
      ),
      ST(
        S(
          H("Steps 1 to 3", BL) +
            HAND(30, 50) +
            HAND(62, 50) +
            DR(52, 44) +
            T(56, 112, "1 Wash hands|to the wrists", 12) +
            C(160, 74, 22, "#e3e9ee", "#8a9aa8") +
            DR(160, 74) +
            T(160, 112, "2 Rinse the|mouth", 12) +
            C(262, 74, 22, "#e3e9ee", "#8a9aa8") +
            DR(262, 74) +
            T(262, 112, "3 Water into|the nose", 12) +
            B(70, 150, 180, 34, "#eaf2fd", "each one 3 times", 14, BL, 0, 1)
        ),
        "Step 1: wash both hands up to the wrists. Step 2: rinse your mouth. Step 3: sniff water into your nose and blow it out with your left hand. Do each one three times."
      ),
      ST(
        S(
          H("Steps 4 and 5", BL) +
            BODY(70, 36, ["head", "arms", "hands"]) +
            N(170, 60, 4, BL) +
            T(186, 57, "Wash the face 3 times:", 12, "#333", "start") +
            T(186, 73, "hairline to chin,", 12, "#333", "start") +
            T(186, 89, "ear to ear", 12, "#333", "start") +
            N(170, 122, 5, BL) +
            T(186, 119, "Wash the arms 3 times,", 12, "#333", "start") +
            T(186, 135, "up to and including", 12, "#333", "start") +
            T(186, 151, "the elbows. Right first.", 12, "#333", "start")
        ),
        "Step 4: wash your whole face three times, from the hairline to the chin and from ear to ear. Step 5: wash your arms up to and including the elbows three times, right arm first."
      ),
      ST(
        S(
          H("Steps 6 and 7", BL) +
            BODY(70, 36, ["head", "ears"]) +
            N(170, 70, 6, BL) +
            T(186, 67, "Wipe the head once", 12, "#333", "start") +
            T(186, 83, "with wet hands", 12, "#333", "start") +
            N(170, 126, 7, BL) +
            T(186, 123, "Wipe the ears:", 12, "#333", "start") +
            T(186, 139, "inside: first finger,", 12, "#333", "start") +
            T(186, 155, "behind: thumb", 12, "#333", "start")
        ),
        "Step 6: wipe your head once with wet hands. Step 7: wipe your ears, the inside with your first finger and the back with your thumb."
      ),
      ST(
        S(
          H("Step 8", BL) +
            BODY(70, 36, ["feet"]) +
            N(170, 70, 8, BL) +
            T(186, 67, "Wash the feet 3 times,", 12, "#333", "start") +
            T(186, 83, "up to and including", 12, "#333", "start") +
            T(186, 99, "the ankles. Right first.", 12, "#333", "start") +
            B(
              166,
              124,
              146,
              58,
              "#fff1d6",
              "4 fard (Hanafi):|face, arms, wiping|the head, feet",
              11
            )
        ),
        "Step 8: wash your feet up to and including the ankles three times, right foot first, and clean between the toes. In the Hanafi school, four parts are fard: face, arms, wiping the head and feet."
      ),
      ST(
        S(
          H("After Wudhu: the dua", BL) +
            B(
              10,
              42,
              300,
              62,
              "#eaf2fd",
              "Ash-hadu an la ilaha illallah,|wa ash-hadu anna Muhammadan|abduhu wa rasuluh",
              13,
              BL,
              0,
              1
            ) +
            B(
              10,
              112,
              300,
              44,
              "#e8f6ef",
              "I bear witness that there is no god but Allah, and that|Muhammad is His servant and messenger.",
              11
            ) +
            T(
              160,
              180,
              "8 gates of Paradise open (Sahih Muslim)",
              13,
              "#2e9e5b",
              "middle",
              1
            )
        ),
        "After Wudhu say: Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan abduhu wa rasuluh. The Prophet ﷺ said the eight gates of Paradise open for the one who says it (Sahih Muslim). Learn the other duas from your book."
      ),
    ],
    g: [
      "order",
      "Put the steps of Wudhu in order.",
      [
        "Say Bismillah",
        "Wash hands",
        "Rinse mouth",
        "Water into nose",
        "Wash face",
        "Wash arms",
        "Wipe head",
        "Wipe ears",
        "Wash feet",
      ],
    ],
    src: [
      [
        "The dua after Wudhu (Sahih Muslim 234)",
        "https://sunnah.com/muslim:234a",
        "Sunnah.com",
      ],
    ],
  };

  L["How to offer Salah: stages, duas and Dua of Witr"] = {
    steps: [
      ST(
        S(
          H("One rak'ah, part 1", PU) +
            R(0, 150, 320, 4, "#bbb", 0) +
            FG("takbir", 40, 150) +
            FG("stand", 114, 150) +
            FG("ruku", 174, 150) +
            FG("up", 276, 150) +
            T(40, 172, "1 Takbir|Allahu Akbar", 11) +
            T(114, 172, "2 Qiyam|standing", 11) +
            T(196, 172, "3 Ruku|bowing", 11) +
            T(276, 172, "4 Qawmah|stand up", 11)
        ),
        "One rak'ah, part 1: (1) raise your hands and say Allahu Akbar, (2) stand and recite, (3) bow in ruku, (4) stand up straight again (qawmah)."
      ),
      ST(
        S(
          H("One rak'ah, part 2", PU) +
            R(0, 150, 320, 4, "#bbb", 0) +
            FG("sujud", 34, 150) +
            FG("sit", 126, 150) +
            FG("sujud", 196, 150) +
            FG("sit", 286, 150) +
            T(46, 172, "5 Sujud", 11) +
            T(126, 172, "6 Jalsah|sit", 11) +
            T(210, 172, "7 Sujud|again", 11) +
            T(282, 172, "8 Sitting,|then salam", 11)
        ),
        "Part 2: (5) go down to sujud, (6) sit up (jalsah), (7) do the second sujud. After the last rak'ah, (8) sit for At-Tahiyyat, Durood and dua, then give salam to the right and left."
      ),
      ST(
        S(
          H("Words while standing", PU) +
            N(22, 52, 1, PU) +
            T(38, 57, "Allahu Akbar", 13, "#333", "start", 1) +
            N(22, 82, 2, PU) +
            T(38, 87, "Thana: Subhanakallahumma...", 13, "#333", "start") +
            N(22, 112, 3, PU) +
            T(
              38,
              117,
              "A'udhu billahi minash-shaytanir-rajim",
              12,
              "#333",
              "start"
            ) +
            N(22, 142, 4, PU) +
            T(38, 147, "Bismillahir-Rahmanir-Rahim", 12, "#333", "start") +
            N(22, 172, 5, PU) +
            T(38, 177, "Al-Fatihah, then a surah", 13, "#333", "start", 1)
        ),
        "Words while standing: Allahu Akbar, then the Thana (Subhanakallahumma...), then A'udhu billahi minash-shaytanir-rajim and Bismillah, then Surah Al-Fatihah and another surah. In the 3rd and 4th rak'ahs of a fard prayer, only Al-Fatihah."
      ),
      ST(
        S(
          H("Words in ruku and sujud", PU) +
            B(
              10,
              42,
              300,
              42,
              "#f3e8fb",
              "Ruku: Subhana Rabbiyal Azim (x3)|Glory be to my Lord, the Great",
              12
            ) +
            B(
              10,
              92,
              300,
              42,
              "#eaf2fd",
              "Standing up: Sami Allahu liman hamidah|Rabbana lakal hamd",
              12
            ) +
            B(
              10,
              142,
              300,
              42,
              "#e8f6ef",
              "Sujud: Subhana Rabbiyal A'la (x3)|Glory be to my Lord, the Most High",
              12
            )
        ),
        "In ruku say Subhana Rabbiyal Azim (Glory be to my Lord, the Great). Standing up say Sami Allahu liman hamidah, Rabbana lakal hamd. In sujud say Subhana Rabbiyal A'la (Glory be to my Lord, the Most High)."
      ),
      ST(
        S(
          H("The last sitting", PU) +
            FG("sit", 36, 140) +
            N(90, 54, 1, PU) +
            T(106, 59, "At-Tahiyyat (Tashahhud)", 13, "#333", "start") +
            N(90, 88, 2, PU) +
            T(106, 93, "Durood Ibrahim", 13, "#333", "start") +
            N(90, 122, 3, PU) +
            T(106, 127, "A short dua", 13, "#333", "start") +
            N(90, 156, 4, PU) +
            T(106, 155, "Assalamu alaikum", 12, "#333", "start") +
            T(106, 171, "wa rahmatullah: right, then left", 12, "#333", "start")
        ),
        "In the last sitting read At-Tahiyyat, then the Durood Ibrahim, then a short dua. Finish by turning your face to the right and then the left, saying Assalamu alaikum wa rahmatullah each time."
      ),
      ST(
        S(
          H("Witr: 3 rak'ahs after Isha (Hanafi)", PU) +
            B(10, 46, 90, 46, "#eaf2fd", "Rak'ah 1", 13) +
            B(115, 46, 90, 46, "#eaf2fd", "Rak'ah 2|then sit", 12) +
            B(220, 46, 90, 46, "#f3e8fb", "Rak'ah 3", 13, PU, 0, 1) +
            N(30, 120, 1, PU) +
            T(
              46,
              125,
              "In rak'ah 3, after Al-Fatihah and a surah,",
              12,
              "#333",
              "start"
            ) +
            N(30, 148, 2, PU) +
            T(
              46,
              153,
              "raise hands and say Allahu Akbar,",
              12,
              "#333",
              "start"
            ) +
            N(30, 176, 3, PU) +
            T(46, 181, "read Dua Qunut, then go to ruku", 12, "#333", "start")
        ),
        "Witr (Hanafi way) has 3 rak'ahs after Isha. In the 3rd rak'ah, after Al-Fatihah and a surah, raise your hands saying Allahu Akbar, read Dua Qunut, then go to ruku. Learn the Qunut words from your book."
      ),
    ],
    g: [
      "order",
      "Put one rak'ah in order.",
      [
        "Qiyam (standing)",
        "Ruku (bowing)",
        "Qawmah (standing up)",
        "First sujud",
        "Jalsah (sitting)",
        "Second sujud",
      ],
    ],
  };

  L["Daily duas 12, 13, 15, 16, 18, 19, 20, 21"] = {
    steps: [
      ST(
        S(
          H("Step 1: meaning first", OR) +
            R(30, 46, 260, 90, "#fff", 10, "#e67e22") +
            T(160, 74, "What does this dua ask for?", 13, OR, "middle", 1) +
            T(160, 98, "When do we say it?", 13, OR, "middle", 1) +
            T(160, 122, "Read the English meaning.", 13, "#333") +
            T(160, 172, "Understand it before you learn the words", 12, "#555")
        ),
        "Step 1: before learning the Arabic, read the English meaning. Ask: what does this dua ask Allah for, and when do we say it? A dua you understand is easier to remember."
      ),
      ST(
        S(
          H("Step 2: small parts", OR) +
            B(10, 50, 90, 40, "#eaf2fd", "part 1", 14) +
            T(105, 76, "+", 20, OR, "middle", 1) +
            B(115, 50, 90, 40, "#f3e8fb", "part 2", 14) +
            T(210, 76, "+", 20, OR, "middle", 1) +
            B(220, 50, 90, 40, "#e8f6ef", "part 3", 14) +
            A(160, 100, 160, 122, OR) +
            B(60, 126, 200, 40, "#fff1d6", "the whole dua", 15, OR, 0, 1) +
            T(160, 188, "listen and repeat each part 3 times", 12, "#555")
        ),
        "Step 2: split the Arabic into small parts of two or three words. Listen to each part (your teacher, a parent or an audio) and repeat it three times, then join the parts together."
      ),
      ST(
        S(
          H("Step 3: two duas a week", OR) +
            (function () {
              var w = ["Week 1", "Week 2", "Week 3", "Week 4"],
                d = [
                  [12, 13],
                  [15, 16],
                  [18, 19],
                  [20, 21],
                ],
                o = "";
              for (var i = 0; i < 4; i++) {
                var x = 10 + i * 77;
                o +=
                  B(x, 44, 70, 30, "#eaf2fd", w[i], 12) +
                  B(x, 80, 70, 40, "#fff1d6", "Dua " + d[i][0], 13) +
                  B(x, 126, 70, 40, "#fff1d6", "Dua " + d[i][1], 13);
              }
              return o;
            })() +
            T(160, 188, "say each one at its real time, every day", 12, "#555")
        ),
        "Step 3: learn two duas each week: 12 and 13, then 15 and 16, then 18 and 19, then 20 and 21. Say each dua at its real time every day, like before sleeping or after eating."
      ),
      ST(
        S(
          H("Step 4: test yourself", OR) +
            R(30, 46, 120, 90, "#fff1d6", 8) +
            R(30, 46, 120, 90, "#999", 8) +
            T(90, 96, "cover it", 14, "#fff", "middle", 1) +
            A(160, 90, 186, 90, OR) +
            B(196, 56, 110, 64, "#e8f6ef", "say it to|a parent", 14) +
            TK(250, 140) +
            T(160, 180, "tick it in the app when you know it", 12, "#555")
        ),
        "Step 4: cover the book and say the dua to a parent. If you get it right, tick it. Say it again after a few days so you never forget it."
      ),
    ],
    g: [
      "order",
      "Put the steps for learning a dua in order.",
      [
        "Read the meaning",
        "Listen to the Arabic",
        "Repeat small parts",
        "Join the parts",
        "Say it at its time every day",
      ],
    ],
  };

  L["Halal and haram lists"] = {
    steps: [
      ST(
        S(
          H("Halal and haram", G) +
            C(84, 104, 46, "#e8f6ef", "#2e9e5b") +
            TK(84, 96) +
            T(84, 126, "HALAL", 15, "#2e9e5b", "middle", 1) +
            C(236, 104, 46, "#fde8e8", "#e74c3c") +
            XX(236, 96) +
            T(236, 126, "HARAM", 15, "#e74c3c", "middle", 1) +
            T(84, 172, "allowed", 14, "#2e9e5b", "middle", 1) +
            T(236, 172, "not allowed", 14, "#e74c3c", "middle", 1)
        ),
        "Halal means allowed by Allah. Haram means not allowed. Allah has given us many good things: most things are halal, and only a few are haram."
      ),
      ST(
        S(
          H("Halal food", G) +
            (function () {
              var n = [
                  "Fruits",
                  "Vegetables",
                  "Rice, bread|and dal",
                  "Milk and eggs",
                  "Fish",
                  "Meat slaughtered|in Allah's name",
                ],
                o = "";
              for (var i = 0; i < 6; i++) {
                var x = 8 + (i % 3) * 104,
                  y = 42 + Math.floor(i / 3) * 76;
                o += B(x, y, 96, 68, "#e8f6ef", n[i], 12) + TK(x + 84, y + 12);
              }
              return o;
            })()
        ),
        "Halal food: fruits, vegetables, rice, bread, dal, milk, eggs, fish, and meat from animals like cows, goats and chickens slaughtered in Allah's name."
      ),
      ST(
        S(
          H("Haram food and drink", RD) +
            (function () {
              var n = [
                  "Pork (pig meat)",
                  "Alcohol and|drugs",
                  "Blood",
                  "Dead animals|(not slaughtered)",
                  "Animals slaughtered|not for Allah",
                ],
                o = "";
              for (var i = 0; i < 5; i++) {
                var r = i < 3 ? 0 : 1,
                  w = r ? 124 : 96,
                  x = r ? 32 + (i - 3) * 132 : 8 + i * 104,
                  y = 42 + r * 76;
                o +=
                  B(x, y, w, 68, "#fde8e8", n[i], 12) + XX(x + w - 12, y + 12);
              }
              return o;
            })() +
            T(160, 194, "Surah Al-Ma'idah 5:3 and 5:90", 11, "#555")
        ),
        "Haram food and drink: pork, alcohol and drugs, blood, animals that died without being slaughtered, and animals slaughtered for something other than Allah (Surah Al-Ma'idah 5:3 and 5:90)."
      ),
      ST(
        S(
          H("Halal and haram actions", G) +
            B(10, 42, 145, 28, "#2e9e5b", "Halal and good", 13, "#fff", 0, 1) +
            B(165, 42, 145, 28, RD, "Haram", 13, "#fff", 0, 1) +
            B(10, 76, 145, 28, "#e8f6ef", "Telling the truth", 12) +
            B(10, 110, 145, 28, "#e8f6ef", "Helping others", 12) +
            B(10, 144, 145, 28, "#e8f6ef", "Honest work", 12) +
            B(165, 76, 145, 28, "#fde8e8", "Lying", 12) +
            B(165, 110, 145, 28, "#fde8e8", "Stealing and cheating", 12) +
            B(165, 144, 145, 28, "#fde8e8", "Backbiting", 12) +
            T(160, 192, "check your book's lists too", 11, "#555")
        ),
        "Actions can be halal or haram too. Telling the truth, helping others and honest work are good. Lying, stealing, cheating and backbiting (saying bad things about someone behind their back) are haram."
      ),
      ST(
        S(
          H("Not sure? Leave it!", G) +
            P("M160 190V120M160 120L70 50M160 120L250 50", "#999", 8) +
            B(14, 40, 112, 40, "#e8f6ef", "clearly halal", 13) +
            TK(70, 100) +
            B(200, 40, 110, 40, "#fff1d6", "not sure?", 13) +
            T(255, 100, "leave it", 14, "#e67e22", "middle", 1) +
            B(176, 140, 138, 36, "#eaf2fd", "check the label", 12)
        ),
        "If you are not sure whether something is halal, leave it, or ask a grown-up. When shopping, check the label for a halal sign and for things like gelatin or alcohol."
      ),
    ],
    g: [
      "sort",
      "Halal or haram?",
      ["Halal", "Haram"],
      [
        ["Apple", 0],
        ["Fish", 0],
        ["Rice and dal", 0],
        ["Telling the truth", 0],
        ["Pork", 1],
        ["Alcohol", 1],
        ["Stealing", 1],
        ["Lying", 1],
      ],
    ],
  };

  L["Forty Hadith: hadith 7 and 11"] = {
    steps: [
      ST(
        S(
          H("Which collection?", BL) +
            R(40, 46, 64, 100, "#3a7bd5", 4) +
            R(110, 46, 64, 100, "#8e44ad", 4) +
            R(180, 46, 64, 100, "#2e9e5b", 4) +
            R(250, 46, 40, 100, "#e67e22", 4) +
            T(72, 100, "40", 18, "#fff", "middle", 1) +
            T(142, 100, "40", 18, "#fff", "middle", 1) +
            T(212, 100, "40", 18, "#fff", "middle", 1) +
            B(
              20,
              156,
              280,
              34,
              "#fff1d6",
              "Is your book Imam Nawawi's Forty Hadith?",
              12
            )
        ),
        "There are different collections of forty hadith, and they are numbered differently. The next two pictures are for Imam Nawawi's Forty Hadith. If your book is different, use its hadith 7 and 11."
      ),
      ST(
        S(
          H("Nawawi 7: sincere advice", BL) +
            C(160, 108, 34, "#3a7bd5") +
            T(160, 104, "sincere", 13, "#fff", "middle", 1) +
            T(160, 120, "advice", 13, "#fff", "middle", 1) +
            B(10, 44, 96, 30, "#eaf2fd", "to Allah", 12) +
            B(214, 44, 96, 30, "#eaf2fd", "to His Book", 12) +
            B(10, 132, 110, 30, "#eaf2fd", "to His Messenger", 12) +
            B(200, 132, 110, 30, "#eaf2fd", "to Muslim leaders", 12) +
            B(90, 166, 140, 28, "#eaf2fd", "to all Muslims", 12) +
            P(
              "M128 92L104 72M192 92L216 72M132 126L118 136M188 126L204 136M160 142V164",
              "#3a7bd5",
              3
            )
        ),
        "If your book uses Imam Nawawi's collection: Hadith 7 says 'The religion is sincere advice (naseehah)': to Allah, His Book, His Messenger, the leaders of the Muslims and all Muslims. Narrated by Tamim ad-Dari (RA), Sahih Muslim."
      ),
      ST(
        S(
          H("Nawawi 11: leave the doubtful", BL) +
            P("M160 190V130M160 130L80 60M160 130L240 60", "#bbb", 10) +
            B(20, 40, 120, 36, "#fff1d6", "makes you doubt", 12) +
            T(80, 96, "?", 28, "#e67e22", "middle", 1) +
            B(180, 40, 120, 36, "#e8f6ef", "clear and sure", 12) +
            TK(240, 96) +
            B(
              10,
              150,
              130,
              40,
              "#eaf2fd",
              "al-Hasan ibn Ali (RA)|grandson of the Prophet ﷺ",
              10
            ) +
            T(240, 170, "(At-Tirmidhi)", 12, "#555")
        ),
        "If your book uses Imam Nawawi's collection: Hadith 11 says 'Leave what makes you doubt for what does not make you doubt.' It was narrated by al-Hasan ibn Ali (RA), the Prophet's ﷺ grandson (At-Tirmidhi and An-Nasa'i)."
      ),
      ST(
        S(
          H("How to learn a hadith", BL) +
            N(22, 54, 1, BL) +
            T(38, 59, "Who narrated it? (name + RA)", 12, "#333", "start") +
            N(22, 86, 2, BL) +
            T(
              38,
              91,
              "What does it mean? Say it in your own words",
              12,
              "#333",
              "start"
            ) +
            N(22, 118, 3, BL) +
            T(38, 123, "Learn the Arabic in small parts", 12, "#333", "start") +
            N(22, 150, 4, BL) +
            T(38, 155, "Where is it from? (book name)", 12, "#333", "start") +
            N(22, 182, 5, BL) +
            T(38, 187, "One thing I will do because of it", 12, "#333", "start")
        ),
        "To learn a hadith: know who narrated it, say its meaning in your own words, learn the Arabic in small parts, remember which book it is from, and choose one thing you will do because of it."
      ),
    ],
    src: [
      [
        "Nawawi's Forty Hadith: hadith 7",
        "https://sunnah.com/nawawi40:7",
        "Sunnah.com",
      ],
      [
        "Nawawi's Forty Hadith: hadith 11",
        "https://sunnah.com/nawawi40:11",
        "Sunnah.com",
      ],
    ],
  };

  L["Sirah: questions 26 to 45 and 63 to 66"] = {
    steps: [
      ST(
        S(
          H("The Sirah on a timeline", OR) +
            P("M14 112H306", "#e67e22", 4) +
            (function () {
              var p = [
                  [44, "Born in|Makkah", "about 570 CE", 1],
                  [102, "First|revelation", "age 40, Cave Hira", 0],
                  [160, "Hijrah to|Madinah", "622 CE", 1],
                  [218, "Makkah|opened", "8 AH", 0],
                  [276, "Passed away|in Madinah", "11 AH, age 63", 1],
                ],
                o = "";
              for (var i = 0; i < 5; i++) {
                var q = p[i],
                  x = q[0];
                o += C(x, 112, 8, "#e67e22");
                o += q[3]
                  ? T(x, 58, q[1], 12, "#333", "middle", 1) +
                    T(x, 92, q[2], 11, "#555")
                  : T(x, 136, q[1], 12, "#333", "middle", 1) +
                    T(x, 170, q[2], 11, "#555");
              }
              return o;
            })()
        ),
        "A big timeline of the Prophet's ﷺ life: born in Makkah (about 570 CE), first revelation at age 40 in the Cave of Hira, the Hijrah to Madinah (622 CE), Makkah opened (8 AH), passed away in Madinah (11 AH), aged 63."
      ),
      ST(
        S(
          H("Two cities of the Sirah", OR) +
            R(0, 32, 320, 168, "#f6ead2", 0) +
            KA(40, 120, 1) +
            T(57, 172, "Makkah", 15, "#333", "middle", 1) +
            T(57, 190, "Kaaba, Cave Hira", 11, "#555") +
            P(
              "M240 120h40v32h-40ZM252 120q8-20 16 0",
              "#2e9e5b",
              3,
              "#e8f6ef"
            ) +
            T(260, 172, "Madinah", 15, "#333", "middle", 1) +
            T(260, 190, "Masjid an-Nabawi", 11, "#555") +
            P("M90 120Q160 50 232 120", "#c0392b", 3, "none") +
            T(160, 72, "Hijrah", 14, "#c0392b", "middle", 1)
        ),
        "Most Sirah answers happen in two cities. Makkah: the Kaaba and the Cave of Hira. Madinah: the Prophet's ﷺ Masjid (Masjid an-Nabawi). When you learn an answer, ask: did this happen in Makkah or Madinah?"
      ),
      ST(
        S(
          H("24 questions in 6 days", OR) +
            (function () {
              var g = ["26-29", "30-33", "34-37", "38-41", "42-45", "63-66"],
                o = "";
              for (var i = 0; i < 6; i++) {
                var x = 8 + (i % 3) * 104,
                  y = 44 + Math.floor(i / 3) * 68;
                o += B(
                  x,
                  y,
                  96,
                  58,
                  "#fff1d6",
                  "Day " + (i + 1) + "|Q " + g[i],
                  13
                );
              }
              return o;
            })() +
            T(
              160,
              190,
              "4 questions a day, then test on day 7",
              12,
              "#e67e22",
              "middle",
              1
            )
        ),
        "Questions 26 to 45 and 63 to 66 make 24 questions. Learn 4 a day: in 6 days you finish them all. On day 7, test yourself on all 24."
      ),
      ST(
        S(
          H("Colour the key words", OR) +
            B(10, 44, 145, 36, "#eaf2fd", "WHO? a name", 13) +
            B(165, 44, 145, 36, "#e8f6ef", "WHERE? a place", 13) +
            B(10, 90, 145, 36, "#fff1d6", "WHEN? a year or age", 13) +
            B(165, 90, 145, 36, "#fde8e8", "WHAT? what happened", 13) +
            B(
              10,
              140,
              300,
              48,
              "#f3e8fb",
              "Wrong answers go in a pile:|test them again tomorrow",
              12
            )
        ),
        "In each answer, colour the key words: who (a name), where (a place), when (a year or age), what happened. Put the cards you got wrong in a pile and test them again the next day."
      ),
    ],
  };

  L["Cleanliness in Islam: hadith 1 and 2"] = {
    steps: [
      ST(
        S(
          H("My hadith card", G) +
            R(20, 42, 280, 140, "#fff", 10, "#2e9e5b") +
            T(36, 66, "Hadith 1 (from my book)", 13, G, "start", 1) +
            T(
              36,
              90,
              "Who said / narrated it: ............",
              12,
              "#555",
              "start"
            ) +
            T(
              36,
              112,
              "Meaning in my words: ............",
              12,
              "#555",
              "start"
            ) +
            T(36, 134, "Book it is from: ............", 12, "#555", "start") +
            T(36, 156, "What I will do: ............", 12, "#555", "start")
        ),
        "Make a card for each hadith in your book. Write who narrated it, its meaning in your own words, which book it is from, and one thing you will do because of it. Make one card for hadith 1 and one for hadith 2."
      ),
      ST(
        S(
          H("Learn the Arabic in parts", G) +
            B(10, 52, 90, 40, "#e8f6ef", "part 1", 14) +
            B(115, 52, 90, 40, "#e8f6ef", "part 2", 14) +
            B(220, 52, 90, 40, "#e8f6ef", "part 3", 14) +
            A(160, 102, 160, 124, G) +
            B(
              50,
              128,
              220,
              40,
              "#2e9e5b",
              "the whole hadith",
              15,
              "#fff",
              0,
              1
            ) +
            T(160, 190, "say each part 3 times", 12, "#555")
        ),
        "Split the Arabic of each hadith into small parts. Say each part three times, then join them. Learn the meaning first so the words make sense."
      ),
      ST(
        S(
          H("Live it every day", G) +
            (function () {
              var d = ["S", "M", "T", "W", "T", "F", "S"],
                o = "";
              for (var i = 0; i < 7; i++) {
                var x = 14 + i * 43;
                o +=
                  B(x, 48, 36, 30, "#eaf2fd", d[i], 13) +
                  R(x + 6, 88, 24, 24, "#fff", 5, "#2e9e5b");
                if (i < 4) o += TK(x + 18, 100);
              }
              return o;
            })() +
            B(
              20,
              130,
              280,
              50,
              "#fff1d6",
              "Each day: say both hadith once,|and do one clean action",
              13
            )
        ),
        "Say both hadith once every day for a week, and do one clean action each day, like washing your hands well or tidying your room. Tick each day you do it."
      ),
    ],
  };

  window.PICS = Object.assign(window.PICS || {}, L);
})();
