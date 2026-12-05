/* REBEL CITY games: Traffic Dodge, Street Racer, Police Escape (Canvas 2D). Uses RebelArcade.save -> XP via RebelPlayer. */
(function(){'use strict';
var key=document.body.getAttribute('data-game'),$=function(i){return document.getElementById(i)},stage=$('game-stage');
if(!stage||!window.RebelArcade)return;
var W=360,H=480,cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.className='game-board';cv.setAttribute('role','img');cv.setAttribute('aria-label','Game area');stage.appendChild(cv);var x=cv.getContext('2d');
var scoreEl=$('score'),msg=$('game-message'),acts=$('game-actions');
var DIFF={easy:{m:1,s:.8},normal:{m:2,s:1},hard:{m:3,s:1.3}},diff='normal',st='ready',score=0,raf=0,last=0,G=null,mult=2,ptr=null,stickV={x:0,y:0},K={};
var TXT={'traffic-dodge':['Swipe left/right or tap the left/right side. Keyboard: arrows or A/D. Dodge every car.','Dodge traffic. Distance earns points. Score x1 / x2 / x3 by difficulty.'],
'street-racer':['Hold the left or right side of the screen to steer. Keyboard: arrows or A/D. Overtake rivals and hit checkpoints for more time.','Race against the clock. Checkpoints add 7 s, crashes cost 2 s. Score x1 / x2 / x3.'],
'police-escape':['Drag anywhere to steer (floating joystick). Keyboard: arrows or WASD. BOOST button or Space for a speed burst. Survive 45 seconds.','Escape the patrol cars for 45 s to win. Score x1 / x2 / x3.']}[key];
$('instructions').textContent=TXT[0];$('how-to-play').textContent=TXT[1];
function say(t){msg.textContent=t}function setScore(n){score=Math.max(0,Math.floor(n));scoreEl.textContent=score}
function rr(a,b,w,h,c){x.fillStyle=c;x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,5);else x.rect(a,b,w,h);x.fill()}
function car(a,b,w,h,c,lights){rr(a-w/2,b-h/2,w,h,c);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(a-w/2+4,b-h/2+h*.2,w-8,h*.22);if(lights){x.fillStyle='#ffe9a0';x.fillRect(a-w/2+3,b-h/2,6,4);x.fillRect(a+w/2-9,b-h/2,6,4)}}
function road(off,x0,x1){x.fillStyle='#0b0c11';x.fillRect(0,0,W,H);x.fillStyle='#14151d';x.fillRect(x0,0,x1-x0,H);x.fillStyle='#ef3340';x.fillRect(x0-3,0,3,H);x.fillRect(x1,0,3,H);x.fillStyle='#2b2d3a';var n=(x1-x0)/90|0;for(var l=1;l<=n;l++)for(var y=-40+off%80;y<H;y+=80)x.fillRect(x0+l*((x1-x0)/(n+1))-2,y,4,40)}
function txt(t,y,s,c){x.fillStyle=c||'#fff';x.font='800 '+s+'px Manrope,sans-serif';x.textAlign='center';x.fillText(t,W/2,y)}
function hit(a,b){return Math.abs(a.x-b.x)<(a.w+b.w)/2-4&&Math.abs(a.y-b.y)<(a.h+b.h)/2-4}
/* ---- games ---- */
function traffic(){var s=DIFF[diff].s,lw=280/3,C=function(i){return 40+(i+.5)*lw},p={lane:1,x:C(1),y:H-80,w:34,h:60},cars=[],t=0,sp=170*s,sc=0,spawn=.5,off=0;
 return{update:function(d){t+=d;sp+=5*d*s;off+=sp*d;sc+=sp*d/12;p.x+=(C(p.lane)-p.x)*Math.min(1,d*14);spawn-=d;if(spawn<=0){spawn=Math.max(.32,(.95-t*.012)/s);var l=Math.random()*3|0;cars.push({x:C(l),y:-50,w:34,h:60,c:['#2bb7ff','#c9ced6','#ffb000','#ff2e93'][Math.random()*4|0]})}
  for(var i=cars.length-1;i>=0;i--){var c=cars[i];c.y+=sp*d*.75;if(c.y>H+60)cars.splice(i,1);else if(hit(p,c))return over(false)}setScore(sc*mult)},
 draw:function(){road(off,40,320);cars.forEach(function(c){car(c.x,c.y,c.w,c.h,c.c,false)});car(p.x,p.y,p.w,p.h,'#ef3340',true)},
 key:function(k){if(k==='l')p.lane=Math.max(0,p.lane-1);if(k==='r')p.lane=Math.min(2,p.lane+1)},
 up:function(e,px){if(!ptr)return;var dx=e.clientX-ptr.x0;if(Math.abs(dx)>25)this.key(dx<0?'l':'r');else this.key(px<W/2?'l':'r')}}}
function racer(){var s=DIFF[diff].s,p={x:W/2,y:H-90,w:30,h:56},sp=190*s,max=400*s,dist=0,tm=30,ov=0,riv=[],spawn=.6,cp=1,flash=0,note=0,off=0;
 return{update:function(d){var st2=(K.l?-1:0)+(K.r?1:0);if(ptr&&ptr.hold)st2=ptr.hold;p.x+=st2*230*d;if(p.x<48||p.x>312){p.x=Math.max(48,Math.min(312,p.x));sp=Math.max(110,sp-160*d)}else sp=Math.min(max,sp+45*d);
  dist+=sp*d;off+=sp*d;tm-=d;if(tm<=0)return over(false);if(dist>cp*4000){cp++;tm+=7;note=1.2}note-=d;flash-=d;spawn-=d;
  if(spawn<=0){spawn=.7+Math.random()*.7;riv.push({x:60+Math.random()*240,y:-50,w:30,h:56,v:(110+Math.random()*80)*s,hit:0,pass:0,c:['#2bb7ff','#c9ced6','#ffb000'][Math.random()*3|0]})}
  for(var i=riv.length-1;i>=0;i--){var r=riv[i];r.y+=(sp-r.v)*d;if(r.y>H+60||r.y<-300){riv.splice(i,1);continue}if(!r.pass&&r.y>p.y+40){r.pass=1;ov++}if(!r.hit&&hit(p,r)){r.hit=1;sp*=.4;tm-=2;flash=.4}}
  setScore((dist/10+ov*50)*mult)},
 draw:function(){road(off,30,330);riv.forEach(function(r){car(r.x,r.y,r.w,r.h,r.c,false)});car(p.x,p.y,p.w,p.h,flash>0?'#fff':'#ef3340',true);x.textAlign='left';x.fillStyle='#fff';x.font='800 14px Manrope,sans-serif';x.fillText('TIME '+Math.max(0,tm).toFixed(1),12,22);x.textAlign='right';x.fillText(Math.round(sp/2)+' km/h',W-12,22);if(note>0)txt('CHECKPOINT +7s',H/2-80,22,'#ffb000')}}}
function police(){var s=DIFF[diff].s,p={x:W/2,y:H/2,w:26,h:26,vx:0,vy:0},cops=[],t=0,boost=0,cool=0,next=12,bg=0;
 function add(){var side=Math.random()*4|0;cops.push({x:side<2?(side?W-20:20):Math.random()*W,y:side<2?Math.random()*H:(side===2?20:H-20),vx:0,vy:0,w:26,h:26})}add();add();
 G2.boost=function(){if(cool<=0){boost=1;cool=4}};
 return{update:function(d){t+=d;cool-=d;boost-=d;var ix=(K.l?-1:0)+(K.r?1:0)+stickV.x,iy=(K.u?-1:0)+(K.d?1:0)+stickV.y,m=Math.hypot(ix,iy);if(m>1){ix/=m;iy/=m}var sp=150*(boost>0?1.7:1);p.vx+=(ix*sp-p.vx)*Math.min(1,d*8);p.vy+=(iy*sp-p.vy)*Math.min(1,d*8);p.x=Math.max(14,Math.min(W-14,p.x+p.vx*d));p.y=Math.max(14,Math.min(H-14,p.y+p.vy*d));
  if(t>next&&cops.length<5){next+=12;add()}
  for(var i=0;i<cops.length;i++){var c=cops[i],dx=p.x-c.x,dy=p.y-c.y,dd=Math.hypot(dx,dy)||1,cs=(92+t*.8)*s;c.vx+=(dx/dd*cs-c.vx)*Math.min(1,d*2.2);c.vy+=(dy/dd*cs-c.vy)*Math.min(1,d*2.2);c.x+=c.vx*d;c.y+=c.vy*d;if(dd<22)return over(false)}
  setScore(t*10*mult);if(t>=45){setScore((t*10+300)*mult);over(true)}},
 draw:function(){bg+=.02;x.fillStyle='#0b0c11';x.fillRect(0,0,W,H);x.strokeStyle='#1c1e2a';x.lineWidth=1;for(var a=0;a<W;a+=40){x.beginPath();x.moveTo(a,0);x.lineTo(a,H);x.stroke()}for(var b=0;b<H;b+=40){x.beginPath();x.moveTo(0,b);x.lineTo(W,b);x.stroke()}
  cops.forEach(function(c){var a=Math.atan2(c.vy,c.vx);x.save();x.translate(c.x,c.y);x.rotate(a+Math.PI/2);car(0,0,22,38,'#e8eaf0',false);x.fillStyle=Math.sin(bg*8)>0?'#ff2e2e':'#2b6bff';x.fillRect(-9,-4,18,6);x.restore()});
  x.save();x.translate(p.x,p.y);x.rotate(Math.atan2(p.vy,p.vx)+Math.PI/2||0);car(0,0,22,38,boost>0?'#ffb000':'#ef3340',true);x.restore();
  x.textAlign='left';x.fillStyle='#fff';x.font='800 14px Manrope,sans-serif';x.fillText('SURVIVE '+Math.max(0,45-t).toFixed(1)+'s',12,22);x.textAlign='right';x.fillText(cool>0?'BOOST '+cool.toFixed(1):'BOOST READY',W-12,22);
  if(ptr&&ptr.stick){x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;x.beginPath();x.arc(ptr.sx,ptr.sy,40,0,6.3);x.stroke();x.fillStyle='rgba(239,51,64,.6)';x.beginPath();x.arc(ptr.sx+stickV.x*30,ptr.sy+stickV.y*30,16,0,6.3);x.fill()}},
 up:function(){stickV.x=stickV.y=0}}}
var G2={},MK={'traffic-dodge':traffic,'street-racer':racer,'police-escape':police};
/* ---- shell ---- */
function over(win){if(st==='over')return;st='over';halt();var r=RebelArcade.save(key,score),xp=r.xp&&r.xp.xp?' · +'+r.xp.xp+' XP'+(r.xp.levelUp?' · LEVEL UP! LV '+r.xp.level:''):'';$('best').textContent=r.best;$('side-best').textContent=r.best;
 say((win?'VICTORY! ':(r.isBest?'NEW PERSONAL BEST! ':'GAME OVER · '))+score+' points'+xp);G.draw();x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,W,H);txt(win?'VICTORY':'GAME OVER',H/2-10,34,win?'#37f5a5':'#ef3340');txt(score+' points',H/2+26,20);txt('Tap or press NEW GAME',H/2+60,14,'#aab')}
