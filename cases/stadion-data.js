/* Stadion: banens og tribunernes mål, sæder, sektioner og priser. Ingen 3D her, så kortet virker også uden WebGL. */
export const A=50,B=30,R=10,PI=Math.PI,HJ=44,LT=4*(A+B)+4*HJ;
/* længden hele vejen rundt, d meter ude */
export const perim=d=>4*A+4*B+2*PI*(R+d);
/* punkt d meter ude fra banens afrundede kant, s er 0-1 hele vejen rundt. Giver [x,z,udad x,udad z]. Linjer med samme s står vinkelret på banen */
export function pt(d,s){const r=R+d,c=(cx,cz,t)=>[cx+r*Math.cos(t),cz+r*Math.sin(t),Math.cos(t),Math.sin(t)],w=PI/2/HJ;let u=(((s%1)+1)%1)*LT;
 if(u<2*A)return[-A+u,-B-r,0,-1];u-=2*A;if(u<HJ)return c(A,-B,-PI/2+u*w);u-=HJ;if(u<2*B)return[A+r,-B+u,1,0];u-=2*B;if(u<HJ)return c(A,B,u*w);u-=HJ;
 if(u<2*A)return[A-u,B+r,0,1];u-=2*A;if(u<HJ)return c(-A,B,PI/2+u*w);u-=HJ;if(u<2*B)return[-A-r,B-u,-1,0];u-=2*B;return c(-A,-B,PI+u*w);}
export const RINGS=[{k:1,rows:22,d0:3,dr:.85,y0:.5,yr:.42},{k:2,rows:18,d0:27,dr:.85,y0:14.5,yr:.6}];
export const CATS={1:{n:'Kategori 1',d:'Langside midt, nederste ring',p:695,c:'#f3c969'},2:{n:'Kategori 2',d:'Langside øverst og hjørner',p:495,c:'#e8edf4'},3:{n:'Kategori 3',d:'Hjørner øverst og bag mål',p:345,c:'#47c9b9'},4:{n:'Kategori 4',d:'Bag mål, øverste ring',p:245,c:'#8b98ff'}};
export const GEBYR=15,seats=[],secs={},rowsOf={};
/* sektionerne: 5 på langsiderne, 3 bag målene og 2 (øverst 3) i hvert hjørne. Der er 1,3 m gang mellem dem */
export const GANG=1.3,DEL={1:[],2:[]};
for(const k of[1,2]){let u=0;const t=(n,l,pos)=>{for(let i=0;i<n;i++){DEL[k].push({s0:u/LT,s1:(u+l/n)/LT,pos});u+=l/n;}};for(let j=0;j<2;j++){t(5,2*A,'mid');t(k===1?2:3,HJ,'corner');t(3,2*B,'goal');t(k===1?2:3,HJ,'corner');}}
{let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(const T of RINGS)DEL[T.k].forEach((D,k)=>{const id=T.k*100+k+1,yder=D.pos==='mid'&&(k%(T.k===1?12:14)===0||k%(T.k===1?12:14)===4),pos=yder?'corner':D.pos,cat=T.k===1?{mid:1,corner:2,goal:3}[pos]:{mid:2,corner:3,goal:4}[pos],sc=secs[id]={id,ring:T,k,s0:D.s0,s1:D.s1,pos:D.pos,cat,list:[]};
  for(let r=0;r<T.rows;r++){const d=T.d0+r*T.dr,y=T.y0+r*T.yr,p0=pt(d,D.s0),p1=pt(d,D.s1-1e-9),L=D.pos==='corner'?(R+d)*(D.s1-D.s0)*LT/HJ*PI/2:Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),n=Math.floor((L-GANG)/.85),m=[];
   for(let i=0;i<n;i++){const s=D.s0+(D.s1-D.s0)*(.5+(i-(n-1)/2)*.85/L),p=pt(d,s),sold=rnd()<[0,.55,.45,.35,.25][cat]+.15*Math.sin((k*22+i)*.07+r*.5);m.push(seats.length);sc.list.push(seats.length);seats.push({x:p[0],y,z:p[1],nx:p[2],nz:p[3],sec:id,cat,row:r+1,num:i+1,sold,s,ring:T.k,r});}
   rowsOf[id+'-'+(r+1)]=m;}});}
export const kr=n=>n.toLocaleString('da-DK')+' kr.';
export const secFree=sc=>sc.list.reduce((a,i)=>a+(seats[i].sold?0:1),0);
/* n pladser ved siden af hinanden, så tæt på plads i som muligt */
export function groupFor(i,n){const s=seats[i],L=rowsOf[s.sec+'-'+s.row],p=L.indexOf(i),ok=a=>a>=0&&a+n<=L.length&&L.slice(a,a+n).every(j=>!seats[j].sold);
 for(let o=0;o<n;o++)if(ok(p-o))return L.slice(p-o,p-o+n);for(let d=1;d<L.length;d++){if(ok(p+d))return L.slice(p+d,p+d+n);if(ok(p-n+1-d))return L.slice(p-n+1-d,p+1-d);}return null;}
export function bestIn(sc,qty){const mid=Math.max(...sc.list.map(i=>seats[i].num))/2,tr=sc.ring.rows*.4,v=i=>Math.abs(seats[i].row-tr)*1.5+Math.abs(seats[i].num-mid);for(const i of sc.list.filter(i=>!seats[i].sold).sort((a,b)=>v(a)-v(b)))if(groupFor(i,qty))return i;return-1;}
export const afstand=s=>Math.round(Math.hypot(Math.max(Math.abs(s.x)-52.5,0),Math.max(Math.abs(s.z)-34,0),s.y));
