// skriver ned, hvad siden gør: lyd, skærm, låse og tryk. Kun til prøven
(()=>{const t0=Date.now(),id=Math.random().toString(36).slice(2,6),app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,W={bedt:0,holdt:0,sluppet:0,fejl:''};
const send=(h,x)=>{try{fetch('/__log',{method:'POST',keepalive:true,body:JSON.stringify({id,h,sek:+((Date.now()-t0)/1e3).toFixed(1),skjult:document.hidden,app,k:window.NF?NF.k:null,tid:+AUD.currentTime.toFixed(1),pause:AUD.paused,spor:AUD.src.slice(0,4)==='blob',...x})}).catch(()=>{})}catch(e){}};
send('åben',{ua:navigator.userAgent,sikker:isSecureContext,bred:innerWidth,hoej:innerHeight,laasFindes:!!navigator.wakeLock,sw:!!navigator.serviceWorker});
/* lyden under lup: rs = hvor meget af filen er klar (4 = nok), ns = 2, hvis der stadig hentes */
const lup=()=>{try{return{rs:AUD.readyState,ns:AUD.networkState,buf:AUD.buffered.length?+AUD.buffered.end(AUD.buffered.length-1).toFixed(1):0,fil:(AUD.currentSrc||AUD.src).split('/').pop().slice(-40),ac:window.NCTX?NCTX.state+' '+NCTX.currentTime.toFixed(1):'',sw:!!(navigator.serviceWorker&&navigator.serviceWorker.controller)}}catch(e){return{}}};
['loadstart','loadedmetadata','canplay','playing','waiting','stalled','suspend','abort','emptied'].forEach(h=>AUD.addEventListener(h,()=>{if(document.querySelector('#film'))send('lyd:'+h,lup())}));
/* det samme på selve siden, så prøven kan læse det, også når nettet hænger */
const skilt=document.createElement('p');skilt.style.cssText='position:fixed;left:0;top:0;z-index:99999;font:8px sans-serif;opacity:.02;pointer-events:none;margin:0';document.body.append(skilt);
setInterval(()=>{const l=lup();skilt.textContent='SPION tid '+AUD.currentTime.toFixed(1)+(AUD.paused?' pause':' spiller')+' del '+(window.NF?NF.k:'-')+' klar '+l.rs+' henter '+l.ns+' spor '+(AUD.src.slice(0,4)==='blob')+' sw '+l.sw},1500);
let staar=-1;setInterval(()=>{if(!AUD.paused&&AUD.currentTime===staar)send('STILLE',lup());staar=AUD.paused?-1:AUD.currentTime},4000);
let sidst=0;AUD.addEventListener('timeupdate',()=>{if(Date.now()-sidst>2900){sidst=Date.now();send('tid')}});
['play','pause','ended','error'].forEach(h=>AUD.addEventListener(h,()=>send(h)));
document.addEventListener('visibilitychange',()=>send(document.hidden?'SKJULT':'SYNLIG',{laas:{...W}}));
['pointerdown','click'].forEach(h=>document.addEventListener(h,e=>send(h,{paa:String(e.target.className||e.target.tagName).slice(0,40),x:Math.round(e.clientX),y:Math.round(e.clientY)}),true));
addEventListener('error',e=>send('KODEFEJL',{t:String(e.message).slice(0,200)}));addEventListener('unhandledrejection',e=>send('AFVIST',{t:String(e.reason).slice(0,200)}));
try{const P=WakeLock.prototype,o=P.request;P.request=function(t){W.bedt++;return o.call(this,t).then(l=>{W.holdt++;send('skærmlås holdt');l.addEventListener('release',()=>{W.sluppet++;send('skærmlås sluppet')});return l},e=>{W.fejl=String(e);send('skærmlås AFVIST',{t:W.fejl});throw e})}}catch(e){}
/* rul filmen om Nuh frem midt på skærmen, så prøven kan ramme den */
let rul='';setInterval(()=>{const b=document.querySelector('#stories .sfilm[data-i="2"]');if(location.hash==='#historier'&&b&&!document.querySelector('#film')&&rul!=='ja'&&b.offsetHeight){rul='ja';b.scrollIntoView({block:'center'});send('rullet frem')}else if(location.hash!=='#historier')rul=''},1500);
/* 3D-øen på forsiden: hvor stort er dens lærred, når man skifter side? */
const oe=()=>{const c=document.querySelector('#heroc'),x=c&&c.width!==300&&c.getContext('webgl2');return{laerred:c?c.width+'x'+c.height+(x?' ('+x.drawingBufferWidth+'x'+x.drawingBufferHeight+(x.isContextLost()?' TABT':'')+')':''):''}};
addEventListener('hashchange',()=>setTimeout(()=>send('SIDE',{hash:location.hash,...oe()}),900));let set=0;setInterval(()=>{if(!set&&document.querySelector('.moon.live')){set=1;send('ØEN',oe())}},700);
/* hvad er åbent lige nu? Skrives ned, hver gang det ændrer sig */
let til0='';setInterval(()=>{const m=document.querySelector('#mod'),x={film:!!document.querySelector('#film'),vindue:!!(m&&m.classList.contains('on')),side:location.hash,tavs:typeof TAVS==='undefined'?false:!!TAVS.til,lyd:!AUD.paused},y=JSON.stringify(x);if(y!==til0){til0=y;send('TILSTAND',x)}},400);
/* ?v= ændrer én regel ad gangen, så man kan finde den, der står i vejen for strøget fra kanten */
const V={1:'.mod{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}',2:'.mb{overflow:hidden!important}',3:'.mod{touch-action:pan-y!important}.mb{touch-action:pan-y!important}',4:'body{overflow:visible!important}',5:'.mod{padding-left:0!important;padding-right:0!important}',6:'.mod{position:absolute!important;height:100vh}'}[new URLSearchParams(location.search).get('v')];
if(V){const c=document.createElement('style');c.textContent=V;document.head.append(c);send('ÆNDRET',{t:V})}
/* og dødsskriget, hvis telefonen lukker siden */
addEventListener('pagehide',()=>send('pagehide'))})();
