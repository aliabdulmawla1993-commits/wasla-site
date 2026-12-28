/* Målfast – møbler og bygningsdele. Alt er tegnet i kode i rigtige mål (cm ind, meter ud).
   byg(ting) giver en gruppe: midten i gulvhøjde, forsiden mod +z. Vægting har væggen i z=0. */
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

/* w,d,h i cm · c farve · g gruppe · on: gulv, vaeg, loft, hul */
export const TING={
 sofa:{w:220,d:92,h:84,c:'#a9aaa9',g:'sid'},
 hjsofa:{w:260,d:155,h:88,c:'#a9aaa9',g:'sid'},
 laenestol:{w:76,d:80,h:82,c:'#b5653c',g:'sid'},
 puf:{w:60,d:60,h:40,c:'#a4553f',g:'sid'},
 stol:{w:48,d:52,h:82,c:'#d8cfc0',g:'sid'},
 kontorstol:{w:62,d:62,h:98,c:'#33383b',g:'sid'},
 barstol:{w:40,d:42,h:92,c:'#33383b',g:'sid'},
 spisebord:{w:180,d:90,h:74,c:'#c79a68',g:'bord'},
 rundbord:{w:110,d:110,h:74,c:'#c79a68',g:'bord'},
 sofabord:{w:110,d:60,h:42,c:'#d9b98c',g:'bord'},
 sidebord:{w:45,d:45,h:50,c:'#33383b',g:'bord'},
 skrivebord:{w:140,d:70,h:74,c:'#d9b98c',g:'bord'},
 seng:{w:160,d:210,h:95,c:'#b9b2a6',g:'sov'},
 enkeltseng:{w:90,d:208,h:85,c:'#8ea39a',g:'sov'},
 barneseng:{w:70,d:130,h:90,c:'#eceae4',g:'sov'},
 natbord:{w:45,d:40,h:50,c:'#c79a68',g:'sov'},
 reol:{w:100,d:32,h:190,c:'#efeeea',g:'opb'},
 kommode:{w:100,d:48,h:85,c:'#c79a68',g:'opb'},
 skab:{w:150,d:60,h:210,c:'#efeeea',g:'opb'},
 tvbord:{w:180,d:42,h:46,c:'#c79a68',g:'opb'},
 hylde:{w:120,d:22,h:4,y:165,c:'#8a4f2a',g:'opb',on:'vaeg'},
 gulvlampe:{w:42,d:42,h:158,c:'#33383b',g:'lys'},
 bordlampe:{w:28,d:28,h:46,y:74,c:'#e6e0d2',g:'lys'},
 pendel:{w:45,d:45,h:95,c:'#33383b',g:'lys',on:'loft'},
 plante:{w:60,d:60,h:130,c:'#c8b8a4',g:'pynt'},
 potte:{w:22,d:22,h:30,y:42,c:'#d08a62',g:'pynt'},
 haengeplante:{w:55,d:28,h:120,y:62,c:'#e9e6df',g:'pynt',on:'vaeg'},
 taeppe:{w:240,d:170,h:2,c:'#e4dfd4',g:'pynt'},
 billede:{w:60,d:3,h:80,y:120,c:'#a9753f',g:'pynt',on:'vaeg'},
 spejl:{w:60,d:3,h:140,y:35,c:'#33383b',g:'pynt',on:'vaeg'},
 gardin:{w:200,d:14,h:235,y:3,c:'#e9e5da',g:'pynt',on:'vaeg'},
 tv:{w:123,d:6,h:71,y:85,c:'#16181a',g:'pynt',on:'vaeg'},
 lameller:{w:200,d:4,h:250,y:0,c:'#a87443',g:'pynt',on:'vaeg'},
 koekken:{w:240,d:62,h:220,c:'#efeeea',g:'kok'},
 koekkenoe:{w:190,d:90,h:91,c:'#efeeea',g:'kok'},
 koeleskab:{w:60,d:66,h:200,c:'#c9cdce',g:'kok'},
 toilet:{w:38,d:58,h:82,c:'#fbfbf9',g:'bad'},
 vask:{w:90,d:47,h:200,c:'#c79a68',g:'bad'},
 bruser:{w:100,d:100,h:205,c:'#dfe5e6',g:'bad'},
 badekar:{w:170,d:78,h:58,c:'#fbfbf9',g:'bad'},
 vindue:{w:120,d:10,h:130,y:90,c:'#fbfbf9',g:'byg',on:'hul'},
 doer:{w:85,d:10,h:208,y:0,c:'#f1efe9',g:'byg',on:'hul'},
 aabning:{w:160,d:10,h:210,y:0,c:'#f1efe9',g:'byg',on:'hul'},
 soejle:{w:20,d:20,h:250,c:'#31403a',g:'byg'},
 pejs:{w:120,d:45,h:120,c:'#e4dfd4',g:'pynt'},
 klaver:{w:150,d:62,h:122,c:'#23211f',g:'pynt'},
 kasse:{w:60,d:40,h:80,c:'#b9c2be',g:'pynt'}
};

/* ---------- former ---------- */
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const v=new THREE.Vector3(),n=new THREE.Vector3();
function uvs(g){ /* mønstre i rigtig størrelse, årerne på langs */
 const p=g.attributes.position,N=g.attributes.normal,u=g.attributes.uv;g.computeBoundingBox();const s=g.boundingBox.getSize(new THREE.Vector3());
 for(let i=0;i<p.count;i++){const a=Math.abs(N.getX(i)),b=Math.abs(N.getY(i)),c=Math.abs(N.getZ(i)),x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  let U,V;if(a>b&&a>c)[U,V]=s.z>s.y?[z,y]:[y,z];else if(b>c)[U,V]=s.x>s.z?[x,z]:[z,x];else[U,V]=s.x>s.y?[x,y]:[y,x];u.setXY(i,U,V)}
 return g}
