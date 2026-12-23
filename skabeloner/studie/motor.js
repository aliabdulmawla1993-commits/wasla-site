/* Wasla studie: lydmotor. Samme signalvej live og ved eksport. */
(function(){
'use strict';
const SR=48000,TAU=Math.PI*2,basis=(document.currentScript.src||'').replace(/[^/]*$/,'');
const WL=window.WASLA_WORKLET||basis+'lyd-worklet.js';
const db=d=>Math.pow(10,d/20),mhz=m=>440*Math.pow(2,(m-69)/12),kl=(v,a,b)=>Math.min(b,Math.max(a,v));
let frø=7;const rnd=()=>{frø=(frø*16807)%2147483647;return frø/1073741823.5-1};
/* tilstandsfilter: lp/bp/hp */
function svf(){let a=0,b=0;return (x,f,q)=>{const g=Math.tan(Math.PI*Math.min(f,SR*.45)/SR),k=1/q,h=(x-(g+k)*a-b)/(1+g*(g+k)),bp=g*h+a,lp=g*bp+b;a=g*h+bp;b=g*bp+lp;return [lp,bp,h]}}
const nyt=(s,f)=>{const n=Math.round(s*SR),L=new Float32Array(n),R=new Float32Array(n);f(L,R,n);return {L,R}};
const slut=(b,top)=>{let m=0;for(const v of b.L)m=Math.max(m,Math.abs(v));for(const v of b.R)m=Math.max(m,Math.abs(v));const g=top/(m||1),n=b.L.length,f=Math.min(400,n>>2);for(let i=0;i<n;i++){const e=i>n-f?(n-i)/f:1;b.L[i]*=g*e;b.R[i]*=g*e}return b};
function sav(){let p=rnd()*.5+.5;return f=>{const d=f/SR;p+=d;if(p>=1)p-=1;let v=2*p-1;if(p<d){const t=p/d;v-=t+t-t*t-1}else if(p>1-d){const t=(p-1)/d;v-=t*t+t+t+1}return v}}

const TROMME={
 kickvarm(){return slut(nyt(.75,(L,R,n)=>{let p=0;const lp=svf();for(let i=0;i<n;i++){const t=i/SR,f=47+78*Math.exp(-t*24)+420*Math.exp(-t*160);p+=TAU*f/SR;const k=Math.sin(p)*Math.min(1,t*900)*(Math.exp(-t*5.6)*.9+Math.exp(-t*22)*.4);const c=lp(rnd()*Math.exp(-t*240),2600,.7)[0]*.55;L[i]=R[i]=Math.tanh((k+c)*1.7)}}),.95)},
 kicktør(){return slut(nyt(.5,(L,R,n)=>{let p=0;const lp=svf();for(let i=0;i<n;i++){const t=i/SR,f=50+130*Math.exp(-t*38)+900*Math.exp(-t*300);p+=TAU*f/SR;const k=Math.sin(p)*Math.min(1,t*1500)*Math.exp(-t*8.5);const c=lp(rnd()*Math.exp(-t*420),6000,.7)[0]*.35;L[i]=R[i]=Math.tanh((k*1.15+c)*2.1)}}),.95)},
 lille(){return slut(nyt(.42,(L,R,n)=>{const a=svf(),b=svf(),a2=svf(),b2=svf();for(let i=0;i<n;i++){const t=i/SR,krop=Math.sin(TAU*(184*t+1.6*(1-Math.exp(-t*60))))*Math.exp(-t*19)*.75+Math.sin(TAU*331*t)*Math.exp(-t*28)*.35;const nz=(f1,f2)=>{const x=rnd();return f1(x,1900,.8)[2]*Math.exp(-t*17)*.5+f2(x,3600,1.1)[1]*Math.exp(-t*30)*.6};L[i]=Math.tanh((krop+nz(a,b))*1.5);R[i]=Math.tanh((krop+nz(a2,b2))*1.5)}}),.85)},
 kant(){return slut(nyt(.14,(L,R,n)=>{const f=svf();for(let i=0;i<n;i++){const t=i/SR;L[i]=R[i]=(Math.sin(TAU*1710*t)*.6+Math.sin(TAU*820*t)*.7)*Math.exp(-t*70)+f(rnd()*Math.exp(-t*300),4200,1)[1]*.5}}),.7)},
 klap(){return slut(nyt(.45,(L,R,n)=>{const g=svf(),h=svf(),g2=svf(),h2=svf(),sl=[0,.011,.021,.031];for(let i=0;i<n;i++){const t=i/SR;let e=0;sl.forEach((s,j)=>{if(t>=s)e+=Math.exp(-(t-s)*(j<3?260:17))*(j<3?.8:.65)});L[i]=h(g(rnd()*e,1250,1.5)[1],620,.7)[2];R[i]=h2(g2(rnd()*e,1340,1.5)[1],620,.7)[2]}}),.75)},
 hat(){return metal(.09,58)},åben(){return metal(.5,7.5)},
 shaker(){return slut(nyt(.13,(L,R,n)=>{const f=svf(),g=svf();for(let i=0;i<n;i++){const t=i/SR,e=Math.sin(Math.min(1,t/.045)*Math.PI/2)*Math.exp(-Math.max(0,t-.035)*48);L[i]=f(rnd()*e,6800,1.3)[1];R[i]=g(rnd()*e,7300,1.3)[1]}}),.5)}
};
function metal(s,d){const F=[317,466.4,569.2,821,1187.3,1489.9].map(f=>f*1.31),W=svf(),V=svf(),B=svf();return slut(nyt(s,(L,R,n)=>{for(let i=0;i<n;i++){const t=i/SR;let q=0;for(const f of F)q+=((t*f)%1<.5?1:-1);const e=Math.exp(-t*d)*Math.min(1,t*4000),x=q*.13+rnd()*.55,y=q*.13+rnd()*.55;L[i]=W(B(x,9400,.9)[1]*.6+x*.4,7200,.8)[2]*e;R[i]=V(y,7400,.8)[2]*e}}),.55)}

/* tonale lyde: gemt for hver 3. halvtone */
const TONE={
 elpiano:{s:4.5,rel:.18,lav:38,f(m){const f=mhz(m);return nyt(4.5,(L,R,n)=>{const d=.55+f/900,lp=svf();for(let i=0;i<n;i++){const t=i/SR,a=Math.min(1,t*700),I=(1.25*Math.exp(-t*3.2)+.28)*Math.min(1.1,320/f+.25);let v=Math.sin(TAU*f*t+I*Math.sin(TAU*f*t))*Math.exp(-t*d)+.16*Math.exp(-t*13)*Math.sin(TAU*f*t+.9*Math.sin(TAU*f*14*t));v+=.12*Math.sin(TAU*f*2*t)*Math.exp(-t*d*1.8);v=lp(Math.tanh(v*1.25)*a,5200,.6)[0];const w=.13*Math.sin(TAU*4.6*t);L[i]=v*(1+w);R[i]=v*(1-w)}})}},
 flade:{s:7.5,rel:.7,lav:41,f(m){const f=mhz(m),D=[-.11,-.05,.02,.07,.12,-.02].map(c=>Math.pow(2,c/12));return nyt(7.5,(L,R,n)=>{const S=D.map(sav),a=svf(),b=svf();for(let i=0;i<n;i++){const t=i/SR,e=1-Math.exp(-t*2.6),c=500+1100*(1-Math.exp(-t*1.1))+180*Math.sin(t*.9);let l=0,r=0;S.forEach((s,j)=>{const v=s(f*D[j]);l+=v*(j%2?.35:.8);r+=v*(j%2?.8:.35)});L[i]=a(l*.3,c,.7)[0]*e;R[i]=b(r*.3,c*1.04,.7)[0]*e}})}},
 stab:{s:1.6,rel:.12,lav:45,f(m){const f=mhz(m);return nyt(1.6,(L,R,n)=>{const S=[sav(),sav(),sav(),sav()],a=svf(),b=svf();for(let i=0;i<n;i++){const t=i/SR,e=Math.exp(-t*3.4)*Math.min(1,t*600),c=420+3400*Math.exp(-t*9);const x=S[0](f),y=S[1](f*1.006),z=S[2](f*.995),w=S[3](f*2.002)*.25;L[i]=a(x*.5+y*.8+w,c,1.3)[0]*e;R[i]=b(x*.5+z*.8+w,c,1.3)[0]*e}})}},
 streng:{s:3.2,rel:.12,lav:45,f(m){const f=mhz(m);return nyt(3.2,(L,R,n)=>{const N=SR/f-.5,T=Math.floor(N),fr=N-T,b=new Float32Array(T+2);let p=0;const x=svf();for(let i=0;i<b.length;i++)b[i]=x(rnd(),2400,.7)[0];const pos=Math.floor(T*.19),c=b.slice();for(let i=0;i<b.length;i++)b[i]=c[i]-c[(i+pos)%b.length]*.9;let g=0;const tab=Math.pow(.001,1/(f*3.4)),k1=svf(),k2=svf();for(let i=0;i<n;i++){const q=(p+1)%b.length,q2=(p+2)%b.length,v=b[q]*(1-fr)+b[p]*fr;g=(v*.62+b[q2]*.38)*tab;const u=b[p];b[p]=g;p=q;const kr=k1(u,210,1.4)[1]*.5+k2(u,390,1.6)[1]*.3;L[i]=u+kr;R[i]=u*.94+kr*1.1}})}},
 pluk:{s:1.3,rel:.1,lav:50,f(m){const f=mhz(m);return nyt(1.3,(L,R,n)=>{const A=sav(),B=sav(),a=svf(),b=svf();for(let i=0;i<n;i++){const t=i/SR,e=Math.exp(-t*5)*Math.min(1,t*1200),c=300+5200*Math.exp(-t*17),x=A(f),y=B(f*1.004)*.7+Math.sin(TAU*f*.5*t)*.4;L[i]=a(x+y*.6,c,2)[0]*e;R[i]=b(x*.6+y,c,2)[0]*e}})}},
 basrund:{s:3,rel:.06,lav:24,f(m){const f=mhz(m);return nyt(3,(L,R,n)=>{const A=sav(),a=svf();for(let i=0;i<n;i++){const t=i/SR,e=Math.min(1,t*260)*(.45*Math.exp(-t*4)+.55*Math.exp(-t*.7)),c=f*1.6+1250*Math.exp(-t*13);L[i]=R[i]=Math.tanh((a(A(f),c,.9)[0]*.75+Math.sin(TAU*f*t)*.8)*1.2)*e}})}},
 basmørk:{s:2,rel:.05,lav:24,f(m){const f=mhz(m);return nyt(2,(L,R,n)=>{const A=sav(),B=sav(),a=svf(),b2=svf();for(let i=0;i<n;i++){const t=i/SR,e=Math.min(1,t*400)*Math.exp(-t*2.2),c=130+1500*Math.exp(-t*15);let v=a((A(f)+B(f*1.007))*.6,c,2.4)[0];v=b2(v,3000,.7)[0]+Math.sin(TAU*f*t)*.7;L[i]=R[i]=Math.tanh(v*1.5)*e}})}}
};
const lager={};
function somBuffer(ctx,b){const o=ctx.createBuffer(2,b.L.length,SR);o.copyToChannel(b.L,0);o.copyToChannel(b.R,1);return o}
function trommeLyd(n){return lager[n]||(lager[n]=TROMME[n]())}
function toneLyd(n,m){const T=TONE[n],rod=T.lav+Math.max(0,Math.round((m-T.lav)/3))*3,k=n+rod;if(!lager[k]){frø=rod*991+7;const b=T.f(rod);const g=.42;let mx=0;for(let i=0;i<b.L.length;i++)mx=Math.max(mx,Math.abs(b.L[i]),Math.abs(b.R[i]));for(let i=0;i<b.L.length;i++){b.L[i]*=g/mx;b.R[i]*=g/mx}lager[k]=b}return [k,rod]}

const KANALSTD={trim:0,hpf:20,lo:0,loF:90,m1:0,m1F:350,m1Q:1,m2:0,m2F:2500,m2Q:1,hi:0,hiF:9000,thr:-18,ratio:2,att:20,rel:100,knee:6,mk:0,key:0,sc:20,drev:0,vol:0,pan:0,rum:-60,eko:-60};
const MASTERSTD={hpf:20,lo:0,loF:80,m1:0,m1F:300,m1Q:.8,m2:0,m2F:3000,m2Q:.8,hi:0,hiF:11000,thr:-16,ratio:1.6,att:30,rel:160,knee:8,mk:0,sc:90,drev:0,bredde:100,ind:0,loft:-1,limrel:100};
const kanal=(id,navn,type,lyd,gruppe,p={},ekstra={})=>({id,navn,type,lyd,gruppe,kæde:['eq','komp','drev'],til:{eq:true,komp:true,drev:true},p:{...KANALSTD,...p},mute:false,solo:false,auto:[],klip:[],...ekstra});

/* kurve for mætning: blød, symmetrisk, fjernes helt ved 0 */
const kurver={};function kurve(d){const q=Math.round(d);if(kurver[q])return kurver[q];const n=4097,c=new Float32Array(n),k=.15+q/100*5;for(let i=0;i<n;i++){const x=(i/(n-1)*2-1)*2;c[i]=Math.tanh(k*x)/k*(1+k*.35)/1}return kurver[q]=c}

class Kanal{
 constructor(M,def,offline){const c=this.c=M.c;this.def=def;this.ind=c.createGain();this.trim=c.createGain();this.ind.connect(this.trim);
  this.eq=['highpass','lowshelf','peaking','peaking','highshelf'].map(t=>{const f=c.createBiquadFilter();f.type=t;return f});for(let i=0;i<4;i++)this.eq[i].connect(this.eq[i+1]);this.eq[0].Q.value=-3;
  this.komp=new AudioWorkletNode(c,'komp',{numberOfInputs:2,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{stille:offline}});this.gr=0;this.komp.port.onmessage=e=>this.gr=e.data;
  this.dInd=c.createGain();this.dInd.gain.value=.5;this.drev=c.createWaveShaper();this.drev.oversample='2x';this.dInd.connect(this.drev);
  this.vol=c.createGain();this.auto=c.createGain();this.lyd=c.createGain();this.pan=c.createStereoPanner();this.vol.connect(this.auto).connect(this.lyd).connect(this.pan);
  this.rum=c.createGain();this.eko=c.createGain();this.pan.connect(this.rum);this.pan.connect(this.eko);
  this.a=c.createAnalyser();this.a.fftSize=1024;this.pan.connect(this.a);this.før=c.createAnalyser();this.før.fftSize=4096;this.før.smoothingTimeConstant=.82;this.kobl();this.sæt(true)}
 kobl(){const d=this.def;[this.trim,this.eq[4],this.komp,this.drev].forEach(n=>n.disconnect());let p=this.trim;d.kæde.forEach(m=>{if(!d.til[m]||(m==='drev'&&!d.p.drev))return;const [i,u]=m==='eq'?[this.eq[0],this.eq[4]]:m==='komp'?[this.komp,this.komp]:[this.dInd,this.drev];p.connect(i);p=u});p.connect(this.vol);p.connect(this.før);this.harDrev=!!d.p.drev}
 sæt(nu){const p=this.def.p,t=this.c.currentTime,s=(a,v)=>nu?a.setValueAtTime(v,t):a.setTargetAtTime(v,t,.012);if(!!p.drev!==this.harDrev)this.kobl();
  s(this.trim.gain,db(p.trim)*(p.fase?-1:1));sætEq(this.eq,p,s);const k=this.komp.parameters;[['thr','thr'],['ratio','ratio'],['att','att'],['rel','rel'],['knee','knee'],['gain','mk'],['key','key'],['sc','sc']].forEach(([a,b])=>{const v=p[b]??0;nu?k.get(a).setValueAtTime(v,t):k.get(a).setTargetAtTime(v,t,.008)});
  if(p.drev)this.drev.curve=kurve(p.drev);s(this.vol.gain,p.vol<=-60?0:db(p.vol));s(this.pan.pan,p.pan/100);s(this.rum.gain,p.rum<=-60?0:db(p.rum));s(this.eko.gain,p.eko<=-60?0:db(p.eko))}
 fri(){this.pan.disconnect();this.ind.disconnect();this.komp.port.onmessage=null}}
function sætEq(e,p,s){s(e[0].frequency,p.hpf<=20?5:p.hpf);s(e[1].gain,p.lo);s(e[1].frequency,p.loF);s(e[2].gain,p.m1);s(e[2].frequency,p.m1F);s(e[2].Q,p.m1Q);s(e[3].gain,p.m2);s(e[3].frequency,p.m2F);s(e[3].Q,p.m2Q);s(e[4].gain,p.hi);s(e[4].frequency,p.hiF)}

function rumklang(c,sek,mørk){const n=Math.round(c.sampleRate*sek),b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let s=4242+ch*77,l=0,l2=0;const r=()=>{s=(s*16807)%2147483647;return s/1073741823.5-1};
  [[11,.7],[17,-.55],[23,.5],[31,-.42],[41,.36],[53,-.3],[67,.24]].forEach(([ms,g],j)=>{const i=Math.round((ms+(ch?j*1.3:0))*.001*c.sampleRate);if(i<n)d[i]+=g*.5});
  for(let i=0;i<n;i++){const t=i/c.sampleRate,k=Math.exp(-6.9*t/sek),a=Math.min(.95,.18+.75*Math.min(1,t/sek*mørk));l+=(r()-l)*(1-a);l2+=(l-l2)*.8;d[i]+=l2*k*Math.min(1,t*60)*.55}}
 let e=0;const d=b.getChannelData(0);for(let i=0;i<n;i++)e+=d[i]*d[i];const g=1/Math.sqrt(e);for(let ch=0;ch<2;ch++){const x=b.getChannelData(ch);for(let i=0;i<n;i++)x[i]*=g}return b}

/* bygger hele pulten i en kontekst */
class Graf{
 constructor(c,S,offline){this.c=c;this.S=S;this.off=offline;this.buf={};const m=this.mind=c.createGain();this.kd=c.createGain();m.connect(this.kd);
  this.rum=c.createGain();this.eko=c.createGain();const pre=c.createDelay(.2);pre.delayTime.value=.022;this.kv=c.createConvolver();this.kv.normalize=false;const h=c.createBiquadFilter();h.type='highpass';h.frequency.value=220;const l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=7500;this.rumUd=c.createGain();this.rum.connect(pre).connect(h).connect(l).connect(this.kv).connect(this.rumUd).connect(m);
  this.dA=c.createDelay(3);this.dB=c.createDelay(3);const f1=c.createBiquadFilter();f1.type='lowpass';f1.frequency.value=3200;const f2=c.createBiquadFilter();f2.type='highpass';f2.frequency.value=260;this.fb=c.createGain();const mo=c.createGain();mo.channelCount=1;mo.channelCountMode='explicit';const pl=c.createStereoPanner(),pr=c.createStereoPanner();pl.pan.value=-.75;pr.pan.value=.75;this.ekoUd=c.createGain();
  this.eko.connect(mo).connect(f2).connect(this.dA);this.dA.connect(f1).connect(this.dB);this.dB.connect(this.fb).connect(this.dA);this.dA.connect(pl).connect(this.ekoUd);this.dB.connect(pr).connect(this.ekoUd);this.ekoUd.connect(m);this.ekoUd.connect(this.rum);
  this.G={};S.grupper.forEach(g=>{const k=new Kanal(this,g,offline);k.pan.connect(m);k.rum.connect(this.rum);k.eko.connect(this.eko);this.G[g.id]=k});this.K={};S.spor.forEach(s=>this.nytSpor(s));
  const M=this.M={};M.eq=['highpass','lowshelf','peaking','peaking','highshelf'].map(t=>{const f=c.createBiquadFilter();f.type=t;return f});for(let i=0;i<4;i++)M.eq[i].connect(M.eq[i+1]);M.eq[0].Q.value=-3;
  M.komp=new AudioWorkletNode(c,'komp',{numberOfInputs:2,outputChannelCount:[2],processorOptions:{stille:offline}});M.gr=0;M.komp.port.onmessage=e=>M.gr=e.data;M.dInd=c.createGain();M.dInd.gain.value=.5;M.drev=c.createWaveShaper();M.drev.oversample='4x';M.dInd.connect(M.drev);
  /* bredde i midte/side */
  const sp=c.createChannelSplitter(2),me=c.createChannelMerger(2);M.bInd=c.createGain();M.bInd.channelCount=2;M.bInd.channelCountMode='explicit';M.bInd.connect(sp);const g=v=>{const x=c.createGain();x.gain.value=v;return x};M.ll=g(1);M.lr=g(0);M.rl=g(0);M.rr=g(1);sp.connect(M.ll,0);sp.connect(M.rl,1);sp.connect(M.rr,1);sp.connect(M.lr,0);M.ll.connect(me,0,0);M.rl.connect(me,0,0);M.rr.connect(me,0,1);M.lr.connect(me,0,1);M.ind=c.createGain();me.connect(M.ind);
  M.lim=new AudioWorkletNode(c,'limiter',{numberOfInputs:1,outputChannelCount:[2],processorOptions:{stille:offline}});M.lgr=0;M.lim.port.onmessage=e=>M.lgr=e.data;M.ind.connect(M.lim);
  M.våd=c.createGain();M.tør=c.createGain();M.tør.gain.value=0;M.lim.connect(M.våd);const forsink=c.createDelay(.1);forsink.delayTime.value=(Math.round(c.sampleRate*.004)+16)/c.sampleRate;m.connect(forsink).connect(M.tør);this.ud=c.createGain();M.våd.connect(this.ud);M.tør.connect(this.ud);
  if(!offline){const an=n=>{const a=c.createAnalyser();a.fftSize=4096;a.smoothingTimeConstant=.82;n.connect(a);return a};M.aInd=an(m);M.aUd=an(this.ud);const s2=c.createChannelSplitter(2);this.ud.connect(s2);M.aL=c.createAnalyser();M.aR=c.createAnalyser();M.aL.fftSize=M.aR.fftSize=2048;s2.connect(M.aL,0);s2.connect(M.aR,1);M.maaler=new AudioWorkletNode(c,'maaler',{numberOfInputs:1,numberOfOutputs:1});this.ud.connect(M.maaler);const nul=c.createGain();nul.gain.value=0;M.maaler.connect(nul).connect(c.destination);M.d={M:-99,S:-99,I:-99,LRA:0,tp:-99,nu:-99,kor:0}}
  this.koblM();this.sætRum();this.sætM(true);this.lydhør(true)}
 nytSpor(s){const k=new Kanal(this,s,this.off);k.pan.connect((this.G[s.gruppe]||{ind:this.mind}).ind);k.rum.connect(this.rum);k.eko.connect(this.eko);this.K[s.id]=k;if(this.K.stor)this.nøgle(k);return k}
 nøgle(k){if(!this.kn){this.kn=this.c.createGain();this.K.stor.ind.connect(this.kn)}this.kn.connect(k.komp,0,1)}
 fjern(id){const k=this.K[id];if(k){k.fri();delete this.K[id]}}
 koblM(){const M=this.M,d=this.S.master;[this.kd,M.eq[4],M.komp,M.drev].forEach(n=>n.disconnect());let p=this.kd;d.kæde.forEach(m=>{if(!d.til[m]||(m==='drev'&&!d.p.drev))return;const [i,u]=m==='eq'?[M.eq[0],M.eq[4]]:m==='komp'?[M.komp,M.komp]:[M.dInd,M.drev];p.connect(i);p=u});p.connect(M.bInd);M.harDrev=!!d.p.drev}
 sætM(nu){const M=this.M,p=this.S.master.p,t=this.c.currentTime,s=(a,v)=>nu?a.setValueAtTime(v,t):a.setTargetAtTime(v,t,.012);if(!!p.drev!==M.harDrev)this.koblM();sætEq(M.eq,p,s);const k=M.komp.parameters;[['thr','thr'],['ratio','ratio'],['att','att'],['rel','rel'],['knee','knee'],['gain','mk'],['sc','sc']].forEach(([a,b])=>s(k.get(a),p[b]));if(p.drev)M.drev.curve=kurve(p.drev);
  const w=p.bredde/100,a=(1+w)/2,b=(1-w)/2;s(M.ll.gain,a);s(M.rr.gain,a);s(M.rl.gain,b);s(M.lr.gain,b);s(M.ind.gain,db(p.ind));s(M.lim.parameters.get('loft'),p.loft);s(M.lim.parameters.get('rel'),p.limrel);s(M.lim.parameters.get('on'),this.S.master.til.lim?1:0)}
 sætRum(){const r=this.S.rum,c=this.c;const n=r.tid+'/'+r.mørk;if(this.rn!==n){this.kv.buffer=rumklang(c,r.tid,r.mørk);this.rn=n}this.rumUd.gain.value=db(r.niveau);const t=60/this.S.bpm*r.eko;this.dA.delayTime.setTargetAtTime(t,c.currentTime,.02);this.dB.delayTime.setTargetAtTime(t,c.currentTime,.02);if(this.off){this.dA.delayTime.value=t;this.dB.delayTime.value=t}this.fb.gain.value=r.tilbage/100}
 lydhør(nu){const S=this.S,t=this.c.currentTime,solo=S.spor.some(s=>s.solo);S.spor.forEach(s=>{const k=this.K[s.id];if(!k)return;const v=(s.mute||(solo&&!s.solo))?0:1;nu?k.lyd.gain.setValueAtTime(v,t):k.lyd.gain.setTargetAtTime(v,t,.006)});S.grupper.forEach(g=>this.G[g.id].lyd.gain.setTargetAtTime(g.mute?0:1,t,.006))}
 b(n,d){return this.buf[n]||(this.buf[n]=somBuffer(this.c,d))}
 /* spil ét trin af sangen til tiden t */
 trin(plads,i,t,lev){const S=this.S,bog=S.sang[plads],sek=60/S.bpm/4;S.spor.forEach(s=>{if(s.type==='lyd'||(s.klip[plads]===0))return;const m=(S.mønstre[bog]||{})[s.id];if(!m)return;
   if(s.type==='tromme'){const v=m[i];if(v>0)this.node(s,trommeLyd(s.lyd),s.lyd,1,t,Math.pow(v,1.5),0,0,lev)}
   else m.forEach(n=>{if(n[0]===i){const [k,rod]=toneLyd(s.lyd,n[1]);this.node(s,lager[k],k,Math.pow(2,(n[1]-rod)/12),t,Math.pow(n[3],1.4),n[2]*sek,TONE[s.lyd].rel,lev)}})})}
 node(s,d,navn,rate,t,v,len,rel,lev){const c=this.c,q=c.createBufferSource();q.buffer=this.b(navn,d);q.playbackRate.value=rate;const g=c.createGain();g.gain.setValueAtTime(v,t);q.connect(g).connect(this.K[s.id].ind);q.start(Math.max(0,t));if(len){g.gain.setTargetAtTime(0,t+len,rel/3);q.stop(t+len+rel*2.5)}if(lev){lev.add(q);q.onended=()=>{lev.delete(q);g.disconnect()}}}
 klip(s,fra,t0,lev){(s.klipLyd||[]).forEach(k=>{const b=W.lyde[k.buf];if(!b)return;const st=k.start-fra;if(st+k.len<=0)return;const q=this.c.createBufferSource(),g=this.c.createGain(),off=k.off+Math.max(0,-st),l=k.len-Math.max(0,-st),t=t0+Math.max(0,st);q.buffer=b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(db(k.gain||0),t+.004);g.gain.setValueAtTime(db(k.gain||0),Math.max(t+.005,t+l-.006));g.gain.linearRampToValueAtTime(0,t+l);q.connect(g).connect(this.K[s.id].ind);q.start(t,off,l+.01);if(lev){lev.add(q);q.onended=()=>lev.delete(q)}})}
 autom(plads,t,nu){this.S.spor.forEach(s=>{const v=s.auto[plads]??0,g=this.K[s.id].auto.gain;nu?g.setValueAtTime(db(v),t):g.setTargetAtTime(db(v),t,.03)})}
}

const W=window.Studie={lyde:{},SR,TROMME,TONE,KANALSTD,MASTERSTD,kanal,db,mhz,kl,S:null,graf:null,spiller:false,T:32};
const lyt={};W.på=(n,f)=>{(lyt[n]=lyt[n]||[]).push(f)};const sig=W.sig=(n,d)=>(lyt[n]||[]).forEach(f=>f(d));
W.trinSek=()=>60/W.S.bpm/4;W.pladsSek=()=>W.trinSek()*W.T;W.sangSek=()=>W.pladsSek()*W.S.sang.length;
/* swing flytter hver anden 16.-del */
const sving=i=>(i%2?(W.S.swing-50)/50:0);
const lydtype=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
W.start=async function(S){W.S=S;const c=W.c=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive',sampleRate:SR});/* iPhone: skal vækkes i selve trykket, og lyden skal høres selv om telefonen er på lydløs */c.resume();lydtype('playback');c.onstatechange=()=>{if(c.state!=='running'&&W.spiller)c.resume().catch(()=>{})};await c.audioWorklet.addModule(WL);W.graf=new Graf(c,S,false);W.hoved=c.createGain();W.hoved.connect(c.destination);{const sp=c.createChannelSplitter(2),me=c.createChannelMerger(2),g=[0,1,2,3].map(i=>{const x=c.createGain();x.gain.value=i===0||i===3?1:0;sp.connect(x,i>>1);x.connect(me,0,i&1);return x});W.graf.ud.connect(sp);me.connect(W.hoved);W.lyt=m=>{const M={stereo:[1,0,0,1],mono:[.5,.5,.5,.5],side:[.5,-.5,-.5,.5]}[m];g.forEach((x,i)=>x.gain.setTargetAtTime(M[i],c.currentTime,.01));W.lytter=m}}W.graf.M.maaler.port.onmessage=e=>{Object.assign(W.graf.M.d,e.data);sig('måling',W.graf.M.d)};varm(S);sig('klar')};
function varm(S){const brug=new Set();S.spor.forEach(s=>{if(s.type==='tromme')trommeLyd(s.lyd);if(s.type==='tone')Object.values(S.mønstre).forEach(m=>(m[s.id]||[]).forEach(n=>brug.add(s.lyd+'|'+n[1])))});[...brug].forEach(k=>{const [l,m]=k.split('|');toneLyd(l,+m)})}W.varm=varm;
let ur=null;const lev=new Set();let pPlads=0,pTrin=0,næste=0,t0=0,fra=0;W.sløjfe=null;
function urStart(){if(!ur){const b=new Blob(['let i;onmessage=e=>{clearInterval(i);if(e.data)i=setInterval(()=>postMessage(0),20)}'],{type:'text/javascript'});ur=new Worker(URL.createObjectURL(b));ur.onmessage=planlæg}ur.postMessage(1)}
function planlæg(){if(!W.spiller)return;const c=W.c,S=W.S;while(næste<c.currentTime+.12){const sek=W.trinSek();if(pTrin===0){W.graf.autom(pPlads,næste)}W.graf.trin(pPlads,pTrin,næste+sving(pTrin)*sek,lev);if(W.klik&&pTrin%4===0)kliklyd(næste,pTrin%16===0);W.hist.push([næste,pPlads,pTrin]);if(W.hist.length>64)W.hist.shift();næste+=sek;if(++pTrin>=W.T){pTrin=0;pPlads++;const sl=W.sløjfe||[0,S.sang.length-1];if(pPlads>sl[1]||pPlads>=S.sang.length){if(W.optager){pPlads=Math.min(pPlads,S.sang.length-1);continue}pPlads=sl[0];t0=næste-pPlads*W.pladsSek();S.spor.forEach(s=>s.type==='lyd'&&W.graf.klip(s,pPlads*W.pladsSek(),næste,lev))}}}}
function kliklyd(t,h){const c=W.c,o=c.createOscillator(),g=c.createGain();o.frequency.value=h?1500:1000;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.04);o.connect(g).connect(W.hoved);o.start(t);o.stop(t+.05)}
W.hist=[];
W.spil=function(plads){const c=W.c;c.resume();if(W.spiller)W.stop(true);pPlads=plads??(W.pladsNu||0);pTrin=0;næste=c.currentTime+.09;fra=pPlads*W.pladsSek();t0=næste-fra;W.graf.autom(pPlads,c.currentTime,true);W.S.spor.forEach(s=>s.type==='lyd'&&W.graf.klip(s,fra,næste,lev));W.t0=()=>t0;W.spiller=true;W.hist=[];urStart();planlæg();sig('transport')};
W.stop=function(stil){const i=W.pos();W.pladsNu=i.plads;W.spiller=false;ur&&ur.postMessage(0);const t=W.c.currentTime;lev.forEach(q=>{try{q.stop(t+.02)}catch(e){}});lev.clear();if(!stil)sig('transport')};
W.pos=function(){if(!W.spiller)return {plads:W.pladsNu||0,trin:0,sek:(W.pladsNu||0)*(W.S?W.pladsSek():0)};const t=W.c.currentTime-(W.c.outputLatency||0);let h=null;for(const x of W.hist)if(x[0]<=t)h=x;if(!h)return {plads:pPlads,trin:0,sek:fra};const f=Math.min(1,(t-h[0])/W.trinSek());return {plads:h[1],trin:h[2]+f,sek:(h[1]*W.T+h[2]+f)*W.trinSek()}};
W.prøv=function(s,m,v=.8){const t=W.c.currentTime+.005;W.c.resume();if(s.type==='tromme')W.graf.node(s,trommeLyd(s.lyd),s.lyd,1,t,Math.pow(v,1.5),0,0);else if(s.type==='tone'){const [k,rod]=toneLyd(s.lyd,m);W.graf.node(s,lager[k],k,Math.pow(2,(m-rod)/12),t,Math.pow(v,1.4),.35,TONE[s.lyd].rel)}};
W.opd=function(id){const g=W.graf;if(!g)return;if(id==='master')g.sætM();else if(g.K[id])g.K[id].sæt();else if(g.G[id])g.G[id].sæt();gem()};
W.omkobl=id=>{const g=W.graf;if(id==='master'){g.koblM();g.sætM()}else (g.K[id]||g.G[id]).kobl();gem()};
W.find=id=>id==='master'?W.S.master:W.S.spor.find(s=>s.id===id)||W.S.grupper.find(s=>s.id===id);
/* A/B: masterkæden mod rå mix i samme lydstyrke */
W.ab=function(rå){const M=W.graf.M,t=W.c.currentTime;W.rå=rå;let g=1;if(rå&&W.match!==false){const a=rms(M.aInd),b=rms(M.lim._a||(M.lim._a=(()=>{const x=W.c.createAnalyser();x.fftSize=4096;M.lim.connect(x);return x})()));if(a>1e-5&&b>1e-5)g=kl(b/a,.25,4)}M.tør.gain.setTargetAtTime(rå?g:0,t,.012);M.våd.gain.setTargetAtTime(rå?0:1,t,.012)};
function rms(a){const d=new Float32Array(4096);a.getFloatTimeDomainData(d);let s=0;for(const v of d)s+=v*v;return Math.sqrt(s/4096)}
const td=new Float32Array(1024);W.top=a=>{a.getFloatTimeDomainData(td);let m=0;for(let i=0;i<1024;i++){const v=Math.abs(td[i]);if(v>m)m=v}return m};

/* fortryd og autogem */
const nøgle='wasla-studie-'+(document.body?document.body.dataset.studie:'')+'-';let H=[],hi=-1,gt=null;
const fryst=()=>JSON.stringify(W.S);function nuGem(){clearTimeout(gt);gt=null;const j=fryst();if(H[hi]!==j){H=H.slice(0,hi+1);H.push(j);if(H.length>80)H.shift();hi=H.length-1}try{localStorage.setItem(nøgle+(document.body.dataset.studie||''),j)}catch(e){}sig('gemt')}function gem(){clearTimeout(gt);gt=setTimeout(nuGem,260)}W.gem=gem;
W.fortryd=n=>{if(gt)nuGem();const i=hi+n;if(i<0||i>=H.length)return;hi=i;W.indlæs(JSON.parse(H[hi]))};
W.gemt=()=>{try{return JSON.parse(localStorage.getItem(nøgle+(document.body.dataset.studie||'')))}catch(e){return null}};
W.glem=()=>{try{localStorage.removeItem(nøgle+(document.body.dataset.studie||''))}catch(e){}};
W.indlæs=function(N){const sp=W.spiller,pl=W.pos().plads;if(sp)W.stop(true);const g=W.graf;Object.keys(g.K).forEach(id=>g.fjern(id));g.kn=null;Object.values(g.G).forEach(k=>k.fri());Object.keys(W.S).forEach(k=>delete W.S[k]);Object.assign(W.S,N);W.S.grupper.forEach(d=>{const k=new Kanal(g,d,false);k.pan.connect(g.mind);k.rum.connect(g.rum);k.eko.connect(g.eko);g.G[d.id]=k});W.S.spor.forEach(s=>g.nytSpor(s));g.koblM();g.sætM();g.sætRum();g.lydhør();varm(W.S);sig('tegn');if(sp)W.spil(Math.min(pl,W.S.sang.length-1))};
W.tilføj=function(navn,buf,start=0){const id='lyd'+Date.now().toString(36)+Math.floor(Math.random()*99);W.lyde[id]=buf;const s=kanal(id,navn.slice(0,18),'lyd','','stemme');s.klipLyd=[{buf:id,start,off:0,len:buf.duration,gain:0}];W.S.spor.push(s);W.graf.nytSpor(s);W.graf.lydhør();while(W.sangSek()<start+buf.duration&&W.S.sang.length<200){W.S.sang.push('-')}gem();sig('tegn');return s};
W.slet=id=>{W.graf.fjern(id);W.S.spor=W.S.spor.filter(s=>s.id!==id);gem();sig('tegn')};
W.importér=async function(filer){const ud=[];for(const f of filer){try{const b=await W.c.decodeAudioData(await f.arrayBuffer());ud.push(W.tilføj(f.name.replace(/\.[^.]+$/,''),b))}catch(e){sig('besked','Kunne ikke læse '+f.name+'. Brug WAV, AIFF, FLAC, MP3 eller M4A.')}}return ud};
/* optagelse, lagt tilbage i tid efter ind- og udgangsforsinkelse */
W.optag=async function(){if(W.optager){const o=W.optager;W.optager=null;o.n.port.postMessage(false);o.st.getTracks().forEach(t=>t.stop());lydtype('playback');W.stop();const L=o.d.reduce((a,x)=>a+x.d.length,0);if(L<2400){sig('besked','Der kom ingen lyd fra mikrofonen.');return}const b=W.c.createBuffer(1,L,W.c.sampleRate),x=b.getChannelData(0);let i=0;o.d.forEach(q=>{x.set(q.d,i);i+=q.d.length});
  const lat=(W.c.outputLatency||0)+(W.c.baseLatency||0)+(o.lat||0)+(W.S.latens||0)/1000,st=o.d[0].t-o.t0-lat,s=W.tilføj('Optagelse '+(++W.nr),b,Math.max(0,st));if(st<0){s.klipLyd[0].off=-st;s.klipLyd[0].len=b.duration+st}s.klipLyd[0].start=Math.max(0,st);W.pladsNu=o.pl;sig('tegn');return s}
 let st;lydtype('play-and-record');try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e){lydtype('playback');sig('besked','Mikrofonen er ikke slået til. Tillad den i browseren, og prøv igen.');return}
 let q;try{q=W.c.createMediaStreamSource(st)}catch(e){st.getTracks().forEach(t=>t.stop());sig('besked','Din browser kan ikke optage ved 48 kHz. Brug Chrome, Edge eller Safari til optagelse.');return}
 const n=new AudioWorkletNode(W.c,'optager',{numberOfInputs:1,numberOfOutputs:1,channelCount:1,channelCountMode:'explicit'}),z=W.c.createGain();z.gain.value=0;q.connect(n).connect(z).connect(W.c.destination);const pl=W.pos().plads,o={n,st,d:[],pl,lat:(st.getAudioTracks()[0].getSettings().latency||0)};n.port.onmessage=e=>o.d.push(e.data);W.optager=o;W.spil(pl);o.t0=t0;n.port.postMessage(true);sig('transport')};W.nr=0;

