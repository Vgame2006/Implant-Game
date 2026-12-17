/* polish.js — presentation layer: boot splash, title screen (sparks, eye glint, glitch logo),
   mission title cards, boss nameplates, dialogue frame + dim, "mission complete" banner.
   Visuals only: gameplay and saves are untouched. All text goes through Tr('polish.N'). */
(()=>{
const VER='2.8.0';
const $$=id=>document.getElementById(id);
const c01=v=>v<0?0:v>1?1:v;
const eo=t=>1-Math.pow(1-c01(t),3);
const ACC=['#3cf','#f4a','#fc5','#7fffb0','#ff6a6a'];
let cards=[],bar=0,lastBoss=null,lastAr=null,sparks=[],blink=0;

/* ---------- canvas text ---------- */
function txt(s,x,y,font,col,ls,glow){
  g.save();g.font=font;g.textAlign='center';g.textBaseline='alphabetic';
  try{g.letterSpacing=(ls||0)+'px'}catch(e){}
  if(glow){g.shadowColor=glow;g.shadowBlur=7}
  g.fillStyle=col;g.fillText(s,x+(ls||0)/2,y);g.restore();
}
function fit(s,max,px){return Math.max(9,Math.min(px,Math.floor(max/(s.length*.62))))}

/* ---------- cards ---------- */
function push(c){cards=cards.filter(o=>o.type!=c.type);c.t=0;cards.push(c)}
function drawCard(c){
  const p=c.t/c.d,a=p<.12?p/.12:p>.8?(1-p)/.2:1;if(a<=0)return;
  g.save();
  if(c.type=='mission'||c.type=='clear'){
    const y=c.type=='clear'?54:84,h=c.type=='clear'?68:70;
    const gr=g.createLinearGradient(0,0,W,0);
    gr.addColorStop(0,'rgba(2,5,10,0)');gr.addColorStop(.18,'rgba(2,5,10,.9)');gr.addColorStop(.82,'rgba(2,5,10,.9)');gr.addColorStop(1,'rgba(2,5,10,0)');
    g.globalAlpha=a;g.fillStyle=gr;g.fillRect(0,y,W,h);
    const w=Math.round(W*.6*eo(c.t/.45));g.fillStyle=c.acc;g.fillRect((W-w)/2,y+2,w,1);g.fillRect((W-w)/2,y+h-3,w,1);
    txt(c.n,W/2,y+17,'bold 7px monospace',c.acc,3,c.acc);
    const full=c.name.toUpperCase(),n=Math.ceil(full.length*c01((c.t-.2)/.8)),sz=fit(full,W*.8,18);
    txt(full.slice(0,n),W/2,y+(c.type=='clear'?39:41),'bold '+sz+'px monospace','#eaf7ff',1,c.acc);
    if(c.sub&&c.t>.9){g.globalAlpha=a*c01((c.t-.9)/.5);txt(c.sub,W/2,y+h-(c.type=='clear'?9:12),'7px monospace','#8fb0c8',0)}
  }else if(c.type=='boss'){
    const y=166;g.globalAlpha=a*.85;
    const gr=g.createLinearGradient(0,y-4,0,y+44);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.35,'rgba(0,0,0,.75)');gr.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=gr;g.fillRect(0,y-4,W,48);g.globalAlpha=a;
    const sp=Math.round(14-10*eo(c.t/1.4));
    txt(c.name,W/2,y+22,'bold 17px monospace','#f2f2f2',sp,c.acc);
    const w=Math.round(170*eo(c.t/.6));g.fillStyle=c.acc;g.fillRect((W-w)/2,y+27,w,1);
    if(c.sub)txt(c.sub,W/2,y+38,'7px monospace',c.acc,1);
  }
  g.restore();
}

/* ---------- game event hooks ---------- */
function hook(name,f){try{const o=window[name];if(typeof o!='function')return;window[name]=function(){const r=o.apply(this,arguments);try{f.apply(this,arguments)}catch(e){}return r}}catch(e){}}
hook('goMission',k=>{
  if(typeof k!='string')return;
  if(k[0]=='m'){const i=+k.slice(1),m=MD[i];if(m)push({type:'mission',d:3.8,n:Tr('polish.1',String(i+1).padStart(2,'0')),name:m[0],sub:m[1],acc:i>=13?'#ff6a6a':ACC[i%4]})}
  else if(k=='o0')push({type:'mission',d:3.4,n:Tr('polish.2'),name:Tr('polish.3'),sub:Tr('polish.4'),acc:'#fc5'});
  else if(k[0]=='o')push({type:'mission',d:3.4,n:Tr('polish.2'),name:Tr('polish.5'),sub:Tr('polish.6'),acc:'#fc5'});
  else if(k[0]=='r')push({type:'mission',d:3.4,n:Tr('polish.7'),name:Tr('polish.8'),sub:Tr('polish.9'),acc:'#7fffb0'});
});
hook('back',(msg)=>{
  if(typeof msg!='string'||msg==Tr('system.32')||msg==Tr('engine.16'))return;
  const i=msg.indexOf(':');
  push({type:'clear',d:3.6,n:Tr('polish.11'),name:msg==Tr('missions.2')?msg:Tr('polish.10'),sub:i>0?msg.slice(i+1).trim():'',acc:'#7fffb0'});
});

/* ---------- boot splash ---------- */
function splash(){
  let skip=false;try{skip=(navigator.webdriver&&!/[?&]splash/.test(location.search))||/nosplash/.test(location.search)||sessionStorage.getItem('implant_boot')}catch(e){}
  if(skip)return;try{sessionStorage.setItem('implant_boot','1')}catch(e){}
  const d=document.createElement('div');d.id='boot';
  const imp=typeof D=='object'?Object.keys(D).length:0;
  d.innerHTML='<div class="bi"><div class="bl">'+Tr('html.5')+'</div><div class="bs">'+Tr('html.6')+'</div><div class="bb"><i></i></div><pre class="bt"></pre><div class="bk">'+Tr('polish.19')+'</div></div>';
  document.body.appendChild(d);
  const lines=[Tr('polish.20'),Tr('polish.21',imp),Tr('polish.22'),Tr('polish.23'),Tr('polish.24')];
  const pre=d.querySelector('.bt');let n=0;
  const iv=setInterval(()=>{if(n<lines.length)pre.textContent+=(n?'\n':'')+lines[n++]},260);
  const done=()=>{clearInterval(iv);removeEventListener('keydown',done,true);removeEventListener('pointerdown',done,true);d.classList.add('out');setTimeout(()=>d.remove(),700)};
  setTimeout(done,2300);addEventListener('keydown',done,true);addEventListener('pointerdown',done,true);
}

/* ---------- title menu ---------- */
function menuDom(){
  const m=$$('menu'),h=m&&m.querySelector('h1');if(!h)return;
  h.setAttribute('data-t',h.textContent);
  if(!$$('mfoot')){
    const f=document.createElement('div');f.id='mfoot';
    f.innerHTML='<span>'+Tr('polish.25',VER)+'</span><span>'+Tr('polish.26')+'</span>';
    m.appendChild(f);
  }
}
function drawMenuFx(){
  const t=T;
  // hero's eyes: flicker and horizontal glint
  const ex=338,ey=149,pulse=.55+.45*Math.sin(t*2.1);
  blink-=dt;if(blink<-5.5)blink=.22;
  const on=blink>0?.15:1;
  g.save();g.globalCompositeOperation='lighter';
  let r=g.createRadialGradient(ex,ey,0,ex,ey,11);r.addColorStop(0,'rgba(60,255,120,'+(.2*pulse*on)+')');r.addColorStop(1,'rgba(60,255,120,0)');
  g.fillStyle=r;g.fillRect(ex-11,ey-11,22,22);
  const lg=g.createLinearGradient(ex-45,0,ex+45,0);lg.addColorStop(0,'rgba(90,255,150,0)');lg.addColorStop(.5,'rgba(90,255,150,'+(.16*pulse*on)+')');lg.addColorStop(1,'rgba(90,255,150,0)');
  g.fillStyle=lg;g.fillRect(ex-45,ey,90,1);
  // sparks
  if(sparks.length<46&&Math.random()<.4)sparks.push({x:Math.random()*W,y:H+4,vx:-4+Math.random()*8,vy:-(8+Math.random()*22),l:0,L:4+Math.random()*5,c:Math.random()<.35?'255,170,70':'120,200,255'});
  for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.l+=dt;s.x+=(s.vx+Math.sin(t*2+i)*5)*dt;s.y+=s.vy*dt;if(s.l>s.L||s.y<-4){sparks.splice(i,1);continue}
    const a=Math.sin(Math.PI*s.l/s.L)*.55;g.fillStyle='rgba('+s.c+','+a+')';g.fillRect(s.x|0,s.y|0,i%5?1:2,i%5?1:2)}
  // slow light sweep
  const sx=((t*38)%(W+160))-80,sg=g.createLinearGradient(sx-50,0,sx+50,0);
  sg.addColorStop(0,'rgba(120,200,255,0)');sg.addColorStop(.5,'rgba(120,200,255,.045)');sg.addColorStop(1,'rgba(120,200,255,0)');
  g.fillStyle=sg;g.fillRect(0,0,W,H);
  g.restore();
  // vignette
  const v=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');
  g.fillStyle=v;g.fillRect(0,0,W,H);
}