export function rund(w,h,d,r,k=2){r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);if(r<.0015)return uvs(new THREE.BoxGeometry(w,h,d).toNonIndexed());
 const S=k*2+1,g=new THREE.BoxGeometry(1,1,1,S,S,S).toNonIndexed(),p=g.attributes.position,N=g.attributes.normal,b=[w/2-r,h/2-r,d/2-r],hs=.5/S;
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);n.set(v.x-Math.sign(v.x)*hs,v.y-Math.sign(v.y)*hs,v.z-Math.sign(v.z)*hs).normalize();
  p.setXYZ(i,b[0]*Math.sign(v.x)+n.x*r,b[1]*Math.sign(v.y)+n.y*r,b[2]*Math.sign(v.z)+n.z*r);N.setXYZ(i,n.x,n.y,n.z)}
 return uvs(g)}

/* ---------- materialer ---------- */
function flade(t,tegn,rep){const c=document.createElement('canvas');c.width=c.height=t;tegn(c.getContext('2d'),t);const x=new THREE.CanvasTexture(c);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.repeat.set(rep,rep);x.anisotropy=8;return x}
const farvet=t=>{t.colorSpace=THREE.SRGBColorSpace;return t};
const aarer=farvet(flade(512,(g,t)=>{g.fillStyle='#f2ece4';g.fillRect(0,0,t,t);for(let i=0;i<260;i++){const y=rnd()*t,a=rnd()*7;g.strokeStyle=`rgba(${70+rnd()*40},${35+rnd()*25},10,${.03+rnd()*.13})`;g.lineWidth=.5+rnd()*2.2;for(const o of[-t,0,t]){g.beginPath();g.moveTo(0,y+o);g.bezierCurveTo(t*.33,y+a+o,t*.66,y-a+o,t,y+o);g.stroke()}}},1.1));
const vaev=flade(128,(g,t)=>{const d=g.createImageData(t,t);for(let y=0;y<t;y++)for(let x=0;x<t;x++){const i=(y*t+x)*4,q=((x>>1)+(y>>1))%2?168:110,k=q+rnd()*56-28;d.data[i]=d.data[i+1]=d.data[i+2]=k;d.data[i+3]=255}g.putImageData(d,0,0)},4);
const uld=flade(256,(g,t)=>{g.fillStyle='#777';g.fillRect(0,0,t,t);for(let i=0;i<5200;i++){const x=rnd()*t,y=rnd()*t,a=rnd()*6.3,q=60+rnd()*190|0;g.strokeStyle=`rgb(${q},${q},${q})`;g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*5,y+Math.sin(a)*5);g.stroke()}},2.2);
const M=new Map();
export function mat(slags,c){const k=slags+c;let m=M.get(k);if(m)return m;const S=THREE.MeshStandardMaterial,col=new THREE.Color(c);
 if(slags==='stof')m=new S({color:col,roughness:.95,bumpMap:vaev,bumpScale:1.2});
 else if(slags==='trae')m=new S({color:col,roughness:.55,map:aarer});
 else if(slags==='uld')m=new S({color:col,roughness:1,bumpMap:uld,bumpScale:7});
 else if(slags==='metal')m=new S({color:col,roughness:.35,metalness:.55});
 else if(slags==='krom')m=new S({color:col,roughness:.14,metalness:.95});
 else if(slags==='lak')m=new S({color:col,roughness:.42});
 else if(slags==='blank')m=new S({color:col,roughness:.12});
 else if(slags==='blad')m=new S({color:col,roughness:.65,side:2});
 else if(slags==='glas'){m=new S({color:col,roughness:.04,metalness:.1,transparent:true,opacity:.18,depthWrite:false,side:2})}
 else if(slags==='lys'){m=new S({color:col,roughness:.8,emissive:new THREE.Color('#ffc886'),emissiveIntensity:.35,side:2});m.userData.lampe=1}
 else m=new S({color:col,roughness:.8});
 m.userData.slags=slags;M.set(k,m);return m}
export const alleMat=M;

/* ---------- samlebord ---------- */
class Bord{constructor(){this.d=new Map()}
 g(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){if(geo.index)geo=geo.toNonIndexed();for(const a of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(a))geo.deleteAttribute(a);
  if(rx||ry||rz)geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz)));geo.translate(x,y,z);if(!this.d.has(m))this.d.set(m,[]);this.d.get(m).push(geo);return this}
 k(w,h,d,r,m,x,y,z,o={}){return this.g(rund(w,h,d,r,o.k||(r>.03?3:1)),m,x,y+h/2,z,o.rx||0,o.ry||0,o.rz||0)}
 c(r1,r0,h,m,x,y,z,s=24){return this.g(new THREE.CylinderGeometry(r1,r0,h,s),m,x,y+h/2,z)}
 ben(m,x,z,h,s=.022,ud=0,vx=0,vz=0){return this.g(new THREE.CylinderGeometry(s,s*.65,h,12),m,x+vx*ud/2,h/2,z+vz*ud/2,-vz*ud/h,0,vx*ud/h)}
 faerdig(){const G=new THREE.Group();for(const[m,l]of this.d){const o=new THREE.Mesh(l.length>1?mergeGeometries(l):l[0],m);o.castShadow=m.userData.slags!=='glas';o.receiveShadow=true;o.userData.m=m;G.add(o)}return G}}
