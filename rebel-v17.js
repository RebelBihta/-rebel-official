(()=>{'use strict';if(window.__REBEL_V17__)return;window.__REBEL_V17__=true;const d=document,b=document.body;
const progress=d.createElement('div');progress.id='rv17-progress';progress.setAttribute('aria-hidden','true');b.append(progress);
const skip=d.createElement('a');skip.className='rv17-skip';skip.href='#main';skip.textContent='Skip to content';d.body.prepend(skip);
const dock=d.createElement('nav');dock.className='rv17-dock';dock.setAttribute('aria-label','Quick navigation');
const links=[['⌂','HOME','index.html'],['▶','MOVIES','movies.html'],['✦','ARCADE','arcade.html'],['◈','REALMS','realms.html'],['＋','STUDIO','creator-studio.html']];
const path=location.pathname.split('/').pop()||'index.html';
links.forEach(([ico,label,url])=>{const a=d.createElement('a');a.href=url;if(path===url)a.setAttribute('aria-current','page');const i=d.createElement('span');i.className='rv17-dot';i.setAttribute('aria-hidden','true');i.textContent=ico;const t=d.createElement('span');t.className='rv17-label';t.textContent=label;a.append(i,t);dock.append(a)});b.append(dock);
const top=d.createElement('button');top.className='rv17-top';top.type='button';top.setAttribute('aria-label','Back to top');top.textContent='↑';top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));b.append(top);
let ticking=false;function scroll(){if(ticking)return;ticking=true;requestAnimationFrame(()=>{const max=d.documentElement.scrollHeight-innerHeight,p=max>0?scrollY/max*100:0;progress.style.width=Math.max(0,Math.min(100,p))+'%';top.classList.toggle('visible',scrollY>420);ticking=false})}addEventListener('scroll',scroll,{passive:true});scroll();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rv17-in');io.unobserve(e.target)}}),{threshold:.08});d.querySelectorAll('main section,.game-panel,.rm-card,.realm-card,.social').forEach(el=>{el.classList.add('rv17-reveal');io.observe(el)})}
d.querySelectorAll('a[target="_blank"]').forEach(a=>{if(!a.rel.includes('noopener'))a.rel=(a.rel+' noopener noreferrer').trim()});
const main=d.querySelector('main');if(main&&!main.id)main.id='main';
})();