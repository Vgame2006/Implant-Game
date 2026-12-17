/* i18n core. All game text lives in lang/<code>.js (langReg(code,{key:text})); ru is the source/fallback.
   Tr(key,...args) -> text, {0},{1}.. are args. Language is chosen before scripts load (localStorage implant_lang,
   else browser language); changing it = save + reload. Add a language: lang/xx.js + entry in LANG_LIST + sw.js list. */
const LANG_LIST={ru:'\u0420\u0443\u0441\u0441\u043a\u0438\u0439',en:'English'};/* native names; ru = Russian */
let LANG='';try{LANG=localStorage.getItem('implant_lang')||''}catch(e){}
if(!LANG_LIST[LANG])LANG=/^(ru|uk|be|kk)/i.test(navigator.language||'')?'ru':'en';
const LP={};function langReg(c,d){LP[c]=d}
document.write('<script src="lang/ru.js"><\/script>'+(LANG!='ru'?'<script src="lang/'+LANG+'.js"><\/script>':''));
function Tr(k){let s=LP[LANG]&&LP[LANG][k];if(s==null)s=LP.ru&&LP.ru[k];if(s==null)return k;
 if(arguments.length<2)return s;const a=arguments;return s.replace(/\{(\d+)\}/g,(m,i)=>a[+i+1])}
/* canonical (Russian) form of a translated string: for save-data keys that must not depend on language */
let _rv=null;function nk(s){if(LANG=='ru')return s;if(!_rv){_rv={};const p=LP[LANG]||{},r=LP.ru||{};for(const k in p)_rv[p[k]]=r[k]}return _rv[s]!=null?_rv[s]:s}
function setLang(c){if(!LANG_LIST[c]||c==LANG)return;try{localStorage.setItem('implant_lang',c)}catch(e){}location.reload()}
/* static HTML: {{key}} markers in text and attributes are replaced once, before game scripts run */
function i18nDom(){document.documentElement.lang=LANG;const f=s=>s.replace(/\{\{([\w.]+)\}\}/g,(m,k)=>Tr(k));
 const w=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.nodeValue.indexOf('{{')>=0)n.nodeValue=f(n.nodeValue);
 document.querySelectorAll('*').forEach(e=>{for(const a of e.attributes)if(a.value.indexOf('{{')>=0)a.value=f(a.value)})}
