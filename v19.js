// v19: مخطط المشاوير. وجهة (لينك أو عنوان أو إحداثيات) + بداية (بيتك المحفوظ) -> مسافة ووقت وتكلفة وقود، وزر خرائط جوجل.
// مجاني: Nominatim (OpenStreetMap) للعناوين، و OSRM العام للمسار. من غير مفاتيح.
(function(){
const $=id=>document.getElementById(id);
const fuel=$("t-fuel");if(!fuel)return;
const HK="taf_home",EK="taf_evp";
const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||"null")||d}catch(e){return d}};
const card=document.createElement("div");card.className="card";card.id="plan";
card.innerHTML=`<h2>🗺️ خطّط مشوارك</h2>
<label>رايح فين؟ (اكتب عنوان أو الصق لينك خرائط جوجل أو إحداثيات)</label>
<input id="plDest" placeholder="مثال: سيتي ستارز، أو لينك من خرائط جوجل" autocomplete="off">
<div class="plchips" id="plDChips"></div>
<label>تبدأ منين؟</label>
<div class="plchips" id="plSChips"></div>
<div id="plAdd" class="pladd" style="display:none"><b>مكان جديد</b>
<input id="plAName" placeholder="اسم المكان (بيتي، الشغل، الملاهي...)" autocomplete="off">
<input id="plALoc" placeholder="الصق لينك أو عنوان أو إحداثيات" autocomplete="off">
<div class="row"><button class="sec" id="plAGps">📍 موقعي الحالي</button><button id="plASave">حفظ المكان</button></div><div id="plAMsg"></div></div>
<details class="pldet"><summary>بداية مختلفة لمرة واحدة</summary><input id="plStart" placeholder="عنوان أو لينك لمرة واحدة بس (سيبها فاضية لو هتبدأ من المكان المحدد)" autocomplete="off"></details>
<label><input id="plRT" type="checkbox" style="width:auto;margin:0 6px"> رايح جاي</label>
<div class="row"><div><label>هتمشي الساعة كام؟</label><input id="plWhen" type="time"></div></div>
<small>سيبها فاضية لو هتمشي دلوقتي. لو الوقت اللي كتبته عدّى، بنحسبه بكرة. الزحمة بتتحسب على حسب وقت اليوم ويوم الأسبوع.</small>
<div class="row"><div><label id="plPL">سعر اللتر</label><select id="plSel" style="display:none"></select><input id="plPrice" type="number" step="0.01" inputmode="decimal" placeholder="السعر"></div></div>
<button id="plGo">احسب المشوار</button>
<div id="plRes"></div>
<small>العناوين بتتبعت لخدمة خرائط OpenStreetMap المجانية عشان تتحوّل لمكان، والمسار بيتحسب من سيرفر OSRM العام. مكان بيتك بيتحفظ على موبايلك بس. الوقت من غير زحمة، والتكلفة تقدير.</small>`;
fuel.insertBefore(card,fuel.firstChild);
const PK="taf_places",SK="taf_start";
let places=J(PK,[]);
if(!places.length){const h=J(HK,null);if(h){places=[{name:"بيتي",lat:h.lat,lon:h.lon,label:h.label}];localStorage.setItem(PK,JSON.stringify(places))}}
let startName=localStorage.getItem(SK)||(places[0]&&places[0].name)||"";
const savePl=()=>localStorage.setItem(PK,JSON.stringify(places));
const startPl=()=>places.find(p=>p.name===startName)||places[0]||null;
function chips(){
 $("plSChips").innerHTML=places.map(p=>`<span class="plchip${p===startPl()?" on":""}"><button data-ps="${esc(p.name)}">${esc(p.name)}</button><i data-pd="${esc(p.name)}" title="مسح">×</i></span>`).join("")+`<button class="sec plnew" id="plNew">+ مكان جديد</button>`;
 $("plDChips").innerHTML=places.length?`<small>رايح لمكان محفوظ؟</small><div>${places.map(p=>`<button class="sec plto" data-pt="${esc(p.name)}">${esc(p.name)}</button>`).join("")}</div>`:"";
 $("plSChips").querySelectorAll("[data-ps]").forEach(b=>b.onclick=()=>{startName=b.dataset.ps;localStorage.setItem(SK,startName);chips()});
 $("plSChips").querySelectorAll("[data-pd]").forEach(b=>b.onclick=()=>{if(!confirm("تمسح "+b.dataset.pd+"؟"))return;places=places.filter(p=>p.name!==b.dataset.pd);savePl();if(startName===b.dataset.pd)startName=places[0]?places[0].name:"";localStorage.setItem(SK,startName);chips()});
 $("plDChips").querySelectorAll("[data-pt]").forEach(b=>b.onclick=()=>{const p=places.find(x=>x.name===b.dataset.pt);$("plDest").value=p.lat+", "+p.lon;$("plDest").dataset.name=p.name});
 $("plNew").onclick=()=>{$("plAdd").style.display="block";$("plAName").focus()}}
