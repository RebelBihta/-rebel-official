/* REBEL Android/Google TV navigation v3 — section-first remote UX. */
(function(){
 'use strict';
 var root=document.documentElement,ua=navigator.userAgent||'';
 var tv=/Android TV|Google TV|BRAVIA|AFT[A-Z0-9]+|SmartTV|SMART-TV|HbbTV|MiTV|Tizen.*TV|Web0S/i.test(ua);
 if(tv)root.classList.add('rebel-tv');
 var mq=window.matchMedia&&window.matchMedia('(min-width:1100px)');
 if(mq&&mq.matches&&!tv)root.classList.add('rebel-desktop');
 if(!tv)return;

 var selector='a[href],button:not([disabled]),[role="button"],[tabindex]:not([tabindex="-1"])';
 var themeIds=['rebel-theme-launcher','rebel-theme-panel'];
 var seriesControlsOpen=false,seriesToggle=null;
 function visible(el){
  if(!el||!el.isConnected||el.disabled||el.getAttribute('aria-disabled')==='true')return false;
  if(el.closest('[hidden],[aria-hidden="true"],[inert]'))return false;
  var s=getComputedStyle(el),r=el.getBoundingClientRect();
  return s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)!==0&&r.width>0&&r.height>0;
 }
 function inTheme(el){return themeIds.some(function(id){var n=document.getElementById(id);return n&&(n===el||n.contains(el));});}
 function inSeriesFilter(el){return !!(el.closest('.rs-toolbar')&&el.matches('input,select,textarea'));}
 function targets(){
  return Array.prototype.slice.call(document.querySelectorAll(selector)).filter(function(el){
   if(!visible(el)||inTheme(el)||el.matches('[data-tv-skip-focus="true"]'))return false;
   if(inSeriesFilter(el)&&!seriesControlsOpen)return false;
   return true;
  });
 }
 function region(el){
  return el.closest('header nav,header,[role="dialog"],main section,main article,main [data-tv-section],footer')||el.closest('main')||document.body;
 }
 function point(el){var r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};}
 function focus(el){if(!el)return;el.focus({preventScroll:true});el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});}
 function directional(key){
  var all=targets(),cur=document.activeElement;
  if(!all.length)return;
  if(!all.includes(cur)){
   var nav=all.find(function(x){return x.closest('header nav');});
   focus(nav||all.find(function(x){return x.closest('main');})||all[0]);return;
  }
  var p=point(cur),r=cur.getBoundingClientRect(),pool=all.filter(function(x){return x!==cur&&region(x)===region(cur);});
  function rank(list){
   return list.map(function(el){
    var q=point(el),dx=q.x-p.x,dy=q.y-p.y;
    var primary=key==='ArrowRight'?dx:key==='ArrowLeft'?-dx:key==='ArrowDown'?dy:-dy;
    if(primary<4)return null;
    var cross=(key==='ArrowLeft'||key==='ArrowRight')?Math.abs(dy):Math.abs(dx);
    var z=el.getBoundingClientRect();
    var overlap=(key==='ArrowLeft'||key==='ArrowRight')
      ?Math.max(0,Math.min(r.bottom,z.bottom)-Math.max(r.top,z.top))
      :Math.max(0,Math.min(r.right,z.right)-Math.max(r.left,z.left));
    return{el:el,score:primary+cross*2.1-(overlap?Math.min(overlap,100)*.4:0)};
   }).filter(Boolean).sort(function(a,b){return a.score-b.score;});
  }
  var ranked=rank(pool);
  if(!ranked.length){
   /* Cross section only when the directional path leaves the current section. */
   ranked=rank(all.filter(function(x){return x!==cur&&!inTheme(x);}));
  }
  if(ranked.length)focus(ranked[0].el);
 }
 function setupSeriesFilters(){
  var bar=document.querySelector('.rs-toolbar'),controls=bar&&bar.querySelectorAll('input,select');
  if(!bar||!controls||!controls.length)return;
  if(bar.querySelector('[data-tv-filter-toggle]'))return;
  var btn=document.createElement('button');
  btn.type='button';btn.className='rs-btn';btn.setAttribute('data-tv-filter-toggle','');
  btn.setAttribute('aria-expanded','false');btn.textContent='SEARCH & FILTERS';
  btn.style.cssText='min-height:48px;white-space:nowrap;cursor:pointer';
  var wrap=bar.querySelector('.rs-wrap');if(wrap)wrap.prepend(btn);else bar.prepend(btn);
  controls.forEach(function(el){el.setAttribute('data-tv-advanced-control','');el.tabIndex=-1;});
  seriesToggle=btn;
  btn.addEventListener('click',function(){
   seriesControlsOpen=!seriesControlsOpen;
   btn.setAttribute('aria-expanded',String(seriesControlsOpen));
   btn.textContent=seriesControlsOpen?'CLOSE SEARCH & FILTERS':'SEARCH & FILTERS';
   controls.forEach(function(el){el.tabIndex=seriesControlsOpen?0:-1;});
   if(seriesControlsOpen)focus(controls[0]);else focus(btn);
  });
 }
 function closeTop(){
  var panel=document.getElementById('rebel-theme-panel');
  if(panel&&panel.getAttribute('aria-hidden')==='false'&&window.RebelTheme){window.RebelTheme.close();return true;}
  var dialog=document.querySelector('dialog[open]');if(dialog&&dialog.close){dialog.close();return true;}
  if(seriesControlsOpen&&seriesToggle){
   seriesControlsOpen=false;seriesToggle.setAttribute('aria-expanded','false');seriesToggle.textContent='SEARCH & FILTERS';
   document.querySelectorAll('[data-tv-advanced-control]').forEach(function(el){el.tabIndex=-1;});
   focus(seriesToggle);return true;
  }
  var expanded=document.querySelector('[aria-expanded="true"][aria-controls]');
  if(expanded){expanded.click();return true;}
  var menu=document.getElementById('links'),toggle=document.getElementById('menu');
  if(menu&&menu.classList.contains('open')){menu.classList.remove('open');if(toggle)toggle.setAttribute('aria-expanded','false');if(toggle)focus(toggle);return true;}
  return false;
 }
 document.addEventListener('keydown',function(e){
  var k=e.key,active=document.activeElement;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){
   if(active&&((active.tagName==='INPUT'&&['ArrowLeft','ArrowRight'].includes(k))||
      (active.tagName==='TEXTAREA')||(active.tagName==='SELECT'&&['ArrowUp','ArrowDown'].includes(k))))return;
   e.preventDefault();directional(k);return;
  }
  if(k==='Enter'||k==='NumpadEnter'){
   if(active&&active.matches('a[href],button,[role="button"]')){e.preventDefault();active.click();}
   return;
  }
  if(k==='Escape'||k==='Backspace'||k==='BrowserBack'||k==='GoBack'||e.keyCode===4){
   if(closeTop()){e.preventDefault();e.stopPropagation();}
  }
 },true);
 document.addEventListener('focusin',function(e){
  var el=e.target;if(!visible(el))return;
  el.classList.add('rebel-tv-focused');
  if(el.scrollIntoView)el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});
 },true);
 document.addEventListener('focusout',function(e){if(e.target&&e.target.classList)e.target.classList.remove('rebel-tv-focused')},true);
 function init(){setupSeriesFilters();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 new MutationObserver(function(){setupSeriesFilters();}).observe(document.documentElement,{childList:true,subtree:true});
 window.addEventListener('load',function(){
  if(document.activeElement&&document.activeElement!==document.body)return;
  var first=document.querySelector('header nav a[href],header a[href]');
  if(first&&visible(first))focus(first);
 },{once:true});
})();