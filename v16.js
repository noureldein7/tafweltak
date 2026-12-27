// v16: بلاغ نصيحة غلط، جدول صيانة عام، أكواد OBD، مصر، الخصوصية
(function(){
const $=id=>document.getElementById(id);
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function mk(id,html){const s=document.createElement("section");s.id="t-"+id;s.className="tab";s.innerHTML='<button class="sec bk16">⬅ رجوع</button>'+html;document.body.insertBefore(s,document.querySelector("nav")||document.querySelector("script"));s.querySelector(".bk16").onclick=()=>show("home");return s}
const GEN='<div class="alert info">إرشاد عام من عندنا، مش مصدر رسمي ولسه مفيش ميكانيكي راجعه. اتأكد من كتيب عربيتك.</div>';
const carN=()=>((S.make||"")+" "+(S.model||"")+" "+(S.year||"")).trim();
// ===== 1) بلاغ عن نصيحة غلط =====
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".fcr");if(!b)return;
 const n=b.dataset.n,w=prompt("إيه الغلط في النصيحة دي؟ (اختياري)","");if(w===null)return;
 const L=JSON.parse(localStorage.getItem("taf_reports")||"[]");L.push({n,w,d:new Date().toISOString().slice(0,10)});localStorage.setItem("taf_reports",JSON.stringify(L));
 const t="بلاغ عن نصيحة في تفويلتك\nالعطل: "+n+"\nالملاحظة: "+(w||"-")+(carN()?"\nالعربية: "+carN():"");
 if(navigator.share){navigator.share({text:t}).catch(()=>{})}else{window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener")}
 b.textContent="اتسجّل ✓"});
