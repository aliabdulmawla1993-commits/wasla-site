/* Seks bygningstyper, regnet ud fra få mål: dæk, vægge, facade, møbler og fire slags installationer. */
import {Net} from './byggeri-regn.js?v=1';
const h=x=>[(x>>16&255)/255,(x>>8&255)/255,(x&255)/255];
const C={beton:h(0xc3c1ba),mur:h(0xe9e4d9),hvid:h(0xf3f0ea),glas:h(0x9fc3d0),trae:h(0xc79b69),flise:h(0xb9cdd0),seng:h(0xe8ddcf),sofa:h(0x3f6b74),moerk:h(0x3b4147),vand:h(0x2277d8),vent:h(0x35b6a4),el:h(0xf0a51e),spr:h(0xe2352b),lys:h(0xe9e2d4)};
export const TYPER={
 hotel:{n:8,W:52,D:16,bw:4,c:2,h:3.2,fc:0xa9674f,rum:'hotel',u:2},bolig:{n:6,W:42,D:13,bw:6,c:1.9,h:3,fc:0xc9ab7d,rum:'bolig',u:1},hus:{hus:1,n:2},
 kontor:{n:10,W:42,D:20,bw:6,c:2.4,h:3.6,fc:0x59707a,rum:'kontor',glas:1,u:2},skole:{n:3,W:72,D:20,bw:8,c:3.2,h:3.8,fc:0xcfae6c,rum:'skole',u:2},hospital:{n:5,W:78,D:22,bw:6,c:3,h:4,fc:0xdfe3e0,rum:'hospital',u:2}};
