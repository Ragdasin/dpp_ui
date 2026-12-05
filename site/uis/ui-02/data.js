// The demo "database" shared by the store's register (screen-4) and the customer's shop (shop-1).
// All names, brands and prices are made up for the demo.

const SVG = {
  tshirt: '<svg viewBox="0 0 200 200"><path d="M74 28c4 12 14 19 26 19s22-7 26-19l40 17c4 2 6 6 5 10l-10 34c-1 4-6 6-10 4l-14-6v89c0 4-3 7-7 7H64c-4 0-7-3-7-7V87l-14 6c-4 2-9 0-10-4L23 55c-1-4 1-8 5-10l46-17Z" fill="#2d3a55"/><path d="M74 28c4 12 14 19 26 19s22-7 26-19" fill="none" stroke="#1f2940" stroke-width="5"/></svg>',
  jeans: '<svg viewBox="0 0 200 200"><path d="M62 22h76l8 160c0 3-2 5-5 5h-26c-3 0-5-2-5-5l-10-104-10 104c0 3-2 5-5 5H59c-3 0-5-2-5-5l8-160Z" fill="#4a6a96"/><path d="M62 22h76v14H62z" fill="#3d5a82"/><path d="M100 36v40" stroke="#3d5a82" stroke-width="3"/><path d="M70 36c2 14 8 22 18 24M130 36c-2 14-8 22-18 24" fill="none" stroke="#3d5a82" stroke-width="3"/></svg>',
  coat: '<svg viewBox="0 0 200 200"><path d="M70 24 100 40l30-16 42 20c4 2 6 6 5 10l-12 108c0 4-4 6-8 6h-10v12c0 3-2 5-5 5H58c-3 0-5-2-5-5v-12H43c-4 0-8-2-8-6L23 54c-1-4 1-8 5-10l42-20Z" fill="#a57a4b"/><path d="M100 40v138" stroke="#8a6238" stroke-width="3"/><path d="M70 24l30 50 30-50" fill="none" stroke="#8a6238" stroke-width="4"/><circle cx="108" cy="96" r="3" fill="#5b3f22"/><circle cx="108" cy="122" r="3" fill="#5b3f22"/><circle cx="108" cy="148" r="3" fill="#5b3f22"/></svg>',
  dress: '<svg viewBox="0 0 200 200"><path d="M78 18h44l4 22-8 30 46 106c1 4-1 8-5 8H37c-4 0-6-4-5-8L78 70l-8-30 8-22Z" fill="#c25b5b"/><path d="M74 70h52" stroke="#a54848" stroke-width="5"/><path d="M78 18c4 10 12 14 22 14s18-4 22-14" fill="none" stroke="#a54848" stroke-width="4"/></svg>',
  sweater: '<svg viewBox="0 0 200 200"><path d="M76 30c4 9 13 14 24 14s20-5 24-14l38 14c5 2 8 7 7 12l-6 108c0 4-4 7-8 7h-12v-90l-6 0v100c0 4-3 7-7 7H70c-4 0-7-3-7-7V81h-6v90H45c-4 0-8-3-8-7L31 56c-1-5 2-10 7-12l38-14Z" fill="#6e8a64"/><path d="M76 30c4 9 13 14 24 14s20-5 24-14" fill="none" stroke="#56704d" stroke-width="6"/><path d="M63 168h74" stroke="#56704d" stroke-width="6"/><path d="M75 70v90M90 70v90M110 70v90M125 70v90" stroke="#627d59" stroke-width="2"/></svg>',
  hoodie: '<svg viewBox="0 0 200 200"><path d="M76 34c4 9 13 14 24 14s20-5 24-14l38 14c5 2 8 7 7 12l-6 104c0 4-4 7-8 7h-12V85h-6v96c0 4-3 7-7 7H70c-4 0-7-3-7-7V85h-6v86H45c-4 0-8-3-8-7L31 60c-1-5 2-10 7-12l38-14Z" fill="#8d939b"/><path d="M70 36c0-16 13-26 30-26s30 10 30 26c-6 10-17 16-30 16s-24-6-30-16Z" fill="#7a8088"/><path d="M84 36c3 6 9 9 16 9s13-3 16-9" fill="none" stroke="#5f656d" stroke-width="5"/><path d="M93 50v24M107 50v24" stroke="#e6e8eb" stroke-width="2.5" stroke-linecap="round"/><path d="M76 126h48l6 26H70z" fill="#7a8088"/></svg>',
  skirt: '<svg viewBox="0 0 200 200"><path d="M68 40h64l30 128c1 4-2 8-6 8H44c-4 0-7-4-6-8L68 40Z" fill="#d2a03c"/><path d="M68 40h64v12H68z" fill="#b8892f"/><path d="M82 52 70 176M100 52v124M118 52l12 124" stroke="#b8892f" stroke-width="2.5"/></svg>',
  raincoat: '<svg viewBox="0 0 200 200"><path d="M70 30 100 44l30-14 42 20c4 2 6 6 5 10l-12 104c0 4-4 6-8 6h-10v14c0 3-2 5-5 5H58c-3 0-5-2-5-5v-14H43c-4 0-8-2-8-6L23 60c-1-4 1-8 5-10l42-20Z" fill="#3f8f8a"/><path d="M72 32c0-14 12-24 28-24s28 10 28 24c-6 8-16 13-28 13s-22-5-28-13Z" fill="#34786f"/><path d="M100 46v138" stroke="#2c655e" stroke-width="3"/><path d="M62 128h22M116 128h22" stroke="#2c655e" stroke-width="4" stroke-linecap="round"/></svg>',
  shirt: '<svg viewBox="0 0 200 200"><path d="M76 26 100 34l24-8 44 20c4 2 6 6 5 10l-10 108c0 4-4 6-8 6h-11V96v84c0 3-2 5-5 5H61c-3 0-5-2-5-5V96v74H45c-4 0-8-2-8-6L27 56c-1-4 1-8 5-10l44-20Z" fill="#dbe6f2"/><path d="M76 26l24 22 24-22-4 22-20 6-20-6Z" fill="#fff" stroke="#b9c8d9" stroke-width="2"/><path d="M100 48v136" stroke="#b9c8d9" stroke-width="2"/><circle cx="105" cy="74" r="2.5" fill="#8ea3bb"/><circle cx="105" cy="104" r="2.5" fill="#8ea3bb"/><circle cx="105" cy="134" r="2.5" fill="#8ea3bb"/><circle cx="105" cy="164" r="2.5" fill="#8ea3bb"/></svg>',
  shorts: '<svg viewBox="0 0 200 200"><path d="M56 50h88l10 96c0 3-2 6-5 6h-34c-3 0-5-2-5-5l-10-50-10 50c0 3-2 5-5 5H51c-3 0-5-3-5-6l10-96Z" fill="#7c9cc4"/><path d="M56 50h88v12H56z" fill="#6a89b0"/><path d="M64 62c2 12 8 18 16 20M136 62c-2 12-8 18-16 20" fill="none" stroke="#6a89b0" stroke-width="3"/><path d="M48 136h40M112 136h40" stroke="#9fb8d8" stroke-width="3"/></svg>',
};

