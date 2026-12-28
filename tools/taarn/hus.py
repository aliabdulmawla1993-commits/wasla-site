# Vægge, gulve, lofter og glasfacade. Store flader får et lyskort (ø'er), resten får lys i punkterne.
import math, numpy as np
from kit import *
import kit, moebler as M
from moebler import h,HV,SO,BRZ,MSG,GRA,lys
from shapely.geometry import Polygon, box as sbox, LineString, MultiPolygon
from shapely.ops import unary_union
OE=[]        # øer i lyskortet: O,du,dv,n,b=(u0,v0,u1,v1),dens
VAEG=[]      # plan-omrids af vægge (til dæksel, gulve og gangkort)
DOERE=[]     # åbne skydedøre til altanen: (x,z,bredde)
KAPPE=[]     # det, der ses skåret over i dukkehuset
def oe(O,du,dv,pol,mat,tint=(1,1,1),dens=48,rot=0,lagn='ark',forsk=(0,0),n=None,mode='l'):
    O=np.array(O,float);du=np.array(du,float);dv=np.array(dv,float); n=np.cross(dv,du) if n is None else np.array(n,float)
    V,T=trek(pol)
    if len(T)==0: return
    P=O+V[:,:1]*du+V[:,1:]*dv; f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])@n; T=np.where((f<0)[:,None],T[:,::-1],T)
    c,s=math.cos(rot),math.sin(rot); U=(V@np.array([[c,-s],[s,c]]))/MAAL.get(mat,1)+np.array(forsk); b=pol.bounds
    OE.append(dict(O=O,du=du,dv=dv,n=n,b=b,dens=dens)); 
    with lag(lagn): return ud(P,np.tile(n,(len(P),1)),T,mat,tint,U=U,slags='l',isl=len(OE)-1,uv1=V-np.array(b[:2]),pol=pol)
