/* عداد الزيارات: كل زيارة تُحسب مرة واحدة. الرقم يظهر فقط على جهاز فُتح منه الموقع بـ ?yosra=1 ، وزيارات ذلك الجهاز لا تُحسب */
(()=>{
const U='https://abacus.jasoncameron.dev/',N='/yosrastudy.com/',day='day-'+new Date(Date.now()+72e5).toISOString().slice(0,10);
if(!/(^|\.)yosrastudy\.(github\.io|com)$/.test(location.hostname))return;
const ls=(k,v)=>{try{if(v)localStorage.setItem(k,v);return localStorage.getItem(k)}catch(e){return v||null}};
const me=new URLSearchParams(location.search).get('yosra')==='1'?ls('yosra-me','1'):ls('yosra-me');
if(!me){
  try{if(sessionStorage.getItem('yosra-v'))return;sessionStorage.setItem('yosra-v','1')}catch(e){}
  ['visits',day].forEach(k=>fetch(U+'hit'+N+k,{keepalive:true}).catch(()=>{}));
  return;
}
if(!document.getElementById('q'))return;
const b=document.createElement('button');b.type='button';b.id='vis';
b.style.cssText='position:absolute;z-index:8;top:14px;inset-inline-start:16px;min-height:46px;padding:5px 14px;border:1.5px solid #d98ba0;border-radius:18px;background:#fff;color:#8c1d4b;font:700 14px/1.45 Almarai,Tahoma,sans-serif;text-align:right;cursor:pointer';
b.innerHTML='<span dir="rtl" style="display:flex;align-items:center;gap:7px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c2185b" stroke-width="2" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span><span id="vt" style="font-size:18px;font-weight:800">…</span> زيارة</span></span><span id="vd" dir="rtl" style="display:block;font-size:13px"></span>';
document.body.append(b);
const get=k=>fetch(U+'get'+N+k,{cache:'no-store'}).then(r=>r.status===404?{value:0}:r.ok?r.json():Promise.reject()).then(d=>d.value);
const load=()=>Promise.all([get('visits'),get(day)]).then(([t,d])=>{vt.textContent=t.toLocaleString('en');vd.textContent='اليوم: '+d.toLocaleString('en')}).catch(()=>{vd.textContent='تعذّر التحميل، اضغطي للتحديث'});
b.onclick=load;load();setInterval(()=>{if(!document.hidden)load()},60000);
})();
