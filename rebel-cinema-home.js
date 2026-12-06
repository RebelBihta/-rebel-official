/* REBEL CINEMA homepage modules: carousel, resume shelf and genre rails. */
(function(){
'use strict';
const grid=document.getElementById('rmGrid'),hero=document.querySelector('.rm-hero');
if(!grid||!hero)return;
const originals=[...grid.querySelectorAll('.rm-card')];
const readCard=card=>{const img=card.querySelector('.rm-poster img'),link=card.querySelector('.rm-card-link');return{card,title:card.dataset.title||card.querySelector('h3')?.textContent||'Featured title',year:card.dataset.year||'',genre:card.dataset.genre||'',description:card.dataset.description||'',image:img?.getAttribute('src')||'',alt:img?.alt||'',url:link?.href||'#',id:(link?.href.match(/\/movie\/(\d+)/)||[])[1]||card.dataset.title||''}};
const titles=originals.map(readCard);
function cloneCard(item){const clone=item.card.cloneNode(true);clone.removeAttribute('id');clone.addEventListener('click',e=>{e.preventDefault();item.card.click()});clone.querySelectorAll('a').forEach(a=>a.tabIndex=-1);return clone}
function shelf(id,title,subtitle,items){if(!items.length)return;const section=document.createElement('section');section.className='rm-cinema-shelf';section.id=id;const head=document.createElement('div');head.className='rm-cinema-shelf-head';const copy=document.createElement('div'),h=document.createElement('h2'),p=document.createElement('p'),rail=document.createElement('div');h.textContent=title;p.textContent=subtitle;copy.append(h,p);head.append(copy);rail.className='rm-cinema-rail';items.forEach(item=>rail.append(cloneCard(item)));section.append(head,rail);const explore=document.querySelector('#trending');explore?.parentNode.insertBefore(section,explore.nextSibling);return section}
function progressFor(item){try{const seconds=Number(localStorage.getItem('rebel-watch-'+item.id)||0);return Number.isFinite(seconds)&&seconds>15?seconds:0}catch(_){return 0}}
const resume=titles.map(item=>({...item,seconds:progressFor(item)})).filter(item=>item.seconds>0).sort((a,b)=>b.seconds-a.seconds);
if(resume.length){const section=shelf('continue-watching','CONTINUE WATCHING','Pick up where you left off on this device',resume);if(section)resume.forEach((item,i)=>{const card=section.querySelectorAll('.rm-card')[i],body=card?.querySelector('.rm-card-body');if(!body)return;const bar=document.createElement('div'),fill=document.createElement('span');bar.className='rm-resume-progress';fill.style.width='35%';bar.append(fill);body.append(bar);const label=document.createElement('small');label.className='rm-resume-label';label.textContent='RESUME · SAVED POSITION';body.append(label)})}
const genres=[['action-shelf','ACTION & ADVENTURE','Big-screen action and epic journeys',t=>/action|adventure/i.test(t.genre)],['scifi-shelf','SCI-FI & FANTASY','Worlds beyond the ordinary',t=>/science fiction|sci-fi|fantasy/i.test(t.genre)],['thriller-shelf','THRILLER & HORROR','Dark stories and edge-of-seat picks',t=>/thriller|horror|crime/i.test(t.genre)]];
genres.forEach(([id,title,sub,test])=>shelf(id,title,sub,titles.filter(test)));
/* Upgrade the static spotlight into a manual, accessible featured carousel. */
const slides=titles.filter(t=>t.image&&!t.image.startsWith('data:')).slice(0,5);
if(slides.length>1){
 const image=hero.querySelector('.rm-hero-bg'),heading=hero.querySelector('h1'),desc=hero.querySelector('.rm-hero-content p'),meta=hero.querySelector('.rm-meta'),watch=hero.querySelector('.rm-hero-actions .hot');
 if(image&&heading&&desc&&meta&&watch){
  let index=Math.max(0,slides.findIndex(t=>t.title==='Avengers: Doomsday'));
  const controls=document.createElement('div');controls.className='rm-hero-carousel-controls';controls.setAttribute('aria-label','Featured titles');
  const dots=document.createElement('div');dots.className='rm-hero-dots';
  const prev=document.createElement('button'),next=document.createElement('button');prev.type=next.type='button';prev.textContent='‹';next.textContent='›';prev.setAttribute('aria-label','Previous featured title');next.setAttribute('aria-label','Next featured title');
  slides.forEach((t,i)=>{const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label','Show '+t.title);dot.addEventListener('click',()=>show(i));dots.append(dot)});
  controls.append(dots,prev,next);hero.append(controls);
  function show(n){index=(n+slides.length)%slides.length;const t=slides[index];hero.classList.remove('rm-hero-changing');void hero.offsetWidth;hero.classList.add('rm-hero-changing');image.src=t.image;image.alt=t.alt;heading.innerHTML='';const line=document.createElement('span');line.textContent=t.title.toUpperCase();heading.append(line);desc.textContent=t.description||'Discover this featured title in the REBEL entertainment universe.';meta.innerHTML='';[t.year,t.genre.split('·')[0]?.trim()||'FEATURED','REBEL PICK'].filter(Boolean).forEach(v=>{const tag=document.createElement('span');tag.textContent=v;meta.append(tag)});watch.href=t.url;watch.textContent='▶ VIEW TITLE';[...dots.children].forEach((d,i)=>d.setAttribute('aria-current',String(i===index)))}
  prev.addEventListener('click',()=>show(index-1));next.addEventListener('click',()=>show(index+1));show(index);
  let startX=0;hero.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX},{passive:true});hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55)show(index+(dx<0?1:-1))},{passive:true});
 }
}
})();
