(()=>{'use strict';
const $=id=>document.getElementById(id),input=$('rebel-search-input'),form=$('rebel-search-form'),results=$('search-results'),count=$('search-result-count'),heading=$('search-results-title'),chips=$('search-chips');
const base=[
{kind:'page',title:'Home',description:'The official REBEL universe and featured experiences.',url:'index.html',keywords:'creator home rebel official'},
{kind:'page',title:'Movies & Entertainment',description:'Explore movies, shows and entertainment.',url:'movies.html',keywords:'films cinema series'},
{kind:'page',title:'Trailers',description:'Discover movie and entertainment trailers.',url:'trailers.html',keywords:'video previews'},
{kind:'page',title:'Anime Zone',description:'Anime discovery, artwork and trailers.',url:'anime.html',keywords:'animation anime'},
{kind:'page',title:'Live TV & Cricket',description:'Live entertainment and cricket destination.',url:'live.html',keywords:'sports cricket television'},
{kind:'page',title:'Rebel Reels',description:'Short-form visual content and reels.',url:'reels.html',keywords:'short video'},
{kind:'page',title:'REBEL Stream',description:'Video destination and media experience.',url:'rebel-stream.html',keywords:'stream video'},
{kind:'page',title:'REBEL Player',description:'Play your own audio and video files.',url:'rebel-player.html',keywords:'audio video player'},
{kind:'music',title:'REBEL Music',description:'Artist discovery, music library and official streaming links.',url:'music.html',keywords:'songs singer playlist audio'},
{kind:'music',title:'Arijit Singh',description:'Hindi romantic music and popular tracks.',url:'music.html',keywords:'tum hi ho channa mereya kesariya'},
{kind:'music',title:'Pawan Singh',description:'Bhojpuri music and popular songs.',url:'music.html',keywords:'bhojpuri lollipop lagelu raja ji'},
{kind:'music',title:'Shubh',description:'Punjabi hip-hop and popular tracks.',url:'music.html',keywords:'still rollin cheques punjabi'},
{kind:'music',title:'Sidhu Moose Wala',description:'Punjabi music and legacy tracks.',url:'music.html',keywords:'295 so high moosetape'},
{kind:'music',title:'Emraan Hashmi Songs',description:'Bollywood songs from Emraan Hashmi films.',url:'music.html',keywords:'zara sa hale dil tu hi haqeeqat'},
{kind:'music',title:'Himesh Reshammiya',description:'Hindi melody and Bollywood hits.',url:'music.html',keywords:'aashiq banaya jhalak dikhla ja tera suroor'},
{kind:'music',title:'Atif Aslam',description:'Hindi and Pakistani pop artist discovery.',url:'music.html',keywords:'romantic songs'},
{kind:'music',title:'Diljit Dosanjh',description:'Punjabi pop and film music.',url:'music.html',keywords:'punjabi singer'},
{kind:'music',title:'Badshah',description:'Hindi rap and hip-hop artist discovery.',url:'music.html',keywords:'rap hip hop'},
{kind:'music',title:'Karan Aujla',description:'Punjabi pop and hip-hop artist discovery.',url:'music.html',keywords:'punjabi'},
{kind:'music',title:'Neha Kakkar',description:'Hindi pop and Bollywood music.',url:'music.html',keywords:'pop singer'},
{kind:'music',title:'Honey Singh',description:'Hindi rap and Punjabi hip-hop.',url:'music.html',keywords:'yo yo honey singh'},
{kind:'music',title:'Sonu Nigam',description:'Hindi melody and playback classics.',url:'music.html',keywords:'melody'},
{kind:'music',title:'Kishore Kumar',description:'Evergreen Hindi music classics.',url:'music.html',keywords:'old songs classic'},
{kind:'music',title:'Lata Mangeshkar',description:'Evergreen Hindi music classics.',url:'music.html',keywords:'old songs classic'},
{kind:'music',title:'Shreya Ghoshal',description:'Hindi romantic and film music.',url:'music.html',keywords:'romantic playback'},
{kind:'music',title:'Tum Hi Ho',description:'Arijit Singh · Aashiqui 2.',url:'music.html',keywords:'arijit singh mithoon romantic'},
{kind:'music',title:'Channa Mereya',description:'Arijit Singh · Ae Dil Hai Mushkil.',url:'music.html',keywords:'arijit singh pritam romantic'},
{kind:'music',title:'Kesariya',description:'Arijit Singh · Brahmastra.',url:'music.html',keywords:'romantic'},
{kind:'music',title:'Lollipop Lagelu',description:'Pawan Singh · Bhojpuri hit.',url:'music.html',keywords:'bhojpuri'},
{kind:'music',title:'Raja Ji',description:'Pawan Singh · Bhojpuri hit.',url:'music.html',keywords:'bhojpuri'},
{kind:'music',title:'Still Rollin',description:'Shubh · Punjabi hip-hop.',url:'music.html',keywords:'punjabi'},
{kind:'music',title:'Cheques',description:'Shubh · Punjabi single.',url:'music.html',keywords:'punjabi'},
{kind:'music',title:'295',description:'Sidhu Moose Wala · Punjabi track.',url:'music.html',keywords:'punjabi'},
{kind:'music',title:'So High',description:'Sidhu Moose Wala · Punjabi track.',url:'music.html',keywords:'punjabi'},
{kind:'music',title:'Zara Sa',description:'KK · Jannat.',url:'music.html',keywords:'emraan hashmi pritam romantic'},
{kind:'music',title:'Hale Dil',description:'Harshit Saxena · Murder 2.',url:'music.html',keywords:'emraan hashmi romantic'},
{kind:'music',title:'Tu Hi Haqeeqat',description:'Javed Ali · Tum Mile.',url:'music.html',keywords:'emraan hashmi pritam romantic'},
{kind:'music',title:'Aashiq Banaya Aapne',description:'Himesh Reshammiya · Aashiq Banaya Aapne.',url:'music.html',keywords:'emraan hashmi melody'},
{kind:'music',title:'Jhalak Dikhla Ja',description:'Himesh Reshammiya · Aksar.',url:'music.html',keywords:'emraan hashmi melody'},
{kind:'music',title:'Tera Suroor',description:'Himesh Reshammiya · Aap Kaa Surroor.',url:'music.html',keywords:'melody'},
{kind:'game',title:'Gaming Zone',description:'Explore PC and Android gaming.',url:'gaming.html',keywords:'pc android games'},
{kind:'game',title:'REBEL Arcade',description:'Game library, categories and playable arcade titles.',url:'arcade.html',keywords:'racing action adventure horror survival shooting sports'},
{kind:'game',title:'REBEL REALMS',description:'Enter the REBEL gaming universe.',url:'realms.html',keywords:'battle royale realms'},
{kind:'game',title:'Neon Drift',description:'Arcade racing game.',url:'neon-drift.html',keywords:'racing driving'},
{kind:'game',title:'2048',description:'Number puzzle game.',url:'2048.html',keywords:'puzzle brain'},
{kind:'game',title:'Flappy',description:'Classic arcade flying challenge.',url:'flappy.html',keywords:'arcade skill'},
{kind:'game',title:'Target Strike',description:'Playable target-shooting reflex challenge.',url:'game-details.html?game=target-strike',keywords:'shooting aim targets'},
{kind:'game',title:'Penalty Shootout',description:'Five-shot football penalty challenge.',url:'game-details.html?game=penalty-shootout',keywords:'sports football soccer'},
{kind:'creator',title:'Quotes & Shayari',description:'Attitude, motivation and creator quotes.',url:'quotes.html',keywords:'shayari attitude status captions'},
{kind:'creator',title:'Creator Studio',description:'Create drafts and publish approved REBEL content.',url:'creator-studio.html',keywords:'upload content posts drafts'},
{kind:'creator',title:'Photography',description:'Visual stories and photography.',url:'photography.html',keywords:'photos camera images'},
{kind:'creator',title:'Bike',description:'Bike stories and REBEL rides.',url:'bike.html',keywords:'pulsar n160 motorcycle'},
{kind:'creator',title:'Travel',description:'Travel stories and destinations.',url:'travel.html',keywords:'journey places'},
{kind:'creator',title:'Profile',description:'The Rebel Official creator profile.',url:'profile.html',keywords:'about social links'},
{kind:'page',title:'Community',description:'Join the REBEL community.',url:'community.html',keywords:'community connect'},
{kind:'page',title:'Contact & Collaboration',description:'Contact REBEL for collaboration and enquiries.',url:'contact.html',keywords:'business email collaboration'}
];
let entries=base.slice(),active='all',yearFilter='',genreFilter='';
const HISTORY_KEY='rebel-search-history-v2';
const yearSelect=$('search-year-filter'),genreSelect=$('search-genre-filter'),recentRoot=$('search-recent-list');
function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el}
function addEntry(item){if(!item||!item.title||!item.url)return;const url=new URL(item.url,location.href).href;const key=(item.kind+'|'+item.title+'|'+url).toLowerCase();if(entries.some(x=>(x.kind+'|'+x.title+'|'+new URL(x.url,location.href).href).toLowerCase()===key))return;entries.push({...item,url})}
function readHistory(){try{const x=JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]');return Array.isArray(x)?x.filter(v=>typeof v==='string').slice(0,8):[]}catch(_){return[]}}
function saveHistory(term){if(!term)return;const next=[term,...readHistory().filter(x=>x.toLowerCase()!==term.toLowerCase())].slice(0,8);try{localStorage.setItem(HISTORY_KEY,JSON.stringify(next))}catch(_){}renderHistory()}
function renderHistory(){recentRoot.replaceChildren();const items=readHistory();if(!items.length){recentRoot.append(node('p','search-recent-empty','Search history stays on this device only.'));return}items.forEach(term=>{const b=node('button','search-recent-chip',term);b.type='button';b.addEventListener('click',()=>{input.value=term;render();input.focus()});recentRoot.append(b)})}
function populateRefinements(){const years=[...new Set(entries.map(x=>String(x.year||'')).filter(x=>/^(19|20)\d{2}$/.test(x)))].sort((a,b)=>b-a);const genres=[...new Set(entries.flatMap(x=>(x.genre||'').split(/[·,/|]/).map(v=>v.trim()).filter(Boolean)))].sort((a,b)=>a.localeCompare(b));yearSelect.replaceChildren(new Option('ANY YEAR',''));years.forEach(y=>yearSelect.add(new Option(y,y)));yearSelect.disabled=!years.length;genreSelect.replaceChildren(new Option('ANY GENRE',''));genres.forEach(g=>genreSelect.add(new Option(g,g)));genreSelect.disabled=!genres.length}
function collectCards(doc,selector,kind,mapper){doc.querySelectorAll(selector).forEach(el=>{try{const item=mapper(el);if(item)addEntry({...item,kind})}catch(_){}})}
async function loadCatalogue(path,parser){try{const response=await fetch(path,{credentials:'same-origin',cache:'no-cache'});if(!response.ok)throw new Error('catalogue unavailable');const doc=new DOMParser().parseFromString(await response.text(),'text/html');parser(doc)}catch(_){/* Existing local search entries remain available offline. */}}
async function discoverCatalogues(){
 await Promise.all([
 loadCatalogue('movies.html',doc=>collectCards(doc,'.rm-card','movie',el=>{const a=el.querySelector('.rm-card-link');return{title:el.dataset.title||el.querySelector('h3')?.textContent,description:el.dataset.description||el.querySelector('.rm-card-body small')?.textContent||'Movie catalogue entry',url:a?.getAttribute('href')||'movies.html',year:el.dataset.year||'',genre:el.dataset.genre||'',keywords:[el.dataset.title,el.dataset.description,el.dataset.genre,el.dataset.year].join(' ')}})),
 loadCatalogue('anime.html',doc=>collectCards(doc,'.anime-card','anime',el=>{const a=el.querySelector('.anime-art');return{title:el.querySelector('h3')?.textContent||el.dataset.title,description:el.querySelector('.anime-card-info p')?.textContent||'Anime catalogue entry',url:a?.getAttribute('href')||'anime.html',year:el.querySelector('.anime-card-info>span')?.textContent||'',genre:(el.dataset.tags||'').replace(/\s+/g,' · '),keywords:el.dataset.tags||''}})),
 loadCatalogue('arcade.html',doc=>collectCards(doc,'.library-game-card','game',el=>({title:el.querySelector('.game-card-meta b')?.textContent||el.dataset.name,description:el.querySelector('.game-card-meta small')?.textContent||'Playable REBEL arcade game',url:el.getAttribute('href')||'arcade.html',genre:el.dataset.category||'',keywords:el.dataset.name||''}))),
 loadCatalogue('live.html',doc=>{collectCards(doc,'.feature-card, .channel-card','live',el=>({title:el.querySelector('strong')?.textContent||el.querySelector('div')?.textContent?.trim().slice(0,70)||'Live destination',description:el.querySelector('span')?.textContent||el.querySelector('p')?.textContent||'Official live destination',url:el.getAttribute('href')||'live.html',keywords:el.textContent}));})
 ]);
 populateRefinements();render();
}
async function loadCreatorFeed(){
 try{
  const response=await fetch('content/rebel-content.json?search='+Date.now(),{cache:'no-store',credentials:'same-origin'});
  if(!response.ok)return;
  const data=await response.json(),items=Array.isArray(data)?data:data.items;
  if(!Array.isArray(items))return;
  items.filter(item=>item&&item.status==='published'&&['quote','shayari','music'].includes(item.type)&&typeof item.title==='string'&&typeof item.body==='string').forEach(item=>{
   const tags=Array.isArray(item.tags)?item.tags.join(' '):'';
   const isMusic=item.type==='music';
   addEntry({
    kind:isMusic?'music':'creator',
    title:item.title,
    description:[item.artist,item.language,item.body].filter(Boolean).join(' · ').slice(0,420),
    url:isMusic?'music.html#music':'quotes.html#quotes',
    keywords:[item.type,item.artist,item.language,item.body,tags].filter(Boolean).join(' '),
    genre:tags
   });
  });
  render();
 }catch(_){/* Published creator feed is optional; base search remains usable offline. */}
}
function render(){
 const term=input.value.trim().toLowerCase();
 let found=entries.filter(x=>(active==='all'||x.kind===active)&&(!term||(x.title+' '+x.description+' '+(x.keywords||'')+' '+(x.genre||'')+' '+(x.year||'')).toLowerCase().includes(term))&&(!yearFilter||String(x.year||'')===yearFilter)&&(!genreFilter||(x.genre||'').toLowerCase().split(/[·,/|]/).some(v=>v.trim()===genreFilter.toLowerCase())));
 found.sort((a,b)=>{const at=a.title.toLowerCase(),bt=b.title.toLowerCase();return (term?(bt.startsWith(term)?1:0)-(at.startsWith(term)?1:0):0)||at.localeCompare(bt)});
 results.replaceChildren();count.textContent=found.length+' RESULTS';heading.textContent=term?'Search results':'Explore REBEL';
 if(!found.length){results.append(node('p','search-empty',term||yearFilter||genreFilter?'No matches found. Try another keyword or clear a filter.':'No content to show yet.'));return}
 found.slice(0,120).forEach(item=>{const card=node('article','search-result-card'),meta=node('span','search-result-kind',item.kind.toUpperCase()),title=node('h3','',item.title),desc=node('p','',item.description),detail=[item.year,item.genre].filter(Boolean).join(' · '),link=node('a','search-result-link',item.kind==='game'?'PLAY NOW ↗':item.kind==='movie'?'OPEN PROVIDER ↗':item.kind==='anime'?'EXPLORE ↗':'OPEN ↗');if(detail)card.append(node('small','search-result-meta',detail));link.href=item.url;if(/^https?:/i.test(item.url)&&new URL(item.url,location.href).origin!==location.origin){link.target='_blank';link.rel='noopener noreferrer'}card.append(meta,title,desc,link);results.append(card)});
}
form.addEventListener('submit',e=>{e.preventDefault();saveHistory(input.value.trim());render()});
input.addEventListener('input',render);
chips.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.kind;chips.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}));
yearSelect.addEventListener('change',()=>{yearFilter=yearSelect.value;render()});
genreSelect.addEventListener('change',()=>{genreFilter=genreSelect.value;render()});
$('search-clear-filters').addEventListener('click',()=>{yearFilter='';genreFilter='';yearSelect.value='';genreSelect.value='';render()});
$('search-clear-history').addEventListener('click',()=>{try{localStorage.removeItem(HISTORY_KEY)}catch(_){}renderHistory()});
const initial=new URLSearchParams(location.search).get('q')||'';input.value=initial;$('search-year').textContent=new Date().getFullYear();render();renderHistory();discoverCatalogues();loadCreatorFeed();if(initial)input.focus();
})();