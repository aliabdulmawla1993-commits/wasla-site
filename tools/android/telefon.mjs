// Rigtig Chrome på en Android-telefon i Googles simulator, med rigtige tryk (adb): skærmen, låsen, tilbage-knappen, delte links, deling og kopiering.
// Siden kører på maskinen (tools/iphone/server.mjs): 8102 = udgaven, 8107 = udgaven med lyd, der er 20 sekunder om at komme, 8106 = det samme uden det stille spor.
import {execFileSync} from 'node:child_process';import fs from 'node:fs';
const UD='/tmp/skud';fs.mkdirSync(UD,{recursive:true});
const adb=(...a)=>execFileSync('adb',a,{maxBuffer:1<<28,timeout:180000});
const sh=c=>{try{return adb('shell',c).toString().trim()}catch(e){return 'FEJL '+String(e.stderr||e.message||e).slice(0,300)}};
const vent=ms=>new Promise(r=>setTimeout(r,ms));let fejl=0,antal=0;
const P=(ok,t,x='')=>{antal++;if(!ok)fejl++;console.log(`${ok?'PRØVE OK  ':'PRØVE FEJL'} ${t}${x!==''?' | '+x:''}`)},sig=(...x)=>console.log('   ',...x);
const foto=n=>{try{fs.writeFileSync(`${UD}/${n}.png`,adb('exec-out','screencap','-p'))}catch{}};
const log=port=>fs.readFileSync(`${UD}/log-${port}.txt`,'utf8').split('\n').map(x=>{try{return JSON.parse(x)}catch{return null}}).filter(x=>x&&x.ur&&x.h);
const vaagen=()=>(sh('dumpsys power | grep -m1 mWakefulness=').match(/mWakefulness=(\w+)/)||[])[1]||'?';
const forrest=()=>(sh('dumpsys activity activities | grep -m1 -E "topResumedActivity|mResumedActivity"').match(/ ([\w.]+)\/([\w.]+)/)||[]).slice(1,3).join('/');

