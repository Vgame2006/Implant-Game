/* walks — walks with the crew (2.4.0): calls, camera angles, passersby, conversations */
const WB=[Tr('walks.1'),Tr('walks.2'),Tr('walks.3'),Tr('walks.4'),Tr('walks.5'),Tr('walks.6'),Tr('walks.7'),Tr('walks.8'),Tr('walks.9'),Tr('walks.10')];
const WPAL=[{t:'#6a8bd1',p:'#33384a',s:'#d9a87c',h:'#2a1a12',e:'#5df'},{t:'#9a6ad1',p:'#2a2a3a',s:'#c58f6a',h:'#111',e:'#f5a'},{t:'#d19a6a',p:'#3a3328',s:'#e8cdb0',h:'#7a5a2a',e:'#fd5'},{t:'#5ac08a',p:'#243a30',s:'#a97c5a',h:'#1a1210',e:'#5fd'},{t:'#c85a5a',p:'#2a2f3a',s:'#d9b896',h:'#d9d9d9',e:'#f85'},{t:'#8a9aa8',p:'#202833',s:'#cfa98a',h:'#3a2a1a',e:'#9cf'}];
const WC={hero:{t:'#4a5a3a',p:'#17171c',s:'#e8cdb0',h:'#e8cdb0',e:'#5dff8a',g:1},[Tr('base.21')]:{t:'#c0272d',p:'#2748a0',s:'#d9a87c',h:'#a31f25',e:'#d4dbe3'},[Tr('base.29')]:{t:'#c9742b',p:'#33384a',s:'#c58f6a',h:'#4a2f1d',e:'#f0c040'},[Tr('base.37')]:{t:'#e8eef2',p:'#2b3a55',s:'#d9b896',h:'#1a1a22',e:'#35e0ff'},[Tr('base.45')]:{t:'#2a2a38',p:'#1a1a24',s:'#cfa98a',h:'#101018',e:'#b080ff'},[Tr('epilogue.16')]:{t:'#3b5a4a',p:'#2a2f3a',s:'#a97c5a',h:'#1a1210',e:'#ffd070'}};
let WK=null;
const wl=a=>a.map(x=>typeof x=='string'?{s:x.split('|')[0],t:x.slice(x.indexOf('|')+1)}:x),wc=(...o)=>({c:o});
/* figure by palette: s — scale, fl — flip, w — step, im — implant (1 arm, 2 leg, 3 eye), bk — from behind, mo — mouth (0/1) */
function wf(x,y,o,s,fl,w,im,bk,mo){const bob=w?Math.sin(T*10+x)*1.2:0,sw=w?Math.sin(T*10+x)*3:0;g.save();g.translate(x,y);g.scale(s*fl,s);g.fillStyle=o.p;g.fillRect(-4-sw*.5,-9,3,9);g.fillRect(1+sw*.5,-9,3,9);g.fillStyle='#0c0c10';g.fillRect(-5-sw*.5,-1,5,2);g.fillRect(1+sw*.5,-1,5,2);g.fillStyle=o.t;g.fillRect(-5,-19+bob,10,11);g.fillRect(-7,-18+bob,3,9);g.fillRect(4,-18+bob,3,9);g.fillStyle=o.s;g.fillRect(-7,-9+bob,3,2);g.fillRect(4,-9+bob,3,2);g.fillRect(-3,-26+bob,6,7);
if(im==1){g.fillStyle='#9aa7b8';g.fillRect(4,-18+bob,3,9);g.fillStyle=o.e;g.fillRect(5,-14+bob,1,3)}if(im==2){g.fillStyle='#9aa7b8';g.fillRect(1+sw*.5,-9,3,9)}
if(bk){g.fillStyle=o.h;g.fillRect(-3,-26+bob,6,7)}else{g.fillStyle=o.h;g.fillRect(-4,-28+bob,8,3);g.fillStyle=(o.g||im==3)?o.e:'#1a1a22';g.fillRect(-2,-23+bob,2,1.5);g.fillRect(1,-23+bob,2,1.5);if(mo!=null){g.fillStyle='#5a2a26';g.fillRect(-1,-21+bob,3,mo?2:1)}}g.restore()}
function wbub(x,y,s){g.font='7px monospace';const w=g.measureText(s).width+8;x=Math.max(w/2+2,Math.min(W-w/2-2,x));g.fillStyle='rgba(8,12,22,.88)';g.fillRect(x-w/2,y-10,w,11);g.fillStyle='#dfe8f5';g.textAlign='center';g.fillText(s,x,y-2);g.textAlign='left'}
const wbb=b=>{if(b)wbub(b.x,b.y,b.s)};
function wkP(n,sd){const a=[],r=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<n;i++)a.push({u:r(),sp:.6+r()*.8,lane:i%3,o:WPAL[(r()*WPAL.length)|0],im:(r()*4)|0,ln:i%2?WB[(r()*WB.length)|0]:null,ph:r()*6});return a}
function wsky(K){const sg=g.createLinearGradient(0,0,0,H);sg.addColorStop(0,K.pal.sky);sg.addColorStop(1,K.pal.sk2);g.fillStyle=sg;g.fillRect(0,0,W,H)}
const wmo=K=>Math.sin(T*14)>0,wsp=K=>dwho==K.who?1:0,wsh=()=>dwho==Tr('base.182')?1:0;
/* "side" angle: parallax street, walking left to right */
function wSide(K,t){const P=K.pal;wsky(K);for(let L=0;L<2;L++){const sp=L?40:15;for(let i=-1;i<8;i++){const x=i*80-((t*sp)%80),bh=(L?120:90)+((i+8)*37%5)*14;g.fillStyle=L?P.bld:'rgba(0,0,0,.25)';g.fillRect(x,216-bh,70,bh);if(L)for(let j=0;j<5;j++)for(let k=0;k<4;k++)if(((i+8)*j+k*3)%4<2){g.fillStyle=P.acc;g.globalAlpha=.55;g.fillRect(x+8+k*15,216-bh+10+j*20,7,9);g.globalAlpha=1}}}
g.fillStyle='#0a0e15';g.fillRect(0,216,W,120);g.fillStyle=P.acc;g.globalAlpha=.25;g.fillRect(0,216,W,2);g.globalAlpha=1;let bb=null;
K.pl.forEach(p=>{const M=W+120,x=((p.u*M-t*38*p.sp)%M+M)%M-60,y=206+p.lane*10;wf(x,y,p.o,1.3+p.lane*.1,-1,1,p.im);if(p.ln&&x>100&&x<380&&(!bb||Math.abs(x-240)<Math.abs(bb.x-240)))bb={x,y:y-50,s:p.ln}});
wf(175,214,WC.hero,1.5,1,1,0,0,null);wf(228,214,K.o,1.5,1,1,0,0,null);wbb(bb)}
/* "from behind" angle: street recedes into the distance, passersby walk toward us */
function wBack(K,t){const P=K.pal;wsky(K);g.fillStyle=P.bld;g.beginPath();g.moveTo(0,0);g.lineTo(232,92);g.lineTo(232,108);g.lineTo(70,270);g.lineTo(0,270);g.fill();g.beginPath();g.moveTo(W,0);g.lineTo(248,92);g.lineTo(248,108);g.lineTo(W-70,270);g.lineTo(W,270);g.fill();g.fillStyle='#0a0e15';g.beginPath();g.moveTo(232,100);g.lineTo(248,100);g.lineTo(W-70,270);g.lineTo(70,270);g.fill();
for(let i=0;i<10;i++){const q=Math.pow((i/10+t*.03)%1,2),sz=3+q*34,wy=100-q*80;if(i%3){g.fillStyle=P.acc;g.globalAlpha=.6;g.fillRect(232-q*215-sz*.4,wy-sz/2,sz*.5,sz);g.fillRect(248+q*215-sz*.1,wy-sz/2,sz*.5,sz);g.globalAlpha=1}g.fillStyle='rgba(255,230,160,.8)';g.fillRect(232-q*162,108+q*162-sz,2+q*3,sz);g.fillRect(248+q*162,108+q*162-sz,2+q*3,sz)}
let bb=null;K.pl.map(p=>({p,s:(p.u+t*.045*p.sp)%1})).sort((a,b)=>a.s-b.s).forEach(({p,s})=>{const sc=.3+s*1.5,x=240+(p.lane-1)*(18+s*115)+(p.lane==1?(p.ph%2-1)*(14+s*40):0),y=104+s*100;wf(x,y,p.o,sc,1,1,p.im);if(p.ln&&s>.4&&s<.8)bb={x,y:y-sc*30,s:p.ln}});
wf(214,206,WC.hero,1.9,1,1,0,1);wf(264,206,K.o,1.9,1,1,0,1);wbb(bb)}
/* "top-down" angle: hall or rows of stalls, patrons, our pair at a table */
function wTop(K,t){const P=K.pal;g.fillStyle=P.sk2;g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.05)';for(let i=0;i<W;i+=30){g.beginPath();g.moveTo(i,0);g.lineTo(i,H);g.stroke()}for(let j=0;j<H;j+=30){g.beginPath();g.moveTo(0,j);g.lineTo(W,j);g.stroke()}
const sl=K.top=='stalls',tp=(x,y,o,im)=>{g.fillStyle=o.t;g.beginPath();g.ellipse(x,y,7,5,0,0,7);g.fill();g.fillStyle=o.s;g.beginPath();g.arc(x,y,3.5,0,7);g.fill();g.fillStyle=o.h;g.beginPath();g.arc(x,y,3.5,3.4,6.2);g.fill();if(im==1){g.fillStyle=o.e;g.fillRect(x+6,y-1,2,2)}};
[[90,60],[200,50],[330,60],[420,50],[80,200],[340,205],[420,190],[40,125]].forEach(([x,y],i)=>{if(sl){g.fillStyle=i%2?P.acc:'#c0272d';g.fillRect(x-28,y-14,56,28);g.fillStyle='rgba(0,0,0,.28)';for(let k=0;k<4;k++)g.fillRect(x-28+k*14,y-14,7,28)}else{g.fillStyle='#2a1a22';g.beginPath();g.arc(x,y,16,0,7);g.fill();g.fillStyle=P.acc;g.globalAlpha=.5;g.beginPath();g.arc(x,y,5,0,7);g.fill();g.globalAlpha=1;for(let a=0;a<3;a++)tp(x+Math.cos(a*2.1+i)*23,y+Math.sin(a*2.1+i)*23,WPAL[(i+a)%6],a%2)}});
g.fillStyle='#2a1a22';g.beginPath();g.arc(240,140,20,0,7);g.fill();g.fillStyle=P.acc;g.globalAlpha=.55;g.beginPath();g.arc(240,140,6,0,7);g.fill();g.globalAlpha=1;
for(let k=0;k<3;k++){g.fillStyle='rgba(255,255,255,'+(.25-((t*.6+k/3)%1)*.25)+')';g.beginPath();g.arc(240+Math.sin(t+k)*2,140-((t*.6+k/3)%1)*12,3,0,7);g.fill()}
let bb=null;K.pl.forEach((p,i)=>{const x=((p.u*W+t*14*p.sp*(p.lane%2?1:-1))%W+W)%W,y=95+p.lane*40+Math.sin(t*.8+p.ph)*8;tp(x,y,p.o,p.im);if(p.ln&&x>80&&x<400&&(!bb||Math.abs(x-240)<Math.abs(bb.x-240)))bb={x,y:y-8,s:p.ln}});
g.strokeStyle=P.acc;g.globalAlpha=.6;g.beginPath();g.arc(wsh()?213:267,140,9,0,7);g.stroke();g.globalAlpha=1;tp(213,140,WC.hero,0);tp(267,140,K.o,1);wbb(bb)}
/* "rooftop" angle: wide shot of the city, two figures on the edge */
function wRoof(K,t){const P=K.pal;wsky(K);for(let i=0;i<40;i++){g.fillStyle='rgba(255,255,255,'+(.2+.3*Math.sin(t*2+i))+')';g.fillRect((i*97)%W,(i*53)%110,1,1)}
for(let L=0;L<2;L++)for(let i=0;i<14;i++){const x=i*38-L*17,h=60+((i*53+L*29)%7)*14+L*20;g.fillStyle=L?P.bld:'rgba(0,0,0,.35)';g.fillRect(x,200-h+L*10,34,h);for(let j=0;j<h/12;j++)for(let k=0;k<3;k++)if(((i*j+k*5+L)%3)==0){g.fillStyle=L?P.acc:'rgba(255,230,160,.35)';g.globalAlpha=.8;g.fillRect(x+4+k*10,200-h+L*10+4+j*12,5,6);g.globalAlpha=1}}
const tx=(t*30)%(W+100)-50;g.fillStyle=P.acc;g.fillRect(tx,60,40,5);g.globalAlpha=.4;g.fillRect(tx-30,61,30,3);g.globalAlpha=1;g.fillStyle='#0a0e15';g.fillRect(0,214,W,100);g.fillStyle='#141c29';g.fillRect(0,214,W,3);g.fillStyle='#1a2233';g.fillRect(380,150,3,64);g.fillRect(372,160,19,2);
wf(205,216,WC.hero,1.1,1,0,0,1);wf(236,216,K.o,1.1,1,0,0,1);const wi=Math.floor(t/4.5)%WB.length;wbub(60+((wi*83)%360),128,WB[wi])}
/* "close-up" angle: two faces across a table, the speaker opens their mouth */
function wClose(K,t){const P=K.pal;wsky(K);for(let i=0;i<14;i++){g.fillStyle=P.acc;g.globalAlpha=.1+.1*Math.sin(t+i);g.beginPath();g.arc((i*71)%W,40+(i*37)%120,8+(i%4)*6,0,7);g.fill()}g.globalAlpha=1;
wf(150,360,WC.hero,7,1,0,0,0,wsh()?wmo():0);wf(330,360,K.o,7,-1,0,0,0,wsp(K)?wmo():0);g.fillStyle='#160d14';g.fillRect(0,236,W,90);g.fillStyle=P.acc;g.globalAlpha=.7;g.beginPath();g.ellipse(215,238,18,5,0,0,7);g.ellipse(270,240,16,5,0,0,7);g.fill();g.globalAlpha=1}
function walkScene(){const K=WK,off={side:-38,roof:-22,close:-40}[K.cam]||0;g.fillStyle=K.pal.sk2;g.fillRect(0,0,W,H);g.save();g.translate(0,off);({side:wSide,back:wBack,top:wTop,roof:wRoof,close:wClose}[K.cam]||wSide)(K,T);g.restore();if(K.cap&&T-K.c0<4){g.globalAlpha=Math.min(1,4-(T-K.c0));g.font='bold 10px monospace';g.fillStyle='#e8d9a8';g.fillText(K.cap,14,24);g.globalAlpha=1}
g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,0,W,H);if(fade>0){g.fillStyle='rgba(0,0,0,'+fade+')';g.fillRect(0,0,W,H)}}
const wss=storyScene;storyScene=function(){if(pscene=='walk'&&WK){walkScene();return}return wss.apply(this,arguments)};
const wnp=nextP;nextP=function(){const n=SC&&SC[PI];if(n&&n.walk){PI++;wStart(n.walk);return}if(n&&n.cam&&WK){PI++;WK.cam=n.cam;WK.cap=n.cap||'';WK.c0=T;fade=.7;return nextP()}return wnp.apply(this,arguments)};
function wStart(id){const D=WLK[id];if(!D)return;S.trust=S.trust||{};WK={id,who:D.who,o:WC[D.who],pal:D.pal,cam:D.cam,cap:D.cap,c0:T,top:D.top,pl:wkP(9,id.length*7+3)};pscene='walk';st='story';pin=0;SC=D.sc().concat([{do:'end'}]);SCend=()=>{pscene='';WK=null;st='play';$('dlg').hidden=true;S.trust[nk(D.who)]=Math.min(2,(S.trust[nk(D.who)]|0)+1);fade=1;try{s2sync()}catch(e){}say(Tr('walks.11'),3);saveGame()};PI=0;fade=1;nextP()}
/* ---------- walks ---------- */
const WLK={
market:{who:Tr('base.29'),cam:'side',cap:Tr('walks.12'),pal:{sky:'#2a1a0c',sk2:'#14100c',bld:'#1e1610',acc:'#ff9a3a'},top:'stalls',
 call:()=>wl([Tr('walks.13'),wc([Tr('walks.14'),Tr('base.29'),Tr('walks.15')],[Tr('walks.16'),Tr('base.29'),Tr('walks.17')])]),
 sc:()=>wl([Tr('walks.18'),Tr('walks.19'),Tr('walks.20'),{cam:'top',cap:Tr('walks.21')},Tr('walks.22'),Tr('walks.23'),wc([Tr('walks.24'),Tr('base.29'),Tr('walks.25')],[Tr('walks.26'),Tr('walks.27'),Tr('walks.28')]),{cam:'back',cap:Tr('walks.29')},Tr('walks.30')])},
roof:{who:Tr('base.45'),cam:'roof',cap:Tr('walks.31'),pal:{sky:'#050a18',sk2:'#101a30',bld:'#0b1226',acc:'#9fb8ff'},
 call:()=>wl([Tr('walks.32'),wc([Tr('walks.33'),Tr('walks.34'),Tr('walks.35')],[Tr('walks.14'),Tr('walks.34'),Tr('walks.36')])]),
 sc:()=>wl([Tr('walks.37'),Tr('walks.38'),Tr('walks.39'),Tr('walks.40'),{cam:'side',cap:''},Tr('walks.41'),wc([Tr('walks.42'),Tr('base.45'),Tr('walks.43')],[Tr('walks.44'),Tr('base.45'),Tr('walks.45')]),Tr('walks.46')])},
noodle:{who:Tr('base.37'),cam:'top',cap:Tr('walks.47'),pal:{sky:'#24132a',sk2:'#160d1c',bld:'#1c1024',acc:'#ff6a9a'},
 call:()=>wl([Tr('walks.48'),wc([Tr('walks.49'),Tr('base.37'),Tr('walks.50')],[Tr('walks.51'),Tr('base.37'),Tr('walks.52')])]),
 sc:()=>wl([Tr('walks.53'),Tr('walks.54'),Tr('walks.55'),{cam:'close',cap:''},Tr('walks.56'),Tr('walks.57'),wc([Tr('walks.58'),Tr('base.37'),Tr('walks.59')],[Tr('walks.60'),Tr('base.37'),Tr('walks.61')]),Tr('walks.62')])},
quay:{who:Tr('base.21'),cam:'back',cap:Tr('walks.63'),pal:{sky:'#1a2c44',sk2:'#0a1424',bld:'#101c2c',acc:'#66ccff'},
 call:()=>wl([Tr('walks.64'),wc([Tr('epilogue.28'),Tr('base.21'),Tr('walks.65')],[Tr('walks.66'),Tr('base.21'),Tr('walks.67')])]),
 sc:()=>wl([Tr('walks.68'),Tr('walks.69'),Tr('walks.70'),Tr('walks.71'),Tr('walks.72'),wc([Tr('walks.73'),Tr('base.21'),Tr('walks.74')],[Tr('walks.75'),Tr('base.21'),Tr('walks.76')]),{cam:'side',cap:Tr('walks.77')},Tr('walks.78')])},
garden:{who:Tr('epilogue.16'),cam:'side',cap:Tr('walks.79'),pal:{sky:'#1c3a30',sk2:'#0c1a16',bld:'#10241e',acc:'#7fffa0'},if:()=>s2().ch.vega=='spare',
 call:()=>wl([Tr('walks.80'),wc([Tr('walks.81'),Tr('epilogue.16'),Tr('walks.82')],[Tr('walks.83'),Tr('epilogue.16'),Tr('walks.84')])]),
 sc:()=>wl([Tr('walks.85'),Tr('walks.86'),{cam:'close',cap:''},Tr('walks.87'),Tr('walks.88'),Tr('walks.89'),wc([Tr('walks.90'),Tr('epilogue.16'),Tr('walks.91')],[Tr('walks.92'),Tr('walks.93'),Tr('walks.94')]),Tr('walks.95')])}};
