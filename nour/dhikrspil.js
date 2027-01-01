/* Otte dhikr-spil, hvert med sin egen bevægelse (det niende, hoppet, ligger i dhikr.js).
   Fælles regler: ingen tid, ingen minuspoint, intet kan tabes. Hver handling = én gang ordene. Ingen ansigter, ingen øjne. Verdenerne er fantasi. */
import {T,K,G,m,mat,env,glow,dots,rng,sph,cyl,cone,ico,box,tor,starGeo,fuse,LINE} from './kit.js?v=9';
const PI=Math.PI,TAU=PI*2,lerp=(a,b,t)=>a+(b-a)*t,kl=x=>Math.max(0,Math.min(1,x)),bl=x=>x*x*(3-2*x),V3=(x,y,z)=>new T.Vector3(x,y,z),fj=x=>1-Math.pow(1-x,3),hopp=x=>{const e=kl(x);return fj(e)+Math.sin(e*PI)*.18};
const F=g=>{const x=fuse(g);x.children.filter(c=>c.isLight).forEach(c=>x.remove(c));return x};
const tom=g=>{g.traverse(o=>{o.isLight&&(o.visible=false)});return g};

/* ---------- fælles scene ---------- */
class Spil{
 constructor(cv,w,id,maal,n,fig,ren,X){Object.assign(this,{w,id,maal,n,cv,X,r:ren,t:0,ord:0});env.night=!!w.nat;env.still=false;const r=ren;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.LinearToneMapping;r.toneMappingExposure=.9;this.pr=Math.min(devicePixelRatio||1,1.75);
  const s=this.s=new T.Scene();this.cam=new T.PerspectiveCamera(46,1,.1,170);this.sky=X.skySh();s.add(this.sky);s.fog=new T.Fog('#fff',22,64);this.hem=new T.HemisphereLight('#fff','#8a7a90',1);this.sol=new T.DirectionalLight('#fff',2);this.sol.castShadow=true;this.sol.shadow.mapSize.set(1024,1024);Object.assign(this.sol.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:60});this.sol.shadow.bias=-.002;this.sol.position.set(7,15,9);s.add(this.hem,this.sol,this.sol.target);
  this.jm=new T.MeshToonMaterial({color:'#fff',gradientMap:mat('#ffffff').gradientMap});this.c=new T.Color();this.p=n/maal;this.pf=[];this.fig=fig;this.kig=V3(0,1,0);this.sted=V3(0,5,10);
  if(w.nat){const q=rng(4);s.add(this.him=dots(260,()=>{const a=q()*TAU,h=.05+q()*1.2;return[Math.cos(a)*Math.cos(h)*68,Math.sin(h)*68,Math.sin(a)*Math.cos(h)*68]},'#fff4d0',.9,.9))}
  this.stil();this.byg();this.size();this.frame(0);this.ro=new ResizeObserver(()=>this.size());this.ro.observe(cv);this.run=true;let l=performance.now();const loop=q=>{if(!this.run)return;if(q-l<10){requestAnimationFrame(loop);return}const e=(q-l)/1000,d=Math.min(.05,e);l=q;if(!document.hidden)this.frame(d,Math.min(.3,e));requestAnimationFrame(loop)};requestAnimationFrame(loop)}
 jord(y=0,st=130){const g=new T.PlaneGeometry(st,st);g.rotateX(-PI/2);const x=new T.Mesh(g,this.jm);x.position.y=y;x.receiveShadow=true;this.s.add(x);return x}
 size(){const w=this.cv.clientWidth,h=this.cv.clientHeight;if(!w||!h)return;this.r.setPixelRatio(this.pr);this.r.setSize(w,h,false);this.cam.aspect=w/h;this.hoej=w<h;this.cam.fov=this.hoej?52:40;this.cam.updateProjectionMatrix();LINE.uniforms.asp.value=w/h;LINE.uniforms.w.value=w<h?.0032:.0042;this.kam&&this.kam();if(this.klar)this.r.render(this.s,this.cam)}
 stil(){const A=this.w.a,B=this.w.b,q=this.q=bl(kl(this.p)),c=(k,o)=>o.set(A[k]).lerp(this.c.set(B[k]),q),u=this.sky.material.uniforms;c('top',u.a.value);c('mid',u.b.value);c('bot',u.c.value);c('fog',this.s.fog.color);c('jord',this.jm.color);c('sol',this.sol.color);this.sol.intensity=lerp(A.li,B.li,q);this.hem.intensity=lerp(A.om,B.om,q)}
 puf(p,c,n=20,st=.36){const v=[...Array(n)].map((_,i)=>[Math.cos(i*2.4)*(.7+i%5*.25),1.2+(i%4)*.45,Math.sin(i*2.4)*(.7+i%5*.25)]),o=dots(n,()=>[p.x,p.y,p.z],c,st,1);this.s.add(o);this.pf.push({o,v,p:p.clone(),t:this.t})}
 /* skærm -> verden */
 paa(x,y,plan){const R=this.ray??=new T.Raycaster();R.setFromCamera(new T.Vector2(x,y),this.cam);const o=V3(0,0,0);return R.ray.intersectPlane(plan,o)}
 skaerm(v){const p=v.clone().project(this.cam);return[p.x,p.y]}
 afst(v,x,y){const[a,b]=this.skaerm(v);return Math.hypot((a-x)*this.cam.aspect,b-y)}
 /* én handling: siger ordene nu, tæller når den er landet */
 begynd(tid,f,slut){if(this.akt||this.n>=this.maal||!this.maa())return false;this.akt={u:0,tid:tid/(this.X.ROLIG?1.6:1),f,slut};this.sig&&this.sig();return true}
 maa(){return this.klarTil?this.klarTil():true}
 naeste(){return this.begynd?this.auto():false}
 frame(d,rt=d){this.t+=d;env.t=this.t;const t=this.t;this.p+=((this.n/this.maal)-this.p)*(1-Math.exp(-d*1.8));this.stil();
  const a=this.akt;if(a){a.u=Math.min(1,a.u+rt/a.tid);a.f&&a.f(a.u);if(a.u>=1){this.akt=null;a.slut&&a.slut();this.n++;this.vedLand&&this.vedLand()}}
  this.tegn(d,t);if(this.jubel){this.jp=(this.jp||0)+d;if(t-this.jubel<8&&this.jp>.3){this.jp=0;const k=this.fest||V3(0,3,0);this.puf(V3(k.x+(Math.random()-.5)*6,k.y+Math.random()*2.5,k.z+(Math.random()-.5)*2),['#ffe28a','#ffb3cf','#a8f0d8'][Math.floor(Math.random()*3)])}}
  this.pf=this.pf.filter(s=>{const q=(t-s.t)/1.1;if(q>1){this.s.remove(s.o);s.o.geometry.dispose();s.o.material.dispose();return false}const p=s.o.geometry.attributes.position;s.v.forEach((v,i)=>p.setXYZ(i,s.p.x+v[0]*q,s.p.y+v[1]*q-1.7*q*q,s.p.z+v[2]*q));p.needsUpdate=true;s.o.material.opacity=1-q;return true});
  this.cam.position.copy(this.sted);this.cam.lookAt(this.kig);this.sky.position.copy(this.sted);this.him&&this.him.position.copy(this.sted);this.r.render(this.s,this.cam);this.klar=true;
  if(d>=.045)this.slow=(this.slow||0)+1;else this.slow=Math.max(0,(this.slow||0)-.5);if(this.slow>40&&this.pr>.8){this.pr=Math.max(.75,this.pr*.75);this.slow=0;if(this.pr<1.1)this.sol.castShadow=false;this.size()}}
 ned(){}flyt(){}op(){}tegn(){}
 slut(){this.run=false;this.ro.disconnect();this.s.traverse(o=>{if(o.geometry&&(o.geometry.userData.own||/Plane/.test(o.geometry.type)||o.isPoints||o.isLineSegments||o.isLine))o.geometry.dispose()})}}

