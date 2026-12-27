// الأرقام دي تقريبية للتجربة وتتراجع من دليل كل عربية قبل الإطلاق.
const SRC={
toyota_cc:["https://engineguide.wiki/toyota/engine-toyota-1zr-fe/","محرك 1ZR-FE سعة 1598 سي سي (موقع محركات، مش من تويوتا مباشرة)"],
toyota_fuel:["https://cdn.uc.assets.prezly.com/f727be8f-bbe0-4dcc-9188-8b88eec44ce8/-/inline/no/COROLLA_Tech_Specs_Equipment_FR.pdf","كتيب تويوتا كورولا 1.6 أوروبا: 6.0-6.3 ل/100كم (مش نسخة مصر)"],
toyota_oil:["https://sayaratelyoum.com/toyota-corolla-maintenance-schedule","جدول صيانة كورولا في مصر حسب أداة تويوتا إيجيبت: زيارة 5000 كم ثم كل 10000 كم (من موقع وسيط)"],
elantra_cc:["https://hyundai-uae.com/ar/find-a-car/elantra/specification/","إلنترا 1.6 Gamma سعة 1591 سي سي (صفحة هيونداي الإمارات، مش صفحة مصر)"],
elantra_fuel:["https://egypt.yallamotor.com/ar/new-cars/hyundai/elantra/2023/1-6l-modern","إلنترا 2023 1.6 في مصر: 6.7 ل/100كم (موقع وسيط)"],
elantra_oil:["https://hyundai-egypt.net/wp-content/uploads/2021/09/Elantra-CN7-1.pdf","جدول صيانة هيونداي مصر (CN7): زيت المحرك كل 10 آلاف كم أو 12 شهر"],
cerato_cc:["https://hatgebk.com/en/catalog/kia/cerato","سيراتو 1591 سي سي (موقع وسيط)"],
sunny_oil:["https://sayartiplus.com/en/cars/nissan-sunny/","دليل نيسان صني الأحدث (2020+): زيت كل 12000 كم أو 6 شهور (موقع وسيط)"],
sunny_fuel:["https://www.carspecsguru.com/nissan/sunny/7845/11691","صني N18 فيس ليفت: 5.2 ل/100كم حسب المصنع (موقع وسيط)"],
optra_cc:["https://hatgebk.com/en/catalog/chevrolet/optra/gen/j200","أوبترا 1.6: 1598 سي سي، 107 حصان (موقع وسيط)"],
logan_cc:["https://www.enginedna.com/renault-k7m-engine-review/","محرك K7M سعة 1598 سي سي (موقع محركات)"],
tipo_cc:["https://www.media.stellantis.com/uploads/em/2015/FIAT/Schede_Tecniche/151127_Fiat_Tipo_Technical-specifications_ENG.pdf","فيات تيبو 1.4: 1368 سي سي (المواصفات الرسمية ستيلانتس)"],
octavia_cc:["https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/skoda/octavia/3generation-facelift/266370/","أوكتافيا 1.4 TSI: 1395 سي سي، 5.3 ل/100كم حسب المصنع (ADAC)"],
octavia_oil:["https://www.skoda-auto.cz/_doc/b8a57157-40cb-407d-9ed2-df17e2e7ab15","سكودا: خدمة زيت كل 15000 كم / سنة كحد أدنى (وثيقة سكودا التشيك)"],
tiggo_cc:["https://egypt.arabiawheel.com/new-car/chery/tiggo3/2026/1-6l-full-leather-tinted-glass-a-t/specs/102134","تيجو 3: 1598 سي سي (موقع وسيط)"]};
// v:{cc,l100,oil} = true لو متأكد من مصدر. l100 المؤكد رقم مصنع (معمل) والفعلي في الشارع أعلى.
const CARS=[
{n:"تويوتا كورولا 1.6",k:["corolla","كورولا"],cc:1598,l100:6.2,oil:10000,v:{cc:1,l100:1,oil:1},s:{cc:"toyota_cc",l100:"toyota_fuel",oil:"toyota_oil"}},
{n:"هيونداي إلنترا 1.6",k:["elantra","إلنترا","النترا","الينترا"],cc:1591,l100:6.7,oil:10000,v:{cc:1,l100:1,oil:1},s:{cc:"elantra_cc",l100:"elantra_fuel",oil:"elantra_oil"}},
{n:"كيا سيراتو 1.6",k:["cerato","سيراتو"],cc:1591,l100:7.5,oil:7500,v:{cc:1},s:{cc:"cerato_cc"}},
{n:"نيسان صني 1.6",k:["sunny","صني"],cc:1598,l100:5.2,oil:12000,v:{l100:1,oil:1},s:{l100:"sunny_fuel",oil:"sunny_oil"}},
{n:"شيفروليه أوبترا 1.6",k:["optra","أوبترا","اوبترا"],cc:1598,l100:8.0,oil:5000,v:{cc:1},s:{cc:"optra_cc"}},
{n:"رينو لوجان 1.6",k:["logan","لوجان"],cc:1598,l100:7.5,oil:7500,v:{cc:1},s:{cc:"logan_cc"}},
{n:"فيات تيبو 1.4",k:["tipo","تيبو"],cc:1368,l100:6.8,oil:7500,v:{cc:1},s:{cc:"tipo_cc"}},
{n:"سكودا أوكتافيا 1.4 TSI",k:["octavia","أوكتافيا","اوكتافيا"],cc:1395,l100:5.3,oil:15000,v:{cc:1,l100:1,oil:1},s:{cc:"octavia_cc",l100:"octavia_cc",oil:"octavia_oil"}},
{n:"شيري تيجو 3 1.6",k:["tiggo","تيجو"],cc:1598,l100:8.5,oil:7500,v:{cc:1},s:{cc:"tiggo_cc"}},
{n:"عربية تانية",cc:0,l100:8,oil:5000,v:{},s:{}}];
// استهلاك "طبيعي" في الشارع: رقم المصنع (المعمل) x1.25. الـ1.25 تقدير مني مش من مصدر.
const nl=c=>c.v.l100&&!c.epa?+(c.l100*1.25).toFixed(1):c.l100;
const vb=(c,k)=>c.v[k]?'<span class="tag t-ok">مؤكد</span>':'<span class="tag t-soon">تقريبي</span>';
const DEF=[["زيت المحرك",null,6],["فلتر الزيت",null,6],["فلتر الهوا",15000,12],["البوجيهات",30000,24],["فلتر البنزين",30000,24],["تيل الفرامل",30000,null],["مياه الردياتير",40000,24],["زيت الفرامل",40000,24],["زيت الفتيس",60000,null],["البطارية",null,36],["الكاوتش",50000,null],["سير الكاتينة/التايمينج",90000,null]];
const $=id=>document.getElementById(id);
let S=JSON.parse(localStorage.getItem("taf")||"{}");
S.fuel=S.fuel||[];S.hist=S.hist||[];S.car=S.car??0;
S.parts=S.parts||DEF.map(p=>({n:p[0],km:p[1],mon:p[2],lastKm:null,lastDate:null}));
const save=()=>localStorage.setItem("taf",JSON.stringify(S));
const FD={p:{l100:8,oil:7500},d:{l100:7,oil:10000},e:{l100:16,oil:0}};
const norm=t=>(t||"").toLowerCase().replace(/[\s\-_.]+/g," ").trim();
function matchCar(){const t=norm((S.make||"")+" "+(S.model||""));if(!t)return null;return CARS.find(c=>c.k&&c.k.some(k=>t.includes(k)))||null}
const car=()=>{const m=matchCar();if(m&&(S.fuelType||"p")==="p"){return m}const f=S.fuelType||"p";const sp=S.spec,okc=sp&&sp.cc&&+S.cc===sp.cc,okl=sp&&+S.l100===sp.l100;return{n:((S.make||"")+" "+(S.model||"")).trim()||"عربيتك",cc:+S.cc||0,l100:+S.l100||FD[f].l100,oil:FD[f].oil||0,v:{cc:okc?1:0,l100:okl?1:0},s:{},fuel:f,custom:1,epa:okl?1:0}};
const today=()=>new Date().toISOString().slice(0,10);
const daysTo=d=>d?Math.round((new Date(d)-new Date(today()))/864e5):null;
const F=["make","model","cc","l100","name","year","color","plate","chassis","engNo","licExp","insExp","odo","oilBrand","oilGrade","oilKm"];
F.forEach(f=>{if(S[f]!=null&&$(f))$(f).value=S[f]});
const oilInt=()=>+S.oilKm||car().oil;
const kmInt=p=>p.n==="زيت المحرك"?oilInt():p.km;
function partState(p){const km=kmInt(p),odo=+S.odo;let left=null,days=null,late=false,soon=false,unk=false;
 if(p.lastKm==null&&p.lastDate==null)return{unk:true};
 if(km&&p.lastKm!=null&&odo){left=p.lastKm+km-odo;if(left<=0)late=true;else if(left<=Math.max(500,km*.1))soon=true}
 if(p.mon&&p.lastDate){days=Math.round(p.mon*30.4)-(-daysTo(p.lastDate));if(days<=0)late=true;else if(days<=30)soon=true}
 return{left,days,late,soon}}
