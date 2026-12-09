(()=>{'use strict';
/* REBEL MUSIC LIBRARY V2 — curated multi-language catalogue.
   Only previously verified video IDs are embedded directly. Other tracks use the live YouTube Music search flow. */
const songs=[
{title:'Tum Hi Ho',artist:'Arijit Singh',film:'Aashiqui 2',genre:'HINDI',video:'WWZxDA81JFk'},
{title:'Channa Mereya',artist:'Arijit Singh',film:'Ae Dil Hai Mushkil',genre:'HINDI',video:'jglVv0JfZUc'},
{title:'Kesariya',artist:'Arijit Singh',film:'Brahmastra',genre:'HINDI',video:'P7yRYiBiV3g'},
{title:'Zara Sa',artist:'KK',film:'Jannat',genre:'HINDI',video:'ZsAOnmByy38'},
{title:'Hale Dil',artist:'Harshit Saxena',film:'Murder 2',genre:'HINDI',video:'uSibwB2TQC4'},
{title:'Tu Hi Haqeeqat',artist:'Javed Ali',film:'Tum Mile',genre:'HINDI',video:'7RZJCLb4g9A'},
{title:'Aashiq Banaya Aapne',artist:'Himesh Reshammiya',film:'Aashiq Banaya Aapne',genre:'HINDI',video:'0bAVd9jJE2Q'},
{title:'Jhalak Dikhla Ja',artist:'Himesh Reshammiya',film:'Aksar',genre:'HINDI',video:'JMbZ-B8HnOU'},
{title:'Tera Suroor',artist:'Himesh Reshammiya',film:'Aap Kaa Surroor',genre:'HINDI'},
{title:'Apna Bana Le',artist:'Arijit Singh',film:'Bhediya',genre:'HINDI'},
{title:'O Maahi',artist:'Arijit Singh',film:'Dunki',genre:'HINDI'},
{title:'Heeriye',artist:'Jasleen Royal · Arijit Singh',film:'Single',genre:'HINDI'},
{title:'Satranga',artist:'Arijit Singh',film:'Animal',genre:'HINDI'},
{title:'Phir Aur Kya Chahiye',artist:'Arijit Singh',film:'Zara Hatke Zara Bachke',genre:'HINDI'},
{title:'Lollipop Lagelu',artist:'Pawan Singh',film:'Bhojpuri Hit',genre:'BHOJPURI'},
{title:'Raja Ji',artist:'Pawan Singh',film:'Bhojpuri Hit',genre:'BHOJPURI'},
{title:'Chhalakata Hamro Jawaniya',artist:'Pawan Singh',film:'Bhojpuri Hit',genre:'BHOJPURI'},
{title:'Kamariya Hila Rahi Hai',artist:'Pawan Singh',film:'Bhojpuri Hit',genre:'BHOJPURI'},
{title:'Pudina Ae Haseena',artist:'Pawan Singh · Anupama Yadav',film:'Bhojpuri Hit',genre:'BHOJPURI'},
{title:'Maroon Color Sadiya',artist:'Neelkamal Singh · Kalpana',film:'Bhojpuri Hit',genre:'BHOJPURI'},
{title:'Nadiya Ke Paar',artist:'Bhojpuri Folk',film:'Bhojpuri Classics',genre:'BHOJPURI'},
{title:'Still Rollin',artist:'Shubh',film:'Still Rollin',genre:'PUNJABI',video:'0mCVpUDCkEk'},
{title:'Cheques',artist:'Shubh',film:'Single',genre:'PUNJABI',video:'4tywp83zkmk'},
{title:'295',artist:'Sidhu Moose Wala',film:'Moosetape',genre:'PUNJABI',video:'n_FCrCQ6-bA'},
{title:'So High',artist:'Sidhu Moose Wala',film:'PBX 1',genre:'PUNJABI',video:'GgmFC8y8q3k'},
{title:'Excuses',artist:'AP Dhillon · Gurinder Gill',film:'Hidden Gems',genre:'PUNJABI'},
{title:'Insane',artist:'AP Dhillon',film:'Hidden Gems',genre:'PUNJABI'},
{title:'Born to Shine',artist:'Diljit Dosanjh',film:'G.O.A.T.',genre:'PUNJABI'},
{title:'Softly',artist:'Karan Aujla',film:'Making Memories',genre:'PUNJABI'},
{title:'Tauba Tauba',artist:'Karan Aujla',film:'Bad Newz',genre:'PUNJABI'},
{title:'On Top',artist:'Karan Aujla',film:'Four You',genre:'PUNJABI'},
{title:'Shape of You',artist:'Ed Sheeran',film:'÷',genre:'ENGLISH'},
{title:'Blinding Lights',artist:'The Weeknd',film:'After Hours',genre:'ENGLISH'},
{title:'Starboy',artist:'The Weeknd · Daft Punk',film:'Starboy',genre:'ENGLISH'},
{title:'Believer',artist:'Imagine Dragons',film:'Evolve',genre:'ENGLISH'},
{title:'Faded',artist:'Alan Walker',film:'Different World',genre:'ENGLISH'},
{title:'The Nights',artist:'Avicii',film:'The Days / Nights',genre:'ENGLISH'},
{title:'Animals',artist:'Martin Garrix',film:'Single',genre:'ENGLISH'},
{title:'Murder In My Mind',artist:'Kordhell',film:'Phonk',genre:'PHONK'},
{title:'METAMORPHOSIS',artist:'INTERWORLD',film:'Phonk',genre:'PHONK'},
{title:'NEON BLADE',artist:'MoonDeity',film:'Phonk',genre:'PHONK'},
{title:'RAVE',artist:'Dxrk ダーク',film:'Phonk',genre:'PHONK'},
{title:'Close Eyes',artist:'DVRST',film:'Phonk',genre:'PHONK'},
{title:'Override',artist:'KSLV Noh',film:'Phonk',genre:'PHONK'}
];
const root=document.getElementById('mh-song-library');if(!root)return;
const key='rebelMusicFavouritesV1',recentKey='rebelMusicRecentV1',shuffleKey='rebelMusicShuffleV1';
let favs=[];try{const stored=JSON.parse(localStorage.getItem(key)||'[]');favs=Array.isArray(stored)?stored.filter(x=>typeof x==='string'):[]}catch(_){}
function readRecent(){try{const v=JSON.parse(localStorage.getItem(recentKey)||'[]');return Array.isArray(v)?v.filter(x=>typeof x==='string'):[]}catch(_){return[]}}
const providers=[['Spotify',q=>'https://open.spotify.com/search/'+encodeURIComponent(q)],['JioSaavn',q=>'https://www.jiosaavn.com/search/'+encodeURIComponent(q)],['Gaana',q=>'https://gaana.com/search/'+encodeURIComponent(q)]];
const list=document.createElement('div');list.className='ml-list';
const playerScreen=document.getElementById('ml-player-screen'),nowPlaying=document.getElementById('ml-now-playing');
let currentIndex=-1,shuffleEnabled=false,activeGenre='ALL';try{shuffleEnabled=localStorage.getItem(shuffleKey)==='1'}catch(_){}
const prevButton=document.getElementById('ml-prev'),nextButton=document.getElementById('ml-next'),shuffleButton=document.getElementById('ml-shuffle'),queueStatus=document.getElementById('ml-queue-status');
function idOf(s){return s.title+'|'+s.artist}
function playableIndices(){return songs.map((s,i)=>s.video?i:-1).filter(i=>i>=0)}
function renderTransport(){const ids=playableIndices(),pos=ids.indexOf(currentIndex);if(prevButton)prevButton.disabled=ids.length<2||pos<0;if(nextButton)nextButton.disabled=ids.length<2||pos<0;if(shuffleButton){shuffleButton.textContent=shuffleEnabled?'SHUFFLE ON':'SHUFFLE OFF';shuffleButton.setAttribute('aria-pressed',String(shuffleEnabled))}if(queueStatus){const next=pos<0?ids.slice(0,3):ids.slice(pos+1,pos+4);queueStatus.textContent=next.length?'UP NEXT · '+next.map(i=>songs[i].title).join(' / '):'QUEUE READY · SELECT A TRACK'}}
function remember(s){try{const r=readRecent(),id=idOf(s);localStorage.setItem(recentKey,JSON.stringify([id,...r.filter(x=>x!==id)].slice(0,20)))}catch(_){}}
function playSong(s){const i=songs.indexOf(s);if(!s.video){if(nowPlaying)nowPlaying.textContent=s.title+' · Opening live YouTube Music search';window.dispatchEvent(new CustomEvent('rebel:music-search',{detail:{query:s.title+' '+s.artist}}));remember(s);return}if(i>=0)currentIndex=i;if(nowPlaying)nowPlaying.textContent=s.title+' — '+s.artist;if(playerScreen){const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(s.video)+'?autoplay=1&rel=0&playsinline=1';frame.title='Play '+s.title+' by '+s.artist;frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';playerScreen.replaceChildren(frame)}remember(s);renderTransport()}
function stepSong(d){const ids=playableIndices();if(!ids.length)return;if(currentIndex<0){playSong(songs[ids[0]]);return}let n;if(shuffleEnabled&&d>0&&ids.length>1){const opts=ids.filter(i=>i!==currentIndex);n=opts[Math.floor(Math.random()*opts.length)]}else{let p=ids.indexOf(currentIndex);if(p<0)p=0;n=ids[(p+d+ids.length)%ids.length]}playSong(songs[n])}
if(prevButton)prevButton.addEventListener('click',()=>stepSong(-1));if(nextButton)nextButton.addEventListener('click',()=>stepSong(1));if(shuffleButton)shuffleButton.addEventListener('click',()=>{shuffleEnabled=!shuffleEnabled;try{localStorage.setItem(shuffleKey,shuffleEnabled?'1':'0')}catch(_){}renderTransport()});
const controls=document.createElement('div');controls.className='ml-controls';
const search=document.createElement('input');search.type='search';search.placeholder='Search 40+ songs, singers or albums...';search.setAttribute('aria-label','Search songs or artists');
const favButton=document.createElement('button');favButton.type='button';favButton.className='ml-fav-toggle';favButton.textContent='♡ MY FAVOURITES';
const recentButton=document.createElement('button');recentButton.type='button';recentButton.className='ml-fav-toggle';recentButton.textContent='RECENTLY PLAYED';recentButton.setAttribute('aria-pressed','false');
const genres=document.createElement('div');genres.className='ml-genre-filters';genres.setAttribute('aria-label','Filter music by language or genre');
const playlists=[
{name:'ROMANTIC',desc:'Love songs & melodies',tracks:['Tum Hi Ho','Channa Mereya','Kesariya','Zara Sa','Hale Dil','Tu Hi Haqeeqat','Apna Bana Le','O Maahi','Heeriye','Satranga','Phir Aur Kya Chahiye']},
{name:'SAD VIBES',desc:'Late-night heart feels',tracks:['Channa Mereya','Hale Dil','Tu Hi Haqeeqat','Zara Sa','295','Faded','The Nights','Satranga']},
{name:'ATTITUDE',desc:'Swag, bass & confidence',tracks:['Still Rollin','Cheques','295','So High','Born to Shine','On Top','Murder In My Mind','METAMORPHOSIS','NEON BLADE','RAVE','Close Eyes','Override']},
{name:'BHOJPURI HITS',desc:'Bhojpuri favourites',tracks:['Lollipop Lagelu','Raja Ji','Chhalakata Hamro Jawaniya','Kamariya Hila Rahi Hai','Pudina Ae Haseena','Maroon Color Sadiya','Nadiya Ke Paar']},
{name:'PUNJABI HITS',desc:'Punjabi chart favourites',tracks:['Still Rollin','Cheques','295','So High','Excuses','Insane','Born to Shine','Softly','Tauba Tauba','On Top']},
{name:'PHONK',desc:'Dark edits & heavy bass',tracks:['Murder In My Mind','METAMORPHOSIS','NEON BLADE','RAVE','Close Eyes','Override']}
];
let activePlaylist='';
const playlistPanel=document.createElement('section');playlistPanel.className='ml-playlists';
const playlistHeading=document.createElement('div');playlistHeading.className='ml-playlists-heading';
const playlistTitle=document.createElement('strong');playlistTitle.textContent='REBEL MOOD PLAYLISTS';
const playlistSub=document.createElement('small');playlistSub.textContent='Pick a vibe. The library below will show its tracks.';
playlistHeading.append(playlistTitle,playlistSub);
const playlistGrid=document.createElement('div');playlistGrid.className='ml-playlist-grid';
playlists.forEach(p=>{const b=document.createElement('button');b.type='button';b.className='ml-playlist-card';b.setAttribute('aria-pressed','false');const name=document.createElement('strong');name.textContent=p.name;const desc=document.createElement('small');desc.textContent=p.desc;const count=document.createElement('span');count.textContent=p.tracks.length+' TRACKS';b.append(name,desc,count);b.addEventListener('click',()=>{activePlaylist=activePlaylist===p.name?'':p.name;activeGenre='ALL';onlyFav=false;onlyRecent=false;favButton.textContent='♡ MY FAVOURITES';recentButton.textContent='RECENTLY PLAYED';favButton.setAttribute('aria-pressed','false');recentButton.setAttribute('aria-pressed','false');genres.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.textContent==='ALL')));playlistGrid.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b&&!!activePlaylist)));render()});playlistGrid.append(b)});
playlistPanel.append(playlistHeading,playlistGrid);
let onlyFav=false,onlyRecent=false;
const chips=['ALL','HINDI','BHOJPURI','PUNJABI','ENGLISH','PHONK'];chips.forEach(g=>{const b=document.createElement('button');b.type='button';b.className='ml-genre-chip';b.textContent=g;b.setAttribute('aria-pressed',String(g===activeGenre));b.addEventListener('click',()=>{activeGenre=g;genres.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});genres.append(b)});
controls.append(search,favButton,recentButton,genres);root.replaceChildren(playlistPanel,controls,list);
function render(){const term=search.value.trim().toLowerCase();let pool=songs;if(onlyRecent){const recent=readRecent();pool=recent.map(id=>songs.find(s=>idOf(s)===id)).filter(Boolean)}const selected=playlists.find(p=>p.name===activePlaylist);const rows=pool.filter(s=>(!selected||selected.tracks.includes(s.title))&&(activeGenre==='ALL'||s.genre===activeGenre)&&(!onlyFav||favs.includes(idOf(s)))&&(!term||(s.title+' '+s.artist+' '+s.film+' '+s.genre).toLowerCase().includes(term)));list.replaceChildren();const heading=document.createElement('p');heading.className='ml-library-count';heading.textContent=rows.length+' TRACKS · '+(activePlaylist|| (activeGenre==='ALL'?'ALL MUSIC':activeGenre));list.append(heading);if(!rows.length){const p=document.createElement('p');p.className='mh-empty';p.textContent=onlyFav?'No favourites saved yet. Tap ♡ on a song to save it.':'No songs found. Try another title or category.';list.append(p);return}rows.forEach(s=>{const row=document.createElement('article');row.className='ml-song';const art=document.createElement('div');art.className='ml-art';art.textContent='♪';const info=document.createElement('div');info.className='ml-info';const title=document.createElement('strong');title.textContent=s.title;const sub=document.createElement('small');sub.textContent=s.artist+' · '+s.film+' · '+s.genre;info.append(title,sub);const actions=document.createElement('div');actions.className='ml-actions';const fav=document.createElement('button');fav.type='button';fav.className='ml-heart';const id=idOf(s);fav.textContent=favs.includes(id)?'♥':'♡';fav.setAttribute('aria-label',favs.includes(id)?'Remove favourite':'Add favourite');fav.addEventListener('click',()=>{favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];try{localStorage.setItem(key,JSON.stringify(favs))}catch(_){}render()});actions.append(fav);const play=document.createElement('button');play.type='button';play.className='ml-play';play.textContent=s.video?'▶ PLAY HERE':'▶ PLAY / SEARCH';play.addEventListener('click',()=>playSong(s));actions.append(play);providers.forEach(([name,fn])=>{const a=document.createElement('a');a.href=fn(s.title+' '+s.artist);a.target='_blank';a.rel='noopener noreferrer';a.textContent=name;actions.append(a)});row.append(art,info,actions);list.append(row)})}
search.addEventListener('input',render);favButton.addEventListener('click',()=>{onlyFav=!onlyFav;onlyRecent=false;favButton.textContent=onlyFav?'SHOW ALL SONGS':'♡ MY FAVOURITES';favButton.setAttribute('aria-pressed',String(onlyFav));recentButton.textContent='RECENTLY PLAYED';recentButton.setAttribute('aria-pressed','false');render()});recentButton.addEventListener('click',()=>{onlyRecent=!onlyRecent;onlyFav=false;favButton.textContent='♡ MY FAVOURITES';favButton.setAttribute('aria-pressed','false');recentButton.textContent=onlyRecent?'SHOW ALL SONGS':'RECENTLY PLAYED';recentButton.setAttribute('aria-pressed',String(onlyRecent));render()});render();renderTransport();
})();