/* ---------- regn: træk skyen hen over den tørre jord ---------- */
class Regn extends Spil{
 byg(){this.jord();const q=rng(12);this.pl=new T.Plane(V3(0,1,0),0);const h=this.cv.clientWidth<this.cv.clientHeight,X=h?3:6.4,Z0=-5.4,Z1=h?3.6:2.6;
  /* jævnt fordelte pladser i tilfældig rækkefølge */
  const A=X*2*(Z1-Z0),s=Math.sqrt(A/this.maal),P=[];const cs=Math.max(1,Math.round(X*2/s)),rs=Math.ceil(this.maal/cs);for(let i=0;i<cs*rs;i++){const c=i%cs,r=Math.floor(i/cs);P.push([lerp(-X,X,(c+.5+(q()-.5)*.5)/cs),lerp(Z0,Z1,(r+.5+(q()-.5)*.5)/rs),q()])}
  for(let i=P.length-1;i>0;i--){const j=Math.floor(q()*(i+1));[P[i],P[j]]=[P[j],P[i]]}this.P=P.slice(0,this.maal);const st=kl(s/2.2);this.sk=lerp(.42,.78,st);
  this.pr_=[F(K.tree({c:'#69b45c'})),F(K.flowers({n:12,w:2.2,d:1.6})),F(K.bush({c:'#5fb067'})),F(K.tree({c:'#86c768',fruit:'#ff9a4a'})),F(K.palm())];this.pl_=[];
  for(let i=0;i<this.n;i++)this.plant(i,1);for(let i=0;i<16;i++){const k=F(i%3?this.X.klit():this.X.kaktus()),a=q()*PI+PI;k.position.set(Math.cos(a)*(9+q()*12)*1.2,-.1,-7-q()*16);k.scale.setScalar(1+q()*.8);this.s.add(k)}
  this.ring=G(m(tor(.62,.07),'#7a4a22',[0,.04,0],[PI/2,0,0],null,{nl:1}),m(cyl(.6,.6,.03,24),'#b67a42',[0,.02,0],null,null,{nl:1}),...[0,1,2,3,4].map(i=>m(box(.5,.02,.035),'#7a4a22',[Math.cos(i*1.26)*.28,.045,Math.sin(i*1.26)*.28],[0,-i*1.26,0],null,{nl:1,ns:1})));this.gl=glow('#fff1b0',2.4,.6);this.s.add(this.ring,this.gl);
  this.sky_=F(K.cloud({c:'#eef3ff'}));this.sky_.scale.setScalar(.62);this.s.add(this.sky_);this.sp=V3(0,3.1,2);this.maalP=null;const a=new Float32Array(60*6),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));this.dr=[...Array(60)].map(()=>[(q()-.5)*1.5,q()*3,(q()-.5)*1]);this.rg=new T.LineSegments(g,new T.LineBasicMaterial({color:'#3f86d8',transparent:true,opacity:.9}));this.rg.frustumCulled=false;this.s.add(this.rg);this.maerke();this.fest=V3(0,3,0)}
 plant(i,v){const[x,z,r]=this.P[i],o=this.pr_[Math.floor(r*4.99)].clone();o.position.set(x,0,z);o.rotation.y=r*9;o.userData.k=this.sk*(.75+r*.4)*(r*4.99>=4?.8:1);o.scale.setScalar(v?o.userData.k:.001);this.s.add(o);this.pl_.push(o);return o}
 maerke(){const p=this.P[this.n];this.ring.visible=this.gl.visible=!!p;if(p){this.ring.position.set(p[0],0,p[1]);this.gl.position.set(p[0],.5,p[1])}}
 kam(){const h=this.hoej;this.sted.set(0,h?12.4:9.4,h?10.6:10.4);this.kig.set(0,0,h?-.4:-1.6)}
 vand(auto){const p=this.P[this.n];if(!p)return false;const i=this.n;return this.begynd(auto?1.25:.95,u=>{if(auto&&u<.3){this.maalP=[p[0],p[1]]}const v=auto?kl((u-.3)/.7):u;this.regner=v>0;if(v>.25){const o=this.ny??=this.plant(i);o.scale.setScalar(Math.max(.001,o.userData.k*hopp((v-.25)/.75)))}},()=>{this.ny&&this.ny.scale.setScalar(this.ny.userData.k);this.ny=null;this.regner=false;this.puf(V3(p[0],.4,p[1]),'#bfe6ff');this.n++;this.maerke();this.n--})}
 auto(){const p=this.P[this.n];if(!p||this.akt||!this.maa())return false;this.maalP=[p[0],p[1]];return this.vand(1)}
 ned(x,y){this.fing=1;this.flyt(x,y)}
 flyt(x,y){if(!this.fing)return;const o=this.paa(x,y,this.pl);if(o)this.maalP=[Math.max(-8,Math.min(8,o.x)),Math.max(-7,Math.min(5,o.z))]}
 op(){this.fing=0}
 tegn(d,t){if(this.maalP){const k=1-Math.exp(-d*7);this.sp.x+=(this.maalP[0]-this.sp.x)*k;this.sp.z+=(this.maalP[1]-this.sp.z)*k}this.sky_.position.set(this.sp.x,2.7+Math.sin(t*1.4)*.1,this.sp.z);
  const p=this.P[this.n];if(p&&!this.akt&&this.fing&&Math.hypot(p[0]-this.sp.x,p[1]-this.sp.z)<.95)this.vand();const s=1+Math.sin(t*4)*.07;this.ring.scale.set(s,1,s);this.gl.material.opacity=.45+Math.sin(t*4)*.25;
  this.rg.visible=!!this.regner;if(this.regner){const a=this.rg.geometry.attributes.position;this.dr.forEach((q,i)=>{q[1]-=d*9;if(q[1]<0)q[1]+=2.5;a.setXYZ(i*2,this.sp.x+q[0],q[1],this.sp.z+q[2]);a.setXYZ(i*2+1,this.sp.x+q[0],q[1]+.3,this.sp.z+q[2])});a.needsUpdate=true}}}

