/* Wasla studie: producer, mixer og mastering uden mennesker. Alt er regler og målinger på den rigtige lyd, ingen fjernservice. */
(function(){
'use strict';
const W=window.Studie,A=window.Auto={},K=W.kanal,kl=W.kl;
const pause=()=>new Promise(r=>setTimeout(r,0));
const k1=(v,d=1)=>v.toFixed(d).replace('.',',').replace('-','−'),dB=v=>(v>0?'+':'')+k1(v)+' dB',hz=v=>v>=1000?k1(v/1000)+' kHz':Math.round(v)+' Hz';
/* tilfældighed med frø: samme frø giver samme sang */
function terning(f){let s=f>>>0||1;const r=()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};r.af=a=>a[Math.floor(r()*a.length)];return r}

/* ---------- 1. PRODUCER ---------- */
const TONER=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];A.TONER=TONER;
/* skala og firetrins-forløb pr. stemning. Trin tælles fra 0 */
const STEM=A.STEM={
 lys:{navn:'Lys',sk:[0,2,4,5,7,9,11],vers:[[0,5,3,4],[0,2,3,4],[0,4,5,3]],omk:[[3,4,5,0],[0,4,5,3],[3,0,4,5]],bro:[[5,3,1,4]],tempo:1.02},
 varm:{navn:'Varm',sk:[0,2,4,5,7,9,11],vers:[[1,4,0,5],[0,5,1,4]],omk:[[3,2,1,4],[3,4,2,5]],bro:[[3,2,1,0]],tempo:.97,sept:1},
 mørk:{navn:'Mørk',sk:[0,2,3,5,7,8,10],vers:[[0,5,2,6],[0,3,5,4]],omk:[[5,6,0,2],[0,5,3,6]],bro:[[3,5,0,6]],tempo:1},
 vemodig:{navn:'Vemodig',sk:[0,2,3,5,7,8,10],vers:[[0,2,5,3],[0,6,5,6]],omk:[[5,2,6,0],[2,6,0,5]],bro:[[5,3,2,6]],tempo:.95,sept:1},
 orient:{navn:'Hijaz',sk:[0,1,4,5,7,8,10],vers:[[0,1,0,6],[0,3,1,0]],omk:[[0,3,1,0],[1,0,6,0]],bro:[[3,1,6,0]],tempo:1}};
/* trommemønstre over 2 takter: 32 sekstendedele. o er omkvæd */
const G=A.GENRE={
 pop:{navn:'Pop',bpm:[100,118],swing:51,
  stor:['9-----7- 9------- 9-----7- 9--6----','9---7--- 9---7--- 9---7--- 9--67---'],lille:'----9--- ----9--- ----9--- ----9---',klap:[0,'----7--- ----7--- ----7--- ----7--3'],hat:'6-4-6-4- 6-4-6-4- 6-4-6-4- 6-4-6-44',åben:[0,'--5---5- --5---5- --5---5- --5---5-'],shaker:[0,'3232323232323232 3232323232323232'],
  bas:[[0,3,.85],[3,1,.55],[6,3,.8],[11,1,.5],[12,3,.7]],akk:[[0,6,.6],[6,6,.5],[14,2,.42]],lyde:{stor:'kicktør',bas:'basrund',tangent:'elpiano',melodi:'pluk'},rum:[1.8,.85],
  mål:{stor:-17,bas:-19,stemme:-15}},
 house:{navn:'House',bpm:[121,126],swing:54,
  stor:['9---9--- 9---9--- 9---9--- 9---9---','9---9--- 9---9--- 9---9--- 9---9--4'],lille:[0,'---4--3- ---4--3- ---4--3- ---4-43-'],klap:'----8--- ----8--- ----8--- ----8--2',hat:'3-3-3-3- 3-3-3-33 3-3-3-3- 3-3-3-33',åben:'--7---7- --7---7- --7---7- --7---7-',shaker:[0,'4343434343434343 4343434343434343'],
  bas:[[2,2,.85],[6,2,.82],[7,1,.45],[10,2,.85],[14,2,.8]],akk:[[3,1,.7],[6,1,.62],[11,1,.7],[14,1,.55]],lyde:{stor:'kicktør',bas:'basmørk',tangent:'stab',melodi:'pluk'},rum:[2.3,.8],pump:1,
  mål:{stor:-14.5,bas:-18,stemme:-16,tangent:-22}},
 trap:{navn:'Trap',bpm:[136,146],swing:50,
  stor:['9------- ------7- 9--5---- --------','9------- --7---7- 9--6---- ----7---'],lille:'-------- 9------- -------- 9-------',klap:[0,'-------- 8------- -------- 8------2'],hat:'6-4-6-4- 6-446-4- 6-4-6-4- 64546655',åben:[0,'-------- ------5- -------- --------'],shaker:0,
  bas:[[0,7,.95],[10,3,.7],[14,2,.6]],akk:[[0,14,.5]],lyde:{stor:'kicktør',bas:'basmørk',tangent:'flade',melodi:'streng'},rum:[2.6,.6],pump:1,
  mål:{stor:-15,bas:-15.5,stemme:-15,hat:-25,tangent:-27}},
 soul:{navn:'Soul',bpm:[78,92],swing:59,
  stor:['9------5 --7----- 9--4---- --8-----','9------5 --7----- 9--4---- --8--3--'],lille:'----9--- ----9--1 ----9--- -1--9--3',klap:0,hat:'6-3-6-36 6-3-6-3- 6-3-6-36 6-3-62--',åben:[0,'-------- ------5- -------- --------'],shaker:'-2-2-2-2 -2-2-2-2 -2-2-2-2 -2-2-2-2',
  bas:[[0,5,.85],[7,1,.55],[8,4,.75],[13,1,.5],[14,2,.62]],akk:[[0,6,.64],[6,1,.4],[10,5,.55]],lyde:{stor:'kickvarm',bas:'basrund',tangent:'elpiano',melodi:'streng'},rum:[1.7,1],doven:9,
  mål:{stor:-18,bas:-18.5,stemme:-15}},
 lofi:{navn:'Lo-fi',bpm:[70,82],swing:62,
  stor:['9------- --7----- 9------4 --6-----','9------- --7----- 9------4 --6--3--'],lille:'----8--- ----8--- ----8--- ----8--2',klap:0,hat:'5-3-5-3- 5-3-5-32 5-3-5-3- 5-3-52--',åben:0,shaker:[0,'--2---2- --2---2- --2---2- --2---2-'],
  bas:[[0,6,.8],[8,4,.7],[14,1,.5]],akk:[[0,7,.55],[9,6,.45]],lyde:{stor:'kickvarm',bas:'basrund',tangent:'elpiano',melodi:'streng'},rum:[1.4,1],doven:13,støvet:1,
  mål:{stor:-18.5,bas:-19,stemme:-16,hat:-28.5}},
 afro:{navn:'Afrobeats',bpm:[98,108],swing:54,
  stor:['9-----6- --7----- 9-----6- --7-----','9--5--7- --7--5-- 9--5--7- --7--5--'],lille:'---7--6- ---7--6- ---7--6- ---7--63',klap:[0,'----6--- ----6--- ----6--- ----6---'],hat:'4-54-54- 4-54-54- 4-54-54- 4-54-545',åben:0,shaker:'5353535353535353 5353535353535353',
  bas:[[0,2,.85],[3,2,.7],[6,3,.8],[10,1,.55],[11,3,.75]],akk:[[0,2,.6],[3,2,.5],[6,3,.6],[11,3,.5]],lyde:{stor:'kickvarm',bas:'basrund',tangent:'elpiano',melodi:'streng'},rum:[1.5,.9],
  mål:{stor:-17,bas:-17.5,stemme:-15,shaker:-23}},
 arab:{navn:'Arabisk pop',bpm:[94,106],swing:50,stem:'orient',/* maqsum: dum tek – tek dum – tek – */
  stor:['9------- 8------- 9------- 8-------','9-----5- 8------- 9-----5- 8--5----'],lille:'--8---8- ----8--3 --8---8- ----8-43',klap:[0,'----6--- ----6--- ----6--- ----6---'],hat:'4-3-4-3- 4-3-4-3- 4-3-4-3- 4-3-4344',åben:0,shaker:'5253525352535253 5253525352535353',
  bas:[[0,3,.85],[6,2,.65],[8,4,.8],[14,2,.6]],akk:[[0,7,.5],[8,7,.45]],lyde:{stor:'kickvarm',bas:'basrund',tangent:'flade',melodi:'streng',lille:'kant'},rum:[1.9,.85],pynt:1,
  mål:{stor:-17,bas:-19,stemme:-15,melodi:-18.5}},
 ballade:{navn:'Ballade',bpm:[66,76],swing:50,
  stor:['9------- -------- 8------- --------','9------- ------5- 9------- --6-----'],lille:[0,'-------- 8------- -------- 8-------'],klap:0,hat:[0,'4---3--- 4---3--- 4---3--- 4---3-2-'],åben:0,shaker:0,
  bas:[[0,8,.7],[8,7,.6]],akk:[[0,4,.55],[4,4,.42],[8,4,.5],[12,4,.4]],lyde:{stor:'kickvarm',bas:'basrund',tangent:'elpiano',melodi:'streng'},rum:[2.8,.75],
  mål:{stor:-21,bas:-21,stemme:-14,tangent:-19}}};
