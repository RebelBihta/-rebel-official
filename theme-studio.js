/* REBEL THEME STUDIO — local, persistent visitor preferences */
(function(){
'use strict';
var KEY='rebelThemeChoiceV1',ACCENT='rebelGlassAccentV1';
var themes=[
{id:'rebel-red',name:'REBEL RED',desc:'Black + cinematic red',a:'#e11d2a',b:'#ff5968'},
{id:'royal-gold',name:'ROYAL GOLD',desc:'Luxury black + gold',a:'#a87924',b:'#f2d48b'},
{id:'cyber-neon',name:'CYBER NEON',desc:'Purple + electric blue',a:'#8b5cf6',b:'#36d8ff'},
{id:'midnight',name:'MIDNIGHT',desc:'Charcoal + silver',a:'#687586',b:'#e5edf7'},
{id:'pure-light',name:'PURE LIGHT',desc:'Clean white + grey',a:'#d51f35',b:'#f4f5f7'},
{id:'emerald',name:'EMERALD',desc:'Black + emerald green',a:'#087c50',b:'#55e6a4'},
{id:'liquid-glass',name:'LIQUID GLASS',desc:'Frosted glass + reflections',a:'#e34b66',b:'#a9d8ff'}
];
function safeGet(k,f){try{return localStorage.getItem(k)||f}catch(e){return f}}
function layoutFor(theme){return ({'royal-gold':'luxury','cyber-neon':'gaming','pure-light':'minimal','rebel-red':'cinematic','midnight':'midnight','emerald':'emerald','liquid-glass':'glass'})[theme]||'cinematic'}
function loadDesignSystem(){if(document.getElementById('rebel-theme-layouts-css'))return;var link=document.createElement('link');link.id='rebel-theme-layouts-css';link.rel='stylesheet';link.href='theme-layouts.css?v=3';link.onload=function(){document.documentElement.setAttribute('data-rebel-layout-ready','true')};link.onerror=function(){document.documentElement.setAttribute('data-rebel-layout-error','true')};document.head.appendChild(link)}
function apply(theme,accent){if(!themes.some(function(t){return t.id===theme}))theme='rebel-red';document.documentElement.setAttribute('data-rebel-theme',theme);document.documentElement.setAttribute('data-rebel-layout',layoutFor(theme));document.documentElement.setAttribute('data-glass-accent',accent||'red');var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='pure-light'?'#f4f5f7':theme==='liquid-glass'?'#080b12':theme==='royal-gold'?'#0c0b09':theme==='emerald'?'#07120f':'#09090d';}
var current=safeGet(KEY,'rebel-red'),accent=safeGet(ACCENT,'red');loadDesignSystem();apply(current,accent);
function open(){var panel=document.getElementById('rebel-theme-panel');if(panel){panel.setAttribute('aria-hidden','false');var b=panel.querySelector('[data-theme="'+current+'"]');if(b)b.focus();}}
function close(){var panel=document.getElementById('rebel-theme-panel');if(panel){panel.setAttribute('aria-hidden','true');var launcher=document.getElementById('rebel-theme-launcher');if(launcher)launcher.focus();}}
function choose(id){current=id;try{localStorage.setItem(KEY,id)}catch(e){}apply(current,accent);document.querySelectorAll('.rebel-theme-option').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-theme')===id))});}
function build(){if(document.getElementById('rebel-theme-launcher'))return;
var launcher=document.createElement('button');launcher.id='rebel-theme-launcher';launcher.type='button';launcher.textContent='◐ THEMES';launcher.setAttribute('aria-label','Open theme settings');launcher.addEventListener('click',open);document.body.appendChild(launcher);
var panel=document.createElement('div');panel.id='rebel-theme-panel';panel.setAttribute('aria-hidden','true');panel.innerHTML='<section class="rebel-theme-sheet" role="dialog" aria-modal="true" aria-labelledby="rebel-theme-title"><div class="rebel-theme-top"><h2 id="rebel-theme-title">REBEL THEME STUDIO</h2><button class="rebel-theme-close" type="button" aria-label="Close themes">✕</button></div><p class="rebel-theme-sub">Choose your look. Your selection is saved on this device.</p><div class="rebel-theme-grid"></div><div class="rebel-glass-accents"><button type="button" data-accent="red">RED GLASS</button><button type="button" data-accent="blue">BLUE GLASS</button><button type="button" data-accent="crystal">CRYSTAL GLASS</button></div></section>';
var grid=panel.querySelector('.rebel-theme-grid');themes.forEach(function(t){var b=document.createElement('button');b.type='button';b.className='rebel-theme-option';b.setAttribute('data-theme',t.id);b.setAttribute('aria-pressed',String(current===t.id));var sw=document.createElement('span');sw.className='rebel-theme-swatch';sw.style.setProperty('--sw1',t.a);sw.style.setProperty('--sw2',t.b);var txt=document.createElement('span');var strong=document.createElement('strong');strong.textContent=t.name;var small=document.createElement('small');small.textContent=t.desc;txt.append(strong,small);b.append(sw,txt);b.addEventListener('click',function(){choose(t.id)});grid.appendChild(b)});
panel.querySelector('.rebel-theme-close').addEventListener('click',close);panel.addEventListener('click',function(e){if(e.target===panel)close()});panel.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var items=panel.querySelectorAll('button:not([disabled])'),first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});panel.querySelectorAll('[data-accent]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-accent')===accent));b.addEventListener('click',function(){accent=b.getAttribute('data-accent');try{localStorage.setItem(ACCENT,accent)}catch(e){}apply(current,accent);panel.querySelectorAll('[data-accent]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))})})});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});document.body.appendChild(panel);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
window.addEventListener('storage',function(e){if(e.key===KEY){current=e.newValue||'rebel-red';apply(current,accent)}if(e.key===ACCENT){accent=e.newValue||'red';apply(current,accent)}});
window.RebelTheme={apply:apply,choose:choose,open:open,close:close,themes:themes,layoutFor:layoutFor};
})();