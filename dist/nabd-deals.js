import { LitElement as H, nothing as R, html as c, css as P } from "lit";
import { property as J, state as L } from "lit/decorators.js";
const f = () => window.salla ?? window.Salla, D = async () => {
  var t, r;
  try {
    await ((r = (t = f()) == null ? void 0 : t.onReady) == null ? void 0 : r.call(t));
  } catch {
  }
}, T = () => {
  var t, r, a, n, e;
  try {
    const s = ((r = (t = f()) == null ? void 0 : t.lang) == null ? void 0 : r.locale) ?? ((e = (n = (a = f()) == null ? void 0 : a.config) == null ? void 0 : n.get) == null ? void 0 : e.call(n, "user.language_code"));
    if (typeof s == "string" && s) return s.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, U = () => T() === "en", l = (t, r) => U() ? r : t, w = (t, r = "") => {
  if (t == null) return r;
  if (typeof t == "string") {
    const a = t.trim();
    if (a.startsWith("{") && a.endsWith("}"))
      try {
        return w(JSON.parse(a), r);
      } catch {
      }
    return a || r;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const a = t, n = a[T()] ?? a.ar ?? a.en ?? Object.values(a).find((e) => typeof e == "string" && e);
    return typeof n == "string" && n.trim() ? n : r;
  }
  return r;
}, m = (t, r = "") => {
  const a = Array.isArray(t) ? t[0] : t, n = typeof a == "object" && a ? a.value : a;
  return n == null || n === "" ? r : String(n);
}, d = (t, r = 0) => {
  const a = Number(t);
  return t === "" || t == null || !Number.isFinite(a) ? r : a;
}, u = (t, r = !1) => t == null || t === "" ? r : t === !0 || t === "true" || t === 1 || t === "1", p = (t) => {
  const r = typeof t == "object" && t ? t.amount : t, a = Number(r);
  return Number.isFinite(a) ? a : 0;
}, K = (t) => {
  if (!t) return null;
  const r = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(r) && r > Date.now() ? r : null;
};
function W(t) {
  var o, h, b, x, g, z, _, E, q;
  const r = p(t == null ? void 0 : t.sale_price), a = p((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), n = r && r < a ? r : p(t == null ? void 0 : t.price) || a, e = Math.max(p(t == null ? void 0 : t.regular_price), p(t == null ? void 0 : t.price), n), s = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((A) => String((A == null ? void 0 : A.url) ?? A ?? "")).filter(Boolean), i = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((o = t == null ? void 0 : t.image) == null ? void 0 : o.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? s[0] ?? ""),
    images: s,
    price: n,
    regular: e,
    discount: e > n ? Math.round((1 - n / e) * 100) : 0,
    rating: p(((h = t == null ? void 0 : t.rating) == null ? void 0 : h.stars) ?? ((b = t == null ? void 0 : t.rating) == null ? void 0 : b.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: p((x = t == null ? void 0 : t.rating) == null ? void 0 : x.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : p(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: i == null || i === "" || !Number.isFinite(Number(i)) ? null : Number(i),
    endsAt: K((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((g = t == null ? void 0 : t.category) == null ? void 0 : g.name) ?? ((_ = (z = t == null ? void 0 : t.categories) == null ? void 0 : z[0]) == null ? void 0 : _.name) ?? ""),
    brand: String(((E = t == null ? void 0 : t.brand) == null ? void 0 : E.name) ?? ""),
    promo: String(((q = t == null ? void 0 : t.promotion) == null ? void 0 : q.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const X = (t) => (Array.isArray(t) ? t : []).map((r) => Number(typeof r == "object" && r ? r.value : r)).filter((r) => Number.isFinite(r) && r > 0), v = /* @__PURE__ */ new Map();
async function Q(t) {
  var n, e, s;
  const r = (n = f()) == null ? void 0 : n.product;
  if (!r) return null;
  const a = r.getDetails ? r.getDetails.bind(r) : (s = (e = r.api) == null ? void 0 : e.getDetails) == null ? void 0 : s.bind(r.api);
  if (!a) return null;
  try {
    const i = await a(t, ["images", "sold_quantity", "category"]), o = W((i == null ? void 0 : i.data) ?? i);
    return o.name ? o : null;
  } catch {
    return null;
  }
}
async function V(t) {
  await D();
  const r = "ids:" + t.join(",");
  return v.has(r) || v.set(r, Promise.all(t.map(Q)).then((a) => a.filter((n) => !!n))), v.get(r);
}
async function j(t, r = [], a = 12) {
  await D();
  const n = `src:${t}:${r.join(",")}:${a}`;
  return v.has(n) || v.set(n, (async () => {
    var i, o, h, b;
    const e = (i = f()) == null ? void 0 : i.product, s = e != null && e.fetch ? e.fetch.bind(e) : (h = (o = e == null ? void 0 : e.api) == null ? void 0 : o.fetch) == null ? void 0 : h.bind(e.api);
    if (!s) return [];
    try {
      const x = { source: t, per_page: a };
      r.length && (x.source_value = r);
      const g = await s(x);
      return (Array.isArray(g == null ? void 0 : g.data) ? g.data : Array.isArray(g) ? g : ((b = g == null ? void 0 : g.data) == null ? void 0 : b.products) ?? []).map(W).filter((_) => _.name).slice(0, a);
    } catch {
      return [];
    }
  })()), v.get(n);
}
async function Z(t, r = "best_selling", a = 12) {
  const n = X(t);
  if (n.length) return { items: (await V(n)).slice(0, a), auto: !1 };
  let e = await j(r, [], a);
  return !e.length && r !== "latest" && (e = await j("latest", [], a)), { items: e, auto: !0 };
}
const C = (t) => {
  var r, a;
  try {
    const n = (a = (r = f()) == null ? void 0 : r.money) == null ? void 0 : a.call(r, t);
    if (n) return String(n);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${l("ر.س", "SAR")}`;
};
async function tt(t, r = 1, a) {
  var n, e, s;
  await D();
  try {
    return await ((s = (e = (n = f()) == null ? void 0 : n.cart) == null ? void 0 : e.addItem) == null ? void 0 : s.call(e, a ? { id: t, quantity: r, notes: a } : { id: t, quantity: r })), !0;
  } catch {
    return !1;
  }
}
function rt(t, r = !0) {
  var a, n, e;
  try {
    (e = r ? (a = f()) == null ? void 0 : a.success : (n = f()) == null ? void 0 : n.error) == null || e(t);
  } catch {
  }
}
const at = (t, r) => {
  var a, n, e;
  try {
    (e = (n = (a = f()) == null ? void 0 : a.event) == null ? void 0 : n.on) == null || e.call(n, t, r);
  } catch {
  }
}, S = "tw_smart_mem_v1", B = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function k() {
  try {
    return { ...B(), ...JSON.parse(localStorage.getItem(S) || "{}") };
  } catch {
    return B();
  }
}
function et(t) {
  try {
    localStorage.setItem(S, JSON.stringify(t));
  } catch {
  }
}
function G(t) {
  const r = k();
  return t(r), et(r), r;
}
function nt() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(S), sessionStorage.setItem(S, "1");
  } catch {
  }
  return t ? G((r) => {
    r.visits += 1, r.last = Date.now();
  }) : k();
}
const N = (t, r = 1) => G((a) => {
  a.seen[t.id] = (a.seen[t.id] || 0) + r, a.prices = [...a.prices.slice(-29), t.price], t.category && (a.tags[t.category] = (a.tags[t.category] || 0) + r);
});
function it() {
  const t = [...k().prices].sort((r, a) => r - a);
  return t.length >= 3 ? t[Math.floor(t.length / 2)] : 0;
}
function st(t, r = k()) {
  let a = (r.seen[t.id] || 0) * 2 + (r.carted.includes(t.id) ? 4 : 0) + (t.category && r.tags[t.category] || 0);
  const n = it();
  return n && (a += Math.max(0, 2 - Math.abs(t.price - n) / n * 2)), a;
}
const ot = (t, r = !0) => {
  if (!r) return t;
  const a = k();
  return t.map((n, e) => ({ p: n, i: e, s: st(n, a) })).sort((n, e) => e.s - n.s || n.i - e.i).map((n) => n.p);
};
let F = !1;
function ct() {
  F || (F = !0, at("cart::item.added", (t) => {
    var a;
    const r = Number(((a = t == null ? void 0 : t.data) == null ? void 0 : a.product_id) ?? 0);
    r && G((n) => {
      n.carted.includes(r) || (n.carted = [...n.carted.slice(-40), r]);
    });
  }));
}
const lt = () => {
  const t = innerWidth, r = navigator.userAgent;
  return /iPad|Tablet/i.test(r) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(r) || t < 700 ? "mobile" : "desktop";
}, dt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var ut = Object.defineProperty, gt = (t, r, a, n) => {
  for (var e = void 0, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (e = i(r, a, e) || e);
  return e && ut(r, a, e), e;
};
const ft = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, O = /* @__PURE__ */ new Set();
function ht(t) {
  const r = ft[t];
  if (!r || O.has(r)) return r;
  O.add(r);
  const a = document.createElement("link");
  return a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(r)}:wght@400;500;700;800&display=swap`, document.head.appendChild(a), r;
}
const bt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, mt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], I = class I extends H {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), ct(), nt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((r) => {
      var a;
      r.some((n) => n.isIntersecting) && (this.setAttribute("in", ""), (a = this.io) == null || a.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var r;
    super.disconnectedCallback(), (r = this.io) == null || r.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const r = this.c, a = lt();
    return !!(u(r.s_hide_mobile) && a === "mobile" || u(r.s_hide_desktop) && a !== "mobile");
  }
  vars(r = "") {
    const a = this.c, n = [], e = (i, o) => {
      o !== "" && o != null && n.push(`${i}:${o}`);
    };
    u(a.s_custom_colors) && (e("--a", a.s_accent || ""), e("--a2", a.s_accent2 || ""), e("--bgc", a.s_bg || ""), e("--fgc", a.s_text || ""), e("--cardc", a.s_card || "")), e("--r", `${d(a.s_radius, 22)}px`), e("--gap", `${d(a.s_gap, 18)}px`), e("--ts", `${d(a.s_title_size, 38)}px`), e("--fs", `${d(a.s_text_size, 16)}px`), e("--pt", `${d(a.s_pad_top, 56)}px`), e("--pb", `${d(a.s_pad_bottom, 56)}px`), e("--maxw", bt[m(a.s_width, "normal")] ?? "1240px"), e("--sh", mt[Math.max(0, Math.min(5, d(a.s_shadow, 2)))]), e("--ms", `${d(a.s_anim_ms, 700)}ms`), e("--ov", String(d(a.s_overlay, 45) / 100)), a.s_bg_image && e("--bgimg", `url("${String(a.s_bg_image)}")`);
    const s = ht(m(a.s_font, "inherit"));
    return s && e("font-family", `'${s}', inherit`), n.join(";") + (r ? ";" + r : "");
  }
  cls() {
    const r = this.c;
    return [
      "sec",
      `th-${m(r.s_theme, "auto")}`,
      `al-${m(r.s_align, "start")}`,
      `an-${m(r.s_anim, "rise")}`,
      `pt-${m(r.s_pattern, "none")}`,
      `bs-${m(r.s_btn_style, "pill")}`,
      u(r.s_border) ? "bordered" : "",
      u(r.s_stagger, !0) ? "stagger" : "",
      r.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(r, a = {}, n = "", e = "", s = !0) {
    if (this.hiddenNow()) return R;
    const i = this.c, o = w(i.eyebrow, a.eyebrow ?? ""), h = w(i.title, a.title ?? ""), b = w(i.subtitle, a.sub ?? ""), x = s && u(i.s_show_head, !0) && (o || h || b);
    return c`<section class="${this.cls()} ${n}" style=${this.vars(e)} id=${String(i.s_anchor || "") || R}>
      <div class="wrap">${x ? c`<header class="head">${o ? c`<span class="eyebrow">${o}</span>` : ""}${h ? c`<h2 class="title">${h}</h2>` : ""}${b ? c`<p class="sub">${b}</p>` : ""}</header>` : ""}
      ${r}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(r) {
    const a = r.filter(Boolean);
    return !a.length || !dt() || !u(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${l("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${a.map((n) => c`<li>${n}</li>`)}</ul></aside>`;
  }
  card(r, a = {}) {
    var n;
    return c`<article class="pc ${r.available ? "" : "oos"}">
      <a class="ph" href=${r.url} @click=${() => N(r)}><img src=${r.image} alt=${r.name} loading="lazy" />${(n = a.badges) != null && n.length ? c`<span class="badges">${a.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${r.url} @click=${() => N(r)}>${r.name}</a>
        <div class="pr"><b>${C(r.price)}</b>${r.regular > r.price ? c`<s>${C(r.regular)}</s>` : ""}</div>
        ${a.rating !== !1 && r.rating > 0 ? c`<div class="rt">★ ${r.rating.toFixed(1)}${r.ratingCount ? c` <small>(${r.ratingCount})</small>` : ""}</div>` : ""}
        ${a.extra ?? ""}
        ${a.quick !== !1 ? c`<button class="btn sm" ?disabled=${!r.available} @click=${() => this.add(r)}>${r.available ? l("أضف للسلة", "Add to cart") : l("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(r, a = 1, n) {
    N(r, 3), await tt(r.id, a, n) ? rt(l("تمت الإضافة للسلة", "Added to cart")) : location.href = r.url;
  }
};
I.base = P`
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
let $ = I;
gt([
  J({ type: Object })
], $.prototype, "config");
var pt = Object.defineProperty, Y = (t, r, a, n) => {
  for (var e = void 0, s = t.length - 1, i; s >= 0; s--)
    (i = t[s]) && (e = i(r, a, e) || e);
  return e && pt(r, a, e), e;
};
const M = class M extends $ {
  constructor() {
    super(...arguments), this.items = null, this.now = Date.now(), this.seq = 0, this.tm = 0;
  }
  connectedCallback() {
    super.connectedCallback(), this.tm = window.setInterval(() => this.now = Date.now(), 1e3);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this.tm);
  }
  willUpdate(r) {
    r.has("config") && this.load();
  }
  async load() {
    const r = ++this.seq, a = this.c;
    let e = (await Z(a.products, "offers", 40)).items.filter((i) => i.regular > i.price && i.discount >= d(a.min_discount, 1) && (!u(a.hide_oos, !0) || i.available));
    const s = m(a.sort, "saving");
    e = s === "saving" ? e.sort((i, o) => o.regular - o.price - (i.regular - i.price)) : s === "percent" ? e.sort((i, o) => o.discount - i.discount) : s === "ending" ? e.sort((i, o) => (i.endsAt ?? 1e15) - (o.endsAt ?? 1e15)) : ot(e, u(a.personalize, !0)), r === this.seq && (this.items = e.slice(0, d(a.limit, 8)));
  }
  cd(r) {
    if (!u(this.c.countdown, !0) || !r.endsAt) return "";
    const a = Math.max(0, Math.floor((r.endsAt - this.now) / 1e3));
    if (!a) return "";
    const n = Math.floor(a / 86400), e = Math.floor(a % 86400 / 3600), s = Math.floor(a % 3600 / 60), i = a % 60;
    return c`<div class="cd" title=${l("ينتهي الخصم", "Discount ends")}>⏳ ${n ? c`<span>${n}${l("ي", "d")}</span>` : ""}<span>${String(e).padStart(2, "0")}</span><span>${String(s).padStart(2, "0")}</span><span>${String(i).padStart(2, "0")}</span></div>`;
  }
  render() {
    const r = this.c, a = this.items;
    if (a && !a.length && u(r.hide_empty, !0)) return this.hints([l("لا توجد خصومات فعلية الآن، لذلك العنصر مخفي عن العملاء.", "No real discounts now, so the block is hidden.")]) || "";
    const n = (a == null ? void 0 : a.reduce((s, i) => s + (i.regular - i.price), 0)) ?? 0, e = (a == null ? void 0 : a.reduce((s, i) => Math.max(s, i.discount), 0)) ?? 0;
    return this.shell(
      a == null ? c`<div class="skel"></div>` : c`
      ${u(r.summary, !0) ? c`<div class="sum"><div class="st"><b>${a.length}</b><span>${l("منتج عليه خصم الآن", "products on sale now")}</span></div>
        <div class="st"><b>${e}%</b><span>${l("أعلى نسبة خصم", "biggest discount")}</span></div><div class="st"><b>${C(n)}</b><span>${l("مجموع التوفير لو أخذتها كلها", "total saving if you take them all")}</span></div></div>` : ""}
      <div class=${m(r.layout, "grid") === "rail" ? "rail" : "grid"} style=${`--cols:${d(r.cols, 4)};--mcols:${d(r.mcols, 2)}`}>${a.map((s) => this.card(s, {
        badges: [c`<span class="bdg">-${s.discount}%</span>`],
        quick: u(r.quick_add, !0),
        extra: c`<span class="save">${l("توفّر", "You save")} ${C(s.regular - s.price)}</span>${this.cd(s)}`
      }))}</div>`,
      { eyebrow: l("الخصومات الحيّة", "Live deals"), title: w(r.title_default, l("خصومات حقيقية… بأرقامها", "Real discounts, real numbers")) }
    );
  }
};
M.styles = [$.base, P`
    .sum { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
    .st { flex: 1 1 160px; padding: 16px 18px; border-radius: calc(var(--r) * .8); background: var(--CARD); box-shadow: var(--sh); } .st b { display: block; font-size: 26px; color: var(--A); } .st span { font-size: 13px; opacity: .7; }
    .cd { display: flex; gap: 4px; font-variant-numeric: tabular-nums; font-size: 12px; font-weight: 800; } .cd span { background: #111; color: #fff; border-radius: 7px; padding: 3px 6px; min-width: 28px; text-align: center; }
    .save { font-size: 13px; font-weight: 800; color: #15803d; }
  `];
let y = M;
Y([
  L()
], y.prototype, "items");
Y([
  L()
], y.prototype, "now");
typeof y < "u" && y.registerSallaComponent("salla-nabd-deals");
export {
  y as default
};
