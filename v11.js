// ===== v11 =====
// كل اللي بيجيب بيانات من النت (ويكيبيديا، OpenStreetMap) بيتعلّم بمصدره. الباقي تقديرات واضحة.
const FUELNAME={p:"بنزين",d:"سولار",e:"كهرباء"};
const isEV=()=>(S.fuelType||"p")==="e";
const unit=()=>isEV()?"كيلوواط/100كم":"ل/100كم";
const qty=()=>isEV()?"كيلوواط/ساعة":"لتر";

// ---------- splash ----------
(function(){const sp=$("splash");let done=0;
 function go(){if(done)return;done=1;
  sp.classList.add("out");setTimeout(()=>sp.remove(),600)}
 sp.addEventListener("click",e=>{if(e.target.closest(".sp-search")&&e.target.id!=="spGo")return;go()});
 $("spGo").onclick=go;window._spT=setTimeout(go,4200);

})();

// migrate v10 saved car
// (v13) اتشال الترحيل التلقائي: كان بيحط كورولا لأي حد جديد. عربيتك بتتسجل بس لما انت تكتبها.
// ---------- parts by fuel type ----------
const DEFP=DEF;
function adaptParts(){const f=S.fuelType||"p";
 const drop=f==="e"?["زيت المحرك","فلتر الزيت","فلتر الهوا","البوجيهات","فلتر البنزين","سير الكاتينة/التايمينج"]:f==="d"?["البوجيهات"]:[];
 S.parts=S.parts.filter(p=>!drop.includes(p.n));
 if(f!=="e")DEFP.forEach(p=>{if(!drop.includes(p[0])&&!S.parts.some(x=>x.n===p[0]))S.parts.push({n:p[0],km:p[1],mon:p[2],lastKm:null,lastDate:null})})}

// ---------- make list + colours ----------
const MAKES=["Toyota","Hyundai","Kia","Nissan","Chevrolet","Renault","Fiat","Skoda","Chery","MG","BMW","Mercedes-Benz","Audi","Volkswagen","Peugeot","Citroen","Honda","Mazda","Mitsubishi","Suzuki","Ford","Jeep","Land Rover","Range Rover","Porsche","Ferrari","Lamborghini","Maserati","Bentley","Rolls-Royce","Aston Martin","McLaren","Tesla","BYD","Geely","Haval","Jetour","Changan","Dongfeng","Great Wall","Opel","Seat","Volvo","Lexus","Infiniti","Subaru","Dodge","Cadillac","GMC","Lada","Daewoo","Proton","Bugatti","Lucid","Rivian","Zeekr","NIO","Xpeng","Ora","Chrysler","Mini","Alfa Romeo","Jaguar","Isuzu","تويوتا","هيونداي","كيا","نيسان","شيفروليه","رينو","فيات","سكودا","شيري","بي ام دبليو","مرسيدس","أودي","فولكس فاجن","بيجو","سيتروين","هوندا","مازدا","ميتسوبيشي","سوزوكي","فورد","جيب","بورش","فيراري","لامبورجيني","تسلا","بي واي دي","جيلي","هافال","جيتور","شانجان","أوبل","فولفو","لكزس","لادا","دايو"];
$("makes").innerHTML=MAKES.map(m=>`<option value="${m}">`).join("");
const COLORS=[["أبيض","#f2f2f2"],["أسود","#15171a"],["فضي","#b8bcc2"],["رمادي","#6b7075"],["أحمر","#c0392b"],["أزرق","#1f5fbf"],["أخضر","#2e7d4f"],["دهبي","#c9a24a"]];
$("swatches").innerHTML=COLORS.map(c=>`<button class="sw" data-n="${c[0]}" data-c="${c[1]}" style="background:${c[1]}" aria-label="${c[0]}"></button>`).join("");
function colorHex(){const t=norm(S.color);if(!t)return"#c0392b";const m=COLORS.find(c=>t.includes(c[0])||(c[0]==="دهبي"&&/ذهبي|دهب|جولد|بيج/.test(t)));if(m)return m[1];
 const en={white:0,black:1,silver:2,grey:3,gray:3,red:4,blue:5,green:6,gold:7,beige:7};for(const k in en)if(t.includes(k))return COLORS[en[k]][1];return"#c0392b"}
function swMark(){document.querySelectorAll(".sw").forEach(b=>b.classList.toggle("on",colorHex()===b.dataset.c&&!!S.color))}
document.querySelectorAll(".sw").forEach(b=>b.onclick=()=>{$("color").value=b.dataset.n;S.color=b.dataset.n;save();swMark();carViewRender()});
$("color").addEventListener("input",()=>{S.color=$("color").value;save();swMark();carViewRender(true)});

// ---------- segmented chips ----------
function seg(id,key,after){const box=$(id);const mark=()=>box.querySelectorAll("button").forEach(b=>b.classList.toggle("fon",S[key]===b.dataset.v));
 box.querySelectorAll("button").forEach(b=>b.onclick=()=>{S[key]=b.dataset.v;save();mark();after&&after()});mark()}
seg("fuelType","fuelType",()=>{adaptParts();save();render();fuelUI();carViewRender();bot("تمام، العربية "+FUELNAME[S.fuelType]+".")});
seg("cond","cond",()=>{save();render()});

// ---------- car scene (رسم متحرك، مش صورة العربية الفعلية) ----------
function carType(){const t=norm((S.make||"")+" "+(S.model||""));
 if(/ferrari|lambo|porsche|mclaren|maserati|bugatti|aston|فيراري|لامبورجيني|بورش|مازيراتي|911|gt|supra|mustang|corvette|amg/.test(t))return"sport";
 if(/hilux|d-?max|l200|ranger|pickup|navara|بيك ?اب|هايلكس|f-?150/.test(t))return"pickup";
 if(/tiggo|jeep|suv|x-?trail|rav|cr-?v|land|range|prado|patrol|q[3-8]|x[1-7]|gla|glc|gle|gls|model [xy]|sportage|tucson|creta|kicks|qashqai|haval|jetour|عربية دفع|تيجو|جيب|كروزر|براد/.test(t))return"suv";
 return"sedan"}
const BODY={sedan:{d:"M8,72 L8,60 Q8,54 17,52 L58,46 Q84,22 124,20 L186,20 Q216,22 240,46 L284,52 Q293,54 293,62 L293,72 Z",w:"M70,46 Q90,28 124,27 L150,27 L150,46 Z M158,27 L186,27 Q208,29 226,46 L158,46 Z"},
 suv:{d:"M8,72 L8,54 Q8,47 17,45 L52,41 Q66,14 100,12 L222,12 Q250,14 262,42 L284,47 Q294,49 294,58 L294,72 Z",w:"M64,42 Q76,20 102,19 L142,19 L142,42 Z M150,19 L220,19 Q240,21 252,42 L150,42 Z"},
 sport:{d:"M6,72 L6,62 Q6,56 15,54 L84,47 Q124,26 168,25 Q204,27 234,46 L288,54 Q297,56 297,64 L297,72 Z",w:"M96,46 Q128,31 166,31 Q192,33 214,46 Z"},
 pickup:{d:"M8,72 L8,56 Q8,50 16,49 L40,47 Q60,22 100,20 L168,20 Q186,22 192,46 L286,48 Q294,49 294,58 L294,72 Z",w:"M62,46 Q76,28 102,27 L136,27 L136,46 Z M144,27 L166,27 Q180,29 184,46 L144,46 Z"}};
