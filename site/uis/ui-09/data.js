// UI 9 – a webshop where search results can be filtered on product passport (DPP) data.
// Uses the same eight categories as the store in UI 8. All brands and numbers are made up.

// The DPP filters (same as the sections in UI 8).
const SECTIONS = [
  { id: "lasting", name: "Long lasting", color: "#2F8F5B", bg: "#E4F2E9", icon: "shield", rule: "Durability tested · repair guarantee" },
  { id: "low", name: "Low impact", color: "#5E8C31", bg: "#EBF3E1", icon: "leaf", rule: "CO₂ well below average" },
  { id: "ecotex", name: "Ecotex", color: "#1F8A8A", bg: "#E1F2F1", icon: "badge", rule: "Ecotex certified" },
  { id: "eu", name: "Made in EU", color: "#3B6FD8", bg: "#E6EEFB", icon: "pin", rule: "Production country in the EU" },
  { id: "asia", name: "Made in Asia", color: "#B9801A", bg: "#FBF1DC", icon: "pin", rule: "Production country in Asia" },
  { id: "trends", name: "New trends", color: "#6A5ACD", bg: "#ECE9F8", icon: "spark", rule: "Launched this season" },
  { id: "neutral", name: "Neutral colours", color: "#9A8466", bg: "#F3EEE6", icon: "drop", rule: "Colours that never go out of fashion" },
  { id: "budget", name: "Budget friendly", color: "#D2513C", bg: "#FBE6E1", icon: "tag", rule: "Basic quality · best prices" },
];
const section = (id) => SECTIONS.find((s) => s.id === id);