function startInfo(){chips();if(!places.length){$("plAdd").style.display="block";$("plAName").value="بيتي"}}
async function addPlace(){const nm=$("plAName").value.trim(),raw=$("plALoc").value.trim(),m=$("plAMsg");if(!nm)return m.innerHTML='<div class="alert warn">اكتب اسم للمكان.</div>';
 if(places.some(p=>p.name===nm))return m.innerHTML='<div class="alert warn">فيه مكان بنفس الاسم. اختار اسم تاني.</div>';
 if(!raw)return m.innerHTML='<div class="alert warn">الصق لينك أو عنوان أو إحداثيات، أو دوس موقعي الحالي.</div>';
 m.innerHTML="<small>بدوّر...</small>";const r=await resolve(raw,"المكان");if(r.err)return m.innerHTML=`<div class="alert warn">${r.err}</div>`;
 const p=r.pts[0];places.push({name:nm,lat:p.lat,lon:p.lon,label:p.label});savePl();if(places.length===1){startName=nm;localStorage.setItem(SK,nm)}
 m.innerHTML=`<div class="alert ok">اتحفظ "${esc(nm)}": ${esc(p.label.split(",").slice(0,3).join("،"))}</div>`;$("plAName").value="";$("plALoc").value="";chips()}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// ===== تحويل المدخل لإحداثيات =====
const LL=/^\s*(-?\d{1,3}(?:\.\d+)?)\s*[,،\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/;
function fromUrl(u){let m;
 m=u.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);if(m)return{lat:+m[1],lon:+m[2]};
 m=u.match(/[?&](?:q|ll|query|destination|daddr|center)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/i);if(m)return{lat:+m[1],lon:+m[2]};
 m=u.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);if(m)return{lat:+m[1],lon:+m[2]};
 m=u.match(/\/place\/([^\/@?]+)/);if(m)return{text:decodeURIComponent(m[1].replace(/\+/g," "))};
 m=u.match(/[?&](?:q|query|destination|daddr)=([^&]+)/i);if(m)return{text:decodeURIComponent(m[1].replace(/\+/g," "))};
 return null}
async function geocode(text,near){const cc=(typeof S!=="undefined"&&S.country||"EG").toLowerCase();
 const base="https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=ar&q="+encodeURIComponent(text);
 const vb=near?`&viewbox=${near.lon-1.2},${near.lat+1.2},${near.lon+1.2},${near.lat-1.2}`:"";let r=await (await fetch(base+vb+"&countrycodes="+cc)).json();
 let fb=false;if(!r.length){r=await (await fetch(base)).json();fb=true}
 return r.map(x=>({lat:+x.lat,lon:+x.lon,label:x.display_name,fb}))}
// يرجّع {pts:[{lat,lon,label}]} أو {err}
async function resolve(raw,what,near){raw=raw.trim();if(!raw)return{err:"اكتب "+what};
 if(/^https?:\/\//i.test(raw)){
  if(/(maps\.app\.goo\.gl|goo\.gl\/maps|g\.co\/kgs|share\.google)/i.test(raw))return{err:"ده لينك مختصر ومش بقدر أفتحه من المتصفح. افتح اللينك في جوجل ماب وانسخ اسم المكان أو الإحداثيات، أو انسخ اللينك الطويل من شريط العنوان."};
  const p=fromUrl(raw);if(!p)return{err:"مقدرتش أقرا مكان من اللينك ده. اكتب اسم المكان أو الإحداثيات."};
  if(p.lat!=null)return{pts:[{lat:p.lat,lon:p.lon,label:p.lat.toFixed(5)+", "+p.lon.toFixed(5)+" (من اللينك)"}]};
  raw=p.text}
 const m=raw.match(LL);if(m&&Math.abs(+m[1])<=90&&Math.abs(+m[2])<=180)return{pts:[{lat:+m[1],lon:+m[2],label:(+m[1]).toFixed(5)+", "+(+m[2]).toFixed(5)}]};
 try{const g=await geocode(raw,near);if(!g.length)return{err:"ملقيتش مكان بالاسم ده. جرّب تكتبه بشكل تاني أو أضف المدينة."};return{pts:g}}catch(e){return{err:"خدمة العناوين مش شغالة دلوقتي أو مفيش نت. جرّب تلصق الإحداثيات."}}}
