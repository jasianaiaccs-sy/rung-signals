/* Mission Control — trades calendar, desk to-do, account-stacking roadmap.
   Reads only data/*.json inside this app folder. Research only — never invents data. */
(function(){
'use strict';
const APP_V='20261211a';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* theme: reuse the signals app's saved colors */
function paintVar(n,v){if(v)document.documentElement.style.setProperty(n,v)}
paintVar('--accent',localStorage.getItem('nq_accent')||'#5eead4');
paintVar('--good',localStorage.getItem('nq_good')||'#4ade80');
paintVar('--bad',localStorage.getItem('nq_bad')||'#f87171');
if(localStorage.getItem('nq_motion')==='calm')document.body.classList.add('motion-calm');
if((localStorage.getItem('nq_surface')||'')==='flat')document.body.dataset.surface='flat';

/* tabs */
document.querySelectorAll('#tabs .tab').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('#tabs .tab').forEach(x=>x.classList.toggle('active',x===b));
  document.querySelectorAll('.tabpane').forEach(p=>p.classList.toggle('hidden',p.id!=='tab-'+b.dataset.tab));
  if(b.dataset.tab==='roadmap')requestAnimationFrame(()=>requestAnimationFrame(sizeTlBar));
}));
(function(){const t=new URLSearchParams(location.search).get('tab');if(t){const b=document.querySelector('.tab[data-tab="'+t+'"]');if(b)b.click()}})();

/* data */
async function fetchJson(u){try{const r=await fetch(u+(u.indexOf('?')>=0?'&':'?')+'v='+APP_V,{cache:'no-store'});if(!r.ok)return null;return await r.json()}catch(e){return null}}

const USD_PER_PT={ES:5,YM:0.5,RTY:5,NQ:2}; // micro contract $/point by symbol family
function usdPerPt(e){
  const c=String(e.candidate||e.member||'').toUpperCase();
  if(c.indexOf('XSYM_ES')===0)return USD_PER_PT.ES;
  if(c.indexOf('XSYM_YM')===0)return USD_PER_PT.YM;
  if(c.indexOf('XSYM_RTY')===0)return USD_PER_PT.RTY;
  return USD_PER_PT.NQ;
}
const fmtPts=v=>(v>0?'+':'')+(Math.round(v*10)/10)+' pts';
const fmtUsd=v=>(v<0?'-$':'$')+Math.abs(Math.round(v)).toLocaleString();
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

let PAPER=[],LIVE=[],TODO=[],GOLIVE=null;
const byDate={};
/* two calendars: Calendar tab = real fills only; Backtest tab = the sim paper book */
const CALV={
  live:{grid:'#calGrid',title:'#calTitle',msum:'#monthSum',detail:'#dayDetail',prev:'#calPrev',next:'#calNext',y:null,m:null,sel:null,src:'live'},
  paper:{grid:'#btGrid',title:'#btTitle',msum:'#btMonthSum',detail:'#btDayDetail',prev:'#btPrev',next:'#btNext',y:null,m:null,sel:null,src:'paper'}
};

function rebuildIndex(){
  for(const k in byDate)delete byDate[k];
  for(const e of PAPER){if(!e||!e.date)continue;(byDate[e.date]=byDate[e.date]||{paper:[],live:[]}).paper.push(e)}
  for(const e of LIVE){if(!e||!e.date)continue;(byDate[e.date]=byDate[e.date]||{paper:[],live:[]}).live.push(e)}
}
function dayStats(k,src){
  const d=byDate[k];if(!d)return null;
  const list=src==='live'?d.live:d.paper;
  if(!list.length)return null;
  let pts=0,usd=0,n=0;
  for(const e of list){
    const p=src==='live'?+(e.netPts!=null?e.netPts:(e.netUsd!=null?e.netUsd/USD_PER_PT.NQ:0)):(+e.netPts||0);
    pts+=p;usd+=(src==='live'&&e.netUsd!=null?+e.netUsd:p*usdPerPt(e));n++;
  }
  return{pts,usd,n,live:src==='live'&&d.live.length>0}
}

