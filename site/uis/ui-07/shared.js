// Informed procurement: shared code for the buyer phone.
// The two phones run in separate iframes on the same site and stay in sync through localStorage.
/* ---------------- Icons ---------------- */
const I = {
  chev:'<svg width="10" height="17" viewBox="0 0 10 17" fill="none"><path d="M1.5 1.5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back:'<svg width="10" height="17" viewBox="0 0 10 17" fill="none"><path d="M8.5 1.5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  layers:c=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>`,
  pin:c=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
  leaf:c=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19l7-7"/></svg>`,
  needle:c=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 3L6 16"/><circle cx="18" cy="4" r="1.3"/><path d="M6 16l-2 4 4-2"/><path d="M14 4c-6 1-9 6-7 9s8 2 9-4"/></svg>`,
  wash:c=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l2 12h14l2-12"/><path d="M3 7c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/><text x="12" y="16.5" font-size="6.5" text-anchor="middle" fill="${c}" stroke="none" font-weight="700">30</text></svg>`,
  hammer:c=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l6 6-3 3-6-6z"/><path d="M11 7L4 14a2 2 0 0 0 3 3l7-7"/></svg>`,
  camera:c=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>`,
  check:c=>`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  checkSm:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  star:'<svg width="13" height="13" viewBox="0 0 24 24" fill="#E2A72E"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z"/></svg>',
  info:c=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/></svg>`,
  inbox:c=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 2h6l1-2h5"/></svg>`,
  send:c=>`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/></svg>`,
  x:c=>`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  scan:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 9h3v3H8zM13 13h3v3h-3z"/></svg>`,
};
const statusBar = `<div class="statusbar"><span>9:41</span><span class="sb-icons">
  <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#1c1c1e"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#1c1c1e"/><rect x="10" y="3" width="3" height="9" rx="1" fill="#1c1c1e"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#1c1c1e"/></svg>
  <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" stroke="#1c1c1e" fill="none" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="#1c1c1e"/><rect x="24.5" y="4.5" width="2" height="4" rx="1" fill="#1c1c1e" opacity=".4"/></svg>
</span></div>`;

