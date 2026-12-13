/* Aulap Cyber Museum — unified archive, local data only. */
function initCyberHistory() {
  'use strict';
  const tray = document.getElementById('virus-tray');
  const clock = document.getElementById('clock');
  if (!tray || document.getElementById('aulap-museum')) return;
  const raw = Array.isArray(window.AulapCyberHistory) ? window.AulapCyberHistory : [];
  const seen = new Set();
  const records = raw.filter(r => { const k = `${r.name}|${r.date}`.toLowerCase(); if(seen.has(k)) return false; seen.add(k); return /^\d{4}(?:-\d{2}-\d{2})?$/.test(r.date); }).sort((a,b)=>b.date.localeCompare(a.date));
  const malware = r => /worm|virus|ransomware|botnet|malware|wiper|trojan|rootkit|bootkit|spyware|infostealer|backdoor|adware|keylogger/i.test(r.kind);
  const cve = r => /cve|zero.day|vulnerab|kerentanan/i.test(r.kind+' '+r.event) || /CVE-\d{4}-\d+/i.test(r.name);
  const profiles = records.filter(malware);
  const make = (tag,text,parent) => { const n=document.createElement(tag); if(text!=null)n.textContent=text; if(parent)parent.append(n); return n; };
  const dialog=make('dialog',null,document.body); dialog.id='aulap-museum'; dialog.setAttribute('aria-labelledby','aulap-museum-title');
  const style=make('style',null,document.head); style.textContent=`#aulap-museum{box-sizing:border-box;width:min(860px,94vw);max-height:88vh;padding:0;background:#0b111c;color:#dbe8f5;border:1px solid #506780;font:14px/1.5 system-ui,sans-serif;overflow:auto}#aulap-museum::backdrop{background:#0009}#aulap-museum *{box-sizing:border-box}#aulap-museum header{position:sticky;top:0;background:#17283c;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;z-index:1}#aulap-museum h2,#aulap-museum h3{margin:0;color:#9dc9fa}#aulap-museum .am-body{padding:16px}#aulap-museum .am-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}#aulap-museum button,#aulap-museum input,#aulap-museum select{background:#152235;color:#e2edf8;border:1px solid #506780;padding:8px;font:inherit;border-radius:3px}#aulap-museum button{cursor:pointer}#aulap-museum button[aria-pressed=true]{background:#31577d}#aulap-museum input[type=search]{flex:1;min-width:160px}#aulap-museum article{border:1px solid #34465c;background:#111d2c;padding:12px;margin:8px 0}#aulap-museum p{margin:6px 0}#aulap-museum a{color:#9dc9fa}#aulap-museum small{color:#b7c6d7}#aulap-museum [hidden]{display:none!important}`;
  const head=make('header',null,dialog); const title=make('h2','☣ CYBER MUSEUM.EXE',head); title.id='aulap-museum-title'; const close=make('button','✕',head); close.setAttribute('aria-label','Tutup museum'); close.onclick=()=>dialog.close();
  const body=make('div',null,dialog);body.className='am-body';
  make('p',`${records.length} arsip · ${profiles.length} profil malware · ${records.at(-1)?.date.slice(0,4)||'—'}–${records[0]?.date.slice(0,4)||'—'}`,body);
  const tabs=make('div',null,body);tabs.className='am-row';
  const controls=make('div',null,body);controls.className='am-row';
  const search=make('input',null,controls);search.type='search';search.placeholder='Cari nama, CVE, kategori…';search.setAttribute('aria-label','Cari arsip');
  const year=make('select',null,controls);year.setAttribute('aria-label','Filter tahun');make('option','Semua tahun',year).value=''; [...new Set(records.map(r=>r.date.slice(0,4)))].forEach(y=>make('option',y,year).value=y);
  const date=make('input',null,controls);date.type='date';date.setAttribute('aria-label','Tanggal kalender');date.hidden=true;
  const info=make('p',null,body);info.setAttribute('aria-live','polite');const list=make('div',null,body);const more=make('button','Tampilkan lebih banyak',body);
  let mode='all',limit=20,offset=0; const buttons=new Map();
  const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  function render(){
    const q=search.value.trim().toLowerCase();const day=today();
    let pool=records;
    if(mode==='malware')pool=profiles;
    if(mode==='history')pool=records.filter(r=>!malware(r)&&!cve(r));
    if(mode==='cve')pool=records.filter(cve);
    if(mode==='calendar'||mode==='today')pool=records.filter(r=>r.date.length===10&&r.date.slice(5)===(mode==='today'?day:date.value).slice(5));
    if(mode==='featured'){const n=Math.floor(Date.UTC(...[Number(day.slice(0,4)),Number(day.slice(5,7))-1,Number(day.slice(8))])/86400000);pool=profiles.length?[profiles[(n+offset)%profiles.length]]:[];}
    pool=pool.filter(r=>(!year.value||r.date.startsWith(year.value))&&(!q||[r.name,r.kind,r.event,r.summary,r.date].join(' ').toLowerCase().includes(q)));
    info.textContent=`${pool.length} entri${mode==='calendar'||mode==='today'?' · tanggal dan bulan lintas tahun':''}`;list.replaceChildren();
    for(const r of pool.slice(0,limit)){const a=make('article',null,list);make('small',`${r.date} · ${r.kind} · ${r.event}`,a);make('h3',r.name,a);make('p',r.summary,a);if(/^https:\/\//i.test(r.url)){const link=make('a',`Sumber: ${r.source} ↗`,a);link.href=r.url;link.target='_blank';link.rel='noopener noreferrer';}}
    if(!pool.length)make('p','Tidak ada entri yang cocok.',list);more.hidden=mode!=='featured'&&pool.length<=limit;more.textContent=mode==='featured'?'Malware berikutnya':'Tampilkan lebih banyak';
  }
  function select(m){mode=m;limit=20;offset=0;search.value='';year.value='';date.hidden=m!=='calendar';if(m==='calendar')date.value=today();for(const [k,b] of buttons)b.setAttribute('aria-pressed',String(k===m));render();}
  for(const [k,label] of [['all','All Archive'],['history','Cyber History'],['malware','Malware'],['cve','CVE & Zero-Day'],['calendar','Calendar'],['today','Today in History'],['featured','Featured Malware']]){const b=make('button',label,tabs);buttons.set(k,b);b.onclick=()=>select(k);}
  search.oninput=year.onchange=date.onchange=()=>{limit=20;render();};more.onclick=()=>{if(mode==='featured')offset++;else limit+=20;render();};
  let opener;dialog.addEventListener('close',()=>{tray.setAttribute('aria-expanded','false');opener?.focus();});
  function open(m,button){opener=button;select(m);if(!dialog.open)dialog.showModal();tray.setAttribute('aria-expanded','true');}
  // Capture the existing tray click before site.js opens the legacy panel.
  tray.textContent='☣ CYBER MUSEUM.EXE';tray.title='Aulap Cyber Museum';tray.setAttribute('aria-label','Buka Aulap Cyber Museum');tray.setAttribute('aria-controls',dialog.id);tray.setAttribute('aria-expanded','false');tray.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();open('all',tray);},true);
  // Keep the clock visible and route its calendar shortcut to the same window.
  clock?.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();open('calendar',clock);},true);
  for(const id of ['virus-panel','calendar-panel']){const p=document.getElementById(id);if(p)p.hidden=true;}
  select('all');
}
if(window.aulapIncludesReady)window.aulapIncludesReady.then(initCyberHistory);else initCyberHistory();
