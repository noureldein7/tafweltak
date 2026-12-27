// v17: قراءة جدول الدول من Supabase (قراءة بس، بالمفتاح العام). لو فشل، الجدول المدمج في country.js هو البديل.
(function(){
const KEY="taf_countries_v1";
function merge(rows){if(!Array.isArray(rows)||rows.length<50)return 0;let n=0;
 rows.forEach(r=>{const i=CTRY.findIndex(x=>x[0]===r.iso2);
  const em=Array.isArray(r.emergency)?r.emergency.map(e=>[e.label,e.number]):[];
  const lv=r.emergency_status==="official"?"m":r.emergency_status==="auto_check"?"a":"n";
  if(i>=0){const c=CTRY[i];// صف مدمج: الجدول يحدّث الأرقام والحالة بس لو فيه أرقام
   const RK={n:0,a:1,m:2};if(em.length&&RK[lv]>RK[c[11]]){c[9]=em;c[10]=r.emergency_source||c[10];c[11]=lv}/* الأعلى توثيقاً يكسب؛ لو متساويين المدمج يفضل (أحدث) */
   if(r.privacy_law&&!c[12])c[12]=r.privacy_law;n++}
  else{CTRY.push([r.iso2,r.name_ar,r.name_en,r.app_lang||null,r.currency_code||"",r.currency_name_ar||r.currency_name_en||r.currency_code||"",r.currency_symbol||r.currency_code||"",r.currency_symbol||r.currency_code||"","o",em,r.emergency_source||null,lv,r.privacy_law||""]);n++}});
 return n}
try{const c=JSON.parse(localStorage.getItem(KEY)||"null");if(c&&c.rows)merge(c.rows)}catch(e){}
const cfg=window.TAF_CFG;
if(cfg&&cfg.url&&cfg.anon&&navigator.onLine!==false){
 fetch(cfg.url+"/rest/v1/countries?select=iso2,name_ar,name_en,app_lang,currency_code,currency_name_ar,currency_name_en,currency_symbol,emergency,emergency_source,emergency_status,privacy_law&order=iso2&limit=1000",{headers:{apikey:cfg.anon}})
 .then(r=>r.ok?r.json():Promise.reject(r.status)).then(rows=>{if(merge(rows)){localStorage.setItem(KEY,JSON.stringify({t:Date.now(),rows}));window.__ctrSrc="db:"+rows.length;if(window.__ctrList)window.__ctrList();const n=document.getElementById("ctrSrc");if(n)n.textContent="جدول الدول: "+CTRY.length+" دولة (من قاعدة البيانات)"}}).catch(e=>{window.__ctrSrc="fallback:"+e})}
})();
