/* admin.js — developer panel. Toggle on/off: press the build number 5 times in a row in "Settings".    Open/close: ` (Backquote) or F2 key, or the ⚙ button at bottom left. */
(()=>{
let on=0,built=0,setOn;try{on=localStorage.getItem('implant_admin')=='1'}catch(e){}
function build(){
const ADM={god:0,dmg:0,open:0};
const st0=document.createElement('style');
st0.textContent='#adm{position:fixed;right:0;top:0;bottom:0;width:310px;overflow:auto;background:rgba(6,10,16,.96);color:#cde;font:12px monospace;padding:8px;z-index:99999;border-left:2px solid #4cf}#adm h4{margin:10px 0 4px;color:#fc5}#adm button,#adm select{margin:2px;background:#14304a;color:#cde;border:1px solid #2a5a82;padding:3px 6px;font:12px monospace;cursor:pointer}#adm button:hover{background:#1b4d74}#adm select{max-width:290px}#adm button.on{background:#2a7a3a}#adm input,#adm textarea{background:#0a1824;color:#cde;border:1px solid #2a5a82;font:12px monospace}#admst{color:#7e9;white-space:pre-wrap;margin:4px 0}#admb{position:fixed;left:6px;bottom:6px;z-index:99998;opacity:.5;background:#14304a;color:#cde;border:1px solid #2a5a82;padding:4px 8px;cursor:pointer}';
document.head.appendChild(st0);
const names=Object.keys(D).filter(k=>!D[k].nat).sort((a,b)=>D[a].r-D[b].r||D[a].n.localeCompare(D[b].n));
const opt=names.map(k=>`<option value="${k}">${'★'.repeat(D[k].r)} ${D[k].n}${D[k].sup?Tr('admin.1'):''}</option>`).join('');
const mopt=MD.map((m,i)=>`<option value="${i}">${i+1}. ${m[0]}</option>`).join('');
const B=(a,t,v)=>`<button data-a="${a}"${v!==undefined?` data-v="${v}"`:''}>${t}</button>`;
const P=document.createElement('div');P.id='adm';P.hidden=true;
P.innerHTML=Tr('admin.2',B('money','+◈1000',1000),B('money','+◈10000',10000),B('money','◈ = 0',-1),B('rep',Tr('admin.3'),10),B('rep',Tr('admin.4'),50),B('repmax',Tr('admin.5')),B('parts',Tr('admin.6'),20),B('brain',Tr('admin.7'),-1),B('brain',Tr('admin.8'),1),B('link',Tr('admin.9')),B('heal',Tr('admin.10')),B('god',Tr('admin.11')),B('dmg',Tr('admin.12')),B('kill',Tr('admin.13')),mopt,B('start',Tr('admin.14')),B('reqm',Tr('admin.15')),B('finish',Tr('admin.16')),B('base',Tr('admin.17')),B('ord',Tr('admin.18'),0),B('ord',Tr('admin.19'),1),B('ord',Tr('admin.20'),2),B('rnd',Tr('admin.21')),B('rerm',Tr('admin.22')),B('unlock',Tr('admin.23')),B('reset',Tr('admin.24')),opt,B('give',Tr('admin.25')),B('all',Tr('admin.26')),B('clear',Tr('admin.27')),B('setv',Tr('admin.28')),B('save',Tr('admin.29')),B('load',Tr('admin.30')),B('wipe',Tr('admin.31')),B('copy',Tr('admin.32')),B('imp',Tr('admin.33')));
document.body.appendChild(P);
const btn=document.createElement('button');btn.id='admb';btn.textContent='⚙';document.body.appendChild(btn);
const $a=id=>document.getElementById(id);
const toggle=()=>{P.hidden=!P.hidden;ADM.open=!P.hidden;stat()};
btn.onclick=toggle;
function stat(){const e=$a('admst');if(!e||P.hidden)return;e.textContent=Tr('admin.34',S.money,S.rep,S.parts,pl.hp|0,pl.mh|0,S.brain,zone,ML?Tr('admin.35',MI>=0?MI+1:Tr('admin.36')):'',en.length,Object.keys(S.done).length,S.store.length,ADM.god?Tr('admin.37'):Tr('admin.38'),ADM.dmg?Tr('admin.37'):Tr('admin.38'));
  P.querySelectorAll('[data-a=god]').forEach(b=>b.classList.toggle('on',!!ADM.god));P.querySelectorAll('[data-a=dmg]').forEach(b=>b.classList.toggle('on',!!ADM.dmg))}
const note=t=>{try{say(t,2.5)}catch(e){}};
const A={
 money:v=>{S.money=v<0?0:S.money+v},rep:v=>{S.rep+=v},repmax:()=>{S.rep=Math.max(S.rep,REQ[14])},parts:v=>{S.parts+=v},
 brain:v=>{S.brain=clamp(S.brain+v,0,2)},link:()=>{S.up.link++},
 heal:()=>{pl.hp=pl.mh;pl.bleed=0},god:()=>{ADM.god^=1},dmg:()=>{ADM.dmg^=1;gm=ADM.dmg?20:1},
 kill:()=>{en.slice().forEach(killE)},
 start:()=>{toggle();goMission('m'+$a('admm').value)},reqm:()=>{S.rep=Math.max(S.rep,REQ[+$a('admm').value])},
 ord:v=>{toggle();goMission('o'+v)},
 rerm:()=>{S.rm=[];const d=S.done[2];S.done[2]=1;ensureRand(1);if(!d)delete S.done[2]},
 rnd:()=>{const d=S.done[2];S.done[2]=1;ensureRand(0);if(!d)delete S.done[2];if(S.rm[0]){toggle();startPick('r0')}},
 finish:()=>{if(zone==2&&boss){toggle();winEnd()}else if(ML&&(zone==4||zone==5||zone==6)){toggle();endLevel()}else note(Tr('admin.39'))},
 base:()=>{toggle();ML=null;MI=-1;pl.hp=pl.mh;pl.bleed=0;loadZone(3,440);fade=1},
 unlock:()=>{for(let i=1;i<=15;i++)S.done[i]=1;S.rep=Math.max(S.rep,REQ[14])},reset:()=>{S.done={};S.rep=0},
 give:()=>{S.store.push(mk($a('admi').value))},all:()=>{names.forEach(k=>S.store.push(mk(k)))},clear:()=>{S.store=[]},
 save:()=>{saveGame();note(Tr('admin.40'))},load:()=>{toggle();if(!loadSave())note(Tr('admin.41'))},
 wipe:()=>{try{localStorage.removeItem('implant_save_v1')}catch(e){}SAVE=null;note(Tr('admin.42'))},
 setv:()=>{[['admv1','money'],['admv2','rep'],['admv3','parts']].forEach(([i,k])=>{const v=$a(i).value;if(v!=='')S[k]=+v});note(Tr('admin.43'))},
 imp:()=>{try{const o=JSON.parse($a('admj').value);for(const k of Object.keys(S))delete S[k];Object.assign(S,o);note(Tr('admin.44'))}catch(e){note(Tr('admin.45'))}},
 copy:()=>{try{navigator.clipboard.writeText(JSON.stringify(S));note(Tr('admin.46'))}catch(e){note(Tr('admin.47'))}}
};
P.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const f=A[b.dataset.a];if(f){try{f(b.dataset.v===undefined?undefined:+b.dataset.v)}catch(err){note(Tr('admin.48',err.message))}}stat()});
for(const ev of['keydown','keyup','mousedown','mouseup','pointerdown','pointerup','contextmenu'])P.addEventListener(ev,e=>{e.stopPropagation();if(ev=='keydown'&&(e.code=='Escape'||e.code=='Backquote'||e.code=='F2')){e.preventDefault();toggle()}});
addEventListener('keydown',e=>{if(on&&(e.code=='Backquote'||e.code=='F2')){e.preventDefault();toggle()}},true);
const u0=upd,h0=hurt;
upd=function(){if(ADM.open)return;if(ADM.god){pl.bleed=0;pl.hp=Math.max(pl.hp,1)}return u0.apply(this,arguments)};
hurt=function(){if(ADM.god)return;return h0.apply(this,arguments)};
setInterval(stat,250);
setOn=v=>{btn.style.display=v?'':'none';if(!v){if(!P.hidden)toggle();ADM.god=0;ADM.dmg=0;gm=1}};
}
const lab=document.getElementById('build');
function paint(){if(lab)lab.textContent=Tr('admin.49',on?Tr('admin.50'):'')}
function enable(v){on=v;try{v?localStorage.setItem('implant_admin','1'):localStorage.removeItem('implant_admin')}catch(e){}if(v&&!built){built=1;build()}if(setOn)setOn(v);paint()}
if(on)enable(1);else paint();
let n=0,lt=0;
if(lab)lab.addEventListener('click',()=>{const t=performance.now();n=t-lt<1500?n+1:1;lt=t;if(n>=5){n=0;enable(!on);lab.textContent=on?Tr('admin.51'):Tr('admin.52');setTimeout(paint,2500)}else if(n>=3)lab.textContent=Tr('admin.53',5-n)});
})();