/* ---------- hav: styr båden, og saml lanternerne op ---------- */
class Hav extends Spil{
 byg(){const gg=new T.PlaneGeometry(90,90,44,44);gg.rotateX(-PI/2);this.vm=new T.Mesh(gg,this.jm);this.vm.receiveShadow=true;this.vm.frustumCulled=false;this.s.add(this.vm);
  const b=this.baad=G(),tr='#a8683f';b.add(F(G(m(sph(1,20),tr,[0,.12,0],null,[.82,.5,1.7]),m(sph(1,20),'#7a4a2c',[0,.3,0],null,[.66,.34,1.45],{nl:1}),m(box(1.2,.09,.32),'#d39a63',[0,.5,.45]),m(cyl(.05,.06,2.7,8),'#6b4630',[0,1.6,-.55]),m(cone(.95,1.9,3),'#fff3da',[.02,1.9,-.62],[0,PI/6,0],[.9,1,.12]))));this.f=this.fig;if(this.f){this.f.scale.setScalar(.8);this.f.position.set(0,.42,.35);b.add(this.f)}this.last=G();this.last.position.set(0,.55,1.15);b.add(this.last);this.s.add(b);
  this.lp=tom(K.lantern());this.lp=F(this.lp);const mk=()=>{const g=G(),l=this.lp.clone();l.scale.setScalar(.62);l.position.y=.75;g.add(m(cyl(.62,.5,.2,14),'#c98d56',[0,.05,0]),l,g.userData.gl=glow('#ffcf7a',3,.75,[0,1,0]));this.s.add(g);return g};this.L=mk();this.lz=-13;this.q0=rng(31+this.n);this.nyL();
  const sl=[F(this.X.klippe('#4a5670','#667390')()),F(this.X.oe(()=>K.palm())())];this.sd=[...Array(14)].map((_,i)=>{const o=G(),r=rng(i*7+3);sl.forEach((p,k)=>{const c=p.clone();c.visible=false;o.add(c)});o.userData={x:(i%2?1:-1)*(5.6+r()*7),z:-i*4.4,s:1+r()*.6};this.s.add(o);return o});this.x=0;this.mx=0;this.far=0;for(let i=0;i<Math.min(this.n,12);i++)this.lad(i);this.fest=V3(0,3,-3)}
 lad(i){if(i>11)return;const l=this.lp.clone();l.scale.setScalar(.17);l.position.set((i%4-1.5)*.24,.12,Math.floor(i/4)*.2-.2);this.last.add(l)}
 nyL(){const h=this.cv.clientWidth<this.cv.clientHeight,B=h?1.9:3.6;let x;do x=(this.q0()*2-1)*B;while(Math.abs(x-(this.lx??99))<B*.55);this.lx=x;this.lz=-13;this.L.visible=this.n<this.maal;this.L.scale.setScalar(1)}
 kam(){this.sted.set(0,this.hoej?5.4:4.4,this.hoej?9.4:8.4);this.kig.set(0,this.hoej?.1:.8,-3.4)}
 tag(){const z0=this.lz,x0=this.lx;return this.begynd(.75,u=>{const e=bl(u);this.L.position.set(lerp(x0,this.x,e),.1+Math.sin(u*PI)*2,lerp(z0,1.1,e));this.L.scale.setScalar(1-.75*e);this.tager=1},()=>{this.tager=0;this.lad(this.n);this.puf(V3(this.x,1.2,.9),'#ffe28a');this.n++;this.nyL();this.n--})}
 auto(){if(this.akt||!this.maa())return false;this.selv=1;return true}
 ned(x,y){this.fing=1;this.selv=0;this.flyt(x,y)}
 flyt(x){if(!this.fing)return;this.mx=x*(this.hoej?2.7:5.2)}
 op(){this.fing=0}
 tast(k){this.selv=0;this.mx=Math.max(-4,Math.min(4,this.mx+k*.7))}
 tegn(d,t){const Q=1-this.q,fa=3.6+(this.selv?2.4:0);if(this.selv)this.mx=this.lx;const x0=this.x;this.x+=(this.mx-this.x)*(1-Math.exp(-d*4));this.far+=d*fa;const y=(x,z)=>(Math.sin(x*.5+t*1.4)*Math.cos((z-this.far)*.4+t)+Math.sin(x*.2-t*.7+(z-this.far)*.3)*.8)*(.05+Q*.3);
  const P=this.vm.geometry.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,y(P.getX(i),P.getZ(i)-20)-.1);P.needsUpdate=true;this.vm.position.z=-20;if(!this.nn||t-this.nn>.1){this.nn=t;this.vm.geometry.computeVertexNormals()}
  this.baad.position.set(this.x,y(this.x,0)*.8,0);this.baad.rotation.set(Math.sin(t*1.3)*(.02+Q*.07),-(this.mx-this.x)*.16,Math.sin(t*1.1)*(.03+Q*.08)-(this.x-x0)/Math.max(d,.001)*.03);
  if(!this.tager&&this.n<this.maal){this.lz+=d*fa;this.L.position.set(this.lx,y(this.lx,this.lz)*.8,this.lz);this.L.rotation.z=Math.sin(t*1.7)*.08;this.L.userData.gl.material.opacity=.6+Math.sin(t*4)*.2;const kan=this.maa();if(this.lz>-1.6&&!kan)this.lz=-1.6;/* den venter, til ordene er sagt færdig */if(this.lz>-1.7&&this.lz<1.6&&Math.abs(this.lx-this.x)<1.25&&kan){if(this.tag())this.selv=0}else if(this.lz>4)this.nyL()}
  this.sd.forEach(o=>{const u=o.userData;let z=u.z+this.far%61.6;while(z>9)z-=61.6;const v=this.q>.45?1:0;if(z<-46||!u.i){u.i=1;u.v=v}o.children[0].visible=!u.v;o.children[1].visible=!!u.v;o.position.set(u.x,-.2,z);o.scale.setScalar(u.s)})}}

/* ---------- nat: træk fra stjerne til stjerne, og tegn et billede ---------- */
const FIG=[/* punkter i rækkefølge, 0-10 */
 [[5,9.6],[3.6,8],[3.2,6],[3.2,2.6],[4,1],[6,1],[6.8,2.6],[6.8,6],[6.4,8],[5,9.6]],/* lygte */
 [[7,9],[4.6,9],[2.6,7.6],[1.8,5],[2.6,2.4],[4.6,1],[7,1],[5.2,2.6],[4.4,5],[5.2,7.4],[7,9]],/* måne */
 [[1,1],[1,5],[2.6,5],[3,6.8],[5,8.4],[7,6.8],[7.4,5],[9,5],[9,1],[6,1],[6,3],[5,4],[4,3],[4,1],[1,1]],/* moské */
 [[5,9.4],[6,6.4],[9.2,6.4],[6.6,4.5],[7.6,1.2],[5,3.2],[2.4,1.2],[3.4,4.5],[.8,6.4],[4,6.4],[5,9.4]],/* stjerne */
 [[5,.8],[5.2,3.4],[4.8,6],[2.2,4.8],[4.8,6.2],[2.4,8.4],[5,6.6],[7.6,8.4],[5.2,6.2],[7.8,4.8],[5,6]],/* palme */
 [[.8,3.4],[2.6,1.2],[7.4,1.2],[9.2,3.4],[5,3.4],[5,9],[8,4.6],[5,4.6],[2.6,4.6],[5,8]],/* båd */
 [[5,1],[2.6,1.2],[1,3.4],[3,3],[1.4,6],[3.8,4.6],[5,8.6],[6.2,4.6],[8.6,6],[7,3],[9,3.4],[7.4,1.2],[5,1]]/* blomst */];
