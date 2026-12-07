(()=>{'use strict';
const frame=document.getElementById('rmb-frame');if(!frame)return;
const input=document.getElementById('rmb-address'),form=document.getElementById('rmb-search-form');
const back=document.getElementById('rmb-back'),forward=document.getElementById('rmb-forward'),reload=document.getElementById('rmb-reload'),home=document.getElementById('rmb-home'),external=document.getElementById('rmb-open-external');
const HOME='https://music.youtube.com/';let history=[HOME],position=0,previousOrientation='';
window.addEventListener('rebel:music-search',event=>{const q=String(event.detail?.query||'').trim();if(!q)return;input.value=q;navigate(HOME+'search?q='+encodeURIComponent(q));const section=document.getElementById('rebel-mini-browser');if(section)section.scrollIntoView({behavior:'smooth',block:'start'});});
function setButtons(){back.disabled=position<=0;forward.disabled=position>=history.length-1;external.href=history[position];}
function navigate(url,remember=true){let parsed;try{parsed=new URL(url)}catch(_){return}
if(parsed.protocol!=='https:'||!(parsed.hostname==='music.youtube.com'||parsed.hostname==='www.youtube.com'||parsed.hostname==='youtube.com')){input.setCustomValidity('Please use the official YouTube Music destination.');input.reportValidity();return}
input.setCustomValidity('');if(remember){history=history.slice(0,position+1);history.push(parsed.href);position=history.length-1}
frame.src=parsed.href;input.value=parsed.href===HOME?'':(parsed.searchParams.get('q')||parsed.pathname.slice(1));setButtons();}
form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q){navigate(HOME);return}navigate('https://music.youtube.com/search?q='+encodeURIComponent(q))});
back.addEventListener('click',()=>{if(position>0){position--;frame.src=history[position];setButtons()}});
forward.addEventListener('click',()=>{if(position<history.length-1){position++;frame.src=history[position];setButtons()}});
reload.addEventListener('click',()=>{frame.src=history[position]});
home.addEventListener('click',()=>navigate(HOME));
async function restoreMiniOrientation(){try{screen.orientation?.unlock?.();if(previousOrientation&&screen.orientation?.lock)await screen.orientation.lock(previousOrientation.startsWith('portrait')?'portrait':'landscape')}catch(e){}}
document.addEventListener('fullscreenchange',async()=>{if(document.fullscreenElement){previousOrientation=screen.orientation?.type||previousOrientation;try{await screen.orientation?.lock?.('landscape')}catch(e){}}else restoreMiniOrientation()});

frame.addEventListener('load',()=>{const note=document.querySelector('.rmb-note');if(note)note.textContent='The official YouTube Music page is shown in this in-site frame when embedding is permitted. If it stays blank or refuses to load, use OPEN ↗. Playback, sign-in, ads, subscriptions and availability remain controlled by YouTube.'});
setButtons();
})();