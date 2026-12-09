import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root=process.cwd();
const ignored=new Set(['.git','node_modules']);
const required=['index.html','tv-home.html','entertainment.html','gaming.html','arcade.html','realms.html','movies.html','anime.html','quotes.html','music.html','creator-studio.html','reels.html','rebel-journal.html','wallpapers.html','privacy.html','terms.html'];
const errors=[];
const featuredCataloguePath=path.join(root,'content','featured-posters.json');
if(!fs.existsSync(featuredCataloguePath))errors.push('Missing shared featured poster catalogue');
else{
 try{
  const catalogue=JSON.parse(fs.readFileSync(featuredCataloguePath,'utf8'));
  if(catalogue.schema!=='rebel-featured-catalogue-v1'||!Array.isArray(catalogue.items)||!catalogue.items.length)errors.push('Featured poster catalogue schema/items are invalid');
  const allowedDestinations=new Set(['movies.html','anime.html','trailers.html','series.html']);
  for(const item of (catalogue.items||[])){
   if(!item.title||!/^https:\/\//i.test(item.posterUrl||'')||!allowedDestinations.has(item.destination)||!item.trailerQuery)errors.push('Featured poster entry is missing a safe HTTPS image, destination or official trailer query');
  }
 }catch(error){errors.push('Featured poster catalogue JSON is invalid: '+error.message)}
}
const liveTilesPath=path.join(root,'content','live-tiles.json');
if(!fs.existsSync(liveTilesPath))errors.push('Missing shared live home tiles feed');
else{
 try{
  const feed=JSON.parse(fs.readFileSync(liveTilesPath,'utf8'));
  if(feed.schema!=='rebel-live-tiles-v1'||!Array.isArray(feed.items)||!feed.items.length||feed.items.length>12)errors.push('Live home tiles feed schema/items are invalid');
  const allowedTiles=new Set(['movies.html','anime.html','gaming.html','arcade.html','music.html','live.html','realms.html','reels.html','community.html','photography.html','connect.html','quotes.html','trailers.html','series.html']);
  for(const item of (feed.items||[])){
   if(!item.title||item.title.length>32||!allowedTiles.has(item.destination)||typeof item.subtitle!=='string'||item.subtitle.length>70)errors.push('Live tile is missing valid title, subtitle or safe destination');
   if(item.posterUrl&&!/^https:\/\//i.test(item.posterUrl))errors.push('Live tile artwork must use HTTPS');
  }
 }catch(error){errors.push('Live home tiles JSON is invalid: '+error.message)}
}
const homeHtml=fs.existsSync(path.join(root,'index.html'))?fs.readFileSync(path.join(root,'index.html'),'utf8'):'';
if(!homeHtml.includes('home-live-showcase.css?v=1')||!homeHtml.includes('home-live-showcase.js?v=1'))errors.push('Homepage V17 live showcase assets are not loaded');
const homeShowcaseJs=fs.existsSync(path.join(root,'home-live-showcase.js'))?fs.readFileSync(path.join(root,'home-live-showcase.js'),'utf8'):'';
if(!homeShowcaseJs.includes('content/live-tiles.json')||!homeShowcaseJs.includes('content/featured-posters.json')||!homeShowcaseJs.includes('safeDestinations'))errors.push('Homepage V17 feed rendering or safe destination allowlist is missing');
const nativeHome=fs.existsSync(path.join(root,'android-app/app/src/main/java/com/therebelofficial/app/RebelHomeView.kt'))?fs.readFileSync(path.join(root,'android-app/app/src/main/java/com/therebelofficial/app/RebelHomeView.kt'),'utf8'):'';
const nativeTv=fs.existsSync(path.join(root,'android-app/app/src/main/java/com/therebelofficial/app/TvMainActivity.kt'))?fs.readFileSync(path.join(root,'android-app/app/src/main/java/com/therebelofficial/app/TvMainActivity.kt'),'utf8'):'';
if(!nativeHome.includes('RebelLiveTiles.load')||!nativeTv.includes('RebelLiveTiles.load'))errors.push('Android phone and TV must both consume the live home tile feed');
const trailersHtml=fs.existsSync(path.join(root,'trailers.html'))?fs.readFileSync(path.join(root,'trailers.html'),'utf8'):'';
if(!trailersHtml.includes('rebel-trailer-studio.js?v=2'))errors.push('REBEL Trailer Studio v3.6 remote catalogue script is not loaded');

for(const file of ['device-optimization.css','device-optimization.js'])if(!fs.existsSync(path.join(root,file)))errors.push('Missing device optimization asset: '+file);
const appSource=fs.existsSync(path.join(root,'app.js'))?fs.readFileSync(path.join(root,'app.js'),'utf8'):'';
if(!appSource.includes('device-optimization.css?v=2')||!appSource.includes('device-optimization.js?v=3')||!appSource.includes('rebel-v16-premium.css?v=1'))errors.push('Shared device optimization is not loaded by the core app shell');
const deviceJs=fs.existsSync(path.join(root,'device-optimization.js'))?fs.readFileSync(path.join(root,'device-optimization.js'),'utf8'):'';
if(!deviceJs.includes('rebel-tv')||!deviceJs.includes('ArrowRight')||!deviceJs.includes('ArrowLeft'))errors.push('Android TV remote navigation support is incomplete');
const tvPlayerJs=fs.existsSync(path.join(root,'tv-player-controls.js'))?fs.readFileSync(path.join(root,'tv-player-controls.js'),'utf8'):'';
const tvPlayerCss=fs.existsSync(path.join(root,'tv-player-controls.css'))?fs.readFileSync(path.join(root,'tv-player-controls.css'),'utf8'):'';
if(!tvPlayerJs.includes('ENABLE REMOTE CONTROLS')||!tvPlayerJs.includes('FULLSCREEN')||!tvPlayerJs.includes('VOL +')||!tvPlayerJs.includes('EXIT FULLSCREEN')||!tvPlayerJs.includes('fullscreenchange')||!tvPlayerJs.includes('MediaPlayPause'))errors.push('REBEL TV remote player controls are incomplete');
if(!tvPlayerCss.includes('tv-player-controls')||!tvPlayerCss.includes(':focus'))errors.push('REBEL TV player focus styles are missing');
for(const page of ['movies.html','rebel-player.html']){const html=fs.existsSync(path.join(root,page))?fs.readFileSync(path.join(root,page),'utf8'):'';if(!html.includes('tv-player-controls.css?v=2')||!html.includes('tv-player-controls.js?v=2'))errors.push('REBEL TV player controls are not loaded on '+page);}
const tvHome=fs.existsSync(path.join(root,'tv-home.html'))?fs.readFileSync(path.join(root,'tv-home.html'),'utf8'):'';
const tvCss=fs.existsSync(path.join(root,'tv-home.css'))?fs.readFileSync(path.join(root,'tv-home.css'),'utf8'):'';
if(!tvHome.includes('tv-home.css?v=1')||!tvHome.includes('tv-home.js?v=1')||!tvHome.includes('device-optimization.css?v=2'))errors.push('REBEL TV Home page is missing its required assets');
for(const target of ['movies.html','goldmines.html','anime.html','my-list.html','arcade.html','realms.html','gaming.html','music.html','live.html','rebel-player.html','creator-studio.html'])if(!tvHome.includes('href="'+target+'"'))errors.push('REBEL TV Home shortcut missing: '+target);
if(!tvCss.includes('prefers-reduced-motion')||!tvCss.includes('rebel-tv'))errors.push('REBEL TV Home remote focus or reduced-motion styles are missing');
const adsenseLoader=fs.existsSync(path.join(root,'adsense.js'))?fs.readFileSync(path.join(root,'adsense.js'),'utf8'):'';
const siteConfig=fs.existsSync(path.join(root,'config.js'))?fs.readFileSync(path.join(root,'config.js'),'utf8'):'';
if(!adsenseLoader.includes('adsbygoogle.js')||!adsenseLoader.includes('adsenseClientId'))errors.push('Guarded AdSense loader is missing or incomplete');
if(!siteConfig.includes('adsenseClientId'))errors.push('AdSense publisher ID setting is missing from config.js');
for(const page of ['index.html','rebel-journal.html']){const html=fs.existsSync(path.join(root,page))?fs.readFileSync(path.join(root,page),'utf8'):'';if(!html.includes('adsense.js'))errors.push('AdSense connection loader is not included in '+page);}
for(const page of ['rebel-journal.html','privacy.html','terms.html'])if(!fs.existsSync(path.join(root,page)))errors.push('Missing AdSense readiness page: '+page);
const journal=fs.existsSync(path.join(root,'rebel-journal.html'))?fs.readFileSync(path.join(root,'rebel-journal.html'),'utf8'):'';
for(const topic of ['gaming-setup','mobile-reels','bike-checklist'])if(!journal.includes('id="'+topic+'"'))errors.push('REBEL Journal article missing: '+topic);

const themePages=['index.html','gaming.html','arcade.html','realms.html','movies.html','music.html','quotes.html','creator-studio.html','reels.html','rebel-browser.html','about.html','anime.html','bike.html','community.html','contact.html','live.html','photography.html','profile.html','rebel-player.html','rebel-stream.html','social.html','source-studio.html','trailers.html','travel.html','download.html','realm.html','realm-game.html','realm-ops.html','rebel-city-3d.html','game-details.html','memory.html','search.html','offline.html'];
for(const file of ['theme-studio.js','theme-studio.css','theme-layouts.css','sw.js'])if(!fs.existsSync(path.join(root,file)))errors.push('Missing theme system file: '+file);
const themeJs=fs.existsSync(path.join(root,'theme-studio.js'))?fs.readFileSync(path.join(root,'theme-studio.js'),'utf8'):'';
const themeCss=fs.existsSync(path.join(root,'theme-layouts.css'))?fs.readFileSync(path.join(root,'theme-layouts.css'),'utf8'):'';
const sw=fs.existsSync(path.join(root,'sw.js'))?fs.readFileSync(path.join(root,'sw.js'),'utf8'):'';
if(!sw.includes('content/featured-posters.json')||!sw.includes('rebel-trailer-studio.js?v=2'))errors.push('PWA shell is missing remote featured catalogue assets');
if(!sw.includes('rebel-official-v83-featured-intel-youtube')||!sw.includes('entertainment.html')||!sw.includes('entertainment-home.css?v=1')||!sw.includes('entertainment-home.js?v=1'))errors.push('PWA shell is missing REBEL Entertainment Home assets');
if(!sw.includes('rebel-official-v83-featured-intel-youtube')||!sw.includes('device-optimization.css?v=2')||!sw.includes('device-optimization.js?v=1')||!sw.includes('rebel-v16-premium.css?v=1'))errors.push('PWA shell cache is missing current device optimization assets');
for(const id of ['rebel-red','royal-gold','cyber-neon','midnight','pure-light','emerald','liquid-glass'])if(!themeJs.includes("id:'"+id+"'"))errors.push('Theme Studio is missing theme: '+id);
for(const [theme,layout] of [['rebel-red','cinematic'],['royal-gold','luxury'],['cyber-neon','gaming'],['midnight','midnight'],['pure-light','minimal'],['emerald','emerald'],['liquid-glass','glass']])if(!themeJs.includes("'"+theme+"':'"+layout+"'"))errors.push('Theme-to-layout mapping is missing or not unique: '+theme+' → '+layout);
for(const layout of ['luxury','cinematic','gaming','minimal','midnight','emerald','glass'])if(!themeCss.includes('data-rebel-layout="'+layout+'"'))errors.push('Theme layout profile missing: '+layout);
if(!themeJs.includes('theme-layouts.css?v=3'))errors.push('Theme Studio does not load theme-layouts.css v3');
if(!sw.includes('theme-layouts.css?v=3')||!sw.includes("const CACHE='rebel-official-v83-featured-intel-youtube'"))errors.push('PWA shell cache is not updated for theme layouts v3 and REBEL Entertainment Home');
for(const file of themePages){const full=path.join(root,file);if(!fs.existsSync(full)){errors.push('Missing theme-enabled page: '+file);continue;}const html=fs.readFileSync(full,'utf8');if(!html.includes('theme-studio.css?v=9'))errors.push('Theme CSS cache version not refreshed in '+file);if(!html.includes('theme-studio.js?v=10'))errors.push('Theme JS cache version not refreshed in '+file);}

const entertainmentPage=fs.existsSync(path.join(root,'entertainment.html'))?fs.readFileSync(path.join(root,'entertainment.html'),'utf8'):'';
if(!entertainmentPage.includes('entertainment-home.css?v=1')||!entertainmentPage.includes('entertainment-home.js?v=1'))errors.push('REBEL Entertainment Home assets are not linked');
const entertainmentJs=fs.existsSync(path.join(root,'entertainment-home.js'))?fs.readFileSync(path.join(root,'entertainment-home.js'),'utf8'):'';
const unifiedSearchPage=fs.existsSync(path.join(root,'search.html'))?fs.readFileSync(path.join(root,'search.html'),'utf8'):'';
const unifiedSearchJs=fs.existsSync(path.join(root,'search.js'))?fs.readFileSync(path.join(root,'search.js'),'utf8'):'';
if(!['movie','anime','live','music','game','page','creator'].every(kind=>unifiedSearchPage.includes('data-kind="'+kind+'"')))errors.push('Unified Search is missing one or more entertainment category filters');
if(!unifiedSearchJs.includes('discoverCatalogues')||!unifiedSearchJs.includes("loadCatalogue('movies.html'")||!unifiedSearchJs.includes("loadCatalogue('anime.html'")||!unifiedSearchJs.includes("loadCatalogue('arcade.html'")||!unifiedSearchJs.includes("loadCatalogue('live.html'")||!unifiedSearchJs.includes('rebel-search-history-v2'))errors.push('Unified Search catalogue indexing or device-local recent search is missing');
if(!sw.includes('rebel-official-v83-featured-intel-youtube')||!sw.includes('search.css?v=2')||!sw.includes('search.js?v=3'))errors.push('PWA shell is missing Unified Search v2 assets');
if(!entertainmentJs.includes('rebel-entertainment-recent-v1')||!entertainmentJs.includes('eh-clear'))errors.push('REBEL Entertainment Home local history or clear action is missing');
const musicPage=fs.existsSync(path.join(root,'music.html'))?fs.readFileSync(path.join(root,'music.html'),'utf8'):'';
const musicHub=fs.existsSync(path.join(root,'music-hub.js'))?fs.readFileSync(path.join(root,'music-hub.js'),'utf8'):'';
const musicLibrary=fs.existsSync(path.join(root,'music-library.js'))?fs.readFileSync(path.join(root,'music-library.js'),'utf8'):'';
const miniBrowser=fs.existsSync(path.join(root,'rebel-mini-browser.js'))?fs.readFileSync(path.join(root,'rebel-mini-browser.js'),'utf8'):'';
for(const asset of ['music-hub.css?v=6','music-hub.js?v=2','music-library.js?v=7','rebel-mini-browser.css?v=2','rebel-mini-browser.js?v=2'])if(!musicPage.includes(asset))errors.push('Music page asset version missing: '+asset);
const escapedNewline='\\'+'\n';
if(musicPage.includes(escapedNewline))errors.push('Music page contains escaped newline text instead of markup whitespace');if(!musicHub.includes("rebel:music-search"))errors.push('Music quick search is not connected to the in-page mini browser');
if(!musicLibrary.includes("rebel:music-search"))errors.push('Song rows are missing in-page YouTube Music search actions');
if(!miniBrowser.includes("rebel:music-search"))errors.push('Mini browser is missing its music-search event handler');
if(!sw.includes('rebel-mini-browser.js?v=2')||!sw.includes('music-library.js?v=7'))errors.push('PWA shell is missing current V11 music assets');
const movieHubPage=fs.existsSync(path.join(root,'movies.html'))?fs.readFileSync(path.join(root,'movies.html'),'utf8'):'';
if(!movieHubPage.includes('moviebox-inspired.css?v=1')||!movieHubPage.includes('rebel-moviebox-redirect.js?v=2')||!movieHubPage.includes('rebel-hindi-movies.js?v=2'))errors.push('Movie Hub is missing Movie Box/Zoryva or Hindi cinema integration');
if(!sw.includes('moviebox-inspired.css?v=1')||!sw.includes('rebel-moviebox-redirect.js?v=2')||!sw.includes('rebel-hindi-movies.js?v=2'))errors.push('PWA shell is missing Movie Box/Zoryva and Hindi cinema assets');
const movieBoxScript=fs.existsSync(path.join(root,'rebel-moviebox-redirect.js'))?fs.readFileSync(path.join(root,'rebel-moviebox-redirect.js'),'utf8'):'';
const browserPage=fs.existsSync(path.join(root,'rebel-browser.html'))?fs.readFileSync(path.join(root,'rebel-browser.html'),'utf8'):'';
for(const host of ['movibox.net','movieboxhd.net','themoviebox.xyz','movieboxonline.net'])if(!movieBoxScript.includes(host))errors.push('Movie Box provider missing: '+host);
if(!movieBoxScript.includes('https://zoryva.me/')||!movieBoxScript.includes("section.id='rmMovieBox'")||!movieBoxScript.includes("z.id='rmZoryva'"))errors.push('Independent Zoryva Stream section is missing');
if(!browserPage.includes("new URLSearchParams(location.search).get('url')")||!browserPage.includes('function valid'))errors.push('REBEL Browser custom HTTPS redirect handling is missing');
const browserYoutubeJs=fs.existsSync(path.join(root,'rebel-browser-youtube.js'))?fs.readFileSync(path.join(root,'rebel-browser-youtube.js'),'utf8'):'';
if(!browserPage.includes('rebel-browser-youtube.js?v=2')||!browserYoutubeJs.includes("params.get('youtube')")||!browserYoutubeJs.includes("showPanel(youtubeQuery)"))errors.push('REBEL Browser direct YouTube query handoff is missing');
const nativeHomeSource=fs.existsSync(path.join(root,'android-app/app/src/main/java/com/therebelofficial/app/RebelHomeView.kt'))?fs.readFileSync(path.join(root,'android-app/app/src/main/java/com/therebelofficial/app/RebelHomeView.kt'),'utf8'):'';
if(!nativeHomeSource.includes('rebel-browser.html?youtube=')||nativeHomeSource.includes('trailers.html?q=" + Uri.encode(item.trailerQuery)'))errors.push('Android FEATURED INTEL cards must route trailer searches into REBEL Browser');
const goldminesPage=fs.existsSync(path.join(root,'goldmines.html'))?fs.readFileSync(path.join(root,'goldmines.html'),'utf8'):'';
const goldminesJs=fs.existsSync(path.join(root,'goldmines.js'))?fs.readFileSync(path.join(root,'goldmines.js'),'utf8'):'';
if(!goldminesPage.includes('goldmines.css?v=4')||!goldminesPage.includes('goldmines.js?v=9'))errors.push('Goldmines page asset versions are not current');
if(!goldminesPage.includes('id="gm-search"')||!goldminesPage.includes('id="gm-filters"'))errors.push('Goldmines catalogue search/filter controls are missing');
if(!goldminesJs.includes("search.addEventListener('input',render)")||!goldminesJs.includes('buildFilters()'))errors.push('Goldmines catalogue search or genre filtering is not wired');
if(!sw.includes('goldmines.js?v=9')||!sw.includes('goldmines.css?v=4'))errors.push('PWA shell is missing current Goldmines assets');
for(const file of required){if(!fs.existsSync(path.join(root,file)))errors.push('Missing required page: '+file);}
const wallpaperPage=fs.existsSync(path.join(root,'wallpapers.html'))?fs.readFileSync(path.join(root,'wallpapers.html'),'utf8'):'';\nconst wallpaperJs=fs.existsSync(path.join(root,'wallpapers.js'))?fs.readFileSync(path.join(root,'wallpapers.js'),'utf8'):'';\nconst wallpaperFeedPath=path.join(root,'content','wallpapers.json');\nif(!wallpaperPage.includes('wallpapers.css?v=1')||!wallpaperPage.includes('wallpapers.js?v=1'))errors.push('REBEL WALLPAPERS page assets are not linked');\nif(!wallpaperJs.includes('content/wallpapers.json')||!wallpaperJs.includes('downloadUrl')||!wallpaperJs.includes('wallpaper-search'))errors.push('REBEL WALLPAPERS gallery, search or download flow is incomplete');\nif(!fs.existsSync(wallpaperFeedPath))errors.push('Missing REBEL WALLPAPERS shared catalogue');\nelse{try{const feed=JSON.parse(fs.readFileSync(wallpaperFeedPath,'utf8'));if(feed.schema!=='rebel-wallpapers-v1'||!Array.isArray(feed.items))errors.push('REBEL WALLPAPERS catalogue schema is invalid');for(const item of feed.items||[])if(!item.title||!/^https:\\/\\//.test(item.previewUrl||'')||!/^https:\\/\\//.test(item.downloadUrl||''))errors.push('Wallpaper entry is missing title or safe HTTPS image URLs');}catch(error){errors.push('REBEL WALLPAPERS catalogue JSON is invalid: '+error.message)}}\nif(!nativeHomeSource.includes('"wallpapers.html"'))errors.push('Android dashboard must link directly to REBEL WALLPAPERS');\nif(!sw.includes('rebel-official-v84-rebel-wallpapers')||!sw.includes('wallpapers.html')||!sw.includes('content/wallpapers.json'))errors.push('PWA shell is missing REBEL WALLPAPERS assets or cache version');\n\nconst updateManifestPath=path.join(root,'app-update.json');
if(!fs.existsSync(updateManifestPath))errors.push('Missing Android update manifest');
else{
 try{
  const update=JSON.parse(fs.readFileSync(updateManifestPath,'utf8'));
  const versionName=String(update.versionName||'');
  const versionParts=versionName.split('.').map(Number);
  const releaseAsset='/app-v'+versionName+'/REBEL-OFFICIAL.apk';
  if(!Number.isInteger(update.versionCode)||update.versionCode<19||versionParts.length!==3||versionParts.some(n=>!Number.isInteger(n)||n<0)||!['fresh-install','in-place'].includes(update.installMode)||!String(update.apkUrl||'').startsWith('https://github.com/RebelBihta/-rebel-official/releases/download/')||!String(update.apkUrl||'').endsWith(releaseAsset)||!String(update.releaseUrl||'').endsWith('/releases/tag/app-v'+versionName))errors.push('Android update manifest version, install mode or versioned GitHub Release URLs are invalid');
 }catch(error){errors.push('Android update manifest JSON is invalid: '+error.message)}
}
const coreApp=fs.existsSync(path.join(root,'app.js'))?fs.readFileSync(path.join(root,'app.js'),'utf8'):'';
if(coreApp.includes('rebel-update.js'))errors.push('Website core shell still loads the Android APK update popup');
if(!sw.includes('rebel-official-v83-featured-intel-youtube')||sw.includes('rebel-update.js?v=1')||!sw.includes("url.pathname.endsWith('/app-update.json')"))errors.push('PWA cache or no-store native updater manifest handling is incomplete');

const connectPage=fs.existsSync(path.join(root,'connect.html'))?fs.readFileSync(path.join(root,'connect.html'),'utf8'):'';
const connectScript=fs.existsSync(path.join(root,'connect.js'))?fs.readFileSync(path.join(root,'connect.js'),'utf8'):'';
const connectCss=fs.existsSync(path.join(root,'connect.css'))?fs.readFileSync(path.join(root,'connect.css'),'utf8'):'';
const connectPrivacy=fs.existsSync(path.join(root,'REBEL_CONNECT_PRIVACY.html'))?fs.readFileSync(path.join(root,'REBEL_CONNECT_PRIVACY.html'),'utf8'):'';
if(!connectPage.includes('connect.css?v=6')||!connectPage.includes('connect.js?v=10')||!connectPage.includes('peerjs@1.5.4')||!connectPage.includes('id="own-phone"')||!connectPage.includes('id="inc"')||!connectPage.includes('id="copy-my-id"')||!connectPage.includes('id="share-my-id"')||!connectPage.includes('id="reconnect-peer"'))errors.push('REBEL CONNECT PeerJS page or incoming-call UI is incomplete');
if(!connectScript.includes('new Peer(')||!connectScript.includes('peer.connect(')||!connectScript.includes('peer.call(')||!connectScript.includes('getUserMedia')||!connectScript.includes('rebel-connect-contacts-v1')||!connectScript.includes('Only accept inbound channels from numbers the user explicitly saved')||!connectScript.includes('!contacts.some(item => item.num === number)')||!connectScript.includes('const HISTORY_KEY = \'rebel-connect-chat-history-v1\'')||!connectScript.includes('function persistHistory(number)')||!connectScript.includes('function readHistory(number)')||!connectScript.includes('unread[number] = Math.min(999')||connectScript.includes('signInWithPhoneNumber')||connectScript.includes('supabase'))errors.push('REBEL CONNECT must use PeerJS only, show session-only unread messages, and keep chat history out of persistent storage');
if(!connectScript.includes('function copyConnectId()')||!connectScript.includes('function shareConnectId()')||!connectScript.includes('function reconnectPeer()'))errors.push('REBEL CONNECT share-ID or manual reconnect controls are incomplete');
if(!connectPrivacy.includes('public PeerJS ID')||!connectPrivacy.includes('No OTP')||!connectPrivacy.includes('Android TV is explicitly excluded')||!connectCss.includes('.incoming-overlay')||!sw.includes('connect.html')||!sw.includes('connect.css?v=6')||!sw.includes('connect.js?v=10')||sw.includes('connect-config.js'))errors.push('REBEL CONNECT privacy, incoming call styles or PWA assets are incomplete');
function walk(dir){
  const out=[];
  for(const item of fs.readdirSync(dir,{withFileTypes:true})){
    if(ignored.has(item.name))continue;
    const full=path.join(dir,item.name);
    if(item.isDirectory())out.push(...walk(full));
    else out.push(full);
  }
  return out;
}
const files=walk(root);
const js=files.filter(f=>f.endsWith('.js'));
for(const file of js){
  const result=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
  if(result.status!==0)errors.push('JavaScript syntax error in '+path.relative(root,file)+': '+(result.stderr||result.stdout).trim());
}
const json=files.filter(f=>f.endsWith('.json')||f.endsWith('.webmanifest'));
for(const file of json){
  try{JSON.parse(fs.readFileSync(file,'utf8'));}
  catch(e){errors.push('Invalid JSON in '+path.relative(root,file)+': '+e.message);}
}
const pages=files.filter(f=>f.endsWith('.html'));
const refPattern=/\b(?:src|href)=["']([^"'<>]+)["']/gi;
for(const file of pages){
  const html=fs.readFileSync(file,'utf8');
  for(const match of html.matchAll(refPattern)){
    const raw=match[1].trim();
    if(!raw||/^(?:https?:|mailto:|tel:|upi:|data:|javascript:|\/\/|#)/i.test(raw))continue;
    const clean=decodeURIComponent(raw.split(/[?#]/,1)[0]);
    if(!clean||clean.startsWith('{'))continue;
    const target=path.resolve(path.dirname(file),clean);
    if(!target.startsWith(root+path.sep)&&target!==root)continue;
    if(!fs.existsSync(target))errors.push('Broken local reference in '+path.relative(root,file)+': '+raw);
  }
}

const livePage=fs.existsSync(path.join(root,'live.html'))?fs.readFileSync(path.join(root,'live.html'),'utf8'):'';
const liveJs=fs.existsSync(path.join(root,'live.js'))?fs.readFileSync(path.join(root,'live.js'),'utf8'):'';
if(!livePage.includes('live.css?v=7')||!livePage.includes('live.js?v=9')||!livePage.includes('load-hindi-github')||!livePage.includes('id="channel-search"')||!livePage.includes('id="channel-count"')||!livePage.includes('id="channel-tabs"')||!livePage.includes('id="channel-categories"')||!livePage.includes('id="channel-sort"')||!livePage.includes('id="channel-language"')||!livePage.includes('id="channel-quality"')||!livePage.includes('id="epg-url"')||!livePage.includes('id="load-epg"'))errors.push('Live TV playlist controls, search, category or view controls are missing');
if(!liveJs.includes('https://iptv-org.github.io/iptv/countries/in.m3u')||!liveJs.includes('raw.githubusercontent.com/iptv-org/iptv/gh-pages/countries/in.m3u')||!liveJs.includes('parseM3U')||!liveJs.includes('mode:\'cors\'')||!liveJs.includes("split(/\\r?\\n/)")||!liveJs.includes("video.canPlayType('application/vnd.apple.mpegurl')")||!liveJs.includes("$('channel-search').addEventListener('input',render)")||!liveJs.includes('let filtered=channels.filter')||!liveJs.includes('function toggleFavourite')||!liveJs.includes('function recordRecent')||!liveJs.includes('function renderCategories')||!liveJs.includes("channel-sort').addEventListener")||!liveJs.includes("activeSort==='az'")||!liveJs.includes("activeSort==='za'")||!liveJs.includes('function loadEpg')||!liveJs.includes('function xmltvTime')||!liveJs.includes("$('channel-language').addEventListener")||!liveJs.includes("$('channel-quality').addEventListener")||!liveJs.includes('tvg-logo=')||!liveJs.includes('STORE_FAV')||!liveJs.includes('STORE_RECENT'))errors.push('IPTV loader, search, logos, categories, favourites or recent history is missing');

const libraryPage=fs.existsSync(path.join(root,'my-list.html'))?fs.readFileSync(path.join(root,'my-list.html'),'utf8'):'';
const libraryCss=fs.existsSync(path.join(root,'my-list.css'))?fs.readFileSync(path.join(root,'my-list.css'),'utf8'):'';
const libraryJs=fs.existsSync(path.join(root,'my-list.js'))?fs.readFileSync(path.join(root,'my-list.js'),'utf8'):'';
const animeZone=fs.existsSync(path.join(root,'anime-zone.js'))?fs.readFileSync(path.join(root,'anime-zone.js'),'utf8'):'';
const cinemaDetails=fs.existsSync(path.join(root,'rebel-cinema-details.js'))?fs.readFileSync(path.join(root,'rebel-cinema-details.js'),'utf8'):'';
if(!libraryPage.includes('my-list.css?v=2')||!libraryPage.includes('my-list.js?v=2')||!libraryPage.includes('data-tab="recent"'))errors.push('Unified My Library page or category controls are missing');
for(const key of ['rebel-my-list-v1','rebel-anime-favourites-v1','rebelMusicFavouritesV1','rebel-live-favourites-v1','rebel-movie-recent-v1','rebel-anime-recent-v1','rebelMusicRecentV1','rebel-live-recent-v1','rebel-search-history-v2','rebel-entertainment-recent-v1'])if(!libraryJs.includes(key))errors.push('Unified My Library is missing existing local data source: '+key);
if(!animeZone.includes('rebel-anime-favourites-v1')||!animeZone.includes('rebel-anime-recent-v1')||!animeZone.includes('anime-library-save'))errors.push('Anime save and recent-history integration is missing');
if(!cinemaDetails.includes('rebel-movie-recent-v1')||!cinemaDetails.includes('resumeId'))errors.push('Cinema recent history or library resume handoff is missing');
if(!libraryJs.includes('rebel-watch-')||!libraryPage.includes('data-tab="continue"'))errors.push('Continue Watching does not use actual saved cinema progress');
if(!sw.includes('rebel-official-v83-featured-intel-youtube')||!sw.includes('my-list.css?v=2')||!sw.includes('my-list.js?v=2'))errors.push('PWA shell is missing Unified My Library assets');
if(!libraryCss.includes('prefers-reduced-motion')||!libraryCss.includes('focus-visible'))errors.push('Unified My Library accessibility styles are missing');

const homePage=fs.existsSync(path.join(root,'index.html'))?fs.readFileSync(path.join(root,'index.html'),'utf8'):'';
const homeCss=fs.existsSync(path.join(root,'rebel-v11-home.css'))?fs.readFileSync(path.join(root,'rebel-v11-home.css'),'utf8'):'';
const browserBridge=fs.existsSync(path.join(root,'rebel-browser-bridge.js'))?fs.readFileSync(path.join(root,'rebel-browser-bridge.js'),'utf8'):'';
if(!homePage.includes('id="all-rebel-sections"')||!homePage.includes('rebel-v11-home.css?v=1')||!homePage.includes('href="rebel-browser.html"'))errors.push('REBEL V11 homepage directory or Browser shortcut is missing');
for(const destination of ['entertainment.html','movies.html','tv-home.html','gaming.html','arcade.html','realms.html','aaa/universe.html','music.html','reels.html','quotes.html','photography.html','bike.html','travel.html','creator-studio.html','rebel-journal.html','community.html','social.html','search.html','rebel-browser.html','download.html','about.html','contact.html'])if(!homePage.includes('href="'+destination+'"'))errors.push('Homepage destination card missing: '+destination);
if(!homeCss.includes('.rui-grid')||!homeCss.includes('@media(max-width:620px)')||!homeCss.includes('prefers-reduced-motion'))errors.push('REBEL V11 homepage responsive/accessibility styles are incomplete');
if(!browserBridge.includes('rebel-browser.html')||!browserBridge.includes('mailto:')||!browserBridge.includes('data-no-rebel-browser'))errors.push('REBEL global browser redirect safety and protocol exclusions are missing');
if(!appSource.includes('/-rebel-official/rebel-browser-bridge.js?v=2')&&!themeJs.includes('rebel-browser-bridge.js?v=2'))errors.push('Global REBEL Browser bridge is not loaded by shared site scripts');
if(!appSource.includes('/-rebel-official/device-optimization.css?v=2')||!appSource.includes('/-rebel-official/device-optimization.js?v=3'))errors.push('Shared device optimization assets must use repository-root URLs and current cache versions');
if(!appSource.includes('DOMContentLoaded')||!appSource.includes('script[src*="theme-studio.js"]')||appSource.includes('theme-studio.js?v=6'))errors.push('Shared Theme Studio loader must avoid duplicate page includes and use the current asset version');
if(homePage.includes('rebel-browser-bridge.js?v=1'))errors.push('Homepage must not load a second stale Browser bridge script');
const homePerformance=fs.existsSync(path.join(root,'home-performance.css'))?fs.readFileSync(path.join(root,'home-performance.css'),'utf8'):'';
if(!homePage.includes('home-performance.css?v=1')||!homePerformance.includes('content-visibility: auto')||!homePerformance.includes('@media (max-width: 760px)')||!homePerformance.includes('prefers-reduced-motion'))errors.push('Homepage rendering and mobile performance layer is missing or incomplete');
if(homePage.includes('three.min.js')||homePage.includes('hero3d.js')||homePage.includes('home-future.js'))errors.push('Homepage must not download unused 3D or duplicate reveal scripts');
if(!homePage.includes('rel="preload" as="image" href="banner.jpg"'))errors.push('Homepage hero artwork preload is missing');
if(!sw.includes('home-performance.css?v=1'))errors.push('PWA shell is missing homepage performance CSS');

if(!tvPlayerJs.includes('FULLSCREEN NOT AVAILABLE IN THIS BROWSER')||!tvPlayerJs.includes('stalled')||!tvPlayerJs.includes('stopImmediatePropagation'))errors.push('REBEL TV player recovery and Back handling are incomplete');


const adminWorker=fs.existsSync(path.join(root,'cloudflare-worker/rebel-admin.js'))?fs.readFileSync(path.join(root,'cloudflare-worker/rebel-admin.js'),'utf8'):'';
const adminPage=fs.existsSync(path.join(root,'admin.html'))?fs.readFileSync(path.join(root,'admin.html'),'utf8'):'';
const creatorPage=fs.existsSync(path.join(root,'creator-studio.html'))?fs.readFileSync(path.join(root,'creator-studio.html'),'utf8'):'';
const creatorScript=fs.existsSync(path.join(root,'creator-studio.js'))?fs.readFileSync(path.join(root,'creator-studio.js'),'utf8'):'';
const adminSetup=fs.existsSync(path.join(root,'REBEL-ADMIN-SETUP.md'))?fs.readFileSync(path.join(root,'REBEL-ADMIN-SETUP.md'),'utf8'):'';
if(!adminWorker.includes('/auth/callback')||!adminWorker.includes('ALLOWED_GITHUB_LOGIN')||!adminWorker.includes('SESSION_KV')||!adminWorker.includes('SESSION_KV.delete')||!adminWorker.includes('x-rebel-request'))errors.push('REBEL Admin Worker must enforce GitHub OAuth, revocable KV sessions and protected API requests');
if(adminWorker.includes('x-rebel-admin-password')||adminWorker.includes('ADMIN_PASSWORD'))errors.push('Legacy shared admin password authentication must not return');
if(!adminPage.includes('SIGN IN WITH GITHUB')||adminPage.includes('x-rebel-admin-password')||!adminPage.includes('rebel_session='))errors.push('Admin Console must use the GitHub OAuth in-memory session flow');
if(!creatorPage.includes('creator-github-login')||creatorPage.includes('publish-admin-password')||!creatorScript.includes('/api/content/publish')||!creatorScript.includes('authorization')||!creatorScript.includes('/api/logout'))errors.push('Creator Studio must use the GitHub OAuth session for publishing and sign-out');
if(!adminSetup.includes('SESSION_KV')||!adminSetup.includes('GITHUB_CLIENT_SECRET')||!adminSetup.includes('ALLOWED_GITHUB_LOGIN'))errors.push('REBEL Admin deployment guide is missing OAuth/KV configuration steps');

if(errors.length){
  console.error('REBEL SITE CHECKS FAILED ('+errors.length+')');
  for(const error of errors)console.error(' - '+error);
  process.exit(1);
}
console.log('REBEL SITE CHECKS PASSED');
console.log('Validated '+js.length+' JavaScript files, '+json.length+' JSON files and local references in '+pages.length+' HTML pages.');