def vaeg(a,b,t=.12,huller=(),A=('puds',HV),B=('puds',HV),hh=2.7,fod=True,kap=True,dens=48,enderA=(0,0)):
    """a->b i planen (x,z). A = siden mod +z (eller -x), B = den anden. huller: (art,midte langs væggen,bredde,[bund,top],{...})"""
    a=np.array(a,float);b=np.array(b,float);L=np.linalg.norm(b-a);d=(b-a)/L;n=np.array([-d[1],d[0]]); hl=[]
    for q in huller:
        art,c,w=q[:3]; y0,y1=(0,2.1) if art=='d' else (0,2.34) if art=='p' else q[3:5]; hl.append((art,c,w,y0,y1,q[-1] if isinstance(q[-1],dict) else {}))
    base=sbox(0,0,L,hh)
    for _,c,w,y0,y1,_k in hl: base=base.difference(sbox(c-w/2,y0,c+w/2,y1))
    for sg,(mat,tint) in ((1,A),(-1,B)):
        if mat is None: continue
        o=a+n*sg*t/2; du=np.array([d[0],0,d[1]])*sg; O=np.array([o[0],0,o[1]]) if sg>0 else np.array([o[0]+d[0]*L,0,o[1]+d[1]*L]); pol=base if sg>0 else Polygon()
        if sg<0: 
            pol=sbox(0,0,L,hh)
            for _,c,w,y0,y1,_k in hl: pol=pol.difference(sbox(L-c-w/2,y0,L-c+w/2,y1))
        oe(O,du,(0,1,0),pol,mat,tint,dens,n=(n[0]*sg,0,n[1]*sg),forsk=(rng.random(),0))
        if fod and mat=='puds':
            xs=[0]+sum([[c-w/2,c+w/2] for art,c,w,y0,y1,_k in sorted(hl,key=lambda q:q[1]) if y0==0],[])+[L]
            for i in range(0,len(xs),2):
                l=xs[i+1]-xs[i]
                if l>.12: 
                    m=(xs[i]+xs[i+1])/2; p=a+d*m+n*sg*(t/2+.006)
                    with ved(p[0],0,p[1],math.atan2(-d[1],d[0])): rkasse(l,.075,.012,0,0,0,'farve',HV,r=.003,seg=1,sub=.45,bund=False)
    for art,c,w,y0,y1,k in hl:   # lysninger, karme og dørblad
        p=a+d*c; ry=math.atan2(-d[1],d[0]); kt=k.get('karm',HV if art!='p' else (A[1] if A[0]=='puds' else HV))
        with ved(p[0],0,p[1],ry):
            tk=.022; tt=t+(.02 if art=='d' else .004)
            for s in (-1,1): rkasse(tk,y1-y0,tt,s*(w/2-tk/2),y0,0,'farve',kt,r=.002,seg=1,sub=.35,bund=False)
            rkasse(w,tk,tt,0,y1-tk,0,'farve',kt,r=.002,seg=1,sub=.35)
            if y0>0: rkasse(w+.02,.03,tt+.05,0,y0-.012,0,k.get('plade','eg'),(1,1,1) if k.get('plade','eg')!='farve' else HV,r=.004,seg=1,sub=.3)
            if art=='d':
                hs=k.get('haengsel',1); si=k.get('side',1); v=k.get('v',1.57); bl=k.get('blad',('farve',HV))
                if v is not None:
                    with ved(hs*(w/2-tk),0,si*(t/2)*.6,hs*si*v): 
                        rkasse(w-2*tk-.006,y1-tk-.012,.04,-hs*(w/2-tk),.008,0,bl[0],bl[1],r=.003,seg=1,sub=.4,korn='y')
                        for s in (-1,1): roer([(-hs*(w-.13),1.02,s*.02),(-hs*(w-.13),1.02,s*.06),(-hs*(w-.25),1.02,s*.06)],.008,6,'metal',MSG)
            if art=='v':
                for s in (-1,1): rkasse(.045,y1-y0-.04,.06,s*(w/2-.045),y0+.02,0,'metal',BRZ,r=.004,seg=1,sub=.5)
                for yy in (y0+.02,y1-.067): rkasse(w-.09,.045,.06,0,yy,0,'metal',BRZ,r=.004,seg=1,sub=.5)
                if w>1.3: rkasse(.045,y1-y0-.1,.06,0,y0+.05,0,'metal',BRZ,r=.004,seg=1,sub=.5)
                flade([(-w/2+.04,y0+.04,0),(w/2-.04,y0+.04,0),(w/2-.04,y1-.04,0),(-w/2+.04,y1-.04,0)],'glas',tosidet=1)
    q=LineString([a,b]).buffer(t/2,cap_style='flat'); VAEG.append((q,[ (LineString([a+d*(c-w/2),a+d*(c+w/2)]).buffer(t/2+.001,cap_style='flat')) for art,c,w,y0,y1,_k in hl if y0==0])); 
    if kap: KAPPE.append((LineString([a-d*0,b+d*0]).buffer(t/2,cap_style='square' if t>.001 else 'flat'),hh))
def fri(omrids):
    s=unary_union([q.difference(unary_union(hu)) if hu else q for q,hu in VAEG]); return omrids.difference(s.buffer(.0015))
def gulv(pol,mat,tint=(1,1,1),rot=0,y=0,dens=48,lagn='ark'): 
    for g in (pol.geoms if hasattr(pol,'geoms') else [pol]): 
        if g.area>.05: oe((0,y,0),(1,0,0),(0,0,1),g,mat,tint,dens,rot,lagn,n=(0,1,0))
def loft(pol,y=2.7,mat='puds',tint=HV,dens=30,lagn='loft'):
    for g in (pol.geoms if hasattr(pol,'geoms') else [pol]):
        if g.area>.05: oe((0,y,0),(1,0,0),(0,0,1),g,mat,tint,dens,0,lagn,n=(0,-1,0))
def kapper():
    """mørke snitflader på væggenes overside"""
    for hh in sorted({q[1] for q in KAPPE}):
        u=unary_union([q[0] for q in KAPPE if q[1]==hh]); V,T=trek(u); P=np.stack([V[:,0],np.full(len(V),hh+.004),V[:,1]],1); f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])[:,1]; T=np.where((f<0)[:,None],T[:,::-1],T); ud(P,np.tile([0,1,0.],(len(P),1)),T,'kappe',(1,1,1),slags='u')