const tag=s=>s.unk?'<span class="tag t-soon">مش مسجل</span>':s.late?'<span class="tag t-late">متأخر</span>':s.soon?'<span class="tag t-soon">قرّب</span>':'<span class="tag t-ok">تمام</span>';
function dueTxt(p,s){if(s.unk)return"سجّل آخر مرة غيّرتها";let t=[];if(s.left!=null)t.push(s.left>0?`فاضل ${s.left} كم`:`فات ${-s.left} كم`);if(s.days!=null)t.push(s.days>0?`فاضل ${s.days} يوم`:`فات ${-s.days} يوم`);return t.join(" · ")||"-"}
function avg(){const f=S.fuel;if(f.length<2)return null;const s=[...f].sort((a,b)=>a.o-b.o),km=s[s.length-1].o-s[0].o;if(km<=0)return null;const L=s.slice(1).reduce((a,x)=>a+x.l,0);return{l100:L/km*100,kmL:km/L,km,price:s.slice(1).reduce((a,x)=>a+x.p,0)/km}}
function docs(){const o=[];[["licExp","الرخصة"],["insExp","التأمين"]].forEach(([k,n])=>{const d=daysTo(S[k]);if(d==null)return;o.push({n:"تجديد "+n,txt:d>0?`فاضل ${d} يوم`:`انتهت من ${-d} يوم`,cls:d<=0?"t-late":d<=30?"t-soon":"t-ok",w:d})});return o}
function render(){const c=car(),a=avg();sell();
 let h=`<div class="stat"><span>المحرك</span><b>${c.cc?c.cc+" سي سي ":"-"}${c.cc?vb(c,"cc"):""}</b></div><div class="stat"><span>${c.epa?"استهلاك رسمي (EPA)":c.v.l100?"استهلاك المصنع":"استهلاك تقريبي"}</span><b>${c.l100} ل/100كم ${vb(c,"l100")}</b></div><div class="stat"><span>تغيير الزيت كل</span><b>${c.oil} كم ${vb(c,"oil")}</b></div>`;
 $("carInfo").innerHTML=h;
 $("parts").innerHTML=S.parts.map((p,i)=>{const s=partState(p),km=kmInt(p);return`<div class="part"><div class="top"><div><b>${p.n}</b>${p.n==="زيت المحرك"&&S.oilBrand?` <small>(${S.oilBrand} ${S.oilGrade||""})</small>`:""}<br><small>${km?"كل "+km+" كم":""}${km&&p.mon?" أو ":""}${p.mon?p.mon+" شهر":""}</small><br><small>${dueTxt(p,s)}</small></div><div>${tag(s)}<br><br><button data-i="${i}" class="done">تم التغيير</button></div></div></div>`}).join("");
 document.querySelectorAll(".done").forEach(b=>b.onclick=()=>{const p=S.parts[b.dataset.i];if(!S.odo)return alert("اكتب العداد الحالي في عربيتي الأول يا ريس");const cost=prompt("التكلفة ("+CURN()+") (اختياري)")||"";p.lastKm=+S.odo;p.lastDate=today();S.hist.unshift({n:p.n,km:+S.odo,d:today(),cost});save();render()});
 $("hist").innerHTML=S.hist.length?S.hist.slice(0,15).map(x=>`<div class="stat"><span>${x.n}</span><b>${x.d} · ${x.km} كم${x.cost?" · "+x.cost+" "+CURS():""}</b></div>`).join(""):"<small>لسه مفيش تغييرات مسجلة.</small>";
 const due=[];S.parts.forEach(p=>{const s=partState(p);if(s.late||s.soon)due.push({n:p.n,txt:dueTxt(p,s),cls:s.late?"t-late":"t-soon",w:s.late?-1e9:(s.left??9e9)})});docs().forEach(d=>{if(d.cls!=="t-ok")due.push(d)});
 due.sort((x,y)=>x.w-y.w);
 let dh=due.length?due.map(d=>`<div class="alert ${d.cls==="t-late"?"warn":"info"}"><b>${d.n}</b><br>${d.txt}</div>`).join(""):'<div class="alert ok">العربية زي الفل، مفيش حاجة مطلوبة دلوقتي ✅</div>';
 if(S.parts.some(p=>partState(p).unk))dh+='<small>في قطع لسه مقولتليش غيرتها امتى. افتح الصيانة وسجّلها يا هندسة.</small>';
 if(a&&a.l100>nl(c)*1.2)dh=`<div class="alert warn">⛽ العربية بتشرب زيادة! ${a.l100.toFixed(1)} ل/100كم بدل ${nl(c)} (+${Math.round((a.l100/nl(c)-1)*100)}%). افحص ضغط الكاوتش وفلتر الهوا والبوجيهات والزيت.</div>`+dh;
 $("dueList").innerHTML=dh;
 $("fuelStats").innerHTML=a?`<div class="stat"><span>الاستهلاك الفعلي</span><b>${a.l100.toFixed(1)} ل/100كم</b></div><div class="stat"><span>كم لكل لتر</span><b>${a.kmL.toFixed(1)}</b></div><div class="stat"><span>تكلفة الكيلو</span><b>${a.price.toFixed(2)}${" "+CURN()}</b></div><div class="stat"><span>المسافة</span><b>${a.km} كم</b></div>`:`<small>لسه محتاج تفويلتين فل عشان أحسبلك. المسجل: ${S.fuel.length}</small>`}
