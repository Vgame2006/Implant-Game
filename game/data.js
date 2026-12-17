/* data: keys, implants (D, DT), zones */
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
gren:{n:Tr('data.1'),t:'arm',c:3,r:2,g:'',fx:{dmg:1,gren:30},d:Tr('data.2')},blade:{n:Tr('data.3'),t:'arm',c:3,r:2,g:'',fx:{dmg:9,reach:1,atk:.2},d:Tr('data.4')},twinL:{n:Tr('data.5'),t:'arm',c:1,r:2,g:'',fx:{twin:1},d:Tr('data.6')},twinR:{n:Tr('data.7'),t:'arm',c:1,r:2,g:'',fx:{twin:1},d:Tr('data.6')},shotgun:{n:Tr('data.8'),t:'amod',c:2,r:2,g:'',fx:{shot:1},d:Tr('data.9')},dronepack:{n:Tr('data.10'),t:'back',c:3,r:2,g:'',fx:{dr:2},d:Tr('data.11')},accel:{n:Tr('data.12'),t:'back',c:3,r:3,g:'',fx:{acc:1},d:Tr('data.13')},pulse:{n:Tr('data.14'),t:'core',c:2,r:2,g:'',fx:{pulse:1},d:Tr('data.15')},inject:{n:Tr('data.16'),t:'core',c:2,r:2,g:'',fx:{inj:1},d:Tr('data.17')},
blaster:{n:Tr('data.18'),t:'arm',c:2,r:2,g:'',fx:{dmg:2,gun:9},d:Tr('data.19')},pistol:{n:Tr('data.20'),t:'amod',c:2,r:1,g:'',fx:{gun:5},d:Tr('data.19')},shield:{n:Tr('data.21'),t:'core',c:2,r:2,g:'',fx:{shield:40},d:Tr('data.22')},plasma:{n:Tr('data.23'),t:'arm',c:4,r:3,sup:1,g:'',fx:{dmg:4,gun:22,pierce:1},d:Tr('data.24')},grav:{n:Tr('data.25'),t:'leg',c:3,r:3,sup:1,g:'',fx:{dj:1,jump:1.3,spd:1.25},d:Tr('data.24')},aegis:{n:Tr('data.26'),t:'core',c:4,r:3,sup:1,g:'',fx:{shield:120,armor:.25},d:Tr('data.24')},
synapse:{n:Tr('data.27'),t:'head',c:1,r:2,g:'',fx:{link:3,atk:.25},d:Tr('data.28')},natarm:{n:Tr('data.29'),t:'arm',c:0,r:0,g:'💪',nat:1,fx:{dmg:2},d:Tr('data.30')},natleg:{n:Tr('data.31'),t:'leg',c:0,r:0,g:'🦵',nat:1,fx:{},d:Tr('data.32')},
pa:{n:Tr('data.33'),t:'arm',c:0,r:0,g:'✋',fx:{dmg:2},d:Tr('data.34')},
pl:{n:Tr('data.35'),t:'leg',c:0,r:0,g:'🦵',fx:{},d:Tr('data.36')},
fist:{n:Tr('data.37'),t:'arm',c:2,r:1,g:'👊',fx:{dmg:6},d:Tr('data.38')},
saw:{n:Tr('data.39'),t:'arm',c:3,r:3,g:'⚙',fx:{dmg:11,atk:.5},d:Tr('data.40')},
hack:{n:Tr('data.41'),t:'amod',c:2,r:2,g:'📟',fx:{dmg:1,hack:1},d:Tr('data.42')},
magn:{n:Tr('data.43'),t:'amod',c:2,r:2,g:'🧲',fx:{dmg:3,magn:1},d:Tr('data.44')},
shock:{n:Tr('data.45'),t:'amod',c:2,r:2,g:'⚡',fx:{dmg:3,shock:1},d:Tr('data.46')},
spring:{n:Tr('data.47'),t:'lmod',c:1,r:1,g:'🌀',fx:{jump:1.25},d:Tr('data.48')},
jet:{n:Tr('data.49'),t:'leg',c:3,r:3,g:'🚀',fx:{dj:1,jump:1.1},d:Tr('data.50')},
servo:{n:Tr('data.51'),t:'lmod',c:2,r:2,g:'🏃',fx:{spd:1.3},d:Tr('data.52')},
reactor:{n:Tr('data.53'),t:'core',c:3,r:3,g:'☢',fx:{mult:1.6},d:Tr('data.54')},
plate:{n:Tr('data.55'),t:'core',c:2,r:2,g:'🛡',fx:{armor:.35},d:Tr('data.56')},
vamp:{n:Tr('data.57'),t:'core',c:2,r:2,g:'🩸',fx:{vamp:1},d:Tr('data.58')},
aura:{n:Tr('data.59'),t:'core',c:3,r:3,g:'🔥',fx:{aura:1},d:Tr('data.60')},
glitch:{n:Tr('data.61'),t:'head',c:1,r:2,g:'❓',fx:{glitch:1},d:Tr('data.62')},
drone:{n:Tr('data.63'),t:'head',c:0,r:1,g:'🧠',fx:{link:5},d:Tr('data.64')}};
const DT={gren:{s:Tr('data.65'),b:[Tr('data.66'),Tr('data.67'),Tr('data.68')],x:''},blade:{s:Tr('data.69'),b:[Tr('data.70'),Tr('data.71'),Tr('data.72')],x:''},twinL:{s:Tr('data.73'),b:[Tr('data.74')],x:''},twinR:{s:Tr('data.75'),b:[Tr('data.76')],x:''},shotgun:{s:Tr('data.77'),b:[Tr('data.78'),Tr('data.79')],x:''},dronepack:{s:Tr('data.80'),b:[Tr('data.81'),Tr('data.82'),Tr('data.83')],x:''},accel:{s:Tr('data.84'),b:[Tr('data.85'),Tr('data.86')],x:''},pulse:{s:Tr('data.87'),b:[Tr('data.88'),Tr('data.89'),Tr('data.90')],x:''},inject:{s:Tr('data.91'),b:[Tr('data.92'),Tr('data.93')],x:''},blaster:{s:Tr('data.94'),b:[Tr('data.95'),Tr('data.96')],x:''},pistol:{s:Tr('data.97'),b:[Tr('data.98')],x:''},shield:{s:Tr('data.99'),b:[Tr('data.100'),Tr('data.101')],x:''},plasma:{s:Tr('data.102'),b:[Tr('data.103'),Tr('data.104')],x:''},grav:{s:Tr('data.105'),b:[Tr('data.50'),Tr('data.106'),Tr('data.107')],x:''},aegis:{s:Tr('data.108'),b:[Tr('data.109'),Tr('data.110')],x:''},synapse:{s:Tr('data.111'),b:[Tr('data.112'),Tr('data.113')],x:''},natarm:{s:Tr('data.114'),b:[Tr('data.115')],x:''},natleg:{s:Tr('data.116'),b:[Tr('data.117')],x:''},pa:{s:Tr('data.118'),b:[Tr('data.115')],x:''},pl:{s:Tr('data.119'),b:[],x:''},
fist:{s:Tr('data.120'),b:[Tr('data.121')],x:''},
saw:{s:Tr('data.122'),b:[Tr('data.123'),Tr('data.124')],x:''},
hack:{s:Tr('data.125'),b:[Tr('data.126'),Tr('data.127')],x:''},
magn:{s:Tr('data.128'),b:[Tr('data.129'),Tr('data.130')],x:''},
shock:{s:Tr('data.131'),b:[Tr('data.129'),Tr('data.132')],x:''},
spring:{s:Tr('data.133'),b:[Tr('data.134')],x:''},
jet:{s:Tr('data.135'),b:[Tr('data.50'),Tr('data.136')],x:''},
servo:{s:Tr('data.137'),b:[Tr('data.138')],x:''},
reactor:{s:Tr('data.139'),b:[Tr('data.54')],x:''},
plate:{s:Tr('data.140'),b:[Tr('data.56')],x:''},
vamp:{s:Tr('data.141'),b:[Tr('data.142')],x:''},
aura:{s:Tr('data.143'),b:[Tr('data.144')],x:''},
glitch:{s:Tr('data.145'),b:[Tr('data.146')],x:Tr('data.147')},
drone:{s:Tr('data.148'),b:[Tr('data.64')],x:''}};
const POOL=Object.keys(D).filter(k=>D[k].r>0&&!D[k].sup);
let S={store:[],eq:{},lost:{},brain:0,money:160,rep:0,trust:{},tk:{},up:{hp:0,link:0},skin:0,owned:[0],done:{},order:0,gift:0,rm:[],cinv:[],parts:3,known:{},sort:'type',spirit:0,uid:1,door:0,chest:0};
const mk=id=>({u:S.uid++,id,dur:100,lv:0});

