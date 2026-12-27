// تفويلتك v13: بيانات عربيتك انت بس (fueleconomy.gov) + اختيار اللغة واللهجة (ترجمة آلية)
(function(){
const AR=/[\u0600-\u06FF]/, ARB="\\u0621-\\u063A\\u0641-\\u065F\\u0671-\\u06D3";
const $=id=>document.getElementById(id);
const sv=()=>{try{save()}catch(e){}};
// (v13) نظّف عربية كورولا اللي اتحطت أوتوماتيك من نسخ قديمة (من غير سنة/لون/عداد/لوحة يعني مش من إدخالك)
if(S.make==="تويوتا"&&S.model==="corolla"&&!S.year&&!S.color&&!S.odo&&!S.plate&&!S.cc&&!S.l100&&!S._carUser){S.make=null;S.model=null;save();["make","model"].forEach(i=>{if($(i))$(i).value=""});try{render();carViewRender();adaptParts()}catch(e){}}
["make","model"].forEach(i=>$(i)&&$(i).addEventListener("input",()=>{S._carUser=1}));
// ================= 1) بيانات عربيتك بس =================
const AMK={"تويوتا":"Toyota","هيونداي":"Hyundai","كيا":"Kia","نيسان":"Nissan","شيفروليه":"Chevrolet","شيفرولية":"Chevrolet","رينو":"Renault","فيات":"Fiat","سكودا":"Skoda","شيري":"Chery","ميتسوبيشي":"Mitsubishi","ميتسوبيسي":"Mitsubishi","هوندا":"Honda","مازدا":"Mazda","سوزوكي":"Suzuki","فورد":"Ford","بي ام دبليو":"BMW","مرسيدس":"Mercedes-Benz","اودي":"Audi","أودي":"Audi","فولكس":"Volkswagen","فولكس فاجن":"Volkswagen","بيجو":"Peugeot","سيتروين":"Citroen","لكزس":"Lexus","سوبارو":"Subaru","جيب":"Jeep","دودج":"Dodge","تسلا":"Tesla","فولفو":"Volvo","بورش":"Porsche"};
const AMD={"لانسر":"Lancer","كورولا":"Corolla","النترا":"Elantra","إلنترا":"Elantra","سيراتو":"Forte","صني":"Versa","اوكتافيا":"Octavia","أوكتافيا":"Octavia","اكورد":"Accord","سيفيك":"Civic","كامري":"Camry","لانسر ايفو":"Lancer Evolution"};
const nz=t=>(t||"").toLowerCase().replace(/[^a-z0-9\u0600-\u06FF ]+/g," ").replace(/\s+/g," ").trim();
const API="https://www.fueleconomy.gov/ws/rest/vehicle/";
const jget=async p=>{const r=await fetch(API+p,{headers:{Accept:"application/json"}});if(!r.ok)throw new Error(r.status);return r.json()};
const items=j=>{const m=j&&j.menuItem;return !m?[]:Array.isArray(m)?m:[m]};
function box(){let b=$("specBox");if(!b){b=document.createElement("div");b.id="specBox";const cv=$("carView");cv.parentNode.insertBefore(b,cv.nextSibling)}return b}
let specTok=0;
async function specFetch(){
 const tok=++specTok,b=box(),f=S.fuelType||"p";
 const mk0=(S.make||"").trim(),md0=(S.model||"").trim(),yr=+(($("year")||{}).value||S.year||0);
 if(!mk0||!md0){b.innerHTML="";return}
 if(typeof matchCar==="function"&&matchCar()){b.innerHTML="";return}
 if(!yr||yr<1984||yr>2027){b.innerHTML='<div class="alert info">اكتب سنة الصنع في «تفاصيل العربية» واضغط «هات بيانات العربية» تاني، وأنا أجيب مواصفات عربيتك انت بالظبط (المحرك والاستهلاك).</div>';return}
 b.innerHTML='<div class="alert info">بجيب مواصفات عربيتك من fueleconomy.gov...</div>';
 try{
  const mk=AMK[mk0]||mk0,mdq=AMD[md0]||md0;
  const makes=items(await jget("menu/make?year="+yr)).map(x=>x.value);
  const mm=makes.find(x=>nz(x)===nz(mk))||makes.find(x=>nz(x).startsWith(nz(mk)))||makes.find(x=>nz(mk).startsWith(nz(x)));
  if(!mm)throw{nf:1};
  const tok1=nz(mdq).split(" ")[0];
  const models=items(await jget(`menu/model?year=${yr}&make=${encodeURIComponent(mm)}`)).map(x=>x.value).filter(x=>nz(x).startsWith(tok1)||nz(mdq).startsWith(nz(x)));
  if(!models.length)throw{nf:1};
  const ex=models.filter(x=>nz(x)===nz(mdq));if(ex.length){models.length=0;ex.forEach(x=>models.push(x))}
  models.sort((a,b)=>(nz(a)===nz(mdq)?-1:0)-(nz(b)===nz(mdq)?-1:0)||a.length-b.length);
  let opts=[];
  for(const m of models.slice(0,3)){const o=items(await jget(`menu/options?year=${yr}&make=${encodeURIComponent(mm)}&model=${encodeURIComponent(m)}`));o.forEach(x=>opts.push({id:x.value,t:x.text,model:m}))}
  if(tok!==specTok)return;
  {const seen=new Set();opts=opts.filter(o=>{const k=o.t;if(seen.has(k))return false;seen.add(k);return true})}
  if(!opts.length)throw{nf:1};
  const ev=f==="e";
  const fit=opts.filter(o=>ev?/electric|ev/i.test(o.t)||/i-MiEV|Tesla|Leaf|Bolt/i.test(o.model):!/electric/i.test(o.t));
  if(fit.length)opts=fit;
  opts=opts.slice(0,10);
  window._specOpts={mm,yr,opts};
  b.innerHTML=`<div class="alert info"><b>مواصفات عربيتك (${yr} ${mm} ${opts[0].model})</b><br>اختار شكل محرك عربيتك، وأنا أستعمل أرقامه بدل أي رقم عام. <small>المصدر: fueleconomy.gov (حكومة أمريكا) وده للنسخة الأمريكية، ولو نسخة مصر مختلفة (محرك تاني مثلاً) عدّل الأرقام تحت.</small></div><div class="chips" id="specChips">${opts.map((o,i)=>`<button class="sec" data-i="${i}" data-notr="1">${o.t.replace(/</g,"&lt;")}</button>`).join("")}</div>`;
  b.querySelectorAll("#specChips button").forEach(x=>x.onclick=()=>specPick(+x.dataset.i));
  if(opts.length===1)specPick(0);
 }catch(e){if(tok!==specTok)return;
  b.innerHTML=e&&e.nf?'<div class="alert info">ملقيتش عربيتك دي (بالسنة دي) في قاعدة fueleconomy.gov، وهي بتغطي عربيات السوق الأمريكي بس. اكتب أرقام عربيتك من الكتيب تحت، ومش هحط رقم من عربية تانية.</div>':'<div class="alert info">مقدرتش أوصل لمصدر المواصفات دلوقتي (النت أو الموقع). جرّب تاني بعدين، أو اكتب الأرقام بإيدك تحت.</div>'}
}
async function specPick(i){
 const o=window._specOpts.opts[i],b=box();
 try{const v=await jget("/"+o.id);const ev=(S.fuelType||"p")==="e";
  const l100=ev?(v.combE?+(+v.combE/1.609).toFixed(1):0):+(235.215/(+v.comb08||0)).toFixed(1);
  const cc=ev?0:Math.round((+v.displ||0)*1000);
  if(!l100||!isFinite(l100))throw 0;
  S.cc=cc||null;S.l100=l100;S.spec={id:o.id,year:+v.year,make:v.make,model:v.model,opt:o.t,cc,l100,url:"https://www.fueleconomy.gov/feg/Find.do?action=sbs&id="+o.id};
  sv();render();carViewRender();fuelUI();
  if($("srcList")&&$("t-src").classList.contains("on"))srcRender();
  b.insertAdjacentHTML("beforeend",`<div class="alert ok">اتحفظت أرقام عربيتك: ${cc?cc+" سي سي، ":""}${l100} ${ev?"ك.و.س":"ل"}/100كم <a href="${S.spec.url}" target="_blank" rel="noopener">المصدر</a></div>`);
 }catch(e){b.insertAdjacentHTML("beforeend",'<div class="alert info">الاختيار ده معندوش أرقام استهلاك في المصدر.</div>')}
}
let dt;const later=()=>{clearTimeout(dt);dt=setTimeout(specFetch,400)};
["lookup","saveCar"].forEach(i=>$(i)&&$(i).addEventListener("click",later));
$("year")&&$("year").addEventListener("change",later);
if(S.spec)setTimeout(()=>{},0);

// ================= 2) اللغات =================
const D=window.TAF_DICT||{};
const GULF={"ازاي":"كيف","إزاي":"كيف","ايه":"وش","إيه":"وش","ليه":"ليش","دلوقتي":"الحين","دلوقت":"الحين","عايز":"أبي","عاوز":"أبي","كده":"كذا","ده":"هذا","دي":"هذي","دول":"هذولا","فين":"وين","امتى":"متى","إمتى":"متى","مفيش":"ما فيه","لسه":"للحين","كمان":"بعد","أوي":"مرة","قوي":"مرة","كتير":"كثير","شوية":"شوي","مش":"مو","عربية":"سيارة","العربية":"السيارة","عربيتك":"سيارتك","عربيتي":"سيارتي","اسطى":"ميكانيكي","الاسطى":"الميكانيكي","بتاع":"حق","بتاعك":"حقك","بتاعتك":"حقتك","يا ريس":"","يا باشا":"","يا هندسة":"","يا اسطى":"","اللي":"اللي"};
const LEV={"ازاي":"كيف","إزاي":"كيف","ايه":"شو","إيه":"شو","ليه":"ليش","دلوقتي":"هلأ","دلوقت":"هلأ","عايز":"بدك","عاوز":"بدك","كده":"هيك","ده":"هاد","دي":"هاي","دول":"هدول","فين":"وين","امتى":"إيمتى","إمتى":"إيمتى","مفيش":"ما في","لسه":"لسا","أوي":"كتير","قوي":"كتير","كتير":"كتير","شوية":"شوي","عربية":"سيارة","العربية":"السيارة","عربيتك":"سيارتك","عربيتي":"سيارتي","اسطى":"ميكانيكي","الاسطى":"الميكانيكي","بتاع":"تبع","بتاعك":"تبعك","بتاعتك":"تبعتك","يا ريس":"","يا باشا":"","يا هندسة":"","يا اسطى":""};
const IRQ={"ازاي":"شلون","إزاي":"شلون","ايه":"شنو","إيه":"شنو","ليه":"ليش","دلوقتي":"هسه","دلوقت":"هسه","عايز":"أريد","عاوز":"أريد","كده":"جذي","ده":"هذا","دي":"هاي","دول":"هاي","فين":"وين","امتى":"شكت","إمتى":"شكت","مفيش":"ماكو","لسه":"بعد","كمان":"هم","أوي":"هواية","قوي":"هواية","كتير":"هواية","مش":"مو","عربية":"سيارة","العربية":"السيارة","عربيتك":"سيارتك","عربيتي":"سيارتي","اسطى":"ميكانيكي","الاسطى":"الميكانيكي","بتاع":"مال","بتاعك":"مالتك","يا ريس":"","يا باشا":"","يا هندسة":"","يا اسطى":""};
const TUN={"ازاي":"كيفاش","إزاي":"كيفاش","ايه":"شنوّة","إيه":"شنوّة","ليه":"علاش","دلوقتي":"توّا","دلوقت":"توّا","عايز":"تحب","عاوز":"تحب","كده":"هكا","ده":"هذا","دي":"هذي","دول":"هاذم","فين":"وين","امتى":"وقتاش","إمتى":"وقتاش","مفيش":"ما فماش","لسه":"مازال","كمان":"زادة","أوي":"برشا","قوي":"برشا","كتير":"برشا","مش":"موش","عربية":"كرهبة","العربية":"الكرهبة","عربيتك":"كرهبتك","عربيتي":"كرهبتي","اسطى":"ميكانيسيان","الاسطى":"الميكانيسيان","بتاع":"متاع","بتاعك":"متاعك","بتاعتك":"متاعك","يا ريس":"","يا باشا":"","يا هندسة":"","يا اسطى":""};
const MOR={"ازاي":"كيفاش","إزاي":"كيفاش","ايه":"شنو","إيه":"شنو","ليه":"علاش","دلوقتي":"دابا","دلوقت":"دابا","عايز":"بغيتي","عاوز":"بغيتي","كده":"هاكا","ده":"هادا","دي":"هادي","دول":"هادو","فين":"فين","امتى":"فوقاش","إمتى":"فوقاش","مفيش":"ما كاينش","لسه":"باقي","كمان":"زيادة","أوي":"بزاف","قوي":"بزاف","كتير":"بزاف","مش":"ماشي","عربية":"طوموبيل","العربية":"الطوموبيل","عربيتك":"طوموبيلتك","عربيتي":"طوموبيلتي","اسطى":"ميكانيسيان","الاسطى":"الميكانيسيان","بتاع":"ديال","بتاعك":"ديالك","بتاعتك":"ديالك","يا ريس":"","يا باشا":"","يا هندسة":"","يا اسطى":""};
const ALG={"ازاي":"كيفاش","إزاي":"كيفاش","ايه":"واش","إيه":"واش","ليه":"علاه","دلوقتي":"دروك","دلوقت":"دروك","عايز":"حاب","عاوز":"حاب","كده":"هكا","ده":"هادا","دي":"هادي","دول":"هادو","فين":"وين","امتى":"وقتاش","إمتى":"وقتاش","مفيش":"ماكانش","لسه":"مازال","كمان":"زيادة","أوي":"بزاف","قوي":"بزاف","كتير":"بزاف","مش":"ماشي","عربية":"طونوبيل","العربية":"الطونوبيل","عربيتك":"طونوبيلتك","عربيتي":"طونوبيلتي","اسطى":"ميكانيسيان","الاسطى":"الميكانيسيان","بتاع":"تاع","بتاعك":"تاعك","بتاعتك":"تاعك","يا ريس":"","يا باشا":"","يا هندسة":"","يا اسطى":""};
const SUD={"ازاي":"كيف","إزاي":"كيف","ايه":"شنو","إيه":"شنو","ليه":"ليه","دلوقتي":"هسي","دلوقت":"هسي","عايز":"داير","عاوز":"داير","كده":"كدا","ده":"دا","دي":"دي","دول":"ديل","فين":"وين","امتى":"متين","إمتى":"متين","مفيش":"ما في","لسه":"لسه","أوي":"شديد","قوي":"شديد","مش":"ما","بتاع":"حق","بتاعك":"حقك","بتاعتك":"حقتك","يا ريس":"","يا باشا":"","يا هندسة":"","يا اسطى":""};
const LBY={"ازاي":"كيف","إزاي":"كيف","ايه":"شن","إيه":"شن","ليه":"علاش","دلوقتي":"توا","دلوقت":"توا","عايز":"نبي","عاوز":"نبي","كده":"هكي","ده":"هذا","دي":"هذي","دول":"هذوما","فين":"وين","امتى":"وقتاش","إمتى":"وقتاش","مفيش":"ما فيش","لسه":"توا","أوي":"برشا","قوي":"برشا","كتير":"برشا","مش":"موش","عربية":"سيارة","العربية":"السيارة","عربيتك":"سيارتك","عربيتي":"سيارتي","بتاع":"متاع","بتاعك":"متاعك","يا ريس":"","يا باشا":"","يا هندسة":"","يا اسطى":""};
const MSA={"ازاي":"كيف","إزاي":"كيف","ايه":"ماذا","إيه":"ماذا","ليه":"لماذا","دلوقتي":"الآن","دلوقت":"الآن","عايز":"تريد","عاوز":"تريد","كده":"هكذا","ده":"هذا","دي":"هذه","دول":"هؤلاء","فين":"أين","امتى":"متى","إمتى":"متى","مفيش":"لا يوجد","لسه":"ما زال","كمان":"أيضاً","برضه":"أيضاً","أوي":"جداً","قوي":"جداً","كتير":"كثير","شوية":"قليل","مش":"ليس","عربية":"سيارة","العربية":"السيارة","عربيتك":"سيارتك","عربيتي":"سيارتي","اسطى":"ميكانيكي","الاسطى":"الميكانيكي","بتاع":"الخاص بـ","بتاعك":"الخاص بك","بتاعتك":"الخاصة بك","ممكن":"يمكن","لازم":"يجب","اللي":"الذي","يا ريس":"","يا باشا":"","يا هندسة":"","يا اسطى":""};
const LANGS=[
 // [id, اسم, خريطة اللهجة أو null للأصل, TTS, group]
 ["ar-EG","العربية (مصري) · الأصل",null,"ar-EG","ar"],
 ["ar-SA","العربية (سعودي)",GULF,"ar-SA","ar"],["ar-AE","العربية (إماراتي)",GULF,"ar-AE","ar"],["ar-KW","العربية (كويتي)",GULF,"ar-KW","ar"],["ar-QA","العربية (قطري)",GULF,"ar-QA","ar"],["ar-YE","العربية (يمني)",GULF,"ar-YE","ar"],
 ["ar-SY","العربية (سوري)",LEV,"ar-SY","ar"],["ar-LB","العربية (لبناني)",LEV,"ar-LB","ar"],["ar-JO","العربية (أردني)",LEV,"ar-JO","ar"],["ar-PS","العربية (فلسطيني)",LEV,"ar-PS","ar"],
 ["ar-IQ","العربية (عراقي)",IRQ,"ar-IQ","ar"],["ar-TN","العربية (تونسي)",TUN,"ar-TN","ar"],["ar-MA","العربية (مغربي)",MOR,"ar-MA","ar"],["ar-DZ","العربية (جزائري)",ALG,"ar-DZ","ar"],["ar-LY","العربية (ليبي)",LBY,"ar-LY","ar"],["ar-SD","العربية (سوداني)",SUD,"ar-SD","ar"],
 ["ar","العربية الفصحى",MSA,"ar-SA","ar"]];
const OTH="en:English:en-US,ja:日本語 (Japanese):ja-JP,fr:Français:fr-FR,es:Español:es-ES,de:Deutsch:de-DE,it:Italiano:it-IT,pt:Português:pt-PT,ru:Русский:ru-RU,tr:Türkçe:tr-TR,zh-CN:中文 (简体):zh-CN,zh-TW:中文 (繁體):zh-TW,ko:한국어:ko-KR,hi:हिन्दी:hi-IN,ur:اردو:ur-PK,fa:فارسی:fa-IR,he:עברית:he-IL,id:Bahasa Indonesia:id-ID,ms:Bahasa Melayu:ms-MY,bn:বাংলা:bn-BD,th:ไทย:th-TH,vi:Tiếng Việt:vi-VN,nl:Nederlands:nl-NL,pl:Polski:pl-PL,uk:Українська:uk-UA,sv:Svenska:sv-SE,no:Norsk:nb-NO,da:Dansk:da-DK,fi:Suomi:fi-FI,el:Ελληνικά:el-GR,ro:Română:ro-RO,cs:Čeština:cs-CZ,hu:Magyar:hu-HU,bg:Български:bg-BG,sr:Српски:sr-RS,hr:Hrvatski:hr-HR,sk:Slovenčina:sk-SK,lt:Lietuvių:lt-LT,lv:Latviešu:lv-LV,et:Eesti:et-EE,sl:Slovenščina:sl-SI,ca:Català:ca-ES,sq:Shqip:sq-AL,hy:Հայերեն:hy-AM,az:Azərbaycanca:az-AZ,ka:ქართული:ka-GE,kk:Қазақша:kk-KZ,uz:Oʻzbekcha:uz-UZ,mn:Монгол:mn-MN,ne:नेपाली:ne-NP,si:සිංහල:si-LK,ta:தமிழ்:ta-IN,te:తెలుగు:te-IN,ml:മലയാളം:ml-IN,kn:ಕನ್ನಡ:kn-IN,mr:मराठी:mr-IN,gu:ગુજરાતી:gu-IN,pa:ਪੰਜਾਬੀ:pa-IN,km:ខ្មែរ:km-KH,lo:ລາວ:lo-LA,my:မြန်မာ:my-MM,fil:Filipino:fil-PH,sw:Kiswahili:sw-KE,am:አማርኛ:am-ET,so:Soomaali:so-SO,ha:Hausa:ha-NG,yo:Yorùbá:yo-NG,zu:isiZulu:zu-ZA,af:Afrikaans:af-ZA,is:Íslenska:is-IS,ga:Gaeilge:ga-IE,cy:Cymraeg:cy-GB,ku:Kurdî:ku-TR,ps:پښتو:ps-AF,sd:سنڌي:sd-PK";
OTH.split(",").forEach(s=>{const[p1,p2,p3]=s.split(":");LANGS.push([p1,p2,null,p3,"o"])});
const RTL=/^(ar|fa|he|ur|ps|sd|ku)/;
const byId=id=>LANGS.find(l=>l[0]===id)||LANGS[0];
let cur=byId(S.lang||"ar-EG");
function rxMap(m){const ks=Object.keys(m).sort((a,b)=>b.length-a.length);return{m,rx:new RegExp("(^|[^"+ARB+"])("+ks.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")(?=$|[^"+ARB+"])","g")}}
const MAPS=new Map();
function dia(s,map){let r=MAPS.get(map);if(!r){r=rxMap(map);MAPS.set(map,r)}
 return s.replace(r.rx,(a,p,w)=>p+(w in r.m?r.m[w]:w)).replace(/ {2,}/g," ").replace(/^\s+([،,.!؟])/,"$1")}
const isAr=()=>cur[4]==="ar";
const code=()=>cur[0];
// ---- ترجمة آلية (MyMemory) + كاش ----
let CACHE={};try{CACHE=JSON.parse(localStorage.getItem("taf_tr")||"{}")}catch(e){}
let cdt;const cSave=()=>{clearTimeout(cdt);cdt=setTimeout(()=>{try{const k=Object.keys(CACHE);if(k.length>1200)k.slice(0,300).forEach(x=>delete CACHE[x]);localStorage.setItem("taf_tr",JSON.stringify(CACHE))}catch(e){}},800)};
let quotaUntil=0,quotaShown=0,fails=0;
function chunks(s){const out=[];let c="";(s.match(/[^.؟?!\n]+[.؟?!\n]*\s*/g)||[s]).forEach(p=>{if((c+p).length>380&&c){out.push(c);c=""}while(p.length>380){out.push(p.slice(0,380));p=p.slice(380)}c+=p});if(c)out.push(c);return out}
const dec=t=>t.replace(/&#(\d+);/g,(m,n)=>String.fromCharCode(+n)).replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">");
async function mm(text,from,to){
 if(Date.now()<quotaUntil)throw new Error("quota");
 const r=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(text)+"&langpair="+from+"|"+to);
 const j=await r.json();const t=(j.responseData||{}).translatedText||"";
 if(j.responseStatus==429||/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(t)||j.quotaFinished){quotaUntil=Date.now()+10*60*1000;noteQuota();throw new Error("quota")}
 if(j.responseStatus!=200||!t)throw new Error("bad");
 return dec(t)}
function noteQuota(){if(quotaShown)return;quotaShown=1;const n=$("trNote");if(n){n.dataset.q=1;n.querySelector("span").textContent="Free translation limit reached on this device, so the rest stays in Arabic for now. Try again later or tomorrow. / خدمة الترجمة المجانية وصلت للحد اليومي، والباقي هيفضل بالعربي لحد ما ترجع تاني."}}
const trQ=new Map();let running=0;
function trText(text,from,to){ // promise, cached
 const key=from+">"+to+"|"+text;
 if(CACHE[key])return Promise.resolve(CACHE[key]);
 if(trQ.has(key))return trQ.get(key);
 const p=new Promise((res,rej)=>{pending.push({key,text,from,to,res,rej});pump()});
 trQ.set(key,p);p.finally(()=>trQ.delete(key)).catch(()=>{});return p}
const pending=[];
async function nativeTr(text,from,to){try{if(!("Translator" in self))return null;const av=await self.Translator.availability({sourceLanguage:from,targetLanguage:to});if(av!=="available")return null;const t=await self.Translator.create({sourceLanguage:from,targetLanguage:to});return await t.translate(text)}catch(e){return null}}
function pump(){while(running<3&&pending.length){const j=pending.shift();running++;
 (async()=>{try{const sendT=j.from==='ar'?dia(j.text,MSA):j.text;let out=await nativeTr(sendT,j.from,j.to);
  if(out==null){const parts=chunks(sendT),rs=[];for(const p of parts){rs.push(await mm(p,j.from,j.to))}out=rs.join("")}
  CACHE[j.key]=out;cSave();j.res(out)}catch(e){j.rej(e)}finally{running--;setTimeout(pump,120)}})()}}
// ---- تطبيق على الصفحة ----
const SKIP=new Set(["SCRIPT","STYLE","INPUT","TEXTAREA","NOSCRIPT","SVG","CODE"]);
const NOTR="[data-notr],#langSheet,.me,#trNote span.nt";
const nodeMap=new WeakMap();
function wantFor(src){ // {out, need:{text,from}}
 const core=src.trim();
 if(isAr()){return{out:cur[2]?dia(src,cur[2]):src}}
 const dv=D[core];const lc=cur[0];
 if(dv&&dv[lc])return{out:dv[lc]};
 if(dv&&dv.en){if(dv.en==="Tafweltak")return{out:"Tafweltak"};const k="en>"+lc+"|"+dv.en;if(CACHE[k])return{out:CACHE[k]};return{out:src,need:{text:dv.en,from:"en"}}}
 const k="ar>"+lc+"|"+core; if(CACHE[k])return{out:CACHE[k]};
 return{out:src,need:{text:core,from:"ar"}}}
function setNode(n,src,ws){const w=wantFor(src.trim());
 const lead=src.match(/^\s*/)[0],trail=src.match(/\s*$/)[0];
 const out=w.need?src:(lead+w.out+trail);
 const r=nodeMap.get(n)||{};r.src=src;r.out=out;nodeMap.set(n,r);if(n.data!==out)n.data=out;
 if(w.need){const lc0=cur[0];trText(w.need.text,w.need.from,lc0).then(o=>{const rr=nodeMap.get(n);if(rr&&rr.src===src&&cur[0]===lc0){const out2=lead+o+trail;rr.out=out2;n.data=out2}}).catch(()=>{})}}
function proc(n){const p=n.parentElement;if(!p||SKIP.has(p.tagName.toUpperCase())||p.closest(NOTR))return;
 const r=nodeMap.get(n);let src;
 if(r&&n.data===r.out)src=r.src;else{src=n.data;if(!AR.test(src)){if(r)nodeMap.delete(n);return}}
 if(!AR.test(src))return;
 if(isAr()&&!cur[2]&&!(r&&r.src!==r.out)&&!r)return;
 setNode(n,src)}
const ATTR=["placeholder","title","aria-label","alt"];
function procEl(el){if(el.closest&&el.closest(NOTR))return;ATTR.forEach(a=>{if(!el.hasAttribute||!el.hasAttribute(a))return;const store=el.__t||(el.__t={});const r=store[a];const v=el.getAttribute(a);let src;
  if(r&&v===r.out)src=r.src;else{src=v;if(!AR.test(src)){if(r)delete store[a];return}}
  const w=wantFor(src);const out=w.out;store[a]={src,out};if(v!==out)el.setAttribute(a,out);
  if(w.need){const lc0=cur[0];trText(w.need.text,w.need.from,lc0).then(o=>{const rr=(el.__t||{})[a];if(rr&&rr.src===src&&cur[0]===lc0){rr.out=o;el.setAttribute(a,o)}}).catch(()=>{})}})}
function walk(root){if(!root)return;if(root.nodeType===3){proc(root);return}
 if(root.nodeType!==1)return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const L=[];while(n=tw.nextNode())L.push(n);L.forEach(proc);
 if(root.matches&&root.matches("[placeholder],[title],[aria-label],[alt]"))procEl(root);
 root.querySelectorAll&&root.querySelectorAll("[placeholder],[title],[aria-label],[alt]").forEach(procEl)}
let q=new Set(),raf=0;
const obs=new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==="childList")m.addedNodes.forEach(x=>q.add(x));else if(m.type==="characterData")q.add(m.target);else q.add(m.target)});
 if(!raf)raf=requestAnimationFrame(()=>{raf=0;const L=[...q];q=new Set();L.forEach(walk);obs.takeRecords()})});
obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
function applyAll(){walk(document.body);document.title=cur[0]==="ar-EG"||isAr()?"تفويلتك":"Tafweltak"}
// ---- اتجاه واللغة ----
function setDir(){const h=document.documentElement;h.lang=cur[0].split("-")[0]==="zh"?cur[0]:cur[0].split("-")[0];h.dir=RTL.test(cur[0])?"rtl":"ltr"}
// ---- الصوت ----
window.TAFL={get code(){return cur[0]},get tts(){return cur[3]},
 voice(vs){const t=cur[3].toLowerCase(),b=t.split("-")[0];return vs.find(v=>v.lang.toLowerCase().replace("_","-")===t)||vs.find(v=>v.lang.toLowerCase().startsWith(b))||null},
 hook(t,fn){if(isAr())return fn(cur[2]?dia(t,cur[2]):t);const core=t.replace(/\s+/g," ").trim();trText(core,"ar",cur[0]).then(fn).catch(()=>fn(t))}};
// ---- رسائل المتصفح ----
const _al=window.alert;window.alert=function(m){if(isAr())return _al(cur[2]?dia(String(m),cur[2]):m);trText(String(m),"ar",cur[0]).then(_al).catch(()=>_al(m))};
const synk=(m,f)=>{const s=String(m),w=wantFor(s);return f(w.out)};
const _cf=window.confirm;window.confirm=m=>_cf(synk(m,x=>x));const _pr=window.prompt;window.prompt=(m,d)=>_pr(synk(m,x=>x),d);
// ---- كلام المستخدم للاسطى (لو بغير العربي) ----
if(typeof route==="function"){const _r=route;route=function(qq){const t=(qq||"").trim();if(!t||isAr()||AR.test(t))return _r(qq);
 const c=cur[0];$("chat")&&$("chat").insertAdjacentHTML("beforeend","");
 trText(t,c,"ar").then(a=>{_r(a);const me=[...document.querySelectorAll("#chat .msg.me")].pop();if(me){me.textContent=t;me.setAttribute("data-notr","1")}}).catch(()=>_r(qq))}}