const lys=(c,f)=>'#'+new THREE.Color(c).lerp(new THREE.Color(f>0?'#fff':'#000'),Math.abs(f)).getHexString();
const BOEG=['#8e3b2f','#2c5d7c','#d2a24c','#3f6b47','#e9e3d6','#c96f45','#d8d3c8','#22313a','#efe9dc','#b7a78d'];
function boeger(b,x0,x1,y,z,hm){let x=x0;while(x<x1-.05){if(rnd()<.1){x+=.05+rnd()*.09;continue}const w=.018+rnd()*.03,h=hm*(.62+rnd()*.3),d=.13+rnd()*.05;b.k(w,h,d,0,mat('mat',BOEG[rnd()*BOEG.length|0]),x+w/2,y,z);x+=w+.002}}
function blad(l,w){const g=new THREE.PlaneGeometry(w,l,2,5),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=(p.getY(i)/l)+.5,x=p.getX(i);p.setXYZ(i,x*Math.sin(Math.PI*Math.min(.97,t*.9+.07))*1.15,p.getY(i)+l/2,-t*t*l*.35-Math.abs(x)*.5)}g.computeVertexNormals();return g}
function busk(b,cx,y0,cz,R,H,antal,L){for(let i=0;i<antal;i++){const a=i*2.4+rnd()*.5,t=i/antal,y=y0+H*(.12+t*.8),r=R*(.25+.6*Math.sin(Math.PI*(.25+t*.65)))*(.5+rnd()*.5);
  b.g(blad(L*(.75+rnd()*.5),L*.5),mat('blad',['#2f6b45','#3c7d52','#4a8a4d','#28593c'][i%4]),0,0,0,.5+rnd()*.7,0,0);const l=b.d.get(mat('blad',['#2f6b45','#3c7d52','#4a8a4d','#28593c'][i%4])),g=l[l.length-1];g.rotateY(-a+Math.PI/2);g.translate(cx+Math.cos(a)*r*.5,y,cz+Math.sin(a)*r*.5)}}

