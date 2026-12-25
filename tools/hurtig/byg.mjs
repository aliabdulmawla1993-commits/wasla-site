// Samler og pakker det, siderne henter, så de åbner hurtigt. Kør fra repo-roden efter ændringer i ro/deep/fx/mikro-filerne:
//   npm i --no-save esbuild && node tools/hurtig/byg.mjs
// 1) skab.css og skab.js = alle skabelonernes CSS- og JS-filer i én  2) sætter ny version (?v=) i skabeloner/*.html  Idempotent.
import fs from 'fs';import crypto from 'crypto';import {createRequire} from 'module';
const {transformSync}=createRequire(process.cwd()+'/x.js')('esbuild');
const CSS=['ro.css','th.css','fx.css','deep.css','under.css','egen.css'],JS=['ro.js','deep.js','fx.js','fx3.js','fxamb.js','fxpx.js','mikro.js','under.js'];
const h=s=>crypto.createHash('md5').update(s).digest('hex').slice(0,8);
const css=transformSync(CSS.map(f=>fs.readFileSync(f,'utf8')).join('\n'),{loader:'css',minify:true,target:['chrome100','safari15.4']}).code;
// hver fil i sin egen try, så én fejl ikke stopper resten
const js=transformSync(JS.map(f=>`try{${fs.readFileSync(f,'utf8')}\n}catch(e){console.error('${f}',e)}`).join('\n'),{loader:'js',minify:true,target:['chrome100','safari15']}).code;
fs.writeFileSync('skab.css',css);fs.writeFileSync('skab.js',js);
let n=0;
for(const f of fs.readdirSync('skabeloner').filter(f=>f.endsWith('.html')).map(f=>'skabeloner/'+f)){
 let s=fs.readFileSync(f,'utf8');const o=s;
 if(/\bfxamb\.js/.test(s)&&/th\.css/.test(s)){
  s=s.replace(/(<link rel="stylesheet" href="\.\.\/(ro|th|fx|deep)\.css[^"]*">\s*)+/,'<link rel="stylesheet" href="/skab.css">\n');
  const tags=[...s.matchAll(/<script src="(?:\.\.)?\/?(?:ro|deep|fx|fx3|fxamb|fxpx|mikro)\.js[^"]*"([^>]*)><\/script>\n?/g)];
  const at=tags.map(t=>(t[1].match(/data-[a-z]+="[^"]*"/g)||[]).join(' ')).filter(Boolean).join(' ');
  tags.forEach((t,i)=>{s=s.replace(t[0],i===tags.length-1?`<script src="/skab.js" ${at} defer></script>\n`:'')});
 }
 s=s.replace(/\/skab\.css(\?v=\w+)?"/,`/skab.css?v=${h(css)}"`).replace(/\/skab\.js(\?v=\w+)?"/,`/skab.js?v=${h(js)}"`);
 if(s!==o){fs.writeFileSync(f,s);n++}
}
console.log('skab.css',css.length,'skab.js',js.length,n,'sider opdateret');