function sceneHTML(opt){const t=opt.type,b=BODY[t],ev=opt.ev;const bld=[[0,40],[26,66],[52,34],[74,78],[100,50],[128,90],[158,44],[186,70],[214,36],[242,84],[270,52]].map(x=>`<rect x="${x[0]}" y="${130-x[1]}" width="${22+(x[1]%9)}" height="${x[1]}" />`).join("");
 const wheel=cx=>`<g transform="translate(${cx} 72)"><circle r="17" fill="#0c0d10"/><g class="spin"><circle r="10" fill="#aeb4bb"/><path d="M0-10V10M-10 0H10M-7-7L7 7M-7 7L7-7" stroke="#2a2d33" stroke-width="2"/><circle r="3" fill="#2a2d33"/></g></g>`;
 return`<div class="scene${ev?" ev":""}" dir="ltr" style="--car:${opt.color}">
  <div class="sky"></div><div class="sun"></div>
  <svg class="far" viewBox="0 0 600 130" preserveAspectRatio="none"><g fill="#0d2440" opacity=".9">${bld}<g transform="translate(300 0)">${bld}</g></g></svg>
  <div class="road"><i></i></div>
  <div class="carwrap"><svg class="carsvg" viewBox="0 0 300 100"><ellipse cx="150" cy="90" rx="135" ry="6" fill="rgba(0,0,0,.45)"/>
   <path d="${b.d}" fill="var(--car)"/><path d="${b.d}" fill="url(#gl)" opacity=".55"/><path d="${b.w}" fill="#aee3ff" opacity=".85"/>
   <rect x="278" y="55" width="14" height="7" rx="3" fill="#fff6c8"/><rect x="8" y="57" width="10" height="6" rx="3" fill="#ff4d4d"/>${wheel(66)}${wheel(236)}
   <defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient></defs></svg><div class="beam"></div>${ev?'<div class="glow"></div>':""}</div>
  <div class="lb t"></div><div class="lb b"></div>
  <div class="ttl"><b>${opt.title}</b><small>${opt.sub}</small></div></div>`}

// ---------- car view + lookup ----------
let wiki=null;
function carViewRender(keepWiki){const c=car();if(!S.make&&!S.model){$("carView").innerHTML="";return}
 const t=carType();let h=sceneHTML({type:t,ev:isEV(),color:colorHex(),title:c.n,sub:[S.year||"",FUELNAME[S.fuelType||"p"],S.cond||""].filter(Boolean).join(" · ")});
 h+='<small class="note">الرسم ده توضيحي (شكل عام حسب النوع) مش صورة الموديل الفعلي. اللون من اختيارك.</small>';
 const row=(l,v,tg)=>`<div class="stat"><span>${l}</span><b>${v} ${tg||""}</b></div>`;
 if(!c.custom){h+=row("المحرك",c.cc+" سي سي",vb(c,"cc"))+row(c.epa?"استهلاك رسمي (EPA)":c.v.l100?"استهلاك المصنع":"استهلاك",c.l100+" ل/100كم",vb(c,"l100"))+row("تغيير الزيت كل",c.oil+" كم",vb(c,"oil"))+''}
 else{h+=`<div class="alert info">${isEV()?"كهربائية":"ماركة/موديل مش في قاعدة بياناتي الموثقة"}: مفيش عندي أرقام مؤكدة لعربيتك. اكتب اللي تعرفه من الكتيب وأنا أستعمله، وأي رقم مش من مصدر بيتعلّم <span class="tag t-soon">تقريبي</span>.</div>
  <div class="row"><input id="ccIn" type="number" inputmode="numeric" placeholder="${isEV()?"بطارية kWh":"سي سي"}" value="${S.cc||""}"><input id="l100In" type="number" step="0.1" inputmode="decimal" placeholder="${isEV()?"ك.و.س/100":"ل/100كم"}" value="${S.l100||""}"></div>
  <button class="sec" id="saveSpec">حفظ الأرقام</button>`+row("الاستهلاك المستعمل في الحساب",c.l100+" "+unit(),S.l100?'<span class="tag t-soon">من إدخالك</span>':'<span class="tag t-soon">تقريبي عام لنوع الوقود</span>')}
 if(wiki&&wiki.ok){h+=`<div class="wk">${wiki.img?`<img src="${wiki.img}" alt="">`:""}<div><b>${wiki.title}</b><p>${wiki.text}</p><small>من ويكيبيديا (مش بيانات رسمية من المصنع) · <a href="${wiki.url}" target="_blank" rel="noopener">المصدر</a></small></div></div>`}
 else if(wiki&&!wiki.ok)h+=`<div class="alert info">${wiki.msg}</div>`;
 $("carView").innerHTML=h;
 const ss=$("saveSpec");if(ss)ss.onclick=()=>{S.cc=+$("ccIn").value||null;S.l100=+$("l100In").value||null;save();render();carViewRender();fuelUI()}}
async function lookup(){S.make=$("make").value.trim()||null;S.model=$("model").value.trim()||null;save();
 if(!S.make&&!S.model)return alert("اكتب الماركة أو الموديل");
 
 adaptParts();save();render();wiki=null;$("carView").innerHTML='<div class="alert info">بدوّر على بيانات العربية...</div>';
 const q=[S.make,S.model].filter(Boolean).join(" "),toks=norm(S.model||q).split(" ").filter(x=>x.length>1);
 const ask=async lang=>{const r=await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q+(lang==="en"?" car":" سيارة"))}&gsrlimit=3&prop=extracts%7Cpageimages&exintro=1&explaintext=1&exsentences=2&piprop=thumbnail&pithumbsize=500&format=json&origin=*`);const j=await r.json();
  const ps=Object.values((j.query||{}).pages||{}).sort((a,b)=>a.index-b.index);return ps.find(p=>toks.some(t=>norm(p.title).includes(t)))&&{p:ps.find(p=>toks.some(t=>norm(p.title).includes(t))),lang}}
 try{let r=await ask(/[\u0600-\u06FF]/.test(q)?"ar":"en");if(!r)r=await ask(/[\u0600-\u06FF]/.test(q)?"en":"ar");
  if(r){wiki={ok:1,title:r.p.title,text:r.p.extract||"",img:r.p.thumbnail&&r.p.thumbnail.source,url:`https://${r.lang}.wikipedia.org/?curid=${r.p.pageid}`}}else wiki={ok:0,msg:"ملقيتش صفحة واضحة للموديل ده على ويكيبيديا. اكتب أرقامك من الكتيب تحت لو عايز."}}
 catch(e){wiki={ok:0,msg:"مقدرتش أوصل لمصدر البيانات (النت أو الموقع مش شغال دلوقتي). الرسم والأرقام اللي عندي شغالين، وجرّب تاني بعدين."}}
 carViewRender()}
$("lookup").onclick=lookup;
const _sc=$("saveCar").onclick;$("saveCar").onclick=()=>{S.make=$("make").value.trim()||null;S.model=$("model").value.trim()||null;_sc();adaptParts();save();render();carViewRender();fuelUI()};
["make","model"].forEach(i=>$(i).addEventListener("change",()=>{S[i]=$(i).value.trim()||null;save();carViewRender();render()}));

// ---------- fuel: instant cost, monthly, trips ----------
const OPTS=()=>PRICES.items.map(i=>`<option value="${i[1]}">${i[0]} · ${i[1]}</option>`).join("")+'<option value="ev">كهرباء (اكتب السعر)</option>';
function fuelUI(){const sel=$("cFuel"),keep=sel.value,had=S._fz===(S.fuelType||"p");sel.innerHTML=OPTS();
 const def=isEV()?"ev":S.fuelType==="d"?String(PRICES.items[3][1]):String(PRICES.items[1][1]);
 sel.value=had&&[...sel.options].some(o=>o.value===keep)?keep:def;S._fz=S.fuelType||"p";
 $("fL").placeholder=isEV()?"كيلوواط/ساعة":"لترات";cCalc()}
