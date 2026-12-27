// v18: ترتيب جديد للشاشات (الرئيسية بمجموعات + تابات: الرئيسية، عربيتي، الوقود، أعطال، المزيد) + تنبيه تغيّر الأسعار داخل التطبيق
(function(){
const $=id=>document.getElementById(id);
const ctr=()=>CT();
// ===== التابات السفلية =====
const nav=document.querySelector("nav");
nav.innerHTML='<button data-t="home" class="on"><i>🏠</i>الرئيسية</button><button data-t="car"><i>🚗</i>عربيتي</button><button data-t="fuel"><i>⛽</i>الوقود</button><button data-t="faults"><i>🛠️</i>أعطال</button><button data-t="more"><i>☰</i>المزيد</button>';
const TABOF={car:["car","maint","mlog","sched"],fuel:["fuel","trip","exp"],faults:["faults","lights","obd","guides","ai","sos","near"],more:["more","settings","market","listing","listform","sell","rem","country","eg","priv","backup","src","used","dev"]};
function tabFor(id){for(const k in TABOF)if(TABOF[k].includes(id))return k;return"home"}
// ===== صفحة المزيد =====
function mkTab(id,html){const s=document.createElement("section");s.id="t-"+id;s.className="tab";s.innerHTML=html;document.body.insertBefore(s,nav);return s}
const MORE=[["sched","🔩","جدول الصيانة لعربيتك"],["mlog","📒","سجل الصيانة"],["rem","⏰","تذكيرات"],["country","🌍","الدولة واللغة والعملة"],["eg","🆘","معلومات بلدك"],["obd","🔢","أكواد العطل OBD"],["lights","🚦","لمبات التابلوه"],["guides","📘","إرشادات الطوارئ"],["used","✅","فحص عربية مستعملة"],["market","🏪","السوق (تجريبي)"],["sell","💰","بيع عربيتي"],["priv","🔒","الخصوصية (مسودة)"],["backup","💾","نسخة احتياطية"],["src","📎","المصادر"],["settings","⚙️","الإعدادات"]];
mkTab("more",'<div class="card"><h2>المزيد</h2><div class="mrows">'+MORE.map(m=>`<button class="mrow" data-go2="${m[0]}"><span class="gdot">${m[1]}</span><b>${m[2]}</b><em>‹</em></button>`).join("")+'</div></div>');
// ===== الرئيسية =====
const home=$("t-home");
const old=home.querySelector(".grid");const due=home.querySelector(".card");
const GROUPS=[["عربيتك",[["car","🚘","بيانات العربية"],["maint","🔧","الصيانة"],["car#licExp","📄","المستندات"],["sell","💰","تقييم سعر العربية"]]],
["الوقود والمصاريف",[["fuel","⛽","أسعار الوقود"],["fuel#plan","🗺️","خطّط مشوار"],["exp","💸","المصاريف"],["fuel#fuelStats","📊","الاستهلاك"]]],
["أعطال وطوارئ",[["faults","🩺","تشخيص الأعطال"],["sos","🚨","أرقام الطوارئ"],["near","🚛","ونش وإنقاذ"],["ai","🤖","اسأل المساعد"]]]];
const pill=document.createElement("div");pill.className="hpill";pill.id="hPill";
const gh=document.createElement("div");gh.id="hGroups";
gh.innerHTML=GROUPS.map(g=>`<h3 class="gt">${g[0]}</h3><div class="hg">${g[1].map(t=>`<button class="htile" data-go2="${t[0]}"><span class="gdot">${t[1]}</span><b>${t[2]}</b></button>`).join("")}</div>`).join("");
if(old)old.remove();
const bn=$("ctrBn");
home.insertBefore(pill,home.firstChild);
if(bn)home.insertBefore(bn,pill.nextSibling);
// زر "ابدأ بأهم حاجة"
const go1=document.createElement("button");go1.textContent="ابدأ بأهم حاجة";go1.className="hstart";go1.onclick=()=>show("maint");
due.appendChild(go1);due.classList.add("hdue");
due.after(gh);
function pillRender(){const c=ctr(),A=true;const em=(c[11]==="m"&&c[9].length)?("طوارئ "+c[9][0][1]):"طوارئ: مش موثّق";
 pill.innerHTML=`<span>${c[1]} · ${c[5]||c[4]} · ${em}</span><button class="sec" id="hChg">تغيير</button>`;$("hChg").onclick=()=>show("country")}
// ===== تنقّل =====
document.body.addEventListener("click",e=>{const b=e.target.closest("[data-go2]");if(!b)return;const [id,anchor]=b.dataset.go2.split("#");show(id);if(anchor)setTimeout(()=>{const t=$(anchor);if(t)t.scrollIntoView({block:"center"})},60)});
nav.querySelectorAll("button").forEach(b=>b.onclick=()=>show(b.dataset.t));
const prev=show;
show=function(id,b){if(id==="trip")id="fuel";prev(id,null);const t=tabFor(id);nav.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.t===t));if(id==="home")pillRender()};
window.show=show;
// ===== شاشة الوقود: الأسعار + الرحلة + تنبيه =====
const fuel=$("t-fuel"),trip=$("t-trip");
const cards=trip?trip.querySelectorAll(".card"):[];
const first=fuel.firstChild;
cards.forEach(c=>fuel.insertBefore(c,first));
const pa=document.createElement("div");pa.className="card";pa.id="paCard";
pa.innerHTML='<div class="parow"><div><b>نبهني لما السعر يتغير</b><br><small id="paSub"></small></div><button class="sec" id="paBtn">تشغيل</button></div><div id="paMsg"></div>';
fuel.insertBefore(pa,first);
const KEY="taf_price_alert";
const getPA=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"null")||{on:false}}catch(e){return{on:false}}};
const setPA=o=>localStorage.setItem(KEY,JSON.stringify(o));
const sig=()=>JSON.stringify((window.__egP||PRICES.items).map(i=>[i[0],i[1]]));
function paRender(){const c=ctr(),p=getPA(),eg=c[0]==="EG";
 $("paBtn").textContent=p.on?"شغّال ✓":"تشغيل";$("paBtn").classList.toggle("onb",!!p.on);
 $("paSub").textContent=eg?(p.on?"هنقولك جوه التطبيق أول ما تفتحه لو الأسعار اتحدّثت.":"اختياري. بيتنبّه جوه التطبيق وانت فاتحه، مش إشعار على الموبايل."):"مفيش أسعار مثبّتة لدولتك، فالتنبيه متاح لمصر بس.";
 $("paBtn").disabled=!eg}