const tr=s=>[...s.replace(/ /g,'')].map(c=>c==='-'?0:+c/9);
A.producer=function(v={}){
 const R=terning(v.frø||Date.now()),g=G[v.genre]||G.pop,st=STEM[v.stemning]||STEM[g.stem]||STEM.mørk,rod=v.tone==null||v.tone<0?Math.floor(R()*12):+v.tone,sk=st.sk;
 const bpm=v.bpm||Math.round((g.bpm[0]+R()*(g.bpm[1]-g.bpm[0]))*st.tempo),trin=t=>sk[((t%7)+7)%7]+12*Math.floor(t/7);
 const omk=x=>Array.isArray(x)?x:[x,x];
 /* akkorder med korteste vej fra den ene til den næste */
 let forrige=null;const akkord=t=>{const n=[0,2,4].concat(st.sept?[6]:[]).map(i=>(rod+trin(t+i))%12);let bedst=null,b=1e9;for(let inv=0;inv<n.length;inv++)for(let o=52;o<=58;o++){if(o%12!==n[inv])continue;const a=[o];for(let j=1;j<n.length;j++){let x=a[j-1]+1;while(x%12!==n[(inv+j)%n.length])x++;a.push(x)}const m=a.reduce((p,x)=>p+x,0)/a.length,pris=forrige?a.reduce((p,x)=>p+Math.min(...forrige.map(y=>Math.abs(x-y))),0)+Math.abs(m-60)*.25:Math.abs(m-60);if(pris<b){b=pris;bedst=a}}forrige=bedst;return bedst};
 const men=v0=>kl(v0*(1+(R()-.5)*.24),.12,1),ms=()=>Math.round((R()-.5)*12);
 const slag=(m,d)=>m.map((x,i)=>x?kl(x*(1+(R()-.5)*(i%4===0?.08:.26)),.1,1):R()<d&&i%2?.14:0);
 /* motiv: 2 takter, som gentages, svares på og føres hjem */
 const rytmer=[[0,3,6,10,12],[0,2,3,6,8,11],[2,4,7,10],[0,4,6,7,10,14],[0,3,4,8,11,12],[4,6,8,11,14]];
 const motiv=(høj,tæt)=>{const ry=R.af(rytmer).filter((_,i)=>i===0||R()<tæt);let p=R.af([0,2,4]);return ry.map((s,i)=>{const d=i?R.af([1,-1,-1,1,2,-2,0]):0;p=kl(p+d,-2,7);return [s,p+(høj?2:0)]})};
 const melodi=(mo,ak4,takt0,høj,svar)=>{const ud=[];[0,1].forEach(b=>{const t=ak4[takt0+b],N=[0,2,4].map(i=>t+i);mo.forEach(([s,p],i)=>{let q=p+(b&&svar?R.af([0,-1,0]):0);if(s%8===0||i===mo.length-1){/* tunge slag lander i akkorden */let bd=q,m=99;for(let x=q-3;x<=q+3;x++)if(N.some(n=>((x-n)%7+7)%7===0)&&Math.abs(x-q)<m){m=Math.abs(x-q);bd=x}q=bd}
   if(b&&takt0===2&&i===mo.length-1)q=Math.round(q/7)*7;const nx=mo[i+1]?mo[i+1][0]:16,len=Math.max(1,Math.min(nx-s,6)-(R()<.3?1:0)),m=60+rod+trin(q)+(rod>6?-12:0)+(høj?0:0);ud.push([b*16+s,kl(m,55,86),len,men(s%4===0?.68:.56),ms()]);if(g.pynt&&len>2&&R()<.35)ud.push([b*16+s+len-1,kl(m+(R()<.5?1:-2),55,86),1,.36,ms()])})});return ud};
 const M={},ny=(id,forløb,niv,o={})=>{/* to mønstre pr. forløb = 4 takter */[0,1].forEach(h=>{const m={},a4=forløb,c=omk;
   if(o.trommer!==0){['stor','lille','klap','hat','åben','shaker'].forEach(n=>{const x=c(g[n])[niv>1?1:0];if(!x||(o.kun&&!o.kun.includes(n)))return;let ty=tr(x);if(v.frit){/* nyt bud: flyt de svage slag, lad de tunge ligge */ty=ty.map((a,i)=>i%8===0||n==='klap'||n==='lille'&&a>.8?a:a&&R()<.4?0:!a&&i%2===0&&R()<(n==='hat'||n==='shaker'?.45:.12)?.55:a)}m[n]=slag(ty,n==='hat'&&niv>1?.12:0);if(h&&o.fyld&&(n==='lille'||n==='klap')&&n===(omk(g.lille)[1]?'lille':'klap'))[26,28,29,30,31].forEach((i,j)=>{if(R()<.75)m[n][i]=.45+j*.11})})}
   m.tangent=[];m.flade=[];m.bas=[];[0,1].forEach(b=>{const t=a4[h*2+b],A2=akkord(t);if(o.akk!==0)g.akk.forEach(([s,l,v0])=>{if(niv<1&&s>7&&R()<.5)return;A2.forEach((n,i)=>m.tangent.push([b*16+s,n,l,men(v0*(niv>1?1.08:.94)*(i?.92:1)),g.doven?i*3+ms():ms()>>1]))});
     if(o.flade)A2.slice(0,3).forEach(n=>m.flade.push([b*16,n+(o.flade>1?12:0),16,.42]));
     if(o.bas!==0){let r=36+((rod+trin(t))%12+12)%12;if(r>43)r-=12;if(r<28)r+=12;g.bas.forEach(([s,l,v0],i)=>{const sidst=i===g.bas.length-1,n2=((rod+trin(a4[(h*2+b+1)%4]))%12+12)%12;let n=r;if(sidst&&l<3&&R()<.6){/* gå mod næste grundtone */let z=24+n2;while(z<r-6)z+=12;n=z+(R()<.5?2:-1);if(!sk.includes(((n-rod)%12+12)%12))n=z}else if(i&&R()<.22)n=r+(R()<.5?7:12);m.bas.push([b*16+s,kl(n,26,52),l,men(v0),ms()>>1])})}});
   if(o.mel)m.melodi=melodi(o.mel,a4,h*2,o.høj,h);Object.keys(m).forEach(n=>{if(!m[n].length)delete m[n]});M[id[h]]=m})};
 const ve=v.ve||R.af(st.vers),om=v.om||R.af(st.omk),br=v.br||R.af(st.bro),mV=motiv(false,.62),mO=motiv(true,.9);
 ny('AB',ve,0,{trommer:0,bas:0,flade:1});                               /* intro */
 if(M.B&&g.hat){const h=omk(g.hat)[1];if(h){M.B.hat=slag(tr(h),0).map((x,i)=>x*(.3+.6*i/31))}}
 ny('CD',ve,1,{mel:mV});ny('EF',ve,1,{mel:mV,fyld:1,flade:1});           /* vers, og vers der løfter */
 ny('GH',om,2,{mel:mO,høj:1,flade:1});ny('IJ',om,2,{mel:mO,høj:1,flade:2,fyld:1}); /* omkvæd */
 ny('KL',br,0,{kun:['klap','shaker','hat'],bas:0,flade:2,mel:mV.filter((_,i)=>i%2===0)});
 const sang={trap:'ABCDEFGHIJCDEFGHIJKLGHIJAB',house:'ABCDCDEFGHIJKLGHIJGHIJCDAB'}[v.genre]||'ABCDEFGHIJCDEFGHIJKLGHIJIJA';
 const L=g.lyde,d=g.doven||0,spor=[K('stor','Stortromme','tromme',L.stor,'trommer'),K('lille','Lilletromme','tromme',L.lille||'lille','trommer',{},{skub:d}),K('klap','Klap','tromme','klap','trommer',{},{skub:Math.round(d/2)}),K('hat','Hihat','tromme','hat','trommer',{},{skub:Math.round(d/3)}),K('åben','Åben hat','tromme','åben','trommer'),K('shaker','Shaker','tromme','shaker','trommer',{},{skub:Math.round(d/2)}),
  K('bas','Bas','tone',L.bas,'musik',{},{skub:Math.round(d/3)}),K('tangent','Akkorder','tone',L.tangent,'musik'),K('melodi','Melodi','tone',L.melodi,'musik'),K('flade','Flade','tone','flade','musik')].filter(s=>s.id==='stor'||Object.values(M).some(m=>m[s.id]));
 const S={navn:g.navn+' i '+TONER[rod]+(st.sk[2]===3?'-mol':st===STEM.orient?' hijaz':'-dur'),bpm,swing:g.swing,latens:W.S?W.S.latens||0:0,sang:[...sang],mønstre:M,spor,grupper:[K('trommer','Trommer','gruppe','',''),K('musik','Musik','gruppe','',''),K('stemme','Stemmer','gruppe','','')],rum:{tid:g.rum[0],mørk:g.rum[1],niveau:0,eko:.75,tilbage:34},master:{kæde:['eq','komp','drev'],til:{eq:true,komp:true,drev:true,lim:true},p:{...W.MASTERSTD}},genre:v.genre||'pop',opsk:{genre:v.genre||'pop',stemning:Object.keys(STEM).find(k=>STEM[k]===st),tone:rod,bpm,ve,om,br},
  dele:{A:'Intro',C:'Vers',E:'Vers',G:'Omkvæd',I:'Omkvæd',K:'Bro'}};
 /* rå startbalance, så den kan høres før mixet er lavet */
 const start={stor:-11,lille:-11,klap:-14,hat:-19,åben:-19,shaker:-20,bas:-13,tangent:-13,melodi:-11,flade:-22};spor.forEach(s=>s.p.vol=start[s.id]);
 /* egne optagelser følger med over i den nye sang */
 if(W.S)W.S.spor.filter(s=>s.type==='lyd').forEach(s=>S.spor.push(JSON.parse(JSON.stringify(s))));
 const tal=f=>[...sang].reduce((n,p)=>n+(f(M[p])?1:0),0),min=sang.length*32*60/bpm/4;
 /* krydser eller b'er efter toneart */const mol=st.sk[2]===3,paral=(rod+(mol?3:st.sk[1]===1?5:0))%12,TN=[7,2,9,4,11,6].includes(paral)?['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']:['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];S.navn=g.navn+' i '+TN[rod]+(mol?'-mol':st===STEM.orient?' hijaz':'-dur');
 const na=f=>f.map(t=>{const r=((rod+trin(t))%12+12)%12,t3=((trin(t+2)-trin(t))),kv=trin(t+4)-trin(t);return TN[r]+(t3===3?(kv===6?'dim':'m'):'')+(st.sept?(trin(t+6)-trin(t)===11?'maj7':'7'):'')}).join(' – ');
 return {S,log:[`${S.navn}, ${bpm} slag i minuttet, ${Math.floor(Math.round(min)/60)}:${String(Math.round(min)%60).padStart(2,'0')} lang`,`Vers: ${na(ve)}`,`Omkvæd: ${na(om)}`,`Melodien bruger ét motiv i verset og ét højere i omkvædet`,`Anslag og timing er flyttet op til 12 % og 6 ms, så det ikke lyder mekanisk`+(d?`. Lilletrommen ligger ${d} ms bagud`:''),`${tal(m=>m.stor&&m.tangent&&m.melodi&&m.flade)*2} takter med fuldt band, ${tal(m=>!m.stor)*2} takter uden stortromme`]}};

/* nyt bud på ét spor: samme akkorder og tempo, resten af sangen røres ikke */
A.nytBud=function(id){const o=W.S.opsk;if(!o)return false;const n=A.producer({...o,frø:(Math.random()*2**31)|0,frit:1}).S;let ramt=0;Object.keys(W.S.mønstre).forEach(b=>{const m=n.mønstre[b]&&n.mønstre[b][id];if(m&&W.S.mønstre[b][id]){W.S.mønstre[b][id]=m;ramt++}});if(ramt){W.varm(W.S);W.nuGem();W.sig('tegn')}return !!ramt};
/* det, der er rørt med hånden, vinder altid over automatikken */
const selv=id=>!!(W.S.selv||{})[id];
const lås=(id,p,gl,ej=[])=>{const h=selv(id)?gl:(W.S.hånd||{})[id]||{};let n=0;Object.keys(h).forEach(k=>{if(!ej.includes(k)&&gl[k]!=null){p[k]=gl[k];n++}});return n};
const rørt=(id,k)=>selv(id)||!!((W.S.hånd||{})[id]||{})[k];
/* ---------- måling ---------- */
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=l){let r=1,q=0;for(let k=0;k<l/2;k++){const u=i+k,v=u+l/2,x=re[v]*r-im[v]*q,y=re[v]*q+im[v]*r;re[v]=re[u]-x;im[v]=im[u]-y;re[u]+=x;im[u]+=y;const t=r*wr-q*wi;q=r*wi+q*wr;r=t}}}}
const N=8192;
/* spektrum, spids og styrke over tid */
A.analyse=function({k,sr}){const [L,Rr]=k,n=L.length,sp=new Float64Array(N/2),re=new Float64Array(N),im=new Float64Array(N);let rm=0;const hop=Math.max(N,Math.floor(n/48));for(let s=0;s+N<=n;s+=hop){let e=0;for(let i=0;i<N;i++){const w=.5-.5*Math.cos(2*Math.PI*i/N),x=(L[s+i]+Rr[s+i])*.5;re[i]=x*w;im[i]=0;e+=x*x}if(e/N<1e-9)continue;fft(re,im);for(let i=0;i<N/2;i++)sp[i]+=re[i]*re[i]+im[i]*im[i];rm++}
 const B=Math.round(sr*.01),fr=[];let top=0;for(let s=0;s+B<=n;s+=B){let m=0;for(let i=s;i<s+B;i++){const v=Math.max(Math.abs(L[i]),Math.abs(Rr[i]));if(v>m)m=v}if(m>top)top=m;if(m>1e-3)fr.push(20*Math.log10(m))}fr.sort((a,b)=>a-b);
 const d=sr/N,bånd=(a,b)=>{let e=0;for(let i=Math.max(1,Math.floor(a/d));i<=Math.min(N/2-1,Math.ceil(b/d));i++)e+=sp[i];return 10*Math.log10(e/Math.log2(b/a)+1e-12)},spids=(a,b)=>{let m=0,f=a;for(let i=Math.max(1,Math.ceil(a/d));i<=Math.min(N/2-1,Math.floor(b/d));i++)if(sp[i]>m){m=sp[i];f=i*d}return f};
 let sum=0;for(let i=1;i<N/2;i++)sum+=sp[i];const kant=q=>{let c=0;for(let i=1;i<N/2;i++){c+=sp[i];if(c>=q*sum)return i*d}return 0};let cz=0;for(let i=1;i<N/2;i++)cz+=sp[i]*Math.log2(i*d);
 return {tavs:!fr.length||top<1e-3,top:20*Math.log10(top+1e-9),p90:fr[Math.floor(fr.length*.9)]??-90,p50:fr[Math.floor(fr.length*.5)]??-90,bånd,spids,bund:kant(.004),tyngde:Math.pow(2,cz/(sum||1))}};