// days = days since the item was added to the store's inventory.
const ITEMS = [
  { name: "Basic T-shirt", needsScan: true,     brand: "Nordlys Basics", price: 40,  gender: "Men",  size: "M",     type: "Tops",  cond: "Very good", year: 2022, days: 0,  img: "tshirt",   bg: "#e6ebf3" },
  { name: "Denim shorts",      brand: "Fjord Denim",    price: 50,  gender: "Women",   size: "S",     type: "Trousers",    cond: "Good",       year: 2022, days: 1,  img: "shorts",   bg: "#e4ebf4" },
  { name: "Summer dress",       brand: "Lilje",          price: 120, gender: "Women",   size: "S",     type: "Dresses",    cond: "Like new",    year: 2023, days: 3,  img: "dress",    bg: "#f3e6e6" },
  { name: "Rain jacket",         brand: "Vestkyst",       price: 180, gender: "Unisex", size: "M",     type: "Jackets",    cond: "Like new",    year: 2023, days: 8,  img: "raincoat", bg: "#e2efed" },
  { name: "Straight jeans",    brand: "Fjord Denim",    price: 90,  gender: "Men",  size: "32/32", type: "Trousers",    cond: "Good",       year: 2020, days: 12, img: "jeans",    bg: "#e4e9f0" },
  { name: "Hoodie",        brand: "Bølge",          price: 75,  gender: "Unisex", size: "L",     type: "Tops",  cond: "Good",       year: 2021, days: 21, img: "hoodie",   bg: "#ebedf0" },
  { name: "Oxford shirt",    brand: "Nordlys Basics", price: 55,  gender: "Men",  size: "L",     type: "Tops",  cond: "Very good", year: 2020, days: 33, img: "shirt",    bg: "#eef2f7" },
  { name: "Wool coat",         brand: "Hvide Sand",     price: 250, gender: "Women",   size: "L",     type: "Jackets",    cond: "Like new",    year: 2019, days: 45, img: "coat",     bg: "#efe9df" },
  { name: "Pleated skirt", brand: "Lilje",         price: 80,  gender: "Women",   size: "M",     type: "Skirts", cond: "Very good", year: 2022, days: 67, img: "skirt",    bg: "#f5ecda" },
  { name: "Knitted sweater",  brand: "Nordlys Basics", price: 60,  gender: "Unisex", size: "M",     type: "Tops",  cond: "Worn",     year: 2021, days: 94, img: "sweater",  bg: "#e8eee6" },
];

// The T-shirt is the one the volunteer scans in the demo. It only shows up in the
// register and in the customer's shop after "Add to stock" in the store's app.
// The state lives on the page that holds both phones, so reloading the page resets the demo.
const STOCK = (() => {
  try { return (window.top.__ui2Stock = window.top.__ui2Stock || { added: false }); }
  catch { return { added: false }; }
})();
// The condition the volunteer picked is the one the customer sees.
const inStock = () => ITEMS.filter((it) => !it.needsScan || STOCK.added)
  .map((it) => (it.needsScan && STOCK.cond ? { ...it, cond: STOCK.cond } : it));
function addScannedItem(cond) {
  STOCK.added = true;
  if (cond) STOCK.cond = cond;
  try { window.top.dispatchEvent(new Event("ui2-stock-changed")); } catch {}
}
function onStockChange(fn) {
  try { window.top.addEventListener("ui2-stock-changed", fn); } catch {}
}
