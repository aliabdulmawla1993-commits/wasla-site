/* Wasla fxpx: pixel-afsløring af billeder, glimmerstøv og lysende pille.
   Brug: <script src="/fxpx.js" data-px="css-selector for billeder" data-dust="selector" data-glow="selector" defer></script> */
(function(){
  var me=document.currentScript;if(!me)return;
  var cfg={px:me.getAttribute('data-px'),dust:me.getAttribute('data-dust'),glow:me.getAttribute('data-glow')};
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var st=document.createElement('style');
  st.textContent='.pxc{position:absolute;pointer-events:none;z-index:2;transition:opacity .2s ease}'+
  '.pxglow{position:relative;isolation:isolate}.pxglow:before{content:"";position:absolute;inset:-6px;border-radius:inherit;z-index:-1;background:radial-gradient(60% 90% at 50% 100%,rgba(142,240,196,.55),rgba(142,240,196,0) 70%);filter:blur(10px);opacity:.55;animation:pxg 3.2s ease-in-out infinite}'+
  '.pxglow:after{content:"";position:absolute;inset:-1px;border-radius:inherit;z-index:-1;box-shadow:0 0 0 1px rgba(142,240,196,.45),0 0 22px rgba(142,240,196,.35);opacity:.8}'+
  '@keyframes pxg{50%{opacity:1;transform:scale(1.04)}}'+
  '#pxdust{position:fixed;inset:0;pointer-events:none;z-index:60}';
  document.head.appendChild(st);

  /* ---------- 1. pixel-afsløring ---------- */
  function cover(img,w,h){var iw=img.naturalWidth,ih=img.naturalHeight;if(!iw||!ih)return null;var s=Math.max(w/iw,h/ih),sw=w/s,sh=h/s;
    var pos=(getComputedStyle(img).objectPosition||'50% 50%').split(' '),px=parseFloat(pos[0])/100,py=parseFloat(pos[1]||'50%')/100;if(isNaN(px))px=.5;if(isNaN(py))py=.5;
    return [(iw-sw)*px,(ih-sh)*py,sw,sh]}
  var ko=[],kt=0;function naeste(){kt=0;var g=ko.shift();if(g)g();if(ko.length)kt=requestAnimationFrame(naeste)}
  function reveal(img){
    if(img.__px)return;img.__px=1;
    var go=function(){
      var par=img.parentElement;if(!par)return;var w=img.offsetWidth,h=img.offsetHeight;if(w<40||h<40)return;
      var src=cover(img,w,h);if(!src)return;
      if(getComputedStyle(par).position==='static')par.style.position='relative';
      var dpr=1,c=document.createElement('canvas');c.className='pxc';c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);
      c.style.cssText='left:'+img.offsetLeft+'px;top:'+img.offsetTop+'px;width:'+w+'px;height:'+h+'px;border-radius:'+getComputedStyle(img).borderRadius;
      par.appendChild(c);var x=c.getContext('2d'),o=document.createElement('canvas'),ox=o.getContext('2d');
      var steps=[40,18,8],i=0,W=c.width,H=c.height;
      var draw=function(){
        var b=steps[i]*dpr,cw=Math.max(1,Math.round(W/b)),ch=Math.max(1,Math.round(H/b));o.width=cw;o.height=ch;
        try{ox.drawImage(img,src[0],src[1],src[2],src[3],0,0,cw,ch)}catch(e){c.remove();return}
        x.imageSmoothingEnabled=false;x.clearRect(0,0,W,H);x.drawImage(o,0,0,cw,ch,0,0,W,H);
        /* små glitch-striber som i en digital overgang */
        if(i<steps.length-2){for(var k=0;k<3;k++){var sy=Math.floor(Math.random()*ch)*b,sh=b*(1+Math.floor(Math.random()*2)),dx=(Math.random()-.5)*b*3;x.drawImage(c,0,sy,W,sh,dx,sy,W,sh)}}
        i++;if(i<steps.length)setTimeout(draw,55);else{c.style.opacity='0';setTimeout(function(){c.remove()},220)}
      };draw();
    };
    /* billedet pakkes ud i baggrunden, og der afsløres højst ét pr. billedopdatering, så rulningen ikke hakker */
    var klar=function(){(img.decode?img.decode():Promise.resolve()).then(function(){ko.push(go);if(!kt)kt=requestAnimationFrame(naeste)},function(){})};
    if(img.complete&&img.naturalWidth)klar();else img.addEventListener('load',klar,{once:true});
  }
  if(cfg.px&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);var im=e.target;if(im.loading==='lazy')im.loading='eager';reveal(im)}})},{threshold:.05});
    var seen=function(){document.querySelectorAll(cfg.px).forEach(function(im){if(!im.__pxo){im.__pxo=1;io.observe(im)}})};
    seen();setTimeout(seen,1500);
  }

  /* ---------- 2. glimmerstøv ---------- */
  if(cfg.dust&&!('ontouchstart' in window&&!matchMedia('(pointer:fine)').matches)){
    var cv=null,cx,P=[],raf=0,dpr2=Math.min(2,window.devicePixelRatio||1);
    var size=function(){cv.width=innerWidth*dpr2;cv.height=innerHeight*dpr2};
    var tick=function(){cx.clearRect(0,0,cv.width,cv.height);for(var i=P.length-1;i>=0;i--){var p=P[i];p.x+=p.vx;p.y+=p.vy;p.vy-=.012;p.vx*=.985;p.l-=1;
        if(p.l<=0){P.splice(i,1);continue}var a=p.l/p.m;cx.globalAlpha=a*.9;cx.fillStyle=p.c;cx.fillRect(p.x*dpr2,p.y*dpr2,p.s*dpr2,p.s*dpr2)}
      cx.globalAlpha=1;raf=P.length?requestAnimationFrame(tick):0};
    var spawn=function(X,Y,n){if(!cv){cv=document.createElement('canvas');cv.id='pxdust';document.body.appendChild(cv);cx=cv.getContext('2d');size();addEventListener('resize',size)}
      for(var k=0;k<n;k++){var m=40+Math.random()*50;P.push({x:X+(Math.random()-.5)*14,y:Y+(Math.random()-.5)*14,vx:(Math.random()-.5)*1.4,vy:(Math.random()-.3)*1.1,s:Math.random()<.2?2.5:1.5,l:m,m:m,c:Math.random()<.65?'#8ef0c4':'#ffffff'})}
      if(P.length>260)P.splice(0,P.length-260);if(!raf)raf=requestAnimationFrame(tick)};
    var last=0;
    document.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var t=e.target.closest&&e.target.closest(cfg.dust);if(!t)return;var n=performance.now();if(n-last<28)return;last=n;spawn(e.clientX,e.clientY,2)},{passive:true});
    document.addEventListener('pointerdown',function(e){var t=e.target.closest&&e.target.closest(cfg.dust);if(t)spawn(e.clientX,e.clientY,18)},{passive:true});
  }

  /* ---------- 3. lysende pille ---------- */
  if(cfg.glow)document.querySelectorAll(cfg.glow).forEach(function(el){el.classList.add('pxglow')});
})();