/* BS.1770: energi pr. 100 ms, vægtet og med port. sek = rækkefølge af stykker, så gentagne dele kun regnes én gang */
function kv(fs){let K=Math.tan(Math.PI*1681.974450955533/fs),Q=.7071752369554196,Vh=Math.pow(10,3.999843853973347/20),Vb=Math.pow(Vh,.4996667741545416),a=1+K/Q+K*K;const x=[(Vh+Vb*K/Q+K*K)/a,2*(K*K-Vh)/a,(Vh-Vb*K/Q+K*K)/a,2*(K*K-1)/a,(1-K/Q+K*K)/a];K=Math.tan(Math.PI*38.13547087602444/fs);Q=.5003270373238773;a=1+K/Q+K*K;return [x,[1,-2,1,2*(K*K-1)/a,(1-K/Q+K*K)/a]]}
A.lufs=function({k,sr},sek,ps){const H=Math.round(sr/10),n=k[0].length,[a,b]=kv(sr),E=new Float64Array(Math.floor(n/H));for(const d of k){let z0=0,z1=0,z2=0,z3=0,e=0,j=0,q=0;for(let i=0;i<n;i++){const v=d[i],y=a[0]*v+z0;z0=a[1]*v-a[3]*y+z1;z1=a[2]*v-a[4]*y;const w=y+z2;z2=-2*y-b[3]*w+z3;z3=y-b[4]*w;e+=w*w;if(++j===H){E[q++]+=e/H;e=0;j=0}}}
 let F=E;if(sek){F=[];let t=0;sek.forEach(i=>{const til=t+ps*10;for(let x=Math.round(t);x<Math.round(til);x++){const y=Math.floor(i*ps*10+(x-t));F.push(E[Math.max(0,Math.min(E.length-1,y))])}t=til})}
 const L=[],lu=e=>-.691+10*Math.log10(e+1e-20);for(let i=3;i<F.length;i++){const m=(F[i]+F[i-1]+F[i-2]+F[i-3])/4;if(lu(m)>-70)L.push(m)}if(!L.length)return -99;const g=L.reduce((p,v)=>p+v,0)/L.length,G=L.filter(v=>lu(v)>lu(g)-10);return lu(G.reduce((p,v)=>p+v,0)/G.length)};
