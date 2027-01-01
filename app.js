const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T3='https://uzynagash-3d.vercel.app/';
const CAT={
 tarih:['Тарихи орын','#8A5A2B','<path d="M4 21h16M6 21V10M10 21V10M14 21V10M18 21V10M3 10l9-6 9 6z"/>'],
 kesene:['Кесене, зират','#5B4B8A','<path d="M5 21V12a7 7 0 0 1 14 0v9zM12 5V2M10 21v-5a2 2 0 0 1 4 0v5"/>'],
 madeniet:['Мәдениет, музей','#B0416B','<path d="M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z"/>'],
 organ:['Мемлекеттік мекеме','#1F5FA8','<path d="M4 21V8l8-5 8 5v13M4 21h16M9 21v-6h6v6M9 11h.01M15 11h.01"/>'],
 kafe:['Кафе, мейрамхана','#C2541B','<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 1-3 4-3 7h3zM17 3v18"/>'],
 sauda:['Базар, дүкен','#A3720A','<path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>'],
 mektep:['Мектеп, колледж','#2A7A5A','<path d="M2 9l10-5 10 5-10 5zM6 11.5v5c3 3 9 3 12 0v-5M22 9v6"/>'],
 med:['Емхана, аурухана','#C23B3B','<path d="M12 5v14M5 12h14"/>'],
 meshit:['Мешіт','#16808C','<path d="M5 21v-8c0-3 7-4 7-8 0 4 7 5 7 8v8zM10 21v-4a2 2 0 0 1 4 0v4"/>'],
 qyzmet:['Төлем, байланыс','#5A6B2E','<path d="M3 7h18v11H3zM3 11h18M7 15h3"/>'],
 sport:['Спорт','#34679A','<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c5 5 5 11 0 16M12 4c-5 5-5 11 0 16"/>'],
 bank:['Банк','#0E6E62','<path d="M4 20h16M5 17h14M7 17v-6M12 17v-6M17 17v-6M4 9l8-5 8 5z"/>'],
 dari:['Дәріхана','#C23B6A','<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>'],
 vet:['Мал дәріханасы','#7A5A1E','<path d="M8 13c0-2 2-3.500 4-3.500s4 1.500 4 3.500 1.500 2.500 1.500 4.500S15.500 20 12 18.500C8.500 20 6.500 19.500 6.500 17.500S8 15 8 13zM5 10v1M9.500 5v1.500M14.500 5v1.500M19 10v1"/>'],
 zan:['Нотариус','#3D4F8F','<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4"/>'],
 uialy:['Ұялы байланыс','#8A6A00','<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>'],
 tabigat:['Табиғат','#3F7A34','<path d="M3 20l6-11 4 6 3-4 5 9z"/>']};
