/* audio.js — звук и музыка (WebAudio, без файлов) */
let AC=null,MG,SG,MU;const VOL={on:1,m:.7,s:.8,mu:.5};
try{Object.assign(VOL,JSON.parse(localStorage.getItem('implant_vol')||'{}'))}catch(e){}
function applyVol(){if(!AC)return;MG.gain.value=VOL.on?VOL.m:0;SG.gain.value=VOL.s;MU.gain.value=VOL.mu*.5;try{localStorage.setItem('implant_vol',JSON.stringify(VOL))}catch(e){}}
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();SG=AC.createGain();MU=AC.createGain();SG.connect(MG);MU.connect(MG);MG.connect(AC.destination)}catch(e){return null}applyVol()}if(AC.state=='suspended')AC.resume();return AC}
const sfxT={};
function snd(k,f,d,ty,v,f2){if(!VOL.on||!ac())return;const n=performance.now();if(n-(sfxT[k]||0)<45)return;sfxT[k]=n;const t=AC.currentTime,o=AC.createOscillator(),q=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q);q.connect(SG);o.start(t);o.stop(t+d)}
/* музыка: процедурный луп, настроение зависит от места */
const MOODS={menu:{bpm:70,root:41,sc:[0,3,7,10],lead:0},base:{bpm:84,root:43,sc:[0,3,5,7,10],lead:1},mission:{bpm:112,root:38,sc:[0,1,5,7,8],lead:1},boss:{bpm:140,root:36,sc:[0,1,3,6,7],lead:1}};
let mood='',mstep=0,nextT=0;const mf=n=>440*Math.pow(2,(n-69)/12);
function synNote(f,t,d,ty,v){const o=AC.createOscillator(),q=AC.createGain();o.type=ty;o.frequency.value=f;q.gain.setValueAtTime(.0001,t);q.gain.exponentialRampToValueAtTime(v,t+.02);q.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q);q.connect(MU);o.start(t);o.stop(t+d+.05)}
function musicTick(){if(!AC||AC.state!='running'||!mood)return;const M=MOODS[mood],sd=60/M.bpm/2;if(nextT<AC.currentTime)nextT=AC.currentTime+.05;while(nextT<AC.currentTime+.3){const i=mstep++;if(i%2==0)synNote(mf(M.root+(i%16<8?0:M.sc[2])),nextT,sd*1.8,'triangle',.6);if(M.lead&&i%4==2)synNote(mf(M.root+24+M.sc[(i*3+(i>>3))%M.sc.length]),nextT,sd*1.5,'square',.1);if(mood=='boss'&&i%4==0)synNote(mf(M.root-12),nextT,sd*3,'sawtooth',.25);nextT+=sd}}
/* эффекты из событий: рывок, выстрел, подбор, капсула, прыжок, смерть, победа */
const pv={};
function sfxPoll(){const m=st=='menu'||st=='story'||st=='end'?'menu':zone==3?'base':zone==2||zone==6?'boss':'mission';if(m!=mood){mood=m;mstep=0}musicTick();
if(pl.dash>(pv.dash||0))snd('dash',300,.14,'sine',.08,900);
if(pb.length>(pv.pb|0))snd('shoot',720,.12,'square',.05,200);
if(pk.length<(pv.pk|0)&&zone==pv.zone&&st=='play'){snd('pick',500,.08,'triangle',.08,900)}
if(cap&&!pv.cap)snd('cap',260,.5,'sawtooth',.05,70);if(!cap&&pv.cap)snd('capo',90,.35,'sawtooth',.06,300);
if(pv.gr&&!pl.gr&&pl.vy<0&&st=='play')snd('jump',260,.1,'sine',.05,520);
if(st=='dead'&&pv.st!='dead')snd('dead',300,.8,'sawtooth',.09,40);
if(st=='win'&&pv.st!='win'){snd('win',300,.5,'triangle',.1,900)}
Object.assign(pv,{dash:pl.dash,pb:pb.length,pk:pk.length,zone,cap,gr:pl.gr,st})}
setInterval(()=>{try{sfxPoll()}catch(e){}},50);
{const h0=hurt,e0=hitE,k0=killE,s0=strike,b0=hitB,x0=explode;
hurt=function(){const b=pl.hp;h0.apply(this,arguments);if(pl.hp<b)snd('hurt',160,.22,'sawtooth',.09,50)};
hitE=function(){snd('hit',260,.07,'square',.06,110);return e0.apply(this,arguments)};
killE=function(){snd('kill',120,.2,'sawtooth',.08,40);return k0.apply(this,arguments)};
strike=function(){snd('swing',520,.06,'triangle',.05,240);return s0.apply(this,arguments)};
hitB=function(){snd('boss',180,.09,'square',.06,90);return b0.apply(this,arguments)};
explode=function(){snd('boom',110,.35,'sawtooth',.1,30);return x0.apply(this,arguments)}}
/* управление звуком: M, ползунки, кнопка ♪ на сенсоре */
const $v=id=>document.getElementById(id);
function syncVol(){$v('vm').value=VOL.m;$v('vs').value=VOL.s;$v('vu').value=VOL.mu;$v('von').checked=!!VOL.on}
function toggleSnd(){VOL.on=VOL.on?0:1;applyVol();syncVol();say(VOL.on?'Звук: вкл (M — выключить)':'Звук: выкл (M — включить)',1.8)}
syncVol();
addEventListener('keydown',e=>{ac();if(e.code=='KeyM'&&!capK)toggleSnd()});
addEventListener('pointerdown',ac);
$v('set').addEventListener('input',e=>{const t=e.target.id;if(t=='vm')VOL.m=+e.target.value;else if(t=='vs')VOL.s=+e.target.value;else if(t=='vu')VOL.mu=+e.target.value;else if(t=='von')VOL.on=e.target.checked?1:0;else return;ac();applyVol();if(t=='vs')snd('t',440,.1,'square',.06,300)});
$v('tbs').onpointerdown=e=>{e.stopPropagation();toggleSnd()};
