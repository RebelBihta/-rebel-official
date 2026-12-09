(()=>{'use strict';
const artists=[
{name:'Arijit Singh',genre:'Hindi · Romantic',tag:'ROMANTIC',q:'Arijit Singh',initial:'AS'},
{name:'Pawan Singh',genre:'Bhojpuri · Pop',tag:'BHOJPURI',q:'Pawan Singh',initial:'PS'},
{name:'Shubh',genre:'Punjabi · Hip-Hop',tag:'PUNJABI',q:'Shubh singer',initial:'SH'},
{name:'Sidhu Moose Wala',genre:'Punjabi · Hip-Hop',tag:'LEGACY',q:'Sidhu Moose Wala',initial:'SM'},
{name:'Emraan Hashmi',genre:'Bollywood · Film Hits',tag:'BOLLYWOOD HITS',q:'Emraan Hashmi movie songs',initial:'EH'},
{name:'Himesh Reshammiya',genre:'Hindi · Melody',tag:'MELODY',q:'Himesh Reshammiya',initial:'HR'},
{name:'Atif Aslam',genre:'Hindi · Pakistani Pop',tag:'ROMANTIC',q:'Atif Aslam',initial:'AA'},
{name:'Diljit Dosanjh',genre:'Punjabi · Pop',tag:'PUNJABI',q:'Diljit Dosanjh',initial:'DD'},
{name:'Badshah',genre:'Hindi · Rap',tag:'HIP-HOP',q:'Badshah',initial:'BD'},
{name:'Karan Aujla',genre:'Punjabi · Pop',tag:'PUNJABI',q:'Karan Aujla',initial:'KA'},
{name:'Neha Kakkar',genre:'Hindi · Pop',tag:'POP',q:'Neha Kakkar',initial:'NK'},
{name:'Honey Singh',genre:'Hindi · Hip-Hop',tag:'HIP-HOP',q:'Yo Yo Honey Singh',initial:'YS'},
{name:'Sonu Nigam',genre:'Hindi · Melody',tag:'MELODY',q:'Sonu Nigam',initial:'SN'},
{name:'Kishore Kumar',genre:'Evergreen Classics',tag:'CLASSICS',q:'Kishore Kumar',initial:'KK'},
{name:'Lata Mangeshkar',genre:'Evergreen Classics',tag:'CLASSICS',q:'Lata Mangeshkar',initial:'LM'},
{name:'Shreya Ghoshal',genre:'Hindi · Romantic',tag:'ROMANTIC',q:'Shreya Ghoshal',initial:'SG'}
];
const $=id=>document.getElementById(id),grid=$('mh-artists'),search=$('mh-search-input'),chips=$('mh-chips'),count=$('mh-count');let active='ALL';
const enc=s=>encodeURIComponent(s);
function urls(q){return {spotify:'https://open.spotify.com/search/'+enc(q),youtube:'https://music.youtube.com/search?q='+enc(q),saavn:'https://www.jiosaavn.com/search/'+enc(q),gaana:'https://gaana.com/search/'+enc(q)}}
function card(a){const u=urls(a.q),el=document.createElement('article');el.className='mh-card';const top=document.createElement('div'),av=document.createElement('div');av.className='mh-avatar';av.textContent=a.initial;top.append(av);const h=document.createElement('h3');h.textContent=a.name;top.append(h);const p=document.createElement('p');p.textContent=a.genre+' · '+a.tag;top.append(p);const actions=document.createElement('div');actions.className='mh-actions';const inSite=document.createElement('button');inSite.type='button';inSite.textContent='▶ PLAY IN REBEL';inSite.setAttribute('aria-label','Search '+a.name+' inside REBEL Music');inSite.addEventListener('click',()=>{window.dispatchEvent(new CustomEvent('rebel:music-search',{detail:{query:a.q+' songs'}}));const mini=document.getElementById('rebel-mini-browser');if(mini)mini.scrollIntoView({behavior:'smooth',block:'start'});});actions.append(inSite);[['Spotify',u.spotify],['YouTube Music',u.youtube],['JioSaavn',u.saavn],['Gaana',u.gaana]].forEach(([label,url])=>{const link=document.createElement('a');link.textContent=label;link.href=url;link.target='_blank';link.rel='noopener noreferrer';actions.append(link)});el.append(top,actions);return el}
function render(){const term=(search.value||'').trim().toLowerCase(),list=artists.filter(a=>(active==='ALL'||a.tag===active)&&(a.name+' '+a.genre+' '+a.tag).toLowerCase().includes(term));grid.replaceChildren(...list.map(card));count.textContent=list.length+' ARTISTS';if(!list.length){const n=document.createElement('p');n.className='mh-empty';n.textContent='No artists found. Try another search.';grid.append(n)}}
const cats=['ALL','ROMANTIC','BHOJPURI','PUNJABI','HIP-HOP','BOLLYWOOD HITS','MELODY','POP','CLASSICS'];cats.forEach(c=>{const b=document.createElement('button');b.type='button';b.className='mh-chip';b.textContent=c;b.setAttribute('aria-pressed',String(c===active));b.addEventListener('click',()=>{active=c;chips.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});chips.append(b)});
search.addEventListener('input',render);
const q=$('mh-quick-search');q.addEventListener('click',()=>{const v=search.value.trim();if(!v){search.focus();return}const u=urls(v),links=$('mh-quick-links');links.replaceChildren();const play=document.createElement('button');play.type='button';play.textContent='SEARCH IN MINI BROWSER ▶';play.addEventListener('click',()=>window.dispatchEvent(new CustomEvent('rebel:music-search',{detail:{query:v}})));links.append(play);[['YouTube Music',u.youtube],['Spotify',u.spotify],['JioSaavn',u.saavn]].forEach(([name,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='OPEN '+name.toUpperCase()+' ↗';links.append(a)});$('mh-quick-result').hidden=false;window.dispatchEvent(new CustomEvent('rebel:music-search',{detail:{query:v}}));});
render();
})();