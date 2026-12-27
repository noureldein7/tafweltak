// v20: وعي بالزحمة في مخطط المشاوير — تقدير عام (مش زحمة حية). من غير أي API زحمة.
// الفكرة: وقت اليوم + يوم الأسبوع + قائمة مناطق معروفة بالزحمة في القاهرة. مصر بس.
(function(){
const $=id=>document.getElementById(id);
const WD=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
// حدود مصر التقريبية: الزحمة بتتحسب على المسارات اللي جوه مصر بس
const EG={la1:22.0,la2:31.8,lo1:24.6,lo2:37.0};
// قائمة مناطق القاهرة المعروفة بالزحمة. الإحداثيات من OpenStreetMap (Nominatim).
// w = الزيادة المتوقعة بالدقايق في عز الذروة (تقدير من التطبيق). school = بتتزحم أساساً أيام الدراسة (حد-خميس).
const COR=[
 {ar:"روكسي — مصر الجديدة",lat:30.09276,lon:31.31484,r:900,w:10,school:true},
 {ar:"شارع الطيران — مدينة نصر",lat:30.07580,lon:31.32180,r:700,w:9,school:true},
 {ar:"التسعين الشمالي — التجمع الخامس",lat:30.02117,lon:31.41152,r:1500,w:12,school:true},
 {ar:"ميدان العباسية",lat:30.07352,lon:31.28502,r:700,w:8},
 {ar:"ميدان رمسيس",lat:30.06148,lon:31.24660,r:800,w:8},
 {ar:"كوبري 6 أكتوبر",lat:30.04920,lon:31.23210,r:1500,w:12},
 {ar:"كورنيش النيل — وسط البلد",lat:30.08002,lon:31.23081,r:800,w:9},
 {ar:"شارع صلاح سالم",lat:30.07415,lon:31.30238,r:900,w:9},
 {ar:"الأوتوستراد — مدينة نصر",lat:30.04790,lon:31.28283,r:900,w:10},
 {ar:"محور 26 يوليو",lat:30.06088,lon:31.18146,r:1500,w:11},
 {ar:"شارع الهرم",lat:30.00319,lon:31.18526,r:1200,w:10}
];
function hav(la1,lo1,la2,lo2){const R=6371000,r=Math.PI/180,dla=(la2-la1)*r,dlo=(lo2-lo1)*r;
 const a=Math.sin(dla/2)**2+Math.cos(la1*r)*Math.cos(la2*r)*Math.sin(dlo/2)**2;return 2*R*Math.asin(Math.sqrt(a))}
const inEG=p=>!!p&&p.lat>=EG.la1&&p.lat<=EG.la2&&p.lon>=EG.lo1&&p.lon<=EG.lo2;
// أوقات الزحمة في مصر: الأسبوع الدراسي/الشغل من حد لخميس، والويك إند جمعة وسبت.
function peak(d){const dow=d.getDay(),h=d.getHours()+d.getMinutes()/60,W=(a,b)=>h>=a&&h<b;
 if(dow<=4){
  if(W(7,10))return{f:1,l:"وقت الذروة الصبح (المدارس والشغل)",tip:"لو تقدر تمشي بعد 10 الصبح، الزحمة بتخف بشكل واضح."};
  if(W(13,16.5))return{f:.85,l:"وقت خروج المدارس والعصر",tip:"بعد 5 العصر بيخف شوية، وبعد 8 بالليل بيبقى أهدى."};
  if(W(17.5,20.5))return{f:.8,l:"وقت الذروة بالليل",tip:"بعد 8:30 بالليل بيخف."};
  if(W(10,13))return{f:.45,l:"وقت متوسط الزحمة",tip:""};
  if(W(20.5,23))return{f:.4,l:"زحمة خفيفة",tip:""};
  return{f:.1,l:"وقت هادي",tip:""};
 }
 if(dow===5){
  if(W(12,14))return{f:.6,l:"وقت صلاة الجمعة",tip:""};
  if(W(18,23))return{f:.75,l:"خروج الجمعة بالليل",tip:"بعد 10 بالليل بيخف."};
  return{f:.25,l:"الجمعة عادةً أهدى",tip:""};
 }
 if(W(11,14))return{f:.55,l:"زحمة الضهر يوم السبت",tip:""};
 if(W(18,23))return{f:.7,l:"زحمة السبت بالليل",tip:"بعد 10 بالليل بيخف."};
 return{f:.25,l:"السبت عادةً أهدى",tip:""};
}
const tw=d=>{const h=d.getHours(),m=d.getMinutes();return ((h%12)||12)+":"+String(m).padStart(2,"0")+" "+(h<12?"ص":"م")};
// الوقت اللي هيتمشي فيه: من خانة الوقت، أو دلوقتي لو فاضية
function whenDate(){const v=($("plWhen")&&$("plWhen").value||"").trim(),d=new Date();
 const m=v.match(/^(\d{1,2}):(\d{2})$/);
 if(m){const t=new Date(d);t.setHours(+m[1],+m[2],0,0);if(t.getTime()<d.getTime()-5*60000)t.setDate(t.getDate()+1);return t}
 return d}
function analyze(o){o=o||{};
 const when=o.when||whenDate();
 const country=(typeof S!=="undefined"&&S.country)||"EG";
 if(country!=="EG")return{supported:false,country};
 if(!inEG(o.a)||!inEG(o.b))return{supported:false,country,outside:true};
 const cs=o.geom&&o.geom.coordinates;
 if(!cs||!cs.length)return{supported:true,noGeom:true};
 const dow=when.getDay(),pk=peak(when);
 const matched=[];
 for(const c of COR){
  if(c.school&&dow>4)continue;
  for(let i=0;i<cs.length;i++){
   if(hav(c.lat,c.lon,cs[i][1],cs[i][0])<=c.r){matched.push(c);break}
  }
 }
 const base=Math.round((o.sec||0)*(o.rtm||1)/60);
 let low=0,high=0,generic=false;
 const wsum=matched.reduce((s,c)=>s+c.w,0);
 if(wsum){low=Math.round(wsum*pk.f*.7);high=Math.round(wsum*pk.f*1.35)}
 else if(pk.f>=.5&&base>=8){generic=true;low=Math.round(base*.12*pk.f);high=Math.round(base*.3*pk.f)}
 if(high&&high<=low)high=low+2;
 if(high>90){high=90;if(low>75)low=75}
 return{supported:true,when,dow,pk,matched:matched.map(c=>c.ar),low,high,base,generic,rt:(o.rtm||1)>1};
}
function html(tr){if(!tr)return"";
 if(!tr.supported){
  return `<small class="trnote">${tr.outside?"الطريق ده مش جوه مصر، فمفيش عندنا بيانات زحمة ليه":"مفيش عندنا بيانات زحمة موثوقة للبلد دي"}، فوقت الرحلة تقديري من غير زحمة.</small>`}
 if(tr.noGeom)return"";
 const head=`${WD[tr.dow]} ${tw(tr.when)} — ${tr.pk.l}`;
 if(tr.low>=4){
  const who=tr.matched.length?`الطريق بتعدّي على: <b>${tr.matched.join("، ")}</b>.`:(tr.generic?`مفيش منطقة من قائمتنا على الطريق، بس ده وقت ذروة فالتقدير إن الطريق هيبقى أبطأ.`:"");
  return `<div class="alert warn trw"><b>⚠️ زحمة متوقعة: من ${tr.low} لـ ${tr.high} دقيقة زيادة</b>
  <div>${who}</div><div>${head}.</div>
  <div>الوقت على الطريق يبقى <b>من ${tr.base+tr.low} لـ ${tr.base+tr.high} دقيقة</b> بدل ${tr.base} دقيقة من غير زحمة${tr.rt?" (رايح جاي، والزيادة محسوبة على الاتجاهين؛ وقت الرجوع ممكن يختلف)":""}.</div>
  ${tr.pk.tip?`<div>${tr.pk.tip}</div>`:""}
  <small>ده تقدير عام من التطبيق على حسب وقت اليوم ويوم الأسبوع وقائمة مناطق معروفة بالزحمة في القاهرة، مش زحمة حية. مفيش عندنا إشارات ولا حوادث ولا إغلاقات، والوقت الحقيقي بيختلف.</small></div>`}
 const m=tr.matched.length?`، بس الطريق بتعدّي على ${tr.matched.join("، ")} اللي بتتزحم عادةً في أوقات تانية`:"";
 return `<div class="alert ok trw"><b>الوقت ده بره الذروة</b><div>${head}. مفيش زيادة متوقعة${m}.</div><small>تقدير عام من التطبيق، مش زحمة حية.</small></div>`;
}
window.TAFTRAFFIC={analyze,html,peak,whenDate,COR};
})();