// ===== السعر =====
function priceSetup(){const ft=(typeof S!=="undefined"&&S.fuelType)||"p",eg=(typeof S!=="undefined"?(S.country||"EG"):"EG")==="EG",sel=$("plSel"),inp=$("plPrice");
 const unitP=ft==="e"?"سعر الكيلوواط/ساعة":"سعر اللتر";$("plPL").textContent=unitP+(ft==="e"?"":" ("+CURN()+")");
 sel.style.display="none";inp.style.display="block";
 if(ft==="e"){inp.value=localStorage.getItem(EK)||"";inp.placeholder="اكتب من فاتورتك أو محطة الشحن"}
 else if(eg){const it=ft==="d"?[PRICES.items[3]]:[PRICES.items[0],PRICES.items[1],PRICES.items[2]];
  sel.innerHTML=it.map(i=>`<option value="${i[1]}">${i[0]} · ${i[1]}</option>`).join("");sel.value=ft==="d"?String(PRICES.items[3][1]):String(PRICES.items[1][1]);sel.style.display="block";inp.style.display="none";sel.onchange=()=>{inp.value=sel.value};inp.value=sel.value}
 else{inp.value=ft==="d"?(S.fpD||""):(S.fpP||"");inp.placeholder="اكتب سعر اللتر عندك"}}
