import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
const file='aaa/battle-royale.html',errors=[];
if(!fs.existsSync(file))throw new Error('Missing '+file);
const html=fs.readFileSync(file,'utf8');
const moduleMatch=html.match(/<script type="module">([\s\S]*?)<\/script>/i);
if(!moduleMatch)errors.push('Main Three.js module script was not found');
else{const syntax=spawnSync(process.execPath,['--check','--input-type=module'],{input:moduleMatch[1],encoding:'utf8'});if(syntax.status!==0)errors.push('Inline game module syntax error: '+(syntax.stderr||syntax.stdout).trim());}
const ids=new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]));
for(const id of ['alive','kills','rank','health','zone','location','weapon','pauseBtn','vehicleBtn','vehicleSpeed','slot1','slot2','reload','medkit','pickup','fire','crosshair','minimap','toast','pause','resume','start','startBtn'])if(!ids.has(id))errors.push('Required HUD/control element missing: #'+id);
for(const fn of ['function start(','function endMatch(','function fire(','function reload(','function pickupLoot(','function useMedkit(','function hasLineOfSight(','function bulletBlocked(','function findCoverSpot(','function moveEntity(','function update('])if(!html.includes(fn))errors.push('Required gameplay system missing: '+fn);
for(const feature of ['for(let i=0;i<39;i++)','function crate(','function drawMinimap(','function loop(','matchMedia(\'(pointer:coarse)\')','pointerdown','pointercancel','visibilitychange'])if(!html.includes(feature))errors.push('Expected simulation/input hook missing: '+feature);
if(!/offline Solo simulation/i.test(html))errors.push('Game must clearly disclose that this build is an offline Solo simulation');
if(/Duo matchmaking|Squad matchmaking|online ranked matchmaking/i.test(html))errors.push('Prototype must not claim online matchmaking is implemented');
if(!html.includes('three.module.js'))errors.push('Three.js module dependency is missing');
if(errors.length){console.error('BATTLE ROYALE PRE-TEST FAILED ('+errors.length+')');for(const e of errors)console.error(' - '+e);process.exit(1);}
console.log('BATTLE ROYALE PRE-TEST PASSED');
console.log('Checked inline module syntax, '+ids.size+' DOM IDs, required gameplay systems and offline-mode disclosure.');
