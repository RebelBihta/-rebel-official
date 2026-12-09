/* REBEL V17 — homepage live tiles and curated featured posters */
(()=>{'use strict';
const root=document.getElementById('home-live-tiles');
const rail=document.getElementById('featured-shelf');
const base='/-rebel-official/';
const safeDestinations=new Set(['movies.html','anime.html','gaming.html','arcade.html','music.html','live.html','realms.html','reels.html','community.html','photography.html','connect.html','quotes.html','trailers.html','series.html','rebel-stream.html','kart-racing.html']);
const safePosterDestinations=new Set(['movies.html','anime.html','trailers.html','series.html']);
const getJson=async path=>{const response=await fetch(base+path,{cache:'no-store',credentials:'same-origin'});if(!response.ok)throw new Error('Feed unavailable');return response.json()};
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node};
const renderTiles=feed=>{
 if(!root||feed.schema!=='rebel-live-tiles-v1'||!Array.isArray(feed.items))return;
 const valid=feed.items.filter(item=>item&&typeof item.title==='string'&&item.title.length<=32&&typeof item.subtitle==='string'&&item.subtitle.length<=70&&safeDestinations.has(item.destination));
 if(!valid.length)return;
 const fragment=document.createDocumentFragment();
 valid.slice(0,12).forEach((item,index)=>{
  const link=el('a','home-live-tile tile-'+(item.destination.split('.')[0].replace(/[^a-z0-9-]/gi,'').toLowerCase()||'live'));
  link.href=item.destination;
  const icon=el('span','home-tile-icon',typeof item.icon==='string'?item.icon:'✦');icon.setAttribute('aria-hidden','true');
  link.append(icon,el('b','',item.title),el('small','',item.subtitle),el('i','', 'OPEN ↗'));
  link.style.setProperty('--tile-accent',['#db344d','#9254c6','#2498a3','#d78c36','#bd4d8a','#b43a3a','#ba9148','#3d8c9d'][index%8]);
  fragment.append(link);
 });
 root.replaceChildren(fragment);
};
const renderPosters=catalogue=>{
 if(!rail||catalogue.schema!=='rebel-featured-catalogue-v1'||!Array.isArray(catalogue.items))return;
 const valid=catalogue.items.filter(item=>item&&typeof item.title==='string'&&item.title.length<=52&&/^https:\/\//i.test(item.posterUrl||'')&&safePosterDestinations.has(item.destination)&&typeof item.trailerQuery==='string');
 if(!valid.length)return;
 const fragment=document.createDocumentFragment();
 valid.slice(0,16).forEach(item=>{
  const link=el('a','poster poster-live');link.href=item.destination;link.setAttribute('aria-label',item.title+' — '+(item.category||'Featured'));
  const img=el('img','poster-live-art');img.src=item.posterUrl;img.alt='';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
  img.addEventListener('error',()=>{img.remove();link.classList.add('no-art')},{once:true});
  const copy=el('span','poster-live-copy');
  copy.append(el('span','poster-tag',[item.category||'FEATURED',item.year].filter(Boolean).join(' · ')),el('b','',item.title),el('small','',item.subtitle||'Discover the story'),el('i','', 'EXPLORE ↗'));
  link.append(img,copy);fragment.append(link);
 });
 rail.classList.add('home-featured-posters');rail.replaceChildren(fragment);
};
Promise.allSettled([getJson('content/live-tiles.json').then(renderTiles),getJson('content/featured-posters.json').then(renderPosters)]);
})();
