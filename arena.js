/* arena.js — мини-боссы со своими аренами. Дверь «АРЕНА» появляется на последнем участке заданий.
   Боссы по темам: Бульдозер (склад/хранилище/цех), Хирург (клиника/рынок/лаборатория/клуб),
   Страж (банк/сейф/штаб/башня), Охотник (крыши/порт/депо). */
const MBK={dozer:['warehouse','storage','factory'],surgeon:['hospital','market','lab','ball'],sentinel:['bank','vault','hq','tower'],hunter:['roof','port','train']};
const MBD={dozer:{n:'БУЛЬДОЗЕР',hp:300,c:'#a8742a',acc:'#ffb43a',pl:[]},surgeon:{n:'ХИРУРГ-АВТОМАТ',hp:240,c:'#d8e4e8',acc:'#7fffb0',pl:[[185,160,110]]},
 sentinel:{n:'СТРАЖ ХРАНИЛИЩА',hp:280,c:'#4a5a7a',acc:'#6a9bff',pl:[[30,160,90],[360,160,90]]},hunter:{n:'ОХОТНИК',hp:250,c:'#5a4a8a',acc:'#ff6a6a',pl:[[60,168,90],[330,168,90],[195,122,90]]}};
const mbKind=th=>{for(const k in MBK)if(MBK[k].includes(th))return k;return 'dozer'};
let AO=[],AR={k:'dozer',done:0},mbT=0;
const Rr=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
/* ---- дверь арены на последнем участке ---- */
const bs1=buildSeg;buildSeg=function(){bs1.apply(this,arguments);try{addArenaDoor()}catch(e){}};
function addArenaDoor(){const last=ML.seg==ML.segs-1;if(!last||ML.i<2)return;if(ML.kind=='rnd'&&(Math.min(ML.i,14)<3||rn()<.5))return;
 const ok=x=>!ML.doors.some(d=>Math.abs(d.x-x)<44)&&!ML.ch.some(c=>Math.abs(c[0]-x)<40)&&!ML.terms.some(q=>Math.abs(q[0]-x)<60)&&!ML.ens.some(q=>q[1]=='g'&&Math.abs(q[0]-x)<50)&&!(ML.hz||[]).some(h=>Math.abs(h.x-x)<70);
 for(let t=0;t<60;t++){const x=(ML.W*(.3+.35*rn()))|0;if(ok(x)){ML.doors.push({x,open:1,used:0,kind:'arena'});return}}}
const dm1=drawML;drawML=function(){dm1.apply(this,arguments);try{for(const d of ML.doors){if(d.kind!='arena')continue;const x=d.x-cam,c=d.used?'#444':'#ff4a3a';Rr(x-16,158,32,5,c);Rr(x-16,164,2,66,c);Rr(x+14,164,2,66,c);if(!d.used){Rr(x-12,166,24,62,'rgba(255,60,40,'+(.12+.08*Math.sin(T*5))+')');g.fillStyle='#ff8a70';g.font='bold 7px monospace';g.textAlign='center';g.fillText('АРЕНА',x,152);g.textAlign='left'}}}catch(e){}};
const er0=enterRoom;enterRoom=function(d){if(d.kind=='arena')return enterArena(d);return er0.apply(this,arguments)};
const ke0=killE;killE=function(e){ke0.apply(this,arguments);if(e.t=='B')mbDead(e)};
function enterArena(d){const k=mbKind(ML.th),D0=MBD[k],dp=Math.min(ML.i,14);AR={k,done:0,d};AO=[];RET={en,pk,d};Z[6]={w:480,bg:'#06080c',cap:-99,pl:D0.pl};zone=6;Zn=Z[6];en=[];pk=[];pb=[];eb=[];
 pl.x=46;pl.y=230;pl.vx=0;pl.vy=0;cam=0;CLA=0;fade=.8;
 const e=mkE(k=='sentinel'?380:400,'B');e.k=k;e.hp=e.mhp=Math.round(D0.hp*(1+.1*dp)*[.8,1,1.35][O.diff|0]);e.rb=k=='dozer'?15:k=='sentinel'?13:10;e.st='idle';e.t0=1.6;if(k=='sentinel'){e.y=150;e.sd=e.sdm=70+dp*4;e.shUp=1}en.push(e);
 say(D0.n+' — арена. Выхода нет, пока он жив.',3.5)}