/* hvilken rolle har sporet? Navn først, så klang */
const NAVNE=[['stor',/kick|stort|bd\b/i],['lille',/snare|lille|rim/i],['klap',/klap|clap/i],['hat',/hat|hh\b|cym|bæk/i],['shaker',/shak|perc|tamb/i],['bas',/bas|808|sub/i],['stemme',/vok|voc|vox|sang|stemme|optag|lead ?v|rap|kor/i],['tangent',/klav|pian|key|git|gui|akk|chord|syn/i],['flade',/pad|flad|str/i]];
const rolle=(s,a)=>{if(s.type!=='lyd')return s.id==='åben'?'hat':s.id;if(s.af)return 'kor';for(const [r,x] of NAVNE)if(x.test(s.navn))return r;if(a.tyngde<150)return 'bas';if(a.tyngde>4500)return 'hat';return a.top-a.p50>24&&a.tyngde<3000?'lille':'stemme'};
/* mål i LUFS, øverste lavsnit, kompressor (dybde under 90 %-niveauet, forhold, attack, release i nodeværdi) */
const REGEL={stor:{l:-18,h:32,k:[7,3,25,.25],rum:-60},lille:{l:-20,h:95,k:[8,3,12,.25],rum:-19},klap:{l:-22,h:180,k:[6,2,15,.25],rum:-15},hat:{l:-27,h:320,k:[4,1.8,8,.125],rum:-30},shaker:{l:-27.5,h:500,k:[4,1.8,8,.125],rum:-24},bas:{l:-20,h:30,k:[9,4,18,.5],rum:-60},tangent:{l:-22,h:110,k:[7,2,25,.5],rum:-19},melodi:{l:-20,h:140,k:[7,2.5,18,.5],rum:-16},flade:{l:-27,h:150,k:[4,1.5,40,1],rum:-14},kor:{l:-25,h:140,k:[8,3,10,.25],rum:-14},stemme:{l:-16,h:85,k:[11,3.5,8,.25],rum:-18}};
const PAN={stor:0,lille:0,klap:8,hat:20,shaker:-34,bas:0,tangent:-16,melodi:18,flade:-6,stemme:0};

