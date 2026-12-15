/* ngplus — 2.6.0: «Новая игра+» (цикл), статистика прохождения.
   Цикл сохраняет Эхо, открытые концовки и косметику, поэтому «правда» известна с первой минуты. */
(()=>{
const S0=JSON.stringify(S);               // чистое начальное состояние
const $g=id=>document.getElementById(id);
const fmt=s=>{s|=0;const h=s/3600|0,m=(s%3600)/60|0,c=s%60;return h?h+' ч '+String(m).padStart(2,'0')+' мин':m+' мин '+String(c).padStart(2,'0')+' с'};
const stat=()=>{S.stat=S.stat||{t:0,k:0,d:0};return S.stat};

/* ---------- статистика ---------- */
const u0=upd;upd=function(){if(st=='play'&&started&&dt>0&&dt<.2)stat().t+=dt;return u0.apply(this,arguments)};
const k0=killE;killE=function(e){const r=k0.apply(this,arguments);if(e&&!e._cnt){e._cnt=1;stat().k++}return r};
const r0=respawn;respawn=function(){stat().d++;return r0.apply(this,arguments)};
const statLine=()=>{const x=stat(),n=(S.ends||[]).length,c=(S.ngp|0)+1;return 'Время: '+fmt(x.t)+' · Побеждено врагов: '+x.k+' · Смертей: '+x.d+' · Эхо: '+(S.echo||[]).length+'/4'+(n?' · Концовки: '+n+'/4':'')+(S.ngp?' · Цикл '+c:'')};

/* ---------- сохранение, лежащее в браузере (без загрузки в игру) ---------- */
function peek(){try{const j=localStorage.getItem('implant_save_v1')||localStorage.getItem('implant_save_bak');const o=j&&JSON.parse(j);return o&&o.S&&Array.isArray(o.S.store)?o.S:null}catch(e){return null}}

/* ---------- меню ---------- */
const menu=$g('menu'),info=document.createElement('div');info.id='pst';info.style.cssText='font-size:11px;color:#789;margin-top:6px;max-width:430px;line-height:1.6';menu.appendChild(info);
const nb=document.createElement('button');nb.id='bn';nb.dataset.m='ngp';nb.hidden=true;menu.insertBefore(nb,$g('bp').nextSibling);
function refresh(){
  if(menu.hidden)return;
  const o=started?S:peek(),ends=o&&o.ends?o.ends.length:0;
  info.textContent=started?statLine():(ends?'Концовки открыты: '+ends+'/4'+(o.ngp?' · пройдено циклов: '+o.ngp:''):'');
  const old=$g('endc');if(old)old.hidden=true;           // старый счётчик из epilogue.js заменён
  const p=peek();
  nb.hidden=!!started||!(p&&p.ends&&p.ends.length);
  if(!nb.hidden){nb.textContent='Новая игра+';nb.title='Цикл '+((p.ngp|0)+2)+': Эхо и концовки сохраняются'};
}
setInterval(refresh,500);
const pa=pause;pause=function(){const r=pa.apply(this,arguments);nb.hidden=true;refresh();return r};

/* ---------- запуск цикла ---------- */
let pend=0;
nb.addEventListener('click',()=>{
  const p=peek();if(!p||!p.ends||!p.ends.length)return;
  const n=(p.ngp|0)+1,s=JSON.parse(S0);
  s.echo=(p.echo||[]).slice();s.ends=p.ends.slice();s.ngp=n;
  s.owned=(p.owned||[0]).slice();s.skin=p.skin|0;
  s.money+=Math.min(n,4)*150;                 // стартовый капитал цикла
  s.up.hp=Math.min(n,3);                      // «память тела»: +10 HP за цикл (до 3)
  s.stat={t:0,k:0,d:0};
  for(const k of Object.keys(S))delete S[k];Object.assign(S,s);
  pend=n;$g('modes').hidden=false;$g('set').hidden=true;
  $g('modes').scrollIntoView({block:'nearest',behavior:'smooth'});
});
// выбор схемы управления для обычной новой игры тоже должен быть виден целиком
$g('bp').addEventListener('click',()=>setTimeout(()=>{const m=$g('modes');if(!m.hidden)m.scrollIntoView({block:'nearest',behavior:'smooth'})},30));

const ss=startStory;startStory=function(){
  if(pend){
    const n=pend;pend=0;
    PRO.splice(2,0,{s:'Ты',t:'…Нет. Я помню. Присяга, Друг, Приказ, Лестница — Эхо не стёрлось. Я знаю, чем это кончится. Теперь я иду туда с открытыми глазами.'});
    ss.apply(this,arguments);
    const e0=SCend;SCend=function(){e0.apply(this,arguments);say('Цикл '+(n+1)+': +◈'+Math.min(n,4)*150+', +'+10*Math.min(n,3)+' к здоровью. Правда известна с самого начала.',7)};
    return;
  }
  return ss.apply(this,arguments);
};

/* ---------- строка статистики на странице эпилогов ---------- */
const es=endScene;endScene=function(){es.apply(this,arguments);if(typeof EPG!='undefined'&&EPG==1){g.textAlign='center';g.fillStyle='#678';g.font='7px monospace';g.fillText(statLine(),W/2,H-6);g.textAlign='left'}};
})();
