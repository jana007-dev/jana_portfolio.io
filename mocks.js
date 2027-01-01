/* Placeholder drawings, shown until real images are set in data.js */
const MOCKS = (() => {
  const O = "#FF5A1F", C = "#F7F3EC";
  const r = (x, y, w, h, f, rx = 6, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" opacity="${o}"/>`;
  const t = (x, y, s, txt, f = C, w = 500, extra = "") => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-weight="${w}" ${extra}>${txt}</text>`;
  const c = (x, y, rad, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" opacity="${o}"/>`;
  const svg = (w, h, bg, body) => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" font-family="inherit">${r(0, 0, w, h, bg, 0)}${body}</svg>`;
  const G = "#8C8A86", P = "#232323", P2 = "#2E2E2E";

  // Phone frame used by the mobile app drawings
  const phone = (x, y, bg, body) => `<g transform="translate(${x} ${y})">${r(-7, -7, 224, 454, "#050505", 34)}${r(0, 0, 210, 440, bg, 28)}${r(75, 10, 60, 14, "#050505", 7)}${body}</g>`;
  const mid = 'text-anchor="middle"';

  const clinic = svg(800, 500, "#161616",
    r(0, 0, 150, 500, "#1D1D1D", 0) + c(34, 40, 9, O) + t(52, 46, 16, "Viyu", C, 600) +
    ["Clinic", "Patients", "Doctors", "Inventory", "HRMS", "Transport"].map((s, i) => (i ? "" : r(16, 78, 118, 32, P2, 8)) + t(30, 99 + i * 40, 13, s, i ? G : C)).join("") +
    t(184, 54, 24, "Today's clinic", C, 600) + r(660, 32, 108, 32, O, 16) + t(714, 53, 13, "Add patient", "#141414", 600, mid) +
    ["Waiting", "In consultation", "Completed"].map((a, i) => r(184 + i * 199, 88, 186, 72, P, 12) + t(202 + i * 199, 116, 13, a, C, 600) + r(202 + i * 199, 134, 150, 7, "#3a3937", 4) + r(202 + i * 199, 134, [96, 40, 122][i], 7, i === 1 ? O : "#8C8A86", 4)).join("") +
    r(184, 176, 584, 292, P, 12) + ["Token", "Patient", "Doctor", "Status"].map((s, i) => t([204, 278, 440, 640][i], 206, 12, s, G)).join("") +
    [0, 1, 2, 3, 4].map(i => r(204, 220 + i * 48, 544, 1, "#3a3937", 0) + t(204, 250 + i * 48, 14, "A" + (i + 1), C, 600) + c(286, 245 + i * 48, 9, "#5a5753") + r(304, 241 + i * 48, [92, 70, 104, 80, 64][i], 8, "#a19e98", 4) + r(440, 241 + i * 48, [110, 84, 96, 120, 90][i], 8, "#5a5753", 4) + r(640, 233 + i * 48, 92, 24, i === 1 ? O : "#3a3937", 12) + t(686, 249 + i * 48, 11, ["Done", "With doctor", "Waiting", "Waiting", "Waiting"][i], i === 1 ? "#141414" : C, 600, mid)).join(""));

  const tokens = svg(800, 500, "#141A1C",
    t(56, 62, 17, "INI", C, 600) + t(56, 208, 48, "Know when", C, 600, 'letter-spacing="-2"') + t(56, 260, 48, "it's your turn.", C, 600, 'letter-spacing="-2"') + r(56, 292, 200, 8, "#4c5759", 4) + r(56, 310, 150, 8, "#4c5759", 4) +
    phone(500, 34, C, t(20, 56, 15, "Your token", "#141414", 600) + c(105, 156, 74, "#E9E1D3") + `<circle cx="105" cy="156" r="66" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round" stroke-dasharray="270 415" transform="rotate(-90 105 156)"/>` + t(105, 172, 46, "12", "#141414", 700, mid) + t(105, 258, 16, "3 tokens ahead", "#141414", 600, mid) +
      [9, 10, 11].map((n, i) => r(20, 278 + i * 34, 170, 27, "#E9E1D3", 8) + t(32, 296 + i * 34, 12, "Token " + n, "#555")).join("") + r(20, 388, 170, 36, "#141414", 18) + t(105, 411, 13, "View booking", C, 600, mid)));

  const house = (x, y, a, b) => r(x, y, 176, 104, a, 10) + `<path d="M${x + 38} ${y + 104}V${y + 58}L${x + 88} ${y + 24}L${x + 138} ${y + 58}V${y + 104}Z" fill="${b}"/>` + r(x + 76, y + 70, 24, 34, a, 2);
  const homes = svg(800, 500, "#17171A",
    t(48, 54, 17, "Nexlif", C, 600) + ["Buy", "Rent", "Dashboard"].map((s, i) => t(560 + i * 64, 54, 13, s, "#aaa")).join("") + t(48, 122, 42, "Find a place to live", C, 600, 'letter-spacing="-1.6"') +
    r(48, 146, 704, 48, C, 24) + t(74, 176, 14, "Search by area", "#555") + r(660, 152, 86, 36, O, 18) + t(703, 175, 13, "Search", "#141414", 600, mid) +
    [["#C9D2CE", "#48645A"], ["#F2C3A9", "#A6411B"], ["#D8D0C2", "#5F574A"]].map(([a, b], i) => { const x = 48 + i * 240; return r(x, 222, 224, 240, "#232327", 16) + `<g transform="translate(${x + 14} 236) scale(1.114)">${house(0, 0, a, b)}</g>` + r(x + 18, 374, 120, 10, C, 5) + r(x + 18, 396, 80, 8, "#77757a", 4) + r(x + 18, 422, 62, 24, "#35353a", 12) + t(x + 49, 438, 11, ["For sale", "For rent", "For sale"][i], C, 500, mid); }).join(""));

  const travel = svg(800, 500, "#11191B",
    `<path d="M0 330 130 210 230 280 390 120 540 270 640 200 800 320V500H0Z" fill="#1E2C2F"/><path d="M0 410 170 320 330 390 500 290 680 390 800 350V500H0Z" fill="#2A3C3F"/>` + c(640, 110, 38, O) +
    t(48, 60, 17, "Vista Tours and Travels", C, 600) + t(604, 60, 13, "Tours", "#B8C0BF") + t(664, 60, 13, "About", "#B8C0BF") + t(720, 60, 13, "Book", "#B8C0BF") +
    t(48, 176, 54, "See the road", C, 600, 'letter-spacing="-2"') + t(48, 232, 54, "ahead.", C, 600, 'letter-spacing="-2"') +
    r(48, 370, 704, 82, C, 18) + ["Where to", "Dates", "Travellers"].map((a, i) => t(76 + i * 188, 406, 14, a, "#141414", 600) + r(76 + i * 188, 420, 100, 8, "#cfc7b8", 4)).join("") +
    r(636, 388, 96, 46, O, 23) + t(684, 416, 14, "Search", "#141414", 600, mid));

  const leaf = (x, y, f, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 40C-34 14-26-28 0-46C26-28 34 14 0 40Z" fill="${f}"/><path d="M0 58V-26" stroke="#151A14" stroke-width="3"/></g>`;
  const shop = svg(800, 500, "#151A14",
    t(48, 56, 17, "Neem", C, 600) + r(664, 34, 88, 34, O, 17) + t(708, 56, 13, "Cart", "#141414", 600, mid) + t(48, 118, 38, "New in store", C, 600, 'letter-spacing="-1.4"') +
    [["#DDE5CB", "#6E8F4E"], ["#F3D3C1", "#C8552D"], ["#EEE3C4", "#B98A2E"]].map(([a, b], i) => { const x = 48 + i * 240; return r(x, 150, 224, 312, "#20271E", 16) + r(x + 12, 162, 200, 176, a, 10) + leaf(x + 112, 250, b, 1.2) + r(x + 18, 360, 118, 10, C, 5) + r(x + 18, 382, 70, 8, "#77806f", 4) + r(x + 18, 410, 188, 36, i ? "#374234" : C, 18) + t(x + 112, 433, 13, "Add to cart", i ? C : "#141414", 600, mid); }).join(""));

  const ride = svg(800, 500, "#1A1815",
    t(56, 62, 17, "Bikeage", C, 600) + t(56, 208, 48, "Ride together,", C, 600, 'letter-spacing="-2"') + t(56, 260, 48, "stay together.", C, 600, 'letter-spacing="-2"') +
    ["Live location", "Group chat", "Shared expenses"].map((s, i) => r([56, 176, 286][i], 296, [110, 100, 132][i], 32, "#34302a", 16) + t([111, 226, 352][i], 317, 12, s, C, 500, mid)).join("") +
    phone(510, 34, "#E4DDCE", `<path d="M0 130C60 110 90 170 210 140M60 40C80 160 30 220 70 330M150 40C130 140 190 230 160 330" fill="none" stroke="#fff" stroke-width="12"/><path d="M40 290C90 270 60 200 112 176S150 110 168 86" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>` +
      c(40, 290, 13, "#141414") + c(112, 176, 13, "#141414") + c(168, 86, 15, "#fff") + c(168, 86, 8, O) + r(10, 316, 190, 114, "#FFFDF9", 20) + t(28, 346, 15, "Weekend ride", "#141414", 600) + [0, 1, 2].map(i => c(38 + i * 20, 368, 11, ["#141414", O, "#A9A192"][i])).join("") + r(28, 390, 154, 28, "#141414", 14) + t(105, 409, 12, "Share location", C, 600, mid)));

  /* Laptop screens, picked by `screen` in data.js */
  const W = "#FFFDF9", K = "#141414", L = "#E4DED3";
  const note = (x, y, rot, f, a, b) => `<g transform="rotate(${rot} ${x + 65} ${y + 55})">${r(x, y, 130, 110, f, 4)}${t(x + 14, y + 34, 14, a, K, 600)}${t(x + 14, y + 54, 14, b, K, 600)}</g>`;
  const define = svg(640, 400, W, t(40, 56, 22, "What is the problem?", K, 600) + r(40, 76, 560, 2, L, 0) +
    note(52, 118, -4, "#FFD8C7", "Orders get", "lost") + note(214, 104, 3, "#EFE8DB", "No shared", "list") + note(376, 124, -2, "#EFE8DB", "Too many", "steps") +
    `<path d="M120 246C150 300 210 316 262 316M276 226C276 260 290 280 300 292M440 246C430 290 400 312 376 316" fill="none" stroke="${K}" stroke-width="2"/>` + r(230, 292, 190, 58, O, 29) + t(325, 327, 17, "One clear goal", K, 600, 'text-anchor="middle"'));
  const research = svg(640, 400, W, t(40, 56, 22, "What people told us", K, 600) + r(40, 76, 560, 2, L, 0) +
    [["Hard to find", 250, O], ["Too slow", 196, K], ["Confusing words", 150, K], ["Needs an app", 74, K]].map(([a, w, f], i) => t(40, 124 + i * 66, 14, a, "#555") + r(40, 134 + i * 66, 280, 16, "#EFE8DB", 8) + r(40, 134 + i * 66, w, 16, f, 8)).join("") +
    [0, 1, 2].map(i => r(368, 104 + i * 88, 232, 72, "#F4EEE3", 10) + c(398, 140 + i * 88, 14, i ? "#CFC7B8" : O) + r(424, 126 + i * 88, 150, 8, "#BDB5A6", 4) + r(424, 144 + i * 88, 104, 8, "#D8D0C2", 4)).join(""));
  const ideate = svg(640, 400, W, t(40, 56, 22, "Ways to solve it", K, 600) + r(40, 76, 560, 2, L, 0) +
    [0, 1, 2].map(i => { const x = 40 + i * 196, on = i === 1; return r(x, 104, 168, 196, on ? "#FFE9DF" : "#F4EEE3", 12) + (on ? `<rect x="${x}" y="104" width="168" height="196" rx="12" fill="none" stroke="${O}" stroke-width="3"/>` : "") +
      [r(x + 18, 124, 132, 54, "#D9D1C3", 6) + [0, 1, 2].map(k => r(x + 18, 196 + k * 28, 132, 14, "#CFC7B8", 7)).join(""),
       r(x + 18, 124, 60, 60, O, 8) + r(x + 90, 124, 60, 60, "#F6B99F", 8) + r(x + 18, 196, 60, 60, "#F6B99F", 8) + r(x + 90, 196, 60, 60, "#F6B99F", 8) + r(x + 18, 270, 132, 14, K, 7),
       c(x + 84, 158, 32, "#D9D1C3") + r(x + 34, 210, 100, 12, "#CFC7B8", 6) + r(x + 18, 240, 60, 36, "#D9D1C3", 6) + r(x + 90, 240, 60, 36, "#D9D1C3", 6)][i] +
      t(x + 84, 336, 15, ["A long list", "A simple grid", "A profile"][i], on ? K : "#6f6b65", on ? 600 : 500, mid); }).join("") +
    r(276, 352, 88, 26, O, 13) + t(320, 370, 13, "Chosen", K, 600, mid));
  const design = svg(640, 400, "#EAE4D8", r(0, 0, 640, 36, W, 0) + c(20, 18, 6, O) + t(36, 23, 13, "Home screen", K, 600) +
    [0, 1, 2].map(i => { const x = 64 + i * 178; return r(x, 66, 156, 300, W, 18) + r(x + 14, 84, 70, 10, K, 5) + r(x + 14, 108, 128, [96, 52, 130][i], i === 1 ? O : "#D9D1C3", 10) + r(x + 14, [218, 174, 252][i], 128, 8, "#BDB5A6", 4) + r(x + 14, [234, 190, 268][i], 88, 8, "#D8D0C2", 4) + r(x + 14, 322, 128, 28, i === 1 ? K : L, 14); }).join("") +
    `<rect x="236" y="60" width="168" height="312" rx="4" fill="none" stroke="${O}" stroke-width="2"/>` + [[236, 60], [404, 60], [236, 372], [404, 372]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="${W}" stroke="${O}" stroke-width="2"/>`).join(""));
  const code = [["export function", 0, O], ["  Orders({ shop }) {", 0, C], ["  const list = useOrders(shop)", 0, C], ["", 0, C], ["  return (", 0, O], ["    &lt;List items={list}>", 0, C], ["      &lt;NewOrder />", 0, "#F0B79C"], ["    &lt;/List>", 0, C], ["  )", 0, O], ["}", 0, C]];
  const build = svg(640, 400, "#191919", r(0, 0, 640, 36, "#242424", 0) + r(16, 0, 116, 36, "#191919", 0) + t(32, 23, 13, "orders.jsx", C) +
    code.map(([s, , f], i) => t(24, 72 + i * 26, 14, i + 1, "#6b6966", 400) + `<text x="54" y="${72 + i * 26}" font-size="15" fill="${f}" font-family="ui-monospace,Menlo,monospace" xml:space="preserve">${s}</text>`).join("") +
    r(400, 66, 210, 232, C, 12) + t(420, 100, 16, "Orders", K, 600) + [0, 1, 2].map(i => r(420, 118 + i * 42, 170, 32, "#E9E1D3", 8) + c(438, 134 + i * 42, 6, i ? "#BDB5A6" : O) + r(454, 130 + i * 42, 84, 8, "#A9A192", 4)).join("") + r(420, 252, 170, 30, O, 15) + t(505, 272, 13, "New order", K, 600, 'text-anchor="middle"') +
    r(0, 344, 640, 56, "#242424", 0) + c(32, 372, 6, "#2FB968") + t(48, 377, 14, "Build finished. Live.", C));

  const portrait = `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Placeholder portrait"><path d="M36 500c4-104 62-150 122-164v-50h84v50c60 14 118 60 122 164Z" fill="#6F6C68"/><path d="M158 306c26 26 58 26 84 0v36c-24 30-60 30-84 0Z" fill="#85817C"/><ellipse cx="200" cy="212" rx="76" ry="94" fill="#A39F99"/><path d="M118 214c-12-84 28-124 84-124s94 42 80 124c-8-44-26-66-60-68-40-2-90 4-104 68Z" fill="#4B4946"/></svg>`;
  return { projects: { clinic, tokens, homes, travel, shop, ride }, screens: { empathize: research, define, ideate, design, build }, portrait };
})();
