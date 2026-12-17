/* anim.js — hero and enemy animation: steps, lean, jump/landing, dash, strike, scarf (shows facing direction) */
const AN={ph:0,gr:1,land:0,vyp:0,sc:[0,0,0,0,0]};
function animUpd(){if(pl.gr)AN.ph+=Math.abs(pl.vx)*dt*.085;if(!pl.gr)AN.vyp=pl.vy;if(pl.gr&&!AN.gr&&AN.vyp>200){AN.land=.16;burst(pl.x,pl.y,4,'#789',40)}AN.gr=pl.gr;AN.land=Math.max(0,AN.land-dt)}
function heroDraw(){animUpd();const E=S.eq,sk=COS[S.skin],f=pl.face,blink=pl.inv>0&&Math.floor(T*25)%2;if(blink)return;
const lc=k=>E[k]&&D[E[k].id].r?RC[D[E[k].id].r]:(k[0]=='a'?sk.a:'#15151a'),
 spd=Math.abs(pl.vx),mv=pl.gr&&spd>20,air=!pl.gr,dash=pl.dash>0,atk=pl.sw>0,rise=air&&pl.vy<0,
 sw=Math.sin(AN.ph),cs=Math.cos(AN.ph),lq=AN.land/.16,
 bob=mv?-Math.abs(sw)*1.3:Math.sin(T*2.4)*.45,
 sy=dash?.92:air?(rise?1.07:1.03):1-.2*lq,sx=dash?1.22:air?(rise?.94:.97):1+.14*lq,
 lean=clamp(pl.vx*f/220,-.12,.2)+(atk?.08:0);
g.save();g.translate(Math.round(pl.x-cam),Math.round(pl.y));g.scale(f*1.5*sx,1.5*sy);g.transform(1,0,-lean,1,0,0);
const rc=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
// legs: thigh + shin, foot lift while walking
const leg=(k,xb,ph)=>{if(!E[k])return;let off=0,lift=0,h=0;if(mv){off=Math.sin(AN.ph+ph)*3.2;lift=Math.max(0,Math.cos(AN.ph+ph))*2.2}
 else if(air){off=ph?(rise?2.2:2.8):(rise?-1.2:-2.6);lift=rise?(ph?2.6:2.2):0;h=0}
 const c=lc(k);rc(xb+off*.4,-7-bob*.5,3,4,c);rc(xb+off,-3-lift,3,3+lift*.5,c);rc(xb+off+(ph?0:-.5),-1-lift,4.5,1.6,'#08080a')};
leg('leg1',-3.6,0);
// scarf (tail) — always visible behind the hero
const sp=Math.min(1,spd/160),by=-17+bob;g.fillStyle='#c8403a';
for(let i=0;i<5;i++){const ln=2.4+sp*2.4,wv=Math.sin(T*10-i*.95)*(.8+sp*1.3),dr=air&&pl.vy>0?-i*.7:i*.5+(mv?0:i*.35);rc(-3.5-i*ln,by+wv+dr,ln+.6,2.2-i*.25,i%2?'#a53230':'#c8403a')}
// back arm
const arm=(k,sx0,front)=>{if(!E[k])return;const c=lc(k);let a=0,len=7;
 if(mv)a=Math.sin(AN.ph+(front?Math.PI:0))*.7;else if(air)a=front?(rise?-2.6:-1.2):(rise?2.7:1.4);else a=Math.sin(T*2.2+(front?1:0))*.07;
 if(front&&atk){const ax=AIM.x*f,ay=AIM.y;a=Math.atan2(-ax,ay);len=9+5*(pl.rch||0)}
 g.save();g.translate(sx0,-14+bob);g.rotate(a);rc(-1.5,0,3,len,c);rc(-1.5,len-1.5,3,1.5,'#e8cdb0');g.restore()};
arm('arm1',-4.5,0);
// torso
rc(-4,-15+bob,8,8,sk.t);if(!S.skin){rc(-4,-14+bob,3,3,'#2f3a26');rc(1,-12+bob,3,3,'#6b6a45');rc(-1,-15+bob,2,2,'#2a2f22')}rc(-4,-9+bob,8,2,'#16161a');
// head: dark back of the head, face and bright visor in front — facing direction is obvious at a glance
const hy=-21+bob+(mv?Math.sin(AN.ph*2)*.3:0);rc(-3,hy,6,6,'#e8cdb0');rc(-3,hy,2.5,6,'#2a2f22');rc(-3,hy,6,1.4,'#2a2f22');rc(-1,hy+2,5,2,'rgba(93,255,138,.25)');rc(1.5,hy+2.2,2.2,1.6,'#5dff8a');rc(3.6,hy+3.3,.9,1.1,'#d6b896');
leg('leg2',.4,Math.PI);
arm('arm2',4.2,1);
// dash speed lines
if(dash){g.fillStyle='rgba(140,210,255,.5)';for(let i=0;i<4;i++)g.fillRect(-9-i*5,-18+i*3.5,6+i*2,1)}
// implant indicators above the head
let n=0;for(const k in E)if(k.length!=4){rc(-6+n*3,-24+(n%2)+bob,2,2,RC[D[E[k].id].r]);n++}
g.restore()}
/* ---- enemies: step cycle, sway, windup/dash/stun ---- */
function enemyAnim(e,c,f){const dx=e.lx===undefined?0:e.x-e.lx;e.lx=e.x;e.ph=(e.ph||0)+Math.abs(dx)*.3;const mv=Math.abs(dx)>.04&&!(e.stun>0),sw=mv?Math.sin(e.ph):0,lf=mv?Math.max(0,Math.cos(e.ph))*1.6:0,lf2=mv?Math.max(0,-Math.cos(e.ph))*1.6:0,
 bob=mv?-Math.abs(sw)*1.2:Math.sin(T*2+e.x0)*.4,cr=e.st=='wind'?2.5:0,fw=e.st=='dash'?f*3:0,wob=e.stun>0?Math.sin(T*30)*1.2:0,
 x=e.x+fw+wob,y=e.y+cr;
R(x-5+sw*2.2,y-8-lf,3,8+lf,c);R(x+2-sw*2.2,y-8-lf2,3,8+lf2,c);R(x-5+sw*2.2,y-1-lf,4,1.5,'#111');R(x+2-sw*2.2,y-1-lf2,4,1.5,'#111');
if(e.t!='j')R(x-1-f*6,y-16+bob,2,7+Math.abs(sw)*1.5,c);else R(x-8,y-16+bob,3,9,'#432');
R(x-6,y-18+bob,12,11,c);R(x-6,y-9+bob,12,2,'rgba(0,0,0,.35)');
R(x-3,y-23+bob,7,6,e.t=='j'?'#544':'#a55');R(x+f*2,y-21+bob,3,2,'#ff4');R(x-3-f*0,y-23+bob,7,1.2,'rgba(0,0,0,.35)');
R(x+f*5-1,y-16+bob+(mv?-sw*f*1.5:0),2,7,c);
if(e.t=='j'&&Math.random()<.02)burst(e.x,e.y-16,2,'#fe6',40)}