/* trin, hvor ledninger er tegnet for højt: [etage, fag, side, løft] */
const FEJL={hotel:[[2,'spr',1],[4,'vand',1],[6,'el',-1]],bolig:[[1,'vand',1],[3,'spr',1]],kontor:[[2,'el',-1],[5,'spr',1],[8,'vand',1]],skole:[[0,'spr',1],[2,'el',-1]],hospital:[[1,'vand',1],[2,'el',-1],[4,'spr',1]]};
export function byg(kind){const T=TYPER[kind],N=new Net(),items=[],names=[];
 const put=(cls,tr,st,g,b,c,nm,o={})=>{items.push({cls,tr,st,g,b,c,nm,...o});N.start({cls,nm,tr,st,len:o.len||0});if(g==='b')N.box(b,c,o.a);else if(g==='p')N.prism(o.pts,b[0],b[1],c,o.a);else N.rod(g,b,c,o.a);N.stop();};
 const box=(cls,tr,st,x0,x1,y0,y1,z0,z1,c,nm,o)=>put(cls,tr,st,'b',[Math.min(x0,x1),Math.max(x0,x1),y0,y1,Math.min(z0,z1),Math.max(z0,z1)],c,nm,o);
 const duct=(st,x0,x1,y0,y1,z0,z1,nm='Kanal')=>box('IfcDuctSegment','vent',st,x0,x1,y0,y1,z0,z1,C.vent,nm,{len:Math.max(Math.abs(x1-x0),Math.abs(z1-z0),y1-y0),pre:'RIGIDSEGMENT'}),tray=(st,x0,x1,y0,y1,z0,z1)=>box('IfcCableCarrierSegment','el',st,x0,x1,y0,y1,z0,z1,C.el,'Kabelbakke',{len:Math.max(Math.abs(x1-x0),Math.abs(z1-z0),y1-y0),pre:'CABLETRAYSEGMENT'});
 const pipe=(tr,st,g,a0,a1,p,q,d)=>{const[l,k]=a0<a1?[a0,a1]:[a1,a0],r=d/2,b=g==='x'?[l,k,p-r,p+r,q-r,q+r]:g==='y'?[p-r,p+r,l,k,q-r,q+r]:[p-r,p+r,q-r,q+r,l,k];put('IfcPipeSegment',tr,st,g,b,C[tr],tr==='spr'?'Sprinklerrør':'Vandrør',{len:k-l,pre:'RIGIDSEGMENT'});};
 const dyse=(st,x,y,z)=>put('IfcFireSuppressionTerminal','spr',st,'y',[x-.05,x+.05,y-.12,y,z-.05,z+.05],C.spr,'Sprinklerdyse',{pre:'SPRINKLER'});
 const glas=(st,x0,x1,y0,y1,z0,z1)=>box('IfcWindow','fac',st,x0,x1,y0,y1,z0,z1,C.glas,'Vindue',{a:.5});
 const moeb=(st,x0,x1,y0,y1,z0,z1,c,nm)=>box('IfcFurniture','ind',st,x0,x1,y0,y1,z0,z1,c,nm),san=(st,x0,x1,y0,y1,z0,z1,nm)=>box('IfcSanitaryTerminal','vand',st,x0,x1,y0,y1,z0,z1,C.hvid,nm);
 const vaeg=(st,x0,x1,y0,y1,z0,z1,nm='Skillevæg')=>box('IfcWall','ind',st,x0,x1,y0,y1,z0,z1,C.hvid,nm,{pre:'PARTITIONING'}),bv=(st,x0,x1,y0,y1,z0,z1,nm='Bærende væg')=>box('IfcWall','bet',st,x0,x1,y0,y1,z0,z1,C.beton,nm,{pre:'SOLIDWALL'}),doer=(st,x0,x1,y0,y1,z0,z1)=>box('IfcDoor','fac',st,x0,x1,y0,y1,z0,z1,C.trae,'Dør');
 if(T.hus)hus();else blok();
 const M=N.done(kind,names);M.items=items;return M;

 function blok(){const{n,W,D,bw,c,h:H,rum,u}=T,X0=-W/2,X1=W/2,Z=D/2,cz=c/2,nb=Math.round(W/bw),kb=nb>>1,kx=X0+kb*bw,FC=h(T.fc),fejl=FEJL[kind],top=n*H;
  /* skakt og trappe ligger i det midterste fag mod nord */
  const sx=kx+.3,sz0=-cz-1.5,sz1=-cz-.2,tz1=sz0-.25,tz0=-Z+.5;
  for(let f=0;f<n;f++){const y=f*H,yt=y+H,ys=y+.22;names.push({n:f?`${f}. sal`:'Stuen',f,y});const er=(tr)=>{const q=fejl.find(q=>q[0]===f&&q[1]===tr);return q||null;};
   /* dæk med huller */
   const dk=(a,b,p,q)=>box('IfcSlab','bet',f,a,b,y,ys,p,q,C.beton,'Dæk',{pre:'FLOOR'});dk(X0,kx+.2,-Z,Z);dk(kx+bw-.2,X1,-Z,Z);dk(kx+.2,kx+bw-.2,-cz-.15,Z);if(f){dk(kx+.2,kx+bw-.2,sz0-.2,sz0);dk(kx+.2,kx+bw-.2,-Z,tz0);dk(sx+2.6,kx+bw-.2,sz0,-cz-.15);}else dk(kx+.2,kx+bw-.2,-Z,-cz-.15);
   /* søjler */
   for(let i=0;i<=nb;i++)for(const z of[-Z+.35,-cz-.25,cz+.25,Z-.35]){const x=Math.min(Math.max(X0+i*bw,X0+.3),X1-.3);if((i===kb||i===kb+1)&&z<0&&z>-Z+1)continue;box('IfcColumn','bet',f,x-.18,x+.18,ys,yt,z-.18,z+.18,C.beton,'Søjle',{pre:'COLUMN'});}
   /* kerne */
   bv(f,kx-.1,kx+.1,ys,yt,-Z+.3,-cz);bv(f,kx+bw-.1,kx+bw+.1,ys,yt,-Z+.3,-cz);bv(f,kx+.1,kx+bw-.1,ys,yt,sz0-.2,sz0);bv(f,kx+.1,sx+2.6,ys,yt,-cz-.15,-cz);bv(f,sx+2.6,sx+2.75,ys,yt,sz0,-cz-.15);
   /* trappe: to løb */
   {const m=9,run=(tz1-1.1-tz0)/m,a=kx+.2,b=kx+bw-.2,k=(b-a)/2;for(let i=0;i<m;i++){const s=H/2/m;box('IfcStairFlight','bet',f,a,a+k-.05,y+.22+i*s-.12,y+.22+(i+1)*s,tz1-(i)*run-.02-run+.02,tz1-i*run,C.beton,'Trappe');box('IfcStairFlight','bet',f,a+k+.05,b,y+.22+H/2+i*s-.12,y+.22+H/2+(i+1)*s,tz0+1.1+i*run,tz0+1.1+(i+1)*run,C.beton,'Trappe');}box('IfcSlab','bet',f,a,b,y+.1+H/2,y+.22+H/2,tz0,tz0+1.1,C.beton,'Repos',{pre:'LANDING'});}
   /* rum */
   for(const s of[-1,1])for(let i=0;i<nb;i++){if(s<0&&i===kb)continue;const a=X0+i*bw,b=a+bw,aben=rum==='kontor'&&i%4!==1;
    if(i%u===0||!0){/* gangvæg med dør */if(!aben){const d=a+.6,w=rum==='hospital'?1.3:.95;vaeg(f,a+.06,d,ys,yt-.95,s*cz,s*(cz+.12),'Gangvæg');vaeg(f,d+w,b-.06,ys,yt-.95,s*cz,s*(cz+.12),'Gangvæg');vaeg(f,d,d+w,ys+2.1,yt-.95,s*cz,s*(cz+.12),'Gangvæg');doer(f,d,d+w,ys,ys+2.1,s*(cz+.03),s*(cz+.09));}}
    if(i&&!(s<0&&(i===kb||i===kb+1))&&!(rum==='kontor'&&aben&&(i-1)%4!==1))vaeg(f,a-.06,a+.06,ys,yt-.95,s*(cz+.12),s*(Z-.3));
    const M2=(x0,x1,y0,y1,z0,z1,c,nm)=>moeb(f,a+x0,a+x1,ys+y0,ys+y1,s*(cz+z0),s*(cz+z1),c,nm),S=(x0,x1,y0,y1,z0,z1,nm)=>san(f,a+x0,a+x1,ys+y0,ys+y1,s*(cz+z0),s*(cz+z1),nm),r=Z-cz;
    if(rum==='hotel'||rum==='hospital'||rum==='bolig'){const bx=bw-2.1,bz=2.3;vaeg(f,a+bx,a+bx+.08,ys,yt-.95,s*(cz+.12),s*(cz+bz),'Badevæg');vaeg(f,a+bx+.9,b-.06,ys,yt-.95,s*(cz+bz),s*(cz+bz+.08),'Badevæg');S(bx+.15,bx+.55,0,.42,.7,1.25,'Toilet');S(bx+.2,bx+.6,.7,.88,1.5,2,'Håndvask');S(bw-1,bw-.1,0,.06,.5,1.35,'Bruser');}
    if(rum==='hotel'){M2(bw-2.15,bw-.1,0,.5,3.3,5,C.seng,'Seng');M2(.1,.6,0,.75,3.2,5.4,C.trae,'Skrivebord');M2(1,1.8,0,.45,5.6,6.2,C.sofa,'Stol');}
    else if(rum==='hospital'){for(const z of[4,6.6])M2(bw-2.2,bw-.1,.3,.6,z,z+.95,C.seng,'Hospitalsseng');M2(.1,.6,0,1.9,3,5,C.hvid,'Skab');M2(1.2,1.8,0,.45,7.4,8,C.sofa,'Stol');}
    else if(rum==='bolig'){M2(.1,.7,0,.92,2.4,4.6,C.hvid,'Køkken');M2(1.7,3.1,.7,.75,2.6,3.5,C.trae,'Spisebord');if(i%2)M2(bw-2.1,bw-.1,0,.5,3.2,4.9,C.seng,'Seng');else M2(bw-1,bw-.1,0,.7,2.7,4.9,C.sofa,'Sofa');}
    else if(rum==='skole'){M2(.15,.2,1,2.2,2.6,5.6,C.hvid,'Tavle');for(let p=0;p<4;p++)for(let q=0;q<3;q++)M2(1.9+p*1.45,2.6+p*1.45,.68,.72,2+q*2,3.3+q*2,C.trae,'Elevbord');M2(.7,1.3,.7,.74,3.4,5,C.trae,'Lærerbord');}
    else if(aben){for(const z of[1.6,4.4,6.4])if(z+1.6<r-.4){M2(1,2.6,.7,.74,z,z+.8,C.trae,'Skrivebord');M2(3.4,5,.7,.74,z,z+.8,C.trae,'Skrivebord');M2(1.5,2.1,0,.48,z+.95,z+1.45,C.sofa,'Kontorstol');M2(3.9,4.5,0,.48,z+.95,z+1.45,C.sofa,'Kontorstol');}}
    else{M2(1.6,4.4,.7,.75,2.4,3.8,C.trae,'Mødebord');for(let p=0;p<3;p++)for(const z of[1.8,3.95])M2(1.8+p*.95,2.3+p*.95,0,.48,z,z+.5,C.sofa,'Stol');}}
   /* facade */
   for(const s of[-1,1]){const zf=s*Z,zz=[zf,zf+s*.25];for(let i=0;i<nb;i++){const a=X0+i*bw,b=a+bw,p=T.glas?.35:.85,m=T.glas?.12:bw>5?.9:.55;box('IfcCovering','fac',f,a,b,y,ys+p,zz[0],zz[1],FC,'Facade',{pre:'CLADDING'});box('IfcCovering','fac',f,a,b,yt-.55,yt,zz[0],zz[1],FC,'Facade',{pre:'CLADDING'});box('IfcCovering','fac',f,a,a+m,ys+p,yt-.55,zz[0],zz[1],FC,'Facade',{pre:'CLADDING'});box('IfcCovering','fac',f,b-m,b,ys+p,yt-.55,zz[0],zz[1],FC,'Facade',{pre:'CLADDING'});glas(f,a+m,b-m,ys+p,yt-.55,zf+s*.1,zf+s*.15);}
    const xf=s*W/2,xx=[xf,xf+s*.25],g=T.glas?Z-.6:cz-.2;for(const q of[-1,1])box('IfcCovering','fac',f,xx[0],xx[1],y,yt,q*g,q*(Z+.25),FC,'Gavl',{pre:'CLADDING'});box('IfcCovering','fac',f,xx[0],xx[1],y,ys+.1,-g,g,FC,'Gavl',{pre:'CLADDING'});box('IfcCovering','fac',f,xx[0],xx[1],yt-.4,yt,-g,g,FC,'Gavl',{pre:'CLADDING'});glas(f,xf+s*.1,xf+s*.15,ys+.1,yt-.4,-g,g);}
   /* installationer: ventilation øverst, så el, sprinkler og vand – hver i sin højde */
   const eS=er('spr'),eV=er('vand'),eE=er('el'),L0=X0+1,L1=X1-1,near=x=>Math.abs(x)<W/3.4;
   duct(f,L0,L1,yt-.42,yt-.08,-.32,.32,'Hovedkanal');tray(f,L0,L1,yt-.52,yt-.46,cz-.42,cz-.17);pipe('spr',f,'x',L0,L1,yt-.62,-cz+.3,.08);for(const q of[0,1])pipe('vand',f,'x',L0,L1,yt-.76,-cz+.48+q*.13,.07);
   for(let i=0;i<nb;i++){const m=X0+(i+.5)*bw;for(const s of[-1,1]){if(s<0&&i===kb)continue;const z1=s*(Z-1.2);
     duct(f,m-.16,m+.16,yt-.38,yt-.12,s*.32,s*(cz+(Z-cz)*.62),'Kanal');box('IfcAirTerminal','vent',f,m-.25,m+.25,yt-.46,yt-.38,s*(cz+(Z-cz)*.5)-.25,s*(cz+(Z-cz)*.5)+.25,C.vent,'Ventil',{pre:'DIFFUSER'});
     const el=eE&&eE[2]===s&&near(m)?.3:0,sp=eS&&eS[2]===s&&near(m)?.36:0,va=eV&&eV[2]===s&&near(m)?.5:0;
     tray(f,m+.45,m+.6,yt-.52+el,yt-.46+el,s>0?cz-.17:cz-.42,z1);
     pipe('spr',f,'z',-cz+.3,z1,m-.55,yt-.62+sp,.05);for(const k of[.35,.8])dyse(f,m-.55,yt-.645+sp,s*(cz+(Z-cz)*k));
     if(rum!=='kontor'&&rum!=='skole'||i%4===1)for(const q of[0,1])pipe('vand',f,'z',-cz+.48+q*.13,s*(cz+1.8),m+.95+q*.13,yt-.76+va,.05);}}
   /* stigstrenge i skakten */
   const zc=(sz0+sz1)/2;duct(f,sx+.1,sx+.7,y,yt,zc-.3,zc+.3,'Stigkanal');duct(f,sx+.18,sx+.62,yt-.4,yt-.1,zc+.3,-.32,'Kanal');pipe('spr',f,'y',y,yt,sx+1.05,zc,.12);pipe('spr',f,'z',zc,-cz+.3,sx+1.05,yt-.62,.08);tray(f,sx+1.35,sx+1.6,y,yt,zc-.05,zc+.05);tray(f,sx+1.4,sx+1.55,yt-.52,yt-.46,zc+.05,cz-.42);for(const q of[0,1]){pipe('vand',f,'y',y,yt,sx+1.95+q*.2,zc,.09);pipe('vand',f,'z',zc,-cz+.48+q*.13,sx+1.95+q*.2,yt-.76,.07);}
  }
  /* tag */
  const f=n-1;box('IfcRoof','bet',f,X0,X1,top,top+.35,-Z,Z,C.beton,'Tag',{pre:'FLAT_ROOF'});for(const s of[-1,1]){box('IfcCovering','fac',f,X0-.25,X1+.25,top,top+.9,s*Z,s*(Z+.25),FC,'Murkrone',{pre:'CLADDING'});box('IfcCovering','fac',f,s*W/2,s*(W/2+.25),top,top+.9,-Z,Z,FC,'Murkrone',{pre:'CLADDING'});}
  box('IfcUnitaryEquipment','vent',f,sx,sx+4,top+.35,top+2.3,-3.4,-.6,h(0x8c9196),'Ventilationsaggregat',{pre:'AIRHANDLER'});}

 function hus(){const W=12,D=8.6,X=W/2,Z=D/2,H=2.8,FC=h(0xb07a60);names.push({n:'Stuen',f:0,y:0},{n:'1. sal',f:1,y:H});
  for(const f of[0,1]){const y=f*H,yt=y+H,ys=y+.22;if(f){box('IfcSlab','bet',f,-X+.03,-.1,y,ys,-Z+.03,Z-.03,C.beton,'Dæk',{pre:'FLOOR'});box('IfcSlab','bet',f,1.9,X-.03,y,ys,-Z+.03,Z-.03,C.beton,'Dæk',{pre:'FLOOR'});box('IfcSlab','bet',f,-.1,1.9,y,ys,-Z+.03,-.4,C.beton,'Dæk',{pre:'FLOOR'});}else box('IfcSlab','bet',f,-X+.03,X-.03,y,ys,-Z+.03,Z-.03,C.beton,'Terrændæk',{pre:'BASESLAB'});
   /* ydermur med vinduer */
   const mur=(ax,fast,s,hul)=>{const l=ax==='x'?X:Z,p=(a,b,y0,y1,g)=>{const n0=s*fast,n1=s*(fast-.35),v=ax==='x'?[a,b,y0,y1,n0,n1]:[n0,n1,y0,y1,a,b];if(g){const u=s*(fast-.15),w=s*(fast-.2);ax==='x'?glas(f,a,b,y0,y1,u,w):glas(f,u,w,y0,y1,a,b);}else box('IfcWall','bet',f,...v,FC,'Ydervæg',{pre:'SOLIDWALL'});};let at=-l+(ax==='z'?.35:0);const e=-at;for(const[a,b,lo,hi]of hul){p(at,a,y,yt);if(lo)p(a,b,y,ys+lo);p(a,b,ys+hi,yt);p(a,b,ys+lo,ys+hi,1);at=b;}p(at,e,y,yt);};
   mur('x',Z,1,f?[[-4.6,-2.8,.8,2.1],[-.4,1.4,.8,2.1],[3,4.8,.8,2.1]]:[[-5,-1.6,0,2.2],[2.6,4.8,.8,2.1]]);mur('x',Z,-1,f?[[-4.6,-3,.8,2.1],[2.6,4.4,.8,2.1]]:[[-4.8,-3,.9,2.1],[.2,1.2,0,2.1],[3.4,4.6,.9,2.1]]);mur('z',X,1,[[-1,1,.8,2.1]]);mur('z',X,-1,[[-1.8,1.8,f?.8:0,2.1]]);
   bv(f,-.3,-.1,ys,yt,-Z+.35,f?1.6:.6);bv(f,1.9,2.1,ys,yt,-Z+.35,Z-1.6);
   vaeg(f,2.1,X-.35,ys,yt,-.05,.05);vaeg(f,f?-X+.35:-.1,f?-.3:.9,ys,yt,-.45,-.35);
   const M2=(...a)=>moeb(f,a[0],a[1],ys+a[2],ys+a[3],a[4],a[5],a[6],a[7]);
   if(!f){M2(-5.6,-5,0,.92,-3.8,-.8,C.hvid,'Køkken');M2(-5,-2.2,0,.92,-3.9,-3.3,C.hvid,'Køkken');M2(-3.6,-2,.7,.75,-1.8,1,C.trae,'Spisebord');M2(-5,-2.6,0,.7,2.9,3.8,C.sofa,'Sofa');M2(-4.4,-3.2,0,.4,1.8,2.4,C.trae,'Sofabord');M2(3.6,5.5,0,.5,1.2,3,C.seng,'Seng');}else{M2(-5.5,-3.6,0,.5,1.4,3.2,C.seng,'Seng');M2(-5.5,-3.6,0,.5,-3.2,-1.6,C.seng,'Seng');M2(3.6,5.5,0,.5,1.2,3,C.seng,'Seng');}
   san(f,2.3,2.9,ys,ys+.42,-3.8,-3.3,'Toilet');san(f,3.2,3.9,ys+.7,ys+.88,-3.85,-3.4,'Håndvask');san(f,4.6,5.5,ys,ys+.06,-3.8,-2.8,'Bruser');
   /* installationer under loftet */
   const l=yt-.1;duct(f,-4.8,5,l-.2,l,-.95,-.7,'Hovedkanal');for(const[x,z]of[[-4,-3],[-3.2,2.6],[4,2.2],[4.3,-3]])duct(f,x-.08,x+.08,l-.18,l-.02,z<0?-.95:-.7,z);
   const e=f?.2:0;tray(f,-5.2,5.2,l-.32,l-.27,-.45,-.33);for(const x of[-4.6,-1.4,3,5])for(const z of[-3.4,3.4])tray(f,x-.04,x+.04,l-.32+(z<0?e:0),l-.27+(z<0?e:0),z<0?-.45:-.33,z);
   const v=f?0:.22;for(const q of[0,1]){pipe('vand',f,'x',-4.9,5,l-.44,-1.35+q*.1,.04);for(const x of[2.5,3.5,5.05])pipe('vand',f,'z',-1.35+q*.1,-3.6,x+q*.08,l-.44,.03);if(!f)pipe('vand',f,'z',-1.35+q*.1,2.2,-5.05+q*.08+.3,l-.44+v,.03);pipe('vand',f,'y',y,yt,1.6+q*.12,-1.6,.05);pipe('vand',f,'z',-1.6,-1.35+q*.1,1.6+q*.12,l-.44,.04);}
   duct(f,1.05,1.3,y,yt,-2,-1.75,'Stigkanal');duct(f,1.1,1.25,l-.17,l-.03,-1.75,-.95);}
  /* trappe */
  for(let i=0;i<14;i++)box('IfcStairFlight','bet',0,.95,1.85,.22+i*.2-.15,.22+(i+1)*.2,3.6-i*.26-.26,3.6-i*.26,C.trae,'Trappe');
  /* saddeltag */
  const t=2*H,r=3.1,o=.5,k=r/Z,th=.32;for(const s of[-1,1])put('IfcRoof','bet',1,'p',[-X-.4,X+.4,t-o*k,t+r+th,s<0?-Z-o:0,s<0?0:Z+o],h(0x5b5f63),'Tagflade',{pre:'GABLE_ROOF',pts:[[0,t+r],[s*(Z+o),t-o*k],[s*(Z+o),t-o*k+th],[0,t+r+th]]});
  for(const s of[-1,1])put('IfcWall','bet',1,'p',s<0?[-X,-X+.35,t,t+r,-Z,Z]:[X-.35,X,t,t+r,-Z,Z],FC,'Gavl',{pre:'SOLIDWALL',pts:[[-Z,t],[Z,t],[0,t+r]]});
  box('IfcSlab','bet',1,-X+.35,X-.35,t,t+.2,-Z+.35,Z-.35,C.trae,'Loft',{pre:'ROOF'});}
}
