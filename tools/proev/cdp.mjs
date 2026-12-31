// lille CDP-klient: rigtig Chrome uden Playwrights "siden er altid synlig". En fane i baggrunden er skjult præcis som med slukket skærm.
import {spawn} from 'child_process';import fs from 'fs';import os from 'os';import path from 'path';
export const vent=ms=>new Promise(r=>setTimeout(r,ms));
const CH='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
export async function start({port=9333,vp=[390,780],args=[]}={}){port+=+(process.env.CDP_PLUS||0);/* to runder ad gangen må ikke bruge samme browser */
 const d=fs.mkdtempSync(path.join(os.tmpdir(),'nour-'));const exe=fs.existsSync(CH)?CH:'/usr/bin/google-chrome';
 const p=spawn(exe,['--no-sandbox',`--remote-debugging-port=${port}`,`--user-data-dir=${d}`,'--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-component-update','--disable-sync','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio','--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost',`--window-size=${vp[0]},${vp[1]+90}`,...args,'about:blank'],{stdio:'ignore'});
 let v;for(let i=0;i<60;i++){try{v=await(await fetch(`http://localhost:${port}/json/version`)).json();break}catch(e){await vent(250)}}
 const ws=new WebSocket(v.webSocketDebuggerUrl);await new Promise((r,n)=>{ws.onopen=r;ws.onerror=n});let id=0;const W=new Map(),L=[];
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){const w=W.get(d.id);W.delete(d.id);d.error?w[1](Error(JSON.stringify(d.error))):w[0](d.result)}else L.forEach(f=>f(d))};
 const send=(method,params={},sessionId)=>new Promise((r,n)=>{const i=++id;W.set(i,[r,n]);ws.send(JSON.stringify({id:i,method,params,sessionId}))});
 const side=async(url,foer='')=>{const {targetId}=await send('Target.createTarget',{url:'about:blank'});const {sessionId:s}=await send('Target.attachToTarget',{targetId,flatten:true});const er=[];
  L.push(d=>{if(d.sessionId!==s)return;if(d.method==='Runtime.exceptionThrown')er.push('SIDEFEJL '+(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text).slice(0,400));if(d.method==='Log.entryAdded'&&d.params.entry.level==='error'&&!/favicon\.ico$/.test(d.params.entry.url||'')&&!/ERR_NAME_NOT_RESOLVED|everyayah/.test(d.params.entry.text+d.params.entry.url))er.push('LOG '+d.params.entry.text+' '+(d.params.entry.url||''));if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')er.push('KONSOL '+d.params.args.map(a=>a.value||a.description).join(' ').slice(0,300))});
  await send('Runtime.enable',{},s);await send('Page.enable',{},s);await send('Log.enable',{},s);
  await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.WL={bedt:0,holdt:0,sluppet:0,fejl:0,nu:0};if(navigator.wakeLock){const o=navigator.wakeLock.request.bind(navigator.wakeLock);navigator.wakeLock.request=t=>{WL.bedt++;return o(t).then(l=>{WL.holdt++;WL.nu++;l.addEventListener('release',()=>{WL.sluppet++;WL.nu--});return l},e=>{WL.fejl++;WL.sidste=String(e);throw e})}};window.TALT=[];(()=>{const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(!this.loop)TALT.push([Math.round(performance.now()),document.hidden,(this.src||'').split('/').pop().slice(0,60)]);return o.call(this)}})();${foer}`},s);
  await send('Page.navigate',{url},s);
  const ev=async(x,gest=false)=>{const r=await send('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true,userGesture:gest},s);if(r.exceptionDetails)throw Error((r.exceptionDetails.exception?.description||r.exceptionDetails.text)+' :: '+x.slice(0,120));return r.result.value};
  const til=async(x,ms=30000)=>{const t=Date.now();while(Date.now()-t<ms){try{if(await ev(x))return true}catch(e){}await vent(100)}throw Error('kom ikke: '+x)};
  const klik=async sel=>{await til(`!!document.querySelector(${JSON.stringify(sel)})`,10000);const r=JSON.parse(await ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect();return JSON.stringify([b.left+b.width/2,b.top+b.height/2])})()`));await vent(80);for(const type of['mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type,x:r[0],y:r[1],button:'left',clickCount:1},s)};
  const tast=async(key,code,vk)=>{for(const type of['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,key,code,windowsVirtualKeyCode:vk},s)};
  const foto=async f=>{const r=await send('Page.captureScreenshot',{format:'jpeg',quality:80},s);fs.writeFileSync(f,Buffer.from(r.data,'base64'))};
  const mobil=(w,h)=>send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:2,mobile:true},s);
  return{targetId,s,er,ev,til,klik,tast,foto,mobil,send:(m,p)=>send(m,p,s),frem:()=>send('Target.activateTarget',{targetId})}};
 let tom=null;const sluk=async()=>{if(!tom)tom=(await send('Target.createTarget',{url:'about:blank'})).targetId;await send('Target.activateTarget',{targetId:tom});await vent(300)};
 const paaFetch=(s,f)=>L.push(d=>{if(d.sessionId===s&&d.method==='Fetch.requestPaused')f(d.params)});
 const on=(m,s,f)=>L.push(d=>{if(d.sessionId===s&&d.method===m)f(d.params)});
 return{on,send,side,sluk,paaFetch,luk:async()=>{try{await send('Browser.close')}catch(e){}p.kill('SIGKILL');try{fs.rmSync(d,{recursive:true,force:true})}catch(e){}}}}
