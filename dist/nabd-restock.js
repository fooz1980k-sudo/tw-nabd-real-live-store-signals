import { LitElement as U, nothing as F, html as o, css as T } from "lit";
import { property as Y, state as C } from "lit/decorators.js";
const u = () => window.salla ?? window.Salla, S = async () => {
  var t, a;
  try {
    await ((a = (t = u()) == null ? void 0 : t.onReady) == null ? void 0 : a.call(t));
  } catch {
  }
}, W = () => {
  var t, a, e, r, i;
  try {
    const s = ((a = (t = u()) == null ? void 0 : t.lang) == null ? void 0 : a.locale) ?? ((i = (r = (e = u()) == null ? void 0 : e.config) == null ? void 0 : r.get) == null ? void 0 : i.call(r, "user.language_code"));
    if (typeof s == "string" && s) return s.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, K = () => W() === "en", l = (t, a) => K() ? a : t, y = (t, a = "") => {
  if (t == null) return a;
  if (typeof t == "string") {
    const e = t.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return y(JSON.parse(e), a);
      } catch {
      }
    return e || a;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const e = t, r = e[W()] ?? e.ar ?? e.en ?? Object.values(e).find((i) => typeof i == "string" && i);
    return typeof r == "string" && r.trim() ? r : a;
  }
  return a;
}, p = (t, a = "") => {
  const e = Array.isArray(t) ? t[0] : t, r = typeof e == "object" && e ? e.value : e;
  return r == null || r === "" ? a : String(r);
}, d = (t, a = 0) => {
  const e = Number(t);
  return t === "" || t == null || !Number.isFinite(e) ? a : e;
}, h = (t, a = !1) => t == null || t === "" ? a : t === !0 || t === "true" || t === 1 || t === "1", m = (t) => {
  const a = typeof t == "object" && t ? t.amount : t, e = Number(a);
  return Number.isFinite(e) ? e : 0;
}, X = (t) => {
  if (!t) return null;
  const a = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(a) && a > Date.now() ? a : null;
};
function H(t) {
  var c, b, f, v, g, G, _, j, q;
  const a = m(t == null ? void 0 : t.sale_price), e = m((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), r = a && a < e ? a : m(t == null ? void 0 : t.price) || e, i = Math.max(m(t == null ? void 0 : t.regular_price), m(t == null ? void 0 : t.price), r), s = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map(($) => String(($ == null ? void 0 : $.url) ?? $ ?? "")).filter(Boolean), n = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((c = t == null ? void 0 : t.image) == null ? void 0 : c.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? s[0] ?? ""),
    images: s,
    price: r,
    regular: i,
    discount: i > r ? Math.round((1 - r / i) * 100) : 0,
    rating: m(((b = t == null ? void 0 : t.rating) == null ? void 0 : b.stars) ?? ((f = t == null ? void 0 : t.rating) == null ? void 0 : f.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: m((v = t == null ? void 0 : t.rating) == null ? void 0 : v.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : m(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: n == null || n === "" || !Number.isFinite(Number(n)) ? null : Number(n),
    endsAt: X((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((g = t == null ? void 0 : t.category) == null ? void 0 : g.name) ?? ((_ = (G = t == null ? void 0 : t.categories) == null ? void 0 : G[0]) == null ? void 0 : _.name) ?? ""),
    brand: String(((j = t == null ? void 0 : t.brand) == null ? void 0 : j.name) ?? ""),
    promo: String(((q = t == null ? void 0 : t.promotion) == null ? void 0 : q.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const Q = (t) => (Array.isArray(t) ? t : []).map((a) => Number(typeof a == "object" && a ? a.value : a)).filter((a) => Number.isFinite(a) && a > 0), w = /* @__PURE__ */ new Map();
async function V(t) {
  var r, i, s;
  const a = (r = u()) == null ? void 0 : r.product;
  if (!a) return null;
  const e = a.getDetails ? a.getDetails.bind(a) : (s = (i = a.api) == null ? void 0 : i.getDetails) == null ? void 0 : s.bind(a.api);
  if (!e) return null;
  try {
    const n = await e(t, ["images", "sold_quantity", "category"]), c = H((n == null ? void 0 : n.data) ?? n);
    return c.name ? c : null;
  } catch {
    return null;
  }
}
async function Z(t) {
  await S();
  const a = "ids:" + t.join(",");
  return w.has(a) || w.set(a, Promise.all(t.map(V)).then((e) => e.filter((r) => !!r))), w.get(a);
}
async function R(t, a = [], e = 12) {
  await S();
  const r = `src:${t}:${a.join(",")}:${e}`;
  return w.has(r) || w.set(r, (async () => {
    var n, c, b, f;
    const i = (n = u()) == null ? void 0 : n.product, s = i != null && i.fetch ? i.fetch.bind(i) : (b = (c = i == null ? void 0 : i.api) == null ? void 0 : c.fetch) == null ? void 0 : b.bind(i.api);
    if (!s) return [];
    try {
      const v = { source: t, per_page: e };
      a.length && (v.source_value = a);
      const g = await s(v);
      return (Array.isArray(g == null ? void 0 : g.data) ? g.data : Array.isArray(g) ? g : ((f = g == null ? void 0 : g.data) == null ? void 0 : f.products) ?? []).map(H).filter((_) => _.name).slice(0, e);
    } catch {
      return [];
    }
  })()), w.get(r);
}
async function tt(t, a = "best_selling", e = 12) {
  const r = Q(t);
  if (r.length) return { items: (await Z(r)).slice(0, e), auto: !1 };
  let i = await R(a, [], e);
  return !i.length && a !== "latest" && (i = await R("latest", [], e)), { items: i, auto: !0 };
}
const L = (t) => {
  var a, e;
  try {
    const r = (e = (a = u()) == null ? void 0 : a.money) == null ? void 0 : e.call(a, t);
    if (r) return String(r);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${l("ر.س", "SAR")}`;
};
async function at(t, a = 1, e) {
  var r, i, s;
  await S();
  try {
    return await ((s = (i = (r = u()) == null ? void 0 : r.cart) == null ? void 0 : i.addItem) == null ? void 0 : s.call(i, e ? { id: t, quantity: a, notes: e } : { id: t, quantity: a })), !0;
  } catch {
    return !1;
  }
}
function J(t, a = !0) {
  var e, r, i;
  try {
    (i = a ? (e = u()) == null ? void 0 : e.success : (r = u()) == null ? void 0 : r.error) == null || i(t);
  } catch {
  }
}
const et = (t, a) => {
  var e, r, i;
  try {
    (i = (r = (e = u()) == null ? void 0 : e.event) == null ? void 0 : r.on) == null || i.call(r, t, a);
  } catch {
  }
}, A = "tw_smart_mem_v1", M = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function E() {
  try {
    return { ...M(), ...JSON.parse(localStorage.getItem(A) || "{}") };
  } catch {
    return M();
  }
}
function rt(t) {
  try {
    localStorage.setItem(A, JSON.stringify(t));
  } catch {
  }
}
function N(t) {
  const a = E();
  return t(a), rt(a), a;
}
function it() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(A), sessionStorage.setItem(A, "1");
  } catch {
  }
  return t ? N((a) => {
    a.visits += 1, a.last = Date.now();
  }) : E();
}
const D = (t, a = 1) => N((e) => {
  e.seen[t.id] = (e.seen[t.id] || 0) + a, e.prices = [...e.prices.slice(-29), t.price], t.category && (e.tags[t.category] = (e.tags[t.category] || 0) + a);
});
let O = !1;
function nt() {
  O || (O = !0, et("cart::item.added", (t) => {
    var e;
    const a = Number(((e = t == null ? void 0 : t.data) == null ? void 0 : e.product_id) ?? 0);
    a && N((r) => {
      r.carted.includes(a) || (r.carted = [...r.carted.slice(-40), a]);
    });
  }));
}
const st = () => {
  const t = innerWidth, a = navigator.userAgent;
  return /iPad|Tablet/i.test(a) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(a) || t < 700 ? "mobile" : "desktop";
}, ot = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var ct = Object.defineProperty, lt = (t, a, e, r) => {
  for (var i = void 0, s = t.length - 1, n; s >= 0; s--)
    (n = t[s]) && (i = n(a, e, i) || i);
  return i && ct(a, e, i), i;
};
const dt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, P = /* @__PURE__ */ new Set();
function gt(t) {
  const a = dt[t];
  if (!a || P.has(a)) return a;
  P.add(a);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(a)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), a;
}
const ut = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, ht = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], I = class I extends U {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), nt(), it();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((a) => {
      var e;
      a.some((r) => r.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var a;
    super.disconnectedCallback(), (a = this.io) == null || a.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const a = this.c, e = st();
    return !!(h(a.s_hide_mobile) && e === "mobile" || h(a.s_hide_desktop) && e !== "mobile");
  }
  vars(a = "") {
    const e = this.c, r = [], i = (n, c) => {
      c !== "" && c != null && r.push(`${n}:${c}`);
    };
    h(e.s_custom_colors) && (i("--a", e.s_accent || ""), i("--a2", e.s_accent2 || ""), i("--bgc", e.s_bg || ""), i("--fgc", e.s_text || ""), i("--cardc", e.s_card || "")), i("--r", `${d(e.s_radius, 22)}px`), i("--gap", `${d(e.s_gap, 18)}px`), i("--ts", `${d(e.s_title_size, 38)}px`), i("--fs", `${d(e.s_text_size, 16)}px`), i("--pt", `${d(e.s_pad_top, 56)}px`), i("--pb", `${d(e.s_pad_bottom, 56)}px`), i("--maxw", ut[p(e.s_width, "normal")] ?? "1240px"), i("--sh", ht[Math.max(0, Math.min(5, d(e.s_shadow, 2)))]), i("--ms", `${d(e.s_anim_ms, 700)}ms`), i("--ov", String(d(e.s_overlay, 45) / 100)), e.s_bg_image && i("--bgimg", `url("${String(e.s_bg_image)}")`);
    const s = gt(p(e.s_font, "inherit"));
    return s && i("font-family", `'${s}', inherit`), r.join(";") + (a ? ";" + a : "");
  }
  cls() {
    const a = this.c;
    return [
      "sec",
      `th-${p(a.s_theme, "auto")}`,
      `al-${p(a.s_align, "start")}`,
      `an-${p(a.s_anim, "rise")}`,
      `pt-${p(a.s_pattern, "none")}`,
      `bs-${p(a.s_btn_style, "pill")}`,
      h(a.s_border) ? "bordered" : "",
      h(a.s_stagger, !0) ? "stagger" : "",
      a.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(a, e = {}, r = "", i = "", s = !0) {
    if (this.hiddenNow()) return F;
    const n = this.c, c = y(n.eyebrow, e.eyebrow ?? ""), b = y(n.title, e.title ?? ""), f = y(n.subtitle, e.sub ?? ""), v = s && h(n.s_show_head, !0) && (c || b || f);
    return o`<section class="${this.cls()} ${r}" style=${this.vars(i)} id=${String(n.s_anchor || "") || F}>
      <div class="wrap">${v ? o`<header class="head">${c ? o`<span class="eyebrow">${c}</span>` : ""}${b ? o`<h2 class="title">${b}</h2>` : ""}${f ? o`<p class="sub">${f}</p>` : ""}</header>` : ""}
      ${a}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(a) {
    const e = a.filter(Boolean);
    return !e.length || !ot() || !h(this.c.s_hints, !0) ? "" : o`<aside class="hints" role="note"><b>💡 ${l("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((r) => o`<li>${r}</li>`)}</ul></aside>`;
  }
  card(a, e = {}) {
    var r;
    return o`<article class="pc ${a.available ? "" : "oos"}">
      <a class="ph" href=${a.url} @click=${() => D(a)}><img src=${a.image} alt=${a.name} loading="lazy" />${(r = e.badges) != null && r.length ? o`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${a.url} @click=${() => D(a)}>${a.name}</a>
        <div class="pr"><b>${L(a.price)}</b>${a.regular > a.price ? o`<s>${L(a.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && a.rating > 0 ? o`<div class="rt">★ ${a.rating.toFixed(1)}${a.ratingCount ? o` <small>(${a.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? o`<button class="btn sm" ?disabled=${!a.available} @click=${() => this.add(a)}>${a.available ? l("أضف للسلة", "Add to cart") : l("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(a, e = 1, r) {
    D(a, 3), await at(a.id, e, r) ? J(l("تمت الإضافة للسلة", "Added to cart")) : location.href = a.url;
  }
};
I.base = T`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  /* On dark themes a dark store colour disappears; lift it so icons, prices and buttons stay readable. */
  .th-dark, .th-midnight { --A: color-mix(in srgb, var(--a, var(--color-primary, #b88a44)) 62%, #fff); } .th-dark .btn:not(.ghost), .th-midnight .btn:not(.ghost) { color: #111; } .th-dark .bdg:not(.alt):not(.ok):not(.warn):not(.soft), .th-midnight .bdg:not(.alt):not(.ok):not(.warn):not(.soft) { color: #111; }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
let k = I;
lt([
  Y({ type: Object })
], k.prototype, "config");
var bt = Object.defineProperty, z = (t, a, e, r) => {
  for (var i = void 0, s = t.length - 1, n; s >= 0; s--)
    (n = t[s]) && (i = n(a, e, i) || i);
  return i && bt(a, e, i), i;
};
const B = class B extends k {
  constructor() {
    super(...arguments), this.back = [], this.out = [], this.rest = [], this.asked = [], this.seq = 0;
  }
  willUpdate(a) {
    a.has("config") && this.load();
  }
  async load() {
    const a = ++this.seq, e = this.c, r = (await tt(e.products, p(e.auto_source, "best_selling"), d(e.watch, 24))).items, i = E().avail, s = r.filter((n) => n.available && i[n.id] === !1);
    N((n) => {
      for (const c of r) n.avail[c.id] = c.available;
    }), a === this.seq && (this.back = s, this.out = r.filter((n) => !n.available).slice(0, d(e.limit, 4)), this.rest = h(e.show_available, !1) ? r.filter((n) => n.available && !s.includes(n)).slice(0, d(e.limit, 4)) : []);
  }
  async notify(a) {
    var e, r, i;
    await S();
    try {
      await ((i = (r = (e = u()) == null ? void 0 : e.product) == null ? void 0 : r.availabilitySubscribe) == null ? void 0 : i.call(r, { id: a.id })), this.asked = [...this.asked, a.id], J(l("بنعلمك أول ما يتوفر", "We will let you know when it is back"));
    } catch {
      location.href = a.url;
    }
  }
  render() {
    const a = this.c, e = `--cols:${d(a.cols, 4)};--mcols:${d(a.mcols, 2)}`;
    return !this.back.length && !this.out.length && !this.rest.length ? this.hints([l("لا توجد منتجات نافدة أو راجعة الآن؛ العنصر مخفي عن العملاء.", "Nothing sold out or back right now; hidden from shoppers.")]) || "" : this.shell(
      o`
      ${this.back.length ? o`<div class="sec-t">✅ ${y(a.back_title, l("رجع للمخزون منذ زيارتك الأخيرة", "Back in stock since your last visit"))}</div>
        <div class="grid back" style=${e}>${this.back.map((r) => this.card(r, { badges: [o`<span class="bdg ok">${l("رجع!", "Back!")}</span>`] }))}</div>` : ""}
      ${this.out.length && h(a.show_out, !0) ? o`<div class="sec-t">🔔 ${y(a.out_title, l("نفدت الحين… نعلمك أول ما ترجع", "Sold out, we will tell you when it is back"))}</div>
        <div class="grid" style=${e}>${this.out.map((r) => this.card(r, { quick: !1, extra: o`<button class="btn sm ghost" ?disabled=${this.asked.includes(r.id)} @click=${() => this.notify(r)}>${this.asked.includes(r.id) ? l("تم ✓", "Done ✓") : l("نبّهني عند التوفر", "Notify me")}</button>` }))}</div>` : ""}
      ${this.rest.length ? o`<div class="sec-t">${l("متوفر الآن", "Available now")}</div><div class="grid" style=${e}>${this.rest.map((r) => this.card(r))}</div>` : ""}
      ${h(a.privacy_note, !0) ? o`<p class="note">${l("نتذكر حالة التوفر على جهازك فقط.", "Availability is remembered on your device only.")}</p>` : ""}`,
      { eyebrow: l("رادار التوفر", "Restock radar"), title: "" }
    );
  }
};
B.styles = [k.base, T`
    .sec-t { font-weight: 800; margin: 6px 0 12px; display: flex; gap: 8px; align-items: center; } .sec-t::after { content: ''; flex: 1; height: 1px; background: var(--LINE); }
    .back .pc { outline: 2px solid #16a34a; } .note { font-size: 12px; opacity: .7; }
  `];
let x = B;
z([
  C()
], x.prototype, "back");
z([
  C()
], x.prototype, "out");
z([
  C()
], x.prototype, "rest");
z([
  C()
], x.prototype, "asked");
typeof x < "u" && x.registerSallaComponent("salla-nabd-restock");
export {
  x as default
};
