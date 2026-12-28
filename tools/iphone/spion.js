// skriver ned, hvad siden gør: lyd, skærm, låse og tryk. Kun til prøven
(()=>{const t0=Date.now(),id=Math.random().toString(36).slice(2,6),app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,W={bedt:0,holdt:0,sluppet:0,fejl:''};
const send=(h,x)=>{try{fetch('/__log',{method:'POST',keepalive:true,body:JSON.stringify({id,h,sek:+((Date.now()-t0)/1e3).toFixed(1),skjult:document.hidden,app,k:window.NF?NF.k:null,tid:+AUD.currentTime.toFixed(1),pause:AUD.paused,spor:AUD.src.slice(0,4)==='blob',...x})}).catch(()=>{})}catch(e){}};
send('åben',{ua:navigator.userAgent,sikker:isSecureContext,bred:innerWidth,hoej:innerHeight,laasFindes:!!navigator.wakeLock,sw:!!navigator.serviceWorker});
let sidst=0;AUD.addEventListener('timeupdate',()=>{if(Date.now()-sidst>2900){sidst=Date.now();send('tid')}});
['play','pause','ended','error'].forEach(h=>AUD.addEventListener(h,()=>send(h)));
document.addEventListener('visibilitychange',()=>send(document.hidden?'SKJULT':'SYNLIG',{laas:{...W}}));
['pointerdown','click'].forEach(h=>document.addEventListener(h,e=>send(h,{paa:String(e.target.className||e.target.tagName).slice(0,40),x:Math.round(e.clientX),y:Math.round(e.clientY)}),true));
addEventListener('error',e=>send('KODEFEJL',{t:String(e.message).slice(0,200)}));addEventListener('unhandledrejection',e=>send('AFVIST',{t:String(e.reason).slice(0,200)}));
try{const P=WakeLock.prototype,o=P.request;P.request=function(t){W.bedt++;return o.call(this,t).then(l=>{W.holdt++;send('skærmlås holdt');l.addEventListener('release',()=>{W.sluppet++;send('skærmlås sluppet')});return l},e=>{W.fejl=String(e);send('skærmlås AFVIST',{t:W.fejl});throw e})}}catch(e){}
/* rul filmen om Nuh frem midt på skærmen, så prøven kan ramme den */
let rul='';setInterval(()=>{const b=document.querySelector('#stories .sfilm[data-i="2"]');if(location.hash==='#historier'&&b&&!document.querySelector('#film')&&rul!=='ja'&&b.offsetHeight){rul='ja';b.scrollIntoView({block:'center'});send('rullet frem')}else if(location.hash!=='#historier')rul=''},1500);
/* og dødsskriget, hvis telefonen lukker siden */
addEventListener('pagehide',()=>send('pagehide'))})();
