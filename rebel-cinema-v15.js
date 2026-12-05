(()=>{'use strict';
const $=s=>document.querySelector(s);
const overlay=document.createElement('div');
overlay.className='rm-watch-overlay';
overlay.id='rmWatchOverlay';
overlay.innerHTML='<section class="rm-watch-shell" role="dialog" aria-modal="true" aria-label="REBEL in-app watch"><div class="rm-watch-top"><div class="rm-watch-brand">REBEL <b>CINEMA</b></div><div class="rm-watch-actions"><a class="rm-btn hot" id="rmWatchExternal" target="_blank" rel="noopener">OPEN BINGR ↗</a><button class="rm-watch-close" id="rmWatchClose" type="button">CLOSE ✕</button></div></div><div class="rm-watch-frame-wrap"><iframe class="rm-watch-frame" id="rmWatchFrame" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="Bingr title player"></iframe></div><div class="rm-watch-help"><strong>REBEL IN-APP VIEW</strong> · If Bingr permits embedding, it will play above. If the frame is blocked or stays blank, use <a class="rm-watch-fallback" id="rmWatchFallback" target="_blank" rel="noopener">OPEN OFFICIAL BINGR PAGE ↗</a>. Provider sign-in, ads, playback rules and DRM remain controlled by Bingr.</div></section>';
document.body.appendChild(overlay);
const frame=$('#rmWatchFrame'),ext=$('#rmWatchExternal'),fallback=$('#rmWatchFallback');
function open(url,title){if(!url||!/^https:\/\/bingr\.st\//i.test(url))return;ext.href=url;fallback.href=url;frame.src='about:blank';overlay.classList.add('open');document.body.style.overflow='hidden';setTimeout(()=>{frame.src=url},40);overlay.setAttribute('aria-label','REBEL Cinema: '+(title||'Watch title'))}
function close(){overlay.classList.remove('open');document.body.style.overflow='';frame.src='about:blank'}
$('#rmWatchClose').addEventListener('click',close);
overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
document.addEventListener('click',e=>{
 const link=e.target.closest('.rm-card-link, #rmModalWatch, .rm-hero-actions a.hot');
 if(!link)return;
 const url=link.href;
 if(!url||!url.startsWith('https://bingr.st/'))return;
 e.preventDefault();e.stopPropagation();
 const card=link.closest('.rm-card');
 open(url,card?.dataset.title||'Featured title');
},true);
})();