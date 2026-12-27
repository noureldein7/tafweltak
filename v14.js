// تفويلتك v14: 8 مميزات (كلها مجانية، من غير سيرفر ولا API مدفوع). المحتوى إرشادات عامة، مش بديل لكتيب العربية ولا ميكانيكي.
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TD=()=>new Date().toISOString().slice(0,10);
function mk(id,html){const s=document.createElement("section");s.id="t-"+id;s.className="tab";s.innerHTML='<button class="sec bk14">⬅ رجوع</button>'+html;document.body.insertBefore(s,document.querySelector("nav")||document.querySelector("script"));s.querySelector(".bk14").onclick=()=>show("home");return s}
const GEN='<div class="alert info">إرشادات عامة من عندنا، مش مصدر رسمي. شوف كتيب عربيتك، ولو في خطر اطلب مساعدة.</div>';

// ===== 3) سجل الصيانة =====
mk("mlog",`<div class="card"><h2>📒 سجل الصيانة</h2>
<select id="mlN"><option>تغيير زيت</option><option>فلتر زيت</option><option>فلتر هوا</option><option>فلتر بنزين</option><option>كاوتش / إطارات</option><option>فرامل</option><option>بطارية</option><option>بوجيهات</option><option>تكييف</option><option>عمرة / ميكانيكا</option><option value="">حاجة تانية (اكتبها)</option></select>
<input id="mlO" placeholder="لو حاجة تانية اكتب اسمها">
<div class="row"><input id="mlD" type="date"><input id="mlK" type="number" inputmode="numeric" placeholder="العداد (كم)"></div>
<div class="row"><input id="mlC" type="number" inputmode="decimal" placeholder="التكلفة (جنيه)"><input id="mlW" placeholder="الورشة (اختياري)"></div>
<button id="mlAdd">سجّل</button><small>بتتحسب تلقائي في مصاريف الشهر، وبتظهر في إعلان البيع.</small></div>
<div class="card"><h2>كل السجل</h2><div id="mlList"></div></div>`);
function mlRender(){const L=S.hist||[];$("mlD").value=$("mlD").value||TD();if(!$("mlK").value&&S.odo)$("mlK").value=S.odo;
 $("mlList").innerHTML=L.length?L.map((x,i)=>`<div class="stat"><span>${esc(x.n)}<br><small>${esc(x.d)}${x.km?" · "+Number(x.km).toLocaleString("en-US")+" كم":""}${x.w?" · "+esc(x.w):""}</small></span><b>${x.cost?esc(x.cost)+" "+CURS():""} <button class="sec mlx" data-i="${i}" style="padding:2px 8px">🗑</button></b></div>`).join(""):"<small>لسه مفيش سجل.</small>";
 document.querySelectorAll(".mlx").forEach(b=>b.onclick=()=>{if(confirm("تمسح السطر ده؟")){S.hist.splice(+b.dataset.i,1);save();mlRender();try{render()}catch(e){}}})}
$("mlAdd").onclick=()=>{const n=($("mlN").value||$("mlO").value).trim();if(!n)return alert("اختار أو اكتب نوع الصيانة");const km=+$("mlK").value||null,cost=$("mlC").value;
 S.hist=S.hist||[];S.hist.unshift({n,d:$("mlD").value||TD(),km,cost,w:$("mlW").value.trim()});
 // حدّث آخر تغيير للقطعة لو الاسم متطابق (عشان التذكيرات تتظبط)
 (S.parts||[]).forEach(p=>{if(p.n===n||n.includes(p.n)||(p.n==="زيت المحرك"&&n==="تغيير زيت")){if(km)p.lastKm=km;p.lastDate=$("mlD").value||TD()}});
 if(km&&(!S.odo||km>S.odo))S.odo=km;
 save();$("mlC").value=$("mlW").value=$("mlO").value="";mlRender();try{render()}catch(e){}};

