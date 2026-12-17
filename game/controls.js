/* controls.js — up-to-date controls cheat sheet in "Settings" (takes keys from current bindings) */
(()=>{const el=document.getElementById('help'),set=document.getElementById('set');if(!el)return;
const k=a=>kn2(BIND[a])+(BIND2[a]?' / '+mn(BIND2[a]):'');
function draw(){const kb=[[Tr('controls.1'),Tr('controls.2',kn2(BIND.left),kn2(BIND.right))],[Tr('controls.3'),kn2(BIND.jump)+', W, ↑'],[Tr('controls.4'),Tr('controls.5',k('attack'))],[Tr('controls.6'),k('shoot')],[Tr('controls.7'),k('dash')],[Tr('controls.8'),k('interact')],[Tr('controls.9'),k('inv')],[Tr('controls.10'),k('ability')],[Tr('controls.11'),k('swap')],[Tr('controls.12'),k('pause')],[Tr('controls.13'),'M'],[Tr('controls.14'),'G'],[Tr('controls.15'),Tr('controls.16')]];
el.innerHTML=Tr('controls.17',kb.map(r=>r[0]+': <span style="color:#fff">'+r[1]+'</span>').join('<br>'));const mh=document.getElementById('mhelp');if(mh)mh.innerHTML=kb.slice(0,10).map(r=>r[0]+': <b style="color:#9cd">'+r[1]+'</b>').join(' · ')}
draw();setInterval(()=>{if(!set.hidden||!document.getElementById('menu').hidden)draw()},500)})();
