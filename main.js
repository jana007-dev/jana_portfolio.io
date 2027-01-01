const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Render content from data.js ---------- */
document.title = `${SITE.name}, ${SITE.roles[0]}`;
$$("[data-text]").forEach(el => (el.textContent = SITE[el.dataset.text]));
$(".hero-name").innerHTML = `I'm ${SITE.name}`.split(" ").map((w, i) => `<span class="mask"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
$(".hero-role").textContent = new Intl.ListFormat("en-GB").format(SITE.roles);
const factList = facts => facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
$("#hero-facts").innerHTML = factList(SITE.facts);

const picture = (image, fallback, alt) => (image ? `<img src="${esc(image)}" alt="${esc(alt)}">` : fallback);
const listItem = name => `<li><button type="button">${esc(name)}</button></li>`;

$("#project-list").innerHTML = SITE.projects.map(p => listItem(p.name)).join("");
const shot = p => picture(p.image, MOCKS.projects[p.mock] || MOCKS.projects.clinic, p.name) + (p.image ? "" : `<span class="sample">Sample image</span>`);
$("#preview").innerHTML = SITE.projects.map(p => `<div>${shot(p)}</div>`).join("");

$("#step-list").innerHTML = SITE.process.map(s => listItem(s.title)).join("");
$("#step-stage").innerHTML = SITE.process.map(s => `<div class="step"><h3>${esc(s.title)}</h3><strong>${esc(s.summary)}</strong><p>${esc(s.text)}</p></div>`).join("");
$("#screens").innerHTML = SITE.process.map(s => `<div>${picture(s.image, MOCKS.screens[s.screen] || MOCKS.screens.design, s.title)}</div>`).join("");

const A = SITE.about;
$("#about-title").textContent = A.title;
$("#about-sub").textContent = A.subtitle;
$("#badge").textContent = A.badge;
$("#photo").innerHTML = picture(A.photo, MOCKS.portrait, SITE.name);
const findProject = name => SITE.projects.find(p => p.name === name);
$("#path").innerHTML = A.stops.map(s => `<li class="stop"><div class="year reveal" aria-hidden="true">${esc(s.year)}</div><i class="dot"></i>
  <div class="stop-text reveal"><span>${esc(s.when)}</span><h3>${esc(s.title)}</h3><span>${esc(s.where)}</span><p>${esc(s.text)}</p>
  ${s.work.length ? `<ul class="pills">${s.work.map(w => `<li>${findProject(w) ? `<button type="button" aria-haspopup="dialog">${esc(w)}</button>` : esc(w)}</li>`).join("")}</ul>` : ""}</div></li>`).join("");
$$("#path button").forEach(b => (b.onclick = () => openProject(findProject(b.textContent))));
$("#cv").href = A.cvUrl;

/* Icons come from the simple-icons CDN, then a mirror (black only), then a text tile. */
function icon({ name, icon: slug, short }) {
  const text = () => Object.assign(document.createElement("span"), { className: "ico ico-text", textContent: short || name.slice(0, 2) });
  if (!slug) return text();
  const img = Object.assign(new Image(), { className: "ico", alt: "", src: `https://cdn.simpleicons.org/${slug}` });
  img.onerror = () => {
    img.onerror = () => img.replaceWith(text());
    img.src = `https://cdn.jsdelivr.net/npm/simple-icons/icons/${slug}.svg`;
  };
  return img;
}
const allTools = SITE.tools.flatMap(g => g.items);
A.logos.forEach(name => {
  const el = icon(allTools.find(t => t.name === name) || { name });
  el.title = name;
  $("#logos").append(el);
});

