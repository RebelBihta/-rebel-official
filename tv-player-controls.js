/* REBEL TV Player Controls v1 — remote-friendly controls for native HTML5 media. */
(function(){
 'use strict';
 var ua=navigator.userAgent||'';
 var isTV=/Android TV|Google TV|BRAVIA|AFT[A-Z0-9]+|SmartTV|SMART-TV|HbbTV|MiTV|Tizen.*TV|Web0S/i.test(ua);
 if(!isTV)return;
 document.documentElement.classList.add('rebel-tv-player');
 var attached=new WeakMap();
 function visible(el){if(!el||!el.isConnected||el.hidden||el.closest('[hidden]'))return false;var s=getComputedStyle(el),r=el.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>0&&r.height>0}
 function button(label,action,cls){var b=document.createElement('button');b.type='button';b.className='tv-player-btn'+(cls?' '+cls:'');b.textContent=label;b.addEventListener('click',action);return b}
 function add(video){
  if(attached.has(video)||!video.parentNode)return;
  attached.set(video,true);video.setAttribute('tabindex','0');
  var root=document.createElement('div');root.className='tv-player-controls';root.setAttribute('aria-label','REBEL TV player remote controls');
  var status=document.createElement('span');status.className='tv-player-status';status.setAttribute('role','status');status.textContent='TV REMOTE READY';
  var enable=button('ENABLE REMOTE CONTROLS',function(){activate(true)},'tv-player-enable');
  var row=document.createElement('div');row.className='tv-player-actions';row.hidden=true;
  function activate(on){root.classList.toggle('active',on);row.hidden=!on;enable.hidden=on;video.controls=!on;if(on){video.focus({preventScroll:true});play.focus({preventScroll:true});status.textContent='REMOTE CONTROLS ACTIVE'}else{status.textContent='NATIVE PLAYER CONTROLS';video.focus({preventScroll:true})}}
  var back=button('BACK TO PLAYER',function(){activate(false)});
  var minus=button('−10 SEC',function(){video.currentTime=Math.max(0,(video.currentTime||0)-10)});
  var play=button('▶ PLAY',function(){if(video.paused)video.play().catch(function(){status.textContent='PLAYBACK COULD NOT START'});else video.pause()});
  var plus=button('+10 SEC',function(){video.currentTime=Math.min(video.duration||Infinity,(video.currentTime||0)+10)});
  var volDown=button('VOL −',function(){video.muted=false;video.volume=Math.max(0,Math.round((video.volume-.1)*10)/10)});
  var mute=button('MUTE',function(){video.muted=!video.muted;sync()});
  var volUp=button('VOL +',function(){video.muted=false;video.volume=Math.min(1,Math.round((video.volume+.1)*10)/10)});
  var full=button('FULLSCREEN',function(){var target=video.closest('.rm-smart-player')||video.parentElement;if(!document.fullscreenElement){(target.requestFullscreen||video.requestFullscreen).call(target).catch(function(){status.textContent='FULLSCREEN NOT SUPPORTED'})}else document.exitFullscreen().catch(function(){})});
  row.append(minus,play,plus,volDown,mute,volUp,full,back);
  root.append(enable,row,status);
  video.insertAdjacentElement('afterend',root);
  function sync(){play.textContent=video.paused?'▶ PLAY':'Ⅱ PAUSE';mute.textContent=video.muted||video.volume===0?'UNMUTE':'MUTE';}
  ['play','pause','volumechange','ended'].forEach(function(ev){video.addEventListener(ev,sync)});
  video.addEventListener('error',function(){status.textContent='MEDIA ERROR · CHECK SOURCE'});
  video.addEventListener('playing',function(){status.textContent='PLAYING'});
  video.addEventListener('waiting',function(){status.textContent='BUFFERING'});
  video.addEventListener('loadedmetadata',sync);sync();
  video.addEventListener('keydown',function(e){if(e.key==='Enter'&&root.classList.contains('active')){if(e.target===video){e.preventDefault();activate(true)}}});
  video.__rebelTvExit=function(){if(root.classList.contains('active'))activate(false)};
  var observer=new MutationObserver(function(){root.hidden=!visible(video)});observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','style']});
  root.hidden=!visible(video);
 }
 function scan(){document.querySelectorAll('video').forEach(add)}
 scan();new MutationObserver(scan).observe(document.documentElement,{subtree:true,childList:true});
 document.addEventListener('keydown',function(e){
  if(!['Escape','Backspace','BrowserBack','GoBack'].includes(e.key)&&e.keyCode!==4)return;
  var active=document.activeElement,video=active&&active.closest?active.closest('video'):null;
  if(!video){var open=document.querySelector('.rmModal.open video,.rm-modal.open video');video=open||null}
  if(video&&video.__rebelTvExit){var controls=video.nextElementSibling;if(controls&&controls.classList.contains('tv-player-controls')&&controls.classList.contains('active')){e.preventDefault();e.stopImmediatePropagation();video.__rebelTvExit()}}
 },true);
})();
