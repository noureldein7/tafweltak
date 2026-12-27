// تفويلتك v12: أعطال أكتر، بحث سيارات حي، صور حقيقية من ويكيميديا، صوت، شاشة حساب (جاهزة للسيرفر)
(function(){
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const CFG=window.TAF_CFG||{url:"",anon:""};
const BACKEND=!!(CFG.url&&CFG.anon);

// ================= 1) أعطال إضافية =================
const CATN={g:"🔧 عام",d:"⛽ سولار",e:"🔋 كهرباء",h:"🕵️ مخفي وخطير"};
function mkFlow(x,i){
 return{id:"fx"+i,n:x.n,cat:x.cat,re:x.re,
  q:x.qs.map((q,j)=>({k:"q"+j,q:q[0],o:q[1].map(o=>[o[0],o[1]])})),
  r:a=>{const ans=Object.values(a);
   let sc=x.c.map((c,idx)=>({c,idx,s:ans.filter(v=>c[2].split(" ").includes(v)).length}));
   sc.sort((p,q)=>q.s-p.s||p.idx-q.idx);
   let top=sc.slice(0,3);
   let u=x.u;ans.forEach(v=>{if(x.bump&&x.bump[v]!=null)u=Math.max(u,x.bump[v])});
   return{u,t:top.map(z=>z.c[0]),c:top.map(z=>z.c[1])}}}}
FX.forEach((x,i)=>FLOWS.push(mkFlow(x,i)));
FLOWS.forEach(f=>{if(!f.cat)f.cat="g"});
const eCats=["e"],dCats=["d"];
homeChips=function(){AI.flow=null;AI.i=0;AI.a={};
 const ft=S.fuelType||"p";
 const base=[["الزيت امتى؟","q"],["عربيتي عاملة ايه؟","q"],["استهلاكي طبيعي؟","q"]];
 setChips(base.map(x=>[x[0]]),o=>{bot(o[0],1);bot(answer(o[0]))});
 const pref=FLOWS.filter(f=>ft==="e"?f.cat==="e":ft==="d"?f.cat==="d":f.cat==="g").slice(0,5);
 pref.forEach(f=>{const x=document.createElement("button");x.className="sec dg";x.textContent="🔍 "+f.n;x.onclick=()=>{bot(f.n,1);startFlow(f)};chipsBox().appendChild(x)});
 const m=document.createElement("button");m.className="sec";m.textContent="📋 كل الأعطال ("+FLOWS.length+")";m.onclick=catMenu;chipsBox().appendChild(m)};
function catMenu(){bot("اختار النوع:");chipsBox().innerHTML="";
 Object.keys(CATN).forEach(k=>{const n=FLOWS.filter(f=>f.cat===k).length;if(!n)return;const b=document.createElement("button");b.className="sec";b.textContent=CATN[k]+" ("+n+")";b.onclick=()=>{bot(CATN[k],1);listCat(k)};chipsBox().appendChild(b)});
 const bk=document.createElement("button");bk.className="sec";bk.textContent="⬅ رجوع";bk.onclick=homeChips;chipsBox().appendChild(bk)}
function listCat(k){bot("اختار العطل:");chipsBox().innerHTML="";
 FLOWS.filter(f=>f.cat===k).forEach(f=>{const x=document.createElement("button");x.className="sec dg";x.textContent=f.n;x.onclick=()=>{bot(f.n,1);startFlow(f)};chipsBox().appendChild(x)});
 const bk=document.createElement("button");bk.className="sec";bk.textContent="⬅ رجوع";bk.onclick=catMenu;chipsBox().appendChild(bk)}
const _route=route;
route=function(q){q=(q||"").trim();
 if(q&&!AI.slots.length&&!AI.flow&&!FLOWS.find(f=>f.re.test(q))&&!KB.find(k=>k[0].test(q))){
  const tk=q.split(/\s+/).filter(w=>w.length>2).map(w=>w.replace(/^ال/,""));
  const sc=FLOWS.map(f=>({f,s:tk.filter(w=>f.n.replace(/ال/g,"").includes(w)).length})).filter(z=>z.s).sort((a,b)=>b.s-a.s).slice(0,4);
  if(sc.length){bot(q,1);bot("مش متأكد قصدك أنهي، أقرب حاجات لكلامك:");chipsBox().innerHTML="";sc.forEach(z=>{const x=document.createElement("button");x.className="sec dg";x.textContent=z.f.n;x.onclick=()=>{bot(z.f.n,1);startFlow(z.f)};chipsBox().appendChild(x)});const m=document.createElement("button");m.className="sec";m.textContent="📋 كل الأعطال";m.onclick=catMenu;chipsBox().appendChild(m);return}}
 return _route(q)};
KB.push(
[/سولار.{0,15}(احسن|أحسن|الفرق).{0,10}بنزين|بنزين ولا سولار/,"السولار موتوره أقوى عزم وأوفر في الكيلومتر غالباً، لكن الصيانة أغلى (فلتر ودخان وبخاخات)، ومحتاج ورشة متخصصة. الأحسن حسب مشاويرك: لو مشاوير طويلة سولار، ولو مدينة قصيرة بنزين غالباً أريح. ده كلام عام مني."],
[/كهرب.{0,20}(مصر|عندنا|شحن).{0,15}(هينفع|مناسب)|ايه رأيك.{0,10}كهرب/,"العربية الكهربا ليها مميزات (تكلفة تشغيل أقل، صيانة أبسط) لكن شواحن مصر لسه محدودة، والبطارية ممكن تقل مع السنين والحر. اتأكد من شاحن في بيتك قبل ما تشتري. معلومة عامة."],
[/(ليه|ازاي).{0,15}(الفحص|فحص كمبيوتر)/,"فحص الكمبيوتر بيقرا أكواد الأعطال المخزّنة. مش بيقولك القطعة الخربانة بالظبط، بس بيدلّك على الدايرة. اطلب ورقة بالأكواد وسيبها معاك."]);

// ================= 2) صوت =================
const TTS=window.speechSynthesis;let voices=[];
function loadV(){voices=TTS?TTS.getVoices():[]}
if(TTS){loadV();TTS.onvoiceschanged=loadV}
function arVoice(){return voices.find(v=>/^ar[-_]EG/i.test(v.lang))||voices.find(v=>/^ar/i.test(v.lang))||null}
function clean(t){return t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF]/gu,"").replace(/[•\n]+/g," . ")}
function speak(t,_raw){
 if(!_raw&&window.TAFL&&TAFL.hook)return TAFL.hook(t,x=>speak(x,1));
 if(!TTS)return alert("المتصفح ده مفيهوش قراءة صوتية.");
 TTS.cancel();loadV();const v=(window.TAFL&&TAFL.voice&&TAFL.voice(voices))||arVoice();
 if(!v&&!window._ttsWarned){window._ttsWarned=1;bot("جهازك مفيهوش صوت عربي ظاهر للمتصفح. جرّب Chrome على أندرويد وتأكد إن «Speech Services by Google» عليه اللغة العربية. هحاول أقرا بأي حال.")}
 const parts=clean(t).match(/[^.؟?!]{1,180}[.؟?!]?/g)||[t];
 parts.forEach(p=>{const u=new SpeechSynthesisUtterance(p.trim());u.lang=v?v.lang:((window.TAFL&&TAFL.tts)||"ar-EG");if(v)u.voice=v;u.rate=.95;TTS.speak(u)})}
