// UI 10 – MyWardrobe: a personal digital wardrobe built from product passports (DPP).
// Shared by the webshop (web.html) and the phone app (screen-*.html). All brands, people and numbers are made up.

// Simple garment pictures, recoloured per item (same drawings as UI 8).
const GARMENT = {
  overshirt: (c, d) => `<path d="M70 24 100 40l30-16 42 20c4 2 6 6 5 10l-12 108c0 4-4 6-8 6h-10v12c0 3-2 5-5 5H58c-3 0-5-2-5-5v-12H43c-4 0-8-2-8-6L23 54c-1-4 1-8 5-10l42-20Z" fill="${c}"/><path d="M100 40v138" stroke="${d}" stroke-width="3"/><path d="M70 24l30 22 30-22" fill="none" stroke="${d}" stroke-width="4"/><rect x="62" y="80" width="22" height="18" rx="3" fill="none" stroke="${d}" stroke-width="3"/><rect x="116" y="80" width="22" height="18" rx="3" fill="none" stroke="${d}" stroke-width="3"/><circle cx="106" cy="70" r="3" fill="${d}"/><circle cx="106" cy="100" r="3" fill="${d}"/><circle cx="106" cy="130" r="3" fill="${d}"/>`,
  jeans: (c, d) => `<path d="M62 22h76l8 160c0 3-2 5-5 5h-26c-3 0-5-2-5-5l-10-104-10 104c0 3-2 5-5 5H59c-3 0-5-2-5-5l8-160Z" fill="${c}"/><path d="M62 22h76v14H62z" fill="${d}"/><path d="M100 36v40" stroke="${d}" stroke-width="3"/><path d="M70 36c2 14 8 22 18 24M130 36c-2 14-8 22-18 24" fill="none" stroke="${d}" stroke-width="3"/>`,
  sweater: (c, d) => `<path d="M76 30c4 9 13 14 24 14s20-5 24-14l38 14c5 2 8 7 7 12l-6 108c0 4-4 7-8 7h-12v-90l-6 0v100c0 4-3 7-7 7H70c-4 0-7-3-7-7V81h-6v90H45c-4 0-8-3-8-7L31 56c-1-5 2-10 7-12l38-14Z" fill="${c}"/><path d="M76 30c4 9 13 14 24 14s20-5 24-14" fill="none" stroke="${d}" stroke-width="6"/><path d="M63 168h74" stroke="${d}" stroke-width="6"/>`,
  tee: (c, d) => `<path d="M74 28c4 12 14 19 26 19s22-7 26-19l40 17c4 2 6 6 5 10l-10 34c-1 4-6 6-10 4l-14-6v89c0 4-3 7-7 7H64c-4 0-7-3-7-7V87l-14 6c-4 2-9 0-10-4L23 55c-1-4 1-8 5-10l46-17Z" fill="${c}"/><path d="M74 28c4 12 14 19 26 19s22-7 26-19" fill="none" stroke="${d}" stroke-width="5"/>`,
  shirt: (c, d) => `<path d="M76 26 100 34l24-8 44 20c4 2 6 6 5 10l-10 108c0 4-4 6-8 6h-11V96v84c0 3-2 5-5 5H61c-3 0-5-2-5-5V96v74H45c-4 0-8-2-8-6L27 56c-1-4 1-8 5-10l44-20Z" fill="${c}"/><path d="M76 26l24 22 24-22-4 22-20 6-20-6Z" fill="#fff" stroke="${d}" stroke-width="2"/><path d="M100 48v136" stroke="${d}" stroke-width="2"/><circle cx="105" cy="74" r="2.5" fill="${d}"/><circle cx="105" cy="104" r="2.5" fill="${d}"/><circle cx="105" cy="134" r="2.5" fill="${d}"/>`,
  hoodie: (c, d) => `<path d="M76 34c4 9 13 14 24 14s20-5 24-14l38 14c5 2 8 7 7 12l-6 104c0 4-4 7-8 7h-12V85h-6v96c0 4-3 7-7 7H70c-4 0-7-3-7-7V85h-6v86H45c-4 0-8-3-8-7L31 60c-1-5 2-10 7-12l38-14Z" fill="${c}"/><path d="M70 36c0-16 13-26 30-26s30 10 30 26c-6 10-17 16-30 16s-24-6-30-16Z" fill="${d}"/><path d="M100 52v130" stroke="${d}" stroke-width="3"/><path d="M76 126h48l6 26H70z" fill="${d}" opacity=".6"/>`,
};
const garment = (p, size) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 200 200">${GARMENT[p.shape](p.color, p.shade)}</svg>`;

