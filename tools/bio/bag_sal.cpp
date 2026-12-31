// Lysbager til biografsalen: tre grupper lamper (0 = salens lys, 1 = venstre halvdel af lærredet, 2 = højre halvdel) gemmes hver for sig, så filmen kan farve salen, mens den kører.
#include <cstdio>
#include <cstdlib>
#include <cstdint>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstring>
#include <omp.h>
typedef struct D_* RTCDevice; typedef struct S_* RTCScene; typedef struct G_* RTCGeometry;
struct alignas(16) RTCRay{float ox,oy,oz,tnear,dx,dy,dz,time,tfar;unsigned mask,id,flags;};
struct alignas(16) RTCHit{float nx,ny,nz,u,v;unsigned prim,geom,inst[1],instp[1];};
struct RTCRayHit{RTCRay ray;RTCHit hit;};
extern "C"{RTCDevice rtcNewDevice(const char*);RTCScene rtcNewScene(RTCDevice);RTCGeometry rtcNewGeometry(RTCDevice,int);void* rtcSetNewGeometryBuffer(RTCGeometry,int,unsigned,int,size_t,size_t);void rtcCommitGeometry(RTCGeometry);unsigned rtcAttachGeometry(RTCScene,RTCGeometry);void rtcCommitScene(RTCScene);void rtcIntersect1(RTCScene,RTCRayHit*,void*);void rtcOccluded1(RTCScene,RTCRay*,void*);void rtcSetSceneBuildQuality(RTCScene,int);int rtcGetDeviceError(RTCDevice);}
struct V{float x,y,z;}; static inline V operator+(V a,V b){return{a.x+b.x,a.y+b.y,a.z+b.z};} static inline V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};} static inline V operator*(V a,float s){return{a.x*s,a.y*s,a.z*s};} static inline V operator*(V a,V b){return{a.x*b.x,a.y*b.y,a.z*b.z};}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};} static inline V norm(V a){float l=std::sqrt(dot(a,a));return a*(1/(l>1e-12f?l:1e-12f));}
struct Rng{uint64_t s; inline float f(){s^=s<<13;s^=s>>7;s^=s<<17;return ((s*0x2545F4914F6CDD1DULL)>>40)*(1.f/16777216.f);}};
static uint64_t mix64(uint64_t z){z=(z^(z>>30))*0xbf58476d1ce4e5b9ULL;z=(z^(z>>27))*0x94d049bb133111ebULL;return (z^(z>>31))|1;}
struct Mat{V alb;float trans;};
struct Lampe{V p,n;V e;float A;V a,b,c;float ned;};
static std::vector<V> P;static std::vector<uint32_t> T;static std::vector<uint32_t> M;static std::vector<Mat> mat;static std::vector<Lampe> L;static RTCScene sc;
static V SUN;static float SUNR=.02f;
static inline void bas(V n,V&t,V&b){float s=std::copysign(1.f,n.z),a=-1/(s+n.z),c=n.x*n.y*a;t={1+s*n.x*n.x*a,s*c,-s*n.x};b={c,s+n.y*n.y*a,-n.y};}
static inline V cosd(V n,Rng&r){float u=r.f(),v=r.f()*6.2831853f,q=std::sqrt(u);V t,b;bas(n,t,b);return norm(t*(q*std::cos(v))+b*(q*std::sin(v))+n*std::sqrt(std::max(0.f,1-u)));}
static inline bool skygge(V o,V d,float t){RTCRay r;r.ox=o.x;r.oy=o.y;r.oz=o.z;r.tnear=0;r.dx=d.x;r.dy=d.y;r.dz=d.z;r.time=0;r.tfar=t;r.mask=-1;r.id=0;r.flags=0;rtcOccluded1(sc,&r,nullptr);return r.tfar<0;}
static inline V himmel(V d){float h=d.y; if(h<0){float k=.30f+.25f*std::exp(h*6);return{k*.95f,k,k*1.05f};} float az=std::max(0.f,d.x*SUN.x+d.z*SUN.z);float g=.78f+.42f*std::exp(-h*3.2f)+.55f*std::pow(az,4)*std::exp(-h*3.f);return{g,g,g};}
// lampevalg pr. 0,75 m celle
static V gmin;static int gx,gy,gz;static const float GC=1.f;static std::vector<float> cdf[3];static std::vector<float> csum[3];static std::vector<uint32_t> LG[3];
static void lampegitter(V lo,V hi){gmin=lo;gx=(int)std::ceil((hi.x-lo.x)/GC);gy=(int)std::ceil((hi.y-lo.y)/GC);gz=(int)std::ceil((hi.z-lo.z)/GC);for(size_t l=0;l<L.size();l++)LG[std::min(2,std::max(0,(int)(L[l].ned+.5f)))].push_back((uint32_t)l);for(int G=0;G<3;G++){size_t n=LG[G].size();cdf[G].assign((size_t)gx*gy*gz*n,0);csum[G].assign((size_t)gx*gy*gz,0);if(!n)continue;
 #pragma omp parallel for schedule(dynamic,16)
 for(int c=0;c<gx*gy*gz;c++){int i=c%gx,j=(c/gx)%gy,k=c/gx/gy;V m={lo.x+(i+.5f)*GC,lo.y+(j+.5f)*GC,lo.z+(k+.5f)*GC};Rng r{mix64(c+99)};float s=0;for(size_t q0=0;q0<n;q0++){size_t l=LG[G][q0];V d=L[l].p-m;float q=dot(d,d)+.25f;int vis=0;for(int t=0;t<5;t++){V o={m.x+(r.f()-.5f)*GC,m.y+(r.f()-.5f)*GC,m.z+(r.f()-.5f)*GC};V e=L[l].p+L[l].n*.01f-o;float le=std::sqrt(dot(e,e));if(!skygge(o,e*(1/le),le*.995f))vis++;}
   float w=(L[l].e.x*.3f+L[l].e.y*.6f+L[l].e.z*.1f)*L[l].A/q*(vis?1.f:.06f);s+=w;cdf[G][(size_t)c*n+q0]=s;}csum[G][c]=s;}}}
