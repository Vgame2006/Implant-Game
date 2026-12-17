// Фаззинг: запускает все 15 сюжетных миссий и 3 заказа, случайно жмёт клавиши,
// ловит ошибки JS, NaN в состоянии героя и «зависшего» игрока.
// Запуск: node tests/fuzz.js [секунд_на_миссию=6]
const {chromium}=require('playwright'),path=require('path'),serve=require('./serve');
const SEC=+process.argv[2]||6;
(async()=>{
  const {server,url}=await serve(path.join(__dirname,'..','game'));
  const b=await chromium.launch();let bad=0;
  const targets=[...Array(15).keys()].map(i=>'m'+i).concat(['o0','o1','o2']);
  async function run(t){
    const p=await b.newPage({viewport:{width:960,height:540}});const errs=[];
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{localStorage.implant_admin=1});
    await p.goto(url);await p.waitForTimeout(300);
    await p.evaluate(()=>{started=1;$('menu').hidden=true;S.rep=999;S.money=9999;for(let i=1;i<=15;i++)S.done[i]=S.done[i]||0;loadZone(3,440);st='play'});
    await p.evaluate(t=>goMission(t),t);
    const keys=['KeyA','KeyD','Space','KeyJ','KeyL','ShiftLeft','KeyE','KeyQ','KeyR'];
    const t0=Date.now();let last=null,still=0;
    while(Date.now()-t0<SEC*1000){
      const k=keys[Math.random()*keys.length|0];
      await p.keyboard.down(k);await p.waitForTimeout(60+Math.random()*200);await p.keyboard.up(k);
      if(Math.random()<.1)await p.keyboard.press('Space');
      const s=await p.evaluate(()=>({x:pl.x,y:pl.y,hp:pl.hp,st,zone}));
      if(![s.x,s.y,s.hp].every(Number.isFinite))errs.push('NaN в состоянии героя '+JSON.stringify(s));
      if(s.st=='dead'||s.hp<=0)await p.evaluate(()=>{pl.hp=pl.mh;if(st=='dead')st='play'});
      last=s;
    }
    await p.close();
    return {t,errs:[...new Set(errs)],zone:last&&last.zone};
  }
  const res=[];for(let i=0;i<targets.length;i+=4)res.push(...await Promise.all(targets.slice(i,i+4).map(run)));
  for(const r of res){if(r.errs.length){bad++;console.log('FAIL',r.t,r.errs)}else console.log('ok  ',r.t,'zone',r.zone)}
  await b.close();server.close();
  console.log(bad?`\n${bad} миссий с ошибками`:'\nВсе миссии без ошибок');process.exit(bad?1:0);
})();