function cCalc(){const ev=$("cFuel").value==="ev";$("cP").style.display=ev?"block":"none";$("cL").placeholder=ev?"كام كيلوواط/ساعة؟":"كام لتر؟";
 const L=+$("cL").value,price=ev?+$("cP").value:+$("cFuel").value;if(!L||!price){$("cRes").innerHTML=L&&ev?"<small>اكتب سعر الكيلوواط/ساعة (من فاتورتك أو محطة الشحن).</small>":"";return}
 const c=car(),a=avg(),l100=a?a.l100:nl(c),km=L/l100*100;
 $("cRes").innerHTML=`<div class="alert ok"><b>${fmt((L*price).toFixed(2))}${" "+CURN()}</b><br><small>${L} ${ev?"كيلوواط/ساعة":"لتر"} × ${price}${" "+CURN()}. يكفي حوالي <b>${Math.round(km)} كم</b> على استهلاك ${l100.toFixed(1)} ${ev?"كيلوواط/100كم":"ل/100كم"} (${a?"الفعلي بتاعك":"تقديري للموديل، مش مؤكد"}).${ev?"":" سعر البنزين من آخر تحديث للأسعار في صفحة الأسعار."}</small></div>`}
["cL","cP"].forEach(i=>$(i).addEventListener("input",cCalc));$("cFuel").addEventListener("change",cCalc);

function last30(){const lim=new Date(Date.now()-30*864e5).toISOString().slice(0,10);return S.fuel.filter(f=>f.d&&f.d>=lim)}
function monthly(){const byM={};S.fuel.forEach(f=>{if(!f.d||!f.l)return;const k=f.d.slice(0,7);byM[k]=byM[k]||{l:0,p:0};byM[k].l+=f.l;byM[k].p+=f.p||0});
 const ks=Object.keys(byM).sort().reverse().slice(0,6);if(!ks.length){$("monthly").innerHTML="";return}
 const avgL=ks.reduce((a,k)=>a+byM[k].l,0)/ks.length;
 $("monthly").innerHTML='<h2 style="margin-top:14px">الاستهلاك الشهري (من تفويلاتك)</h2>'+ks.map(k=>`<div class="stat"><span>${k}</span><b>${byM[k].l.toFixed(0)} ${isEV()?"ك.و.س":"لتر"}${byM[k].p?" · "+fmt(Math.round(byM[k].p))+" "+CURS():""}</b></div>`).join("")+`<div class="alert info">متوسط الشهر: <b>${avgL.toFixed(0)} ${isEV()?"كيلوواط/ساعة":"لتر"}</b> (من ${ks.length} شهر مسجلين). ده على اللي سجلته بس.</div>`}
S.trips=S.trips||[];
async function geocode(name){const eg=async()=>{const r=await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=eg&q="+encodeURIComponent(name));const j=await r.json();return j[0]&&{lat:+j[0].lat,lon:+j[0].lon,n:j[0].display_name.split(",").slice(0,3).join("،")}};
 const ph=async()=>{const r=await fetch("https://photon.komoot.io/api/?limit=1&bbox=24.6,21.9,36.9,31.7&lat=30.04&lon=31.24&q="+encodeURIComponent(name));const j=await r.json();const f=j.features&&j.features[0];return f&&{lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0],n:[f.properties.name,f.properties.city||f.properties.state].filter(Boolean).join("، ")}};
 let r=null;try{r=await eg()}catch(_){}if(!r)try{r=await ph()}catch(_){}return r}
async function routeKm(a,b){const r=await fetch(`https://router.project-osrm.org/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=false`);const j=await r.json();return j.routes&&j.routes[0]&&j.routes[0].distance/1000}
$("tAdd").onclick=async()=>{const f=$("tFrom").value.trim(),t=$("tTo").value.trim(),n=+$("tN").value,msg=$("tMsg");let km=+$("tKm").value;
 if(!n)return msg.innerHTML='<div class="alert warn">اكتب كام مشوار في الشهر.</div>';
 if(!km){if(!f||!t)return msg.innerHTML='<div class="alert warn">اكتب من فين لفين، أو اكتب المسافة بالكيلو.</div>';
  msg.innerHTML='<div class="alert info">بحسب المسافة من الخريطة...</div>';
  try{const a=await geocode(f),b=await geocode(t);if(!a||!b)throw new Error("نا لاقي "+(!a?f:t));km=await routeKm(a,b);if(!km)throw new Error("route");S._pl=a.n+" ← → "+b.n}
  catch(e){return msg.innerHTML=`<div class="alert warn">مقدرتش أحسب المسافة (${/لاقي/.test(e.message)?e.message.replace("نا لاقي","ملقيتش المكان"):"الخريطة أو النت مش شغالين"}). اكتب اسم المكان بالعربي أو اكتب المسافة بالكيلو بإيدك وجرّب تاني.</div>`}
  msg.innerHTML=`<div class="alert ok">المسافة التقديرية على الطريق: <b>${km.toFixed(1)} كم</b> في الاتجاه الواحد <small>(حساب من OpenStreetMap، ممكن يختلف عن الواقع)</small><br><small>المكانين اللي لقيتهم: ${S._pl}. لو غلط، اكتب الاسم بالعربي أو المسافة بإيدك.</small></div>`;km=+km.toFixed(1)}
 else msg.innerHTML="";
 S.trips.push({f,t,n,km,rt:$("tRT").checked,est:!+$("tKm").value});save();["tFrom","tTo","tN","tKm"].forEach(i=>$(i).value="");tripsRender()};
function tripsRender(){const c=car(),a=avg(),l100=a?a.l100:nl(c);let km=0;
 $("tList").innerHTML=S.trips.map((x,i)=>{const k=x.n*x.km*(x.rt?2:1);km+=k;return`<div class="stat"><span>${x.f&&x.t?x.f+" ← → "+x.t:"مشوار"} · ${x.n} مرة${x.rt?" رايح جاي":""}<br><small>${x.km} كم ${x.est?"(تقدير الخريطة)":"(من إدخالك)"} · ${Math.round(k)} كم/شهر</small></span><b><a href="#" data-d="${i}">مسح</a></b></div>`}).join("");
 document.querySelectorAll("[data-d]").forEach(e=>e.onclick=ev=>{ev.preventDefault();S.trips.splice(+e.dataset.d,1);save();tripsRender()});
 if(!S.trips.length){$("tSum").innerHTML="";return}
 const L=km*l100/100,price=isEV()?+$("cP").value:+($("cFuel").value==="ev"?0:$("cFuel").value||PRICES.items[1][1]);
 let h=`<div class="alert ok">مشاويرك: حوالي <b>${Math.round(km)} كم/شهر</b>. المفروض تصرف <b>${L.toFixed(0)} ${isEV()?"كيلوواط/ساعة":"لتر"}</b>${price?` (~${fmt(Math.round(L*price))}${" "+CURN()})`:""} على استهلاك ${l100.toFixed(1)} ${unit()} <small>(${a?"الفعلي بتاعك":"تقديري للموديل"})</small>.</div>`;
 const act=last30().reduce((s,f)=>s+(f.l||0),0);
 if(act>0){const r=act/L;h+=r>1.25?`<div class="alert warn">⚠️ الفعلي آخر 30 يوم <b>${act.toFixed(0)}</b> ${isEV()?"ك.و.س":"لتر"} وده أعلى من المتوقع بـ <b>${Math.round((r-1)*100)}%</b>. اعمل كشف: ضغط الكاوتش، فلتر الهوا، البوجيهات، الزيت، وحاجة بتشد (فرامل). أو يمكن فيه مشاوير مش مكتوبة.</div>`:r<.6?`<div class="alert info">الفعلي (${act.toFixed(0)}) أقل بكتير من المتوقع. غالباً فيه تفويلات مش مسجلة أو مشاويرك أقل.</div>`:`<div class="alert ok">الفعلي آخر 30 يوم (${act.toFixed(0)}) قريب من المتوقع. العربية ماشية طبيعي ✅</div>`}
 else h+="<small>سجّل تفويلاتك وأنا أقارن الفعلي بالمتوقع.</small>";
 $("tSum").innerHTML=h}
const _render=render;render=function(){_render();monthly();if($("tList"))tripsRender();
 if(isEV()){$("carInfo")&&($("carInfo").innerHTML=$("carInfo").innerHTML.replace(/ل\/100كم/g,"كيلوواط/100كم"))}};

