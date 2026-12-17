/* system — saving, control settings, drones, main loop */
let SAVE=null;
function saveGame(){try{const o=JSON.parse(JSON.stringify(S));delete o.cur_r;SAVE=JSON.stringify({S:o,mode});try{const p=localStorage.getItem('implant_save_v1');if(p&&p!==SAVE)localStorage.setItem('implant_save_bak',p);localStorage.setItem('implant_save_v1',SAVE)}catch(e){}}catch(e){}}
const okSave=o=>o&&o.S&&typeof o.S=='object'&&o.S.eq&&Array.isArray(o.S.store)&&Array.isArray(o.S.cinv);
function loadSave(){let j=SAVE,o=null;const tryJ=s=>{try{const x=JSON.parse(s);return okSave(x)?x:null}catch(e){return null}};if(j)o=tryJ(j);if(!o){try{o=tryJ(localStorage.getItem('implant_save_v1'))||tryJ(localStorage.getItem('implant_save_bak'))}catch(e){}}if(!o)return false;for(const k of Object.keys(S))delete S[k];Object.assign(S,o.S);if(o.mode)setMode(o.mode);ML=null;MI=-1;pl.bleed=0;pl.sh=0;loadZone(3,440);pl.hp=pl.mh;fade=1;st='play';return true}
const ACT={left:Tr('system.1'),right:Tr('system.2'),jump:Tr('controls.3'),attack:Tr('controls.4'),dash:Tr('controls.7'),shoot:Tr('controls.6'),ability:Tr('controls.10'),swap:Tr('controls.11'),interact:Tr('system.3'),inv:Tr('controls.9'),pause:Tr('controls.12')};
const mn=b=>({Mouse0:Tr('system.4'),Mouse1:Tr('system.5'),Mouse2:Tr('system.6')}[b]||(Tr('system.7',+b.slice(5)+1)));
const kn2=c=>c.replace('Key','').replace('Arrow','').replace('ShiftLeft','Shift').replace('Escape','Esc');
function rKB(){const e=$('kb');if(!e)return;e.innerHTML=Tr('system.8',Object.keys(ACT).map(a=>'<button data-kb="'+a+'" style="margin:2px;min-width:150px">'+ACT[a]+': '+(capK==a?'\u2026':kn2(BIND[a])+(BIND2[a]?' / '+mn(BIND2[a]):''))+'</button>').join(''))}
addEventListener('mousedown',e=>{if(!capK||(e.target.dataset&&e.target.dataset.kb))return;e.preventDefault();for(const a in BIND2)if(BIND2[a]=='Mouse'+e.button)BIND2[a]='';BIND2[capK]='Mouse'+e.button;capK=null;buildRev();saveBind();rKB()},true);addEventListener('contextmenu',e=>{if(capK)e.preventDefault()});
const allImps=()=>S.store.concat(S.cinv).concat(Object.values(S.eq)).filter(x=>!D[x.id].nat);
let utab='body';
function rUp(){const hdr=Tr('system.9',S.money,S.parts),lists={body:Object.values(S.eq),store:S.store,chest:S.cinv},all=lists[utab].filter(x=>!D[x.id].nat);
const tb=[['body',Tr('system.10')],['store',Tr('system.11')],['chest',Tr('base.52')]].map(c=>'<button data-utab="'+c[0]+'"'+(utab==c[0]?' style="background:#1b4d74"':'')+'>'+c[1]+' ('+lists[c[0]].filter(x=>!D[x.id].nat).length+')</button>').join('');
let h=Tr('system.12',hdr,S.up.hp,S.up.hp<3?'<button data-up="hp">\u25c8'+150*(S.up.hp+1)+'</button>':Tr('base.81'),S.up.link,S.up.link<2?'<button data-up="link">\u25c8'+300*(S.up.link+1)+'</button>':Tr('base.81'),tb);
h+=all.length?all.map(it=>{const d=D[it.id],du=Math.round(it.dur===undefined?100:it.dur),lv=it.lv|0,rc=Math.ceil((100-du)/10),uc=3+lv*3;return Tr('system.13',icon(it.id),d.n,lv?' +'+lv:'',du,du<100?Tr('system.14',it.u,rc):'',lv<3?Tr('system.15',it.u,uc,60+lv*60):Tr('base.81'))}).join(''):Tr('system.16');
$('ui').innerHTML=Tr('system.17',h)}
function repAct(u){const it=allImps().find(x=>x.u==u);if(!it)return;const du=it.dur===undefined?100:it.dur,c=Math.ceil((100-du)/10);if(S.parts<c){unote(Tr('system.18'));return}S.parts-=c;it.dur=100;rUI();unote(Tr('system.19'))}
function upgAct(u){const it=allImps().find(x=>x.u==u);if(!it)return;const lv=it.lv|0,pc=3+lv*3,mc=60+lv*60;if(S.parts<pc||S.money<mc){unote(Tr('system.20'));return}S.parts-=pc;S.money-=mc;it.lv=lv+1;rUI();unote(Tr('system.21',D[it.id].n,it.lv))}
const CATS=[['arm',Tr('system.22'),['arm','amod']],['leg',Tr('system.23'),['leg','lmod']],['head',Tr('system.24'),['head']],['core',Tr('system.25'),['core']],['back',Tr('system.26'),['back']],['cos',Tr('system.27'),[]]];
function rShop(){if(!CATS.some(c=>c[0]==stab))stab='arm';const hdr=Tr('base.69',S.money,S.rep);
let h=Tr('system.28',hdr,CATS.map(c=>'<button data-tabs="'+c[0]+'"'+(stab==c[0]?' style="background:#1b4d74"':'')+'>'+c[1]+'</button>').join(''));
if(stab=='cos')h+=COS.map((c,i)=>'<div class="row"><span><b>'+c.n+'</b></span>'+(S.owned.includes(i)?(S.skin==i?Tr('base.78'):Tr('base.79',i)):'<button data-skin="'+i+'">\u25c8'+c.c+'</button>')+'</div>').join('');
else{const ts=CATS.find(c=>c[0]==stab)[2];h+=SHOP.filter(p=>ts.includes(D[p[0]].t)).map(p=>{const d=D[p[0]];return Tr('base.76',icon(p[0]),d.n,TN[d.t],d.c,DT[p[0]].s,DT[p[0]].b.join(' \u00b7 '),S.rep>=p[2]?'<button data-buy="'+p[0]+'">\u25c8'+p[1]+'</button>':Tr('base.77',p[2]))}).join('')}
$('ui').innerHTML=Tr('system.17',h)}
function explode(x,y,r,d,s){burst(x,y,26,'#fb4',140);shake=4;for(const e of en.slice())if(Math.hypot(e.x-x,e.y-16-y)<r+10)hitE(e,d,s);if(boss&&Math.hypot(boss.x-x,boss.y-y)<r+22)hitB(d,s)}
function useAbility(s){let used=0;
if(s.acc&&(pl.accT||0)<=0&&(pl.accCd||0)<=0){pl.accT=2;used=1;say(Tr('system.29'),1.2);burst(pl.x,pl.y-14,20,'#6af',120)}
if(s.pulse&&(pl.pulCd||0)<=0){pl.pulCd=6;used=1;shake=6;burst(pl.x,pl.y-14,30,'#8cf',160);for(const e of en.slice())if(Math.hypot(e.x-pl.x,e.y-16-(pl.y-17))<90){hitE(e,12*s.mult,s);e.kx=(e.x>pl.x?1:-1)*260}if(boss&&Math.hypot(boss.x-pl.x,boss.y-pl.y)<110)hitB(12*s.mult,s);for(const b of eb)if(Math.hypot(b.x-pl.x,b.y-pl.y)<90)b.l=0}
if(s.inj&&(pl.injCd||0)<=0){pl.injCd=20;pl.hp=Math.min(pl.mh,pl.hp+pl.mh*.3);used=1;burst(pl.x,pl.y-14,16,'#6f6',90);say(Tr('system.30'),1.5)}
if(!used&&!(s.acc||s.pulse||s.inj))say(Tr('system.31'),2)}
function droneUpd(s){const n=s.dr|0;if(!pl.drs)pl.drs=[];while(pl.drs.length<n)pl.drs.push({x:pl.x,y:pl.y-40,cd:0,fc:0});pl.drs.length=n;
const vis=en.filter(e=>e.x-cam>8&&e.x-cam<W-8);
pl.drs.forEach((d,i)=>{if(d.cd>0){d.cd-=dt;d.x=pl.x;d.y=pl.y-40;return}let tg=null,bd=1e9;for(const e of vis){const dd=Math.abs(e.x-pl.x);if(dd<bd){bd=dd;tg=e}}
const hx=pl.x+(i?-26:26),hy=pl.y-46+Math.sin(T*3+i)*4;
if(!S.dm){if(tg){const dx=tg.x-d.x,dy=tg.y-16-d.y,l=Math.hypot(dx,dy)||1;d.x+=dx/l*170*dt;d.y+=dy/l*170*dt;if(l<14){explode(d.x,d.y,36,28*s.mult,s);d.cd=4}}else{d.x+=(hx-d.x)*dt*5;d.y+=(hy-d.y)*dt*5}}
else{d.x+=(hx-d.x)*dt*5;d.y+=(hy-d.y)*dt*5;d.fc-=dt;if(tg&&d.fc<=0){d.fc=.7;const dx=tg.x-d.x,dy=tg.y-16-d.y,l=Math.hypot(dx,dy)||1;pb.push({x:d.x,y:d.y,vx:dx/l*280,vy:dy/l*280,d:3*s.mult,l:1,dr:1})}}})}
function nearestEnemy(){let b=null,bd=1e9;for(const e of en){if(e.x-cam<-10||e.x-cam>W+10)continue;const d=Math.abs(e.x-pl.x)+Math.abs(e.y-pl.y)*.5;if(d<bd){bd=d;b=e}}return b}
function abortMission(){$('menu').hidden=true;skipP=1;if(S.stash&&S.stash.length){S.cinv.push(...S.stash);S.stash=[]}S.m10=0;S.order=0;ML=null;back(Tr('system.32'),[Tr('system.33')])}
function autoAtk(){const q=nearestEnemy();atkReq=q?{x:q.x-pl.x,y:(q.y-16)-(pl.y-17)}:{x:pl.face,y:0}}$('tbq').onpointerdown=()=>{P.KeyQ=1};$('tbr').onpointerdown=()=>{P.KeyR=1};
const kn=id=>(S.known[id]||0)>=15;
function det(u){const f=find(u);if(!f)return;const d=D[f[1].id],t=DT[f[1].id];$('det').innerHTML=Tr('system.34',RC[d.r],icon(f[1].id),d.n,{arm:Tr('base.1'),leg:Tr('base.2'),amod:Tr('base.3'),lmod:Tr('base.4'),head:Tr('base.5'),core:Tr('base.6'),back:Tr('base.7')}[d.t],d.c,d.nat?'':Tr('system.35',Math.round(f[1].dur===undefined?100:f[1].dur),(f[1].lv|0)?Tr('system.36',f[1].lv):''),t.s,t.b.length?t.b.join(' · '):Tr('system.37'),t.x?'<br><span style="color:#f96">⚠ '+(kn(f[1].id)?Tr('system.38',t.x):Tr('system.39'))+'</span>':'')}
inv.onmouseover=e=>{const i=e.target.closest('.it'),t=$('tt');if(i){const f=find(+i.dataset.u);if(f){const d=D[f[1].id];t.innerHTML='<b>'+d.n+'</b><br>'+DT[f[1].id].s;t.style.display='block';det(+i.dataset.u);return}}t.style.display='none'};
inv.onmousemove=e=>{const t=$('tt');t.style.left=Math.min(e.clientX+14,innerWidth-220)+'px';t.style.top=(e.clientY+14)+'px'};

