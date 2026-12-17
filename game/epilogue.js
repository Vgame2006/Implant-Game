/* epilogue — 2.5.0: companion epilogues by trust, two new walks (M3 Carmine, M9 Doc) */
let EPG=0;
const EPL={
[Tr('base.29')]:[Tr('epilogue.1'),Tr('epilogue.2'),Tr('epilogue.3')],
[Tr('base.37')]:[Tr('epilogue.4'),Tr('epilogue.5'),Tr('epilogue.6')],
[Tr('base.45')]:[Tr('epilogue.7'),Tr('epilogue.8'),Tr('epilogue.9')],
[Tr('base.21')]:[Tr('epilogue.10'),Tr('epilogue.11'),Tr('epilogue.12')],
[Tr('epilogue.16')]:[Tr('epilogue.13'),Tr('epilogue.14'),Tr('epilogue.15')]};
function epRows(){const x=s2(),t=S.trust||{},r=[];for(const n in EPL){if(n==Tr('epilogue.16')&&x.ch.vega!='spare')continue;let k=Math.min(2,t[nk(n)]|0),s=EPL[n][k];if(n==Tr('base.29')&&x.mayLeft)s=Tr('epilogue.17');r.push([n,s,k])}return r}
function epWrap(s,w){const a=s.split(' '),o=[''];for(const q of a){const l=o[o.length-1]+(o[o.length-1]?' ':'')+q;if(g.measureText(l).width>w&&o[o.length-1])o.push(q);else o[o.length-1]=l}return o}
const EPE={kill:Tr('epilogue.18'),spare:Tr('epilogue.19'),crown:Tr('epilogue.20'),name:Tr('epilogue.21')};
function epNext(){if(EPG==0){EPG=1;try{const x=s2();x.ends=x.ends||[];if(S.ending&&x.ends.indexOf(S.ending)<0)x.ends.push(S.ending);saveGame()}catch(e){}return true}return false}
const epe=endScene;endScene=function(){if(EPG!=1){epe.apply(this,arguments);if(EPG==0){g.textAlign='center';g.fillStyle='#fc5';g.font='8px monospace';g.fillText(Tr('epilogue.22'),W/2,238);g.textAlign='left'}return}
g.fillStyle='#04060c';g.fillRect(0,0,W,H);g.textAlign='center';g.fillStyle='#cfe';g.font='bold 14px monospace';g.fillText(Tr('epilogue.23'),W/2,28);g.font='8px monospace';const R=epRows();let y=50;
R.forEach(([n,s,k])=>{g.textAlign='left';g.fillStyle=(WC[n]&&WC[n].e)||'#9ab';g.fillText(n+'  '+'♥'.repeat(k+1)+'♡'.repeat(2-k),30,y);g.fillStyle='#9ab';epWrap(s,420).slice(0,2).forEach((l,i)=>g.fillText(l,30,y+11+i*10));y+=34});
g.textAlign='center';g.fillStyle='#c8a';const el=epWrap(EPE[S.ending]||'',430);el.slice(0,2).forEach((l,i)=>g.fillText(l,W/2,y+6+i*10));g.fillStyle='#fc5';g.fillText(Tr('epilogue.24',(s2().ends||[]).length),W/2,y+27);
g.textAlign='center';g.fillStyle='#789';g.fillText(Tr('epilogue.25'),W/2,266);g.textAlign='left'};
/* ---------- new walks ---------- */
WLK.garage={who:Tr('base.21'),cam:'top',cap:Tr('epilogue.26'),pal:{sky:'#2a1214',sk2:'#140a0c',bld:'#1c1012',acc:'#ff5a5a'},top:'stalls',
 call:()=>wl([Tr('epilogue.27'),wc([Tr('epilogue.28'),Tr('base.21'),Tr('epilogue.29')],[Tr('epilogue.30'),Tr('base.21'),Tr('epilogue.31')])]),
 sc:()=>wl([Tr('epilogue.32'),Tr('epilogue.33'),Tr('epilogue.34'),{cam:'side',cap:Tr('epilogue.35')},Tr('epilogue.36'),wc([Tr('epilogue.37'),Tr('base.21'),Tr('epilogue.38')],[Tr('epilogue.39'),Tr('base.21'),Tr('epilogue.40')]),{cam:'close',cap:''},Tr('epilogue.41'),Tr('epilogue.42')])};
WLK.vault={who:Tr('base.37'),cam:'roof',cap:Tr('epilogue.43'),pal:{sky:'#0c1a2a',sk2:'#08121e',bld:'#0b1626',acc:'#35e0ff'},
 call:()=>wl([Tr('epilogue.44'),wc([Tr('epilogue.28'),Tr('base.37'),Tr('epilogue.45')],[Tr('epilogue.46'),Tr('base.37'),Tr('epilogue.47')])]),
 sc:()=>wl([Tr('epilogue.48'),Tr('epilogue.49'),{cam:'side',cap:''},Tr('epilogue.50'),wc([Tr('epilogue.51'),Tr('base.37'),Tr('epilogue.52')],[Tr('epilogue.53'),Tr('base.37'),Tr('epilogue.54')]),{cam:'close',cap:''},Tr('epilogue.55'),Tr('epilogue.56')])};
WAT[2]='garage';WAT[8]='vault';
/* ---------- M10: Magnus's voice at the junkyard (in the story bible M10 has only "spirit strengthened") ---------- */
const ex10=s2extra;s2extra=function(i){const r=ex10.apply(this,arguments)||[];if(i!=9)return r;return r.concat(wl([Tr('epilogue.57'),Tr('epilogue.58'),wc([Tr('epilogue.59'),Tr('epilogue.60'),Tr('epilogue.61')],[Tr('epilogue.62'),Tr('epilogue.60'),Tr('epilogue.63')]),Tr('epilogue.64'),Tr('epilogue.65')]))};
/* 2.5.0: unlocked endings counter in the menu */
setInterval(()=>{try{const m=document.getElementById('menu'),n=(s2().ends||[]).length;if(!m||m.hidden||!n)return;let d=document.getElementById('endc');if(!d){d=document.createElement('div');d.id='endc';d.style.cssText='font-size:11px;color:#fc5;margin-top:8px';m.appendChild(d)}d.textContent=Tr('epilogue.24',n)}catch(e){}},1500);
