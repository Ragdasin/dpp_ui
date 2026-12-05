// UI 8 – a men's store where garments are placed in sections based on their product passports.
// Shared by the floor plan (plan.html) and the store's app (screen-*.html). All brands and numbers are made up.

// Simple garment pictures, recoloured per product.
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

// The eight sections of the store.
const SECTIONS = [
  { id: "eu", name: "Made in EU", color: "#3B6FD8", bg: "#E6EEFB", icon: "pin", rule: "Production country in the EU" },
  { id: "asia", name: "Made in Asia", color: "#B9801A", bg: "#FBF1DC", icon: "pin", rule: "Production country in Asia" },
  { id: "trends", name: "New trends", color: "#6A5ACD", bg: "#ECE9F8", icon: "spark", rule: "Launched this season" },
  { id: "lasting", name: "Long lasting", color: "#2F8F5B", bg: "#E4F2E9", icon: "shield", rule: "Durability tested ·<br>repair&nbsp;guarantee" },
  { id: "neutral", name: "Neutral colours", color: "#9A8466", bg: "#F3EEE6", icon: "drop", rule: "Colours that never go out of fashion" },
  { id: "ecotex", name: "Ecotex", color: "#1F8A8A", bg: "#E1F2F1", icon: "badge", rule: "Ecotex certified" },
  { id: "low", name: "Low impact", color: "#5E8C31", bg: "#EBF3E1", icon: "leaf", rule: "CO₂ well below average" },
  { id: "budget", name: "Budget friendly", color: "#D2513C", bg: "#FBE6E1", icon: "tag", rule: "Basic quality · best prices" },
];
const section = (id) => SECTIONS.find((s) => s.id === id);