function jeans(size=120, tear=false){
  return `<svg width="${size}" height="${size*1.15}" viewBox="0 0 100 115" fill="none">
    <path d="M24 6h52l6 104H58L50 44l-8 66H18z" fill="#5B7FB5" stroke="#3F5F8F" stroke-width="2" stroke-linejoin="round"/>
    <path d="M24 6h52v9H24z" fill="#4D6FA3" stroke="#3F5F8F" stroke-width="2"/>
    <path d="M50 15v29" stroke="#3F5F8F" stroke-width="1.6"/>
    <path d="M30 15c2 8 8 10 14 10M70 15c-2 8-8 10-14 10" stroke="#8EA9D1" stroke-width="1.4"/>
    <circle cx="50" cy="10.5" r="1.8" fill="#D9B860"/>
    ${tear?`<path d="M28 74l4 3-3 3 5 2-3 3" stroke="#F4F2EE" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 74l4 3-3 3 5 2-3 3" stroke="#2A3F60" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`:''}
  </svg>`;
}


I.gift=c=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8C10 4 6 4 6.5 6.5S12 8 12 8zM12 8c2-4 6-4 5.5-1.5S12 8 12 8z"/></svg>`;
I.drop=c=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>`;
I.shield=c=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>`;
I.printer=c=>`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/></svg>`;
I.hanger=c=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6a2 2 0 1 1 3 1.7c-.6.4-1 .9-1 1.6V10"/><path d="M12 10l9 6.5a1 1 0 0 1-.6 1.5H3.6a1 1 0 0 1-.6-1.5z"/></svg>`;


I.tag=c=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>`;
I.search=c=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`;
I.heart=c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>`;
I.verified=c=>`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.8-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.8L3.2 15.4l.9-2.9-.9-2.9 2.5-1.7.9-2.8 3 .2z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>`;
I.plus=c=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`;
I.coins=c=>`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>`;
I.bag=c=>`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`;

// Chairs, flat style.
function chairStack(w=90){
  return `<svg width="${w}" height="${w}" viewBox="0 0 100 100" fill="none">
    <ellipse cx="50" cy="94" rx="30" ry="3" fill="#000" opacity=".07"/>
    <path d="M30 56L28 92M70 56L72 92M36 58L38 88M64 58L62 88" stroke="#8E949C" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 14C30 10 34 8 38 8H62C66 8 70 10 70 14L68 44C68 47 66 49 63 49H37C34 49 32 47 32 44Z" fill="#7F96B2"/>
    <path d="M24 52C24 48 27 46 31 46H69C73 46 76 48 76 52L74 58C73 60 71 61 69 61H31C29 61 27 60 26 58Z" fill="#6D85A3"/>
    <path d="M38 18H62" stroke="#9AAEC6" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}
function chairOak(w=90){
  return `<svg width="${w}" height="${w}" viewBox="0 0 100 100" fill="none">
    <ellipse cx="50" cy="94" rx="30" ry="3" fill="#000" opacity=".07"/>
    <path d="M30 58L28 92M70 58L72 92" stroke="#B07D4F" stroke-width="5" stroke-linecap="round"/>
    <path d="M37 60L39 88M63 60L61 88" stroke="#9A6B41" stroke-width="4" stroke-linecap="round"/>
    <path d="M32 8L32 50M68 8L68 50" stroke="#B07D4F" stroke-width="5" stroke-linecap="round"/>
    <rect x="31" y="10" width="38" height="8" rx="3" fill="#C99566"/>
    <rect x="31" y="24" width="38" height="6" rx="3" fill="#C99566"/>
    <rect x="31" y="36" width="38" height="6" rx="3" fill="#C99566"/>
    <path d="M24 52C24 49 26 47 29 47H71C74 47 76 49 76 52V56C76 59 74 61 71 61H29C26 61 24 59 24 56Z" fill="#5E8C6E"/>
  </svg>`;
}
const ORG={name:'Aarhus Municipality', team:'Central Procurement', budget:1200000, goal:'−30% CO₂ from purchases by 2030'};
const CHAIRS=[
  {id:'a', name:'Basic Stack', supplier:'Plastiq', price:500, life:5, grade:'D', gradeBg:'#FBE6E1', gradeFg:'#D2513C',
   material:'Virgin polypropylene', recycled:0, repair:'Not repairable', co2:18, life20cost:2000, life20co2:72, art:chairStack, bg:'#EAEEF3'},
  {id:'b', name:'Oak Frame', supplier:'Skov & Co', price:1000, life:20, grade:'A', gradeBg:'#E4F2E9', gradeFg:'#2F8F5B',
   material:'FSC oak, recycled steel', recycled:60, repair:'Seat and legs can be replaced', co2:12, life20cost:1150, life20co2:14, art:chairOak, bg:'#F1EBE2'},
];
function fresh(){ return {s:'home', qty:1000, choice:'b', ordered:false}; }


// The two phones share state. In a page that holds both frames (the gallery or a preview),
// it lives on the parent window; opened on its own, a phone keeps it in localStorage.
const KEY='uc13-procurement';
let S, timers=[], draw=()=>{};
const shared=(()=>{ try{ return window.parent!==window && !!window.parent.document; }catch{ return false; } })();
function load(){
  try{ const v = shared ? window.parent[KEY] : localStorage.getItem(KEY); return v ? JSON.parse(v) : fresh(); }catch{ return S||fresh(); }
}
function save(){
  const v=JSON.stringify(S);
  try{
    if(shared){ window.parent[KEY]=v; for(let i=0;i<window.parent.frames.length;i++){ const f=window.parent.frames[i]; if(f!==window) f.postMessage(KEY,'*'); } }
    else localStorage.setItem(KEY,v);
  }catch{}
}
window.addEventListener('message', e=>{ if(e.data===KEY){ S=load(); paint(); } });
window.addEventListener('storage', e=>{ if(e.key===KEY){ S=load(); paint(); } });
function render(){ save(); paint(); }
function paint(){
  const app=document.getElementById('app');
  const sc=app.querySelector('.scroll'), top=sc?sc.scrollTop:0;
  app.innerHTML=statusBar+draw();
  const n=app.querySelector('.scroll'); if(n) n.scrollTop=top;
}
function go(side, screen){ S[side]=screen; render(); const el=document.querySelector('#app .scroll'); if(el) el.scrollTop=0; }
function later(fn,ms){ timers.push(setTimeout(()=>{ S=load(); fn(); render(); },ms)); }
function esc(t){ return String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const dkk=n=>'DKK '+n.toLocaleString('en-US');

const fmt=n=>n.toLocaleString('en-US');
const tons=kg=>(kg/1000).toLocaleString('en-US',{maximumFractionDigits:1})+' t';
