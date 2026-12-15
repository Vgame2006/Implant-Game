/* variety.js — новые типы врагов (r, b, m, a), выбор врагов по теме локации и опасности окружения */
let cuS=null;
const CUN={r:'Таран',b:'Щитовик',m:'Ремонтник',a:'Снайпер'};
/* ---- выбор типа врага: глубина, тема, бросок r∈[0,1) ---- */
const THW={warehouse:{r:2},market:{r:2,m:1},hospital:{m:3,d:1},roof:{a:3},factory:{b:3},train:{r:3},port:{a:2,b:1},bank:{b:2,a:1},ball:{r:1,m:1},hq:{a:2,b:2},lab:{m:2,d:2},storage:{b:1,r:1},vault:{b:2,a:2},tower:{a:2,r:1,b:1}};
const GATE={r:1,b:2,m:2,a:3};
function pickE(dp,th,r){const w=dp<2?{c:.65,s:.35}:dp<6?{c:.35,s:.4,d:.25}:{c:.2,s:.45,d:.35},tw=THW[th]||{};
for(const k in GATE){const b=dp>GATE[k]?.14:0,t=dp>=GATE[k]?(tw[k]||0)*.16:0;if(b+t>0)w[k]=b+t}
let tot=0;for(const k in w)tot+=w[k];let x=r*tot;for(const k in w){x-=w[k];if(x<0)return k}return 'c'}
/* ---- ИИ новых врагов ---- */
function cuAI(e){const s=cuS||(cuS=stats()),dx=pl.x-e.x,ax=Math.abs(dx),f=Math.sign(dx)||1;
if(e.t=='B')e.kx=0;e.x+=e.kx*dt;e.kx*=.85;if(e.stun>0)e.stun-=dt;if(e.vuln>0)e.vuln-=dt;if(e.bm>0)e.bm-=dt;
if(s.aura&&ax<60&&Math.abs(pl.y-e.y)<50){e.hp-=10*s.mult*dt;if(e.hp<=0){killE(e);return}}
if(e.t=='B'){mbAI(e,s,dx,ax,f);return}
if(e.stun>0)return;
const touch=ax<14&&pl.y>e.y-30&&pl.y-32<e.y,patrol=sp=>{e.x+=e.dir*sp*dt;if(Math.abs(e.x-e.x0)>60)e.dir*=-1};
if(e.t=='r'){e.st=e.st||'walk';
 if(e.st=='walk'){if(ax<240){e.x+=f*30*dt;e.wt=(e.wt||0)+dt;if(e.wt>1.1&&ax<220&&ax>70&&Math.abs(pl.y-e.y)<60){e.st='wind';e.t0=.7;e.cd=f}}else patrol(14);if(touch)hurt(12)}
 else if(e.st=='wind'){e.t0-=dt;if(e.t0<=0){e.st='dash';e.t0=.65}}
 else{e.x+=e.cd*300*dt;e.t0-=dt;if(Math.random()<.5)burst(e.x-e.cd*6,e.y-3,1,'#ca6',40);if(touch)hurt(18);
  if(e.t0<=0||e.x<24||e.x>Zn.w-24){e.st='walk';e.wt=-.6;e.stun=1.1;e.vuln=1.1;shake=Math.max(shake,2);burst(e.x,e.y-10,8,'#fd4',70)}}}
else if(e.t=='b'){if(ax<200)e.x+=f*24*dt;else patrol(10);if(touch)hurt(14)}
else if(e.t=='m'){let ally=false;for(const o of en){if(o==e||o.t=='g'||o.t=='t'||o.t=='k'||Math.abs(o.x-e.x)>400)continue;ally=true;
  if(Math.abs(o.x-e.x)<130&&o.mhp&&o.hp<o.mhp&&o.hp>0){o.hp=Math.min(o.mhp,o.hp+7*dt);e.bm=.15;e.bt=o;if(Math.random()<dt*6)burst(o.x,o.y-14,1,'#6f9',30)}}
 if(ally){if(ax<120)e.x-=f*46*dt;else if(ax>210)e.x+=f*26*dt}else{if(ax<200)e.x+=f*40*dt;else patrol(12);if(touch)hurt(8)}
 e.x=clamp(e.x,24,Zn.w-24)}
else if(e.t=='a'){if(e.sh===undefined)e.sh=rnd(1,2.2);
 if(e.aim>0){e.aim-=dt;if(e.aim<=0){const ddx=pl.x-e.x,ddy=(pl.y-17)-(e.y-18),l=Math.hypot(ddx,ddy)||1;eb.push({x:e.x+f*8,y:e.y-18,vx:ddx/l*430,vy:ddy/l*430,l:1.3,d:15});burst(e.x+f*10,e.y-18,5,'#f66',90);shake=Math.max(shake,2);e.sh=3.2}}
 else{e.sh-=dt;if(ax<150)e.x-=f*50*dt;else if(ax>330)e.x+=f*30*dt;if(e.sh<=0&&ax<380&&Math.abs(pl.y-e.y)<110)e.aim=.9;if(touch)hurt(8)}
 e.x=clamp(e.x,24,Zn.w-24)}}