// ---------- الاسطى: تشخيص بالأسئلة ----------
const U=["🙂 مش طوارئ، بس متسيبهاش.","⚠️ متأجلش، افحصها قريب (خلال أيام).","🛑 وقّف العربية وكلّم ونش/ميكانيكي. الاستمرار ممكن يبوّظ الموتور."];
const YN=[["أيوه","y"],["لا","n"],["مش عارف","?"]];
const FLOWS=[
{id:"oilwater",n:"ميه في الزيت",re:/(مي[هة]|ماء|بخار).{0,20}زيت|زيت.{0,20}(مي[هة]|لبن|مايونيز|رغو|أبيض)|لبني|مايونيز/,
 q:[{k:"w",q:"شوفت الخليط ده فين بالظبط؟",o:[["تحت غطاء الزيت (من جوه)","cap"],["على العصاية (الدبستك)","stick"],["زيت طافي في مية الردياتير","rad"],["مش متأكد، الزيت شكله لبني","milk"]]},
  {k:"c",q:"مية الردياتير بتنقص أو العربية بتسخن؟",o:YN},{k:"s",q:"فيه دخان أبيض كتير من العادم؟",o:YN}],
 r:a=>{const bad=(a.w==="rad"||a.w==="stick"||a.w==="milk")&&(a.c==="y"||a.s==="y")||a.w==="rad";
  if(bad)return{u:2,t:["جوان الوش (وش السلندر) محروق: أشهر سبب","شرخ في وش السلندر أو البلوك (أخطر وأغلى)","مبرّد الزيت متسرّب (في بعض الموديلات)"],c:["متشغّلهاش وهي بتسخن","اطلب كشف ضغط على دايرة التبريد واختبار غازات العادم في المية","متفتحش غطاء الردياتير وهي سخنة أبداً","غيّر الزيت بعد الإصلاح"]};
  return{u:a.w==="cap"?0:1,t:["تكثّف رطوبة في الموتور من مشاوير قصيرة أو جو بارد: وده شائع","مواسير تهوية الموتور (PCV) مسدودة","لو بيرجع كل مرة: جوان الوش في بدايته"],c:["اعمل مشوار طريق 30 دقيقة وبص تاني على الغطاء","راقب مستوى مية الردياتير كل كام يوم","لو الزيت لسه لبني على العصاية بعد المشوار: الورشة فوراً"]}}},
{id:"exhaust",n:"صوت الشكمان عالي",re:/(شكمان|عادم|ماسورة|كاتم).{0,15}(عالي|صوت|بيزعق|بيطرقع|مخروم)|صوت (الشكمان|العادم)|دوشة/,
 q:[{k:"w",q:"الصوت ابتدى إزاي؟",o:[["فجأة (بعد مطب أو خبطة)","s"],["بالتدريج","g"]]},{k:"t",q:"شكل الصوت؟",o:[["زي برّ عالي وخشن من تحت","roar"],["تكتكة/طرطشة على البارد","tick"],["خشخشة معدنية كأن حاجة سايبة","rat"],["صفير","wh"]]},{k:"m",q:"في ريحة عادم جوه العربية؟",o:YN}],
 r:a=>{const t=[],c=[];if(a.t==="roar"){t.push("خرم في الكاتم أو الريزوناتور (الصدا)","وصلة مفتوحة أو جوان شكمان مفحوم")}
  if(a.t==="tick"){t.push("جوان مانيفولد العادم (الدبّ) بيسرّب على البارد","شرخ في المانيفولد")}
  if(a.t==="rat"){t.push("وقاية حرارة (heat shield) سايبة: بسيطة","الدبّ (الكتاليتيك) اتفتّت من جوه: لو الصوت بيزيد")}
  if(a.t==="wh"){t.push("تسريب صغير في الوصلة أو الجوان","فاكيوم ليك قريب من العادم")}
  c.push("ارفعها على الرافعة وشوف الشكمان من أول الموتور لآخره","ثبّت الصاج السايب أو غيّر الجوان/الكاتم حسب الحالة");
  if(a.m==="y")return{u:2,t:["تسريب عادم قبل الكاتم بيدخل الغاز للكابينة (أول أكسيد الكربون خطر)",...t],c:["افتح الإزاز وبطّل تقعد في العربية قافلة","اصلحها قبل أي مشوار تاني",...c]};
  return{u:a.t==="roar"&&a.w==="s"?1:0,t,c:[...c,"تجاهلها مش هيضرّ الموتور بسرعة، بس الخرم بيكبر وصوته بيدوّش وممكن يجيبلك مخالفة"]}}},
{id:"carb",n:"الكاربراتير / الموتور مش ثابت",re:/كاربراتير|كربراتير|كاربوريتر|الموتور (بيفصل|بيرتعش|بيدق|مش ثابت|مش مستقر)|رسيل|بتفصل (على|عند)/,
 q:[{k:"t",q:"عربيتك كاربراتير ولا حقن (إنجكشن)؟",o:[["كاربراتير","c"],["حقن (إنجكشن)","i"],["مش عارف","?"]]},{k:"s",q:"المشكلة إيه بالظبط؟",o:[["بتفصل في الرسيل (الإشارة)","idle"],["صعب تدور على البارد","cold"],["مفيش سحب وبتتهته","hes"],["بتشرب بنزين وفيه دخان أسود","rich"]]},{k:"k",q:"آخر مرة غيّرت فلتر الهوا والبوجيهات والبنزين؟",o:[["من أكتر من سنة","old"],["من فترة قريبة","new"],["مش فاكر","?"]]}],
 r:a=>{const carb=a.t==="c"||a.t==="?";const t=[],c=[];
  if(carb){if(a.s==="idle")t.push("الكاربراتير متسخ أو ضبط الرسيل (screw) غلط","فاكيوم ليك (خراطيم أو جوان)");if(a.s==="cold")t.push("الشوك (choke) مش شغال كويس أو الكاربراتير متسخ","بوجيهات ضعيفة");if(a.s==="hes")t.push("جيكلورات (jets) مسدودة أو فلتر بنزين","طلمبة البنزين ضعيفة");if(a.s==="rich")t.push("مستوى الطفاية (float) عالي أو إبرة الكاربراتير بتسرّب","فلتر هوا مسدود");
   c.push("تنضيف الكاربراتير ببخاخ كاربراتير + ضبط الرسيل عند ميكانيكي كاربراتير شاطر")}
  else{t.push("جسم الخنّاقة (throttle body) أو الحقن متسخين","حساس الهوا (MAF) أو حساس الأكسجين","فاكيوم ليك");c.push("تنضيف جسم الخنّاقة والحقن","فحص بكمبيوتر الأعطال")}
  c.unshift("غيّر فلتر الهوا والبوجيهات وفلتر البنزين (الأرخص والأشهر سبب)");
  if(a.k==="old"||a.k==="?")t.unshift("صيانة متأخرة (فلتر هوا/بوجيهات/بنزين): غالباً هنا البداية");
  return{u:a.s==="rich"?1:0,t,c:[...c,"استعمل بنزين من محطة نضيفة، البنزين الوحش بيوسّخ الكاربراتير"]}}},
{id:"smoke",n:"دخان من العادم",re:/دخان/,
 q:[{k:"c",q:"لون الدخان؟",o:[["أبيض كتير زي سحاب","w"],["أزرق/رمادي","b"],["أسود","k"],["أبيض خفيف على البارد وبيروح","wl"]]},{k:"m",q:"إمتى بيظهر؟",o:[["دايماً","all"],["على البارد بس","cold"],["لما أدوس بنزين","acc"]]}],
 r:a=>{if(a.c==="wl")return{u:0,t:["بخار ماية عادي على البارد"],c:["لو بيروح بعد دقايق وماية الردياتير ثابتة فمفيش مشكلة"]};
  if(a.c==="w")return{u:2,t:["مية دخلت الاحتراق: جوان الوش أو شرخ","تبريد بيتسرب جوه الموتور"],c:["بص على مستوى الردياتير والزيت (لبني؟)","متكملش مشوار لو بتسخن"]};
  if(a.c==="b")return{u:1,t:["الموتور بياكل زيت: شنابر (رينجات) أو جلب (سيل) الصمامات","تيربو بيسرّب زيت (لو عندك تيربو)","مستوى زيت عالي أكتر من اللازم"],c:["قيس مستوى الزيت كل أسبوع","كشف ضغط الاسطوانات (كمبرشن)","لو على البارد وبيروح: غالباً جلب الصمامات"]};
  return{u:a.m==="acc"?1:0,t:["خليط غني: فلتر هوا مسدود","حقن بتسرّب أو حساس أكسجين/هوا وحش","كاربراتير مضبوط غلط (للعربيات القديمة)","بوجيهات ضعيفة"],c:["غيّر فلتر الهوا الأول","نضّف الحقن/جسم الخنّاقة","كمبيوتر فحص","ده بيزوّد استهلاك البنزين فعلاً"]}}},
{id:"overheat",n:"سخونة الموتور",re:/(بتسخن|سخنت|سخونة|تسخين|الحرارة (عالية|طالعة)|مؤشر الحرارة|الردياتير)/,
 q:[{k:"w",q:"إمتى بتسخن؟",o:[["في الزحمة والإشارات بس","jam"],["طول الوقت حتى على الطريق","all"],["فجأة ومعاها بخار","steam"]]},{k:"l",q:"مية الردياتير ناقصة؟",o:YN},{k:"f",q:"مروحة الردياتير بتدور لما الموتور يسخن؟",o:[["أيوه","y"],["لا","n"],["مش عارف","?"]]}],
 r:a=>{const t=[],c=["وقّف على جنب وطفّي الموتور فوراً لو الإبرة وصلت الأحمر","متفتحش غطاء الردياتير وهي سخنة أبداً (بخار بيحرق)"];
  if(a.f==="n")t.push("المروحة أو الريليه/الفيوز/الحساس بتاعها");if(a.l==="y")t.push("تسريب في الردياتير أو الخراطيم أو طلمبة المية");
  if(a.w==="jam"&&a.f!=="n")t.push("ردياتير مسدود أو المروحة ضعيفة");if(a.w==="all")t.push("ترموستات (ثرموستات) مقفول","طلمبة المية ضعيفة","جوان الوش لو معاه دخان أبيض أو زيت لبني");
  if(a.w==="steam")t.push("تسريب كبير أو غطاء الردياتير ضعيف","جوان الوش");
  if(!t.length)t.push("ترموستات أو ردياتير مسدود أو هوا في الدايرة");
  c.push("اتأكد من مستوى المية (وهي باردة) وكمّلها مية كولانت مش مية عادية دايماً","اعمل كشف على الدايرة وغيّر الترموستات لو لازم");
  return{u:2,t,c}}},
{id:"nostart",n:"مش بتدور",re:/(مش|مبت|ما)(بت)?(دور|شتغل|ولع|تولع|تشتغل)|مبتدورش|مش راضية تدور|بتدور وتفصل/,
 q:[{k:"s",q:"لما تلف المفتاح/تدوس ستارت بيحصل إيه؟",o:[["مفيش حاجة خالص","dead"],["تكتكة سريعة","click"],["الموتور بيلف ومبيولعش","crank"],["بيولع ويفصل","stall"]]},{k:"l",q:"الأنوار والتابلوه شغالين وقوتهم عادية؟",o:[["أيوه","y"],["ضعيفة","dim"],["لا","n"]]},{k:"b",q:"عمر البطارية؟",o:[["أقل من سنتين","new"],["3-5 سنين","mid"],["أكتر أو مش عارف","old"]]}],
 r:a=>{const t=[],c=[];
  if(a.s==="dead"||a.s==="click"||a.l!=="y"){t.push("بطارية ضعيفة أو فاضية: الأشهر","أقطاب (كابلات) البطارية فيها أكسيد أو سايبة");if(a.b!=="new")t.unshift("بطارية خلصت عمرها");if(a.s==="dead")t.push("سلف (ستارتر) أو ريليه أو فيوز","سويتش المفتاح");c.push("نضّف الأقطاب وشدّها","شغّلها بكابلات من عربية تانية أو شحن","قيس البطارية في محل بطاريات (بيعملوها ببلاش غالباً)")}
  if(a.s==="crank"){t.push("مفيش بنزين: طلمبة البنزين أو ريليه أو فلتر مسدود","مفيش شرارة: كويل/بوجيهات/حساس كرنك","سيستم الأمان (إيموبيلايزر) مش بيتعرف على المفتاح");c.push("اسمع صوت طلمبة البنزين لما تفتح الكونتاكت (طنين خفيف لـ2 ثانية)","اتأكد إن التانك فيه بنزين فعلاً (العداد أحياناً بيكدب)")}
  if(a.s==="stall"){t.push("حساس الكرنك أو طلمبة البنزين ضعيفة","الإيموبيلايزر","هوا أو فاكيوم ليك (ثبات الموتور)");c.push("كمبيوتر فحص يحدد الحساس")}
  if(S.fuelType==="d")c.push("سولار: ممكن شمعات التسخين (glow plugs) أو هوا في خط السولار أو فلتر سولار فيه مية");if(isEV())c.unshift("كهرباء: جرّب بطارية الـ12 فولت الصغيرة وشوف رسالة التابلوه، وكلّم التوكيل");
  return{u:1,t,c}}},
{id:"brakes",n:"الفرامل",re:/فرامل|فرملة|دواسة|تيل|الفرامله/,
 q:[{k:"s",q:"المشكلة إيه؟",o:[["صفير خفيف","squeal"],["احتكاك معدن وصوت خشن","grind"],["رعشة في الدواسة أو الدركسيون","pulse"],["الدواسة طرية/بتنزل لتحت","soft"],["العربية بتشدّ على جنب","pull"]]},{k:"m",q:"آخر تغيير للتيل (الفرامل) كان من؟",o:[["أكتر من 30 ألف كم أو مش فاكر","old"],["قريب","new"]]}],
 r:a=>{const m={squeal:{u:1,t:["التيل قرّب يخلص (فيه صفارة تحذير)","تراب أو رطوبة وبتروح"],c:["افحص سمك التيل","لو الصفير دايم: غيّر التيل قريب"]},grind:{u:2,t:["التيل خلص والحديد بياكل في الديسك: خطر ومكلّف كل ما تأخّر","حاجة محشورة"],c:["متسوقش كتير. روح الورشة النهارده","هتحتاج تيل وغالباً ديسكات"]},pulse:{u:1,t:["الديسكات معوّجة من الحرارة (تتفرز أو تتغيّر)","عجل مش مظبوط أو ميزان"],c:["فرز الديسكات أو تغييرها","ظبط وزان العجل"]},soft:{u:2,t:["هوا في الفرامل أو تسريب زيت فرامل","طلمبة الفرامل الرئيسية بتضعف","زيت الفرامل قديم"],c:["ركّز: ده أمان! متسوقش لحد ما تتفحص","كمّل مستوى زيت الفرامل وشوف تسريب حوالين العجلات"]},pull:{u:1,t:["كاليبر (دسك) محشور في عجلة","ضغط كاوتش مختلف","جلب أو مساعد وحش"],c:["قيس ضغط الكاوتشات","افحص الكاليبرات وسخونة العجلة بعد مشوار"]}}[a.s];
  if(a.m==="old"&&a.s==="squeal")m.t.unshift("آخر تغيير متأخر: التيل غالباً خلّص");return m}},
{id:"vib",n:"رعشة واهتزاز",re:/رعش|اهتزاز|بتهتز|بترتعش|دركسيون بيهز/,
 q:[{k:"w",q:"بتحصل إمتى؟",o:[["على السرعة (80-110)","speed"],["وانت بتفرمل","brake"],["واقف على الإشارة والموتور شغال","idle"],["وانت بتسرّع","acc"]]}],
 r:a=>({speed:{u:1,t:["ميزان (وزان) العجل مش مظبوط","رنج (جنط) معوّج أو كاوتش فيه بروز","وصلات الدركسيون ضعيفة"],c:["ظبط وزان وعدل العجل","شوف حالة الكاوتش (فقاعة/تآكل مش متساوي)"]},brake:{u:1,t:["ديسكات الفرامل معوّجة"],c:["فرز أو تغيير الديسكات"]},idle:{u:1,t:["قواعد الموتور (الدعامات) وقعت","بوجيهة/كويل ضعيفة (الموتور بيمسّ)","حقن متسخة"],c:["افحص قواعد الموتور","بوجيهات وكويلات","نضّف الحقن"]},acc:{u:1,t:["وصلات عمود الكردان/الدرايف شافت","قواعد موتور","بوجيهة ضعيفة تحت الحِمل"],c:["افحص الوصلات والقواعد"]}}[a.w])},
{id:"knock",n:"خبط في الموتور",re:/(خبط|تكتكة|دق|طقطقة|طرق).{0,15}(موتور|المحرك)|موتور.{0,15}(بيخبط|بيدق|بيطقطق)|تكتكة/,
 q:[{k:"t",q:"شكل الصوت؟",o:[["تكتكة خفيفة سريعة (زي ماكينة خياطة)","tick"],["خبط تقيل عميق","knock"],["بيطلع مع الدوس ويختفي","ping"]]},{k:"o",q:"مستوى الزيت على العصاية؟",o:[["تمام","ok"],["ناقص","low"],["مش عارف","?"]]},{k:"l",q:"لمبة الزيت ولعت؟",o:YN}],
 r:a=>a.t==="knock"||a.l==="y"?{u:2,t:["بيرنج (كراسي) الكرنك أو الذراع وقع: خطير جداً","ضغط زيت واطي"],c:["طفّي الموتور فوراً","متشغّلهوش لحد الفحص","قيس الزيت وكمّله لو ناقص"]}:a.t==="tick"?{u:a.o==="low"?1:0,t:["مستوى الزيت ناقص أو زيت خفيف/قديم","هوا الرفّاعات (الهيدروليك) على البارد: شائع","صمامات محتاجة ضبط"],c:["كمّل أو غيّر الزيت بالمواصفة الصح","لو بيستمر بعد ما يسخن: كشف"]}:{u:1,t:["بنزين رخيص أو أوكتين أقل من اللازم","كربون متراكم في الموتور","توقيت الإشعال مش مظبوط"],c:["جرّب بنزين 95 مرة","نضّف الحقن وجسم الخنّاقة","كمبيوتر فحص"]}},
{id:"fuelhigh",n:"البنزين بيشرب كتير",re:/(بتشرب|بيشرب|شرب|استهلاك).{0,12}(بنزين|كتير|زيادة|عالي)|بنزين.{0,10}(كتير|زيادة)|بتصرف كتير/,
 q:[{k:"w",q:"زيادة الشرب جت إزاي؟",o:[["فجأة","sudden"],["بالتدريج مع الوقت","slow"]]},{k:"t",q:"آخر مرة قست ضغط الكاوتشات؟",o:[["من شهر أو أكتر","old"],["قريب وتمام","ok"]]},{k:"a",q:"بتشغّل التكييف كتير وسواقتك زحمة؟",o:YN}],
 r:a=>{const t=[],c=["قيس ضغط الكاوتشات (الرقم مكتوب على عمود الباب)","غيّر فلتر الهوا والبوجيهات لو فاتوا ميعادهم"];if(a.t==="old")t.unshift("ضغط كاوتش واطي: بيزوّد الشرب فعلاً");
  if(a.w==="sudden")t.push("حساس أكسجين أو حقن بتسرّب","ترموستات مفتوح دايماً (الموتور مبيسخنش)","فرامل بتحك","مخزون الشاسيه/الأوزان");else t.push("فلتر هوا مسدود","بوجيهات ضعيفة","زيت قديم أو غلط");
  if(a.a==="y")t.push("التكييف والزحمة بيزوّدوا الاستهلاك 10-25% تقريباً (تقدير عام)");
  c.push("سجّل كل تفويلة فل في تفويلتك وقارن بالمعدل الطبيعي لعربيتك");return{u:a.w==="sudden"?1:0,t,c}}},
{id:"cel",n:"لمبة الموتور (Check Engine)",re:/لمبة (الموتور|التشيك|الفحص)|check ?engine|تشيك|لمبة صفرا|لمبة برتقالي/,
 q:[{k:"f",q:"اللمبة ثابتة ولا بتومض؟",o:[["بتومض","flash"],["ثابتة","steady"]]},{k:"p",q:"العربية بتتأرجح أو سحبها ضعف؟",o:YN}],
 r:a=>a.f==="flash"?{u:2,t:["الموتور بيمسّ (misfire) والكتاليتيك ممكن يتحرق","كويل أو بوجيهة ميتة"],c:["خفّف السرعة جداً ووصّلها أقرب ورشة","متستعملهاش بحِمل تقيل"]}:{u:a.p==="y"?1:0,t:["غطاء التانك مش مقفول كويس: بسيطة جداً","حساس أكسجين أو حساس هوا","بوجيهات/كويل","كتاليتيك"],c:["اقفل غطاء التانك كويس وامشي 20 كم وشوف","كمبيوتر فحص OBD (رخيص) بيقولك الكود بالظبط","متمسحش اللمبة من غير ما تعرف السبب"]}},
{id:"ac",n:"التكييف",re:/تكييف|مكيف|التكيف|مش بيبرّد|مش بارد/,
 q:[{k:"w",q:"المشكلة؟",o:[["بيطلع هوا بس مش بارد","warm"],["مفيش هوا خالص","nofan"],["بيبرّد على الطريق ويسخن في الزحمة","jam"],["ريحة وحشة","smell"]]}],
 r:a=>({warm:{u:0,t:["غاز التكييف قلّ (تسريب صغير)","كمبروسر مش بيشتغل (الكلتش)","ريليه/فيوز"],c:["فحص ضغط الغاز وتسريب بصبغة","شوف إن الكمبروسر بيشتغل لما تفتح التكييف (تكّة)"]},nofan:{u:0,t:["موتور المروحة (البلوور) أو مقاومته","فيوز"],c:["شوف الفيوز وجرّب السرعات"]},jam:{u:0,t:["مروحة المكثف (الكوندنسر) ضعيفة","المكثف متسخ"],c:["نضّف المكثف قدام الردياتير","افحص المروحة"]},smell:{u:0,t:["فلتر الكابينة وسخ","عفن في الملفّ"],c:["غيّر فلتر الكابينة (رخيص)","تنضيف ومعقّم للتكييف"]}}[a.w])},
{id:"oillight",n:"لمبة الزيت",re:/لمبة الزيت|ضغط الزيت|oil light/,q:[{k:"o",q:"مستوى الزيت على العصاية؟",o:[["ناقص جداً","low"],["تمام","ok"],["مش عارف","?"]]}],
 r:a=>({u:2,t:a.o==="low"?["زيت ناقص: كمّل بالمواصفة وهتنطفي غالباً","في تسريب أو بيحرق زيت"]:["طلمبة الزيت ضعيفة","حساس ضغط الزيت بايظ","زيت خفيف أو متسخ"],c:["طفّي الموتور فوراً: دقيقة بدون ضغط زيت بتبوّظ الموتور","قيس الزيت وهو بارد واقف على أرض مستوية","لو الزيت تمام واللمبة ولعت: ونش، متدورش"]})},
{id:"battery",n:"الكهربا والبطارية",re:/بطارية|الدينامو|كهربا|الأنوار ضعيفة|لمبة البطارية/,
 q:[{k:"s",q:"الأعراض؟",o:[["لمبة البطارية ولعت وأنا ماشي","lamp"],["الأنوار ضعيفة أو بتزغلل","dim"],["بتفضى بعد ما أقفل بيوم","drain"]]}],
 r:a=>({lamp:{u:2,t:["الدينامو (الشاحن) ضعيف أو السير سايب","كابلات"],c:["افصل الكماليات وروح أقرب ورشة قبل ما البطارية تخلص","شوف سير الدينامو"]},dim:{u:1,t:["بطارية خلصت عمرها (عادة 3-5 سنين، تقدير عام)","أقطاب مؤكسدة","دينامو ضعيف"],c:["قيس البطارية والدينامو"]},drain:{u:1,t:["حاجة بتسحب كهربا وهي مقفولة (أكسسوار/ريليه/كشاف)","بطارية قديمة"],c:["افصل البطارية ليلة وشوف","كشف تسريب تيار عند كهربائي"]}}[a.s])},
{id:"steering",n:"الدركسيون",re:/دركسيون|الدريكسيون|عجلة القيادة|دايرة الدركسيون|الدريكسون/,
 q:[{k:"s",q:"المشكلة؟",o:[["بتشدّ يمين أو شمال","pull"],["تقيل في اللفّ","heavy"],["صوت لما ألف","noise"],["مفيش ثبات على الطريق","loose"]]}],
 r:a=>({pull:{u:1,t:["ضغط كاوتش مختلف","ظبط زوايا (عدّل الأكس) غلط","فرامل محشورة"],c:["قيس الضغط الأول","ظبط ميزان وزوايا"]},heavy:{u:1,t:["زيت الباور ناقص أو طلمبة","كهرباء الدركسيون (EPS) فيها عطل"],c:["شوف مستوى زيت الباور","لو لمبة الدركسيون ولعت: ورشة"]},noise:{u:1,t:["ظفر/بيلية/مساعد","زيت الباور ناقص"],c:["افحص المقصات والجلب"]},loose:{u:1,t:["جلب أو رأس عمود ضعيفة","كاوتش مهترئ"],c:["افحص العفشة بالكامل"]}}[a.s])},
{id:"gear",n:"الفتيس والدبرياج",re:/فتيس|دبرياج|الدبريا|نقل الحركة|الغيار|جير|ناقل/,
 q:[{k:"t",q:"الفتيس يدوي ولا أوتوماتيك؟",o:[["يدوي","m"],["أوتوماتيك/CVT","a"]]},{k:"s",q:"المشكلة؟",o:[["الدبرياج بيزحلق (الدوران يعلى والسرعة لا)","slip"],["الغيار بيتقل أو بيخبط","hard"],["رجّة وقت تغيير السرعات","jerk"],["صوت زنّة","whine"]]}],
 r:a=>{if(a.t==="m"&&a.s==="slip")return{u:1,t:["طبّاق الدبرياج (الدسك) خلص"],c:["تغيير طقم الدبرياج","كل ما تأخّرت بيبوّظ الفلايويل"]};
  if(a.t==="a"&&(a.s==="jerk"||a.s==="slip"))return{u:1,t:["زيت الفتيس قديم أو ناقص","الكمبيوتر محتاج تعلّم/برمجة","في CVT: السير أو الجير مهترئ"],c:["كشف مستوى وحالة زيت الفتيس","متجرّش على غيار الزيت لو بقاله كتير من غير فحص"]};
  return{u:1,t:["زيت الفتيس","وصلات/كابلات الغيار","سنكرو (حلقات التزامن) ضعيفة"],c:["كشف زيت الفتيس وتغييره حسب الجدول"]}}},
{id:"tyres",n:"الكاوتش",re:/كاوتش|إطار|الاطار|الكوتش|تاير/,
 q:[{k:"s",q:"المشكلة؟",o:[["بيتآكل من جنب واحد","edge"],["بيتآكل من النص","mid"],["بيتآكل بقع","cup"],["بيفضى هوا","leak"]]}],
 r:a=>({edge:{u:1,t:["زوايا العجل (الأكس) مش مظبوطة","جلب أو عفشة"],c:["ظبط زوايا قبل ما تشتري كاوتش جديد"]},mid:{u:0,t:["ضغط هوا عالي"],c:["قيس وظبط الضغط حسب عمود الباب"]},cup:{u:1,t:["مساعدين ضعاف","ميزان"],c:["افحص المساعدين وظبط الميزان"]},leak:{u:0,t:["مسمار أو شرخ","الصمّامة أو الجنط"],c:["حمّام ميّة لتحديد الثقب"]}}[a.s])},
{id:"smell",n:"ريحة بنزين أو حريق",re:/ريحة|رائحة|شياط|محروق/,
 q:[{k:"s",q:"الريحة إيه؟",o:[["بنزين","fuel"],["شياط كهربا/بلاستيك","elec"],["زيت محروق","oil"],["حلو زي سكّر (مية الردياتير)","sweet"],["بيض فاسد","egg"]]}],
 r:a=>({fuel:{u:2,t:["تسريب بنزين من خرطوم أو حقنة أو طلمبة","غطاء تانك سايب"],c:["متشغّلهاش وابعد عن أي شرارة","ونش للورشة"]},elec:{u:2,t:["ماس كهربائي أو أسلاك محروقة","ريليه/فيوز سخن"],c:["افصل البطارية لو قدرت وكلّم كهربائي"]},oil:{u:1,t:["زيت بيسرّب على المانيفولد","جوان غطاء الصمامات"],c:["افحص الزيت والتسريب"]},sweet:{u:1,t:["تسريب مية ردياتير على الموتور"],c:["كمّل المية وافحص الخراطيم"]},egg:{u:1,t:["الكتاليتيك بيتعب أو بنزين سيّئ"],c:["بنزين من محطة تانية وكمبيوتر فحص"]}}[a.s])},
{id:"ev",n:"السيارة الكهربائية",re:/كهربائية|شحن|الشاحن|بطارية الجر|مدى|range/,
 q:[{k:"s",q:"المشكلة؟",o:[["المدى نقص","range"],["الشحن بطيء","slow"],["رسالة تحذير على الشاشة","warn"]]}],
 r:a=>({range:{u:0,t:["الجو (برد/حر) وتكييف بيقللوا المدى فعلاً","سرعات عالية وكاوتش ضغطه واطي","البطارية بتتدهور مع السنين (طبيعي)"],c:["قيس ضغط الكاوتش","اعمل شحن لـ100% مرة واحدة ولاحظ المدى","اسأل التوكيل عن صحة البطارية (SOH)"]},slow:{u:0,t:["الشاحن نفسه أو الكابل","درجة حرارة البطارية","شحن بيقلل سرعته بعد 80% (طبيعي)"],c:["جرّب شاحن تاني وكابل تاني"]},warn:{u:1,t:["اقرا الرسالة بالظبط، وسجّل كودها"],c:["كلّم التوكيل: أنظمة الكهرباء مش للتجريب"]}}[a.s])}
];
const KB=[
[/5w-?30|0w-?20|لزوجة|درجة الزيت/,"الرقم قبل W (زي 5W) = سيولة الزيت على البارد، وكل ما قلّ كل ما دار أسهل في الصباح. الرقم بعدها (30) = سمك الزيت وهو سخن. استعمل الدرجة اللي في كتيب عربيتك بالظبط، الأغلى مش دايماً الأحسن."],
[/(92|95|80).{0,20}(92|95|80)|بنزين 92 ولا 95|أوكتين/,"الأوكتين بيقاوم الدق (الخبط) بس. لو كتيبك بيقول 92 فمفيش فايدة من 95 غير لو الموتور بيدق أو تيربو عالي الضغط. اتبع الكتيب."],
[/ضغط (الكاوتش|الهوا)|هوا الكاوتش|psi|بار/,"الضغط الصح مكتوب على ملصق عمود الباب أو في الكتيب (غالباً بين 30 و35 PSI لعربيات الملاكي، لكن اتبع ملصق عربيتك). قيسه والكاوتش بارد، مرة كل أسبوعين."],
[/سير (الكاتينة|التايمينج)|تايمينج|كاتينة|ديناميك/,"السير (belt) بيتغير بمسافة أو مدة محددة في الكتيب لأن لو قطع ممكن يبوّظ الموتور (في الموتورات الـinterference). السلسلة (chain) أعمر بس مش للأبد. اتبع جدول عربيتك."],
[/مية الردياتير|كولانت|مياه الردياتير|antifreeze/,"استعمل كولانت (مخلوط مع مية مقطّرة بنسبة الكتيب) مش مية حنفية، لأن الرواسب بتسدّ الردياتير. وبتتغير كل فترة حسب الكتيب."],
[/بوجيه|بوجيهات|شمعات/,"البوجيهات العادية (نيكل) عمرها أقصر من الإيريديوم/البلاتين. الميعاد في كتيب عربيتك. بوجيهة ضعيفة = شرب بنزين زيادة وسحب ضعيف."],
[/تيل (الفرامل)?|سمك التيل/,"التيل لازم يتغيّر قبل ما ينزل لحد الحديد (حوالي 3 مم فاضل عادةً). صوت الصفير هو التحذير. ماتستناش الاحتكاك المعدني."],
[/زيت الفرامل/,"زيت الفرامل بيمتص رطوبة، فبيتغير بالمدة (غالباً كل سنتين) حتى لو ماتغيّرش بالكيلومترات."],
[/بطارية.{0,10}(عمر|بتعيش|تتغير)/,"عمر البطارية غالباً 3 لـ5 سنين حسب الجو والاستعمال (تقدير عام). الحر في مصر بيقلل العمر. اقيسها في محل قبل ما تتعطل بيك."],
[/توازن|ميزان|وزان|زوايا|أكس/,"وزان (ميزان) العجل بيتعمل لما يترجّ الدركسيون على السرعة. زوايا العجل (الأكس) لما العربية تشد على جنب أو الكاوتش يتآكل من الحرف."],
[/اشتغال|ستارت|stop ?start/,"الإيقاف التلقائي عند الإشارة بيوفر شوية بنزين في الزحمة، وبيشتغل بعد بطارية مخصوصة. ماتغيّرش بطارية عادية مكانها من غير ما تسأل."]
];
let AI={flow:null,i:0,a:{},slots:[],after:null};
const chipsBox=()=>$("chips");
function setChips(list,fn,cls){chipsBox().innerHTML="";list.forEach(o=>{const b=document.createElement("button");b.className=cls||"sec";b.textContent=o[0];b.onclick=()=>fn(o);chipsBox().appendChild(b)})}
function homeChips(){AI.flow=null;AI.i=0;AI.a={};const b=[["الزيت امتى؟","q"],["عربيتي عاملة ايه؟","q"],["استهلاكي طبيعي؟","q"],["رخصتي","q"]];
 setChips(b.map(x=>[x[0]]),o=>{bot(o[0],1);bot(answer(o[0]))});
 FLOWS.slice(0,8).forEach(f=>{const x=document.createElement("button");x.className="sec dg";x.textContent="🔍 "+f.n;x.onclick=()=>{bot(f.n,1);startFlow(f)};chipsBox().appendChild(x)})}
