/* filmen på lærredet i fire tilfælde: hurtig, langsom, må ikke afspille, ingen bevægelse, mangler helt */
import { createRequire } from 'module'; const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'] });
const vent=ms=>new Promise(r=>setTimeout(r,ms));
for(const art of (process.argv[2]||'hurtig,langsom,spaerret,rolig,mangler').split(',')){
 const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:art==='rolig'?'reduce':'no-preference'}); await c.addInitScript(art=>{try{localStorage.setItem('wasla-consent','no')}catch(e){}if(art==='spaerret'){let fri=false;addEventListener('pointerdown',()=>{fri=true;},true);const p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){return fri?p.call(this):Promise.reject(new DOMException('nej','NotAllowedError'));};}},art);
 const p=await c.newPage(); const f=[]; p.on('pageerror',e=>f.push('FEJL '+e.message.slice(0,200))); if(art==='langsom')await p.route('**/*.mp4*',async r=>{await vent(12000);await r.continue();}); if(art==='mangler')await p.route('**/media/bio/film/*',r=>r.fulfill({status:404,body:''}));
 await p.goto('http://127.0.0.1:8126/cases/bio.html'); await p.waitForFunction(()=>window.BIO_OK,null,{timeout:180000});
 const M=()=>p.evaluate(()=>{const c=BIO.R.getContext();const q=[...BIO.VID.values()][0]||{};return{paa:BIO.paa?BIO.paa.tagName:null,film:+BIO.SAL.N2.film.toFixed(2),aab:+BIO.SAL.N2.aab.toFixed(2),koerer:q.v?!q.v.paused:null,t:q.v?+q.v.currentTime.toFixed(1):null};});
 await p.waitForFunction(()=>BIO.SAL.N2.aab>.95,null,{timeout:120000}).catch(()=>{}); await vent(1500); console.log(art,'efter forhæng',JSON.stringify(await M())); await p.screenshot({path:`kritik/bio/film-${art}-1.jpg`,type:'jpeg',quality:85});
 if(art==='langsom')await vent(9000); if(art==='spaerret'){await p.evaluate(()=>BIO.tapSeat(BIO.seats[150]));await p.touchscreen.tap(200,500);await vent(4000);} if(art==='rolig'){await p.evaluate(()=>document.querySelector('#lyd').click());await vent(4000);}
 console.log(art,'senere',JSON.stringify(await M()),f.length?f:'ingen fejl'); await p.screenshot({path:`kritik/bio/film-${art}-2.jpg`,type:'jpeg',quality:85}); await c.close(); }
await b.close();
