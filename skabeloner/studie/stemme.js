/* Wasla studie: lydteknikeren til stemmen. Ren JavaScript, kører i en baggrundstråd. Støj, jævnt niveau, s-lyde, tone, dublering og harmoni.
   Originalen røres aldrig. Alt regnes ud fra den. */
(function(G){
'use strict';
const S={},kl=(v,a,b)=>v<a?a:v>b?b:v;
function fft(re,im,inv){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}for(let l=2;l<=n;l<<=1){const a=(inv?2:-2)*Math.PI/l,h=l>>1,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let r=1,q=0;for(let k=0;k<h;k++){const u=i+k,v=u+h,x=re[v]*r-im[v]*q,y=re[v]*q+im[v]*r;re[v]=re[u]-x;im[v]=im[u]-y;re[u]+=x;im[u]+=y;const t=r*wr-q*wi;q=r*wi+q*wr;r=t}}}if(inv)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n}}
const dB=v=>20*Math.log10(v+1e-9);
/* niveau pr. blok */
const rms=(x,B)=>{const n=Math.ceil(x.length/B),o=new Float32Array(n);for(let i=0;i<n;i++){let e=0;const z=Math.min(x.length,(i+1)*B);for(let j=i*B;j<z;j++)e+=x[j]*x[j];o[i]=Math.sqrt(e/Math.max(1,z-i*B))}return o};
const pct=(a,p)=>{const s=Float32Array.from(a).sort();return s[Math.min(s.length-1,Math.floor(s.length*p))]||0};
S.niveau=(x,sr)=>{const r=rms(x,Math.round(sr*.02)),aktiv=r.filter(v=>v>1e-5),støj=dB(pct(aktiv,.08)),høj=dB(pct(aktiv,.92));return {støj,høj,afstand:høj-støj}};

/* 1. støj: profil fra de stilleste øjeblikke, dæmpning pr. bånd med blødt gulv */
S.rens=function(x,sr,styrke=1){const N=2048,H=512,B=N/2+1,n=x.length,F=Math.ceil(n/H)+4,w=new Float32Array(N);for(let i=0;i<N;i++)w[i]=Math.sqrt(.5-.5*Math.cos(2*Math.PI*i/N));
 const M=new Float32Array(F*B),re=new Float64Array(N),im=new Float64Array(N),E=new Float32Array(F);
 for(let f=0;f<F;f++){const s=(f-3)*H;for(let i=0;i<N;i++){const v=x[s+i];re[i]=v===undefined?0:v*w[i];im[i]=0}fft(re,im);let e=0;for(let k=0;k<B;k++){const m=re[k]*re[k]+im[k]*im[k];M[f*B+k]=m;e+=m}E[f]=e}
 /* de 8 % stilleste rammer med lyd i */
 const idx=[...E.keys()].filter(f=>E[f]>1e-10).sort((a,b)=>E[a]-E[b]),q=idx.slice(0,Math.max(6,Math.floor(idx.length*.08))),P=new Float32Array(B);q.forEach(f=>{for(let k=0;k<B;k++)P[k]+=M[f*B+k]/q.length});for(let k=1;k<B-1;k++)P[k]=(P[k-1]+2*P[k]+P[k+1])/4;
 const gulv=Math.pow(10,-(6+9*styrke)/20),over=1.4+1.2*styrke,ud=new Float32Array(n+N),g=new Float32Array(B),før=new Float32Array(B).fill(gulv);
 for(let f=0;f<F;f++){const s=(f-3)*H;for(let i=0;i<N;i++){const v=x[s+i];re[i]=v===undefined?0:v*w[i];im[i]=0}fft(re,im);
  for(let k=0;k<B;k++){const m=(M[f*B+k]*2+(M[Math.max(0,f-1)*B+k])+(M[Math.min(F-1,f+1)*B+k]))/4;g[k]=Math.max(gulv,Math.sqrt(Math.max(0,1-over*P[k]/(m+1e-20))))}
  for(let k=0;k<B;k++){const a=(g[Math.max(0,k-2)]+g[Math.max(0,k-1)]+2*g[k]+g[Math.min(B-1,k+1)]+g[Math.min(B-1,k+2)])/6,v=a>før[k]?a:før[k]*.6+a*.4;før[k]=v;re[k]*=v;im[k]*=v;if(k&&k<B-1){re[N-k]*=v;im[N-k]*=v}}
  fft(re,im,true);for(let i=0;i<N;i++){const p=s+i;if(p>=0&&p<n)ud[p]+=re[i]*w[i]/2}}
 return ud.subarray(0,n)};

