// Мини-сервер статики для тестов (без зависимостей).
const http=require('http'),fs=require('fs'),path=require('path');
const MIME={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
module.exports=function serve(root,port=0){
  return new Promise(res=>{
    const s=http.createServer((q,r)=>{
      let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';
      const f=path.join(root,path.normalize(p));
      if(!f.startsWith(root)){r.writeHead(403);return r.end()}
      fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});r.end(d)});
    }).listen(port,()=>res({server:s,url:'http://localhost:'+s.address().port+'/'}));
  });
};
