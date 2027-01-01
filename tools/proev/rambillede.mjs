// tegner billedet til mitnour.com/ramadan/ af kalenderens egne lanterner. Ingen mennesker, ingen dyr og ingen tekst. node rambillede.mjs <mappe med siden>
import fs from 'fs';import {start,vent} from './cdp.mjs';import {execFileSync} from 'child_process';const ud=process.argv[2];
const k=fs.readFileSync(ud+'/nour/ramadan.js','utf8'),tag=n=>{const i=k.indexOf('const '+n+'=');if(i<0)throw Error(n);return k.slice(i,k.indexOf('\n',i))};
const M=new Function([tag('FARVE'),tag('SYM'),tag('himmel'),tag('by'),tag('maane')].join('\n')+'\nreturn {FARVE,SYM,himmel,by,maane}')();
const css=k.match(/\.rlb svg\{.*\n\.tn\{[^}]*\}/)[0];
function svg(b,h){/* tegningen er 720 bred */const H=Math.round(720*h/b),y0=H-400,n=7,P=[...Array(n)].map((_,i)=>{const x=-10+740*(i+.5)/n,t=(x+10)/740;return[x,14+4*t*(1-t)*62]});
 const S=H>440?86:78;return M.himmel(`<g transform="translate(0 ${y0})">${M.by}</g>${M.maane(600,H*.47,38)}<path d="M-10 14Q360 138 730 14" fill="none" stroke="#c99a3c" stroke-width="2"/>${P.map(([x,y],i)=>`<g><circle cx="${x}" cy="${y+S*.56}" r="${S*.72}" fill="url(#rg0)" opacity=".62"/><use href="#rlan" x="${x-S*.315}" y="${y-5}" width="${S*.63}" height="${S}" style="--f:${M.FARVE[i%5]}" class="tn"/></g>`).join('')}`,'',H)}
const B=await start({port:9801});
for(const [navn,b,h] of [['ramadan',1200,630],['ramadan-side',1080,720]]){const html=`<!doctype html><meta charset=utf-8><style>*{margin:0}body{width:${b}px;height:${h}px;overflow:hidden;background:#131c44}.rbil{display:block;width:${b}px;height:${h}px}${css}</style>${M.SYM}${svg(b,h)}`;const f=`/tmp/ram/${navn}.html`;fs.writeFileSync(f,html);
 const g=await B.side('file://'+f);await g.send('Emulation.setDeviceMetricsOverride',{width:b,height:h,deviceScaleFactor:1,mobile:false});await vent(700);const s=await g.send('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:b,height:h,scale:1}});fs.writeFileSync(`/tmp/ram/${navn}.png`,Buffer.from(s.data,'base64'));await B.send('Target.closeTarget',{targetId:g.targetId})}
await B.luk();fs.mkdirSync(ud+'/ramadan',{recursive:true});
execFileSync('python3',['-c',`from PIL import Image
Image.open('/tmp/ram/ramadan.png').convert('RGB').save('${ud}/ramadan/ramadan.jpg',quality=84,optimize=True,progressive=True)
Image.open('/tmp/ram/ramadan-side.png').convert('RGB').save('${ud}/ramadan/ramadan.webp',quality=80,method=6)`]);
for(const f of ['ramadan.jpg','ramadan.webp'])console.log(f,Math.round(fs.statSync(ud+'/ramadan/'+f).size/1024)+' KB');process.exit(0);