// ===== 2) جدول صيانة عام =====
const MS=[
["🛢 زيت المحرك وفلتره","كل 5,000 إلى 10,000 كم حسب نوع الزيت وظروف التشغيل (زحمة وحر = أقرب)","كتيب العربية هو المرجع للنوع واللزوجة"],
["🌬 فلتر الهواء","تقريباً كل 15,000 إلى 30,000 كم، وأقرب في الأتربة","شوفه بعينك: لو غامق وممتلي، غيّره"],
["❄️ فلتر الكابينة (التكييف)","تقريباً مرة في السنة أو كل 15,000 إلى 20,000 كم","لو الهوا ضعيف أو بريحة، غيّره"],
["⛽ فلتر البنزين","حسب الكتيب، غالباً كل 30,000 إلى 60,000 كم","موديلات كتير الفلتر جوه التانك، اسأل ورشتك"],
["⚡ البوجيهات","حسب النوع: النحاس أقرب، الإريديوم أبعد (راجع الكتيب)","تأخيرها بيزوّد الاستهلاك وبيخلي الموتور يتردد"],
["🛑 تيل وطنابير الفرامل","افحصها كل تغيير زيت. وقت التغيير حسب سلوكك وطريقك","صفير أو اهتزاز عند الفرملة = افحص فوراً"],
["💧 زيت الفرامل","تقريباً كل سنتين (بيمتص رطوبة)","لو لونه غامق أو الدواسة لينة، غيّره"],
["🌡 مياه الردياتير (كولانت)","حسب الكتيب، تقريباً كل 2 إلى 5 سنين","شوف المستوى كل أسبوعين وهو بارد"],
["⚙️ زيت الفتيس","حسب الكتيب والنوع (أوتوماتيك أو يدوي)","متتجاهلهوش: ده أغلى جزء في العربية"],
["⛓ سير أو جنزير الكاتينة","حسب الكتيب. السير بيتغير بفاصل كيلومترات محدد، والجنزير أبعد","لو السير اتقطع ممكن يتلف الموتور، متأجلوش"],
["🔋 البطارية","غالباً 3 إلى 5 سنين. اتفحص قبل الصيف والشتا","قيس الفولت: حوالي 12.4 إلى 12.7 والموتور مطفي"],
["⭕ الكاوتشات","ضغط كل أسبوعين. تبديل أماكن كل 8,000 إلى 10,000 كم. غيّر لما العاج يخلص أو بعد 5 سنين","الضغط الصح مكتوب على ملصق عمود الباب"],
["🧽 مساحات الزجاج","غالباً كل 6 إلى 12 شهر","لو بتسيب خطوط أو بتزن، غيّرها"],
["🛞 ظبط الزوايا وميزان","كل 10,000 كم أو بعد أي ضربة قوية","لو بتسحب لجنب أو دركسيون بيهتز"]];
mk("sched",`<div class="card"><h2>🔩 جدول الصيانة لعربيتك</h2><div id="msH"></div><div id="msL"></div><a id="msG" class="sec" style="display:block;text-align:center;padding:8px;margin:6px 0" target="_blank" rel="noopener">🔎 دوّر على جدول صيانة عربيتك</a>${GEN}<div class="alert info">الأرقام هنا عامة حسب نوع الوقود، مش مواصفات موديلك بالظبط. مفيش عندنا جدول مخصوص لكل موديل، فالمواعيد الدقيقة في كتيب المالك أو عند الوكيل. سجّل صيانتك في «سجل الصيانة».</div><button class="sec" id="msLog">📒 افتح سجل الصيانة</button></div>`);
$("msLog").onclick=()=>show("mlog");
function msRender(){const ft=S.fuelType||"p",c=carN(),odo=+S.odo||0;
 $("msH").innerHTML=c?`<b>${E(c)}</b> · ${ft==="e"?"كهربا":ft==="d"?"سولار":"بنزين"}${odo?" · العداد "+odo.toLocaleString("en-US")+" كم":""}`:'<div class="alert info">ضيف عربيتك في «عربيتي» والجدول يتظبط على نوع وقودها وعدّادها. دلوقتي ده الجدول العام.</div>';
 let L=MS.slice();
 if(ft==="e")L=L.filter(m=>!/زيت المحرك|فلتر البنزين|البوجيهات|الكاتينة|فلتر الهواء/.test(m[0])).concat([["🔋 بطارية الجر وتبريدها","اتفحص عند الوكيل حسب الكتيب. متفتحش كابلات الجهد العالي بنفسك","لو ظهرت لمبة بطارية جر، وقّف واتصل بالوكيل"]]);
 if(ft==="d")L=L.filter(m=>!/البوجيهات/.test(m[0])).concat([["💧 فلتر السولار وتصفية المياه","غالباً أبكر من البنزين، حسب الكتيب وجودة السولار","لمبة المياه في الفلتر = فرّغها فوراً"],["🔥 شمعات التسخين والبخاخات","اتفحص لو الدوران صعب على البارد أو دخان زايد","ورشة سولار متخصصة"]]);
 $("msL").innerHTML=L.map(m=>`<details class="note" style="margin:8px 0;padding:10px"><summary><b>${m[0]}</b></summary><p>${m[1]}</p><small>${m[2]}</small></details>`).join("");
 $("msG").href="https://www.google.com/search?q="+encodeURIComponent((c||"")+" جدول الصيانة الدورية كتيب المالك")}
