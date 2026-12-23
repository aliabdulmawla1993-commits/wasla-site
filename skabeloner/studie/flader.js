/* Wasla studie: betjening. Knapper, fadere og node-flader, fælles for begge studier. */
(function(){const W=window.Studie,F=window.Flade={},kl=W.kl,DPR=Math.min(2,window.devicePixelRatio||1);
const hz=v=>v>=1000?(v/1000).toFixed(v>=10000?1:2).replace('.',',')+' kHz':Math.round(v)+' Hz',d1=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1).replace('.',',')+' dB',ms=v=>v<10?v.toFixed(1).replace('.',',')+' ms':Math.round(v)+' ms';
F.d1=d1;F.hz=hz;
F.P={trim:['Forstærkning',-24,24,0,d1],hpf:['Lavt snit',20,600,1,v=>v<=20?'Fra':hz(v)],lo:['Bund',-15,15,0,d1],loF:['Bund frekvens',30,450,1,hz],m1:['Lav mellemtone',-15,15,0,d1],m1F:['Lav mellemtone frekvens',80,2500,1,hz],m1Q:['Lav mellemtone bredde',.3,8,1,v=>'Q '+v.toFixed(1).replace('.',',')],m2:['Høj mellemtone',-15,15,0,d1],m2F:['Høj mellemtone frekvens',400,12000,1,hz],m2Q:['Høj mellemtone bredde',.3,8,1,v=>'Q '+v.toFixed(1).replace('.',',')],hi:['Top',-15,15,0,d1],hiF:['Top frekvens',2000,18000,1,hz],
 thr:['Tærskel',-60,0,0,d1],ratio:['Forhold',1,20,1,v=>v.toFixed(1).replace('.',',')+':1'],att:['Attack',.1,200,1,ms],rel:['Release',10,1500,1,ms],knee:['Knæ',0,24,0,v=>v.toFixed(0)+' dB'],mk:['Løft',-12,18,0,d1],sc:['Detektor lavt snit',20,400,1,hz],drev:['Mætning',0,100,0,v=>v<.5?'Fra':Math.round(v)+' %'],vol:['Niveau',-60,10,0,v=>v<=-60?'−∞':d1(v)],pan:['Panorering',-100,100,0,v=>Math.abs(v)<1?'Midt':(v<0?'V ':'H ')+Math.round(Math.abs(v))],rum:['Til rum',-60,6,0,v=>v<=-60?'Fra':d1(v)],eko:['Til ekko',-60,6,0,v=>v<=-60?'Fra':d1(v)],
 bredde:['Bredde',0,180,0,v=>Math.round(v)+' %'],ind:['Løft til limiter',-6,18,0,d1],loft:['Loft',-6,0,0,v=>d1(v).replace('dB','dBTP')],limrel:['Limiter release',20,600,1,ms]};
F.norm=(k,v)=>{const p=F.P[k];if(k==='vol'||k==='rum'||k==='eko')return F.volPos(v,p[2]);return p[3]?Math.log(v/p[1])/Math.log(p[2]/p[1]):(v-p[1])/(p[2]-p[1])};
F.unorm=(k,n)=>{const p=F.P[k];n=kl(n,0,1);if(k==='vol'||k==='rum'||k==='eko')return F.volVal(n,p[2]);return p[3]?p[1]*Math.pow(p[2]/p[1],n):p[1]+n*(p[2]-p[1])};
/* fadertaper: finest omkring 0 */
F.volPos=(d,top)=>d<=-60?0:d<-30?(d+60)/30*.16:d<-10?.16+(d+30)/20*.32:.48+(d+10)/(top+10)*.52;F.volVal=(n,top)=>n<=.004?-60:n<.16?n/.16*30-60:n<.48?(n-.16)/.32*20-30:(n-.48)/.52*(top+10)-10;
F.fmt=(k,v)=>F.P[k][4](v);
/* dobbelttryk går tilbage til det, automatikken valgte, ellers til nul */
F.hånd=(id,k)=>{const h=W.S.hånd||(W.S.hånd={});(h[id]||(h[id]={}))[k]=1};
F.std=(id,k)=>W.S.auto&&W.S.auto[id]&&W.S.auto[id][k]!=null?W.S.auto[id][k]:(id==='master'?W.MASTERSTD:W.KANALSTD)[k];
let info=null;F.info=el=>info=el;const vis=(navn,k,v)=>{if(info){info.textContent=navn+' · '+F.P[k][0]+'  '+F.fmt(k,v)}W.sig('rør',{navn,k,v})};
/* fælles drej/træk på et element. rod: hvor mange pixels fuld vej er */
F.træk=function(el,id,k,opt={}){const get=()=>W.find(id).p[k],navn=()=>id==='master'?'Master':W.find(id).navn,sæt=(v,auto)=>{const p=F.P[k];W.find(id).p[k]=kl(v,p[1],p[2]);if(!auto)F.hånd(id,k);else if(W.S.hånd&&W.S.hånd[id])delete W.S.hånd[id][k];W.opd(id);tegn();vis(navn(),k,W.find(id).p[k]);opt.efter&&opt.efter()};
 const tegn=()=>{const o=W.find(id);if(!o)return;const v=o.p[k];opt.tegn(F.norm(k,v),v);el.classList.toggle('egen',!!(W.S.hånd&&W.S.hånd[id]&&W.S.hånd[id][k]));el.setAttribute('aria-valuenow',(+v).toFixed(1));el.setAttribute('aria-valuetext',F.fmt(k,v))};
 el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-label',(id==='master'?'Master':navn())+' '+F.P[k][0]);el.setAttribute('aria-valuemin',F.P[k][1]);el.setAttribute('aria-valuemax',F.P[k][2]);el.style.touchAction='none';
 let y,x,n0,sidst=0;el.addEventListener('pointerdown',e=>{if(e.button)return;const nu=Date.now();if(nu-sidst<300){sæt(F.std(id,k),true);sidst=0;y=null;return}sidst=nu;y=e.clientY;x=e.clientX;n0=F.norm(k,get());el.setPointerCapture(e.pointerId);el.classList.add('greb');vis(navn(),k,get());e.preventDefault();el.focus({preventScroll:true})});
 el.addEventListener('pointermove',e=>{if(y==null)return;const fin=e.shiftKey?.2:1,d=((y-e.clientY)+(opt.lod?0:(e.clientX-x)*.6))/(opt.vej?opt.vej():170)*fin;n0+=d;y=e.clientY;x=e.clientX;sæt(F.unorm(k,n0));n0=kl(n0,-.05,1.05)});
 const op=()=>{y=null;el.classList.remove('greb')};el.addEventListener('pointerup',op);el.addEventListener('pointercancel',op);
 el.addEventListener('wheel',e=>{if(document.activeElement!==el)return;e.preventDefault();sæt(F.unorm(k,F.norm(k,get())-e.deltaY/2500))},{passive:false});
 el.addEventListener('keydown',e=>{const s={ArrowUp:.01,ArrowRight:.01,ArrowDown:-.01,ArrowLeft:-.01,PageUp:.08,PageDown:-.08}[e.key];if(s){e.preventDefault();e.stopPropagation();sæt(F.unorm(k,F.norm(k,get())+s*(e.shiftKey?.2:1)))}if(e.key==='Home'){e.preventDefault();sæt(F.std(id,k),true)}});tegn();return tegn};
F.lærred=function(cv){const r=cv.getBoundingClientRect(),w=Math.max(1,Math.round(r.width*DPR)),h=Math.max(1,Math.round(r.height*DPR));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const g=cv.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);return [g,w/DPR,h/DPR]};
const punkt=(cv,e)=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
/* trommeflade: tryk = slag, træk op/ned = anslag */
F.trommer=function(cv,o){const rk=()=>W.S.spor.filter(s=>s.type==='tromme'),m=()=>W.S.mønstre[o.mønster()],arr=s=>m()[s.id]||(m()[s.id]=Array(32).fill(0));let gr=null;
 const hit=e=>{const [x,y]=punkt(cv,e),r=cv.getBoundingClientRect(),R=rk(),i=Math.floor(x/r.width*32),j=Math.floor(y/r.height*R.length);return R[j]&&i>=0&&i<32?{s:R[j],i,y}:null};
 cv.addEventListener('pointerdown',e=>{const h=hit(e);if(!h)return;const a=arr(h.s);gr={...h,før:a[h.i],rørt:false,pid:e.pointerId,mal:null};if(!a[h.i]){a[h.i]=.8;gr.ny=true;if(!W.spiller)W.prøv(h.s,0,.8)}cv.setPointerCapture(e.pointerId);tegn()});
 cv.addEventListener('pointermove',e=>{if(!gr)return;const h=hit(e),dy=gr.y-punkt(cv,e)[1];if(gr.ny&&h&&h.s===gr.s&&h.i!==gr.i){arr(gr.s)[h.i]=arr(gr.s)[h.i]||.8;gr.mal=true}else if(!gr.mal&&Math.abs(dy)>4){gr.rørt=true;arr(gr.s)[gr.i]=kl((gr.før||.8)+dy/70,.1,1)}tegn()});
 cv.addEventListener('pointerup',()=>{if(gr&&!gr.rørt&&!gr.ny)arr(gr.s)[gr.i]=0;if(gr)W.gem();gr=null;tegn()});cv.addEventListener('pointercancel',()=>gr=null);
 function tegn(nu){const [g,w,h]=F.lærred(cv);g.clearRect(0,0,w,h);const R=rk(),bw=w/32,bh=h/R.length;o.tegn(g,w,h,bw,bh,R,s=>m()[s.id]||[],nu)}return tegn};