/* ---- отрисовка деталей врагов (внутри масштаба 1.4) ---- */
function cuFx(e,f){const x=e.x-cam;
if(e.stun>0){g.fillStyle='#fd4';for(let i=0;i<3;i++)g.fillRect(Math.round(x+Math.cos(T*8+i*2.1)*6),Math.round(e.y-28+Math.sin(T*8+i*2.1)*2),2,2)}
if(e.t=='b'){if(e.sd>0){g.fillStyle='rgba(110,200,255,'+(.35+.4*e.sd/30)+')';g.fillRect(Math.round(x+(f>0?7:-10)),Math.round(e.y-22),3,18);g.fillStyle='#bff';g.fillRect(Math.round(x+(f>0?8:-9)),Math.round(e.y-22),1,18)}}
else if(e.t=='r'){g.fillStyle='#e8b44a';g.fillRect(Math.round(x-6),Math.round(e.y-24),2,3);g.fillRect(Math.round(x+4),Math.round(e.y-24),2,3);
 if(e.st=='wind'){g.fillStyle=Math.floor(T*16)%2?'#fd4':'#f84';g.font='bold 10px monospace';g.fillText('!',Math.round(x-2),Math.round(e.y-28))}}
else if(e.t=='m'){g.fillStyle='#7f9';g.fillRect(Math.round(x-1),Math.round(e.y-16),2,6);g.fillRect(Math.round(x-3),Math.round(e.y-14),6,2);
 if(e.bm>0&&e.bt&&e.bt.hp>0){g.strokeStyle='rgba(100,255,150,.6)';g.lineWidth=1;g.beginPath();g.moveTo(x,e.y-12);g.lineTo(e.bt.x-cam,e.bt.y-12);g.stroke()}}
else if(e.t=='a'){g.fillStyle='#223';g.fillRect(Math.round(x+(f>0?4:-18)),Math.round(e.y-17),14,2);g.fillStyle='#f66';g.fillRect(Math.round(x+(f>0?16:-18)),Math.round(e.y-18),2,1);
 if(e.aim>0){g.strokeStyle='rgba(255,60,60,'+(.25+.6*(1-e.aim/.9))+')';g.lineWidth=.8;g.beginPath();g.moveTo(x+f*10,e.y-18);g.lineTo(pl.x-cam,pl.y-17);g.stroke()}}}
