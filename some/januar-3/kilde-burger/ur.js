// styret ur: siden kører normalt, til __frys() kaldes; derefter flytter __trin(ms) tiden
(()=>{ const pn=performance.now.bind(performance), dn=Date.now, raf=window.requestAnimationFrame.bind(window), st=window.setTimeout.bind(window); let fast=false,T=0,D=0,ko=[],id=1,tid=[]; try{localStorage.setItem('wasla-consent','no')}catch(e){}
performance.now=()=>fast?T:pn(); Date.now=()=>fast?D:dn();
window.requestAnimationFrame=f=>{ if(!fast) return raf(t=>{ if(fast){ko.push([id++,f]);return;} f(t); }); ko.push([id,f]); return id++; };
const caf=window.cancelAnimationFrame.bind(window); window.cancelAnimationFrame=i=>{ko=ko.filter(q=>q[0]!==i);caf(i);};
window.__frys=()=>{ T=pn(); D=dn(); fast=true; document.getAnimations().forEach(a=>{ if(a.timeline&&a.timeline.constructor.name==='DocumentTimeline'){ a.__s=a.currentTime; a.pause(); } }); window.__T0=T; };
window.__trin=ms=>{ T=window.__T0+ms; document.getAnimations().forEach(a=>{ if(a.timeline&&a.timeline.constructor.name==='DocumentTimeline'){ if(a.__s===undefined){a.__s=(a.currentTime||0)-ms; a.pause();} const e=a.effect.getComputedTiming(); const v=a.__s+ms; a.currentTime=(e.endTime===Infinity)?v:Math.min(v,e.endTime); } }); const k=ko; ko=[]; for(const [,f] of k){ try{f(T)}catch(e){} } };
})();