$("paBtn").onclick=()=>{const p=getPA();if(p.on)setPA({on:false});else setPA({on:true,sig:sig(),at:new Date().toISOString().slice(0,10)});paRender();paCheck()};
function paCheck(){const c=ctr(),p=getPA(),m=$("paMsg");if(!m)return;m.innerHTML="";if(!p.on||c[0]!=="EG")return;
 if(p.sig&&p.sig!==sig()){m.innerHTML='<div class="alert warn"><b>أسعار الوقود اتحدّثت</b><br>الأسعار اللي قدامك اتغيّرت من آخر مرة شفتها. راجع الجدول فوق.<br><button class="sec" id="paOk">تمام، شفتها</button></div>';$("paOk").onclick=()=>{setPA({on:true,sig:sig(),at:new Date().toISOString().slice(0,10)});paCheck();homeAlert()}}}
function homeAlert(){const old=$("hPA");if(old)old.remove();const p=getPA();if(!p.on||ctr()[0]!=="EG"||!p.sig||p.sig===sig())return;const d=document.createElement("div");d.id="hPA";d.className="alert warn";d.innerHTML='⛽ أسعار الوقود اتحدّثت. <a href="#" id="hPAgo">شوفها</a>';pill.after(d);$("hPAgo").onclick=e=>{e.preventDefault();show("fuel")}}
const prev2=show;show=function(id,b){prev2(id,b);if(id==="fuel"){paRender();paCheck()}if(id==="home")homeAlert()};window.show=show;
// ===== صفحة العربية: اختصارات الصيانة =====
const carT=$("t-car");const sc=document.createElement("div");sc.className="hg sc3";
sc.innerHTML='<button class="htile" data-go2="maint"><span class="gdot">🔧</span><b>الصيانة</b></button><button class="htile" data-go2="sched"><span class="gdot">🔩</span><b>جدول الصيانة</b></button><button class="htile" data-go2="mlog"><span class="gdot">📒</span><b>سجل الصيانة</b></button>';
carT.insertBefore(sc,carT.firstChild);
pillRender();paRender();homeAlert();
})();