class Nat extends Spil{
 byg(){this.fig=null;this.s.fog.far=120;this.sm=mat('#fff4cf',{e:'#ffd98a',i:.9});this.g=G();this.s.add(this.g);this.faerdige=G();this.s.add(this.faerdige);const m0=F(K.moon());m0.scale.setScalar(.8);m0.position.set(-7,9.4,-14);this.s.add(m0);
  for(let i=0;i<9;i++){const c=F(K.cloud({c:i%2?'#8f9ee0':'#b8a8e6'}));c.position.set((i-4)*3.1,-5.9-(i%3)*.6,-3-(i%2)*3);c.scale.setScalar(1.3);this.s.add(c)}
  /* fordel maal på figurer: hver ny figur koster antal punkter */
  this.F=[];let k=0,i=0;while(k<this.maal){const f=FIG[i%FIG.length];this.F.push({f,a:k,n:Math.min(f.length,this.maal-k)});k+=f.length;i++}this.pl=new T.Plane(V3(0,0,1),0);this.nu=-1;this.vis();this.fest=V3(0,2,1)}
 fi(){return this.F.findIndex(x=>this.n<x.a+x.n)}
 vis(){const i=this.fi();if(i<0||i===this.nu)return;this.nu=i;this.g.clear();const h=this.F[i],S=this.hoej!==false&&this.cv.clientWidth<this.cv.clientHeight?.54:.6;this.S=S;this.pt=h.f.map(([x,y])=>V3((x-5)*S,(y-5)*S-(S<.6?-.1:.75),0));this.g.position.set(0,0,0);this.g.scale.setScalar(1);this.st=[];this.li=[];
  this.pt.slice(0,h.n).forEach((p,k)=>{const o=G(),s=m(starGeo(.24,.1),this.sm,[0,0,0],null,null,{nl:1,e:1});s.castShadow=false;const gl=glow('#ffd98a',1.3,.5);o.add(gl,s);o.position.copy(p);o.userData={s,gl};this.g.add(o);this.st.push(o);if(this.n>h.a+k)o.userData.on=1});
  for(let k=1;k<h.n;k++){const a=this.pt[k-1],b=this.pt[k],l=a.distanceTo(b),x=m(cyl(.035,.035,1,6),this.sm,[0,0,-.05],null,null,{nl:1,ns:1});x.castShadow=false;x.rotation.z=Math.atan2(b.y-a.y,b.x-a.x)-PI/2;x.userData={a,b,l};this.g.add(x);this.li.push(x);this.streg(x,this.n>h.a+k?1:0)}}
 streg(x,u){const{a,b,l}=x.userData;x.visible=u>.01;x.position.lerpVectors(a,b,u/2);x.position.z=-.05;x.scale.set(1,Math.max(.001,l*u),1)}
 kam(){this.sted.set(0,0,this.hoej?10.6:11.6);this.kig.set(0,0,0)}
 auto(){const i=this.nu,h=this.F[i];if(!h||this.skift||this.akt||!this.maa())return false;const k=this.n-h.a,o=this.st[k],l=this.li[k-1];return this.begynd(.6,u=>{if(l)this.streg(l,bl(kl(u/.7)));if(u>.6)o.userData.on=1},()=>{o.userData.on=1;o.userData.t=this.t;this.puf(o.position,'#ffe9a8',14,.28);if(k===h.n-1){this.skift=this.t;const c=G();[...this.g.children].forEach(x=>c.add(x));this.faerdige.add(c);c.userData={t:this.t,i};[...this.faerdige.children].slice(0,-9).forEach(x=>this.faerdige.remove(x))}})}
 ram(x,y){const h=this.F[this.nu];if(!h||this.skift)return;const o=this.st[this.n-h.a];if(o&&this.afst(o.position,x,y)<(this.hoej?.16:.14))this.auto()}
 ned(x,y){this.fing=1;this.fp=[x,y];this.ram(x,y)}flyt(x,y){this.fp=[x,y];if(this.fing)this.ram(x,y)}op(){this.fing=0}
 tegn(d,t){if(this.fing&&this.fp&&!this.akt)this.ram(...this.fp);const h=this.F[this.nu],k=h?this.n-h.a:-1;this.st.forEach((o,i)=>{const u=o.userData;const nx=i===k&&!this.skift&&!this.akt,s=nx?1.5+Math.sin(t*5)*.25:u.on?1.05+Math.sin(t*2+i)*.06:.55;o.scale.setScalar(s*(u.t&&t-u.t<.4?1+Math.sin((t-u.t)/.4*PI)*.6:1));u.gl.material.opacity=nx?.75:u.on?.5:.1;u.s.rotation.z=nx?Math.sin(t*2)*.3:0});
  this.faerdige.children.forEach((c,j)=>{const u=c.userData,e=bl(kl((t-u.t-.5)/1.1)),a=u.i%9,W=this.hoej?1.1:2.7;c.position.set(lerp(0,((a%5)-2)*W,e),lerp(0,(this.hoej?-2.9:-2.5)-(a>4?.75:0),e),lerp(0,-1,e));c.scale.setScalar(lerp(1,.17,e))});if(this.skift&&t-this.skift>1.1&&!this.akt){this.skift=0;this.vis()}}}

/* ---------- palme: pluk dadlerne ned i kurven ---------- */
class Palme extends Spil{
 byg(){this.jord();const q=rng(8);const p=this.pa=G();for(let i=0;i<9;i++)p.add(m(cyl(.3-.012*i,.36-.012*i,.5,10),i%2?'#a9764a':'#96653d',[Math.sin(i*.32)*.12,.25+i*.46,0]));const top=this.top=G();top.position.set(.05,4.35,0);for(let i=0;i<11;i++){const a=i/11*TAU,b=G();for(let k=0;k<6;k++){const u=k/5;b.add(m(sph(1,10),k%2?'#4f9d52':'#5fb35c',[.35+u*2.1,.35+Math.sin(u*PI*.8)*.55-u*u*1.15,0],[0,0,.35-u*1.15],[.42,.07,.34*(1-u*.55)]))}b.rotation.y=a;top.add(F(b))}p.add(top);this.s.add(p);
  const D=G(m(sph(.15,12),'#b4552a',[0,0,0],null,[.85,1.25,.85]),m(cyl(.02,.02,.16,5),'#d9a441',[0,.22,0],null,null,{nl:1}));this.dp=F(D);this.dd=[];this.tr=[];[[-1.25,3.45,.9],[-.45,3.2,1.25],[.45,3.2,1.25],[1.25,3.45,.9]].forEach(([x,y,z],c)=>{const g=m(cyl(.035,.05,1.1,6),'#d9a441',[x*.72,y+.62,z*.72],[z*.35,0,-x*.35]);this.s.add(g);for(let k=0;k<(c%3?3:2);k++){const o=this.dp.clone(),P=V3(x+(k-(c%3?1:.5))*.36,y-(k===1?.28:0),z+.12);o.position.copy(P);o.userData={P};this.s.add(o);this.dd.push(o)}});
  const kurv=()=>{const g=G(m(cyl(.62,.46,.62,16),'#c98d4e',[0,.31,0]),m(tor(.62,.07),'#a96f38',[0,.62,0],[PI/2,0,0]),m(tor(.55,.04),'#a96f38',[0,.32,0],[PI/2,0,0]),m(cyl(.56,.5,.05,16),'#7a4c26',[0,.52,0],null,null,{nl:1}));return F(g)};this.kv=kurv();this.kp=V3(0,0,2.6);this.ku=G(this.kv.clone());this.ku.position.copy(this.kp);this.s.add(this.ku);this.i=[];this.fulde=G();this.s.add(this.fulde);
  const g0=[F(K.bush({c:'#5fb067'})),F(K.flowers({n:14,w:2.4,d:1.6})),F(K.palm()),F(this.X.klit())];this.pynt=[...Array(26)].map((_,i)=>{const o=g0[i%3].clone(),a=PI+q()*PI,r=5+q()*11;o.position.set(Math.cos(a)*r*1.1,0,Math.sin(a)*r-1);o.userData={k:.8+q()*.6,v:i/26};o.scale.setScalar(.001);this.s.add(o);return o});for(let i=0;i<9;i++){const o=g0[3].clone();o.position.set((i-4)*5,-.2,-15-(i%3)*3);o.scale.setScalar(1.6);this.s.add(o)}
  const N=this.n;for(let i=0;i<Math.floor(N/10);i++)this.fuld(i,1);for(let i=0;i<N%10;i++){this.i.push(this.laeg(i));this.dd[i].visible=false}this.fest=V3(0,3.4,1.5)}
 laeg(i){const o=this.dp.clone(),a=i*2.4,r=.1+.3*Math.sqrt(i/10);o.position.set(Math.cos(a)*r,.6+(i>5?.12:0),Math.sin(a)*r);o.rotation.set(1.2,a,0);this.ku.add(o);return o}
 fuld(i,v){const g=G(this.kv.clone());for(let k=0;k<10;k++){const o=this.dp.clone(),a=k*2.4,r=.1+.3*Math.sqrt(k/10);o.position.set(Math.cos(a)*r,.6+(k>5?.12:0),Math.sin(a)*r);o.rotation.set(1.2,a,0);g.add(o)}const s=i%2?1:-1,r=Math.floor(i/2);g.userData={m:V3(s*(1.75+(r%2)*.75),0,1.9-r*.62),t:v?-9:this.t};g.scale.setScalar(.72);this.fulde.add(g)}
 kam(){const h=this.hoej;this.sted.set(0,h?3.2:3,h?11.6:12);this.kig.set(0,h?2.85:2.7,0)}
 pluk(o){const P=o.userData.P,i=this.n%10,a=i*2.4,r=.1+.3*Math.sqrt(i/10),M=V3(this.kp.x+Math.cos(a)*r,.7,this.kp.z+Math.sin(a)*r);return this.begynd(.7,u=>{const e=u<.18?0:(u-.18)/.82;o.position.set(lerp(P.x,M.x,e)+(u<.18?Math.sin(u*90)*.05:0),lerp(P.y,M.y,e*e)+Math.sin(e*PI)*.35,lerp(P.z,M.z,e));o.rotation.x=e*4;this.ryst=1-u},()=>{o.visible=false;o.position.copy(P);o.rotation.x=0;this.i.push(this.laeg(i));this.dup=this.t;this.puf(M,'#ffd98a',12,.26);if(i===9){this.fuld(Math.floor(this.n/10));this.i.forEach(x=>this.ku.remove(x));this.i=[];this.gro=this.t;this.dd.forEach(x=>{x.visible=true;x.scale.setScalar(.001)})}})}
 auto(){const o=this.dd.find(x=>x.visible);return o?this.pluk(o):false}
 ned(x,y){let b=null,B=.34;this.dd.forEach(o=>{if(!o.visible)return;const a=this.afst(o.position,x,y);if(a<B){B=a;b=o}});if(b&&!this.akt&&this.maa())this.pluk(b);else if(b)this.vil=b}
 tegn(d,t){if(this.vil&&!this.akt&&this.maa()){const o=this.vil;this.vil=null;if(o.visible)this.pluk(o)}this.top.rotation.set(Math.sin(t*1.1)*.025,0,Math.sin(t*.8)*.03+(this.ryst||0)*Math.sin(t*40)*.02);if(!this.akt)this.ryst=0;const e=this.gro!=null?kl((t-this.gro-.4)/.8):1;this.dd.forEach((o,i)=>{if(!o.visible)return;const s=this.maa()&&!this.akt?1+Math.sin(t*3+i)*.07:1;o.scale.setScalar(Math.max(.001,1.35*s*(this.gro!=null?hopp(e):1)))});
  const s=this.dup?1+Math.sin(kl((t-this.dup)/.35)*PI)*.1:1;this.ku.scale.set(s,2-s,s);this.fulde.children.forEach(g=>{const u=g.userData,k=bl(kl((t-u.t)/.9));g.position.lerpVectors(this.kp,u.m,k);g.position.y=Math.sin(k*PI)*.8});this.pynt.forEach(o=>o.scale.setScalar(Math.max(.001,o.userData.k*fj(kl((this.p-o.userData.v*.9)*7)))))}}

