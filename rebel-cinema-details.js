/* REBEL CINEMA premium title details + local My List. */
(()=>{'use strict';
const modal=document.getElementById('rmModal'),grid=document.getElementById('rmGrid');
if(!modal||!grid)return;
const panel=document.createElement('section');panel.className='rm-detail-panel';panel.id='rmTitleDetails';panel.setAttribute('aria-label','Movie details');
const cardBody=modal.querySelector('.rm-modal-card'),player=modal.querySelector('.rm-smart-player');
if(!cardBody||!player)return;
cardBody.insertBefore(panel,player);
const all=[...grid.querySelectorAll('.rm-card')];
const key=t=>'rebel-my-list-v1';
function readList(){try{return JSON.parse(localStorage.getItem(key())||'[]')}catch(_){return[]}}
function saveList(items){try{localStorage.setItem(key(),JSON.stringify(items));return true}catch(_){return false}}
function show(card){
 const title=card.dataset.title||card.querySelector('h3')?.textContent||'REBEL title';
 const year=card.dataset.year||'';
 const genre=card.dataset.genre||'';
 const description=card.dataset.description||'Explore this title in REBEL CINEMA. Availability and playback depend on the authorised provider.';
 const poster=card.querySelector('.rm-poster img')?.getAttribute('src')||'';
 const url=card.querySelector('.rm-card-link')?.href||'#';
 const id=(url.match(/\/movie\/(\d+)/)||[])[1]||title;
 const recentKey='rebel-movie-recent-v1';try{const recent=JSON.parse(localStorage.getItem(recentKey)||'[]');localStorage.setItem(recentKey,JSON.stringify([{id,title,year,genre,url,poster,addedAt:Date.now()},...recent.filter(x=>String(x.id)!==String(id))].slice(0,30)))}catch(_){}
 const list=readList(),saved=list.some(x=>x.id===id);
 panel.innerHTML='';
 if(poster){const bg=document.createElement('img');bg.className='rm-detail-backdrop';bg.src=poster;bg.alt='';bg.loading='lazy';panel.append(bg)}
 const content=document.createElement('div');content.className='rm-detail-content';
 if(poster){const img=document.createElement('img');img.className='rm-detail-poster';img.src=poster;img.alt=title+' poster';img.loading='lazy';content.append(img)}
 const info=document.createElement('div'),kicker=document.createElement('p'),h=document.createElement('h2'),meta=document.createElement('div'),desc=document.createElement('p'),actions=document.createElement('div');
 kicker.className='rm-detail-kicker';kicker.textContent='REBEL CINEMA · TITLE PROFILE';
 h.className='rm-detail-title';h.id='rmModalTitle';h.textContent=title;
 meta.className='rm-detail-meta';
 [year,genre,'REBEL CATALOGUE'].filter(Boolean).forEach(value=>{const tag=document.createElement('span');tag.textContent=value;meta.append(tag)});
 desc.className='rm-detail-description';desc.textContent=description;
 actions.className='rm-detail-actions';
 const myList=document.createElement('button');myList.type='button';myList.className=saved?'saved':'';myList.textContent=saved?'✓ IN MY LIST':'+ MY LIST';
 myList.addEventListener('click',()=>{const current=readList(),exists=current.some(x=>x.id===id);const next=exists?current.filter(x=>x.id!==id):[...current,{id,title,year,genre,url,poster,addedAt:Date.now()}];if(!saveList(next)){myList.textContent='STORAGE UNAVAILABLE';return}myList.classList.toggle('saved',!exists);myList.textContent=exists?'+ MY LIST':'✓ IN MY LIST'});
 const play=document.createElement('button');play.type='button';play.className='primary';play.textContent='▶ PLAY IN REBEL PLAYER';play.addEventListener('click',()=>{if(typeof window.rebelOpenCinemaCard==='function'){window.rebelOpenCinemaCard(card)}else{const status=document.getElementById('rmSourceStatus');if(status)status.textContent='REBEL Player is still loading. Please try again.'}});
 const open=document.createElement('button');open.type='button';open.textContent='OPEN PROVIDER ↗';open.addEventListener('click',()=>{if(url&&url!=='#')window.open(url,'_blank','noopener,noreferrer')});
 actions.append(myList,play,open);info.append(kicker,h,meta,desc,actions);content.append(info);panel.append(content);
 const similar=all.filter(other=>other!==card&&genre&&other.dataset.genre&&other.dataset.genre.toLowerCase().split(/[·,/]/).some(part=>genre.toLowerCase().includes(part.trim())&&part.trim().length>2)).slice(0,5);
 if(similar.length){const related=document.createElement('div'),label=document.createElement('strong'),rail=document.createElement('div');related.className='rm-detail-related';label.textContent='MORE LIKE THIS';rail.className='rm-detail-related-list';similar.forEach(other=>{const b=document.createElement('button');b.type='button';b.textContent=other.dataset.title||'Explore title';b.addEventListener('click',()=>{other.click()});rail.append(b)});related.append(label,rail);panel.append(related)}
}
document.addEventListener('click',event=>{const card=event.target.closest('#rmGrid .rm-card');if(card)show(card)},true);
const close=document.getElementById('rmClose');close?.addEventListener('click',()=>{panel.innerHTML=''});
modal.addEventListener('click',event=>{if(event.target===modal)panel.innerHTML=''});
const resumeId=new URLSearchParams(location.search).get('resume');if(resumeId){const resumeCard=all.find(card=>{const url=card.querySelector('.rm-card-link')?.href||'';const id=url.split('/movie/')[1]?.split(/[/?#]/)[0]||card.dataset.title||'';return String(id)===String(resumeId)});if(resumeCard)resumeCard.click()}

document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal.classList.contains('open'))panel.innerHTML=''});
})();