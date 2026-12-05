(function(){'use strict';var P=window.RebelPlayer,$=function(i){return document.getElementById(i)};if(!P)return;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function render(){var d=P.get();P.rollDay();var li=P.levelInfo(d.xp);
 $('p-avatar').textContent=P.AV[d.avatar];$('p-name').textContent=d.name;$('p-level').textContent='LEVEL '+li.level;$('p-xp').textContent=d.xp+' XP total';
 $('p-bar').style.width=Math.round(li.into/li.need*100)+'%';$('p-next').textContent=li.into+' / '+li.need+' XP to next level';$('p-plays').textContent=d.plays;$('p-streak').textContent=d.streak.n+' day(s)';
 $('p-warn').hidden=P.storageOk();
 var av=$('p-avs');av.innerHTML='';P.AV.forEach(function(a,i){var b=el('button','arc-btn'+(i===d.avatar?' primary':''),a);b.setAttribute('aria-label','Avatar '+(i+1));b.onclick=function(){P.setAvatar(i);render()};av.appendChild(b)});
 var m=$('p-missions');m.innerHTML='';d.day.list.forEach(function(x){var q=P.POOL.filter(function(p){return p.id===x.id})[0];m.appendChild(el('li',x.done?'done':'',(x.done?'✔ ':'')+q.t+' — '+x.p+'/'+q.goal+(x.done?' (+25 XP)':'')))});
 var a=$('p-ach');a.innerHTML='';P.ACH.forEach(function(x){var got=d.ach[x[0]];a.appendChild(el('li',got?'done':'locked',(got?'🏆 ':'🔒 ')+x[1]+' — '+x[2]))});
 var b=$('p-best');b.innerHTML='';Object.keys(P.GAMES).forEach(function(g){var s=d.games[g];b.appendChild(el('li','',P.GAMES[g]+': '+((s&&s.best!==null&&s.best!==undefined)?s.best+(g==='reaction'?' ms':''):'—')))});
 var l=$('p-lb');l.innerHTML='';var rows=[];Object.keys(d.lb).forEach(function(g){d.lb[g].forEach(function(r){rows.push({g:g,r:r})})});rows.sort(function(x,y){return y.r.at-x.r.at});
 rows.slice(0,10).forEach(function(x){l.appendChild(el('li','',(P.GAMES[x.g]||x.g)+' · '+x.r.n+' · '+x.r.s+(x.g==='reaction'?' ms':'')))});if(!rows.length)l.appendChild(el('li','','No runs yet. Play a game!'))}
$('p-save').onclick=function(){$('p-name-in').value=P.setName($('p-name-in').value);if(window.RebelArcade)window.RebelArcade.setName($('p-name-in').value);render();$('p-msg').textContent='Name saved.'};
$('p-export').onclick=function(){var c=P.exportCode();$('p-code').value=c;try{navigator.clipboard.writeText(c).then(function(){$('p-msg').textContent='Code copied.'},function(){$('p-msg').textContent='Copy the code from the box.'})}catch(e){$('p-msg').textContent='Copy the code from the box.'}};
$('p-import').onclick=function(){if(!$('p-code').value.trim()){$('p-msg').textContent='Paste a code first.';return}if(!confirm('Replace current progress with this code?'))return;$('p-msg').textContent=P.importCode($('p-code').value)?'Progress imported.':'Invalid code. Nothing changed.';render()};
$('p-reset').onclick=function(){if(confirm('Reset ALL local progress? This cannot be undone.')){P.reset();$('p-msg').textContent='Progress reset.';render()}};
$('p-name-in').value=P.get().name;render();var y=$('year');if(y)y.textContent=new Date().getFullYear()}());
