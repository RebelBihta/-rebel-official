(()=>{'use strict';
const search=document.getElementById('game-search'),cards=[...document.querySelectorAll('.library-game-card')],chips=[...document.querySelectorAll('.filter-chip')],count=document.getElementById('visible-games'),empty=document.getElementById('library-empty');
let filter='all';
// Add lightweight, offline CSS gameplay previews to each library thumbnail.
cards.forEach(card=>{const art=card.querySelector('.game-art');if(!art)return;art.classList.add('preview-live');const badge=document.createElement('span');badge.className='preview-badge';badge.textContent=card.dataset.category==='racing'?'MOTION PREVIEW':'ARCADE PREVIEW';art.appendChild(badge);});
function apply(){const q=(search.value||'').trim().toLowerCase();let shown=0;cards.forEach(card=>{const okCat=filter==='all'||card.dataset.category===filter;const okText=!q||(card.dataset.name||'').includes(q)||card.textContent.toLowerCase().includes(q);const visible=okCat&&okText;card.hidden=!visible;if(visible)shown++});count.textContent=shown;empty.hidden=shown!==0}
chips.forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;chips.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});apply()}));
search.addEventListener('input',apply);
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();search.focus()}if(e.key==='Escape'&&document.activeElement===search){search.value='';search.blur();apply()}});
const stats=window.RebelArcade&&window.RebelArcade.stats?window.RebelArcade.stats():null;
if(stats){document.getElementById('played-count').textContent=stats.plays||0;document.getElementById('best-count').textContent=Object.keys(stats.best||{}).length}
document.getElementById('year').textContent=new Date().getFullYear();apply();
const toggle=document.getElementById('arcade-sound-toggle');let ctx=null,master=null,oscillators=[];
function stopSound(){if(master){master.gain.setTargetAtTime(0,ctx.currentTime,.18);const old=ctx;setTimeout(()=>{if(ctx===old){oscillators.forEach(o=>{try{o.stop()}catch(_){}});oscillators=[];old.close();ctx=null;master=null}},750)}toggle.setAttribute('aria-pressed','false');toggle.textContent='♫ AMBIENT SOUND: OFF'}
function startSound(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC){toggle.textContent='SOUND NOT SUPPORTED';return}ctx=new AC();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);master.gain.setTargetAtTime(.035,ctx.currentTime,.8);[55,82.41,110,164.81].forEach((hz,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=i===0?'sine':'triangle';o.frequency.value=hz;g.gain.value=[.42,.15,.09,.035][i];o.connect(g);g.connect(master);o.start();oscillators.push(o)});toggle.setAttribute('aria-pressed','true');toggle.textContent='♫ AMBIENT SOUND: ON'}
toggle.addEventListener('click',()=>{if(ctx)stopSound();else startSound()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ctx)stopSound()});
})();