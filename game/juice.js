/* juice.js — "juice": brief frame freeze on hits, sounds for new enemies, hazards, arenas and alarm */
let HS=0;const jv={eb:0,al:0,p2:0,ao:0,dn:0};
let SLOW=0,CMB=0,CMT=0;
const u3=upd;upd=function(){if(HS>0){HS-=dt;return}if(SLOW>0){SLOW-=dt;dt*=.4}if(CMT>0&&st=='play'){CMT-=dt;if(CMT<=0)cmbEnd()}return u3.apply(this,arguments)};
{const he=hitE,ke=killE,hu=hurt;
hitE=function(e,d){const r=he.apply(this,arguments);if(O.shake&&st=='play')HS=Math.max(HS,e.t=='B'?.05:(e.t=='e'||d>=12)?.04:.02);return r};
killE=function(e){if(zone>=4&&e.t!='B'&&st=='play'){CMB++;CMT=3}const r=ke.apply(this,arguments);if(O.shake&&st=='play')HS=Math.max(HS,e.t=='B'?.12:.06);return r};
hurt=function(d){if(pl.dash>0&&st=='play'&&!(pl.pdT>0)){pl.pdT=1.4;perfect()}const b=pl.hp,r=hu.call(this,d*[.7,1,1.35][O.diff|0]);if(pl.hp<b&&O.shake&&st=='play')HS=Math.max(HS,.05);return r}}
function jPoll(){if(st!='play'){return}
if(eb.length>jv.eb)snd('efire',380,.12,'square',.05,150);jv.eb=eb.length;
const al=en.filter(e=>e.t=='k'&&e.al).length;if(al>jv.al){snd('alarm',760,.18,'square',.07,520);setTimeout(()=>snd('alarm2',760,.18,'square',.07,520),220)}jv.al=al;
const b=en.find(e=>e.t=='B');const p2=b&&b.p2?1:0;if(p2>jv.p2)snd('phase',90,.9,'sawtooth',.1,420);jv.p2=p2;
if(zone==6&&AO.length>jv.ao&&AO.some(o=>o.k=='col'&&o.t<.1))snd('warn',820,.2,'triangle',.06,560);jv.ao=AO.length;
if(zone==6&&AR.done&&!jv.dn)snd('win',300,.6,'triangle',.1,900);jv.dn=zone==6?AR.done:0;
if(zone==4&&ML&&ML.hz)for(const h of ML.hz){if(h.t=='steam'&&h.s==2&&h.ps!=2)snd('steam',2200,.35,'sawtooth',.03,700);if(h.t=='laser'&&h.s==2&&h.ps!=2)snd('zap',1400,.1,'square',.03,500);h.ps=h.s}}
setInterval(()=>{try{jPoll()}catch(e){}},40);

/* changing difficulty on the fly recalculates health and shields of enemies already spawned */
function rescaleEn(o,n){const DM=[.8,1,1.35],f=DM[n]/DM[o];if(f==1)return;const all=en.concat(typeof RET!=='undefined'&&RET&&RET.en?RET.en:[]);for(const e of all){for(const k of['hp','mhp','sd','sdm'])if(e[k])e[k]*=f}
 say(Tr('juice.1',[Tr('juice.2'),Tr('juice.3'),Tr('juice.4')][n]),2)}

/* perfect dodge: dashing through a strike/bullet — slow-down, dash reset, a bit of health */
function perfect(){SLOW=.7;pl.dcd=0;pl.hp=Math.min(pl.mh,pl.hp+pl.mh*.04);say(Tr('juice.5'),1.1);burst(pl.x,pl.y-14,16,'#9ef',140);ring(pl.x,pl.y-14,40,'150,230,255',.4);snd('perfect',900,.25,'triangle',.08,1500)}
/* combo: a kill streak with gaps of at most 3 s; from three kills — ◈ bonus */
function cmbEnd(){if(CMB>=3){const b=CMB*3;S.money+=b;say(Tr('juice.6',CMB,b),2.2);snd('combo',600,.3,'triangle',.08,1200)}CMB=0}
{const dr=draw;draw=function(){dr.apply(this,arguments);try{if(pl.pdT>0)pl.pdT-=dt;if(CMB>=2&&zone>=4&&st=='play'){g.save();g.textAlign='right';g.font='bold 10px monospace';g.fillStyle='#000';g.fillText(Tr('juice.7',CMB),W-7,31);g.fillStyle=CMB>=5?'#ff6a3a':'#ffc040';g.fillText(Tr('juice.7',CMB),W-8,30);g.fillStyle='#222';g.fillRect(W-68,34,60,3);g.fillStyle=g.fillStyle='#ffc040';g.fillRect(W-68,34,60*Math.max(0,CMT/3),3);g.restore()}}catch(e){}}}
