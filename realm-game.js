(()=>{'use strict';
const G={
'axe-throw':['Axe Throw','NORSE REALM','Hit the rune target with a precise throw.','Tap the target. The centre earns the most points.','axe'],
'rune-memory':['Rune Memory','NORSE REALM','Memorise the glowing rune sequence and repeat it.','Watch the four rune pads, then tap them in order.','rune'],
'frost-survival':['Frost Survival','NORSE REALM','Dodge falling ice shards and survive the frozen storm.','Drag, swipe or use A-D / arrow keys to move.','dodge'],
'haunted-escape':['Haunted Escape','NIGHTMARE ZONE','Find the exit through a fog maze.','Use arrow keys, WASD or on-screen directions.','maze'],
'hidden-object':['Hidden Object','NIGHTMARE ZONE','Find the symbol shown before the timer runs out.','Tap the matching symbol in the 4×4 grid.','hidden'],
'midnight-survival':['Midnight Survival','NIGHTMARE ZONE','Tap the shadows before they reach the light.','Tap or click each shadow to banish it.','shadows'],
'ember-leap':['Ember Leap','DRAGON EMPIRE','Jump over volcanic cracks and burning obstacles.','Tap, click, Space or ACTION to jump.','leap'],
'dragon-duel':['Dragon Duel','DRAGON EMPIRE','Read the dragon stance and block or counter at the right time.','LEFT = BLOCK. RIGHT / ACTION = STRIKE.','duel'],
'gravity-drift':['Gravity Drift','GALAXY X','Pilot through an asteroid field without collision.','Drag to steer, or use A-D / arrow keys.','drift'],
'meteor-shield':['Meteor Shield','GALAXY X','Destroy meteors before they hit the orbital shield.','Tap/click falling meteors before they reach the bottom.','meteor']
};
const key=new URLSearchParams(location.search).get('g')||'axe-throw',g=G[key]||G['axe-throw'],mode=g[4],$=id=>document.getElementById(id),cv=$('rg-canvas'),c=cv.getContext('2d'),W=900,H=500,store='rebel_realm_best_'+key;
$('rg-title').textContent=g[0];$('rg-world').textContent='REBEL ARCADE · '+g[1];$('rg-description').textContent=g[2];$('rg-help').textContent=g[3];$('back-realm').href='realm.html?r='+({'axe-throw':'norse','rune-memory':'norse','frost-survival':'norse','haunted-escape':'nightmare','hidden-object':'nightmare','midnight-survival':'nightmare','ember-leap':'dragon','dragon-duel':'dragon','gravity-drift':'galaxy','meteor-shield':'galaxy'}[key]);document.title=g[0]+' | REBEL ARCADE';
let best=0;try{best=+(localStorage.getItem(store)||0)}catch(e){}$('rg-best').textContent=best;
let active=false,paused=false,score=0,lives=3,time=60,last=0,raf=0,spawn=0,items=[],px=450,py=420,vy=0,seq=[],seqPos=0,showSeq=false,seqStart=0,seqEnd=0,round=0,maze=[],mx=1,my=1,hidden=[],target='✦',duel='BLOCK',duelAt=0,phase=0;
const symbols=['✦','ᚠ','ᛟ','☾','◆','✧','ᛉ','☠'],colors=['#ff5964','#52c8ff','#ffd15a','#8df0ad'];
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
function sfx(n){if(window.RebelAudio)window.RebelAudio.sfx(n)}
function add(n){score+=n;$('rg-score').textContent=score;sfx('hit')}
function finish(msg){if(!active)return;active=false;paused=false;cancelAnimationFrame(raf);$('rg-pause').disabled=true;$('rg-pause').textContent='PAUSE';$('rg-status').textContent=msg+' Final score: '+score+'.';if(score>best){best=score;try{localStorage.setItem(store,String(best))}catch(e){}$('rg-best').textContent=best}if(window.RebelArcade)window.RebelArcade.save('realm-'+key,score);sfx('win');$('rg-start').textContent='PLAY AGAIN'}
function mazeMake(){maze=Array.from({length:9},(_,y)=>Array.from({length:13},(_,x)=>(x===0||y===0||x===12||y===8||Math.random()<.15)?1:0));for(let x=1;x<=12;x++)maze[1][x]=0;for(let y=1;y<=8;y++)maze[y][12]=0;maze[1][1]=0;maze[8][12]=0;mx=1;my=1}
function hiddenMake(){target=pick(symbols);hidden=Array.from({length:16},()=>pick(symbols));hidden[Math.floor(Math.random()*16)]=target}
function seqNext(){seq.push(Math.floor(Math.random()*4));seqPos=0;showSeq=true;seqStart=performance.now();seqEnd=seqStart+seq.length*450}
function start(){cancelAnimationFrame(raf);active=true;paused=false;score=0;lives=3;time=60;last=performance.now();spawn=0;items=[];px=450;py=420;vy=0;seq=[];seqPos=0;round=0;phase=0;duelAt=0;if(mode==='rune')seqNext();if(mode==='maze')mazeMake();if(mode==='hidden')hiddenMake();$('rg-score').textContent='0';$('rg-lives').textContent='3';$('rg-time').textContent='60';$('rg-status').textContent='Challenge started. Good luck.';$('rg-start').textContent='RESTART';$('rg-pause').disabled=false;raf=requestAnimationFrame(loop)}
function hurt(){lives--;$('rg-lives').textContent=lives;sfx('fail');if(lives<=0)finish('OUT OF LIVES')}
function loop(now){if(!active)return;raf=requestAnimationFrame(loop);if(paused){last=now;draw(now);return}let dt=Math.min(.05,(now-last)/1000||0);last=now;time=Math.max(0,time-dt);$('rg-time').textContent=Math.ceil(time);if(time<=0){finish('TIME UP');draw(now);return}update(dt,now);draw(now)}
function update(dt,now){
 if(mode==='rune'&&showSeq&&now>seqEnd)showSeq=false;
 if(['dodge','drift','meteor'].includes(mode)){spawn-=dt;if(spawn<=0){items.push({x:rnd(35,865),y:-25,r:rnd(13,24),v:rnd(145,245)});spawn=mode==='dodge'?.46:mode==='drift'?.58:.52}items.forEach(o=>o.y+=o.v*dt);items=items.filter(o=>o.y<540)}
 if(mode==='dodge'||mode==='drift'){let i=items.findIndex(o=>Math.hypot(o.x-px,o.y-py)<o.r+18);if(i>=0){items.splice(i,1);hurt()}}if(mode==='meteor'){let i=items.findIndex(o=>o.y>448);if(i>=0){items.splice(i,1);hurt()}}
 if(mode==='shadows'){spawn-=dt;if(spawn<=0){items.push({x:rnd(15,885),y:rnd(15,485),r:rnd(13,24),v:rnd(15,34)});spawn=.72}items.forEach(o=>{let dx=450-o.x,dy=250-o.y,d=Math.hypot(dx,dy)||1;o.x+=dx/d*o.v*dt;o.y+=dy/d*o.v*dt;if(d<28)o.hit=true});let i=items.findIndex(o=>o.hit);if(i>=0){items.splice(i,1);hurt()}}
 if(mode==='leap'){phase+=dt;vy+=1150*dt;py+=vy*dt;if(py>420){py=420;vy=0}spawn-=dt;if(spawn<=0){items.push({x:930,w:rnd(25,48),h:rnd(38,80),v:260+score});spawn=rnd(.85,1.3)}items.forEach(o=>o.x-=o.v*dt);items=items.filter(o=>o.x>-70);let i=items.findIndex(o=>Math.abs(o.x-px)<22+o.w/2&&py>420-o.h);if(i>=0){items.splice(i,1);hurt()}}
 if(mode==='duel'&&now>duelAt){duel=Math.random()>.5?'BLOCK':'STRIKE';duelAt=now+rnd(1050,1700)}
}
function txt(t,x,y,size=22,color='#fff'){c.fillStyle=color;c.font='800 '+size+'px Manrope, sans-serif';c.textAlign='center';c.fillText(t,x,y)}
function background(){let a=mode==='dodge'?'#0b2942':mode==='shadows'?'#06120c':mode==='leap'?'#35130c':mode==='drift'?'#170d2b':'#111827',gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,a);gr.addColorStop(1,'#07090e');c.fillStyle=gr;c.fillRect(0,0,W,H);c.strokeStyle='#ffffff0c';for(let x=0;x<W;x+=45){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<H;y+=45){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}}
function draw(now=0){background();
 if(mode==='axe'){let x=450+Math.sin(now/900)*100;txt('RUNE TARGET',450,65,18,'#9eeaff');[95,70,45,20].forEach((r,i)=>{c.beginPath();c.arc(x,215,r,0,Math.PI*2);c.strokeStyle=i===3?'#ff5365':'#8adcf0';c.lineWidth=i===3?7:3;c.stroke()});txt('✦',x,224,23);txt('TAP THE CENTRE',450,390,18,'#c5d1e0')}
 if(mode==='rune'){for(let i=0;i<4;i++){let x=250+(i%2)*210,y=100+Math.floor(i/2)*170,step=Math.floor((now-seqStart)/450),lit=showSeq&&seq[step]===i&&(now-seqStart)%450<300;c.fillStyle=lit?colors[i]:'#202b3a';c.fillRect(x,y,180,135);txt(['ᚠ','ᛟ','ᚱ','ᛉ'][i],x+90,y+85,50,lit?'#081018':colors[i])}txt(showSeq?'WATCH THE RUNES':'REPEAT THE SEQUENCE',450,55,18,'#dce7f6')}
 if(['dodge','drift','meteor'].includes(mode)){items.forEach(o=>{c.beginPath();c.arc(o.x,o.y,o.r,0,Math.PI*2);c.fillStyle=mode==='dodge'?'#b7f0ff':mode==='drift'?'#b49bff':'#ff7855';c.shadowBlur=18;c.shadowColor=c.fillStyle;c.fill();c.shadowBlur=0});if(mode!=='meteor'){c.fillStyle=mode==='dodge'?'#73dfff':'#d5b6ff';c.beginPath();c.moveTo(px,py-24);c.lineTo(px-20,py+20);c.lineTo(px+20,py+20);c.closePath();c.fill()}else{c.fillStyle='#6bdcff';c.fillRect(0,465,900,12);txt('ORBITAL SHIELD',450,440,16,'#9cecff')}}
 if(mode==='maze'){let cw=54,ch=49;for(let y=0;y<9;y++)for(let x=0;x<13;x++){c.fillStyle=maze[y][x]?'#28313e':'#101923';c.fillRect(100+x*cw,20+y*ch,cw-3,ch-3)}c.fillStyle='#ff5964';c.fillRect(100+mx*cw+12,20+my*ch+10,28,28);c.fillStyle='#8df0ad';c.fillRect(100+12*cw+10,20+8*ch+8,32,32);txt('FIND THE EXIT',450,492,16,'#cbd5e1')}
 if(mode==='hidden'){txt('FIND THIS SYMBOL: '+target,450,55,24,'#ffd15a');hidden.forEach((s,i)=>{let x=215+(i%4)*120,y=90+Math.floor(i/4)*95;c.fillStyle='#202b3a';c.fillRect(x,y,92,72);txt(s,x+46,y+49,32,'#dce7f6')})}
 if(mode==='shadows'){c.beginPath();c.arc(450,250,54,0,Math.PI*2);c.fillStyle='#e2c56b';c.fill();items.forEach(o=>{c.beginPath();c.arc(o.x,o.y,o.r,0,Math.PI*2);c.fillStyle='#24392d';c.fill();txt('☠',o.x,o.y+7,17,'#9cf0b4')});txt('TAP THE SHADOWS',450,45,18,'#b6e8c2')}
 if(mode==='leap'){c.fillStyle='#ff6a36';c.fillRect(0,452,900,48);c.fillStyle='#ffd18a';c.fillRect(0,452,900,5);c.fillStyle='#8ff2bb';c.fillRect(px-17,py-36,34,36);items.forEach(o=>{c.fillStyle='#ff693c';c.fillRect(o.x-o.w/2,420-o.h,o.w,o.h)});txt('JUMP THE LAVA',450,60,20,'#ffbc90')}
 if(mode==='duel'){txt('DRAGON DUEL',450,95,26,'#ffb66d');txt(duel,450,240,58,duel==='BLOCK'?'#70dfff':'#ff6a58');c.fillStyle='#243040';c.fillRect(190,330,220,95);c.fillRect(490,330,220,95);txt('BLOCK',300,385,24,'#70dfff');txt('STRIKE',600,385,24,'#ff8b70');txt('LEFT = BLOCK · RIGHT = STRIKE',450,465,15,'#c5d1e0')}
 if(!active){c.fillStyle='#0009';c.fillRect(0,0,W,H);txt('READY FOR THE CHALLENGE?',450,225,26);txt('PRESS START TO PLAY',450,270,17,'#ff7c87')}else if(paused){c.fillStyle='#0009';c.fillRect(0,0,W,H);txt('PAUSED',450,245,34)}}
function mazeMove(dx,dy){let nx=Math.max(1,Math.min(12,mx+dx)),ny=Math.max(1,Math.min(8,my+dy));if(maze[ny]&&!maze[ny][nx]){mx=nx;my=ny;if(mx===12&&my===8){add(300);finish('YOU ESCAPED THE MAZE')}}}
function action(x,y){if(!active||paused)return;
 if(mode==='axe'){let tx=450+Math.sin(performance.now()/900)*100,d=Math.hypot(x-tx,y-215);if(d<22)add(100);else if(d<48)add(50);else if(d<90)add(20);else hurt()}
 else if(mode==='rune'){if(showSeq)return;let idx=(y<250?0:2)+(x<450?0:1);if(idx===seq[seqPos]){seqPos++;if(seqPos===seq.length){add(seq.length*15);round++;if(round>=12)finish('RUNE MASTER');else seqNext()}}else{hurt();seq=[];round=0;seqNext()}}
 else if(mode==='maze'){let cw=54,ch=49,tx=Math.floor((x-100)/cw),ty=Math.floor((y-20)/ch);if(tx>=0&&tx<13&&ty>=0&&ty<9)mazeMove(Math.sign(tx-mx),Math.sign(ty-my))}
 else if(mode==='hidden'){let col=Math.floor((x-215)/120),row=Math.floor((y-90)/95),i=row*4+col;if(col>=0&&col<4&&row>=0&&row<4){if(hidden[i]===target){add(25);hiddenMake()}else hurt()}}
 else if(mode==='shadows'||mode==='meteor'){let i=items.findIndex(o=>Math.hypot(o.x-x,o.y-y)<o.r+18);if(i>=0){items.splice(i,1);add(mode==='meteor'?12:10)}}
 else if(mode==='leap'){if(py>=419)vy=-535}
 else if(mode==='duel'){let pick=x<450?'BLOCK':'STRIKE';if(pick===duel&&performance.now()>duelAt-750)add(20);else hurt();duelAt=performance.now()+900}
 else if(mode==='dodge'||mode==='drift'){px=x;py=Math.max(70,Math.min(445,y))}
}
cv.addEventListener('pointerdown',e=>{let r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;if(mode==='dodge'||mode==='drift'){px=x;py=y}else action(x,y);cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(e.buttons&&['dodge','drift'].includes(mode)){let r=cv.getBoundingClientRect();px=(e.clientX-r.left)/r.width*W;py=(e.clientY-r.top)/r.height*H}});
document.addEventListener('keydown',e=>{if(!active||paused)return;let k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup','arrowdown',' '].includes(k))e.preventDefault();if(['dodge','drift'].includes(mode)){if(k==='arrowleft'||k==='a')px-=45;if(k==='arrowright'||k==='d')px+=45;if(k==='arrowup'||k==='w')py-=35;if(k==='arrowdown'||k==='s')py+=35}else if(mode==='maze'){let m={'arrowleft':[-1,0],'a':[-1,0],'arrowright':[1,0],'d':[1,0],'arrowup':[0,-1],'w':[0,-1],'arrowdown':[0,1],'s':[0,1]}[k];if(m)mazeMove(m[0],m[1])}else if(mode==='leap'&&k===' ')action(450,220);else if(mode==='duel'&&k==='arrowleft')action(300,380);else if(mode==='duel'&&(k==='arrowright'||k===' '))action(600,380)});
$('rg-mobile-controls').addEventListener('click',e=>{let b=e.target.dataset.control;if(!b)return;if(['dodge','drift'].includes(mode))px+=b==='left'?-55:b==='right'?55:0;else if(mode==='maze')mazeMove(b==='left'?-1:b==='right'?1:0,b==='action'?1:0);else if(mode==='leap'&&b==='action')action(450,220);else if(mode==='duel')action(b==='left'?300:600,380);else action(450,250)});
$('rg-start').addEventListener('click',start);$('rg-pause').addEventListener('click',()=>{if(!active)return;paused=!paused;$('rg-pause').textContent=paused?'RESUME':'PAUSE';$('rg-status').textContent=paused?'Game paused.':'Game resumed.';sfx('click')});$('year').textContent=new Date().getFullYear();draw();
})();