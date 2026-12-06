(() => {
'use strict';
const $ = id => document.getElementById(id);
const video = $('live-video');
let hls = null, channels = [];
const STORE_FAV='rebel-live-favourites-v1', STORE_RECENT='rebel-live-recent-v1';
let activeView='all', activeCategory='all', activeSort='default';
const readStore=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback;}catch(_){return fallback;}};
let favourites=readStore(STORE_FAV,[]), recent=readStore(STORE_RECENT,[]);
if(!Array.isArray(favourites))favourites=[];if(!Array.isArray(recent))recent=[];
const saveStore=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));}catch(_){$('player-status').textContent='BROWSER STORAGE UNAVAILABLE';}};
const safeLogo=value=>{try{const u=new URL(value);return u.protocol==='https:'?u.href:'';}catch(_){return '';}};
const channelKey=ch=>String(ch.url||'');
const PLAYLISTS = [
  'https://iptv-org.github.io/iptv/countries/in.m3u',
  'https://raw.githubusercontent.com/iptv-org/iptv/gh-pages/countries/in.m3u',
  'https://cdn.jsdelivr.net/gh/iptv-org/iptv@gh-pages/countries/in.m3u',
  'https://iptv-org.github.io/iptv/languages/hin.m3u',
  'https://raw.githubusercontent.com/iptv-org/iptv/gh-pages/languages/hin.m3u'
];
const isHttps = value => { try { const u=new URL(value.trim()); return u.protocol==='https:'&&!u.username&&!u.password&&!/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(u.hostname); } catch (_) { return false; } };
const streamKind = value => {
  if (!isHttps(value)) return '';
  let u; try { u=new URL(value); } catch (_) { return ''; }
  const path=u.pathname.toLowerCase();
  if (/\.m3u8$/.test(path)) return 'hls';
  if (/\.mpd$/.test(path)) return 'dash';
  if (/\.(mp4|m4v|webm|ogg)$/.test(path)) return 'file';
  if (/\.(ts|m2ts)$/.test(path)) return 'transport';
  return '';
};
function stopPlayback(){
  if(hls){hls.destroy();hls=null;}
  video.pause();video.removeAttribute('src');video.load();
}
function play(url,title){
  const kind=streamKind(url);
  if(!kind){$('player-status').textContent='UNSUPPORTED OR NON-HTTPS STREAM';return;}
  stopPlayback();$('player-placeholder').hidden=true;$('player-status').textContent='LOADING '+title.toUpperCase();
  $('stream-url').value=url;
  if(kind==='hls'){
    if(window.Hls&&Hls.isSupported()){
      hls=new Hls({enableWorker:true,lowLatencyMode:true,backBufferLength:30});
      hls.loadSource(url);hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED,()=>{$('player-status').textContent='READY · TAP PLAY';video.play().catch(()=>{$('player-status').textContent='READY · PRESS PLAY';});});
      hls.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal){$('player-status').textContent='STREAM ERROR · SOURCE/CORS/OFFLINE';$('player-placeholder').hidden=false;}});
    } else if(video.canPlayType('application/vnd.apple.mpegurl')){
      video.src=url;video.play().then(()=>$('player-status').textContent='PLAYING').catch(()=>$('player-status').textContent='TAP PLAY');
    } else $('player-status').textContent='HLS NOT SUPPORTED ON THIS DEVICE';
  } else if(kind==='file'){
    video.src=url;video.play().then(()=>$('player-status').textContent='PLAYING').catch(()=>$('player-status').textContent='SOURCE READY · PRESS PLAY');
  } else if(kind==='dash'){
    if(window.dashjs){const player=dashjs.MediaPlayer().create();player.initialize(video,url,true);$('player-status').textContent='DASH STREAM LOADING';}
    else $('player-status').textContent='DASH PLAYER LIBRARY UNAVAILABLE';
  } else {
    $('player-status').textContent='MPEG-TS NOT SUPPORTED DIRECTLY IN THIS BROWSER';
    $('player-placeholder').hidden=false;
  }
}
function isYoutubeUrl(value){try{const u=new URL(value);return u.protocol==='https:'&&(u.hostname==='youtube.com'||u.hostname.endsWith('.youtube.com')||u.hostname==='youtu.be');}catch(_){return false;}}
function parseM3U(text){
  const lines=String(text).replace(/^\uFEFF/,'').split(/\r?\n/);const parsed=[];let meta=null;
  for(const raw of lines){const line=raw.trim();if(!line)continue;
    if(line.startsWith('#EXTINF')){
      const comma=line.lastIndexOf(',');
      meta={name:comma>=0?line.slice(comma+1).trim():'Live channel',logo:(line.match(/tvg-logo="([^"]+)"/i)||[])[1]||'',id:(line.match(/tvg-id="([^"]+)"/i)||[])[1]||'',group:(line.match(/group-title="([^"]+)"/i)||[])[1]||'India'};
    }else if(!line.startsWith('#')){
      const type=streamKind(line)||(isYoutubeUrl(line)?'youtube':'');
      if(type&&!parsed.some(ch=>ch.url===line))parsed.push({... (meta||{name:'Live channel',logo:'',group:'India'}),url:line,type});
      meta=null;
    }
  }
  return parsed;
}
async function fetchPlaylist(url){
  const response=await fetch(url,{method:'GET',mode:'cors',credentials:'omit',cache:'no-store',headers:{'Accept':'application/vnd.apple.mpegurl, audio/x-mpegurl, text/plain, */*'}});
  if(!response.ok)throw new Error('HTTP '+response.status);
  const body=await response.text();
  if(!body.trimStart().startsWith('#EXTM3U'))throw new Error('Invalid M3U response');
  return body;
}
async function loadIndia(){
  const button=$('load-hindi-github');button.disabled=true;button.textContent='CHECKING IPTV SOURCES…';
  const errors=[];
  try{
    for(const url of PLAYLISTS){
      try{
        $('player-status').textContent='FETCHING '+(url.includes('/countries/')?'INDIA':'HINDI')+' PLAYLIST';
        const text=await fetchPlaylist(url);const imported=parseM3U(text);
        if(imported.length){channels=imported;activeCategory='all';render();$('player-status').textContent=channels.length+' CHANNELS LOADED · '+(url.includes('/countries/')?'INDIA':'HINDI')+' SOURCE';return;}
        errors.push('No supported links: '+new URL(url).hostname);
      }catch(error){errors.push(new URL(url).hostname+': '+(error.message||'fetch failed'));}
    }
    throw new Error(errors.join(' | '));
  }catch(error){
    $('player-status').textContent='AUTO LOAD FAILED · TRY IMPORT M3U FILE';
    const root=$('channel-list');root.replaceChildren();
    const p=document.createElement('p');p.className='empty';p.textContent='Browser could not fetch a usable playlist. Tap MASTER M3U to open/download it, then use IMPORT M3U FILE. Details: '+String(error.message||'network/CORS error').slice(0,240);root.append(p);
  }finally{button.disabled=false;button.textContent='LOAD INDIA CHANNELS';}
}
function recordRecent(ch){
 const key=channelKey(ch);recent=[{key,name:ch.name||'Live channel',url:ch.url,type:ch.type,group:ch.group||'India',logo:safeLogo(ch.logo),at:Date.now()},...recent.filter(item=>item.key!==key)].slice(0,30);saveStore(STORE_RECENT,recent);
}
function toggleFavourite(ch){
 const key=channelKey(ch);favourites=favourites.includes(key)?favourites.filter(item=>item!==key):[...favourites,key];saveStore(STORE_FAV,favourites);render();
}
function playChannel(ch){
 recordRecent(ch);
 if(ch.type==='youtube'){window.open(ch.url,'_blank','noopener,noreferrer');$('player-status').textContent='OPENING YOUTUBE';}
 else play(ch.url,ch.name||'Live channel');
 render();
}
function renderCategories(){
 const host=$('channel-categories');host.replaceChildren();
 const groups=[...new Set(channels.map(ch=>String(ch.group||'India').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
 const add=(label,value)=>{const b=document.createElement('button');b.type='button';b.className='category-chip'+(activeCategory===value?' active':'');b.textContent=label;b.addEventListener('click',()=>{activeCategory=value;render();});host.append(b);};
 add('ALL CATEGORIES','all');groups.forEach(group=>add(group,group));
}
function render(){
 const root=$('channel-list');root.replaceChildren();
 const query=($('channel-search')?.value||'').trim().toLocaleLowerCase();
 let filtered=channels.filter(ch=>(String(ch.name||'')+' '+String(ch.group||'')+' '+String(ch.id||'')).toLocaleLowerCase().includes(query));
 if(activeCategory!=='all')filtered=filtered.filter(ch=>(ch.group||'India')===activeCategory);
 if(activeView==='favourites')filtered=filtered.filter(ch=>favourites.includes(channelKey(ch)));
 if(activeView==='recent'){const order=new Map(recent.map((item,index)=>[item.key,index]));filtered=filtered.filter(ch=>order.has(channelKey(ch))).sort((a,b)=>order.get(channelKey(a))-order.get(channelKey(b)));}
 if(activeSort==='az')filtered.sort((a,b)=>(a.name||'').localeCompare(b.name||'',undefined,{sensitivity:'base'}));
 if(activeSort==='za')filtered.sort((a,b)=>(b.name||'').localeCompare(a.name||'',undefined,{sensitivity:'base'}));
 if(activeSort==='type')filtered.sort((a,b)=>(a.type||'').localeCompare(b.type||'')||(a.name||'').localeCompare(b.name||'',undefined,{sensitivity:'base'}));
 const count=$('channel-count');if(count)count.textContent=channels.length?(filtered.length+' SHOWN · '+channels.length+' CHANNELS'):'No channels loaded';
 if(!channels.length||!filtered.length){
  const p=document.createElement('p');p.className='empty';
  p.textContent=!channels.length?'Load India Channels or import an M3U playlist to start browsing.':activeView==='favourites'?'No favourites yet. Tap the heart on a channel to save it.':activeView==='recent'?'No recently selected channels yet.':'No channels match these filters. Try another search or category.';
  root.append(p);renderCategories();return;
 }
 filtered.forEach(ch=>{
  const card=document.createElement('article');card.className='channel-item';
  const main=document.createElement('button');main.className='channel-play';main.type='button';main.setAttribute('aria-label','Play '+(ch.name||'Live channel'));
  const logo=document.createElement('span');logo.className='channel-logo';const src=safeLogo(ch.logo);
  if(src){const img=document.createElement('img');img.src=src;img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>{logo.textContent=(ch.name||'TV').trim().slice(0,2).toUpperCase();};logo.append(img);}
  else logo.textContent=(ch.name||'TV').trim().slice(0,2).toUpperCase();
  const info=document.createElement('span');info.className='channel-info';
  const name=document.createElement('strong');name.textContent=ch.name||'Live channel';info.append(name);
  const meta=document.createElement('small');meta.textContent=(ch.group||'INDIA')+' · '+(ch.type==='youtube'?'YOUTUBE':ch.type.toUpperCase());info.append(meta);
  main.append(logo,info);main.addEventListener('click',()=>playChannel(ch));
  const fav=document.createElement('button');fav.type='button';fav.className='channel-fav'+(favourites.includes(channelKey(ch))?' active':'');fav.textContent=favourites.includes(channelKey(ch))?'♥':'♡';fav.setAttribute('aria-label',favourites.includes(channelKey(ch))?'Remove favourite':'Add favourite');fav.addEventListener('click',()=>toggleFavourite(ch));
  card.append(main,fav);root.append(card);
 });
 renderCategories();
}
$('load-hindi-github').addEventListener('click',loadIndia);
$('channel-search').addEventListener('input',render);
$('channel-sort').addEventListener('change',event=>{activeSort=event.target.value;render();});
$('channel-tabs').addEventListener('click',event=>{const button=event.target.closest('[data-view]');if(!button)return;activeView=button.dataset.view;$('channel-tabs').querySelectorAll('[data-view]').forEach(tab=>tab.classList.toggle('active',tab===button));render();});
$('play-url').addEventListener('click',()=>play($('stream-url').value,'Custom stream'));
$('stream-url').addEventListener('keydown',e=>{if(e.key==='Enter')play($('stream-url').value,'Custom stream');});
$('m3u-file').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{channels=parseM3U(await f.text());activeCategory='all';activeView='all';$('channel-tabs').querySelectorAll('[data-view]').forEach(tab=>tab.classList.toggle('active',tab.dataset.view==='all'));render();$('player-status').textContent=channels.length+' ENTRIES LOADED FROM FILE';}catch(_){$('player-status').textContent='PLAYLIST COULD NOT BE READ';}e.target.value='';});
$('load-demo').addEventListener('click',()=>alert('Open/download the India M3U playlist, then choose IMPORT M3U FILE. Only use channels and streams you are authorised to watch.'));
video.addEventListener('playing',()=>$('player-status').textContent='PLAYING');
video.addEventListener('waiting',()=>$('player-status').textContent='BUFFERING');
video.addEventListener('error',()=>$('player-status').textContent='SOURCE UNAVAILABLE · CHECK STREAM');
$('year').textContent=new Date().getFullYear();render();
})();