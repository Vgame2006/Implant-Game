/* engine — зоны, физика, враги, отрисовка, склад, ввод */
/* ядро: физика, враги, босс, интерфейс, миссии, сюжет, сохранение */
const Z=[{w:2100,bg:'#0a111b',cap:60,pl:[[300,180,80],[520,180,90],[760,150,80],[960,150,240],[1208,150,130],[1400,180,90],[1560,150,90]],ens:[[520,'c'],[820,'c'],[1100,'d'],[1450,'c'],[1750,'c'],[1880,'d']]},
{w:2200,bg:'#15100c',cap:60,pl:[[260,185,70],[480,160,80],[800,175,100],[1100,150,90],[1500,180,90],[1800,160,100]]},
{w:480,bg:'#100816',cap:-99,pl:[[50,168,90],[340,168,90]]},{w:1100,bg:'#080c12',cap:80,pl:[]}];
let zone=0,Zn=Z[0],st='play',T=0,dt=.016,cam=0,shake=0,en=[],pk=[],orbs=[],fx=[],boss=null,doorA=1.57,ct=0,dd=0,fade=0,cap=0,sel=0,gm=1,gt=0,msg={t:0,s:''},cutS=0,sm=0;
const pl={x:120,y:230,vx:0,vy:0,hp:100,mh:100,face:1,gr:1,dj:0,dash:0,dcd:0,atk:0,sw:0,inv:0};
const say=(s,t=2.5)=>notify(s,t);
const mkE=(x,t)=>{const e=mkE0(x,t);e.hp=Math.round(e.hp*[.8,1,1.35][O.diff|0]);if(t=='b')e.sd=Math.round(30*[.8,1,1.35][O.diff|0]);if('rbmaB'.includes(t)){e.cu=1;e.mhp=e.hp}return e};
const mkE0=(x,t)=>({x,x0:x,y:230,t,hp:t=='d'?14:t=='j'?26:t=='s'?24:t=='e'?140:t=='g'?45:t=='t'?36:t=='k'?14:t=='r'?30:t=='b'?26:t=='m'?18:t=='a'?20:22,dir:1,fl:0,kx:0,by:150});
function loadZone(n,x){zone=n;Zn=Z[n];en=[];pk=[];orbs=[];fx=[];boss=null;mags=[];crates=[];warp=0;pb=[];eb=[];pl.drs=[];pl.x=x;cam=camClamp(x-W/2);CLA=0;pl.y=230;pl.vx=pl.vy=0;st='play';doorA=1.57;pl.mh=(S.spirit?130:100)+10*S.up.hp;pl.hp=Math.min(pl.hp,pl.mh);
if(n==0)for(const[x,t]of Zn.ens)en.push(mkE(x,t));
if(n==1)for(let x=330;x<2050;x+=150)en.push(mkE(x+rnd(-30,30),'j'));if(n==4&&ML)for(const q of ML.ens){const e=mkE(q[0],q[1]);if(q[2])Object.assign(e,q[2]);en.push(e)}
if(n==2)boss={x:380,y:150,hp:420,mh:420,ph:1,s:'chase',t:0,shield:1,vul:0,vx:0,vy:0,dir:1,hit:0,ct:2,mt:4,hp2:0}}
function phys(o){o.vy+=900*dt;o.x+=o.vx*dt;const py=o.y;o.y+=o.vy*dt;o.gr=0;
const gy=(zone==4&&ML&&ML.stair)?gYs(o.x):230;if(o.y>=gy){o.y=gy;o.vy=0;o.gr=1}else if(o.vy>=0)for(const p of Zn.pl)if(o.x>p[0]-3&&o.x<p[0]+p[2]+3&&py<=p[1]&&o.y>=p[1]){o.y=p[1];o.vy=0;o.gr=1}}
function burst(x,y,n,c,sp=60,gr=200,l=.5){for(let i=0;i<n;i++)fx.push({x,y,vx:rnd(-sp,sp),vy:rnd(-sp,sp*.3),l:rnd(l*.5,l),c,g:gr})}
function drop(x,y,id){pk.push({x,y,vx:rnd(-50,50),vy:-150,id,gr:0})}
function hurt(d){if(pl.inv>0||st!='play')return;const s=stats();d*=(1+.5*s.over)*(1-s.armor);if(pl.sh>0){const a=Math.min(pl.sh,d);pl.sh-=a;d-=a;pl.shT=4;burst(pl.x,pl.y-16,10,'#6cf',90);if(d<=0){pl.inv=.35;return}}pl.hp-=d;pl.inv=.8;shake=5;rumble(.6,180);wearImps();burst(pl.x,pl.y-12,10,'#f43');if(pl.hp<=0){st='dead';dd=1.6;shake=12;burst(pl.x,pl.y-10,40,'#f43',120)}}
function respawn(){pl.bleed=0;if(zone!=3&&loadSave()){say('Миссия провалена. Загружено сохранение на базе.',4);return}pl.hp=pl.mh;loadZone(zone,zone==2?40:Z[zone].cap+40);if(zone==2)say('Босс ждёт. Подбирай импланты из шаров.',3)}
function killE(e){en=en.filter(x=>x!=e);if(ML&&zone==4){if(e.t=='g'){ML.dest=(ML.dest|0)+1;shake=4}if(e.tgt)ML.killed=1}burst(e.x,e.y-8,14,e.t=='j'?'#a73':'#c55',80);if(e.t=='j'&&Math.random()<.12)drop(e.x,e.y-8,rollImp());dropLoot(e)}
function hitE(e,d,s){if(e.noh)return;if(e.sd>0){const a=Math.min(e.sd,d);e.sd-=a;d-=a;e.fl=.08;burst(e.x+pl.face*8,e.y-14,4,'#6cf',70);if(e.sd<=0){e.sd=0;e.stun=.7;burst(e.x,e.y-14,16,'#8ef',120);shake=Math.max(shake,3)}if(d<=0){e.kx=pl.face*70;return}}if(e.vuln>0)d*=1.5;e.hp-=d;e.kx=pl.face*160;e.fl=.1;burst(e.x,e.y-10,5,'#fff');if(s.vamp)pl.hp=Math.min(pl.mh,pl.hp+d*.12);
if(s.shock)for(const o of en.slice())if(o!=e&&Math.abs(o.x-e.x)<60){o.hp-=d*.6;burst(o.x,o.y-10,4,'#6ff');if(o.hp<=0)killE(o)}
if(e.hp<=0)killE(e)}
function hitB(d,s){if(!boss.vul){if(Math.random()<.4)burst(boss.x,boss.y,3,'#6cf');return}const m=1;boss.hit=.12;boss.hp-=d*m;burst(boss.x,boss.y,6,'#d8f');if(s.vamp)pl.hp=Math.min(pl.mh,pl.hp+d*.1);if(boss.hp<=0){st='win';burst(boss.x,boss.y,80,'#d8f',160);shake=14}}
function popOrb(o){orbs=orbs.filter(x=>x!=o);burst(o.x,o.y,18,'#7ff',90);shake=3;if(Math.abs(pl.x-o.x)<28&&Math.abs(pl.y-10-o.y)<28)hurt(10);drop(o.x,o.y,POOL[Math.random()*POOL.length|0])}
function strike(s,k){const d=s.dmg*s.mult*gm*(k||1),rr=30+14*s.reach,hx=pl.x+AIM.x*(28+14*s.reach),hy=pl.y-17+AIM.y*(28+14*s.reach);
for(const e of en.slice())if(Math.abs(e.x-hx)<rr+(e.rb||0)&&Math.abs(e.y-16-hy)<rr+(e.rb||0))hitE(e,d,s);
for(const o of orbs.slice())if(Math.abs(o.x-hx)<rr&&Math.abs(o.y-hy)<rr)popOrb(o);
if(boss&&Math.abs(boss.x-hx)<rr+16&&Math.abs(boss.y-hy)<rr+16)hitB(d,s)}
function stealCut(){ct+=dt;shake=ct>.4?3:0;const bx=pl.x+130,by=pl.y-90;
if(!cutS){cutS=1;say('Что-то тянет железо из тела...',3)}
if(ct>.4&&Math.random()<.5){const f=Math.random()<.5?1:0;fx.push({x:pl.x,y:pl.y-rnd(4,20),vx:(bx-pl.x)*1.1,vy:(by-pl.y)*.9-70,l:.9,c:f?'#4cf':'#fa3',g:0,big:1})}
if(ct>3.2){fade=clamp((ct-3.2)/.7,0,1)}
if(ct>3.9){S.store=S.store.filter(i=>D[i.id].nat);for(const k in S.eq)if(!D[S.eq[k].id].nat)delete S.eq[k];loadZone(1,40);fade=1;say('«Теперь железо моё». Свалка. Найди себе новое тело.',4)}}
function upd(){T+=dt;shake=Math.max(0,shake-dt*20);msg.t-=dt;fade=Math.max(0,fade-dt*(st=='cut'?0:.8));const s=stats();
if(st=='menu')return;if(st=='end'){if(P.Space||P.Enter){if(typeof epNext=='function'&&epNext())return;location.reload()}return}if(st=='ride'){ct+=dt;shake=ML.rt=='lift'?2:0;if(ct>(ML.rt=='lift'?1.6:.8)){shake=0;ML.seg++;buildSeg();loadZone(4,60);fade=1;say('Следующий участок '+(ML.seg+1)+'/'+ML.segs,3)}return}if(st=='story'||st=='talk'){storyUpd();return}if(st=='ui'){padCursor();if(P.Escape||P.Tab||P.KeyE)closeUI();return}if(st=='inv'){padCursor();if(P.Tab||P.Escape||(P.KeyE&&cap))closeInv();return}
if(st=='dead'){dd-=dt;if(dd<0)respawn();return}
if(st=='win'){if(P.Space||P.Enter||P.KeyE)winEnd();return}
if(st=='cut'){stealCut();return}
gt-=dt;if(s.glitch&&gt<0){gt=6;const r=Math.random();gm=r<.3?.4:r<.65?1:2.2;burst(pl.x,pl.y-12,12,'#0f8');say(gm<1?'ГЛИТЧ: слабость':gm>1?'ГЛИТЧ: перегон!':'ГЛИТЧ: тишина',1.5)}else if(!s.glitch)gm=1;
const tg=(st=='cin'||st=='cout'||st=='cjump')?.3:1.57;doorA+=(tg-doorA)*Math.min(1,dt*(st=='cout'?30:6));
if(st=='cin'){ct+=dt;pl.x+=(Zn.cap-pl.x)*dt*6;if(ct>.8){st='inv';openInv(1)}return}
if(st=='cout'){ct+=dt;if(ct>.3){st='cjump';pl.vy=-300;pl.vx=140;pl.face=1;burst(Zn.cap+10,200,30,'#fff',70,-60,1)}return}
const ctl=st=='play',jd=K.Space||K.KeyW||K.ArrowUp,dir=ctl?((K.KeyD||K.ArrowRight)?1:0)-((K.KeyA||K.ArrowLeft)?1:0):0;
if(dir)pl.face=dir;
if(pl.dash>0)pl.dash-=dt;else if(ctl)pl.vx+=(dir*100*s.spd*(pl.accT>0?2.4:1)-pl.vx)*Math.min(1,dt*12);
pl.dcd-=dt;if(ctl&&P.KeyK&&pl.dcd<=0){pl.dash=.18;pl.dcd=.8;pl.vx=pl.face*300;pl.inv=Math.max(pl.inv,.25);burst(pl.x,pl.y-8,8,'#8cf')}
if(pl.gr)pl.coy=.11;else pl.coy-=dt;if(ctl&&(P.Space||P.KeyW||P.ArrowUp)){if(pl.gr||pl.coy>0){pl.coy=0;pl.vy=-340*s.jump;pl.dj=s.dj;burst(pl.x,pl.y,5,'#789',30)}else if(pl.dj>0){pl.dj--;pl.vy=-320*s.jump;burst(pl.x,pl.y,8,'#fa3',40)}}
phys(pl);pl.x=clamp(pl.x,6,Zn.w-6);
if(st=='cjump'&&pl.gr){st='play';shake=9;burst(pl.x,pl.y,22,'#9ab',90,-40,.7);say('Управление: A/D ход · W прыжок · J удар · K рывок · E взаимодействие · Tab склад',5)}
if(zone==0&&!S.door&&pl.x+7>1200&&pl.x-7<1208&&pl.y>110&&pl.y-34<150)pl.x=pl.x<1204?1190:1218;
pl.atk-=dt;pl.sw-=dt;pl.inv-=dt;
{const px=pl.x,py=pl.y-17;let ax=pl.face,ay=0;if(atkReq){ax=atkReq.x;ay=atkReq.y}else if(Math.hypot(RX,RY)>.3){ax=RX;ay=RY}else if(mode=='kb'){ax=UX(mx)+cam-px;ay=UY(my)-py}else if(mode=='touch'&&TA.on){ax=TA.x;ay=TA.y}const l=Math.hypot(ax,ay)||1;AIM.x=ax/l;AIM.y=ay/l;if(ctl&&(mode=='kb'||Math.hypot(RX,RY)>.3||TA.on)&&Math.abs(AIM.x)>.2)pl.face=AIM.x>0?1:-1}
if(ctl&&(P.KeyJ||atkReq)&&pl.atk<=0){if(Math.abs(AIM.x)>.25)pl.face=AIM.x>0?1:-1;pl.atk=.35/(1+s.atk+(pl.accT>0?1.5:0));pl.sw=.12;pl.adx=AIM.x;pl.ady=AIM.y;pl.rch=s.reach;strike(s);if(s.twin>=2){pl.bq=2+(Math.random()<.5?1:0);pl.bt=.07}}atkReq=null;
if(ctl&&P.Tab){st='inv';openInv(0);return}if(ctl&&P.Escape){pause();return}if(pl.bleed>0){pl.bleed-=dt;pl.hp=Math.max(1,pl.hp-3*dt);if(Math.random()<dt*25)fx.push({x:pl.x+rnd(-3,3),y:pl.y-rnd(2,18),vx:rnd(-12,12),vy:rnd(-20,0),l:.7,c:'#b11',g:260})}
// identification: wear implants to learn them
if(ctl)for(const k in S.eq){const id=S.eq[k].id;S.known[id]=(S.known[id]||0)+dt}
// interact
if(ctl&&P.KeyE){if(Math.abs(pl.x-Zn.cap)<28){st='cin';ct=0;pl.vx=0}
else if(zone==3&&baseAct()){}else if(zone==4&&missionAct()){}else if(zone==5&&roomAct()){}else if(zone==0&&Math.abs(pl.x-1170)<22){if(s.hack){S.door=1;say('Терминал взломан: дверь открыта');burst(1200,130,20,'#6ff')}else say('Терминал: нужен имплант-взлом (рука)')}
else if(zone==0&&S.door&&!S.chest&&Math.abs(pl.x-1270)<22){S.chest=1;S.store.push(mk('saw'));say('Контейнер: Пила-рука. Тяжёлая в управлении...',3.5)}}
// overload fx
if(s.over>0){sm-=dt;if(sm<0){sm=.12/s.over;fx.push({x:pl.x+rnd(-5,5),y:pl.y-rnd(4,22),vx:rnd(-8,8),vy:-30,l:.8,c:s.over>1?'#f83':'#667',g:-20})}
if(s.over>=2&&Math.random()<dt*.6){burst(pl.x,pl.y-12,16,'#fa3',90);shake=4}}
// enemies
for(const e of en.slice()){if(pl.accT>0)continue;if(e.t=='g'||e.t=='t'||e.t=='k'){e.fl-=dt;if(s.aura&&Math.abs(pl.x-e.x)<60&&Math.abs(pl.y-e.y)<50){e.hp-=10*s.mult*dt;if(e.hp<=0)killE(e)}continue}if(e.cu){e.fl-=dt;cuAI(e);continue}e.fl-=dt;const dx=pl.x-e.x,sp=e.t=='d'?48:e.t=='c'?42:26;
if(Math.abs(dx)<170)e.x+=Math.sign(dx)*sp*dt;else{e.x+=e.dir*sp*.4*dt;if(Math.abs(e.x-e.x0)>60)e.dir*=-1}
e.x+=e.kx*dt;e.kx*=.85;if(e.t=='d')e.y=e.by+Math.sin(T*2+e.x0)*14+60;
if(Math.abs(dx)<14&&pl.y>e.y-30&&pl.y-32<e.y){hurt(e.t=='d'?14:12);if(e.t=='d'){burst(e.x,e.y-10,24,'#fa4',130);shake=5;killE(e)}};
if(s.aura&&Math.abs(dx)<60&&Math.abs(pl.y-e.y)<50){e.hp-=10*s.mult*dt;if(e.hp<=0)killE(e)}}
// pickups
for(const p of pk.slice()){p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.98;if(p.y>=226){p.y=226;p.vy=0;p.vx*=.8}
const dx=pl.x-p.x,dy=pl.y-10-p.y;if(s.magn&&Math.hypot(dx,dy)<90){p.x+=dx*dt*3;p.y+=dy*dt*3}
if(Math.hypot(dx,dy)<14){pk=pk.filter(x=>x!=p);if(p.id=='$'){S.money+=p.v;lootToast('money',p.v);burst(p.x,p.y,4,'#ffd34a',40);continue}if(p.id=='#'){S.parts+=p.v;lootToast('parts',p.v);burst(p.x,p.y,4,'#9aa4b0',40);continue}const it=mk(p.id);let put=0;
if(zone==2){const t=D[p.id].t;for(const k of SL)if(SK[k]==t&&unl(k)&&!S.eq[k]){S.eq[k]=it;put=1;break}}
if(!put)S.store.push(it);notify('Имплант: '+D[p.id].n+(put?' — подключён в бою!':''),2.2,p.id);burst(p.x,p.y,10,RC[D[p.id].r])}}
// boss
if(boss&&!(pl.accT>0))bossUpd(s);shootUpd(s);if(0){const b=boss;b.t+=dt;
if(b.s=='hover'){b.x=240+Math.sin(b.t*.9)*150;b.y+=(70+Math.sin(b.t*2)*10-b.y)*dt*3;b.sw-=dt;if(b.sw<0){b.s='swoop';b.t=0}}
else if(b.s=='swoop'){const dx=pl.x-b.x,dy=198-b.y,d=Math.hypot(dx,dy)||1;b.x+=dx/d*230*dt;b.y+=dy/d*230*dt;if(Math.abs(dy)<8&&Math.abs(dx)<10||b.t>1.4){b.s='stun';b.t=0;shake=6}if(Math.abs(b.x-pl.x)<20&&Math.abs(b.y-(pl.y-16))<30)hurt(18)}
else{b.y+=(198-b.y)*dt*4;if(b.t>2.2){b.s='hover';b.t=0;b.sw=6}}
b.ot-=dt;if(b.ot<0){b.ot=3.4;for(let i=0;i<3;i++)orbs.push({x:rnd(40,440),y:rnd(90,195),l:3,r:9})}
b.mag-=dt;if(b.mag<-8){b.mag=1.4}if(b.mag>0){pl.x+=Math.sign(b.x-pl.x)*45*dt;if(Math.random()<.4)burst(pl.x,pl.y-10,1,'#d8f',20,0)}
if(s.aura&&Math.abs(pl.x-b.x)<55&&Math.abs(pl.y-10-b.y)<55)hitB(10*s.mult*dt,{});
if(b.s=='hover'&&Math.abs(b.x-pl.x)<20&&Math.abs(b.y-(pl.y-16))<30)hurt(10);
for(const o of orbs.slice()){o.l-=dt;if(o.l<=0)popOrb(o);else if(Math.abs(o.x-pl.x)<16&&Math.abs(o.y-(pl.y-16))<20&&pl.inv<=0){hurt(8);popOrb(o)}}}
if(zone==0&&pl.x>2030&&st=='play'){st='cut';ct=0;cutS=0;pl.vx=0;shake=0}
if(zone==1&&pl.x>2120&&st=='play'){if(S.order){S.order=0;S.money+=120;S.rep+=3;pl.hp=pl.mh;loadZone(3,500);fade=1;say('Заказ выполнен: +◈120, +3 репутации',4)}else{S.m10=0;S.spirit=1;pl.mh=130+10*S.up.hp;completeMission(9);back('Дух окреп: +2 к Связи. Импланты ждут в сундуке.',['Кармин|Ты вернулся! Мы нашли твои импланты — они в сундуке на базе.','Ржавая Мэй|Выглядишь отвратительно. Садись.','Док Пиксель|Магнус сильнее, чем мы думали. Нужны супер-импланты из лабораторий «Кроноса».','Тень|Я нашла три цели. Берись, когда будешь готов.'])}}
for(const f of fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=f.g*dt;f.l-=dt}fx=fx.filter(f=>f.l>0);
camUpd()}
// ---- camera: зум, упреждение в сторону взгляда, проекция мира на экран
const CAMY=150;let CSY=132,CLA=0;
function kz(){return(Zn.w<=W+10||zone==6)?1:O.zoom}
function camClamp(v){const m=W/2*(1-1/kz());return clamp(v,-m,Zn.w-W+m)}
const CPX=x=>{const k=kz();return k==1?x-cam:(x-cam-W/2)*k+W/2},CPY=y=>{const k=kz();return k==1?y:(y-CAMY)*k+CSY},UX=x=>{const k=kz();return k==1?x:(x-W/2)/k+W/2},UY=y=>{const k=kz();return k==1?y:(y-CSY)/k+CAMY};
function camUpd(){const lead=pl.face*30+(st=='play'?clamp(AIM.x,-1,1)*20:0);CLA+=(lead-CLA)*Math.min(1,dt*2.6);const t=pl.x+CLA-W/2,c=t-cam;let tx=cam;if(c>O.cw)tx=t-O.cw;else if(c<-O.cw)tx=t+O.cw;cam=camClamp(cam+(tx-cam)*Math.min(1,dt*7))}
// ---- draw
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x-cam),Math.round(y),w,h)};
let vig;
function draw(){if(st=='ui'&&uk=='tab')drawMap();if(st=='ride'){rideScene();return}if(st=='menu'){menuScene();return}if(st=='end'){endScene();return}if(st=='story'){storyScene();return}g.save();if(shake&&O.shake)g.translate(Math.round(rnd(-shake,shake)/2),Math.round(rnd(-shake,shake)/2));const kk=kz();if(kk!=1){CSY=236-(230-CAMY)*kk;g.translate(W/2,CSY);g.scale(kk,kk);g.translate(-W/2,-CAMY)}
g.fillStyle=Zn.bg;g.fillRect(-10,-10,W+20,H+20);if(zone==4&&ML)themeBg();if(zone==5)roomBg();if(zone==6)arenaBg();
for(let i=0;i<40;i++){const wx=i*110-cam*.45;if(zone==1){g.fillStyle='rgba(120,80,40,.1)';g.beginPath();g.moveTo(wx,230);g.lineTo(wx+50,150+(i*37%50));g.lineTo(wx+100,230);g.fill()}else{g.fillStyle=zone==2?'rgba(190,80,255,.05)':'rgba(80,170,255,.05)';g.fillRect(wx,0,16+i%3*8,230)}}
R(0,230,Zn.w,40,zone==1?'#2a2118':'#18202c');R(0,230,Zn.w,2,zone==1?'#6b5436':'#3b4f68');
for(const p of Zn.pl){R(p[0],p[1],p[2],5,zone==1?'#4a3a28':'#2c3b50');R(p[0],p[1],p[2],1,'#6a8aa8')}
if(zone==3)baseDraw();if(zone==0){if(!S.door){R(1200,110,8,40,'#a33');R(1201,112,2,36,'#f66')}R(1166,134,8,16,'#0a3');R(1168,136,4,4,S.door?'#3f6':'#f33');if(S.door&&!S.chest)R(1262,140,16,10,'#fb3');R(Zn.w-60,120,4,110,'#c3f');R(Zn.w-80,120,2,110,'#51a')}
if(zone==1){R(2110,150,6,80,'#6cf');R(2100,150,2,80,'#38a')}
if(zone!=2){const cx=Zn.cap;
for(let h=0;h<3;h++){g.strokeStyle='#244';g.lineWidth=3;g.beginPath();g.moveTo(cx-10+h*10-cam,0);g.quadraticCurveTo(cx-20+h*14-cam,90,cx-8+h*8-cam,190);g.stroke()}
const sw=Math.sin(T*2)*10;g.strokeStyle='#355';g.beginPath();g.moveTo(cx+14-cam,0);g.quadraticCurveTo(cx+22-cam,100,cx+22+sw*.6-cam,176);g.stroke();if(Math.random()<.05)burst(cx+22+sw*.6,176,3,'#6ff',30);
R(cx-17,188,34,42,'#0d2a50');R(cx-15,192,30,36,'#081c36');R(cx-19,184,38,6,'#16385f');R(cx-19,228,38,4,'#16385f');R(cx-3,185,6,3,'#4be');R(cx-11,194,22,34,'#051a30');if(doorA<1.3){R(cx-9,196,18,30,'rgba(90,210,255,.22)');R(cx-1,198,3,26,'rgba(255,255,255,.1)')}
const dq=1.5708-doorA,up=34*Math.cos(dq),tw=34*Math.sin(dq),ty=228-up+tw*.5,w2=11*(1+tw*.02);g.fillStyle='#14508f';g.beginPath();g.moveTo(cx-11-cam,228);g.lineTo(cx+11-cam,228);g.lineTo(cx+w2-cam,ty);g.lineTo(cx-w2-cam,ty);g.fill();g.strokeStyle='#5cf';g.lineWidth=1;g.stroke();if(doorA>1){R(cx-7,199,14,11,'rgba(140,230,255,.55)');R(cx-7,199,4,11,'rgba(255,255,255,.3)')}
if(Math.abs(pl.x-cx)<28&&st=='play'){R(cx-5,166,10,10,'#fff');g.fillStyle='#000';g.font='8px monospace';g.fillText('E',cx-cam-2,174)}}
if(zone==0&&st=='play'&&Math.abs(pl.x-1170)<22){g.fillStyle='#fff';g.font='8px monospace';g.fillText('E терминал',1140-cam,126)}
if(zone==4&&ML)drawML();if(zone==5)roomFg();if(0){R(ML.exit+10,150,6,80,'#6cf');R(ML.exit+8,150,2,80,'#38a');for(const c of ML.ch){R(c[0]-9,214,18,16,c[1]?'#3a2f24':(c[2]?'#7a3fb0':'#6b4a2a'));R(c[0]-9,214,18,4,c[1]?'#4a3c2c':(c[2]?'#a56be0':'#8a6238'));if(!c[1]){R(c[0]-2,220,4,4,'#d4af37');if(Math.abs(pl.x-c[0])<24){g.fillStyle='#fff';g.font='8px monospace';g.fillText('E',c[0]-cam-2,208)}}}}
for(const d of (pl.drs||[]))if(!(d.cd>0)){g.fillStyle=S.dm?'#7ad':'#f95';g.fillRect(d.x-cam-3,d.y-2,6,4);g.fillStyle='#ccc';g.fillRect(d.x-cam-5,d.y-4+Math.sin(T*40),10,1)}
for(const b of pb){g.fillStyle=b.g?'#ffb040':b.dr?'#8f8':'#bff';g.fillRect(b.x-cam-2,b.y-1,5,b.g?4:2)}
for(const b of eb){g.fillStyle='#ff6a4a';g.fillRect(b.x-cam-2,b.y-2,4,4);g.fillStyle='#ffd0a0';g.fillRect(b.x-cam-1,b.y-1,2,2)}
vfxShadows();for(const e of en){if(e.t=='s'||e.t=='e'){const f=Math.sign(pl.x-e.x)||1;g.fillStyle='#222';g.fillRect(e.x-cam+(f>0?4:-14),e.y-22,10,3);g.fillStyle='#888';g.fillRect(e.x-cam+(f>0?12:-14),e.y-22,2,3)}if(e.nm){g.fillStyle='#fc5';g.font='7px monospace';g.textAlign='center';g.fillText(e.nm,e.x-cam,e.y-42);g.textAlign='left'}}
for(const p of pk){if(p.id=='$'||p.id=='#'){R(p.x-3,p.y-3,6,6,p.id=='$'?'#ffd34a':'#9aa4b0');R(p.x-1,p.y-1,2,2,'#fff');continue}const d=D[p.id],c=RC[d.r];R(p.x-4,p.y-4+Math.sin(T*5+p.x)*1.5,8,8,c);R(p.x-2,p.y-2,4,4,'#fff')}
for(const e of en){if(e.t=='g'||e.t=='t'||e.t=='k'){statDraw(e);continue}if(e.t=='B'){mbDraw(e);continue}g.save();g.translate(e.x-cam,e.y);g.scale(1.4,1.4);g.translate(-(e.x-cam),-e.y);const c=e.fl>0?'#fff':e.t=='d'?'#c4f':e.t=='j'?'#7a5a3a':e.t=='r'?'#a8742a':e.t=='b'?'#4a5a6a':e.t=='m'?'#3a8a5a':e.t=='a'?'#5a4a8a':e.t=='s'?'#3a5a8a':e.t=='e'?'#b36a1a':'#8a3a3a',f=Math.sign(pl.x-e.x)||1;
if(e.t=='d'){R(e.x-6,e.y-12,12,8,c);R(e.x+f*2,e.y-10,3,3,'#f33');R(e.x-9,e.y-14+Math.sin(T*30)*2,18,1,'#aaa')}
else enemyAnim(e,c,f);if(e.cu)cuFx(e,f);g.restore()}
for(const o of orbs){const pr=1+Math.sin(T*18)*.25*(1-o.l/3);g.fillStyle='rgba(120,255,255,.25)';g.beginPath();g.arc(o.x-cam,o.y,o.r*1.8*pr,0,7);g.fill();g.fillStyle='#7ff';g.beginPath();g.arc(o.x-cam,o.y,o.r*.7,0,7);g.fill();if(o.l<1&&Math.floor(T*14)%2){g.fillStyle='#fff';g.fillRect(o.x-cam-2,o.y-2,4,4)}}
if(boss)drawBoss();if(0){const b=boss;g.fillStyle=b.s=='stun'?'#524':'#a3f';g.beginPath();g.arc(b.x,b.y,20,0,7);g.fill();g.strokeStyle='#d8f';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.arc(b.x,b.y,28+i*5,T*2+i*2,T*2+i*2+1.6);g.stroke()}g.fillStyle=b.s=='swoop'?'#f44':'#3ff';g.fillRect(b.x-8,b.y-3,16,5);
if(b.mag>0){g.strokeStyle='rgba(220,130,255,.4)';g.beginPath();g.moveTo(b.x,b.y);g.lineTo(pl.x,pl.y-10);g.stroke()}
g.fillStyle='#222';g.fillRect(120,10,240,6);g.fillStyle='#c4f';g.fillRect(120,10,240*Math.max(0,b.hp)/b.mh,6);g.fillStyle='#d8f';g.font='8px monospace';g.fillText('МАГНИТНЫЙ ВЛАДЫКА'+(b.s=='stun'?' — УЯЗВИМ!':''),120,26)}
if(st=='cut'){const bx=pl.x+130-cam,by=pl.y-90;g.fillStyle='#a3f';g.beginPath();g.arc(bx,by,26,0,7);g.fill();g.fillStyle='#3ff';g.fillRect(bx-10,by-3,20,6);g.strokeStyle='#d8f';for(let i=0;i<3;i++){g.beginPath();g.arc(bx,by,34+i*6,T*3,T*3+2);g.stroke()}}
// player
if(!(st=='inv'||st=='cout'||(st=='cin'&&ct>.5))&&!(st=='dead'&&dd<1.2)){heroDraw();if(pl.sw>0){const ang=Math.atan2(pl.ady,pl.adx);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;g.beginPath();g.arc(pl.x-cam,pl.y-17,32+14*(pl.rch||0),ang-.8,ang+.8);g.stroke();g.strokeStyle='rgba(120,220,255,.6)';g.lineWidth=1;g.beginPath();g.arc(pl.x-cam,pl.y-17,27,ang-.7,ang+.7);g.stroke()}}
for(const f of fx){g.fillStyle=f.c;const z=f.big?3:2;g.fillRect(Math.round(f.x-cam),Math.round(f.y),z,z)}
g.restore();
if(!vig){vig=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vig.addColorStop(0,'rgba(0,0,0,0)');vig.addColorStop(1,'rgba(0,0,0,.75)')}if(O.vig){g.fillStyle=vig;g.fillRect(0,0,W,H)}
const s=stats();if(s.over>0){g.fillStyle='rgba(255,60,0,'+Math.min(.25,.07*s.over)*(.6+.4*Math.sin(T*10))+')';g.fillRect(0,0,W,H)}
// HUD
if(st=='play'){g.fillStyle='rgba(120,220,255,.85)';g.fillRect(Math.round(CPX(pl.x)+AIM.x*46*kz())-1,Math.round(CPY(pl.y-17)+AIM.y*46*kz())-1,3,3)}
if(pl.accT>0){g.fillStyle='rgba(60,120,255,.14)';g.fillRect(0,0,W,H)}hudAbil();
if(pl.sh>0){const q=stats();g.strokeStyle='rgba(110,200,255,'+(.25+.45*pl.sh/Math.max(1,q.shield))+')';g.lineWidth=2;g.beginPath();g.arc(CPX(pl.x),CPY(pl.y-17),24*kz(),0,7);g.stroke()}if(zone==4&&ML){g.fillStyle='#789';g.font='8px monospace';g.textAlign='center';g.fillText(ML.kind=='m'?MD[ML.i][0]:ML.name,W/2,12);g.fillStyle='#fc5';g.fillText(objTxt(),W/2,22);g.textAlign='left'}
g.fillStyle='#fc5';g.font='8px monospace';g.textAlign='right';g.fillText('◈'+S.money+'  РЕП '+S.rep,W-8,14);g.textAlign='left';
hudBars(s);
if(msg.t>0)drawMsg();
if(fade>0){g.fillStyle='rgba(0,0,0,'+fade+')';g.fillRect(0,0,W,H)}
if(st=='dead'){g.fillStyle='rgba(120,0,0,.5)';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='16px monospace';g.textAlign='center';g.fillText('ТЕЛО ОТКАЗАЛО',W/2,H/2);g.textAlign='left'}
if(st=='win'){g.fillStyle='rgba(0,0,0,.7)';g.fillRect(0,0,W,H);g.fillStyle='#8f8';g.font='14px monospace';g.textAlign='center';g.fillText('ВЛАДЫКА ПАЛ. ЖЕЛЕЗО ВЕРНУЛОСЬ.',W/2,H/2-6);g.font='8px monospace';g.fillStyle='#fff';g.fillText('Space / E — вернуться на базу',W/2,H/2+12);g.textAlign='left'}}
// ---- inventory UI
const SP={b1:[184,6],h1:[4,6],h2:[66,6],c1:[94,86],c2:[94,158],arm1:[4,86],arm1m:[4,158],arm2:[184,86],arm2m:[184,158],leg1m:[4,244],leg1:[64,244],leg2:[124,244],leg2m:[184,244]};
const SVG='<svg width="244" height="330" style="position:absolute;left:0;top:0"><g fill="none" stroke="#234a66" stroke-width="3"><circle cx="122" cy="36" r="22"/><path d="M122 58V230M122 112H60M122 112H184M32 138V158M212 138V158M122 230L92 244M122 230L152 244"/></g></svg>';
function ih(it){const d=D[it.id];return `<div class="it${sel==it.u?' sel':''}" draggable="true" data-u="${it.u}" style="border-color:${RC[d.r]}"><img src="${icon(it.id)}"><i>${d.c}</i>${d.nat?'':'<u class="du"><b style="width:'+(it.dur===undefined?100:it.dur)+'%;background:'+((it.dur===undefined?100:it.dur)<=0?'#f44':'#4c8')+'"></b></u>'}<small>${d.n}${(it.lv|0)?' +'+it.lv:''}</small></div>`}
function rInv(){$('tt').style.display='none';const s=stats();let h='';
for(const k of SL){const it=S.eq[k],lk=!unl(k),L=SLB[k];h+=`<div class="sl${lk?' lk':''}" data-s="${k}" style="left:${SP[k][0]}px;top:${SP[k][1]}px">${lk?'<img class="ic" src="'+sico('lock')+'">':it?ih(it):'<img class="ic" src="'+sico(SK[k])+'">'}<em>${L[1]}${lk&&L[2]?'<br>'+L[2]:''}</em></div>`}for(const k in {}){const lost=0,lk=0,it=0;h+=`<div class="sl${lk||(lost&&!it)?' lk':''}" data-s="${k}" style="left:${SP[k][0]}px;top:${SP[k][1]}px">${lk?'🔒':it?ih(it):lost?'✖':k[0]=='p'?'':'<span style="text-align:center;font-size:20px">'+(k[0]=='a'?'💪':'🦵')+'<br><small style="font-size:8px">своя</small></span>'}</div>`}
$('doll').innerHTML=SVG+h;
const so=S.sort;const arr=S.store.slice().sort((a,b)=>so=='cost'?D[b.id].c-D[a.id].c:so=='name'?D[a.id].n.localeCompare(D[b.id].n):D[a.id].t.localeCompare(D[b.id].t)||D[a.id].r-D[b.id].r);
$('store').innerHTML=arr.map(ih).join('')||'<span style="color:#456">пусто</span>';
let r=`<h3>СВЯЗЬ</h3>${s.cost} / ${s.link}<div id="bar"><b style="width:${Math.min(100,s.cost/Math.max(1,s.link)*100)}%;background:${s.over?'#f52':'#3cf'}"></b></div>`;
r+=s.over?`<div style="color:#f84">ПЕРЕГРУЗ: вы получаете урон ×${(1+.5*s.over).toFixed(1)}, тело дымится и взрывается</div>`:'<div style="color:#6a8">Связь стабильна</div>';
r+='<p style="color:#789">Импланты ставятся только в капсуле. Свои руки и ноги можно снять, но простые модули вешаются и на родные. Каждая ячейка подписана частью тела. Чтобы поставить руку/ногу целиком, родную замени (она уйдёт на склад). Вне капсулы ампутация = урон и кровотечение. Скрытые свойства проявляются после ~15 сек ношения.</p>';
{r+='<h3>ОТРЕЗАТЬ КОНЕЧНОСТЬ</h3><div style="color:#789;margin-bottom:4px">Родную конечность можно снять: она ляжет на склад, а на её место встанет рука/нога целиком. '+(cap?'В капсуле — без боли.':'<span style="color:#f55">Вне капсулы — урон и кровотечение!</span>')+'</div>';
for(const[k,l]of[['arm1','левую руку'],['arm2','правую руку'],['leg1','левую ногу'],['leg2','правую ногу']]){if(S.eq[k]&&D[S.eq[k].id].nat)r+=`<button data-sac="${k}">Отрезать ${l}</button>`}}
r+='<h3>МОЗГ</h3><div style="color:#789;margin-bottom:4px">Операция необратима: −3 к макс. Связи, +1 нейро-слот (до 2). Сейчас: '+S.brain+'/2.'+(cap?'':' Только в капсуле.')+'</div>'+(cap&&S.brain<2?'<button data-brain="1" style="color:#f88">Удалить часть мозга</button>':'');r+='<div id="tip"></div><button data-close="1" style="margin-top:8px">'+(cap?'Выйти из капсулы (E)':'Закрыть (Tab)')+'</button>';$('rp').innerHTML=r}
const note=t=>{const e=$('tip');if(e)e.textContent=t};
function find(u){let i=S.store.find(x=>x.u==u);if(i)return['store',i];for(const k in S.eq)if(S.eq[k].u==u)return[k,S.eq[k]]}
function ok(it,k){return D[it.id].t==SK[k]&&unl(k)}
function hitFx(){const v=$('inv');v.classList.remove('hit');void v.offsetWidth;v.classList.add('hit')}
function mv(u,dst){const f=find(u);if(!f)return;const[src,it]=f;if(src==dst)return;
if(dst!='store'&&!ok(it,dst)){note('Не подходит: у каждой части тела свои импланты (см. подписи). Мозг — после операции, модули — если есть конечность.');return}
const amp=!cap&&dst=='store'&&src!='store'&&D[it.id].nat;if(!cap&&!amp&&(src!='store'||dst!='store')){note('Импланты и конечности ставятся только в синей капсуле (отрезать можно где угодно)');return}if(amp){hitFx();pl.hp=Math.max(1,pl.hp-20);pl.bleed=8;shake=6;burst(pl.x,pl.y-12,24,'#b11',90);rumble(.8,300)}
const old=dst!='store'?S.eq[dst]:null;if(src=='store')S.store=S.store.filter(i=>i!=it);else delete S.eq[src];
if(dst=='store')S.store.push(it);else{if(old)S.store.push(old);S.eq[dst]=it}for(const k of SL)if(S.eq[k]&&!unl(k)){S.store.push(S.eq[k]);delete S.eq[k]}sel=0;rInv()}
function openInv(c){cap=c;if(c)doorA=1.57;$('inv').hidden=false;sel=0;rInv()}
function closeInv(){$('inv').hidden=true;$('cur').style.display='none';if(cap){doorA=1.57;st='cout';ct=0;burst(Zn.cap,205,60,'#fff',80,-80,1.2);shake=4;cap=0}else st='play'}
const inv=$('inv');
inv.ondragstart=e=>{const i=e.target.closest('.it');if(i)e.dataTransfer.setData('text',i.dataset.u)};
inv.ondragover=e=>e.preventDefault();
inv.ondrop=e=>{e.preventDefault();const u=e.dataTransfer.getData('text');if(!u)return;const s=e.target.closest('[data-s]');if(s)mv(+u,s.dataset.s);else if(e.target.closest('.pn'))mv(+u,'store')};
inv.onclick=e=>{const t=e.target,b=t.closest('button'),i=t.closest('.it'),s=t.closest('[data-s]');
if(b){if(b.dataset.sort){S.sort=b.dataset.sort;rInv()}else if(b.dataset.close)closeInv();else if(b.dataset.brain){if(cap&&S.brain<2){S.brain++;hitFx();rInv();note('Часть мозга удалена: Связь −3, открыт нейро-слот.')}}else if(b.dataset.sac){const k=b.dataset.sac;if(S.eq[k])mv(S.eq[k].u,'store');if(0){pl.hp=Math.max(1,pl.hp-20);pl.bleed=8;shake=6;burst(pl.x,pl.y-12,24,'#b11',90);rumble(.8,300)}rInv();note(cap?'Конечность снята и лежит на складе.':'Отрезано! Кровотечение и урон.')}return}
if(sel&&s){mv(sel,s.dataset.s);return}
if(i){sel=sel==+i.dataset.u?0:+i.dataset.u;rInv();return}
if(sel&&t.closest('#store')){mv(sel,'store')}};
const O={shake:1,vig:1,dz:.25,cw:26,zoom:1,diff:1};let mode='kb',mx=0,my=0,RX=0,RY=0,atkReq=null,TA={x:0,y:0,on:0},TM={x:0,y:0},AIM={x:1,y:0},started=0,skipP=0,gpOn='',gpTxt='',AX=0,AY=0,cx0=400,cy0=300;const gp={},GM=[[0,'Space'],[2,'KeyJ'],[7,'KeyJ'],[1,'KeyK'],[5,'KeyK'],[3,'KeyE'],[4,'Tab'],[8,'Tab'],[9,'Escape'],[6,'KeyL'],[10,'KeyQ'],[11,'KeyR']];
function play(){$('menu').hidden=true;skipP=1;if(!started){started=1;startStory();return}st='play'}
function pause(){st='menu';$('menu').hidden=false;$('bp').textContent='Продолжить';$('ba').hidden=!(zone==1||zone==2||zone==4||zone==5||zone==6);$('bl').hidden=true;$('set').hidden=true;$('modes').hidden=true}
function rumble(m,ms){for(const p of(navigator.getGamepads?navigator.getGamepads():[]))if(p&&p.vibrationActuator&&p.vibrationActuator.playEffect)p.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:m,weakMagnitude:m}).catch(()=>{})}
function setK(c,v,id){if(v&&!gp[id]){P[c]=1;K[c]=1}else if(!v&&gp[id])K[c]=0;gp[id]=v}
function pollPad(){const ps=navigator.getGamepads?navigator.getGamepads():[];let any=0,ax=0,ay=0;
for(const p of ps){if(!p||!p.connected)continue;any=1;gpOn=/054c|dualsense|dualshock|playstation|wireless controller/i.test(p.id)?'PlayStation':'Xbox';const B=i=>p.buttons[i]&&p.buttons[i].pressed,x=p.axes[0]||0,y=p.axes[1]||0;
ax=Math.abs(x)>O.dz?x:(B(15)?1:0)-(B(14)?1:0);ay=Math.abs(y)>O.dz?y:(B(13)?1:0)-(B(12)?1:0);RX=Math.abs(p.axes[2]||0)>O.dz?p.axes[2]:0;RY=Math.abs(p.axes[3]||0)>O.dz?p.axes[3]:0;setK('KeyA',ax<-.3,'L');setK('KeyD',ax>.3,'R');
for(const[i,c]of GM){const b=!!B(i);if(st=='menu'&&b&&!gp['b'+i]&&(i==0||i==9))play();setK(st=='inv'||st=='ui'?(i==1?'Escape':c):c,b,'b'+i)}break}
AX=ax;AY=ay;if(!any){gpOn='';RX=RY=0}const t=any?'Геймпад: '+gpOn:'Геймпад не найден (нажми любую кнопку)';if(t!=gpTxt){gpTxt=t;$('gpi').textContent=t}}
function padCursor(){const c=$('cur');if(!gpOn){c.style.display='none';return}c.style.display='block';cx0=clamp(cx0+AX*520*dt,0,innerWidth-1);cy0=clamp(cy0+AY*520*dt,0,innerHeight-1);c.style.left=cx0+'px';c.style.top=cy0+'px';const e=document.elementFromPoint(cx0,cy0);if(e){e.dispatchEvent(new MouseEvent('mouseover',{bubbles:true,clientX:cx0,clientY:cy0}));e.dispatchEvent(new MouseEvent('mousemove',{bubbles:true,clientX:cx0,clientY:cy0}));if(P.Space)e.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:cx0,clientY:cy0}))}}
function setMode(v){mode=v;$('o4').value=v;if(v=='touch')say('Сенсор: левый стик — ход (вверх — прыжок); правым: тап — удар по ближайшему врагу, направь и отпусти — удар в эту сторону',5)}
function stick(el,kn,cb){let id=null;const mv=e=>{const r=el.getBoundingClientRect();let dx=(e.clientX-r.left-r.width/2)/65,dy=(e.clientY-r.top-r.height/2)/65;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}kn.style.transform='translate('+dx*45+'px,'+dy*45+'px)';cb(dx,dy,1)};
el.onpointerdown=e=>{id=e.pointerId;el.setPointerCapture(id);mv(e)};el.onpointermove=e=>{if(e.pointerId==id)mv(e)};
const up=e=>{if(e.pointerId!=id)return;id=null;kn.style.transform='';cb(0,0,0)};el.onpointerup=up;el.onpointercancel=up}
stick($('jl'),$('kl'),(x,y)=>{TM.x=x;TM.y=y});
stick($('jr'),$('kr'),(x,y,on)=>{if(on){if(!TA.d){TA.d=1;TA.t0=Date.now();TA.mx=0}TA.mx=Math.max(TA.mx,Math.hypot(x,y));TA.x=x;TA.y=y;TA.on=Math.hypot(x,y)>.25}else{if(TA.on)atkReq={x:TA.x,y:TA.y};else if(TA.d&&(Date.now()-TA.t0<400||TA.mx<.25))autoAtk();TA.d=0;TA.on=0}});
$('tbd').onpointerdown=()=>{P.KeyK=1};$('tbe').onpointerdown=()=>{P.KeyE=1};$('tbi').onpointerdown=()=>{P.Tab=1};$('tbm').onpointerdown=()=>{if(st=='play')pause()};
onmousemove=e=>{const r=C.getBoundingClientRect(),sc=Math.min(r.width/W,r.height/H);mx=(e.clientX-r.left-(r.width-W*sc)/2)/sc;my=(e.clientY-r.top-(r.height-H*sc)/2)/sc};
C.onmousedown=e=>{if(st=='end'){if(typeof epNext=='function'&&epNext())return;location.reload();return}if(mode=='kb'&&st=='play'){const c=REVM['Mouse'+e.button];if(c){if(!K[c])P[c]=1;K[c]=1}}};onmouseup=e=>{const c=REVM['Mouse'+e.button];if(c)K[c]=0};C.oncontextmenu=e=>e.preventDefault();
function menuScene(){const t=T,br=Math.sin(t*1.3)*.8;g.save();g.translate(W,0);g.scale(-1,1);g.fillStyle='#070a10';g.fillRect(0,0,W,H);
g.fillStyle='#0e141d';g.fillRect(0,0,120,H);for(let i=0;i<5;i++){g.fillStyle='#090d14';g.fillRect(10+i*20,0,4,H)}
g.fillStyle='#111925';g.fillRect(0,216,W,54);g.fillStyle='#1d2a3b';g.fillRect(0,216,W,2);
const BM=[[265,16,-.42],[208,14,-.30],[182,12,-.27]];for(let i=0;i<3;i++){const[tx,w,sl]=BM[i],a=.11+.05*Math.sin(t*.8+i*2),gr=g.createLinearGradient(0,0,0,216);gr.addColorStop(0,'rgba(170,220,255,'+a*1.2+')');gr.addColorStop(.55,'rgba(170,220,255,'+a*.5+')');gr.addColorStop(1,'rgba(170,220,255,0)');g.fillStyle=gr;g.beginPath();g.moveTo(tx,0);g.lineTo(tx+w,0);g.lineTo(tx+w+sl*216,216);g.lineTo(tx+sl*216,216);g.fill()}g.fillStyle='rgba(170,220,255,.035)';g.beginPath();g.ellipse(150,218,52,7,0,0,7);g.fill();g.fillStyle='rgba(190,230,255,.04)';g.beginPath();g.ellipse(150,217,26,4,0,0,7);g.fill();
for(let i=0;i<40;i++){g.fillStyle='rgba(200,230,255,.3)';g.fillRect((i*53+t*(4+i%4*2))%W,(i*91+t*9)%216,1,1)}g.fillStyle='rgba(0,0,0,.32)';g.fillRect(0,0,W,H);
g.lineCap='round';g.lineJoin='round';
g.strokeStyle='rgba(130,180,230,.5)';g.lineWidth=8;g.beginPath();g.moveTo(136,160+br);g.lineTo(158,186);g.lineTo(174,176);g.stroke();g.strokeStyle='#243142';g.lineWidth=6;g.beginPath();g.moveTo(136,160+br);g.lineTo(158,186);g.lineTo(174,176);g.stroke();g.fillStyle='#8a7562';g.fillRect(172,173,5,5);
g.strokeStyle='rgba(130,180,230,.45)';g.lineWidth=12;g.beginPath();g.moveTo(134,204);g.lineTo(180,178);g.lineTo(198,212);g.stroke();g.strokeStyle='#1e2936';g.lineWidth=10;g.beginPath();g.moveTo(134,204);g.lineTo(180,178);g.lineTo(198,212);g.stroke();
g.strokeStyle='rgba(140,190,240,.65)';g.lineWidth=12;g.beginPath();g.moveTo(132,205);g.lineTo(172,174);g.lineTo(188,212);g.stroke();g.strokeStyle='#2f3d4d';g.lineWidth=10;g.beginPath();g.moveTo(132,205);g.lineTo(172,174);g.lineTo(188,212);g.stroke();
g.fillStyle='#1a1e25';g.fillRect(182,210,14,5);g.fillRect(194,210,14,5);
g.fillStyle='rgba(140,190,240,.55)';g.fillRect(120,151+br,24,56-br);g.fillStyle='#303d4d';g.fillRect(121,152+br,22,54-br);g.fillStyle='#232e3b';g.fillRect(121,196,22,10);
g.fillStyle='rgba(140,190,240,.55)';g.beginPath();g.arc(139,146+br,10,0,7);g.fill();g.fillStyle='#8a7562';g.beginPath();g.arc(139,146+br,9,0,7);g.fill();g.fillStyle='rgba(93,255,138,.28)';g.beginPath();g.arc(141,149+br,6,0,7);g.fill();g.fillStyle='#5dff8a';g.fillRect(142,148+br,2,1.5);g.fillRect(137,149+br,2,1.5);
g.fillStyle='rgba(140,190,240,.6)';g.beginPath();g.arc(136,158+br,7,0,7);g.fill();g.fillStyle='#303d4d';g.beginPath();g.arc(136,158+br,6,0,7);g.fill();g.fillStyle='rgba(140,190,240,.5)';g.fillRect(130,155+br,11,11);g.fillStyle='#303d4d';g.fillRect(131,156+br,9,9);g.fillStyle='#d4d5cb';g.fillRect(131,164+br,9,13);g.fillStyle='#9a9c92';for(let i=0;i<4;i++)g.fillRect(131,166+br+i*3,9,1);g.lineCap='butt';g.restore()}
