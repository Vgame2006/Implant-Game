/* данные: клавиши, импланты (D, DT), зоны */
const $=i=>document.getElementById(i),C=$('c'),g=C.getContext('2d'),W=480,H=270;
const K={},P={};
const DEFK={left:'KeyA',right:'KeyD',jump:'Space',attack:'KeyJ',dash:'KeyK',shoot:'KeyL',interact:'KeyE',inv:'Tab',pause:'Escape',ability:'KeyQ',swap:'KeyR'};
let BIND={left:'KeyA',right:'KeyD',jump:'Space',attack:'KeyJ',dash:'ShiftLeft',shoot:'KeyL',interact:'KeyE',inv:'Tab',pause:'Escape',ability:'KeyQ',swap:'KeyR'},REV={},capK=null,BIND2={attack:'Mouse0',shoot:'Mouse2'},REVM={};const DEFB=Object.assign({},BIND),DEFB2=Object.assign({},BIND2);
try{const b=JSON.parse(localStorage.getItem('implant_bind')||'null');if(b){if(b.k){Object.assign(BIND,b.k);BIND2=Object.assign({},BIND2,b.m||{})}else Object.assign(BIND,b)}}catch(e){}
function buildRev(){REV={};for(const a in DEFK)REV[DEFK[a]]='_';for(const a in DEFK)REV[BIND[a]]=DEFK[a];if(BIND.dash=='ShiftLeft')REV.ShiftRight=DEFK.dash;REVM={};for(const a in BIND2)if(BIND2[a])REVM[BIND2[a]]=DEFK[a]}
function saveBind(){try{localStorage.setItem('implant_bind',JSON.stringify({k:BIND,m:BIND2}))}catch(e){}}
buildRev();
onkeydown=e=>{if(capK){e.preventDefault();BIND[capK]=e.code;capK=null;buildRev();saveBind();rKB();return}if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code))e.preventDefault();const c=REV[e.code]||e.code;if(!K[c])P[c]=1;K[c]=1};
onkeyup=e=>{const c=REV[e.code]||e.code;K[c]=0};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const RC=['#789','#4cf','#c6f','#fa3'];
const D={
gren:{n:'Гранатомёт-рука',t:'arm',c:3,r:2,g:'',fx:{dmg:1,gren:30},d:'Гранаты'},blade:{n:'Энерго-клинок',t:'arm',c:3,r:2,g:'',fx:{dmg:9,reach:1,atk:.2},d:'Клинок'},twinL:{n:'Левая перчатка-близнец',t:'arm',c:1,r:2,g:'',fx:{twin:1},d:'Парный'},twinR:{n:'Правая перчатка-близнец',t:'arm',c:1,r:2,g:'',fx:{twin:1},d:'Парный'},shotgun:{n:'Дробовик-модуль',t:'amod',c:2,r:2,g:'',fx:{shot:1},d:'Дробь'},dronepack:{n:'Дрон-ранец',t:'back',c:3,r:2,g:'',fx:{dr:2},d:'Дроны'},accel:{n:'Ускоритель тела',t:'back',c:3,r:3,g:'',fx:{acc:1},d:'Ускорение'},pulse:{n:'Ударная волна',t:'core',c:2,r:2,g:'',fx:{pulse:1},d:'Волна'},inject:{n:'Инжектор здоровья',t:'core',c:2,r:2,g:'',fx:{inj:1},d:'Лечение'},
blaster:{n:'Рука-бластер',t:'arm',c:2,r:2,g:'',fx:{dmg:2,gun:9},d:'Стреляет'},pistol:{n:'Встроенный пистолет',t:'amod',c:2,r:1,g:'',fx:{gun:5},d:'Стреляет'},shield:{n:'Щит-проектор',t:'core',c:2,r:2,g:'',fx:{shield:40},d:'Щит'},plasma:{n:'Плазма-пушка',t:'arm',c:4,r:3,sup:1,g:'',fx:{dmg:4,gun:22,pierce:1},d:'Супер'},grav:{n:'Гравиботинки',t:'leg',c:3,r:3,sup:1,g:'',fx:{dj:1,jump:1.3,spd:1.25},d:'Супер'},aegis:{n:'Эгида-ядро',t:'core',c:4,r:3,sup:1,g:'',fx:{shield:120,armor:.25},d:'Супер'},
synapse:{n:'Синапс-разгон',t:'head',c:1,r:2,g:'',fx:{link:3,atk:.25},d:'+3 Связи, +25% скорость атаки'},natarm:{n:'Своя рука',t:'arm',c:0,r:0,g:'💪',nat:1,fx:{dmg:2},d:'Родная рука'},natleg:{n:'Своя нога',t:'leg',c:0,r:0,g:'🦵',nat:1,fx:{},d:'Родная нога'},
pa:{n:'Протез-рука',t:'arm',c:0,r:0,g:'✋',fx:{dmg:2},d:'Базовый протез. +2 урона'},
pl:{n:'Протез-нога',t:'leg',c:0,r:0,g:'🦵',fx:{},d:'Базовая нога'},
fist:{n:'Гидро-кулак',t:'arm',c:2,r:1,g:'👊',fx:{dmg:6},d:'+6 урона'},
saw:{n:'Пила-рука',t:'arm',c:3,r:3,g:'⚙',fx:{dmg:11,atk:.5},d:'+11 урона и быстрые удары'},
hack:{n:'Хак-кисть',t:'amod',c:2,r:2,g:'📟',fx:{dmg:1,hack:1},d:'Взламывает терминалы'},
magn:{n:'Магнит-коготь',t:'amod',c:2,r:2,g:'🧲',fx:{dmg:3,magn:1},d:'Притягивает импланты'},
shock:{n:'Шокер',t:'amod',c:2,r:2,g:'⚡',fx:{dmg:3,shock:1},d:'Удар бьёт цепью по соседям'},
spring:{n:'Пружины',t:'lmod',c:1,r:1,g:'🌀',fx:{jump:1.25},d:'Прыжок выше'},
jet:{n:'Реактивные ноги',t:'leg',c:3,r:3,g:'🚀',fx:{dj:1,jump:1.1},d:'Двойной прыжок'},
servo:{n:'Сервоприводы',t:'lmod',c:2,r:2,g:'🏃',fx:{spd:1.3},d:'+30% скорости'},
reactor:{n:'Реактор',t:'core',c:3,r:3,g:'☢',fx:{mult:1.6},d:'Весь урон ×1.6'},
plate:{n:'Броне-плиты',t:'core',c:2,r:2,g:'🛡',fx:{armor:.35},d:'−35% входящего урона'},
vamp:{n:'Вампир-насос',t:'core',c:2,r:2,g:'🩸',fx:{vamp:1},d:'Лечит от ударов'},
aura:{n:'Терм-аура',t:'core',c:3,r:3,g:'🔥',fx:{aura:1},d:'Жжёт врагов рядом'},
glitch:{n:'Глитч-ядро',t:'head',c:1,r:2,g:'❓',fx:{glitch:1},d:'Случайные баффы и дебаффы'},
drone:{n:'Нейромост',t:'head',c:0,r:1,g:'🧠',fx:{link:5},d:'+5 к Связи (макс. контроль)'}};
const DT={gren:{s:'Пусковая установка вместо кисти. ПКМ/L — выстрел.',b:['Граната: 30 урона по площади','Летит дугой вперёд и вниз','Перезарядка 1.5 сек'],x:''},blade:{s:'Лезвие из сверкающей энергии вместо кисти.',b:['+9 к урону','Дальность удара больше','+20% скорость атаки'],x:''},twinL:{s:'Одна половина парного импланта. Сама по себе бесполезна.',b:['Вместе с правой перчаткой: серия из 3–4 ударов за раз'],x:''},twinR:{s:'Вторая половина парного импланта. Сама по себе бесполезна.',b:['Вместе с левой перчаткой: серия из 3–4 ударов за раз'],x:''},shotgun:{s:'Короткий залп дроби.',b:['5 дробин по 4 урона','Перезарядка 1 сек'],x:''},dronepack:{s:'Ранец с двумя дронами. R — сменить тип.',b:['Камикадзе: летит на врага и взрывается (28 урона, заново через 4 сек)','Турель-дрон: стреляет слабее турели','Воюют только с врагами, видимыми на экране'],x:''},accel:{s:'Ускоритель на спине. Q — активация.',b:['2 сек: враги стоят, ты двигаешься и бьёшь очень быстро','Восстановление 5 сек после конца'],x:''},pulse:{s:'Импульс вокруг тела. Q — активация.',b:['12 урона и отброс врагов в радиусе 90','Сбивает вражеские снаряды','Перезарядка 6 сек'],x:''},inject:{s:'Инжектор в груди. Q — активация.',b:['+30% здоровья','Перезарядка 20 сек'],x:''},blaster:{s:'Встроенный бластер вместо кисти. ЛКМ — удар, ПКМ/L — выстрел.',b:['Выстрел: 9 урона','+2 к урону в ближнем бою'],x:''},pistol:{s:'Маленький пистолет в предплечье.',b:['Выстрел: 5 урона'],x:''},shield:{s:'Энергощит на груди, восстанавливается без урона.',b:['Щит 40 ед.','Восстановление через 4 сек без урона'],x:''},plasma:{s:'Супер-имплант: плазменная рука.',b:['Выстрел: 22 урона, пробивает врагов','+4 к урону'],x:''},grav:{s:'Супер-имплант: гравитационные ноги.',b:['Двойной прыжок','Прыжок +30%','Скорость +25%'],x:''},aegis:{s:'Супер-имплант: ядро-щит.',b:['Щит 120 ед.','Броня 25%'],x:''},synapse:{s:'Разгоняет нервную систему.',b:['+3 к Связи','+25% скорость атаки'],x:''},natarm:{s:'Твоя родная рука.',b:['+2 к урону'],x:''},natleg:{s:'Твоя родная нога.',b:['Без ноги скорость ×0.65 и прыжок ×0.8'],x:''},pa:{s:'Базовый протез.',b:['+2 к урону'],x:''},pl:{s:'Базовая нога.',b:[],x:''},
fist:{s:'Гидравлический кулак: бьёт как кувалда.',b:['+6 к урону'],x:''},
saw:{s:'Вращающаяся пила вместо кисти.',b:['+11 к урону','+50% скорость атаки'],x:''},
hack:{s:'Кисть с интерфейсом для терминалов.',b:['+1 к урону','Позволяет взламывать терминалы'],x:''},
magn:{s:'Электромагнит в когтях.',b:['+3 к урону','Притягивает импланты с 90 пикс.'],x:''},
shock:{s:'Разрядник в костяшках.',b:['+3 к урону','Цепная молния: 60% урона соседним врагам'],x:''},
spring:{s:'Пружинные сервоприводы.',b:['Прыжок +25%'],x:''},
jet:{s:'Двигатели в голенях.',b:['Двойной прыжок','Прыжок +10%'],x:''},
servo:{s:'Быстрые сервоприводы.',b:['Скорость +30%'],x:''},
reactor:{s:'Нестабильный мини-реактор.',b:['Весь урон ×1.6'],x:''},
plate:{s:'Наваренные листы брони.',b:['−35% входящего урона'],x:''},
vamp:{s:'Насос, качающий чужую кровь.',b:['Лечит 12% от нанесённого урона'],x:''},
aura:{s:'Раскалённый контур вокруг тела.',b:['Жжёт врагов рядом: 10 урона/сек'],x:''},
glitch:{s:'Ядро с битой прошивкой.',b:['Каждые 6 сек меняет урон'],x:'урон случайно ×0.4, ×1 или ×2.2'},
drone:{s:'Усилитель нейросвязи.',b:['+5 к Связи (макс. контроль)'],x:''}};
const POOL=Object.keys(D).filter(k=>D[k].r>0&&!D[k].sup);
let S={store:[],eq:{},lost:{},brain:0,money:160,rep:0,trust:{},tk:{},up:{hp:0,link:0},skin:0,owned:[0],done:{},order:0,gift:0,rm:[],cinv:[],parts:3,known:{},sort:'type',spirit:0,uid:1,door:0,chest:0};
const mk=id=>({u:S.uid++,id,dur:100,lv:0});