def facade(pts,hh=2.7,modul=1.4,luk=False,skarp=None,sprosse=True,frost=None,aaben=()):
    """glasfacade langs en linje (x,z), udad = højre side af retningen"""
    pts=np.array(pts,float); d=np.diff(pts,axis=0); l=np.linalg.norm(d,axis=1); s=np.concatenate([[0],np.cumsum(l)]); L=s[-1]; n=max(1,round(L/modul)); 
    def pt(u): i=min(np.searchsorted(s,u,side='right')-1,len(l)-1); i=max(i,0); return pts[i]+d[i]*((u-s[i])/max(l[i],1e-9)),d[i]/max(l[i],1e-9)
    for i in range(n+1):
        if luk and i==n: break
        p,t=pt(min(L*i/n,L-1e-6)); 
        with ved(p[0],0,p[1],math.atan2(-t[1],t[0])): rkasse(.05,hh,.13,0,0,0,'metal',BRZ,r=.006,seg=1,sub=.6,bund=False)
    hul=set()
    for x in aaben:
        k=min(range(n),key=lambda i:(abs(pt(L*(i+.5)/n)[0][0]-x) if pt(L*(i+.5)/n)[1][0]<-.95 else 99)); p,t=pt(L*(k+.5)/n); hul.add(k); DOERE.append((p[0],p[1],L/n))
        q=p-t*(L/n)*.94; w=np.array([t[1],-t[0]])*.055
        with ved(q[0]+w[0],0,q[1]+w[1],math.atan2(-t[1],t[0])):    # den åbne rude er skubbet hen foran naboen
            for sg_ in (-1,1): rkasse(.04,hh-.1,.03,sg_*(L/n/2-.03),.045,0,'metal',BRZ,r=.004,seg=1,sub=.8)
            flade([(-L/n/2+.05,.06,0),(L/n/2-.05,.06,0),(L/n/2-.05,hh-.08,0),(-L/n/2+.05,hh-.08,0)],'glas',tosidet=1)
    # bundskinne, topskinne (kun når loftet er på) og glas
    P=[];U=[];k=max(2,int(L/.35)); us=sorted(set(np.concatenate([np.linspace(0,L,n+1),s]).round(5))); q=np.array([pt(min(u,L-1e-6))[0] for u in us]); tn=np.array([pt(min(u,L-1e-6))[1] for u in us]); nn=np.stack([tn[:,1],-tn[:,0]],1)
    def baand(y0,y1,off,mat,tint,ln=None,flad=False):
        a=q+nn*off; m=len(a); Pp=np.concatenate([np.stack([a[:,0],np.full(m,y0),a[:,1]],1),np.stack([a[:,0],np.full(m,y1),a[:,1]],1)]); N=np.concatenate([np.stack([nn[:,0],nn[:,0]*0,nn[:,1]],1)]*2)*(1 if off>=0 else -1); i=np.arange(m-1)
        if mat=='glas' and hul: i=np.array([j for j in i if int((us[j]+us[j+1])/2/(L/n)) not in hul])
        T=np.concatenate([np.stack([i,i+1,i+m],1),np.stack([i+1,i+m+1,i+m],1)]); f=np.cross(Pp[T[:,1]]-Pp[T[:,0]],Pp[T[:,2]]-Pp[T[:,0]]); w=(f*N[T[:,0]]).sum(1)<0; T[w]=T[w][:,::-1]; UU=np.stack([np.tile(np.array(us),2),np.repeat([y0,y1],m)],1); return ud(Pp,N,T,mat,tint,U=UU,**({'tosidet':1} if mat=='glas' else {}))
    def vandret(y,o0,o1,mat,tint):
        a=q+nn*o0;b=q+nn*o1;m=len(a); Pp=np.concatenate([np.stack([a[:,0],np.full(m,y),a[:,1]],1),np.stack([b[:,0],np.full(m,y),b[:,1]],1)]); i=np.arange(m-1);T=np.concatenate([np.stack([i,i+1,i+m],1),np.stack([i+1,i+m+1,i+m],1)]); f=np.cross(Pp[T[:,1]]-Pp[T[:,0]],Pp[T[:,2]]-Pp[T[:,0]])[:,1]; T[f<0]=T[f<0][:,::-1]; ud(Pp,np.tile([0,1,0.],(2*m,1)),T,mat,tint)
    baand(.0,.045,.05,'metal',BRZ);baand(.0,.045,-.05,'metal',BRZ);vandret(.045,-.05,.05,'metal',BRZ); baand(.045,hh,.0,'glas',(1,1,1))
    if frost: baand(.045,frost,-.012,'frost',(1,1,1))
    with lag('loft'): baand(hh-.07,hh,-.05,'metal',BRZ); baand(hh-.07,hh,.05,'metal',BRZ)