const C = SITE.contact;
$("#contact-title").innerHTML = `<span>${esc(C.line1)}</span><span class="o">${esc(C.line2)}</span>`;
$("#contact-text").textContent = C.text;
const glyph = {
  Behance: '<text x="12" y="18" text-anchor="middle" font-size="18" font-weight="700" letter-spacing="-1" fill="currentColor">Bē</text>',
  Email: '<path d="M3 6h18v12H3zM3 7l9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  LinkedIn: '<path fill="currentColor" d="M4 9h4v12H4zM6 3a2.2 2.2 0 1 1 0 4.400a2.200 2.200 0 0 1 0-4.400zM10 9h3.800v1.700c.7-1.200 2-2 3.700-2 3 0 4.500 1.900 4.500 5.300v7h-4v-6.300c0-1.700-.6-2.700-1.900-2.700-1.400 0-2.100 1-2.100 2.700V21h-4z"/>',
  GitHub: '<path fill="currentColor" d="M12 .3a12 12 0 0 0-3.800 23.380c.6.120.830-.260.830-.570L9 21.070c-3.340.720-4.040-1.610-4.040-1.610-.550-1.390-1.340-1.760-1.340-1.760-1.080-.740.090-.730.090-.730 1.200.090 1.840 1.240 1.840 1.240 1.070 1.830 2.810 1.300 3.500 1 .1-.780.420-1.310.760-1.610-2.670-.300-5.470-1.330-5.470-5.930 0-1.310.470-2.380 1.240-3.220-.140-.300-.540-1.520.100-3.180 0 0 1-.320 3.300 1.230a11.500 11.500 0 0 1 6.020 0c2.280-1.550 3.290-1.230 3.290-1.230.640 1.660.240 2.880.120 3.180a4.650 4.650 0 0 1 1.230 3.220c0 4.610-2.800 5.620-5.480 5.920.420.360.810 1.100.810 2.220l-.010 3.290c0 .310.200.690.820.570A12 12 0 0 0 12 .3"/>',
};
$("#contact-rows").innerHTML = [["Email", SITE.email, `mailto:${SITE.email}`], ...SITE.links.map(l => [l.icon, l.label, l.url])]
  .map(([k, label, url]) => `<li><a href="${esc(url)}"><svg viewBox="0 0 24 24" aria-hidden="true">${glyph[k]}</svg><b style="font-weight:500">${k}</b><span>${esc(label)}</span></a></li>`).join("");
$("#chat").innerHTML = `<div class="chat-head"><i>${picture(A.photo, MOCKS.portrait, "")}</i>${esc(SITE.name)}</div>
  <ol>${C.chat.map((m, i) => `<li class="${m.from === "me" ? "me" : ""}" style="--i:${i}">${esc(m.text)}</li>`).join("")}</ol>
  <a class="btn btn-green" href="mailto:${esc(SITE.email)}">${esc(C.button)}</a>`;

$("#foot-line").innerHTML = `${esc(SITE.footer.line1)}<span>${esc(SITE.footer.line2)}</span>`;
$("#socials").innerHTML = SITE.links.map(l => `<a href="${esc(l.url)}">${esc(l.icon)}</a>`).join("");
const giant = $("#giant"), giantText = $(".giant-text");
giantText.innerHTML = [...SITE.name].map((ch, i) => `<span aria-hidden="true" style="--i:${i}">${esc(ch)}</span>`).join("");

/* ---------- Mobile menu ---------- */
const nav = $(".nav"), menuBtn = $(".menu-btn");
const setMenu = open => { nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); menuBtn.textContent = open ? "Close" : "Menu"; };
menuBtn.onclick = () => setMenu(!nav.classList.contains("open"));
$$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

/* ---------- Work: list swaps the preview ---------- */
const mark = (els, n) => els.forEach((el, i) => { el.classList.toggle("on", i === n); el.classList.toggle("past", i < n); });
const press = (list, n) => $$("button", list).forEach((b, i) => b.setAttribute("aria-pressed", i === n));
const projectItems = $$("#project-list li"), previews = [...$("#preview").children];
let projectNow = 0;
function showProject(n) {
  projectNow = n;
  const p = SITE.projects[n];
  mark(projectItems, n); mark(previews, n); press($("#project-list"), n);
  $("#p-name").textContent = p.name;
  $("#p-cap").textContent = p.caption;
  $("#p-view").setAttribute("aria-label", `View ${p.name}`);
}
projectItems.forEach((li, i) => ["mouseenter", "focusin", "click"].forEach(ev => li.addEventListener(ev, () => showProject(i))));
showProject(0);