const TODAY = new Date("2026-12-05");

// Clothes already in the wardrobe before this demo starts.
const OWNED = [
  { id: "jacket", name: "Waxed cotton jacket", brand: "Nordvik", cat: "Outerwear", mat: "Cotton", added: "2018-09-14",
    shape: "overshirt", color: "#5f6440", shade: "#474b2f", imgBg: "#ECEDE3" },
  { id: "lambswool", name: "Lambswool sweater", brand: "Halvorsen", cat: "Knitwear & sweats", mat: "Wool", added: "2020-11-02",
    shape: "sweater", color: "#a8573f", shade: "#87432f", imgBg: "#F5E8E3" },
  { id: "raw", name: "Raw denim jeans", brand: "Fjord Denim", cat: "Trousers", mat: "Cotton", added: "2021-03-21",
    shape: "jeans", color: "#2c3c5c", shade: "#1f2c46", imgBg: "#E6EAF1" },
  { id: "zip", name: "Zip hoodie", brand: "Kvarter", cat: "Knitwear & sweats", mat: "Cotton", added: "2022-01-09",
    shape: "hoodie", color: "#8a8f96", shade: "#6c7177", imgBg: "#EEF0F2" },
  { id: "oxford", name: "Oxford shirt", brand: "Lindqvist", cat: "Shirts", mat: "Cotton", added: "2022-05-18",
    shape: "shirt", color: "#dbe6f2", shade: "#9fb3cb", imgBg: "#EEF2F7" },
  { id: "whitetee", name: "Basic white tee", brand: "Basis", cat: "Tops & tees", mat: "Cotton", added: "2023-08-03",
    shape: "tee", color: "#fbfbf8", shade: "#c9c9c0", imgBg: "#EFEEEA" },
  { id: "overshirt", name: "Wool overshirt", brand: "Halvorsen", cat: "Outerwear", mat: "Wool", added: "2023-10-27",
    shape: "overshirt", color: "#3d4a5e", shade: "#2b3646", imgBg: "#E8EBF0" },
  { id: "linen", name: "Linen shirt", brand: "Lindqvist", cat: "Shirts", mat: "Linen", added: "2024-06-11",
    shape: "shirt", color: "#ebe3d2", shade: "#bfb39a", imgBg: "#F4F0E7" },
  { id: "chinos", name: "Hemp chinos", brand: "Kvarter", cat: "Trousers", mat: "Hemp", added: "2025-04-05",
    shape: "jeans", color: "#c2ab7d", shade: "#a28c60", imgBg: "#F3EEE2" },
  { id: "runtee", name: "Running tee", brand: "Nordvik", cat: "Tops & tees", mat: "Polyester", added: "2025-09-19",
    shape: "tee", color: "#2f6fb0", shade: "#235589", imgBg: "#E4EDF6" },
];

// The three things bought in the webshop (web.html).
const BOUGHT = [
  { id: "merino", name: "Merino crew neck", brand: "Halvorsen", cat: "Knitwear & sweats", mat: "Wool", added: "2026-12-05",
    size: "M", price: 749, shape: "sweater", color: "#4a4d52", shade: "#36393d", imgBg: "#ECEDEF" },
  { id: "selvedge", name: "Selvedge jeans", brand: "Fjord Denim", cat: "Trousers", mat: "Cotton", added: "2026-12-05",
    size: "32/32", price: 1199, shape: "jeans", color: "#34507a", shade: "#283f61", imgBg: "#E7ECF3" },
  { id: "organic", name: "Organic cotton tee", brand: "Basis", cat: "Tops & tees", mat: "Cotton", added: "2026-12-05",
    size: "M", price: 199, shape: "tee", color: "#e9c46a", shade: "#c9a54c", imgBg: "#FBF3DF" },
];

