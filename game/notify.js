/* notify.js — notifications and HUD: pickups at top right (stack), story/missions at bottom (queue), damage numbers, health bar */
const rxP=k=>Tr(k).split('|').map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');const ITEM=new RegExp('^('+rxP('notify.rx1')+')');
let TS=[],MQ=[],lastTs=0;const IMG={};
function iconImg(id){if(!IMG[id]){const i=new Image();try{i.src=icon(id)}catch(e){}IMG[id]=i}return IMG[id]}
function notify(s,t=2.5,id,kind){
if(ITEM.test(s)){if(!kind&&new RegExp('^('+rxP('notify.rx2')+')').test(s))kind='loss';const o=TS.find(q=>q.s===s);if(o){o.t=o.t0=t;return}TS.push({s,t,t0:t,id,kind});if(TS.length>4)TS.shift();return}
if(msg.t>0&&msg.s===s){msg.t=Math.max(msg.t,t);return}
if(msg.t<=0){msg={s,t,t0:t};return}
if(MQ.some(q=>q.s===s))return;MQ.push({s,t,t0:t});if(MQ.length>3)MQ.shift();if(msg.t>1.6)msg.t=1.6}
function lootToast(key,v){const L={money:['+◈','','#fc5'],parts:['+',Tr('notify.1'),'#9aa4b0']}[key];let o=TS.find(q=>q.key==key);if(!o){o={key,v:0,t:1.8,t0:1.8,col:L[2]};TS.push(o);if(TS.length>4)TS.shift()}o.v+=v;o.t=o.t0=1.8;o.s=L[0]+o.v+L[1]}
function fit(s,w){if(g.measureText(s).width<=w)return s;while(s.length>1&&g.measureText(s+'…').width>w)s=s.slice(0,-1);return s+'…'}
function drawMsg(){const a=Math.min(1,msg.t*4),k=Math.min(1,((msg.t0||msg.t)-msg.t)*8);g.save();g.globalAlpha=a;g.font='8px monospace';const w=Math.min(W-20,Math.ceil(g.measureText(msg.s).width)+24),x=Math.round((W-w)/2),y=Math.round(H-30+(1-k)*8);g.fillStyle='rgba(4,10,18,.85)';g.fillRect(x,y,w,16);g.fillStyle='#fc5';g.fillRect(x,y,2,16);g.strokeStyle='rgba(120,200,255,.35)';g.strokeRect(x+.5,y+.5,w-1,15);g.fillStyle='#fe8';g.textAlign='center';g.fillText(fit(msg.s,w-14),W/2,y+11);g.restore()}
function drawToasts(){const now=performance.now(),d=Math.min(.1,(now-lastTs)/1000);lastTs=now;for(const q of TS)q.t-=d;TS=TS.filter(q=>q.t>0);if(!TS.length)return;
g.save();g.font='7px monospace';g.imageSmoothingEnabled=false;let y=24;
for(const q of TS){const age=q.t0-q.t,k=Math.min(1,age*7),a=Math.min(1,q.t*3,k+.2),ic=q.id&&iconImg(q.id),has=ic&&ic.complete&&ic.naturalWidth,tw=Math.min(138,Math.ceil(g.measureText(q.s).width)),w=tw+(q.id?18:10),x=Math.round(W-6-w+(1-k)*28),col=q.col||(q.kind=='loss'?'#f55':q.id&&D[q.id]?RC[D[q.id].r]:'#6cf');
g.globalAlpha=a;g.fillStyle='rgba(4,10,18,.85)';g.fillRect(x,y,w,13);g.fillStyle=col;g.fillRect(x,y,2,13);
if(q.id&&has)g.drawImage(ic,x+4,y+1,11,11);
g.fillStyle=q.kind=='loss'?'#faa':'#dfe';g.fillText(fit(q.s,tw),x+(q.id?17:6),y+9);y+=15}
g.restore()}
let hlag=100;
function hudBars(s){const mh=pl.mh,hp=Math.max(0,pl.hp);if(hp>hlag)hlag=hp;else hlag=Math.max(hp,hlag-45*dt);
g.fillStyle='rgba(0,0,0,.55)';g.fillRect(6,6,mh+4,12);g.fillStyle='#3a0c10';g.fillRect(8,8,mh,8);g.fillStyle='#ffd0d0';g.fillRect(8,8,hlag,8);
const lo=hp/mh<.3;g.fillStyle=lo?'rgba(255,50,60,'+(.7+.3*Math.sin(T*10))+')':'#e33';g.fillRect(8,8,hp,8);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(8,8,hp,3);
g.fillStyle='#fff';g.font='6px monospace';g.fillText(Math.ceil(hp)+'/'+mh,11,14.5);
if(pl.sh>0){const q=stats();g.fillStyle='#0b2a44';g.fillRect(8,18,mh,2);g.fillStyle='#6cf';g.fillRect(8,18,mh*Math.min(1,pl.sh/Math.max(1,q.shield)),2)}
const n=Math.max(s.cost,s.link);for(let i=0;i<n;i++){const on=i<s.cost;g.fillStyle=on?(i>=s.link?'#f52':'#4cf'):'#123';g.fillRect(8+i*7,22,5,5);if(on){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(8+i*7,22,5,1)}}
g.font='7px monospace';g.fillStyle=s.over?(Math.sin(T*10)>0?'#f84':'#fb8'):'#6ab';g.fillText(s.over?Tr('notify.2',(1+.5*s.over).toFixed(1)):Tr('notify.3',s.cost,s.link),8,36)}
/* damage numbers */
const DN=[];function addDmg(x,y,v,c){if(!(v>0))return;DN.push({x,y,v,c,t:.8});if(DN.length>30)DN.shift()}
function drawDN(){if(!DN.length)return;g.save();g.font='bold 8px monospace';g.textAlign='center';for(let i=DN.length-1;i>=0;i--){const q=DN[i];q.t-=dt;q.y-=22*dt;if(q.t<=0){DN.splice(i,1);continue}const x=Math.round(CPX(q.x)),y=Math.round(CPY(q.y));g.globalAlpha=Math.min(1,q.t*3);g.fillStyle='#000';g.fillText(q.v,x+1,y+1);g.fillStyle=q.c;g.fillText(q.v,x,y)}g.restore()}
/* abilities with cooldown indicators */
function hudAbil(){const q=stats(),L=[];
if(q.acc)L.push(['Q',Tr('notify.4'),pl.accT>0?pl.accT/2:pl.accCd>0?1-pl.accCd/5:1,pl.accT>0?Tr('admin.37'):pl.accCd>0?Tr('notify.5',pl.accCd.toFixed(1)):Tr('notify.6'),pl.accT>0]);
if(q.pulse)L.push(['Q',Tr('notify.7'),pl.pulCd>0?1-pl.pulCd/6:1,pl.pulCd>0?Tr('notify.5',pl.pulCd.toFixed(1)):Tr('notify.8')]);
if(q.inj)L.push(['Q',Tr('notify.9'),pl.injCd>0?1-pl.injCd/20:1,pl.injCd>0?Tr('notify.5',pl.injCd.toFixed(0)):Tr('notify.6')]);
if(q.dr)L.push(['R',Tr('notify.10'),1,S.dm?Tr('notify.11'):Tr('notify.12')]);
g.save();g.font='6px monospace';
L.forEach((a,i)=>{const y=42+i*12,f=Math.max(0,Math.min(1,a[2])),rd=f>=1;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(6,y-2,96,11);g.fillStyle='#0d1c2c';g.fillRect(8,y,92,7);g.fillStyle=a[4]?'#5f8':rd?'#4cf':'#2a6a96';g.fillRect(8,y,Math.round(92*f),7);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(8,y,Math.round(92*f),2);g.fillStyle='#fff';g.fillText('['+a[0]+'] '+a[1],11,y+5.5);g.textAlign='right';g.fillText(a[3],98,y+5.5);g.textAlign='left'});
g.restore()}
/* enemy health bars and a mini level progress bar */
function drawBars(){g.save();
for(const e of en){if(e.t!='B'&&e.mhp&&e.hp<e.mhp&&e.hp>0){const x=Math.round(CPX(e.x))-9,y=Math.round(CPY(e.y)-33*kz());if(x<-20||x>W)continue;g.fillStyle='rgba(0,0,0,.7)';g.fillRect(x-1,y-1,20,4);g.fillStyle='#3a0c10';g.fillRect(x,y,18,2);g.fillStyle=e.hp/e.mhp<.35?'#f84':'#e44';g.fillRect(x,y,Math.round(18*e.hp/e.mhp),2)}}
if(zone==4&&ML&&Zn&&Zn.w){const x0=W/2-60,y=28,k=v=>x0+Math.max(0,Math.min(1,v/Zn.w))*120;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x0-2,y-2,124,6);g.fillStyle='#1a2a3a';g.fillRect(x0,y,120,2);g.fillStyle='#e44';for(const e of en)g.fillRect(Math.round(k(e.x)),y-1,1,4);if(ML.exit){g.fillStyle='#fc5';g.fillRect(Math.round(k(ML.exit)),y-2,2,6)}g.fillStyle='#6cf';g.fillRect(Math.round(k(pl.x))-1,y-2,3,6)}
g.restore()}
{const he=hitE,hb=hitB,hh=hurt,d1=draw;
hitE=function(e,d){if(!e.mhp)e.mhp=e.hp;const r=he.apply(this,arguments);addDmg(e.x,e.y-28,Math.round(d),'#fff');return r};
hitB=function(d){if(boss&&boss.vul)addDmg(boss.x,boss.y-34,Math.round(d),'#d8f');return hb.apply(this,arguments)};
hurt=function(){const b=pl.hp,r=hh.apply(this,arguments);if(pl.hp<b)addDmg(pl.x,pl.y-36,Math.round(b-pl.hp),'#f66');return r};
draw=function(){d1.apply(this,arguments);if(msg.t<=0&&MQ.length)msg=MQ.shift();if(st=='play'||st=='dead'){drawBars();if(FX.nums!==0)drawDN();drawToasts()}}}