def nulstil(): 
    OBJ.clear();OE.clear();VAEG.clear();KAPPE.clear();DOERE.clear();kit.GLOED.clear()

import base64
def gangkort(omr,ude,ekstra=(),fri_=()):
    """10 cm gitter over, hvor man kan gå (1 = frit). omr = facadelinje, ude = altan/terrasse"""
    import cv2
    x0,z0,x1,z1=[math.floor(omr.union(ude).bounds[0]*10)/10-.1,math.floor(omr.union(ude).bounds[1]*10)/10-.1,math.ceil(omr.union(ude).bounds[2]*10)/10+.1,math.ceil(omr.union(ude).bounds[3]*10)/10+.1]; S=20; W=int(round((x1-x0)*10));H=int(round((z1-z0)*10)); m=np.zeros((H*2,W*2),np.uint8)
    def tegn(pol,v):
        for g in (pol.geoms if hasattr(pol,'geoms') else [pol]):
            if g.is_empty or g.geom_type!='Polygon': continue
            cv2.fillPoly(m,[np.round((np.array(g.exterior.coords)-[x0,z0])*S).astype(np.int32)],v)
            for i in g.interiors: cv2.fillPoly(m,[np.round((np.array(i.coords)-[x0,z0])*S).astype(np.int32)],1-v)
    u=ude.difference(omr.buffer(.06)); tegn(u,1); tegn(omr.buffer(-.06),1)
    for x,z,w in DOERE: tegn(sbox(x-w/2+.08,z-.2,x+w/2-.08,z+.2),1)
    sp=np.zeros_like(m)
    for o in kit.OBJ:
        if o['mat'] in('glas',) and o['lag']=='inv' and len(o['T'])<=4 or o['mat'] not in('glas','taeppe','lys','kappe','ild') and o['slags']=='v' and o['lag'] in('inv','ude'):
            P,T=o['P'],o['T']; y=P[T][:,:,1]; k=(y.max(1)>.12)&(y.min(1)<1.55); 
            if not k.any() or (P[:,1].max()<.13): continue
            t=np.round((P[T[k]][:,:,[0,2]]-[x0,z0])*S).astype(np.int32)
            for q in t: cv2.fillConvexPoly(sp,q,1); cv2.polylines(sp,[q],True,1)
    sp=cv2.dilate(sp,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9))); vg=np.zeros_like(m); mm=m; 
    for q,hu in VAEG: 
        r=q.difference(unary_union(hu)) if hu else q
        for g in (r.geoms if hasattr(r,'geoms') else [r]):
            if not g.is_empty: cv2.fillPoly(vg,[np.round((np.array(g.exterior.coords)-[x0,z0])*S).astype(np.int32)],1)
    vg=cv2.dilate(vg,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9))); m=((m>0)&(sp==0)&(vg==0)).astype(np.uint8)
    for r in fri_: m[int((r[1]-z0)*S):int((r[3]-z0)*S),int((r[0]-x0)*S):int((r[2]-x0)*S)]=1
    for r in ekstra: m[int((r[1]-z0)*S):int((r[3]-z0)*S),int((r[0]-x0)*S):int((r[2]-x0)*S)]=0
    k=m.reshape(H,2,W,2).min((1,3)); return dict(x=round(x0,2),z=round(z0,2),w=W,h=H,b=base64.b64encode(np.packbits(k.ravel()).tobytes()).decode()),k

def planrids(G):
    """rummenes omrids til plantegningen (x,z i cm)"""
    d={}
    for k,v in G.items():
        g=max(v.geoms,key=lambda q:q.area) if hasattr(v,'geoms') else v; g=Polygon(g.exterior).simplify(.03); d[k]=[[int(round(a*100)),int(round(b*100))] for a,b in list(g.exterior.coords)[:-1]]
    return d
