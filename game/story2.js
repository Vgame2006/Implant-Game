/* story2 — story bible 2.2: hints, choices, Echo, confession, 4 endings */
const s2=()=>{S.echo=S.echo||[];S.ch=S.ch||{};S.ask=S.ask||{};return S};
const s2truth=()=>{const x=s2();return x.echo.length>=3||!!x.ask.v||!!x.ask.t};
const s2ln=a=>ln(a).slice(0,-1);
const s2o=(a,f)=>Object.assign(a,{f});
/* conditional nodes (if:()=>bool) and option functions (.f) */
const s2np=nextP;nextP=function(){while(SC&&SC[PI]&&SC[PI].if&&!SC[PI].if())PI++;return s2np.apply(this,arguments)};
const s2cs=choose;choose=function(i){const o=dopts&&dopts[i];if(o&&o.f){try{o.f()}catch(e){}}return s2cs.apply(this,arguments)};
/* ---------- post-mission scenes (index = mission number − 1) ---------- */
function s2extra(i){const x=s2(),P=n=>({s:n.split('|')[0],t:n.split('|')[1]}),ch=c=>({c});let r=[];
 if(i==1){r=s2ln([Tr('story2.1'),Tr('story2.2')]);x.lace=1}
 else if(i==2){r=s2ln([Tr('story2.3'),Tr('story2.4'),Tr('story2.5')]).concat([ch([s2o([Tr('story2.6'),Tr('base.182'),Tr('story2.7')],()=>{x.ch.name='read'}),s2o([Tr('story2.8'),Tr('base.182'),Tr('story2.9')],()=>{x.ch.name='silent'})])])}
 else if(i==3)r=s2ln([Tr('story2.10'),Tr('story2.11')]);
 else if(i==4)r=s2ln([Tr('story2.12'),Tr('story2.13')]);
 else if(i==5)r=s2ln([Tr('story2.14'),Tr('story2.15'),Tr('story2.16')]);
 else if(i==6)r=s2ln([Tr('story2.17'),Tr('story2.18')]).concat([ch([s2o([Tr('story2.19'),Tr('base.182'),Tr('story2.20')],()=>{x.ch.vega='spare'}),s2o([Tr('story2.21'),Tr('base.182'),Tr('story2.22')],()=>{x.ch.vega='hand'})])]);
 else if(i==7)r=[P(Tr('story2.23'))].concat([ch([s2o([Tr('story2.24'),Tr('base.182'),Tr('story2.25')],()=>{x.ch.rec='read'}),s2o([Tr('story2.26'),Tr('base.182'),Tr('story2.27')],()=>{x.ch.rec='skip'})])]);
 else if(i==8)r=s2ln([Tr('story2.28'),Tr('story2.29')]);
 else if(i==10)r=s2ln([Tr('story2.30'),Tr('story2.31')]);
 else if(i==11)r=s2ln([Tr('story2.32'),Tr('story2.33'),Tr('story2.34')]);
 else if(i==12){const sp=x.ch.vega=='spare',t2=(x.trust[nk(Tr('base.45'))]|0)>=2;
  r=s2ln([sp?Tr('story2.35'):Tr('story2.36')]);
  if(sp)r.push(ch([s2o([Tr('story2.37'),Tr('base.182'),Tr('story2.38')],()=>{x.ask.v=1}),[Tr('story2.39'),Tr('base.182'),Tr('story2.40')]]));
  r.push(ch([t2?s2o([Tr('story2.41'),Tr('base.182'),Tr('story2.42')],()=>{x.ask.t=1}):[Tr('story2.41'),Tr('base.182'),Tr('story2.43')],[Tr('story2.44'),Tr('base.182'),'…']]));
  r.push(P(Tr('story2.45')));
  r.push(ch([s2o([Tr('story2.46'),Tr('base.182'),Tr('story2.47')],()=>{x.conf=1}),s2o([Tr('story2.8'),Tr('base.182'),Tr('story2.48')],()=>{x.conf=0})]))}
 else if(i==13){r=s2ln([Tr('story2.49')]);
  r=r.concat(s2ln([x.conf?Tr('story2.50'):Tr('story2.51')])).concat(s2ln([Tr('story2.52'),Tr('story2.53')])).concat([ch([s2o([Tr('story2.54'),Tr('base.182'),Tr('story2.55')],()=>{x.ch.car='hear'}),s2o([Tr('story2.56'),Tr('base.182'),Tr('story2.57')],()=>{x.ch.car='hit'})])]);if(!x.conf)x.mayLeft=1}
 return r}
