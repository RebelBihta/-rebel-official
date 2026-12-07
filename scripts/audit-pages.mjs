import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const ignored=new Set(['.git','node_modules']);
const pages=[];
const warnings=[];
const errors=[];

function walk(dir){
  for(const item of fs.readdirSync(dir,{withFileTypes:true})){
    if(ignored.has(item.name))continue;
    const full=path.join(dir,item.name);
    if(item.isDirectory())walk(full);
    else if(item.isFile()&&/\.html?$/i.test(item.name))pages.push(full);
  }
}
walk(root);

function localPath(raw,file){
  let value=raw.trim();
  if(!value||/^(?:https?:|mailto:|tel:|upi:|data:|javascript:|\/\/|#)/i.test(value))return null;
  try{value=decodeURIComponent(value.split(/[?#]/,1)[0]);}catch{return null;}
  if(!value||value.startsWith('{'))return null;
  const absolute=value.startsWith('/');
  if(value.startsWith('/-rebel-official/'))value=value.slice('/-rebel-official/'.length);
  else if(absolute)value=value.slice(1);
  return path.resolve(absolute?root:path.dirname(file),value);
}

for(const file of pages){
  const rel=path.relative(root,file);
  const html=fs.readFileSync(file,'utf8');
  const title=(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)||[])[1]?.trim();
  if(!title)errors.push(rel+': missing document title');
  const noindex=/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
  if(!noindex&&!/<meta\b[^>]*name=["']description["']/i.test(html))warnings.push(rel+': missing meta description');
  if(!noindex&&!/<link\b[^>]*rel=["']canonical["']/i.test(html))warnings.push(rel+': missing canonical URL');
  if(!/<link\b[^>]*rel=["']canonical["']/i.test(html))warnings.push(rel+': missing canonical URL');

  for(const tag of ['link','script']){
    const attr=tag==='link'?'href':'src';
    const re=new RegExp("<"+tag+"\\b[^>]*\\b"+attr+"=[\"']([^\"']+)[\"'][^>]*>","gi");
    const seen=new Set();
    for(const m of html.matchAll(re)){
      const raw=m[1];
      const ext=raw.split(/[?#]/,1)[0].toLowerCase();
      if((tag==='link'&&!ext.endsWith('.css'))||(tag==='script'&&!ext.endsWith('.js')))continue;
      if(seen.has(raw))warnings.push(rel+': duplicate '+tag+' asset '+raw);
      seen.add(raw);
    }
  }

  for(const img of html.matchAll(/<img\b[^>]*>/gi)){
    if(!/\balt\s*=\s*["'][^"']*["']/i.test(img[0]))warnings.push(rel+': image missing alt attribute');
  }

  for(const m of html.matchAll(/\b(?:src|href)=["']([^"'<>]+)["']/gi)){
    const target=localPath(m[1],file);
    if(!target)continue;
    if(!target.startsWith(root+path.sep)&&target!==root)continue;
    if(!fs.existsSync(target))errors.push(rel+': missing local target '+m[1]);
  }
}

console.log('REBEL ALL-PAGES AUDIT');
console.log('HTML pages scanned: '+pages.length);
console.log('Warnings: '+warnings.length);
for(const item of warnings)console.warn('WARN '+item);
if(errors.length){
  console.error('ERRORS: '+errors.length);
  for(const item of errors)console.error('FAIL '+item);
  process.exit(1);
}
console.log('All-page structural checks passed.');
