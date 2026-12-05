// UI 1 – Repair marketplace hub: shared code for the consumer and tailor phones.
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

const TAILOR = {id:'naalen', name:'Skrædderi Nålen', init:'N', color:'#E4F2E9', fg:'#2F8F5B', rating:'4.9', dist:'1.2 km'};
const OTHERS = [
  {id:'vester', name:'Syværkstedet Vestergade', init:'S', color:'#ECE9F8', fg:'#6A5ACD', rating:'4.7', dist:'2.4 km', price:189, days:'3 days', delay:1800},
  {id:'trojborg', name:'Fix & Sy Trøjborg', init:'F', color:'#FBF1DC', fg:'#B9801A', rating:'4.5', dist:'3.1 km', price:225, days:'1 day', delay:4200},
];
const DAMAGES = ['Hole / tear','Zip','Hemming','Button','Other'];
const DAYS = ['1 day','2 days','3 days'];
function fresh(){
  return {c:'dpp', t:'home', posted:false, damage:'Hole / tear', photo:false,
    desc:'Tear on the left knee, about 4 cm. A discreet patch from the inside, please.',
    offers:[], tailorOfferSent:false, chosen:null, repaired:false,
    price:149, days:'2 days', toast:false, jobSeen:false};
}

const KEY='ui01-repair-hub';
let S, timers=[], draw=()=>{};
function load(){ try{ return JSON.parse(localStorage.getItem(KEY))||fresh(); }catch{ return S||fresh(); } }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch{} }
function render(){ save(); paint(); }
function paint(){
  const app=document.getElementById('app');
  const sc=app.querySelector('.scroll'), top=sc?sc.scrollTop:0;
  app.innerHTML=statusBar+draw();
  const n=app.querySelector('.scroll'); if(n) n.scrollTop=top;
}
function go(side, screen){ S[side]=screen; render(); const el=document.querySelector('#app .scroll'); if(el) el.scrollTop=0; }
function later(fn,ms){ timers.push(setTimeout(()=>{ S=load(); fn(); render(); },ms)); }
window.addEventListener('storage', e=>{ if(e.key===KEY){ S=load(); paint(); } });