/* ---------- bjerg: stryg opad, løft stenene, og byg en moské ---------- */
const STEN=(()=>{const L=[],w='#f1e2c6',w2='#e5d0ab';/* mure: 12 sten rundt pr. lag, 5 lag, med dør i midten foran */
 for(let y=0;y<5;y++)for(let i=0;i<12;i++){const s=[[-1.5,1],[-.5,1],[.5,1],[1.5,1],[1.5,0],[1.5,-1],[.5,-1],[-.5,-1],[-1.5,-1],[-1.5,0]];if(i>=s.length)continue;const[x,z]=s[i];if(z===1&&Math.abs(x)<1&&y<3)continue;L.push(['b',x*.8,.28+y*.56,z*.95,y%2?w:w2])}
 L.sort((a,b)=>a[2]-b[2]);for(let i=0;i<8;i++)L.push(['t',(i%4-1.5)*.8,3.0,(i<4?.5:-.5)*.95,'#d9bd8d']);for(let i=0;i<8;i++){const a=i/8*TAU;L.push(['d',Math.cos(a)*.86,3.3,Math.sin(a)*.86,w,a])}
 [[8,.9,3.62],[8,.78,3.95],[6,.56,4.24],[4,.3,4.45]].forEach(([n,r,y])=>{for(let i=0;i<n;i++){const a=i/n*TAU+(r*3);L.push(['k',Math.cos(a)*r*.82,y,Math.sin(a)*r*.82,'#4fb3a0',a])}});
 let k=0;while(L.length<99){L.push(['m',2.35,.26+k*.47,-.35,k%2?w:w2]);k++}L.push(['h',0,4.95,0,'#ffcf5c']);return L.slice(0,100)})();
class Bjerg extends Spil{
 byg(){this.fig=null;this.jord(-.02);const q=rng(5),fj_=[F(this.X.klippe('#8a90a8','#eef4ff')()),F(this.X.gran())];for(let i=0;i<20;i++){const o=fj_[i%2].clone(),a=PI+q()*PI,r=7+q()*14;o.position.set(Math.cos(a)*r*1.2,-.1,Math.sin(a)*r);o.scale.setScalar(1+q()*1.3);this.s.add(o)}for(let i=0;i<7;i++){const h=5+q()*7;this.s.add(m(cone(h*.85,h,6),i%2?'#7d87a8':'#8f98b6',[(i-3)*8,h/2-.6,-28-q()*8],[0,q()*3,0],null,{nl:1,ns:1}),m(cone(h*.3,h*.35,6),'#f5f9ff',[(i-3)*8,h-.76,-28],[0,0,0],null,{nl:1,ns:1}))}
  this.s.add(m(cyl(3.5,3.8,.3,24),'#b9a98f',[0,-.12,0]));this.hu=G();this.s.add(this.hu);const ge={b:box(.78,.54,.42),t:box(.8,.12,.95),d:box(.62,.34,.22),k:sph(.34,12),m:cyl(.36,.4,.47,10),h:null};this.lav=([k,x,y,z,c,a])=>{let o;if(k==='h')o=F(G(m(cyl(.03,.04,.6,6),c,[0,-.1,0]),m(sph(.1,10),c,[0,.12,0]),(()=>{const s=new T.Shape();s.absarc(0,0,.26,.5,TAU-.5,false);s.absarc(.1,0,.2,TAU-.75,.75,true);const e=new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false});e.userData.own=1;return m(e,c,[0,.42,-.03],[0,0,PI/2],null,{e:c,i:.4})})()));else{o=m(ge[k],c);if(k==='b'&&Math.abs(Math.abs(x)-1.2)<.01&&Math.abs(z)<.1)o.rotation.y=PI/2,o.scale.set(1.3,1,1);if(k==='d')o.rotation.y=-a+PI/2;if(k==='k')o.scale.set(1.1,.75,1.1)}o.position.set(x,y,z);return o};
  this.top_=m(sph(.42,14),'#4fb3a0',[2.35,0,-.35],null,[1,1.1,1]);this.top_.visible=false;this.s.add(this.top_);{const g=new T.SphereGeometry(1.17,28,14,0,TAU,0,PI/2);g.userData.own=1;this.kup=m(g,'#4fb3a0',[0,3.4,0],null,[1,1.18,1]);this.kup.visible=false;this.s.add(this.kup)}this.del=i=>[Math.floor(i*100/this.maal),Math.floor((i+1)*100/this.maal)];for(let i=0;i<this.n;i++){const[a,b]=this.del(i);for(let k=a;k<b;k++)this.hu.add(this.lav(STEN[k]))}
  this.lager=V3(0,.35,3.9);this.nyS();this.pil=G(m(cone(.2,.36,4),'#ffffff',[0,.7,0],null,null,{e:1,i:.6,nl:1}),m(cyl(.06,.06,.6,8),'#ffffff',[0,.25,0],null,null,{e:1,i:.6,nl:1}));this.s.add(this.pil);this.fest=V3(0,4.6,1);if(this.n>=this.maal)this.pil.visible=false}
 nyS(){this.gr=G();if(this.n<this.maal){const[a,b]=this.del(this.n),M=[];for(let k=a;k<b;k++){const o=this.lav(STEN[k]),P=o.position.clone(),i=k-a;o.userData={P,L:V3(this.lager.x+((i%5)-(Math.min(5,b-a)-1)/2)*.62,this.lager.y+Math.floor(i/5)*.5,this.lager.z)};o.position.copy(o.userData.L);this.gr.add(o);M.push(o)}this.M=M;this.nyT=this.t}else this.M=[];this.s.add(this.gr)}
 kam(){const h=this.hoej;this.sted.set(h?1.1:2.6,h?4.4:4.2,h?13.2:12.6);this.kig.set(h?.25:0,h?2.15:2.3,0)}
 auto(){const M=this.M;if(!M.length)return false;return this.begynd(.95,u=>{M.forEach((o,i)=>{const e=bl(kl((u-i*.03)/.72)),{P,L}=o.userData;o.position.set(lerp(L.x,P.x,bl(kl(e*1.6-.5))),lerp(L.y,P.y,Math.min(1,e*1.35))+Math.sin(e*PI)*1,lerp(L.z,P.z,bl(kl(e*1.6-.6))))});this.loeft=0},()=>{M.forEach(o=>{o.position.copy(o.userData.P);this.hu.add(o)});this.puf(M[0].position.clone().add(V3(0,.2,.3)),'#fff0c8',14,.26);this.s.remove(this.gr);this.n++;this.nyS();this.n--})}
 ned(x,y){this.y0=y;this.fing=1;this.loeft=0}
 flyt(x,y){if(!this.fing)return;this.loeft=kl((y-this.y0)/.3);if(this.loeft>=.75&&!this.akt&&this.maa()){if(this.auto()){this.y0=y;this.fing=0}}}
 op(){if(this.fing&&this.loeft>.3){const f=()=>this.auto();if(!f())this.vil=1}this.fing=0;this.loeft=0}
 tegn(d,t){if(this.vil&&!this.akt&&this.maa()){this.vil=0;this.auto()}if(!this.akt)this.M.forEach((o,i)=>{const L=o.userData.L,e=hopp(kl((t-this.nyT)/.5));o.position.set(L.x,L.y+(this.loeft||0)*1.1+Math.sin(t*2.5+i)*.03,L.z);if(e<1)o.position.y-=(1-e)*1.2});this.pil.position.set(this.lager.x,1.15+(t*1.1%1)*.5,this.lager.z+.3);this.pil.visible=!this.akt&&this.n<this.maal&&this.maa();const sid=Math.floor(this.n*100/this.maal),kk=STEN.findLastIndex?STEN.findLastIndex(x=>x[0]==='k'):78;if(sid>kk&&!this.kup.visible){this.kup.visible=true;this.kt=t}if(this.kup.visible){const e=hopp(kl((t-this.kt)/.7));this.kup.scale.set(e,1.18*e,e)}if(sid>=99){const y=STEN[98][2]+.4;this.top_.visible=true;this.top_.position.y=y}}}