/* 2. s-lyde: toppen over 5,5 kHz holdes nede, når den stikker ud fra resten */
S.sss=function(x,sr,maks=7){const c=Math.tan(Math.PI*5500/sr),a0=1/(1+Math.SQRT2*c+c*c),b0=a0,b1=-2*a0,b2=a0,a1=2*(c*c-1)*a0,a2=(1-Math.SQRT2*c+c*c)*a0,n=x.length,h=new Float32Array(n);let z1=0,z2=0;for(let i=0;i<n;i++){const v=x[i],y=b0*v+z1;z1=b1*v-a1*y+z2;z2=b2*v-a2*y;h[i]=y}
 const B=Math.round(sr*.004),eh=rms(h,B),ea=rms(x,B),ref=[];for(let i=0;i<eh.length;i++)if(ea[i]>.003)ref.push(eh[i]);const loft=pct(ref,.7)*1.5,ud=new Float32Array(n);let g=1,ramt=0;for(let i=0;i<n;i++){const j=Math.floor(i/B),rel=eh[j]/(ea[j]+1e-6),m=eh[j]>loft&&rel>.35?Math.max(Math.pow(10,-maks/20),loft/eh[j]):1;g+=(m-g)*(m<g?.012:.0015);if(i%B===0&&g<.9)ramt++;ud[i]=x[i]-h[i]*(1-g)}
 return {x:ud,ramt:ramt*.004}};

/* 3. jævnt niveau: ord for ord, højst 8 dB, og pauser løftes aldrig */
S.jævn=function(x,sr,maks=8){const B=Math.round(sr*.05),r=rms(x,B),L=pct(r.filter(v=>v>1e-4),.75),port=L*.12,n=r.length,g=new Float32Array(n);let sidst=0;for(let i=0;i<n;i++){let e=0,w=0;for(let j=-3;j<=3;j++){const v=r[i+j];if(v>port){e+=v*v;w++}}if(w>1){sidst=kl(dB(L)-dB(Math.sqrt(e/w)),-maks,maks)*.75}else sidst*=.7;g[i]=sidst}
 const s=new Float32Array(n);for(let i=0;i<n;i++){let a=0,w=0;for(let j=-3;j<=3;j++)if(g[i+j]!==undefined){const q=4-Math.abs(j);a+=g[i+j]*q;w+=q}s[i]=a/w}
 const ud=new Float32Array(x.length);let mx=0;for(let i=0;i<x.length;i++){const p=i/B-.5,j=Math.max(0,Math.floor(p)),f=kl(p-j,0,1),d=s[j]+((s[j+1]??s[j])-s[j])*f;ud[i]=x[i]*Math.pow(10,d/20)}for(const v of s)mx=Math.max(mx,Math.abs(v));
 /* fast arbejdsniveau: -18 dBFS på de stærke steder, spids højst -3 */
 const q=pct(rms(ud,B).filter(v=>v>1e-4),.75)||1;let top=0;for(const v of ud){const a=Math.abs(v);if(a>top)top=a}const k=Math.min(.126/q,.708/(top||1));for(let i=0;i<ud.length;i++)ud[i]*=k;return {x:ud,mest:mx}};

