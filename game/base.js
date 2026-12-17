/* base — base, shop, NPCs, mission texts */
const TN={arm:Tr('base.1'),leg:Tr('base.2'),amod:Tr('base.3'),lmod:Tr('base.4'),head:Tr('base.5'),core:Tr('base.6'),back:Tr('base.7')};
const COS=[{n:Tr('base.8'),t:'#4a5a3a',a:'#46563a',c:0},{n:Tr('base.9'),t:'#23262e',a:'#1c1f26',c:80},{n:Tr('base.10'),t:'#a02830',a:'#82202a',c:120},{n:Tr('base.11'),t:'#8a7a50',a:'#76683f',c:100},{n:Tr('base.12'),t:'#2a5fa0',a:'#234f88',c:150}];
const SHOP=[['fist',150,0],['spring',100,0],['hack',150,0],['servo',200,5],['plate',250,5],['glitch',250,5],['shock',200,10],['magn',200,10],['drone',300,10],['vamp',300,15],['synapse',350,15],['saw',500,20],['aura',450,25],['jet',500,25],['reactor',600,30],['pistol',180,0],['blaster',300,8],['shield',350,12],['blade',350,10],['gren',400,15],['twinL',180,12],['twinR',180,12],['shotgun',250,8],['pulse',300,14],['inject',300,12],['dronepack',450,20],['accel',500,25]];
const STORY=[[Tr('base.13'),Tr('base.14'),0],[Tr('base.15'),Tr('base.16'),15],[Tr('base.17'),Tr('base.18'),30],[Tr('base.19'),Tr('base.20'),45]];
const NPC=[{n:Tr('base.21'),x:440,o:{t:'#c0272d',p:'#2748a0',s:'#d9a87c',h:'#a31f25',e:'#d4dbe3'},g:Tr('base.22'),T:[[Tr('base.23'),Tr('base.24')],[Tr('base.25'),Tr('base.26')],[Tr('base.27'),Tr('base.28')]]},
{n:Tr('base.29'),x:355,o:{t:'#c9742b',p:'#33384a',s:'#c58f6a',h:'#4a2f1d',e:'#f0c040',pr:1},g:Tr('base.30'),T:[[Tr('base.31'),Tr('base.32')],[Tr('base.33'),Tr('base.34')],[Tr('base.35'),Tr('base.36')]]},
{n:Tr('base.37'),x:680,o:{t:'#e8eef2',p:'#2b3a55',s:'#d9b896',h:'#1a1a22',e:'#35e0ff'},g:Tr('base.38'),T:[[Tr('base.39'),Tr('base.40')],[Tr('base.41'),Tr('base.42')],[Tr('base.43'),Tr('base.44')]]},
{n:Tr('base.45'),x:930,o:{t:'#15171c',p:'#111318',s:'#b99a82',h:'#15171c',e:'#262a33'},g:'…',T:[[Tr('base.46'),Tr('base.47')],[Tr('base.48'),Tr('base.49')],[Tr('base.50'),Tr('base.51')]]}];
const OBJ=()=>[['chest',190,Tr('base.52')],['table',290,Tr('base.53')],['tab',520,Tr('base.54')],['lap',608,Tr('base.55')],['man',745,Tr('base.56')]].concat(NPC.map((n,i)=>['n'+i,n.x,n.n]));
function nearObj(){let b=null,bd=28;for(const o of OBJ()){const d=Math.abs(pl.x-o[1]);if(d<bd){bd=d;b=o}}return b}
const dn=()=>Object.keys(S.done).length;
function baseAct(){const o=nearObj();if(!o)return false;const k=o[0];
if(k=='chest'){if(!S.gift){S.gift=1;S.store.push(mk('servo'));S.money+=50;say(Tr('base.57'),3.5)}else say(Tr('base.58'),2.5)}
else if(k=='tab')openUI('tab');else if(k=='lap')openUI('shop');else if(k=='table')openUI('up');
else if(k=='man'){S.skin=S.owned[(S.owned.indexOf(S.skin)+1)%S.owned.length];say(Tr('base.59',COS[S.skin].n),2)}
else talkTo(+k.slice(1));return true}
function talkTo(i){const n=NPC[i],tr=S.trust[nk(n.n)]|0;
if(!S.done[1]&&i){SC=[{s:n.n,t:Tr('base.60')},{do:'end'}];SCend=()=>{st='play';$('dlg').hidden=true}}
else{SC=[{s:n.n,t:n.g},{c:n.T.slice(0,1+tr).map(q=>[q[0],n.n,q[1]]).concat([[Tr('base.61'),n.n,Tr('base.62')]])},{do:'end'}];SCend=()=>{st='play';$('dlg').hidden=true;if(S.tk[n.n]!==dn()){S.tk[n.n]=dn();S.trust[nk(n.n)]=Math.min(2,tr+1)}}}
PI=0;st='talk';nextP()}
function finishMission(){if(!S.done[1]){S.money+=400;S.rep+=15;S.done[1]=1}pl.hp=pl.mh;loadZone(3,440);fade=1;say(Tr('base.63'),4);
SC=[{s:Tr('base.21'),t:Tr('base.64')},{s:Tr('base.29'),t:Tr('base.65')},{s:Tr('base.37'),t:Tr('base.66')},{s:Tr('base.45'),t:Tr('base.67')},{s:Tr('base.21'),t:Tr('base.68')},{do:'end'}];
SCend=()=>{st='play';$('dlg').hidden=true;for(const n of NPC)S.trust[nk(n.n)]=Math.max(S.trust[nk(n.n)]|0,1)};PI=0;st='talk';nextP()}
let uk='',stab='imp';
function openUI(k){st='ui';uk=k;rUI();$('ui').hidden=false}
function closeUI(){$('ui').hidden=true;$('cur').style.display='none';if(st=='ui')st='play';if(zone==3)saveGame()}
const unote=t=>{const e=$('uin');if(e)e.textContent=t};
function rUI(){if(uk=='tab'){rTab();return}if(uk=='chest'){rChest();return}if(uk=='up'){rUp();return}if(uk=='shop'){rShop();return}let h='';const hdr=Tr('base.69',S.money,S.rep);
if(uk=='tab'){h=Tr('base.70',hdr,NPC.map(n=>n.n+' '+(S.trust[nk(n.n)]|0)+'/2').join(' · '),STORY.map((m,i)=>'<div class="row"><span><b>'+(i+1)+'. '+m[0]+'</b><br><small style="color:#789">'+m[1]+'</small></span>'+(i==0?(S.done[1]?Tr('base.71'):Tr('base.72')):(S.rep>=m[2]?Tr('base.73'):Tr('base.74',m[2])))+'</div>').join(''))}
else if(uk=='shop'){h=Tr('base.75',hdr,stab=='imp'?SHOP.map(p=>{const d=D[p[0]];return Tr('base.76',icon(p[0]),d.n,TN[d.t],d.c,DT[p[0]].s,DT[p[0]].b.join(' · '),S.rep>=p[2]?'<button data-buy="'+p[0]+'">◈'+p[1]+'</button>':Tr('base.77',p[2]))}).join(''):COS.map((c,i)=>'<div class="row"><span><b>'+c.n+'</b></span>'+(S.owned.includes(i)?(S.skin==i?Tr('base.78'):Tr('base.79',i)):'<button data-skin="'+i+'">◈'+c.c+'</button>')+'</div>').join(''))}
else{h=Tr('base.80',hdr,S.up.hp,S.up.hp<3?'<button data-up="hp">◈'+150*(S.up.hp+1)+'</button>':Tr('base.81'),S.up.link,S.up.link<2?'<button data-up="link">◈'+300*(S.up.link+1)+'</button>':Tr('base.81'))}
$('ui').innerHTML=Tr('base.82',h)}
function goMission(k){closeUI();fade=1;if(k=='m1'){S.order=0;loadZone(0,120);say(Tr('base.83'),5)}else{S.order=1;loadZone(1,40);say(Tr('base.84'),4)}}
function buy(id){const p=SHOP.find(x=>x[0]==id);if(S.money<p[1]){unote(Tr('base.85'));return}S.money-=p[1];S.store.push(mk(id));rUI();unote(Tr('base.86',D[id].n))}
function skinAct(i){if(S.owned.includes(i)){S.skin=i}else if(S.money>=COS[i].c){S.money-=COS[i].c;S.owned.push(i);S.skin=i}else{unote(Tr('base.85'));return}rUI()}
function upAct(k){const c=k=='hp'?150*(S.up.hp+1):300*(S.up.link+1);if(S.money<c){unote(Tr('base.85'));return}S.money-=c;S.up[k]++;if(k=='hp'){pl.mh=(S.spirit?130:100)+10*S.up.hp;pl.hp=pl.mh}rUI()}
$('ui').onclick=e=>{const d=e.target.dataset;if(d.close)closeUI();else if(d.go)goMission(d.go);else if(d.buy)buy(d.buy);else if(d.skin!==undefined)skinAct(+d.skin);else if(d.up)upAct(d.up);else if(d.rep)repAct(+d.rep);else if(d.upg)upgAct(+d.upg);else if(d.utab){utab=d.utab;rUI()}else if(d.tabs){stab=d.tabs;rUI()}};
function npcFig(x,y,o){g.save();g.translate(x-cam,y);g.scale(1.5,1.5);const bob=Math.sin(T*2+x)*.6;g.fillStyle=o.p;g.fillRect(-4,-9,3,9);g.fillRect(1,-9,3,9);if(o.pr){g.fillStyle='#9aa4b0';g.fillRect(1,-9,3,9);g.fillStyle='#6b7480';g.fillRect(1,-5,3,1)}g.fillStyle='#0c0c10';g.fillRect(-5,-1,5,2);g.fillRect(1,-1,5,2);g.fillStyle=o.t;g.fillRect(-5,-19+bob,10,11);g.fillRect(-7,-18+bob,3,9);g.fillRect(4,-18+bob,3,9);g.fillStyle=o.s;g.fillRect(-7,-9+bob,3,2);g.fillRect(4,-9+bob,3,2);g.fillRect(-3,-26+bob,6,7);g.fillStyle=o.h;g.fillRect(-4,-28+bob,8,3);g.fillStyle=o.e;g.fillRect(-3,-24+bob,6,2);g.restore()}
function baseDraw(){for(let x=0;x<1100;x+=40){R(x,56,38,150,'#0c131c');R(x,56,38,2,'#15212e')}
for(let x=0;x<1100;x+=260){R(x,40,16,176,'#101a26');R(x+16,40,2,176,'#1a2a3a');const fl=Math.sin(T*8+x)>-.6?1:.3;R(x+56,50,22,3,'rgba(255,214,130,'+.85*fl+')');g.fillStyle='rgba(255,200,110,'+.06*fl+')';g.beginPath();g.moveTo(x+56-cam,53);g.lineTo(x+78-cam,53);g.lineTo(x+130-cam,214);g.lineTo(x+4-cam,214);g.fill()}
R(0,206,1100,2,'#26323f');R(0,214,1100,2,'#26323f');
g.font='bold 14px monospace';g.fillStyle='rgba(255,74,74,.9)';g.fillText(Tr('base.87'),480-cam,46);g.font='7px monospace';g.fillStyle='rgba(192,39,45,.75)';g.fillText(Tr('base.88'),130-cam,110);g.fillText(Tr('base.89'),800-cam,130);
R(180,214,22,16,'#6b4a2a');R(180,214,22,4,'#8a6238');R(189,220,4,4,'#d4af37');
R(264,216,52,14,'#4a3b2a');R(264,214,52,3,'#6b563c');R(270,208,12,6,'#5a6470');R(300,205,10,9,'#8a929c');R(272,150,40,30,'#16202b');R(276,156,3,18,'#9aa4b0');R(284,156,3,14,'#9aa4b0');R(292,156,3,20,'#c9742b');R(300,160,8,8,'#9aa4b0');
R(504,212,32,18,'#26303c');R(507,186,26,20,'#082a38');for(let i=0;i<4;i++)R(510,190+i*4,12+((i*5+Math.floor(T*2))%10),2,'#35e0ff');
R(582,218,52,12,'#3a2f24');R(594,212,28,6,'#2c3440');R(596,196,24,16,'#0c1c2c');R(598,199,10+Math.floor(T*3)%8,2,'#6cf');R(598,204,14,2,'#35e0ff');
R(640,120,60,40,'#14222f');for(let i=0;i<4;i++){R(640,126+i*9,60,1,'#1e3548');R(648+i*14,120,1,40,'#1e3548')}R(668,138,4,4,'#ff4a4a');
for(let i=0;i<2;i++){const x=730+i*30,c=COS[S.owned[i%S.owned.length]];R(x-1,210,2,20,'#555');R(x-8,228,16,2,'#444');R(x-5,190,10,18,c.t);R(x-8,191,3,12,c.a);R(x+5,191,3,12,c.a);R(x-3,182,6,8,'#aab0b8')}
R(830,214,16,16,'#3a2a22');for(let i=0;i<4;i++)R(832+i*3,206-((T*14+i*5)%8),3,6,i%2?'#ffb040':'#ff7a20');g.fillStyle='rgba(255,140,40,.07)';g.beginPath();g.arc(838-cam,214,40,0,7);g.fill();
for(const n of NPC)npcFig(n.x,230,n.o);
const o=nearObj();if(o){g.fillStyle='#fff';g.font='8px monospace';g.textAlign='center';g.fillText('E · '+o[2],o[1]-cam,170);g.textAlign='left'}}
const REQ=[0,0,20,30,40,50,64,74,84,94,108,118,128,138,152];
const MD=[[Tr('base.13'),Tr('base.90'),'#0a111b'],[Tr('base.91'),Tr('base.92'),'#14100c'],[Tr('base.15'),Tr('base.16'),'#0c1418'],[Tr('base.17'),Tr('base.18'),'#0a0f1c'],[Tr('base.19'),Tr('base.20'),'#160d0d'],[Tr('base.93'),Tr('base.94'),'#0b1216'],[Tr('base.95'),Tr('base.96'),'#0c121a'],[Tr('base.97'),Tr('base.98'),'#0e0b18'],[Tr('base.99'),Tr('base.100'),'#12100a'],[Tr('base.101'),Tr('base.102'),'#0a0c14'],[Tr('base.103'),Tr('base.104'),'#0b1410'],[Tr('base.105'),Tr('base.106'),'#14100e'],[Tr('base.107'),Tr('base.108'),'#0b0f16'],[Tr('base.109'),Tr('base.110'),'#100816'],[Tr('base.111'),Tr('base.112'),'#070a12']];
const ORD=[[Tr('base.113'),Tr('base.114')],[Tr('base.115'),Tr('base.116')],[Tr('base.117'),Tr('base.118')]];
const ln=a=>a.map(x=>{const p=x.split('|');return{s:p[0],t:p[1]}}).concat([{do:'end'}]);
const MS=[{i:[Tr('base.119'),Tr('base.120')],m:[Tr('base.121')],o:[Tr('base.122'),Tr('base.123')]},
{i:[Tr('base.124')],m:[Tr('base.125')],o:[Tr('base.126'),Tr('base.127')]},
{i:[Tr('base.128')],m:[Tr('base.129')],o:[Tr('base.130')]},
{i:[Tr('base.131')],m:[Tr('base.132')],o:[Tr('base.133'),Tr('base.134')]},
{i:[Tr('base.135')],m:[Tr('base.136')],o:[Tr('base.137')]},
{i:[Tr('base.138')],m:[Tr('base.139')],o:[Tr('base.140')]},
{i:[Tr('base.141')],m:[Tr('base.142')],o:[Tr('base.143'),Tr('base.144')]},
{i:[Tr('base.145')],m:[Tr('base.146')],o:[Tr('base.147'),Tr('base.148')]},
{i:[Tr('base.149')],m:[Tr('base.150')],o:[Tr('base.151'),Tr('base.152')]},
{i:[Tr('base.153')],m:[Tr('base.154')],o:[Tr('base.155'),Tr('base.156')]},
{i:[Tr('base.157')],m:[Tr('base.158')],o:[Tr('base.159')]},
{i:[Tr('base.160')],m:[Tr('base.161')],o:[Tr('base.162')]},
{i:[Tr('base.163')],m:[Tr('base.164')],o:[Tr('base.165')]},
{i:[Tr('base.166'),Tr('base.167')],m:[],o:[Tr('base.168'),Tr('base.169'),Tr('base.170')]},
{i:[Tr('base.171'),Tr('base.172')],m:[Tr('base.173')],o:[]}];
const FIN=[{s:Tr('base.174'),t:Tr('base.175')},{c:[[Tr('base.176'),Tr('base.177'),Tr('base.178')],[Tr('base.179'),Tr('base.177'),Tr('base.180')]]},{s:Tr('base.177'),t:Tr('base.181')},{do:'push'},{s:Tr('base.182'),t:Tr('base.183')},{s:Tr('base.177'),t:Tr('base.184')},{c:[[Tr('base.185'),Tr('base.182'),Tr('base.186'),'kill'],[Tr('base.187'),Tr('base.182'),Tr('base.188'),'spare']]},
{s:Tr('base.21'),ifE:'kill',t:Tr('base.189')},{s:Tr('base.29'),ifE:'kill',t:Tr('base.190')},{s:Tr('base.37'),ifE:'kill',t:Tr('base.191')},{s:Tr('base.45'),ifE:'kill',t:Tr('base.192')},
{s:Tr('base.21'),ifE:'spare',t:Tr('base.193')},{s:Tr('base.29'),ifE:'spare',t:Tr('base.194')},{s:Tr('base.37'),ifE:'spare',t:Tr('base.195')},{s:Tr('base.45'),ifE:'spare',t:Tr('base.196')},{do:'end'}];