const _bot=bot;
bot=function(t,me){_bot(t,me);const d=$("chat").lastElementChild;
 if(!me&&d&&TTS){const b=document.createElement("button");b.className="spk";b.type="button";b.textContent="🔊";b.title="اسمعها";b.onclick=()=>speak(t);d.appendChild(b);
  if(S.autoSpeak)speak(t)}};
(function(){const h=document.querySelector("#t-ai .card h2");if(!h||!TTS)return;
 const b=document.createElement("button");b.type="button";b.className="sec spk-toggle";b.textContent=S.autoSpeak?"🔊 القراءة شغالة":"🔈 اقرأ الردود";
 b.onclick=()=>{S.autoSpeak=!S.autoSpeak;save();b.textContent=S.autoSpeak?"🔊 القراءة شغالة":"🔈 اقرأ الردود";if(!S.autoSpeak)TTS.cancel()};h.after(b)})();
// ربط الرسالة الترحيبية القديمة
document.querySelectorAll("#chat .msg.bot").forEach(d=>{if(!TTS||d.querySelector(".spk"))return;const t=d.textContent;const b=document.createElement("button");b.className="spk";b.type="button";b.textContent="🔊";b.onclick=()=>speak(t);d.appendChild(b)});
const _home=homeChips;

// ================= 3) سيارات: بحث حي + صورة حقيقية =================
const LANG=q=>/[\u0600-\u06FF]/.test(q)?"ar":"en";
const wget=async(url)=>{const r=await fetch(url);if(!r.ok)throw new Error(r.status);return r.json()};
let sugT=null;
function mkDL(id,input){let dl=document.getElementById(id);if(!dl){dl=document.createElement("datalist");dl.id=id;document.body.appendChild(dl)}input.setAttribute("list",id);return dl}
const dlModel=mkDL("wsug",$("model")),dlMake=mkDL("wmake",$("make"));
function lister(input,dl,getQ,strip){
 input.addEventListener("input",()=>{clearTimeout(sugT);const v=input.value.trim();if(v.length<2)return;
  sugT=setTimeout(async()=>{try{const q=getQ(v),l=LANG(q);
   const j=await wget(`https://${l}.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(q)}&limit=10&namespace=0&format=json&origin=*`);
   dl.innerHTML="";(j[1]||[]).forEach(t=>{const o=document.createElement("option");o.value=strip(t);dl.appendChild(o)})}catch(e){}},350)})}
