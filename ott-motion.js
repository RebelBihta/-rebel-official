/* Lightweight REBEL OTT depth and reveal interactions; no autoplay media. */
(()=>{'use strict';
const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cards=[...document.querySelectorAll('.poster,.feature-tile')];
if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
 cards.forEach(card=>{
  card.addEventListener('pointermove',e=>{
   const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   card.style.transform='translateY(-7px) perspective(900px) rotateX('+((.5-y)*5)+'deg) rotateY('+((x-.5)*7)+'deg) scale(1.02)';
  });
  card.addEventListener('pointerleave',()=>{card.style.transform='';});
 });
}
if(!reduce&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('ott-visible');io.unobserve(entry.target);}
 }),{threshold:.08});
 document.querySelectorAll('.shelf-section,.rebel-app-band,.rebel-social-band').forEach(el=>io.observe(el));
}
const hero=document.querySelector('.cinema-hero-bg');
if(hero&&!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
 window.addEventListener('pointermove',e=>{
  const x=(e.clientX/window.innerWidth-.5)*7,y=(e.clientY/window.innerHeight-.5)*5;
  hero.style.transform='scale(1.045) translate3d('+x+'px,'+y+'px,0)';
 },{passive:true});
}
})();