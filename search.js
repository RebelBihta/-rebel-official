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
{kind:'game',title:'Gaming Zone',description:'Explore PC and Android gaming.',url:'gaming.html',keywords:'pc android games'},
{kind:'game',title:'REBEL Arcade',description:'Game library, categories and playable arcade titles.',url:'arcade.html',keywords:'racing action adventure horror survival shooting sports'},
{kind:'game',title:'REBEL REALMS',description:'Enter the REBEL gaming universe.',url:'realms.html',keywords:'battle royale realms'},
{kind:'game',title:'Neon Drift',description:'Arcade racing game.',url:'neon-drift.html',keywords:'racing driving'},
{kind:'game',title:'2048',description:'Number puzzle game.',url:'2048.html',keywords:'puzzle brain'},
{kind:'game',title:'Flappy',description:'Classic arcade flying challenge.',url:'flappy.html',keywords:'arcade skill'},
{kind:'creator',title:'Quotes & Shayari',description:'Attitude, motivation and creator quotes.',url:'quotes.html',keywords:'shayari attitude status captions'},
{kind:'creator',title:'Creator Studio',description:'Create drafts and publish approved REBEL content.',url:'creator-studio.html',keywords:'upload content posts drafts'},
{kind:'creator',title:'Photography',description:'Visual stories and photography.',url:'photography.html',keywords:'photos camera images'},
{kind:'creator',title:'Bike',description:'Bike stories and REBEL rides.',url:'bike.html',keywords:'pulsar n160 motorcycle'},
{kind:'creator',title:'Travel',description:'Travel stories and destinations.',url:'travel.html',keywords:'journey places'},
{kind:'creator',title:'Profile',description:'The Rebel Official creator profile.',url:'profile.html',keywords:'about social links'},
{kind:'page',title:'Community',description:'Join the REBEL community.',url:'community.html',keywords:'community connect'},
{kind:'page',title:'Contact & Collaboration',description:'Contact REBEL for collaboration and enquiries.',url:'contact.html',keywords:'business email collaboration'}
];
let entries=base.slice(),active='all';
function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el}
function render(){
 const term=input.value.trim().toLowerCase();
 const found=entries.filter(x=>(active==='all'||x.kind===active)&&(!term||(x.title+' '+x.description+' '+(x.keywords||'')).toLowerCase().includes(term)));
 results.replaceChildren();count.textContent=found.length+' RESULTS';heading.textContent=term?'Search results':'Explore REBEL';
 if(!found.length){results.append(node('p','search-empty',term?'No matches found. Try another keyword or category.':'No content to show yet.'));return}
 found.slice(0,100).forEach(item=>{const card=node('article','search-result-card'),meta=node('span','search-result-kind',item.kind.toUpperCase()),title=node('h3','',item.title),desc=node('p','',item.description),link=node('a','search-result-link','OPEN ↗');link.href=item.url;card.append(meta,title,desc,link);results.append(card)});
}
async function loadCreatorFeed(){
 try{const r=await fetch('content/rebel-content.json',{cache:'no-store'});if(!r.ok)return;const data=await r.json(),items=Array.isArray(data)?data:data.items;if(!Array.isArray(items))return;
 items.filter(x=>x&&x.status==='published'&&typeof x.title==='string'&&typeof x.body==='string').slice(0,500).forEach(x=>entries.push({kind:'creator',title:x.title,description:x.body.slice(0,180),url:x.type==='music'?'music.html':'quotes.html',keywords:[x.type,x.language,(x.tags||[]).join(' '),x.artist||''].join(' ')}));
 render();
 }catch(_){}
}
form.addEventListener('submit',e=>{e.preventDefault();render()});input.addEventListener('input',render);
chips.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.kind;chips.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}));
const initial=new URLSearchParams(location.search).get('q')||'';input.value=initial;$('search-year').textContent=new Date().getFullYear();render();loadCreatorFeed();if(initial)input.focus();
})();