function saveCarFields(){F.forEach(f=>{if(!$(f))return;const v=$(f).value;S[f]=v===""?null:(["year","odo","oilKm","cc","l100"].includes(f)?+v:v)});save();render()}
$("saveCar").onclick=()=>{saveCarFields();bot("تمام يا ريس، اتسجلت العربية.")};$("saveOil").onclick=()=>{saveCarFields();bot("الزيت اتسجل. هفكرك كل "+oilInt()+" كم.")};
$("addFuel").onclick=()=>{const l=+$("fL").value,p=+$("fP").value,o=+$("fO").value;if(!l||!o)return alert("اكتب اللترات والعداد يا باشا");S.fuel.push({l,p,o,d:today()});if(!S.odo||o>S.odo){S.odo=o;$("odo").value=o}save();["fL","fP","fO"].forEach(i=>$(i).value="");render()};
$("addPart").onclick=()=>{const n=$("npName").value.trim();if(!n)return;S.parts.push({n,km:+$("npKm").value||null,mon:null,lastKm:null,lastDate:null});$("npName").value=$("npKm").value="";save();render()};
$("exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download="tafweltak-backup.json";a.click()};
$("imp").onchange=e=>{const r=new FileReader();r.onload=()=>{try{S=JSON.parse(r.result);save();location.reload()}catch(_){alert("ملف غلط")}};r.readAsText(e.target.files[0])};
function bot(t,me){const d=document.createElement("div");d.className="msg "+(me?"me":"bot");d.textContent=t;$("chat").appendChild(d);$("chat").scrollTop=1e9}
function answer(q){const c=car(),a=avg();
 const p=S.parts.find(p=>q.includes(p.n.split("/")[0].replace("مياه ","")))||(/زيت/.test(q)?S.parts[0]:null);
 if(p&&/فاضل|ميعاد|امتى|إمتى|كام|غيرت|زيت|فلتر|بوجي|تيل|بطارية|كاوتش/.test(q)){const s=partState(p);
  if(s.unk)return `${p.n}؟ يا باشا انت لسه مقولتليش غيرتها امتى! روح على الصيانة وداس "تم التغيير" وأنا أظبطهالك.`;
  const t=dueTxt(p,s),oil=p.n==="زيت المحرك"&&S.oilBrand?` وانت ماشي بـ ${S.oilBrand} ${S.oilGrade||""} وبيتغير كل ${oilInt()} كم.`:"";
  return s.late?`${p.n} فاتت يا كبير، ${t}. غيّرها النهارده قبل ما العربية تزعل منك.${oil}`:s.soon?`${p.n} قربت يا هندسة، ${t}. جهّز الفلوس وروح الورشة.${oil}`:`${p.n} زي الفل، ${t}. ريّح دماغك.${oil}`}
 if(/استهلاك|بنزين|بتصرف|صرف/.test(q))return a?(a.l100>nl(c)*1.2?`استهلاكك ${a.l100.toFixed(1)} ل/100كم والطبيعي ${nl(c)}. العربية بتشرب زيادة يا باشا! بص على ضغط الكاوتش وفلتر الهوا والبوجيهات، وخفّف رجلك شوية.`:`استهلاكك ${a.l100.toFixed(1)} ل/100كم والطبيعي ${nl(c)}. ماشي مظبوط، عاش.`):"سجّل تفويلتين فل على الأقل وأنا أطلعلك الحسبة بالمللي.";
 if(/رخصة|تأمين|تجديد/.test(q)){const d=docs();return d.length?d.map(x=>`${x.n}: ${x.txt}`).join(" | ")+". متنساش، الكمين مبيرحمش!":"اكتب تواريخ الرخصة والتأمين في عربيتي وأنا أفكرك قبلها."}
 if(/شاسيه|موتور|لوحة|رقم/.test(q))return `اللوحة: ${S.plate||"مش مسجلة"} | الشاسيه: ${S.chassis||"مش مسجل"} | الموتور: ${S.engNo||"مش مسجل"}. كله في جيبك.`;
 if(/فحص|صيانة|عطل|مشكلة|المطلوب|عربيتي/.test(q)){const l=S.parts.filter(x=>{const s=partState(x);return s.late||s.soon}).map(x=>x.n);return l.length?"عايزة اهتمام يا صاحبي: "+l.join("، ")+". ابدأ بأول واحدة.":"مفيش حاجة متأخرة. بس بص على ضغط الكاوتش ومستوى الزيت والمياه برضو، الوقاية خير."}
 if(/سي سي|محرك|مواصفات/.test(q))return `${c.n}: موتور ${c.cc||"؟"} سي سي، رقم المصنع ${c.l100} لتر/100كم ${c.v.l100?"":"(تقريبي)"}، والعادي في الشارع حوالي ${nl(c)}.`;
 return "معلش يا غالي مفهمتش. أنا لسه بتعلم الصنعة. اسألني عن الزيت أو قطعة معينة أو الاستهلاك أو الرخصة.";}
["الزيت امتى؟","عربيتي عاملة ايه؟","استهلاكي طبيعي؟","رخصتي"].forEach(t=>{const b=document.createElement("button");b.className="sec";b.textContent=t;b.onclick=()=>{bot(t,1);bot(answer(t))};$("chips").appendChild(b)});
$("ask").onclick=()=>{const q=$("q").value.trim();if(!q)return;bot(q,1);bot(answer(q));$("q").value=""};
bot("ازيك يا باشا! فتحت الورشة. قولي عربيتك فيها ايه وأنا على الصنعة.");
function show(id,navBtn){document.querySelectorAll("nav button,.tab").forEach(e=>e.classList.remove("on"));if(navBtn)navBtn.classList.add("on");$("t-"+id).classList.add("on");scrollTo(0,0)}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>show(b.dataset.t,b));
$("gear").onclick=()=>show("settings");
document.querySelectorAll(".go").forEach(b=>b.onclick=()=>show(b.dataset.go));
document.querySelectorAll(".back").forEach(b=>b.onclick=()=>show("settings"));
["mktLow","mktHigh","askPrice"].forEach(k=>{if(S[k]!=null)$(k).value=S[k]});
$("saveSell").onclick=()=>{["mktLow","mktHigh","askPrice"].forEach(k=>S[k]=$(k).value===""?null:+$(k).value);save();render()};
const fmt=n=>Number(n).toLocaleString("en-US");
function sell(){const c=car(),done=S.hist.length,ps=S.parts.filter(p=>p.lastKm!=null).length,docsOk=S.licExp&&daysTo(S.licExp)>0,insOk=S.insExp&&daysTo(S.insExp)>0;
 const row=(t,v)=>`<div class="stat"><span>${t}</span><b>${v}</b></div>`;
 let h=row("العربية",c.n)+row("سنة الصنع",S.year||"مش مسجلة")+row("العداد",S.odo?fmt(S.odo)+" كم":"مش مسجل")+row("اللون",S.color||"-")+row("الحالة",S.cond||"-")+row("الوقود",{p:"بنزين",d:"سولار",e:"كهرباء"}[S.fuelType||"p"])+row("اللوحة",S.plate||"-")+row("الشاسيه",S.chassis||"-")+row("رقم الموتور",S.engNo||"-")+row("الزيت",S.oilBrand?S.oilBrand+" "+(S.oilGrade||""):"-")+row("الرخصة",docsOk?"سارية":S.licExp?"منتهية":"مش مسجلة")+row("التأمين",insOk?"ساري":S.insExp?"منتهي":"مش مسجل")+row("صيانات مسجلة",done+" (قطع متسجل ليها تاريخ: "+ps+" من "+S.parts.length+")");
 const a=avg();if(a)h+=row("استهلاك فعلي",a.l100.toFixed(1)+" ل/100كم");
 h+='<small>كل الأرقام دي من تسجيلك انت، مش معتمدة من جهة رسمية.</small>';
 if(S.hist.length)h+="<div class='note' style='margin-top:10px'><b>آخر الصيانات:</b><br>"+S.hist.slice(0,5).map(x=>`${x.n} · ${x.d} · ${fmt(x.km)} كم`).join("<br>")+"</div>";
 $("sellSheet").innerHTML=h;
 let r="";if(S.mktLow&&S.mktHigh){const mid=(S.mktLow+S.mktHigh)/2;r=`<div class="alert info">النطاق اللي سجلته: ${fmt(S.mktLow)} - ${fmt(S.mktHigh)} ج. (من إعلانات انت شفتها، مش تقييم رسمي)</div>`;
  if(S.askPrice)r+=S.askPrice>S.mktHigh?`<div class="alert warn">سعرك ${fmt(S.askPrice)} فوق أعلى سعر لقيته. هتحتاج تثبت إن عربيتك أحسن (سجل الصيانة يساعد).</div>`:S.askPrice<S.mktLow?`<div class="alert info">سعرك تحت اللي لقيته. ممكن تطلب أكتر.</div>`:`<div class="alert ok">سعرك جوه نطاق اللي لقيته.</div>`}
 $("sellRes").innerHTML=r}

