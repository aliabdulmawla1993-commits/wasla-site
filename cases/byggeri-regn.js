/* Regnestykkerne bag bygningsvisningen: net, kollisioner, plansnit og mængder. Ingen afhængigheder, så den også kan køre i baggrunden. */
export const SVC=['vand','vent','el','spr'],TR=['bet','fac','ind','vand','vent','el','spr','andet'];

/* saml bygningsdele til ét net */
export class Net{
 constructor(){this.p=[];this.x=[];this.el=[];this.part=[];}
 start(o){this.el.push({cls:'',nm:'',tr:'andet',st:0,len:0,...o,i0:this.x.length,i1:0});}
 stop(){this.el[this.el.length-1].i1=this.x.length;}
 raw(v,f,c,a=1){const o=this.p.length/3,i0=this.x.length;for(let i=0;i<v.length;i++)this.p.push(v[i]);for(let i=0;i<f.length;i++)this.x.push(f[i]+o);this.part.push({e:this.el.length-1,i0,i1:this.x.length,c,a});}
 box(b,c,a){const[x0,x1,y0,y1,z0,z1]=b;this.raw([x0,y0,z0,x1,y0,z0,x1,y1,z0,x0,y1,z0,x0,y0,z1,x1,y0,z1,x1,y1,z1,x0,y1,z1],[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,6,2,3,7,6,0,4,7,0,7,3,1,2,6,1,6,5],c,a);}
 rod(ax,b,c,a,n=10){const v=[],f=[],A={x:[0,2,4],y:[2,4,0],z:[4,0,2]}[ax],m=k=>(b[k]+b[k+1])/2,r=k=>(b[k+1]-b[k])/2,P=[0,0,0];
  for(const s of[0,1])for(let i=0;i<n;i++){const t=i/n*Math.PI*2;P[A[0]/2]=b[A[0]+s];P[A[1]/2]=m(A[1])+r(A[1])*Math.cos(t);P[A[2]/2]=m(A[2])+r(A[2])*Math.sin(t);v.push(...P);}
  for(let i=0;i<n;i++){const j=(i+1)%n;f.push(i,j,n+j,i,n+j,n+i);if(i>1)f.push(0,i,i-1,n,n+i-1,n+i);}this.raw(v,f,c,a);}
 /* profil i (z,y) trukket langs x */
 prism(pts,x0,x1,c,a){const n=pts.length,v=[],f=[];for(const x of[x0,x1])for(const p of pts)v.push(x,p[1],p[0]);let s=0;for(let i=0;i<n;i++){const q=pts[(i+1)%n];s+=pts[i][0]*q[1]-q[0]*pts[i][1];}
  const t=s>0;const T=(a,b,c)=>t?f.push(a,b,c):f.push(a,c,b);for(let i=1;i<n-1;i++){T(0,i,i+1);T(n,n+i+1,n+i);}for(let i=0;i<n;i++){const j=(i+1)%n;T(i,n+i,n+j);T(i,n+j,j);}this.raw(v,f,c,a);}
 done(name,st){return finish({name,st,el:this.el,part:this.part,pos:new Float32Array(this.p),idx:new Uint32Array(this.x)});}
}
/* yderpunkter og rumfang for hver del */
export function finish(M){const{pos,idx}=M;for(const e of M.el){const b=[1/0,-1/0,1/0,-1/0,1/0,-1/0];let v=0;const ox=pos[idx[e.i0]*3]||0,oy=pos[idx[e.i0]*3+1]||0,oz=pos[idx[e.i0]*3+2]||0;
  for(let i=e.i0;i<e.i1;i+=3){const a=idx[i]*3,p=idx[i+1]*3,q=idx[i+2]*3;for(const k of[a,p,q])for(let j=0;j<3;j++){const w=pos[k+j];if(w<b[j*2])b[j*2]=w;if(w>b[j*2+1])b[j*2+1]=w;}
   const ax=pos[a]-ox,ay=pos[a+1]-oy,az=pos[a+2]-oz,bx=pos[p]-ox,by=pos[p+1]-oy,bz=pos[p+2]-oz,cx=pos[q]-ox,cy=pos[q+1]-oy,cz=pos[q+2]-oz;v+=ax*(by*cz-bz*cy)-ay*(bx*cz-bz*cx)+az*(bx*cy-by*cx);}
  e.b=b;e.vol=Math.abs(v/6);}
 return M;}

