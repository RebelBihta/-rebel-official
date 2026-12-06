(()=>{'use strict';
const songs=[
{title:'Tum Hi Ho',artist:'Arijit Singh',film:'Aashiqui 2',genre:'ROMANTIC'},
{title:'Channa Mereya',artist:'Arijit Singh',film:'Ae Dil Hai Mushkil',genre:'ROMANTIC'},
{title:'Kesariya',artist:'Arijit Singh',film:'Brahmastra',genre:'ROMANTIC'},
{title:'Lollipop Lagelu',artist:'Pawan Singh',film:'Bhojpuri Hit',genre:'BHOJPURI'},
{title:'Raja Ji',artist:'Pawan Singh',film:'Bhojpuri Hit',genre:'BHOJPURI'},
{title:'Still Rollin',artist:'Shubh',film:'Still Rollin',genre:'PUNJABI'},
{title:'Cheques',artist:'Shubh',film:'Single',genre:'PUNJABI'},
{title:'295',artist:'Sidhu Moose Wala',film:'Moosetape',genre:'PUNJABI'},
{title:'So High',artist:'Sidhu Moose Wala',film:'PBX 1',genre:'PUNJABI'},
{title:'Zara Sa',artist:'Emraan Hashmi · KK',film:'Jannat',genre:'BOLLYWOOD'},
{title:'Hale Dil',artist:'Emraan Hashmi · Harshit Saxena',film:'Murder 2',genre:'BOLLYWOOD'},
{title:'Tu Hi Haqeeqat',artist:'Emraan Hashmi · Javed Ali',film:'Tum Mile',genre:'BOLLYWOOD'},
{title:'Aashiq Banaya Aapne',artist:'Himesh Reshammiya',film:'Aashiq Banaya Aapne',genre:'MELODY'},
{title:'Jhalak Dikhla Ja',artist:'Himesh Reshammiya',film:'Aksar',genre:'MELODY'},
{title:'Tera Suroor',artist:'Himesh Reshammiya',film:'Aap Kaa Surroor',genre:'MELODY'}
];
const root=document.getElementById('mh-song-library');if(!root)return;
const key='rebelMusicFavouritesV1';let favs=[];try{favs=JSON.parse(localStorage.getItem(key)||'[]')}catch(_){}
const providers=[['Spotify',q=>'https://open.spotify.com/search/'+encodeURIComponent(q)],['YouTube Music',q=>'https://music.youtube.com/search?q='+encodeURIComponent(q)],['JioSaavn',q=>'https://www.jiosaavn.com/search/'+encodeURIComponent(q)],['Gaana',q=>'https://gaana.com/search/'+encodeURIComponent(q)]];
const list=document.createElement('div');list.className='ml-list';
const filter=document.createElement('div');filter.className='ml-controls';
const search=document.createElement('input');search.type='search';search.placeholder='Search songs or artists...';search.setAttribute('aria-label','Search songs or artists');
const mode=document.createElement('button');mode.type='button';mode.className='ml-fav-toggle';mode.textContent='♡ MY FAVOURITES';let onlyFav=false;
filter.append(search,mode);root.replaceChildren(filter,list);
function render(){const term=search.value.trim().toLowerCase();const rows=songs.filter(s=>(!onlyFav||favs.includes(s.title+'|'+s.artist))&&(!term||(s.title+' '+s.artist+' '+s.film).toLowerCase().includes(term)));list.replaceChildren();if(!rows.length){const p=document.createElement('p');p.className='mh-empty';p.textContent=onlyFav?'No favourites saved yet. Tap ♡ on a song to save it.':'No songs found.';list.append(p);return}
rows.forEach(s=>{const row=document.createElement('article');row.className='ml-song';const art=document.createElement('div');art.className='ml-art';art.textContent='♪';const info=document.createElement('div');info.className='ml-info';const title=document.createElement('strong');title.textContent=s.title;const sub=document.createElement('small');sub.textContent=s.artist+' · '+s.film;info.append(title,sub);const actions=document.createElement('div');actions.className='ml-actions';const fav=document.createElement('button');fav.type='button';fav.className='ml-heart';const id=s.title+'|'+s.artist;fav.textContent=favs.includes(id)?'♥':'♡';fav.setAttribute('aria-label',favs.includes(id)?'Remove favourite':'Add favourite');fav.addEventListener('click',()=>{favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];try{localStorage.setItem(key,JSON.stringify(favs))}catch(_){}render()});actions.append(fav);providers.forEach(([name,fn])=>{const a=document.createElement('a');a.href=fn(s.title+' '+s.artist);a.target='_blank';a.rel='noopener noreferrer';a.textContent=name;a.setAttribute('aria-label','Search '+s.title+' on '+name);actions.append(a)});row.append(art,info,actions);list.append(row)})}
search.addEventListener('input',render);mode.addEventListener('click',()=>{onlyFav=!onlyFav;mode.textContent=onlyFav?'SHOW ALL SONGS':'♡ MY FAVOURITES';mode.setAttribute('aria-pressed',String(onlyFav));render()});render();
})();