render();

// ===== السوق (تجريبي) =====
const DEMO=[
{id:"d1",m:"تويوتا كورولا 1.6",y:2017,km:96000,p:520000,mode:"sell",city:"القاهرة",note:"عربية نضيفة، صيانة في التوكيل."},
{id:"d2",m:"هيونداي إلنترا 1.6",y:2019,km:61000,p:610000,mode:"both",want:"كيا سيراتو أحدث",city:"الجيزة",note:"أول مالك، رخصة سارية."},
{id:"d3",m:"نيسان صني 1.6",y:2015,km:128000,p:345000,mode:"swap",want:"سيارة أوتوماتيك بفرق بسيط",city:"الإسكندرية",note:"محرك سليم، كاوتش جديد."},
{id:"d4",m:"شيفروليه أوبترا 1.6",y:2013,km:170000,p:240000,mode:"sell",city:"المنصورة",note:"اقتصادية، محتاجة تيل فرامل."},
{id:"d5",m:"سكودا أوكتافيا 1.4 TSI",y:2018,km:74000,p:690000,mode:"swap",want:"عربية 7 راكب",city:"القاهرة",note:"سجل صيانة كامل."},
{id:"d6",m:"رينو لوجان 1.6",y:2016,km:109000,p:310000,mode:"sell",city:"طنطا",note:"زيت اتغير من أسبوعين."}];
S.mine=S.mine||[];let mkF="all";
const MODE={sell:"بيع",swap:"تبديل",both:"بيع/تبديل"};
const mfmt=n=>Number(n).toLocaleString("en-US");
function item(x,demo){return `<div class="mkitem" data-id="${x.id}"><div class="t"><span>${x.m} · ${x.y}</span><span>${x.p?mfmt(x.p)+" "+CURS():"للتبديل"}</span></div><small>${mfmt(x.km)} كم · ${x.city||"-"} <span class="mode">${MODE[x.mode]}</span>${demo?'<span class="demo">تجريبي</span>':'<span class="demo" style="background:#6cd4b2">إعلانك</span>'}</small></div>`}
function mkRender(){const all=[...S.mine.map(x=>({...x,_m:1})),...DEMO.map(x=>({...x,_d:1}))].filter(x=>mkF==="all"||x.mode===mkF||x.mode==="both");
 $("mkList").innerHTML=all.map(x=>item(x,x._d)).join("")||"<small>مفيش إعلانات.</small>";
 document.querySelectorAll(".mkitem").forEach(e=>e.onclick=()=>{const x=[...S.mine,...DEMO].find(y=>y.id===e.dataset.id);detail(x,!!DEMO.find(y=>y.id===x.id))});
 document.querySelectorAll("#mkFilter button").forEach(b=>b.classList.toggle("fon",b.dataset.f===mkF))}
