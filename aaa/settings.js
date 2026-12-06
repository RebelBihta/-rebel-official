(()=>{if(window.__rebelSettingsLoaded)return;window.__rebelSettingsLoaded=true;
const style=document.createElement('style');style.textContent=`
#rebelTools{position:fixed;z-index:10000;top:12px;right:12px;color:#fff;font:12px system-ui;pointer-events:none}
#rebelTools button{pointer-events:auto;cursor:pointer;border:1px solid #ffffff45;border-radius:6px;background:#0a101bdc;color:#fff;padding:9px 11px;font:800 10px system-ui;letter-spacing:.12em;backdrop-filter:blur(10px)}
#rebelToolsPanel{display:none;pointer-events:auto;position:absolute;right:0;top:42px;width:min(270px,calc(100vw - 24px));padding:14px;border:1px solid #ffffff30;border-radius:9px;background:#080d16f5;box-shadow:0 14px 44px #000a}
#rebelToolsPanel.open{display:block}#rebelToolsPanel h3{margin:0 0 4px;font-size:15px;letter-spacing:.12em}
#rebelToolsPanel p{margin:0 0 12px;color:#aeb8c6;font-size:10px;line-height:1.45}
#rebelToolsPanel .rlabel{display:block;margin:12px 0 6px;color:#b9c5d5;font-size:9px;font-weight:800;letter-spacing:.14em}
#rebelToolsPanel .rrow{display:flex;gap:6px}#rebelToolsPanel .rrow button{flex:1;padding:10px 5px}
#rebelToolsPanel button.selected{background:#a52d3b;border-color:#ff7b87}
#rebelToolsPanel .rclose{margin-top:12px;width:100%;background:#e2b36c;color:#17120c;border:0}
#rebelFps{display:none;position:fixed;z-index:9998;left:12px;top:12px;padding:5px 7px;border:1px solid #ffffff30;border-radius:4px;background:#05090dcc;color:#9ef0b2;font:700 10px ui-monospace,monospace;pointer-events:none}
@media(max-width:600px){#rebelTools{top:10px;right:10px}#rebelTools button{padding:8px 9px}}
`;document.head.appendChild(style);
const wrap=document.createElement('div');wrap.id='rebelTools';wrap.innerHTML='<button id="rebelSettingsBtn" aria-expanded="false">⚙ SETTINGS</button><section id="rebelToolsPanel"><h3>GAME SETTINGS</h3><p>Changes are saved on this device. Higher graphics may reduce mobile performance.</p><span class="rlabel">GRAPHICS QUALITY</span><div class="rrow"><button data-quality="performance">LOW</button><button data-quality="balanced">HIGH</button><button data-quality="ultra">ULTRA</button></div><span class="rlabel">PERFORMANCE MONITOR</span><div class="rrow"><button id="rebelFpsToggle">FPS: OFF</button><button id="rebelUiSound">UI SOUND: ON</button></div><button class="rclose" id="rebelSettingsClose">CLOSE</button></section>';document.body.appendChild(wrap);
const fps=document.createElement('div');fps.id='rebelFps';fps.textContent='FPS --';document.body.appendChild(fps);
const panel=wrap.querySelector('#rebelToolsPanel'),open=wrap.querySelector('#rebelSettingsBtn');
open.addEventListener('click',()=>{const yes=!panel.classList.contains('open');panel.classList.toggle('open',yes);open.setAttribute('aria-expanded',String(yes))});
wrap.querySelector('#rebelSettingsClose').addEventListener('click',()=>{panel.classList.remove('open');open.setAttribute('aria-expanded','false')});
let quality=localStorage.getItem('rebel-gfx')||'balanced';if(!['performance','balanced','ultra'].includes(quality))quality='balanced';
function apply(q){quality=q;localStorage.setItem('rebel-gfx',q);wrap.querySelectorAll('[data-quality]').forEach(b=>b.classList.toggle('selected',b.dataset.quality===q));window.dispatchEvent(new CustomEvent('rebel:qualitychange',{detail:{quality:q}}));if(typeof window.__rebelApplyQuality==='function')window.__rebelApplyQuality(q)}
wrap.querySelectorAll('[data-quality]').forEach(b=>b.addEventListener('click',()=>apply(b.dataset.quality)));
const fpsBtn=wrap.querySelector('#rebelFpsToggle');let showFps=localStorage.getItem('rebel-fps')==='1';function fpsMode(){fps.style.display=showFps?'block':'none';fpsBtn.textContent='FPS: '+(showFps?'ON':'OFF')}fpsBtn.addEventListener('click',()=>{showFps=!showFps;localStorage.setItem('rebel-fps',showFps?'1':'0');fpsMode()});fpsMode();
let uiSound=localStorage.getItem('rebel-ui-sound')!=='0';const soundBtn=wrap.querySelector('#rebelUiSound');function soundMode(){soundBtn.textContent='UI SOUND: '+(uiSound?'ON':'OFF')}soundMode();soundBtn.addEventListener('click',()=>{uiSound=!uiSound;localStorage.setItem('rebel-ui-sound',uiSound?'1':'0');soundMode();window.dispatchEvent(new CustomEvent('rebel:uisoundchange',{detail:{enabled:uiSound}}))});
let frames=0,last=performance.now();function tick(now){frames++;if(now-last>=1000){fps.textContent='FPS '+Math.round(frames*1000/(now-last));frames=0;last=now}requestAnimationFrame(tick)}requestAnimationFrame(tick);
apply(quality);
})();