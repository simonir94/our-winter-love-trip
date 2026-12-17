const CACHE = 'winter-love-boutique-v5.5-verona-evening';
const TICKET_CACHE = 'winter-ticket-offline-v2';
const FILES = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('winter-love-boutique-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e => {
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 const u=new URL(r.url);
 if(u.pathname.includes('/biglietti/')&&u.pathname.endsWith('.pdf')){e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(TICKET_CACHE).then(c=>c.put(r,copy));}return res;}).catch(()=>caches.open(TICKET_CACHE).then(c=>c.match(r)).then(v=>v||Response.error())));return;}
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));}return res;}).catch(()=>caches.match('./index.html')));return;}
 e.respondWith(caches.match(r).then(v=>v||fetch(r).then(res=>{if(res.ok&&u.origin===self.location.origin){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;})));
});