/* auto-pause */
const idle=()=>{for(const k in K)K[k]=0;if(st=='play')pause()};
addEventListener('blur',idle);document.addEventListener('visibilitychange',()=>{if(document.hidden)idle()});
let last=0;function loop(t){dt=Math.min(.033,(t-last)/1000||.016);last=t;pollPad();if(mode=='touch'){setK('KeyA',TM.x<-.3,'tL');setK('KeyD',TM.x>.3,'tR');setK('Space',TM.y<-.65,'tJ')}const th=mode!='touch'||st=='menu'||st=='inv'||st=='story'||st=='talk'||st=='ui';if($('touch').hidden!=th)$('touch').hidden=th;if(skipP){for(const k in P)P[k]=0;skipP=0}upd();draw();warpFx();for(const k in P)P[k]=0;requestAnimationFrame(loop)}
loadZone(0,120);st='menu';
$('menu').onclick=e=>{const kb=e.target.dataset.kb;if(kb){if(kb=='reset'){BIND=Object.assign({},DEFB);BIND2=Object.assign({},DEFB2);buildRev();saveBind()}else capK=kb;rKB();return}const m=e.target.dataset.m;if(m=='play'){if(started)play();else{$('modes').hidden=false;$('set').hidden=true}}else if(m=='abort'){abortMission()}else if(m=='load'){if(loadSave()){started=1;$('menu').hidden=true;skipP=1}}else if(m=='mode'){setMode(e.target.dataset.v);saveOpt();$('modes').hidden=true;play()}else if(m=='set'){$('set').hidden=!$('set').hidden;rKB()}else if(m=='exit'){try{close()}catch(x){}$('menu').innerHTML=Tr('system.40')}else if(m=='back')location.reload()};
const saveOpt=()=>{try{localStorage.setItem('implant_opts',JSON.stringify({shake:O.shake,vig:O.vig,dz:O.dz,cw:O.cw,zoom:O.zoom,zv:2,diff:O.diff,mode}))}catch(e){}};
try{const s=JSON.parse(localStorage.getItem('implant_opts')||'null');if(s){if('shake'in s)O.shake=s.shake?1:0;if('vig'in s)O.vig=s.vig?1:0;if(s.dz>=.05&&s.dz<=.5)O.dz=s.dz;if(s.zv==2&&s.zoom>=1&&s.zoom<=1.7){O.zoom=s.zoom;if(s.cw>=0&&s.cw<=140)O.cw=s.cw}$('o6').value=O.zoom*100;if(s.diff>=0&&s.diff<=2){O.diff=s.diff|0;$('o7').value=O.diff}$('o1').checked=!!O.shake;$('o2').checked=!!O.vig;$('o3').value=O.dz*100;$('o5').value=O.cw;if(['kb','pad','touch'].includes(s.mode)){mode=s.mode;$('o4').value=s.mode}}}catch(e){}
{const l=$('o8');for(const c in LANG_LIST)l.add(new Option(LANG_LIST[c],c));l.value=LANG;l.onchange=e=>{if(typeof zone!='undefined'&&zone>=4&&!confirm(Tr('system.lang')))return(l.value=LANG);setLang(e.target.value)}}
$('o1').onchange=e=>{O.shake=e.target.checked?1:0;saveOpt()};$('o2').onchange=e=>{O.vig=e.target.checked?1:0;saveOpt()};$('o3').oninput=e=>{O.dz=e.target.value/100;saveOpt()};$('o4').onchange=e=>{setMode(e.target.value);saveOpt()};$('o5').oninput=e=>{O.cw=+e.target.value;saveOpt()};$('o6').oninput=e=>{O.zoom=e.target.value/100;saveOpt()};$('o7').onchange=e=>{const o=O.diff;O.diff=+e.target.value;try{rescaleEn(o,O.diff)}catch(x){}saveOpt()};try{if(localStorage.getItem('implant_save_v1'))$('bl').hidden=false}catch(e){}
requestAnimationFrame(loop);

/* export / import save as a file */
(()=>{const m=t=>{$('sm').textContent=t;setTimeout(()=>{$('sm').textContent=''},4000)};
$('sx').onclick=()=>{let j=SAVE;try{j=j||localStorage.getItem('implant_save_v1')}catch(e){}if(!j){m(Tr('system.41'));return}
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([j],{type:'application/json'}));a.download='implant-save.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);m(Tr('system.42'))};
$('si').onclick=()=>$('sf').click();
$('sf').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;f.text().then(t=>{let o;try{o=JSON.parse(t)}catch(x){m(Tr('system.43'));return}if(!okSave(o)){m(Tr('system.44'));return}
try{const p=localStorage.getItem('implant_save_v1');if(p)localStorage.setItem('implant_save_bak',p);localStorage.setItem('implant_save_v1',t)}catch(x){}SAVE=t;$('bl').hidden=false;m(Tr('system.45'))})}})();
