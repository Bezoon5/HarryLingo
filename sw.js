const CACHE='harrylingo-offline-v1';
const CORE=['./','./index.html','./data.js','./audio-map.js','./app.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const audio=(await (await fetch('./audio-map.js')).text()).match(/audio\/[a-f0-9]{12}\.mp3/g)||[];
 await cache.addAll([...CORE,...new Set(audio)].map(x=>x.startsWith('audio/')?'./'+x:x));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 event.respondWith((async()=>{const cached=await caches.match(event.request);if(cached)return cached;try{return await fetch(event.request)}catch{return event.request.mode==='navigate'?(await caches.match('./index.html')):Response.error()}})());
});
