/* REBEL ARCADE - shared player progression (profile, XP, levels, achievements, missions, local leaderboard). LOCAL to this device. */
(function(){'use strict';
var KEY='rebel_v10_player',V=1,ok=true,mem=null;
var GAMES={'snake':'Snake Challenge','tic-tac-toe':'Tic Tac Toe','2048':'2048 Puzzle','flappy':'Flappy Challenge','reaction':'Reaction Test','memory':'Memory Match','street-racer':'Street Racer','traffic-dodge':'Traffic Dodge','police-escape':'Police Escape'};
var AV=['R','⚔','❄','⚡','☠','🐉','✦','♞'];
var ACH=[['first_game','First Blood','Finish your first game'],['explorer','Explorer','Play 3 different games'],['master','Game Master','Play all six Classic games'],['record','Record Breaker','Beat your own best 3 times'],['streak3','On Fire','Play 3 days in a row'],['lvl5','Rising Rebel','Reach level 5']];
var POOL=[{id:'play3',t:'Play 3 games today',goal:3},{id:'mix2',t:'Play 2 different games today',goal:2},{id:'pb1',t:'Set a new personal best today',goal:1},{id:'xp100',t:'Earn 100 XP today',goal:100}];
function pad(n){return('0'+n).slice(-2)}function ds(t){var d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function blank(){return{v:V,name:'REBEL PLAYER',avatar:0,xp:0,plays:0,pb:0,games:{},ach:{},lb:{},day:{d:'',xpBy:{},seen:{},list:[]},streak:{last:'',n:0}}}
function need(l){return Math.round(100*Math.pow(l,1.4))}
function levelInfo(xp){var l=1;while(l<50&&xp>=need(l)){xp-=need(l);l++}return{level:l,into:xp,need:need(l)}}
function migrate(d){try{var n=localStorage.getItem('rebel_arcade_nickname');if(n)d.name=String(n).slice(0,18);var o=JSON.parse(localStorage.getItem('rebel_arcade_v1')||'{}');d.plays=o.plays||0;Object.keys(o.best||{}).forEach(function(g){d.games[g]={plays:0,best:o.best[g]}})}catch(e){}}
function get(){if(mem)return mem;var raw=null,d=null;try{raw=localStorage.getItem(KEY)}catch(e){ok=false}
 if(raw){try{d=JSON.parse(raw)}catch(e){d=null}}
 if(!d||typeof d!=='object'||d.v!==V||typeof d.xp!=='number'){d=blank();migrate(d)}else d=Object.assign(blank(),d);mem=d;return d}
function save(){try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){ok=false}}
function rollDay(){var d=get(),t=ds(Date.now());if(d.day.d===t)return;var k=Math.floor(Date.now()/864e5)%POOL.length;
 d.day={d:t,xpBy:{},seen:{},list:POOL.filter(function(_,i){return i!==k}).map(function(m){return{id:m.id,p:0,done:false}})};
 d.streak.n=(d.streak.last===ds(Date.now()-864e5))?d.streak.n+1:1;d.streak.last=t}
function xpFor(g,score,best){if(!(score>0))return 0;var s=g==='reaction'?Math.min(40,Math.floor(4000/score)):Math.min(40,Math.floor(Math.sqrt(score)*2.5));return 10+s+(best?10:0)}
function onRun(g,score,isBest){var d=get();rollDay();var before=levelInfo(d.xp).level,out={xp:0,levelUp:false,level:before,newAch:[],missions:[]};
 var gs=d.games[g]=d.games[g]||{plays:0,best:null};gs.plays++;d.plays++;
 if(isBest){if(gs.best!==null&&gs.best!==undefined)d.pb++;gs.best=score}
 d.day.seen[g]=1;var x=xpFor(g,score,isBest),used=d.day.xpBy[g]||0;x=Math.max(0,Math.min(x,150-used));d.day.xpBy[g]=used+x;
 var gain=x,xpToday=0;Object.keys(d.day.xpBy).forEach(function(k){xpToday+=d.day.xpBy[k]});
 d.day.list.forEach(function(m){if(m.done)return;if(m.id==='play3')m.p=Math.min(3,m.p+1);else if(m.id==='mix2')m.p=Math.min(2,Object.keys(d.day.seen).length);else if(m.id==='pb1'){if(isBest)m.p=1}else if(m.id==='xp100')m.p=Math.min(100,xpToday);
  var goal=POOL.filter(function(q){return q.id===m.id})[0].goal;if(m.p>=goal){m.done=true;gain+=25;out.missions.push(m.id)}});
 d.xp+=gain;out.xp=gain;var li=levelInfo(d.xp);out.level=li.level;out.levelUp=li.level>before;
 var done={first_game:d.plays>=1,explorer:Object.keys(d.games).filter(function(k){return d.games[k].plays>0}).length>=3,master:['snake','tic-tac-toe','2048','flappy','reaction','memory'].every(function(k){return d.games[k]&&d.games[k].plays>0}),record:d.pb>=3,streak3:d.streak.n>=3,lvl5:li.level>=5};
 ACH.forEach(function(a){if(done[a[0]]&&!d.ach[a[0]]){d.ach[a[0]]=Date.now();out.newAch.push(a[1])}});
 var lb=d.lb[g]=d.lb[g]||[];lb.push({n:d.name,s:score,at:Date.now()});lb.sort(function(a,b){return g==='reaction'?a.s-b.s:b.s-a.s});d.lb[g]=lb.slice(0,10);
 save();return out}
function clean(n){return String(n||'').replace(/[<>\u0000-\u001f]/g,'').trim().slice(0,18)}
window.RebelPlayer={get:get,onRun:onRun,levelInfo:levelInfo,GAMES:GAMES,AV:AV,ACH:ACH,POOL:POOL,rollDay:rollDay,storageOk:function(){get();return ok},
 setName:function(n){n=clean(n);if(n){get().name=n;save();try{localStorage.setItem('rebel_arcade_nickname',n)}catch(e){}}return get().name},
 setAvatar:function(i){if(i>=0&&i<AV.length){get().avatar=i;save()}},
 exportCode:function(){return btoa(unescape(encodeURIComponent(JSON.stringify(get()))))},
 importCode:function(c){try{var d=JSON.parse(decodeURIComponent(escape(atob(String(c).trim()))));if(!d||d.v!==V||typeof d.xp!=='number'||d.xp<0||d.xp>1e7)return false;d=Object.assign(blank(),d);d.name=clean(d.name)||'REBEL PLAYER';mem=d;save();return true}catch(e){return false}},
 reset:function(){mem=blank();save()}};
get();rollDay();save();
}());