static inline V lampelys(V x,V n,Rng&r,int G){if(LG[G].empty())return{0,0,0};int i=std::min(gx-1,std::max(0,(int)((x.x-gmin.x)/GC))),j=std::min(gy-1,std::max(0,(int)((x.y-gmin.y)/GC))),k=std::min(gz-1,std::max(0,(int)((x.z-gmin.z)/GC)));size_t c=((size_t)k*gy+j)*gx+i,N=LG[G].size();float s=csum[G][c];if(s<=0)return{0,0,0};float u=r.f()*s;const float*b=&cdf[G][c*N];size_t l=std::lower_bound(b,b+N,u)-b;if(l>=N)l=N-1;float pr=(b[l]-(l?b[l-1]:0))/s;if(pr<=0)return{0,0,0};const Lampe&q=L[LG[G][l]];float su=std::sqrt(r.f()),v=r.f();V p=q.a*(1-su)+q.b*(su*(1-v))+q.c*(su*v);V d=p-x;float d2=dot(d,d),le=std::sqrt(d2);d=d*(1/le);float cn=dot(n,d);if(cn<=0)return{0,0,0};float cl=-dot(q.n,d);if(cl<=0)return{0,0,0};if(skygge(x,d,le-.004f))return{0,0,0};float g=cn*cl/std::max(d2,.0025f)*q.A/(pr*3.14159265f);return q.e*std::min(g,60.f);}
struct Ud{V a[3];float bag;int n;};
// én lysvej fra punkt x med normal n
static void vej(V x,V n,Rng&r,V*ud,int&bag){V th={1,1,1};
 for(int b=0;b<7;b++){
  for(int G=0;G<3;G++)ud[G]=ud[G]+th*lampelys(x,n,r,G);
  V d=cosd(n,r);RTCRayHit h;h.ray.ox=x.x;h.ray.oy=x.y;h.ray.oz=x.z;h.ray.dx=d.x;h.ray.dy=d.y;h.ray.dz=d.z;h.ray.tnear=0;h.ray.tfar=1e9f;h.ray.mask=-1;h.ray.time=0;h.ray.flags=0;h.ray.id=0;h.hit.geom=-1;h.hit.inst[0]=-1;rtcIntersect1(sc,&h,nullptr);
  if(h.hit.geom==(unsigned)-1)return;
  V g=norm({h.hit.nx,h.hit.ny,h.hit.nz});const Mat&m=mat[M[h.hit.prim]];bool bk=dot(g,d)>0;if(b==0&&bk&&m.trans<=0&&h.ray.tfar<1.5f){bag=1;return;}
  V p=x+d*h.ray.tfar;if(bk)g=g*-1.f;if(m.trans>0&&r.f()<m.trans)g=g*-1.f;x=p+g*.0012f;n=g;th=th*m.alb;float q=std::max(th.x,std::max(th.y,th.z));if(b>2){if(r.f()>q)return;th=th*(1/q);}
 }}
