/* offline cache: network first (so updates arrive), cache if offline */
const V='implant-v21',F=['./','index.html','i18n.js','lang/ru.js','lang/en.js','style.css','theme.css','fx.js','polish.js','og.png','data.js','engine.js','boss.js','icons.js','story.js','base.js','missions.js','levels.js','system.js','notify.js','variety.js','anim.js','arena.js','juice.js','vfx.js','story2.js','walks.js','epilogue.js','ngplus.js','audio.js','admin.js','pwa.js','controls.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
