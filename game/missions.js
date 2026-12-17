/* missions — level generation, rooms, city map */
let ML=null,MI=-1,rsd=1,pb=[],eb=[];const rn=()=>(rsd=(rsd*16807)%2147483647)/2147483647;
function talkS(sc,after){SC=sc;SCend=()=>{st='play';$('dlg').hidden=true;if(after)after()};PI=0;st='talk';nextP()}
function genLevel(i,kind){rsd=i*977+kind.length*31+7;const W=1500+i*90,ens=[],n=6+Math.floor(i*.9);for(let k=0;k<n;k++){const x=260+(W-520)*k/n+rn()*60,r=rn();ens.push([x,i<2?(r<.7?'c':'s'):i<6?(r<.4?'c':r<.8?'s':'d'):(r<.25?'c':r<.65?'s':'d')])}
const pl=[];for(let x=300;x<W-200;x+=240+rn()*120)pl.push([x|0,rn()<.5?180:150,(70+rn()*50)|0]);
ML={W,ens,pl,ch:[[(W*.35)|0,0],[(W*.7)|0,0]],mid:Math.floor(W*.55),exit:W-60,i,kind,midDone:0,sup:null,bg:MD[i][2]};
if(i>=10&&i<=12){ML.sup=['plasma','grav','aegis'][i-10];ML.ch.push([W-130,0,ML.sup])}Z[4]={w:W,bg:ML.bg,cap:60,pl:pl}}
function missionAct(){if(!ML)return false;for(const c of ML.ch){if(!c[1]&&Math.abs(pl.x-c[0])<24){c[1]=1;let id=c[2];if(!id){if(Math.random()<.3){const m=40+ML.i*10;S.money+=m;say(Tr('levels.50',m),2.5);burst(c[0],214,12,'#fc5');return true}const t=Math.min(3,1+((ML.i/4)|0)),pool=POOL.filter(k=>D[k].r<=t);id=pool[Math.random()*pool.length|0]}S.store.push(mk(id));notify(Tr('levels.51',D[id].n,c[2]?Tr('levels.52'):''),3.5,id);burst(c[0],214,16,RC[D[id].r]);return true}}return false}
function completeMission(i){if(!S.done[i+1]){S.money+=150+i*50;S.rep+=(i<2?8:10);S.done[i+1]=1}if(!i)for(const n of NPC)S.trust[nk(n.n)]=Math.max(S.trust[nk(n.n)]|0,1)}
function back(msg,L){pl.hp=pl.mh;loadZone(3,440);saveGame();fade=1;say(msg,4);talkS(ln(L))}
function endLevel(){const i=ML.i,k=ML.kind;if(k=='ord'){S.money+=100;S.rep+=5;back(Tr('missions.1'),[])}
else if(i==9){talkS(ln(MS[9].o),()=>{S.m10=1;st='cut';ct=0;cutS=0;pl.vx=0;shake=0})}
else if(i==14){pscene='tower';st='story';SC=FIN;SCend=()=>{st='end'};PI=0;nextP()}
else{completeMission(i);back(Tr('levels.63',150+i*50,i<2?8:10),MS[i].o)}}
function winEnd(){completeMission(13);back(Tr('missions.2'),MS[13].o)}
function goMission(k){closeUI();saveGame();fade=1;S.order=0;if(k[0]=='o'){const j=+k.slice(1);if(j==0){S.order=1;MI=-1;loadZone(1,40);say(Tr('base.84'),4);return}genLevel(3+j*2,'ord');MI=-1;loadZone(4,60);say(Tr('missions.3',ORD[j][0]),3);return}
const i=+k.slice(1);MI=i;if(i==13){loadZone(2,40);talkS(ln(MS[i].i));return}genLevel(i,'m');loadZone(4,60);talkS(ln(MS[i].i))}
function shootUpd(s){pl.sh=pl.sh||0;pl.shT=(pl.shT||0)-dt;pl.gt=(pl.gt||0)-dt;if(pl.shT<0&&pl.sh<s.shield)pl.sh=Math.min(s.shield,pl.sh+25*dt);if(pl.sh>s.shield)pl.sh=s.shield;
pl.sc=(pl.sc||0)-dt;pl.gc=(pl.gc||0)-dt;pl.pulCd=(pl.pulCd||0)-dt;pl.injCd=(pl.injCd||0)-dt;if(pl.accT>0){pl.accT-=dt;if(pl.accT<=0)pl.accCd=5}else if(pl.accCd>0)pl.accCd-=dt;
if(P.KeyQ)useAbility(s);if(P.KeyR&&s.dr){S.dm=S.dm?0:1;say(S.dm?Tr('missions.4'):Tr('missions.5'),1.5)}
if(pl.bq>0){pl.bt-=dt;if(pl.bt<=0){pl.bt=.07;pl.bq--;pl.sw=.12;strike(s,.8)}}
if(s.dr>0||(pl.drs&&pl.drs.length))droneUpd(s);
if(st=='play'&&(K.KeyL||K.Mouse2)){const a=AIM;let fired=0;if(s.gun>0&&pl.gt<=0){pl.gt=.6;fired=1;pb.push({x:pl.x+a.x*12,y:pl.y-17+a.y*12,vx:a.x*340,vy:a.y*340,d:s.gun*s.mult*gm,l:1.1,pi:s.pierce>0});burst(pl.x+a.x*14,pl.y-17+a.y*14,4,'#bff',60)}
if(s.shot>0&&pl.sc<=0){pl.sc=1;fired=1;const an=Math.atan2(a.y,a.x);for(let k=-2;k<=2;k++){const q=an+k*.14;pb.push({x:pl.x+a.x*12,y:pl.y-17+a.y*12,vx:Math.cos(q)*320,vy:Math.sin(q)*320,d:4*s.mult*gm,l:.32})}burst(pl.x+a.x*14,pl.y-17+a.y*14,6,'#fe8',80)}
if(s.gren>0&&pl.gc<=0){pl.gc=1.5;fired=1;pb.push({x:pl.x+a.x*12,y:pl.y-17+a.y*12,vx:a.x*230,vy:a.y*230-70,d:s.gren*s.mult*gm,l:2,g:1});burst(pl.x+a.x*14,pl.y-17+a.y*14,5,'#fb4',70)}
if(!fired&&!(s.gun||s.shot||s.gren)&&P.KeyL)say(Tr('missions.6'),2.5)}
for(const b of pb.slice()){b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(b.g)b.vy+=420*dt;let kl=b.l<=0||b.y>232||b.x<-10||b.x>Zn.w+10,hit=false;for(const e of en.slice())if(Math.abs(e.x-b.x)<11+(e.rb||0)&&Math.abs(e.y-16-b.y)<24+(e.rb||0)){hit=true;if(!b.g){hitE(e,b.d,s);if(!b.pi){kl=true;break}}}if(boss&&Math.abs(boss.x-b.x)<28&&Math.abs(boss.y-b.y)<32){hit=true;if(!b.g)hitB(b.d,s);kl=true}if(b.g&&(hit||b.y>230||b.l<=0)){explode(b.x,Math.min(b.y,226),46,b.d,s);kl=true}if(kl)pb=pb.filter(q=>q!=b)}
for(const e of en){if(pl.accT>0)break;if(e.t=='t'){turretUpd(e);continue}if(e.t!='s'&&e.t!='e')continue;e.sh=(e.sh===undefined?rnd(.6,2):e.sh)-dt;const dx=pl.x-e.x,dy=pl.y-17-(e.y-18);if(e.t!='t'&&Math.abs(dx)<70)e.x-=Math.sign(dx)*55*dt;if(e.sh<=0&&Math.abs(dx)<280&&Math.abs(dy)<120){e.sh=e.t=='e'?1.1:e.t=='t'?1.5:2.3;const l=Math.hypot(dx,dy)||1,v=e.t=='e'?210:165;eb.push({x:e.x,y:e.y-18,vx:dx/l*v,vy:dy/l*v,l:3,d:e.t=='e'?11:7});burst(e.x,e.y-18,3,'#fa6',50)}}
for(const e of en)if(e.t=='k'&&!e.al){e.sa=Math.sin(T*.9+e.x0*.01)*.55;const vx=pl.x-e.x,vy=(pl.y-17)-(e.y-6),d=Math.hypot(vx,vy),a=Math.atan2(-vx,vy);e.seen=d<135&&Math.abs(a-e.sa)<.3&&!(pl.accT>0);e.dt0=clamp((e.dt0||0)+(e.seen?dt/1.6:-dt/1.2),0,1);if(e.seen&&!S.hz_cam){S.hz_cam=1;say(Tr('missions.7'),4)}if(e.dt0<1)continue;e.al=1;en.push(mkE(clamp(e.x-190,120,Zn.w-120),'s'),mkE(clamp(e.x+190,120,Zn.w-120),'c'));say(Tr('missions.8'),2.2);shake=4}
for(const b of eb.slice()){if(pl.accT>0)break;b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(Math.abs(b.x-pl.x)<9&&Math.abs(b.y-(pl.y-17))<18){hurt(b.d);eb=eb.filter(q=>q!=b)}else if(b.l<=0||b.y>232||b.x<-10||b.x>Zn.w+10)eb=eb.filter(q=>q!=b)}
if(zone==4&&ML&&ML.kind=='m'&&!ML.midDone&&pl.x>ML.mid&&st=='play'){ML.midDone=1;const L=MS[ML.i].m;if(L&&L.length){const nm=L[0].split('|')[0];talkS(ln(L),()=>{const e=mkE(Math.min(ML.exit-60,pl.x+220),'e');e.nm=nm;if(ML.ob=='kill'){e.tgt=1;e.hp=220}en.push(e)})}}
if(zone==4&&ML&&st=='play')objUpd()}
function rTab(){const hdr=Tr('base.69',S.money,S.rep);let h=Tr('missions.9',hdr,NPC.map(n=>n.n+' '+(S.trust[nk(n.n)]|0)+'/2').join(' · '));
for(let i=0;i<15;i++){const pv=i==0||S.done[i],d1=S.done[i+1];let b;if(d1)b=Tr('base.71');else if(!pv)b=Tr('missions.10');else if(S.rep<REQ[i])b=Tr('missions.11',REQ[i],S.rep);else b=Tr('missions.12',i);h+='<div class="row"><span><b>'+(i+1)+'. '+MD[i][0]+'</b><br><small style="color:#789">'+(pv||d1?MD[i][1]:'???')+'</small></span>'+b+'</div>'}
h+=Tr('missions.13',ORD.map((o,j)=>Tr('missions.14',o[0],o[1],j)).join(''));
$('ui').innerHTML=Tr('base.82',h)}
function towerScene(h){const t=T,sg=g.createLinearGradient(0,0,0,H);sg.addColorStop(0,'#04060e');sg.addColorStop(1,'#101a2c');g.fillStyle=sg;g.fillRect(0,0,W,H);for(let i=0;i<70;i++){g.fillStyle='rgba(255,230,160,'+(.25+.3*Math.sin(t+i))+')';g.fillRect((i*83)%W,215+(i*37)%50,2,2)}
g.fillStyle='#dfe9ff';g.beginPath();g.arc(400,40,12,0,7);g.fill();g.fillStyle='#04060e';g.beginPath();g.arc(405,36,11,0,7);g.fill();
g.fillStyle='#0c1220';g.fillRect(0,0,170,176);g.fillStyle='#1a2230';g.fillRect(0,176,330,10);g.fillStyle='#232d3e';g.fillRect(0,176,330,3);g.fillStyle='#2a3446';g.fillRect(324,130,6,46);g.fillRect(250,150,80,3);
if(!h){g.fillStyle='#4a3b2a';g.fillRect(70,148,84,10);g.fillStyle='#3a2f22';g.fillRect(76,158,6,18);g.fillRect(140,158,6,18);g.fillStyle='#5a6270';g.fillRect(100,124,16,24);g.fillStyle='#d9b896';g.fillRect(102,111,12,12);g.fillStyle='#e8e8ee';g.fillRect(101,108,14,5);heroWalk(30,176)}
else{g.fillStyle='#4a3b2a';g.fillRect(40,168,30,8);g.fillRect(130,160,24,16);heroWalk(300,176);const sw=Math.sin(t*2)*3;g.strokeStyle='#d9b896';g.lineWidth=3;g.beginPath();g.moveTo(312,160);g.lineTo(326+sw*.3,196);g.stroke();g.fillStyle='#5a6270';g.fillRect(318+sw*.3,196,16,26);g.fillStyle='#d9b896';g.fillRect(320+sw*.3,206-14,12,12);g.fillStyle='#e8e8ee';g.fillRect(319+sw*.3,180,14,4);g.fillStyle='#3a4250';g.fillRect(320+sw,222,5,16);g.fillRect(328+sw,222,5,16)}
g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,0,W,H)}
function endScene(){g.fillStyle='#04060c';g.fillRect(0,0,W,H);g.textAlign='center';g.fillStyle='#cfe';g.font='bold 16px monospace';g.fillText(Tr('missions.15'),W/2,90);g.font='8px monospace';g.fillStyle='#9ab';const L=S.ending=='kill'?[Tr('missions.16'),Tr('missions.17')]:[Tr('missions.18'),Tr('missions.19')];L.forEach((l,i)=>g.fillText(l,W/2,125+i*14));g.fillStyle='#fc5';g.fillText(Tr('missions.20'),W/2,175);g.fillStyle='#789';g.fillText(Tr('epilogue.25'),W/2,215);g.textAlign='left'}
$('tbf').onpointerdown=()=>{K.KeyL=1};$('tbf').onpointerup=$('tbf').onpointercancel=$('tbf').onpointerleave=()=>{K.KeyL=0};
