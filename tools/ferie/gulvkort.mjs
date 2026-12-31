/* Regner ud, hvor man kan gå i villaen og ved strandbaren: højden af møblerne i felter på 20 cm.
   Kør: node tools/ferie/gulvkort.mjs [base]  ->  cases/ferie-gulv.json */
import { createRequire } from 'module'; import fs from 'fs'; const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright');
const base=process.argv[2]||'http://127.0.0.1:8126', b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist']});
const p=await (await b.newContext({viewport:{width:500,height:360}})).newPage(); await p.addInitScript(()=>{window.SOLVIG_STOP=1;}); await p.goto(base+'/cases/ferie-3d.html'); await p.waitForFunction(()=>window.SOLVIG_OK&&SOLVIG.strand(),null,{timeout:120000});
const ud={};
for(const [k,i] of [['s',0],['l',5],['h',9],['b',-1]]){
 if(i>=0){await p.evaluate(i=>SOLVIG.jump(2,i,0),i); for(let n=0;n<60&&!(await p.evaluate(()=>SOLVIG.fin()));n++){await p.waitForTimeout(400);await p.evaluate(()=>SOLVIG.step(.02,1));}}
 ud[k]=await p.evaluate(({k})=>{const C=.2,X0=k==='b'?-20:-7.6,X1=-X0,Z0=k==='b'?-5.4:-14.4,Z1=k==='b'?16:9.4,nx=Math.round((X1-X0)/C),nz=Math.round((Z1-Z0)/C),top=new Float32Array(nx*nz),gulv=new Uint8Array(nx*nz),L=[];
  if(k==='b'){const B=SOLVIG.BAR,c=Math.cos(-B.ry),s=Math.sin(-B.ry);for(const m of SOLVIG.strand().G)if(m.isInstancedMesh)for(let j=0;j<m.count;j++){const M=Array.from(m.instanceMatrix.array.slice(j*16,j*16+16));if(Math.hypot(M[12]-B.x,M[14]-B.z)>32)continue;L.push([m.geometry,(x,y,z)=>{const X=M[0]*x+M[4]*y+M[8]*z+M[12]-B.x,Y=M[1]*x+M[5]*y+M[9]*z+M[13]-B.y,Z=M[2]*x+M[6]*y+M[10]*z+M[14]-B.z;return[X*c+Z*s,Y,-X*s+Z*c];},m.material.opacity<1]);}}
  else SOLVIG.fine()[k].traverse(m=>{if(m.isMesh)L.push([m.geometry,(x,y,z)=>[x,y,z],m.material.transparent]);});
  const jord=new Float32Array(nx*nz);if(k==='b'){const B=SOLVIG.BAR,c=Math.cos(B.ry),q=Math.sin(B.ry);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=X0+(i+.5)*C,z=Z0+(j+.5)*C;jord[j*nx+i]=Math.abs(x)<7.6&&z<3.4?0:SOLVIG.H(B.x+x*c+z*q,B.z-x*q+z*c)-B.y;}}
  let tri=0;const put=(x,z,y)=>{const i=Math.floor((x-X0)/C),j=Math.floor((z-Z0)/C);if(i<0||j<0||i>=nx||j>=nz)return;const n=j*nx+i;y-=jord[n];if(Math.abs(y)<.075)gulv[n]=1;if(y>.13&&y<1.72&&y>top[n])top[n]=y;};
  for(const[g,f,glas]of L){const P=g.attributes.position,I=g.index,n=I?I.count:P.count;for(let t=0;t<n;t+=3){const v=[0,1,2].map(q=>{const a=I?I.getX(t+q):t+q;return f(P.getX(a),P.getY(a),P.getZ(a));});tri++;const lo=Math.min(v[0][1],v[1][1],v[2][1]),hi=Math.max(v[0][1],v[1][1],v[2][1]);if(hi<-1.6||lo>1.75)continue;const e=Math.max(Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1],v[0][2]-v[1][2]),Math.hypot(v[0][0]-v[2][0],v[0][1]-v[2][1],v[0][2]-v[2][2]),Math.hypot(v[2][0]-v[1][0],v[2][1]-v[1][1],v[2][2]-v[1][2])),s=Math.min(260,Math.max(1,Math.ceil(e/.09)));for(let a=0;a<=s;a++)for(let c=0;c<=s-a;c++){const u=a/s,w=c/s,q=1-u-w;put(v[0][0]*q+v[1][0]*u+v[2][0]*w,v[0][2]*q+v[1][2]*u+v[2][2]*w,v[0][1]*q+v[1][1]*u+v[2][1]*w);}}}
  let s='';for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const n=j*nx+i,h=top[n]>0?Math.min(17,Math.max(1,Math.round(top[n]*10))):0;s+=(gulv[n]||k==='b'?0:18)+h<36?((gulv[n]||k==='b'?0:18)+h).toString(36):'z';}return{x:X0,z:Z0,nx,nz,s,tri};},{k});
 console.log(k,ud[k].nx,ud[k].nz,ud[k].tri); }
/* pak ens tegn sammen */
for(const k in ud){ud[k].s=ud[k].s.replace(/(.)\1{3,}/g,(m,c)=>c+'('+m.length+')');delete ud[k].tri;}
fs.writeFileSync(new URL('../../cases/ferie-gulv.json',import.meta.url),JSON.stringify(ud)); console.log(JSON.stringify(ud).length,'tegn');
const vis=o=>{const s=o.s.replace(/(.)\((\d+)\)/g,(m,c,n)=>c.repeat(+n));let u='';for(let j=0;j<o.nz;j++){for(let i=0;i<o.nx;i++){const v=parseInt(s[j*o.nx+i],36);u+=v===0?'.':v<18?(v<6?'o':'#'):v===18?' ':'x';}u+='\n';}return u;}; fs.writeFileSync('/tmp/gulv.txt',Object.entries(ud).map(([k,o])=>k+'\n'+vis(o)).join('\n')); await b.close();