// What "Simulate scan" finds in the app: the data and image come from the item's product passport.
const SCANNED = {
  id: "cord", name: "Corduroy shirt", brand: "Lindqvist", cat: "Shirts", mat: "Cotton", added: "2026-12-05",
  shape: "shirt", color: "#8a6a4a", shade: "#6b5036", imgBg: "#F1EAE2", dpp: "LQ-58213",
  facts: [["Brand", "Lindqvist"], ["Category", "Shirts"], ["Materials", "100% organic cotton corduroy"], ["Made in", "Guimarães, Portugal"],
          ["Size", "M"], ["Durability", "100 washes tested"], ["Care", "Wash 30°C · line dry"], ["CO₂", "6.8 kg CO₂e"]],
};

const ALL = [...OWNED, ...BOUGHT, SCANNED];

// Product passport data for each item (shown on the detail page).
const PASSPORT = {
  jacket:    ["NV-10442", "Waxed organic cotton, wool lining", "Porto, Portugal", "L", "Re-wax yearly · 10-year repair", "Sponge clean only", "14.8 kg CO₂e"],
  lambswool: ["HV-20381", "100% lambswool", "Hawick, Scotland", "M", "Pilling tested · 5-year repair", "Hand wash 30°C", "9.6 kg CO₂e"],
  raw:       ["FD-08815", "100% cotton, 14 oz raw denim", "Okayama, Japan", "32/32", "200+ washes tested · 10-year repair", "Wash rarely, 30°C inside out", "16.5 kg CO₂e"],
  zip:       ["KV-60217", "80% organic cotton, 20% recycled polyester", "Izmir, Türkiye", "M", "100 washes tested", "Wash 40°C", "11.2 kg CO₂e"],
  oxford:    ["LQ-31408", "100% cotton", "Dhaka, Bangladesh", "M", "50 washes tested", "Wash 40°C · iron", "7.4 kg CO₂e"],
  whitetee:  ["BS-20155", "100% organic cotton", "Tiruppur, India", "M", "60 washes tested", "Wash 40°C", "3.9 kg CO₂e"],
  overshirt: ["HV-33790", "90% wool, 10% cashmere", "Biella, Italy", "M", "Pilling tested · 10-year repair", "Dry clean or hand wash", "18.2 kg CO₂e"],
  linen:     ["LQ-44120", "100% European linen", "Kaunas, Lithuania", "M", "80 washes tested", "Wash 40°C · line dry", "4.6 kg CO₂e"],
  chinos:    ["KV-50922", "55% hemp, 45% organic cotton", "Vilnius, Lithuania", "32/32", "80 washes tested", "Wash 30°C", "4.1 kg CO₂e"],
  runtee:    ["NV-71056", "100% recycled polyester", "Guangzhou, China", "M", "60 washes tested", "Wash 30°C · no softener", "4.8 kg CO₂e"],
  merino:    ["HV-40217", "100% merino wool", "Biella, Italy", "M", "300 washes tested · 10-year repair", "Wool wash 30°C", "8.9 kg CO₂e"],
  selvedge:  ["FD-11870", "100% cotton, 14 oz selvedge", "Okayama, Japan", "32/32", "200+ washes tested · 10-year repair", "Wash rarely, 30°C inside out", "16.5 kg CO₂e"],
  organic:   ["BS-20160", "100% organic cotton", "Tiruppur, India", "M", "60 washes tested", "Wash 40°C", "3.9 kg CO₂e"],
};
function passport(it) {
  if (it.facts) return { dpp: it.dpp, facts: it.facts };
  const [dpp, materials, origin, size, durability, care, co2] = PASSPORT[it.id];
  return { dpp, facts: [["Brand", it.brand], ["Category", it.cat], ["Materials", materials], ["Made in", origin], ["Size", size],
    ["Durability", durability], ["Care", care], ["CO₂", co2]] };
}

