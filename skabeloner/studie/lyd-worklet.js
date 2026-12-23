/* Wasla studie: egne lydprocessorer. Kompressor, limiter med true peak, loudnessmåler (BS.1770) og optager. */
const DB=8.685889638065035;
function sincFaser(){const F=[];for(let p=1;p<4;p++){const a=new Float32Array(32);let s=0;for(let k=0;k<32;k++){const x=k-15-p/4,w=.42+.5*Math.cos(Math.PI*x/16.5)+.08*Math.cos(2*Math.PI*x/16.5);a[k]=(Math.abs(x)<1e-9?1:Math.sin(Math.PI*x)/(Math.PI*x))*w;s+=a[k]}for(let k=0;k<32;k++)a[k]/=s;F.push(a)}return F}
class TP{constructor(){this.F=sincFaser();this.b=new Float32Array(64);this.i=0}
 /* returnerer største værdi omkring prøven, 4x opsamplet. Forsinkelse 16 prøver */
 ind(x){const b=this.b;const j=this.i=(this.i+31)&31;b[j]=b[j+32]=x;let m=Math.abs(b[j+16]);for(let p=0;p<3;p++){const f=this.F[p];let s=0;for(let k=0;k<32;k++)s+=f[k]*b[j+31-k];s=Math.abs(s);if(s>m)m=s}return m}}

class Komp extends AudioWorkletProcessor{
 static get parameterDescriptors(){return [['thr',-18,-60,0],['ratio',2,1,20],['att',20,.05,200],['rel',100,5,2000],['knee',6,0,24],['gain',0,-24,24],['key',0,0,1],['sc',20,10,500]].map(([name,defaultValue,minValue,maxValue])=>({name,defaultValue,minValue,maxValue,automationRate:'k-rate'}))}
 constructor(o){super();this.gr=0;this.hl=0;this.hr=0;this.n=0;this.top=0;this.stille=o.processorOptions&&o.processorOptions.stille}
 process(I,O,P){const x=I[0],k=I[1],y=O[0];if(!x||!x.length)return true;
  const L=x[0],R=x[1]||x[0],yl=y[0],yr=y[1]||y[0],nøgle=P.key[0]>.5,K=k&&k.length?k:null,kl=nøgle?(K?K[0]:null):L,kr=nøgle?(K?(K[1]||K[0]):null):R;
  const T=P.thr[0],s=1-1/P.ratio[0],kn=P.knee[0],a=Math.exp(-1/(P.att[0]*.001*sampleRate)),r=Math.exp(-1/(P.rel[0]*.001*sampleRate)),G=P.gain[0]/DB,h=1-Math.exp(-6.2832*P.sc[0]/sampleRate);
  let gr=this.gr,hl=this.hl,hr=this.hr,top=this.top;
  for(let i=0;i<L.length;i++){let v=0;if(kl){hl+=h*(kl[i]-hl);hr+=h*(kr[i]-hr);v=Math.max(Math.abs(kl[i]-hl),Math.abs(kr[i]-hr))}
   const d=(v>1e-6?Math.log(v)*DB:-120)-T;let c=0;if(2*d>kn)c=s*d;else if(2*d>-kn&&kn>0)c=s*(d+kn/2)*(d+kn/2)/(2*kn);
   gr=c>gr?a*gr+(1-a)*c:r*gr+(1-r)*c;if(gr>top)top=gr;const g=Math.exp(G-gr/DB);yl[i]=L[i]*g;if(yr!==yl)yr[i]=R[i]*g}
  this.gr=gr<1e-9?0:gr;this.hl=hl;this.hr=hr;this.top=top;
  if(!this.stille&&++this.n>=12){this.port.postMessage(top);this.n=0;this.top=0}return true}}
registerProcessor('komp',Komp);

class Limiter extends AudioWorkletProcessor{
 static get parameterDescriptors(){return [['loft',-1,-12,0],['rel',100,10,1000],['on',1,0,1]].map(([name,defaultValue,minValue,maxValue])=>({name,defaultValue,minValue,maxValue,automationRate:'k-rate'}))}
 constructor(o){super();const L=this.N=Math.round(sampleRate*.004);this.D=L+16;this.a=new Float32Array(this.D+1);this.b=new Float32Array(this.D+1);this.p=0;this.tl=new TP();this.tr=new TP();
  this.M=L+3;this.qv=new Float64Array(this.M+2);this.qi=new Float64Array(this.M+2);this.qh=0;this.qt=0;this.t=0;this.r=1;this.box=new Float64Array(L).fill(1);this.bi=0;this.sum=L;this.n=0;this.min=1;this.stille=o.processorOptions&&o.processorOptions.stille}
 process(I,O,P){const x=I[0],y=O[0],yl=y[0],yr=y[1]||y[0],n=yl.length,L=x&&x[0],R=x&&(x[1]||x[0]);const C=Math.pow(10,(P.loft[0]-.04)/20),rc=1-Math.exp(-1/(P.rel[0]*.001*sampleRate)),on=P.on[0]>.5,Q=this.M+2,D1=this.D+1;
  for(let i=0;i<n;i++){const l=L?L[i]:0,r=R?R[i]:0;const pk=Math.max(this.tl.ind(l),this.tr.ind(r));const g=on&&pk>C?C/pk:1;
   while(this.qt>this.qh&&this.qv[(this.qt-1)%Q]>=g)this.qt--;this.qv[this.qt%Q]=g;this.qi[this.qt%Q]=this.t;this.qt++;while(this.qi[this.qh%Q]<=this.t-this.M)this.qh++;
   const m=this.qv[this.qh%Q];this.r=m<this.r?m:this.r+(m-this.r)*rc;this.sum+=this.r-this.box[this.bi];this.box[this.bi]=this.r;this.bi=(this.bi+1)%this.N;const G=Math.min(1,this.sum/this.N);if(G<this.min)this.min=G;
   this.a[this.p]=l;this.b[this.p]=r;const q=(this.p+1)%D1;this.p=q;yl[i]=this.a[q]*G;if(yr!==yl)yr[i]=this.b[q]*G;this.t++}
  if((this.t&1048575)<n){let s=0;for(let i=0;i<this.N;i++)s+=this.box[i];this.sum=s}
  if(!this.stille&&++this.n>=12){this.port.postMessage(-Math.log(this.min)*DB);this.n=0;this.min=1}return true}}
