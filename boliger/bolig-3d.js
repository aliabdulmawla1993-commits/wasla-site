/* Går rundt i en Atrium-bolig: dukkehus set oppefra, gang i øjenhøjde og flytning af møbler.
   Rum, åbninger og møbler kommer fra data.js, væggene fra plan.js. */
import * as T from '/lib/three160.js?v=745530';
import {TING,byg,mat,alleMat,udeMat,UDE} from '/cases/indret-ting.js?v=1';
import {vaegge,netto} from './plan.js?v=2';
const H=2.55,EH=2.85,LAV=1.15,rolig=matchMedia('(prefers-reduced-motion: reduce)').matches,V=(x,y,z)=>new T.Vector3(x,y,z);
const klem=(v,a,b)=>Math.min(b,Math.max(a,v)),blod=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

function gulvtex(slags){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
 if(slags==='flise'){g.fillStyle='#b9b4ab';g.fillRect(0,0,512,512);for(let i=0;i<2;i++)for(let j=0;j<2;j++){const l=214+r()*8;g.fillStyle=`rgb(${l},${l-3},${l-9})`;g.fillRect(i*256+2,j*256+2,252,252)}}
 else{for(let i=0;i<8;i++){const o=r()*512;for(const[x,w]of[[o-512,512],[o,512]]){const l=r()*22-11;g.fillStyle=`rgb(${196+l},${160+l},${118+l})`;g.fillRect(x,i*64,w,64);g.fillStyle='rgba(70,45,20,.35)';g.fillRect(x,i*64,1.5,64)}
   for(let k=0;k<26;k++){g.strokeStyle=`rgba(110,70,35,${.04+r()*.1})`;g.lineWidth=.6+r()*1.4;const y=i*64+r()*64;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(170,y+r()*5-2,340,y-r()*5+2,512,y);g.stroke()}
   g.fillStyle='rgba(70,45,20,.4)';g.fillRect(0,i*64,512,1.2)}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;const q=slags==='flise'?1/1.2:1/1.4;t.repeat.set(q,q);return t}

export function start(el,B,o={}){
 const P=B.plan,cx=P.b/200,cz=P.d/200,R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:!!o.gem});
 let dpr=Math.min(devicePixelRatio||1,o.dpr||1.75);R.setPixelRatio(dpr);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=T.ACESFilmicToneMapping;R.domElement.className='b3-l';R.domElement.tabIndex=0;R.domElement.setAttribute('role','img');el.appendChild(R.domElement);
 const S=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.05,120);{const p=new T.PMREMGenerator(R);S.environment=p.fromScene(new T.RoomEnvironment(R),.04).texture;p.dispose()}
 const hemi=new T.HemisphereLight(0xffffff,0xc9bfae,1),sol=new T.DirectionalLight(0xfff0da,2.4);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);sol.shadow.bias=-.0005;sol.shadow.normalBias=.025;sol.shadow.radius=4;
 const rad=Math.hypot(P.b,P.d)/200+1.5;Object.assign(sol.shadow.camera,{left:-rad,right:rad,top:rad,bottom:-rad,near:1,far:50});S.add(hemi,sol,sol.target);sol.target.position.set(cx,0,cz);
 const vm=new T.MeshStandardMaterial({color:'#fbf6ec',roughness:.95}),ym=new T.MeshStandardMaterial({color:B.type==='Lejlighed'?'#c9a58c':B.id==='boegevej'?'#e9ece9':'#b98468',roughness:.95}),top=new T.MeshStandardMaterial({color:'#2f4a52',roughness:.9}),loft=new T.MeshStandardMaterial({color:'#fbfaf6',roughness:1,side:T.DoubleSide}),gm={eg:new T.MeshStandardMaterial({map:gulvtex('eg'),roughness:.62}),flise:new T.MeshStandardMaterial({map:gulvtex('flise'),roughness:.45})},
  panel=new T.MeshStandardMaterial({color:'#fdfcf9',roughness:.6});
 /* lidt mørkere mod gulv og loft, så rummene får dybde */
 vm.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying float vH;').replace('#include <begin_vertex>','#include <begin_vertex>\nvH=mod((modelMatrix*vec4(position,1.)).y+.001,2.85);');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying float vH;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(.8,1.,smoothstep(0.,.7,vH))*mix(.86,1.,smoothstep(0.,.5,2.55-vH));')};
 const skyg=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.shadowColor='#000';g.shadowBlur=26;g.shadowOffsetX=200;for(let i=0;i<2;i++)g.fillRect(-172,28,72,72);return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:.42,depthWrite:false,color:'#2a1c10',polygonOffset:true,polygonOffsetFactor:-2})})();
 const boks=(g,w,h,d,m,x,y,z)=>{if(w<.004||h<.004||d<.004)return;const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y+h/2,z);b.castShadow=b.receiveShadow=true;g.add(b);return b};
 const flade=(w,d,x,z,y,m,hul)=>{const s=new T.Shape();s.moveTo(x,z);s.lineTo(x+w,z);s.lineTo(x+w,z+d);s.lineTo(x,z+d);if(hul){const[a,b,c,e]=hul;if(a<x+w&&a+c>x&&b<z+d&&b+e>z){const p=new T.Path();p.moveTo(a,b);p.lineTo(a,b+e);p.lineTo(a+c,b+e);p.lineTo(a+c,b);s.holes.push(p)}}
  const g=new T.ShapeGeometry(s);g.rotateX(Math.PI/2);const n=g.index;for(let i=0;i<n.count;i+=3){const q=n.getX(i);n.setX(i,n.getX(i+2));n.setX(i+2,q)}g.computeVertexNormals();g.translate(0,y,0);const k=new T.Mesh(g,m);k.receiveShadow=true;return k};

 /* ---------- etager ---------- */
 const et=P.etager.map((E,i)=>{const G=new T.Group(),lav=new T.Group(),hoej=new T.Group(),lo=new T.Group(),mob=new T.Group(),lamper=[];G.position.y=i*EH;G.add(lav,hoej,lo,mob);S.add(G);
  const tr=E.trappe&&E.trappe.map(v=>v/100),op=E.trappe&&i<P.etager.length-1,ned=E.trappe&&i>0;
  if(!i)boks(G,P.b/100,.02,P.d/100,top,cx,-.32,cz).castShadow=false;
  for(const r of E.rum)G.add(flade(r[4]/100,r[5]/100,r[2]/100,r[3]/100,0,gm[r[6]],ned?tr:null));
  lo.add(flade(P.b/100,P.d/100,0,0,H,loft,op?tr:null));{const l=flade(P.b/100,P.d/100,0,0,H+.05,loft,op?tr:null);l.castShadow=true;lo.add(l)}
  for(const v of vaegge(P,E)){const t=v.t/100,k=v.k/100,seg=(a,b,y0,y1)=>{for(const[g,mx]of[[hoej,H],[lav,LAV]]){const q=Math.min(y1,mx);if(q<=y0||b-a<.004)continue;
     if(v.ydre){const ind=v.nord||k<.2?1:-1,ti=t-.06;for(const[w,kk,m]of[[ti,k+ind*(t/2-ti/2),vm],[t-ti,k-ind*ti/2,ym]])v.h?boks(g,b-a,q-y0,w,m,(a+b)/2,y0,kk):boks(g,w,q-y0,b-a,m,kk,y0,(a+b)/2)}
     else v.h?boks(g,b-a,q-y0,t,vm,(a+b)/2,y0,k):boks(g,t,q-y0,b-a,vm,k,y0,(a+b)/2);
     if(g===hoej&&y0===0&&y1>1){const f=(o)=>{const l=v.h?boks(g,b-a+.02,.09,.015,panel,(a+b)/2,0,o):boks(g,.015,.09,b-a+.02,panel,o,0,(a+b)/2);if(l)l.castShadow=false};if(v.ydre)f(k+(v.nord||k<.2?1:-1)*(t/2+.006));else{f(k+t/2+.006);f(k-t/2-.006)}}
     if(g===lav&&q===LAV){const l=v.h?boks(g,b-a,.012,t,top,(a+b)/2,q,k):boks(g,t,.012,b-a,top,k,q,(a+b)/2);l&&(l.castShadow=false)}}};
   let p=v.a/100;for(const h of v.huller){const a=(h.m-h.b/2)/100,b=(h.m+h.b/2)/100;seg(p,a,0,H);p=b;if(h.s==='o')continue;
     const bund=h.s==='v'?(h.b<=70?1.25:.85):0,tp=h.s==='v'?2.1:h.s==='t'?2.2:2.1;seg(a,b,0,bund);seg(a,b,tp,H);
     const ty=h.s==='v'||h.s==='t'?'vindue':h.s==='a'?'aabning':'doer';const g=byg({t:ty,w:h.b-(ty==='vindue'?0:10),h:(tp-bund)*100-(ty==='vindue'?0:5),d:10,c:h.s==='f'?'#2f4a52':'#f7f5ef'});
     g.traverse(q=>{if(q.userData.ude)q.visible=false;if(q.isMesh&&!q.userData.ude&&ty==='vindue')q.castShadow=false});
     const rot=v.h?(v.ydre&&!v.nord?Math.PI:0):(v.ydre&&v.k>P.b/2?-Math.PI/2:Math.PI/2);
     g.position.set(v.h?(a+b)/2:k,bund,v.h?k:(a+b)/2);g.rotation.y=rot;g.translateZ(v.ydre?.06:.05);
     if(h.s==='d'){/* døren står åben: kun karmen bliver, og bladet drejes op mod væggen */
       g.clear();for(const q of byg({t:'aabning',w:h.b-10,h:205,d:10,c:'#f7f5ef'}).children.slice())g.add(q)}
     hoej.add(g);if(h.s==='v'||h.s==='t'){const c=g.clone();lav.add(c);c.scale.y=Math.max(.01,Math.min(1,(LAV-bund)/(tp-bund)));if(LAV<=bund)c.visible=false}}
   seg(p,v.b/100,0,H)}
  if(op){const[x,z,w,d]=tr,N=14,g=new T.Group(),m=mat('trae','#c79a68');for(let n=0;n<N;n++){const y=EH/N*(n+1);boks(g,w-.02,.045,d/N+.03,m,x+w/2,y-.045,z+d-d/N*(n+.5));boks(g,w-.06,EH/N-.04,.015,vm,x+w/2,y-EH/N,z+d-d/N*n-.01)}G.add(g)}
  if(ned){const[x,z,w,d]=tr,m=mat('metal','#2a2d2e'),side=x>P.b/200?x-.02:x+w+.02;for(let n=0;n<=Math.round(d/.12);n++){const s=new T.Mesh(new T.CylinderGeometry(.008,.008,.9,6),m);s.position.set(side,.45,z+Math.min(d,n*.12));s.castShadow=true;G.add(s)}boks(G,.04,.03,d,mat('trae','#c79a68'),side,.9,z+d/2);boks(G,w,.03,.04,mat('trae','#c79a68'),x+w/2,.9,z+d);for(let n=0;n<8;n++)boks(G,.016,.9,.016,m,x+w*n/7,0,z+d)}
  E.ting.forEach((t,n)=>{const D=TING[t[0]],q={t:t[0],w:t[4]||D.w,d:t[5]||D.d,h:t[7]||(t[0]==='kasse'?85:t[0]==='pendel'?95:D.h),c:t[6]||D.c},g=byg(q);g.position.set(t[1]/100,D.on==='loft'?H-q.h/100:(D.y&&D.on==='vaeg'?D.y/100:0),t[2]/100);g.rotation.y=(t[3]||0)*Math.PI/180;g.userData={n,t:t[0],w:q.w/100,d:q.d/100,fast:D.on==='vaeg'||D.on==='loft'||/koekken$|koeleskab|toilet|vask|bruser|badekar|koekkenoe/.test(t[0]),x0:g.position.x,z0:g.position.z,r0:g.rotation.y,hoej:D.on==='loft'};mob.add(g);if(!D.on&&t[0]!=='taeppe'&&t[0]!=='bruser'){const f=new T.Mesh(new T.PlaneGeometry((q.w/100+.02)*1.6,(q.d/100+.02)*1.6),skyg);f.rotation.x=-Math.PI/2;f.position.y=.021;f.userData.skygge=1;g.add(f)}
   if(D.on==='loft'||t[0]==='gulvlampe')lamper.push([t[1]/100,D.on==='loft'?1.75:1.5,t[2]/100])});
  return{E,G,lav,hoej,lo,mob,lamper,ry:i*EH}});
 /* rumnavne over dukkehuset */
 const skilt=(a,b)=>{const c=document.createElement('canvas'),g=c.getContext('2d'),f='600 34px Inter,system-ui,sans-serif';g.font=f;c.width=Math.ceil(g.measureText(a).width)+44;c.height=62;g.font=f;g.fillStyle='rgba(31,42,46,.86)';g.beginPath();g.roundRect(0,0,c.width,62,31);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(a,c.width/2,32);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true,sizeAttenuation:false,toneMapped:false}));s.userData.f=c.width/c.height;s.renderOrder=20;return s};
 et.forEach(q=>{q.navne=new T.Group();q.G.add(q.navne);for(const r of q.E.rum){const n=netto(P,r);if((n.x1-n.x0)*(n.y1-n.y0)<42000)continue;const s=skilt(r[1].split(' og ')[0]==='Entré'?'Entré':r[1].startsWith('Bryggers')?'Bryggers':r[1]);s.userData.m2=(n.x1-n.x0)*(n.y1-n.y0)/1e4;s.position.set((n.x0+n.x1)/200,1.3,(n.y0+n.y1)/200);q.navne.add(s)}});
 /* have */
 const have=new T.Group();S.add(have);{const w=P.b/100,d=P.d/100,gr=new T.MeshStandardMaterial({color:'#93a878',roughness:1}),trae=mat('trae','#b98a5a'),by=new T.MeshStandardMaterial({color:'#dcd8ce',roughness:1});
  const s=(m,W,D,x,z,y)=>{const q=boks(have,W,.1,D,m,x,y,z);q.castShadow=false;return q};
  if(P.have){const tb=P.lille?3:w;s(gr,w+3.4,d+6.6,cx,cz+1.9,-.44);s(by,1.3,1.7,(P.etager[0].hul.find(h=>h[0]==='f')||[0,P.b/2])[1]/100,-.85,-.42);
   for(let i=0;i<Math.round(2.6/.145);i++){const q=boks(have,tb,.03,.138,trae,tb/2,-.05,d+.08+i*.145);q.castShadow=false}
   const b1=byg({t:P.lille?'rundbord':'spisebord',w:P.lille?70:170,d:P.lille?70:85,h:73,c:'#8a5a35'});b1.position.set(tb*(P.lille?.35:.3),-.02,d+1.35);have.add(b1);for(const[x,z,r]of P.lille?[[.6,0,-90],[-.6,0,90]]:[[-.45,.72,180],[.45,.72,180],[-.45,-.72,0],[.45,-.72,0]]){const q=byg({t:'stol',w:48,d:52,h:82,c:'#e4dfd4'});q.position.set(b1.position.x+x,-.02,b1.position.z+z);q.rotation.y=r*Math.PI/180;have.add(q)}
   const hk=new T.MeshStandardMaterial({color:'#4f7048',roughness:1});for(const[W,D,x,z]of[[w+3.2,.45,cx,d+4.85],[.45,4.6,-1.45,d+2.6],[.45,4.6,w+1.45,d+2.6]]){boks(have,W,1,D,hk,x,-.34,z)}
   for(const[x,z,k]of[[w*.82,d+3.5,1.7],[w*.08,d+3.9,1.25]]){const p=byg({t:'plante',w:Math.round(110*k),d:Math.round(110*k),h:Math.round(150*k),c:'#8a6a4c'});p.position.set(x,-.34,z);have.add(p)}}}
 const himmel=(()=>{const c=document.createElement('canvas');c.width=4;c.height=256;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return{t,sæt(a){const g=c.getContext('2d'),l=g.createLinearGradient(0,0,0,256);(a?['#0f1a33','#27365a','#5d5470','#26302c','#1c2522']:['#a9cde8','#dcebf3','#f3f3ec','#a8bd90','#8ca577']).forEach((q,i)=>l.addColorStop([0,.4,.5,.52,1][i],q));g.fillStyle=l;g.fillRect(0,0,4,256);t.needsUpdate=true}}})();
 const kugle=new T.Mesh(new T.SphereGeometry(55,32,24),new T.MeshBasicMaterial({map:himmel.t,side:T.BackSide,toneMapped:false}));kugle.position.set(cx,1,cz);kugle.visible=false;S.add(kugle);

 /* ---------- tilstand ---------- */
 let til='hus',e=0,lys=0,k={az:-.55,po:.72,af:1},go={x:cx,z:cz,y:0,p:0},anim=null,maler=3,sti=[],valgt=null,trin=0;const pl=[];for(let i=0;i<6;i++){const l=new T.PointLight(0xffcf96,0,7,1.7);S.add(l);pl.push(l)}
 const vis=()=>{et.forEach((q,i)=>{q.G.visible=i<=e;const naer=i===e,hus=til!=='gaa';q.lav.visible=hus&&naer;q.hoej.visible=!hus||!naer;q.lo.visible=!hus||i<e;q.navne.visible=til==='hus'&&naer&&!o.uskilte;q.mob.children.forEach(g=>{g.visible=!(hus&&g.userData.hoej)})});if(til==='gaa'&&e+1<et.length&&et[e].E.trappe){et[e+1].G.visible=true;et[e+1].lav.visible=false;et[e+1].hoej.visible=true;et[e+1].lo.visible=true}kugle.visible=til==='gaa';cam.fov=til==='gaa'?(cam.aspect<1?78:64):36;cam.near=til==='gaa'?.05:.5;belys();R.shadowMap.needsUpdate=true;maal()};
 function belys(){himmel.sæt(lys);const g=til==='gaa';hemi.intensity=lys?.16:g?1.25:.55;hemi.color.set(lys?'#8fa4d6':'#ffffff');sol.color.set(lys?'#8ea6e6':'#fff0da');sol.intensity=lys?.35:g?3.6:2.1;sol.position.set(cx-6,lys?16:g?9:15,cz+(g?13:8));for(const m of[vm,ym,loft,top,panel,...Object.values(gm),...alleMat.values()])m.envMapIntensity=lys?.12:g?.5:.34;alleMat.forEach(m=>{if(m.userData.lampe)m.emissiveIntensity=lys?1.6:.35});
  const q=et[e],c=q.E.rum.map(r=>{const n=netto(P,r);return[(n.x0+n.x1)/200,1.9,(n.y0+n.y1)/200,(n.x1-n.x0)*(n.y1-n.y0)/1e4]}).sort((a,b)=>b[3]-a[3]).slice(0,6);pl.forEach((l,i)=>{const p=c[i];l.intensity=lys&&p?2.6+Math.min(p[3],30)*.16:0;if(p)l.position.set(p[0],q.ry+p[1],p[2])});R.toneMappingExposure=lys?1.05:g?1.02:.86;maler=3}
 const maal=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=til==='gaa'?(cam.aspect<1?78:64):36;cam.updateProjectionMatrix();const lil=w<560,sh=(lil?21:26)/h*Math.tan(18*Math.PI/180)*2;et.forEach(q=>q.navne.children.forEach(s=>{s.scale.set(sh*s.userData.f,sh,1);s.visible=!lil||s.userData.m2>7.5}));maler=3};
 const ro=new ResizeObserver(maal);ro.observe(el);
 const hj=()=>{const w=P.b/100,d=(P.d+(P.have&&e===0?190:0))/100,o=[];for(const x of[0,w])for(const z of[0,d])for(const y of[0,LAV+.5])o.push([x,y,z]);return o};
 function husKam(){const m=V(cx,e*EH+.3,(P.d+(P.have&&e===0?190:0))/200),d=V(Math.sin(k.az)*Math.sin(k.po),Math.cos(k.po),Math.cos(k.az)*Math.sin(k.po)),h=V(Math.cos(k.az),0,-Math.sin(k.az)),u=V(0,0,0).crossVectors(d,h).normalize(),ty=Math.tan(cam.fov*Math.PI/360)*.93,tx=ty*cam.aspect;let af=4;for(const[x,y,z]of hj()){const q=V(x,e*EH+y,z).sub(m),n=q.dot(d);af=Math.max(af,Math.abs(q.dot(h))/tx+n,Math.abs(q.dot(u))/ty+n)}
  af*=k.af;cam.position.copy(m).addScaledVector(d,af);cam.lookAt(m)}
 function gaaKam(){cam.position.set(go.x,e*EH+1.6+(rolig?0:Math.sin(trin*7)*.012),go.z);cam.rotation.set(go.p,go.y,0,'YXZ')}

 /* ---------- hvor man kan gå ---------- */
 const G=10,kort=[];function net(i){if(kort[i])return kort[i];const E=et[i].E,w=Math.ceil(P.b/G),d=Math.ceil(P.d/G),a=new Uint8Array(w*d).fill(1);const fyld=(x0,y0,x1,y1,v)=>{for(let y=Math.max(0,Math.ceil(y0/G-.5));y<=Math.min(d-1,Math.floor(y1/G-.5));y++)for(let x=Math.max(0,Math.ceil(x0/G-.5));x<=Math.min(w-1,Math.floor(x1/G-.5));x++)a[y*w+x]=v};
   const kr=20;for(const r of E.rum){const n=netto(P,r);fyld(n.x0+kr,n.y0+kr,n.x1-kr,n.y1-kr,0)}for(const h of E.hul)if(/[dao]/.test(h[0])){const b=h[4]/2-(h[0]==='d'?19:15);h[3]==='h'?fyld(h[1]-b,h[2]-40,h[1]+b,h[2]+40,0):fyld(h[1]-40,h[2]-b,h[1]+40,h[2]+b,0)}
   for(const g of et[i].mob.children){const u=g.userData;if(u.hoej||TING[u.t].on==='vaeg'||u.t==='taeppe'||u.t==='stol')continue;const c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y),px=g.position.x*100,pz=g.position.z*100,bx=u.w*50+14,bz=u.d*50+14;for(let y=0;y<d;y++)for(let x=0;x<w;x++){const X=(x+.5)*G-px,Z=(y+.5)*G-pz,lx=X*c-Z*s,lz=X*s+Z*c;if(Math.abs(lx)<bx&&Math.abs(lz)<bz)a[y*w+x]=1}}
   if(E.trappe){const[x,y,W,D]=E.trappe;fyld(x-14,y-(i?0:12),x+W+14,y+D+(i?14:0),1)}
   return kort[i]={a,w,d}}
 const fri=(x,z)=>{const n=net(e),i=Math.floor(x*100/G),j=Math.floor(z*100/G);return i>=0&&j>=0&&i<n.w&&j<n.d&&!n.a[j*n.w+i]};
 const naermest=(x,z)=>{const n=net(e);let b=null,bd=1e9;for(let j=0;j<n.d;j++)for(let i=0;i<n.w;i++)if(!n.a[j*n.w+i]){const q=((i+.5)*G/100-x)**2+((j+.5)*G/100-z)**2;if(q<bd){bd=q;b=[(i+.5)*G/100,(j+.5)*G/100]}}return b||[x,z]};
 function rute(x,z){const n=net(e),c=p=>Math.floor(p[1]*100/G)*n.w+Math.floor(p[0]*100/G),a=c(naermest(go.x,go.z)),b=c(naermest(x,z)),fra=new Int32Array(n.w*n.d).fill(-1),D=new Float32Array(n.w*n.d).fill(1e9),sp=[[]];D[a]=0;let koe=[a];
   while(koe.length){const ny=[];for(const q of koe){const X=q%n.w,Y=q/n.w|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const u=X+dx,w=Y+dy,m=w*n.w+u;if(u<0||w<0||u>=n.w||w>=n.d||n.a[m]||dx&&dy&&(n.a[Y*n.w+u]||n.a[w*n.w+X]))continue;const l=D[q]+(dx&&dy?1.414:1);if(l<D[m]-1e-4){D[m]=l;fra[m]=q;ny.push(m)}}}koe=ny}
   if(D[b]>=1e9)return null;let q=b;const l=[];while(q!==a&&q>=0){l.unshift([(q%n.w+.5)*G/100,((q/n.w|0)+.5)*G/100]);q=fra[q]}
   /* ret strækkene ud */const u=[];let p=[go.x,go.z],i=0;const sigt=(p,q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]);for(let t=0;t<L;t+=.05)if(!fri(p[0]+(q[0]-p[0])*t/L,p[1]+(q[1]-p[1])*t/L))return false;return true};while(i<l.length){let j=l.length-1;while(j>i&&!sigt(p,l[j]))j--;u.push(p=l[j]);i=j+1}return u}
 const rumVed=(x,z)=>{const E=et[e].E;return(E.rum.find(r=>x*100>=r[2]&&x*100<=r[2]+r[4]&&z*100>=r[3]&&z*100<=r[3]+r[5])||[])[0]};
 let sidst='';const meld=()=>{const r=til==='gaa'?rumVed(go.x,go.z):'';if(r!==sidst){sidst=r;o.rum&&o.rum(r||'',e)}};

 function flyv(til0,slut,ms){const a={p:cam.position.clone(),q:cam.quaternion.clone(),f:cam.fov},b={p:til0.p,q:til0.q,f:til0.f};if(rolig||!ms){slut();return}anim={t0:performance.now(),ms,a,b,slut};et.forEach(q=>q.navne.visible=false);const m=anim;setTimeout(()=>{if(anim===m){anim=null;slut();maler=3}},ms+700)}
 /* bedste sted at stå i et rum: mest at se på og intet lige foran næsen */
 const VAEGT={sofa:4,seng:4,spisebord:3,koekken:3,koekkenoe:2,rundbord:3,enkeltseng:3,skrivebord:2.5,laenestol:2,badekar:4,vask:2.5,bruser:1.5,toilet:1,reol:1.6,kommode:1.4,plante:1,tvbord:1.2,pendel:.8,gulvlampe:.8,billede:.8,taeppe:1};
 function vinkel(r){const F=(B.blik||{})[e+r[0]];if(F)return{x:F[0]/100,z:F[1]/100,y:F[2]*Math.PI/180,p:F[3]==null?-.13:F[3]};const n=netto(P,r),x0=n.x0/100,x1=n.x1/100,z0=n.y0/100,z1=n.y1/100,ind=(x,z)=>x>=x0-.2&&x<=x1+.2&&z>=z0-.2&&z<=z1+.2,M=[];
  for(const g of et[e].mob.children)if(ind(g.position.x,g.position.z))M.push([g.position.x,g.position.z,VAEGT[g.userData.t]||.4,g.userData.hoej||g.userData.t==='taeppe'?0:Math.max(g.userData.w,g.userData.d)/2,TING[g.userData.t].h]);
  for(const h of et[e].E.hul){const x=h[1]/100,z=h[2]/100;if(ind(x,z)&&/[vt]/.test(h[0]))M.push([klem(x,x0,x1),klem(z,z0,z1),h[0]==='t'?3:2.2,0,0])}
  if(et[e].E.trappe&&/gang/.test(r[0]))M.push([(et[e].E.trappe[0]+et[e].E.trappe[2]/2)/100,(et[e].E.trappe[1]+et[e].E.trappe[3]/2)/100,4,.5,1]);
  let b=null,bs=-99;const N=6;for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const x=x0+.22+(x1-x0-.44)*i/N,z=z0+.22+(z1-z0-.44)*j/N;if(!fri(x,z))continue;for(let v=0;v<24;v++){const a=v*Math.PI/12,fx=-Math.sin(a),fz=-Math.cos(a);let s=0;
    for(const[mx,mz,w,rr,h]of M){const dx=mx-x,dz=mz-z,l=Math.hypot(dx,dz)||.01,c=(dx*fx+dz*fz)/l,nr=l-rr;if(c>.8)s+=w*Math.min(1,l/2.2)*(c>.9?1:.6);if(c>.35&&rr&&nr<.55)s-=(h>120?5:1.8)*(.55-nr)/.55}
    let fri0=0;for(let q=.2;q<5;q+=.2){const px=x+fx*q,pz=z+fz*q;if(!ind(px,pz))break;fri0=q}s+=Math.min(fri0,4.5)*.75;if(s>bs){bs=s;b={x,z,y:a,p:-.13}}}}
  if(b)return b;const q=naermest((x0+x1)/2,(z0+z1)/2);return{x:q[0],z:q[1],y:Math.PI,p:-.13}}
 const api={canvas:R.domElement,get til(){return til},get etage(){return e},get lys(){return lys},get pos(){return{...go,e}},cam,et,fri,
  hus(){if(til==='hus')return;sti=[];const f=til;til='hus';valgt=null;ring.visible=false;vis();anim=null;husKam();cam.updateMatrixWorld();meld()},
  gaa(id){const E=et[e].E,r=E.rum.find(q=>q[0]===id)||E.rum.find(q=>/stue|alrum/.test(q[0]))||E.rum.find(q=>q[0]==='gang')||E.rum[0],v=vinkel(r),fra=til;valgt=null;ring.visible=false;
   if(fra==='gaa'){const s=rute(v.x,v.z);if(s&&s.length&&!rolig){sti=s;sti.slut=v.y;meld();return}Object.assign(go,v);meld();maler=3;return}
   const q=new T.Quaternion().setFromEuler(new T.Euler(v.p,v.y,0,'YXZ'));flyv({p:V(v.x,e*EH+1.6,v.z),q,f:60},()=>{til='gaa';Object.assign(go,v);vis();meld()},1100)},
  flyt(){til='flyt';sti=[];vis();anim=null;meld()},
  saetEtage(n){n=klem(n,0,et.length-1);if(n===e)return;e=n;sti=[];valgt=null;ring.visible=false;if(til==='gaa'){const t=et[e].E.trappe,q=naermest(t?(t[0]+t[2]/2)/100+(t[0]>P.b/2?-.6:.6):cx,t?(e?t[1]/100-.3:(t[1]+t[3])/100+.3):cz);go.x=q[0];go.z=q[1];go.y=e?Math.PI:0;go.p=-.05}vis();sidst='?';meld();o.etage&&o.etage(e)},
  saetLys(n){lys=n?1:0;udeMat.map=n?UDE.aften:UDE.dag;belys();R.shadowMap.needsUpdate=true},
  kanNaa(id){const r=et[e].E.rum.find(q=>q[0]===id),n=netto(P,r);const v=naermest((n.x0+n.x1)/200,(n.y0+n.y1)/200),i=v[0]*100>=n.x0-1&&v[0]*100<=n.x1+1&&v[1]*100>=n.y0-1&&v[1]*100<=n.y1+1;return i&&!!rute(v[0],v[1])},drej(){if(!valgt)return;const r=valgt.rotation.y;valgt.rotation.y=r+Math.PI/4;ringSaet();gem()},
  nulstil(){for(const q of et)for(const g of q.mob.children){const u=g.userData;g.position.x=u.x0;g.position.z=u.z0;g.rotation.y=u.r0}kort.length=0;valgt=null;ring.visible=false;gem(1);R.shadowMap.needsUpdate=true;maler=3},
  zoom(f){k.af=klem(k.af*f,.4,1.5);maler=3},saet(q){Object.assign(go,q);maler=3},vink(q){Object.assign(k,q);maler=3},tegn(){til==='gaa'?gaaKam():husKam();R.shadowMap.needsUpdate=true;R.render(S,cam)},
  luk(){ro.disconnect();R.setAnimationLoop(null);R.dispose();el.replaceChildren()}};
 const ring=new T.Mesh(new T.RingGeometry(.97,1,48),new T.MeshBasicMaterial({color:'#e07b39',side:2,depthTest:false,transparent:true}));ring.rotation.x=-Math.PI/2;ring.renderOrder=9;ring.visible=false;S.add(ring);
 const ringSaet=()=>{if(!valgt)return;const r=Math.hypot(valgt.userData.w,valgt.userData.d)/2+.08;ring.scale.set(r,r,1);ring.position.set(valgt.position.x,e*EH+.03,valgt.position.z);ring.visible=true;maler=3;R.shadowMap.needsUpdate=true};
 const noegle='atrium_'+B.id,gem=tom=>{kort.length=0;try{if(tom){localStorage.removeItem(noegle)}else localStorage.setItem(noegle,JSON.stringify(et.map(q=>q.mob.children.filter(g=>{const u=g.userData;return g.position.x!==u.x0||g.position.z!==u.z0||g.rotation.y!==u.r0}).map(g=>[g.userData.n,+g.position.x.toFixed(2),+g.position.z.toFixed(2),+g.rotation.y.toFixed(3)]))))}catch(x){}o.flyttet&&o.flyttet(!tom)};
 try{const g=JSON.parse(localStorage.getItem(noegle)||'null');if(g){g.forEach((l,i)=>l.forEach(([n,x,z,r])=>{const q=et[i]&&et[i].mob.children.find(m=>m.userData.n===n);if(q){q.position.x=x;q.position.z=z;q.rotation.y=r}}));o.flyttet&&o.flyttet(true)}}catch(x){}

 /* ---------- fingre, mus og taster ---------- */
 const ray=new T.Raycaster(),pp=new Map(),L=R.domElement;let ned=null,klem0=0,traek=null;const straale=ev=>{const b=L.getBoundingClientRect();ray.setFromCamera({x:(ev.clientX-b.left)/b.width*2-1,y:1-(ev.clientY-b.top)/b.height*2},cam)},gulv=()=>{const p=new T.Plane(V(0,1,0),-e*EH),q=V(0,0,0);return ray.ray.intersectPlane(p,q)&&q};
 const ram=()=>{const t=[...et[e].mob.children].filter(g=>g.visible&&!g.userData.fast);const h=ray.intersectObjects(t,true).find(q=>!q.object.userData.skygge);if(!h||h.object.userData.t==='taeppe'){const q=gulv();let b=null,bd=.75;if(q)for(const g of t){if(g.userData.t==='taeppe')continue;const l=Math.hypot(g.position.x-q.x,g.position.z-q.z)-Math.min(g.userData.w,g.userData.d)/2;if(l<bd){bd=l;b=g}}if(b||!h)return b}let g=h.object;while(g.parent!==et[e].mob)g=g.parent;return g};
 L.addEventListener('pointerdown',ev=>{if(anim)return;L.focus({preventScroll:true});try{L.setPointerCapture(ev.pointerId)}catch(x){}pp.set(ev.pointerId,[ev.clientX,ev.clientY]);ned={x:ev.clientX,y:ev.clientY,t:performance.now(),v:0};if(pp.size===2){const[a,b]=[...pp.values()];klem0=Math.hypot(a[0]-b[0],a[1]-b[1]);traek=null}
  else if(til==='flyt'){straale(ev);const g=ram();valgt=g;if(g){const p=gulv();traek={g,dx:g.position.x-p.x,dz:g.position.z-p.z};ringSaet()}else{ring.visible=false;maler=3}o.valgt&&o.valgt(g?g.userData.t:'')}});
 L.addEventListener('pointermove',ev=>{const f=pp.get(ev.pointerId);if(!f){L.style.cursor=til==='gaa'?'grab':til==='flyt'?'move':'grab';return}const dx=ev.clientX-f[0],dy=ev.clientY-f[1];pp.set(ev.pointerId,[ev.clientX,ev.clientY]);if(ned)ned.v+=Math.abs(dx)+Math.abs(dy);
  if(pp.size===2){const[a,b]=[...pp.values()],l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(klem0&&til!=='gaa')api.zoom(klem0/l);klem0=l;return}
  if(traek){straale(ev);const p=gulv();if(p){const g=traek.g,m=Math.min(g.userData.w,g.userData.d)/2;g.position.x=klem(p.x+traek.dx,.3+m*.9,P.b/100-.3-m*.9);g.position.z=klem(p.z+traek.dz,.3+m*.9,P.d/100-.3-m*.9);ringSaet()}return}
  if(til==='gaa'){const s=1.9/L.clientHeight;go.y+=dx*s;go.p=klem(go.p+dy*s,-1,.8);if(ned&&ned.v>12)sti=[]}else{k.az-=dx*.007;k.po=klem(k.po-dy*.005,.12,1.28)}maler=3});
 const op=ev=>{if(!pp.delete(ev.pointerId))return;klem0=0;if(traek){traek=null;gem();return}if(!ned||ev.type!=='pointerup'||ned.v>9||performance.now()-ned.t>500||pp.size){return}straale(ev);
  if(til==='gaa'){const t=et[e].E.trappe,alt=ray.intersectObjects([et[e].G],true).find(h=>h.object.visible);if(alt){const p=alt.point;if(t&&p.x*100>t[0]-6&&p.x*100<t[0]+t[2]+6&&p.z*100>t[1]-6&&p.z*100<t[1]+t[3]+6&&et.length>1){api.saetEtage(e?0:1);return}const s=rute(p.x,p.z);if(s&&s.length)sti=s}}
  else if(til==='hus'){const p=gulv();const r=p&&rumVed(p.x,p.z);if(r)o.tryk?o.tryk(r):api.gaa(r)}};
 L.addEventListener('pointerup',op);L.addEventListener('pointercancel',op);
 L.addEventListener('wheel',ev=>{if(til==='gaa'||!(ev.ctrlKey||document.activeElement===L))return;ev.preventDefault();api.zoom(ev.deltaY>0?1.08:.93)},{passive:false});
 const tast=new Set();L.addEventListener('keydown',ev=>{const t=ev.key.toLowerCase();if(/^(arrow(up|down|left|right)|w|a|s|d)$/.test(t)){ev.preventDefault();tast.add(t);if(til==='gaa')sti=[];if(til==='hus'){if(t==='arrowleft'||t==='a')k.az-=.12;if(t==='arrowright'||t==='d')k.az+=.12;if(t==='arrowup'||t==='w')k.po=klem(k.po-.08,.12,1.28);if(t==='arrowdown'||t==='s')k.po=klem(k.po+.08,.12,1.28)}if(til==='flyt'&&valgt){const s=.1;if(/up|^w$/.test(t))valgt.position.z-=s;if(/down|^s$/.test(t))valgt.position.z+=s;if(/left|^a$/.test(t))valgt.position.x-=s;if(/right|^d$/.test(t))valgt.position.x+=s;ringSaet();gem()}maler=3}if(t==='r'&&til==='flyt')api.drej();if(t==='+')api.zoom(.9);if(t==='-')api.zoom(1.1)});
 L.addEventListener('keyup',ev=>tast.delete(ev.key.toLowerCase()));L.addEventListener('blur',()=>tast.clear());
 let f0=performance.now(),synlig=true,langsom=0,n=0;const io=new IntersectionObserver(q=>{synlig=q[0].isIntersecting;maler=2});io.observe(el);
 function gaaTast(dt){let f=0,s=0;const h=t=>tast.has(t);if(h('w')||h('arrowup'))f++;if(h('s')||h('arrowdown'))f--;if(h('a'))s--;if(h('d'))s++;if(h('arrowleft'))go.y+=dt*1.7;if(h('arrowright'))go.y-=dt*1.7;if(h('arrowleft')||h('arrowright'))maler=2;if(!f&&!s)return;const v=1.9*dt,x=go.x+(-Math.sin(go.y)*f+Math.cos(go.y)*s)*v,z=go.z+(-Math.cos(go.y)*f-Math.sin(go.y)*s)*v;if(fri(x,z)){go.x=x;go.z=z}else if(fri(x,go.z))go.x=x;else if(fri(go.x,z))go.z=z;trin+=dt;maler=2}
 R.setAnimationLoop(t=>{const dt=Math.min(.05,(t-f0)/1000);const raa=t-f0;f0=t;if(!synlig||document.hidden)return;
  if(anim){const q=klem((performance.now()-anim.t0)/anim.ms,0,1),u=blod(q);cam.position.lerpVectors(anim.a.p,anim.b.p,u);cam.quaternion.slerpQuaternions(anim.a.q,anim.b.q,u);cam.fov=anim.a.f+(anim.b.f-anim.a.f)*u;cam.updateProjectionMatrix();maler=1;R.render(S,cam);if(q>=1){const s=anim.slut;anim=null;s()}return}
  if(til==='gaa'){gaaTast(dt);if(sti.length){const p=sti[0],dx=p[0]-go.x,dz=p[1]-go.z,l=Math.hypot(dx,dz),v=2.1*dt;const sidste=sti.length===1;if(l<=v){go.x=p[0];go.z=p[1];const s=sti.slut;sti.shift();if(!sti.length&&s!=null)api._drej=s}else{go.x+=dx/l*v;go.z+=dz/l*v;if(l>.25){let m=Math.atan2(-dx,-dz)-go.y;m=Math.atan2(Math.sin(m),Math.cos(m));go.y+=m*Math.min(1,dt*3.2)}}trin+=dt;maler=2;meld()}
   else if(api._drej!=null){let m=api._drej-go.y;m=Math.atan2(Math.sin(m),Math.cos(m));if(Math.abs(m)<.02)api._drej=null;else{go.y+=m*Math.min(1,dt*4);maler=2}}
   if(tast.size)meld();gaaKam()}else husKam();
  if(maler>0){maler--;const a=performance.now();R.render(S,cam);if(++n>8&&raa>45&&raa<400&&dpr>1&&++langsom>10){dpr=Math.max(1,dpr-.35);R.setPixelRatio(dpr);langsom=0;maal()}}});
 L.addEventListener('webglcontextlost',ev=>{ev.preventDefault();o.fejl&&o.fejl()});
 vis();husKam();R.compile(S,cam);return api}
