/* pwa.js — offline/install, fullscreen, autosave on tab close */
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
function toggleFS(){const d=document,e=d.documentElement;try{if(d.fullscreenElement)d.exitFullscreen();else if(e.requestFullscreen)e.requestFullscreen()}catch(x){}}
const fsb=document.getElementById('fs');if(fsb)fsb.onclick=toggleFS;
addEventListener('keydown',e=>{if(e.code=='KeyG'&&!capK&&!Object.values(BIND).includes('KeyG')&&!e.ctrlKey&&!e.metaKey&&st!='story'&&st!='talk')toggleFS()});
/* safety net: at base, save when the tab is closed/minimized */
const guard=()=>{if(zone==3&&st!='dead'&&started)try{saveGame()}catch(e){}};
addEventListener('pagehide',guard);document.addEventListener('visibilitychange',()=>{if(document.hidden)guard()});