/* flere spor ad gangen, så mange som maskinen har kræfter til */
const samtidig=async(L,f)=>{const n=kl(Math.floor((navigator.hardwareConcurrency||4)/2),2,4);let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<L.length){const x=L[i++];await f(x);await pause()}}))};
/* ---------- STEMMEN ---------- */
const HER=(document.currentScript||{}).src||'studie/auto.js';
/* sangens toner: fra produceren, ellers talt op i noderne */
A.skala=()=>{const o=W.S.opsk;if(o)return STEM[o.stemning].sk.map(v=>(v+o.tone)%12);const h=new Float32Array(12);let n=0;Object.values(W.S.mønstre).forEach(m=>W.S.spor.forEach(s=>{if(s.type==='tone'&&!s.mute)(m[s.id]||[]).forEach(q=>{h[q[1]%12]+=q[2];n++})}));if(n<8)return null;const f=[];for(let i=0;i<12;i++)for(let j=0;j<h[i]/4;j++)f.push(440*Math.pow(2,(i+60-69)/12));return window.StemmeDSP?StemmeDSP.gæt({f0:f}).sk:null};
A.stemmensToneart=stemning=>{const s=W.S.spor.find(q=>A.erStemme(q)&&!q.mute),k=s&&s.klipLyd[0],b=k&&W.lyde[k.orig||k.buf];if(!b||!window.StemmeDSP)return null;const T=StemmeDSP.toner(mono(b).subarray(0,b.sampleRate*60),b.sampleRate);if(T.f0.filter(v=>v>0).length<60)return null;const g=StemmeDSP.gæt(T),mol=(STEM[stemning]||STEM.mørk).sk[2]===3;return (g.rod+(g.mol&&!mol?3:!g.mol&&mol?9:0))%12};
A.erStemme=s=>s.type==='lyd'&&!s.af&&/optag|vok|voc|vox|sang|stemme|rap|lead ?v/i.test(s.navn);
const iTråd=(x,sr,o,frem)=>new Promise((ja,nej)=>{let w;try{w=new Worker(new URL('stemme.js?v=8',HER))}catch(e){try{ja(StemmeDSP.alt(x,sr,o,frem))}catch(f){nej(f)}return}w.onmessage=e=>{if(e.data.r){w.terminate();ja(e.data.r)}else if(e.data.fejl){w.terminate();nej(new Error(e.data.fejl))}else frem(e.data.t,e.data.v)};w.onerror=()=>{w.terminate();try{ja(StemmeDSP.alt(x,sr,o,frem))}catch(f){nej(f)}};w.postMessage({x,sr,o})});
const mono=b=>{const x=new Float32Array(b.length);for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]+=d[i]/b.numberOfChannels}return x};
const buf=(x,sr)=>{const b=W.c.createBuffer(1,x.length,sr);b.copyToChannel(x,0);return b};let nr=0;
A.stemmeTilbage=function(s){s.klipLyd.forEach(k=>{if(k.orig){k.buf=k.orig;delete k.orig}});delete s.ren;W.S.spor.filter(q=>q.af===s.id).map(q=>q.id).forEach(id=>W.slet(id));W.nuGem();W.sig('tegn')};
A.stemme=async function(s,o,frem=()=>{}){const log=[],kilder=[...new Set(s.klipLyd.map(k=>k.orig||k.buf))],sk=o.sk||A.skala();W.S.spor.filter(q=>q.af===s.id).map(q=>q.id).forEach(id=>W.slet(id));
 for(const id of kilder){const b=W.lyde[id];if(!b)continue;const r=await iTråd(mono(b),b.sampleRate,{...o,sk},(t,v)=>frem(s.navn+': '+t.toLowerCase(),v)),ny='ren'+Date.now().toString(36)+(nr++);W.lyde[ny]=buf(r.x,b.sampleRate);const mine=s.klipLyd.filter(k=>(k.orig||k.buf)===id);
  r.ekstra.forEach(q=>{const e=W.tilføj(q.navn,buf(q.x,b.sampleRate),mine[0].start);e.af=s.id;const l=e.klipLyd[0].buf;e.klipLyd=mine.map(k=>({...k,orig:undefined,buf:l}));e.p.vol=q.vol+s.p.vol;e.p.pan=q.pan;e.p.hpf=140;e.p.rum=-16;W.opd(e.id)});
  mine.forEach(k=>{k.orig=id;k.buf=ny});r.log.forEach(l=>log.push(s.navn+': '+l[0].toLowerCase()+l.slice(1)))}
 s.ren=o;W.nuGem();W.sig('tegn');return log};