function detail(x,demo){const r=(t,v)=>`<div class="stat"><span>${t}</span><b>${v}</b></div>`;
 $("mkDetail").innerHTML=`<h2>${x.m} ${demo?'<span class="demo">تجريبي</span>':''}</h2>`+r("السنة",x.y)+r("الكيلومترات",mfmt(x.km)+" كم")+r("المطلوب",MODE[x.mode])+(x.p?r("السعر",mfmt(x.p)+" "+CURS()):"")+(x.want?r("عايز في المقابل",x.want):"")+r("المدينة",x.city||"-")+(x.note?`<div class="note" style="margin-top:10px">${x.note}</div>`:"")
 +(demo?'<div class="alert info">إعلان تجريبي للشكل بس. مفيش بياع حقيقي ورا الإعلان ده، فمفيش تواصل.</div><button disabled style="opacity:.5">تواصل (مش متاح في التجريبي)</button>':'<div class="alert ok">ده إعلانك. هو متسجل على موبايلك بس ومحدش تاني شايفه.</div><button class="sec" id="delMine">امسح الإعلان</button>')
 +'<small>اللوحة والشاسيه والموتور مش بتظهر في أي إعلان. وأي صفقة حقيقية تتم عن طريق المرور بحضور الطرفين.</small>';
 if(!demo)$("delMine").onclick=()=>{S.mine=S.mine.filter(y=>y.id!==x.id);save();mkRender();show("market")};
 show("listing")}