/* noderulle: tryk = ny node, træk = flyt, kant = længde, tryk på node = slet. Bunden er anslag */
F.rulle=function(cv,o){const T=()=>{const s=W.find(o.spor());return s&&s.type==='tone'?s:null},N=()=>{const m=W.S.mønstre[o.mønster()],s=T();return s?(m[s.id]||(m[s.id]=[])):[]},VH=46;let lav=48,høj=84,gr=null;
 function ramme(){const s=T();if(!s)return;let a=127,b=0;Object.values(W.S.mønstre).forEach(m=>(m[s.id]||[]).forEach(n=>{a=Math.min(a,n[1]);b=Math.max(b,n[1])}));if(a>b){a=W.TONE[s.lyd].lav+12;b=a+12}const mid=Math.round((a+b)/2),sp=Math.max(24,b-a+6);lav=mid-Math.ceil(sp/2);høj=lav+sp}
 const pt=e=>{const [x,y]=punkt(cv,e),r=cv.getBoundingClientRect(),H=r.height-VH;return {x,y,st:x/r.width*32,m:høj-Math.floor(y/H*(høj-lav)),v:y>H?kl(1-(y-H-4)/(VH-6),.1,1):null,px:r.width/32}};
 cv.addEventListener('pointerdown',e=>{const s=T();if(!s)return;const p=pt(e),a=N();cv.setPointerCapture(e.pointerId);if(p.v!==null){gr={vel:true};vel(p);return}const n=[...a].reverse().find(n=>n[1]===p.m&&p.st>=n[0]&&p.st<n[0]+n[2]);if(n){gr={n,kant:(n[0]+n[2]-p.st)*p.px<Math.min(9,n[2]*p.px*.35),s0:p.st-n[0],rørt:false};W.spiller||W.prøv(s,n[1],n[3])}else{const ny=[Math.floor(p.st),p.m,2,.7];a.push(ny);gr={n:ny,kant:true,s0:0,rørt:true};W.spiller||W.prøv(s,p.m,.7)}tegn()});
 function vel(p){const i=Math.floor(p.st);let nær=null,b=9;N().forEach(n=>{const d=Math.abs(n[0]-i);if(d<b){b=d;nær=n[0]}});if(b<2)N().forEach(n=>{if(n[0]===nær)n[3]=p.v??.1});tegn()}
 cv.addEventListener('pointermove',e=>{if(!gr){return}const p=pt(e);if(gr.vel){vel(p);return}const n=gr.n;if(gr.kant){const l=kl(Math.round(p.st-n[0]+.3),1,32-n[0]);if(l!==n[2]){n[2]=l;gr.rørt=true}}else{const s=kl(Math.round(p.st-gr.s0),0,32-n[2]),m=kl(p.m,lav+1,høj);if(s!==n[0]||m!==n[1]){if(m!==n[1]&&!W.spiller)W.prøv(T(),m,n[3]);n[0]=s;n[1]=m;gr.rørt=true}}tegn()});
 cv.addEventListener('pointerup',()=>{if(gr&&gr.n&&!gr.rørt){const a=N();a.splice(a.indexOf(gr.n),1)}if(gr)W.gem();gr=null;tegn()});cv.addEventListener('pointercancel',()=>gr=null);
 function tegn(nu){const [g,w,h]=F.lærred(cv);g.clearRect(0,0,w,h);const s=T();if(!s){o.tom&&o.tom(g,w,h);return}o.tegn(g,w,h-VH,VH,lav,høj,N(),nu)}tegn.ramme=ramme;ramme();return tegn};