const ic=(c,k='ic')=>`<span class="${k}" style="background:${CAT[c][1]}"><svg viewBox="0 0 24 24" aria-hidden="true">${CAT[c][2]}</svg></span>`;
const NI={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',services:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',people:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',d3:'<path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>'};
const sv=p=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
NI.media='<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>';NI.taxi='<path d="M4 17v-4l2-6h12l2 6v4zM4 13h16M7 17v2M17 17v2M10 4h4v3h-4z"/>';NI.profile='<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="10" r="3"/><path d="M6 19c1-3 3.500-4.500 6-4.500s5 1.500 6 4.500"/>';
NI.bus='<rect x="4" y="4" width="16" height="14" rx="3"/><path d="M4 12h16M7.500 18v2M16.500 18v2M8 15h.01M16 15h.01"/>';const LG='<img src="images/logo-96.png" width="48" height="48" alt="">';
const nb=(k,l,x='')=>`<button${x} data-go="${k}">${sv(NI[k])}${l}</button>`;
$$('.nav').forEach(n=>n.innerHTML=`<div class="lg"><i>${LG}</i><span>Жамбыл гид</span></div>`+[['home','Басты'],['map','Карта'],['services','Орындар'],['people','Тұлғалар']].map(a=>nb(...a)).join('')+`<a href="${T3}">${sv(NI.d3)}3D ауыл</a><hr class="xt">`+[['bus','Автобус'],['taxi','Такси'],['media','Видеолар'],['profile','Жеке кабинет']].map(a=>nb(...a,' class="xt"')).join(''));
const BK=sv('<path d="m15 18-6-6 6-6"/>');$$('.back').forEach(b=>b.innerHTML=BK);

let D,by={},cat='tarih',mcat='all',cur='home',lm,layer,vlay,gpage=0;const hist=[];
let favs=[];try{favs=JSON.parse(localStorage.getItem('zg-fav')||'[]')}catch(e){}
const TAB={place:'services',districts:'home',monuments:'home',taxi:'home',bus:'home',profile:'home',media:'home'};
function go(id,push=true){
  if(!$('#'+id))return;if(push&&cur!==id&&cur!=='splash')hist.push(location.hash);cur=id;$('#topbar').classList.toggle('sp',id==='splash');
  $$('.screen').forEach(s=>{s.classList.toggle('on',s.id===id);s.inert=s.id!==id});
  $$('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.go===id||(b.dataset.go===TAB[id]&&!(innerWidth>=1100&&['media','bus','taxi','profile'].includes(id)))));
  const sc=$('#'+id+' .scroll');if(sc)sc.scrollTop=0;
  if(id!=='place')try{history.replaceState(null,'','#'+id)}catch(e){}
  if(id==='map')openMap();if(id==='profile')drawFav();if(id==='media')drawVids();
}
const VID=[['DQ_FAxgDJJM','Жамбыл ауданы','2025 жылғы 12 қараша'],['DQV64NPjH25','Мәтібұлақ ауылында жаңа Мәдениет үйі ашылды','2025 жылғы 27 қазан'],['DWLlzexjAV6','Аудандағы Наурыз мерекесі','2026 жылғы 22 наурыз']];
const SOC=[['Әкімдік, Instagram','@zhambyl_audany','https://www.instagram.com/zhambyl_audany/'],['Әкімдік, TikTok','@zhambyl_audany_akimat','https://www.tiktok.com/@zhambyl_audany_akimat'],['Аудан әкімі Нұрлан Ертас, Instagram','@nurlan_yertas','https://www.instagram.com/nurlan_yertas/']];
let vd=false;function drawVids(){if(vd)return;vd=true; // видеолар бет ашылғанда ғана жүктеледі
  $('#vids').innerHTML=VID.map(v=>`<div class="card vid"><iframe loading="lazy" allowfullscreen allow="encrypted-media;picture-in-picture" title="${v[1]}" src="https://www.instagram.com/reel/${v[0]}/embed/"></iframe><p>${v[1]}<small>${v[2]}, @nurlan_yertas</small></p></div>`).join('');
  $('#tts').innerHTML='<div class="card vid tt"><iframe loading="lazy" allowfullscreen allow="encrypted-media" title="Жамбыл ауданы әкімдігінің TikTok парақшасы" src="https://www.tiktok.com/embed/@zhambyl_audany_akimat"></iframe></div>';
  $('#soc').innerHTML=SOC.map(s=>`<a class="card news" target="_blank" rel="noopener" href="${s[2]}"><small>${s[0]}</small><p>${s[1]}</p></a>`).join('');
}
// Такси: мекенжай жазылған хабарлама дайындалады, оны адам өзі жібереді
function taxiLinks(){const a=$('#txa').value.trim(),b=$('#txb').value.trim(),m='Сәлеметсіз бе! Маған такси керек еді.\nҚайдан: '+(a||'...')+'\nҚайда: '+(b||'...');
  $$('[data-tx]').forEach(e=>{const t=D.taxi[e.dataset.tx];e.href=t.w?`https://wa.me/${t.t.slice(1)}?text=${encodeURIComponent(m)}`:`sms:${t.t}?body=${encodeURIComponent(m)}`})}
function back(){const h=hist.pop();route(h&&h!==location.hash?h:'#home',false)}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}

const item=o=>`<button class="card it" data-p="${o.id}">${ic(o.c)}<span><b>${esc(o.n)}</b><small>${esc(o.a)}</small></span></button>`;
const gis=o=>o.g?(o.g[0]==='g'?`https://2gis.kz/almaty/geo/${o.g.slice(1)}`:`https://2gis.kz/almaty/firm/${o.g}`):`https://2gis.kz/almaty/geo/${o.p[1]}%2C${o.p[0]}`;
const way=o=>o.ap?gis(o):`https://2gis.kz/almaty/directions/points/%7C${o.p[1]}%2C${o.p[0]}`;
// Google карта: тексерілген орын болса соның өз беті, мекеме болса аты мен мекенжайы, басқасына нүктесі
const ggl=o=>o.cid?'https://www.google.com/maps?cid='+o.cid:'https://www.google.com/maps/search/?api=1&query='+(o.gp?o.p+'&query_place_id='+o.gp:/\d/.test(o.a)&&!['tarih','kesene','tabigat'].includes(o.c)?encodeURIComponent(o.n+', '+o.a):o.p);
const in3d=o=>o.p[0]>43.193&&o.p[0]<43.250&&o.p[1]>76.278&&o.p[1]<76.359;
const firm=o=>o.g&&o.g[0]!=='g';
const widget=(ids,p,z)=>'https://widgets.2gis.com/widget?type=firmsonmap&options='+encodeURIComponent(JSON.stringify({pos:{lat:p[0],lon:p[1],zoom:z},opt:{city:'almaty'},org:ids.join(',')}));
const tel=t=>t.length<5?t:t.replace(/^(\+7)(\d{3})(\d{3})(\d\d)(\d\d)$/,'$1 $2 $3 $4 $5');

// Әлеуметтік желілер: тек тексерілген ресми парақшалар
const SI={ig:'<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.800 7.200h.01"/>',tt:'<path d="M13 4v11.500a3.500 3.500 0 1 1-3.500-3.500M13 4c.3 2.800 2.200 4.700 5 5"/>',wa:'<path d="M4 20l1.200-4A8 8 0 1 1 8.200 19zM9 9c0 3.500 2.500 6 6 6"/>',web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>'};
const SU={ig:h=>['https://www.instagram.com/'+h+'/','Instagram'],tt:h=>['https://www.tiktok.com/@'+h,'TikTok'],wa:h=>['https://wa.me/'+h,'WhatsApp'],web:h=>[h,'Ресми сайты']};
const socs=o=>o.s?`<div class="socs">${o.s.map(([k,h])=>{const [u,l]=SU[k](h);return `<a href="${esc(u)}" target="_blank" rel="noopener">${sv(SI[k])}<span>${l}</span></a>`}).join('')}</div>`:'';
function feed(o){
  const x=(o.s||[]).find(a=>a[0]==='ig')||(o.s||[]).find(a=>a[0]==='tt');
  if(x)return `<h2 class="fh">Суреттері мен видеолары</h2><div class="card vid feed"><iframe data-k="${x[0]}" loading="lazy" allow="encrypted-media" title="${esc(o.n)}: @${esc(x[1])}" src="${x[0]==='ig'?`https://www.instagram.com/${x[1]}/embed/`:`https://www.tiktok.com/embed/@${x[1]}`}"></iframe></div><p class="src">Мекеменің өз парақшасынан ашылады.</p>`;
  return firm(o)?`<a class="card vcard g2" target="_blank" rel="noopener" href="https://2gis.kz/kk/almaty/gallery/firm/${o.g}"><span class="ic">${sv('<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.500" cy="10" r="1.500"/><path d="M4 18l5-5 4 4 3-3 4 4"/>')}</span><span><b>Сурет пен пікірлер 2GIS-те</b><small>Осы орынның суреттерін, жұмыс уақытын ашу</small></span></a>`:'';
}
const fitFeed=()=>$$('.feed iframe').forEach(f=>{f.style.height=(f.dataset.k==='ig'?Math.round(f.clientWidth*2/3)+150:440)+'px'});addEventListener('resize',fitFeed);
function openPlace(id,push=true){
  const o=by[id];if(!o)return go('home');const f=favs.includes(id),im=o.img||[];
  const near=in3d(o),isLocal=firm(o);
  $('#pbody').innerHTML=`<div class="cover" style="background-color:${CAT[o.c][1]};${im[0]?`background-image:url(${im[0]})`:''}"><button class="back" data-back aria-label="Артқа">${BK}</button><button class="back fav ${f?'on':''}" data-fav="${id}" aria-label="Таңдаулыға сақтау" aria-pressed="${f}">${sv('<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>')}</button>${im[0]?'':ic(o.c)}</div>
  <div class="sec in"><div><h1 class="pl-title">${esc(o.n)}</h1><p class="meta">${CAT[o.c][0]}</p>${o.d?`<p class="desc">${esc(o.d)}</p>`:''}${o.u?`<p class="warn">${esc(o.u)}</p>`:''}
  <div class="card info"><div>${esc(o.a)}</div>${o.t?`<div>Телефон: <a href="tel:${o.t}">${tel(o.t)}</a></div>`:isLocal?`<div>Телефоны 2GIS картасында: <button class="lk" onclick="document.querySelector('#place .wid').scrollIntoView({behavior:'smooth',block:'center'})">көру</button></div>`:''}${(o.ts||[]).map(a=>`<div>${tr(a[0])}: <a href="tel:${a[1]}">${tel(a[1])}</a></div>`).join('')}</div>${socs(o)}
  <div class="acts"><a class="btn btn-teal" target="_blank" rel="noopener" href="${way(o)}">Жол салу (2GIS)</a><a class="btn btn-ghost" target="_blank" rel="noopener" href="${gis(o)}">2GIS-те ашу</a><a class="btn btn-ghost" target="_blank" rel="noopener" href="${ggl(o)}">Google картада ашу</a>${o.sv?`<a class="btn btn-ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${o.p}">Google көше көрінісі</a>`:''}${isLocal&&(o.s||[]).some(a=>a[0]==='ig'||a[0]==='tt')?`<a class="btn btn-ghost" target="_blank" rel="noopener" href="https://2gis.kz/kk/almaty/gallery/firm/${o.g}">2GIS суреттері</a>`:''}${near?`<a class="btn btn-ghost" href="${T3}#${id}">3D ауылда көру</a>`:''}<button class="btn btn-amber" data-go="taxi" data-to="${esc(tr(o.n)+', '+o.a)}">Такси шақыру</button></div>
  ${im.length>1?`<div class="gal">${im.slice(1).map(s=>`<img src="${s}" alt="${esc(o.n)}" loading="lazy">`).join('')}</div>`:''}${o.gp||o.cid?`<a class="card vcard g2" target="_blank" rel="noopener" href="${ggl(o)}"><span class="ic">${sv('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.500"/>')}</span><span><b>Google картадағы суреттер мен пікірлер</b><small>Келушілер түсірген шынайы суреттер</small></span></a>`:''}${feed(o)}</div>
  <div>${isLocal?`<iframe class="wid" loading="lazy" title="2GIS картасы: ${esc(o.n)}" src="${widget([o.g],o.p,16)}"></iframe>`:`<div class="wid" id="mini"></div>`}</div></div>`;
  go('place',push);fitFeed();try{history.replaceState(null,'','#p='+id)}catch(e){}
  if(!isLocal){const m=L.map('mini',{scrollWheelZoom:false}).setView(o.p,near?16:14);tiles().addTo(m);L.marker(o.p,{icon:pin(o.c),alt:o.n}).addTo(m);setTimeout(()=>m.invalidateSize(),320)}
}
const tiles=()=>L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});
const pin=c=>L.divIcon({className:'',iconSize:[26,26],html:ic(c,'pin')});