/* ---------- lys: hold på lanternen, til den lyser, og slip ---------- */
class Lys extends Spil{
 byg(){this.fig=null;this.jord();const q=rng(3),H=[F(K.house({c:'#8a7fb0'})),F(K.house({c:'#a58fae',h:2.3})),F(K.house({c:'#7f8fc0',h:1.6}))];this.vin=[];for(let i=0;i<22;i++){const o=H[i%3].clone(),r=Math.floor(i/8),x=(i%8-3.5)*2.5+(r%2)*1.1;o.position.set(x,0,-4.5-r*3.4);o.scale.setScalar(1+q()*.25);this.s.add(o);const g=glow('#ffcf7a',2.2,0,[x,1.1,-3.3-r*3.4]);this.s.add(g);this.vin.push(g)}const mo=F(K.mosque({c:'#5fa8b8'}));mo.position.set(0,0,-13);mo.scale.setScalar(1.7);this.s.add(mo);
  this.lm=new T.MeshToonMaterial({color:'#c9a46a',emissive:'#ff9a2e',emissiveIntensity:0,gradientMap:mat('#ffffff').gradientMap});const lan=()=>{const g=G(),k=m(sph(.62,18),'#ffb95c',[0,0,0],null,[1,1.18,1],{e:'#ff9a2e',i:.75});g.add(k,m(cyl(.36,.4,.16,14),'#8a5a34',[0,-.68,0]),m(tor(.5,.03),'#c97a2e',[0,.32,0],[PI/2,0,0],null,{nl:1}),m(tor(.6,.03),'#c97a2e',[0,-.12,0],[PI/2,0,0],null,{nl:1}));return g};this.lp=F(lan());
  this.L=G();const rb=G(m(tor(.5,.03),'#c97a2e',[0,.32,0],[PI/2,0,0],null,{nl:1}),m(tor(.6,.03),'#c97a2e',[0,-.12,0],[PI/2,0,0],null,{nl:1}),m(cyl(.17,.24,.1,14),'#8a5a34',[0,.74,0]),m(cyl(.36,.4,.16,14),'#8a5a34',[0,-.68,0]));for(let i=0;i<4;i++)rb.add(m(tor(.625,.018),'#d9964a',[0,0,0],[0,i*PI/4,0],[1,1.18,1],{nl:1}));this.L.add(m(sph(.62,18),this.lm,[0,0,0],null,[1,1.18,1]),F(rb),this.gl=glow('#ffc56b',5,0));this.s.add(this.L);this.bund=V3(0,1.5,4);this.L.position.copy(this.bund);this.himl=G();this.s.add(this.himl);for(let i=0;i<this.n;i++)this.haeng(i,-99);this.ild=0;const bo=G(m(box(1.7,.12,1.3),'#a9764a',[0,.6,4]));for(const x of[-.72,.72])for(const z of[3.45,4.55])bo.add(m(box(.13,.56,.13),'#6b4630',[x,.28,z]));this.s.add(F(bo));this.fest=V3(0,4,1)}
 haeng(i,t0){const q=rng(i*13+5),o=this.lp.clone(),W=this.cv.clientWidth<this.cv.clientHeight?2.9:7.5;o.userData={m:V3((q()*2-1)*W,3.9+q()*4.2,-1-q()*7),t:t0,f:q()*6,s:.3+q()*.2};o.add(glow('#ffc56b',3,.5));this.himl.add(o);if(this.himl.children.length>100)this.himl.remove(this.himl.children[0])}
 kam(){const h=this.hoej;this.sted.set(0,h?3:2.8,h?12.6:12);this.kig.set(0,h?2.5:2.6,0)}
 slip(){const i=this.n;return this.begynd(.8,u=>{const e=u*u;this.L.position.set(Math.sin(u*3)*.15,lerp(this.bund.y,4.6,e),lerp(this.bund.z,1.5,e));this.L.scale.setScalar(lerp(1.12,.6,e))},()=>{this.haeng(i,this.t);this.ild=0;this.L.position.copy(this.bund);this.nyT=this.t})}
 auto(){if(this.akt||!this.maa())return false;this.selv=1;return true}
 ned(){this.fing=1}op(){this.fing=0;if(this.ild>.92)this.vil=1}
 tast(){this.auto()}
 tegn(d,t){if(!this.akt&&this.n<this.maal){if(this.fing||this.selv)this.ild=Math.min(1,this.ild+d/(this.selv?.55:.75));else if(this.ild<.92)this.ild=Math.max(0,this.ild-d*.12);if(this.ild>=1&&(this.selv||this.vil||!this.fing)&&this.maa()){this.vil=0;this.selv=0;this.slip()}const e=this.nyT!=null?hopp(kl((t-this.nyT)/.45)):1;this.L.scale.setScalar(Math.max(.001,e*(1+this.ild*.12+(this.ild>=1?Math.sin(t*9)*.02:Math.sin(t*2)*.015))));this.L.position.y=this.bund.y+this.ild*.25}
  this.L.visible=this.n<this.maal;this.lm.emissiveIntensity=this.ild*.85;this.lm.color.set('#efe2c4').lerp(this.c.set('#ffc06a'),this.ild);this.gl.material.opacity=this.ild*.75;this.himl.children.forEach(o=>{const u=o.userData,e=fj(kl((t-u.t)/2.6));o.position.set(lerp(0,u.m.x,e)+Math.sin(t*.5+u.f)*.12,lerp(4.6,u.m.y,e)+Math.sin(t*.7+u.f)*.12,lerp(1.5,u.m.z,e));o.scale.setScalar(lerp(.6,u.s,e))});this.vin.forEach((g,i)=>g.material.opacity=.7*kl(this.p*24-i))}}