/* ---------- kollisioner ---------- */
/* linjestykke mod trekant */
function seg(P,p,q,a,b,c){const dx=P[q]-P[p],dy=P[q+1]-P[p+1],dz=P[q+2]-P[p+2],e1x=P[b]-P[a],e1y=P[b+1]-P[a+1],e1z=P[b+2]-P[a+2],e2x=P[c]-P[a],e2y=P[c+1]-P[a+1],e2z=P[c+2]-P[a+2];
 const hx=dy*e2z-dz*e2y,hy=dz*e2x-dx*e2z,hz=dx*e2y-dy*e2x,d=e1x*hx+e1y*hy+e1z*hz;if(Math.abs(d)<1e-12)return false;const f=1/d,sx=P[p]-P[a],sy=P[p+1]-P[a+1],sz=P[p+2]-P[a+2],u=f*(sx*hx+sy*hy+sz*hz);if(u<0||u>1)return false;
 const qx=sy*e1z-sz*e1y,qy=sz*e1x-sx*e1z,qz=sx*e1y-sy*e1x,v=f*(dx*qx+dy*qy+dz*qz);if(v<0||u+v>1)return false;const t=f*(e2x*qx+e2y*qy+e2z*qz);return t>=0&&t<=1;}
function tris(M,e,B){const{pos:P,idx:I}=M,o=[];for(let i=e.i0;i<e.i1;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;let ok=true;for(let j=0;j<3&&ok;j++){if(Math.max(P[a+j],P[b+j],P[c+j])<B[j*2]||Math.min(P[a+j],P[b+j],P[c+j])>B[j*2+1])ok=false;}if(ok)o.push(a,b,c);}return o;}
function inside(M,e,x,y,z){const{pos:P,idx:I}=M;let n=0;for(let i=e.i0;i<e.i1;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3;const ay=P[a+1]-y,az=P[a+2]-z,by=P[b+1]-y,bz=P[b+2]-z,cy=P[c+1]-y,cz=P[c+2]-z,u=by*cz-bz*cy,v=cy*az-cz*ay,w=ay*bz-az*by;if((u<0||v<0||w<0)&&(u>0||v>0||w>0))continue;const s=u+v+w;if(!s)continue;if((u*P[a]+v*P[b]+w*P[c])/s>x)n++;}return n%2===1;}
const TOL=.01;
function meet(M,a,b,B){const p=tris(M,a,B),q=tris(M,b,B),P=M.pos;for(let i=0;i<p.length;i+=3){const a0=p[i],a1=p[i+1],a2=p[i+2];const x0=Math.min(P[a0],P[a1],P[a2]),x1=Math.max(P[a0],P[a1],P[a2]),y0=Math.min(P[a0+1],P[a1+1],P[a2+1]),y1=Math.max(P[a0+1],P[a1+1],P[a2+1]),z0=Math.min(P[a0+2],P[a1+2],P[a2+2]),z1=Math.max(P[a0+2],P[a1+2],P[a2+2]);
  for(let j=0;j<q.length;j+=3){const b0=q[j],b1=q[j+1],b2=q[j+2];if(Math.max(P[b0],P[b1],P[b2])<x0||Math.min(P[b0],P[b1],P[b2])>x1||Math.max(P[b0+1],P[b1+1],P[b2+1])<y0||Math.min(P[b0+1],P[b1+1],P[b2+1])>y1||Math.max(P[b0+2],P[b1+2],P[b2+2])<z0||Math.min(P[b0+2],P[b1+2],P[b2+2])>z1)continue;
   if(seg(P,a0,a1,b0,b1,b2)||seg(P,a1,a2,b0,b1,b2)||seg(P,a2,a0,b0,b1,b2)||seg(P,b0,b1,a0,a1,a2)||seg(P,b1,b2,a0,a1,a2)||seg(P,b2,b0,a0,a1,a2))return true;}}
 const I=M.idx,k=I[a.i0]*3,l=I[b.i0]*3;return inside(M,b,P[k],P[k+1],P[k+2])||inside(M,a,P[l],P[l+1],P[l+2]);}
