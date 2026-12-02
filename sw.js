const C='daule-v4';
const CHART='https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
const JSPDF='https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js';
const A=['./','index.html','manifest.webmanifest','logo.png',CHART,JSPDF];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(a=>new Request(a,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&e.request.url!==CHART&&e.request.url!==JSPDF))return;
  e.respondWith((u.origin===location.origin?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));});