/* ---- опасности окружения ---- */
const HZ={warehouse:['crate'],market:['steam','crate'],hospital:['acid'],roof:['wind'],factory:['steam','crate'],train:['steam','laser'],port:['crate','wind'],bank:['laser'],ball:['laser','acid'],hq:['laser'],lab:['acid','steam'],storage:['crate'],vault:['laser'],tower:['wind','laser']};
const HM={steam:'Паровые клапаны: не стой над выбросом',laser:'Лазерные растяжки: перепрыгивай',acid:'Кислотные лужи: перепрыгни',wind:'Порывы ветра сносят с курса',crate:'Падающие ящики: следи за тенью'};
const bs0=buildSeg;buildSeg=function(){bs0.apply(this,arguments);addHaz()};
function addHaz(){ML.hz=[];ML.wind=0;ML.crate=0;ML.crates=[];ML.hzSeen={};const kinds=HZ[ML.th]||[],dp=Math.min(ML.i,14);if(!kinds.length||ML.i<1)return;
const last=ML.seg==ML.segs-1,hi=ML.stair?ML.stair.x0-70:ML.W-260,n=Math.min(4,1+((dp/4)|0)+(last?1:0)),ok=x=>!ML.doors.some(d=>Math.abs(d.x-x)<28)&&!ML.ch.some(c=>Math.abs(c[0]-x)<40)&&!ML.terms.some(q=>Math.abs(q[0]-x)<50)&&!(last&&Math.abs(ML.itemX-x)<50)&&!ML.ens.some(q=>q[1]=='g'&&Math.abs(q[0]-x)<50);
for(const k of kinds){if(k=='wind'){if(dp>=2||ML.th=='roof')ML.wind=1}else if(k=='crate')ML.crate=1}
const fl=kinds.filter(k=>k=='steam'||k=='laser'||k=='acid');if(!fl.length)return;
for(let i=0,t=0;i<n&&t<40;t++){const x=(340+rn()*(hi-340))|0;if(hi<=360||!ok(x)||ML.hz.some(h=>Math.abs(h.x-x)<110))continue;const k=fl[(rn()*fl.length)|0];ML.hz.push({t:k,x,w:k=='acid'?56:k=='laser'?70:30,ph:rn()*4});i++}}
let gustMsg=0;
const u1=upd;upd=function(){cuS=null;const r=u1.apply(this,arguments);try{hazUpd()}catch(e){}return r};
function hazUpd(){if(zone!=4||!ML||st!='play'||!ML.hz)return;
for(const h of ML.hz){const dx=Math.abs(pl.x-h.x);if(!ML.hzSeen[h.t]&&dx<200){ML.hzSeen[h.t]=1;if(!S['hz_'+h.t]){S['hz_'+h.t]=1;say(HM[h.t],3)}}
 if(h.t=='steam'){const c=(T+h.ph)%4;h.s=c<1.4?0:c<2.2?1:c<3.2?2:0;if(h.s==2&&dx<h.w/2+4&&pl.y>110)hurt(10)}
 else if(h.t=='laser'){const c=(T+h.ph)%3.4;h.s=c<1.2?0:c<1.6?1:2;if(h.s==2&&dx<h.w/2&&pl.y>208)hurt(12)}
 else if(h.t=='acid'){h.s=1;if(dx<h.w/2&&pl.y>222)hurt(6)}}
if(ML.wind){const c=T%10,d=Math.floor(T/10)%2?1:-1;ML.gust=c>6.5&&c<8.7?d:0;ML.gw=c>5.4&&c<=6.5;if(ML.gw&&!gustMsg){gustMsg=1;say('Порыв ветра!',1.5)}if(c<5)gustMsg=0;
 if(ML.gust){pl.x=clamp(pl.x+ML.gust*52*dt,12,Zn.w-12);if(Math.random()<dt*10)burst(pl.x-ML.gust*20,pl.y-14+rnd(-10,10),1,'#9bf',60)}}
if(ML.crate){ML.cn=(ML.cn===undefined?rnd(2,4):ML.cn)-dt;if(ML.cn<=0&&ML.crates.length<2){ML.cn=rnd(4,6.5);ML.crates.push({x:clamp(pl.x+rnd(-110,110),30,Zn.w-30),y:-20,w:1,vy:0});if(!ML.hzSeen.crate){ML.hzSeen.crate=1;if(!S.hz_crate){S.hz_crate=1;say(HM.crate,3)}}}
 for(const c of ML.crates.slice()){if(c.w>0){c.w-=dt;continue}c.vy+=520*dt;c.y+=c.vy*dt;let hit=0;
  if(Math.abs(c.x-pl.x)<14&&c.y>pl.y-34&&c.y<pl.y+6){hurt(14);hit=1}
  if(hit||c.y>=230){c.y=Math.min(c.y,230);burst(c.x,c.y-6,14,'#a74',110);shake=Math.max(shake,3);const q=cuS||stats();for(const e of en.slice())if(e.t!='g'&&e.t!='t'&&e.t!='k'&&Math.abs(e.x-c.x)<26&&Math.abs(e.y-c.y)<30)hitE(e,18,q);
   if(!hit&&Math.random()<.7)pk.push({x:c.x,y:222,vx:0,vy:-120,id:'#',v:1});ML.crates=ML.crates.filter(z=>z!=c)}}}}