/* 4. grundtone (yin) hver 8 ms */
S.toner=function(x,sr){const D=Math.max(1,Math.round(sr/12000)),fs=sr/D,n=Math.floor(x.length/D),y=new Float32Array(n);for(let i=0;i<n;i++){let a=0;for(let j=0;j<D;j++)a+=x[i*D+j];y[i]=a/D}
 const hop=Math.round(fs*.008),W=Math.round(fs*.03),lo=Math.floor(fs/900),hi=Math.ceil(fs/75),F=Math.floor(n/hop),f0=new Float32Array(F),d=new Float32Array(hi+2),L=pct(rms(x,Math.round(sr*.02)),.9)*.05;
 for(let f=0;f<F;f++){const s=f*hop-(W>>1);if(s<0||s+W+hi+1>=n)continue;let e=0;for(let i=0;i<W;i++)e+=y[s+i]*y[s+i];if(Math.sqrt(e/W)<L)continue;let sum=0,fund=0;for(let t=1;t<=hi;t++){let q=0;for(let i=0;i<W;i++){const v=y[s+i]-y[s+i+t];q+=v*v}sum+=q;d[t]=q*t/(sum+1e-12)}
  for(let t=lo;t<hi;t++)if(d[t]<.16){while(t+1<hi&&d[t+1]<d[t])t++;fund=t;break}if(!fund)continue;/* oktavtjek: er den dobbelte periode klart bedre, er det den rigtige */{const m=fund*2;if(m+3<hi){let b=m;for(let t=m-3;t<=m+3;t++)if(d[t]<d[b])b=t;if(d[fund]>.03&&d[b]<d[fund]*.45)fund=b}}const a=d[fund-1],b=d[fund],c=d[fund+1],z=(a-c)/(2*(a-2*b+c)||1);f0[f]=fs/(fund+kl(z,-.5,.5))}
 /* median over 5, og enlige rammer væk */
 const ud=new Float32Array(F);for(let i=0;i<F;i++){const v=[];for(let j=-2;j<=2;j++)if(f0[i+j]>0)v.push(f0[i+j]);ud[i]=v.length>=3?v.sort((a,b)=>a-b)[v.length>>1]:0}/* oktavspring inde i et ord foldes tilbage til ordets midte */
 for(let i=0;i<F;){if(!ud[i]){i++;continue}let z=i;while(z<F&&ud[z]>0)z++;const v=Array.from(ud.subarray(i,z)).sort((a,b)=>a-b),m=v[v.length>>1];for(let j=i;j<z;j++){const o=Math.log2(ud[j]/m);if(Math.abs(Math.abs(o)-1)<.12)ud[j]=o>0?ud[j]/2:ud[j]*2}i=z}
 return {f0:ud,hop:.008}};
const mid=f=>69+12*Math.log2(f/440);
/* skala: liste af toneklasser. trin: 0 = nærmeste tone, 2 = terts over i skalaen */
const iSkala=(m,sk)=>{let b=Math.round(m),bd=9;for(let q=Math.floor(m)-3;q<=m+4;q++)if(sk.includes(((q%12)+12)%12)&&Math.abs(q-m)<bd){bd=Math.abs(q-m);b=q}return b};
const op=(q,sk,t)=>{while(t>0){q++;if(sk.includes(((q%12)+12)%12))t--}return q};
S.kurve=function({f0,hop},sk,{styrke=.8,trin=0,cent=0}={}){const n=f0.length,R=new Float32Array(n).fill(1);let før=0,fejl=0,tæl=0,i=0;
 while(i<n){if(!f0[i]){i++;continue}let z=i;while(z<n&&f0[z]>0)z++;/* sammenhængende stykke: hold tonen, til stemmen er tydeligt på vej til den næste */
  let q=null;const m=[];for(let j=i;j<z;j++){let a=0,w=0;for(let k=-8;k<=8;k++)if(j+k>=i&&j+k<z){a+=mid(f0[j+k]);w++}m.push(a/w)}
  let o=null;for(let j=i;j<z;j++){const g=m[j-i];if(q===null||Math.abs(g-q)>.72)q=iSkala(g,sk);const mål=trin?op(q,sk,trin):q,af=kl(q-g,-1.5,1.5);fejl+=Math.abs(af);tæl++;const c=af*styrke+(mål-q);o=o===null?c:o+(c-o)*(styrke>.95?.45:.16);R[j]=Math.pow(2,(o+cent/100+(cent?Math.sin(j*.021)*.04:0))/12)}i=z}
 return {R,hop,fejl:tæl?fejl/tæl*100:0}};
