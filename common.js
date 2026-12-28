var TK='esgs.token',KEYS=['esg.s','esg.m','esg.m2','esg.pr','esg.pg','esg.sw'];
var tok=()=>{try{return localStorage.getItem(TK)||''}catch(e){return''}};
async function call(a,o,x){let r;try{r=await fetch(API,Object.assign({method:'POST',headers:{'content-type':'application/json','x-esg':tok()},body:JSON.stringify(Object.assign({a},o))},x))}catch(e){if(e&&e.name==='AbortError')throw e;throw{code:'net'}}
 let d={};try{d=await r.json()}catch(e){}if(!r.ok)throw{code:d.error||'server'};return d}
/* энэ төхөөрөмж дээрх хувийн мэдээллийг арилгана (өөр хүн нэвтрэх үед) */
async function wipe(){Object.keys(localStorage).filter(k=>k.startsWith('esg.')||k==='esgs.uid').forEach(k=>localStorage.removeItem(k));await new Promise(r=>{const q=indexedDB.deleteDatabase('esguur');q.onsuccess=q.onerror=q.onblocked=()=>r()})}
async function leave(){try{await call('logout')}catch(e){}localStorage.removeItem(TK)}
