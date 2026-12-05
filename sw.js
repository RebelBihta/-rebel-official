/* REBEL OFFICIAL PWA service worker. Never cache streamed media or third-party pages. */
'use strict';
const CACHE='rebel-official-shell-v1';
const SHELL=[
 './','./index.html','./offline.html','./rebel-player.html','./rebel-player.css','./rebel-player.js','./pwa.js','./music.html','./arcade.html',
 './manifest.webmanifest','./app-icon.svg','./style.css?v=4','./extras.css?v=4',
 './config.js?v=4','./app.js?v=4','./extras.js?v=4','./favicon.png','./logo.png','./profile.jpg','./banner.jpg'
];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(req.destination==='audio'||req.destination==='video')return;
 if(req.mode==='navigate'){
  event.respondWith(fetch(req).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy))}return response}).catch(()=>caches.match(req).then(hit=>hit||caches.match('./index.html')||caches.match('./offline.html'))));
  return;
 }
 event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(response=>{if(response&&response.ok&&url.origin===self.location.origin){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy))}return response}).catch(()=>hit)));
});
