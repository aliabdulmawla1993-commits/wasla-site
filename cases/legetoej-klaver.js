/* Regnbueklaveret i Klodsen: otte brede tangenter på gulvet. Man går hen over dem eller trykker på dem, og så lyser de og spiller.
   klaver({THREE,scene,x,z,tone,skrift,still}) giver {g,tast(x,z),tryk(i),trin(dt,t,pos),laer(navn,trin,slut),stop(),sang} */
export const TONER=[['C',261.63],['D',293.66],['E',329.63],['F',349.23],['G',392],['A',440],['H',493.88],['C',523.25]];
const SORTE=[[1,277.18],[2,311.13],[4,369.99],[5,415.3],[6,466.16]],FARVER=[0xe0442c,0xf08a2c,0xf6b92c,0x57b05a,0x2fa7a0,0x3a8bd6,0x7d6fd0,0xf28fb0];
export const SANGE=[{n:'Mester Jakob',t:[0,1,2,0,0,1,2,0,2,3,4,2,3,4,4,5,4,3,2,0,4,5,4,3,2,0,7,4,7,7,4,7]},{n:'Ode til glæden',t:[2,2,3,4,4,3,2,1,0,0,1,2,2,1,1,2,2,3,4,4,3,2,1,0,0,1,2,1,0,0]}];
export function klaver({THREE,scene,x,z,tone,still}){
 const P=.275,N=8,B=P*N,D=1.06,g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 const kasse=(b,d,h,r,f=.007)=>{const s=new THREE.Shape(),a=b/2-f,c=d/2-f;s.moveTo(-a+r,-c);s.lineTo(a-r,-c);s.quadraticCurveTo(a,-c,a,-c+r);s.lineTo(a,c-r);s.quadraticCurveTo(a,c,a-r,c);s.lineTo(-a+r,c);s.quadraticCurveTo(-a,c,-a,c-r);s.lineTo(-a,-c+r);s.quadraticCurveTo(-a,-c,-a+r,-c);const q=new THREE.ExtrudeGeometry(s,{depth:h-2*f,bevelEnabled:true,bevelSize:f,bevelThickness:f,bevelSegments:2,curveSegments:5});q.rotateX(-Math.PI/2);q.translate(0,f,0);return q;};
 const mt=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r,envMapIntensity:.85});
 /* blød skygge på gulvet */
 {const c=document.createElement('canvas');c.width=256;c.height=128;const k=c.getContext('2d');k.filter='blur(9px)';k.fillStyle='#000';k.fillRect(20,20,216,88);const t=new THREE.CanvasTexture(c),m=new THREE.Mesh(new THREE.PlaneGeometry((B+.12)*256/216,(D+.12)*128/88).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.42,depthWrite:false}));m.position.y=.004;m.renderOrder=1;g.add(m);}
 const ramme=new THREE.Mesh(kasse(B+.12,D+.12,.028,.05),mt(0x2a3047,.55));ramme.position.y=.002;g.add(ramme);
 /* bogstaverne, som danske børn lærer dem: efter A kommer H */
 const bc=document.createElement('canvas');bc.width=1024;bc.height=128;const bt=new THREE.CanvasTexture(bc);bt.colorSpace=THREE.SRGBColorSpace;bt.anisotropy=8;
 const skriv=()=>{const k=bc.getContext('2d');k.clearRect(0,0,1024,128);k.fillStyle='#fffaf0';k.textAlign='center';k.textBaseline='middle';k.font='400 92px Bagel, Archivo, sans-serif';TONER.forEach((q,i)=>k.fillText(q[0],i*128+64,70));bt.needsUpdate=true;};skriv();document.fonts&&document.fonts.load('400 92px Bagel').then(skriv).catch(()=>{});
 const kg=kasse(P-.014,D-.02,.034,.03),sg=kasse(.152,.60,.032,.022),bm=new THREE.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false}),T=[],flader=[];
 const lav=(geo,far,px,pz,y,f,i)=>{const m=new THREE.Mesh(geo,mt(far,.34));m.position.set(px,y,pz);m.material.emissive.set(far);m.material.emissiveIntensity=0;g.add(m);const q={m,y,f,i,ned:0,lys:0,far,px,pz,d:1,c0:new THREE.Color(far)};T.push(q);flader.push(m);m.userData.tast=q;return q;};
 TONER.forEach(([,f],i)=>{const q=lav(kg,FARVER[i],-B/2+P*(i+.5),0,.020,f,i),u=new THREE.PlaneGeometry(.20,.20).rotateX(-Math.PI/2),a=u.attributes.uv;for(let k=0;k<4;k++)a.setX(k,(i+a.getX(k))/8);const b=new THREE.Mesh(u,bm);b.position.set(0,.0365,.34);b.renderOrder=2;q.m.add(b);});
 SORTE.forEach(([k,f])=>lav(sg,0x23283c,-B/2+P*k,-D/2+.31,.052,f,-1));T.slice(8).forEach(q=>q.m.material.emissive.set(0xfffaf0));
 /* små noder, der stiger op fra tangenten */
 const nc=document.createElement('canvas');nc.width=nc.height=96;{const k=nc.getContext('2d');k.fillStyle=k.strokeStyle='#fff';k.lineWidth=8;k.save();k.translate(36,70);k.rotate(-.35);k.beginPath();k.ellipse(0,0,19,14,0,0,7);k.fill();k.restore();k.beginPath();k.moveTo(52,66);k.lineTo(52,14);k.quadraticCurveTo(58,34,78,40);k.stroke();}
 const nt=new THREE.CanvasTexture(nc);nt.colorSpace=THREE.SRGBColorSpace;const NO=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:nt,transparent:true,depthWrite:false}));s.visible=false;s.scale.setScalar(.2);g.add(s);NO.push({s,t:9,a:0});}let nn=0;
 const node=q=>{const n=NO[nn++%NO.length];n.t=0;n.a=Math.random()*6;n.x=q.px+(Math.random()-.5)*.1;n.z=q.pz+(q.i<0?.05:.18);n.s.material.color.set(q.i<0?0x23283c:q.far);n.s.visible=true;};
 /* pilen, der peger på den næste tone; de andre tangenter dæmpes imens */
 const pil=new THREE.Mesh(new THREE.ConeGeometry(.062,.13,20).rotateX(Math.PI),new THREE.MeshBasicMaterial({color:0x23283c}));pil.visible=false;g.add(pil);let pt=0;
 let S=null,side=1,lx=null,lz=null,afst=0,inde=false,jub=0;
 const spil=(q,v=1)=>{q.ned=.16;q.lys=1;tone(q.f,.13*v);node(q);if(S&&q.i>=0){if(q.i===S.t[S.k]){S.k++;S.p=0;S.trin&&S.trin(S.k,S.t.length);if(S.k>=S.t.length){const s=S;S=null;jub=.01;s.slut&&s.slut();}}}};
 const nr=wx=>Math.min(7,Math.max(0,Math.floor((wx-x+B/2)/P)));let sk=-1;
 const tast=(wx,wz)=>{const a=wx-x,b=wz-z;if(Math.abs(a)>B/2||Math.abs(b)>D/2)return null;for(const q of T.slice(8))if(Math.abs(a-q.px)<.078&&Math.abs(b-q.pz)<.31)return q;return T[nr(wx)];};
 return{g,T,flader,tast,spil,get sang(){return S},naer:p=>Math.abs(p.x-x)<4&&Math.abs(p.y-z)<4.6,
  tryk(wx,wz){const q=tast(wx,wz);if(q)spil(q);return!!q;},nr(i){if(T[i])spil(T[i]);},
  loeb(){let i=0;const f=()=>{if(i<8){spil(T[i++],.8);setTimeout(f,95);}};f();},
  laer(s,trin,slut){S={n:s.n,t:s.t,k:0,p:0,trin,slut};},stop(){S=null;},
  trin(dt,t,p){/* skridt: går man på tværs, spiller tangenterne efter tur; går man lige over, skiftes fødderne */
   if(lx!=null){const dx=p.x-lx,dz=p.y-lz,d=Math.hypot(dx,dz);if(d>0&&d<1.2){afst+=d;const nu=Math.abs(p.x-x)<B/2&&Math.abs(p.y-z)<D/2;if(nu){const k=nr(p.x);if(!inde||k!==sk){sk=k;afst=0;spil(T[k],.9);}else if(afst>.42){afst=0;side=-side;spil(T[nr(p.x+side*.16*Math.abs(dz)/d)],.8);}}inde=nu;}}lx=p.x;lz=p.y;
   const nq=S&&S.p>.16?T[S.t[S.k]]:null;pil.visible=!!nq;if(nq){pt+=dt;pil.position.set(nq.px,.13+(still?0:Math.abs(Math.sin(pt*4.2))*.08),nq.pz+.40);pil.rotation.y=pt*2;}
   if(S)S.p+=dt;if(jub){jub+=dt;if(jub>1.9)jub=0;}
   for(const q of T){q.ned=Math.max(0,q.ned-dt);q.lys*=1-Math.min(1,dt*3.4);const maal=S&&S.t[S.k]===q.i&&q.i>=0&&S.p>.16?(still?.8:.62+.38*Math.sin(S.p*7)):0,j=jub&&q.i>=0?Math.max(0,Math.sin(jub*9-q.i*.7)):0;q.m.material.emissiveIntensity=Math.max(q.lys*.95,maal,j)*(q.i<0?.5:.9);{const d=S&&q!==nq&&q.lys<.35?.40:1;if(Math.abs(d-q.d)>.004){q.d+=(d-q.d)*Math.min(1,dt*9);q.m.material.color.copy(q.c0).multiplyScalar(q.d);}}q.m.position.y+=((q.ned>0?q.y-.010:q.y)-q.m.position.y)*Math.min(1,dt*26);}
   for(const n of NO){if(!n.s.visible)continue;n.t+=dt;if(n.t>1.5){n.s.visible=false;continue;}n.s.position.set(n.x+Math.sin(n.t*4+n.a)*.07,.12+n.t*.62,n.z);n.s.material.opacity=Math.min(1,(1.5-n.t)*1.6);}
   return !!(S||jub||T.some(q=>q.lys>.03||q.d<.99)||NO.some(n=>n.s.visible));}};}
