// Синтаксис всех скриптов + согласованность index.html / sw.js (новый файл должен быть и там, и там).
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),assert=require('assert');
const dir=path.join(__dirname,'..','game');
const js=fs.readdirSync(dir).filter(f=>f.endsWith('.js'));
for(const f of js)execFileSync('node',['--check',path.join(dir,f)]);
const html=fs.readFileSync(path.join(dir,'index.html'),'utf8'),sw=fs.readFileSync(path.join(dir,'sw.js'),'utf8');
const inHtml=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
for(const f of inHtml){assert(fs.existsSync(path.join(dir,f)),'нет файла '+f);assert(sw.includes("'"+f+"'"),f+' не добавлен в sw.js')}
for(const f of js)if(f!='sw.js')assert(inHtml.includes(f),f+' не подключён в index.html');
for(const f of fs.readdirSync(path.join(dir,'lang')).filter(f=>f.endsWith('.js'))){execFileSync('node',['--check',path.join(dir,'lang',f)]);assert(sw.includes("'lang/"+f+"'"),'lang/'+f+' not in sw.js')}
console.log('syntax ok:',js.length,'файлов');
assert(fs.existsSync(path.join(dir,'og.png')),'нет og.png (он указан в sw.js)');