/* ---------- Project details: View opens them over the page ---------- */
const dialog = $("#project");
function openProject(p) {
  const tabs = p.parts.length > 1;
  $("#d-name").textContent = p.name;
  $("#d-body").innerHTML = `<div class="d-top"><div class="d-shot">${shot(p)}</div>
      <div><p class="d-about">${esc(p.about)}</p><dl class="facts d-facts">${factList(p.facts)}</dl>
      ${p.link ? `<a class="btn btn-sm" href="${esc(p.link.url)}" target="_blank" rel="noopener">${esc(p.link.label)}</a>` : ""}</div></div>
    <h3>${esc(p.partsTitle)}</h3>
    ${tabs ? `<div class="d-tabs" role="tablist" aria-label="${esc(p.partsTitle)}">${p.parts.map((g, i) => `<button type="button" role="tab" id="tab-${i}" aria-controls="part-${i}">${esc(g.name)}</button>`).join("")}</div>` : ""}
    <div class="d-parts">${p.parts.map((g, i) => `<div class="d-part"${tabs ? ` id="part-${i}" role="tabpanel" aria-labelledby="tab-${i}"` : ""}>${g.text ? `<p>${esc(g.text)}</p>` : ""}
      <ul>${g.items.map(([a, b]) => `<li><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join("")}</ul></div>`).join("")}</div>`;
  const buttons = $$("[role=tab]", dialog), parts = $$(".d-part", dialog);
  const pick = n => {
    parts.forEach((el, i) => el.classList.toggle("on", i === n));
    buttons.forEach((b, i) => { b.setAttribute("aria-selected", i === n); b.tabIndex = i === n ? 0 : -1; });
  };
  buttons.forEach((b, i) => {
    b.onclick = () => pick(i);
    b.onkeydown = e => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1 }[e.key];
      if (to === undefined) return;
      const n = (to + buttons.length) % buttons.length;
      pick(n); buttons[n].focus();
    };
  });
  pick(0);
  dialog.showModal();
  dialog.scrollTop = 0;
}
$("#p-view").onclick = $("#preview").onclick = () => openProject(SITE.projects[projectNow]);
$("#d-close").onclick = () => dialog.close();
dialog.addEventListener("click", e => e.target === dialog && dialog.close()); // a click outside the sheet

/* ---------- Process: scroll or click changes the step ---------- */
const processEl = $("#process"), pin = $(".pin");
const stepItems = $$("#step-list li"), steps = $$(".step"), screens = [...$("#screens").children];
let step = -1;
function showStep(n) {
  if (n === step) return;
  step = n;
  mark(stepItems, n); mark(steps, n); mark(screens, n); press($("#step-list"), n);
}
const isPinned = () => getComputedStyle(pin).position === "sticky";
let pinned = isPinned();
const pinRoom = () => processEl.offsetHeight - innerHeight;
stepItems.forEach((li, i) => li.addEventListener("click", () => {
  if (pinned) scrollTo({ top: pageTop(processEl) + pinRoom() * (i + .5) / steps.length });
  else showStep(i);
}));
showStep(0);

/* ---------- Tools: hovering an icon flips the featured card ---------- */
const flip = $(".flip");
let toolNow = null, flipTimer;
function fillTool(t) { $(".big-icon").replaceChildren(icon(t)); $("p", flip).textContent = t.name; }
function showTool(t, tile) {
  if (t === toolNow) return;
  const first = !toolNow;
  toolNow = t;
  $$(".tile").forEach(el => { el.classList.toggle("on", el === tile); el.setAttribute("aria-pressed", el === tile); });
  if (first || calm) return fillTool(t);
  clearTimeout(flipTimer);
  flip.classList.add("out");
  flipTimer = setTimeout(() => {
    fillTool(toolNow);
    flip.classList.replace("out", "pre");
    void flip.offsetWidth; // apply the turned position before animating back
    flip.classList.remove("pre");
  }, 280);
}
let openFeatured;
SITE.tools.forEach(group => {
  const row = Object.assign(document.createElement("div"), { className: "tool-row", innerHTML: `<h3>${esc(group.category)}</h3><div class="tiles"></div>` });
  group.items.forEach(t => {
    const tile = Object.assign(document.createElement("button"), { className: "tile", type: "button", title: t.name });
    tile.setAttribute("aria-label", t.name);
    tile.append(icon(t));
    ["mouseenter", "focus", "click"].forEach(ev => tile.addEventListener(ev, () => showTool(t, tile)));
    $(".tiles", row).append(tile);
    if (!openFeatured || t.name === SITE.featuredTool) openFeatured = () => showTool(t, tile);
  });
  $("#tool-rows").append(row);
});
openFeatured();

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
$$(".reveal").forEach(el => io.observe(el));
new IntersectionObserver(([e]) => giant.classList.toggle("in", e.isIntersecting), { threshold: .15 }).observe(giant);

/* ---------- The orange line ----------
   Waypoints are read from the real layout, joined with a smooth curve, and
   revealed as you scroll. Every frame the waypoints sway a little, more when
   scrolling fast, so the curve keeps morphing. */
const river = $("#river canvas"), ink = river.getContext("2d");
let canvasH = 0, lineW = 8, lineColor = "", procTop = 0, procRoom = 1;
const stops = $$(".stop"); let firstStop = 0; // index of the first stop among the waypoints
let points = [], reach = [], lengths = [], pageH = 0, heroPart = 0;

// offset* ignores transforms, so reveal animations don't disturb the path
function pageTop(el) { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; }
function box(el) {
  let x = 0; for (let e = el; e; e = e.offsetParent) x += e.offsetLeft;
  const y = pageTop(el), w = el.offsetWidth, h = el.offsetHeight;
  return { x, y, w, h, r: x + w, b: y + h, cx: x + w / 2, cy: y + h / 2 };
}

function buildPoints() {
  const W = document.documentElement.clientWidth, small = W <= 900;
  const p = [], add = (x, y, sway = 10) => p.push([x, y, sway]);
  const hero = box($(".hero")), pic = box($(".hero .photo")), card = box($("#preview")), foot = box($(".preview-foot"));
  const proc = box(processEl), lap = box($("#laptop")), about = box($("#path")), head = box($("#about-title")), end = box($(".about-end"));
  const tool = box($("#featured")), con = box($("#contact")), chat = box($("#chat")), grid = box($(".contact-grid")), name = box(giant);
  const m = card.r > 0 ? W - card.r : 24;        // side margin
  const out = small ? Math.min(40, m * .4) : Math.min(58, m * .55);             // how far the line sits outside a card
  const H = hero.h;

  // Hero: sweep across the bottom and behind the photo
  if (small) { add(-60, pic.y + pic.h * .3); add(pic.cx, pic.y + pic.h * .8); add(pic.r + 26, pic.y + pic.h * .66); add(pic.r + (W - pic.r) * .62, pic.y + pic.h * .3); add(W - m * .35, pic.b + 30); }
  else { add(-60, H * .80); add(W * .13, H * .90); add(W * .36, H * .93); add(pic.x + 40, pic.y + pic.h * .8); add(pic.r + out * .7, pic.y + pic.h * .55); }
  // Work: down the right edge, behind the card, out to its left
  add(W - m * .4, H * .97); add(card.r - card.w * .12, card.y + card.h * .22); add(card.cx, card.y + card.h * .6);
  add(card.x + 20, card.y + card.h * .8);
  if (!small) add(card.x - 130, card.b - 10);
  add(small ? -30 : card.x - 90, foot.b + 50); add(W * .55, foot.b + 95);
  // Process: weave behind the laptop
  if (pinned) {
    const n = Math.max(3, Math.round(proc.h / (innerHeight * .62)));
    for (let k = 0; k < n; k++) add(k % 2 ? lap.x + lap.w * .28 : lap.r + out * .5, proc.y + proc.h * (k + .6) / n, 16);
  } else {
    if (small) add(W + 30, foot.b + 150), add(W + 40, lap.y - 130); // stay clear of the text
    add(lap.r + out * .4, lap.y - 20); add(lap.cx, lap.cy); add(lap.x + lap.w * .2, lap.b + 40); }
  // Journey: through the dot of every stop, bending between them
  if (small) add(11, head.y - 90, 2), add(11, head.y + 70, 2);
  else add(W * .7, head.y - 70), add(W * .66, head.y + 60);
  firstStop = p.length + 1;
  stops.forEach((el, i) => {
    const dot = box($(".dot", el)), side = i % 2 ? 1 : -1;
    const y0 = i ? box($(".dot", stops[i - 1])).cy : dot.cy - 120;
    add(dot.cx + side * (small ? 9 : 64), (y0 + dot.cy) / 2, small ? 2 : 6);
    add(dot.cx, dot.cy, 0);
  });
  const b = end.b;
  // Tools: out to the left, then around the featured card
  add(small ? 11 : about.cx - 70, end.y - 20, 2); add(small ? 8 : about.cx - 150, b + 20, 3); add(W * .34, b + 84);
  if (small) add(W * .7, b + 66), add(W + 40, b + 130), add(W + 40, tool.y - 110);
  else add(W * .55, b + 104);
  add(tool.cx, tool.y - 46); add(tool.r + out * .8, tool.y + tool.h * .3); add(tool.r + out * .7, tool.y + tool.h * .75);
  add(tool.cx, tool.b + 46); add(tool.x - 60, tool.b + 62);
  // Contact: turn back and frame the chat
  if (small) add(-40, con.y), add(-40, chat.y - 90);
  else add(W * .4, con.y - 40), add(W * .32, con.y + 22), add(W * .42, con.y + 78);
  add(chat.x + chat.w * .3, chat.y - 44, 6); add(chat.r - 40, chat.y - 36, 6); add(chat.r + out * .75, chat.y + 60, 6); add(chat.r + out * .75, chat.b - 60, 6);
  add(chat.r - 50, chat.b + 38, 6); add(small ? W * .55 : chat.x + 30, Math.max(chat.b + 44, grid.b + 30)); add(W * (small ? .22 : .3), grid.b + 80); add(-60, grid.b + 120);
  // Footer: across the page above the giant name
  add(-120, name.y - 260); add(-60, name.y - 90); add(W * .22, name.y - 62); add(W * .5, name.y - 104); add(W * .78, name.y - 48); add(W + 60, name.y - 96);
  return p;
}

// Centripetal Catmull-Rom through the waypoints, as cubic segments
function segments(p) {
  const segs = [];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    const d = (a, b) => Math.max(Math.sqrt(Math.hypot(a[0] - b[0], a[1] - b[1])), .01);
    const d1 = d(p0, p1), d2 = d(p1, p2), d3 = d(p2, p3), q = [p1[0], p1[1]];
    for (const [a, b, e, f] of [[p0, p1, p2, [d1, d2]], [p3, p2, p1, [d3, d2]]])
      for (const k of [0, 1]) {
        const [u, v] = f, g = 3 * u * (u + v);
        q.push(a === b ? b[k] : (u * u * e[k] - v * v * a[k] + (2 * u * u + 3 * u * v + v * v) * b[k]) / g);
      }
    segs.push([...q, p2[0], p2[1]]);
  }
  return segs;
}
// The canvas is only a little taller than the screen and follows the scroll in
// steps. A page-tall layer repainted every frame lags and flickers.
const PAD = 320, SNAP = 160;
function paint(segs, end) {
  const top = Math.max(0, Math.min(pageH - canvasH, Math.floor((scrollY - PAD) / SNAP) * SNAP));
  river.style.transform = `translate3d(0, ${top}px, 0)`;
  const scale = river.width / river.clientWidth;
  ink.setTransform(1, 0, 0, 1, 0, 0);
  ink.clearRect(0, 0, river.width, river.height);
  ink.setTransform(scale, 0, 0, scale, 0, -top * scale);
  ink.lineWidth = lineW; ink.strokeStyle = lineColor; ink.lineCap = ink.lineJoin = "round";
  ink.beginPath();
  const last = Math.min(segs.length - 1, Math.floor(end));
  let open = false;
  for (let i = 0; i <= last; i++) {
    let s = segs[i];
    if (Math.max(s[1], s[3], s[5], s[7]) < top - 20 || Math.min(s[1], s[3], s[5], s[7]) > top + canvasH + 20) { open = false; continue; }
    if (i === last && end < segs.length) s = cut(s, end - last);
    if (!open) ink.moveTo(s[0], s[1]);
    ink.bezierCurveTo(s[2], s[3], s[4], s[5], s[6], s[7]);
    open = true;
  }
  ink.stroke();
}
function sizeCanvas() {
  const W = document.documentElement.clientWidth, dpr = Math.min(2, devicePixelRatio || 1);
  canvasH = Math.min(pageH, innerHeight + PAD * 2 + SNAP);
  const w = Math.round(W * dpr), h = Math.round(canvasH * dpr);
  if (river.width !== w || river.height !== h) { river.width = w; river.height = h; river.style.height = `${canvasH}px`; }
  lineW = W <= 900 ? 6 : 8;
  lineColor = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
}
// First part of a cubic segment, up to t (de Casteljau)
function cut(s, t) {
  const mix = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const a = [s[0], s[1]], b = [s[2], s[3]], c = [s[4], s[5]], e = [s[6], s[7]];
  const ab = mix(a, b), bc = mix(b, c), ce = mix(c, e), abc = mix(ab, bc), bce = mix(bc, ce);
  return [...a, ...ab, ...abc, ...mix(abc, bce)];
}
// Fraction of total length -> segment index plus position within it
function toSegment(part) {
  const want = part * lengths[lengths.length - 1];
  let a = 0, b = lengths.length - 1;
  while (a < b) { const mid = (a + b) >> 1; lengths[mid] < want ? (a = mid + 1) : (b = mid); }
  if (part >= .9999) return points.length - 1;
  const lo = lengths[a - 1] ?? 0;
  return a ? (a - 1 + (want - lo) / Math.max(.01, lengths[a] - lo)) / 40 : 0;
}

function layout() {
  pinned = isPinned();
  // Fit the giant name to the full page width
  const fs = parseFloat(getComputedStyle(giant).fontSize);
  const fit = .985 * fs * document.documentElement.clientWidth / giantText.getBoundingClientRect().width;
  // Ignore sub-pixel differences: each resize triggers another layout, which would never settle
  if (Math.abs(fit - fs) > .5) giant.style.fontSize = `${fit}px`;
  pageH = document.documentElement.scrollHeight;
  points = buildPoints();
  procTop = pageTop(processEl); procRoom = Math.max(1, pinRoom());
  sizeCanvas();

  // reach[i] = page depth at which fraction i/N of the line should be drawn.
  // The lowest point so far, then averaged, so loops draw steadily.
  const STEP = 24, raw = [], xy = [];
  for (const s of segments(points)) for (let j = 0; j < 40; j++) {
    const t = j / 40, u = 1 - t, at = k => u * u * u * s[k] + 3 * u * u * t * s[k + 2] + 3 * u * t * t * s[k + 4] + t * t * t * s[k + 6];
    xy.push([at(0), at(1)]);
  }
  let len = 0, low = 0, next = 0, heroLen = 0;
  lengths = [];
  xy.forEach((a, i) => {
    if (i) len += Math.hypot(a[0] - xy[i - 1][0], a[1] - xy[i - 1][1]);
    lengths.push(len);
    if (i === 5 * 40) heroLen = len; // end of the hero sweep, always drawn on load
    low = Math.max(low, a[1]);
    while (next <= len) { raw.push(low); next += STEP; }
  });
  heroPart = heroLen / len;
  const R = Math.round(900 / STEP);
  reach = raw.map((_, i) => {
    const w = Math.min(R, i, raw.length - 1 - i); let sum = 0;
    for (let k = i - w; k <= i + w; k++) sum += raw[k];
    return sum / (2 * w + 1);
  });
  for (let i = 1; i < reach.length; i++) reach[i] = Math.max(reach[i], reach[i - 1]);
}

function targetProgress() {
  const y = scrollY, max = Math.max(1, pageH - innerHeight);
  if (calm || y >= max - 2) return 1;
  const depth = y + innerHeight * (.95 - .15 * Math.min(1, y / innerHeight) + .15 * Math.max(0, (y - max + innerHeight) / innerHeight));
  let a = 0, b = reach.length - 1;
  while (a < b) { const mid = (a + b) >> 1; reach[mid] < depth ? (a = mid + 1) : (b = mid); }
  const lo = reach[a - 1] ?? 0, f = a ? Math.min(1, (depth - lo) / Math.max(1, reach[a] - lo)) : 0;
  return Math.max(heroPart, (a - 1 + f) / (reach.length - 1));
}

let drawn = 0, lastY = scrollY, energy = 0, lastT = 0;
function frame(now) {
  const dt = Math.min(250, now - lastT || 16); lastT = now; // real elapsed time, so the line keeps up on slow phones
  const v = Math.abs(scrollY - lastY) / dt; lastY = scrollY;
  energy += (Math.min(1, v / 3) - energy) * (1 - Math.exp(-dt / 220));
  drawn += (targetProgress() - drawn) * (1 - Math.exp(-dt / (scrollY < 50 ? 650 : 190)));

  const time = now / 1000, amp = calm ? 0 : 1 + energy * 1.6;
  const moved = points.map(([x, y, s], i) => [x + Math.sin(time * .8 + i * 1.7) * s * amp, y + Math.cos(time * .65 + i * 2.1) * s * .7 * amp]);
  const end = toSegment(drawn);
  paint(segments(moved), end);
  // A stop lights up when the line reaches its dot (waypoints alternate: bend, dot)
  stops.forEach((el, i) => el.classList.toggle("on", end >= firstStop + i * 2 - .03));
  if (pinned) {
    const k = (scrollY - procTop) / procRoom;
    showStep(Math.max(0, Math.min(steps.length - 1, Math.floor(k * steps.length))));
  }
  if (!calm) requestAnimationFrame(frame);
}

function relayout() { layout(); if (calm) { drawn = 1; frame(0); } }
relayout();
let relayoutTimer;
new ResizeObserver(() => { clearTimeout(relayoutTimer); relayoutTimer = setTimeout(relayout, 80); }).observe(document.body);
addEventListener("resize", relayout);
document.fonts.ready.then(relayout);
if (!calm) requestAnimationFrame(frame);
else addEventListener("scroll", () => frame(0), { passive: true });
