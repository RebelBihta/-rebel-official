/* REBEL AAA trailer controls and subtle pointer tilt. */
(()=>{'use strict';
const frame=document.getElementById('aaa-trailer-frame');
const picks=[...document.querySelectorAll('.aaa-pick[data-video]')];
const title=document.querySelector('.aaa-player-copy h3'), studio=document.querySelector('.aaa-player-copy>span'), subtitle=document.querySelector('.aaa-player-copy p'), watch=document.querySelector('.aaa-watch');
const audio=document.getElementById('aaa-audio');
let muted=true, active='QdBZY2fkU-0';
function load(video, data){
 active=video;
 frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(video)+'?autoplay=1&mute='+(muted?'1':'0')+'&controls=0&loop=1&playlist=QdBZY2fkU-0,VQRLujxTm3c,BO8lX3hDU30,7pEjhaBjlj0&playsinline=1&rel=0&modestbranding=1';
 title.textContent=data.title;studio.textContent='FEATURED · '+data.studio;subtitle.textContent=data.subtitle;watch.href='https://www.youtube.com/results?search_query='+encodeURIComponent(data.search);
 picks.forEach(p=>{const on=p.dataset.video===video;p.classList.toggle('active',on);p.setAttribute('aria-pressed',String(on));});
}
picks.forEach(p=>p.addEventListener('click',()=>load(p.dataset.video,{title:p.dataset.title,studio:p.dataset.studio,subtitle:p.dataset.subtitle,search:p.dataset.search})));
audio?.addEventListener('click',()=>{muted=!muted;audio.textContent=muted?'SOUND OFF':'SOUND ON';audio.setAttribute('aria-pressed',String(!muted));const p=picks.find(x=>x.dataset.video===active);if(p)load(active,{title:p.dataset.title,studio:p.dataset.studio,subtitle:p.dataset.subtitle,search:p.dataset.search});});
const canTilt=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
if(canTilt&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelectorAll('[data-tilt] .aaa-game-art').forEach(card=>{
  card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='rotateY('+(x*9)+'deg) rotateX('+(-y*8)+'deg) translateY(-3px)';});
  card.addEventListener('pointerleave',()=>{card.style.transform='';});
 });
}
})();
