import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root=process.cwd();
const ignored=new Set(['.git','node_modules']);
const required=['index.html','gaming.html','arcade.html','realms.html','movies.html','anime.html','quotes.html','music.html','creator-studio.html','reels.html'];
const errors=[];
for(const file of required){if(!fs.existsSync(path.join(root,file)))errors.push('Missing required page: '+file);}
function walk(dir){
  const out=[];
  for(const item of fs.readdirSync(dir,{withFileTypes:true})){
    if(ignored.has(item.name))continue;
    const full=path.join(dir,item.name);
    if(item.isDirectory())out.push(...walk(full));
    else out.push(full);
  }
  return out;
}
const files=walk(root);
const js=files.filter(f=>f.endsWith('.js'));
for(const file of js){
  const result=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
  if(result.status!==0)errors.push('JavaScript syntax error in '+path.relative(root,file)+': '+(result.stderr||result.stdout).trim());
}
const json=files.filter(f=>f.endsWith('.json')||f.endsWith('.webmanifest'));
for(const file of json){
  try{JSON.parse(fs.readFileSync(file,'utf8'));}
  catch(e){errors.push('Invalid JSON in '+path.relative(root,file)+': '+e.message);}
}
const pages=files.filter(f=>f.endsWith('.html'));
const refPattern=/\b(?:src|href)=["']([^"'<>]+)["']/gi;
for(const file of pages){
  const html=fs.readFileSync(file,'utf8');
  for(const match of html.matchAll(refPattern)){
    const raw=match[1].trim();
    if(!raw||/^(?:https?:|mailto:|tel:|upi:|data:|javascript:|\/\/|#)/i.test(raw))continue;
    const clean=decodeURIComponent(raw.split(/[?#]/,1)[0]);
    if(!clean||clean.startsWith('{'))continue;
    const target=path.resolve(path.dirname(file),clean);
    if(!target.startsWith(root+path.sep)&&target!==root)continue;
    if(!fs.existsSync(target))errors.push('Broken local reference in '+path.relative(root,file)+': '+raw);
  }
}
if(errors.length){
  console.error('REBEL SITE CHECKS FAILED ('+errors.length+')');
  for(const error of errors)console.error(' - '+error);
  process.exit(1);
}
console.log('REBEL SITE CHECKS PASSED');
console.log('Validated '+js.length+' JavaScript files, '+json.length+' JSON files and local references in '+pages.length+' HTML pages.');