// ===== 5) معنى لمبات التابلوه =====
const LT=[
["r","🛢","ضغط الزيت","وقّف فوراً","ضغط الزيت واطي. الاستمرار بيتلف المحرك في دقايق.","اركن بأمان واطفي المحرك. اتأكد من مستوى الزيت. لو الزيت تمام أو اللمبة فضلت، ونش للورشة، متكمّلش."],
["r","🔋","الشحن / البطارية","وقّف قريب","الدينامو أو السير أو البطارية مش بيشحنوا. العربية هتفضل شغالة على شحن البطارية لحد ما تخلص.","اطفي كل الكهربا غير الضروري واروح لأقرب ورشة. متطفيش المحرك لو لسه مكمّل لأنه ممكن ميشتغلش تاني."],
["r","🌡","حرارة المحرك مرتفعة","وقّف فوراً","المحرك سخن زيادة. ممكن يتلف الجوان أو الراس.","اركن، اطفي المحرك، استنى 30 دقيقة على الأقل. متفتحش غطا الردياتير وهو سخن. شوف مياه الردياتير بعد ما يبرد."],
["r","⚠","نظام الفرامل / فرامل اليد","وقّف قريب","فرامل اليد مرفوعة، أو مستوى زيت الفرامل واطي، أو فيه عطل في الفرامل.","اتأكد إن فرامل اليد نازلة. لو اللمبة فضلت، اضغط على الفرامل بحذر. لو الدواسة نازلة أو ضعيفة متسوقش وكلّم ونش."],
["r","🧍","الإيرباج (SRS)","روح ورشة","نظام الإيرباج أو الحزام فيه عطل، ممكن الإيرباج ميفتحش في حادثة.","العربية بتمشي، بس روح الورشة قريب."],
["r","🔔","حزام الأمان","معلومة","حزام الأمان مش مربوط.","اربط الحزام."],
["r","🚪","باب أو شنطة مفتوحة","معلومة","باب أو شنطة أو كبوت مش مقفول كويس.","اقفل كل الأبواب بقوة."],
["a","⚙","لمبة المحرك (Check Engine)","روح ورشة","الكمبيوتر سجّل عطل (حساس، احتراق، عادم...). ثابتة: مش طارئ بس افحص قريب.","لو ثابتة: افحص كمبيوتر في أقرب فرصة. لو بتوميض: عطل خطير، خفف السرعة جداً واروح ورشة أو وقّف."],
["a","🛞","ضغط الكاوتش","افحص قريب","ضغط واحد أو أكتر من الكاوتشات واطي.","قيس الضغط في أقرب بنزينة وانفخ للمقدار المكتوب على باب السواق. شوف لو فيه مسمار."],
["a","🅰","ABS","روح ورشة","نظام منع قفل الفرامل مش شغال. الفرامل العادية شغالة بس من غير الميزة دي.","سوق بحذر وزوّد مسافة الأمان واروح ورشة."],
["a","🚗","التحكم في الثبات / الانزلاق (ESP/TCS)","معلومة","لو بتوميض: النظام شغال لأن الأرض زلقة. لو ثابتة: النظام مفصول أو معطل.","خفف السرعة. لو ثابتة جرب تطفي وتشغل. لو فضلت، افحصها."],
["a","⛽","البنزين قرب يخلص","معلومة","احتياطي البنزين.","تموّن في أقرب بنزينة. الاستمرار بيضر طلمبة البنزين."],
["a","🔧","موعد الصيانة","معلومة","جه ميعاد الصيانة الدورية (زيت وفلاتر).","غيّر الزيت والفلاتر. وبعدها تتصفّر اللمبة من الإعدادات أو الورشة."],
["a","🔥","سخان الديزل (Glow)","معلومة","ديزل: السخان شغال. استنى تطفي قبل التشغيل. لو فضلت أو بتوميض: فيه عطل.","استنى تطفي وشغل. لو فضلت، روح ورشة."],
["a","🌫","فلتر العادم DPF (ديزل)","روح ورشة","الفلتر ممتلئ بالسناج.","سوق على طريق سريع 15-20 دقيقة بسرعة ثابتة. لو فضلت، ورشة."],
["a","🔶","درجة حرارة الفتيس","افحص قريب","ناقل الحركة سخن.","خفف الحمل وقف واستنى يبرد. لو اتكررت، افحص."],
["a","🔌","السيارة الكهربائية/هجين: نظام الجهد العالي","روح ورشة","عطل في نظام البطارية أو الجهد العالي.","اركن بأمان، متلمسش الكابلات البرتقالية، وكلّم الوكيل."],
["g","💡","كشافات عادية/جانبية","معلومة","الأنوار شغالة.","-"],
["b","🔵","كشاف عالي (High beam)","معلومة","النور العالي شغال.","نزّله لما تقابل عربية قدامك."],
["g","↔","الإشارات (يمين/شمال)","معلومة","لو بتومض أسرع من الطبيعي: لمبة إشارة محروقة.","غيّر اللمبة."],
["g","🌫","الضباب","معلومة","كشاف الضباب شغال.","اطفيه لما الجو يصفى."],
["g","⏱","مثبّت السرعة (Cruise)","معلومة","مثبّت السرعة شغال.","-"]
];
const LC={r:["🔴","أحمر: خطر أو أمان","rgba(220,60,60,.28)"],a:["🟠","برتقالي/أصفر: انتباه","rgba(240,150,40,.28)"],g:["🟢","أخضر: شغال","rgba(60,170,90,.25)"],b:["🔵","أزرق: شغال","rgba(70,120,230,.28)"]};
mk("lights",`<div class="card"><h2>🚦 لمبات التابلوه</h2>
<div class="alert info">مفيش تعرّف بالصورة لأن ده محتاج ذكاء اصطناعي مدفوع. اختار اللون وبعدين اللمبة اللي تشبه اللي عندك، أو ابحث بالاسم.</div>
<div class="chips" id="ltF"><button class="chip on" data-f="">الكل</button><button class="chip" data-f="r">🔴 أحمر</button><button class="chip" data-f="a">🟠 برتقالي</button><button class="chip" data-f="g">🟢 أخضر</button><button class="chip" data-f="b">🔵 أزرق</button></div>
<input id="ltQ" placeholder="ابحث (زيت، بطارية، فرامل...)"><div id="ltL"></div>${GEN}</div>`);
let ltF="";
function ltRender(){const q=($("ltQ").value||"").trim();$("ltL").innerHTML=LT.filter(x=>(!ltF||x[0]===ltF)&&(!q||(x[2]+x[4]).includes(q))).map(x=>`<div class="note" style="background:${LC[x[0]][2]};color:#fff;margin:8px 0;padding:10px;border-radius:10px"><b>${x[1]} ${x[2]}</b><br><small>${LC[x[0]][0]} ${x[3]}</small><br>${x[4]}<br><b>اعمل إيه:</b> ${x[5]}<br><button class="sec ltAsk" data-n="${esc(x[2])}" style="margin-top:6px">اسأل الاسطى عنها</button></div>`).join("")||"<small>مفيش نتيجة.</small>";
 document.querySelectorAll(".ltAsk").forEach(b=>b.onclick=()=>{show("ai");const q=$("q");if(q){q.value="لمبة "+b.dataset.n+" نورت";$("ask").click()}})}