/* ---------- have: drej vandhjulet, så haven får vand ---------- */
class Have extends Spil{
 byg(){this.fig=null;this.jord();const q=rng(9),h=G();this.R=1.75;for(const z of[-.38,.38])h.add(m(tor(1.55,.1),'#8a5a34',[0,0,z]),m(tor(.95,.06),'#a9764a',[0,0,z],null,null,{nl:1}));for(let i=0;i<8;i++){const a=i/8*TAU;h.add(m(box(.14,1.6,.1),'#a9764a',[Math.cos(a)*.8,Math.sin(a)*.8,0],[0,0,a-PI/2]),m(box(.5,.34,.74),i?'#c98d4e':'#ffcf5c',[Math.cos(a)*1.62,Math.sin(a)*1.62,0],[0,0,a-PI/2],null,i?{}:{e:'#ffb52e',i:.4}))}h.add(m(cyl(.2,.2,1.3,14),'#6b4630',[0,0,0],[PI/2,0,0]));const hj=F(h);this.hj=G(hj);this.C=V3(0,2.1,3.2);this.hj.position.copy(this.C);this.s.add(this.hj);
  for(const x of[-1,1])this.s.add(m(box(.2,2.5,.2),'#7a5335',[x*.55,1,2.45],[0,0,x*.24]),m(box(.2,2.5,.2),'#7a5335',[x*.55,1,3.95],[0,0,x*.24]));this.vm=new T.MeshToonMaterial({color:'#4fb0e0',gradientMap:mat('#ffffff').gradientMap});const van=(w,d,x,z)=>{this.s.add(m(box(w+.24,.14,d+.24),'#9c8a6c',[x,.03,z]));const v=m(box(w,.1,d),this.vm,[x,.1,z],null,null,{nl:1});this.s.add(v);return v};this.v0=van(4.4,1.5,0,3.2);this.ka=[];const Hh=this.cv.clientWidth<this.cv.clientHeight,B=Hh?3.4:7;[0,-2.7,-5.4].forEach((z,i)=>this.ka.push(van(B*2,.34,0,z+.9)));van(.34,9.4,0,-1.4);
  const pr=[F(K.flowers({n:14,w:2.2,d:1.5})),F(K.bush({c:'#6dbb63'})),F(K.flowers({n:10,w:1.6,d:1.4})),F(K.tree({c:'#7cc35f',fruit:'#ff6b6b'})),F(K.tree({c:'#ffb7d0'}))];this.B=[];const N=this.maal;for(let i=0;i<N;i++){const r=i%3,a=q(),o=pr[N>40?(a*3)|0:(a*5)|0].clone(),s=q()<.5?-1:1;o.position.set(s*(.75+q()*(B-1)),0,[0,-2.7,-5.4][r]-.35+(q()-.5)*.9);o.userData.k=(N>40?.42:.62)*(.85+q()*.4);o.rotation.y=q()*6;o.scale.setScalar(i<this.n?o.userData.k:.001);if(i<this.n)o.userData.t=-9;this.s.add(o);this.B.push(o)}
  for(let i=0;i<14;i++){const o=(i%2?pr[3]:F(K.bare())).clone();o.position.set((i-6.5)*2.4,0,-10-q()*5);o.scale.setScalar(1.1);this.s.add(o)}this.dr=dots(50,()=>[0,-5,0],'#bfe8ff',.2,.95);this.s.add(this.dr);this.dv=[...Array(50)].map((_,i)=>[i/50,(q()-.5)*.6,(q()-.5)*.5]);this.v=0;this.sum=0;this.fest=V3(0,3.6,2);
  this.pil=G();for(let i=0;i<11;i++){const a=PI*.95-i*.17;this.pil.add(m(sph(.05+i*.006,8),'#ffffff',[Math.cos(a)*2.3,Math.sin(a)*2.3,0],null,null,{e:1,i:.7,nl:1}))}{const a=PI*.95-11*.17-.05;this.pil.add(m(cone(.2,.4,4),'#ffffff',[Math.cos(a)*2.3,Math.sin(a)*2.3,0],[0,0,a-PI],null,{e:1,i:.7,nl:1}))}this.pil.position.copy(this.C);this.pil.position.z+=.5;this.s.add(this.pil)}
 kam(){const h=this.hoej;this.sted.set(0,h?6.2:5.6,h?14.6:13.4);this.kig.set(0,h?2.2:2.2,0)}
 vinkel(x,y){const[a,b]=this.skaerm(this.C);return Math.atan2(y-b,(x-a)*this.cam.aspect)}
 klik(){const i=this.n;return this.begynd(.5,null,()=>{const o=this.B[i];if(o){o.userData.t=this.t;this.puf(o.position.clone().add(V3(0,.5,0)),'#ffc2d8',14,.26)}})}
 auto(){if(this.akt||!this.maa()||this.selv)return false;this.selv=1;this.sum=0;return true}
 ned(x,y){this.fing=1;this.va=this.vinkel(x,y)}
 flyt(x,y){if(!this.fing)return;const a=this.vinkel(x,y);let d=a-this.va;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;this.va=a;if(Math.abs(d)>1.2)return;this.v+=d;this.sum=Math.min(TAU*1.02,this.sum+Math.abs(d));this.brugt=1}
 op(){this.fing=0}
 tegn(d,t){if(this.selv){const s=d*TAU/.95;this.v-=s;this.sum+=s}if(this.sum>=TAU*.98&&!this.akt&&this.n<this.maal&&this.maa()){this.sum=0;this.selv=0;this.klik()}if(!this.fing&&!this.selv)this.v-=d*.12;const g=this.hj.rotation.z,D=this.v-g;this.hj.rotation.z+=D*(1-Math.exp(-d*16));this.fart=lerp(this.fart||0,Math.min(1,Math.abs(D)*3+(this.akt?.5:0)),1-Math.exp(-d*4));
  const P=this.dr.geometry.attributes.position;this.dv.forEach((q,i)=>{q[0]=(q[0]+d*1.1)%1;const u=q[0];P.setXYZ(i,this.C.x-1.5+q[1]*.6-u*.35,this.C.y+.5-u*u*2.2+(1-u)*.5,this.C.z+q[2])});P.needsUpdate=true;this.dr.material.opacity=this.fart*.95;this.vm.color.set('#6f8f9c').lerp(this.c.set('#3fb0ea'),kl(this.p*1.6+.15));this.pil.visible=!this.brugt&&!this.selv&&this.n<this.maal;this.pil.rotation.z=-(t*.9%1)*.5;this.B.forEach(o=>{const u=o.userData;if(u.t!=null&&t-u.t<1.2)o.scale.setScalar(Math.max(.001,u.k*hopp((t-u.t)/.9)))})}}