// ===== 3) أكواد OBD =====
const OB={P0100:"دايرة حساس تدفق الهوا (MAF) فيها مشكلة",P0101:"قراءة حساس تدفق الهوا خارج النطاق",P0102:"إشارة حساس تدفق الهوا واطية",P0105:"دايرة حساس ضغط المانيفولد (MAP)",P0110:"دايرة حساس حرارة الهوا الداخل",P0115:"دايرة حساس حرارة مياه المحرك",P0117:"حساس حرارة المياه إشارة واطية",P0118:"حساس حرارة المياه إشارة عالية",P0120:"دايرة حساس دواسة البنزين أو الخانق (TPS)",P0125:"المحرك بياخد وقت طويل عشان يوصل لحرارة التشغيل",P0128:"حرارة المحرك أقل من المفروض (غالباً الترموستات)",P0130:"دايرة حساس الأكسجين (لامدا) قبل الكتاليزور",P0133:"حساس الأكسجين بطيء الاستجابة",P0135:"سخان حساس الأكسجين",P0141:"سخان حساس الأكسجين بعد الكتاليزور",P0171:"خليط فقير (هوا زيادة أو بنزين قليل) في الصف 1",P0172:"خليط غني (بنزين زيادة) في الصف 1",P0174:"خليط فقير في الصف 2",P0175:"خليط غني في الصف 2",P0200:"دايرة البخاخات (إنجكتور)",P0201:"دايرة بخاخ السلندر 1",P0217:"حرارة المحرك زايدة",P0230:"دايرة طلمبة البنزين",P0300:"احتراق ناقص (Misfire) عشوائي في كذا سلندر",P0301:"احتراق ناقص في السلندر 1",P0302:"احتراق ناقص في السلندر 2",P0303:"احتراق ناقص في السلندر 3",P0304:"احتراق ناقص في السلندر 4",P0325:"دايرة حساس الدقّ (Knock)",P0335:"دايرة حساس الكرنك",P0340:"دايرة حساس الكام",P0401:"تدفق EGR غير كافي",P0402:"تدفق EGR زيادة",P0420:"كفاءة الكتاليزور (الشكمان) أقل من المطلوب",P0430:"كفاءة الكتاليزور الصف 2 أقل من المطلوب",P0440:"نظام تبخر البنزين (EVAP) فيه عطل",P0441:"تدفق تطهير EVAP غير صحيح",P0442:"تسريب صغير في نظام EVAP (غالباً غطا التانك)",P0446:"دايرة تهوية EVAP",P0455:"تسريب كبير في EVAP (غطا التانك مفتوح أو مفكوك)",P0456:"تسريب صغير جداً في EVAP",P0500:"حساس سرعة العربية",P0505:"نظام التحكم في الرولنتي",P0506:"سرعة الرولنتي أقل من المطلوب",P0507:"سرعة الرولنتي أعلى من المطلوب",P0562:"فولت النظام واطي (بطارية أو دينامو)",P0563:"فولت النظام عالي",P0600:"عطل في الاتصال بين الوحدات",P0606:"عطل داخلي في كمبيوتر المحرك",P0700:"عطل في نظام الفتيس (يتبعه كود تاني)",P0705:"حساس نطاق الفتيس (PRNDL)",P0715:"حساس سرعة دخول الفتيس",P0720:"حساس سرعة خروج الفتيس",P0730:"نسبة تروس غير صحيحة",P0741:"كلتش محول العزم (Torque Converter) بيزحلق",P0750:"صمام تغيير السرعات A",P0850:"سويتش وضع الركن/المحايد"};
const OBX={P0300:"الأسباب الشائعة: بوجيهات أو كويلات أو هوا داخل. لو اللمبة بتفلّش وبتهز العربية، متسوقش كتير (بيتلف الكتاليزور).",P0420:"ممكن كتاليزور تعبان أو حساس أكسجين. متغيّرش حاجة قبل فحص الحساسات.",P0455:"اتأكد إن غطا التانك مقفول للآخر، وامسح الكود وشوف هيرجع.",P0442:"ابدأ بغطا التانك.",P0562:"افحص البطارية والدينامو وأقطاب البطارية.",P0128:"غالباً ترموستات عالق مفتوح."};
mk("obd",`<div class="card"><h2>🔢 أكواد العطل (OBD)</h2><small>اكتب الكود اللي طلع من جهاز الفحص، مثلاً P0300</small><input id="obQ" placeholder="P0300" dir="ltr" autocapitalize="characters"><div id="obR"></div>${GEN}<div class="alert info">الكود بيدلّك على الدايرة، مش على القطعة الخربانة بالظبط. متغيّرش قطعة لمجرد الكود. الجدول هنا ${Object.keys(OB).length} كود عام (P0xxx) فقط. أكواد الشركة (P1xxx وغيرها) بتختلف من ماركة لماركة.</div></div>`);
function obR(){const q=($("obQ").value||"").trim().toUpperCase();const r=$("obR");if(!q){r.innerHTML="";return}
 const L=Object.keys(OB).filter(k=>k.startsWith(q)||OB[k].includes($("obQ").value.trim())).slice(0,12);
 const g="https://www.google.com/search?q="+encodeURIComponent((carN()+" "+q+" كود").trim());
 r.innerHTML=(L.length?L.map(k=>`<div class="fc"><b dir="ltr">${k}</b><div>${E(OB[k])}</div>${OBX[k]?"<small>"+E(OBX[k])+"</small>":""}</div>`).join(""):'<div class="alert info">الكود ده مش في جدولنا.</div>')+`<a class="sec" style="display:block;text-align:center;padding:8px;margin:6px 0" target="_blank" rel="noopener" href="${g}">🔎 دوّر عن الكود ده لعربيتك</a>`}