function openMap(){
  if(!lm){
    lm=L.map('lmap',{zoomControl:false}).setView([43.22,76.25],10);L.control.zoom({position:'topright'}).addTo(lm);tiles().addTo(lm);
    L.polygon(D.border,{color:'#C2541B',weight:3,fillColor:'#F2A33A',fillOpacity:.07,interactive:false}).addTo(lm);
    vlay=L.layerGroup();D.vil.forEach(v=>L.marker([v[1],v[2]],{icon:L.divIcon({className:'vl',iconSize:null,html:esc(tr(v[0]))}),interactive:false,keyboard:false}).addTo(vlay));
    layer=L.layerGroup().addTo(lm);const z=()=>lm.getZoom()>=9&&lm.getZoom()<14?vlay.addTo(lm):vlay.remove();lm.on('zoomend',z);z();drawPins(true);
  }
  setTimeout(()=>lm.invalidateSize(),60);
}
const sel=()=>D.places.filter(o=>mcat==='all'?o.c!=='kafe':o.c===mcat);
function drawPins(fit){
  if(!layer)return;layer.clearLayers();const S=sel();
  S.forEach(o=>L.marker(o.p,{icon:pin(o.c),alt:o.n}).bindPopup(`<div class="pop"><b>${esc(o.n)}</b><button data-p="${o.id}">Толығырақ</button></div>`).addTo(layer));
  if(fit)mcat==='all'?lm.setView([43.19,76.25],innerWidth<900?10:11):lm.fitBounds(L.latLngBounds(S.map(o=>o.p)),{padding:[40,40],maxZoom:15});
}
const GN=25;
function drawGis(){
  const b=$('#gisbox');if(!b.classList.contains('on'))return;
  const S=sel().filter(firm),n=Math.ceil(S.length/GN);gpage%=n||1;const P=S.slice(gpage*GN,gpage*GN+GN);
  if(!P.length){b.innerHTML='<p style="padding:24px">Бұл топтағы орындар 2GIS-те жеке мекеме болып тіркелмеген. Оларды «Аудан картасы» бөлімінен көріңіз.</p>';return}
  const lat=P.map(o=>o.p[0]).sort((a,b)=>a-b),lon=P.map(o=>o.p[1]).sort((a,b)=>a-b),m=P.length>>1,wide=lat[P.length-1]-lat[0]>.12;
  b.innerHTML=`<iframe title="2GIS картасы" src="${widget(P.map(o=>o.g),[lat[m],lon[m]],wide?11:14)}"></iframe><div class="gbar">Белгіні бассаңыз, телефоны мен жұмыс уақыты шығады${n>1?`<button data-gp>Келесі топ (${gpage+1}/${n})</button>`:''}</div>`;
}
function setM(c,fit=true){mcat=c;gpage=0;$$('#mchips .chip').forEach(b=>b.classList.toggle('on',b.dataset.mc===c));drawPins(fit);drawGis()}
function setMV(v){$$('#mseg button').forEach(b=>b.classList.toggle('on',b.dataset.mv===v));$('#gisbox').classList.toggle('on',v==='gis');drawGis()}
function setCat(c){cat=c;$$('#schips .chip').forEach(b=>b.classList.toggle('on',b.dataset.c===c));const S=D.places.filter(o=>o.c===c);$('#scnt').textContent=`${CAT[c][0]}: ${S.length} орын`;$('#slist').innerHTML=S.map(item).join('')}
function drawFav(){$('#flist').innerHTML=favs.filter(i=>by[i]).map(i=>item(by[i])).join('')||'<p class="cnt">Әзірге бос. Орын бетіндегі жүрекшені бассаңыз, осында сақталады.</p>'}
const norm=s=>s.toLowerCase().replace(/[қ]/g,'к').replace(/[ғ]/g,'г').replace(/[әä]/g,'а').replace(/[іi]/g,'и').replace(/[ңñ]/g,'н').replace(/[ұү]/g,'у').replace(/[ө]/g,'о').replace(/[һ]/g,'х').replace(/ы/g,'и');
function search(v){
  const q=norm(v.trim());$('#homebody').hidden=!!q;if(!q){$('#results').innerHTML='';return}
  const a=D.places.filter(o=>norm([o.n,o.a,CAT[o.c][0],tr(o.n),tr(CAT[o.c][0])].join(' ')).includes(q)).slice(0,40),p=D.people.filter(o=>norm([o.n,o.r,tr(o.n)].join(' ')).includes(q)),w=D.vil.filter(o=>norm(o[0]+' '+tr(o[0])).includes(q)).slice(0,8);
  $('#results').innerHTML=(p.length?`<div class="grid" style="margin-bottom:10px">${p.map(o=>`<button class="card it" data-person="${o.id}"><span><b>${esc(o.n)}</b><small>${esc(tr(o.r))}, ${o.y}</small></span></button>`).join('')}</div>`:'')+(w.length?`<div class="grid" style="margin-bottom:10px">${w.map(o=>`<button class="card it" data-v="${esc(o[0])}"><span><b>${esc(o[0])}</b><small>Ауыл, картадан көру</small></span></button>`).join('')}</div>`:'')+`<div class="grid">${a.map(item).join('')}</div>`+(a.length+p.length+w.length?'':'<p class="cnt">Ештеңе табылмады. Басқаша жазып көріңіз.</p>');
}
function village(n){const v=D.vil.find(x=>x[0]===n);if(!v)return;go('map');setMV('osm');setM('all',false);lm.setView([v[1],v[2]],13)}
function person(id){go('people');const e=$('#'+id);if(e)e.scrollIntoView({block:'start'})}
// eGov: порталдың өз беттері ғана ашылады, жеке дерек бұл сайттан өтпейді
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent);
const EG=[['Жиі керек қызметтер',[['services/presale/EDS','ЭЦҚ алу','Электрондық қолтаңбаны қашықтан алу'],['services/presale/P1001','Соттылық туралы анықтама','Тегін, электрондық түрде'],['services/presale/P3061','Мүлік туралы анықтама','Жылжымайтын мүліктің бар-жоғы туралы'],['services/presale/BMG','Телефон нөмірін тіркеу','Мобильді азаматтар базасына қосылу']]],
 ['Басқа мүмкіндіктер',[['','Барлық қызмет','eGov.kz порталының басты беті'],[IOS?'https://apps.apple.com/kz/app/egov-mobile/id1476128386':'https://play.google.com/store/apps/details?id=kz.mobile.mgov','eGov Mobile қосымшасы','Телефонға арналған ресми қосымша'],['https://eotinish.kz/','eOtinish: өтініш жіберу','Әкімдікке, мемлекеттік органға ресми өтініш'],['tel:1414','1414 анықтама орталығы','Мемлекеттік қызметтер туралы тегін кеңес']]]];