$("ltQ").oninput=ltRender;document.querySelectorAll("#ltF .chip").forEach(b=>b.onclick=()=>{ltF=b.dataset.f;document.querySelectorAll("#ltF .chip").forEach(c=>c.classList.toggle("on",c===b));ltRender()});

// ===== 6) أقرب ورشة وبنزينة (روابط خرائط مجانية) =====
const NR=[["🔧","ورشة سيارات","ورشة سيارات"],["⛽","بنزينة","محطة بنزين"],["🛞","كاوتش وإطارات","محل كاوتش إطارات سيارات"],["🔋","بطاريات","بطاريات سيارات"],["⚡","كهربائي سيارات","كهربائي سيارات"],["🚚","ونش إنقاذ","ونش سيارات"],["🧽","غسيل عربيات","مغسلة سيارات"],["🏢","مركز خدمة وكيل","مركز خدمة "]];
mk("near",`<div class="card"><h2>📍 أقرب ورشة وبنزينة</h2>
<div class="alert info">بنفتحلك خرائط جوجل على مكانك الحالي. مبنعرضش أسعار ولا تقييمات من عندنا، وده بيتحدد حسب موقعك على الموبايل (اسمح له بالموقع لو طلب).</div><div id="nrL"></div></div>`);
$("nrL").innerHTML=NR.map((x,i)=>`<a class="sosb" target="_blank" rel="noopener" data-i="${i}" href="#"><b>${x[0]} ${x[1]}</b><span>افتح الخريطة</span></a>`).join("");
document.querySelectorAll("#nrL a").forEach(a=>a.onclick=e=>{e.preventDefault();const x=NR[+a.dataset.i];let q=x[2];if(x[2]==="مركز خدمة ")q=x[2]+(S.make||"سيارات");window.open("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q),"_blank","noopener")});

// ===== 7) إرشادات الطوارئ =====
const GD=[
["🔋","البطارية فاضية (توصيل كابلات)",["اركن العربية الشغالة قريب من العربية الفاضية من غير ما يتلامسوا، واطفي المحركين.","وصّل الكابل الأحمر: طرف (+) البطارية الفاضية، والطرف التاني (+) البطارية الشغالة.","وصّل الكابل الأسود: طرف (−) البطارية الشغالة، والطرف التاني على معدن عاري في العربية الفاضية (مش على البطارية).","شغّل العربية الشغالة دقيقتين، وبعدين شغّل الفاضية.","شيل الكابلات بالعكس: الأسود أولاً. اسيب المحرك شغال 20 دقيقة على الأقل.","لو اتكررت، البطارية أو الدينامو محتاج فحص."]],
["🛞","كاوتش فاضي (تغيير استبن)",["شغّل الفلاشر واركن على أرض مستوية بعيد عن الطريق. شد فرامل اليد.","طلّع الاستبن والعفريت وفتاحة الصواميل.","فك الصواميل نص لفة وهي لسه على الأرض، وبعدين ارفع بالعفريت من النقطة المخصصة (في الكتيب).","شيل الصواميل والكاوتش وركّب الاستبن وشد الصواميل بطريقة النجمة.","نزّل العربية وشد الصواميل كويس. الاستبن الصغير بحد أقصى حوالي 80 كم/س ومسافة قصيرة (شوف الكتيب).","اصلح الكاوتش الأصلي وافحص ضغطه."]],
["🌡","المحرك سخن (بخار من الكبوت)",["اركن بأمان واطفي المحرك وافتح الكبوت من الطرف بحذر (البخار).","استنى 30 دقيقة على الأقل. متفتحش غطا الردياتير وهو سخن أبداً.","بعد ما يبرد، شوف مياه الردياتير، وضيف مياه أو مياه ردياتير لو واطية.","لو كل شوية بيسخن أو المياه بتنزل، ونش للورشة بدل ما تكمّل."]],
["⛽","البنزين خلص",["شغّل الفلاشر واركن على الجنب.","اطلب ونش أو حد يجيبلك بنزين في جركن مخصوص. متنقلش بنزين في عبوات غير مناسبة.","بعد التموين لف الكونتاكت كذا مرة قبل التشغيل عشان الطلمبة تملأ الخط."]],
["🛑","الفرامل ضعيفة أو مش شغالة",["اضغط الدواسة بشكل متكرر (ضخ).","نزّل جير بالتدريج (فتيس) لتخفيف السرعة.","اسحب فرامل اليد بالتدريج مش مرة واحدة (بحذر).","دوّر على مكان آمن وبعيد، وشغّل الفلاشر وزمّر.","متكمّلش بعدها وكلّم ونش."]],
["🚨","حادثة",["وقّف وشغّل الفلاشر. اتأكد إنك وكل اللي معاك بخير.","لو فيه إصابات اتصل بالإسعاف 123 فوراً. اتصل بالنجدة 122 لو لازم محضر.","متحركش المصاب إلا لو فيه خطر (نار).","صوّر العربيات والمكان واكتب رقم اللوحة وبيانات التأمين.","كلّم شركة التأمين."]],
["🔥","نار في العربية",["اركن واطفي المحرك واخرج بكل الركاب وابعد 30 متر على الأقل.","اتصل بالمطافي 180. متفتحش الكبوت.","متحاولش تطفيها إلا لو صغيرة جداً ومعاك طفاية."]]
];
mk("guides",`<div class="card"><h2>🆘 إرشادات الطوارئ</h2><div id="gdL"></div><a class="sosb" href="#" id="gdSos"><b>📞 أرقام الطوارئ</b><span>افتح</span></a>${GEN}</div>`);
$("gdL").innerHTML=GD.map(g=>`<details class="note" style="margin:8px 0;padding:10px"><summary><b>${g[0]} ${g[1]}</b></summary><ol>${g[2].map(s=>"<li>"+s+"</li>").join("")}</ol></details>`).join("");
$("gdSos").onclick=e=>{e.preventDefault();show("sos")};

// ===== 8) قايمة فحص عربية مستعملة (مع حكم نهائي) =====
// كل بند: [النص, حرج(1/0), اعمل إيه لو مش متأكد]
const UC=[
["الورق",[["رخصة العربية سارية ومطابقة لرقم الشاسيه والموتور",1,"طابق الرقم المطبوع على الشاسيه مع الرخصة بنفسك، ولو فيه فرق متشتريش."],["الاسم على الرخصة هو اسم البائع",1,"لو البائع مش صاحب الرخصة اطلب توكيل رسمي، أو متشتريش."],["استعلام عن مخالفات وغرامات متراكمة",1,"اسأل في المرور عن المخالفات قبل الدفع، وأي غرامة عليه تتخصم من السعر."],["إيصال/عقد بيع مكتوب",0,"اكتب عقد بيع فيه البيانات والسعر وتوقيع الطرفين."],["عدد الملاك السابقين",0,"كل ما الملاك أكتر زادت المخاطرة. اسأل ليه اتباعت."]]],
["الشكل الخارجي (علامات حادثة)",[["مفيش طلاء متفاوت أو فروق ألوان بين الأبواب",1,"الاختلاف بيدل على حادثة أو إصلاح. خلي ميكانيكي يفحصها."],["الفجوات بين الأبواب والكبوت متساوية",1,"فجوات مش متساوية معناها شاسيه اتضرب. اعتبرها علامة خطر."],["مفيش صدا أو مكان مرشوش تحت العربية",1,"اطلب كشف على الشاسيه من تحت."],["الزجاج والكشافات سليمة",0,"تغيير الزجاج والكشافات بيتكلف، اخصمه من السعر."]]],
["المحرك",[["التشغيل على البارد من غير مشاكل",1,"اطلب تشغّله وهو بارد، مش مسخّن مسبقاً."],["مفيش دخان من العادم (أسود/أزرق/أبيض)",1,"الدخان الأزرق أو الأبيض الكتير غالباً عطل مكلف في المحرك."],["مفيش تسريب زيت أو مياه تحت الكبوت أو تحت العربية",1,"افحص الأرضية تحت العربية بعد ما تقف."],["لون وحالة زيت المحرك سليمة",0,"زيت أسود جداً أو فيه لبن معناه إهمال أو عطل."],["مفيش صوت غريب أو اهتزاز",0,"اسمع المحرك بعد ما يسخن وعلى السرعات المختلفة."]]],
["التجربة على الطريق",[["الفرامل بتشد مظبوط ومن غير اهتزاز",1,"جرب فرملة قوية على طريق آمن. اهتزاز أو سحب لجنب معناه فرامل محتاجة صيانة."],["العربية مبتسحبش لجنب",0,"قد يكون ظبط عجل أو أثر حادثة."],["ناقل الحركة ناعم من غير خبطات",1,"خبطات الفتيس أو تأخر التعشيق من أغلى الأعطال."],["التعليق من غير خبط أو صوت",0,"جرب على مطبات."],["العداد منطقي مع حالة العربية (دواسات، كرسي، طارة)",1,"عداد قليل مع تآكل كبير في الدواسات والطارة علامة تلاعب."]]],
["الكهربا والداخل",[["التكييف بيبرد",0,"إصلاح التكييف مكلف، اخصمه."],["الزجاج والأقفال والمراية شغالين",0,"-"],["لمبات التابلوه كلها بتنطفي بعد التشغيل",1,"لمبة فاضلة منورة بعد التشغيل (محرك، ABS، إيرباج) عطل لازم يتفحص."],["مفيش رائحة رطوبة أو علامات غرق",1,"افتح السجاد وشوف تحته، رائحة العفن معناها مياه."]]],
["الكاوتش",[["تآكل متساوي في الكاوتشات",0,"تآكل غير متساوي = مشكلة في الظبط أو التعليق."],["فيه استبن وعفريت",0,"-"]]],
["قبل الشراء",[["فحص كمبيوتر عند ميكانيكي تثق فيه",0,"اعمل فحص كمبيوتر قبل الدفع."],["سجل صيانة أو فواتير",0,"من غير سجل، افترض إنها مهملة."],["فحص شامل مستقل (مش عند البائع)",0,"خد ميكانيكي من عندك، مش اللي البائع يقترحه."]]]
];
mk("used",`<div class="card"><h2>✅ قايمة فحص عربية مستعملة</h2>
<div class="alert info">لكل بند اختار: ✅ سليم (اتأكدت بنفسي أو بفحص)، أو ⚠ فيه مشكلة، أو سيبه "لسه" لو لسه ماتفحصش. البنود اللي عليها 🔴 حرجة. التطبيق مبيفحصش العربية ومبيقولش "اشتري": ده تنظيم لفحصك بس.</div>
<div id="ucL"></div></div>
<div class="card" id="ucV"></div>
<div class="card"><h3>ملاحظاتك (خاصة بيك)</h3>
<textarea id="ucN" rows="2" placeholder="ملاحظات على العربية والسعر"></textarea><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="ucNi" style="width:auto"> ضمّن الملاحظات في المشاركة والتحميل</label>
<input id="ucS" placeholder="رقم/اسم البائع"><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="ucSi" style="width:auto"> ضمّن بيانات البائع في المشاركة والتحميل</label>
<small>الملاحظات وبيانات البائع مبتتشاركش ولا بتتنزل إلا لو علّمت عليهم هنا.</small>
<button class="sec" id="ucR">ابدأ فحص عربية جديدة</button></div>`);
// حالة البند: 1 سليم، 2 مشكلة، غير كده لسه ماتفحصش
function ucCalc(){S.usedChk=S.usedChk||{};const o={ok:0,t:0,prob:[],unk:[]};
 UC.forEach((g,gi)=>g[1].forEach((x,xi)=>{o.t++;const st=S.usedChk[gi+"_"+xi],it={g:g[0],t:x[0],tip:x[2],crit:!!x[1]};
  if(st===1)o.ok++;else if(st===2)o.prob.push(it);else o.unk.push(it)}));
 const pc=o.prob.filter(x=>x.crit),uc=o.unk.filter(x=>x.crit);let v,why,cls;
 if(pc.length){v="🔴 وقف. متدفعش";why="فيه "+pc.length+" بند حرج فيه مشكلة. اتأكد منه ومن سببه قبل أي دفع، ولو اتأكدت المشكلة اعتبرها سبب كفاية تمشي أو تتفاصل جداً."}
 else if(uc.length){v="🟠 وقف واتأكد قبل الدفع";why="لسه فيه "+uc.length+" بند حرج ماتفحصش. متدفعش قبل ما تتأكد منهم، مهما كان باقي القايمة كويس."}
 else if(o.prob.length||o.unk.length){v="🟡 البنود الحرجة اتفحصت، كمّل الباقي";why="فاضل "+(o.prob.length+o.unk.length)+" بند مش حرج ("+o.prob.length+" فيها مشكلة). المشاكل الصغيرة تتحسب في السعر، وبرضو لسه محتاج فحص مستقل وتأكد من الورق."}
 else{v="✔ القايمة كملت";why="كل البنود اتعلّم عليها سليمة. دلوقتي اعمل فحص مستقل عند ميكانيكي من عندك وتأكد من الورق رسمياً قبل ما تدفع. التطبيق مبيقدرش يفحص العربية ولا يقول اشتري."}
 return Object.assign(o,{v,why,cls:pc.length?"warn":uc.length?"warn":"info",pc,uc})}
const ucSym=v=>v.replace(/[\u{1F534}\u{1F7E0}\u{1F7E1}\u{1F7E2}\u2714]\s?/u,"");
function ucText(r,incNote,incSeller){const L=["فحص عربية مستعملة (تفويلتك)","النتيجة: "+ucSym(r.v),r.why,"سليم: "+r.ok+" من "+r.t+" | فيها مشكلة: "+r.prob.length+" | لسه ماتفحصش: "+r.unk.length];
 const sec=(h,a)=>{if(a.length){L.push("","\u202B"+h);a.forEach(x=>L.push("- "+(x.crit?"[حرج] ":"")+x.t))}};
 sec("فيها مشكلة:",r.prob);sec("لسه ماتفحصش:",r.unk);
 if(incNote&&S.usedNote)L.push("","ملاحظات: "+S.usedNote);if(incSeller&&S.usedSeller)L.push("","البائع: "+S.usedSeller);
 L.push("","إرشاد عام فقط. التطبيق مبيفحصش العربية، وده مش بديل لفحص مستقل ولا للتحقق الرسمي من الورق.");return L.join("\n")}
function ucRender(){const r=ucCalc(),inc=()=>[$("ucNi").checked,$("ucSi").checked],txt=()=>ucText(ucCalc(),...inc());
 const btn=(k,s,l,c)=>`<button class="uct${S.usedChk[k]===s?" on":""}" data-k="${k}" data-s="${s}" style="flex:1;padding:6px 4px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:${S.usedChk[k]===s?c:"rgba(255,255,255,.08)"};color:#fff">${l}</button>`;
 $("ucL").innerHTML=UC.map((g,gi)=>`<h3>${g[0]}</h3>`+g[1].map((x,xi)=>{const k=gi+"_"+xi;return `<div style="margin:8px 0"><div>${x[1]?"🔴 ":""}${x[0]}</div><div style="display:flex;gap:6px;margin-top:4px">${btn(k,1,"✅ سليم","rgba(60,170,90,.7)")}${btn(k,2,"⚠ مشكلة","rgba(220,60,60,.75)")}${btn(k,0,"لسه","rgba(150,150,150,.5)")}</div></div>`}).join("")).join("");
 const risky=r.prob.concat(r.unk).sort((a,b)=>(b.crit-a.crit)||(r.prob.includes(b)-r.prob.includes(a)));
 $("ucV").innerHTML=`<h2>النتيجة</h2><div class="alert ${r.cls}"><b>${r.v}</b><br>${r.why}</div><div class="stat"><span>سليم</span><b>${r.ok} من ${r.t}</b></div><div class="stat"><span>فيها مشكلة / لسه ماتفحصش</span><b>${r.prob.length} / ${r.unk.length}</b></div>`
 +(risky.length?`<h3>البنود الخطرة والناقصة</h3>`+risky.map(x=>{const p=r.prob.includes(x);return `<div class="note" style="margin:6px 0;padding:8px;border-radius:10px;background:${x.crit?"rgba(220,60,60,.25)":"rgba(240,150,40,.2)"};color:#fff">${x.crit?"🔴":"🟠"} <b>${x.t}</b> <small>(${p?"فيها مشكلة":"لسه ماتفحصش"})</small>${x.tip&&x.tip!=="-"?"<br><small>اعمل إيه: "+x.tip+"</small>":""}</div>`}).join(""):"")
 +`<button class="sec" id="ucAsk">اسأل الاسطى عن البنود دي</button><button class="sec" id="ucShare">شارك / انسخ النتيجة</button><button class="sec" id="ucTxt">نزّل النتيجة كملف نصي</button><small id="ucMsg"></small>`;
 document.querySelectorAll(".uct").forEach(b=>b.onclick=()=>{const s=+b.dataset.s;if(s)S.usedChk[b.dataset.k]=s;else delete S.usedChk[b.dataset.k];save();const y=scrollY,a=[$("ucNi").checked,$("ucSi").checked];ucRender();$("ucNi").checked=a[0];$("ucSi").checked=a[1];scrollTo(0,y)});
 $("ucAsk").onclick=()=>{const q=risky.slice(0,3).map(x=>x.t).join("، ")||"فحص عربية مستعملة";show("ai");const i=$("q");if(i){i.value="هشتري عربية مستعملة ومش متأكد من: "+q+". أعمل إيه؟";$("ask").click()}};
 $("ucShare").onclick=async()=>{const t=txt();try{if(navigator.share){await navigator.share({title:"فحص عربية مستعملة",text:t});return}}catch(e){if(e&&e.name==="AbortError")return}
  try{await navigator.clipboard.writeText(t);$("ucMsg").textContent="اتنسخت. الصقها في أي محادثة."}catch(e){$("ucMsg").textContent="مقدرتش أنسخ. نزّلها كملف نصي."}};
 $("ucTxt").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt()],{type:"text/plain;charset=utf-8"}));a.download="used-car-check.txt";document.body.appendChild(a);a.click();a.remove()};
 $("ucN").value=S.usedNote||"";$("ucS").value=S.usedSeller||""}
