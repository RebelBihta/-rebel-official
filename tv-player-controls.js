/* REBEL TV Player Controls v2 — resilient remote controls for native HTML5 media. */
(function(){
 'use strict';
 var ua=navigator.userAgent||'';
 var isTV=/Android TV|Google TV|BRAVIA|AFT[A-Z0-9]+|SmartTV|SMART-TV|HbbTV|MiTV|Tizen.*TV|Web0S/i.test(ua);
 if(!isTV)return;
 document.documentElement.classList.add('rebel-tv-player');
 var attached=new WeakMap();
 function visible(el){if(!el||!el.isConnected||el.hidden||el.closest('[hidden]'))return false;var s=getComputedStyle(el),r=el.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>0&&r.height>0}
 function safeFocus(el){try{el&&el.focus({preventScroll:true})}catch(_){try{el&&el.focus()}catch(__){}}}
 function button(label,action,cls){var b=document.createElement('button');b.type='button';b.className='tv-player-btn'+(cls?' '+cls:'');b.textContent=label;b.addEventListener('click',action);return b}
 function add(video){
  if(attached.has(video)||!video.parentNode)return;
  attached.set(video,true);video.setAttribute('tabindex','0');
  var root=document.createElement('div');root.className='tv-player-controls';root.setAttribute('aria-label','REBEL TV player remote controls');
  var status=document.createElement('span');status.className='tv-player-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.textContent='TV REMOTE READY';
  var enable=button('ENABLE REMOTE CONTROLS',function(){activate(true)},'tv-player-enable');
  var row=document.createElement('div');row.className='tv-player-actions';row.hidden=true;
  function activate(on){root.classList.toggle('active',on);row.hidden=!on;enable.hidden=on;video.controls=!on;if(on){safeFocus(play);status.textContent='REMOTE CONTROLS ACTIVE'}else{status.textContent='NATIVE PLAYER CONTROLS';safeFocus(enable)}}
  function reportPlayError(err){status.textContent='PLAYBACK COULD NOT START';if(err)console.warn('REBEL TV playback:',err)}
  function togglePlayback(){if(video.paused){try{var result=video.play();if(result&&typeof result.catch==='function')result.catch(reportPlayError)}catch(err){reportPlayError(err)}}else video.pause()}
  var back=button('BACK TO PLAYER',function(){activate(false)});
  var minus=button('−10 SEC',function(){if(Number.isFinite(video.duration))video.currentTime=Math.max(0,(video.currentTime||0)-10)});
  var play=button('▶ PLAY',togglePlayback);
  var plus=button('+10 SEC',function(){if(Number.isFinite(video.duration))video.currentTime=Math.min(video.duration,(video.currentTime||0)+10)});
  var volDown=button('VOL −',function(){video.muted=false;video.volume=Math.max(0,Math.round((video.volume-.1)*10)/10);sync()});
  var mute=button('MUTE',function(){video.muted=!video.muted;sync()});
  var volUp=button('VOL +',function(){video.muted=false;video.volume=Math.min(1,Math.round((video.volume+.1)*10)/10);sync()});
  var full=button('FULLSCREEN',toggleFullscreen);
  function toggleFullscreen(){
   var target=video.closest('.rm-smart-player')||video.parentElement||video;
   if(document.fullscreenElement){
    if(document.exitFullscreen){var exit=document.exitFullscreen();if(exit&&exit.catch)exit.catch(function(){status.textContent='CANNOT EXIT FULLSCREEN'})}
    return;
   }
   var request=target.requestFullscreen||video.requestFullscreen;
   if(!request){status.textContent='FULLSCREEN NOT SUPPORTED';return}
   try{var result=request.call(target===video?video:target);if(result&&result.catch)result.catch(function(){status.textContent='FULLSCREEN NOT AVAILABLE IN THIS BROWSER'})}catch(_){status.textContent='FULLSCREEN NOT AVAILABLE IN THIS BROWSER'}
  }
  row.append(minus,play,plus,volDown,mute,volUp,full,back);
  root.append(enable,row,status);video.insertAdjacentElement('afterend',root);
  function sync(){play.textContent=video.paused?'▶ PLAY':'Ⅱ PAUSE';mute.textContent=video.muted||video.volume===0?'UNMUTE':'MUTE';}
  ['play','pause','volumechange','ended','loadedmetadata'].forEach(function(ev){video.addEventListener(ev,sync)});
  video.addEventListener('error',function(){status.textContent='MEDIA ERROR · CHECK SOURCE'});
  video.addEventListener('playing',function(){status.textContent='PLAYING'});
  video.addEventListener('waiting',function(){status.textContent='BUFFERING'});
  video.addEventListener('stalled',function(){status.textContent='STREAM STALLED · WAIT OR RETRY'});
  document.addEventListener('fullscreenchange',function(){full.textContent=document.fullscreenElement?'EXIT FULLSCREEN':'FULLSCREEN';if(document.fullscreenElement&&document.fullscreenElement.contains(video))status.textContent='FULLSCREEN ACTIVE';});
  root.addEventListener('keydown',function(e){
   if(!root.classList.contains('active'))return;
   if(e.key==='MediaPlayPause'||e.key==='MediaPlay'||e.key==='MediaPause'){e.preventDefault();if(e.key==='MediaPlay')video.play();else if(e.key==='MediaPause')video.pause();else togglePlayback();sync()}
  });
  video.__rebelTvExit=function(){if(root.classList.contains('active'))activate(false)};
  var observer=new MutationObserver(function(){root.hidden=!visible(video)});observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','style']});
  root.hidden=!visible(video);sync();
 }
 function scan(){document.querySelectorAll('video').forEach(add)}
 scan();new MutationObserver(scan).observe(document.documentElement,{subtree:true,childList:true});
 document.addEventListener('keydown',function(e){
  var backKey=['Escape','Backspace','BrowserBack','GoBack'].includes(e.key)||e.keyCode===4;
  if(!backKey)return;
  var active=document.querySelector('.tv-player-controls.active');
  if(!active)return;
  var video=active.previousElementSibling;
  if(!video||video.tagName!=='VIDEO')return;
  if(document.fullscreenElement&&document.fullscreenElement.contains(video)){if(document.exitFullscreen){e.preventDefault();e.stopImmediatePropagation();document.exitFullscreen().catch(function(){});return}}
  e.preventDefault();e.stopImmediatePropagation();video.__rebelTvExit&&video.__rebelTvExit();
 },true);
})();