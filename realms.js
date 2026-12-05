(function(){'use strict';
var ORDER=['classic','city','norse','nightmare','galaxy','dragon'];
var CL=[['Snake Challenge','snake.html'],['Tic Tac Toe','tic-tac-toe.html'],['2048 Puzzle','2048.html'],['Flappy Challenge','flappy.html'],['Reaction Test','reaction.html'],['Memory Match','memory.html']];
var R={
classic:{n:'Classic Arcade',t:'Pixel Hall',fx:'pixel',a:'#ffd93d',g:['#0b0a16','#1b1233'],l:'A retro hall of glowing cabinets, scanlines and high-score dreams. The original six games live here.',games:CL},
city:{n:'Rebel City',t:'Neon Streets · 3D Drive',fx:'rain',a:'#ff2e5b',g:['#07080d','#1a0c1f'],l:'A browser-based 3D driving world with a third-person camera, neon skyline, traffic, touch steering and hold-to-accelerate controls.',games:[['REBEL CITY 3D DRIVE','rebel-city-3d.html'],['Street Racer','street-racer.html'],['Traffic Dodge','traffic-dodge.html'],['Police Escape','police-escape.html']]},
norse:{n:'Norse Realm',t:'Frostbound Kingdoms',fx:'snow',a:'#4de1ff',g:['#06101f','#12355a'],l:'Frozen fjords, glowing runes and a sky of aurora. Survive the storm and earn your name.',games:[['Axe Throw','realm-game.html?g=axe-throw'],['Rune Memory','realm-game.html?g=rune-memory'],['Frost Survival','realm-game.html?g=frost-survival']]},
nightmare:{n:'Nightmare Zone',t:'Fog Line',fx:'fog',a:'#6bff9e',g:['#030404','#0c1511'],l:'A dead forest, a silent house and something moving in the fog. Keep the light close.',games:[['Haunted Escape','realm-game.html?g=haunted-escape'],['Hidden Object','realm-game.html?g=hidden-object'],['Midnight Survival','realm-game.html?g=midnight-survival']]},
dragon:{n:'Dragon Empire',t:'Ashen Throne',fx:'ember',a:'#ff8a1c',g:['#120606','#3a0f0a'],l:'Volcano ridges, rivers of lava and wings across a red sky. Only the bold reach the throne.',games:[['Ember Leap','realm-game.html?g=ember-leap'],['Dragon Duel','realm-game.html?g=dragon-duel']]},
galaxy:{n:'Galaxy X',t:'Orbit Station',fx:'star',a:'#9d7bff',g:['#04050f','#140b33'],l:'Nebula skies, drifting stations and meteor showers. Keep your orbit steady.',games:[['Gravity Drift','realm-game.html?g=gravity-drift'],['Meteor Shield','realm-game.html?g=meteor-shield']]}
};
window.REBEL_REALMS=R;
var low=false,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){var q='auto';try{q=new URLSearchParams(location.search).get('gfx')||localStorage.getItem('rebel_gfx')||'auto'}catch(e){}
if(q==='auto')q=((navigator.deviceMemory||4)<=3||(navigator.hardwareConcurrency||4)<=4)?'low':'medium';low=q==='low';if(low)document.body.classList.add('low-fx')}());
/* hub: mouse tilt (touch keeps normal scrolling) */
document.querySelectorAll('.realm-card').forEach(function(c){if(reduce)return;
c.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg)'});
c.addEventListener('pointerleave',function(){c.style.transform=''})});
/* realm page */
var root=document.getElementById('realm-root');
if(root){var id=(new URLSearchParams(location.search).get('r')||'classic');if(!R[id])id='classic';var d=R[id];
 document.title=d.n+' | REBEL ARCADE';document.body.classList.add('realm-enter');
 document.body.style.setProperty('--g1',d.g[0]);document.body.style.setProperty('--g2',d.g[1]);document.body.style.setProperty('--a',d.a);
 var i=ORDER.indexOf(id),prev=ORDER[(i+5)%6],next=ORDER[(i+1)%6],h='';
 d.games.forEach(function(g,k){var n=('0'+(k+1)).slice(-2);
  h+=g[1]?'<a class="gcard" href="'+g[1]+'"><small>GAME '+n+'</small><h3>'+g[0]+'</h3><span class="st">PLAY NOW →</span></a>':'<div class="gcard soon" aria-disabled="true"><small>GAME '+n+'</small><h3>'+g[0]+'</h3><span class="st">COMING SOON</span></div>'});
 root.innerHTML='<section class="rhero realm-detail-hero arcade-wrap"><div class="realm-orb" aria-hidden="true"></div><p class="arcade-kicker">REBEL ARCADE · REALM '+('0'+(i+1)).slice(-2)+' / 06</p><h1>'+d.n.replace(/^(\\S+)/,'<span>$1</span>')+'</h1><p class="realm-world-title">'+d.t.toUpperCase()+'</p><p class="rlead">'+d.l+'</p><div class="realm-detail-actions"><span class="realm-world-status"><i></i> WORLD PORTAL ACTIVE</span><button class="realm-sound" id="realm-sound" type="button" aria-pressed="false">♫ SOUND OFF</button></div></section><section class="arcade-wrap realm-games-section"><div class="realm-games-heading"><div><p class="arcade-kicker">PORTAL DESTINATIONS</p><h2>GAMES IN THIS <span>REALM</span></h2></div><small>'+d.games.filter(function(g){return !!g[1]}).length+' PLAYABLE · '+d.games.filter(function(g){return !g[1]}).length+' IN DEVELOPMENT</small></div><div class="gcards">'+h+'</div><div class="rnav"><a class="arcade-back" href="realm.html?r='+prev+'">← '+R[prev].n+'</a><a class="arcade-back" href="realms.html">ALL REALMS</a><a class="arcade-back" href="realm.html?r='+next+'">'+R[next].n+' →</a></div></section>';
 fx(d.fx,d.a);setupRealmAudio(d.fx);setupGameCardDepth()}