const F={
 sofa(b,w,h,d,c){const s=mat('stof',c),t=mat('trae','#d3a673'),a=.15,ry=.2,sh=.26,fh=.13;
  b.k(w-.02,sh-.06,d-.04,.04,s,0,fh,0);b.k(w,h-fh-.1,ry,.07,s,0,fh+.02,-d/2+ry/2,{rx:-.05});
  for(const q of[-1,1])b.k(a,.62*h+.02-fh,d-.02,.06,s,q*(w/2-a/2),fh,0);
  const iw=w-2*a-.01,N=Math.max(1,Math.round(iw/.75)),pw=iw/N;
  for(let i=0;i<N;i++){const x=-iw/2+pw*(i+.5);b.k(pw-.008,.17,d-ry-.02,.055,s,x,fh+sh-.09,ry/2);b.k(pw-.015,h*.5,.17,.075,s,x,fh+sh+.05,-d/2+ry+.06,{rx:-.2})}
  b.k(.44,.4,.14,.065,mat('stof','#d7b36a'),w/2-a-.27,fh+sh+.08,-d/2+ry+.24,{rx:-.35,ry:-.35});b.k(.46,.42,.14,.065,mat('stof','#f0ece2'),-w/2+a+.27,fh+sh+.08,-d/2+ry+.22,{rx:-.35,ry:.3});
  for(const x of[-1,1])for(const z of[-1,1])b.ben(t,x*(w/2-.12),z*(d/2-.1),fh+.03,.024,.03,x,z)},
 hjsofa(b,w,h,d,c){const s=mat('stof',c),t=mat('trae','#d3a673'),a=.17,D=Math.min(.98,d*.66),ry=.2,sh=.26,fh=.15,cw=Math.min(1.02,w*.42),z0=-d/2+D/2;
  b.k(w-.02,sh-.06,D-.03,.04,s,0,fh,z0);b.k(w,h-fh-.08,ry,.07,s,0,fh+.02,-d/2+ry/2,{rx:-.05});
  for(const q of[-1,1])b.k(a,.6*h-fh+.04,D-.03,.065,s,q*(w/2-a/2),fh,z0);
  b.k(cw,sh-.03,d-D+.06,.045,s,-w/2+cw/2,fh,d/2-(d-D+.06)/2);b.k(cw-.01,.16,d-ry-.18,.055,s,-w/2+cw/2+.005,fh+sh-.09,ry/2+.09);b.k(cw-a-.01,.16,D-ry,.055,s,-w/2+a+(cw-a)/2,fh+sh-.09,z0+ry/2);
  const x0=-w/2+cw+.005,iw=w/2-a-x0,N=Math.max(1,Math.round(iw/.7)),pw=iw/N;for(let i=0;i<N;i++)b.k(pw-.008,.17,D-ry-.01,.055,s,x0+pw*(i+.5),fh+sh-.09,z0+ry/2);
  const jw=w-2*a,K=Math.max(2,Math.round(jw/.72));for(let i=0;i<K;i++)b.k(jw/K-.012,h*.48,.15,.07,s,-jw/2+jw/K*(i+.5),fh+sh+.05,-d/2+ry+.05,{rx:-.18});
  b.k(.46,.42,.14,.065,mat('stof','#f0ece2'),-w/2+a+.26,fh+sh+.08,-d/2+ry+.24,{rx:-.35,ry:.35});b.k(.46,.42,.14,.065,mat('stof','#efe8d9'),-w/2+a+.55,fh+sh+.08,-d/2+ry+.27,{rx:-.4,ry:.12});b.k(.44,.4,.14,.065,mat('stof','#b08a4e'),w/2-a-.27,fh+sh+.08,-d/2+ry+.25,{rx:-.35,ry:-.3});
  for(const[x,z]of[[-w/2+.12,-d/2+.12],[w/2-.12,-d/2+.12],[w/2-.14,z0+D/2-.14],[-w/2+.12,d/2-.1],[-w/2+cw-.1,d/2-.1]])b.ben(t,x,z,fh+.03,.024,.03,Math.sign(x),1)},
 laenestol(b,w,h,d,c){const s=mat('stof',c),t=mat('trae','#8a5a35');b.k(w-.16,.2,d-.14,.07,s,0,.24,.03);b.k(w-.14,h-.32,.17,.075,s,0,.34,-d/2+.13,{rx:-.2});
  for(const q of[-1,1]){b.k(.09,.3,d-.12,.042,s,q*(w/2-.05),.28,.02);for(const z of[-1,1])b.ben(t,q*(w/2-.12),z*(d/2-.14),.27,.02,.05,q,z)}},
 puf(b,w,h,d,c){const s=mat('stof',c);b.k(w,h,d,Math.min(h*.42,.13),s,0,0,0,{k:4});b.k(w*.62,.012,d*.62,.005,mat('stof',lys(c,-.18)),0,h-.006,0)},
 stol(b,w,h,d,c){const s=mat('stof',c),t=mat('metal','#2a2d2e');b.k(w-.02,.07,d-.06,.033,s,0,.42,.02);b.k(w-.05,h-.52,.055,.026,s,0,.5,-d/2+.06,{rx:-.14});
  for(const x of[-1,1])for(const z of[-1,1])b.ben(t,x*(w/2-.07),z*(d/2-.08),.44,.012,.05,x,z)},
 barstol(b,w,h,d,c){const s=mat('stof',c),t=mat('metal','#2a2d2e'),y=h-.26;b.k(w-.02,.07,d-.04,.033,s,0,y-.07,0);b.k(w-.04,.2,.05,.024,s,0,y+.04,-d/2+.05,{rx:-.12});for(const x of[-1,1])for(const z of[-1,1])b.ben(t,x*(w/2-.07),z*(d/2-.07),y-.05,.012,.05,x,z);b.k(w-.08,.018,.018,.005,t,0,.24,d/2-.05)},
 kontorstol(b,w,h,d,c){const s=mat('stof',c),t=mat('metal','#202324');b.k(w-.14,.08,d-.14,.038,s,0,.44,.02);b.k(w-.18,h-.6,.06,.028,s,0,.58,-d/2+.13,{rx:-.1});b.c(.025,.025,.36,t,0,.09,0);b.k(.05,.2,.03,.01,t,0,.46,-d/2+.12);
  for(let i=0;i<5;i++){const a=i*1.2566;b.k(w/2-.03,.025,.04,.01,t,Math.cos(a)*w/4,.065,Math.sin(a)*w/4,{ry:-a});b.g(new THREE.SphereGeometry(.03,10,8),t,Math.cos(a)*(w/2-.03),.03,Math.sin(a)*(w/2-.03))}
  for(const q of[-1,1]){b.k(.05,.025,.26,.012,t,q*(w/2-.06),.66,.02);b.k(.03,.2,.04,.008,t,q*(w/2-.06),.47,.02)}},
 spisebord(b,w,h,d,c){const t=mat('trae',c);b.k(w,.035,d,.012,t,0,h-.035,0);for(const x of[-1,1])for(const z of[-1,1])b.k(.06,h-.03,.06,.012,t,x*(w/2-.09),0,z*(d/2-.08));for(const z of[-1,1])b.k(w-.2,.07,.02,.004,t,0,h-.105,z*(d/2-.08));
  b.g(new THREE.LatheGeometry([[0,0],[.09,.005],[.16,.05],[.17,.06],[.15,.055],[.08,.015],[0,.012]].map(q=>new THREE.Vector2(...q)),28),mat('lak','#e9e2d3'),0,h,0)},
 rundbord(b,w,h,d,c){const t=mat('trae',c);b.g(new THREE.CylinderGeometry(.5,.49,.032,56),t,0,h-.016,0);const l=b.d.get(t);l[l.length-1].translate(0,-(h-.016),0).scale(w,1,d).translate(0,h-.016,0);b.c(.045,.05,h-.05,mat('metal','#2a2d2e'),0,.02,0);b.c(.02,Math.min(w,d)*.27,.03,mat('metal','#2a2d2e'),0,0,0,40)},
 sofabord(b,w,h,d,c){const t=mat('trae',c);b.k(w,.03,d,.013,t,0,h-.03,0);b.k(w*.8,.018,d*.68,.008,t,0,h*.24,0);for(const x of[-1,1])for(const z of[-1,1])b.ben(t,x*(w/2-.15),z*(d/2-.09),h-.02,.018,.07,x,z*.6);
  [['#c9483a',.24,.03],['#efe9dc',.22,.025],['#22313a',.25,.035]].forEach(([k,q,y],i)=>b.k(q,y,.17,.002,mat('mat',k),(i<2?-1:1)*w*.16,h*.24+.018+(i===1?.03:0),0,{ry:i*.12}))},
 sidebord(b,w,h,d,c){const m=mat('lak',c);b.g(new THREE.CylinderGeometry(w/2,w/2,.02,40),m,0,h-.01,0);b.c(.014,.014,h-.02,m,0,0,0);b.c(w*.32,w*.34,.012,m,0,0,0,40)},
 skrivebord(b,w,h,d,c){const t=mat('trae',c),k=mat('metal','#2a2d2e');b.k(w,.028,d,.006,t,0,h-.028,0);for(const x of[-1,1]){for(const z of[-1,1])b.k(.03,h-.03,.03,.004,k,x*(w/2-.05),0,z*(d/2-.05));b.k(.03,.03,d-.1,.004,k,x*(w/2-.05),h-.06,0)}
  b.k(.34,.1,d-.1,.006,t,w/2-.24,h-.13,0);b.k(.33,.012,.23,.005,mat('metal','#b9bdbe'),-.08,h,.06);b.k(.33,.21,.008,.004,mat('blank','#15181a'),-.08,h+.01,-.08,{rx:-.25})},
 seng(b,w,h,d,c){const s=mat('stof',c),l=mat('stof','#f4f2ec'),t=mat('trae','#8a5a35');b.k(w,h-.12,.1,.045,s,0,.12,-d/2+.05);b.k(w-.02,.2,d-.12,.05,s,0,.1,.05);b.k(w-.05,.2,d-.16,.075,l,0,.28,.05);b.k(w+.01,.12,d*.62,.055,mat('stof',lys(c,.55)),0,.4,d*.17);b.k(w+.015,.05,.34,.022,l,0,.485,-d*.12);
  const N=w>1.2?2:1;for(let i=0;i<N;i++)b.k(Math.min(.68,w/N-.08),.15,.44,.07,l,N>1?(i?1:-1)*w*.245:0,.46,-d/2+.36,{rx:.28});for(const x of[-1,1])for(const z of[-1,1])b.ben(t,x*(w/2-.1),z*(d/2-.12),.12,.025)},
 barneseng(b,w,h,d,c){const m=mat('lak',c);for(const x of[-1,1]){b.k(.03,.04,d,.012,m,x*(w/2-.015),h-.04,0);b.k(.03,.04,d,.012,m,x*(w/2-.015),.22,0);for(let i=0;i<13;i++)b.c(.008,.008,h-.28,m,x*(w/2-.015),.24,-d/2+.1+i*(d-.2)/12,8)}for(const z of[-1,1])b.k(w,h-.04,.03,.012,m,0,.04,z*(d/2-.015));b.k(w-.07,.12,d-.08,.04,mat('stof','#f4f2ec'),0,.24,0);b.k(w-.08,.05,d*.5,.022,mat('stof','#e6c98f'),0,.35,d*.16)},
 natbord(b,w,h,d,c){skuffer(b,w,h,d,c,2,1,.12)},
 kommode(b,w,h,d,c){skuffer(b,w,h,d,c,3,w>.9?2:1,.12)},
 tvbord(b,w,h,d,c){skuffer(b,w,h,d,c,1,Math.max(2,Math.round(w/.6)),.14);b.c(.05,.06,.2,mat('lak','#e4ded1'),w*.36,h,0);b.k(.24,.03,.17,.002,mat('mat','#c96f45'),-w*.34,h,0)},
 skab(b,w,h,d,c){const m=mat('lak',c),k=mat('metal','#2a2d2e'),N=Math.max(1,Math.round(w/.5));b.k(w,h-.06,d-.02,.004,m,0,.06,-.01);b.k(w-.04,.06,d-.08,0,mat('mat','#2b2f30'),0,0,-.02);for(let i=0;i<N;i++){const x=-w/2+w/N*(i+.5);b.k(w/N-.006,h-.075,.02,.004,m,x,.068,d/2-.01);b.k(.012,.26,.016,.004,k,x+(i%2?-1:1)*(w/N/2-.045),h*.46,d/2+.006)}},
 reol(b,w,h,d,c){const m=mat('lak',c),t=.022,N=Math.max(1,Math.round((h-.1)/.36)),f=(h-.08-t)/N;for(const x of[-1,1])b.k(t,h-.06,d,.003,m,x*(w/2-t/2),.06,0);b.k(w-.04,h-.08,.008,0,m,0,.07,-d/2+.006);for(let i=0;i<=N;i++){const y=.07+f*i;b.k(w-.01,t,d,.003,m,0,y-.01,0);if(i<N){if(i%3===2){b.g(new THREE.SphereGeometry(.07,18,14),mat('lak','#d08a62'),-w*.25,y+.075,0);boeger(b,0,w/2-.05,y+.013,-.02,f*.8)}else boeger(b,-w/2+.04,w/2-.05,y+.013,-.02,f*.8)}}for(const x of[-1,1])for(const z of[-1,1])b.ben(mat('trae','#d3a673'),x*(w/2-.06),z*(d/2-.05),.07,.018)},
 hylde(b,w,h,d,c){b.k(w,h,d,.004,mat('trae',c),0,0,d/2);const m=mat('lak','#efece4');b.g(new THREE.SphereGeometry(.05,18,14),m,w*.02,h+.045,d/2);b.k(.09,.1,.04,.012,mat('trae','#d9b98c'),w*.13,h,d/2);b.c(.02,.035,.17,mat('glas','#cfe2e6'),w*.24,h,d/2);for(let i=0;i<9;i++)b.g(new THREE.SphereGeometry(.014,6,5),mat('mat','#c9a878'),w*.24+(rnd()-.5)*.13,h+.24+rnd()*.12,d/2+(rnd()-.5)*.06)},
 gulvlampe(b,w,h,d,c){const m=mat('metal',c);b.c(.13,.14,.02,m,0,0,0,40);b.c(.011,.011,h-.2,m,0,.02,0);b.g(new THREE.CylinderGeometry(w*.34,w/2,.25,40,1,true),mat('lys','#f3e6cd'),0,h-.125,0);b.g(new THREE.SphereGeometry(.04,12,10),mat('lys','#fff3dc'),0,h-.13,0)},
 bordlampe(b,w,h,d,c){b.g(new THREE.SphereGeometry(w*.34,24,18),mat('lak',c),0,h*.27,0);b.g(new THREE.CylinderGeometry(w*.33,w/2,h*.42,36,1,true),mat('lys','#f3e6cd'),0,h*.78,0)},
 pendel(b,w,h,d,c){const m=mat('lak',c);b.c(.004,.004,h-w*.45,mat('mat','#1b1d1e'),0,w*.45,0,6);b.c(.05,.05,.02,m,0,h-.02,0);b.g(new THREE.SphereGeometry(w/2,40,20,0,6.2832,0,1.45),m,0,0,0).g(new THREE.SphereGeometry(w/2-.006,40,20,0,6.2832,0,1.45),mat('lys','#fff0d6'),0,-.001,0);b.g(new THREE.SphereGeometry(w*.13,16,12),mat('lys','#fff3dc'),0,w*.08,0)},
 plante(b,w,h,d,c){const r=w*.28,p=h*.24;b.c(r,r*.78,p,mat('lak',c),0,0,0,36);b.c(r*.92,r*.92,.01,mat('mat','#3a2c22'),0,p-.02,0);for(let i=0;i<3;i++)b.g(new THREE.CylinderGeometry(.009,.013,h*.55,6),mat('mat','#6b5138'),(i-1)*.04,p+h*.26,(i%2)*.04,(i-1)*.1,0,(1-i)*.13);busk(b,0,p+h*.1,0,w*.95,h*.66,120,w*.26)},
 potte(b,w,h,d,c){b.c(w*.42,w*.34,h*.46,mat('lak',c),0,0,0,32);busk(b,0,h*.42,0,w*.95,h*.5,46,w*.3)},
 haengeplante(b,w,h,d,c){const y=h-.32;b.c(.085,.065,.14,mat('lak',c),0,y,d/2,28);busk(b,0,y+.1,d/2,w*.62,.2,48,.095);const gr=['#2f6b45','#3c7d52','#4a8a4d'];for(let s=0;s<9;s++){const x0=(s/8-.5)*w*.8,L=[.5,.95,.7,.35,.88,.6,.98,.45,.75][s]*y;for(let i=0;i<L/.045;i++){const l=mat('blad',gr[(s+i)%3]);b.g(blad(.075+rnd()*.03,.06),l,0,0,0,2.3+rnd()*.5,0,(rnd()-.5)*1.6);const q=b.d.get(l);q[q.length-1].translate(x0+Math.sin(i*.7+s)*.035,y+.08-i*.045,d/2+.06+rnd()*.05)}}},
 taeppe(b,w,h,d,c){b.k(w,.016,d,.006,mat('uld',c),0,0,0);const k=mat('uld',lys(c,-.42));for(const q of[-1,1]){for(let i=0;i<Math.round(d/.045);i++)b.k(.05,.006,.012,0,mat('uld',lys(c,.3)),q*(w/2+.02),0,-d/2+.02+i*.045)}
  const N=Math.max(2,Math.round(w/.6));for(let i=0;i<N;i++)for(const q of[-1,1])b.k(.014,.003,d*1.0/1.08,0,k,-w/2+w/N*(i+.5),.0155,0,{ry:q*Math.atan2(w/N*.92,d)})},
 billede(b,w,h,d,c){const t=mat('trae',c),r=.02;for(const q of[-1,1]){b.k(r,h,d,.002,t,q*(w/2-r/2),0,d/2);b.k(w,r,d,.002,t,0,q>0?h-r:0,d/2)}b.k(w-.02,h-.02,.006,0,mat('mat','#f4f1ea'),0,.01,d*.4);
  const iw=w*.64,ih=h*.66,z=d*.4+.004;b.k(iw,ih,.002,0,mat('mat','#e7d9c1'),0,(h-ih)/2,z);b.g(new THREE.CircleGeometry(Math.min(iw,ih)*.24,40),mat('mat','#c96f45'),iw*.1,h*.59,z+.002);b.k(iw,ih*.3,.002,0,mat('mat','#2f5a50'),0,(h-ih)/2,z+.002);b.k(iw*.55,ih*.16,.002,0,mat('mat','#8fae9c'),-iw*.225,(h-ih)/2+ih*.3,z+.002)},
 spejl(b,w,h,d,c){b.k(w,h,d*.8,.008,mat('metal',c),0,0,d*.4);b.k(w-.03,h-.03,.004,0,mat('krom','#dfe8ea'),0,.015,d*.8+.002)},
 gardin(b,w,h,d,c){const m=mat('stof',c);m.side=2;b.g(new THREE.CylinderGeometry(.012,.012,w+.12,12),mat('metal','#2a2d2e'),0,h-.012,d/2,0,0,Math.PI/2);
  const sw=w*.24;for(const q of[-1,1]){const g=new THREE.PlaneGeometry(sw,h-.03,46,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(x/sw*44)*d*.3+Math.sin(x/sw*17)*.012)}g.computeVertexNormals();b.g(g,m,q*(w/2-sw/2),(h-.03)/2,d/2)}},
 tv(b,w,h,d,c){b.k(w,h,d*.5,.006,mat('lak','#16181a'),0,0,d*.6);b.k(w-.016,h-.022,.003,0,mat('blank','#0c1216'),0,.014,d*.86);b.k(w*.4,h*.4,d*.4,0,mat('mat','#16181a'),0,h*.3,d*.2)},
 lameller(b,w,h,d,c){b.k(w,h,.008,0,mat('mat','#2b2420'),0,0,.004);const N=Math.round(w/.052),t=mat('trae',c);for(let i=0;i<N;i++)b.k(.031,h,d-.008,0,t,-w/2+w/N*(i+.5),0,d/2+.004)},
 koekken(b,w,h,d,c){const m=mat('lak',c),k=mat('metal','#2a2d2e'),N=Math.max(1,Math.round(w/.6)),p=w/N,y=.9;b.k(w,.1,d-.1,0,mat('mat','#2b2f30'),0,0,-.03);b.k(w,y-.13,d-.05,0,m,0,.1,-.02);b.k(w+.01,.028,d,.004,mat('trae','#b98a5a'),0,y-.028,0);
  for(let i=0;i<N;i++){const x=-w/2+p*(i+.5);if(i%2){b.k(p-.006,y-.14,.02,.003,m,x,.105,d/2-.03);b.k(.16,.01,.014,.003,k,x,y-.09,d/2-.014)}else for(let j=0;j<3;j++){const H=(y-.14)/3;b.k(p-.006,H-.006,.02,.003,m,x,.105+j*H,d/2-.03);b.k(.16,.01,.014,.003,k,x,.105+(j+1)*H-.04,d/2-.014)}}
  if(h>1.5){const o=1.46;for(let i=0;i<N;i++){const x=-w/2+p*(i+.5);if(i===(N>1?1:0)&&N>2){b.k(p-.01,.05,.3,.006,mat('krom','#c6cbcc'),x,o+.02,-d/2+.16);b.k(.24,h-o-.07,.22,.004,mat('krom','#c6cbcc'),x,o+.07,-d/2+.12)}else{b.k(p-.004,h-o,.34,.003,m,x,o,-d/2+.17)}}}
  const kx=-w/2+p*(N>2?1.5:.5);b.k(.56,.006,.5,.002,mat('blank','#101416'),kx,y,.01);if(N>2){const s=w/2-p*.5-(N>3?p:0);b.k(.48,.004,.38,.001,mat('krom','#aab1b3'),s,y,.02);b.k(.4,.003,.3,.001,mat('metal','#6d7476'),s,y+.003,.02);b.c(.012,.014,.26,mat('krom','#c6cbcc'),s,y,-.2,12);b.k(.016,.016,.17,.006,mat('krom','#c6cbcc'),s,y+.25,-.12)}},
 koekkenoe(b,w,h,d,c){const m=mat('lak',c),N=Math.max(2,Math.round(w/.6)),p=(w-.02)/N;b.k(w-.08,.09,d-.12,0,mat('mat','#2b2f30'),0,0,0);b.k(w-.02,h-.12,d-.05,0,m,0,.09,0);b.k(w,.035,d,.006,mat('blank','#33383b'),0,h-.035,0);for(let i=0;i<N;i++)b.k(p-.006,h-.14,.014,.003,m,-w/2+.01+p*(i+.5),.095,d/2-.022);b.g(new THREE.SphereGeometry(.13,28,10,0,6.2832,1.9,1.25),mat('lak','#e9e2d3'),w*.22,h+.12,0);[['#d84a2b',0,0],['#f0b429',.06,.05],['#8fbf3f',-.05,.05]].forEach(([k,x,z])=>b.g(new THREE.SphereGeometry(.04,14,10),mat('lak',k),w*.22+x,h+.07,z))},
 koeleskab(b,w,h,d,c){const m=mat('metal',c),k=mat('metal','#4a4f51');b.k(w,h-.03,d-.05,.01,m,0,.03,-.025);const f=h*.36;b.k(w-.004,f-.036,.045,.014,m,0,.035,d/2-.022);b.k(w-.004,h-f-.006,.045,.014,m,0,f+.004,d/2-.022);b.k(.016,.4,.024,.007,k,-w/2+.05,f+.08,d/2+.012);b.k(.016,.26,.024,.007,k,-w/2+.05,f-.32,d/2+.012)},
 toilet(b,w,h,d,c){const m=mat('blank',c);b.k(w,.36,.17,.04,m,0,h-.38,-d/2+.085);b.g(new THREE.CylinderGeometry(.19,.13,.38,36),m,0,.19,.06);b.g(new THREE.CylinderGeometry(.195,.195,.04,36),m,0,.41,.07);b.k(w*.72,.4,.22,.05,m,0,0,-d/2+.16);b.k(.09,.008,.05,.003,mat('krom','#c6cbcc'),0,h-.02,-d/2+.085)},
 vask(b,w,h,d,c){const t=mat('trae',c),m=mat('blank','#fbfbf9'),k=mat('krom','#c6cbcc');b.k(w-.02,.46,d-.03,.006,t,0,.32,-.01);b.k(w-.03,.002,d-.02,0,mat('mat','#3a2c22'),0,.55,0);b.k(w,.07,d,.02,m,0,.78,0);b.k(w*.56,.003,d*.5,.001,mat('lak','#dfe3e3'),0,.85,.04);b.c(.014,.016,.13,k,0,.85,-d*.34,12);b.k(.018,.016,.12,.006,k,0,.97,-d*.34+.05);if(h>1.4)b.k(w*.9,Math.min(.85,h-1.1),.02,.008,mat('krom','#dfe8ea'),0,1.1,-d/2+.012)},
 bruser(b,w,h,d,c){const k=mat('krom','#c6cbcc'),g=mat('glas','#bfd8dc');b.k(w,.03,d,.01,mat('lak','#f3f4f2'),0,0,0);b.k(.008,h-.05,d,0,g,w/2-.005,.03,0);b.k(w*.45,h-.05,.008,0,g,w*.27,.03,d/2-.005);b.c(.012,.012,1.15,k,0,.95,-d/2+.05,12);b.k(.02,.02,.3,.006,k,0,2.05,-d/2+.19);b.c(.11,.11,.012,k,0,2.03,-d/2+.33,32)},
 badekar(b,w,h,d,c){const m=mat('blank',c),s=new THREE.Shape(),r=d/2;s.absarc(w/2-r,0,r,-Math.PI/2,Math.PI/2);s.absarc(-w/2+r,0,r,Math.PI/2,Math.PI*1.5);const i=new THREE.Path(),q=r-.05;i.absarc(w/2-r,0,q,-Math.PI/2,Math.PI/2);i.absarc(-w/2+r,0,q,Math.PI/2,Math.PI*1.5);s.holes.push(i);const g=new THREE.ExtrudeGeometry(s,{depth:h-.02,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,curveSegments:24});b.g(g,m,0,.01,0,Math.PI/2,0,0);const l=b.d.get(m);l[l.length-1].translate(0,h-.02,0);b.g(new THREE.CylinderGeometry(.5,.5,.02,48),mat('blank','#eef2f2'),0,0,0);const e=b.d.get(mat('blank','#eef2f2'));e[e.length-1].scale(w-.08,1,d-.08).translate(0,.14,0)},
 klaver(b,w,h,d,c){const m=mat('blank',c);b.k(w,h,d*.5,.01,m,0,0,-d*.25);b.k(w,.12,d*.55,.012,m,0,.6,d*.2);b.k(w-.14,.02,.15,.002,mat('lak','#f7f5ee'),0,.72,d*.36);const N=Math.round((w-.14)/.0236);for(let i=0;i<N;i++)if([0,1,3,4,5].includes(i%7))b.k(.012,.012,.09,.001,mat('mat','#111'),-w/2+.07+(i+1)*.0236,.735,d*.335);for(const x of[-1,1])b.k(.06,.6,.07,.01,m,x*(w/2-.05),0,d*.4)},
 pejs(b,w,h,d,c){const m=mat('lak',c),s=Math.min(.2,w*.16),y0=Math.min(.42,h*.34),o=Math.min(.64,h*.45),n=Math.max(3,Math.round((w-2*s-.12)/.13));b.k(w,y0,d,.012,m,0,0,0);b.k(w,h-y0-o,d,.012,m,0,y0+o,0);for(const q of[-1,1])b.k(s,o,d,.012,m,q*(w-s)/2,y0,0);b.k(w-2*s,.02,d*.62,.004,mat('metal','#2b2a28'),0,y0,0);
  for(let i=0;i<n;i++){const H=o*(.34+rnd()*.32),x=(i/(n-1)-.5)*(w-2*s-.18);b.g(new THREE.ConeGeometry(.045,H,9),mat('lys','#ffae58'),x,y0+.02+H/2,(rnd()-.5)*.08)}},
 kasse(b,w,h,d,c){b.k(w,h,d,.02,mat('lak',c),0,0,0)},
 soejle(b,w,h,d,c){const m=mat('metal',c);b.c(w/2,w/2,h,m,0,0,0,8);b.c(w*.75,w*.85,.03,m,0,0,0,8);b.c(w*.52,w*.52,.02,m,0,h*.46,0,8);b.c(w*.52,w*.52,.02,m,0,h*.63,0,8)}
};
F.enkeltseng=F.seng;
function skuffer(b,w,h,d,c,R,K,f){const t=mat('trae',c),k=mat('metal','#2a2d2e'),H=(h-f-.03)/R,B=(w-.03)/K;b.k(w,h-f,d-.015,.006,t,0,f,-.0075);for(let i=0;i<R;i++)for(let j=0;j<K;j++){const x=-w/2+.015+B*(j+.5),y=f+.015+H*i;b.k(B-.006,H-.006,.016,.003,t,x,y+.003,d/2-.012);b.g(new THREE.SphereGeometry(.013,12,8),k,x,y+H*(R>1?.55:.72),d/2+.008)}for(const x of[-1,1])for(const z of[-1,1])b.ben(t,x*(w/2-.08),z*(d/2-.07),f+.01,.018,.02,x,z)}

