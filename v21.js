// v21: وضع السواق — قسم لأي حد بيشتغل بعربيته (تاكسي، أوبر، كريم، إن درايف، أو شغله الحر).
// كل حاجة محسوبة من أرقام السواق نفسه، وكلها على موبايله. مفيش أي ربط بحساب أوبر/كريم.
(function(){
const $=id=>document.getElementById(id);
const fmt=n=>Number(n||0).toLocaleString("en-US");
const cur=()=>typeof CURN==="function"?CURN():"ج.م";
const iso=d=>d.toISOString().slice(0,10);
const today=()=>iso(new Date());
const hhmm=d=>String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const D=()=>{S.driver=S.driver||{};
 const d=S.driver;
 if(!d.type&&d.type!==null)d.type=null;
 d.saved=!!d.saved;d.comm=d.comm??null;d.fixed=d.fixed??null;d.target=d.target??null;d.price=d.price??null;
 d.timer=d.timer??null;d.pending=d.pending??null;d.insp=d.insp??null;
 d.trips=d.trips||[];d.shifts=d.shifts||[];d.days=d.days||{};
 if(!d.parts)d.parts=DEFPARTS.map(p=>({n:p[0],km:p[1],lastKm:null}));
 return d};
const TYPES=[["taxi","🚕","تاكسي / أجرة"],["uber","🟢","أوبر"],["careem","🟩","كريم"],["indrive","🟡","إن درايف"],["own","🚗","عربيتي شغل حر"],["other","🔧","حاجة تانية"]];
const TYPENAME=t=>(TYPES.find(x=>x[0]===t)||[0,0,"سواق"])[2];
const PLATFORM=t=>["uber","careem","indrive"].includes(t);
const DEFPARTS=[["زيت المحرك",8000],["فلتر الزيت",8000],["كاوتش",45000],["تيل فرامل",30000],["فلتر هوا",15000],["بوجيهات",40000],["بطارية",50000]];
const REVIEWS=[["ok","راضي عن يومي"],["tweak","عايز أعدّل حاجة"],["rest","محتاج راحة"]];

// ===== الشاشة =====
const sec=document.createElement("section");sec.id="t-driver";sec.className="tab";
sec.innerHTML=`<div class="card"><button class="sec back3">⬅ رجوع</button><h2>🧑‍✈️ وضع السواق</h2>
 <div id="drvSetup"></div><div id="drvHead"></div></div><div id="drvBody"></div>`;
document.body.insertBefore(sec,document.querySelector("nav"));

// ===== إعداد =====
function setupHTML(){
 return `<div class="alert info">القسم ده لأي حد بيشتغل بعربيته، مش لأوبر بس. اختار انت إيه عشان المميزات تظبط عليه.</div>
 <label>انت بتشتغل إيه؟</label>
 <div class="chips seg">${TYPES.map(t=>`<button class="sec${D().type===t[0]?" fon":""}" data-dt="${t[0]}">${t[1]} ${t[2]}</button>`).join("")}</div>
 ${adaptHTML()}
 <label>هدفك في اليوم (${cur()}) — اختياري</label><input id="drvTarget" type="number" inputmode="numeric" placeholder="مثلاً 800" value="${D().target??""}">
 <button id="drvSaveProfile">حفظ إعدادي</button><div id="drvSetupMsg"></div>`}
function adaptHTML(){
 const t=D().type;if(!t)return"";
 let h="";
 if(PLATFORM(t))h+=`<label>عمولة التطبيق % (اللي بيتخصم من كل مشوار)</label><input id="drvComm" type="number" inputmode="decimal" placeholder="اكتب النسبة اللي بتتخصم منك" value="${D().comm??""}"><small>مفيش نسبة ثابتة نكتبها من عندنا — كل حساب وكل مدينة غير التانية، فاكتبها انت.</small>`;
 if(t==="taxi")h+=`<label>نسبة المالك/الشركة % — اختياري</label><input id="drvComm" type="number" inputmode="decimal" placeholder="لو بتدفع نسبة يومية" value="${D().comm??""}"><label>إيجار يومي ثابت (${cur()}) — اختياري</label><input id="drvFixed" type="number" inputmode="numeric" placeholder="مثلاً 200" value="${D().fixed??""}">`;
 if(t==="own"||t==="other")h+=`<label>تكلفة ثابتة يومية (${cur()}) — إيجار أو قسط — اختياري</label><input id="drvFixed" type="number" inputmode="numeric" placeholder="مثلاً 250" value="${D().fixed??""}">`;
 if(PLATFORM(t))h+=`<div class="alert info"><b>الربط المباشر بحسابك مش متاح لتطبيق خارجي دلوقتي</b><br>أوبر عندها Driver API بيوصل لأرباحك ومشاويرك، بس الدخول ليه محدود وبموافقة أوبر (developer.uber.com/products/drivers). كريم مفيهاش واجهة للسواق، اللي عندها للطلب والتوصيل والأماكن (careem.com/builders). إن درايف ملقيتلهاش واجهة عامة. عشان كده بتسجل مشاويرك بنفسك، والحساب بيطلع صح.</div>`;
 return h}

// ===== حسابات اليوم =====
const tripsOf=d=>D().trips.filter(t=>t.d===d);
const costsOf=d=>D().shifts.filter(s=>s.d===d);
const dayIncome=d=>tripsOf(d).reduce((a,t)=>a+(+t.fare||0),0)+costsOf(d).reduce((a,s)=>a+(+s.income||0),0);
const dayCosts=d=>costsOf(d).reduce((a,s)=>a+(+s.fuel||0)+(+s.maint||0)+(+s.other||0),0);
const dayComm=d=>dayIncome(d)*(+D().comm||0)/100;
const dayFixed=()=>+D().fixed||0;
const dayNet=d=>dayIncome(d)-dayComm(d)-dayFixed()-dayCosts(d);
const dayHours=d=>costsOf(d).reduce((a,s)=>a+(+s.hours||0),0);
const dayKm=d=>tripsOf(d).reduce((a,t)=>a+(+t.km||0),0)+costsOf(d).reduce((a,s)=>a+(+s.km||0),0);
const dayPlan=d=>(D().days[d]&&D().days[d].plan)||null;
const dayReview=d=>(D().days[d]&&D().days[d].review)||null;
const allDays=()=>[...new Set([...D().trips.map(t=>t.d),...D().shifts.map(s=>s.d)])].sort().reverse();
const monthOf=d=>String(d).slice(0,7);
function monthSum(mk){let inc=0,net=0,h=0,km=0,n=0;
 allDays().filter(d=>monthOf(d)===mk).forEach(d=>{inc+=dayIncome(d);net+=dayNet(d);h+=dayHours(d);km+=dayKm(d);n++});
 return{inc,net,h,km,n}}
function lastMonthKey(){const d=new Date();d.setMonth(d.getMonth()-1);return d.toISOString().slice(0,7)}

// ===== تكلفة الكيلو =====
function pricePerL(){const t=S.fuelType||"p";
 if(D().price)return +D().price;
 if((S.country||"EG")==="EG"&&typeof PRICES!=="undefined"){const it=t==="d"?PRICES.items[3]:PRICES.items[1];return it?it[1]:null}
 return t==="d"?(+S.fpD||null):(+S.fpP||null)}
function cons(){const a=typeof avg==="function"?avg():null;if(a)return{l:a.l100,real:true};
 const c=typeof car==="function"?car():null;const n=typeof nl==="function"&&c?nl(c):8;return{l:n,real:false}}
function costKm(){const p=pricePerL(),c=cons();if(!p)return null;return{l:p*c.l/100,p,l100:c.l,real:c.real}}

// ===== كروت =====
function headHTML(){
 const t=D().type;if(!t)return"";
 const tk=monthOf(today()),th=monthSum(tk),lm=monthSum(lastMonthKey());
 const diff=th.net-lm.net;
 return `<div class="drvhead"><b>${TYPENAME(t)}</b>${D().target?` · هدفك ${fmt(D().target)} ${cur()}`:""}<br>
 <small>${+D().comm>0?("عمولة "+D().comm+"% · "):""}${+D().fixed>0?("ثابت "+fmt(D().fixed)+" "+cur()+" · "):""}الشهر ده: <b>${fmt(th.net)} ${cur()}</b> صافي من ${th.n} يوم</small>
 ${lm.n?`<br><small>الشهر اللي فات: ${fmt(lm.net)} ${cur()} · ${diff>=0?"+":""}${fmt(diff)} ${cur()}</small>`:""}</div>
 <button class="sec" id="drvChangeType">تعديل إعدادي</button>`}

function shiftHTML(){
 const t=D().timer,now=Date.now(),d=today(),plan=dayPlan(d),hrs=dayHours(d);
 let el="";
 if(t){const mins=Math.floor((now-t)/60000),h=Math.floor(mins/60),m=mins%60;
  el=`<div class="alert ok"><b>الوردية شغالة</b> — ${h?h+" ساعة و":""}${m} دقيقة<br><small>بدأت ${hhmm(new Date(t))}</small>
  ${mins>=240?`<div class="alert warn" style="margin-top:8px">${Math.floor(mins/60)} ساعة ورا بعض. خد 15 دقيقة بريك، عينك وضهرك أهم من المشوار.</div>`:""}
  <div class="row" style="margin-top:8px"><button id="drvStop">اقفل الوردية</button></div></div>`}
 else el=`<div class="row"><button id="drvStart">ابدأ وردية</button></div><small>بنحسب ساعاتك من أول ما تدوس، وبنفكرك تاخد بريك بعد 4 ساعات متواصلة.</small>`;
 const planTxt=plan?`<div class="alert info">خططت تشتغل من <b>${plan.from}</b> لـ <b>${plan.to}</b>${hrs?` · سجلت ${hrs} ساعة`:""}.</div>`:`<small>لو حددت ميعاد شغلك، التطبيق يمشي عليه ويوريك الفرق.</small>`;
 return `${el}${planTxt}
 <div class="row"><div><label>ناوي تبدأ</label><input id="drvFrom" type="time" value="${plan?plan.from:""}"></div><div><label>لحد</label><input id="drvTo" type="time" value="${plan?plan.to:""}"></div></div>
 <button class="sec" id="drvSavePlan">حفظ ميعاد شغلي</button>`}

function tripsHTML(){
 const d=today(),list=tripsOf(d).slice().reverse(),sum=list.reduce((a,t)=>a+(+t.fare||0),0);
 const rows=list.length?list.map(t=>`<div class="trip"><span>${t.t||""}</span><b>${fmt(t.fare)} ${cur()}</b>${t.km?`<small>${fmt(t.km)} كم</small>`:""}<button class="sec del" data-td="${t.id}">مسح</button></div>`).join(""):`<small>لسه مفيش مشاوير النهارده. سجّل أول مشوار.</small>`;
 return `<div class="row"><input id="drvFare" type="number" inputmode="decimal" placeholder="أجرة المشوار"><input id="drvTripKm" type="number" inputmode="decimal" placeholder="كم (اختياري)"></div>
 <button id="drvAddTrip">سجّل مشوار</button>
 <div class="drvsum">النهارده: <b>${list.length}</b> مشوار · <b>${fmt(sum)} ${cur()}</b></div>
 <div class="trips">${rows}</div>
 <small>سجّل المشوار وانت لسه فاكره، واليوم بيتبني لوحده.</small>`}

function costsHTML(){
 const d=today(),c=costsOf(d)[0]||{};
 return `<div class="row"><input id="drvFuel" type="number" inputmode="decimal" placeholder="بنزين" value="${c.fuel||""}"><input id="drvMaint" type="number" inputmode="decimal" placeholder="صيانة" value="${c.maint||""}"></div>
 <div class="row"><input id="drvOther" type="number" inputmode="decimal" placeholder="غسيل/غرامات/تاني" value="${c.other||""}"><input id="drvHours" type="number" inputmode="decimal" placeholder="ساعات (اختياري)" value="${c.hours||""}"></div>
 <button class="sec" id="drvSaveCosts">حفظ مصاريف النهارده</button><div id="drvCostsRes"></div>
 <small>المصاريف بتتخصم من دخل اليوم في الحساب اللي تحت.</small>`}

function totalHTML(){
 const d=today(),inc=dayIncome(d),costs=dayCosts(d),comm=dayComm(d),fix=dayFixed(),net=dayNet(d),trips=tripsOf(d).length;
 const tgt=D().target?+D().target:0,left=tgt?tgt-net:0;
 const line=inc?`<div class="alert ${net>=0?"ok":"warn"}"><b>كسبت النهارده ${fmt(net)} ${cur()}</b><br><small>دخل ${fmt(inc)} ${cur()} من ${trips} مشوار${comm?`، عمولة ${fmt(comm)}`:""}${fix?`، ثابت ${fmt(fix)}`:""}${costs?`، مصاريف ${fmt(costs)}`:""}.</small>${tgt?`<br><small>${left>0?`فاضل ${fmt(left)} ${cur()} توصل لهدفك.`:"وصلت لهدفك النهارده ✓"}</small>`:""}</div>`
  :`<div class="alert info">لسه مفيش دخل مسجل النهارده. سجّل مشوار أو مصاريف واجمع يومك.</div>`;
 return `${line}<div class="row"><div class="stat"><span>داخل</span><b>${fmt(inc)} ${cur()}</b></div><div class="stat"><span>خرج</span><b>${fmt(costs+comm+fix)} ${cur()}</b></div></div>${(costs+comm+fix)?`<small class="drvsum">خرج = عمولة${fix?" + ثابت":""}${costs?" + مصاريف":""}.</small>`:""}
 <div class="stat"><span>الصافي النهارده</span><b>${fmt(net)} ${cur()}</b></div>`}

function reviewHTML(){
 const d=today(),r=dayReview(d),inc=dayIncome(d),net=dayNet(d);
 if(r){const nm=(REVIEWS.find(x=>x[0]===r.ans)||[0,""])[1];
  return `<div class="alert ok">قلت عن يومك: <b>${nm}</b>${r.note?`<br><small>“${esc(r.note)}”</small>`:""}<br><small>وصافي اليوم ${fmt(net)} ${cur()}.</small></div>
  <button class="sec" id="drvReviewAgain">غيّر إجابتي</button>`}
 return `<div class="alert info">آخر اليوم، انت اللي تحكم على نفسك: صافي النهارده <b>${fmt(net)} ${cur()}</b>${inc?"":` (لسه مفيش دخل مسجل)`}. راضي عن يومك؟</div>
 <div class="chips" id="drvRevBtns">${REVIEWS.map(r2=>`<button class="sec" data-rv="${r2[0]}">${r2[1]}</button>`).join("")}</div>
 <input id="drvRevNote" placeholder="حاجة عايز تعدّلها بكرة؟ (اختياري)">
 <small>ده سؤال بس — مش تقييم من التطبيق. انت اللي تقرر.</small>`}

function logHTML(){
 const days=allDays();
 if(!days.length)return`<div class="alert info">لسه مفيش أيام مسجلة. أول مشوار أو مصروف هيفتح السجل.</div>`;
 const tk=monthOf(today()),th=monthSum(tk),lm=monthSum(lastMonthKey());
 const rows=days.slice(0,15).map(d=>{const inc=dayIncome(d),cost=dayCosts(d)+dayComm(d)+dayFixed(),net=dayNet(d),n=tripsOf(d).length;
  return `<div class="part"><div class="top"><div><b>${d}</b><br><small>${n?n+" مشوار · ":""}دخل ${fmt(inc)} · خارج ${fmt(cost)}${dayHours(d)?" · "+dayHours(d)+" س":""}${dayKm(d)?" · "+fmt(dayKm(d))+" كم":""}</small></div><div><b class="${net>=0?"t-ok":"t-late"}">${fmt(net)} ${cur()}</b></div></div></div>`}).join("");
 return `<div class="row"><div class="stat"><span>الشهر ده</span><b>${fmt(th.net)} ${cur()}</b></div><div class="stat"><span>الشهر اللي فات</span><b>${fmt(lm.net)} ${cur()}</b></div></div>
 ${lm.n?`<div class="alert ${th.net>=lm.net?"ok":"warn"}">${th.net>=lm.net?"أحسن من الشهر اللي فات":"أقل من الشهر اللي فات"} بـ ${fmt(Math.abs(th.net-lm.net))} ${cur()} (${th.n} يوم مقابل ${lm.n}).</div>`:""}${rows}`}

function calcHTML(){
 const c=costKm();
 const pk=c?`<div class="stat"><span>سعر اللتر</span><b>${fmt(c.p)} ${cur()}</b></div><div class="stat"><span>استهلاك عربيتك</span><b>${c.l100.toFixed(1)} ل/100كم (${c.real?"فعلي":"تقديري"})</b></div><div class="stat"><span>تكلفة الكيلو</span><b>${c.l.toFixed(2)} ${cur()}/كم</b></div>`:`<div class="alert warn">محتاج سعر اللتر واستهلاك عربيتك عشان أحسب تكلفة الكيلو.</div>`;
 return `${pk}<label>سعر اللتر عندك (${cur()})</label><input id="drvPrice" type="number" step="0.01" inputmode="decimal" value="${D().price??(c?c.p.toFixed(2):"")}" placeholder="سعر اللتر">
 <label>مشوار بكام؟ اكتب المسافة (كم)</label><input id="drvKm" type="number" inputmode="decimal" placeholder="مثلاً 18">
 <button class="sec" id="drvCalc">احسب المشوار</button><div id="drvCalcRes"></div>`}

function partsHTML(){
 const odo=+S.odo||0;
 const rows=D().parts.map((p,i)=>{
  let st="سجّل آخر مرة غيّرتها",cls="t-unk";
  if(p.lastKm!=null&&p.km){const left=(+p.lastKm+ +p.km)-odo;cls=left<=0?"t-late":left<=1000?"t-soon":"t-ok";st=left<=0?`فات ${fmt(-left)} كم`:`فاضل ${fmt(left)} كم`}
  return `<div class="part"><div class="top"><div><b>${esc(p.n)}</b><br><small>كل ${fmt(p.km)} كم${p.lastKm!=null?" · آخر مرة "+fmt(p.lastKm)+" كم":""}<br>${st}</small></div><div><span class="tag ${cls}">${cls==="t-late"?"متأخرة":cls==="t-soon"?"قربت":"تمام"}</span><br><button class="done" data-pd="${i}">تم التغيير</button></div></div></div>`}).join("");
 return `${odo?`<small>عدادك الحالي: ${fmt(odo)} كم (من "عربيتي")</small>`:`<div class="alert warn">اكتب العداد الحالي في "عربيتي" عشان أعرف فاضل كام كيلو لكل قطعة.</div>`}
 ${rows}<div class="row"><input id="drvPn" placeholder="قطعة جديدة"><input id="drvPk" type="number" inputmode="numeric" placeholder="كل كام كم"></div>
 <button class="sec" id="drvAddP">إضافة قطعة</button><small>الفترات دي أرقام عامة تقديرية — عدّلها من كتالوج عربيتك أو التوكيل.</small>`}

function docsHTML(){
 const items=[["رخصة العربية",S.licExp],["التأمين",S.insExp],["الفحص الفني",D().insp]];
 const rows=items.map(([n,d])=>{
  if(!d)return `<div class="stat"><span>${n}</span><b class="t-unk">مش مسجل</b></div>`;
  const days=Math.ceil((new Date(d)-new Date(today()))/86400000);
  const cls=days<0?"t-late":days<=30?"t-soon":"t-ok";
  return `<div class="stat"><span>${n}</span><b class="${cls}">${days<0?"فات "+(-days)+" يوم":"فاضل "+days+" يوم"} · ${d}</b></div>`}).join("");
 return `${rows}<label>تاريخ الفحص الفني</label><input id="drvInsp" type="date" value="${D().insp||""}">
 <button class="sec" id="drvSaveInsp">حفظ</button><button class="sec" id="drvIcs">نزّل تذكيرات للتقويم (.ics)</button>
 <small>الرخصة والتأمين بيتاخدوا من بيانات عربيتك في "عربيتي".</small>`}

function bestHTML(){
 const trips=D().trips.filter(t=>t.t&&+t.fare>0);
 if(trips.length>=3){
  const by={};trips.forEach(t=>{const h=+String(t.t).slice(0,2);if(isNaN(h))return;by[h]=by[h]||{n:0,sum:0};by[h].n++;by[h].sum+=+t.fare});
  const ks=Object.keys(by).map(Number).sort((a,b)=>a-b);
  const max=Math.max(...ks.map(k=>by[k].sum/by[k].n));
  const bars=ks.map(k=>{const avg=by[k].sum/by[k].n;const w=Math.max(6,Math.round(avg/max*100));
   return `<div class="dbar"><span>${String(k).padStart(2,"0")}:00</span><i style="width:${w}%"></i><b>${fmt(Math.round(avg))}</b></div>`}).join("");
  const best=ks.slice().sort((a,b)=>(by[b].sum/by[b].n)-(by[a].sum/by[a].n))[0];
  return `${bars}<div class="alert ok">أعلى متوسط أجرة عندك الساعة <b>${String(best).padStart(2,"0")}:00</b> (متوسط ${fmt(Math.round(by[best].sum/by[best].n))} ${cur()} على ${by[best].n===1?"مشوار واحد":by[best].n+" مشاوير"}). من تسجيلك انت.</div>`}
 const sh=D().shifts.filter(s=>s.start&&+s.income>0);
 if(sh.length<2)return`<div class="alert info">سجّل ٣ مشاوير (أو ورديتين بوقت بداية) عشان أوريك أحسن ساعاتك.</div>`;
 const by={};sh.forEach(s=>{const h=+String(s.start).slice(0,2);if(isNaN(h))return;by[h]=by[h]||{n:0,net:0};by[h].n++;by[h].net+=dayNet(s.d)});
 const ks=Object.keys(by).map(Number).sort((a,b)=>a-b);
 const max=Math.max(...ks.map(k=>by[k].net/by[k].n));
 const bars=ks.map(k=>{const avg=by[k].net/by[k].n;const w=Math.max(6,Math.round(avg/max*100));
  return `<div class="dbar"><span>${String(k).padStart(2,"0")}:00</span><i style="width:${w}%"></i><b>${fmt(Math.round(avg))}</b></div>`}).join("");
 return bars}

function bodyHTML(){
 if(!D().saved)return`<div class="card"><div class="alert info">اختار نوع شغلك من فوق الأول عشان تفتح مميزات السواق.</div></div>`;
 return `
 <div class="card"><h2>⏱️ ورديتي النهارده</h2><div id="drvShift">${shiftHTML()}</div></div>
 <div class="card"><h2>🧾 سجّل مشوار</h2><div id="drvTrips">${tripsHTML()}</div></div>
 <div class="card"><h2>💸 مصاريف النهارده</h2><div id="drvCosts">${costsHTML()}</div></div>
 <div class="card"><h2>📈 إجمالي النهارده</h2><div id="drvTotal">${totalHTML()}</div></div>
 <div class="card"><h2>📝 راجع يومك</h2><div id="drvReview">${reviewHTML()}</div></div>
 <div class="card"><h2>📊 سجل الأيام</h2><div id="drvLog">${logHTML()}</div></div>
 <div class="card"><h2>🧮 تكلفة الكيلو والمشوار</h2><div id="drvCalc">${calcHTML()}</div></div>
 <div class="card"><h2>🔧 صيانة بالكيلومتر</h2><div id="drvParts">${partsHTML()}</div></div>
 <div class="card"><h2>📄 تنبيهات الورق</h2><div id="drvDocs">${docsHTML()}</div></div>
 <div class="card"><h2>🕒 أحسن ساعات شغلك</h2><div id="drvBest">${bestHTML()}</div></div>
 <small class="trnote">كل الحسابات دي من الأرقام اللي بتدخلها انت. مش استشارة مالية، ومفيش أي ربط بحساب أوبر أو كريم.</small>`}

function render(){
 D();const y=window.scrollY;
 $("drvSetup").innerHTML=D().saved?"":setupHTML();
 $("drvHead").innerHTML=headHTML();
 $("drvBody").innerHTML=bodyHTML();
 bind();window.scrollTo(0,y)}

// ===== أحداث =====
function bind(){
 document.querySelectorAll("[data-dt]").forEach(b=>b.onclick=()=>{D().type=b.dataset.dt;save();render()});
 const sp=$("drvSaveProfile");if(sp)sp.onclick=()=>{
  D().target=$("drvTarget").value?+$("drvTarget").value:null;
  if($("drvComm"))D().comm=$("drvComm").value?+$("drvComm").value:null;
  if($("drvFixed"))D().fixed=$("drvFixed").value?+$("drvFixed").value:null;
  D().saved=true;save();render()};
 const ct=$("drvChangeType");if(ct)ct.onclick=()=>{S.driver.saved=false;save();render()};
 // وردية
 const st=$("drvStart");if(st)st.onclick=()=>{S.driver.timer=Date.now();save();render()};
 const sp2=$("drvStop");if(sp2)sp2.onclick=()=>{
  const t=S.driver.timer;if(!t)return;
  const mins=Math.max(1,Math.round((Date.now()-t)/60000));
  S.driver.pending={start:hhmm(new Date(t)),end:hhmm(new Date()),mins:mins};
  S.driver.timer=null;
  const d=today(),c=costsOf(d)[0];
  if(c)c.hours=+((+c.hours||0)+mins/60).toFixed(1);else D().shifts.push({id:String(Date.now()),d,start:S.driver.pending.start,end:S.driver.pending.end,income:0,fuel:0,maint:0,other:0,km:0,hours:+(mins/60).toFixed(1),comm:0,fixed:0});
  save();render()};
 const plan=$("drvSavePlan");if(plan)plan.onclick=()=>{
  const d=today(),from=$("drvFrom").value,to=$("drvTo").value;
  D().days[d]=D().days[d]||{};
  if(from||to)D().days[d].plan={from:from||"-",to:to||"-"};else delete D().days[d].plan;
  save();render()};
 // مشاوير
 const at=$("drvAddTrip");if(at)at.onclick=()=>{
  const fare=$("drvFare").value?+$("drvFare").value:0;
  if(!fare)return $("drvTrips").innerHTML=tripsHTML()+'<div class="alert warn">اكتب أجرة المشوار الأول.</div>';
  D().trips.push({id:String(Date.now()),d:today(),t:hhmm(new Date()),fare,km:$("drvTripKm").value?+$("drvTripKm").value:null});
  save();render()};
 const fareEl=$("drvFare");if(fareEl)fareEl.addEventListener("keydown",e=>{if(e.key==="Enter")at.click()});
 document.querySelectorAll("[data-td]").forEach(b=>b.onclick=()=>{
  if(!confirm("تمسح المشوار ده؟"))return;
  S.driver.trips=S.driver.trips.filter(x=>x.id!==b.dataset.td);save();render()});
 // مصاريف
 const sc=$("drvSaveCosts");if(sc)sc.onclick=()=>{
  const d=today(),g=id=>$(id)&&$(id).value!==""?+$(id).value:0;
  const c=costsOf(d)[0];
  const o={id:(c&&c.id)||String(Date.now()),d,start:(c&&c.start)||"",end:(c&&c.end)||"",income:(c&&c.income)||0,
   fuel:g("drvFuel"),maint:g("drvMaint"),other:g("drvOther"),km:g("drvKmD"),hours:g("drvHours")||(c&&c.hours)||0,comm:0,fixed:0};
  S.driver.shifts=c?D().shifts.map(x=>x.id===c.id?o:x):[...D().shifts,o];
  save();render();
  const m=$("drvCostsRes");if(m)m.innerHTML='<div class="alert ok">اتحفظ ✓</div>'};
 // مراجعة اليوم
 document.querySelectorAll("[data-rv]").forEach(b=>b.onclick=()=>{
  const d=today();D().days[d]=D().days[d]||{};
  const note=$("drvRevNote")?$("drvRevNote").value.trim():"";
  D().days[d].review={ans:b.dataset.rv,note,at:hhmm(new Date())};
  save();render()});
 const ra=$("drvReviewAgain");if(ra)ra.onclick=()=>{const d=today();if(D().days[d])delete D().days[d].review;save();render()};
 // تكلفة
 const cp=$("drvCalc");if(cp)cp.onclick=()=>{
  const p=$("drvPrice").value?+$("drvPrice").value:null;if(p){S.driver.price=p;save()}
  const km=$("drvKm").value?+$("drvKm").value:null;const c=costKm();
  if(!c)return $("drvCalcRes").innerHTML='<div class="alert warn">محتاج سعر اللتر واستهلاك عربيتك.</div>';
  if(!km)return $("drvCalcRes").innerHTML=`<div class="alert ok">تكلفة الكيلو عندك <b>${c.l.toFixed(2)} ${cur()}</b>.</div>`;
  $("drvCalcRes").innerHTML=`<div class="alert ok">${fmt(km)} كم تكلفك بنزين حوالي <b>${fmt(Math.round(km*c.l))} ${cur()}</b> (${(km*c.l100/100).toFixed(1)} لتر).<br><small>بنزين بس. الصيانة والزيت مش محسوبين هنا.</small></div>`};
 // صيانة
 const ap=$("drvAddP");if(ap)ap.onclick=()=>{const n=$("drvPn").value.trim(),k=+$("drvPk").value;if(!n||!k)return;
  S.driver.parts.push({n,km:k,lastKm:null});save();render()};
 document.querySelectorAll("[data-pd]").forEach(b=>b.onclick=()=>{
  if(!S.odo)return alert("اكتب العداد الحالي في عربيتي الأول");
  D().parts[+b.dataset.pd].lastKm=+S.odo;save();render()});
 // ورق
 const si=$("drvSaveInsp");if(si)si.onclick=()=>{S.driver.insp=$("drvInsp").value||null;save();render()};
 const ic=$("drvIcs");if(ic)ic.onclick=()=>{
  const ev=[];const add=(n,d)=>{if(d)ev.push([n,d])};
  add("رخصة العربية",S.licExp);add("التأمين",S.insExp);add("الفحص الفني",D().insp);
  if(!ev.length)return alert("مفيش تواريخ مسجلة");
  const pad=n=>String(n).padStart(2,"0");const dt=s=>s.replace(/-/g,"");
  let t="BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Tafweltak//Driver//AR\r\n";
  ev.forEach(([n,d])=>{const x=new Date(d),b=new Date(x);b.setDate(b.getDate()-7);
   [b,x].forEach((w,i)=>{const s=w.getFullYear()+pad(w.getMonth()+1)+pad(w.getDate());
    t+=`BEGIN:VEVENT\r\nUID:${Date.now()}${i}${Math.random().toString(36).slice(2,6)}@tafweltak\r\nDTSTAMP:${s}T080000Z\r\nDTSTART;VALUE=DATE:${s}\r\nSUMMARY:${n}${i?" — النهارده":" — فاضل أسبوع"}\r\nDESCRIPTION:من تفويلتك — وضع السواق\r\nEND:VEVENT\r\n`})});
  t+="END:VCALENDAR";
  const a=document.createElement("a");a.href="data:text/calendar;charset=utf-8,"+encodeURIComponent(t);a.download="tafwelta-driver-docs.ics";a.click()};
}

// تايمر: يحدّث الساعات كل دقيقة والتطبيق مفتوح على القسم
setInterval(()=>{const s=$("t-driver");if(!s||!s.classList.contains("on"))return;
 if(S.driver&&S.driver.timer){const b=$("drvShift");if(b){b.innerHTML=shiftHTML();bind()}}},30000);

// ===== تنقّل =====
const prevShow=show;
show=function(id,b){
 prevShow(id,b);
 document.body.classList.toggle("drv-on",id==="driver");
 if(id==="driver"){render();document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("on",x.dataset.t==="more"))}};
window.show=show;
document.querySelectorAll(".back3").forEach(b=>b.onclick=()=>show("more"));
const gh=$("hGroups");
if(gh){const g=document.createElement("div");g.innerHTML=`<h3 class="gt">وضع السواق</h3><div class="hg"><button class="htile drvtile" data-go2="driver"><span class="gdot">🧑‍✈️</span><b>وضع السواق</b></button></div>`;gh.insertBefore(g,gh.firstChild)}
const mr=document.querySelector("#t-more .mrows");
if(mr){const b=document.createElement("button");b.className="mrow";b.dataset.go2="driver";b.innerHTML='<span class="gdot">🧑‍✈️</span><b>وضع السواق</b><em>‹</em>';mr.insertBefore(b,mr.firstChild)}
})();