const WAT={1:'market',3:'roof',5:'noodle',7:'quay',12:'garden'};
const wx0=s2extra;s2extra=function(i){const r=wx0.apply(this,arguments)||[],id=WAT[i],D=id&&WLK[id];if(D&&(!D.if||D.if()))return r.concat(D.call(),[{walk:id}]);return r};
/* 2.4.1: two more walks */
WLK.drone={who:Tr('base.29'),cam:'side',cap:Tr('walks.96'),pal:{sky:'#2a1c14',sk2:'#120c0a',bld:'#201410',acc:'#ff7a3a'},
 call:()=>wl([Tr('walks.97'),wc([Tr('walks.98'),Tr('base.29'),Tr('walks.99')],[Tr('walks.100'),Tr('base.29'),Tr('walks.101')])]),
 sc:()=>wl([Tr('walks.102'),Tr('walks.103'),Tr('walks.104'),Tr('walks.105'),{cam:'top',cap:Tr('walks.106')},Tr('walks.107'),Tr('walks.108'),wc([Tr('walks.109'),Tr('base.182'),Tr('walks.110')],[Tr('walks.111'),Tr('base.29'),Tr('walks.112')]),{cam:'close',cap:''},Tr('walks.113'),Tr('walks.114')])};
WLK.station={who:Tr('base.45'),cam:'back',cap:Tr('walks.115'),pal:{sky:'#14142a',sk2:'#0a0a14',bld:'#10101c',acc:'#b080ff'},
 call:()=>wl([Tr('walks.116'),wc([Tr('walks.14'),Tr('base.45'),'…'],[Tr('walks.98'),Tr('base.45'),Tr('walks.117')])]),
 sc:()=>wl([Tr('walks.118'),Tr('walks.119'),{cam:'close',cap:Tr('walks.120')},Tr('walks.121'),wc([Tr('walks.122'),Tr('base.45'),Tr('walks.123')],[Tr('walks.124'),Tr('base.45'),Tr('walks.125')]),{cam:'side',cap:Tr('walks.126')},Tr('walks.127')])};
WAT[4]='drone';WAT[13]='station';