function leaveArena(){const d=RET.d;zone=4;Zn=Z[4];en=RET.en;pk=RET.pk;pb=[];eb=[];AO=[];pl.x=d.x;pl.y=230;pl.vx=0;pl.vy=0;cam=camClamp(pl.x-W/2);CLA=0;d.used=1;fade=.6;say('Вы покинули арену',2)}
function mbDead(e){const dp=Math.min(ML?ML.i:0,14);for(const q of en.slice())if(q!=e)q.hp=0;en=[];eb=[];AO=[];shake=12;burst(e.x,e.y-20,40,MBD[e.k].acc,180);burst(e.x,e.y-20,24,'#fff',120);
 const m=100+dp*35,p=4+((dp/2)|0);S.money+=m;S.rep+=2;S.parts+=p;let id=rollImp(),n=0;while(D[id].r<2&&n++<40)id=rollImp();if(dp>=8&&Math.random()<.4){let id2=rollImp();n=0;while(D[id2].r<3&&n++<60)id2=rollImp();if(D[id2].r>=3)id=id2}
 S.store.push(mk(id));notify('Награда арены: '+D[id].n,4.5,id);AR.done=1;say(MBD[e.k].n+' повержен! +◈'+m+', +'+p+' дет., +2 реп. Выход слева (E)',5)}
/* ---- логика ---- */
const u2=upd;upd=function(){const r=u2.apply(this,arguments);try{if(zone==6)arenaUpd();else if(AO.length)AO=[]}catch(e){}return r};
function arenaUpd(){if(st!='play')return;mbT+=dt;const alive=en.some(e=>e.t=='B');if(!alive&&AR.done&&P.KeyE&&pl.x<80){leaveArena();return}
 for(const o of AO.slice()){const del=()=>{AO=AO.filter(z=>z!=o)};
  if(o.k=='col'){o.t+=dt;if(o.t>o.tm&&o.t<o.tm+o.on&&Math.abs(pl.x-o.x)<o.w/2)hurt(o.d);if(o.t>o.tm+o.on)del()}
  else if(o.k=='wave'){o.x+=o.dir*o.v*dt;if(Math.abs(pl.x-o.x)<9&&pl.y>212)hurt(o.d);if(o.x<-10||o.x>W+10)del()}
  else if(o.k=='deb'){if(o.w>0){o.w-=dt;continue}o.vy+=560*dt;o.y+=o.vy*dt;if(Math.abs(o.x-pl.x)<14&&o.y>pl.y-34&&o.y<pl.y+6){hurt(15);burst(o.x,o.y,12,'#a74',100);del()}else if(o.y>=230){burst(o.x,226,12,'#a74',100);shake=Math.max(shake,3);del()}}
  else if(o.k=='mine'){if(o.y<230||o.vy<0){o.vy+=900*dt;o.x=clamp(o.x+o.vx*dt,12,W-12);o.y+=o.vy*dt;if(o.y>=230){o.y=230;o.vy=0;o.vx=0}}else{o.fuse-=dt;if(o.fuse<=0){burst(o.x,o.y-6,22,'#fb4',130);shake=Math.max(shake,5);if(Math.hypot(pl.x-o.x,pl.y-14-o.y)<40)hurt(18);del()}}}}}