$("obQ").oninput=obR;
// ===== 4) الدولة =====
const ctr=()=>CT();
const isA=()=>/^ar/.test(S.lang||"ar-EG");
const LV={m:["✅","اتقرا من مصدر رسمي أو سفارة"],a:["🟡","فحص آلي مبدئي من صفحات ويب، راجعه"],n:["⚪","لسه مش موثّق عندنا"]};
const gq=(q)=>"https://www.google.com/search?q="+encodeURIComponent(q);
const mq=(q)=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
mk("country",`<div class="card"><h2>🌍 دولتك</h2><small>الدولة بتحدد اللغة والعملة وأرقام الطوارئ وملاحظات الخصوصية</small><input id="ctrQ" placeholder="دوّر على دولة"><div id="ctrL"></div><div class="alert info" id="ctrSrc">الجدول المدمج في التطبيق.</div><div class="alert info">بنضيف باقي دول العالم من جدول بيانات بس. اللي مكتوب عليه ⚪ مفيش له رقم طوارئ موثّق لسه.</div></div>`);
function ctrList(){const q=($("ctrQ").value||"").trim().toLowerCase();
 const L=CTRY.filter(c=>!q||c[1].includes(q)||c[2].toLowerCase().includes(q));
 $("ctrL").innerHTML=["a","m","o"].map(g=>{const X=L.filter(c=>c[8]===g);return X.length?`<h4>${g==="a"?"الدول العربية":g==="m"?"دول كبرى":"باقي دول العالم ("+X.length+")"}</h4>`+X.map(c=>`<button class="sec ctrb${(S.country||"EG")===c[0]?" dg":""}" data-c="${c[0]}" style="margin:3px">${E(c[1])} · ${E(c[4])}</button>`).join(""):""}).join("");
 document.querySelectorAll(".ctrb").forEach(b=>b.onclick=()=>setCountry(b.dataset.c,true))}
$("ctrQ").oninput=ctrList;window.__ctrList=ctrList;
const EGS=SOS.map(x=>x.slice());
function setCountry(code,go){const c=CTRY.find(x=>x[0]===code);if(!c)return;S.country=code;
 if(go&&window._taf13&&_taf13.choose){try{_taf13.choose(c[3])}catch(e){S.lang=c[3]}}
 try{save()}catch(e){try{sv()}catch(_){}}
 applyCountry();ctrList();try{render()}catch(e){}
 if(go)alert((isA()?"اتظبطت على ":"Set to ")+(isA()?c[1]:c[2]))}