function missingSlots(){const s=[];if(!S.make)s.push("car");if(!S.fuelType)s.push("fuel");if(!S.year)s.push("year");if(!S.odo)s.push("km");return s}
function askSlot(){const s=AI.slots[0];if(!s){const f=AI.after;AI.after=null;f&&f();return}
 const skip=["مش فاكر / تخطّى",0];
 if(s==="car"){bot("قبل ما أشخّص: عربيتك إيه؟ (الماركة والموديل، مثلاً تويوتا كورولا)");setChips([skip],()=>nextSlot())}
 if(s==="fuel"){bot("بتشرب إيه؟");setChips([["بنزين","p"],["سولار","d"],["كهرباء","e"]],o=>{S.fuelType=o[1];adaptParts();save();bot(o[0],1);$("fuelType").querySelectorAll("button").forEach(b=>b.classList.toggle("fon",b.dataset.v===S.fuelType));nextSlot()})}
 if(s==="year"){bot("موديل سنة كام؟ (اكتب السنة)");setChips([skip],()=>nextSlot())}
 if(s==="km"){bot("العداد ماشي كام كم تقريباً؟");setChips([skip],()=>nextSlot())}}
function nextSlot(){AI.slots.shift();askSlot()}
function takeSlot(q){const s=AI.slots[0];
 if(s==="car"){const p=q.trim().split(/\s+/);S.make=p[0];S.model=p.slice(1).join(" ")||null;$("make").value=S.make||"";$("model").value=S.model||"";}
 if(s==="year"){const y=+q.replace(/\D/g,"");if(y<1960||y>2100)return bot("اكتب السنة بأرقام (مثلاً 2018)");S.year=y;$("year").value=y}
 if(s==="km"){const k=+q.replace(/\D/g,"");if(!k)return bot("اكتب الرقم بس (مثلاً 85000)");S.odo=k;$("odo").value=k}
 save();render();carViewRender();nextSlot()}