function drawHaz(){if(zone!=4||!ML||!ML.hz)return;g.save();
for(const h of ML.hz){const x=Math.round(h.x-cam);if(x<-80||x>W+80)continue;
 if(h.t=='steam'){g.fillStyle='#445';g.fillRect(x-9,225,18,5);g.fillStyle='#667';g.fillRect(x-4,222,8,3);
  if(h.s==1){g.fillStyle='rgba(220,235,255,.35)';for(let i=0;i<4;i++)g.fillRect(x-3+((T*30+i*7)%8),216-((T*40+i*13)%18),3,3)}
  else if(h.s==2){const gr=g.createLinearGradient(0,100,0,224);gr.addColorStop(0,'rgba(220,235,255,0)');gr.addColorStop(1,'rgba(220,235,255,.65)');g.fillStyle=gr;g.fillRect(x-h.w/2,100,h.w,124)}}
 else if(h.t=='laser'){const a=h.w/2;g.fillStyle='#556';g.fillRect(x-a-4,206,4,24);g.fillRect(x+a,206,4,24);g.fillStyle='#f33';g.fillRect(x-a-3,210,2,2);g.fillRect(x+a+1,210,2,2);
  if(h.s==1&&Math.floor(T*20)%2){g.fillStyle='rgba(255,60,60,.4)';g.fillRect(x-a,213,h.w,1)}
  else if(h.s==2){g.fillStyle='rgba(255,40,40,.35)';g.fillRect(x-a,210,h.w,7);g.fillStyle='#ff5a5a';g.fillRect(x-a,212,h.w,3);g.fillStyle='#fff';g.fillRect(x-a,213,h.w,1)}}
 else if(h.t=='acid'){const a=h.w/2;g.fillStyle='rgba(60,255,120,.18)';g.fillRect(x-a-4,214,h.w+8,16);g.fillStyle='#2c8a4a';g.fillRect(x-a,226,h.w,4);g.fillStyle='#5f9';g.fillRect(x-a+2,226,h.w-4,2);
  for(let i=0;i<3;i++){const p=(T*1.3+i*.37+h.ph)%1;g.fillStyle='rgba(150,255,190,'+(1-p)+')';g.fillRect(x-a+8+i*16,225-p*10,2,2)}}}
for(const c of ML.crates||[]){const x=Math.round(c.x-cam);if(c.w>0){g.fillStyle='rgba(0,0,0,'+(.25+.25*(1-c.w))+')';g.beginPath();g.ellipse(x,230,10+6*(1-c.w),3,0,0,7);g.fill();if(Math.floor(T*12)%2){g.fillStyle='rgba(255,90,60,.6)';g.fillRect(x-1,222,2,6)}}
 else{g.fillStyle='#6b4a2a';g.fillRect(x-8,Math.round(c.y)-16,16,16);g.fillStyle='#8a6238';g.fillRect(x-8,Math.round(c.y)-16,16,3);g.fillStyle='#3a2a18';g.fillRect(x-1,Math.round(c.y)-16,2,16)}}
if(ML.wind&&(ML.gust||ML.gw)){const d=ML.gust||-(Math.floor(T/10)%2?1:-1)*0+(Math.floor(T/10)%2?1:-1);g.fillStyle='rgba(180,210,255,'+(ML.gust?.35:.15)+')';for(let i=0;i<16;i++){const sx=(((T*(ML.gust?420:80)*d+i*97)%W)+W)%W;g.fillRect(sx,40+((i*53)%170),ML.gust?16:6,1)}}
g.restore()}
const dm0=drawML;drawML=function(){dm0.apply(this,arguments);try{drawHaz()}catch(e){}};
