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
function soundLabel(on,msg){toggle.setAttribute('aria-pressed',String(!!on));toggle.textContent=msg||('♫ AMBIENT SOUND: '+(on?'ON':'OFF'))}
function stopSound(){if(master&&ctx){try{master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(0,ctx.currentTime,.12)}catch(e){}const old=ctx;setTimeout(()=>{if(ctx===old){oscillators.forEach(o=>{try{o.stop()}catch(_){}});oscillators=[];try{old.close()}catch(e){}ctx=null;master=null}},500)}else{ctx=null;master=null;oscillators=[]}soundLabel(false)}
async function startSound(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC){soundLabel(false,'SOUND NOT SUPPORTED');return}try{ctx=new AC();if(ctx.state==='suspended')await ctx.resume();master=ctx.createGain();master.gain.value=.0001;master.connect(ctx.destination);[55,82.41,110,164.81].forEach((hz,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();o.type=i===0?'sine':'triangle';o.frequency.value=hz;f.type='lowpass';f.frequency.value=520;g.gain.value=[.42,.2,.11,.055][i];o.connect(f);f.connect(g);g.connect(master);o.start();oscillators.push(o)});master.gain.setTargetAtTime(.16,ctx.currentTime,.35);soundLabel(true)}catch(e){stopSound();soundLabel(false,'TAP TO RETRY SOUND')}}
toggle.addEventListener('click',()=>{if(ctx&&ctx.state!=='closed')stopSound();else startSound()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ctx)stopSound()});
})();