// Items staff have scanned recently (the app only advises – staff place the clothes themselves). "matches" are the sections the passport data fits, ranked: what makes the item rare
// in this store comes first, things most items share come last.
const ITEMS = [
  { id: "merino", name: "Merino crew neck", brand: "Halvorsen", dpp: "HV-40217", price: 749,
    shape: "sweater", color: "#4a4d52", shade: "#36393d", imgBg: "#ECEDEF",
    facts: [["Origin", "Biella, Italy"], ["Materials", "100% merino wool"], ["Colour", "Charcoal grey"],
            ["Durability", "300 washes tested · 10-year repair"], ["Certificate", "Ecotex"], ["CO₂", "8.9 kg CO₂e"]],
    matches: [
      { s: "lasting", reason: "300 washes tested and a 10-year repair guarantee" },
      { s: "eu",      reason: "Made in Biella, Italy – but so is a lot of the store" },
      { s: "neutral", reason: "Charcoal grey" },
      { s: "ecotex",  reason: "Ecotex certified – like most items in the store" },
    ],
    best: "Its durability is in the top 5% of the store. Most of the store's EU and Ecotex items are tees and shirts, so a long-lasting knit stands out most here." },

  { id: "jeans", name: "Selvedge jeans", brand: "Fjord Denim", dpp: "FD-11870", price: 1199,
    shape: "jeans", color: "#34507a", shade: "#283f61", imgBg: "#E7ECF3", day: "Today", time: "11:20",
    facts: [["Origin", "Okayama, Japan"], ["Materials", "100% cotton, 14 oz selvedge"], ["Colour", "Indigo"],
            ["Durability", "200+ washes tested · 10-year repair"], ["Certificate", "None"], ["CO₂", "16.5 kg CO₂e"]],
    matches: [
      { s: "lasting", reason: "200+ washes tested and a 10-year repair guarantee" },
      { s: "asia",    reason: "Made in Okayama, Japan" },
    ],
    best: "Heavy selvedge denim with a repair guarantee is exactly what the Long lasting wall is for." },

  { id: "hoodie", name: "Boxy zip hoodie", brand: "Kvarter", dpp: "KV-77310", price: 649,
    shape: "hoodie", color: "#8c7bd1", shade: "#6f5fb5", imgBg: "#EFECF9", day: "Today", time: "10:48",
    facts: [["Origin", "Izmir, Türkiye"], ["Materials", "100% organic cotton"], ["Colour", "Lavender"],
            ["Launched", "SS 2027 collection"], ["Certificate", "Ecotex"], ["CO₂", "12.1 kg CO₂e"]],
    matches: [
      { s: "trends", reason: "Part of the SS 2027 collection" },
      { s: "ecotex", reason: "Ecotex certified – like most items in the store" },
    ],
    best: "It's new this season and a bold colour, so it sells best next to the other new trends." },

  { id: "chinos", name: "Hemp chinos", brand: "Kvarter", dpp: "KV-50922", price: 699,
    shape: "jeans", color: "#c2ab7d", shade: "#a28c60", imgBg: "#F3EEE2", day: "Today", time: "10:05",
    facts: [["Origin", "Vilnius, Lithuania"], ["Materials", "55% hemp, 45% organic cotton"], ["Colour", "Khaki brown"],
            ["Durability", "80 washes tested"], ["Certificate", "None"], ["CO₂", "4.1 kg CO₂e · 60% below average"]],
    matches: [
      { s: "low",     reason: "4.1 kg CO₂e, 60% below average" },
      { s: "eu",      reason: "Made in Vilnius, Lithuania" },
      { s: "neutral", reason: "Khaki brown" },
    ],
    best: "Its carbon footprint is one of the lowest in the store, which is the strongest story it can tell." },

  { id: "tee", name: "Organic cotton tee", brand: "Basis", dpp: "BS-20155", price: 199,
    shape: "tee", color: "#fbfbf8", shade: "#c9c9c0", imgBg: "#CFE6E4", day: "Yesterday", time: "16:32",
    facts: [["Origin", "Tiruppur, India"], ["Materials", "100% organic cotton"], ["Colour", "White"],
            ["Durability", "60 washes tested"], ["Certificate", "Ecotex"], ["CO₂", "3.9 kg CO₂e"]],
    matches: [
      { s: "ecotex",  reason: "Ecotex certified" },
      { s: "low",     reason: "3.9 kg CO₂e" },
      { s: "neutral", reason: "White" },
      { s: "asia",    reason: "Made in Tiruppur, India" },
    ],
    best: "A white tee worn next to the skin is where the Ecotex test for harmful substances matters most." },

  { id: "oxford", name: "Oxford shirt", brand: "Lindqvist", dpp: "LQ-31408", price: 499,
    shape: "shirt", color: "#dbe6f2", shade: "#9fb3cb", imgBg: "#EEF2F7", day: "Yesterday", time: "14:10",
    facts: [["Origin", "Dhaka, Bangladesh"], ["Materials", "100% cotton"], ["Colour", "Light blue"],
            ["Durability", "50 washes tested"], ["Certificate", "None"], ["CO₂", "7.4 kg CO₂e"]],
    matches: [
      { s: "asia", reason: "Made in Dhaka, Bangladesh" },
    ],
    best: "Its origin is the only section rule it matches." },

  { id: "basic", name: "Basic tee", brand: "Basis", dpp: "BS-20990", price: 99,
    shape: "tee", color: "#8a8f96", shade: "#6c7177", imgBg: "#EEF0F2", day: "Yesterday", time: "11:02",
    facts: [["Origin", "Ho Chi Minh City, Vietnam"], ["Materials", "60% cotton, 40% polyester"], ["Colour", "Grey"],
            ["Durability", "30 washes tested"], ["Certificate", "None"], ["CO₂", "5.6 kg CO₂e"]],
    matches: [
      { s: "budget",  reason: "30 washes tested · DKK 99" },
      { s: "asia",    reason: "Made in Ho Chi Minh City, Vietnam" },
      { s: "neutral", reason: "Grey" },
    ],
    best: "A basic piece at the lowest price point belongs with the other everyday basics." },
];
const SCANNED = ITEMS[0]; // what "Simulate scan" finds

// Shared between the floor plan and the app: the page holding both keeps the state,
// so reloading the page resets the demo.
const STATE = (() => {
  try { return (window.top.__ui8b = window.top.__ui8b || { matches: [], selected: null, scanned: {} }); }
  catch { return { matches: [], selected: null, scanned: {} }; }
})();
function share() { try { window.top.dispatchEvent(new Event("ui8-change")); } catch {} }
function onShare(fn) { try { window.top.addEventListener("ui8-change", fn); } catch {} }
// Show an item's matching sections on the floor plan.
function showOnPlan(item, selected) {
  STATE.matches = item ? item.matches.map((m) => m.s) : [];
  STATE.selected = item ? selected : null;
  share();
}
