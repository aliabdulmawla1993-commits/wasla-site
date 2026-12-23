/* Wasla fxamb: levende stemning i hero'en – hver branche sin egen.
   <script src="/fxamb.js" data-amb="embers" defer></script> */
(function(){
  var me=document.currentScript,T=me&&me.getAttribute('data-amb');if(!T)return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var hero=document.querySelector('.hero');if(!hero)return;
  var st=document.createElement('style');
  st.textContent='.hero{position:relative;isolation:isolate}.hero>.wrap{position:relative;z-index:2}.ambc{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}';
  document.head.appendChild(st);
  var c=document.createElement('canvas');c.className='ambc';c.setAttribute('aria-hidden','true');
  var bg=hero.querySelector('.bgp');bg&&bg.nextSibling?hero.insertBefore(c,bg.nextSibling):hero.insertBefore(c,hero.firstChild);
  var x=c.getContext('2d'),W=0,H=0,mob=innerWidth<700,dpr=mob?1:Math.min(1.5,window.devicePixelRatio||1),gap=mob?48:30;
  var cs=getComputedStyle(document.body),AC=(cs.getPropertyValue('--ac')||'#c84').trim()||'#c84';
  var hs=getComputedStyle(hero),TX=hs.color||'#222';
  function rgb(col){var d=document.createElement('i');d.style.color=col;document.body.appendChild(d);var v=getComputedStyle(d).color;d.remove();var m=v.match(/\d+(\.\d+)?/g)||[0,0,0];return [+m[0],+m[1],+m[2]]}
  var ac=rgb(AC),tx=rgb(TX),light=(tx[0]+tx[1]+tx[2])/3>140; /* lys tekst = mørk baggrund */
  function col(a,c2){c2=c2||ac;return 'rgba('+c2[0]+','+c2[1]+','+c2[2]+','+a+')'}
  var R=Math.random,P=[],t0=performance.now(),mx=-1,my=-1;
  function size(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
  var N={embers:46,steam:16,snow:70,flour:50,bubbles:34,fizz:60,soap:16,sparkle:28,bokeh:16,speed:22,road:1,blueprint:1,eq:1,petals:22,thread:5,grid:1,strands:18}[T]||30;
  if(mob)N=Math.ceil(N*.55);
  function mk(init){var p={x:R()*W,y:init?R()*H:H+20,s:R(),a:0,l:0,m:300+R()*500,v:R()};
    if(T==='snow'||T==='flour'||T==='petals'||T==='strands')p.y=init?R()*H:-20;
    if(T==='speed')p.y=R()*H,p.x=init?R()*W:-200;
    return p}
  function reset(){P=[];for(var i=0;i<N;i++)P.push(mk(true))}
  /* glød tegnes én gang og genbruges (skygger pr. gnist var det dyreste på siden) */
  var SP={};function dot(k,stops){if(SP[k])return SP[k];var s=document.createElement('canvas');s.width=s.height=64;var q=s.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);stops.forEach(function(v){g.addColorStop(v[0],v[1])});q.fillStyle=g;q.fillRect(0,0,64,64);return SP[k]=s}
  function put(s,px,py,r,a){x.globalAlpha=a<0?0:a>1?1:a;x.drawImage(s,px-r,py-r,r*2,r*2);x.globalAlpha=1}
  var draw={
    embers:function(p,k,dt){p.y-=(.4+p.s*1.1)*dt;p.x+=Math.sin(k/700+p.v*9)*.4*dt;var a=Math.min(1,(H-p.y)/120)*(1-Math.max(0,(H*.25-p.y)/(H*.25)));
      var r=.8+p.s*1.8;var h=p.v*3|0,G=120+h*45;put(dot('e'+h,[[0,'rgba(255,'+G+',40,1)'],[.22,'rgba(255,'+G+',40,1)'],[.3,'rgba(255,140,40,.42)'],[1,'rgba(255,140,40,0)']]),p.x,p.y,r*4,a*.85);return p.y>-10},
    steam:function(p,k,dt){p.y-=(.25+p.s*.35)*dt;p.x+=Math.sin(k/1500+p.v*6)*.35*dt;var a=Math.sin(Math.min(1,(H-p.y)/H)*Math.PI)*.10;var r=40+p.s*70+(H-p.y)*.12;
      var c3=light?[255,255,255]:tx;put(dot('s',[[0,col(1,c3)],[1,col(0,c3)]]),p.x,p.y,r,a);return p.y>-150},
    snow:function(p,k,dt){p.y+=(.35+p.s*.9)*dt;p.x+=Math.sin(k/900+p.v*7)*.5*dt;x.fillStyle=col(.35+p.s*.5,light?[255,255,255]:[200,215,230]);x.beginPath();x.arc(p.x,p.y,.8+p.s*2.4,0,7);x.fill();return p.y<H+10},
    flour:function(p,k,dt){p.y+=(.12+p.s*.3)*dt;p.x+=Math.sin(k/1300+p.v*8)*.3*dt;x.fillStyle=col(.18+p.s*.3,light?[255,250,240]:[150,130,110]);x.beginPath();x.arc(p.x,p.y,.6+p.s*1.6,0,7);x.fill();return p.y<H+10},
    bubbles:function(p,k,dt){p.y-=(.5+p.s*1.2)*dt;p.x+=Math.sin(k/500+p.v*9)*.5*dt;var r=2+p.s*7;x.strokeStyle=col(.45,light?[255,255,255]:ac);x.lineWidth=1;x.beginPath();x.arc(p.x,p.y,r,0,7);x.stroke();x.fillStyle=col(.5,[255,255,255]);x.beginPath();x.arc(p.x-r*.35,p.y-r*.35,r*.22,0,7);x.fill();return p.y>-20},
    fizz:function(p,k,dt){p.y-=(1.2+p.s*2.2)*dt;p.x+=Math.sin(k/200+p.v*9)*.3*dt;x.fillStyle=col(.55,light?[255,255,255]:ac);x.beginPath();x.arc(p.x,p.y,.8+p.s*1.8,0,7);x.fill();return p.y>-10},
    soap:function(p,k,dt){p.y-=(.25+p.s*.5)*dt;p.x+=Math.sin(k/1100+p.v*6)*.6*dt;var r=10+p.s*22,h=(k/20+p.v*360)%360;x.lineWidth=1.4;x.strokeStyle='hsla('+h+',80%,70%,.55)';x.beginPath();x.arc(p.x,p.y,r,0,7);x.stroke();x.strokeStyle='hsla('+((h+120)%360)+',80%,75%,.35)';x.beginPath();x.arc(p.x,p.y,r-2,3.6,5.2);x.stroke();return p.y>-40},
    sparkle:function(p,k,dt){p.l+=dt;var f=Math.sin(p.l/p.m*Math.PI);if(p.l>p.m){Object.assign(p,mk(true));p.l=0;return true}var r=(2+p.s*5)*f;
      x.save();x.translate(p.x,p.y);x.rotate(p.v*3);x.fillStyle=col(.9*f,light?[255,245,220]:[201,162,74]);x.beginPath();x.moveTo(0,-r*2.2);x.quadraticCurveTo(0,0,r*2.2,0);x.quadraticCurveTo(0,0,0,r*2.2);x.quadraticCurveTo(0,0,-r*2.2,0);x.quadraticCurveTo(0,0,0,-r*2.2);x.fill();x.restore();return true},
    bokeh:function(p,k,dt){p.y-=(.08+p.s*.15)*dt;p.x+=Math.sin(k/2500+p.v*6)*.25*dt;var r=18+p.s*46,a=.06+.06*Math.sin(k/1400+p.v*9);put(dot('b',[[0,col(1)],[.7,col(.62)],[1,col(0)]]),p.x,p.y,r,a*1.6);return p.y>-80},
    speed:function(p,k,dt){p.x+=(6+p.s*10)*dt;var L=60+p.s*160;var g=x.createLinearGradient(p.x-L,0,p.x,0);g.addColorStop(0,col(0));g.addColorStop(1,col(.35+p.s*.3));x.strokeStyle=g;x.lineWidth=1+p.s*1.5;x.beginPath();x.moveTo(p.x-L,p.y);x.lineTo(p.x,p.y);x.stroke();return p.x<W+L},
    petals:function(p,k,dt){p.y+=(.3+p.s*.6)*dt;p.x+=(Math.sin(k/800+p.v*7)*.8+.3)*dt;x.save();x.translate(p.x,p.y);x.rotate(k/900+p.v*6);x.fillStyle=col(.35+p.s*.35);x.beginPath();x.ellipse(0,0,3+p.s*4,1.6+p.s*2,0,0,7);x.fill();x.restore();return p.y<H+10},
    strands:function(p,k,dt){p.y+=(.25+p.s*.5)*dt;p.x+=Math.sin(k/700+p.v*8)*.6*dt;x.save();x.translate(p.x,p.y);x.rotate(Math.sin(k/600+p.v*5)*.8);x.strokeStyle=col(.35,light?[255,255,255]:tx);x.lineWidth=.8;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(6+p.s*6,8,0,16+p.s*14);x.stroke();x.restore();return p.y<H+20},
    thread:function(p,k,dt){var y0=H*(.2+p.v*.7);x.strokeStyle=col(.22+p.s*.2);x.lineWidth=1;x.setLineDash([6,6]);x.lineDashOffset=-k/40*(p.s+.5);x.beginPath();for(var i=0;i<=W;i+=12){var y=y0+Math.sin(i/(140+p.s*120)+k/2200+p.v*9)*(22+p.s*30);i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke();x.setLineDash([]);return true},
    road:function(p,k){var y=H-26,o=(k/6)%60;x.fillStyle=col(.5,light?[255,255,255]:tx);for(var i=-60+o;i<W;i+=60)x.fillRect(i,y,30,4);var cx=((k/12)%(W+200))-100;x.fillStyle=col(.18,[255,230,140]);x.beginPath();x.moveTo(cx,y-8);x.lineTo(cx+180,y-34);x.lineTo(cx+180,y+18);x.fill();return true},
    blueprint:function(p,k){var s=48,a=.07;x.strokeStyle=col(a,light?[255,255,255]:tx);x.lineWidth=1;var pr=Math.min(1,(k-t0)/2600);
      for(var i=0;i<W;i+=s){x.beginPath();x.moveTo(i,0);x.lineTo(i,H*pr);x.stroke()}for(var j=0;j<H;j+=s){x.beginPath();x.moveTo(0,j);x.lineTo(W*pr,j);x.stroke()}
      if(mx>=0){x.strokeStyle=col(.35);x.setLineDash([4,6]);x.beginPath();x.moveTo(mx,0);x.lineTo(mx,H);x.moveTo(0,my);x.lineTo(W,my);x.stroke();x.setLineDash([]);x.fillStyle=col(.7);x.font='11px ui-monospace,monospace';x.fillText(Math.round(mx/s*1.2*10)/10+' m × '+Math.round(my/s*1.2*10)/10+' m',mx+8,my-8)}return true},
    eq:function(p,k){var n=mob?28:56,bw=W/n,base=H;for(var i=0;i<n;i++){var v=(Math.sin(k/260+i*.55)+Math.sin(k/410+i*1.3)+Math.sin(k/170+i*.27))/3;var h=(.06+.07*Math.abs(v))*H*(mx>=0?1+Math.max(0,1-Math.abs(mx-i*bw)/160):1);x.fillStyle=col(.09);x.fillRect(i*bw+1,base-h,bw-2,h)}return true},
    grid:function(p,k){var s=34;for(var i=s/2;i<W;i+=s)for(var j=s/2;j<H;j+=s){var d=mx<0?999:Math.hypot(i-mx,j-my),f=Math.max(0,1-d/180);x.fillStyle=col(.12+f*.6,f>.05?ac:(light?[255,255,255]:tx));x.beginPath();x.arc(i+(mx<0?0:(i-mx)*f*.12),j+(mx<0?0:(j-my)*f*.12),1.2+f*2.4,0,7);x.fill()}return true}
  }[T];
  if(!draw)return;
  size();reset();addEventListener('resize',function(){size();reset()});
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top},{passive:true});
  hero.addEventListener('pointerleave',function(){mx=my=-1});
  var vis=true,last=performance.now(),raf=0;
  new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}}).observe(hero);
  function loop(k){raf=0;if(!vis||document.hidden)return;if(k-last<gap-4){raf=requestAnimationFrame(loop);return}var dt=Math.min(6,(k-last)/16.7);last=k;x.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){if(!draw(P[i],k,dt))P[i]=mk(false)}raf=requestAnimationFrame(loop)}
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&vis&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}});
  raf=requestAnimationFrame(loop);
})();