/* ---------- 2. MIX ---------- */
A.mix=async function(o={}){
 const frem=o.frem||(()=>{}),S=JSON.parse(JSON.stringify(W.S)),g=G[S.genre]||{},mål=g.mål||{},log=[],ps=60/S.bpm/4*W.T;
 const tyst=T=>{T.master.til={eq:false,komp:false,drev:false,lim:false};T.master.p={...W.MASTERSTD};T.grupper.forEach(x=>{x.p={...W.KANALSTD};x.mute=false});return T};
 /* lyt til ét spor alene, hvor det spiller mest */
 const lyt=async(s,p)=>{const T=tyst(JSON.parse(JSON.stringify(S))),x=T.spor.find(y=>y.id===s.id);T.spor=[x];x.mute=false;x.solo=false;x.p=p;x.auto=[];x.klip=[];let fra=0,maks=ps*2;if(x.type==='lyd'){const k=x.klipLyd[0];if(!k)return null;const b=W.lyde[k.buf];if(!b)return null;/* find de stærkeste 10 sekunder */const d=b.getChannelData(0),H=b.sampleRate;let bd=0,m=-1;for(let q=0;q<Math.max(1,b.duration-5);q+=2.5){let e=0;for(let i=Math.floor(q*H);i<Math.min(d.length,(q+10)*H);i+=37)e+=d[i]*d[i];if(e>m){m=e;bd=q}}fra=k.start+Math.max(0,bd-k.off);maks=10;T.sang=Array(Math.ceil(maks/ps)).fill('-')}
  else{const e=b=>{const m=(S.mønstre[b]||{})[s.id];return m?s.type==='tromme'?m.reduce((a,v)=>a+v,0):m.length:0};const N2=[...new Set(S.sang)].sort((a,b)=>e(b)-e(a)).slice(0,2);if(!e(N2[0]))return null;T.sang=N2.filter(e)}
  return W.gengiv({S:T,fra,maks,hale:.2,sr:24000})};
 const har=S.spor.filter(s=>!s.mute),I={};let i=0;const alt=har.length*2+3;
 await samtidig(har,async s=>{frem('Lytter til '+s.navn.toLowerCase(),i++/alt);const r=await lyt(s,{...W.KANALSTD});if(!r)return;const a=A.analyse(r);if(!a.tavs)I[s.id]={a,r:rolle(s,a)}});
 const af=r=>har.filter(s=>I[s.id]&&I[s.id].r===r),stem=af('stemme').length>0,stor=af('stor')[0],basser=af('bas');
 const fk=stor?I[stor.id].a.spids(38,120):0;
 for(const s of har){const x=I[s.id];if(!x)continue;const {a,r}=x,R=REGEL[r]||REGEL.tangent,p=s.p={...W.KANALSTD,key:0},ord=[];
  p.trim=kl(Math.round((-10-a.top)*2)/2,-18,18);
  /* lavt snit: aldrig over det, lyden selv bruger */
  p.hpf=Math.round(kl((['lille','klap','hat','shaker'].includes(r)?R.h:Math.min(R.h,a.bund*.85)),20,600));if(p.hpf>24)ord.push(`skåret under ${hz(p.hpf)}`);
  /* mudder: 200-500 Hz mod oktaverne omkring */
  const lm=a.bånd(200,500),m=a.bånd(500,2000),pr=a.bånd(2000,5000),lu=a.bånd(7000,14000);
  if(['tangent','flade','melodi','stemme'].includes(r)){const over=lm-m-(r==='stemme'?5:3);if(over>1){p.m1=-kl(over*.4,.5,4);p.m1F=Math.round(kl(a.spids(200,500),200,500));p.m1Q=1.1;ord.push(`${dB(p.m1)} ved ${hz(p.m1F)} mod mudder`)}}
  if(r==='stor'){p.lo=kl(( -2-(a.bånd(40,110)-a.bånd(200,500))+14)*.15,0,2);p.loF=Math.round(fk||60);p.m1=-3;p.m1F=330;p.hi=2;p.hiF=5200}
  if(r==='bas'){if(stor){p.m1=-kl(3-Math.abs(a.spids(35,160)-fk)/30,1.5,3);p.m1F=Math.round(kl(fk,80,120));p.m1Q=1.5;ord.push(`${dB(p.m1)} ved ${hz(p.m1F)} giver plads til stortrommen`);if(g.pump||S.genre==null){p.key=1;ord.push('dykker, når stortrommen slår')}}p.m2=2;p.m2F=850;p.drev=S.genre==='trap'?26:14}
  if(['tangent','flade'].includes(r)&&(stem||af('melodi').length)){p.m2=-2;p.m2F=stem?2800:2200;p.m2Q=.8;ord.push(`${dB(-2)} ved ${hz(p.m2F)} giver plads til ${stem?'stemmen':'melodien'}`)}
  if(r==='stemme'){const luft=kl((m-lu-16)*.35,0,4);p.hi=luft;p.hiF=10000;p.m2=kl((m-pr-7)*.35,0,3);p.m2F=3200;if(luft>.5)ord.push(`${dB(luft)} luft i toppen`)}
  if(['tangent','melodi'].includes(r)){p.hi=kl((m-lu-18)*.2,0,3.5);p.hiF=7000}
  if(g.støvet&&r!=='stemme'&&r!=='bas'&&r!=='stor'){p.hi=-3;p.hiF=8000;p.drev=Math.max(p.drev,16)}
  if(g.pump&&['tangent','flade'].includes(r)&&stor)p.key=1;
  const [dyb,ra,at,no]=R.k,kr=a.top-a.p50;p.ratio=ra;p.att=p.key?1:at;p.rel=Math.round(kl(60000/S.bpm*no,50,320));p.thr=Math.round(p.key?-28:kl(a.p90+p.trim-dyb*(kr>20?1:.7),-50,-3));p.mk=p.key?0:Math.round(dyb*(1-1/ra)*.45*2)/2;p.knee=6;ord.push(`presses ${k1(ra)}:1`);
  p.pan=r==='kor'?W.S.spor.find(y=>y.id===s.id).p.pan:har.filter(q=>I[q.id]&&I[q.id].r===r).length>1&&s.type==='lyd'&&r!=='bas'&&r!=='stor'?(har.indexOf(s)%2?28:-28):PAN[r]||0;
  p.rum=R.rum;p.eko=r==='melodi'?-18:r==='stemme'?-22:-60;x.ord=ord;x.mål=mål[r]??R.l;s.auto0={...p};x.egne=lås(s.id,p,W.S.spor.find(y=>y.id===s.id).p);if(selv(s.id))x.ord=['du styrer selv, så intet er ændret'];else if(x.egne)ord.push(`${x.egne} af dine egne indstillinger er bevaret`)}
 /* anden lytning: niveauet sættes efter det, der kommer ud */
 const før={};await samtidig(har.filter(s=>I[s.id]),async s=>{const x=I[s.id];if(rørt(s.id,'vol')){s.auto0.vol=før[s.id]=W.S.spor.find(y=>y.id===s.id).p.vol;i++;return}frem('Sætter niveau på '+s.navn.toLowerCase(),i++/alt);før[s.id]=W.S.spor.find(y=>y.id===s.id).p.vol;const r=await lyt(s,{...s.p,vol:0,pan:0,rum:-60,eko:-60,key:0});const l=r?A.lufs(r):-99;s.p.vol=l<-90?-60:x.mål-l;x.l=l});
 /* højeste fader lander på -3, så der er plads til masteren */{const L=har.filter(s=>I[s.id]&&s.p.vol>-60&&!rørt(s.id,'vol')),h=Math.max(...L.map(s=>s.p.vol));if(L.length&&h>-3)L.forEach(s=>s.p.vol=Math.round((s.p.vol-h-3)*10)/10)}
 /* grupper: måles med alt i, og trykkes 1-3 dB */
 for(const gr of S.grupper){const T=tyst(JSON.parse(JSON.stringify(S)));T.spor=T.spor.filter(s=>s.gruppe===gr.id&&I[s.id]);if(!T.spor.length)continue;frem('Samler '+gr.navn.toLowerCase(),i++/alt);T.spor.forEach(s=>{s.solo=false;s.auto=[]});const e=b=>Object.keys(S.mønstre[b]||{}).filter(n=>T.spor.some(s=>s.id===n)).length;T.sang=[...new Set(S.sang)].sort((a,b)=>e(b)-e(a)).slice(0,2);const r=await W.gengiv({S:T,hale:.1,sr:24000,maks:ps*2,fra:T.spor.every(s=>s.type==='lyd')?Math.min(...T.spor.map(s=>s.klipLyd[0]?s.klipLyd[0].start:0)):0}),a=A.analyse(r);if(a.tavs)continue;gr.p={...W.KANALSTD,thr:Math.round(kl(a.p90-4,-40,-3)),ratio:gr.id==='musik'?1.5:2,att:30,rel:Math.round(kl(60000/S.bpm*.5,80,300)),mk:1};(S.auto||(S.auto={}))[gr.id]={...gr.p};lås(gr.id,gr.p,W.S.grupper.find(q=>q.id===gr.id).p);gr.til={eq:true,komp:true,drev:true}}
 S.auto=S.auto||{};S.spor.forEach(s=>{if(s.auto0){S.auto[s.id]={...s.auto0,vol:s.p.vol};delete s.auto0}});
 /* niveau over tid: lidt ned i vers, op i omkvæd */
 if(S.dele)S.spor.forEach(s=>{if(I[s.id]&&s.type==='tone'&&s.id!=='bas')s.auto=S.sang.map(b=>'CDEF'.includes(b)?-1.5:0)});
 const n=['stor','lille','klap','hat','shaker','bas','tangent','melodi','flade','stemme'];
 har.filter(s=>I[s.id]).sort((a,b)=>n.indexOf(I[a.id].r)-n.indexOf(I[b.id].r)).forEach(s=>{const x=I[s.id],d=s.p.vol-før[s.id];log.push(`${s.navn}: niveau ${dB(s.p.vol)}${Math.abs(d)>.4?` (før ${k1(før[s.id])})`:''}, ${x.ord.join(', ')}`)});
 S.mixet=1;frem('Færdig',1);return {S,log}};