window._uc={ucRender,ucCalc,ucText};
$("ucN").oninput=()=>{S.usedNote=$("ucN").value;save()};$("ucS").oninput=()=>{S.usedSeller=$("ucS").value;save()};
$("ucR").onclick=()=>{if(confirm("تمسح التحديدات وتبدأ من الأول؟")){S.usedChk={};S.usedNote="";S.usedSeller="";$("ucNi").checked=$("ucSi").checked=false;save();ucRender();scrollTo(0,0)}};

// ===== 2) تكلفة شهرية: متوسط وتكلفة الكيلومتر =====
const eR=window.expRender;
window.expRender=function(){eR();try{const all=allExp(),ms={};all.forEach(x=>{const k=(x.d||"").slice(0,7);ms[k]=(ms[k]||0)+ +x.amt});const ks=Object.keys(ms).filter(Boolean).sort().slice(-6);
 if(ks.length){const avg=Math.round(ks.reduce((a,k)=>a+ms[k],0)/ks.length);const b=document.createElement("div");b.className="stat";b.innerHTML=`<span>المتوسط الشهري (آخر ${ks.length} شهور فيها تسجيل)</span><b>${avg.toLocaleString("en-US")}${" "+CURN()}</b>`;$("expTotals").appendChild(b)}}catch(e){}};

