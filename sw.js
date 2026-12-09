/* REBEL OFFICIAL V12 PWA shell. Never cache third-party pages or streamed media. */
'use strict';
const CACHE='rebel-official-v85-rebel-ai';
const SHELL=[
 './','./index.html','./ai.html','./rebel-ai.css?v=1','./rebel-ai.js?v=1','./rebel-browser.html','./rebel-browser-youtube.css?v=1','./rebel-browser-youtube.js?v=2','./rebel-browser-bridge.js?v=2','./rebel-v11-home.css?v=1','./home-performance.css?v=1','./tv-home.html','./tv-home.css?v=1','./tv-home.js?v=1','./entertainment.html','./series.html','./entertainment-home.css?v=1','./entertainment-home.js?v=1','./netmirror.html','./my-list.html','./explore.html','./goldmines.html','./search.html','./offline.html','./about.html','./gaming.html','./movies.html','./moviebox-inspired.css?v=1','./rebel-moviebox-redirect.js?v=2','./rebel-hindi-movies.js?v=2','./trailers.html','./source-studio.html','./music.html','./quotes.html','./wallpapers.html','./wallpapers.css?v=2','./wallpapers.js?v=2','./content/wallpapers.json',
 './arcade.html','./game-details.html','./realm-game.html','./realms.html','./community.html','./creator-studio.html','./connect.html','./REBEL_CONNECT_PRIVACY.html','./rebel-stream.html','./rebel-player.html','./tv-player-controls.css?v=2','./tv-player-controls.js?v=2','./live.html',
 './manifest.webmanifest','./app-icon.svg','./favicon.png','./logo.png','./profile.jpg','./banner.jpg',
 './connect.css?v=6','./connect.js?v=10','./style.css?v=4','./my-list.css?v=2','./my-list.js?v=2','./device-optimization.css?v=2','./rebel-v16-premium.css?v=1','./home-live-showcase.css?v=1','./home-live-showcase.js?v=1','./device-optimization.js?v=1','./device-optimization.js?v=3','./premium-ott.css?v=1','./ott-motion.js?v=1','./rebel-cinema-home.css?v=1','./rebel-cinema-home.js?v=1','./rebel-cinema-filters.css?v=1','./rebel-cinema-filters.js?v=1','./rebel-cinema-details.css?v=1','./rebel-cinema-details.js?v=3','./search.css?v=2','./search.js?v=2','./search.js?v=3','./theme-studio.css?v=9','./theme-layouts.css?v=3','./rebel-v17.css?v=17','./realms-v18.css?v=18','./realms-v19.css?v=19','./rebel-aaa-showcase.css?v=1','./arcade-cinema.css?v=1','./arcade-nextgen.css?v=1','./theme-studio.js?v=10','./rebel-trailer-studio.js?v=2','./extras.css?v=4','./luxury.css?v=1','./rebel-v11.css?v=11','./rebel-v11.js?v=11',
 './config.js?v=4','./app.js?v=6','./music-hub.css?v=5','./music-hub.js?v=2','./music-library.js?v=7','./rebel-mini-browser.css?v=2','./rebel-mini-browser.js?v=2','./extras.js?v=4','./pwa.js','./rebel-player.css','./rebel-player.js',
 './rebel-stream.css','./rebel-stream.js','./arcade.css?v=3','./arcade-library.css?v=2','./arcade-audio.css?v=1','./realm-game.css?v=1','./game-details.css?v=1','./arcade-config.js','./player.js?v=3','./arcade-core.js?v=4','./arcade-audio.js?v=1','./arcade-library.js?v=4','./arcade-cinema.js?v=1','./rebel-aaa-showcase.js?v=1','./rebel-v17.js?v=17','./realms-v12.js?v=12','./realms-v18.js?v=18','./realms-v19.js?v=19','./arcade-nextgen.js?v=2','./realm-game.js?v=1','./game-details.js?v=1','./live.css?v=7','./live.js?v=9','./creator-studio.css?v=1','./creator-studio.js?v=11','./arcade.css?v=3','./community.css?v=1','./content-feed.css?v=11','./content-feed.js?v=11','./content/rebel-content.json','./content/featured-posters.json','./content/live-tiles.json','./goldmines.css?v=4','./goldmines.js?v=9','./rebel-player-ux-v2.js?v=2','./rebel-smart-player.js?v=2'
];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>{if(!self.registration.active)return self.skipWaiting()}));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(url.pathname.endsWith('/app-update.json')){event.respondWith(fetch(req,{cache:'no-store'}));return}
 if(url.pathname.endsWith('/content/featured-posters.json')||url.pathname.endsWith('/content/live-tiles.json')||url.pathname.endsWith('/content/wallpapers.json')){
  event.respondWith(fetch(req,{cache:'no-store'}).then(response=>{
   if(response&&response.ok)caches.open(CACHE).then(cache=>cache.put(req,response.clone()));
   return response;
  }).catch(()=>caches.match(req)));
  return;
 }
 if(req.destination==='audio'||req.destination==='video')return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).then(response=>{if(response&&response.ok)caches.open(CACHE).then(cache=>cache.put(req,response.clone()));return response}).catch(()=>caches.match(req).then(hit=>hit||caches.match('./index.html')||caches.match('./offline.html'))));return}
 event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(response=>{if(response&&response.ok)caches.open(CACHE).then(cache=>cache.put(req,response.clone()));return response}).catch(()=>hit)));
});