/* ---------- main draw pass ---------- */
const d0=draw;
draw=function(){
  d0.apply(this,arguments);
  try{
    if(st=='menu'){drawMenuFx();return}
    const live=st=='play'||st=='talk'||st=='dead';
    // boss nameplates
    if(zone==2&&boss&&boss!==lastBoss){lastBoss=boss;push({type:'boss',d:3,name:Tr('polish.12'),sub:Tr('polish.13'),acc:'#d8f'})}
    if(!boss)lastBoss=null;
    if(zone==6&&AR&&AR!==lastAr){lastAr=AR;const b=MBD[AR.k],S2={dozer:Tr('polish.14'),surgeon:Tr('polish.15'),sentinel:Tr('polish.16'),hunter:Tr('polish.17')};
      if(b)push({type:'boss',d:3,name:b.n,sub:S2[AR.k]||'',acc:b.acc})}
    if(zone!=6)lastAr=null;
    // frame and dim in dialogues
    const tg=(st=='talk'||st=='cut')?1:0;bar+=(tg-bar)*Math.min(1,dt*7);
    if(bar>.01){g.fillStyle='rgba(0,0,0,'+.28*bar+')';g.fillRect(0,0,W,H);const h=Math.round(5*bar);g.fillStyle='#000';g.fillRect(0,0,W,h);g.fillRect(0,H-h,W,h);g.fillStyle='rgba(60,200,255,.4)';g.fillRect(0,h,W,1);g.fillRect(0,H-h-1,W,1)}
    // cards
    for(const c of cards){if(live)c.t+=dt;drawCard(c)}
    cards=cards.filter(c=>c.t<c.d);
  }catch(e){}
};

splash();menuDom();
})();