/* ---------- calendar ---------- */
function renderCal(v){
  const grid=$(v.grid);if(!grid)return;
  $(v.title).textContent=MONTHS[v.m]+' '+v.y;
  const first=new Date(v.y,v.m,1),startDow=first.getDay(),daysIn=new Date(v.y,v.m+1,0).getDate();
  const td=todayStr();
  let h='';
  for(const d of['S','M','T','W','T','F','S'])h+='<div class="dow">'+d+'</div>';
  h+='<div class="dow">Week</div>';
  for(let i=0;i<startDow;i++)h+='<div class="day blank"></div>';
  let mN=0,mPts=0,mUsd=0,mW=0,wN=0,wPts=0,wUsd=0;
  const weekCell=()=>'<div class="wsum"><div class="wlab">This week</div>'+
    (wN?'<div class="wnet '+(wPts>0?'up':wPts<0?'dn':'flat')+'">'+fmtPts(wPts)+'</div><div class="wusd">'+wN+' trade'+(wN===1?'':'s')+' · ≈'+fmtUsd(wUsd)+'</div>':'<div class="wnet flat">—</div>')+'</div>';
  for(let d=1;d<=daysIn;d++){
    const k=v.y+'-'+String(v.m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
    const s=dayStats(k,v.src);
    if(s){mN+=s.n;mPts+=s.pts;mUsd+=s.usd;wN+=s.n;wPts+=s.pts;wUsd+=s.usd;if(s.pts>0)mW++}
    const cls='day'+(k===td?' today':'')+(k===v.sel?' sel':'');
    h+='<div class="'+cls+'" data-day="'+k+'"><div class="dnum">'+d+'</div>';
    if(s){
      h+='<div class="dcnt">'+s.n+' trade'+(s.n===1?'':'s')+'</div>';
      h+='<div class="dnet '+(s.pts>0?'up':s.pts<0?'dn':'flat')+'">'+fmtPts(s.pts)+'</div>';
      if(s.live)h+='<div class="dlive">LIVE</div>';
    }
    h+='</div>';
    if((startDow+d)%7===0){h+=weekCell();wN=wPts=wUsd=0}
  }
  if((startDow+daysIn)%7!==0)h+=weekCell();
  grid.innerHTML=h;
  const ms=$(v.msum);
  ms.innerHTML=mN?(
    '<div class="mchip">Trades<b>'+mN+'</b></div>'+
    '<div class="mchip">Green days<b>'+mW+'</b></div>'+
    '<div class="mchip">Net<b class="'+(mPts>0?'up':mPts<0?'dn':'')+'">'+fmtPts(mPts)+'</b></div>'+
    '<div class="mchip">≈ on micros<b class="'+(mUsd>0?'up':mUsd<0?'dn':'')+'">'+fmtUsd(mUsd)+'</b></div>'
  ):'<div class="mchip">Trades<b>0</b></div>';
  renderDayDetail(v);
}
function tradeCard(e,live){
  const pts=+(e.netPts!=null?e.netPts:0);
  const usd=live?(e.netUsd!=null?+e.netUsd:pts*usdPerPt(e)):pts*usdPerPt(e);
  const res=String(e.status||(e.exit?'closed':'open')).toLowerCase();
  const chip=res==='open'?'<span class="tchip open">open</span>':pts>0?'<span class="tchip win">win</span>':pts<0?'<span class="tchip loss">loss</span>':'<span class="tchip">scratch</span>';
  const side=String(e.side||'').toLowerCase();
  const lane=live?esc(e.lane||e.account||'Live account'):esc(e.member||e.candidate||'paper book');
  const size=e.size||e.qty?'<span>Size <b>'+esc(e.size||e.qty)+'</b></span>':'';
  const reason=e.exitReason?'<span>Out: <b>'+esc(String(e.exitReason).replace('_',' '))+'</b></span>':'';
  return '<div class="trade '+side+'">'+
    '<div class="ttop"><span class="tside">'+esc(side.toUpperCase()||'—')+'</span>'+
    '<span class="ttime">'+esc(e.time||'')+'</span>'+
    '<span class="tchip '+(live?'live':'paper')+'">'+(live?'LIVE':'PAPER')+'</span>'+chip+
    '<span class="tlane">'+lane+'</span></div>'+
    '<div class="tmain"><span>In <b>'+esc(e.entry!=null?e.entry:'—')+'</b></span>'+
    '<span>Out <b>'+esc(e.exit!=null?e.exit:(res==='open'?'still in':'—'))+'</b></span>'+size+reason+'</div>'+
    '<div class="tnet '+(pts>0?'up':pts<0?'dn':'flat')+'">'+fmtPts(pts)+(usd?' · ≈ '+fmtUsd(usd):'')+'</div></div>';
}
function renderDayDetail(v){
  const el=$(v.detail);if(!el)return;
  if(!v.sel||!byDate[v.sel]||!dayStats(v.sel,v.src)){
    const keys=Object.keys(byDate).filter(k=>dayStats(k,v.src)).sort();
    if(!keys.length){el.innerHTML='<p class="sub" style="text-align:center;margin:14px 0 4px">'+(v.src==='live'?'No live trades yet. Real fills land here once orders fire.':'No backtest trades logged yet.')+'</p>';return}
    el.innerHTML='<p class="sub" style="text-align:center;margin:14px 0 4px">Tap a day with trades to open it.</p>';return;
  }
  const d=byDate[v.sel],s=dayStats(v.sel,v.src);
  const nice=new Date(v.sel+'T12:00:00').toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
  let h='<h2 style="margin-top:6px">'+esc(nice)+'</h2>';
  h+='<p class="sub" style="margin-top:0">'+s.n+' trade'+(s.n===1?'':'s')+' · <b style="color:'+(s.pts>0?'var(--good)':s.pts<0?'var(--bad)':'var(--muted)')+'">'+fmtPts(s.pts)+' · ≈ '+fmtUsd(s.usd)+'</b></p>';
  const list=v.src==='live'?d.live:[...d.paper].sort((a,b)=>String(a.time||'').localeCompare(String(b.time||'')));
  for(const e of list)h+=tradeCard(e,v.src==='live');
  el.innerHTML=h;
}
for(const v of [CALV.live,CALV.paper]){
  $(v.prev).addEventListener('click',()=>{v.m--;if(v.m<0){v.m=11;v.y--}renderCal(v)});
  $(v.next).addEventListener('click',()=>{v.m++;if(v.m>11){v.m=0;v.y++}renderCal(v)});
  $(v.grid).addEventListener('click',e=>{const c=e.target.closest('.day[data-day]');if(!c)return;v.sel=c.dataset.day;$(v.grid).querySelectorAll('.day.sel').forEach(x=>x.classList.remove('sel'));c.classList.add('sel');renderDayDetail(v)});
}

/* ---------- to-do ---------- */
const TD_ORDER={in_progress:0,queued:1,done:2};
const TD_LABEL={in_progress:'In progress',queued:'Queued',done:'Done'};
function renderTodo(){
  const el=$('#todoList');if(!el)return;
  if(!TODO.length){el.innerHTML='<p class="sub" style="text-align:center;padding:18px 0">The list is being written. The desk always keeps something queued to improve.</p>';$('#todoSum').innerHTML='';return}
  const sorted=[...TODO].sort((a,b)=>(TD_ORDER[a.status]??1)-(TD_ORDER[b.status]??1));
  const nP=sorted.filter(t=>t.status==='in_progress').length,nQ=sorted.filter(t=>t.status==='queued').length,nD=sorted.filter(t=>t.status==='done').length;
  $('#todoSum').innerHTML='<div class="mchip">Working on<b>'+nP+'</b></div><div class="mchip">Queued<b>'+nQ+'</b></div><div class="mchip">Done<b>'+nD+'</b></div>';
  let h='',lastS='';
  for(const t of sorted){
    const st=t.status==='in_progress'?'prog':(t.status==='done'?'done':'queued');
    if(st!==lastS){if(lastS)h+='';h+='<div class="tdgrp"><div class="gt">'+(TD_LABEL[t.status]||'Queued')+'</div>';lastS=st}
    h+='<details class="tditem '+st+'"><summary><span class="dot"></span><span class="tt">'+esc(t.title||'Untitled')+'</span><span class="tstatus">'+(st==='prog'?'now':st==='done'?'done':'queued')+'</span><span class="tarrow">›</span></summary><div class="tnote">'+esc(t.note||'No note yet.')+'</div></details>';
  }
  el.innerHTML=h;
}

/* ---------- roadmap ---------- */
const PHASES=[
 {n:1,key:'p1',title:'Prove it on one Topstep eval',sub:'One eval account trades the frozen book',status:'now',pill:'IN PROGRESS',
  do:['Watch the eval lane take its first real trades — it starts on its own.','Check fills in the app during the 9–12 New York window.','If a day looks wrong, tell the desk — do not touch the account.'],
  need:['Eval account bought and connected (done).','Live data feed healthy each morning.'],
  live:'From the go-live board: the book is RE-FROZEN and promoted — sealed holdout passed 8/8. Live feeds are the Monday (Dec 14) launch gate.',todoPhase:'topstep-stack'},
 {n:2,key:'p2',title:'Stack more Topstep evals',sub:'Same signals, several eval accounts',status:'next',pill:'NEXT',
  do:['Once eval #1 proves the fills are clean, buy a small batch of evals.','Run the same frozen book on all of them.','Each passed eval becomes a funded account — the stack grows.'],
  need:['Eval #1 pass rate looking like the research (~44% first try, ~80% by third try).','Ticket money set aside — each try is roughly $24–55.'],todoPhase:'topstep-stack'},
 {n:3,key:'p3',title:'Collect payouts',sub:'Funded accounts pay out — the bankroll grows',status:'later',pill:'LATER',
  do:['Funded accounts trade at safe size (0.4–0.5x book).','Payouts come out on the firm schedule — money lands in your account.','The pile funds more evals — the stack feeds itself.'],
  need:['At least one funded account from steps 1–2.','Clean rule-following — no consistency violations.'],todoPhase:'topstep-stack'},
 {n:4,key:'p4',title:'Signals fast enough to trade by hand',sub:'Phone pings you before a setup fires',status:'later',pill:'LATER',
  do:['Pre-alerts ping your phone 1–3 minutes before a setup might fire.','Each ping says: GO at price X — or “setup didn’t form”.','You tap the same trade into your accounts yourself.'],
  need:['Forge’s fast-signal work to land (in the to-do list).','Signals proven clear enough to act on in real time.'],todoPhase:'manual-signals'},
 {n:5,key:'p5',title:'Trade copier',sub:'One signal fills every account at once',status:'later',pill:'LATER',
  do:['One signal fires → every account takes the same trade automatically.','This is what turns a few accounts into a real stack.'],
  need:['Real-time data feed — needs the Tradovate account funded (to-do t6).','Confirm TopstepX mirroring works with API orders (to-do t3).'],todoPhase:'copier'},
 {n:6,key:'p6',title:'Expand to all prop firms',sub:'Apex, Lucid, FundNext — the full menu',status:'later',pill:'LATER',
  do:['Add accounts at other firms once Topstep works.','Each firm has its own rules — the desk already mapped which ones fit (FIRMS.md).'],
  need:['Topstep stack running and paying out.','Copier working so one signal reaches every firm.'],todoPhase:'all-firms'}
];
function renderRoad(){
  const el=$('#tl');if(!el)return;
  let h='';
  for(const p of PHASES){
    const cls=p.status==='now'?'now':p.status==='done'?'done':'';
    const linked=TODO.filter(t=>t.phase===p.todoPhase&&t.status!=='done');
    const linkedDone=TODO.filter(t=>t.phase===p.todoPhase&&t.status==='done');
    let live=p.live||'';
    if(p.key==='p1'&&GOLIVE&&GOLIVE.statusTag)live='From the go-live board: '+GOLIVE.statusTag+'. Sealed holdout passed 8/8 — eval lane launches Monday Dec 14.';
    h+='<div class="step '+cls+'"><div class="node">'+(p.status==='done'?'✓':p.n)+'</div>'+
      '<details class="stepcard"'+(p.status==='now'?' open':'')+'><summary><span class="sarrow">›</span>'+
      '<div class="stitle">'+esc(p.title)+'</div><div class="ssub">'+esc(p.sub)+'</div>'+
      '<span class="spill '+cls+'">'+p.pill+'</span></summary>'+
      '<div class="stepbody">'+
      '<div class="bh">What to do</div><ul>'+p.do.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
      '<div class="bh">What it needs</div><ul>'+p.need.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
      (live?'<div class="bh">Live status</div><p>'+esc(live)+'</p>':'')+
      (linked.length?'<div class="bh">On the to-do list for this step</div>'+linked.map(t=>'<div class="linked"><b>'+esc(t.title)+'</b> — '+esc(t.status==='in_progress'?'being worked on now':'queued')+'</div>').join(''):'')+
      (linkedDone.length?'<div class="bh">Already done</div>'+linkedDone.map(t=>'<div class="linked"><b style="color:var(--good)">✓ '+esc(t.title)+'</b></div>').join(''):'')+
      '</div></details></div>';
  }
  el.innerHTML='<div class="tlbar" id="tlbar" style="height:0"></div>'+h;
  requestAnimationFrame(()=>requestAnimationFrame(sizeTlBar));
}
function sizeTlBar(){
  const el=$('#tl');if(!el)return;
  const nb=el.querySelector('.step.now .node'),barEl=$('#tlbar');
  if(!nb||!barEl)return;
  const r=nb.getBoundingClientRect(),pr=el.getBoundingClientRect();
  barEl.style.height=Math.max(0,r.top-pr.top+r.height/2)+'px';
}

/* ---------- boot ---------- */
async function loadAll(){
  const [j,live,todo,go]=await Promise.all([
    fetchJson('./data/journal.json'),
    fetchJson('./data/live_trades.json'),
    fetchJson('./data/desk_todo.json'),
    fetchJson('./data/golive.json')
  ]);
  PAPER=(j&&Array.isArray(j.entries))?j.entries:[];
  LIVE=(live&&Array.isArray(live.entries))?live.entries:[];
  TODO=Array.isArray(todo)?todo:[];
  GOLIVE=go;
  rebuildIndex();
  /* each calendar opens on the month of its latest trade, else today */
  for(const v of [CALV.live,CALV.paper]){
    if(v.sel===null&&v.y==null){
      const keys=Object.keys(byDate).filter(k=>dayStats(k,v.src)).sort();
      const ref=keys.length?keys[keys.length-1]:todayStr();
      v.y=+ref.slice(0,4);v.m=+ref.slice(5,7)-1;
      v.sel=(byDate[todayStr()]&&dayStats(todayStr(),v.src))?todayStr():(keys.length?keys[keys.length-1]:null);
    }
    renderCal(v);
  }
  renderTodo();renderRoad();
}
let booted=false;
window.mcBoot=function(){if(booted)return;booted=true;loadAll()};
$('#refreshBtn').addEventListener('click',function(){this.style.transition='transform .9s ease';this.style.transform='rotate(360deg)';setTimeout(()=>{this.style.transform=''},900);loadAll()});
setInterval(()=>{if(document.visibilityState==='visible'&&sessionStorage.getItem('nq_unlocked')==='1')loadAll()},60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&sessionStorage.getItem('nq_unlocked')==='1')loadAll()});
addEventListener('resize',()=>{const r=$('#tab-roadmap');if(r&&!r.classList.contains('hidden'))sizeTlBar()});
})();
