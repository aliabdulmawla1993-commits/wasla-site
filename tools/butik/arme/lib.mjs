import {NodeIO} from '@gltf-transform/core'; import {ALL_EXTENSIONS} from '@gltf-transform/extensions'; import {MeshoptDecoder,MeshoptEncoder} from 'meshoptimizer';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
export const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder});
export const mul=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
export const dir=(m,p)=>{const q=[m[0]*p[0]+m[4]*p[1]+m[8]*p[2],m[1]*p[0]+m[5]*p[1]+m[9]*p[2],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]],l=Math.hypot(...q)||1;return q.map(v=>v/l);};
export function dele(d){const L=[];for(const n of d.getRoot().listNodes()){const me=n.getMesh();if(!me)continue;const M=n.getWorldMatrix();for(const p of me.listPrimitives()){const a=p.getAttribute('POSITION'),N=a.getCount(),P=new Float32Array(N*3),e=[];for(let i=0;i<N;i++){a.getElement(i,e);const q=mul(M,e);P.set(q,i*3);}const I=p.getIndices()?Array.from(p.getIndices().getArray()):[...Array(N).keys()];L.push({n,p,M,P,I});}}return L;}
export function find(L){let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const q of L)for(let i=0;i<q.P.length;i+=3)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],q.P[i+k]);hi[k]=Math.max(hi[k],q.P[i+k]);}
 const S=hi[1]-lo[1],R=260,c=S/R,nx=Math.ceil((hi[0]-lo[0])/c)+1,ny=R+1,g=new Uint8Array(nx*ny);
 for(const q of L)for(let t=0;t<q.I.length;t+=3){const v=[0,1,2].map(k=>[(q.P[q.I[t+k]*3]-lo[0])/c,(q.P[q.I[t+k]*3+1]-lo[1])/c]),s=Math.max(1,Math.ceil(Math.max(Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]),Math.hypot(v[0][0]-v[2][0],v[0][1]-v[2][1]))*1.5));for(let a=0;a<=s;a++)for(let b=0;b<=s-a;b++){const u=a/s,w=b/s,x=Math.round(v[0][0]*(1-u-w)+v[1][0]*u+v[2][0]*w),y=Math.round(v[0][1]*(1-u-w)+v[1][1]*u+v[2][1]*w);if(x>=0&&y>=0&&x<nx&&y<ny)g[y*nx+x]=1;}}
 const low=x=>{for(let y=0;y<ny;y++)if(g[y*nx+x])return y;return -1;},high=x=>{for(let y=ny-1;y>=0;y--)if(g[y*nx+x])return y;return -1;};
 let sx=0,sn=0;for(const q of L)for(let i=0;i<q.P.length;i+=3)if(q.P[i+1]>hi[1]-.07*S){sx+=q.P[i];sn++;}const cx=sx/sn,ci=Math.round((cx-lo[0])/c);
 const side=s=>{let best=null;for(let x=ci+s*Math.round(.10*R);x>2&&x<nx-3;x+=s){const a=low(x),b=low(x+s*2);if(a<0||b<0)continue;const j=b-a;if(j>.10*R&&(!best||j>best.j))best={x:x+s*2,j,y:b};}if(!best)return null;let x=best.x,ya=low(x);/* yderst */let xe=s>0?nx-1:0;while(low(xe)<0)xe-=s;const w=Math.round(.05*R);let my=0,mn=0,mx=0;for(let k=0;k<w;k++){const X=xe-s*k,a=low(X),b=high(X);if(a<0)continue;my+=(a+b)/2;mx+=X;mn++;}
  const yt=high(x);return{xa:lo[0]+x*c,ya:lo[1]+ya*c,yt:lo[1]+yt*c,m0:[lo[0]+x*c,lo[1]+(ya+yt)/2*c],m1:[lo[0]+mx/mn*c,lo[1]+my/mn*c],xe:lo[0]+xe*c,j:best.j/R};};
 const r=side(1),l=side(-1);for(const q of[r,l])if(q)q.a=Math.atan2(q.m0[1]-q.m1[1],Math.abs(q.m1[0]-q.m0[0]));
 return{lo,hi,S,c,nx,ny,g,cx,r,l};}
