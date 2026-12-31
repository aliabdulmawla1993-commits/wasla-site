import {createRequire} from 'module';const require=createRequire('/opt/npm-tools/node_modules/');export const {chromium}=require('playwright');
export const ARG=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--disable-component-update','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost'];
/* åbner siden og giver en rigtig "skærm slukket": fanen lægges i baggrunden, uden at Playwright lader, som om den er synlig */
export async function aaben({port,sprog='da',hash='historier',vp={width:390,height:780},sw='block',extra={}}={}){
 const b=await chromium.launch({headless:false,args:[...ARG,`--window-size=${vp.width},${vp.height+90}`]});
 const c=await b.newContext({viewport:vp,locale:'da-DK',serviceWorkers:sw,hasTouch:true,...extra});const g=await c.newPage();const er=[];
 g.on('pageerror',e=>er.push('SIDEFEJL '+String(e).slice(0,300)));g.on('console',m=>{if(m.type()==='error'&&!/ERR_NAME_NOT_RESOLVED|everyayah|ERR_INTERNET/.test(m.text()))er.push('KONSOL '+m.text().slice(0,200))});
 await g.addInitScript(()=>{window.WL={bedt:0,holdt:0,sluppet:0,fejl:0};if(navigator.wakeLock){const o=navigator.wakeLock.request.bind(navigator.wakeLock);navigator.wakeLock.request=t=>{WL.bedt++;return o(t).then(l=>{WL.holdt++;l.addEventListener('release',()=>WL.sluppet++);return l},e=>{WL.fejl++;WL.sidste=String(e);throw e})}}});
 await g.goto(`http://localhost:${port}/nour/?sprog=${sprog}#${hash}`);await g.waitForTimeout(1200);
 const cdp=await c.newCDPSession(g);let anden=null;
 const sluk=async()=>{await cdp.send('Emulation.setFocusEmulationEnabled',{enabled:false});anden=anden||await c.newPage();await anden.bringToFront();await new Promise(r=>setTimeout(r,250))};
 const taend=async()=>{await g.bringToFront();await new Promise(r=>setTimeout(r,250))};
 return{b,c,g,er,cdp,sluk,taend}}
export const vent=ms=>new Promise(r=>setTimeout(r,ms));
