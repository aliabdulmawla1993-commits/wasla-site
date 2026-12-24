/* 2D-plan på et lærred: flyt, zoom og mål afstande. sc: {b:[x0,x1,z0,z1], lag:[{p:Path2D,fill,stroke,w}], snap:[[x,z]], marks:[[x,z,på]]} */
export function Plan(cv,o){const g=cv.getContext('2d');let sc=null,k=10,ox=0,oy=0,A=null,B=null,on=false,q=0;const dpr=()=>Math.min(devicePixelRatio||1,2),pts=new Map();let mv=0,pd=0;
 const W=(x,z)=>[x*k+ox,z*k+oy],I=(px,py)=>[(px-ox)/k,(py-oy)/k],ask=()=>{if(!q&&on)q=requestAnimationFrame(()=>{q=0;draw();});};
 function size(){const d=dpr(),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d);}}
 function fit(){if(!sc)return;const p=o.pad(),w=cv.clientWidth-p[1]-p[3],h=cv.clientHeight-p[0]-p[2],b=sc.b,bw=Math.max(1,b[1]-b[0]),bh=Math.max(1,b[3]-b[2]);k=Math.min(w/bw,h/bh)*.94;ox=p[3]+w/2-(b[0]+b[1])/2*k;oy=p[0]+h/2-(b[2]+b[3])/2*k;ask();}
 function draw(){size();const d=dpr();g.setTransform(d,0,0,d,0,0);g.fillStyle='#e9ecea';g.fillRect(0,0,cv.clientWidth,cv.clientHeight);if(!sc)return;g.setTransform(d*k,0,0,d*k,d*ox,d*oy);
  for(const l of sc.lag){if(l.fill){g.globalAlpha=l.a||1;g.fillStyle=l.fill;g.fill(l.p,l.r||'nonzero');g.globalAlpha=1;}if(l.stroke){g.strokeStyle=l.stroke;g.lineWidth=(l.w||1)/k;g.stroke(l.p);}}
  g.setTransform(d,0,0,d,0,0);g.font='700 14px Barlow,system-ui,sans-serif';
  for(const m of sc.marks||[]){const[x,y]=W(m[0],m[1]);g.beginPath();g.arc(x,y,k<6?4.5:7,0,7);g.fillStyle='rgba(255,45,85,.3)';g.fill();g.lineWidth=2;g.strokeStyle='#c4143a';g.stroke();}
  if(A){const a=W(...A);dot(a);if(B){const b=W(...B);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineWidth=2.5;g.strokeStyle='#1c2226';g.stroke();dot(b);tag((a[0]+b[0])/2,(a[1]+b[1])/2-18,o.m(Math.hypot(A[0]-B[0],A[1]-B[1])));}}
  /* målestok */
  const st=[.5,1,2,5,10,20,50,100].find(s=>s*k>70)||100,p=o.pad(),x1=cv.clientWidth-p[1]-8,y=cv.clientHeight-p[2]-10;g.strokeStyle='#1c2226';g.lineWidth=2;g.beginPath();g.moveTo(x1-st*k,y-6);g.lineTo(x1-st*k,y);g.lineTo(x1,y);g.lineTo(x1,y-6);g.stroke();g.fillStyle='#1c2226';g.textAlign='center';g.fillText(o.m(st,1),x1-st*k/2,y-9);}
 const dot=a=>{g.beginPath();g.arc(a[0],a[1],6,0,7);g.fillStyle='#ffd21f';g.fill();g.lineWidth=2.5;g.strokeStyle='#1c2226';g.stroke();};
 const tag=(x,y,s)=>{const w=g.measureText(s).width+18;g.fillStyle='#1c2226';g.beginPath();g.roundRect?g.roundRect(x-w/2,y-13,w,26,5):g.rect(x-w/2,y-13,w,26);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(s,x,y+5);};
 const zoom=(f,x,y)=>{const n=Math.min(400,Math.max(1.2,k*f));f=n/k;ox=x-(x-ox)*f;oy=y-(y-oy)*f;k=n;ask();};
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014),e.offsetX,e.offsetY);},{passive:false});
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size===1)mv=0;else{mv=99;const[a,b]=[...pts.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1]);}});
 cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.offsetX-p[0],dy=e.offsetY-p[1];pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size===1){mv+=Math.hypot(dx,dy);if(mv>5){ox+=dx;oy+=dy;ask();}}else{const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);ox+=dx/2;oy+=dy/2;if(pd)zoom(d/pd,(a[0]+b[0])/2,(a[1]+b[1])/2);pd=d;}});
 const end=e=>{if(!pts.delete(e.pointerId))return;if(e.type==='pointerup'&&mv<=5&&sc)tap(e.offsetX,e.offsetY);};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 function tap(x,y){let p=I(x,y),best=14/k;for(const s of sc.snap||[]){const d=Math.hypot(s[0]-I(x,y)[0],s[1]-I(x,y)[1]);if(d<best){best=d;p=s;}}if(!A||B){A=p;B=null;}else B=p;ask();o.tap&&o.tap(A,B);}
 new ResizeObserver(()=>ask()).observe(cv);
 return{set(s,keep){sc=s;A=B=null;if(!keep)fit();ask();},show(v){on=v;cv.hidden=!v;if(v)ask();},fit,draw,get A(){return A;},get B(){return B;},W,at(x,z,z2){k=z2||k;const p=o.pad();ox=p[3]+(cv.clientWidth-p[1]-p[3])/2-x*k;oy=p[0]+(cv.clientHeight-p[0]-p[2])/2-z*k;ask();}};}