registerProcessor('limiter',Limiter);

function kvægt(fs){let K=Math.tan(Math.PI*1681.974450955533/fs),Q=.7071752369554196,Vh=Math.pow(10,3.999843853973347/20),Vb=Math.pow(Vh,.4996667741545416),a0=1+K/Q+K*K;
 const A=[(Vh+Vb*K/Q+K*K)/a0,2*(K*K-Vh)/a0,(Vh-Vb*K/Q+K*K)/a0,2*(K*K-1)/a0,(1-K/Q+K*K)/a0];K=Math.tan(Math.PI*38.13547087602444/fs);Q=.5003270373238773;a0=1+K/Q+K*K;
 return [A,[1,-2,1,2*(K*K-1)/a0,(1-K/Q+K*K)/a0]]}
class Maaler extends AudioWorkletProcessor{
 constructor(){super();this.c=kvægt(sampleRate);this.z=[new Float64Array(8),new Float64Array(8)];this.len=Math.round(sampleRate/10);this.nul();this.port.onmessage=e=>{if(e.data==='nul')this.nul()}}
 nul(){this.k=0;this.e=0;this.sub=[];this.blk=[];this.st=[];this.tp=0;this.tpn=0;this.lr=this.ll=this.rr=0;this.t=[new TP(),new TP()]}
 process(I){const x=I[0];if(!x||!x.length)return true;const ch=[x[0],x[1]||x[0]],n=x[0].length;
  for(let i=0;i<n;i++){for(let c=0;c<2;c++){let v=ch[c][i];const z=this.z[c],p=this.t[c].ind(v);if(p>this.tp)this.tp=p;if(p>this.tpn)this.tpn=p;
    for(let s=0;s<2;s++){const q=this.c[s],o=s*2,y=q[0]*v+z[o];z[o]=q[1]*v-q[3]*y+z[o+1];z[o+1]=q[2]*v-q[4]*y;v=y}this.e+=v*v}
   const l=ch[0][i],r=ch[1][i];this.lr+=l*r;this.ll+=l*l;this.rr+=r*r;
   if(++this.k>=this.len)this.ud()}return true}
 ud(){const S=this.sub;S.push(this.e/this.len);this.e=0;this.k=0;if(S.length>30)S.shift();const lu=e=>-.691+10*Math.log10(e+1e-20),mid=a=>a.reduce((p,v)=>p+v,0)/a.length;
  let M=-99,Sh=-99;if(S.length>=4){const m=mid(S.slice(-4));M=lu(m);if(M>-70)this.blk.push(m)}if(S.length>=30){const m=mid(S);Sh=lu(m);if(Sh>-70)this.st.push(m)}
  let I=-99,LRA=0;if(this.blk.length){const g=lu(mid(this.blk))-10,b=this.blk.filter(v=>lu(v)>g);if(b.length)I=lu(mid(b))}
  if(this.st.length>10){const g=lu(mid(this.st))-20,b=this.st.map(lu).filter(v=>v>g).sort((a,b)=>a-b);LRA=b[Math.floor((b.length-1)*.95)]-b[Math.floor((b.length-1)*.1)]}
  this.port.postMessage({M,S:Sh,I,LRA,tp:20*Math.log10(this.tp+1e-9),nu:20*Math.log10(this.tpn+1e-9),kor:this.lr/Math.sqrt(this.ll*this.rr+1e-18)});this.tpn=0;this.lr=this.ll=this.rr=0;if(this.blk.length>36000)this.blk.shift()}}
registerProcessor('maaler',Maaler);

class Optager extends AudioWorkletProcessor{constructor(){super();this.on=false;this.port.onmessage=e=>{this.on=e.data}}
 process(I){const x=I[0];if(this.on&&x&&x[0])this.port.postMessage({t:currentTime,d:x[0].slice()});return true}}
registerProcessor('optager',Optager);