// ---- واجهة الاختيار ----
const st=document.createElement("style");st.textContent="#langBtn{width:46px;height:46px;padding:0;margin:0 6px;border-radius:50%;background:rgba(255,255,255,.2);font-size:20px;flex:none}#langSheet{position:fixed;inset:0;z-index:300;background:rgba(5,15,25,.8);display:none;align-items:flex-end;justify-content:center}#langSheet.on{display:flex}#langSheet .pn{background:#16324a;color:#fff;width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:24px 24px 0 0;padding:16px}#langSheet h3{margin:4px 0 8px;font-size:18px}#langSheet .lg{display:block;width:100%;text-align:start;margin:4px 0;padding:11px 14px;border-radius:14px;background:rgba(255,255,255,.1);color:#fff;border:0;font-size:15px}#langSheet .lg.on{background:#40ad77;font-weight:bold}#langSheet input{width:100%;margin:6px 0 10px}#langSheet small{display:block;opacity:.8;line-height:1.6;margin:6px 0}#langSheet h4{margin:12px 0 4px;opacity:.8;font-size:13px}#trNote{margin:8px 10px;display:none}#trNote.on{display:flex;gap:8px;align-items:flex-start}#trNote button{flex:none;width:auto;padding:2px 10px;margin:0}";st.textContent+="#acctChip{width:auto;right:auto}";document.head.appendChild(st);
const gear=$("gear"),lb=document.createElement("button");lb.id="langBtn";lb.type="button";lb.setAttribute("data-notr","1");lb.textContent="🌐";lb.title="Language / اللغة";lb.setAttribute("aria-label","Language");gear.parentNode.insertBefore(lb,gear);
const sheet=document.createElement("div");sheet.id="langSheet";sheet.setAttribute("data-notr","1");
sheet.innerHTML='<div class="pn"><h3>🌐 اللغة · Language · 言語</h3><input id="langQ" placeholder="Search / بحث / 検索" autocomplete="off"><small>العربية بلهجاتها: تحويل كلمات اللهجة تقريبي (مش ترجمة بشرية). اللغات التانية: ترجمة آلية للواجهة وردود الاسطى، وقد تحتوي أخطاء، وبعض الأسماء الفنية ممكن تتغير. النص الأصلي مصري.<br>Arabic dialects are approximate word swaps. Other languages are machine-translated (UI and the mechanic\'s replies) and may contain mistakes. The original text is Egyptian Arabic.<br>アラビア語の方言は単語の置換による近似です。他の言語は機械翻訳（画面とメカニックの返答）で、誤りを含む場合があります。</small><div id="langList"></div><button class="sec" id="langX" style="width:100%;margin-top:10px">✕</button></div>';
document.body.appendChild(sheet);
function list(){const f=nz($("langQ").value);const mk=l=>`<button type="button" class="lg${l[0]===cur[0]?" on":""}" data-id="${l[0]}">${l[1]}</button>`;
 const A=LANGS.filter(l=>l[4]==="ar"&&(!f||nz(l[1]).includes(f))),O=LANGS.filter(l=>l[4]==="o"&&(!f||nz(l[1]).includes(f)||l[0].includes(f)));
 $("langList").innerHTML=(A.length?"<h4>العربية · Arabic</h4>"+A.map(mk).join(""):"")+(O.length?"<h4>Languages</h4>"+O.map(mk).join(""):"");
 $("langList").querySelectorAll(".lg").forEach(b=>b.onclick=()=>choose(b.dataset.id))}
