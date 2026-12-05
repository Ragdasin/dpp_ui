// Gallery of 10 mobile UIs. Only one UI is ever in the DOM at a time.
// Each UI lives in uis/ui-NN/ with a ui.json: { "name", "author", "screens": [files] }.
const UI_COUNT = 10;
const preview = document.body.dataset.mode === "preview";
const app = document.getElementById("app");
const counter = document.getElementById("counter");

const uiDir = (n) => `uis/ui-${String(n).padStart(2, "0")}/`;

function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...kids);
  return e;
}

async function loadMeta(n) {
  let meta = {};
  try {
    const r = await fetch(uiDir(n) + "ui.json", { cache: "no-store" });
    if (r.ok) meta = await r.json();
  } catch {}
  return {
    name: meta.name || `UI ${n}`,
    author: meta.author || "",
    screens: meta.screens && meta.screens.length ? meta.screens : ["screen-1.html"],
    layout: meta.layout || "phone",
    // Optional: several prototypes side by side, e.g. a staff app and a customer app.
    // [{ "label": "...", "sublabel": "...", "screens": [...] }]
    prototypes: Array.isArray(meta.prototypes) ? meta.prototypes : null,
  };
}

// ---- Routing: #/ = contents, #/3 = UI 3 ----
function current() {
  const m = location.hash.match(/^#\/(\d+)/);
  const n = m ? Number(m[1]) : 0;
  return n >= 1 && n <= UI_COUNT ? n : 0;
}
const go = (n) => { location.hash = n ? `#/${n}` : "#/"; };
const next = () => { const c = current(); go(c >= UI_COUNT ? 1 : c + 1); };
const prev = () => { const c = current(); go(c <= 1 ? UI_COUNT : c - 1); };

function onKey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const t = e.target;
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
  if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  else if (e.key === "Escape") go(0);
}

// ---- Rendering ----
let renderId = 0;

async function renderContents() {
  const id = ++renderId;
  const metas = await Promise.all(Array.from({ length: UI_COUNT }, (_, i) => loadMeta(i + 1)));
  if (id !== renderId) return;
  counter.textContent = "";
  document.title = "DPP UI";
  const items = metas.map((m, i) =>
    el("li", {}, el("a", { href: `#/${i + 1}` },
      el("span", { class: "num" }, String(i + 1).padStart(2, "0")),
      el("span", {}, m.name),
      el("span", { class: "author" }, m.author))));
  app.replaceChildren(el("section", { class: "toc" },
    el("h1", {}, "DPP UI"),
    el("p", {}, "10 mobile UIs. Use ← → to browse."),
    el("ol", {}, ...items)));
}

