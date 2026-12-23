// Picture lessons: Islamic Studies and Islamic practical guide.
// No people's faces are drawn: only objects, places, maps, hands and plain stick figures.
// Round 2: SMIL animation (fade in, slide, grow), Dhaka touches, and Moni the owl beside
// objects, calendars, maps and charts only (never in prayer, wudu or Hajj scenes).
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
  // ---- animation helpers (SMIL; every animation ends frozen on the final picture) ----
  function AT(b, d) {
    return ' begin="' + b + 's" dur="' + (d || 0.4) + 's" fill="freeze"';
  }
  // fade in at time b
  function F(b, s, d) {
    return (
      '<g opacity="0">' +
      s +
      '<animate attributeName="opacity" from="0" to="1"' +
      AT(b, d) +
      "/></g>"
    );
  }
  // fade to a lower opacity at time b
  function DIM(b, s, to) {
    return (
      "<g>" +
      s +
      '<animate attributeName="opacity" from="1" to="' +
      (to == null ? 0 : to) +
      '"' +
      AT(b, 0.5) +
      "/></g>"
    );
  }
  // slide in (hidden) from an offset to its place
  function SL(b, dx, dy, s, d) {
    return (
      '<g opacity="0" transform="translate(' +
      dx +
      "," +
      dy +
      ')">' +
      s +
      '<animate attributeName="opacity" from="0" to="1"' +
      AT(b, 0.3) +
      '/><animateTransform attributeName="transform" type="translate" from="' +
      dx +
      " " +
      dy +
      '" to="0 0"' +
      AT(b, d || 0.8) +
      "/></g>"
    );
  }
  // visible at an offset, then moves home (messy -> tidy)
  function MVI(b, dx, dy, s, d) {
    return (
      '<g transform="translate(' +
      dx +
      "," +
      dy +
      ')">' +
      s +
      '<animateTransform attributeName="transform" type="translate" from="' +
      dx +
      " " +
      dy +
      '" to="0 0"' +
      AT(b, d || 0.8) +
      "/></g>"
    );
  }
  // starts in place, then moves by (dx,dy)
  function MV(b, dx, dy, s, d) {
    return (
      "<g>" +
      s +
      '<animateTransform attributeName="transform" type="translate" from="0 0" to="' +
      dx +
      " " +
      dy +
      '"' +
      AT(b, d || 1) +
      "/></g>"
    );
  }
  // path of moves: list of "dx dy" values, starting at the first
  function MP(b, d, v, s) {
    return (
      '<g transform="translate(' +
      v.split(";")[0].replace(" ", ",") +
      ')">' +
      s +
      '<animateTransform attributeName="transform" type="translate" values="' +
      v +
      '"' +
      AT(b, d) +
      "/></g>"
    );
  }
  // pop: grows from small around (cx,cy)
  function POP(b, cx, cy, s) {
    return (
      '<g opacity="0" transform="translate(' +
      cx +
      "," +
      cy +
      ')"><animate attributeName="opacity" from="0" to="1"' +
      AT(b, 0.3) +
      '/><g transform="scale(0.3)"><animateTransform attributeName="transform" type="scale" from="0.3" to="1"' +
      AT(b, 0.5) +
      '/><g transform="translate(' +
      -cx +
      "," +
      -cy +
      ')">' +
      s +
      "</g></g></g>"
    );
  }
  // shown only between times on and off (on=0: shown from the start; off=0: stays)
  function SW(s, on, off) {
    return (
      '<g opacity="' +
      (on ? 0 : 1) +
      '">' +
      s +
      (on ? '<set attributeName="opacity" to="1" begin="' + on + 's"/>' : "") +
      (off
        ? '<set attributeName="opacity" to="0" begin="' + off + 's"/>'
        : "") +
      "</g>"
    );
  }
  // a bar that grows: to the right (v false) or upwards (v true)
  function GR(b, x, y, w, h, f, d, v, rx) {
    rx = rx == null ? 5 : rx;
    if (v)
      return (
        '<rect x="' +
        x +
        '" y="' +
        (y + h) +
        '" width="' +
        w +
        '" height="0" rx="' +
        rx +
        '" fill="' +
        f +
        '"><animate attributeName="y" from="' +
        (y + h) +
        '" to="' +
        y +
        '"' +
        AT(b, d) +
        '/><animate attributeName="height" from="0" to="' +
        h +
        '"' +
        AT(b, d) +
        "/></rect>"
      );
    return (
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="0" height="' +
      h +
      '" rx="' +
      rx +
      '" fill="' +
      f +
      '"><animate attributeName="width" from="0" to="' +
      w +
      '"' +
      AT(b, d) +
      "/></rect>"
    );
  }
  // Moni the owl guide (about 50 x 60 at scale 1)
  function MONI(x, y, s) {
    return (
      '<g transform="translate(' +
      x +
      "," +
      y +
      ")" +
      (s && s != 1 ? " scale(" + s + ")" : "") +
      '"><polygon points="6,14 12,2 18,12" fill="#8d6e63"/><polygon points="44,14 38,2 32,12" fill="#8d6e63"/><ellipse cx="25" cy="32" rx="22" ry="24" fill="#8d6e63"/><ellipse cx="25" cy="38" rx="14" ry="15" fill="#ffe0b2"/><circle cx="16" cy="24" r="9" fill="#fff" stroke="#5d4037" stroke-width="2"/><circle cx="34" cy="24" r="9" fill="#fff" stroke="#5d4037" stroke-width="2"/><circle cx="17" cy="25" r="4" fill="#263238"/><circle cx="33" cy="25" r="4" fill="#263238"/><polygon points="21,31 29,31 25,37" fill="#ffb300"/><path d="M15 55 l-3 4 M35 55 l3 4" stroke="#ffb300" stroke-width="3"/></g>'
    );
  }
  // speech bubble with a tail pointing at (px,py)
  function BUB(x, y, w, h, s, px, py, z) {
    z = z || 12;
    var cx = x + w / 2,
      cy = y + h / 2,
      a,
      b,
      tx;
    if (px > x + w) {
      a = [x + w - 2, cy - 6];
      b = [x + w - 2, cy + 6];
    } else if (px < x) {
      a = [x + 2, cy - 6];
      b = [x + 2, cy + 6];
    } else {
      tx = Math.max(x + 14, Math.min(x + w - 14, px));
      if (py > y + h) {
        a = [tx - 6, y + h - 2];
        b = [tx + 6, y + h - 2];
      } else {
        a = [tx - 6, y + 2];
        b = [tx + 6, y + 2];
      }
    }
    var n = String(s).split("|").length;
    return (
      R(x, y, w, h, "#fff", 10, "#37474f") +
      '<polygon points="' +
      a.join(",") +
      " " +
      px +
      "," +
      py +
      " " +
      b.join(",") +
      '" fill="#fff"/>' +
      P(
        "M" + a.join(" ") + "L" + px + " " + py + "L" + b.join(" "),
        "#37474f",
        2
      ) +
      T(
        cx,
        Math.round(cy - (n - 1) * z * 0.575 + z * 0.36),
        s,
        z,
        "#263238",
        "middle",
        1
      )
    );
  }
  // Dhaka at night: buildings and a masjid
  function CITY(x0, x1, g, c) {
    c = c || "#2b2f4a";
    var Hs = [30, 46, 22, 54, 34, 26, 48, 30, 40, 24],
      Ws = [18, 14, 22, 12, 20, 16, 14, 22, 16, 18],
      o = "",
      x = x0,
      i = 0;
    while (x < x1 - 4) {
      var w = Math.min(Ws[i % 10], x1 - x),
        h = Hs[i % 10];
      o += R(x, g - h, w, h, c, 1);
      if (h > 28 && w > 12)
        o +=
          R(x + 3, g - h + 6, 4, 4, "#ffd54f", 0) +
          R(x + w - 7, g - h + 15, 4, 4, "#ffd54f", 0);
      x += w + 2;
      i++;
    }
    return o;
  }
  function MASJID(x, g, c) {
    c = c || "#2b2f4a";
    return (
      R(x, g - 18, 30, 18, c, 0) +
      '<path d="M' +
      (x + 3) +
      " " +
      (g - 18) +
      "Q" +
      (x + 15) +
      " " +
      (g - 40) +
      " " +
      (x + 27) +
      " " +
      (g - 18) +
      'Z" fill="' +
      c +
      '"/>' +
      R(x + 34, g - 46, 6, 46, c, 0) +
      C(x + 37, g - 48, 4, c)
    );
  }
  // a plate of dates and a glass of water (iftar)
  function PLATE(x, y, ng) {
    return (
      '<ellipse cx="' +
      x +
      '" cy="' +
      y +
      '" rx="20" ry="6" fill="#fff" stroke="#b0a090" stroke-width="2"/>' +
      '<ellipse cx="' +
      (x - 8) +
      '" cy="' +
      (y - 4) +
      '" rx="5" ry="3.2" fill="#6d3b1f"/><ellipse cx="' +
      x +
      '" cy="' +
      (y - 6) +
      '" rx="5" ry="3.2" fill="#7b4424"/><ellipse cx="' +
      (x + 8) +
      '" cy="' +
      (y - 4) +
      '" rx="5" ry="3.2" fill="#6d3b1f"/>' +
      (ng ? "" : R(x + 24, y - 16, 10, 18, "#cfe9fb", 2, "#8aaabb"))
    );
  }
  function BAG(x, y) {
    return (
      '<path d="M' +
      x +
      " " +
      (y + 4) +
      'h16l-2 16h-12Z" fill="#d9a066" stroke="#a0522d" stroke-width="1.5"/>' +
      P("M" + (x + 3) + " " + (y + 4) + "l5-4l5 4", "#a0522d", 1.5)
    );
  }
  // plain family figure, no face
  function PR(x, g, s, c) {
    s = s || 1;
    c = c || "#2c6e8f";
    var h = 50 * s;
    return (
      P(
        "M" +
          x +
          " " +
          (g - h) +
          "L" +
          x +
          " " +
          (g - h * 0.48) +
          "L" +
          (x - 7 * s) +
          " " +
          g +
          "M" +
          x +
          " " +
          (g - h * 0.48) +
          "L" +
          (x + 7 * s) +
          " " +
          g +
          "M" +
          x +
          " " +
          (g - h * 0.9) +
          "L" +
          (x - 10 * s) +
          " " +
          (g - h * 0.5) +
          "M" +
          x +
          " " +
          (g - h * 0.9) +
          "L" +
          (x + 10 * s) +
          " " +
          (g - h * 0.5),
        c,
        Math.max(2.5, 4 * s)
      ) + C(x, g - h - 8 * s, 8 * s, c)
    );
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
  // front body outline for wudu (grey); WP draws one part in colour on top
  var GY = "#e3e9ee",
    SG = "#8a9aa8";
  function BODY(x, y) {
    return (
      C(x - 15, y + 16, 4, GY, SG) +
      C(x + 15, y + 16, 4, GY, SG) +
      C(x, y + 16, 13, GY, SG) +
      R(x - 17, y + 34, 34, 58, GY, 10, SG) +
      R(x - 30, y + 36, 10, 50, GY, 5, SG) +
      R(x + 20, y + 36, 10, 50, GY, 5, SG) +
      C(x - 25, y + 91, 6, GY, SG) +
      C(x + 25, y + 91, 6, GY, SG) +
      R(x - 15, y + 94, 13, 52, GY, 5, SG) +
      R(x + 2, y + 94, 13, 52, GY, 5, SG) +
      '<ellipse cx="' +
      (x - 10) +
      '" cy="' +
      (y + 150) +
      '" rx="10" ry="5" fill="' +
      GY +
      '" stroke="' +
      SG +
      '" stroke-width="2"/>' +
      '<ellipse cx="' +
      (x + 10) +
      '" cy="' +
      (y + 150) +
      '" rx="10" ry="5" fill="' +
      GY +
      '" stroke="' +
      SG +
      '" stroke-width="2"/>'
    );
  }
  // parts: rh/lh hands, face, ra/la arms with hands, top (wiping the head), ears, rf/lf feet. Front view: the body's right is on OUR left.
  function WP(x, y, p, c) {
    c = c || "#4aa3df";
    if (p == "rh") return C(x - 25, y + 91, 6, c, SG);
    if (p == "lh") return C(x + 25, y + 91, 6, c, SG);
    if (p == "face") return C(x, y + 16, 13, c, SG);
    if (p == "ra")
      return R(x - 30, y + 36, 10, 50, c, 5, SG) + C(x - 25, y + 91, 6, c, SG);
    if (p == "la")
      return R(x + 20, y + 36, 10, 50, c, 5, SG) + C(x + 25, y + 91, 6, c, SG);
    if (p == "top")
      return (
        '<path d="M' +
        (x - 13) +
        " " +
        (y + 12) +
        "A13 13 0 0 1 " +
        (x + 13) +
        " " +
        (y + 12) +
        'Z" fill="' +
        (c == "#4aa3df" ? "#1f6fb2" : c) +
        '" stroke="' +
        SG +
        '" stroke-width="2"/>'
      );
    if (p == "ears")
      return C(x - 15, y + 16, 4, c, SG) + C(x + 15, y + 16, 4, c, SG);
    if (p == "rf")
      return (
        '<ellipse cx="' +
        (x - 10) +
        '" cy="' +
        (y + 150) +
        '" rx="10" ry="5" fill="' +
        c +
        '" stroke="' +
        SG +
        '" stroke-width="2"/>'
      );
    if (p == "lf")
      return (
        '<ellipse cx="' +
        (x + 10) +
        '" cy="' +
        (y + 150) +
        '" rx="10" ry="5" fill="' +
        c +
        '" stroke="' +
        SG +
        '" stroke-width="2"/>'
      );
    return "";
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
            R(36, 156, 248, 8, "#a08660", 2) +
            (function () {
              var o = "",
                n = ["Shahadah", "Salah", "Zakah", "Sawm", "Hajj"];
              for (var i = 0; i < 5; i++) {
                var cx = 64 + i * 48;
                o += SL(
                  0.3 + i * 0.45,
                  0,
                  30,
                  R(cx - 12, 76, 24, 80, i == 2 ? "#2e9e5b" : "#cdbb9c", 3) +
                    T(
                      cx,
                      178,
                      n[i],
                      12,
                      i == 2 ? "#2e9e5b" : "#555",
                      "middle",
                      i == 2
                    ),
                  0.6
                );
              }
              return o;
            })() +
            SL(
              2.8,
              0,
              -40,
              '<polygon points="36,74 160,40 284,74" fill="#f39c12"/>' +
                T(160, 66, "ISLAM", 15, "#fff", "middle", 1),
              0.7
            )
        ),
        "Zakah is one of the five pillars of Islam. Like posts holding up a roof, the five pillars hold up a Muslim's life: Shahadah, Salah, Zakah, Sawm (fasting) and Hajj."
      ),
      ST(
        S(
          H("Who pays Zakah?", G) +
            F(0.3, B(30, 44, 186, 36, "#e8f6ef", "A Muslim", 13) + TK(16, 62)) +
            F(
              1.2,
              B(
                30,
                88,
                186,
                42,
                "#e8f6ef",
                "whose savings are more|than the nisab (a set amount)",
                12
              ) + TK(16, 109)
            ) +
            F(
              2.6,
              B(
                30,
                138,
                186,
                42,
                "#e8f6ef",
                "and have stayed with them|for one whole Islamic year",
                12
              ) + TK(16, 159)
            ) +
            (function () {
              var p = [
                  [250, 150],
                  [272, 150],
                  [239, 134],
                  [261, 134],
                  [283, 134],
                  [250, 118],
                  [272, 118],
                  [261, 102],
                ],
                o = "";
              for (var i = 0; i < 8; i++)
                o += SL(
                  1.4 + i * 0.15,
                  0,
                  -20,
                  COIN(p[i][0], p[i][1], 14),
                  0.4
                );
              return o;
            })() +
            T(261, 80, "savings", 13, "#8a6d1a")
        ),
        "A Muslim pays Zakah when their savings are more than a set amount called the nisab, and they have kept them for one whole Islamic year. Your teacher can tell you how the nisab is worked out."
      ),
      ST(
        S(
          H("2.5% = 1 out of every 40", G) +
            (function () {
              var o =
                '<circle cx="22" cy="52" r="7.5" fill="none" stroke="#2e9e5b" stroke-width="1.5" stroke-dasharray="3 2"/>';
              for (var r = 0; r < 5; r++)
                for (var c = 0; c < 8; c++)
                  if (r || c) o += C(22 + c * 18, 52 + r * 18, 7.5, "#f5c542");
              return o;
            })() +
            T(85, 150, "40 coins: give 1", 14, "#2e9e5b", "middle", 1) +
            '<path d="M184 104h68l-9 38h-50Z" fill="#c8894a" stroke="#8b5a2b" stroke-width="2"/>' +
            P("M190 116h56M193 128h50", "#8b5a2b", 2) +
            T(218, 158, "Zakah basket", 12, "#8b5a2b", "middle", 1) +
            MP(
              0.8,
              1.4,
              "0 0;100 -14;196 50",
              C(22, 52, 7.5, "#2e9e5b", "#1f6f45")
            ) +
            F(2.6, B(8, 164, 150, 30, "#fff1d6", "4,000 taka gives 100", 12)) +
            F(
              3.2,
              B(162, 164, 150, 30, "#fff1d6", "40,000 taka gives 1,000", 12)
            ) +
            MONI(266, 46, 0.8) +
            F(4, BUB(178, 42, 80, 44, "Quick way:|divide by 40!", 266, 70, 11))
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
                o += POP(
                  0.3 + i * 0.35,
                  x + 36,
                  y + 30,
                  B(x, y, 72, 60, f[i], n[i], 12)
                );
              }
              return o;
            })() +
            F(
              3.4,
              R(5, 37, 152, 66, "none", 10, "#e74c3c") +
                T(160, 192, "Surah At-Tawbah 9:60", 12, "#555", "middle", 1)
            )
        ),
        "The Quran (Surah At-Tawbah, 9:60) names eight groups who can receive Zakah. The poor and the needy come first in the list."
      ),
      ST(
        S(
          H("Zakah = to purify and to grow", G) +
            COIN(50, 100, 22) +
            DIM(
              1.6,
              P("M38 88l6 6M58 108l6 6M60 86l-4 6", "#7a5c12", 3),
              0.15
            ) +
            T(50, 146, "greed", 13, "#7a5c12") +
            F(0.8, A(84, 100, 124, 100, G)) +
            F(
              1.2,
              COIN(160, 100, 22) +
                T(160, 146, "pure", 13, "#2e9e5b", "middle", 1)
            ) +
            F(1.7, P("M146 72l-6-8M160 68v-10M174 72l6-8", "#f39c12", 3)) +
            F(2.3, A(196, 100, 236, 100, G)) +
            R(252, 160, 36, 18, "#a0522d", 3) +
            GR(2.6, 268, 110, 4, 50, "#2e9e5b", 0.9, 1, 1) +
            POP(
              3.4,
              258,
              112,
              '<ellipse cx="258" cy="112" rx="12" ry="7" fill="#2e9e5b"/>'
            ) +
            POP(
              3.8,
              282,
              104,
              '<ellipse cx="282" cy="104" rx="12" ry="7" fill="#2e9e5b"/>'
            ) +
            F(4.3, T(270, 192, "grows", 13, "#2e9e5b", "middle", 1))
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
            DIM(1, MO(56, 64, 10, "#5a6fb0", "#fffaf0")) +
            P("M30 150Q160 10 290 150", "#f3d9a4", 2) +
            F(
              0.8,
              '<circle cx="0" cy="0" r="16" fill="#f7c948"><animateMotion path="M30 150Q160 10 290 150"' +
                AT(0.8, 3.6) +
                "/></circle>"
            ) +
            R(0, 150, 320, 50, "#e8f6ef", 0) +
            F(
              0.3,
              B(6, 158, 92, 36, "#eaf2fd", "Suhoor|before dawn", 12) +
                T(30, 142, "dawn: Fajr", 11, "#5a6fb0", "start", 1)
            ) +
            F(
              1.6,
              B(114, 158, 92, 36, "#fff1d6", "No food or drink|all day", 12) +
                T(160, 104, "fasting time", 13, "#b9770e", "middle", 1)
            ) +
            F(
              4.4,
              B(222, 158, 92, 36, "#fde8e8", "Iftar|at sunset", 12) +
                T(252, 108, "sunset: Maghrib", 11, "#c0392b", "middle", 1) +
                PLATE(214, 138)
            )
        ),
        "A fast starts at dawn (Fajr time) and ends at sunset (Maghrib time). We eat Suhoor before dawn and break the fast with Iftar at sunset. In Dhaka many families open the fast with dates and water."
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
            F(
              0.3,
              B(30, 74, 125, 34, "#fde8e8", "Eating on purpose", 12) +
                XX(18, 91)
            ) +
            F(
              0.9,
              B(30, 114, 125, 34, "#fde8e8", "Drinking on purpose", 12) +
                XX(18, 131)
            ) +
            F(
              1.6,
              B(
                185,
                74,
                125,
                34,
                "#e8f6ef",
                "Eating by mistake|because you forgot",
                11
              ) + TK(174, 91)
            ) +
            F(
              2.2,
              B(185, 114, 125, 34, "#e8f6ef", "Taking a bath", 12) +
                TK(174, 131)
            ) +
            F(
              2.8,
              B(185, 154, 125, 34, "#e8f6ef", "Sleeping", 12) + TK(174, 171)
            ) +
            F(
              3.5,
              MONI(10, 150, 0.8) +
                BUB(
                  58,
                  152,
                  102,
                  40,
                  "Forgot and ate?|Stop, carry on!",
                  52,
                  172,
                  11
                )
            )
        ),
        "Eating or drinking on purpose breaks the fast. If you forget and eat, stop as soon as you remember and carry on: most scholars, including the Hanafi school, say the fast is still fine."
      ),
      ST(
        S(
          H("Who does not have to fast?", BL) +
            F(0.3, B(8, 42, 96, 44, "#fde8e8", "Ill (sick)", 13)) +
            F(0.7, B(112, 42, 96, 44, "#eaf2fd", "Travelling", 13)) +
            F(
              1.1,
              B(216, 42, 96, 44, "#fff1d6", "Women at|certain times", 12)
            ) +
            F(
              1.8,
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
                )
            ) +
            F(
              2.8,
              B(
                8,
                150,
                148,
                42,
                "#f3e8fb",
                "Very old and weak:|feed a poor person",
                12
              )
            ) +
            F(
              3.5,
              B(
                164,
                150,
                148,
                42,
                "#f3e8fb",
                "Young children: not yet,|but they can practise",
                12
              )
            )
        ),
        "Allah made it easy. People who are ill or travelling may miss a fast and make it up later. Very old people who cannot fast feed a poor person instead. Young children do not have to fast, but they can practise."
      ),
      ST(
        S(
          H("Fasting is more than food", BL) +
            F(0.3, B(10, 44, 145, 64, "#fde8e8", "No lies, no bad words", 12)) +
            F(0.9, XX(82, 60)) +
            F(1.3, B(165, 44, 145, 64, "#fde8e8", "No fighting", 12)) +
            F(1.9, XX(237, 60)) +
            F(2.5, B(10, 118, 145, 64, "#e8f6ef", "Be kind and patient", 12)) +
            F(3.1, TK(82, 136)) +
            F(
              3.5,
              B(165, 118, 145, 64, "#e8f6ef", "Read Quran, give charity", 12)
            ) +
            F(4.1, TK(237, 136))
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
            F(0.3, B(14, 90, 84, 50, "#eaf2fd", "8|Sha'ban", 13)) +
            F(
              1,
              MO(104, 58, 11, "#f7c948") +
                T(104, 176, "new moon:|fasting starts", 11, "#555")
            ) +
            POP(
              1.6,
              160,
              115,
              B(110, 76, 100, 78, "#8e44ad", "9|RAMADAN", 16, "#fff", 0, 1) +
                T(160, 147, "29 or 30 days", 11, "#fff")
            ) +
            F(
              2.8,
              MO(216, 58, 11, "#f7c948") +
                T(216, 176, "new moon:|Eid ul Fitr", 11, "#555")
            ) +
            F(3.4, B(222, 90, 84, 50, "#fff1d6", "10|Shawwal", 13))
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
            F(0.3, P("M95 86h50M175 86h50", "#b08cc4", 3)) +
            F(0.6, P("M95 100h50M175 100h50", "#b08cc4", 3)) +
            F(0.9, P("M95 114h50M175 114h50", "#b08cc4", 3)) +
            F(1.4, P("M160 60v-18", "#f39c12", 3)) +
            F(1.7, P("M130 62l-8-14M190 62l8-14", "#f39c12", 3)) +
            F(
              2.3,
              T(160, 176, "Surah Al-Baqarah 2:185", 13, "#8e44ad", "middle", 1)
            )
        ),
        "Ramadan is special because the Quran was first sent down in this month (Surah Al-Baqarah 2:185). Muslims try to read more Quran in Ramadan."
      ),
      ST(
        S(
          H("The last ten nights", PU) +
            (function () {
              var o = "";
              for (var r = 0; r < 3; r++) {
                var row = T(
                  30,
                  66 + r * 28,
                  r * 10 + 1 + "-" + (r * 10 + 10),
                  11,
                  "#555"
                );
                for (var c = 0; c < 10; c++) {
                  var cell = R(
                    52 + c * 25,
                    50 + r * 28,
                    21,
                    21,
                    r == 2 ? "#2c3e7a" : "#e5dcef",
                    4
                  );
                  if (r == 2) o += F(1.4 + c * 0.15, cell, 0.3);
                  else row += cell;
                }
                o += r == 2 ? F(1.2, row) : F(0.3 + r * 0.5, row);
              }
              return o;
            })() +
            F(
              3,
              (function () {
                var o = "";
                for (var c = 0; c < 10; c++)
                  o +=
                    '<polygon points="' +
                    (62 + c * 25) +
                    ",112 " +
                    (64 + c * 25) +
                    ",117 " +
                    (69 + c * 25) +
                    ",117 " +
                    (65 + c * 25) +
                    ",120 " +
                    (67 + c * 25) +
                    ",125 " +
                    (62 + c * 25) +
                    ",122 " +
                    (57 + c * 25) +
                    ",125 " +
                    (59 + c * 25) +
                    ",120 " +
                    (55 + c * 25) +
                    ",117 " +
                    (60 + c * 25) +
                    ',117" fill="#f7c948"/>';
                return o;
              })()
            ) +
            F(
              3.4,
              T(
                166,
                146,
                "Laylatul Qadr is in these nights",
                13,
                "#2c3e7a",
                "middle",
                1
              )
            ) +
            F(
              4,
              T(
                166,
                168,
                "better than 1,000 months",
                14,
                "#8e44ad",
                "middle",
                1
              ) + T(166, 188, "(Surah Al-Qadr 97:3)", 11, "#555")
            )
        ),
        "The last ten nights of Ramadan are the most special. One of them is Laylatul Qadr, the Night of Power, which the Quran says is better than a thousand months (Surah Al-Qadr 97:3)."
      ),
      ST(
        S(
          H("A Ramadan day", PU) +
            F(0.3, B(8, 44, 92, 40, "#eaf2fd", "1 Suhoor", 13)) +
            F(0.8, A(100, 64, 114, 64)) +
            F(1, B(114, 44, 92, 40, "#eaf2fd", "2 Fajr prayer", 13)) +
            F(1.5, A(206, 64, 220, 64)) +
            F(
              1.7,
              B(220, 44, 92, 40, "#fff1d6", "3 School and|good deeds", 12)
            ) +
            F(2.2, A(266, 86, 266, 104)) +
            F(
              2.4,
              R(220, 106, 92, 40, "#fde8e8") +
                T(244, 131, "4 Iftar", 13) +
                PLATE(288, 134, 1)
            ) +
            F(2.9, A(220, 126, 206, 126)) +
            F(3.1, B(114, 106, 92, 40, "#f3e8fb", "5 Maghrib", 13)) +
            F(3.6, A(114, 126, 100, 126)) +
            F(3.8, B(8, 106, 92, 40, "#f3e8fb", "6 Isha and|Taraweeh", 12)) +
            F(
              4.4,
              T(
                160,
                180,
                "Tick each one you do today!",
                13,
                "#8e44ad",
                "middle",
                1
              )
            )
        ),
        "A Ramadan day: Suhoor before dawn, Fajr prayer, school and good deeds, Iftar at sunset, then the Maghrib, Isha and Taraweeh prayers at night."
      ),
      ST(
        S(
          H("Ramadan ends, Eid comes", PU) +
            R(226, 36, 90, 114, "#22305e", 8) +
            P("M150 150V110L180 88L210 110V150Z", "#555", 3, "#fff1d6") +
            R(172, 124, 16, 26, "#a0522d", 2) +
            T(180, 172, "poor families", 12, "#555") +
            T(66, 186, "Zakat ul-Fitr", 12, "#555", "middle", 1) +
            P("M60 164H130", "#b08cc4", 2) +
            '<polygon points="136,164 129,160 129,168" fill="#b08cc4"/>' +
            MV(
              0.6,
              64,
              0,
              P(
                "M40 150L40 100Q60 86 80 100L80 150Z",
                "#a0522d",
                3,
                "#d9a066"
              ) + T(60, 130, "food", 12, "#fff", "middle", 1),
              1.4
            ) +
            SL(2.4, 0, 50, MO(272, 64, 16, "#f7c948", "#22305e"), 1.2) +
            CITY(228, 314, 150, "#11183a") +
            MASJID(240, 150, "#11183a") +
            F(
              3.8,
              T(270, 176, "Eid ul Fitr!", 14, "#8e44ad", "middle", 1) +
                T(270, 192, "moon over Dhaka", 10, "#555")
            )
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
            R(20, 46, 100, 110, "#fff", 8, "#e67e22") +
            R(20, 46, 100, 26, "#e67e22", 8) +
            T(70, 65, "Shawwal", 14, "#fff", "middle", 1) +
            T(70, 131, "1", 54, "#e67e22", "middle", 1) +
            MV(
              1.2,
              0,
              -24,
              DIM(
                1.2,
                R(20, 46, 100, 110, "#f3e8fb", 8, "#8e44ad") +
                  R(20, 46, 100, 26, "#8e44ad", 8) +
                  T(70, 65, "Ramadan", 14, "#fff", "middle", 1) +
                  T(70, 108, "last|day", 20, "#8e44ad", "middle", 1),
                0
              ),
              0.6
            ) +
            R(140, 44, 170, 110, "#22305e", 8) +
            SL(1.8, 0, 50, MO(244, 76, 16, "#f7c948", "#22305e"), 1.2) +
            CITY(142, 308, 154, "#11183a") +
            MASJID(172, 154, "#11183a") +
            F(3.2, T(225, 172, "the Eid moon over Dhaka", 12, "#555")) +
            F(3.8, T(160, 194, "Thank you, Allah!", 15, "#e67e22", "middle", 1))
        ),
        "Eid ul Fitr is on the 1st day of Shawwal, the month after Ramadan. It is a day of joy, when we thank Allah for helping us fast."
      ),
      ST(
        S(
          H("Zakat ul-Fitr first", OR) +
            B(
              14,
              40,
              292,
              28,
              "#fff1d6",
              "for each family member, even babies",
              12
            ) +
            PR(34, 156, 1) +
            PR(66, 156, 0.9, "#d35d8e") +
            PR(96, 156, 0.7, "#2e9e5b") +
            PR(120, 156, 0.42, "#e67e22") +
            P("M220 156V116L256 90L292 116V156Z", "#555", 3, "#fff1d6") +
            R(248, 130, 16, 26, "#a0522d", 3) +
            T(256, 176, "a poor family", 12, "#555") +
            (function () {
              var s = [
                  [26, 82],
                  [58, 88],
                  [88, 100],
                  [112, 118],
                ],
                t = [
                  [192, 138],
                  [208, 138],
                  [192, 120],
                  [208, 120],
                ],
                o = "";
              for (var i = 0; i < 4; i++)
                o += F(
                  0.4 + i * 0.5,
                  MV(
                    2.8,
                    t[i][0] - s[i][0],
                    t[i][1] - s[i][1],
                    BAG(s[i][0], s[i][1]),
                    1.2
                  ) +
                    T(
                      s[i][0] + 8,
                      s[i][1] - 4,
                      i + 1,
                      11,
                      "#a0522d",
                      "middle",
                      1
                    )
                );
              return o;
            })() +
            F(
              4.2,
              T(160, 194, "given BEFORE the Eid prayer", 13, OR, "middle", 1)
            )
        ),
        "Zakat ul-Fitr is given for each member of the family, even babies, before the Eid prayer. It helps poor families celebrate Eid too."
      ),
      ST(
        S(
          H("Eid morning", OR) +
            F(
              0.3,
              R(10, 42, 145, 68, "#eaf2fd") +
                T(82, 64, "1 Take a bath (ghusl)", 12) +
                DR(66, 92) +
                DR(82, 96) +
                DR(98, 92)
            ) +
            F(
              1.1,
              R(165, 42, 145, 68, "#f3e8fb") +
                T(237, 64, "2 Wear your best", 12) +
                T(237, 80, "clean clothes", 12) +
                '<path d="M222 88l10-4h10l10 4l-4 8h-4v12h-14v-12h-4Z" fill="#8e44ad"/>'
            ) +
            F(
              1.9,
              R(10, 118, 145, 72, "#fff1d6") +
                T(82, 138, "3 Eat a few dates", 12) +
                T(82, 154, "(an odd number)", 11, "#8a6d1a") +
                PLATE(82, 178, 1)
            ) +
            F(
              2.7,
              R(165, 118, 145, 72, "#e8f6ef") +
                T(237, 142, "4 Say Allahu Akbar", 12) +
                T(237, 160, "on the way", 12)
            )
        ),
        "On Eid morning we bathe, wear our best clean clothes and eat something sweet. The Prophet ﷺ ate a few dates, in an odd number, before going to the Eid ul Fitr prayer (Sahih al-Bukhari)."
      ),
      ST(
        S(
          H("The Eid prayer", OR) +
            MP(0.2, 2, "0 60;0 0", C(36, 70, 14, "#f7c948")) +
            R(0, 160, 320, 40, "#cfe8c0", 0) +
            P("M120 160V100Q160 56 200 100V160Z", "#2e9e5b", 3, "#e8f6ef") +
            R(222, 70, 14, 90, "#2e9e5b", 3) +
            MO(229, 62, 6, "#f7c948") +
            F(
              1.4,
              FG("stand", 60, 160) +
                FG("stand", 84, 160) +
                FG("stand", 266, 160) +
                FG("stand", 290, 160)
            ) +
            F(2.2, B(110, 166, 100, 28, "#fff", "2 rak'ahs", 13, OR, 0, 1)) +
            F(3, T(160, 48, "morning, then the khutbah", 13, "#555"))
        ),
        "The Eid prayer has two rak'ahs and is prayed in the morning, often in a big open Eidgah. After it the imam gives a khutbah (talk). The Eid prayer has extra takbirs: check your book for how many."
      ),
      ST(
        S(
          H("Share the joy", OR) +
            F(0.3, B(10, 42, 145, 50, "#fde8e8", "Say Eid Mubarak!", 13)) +
            F(0.9, B(165, 42, 145, 50, "#eaf2fd", "Visit relatives", 13)) +
            F(
              1.5,
              B(10, 98, 145, 50, "#e8f6ef", "Give gifts and|share food", 13)
            ) +
            F(
              2.1,
              B(165, 98, 145, 50, "#fff1d6", "No fasting|on Eid day", 13)
            ) +
            F(2.7, XX(292, 110)) +
            F(
              3.3,
              MONI(14, 148, 0.8) +
                BUB(62, 154, 168, 36, "Eid Mubarak, everyone!", 56, 172, 12)
            )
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
            F(
              0.4,
              B(140, 44, 172, 26, "#e8f6ef", "a grown-up Muslim", 12) +
                TK(156, 57)
            ) +
            F(
              1.1,
              B(140, 76, 172, 26, "#e8f6ef", "healthy enough", 12) + TK(156, 89)
            ) +
            F(
              1.8,
              B(140, 108, 172, 26, "#e8f6ef", "has enough money", 12) +
                TK(156, 121)
            ) +
            POP(
              2.6,
              226,
              160,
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
            )
        ),
        "Hajj is the fifth pillar of Islam. It is the journey to the Kaaba in Makkah. A grown-up Muslim who is healthy and has enough money must go once in their life. The Quran says Hajj is for those who are able (3:97)."
      ),
      ST(
        S(
          H("Ihram and the Talbiyah", BL) +
            SL(0.3, -30, 0, R(30, 50, 70, 46, "#fff", 3, "#bbb"), 0.6) +
            SL(0.8, -30, 0, R(30, 104, 70, 60, "#fff", 3, "#bbb"), 0.6) +
            F(1.3, T(65, 184, "2 white cloths|(men)", 11, "#555")) +
            F(
              2,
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
                )
            ) +
            F(2.8, T(220, 114, "Here I am, O Allah,|here I am!", 13))
        ),
        "Pilgrims enter ihram, a special state. Men wear two plain white cloths and women wear simple modest clothes, so everyone looks equal before Allah. They call out: Labbayk Allahumma labbayk (Here I am, O Allah)."
      ),
      ST(
        S(
          H("The Hajj journey", BL) +
            R(0, 32, 320, 168, "#f6ead2", 0) +
            P("M276 102l10-14l10 14Z", "#b9986a", 2, "#d8c39a") +
            P("M41 149L115 120L282 100", "#b9a27a", 3) +
            P("M282 100L205 150L115 120", "#c9b48c", 3) +
            '<path d="M41 149L115 120L282 100L205 150L115 120" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="4 4"/>' +
            KA(24, 132, 1) +
            T(41, 180, "Makkah", 12, "#333", "middle", 1) +
            C(115, 120, 7, "#3a7bd5") +
            T(115, 108, "Mina", 13, "#333", "middle", 1) +
            C(282, 100, 7, "#2e9e5b") +
            T(282, 80, "Arafat", 13, "#333", "middle", 1) +
            C(205, 150, 7, "#8e44ad") +
            T(205, 170, "Muzdalifah", 13, "#333", "middle", 1) +
            '<circle cx="41" cy="149" r="7" fill="#e74c3c" stroke="#fff" stroke-width="2"><animate attributeName="cx" values="41;115;282;205;115;41"' +
            AT(0.3, 5.2) +
            '/><animate attributeName="cy" values="149;120;100;150;120;149"' +
            AT(0.3, 5.2) +
            "/></circle>" +
            F(1.2, T(70, 122, "8th", 12, "#c0392b", "middle", 1)) +
            F(2.3, T(200, 98, "9th day", 12, "#c0392b", "middle", 1)) +
            F(
              3.3,
              T(252, 140, "9th night", 12, "#c0392b", "start", 1) +
                T(205, 185, "collect pebbles", 11, "#555")
            ) +
            F(4.3, T(160, 154, "10th", 12, "#c0392b", "middle", 1)) +
            F(5.4, T(96, 170, "Tawaf", 12, "#c0392b", "middle", 1))
        ),
        "The Hajj journey: on the 8th of Dhul Hijjah pilgrims go to Mina. On the 9th they stand and pray at Arafat until sunset, then spend the night at Muzdalifah and collect pebbles. On the 10th they go back to Mina, and later to the Kaaba for Tawaf."
      ),
      ST(
        S(
          H("10th Dhul Hijjah and after", BL) +
            F(
              0.3,
              N(22, 52, 1) +
                T(
                  40,
                  57,
                  "Throw 7 pebbles at the big pillar (Jamarat)",
                  12,
                  "#333",
                  "start"
                )
            ) +
            (function () {
              var o = "";
              for (var i = 0; i < 7; i++)
                o +=
                  POP(
                    0.8 + i * 0.25,
                    48 + i * 14,
                    72,
                    C(48 + i * 14, 72, 4.5, "#8d8d8d")
                  ) + F(0.8 + i * 0.25, T(48 + i * 14, 86, i + 1, 9, "#777"));
              return o;
            })() +
            F(
              2.8,
              N(22, 104, 2) +
                T(40, 109, "Sacrifice an animal", 12, "#333", "start")
            ) +
            F(
              3.3,
              N(22, 128, 3) +
                T(40, 133, "Shave or cut the hair", 12, "#333", "start")
            ) +
            F(
              3.8,
              N(22, 152, 4) +
                T(
                  40,
                  157,
                  "Tawaf: 7 rounds of the Kaaba, then Sa'i",
                  12,
                  "#333",
                  "start"
                )
            ) +
            F(
              4.5,
              B(
                10,
                166,
                300,
                30,
                "#eaf2fd",
                "11th-13th: stone all 3 pillars in Mina, then farewell Tawaf",
                11
              )
            )
        ),
        "On the 10th, pilgrims throw seven pebbles at the biggest pillar (Jamarat), sacrifice an animal, cut their hair and walk seven times around the Kaaba. On the next days they stone all three pillars in Mina."
      ),
      ST(
        S(
          H("Eid ul Adha: 10th Dhul Hijjah", BL) +
            P("M0 170Q80 120 160 160T320 150V200H0Z", "#cfe8c0", 0, "#cfe8c0") +
            F(0.3, B(8, 44, 104, 30, "#fff1d6", "Ibrahim (AS)", 13)) +
            F(0.9, B(208, 44, 104, 30, "#fff1d6", "Ismail (AS)", 13)) +
            F(1.5, T(160, 64, "ready to obey Allah", 11, "#555")) +
            POP(
              2.4,
              160,
              124,
              '<ellipse cx="160" cy="120" rx="40" ry="24" fill="#f4f1ea" stroke="#999" stroke-width="2"/>' +
                C(200, 104, 13, "#f4f1ea", "#999") +
                P("M196 94q-10-10 2-14M206 94q10-10-2-14", "#8b5a2b", 3) +
                P("M136 140v22M150 142v22M170 142v22M184 140v22", "#777", 4)
            ) +
            F(3.2, T(160, 188, "Allah sent a ram", 13, "#2e9e5b", "middle", 1))
        ),
        "Eid ul Adha is on the 10th of Dhul Hijjah. It remembers Prophet Ibrahim (AS), who was ready to obey Allah and sacrifice his son Ismail (AS). Allah saved Ismail and sent a ram instead."
      ),
      ST(
        S(
          H("Qurbani: sharing the meat", BL) +
            C(90, 118, 56, "#f6f6f6", "#ccc") +
            POP(
              0.4,
              90,
              118,
              '<path d="M90 118L90 62A56 56 0 0 1 138.5 146Z" fill="#f8c9c9" stroke="#fff" stroke-width="3"/>' +
                T(114, 106, "family", 12, "#c0392b", "middle", 1)
            ) +
            POP(
              1.3,
              90,
              118,
              '<path d="M90 118L138.5 146A56 56 0 0 1 41.5 146Z" fill="#cfe8c0" stroke="#fff" stroke-width="3"/>' +
                T(90, 154, "the poor", 12, "#2e7d32", "middle", 1)
            ) +
            POP(
              2.2,
              90,
              118,
              '<path d="M90 118L41.5 146A56 56 0 0 1 90 62Z" fill="#d8e6fb" stroke="#fff" stroke-width="3"/>' +
                T(64, 98, "relatives|and friends", 11, "#2c5aa0")
            ) +
            F(3, B(170, 50, 140, 30, "#e8f6ef", "goat or sheep", 13)) +
            F(3.3, B(170, 88, 140, 30, "#e8f6ef", "cow", 13)) +
            F(3.6, B(170, 126, 140, 30, "#e8f6ef", "camel", 13)) +
            F(3.9, T(240, 176, "animals for Qurbani", 12, "#555"))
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
            POP(0.6, 56, 138, TK(56, 138)) +
            POP(1.2, 160, 138, TK(160, 138)) +
            POP(1.8, 264, 138, TK(264, 138)) +
            F(
              2.4,
              T(
                160,
                180,
                "before Salah, all three must be clean",
                13,
                G,
                "middle",
                1
              )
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
                o +=
                  SL(0.3 + i * 0.35, 0, -26, DR(x, 68, "#4aa3df"), 0.6) +
                  T(x, 96, n[i], 13);
              }
              return o;
            })() +
            F(
              2.4,
              B(
                10,
                112,
                300,
                30,
                "#e8f6ef",
                "Clean water can be used for wudu and ghusl",
                12
              )
            ) +
            F(
              3.2,
              B(
                10,
                150,
                300,
                40,
                "#fde8e8",
                "Najasah (dirt like urine, stool or blood)|must be washed off body, clothes and place",
                12
              )
            )
        ),
        "Clean natural water, like rain, well, river, sea or tap water, can be used for wudu and ghusl. Najasah means dirt like urine, stool or blood: it must be washed off our body, clothes and place."
      ),
      ST(
        S(
          H("Three ways to become pure", G) +
            SL(
              0.3,
              0,
              40,
              B(
                8,
                44,
                96,
                100,
                "#eaf2fd",
                "WUDU|washing face,|arms, head|and feet",
                12
              ) + N(56, 44, 1, BL),
              0.6
            ) +
            SL(
              1.1,
              0,
              40,
              B(
                112,
                44,
                96,
                100,
                "#f3e8fb",
                "GHUSL|washing the|whole body|when needed",
                12
              ) + N(160, 44, 2, PU),
              0.6
            ) +
            SL(
              1.9,
              0,
              40,
              B(
                216,
                44,
                96,
                100,
                "#fff1d6",
                "TAYAMMUM|clean earth|when there|is no water",
                12
              ) + N(264, 44, 3, OR),
              0.6
            ) +
            F(
              2.8,
              T(
                160,
                176,
                "Allah loves those who keep pure (2:222)",
                12,
                G,
                "middle",
                1
              )
            )
        ),
        "We become pure in three ways: Wudu before Salah, Ghusl (a full bath) when it is needed, and Tayammum with clean earth when there is no water. The Quran says Allah loves those who keep themselves pure (2:222)."
      ),
      ST(
        S(
          H("Toilet manners", G) +
            F(
              0.3,
              B(
                10,
                44,
                145,
                60,
                "#fde8e8",
                "Go in with the|LEFT foot first",
                13
              )
            ) +
            F(
              1,
              B(
                165,
                44,
                145,
                60,
                "#e8f6ef",
                "Come out with the|RIGHT foot first",
                13
              )
            ) +
            F(
              1.7,
              B(
                10,
                112,
                145,
                72,
                "#eaf2fd",
                "Clean yourself well|with water|(istinja)",
                12
              ) + DR(40, 172)
            ) +
            F(
              2.4,
              B(
                165,
                112,
                145,
                72,
                "#fff1d6",
                "Wash hands|with soap|afterwards",
                12
              )
            )
        ),
        "Toilet manners: go in with the left foot and come out with the right foot. Clean yourself well with water (istinja), then wash your hands. Learn the toilet duas from your book."
      ),
      ST(
        S(
          H("Tayammum (Hanafi way)", G) +
            R(110, 150, 100, 30, "#d9b38c", 6) +
            T(160, 170, "clean earth", 12, "#6b4a2b") +
            "<g>" +
            HAND(124, 112) +
            HAND(174, 112) +
            '<animateTransform attributeName="transform" type="translate" values="0 0;0 -26;0 0"' +
            AT(0.9, 0.7) +
            '/><animateTransform attributeName="transform" type="translate" values="0 0;0 -26;0 0"' +
            AT(2.7, 0.7) +
            "/></g>" +
            F(
              0.3,
              N(20, 52, 1) +
                T(36, 57, "Make the intention", 12, "#333", "start")
            ) +
            F(
              0.9,
              N(20, 78, 2) +
                T(36, 83, "Strike hands on clean earth", 12, "#333", "start")
            ) +
            F(
              1.8,
              N(20, 104, 3) + T(36, 109, "Wipe the face", 12, "#333", "start")
            ) +
            F(
              2.7,
              N(220, 52, 4) + T(236, 57, "Strike again", 12, "#333", "start")
            ) +
            F(
              3.6,
              N(220, 78, 5) +
                T(236, 83, "Wipe both arms", 12, "#333", "start") +
                T(236, 99, "to the elbows", 12, "#333", "start")
            )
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
            F(
              0.6,
              P(
                "M160 80V176C70 120 40 70 90 52C120 42 150 60 160 80Z",
                "#2e9e5b",
                0,
                "#2e9e5b"
              ) + T(110, 104, "clean", 15, "#fff", "middle", 1),
              0.8
            ) +
            F(1.6, T(212, 104, "faith", 15, "#2e9e5b", "middle", 1)) +
            F(2.2, T(160, 194, "(Sahih Muslim)", 11, "#555"))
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
                o +=
                  B(x, y, 96, 70, f[i], n[i], 12) +
                  POP(0.4 + i * 0.5, x + 84, y + 12, TK(x + 84, y + 12));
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
            R(180, 50, 120, 80, "#fff1d6", 8) +
            MVI(0.4, 60, 64, R(34, 62, 40, 30, "#8e44ad", 4), 0.9) +
            MVI(1, -10, 70, R(80, 62, 46, 30, "#3a7bd5", 4), 0.9) +
            MVI(1.6, 40, 60, R(34, 96, 92, 24, "#e67e22", 4), 0.9) +
            MVI(2.2, -60, 62, R(196, 98, 60, 26, "#a0522d", 3), 0.9) +
            MVI(2.8, -120, 60, R(260, 74, 26, 50, "#2e9e5b", 3), 0.9) +
            MVI(3.4, -40, 96, P("M206 72h40", "#a0522d", 4), 0.9) +
            T(80, 150, "fold your clothes", 12) +
            T(240, 150, "tidy your desk", 12) +
            F(
              4.4,
              T(
                160,
                184,
                "Put things back where they belong",
                13,
                G,
                "middle",
                1
              )
            )
        ),
        "Keep your clothes clean and fold them. Keep your room and desk tidy, and put things back where they belong. A clean place is a nice place to pray and study."
      ),
      ST(
        S(
          H("Clean places for everyone", G) +
            P("M60 160c10-30 40-30 50 0", "#999", 3) +
            '<path d="M80 128Q150 30 230 112" fill="none" stroke="#2e9e5b" stroke-width="2" stroke-dasharray="4 4"/>' +
            MP(
              0.8,
              1.4,
              "0 0;70 -62;150 -14",
              R(66, 118, 28, 20, "#e74c3c", 3)
            ) +
            R(200, 90, 60, 80, "#2e9e5b", 6) +
            R(194, 82, 72, 12, "#1f6f45", 4) +
            T(230, 136, "BIN", 15, "#fff", "middle", 1) +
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
            F(2.6, T(234, 188, "do not waste water", 12, BL, "middle", 1)) +
            MONI(268, 110, 0.8) +
            F(
              3.2,
              BUB(
                186,
                40,
                128,
                38,
                "Bin it, never|on the ground!",
                290,
                110,
                11
              )
            )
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
                o += POP(
                  0.3 + i * 0.45,
                  x + w / 2,
                  y + 30,
                  B(x, y, w, 60, r ? "#f3e8fb" : "#eaf2fd", n[i], 12) +
                    N(x + 10, y + 10, i + 1, PU)
                );
              }
              return o;
            })() +
            F(
              3.6,
              T(
                160,
                192,
                "all 7 are needed before you start",
                12,
                PU,
                "middle",
                1
              )
            )
        ),
        "Before Salah we must be ready: body, clothes and place clean, body properly covered, facing the Qiblah (towards the Kaaba), at the right time, and with the intention in our heart."
      ),
      ST(
        S(
          H("Fard inside Salah (Hanafi)", PU) +
            R(0, 150, 320, 4, "#bbb", 0) +
            F(
              0.3,
              FG("takbir", 30, 150) + T(30, 170, "1 First|takbir", 11, "#333")
            ) +
            F(
              1.1,
              FG("stand", 90, 150) +
                T(90, 170, "2 Standing|3 Reciting", 11, "#333")
            ) +
            F(1.9, FG("ruku", 148, 150) + T(166, 170, "4 Ruku", 11, "#333")) +
            F(
              2.7,
              FG("sujud", 224, 150) + T(232, 170, "5 Two|sujud", 11, "#333")
            ) +
            F(
              3.5,
              FG("sit", 292, 150) + T(290, 170, "6 Last|sitting", 11, "#333")
            )
        ),
        "In the Hanafi school, six things inside Salah are fard: the first Allahu Akbar, standing, reciting Quran, ruku, both sujud, and the last sitting. Lists differ a little between schools, so check the list in your book."
      ),
      ST(
        S(
          H("How many fard rak'ahs?", PU) +
            (function () {
              var n = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"],
                k = [2, 4, 4, 3, 4],
                o = "",
                t = 0.3;
              for (var i = 0; i < 5; i++) {
                var y = 42 + i * 28;
                o += T(60, y + 16, n[i], 14, "#333", "end", 1);
                for (var j = 0; j < k[i]; j++) {
                  o += F(t, R(72 + j * 44, y, 38, 22, "#b48fd0", 5), 0.25);
                  t += 0.18;
                }
                o += F(t, T(256, y + 16, k[i], 15, PU, "middle", 1));
                t += 0.1;
              }
              return o;
            })() +
            F(
              3.9,
              T(
                160,
                194,
                "2 + 4 + 4 + 3 + 4 = 17 fard rak'ahs a day",
                13,
                PU,
                "middle",
                1
              )
            )
        ),
        "The fard rak'ahs of the five daily prayers: Fajr 2, Dhuhr 4, Asr 4, Maghrib 3 and Isha 4. That makes 17 fard rak'ahs every day."
      ),
      ST(
        S(
          H("Fard and Sunnah", PU) +
            F(
              0.3,
              B(
                10,
                44,
                145,
                104,
                "#fde8e8",
                "FARD|must be done.|If one is left out,|the Salah must be|prayed again.",
                12
              )
            ) +
            F(
              1.2,
              B(
                165,
                44,
                145,
                104,
                "#e8f6ef",
                "SUNNAH|the Prophet's way.|It makes Salah|complete and brings|extra reward.",
                12
              )
            ) +
            F(
              2.1,
              MONI(10, 150, 0.8) +
                BUB(
                  58,
                  156,
                  252,
                  36,
                  "Schools list them a little differently:|check your book!",
                  52,
                  174,
                  11
                )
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
            POP(
              0.3,
              160,
              122,
              B(
                80,
                96,
                160,
                52,
                "#e8f6ef",
                "Done by the|Prophet ﷺ in Salah",
                13
              )
            ) +
            F(1.2, B(10, 160, 145, 32, "#eaf2fd", "brings extra reward", 12)) +
            F(1.9, B(165, 160, 145, 32, "#fff1d6", "try never to leave it", 12))
        ),
        "Sunnah acts of Salah are things the Prophet ﷺ did in his prayer. They make our Salah more complete and bring extra reward, so we try never to leave them."
      ),
      ST(
        S(
          H("Sunnah at the start (Hanafi)", G) +
            MP(0.3, 0.7, "0 34;0 0", HAND(30, 52) + HAND(70, 52)) +
            F(0.6, T(62, 108, "raise hands|for takbir", 12)) +
            F(
              1.3,
              N(140, 52, 1, G) +
                T(156, 57, "Thana: Subhanakallahumma", 12, "#333", "start")
            ) +
            F(
              1.9,
              N(140, 82, 2, G) +
                T(156, 87, "A'udhu billah", 12, "#333", "start")
            ) +
            F(
              2.5,
              N(140, 112, 3, G) + T(156, 117, "Bismillah", 12, "#333", "start")
            ) +
            F(
              3.1,
              N(140, 142, 4, G) +
                T(156, 147, "Ameen (quietly)", 12, "#333", "start")
            ) +
            F(
              3.7,
              T(160, 186, "after Al-Fatihah we say Ameen", 12, G, "middle", 1)
            )
        ),
        "At the start of Salah (Hanafi list): raise your hands for the first takbir, read the Thana (Subhanakallahumma...), say A'udhu billah and Bismillah, and after Al-Fatihah say Ameen quietly."
      ),
      ST(
        S(
          H("Sunnah in ruku and sujud", G) +
            F(
              0.3,
              FG("ruku", 8, 80) +
                B(
                  90,
                  42,
                  222,
                  44,
                  "#e8f6ef",
                  "Ruku: Subhana Rabbiyal Azim|(3 times)",
                  12
                )
            ) +
            F(
              1.3,
              FG("up", 66, 140) +
                B(
                  90,
                  94,
                  222,
                  44,
                  "#eaf2fd",
                  "Rising: Sami Allahu liman hamidah,|Rabbana lakal hamd",
                  12
                )
            ) +
            F(
              2.3,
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
            )
        ),
        "Say Allahu Akbar each time you move. In ruku say Subhana Rabbiyal Azim three times. Rising up, say Sami Allahu liman hamidah, Rabbana lakal hamd. In sujud say Subhana Rabbiyal A'la three times."
      ),
      ST(
        S(
          H("Sunnah at the end", G) +
            FG("sit", 40, 150) +
            F(
              0.3,
              N(100, 54, 1, G) +
                T(116, 59, "Durood after At-Tahiyyat", 12, "#333", "start")
            ) +
            F(
              1,
              N(100, 86, 2, G) +
                T(116, 91, "A dua after the Durood", 12, "#333", "start")
            ) +
            F(
              1.7,
              N(100, 118, 3, G) +
                T(
                  116,
                  123,
                  "Turn your face right, then left,",
                  12,
                  "#333",
                  "start"
                ) +
                T(116, 139, "for the salam", 12, "#333", "start")
            ) +
            F(
              2.5,
              B(
                10,
                160,
                300,
                30,
                "#fff1d6",
                "Your book may list them a little differently: check it!",
                12
              )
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
          H("Months follow the Moon", BL) +
            C(160, 82, 24, "#f7c948") +
            '<g transform="translate(-14,0)">' +
            C(160, 82, 25, "#1d2b53") +
            '<animateTransform attributeName="transform" type="translate" from="-14 0" to="-62 0"' +
            AT(0.6, 1.4) +
            '/><set attributeName="opacity" to="0" begin="2.1s"/></g>' +
            '<g opacity="0" transform="translate(62,0)">' +
            C(160, 82, 25, "#1d2b53") +
            '<set attributeName="opacity" to="1" begin="2.4s"/><animateTransform attributeName="transform" type="translate" from="62 0" to="-14 0"' +
            AT(2.5, 2.8) +
            "/></g>" +
            SW(
              T(
                160,
                130,
                "Day 1: a thin new crescent",
                13,
                "#fff",
                "middle",
                1
              ),
              0,
              1.6
            ) +
            SW(
              T(160, 130, "The middle: a full moon", 13, "#fff", "middle", 1),
              1.7,
              3.3
            ) +
            SW(
              T(160, 130, "It gets thinner and hides", 13, "#fff", "middle", 1),
              3.4,
              4.9
            ) +
            SW(
              T(
                160,
                130,
                "A new crescent: a new month!",
                13,
                "#f7c948",
                "middle",
                1
              ),
              5,
              0
            ) +
            MO(70, 152, 9, "#f7c948", "#1d2b53") +
            F(1.8, C(130, 152, 9, "#f7c948")) +
            F(4.3, C(190, 152, 9, "#3a4a78")) +
            F(5, MO(250, 152, 9, "#f7c948", "#1d2b53")) +
            T(70, 174, "month starts", 10, "#cfd8f0") +
            F(1.8, T(130, 174, "full", 10, "#cfd8f0")) +
            F(4.3, T(190, 174, "hidden", 10, "#cfd8f0")) +
            F(5, T(250, 174, "next month", 10, "#cfd8f0")) +
            T(
              160,
              194,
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
            '<circle cx="160" cy="112" r="48" fill="none" stroke="#dfe6f2" stroke-width="3"/>' +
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
                o += F(
                  0.3 + i * 0.35,
                  C(x, y, 6, col) +
                    T(
                      Math.round(lx),
                      Math.round(ly),
                      i + 1 + " " + n[i],
                      hi[i] ? 13 : 11,
                      hi[i] ? col : "#333",
                      an,
                      !!hi[i]
                    ),
                  0.3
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
            T(12, 59, "Sun year", 12, "#333", "start", 1) +
            GR(0.3, 84, 46, 220, 18, "#f39c12", 1.2) +
            F(1.5, T(194, 59, "365 days", 12, "#fff", "middle", 1)) +
            T(12, 87, "Moon year", 12, "#333", "start", 1) +
            GR(0.8, 84, 74, 213, 18, "#3a7bd5", 1.2) +
            F(2, T(190, 87, "354 or 355 days", 12, "#fff", "middle", 1)) +
            F(
              2.4,
              T(194, 108, "about 11 days shorter", 12, "#c0392b", "middle", 1)
            ) +
            (function () {
              var n = ["This year", "Next year", "Year after"],
                o = "";
              for (var i = 0; i < 3; i++) {
                var y = 118 + i * 22;
                o +=
                  T(12, y + 12, n[i], 11, "#333", "start") +
                  R(84, y, 220, 16, "#eaf2fd", 4);
                var blk =
                  '<rect x="200" y="' +
                  y +
                  '" width="54" height="16" rx="4" fill="#8e44ad">' +
                  (i
                    ? '<animate attributeName="x" from="200" to="' +
                      (200 - i * 20) +
                      '"' +
                      AT(2.4 + i * 0.9, 0.8) +
                      "/>"
                    : "") +
                  "</rect>";
                o += blk;
              }
              return o;
            })() +
            T(227, 130, "Ramadan", 10, "#fff", "middle", 1) +
            F(
              4.4,
              T(
                160,
                194,
                "Ramadan comes about 11 days earlier each year",
                12,
                "#8e44ad",
                "middle",
                1
              )
            )
        ),
        "The Moon year has about 354 days, about 11 days fewer than the Sun year. That is why Ramadan and Eid come about 11 days earlier every year."
      ),
      ST(
        S(
          H("Year 1: the Hijrah", BL) +
            R(0, 32, 320, 168, "#f6ead2", 0) +
            A(24, 82, 24, 52, "#8a6d1a") +
            T(24, 96, "N", 12, "#8a6d1a", "middle", 1) +
            KA(74, 142, 1) +
            T(118, 166, "Makkah", 14, "#333", "start", 1) +
            P("M72 64h36v28h-36ZM78 64Q90 44 102 64", "#2e9e5b", 3, "#e8f6ef") +
            R(112, 52, 5, 40, "#2e9e5b", 1) +
            T(124, 82, "Madinah", 14, "#333", "start", 1) +
            '<path d="M91 140C150 130 150 104 92 94" fill="none" stroke="#c0392b" stroke-width="3" stroke-dasharray="5 4"/>' +
            T(150, 140, "Hijrah", 13, "#c0392b", "start", 1) +
            F(
              0.4,
              '<circle cx="0" cy="0" r="6" fill="#c0392b" stroke="#fff" stroke-width="2"><animateMotion path="M91 140C150 130 150 104 92 94"' +
                AT(0.4, 2.8) +
                "/></circle>",
              0.2
            ) +
            F(
              3.4,
              B(
                176,
                42,
                136,
                30,
                "#fff",
                "622 CE = year 1 AH",
                12,
                "#333",
                "#c0392b",
                1
              )
            ) +
            MONI(264, 140, 0.8) +
            F(
              4,
              BUB(196, 86, 118, 38, "The calendar|starts here!", 284, 140, 11)
            )
        ),
        "The Islamic calendar starts with the Hijrah, when the Prophet ﷺ moved from Makkah to Madinah in 622 CE. That year is year 1 AH (After Hijrah). Madinah is north of Makkah."
      ),
      ST(
        S(
          H("Special days in the year", BL) +
            F(0.3, B(10, 42, 300, 26, "#eaf2fd", "10 Muharram: Ashura", 12)) +
            F(
              0.9,
              B(10, 74, 300, 26, "#f3e8fb", "Ramadan: the month of fasting", 12)
            ) +
            F(
              1.5,
              B(10, 106, 300, 26, "#fff1d6", "1 Shawwal: Eid ul Fitr", 12)
            ) +
            F(
              2.1,
              B(10, 138, 300, 26, "#e8f6ef", "9 Dhul Hijjah: Day of Arafah", 12)
            ) +
            F(
              2.7,
              B(10, 170, 300, 26, "#e8f6ef", "10 Dhul Hijjah: Eid ul Adha", 12)
            )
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
            F(
              0.3,
              B(20, 42, 130, 34, "#eaf2fd", "Prophet Muhammad ﷺ", 12) +
                B(170, 42, 130, 34, "#f3e8fb", "Khadijah (RA)", 13) +
                P("M150 59h20", "#999", 3)
            ) +
            F(1, P("M160 59v24M100 83h120M135 83v7", "#999", 3)) +
            POP(
              1.4,
              135,
              105,
              B(90, 90, 90, 30, "#d35d8e", "Fatima (RA)", 14, "#fff", 0, 1)
            ) +
            F(
              2.2,
              B(200, 90, 96, 30, "#eaf2fd", "Ali (RA)", 13) +
                P("M180 105h20", "#999", 3)
            ) +
            F(
              2.9,
              P("M190 105v34M120 139h140M120 139v10M260 139v10", "#999", 3)
            ) +
            F(3.3, B(70, 150, 100, 32, "#fff1d6", "Hasan (RA)", 13)) +
            F(3.7, B(210, 150, 100, 32, "#fff1d6", "Husain (RA)", 13))
        ),
        "Fatima (RA) was the daughter of Prophet Muhammad ﷺ and Khadijah (RA). She married Ali (RA), and their sons were Hasan (RA) and Husain (RA), the Prophet's ﷺ grandsons."
      ),
      ST(
        S(
          H("Loved by her father", PK) +
            POP(
              0.3,
              160,
              110,
              P(
                "M160 172C70 116 44 70 92 52C122 42 150 60 160 78C170 60 198 42 228 52C276 70 250 116 160 172Z",
                "#d35d8e",
                3,
                "#fbe3ee"
              )
            ) +
            F(1.1, T(160, 104, "Fatima is a", 15, "#d35d8e", "middle", 1)) +
            F(1.6, T(160, 124, "part of me", 15, "#d35d8e", "middle", 1)) +
            F(2.2, T(160, 194, "(Sahih al-Bukhari)", 11, "#555"))
        ),
        "The Prophet ﷺ loved Fatima (RA) very much. He said, 'Fatima is a part of me' (Sahih al-Bukhari). She also loved and cared for her father."
      ),
      ST(
        S(
          H("What we learn from her", PK) +
            F(
              0.3,
              B(
                10,
                42,
                145,
                50,
                "#fbe3ee",
                "Love and care|for your parents",
                13
              )
            ) +
            F(0.9, B(165, 42, 145, 50, "#eaf2fd", "Be patient", 13)) +
            F(1.5, B(10, 98, 145, 50, "#e8f6ef", "Help at home", 13)) +
            F(2.1, B(165, 98, 145, 50, "#fff1d6", "Be kind and|simple", 13)) +
            F(
              2.9,
              MONI(266, 150, 0.8) +
                BUB(
                  110,
                  156,
                  146,
                  36,
                  "Which one will you|do today?",
                  266,
                  172,
                  11
                )
            )
        ),
        "Fatima (RA) is remembered for her kindness, patience, simple life and love for her father. We can follow her by caring for our parents, helping at home and being patient."
      ),
      ST(
        S(
          H("Remember the key facts", PK) +
            F(
              0.3,
              N(22, 56, 1, PK) +
                T(38, 61, "Mother: Khadijah (RA)", 13, "#333", "start")
            ) +
            F(
              1,
              N(22, 88, 2, PK) +
                T(38, 93, "Father: Prophet Muhammad ﷺ", 13, "#333", "start")
            ) +
            F(
              1.7,
              N(22, 120, 3, PK) +
                T(38, 125, "Husband: Ali (RA)", 13, "#333", "start")
            ) +
            F(
              2.4,
              N(22, 152, 4, PK) +
                T(
                  38,
                  157,
                  "Sons: Hasan (RA) and Husain (RA)",
                  13,
                  "#333",
                  "start"
                )
            ) +
            F(
              3.1,
              T(
                160,
                190,
                "She lived 6 months after the Prophet ﷺ",
                12,
                PK,
                "middle",
                1
              )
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
            R(0, 140, 320, 4, "#8b5a2b", 0) +
            F(
              0.3,
              P(
                "M160 140l-40 30M160 140l-14 40M160 140l14 40M160 140l40 30",
                "#8b5a2b",
                5
              ) +
                T(62, 182, "Aqidah", 16, "#8b5a2b", "middle", 1) +
                T(240, 182, "roots = belief", 13, "#8b5a2b", "middle", 1),
              0.6
            ) +
            GR(1.1, 155, 90, 10, 50, "#8b5a2b", 0.9, 1, 2) +
            POP(
              2,
              160,
              84,
              C(160, 78, 34, "#2e9e5b") +
                C(126, 92, 24, "#2e9e5b") +
                C(194, 92, 24, "#2e9e5b")
            ) +
            F(2.5, T(160, 86, "good deeds", 13, "#fff", "middle", 1)) +
            MONI(264, 84, 0.8) +
            F(
              3.2,
              BUB(222, 38, 94, 38, "Strong roots,|strong tree!", 284, 84, 11)
            )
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
                o += POP(
                  0.3 + i * 0.5,
                  x + 48,
                  y + 31,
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
                  ) + N(x + 10, y + 10, i + 1, OR)
                );
              }
              return o;
            })() +
            F(
              3.4,
              T(
                160,
                192,
                "from the hadith of Jibril (Sahih Muslim)",
                11,
                "#555"
              )
            )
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
                  R(x + 16, 136, 24, 24, "#fff", 5, "#2e9e5b") +
                  POP(0.5 + i * 0.6, x + 28, 148, TK(x + 28, 150));
              }
              return o;
            })() +
            T(
              160,
              176,
              "tick the box when you can say it",
              12,
              G,
              "middle",
              1
            ) +
            F(
              3.6,
              T(
                160,
                194,
                "Saturday: say all 5 to a parent!",
                13,
                OR,
                "middle",
                1
              )
            )
        ),
        "Questions 7 to 11 are five questions: learn one each school day, Monday to Friday. On Saturday, say all five to a parent."
      ),
      ST(
        S(
          H("How to learn a question", G) +
            F(
              0.3,
              N(22, 54, 1, G) +
                T(
                  38,
                  59,
                  "Read the question and answer in your book",
                  12,
                  "#333",
                  "start"
                )
            ) +
            F(
              1,
              N(22, 84, 2, G) +
                T(
                  38,
                  89,
                  "Find the KEY WORD and underline it",
                  12,
                  "#333",
                  "start"
                ) +
                P("M110 93h62", "#e67e22", 2)
            ) +
            F(
              1.7,
              N(22, 114, 3, G) +
                T(
                  38,
                  119,
                  "Say the answer in your own words",
                  12,
                  "#333",
                  "start"
                )
            ) +
            F(
              2.4,
              N(22, 144, 4, G) +
                T(
                  38,
                  149,
                  "Cover it, then say the book's answer",
                  12,
                  "#333",
                  "start"
                )
            ) +
            F(
              3.1,
              N(22, 174, 5, G) +
                T(38, 179, "Check, and try again tomorrow", 12, "#333", "start")
            )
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
            '<ellipse cx="160" cy="124" rx="70" ry="30" fill="#fff" stroke="#bbb" stroke-width="3"/>' +
            '<ellipse cx="138" cy="122" rx="24" ry="12" fill="#fffdf2" stroke="#e8dcc0" stroke-width="1.5"/>' +
            C(180, 114, 10, "#f2c14e", "#d9a52c") +
            '<path d="M166 132q12-9 26 0q-12 9-26 0Zm26 0l7-5v10Z" fill="#e67e22"/>' +
            F(0.3, B(10, 42, 120, 30, "#e8f6ef", "1 Say Bismillah", 12)) +
            F(1, B(190, 42, 120, 30, "#e8f6ef", "2 Use the right hand", 12)) +
            F(
              1.7,
              B(10, 168, 150, 26, "#eaf2fd", "3 Eat from what is near you", 11)
            ) +
            F(2.4, B(170, 168, 140, 26, "#fff1d6", "4 Say Alhamdulillah", 12)) +
            F(3, T(250, 100, "rice, dal|and fish", 10, "#8a6d1a"))
        ),
        "The Prophet ﷺ taught a boy: say Bismillah, eat with your right hand, and eat from the part of the dish near you (Sahih al-Bukhari). When we finish, we say Alhamdulillah."
      ),
      ST(
        S(
          H("Greeting with Salam", OR) +
            POP(
              0.3,
              85,
              84,
              P(
                "M20 50h130a8 8 0 0 1 8 8v40a8 8 0 0 1 -8 8h-100l-12 12v-12h-18a8 8 0 0 1 -8-8v-40a8 8 0 0 1 8-8Z",
                "#3a7bd5",
                2,
                "#eaf2fd"
              ) + T(85, 84, "As-salamu alaikum", 13, "#3a7bd5", "middle", 1)
            ) +
            F(1, T(240, 70, "Peace be|upon you", 12, "#555")) +
            POP(
              1.8,
              235,
              154,
              P(
                "M170 120h130a8 8 0 0 1 8 8v40a8 8 0 0 1 -8 8h-18v12l-12-12h-100a8 8 0 0 1 -8-8v-40a8 8 0 0 1 8-8Z",
                "#2e9e5b",
                2,
                "#e8f6ef"
              ) + T(235, 154, "Wa alaikumus salam", 13, "#2e9e5b", "middle", 1)
            ) +
            F(2.5, T(80, 150, "And upon you|be peace", 12, "#555"))
        ),
        "When we meet someone we say As-salamu alaikum (peace be upon you). The reply is Wa alaikumus salam (and upon you be peace). Smile when you greet!"
      ),
      ST(
        S(
          H("When someone sneezes", OR) +
            F(
              0.3,
              N(22, 58, 1, OR) +
                B(40, 44, 270, 30, "#eaf2fd", "Sneezer: Alhamdulillah", 13)
            ) +
            F(
              1.3,
              N(22, 104, 2, OR) +
                B(40, 90, 270, 30, "#e8f6ef", "Listener: Yarhamukallah", 13)
            ) +
            F(
              2.3,
              N(22, 150, 3, OR) +
                B(
                  40,
                  136,
                  270,
                  30,
                  "#fff1d6",
                  "Sneezer: Yahdikumullah wa yuslihu balakum",
                  12
                )
            ) +
            F(3, T(160, 188, "(Sahih al-Bukhari)", 11, "#555"))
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
                o += POP(
                  0.3 + i * 0.5,
                  x + 48,
                  y + 35,
                  B(x, y, 96, 70, f[i], n[i], 11)
                );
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
            BODY(70, 36) +
            F(
              0.3,
              N(170, 56, 1, BL) +
                T(186, 61, "Make the intention", 12, "#333", "start") +
                T(186, 77, "in your heart", 12, "#333", "start")
            ) +
            F(
              1.2,
              N(170, 104, 2, BL) +
                T(186, 109, "Say Bismillah", 12, "#333", "start")
            ) +
            F(
              2.1,
              N(170, 146, 3, BL) +
                T(186, 151, "Use clean water", 12, "#333", "start")
            ) +
            SL(2.6, 0, -20, DR(200, 172), 0.5) +
            SL(2.9, 0, -20, DR(220, 176), 0.5) +
            SL(3.2, 0, -20, DR(240, 172), 0.5) +
            F(3.8, T(276, 178, "no waste!", 11, BL, "middle", 1))
        ),
        "Before Wudhu, make the intention in your heart to make Wudhu for Allah, and say Bismillah. Use clean water and do not waste it."
      ),
      ST(
        S(
          H("Steps 1 to 3", BL) +
            (function () {
              var o = "",
                xs = [56, 160, 262],
                t = [0.3, 1.8, 3.3];
              o += F(
                t[0],
                HAND(30, 50) +
                  HAND(62, 50) +
                  DR(52, 44) +
                  T(56, 112, "1 Wash hands|to the wrists", 12)
              );
              o += F(
                t[1],
                C(160, 74, 22, "#e3e9ee", "#8a9aa8") +
                  DR(160, 74) +
                  T(160, 112, "2 Rinse the|mouth", 12)
              );
              o += F(
                t[2],
                C(262, 74, 22, "#e3e9ee", "#8a9aa8") +
                  DR(262, 74) +
                  T(262, 112, "3 Water into|the nose", 12)
              );
              for (var i = 0; i < 3; i++)
                for (var k = 0; k < 3; k++)
                  o += POP(
                    t[i] + 0.4 + k * 0.35,
                    xs[i] - 16 + k * 16,
                    146,
                    DR(xs[i] - 16 + k * 16, 146, "#4aa3df")
                  );
              return o;
            })() +
            F(
              4.8,
              B(70, 164, 180, 30, "#eaf2fd", "each one 3 times", 14, BL, 0, 1)
            )
        ),
        "Step 1: wash both hands up to the wrists. Step 2: rinse your mouth. Step 3: sniff water into your nose and blow it out with your left hand. Do each one three times."
      ),
      ST(
        S(
          H("Steps 4 and 5", BL) +
            BODY(70, 36) +
            F(
              0.4,
              WP(70, 36, "face") +
                N(36, 44, 4, BL) +
                N(170, 60, 4, BL) +
                T(186, 57, "Wash the face 3 times:", 12, "#333", "start") +
                T(186, 73, "hairline to chin,", 12, "#333", "start") +
                T(186, 89, "ear to ear", 12, "#333", "start"),
              0.6
            ) +
            F(
              2,
              N(170, 122, 5, BL) +
                T(186, 119, "Wash the arms 3 times,", 12, "#333", "start") +
                T(186, 135, "up to and including", 12, "#333", "start") +
                T(186, 151, "the elbows. Right first.", 12, "#333", "start")
            ) +
            F(
              2.3,
              WP(70, 36, "ra") +
                N(26, 140, 5, BL) +
                T(40, 160, "right", 10, "#2c5aa0", "middle", 1),
              0.6
            ) +
            F(3.3, WP(70, 36, "la"), 0.6)
        ),
        "Step 4: wash your whole face three times, from the hairline to the chin and from ear to ear. Step 5: wash your arms up to and including the elbows three times, right arm first."
      ),
      ST(
        S(
          H("Steps 6 and 7", BL) +
            BODY(70, 36) +
            F(
              0.4,
              WP(70, 36, "top") +
                N(100, 44, 6, BL) +
                N(170, 70, 6, BL) +
                T(186, 67, "Wipe the head once", 12, "#333", "start") +
                T(186, 83, "with wet hands", 12, "#333", "start"),
              0.6
            ) +
            F(
              2.2,
              WP(70, 36, "ears") +
                N(38, 48, 7, BL) +
                N(170, 126, 7, BL) +
                T(186, 123, "Wipe the ears:", 12, "#333", "start") +
                T(186, 139, "inside: first finger,", 12, "#333", "start") +
                T(186, 155, "behind: thumb", 12, "#333", "start"),
              0.6
            )
        ),
        "Step 6: wipe your head once with wet hands. Step 7: wipe your ears, the inside with your first finger and the back with your thumb."
      ),
      ST(
        S(
          H("Step 8", BL) +
            BODY(70, 36) +
            F(
              0.4,
              N(170, 70, 8, BL) +
                T(186, 67, "Wash the feet 3 times,", 12, "#333", "start") +
                T(186, 83, "up to and including", 12, "#333", "start") +
                T(186, 99, "the ankles. Right first.", 12, "#333", "start")
            ) +
            F(
              0.9,
              WP(70, 36, "rf") +
                T(40, 180, "right", 10, "#2c5aa0", "middle", 1),
              0.6
            ) +
            F(1.9, WP(70, 36, "lf"), 0.6) +
            F(2.6, N(112, 184, 8, BL)) +
            F(
              3.2,
              B(
                166,
                124,
                146,
                58,
                "#fff1d6",
                "4 fard (Hanafi):|face, arms, wiping|the head, feet",
                11
              )
            )
        ),
        "Step 8: wash your feet up to and including the ankles three times, right foot first, and clean between the toes. In the Hanafi school, four parts are fard: face, arms, wiping the head and feet."
      ),
      ST(
        S(
          H("All of Wudhu in order", BL) +
            BODY(70, 36) +
            (function () {
              var n = [
                  "Hands",
                  "Mouth",
                  "Nose",
                  "Face",
                  "Arms (right first)",
                  "Wipe the head",
                  "Ears",
                  "Feet (right first)",
                ],
                p = [
                  ["rh", "lh"],
                  [],
                  [],
                  ["face"],
                  ["ra", "la"],
                  ["top"],
                  ["ears"],
                  ["rf", "lf"],
                ],
                o = "";
              for (var i = 0; i < 8; i++) {
                var t = 0.3 + i * 0.6,
                  w = "";
                for (var j = 0; j < p[i].length; j++) w += WP(70, 36, p[i][j]);
                o +=
                  F(
                    t,
                    N(158, 48 + i * 19, i + 1, BL) +
                      T(174, 52 + i * 19, n[i], 12, "#333", "start")
                  ) + (w ? F(t, w) : "");
              }
              return o;
            })()
        ),
        "Now see all of Wudhu in order: 1 hands, 2 mouth, 3 nose, 4 face, 5 arms, 6 wipe the head, 7 ears, 8 feet. Watch each part light up. For the arms and the feet, the right side comes first."
      ),
      ST(
        S(
          H("After Wudhu: the dua", BL) +
            F(
              0.3,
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
              )
            ) +
            F(
              1.1,
              B(
                10,
                110,
                300,
                40,
                "#e8f6ef",
                "I bear witness that there is no god but Allah, and that|Muhammad is His servant and messenger.",
                11
              )
            ) +
            (function () {
              var o = "";
              for (var i = 0; i < 8; i++) {
                var x = 42 + i * 32;
                o += POP(
                  1.9 + i * 0.3,
                  x + 11,
                  170,
                  '<path d="M' +
                    x +
                    " 182V166Q" +
                    (x + 11) +
                    " 152 " +
                    (x + 22) +
                    ' 166V182Z" fill="#2e9e5b"/>' +
                    R(x + 8, 170, 6, 12, "#f7c948", 2)
                );
              }
              return o;
            })() +
            F(
              4.4,
              T(
                160,
                196,
                "8 gates of Paradise open (Sahih Muslim)",
                12,
                "#2e9e5b",
                "middle",
                1
              )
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
            F(
              0.3,
              FG("takbir", 40, 150) + T(40, 172, "1 Takbir|Allahu Akbar", 11)
            ) +
            F(1.2, A(62, 110, 84, 110, "#b08cc4")) +
            F(
              1.4,
              FG("stand", 114, 150) + T(114, 172, "2 Qiyam|standing", 11)
            ) +
            F(2.3, A(132, 110, 154, 110, "#b08cc4")) +
            F(2.5, FG("ruku", 174, 150) + T(196, 172, "3 Ruku|bowing", 11)) +
            F(3.4, A(230, 110, 252, 110, "#b08cc4")) +
            F(3.6, FG("up", 276, 150) + T(276, 172, "4 Qawmah|stand up", 11))
        ),
        "One rak'ah, part 1: (1) raise your hands and say Allahu Akbar, (2) stand and recite, (3) bow in ruku, (4) stand up straight again (qawmah)."
      ),
      ST(
        S(
          H("One rak'ah, part 2", PU) +
            R(0, 150, 320, 4, "#bbb", 0) +
            F(0.3, FG("sujud", 34, 150) + T(46, 172, "5 Sujud", 11)) +
            F(1.2, A(78, 128, 100, 128, "#b08cc4")) +
            F(1.4, FG("sit", 126, 150) + T(126, 172, "6 Jalsah|sit", 11)) +
            F(2.3, A(148, 128, 170, 128, "#b08cc4")) +
            F(2.5, FG("sujud", 196, 150) + T(210, 172, "7 Sujud|again", 11)) +
            F(3.4, A(236, 128, 258, 128, "#b08cc4")) +
            F(
              3.6,
              FG("sit", 286, 150) + T(282, 172, "8 Sitting,|then salam", 11)
            )
        ),
        "Part 2: (5) go down to sujud, (6) sit up (jalsah), (7) do the second sujud. After the last rak'ah, (8) sit for At-Tahiyyat, Durood and dua, then give salam to the right and left."
      ),
      ST(
        S(
          H("Words while standing", PU) +
            F(
              0.3,
              N(22, 52, 1, PU) +
                T(38, 57, "Allahu Akbar", 13, "#333", "start", 1)
            ) +
            F(
              1,
              N(22, 82, 2, PU) +
                T(38, 87, "Thana: Subhanakallahumma...", 13, "#333", "start")
            ) +
            F(
              1.7,
              N(22, 112, 3, PU) +
                T(
                  38,
                  117,
                  "A'udhu billahi minash-shaytanir-rajim",
                  12,
                  "#333",
                  "start"
                )
            ) +
            F(
              2.4,
              N(22, 142, 4, PU) +
                T(38, 147, "Bismillahir-Rahmanir-Rahim", 12, "#333", "start")
            ) +
            F(
              3.1,
              N(22, 172, 5, PU) +
                T(38, 177, "Al-Fatihah, then a surah", 13, "#333", "start", 1)
            )
        ),
        "Words while standing: Allahu Akbar, then the Thana (Subhanakallahumma...), then A'udhu billahi minash-shaytanir-rajim and Bismillah, then Surah Al-Fatihah and another surah. In the 3rd and 4th rak'ahs of a fard prayer, only Al-Fatihah."
      ),
      ST(
        S(
          H("Words in ruku and sujud", PU) +
            SL(
              0.3,
              -40,
              0,
              B(
                10,
                42,
                300,
                42,
                "#f3e8fb",
                "Ruku: Subhana Rabbiyal Azim (x3)|Glory be to my Lord, the Great",
                12
              ),
              0.6
            ) +
            SL(
              1.3,
              -40,
              0,
              B(
                10,
                92,
                300,
                42,
                "#eaf2fd",
                "Standing up: Sami Allahu liman hamidah|Rabbana lakal hamd",
                12
              ),
              0.6
            ) +
            SL(
              2.3,
              -40,
              0,
              B(
                10,
                142,
                300,
                42,
                "#e8f6ef",
                "Sujud: Subhana Rabbiyal A'la (x3)|Glory be to my Lord, the Most High",
                12
              ),
              0.6
            )
        ),
        "In ruku say Subhana Rabbiyal Azim (Glory be to my Lord, the Great). Standing up say Sami Allahu liman hamidah, Rabbana lakal hamd. In sujud say Subhana Rabbiyal A'la (Glory be to my Lord, the Most High)."
      ),
      ST(
        S(
          H("The last sitting", PU) +
            FG("sit", 36, 140) +
            F(
              0.3,
              N(90, 54, 1, PU) +
                T(106, 59, "At-Tahiyyat (Tashahhud)", 13, "#333", "start")
            ) +
            F(
              1,
              N(90, 88, 2, PU) +
                T(106, 93, "Durood Ibrahim", 13, "#333", "start")
            ) +
            F(
              1.7,
              N(90, 122, 3, PU) +
                T(106, 127, "A short dua", 13, "#333", "start")
            ) +
            F(
              2.4,
              N(90, 156, 4, PU) +
                T(106, 155, "Assalamu alaikum", 12, "#333", "start") +
                T(
                  106,
                  171,
                  "wa rahmatullah: right, then left",
                  12,
                  "#333",
                  "start"
                )
            )
        ),
        "In the last sitting read At-Tahiyyat, then the Durood Ibrahim, then a short dua. Finish by turning your face to the right and then the left, saying Assalamu alaikum wa rahmatullah each time."
      ),
      ST(
        S(
          H("Witr: 3 rak'ahs after Isha (Hanafi)", PU) +
            F(0.3, B(10, 46, 90, 46, "#eaf2fd", "Rak'ah 1", 13)) +
            F(0.8, B(115, 46, 90, 46, "#eaf2fd", "Rak'ah 2|then sit", 12)) +
            POP(
              1.3,
              265,
              69,
              B(220, 46, 90, 46, "#f3e8fb", "Rak'ah 3", 13, PU, 0, 1)
            ) +
            F(
              2,
              N(30, 120, 1, PU) +
                T(
                  46,
                  125,
                  "In rak'ah 3, after Al-Fatihah and a surah,",
                  12,
                  "#333",
                  "start"
                )
            ) +
            F(
              2.7,
              N(30, 148, 2, PU) +
                T(
                  46,
                  153,
                  "raise hands and say Allahu Akbar,",
                  12,
                  "#333",
                  "start"
                )
            ) +
            F(
              3.4,
              N(30, 176, 3, PU) +
                T(
                  46,
                  181,
                  "read Dua Qunut, then go to ruku",
                  12,
                  "#333",
                  "start"
                )
            )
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
            R(30, 42, 260, 96, "#fff", 10, "#e67e22") +
            F(
              0.3,
              T(160, 70, "What does this dua ask for?", 13, OR, "middle", 1)
            ) +
            F(1, T(160, 94, "When do we say it?", 13, OR, "middle", 1)) +
            F(1.7, T(160, 120, "Read the English meaning.", 13, "#333")) +
            MONI(264, 140, 0.8) +
            F(
              2.5,
              BUB(
                120,
                148,
                136,
                40,
                "Understand it first,|then learn the words!",
                264,
                166,
                11
              )
            )
        ),
        "Step 1: before learning the Arabic, read the English meaning. Ask: what does this dua ask Allah for, and when do we say it? A dua you understand is easier to remember."
      ),
      ST(
        S(
          H("Step 2: small parts", OR) +
            F(0.3, B(10, 50, 90, 40, "#eaf2fd", "part 1", 14)) +
            F(0.7, T(105, 76, "+", 20, OR, "middle", 1)) +
            F(0.9, B(115, 50, 90, 40, "#f3e8fb", "part 2", 14)) +
            F(1.3, T(210, 76, "+", 20, OR, "middle", 1)) +
            F(1.5, B(220, 50, 90, 40, "#e8f6ef", "part 3", 14)) +
            F(2.1, A(160, 100, 160, 122, OR)) +
            DIM(
              3.2,
              MV(2.2, 105, 76, R(10, 50, 90, 40, "#eaf2fd", 8), 1) +
                MV(2.2, 0, 76, R(115, 50, 90, 40, "#f3e8fb", 8), 1) +
                MV(2.2, -105, 76, R(220, 50, 90, 40, "#e8f6ef", 8), 1),
              0
            ) +
            POP(
              3.3,
              160,
              146,
              B(60, 126, 200, 40, "#fff1d6", "the whole dua", 15, OR, 0, 1)
            ) +
            F(
              3.8,
              T(160, 188, "listen and repeat each part 3 times", 12, "#555")
            )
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
                var x = 10 + i * 77,
                  t = 0.3 + i * 0.9;
                o +=
                  B(x, 44, 70, 30, "#eaf2fd", w[i], 12) +
                  F(t, B(x, 80, 70, 40, "#fff1d6", "Dua " + d[i][0], 13)) +
                  F(
                    t + 0.3,
                    B(x, 126, 70, 40, "#fff1d6", "Dua " + d[i][1], 13)
                  ) +
                  F(
                    t + 0.6,
                    B(
                      x,
                      44,
                      70,
                      30,
                      "#2e9e5b",
                      "Week " + (i + 1) + " done",
                      11,
                      "#fff",
                      0,
                      1
                    )
                  );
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
            P("M44 68h92M44 84h92M44 100h92M44 116h70", "#d9b77a", 3) +
            SL(
              0.4,
              -120,
              0,
              R(30, 46, 120, 90, "#999", 8) +
                T(90, 96, "cover it", 14, "#fff", "middle", 1),
              0.8
            ) +
            F(1.5, A(160, 90, 186, 90, OR)) +
            F(1.8, B(196, 56, 110, 64, "#e8f6ef", "say it to|a parent", 14)) +
            POP(2.6, 250, 140, TK(250, 140)) +
            F(
              3.2,
              T(160, 180, "tick it in the app when you know it", 12, "#555")
            )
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
            POP(
              0.3,
              84,
              104,
              C(84, 104, 46, "#e8f6ef", "#2e9e5b") +
                TK(84, 96) +
                T(84, 126, "HALAL", 15, "#2e9e5b", "middle", 1)
            ) +
            F(0.9, T(84, 172, "allowed", 14, "#2e9e5b", "middle", 1)) +
            POP(
              1.6,
              236,
              104,
              C(236, 104, 46, "#fde8e8", "#e74c3c") +
                XX(236, 96) +
                T(236, 126, "HARAM", 15, "#e74c3c", "middle", 1)
            ) +
            F(2.2, T(236, 172, "not allowed", 14, "#e74c3c", "middle", 1)) +
            F(
              2.8,
              T(
                160,
                194,
                "most things are halal, only a few are haram",
                12,
                "#555"
              )
            )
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
                o +=
                  F(0.3 + i * 0.5, B(x, y, 96, 68, "#e8f6ef", n[i], 12)) +
                  POP(0.6 + i * 0.5, x + 84, y + 12, TK(x + 84, y + 12));
              }
              return o;
            })() +
            F(
              3.6,
              T(
                160,
                194,
                "like our everyday rice, dal and fish",
                12,
                "#2e9e5b",
                "middle",
                1
              )
            )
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
                  F(0.3 + i * 0.6, B(x, y, w, 68, "#fde8e8", n[i], 12)) +
                  POP(
                    0.6 + i * 0.6,
                    x + w - 12,
                    y + 12,
                    XX(x + w - 12, y + 12)
                  );
              }
              return o;
            })() +
            F(3.6, T(160, 194, "Surah Al-Ma'idah 5:3 and 5:90", 11, "#555"))
        ),
        "Haram food and drink: pork, alcohol and drugs, blood, animals that died without being slaughtered, and animals slaughtered for something other than Allah (Surah Al-Ma'idah 5:3 and 5:90)."
      ),
      ST(
        S(
          H("Sort them: halal or haram?", G) +
            B(10, 42, 145, 28, "#2e9e5b", "Halal and good", 13, "#fff", 0, 1) +
            B(165, 42, 145, 28, RD, "Haram", 13, "#fff", 0, 1) +
            (function () {
              var it = [
                  ["Telling the truth", 10, 76],
                  ["Lying", 165, 76],
                  ["Helping others", 10, 110],
                  ["Stealing and cheating", 165, 110],
                  ["Honest work", 10, 144],
                  ["Backbiting", 165, 144],
                ],
                o = "";
              for (var i = 0; i < 6; i++) {
                var q = it[i],
                  bx = q[1],
                  by = q[2],
                  dx = 88 - bx,
                  dy = 74 + i * 12 - by;
                o += MVI(
                  0.8 + i * 0.55,
                  dx,
                  dy,
                  B(
                    bx,
                    by,
                    145,
                    28,
                    bx < 100 ? "#e8f6ef" : "#fde8e8",
                    q[0],
                    12,
                    0,
                    bx < 100 ? "#2e9e5b" : "#e74c3c"
                  ),
                  0.7
                );
              }
              return o;
            })() +
            F(4.4, T(160, 192, "check your book's lists too", 11, "#555"))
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
            MP(
              0.4,
              1.6,
              "0 0;0 -64;52 -124",
              C(160, 184, 11, "#e67e22") +
                T(160, 189, "?", 14, "#fff", "middle", 1)
            ) +
            F(2.2, T(262, 100, "leave it", 14, "#e67e22", "middle", 1)) +
            F(2.8, B(176, 140, 138, 36, "#eaf2fd", "check the label", 12)) +
            MONI(14, 138, 0.8) +
            F(
              3.4,
              BUB(62, 144, 90, 40, "Not sure? Ask|a grown-up!", 56, 160, 11)
            )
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
            SL(
              0.3,
              0,
              30,
              R(40, 46, 64, 100, "#3a7bd5", 4) +
                T(72, 100, "40", 18, "#fff", "middle", 1),
              0.5
            ) +
            SL(
              0.7,
              0,
              30,
              R(110, 46, 64, 100, "#8e44ad", 4) +
                T(142, 100, "40", 18, "#fff", "middle", 1),
              0.5
            ) +
            SL(
              1.1,
              0,
              30,
              R(180, 46, 64, 100, "#2e9e5b", 4) +
                T(212, 100, "40", 18, "#fff", "middle", 1),
              0.5
            ) +
            SL(1.5, 0, 30, R(250, 46, 40, 100, "#e67e22", 4), 0.5) +
            F(
              2.3,
              B(
                20,
                156,
                280,
                34,
                "#fff1d6",
                "Is your book Imam Nawawi's Forty Hadith?",
                12
              )
            )
        ),
        "There are different collections of forty hadith, and they are numbered differently. The next two pictures are for Imam Nawawi's Forty Hadith. If your book is different, use its hadith 7 and 11."
      ),
      ST(
        S(
          H("Nawawi 7: sincere advice", BL) +
            POP(
              0.3,
              160,
              110,
              C(160, 108, 34, "#3a7bd5") +
                T(160, 104, "sincere", 13, "#fff", "middle", 1) +
                T(160, 120, "advice", 13, "#fff", "middle", 1)
            ) +
            F(
              1,
              P("M128 92L104 72", "#3a7bd5", 3) +
                B(10, 44, 96, 30, "#eaf2fd", "to Allah", 12)
            ) +
            F(
              1.6,
              P("M192 92L216 72", "#3a7bd5", 3) +
                B(214, 44, 96, 30, "#eaf2fd", "to His Book", 12)
            ) +
            F(
              2.2,
              P("M132 126L118 136", "#3a7bd5", 3) +
                B(10, 132, 110, 30, "#eaf2fd", "to His Messenger", 12)
            ) +
            F(
              2.8,
              P("M188 126L204 136", "#3a7bd5", 3) +
                B(200, 132, 110, 30, "#eaf2fd", "to Muslim leaders", 12)
            ) +
            F(
              3.4,
              P("M160 142V164", "#3a7bd5", 3) +
                B(90, 166, 140, 28, "#eaf2fd", "to all Muslims", 12)
            )
        ),
        "If your book uses Imam Nawawi's collection: Hadith 7 says 'The religion is sincere advice (naseehah)': to Allah, His Book, His Messenger, the leaders of the Muslims and all Muslims. Narrated by Tamim ad-Dari (RA), Sahih Muslim."
      ),
      ST(
        S(
          H("Nawawi 11: leave the doubtful", BL) +
            P("M160 190V130M160 130L80 60M160 130L240 60", "#bbb", 10) +
            DIM(
              2.4,
              B(20, 40, 120, 36, "#fff1d6", "makes you doubt", 12) +
                T(80, 96, "?", 28, "#e67e22", "middle", 1),
              0.35
            ) +
            B(180, 40, 120, 36, "#e8f6ef", "clear and sure", 12) +
            MP(
              0.4,
              1.8,
              "0 0;0 -52;0 -52;68 -104",
              C(160, 186, 8, "#3a7bd5", "#fff")
            ) +
            POP(2.4, 240, 96, TK(240, 96)) +
            F(
              3,
              B(
                10,
                150,
                130,
                40,
                "#eaf2fd",
                "al-Hasan ibn Ali (RA)|grandson of the Prophet ﷺ",
                10
              ) + T(240, 170, "(At-Tirmidhi)", 12, "#555")
            )
        ),
        "If your book uses Imam Nawawi's collection: Hadith 11 says 'Leave what makes you doubt for what does not make you doubt.' It was narrated by al-Hasan ibn Ali (RA), the Prophet's ﷺ grandson (At-Tirmidhi and An-Nasa'i)."
      ),
      ST(
        S(
          H("How to learn a hadith", BL) +
            F(
              0.3,
              N(22, 54, 1, BL) +
                T(38, 59, "Who narrated it? (name + RA)", 12, "#333", "start")
            ) +
            F(
              1,
              N(22, 86, 2, BL) +
                T(
                  38,
                  91,
                  "What does it mean? Say it in your own words",
                  12,
                  "#333",
                  "start"
                )
            ) +
            F(
              1.7,
              N(22, 118, 3, BL) +
                T(
                  38,
                  123,
                  "Learn the Arabic in small parts",
                  12,
                  "#333",
                  "start"
                )
            ) +
            F(
              2.4,
              N(22, 150, 4, BL) +
                T(38, 155, "Where is it from? (book name)", 12, "#333", "start")
            ) +
            F(
              3.1,
              N(22, 182, 5, BL) +
                T(
                  38,
                  187,
                  "One thing I will do because of it",
                  12,
                  "#333",
                  "start"
                )
            )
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
            GR(0.2, 14, 110, 292, 4, "#e67e22", 4.6, 0, 2) +
            '<circle cx="14" cy="112" r="6" fill="#c0392b"><animate attributeName="cx" from="14" to="306"' +
            AT(0.2, 4.6) +
            "/></circle>" +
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
                  x = q[0],
                  t = (0.2 + (4.6 * (x - 14)) / 292).toFixed(1);
                o += F(
                  t,
                  C(x, 112, 8, "#e67e22") +
                    (q[3]
                      ? T(x, 58, q[1], 12, "#333", "middle", 1) +
                        T(x, 92, q[2], 11, "#555")
                      : T(x, 136, q[1], 12, "#333", "middle", 1) +
                        T(x, 170, q[2], 11, "#555"))
                );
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
            A(20, 74, 20, 46, "#8a6d1a") +
            T(20, 88, "N", 12, "#8a6d1a", "middle", 1) +
            KA(74, 140, 1) +
            T(120, 158, "Makkah", 15, "#333", "start", 1) +
            T(120, 176, "Kaaba, Cave Hira", 11, "#555", "start") +
            P("M74 62h36v28h-36ZM80 62Q92 42 104 62", "#2e9e5b", 3, "#e8f6ef") +
            R(114, 50, 5, 40, "#2e9e5b", 1) +
            T(126, 66, "Madinah", 15, "#333", "start", 1) +
            T(126, 84, "Masjid an-Nabawi", 11, "#555", "start") +
            '<path d="M78 140C30 128 34 100 74 92" fill="none" stroke="#c0392b" stroke-width="3" stroke-dasharray="5 4"/>' +
            T(22, 128, "Hijrah", 12, "#c0392b", "middle", 1) +
            F(
              0.4,
              '<circle cx="0" cy="0" r="6" fill="#c0392b" stroke="#fff" stroke-width="2"><animateMotion path="M78 140C30 128 34 100 74 92"' +
                AT(0.4, 2.4) +
                "/></circle>",
              0.2
            ) +
            MONI(264, 140, 0.8) +
            F(3.2, BUB(206, 92, 108, 38, "Makkah or|Madinah?", 280, 140, 12))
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
                o += POP(
                  0.3 + i * 0.5,
                  x + 48,
                  y + 29,
                  B(
                    x,
                    y,
                    96,
                    58,
                    "#fff1d6",
                    "Day " + (i + 1) + "|Q " + g[i],
                    13
                  )
                );
              }
              return o;
            })() +
            F(
              3.4,
              T(
                160,
                190,
                "4 questions a day, then test on day 7",
                12,
                "#e67e22",
                "middle",
                1
              )
            )
        ),
        "Questions 26 to 45 and 63 to 66 make 24 questions. Learn 4 a day: in 6 days you finish them all. On day 7, test yourself on all 24."
      ),
      ST(
        S(
          H("Colour the key words", OR) +
            F(0.3, B(10, 44, 145, 36, "#eaf2fd", "WHO? a name", 13)) +
            F(0.9, B(165, 44, 145, 36, "#e8f6ef", "WHERE? a place", 13)) +
            F(1.5, B(10, 90, 145, 36, "#fff1d6", "WHEN? a year or age", 13)) +
            F(2.1, B(165, 90, 145, 36, "#fde8e8", "WHAT? what happened", 13)) +
            F(
              2.9,
              B(
                10,
                140,
                300,
                48,
                "#f3e8fb",
                "Wrong answers go in a pile:|test them again tomorrow",
                12
              )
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
            F(
              0.5,
              T(
                36,
                90,
                "Who said / narrated it: ............",
                12,
                "#555",
                "start"
              )
            ) +
            F(
              1.2,
              T(
                36,
                112,
                "Meaning in my words: ............",
                12,
                "#555",
                "start"
              )
            ) +
            F(
              1.9,
              T(36, 134, "Book it is from: ............", 12, "#555", "start")
            ) +
            F(
              2.6,
              T(36, 156, "What I will do: ............", 12, "#555", "start")
            )
        ),
        "Make a card for each hadith in your book. Write who narrated it, its meaning in your own words, which book it is from, and one thing you will do because of it. Make one card for hadith 1 and one for hadith 2."
      ),
      ST(
        S(
          H("Learn the Arabic in parts", G) +
            F(0.3, B(10, 52, 90, 40, "#e8f6ef", "part 1", 14)) +
            F(0.8, B(115, 52, 90, 40, "#e8f6ef", "part 2", 14)) +
            F(1.3, B(220, 52, 90, 40, "#e8f6ef", "part 3", 14)) +
            F(1.9, A(160, 102, 160, 124, G)) +
            DIM(
              3,
              MV(2, 105, 76, R(10, 52, 90, 40, "#e8f6ef", 8), 1) +
                MV(2, 0, 76, R(115, 52, 90, 40, "#e8f6ef", 8), 1) +
                MV(2, -105, 76, R(220, 52, 90, 40, "#e8f6ef", 8), 1),
              0
            ) +
            POP(
              3.1,
              160,
              148,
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
              )
            ) +
            F(3.6, T(160, 190, "say each part 3 times", 12, "#555"))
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
                  R(x + 6, 88, 24, 24, "#fff", 5, "#2e9e5b") +
                  POP(0.4 + i * 0.5, x + 18, 100, TK(x + 18, 100));
              }
              return o;
            })() +
            MONI(264, 132, 0.8) +
            BUB(
              14,
              130,
              234,
              50,
              "Each day: say both hadith once,|and do one clean action",
              264,
              156,
              12
            )
        ),
        "Say both hadith once every day for a week, and do one clean action each day, like washing your hands well or tidying your room. Tick each day you do it."
      ),
    ],
  };

  window.PICS = Object.assign(window.PICS || {}, L);
})();