const ICONS = {
  pin:    '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  spark:  '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  drop:   '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/>',
  badge:  '<circle cx="12" cy="10" r="6"/><path d="m9 15-1.5 6L12 19l4.5 2L15 15"/><path d="m9.5 10 1.8 1.8 3.2-3.2"/>',
  leaf:   '<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19l7-7"/>',
  tag:    '<path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
};
const icon = (name, color, size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

// A simple T-shirt picture, recoloured per product. "look" adds stripes, a pocket or a print.
const TEE_PATH = "M74 28c4 12 14 19 26 19s22-7 26-19l40 17c4 2 6 6 5 10l-10 34c-1 4-6 6-10 4l-14-6v89c0 4-3 7-7 7H64c-4 0-7-3-7-7V87l-14 6c-4 2-9 0-10-4L23 55c-1-4 1-8 5-10l46-17Z";
let teeN = 0;
function tee(p, size) {
  const id = "tee" + ++teeN;
  let extra = "";
  if (p.look === "stripes") {
    for (let y = 52; y < 200; y += 15) extra += `<rect x="0" y="${y}" width="200" height="6" fill="${p.shade}"/>`;
    extra = `<g clip-path="url(#${id})">${extra}</g>`;
  }
  if (p.look === "pocket") extra = `<rect x="112" y="74" width="22" height="24" rx="3" fill="none" stroke="${p.shade}" stroke-width="3"/>`;
  if (p.look === "print") extra = `<circle cx="100" cy="98" r="20" fill="none" stroke="${p.shade}" stroke-width="5"/><path d="M84 112l16-22 16 22z" fill="${p.shade}"/>`;
  const back = p.look === "pack" ? `<path d="${TEE_PATH}" fill="${p.shade}" transform="translate(14 -8) scale(.94)" opacity=".55"/>` : "";
  return `<svg width="${size}" height="${size}" viewBox="0 0 200 200">
    <defs><clipPath id="${id}"><path d="${TEE_PATH}"/></clipPath></defs>
    ${back}<path d="${TEE_PATH}" fill="${p.color}"/>${extra}
    <path d="M74 28c4 12 14 19 26 19s22-7 26-19" fill="none" stroke="${p.shade}" stroke-width="5"/></svg>`;
}

// The 10 search results for "t-shirt". "fits" = the DPP filters each one matches, with the passport data behind it.
const PRODUCTS = [
  { id: "organic", name: "Organic cotton tee", brand: "Basis", price: 199, color: "#fbfbf8", shade: "#c9c9c0", imgBg: "#E4EFEE",
    facts: [["Origin", "Tiruppur, India"], ["Materials", "100% organic cotton"], ["Colour", "White"], ["Durability", "60 washes tested"], ["Certificate", "Ecotex"], ["CO₂", "3.9 kg CO₂e"]],
    fits: { ecotex: "Ecotex certified", low: "3.9 kg CO₂e · 45% below average", neutral: "White", asia: "Made in Tiruppur, India" } },

  { id: "heavy", name: "Heavyweight pocket tee", brand: "Fjord Denim", price: 349, color: "#e9e1cf", shade: "#b9ae95", imgBg: "#F3EFE6", look: "pocket",
    facts: [["Origin", "Porto, Portugal"], ["Materials", "100% cotton, 240 g/m²"], ["Colour", "Ecru"], ["Durability", "150 washes tested · 5-year repair"], ["Certificate", "None"], ["CO₂", "7.2 kg CO₂e"]],
    fits: { lasting: "150 washes tested · 5-year repair", eu: "Made in Porto, Portugal", neutral: "Ecru" } },

  { id: "print", name: "Boxy graphic tee", brand: "Kvarter", price: 279, color: "#9d8ee0", shade: "#6f5fb5", imgBg: "#EFECF9", look: "print", badge: "New",
    facts: [["Origin", "Izmir, Türkiye"], ["Materials", "100% organic cotton"], ["Colour", "Lavender"], ["Launched", "SS 2027 collection"], ["Certificate", "Ecotex"], ["CO₂", "6.1 kg CO₂e"]],
    fits: { trends: "SS 2027 collection", ecotex: "Ecotex certified" } },

  { id: "merino", name: "Merino wool tee", brand: "Halvorsen", price: 599, color: "#4a4d52", shade: "#36393d", imgBg: "#ECEDEF",
    facts: [["Origin", "Biella, Italy"], ["Materials", "100% merino wool"], ["Colour", "Charcoal grey"], ["Durability", "300 washes tested · 10-year repair"], ["Certificate", "Ecotex"], ["CO₂", "8.9 kg CO₂e"]],
    fits: { lasting: "300 washes tested · 10-year repair", eu: "Made in Biella, Italy", ecotex: "Ecotex certified", neutral: "Charcoal grey" } },

  { id: "basic", name: "Basic crew tee", brand: "Basis", price: 99, color: "#8a8f96", shade: "#6c7177", imgBg: "#EEF0F2",
    facts: [["Origin", "Ho Chi Minh City, Vietnam"], ["Materials", "60% cotton, 40% polyester"], ["Colour", "Grey"], ["Durability", "30 washes tested"], ["Certificate", "None"], ["CO₂", "5.6 kg CO₂e"]],
    fits: { budget: "Basic quality · DKK 99", asia: "Made in Ho Chi Minh City, Vietnam", neutral: "Grey" } },

  { id: "hemp", name: "Hemp blend tee", brand: "Kvarter", price: 299, color: "#9fb08f", shade: "#7c8d6c", imgBg: "#EDF1E8",
    facts: [["Origin", "Vilnius, Lithuania"], ["Materials", "55% hemp, 45% organic cotton"], ["Colour", "Sage green"], ["Durability", "80 washes tested"], ["Certificate", "None"], ["CO₂", "2.8 kg CO₂e"]],
    fits: { low: "2.8 kg CO₂e · 60% below average", eu: "Made in Vilnius, Lithuania" } },

  { id: "breton", name: "Breton striped tee", brand: "Lindqvist", price: 399, color: "#f6f4ee", shade: "#2c3e63", imgBg: "#E9EDF4", look: "stripes",
    facts: [["Origin", "Brittany, France"], ["Materials", "100% cotton jersey"], ["Colour", "Navy / off-white"], ["Durability", "120 washes tested · 5-year repair"], ["Certificate", "Ecotex"], ["CO₂", "6.4 kg CO₂e"]],
    fits: { lasting: "120 washes tested · 5-year repair", eu: "Made in Brittany, France", ecotex: "Ecotex certified", neutral: "Navy and off-white" } },

  { id: "washed", name: "Washed oversized tee", brand: "Nordvik", price: 229, color: "#c0673f", shade: "#9b4f2e", imgBg: "#F7EAE3", badge: "New",
    facts: [["Origin", "Dhaka, Bangladesh"], ["Materials", "100% cotton"], ["Colour", "Rust"], ["Launched", "SS 2027 collection"], ["Certificate", "None"], ["CO₂", "7.9 kg CO₂e"]],
    fits: { trends: "SS 2027 collection", asia: "Made in Dhaka, Bangladesh" } },

  { id: "pack", name: "Everyday tee 3-pack", brand: "Basis", price: 249, color: "#2a2a2c", shade: "#4a4a4e", imgBg: "#EDEDEE", look: "pack", badge: "3-pack",
    facts: [["Origin", "Guangzhou, China"], ["Materials", "100% cotton"], ["Colour", "Black"], ["Durability", "40 washes tested"], ["Certificate", "None"], ["CO₂", "5.1 kg CO₂e per tee"]],
    fits: { budget: "DKK 83 per tee", asia: "Made in Guangzhou, China", neutral: "Black" } },

  { id: "recycled", name: "Recycled cotton tee", brand: "Nordvik", price: 249, color: "#2f5d4a", shade: "#214536", imgBg: "#E3EEE9", badge: "New",
    facts: [["Origin", "Guimarães, Portugal"], ["Materials", "70% recycled cotton, 30% recycled polyester"], ["Colour", "Forest green"], ["Launched", "SS 2027 collection"], ["Certificate", "Ecotex"], ["CO₂", "2.4 kg CO₂e"]],
    fits: { low: "2.4 kg CO₂e · 65% below average", eu: "Made in Guimarães, Portugal", ecotex: "Ecotex certified", trends: "SS 2027 collection" } },
];