function startFlow(f){const go=()=>{AI.flow=f;AI.i=0;AI.a={};step()};AI.slots=missingSlots();AI.after=go;AI.slots.length?(bot("تمام يا ريس، حكاية \""+f.n+"\". هسألك كام سؤال بسيط الأول."),askSlot()):go()}
function step(){const f=AI.flow,qq=f.q[AI.i];if(!qq)return finish();
 bot(qq.q);setChips(qq.o,o=>{bot(o[0],1);AI.a[qq.k]=o[1];AI.i++;step()})}
function finish(){const f=AI.flow,r=f.r(AI.a);let t=U[r.u]+"\n\nالأقرب حسب كلامك:\n"+r.t.map((x,i)=>(i+1)+". "+x).join("\n")+"\n\nاعمل كده:\n"+r.c.map(x=>"• "+x).join("\n")+"\n\nده تخمين من الأعراض مش تشخيص نهائي. الورشة بتأكد (يفضل بكمبيوتر فحص) وماتغيّرش قطعة غالية من غير تأكيد.";
 bot(t);homeChips()}
const _answer=answer;
function route(q){q=q.trim();if(!q)return;bot(q,1);
 if(AI.slots.length)return takeSlot(q);
 if(AI.flow){const qq=AI.flow.q[AI.i],o=qq&&qq.o.find(o=>q.includes(o[0])||o[0].includes(q));if(o){AI.a[qq.k]=o[1];AI.i++;return step()}if(!/^(لا|وقف|خلاص|إلغاء)/.test(q)){return bot("اختار من الأزرار اللي تحت، أو اكتب «إلغاء» نبدأ من أول.")}bot("تمام.");return homeChips()}
 const f=FLOWS.find(f=>f.re.test(q));if(f)return startFlow(f);
 const k=KB.find(k=>k[0].test(q));if(k)return bot(k[1]);
 bot(_answer(q))}
$("ask").onclick=()=>{const q=$("q").value;$("q").value="";route(q)};
$("q").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("ask").click()}});
$("chat").innerHTML="";bot("ازيك يا باشا! فتحت الورشة 🔧 احكيلي العربية بتعمل إيه (مثلاً: «ميه في الزيت»، «الشكمان صوته عالي»، «مش بتدور») وأنا هسألك أسئلة ونوصل للسبب.");homeChips();

// ---------- smooth nav ----------
const _show=show;show=function(id,b){const el=$("t-"+id);_show(id,b);if(id==="car")carViewRender();if(id==="fuel"){fuelUI();monthly()}};
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>show(b.dataset.t,b));
document.querySelectorAll(".go").forEach(b=>b.onclick=()=>show(b.dataset.go));
adaptParts();save();fuelUI();render();carViewRender();swMark();