/* 5. flyt tonen, behold klangen: korn på to perioder, lagt tættere eller længere fra hinanden */
S.psola=function(x,sr,T,K){const n=x.length,{f0,hop}=T,H=hop*sr,mærk=[],per=t=>{const f=f0[Math.min(f0.length-1,Math.max(0,Math.round(t/H)))];return f>0?sr/f:0};let t=0;const B0=Math.round(sr*.005);
 while(t<n){const P=per(t);if(P){const a=Math.max(0,Math.round(t-P*.25)),b=Math.min(n-1,Math.round(t+P*.25));let m=-1e9,p=Math.round(t);const før=mærk[mærk.length-1];if(før&&før.v){/* følg formen fra forrige mærke */const W=Math.round(P*.4);for(let c=a;c<=b;c+=1){let s=0;for(let j=-W;j<=W;j+=3)s+=(x[c+j]||0)*(x[før.p+j]||0);if(s>m){m=s;p=c}}}else for(let c=a;c<=b;c++)if(x[c]>m){m=x[c];p=c}mærk.push({p,P,v:1});t=Math.max(p+P,t+P*.6)}else{mærk.push({p:Math.round(t),P:B0,v:0});t+=B0}}
 const ud=new Float32Array(n),V=new Float32Array(n);let i=0,s=mærk.length?mærk[0].p:0;while(s<n&&i<mærk.length){while(i+1<mærk.length&&Math.abs(mærk[i+1].p-s)<=Math.abs(mærk[i].p-s))i++;const a=mærk[i],r=a.v?K.R[Math.min(K.R.length-1,Math.round(s/H))]:1,L=Math.max(8,Math.round(a.P)),c=a.v?Math.round(s):a.p;if(!a.v)s=a.p;for(let j=-L;j<=L;j++){const u=a.p+j,q=c+j;if(u<0||u>=n||q<0||q>=n)continue;const w=.5+.5*Math.cos(Math.PI*j/L);ud[q]+=x[u]*w;V[q]+=w}const næ=mærk[i+1],sp=næ&&næ.v&&a.v?næ.p-a.p:a.P;s+=sp/r;if(!a.v){i++;if(i<mærk.length)s=mærk[i].p}}
 for(let q=0;q<n;q++)if(V[q]>.05)ud[q]/=Math.max(.35,V[q]);return ud};
/* toneart ud fra det sungne */
S.gæt=function(T){const h=new Float32Array(12);/* glat over 120 ms, så vibrato ikke tæller som nabotoner, og del skæve toner mellem de to nærmeste */const f0=T.f0;for(let i=0;i<f0.length;i++){if(!(f0[i]>0))continue;let a=0,w=0;for(let j=-7;j<=7;j++)if(f0[i+j]>0&&Math.abs(Math.log2(f0[i+j]/f0[i]))<.08){a+=mid(f0[i+j]);w++}const m=a/w,l=Math.floor(m),r=m-l,t=r*r*(3-2*r);h[((l%12)+12)%12]+=1-t;h[(((l+1)%12)+12)%12]+=t}/* toner uden for skalaen trækker fra */;const D=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],Mo=[6.33,2.68,3.52,5.38,2.6,3.53,2.54,4.75,3.98,2.69,3.34,3.17];let b=-1,ud=null;for(let r=0;r<12;r++)[[D,[0,2,4,5,7,9,11]],[Mo,[0,2,3,5,7,8,10]]].forEach(([p,sk],m)=>{let s=0;for(let i=0;i<12;i++)s+=h[(r+i)%12]*(sk.includes(i)?p[i]:p[i]-2.5);if(s>b){b=s;ud={rod:r,mol:m,sk:sk.map(v=>(v+r)%12)}}});return ud};

