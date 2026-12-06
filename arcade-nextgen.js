/* REBEL ARCADE · 3D card interaction layer */
(()=>{'use strict';
const root=document.querySelector('.rebel-library');
if(!root)return;
const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches;
const cards=[...root.querySelectorAll('.library-game-card,.aaa-game-card,.featured-game')];
if(reduce||!cards.length)return;
cards.forEach(card=>{
 let raf=0,last=null;
 const reset=()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');card.style.setProperty('--px','50%');card.style.setProperty('--py','50%');card.classList.remove('is-3d-active');};
 const move=e=>{
  if(!fine||e.pointerType!=='mouse')return;
  const rect=card.getBoundingClientRect();
  const x=Math.max(0,Math.min(1,(e.clientX-rect.left)/Math.max(1,rect.width)));
  const y=Math.max(0,Math.min(1,(e.clientY-rect.top)/Math.max(1,rect.height)));
  last={x,y};if(raf)return;
  raf=requestAnimationFrame(()=>{
   raf=0;if(!last)return;
   const rx=(.5-last.y)*7,ry=(last.x-.5)*9;
   card.style.setProperty('--rx',rx.toFixed(2)+'deg');
   card.style.setProperty('--ry',ry.toFixed(2)+'deg');
   card.style.setProperty('--px',(last.x*100).toFixed(1)+'%');
   card.style.setProperty('--py',(last.y*100).toFixed(1)+'%');
   card.classList.add('is-3d-active');
  });
 };
 card.addEventListener('pointermove',move,{passive:true});
 card.addEventListener('pointerleave',()=>{last=null;if(raf)cancelAnimationFrame(raf);raf=0;reset();},{passive:true});
 card.addEventListener('pointerdown',()=>card.classList.add('is-pressed'),{passive:true});
 ['pointerup','pointercancel'].forEach(type=>card.addEventListener(type,()=>card.classList.remove('is-pressed'),{passive:true}));
 card.addEventListener('blur',reset,true);
});
})();