const bear=e=>e.tr==='bet'&&/Beam|Column/.test(e.cls);
export function clashes(M,max=2000,tick){const l=[];M.el.forEach((e,i)=>{if(e.i1>e.i0&&(SVC.includes(e.tr)||bear(e)))l.push(i);});l.sort((a,b)=>M.el[a].b[0]-M.el[b].b[0]);const out=[];
 for(let i=0;i<l.length;i++){if(tick&&i%200===0)tick(i/l.length);const a=M.el[l[i]],p=a.b;for(let j=i+1;j<l.length;j++){const b=M.el[l[j]],q=b.b;if(q[0]>p[1]-TOL)break;if(a.tr===b.tr)continue;
   const oz=Math.min(p[5],q[5])-Math.max(p[4],q[4]);if(oz<TOL)continue;const oy=Math.min(p[3],q[3])-Math.max(p[2],q[2]);if(oy<TOL)continue;const ox=Math.min(p[1],q[1])-Math.max(p[0],q[0]);if(ox<TOL)continue;
   const B=[Math.max(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[2],q[2]),Math.min(p[3],q[3]),Math.max(p[4],q[4]),Math.min(p[5],q[5])];if(!meet(M,a,b,B))continue;
   out.push({a:l[i],b:l[j],o:Math.min(ox,oy,oz),st:Math.max(a.st,b.st),p:[(B[0]+B[1])/2,(B[2]+B[3])/2,(B[4]+B[5])/2]});if(out.length>=max)return out;}}
 return out.sort((a,b)=>a.st-b.st||b.o-a.o);}

/* ---------- plan ---------- */
/* vandret snit gennem én del: lukkede kurver i (x,z) */
export function loops(M,e,y){const{pos:P,idx:I}=M,S=[];for(let i=e.i0;i<e.i1;i+=3){const r=[];for(let k=0;k<3;k++){const a=I[i+k]*3,b=I[i+(k+1)%3]*3,u=P[a+1]-y,v=P[b+1]-y;if((u<0)!==(v<0)){const t=u/(u-v);r.push(P[a]+(P[b]-P[a])*t,P[a+2]+(P[b+2]-P[a+2])*t);}}if(r.length===4&&Math.hypot(r[0]-r[2],r[1]-r[3])>1e-5)S.push(r);}
 const key=(x,z)=>Math.round(x*500)+','+Math.round(z*500),at=new Map();S.forEach((s,i)=>{for(const k of[key(s[0],s[1]),key(s[2],s[3])]){const l=at.get(k);l?l.push(i):at.set(k,[i]);}});
 const used=new Uint8Array(S.length),out=[];for(let i=0;i<S.length;i++){if(used[i])continue;used[i]=1;const l=[[S[i][0],S[i][1]],[S[i][2],S[i][3]]],k0=key(...l[0]);let shut=false;for(;;){const k=key(...l[l.length-1]);if(l.length>2&&k===k0){l.pop();shut=true;break;}const n=(at.get(k)||[]).find(j=>!used[j]);if(n===undefined)break;used[n]=1;const s=S[n];l.push(key(s[0],s[1])===k?[s[2],s[3]]:[s[0],s[1]]);}out.push({l:slim(l),shut});}
 return out;}
function slim(l){if(l.length<4)return l;return l.filter((p,i)=>{const a=l[(i-1+l.length)%l.length],b=l[(i+1)%l.length];return Math.abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))>1e-5;});}
/* hvor højt oppe planen skæres: 1,2 m over gulvet på etagen */
export function cutY(M,s){const y=[];for(const e of M.el)if(e.st===s&&/Wall/.test(e.cls)&&e.b[3]-e.b[2]>1.5)y.push(e.b[2]);if(!y.length)for(const e of M.el)if(e.st===s&&/Column|Door/.test(e.cls))y.push(e.b[2]);if(!y.length)return M.st[s].y+1.2;y.sort((a,b)=>a-b);return y[y.length>>1]+1.2;}

/* ---------- mængder ---------- */
export function amounts(M){const o={},rows={};for(const e of M.el){const t=o[e.tr]||(o[e.tr]={n:0,len:0,vol:0});t.n++;t.len+=e.len;t.vol+=e.vol;const k=e.tr+'|'+e.cls,r=rows[k]||(rows[k]={tr:e.tr,cls:e.cls,n:0,len:0,vol:0});r.n++;r.len+=e.len;r.vol+=e.vol;}
 return{tr:o,rows:Object.values(rows).sort((a,b)=>TR.indexOf(a.tr)-TR.indexOf(b.tr)||b.n-a.n)};}
