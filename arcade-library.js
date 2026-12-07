(()=>{'use strict';
const search=document.getElementById('game-search'),chips=[...document.querySelectorAll('.filter-chip')],count=document.getElementById('visible-games'),empty=document.getElementById('library-empty');
let cards=[],filter='all';
// Add lightweight, offline CSS gameplay previews to each library thumbnail.
document.querySelectorAll('.library-game-card').forEach(card=>{const art=card.querySelector('.game-art');if(!art)return;art.classList.add('preview-live');const badge=document.createElement('span');badge.className='preview-badge';badge.textContent=card.dataset.category==='racing'?'MOTION PREVIEW':'ARCADE PREVIEW';art.appendChild(badge);});
function apply(){cards=[...document.querySelectorAll('.library-game-card')];const q=(search.value||'').trim().toLowerCase();let shown=0;cards.forEach(card=>{const okCat=filter==='all'||card.dataset.category===filter;const okText=!q||(card.dataset.name||'').toLowerCase().includes(q)||card.textContent.toLowerCase().includes(q);const visible=okCat&&okText;card.hidden=!visible;if(visible)shown++});count.textContent=shown;empty.hidden=shown!==0}
chips.forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;chips.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});apply()}));
search.addEventListener('input',apply);
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();search.focus()}if(e.key==='Escape'&&document.activeElement===search){search.value='';search.blur();apply()}});
const stats=window.RebelArcade&&window.RebelArcade.stats?window.RebelArcade.stats():null;
if(stats){document.getElementById('played-count').textContent=stats.plays||0;document.getElementById('best-count').textContent=Object.keys(stats.best||{}).length}
document.getElementById('year').textContent=new Date().getFullYear();apply();
const toggle=document.getElementById('arcade-sound-toggle');if(toggle&&window.RebelAudio)window.RebelAudio.attachButton(toggle);
})();
