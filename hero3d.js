/* THE REBEL OFFICIAL - 3D hero (Three.js r128 from cdnjs). If anything fails the page stays normal. */
(function(){'use strict';
var box=document.getElementById('hero3d');if(!box||!window.THREE)return;
var T=window.THREE,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var q='auto';try{q=new URLSearchParams(location.search).get('gfx')||localStorage.getItem('rebel_gfx')||'auto'}catch(e){}
if(q==='auto'){var mem=navigator.deviceMemory||4,cores=navigator.hardwareConcurrency||4;q=(mem<=3||cores<=4)?'low':(mem>=8&&cores>=8?'high':'medium')}
if(q==='ultra')q='high';
var C={low:{pr:1,n:50,fps:30,aa:false},medium:{pr:1.5,n:130,fps:60,aa:true},high:{pr:2,n:260,fps:60,aa:true}}[q]||{pr:1.5,n:130,fps:60,aa:true};
var renderer;try{renderer=new T.WebGLRenderer({antialias:C.aa,alpha:true,powerPreference:'low-power'})}catch(e){return}
try{
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,C.pr));
box.appendChild(renderer.domElement);
var scene=new T.Scene(),cam=new T.PerspectiveCamera(45,1,0.1,100);cam.position.set(0,0,11);
/* 3D "R" logo built from original geometry */
var s=new T.Shape();[[0,0],[0,4],[2.4,4],[3.2,3.6],[3.45,2.8],[3.2,2.0],[2.6,1.6],[3.55,0],[2.6,0],[1.75,1.4],[0.9,1.4],[0.9,0]].forEach(function(p,i){i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1])});
var h=new T.Path();[[0.9,2.2],[2.2,2.2],[2.55,2.5],[2.55,2.95],[2.2,3.2],[0.9,3.2]].forEach(function(p,i){i?h.lineTo(p[0],p[1]):h.moveTo(p[0],p[1])});s.holes.push(h);
var g=new T.ExtrudeGeometry(s,{depth:0.9,bevelEnabled:true,bevelThickness:0.12,bevelSize:0.1,bevelSegments:q==='low'?1:3});g.center();
var logo=new T.Mesh(g,new T.MeshStandardMaterial({color:0xc8101e,metalness:0.55,roughness:0.3}));
var ring=new T.Mesh(new T.TorusGeometry(3.6,0.04,8,q==='low'?48:96),new T.MeshStandardMaterial({color:0xc9ced6,metalness:0.9,roughness:0.25}));ring.rotation.x=1.2;
var grp=new T.Group();grp.add(logo);grp.add(ring);scene.add(grp);
scene.add(new T.AmbientLight(0xffffff,0.35));
var r=new T.PointLight(0xff2a3a,2.2,40);r.position.set(-5,3,6);scene.add(r);
var b=new T.PointLight(0x2bb7ff,1.3,40);b.position.set(5,-2,5);scene.add(b);
var d=new T.DirectionalLight(0xffffff,0.6);d.position.set(0,5,8);scene.add(d);
/* particles */
var pos=new Float32Array(C.n*3);for(var i=0;i<C.n;i++){pos[i*3]=(Math.random()-.5)*26;pos[i*3+1]=(Math.random()-.5)*16;pos[i*3+2]=(Math.random()-.5)*14-2}
var pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pos,3));
var pts=new T.Points(pg,new T.PointsMaterial({color:0xff5a66,size:0.07,transparent:true,opacity:0.8,depthWrite:false,blending:T.AdditiveBlending}));scene.add(pts);
function size(){var w=box.clientWidth||1,hh=box.clientHeight||1;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.updateProjectionMatrix();
 var wide=w/hh>1.1;grp.position.set(wide?3.6:0,wide?0:3.2,0);grp.scale.setScalar(wide?1:0.7)}
size();if(window.ResizeObserver)new ResizeObserver(size).observe(box);else addEventListener('resize',size);
var tx=0,ty=0;
if(!reduce)addEventListener('pointermove',function(e){tx=(e.clientX/innerWidth-.5);ty=(e.clientY/innerHeight-.5)},{passive:true});
var run=false,vis=true,last=0,t0=performance.now();
function frame(now){if(!run)return;requestAnimationFrame(frame);if(now-last<1000/C.fps-2)return;last=now;
 var t=(now-t0)/1000;grp.rotation.y+=(tx*0.9+Math.sin(t*0.5)*0.35-grp.rotation.y)*0.05;grp.rotation.x+=(ty*0.5-grp.rotation.x)*0.05;
 ring.rotation.z=t*0.4;pts.rotation.y=t*0.02;r.intensity=2.1+Math.sin(t*2)*0.3;renderer.render(scene,cam)}
function go(){var want=vis&&!document.hidden&&!reduce;if(want&&!run){run=true;requestAnimationFrame(frame)}else if(!want)run=false}
if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[0].isIntersecting;go()}).observe(box);
document.addEventListener('visibilitychange',go);
grp.rotation.y=-0.35;renderer.render(scene,cam);box.classList.add('on');go();
}catch(e){try{box.innerHTML='';box.classList.remove('on')}catch(_){}}
}());