function halt(){cancelAnimationFrame(raf);raf=0}
function run(){if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
function loop(t){raf=requestAnimationFrame(loop);var d=Math.min(.05,(t-last)/1000||0);last=t;if(st==='play')G.update(d);if(st==='play'||st==='ready')G.draw()}
function reset(){halt();st='ready';K={};ptr=null;stickV={x:0,y:0};mult=DIFF[diff].m;G=MK[key]();setScore(0);say('Tap or press any key to start.');pb.textContent='PAUSE';G.draw();txt('TAP TO START',H/2,26);run()}
function begin(){if(st==='over'){reset();return}if(st==='ready'){st='play';say('Go!')}}
function pause(){if(st==='play'){st='paused';halt();say('Paused.');pb.textContent='RESUME';G.draw();x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,W,H);txt('PAUSED',H/2,32)}else if(st==='paused'){st='play';say('Go!');pb.textContent='PAUSE';run()}}
var sel=document.createElement('select');sel.className='arc-btn';sel.setAttribute('aria-label','Difficulty');[['easy','Easy x1'],['normal','Normal x2'],['hard','Hard x3']].forEach(function(o){var e=document.createElement('option');e.value=o[0];e.textContent=o[1];if(o[0]===diff)e.selected=true;sel.appendChild(e)});sel.onchange=function(){diff=sel.value;reset()};
var pb=document.createElement('button');pb.className='arc-btn';pb.textContent='PAUSE';pb.onclick=pause;acts.appendChild(sel);acts.appendChild(pb);
if(key==='police-escape'){var bo=document.createElement('button');bo.className='arc-btn primary';bo.textContent='BOOST';bo.addEventListener('pointerdown',function(e){e.preventDefault();begin();if(G2.boost)G2.boost()});acts.appendChild(bo)}
$('restart').addEventListener('click',reset);
var map={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',ArrowUp:'u',w:'u',W:'u',ArrowDown:'d',s:'d',S:'d'};
document.addEventListener('keydown',function(e){var k=map[e.key];if(e.key===' '||k){if(st==='ready'||st==='play'||st==='over')e.preventDefault()}
 if(e.key==='p'||e.key==='P'||e.key==='Escape'){pause();return}if(!k&&e.key!==' ')return;if(st==='over'&&e.key===' '){reset();return}begin();if(e.key===' '&&G2.boost&&st==='play')G2.boost();if(k){K[k]=1;if(G.key&&!e.repeat)G.key(k)}});
document.addEventListener('keyup',function(e){var k=map[e.key];if(k)K[k]=0});
document.addEventListener('visibilitychange',function(){if(document.hidden&&st==='play')pause()});
function px(e){var r=cv.getBoundingClientRect();return(e.clientX-r.left)/r.width*W}
cv.addEventListener('pointerdown',function(e){e.preventDefault();var wasOver=st==='over';begin();if(wasOver)return;var r=cv.getBoundingClientRect();ptr={id:e.pointerId,x0:e.clientX,y0:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}
 if(key==='street-racer')ptr.hold=px(e)<W/2?-1:1;if(key==='police-escape'){ptr.stick=1;ptr.sx=px(e);ptr.sy=(e.clientY-r.top)/r.height*H}});
cv.addEventListener('pointermove',function(e){if(!ptr||ptr.id!==e.pointerId)return;if(ptr.stick){var dx=(e.clientX-ptr.x0)/45,dy=(e.clientY-ptr.y0)/45,m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}stickV.x=dx;stickV.y=dy}});
function end(e){if(!ptr||ptr.id!==e.pointerId)return;if(G.up&&st==='play')G.up(e,px(e));ptr=null;stickV.x=stickV.y=0}
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('contextmenu',function(e){e.preventDefault()});
window.__rebelCity={state:function(){return st},score:function(){return score}};
reset();
}());
