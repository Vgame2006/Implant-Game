// Проверка «Новой игры+»: кнопка появляется после открытой концовки, цикл переносит Эхо/концовки/косметику.
const {chromium}=require('playwright'),path=require('path'),serve=require('./serve'),assert=require('assert');
(async()=>{
  const {server,url}=await serve(path.join(__dirname,'..','game'));
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}}),errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.goto(url);await p.waitForTimeout(600);
  assert(await p.evaluate(()=>document.getElementById('bn').hidden),'кнопка НИ+ не должна быть видна без концовок');
  await p.evaluate(()=>{S.echo=['a','b','c'];S.ends=['kill'];S.money=999;S.owned=[0,2];S.skin=2;S.done={1:1};saveGame()});
  await p.reload();await p.waitForTimeout(800);
  assert(!(await p.evaluate(()=>document.getElementById('bn').hidden)),'кнопка НИ+ должна появиться');
  await p.click('#bn');await p.click('[data-m=mode][data-v=kb]');await p.waitForTimeout(600);
  for(let i=0;i<40;i++){await p.keyboard.press('Space');await p.waitForTimeout(120)}
  const s=await p.evaluate(()=>({zone,echo:S.echo,ends:S.ends,ngp:S.ngp,money:S.money,hp:S.up.hp,done:Object.keys(S.done).length,skin:S.skin}));
  assert.deepStrictEqual(s.echo,['a','b','c']);assert.deepStrictEqual(s.ends,['kill']);
  assert.strictEqual(s.ngp,1);assert.strictEqual(s.done,0);assert.strictEqual(s.skin,2);
  assert(s.money>=310&&s.hp==1,'бонусы цикла');
  assert.strictEqual(s.zone,3,'после пролога герой на базе');
  assert.deepStrictEqual(errs,[]);
  console.log('НИ+ ok',JSON.stringify(s));await b.close();server.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
