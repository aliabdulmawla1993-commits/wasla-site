/* biografsiden: node biot.mjs b h praefiks */
import { createRequire } from 'module'; const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright');
const [,,W,H,P='b',HASH='']=process.argv; const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'] });
const mob=+W<700; const c=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:1,isMobile:mob,hasTouch:mob}); await c.addInitScript(()=>{try{localStorage.setItem('wasla-consent','no')}catch(e){}}); const p=await c.newPage(); const f=[]; p.on('pageerror',e=>f.push('FEJL '+e.message.slice(0,300))); p.on('response',r=>{if(r.status()>=400)f.push(r.status()+' '+r.url().slice(-70));}); p.on('console',m=>{if(m.type()==='error'&&!/accounts|gsi|404/.test(m.text()))f.push('konsol '+m.text().slice(0,300));});
const S=async n=>{await p.screenshot({path:`kritik/bio/${P}-${W}-${n}.jpg`,type:'jpeg',quality:88,timeout:120000});};
await p.goto('http://127.0.0.1:8126/cases/bio.html'+HASH); await p.waitForFunction(()=>window.BIO_OK,null,{timeout:180000}).catch(()=>f.push('ikke klar')); await S('start0'); await p.waitForTimeout(12000); await S('start');
const t=async(n,fn)=>{let r;try{r=await fn();}catch(e){r='undtagelse '+e.message.slice(0,120);}const ok=r===true||r===undefined;console.log(ok?'ok  ':'FEJL',n,ok?'':JSON.stringify(r));return ok;};
await t('find 2 pladser',async()=>{await p.click('#best');await p.waitForTimeout(5000);await S('plads');return p.evaluate(()=>BIO.st.mode==='pov'&&BIO.seats.filter(s=>s.sel).length===2||BIO.st.mode);});
await t('læn tilbage',async()=>{await p.click('#laen');await p.waitForTimeout(3500);await S('laen');return p.evaluate(()=>BIO.laen>.9||BIO.laen);});
await t('popcorn',async()=>{await p.click('#pop');await p.waitForTimeout(2500);await S('pop');return p.evaluate(()=>BIO.sq()[0]===1&&/snacks/.test(document.querySelector('#ctitle').textContent)||document.querySelector('#ctitle').textContent);});
await t('hele salen',async()=>{await p.click('#back');await p.waitForTimeout(4500);await S('hele');return p.evaluate(()=>BIO.st.mode==='over');});
await t('vend',async()=>{await p.click('#vend');await p.waitForTimeout(5000);await S('vend');return true;});
await t('køb',async()=>{await p.click('#pay');await p.click('#mnext');await p.click('#mnext');await p.click('[data-pay=Kort]');await p.waitForTimeout(1500);await S('billet');return p.evaluate(()=>!!document.querySelector('.tix img')&&document.querySelector('.tix img').src.length>5000);});
await t('luk',async()=>{await p.click('#mnext');await p.waitForTimeout(1000);return p.evaluate(()=>BIO.seats.filter(s=>s.sel).length===0);});
await t('skift film',async()=>{await p.click('.poster[data-i="2"]');await p.waitForTimeout(7000);await S('film3');return p.evaluate(()=>document.querySelector('#ftitle').textContent==='Når Klodsen lukker');});
console.log(await p.evaluate(()=>BIO.R.info.render)); console.log(f.length?[...new Set(f)]:'ingen fejl'); await b.close();