function openEgov(){const I='<span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></span>',lg=document.documentElement.lang,U=u=>/^(https|tel):/.test(u)?u:`https://egov.kz/${['ru','en'].includes(lg)?lg:'kk'}/${u}`,tson=D&&D.places.find(o=>o.n.startsWith('ХҚКО'));
  $('#egin').href=U('identity/main');
  $('#egl').innerHTML=EG.map(([h,a])=>`<h3>${h}</h3>`+a.map(e=>{const u=U(e[0]);return`<a class="card it" ${u.startsWith('tel')?'':'target="_blank" rel="noopener"'} ${u.includes('egov.kz')?'data-pop':''} href="${u}">${I}<span><b>${e[1]}</b><small>${e[2]}</small></span></a>`}).join('')).join('')+(tson?`<button class="card it" data-close data-tson>${I}<span><b>Ұзынағаш ХҚКО (ЦОН)</b><small>Мекенжайы мен картасы</small></span></button>`:'');
  const t=$('[data-tson]');if(t)t.onclick=()=>openPlace(tson.id);$('#egov').showModal()}
// Компьютерде eGov бөлек терезе болып ашылады, телефонда жаңа бетте
document.addEventListener('click',e=>{const a=e.target.closest('[data-pop]');if(!a||!matchMedia('(min-width:900px) and (pointer:fine)').matches)return;e.preventDefault();open(a.href,'_blank',`noopener,popup,width=1000,height=760,left=${Math.max(0,screenX+(outerWidth-1000)/2)},top=${Math.max(0,screenY+40)}`)});
function setTheme(t){document.documentElement.dataset.theme=t;$$('[data-theme-set]').forEach(b=>b.classList.toggle('on',b.dataset.themeSet===t));$('meta[name=theme-color]').content=t==='dark'?'#081419':'#0F3D4C';try{localStorage.setItem('zg-theme',t)}catch(e){}}
function route(h,push){h=decodeURIComponent(h.slice(1));if(h.startsWith('p='))openPlace(h.slice(2),push);else if(h&&$('#'+CSS.escape(h))?.classList.contains('screen')&&h!=='place')go(h,push);else if(h)go('home',push)}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-go],[data-p],[data-c],[data-mc],[data-mv],[data-gp],[data-fav],[data-back],[data-theme-set],[data-v],[data-person],[data-cat],[data-theme-tog],[data-egov],[data-sig],[data-close]');if(!el)return;const d=el.dataset;
  if('back'in d)back();else if('themeTog'in d)setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');else if('egov'in d)openEgov();else if('sig'in d)$('#avt').showModal();else if('close'in d)el.closest('dialog').close();else if(d.go){if(d.to){$('#txb').value=d.to;taxiLinks()}go(d.go)}else if(d.p)openPlace(d.p);else if(d.cat){setCat(d.cat);go('services')}else if(d.c)setCat(d.c);else if(d.mc)setM(d.mc);else if(d.mv)setMV(d.mv);
  else if('gp'in d){gpage++;drawGis()}else if(d.v)village(d.v);else if(d.person)person(d.person);else if(d.themeSet)setTheme(d.themeSet);
  else if(d.fav){const i=favs.indexOf(d.fav);i<0?favs.push(d.fav):favs.splice(i,1);el.classList.toggle('on',i<0);el.setAttribute('aria-pressed',i<0);toast(i<0?'Сақталды':'Таңдаулыдан алынды');try{localStorage.setItem('zg-fav',JSON.stringify(favs))}catch(e){}window.syncFav?.()}
});
let saved='light';try{saved=localStorage.getItem('zg-theme')||'light'}catch(e){}setTheme(saved);
$$('.screen').forEach(s=>s.inert=s.id!=='splash');