F.bølge=function(buf,n){buf._t=buf._t||{};if(buf._t[n])return buf._t[n];const d=buf.getChannelData(0),st=d.length/n,u=new Float32Array(n);for(let i=0;i<n;i++){let m=0;for(let j=Math.floor(i*st);j<(i+1)*st;j+=Math.max(1,Math.floor(st/60)))m=Math.max(m,Math.abs(d[j]||0));u[i]=m}return buf._t[n]=u};
F.FREK=Float32Array.from({length:240},(_,i)=>20*Math.pow(1000,i/239));
/* genveje */
addEventListener('keydown',e=>{if(!W.graf||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();W.spiller?W.stop():W.spil()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();W.fortryd(e.shiftKey?1:-1)}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'){e.preventDefault();W.fortryd(1)}});
/* eksportboks, samme funktion begge steder */
F.eksport=async function(hvad,sr,bit,stat){const S=W.S,n=S.navn.replace(/[^\wæøåÆØÅ -]/g,''),v=t=>stat(t);try{if(hvad==='master'){v('Regner masteren ud …');const o=await W.gengiv({sr}),m=await W.mål(o);W.hent(W.wav(o,bit),n+' master '+sr/1000+'k '+bit+'bit.wav');v(`Færdig. ${m.I.toFixed(1).replace('.',',')} LUFS, ${m.tp.toFixed(1).replace('.',',')} dBTP, målt på selve filen.`)}
 else{const f=[];let i=0;for(const s of S.spor){v(`Regner spor ${++i} af ${S.spor.length} …`);const o=await W.gengiv({sr,rå:true,kun:s.id});f.push([String(i).padStart(2,'0')+' '+s.navn+'.wav',W.wav(o,bit)])}v('Pakker …');W.hent(await W.zip(f),n+' spor.zip');v('Færdig. Alle spor starter ved nul og passer sammen i ethvert program.')}}catch(e){console.error(e);v('Det gik galt. Prøv igen med færre spor.')}};
})();
