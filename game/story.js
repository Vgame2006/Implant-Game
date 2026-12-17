/* story — prologue, dialogues, story scenes */
const PRO=[{s:'',t:Tr('story.1')},{s:Tr('base.182'),t:Tr('story.2')},{do:'in'},
{s:Tr('base.21'),t:Tr('story.3')},
{c:[[Tr('story.4'),Tr('base.21'),Tr('story.5')],[Tr('story.6'),Tr('base.21'),Tr('story.7')],[Tr('story.8'),Tr('base.21'),Tr('story.9')]]},
{s:Tr('base.21'),t:Tr('story.10')},
{c:[[Tr('story.11'),Tr('base.21'),Tr('story.12')],[Tr('story.13'),Tr('base.21'),Tr('story.14')],[Tr('story.15'),Tr('base.21'),Tr('story.16')]]},
{do:'tunnel'},
{s:Tr('base.21'),t:Tr('story.17')},
{c:[[Tr('story.18'),Tr('base.21'),Tr('story.19')],[Tr('story.20'),Tr('base.21'),Tr('story.21')],[Tr('story.22'),Tr('base.21'),Tr('story.23')]]},
{s:Tr('base.21'),t:Tr('story.24')},
{c:[[Tr('story.25'),Tr('base.21'),Tr('story.26')],[Tr('story.27'),Tr('base.21'),Tr('story.28')],[Tr('story.29'),Tr('base.21'),Tr('story.30')]]},
{s:Tr('base.21'),t:Tr('story.31')},
{s:Tr('base.21'),t:Tr('story.32')},{do:'end'}];
let SC=null,SCend=null,PI=0,dopts=null,dsel=0,dwho='',dtxt='',pscene='alley',ck=540,pin=0,sAY=false;
function rD(){$('dlg').innerHTML='<b'+(dwho==Tr('base.21')?' style="color:#ff6b6b"':'')+'>'+dwho+'</b><div>'+dtxt+'</div>'+(dopts?dopts.map((o,i)=>'<button class="ch'+(i==dsel?' on':'')+'" data-ch="'+i+'">'+(i+1)+'. '+o[0]+'</button>').join(''):Tr('story.33'))}
function choose(i){const o=dopts[i];dopts=null;if(o[3])S.ending=o[3];dwho=o[1];dtxt=o[2];rD()}
function nextP(){const s=SC[PI++];if(!s)return;if(s.ifE&&S.ending!=s.ifE)return nextP();if(s.do=='in'){pin=1;$('dlg').hidden=true;return}if(s.do=='tunnel'){pscene='tunnel';fade=1;return nextP()}if(s.do=='push'){pscene='tower2';shake=8;return nextP()}if(s.do=='end'){$('dlg').hidden=true;SCend();return}if(s.c){dopts=s.c;dsel=0;dwho=Tr('base.182');dtxt=Tr('story.34')}else{dopts=null;dwho=s.s;dtxt=s.t}$('dlg').hidden=false;rD()}
function startStory(){SC=PRO;SCend=()=>{pscene='';fade=1;loadZone(3,160);saveGame();say(Tr('story.35'),7)};st='story';PI=0;pscene='alley';ck=540;pin=0;nextP()}
$('dlg').onclick=e=>{const c=e.target.dataset.ch;if(c!==undefined)choose(+c);else if(!dopts&&!pin)nextP()};
function storyUpd(){if(pin){ck-=95*dt;if(ck<=300){ck=300;pin=0;nextP()}return}
if(dopts){let p2=-1;if(P.ArrowUp||P.KeyW||(AY<-.5&&!sAY)){dsel=(dsel+dopts.length-1)%dopts.length;rD()}if(P.ArrowDown||P.KeyS||(AY>.5&&!sAY)){dsel=(dsel+1)%dopts.length;rD()}for(let i=0;i<dopts.length;i++)if(P['Digit'+(i+1)])p2=i;if(P.Enter||P.Space||P.KeyE)p2=dsel;if(p2>=0)choose(p2)}else if(P.Enter||P.Space||P.KeyE)nextP();sAY=Math.abs(AY)>.5}
function heroSit(x,y){g.save();g.translate(x,y);g.scale(1.5,1.5);g.lineCap='round';g.strokeStyle='#0c0c10';g.lineWidth=5;g.beginPath();g.moveTo(1,-4);g.lineTo(13,-11);g.lineTo(21,-1);g.stroke();g.strokeStyle='#17171c';g.beginPath();g.moveTo(2,-5);g.lineTo(15,-13);g.lineTo(24,-2);g.stroke();g.fillStyle='#08080a';g.fillRect(21,-3,8,3);
g.fillStyle='#4a5a3a';g.fillRect(-6,-27,10,22);g.fillStyle='#2f3a26';g.fillRect(-5,-24,4,4);g.fillRect(0,-17,4,4);g.fillStyle='#6b6a45';g.fillRect(-2,-22,3,3);g.fillStyle='#17171c';g.fillRect(-6,-7,10,3);
g.strokeStyle='#46563a';g.lineWidth=4;g.beginPath();g.moveTo(1,-22);g.lineTo(9,-13);g.lineTo(15,-14);g.stroke();g.fillStyle='#e8cdb0';g.fillRect(14,-16,3,3);
g.fillRect(-2,-36,9,10);g.fillStyle='#caa98c';g.fillRect(-2,-36,2,10);g.fillStyle='rgba(93,255,138,'+(.22+.08*Math.sin(T*2))+')';g.beginPath();g.arc(5,-30,6,0,7);g.fill();g.fillStyle='#5dff8a';g.fillRect(2,-31,2,2);g.fillRect(5,-31,2,2);g.restore()}
function carminFig(x,y,w){const bob=w?Math.sin(T*10)*1.2:0,sw=w?Math.sin(T*10)*3:0;g.save();g.translate(x,y);g.scale(1.5,1.5);g.fillStyle='#2748a0';g.fillRect(-4+sw*.5,-9,3,9);g.fillRect(1-sw*.5,-9,3,9);g.fillStyle='#0c0c10';g.fillRect(-5+sw*.5,-1,5,2);g.fillRect(1-sw*.5,-1,5,2);
g.fillStyle='#c0272d';g.fillRect(-5,-19+bob,10,11);g.fillStyle='#8f1a20';g.fillRect(-3,-12+bob,6,3);g.fillStyle='#c0272d';g.fillRect(-7,-18+bob,3,9);g.fillRect(4,-18+bob,3,9);g.fillStyle='#d9a87c';g.fillRect(-7,-9+bob,3,2);g.fillRect(4,-9+bob,3,2);
g.fillStyle='#a31f25';g.fillRect(-5,-27+bob,10,9);g.fillStyle='#c0272d';g.fillRect(-4,-28+bob,8,2);g.fillStyle='#d9a87c';g.fillRect(-3,-25+bob,6,5);g.fillStyle='#d4dbe3';g.fillRect(-3,-24+bob,6,2);g.fillStyle='#8892a0';g.fillRect(-3,-24+bob,2,1);g.fillStyle='#f0f4f8';g.fillRect(-1,-21+bob,1,1);g.restore()}
function heroWalk(x,y){const bob=Math.sin(T*10)*1.2,sw=Math.sin(T*10)*3;g.save();g.translate(x,y);g.scale(1.5,1.5);g.fillStyle='#17171c';g.fillRect(-4-sw*.5,-9,3,9);g.fillRect(1+sw*.5,-9,3,9);g.fillStyle='#08080a';g.fillRect(-5-sw*.5,-1,5,2);g.fillRect(1+sw*.5,-1,5,2);g.fillStyle='#4a5a3a';g.fillRect(-5,-19+bob,10,11);g.fillStyle='#2f3a26';g.fillRect(-4,-17+bob,3,3);g.fillRect(1,-13+bob,3,3);g.fillStyle='#46563a';g.fillRect(-7,-18+bob,3,9);g.fillRect(4,-18+bob,3,9);g.fillStyle='#e8cdb0';g.fillRect(-7,-9+bob,3,2);g.fillRect(4,-9+bob,3,2);g.fillRect(-3,-26+bob,6,7);g.fillStyle='#5dff8a';g.fillRect(0,-23+bob,2,1.5);g.fillRect(3,-23+bob,2,1.5);g.restore()}
function storyScene(){const t=T;
if(pscene=='tower'||pscene=='tower2'){towerScene(pscene=='tower2')}else if(pscene=='alley'){const sg=g.createLinearGradient(0,0,0,H);sg.addColorStop(0,'#050914');sg.addColorStop(.6,'#0d1626');sg.addColorStop(1,'#06080d');g.fillStyle=sg;g.fillRect(0,0,W,H);
const mg=g.createRadialGradient(410,36,2,410,36,70);mg.addColorStop(0,'rgba(200,220,255,.35)');mg.addColorStop(1,'rgba(200,220,255,0)');g.fillStyle=mg;g.fillRect(340,0,140,110);g.fillStyle='#dfe9ff';g.beginPath();g.arc(410,36,12,0,7);g.fill();g.fillStyle='#0c1424';g.beginPath();g.arc(415,32,11,0,7);g.fill();
g.fillStyle='#0a0f19';g.fillRect(0,20,150,200);g.fillRect(330,50,150,170);g.fillStyle='#070b13';g.fillRect(150,90,180,130);
for(let i=0;i<5;i++)for(let j=0;j<8;j++){const lit=((i*7+j*13)%5<2)&&Math.sin(t*.7+i*j)>-.8;g.fillStyle=lit?(j%3?'#e6b85a':'#9fd0ff'):'#0d1522';g.fillRect(14+i*26,34+j*22,12,14);g.fillRect(346+i*26,64+j*20,12,13)}
g.fillStyle='rgba(230,184,90,.12)';g.fillRect(150,90,12,130);g.strokeStyle='#1a2332';g.lineWidth=2;for(let k=0;k<4;k++){g.beginPath();g.moveTo(330,90+k*30);g.lineTo(300,110+k*30);g.stroke()}
g.fillStyle='#0a0e15';g.fillRect(0,216,W,54);g.fillStyle='#141c29';g.fillRect(0,216,W,2);g.fillStyle='rgba(180,205,255,.04)';g.beginPath();g.moveTo(395,20);g.lineTo(425,20);g.lineTo(300,216);g.lineTo(200,216);g.fill();
g.fillStyle='#0f1a2a';g.beginPath();g.ellipse(250,228,60,8,0,0,7);g.fill();g.fillStyle='rgba(230,184,90,.25)';g.fillRect(232,225,6,5);g.fillStyle='rgba(200,220,255,.3)';g.fillRect(268,226,5,4);
g.fillStyle='#1c3a2c';g.fillRect(70,172,52,44);g.fillStyle='#14281f';g.fillRect(66,166,60,8);g.fillStyle='#0f2018';for(let i=0;i<4;i++)g.fillRect(76+i*12,178,2,34);g.fillStyle='#23463a';g.fillRect(70,172,52,2);g.fillStyle='#2a2f3a';g.fillRect(40,210,10,6);g.fillRect(146,212,8,4);
g.fillStyle='#7a5b3a';g.fillRect(118,214,56,4);g.fillStyle='#5e4429';g.fillRect(118,217,56,1);heroSit(134,215);carminFig(ck,216,pin)}
else{g.fillStyle='#070b12';g.fillRect(0,0,W,H);const o=(t*55)%110;
for(let i=-1;i<6;i++){const x=i*110-o;g.fillStyle='#0b1018';g.fillRect(x,0,26,216);g.fillStyle='#121a26';g.fillRect(x+26,0,2,216);const fl=Math.sin(t*9+i*2.3)>-.7?1:.25;g.fillStyle='rgba(255,210,120,'+.8*fl+')';g.fillRect(x+55,18,18,4);const lg=g.createLinearGradient(0,22,0,216);lg.addColorStop(0,'rgba(255,200,110,'+.14*fl+')');lg.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=lg;g.beginPath();g.moveTo(x+55,22);g.lineTo(x+73,22);g.lineTo(x+110,216);g.lineTo(x+20,216);g.fill();if(i%2==0){g.fillStyle='rgba(192,39,45,.5)';g.fillRect(x+34,100,40,4);g.fillRect(x+38,108,22,3)}}
g.fillStyle='#16202e';g.fillRect(0,50,W,5);g.fillRect(0,62,W,3);g.fillStyle='#0c1118';g.fillRect(0,216,W,54);g.fillStyle='#1c2634';g.fillRect(0,216,W,2);g.fillStyle='#2a3646';g.fillRect(0,236,W,2);g.fillRect(0,250,W,2);for(let i=0;i<10;i++){g.fillStyle='#161e2a';g.fillRect(i*60-(t*55)%60,232,22,22)}
heroWalk(190,214);carminFig(250,214,1)}
g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,W,H);if(fade>0){g.fillStyle='rgba(0,0,0,'+fade+')';g.fillRect(0,0,W,H)}}