async function renderUI(n, bust) {
  const id = ++renderId;
  const meta = await loadMeta(n);
  if (id !== renderId) return;
  counter.textContent = `${n} / ${UI_COUNT}`;
  document.title = `${meta.name} · DPP UI`;
  // Several different apps (e.g. vendor and customer) get more space and a divider between them.
  const row = el("div", { class: meta.prototypes && meta.prototypes.length > 1 ? "screens apps" : "screens" });
  // "Restart demo" shows up once someone clicks something inside the UI.
  const reset = el("button", { class: "reset", type: "button" }, "↺ Restart demo");
  reset.addEventListener("click", () => restartDemo(n));
  // Default: one phone that starts on the first screen; you click through it yourself.
  // "layout": "side-by-side" in ui.json shows every screen next to each other instead.
  // "prototypes" in ui.json shows one labelled phone per prototype.
  const phones = meta.prototypes
    ? meta.prototypes.map((p) => ({ file: (p.screens || [])[0] || "screen-1.html", label: p.label, sublabel: p.sublabel,
        // "frame": "screen" shows a plain landscape panel (e.g. a floor plan) instead of a phone.
        frame: p.frame, width: p.width, height: p.height, scale: p.scale }))
    : (meta.layout === "side-by-side" ? meta.screens : meta.screens.slice(0, 1))
        .map((file, i, all) => ({ file, caption: all.length > 1 ? `Screen ${i + 1}` : "" }));
  phones.forEach((p) => {
    const frame = el("iframe", {
      src: uiDir(n) + p.file + (bust ? `?v=${bust}` : ""),
      title: p.label || meta.name,
    });
    // Arrow keys still work after clicking inside a screen.
    frame.addEventListener("load", () => {
      try { if (!preview) frame.contentWindow.addEventListener("keydown", onKey); } catch {}
      try {
        frame.contentDocument.addEventListener("click", (e) => {
          if (e.target.closest("button, a, [onclick], [role=button]")) reset.classList.add("show");
        }, true);
      } catch {}
    });
    const fig = el("figure", { class: "phone" });
    if (p.label) fig.append(el("div", { class: "label" }, el("strong", {}, p.label), el("span", {}, p.sublabel || "")));
    const box = el("div", { class: "frame" }, frame);
    if (p.frame === "screen") {
      const w = p.width || 960, h = p.height || 640;
      frame.style.width = `${w}px`;
      frame.style.height = `${h}px`;
      fig.classList.add("panel");
      // "scale": 0.6 shows the panel smaller than the phones next to it.
      if (p.scale) {
        frame.style.transform = `scale(${p.scale})`;
        frame.style.transformOrigin = "top left";
        box.style.width = `${w * p.scale}px`;
        box.style.height = `${h * p.scale}px`;
      }
    }
    fig.append(box);
    if (p.caption !== undefined) fig.append(el("figcaption", {}, p.caption));
    row.append(fig);
  });
  app.replaceChildren(el("h1", { class: "ui-title" }, meta.name), el("div", { class: "reset-slot" }, reset), el("div", { class: "stage" }, row));
  fit();
}

// Start a UI's demo over: forget the state its screens share through this page
// (window.__ui…) or through localStorage (keys starting with "ui01" etc.),
// and reload every phone from its first screen.
function restartDemo(n) {
  for (const k of Object.keys(window)) if (k.startsWith("__ui")) delete window[k];
  const prefix = "ui" + String(n).padStart(2, "0");
  try { for (const k of Object.keys(localStorage)) if (k.startsWith(prefix)) localStorage.removeItem(k); } catch {}
  renderUI(n, Date.now());
}

// Scale the row of phones down so all screens fit in the window.
function fit() {
  const row = app.querySelector(".screens");
  if (!row) return;
  const stage = row.parentElement;
  row.style.transform = "none";
  stage.style.height = "";
  const w = row.offsetWidth, h = row.offsetHeight;
  const availW = stage.clientWidth;
  const availH = window.innerHeight - stage.getBoundingClientRect().top - 24;
  const s = Math.max(0.2, Math.min(1, availW / w, availH / h));
  row.style.transform = `scale(${s})`;
  stage.style.height = `${h * s}px`;
}
window.addEventListener("resize", fit);

// ---- Start ----
if (preview) {
  // Local single-UI preview (served by dev.py): preview.html?ui=3
  const n = Math.min(UI_COUNT, Math.max(1, Number(new URLSearchParams(location.search).get("ui")) || 1));
  renderUI(n);
  let version = null;
  setInterval(async () => {
    try {
      const v = (await (await fetch(`/__version?ui=${n}`, { cache: "no-store" })).json()).v;
      if (version !== null && v !== version) {
        // Reload in place so you stay on the screen you clicked through to.
        try { app.querySelectorAll("iframe").forEach((f) => f.contentWindow.location.reload()); }
        catch { renderUI(n, v); }
      }
      version = v;
    } catch {}
  }, 700);
} else {
  const route = () => { const n = current(); n ? renderUI(n) : renderContents(); };
  window.addEventListener("hashchange", route);
  document.addEventListener("keydown", onKey);
  document.getElementById("next").addEventListener("click", next);
  document.getElementById("prev").addEventListener("click", prev);
  route();
}