document.querySelectorAll("#mkFilter button").forEach(b=>b.onclick=()=>{mkF=b.dataset.f;mkRender()});
$("listMine").onclick=()=>{$("lfModel").value=car().n;$("lfYear").value=S.year||"";$("lfKm").value=S.odo||"";
 const done=S.hist.length;$("lfProof").innerHTML=done?`✅ هيظهر في إعلانك إن ليك ${done} صيانة مسجلة (من تسجيلك انت).`:"لسه مسجلتش صيانات. تسجيلها بيخلي إعلانك أقوى.";show("listform")};
$("lfSave").onclick=()=>{const y=+$("lfYear").value,km=+$("lfKm").value;if(!y||!km)return alert("اكتب السنة والكيلومترات يا باشا");
 const mode=$("lfMode").value,p=+$("lfPrice").value||null;if(mode!=="swap"&&!p)return alert("اكتب السعر المطلوب");
 let note=$("lfNote").value.trim();if(S.hist.length)note+=(note?" · ":"")+S.hist.length+" صيانة مسجلة";
 S.mine.unshift({id:"m"+Date.now(),m:car().n,y,km,p,mode,want:$("lfWant").value.trim()||null,city:$("lfCity").value.trim(),note});save();mkRender();show("market")};
document.querySelectorAll(".back2").forEach(b=>b.onclick=()=>show("market"));
document.querySelectorAll(".go").forEach(b=>{if(b.dataset.go==="market")b.addEventListener("click",mkRender)});
mkRender();

// ===== v10: expenses / trip / sos / reminders / sources =====
S.exp=S.exp||[];S.sos=S.sos||[];S.remDays=S.remDays||30;
const CAT={fuel:"بنزين",maint:"صيانة",fine:"غرامات",wash:"غسيل",other:"حاجات تانية"};
const ym=d=>d.slice(0,7);
function allExp(){const o=[...S.exp.map(x=>({...x}))];
 S.fuel.forEach(f=>{if(f.d&&f.p)o.push({t:"fuel",amt:f.p,d:f.d,note:"تفويلة",auto:1})});
 S.hist.forEach(x=>{if(x.cost&&+x.cost)o.push({t:"maint",amt:+x.cost,d:x.d,note:x.n,auto:1})});return o}