S.eq={arm2:mk('natarm'),leg1:mk('natleg'),leg2:mk('natleg')};S.cinv=[mk('servo')];
const SK={h1:'head',h2:'head',c1:'core',c2:'core',b1:'back',arm1:'arm',arm1m:'amod',arm2:'arm',arm2m:'amod',leg1:'leg',leg1m:'lmod',leg2:'leg',leg2m:'lmod'},SL=Object.keys(SK);
const SLB={h1:['🧠','МОЗГ I','удали часть мозга'],h2:['🧠','МОЗГ II','удали часть мозга'],c1:['🫀','ТОРС',''],c2:['🫀','ТОРС',''],b1:['','СПИНА',''],arm1:['✖','ЛЕВАЯ РУКА',''],arm1m:['🔧','МОДУЛЬ РУКИ','нет руки'],arm2:['✖','ПРАВАЯ РУКА',''],arm2m:['🔧','МОДУЛЬ РУКИ','нет руки'],leg1:['✖','ЛЕВАЯ НОГА',''],leg1m:['🔧','МОДУЛЬ НОГИ','нет ноги'],leg2:['✖','ПРАВАЯ НОГА',''],leg2m:['🔧','МОДУЛЬ НОГИ','нет ноги']};
const unl=k=>k=='h1'?S.brain>=1:k=='h2'?S.brain>=2:k.length==5?!!S.eq[k.slice(0,4)]:true;
function stats(){const s={dmg:1,mult:1,jump:1,spd:1,atk:0,armor:0,link:6+(S.spirit?2:0)-3*S.brain+S.up.link,dj:0,hack:0,magn:0,shock:0,vamp:0,aura:0,glitch:0,gun:0,shield:0,pierce:0,gren:0,reach:0,twin:0,dr:0,acc:0,shot:0,pulse:0,inj:0,cost:0};
for(const k in S.eq){const it=S.eq[k],d=D[it.id];s.cost+=d.c;if((it.dur===undefined?100:it.dur)<=0)continue;const q=1+.2*(it.lv|0);for(const f in d.fx){const v=d.fx[f];if(['mult','jump','spd'].includes(f))s[f]*=1+(v-1)*q;else s[f]+=(d.nat?v:v*q)}}
for(const k of['leg1','leg2'])if(!S.eq[k]){s.spd*=.65;s.jump*=.8}
s.link+=s.link<0?0:0;s.over=Math.max(0,s.cost-s.link);return s}
// ---- world
