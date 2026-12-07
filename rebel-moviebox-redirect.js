/* REBEL MOVIE HUB — Movie Box and independent Zoryva launch shelves.
   All destinations open through the site's existing REBEL inbuilt browser.
   No scraping, proxying, rehosting or access-control bypass. */
(()=>{'use strict';
const providers=[
 {name:'MOVIBOX',url:'https://movibox.net/',host:'movibox.net'},
 {name:'MOVIEBOX HD',url:'https://movieboxhd.net/',host:'movieboxhd.net'},
 {name:'THE MOVIEBOX',url:'https://themoviebox.xyz/',host:'themoviebox.xyz'},
 {name:'MOVIEBOX ONLINE',url:'https://movieboxonline.net/',host:'movieboxonline.net'}
];
const browserUrl=url=>'rebel-browser.html?url='+encodeURIComponent(url);
const page=document.querySelector('.rm-page')||document.querySelector('main')||document.body;
const style=document.createElement('style');
style.textContent=`
.rm-moviebox-shelf,.rm-zoryva-shelf{margin:30px 0;padding:clamp(14px,2.5vw,22px);border:1px solid #28415e;border-radius:12px;background:linear-gradient(115deg,#10233a,#0b1727 72%);box-shadow:0 18px 45px #0005}
.rm-zoryva-shelf{border-color:#4c294f;background:radial-gradient(ellipse at 90% 0,#8137a344,transparent 48%),linear-gradient(115deg,#21112b,#100d1c 72%)}
.rm-moviebox-shelf-head,.rm-zoryva-head{display:flex;justify-content:space-between;align-items:end;gap:12px;margin-bottom:15px}
.rm-moviebox-shelf h2,.rm-zoryva-shelf h2{margin:0;font:clamp(22px,3vw,30px) 'Archivo Black',sans-serif;letter-spacing:-.03em}
.rm-moviebox-shelf h2 span{color:#65b2ff}.rm-zoryva-shelf h2 span{color:#d99cff}
.rm-moviebox-shelf p,.rm-zoryva-shelf p{margin:6px 0 0;color:#aeb5c9;font-size:11px;line-height:1.6}
.rm-moviebox-sites{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.rm-moviebox-site{display:flex;flex-direction:column;justify-content:space-between;min-height:112px;padding:14px;border:1px solid #29435f;border-radius:8px;background:linear-gradient(145deg,#142b45,#0c1929);color:#f5f8ff;text-decoration:none;transition:transform .18s,border-color .18s}
.rm-moviebox-site:hover,.rm-moviebox-site:focus-visible{transform:translateY(-3px);border-color:#69b8ff;outline:none}
.rm-moviebox-site strong,.rm-zoryva-card strong{font-size:12px;letter-spacing:.04em}
.rm-moviebox-site small,.rm-zoryva-card small{margin-top:6px;color:#a0abc2;font-size:10px;overflow-wrap:anywhere}
.rm-moviebox-site b,.rm-zoryva-card b{align-self:flex-start;margin-top:13px;padding:8px 10px;border-radius:4px;background:#0878dc;color:#fff;font-size:9px;letter-spacing:.1em}
.rm-zoryva-card{display:flex;flex-direction:column;justify-content:space-between;min-height:120px;max-width:440px;padding:18px;border:1px solid #643b70;border-radius:10px;background:linear-gradient(135deg,#351744,#171021);color:#fff;text-decoration:none;transition:transform .18s,border-color .18s}
.rm-zoryva-card:hover,.rm-zoryva-card:focus-visible{transform:translateY(-3px);border-color:#d99cff;outline:none}
.rm-zoryva-card b{background:#873bb0}.rm-moviebox-note,.rm-zoryva-note{margin-top:12px!important;color:#929bb0!important;font-size:10px!important}
@media(max-width:760px){.rm-moviebox-sites{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:390px){.rm-moviebox-site{padding:11px;min-height:104px}.rm-moviebox-site strong{font-size:11px}}
`;
document.head.append(style);
const section=document.createElement('section');section.className='rm-moviebox-shelf';section.id='rmMovieBox';
section.innerHTML='<div class="rm-moviebox-shelf-head"><div><h2>MOVIE <span>BOX</span></h2><p>Four Movie Box destinations · Open directly inside the REBEL inbuilt browser.</p></div></div><div class="rm-moviebox-sites"></div><p class="rm-moviebox-note">External websites control their own content, playback, availability, advertisements and access restrictions. If a provider blocks embedded viewing, use its available external option.</p>';
const grid=section.querySelector('.rm-moviebox-sites');
providers.forEach(p=>{const a=document.createElement('a');a.className='rm-moviebox-site';a.href=browserUrl(p.url);a.dataset.rebelBrowser='';a.dataset.movieboxUrl=p.url;a.innerHTML='<strong>'+p.name+'</strong><small>'+p.host+'</small><b>OPEN IN REBEL BROWSER ↗</b>';grid.append(a)});
page.append(section);
const z=document.createElement('section');z.className='rm-zoryva-shelf';z.id='rmZoryva';
z.innerHTML='<div class="rm-zoryva-head"><div><p class="rm-eyebrow">INDEPENDENT STREAMING DESTINATION</p><h2><span>ZORYVA</span> STREAM</h2><p>A separate destination, independent from the Movie Box collection.</p></div></div><a class="rm-zoryva-card" href="'+browserUrl('https://zoryva.me/')+'" data-rebel-browser data-zoryva-url="https://zoryva.me/"><strong>ZORYVA STREAM</strong><small>zoryva.me · Opens in REBEL inbuilt browser</small><b>ENTER ZORYVA ↗</b></a><p class="rm-zoryva-note">Zoryva is an external website. Its catalogue, playback, availability, ads, sign-in and embedding rules are controlled by its operator.</p>';
page.append(z);
})();