// Үш тіл: қазақша мәтін — кілт, lang.json — [орысша, ағылшынша]
let LANG='kk',TR={};
try{const q=new URLSearchParams(location.search).get('lang');LANG=['kk','ru','en'].includes(q)?q:localStorage.getItem('zg-lang')||'kk'}catch(e){}
if(!['kk','ru','en'].includes(LANG))LANG='kk';
document.documentElement.lang=LANG;
const LI=LANG==='ru'?0:1;
const RULES=[
  [/^2GIS-тегі бағасы ([\d,]+) \((\d+) баға\)\.$/,m=>LI?`Rated ${m[1].replace(',','.')} on 2GIS (${m[2]} ratings).`:`Оценка в 2ГИС ${m[1]} (оценок: ${m[2]}).`],
  [/^(.+): (\d+) орын$/,m=>LI?`${tr(m[1])}: ${m[2]} places`:`${tr(m[1])}: мест ${m[2]}`],
  [/^([XVI]+) ғасыр$/,m=>LI?({XVIII:'18th',XIX:'19th',XX:'20th'}[m[1]]||m[1])+' century':`${m[1]} век`],
  [/^(.+) округі$/,m=>LI?`${tr(m[1])} rural district`:`Округ ${tr(m[1])}`],
  [/^([\d\s\u00a0\u202f]+) адам$/,m=>LI?`${m[1].replace(/\s/g,',')} people`:`Население: ${m[1]}`],
  [/^(\d+) ақын, батыр, өнер адамы$/,m=>LI?`${m[1]} poets, warriors and artists`:`Поэты, батыры, деятели искусства: ${m[1]}`],
  [/^Келесі топ (\(.+\))$/,m=>LI?`Next group ${m[1]}`:`Следующая группа ${m[1]}`],
  [/^2GIS картасы: (.+)$/,m=>LI?`2GIS map: ${tr(m[1])}`:`Карта 2ГИС: ${tr(m[1])}`]];
function tr(s){
  if(LANG==='kk'||!s)return s;s=String(s);const k=s.trim(),d=TR[k];
  if(d)return s.replace(k,()=>d[LI]);
  for(const [re,f] of RULES){const m=k.match(re);if(m)return f(m)}
  return s;
}
const ATTR=['placeholder','aria-label','title','alt'];
function trNode(n){
  if(n.nodeType===3){if(n.parentElement?.closest('[data-noi18n],script,style'))return;const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
  if(n.nodeType!==1||n.matches('script,style'))return;
  for(const e of [n,...n.querySelectorAll('*')])for(const a of ATTR)if(e.hasAttribute(a)){const v=tr(e.getAttribute(a));if(v!==e.getAttribute(a))e.setAttribute(a,v)}
  const w=document.createTreeWalker(n,4),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(trNode);
}
// Аударма жүктелгенше бет жасырын тұрады, кейін жаңа мәтіннің бәрі өзі аударылады
const I18N=LANG==='kk'?Promise.resolve():(document.body.style.visibility='hidden',fetch('lang.json').then(r=>r.json()).then(d=>{TR=d;document.title=tr('Жамбыл гид');trNode(document.body);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(trNode))).observe(document.body,{childList:true,subtree:true});}).catch(()=>{}).finally(()=>document.body.style.visibility=''));
document.querySelectorAll('[data-lang]').forEach(b=>{const on=b.dataset.lang===LANG;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
  b.onclick=()=>{if(on)return;try{localStorage.setItem('zg-lang',b.dataset.lang)}catch(e){}const u=new URL(location.href);u.searchParams.delete('lang');let ok=false;try{ok=localStorage.getItem('zg-lang')===b.dataset.lang}catch(e){}if(!ok)u.searchParams.set('lang',b.dataset.lang);if(u.href===location.href)location.reload();else{location.href=u.href;if(u.pathname+u.search===location.pathname+location.search)location.reload()}}});