/* udsigten bag ruderne: himmel og uskarpt grønt */
const ude=n=>farvet(flade(256,(g,t)=>{const a=g.createLinearGradient(0,0,0,t);(n?['#16233f','#2a3a5c','#3b4460','#141d22','#0e1518']:['#cfe4f2','#eaf3f6','#f7f6ee','#a9bf98','#86a477']).forEach((c,i)=>a.addColorStop([0,.4,.56,.62,1][i],c));g.fillStyle=a;g.fillRect(0,0,t,t);g.filter='blur(7px)';for(let i=0;i<34;i++){g.fillStyle=n?`rgba(12,24,24,.6)`:`rgba(${90+rnd()*50|0},${125+rnd()*45|0},${80+rnd()*30|0},.55)`;g.beginPath();g.arc(rnd()*t,t*(.62+rnd()*.12),10+rnd()*22,0,7);g.fill()}},1));
export const UDE={dag:ude(0),aften:ude(1)};
export const udeMat=new THREE.MeshBasicMaterial({map:UDE.dag,side:2});
F.vindue=(b,w,h,d,c)=>{const m=mat('lak',c),r=.045,N=Math.max(1,Math.round(w/.8));for(const q of[-1,1]){b.k(r,h,.08,.004,m,q*(w/2-r/2),0,-.05);b.k(w,r,.08,.004,m,0,q>0?h-r:0,-.05)}for(let i=1;i<N;i++)b.k(r,h,.06,.004,m,-w/2+w/N*i,0,-.05);if(h>1.7)b.k(w,r*.8,.05,.004,m,0,h*.68,-.05);b.k(w+.06,.022,.13,.005,m,0,-.022,.02);
 b.k(w-.03,h-.03,.004,0,mat('glas','#cfe2e6'),0,.015,-.05)};
