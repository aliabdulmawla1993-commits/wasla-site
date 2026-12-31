// Vises "opdatér først" kun på de iPhones, hvor Apples egne fejl rammer?
import {start,vent} from './cdp.mjs';import fs from 'fs';
const B=await start({port:9398});const g=await B.side('about:blank');await g.send('Page.addScriptToEvaluateOnNewDocument',{source:"addEventListener('beforeinstallprompt',e=>e.stopImmediatePropagation(),true)"}); /* findes ikke på iPhone */ let ok=0,nej=0;
const S=(v,o)=>`Mozilla/5.0 (iPhone; CPU iPhone OS ${o} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${v} Mobile/15E148 Safari/604.1`;
const C=o=>`Mozilla/5.0 (iPhone; CPU iPhone OS ${o} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/143.0.0.0 Mobile/15E148 Safari/604.1`;
const P=[['iOS 16.7 Safari',S('16.6','16_7'),1],['iOS 17.5 Safari',S('17.5','17_5'),1],['iOS 18.3 Safari',S('18.3','18_3'),1],['iOS 18.4 Safari',S('18.4','18_4'),0],['iOS 18.6 Safari',S('18.6','18_6'),0],['iOS 26.0 Safari',S('26.0','18_6'),1],['iOS 26.1 Safari',S('26.1','18_7'),1],['iOS 26.2 Safari',S('26.2','18_7'),0],['iOS 26.5 Safari',S('26.5','18_7'),0],['iOS 27.0 Safari',S('27.0','18_7'),0],['iOS 17.7 Chrome',C('17_7'),1],['iOS 26.3 Chrome',C('26_3'),0],
['Android','Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36',0]];
await g.send('Emulation.setDeviceMetricsOverride',{width:390,height:780,deviceScaleFactor:2,mobile:true});
const tjek=async(n,ua,skal,l='da')=>{await g.send('Emulation.setUserAgentOverride',{userAgent:ua});await g.ev(`location.href='http://localhost:8104/nour/?sprog=${l}&x='+Math.random()+'#app'`);await vent(2500);
 const r=JSON.parse(await g.ev(`JSON.stringify({st:document.querySelector('#app').dataset.st,ses:!!document.querySelector('#apGl')?.offsetHeight,t:document.querySelector('#apGl')?.textContent,bred:document.documentElement.scrollWidth>innerWidth})`));
 const god=r.ses===!!skal&&!r.bred;god?ok++:nej++;console.log(god?'OK  ':'FEJL',n,l,r.st,r.ses?'vises: '+r.t.slice(0,60):'skjult')};
for(const [n,ua,s] of P)await tjek(n,ua,s);
for(const l of ['en','ar','ur','fa','ku','tr']){await tjek('iOS 17.5 Safari',P[1][1],1,l);if(l==='ar'||l==='ur'||l==='ku'){const q=await g.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync('/tmp/gl-'+l+'.png',Buffer.from(q.data,'base64'))}}
await tjek('iOS 17.5 Safari',P[1][1],1);const q=await g.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync('/tmp/gl-da.png',Buffer.from(q.data,'base64'));
console.log('OK',ok,'FEJL',nej,'kodefejl',g.er);await B.luk();process.exit(0);
