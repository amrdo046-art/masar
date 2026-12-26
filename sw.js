const cache='masar-web-3002';
const paths=['./offline.html','./index.html','./leaflet.js','./leaflet.css','./field.js?v=3002','./field.css?v=3002','./favicon.svg','./icon192.png','./icon512.png','./manifest.webmanifest','./cairo.woff2'].map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('masar-web-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||e.request.url.indexOf(self.registration.scope)!==0)return;
 if(e.request.mode==='navigate') e.respondWith(fetch(e.request).catch(()=>caches.match(new URL('./offline.html',self.registration.scope).href)));
 else if(paths.includes(e.request.url))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