function mbShoot(e,n,sp,d,spread,ox,oy){const ax=pl.x-(e.x+(ox||0)),ay=(pl.y-17)-(e.y+(oy||-24)),b=Math.atan2(ay,ax);for(let i=0;i<n;i++){const a=b+(i-(n-1)/2)*spread;eb.push({x:e.x+(ox||0),y:e.y+(oy||-24),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:3,d})}burst(e.x+(ox||0),e.y+(oy||-24),4,MBD[e.k].acc,60)}
function mbAI(e,s,dx,ax,f){e.f=f;const K=e.k,p2=e.p2?1:0;
 if(!e.p2&&e.hp<e.mhp*.5){e.p2=1;say('ФАЗА II!',2.5);shake=9;burst(e.x,e.y-20,30,MBD[K].acc,150);if(K=='sentinel'){e.sd=e.sdm*.6;e.shUp=1}e.st='idle';e.t0=.9;e.stun=0}
 e.t0-=dt;const touch=Math.abs(pl.x-e.x)<12+e.rb*.7&&pl.y>e.y-42-e.rb&&pl.y-32<e.y+4,W2=W-30;
 if(K=='dozer'){
  if(e.stun>0)return;
  if(e.st=='idle'){e.x+=f*(24+p2*8)*dt;if(touch)hurt(10);if(e.t0<=0){const a=['charge','slam','charge','slam','charge'][(e.n=(e.n||0)+1)%5];e.st=a=='charge'?'cwind':'swind';e.t0=a=='charge'?.95-.15*p2:.55;e.cd=f}}
  else if(e.st=='cwind'){e.cd=f;if(Math.random()<dt*24)burst(e.x-e.cd*12,e.y-2,1,'#cb8',40);if(e.t0<=0){e.st='charge';e.t0=2}}
  else if(e.st=='charge'){e.x+=e.cd*(320+p2*60)*dt;if(touch)hurt(20);if(Math.random()<.6)burst(e.x-e.cd*14,e.y-3,1,'#bbb',40);
   if(e.x<30||e.x>W2){e.x=clamp(e.x,30,W2);shake=9;burst(e.x,e.y-16,24,'#ca8',130);for(let k=0;k<2+p2;k++)AO.push({k:'deb',x:clamp(pl.x+rnd(-120,120),30,450),y:-20,vy:0,w:.9});e.stun=p2?1.1:1.8;e.vuln=e.stun;e.st='idle';e.t0=.5}
   else if(e.t0<=0){e.st='idle';e.t0=.6}}
  else if(e.st=='swind'){if(e.t0<=0){e.st='jump';e.vy=-430;e.vx=clamp(dx/.96,-240,240)}}
  else if(e.st=='jump'){e.vy+=900*dt;e.y+=e.vy*dt;e.x=clamp(e.x+e.vx*dt,30,W2);if(e.y>=230&&e.vy>0){e.y=230;shake=9;burst(e.x,226,24,'#ca8',130);AO.push({k:'wave',x:e.x,dir:1,v:190+p2*30,d:14},{k:'wave',x:e.x,dir:-1,v:190+p2*30,d:14});if(Math.abs(pl.x-e.x)<32&&pl.y>196)hurt(16);e.stun=1;e.vuln=1;e.st='idle';e.t0=.5}}}
 else if(K=='surgeon'){
  e.y=198+Math.sin(T*2.2)*5;
  if(e.stun>0)return;
  if(e.st=='idle'){e.noh=0;e.al=1;if(ax<150)e.x-=f*50*dt;else if(ax>260)e.x+=f*35*dt;e.x=clamp(e.x,30,W2);if(touch)hurt(8);
   if(e.t0<=0){const a=['blink','drone','blink','heal','blink'][(e.n=(e.n||0)+1)%5];let b=a;if(b=='heal'&&e.hp>e.mhp*.8)b='blink';if(b=='drone'&&en.filter(q=>q.t=='d').length>=3)b='blink';e.st=b;e.t0=b=='blink'?.4:b=='heal'?2.6:.6;e.v=0;if(b=='heal')e.vuln=2.6}}
  else if(e.st=='blink'){e.noh=1;e.al=clamp(e.t0/.4,0,1);if(e.t0<=0){burst(e.x,e.y-20,12,'#7fffb0',90);e.x=pl.x<240?420:60;e.st='fanin';e.t0=.35}}
  else if(e.st=='fanin'){e.al=1-e.t0/.35;if(e.t0<=0){e.noh=0;e.al=1;e.st='fan';e.t0=.6;e.v=0}}
  else if(e.st=='fan'){if(e.t0<=0){mbShoot(e,5+2*p2,210,7,.22,f*8,-24);e.v++;if(e.v<1+p2)e.t0=.5;else{e.st='idle';e.t0=1.1-.3*p2}}}
  else if(e.st=='drone'){if(e.t0<=0){for(const o of[-30,30]){const q=mkE(clamp(e.x+o,30,W2),'d');q.by=110;en.push(q)}e.st='idle';e.t0=1}}
  else if(e.st=='heal'){e.hp=Math.min(e.mhp,e.hp+9*dt);e.vuln=Math.max(e.vuln,.1);if(Math.random()<dt*14)burst(e.x,e.y-20,1,'#6f9',40);if(e.t0<=0){e.st='idle';e.t0=1}}}
 else if(K=='sentinel'){
  if(e.shUp&&e.sd<=0){e.shUp=0;e.stun=2.4;e.vuln=2.4;e.rg=2.4;say('Щит пробит!',1.5);burst(e.x,e.y-16,24,'#8ef',140)}
  const hy=e.stun>0?196:150+Math.sin(T*1.6)*6;e.y+=(hy-e.y)*Math.min(1,dt*3);
  if(e.stun>0)return;if(e.rg>0){e.rg=0;e.sd=e.sdm;e.shUp=1;e.st='idle';e.t0=.8}
  if(e.st=='idle'){e.x+=clamp(dx,-1,1)*Math.min(40,Math.abs(dx))*dt;e.x=clamp(e.x,40,W-40);
   if(e.t0<=0){const a=['beams','orbs','sweep'][(e.n=(e.n||0)+1)%3];e.st=a;e.v=0;e.t0=a=='beams'?1.9:a=='orbs'?1.9:1.7;
    if(a=='beams'){const xs=p2?[-150,-75,0,75,150]:[-110,0,110];for(const o of xs)AO.push({k:'col',x:clamp(pl.x+o,24,W-24),w:30,t:0,tm:1,on:.6,d:16})}
    if(a=='sweep'){AO.push({k:'wave',x:0,dir:1,v:165+p2*25,d:14},{k:'wave',x:W,dir:-1,v:165+p2*25,d:14})}}}
  else if(e.st=='orbs'){e.v-=dt;if(e.v<=0&&e.t0>.2){e.v=.3;mbShoot(e,1,125,9,0,0,-16)}if(e.t0<=0){e.st='idle';e.t0=.8}}
  else{if(e.t0<=0){e.st='idle';e.t0=.9}}}
 else if(K=='hunter'){
  if(e.st=='jump'){e.vy+=900*dt;e.y+=e.vy*dt;e.x=clamp(e.x+e.vx*dt,30,W2);if(e.y>=230&&e.vy>0){e.y=230;burst(e.x,226,10,'#999',70);e.stun=.55;e.vuln=.55;e.st='idle';e.t0=.8}return}
  if(e.stun>0)return;
  if(e.st=='idle'){if(ax<140)e.x-=f*85*dt;else if(ax>300)e.x+=f*50*dt;e.x=clamp(e.x,30,W2);if(touch)hurt(8);
   if(e.t0<=0){const a=['snipe','mines','leap','snipe'][(e.n=(e.n||0)+1)%4];e.st=a=='leap'?'leapw':a;e.t0=a=='snipe'?1:a=='mines'?.5:.35;e.sec=0}}
  else if(e.st=='snipe'){if(e.t0<=0){mbShoot(e,1,450,16,0,f*10,-18);shake=Math.max(shake,2);if(p2&&!e.sec){e.sec=1;e.t0=.45}else{e.st='idle';e.t0=1}}}
  else if(e.st=='mines'){if(e.t0<=0){const n=3+2*p2;for(let i=0;i<n;i++)AO.push({k:'mine',x:e.x,y:e.y-22,vx:rnd(-190,190),vy:-rnd(180,300),fuse:1.7});e.st='idle';e.t0=1.4}}
  else if(e.st=='leapw'){if(e.t0<=0){const tx=e.x<240?410:70;e.vy=-430;e.vx=(tx-e.x)/.956;e.st='jump'}}}}
