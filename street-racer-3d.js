(function(){
'use strict';
var $=function(id){return document.getElementById(id)},stage=$('game-stage'),msg=$('game-message'),scoreEl=$('score'),bestEl=$('best'),sideBest=$('side-best'),actions=$('game-actions');
if(!stage||!window.THREE||!window.RebelArcade)return;
stage.innerHTML='';
var W=960,H=540,scene=new THREE.Scene();scene.background=new THREE.Color(0x070910);scene.fog=new THREE.Fog(0x070910,38,150);
var camera=new THREE.PerspectiveCamera(62,W/H,.1,240);camera.position.set(0,8,13);camera.lookAt(0,0,-18);
var renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));renderer.setSize(W,H);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;renderer.domElement.className='rebel3d-canvas';renderer.domElement.setAttribute('aria-label','3D Street Racer game');stage.appendChild(renderer.domElement);
var hemi=new THREE.HemisphereLight(0x9cbcff,0x17101a,2.1);scene.add(hemi);
var keyLight=new THREE.DirectionalLight(0xffffff,2.4);keyLight.position.set(-7,13,7);keyLight.castShadow=true;scene.add(keyLight);
var redLight=new THREE.PointLight(0xff1738,24,38);redLight.position.set(5,5,-16);scene.add(redLight);
var blueLight=new THREE.PointLight(0x1c6dff,18,34);blueLight.position.set(-6,4,-35);scene.add(blueLight);
var mat=function(c,rough,metal){return new THREE.MeshStandardMaterial({color:c,roughness:rough===undefined?.55:rough,metalness:metal||0})};
var asphalt=mat(0x171a22,.95),laneMat=mat(0x747b8c,.5),redMat=mat(0xef233c,.35,.45),glass=mat(0x182d42,.18,.55),rubber=mat(0x08090d,.95),white=mat(0xe7edf6,.32,.35);
var road=new THREE.Mesh(new THREE.BoxGeometry(15,.25,190),asphalt);road.position.set(0,-.2,-45);road.receiveShadow=true;scene.add(road);
var ground=new THREE.Mesh(new THREE.PlaneGeometry(260,240),mat(0x080b12,1));ground.rotation.x=-Math.PI/2;ground.position.set(0,-.36,-50);scene.add(ground);
// REBEL CITY ATMOSPHERE: layered neon street lamps for added depth.
(function(){var lampMat=new THREE.MeshStandardMaterial({color:0xff304f,emissive:0xff1738,emissiveIntensity:2.1,roughness:.3});var poleMat=new THREE.MeshStandardMaterial({color:0x303747,metalness:.72,roughness:.38});for(var side of [-1,1]){for(var li=0;li<9;li++){var z=-82+li*19;var x=side*9.6;var pole=new THREE.Mesh(new THREE.CylinderGeometry(.075,.11,5.8,8),poleMat);pole.position.set(x,2.7,z);scene.add(pole);var arm=new THREE.Mesh(new THREE.BoxGeometry(1.15,.09,.11),poleMat);arm.position.set(x-side*.48,5.45,z);scene.add(arm);var lamp=new THREE.Mesh(new THREE.BoxGeometry(.42,.12,.3),lampMat);lamp.position.set(x-side*.92,5.36,z);scene.add(lamp);var glow=new THREE.Mesh(new THREE.SphereGeometry(.19,8,8),new THREE.MeshBasicMaterial({color:0xff3456}));glow.position.set(x-side*.92,5.22,z);scene.add(glow)}}})();