function setupGameCardDepth(){document.querySelectorAll('.gcard').forEach(function(c){c.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse'||reduce)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(700px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg) translateY(-3px)'});c.addEventListener('pointerleave',function(){c.style.transform=''})})}
function setupRealmAudio(kind){var btn=document.getElementById('realm-sound');if(!btn)return;if(window.RebelAudio){window.RebelAudio.attachButton(btn);return}var ac=null,master=null,active=false,nodes=[];function label(on,msg){btn.textContent=msg||('♫ SOUND '+(on?'ON':'OFF'));btn.setAttribute('aria-pressed',String(!!on))}
function stop(){if(master&&ac){try{master.gain.cancelScheduledValues(ac.currentTime);master.gain.setTargetAtTime(0,ac.currentTime,.12)}catch(e){}try{nodes.forEach(function(n){try{n.stop()}catch(_){}});ac.close()}catch(e){}}ac=null;master=null;nodes=[];active=false;label(false)}
async function start(){var C=window.AudioContext||window.webkitAudioContext;if(!C){label(false,'SOUND NOT SUPPORTED');return}try{ac=new C();if(ac.state==='suspended')await ac.resume();master=ac.createGain();master.gain.value=.0001;master.connect(ac.destination);var base={rain:110,snow:174,fog:72,ember:82,star:220,pixel:330}[kind]||110;[1,1.5,2].forEach(function(mult,j){var o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();o.type=j===0?'sine':'triangle';o.frequency.value=base*mult;f.type='lowpass';f.frequency.value=kind==='pixel'?1000:520;g.gain.value=j===0?.2:.075;o.connect(f);f.connect(g);g.connect(master);o.start();nodes.push(o)});master.gain.setTargetAtTime(.2,ac.currentTime,.35);active=true;label(true)}catch(e){stop();label(false,'TAP TO RETRY SOUND')}}
btn.addEventListener('click',function(){if(active)stop();else start()});document.addEventListener('visibilitychange',function(){if(document.hidden&&active)stop()})}
function fx(kind,col){var cv=document.getElementById('fx');if(!cv)return;var ctx;try{ctx=cv.getContext('2d')}catch(e){return}if(!ctx)return;
 var W=0,H=0,pr=Math.min(window.devicePixelRatio||1,low?1:1.5),k=low?.4:1,P=[],N={snow:130,rain:150,fog:9,ember:90,star:170,pixel:70}[kind]*k|0,met=null;
 function size(){W=innerWidth;H=innerHeight;cv.width=W*pr;cv.height=H*pr;ctx.setTransform(pr,0,0,pr,0,0)}size();addEventListener('resize',size);
 for(var i=0;i<N;i++)P.push({x:Math.random(),y:Math.random(),v:.3+Math.random(),s:.6+Math.random()*2.2,d:Math.random()*6.28});
 var run=false,last=0,t0=performance.now(),fl=0;
 function draw(now){var t=(now-t0)/1000,i,p;ctx.clearRect(0,0,W,H);
  if(kind==='snow'){ctx.fillStyle='rgba(255,255,255,.85)';for(i=0;i<N;i++){p=P[i];p.y+=p.v*.0016;p.x+=Math.sin(t+p.d)*.0003;if(p.y>1)p.y=0;ctx.beginPath();ctx.arc(p.x*W,p.y*H,p.s,0,6.3);ctx.fill()}}
  else if(kind==='rain'){ctx.strokeStyle='rgba(160,200,255,.38)';ctx.lineWidth=1;ctx.beginPath();for(i=0;i<N;i++){p=P[i];p.y+=p.v*.02;p.x-=.002;if(p.y>1){p.y=-.05;p.x=Math.random()*1.1}ctx.moveTo(p.x*W,p.y*H);ctx.lineTo(p.x*W-3,p.y*H+14)}ctx.stroke();var g=ctx.createLinearGradient(0,H*.78,0,H);g.addColorStop(0,'rgba(255,46,91,0)');g.addColorStop(1,'rgba(255,46,91,.22)');ctx.fillStyle=g;ctx.fillRect(0,H*.78,W,H*.22)}
  else if(kind==='fog'){for(i=0;i<N;i++){p=P[i];var x=((p.x+t*.01*p.v)%1.4-.2)*W,y=(.25+p.y*.7)*H,r=H*(.25+p.s*.12),g2=ctx.createRadialGradient(x,y,0,x,y,r);g2.addColorStop(0,'rgba(150,190,170,.09)');g2.addColorStop(1,'rgba(150,190,170,0)');ctx.fillStyle=g2;ctx.fillRect(x-r,y-r,2*r,2*r)}
   if(Math.random()<.012)fl=.35+Math.random()*.3;fl*=.9;ctx.fillStyle='rgba(0,0,0,'+(.15+fl)+')';ctx.fillRect(0,0,W,H)}
  else if(kind==='ember'){for(i=0;i<N;i++){p=P[i];p.y-=p.v*.0022;p.x+=Math.sin(t*2+p.d)*.0006;if(p.y<-.02){p.y=1.02;p.x=Math.random()}ctx.fillStyle='hsla('+(15+p.s*12)+',100%,'+(50+p.s*5)+'%,'+(.3+.5*p.y)+')';ctx.fillRect(p.x*W,p.y*H,p.s,p.s)}}
  else if(kind==='star'){for(i=0;i<N;i++){p=P[i];ctx.fillStyle='rgba(255,255,255,'+(.35+.5*Math.sin(t*p.v*2+p.d))+')';ctx.fillRect(p.x*W,p.y*H,p.s*.7,p.s*.7)}
   if(!met&&Math.random()<.008)met={x:Math.random()*W,y:0,l:0};if(met){met.x-=9;met.y+=5;met.l++;ctx.strokeStyle='rgba(200,180,255,'+(1-met.l/40)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(met.x,met.y);ctx.lineTo(met.x+40,met.y-22);ctx.stroke();if(met.l>40)met=null}}
  else{for(i=0;i<N;i++){p=P[i];p.y+=p.v*.0009;if(p.y>1)p.y=0;ctx.fillStyle=['#ffd93d','#37f5a5','#8c5bff','#ef3340'][i%4];ctx.globalAlpha=.35+.5*Math.abs(Math.sin(t+p.d));var s=4+(i%3)*2;ctx.fillRect((p.x*W)|0,(p.y*H)|0,s,s)}ctx.globalAlpha=1;ctx.fillStyle='rgba(0,0,0,.18)';for(var y=0;y<H;y+=4)ctx.fillRect(0,y,W,1)}}
 function loop(now){if(!run)return;requestAnimationFrame(loop);if(now-last<(low?33:15))return;last=now;draw(now)}
 function go(){var w=!document.hidden&&!reduce;if(w&&!run){run=true;requestAnimationFrame(loop)}else if(!w)run=false}
 document.addEventListener('visibilitychange',go);draw(performance.now());go()}
}());
