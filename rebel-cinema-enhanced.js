/* REBEL CINEMA expansion layer: Hindi-first discovery, genre sorting and a local Hindi watchlist.
   Works on top of the existing official-upload catalogue; never creates or proxies playback URLs. */
(()=>{'use strict';
const section=document.getElementById('rmHindiFree');
if(!section)return;
const grid=section.querySelector('#rmHindiGrid');
const search=section.querySelector('#rmHindiSearch');
const count=section.querySelector('#rmHindiCount');
if(!grid||!search)return;
const STORE='rebel-hindi-my-list-v1';
let savedOnly=false,genreValue='',sortValue='featured',refreshQueued=false;
const readSaved=()=>{try{const v=JSON.parse(localStorage.getItem(STORE)||'[]');return Array.isArray(v)?v.map(String):[]}catch(_){return[]}};
const writeSaved=v=>{try{localStorage.setItem(STORE,JSON.stringify([...new Set(v)].slice(0,500)));return true}catch(_){return false}};
const norm=v=>(v||'').toString().trim().toLowerCase();
const meta=card=>[...card.querySelectorAll('.rm-hindi-info small')].map(n=>n.textContent||'');
const details=card=>{const info=meta(card),name=card.querySelector('.rm-hindi-info strong')?.textContent||'',year=(info[0]||'').match(/\b(19|20)\d{2}\b/)?.[0]||'',language=(info[1]||'').includes('Hindi Dubbed')?'Hindi Dubbed':'Hindi',studio=(info[1]||'').replace(/\bHindi(?: Dubbed)?\b/,'').replace(/^\s*[·|,-]\s*/,'').trim();const genres=(info[0]||'').replace(year,'').split(/[·,|]/).map(x=>x.trim()).filter(Boolean);return{name,year,language,studio,genres}};
const toolbar=document.createElement('div');toolbar.className='rm-hindi-enhanced-tools';toolbar.setAttribute('aria-label','Hindi cinema filters');
const genre=document.createElement('select');genre.setAttribute('aria-label','Filter Hindi movies by genre');genre.innerHTML='<option value="">ALL GENRES</option>';
const sort=document.createElement('select');sort.setAttribute('aria-label','Sort Hindi movies');[['featured','FEATURED'],['title','TITLE A–Z'],['newest','NEWEST FIRST'],['oldest','OLDEST FIRST']].forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;sort.append(o)});
const list=document.createElement('button');list.type='button';list.className='rm-hindi-list-toggle';list.setAttribute('aria-pressed','false');list.textContent='♡ MY LIST';
const hint=document.createElement('span');hint.className='rm-hindi-tools-hint';hint.textContent='Save titles on this device';
toolbar.append(genre,sort,list,hint);
const tools=section.querySelector('.rm-hindi-tools');if(tools)tools.after(toolbar);else section.insertBefore(toolbar,grid);
function cards(){return [...grid.querySelectorAll('.rm-hindi-card')]}
function rebuildGenres(){const all=[...new Set(cards().flatMap(c=>details(c).genres))].sort((a,b)=>a.localeCompare(b));const selected=genre.value;genre.replaceChildren(new Option('ALL GENRES',''));all.forEach(g=>genre.add(new Option(g.toUpperCase(),g)));genre.value=all.includes(selected)?selected:''}
function hydrate(){const saved=new Set(readSaved());cards().forEach(card=>{const d=details(card),id=norm(d.name);card.dataset.rebelMovieId=id;let button=card.querySelector('.rm-hindi-save');if(!button){button=document.createElement('button');button.type='button';button.className='rm-hindi-save';button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();const current=new Set(readSaved()),key=card.dataset.rebelMovieId;if(current.has(key))current.delete(key);else current.add(key);if(!writeSaved([...current])){button.textContent='STORAGE FULL';return}paintSaveButtons()});const info=card.querySelector('.rm-hindi-info');if(info)info.append(button)}button.dataset.saved=String(saved.has(id))});}
function paintSaveButtons(){const saved=new Set(readSaved());cards().forEach(card=>{const button=card.querySelector('.rm-hindi-save');if(!button)return;const yes=saved.has(card.dataset.rebelMovieId);button.textContent=yes?'✓ IN MY LIST':'+ MY LIST';button.setAttribute('aria-pressed',String(yes));button.classList.toggle('is-saved',yes)})}
function apply(){const q=norm(search.value),saved=new Set(readSaved());let visible=0;cards().forEach(card=>{const d=details(card),hay=norm([d.name,d.year,d.language,d.studio,...d.genres].join(' '));const show=(!q||hay.includes(q))&&(!genreValue||d.genres.some(g=>norm(g)===norm(genreValue)))&&(!savedOnly||saved.has(card.dataset.rebelMovieId));card.hidden=!show;card.style.display=show?'':'none';if(show)visible++});if(count)count.textContent=visible+' / '+cards().length+' TITLES'+(savedOnly?' · MY LIST':'');}
function sortCards(){const ordered=cards().map((card,index)=>({card,index,d:details(card)}));ordered.sort((a,b)=>sortValue==='title'?a.d.name.localeCompare(b.d.name):sortValue==='newest'?(Number(b.d.year)||0)-(Number(a.d.year)||0):sortValue==='oldest'?(Number(a.d.year)||0)-(Number(b.d.year)||0):a.index-b.index);ordered.forEach(x=>grid.append(x.card));}
genre.addEventListener('change',()=>{genreValue=genre.value;apply()});sort.addEventListener('change',()=>{sortValue=sort.value;sortCards();apply()});list.addEventListener('click',()=>{savedOnly=!savedOnly;list.setAttribute('aria-pressed',String(savedOnly));list.textContent=savedOnly?'♥ SHOW ALL':'♡ MY LIST';apply()});search.addEventListener('input',apply);
function refresh(){if(refreshQueued)return;refreshQueued=true;queueMicrotask(()=>{refreshQueued=false;rebuildGenres();hydrate();paintSaveButtons();apply()})}
new MutationObserver(refresh).observe(grid,{childList:true});
hydrate();rebuildGenres();paintSaveButtons();apply();
/* Put the verified Hindi-first collection before general discovery shelves. */
const trending=document.getElementById('trending');if(trending&&section.parentElement!==trending.parentElement)trending.before(section);else if(trending&&section.nextElementSibling!==trending)trending.before(section);
/* Add a direct jump from the category navigation without removing existing destinations. */
const nav=document.querySelector('.rm-nav');if(nav&&!nav.querySelector('a[href="#rmHindiFree"]')){const a=document.createElement('a');a.href='#rmHindiFree';a.textContent='HINDI FREE CINEMA';nav.insertBefore(a,nav.children[1]||null)}
const style=document.createElement('style');style.textContent=`
.rm-hindi-enhanced-tools{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:0 0 14px}
.rm-hindi-enhanced-tools select,.rm-hindi-list-toggle{min-height:38px;padding:0 12px;border:1px solid #493239;border-radius:6px;background:#151114;color:#f7eeee;font:800 10px Manrope,Arial,sans-serif;letter-spacing:.08em}
.rm-hindi-list-toggle{cursor:pointer}.rm-hindi-list-toggle[aria-pressed="true"],.rm-hindi-save.is-saved{border-color:#c43a49;background:#3b111a;color:#fff}
.rm-hindi-tools-hint{color:#95888d;font-size:10px}
.rm-hindi-save{display:block;width:100%;margin-top:8px;padding:8px 5px;border:1px solid #514047;border-radius:5px;background:#21171b;color:#e8d9dc;font-size:9px;font-weight:900;letter-spacing:.08em;cursor:pointer}
.rm-hindi-card[hidden]{display:none!important}
@media(max-width:600px){.rm-hindi-enhanced-tools{gap:6px}.rm-hindi-enhanced-tools select,.rm-hindi-list-toggle{min-height:36px;font-size:9px;padding:0 8px}.rm-hindi-tools-hint{width:100%}}
`;document.head.append(style);
})();