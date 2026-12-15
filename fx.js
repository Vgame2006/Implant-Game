/* fx.js — экранные эффекты: атмосфера (свет героя, пылинки, красная виньетка при низком HP, вспышка урона), свечение (bloom) и CRT-линии (стили в theme.css) */
const FX={bloom:1,crt:1,atmo:1,nums:1};
try{Object.assign(FX,JSON.parse(localStorage.getItem('implant_fx')||'{}'))}catch(e){}
(()=>{
const bc=document.createElement('canvas'),bx=bc.getContext('2d');
const apply=()=>{document.body.classList.toggle('crt',!!FX.crt);try{localStorage.setItem('implant_fx',JSON.stringify(FX))}catch(e){}};
apply();
const fb=document.getElementById('fxb'),fc=document.getElementById('fxc'),fa=document.getElementById('fxa'),fn=document.getElementById('fxn');
if(fb&&fc&&fa&&fn){fb.checked=!!FX.bloom;fc.checked=!!FX.crt;fa.checked=!!FX.atmo;fn.checked=FX.nums!==0;
document.getElementById('set').addEventListener('change',e=>{if(e.target==fb)FX.bloom=fb.checked?1:0;else if(e.target==fc)FX.crt=fc.checked?1:0;else if(e.target==fa)FX.atmo=fa.checked?1:0;else if(e.target==fn)FX.nums=fn.checked?1:0;else return;apply()})}
const DU=[];for(let i=0;i<46;i++)DU.push({x:Math.random()*480,y:Math.random()*270,z:.2+Math.random()*.8,v:3+Math.random()*10,ph:Math.random()*6});
let lhp=-1,flash=0;
function atmo(){if(st!='play'&&st!='dead')return;const W0=C.width,H0=C.height;
if(lhp>pl.hp+.5)flash=1;lhp=pl.hp;flash=Math.max(0,flash-dt*3.5);
g.save();
if(st=='play'){const x=CPX(pl.x),y=CPY(pl.y-17),r=g.createRadialGradient(x,y,2,x,y,95);r.addColorStop(0,'rgba(120,255,170,.16)');r.addColorStop(1,'rgba(120,255,170,0)');g.globalCompositeOperation='lighter';g.fillStyle=r;g.fillRect(x-95,y-95,190,190)}
const col=(ML&&zone==4&&THM[ML.th])?THM[ML.th].acc:'#9cf';
g.globalCompositeOperation='lighter';g.fillStyle=col;
for(const p of DU){p.y-=p.v*dt;if(p.y<-2)p.y=H0+2;const x=((p.x-cam*p.z)%W0+W0)%W0,s=p.z>.6?2:1;g.globalAlpha=.1+.2*Math.pow(Math.sin(T*1.5+p.ph),2)*p.z;g.fillRect(x|0,p.y|0,s,s)}
g.globalAlpha=1;g.globalCompositeOperation='source-over';
const hf=pl.hp/pl.mh;if(hf<.35&&st=='play'){const a=(.35-hf)*1.1*(.6+.4*Math.sin(T*6)),v=g.createRadialGradient(W0/2,H0/2,H0*.3,W0/2,H0/2,H0*.85);v.addColorStop(0,'rgba(200,0,20,0)');v.addColorStop(1,'rgba(200,0,20,'+a+')');g.fillStyle=v;g.fillRect(0,0,W0,H0)}
if(flash>0){g.fillStyle='rgba(255,60,60,'+flash*.28+')';g.fillRect(0,0,W0,H0)}
g.restore()}
const d0=draw;
draw=function(){d0.apply(this,arguments);if(FX.atmo)atmo();if(!FX.bloom)return;
const w=C.width>>2,h=C.height>>2;if(bc.width!=w){bc.width=w;bc.height=h}
bx.globalCompositeOperation='copy';bx.drawImage(C,0,0,w,h);
bx.globalCompositeOperation='multiply';bx.drawImage(bc,0,0);bx.drawImage(bc,0,0);
g.save();g.globalCompositeOperation='screen';g.globalAlpha=.9;g.imageSmoothingEnabled=true;g.drawImage(bc,0,0,C.width,C.height);g.restore()};
})();