S.eq={arm2:mk('natarm'),leg1:mk('natleg'),leg2:mk('natleg')};S.cinv=[mk('servo')];
const SK={h1:'head',h2:'head',c1:'core',c2:'core',b1:'back',arm1:'arm',arm1m:'amod',arm2:'arm',arm2m:'amod',leg1:'leg',leg1m:'lmod',leg2:'leg',leg2m:'lmod'},SL=Object.keys(SK);
const SLB={h1:['🧠',Tr('data.149'),Tr('data.150')],h2:['🧠',Tr('data.151'),Tr('data.150')],c1:['🫀',Tr('data.152'),''],c2:['🫀',Tr('data.152'),''],b1:['',Tr('data.153'),''],arm1:['✖',Tr('data.154'),''],arm1m:['🔧',Tr('data.155'),Tr('data.156')],arm2:['✖',Tr('data.157'),''],arm2m:['🔧',Tr('data.155'),Tr('data.156')],leg1:['✖',Tr('data.158'),''],leg1m:['🔧',Tr('data.159'),Tr('data.160')],leg2:['✖',Tr('data.161'),''],leg2m:['🔧',Tr('data.159'),Tr('data.160')]};
const unl=k=>k=='h1'?S.brain>=1:k=='h2'?S.brain>=2:k.length==5?!!S.eq[k.slice(0,4)]:true;
function stats(){const s={dmg:1,mult:1,jump:1,spd:1,atk:0,armor:0,link:6+(S.spirit?2:0)-3*S.brain+S.up.link,dj:0,hack:0,magn:0,shock:0,vamp:0,aura:0,glitch:0,gun:0,shield:0,pierce:0,gren:0,reach:0,twin:0,dr:0,acc:0,shot:0,pulse:0,inj:0,cost:0};
for(const k in S.eq){const it=S.eq[k],d=D[it.id];s.cost+=d.c;if((it.dur===undefined?100:it.dur)<=0)continue;const q=1+.2*(it.lv|0);for(const f in d.fx){const v=d.fx[f];if(['mult','jump','spd'].includes(f))s[f]*=1+(v-1)*q;else s[f]+=(d.nat?v:v*q)}}
for(const k of['leg1','leg2'])if(!S.eq[k]){s.spd*=.65;s.jump*=.8}
s.link+=s.link<0?0:0;s.over=Math.max(0,s.cost-s.link);return s}
// ---- world
