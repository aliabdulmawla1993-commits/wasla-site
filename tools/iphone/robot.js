(()=>{const L=(h,x)=>{try{fetch('/__log',{method:'POST',body:JSON.stringify({h,side:location.pathname,...x}),keepalive:true}).catch(()=>{});}catch(e){}};
addEventListener('error',e=>{if(e.message)L('FEJL',{t:String(e.message).slice(0,300),l:(e.filename||'').split('/').pop()+':'+e.lineno});else if(e.target&&(e.target.src||e.target.href))L('FEJL',{t:'kunne ikke hente '+(e.target.src||e.target.href)});},true);
addEventListener('unhandledrejection',e=>L('FEJL',{t:'afvist '+String(e.reason&&(e.reason.message||e.reason)).slice(0,300)}));
for(const n of ['error','warn']){const o=console[n];console[n]=(...a)=>{L('KONSOL '+n,{t:a.map(x=>x&&x.message||String(x)).join(' ').slice(0,300)});o.apply(console,a);};}
document.addEventListener('webglcontextlost',()=>L('WEBGL TABT',{}),true);
let n=0,t0=performance.now();window.__fps=0;const f=()=>{n++;requestAnimationFrame(f);};requestAnimationFrame(f);setInterval(()=>{const t=performance.now();window.__fps=Math.round(n*10000/(t-t0))/10;n=0;t0=t;},2000);
let sidst=0;const poll=async()=>{try{const o=JSON.parse(await(await fetch('/__opg',{cache:'no-store'})).text()||'{}');if(o.nr&&o.nr!==sidst&&(!o.side||location.pathname.includes(o.side))){sidst=o.nr;let v;try{v=await(0,eval)('(async()=>{'+o.js+'\n})()');}catch(e){v='FEJL '+e.message;}await fetch('/__svar',{method:'POST',body:JSON.stringify({nr:o.nr,v:typeof v==='string'?v:JSON.stringify(v===undefined?null:v)})});}}catch(e){}setTimeout(poll,250);};poll();
L('åben',{ua:navigator.userAgent,iw:innerWidth,ih:innerHeight,dpr:devicePixelRatio});})();
