/* REBEL CINEMA — combined search, genre, year and language filters. */
(()=>{'use strict';
const grid=document.getElementById('rmGrid');
if(!grid)return;
const cards=[...grid.querySelectorAll('.rm-card')];
const query=document.getElementById('rmQuery');
const empty=document.getElementById('rmEmpty');
const genre=document.getElementById('rmGenreFilter');
const year=document.getElementById('rmYearFilter');
const language=document.getElementById('rmLanguageFilter');
const count=document.getElementById('rmFilterCount');
const reset=document.getElementById('rmFilterReset');
const sort=document.getElementById('rmSortFilter');
const originalOrder=new Map(cards.map((card,index)=>[card,index]));
const norm=s=>(s||'').trim().toLowerCase();
const splitGenre=s=>(s||'').split(/[·,/|]/).map(x=>x.trim()).filter(Boolean);
function fill(select,values,placeholder){if(!select)return;const unique=[...new Set(values.filter(Boolean))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));unique.forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=value;select.append(option)});if(!unique.length){select.disabled=true;select.options[0].textContent=placeholder}}
fill(genre,cards.flatMap(c=>splitGenre(c.dataset.genre)),'Genre tags unavailable');
fill(year,cards.map(c=>c.dataset.year),'Year unavailable');
fill(language,cards.map(c=>c.dataset.language),'Language tags not supplied');
function filter(){
 const q=norm(query?.value),g=norm(genre?.value),y=norm(year?.value),l=norm(language?.value);let shown=0;
 cards.forEach(card=>{
  const title=norm(card.dataset.title||card.querySelector('h3')?.textContent),genres=splitGenre(card.dataset.genre).map(norm),desc=norm(card.dataset.description),cardYear=norm(card.dataset.year),cardLanguage=norm(card.dataset.language);
  const matchesText=!q||title.includes(q)||genres.some(x=>x.includes(q))||desc.includes(q)||cardYear.includes(q);
  const matchesGenre=!g||genres.some(x=>x===g);
  const matchesYear=!y||cardYear===y;
  const matchesLanguage=!l||cardLanguage===l;
  const visible=matchesText&&matchesGenre&&matchesYear&&matchesLanguage;
  card.hidden=!visible;card.style.display=visible?'':'none';if(visible)shown++;
 });
 if(empty){empty.hidden=shown>0;empty.style.display=shown?'none':'block';empty.textContent=shown?'':'No titles match these filters. Clear filters or search the full Bingr catalogue.'}
 if(count)count.textContent=shown+' of '+cards.length+' featured titles';
}
sort?.addEventListener('change',()=>{const mode=sort.value;const ordered=[...cards].sort((a,b)=>mode==='title'?norm(a.dataset.title).localeCompare(norm(b.dataset.title)):mode==='year-desc'?Number(b.dataset.year)-Number(a.dataset.year):mode==='year-asc'?Number(a.dataset.year)-Number(b.dataset.year):originalOrder.get(a)-originalOrder.get(b));ordered.forEach(card=>grid.append(card));filter()});
[query,genre,year,language].filter(Boolean).forEach(el=>el.addEventListener(el===query?'input':'change',filter));
reset?.addEventListener('click',()=>{if(query)query.value='';[genre,year,language].forEach(el=>{if(el)el.value='' });filter()});
document.getElementById('rmSearch')?.addEventListener('submit',e=>{e.preventDefault();filter();if(cards.every(c=>c.hidden))window.open('https://bingr.st/explore','_blank','noopener,noreferrer')});
filter();
})();