template<class A>static void laes(FILE*f,std::vector<A>&v,size_t n){v.resize(n);if(n&&fread(v.data(),sizeof(A),n,f)!=n){fprintf(stderr,"kort fil\n");exit(1);}}
struct Oe{V O,du,dv,n;float u0,v0,u1,v1,dens;int x,y,w,h;};
int main(int c,char**v){ // bag ind.bin ud.bin sppTekst sppPunkt
 FILE*f=fopen(v[1],"rb");uint32_t H[8];if(fread(H,4,8,f)!=8)return 1;uint32_t nV=H[0],nT=H[1],nM=H[2],nL=H[3],nI=H[4],AW=H[5],AH=H[6],nB=H[7];float sd[4];if(fread(sd,4,4,f)!=4)return 1;SUN=norm({sd[0],sd[1],sd[2]});SUNR=sd[3];
 laes(f,P,nV);laes(f,T,nT*3);laes(f,M,nT);laes(f,mat,nM);std::vector<uint32_t> li;laes(f,li,nL);std::vector<V> le;laes(f,le,nL);std::vector<float> ln;laes(f,ln,nL);std::vector<Oe> oe;laes(f,oe,nI);std::vector<V> bp,bn;std::vector<V> bc;std::vector<uint32_t> bt;laes(f,bp,nB);laes(f,bn,nB);laes(f,bc,nB);laes(f,bt,nB);fclose(f);
 RTCDevice dev=rtcNewDevice("threads=2");sc=rtcNewScene(dev);rtcSetSceneBuildQuality(sc,2);RTCGeometry g=rtcNewGeometry(dev,0);float*vb=(float*)rtcSetNewGeometryBuffer(g,1,0,0x9003,12,nV);memcpy(vb,P.data(),12*(size_t)nV);uint32_t*ib=(uint32_t*)rtcSetNewGeometryBuffer(g,0,0,0x5003,12,nT);memcpy(ib,T.data(),12*(size_t)nT);rtcCommitGeometry(g);rtcAttachGeometry(sc,g);rtcCommitScene(sc);
 for(uint32_t i=0;i<nL;i++){V a=P[T[li[i]*3]],b=P[T[li[i]*3+1]],d=P[T[li[i]*3+2]];V x=cross(b-a,d-a);float A=std::sqrt(dot(x,x))*.5f;if(A<1e-8f)continue;L.push_back({(a+b+d)*(1/3.f),norm(x),le[i],A,a,b,d,ln[i]});}
 V lo={1e9f,1e9f,1e9f},hi={-1e9f,-1e9f,-1e9f};for(uint32_t i=0;i<nB;i++){V p=bp[i];lo={std::min(lo.x,p.x),std::min(lo.y,p.y),std::min(lo.z,p.z)};hi={std::max(hi.x,p.x),std::max(hi.y,p.y),std::max(hi.z,p.z)};}lo=lo-V{.5f,.3f,.5f};hi=hi+V{.5f,.3f,.5f};
 double t0=omp_get_wtime();lampegitter(lo,hi);fprintf(stderr,"trekanter %u lamper %zu punkter %u kort %ux%u gitter %dx%dx%d %.1fs\n",nT,L.size(),nB,AW,AH,gx,gy,gz,omp_get_wtime()-t0);
 int s1=atoi(v[3]),s2=atoi(v[4]);std::vector<float> A((size_t)AW*AH*10,0),B((size_t)nB*9,0);
 size_t rk=0;std::vector<std::pair<int,int>> rows;for(size_t i=0;i<oe.size();i++)for(int y=0;y<oe[i].h;y++)rows.push_back({(int)i,y});
 #pragma omp parallel for schedule(dynamic,8)
 for(size_t q=0;q<rows.size();q++){const Oe&o=oe[rows[q].first];int y=rows[q].second;for(int x=0;x<o.w;x++){Rng r{mix64(((uint64_t)(o.y+y)*AW+o.x+x)*7919+13)};for(int i=0;i<4;i++)r.f();V u[3]={{0,0,0},{0,0,0},{0,0,0}};int bag=0,n=0;
   for(int s=0;s<s1;s++){float a=std::min(o.u0+(x+r.f())/o.dens,o.u1-.004f),b=std::min(o.v0+(y+r.f())/o.dens,o.v1-.004f);a=std::max(a,o.u0+.004f);b=std::max(b,o.v0+.004f);V p=o.O+o.du*a+o.dv*b+o.n*.0015f;int bg=0;V w[3]={{0,0,0},{0,0,0},{0,0,0}};vej(p,o.n,r,w,bg);if(bg){bag++;if(s==11&&bag>8)break;continue;}n++;for(int k=0;k<3;k++)u[k]=u[k]+w[k];}
   float*z=&A[((size_t)(o.y+y)*AW+o.x+x)*10];bool ok=n>0&&bag<=(n+bag)*.22f;float iv=ok?1.f/n:0;for(int k=0;k<3;k++){z[k*3]=u[k].x*iv;z[k*3+1]=u[k].y*iv;z[k*3+2]=u[k].z*iv;}z[9]=ok?1:0;}
  size_t d;
  #pragma omp atomic capture
  d=++rk;
  if(d%(rows.size()/5+1)==0)fprintf(stderr,"kort %zu%% %.0fs\n",d*100/rows.size(),omp_get_wtime()-t0);}
 #pragma omp parallel for schedule(dynamic,64)
 for(uint32_t i=0;i<nB;i++){Rng r{mix64((uint64_t)i*104729+7)};for(int k=0;k<4;k++)r.f();V u[3]={{0,0,0},{0,0,0},{0,0,0}};int n=0;float tr=bt[i]?1:0;
  for(int s=0;s<s2;s++){float t=.02f+.16f*r.f();V p=bp[i]+(bc[i]-bp[i])*t;V nn=bn[i];float w=1;if(tr>0&&(s&1)){nn=nn*-1.f;w=.85f;}int bg=0;V q[3]={{0,0,0},{0,0,0},{0,0,0}};vej(p+nn*.0025f,nn,r,q,bg);n++;for(int k=0;k<3;k++){float mx=14.f;u[k]=u[k]+V{std::min(q[k].x,mx),std::min(q[k].y,mx),std::min(q[k].z,mx)}*w;}}
  float iv=1.f/std::max(1,n);for(int k=0;k<3;k++){B[i*9+k*3]=u[k].x*iv;B[i*9+k*3+1]=u[k].y*iv;B[i*9+k*3+2]=u[k].z*iv;}}
 fprintf(stderr,"færdig %.0fs\n",omp_get_wtime()-t0);f=fopen(v[2],"wb");fwrite(A.data(),4,A.size(),f);fwrite(B.data(),4,B.size(),f);fclose(f);return 0;}