const CATEGORIES = ["Tops & tees", "Shirts", "Knitwear & sweats", "Trousers", "Outerwear"];

// Wear, tear and repairs already logged for some items. fixed = { date, how }.
const WEAR_LOG = {
  raw: [
    { type: "hole", part: "Knee", date: "2023-02-05", fixed: { date: "2023-02-23", how: "brand" } },
    { type: "worn", part: "Back pocket", date: "2025-11-03" },
  ],
  lambswool: [
    { type: "pilling", part: "Sleeve", date: "2022-01-15", fixed: { date: "2022-01-15", how: "self" } },
    { type: "hole", part: "Elbow", date: "2024-10-05", fixed: { date: "2024-10-21", how: "tailor" } },
  ],
  jacket: [
    { type: "button", part: "Front", date: "2020-04-12", fixed: { date: "2020-04-13", how: "self" } },
    { type: "tear", part: "Pocket", date: "2022-09-30", fixed: { date: "2022-10-14", how: "tailor" } },
  ],
  zip: [{ type: "zip", part: "Zipper", date: "2026-10-18" }],
};
const DAMAGE = {
  hole: "Hole", tear: "Tear / ripped seam", stain: "Stain", pilling: "Pilling", worn: "Worn thin",
  fading: "Faded colour", button: "Loose / lost button", zip: "Broken zipper", shrunk: "Shrunk / lost shape",
};
const FIX = { self: "Fixed it myself", tailor: "Tailor / repair shop", brand: "Brand repair guarantee" };
const needsRepair = (id) => (STATE.log[id] || []).some((e) => !e.fixed);

// Time between two dates as "2 yrs 3 mo", "5 mo", "12 days", "the same day".
function between(from, to) {
  const a = new Date(from), b = new Date(to);
  const days = Math.round((b - a) / 864e5);
  if (days <= 0) return "the same day";
  if (days < 45) return `${days} day${days > 1 ? "s" : ""}`;
  const m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() - (b.getDate() < a.getDate() ? 1 : 0);
  const y = Math.floor(m / 12), r = m % 12;
  return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", r ? `${r} mo` : ""].filter(Boolean).join(" ");
}
const dayMonthYear = (date) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

// Shared between the webshop and the app: the page holding both keeps the state,
// so "Restart demo" (or reloading the page) resets it.
const STATE = (() => {
  // fav and unused start with a few items so the demo has something to show.
  const fresh = () => ({ added: [], fav: ["raw", "lambswool", "jacket"], unused: ["linen"], log: structuredClone(WEAR_LOG) });
  try { return (window.top.__ui10 = window.top.__ui10 || fresh()); }
  catch { return fresh(); }
})();
// A page left open from before the demo got new features may hold older state: fill in what's missing.
STATE.fav = STATE.fav || []; STATE.unused = STATE.unused || []; STATE.log = STATE.log || structuredClone(WEAR_LOG);
function share() { try { window.top.dispatchEvent(new Event("ui10-change")); } catch {} }
function onShare(fn) { try { window.top.addEventListener("ui10-change", fn); } catch {} }
function addToWardrobe(ids) { for (const id of ids) if (!STATE.added.includes(id)) STATE.added.push(id); share(); }
function toggleIn(list, id) { const i = list.indexOf(id); i < 0 ? list.push(id) : list.splice(i, 1); share(); }
const wardrobe = () => [...OWNED, ...ALL.filter((i) => STATE.added.includes(i.id))];

// "5 yrs", "8 mo", "Today"
function age(date) {
  const d = new Date(date), m = (TODAY.getFullYear() - d.getFullYear()) * 12 + TODAY.getMonth() - d.getMonth();
  if (m <= 0) return "New";
  return m < 12 ? `${m} mo` : `${Math.floor(m / 12)} yr${m >= 24 ? "s" : ""}`;
}
const monthYear = (date) => new Date(date).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
