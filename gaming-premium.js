(function(){'use strict';
var root=document.getElementById('gz-library');if(!root)return;
var games=[
 {name:'Street Racer',desc:'Neon highway racing. Dodge traffic and chase your best distance.',url:'street-racer.html',cat:'Racing',icon:'🏎️',color:'#ff334f',tag:'REBEL CITY'},
 {name:'Traffic Dodge',desc:'Switch lanes, survive the rush and push your score higher.',url:'traffic-dodge.html',cat:'Racing',icon:'🚦',color:'#ff8b35',tag:'REBEL CITY'},
 {name:'Police Escape',desc:'Escape the patrol through a neon city. Stay alive to win.',url:'police-escape.html',cat:'Action',icon:'🚔',color:'#ff3c65',tag:'REBEL CITY'},
 {name:'Snake Challenge',desc:'Classic arcade survival. Eat, grow and beat your record.',url:'snake.html',cat:'Arcade',icon:'🐍',color:'#c7ed54',tag:'CLASSIC ARCADE'},
 {name:'Tic Tac Toe',desc:'Challenge the computer and build your win streak.',url:'tic-tac-toe.html',cat:'Puzzle',icon:'✕',color:'#5ed5ff',tag:'CLASSIC ARCADE'},
 {name:'2048 Puzzle',desc:'Merge matching tiles and chase the 2048 tile.',url:'2048.html',cat:'Puzzle',icon:'🔢',color:'#ffd15a',tag:'CLASSIC ARCADE'},
 {name:'Flappy Challenge',desc:'Tap to fly, read the gaps and dodge every obstacle.',url:'flappy.html',cat:'Arcade',icon:'🪽',color:'#b78aff',tag:'CLASSIC ARCADE'},
 {name:'Reaction Test',desc:'Test your reflexes and set a new fastest reaction.',url:'reaction.html',cat:'Arcade',icon:'⚡',color:'#ffe35b',tag:'CLASSIC ARCADE'},
 {name:'Memory Match',desc:'Find every pair with fewer moves and faster time.',url:'memory.html',cat:'Puzzle',icon:'🧠',color:'#67e6bb',tag:'CLASSIC ARCADE'}
];
var filters=['All','Racing','Action','Arcade','Puzzle'],active='All',query='';
var filterBox=document.getElementById('gz-filters'),search=document.getElementById('gz-search');
function sound(){if(!window.gzSoundOn)return;try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;var c=window.gzAudio||(window.gzAudio=new C());if(c.state==='suspended')c.resume();var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(620,c.currentTime);o.frequency.exponentialRampToValueAtTime(940,c.currentTime+.07);g.gain.setValueAtTime(.045,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.11);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.12)}catch(e){}}
window.gzSoundOn=false;
if(filterBox){filterBox.innerHTML=filters.map(function(f){return '<button class="gz-filter" type="button" data-filter="'+f+'" aria-pressed="'+(f==='All')+'">'+f+'</button>'}).join('');filterBox.addEventListener('click',function(e){var b=e.target.closest('[data-filter]');if(!b)return;active=b.dataset.filter;filterBox.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});render();sound()})}
function render(){var list=games.filter(function(g){return(active==='All'||g.cat===active)&&(g.name+' '+g.desc+' '+g.tag).toLowerCase().indexOf(query)>=0});root.innerHTML=list.length?list.map(function(g){return '<a class="gz-game" href="'+g.url+'" style="--accent:'+g.color+'"><div class="gz-game-top"><span class="gz-game-icon">'+g.icon+'</span><span class="gz-game-tag">'+g.tag+' · '+g.cat+'</span><h3>'+g.name+'</h3><p>'+g.desc+'</p></div><div class="gz-game-bottom"><span class="gz-play">PLAY NOW ↗</span></div></a>'}).join(''):'<div class="gz-empty">No games match that search. Try another title or category.</div>';
root.querySelectorAll('.gz-game').forEach(function(card){card.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(850px) rotateY('+(x*7)+'deg) rotateX('+(-y*6)+'deg) translateY(-3px)'});card.addEventListener('pointerleave',function(){card.style.transform=''});card.addEventListener('click',sound)})}
if(search)search.addEventListener('input',function(){query=search.value.trim().toLowerCase();render()});
var toggle=document.getElementById('gz-sound');if(toggle)toggle.addEventListener('click',function(){window.gzSoundOn=!window.gzSoundOn;toggle.setAttribute('aria-pressed',String(window.gzSoundOn));toggle.textContent=window.gzSoundOn?'♫ SOUND ON':'♫ SOUND OFF';if(window.gzSoundOn)sound()});
render();
})();