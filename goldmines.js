(()=>{'use strict';
const movies=[
{id:'2iyH4GMTO98',title:'Sembi',year:'2026',stars:'Kovai Sarala, Ashwin Kumar Lakshmikanthan',genre:'Drama',tag:'NEW RELEASE'},
{id:'WAzAx_iQQt8',title:'My Dear Bhootham',year:'2026',stars:'Prabhu Deva, Ashwanth Ashokkumar, Remya Nambeesan',genre:'Comedy',tag:'FAMILY FANTASY'},
{id:'zsLMsPSbHNY',title:'Raja The Great',year:'2026',stars:'Ravi Teja, Mehreen Pirzada, Prakash Raj',genre:'Action',tag:'BLOCKBUSTER'},
{id:'7_1ZGFxX3pI',title:'RDX Love',year:'2026',stars:'Tejus Kancherla, Payal Rajput',genre:'Drama',tag:'FULL MOVIE'},
{id:'Xojf144alBo',title:'Uppena',year:'2026',stars:'Panja Vaisshnav Tej, Krithi Shetty, Vijay Sethupathi',genre:'Romance',tag:'FULL MOVIE'},
{id:'uc9wd88XRF8',title:'Do Khiladi',year:'2026',stars:'Siddharth, G. V. Prakash Kumar, Lijomol Jose',genre:'Action',tag:'ACTION HIT'},
{id:'Bon7e5C7KNU',title:'U Turn 2',year:'2026',stars:'Sundeep Kishan, Anya Singh, Divya Ganesh',genre:'Thriller',tag:'THRILLER'},
{id:'B6h-kQLQqec',title:'Sarrainodu',year:'2022',stars:'Allu Arjun, Rakul Preet Singh, Catherine Tresa',genre:'Action',tag:'4K ULTRA HD'},
{id:'js4HJnv4Zu4',title:'Magadheera',year:'2018',stars:'Ram Charan, Kajal Aggarwal, Dev Gill',genre:'Drama',tag:'BLOCKBUSTER'},
{id:'AgwszFUm_yQ',title:'Yevadu',year:'2018',stars:'Ram Charan, Allu Arjun, Shruti Haasan',genre:'Action',tag:'SUPERHIT'},
{id:'ULEQb_l-N08',title:'K.G.F: Chapter 1',year:'2018',stars:'Yash, Srinidhi Shetty',genre:'Action',tag:'FULL MOVIE'},
{id:'zzhfvt5vZHI',title:'Dear Comrade',year:'2019',stars:'Vijay Deverakonda, Rashmika Mandanna',genre:'Drama',tag:'FULL MOVIE'},
{id:'BzTFg0m1l_8',title:'DJ',year:'2017',stars:'Allu Arjun, Pooja Hegde',genre:'Action',tag:'FULL MOVIE'},
{id:'tAD0VYWEWZk',title:'Bheeshma',year:'2020',stars:'Nithin, Rashmika Mandanna',genre:'Romance',tag:'FULL MOVIE'},
{id:'zKcXLEnDTRc',title:'Arya 2',year:'2009',stars:'Allu Arjun, Kajal Aggarwal',genre:'Action',tag:'FULL MOVIE'},
{id:'I3o-UeFZFKo',title:'Fidaa',year:'2017',stars:'Varun Tej, Sai Pallavi',genre:'Romance',tag:'FULL MOVIE'},
{id:'NenlQz-FkLY',title:'Sivaji: The Boss',year:'2007',stars:'Rajinikanth, Shriya Saran',genre:'Action',tag:'FULL MOVIE'}
];
const officialLink=document.getElementById('gm-official-link');const grid=document.getElementById('gm-grid'),search=document.getElementById('gm-search'),empty=document.getElementById('gm-empty'),player=document.getElementById('gm-player-shell'),now=document.getElementById('gm-now-title'),close=document.getElementById('gm-close-player'),filters=[...document.querySelectorAll('[data-filter]')];let active='All';
function render(){grid.innerHTML=movies.map(m=>'<article class="gm-card" tabindex="0" role="button" data-id="'+m.id+'" aria-label="Play '+m.title+'"><div class="gm-poster"><img loading="lazy" src="https://i.ytimg.com/vi/'+m.id+'/hqdefault.jpg" alt="'+m.title+' poster"><span class="gm-play-overlay" aria-hidden="true">▶</span></div><div class="gm-card-body"><h3>'+m.title+'</h3></div></article>').join('');empty.hidden=true}
function play(id){const m=movies.find(x=>x.id===id);if(!m)return;now.textContent=m.title;close.hidden=false;officialLink.href='https://www.youtube.com/watch?v='+m.id;officialLink.hidden=false;player.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+m.id+'?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="'+m.title+' — official Goldmines movie" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';document.getElementById('gm-player-section').scrollIntoView({behavior:'smooth',block:'start'})}
function stop(){player.innerHTML='<div class="gm-player-placeholder"><span>▶</span><strong>YOUR CINEMA SCREEN</strong><small>Select a movie below to start watching inside this page</small></div>';now.textContent='Choose your movie';close.hidden=true;officialLink.href='https://www.youtube.com/@GoldminesTelefilms';officialLink.hidden=true}
grid.addEventListener('click',e=>{const card=e.target.closest('.gm-card');if(card)play(card.dataset.id)});grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.gm-card')){e.preventDefault();play(e.target.dataset.id)}});close.addEventListener('click',stop);render();
})();