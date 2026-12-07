/* REBEL REALMS V20 — the realm registry is the single source for hub cards and detail pages */
(function(){
'use strict';
var registry=window.REBEL_REALMS;
if(!registry||window.__REBEL_REALMS_V20__)return;
window.__REBEL_REALMS_V20__=true;
var map=[
 {id:'classic',cls:'realm-classic'},
 {id:'city',cls:'realm-city'},
 {id:'norse',cls:'realm-norse'},
 {id:'nightmare',cls:'realm-nightmare'},
 {id:'galaxy',cls:'realm-galaxy'},
 {id:'dragon',cls:'realm-dragon'}
];
function hydrateHub(){
 var cards=document.querySelectorAll('.realm-grid .realm-card');
 map.forEach(function(item,index){
  var card=document.querySelector('.realm-grid .'+item.cls),data=registry[item.id];
  if(!card||!data)return;
  card.dataset.realmId=item.id;
  card.href='realm.html?r='+item.id;
  card.setAttribute('aria-label','Enter '+data.n+'. '+data.games.length+' games. '+data.l);
  var title=card.querySelector('h3'),desc=card.querySelector('p'),entry=card.querySelector('.go');
  if(title)title.textContent=data.n;
  if(desc)desc.textContent=data.t+'. '+data.l;
  if(entry){
   var label=entry.firstChild;
   if(label&&label.nodeType===3)label.nodeValue='ENTER · '+data.games.length+' GAMES ';
   else entry.insertBefore(document.createTextNode('ENTER · '+data.games.length+' GAMES '),entry.firstChild);
  }
  card.style.setProperty('--portal-index',String(index));
 });
 var count=document.querySelector('.realm-stats span:nth-child(2) b');
 if(count)count.textContent='24';
}
function markDetail(){
 var root=document.getElementById('realm-root');
 if(!root)return;
 var id=new URLSearchParams(location.search).get('r')||'classic';
 var data=registry[id];
 if(!data)return;
 root.dataset.realmId=id;
 root.querySelectorAll('.gcard').forEach(function(card,index){
  card.dataset.gameIndex=String(index+1);
  card.setAttribute('aria-label',card.querySelector('h3')?.textContent||'Open game');
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){hydrateHub();markDetail()},{once:true});
else{hydrateHub();markDetail()}
})();