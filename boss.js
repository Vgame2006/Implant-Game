/* boss — босс «Магнус», искажение экрана */
let mags=[],crates=[],warp=0;
function dropImp(){const ks=Object.keys(S.eq).filter(k=>!D[S.eq[k].id].nat);if(!ks.length){say('Сфера не нашла, что вырвать',2);return}const k=ks[Math.random()*ks.length|0],it=S.eq[k];delete S.eq[k];for(const q of SL)if(S.eq[q]&&!unl(q)){S.store.push(S.eq[q]);delete S.eq[q]}pk.push({x:pl.x,y:pl.y-22,vx:rnd(-90,90),vy:-220,id:it.id,gr:0});notify('Магнитная сфера вырвала имплант: '+D[it.id].n,2.5,it.id,'loss');shake=8;burst(pl.x,pl.y-14,24,'#c8f',150)}
function bossUpd(s){const b=boss;b.t+=dt;b.hit-=dt;warp=0;const r=b.hp/b.mh,ph=r>.66?1:r>.33?2:3;
if(ph!=b.ph){b.ph=ph;b.t=0;b.shield=0;b.vul=0;b.vx=b.vy=0;b.s=ph==2?'wind':'hov';mags=[];crates=[];shake=9;say(ph==2?'ФАЗА II: перчатки на отдаче от стен!':'ФАЗА III: ящики и магнитная сфера!',3.5);burst(b.x,b.y,30,'#d8f',150)}
const dx=pl.x-b.x,dy=pl.y-17-b.y;b.dir=dx>=0?1:-1;
if(b.ph==1){if(b.s=='chase'){b.shield=1;b.vul=0;b.x+=Math.sign(dx)*30*dt;b.y+=(clamp(pl.y-34,90,196)-b.y)*dt*.7;if(Math.hypot(dx,dy)<44&&pl.inv<=0){hurt(14);burst(pl.x,pl.y-14,18,'#8cf',150)}if(b.t>7){b.s='charge';b.t=0}}
else{b.shield=0;b.vul=1;b.y+=(176-b.y)*dt*2;if(b.t>3.4){b.s='chase';b.t=0}}}
else if(b.ph==2){if(b.s=='wind'){b.vul=0;b.y+=(204-b.y)*dt*6;if(b.t>.8){b.s='jump';b.t=0;b.vx=b.dir*240;b.vy=-300;b.hp2=0}}
else if(b.s=='jump'){b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<24||b.x>456){b.x=clamp(b.x,24,456);b.vx*=-.9;b.vy=-210;shake=4;burst(b.x,b.y,12,'#fa4',90)}
if(!b.hp2&&Math.abs(b.x-pl.x)<26&&Math.abs(b.y-(pl.y-17))<32){hurt(16);b.hp2=1}
if(b.y>=204&&b.vy>0){b.y=204;b.vx=0;shake=5;burst(b.x,226,10,'#999',60);b.s=b.hp2?'wind':'stun';b.t=0;b.vul=b.hp2?0:1}}
else{b.vul=1;if(b.t>1.1){b.vul=0;b.s='wind';b.t=0}}}
else{b.x+=(240+Math.sin(T*.8)*130-b.x)*dt*1.5;
if(b.s=='hov'){b.vul=0;b.y+=(80-b.y)*dt*3;b.ct-=dt;if(b.ct<0){b.ct=2.2;crates.push({x:rnd(40,440),y:228,a:0,s:'rise'})}b.mt-=dt;if(b.mt<0){b.mt=7;b.s='cast';b.t=0;mags.push({x:b.x,y:b.y+12,l:10})}}
else{b.vul=1;b.y+=(150-b.y)*dt*3;if(b.t>2.6){b.s='hov';b.vul=0;b.t=0}}}
for(const c of crates.slice()){c.a+=dt*6;if(c.s=='rise'){c.y-=170*dt;if(c.y<70){c.s='fly';const d=Math.hypot(pl.x-c.x,pl.y-17-c.y)||1;c.vx=(pl.x-c.x)/d*230;c.vy=(pl.y-17-c.y)/d*230}}else{c.x+=c.vx*dt;c.y+=c.vy*dt;if(Math.abs(c.x-pl.x)<16&&Math.abs(c.y-(pl.y-17))<20){hurt(14);crates=crates.filter(q=>q!=c);burst(c.x,c.y,14,'#aab')}else if(c.y>228||c.x<-20||c.x>500){crates=crates.filter(q=>q!=c);burst(c.x,Math.min(c.y,228),10,'#889')}}}
for(const m of mags.slice()){m.l-=dt;const d=Math.hypot(pl.x-m.x,pl.y-17-m.y)||1;m.x+=(pl.x-m.x)/d*58*dt;m.y+=(pl.y-17-m.y)/d*58*dt;warp=Math.max(warp,clamp(1-d/120,0,1));if(d<14){mags=mags.filter(q=>q!=m);dropImp()}else if(m.l<=0)mags=mags.filter(q=>q!=m)}}
function warpFx(){const k=boss?warp:0;if(k>.02){C.style.filter='url(#warp)';$('disp').setAttribute('scale',(k*26).toFixed(1));$('turb').setAttribute('baseFrequency',(.012+.004*Math.sin(T*3)).toFixed(4)+' '+(.02+.005*Math.cos(T*2.3)).toFixed(4))}else if(C.style.filter)C.style.filter=''}
function drawBoss(){const b=boss,f=b.dir||1;
for(const c of crates){g.save();g.translate(c.x-cam,c.y);g.rotate(c.a);g.globalAlpha=c.s=='fly'?1:.55;g.fillStyle='#6d7783';g.fillRect(-8,-8,16,16);g.fillStyle='#8c97a3';g.fillRect(-8,-8,16,3);g.fillStyle='#434b55';g.fillRect(-8,5,16,3);g.strokeStyle='#2c323a';g.lineWidth=1.5;g.strokeRect(-7.5,-7.5,15,15);g.beginPath();g.moveTo(-8,-8);g.lineTo(8,8);g.moveTo(8,-8);g.lineTo(-8,8);g.stroke();g.restore()}
for(const m of mags){const p=1+Math.sin(T*14)*.12;g.fillStyle='rgba(170,90,255,.2)';g.beginPath();g.arc(m.x-cam,m.y,20*p,0,7);g.fill();g.strokeStyle='#c8f';g.lineWidth=2;g.beginPath();g.arc(m.x-cam,m.y,11,T*5,T*5+4.5);g.stroke();g.fillStyle='#6a2fd0';g.beginPath();g.arc(m.x-cam,m.y,8,0,7);g.fill();g.fillStyle='#e8d0ff';g.fillRect(m.x-cam-2,m.y-2,4,4)}
g.save();g.translate(b.x-cam,b.y+(b.ph==2?0:Math.sin(T*3)*1.5));g.scale(f*1.1,1.1);
const fl=b.hit>0,sh=c=>fl?'#fff':c,clap=b.ph==1&&!b.shield,up=b.ph==1?-4:0;
g.fillStyle=sh('#f1f1f4');g.fillRect(-6,9,5,14);g.fillRect(1,9,5,14);g.fillStyle=sh('#cfd0d8');g.fillRect(-6,9,1,14);g.fillStyle=sh('#222');g.fillRect(-7,22,7,3);g.fillRect(0,22,7,3);
g.fillStyle=sh('#6a2fa0');g.fillRect(-9,-7,18,17);g.fillStyle=sh('#4a1a78');g.fillRect(-9,-7,5,17);g.fillRect(4,-7,5,17);g.fillStyle=sh('#f4f4f8');g.fillRect(-2,-7,4,12);g.fillStyle=sh('#8d4fd0');g.fillRect(-1,-5,2,9);
g.lineCap='round';g.lineWidth=5;g.strokeStyle=sh('#2a6cff');g.beginPath();g.moveTo(-7,-3);g.lineTo(clap?-1:-12,clap?-1:2+up);g.stroke();g.fillStyle=sh('#7fc0ff');g.beginPath();g.arc(clap?-1:-13,clap?-1:2+up,3.2,0,7);g.fill();
g.strokeStyle=sh('#e0302a');g.beginPath();g.moveTo(7,-3);g.lineTo(clap?1:12,clap?-1:2+up);g.stroke();g.fillStyle=sh('#ff8a7a');g.beginPath();g.arc(clap?1:13,clap?-1:2+up,3.2,0,7);g.fill();
g.fillStyle=sh('#4b3022');g.fillRect(-5,-19,10,12);g.fillStyle=sh('#3a2418');g.fillRect(-5,-19,2,12);g.fillStyle=sh('#3cff6a');g.fillRect(-1,-27,3,8);g.fillRect(-4,-24,2,5);g.fillRect(3,-25,2,6);
g.fillStyle='#fff';g.fillRect(0,-15,3,2);g.fillStyle='#111';g.fillRect(1,-15,2,2);g.fillStyle=sh('#aeb7c2');g.fillRect(-5,-9,10,4);g.fillStyle=sh('#6d7782');for(let i=0;i<4;i++)g.fillRect(-4+i*3,-9,1,4);g.fillStyle=sh('#d6dde6');g.fillRect(-5,-9,10,1);g.lineCap='butt';
if(b.shield){g.fillStyle='rgba(80,160,255,.17)';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.strokeStyle='rgba(140,210,255,.7)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,40,0,7);g.stroke();g.strokeStyle='#bfe6ff';g.lineWidth=1;const sd=Math.floor(T*14);for(let i=0;i<4;i++){const a=(sd*1.7+i*1.57)%6.28;let x=Math.cos(a)*38,y=Math.sin(a)*38;g.beginPath();g.moveTo(x,y);for(let k=1;k<6;k++){x-=Math.cos(a)*7+rnd(-4,4);y-=Math.sin(a)*7+rnd(-4,4);g.lineTo(x,y)}g.stroke()}}
g.restore();g.fillStyle='#222';g.fillRect(120,10,240,6);g.fillStyle=b.vul?'#ff5a8a':'#c4f';g.fillRect(120,10,240*Math.max(0,b.hp)/b.mh,6);g.fillStyle='#d8f';g.font='8px monospace';g.fillText('МАГНУС — ФАЗА '+['I','II','III'][b.ph-1]+(b.vul?' — УЯЗВИМ!':''),120,26)}
