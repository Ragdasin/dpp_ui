// UI 9 – a webshop where search results can be filtered on ordinary attributes
// and on data from each product's digital product passport (DPP). All brands and numbers are made up.

// Colour swatches for the colour filter.
const COLOURS = [
  { id: "white", name: "White", hex: "#FAFAF7" },
  { id: "black", name: "Black", hex: "#2A2A2C" },
  { id: "grey", name: "Grey", hex: "#8A8F96" },
  { id: "beige", name: "Beige", hex: "#E3D9C4" },
  { id: "green", name: "Green", hex: "#5E7D5A" },
  { id: "blue", name: "Blue", hex: "#2C3E63" },
  { id: "orange", name: "Orange", hex: "#C0673F" },
  { id: "purple", name: "Purple", hex: "#9D8EE0" },
];

const SIZES = ["S", "M", "L", "XL", "XXL"];

const PRICES = [
  { id: "p1", name: "Under DKK 200", test: (p) => p.price < 200 },
  { id: "p2", name: "DKK 200 – 299", test: (p) => p.price >= 200 && p.price < 300 },
  { id: "p3", name: "DKK 300 – 399", test: (p) => p.price >= 300 && p.price < 400 },
  { id: "p4", name: "DKK 400 and up", test: (p) => p.price >= 400 },
];

// The DPP filters: each one reads a field from the product passport.
// "show" is the passport value printed on the card when the filter is on.
const DPP = [
  { id: "eu", name: "Made in the EU", note: "Production country", test: (p) => p.eu, show: (p) => `Made in ${p.origin}` },
  { id: "co2", name: "Low CO₂ footprint", note: "Under 4 kg CO₂e", test: (p) => p.co2 < 4, show: (p) => `${p.co2} kg CO₂e` },
  { id: "durable", name: "Durability tested", note: "100+ washes", test: (p) => p.washes >= 100, show: (p) => `${p.washes} washes tested` },
  { id: "material", name: "Organic or recycled", note: "Fibre content", test: (p) => p.better, show: (p) => p.material },
  { id: "ecotex", name: "Ecotex certified", note: "Free from harmful substances", test: (p) => p.ecotex, show: () => "Ecotex certified" },
];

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

// The 10 search results for "t-shirt".
const PRODUCTS = [
  { id: "organic", name: "Organic cotton tee", brand: "Basis", price: 199, colour: "white", sizes: ["S", "M", "L", "XL", "XXL"],
    color: "#fbfbf8", shade: "#c9c9c0",
    origin: "India", eu: false, co2: 3.9, washes: 60, better: true, material: "100% organic cotton", ecotex: true },

  { id: "heavy", name: "Heavyweight pocket tee", brand: "Fjord Denim", price: 349, colour: "beige", sizes: ["M", "L", "XL"],
    color: "#e9e1cf", shade: "#b9ae95", look: "pocket",
    origin: "Portugal", eu: true, co2: 7.2, washes: 150, better: false, material: "100% cotton", ecotex: false },

  { id: "print", name: "Boxy graphic tee", brand: "Kvarter", price: 279, colour: "purple", sizes: ["S", "M", "L"],
    color: "#9d8ee0", shade: "#6f5fb5", look: "print",
    origin: "Türkiye", eu: false, co2: 6.1, washes: 50, better: true, material: "100% organic cotton", ecotex: true },

  { id: "merino", name: "Merino wool tee", brand: "Halvorsen", price: 599, colour: "grey", sizes: ["M", "L", "XL", "XXL"],
    color: "#4a4d52", shade: "#36393d",
    origin: "Italy", eu: true, co2: 8.9, washes: 300, better: false, material: "100% merino wool", ecotex: true },

  { id: "basic", name: "Basic crew tee", brand: "Basis", price: 99, colour: "grey", sizes: ["S", "M", "L", "XL", "XXL"],
    color: "#8a8f96", shade: "#6c7177",
    origin: "Vietnam", eu: false, co2: 5.6, washes: 30, better: false, material: "60% cotton, 40% polyester", ecotex: false },

  { id: "hemp", name: "Hemp blend tee", brand: "Kvarter", price: 299, colour: "green", sizes: ["S", "M", "L"],
    color: "#9fb08f", shade: "#7c8d6c",
    origin: "Lithuania", eu: true, co2: 2.8, washes: 80, better: true, material: "Hemp + organic cotton", ecotex: false },

  { id: "breton", name: "Breton striped tee", brand: "Lindqvist", price: 399, colour: "blue", sizes: ["S", "M", "L", "XL"],
    color: "#f6f4ee", shade: "#2c3e63", look: "stripes",
    origin: "France", eu: true, co2: 6.4, washes: 120, better: false, material: "100% cotton", ecotex: true },

  { id: "washed", name: "Washed oversized tee", brand: "Nordvik", price: 229, colour: "orange", sizes: ["M", "L", "XL", "XXL"],
    color: "#c0673f", shade: "#9b4f2e",
    origin: "Bangladesh", eu: false, co2: 7.9, washes: 40, better: false, material: "100% cotton", ecotex: false },

  { id: "pack", name: "Everyday tee 3-pack", brand: "Basis", price: 249, colour: "black", sizes: ["S", "M", "L", "XL", "XXL"],
    color: "#2a2a2c", shade: "#4a4a4e", look: "pack",
    origin: "China", eu: false, co2: 5.1, washes: 40, better: false, material: "100% cotton", ecotex: false },

  { id: "recycled", name: "Recycled cotton tee", brand: "Nordvik", price: 249, colour: "green", sizes: ["S", "M", "L", "XL"],
    color: "#2f5d4a", shade: "#214536",
    origin: "Portugal", eu: true, co2: 2.4, washes: 70, better: true, material: "Recycled cotton + polyester", ecotex: true },
];

const BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))].sort();
