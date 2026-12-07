/* REBEL CINEMA — Movie Box launch shelf. Opens user-supplied sites in REBEL Browser; no scraping or proxying. */
(()=>{'use strict';
const providers=[
 {name:'MOVIBOX',url:'https://movibox.net/',host:'movibox.net'},
 {name:'MOVIEBOX HD',url:'https://movieboxhd.net/',host:'movieboxhd.net'},
 {name:'THE MOVIEBOX',url:'https://themoviebox.xyz/',host:'themoviebox.xyz'},
 {name:'MOVIEBOX ONLINE',url:'https://movieboxonline.net/',host:'movieboxonline.net'},
 {name:'ZORYVA',url:'https://zoryva.me/',host:'zoryva.me'}
];
const page=document.querySelector('.rm-page')||document.querySelector('main')||document.body;
const style=document.createElement('style');
style.textContent=`.rm-moviebox-shelf{margin:30px 0;padding:clamp(14px,2.5vw,22px);border:1px solid #28415e;border-radius:12px;background:linear-gradient(115deg,#10233a,#0b1727 72%);box-shadow:0 18px 45px #0005}.rm-moviebox-shelf-head{display:flex;justify-content:space-between;align-items:end;gap:12px;margin-bottom:15px}.rm-moviebox-shelf h2{margin:0;font:clamp(22px,3vw,30px) 'Archivo Black',sans-serif;letter-spacing:-.03em}.rm-moviebox-shelf h2 span{color:#65b2ff}.rm-moviebox-shelf p{margin:6px 0 0;color:#9db0c8;font-size:11px;line-height:1.6}.rm-moviebox-sites{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}.rm-moviebox-site{display:flex;flex-direction:column;justify-content:space-between;min-height:112px;padding:14px;border:1px solid #29435f;border-radius:8px;background:linear-gradient(145deg,#142b45,#0c1929);color:#f5f8ff;text-decoration:none;transition:transform .18s,border-color .18s}.rm-moviebox-site:hover,.rm-moviebox-site:focus-visible{transform:translateY(-3px);border-color:#69b8ff;outline:none}.rm-moviebox-site strong{font-size:12px;letter-spacing:.04em}.rm-moviebox-site small{margin-top:6px;color:#91a9c5;font-size:10px;overflow-wrap:anywhere}.rm-moviebox-site b{align-self:flex-start;margin-top:13px;padding:8px 10px;border-radius:4px;background:#0878dc;color:#fff;font-size:9px;letter-spacing:.1em}.rm-moviebox-note{margin-top:12px!important;color:#7f93aa!important;font-size:10px!important}@media(max-width:1000px){.rm-moviebox-sites{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:760px){.rm-moviebox-sites{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:390px){.rm-moviebox-site{padding:11px;min-height:104px}.rm-moviebox-site strong{font-size:11px}}`;
document.head.append(style);
const section=document.createElement('section');section.className='rm-moviebox-shelf';section.id='rmMovieBox';
section.innerHTML='<div class="rm-moviebox-shelf-head"><div><h2>MOVIE <span>BOX</span></h2><p>Choose a website to open it inside the REBEL inbuilt browser.</p></div></div><div class="rm-moviebox-sites"></div><p class="rm-moviebox-note">These are external websites. Playback, availability, advertisements and access restrictions are controlled by each website. If a site blocks embedded viewing, use OPEN in REBEL Browser to continue externally.</p>';
const grid=section.querySelector('.rm-moviebox-sites');
providers.forEach(p=>{const a=document.createElement('a');a.className='rm-moviebox-site';a.href='rebel-browser.html?url='+encodeURIComponent(p.url);a.dataset.movieboxUrl=p.url;a.innerHTML='<strong>'+p.name+'</strong><small>'+p.host+'</small><b>OPEN IN REBEL BROWSER ↗</b>';grid.append(a)});
page.append(section);
})();
