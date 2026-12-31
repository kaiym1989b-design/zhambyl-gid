// Жеке кабинет: Supabase Auth. Құпиясөз ашық күйінде еш жерде сақталмайды.
const SB='https://rblmvtnnsulgyeiblnrp.supabase.co',SK='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJibG12dG5uc3VsZ3llaWJsbnJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQwMTQ5MzEsImV4cCI6MjEwOTU5MDkzMX0.ZfxCbeNN7wU6Zz96BDP1VXpJeSc-r4P5rmX3wBfyAZo'; // ашық (anon) кілт, базаны RLS қорғайды
let SES=null,ME=null,amode='up';
try{SES=JSON.parse(localStorage.getItem('zg-ses')||'null')}catch(e){}
const keep=s=>{SES=s&&{a:s.access_token,r:s.refresh_token,x:Date.now()+s.expires_in*1000,id:s.user.id,e:s.user.email};try{SES?localStorage.setItem('zg-ses',JSON.stringify(SES)):localStorage.removeItem('zg-ses')}catch(e){}};
async function call(path,o={},tok=SK){
  const r=await fetch(SB+path,{method:o.m||'GET',headers:{apikey:SK,Authorization:'Bearer '+tok,'Content-Type':'application/json',...(o.h||{})},body:o.b?JSON.stringify(o.b):undefined});
  const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}return{ok:r.ok,st:r.status,j};
}
let rfr=null;
async function token(){
  if(!SES)return null;if(SES.x-Date.now()>60000)return SES.a;
  rfr??=call('/auth/v1/token?grant_type=refresh_token',{m:'POST',b:{refresh_token:SES.r}}).then(r=>{if(r.ok)keep(r.j);else if(r.st>=400&&r.st<500&&r.st!==429){keep(null);ME=null}}).finally(()=>rfr=null);
  await rfr;return SES?.a||null;
}
async function loadMe(){
  const t=await token();if(!t){ME=null;return drawAcc()}
  const r=await call('/rest/v1/zg_profiles?select=full_name,phone,lang,favs&id=eq.'+SES.id,{},t);
  if(r.ok&&r.j?.[0]){ME=r.j[0];const u=[...new Set([...favs,...ME.favs])];const diff=u.length!==ME.favs.length;favs.splice(0,favs.length,...u);try{localStorage.setItem('zg-fav',JSON.stringify(favs))}catch(e){}if(diff)syncFav();if(D)drawFav()}
  drawAcc();
}
async function patch(b){const t=await token();if(!t)return false;return(await call('/rest/v1/zg_profiles?id=eq.'+SES.id,{m:'PATCH',b,h:{Prefer:'return=minimal'}},t)).ok}
let sft;window.syncFav=()=>{if(!ME)return;clearTimeout(sft);sft=setTimeout(()=>{ME.favs=[...favs];patch({favs:ME.favs}).catch(()=>{})},600)};
const ERR={name:'Аты-жөніңізді толық жазыңыз.',email:'Пошта дұрыс жазылмаған.',phone:'Телефонды +7 700 000 00 00 түрінде жазыңыз.',password:'Құпиясөз кемінде 8 таңба болуы керек.',consent:'Деректерді сақтауға келісім белгісін қойыңыз.',exists:'Бұл пошта бұрын тіркелген. «Кіру» бөлімін ашыңыз.',limit:'Тіркелу тым жиі болды. Бір сағаттан кейін қайталаңыз.',cred:'Пошта немесе құпиясөз қате.',server:'Байланыс болмады. Қайталап көріңіз.'};
const fld=(n,l,t,ac,v='',x='')=>`<label class="fld">${l}<input name="${n}" type="${t}" autocomplete="${ac}" value="${esc(v)}" ${x} required></label>`;
function phone(s){s=s.replace(/[^\d+]/g,'');if(/^8\d{10}$/.test(s))s='+7'+s.slice(1);else if(/^7\d{10}$/.test(s))s='+'+s;return/^\+\d{10,15}$/.test(s)?s:null}
function drawAcc(){
  const b=$('#acb');b.classList.toggle('in',!!ME);b.innerHTML=ME?esc(ME.full_name.trim()[0].toUpperCase()):sv('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.500-4 4.500-6 8-6s6.500 2 8 6"/>');
  const a=$('#acc');
  if(ME){
    a.innerHTML=`<div class="card who"><i data-noi18n>${esc(ME.full_name.trim()[0].toUpperCase())}</i><span data-noi18n><b>${esc(ME.full_name)}</b><small>${esc(SES.e)}</small><small>${esc(tel(ME.phone))}</small></span></div>
    <form id="fe" novalidate>${fld('name','Аты-жөніңіз','text','name',ME.full_name,'maxlength="100"')}${fld('phone','Телефон нөмірі','tel','tel',tel(ME.phone))}<p class="err" role="alert"></p>
    <div class="two"><button class="btn btn-teal">Сақтау</button><button type="button" class="btn btn-ghost" id="out">Шығу</button></div></form><button class="dang" id="del">Аккаунтты өшіру</button>`;
    $('#fe').onsubmit=save;$('#out').onclick=logout;$('#del').onclick=()=>$('#deld').showModal();return;
  }
  const up=amode==='up';
  a.innerHTML=`<div class="seg tabs"><button data-am="up" class="${up?'on':''}">Тіркелу</button><button data-am="in" class="${up?'':'on'}">Кіру</button></div>
  <p class="hint">Тіркелсеңіз, таңдаулы орындарыңыз сақталып, басқа құрылғыдан да ашылады.</p>
  <form id="fa" novalidate>${up?fld('name','Аты-жөніңіз','text','name','','maxlength="100"'):''}${fld('email','Электрондық пошта','email','email','','inputmode="email" placeholder="name@mail.kz"')}${up?fld('phone','Телефон нөмірі','tel','tel','','placeholder="+7 700 000 00 00"'):''}${fld('password',up?'Құпиясөз (кемінде 8 таңба)':'Құпиясөз','password',up?'new-password':'current-password','','maxlength="72"')}
  ${up?'<label class="chk"><input type="checkbox" name="consent"><span>Аты-жөнімді, поштамды және телефонымды осы сайтта сақтауға келісемін. Кабинеттен кез келген уақытта өшіре аламын.</span></label>':''}
  <p class="err" role="alert"></p><button class="btn btn-amber">${up?'Тіркелу':'Кіру'}</button></form>`;
  a.querySelectorAll('[data-am]').forEach(x=>x.onclick=()=>{amode=x.dataset.am;drawAcc()});$('#fa').onsubmit=submit;
}
const busy=(f,on,l)=>{const b=f.querySelector('.btn:not([type=button])');b.disabled=on;b.textContent=on?'Күте тұрыңыз…':l};
const fail=(f,k)=>{f.querySelector('.err').textContent=ERR[k]||ERR.server;f.elements[{cred:'password',exists:'email'}[k]||k]?.focus?.()};
async function signIn(email,password){const r=await call('/auth/v1/token?grant_type=password',{m:'POST',b:{email,password}});if(r.ok){keep(r.j);await loadMe();return ME?'ok':'server'}return r.st===400||r.st===422?'cred':r.st===429?'limit':'server'}
async function submit(e){
  e.preventDefault();const f=e.target,up=amode==='up',v=n=>f.elements[n]?.value.trim()||'',email=v('email').toLowerCase(),pw=f.elements.password.value;f.querySelector('.err').textContent='';
  if(up&&v('name').length<3)return fail(f,'name');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))return fail(f,'email');
  const ph=up&&phone(v('phone'));if(up&&!ph)return fail(f,'phone');if(up?pw.length<8:!pw)return fail(f,'password');if(up&&!f.elements.consent.checked)return fail(f,'consent');
  const l=up?'Тіркелу':'Кіру';busy(f,true,l);let k='server';
  try{
    if(up){const r=await call('/functions/v1/zg-account',{m:'POST',b:{action:'register',name:v('name'),email,phone:ph,password:pw,lang:LANG,consent:true}});k=r.ok?await signIn(email,pw):r.j?.error||'server'}
    else k=await signIn(email,pw);
  }catch(x){}
  if(k==='ok')toast(up?'Тіркелдіңіз. Қош келдіңіз!':'Қош келдіңіз!');else if(f.isConnected){busy(f,false,l);fail(f,k)}
}
async function save(e){
  e.preventDefault();const f=e.target,n=f.elements.name.value.trim().replace(/\s+/g,' '),p=phone(f.elements.phone.value);f.querySelector('.err').textContent='';
  if(n.length<3)return fail(f,'name');if(!p)return fail(f,'phone');busy(f,true,'Сақтау');let ok=false;try{ok=await patch({full_name:n,phone:p,lang:LANG})}catch(x){}
  if(ok){ME.full_name=n;ME.phone=p;drawAcc();toast('Сақталды')}else{busy(f,false,'Сақтау');fail(f,'server')}
}
async function logout(){const t=SES?.a;if(t)call('/auth/v1/logout?scope=local',{m:'POST'},t).catch(()=>{});keep(null);ME=null;amode='in';clearFav();drawAcc();toast('Кабинеттен шықтыңыз')}
// Ортақ компьютерде келесі адамға көрінбеуі үшін
function clearFav(){clearTimeout(sft);favs.splice(0);try{localStorage.removeItem('zg-fav')}catch(e){}if(D)drawFav()}
$('#dely').onclick=async()=>{const b=$('#dely');b.disabled=true;let ok=false;try{ok=(await call('/functions/v1/zg-account',{m:'POST',b:{action:'delete'}},await token())).ok}catch(x){}b.disabled=false;$('#deld').close();
  if(ok){keep(null);ME=null;amode='up';clearFav();drawAcc();toast('Аккаунт өшірілді')}else toast(ERR.server)};
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
drawAcc();if(SES)loadMe().catch(()=>{});