/* eksport */
W.gengiv=async function(opt={}){const S=JSON.parse(fryst()),sr=opt.sr||48000;if(opt.kun)S.spor.forEach(s=>{s.solo=s.id===opt.kun});if(opt.rå){S.master.til={eq:false,komp:false,drev:false,lim:false};S.master.p={...MASTERSTD}}
 const hale=opt.hale??3,len=W.sangSek()+hale,forsk=(Math.round(sr*.004)+16),c=new OfflineAudioContext(2,Math.ceil(len*sr)+forsk,sr);await c.audioWorklet.addModule(WL);const g=new Graf(c,S,true);g.ud.connect(c.destination);const sek=W.trinSek();
 S.sang.forEach((b,p)=>{g.autom(p,p*W.pladsSek(),p===0);for(let i=0;i<W.T;i++)g.trin(p,i,(p*W.T+i+sving(i))*sek)});S.spor.forEach(s=>s.type==='lyd'&&g.klip(s,0,0));
 const b=await c.startRendering(),ud=[0,1].map(ch=>b.getChannelData(ch).slice(forsk));return {k:ud,sr}};
W.wav=function({k,sr},bit=24){const n=k[0].length,B=bit/8,o=new DataView(new ArrayBuffer(44+n*2*B)),s=(p,t)=>{for(let i=0;i<t.length;i++)o.setUint8(p+i,t.charCodeAt(i))};s(0,'RIFF');o.setUint32(4,36+n*2*B,true);s(8,'WAVEfmt ');o.setUint32(16,16,true);o.setUint16(20,bit===32?3:1,true);o.setUint16(22,2,true);o.setUint32(24,sr,true);o.setUint32(28,sr*2*B,true);o.setUint16(32,2*B,true);o.setUint16(34,bit,true);s(36,'data');o.setUint32(40,n*2*B,true);let p=44;const q=Math.pow(2,bit-1);
 for(let i=0;i<n;i++)for(let c=0;c<2;c++){const v=k[c][i];if(bit===32){o.setFloat32(p,v,true)}else{const x=kl(Math.round(v*(q-1)+Math.random()-Math.random()),-q,q-1);if(bit===16)o.setInt16(p,x,true);else{o.setUint8(p,x&255);o.setUint8(p+1,(x>>8)&255);o.setUint8(p+2,(x>>16)&255)}}p+=B}return new Blob([o],{type:'audio/wav'})};