F.doer=(b,w,h,d,c)=>{const m=mat('lak',c),r=.06;for(const q of[-1,1])b.k(r,h+r,.13,.004,m,q*(w/2+r/2),0,-.05);b.k(w,r,.13,.004,m,0,h,-.05);b.k(w-.006,h-.006,.04,.003,m,0,.003,-.05);for(const[y,H]of[[.12,h*.36],[h*.46,h*.47]])b.k(w-.26,H,.012,.004,mat('lak',lys(c,-.04)),0,y,-.026);b.c(.011,.011,.05,mat('metal','#2a2d2e'),w/2-.08,1.0,-.01,10);b.k(.12,.016,.018,.007,mat('metal','#2a2d2e'),w/2-.13,1.02,.02)};
F.aabning=(b,w,h,d,c)=>{const m=mat('lak',c),r=.05;for(const q of[-1,1])b.k(r,h+r,.13,.004,m,q*(w/2+r/2),0,-.05);b.k(w,r,.13,.004,m,0,h,-.05)};

export function byg(t){sd=11+t.t.length*97;const b=new Bord();F[t.t](b,t.w/100,t.h/100,t.d/100,t.c);const g=b.faerdig();
 if(t.t==='vindue'){const p=new THREE.Mesh(new THREE.PlaneGeometry(t.w/100-.02,t.h/100-.02),udeMat);p.position.set(0,t.h/200,-.092);p.userData.m=udeMat;p.userData.ude=1;g.add(p)}
 return g}