/* ---------- 3. MASTER ---------- */
/* mål for klang: niveau pr. oktav i forhold til 500-2000 Hz */
const KLANG=A.KLANG={std:[5,2,-4,-10],house:[7,1,-4,-9],trap:[9,1,-4,-9],lofi:[5,3,-7,-16],ballade:[2,2,-5,-12],arab:[4,2,-3,-9],afro:[6,2,-4,-9]};
A.MÅL={stream:{navn:'Spotify og YouTube',l:-14,loft:-1},apple:{navn:'Apple Music',l:-16,loft:-1},høj:{navn:'Høj og tæt',l:-10,loft:-1},klub:{navn:'Klub',l:-8.5,loft:-.8},radio:{navn:'Radio og tv (EBU R128)',l:-23,loft:-1}};
A.master=async function(o={}){
 const frem=o.frem||(()=>{}),mål=A.MÅL[o.mål]||A.MÅL.stream,S=JSON.parse(JSON.stringify(W.S)),log=[],M=S.master,ps=60/S.bpm/4*W.T;
 if(!S.masteret){M.kæde=['eq','komp','drev'];M.til={eq:true,komp:true,drev:true,lim:true}}M.til.lim=true;const gl={...M.p};
 /* ens dele regnes kun én gang; dele med optagelser i regnes hver for sig */
 const lydI=i=>S.spor.reduce((n,s)=>n+(s.type==='lyd'&&!s.mute?s.klipLyd.filter(k=>k.start<(i+1)*ps&&k.start+k.len>i*ps).length:0),0);
 const nø=i=>S.sang[i]+S.spor.map(s=>(s.auto[i]??0)+(s.klip[i]===0?'x':'')).join()+(lydI(i)?'#'+i:''),unik=[],kort={},sek=S.sang.map((_,i)=>{const n=nø(i);if(kort[n]==null){kort[n]=unik.length;unik.push(i)}return kort[n]});
 const vælg=(T,U)=>{T.sang=U.map(i=>S.sang[i]);T.spor.forEach(s=>{const a=s.auto,k=s.klip;s.auto=U.map(i=>a[i]??0);s.klip=U.map(i=>k[i]===0?0:1);if(s.type==='lyd')s.klipLyd=U.flatMap((i,j)=>s.klipLyd.map(k=>{const f=Math.max(k.start,i*ps),t=Math.min(k.start+k.len,(i+1)*ps);return t-f>.02?{...k,start:j*ps+f-i*ps,off:k.off+f-k.start,len:t-f}:null}).filter(Boolean))});return T};
 frem('Hører sangen igennem',.08);const T=JSON.parse(JSON.stringify(S));T.master.til={eq:false,komp:false,drev:false,lim:false};T.master.p={...W.MASTERSTD};
 const fyldt=i=>Object.keys(S.mønstre[S.sang[i]]||{}).length+lydI(i)*4;vælg(T,[...unik].sort((a,b)=>fyldt(b)-fyldt(a)).slice(0,4));
 const rå=await W.gengiv({S:T,hale:.2,sr:32000}),a=A.analyse(rå);if(a.tavs)throw new Error('Der er ingen lyd at mastere.');await pause();
 const V=KLANG[S.genre]||KLANG.std,mid=a.bånd(500,2000),er=[a.bånd(40,120),a.bånd(200,500),a.bånd(2000,5000),a.bånd(8000,14000)].map(x=>x-mid),ret=er.map((e,i)=>Math.round(kl((V[i]-e)*.45,-3,3)*2)/2);
 const p=M.p={...W.MASTERSTD,hpf:26,lo:ret[0],loF:90,m1:ret[1],m1F:320,m1Q:.7,m2:ret[2],m2F:3200,m2Q:.7,hi:ret[3],hiF:9000,loft:mål.loft,ratio:1.5,att:30,rel:Math.round(kl(60000/S.bpm*.5,80,300)),knee:8,drev:mål.l>-12?14:8,bredde:S.genre==='ballade'?105:110,limrel:mål.l>-11?70:120};
 const navne=['Bund','Lav mellemtone','Nærvær','Luft'];ret.forEach((r,i)=>{if(Math.abs(r)>=.5)log.push(`${navne[i]} ${dB(r)}. Målt ${k1(Math.abs(er[i]-V[i]))} dB ${er[i]<V[i]?'under':'over'} målet`)});if(!log.length)log.push('Klangen lå rigtigt. Ingen eq nødvendig');
 /* kompressor: 1,5-2 dB på de høje steder */
 p.thr=Math.round(kl(a.p90-4.5,-40,-2));p.mk=.5;log.push(`Lim: 1,5:1 fra ${k1(p.thr,0)} dB, release ${p.rel} ms efter tempoet`);
 const valgt={...p},nE=lås('master',p,gl,['ind','loft']);if(selv('master')){log.length=0;log.push('Du styrer selv masteren. Kun løftet ind i limiteren er sat, så styrken passer')}else if(nE)log.push(`${nE} af dine egne indstillinger på masteren er bevaret`);
 frem('Regner hele sangen',.3);const U=JSON.parse(JSON.stringify(S));U.master.til.lim=false;U.master.p.ind=0;vælg(U,unik);let før=await W.gengiv({S:U,hale:0});await pause();const maal=u=>A.lufs(u,sek,ps);let l0=maal(før);
 if(l0<-90)throw new Error('Der er ingen lyd at mastere.');if(mål.l-l0>12){/* svagt mix: løft før limiteren, ellers når den ikke op */p.mk=kl(p.mk+mål.l-l0-8,-12,18);U.master.p.mk=p.mk;før=await W.gengiv({S:U,hale:0});l0=maal(før)}
 let ind=kl(mål.l-l0,-24,18),bedst=ind,u=null,I=0;for(let i=0;i<6;i++){frem('Rammer '+k1(mål.l)+' LUFS, runde '+(i+1),.7+i*.05);u=await W.limit(før,ind,mål.loft,p.limrel);I=maal(u);await pause();bedst=ind;if(Math.abs(I-mål.l)<.1||(ind>=18&&I<mål.l))break;ind=kl(ind+(mål.l-I)*1.15,-24,18)}
 const d=await W.mål(u);d.I=I;
 ind=bedst;/* under limiterens område skrues selve mixet ned */if(ind<-6){p.mk+=ind+6;ind=-6}p.ind=Math.round(ind*100)/100;
 log.push(`Løft ${dB(ind)} ind i limiteren, loft ${k1(mål.loft)} dBTP`);if(d.tp>mål.loft+.05){p.loft=mål.loft-(d.tp-mål.loft)}
 const plr=d.tp-d.I;log.push(`Resultat: ${k1(d.I)} LUFS, ${k1(d.tp)} dBTP, dynamik ${k1(plr)} dB`);if(Math.abs(d.I-mål.l)>.5)log.push('Målet er for højt til dette mix. Jeg stoppede, før det blev fladt');else if(plr<7.5)log.push('Meget tæt. Vælg et lavere mål, hvis trommerne mister slaget');
 S.auto=S.auto||{};S.auto.master={...p};Object.keys((W.S.hånd||{}).master||{}).forEach(k=>{if(k!=='ind'&&k!=='loft')S.auto.master[k]=valgt[k]});if(S.hånd&&S.hånd.master){delete S.hånd.master.ind;delete S.hånd.master.loft}
 S.masteret=mål.navn;frem('Færdig',1);return {S,log,d}};

/* ---------- 4. RET TIL ---------- */
/* hvert ord flytter rigtige knapper, og de bliver stående ved næste mix */
const RET=[['Mere bas',()=>[['bas','vol',1.5]]],['Mindre bas',()=>[['bas','vol',-1.5]]],['Hårdere trommer',()=>[['stor','vol',1.2],['lille','vol',1.2],['klap','vol',1.2]]],['Blødere trommer',()=>[['stor','vol',-1.2],['lille','vol',-1.2],['klap','vol',-1.2],['hat','vol',-1.5]]],
 ['Stemmen frem',()=>{const l=W.S.spor.filter(s=>s.type==='lyd');return [...(l.length?l.map(s=>[s.id,'vol',1.5]):[['melodi','vol',1.5]]),['tangent','vol',-.8],['flade','vol',-.8]]}],['Lysere',()=>[['master','hi',1]]],['Varmere',()=>[['master','hi',-1],['master','lo',.7]]],
 ['Mere rum',()=>W.S.spor.filter(s=>s.p.rum>-45).map(s=>[s.id,'rum',3])],['Mindre rum',()=>W.S.spor.filter(s=>s.p.rum>-45).map(s=>[s.id,'rum',-3])],['Højere',()=>[['master','ind',1]]],['Mere luft',()=>[['master','ind',-1.5]]]];