/* samme mål som live, på en færdig fil */
W.mål=async function({k,sr}){const c=new OfflineAudioContext(2,k[0].length+sr/5,sr);await c.audioWorklet.addModule(WL);const b=c.createBuffer(2,k[0].length,sr);b.copyToChannel(k[0],0);b.copyToChannel(k[1],1);const q=c.createBufferSource();q.buffer=b;const n=new AudioWorkletNode(c,'maaler',{numberOfInputs:1,numberOfOutputs:1});let d=null;n.port.onmessage=e=>d=e.data;q.connect(n).connect(c.destination);q.start();await c.startRendering();for(let i=0;i<40&&!d;i++)await new Promise(r=>setTimeout(r,25));await new Promise(r=>setTimeout(r,150));return d};
const crcT=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[i]=c>>>0}return t})();
W.zip=async function(filer){const dele=[],kat=[];let pos=0;const e=new TextEncoder();for(const [navn,bl] of filer){const d=new Uint8Array(await bl.arrayBuffer()),n=e.encode(navn);let c=~0;for(let i=0;i<d.length;i++)c=crcT[(c^d[i])&255]^(c>>>8);c=(~c)>>>0;const h=(sig,ekstra)=>{const v=new DataView(new ArrayBuffer(ekstra?46:30));let p=0;const w2=x=>{v.setUint16(p,x,true);p+=2},w4=x=>{v.setUint32(p,x,true);p+=4};w4(sig);if(ekstra)w2(20);w2(20);w2(2048);w2(0);w2(0);w2(33);w4(c);w4(d.length);w4(d.length);w2(n.length);w2(0);if(ekstra){w2(0);w2(0);w2(0);w4(0);w4(pos)}return v.buffer};kat.push(h(0x02014b50,true),n);const l=h(0x04034b50,false);dele.push(l,n,d);pos+=30+n.length+d.length}
 const ks=kat.reduce((a,x)=>a+x.byteLength,0),v=new DataView(new ArrayBuffer(22));v.setUint32(0,0x06054b50,true);v.setUint16(8,filer.length,true);v.setUint16(10,filer.length,true);v.setUint32(12,ks,true);v.setUint32(16,pos,true);return new Blob([...dele,...kat,v.buffer],{type:'application/zip'})};
W.hent=(bl,navn)=>{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=navn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
/* svarkurver til tegning */
let rc=null;W.eqKurve=function(p,F){if(!rc)rc=new OfflineAudioContext(1,1,SR);const ud=new Float32Array(F.length).fill(0),m=new Float32Array(F.length),f=new Float32Array(F.length),e=['highpass','lowshelf','peaking','peaking','highshelf'].map(t=>{const b=rc.createBiquadFilter();b.type=t;return b});e[0].Q.value=-3;sætEq(e,p,(a,v)=>{a.value=v});e.forEach(b=>{b.getFrequencyResponse(F,m,f);for(let i=0;i<F.length;i++)ud[i]+=20*Math.log10(m[i]+1e-6)});return ud};
W.kompUd=(x,p)=>{const d=x-p.thr,s=1-1/p.ratio;let c=0;if(2*d>p.knee)c=s*d;else if(2*d>-p.knee&&p.knee>0)c=s*(d+p.knee/2)**2/(2*p.knee);return x-c+p.mk};
})();
