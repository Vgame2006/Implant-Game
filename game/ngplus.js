/* ngplus — 2.6.0: "New Game+" (cycle), run statistics.    The cycle keeps Echo, unlocked endings and cosmetics, so the "truth" is known from the first minute. */
(()=>{
const S0=JSON.stringify(S);               // clean initial state
const $g=id=>document.getElementById(id);
const fmt=s=>{s|=0;const h=s/3600|0,m=(s%3600)/60|0,c=s%60;return h?Tr('ngplus.1',h,String(m).padStart(2,'0')):Tr('ngplus.2',m,String(c).padStart(2,'0'))};
const stat=()=>{S.stat=S.stat||{t:0,k:0,d:0};return S.stat};

/* ---------- statistics ---------- */
const u0=upd;upd=function(){if(st=='play'&&started&&dt>0&&dt<.2)stat().t+=dt;return u0.apply(this,arguments)};
const k0=killE;killE=function(e){const r=k0.apply(this,arguments);if(e&&!e._cnt){e._cnt=1;stat().k++}return r};
const r0=respawn;respawn=function(){stat().d++;return r0.apply(this,arguments)};
const statLine=()=>{const x=stat(),n=(S.ends||[]).length,c=(S.ngp|0)+1;return Tr('ngplus.3',fmt(x.t),x.k,x.d,(S.echo||[]).length,n?Tr('ngplus.4',n):'',S.ngp?Tr('ngplus.5',c):'')};

/* ---------- save stored in the browser (without loading into the game) ---------- */
function peek(){try{const j=localStorage.getItem('implant_save_v1')||localStorage.getItem('implant_save_bak');const o=j&&JSON.parse(j);return o&&o.S&&Array.isArray(o.S.store)?o.S:null}catch(e){return null}}

/* ---------- menu ---------- */
const menu=$g('menu'),info=document.createElement('div');info.id='pst';info.style.cssText='font-size:11px;color:#789;margin-top:6px;max-width:430px;line-height:1.6';menu.appendChild(info);
const nb=document.createElement('button');nb.id='bn';nb.dataset.m='ngp';nb.hidden=true;menu.insertBefore(nb,$g('bp').nextSibling);
function refresh(){
  if(menu.hidden)return;
  const o=started?S:peek(),ends=o&&o.ends?o.ends.length:0;
  info.textContent=started?statLine():(ends?Tr('ngplus.6',ends,o.ngp?Tr('ngplus.7',o.ngp):''):'');
  const old=$g('endc');if(old)old.hidden=true;           // old counter from epilogue.js replaced
  const p=peek();
  nb.hidden=!!started||!(p&&p.ends&&p.ends.length);
  if(!nb.hidden){nb.textContent=Tr('ngplus.8');nb.title=Tr('ngplus.9',(p.ngp|0)+2)};
}
setInterval(refresh,500);
const pa=pause;pause=function(){const r=pa.apply(this,arguments);nb.hidden=true;refresh();return r};

/* ---------- cycle start ---------- */
let pend=0;
nb.addEventListener('click',()=>{
  const p=peek();if(!p||!p.ends||!p.ends.length)return;
  const n=(p.ngp|0)+1,s=JSON.parse(S0);
  s.echo=(p.echo||[]).slice();s.ends=p.ends.slice();s.ngp=n;
  s.owned=(p.owned||[0]).slice();s.skin=p.skin|0;
  s.money+=Math.min(n,4)*150;                 // cycle starting capital
  s.up.hp=Math.min(n,3);                      // "body memory": +10 HP per cycle (up to 3)
  s.stat={t:0,k:0,d:0};
  for(const k of Object.keys(S))delete S[k];Object.assign(S,s);
  pend=n;$g('modes').hidden=false;$g('set').hidden=true;
  $g('modes').scrollIntoView({block:'nearest',behavior:'smooth'});
});
// the control scheme choice for a regular new game must also be fully visible
$g('bp').addEventListener('click',()=>setTimeout(()=>{const m=$g('modes');if(!m.hidden)m.scrollIntoView({block:'nearest',behavior:'smooth'})},30));

const ss=startStory;startStory=function(){
  if(pend){
    const n=pend;pend=0;
    PRO.splice(2,0,{s:Tr('base.182'),t:Tr('ngplus.10')});
    ss.apply(this,arguments);
    const e0=SCend;SCend=function(){e0.apply(this,arguments);say(Tr('ngplus.11',n+1,Math.min(n,4)*150,10*Math.min(n,3)),7)};
    return;
  }
  return ss.apply(this,arguments);
};

/* ---------- statistics line on the epilogues page ---------- */
const es=endScene;endScene=function(){es.apply(this,arguments);if(typeof EPG!='undefined'&&EPG==1){g.textAlign='center';g.fillStyle='#678';g.font='7px monospace';g.fillText(statLine(),W/2,H-6);g.textAlign='left'}};
})();