let expMonth=today().slice(0,7);
function expRender(){const all=allExp(),m=all.filter(x=>ym(x.d)===expMonth);
 const tot={fuel:0,maint:0,fine:0,wash:0,other:0};m.forEach(x=>tot[x.t]+=+x.amt);const sum=Object.values(tot).reduce((a,b)=>a+b,0);
 $("expMonthLbl").textContent=expMonth;
 $("expTotals").innerHTML=`<div class="stat"><span>إجمالي الشهر</span><b>${fmt(sum)}${" "+CURN()}</b></div>`+Object.keys(CAT).map(k=>`<div class="stat"><span>${CAT[k]}</span><b>${fmt(tot[k])} ${CURS()}</b></div>`).join("");
 // آخر 6 شهور
 const ms=[];let d=new Date(expMonth+"-01");for(let i=5;i>=0;i--){const x=new Date(d.getFullYear(),d.getMonth()-i,1);ms.push(x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0"))}
 const vals=ms.map(k=>all.filter(x=>ym(x.d)===k).reduce((a,x)=>a+ +x.amt,0)),mx=Math.max(1,...vals);
 $("expChart").innerHTML=ms.map((k,i)=>`<div class="col"><div class="barv" style="height:${Math.round(vals[i]/mx*100)}%"><span>${vals[i]?fmt(vals[i]):""}</span></div><small>${k.slice(5)}</small></div>`).join("");
 $("expList").innerHTML=m.sort((a,b)=>b.d.localeCompare(a.d)).map(x=>`<div class="stat"><span>${CAT[x.t]} · ${x.d}${x.note?" · "+x.note:""}</span><b>${fmt(x.amt)} ${CURS()}</b></div>`).join("")||"<small>مفيش مصاريف الشهر ده لسه.</small>"}
$("expAdd").onclick=()=>{const amt=+$("expAmt").value;if(!amt)return alert("اكتب المبلغ يا باشا");S.exp.push({t:$("expCat").value,amt,d:$("expDate").value||today(),note:$("expNote").value.trim()});save();$("expAmt").value=$("expNote").value="";expRender()};
$("expPrev").onclick=()=>{const x=new Date(expMonth+"-01");x.setMonth(x.getMonth()-1);expMonth=x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0");expRender()};
$("expNext").onclick=()=>{const x=new Date(expMonth+"-01");x.setMonth(x.getMonth()+1);expMonth=x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0");expRender()};
$("expDate").value=today();
// --- trip ---
const PRICES={date:"2026-12-01",items:[["بنزين 95",24],["بنزين 92",22.25],["بنزين 80",20.75],["سولار",20.5]]};
$("fuelPrices").innerHTML=PRICES.items.map(i=>`<div class="stat"><span>${i[0]}</span><b>${i[1]} ${CURS()}/لتر</b></div>`).join("");
$("tripFuel").innerHTML=PRICES.items.map((i,k)=>`<option value="${i[1]}">${i[0]} (${i[1]} ج)</option>`).join("");
function tripCalc(){const km=+$("tripKm").value;if(!km)return alert("اكتب المسافة بالكيلو");const a=avg(),c=car();const l100=a?a.l100:nl(c);const rt=$("tripRT").checked?2:1;
 const L=km*rt*l100/100,cost=L*+$("tripFuel").value;
 $("tripRes").innerHTML=`<div class="alert ok"><b>${fmt(Math.round(cost))}${" "+CURN()}</b> تقريباً<br><small>${(km*rt)} كم × ${l100.toFixed(1)} ل/100كم = ${L.toFixed(1)} لتر. الاستهلاك ${a?"الفعلي بتاع عربيتك (من تفويلاتك)":"التقديري للموديل (مش مؤكد 100%)"}. تقدير بس، الزحمة والتكييف بيزودوا.</small></div>`}
$("tripGo").onclick=tripCalc;
// --- sos ---
const SOS=[["نجدة الشرطة","122","https://moi.gov.eg/home/EmergancyNumber","وزارة الداخلية"],["الإسعاف","123","https://www.orange.eg/ar/help/emergency-numbers","أورنج مصر + سفارة قطر بالقاهرة"],["شرطة المرور","128","https://cairo.embassy.qa/%D9%85%D8%B5%D8%B1/%D8%A3%D8%B1%D9%82%D8%A7%D9%85-%D9%85%D9%87%D9%85%D8%A9","سفارة قطر بالقاهرة + المصري اليوم 26 نوفمبر 2026"],["المطافئ والحماية المدنية","180","https://moi.gov.eg/home/EmergancyNumber","وزارة الداخلية"],["نجدة الطرق السريعة / حوادث المرور","01221110000","https://moi.gov.eg/home/EmergancyNumber","وزارة الداخلية (حوادث المرور) + أورنج (نجدة الطرق)"]];
function sosRender(){$("sosList").innerHTML=SOS.map(x=>`<a class="sosb" href="tel:${x[1]}"><b>📞 ${x[0]}</b><span>${x[1]}</span></a><small class="srcl">مصدر: <a href="${x[2]}" target="_blank" rel="noopener">${x[3]}</a></small>`).join("");
 $("myContacts").innerHTML=S.sos.map((x,i)=>`<a class="sosb" href="tel:${x.n}"><b>📞 ${x.t}</b><span>${x.n}</span></a><small class="srcl">رقمك انت · <a href="#" data-del="${i}">امسح</a></small>`).join("");
 document.querySelectorAll("[data-del]").forEach(a=>a.onclick=e=>{e.preventDefault();S.sos.splice(+a.dataset.del,1);save();sosRender()})}
$("ctAdd").onclick=()=>{const t=$("ctName").value.trim(),n=$("ctNum").value.trim();if(!t||!/^[+0-9 ]{3,}$/.test(n))return alert("اكتب الاسم والرقم صح");S.sos.push({t,n:n.replace(/ /g,"")});save();$("ctName").value=$("ctNum").value="";sosRender()};
// --- reminders ---
function dueItems(){const o=[];S.parts.forEach(p=>{const st=partState(p);if(st.late||st.soon)o.push(p.n+" ("+dueTxt(p,st)+")")});docs().forEach(d=>{if(d.cls!=="t-ok")o.push(d.n+" ("+d.txt+")")});return o}
function remRender(){$("remDays").value=S.remDays;const ok="Notification" in window;
 $("remStatus").innerHTML=!ok?'<div class="alert warn">المتصفح ده مش بيدعم الإشعارات. استعمل ملف التقويم تحت.</div>':Notification.permission==="granted"?'<div class="alert ok">الإشعارات مسموحة. هتظهرلك تنبيه كل ما تفتح التطبيق وفيه حاجة قربت.</div>':Notification.permission==="denied"?'<div class="alert warn">إنت رافض الإشعارات من إعدادات المتصفح.</div>':'<div class="alert info">الإشعارات لسه مش مفعلة.</div>'}
$("remAsk").onclick=async()=>{if(!("Notification" in window))return remRender();await Notification.requestPermission();remRender();notifyDue()};
$("remDays").onchange=()=>{S.remDays=+$("remDays").value||30;save()};
function notifyDue(){if(!("Notification" in window)||Notification.permission!=="granted")return;const d=dueItems();if(d.length)try{new Notification("تفويلتك: عربيتك محتاجة اهتمام",{body:d.slice(0,4).join(" | "),icon:"images/logo.jpg"})}catch(_){}}
function ics(){const esc=t=>t.replace(/[,;]/g,m=>"\\"+m);const dt=d=>d.replace(/-/g,"");const ev=[];
 const add=(sum,date)=>{if(!date)return;const alarm=(n)=>`BEGIN:VALARM\r\nTRIGGER:-P${n}D\r\nACTION:DISPLAY\r\nDESCRIPTION:${esc(sum)}\r\nEND:VALARM\r\n`;
  ev.push(`BEGIN:VEVENT\r\nUID:taf-${dt(date)}-${Math.abs([...sum].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7))}@tafweltak\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").slice(0,15)}Z\r\nDTSTART;VALUE=DATE:${dt(date)}\r\nSUMMARY:${esc(sum)}\r\n${alarm(S.remDays)}${alarm(7)}END:VEVENT\r\n`)};
 add("تجديد رخصة العربية",S.licExp);add("تجديد تأمين العربية",S.insExp);
 S.parts.forEach(p=>{if(p.mon&&p.lastDate){const x=new Date(p.lastDate);x.setMonth(x.getMonth()+p.mon);add(p.n+" (حسب المدة)",x.toISOString().slice(0,10))}});
 return "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Tafweltak//AR\r\n"+ev.join("")+"END:VCALENDAR\r\n"}
$("remIcs").onclick=()=>{const t=ics();if(!/BEGIN:VEVENT/.test(t))return alert("سجّل تواريخ الرخصة والتأمين أو آخر تغيير لقطعة الأول");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/calendar"}));a.download="tafweltak-reminders.ics";a.click()};
// --- sources ---
function srcRender(){const c=car(),m=matchCar();let h="";
 if(!S.make&&!S.model){$("srcList").innerHTML='<div class="alert info">ضيف عربيتك الأول في «عربيتي» وهتلاقي هنا مصادر بيانات عربيتك بس.</div>';return}
 const row=(k,lbl,val)=>c.v[k]&&m&&SRC[c.s[k]]?`<div class="stat"><span>${lbl}</span><b>${val} <span class="tag t-ok">مؤكد</span></b></div><small class="srcl"><a href="${SRC[c.s[k]][0]}" target="_blank" rel="noopener">${SRC[c.s[k]][1]}</a></small>`:`<div class="stat"><span>${lbl}</span><b>${val} <span class="tag t-soon">تقريبي</span></b></div>`;
 if(m){h=`<div class="part"><b>${m.n}</b>${row("cc","المحرك",m.cc+" سي سي")}${row("l100",m.v.l100?"استهلاك المصنع":"استهلاك",m.l100+" ل/100كم")}${row("oil","تغيير الزيت",m.oil+" كم")}</div>`}
 else{const sp=S.spec;h=`<div class="part"><b>${c.n}</b>`;
  if(sp&&c.v.cc)h+=`<div class="stat"><span>المحرك</span><b>${c.cc} سي سي <span class="tag t-ok">مؤكد</span></b></div>`;else h+=`<div class="stat"><span>المحرك</span><b>${c.cc?c.cc+" سي سي":"-"} <span class="tag t-soon">${c.cc?"من إدخالك":"مش معروف"}</span></b></div>`;
  if(sp&&c.epa)h+=`<div class="stat"><span>استهلاك رسمي (EPA)</span><b>${c.l100} ل/100كم <span class="tag t-ok">مؤكد</span></b></div>`;else h+=`<div class="stat"><span>الاستهلاك</span><b>${c.l100} ل/100كم <span class="tag t-soon">تقريبي</span></b></div>`;
  h+=`<div class="stat"><span>تغيير الزيت</span><b>${c.oil||"-"} كم <span class="tag t-soon">تقريبي</span></b></div>`;
  if(sp)h+=`<small class="srcl"><a href="${sp.url}" target="_blank" rel="noopener">${sp.year} ${sp.make} ${sp.model} (${sp.opt}) على fueleconomy.gov، وهي بيانات حكومة أمريكا للنسخة الأمريكية، ممكن تختلف عن نسخة مصر</a></small>`;
  else h+='<small>مفيش مصدر مسجل لعربيتك لسه. اضغط «هات بيانات العربية» في «عربيتي» أو اكتب الأرقام من كتيبك.</small>';
  h+="</div>"}
 $("srcList").innerHTML=h}
// --- nav wiring ---
const prevShow=show;
show=function(id,b){prevShow(id,b);if(id==="exp")expRender();if(id==="rem")remRender();if(id==="sos")sosRender();if(id==="src")srcRender()};
document.querySelectorAll(".go").forEach(b=>b.onclick=()=>show(b.dataset.go));
if(!S._v10){S._v10=1;save()}
notifyDue();

if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
