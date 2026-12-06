/* REBEL FUTURE UI — particles, touch feedback, tilt and reveal */
(()=>{'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero=document.querySelector('.hero');
if(hero&&!reduce){
 const canvas=document.createElement('canvas');canvas.className='rf-canvas';canvas.setAttribute('aria-hidden','true');hero.prepend(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});let w=0,h=0,dpr=1,pts=[],raf=0;
 const resize=()=>{const r=hero.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const n=Math.min(85,Math.max(32,Math.floor(w*h/14500)));pts=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.5+.45}));};
 let pointer={x:-9999,y:-9999};hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};},{passive:true});
 const draw=()=>{ctx.clearRect(0,0,w,h);for(let i=0;i<pts.length;i++){const p=pts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;const dx=pointer.x-p.x,dy=pointer.y-p.y,dist=Math.hypot(dx,dy);if(dist<125){p.x-=dx*.0008;p.y-=dy*.0008;}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(104,244,255,.72)';ctx.fill();for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<105){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle='rgba(104,244,255,'+(1-d/105)*.14+')';ctx.lineWidth=.7;ctx.stroke();}}}raf=requestAnimationFrame(draw);};
 resize();draw();window.addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else if(!raf)draw();});
}
const cursor=document.createElement('div');cursor.className='rf-cursor';document.body.append(cursor);
if(matchMedia('(hover:hover) and (pointer:fine)').matches){window.addEventListener('pointermove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';cursor.classList.add('active');},{passive:true});document.addEventListener('pointerover',e=>{if(e.target.closest('a,button'))cursor.classList.add('active');});}
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.pointerType==='pen'){const r=document.createElement('i');r.className='rf-ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.append(r);setTimeout(()=>r.remove(),700);}},{passive:true});
const tiltTargets=document.querySelectorAll('#explore .cat,.arcade-home-card,.social,.portrait');
tiltTargets.forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty('--rf-x',(x*100)+'%');el.style.setProperty('--rf-y',(y*100)+'%');if(e.pointerType!=='mouse'||innerWidth<761)return;const rx=(.5-y)*7,ry=(x-.5)*9;el.style.transform='perspective(900px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateY(-3px)';},{passive:true});el.addEventListener('pointerleave',()=>{el.style.transform='';},{passive:true});});
const reveal=document.querySelectorAll('main section:not(.hero),.bn');reveal.forEach(el=>el.classList.add('rf-reveal'));
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rf-visible');io.unobserve(e.target);}}),{threshold:.08});reveal.forEach(el=>io.observe(el));}else reveal.forEach(el=>el.classList.add('rf-visible'));
const heroText=document.querySelector('.hero h1');if(heroText&&!reduce){const words=heroText.querySelector('span');if(words){words.animate([{filter:'drop-shadow(0 0 0 transparent)'},{filter:'drop-shadow(0 0 22px #68f4ff55)'},{filter:'drop-shadow(0 0 0 transparent)'}],{duration:3600,iterations:Infinity});}}
})();
