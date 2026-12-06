/* Android/Google TV remote navigation and device-class hints. */
(function(){
 'use strict';
 var root=document.documentElement,ua=navigator.userAgent||'';
 var tv=/Android TV|Google TV|BRAVIA|AFT[A-Z0-9]+|SmartTV|SMART-TV|HbbTV/i.test(ua);
 if(tv)root.classList.add('rebel-tv');
 var mq=window.matchMedia?window.matchMedia('(min-width: 1100px)'):null;
 if(mq&&mq.matches&&!tv)root.classList.add('rebel-desktop');
 if(!tv)return;
 var selector='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[role="button"],[tabindex]:not([tabindex="-1"])';
 function visible(el){var r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&!el.closest('[hidden],[aria-hidden="true"]');}
 function items(){return Array.prototype.slice.call(document.querySelectorAll(selector)).filter(visible);}
 function move(key){
  var list=items();if(!list.length)return;
  var active=document.activeElement;if(!list.includes(active)){list[0].focus();return;}
  var a=active.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;
  var candidates=list.filter(function(el){return el!==active;}).map(function(el){
   var r=el.getBoundingClientRect(),dx=r.left+r.width/2-ax,dy=r.top+r.height/2-ay;
   var primary=key==='ArrowRight'?dx:key==='ArrowLeft'?-dx:key==='ArrowDown'?dy:-dy;
   var cross=key==='ArrowRight'||key==='ArrowLeft'?Math.abs(dy):Math.abs(dx);
   return {el:el,cost:primary>2?primary+cross*2:Infinity};
  }).filter(function(x){return isFinite(x.cost);}).sort(function(x,y){return x.cost-y.cost;});
  if(candidates.length){candidates[0].el.focus({preventScroll:true});candidates[0].el.scrollIntoView({block:'nearest',inline:'nearest'});}
 }
 document.addEventListener('keydown',function(e){
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].indexOf(e.key)>=0){
   var active=document.activeElement;
   if(active&&(active.tagName==='INPUT'||active.tagName==='TEXTAREA')&&['ArrowLeft','ArrowRight'].includes(e.key))return;
   if(active&&active.tagName==='SELECT'&&['ArrowUp','ArrowDown'].includes(e.key))return;
   e.preventDefault();move(e.key);return;
  }
  if(e.key==='Enter'){var el=document.activeElement;if(el&&el.matches('a[href],button,[role="button"]')){e.preventDefault();el.click();}}
  if(e.key==='Escape'||e.key==='Backspace'){
   var dialog=document.querySelector('dialog[open]');
   if(dialog&&typeof dialog.close==='function'){dialog.close();e.preventDefault();return;}
   var menu=document.getElementById('links'),toggle=document.getElementById('menu');
   if(menu&&menu.classList.contains('open')){menu.classList.remove('open');if(toggle)toggle.setAttribute('aria-expanded','false');e.preventDefault();}
  }
 },true);
 document.addEventListener('click',function(e){var target=e.target.closest&&e.target.closest('a[href],button,[role="button"]');if(target&&target.focus)target.focus({preventScroll:true});},true);
 window.addEventListener('load',function(){var first=document.querySelector('.cinema-header a[href],header a[href],main a[href],main button');if(first&&!document.activeElement.closest('input,textarea,select'))first.focus({preventScroll:true});},{once:true});
})();