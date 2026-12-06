(()=>{'use strict';
const root=document.getElementById('rz-swipe-feed');if(!root)return;
const clips=[
 {title:'Vertical Video Demo',tag:'PORTRAIT · 9:16',url:'https://cdn.truefilesize.com/mp4/sample-portrait.mp4',source:'TrueFileSize sample video'},
 {title:'Ocean Motion',tag:'NATURE · STOCK VIDEO',url:'https://videos.pexels.com/video-files/3129977/3129977-hd_2560_1440_30fps.mp4',source:'Pexels'},
 {title:'City Life',tag:'CITY · STOCK VIDEO',url:'https://videos.pexels.com/video-files/5725780/5725780-hd_3840_2160_30fps.mp4',source:'Pexels'}
];
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function make(item,i){
 const card=document.createElement('article');card.className='rz-swipe-card';
 const v=document.createElement('video');v.src=item.url;v.playsInline=true;v.loop=true;v.muted=true;v.preload='auto';v.controls=true;v.setAttribute('aria-label',item.title);
 const overlay=document.createElement('div');overlay.className='rz-swipe-overlay';
 const tag=document.createElement('div');tag.className='rz-swipe-label';tag.textContent=item.tag;
 const title=document.createElement('h3');title.className='rz-swipe-title';title.textContent=item.title;
 const status=document.createElement('p');status.className='rz-swipe-status';status.textContent='Loading video…';
 overlay.append(tag,title,status);
 const fallback=document.createElement('div');fallback.className='rz-video-error';fallback.hidden=true;
 const msg=document.createElement('p');msg.textContent='This clip could not be played in your browser/network.';
 const link=document.createElement('a');link.href=item.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='OPEN VIDEO SOURCE ↗';
 fallback.append(msg,link);
 v.addEventListener('loadeddata',()=>{status.textContent='PLAYING · '+item.source;fallback.hidden=true});
 v.addEventListener('error',()=>{status.textContent='VIDEO UNAVAILABLE';fallback.hidden=false;});
 const actions=document.createElement('div');actions.className='rz-swipe-actions';
 const mute=document.createElement('button');mute.type='button';mute.textContent='🔇';mute.setAttribute('aria-label','Unmute video');mute.addEventListener('click',()=>{v.muted=!v.muted;mute.textContent=v.muted?'🔇':'🔊';});
 const play=document.createElement('button');play.type='button';play.textContent='Ⅱ';play.setAttribute('aria-label','Pause or play');play.addEventListener('click',()=>{if(v.paused){v.play().then(()=>play.textContent='Ⅱ').catch(()=>{status.textContent='Tap the video play control to start.'})}else{v.pause();play.textContent='▶'}});
 actions.append(mute,play);card.append(v,overlay,fallback,actions);return{card,v};
}
let entries=[];
function mount(){
 root.replaceChildren();entries=shuffle(clips).map(make);entries.forEach(x=>root.append(x.card));
 if('IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{const x=entries.find(y=>y.card===e.target);if(!x)return;if(e.isIntersecting&&e.intersectionRatio>.65){entries.forEach(y=>{if(y!==x)y.v.pause()});x.v.play().catch(()=>{})}else x.v.pause()}),{root,threshold:[.2,.65,1]});
  entries.forEach(x=>io.observe(x.card));
 }else{entries[0]?.v.play().catch(()=>{});}
}
mount();
})();