function applyCountry(){const c=ctr(),A=isA();
 // أرقام الطوارئ
 SOS.length=0;if(c[0]==="EG")EGS.forEach(x=>SOS.push(x));else if(c[9].length&&c[11]==="m")c[9].forEach(e=>SOS.push([e[0],e[1],c[10]||"#",(A?"مصدر ":"source ")+(c[10]?new URL(c[10]).hostname:"")]));
 try{sosRender()}catch(e){}
 if(!SOS.length){const l=$("sosList");if(l)l.innerHTML=`<div class="alert warn">رقم الطوارئ لـ ${E(c[1])} لسه مش موثّق عندنا (مفيش رقم معتمد من مصدر رسمي). دوّر عليه من مصدر رسمي: <a target="_blank" rel="noopener" href="${gq("emergency numbers "+c[2]+" police ambulance")}">بحث</a></div>`}
 // العملة في الخانات الثابتة
 const cu=A?c[5]:c[4];[["cP","سعر الكيلوواط/ساعة"],["mlC","التكلفة"],["lfPrice","السعر المطلوب"],["expAmt","المبلغ"],["mktLow","أقل سعر لقيته"],["mktHigh","أعلى سعر لقيته"],["askPrice","سعرك المطلوب"]].forEach(([id,t])=>{const e=$(id);if(e)e.placeholder=t+" ("+cu+")"});
 // أسعار البنزين
 const fp=$("fuelPrices");if(fp){const card=fp.parentElement,h=card.querySelector("h2"),al=card.querySelector(".alert");
  if(!window.__egP)window.__egP=PRICES.items.map(i=>i.slice());
  if(al&&!al.dataset.o)al.dataset.o=al.innerHTML;
  if(c[0]==="EG"){h.textContent="أسعار البنزين في مصر";if(al)al.innerHTML=al.dataset.o;fp.innerHTML=window.__egP?window.__egP.map(i=>`<div class="stat"><span>${i[0]}</span><b>${i[1]} ${CURS()}/لتر</b></div>`).join(""):fp.innerHTML}else{h.textContent="أسعار البنزين: "+c[1];fp.innerHTML=`<a class="sec" style="display:block;padding:10px;text-align:center" target="_blank" rel="noopener" href="${gq("fuel prices today in "+c[2]+" per litre")}">⛽ افتح أسعار البنزين الحالية (${E(c[4])})</a><div class="row"><input id="fpP" type="number" step="0.001" inputmode="decimal" placeholder="سعر لتر البنزين (${E(cu)})" value="${S.fpP||""}"><input id="fpD" type="number" step="0.001" inputmode="decimal" placeholder="سعر لتر السولار (${E(cu)})" value="${S.fpD||""}"></div>`;
   $("fpP").onchange=$("fpD").onchange=()=>{S.fpP=+$("fpP").value||0;S.fpD=+$("fpD").value||0;try{save()}catch(e){}applyCountry()};
   if(al)al.innerHTML="مش بنكتب رقم هنا: الأسعار بتتغيّر وملقيناش مصدر رسمي مثبّت لـ "+E(c[1])+" نقدر نعتمد عليه. افتح المصدر واكتب السعر بنفسك."}}
 // أسعار الحاسبات: مصرية بس لمصر
 const P=PRICES.items;
 if(c[0]==="EG"){window.__egP.forEach((i,k)=>{P[k][0]=i[0];P[k][1]=i[1]})}else{const pp=+S.fpP||0,pd=+S.fpD||0;[["بنزين",pp],["بنزين",pp],["بنزين",pp],["سولار",pd]].forEach((v,k)=>{P[k][0]=v[0];P[k][1]=v[1]})}
 const lab=i=>c[0]==="EG"?i[0]+" ("+i[1]+" "+CURS()+")":(i[1]?i[0]+" ("+i[1]+" "+CURS()+")":i[0]+" (اكتب السعر فوق)");
 const tf=$("tripFuel");if(tf)tf.innerHTML=(c[0]==="EG"?P:[P[1],P[3]]).map(i=>`<option value="${i[1]}">${lab(i)}</option>`).join("");
 const cf=$("cFuel");if(cf){const keep=cf.value;cf.innerHTML=(c[0]==="EG"?P:[P[1],P[3]]).map(i=>`<option value="${i[1]}">${i[0]} · ${i[1]||"اكتب السعر"}</option>`).join("")+'<option value="ev">كهرباء (اكتب السعر)</option>'}
 // خانة الدولة على الرئيسية
 const nb=$("ctrNow");if(nb)nb.innerHTML="🌍<br>"+E(A?c[1]:c[2])
 const un=$("ctrUnits");if(un)un.style.display=/^(US|GB|CA)$/.test(c[0])?"block":"none"}
