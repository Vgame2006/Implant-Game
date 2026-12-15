/* admin.js — панель разработчика. Включить/выключить: 5 нажатий подряд на номер сборки в «Настройках».
   Открыть/закрыть: клавиша ` (Backquote) или F2, либо кнопка ⚙ слева внизу. */
(()=>{
let on=0,built=0,setOn;try{on=localStorage.getItem('implant_admin')=='1'}catch(e){}
function build(){
const ADM={god:0,dmg:0,open:0};
const st0=document.createElement('style');
st0.textContent='#adm{position:fixed;right:0;top:0;bottom:0;width:310px;overflow:auto;background:rgba(6,10,16,.96);color:#cde;font:12px monospace;padding:8px;z-index:99999;border-left:2px solid #4cf}#adm h4{margin:10px 0 4px;color:#fc5}#adm button,#adm select{margin:2px;background:#14304a;color:#cde;border:1px solid #2a5a82;padding:3px 6px;font:12px monospace;cursor:pointer}#adm button:hover{background:#1b4d74}#adm select{max-width:290px}#adm button.on{background:#2a7a3a}#adm input,#adm textarea{background:#0a1824;color:#cde;border:1px solid #2a5a82;font:12px monospace}#admst{color:#7e9;white-space:pre-wrap;margin:4px 0}#admb{position:fixed;left:6px;bottom:6px;z-index:99998;opacity:.5;background:#14304a;color:#cde;border:1px solid #2a5a82;padding:4px 8px;cursor:pointer}';
document.head.appendChild(st0);
const names=Object.keys(D).filter(k=>!D[k].nat).sort((a,b)=>D[a].r-D[b].r||D[a].n.localeCompare(D[b].n));
const opt=names.map(k=>`<option value="${k}">${'★'.repeat(D[k].r)} ${D[k].n}${D[k].sup?' (супер)':''}</option>`).join('');
const mopt=MD.map((m,i)=>`<option value="${i}">${i+1}. ${m[0]}</option>`).join('');
const B=(a,t,v)=>`<button data-a="${a}"${v!==undefined?` data-v="${v}"`:''}>${t}</button>`;
const P=document.createElement('div');P.id='adm';P.hidden=true;
P.innerHTML=`<b style="color:#4cf">АДМИН-ПАНЕЛЬ</b> <small>(\` / F2 / Esc — закрыть)</small><div id="admst"></div>
<h4>Ресурсы</h4>${B('money','+◈1000',1000)}${B('money','+◈10000',10000)}${B('money','◈ = 0',-1)}${B('rep','+10 реп',10)}${B('rep','+50 реп',50)}${B('repmax','реп = макс')}${B('parts','+20 деталей',20)}${B('brain','мозг −1',-1)}${B('brain','мозг +1',1)}${B('link','Связь +1')}
<h4>Герой</h4>${B('heal','Полное здоровье')}${B('god','Бессмертие')}${B('dmg','Урон ×20')}${B('kill','Убить всех врагов')}
<h4>Миссии</h4><select id="admm">${mopt}</select><br>${B('start','Старт сюжетной')}${B('reqm','Репутация под неё')}${B('finish','Завершить текущее')}${B('base','На базу')}
<br>${B('ord','Свалка',0)}${B('ord','Заказ 2',1)}${B('ord','Заказ 3',2)}${B('rnd','Случайное задание')}${B('rerm','Новые случайные')}
<br>${B('unlock','Пройдены все')}${B('reset','Сбросить миссии')}
<h4>Импланты</h4><select id="admi">${opt}</select><br>${B('give','В рюкзак')}${B('all','Все импланты')}${B('clear','Очистить рюкзак')}
<h4>Свои значения</h4>◈ <input id="admv1" type="number" style="width:64px"> реп <input id="admv2" type="number" style="width:48px"> дет <input id="admv3" type="number" style="width:48px"> ${B('setv','Задать')}
<h4>Сохранение</h4>${B('save','Сохранить')}${B('load','Загрузить')}${B('wipe','Стереть сохранение')}${B('copy','Копировать JSON')}<br><textarea id="admj" rows="3" style="width:100%" placeholder="Вставь JSON сохранения"></textarea>${B('imp','Импорт JSON')}`;
document.body.appendChild(P);
const btn=document.createElement('button');btn.id='admb';btn.textContent='⚙';document.body.appendChild(btn);
const $a=id=>document.getElementById(id);
const toggle=()=>{P.hidden=!P.hidden;ADM.open=!P.hidden;stat()};
btn.onclick=toggle;
function stat(){const e=$a('admst');if(!e||P.hidden)return;e.textContent=`◈${S.money}  реп ${S.rep}  деталей ${S.parts}\nHP ${pl.hp|0}/${pl.mh|0}  Связь: мозг ${S.brain}\nзона ${zone}${ML?'  миссия '+(MI>=0?MI+1:'заказ'):''}  врагов ${en.length}\nпройдено ${Object.keys(S.done).length}/15  рюкзак ${S.store.length}\nбессмертие ${ADM.god?'ВКЛ':'выкл'}  урон ×20 ${ADM.dmg?'ВКЛ':'выкл'}`;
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
 finish:()=>{if(zone==2&&boss){toggle();winEnd()}else if(ML&&(zone==4||zone==5||zone==6)){toggle();endLevel()}else note('Сейчас нет активного задания')},
 base:()=>{toggle();ML=null;MI=-1;pl.hp=pl.mh;pl.bleed=0;loadZone(3,440);fade=1},
 unlock:()=>{for(let i=1;i<=15;i++)S.done[i]=1;S.rep=Math.max(S.rep,REQ[14])},reset:()=>{S.done={};S.rep=0},
 give:()=>{S.store.push(mk($a('admi').value))},all:()=>{names.forEach(k=>S.store.push(mk(k)))},clear:()=>{S.store=[]},
 save:()=>{saveGame();note('Сохранено')},load:()=>{toggle();if(!loadSave())note('Сохранения нет')},
 wipe:()=>{try{localStorage.removeItem('implant_save_v1')}catch(e){}SAVE=null;note('Сохранение стёрто')},
 setv:()=>{[['admv1','money'],['admv2','rep'],['admv3','parts']].forEach(([i,k])=>{const v=$a(i).value;if(v!=='')S[k]=+v});note('Значения заданы')},
 imp:()=>{try{const o=JSON.parse($a('admj').value);for(const k of Object.keys(S))delete S[k];Object.assign(S,o);note('Импортировано')}catch(e){note('Неверный JSON')}},
 copy:()=>{try{navigator.clipboard.writeText(JSON.stringify(S));note('JSON скопирован')}catch(e){note('Не удалось скопировать')}}
};
P.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const f=A[b.dataset.a];if(f){try{f(b.dataset.v===undefined?undefined:+b.dataset.v)}catch(err){note('Ошибка: '+err.message)}}stat()});
for(const ev of['keydown','keyup','mousedown','mouseup','pointerdown','pointerup','contextmenu'])P.addEventListener(ev,e=>{e.stopPropagation();if(ev=='keydown'&&(e.code=='Escape'||e.code=='Backquote'||e.code=='F2')){e.preventDefault();toggle()}});
addEventListener('keydown',e=>{if(on&&(e.code=='Backquote'||e.code=='F2')){e.preventDefault();toggle()}},true);
const u0=upd,h0=hurt;
upd=function(){if(ADM.open)return;if(ADM.god){pl.bleed=0;pl.hp=Math.max(pl.hp,1)}return u0.apply(this,arguments)};
hurt=function(){if(ADM.god)return;return h0.apply(this,arguments)};
setInterval(stat,250);
setOn=v=>{btn.style.display=v?'':'none';if(!v){if(!P.hidden)toggle();ADM.god=0;ADM.dmg=0;gm=1}};
}
const lab=document.getElementById('build');
function paint(){if(lab)lab.textContent='Сборка 2.6.0 · 2026.12.15'+(on?' · режим разработчика':'')}
function enable(v){on=v;try{v?localStorage.setItem('implant_admin','1'):localStorage.removeItem('implant_admin')}catch(e){}if(v&&!built){built=1;build()}if(setOn)setOn(v);paint()}
if(on)enable(1);else paint();
let n=0,lt=0;
if(lab)lab.addEventListener('click',()=>{const t=performance.now();n=t-lt<1500?n+1:1;lt=t;if(n>=5){n=0;enable(!on);lab.textContent=on?'Режим разработчика включён (` / F2 / ⚙)':'Режим разработчика выключен';setTimeout(paint,2500)}else if(n>=3)lab.textContent='Ещё '+(5-n)+' нажатия…'});
})();