// ── Chromes egen indgang til siden ──
const liste=async()=>{adb('forward','tcp:9222','localabstract:chrome_devtools_remote');const r=await fetch('http://127.0.0.1:9222/json/list',{signal:AbortSignal.timeout(9000)});return(await r.json()).filter(x=>x.type==='page')};
const forbind=async t=>{const w=new WebSocket(t.webSocketDebuggerUrl.replace('localhost','127.0.0.1'));await new Promise((ok,nej)=>{w.onopen=ok;w.onerror=()=>nej(Error('ingen forbindelse'));setTimeout(()=>nej(Error('svarer ikke')),15000)});
 let id=0;const V=new Map();w.onmessage=m=>{const d=JSON.parse(m.data),f=d.id&&V.get(d.id);if(f){V.delete(d.id);f(d)}};
 const send=(method,params={},ms=60000)=>new Promise((ok,nej)=>{const i=++id;V.set(i,d=>d.error?nej(Error(method+': '+d.error.message)):ok(d.result));w.send(JSON.stringify({id:i,method,params}));setTimeout(()=>{if(V.delete(i))nej(Error(method+' svarer ikke'))},ms)});
 const ev=async k=>{const r=await send('Runtime.evaluate',{expression:k,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error((r.exceptionDetails.exception?.description||r.exceptionDetails.text).slice(0,300));return r.result.value};
 const til=async(k,ms=60000)=>{const t=Date.now();while(Date.now()-t<ms){try{if(await ev(k))return true}catch{}await vent(500)}return false};
 return{id:t.id,send,ev,til,luk:()=>{try{w.close()}catch{}}}};
const side=async(port,ms=150000)=>{const t0=Date.now();let sidst='';while(Date.now()-t0<ms){try{const L=await liste(),t=L.find(x=>x.url.includes('localhost:'+port));if(t)return await forbind(t);sidst=L.map(x=>x.url).join(' ')}catch(e){sidst=String(e).slice(0,160)}await vent(2000)}sig('ingen side på',port,'|',sidst);return null};
const lukAlle=async()=>{try{for(const t of await liste())if(/localhost:81/.test(t.url))await fetch('http://127.0.0.1:9222/json/close/'+t.id,{method:'PUT'}).catch(()=>{})}catch{}await vent(1200)};
const aabn=async(port,sti)=>{await lukAlle();sig('åbner',port+'/'+sti,'|',sh(`am start -W -a android.intent.action.VIEW -d 'http://localhost:${port}/${sti}' com.android.chrome`).split('\n').filter(x=>/Status|Total|FEJL/.test(x)).join(' '));const p=await side(port);if(!p){foto('ingen-side-'+port);throw Error('ingen side')}return p};

// ── Rigtige tryk: hvor på skærmen begynder siden? ──
let W=0,H=0;
const maal=async p=>{await p.ev(`(()=>{window.PD=null;const S=e=>{if(e.type==='pointerdown')window.PD=[e.clientX,e.clientY,devicePixelRatio,e.pointerType];e.preventDefault();e.stopImmediatePropagation()},H=['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click'];H.forEach(h=>addEventListener(h,S,{capture:true,passive:false}));window.PDvaek=()=>H.forEach(h=>removeEventListener(h,S,true))})()`);
 let q=null;for(let i=0;i<3&&!q;i++){sh(`input tap ${W>>1} ${H>>1}`);await vent(900+i*900);q=await p.ev('window.PD')}await vent(400);await p.ev('PDvaek()');if(!q)throw Error('telefonen mærker ikke trykket');return{d:q[2],x:(W>>1)-q[0]*q[2],y:(H>>1)-q[1]*q[2],slags:q[3]}};
const midt=(p,s)=>p.ev(`(()=>{const e=document.querySelector(${JSON.stringify(s)});if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()`);
const sted=async(p,s)=>{if(!await p.til(`!!document.querySelector(${JSON.stringify(s)})`,30000))throw Error('findes ikke: '+s);await p.ev(`document.querySelector(${JSON.stringify(s)}).scrollIntoView({block:'center'})`);await vent(900);const k=await maal(p),r=await midt(p,s);return[Math.round(r[0]*k.d+k.x),Math.round(r[1]*k.d+k.y)]};
const tryk=async(p,s,efter='')=>{const[x,y]=await sted(p,s);sh(`input tap ${x} ${y}${efter}`)};
const S=p=>p.ev(`({film:!!document.querySelector('#film'),mod:document.querySelector('#mod').classList.contains('on'),dh:!!document.querySelector('#dh'),tavs:typeof TAVS==='undefined'?null:TAVS.til,lyd:!AUD.paused,hash:location.hash,y:Math.round(scrollY),rul:document.body.style.overflow,trin:history.length})`);
const ro=s=>!s.film&&!s.mod&&!s.dh&&!s.tavs&&!s.lyd&&s.rul!=='hidden',J=JSON.stringify;
const historier=async port=>{const p=await aabn(port,'nour/?sprog=da#historier');if(!await p.til(`document.querySelector('#stories .sfilm[data-i="2"]')?.offsetHeight>0`,120000))throw Error('historierne kom ikke frem');await vent(5000);return p};
const FILM='#stories .sfilm[data-i="2"]';
/* historien selv kan høres: del 0 eller senere, og tiden går */
const taler=async(port,fra,ms=90000)=>{const t=Date.now();while(Date.now()-t<ms){if(log(port).slice(fra).some(e=>e.h==='tid'&&!e.pause&&e.k>=0&&e.tid>1))return true;await vent(700)}return false};
/* hvor mange sekunder blev der fortalt? Kun tid, der går fremad i den samme fil */
const fortalt=L=>{let s=0,f=null;for(const e of L){if(e.h!=='tid'||e.pause)continue;if(f&&e.k===f.k&&e.tid>f.tid&&e.ur-f.ur<9000)s+=e.tid-f.tid;f=e}return Math.round(s)};
const vaek=async()=>{sh('input keyevent 224');await vent(2500)},laasOp=async()=>{sh('wm dismiss-keyguard');await vent(2500)},tilbage=async(ms=1500)=>{sh('input keyevent 4');await vent(ms)};
const del=async(navn,f)=>{console.log('\n── '+navn);try{await f()}catch(e){P(false,navn+': prøven stoppede',String(e.message||e).slice(0,300));foto('stop-'+navn.replace(/[^a-z0-9]+/gi,'-').slice(0,30))}sh('settings put system screen_off_timeout 1800000');try{if(vaagen()!=='Awake'){await vaek();await laasOp()}}catch{}};

await vent(20000);sh('input keyevent 82; svc power stayon false; settings put global hide_error_dialogs 1; settings put system screen_off_timeout 1800000; settings put global window_animation_scale 0.5');
sh("echo 'chrome --disable-fre --no-first-run --no-default-browser-check --disable-notifications' > /data/local/tmp/chrome-command-line; chmod 644 /data/local/tmp/chrome-command-line; am set-debug-app --persistent com.android.chrome; pm grant com.android.chrome android.permission.POST_NOTIFICATIONS || true");
for(const x of [8102,8106,8107])adb('reverse','tcp:'+x,'tcp:'+x);
sh('cmd locale set-app-locales com.android.chrome --locales da-DK');
[W,H]=sh('wm size').match(/(\d+)x(\d+)/).slice(1).map(Number);
console.log('TELEFON Android',sh('getprop ro.build.version.release'),'|',sh('dumpsys package com.android.chrome | grep -m1 versionName'),'|',W+'x'+H);

await del('Skærmen under en film',async()=>{
 const p=await historier(8102),m=log(8102).length;foto('01-historier');const y=(await S(p)).y;await tryk(p,FILM);P(await taler(8102,m),'filmen er i gang, og stemmen kan høres');foto('02-film');sh('settings put system screen_off_timeout 15000');
 const V=[];for(let i=0;i<14;i++){await vent(5000);V.push(vaagen())}P(V.every(x=>x==='Awake'),'skærmen holdes tændt i 70 sekunder, selv om telefonen er sat til at slukke efter 15',[...new Set(V)].join(','));
 await tilbage();let s=await S(p);P(ro(s)&&s.hash==='#historier','telefonens tilbage-knap lukker filmen, og alt er stille',J(s));P(/chrome/.test(forrest()),'man er stadig på siden',forrest());foto('03-efter-tilbage');
 const holder=()=>sh("dumpsys power | grep -iE 'mWakeLockSummary|mUserActivitySummary|mScreenOffTimeoutSetting|mStayOn=|SCREEN_BRIGHT|SCREEN_DIM|WindowManager|mUserActivityTimeoutOverride' | head -14; dumpsys window | grep -iE 'mHoldScreenWindow|KEEP_SCREEN_ON' | head -4; settings get global stay_on_while_plugged_in").replace(/\s+/g,' ').slice(0,900);
 sig('lige efter: siden holder skærmen:',await p.ev('VAAGEN.paa'),'|',holder());
 const t1=Date.now();let nr=0;while(Date.now()-t1<170000&&vaagen()==='Awake'){await vent(3000);if(++nr===12)sig('efter ca. 40 s:',holder())}const t=Math.round((Date.now()-t1)/1e3);P(vaagen()!=='Awake','når filmen er lukket, slukker telefonen selv igen',`efter ca. ${t} s`);
 if(vaagen()==='Awake'){sh('input keyevent 3');const t2=Date.now();while(Date.now()-t2<60000&&vaagen()==='Awake')await vent(2000);sig('til sammenligning, telefonens egen hjemmeskærm:',vaagen(),Math.round((Date.now()-t2)/1e3)+' s')}sh('settings put system screen_off_timeout 1800000');p.luk()});

const straks=async(port,navn,skal)=>{const p=await historier(port),m=log(port).length,[x,y]=await sted(p,FILM),t0=Date.now();sh(`input tap ${x} ${y}; sleep 0.5; input keyevent 223`);await vent(2500);const v=vaagen();P(v!=='Awake',`${navn}: skærmen er slukket lige efter trykket`,v);await vent(85000);
 const L=log(port).slice(m).filter(e=>e.ur>t0),T=L.filter(e=>e.h==='tid'&&!e.pause),s=fortalt(T),k=Math.max(-1,...T.map(e=>e.k??-1));sig('forløb:',L.filter(e=>['play','pause','ended','error','SKJULT','SYNLIG','STILLE'].includes(e.h)).map(e=>`${((e.ur-t0)/1e3).toFixed(0)}s ${e.h}${e.k!=null?' '+e.k:''}`).join(', ').slice(0,900));
 const t=`fortalt ${s} s på 88 s, nåede til del ${k}, siden var skjult: ${T.length&&T.every(e=>e.skjult)}`;if(skal)P(s>=30&&k>=1,`${navn}: historien går i gang bag den slukkede skærm`,t);else sig('SAMMENLIGNING',navn,t);await vaek();foto('04-laas-'+port);await laasOp();await vent(1500);foto('05-tilbage-'+port);const z=await S(p);if(skal)P(z.film,`${navn}: filmen er der stadig, når skærmen tændes`,J(z));await tilbage();p.luk()};
await del('Slukket lige efter trykket, langsomt net, ny udgave',()=>straks(8107,'ny',true));
await del('Slukket lige efter trykket, langsomt net, uden det stille spor',()=>straks(8106,'før',false));

await del('Låseskærmen, og hele historien med slukket skærm',async()=>{const p=await historier(8102),m=log(8102).length;await tryk(p,FILM);P(await taler(8102,m),'stemmen kan høres');await vent(3000);const t0=Date.now();sh('input keyevent 223');await vent(9000);P(vaagen()!=='Awake','skærmen er slukket',vaagen());
 const d=sh("dumpsys media_session | grep -A28 -i 'com.android.chrome' | head -70");P(/state=(PLAYING\(3\)|PLAYING|3)\b/.test(d)&&/Nuh/.test(d),'låseskærmen kender historien',((d.match(/description=.*/)||[''])[0]).slice(0,120));
 await vaek();sh('cmd statusbar expand-notifications');await vent(2500);foto('06-laaseskaerm');sh('cmd statusbar collapse');await vent(800);sh('input keyevent 223');await vent(1500);
 sh('cmd media_session dispatch pause');await vent(2500);P(!(await S(p)).lyd,'pause fra låseskærmen');sh('cmd media_session dispatch play');await vent(4000);P((await S(p)).lyd,'afspil igen fra låseskærmen');
 const k=await p.ev('NF.k');sh('cmd media_session dispatch next');await vent(5000);const k2=await p.ev('NF.k');P(k2>k,'næste billede fra låseskærmen',`${k} → ${k2}`);
 let sidst=Date.now(),n=log(8102).length;while(Date.now()-t0<330000&&Date.now()-sidst<26000){await vent(3000);const L=log(8102);if(L.slice(n).some(e=>e.h==='tid'&&!e.pause&&e.skjult))sidst=Date.now();n=L.length}
 const L=log(8102).slice(m).filter(e=>e.ur>t0),T=L.filter(e=>e.h==='tid'&&!e.pause);const dele=[...new Set(T.map(e=>e.k))];P(Math.max(...dele)>=4,'historien fortælles til ende med slukket skærm',`del ${dele.join(',')} | fortalt ${fortalt(T)} s | sidste lyd efter ${Math.round((sidst-t0)/1e3)} s`);
 const z=await S(p);P(!z.lyd&&!z.tavs,'bagefter er telefonen helt stille, så den ikke bruger strøm hele natten',J(z));P(vaagen()!=='Awake','skærmen har været slukket hele tiden');await vaek();await laasOp();foto('07-efter-historien');await tilbage();p.luk()});

await del('Telefonens tilbage-knap',async()=>{const p=await historier(8102);let s;
 for(const ms of [400,1500]){await tryk(p,FILM);await vent(ms);await tilbage(3500);s=await S(p);P(ro(s)&&s.hash==='#historier',`film: tilbage ${ms} ms efter trykket`,J(s))}
 await tryk(p,'#stories .stxt[data-i="2"]');await vent(1200);s=await S(p);P(s.mod,'historiens tekst er åben');foto('08-historie');const m=log(8102).length;await tryk(p,'#rd');await vent(7000);P((await S(p)).lyd,'læs højt er i gang');await tilbage();s=await S(p);P(ro(s)&&s.hash==='#historier','historien: tilbage lukker den og stopper stemmen',J(s));
 await tryk(p,'nav.mnav a[href="#koran"]');await vent(1800);await tryk(p,'.sur[data-n="112"]');await p.til(`document.querySelectorAll('.ayah').length===4`,30000);foto('09-sura');P((await S(p)).mod,'suraen er åben');await tilbage();s=await S(p);P(ro(s)&&s.hash==='#koran','suraen: tilbage lukker den',J(s));
 await tryk(p,'nav.mnav a[href="#bon"]');await vent(1500);await tilbage();s=await S(p);P(s.hash==='#koran','siderne: tilbage går én side tilbage, til Koranen',J(s));await tilbage();s=await S(p);P(s.hash==='#historier','siderne: tilbage igen, til historierne',J(s));
 await tryk(p,'#mereBtn');await vent(900);foto('10-mere');await tryk(p,'#mereSheet a[href="#leg"]');await vent(2500);s=await S(p);P(s.hash==='#leg','menuen Mere fører til Leg og lær',J(s));
 await tryk(p,'#legS .spk');await vent(1800);P((await S(p)).mod,'spillet er åbent');foto('11-spil');await tilbage();s=await S(p);P(ro(s)&&s.hash==='#leg','spillet: tilbage lukker det',J(s));P(/chrome/.test(forrest()),'man er stadig på siden',forrest());p.luk()});

await del('Dansk telefon',async()=>{const p=await aabn(8102,'');await p.til('window.NOUR_LANG',60000);await vent(4000);foto('00-forside');P(await p.ev('NOUR_LANG')==='da','en dansk telefon får siden på dansk af sig selv',await p.ev('navigator.languages.join()'));p.luk()});

await del('Delt link, åbnet fra en anden app',async()=>{const p=await aabn(8102,'historie/nuh/');const aaben=await p.til(`document.querySelector('#mod')?.classList.contains('on')`,60000);await vent(1500);foto('12-delt-link');await vent(5000);foto('12b-delt-link');P(aaben&&/Nuh/.test(await p.ev(`document.querySelector('#mbody h3').textContent`)),'linket åbner historien om Nuh');sig('uden at røre siden, trin:',J(await S(p)));
 await tilbage(2500);foto('13-delt-tilbage');let v='';try{v=J(await S(p))}catch{v='siden er lukket'}sig('tilbage uden at have rørt siden:',v,'| fremme:',forrest());P(!/"mod":true/.test(v)||!/chrome/.test(forrest()),'tilbage gør noget: historien lukkes, eller man kommer tilbage, hvor linket stod',v);p.luk();
 const q=await aabn(8102,'historie/nuh/');await q.til(`document.querySelector('#mod')?.classList.contains('on')`,60000);await vent(1200);await tryk(q,'#rd');await vent(6000);P((await S(q)).lyd,'læs højt fra et delt link');await tilbage(2500);let s=await S(q);P(ro(s)&&s.hash==='#historier'&&/chrome/.test(forrest()),'tilbage lukker historien og viser alle historier',J(s)+' '+forrest());q.luk()});

await del('Deling og kopiering',async()=>{const p=await aabn(8102,'historie/nuh/');await p.til(`document.querySelector('#mod')?.classList.contains('on')`,60000);await vent(1200);const kan=await p.ev('typeof navigator.share');await tryk(p,'#dls');await vent(5000);foto('14-delemenu');
 sh('uiautomator dump /sdcard/u.xml');const u=sh('cat /sdcard/u.xml'),ord=[...u.matchAll(/ text="([^"]+)"/g)].map(x=>x[1]).join(' · ');sig('delemenuen:',ord.slice(0,500),'| fremme:',forrest());P(kan==='function'&&(/mitnour\.com\/historie\/nuh/.test(u)||/chooser|resolver|intentresolver/i.test(forrest())),'telefonens delemenu åbner med historiens eget link',forrest());
 await tilbage(2500);let s=await S(p),t=await p.ev(`document.querySelector('#dls').textContent+' | '+!!document.querySelector('.dlk')`);P(s.mod&&/Del historien \| false/.test(t),'når man lukker delemenuen, er historien der stadig, uden fejlbesked',t+' '+J(s));
 await tryk(p,'#dls');await vent(3500);const igen=/chooser|resolver/i.test(forrest())||/mitnour\.com/.test((sh('uiautomator dump /sdcard/u.xml'),sh('cat /sdcard/u.xml')));P(igen,'man kan dele igen bagefter');await tilbage(2000);
 /* en browser uden delemenu: linket kopieres */
 await p.ev(`Object.defineProperty(navigator,'share',{value:undefined,configurable:true})`);await tryk(p,'#dls');await vent(900);t=await p.ev(`document.querySelector('#dls').textContent`);foto('15-kopieret');P(/Linket er kopieret/.test(t),'uden delemenu kopieres linket',t);
 await p.ev(`(()=>{const i=document.createElement('input');i.id='klip';i.style.cssText='position:fixed;left:20px;top:40%;width:300px;height:60px;z-index:999999;font-size:16px';document.querySelector('#mod').append(i)})()`);await tryk(p,'#klip');await vent(1500);sh('input keyevent 279');await vent(1200);const k=await p.ev(`document.querySelector('#klip').value`);foto('16-sat-ind');P(k==='https://mitnour.com/historie/nuh/','det kopierede link kan sættes ind',k);p.luk()});

/* browserens egen oversætter: på en dansk telefon tilbydes den ikke, og på en tysk rører den ikke arabisk, og siden går ikke i ring */
const tekster=()=>{sh('uiautomator dump /sdcard/u.xml');return[...sh('cat /sdcard/u.xml').matchAll(/ text="([^"]*)"[^>]*?bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/g)].map(m=>({t:m[1],x:(+m[2]+ +m[4])>>1,y:(+m[3]+ +m[5])>>1}))};
await del('Browserens oversætter',async()=>{let p=await aabn(8102,'?sprog=ar#historier');await p.til('document.querySelector("#stories .stxt")',60000);await vent(9000);foto('17-dansk-telefon-arabisk');let u=tekster();P(!u.some(x=>/^(Oversæt|Translate)/i.test(x.t)),'dansk telefon, siden på arabisk: Chrome tilbyder ikke at maskinoversætte',u.filter(x=>/oversæt|translate/i.test(x.t)).map(x=>x.t).join(','));p.luk();
 sh('am force-stop com.android.chrome; cmd locale set-app-locales com.android.chrome --locales de-DE');await vent(1500);p=await aabn(8102,'?sprog=en#historier');await p.til('document.querySelector("#stories .stxt")',60000);await vent(9000);foto('18-tysk-telefon');u=tekster();const k=u.find(x=>/^(Übersetzen|Deutsch|German|Translate)$/i.test(x.t));sig('tysk telefon:',await p.ev('navigator.language'),'|',u.map(x=>x.t).filter(x=>/bersetz|deutsch|german|englisch/i.test(x)).join(' · '));
 if(!k){sig('Chrome spurgte ikke, så oversætteren er ikke prøvet her');p.luk();return}
 const ar=()=>p.ev(`[...document.querySelectorAll('.ar')].map(e=>e.textContent).join('|').length+' '+[...document.querySelectorAll('.ar')].filter(e=>/[\\u0600-\\u06ff]/.test(e.textContent)).length`);const foer=await ar();
 await p.ev(`window.AEN=0;new MutationObserver(m=>AEN+=m.length).observe(document.body,{childList:true,subtree:true,characterData:true})`);sh(`input tap ${k.x} ${k.y}`);await vent(15000);foto('19-oversat');const n1=await p.ev('AEN');await vent(6000);const n2=await p.ev('AEN'),h=await p.ev(`document.querySelector('#historier h2').textContent`);
 P(/font/i.test(await p.ev(`document.querySelector('#historier').innerHTML.match(/<font/i)+''`)),'siden er oversat af Chrome',h);P(n2-n1<400,'bagefter er der ro, og de to oversættere retter ikke i hinanden',`${n2-n1} ændringer på 6 s`);P(foer===await ar(),'vers, duaer og ord på arabisk er urørte',foer);
 await tryk(p,FILM);await vent(9000);foto('20-oversat-film');P((await S(p)).film,'filmen kan stadig åbnes');await tilbage(2500);P(ro(await S(p)),'og lukkes');p.luk()});

const E=[8102,8106,8107].flatMap(x=>log(x).filter(e=>/KODEFEJL|AFVIST/.test(e.h)&&!/skærmlås/.test(e.h)).map(e=>x+' '+e.h+' '+e.t));P(!E.filter(x=>!x.startsWith('8106')).length,'ingen fejl i siden undervejs',[...new Set(E)].join(' / ').slice(0,400));
console.log(`\nSAMLET ${antal-fejl} af ${antal}`);process.exit(fejl?1:0);
