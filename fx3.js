/* Wasla fx3 – levende baggrund, 3D-tilt, lys og dybde. Slås fra ved "reducer bevægelse". */
(function(){
var d=document,w=window,B=d.body;
if(w.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var fine=w.matchMedia('(hover: hover) and (pointer: fine)').matches;
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
function hex(c){c=(c||'').trim();var m=c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(m){var h=m[1];if(h.length===3)h=h.replace(/./g,'$&$&');return[parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255]}
  m=c.match(/rgba?\(([^)]+)\)/);if(m){var p=m[1].split(',');return[p[0]/255,p[1]/255,p[2]/255]}return[.2,.35,.3]}
var cs=getComputedStyle(B),AC=hex(cs.getPropertyValue('--ac')),BG=hex(cs.backgroundColor);
B.classList.add('fx3');

/* 1. Levende baggrund i hero (WebGL, lav opløsning, pauser uden for skærmen) */
var hero=d.querySelector('.hero');
if(hero&&!hero.classList.contains('hx-full')){
  var cv=d.createElement('canvas');cv.className='fx3-bg';cv.setAttribute('aria-hidden','true');hero.insertBefore(cv,hero.firstChild);
  var gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false});
  if(gl){
    var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var fs='precision mediump float;uniform vec2 r;uniform float t;uniform vec3 a;uniform vec3 b;uniform vec2 m;'+
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
    'float fb(vec2 p){float v=0.,s=.5;for(int i=0;i<4;i++){v+=s*n(p);p*=2.03;s*=.5;}return v;}'+
    'void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=u*vec2(r.x/r.y,1.)*1.6;'+
    'float k=fb(q+vec2(t*.05,-t*.03)+fb(q*1.3-t*.04));'+
    'float g=smoothstep(.35,.9,k);float d=length(u-m);'+
    'float glow=.55*exp(-d*d*6.);'+
    'vec3 c=mix(b,a,clamp(g*.55+glow,0.,1.));'+
    'float al=clamp(g*.5+glow*.6,0.,.72);gl_FragColor=vec4(c,al);}';
    function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
    var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
    if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
      gl.useProgram(pr);var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
      var ur=gl.getUniformLocation(pr,'r'),ut=gl.getUniformLocation(pr,'t'),um=gl.getUniformLocation(pr,'m');
      gl.uniform3fv(gl.getUniformLocation(pr,'a'),AC);gl.uniform3fv(gl.getUniformLocation(pr,'b'),BG);
      gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      var mx=.75,my=.6,tx=.75,ty=.6,vis=true,last=0,t0=performance.now();
      function size(){var s=.25,W=Math.max(1,hero.clientWidth*s|0),H=Math.max(1,hero.clientHeight*s|0);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H);gl.uniform2f(ur,W,H)}}
      size();w.addEventListener('resize',size);
      if(fine)hero.addEventListener('pointermove',function(e){var b=hero.getBoundingClientRect();tx=(e.clientX-b.left)/b.width;ty=1-(e.clientY-b.top)/b.height});
      if('IntersectionObserver' in w)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)requestAnimationFrame(f)}).observe(hero);
      function f(now){if(!vis||d.hidden)return;requestAnimationFrame(f);if(now-last<(fine?40:80))return;last=now;
        mx+=(tx-mx)*.06;my+=(ty-my)*.06;if(!fine){tx=.5+.3*Math.sin(now/3200);ty=.55+.2*Math.cos(now/4100)}
        gl.uniform1f(ut,(now-t0)/1000);gl.uniform2f(um,mx,my);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)}
      d.addEventListener('visibilitychange',function(){if(!d.hidden&&vis)requestAnimationFrame(f)});
      requestAnimationFrame(f);cv.classList.add('on');
    }
  }
}

/* 1b. Fuldskærms-hero: langsom kamerabevægelse og lys der følger musen */
if(hero&&hero.classList.contains('hx-full')){hero.classList.add('fx3-full');var sw=d.createElement('i');sw.className='fx3-sweep';sw.setAttribute('aria-hidden','true');hero.appendChild(sw);
  if(fine)hero.addEventListener('pointermove',function(e){var b=hero.getBoundingClientRect();hero.style.setProperty('--hx',((e.clientX-b.left)/b.width*100)+'%');hero.style.setProperty('--hy',((e.clientY-b.top)/b.height*100)+'%')})}

/* 2. 3D-tilt med lysrefleks på fotos og bento-felter */
var tilt=$$('.hero .photo, .bt, .cards a, .gal .photo, .about .info');
tilt.forEach(function(el){
  el.classList.add('fx3-t');var gl2=d.createElement('i');gl2.className='fx3-glare';gl2.setAttribute('aria-hidden','true');el.appendChild(gl2);
  if(!fine)return;
  var raf=0,rx=0,ry=0;
  el.addEventListener('pointermove',function(e){var b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
    rx=(.5-y)*8;ry=(x-.5)*10;el.style.setProperty('--gx',(x*100)+'%');el.style.setProperty('--gy',(y*100)+'%');
    if(!raf)raf=requestAnimationFrame(function(){raf=0;el.style.transform='perspective(900px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateZ(0)'})});
  el.addEventListener('pointerenter',function(){el.classList.add('fx3-on')});
  el.addEventListener('pointerleave',function(){el.classList.remove('fx3-on');el.style.transform=''});
});

/* 3. Dybde ved scroll: sektioner vipper ind, hero-foto i lag */
var secs=$$('main .sec');
secs.forEach(function(s){s.classList.add('fx3-s')});
if('IntersectionObserver' in w){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('fx3-in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px 8% 0px'});secs.forEach(function(s){io.observe(s)})}
else secs.forEach(function(s){s.classList.add('fx3-in')});
var hp=d.querySelector('.hero .photo img, .hero.hx-full img'),tk=0;
if(hp)w.addEventListener('scroll',function(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;var y=Math.min(w.scrollY,900);hp.style.setProperty('--fx3y',(y*.12)+'px')})},{passive:true});

/* 4. Magnetiske knapper og lys der følger musen */
if(fine){
  $$('.btn').forEach(function(b){b.classList.add('fx3-m');
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.18)+'px '+((e.clientY-r.top-r.height/2)*.3)+'px'});
    b.addEventListener('pointerleave',function(){b.style.translate=''})});
  var spot=d.createElement('div');spot.className='fx3-spot';spot.setAttribute('aria-hidden','true');B.appendChild(spot);
  var sx=0,sy=0,qx=0,qy=0,run=false;
  w.addEventListener('pointermove',function(e){qx=e.clientX;qy=e.clientY;if(!run){run=true;requestAnimationFrame(loop)}},{passive:true});
  function loop(){sx+=(qx-sx)*.18;sy+=(qy-sy)*.18;spot.style.transform='translate('+(sx-200)+'px,'+(sy-200)+'px)';if(Math.abs(qx-sx)+Math.abs(qy-sy)>.5)requestAnimationFrame(loop);else run=false}
}
})();
