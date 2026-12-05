// UI 5 – Sustainability card with gifts: shared code for the giver and receiver phones.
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

// Gift-tag fact catalogue, read from the DPP. Sample data for the prototype.
const FACTS = [
  {id:'co2',   label:'Carbon footprint', value:'11.2 kg CO₂e', note:'66% lower than average jeans', pos:82, icon:'leaf',   color:'#2F8F5B', bg:'#E4F2E9'},
  {id:'water', label:'Water use',        value:'1,800 L',      note:'76% less than average jeans', pos:78, icon:'drop',   color:'#3B6FD8', bg:'#E6EEFB'},
  {id:'dur',   label:'Durability',       value:'100+ washes',  note:'Built to last 8+ years',      pos:90, icon:'shield', color:'#6A5ACD', bg:'#ECE9F8'},
  {id:'origin',label:'Origin',           value:'Portugal',     note:'Organic cotton from Turkey',  pos:null, icon:'pin',  color:'#B9801A', bg:'#FBF1DC'},
  {id:'repair',label:'Care & repair',    value:'Free repairs', note:'Spare patch in the pocket',   pos:null, icon:'needle', color:'#D2513C', bg:'#FBE6E1'},
];
const OCCASIONS=['Christmas','Birthday','Company gift'];
const GREETING={
  'Christmas':'Merry Christmas! Jeans made to last, just like us.',
  'Birthday':'Happy birthday! A gift that is good for many years to come.',
  'Company gift':'Thank you for a great year. A gift chosen with care for people and planet.',
};
function fresh(){
  return {g:'dpp', r:'wait', occasion:'Christmas', to:'Emma', from:'Mikkel',
    msg:GREETING['Christmas'], facts:['co2','water','dur','origin'], printed:false, opened:false, added:false};
}
function factIcon(f,size=''){ return `<div class="tile ${size}" style="background:${f.bg}">${I[f.icon](f.color)}</div>`; }

// A decorative QR code (not scannable): fixed pattern with the three finder squares.
function qr(size=84){
  const n=21, cell=size/n; let r='';
  const finder=(x,y)=>`<rect x="${x*cell}" y="${y*cell}" width="${7*cell}" height="${7*cell}" fill="#1C1C1E"/><rect x="${(x+1)*cell}" y="${(y+1)*cell}" width="${5*cell}" height="${5*cell}" fill="#fff"/><rect x="${(x+2)*cell}" y="${(y+2)*cell}" width="${3*cell}" height="${3*cell}" fill="#1C1C1E"/>`;
  let seed=7; const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const inF=(x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12);
    if(!inF && rnd()>.52) r+=`<rect x="${x*cell}" y="${y*cell}" width="${cell+.2}" height="${cell+.2}" fill="#1C1C1E"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#fff"/>${r}${finder(0,0)}${finder(14,0)}${finder(0,14)}</svg>`;
}

// Wrapped gift box illustration.
function giftBox(size=170, open=false){
  return `<svg width="${size}" height="${size}" viewBox="0 0 170 170" fill="none">
    <ellipse cx="85" cy="158" rx="62" ry="7" fill="#000" opacity=".07"/>
    <rect x="28" y="78" width="114" height="78" rx="6" fill="#C9583F"/>
    <rect x="28" y="78" width="114" height="78" rx="6" fill="url(#gshade)"/>
    <rect x="77" y="78" width="16" height="78" fill="#F2C14E"/>
    <g class="${open?'lid-open':'lid'}">
      <rect x="20" y="58" width="130" height="24" rx="6" fill="#D96A50"/>
      <rect x="77" y="58" width="16" height="24" fill="#F6CE62"/>
      <path d="M85 58c-10-22-34-22-32-8 2 10 32 8 32 8zM85 58c10-22 34-22 32-8-2 10-32 8-32 8z" fill="#F6CE62" stroke="#D9A53A" stroke-width="2"/>
    </g>
    <defs><linearGradient id="gshade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>
  </svg>`;
}

// The printed gift tag. small=true for the receiver's camera view.
function giftTag(S, small=false){
  const chosen=FACTS.filter(f=>S.facts.includes(f.id));
  return `<div class="tag ${small?'small':''}">
    <div class="tag-hole"></div>
    <div class="tag-head"><div><div class="tag-k">To</div><div class="tag-v">${esc(S.to)||'—'}</div></div><div><div class="tag-k">From</div><div class="tag-v">${esc(S.from)||'—'}</div></div></div>
    <div class="tag-msg">${esc(S.msg)}</div>
    <div class="tag-body">
      <div class="tag-facts">${chosen.map(f=>`<div class="tag-fact"><span style="background:${f.color}"></span>${f.label}: <b>${f.value}</b></div>`).join('')}</div>
      <div class="tag-qr">${qr(small?62:74)}<small>Scan me</small></div>
    </div>
  </div>`;
}
function esc(t){ return String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

const KEY='ui05-gift-card';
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