lister($("model"),dlModel,v=>(($("make").value||"")+" "+v).trim(),t=>{const mk=($("make").value||"").trim();return mk&&t.toLowerCase().startsWith(mk.toLowerCase()+" ")?t.slice(mk.length+1):t});
lister($("make"),dlMake,v=>v+" cars",t=>t);

function yearsIn(txt){const m=(txt||"").slice(0,500).match(/(19|20)\d\d\s*[–\-\u2013to ]+\s*((?:19|20)\d\d|present|today|الآن)?/i);
 if(!m)return null;const a=+m[0].slice(0,4),b=m[2]&&/\d/.test(m[2])?+m[2]:new Date().getFullYear();return[a,b]}
const PH={};
async function findPhoto(){
 const key=[S.make,S.model,S.year].join("|");if(PH[key])return PH[key];
 const q=[S.make,S.model].filter(Boolean).join(" ");
 const mt=(S.model||S.make||"").toLowerCase().split(/\s+/).filter(x=>x.length>1);
 const langs=LANG(q)==="ar"?["ar","en"]:["en","ar"];
 for(const l of langs){
  let j;try{j=await wget(`https://${l}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q+(l==="en"?" car":" سيارة"))}&gsrlimit=6&prop=extracts%7Cpageimages&exintro=1&explaintext=1&exsentences=3&piprop=thumbnail%7Cname&pithumbsize=720&format=json&origin=*`)}catch(e){continue}
  let ps=Object.values((j.query||{}).pages||{}).filter(p=>p.thumbnail&&p.pageimage&&mt.some(t=>p.title.toLowerCase().includes(t))).sort((a,b)=>a.index-b.index);
  const y=+S.year;
  ps.sort((a,b)=>{const ra=yearsIn(a.extract),rb=yearsIn(b.extract);const ia=ra&&y>=ra[0]&&y<=ra[1]?0:1,ib=rb&&y>=rb[0]&&y<=rb[1]?0:1;return ia-ib||a.index-b.index});
  for(const p of ps.slice(0,4)){
   try{const c=await wget(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent("File:"+p.pageimage)}&prop=imageinfo&iiprop=extmetadata%7Curl&format=json&origin=*`);
    const pg=Object.values((c.query||{}).pages||{})[0];const ii=pg&&pg.imageinfo&&pg.imageinfo[0];if(!ii)continue;
    const m=ii.extmetadata||{};const lic=(m.LicenseShortName||{}).value||"";
    if(!/(CC|public domain|PD|GFDL|cc0)/i.test(lic)||/(non-free|fair use)/i.test(lic))continue;
    const tmp=document.createElement("div");tmp.innerHTML=(m.Artist||{}).value||"";const artist=(tmp.textContent||"").trim().slice(0,70);
    const r={url:p.thumbnail.source,title:p.title,artist,lic,licUrl:(m.LicenseUrl||{}).value||"",page:ii.descriptionurl,exact:(yearsIn(p.extract)&&+S.year>=yearsIn(p.extract)[0]&&+S.year<=yearsIn(p.extract)[1])};
    PH[key]=r;return r}catch(e){}}}
 PH[key]={none:1};return PH[key]}
const REQ=[["make","الماركة"],["model","الموديل"],["year","سنة الصنع"],["fuelType","نوع الوقود"],["color","اللون"],["cond","الحالة"]];
const missing=()=>REQ.filter(r=>!S[r[0]]).map(r=>r[1]);
async function photoBlock(){const box=$("phBox");if(!box)return;
 const miss=missing();
 if(miss.length){box.innerHTML=`<div class="phwait">📷 الصورة هتظهر لما تكمّل: ${miss.join("، ")}</div>`;return}
 box.innerHTML='<div class="phwait">بدوّر على صورة للموديل...</div>';
 const key=[S.make,S.model,S.year].join("|");
 let r;try{r=await findPhoto()}catch(e){r={err:1}}
 if(key!==[S.make,S.model,S.year].join("|")||missing().length)return;
 if(r.err)box.innerHTML='<div class="phwait">مقدرتش أوصل لمصدر الصور دلوقتي (النت). جرّب بعدين.</div>';
 else if(r.none)box.innerHTML='<div class="phwait">مفيش صورة بترخيص حر للموديل ده على ويكيميديا. (التغطية جزئية، ومش كل موديل ليه صورة.)</div>';
 else box.innerHTML=`<figure class="cph"><img src="${esc(r.url)}" alt="${esc(S.make+" "+S.model)}" loading="lazy"><figcaption>📷 ${esc(r.artist||"مجهول")} · <a href="${esc(r.licUrl||r.page)}" target="_blank" rel="noopener">${esc(r.lic)}</a> · <a href="${esc(r.page)}" target="_blank" rel="noopener">ويكيميديا</a>${r.exact?"":" · صورة الموديل بشكل عام، ممكن الجيل يختلف عن سنتك"}</figcaption></figure>`}
const _cvr=carViewRender;
carViewRender=function(k){_cvr(k);const cv=$("carView");if(!cv||!cv.innerHTML)return;
 const sc=cv.querySelector(".scene");
 if(sc){const c=car();const sub=[S.year||"",({p:"بنزين",d:"سولار",e:"كهرباء"})[S.fuelType]||"",S.color||"",S.cond||""].filter(Boolean).join(" · ");
  const h=document.createElement("div");h.className="chead";h.innerHTML=`<b>${esc(c.n)}</b><span>${esc(sub)}</span>`;sc.replaceWith(h);
  const ph=document.createElement("div");ph.id="phBox";h.after(ph)}
 cv.querySelectorAll("small.note").forEach(n=>{if(/الرسم/.test(n.textContent))n.remove()});
 cv.querySelectorAll(".wk img").forEach(i=>i.remove());
 photoBlock()};
// لا نحط وقود افتراضي لوحده: اختيار المستخدم بس
$("lookup").onclick=null;
$("lookup").onclick=lookup;

// ================= 4) حساب + سيرفر (جاهز، متوقف لحد ما نضيف الإعدادات) =================
const SK="taf_sess";
const sess=()=>{try{return JSON.parse(localStorage.getItem(SK)||"null")}catch(e){return null}};
const setSess=s=>s?localStorage.setItem(SK,JSON.stringify(s)):localStorage.removeItem(SK);
const H=(tok)=>({"Content-Type":"application/json","apikey":CFG.anon,"Authorization":"Bearer "+(tok||CFG.anon)});
async function api(path,opt){const r=await fetch(CFG.url+path,opt);const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
 if(!r.ok)throw new Error((j&&(j.msg||j.error_description||j.message||j.error))||("HTTP "+r.status));return j}
const toSess=(j,username,email)=>({access:j.access_token,refresh:j.refresh_token,exp:Date.now()+((j.expires_in||3600)-60)*1000,uid:j.user.id,username:username||(j.user.user_metadata||{}).username||"",email:email||j.user.email});
async function signUp(email,pw,username){const j=await api("/auth/v1/signup",{method:"POST",headers:H(),body:JSON.stringify({email,password:pw,data:{username}})});
 if(j&&j.access_token){const s=toSess(j,username,email);setSess(s);return{ok:1,sess:s}}return{ok:1,confirm:1}}
async function signIn(email,pw){const j=await api("/auth/v1/token?grant_type=password",{method:"POST",headers:H(),body:JSON.stringify({email,password:pw})});const s=toSess(j,null,email);setSess(s);return s}
async function fresh(){let s=sess();if(!s)return null;if(Date.now()<s.exp)return s;
 try{const j=await api("/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:H(),body:JSON.stringify({refresh_token:s.refresh})});s=toSess(j,s.username,s.email);setSess(s);return s}catch(e){return s}}
const PRIV=["plate","chassis","engNo","mine"]; // لا تترفع للسيرفر قبل سياسة الخصوصية
const pub=()=>{const o={};Object.keys(S).forEach(k=>{if(!PRIV.includes(k)&&k[0]!=="_")o[k]=S[k]});return o};
let lastPush="";
async function push(){const s=await fresh();if(!BACKEND||!s)return;const d=JSON.stringify(pub());if(d===lastPush)return;
 try{await api("/rest/v1/app_data?on_conflict=user_id",{method:"POST",headers:{...H(s.access),"Prefer":"resolution=merge-duplicates,return=minimal"},body:JSON.stringify([{user_id:s.uid,username:s.username,data:pub(),updated_at:new Date().toISOString()}])});lastPush=d;chip()}catch(e){chip("⚠️ مش متزامن")}}
async function pull(){const s=await fresh();if(!BACKEND||!s)return;
 try{const j=await api(`/rest/v1/app_data?select=data&user_id=eq.${s.uid}`,{headers:H(s.access)});
  if(j&&j[0]&&j[0].data){const keep={};PRIV.forEach(k=>keep[k]=S[k]);Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,j[0].data,keep);S.acctDone=1;save();lastPush=JSON.stringify(pub());
   ["make","model","year","color","odo","plate"].forEach(i=>{if($(i)&&S[i]!=null)$(i).value=S[i]});adaptParts();render();carViewRender();fuelUI()}}catch(e){}}
setInterval(push,6000);

function chip(msg){let c=$("acctChip");const s=sess();const nm=s?s.username||s.email:S.localName;
 if(!nm){if(c)c.remove();return}
 if(!c){c=document.createElement("button");c.id="acctChip";c.type="button";c.onclick=()=>{if(confirm("تسجّل خروج؟ بياناتك على الموبايل هتفضل.")){setSess(null);S.acctDone=0;S.localName=null;save();location.reload()}};document.body.appendChild(c)}
 c.textContent=msg||("👤 "+nm+(s?" ☁️":""))}

function acctUI(){
 if(S.acctDone||sess()){chip();return}
 const o=document.createElement("div");o.id="acct";
 o.innerHTML=`<div class="ac-card" id="acA"><img src="images/logo.jpg" alt="" class="sp-logo"><h2>أهلاً بيك في تفويلتك</h2>
 ${BACKEND?"":'<div class="alert info">السيرفر لسه مش متوصّل في النسخة التجريبية دي. الاسم هيتحفظ على موبايلك بس، والإيميل والباسورد هيتفعّلوا لما نوصّل السيرفر.</div>'}
 <label>اسم المستخدم</label><input id="acU" placeholder="مثلاً: nour" autocomplete="username" maxlength="30">
 <label>الإيميل</label><input id="acE" type="email" inputmode="email" placeholder="name@example.com" autocomplete="email" ${BACKEND?"":"disabled"}>
 <label>الباسورد (8 حروف على الأقل)</label><input id="acP" type="password" autocomplete="new-password" ${BACKEND?"":"disabled"}>
 <div class="ac-msg" id="acM"></div>
 <button id="acGo">${BACKEND?"إنشاء حساب":"كمّل"}</button>
 ${BACKEND?'<button class="sec" id="acIn">عندي حساب، دخول</button>':""}
 ${BACKEND?'<button class="sec" id="acSkip">كمّل بدون حساب (على موبايلي بس)</button>':""}
 <small>بياناتك الأساسية (العربية، البنزين، المشاوير) بس هي اللي بتتحفظ. رقم اللوحة والشاسيه والموتور مش بتترفع على السيرفر.</small></div>
 <div class="ac-card" id="acB" style="display:none"><h2>عربيتك إيه؟</h2>
 <label>الماركة</label><input id="acMk" list="wmake" placeholder="ماركة عربيتك" autocomplete="off">
 <label>الموديل</label><input id="acMd" list="wsug" placeholder="موديل عربيتك" autocomplete="off">
 <label>بتشرب إيه؟</label><div class="chips" id="acF"><button class="sec" data-v="p">بنزين</button><button class="sec" data-v="d">سولار</button><button class="sec" data-v="e">كهرباء</button></div>
 <label>سنة الصنع</label><input id="acY" type="number" inputmode="numeric" placeholder="مثلاً 2015">
 <div class="ac-msg" id="acM2"></div><button id="acDone">ابدأ</button><button class="sec" id="acLater">بعدين</button></div>`;
 document.body.appendChild(o);
 const $a=id=>document.getElementById(id),msg=(t,b)=>{$a(b?"acM2":"acM").textContent=t||""};
 $a("acMk").addEventListener("input",()=>{$("make").value=$a("acMk").value;$("make").dispatchEvent(new Event("input"))});
 $a("acMd").addEventListener("input",()=>{$("model").value=$a("acMd").value;$("model").dispatchEvent(new Event("input"))});
 let fuel=null;$a("acF").querySelectorAll("button").forEach(b=>b.onclick=()=>{fuel=b.dataset.v;$a("acF").querySelectorAll("button").forEach(x=>x.classList.toggle("fon",x===b))});
 const toCar=()=>{$a("acA").style.display="none";$a("acB").style.display="block"};
 const finish=(save1)=>{if(save1){const mk=$a("acMk").value.trim(),md=$a("acMd").value.trim(),y=+$a("acY").value;
   if(mk)S.make=mk;if(md)S.model=md;if(fuel){S.fuelType=fuel;adaptParts()}if(y>=1900&&y<=2100)S.year=y;
   $("make").value=S.make||"";$("model").value=S.model||"";$("year").value=S.year||"";
   $("fuelType").querySelectorAll("button").forEach(b=>b.classList.toggle("fon",b.dataset.v===S.fuelType))}
  S.acctDone=1;save();o.classList.add("out");setTimeout(()=>o.remove(),500);chip();render();carViewRender();fuelUI();push()};
 $a("acDone").onclick=()=>finish(1);$a("acLater").onclick=()=>finish(0);
 const sk=$a("acSkip");if(sk)sk.onclick=()=>{S.localName=$a("acU").value.trim()||"ضيف";toCar()};
 const need=()=>{const u=$a("acU").value.trim(),e=$a("acE").value.trim(),p=$a("acP").value;
  if(u.length<2){msg("اكتب اسم مستخدم (حرفين على الأقل)");return null}
  if(!BACKEND)return{u};
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){msg("اكتب إيميل صحيح");return null}
  if(p.length<8){msg("الباسورد 8 حروف على الأقل");return null}return{u,e,p}};
 $a("acGo").onclick=async()=>{const v=need();if(!v)return;
  if(!BACKEND){S.localName=v.u;save();return toCar()}
  msg("لحظة...");try{const r=await signUp(v.e,v.p,v.u);if(r.confirm){msg("بعتنالك إيميل تأكيد على "+v.e+". افتحه وبعدين اضغط «عندي حساب، دخول».");return}
   S.localName=null;save();msg("");toCar()}catch(e){msg("مقدرتش أعمل الحساب: "+e.message)}};
 const inb=$a("acIn");if(inb)inb.onclick=async()=>{const e=$a("acE").value.trim(),p=$a("acP").value;if(!e||!p)return msg("اكتب الإيميل والباسورد");
  msg("لحظة...");try{await signIn(e,p);await pull();msg("");S.acctDone=1;save();o.classList.add("out");setTimeout(()=>o.remove(),500);chip()}catch(x){msg("الدخول فشل: "+x.message)}};
}
// بعد السبلاتش
acctUI();
if(BACKEND&&sess())pull();
window._taf12={BACKEND,missing,speak,photoBlock,findPhoto,signUp,signIn,push,pull,FXN:FX.length};
})();