var stripes=[];for(var z=-130;z<20;z+=12){for(var lane=-1;lane<=1;lane++){if(lane===0)continue;var dash=new THREE.Mesh(new THREE.BoxGeometry(.12,.035,5),laneMat);dash.position.set(lane*2.5,-.055,z);scene.add(dash);stripes.push(dash)}}
for(var side of [-1,1]){var rail=new THREE.Mesh(new THREE.BoxGeometry(.22,.55,190),redMat);rail.position.set(side*7.55,.18,-45);scene.add(rail)}
var buildings=[];for(var i=0;i<42;i++){var side=i%2?1:-1,bh=5+Math.random()*20,bw=3+Math.random()*5,bd=4+Math.random()*9,b=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd),mat(i%3===0?0x171b2c:0x101521,.8,.15));b.position.set(side*(12+Math.random()*19),bh/2-0.3,-i*5-8);scene.add(b);buildings.push(b);var glow=new THREE.Mesh(new THREE.BoxGeometry(bw*.58,.09,.08),mat(i%2?0x2b65ff:0xff263f,.3,.3));glow.position.set(b.position.x,bh*.65,b.position.z+bd/2+.05);scene.add(glow)}
function makeCar(color,isPlayer){var g=new THREE.Group(),body=new THREE.Mesh(new THREE.BoxGeometry(1.65,.62,3.1),mat(color,.27,.62));body.position.y=.72;body.castShadow=true;g.add(body);var hood=new THREE.Mesh(new THREE.BoxGeometry(1.52,.22,.85),mat(color,.24,.55));hood.position.set(0,1.02,-.92);g.add(hood);var cabin=new THREE.Mesh(new THREE.BoxGeometry(1.25,.65,1.45),glass);cabin.position.set(0,1.24,.12);cabin.castShadow=true;g.add(cabin);var roof=new THREE.Mesh(new THREE.BoxGeometry(1.18,.09,1.35),mat(0x111722,.2,.45));roof.position.set(0,1.58,.12);g.add(roof);
for(var sx of [-.88,.88])for(var sz of [-.98,1]){var wheel=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.2,16),rubber);wheel.rotation.z=Math.PI/2;wheel.position.set(sx,.43,sz);wheel.castShadow=true;g.add(wheel)}
var lampMat=mat(isPlayer?0xfff2c0:0xffdf9a,.2);for(var lx of [-.52,.52]){var lamp=new THREE.Mesh(new THREE.BoxGeometry(.34,.12,.06),lampMat);lamp.position.set(lx,.78,-1.57);g.add(lamp)}
if(isPlayer){var under=new THREE.PointLight(0xff1738,7,7);under.position.set(0,.35,0);g.add(under)}
return g}
var player=makeCar(0xef233c,true);player.position.set(0,0,5);scene.add(player);
var traffic=[],lanes=[-4.8,0,4.8],clock=new THREE.Clock(),state='ready',score=0,best=0,time=60,lives=3,speed=34,spawn=0,steer=0,keys={},difficulty='normal',mult=2,paused=false,raf=0,last=0,soundOn=false,audio=null,engineOsc=null,engineGain=null;
var diff={easy:{speed:29,m:1},normal:{speed:35,m:2},hard:{speed:42,m:3}};
function audioStart(){if(!soundOn)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();if(!engineOsc){engineOsc=audio.createOscillator();engineGain=audio.createGain();engineOsc.type='sawtooth';engineOsc.frequency.value=65;engineGain.gain.value=.018;engineOsc.connect(engineGain);engineGain.connect(audio.destination);engineOsc.start()}}catch(e){}}
function beep(f,d){if(!soundOn)return;try{audioStart();var o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.08,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch(e){}}
function hud(){scoreEl.textContent=Math.floor(score);$('game-message').textContent=msg.textContent;var t=document.getElementById('rebel3d-hud');if(t)t.innerHTML='<span>TIME <b>'+Math.ceil(time)+'s</b></span><span>SPEED <b>'+Math.round(speed*3)+' km/h</b></span><span>LIVES <b>'+('♥ '.repeat(lives))+'</b></span>'}
function setMessage(s){msg.textContent=s}
function spawnCar(){var lane=lanes[Math.random()*3|0],car=makeCar([0x24a6ff,0xe4e8f0,0xffb21d,0x9b69ff][Math.random()*4|0],false);car.scale.setScalar(.9);car.position.set(lane,0,-105-Math.random()*15);scene.add(car);traffic.push({mesh:car,z:car.position.z,lane:lane,passed:false})}
function clearTraffic(){traffic.forEach(function(c){scene.remove(c.mesh)});traffic=[]}
function saveRun(){var r=RebelArcade.save('street-racer',Math.floor(score));best=r.best||0;bestEl.textContent=best;sideBest.textContent=best;setMessage((r.isBest?'NEW PERSONAL BEST! ':'RACE OVER · ')+Math.floor(score)+' points'+(r.xp&&r.xp.xp?' · +'+r.xp.xp+' XP':''));beep(180,.35);state='over';if(engineGain)engineGain.gain.setTargetAtTime(0,audio.currentTime,.1);hud()}
function finish(){if(state!=='play')return;saveRun()}
function reset(){cancelAnimationFrame(raf);raf=0;clearTraffic();score=0;time=60;lives=3;speed=diff[difficulty].speed;spawn=.8;steer=0;player.position.x=0;state='ready';paused=false;hud();setMessage('Tap the road or press an arrow key to start.');render();if(engineGain)engineGain.gain.setTargetAtTime(0,audio.currentTime,.1)}
function start(){if(state==='over')reset();if(state==='ready'){state='play';audioStart();setMessage('GO! Overtake traffic and stay alive.');beep(620,.12);last=performance.now();loop(last)}}
function togglePause(){if(state==='play'){state='paused';setMessage('PAUSED');if(engineGain&&audio)engineGain.gain.setTargetAtTime(0,audio.currentTime,.08);render()}else if(state==='paused'){state='play';setMessage('Back on the road!');last=performance.now();loop(last)}}
function render(){renderer.render(scene,camera)}
function loop(now){if(state!=='play')return;raf=requestAnimationFrame(loop);var dt=Math.min(.045,(now-last)/1000);last=now;time-=dt;score+=dt*speed*.72*mult;if(time<=0){time=0;finish();return}
var steerInput=(keys.ArrowLeft||keys.a?-1:0)+(keys.ArrowRight||keys.d?1:0);if(touchDir)steerInput=touchDir;steer+=(steerInput-steer)*Math.min(1,dt*7);player.position.x=Math.max(-5.4,Math.min(5.4,player.position.x+steer*9*dt));player.rotation.z=-steer*.09;player.rotation.y=-steer*.035;
speed=Math.min(diff[difficulty].speed+13,speed+dt*1.2);spawn-=dt;if(spawn<=0){spawnCar();spawn=Math.max(.48,1.18-(speed-diff[difficulty].speed)*.025)+Math.random()*.35}
stripes.forEach(function(d){d.position.z+=speed*dt;if(d.position.z>16)d.position.z=-130});
for(var ti=0;ti<traffic.length;ti++){var c=traffic[ti];c.z+=speed*dt;c.mesh.position.z=c.z;if(!c.passed&&c.z>7){c.passed=true;score+=65*mult;beep(820,.07)}if(Math.abs(c.z-5)<2.3&&Math.abs(c.mesh.position.x-player.position.x)<1.35){c.z=30;c.mesh.position.z=30;lives--;beep(95,.28);if(lives<=0){finish();return}}}
traffic=traffic.filter(function(c){if(c.z>20){scene.remove(c.mesh);return false}return true});
if(engineOsc&&audio)engineOsc.frequency.setTargetAtTime(55+speed*2,audio.currentTime,.08);
hud();render()}
var touchDir=0;
function steerFromPointer(e){var r=renderer.domElement.getBoundingClientRect();touchDir=Math.max(-1,Math.min(1,((e.clientX-r.left)/Math.max(1,r.width)-.5)*2));}
renderer.domElement.addEventListener('pointerdown',function(e){e.preventDefault();start();steerFromPointer(e);try{renderer.domElement.setPointerCapture(e.pointerId)}catch(_){}});
renderer.domElement.addEventListener('pointermove',function(e){if(e.buttons||e.pointerType==='touch')steerFromPointer(e)});
function release(){touchDir=0}renderer.domElement.addEventListener('pointerup',release);renderer.domElement.addEventListener('pointercancel',release);renderer.domElement.addEventListener('lostpointercapture',release);
document.addEventListener('keydown',function(e){if(['ArrowLeft','ArrowRight','a','d','A','D',' '].indexOf(e.key)>=0)e.preventDefault();keys[e.key]=true;if(state==='ready')start();if(e.key==='p'||e.key==='Escape')togglePause()});
document.addEventListener('keyup',function(e){keys[e.key]=false});
document.addEventListener('visibilitychange',function(){if(document.hidden&&state==='play')togglePause()});
renderer.domElement.addEventListener('webglcontextlost',function(e){e.preventDefault();if(state==='play')togglePause();setMessage('Graphics paused. Return to the game when the display is ready.');});
window.addEventListener('resize',function(){var w=Math.min(stage.clientWidth||W,960);camera.aspect=w/H;camera.updateProjectionMatrix();renderer.setSize(w,w/(W/H));});
var style=document.createElement('style');style.textContent='.rebel3d-canvas{width:100%;height:auto;max-width:960px;border:1px solid #ef334066;border-radius:10px;touch-action:none;box-shadow:0 12px 50px #0009}.rebel3d-hud{display:flex;justify-content:space-around;gap:8px;flex-wrap:wrap;width:min(100%,960px);padding:10px;background:#10131c;border:1px solid #ffffff18;border-radius:8px;color:#9da8ba;font-size:12px}.rebel3d-hud b{color:#fff;margin-left:5px}.rebel3d-help{color:#9da8ba;font-size:12px;text-align:center;margin:8px 0}';document.head.appendChild(style);
var hudEl=document.createElement('div');hudEl.id='rebel3d-hud';hudEl.className='rebel3d-hud';stage.appendChild(hudEl);var help=document.createElement('p');help.className='rebel3d-help';help.textContent='← → / A D to steer · Touch left/right side on mobile · Avoid traffic · 3 lives';stage.appendChild(help);
var select=document.createElement('select');select.className='arc-btn';select.setAttribute('aria-label','Difficulty');[['easy','EASY x1'],['normal','NORMAL x2'],['hard','HARD x3']].forEach(function(v){var o=document.createElement('option');o.value=v[0];o.textContent=v[1];if(v[0]===difficulty)o.selected=true;select.appendChild(o)});select.onchange=function(){difficulty=select.value;mult=diff[difficulty].m;reset()};
var pause=document.createElement('button');pause.className='arc-btn';pause.textContent='PAUSE';pause.onclick=togglePause;
var sound=document.createElement('button');sound.className='arc-btn';sound.textContent='SOUND: OFF';sound.onclick=function(){soundOn=!soundOn;sound.textContent='SOUND: '+(soundOn?'ON':'OFF');if(soundOn){audioStart();beep(540,.1)}else if(engineGain&&audio)engineGain.gain.setTargetAtTime(0,audio.currentTime,.1)};
actions.appendChild(select);actions.appendChild(pause);actions.appendChild(sound);
$('restart').onclick=reset;best=(RebelArcade.stats().best||{} )['street-racer']||0;bestEl.textContent=best;sideBest.textContent=best;mult=diff[difficulty].m;reset();
})();