// ===== معلومات بلدك =====
mk("eg",`<div class="card"><h2 id="egT">🌍 معلومات بلدك</h2><div id="egB"></div></div>`);
function egRender(){const c=ctr(),A=isA();$("egT").textContent="🌍 "+(A?c[1]:c[2]);const lv=LV[c[11]];
 $("egB").innerHTML=`<p>${lv[0]} أرقام الطوارئ: ${lv[1]}</p>`+(c[9].length&&(c[11]==="m"||c[0]==="EG")?`<ul>${c[9].map(e=>`<li>${E(e[0])}: <a href="tel:${e[1]}"><b>${e[1]}</b></a></li>`).join("")}</ul>${c[10]?`<small><a target="_blank" rel="noopener" href="${c[10]}">المصدر</a></small>`:""}`:`<div class="alert warn">مش موثّق لسه، فمش بنعرض رقم للاتصال. <a target="_blank" rel="noopener" href="${gq("emergency numbers "+c[2]+" police ambulance")}">دوّر من مصدر رسمي</a></div>`)+
 `<h3>دوّر دلوقتي</h3><a class="sec" style="display:block;padding:8px;margin:4px 0" target="_blank" rel="noopener" href="${gq("fuel prices today in "+c[2])}">⛽ أسعار البنزين</a><a class="sec" style="display:block;padding:8px;margin:4px 0" target="_blank" rel="noopener" href="${mq("tow truck")}">🚛 ونش قريب</a><a class="sec" style="display:block;padding:8px;margin:4px 0" target="_blank" rel="noopener" href="${mq("car repair")}">🔧 ورش قريبة</a><a class="sec" style="display:block;padding:8px;margin:4px 0" target="_blank" rel="noopener" href="${gq("vehicle inspection "+c[2])}">📋 الفحص الفني</a>${/^(US|GB|CA)$/.test(c[0])?'<div class="alert warn">الوحدات في التطبيق لسه كيلومتر ولتر، مش ميل وجالون. تحويل الوحدات لسه مش متعمل.</div>':""}<div class="alert info">العملة: ${E(c[5])} (${E(c[4])}). مش بنكتب أسعار ولا أرقام ونش ثابتة لأنها بتتغيّر وبتختلف من منطقة لمنطقة.</div><button class="sec" id="egCh">🌍 غيّر الدولة</button>`;
 $("egCh").onclick=()=>show("country")}