/* ---- рисование ---- */
function mbDraw(e){const K=e.k,f=e.f||1,c=e.fl>0?'#fff':MBD[K].c,ac=MBD[K].acc,x=Math.round(e.x-cam),y=Math.round(e.y);
 g.save();g.translate(x,y);g.scale(f,1);
 if(e.stun>0){g.fillStyle='#fd4';for(let i=0;i<3;i++)g.fillRect(Math.round(Math.cos(T*8+i*2.1)*12),Math.round(-52+Math.sin(T*8+i*2.1)*3),3,3)}
 if(K=='dozer'){const sh=e.st=='cwind'?Math.sin(T*50)*1:0;g.translate(sh,0);
  Rr(-18,-9,36,9,'#1a1a1c');for(let i=0;i<4;i++)Rr(-15+i*9,-7,5,5,'#444');
  Rr(-15,-27,30,19,c);Rr(-15,-27,30,4,e.fl>0?'#fff':'#c88a3a');Rr(-15,-12,30,3,'#5a3c14');
  Rr(-5,-40,14,13,e.fl>0?'#fff':'#8a5c22');Rr(2,-36,6,3,e.st=='cwind'||e.st=='charge'?'#ff3a2a':ac);
  Rr(15,-22,8,18,e.fl>0?'#fff':'#bbb');for(let i=0;i<3;i++)Rr(21,-22+i*6,4,3,'#eee');Rr(-12,-46,3,8,'#333');if(Math.random()<.2)burst(e.x-8,e.y-46,1,'#777',20);
  if(e.st=='cwind'){g.fillStyle='rgba(255,60,40,.35)';g.fillRect(24,-4,400,5);g.fillStyle='#ff5a40';g.font='bold 12px monospace';g.fillText('!',-2,-52)}}
 else if(K=='surgeon'){g.globalAlpha=e.al===undefined?1:clamp(e.al,.08,1);
  g.strokeStyle='rgba(127,255,176,.25)';g.lineWidth=2;g.beginPath();g.arc(0,-26,22+Math.sin(T*3)*2,0,7);g.stroke();
  Rr(-7,-32,14,24,c);Rr(-7,-32,14,3,'#aab8bd');Rr(-2,-30,4,18,'#c43');Rr(-5,-8,10,4,'#9aa');Rr(-4,-42,8,9,'#e8e0d8');Rr(-4,-37,8,4,e.st=='heal'?'#7fffb0':'#3a8a60');Rr(1,-40,2,2,'#111');
  const a=Math.sin(T*3)*.25+(e.st=='fan'?-.6:0);for(const sd of[-1,1]){g.save();g.translate(sd*8,-28);g.rotate(sd*(.5+a));Rr(-1,0,3,14,c);Rr(-1,13,3,9,'#dfe');Rr(0,20,1,6,'#fff');g.restore()}
  if(e.st=='heal'){g.fillStyle='#7fffb0';g.fillRect(-2,-56,4,10);g.fillRect(-6,-53,12,4)}
  g.globalAlpha=1}
 else if(K=='sentinel'){const by=-16+Math.sin(T*2)*0;
  g.save();g.translate(0,by);g.strokeStyle=ac;g.lineWidth=2;g.globalAlpha=.7;g.beginPath();g.ellipse(0,0,30,9,T*1.4,0,7);g.stroke();g.globalAlpha=1;
  g.fillStyle=e.fl>0?'#fff':'#3a4660';g.beginPath();g.arc(0,0,19,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(0,-2,16,0,7);g.fill();
  g.fillStyle=e.stun>0?'#555':ac;g.beginPath();g.arc(5,-1,7,0,7);g.fill();g.fillStyle='#fff';g.fillRect(4,-2,3,2);
  Rr(-2,-28,3,9,'#222');Rr(-3,-31,5,3,ac);
  if(e.shUp&&e.sd>0){g.fillStyle='rgba(100,170,255,'+(.12+.2*e.sd/e.sdm)+')';g.beginPath();g.arc(0,0,30,0,7);g.fill();g.strokeStyle='rgba(160,220,255,.8)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,30,0,7);g.stroke()}
  g.restore()}
 else{ /* hunter */
  const run=Math.sin(T*10)*(e.st=='idle'?2:0);Rr(-5+run,-9,4,9,'#1c1830');Rr(1-run,-9,4,9,'#1c1830');Rr(-7,-24,14,16,c);Rr(-7,-10,14,2,'#2a2248');
  g.fillStyle='#3a2f60';g.beginPath();g.moveTo(-6,-24);g.lineTo(-18-Math.sin(T*6)*3,-6);g.lineTo(-6,-8);g.fill();
  Rr(-4,-34,9,10,'#2a2248');Rr(0,-31,4,2,e.st=='snipe'?'#ff2a2a':ac);Rr(5,-20,26,3,'#222');Rr(28,-21,5,2,'#f66');Rr(6,-24,4,5,'#222');
  if(e.st=='snipe'){g.fillStyle='#ff5a5a';g.font='bold 12px monospace';g.fillText('!',-2,-40)}}
 g.restore();
 if(K=='hunter'&&e.st=='snipe'){g.strokeStyle='rgba(255,50,50,'+(.25+.6*(1-clamp(e.t0,0,1)))+')';g.lineWidth=1;g.beginPath();g.moveTo(x+f*34,y-20);g.lineTo(pl.x-cam,pl.y-17);g.stroke()}
 mbDrawFx()}
function mbDrawFx(){for(const o of AO){const x=Math.round(o.x-cam);
 if(o.k=='col'){if(o.t<o.tm){g.fillStyle='rgba(255,70,60,'+(.12+.2*o.t/o.tm)+')';g.fillRect(x-o.w/2,34,o.w,196);if(Math.floor(T*14)%2){g.fillStyle='rgba(255,90,70,.7)';g.fillRect(x-1,34,2,196)}}
  else{g.fillStyle='rgba(120,180,255,.35)';g.fillRect(x-o.w/2-3,34,o.w+6,196);g.fillStyle='#9cf';g.fillRect(x-o.w/2,34,o.w,196);g.fillStyle='#fff';g.fillRect(x-3,34,6,196)}}
 else if(o.k=='wave'){g.fillStyle='rgba(255,120,60,.35)';g.fillRect(x-12,212,24,18);g.fillStyle='#ff8a3a';g.beginPath();g.moveTo(x-9,230);g.lineTo(x,210);g.lineTo(x+9,230);g.fill();g.fillStyle='#ffd08a';g.fillRect(x-1,218,2,12)}
 else if(o.k=='deb'){const y=Math.round(o.y);if(o.w>0){g.fillStyle='rgba(0,0,0,'+(.25+.3*(1-o.w))+')';g.beginPath();g.ellipse(x,230,12,3,0,0,7);g.fill();if(Math.floor(T*12)%2){g.fillStyle='rgba(255,90,60,.6)';g.fillRect(x-1,220,2,8)}}else{Rr(x-9,y-18,18,18,'#6b4a2a');Rr(x-9,y-18,18,3,'#8a6238');Rr(x-1,y-18,2,18,'#3a2a18')}}
 else if(o.k=='mine'){const y=Math.round(o.y),bl=o.fuse<1.7&&o.y>=230&&Math.floor(T*(o.fuse<.6?20:8))%2;g.fillStyle='#2a2a34';g.beginPath();g.arc(x,y-4,5,0,7);g.fill();g.fillStyle=bl?'#ff4a3a':'#7a2a2a';g.fillRect(x-1,y-9,2,3);if(o.y>=230){g.strokeStyle='rgba(255,120,60,.25)';g.beginPath();g.arc(x,y-4,40,0,7);g.stroke()}}}}
function arenaBg(){const k=AR.k,ac=MBD[k].acc;g.fillStyle='#090c13';g.fillRect(0,0,W,H);
 if(k=='dozer'){g.fillStyle='#14100c';g.fillRect(0,34,W,196);g.fillStyle='#1f1812';for(let i=0;i<8;i++)g.fillRect(i*64+4,34,2,196);
  for(let i=0;i<6;i++){g.strokeStyle='#2a2018';g.lineWidth=2;g.beginPath();g.moveTo(40+i*80,0);g.lineTo(40+i*80+Math.sin(T+i)*4,70+(i%3)*14);g.stroke();Rr(34+i*80,70+(i%3)*14,12,8,'#443')}
  for(let i=0;i<W;i+=24){g.fillStyle=(i/24)%2?'#d8a420':'#1a1a1a';g.fillRect(i,218,12,12)}
  const gl=g.createRadialGradient(0,200,5,0,200,180);gl.addColorStop(0,'rgba(255,140,40,.35)');gl.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=gl;g.fillRect(0,40,200,200);const gr=g.createRadialGradient(W,200,5,W,200,180);gr.addColorStop(0,'rgba(255,140,40,.3)');gr.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=gr;g.fillRect(W-200,40,200,200)}
 else if(k=='surgeon'){g.fillStyle='#10181a';g.fillRect(0,34,W,196);g.fillStyle='#16242a';for(let x=0;x<W;x+=40)for(let y=34;y<230;y+=40)g.fillRect(x+1,y+1,38,38);
  for(const lx of[130,350]){const lg=g.createLinearGradient(lx,34,lx,230);lg.addColorStop(0,'rgba(220,255,240,.28)');lg.addColorStop(1,'rgba(220,255,240,0)');g.fillStyle=lg;g.beginPath();g.moveTo(lx-14,34);g.lineTo(lx+14,34);g.lineTo(lx+70,230);g.lineTo(lx-70,230);g.fill();Rr(lx-18,30,36,6,'#aab')}
  g.strokeStyle=ac;g.lineWidth=1.5;g.beginPath();for(let i=0;i<60;i++){const xx=400+i,yy=90+(i%30==15?-14:i%30==16?12:0)+Math.sin(i)*.5;i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();Rr(396,70,68,40,'rgba(127,255,176,.08)')}
 else if(k=='sentinel'){g.fillStyle='#0b0f1a';g.fillRect(0,34,W,196);g.strokeStyle='rgba(106,155,255,.12)';g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.arc(W/2,120,40+i*26,T*.2*(i%2?1:-1),T*.2*(i%2?1:-1)+2.4);g.stroke()}
  for(let x=0;x<W;x+=48){g.fillStyle='rgba(106,155,255,.07)';g.fillRect(x,34,1,196)}Rr(0,34,6,196,ac);Rr(W-6,34,6,196,ac);g.fillStyle='rgba(106,155,255,.08)';g.fillRect(6,34,30,196);g.fillRect(W-36,34,30,196)}
 else{const sg=g.createLinearGradient(0,0,0,230);sg.addColorStop(0,'#05060f');sg.addColorStop(1,'#1a1428');g.fillStyle=sg;g.fillRect(0,0,W,230);for(let i=0;i<40;i++){g.fillStyle='rgba(255,255,255,'+(.2+.3*Math.sin(T+i))+')';g.fillRect((i*97)%W,(i*53)%110,1,1)}
  for(let i=0;i<9;i++){const h=60+(i*37)%90,x=i*58-10;g.fillStyle='#0c0a16';g.fillRect(x,230-h,48,h);for(let j=0;j<h/14;j++)if((i+j)%3)Rr(x+6+(j%2)*18,230-h+8+j*13,6,5,'rgba(255,210,120,.5)')}
  Rr(40,120,2,40,'#222');if(Math.floor(T*2)%2)Rr(39,118,4,3,'#f33');g.strokeStyle='rgba(160,180,255,.18)';g.lineWidth=1;for(let i=0;i<40;i++){const rx=(i*61+T*140)%W,ry=((i*37+T*420)%230);g.beginPath();g.moveTo(rx,ry);g.lineTo(rx-3,ry+9);g.stroke()}}
 if(AR.done&&!en.length){Rr(0,150,16,80,'#04070b');Rr(16,150,3,80,'#5dff8a');g.fillStyle='#fff';g.font='8px monospace';g.fillText('E: выход',4,142)}}
const dr1=draw;draw=function(){dr1.apply(this,arguments);try{if(zone==6&&st!='menu'&&st!='story'&&st!='ride'&&st!='end')arenaHUD()}catch(e){}};
function arenaHUD(){const e=en.find(q=>q.t=='B');if(!e)return;const x0=110,w=260,y=36;g.save();g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x0-2,y-2,w+4,12);g.fillStyle='#2a1218';g.fillRect(x0,y,w,8);g.fillStyle=e.vuln>0?'#ff8ad0':MBD[e.k].acc;g.fillRect(x0,y,w*Math.max(0,e.hp)/e.mhp,8);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x0,y,w*Math.max(0,e.hp)/e.mhp,2);
 if(e.sdm&&e.sd>0){g.fillStyle='#6cf';g.fillRect(x0,y+9,w*e.sd/e.sdm,2)}
 g.fillStyle='#fff';g.font='bold 8px monospace';g.textAlign='center';g.fillText(MBD[e.k].n+(e.p2?' — ФАЗА II':'')+(e.vuln>0?' — УЯЗВИМ!':''),W/2,y-6);g.restore()}