lb.onclick=()=>{sheet.classList.add("on");$("langQ").value="";list()};
$("langX").onclick=()=>sheet.classList.remove("on");sheet.onclick=e=>{if(e.target===sheet)sheet.classList.remove("on")};$("langQ").oninput=list;
const tn=document.createElement("div");tn.id="trNote";tn.className="alert info";tn.innerHTML='<span class="nt" data-notr="1"></span><button type="button" class="sec" data-notr="1">✕</button>';document.querySelector("main").prepend(tn);tn.querySelector("button").onclick=()=>tn.classList.remove("on");
function note(){const n=$("trNote");if(isAr()){n.classList.remove("on");return}
 if(n.dataset.q&&quotaShown){n.classList.add("on");return}
 const c=cur[0],t=c==="ja"?"機械翻訳です（無料サービス）。誤りがあるかもしれません。元の文章はエジプト方言のアラビア語です。":c==="en"?"Machine-translated (free service), so it may contain mistakes. Main labels are hand-translated. The original is Egyptian Arabic.":"Machine translation (free service), may contain mistakes. / ترجمة آلية. Original: Egyptian Arabic.";
 n.querySelector("span").textContent=t;n.classList.add("on")}
function choose(id){cur=byId(id);S.lang=id;sv();sheet.classList.remove("on");quotaShown=0;{const nn=$("trNote");if(nn)delete nn.dataset.q}setDir();
 // رجّع كل النصوص من الأصل ثم طبّق اللغة
 applyAll();note();
 try{if(typeof render==="function"){render();carViewRender&&carViewRender();fuelUI&&fuelUI()}}catch(e){}
 setTimeout(()=>{applyAll()},50)}
setDir();if(!isAr()||cur[2]){applyAll();note()}
window._taf13={specFetch,choose,LANGS:LANGS.length,dia:(s,id)=>dia(s,byId(id)[2]),tr:trText};
})();
