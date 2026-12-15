/* vfx.js — визуальные эффекты: тени, пыль от шагов, искры ударов, кольца взрывов, шлейф рывка */
let RG=[],TRL=[],stT=0;
function gndY(x,y){let b=230;for(const p of Zn.pl||[])if(x>=p[0]&&x<=p[0]+p[2]&&p[1]>=y-3&&p[1]<b)b=p[1];if(zone==4&&ML&&ML.stair){const s=ML.stair;if(x>=s.x1&&s.top>=y-3&&s.top<b)b=s.top}return b}
function vfxShadows(){const sh=(x,y,w,a)=>{g.fillStyle='rgba(0,0,0,'+a+')';g.beginPath();g.ellipse(Math.round(x-cam),Math.round(y),w,w*.28,0,0,7);g.fill()};
 for(const q of TRL){g.globalAlpha=Math.max(0,q.t/.22)*.45;R(q.x-4,q.y-17,8,15,'#5cf');R(q.x-3,q.y-23,6,6,'#9ef');R(q.x-4,q.y-8,3,8,'#5cf');R(q.x+1,q.y-8,3,8,'#5cf');g.globalAlpha=1}
 if(st!='inv'&&st!='cout'){const gy=gndY(pl.x,pl.y),h=gy-pl.y;sh(pl.x,gy+1,Math.max(4,10-h/16),Math.max(.12,.4-h/260))}
 for(const e of en){if(e.t=='g'||e.t=='k'||e.t=='t')continue;const fl=e.t=='d'||(e.t=='B'&&(e.k=='sentinel'||e.k=='surgeon')),gy=fl?230:gndY(e.x,e.y),h=Math.max(0,gy-e.y),w=(e.t=='B'?14+(e.rb||0):7+(e.cu&&e.t!='m'?1:0))-h/30;sh(e.x,gy+1,Math.max(3,w),Math.max(.1,.38-h/300))}}
const u4=upd;upd=function(){const r=u4.apply(this,arguments);try{vfxUpd()}catch(e){}return r};
function vfxUpd(){if(st!='play')return;
 for(const q of TRL)q.t-=dt;TRL=TRL.filter(q=>q.t>0);if(pl.dash>0)TRL.push({x:pl.x,y:pl.y,t:.22});
 if(pl.gr&&Math.abs(pl.vx)>70){stT-=dt;if(stT<=0){stT=.16;fx.push({x:pl.x-pl.face*3,y:pl.y-1,vx:-pl.face*rnd(5,24),vy:-rnd(6,26),l:.4,c:'rgba(150,170,190,.55)',g:22})}}
 for(const r of RG)r.a+=dt;RG=RG.filter(r=>r.a<r.l)}
function ring(x,y,r,c,l){RG.push({x,y,r,c,a:0,l:l||.4})}
{const he=hitE,ke=killE,ex=explode;
hitE=function(e,d){const r=he.apply(this,arguments);if(!e.noh)for(let i=0;i<5;i++)fx.push({x:e.x,y:e.y-14,vx:pl.face*rnd(30,170)+rnd(-30,30),vy:rnd(-100,10),l:rnd(.15,.3),c:i%2?'#ffe9a0':'#fff',g:220});return r};
killE=function(e){ring(e.x,e.y-12,e.t=='B'?60:26,e.t=='B'?'255,220,140':'255,150,120',e.t=='B'?.6:.35);if(e.t=='B')ring(e.x,e.y-12,90,'255,255,255',.8);return ke.apply(this,arguments)};
explode=function(x,y,r){ring(x,y,r+8,'255,190,90',.35);return ex.apply(this,arguments)}}
const dr2=draw;draw=function(){dr2.apply(this,arguments);try{if(!RG.length||st=='menu'||st=='story'||st=='ride'||st=='end')return;g.save();for(const r of RG){const k=r.a/r.l;g.strokeStyle='rgba('+r.c+','+(1-k)*.8+')';g.lineWidth=3*(1-k)+1;g.beginPath();g.arc(CPX(r.x),CPY(r.y),Math.max(1,r.r*k*kz()),0,7);g.stroke()}g.restore()}catch(e){}};