/* ---------- dal: stryg sandet væk, så vejen gennem dalen kommer frem ---------- */
class Dal extends Spil{
 vej(i){return V3(Math.sin(i*.5)*.85,0,-i*2.15)}
 byg(){this.fig=null;this.jord(-.02);const S=c=>F(G(m(cyl(1,1.06,.2,9),c,[0,.02,0]),m(cyl(.86,.9,.05,9),'#f1dfb4',[0,.13,0],null,null,{nl:1})));this.sP=[S('#cdb98f'),S('#c4ad84')];
  const kl_=(a,b,c)=>F(G(m(ico(1,1),a,[0,.9,0],[.4,.7,.1],[1.5,1.9,1.2],{nl:1}),m(ico(1,0),b,[.95,.35,.5],[1,.2,0],.72,{nl:1}),m(ico(1,0),c,[-1,.25,.4],[.3,1.2,.4],.55,{nl:1})));this.kP=[kl_('#a48a70','#b89c7e','#977e67'),kl_('#977f6a','#ac9176','#b89c7e')];this.pP=[F(K.bush({c:'#7fae5c'})),F(K.flowers({n:9,w:1.5,d:1})),F(K.tree({c:'#86b564'}))];
  const q=rng(21);this.sb=[...Array(34)].map(()=>{const a=q()*TAU,r=Math.sqrt(q())*.7;return[Math.cos(a)*r,Math.sin(a)*r,.3+q()*.16]});const sg=c=>this.sb.map(([x,z,r],i)=>m(sph(r,10),i%4?c:'#dcc495',[x,.15,z],null,[1,.2,1],{nl:1}));this.bP=F(G(...sg('#d8bf8f')));this.kl=G(...sg('#d8bf8f'));this.s.add(this.kl);
  this.led=new Map();this.z=this.vej(this.n);this.nyt();
  const by=this.by=G();[[-3.1,'#d9b88c',2],[-1.2,'#e6c79b',2.6],[1.5,'#d2ac80',2.1],[3.4,'#e0bd90',1.7]].forEach(([x,c,h],i)=>{const o=F(K.house({c,h}));o.position.set(x,0,-(i%2)*1.2);by.add(o)});this.vin=[[-3.1,1,1.1],[-1.2,1.2,-.1],[1.5,1.1,1.1],[3.4,1,-.1]].map(p=>{const g=glow('#ffcf7a',2.4,0,p);by.add(g);return g});by.scale.setScalar(1.3);by.position.copy(this.vej(this.maal+5));by.position.x*=.4;this.s.add(by);
  this.st=[...Array(90)].map(()=>[(q()-.5)*16,q()*5,(q()-.5)*16,.7+q()]);this.sv=dots(90,i=>this.st[i],'#e9d6ac',.17,.7);this.s.add(this.sv);
  this.gl=glow('#ffe2a0',3.4,0);this.s.add(this.gl);this.fest=V3(0,2,0)}
 nyt(){const n=this.n;for(let i=Math.max(0,n-3);i<=Math.min(this.maal+4,n+12);i++){if(this.led.has(i))continue;const r=rng(i*71+5),o=G(),p=this.vej(i),u=o.userData;o.position.copy(p);const st=this.sP[i%2].clone();st.rotation.y=r()*3;o.add(st);if(i<this.maal){u.b=this.bP.clone();u.b.visible=i>n;o.add(u.b)}
   for(const s of[-1,1]){if(i<=this.maal){const k=this.kP[Math.floor(r()*2)].clone();k.position.set(s*(3.9+r()*1.5)-p.x,-.25,(r()-.5)*1.4);k.rotation.y=r()*6;k.scale.set(1.3+r()*.5,1.1+r()*1.3,1.3);o.add(k)}
    for(let j=0;j<2;j++){const v=j?1:[0,2,1,0][Math.floor(r()*4)],a=this.pP[v].clone(),g=r()*.85+.12;a.position.set(s*(v===2?2.7+r()*.5:v?1.4+j*.6+r()*.5:1.75+r()*.6),0,(r()-.5)*1.6);a.rotation.y=r()*6;a.userData={k:(v===2?.5:v?.6:.42)+r()*.28,g,t:i<n||g<this.q?-9:null};a.scale.setScalar(a.userData.t?a.userData.k:.001);(u.p??=[]).push(a);o.add(a)}}
   if(i<n)u.t=-9;this.s.add(o);this.led.set(i,o)}
  for(const[i,o]of this.led)if(i<n-3){this.s.remove(o);this.led.delete(i)}
  const p=this.vej(n);this.kl.position.copy(p);this.kl.visible=n<this.maal;this.kl.children.forEach((b,i)=>{const[x,z]=this.sb[i];b.position.set(x,.15,z);b.scale.set(1,.2,1);b.visible=true;b.userData={}});this.vaek=0;this.str=0}
 kam(){const h=this.hoej,z=this.z;if(!z)return;this.sted.set(z.x*.45,h?7:5.2,z.z+(h?8.2:7.6));this.kig.set(z.x*.75,h?.2:.6,z.z-(h?1.9:1.6))}
 /* et sandkorn glider væk fra fingeren */
 skub(b,x,z){const u=b.userData;if(u.v)return;const l=Math.hypot(x,z)||1;u.v=[x/l*2.6,z/l*2.6];u.t=0;this.vaek++}
 fjern(x,z){const L=this.kl.children.filter(b=>!b.userData.v);if(!L.length)return;const b=x==null?L[0]:L.reduce((a,c)=>Math.hypot(c.position.x-x,c.position.z-z)<Math.hypot(a.position.x-x,a.position.z-z)?c:a);this.skub(b,b.position.x||.3,b.position.z)}
 ned(x,y){this.fing=1;this.sx=[x,y];this.flyt(x,y)}op(){this.fing=0}
 flyt(x,y){if(!this.fing||this.akt||this.n>=this.maal||this.selv)return;const d=Math.hypot((x-this.sx[0])*this.cam.aspect,y-this.sx[1]);this.sx=[x,y];this.str+=d;const p=this.paa(x,y,this.pl??=new T.Plane(V3(0,1,0),-.15));if(p){const a=p.x-this.kl.position.x,b=p.z-this.kl.position.z;for(const k of this.kl.children)if(d>.004&&Math.hypot(k.position.x-a,k.position.z-b)<.5)this.skub(k,k.position.x-a+(Math.random()-.5)*.4,k.position.z-b+(Math.random()-.5)*.4);
   /* små hænder rammer ikke altid: et strøg et andet sted på skærmen hjælper også */
   while(this.str>.16){this.str-=.16;this.fjern(a,b)}}}
 auto(){if(this.akt||!this.maa()||this.selv||this.n>=this.maal)return false;this.selv=1;return true}
 tast(){this.auto()}
 ryd(){const i=this.n;return this.begynd(.55,null,()=>{const o=this.led.get(i);if(o)o.userData.t=this.t;const p=this.vej(i);this.gl.position.copy(p).y+=1.05;this.gt=this.t;this.puf(p.add(V3(0,.3,0)),'#ffe28a',16,.28);this.flytNu=1})}
 tegn(d,t){if(this.selv){this.str+=d*(this.X.ROLIG?60:34);while(this.str>1){this.str--;this.fjern()}}
  this.kl.children.forEach(b=>{const u=b.userData;if(!u.v||!b.visible)return;u.t+=d;const e=Math.exp(-d*3);b.position.x+=u.v[0]*d;b.position.z+=u.v[1]*d;u.v[0]*=e;u.v[1]*=e;const k=1-kl(u.t/.75);b.scale.set(k,.2*k,k);if(k<=0)b.visible=false});
  if(this.vaek>=this.sb.length*.8&&!this.akt&&this.n<this.maal&&this.maa()){this.selv=0;while(this.vaek<this.sb.length)this.fjern();this.ryd()}
  if(this.flytNu&&!this.akt){this.flytNu=0;const o=this.led.get(this.n);if(o&&o.userData.b)o.userData.b.visible=false;this.nyt()}
  const m1=this.vej(Math.min(this.n,this.maal+.4)),k=1-Math.exp(-d*2.6);this.z.lerp(m1,k);this.kam();
  for(const o of this.led.values()){const u=o.userData;for(const a of u.p||[]){const v=a.userData;if(v.t==null&&(u.t!=null||v.g<this.q))v.t=t;if(v.t!=null)a.scale.setScalar(Math.max(.001,v.k*hopp((t-v.t)/.9)))}}
  const f=this.s.fog;f.near=lerp(8,20,this.q);f.far=lerp(24,75,this.q);
  const P=this.sv.geometry.attributes.position;this.st.forEach((s,i)=>{s[0]+=d*s[3]*lerp(3.4,.3,this.q);if(s[0]>8)s[0]-=16;P.setXYZ(i,this.z.x+s[0],s[1]+Math.sin(t+i)*.15,this.z.z-2+s[2])});P.needsUpdate=true;this.sv.material.opacity=.75*(1-this.q);
  const g=this.gt!=null?(t-this.gt)/.9:1;this.gl.material.opacity=g<1?.75*(1-g):0;this.vin.forEach((v,i)=>v.material.opacity=.75*kl(this.p*5-3.2-i*.3));this.fest.set(this.z.x,2.2,this.z.z-1.5);this.sol.position.set(this.z.x+7,15,this.z.z+7);this.sol.target.position.copy(this.z)}}

export const SPIL={dal:Dal,regn:Regn,hav:Hav,nat:Nat,palme:Palme,bjerg:Bjerg,lys:Lys,have:Have};