S.alt=function(x,sr,o,frem=()=>{}){const log=[];let y=x;const f=S.niveau(x,sr);
 if(o.rens){frem('Fjerner støj',.05);y=S.rens(y,sr,o.rens);const e=S.niveau(y,sr);log.push(`Støj: ${Math.round(f.støj)} dB blev til ${Math.round(e.støj)} dB`);if(f.afstand<18)log.push('Der er meget støj eller rum på optagelsen. Gå tættere på mikrofonen, hvis du kan')}
 let T=null;const ud={};if(o.tone||o.dobbelt||o.harmoni){frem('Finder tonerne',.3);T=S.toner(y,sr);const g=o.sk||S.gæt(T).sk;ud.sk=g;if(T.f0.filter(v=>v>0).length<12)log.push('Der er ingen tydelig sangtone, så tonen er ikke rettet');else if(o.tone){frem('Retter tonen',.45);const K=S.kurve(T,g,{styrke:o.tone});log.push(`Tone: sang i snit ${Math.round(K.fejl)} cent ved siden af. ${Math.round(o.tone*100)} % er rettet`);y=S.psola(y,sr,T,K);T=S.toner(y,sr)}}
 if(o.sss){frem('Dæmper s-lyde',.62);const r=S.sss(y,sr);y=r.x;log.push(r.ramt>.05?`S-lyde dæmpet i ${r.ramt.toFixed(1).replace('.',',')} sekunder`:'S-lydene var i orden')}
 if(o.jævn){frem('Jævner niveauet',.68);const r=S.jævn(y,sr);y=r.x;log.push(`Niveau jævnet ord for ord, højst ${r.mest.toFixed(1).replace('.',',')} dB`)}
 ud.x=Float32Array.from(y);ud.ekstra=[];const lyt=T&&T.f0.filter(v=>v>0).length>=12,skub=(a,ms)=>{const d=Math.round(sr*ms/1000),b=new Float32Array(a.length);b.set(a.subarray(0,a.length-d),d);return b};
 if(o.dobbelt&&lyt){frem('Lægger dublering på',.78);[[9,17,-70],[-9,24,70]].forEach(([c,ms,pan],i)=>ud.ekstra.push({navn:'Dublering '+(i+1),x:skub(S.psola(y,sr,T,S.kurve(T,ud.sk,{styrke:.2,cent:c})),ms),vol:-13,pan}));log.push('To dubleringer, 9 cent og op til 24 ms fra hinanden')}
 if(o.harmoni&&lyt){frem('Lægger harmoni på',.9);ud.ekstra.push({navn:'Harmoni',x:skub(S.psola(y,sr,T,S.kurve(T,ud.sk,{styrke:.9,trin:2})),12),vol:-12,pan:35});log.push('Harmoni en terts over, i samme toneart')}
 ud.log=log;return ud};
G.StemmeDSP=S;
if(typeof WorkerGlobalScope!=='undefined'&&G instanceof WorkerGlobalScope)G.onmessage=e=>{try{const {x,sr,o}=e.data,r=S.alt(x,sr,o,(t,v)=>postMessage({t,v}));postMessage({r},[r.x.buffer,...r.ekstra.map(q=>q.x.buffer)])}catch(f){postMessage({fejl:String(f)})}};
})(typeof self!=='undefined'?self:globalThis);