back=function(msg,L){pl.hp=pl.mh;loadZone(3,440);const x=s2();let ex=[];if(MI>=0&&!x.ch['x'+MI]){x.ch['x'+MI]=1;try{ex=s2extra(MI)}catch(e){ex=[]}}s2sync();saveGame();fade=1;say(msg,4);talkS(ln(L).slice(0,-1).concat(ex,[{do:'end'}]),s2sync)};
/* May leaves the base if she hasn't confessed */
function s2sync(){if(S.mayLeft){const k=NPC.findIndex(n=>n.n==Tr('base.29'));if(k>=0)NPC.splice(k,1)}}
const s2up=upd;upd=function(){if(S.mayLeft&&NPC.some(n=>n.n==Tr('base.29')))s2sync();if(S.echoQ&&st=='play'){S.echoQ.t-=dt;if(S.echoQ.t<=0){const q=S.echoQ;S.echoQ=null;s2echo(q.k)}}return s2up.apply(this,arguments)};
/* ---------- Echo: memories after mini-bosses ---------- */
const ECH={dozer:[Tr('story2.58'),[Tr('story2.59'),Tr('story2.60')]],surgeon:[Tr('story2.61'),[Tr('story2.62'),Tr('story2.63')]],sentinel:[Tr('story2.64'),[Tr('story2.65'),Tr('story2.66')]],hunter:[Tr('story2.67'),[Tr('story2.68'),Tr('story2.69')]]};
const s2md=mbDead;mbDead=function(e){s2md.apply(this,arguments);if(e&&ECH[e.k]){const x=s2();if(!x.echo.includes(e.k))x.echoQ={k:e.k,t:1.6}}};
function s2echo(k){const x=s2(),E=ECH[k];if(!E)return;if(!x.echo.includes(k))x.echo.push(k);notify(Tr('story2.70',x.echo.length,E[0]),4);talkS(s2ln(E[1]))}
/* ---------- finale ---------- */
const s2fin=()=>{const x=s2(),may=!x.mayLeft,tr=s2truth(),E=(e,s,t)=>({ifE:e,s,t}),M=(e,t)=>Object.assign(E(e,Tr('base.29'),t),{if:()=>may});
 return FIN.slice(0,6).concat([
 {s:Tr('base.177'),t:Tr('story2.71')},
 {s:Tr('base.182'),t:Tr('story2.72')},
 {s:Tr('base.182'),t:Tr('story2.73')},
 {s:Tr('base.177'),t:Tr('story2.74')},
 {c:[[Tr('story2.75'),Tr('base.182'),Tr('story2.76')],[Tr('story2.77'),Tr('base.182'),Tr('story2.78')]]},
 {s:Tr('base.29'),t:Tr('story2.79')},
 {s:Tr('base.21'),t:Tr('story2.80')},
 {s:Tr('epilogue.16'),if:()=>s2().ch.vega=='spare',t:Tr('story2.81')},
 {s:Tr('base.37'),t:Tr('story2.82')},
 {s:Tr('base.45'),t:Tr('story2.83')},
 {c:[[Tr('story2.84'),Tr('base.182'),Tr('story2.85')],[Tr('story2.86'),Tr('base.182'),Tr('story2.87')]]},
 {c:[[Tr('base.185'),Tr('base.182'),Tr('base.186'),'kill'],[Tr('base.187'),Tr('base.182'),Tr('base.188'),'spare']]},
 E('kill',Tr('base.37'),Tr('story2.88')),
 M('kill',Tr('story2.89')),
 E('kill',Tr('base.21'),Tr('base.189')),
 E('kill',Tr('base.45'),Tr('base.192')),{ifE:'kill',do:'end'},
 E('spare',Tr('base.177'),Tr('story2.90')),
 E('spare',Tr('base.37'),tr?Tr('story2.91'):Tr('story2.92')),
 E('spare',Tr('base.21'),Tr('story2.93')),
 {c:[[Tr('story2.94'),Tr('base.182'),Tr('story2.95'),'spare'],[Tr('story2.96'),Tr('base.182'),Tr('story2.97'),'crown']].concat(tr?[[Tr('story2.98'),Tr('base.182'),Tr('story2.99'),'name']]:[]),ifE:'spare'},
 E('spare',Tr('base.21'),Tr('story2.100')),
 E('spare',Tr('base.45'),Tr('base.196')),{ifE:'spare',do:'end'},
 E('crown',Tr('base.21'),Tr('story2.101')),
 M('crown',Tr('story2.102')),
 E('crown',Tr('base.45'),Tr('story2.103')),{ifE:'crown',do:'end'},
 E('name',Tr('base.37'),Tr('story2.104')),
 E('name',Tr('base.182'),Tr('story2.105')),
 E('name',Tr('base.45'),Tr('story2.106')),{ifE:'name',do:'end'}])};
const s2el=endLevel;endLevel=function(){if(ML&&ML.kind!='ord'&&ML.kind!='rnd'&&ML.i==14){pscene='tower';st='story';SC=s2fin();SCend=()=>{saveGame();st='end'};PI=0;nextP();return}return s2el.apply(this,arguments)};
endScene=function(){const x=s2(),e=S.ending||'spare';g.fillStyle='#04060c';g.fillRect(0,0,W,H);g.textAlign='center';
 const T={kill:[Tr('story2.107'),[Tr('story2.108'),Tr('story2.109'),Tr('story2.110')]],
 spare:[Tr('story2.111'),[Tr('story2.112'),Tr('story2.113'),Tr('story2.114')]],
 crown:[Tr('story2.115'),[Tr('story2.116'),Tr('story2.117'),Tr('story2.118')]],
 name:[Tr('story2.119'),[Tr('story2.120'),Tr('story2.121'),Tr('story2.122')]]}[e]||[Tr('missions.15'),[]];
 g.fillStyle='#cfe';g.font='bold 16px monospace';g.fillText(T[0],W/2,70);g.font='8px monospace';g.fillStyle='#9ab';T[1].forEach((l,i)=>g.fillText(l,W/2,105+i*14));
 let y=105+T[1].length*14+8;g.fillStyle='#c8a';
 if(e=='name'){g.fillText(x.mayLeft?Tr('story2.123'):Tr('story2.124'),W/2,y);y+=14;g.fillText(Tr('story2.125'),W/2,y)}
 else if(x.mayLeft){g.fillText(Tr('story2.126'),W/2,y)}
 else if(x.ch.car=='hear'){g.fillText(Tr('story2.127'),W/2,y)}
 g.fillStyle='#9fc';g.fillText(Tr('story2.128'),W/2,184);g.fillStyle='#fc5';g.fillText(Tr('story2.129',x.echo.length),W/2,200);g.fillStyle='#789';g.fillText(Tr('epilogue.25'),W/2,225);g.textAlign='left'};