// ===== الرئيسية: أزرار المميزات =====
const gr=document.querySelector("#t-home .grid");
[["mlog","📒","سجل الصيانة"],["lights","🚦","لمبات التابلوه"],["ai","🔧","تشخيص عطل"],["near","📍","أقرب ورشة وبنزينة"],["guides","🆘","إرشادات طوارئ"],["used","✅","فحص عربية مستعملة"]].forEach(([id,ic,t])=>{const b=document.createElement("button");b.className="go mk";b.innerHTML=ic+"<br>"+t;b.onclick=()=>{show(id)};gr.appendChild(b)});
const ps=show;show=function(id,b){ps(id,b);if(id==="mlog")mlRender();if(id==="lights")ltRender();if(id==="used")ucRender();if(id==="ai"){document.querySelectorAll("nav button").forEach(e=>e.classList.toggle("on",e.dataset.t==="ai"))}};
})();
// ترتيب أول دخول: شاشة الترحيب (ابدأ) الأول، وبعدها إنشاء الحساب. مفيش إغلاق تلقائي لو الحساب لسه هيظهر.
try{if(!S.acctDone)clearTimeout(window._spT)}catch(e){}
setTimeout(()=>{if(document.getElementById("acct")&&document.getElementById("splash"))clearTimeout(window._spT)},0);
