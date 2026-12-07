/* REBEL Android/Google TV navigation v2 — scoped, deterministic D-pad focus. */
(function(){
 'use strict';
 var root=document.documentElement,ua=navigator.userAgent||'';
 var tv=/Android TV|Google TV|BRAVIA|AFT[A-Z0-9]+|SmartTV|SMART-TV|HbbTV|MiTV/i.test(ua);
 if(tv)root.classList.add('rebel-tv');
 var mq=window.matchMedia&&window.matchMedia('(min-width:1100px)');
 if(mq&&mq.matches&&!tv)root.classList.add('rebel-desktop');
 if(!tv)return;

 var selector='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[role="button"],[tabindex]:not([tabindex="-1"])';
 var floatingIds=['rebel-theme-launcher','rebel-theme-panel'];
 function isVisible(el){
  if(!el||!el.isConnected||el.disabled||el.getAttribute('aria-disabled')==='true')return false;
  if(el.closest('[hidden],[aria-hidden="true"],[inert],[hidden="hidden"]'))return false;
  var s=getComputedStyle(el),r=el.getBoundingClientRect();
  return s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)!==0&&r.width>0&&r.height>0;
 }
 function isFloating(el){return floatingIds.some(function(id){var n=document.getElementById(id);return n&&(n===el||n.contains(el));});}
 function candidates(){
  return Array.prototype.slice.call(document.querySelectorAll(selector)).filter(function(el){
   if(!isVisible(el))return false;
   if(isFloating(el)&&!el.closest('#rebel-theme-panel[aria-hidden="false"]'))return false;
   if(el.matches('[data-tv-skip-focus="true"]'))return false;
   return true;
  });
 }
 function area(el){return el.closest('header,nav,main section,main article,main [data-tv-section],footer,[role="dialog"]')||el.closest('main')||document.body;}
 function center(el){var r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};}
 function move(key){
  var all=candidates();if(!all.length)return;
  var active=document.activeElement;
  if(!all.includes(active)){
   var first=all.find(function(el){return el.closest('header nav,header');})||all.find(function(el){return el.closest('main');})||all[0];
   first.focus({preventScroll:true});first.scrollIntoView({block:'nearest',inline:'nearest'});return;
  }
  var a=center(active),same=all.filter(function(el){return el!==active&&area(el)===area(active);});
  function rank(pool){
   return pool.map(function(el){var p=center(el),dx=p.x-a.x,dy=p.y-a.y;
    var primary=key==='ArrowRight'?dx:key==='ArrowLeft'?-dx:key==='ArrowDown'?dy:-dy;
    var cross=(key==='ArrowRight'||key==='ArrowLeft')?Math.abs(dy):Math.abs(dx);
    if(primary<3)return null;
    var overlap=(key==='ArrowRight'||key==='ArrowLeft')
      ?Math.max(0,Math.min(active.getBoundingClientRect().bottom,el.getBoundingClientRect().bottom)-Math.max(active.getBoundingClientRect().top,el.getBoundingClientRect().top))
      :Math.max(0,Math.min(active.getBoundingClientRect().right,el.getBoundingClientRect().right)-Math.max(active.getBoundingClientRect().left,el.getBoundingClientRect().left));
    return{el:el,score:primary+cross*2.4+(overlap>0?-Math.min(overlap,80)*.35:0)};
   }).filter(Boolean).sort(function(x,y){return x.score-y.score;});
  }
  var ranked=rank(same);
  if(!ranked.length)ranked=rank(all.filter(function(el){return el!==active&&!isFloating(el);}));
  if(ranked.length){var next=ranked[0].el;next.focus({preventScroll:true});next.scrollIntoView({block:'nearest',inline:'nearest'});}
 }
 function closeTopLayer(){
  var panel=document.getElementById('rebel-theme-panel');
  if(panel&&panel.getAttribute('aria-hidden')==='false'&&window.RebelTheme){window.RebelTheme.close();return true;}
  var dialog=document.querySelector('dialog[open]');if(dialog&&dialog.close){dialog.close();return true;}
  var expanded=document.querySelector('[aria-expanded="true"][aria-controls]');
  if(expanded){expanded.click();return true;}
  var menu=document.getElementById('links'),toggle=document.getElementById('menu');
  if(menu&&menu.classList.contains('open')){menu.classList.remove('open');if(toggle)toggle.setAttribute('aria-expanded','false');if(toggle)toggle.focus();return true;}
  return false;
 }
 document.addEventListener('keydown',function(e){
  var key=e.key;
  if(key==='ArrowUp'||key==='ArrowDown'||key==='ArrowLeft'||key==='ArrowRight'){
   var active=document.activeElement;
   if(active&&((active.tagName==='INPUT'&&['ArrowLeft','ArrowRight'].includes(key))||
      (active.tagName==='TEXTAREA'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key))||
      (active.tagName==='SELECT'&&['ArrowUp','ArrowDown'].includes(key))))return;
   e.preventDefault();move(key);return;
  }
  if(key==='Enter'||key==='NumpadEnter'){
   var el=document.activeElement;
   if(el&&el.matches('a[href],button,[role="button"]')){e.preventDefault();el.click();}
   return;
  }
  if(key==='Escape'||key==='Backspace'||key==='BrowserBack'||key==='GoBack'||e.keyCode===4){
   if(closeTopLayer()){e.preventDefault();e.stopPropagation();}
  }
 },true);
 document.addEventListener('focusin',function(e){
  var el=e.target;if(!isVisible(el))return;
  el.classList.add('rebel-tv-focused');
  if(el.scrollIntoView)el.scrollIntoView({block:'nearest',inline:'nearest'});
 },true);
 document.addEventListener('focusout',function(e){if(e.target&&e.target.classList)e.target.classList.remove('rebel-tv-focused')},true);
 /* Do not auto-focus floating controls, filters, search fields or theme launcher on page load. */
 window.addEventListener('load',function(){
  if(document.activeElement&&document.activeElement!==document.body)return;
  var first=document.querySelector('header nav a[href],header a[href]');
  if(first&&isVisible(first))first.focus({preventScroll:true});
 },{once:true});
})();