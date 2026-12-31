// find tekst, der stadig er dansk på de andre sprog: alle sider, historie, sura og filmens knapper
import {start,vent} from './cdp.mjs';import fs from 'fs';
const port=process.argv[2]||8104;const B=await start({port:9380,vp:[1100,800]});const g=await B.side(`http://localhost:${port}/nour/?sprog=da`);await vent(1500);
const saml=`(()=>{const T=new Set(),W=document.createTreeWalker(document.body,4,{acceptNode:n=>{const p=n.parentElement;return !p||p.closest('script,style,[data-nt],noscript')?2:1}});let n;while(n=W.nextNode()){const t=n.nodeValue.replace(/\\s+/g,' ').trim();if(/[A-Za-zæøåÆØÅ]{3}/.test(t))T.add(t)}document.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(e=>{if(e.closest('[data-nt]'))return;['aria-label','title','placeholder','alt'].forEach(a=>{const v=(e.getAttribute(a)||'').trim();if(/[A-Za-zæøå]{3}/.test(v))T.add(v)})});return JSON.stringify([...T])})()`;
const DA=new Set(JSON.parse(await g.ev(saml)));
await g.ev(`openStory(2)`);await vent(1200);JSON.parse(await g.ev(saml)).forEach(x=>DA.add(x));await g.ev('closeMod()');
const DANSK=/\b(og|er|ikke|det|med|til|du|jeg|kan|har|på|af|en|et|den|som|hvor|hvad|når|vi|I|din|dit|din|alle|tryk|vælg|her|så|fra)\b|[æøåÆØÅ]/i;
for(const l of ['en','ar','tr','ku']){await g.ev(`location.href='/nour/?sprog=${l}'`);await vent(2500);const X=new Set(JSON.parse(await g.ev(saml)));await g.ev(`openStory(2)`);await vent(1200);JSON.parse(await g.ev(saml)).forEach(x=>X.add(x));await g.ev('closeMod()');
 const rest=[...X].filter(x=>DA.has(x)&&DANSK.test(x));console.log(l,rest.length,JSON.stringify(rest,null,0).slice(0,1800))}
await B.luk();process.exit(0);