// ===== الحساب =====
const fmtT=s=>{const m=Math.round(s/60),h=Math.floor(m/60);return h?`${h} ساعة${m%60?" و"+(m%60)+" دقيقة":""}`:m+" دقيقة"};
let CHOSEN={d:null,s:null};
function pickList(pts,which){return `<div class="plpick">مش ده؟ اختار:${pts.slice(0,5).map((p,i)=>`<button class="sec" data-pk="${which}${i}">${esc(p.label.split(",").slice(0,3).join("،"))}</button>`).join("")}</div>`}
async function go(over){const res=$("plRes");res.innerHTML="<small>بحسب...</small>";
 let D=over&&over.d||null,St=over&&over.s||null;
 if(!St){const raw=$("plStart").value.trim();
  if(raw){const r=await resolve(raw,"البداية");if(r.err){res.innerHTML=`<div class="alert warn">${r.err}</div>`;return}St=r.pts[0];CHOSEN.s=r.pts}
  else if(startPl())St=startPl();
  else{res.innerHTML='<div class="alert warn">ضيف مكان البداية الأول (بيتك مثلاً) من "+ مكان جديد". هيتحفظ وتستعمله كل مرة.</div>';$("plAdd").style.display="block";return}}
 if(!D){const r=await resolve($("plDest").value,"الوجهة",St);if(r.err){res.innerHTML=`<div class="alert warn">${r.err}</div>`;return}D=r.pts[0];CHOSEN.d=r.pts;const nm=$("plDest").dataset.name;if(nm&&LL.test($("plDest").value))D={...D,label:nm}}
 let rt;try{const r=await fetch(`https://router.project-osrm.org/route/v1/driving/${St.lon},${St.lat};${D.lon},${D.lat}?overview=full&geometries=geojson`);rt=await r.json()}catch(e){res.innerHTML='<div class="alert warn">خدمة المسارات مش بترد دلوقتي. جرّب كمان شوية.</div>';return}
 if(!rt.routes||!rt.routes[0]){res.innerHTML='<div class="alert warn">ملقيتش طريق بالعربية بين المكانين دول (ممكن تكون عبر بحر أو بعيد عن الطرق). جرّب مكان تاني.</div>';return}
 const km=rt.routes[0].distance/1000,sec=rt.routes[0].duration,rtm=$("plRT").checked?2:1;
 const TR=window.TAFTRAFFIC?window.TAFTRAFFIC.analyze({geom:rt.routes[0].geometry,a:St,b:D,sec,rtm}):null;
 const baseMin=Math.round(sec*rtm/60);
 const timeTxt=(TR&&TR.low>=4)?`من ${baseMin+TR.low} لـ ${baseMin+TR.high} دقيقة`:`${fmtT(sec*rtm)}`;
 const timeNote=(TR&&TR.low>=4)?`<small>من غير زحمة: ${fmtT(sec*rtm)}.</small>`:"";
 const trHtml=window.TAFTRAFFIC?window.TAFTRAFFIC.html(TR):"";
 const a=avg(),c=car(),l100=a?a.l100:nl(c),L=km*rtm*l100/100,price=+$("plPrice").value,ev=((S.fuelType||"p")==="e");
 if(ev&&price)localStorage.setItem(EK,String(price));
 const cost=price?L*price:null;
 const url=`https://www.google.com/maps/dir/?api=1&origin=${St.lat},${St.lon}&destination=${D.lat},${D.lon}&travelmode=driving`;
 res.innerHTML=`<div class="alert ok"><div class="plbig"><b>${Math.round(km*rtm)} كم</b> · <b>${timeTxt}</b></div>${timeNote}${cost!=null?`<div class="plbig2">تكلفة ${ev?"الكهرباء":"الوقود"}: <b>${fmt(Math.round(cost))} ${CURN()}</b></div>`:`<div class="alert warn">اكتب ${ev?"سعر الكيلوواط":"سعر اللتر"} فوق عشان أحسب التكلفة.</div>`}
 <small>${L.toFixed(1)} ${ev?"كيلوواط/ساعة":"لتر"} على استهلاك ${l100.toFixed(1)} ${typeof unit==="function"?unit():"ل/100كم"} (${a?"الفعلي بتاع عربيتك":"التقديري للموديل، مش مؤكد"}).</small></div>
 ${trHtml}
 ${D.fb?`<div class="alert warn">مفيش نتيجة بالاسم ده جوه بلدك، دي نتيجة من بلد تانية. اتأكد من المكان تحت.</div>`:""}<small>من: ${esc(St.label.split(",").slice(0,3).join("،"))}<br>إلى: ${esc(D.label.split(",").slice(0,3).join("،"))}</small>${CHOSEN.d&&CHOSEN.d.length>1&&!over?pickList(CHOSEN.d,"d"):""}
 ${D.label&&!places.some(p=>Math.abs(p.lat-D.lat)<1e-5&&Math.abs(p.lon-D.lon)<1e-5)?`<button class="sec" id="plSaveD">⭐ احفظ الوجهة كمكان</button>`:""}
 <a class="plmap" target="_blank" rel="noopener" href="${url}">عايز تعرف الطريق بالتفصيل؟ افتح خرائط جوجل 🗺️</a>
 <small>المسافة والتكلفة تقدير. الوقت الأساسي من خدمة OSRM من غير زحمة، وتقدير الزحمة اللي فوق تقدير عام مش زحمة حية.</small>`;
 const sd=$("plSaveD");if(sd)sd.onclick=()=>{const nm=(prompt("اسم المكان؟")||"").trim();if(!nm)return;if(places.some(p=>p.name===nm))return alert("فيه مكان بنفس الاسم");places.push({name:nm,lat:D.lat,lon:D.lon,label:D.label});savePl();chips();sd.outerHTML='<small>اتحفظ ✓</small>'};
 res.querySelectorAll("[data-pk]").forEach(b=>b.onclick=()=>{const i=+b.dataset.pk.slice(1);go({d:CHOSEN.d[i]})})}
$("plGo").onclick=()=>go();$("plDest").addEventListener("input",()=>{delete $("plDest").dataset.name});
$("plDest").addEventListener("keydown",e=>{if(e.key==="Enter")go()});
$("plASave").onclick=addPlace;
$("plAGps").onclick=()=>{if(!navigator.geolocation)return alert("المتصفح مش بيدعم تحديد الموقع");navigator.geolocation.getCurrentPosition(p=>{$("plALoc").value=p.coords.latitude.toFixed(5)+", "+p.coords.longitude.toFixed(5)},()=>alert("مقدرتش أحدد موقعك. اسمح بالموقع أو اكتب العنوان."),{timeout:15000})};
const sh=show;show=function(id,b){sh(id,b);if(id==="fuel"){priceSetup();startInfo()}};window.show=show;
priceSetup();startInfo();
})();
