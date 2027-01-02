// Сначала свежая версия из сети, без интернета берём сохранённую
const C='church';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','boot.js','scale.js','app.js','parse.js','files.js','schedule.js','config.js','supabase.js','logo.png','manifest.webmanifest','logo-192.png','onest-lat.woff2','onest-cyr.woff2'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.url,y)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))))});

// Уведомления: показать на экране, по нажатию открыть нужный раздел
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil((async()=>{await self.registration.showNotification(d.title||'Kirche Beckum',{body:d.body||'',icon:'logo-192.png',badge:'badge.png',tag:d.tag||'n',requireInteraction:!!d.hot,data:{url:d.url||'#inbox'}});
 try{if(navigator.setAppBadge&&d.n)await navigator.setAppBadge(d.n)}catch{}for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true}))c.postMessage({push:1})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data||{}).url||'#inbox';e.waitUntil((async()=>{const L=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of L)if('focus'in c){c.postMessage({go:u});try{await c.focus()}catch{}return}await self.clients.openWindow(self.registration.scope+u)})())});