// ===== 5) الخصوصية =====
const PV=[["إيه اللي بنخزنه","لو عملت حساب: الإيميل، وبيانات عربيتك اللي إنت بتكتبها (الماركة والموديل والسنة والعداد وسجل الصيانة والمصاريف). بياناتك المحلية بتتحفظ على جهازك."],["إيه اللي مش بنطلبه","مش بنطلب رقم اللوحة ولا رقم الشاسيه ولا رقم الموتور. متكتبهمش في التطبيق. مفيش إعلانات ومش بنبيع بياناتك."],["مين بيشوف بياناتك","حسابك معزول: كل مستخدم بيشوف بياناته بس. بنستخدم خدمة Supabase لتخزين الحساب."],["الإعلانات والتتبع","مفيش إعلانات ولا أدوات تتبع في التطبيق حالياً."],["الروابط الخارجية","لما تفتح بحث جوجل أو يوتيوب أو خرائط، بتخرج من التطبيق وتخضع لسياسات الخدمات دي."],["مسح بياناتك","تقدر تطلب مسح حسابك وبياناتك عن طريق [وسيلة التواصل: تتحدد قبل النزول]."],["إخلاء مسؤولية","النصايح في التطبيق إرشادات عامة مش بديل لميكانيكي. القرار على السواق."]];
mk("priv",`<div class="card"><h2>🔒 سياسة الخصوصية (مسودة)</h2><div class="alert info">مسودة مش مراجعة قانونياً وليست استشارة قانونية. لازم محامي في بلد النشر يراجعها ويكمّل وسيلة التواصل قبل النزول العام.</div><div id="pvC"></div>${PV.map(p=>`<h3>${p[0]}</h3><p>${p[1]}</p>`).join("")}</div>`);
function pvRender(){const c=ctr();$("pvC").innerHTML=`<div class="alert warn"><b>ملاحظة خاصة بـ ${E(c[1])}:</b> ${c[12]?"القانون المعني غالباً: "+E(c[12])+" (الاسم من معرفتنا العامة، مش متراجع).":"مش عارفين القانون المعني بالظبط."} اللي يتغيّر من بلد لبلد: موافقة المستخدم، حقه في المسح والاطلاع، ومكان تخزين البيانات (سيرفرات Supabase مش في بلدك غالباً). محتاج مراجعة قانونية لبلدك.</div>`}
// ===== مراجعة الميكانيكي: تصدير =====
const fd=document.getElementById("t-faults");
if(fd&&typeof FC_ALL!=="undefined"){const b=document.createElement("button");b.className="sec";b.style.margin="6px 0";b.textContent="📤 ملف لمراجعة ميكانيكي";b.onclick=()=>{
 const W={n:"ممكن تتابعه",s:"ورشة قريب",y:"ورشة/ونش فوراً"};
 const t="مراجعة أعطال تفويلتك (عام، مش مراجَع)\nلكل عطل: اكتب صح/غلط/تعديل\n\n"+FC_ALL.map((x,i)=>(i+1)+". ["+(FCAT[x.c]||"")+"] "+x.n+"\n   الأسباب: "+x.ca.join(" / ")+"\n   اعمل: "+x.d.join(" / ")+"\n   الورشة: "+W[x.ws]+"\n   رأي الميكانيكي: ").join("\n\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/plain;charset=utf-8"}));a.download="tafweltak_review.txt";a.click()};
 fd.querySelector(".card").appendChild(b)}
// ===== أزرار الرئيسية =====
const g2=document.querySelector("#t-home .grid");
if(g2)[["sched","🔩","جدول الصيانة"],["obd","🔢","أكواد OBD"],["eg","🆘","معلومات بلدك"],["priv","🔒","الخصوصية"],["country","🌍","الدولة"]].forEach(([id,ic,t])=>{const b=document.createElement("button");b.className="go mk";b.innerHTML=ic+"<br>"+t;b.onclick=()=>show(id);g2.appendChild(b)});
const sp=show;show=function(id,b){sp(id,b);if(id==="sched")msRender();if(id==="eg")egRender();if(id==="priv")pvRender();if(id==="country")ctrList();if(id==="trip"||id==="sos"||id==="fuel")applyCountry()};
applyCountry();
// لافتة اختيار الدولة لأول مرة
if(!S.country&&g2){const bn=document.createElement("div");bn.className="alert info";bn.id="ctrBn";bn.innerHTML='اختار دولتك عشان اللغة والعملة وأرقام الطوارئ تظبط <button class="sec" id="ctrGo">اختار</button>';g2.parentElement.insertBefore(bn,g2);$("ctrGo").onclick=()=>{bn.remove();show("country")}}
})();