Promise.all([fetch('data.json').then(r=>r.json()),I18N]).then(([d])=>{D=d;d.places.forEach(o=>by[o.id]=o);const K=Object.keys(CAT);
  $('#tiles').innerHTML=K.map(c=>`<button class="card tile" data-cat="${c}">${ic(c)}${CAT[c][0]}</button>`).join('')+`<button class="card tile" data-go="bus"><span class="ic" style="background:#1B7FA6"><svg viewBox="0 0 24 24">${NI.bus}</svg></span>Автобус</button><button class="card tile" data-go="taxi"><span class="ic" style="background:#D99A12"><svg viewBox="0 0 24 24"><path d="M4 17v-4l2-6h12l2 6v4zM4 13h16M7 17v2M17 17v2M10 4h4v3h-4z"/></svg></span>Такси</button><button class="card tile" data-go="profile"><span class="ic" style="background:#6B7C82"><svg viewBox="0 0 24 24"><path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/></svg></span>Жеке кабинет</button>`;
  $('#top').innerHTML=['tanbaly','zh','su','memorial_saurik','k_nauryzbai','ungirtas'].map(i=>{const o=by[i],m=o.img;return`<button class="card place" data-p="${i}">${m?`<img src="${m[0]}" alt="" loading="lazy">`:`<div class="ph" style="background:${CAT[o.c][1]}">${ic(o.c)}</div>`}<span>${esc(o.n)}</span></button>`}).join('');
  $('#about').innerHTML=`<button class="card it" data-go="districts"><img class="ic" src="images/uzynagash.jpg" alt=""><span><b>24 ауылдық округ</b><small>61 ауыл, 163 мың тұрғын (2021)</small></span></button><button class="card it" data-go="monuments"><img class="ic" src="images/tanbaly.jpg" alt=""><span><b>Қорғаудағы ескерткіштер</b><small>Кесенелер, қорғандар, ежелгі қалашық</small></span></button><button class="card it" data-go="people"><img class="ic" src="images/p-zhambyl.jpg" alt=""><span><b>Ұлы тұлғалар</b><small>${d.people.length} ақын, батыр, өнер адамы</small></span></button>`;
  $('#news').innerHTML='<div class="grid">'+d.news.map(n=>`<a class="card news" target="_blank" rel="noopener" href="${n[2]}"><small>${tr(n[0])}, ${n[3]}</small><p>${esc(n[1])}</p></a>`).join('')+'</div>';
  $('#schips').innerHTML=K.map(c=>`<button class="chip" data-c="${c}">${CAT[c][0]}</button>`).join('');
  $('#mchips').innerHTML='<button class="chip on" data-mc="all">Барлығы</button>'+K.map(c=>`<button class="chip" data-mc="${c}">${CAT[c][0]}</button>`).join('');
  $('#plist').innerHTML=d.people.map(p=>`<article class="card per" id="${p.id}"><div class="top">${p.img?`<img class="av" src="${p.img}" alt="${esc(p.n)}" loading="lazy">`:`<div class="av" aria-hidden="true">${tr(p.n)[0]}</div>`}<div><h3>${esc(p.n)}</h3><small>${p.y}<br>${esc(p.r)}</small></div></div><p>${esc(p.d)}</p>${p.cr?`<p class="cr">${esc(p.cr)}</p>`:''}${p.g||p.m?`<div class="lk">${p.g?`<button data-p="${p.g}">Зираты қайда?</button>`:''}${p.m?`<button data-p="${p.m}">${({madeniet:'Музейі',tarih:'Ескерткіші',mektep:'Атындағы мектеп'})[by[p.m].c]}</button>`:''}</div>`:''}</article>`).join('');
  $('#dlist').innerHTML=d.okr.map(o=>`<${o[2]?`button data-v="${esc(o[2])}"`:'div'} class="card it"><span><b>${o[0]} округі</b><small>${o[1].toLocaleString('ru')} адам</small></span></${o[2]?'button':'div'}>`).join('');
  $('#mlist').innerHTML='<p class="cnt">Алматы облысының жергілікті маңызы бар ескерткіштер тізімі бойынша, ауылдарға топтап берілді.</p>'+d.mon.map(g=>`<h2 style="margin-top:14px">${g[0]}</h2><div class="grid">${g[1].map(m=>`<${m[2]?`button data-p="${m[2]}"`:'div'} class="card it"><span><b>${esc(m[0])}</b><small>${esc(m[1])}</small></span></${m[2]?'button':'div'}>`).join('')}</div>`).join('');
  $('#tlist').innerHTML=d.taxi.map((t,k)=>`<div class="card tx"><b>${esc(t.n)}</b><p>${esc(t.s)}</p><div class="num">${tel(t.t)}</div><div class="acts"><a class="btn btn-amber" href="tel:${t.t}">Қоңырау шалу</a><a class="btn btn-ghost" data-tx="${k}" ${t.w?'target="_blank" rel="noopener"':''}>${t.w?'WhatsApp-қа жіберу':'SMS жіберу'}</a></div><small>Дереккөз: <a href="${t.src}" target="_blank" rel="noopener">${t.sn}</a></small></div>`).join('');
  $('#txa').oninput=$('#txb').oninput=taxiLinks;taxiLinks();
  $('#blist').innerHTML=d.bus.map(b=>`<article class="card bs"><div class="bh"><i>${b.n}</i><div><b>${tr(b.a)} — ${tr(b.b)}</b><p>${tr("Жүру уақыты")}: ${b.h}</p></div></div>${b.i?`<p>${b.i}</p>`:''}${b.f?`<p>${b.f}</p>`:''}<p>${tr('Тасымалдаушы')}: ${tr(b.c)}</p><p>${tr(b.web?'Компания телефоны':'Компанияның ашық нөмірі табылмады, көлік диспетчері')}: <a href="tel:${b.t}">${tel(b.t)}</a></p><div class="acts"><a class="btn btn-amber" target="_blank" rel="noopener" href="https://play.google.com/store/apps/details?id=kz.onay">Оңайдан автобусты көру</a><a class="btn btn-ghost" target="_blank" rel="noopener" href="https://2gis.kz/almaty/route/${b.g}">Бағыты картада</a></div>${b.go?[['go',b.b],['bk',b.a]].map(([k,to])=>`<details><summary>${tr('Аялдамалар')}: → ${tr(to)}</summary><ol>${b[k].map(x=>`<li>${x}</li>`).join('')}</ol></details>`).join(''):''}</article>`).join('');
  $('#srcs').innerHTML='Мекенжайлар: 2GIS, Google Maps, OpenStreetMap. Ауылдар мен халық саны: Уикипедия, Wikidata. Ескерткіштер: облыстың мемлекеттік тізімі.<br>'+tr('Суреттер:')+' '+d.cred.map(c=>`${tr(c[0])} — ${c[1]}`).join('; ')+'. '+tr('Музей суреттері автордың өз қорынан.');
  setCat('tarih');$('#q').oninput=e=>search(e.target.value);route(location.hash,false);
}).catch(()=>toast('Деректер ашылмады. Бетті жаңартып көріңіз.'));
addEventListener('hashchange',()=>D&&route(location.hash,false));