A.ret=function(i){const F=window.Flade,ud=[];W.nuGem();RET[i][1]().forEach(([id,k,d])=>{const o=W.find(id);if(!o)return;const P=F.P[k],n=kl(Math.round((o.p[k]+d)*100)/100,P[1],P[2]);if(n===o.p[k])return;o.p[k]=n;if(k!=='ind')F.hånd(id,k);W.opd(id);ud.push(`${id==='master'?'Master':o.navn}: ${P[0].toLowerCase()} ${F.fmt(k,n)}`)});W.nuGem();W.sig('tegn');return ud};
/* ---------- betjening, fælles for begge studier ---------- */
A.panel=function(rod){
 const opt=(o,v)=>Object.entries(o).map(([k,x])=>`<option value="${k}" ${k===v?'selected':''}>${x.navn}</option>`).join('');
 const ret=`<div class="au-ret"><b>Ikke helt rigtigt?</b>${RET.map((r,i)=>`<button type="button" data-ret="${i}">${r[0]}</button>`).join('')}</div>`,valg=(n,i,o)=>`<label>${n} <select id="au-${i}">${o}</select></label>`,toner=`<option value="-1">Vælg for mig</option>${TONER.map((t,i)=>`<option value="${i}">${t}</option>`).join('')}`;
 if(rod.dataset.smal!=null)rod.innerHTML=`<div class="au-rk"><button type="button" id="au-alt">Lav det hele</button><div class="au-valg">${valg('Genre','g',opt(G,rod.dataset.genre))}${valg('Stemning','s',opt(STEM,'mørk'))}${valg('Toneart','t',toner)}${valg('Skal bruges til','l',opt(A.MÅL,'stream'))}</div><div class="au-en"><button type="button" id="au-p">Ny sang</button><button type="button" id="au-m">Mix</button><button type="button" id="au-a">Master</button><button type="button" id="au-f">Fortryd</button></div><span id="au-st" role="status" aria-live="polite"></span></div>${ret}<details id="au-d" hidden><summary>Det gjorde pulten</summary><ol id="au-log"></ol></details><div class="au-bar"><i></i></div>`;
 else rod.innerHTML=`<div class="au-trin"><h3>Producer</h3><p>Skriver en ny sang med trommer, bas, akkorder, melodi og opbygning.</p><div class="au-valg"><label>Genre <select id="au-g">${opt(G,rod.dataset.genre)}</select></label><label>Stemning <select id="au-s">${opt(STEM,'mørk')}</select></label><label>Toneart <select id="au-t"><option value="-1">Vælg for mig</option>${TONER.map((t,i)=>`<option value="${i}">${t}</option>`).join('')}</select></label></div><button type="button" id="au-p">Skriv en ny sang</button></div>
 <div class="au-trin"><h3>Mix</h3><p>Lytter til hvert spor alene og sætter niveau, eq, kompressor, rum og plads. Virker også på dine egne spor.</p><button type="button" id="au-m">Mix sangen</button></div>
 <div class="au-trin"><h3>Master</h3><p>Hører hele sangen, retter klangen og rammer styrken på en tiendedel.</p><div class="au-valg"><label>Skal bruges til <select id="au-l">${opt(A.MÅL,'stream')}</select></label></div><button type="button" id="au-a">Master sangen</button></div>
 <div class="au-alt"><button type="button" id="au-alt">Lav det hele</button><button type="button" id="au-f">Fortryd</button><span id="au-st" role="status" aria-live="polite"></span><div class="au-bar"><i></i></div></div>${ret}
 <ol id="au-log" aria-label="Det blev gjort"></ol>`;
 const $=i=>rod.querySelector('#au-'+i),bar=rod.querySelector('.au-bar i'),kn=[...rod.querySelectorAll('button')];let igang=false;
 $('g').onchange=()=>{const g=G[$('g').value];$('s').value=g.stem||({pop:'lys',soul:'varm',lofi:'varm',ballade:'vemodig',afro:'lys'})[$('g').value]||'mørk'};if(rod.dataset.genre)$('g').onchange();
 const frem=(t,v)=>{$('st').textContent=t;bar.style.width=Math.round(v*100)+'%'};
 const skriv=(t,L)=>{const h=document.createElement('li');h.className='au-h';h.textContent=t;$('log').append(h);L.forEach(x=>{const l=document.createElement('li');l.textContent=x;$('log').append(l)})};
 const sæt=S=>{W.nuGem();W.indlæs(S);W.nuGem()};
 const kør=A.kør=async(trin,v)=>{if(v){/* valg fra chatten vises også i menuerne */if(v.genre&&G[v.genre])$('g').value=v.genre;if(v.stemning&&STEM[v.stemning])$('s').value=v.stemning;if(v.tone!=null)$('t').value=v.tone;if(v.mål)$('l').value=v.mål}if(igang||!W.graf)return;if(W.optager){W.sig('besked','Stop optagelsen først.');return}igang=true;kn.forEach(b=>b.disabled=true);$('log').textContent='';if($('d'))$('d').hidden=false;const spillede=W.spiller;try{W.nuGem();
   if(trin.includes('p')){frem('Skriver',.1);await pause();if(W.spiller)W.stop();let tone=+$('t').value;const egen=tone<0?A.stemmensToneart($('s').value):null;if(egen!=null)tone=egen;const r=A.producer({genre:$('g').value,stemning:$('s').value,tone,frø:(Math.random()*2**31)|0});if(egen!=null)r.log.unshift('Tonearten er valgt efter din stemme');sæt(r.S);W.pladsNu=2;skriv('Producer',r.log);await pause()}
   if(trin.includes('m')){const L=[];for(const s of W.S.spor.filter(s=>A.erStemme(s)&&!s.ren&&!s.mute&&!selv(s.id)))L.push(...await A.stemme(s,{rens:.8,jævn:1,sss:1,tone:.75},frem));if(L.length)skriv('Stemmen',L);const r=await A.mix({frem});r.S.sang=W.S.sang.slice();r.S.mønstre=JSON.parse(JSON.stringify(W.S.mønstre));sæt(r.S);skriv('Mix',r.log)}
   if(trin.includes('a')){const r=await A.master({frem,mål:$('l').value});sæt({...JSON.parse(JSON.stringify(W.S)),master:r.S.master,masteret:r.S.masteret,auto:r.S.auto,hånd:r.S.hånd||{}});if(W.graf.M.maaler)W.graf.M.maaler.port.postMessage('nul');skriv('Master',r.log)}
   frem(trin.length>1?'Sangen er klar':'Færdig',1);if(!W.spiller&&(trin.includes('p')||spillede))W.spil(trin.includes('p')?4:undefined)
  }catch(e){console.error(e);frem(e.message&&/ingen lyd/.test(e.message)?e.message:'Det gik ikke. Prøv igen, eller luk andre faner.',0)}igang=false;kn.forEach(b=>b.disabled=false)};
 $('p').onclick=()=>kør('p');$('m').onclick=()=>kør('m');$('a').onclick=()=>kør('a');$('alt').onclick=()=>kør('pma');rod.querySelectorAll('[data-ret]').forEach(b=>b.onclick=()=>{if(igang||!W.graf)return;const u=A.ret(+b.dataset.ret);frem(u.length?u.slice(0,2).join(' · '):'Der er ikke mere at give af',0)});
 $('f').onclick=()=>{if(igang)return;W.fortryd(-1);$('log').textContent='';frem('Sidste skridt er taget tilbage',0)}};
})();
