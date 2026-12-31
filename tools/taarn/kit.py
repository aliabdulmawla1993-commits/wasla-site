# Byggeklodser til boligerne: alt i meter, x = langs havet, z = mod havet, y = op.
import numpy as np, math, contextlib
rng=np.random.default_rng(7)
OBJ=[]            # færdige stykker: dict(P,N,U,T,mat,tint,lag,slags,isl)
_st=[np.eye(4)]   # placering
GLOED=[]          # lamper, der skal have et blødt skær: x,y,z,størrelse,art
LAG='inv'         # aktuelt lag: inv(entar), ark, loft, ude
@contextlib.contextmanager
def ved(x=0,y=0,z=0,ry=0,rx=0,rz=0,s=1,sx=1):
    c,k=math.cos(ry),math.sin(ry); R=np.array([[c,0,k],[0,1,0],[-k,0,c]])
    if rx: c,k=math.cos(rx),math.sin(rx); R=R@np.array([[1,0,0],[0,c,-k],[0,k,c]])
    if rz: c,k=math.cos(rz),math.sin(rz); R=R@np.array([[c,-k,0],[k,c,0],[0,0,1]])
    m=np.eye(4); m[:3,:3]=R@np.diag([s*sx,s,s]); m[:3,3]=(x,y,z); _st.append(_st[-1]@m)
    try: yield
    finally: _st.pop()
@contextlib.contextmanager
def lag(n):
    global LAG; o=LAG; LAG=n
    try: yield
    finally: LAG=o
def kasse_uv(P,N,maal,korn,off):
    a=np.abs(N); d=a.argmax(1); g='xyz'.index(korn); U=np.zeros((len(P),2))
    for k in range(3):
        i=[q for q in range(3) if q!=k]
        if g in i: u=g; v=i[0] if i[1]==g else i[1]
        else: u,v=i
        m=d==k; U[m,0]=P[m,u]; U[m,1]=P[m,v]
    return U/maal+off
MAAL={}           # materiale -> hvor mange meter én gentagelse fylder (sættes i materialer.py)
def ud(P,N,T,mat,tint=(1,1,1),U=None,korn='x',slags='v',**k):
    P=np.asarray(P,float); N=np.asarray(N,float); T=np.asarray(T,int)
    if len(T)==0: return
    if U is None: U=kasse_uv(P,N,MAAL.get(mat,1.),korn,rng.random(2)*7)
    M=_st[-1]; P2=P@M[:3,:3].T+M[:3,3]; A=np.linalg.inv(M[:3,:3]).T; N2=N@A.T; N2/=np.maximum(np.linalg.norm(N2,axis=1,keepdims=True),1e-9)
    if np.linalg.det(M[:3,:3])<0: T=T[:,::-1]
    o=dict(P=P2,N=N2,U=np.asarray(U,float),T=T,mat=mat,tint=tuple(tint),lag=LAG,slags=slags); o.update(k); OBJ.append(o); return o
def _net(nu,nv,o=0,flip=False):
    i=np.arange((nu-1)*(nv-1)); a=i//(nv-1)*nv+i%(nv-1); q=np.stack([a,a+1,a+nv+1,a,a+nv+1,a+nv],1).reshape(-1,3)+o
    return q[:,::-1] if flip else q
def _akse(h,r,seg,sub):
    """punkter langs en kant fra -h til h med afrunding r og højst sub mellem punkterne"""
    a=np.linspace(0,math.pi/4,seg+1); e=r*np.tan(a)                    # 0..r
    inn=h-r; mid=[]; 
    if inn>1e-6:
        n=max(1,int(math.ceil(2*inn/sub))); mid=list(np.linspace(-inn,inn,n+1)[1:-1])
    return np.array(list(-inn-e[::-1])+mid+list(inn+e))
def rkasse(w,h,d,x=0,y=0,z=0,mat='farve',tint=(1,1,1),r=.012,seg=2,sub=.3,korn='x',bund=True,pust=0,**k):
    """afrundet kasse; y er undersiden. pust = hvor meget toppen buler (puder)"""
    H=np.array([w,h,d])/2; r=min(r,H.min()*.98); P=[];N=[];T=[];o=0
    for ax in range(3):
        u,v=[(1,2),(2,0),(0,1)][ax]; au=_akse(H[u],r,seg,sub); av=_akse(H[v],r,seg,sub)
        for sg in (1,-1):
            if ax==1 and sg<0 and not bund: continue
            G=np.zeros((len(au)*len(av),3)); G[:,u]=np.repeat(au,len(av)); G[:,v]=np.tile(av,len(au)); G[:,ax]=sg*H[ax]
            I=np.clip(G,-(H-r),H-r); n=G-I; n/=np.linalg.norm(n,axis=1,keepdims=True); q=I+n*r
            P.append(q);N.append(n);T.append(_net(len(au),len(av),o,flip=sg>0)); o+=len(q)
    P=np.concatenate(P);N=np.concatenate(N);T=np.concatenate(T)
    if pust:
        fx=np.clip(1-(P[:,0]/H[0])**2,0,1); fz=np.clip(1-(P[:,2]/H[2])**2,0,1); b=(fx*fz)**.6
        P[:,1]+=np.sign(P[:,1])*b*pust; P[:,0]*=1+.0*b
        N=glat(P,T,N)
    P=P+np.array([x,y+h/2,z]); return ud(P,N,T,mat,tint,korn=korn,**k)
def glat(P,T,N0=None,grad=60):
    """bløde normaler ud fra fladerne; punkter samme sted deles, hvis vinklen er lille"""
    a=P[T[:,1]]-P[T[:,0]];b=P[T[:,2]]-P[T[:,0]];f=np.cross(a,b); key=np.round(P*4000).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.reshape(-1)
    acc=np.zeros((inv.max()+1,3)); 
    for c in range(3): np.add.at(acc,inv[T[:,c]],f)
    N=acc[inv]; N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
    if N0 is not None:
        s=(N*N0).sum(1)<0
        if s.mean()>.5: N=-N
        bad=(N*N0).sum(1)<math.cos(math.radians(grad)); N[bad]=N0[bad]
    return N
def drej(prof,n=24,mat='farve',tint=(1,1,1),x=0,y=0,z=0,a0=0,a1=2*math.pi,korn='y',skarp=35,**k):
    """drejet form ud fra profil [(r,y),...] nedefra og op"""
    prof=np.array(prof,float); m=len(prof); full=abs(a1-a0-2*math.pi)<1e-6; an=np.linspace(a0,a1,n+1); P=[];N=[];T=[];o=0
    # del profilen ved skarpe knæk
    sg=prof[1:]-prof[:-1]; ln=np.maximum(np.linalg.norm(sg,axis=1),1e-9); t=sg/ln[:,None]; nn=np.stack([t[:,1],-t[:,0]],1)
    run=[[0]]
    for i in range(1,m-1):
        if (t[i-1]*t[i]).sum()<math.cos(math.radians(skarp)): run[-1].append(i); run.append([i])
    run[-1].append(m-1)
    for a,b in run:
        idx=np.arange(a,b+1); nv=[]
        for i in idx:
            q=np.zeros(2)
            if i>a: q+=nn[i-1]
            if i<b: q+=nn[i]
            nv.append(q/max(np.linalg.norm(q),1e-9))
        nv=np.array(nv); R=prof[idx]
        p=np.stack([np.outer(np.cos(an),R[:,0]),np.tile(R[:,1],(n+1,1)),np.outer(np.sin(an),R[:,0])],2).reshape(-1,3)
        q=np.stack([np.outer(np.cos(an),nv[:,0]),np.tile(nv[:,1],(n+1,1)),np.outer(np.sin(an),nv[:,0])],2).reshape(-1,3)
        T.append(_net(n+1,len(idx),o)); P.append(p);N.append(q);o+=len(p)
    P=np.concatenate(P);N=np.concatenate(N);T=np.concatenate(T); a=P[T[:,0]];ar=np.linalg.norm(np.cross(P[T[:,1]]-a,P[T[:,2]]-a),axis=1); T=T[ar>1e-9]
    # vend så fladerne peger samme vej som normalerne
    f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); s=(f*N[T[:,0]]).sum(1)<0; T[s]=T[s][:,::-1]
    return ud(P+np.array([x,y,z]),N,T,mat,tint,korn=korn,**k)
def cyl(r,h,x=0,y=0,z=0,mat='farve',tint=(1,1,1),r2=None,n=20,b=.004,bund=True,ringe=1,**k):
    r2=r if r2 is None else r2; b=min(b,h*.3,r*.5,max(r2*.5,1e-4)); p=[]
    if bund: p+=[(0,0),(r-b,0)]
    p+=[(r,b)]+[(r+(r2-r)*q,b+(h-2*b)*q) for q in np.linspace(0,1,ringe+1)[1:-1]]+[(r2,h-b),(r2-b,h)]
    rr=np.linspace(r2-b,0,max(2,int(r2/.25)+2)); p+=[(q,h) for q in rr[1:]]
    return drej(p,n,mat,tint,x,y,z,**k)
def roer(pts,r=.01,n=8,mat='metal',tint=(1,1,1),luk=False,**k):
    pts=np.asarray(pts,float); m=len(pts); t=np.gradient(pts,axis=0) if not luk else np.roll(pts,-1,0)-np.roll(pts,1,0); t/=np.maximum(np.linalg.norm(t,axis=1,keepdims=True),1e-9)
    u=np.array([0,1,0.]) if abs(t[0][1])<.9 else np.array([1,0,0.]); P=[];N=[]
    for i in range(m):
        u=u-t[i]*(u@t[i]); u/=max(np.linalg.norm(u),1e-9); v=np.cross(t[i],u)
        for a in np.linspace(0,2*math.pi,n+1): q=u*math.cos(a)+v*math.sin(a); P.append(pts[i]+q*r);N.append(q)
    T=_net(m,n+1)
    if luk: T=np.concatenate([T,np.stack([np.arange(n)+(m-1)*(n+1),np.arange(n)+1+(m-1)*(n+1),np.arange(n)+1,np.arange(n)+(m-1)*(n+1),np.arange(n)+1,np.arange(n)],1).reshape(-1,3)])
    P=np.array(P);N=np.array(N); f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); s=(f*N[T[:,0]]).sum(1)<0; T[s]=T[s][:,::-1]
    return ud(P,N,T,mat,tint,**k)
def bue(cx,cz,r,a0,a1,n): 
    a=np.linspace(a0,a1,n+1); return np.stack([cx+np.cos(a)*r,cz+np.sin(a)*r],1)
def rrekt(x0,z0,x1,z1,r,n=10):
    """rektangel med runde hjørner, mod uret set oppefra (x,z)"""
    if np.isscalar(r): r=[r]*4
    H=math.pi/2; q=[]
    for (cx,cz,rr,a) in [(x1,z1,r[0],0),(x0,z1,r[1],H),(x0,z0,r[2],2*H),(x1,z0,r[3],3*H)]:
        sx=-1 if cx==x1 else 1; sz=-1 if cz==z1 else 1
        q.append(bue(cx+sx*rr,cz+sz*rr,rr,a,a+H,n if rr>.01 else 0) if rr>.01 else np.array([[cx,cz]]))
    return np.concatenate(q)
import mapbox_earcut as ec
from shapely.geometry import Polygon, box as sbox, LineString, Point
from shapely.ops import unary_union
def trek(pol):
    """trekanter for en shapely-flade (med huller)"""
    out=[];V=[];o=0
    for g in (pol.geoms if hasattr(pol,'geoms') else [pol]):
        if g.geom_type!='Polygon' or g.area<1e-6: continue
        rings=[np.array(g.exterior.coords)[:-1]]+[np.array(i.coords)[:-1] for i in g.interiors]
        v=np.concatenate(rings); e=np.cumsum([len(r) for r in rings]).astype(np.uint32); t=ec.triangulate_float64(v,e).reshape(-1,3).astype(int)
        V.append(v);out.append(t+o);o+=len(v)
    if not V: return np.zeros((0,2)),np.zeros((0,3),int)
    return np.concatenate(V),np.concatenate(out)
def gitter(pol,s):
    """deler en flade i små felter, så lyset kan gemmes i punkterne"""
    x0,z0,x1,z1=pol.bounds; nx=max(1,math.ceil((x1-x0)/s)); nz=max(1,math.ceil((z1-z0)/s)); V=[];T=[];o=0
    for i in range(nx):
        for j in range(nz):
            c=pol.intersection(sbox(x0+(x1-x0)*i/nx,z0+(z1-z0)*j/nz,x0+(x1-x0)*(i+1)/nx,z0+(z1-z0)*(j+1)/nz))
            v,t=trek(c)
            if len(t): V.append(v);T.append(t+o);o+=len(v)
    V=np.concatenate(V);T=np.concatenate(T); k=np.round(V*5000).astype(np.int64); _,f,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); return V[f],inv.reshape(-1)[T]
def plade(pol,y0,y1,mat='farve',tint=(1,1,1),r=.006,sub=.35,bund=True,korn='x',begge=False,**k):
    """udskåret plade (bordplade, tæppe, hylde) med let brudt kant"""
    if not hasattr(pol,'exterior'): pol=Polygon(pol)
    inn=pol.buffer(-r) if r>0 else pol; V,T=gitter(inn,sub); n=len(V)
    P=[np.stack([V[:,0],np.full(n,y1),V[:,1]],1)];N=[np.tile([0,1,0.],(n,1))]; f=np.cross(np.append(V[T[:,1]]-V[T[:,0]],np.zeros((len(T),1)),1),np.append(V[T[:,2]]-V[T[:,0]],np.zeros((len(T),1)),1))[:,2]; Tt=np.where((f>0)[:,None],T[:,::-1],T); TT=[Tt];o=n
    if bund: P.append(np.stack([V[:,0],np.full(n,y0),V[:,1]],1));N.append(np.tile([0,-1,0.],(n,1)));TT.append(Tt[:,::-1]+o);o+=n
    for nr,R in enumerate([pol.exterior]+list(pol.interiors)):
        c=np.array(R.coords); 
        if Polygon(c).exterior.is_ccw is False: c=c[::-1]
        hul=nr>0
        L=np.linalg.norm(np.diff(c,axis=0),axis=1); q=[c[0]]
        for a,b,l in zip(c[:-1],c[1:],L):
            m=max(1,math.ceil(l/sub)); q+=[a+(b-a)*i/m for i in range(1,m+1)]
        c=np.array(q); d=np.diff(c,axis=0); d/=np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-9); nf=np.stack([d[:,1],-d[:,0]],1)*(-1 if hul else 1)
        na=np.concatenate([nf[-1:],nf]);nb=np.concatenate([nf,nf[:1]]); nv=na+nb; nv/=np.maximum(np.linalg.norm(nv,axis=1,keepdims=True),1e-9); knaek=(na*nb).sum(1)<.8
        lv=([(y0,r)] if begge and r>0 else [])+([(y0+r,0),(y1-r,0),(y1,r)] if r>0 else [(y0,0),(y1,0)])      # begge: også brudt kant forneden (figurer, der står op)
        for i in range(len(c)-1):
            n0=nf[i] if knaek[i] else nv[i]; n1=nf[i] if knaek[i+1] else nv[i+1]; pp=[];nn=[]
            for j,(yy,ind) in enumerate(lv):
                up=(-.75 if begge and j==0 else .75) if ind>0 else 0
                for pt,no,nm in ((c[i],n0,nv[i]),(c[i+1],n1,nv[i+1])): pp.append([pt[0]-nm[0]*ind,yy,pt[1]-nm[1]*ind]); w=np.array([no[0],up,no[1]]); nn.append(w/np.linalg.norm(w))
            t=[]
            for j in range(len(lv)-1): a=2*j; t+=[[a,a+2,a+1],[a+1,a+2,a+3]]
            t=np.array(t); pp=np.array(pp);nn=np.array(nn); ff=np.cross(pp[t[:,1]]-pp[t[:,0]],pp[t[:,2]]-pp[t[:,0]]); s=(ff*nn[t[:,0]]).sum(1)<0; t[s]=t[s][:,::-1]
            P.append(pp);N.append(nn);TT.append(t+o);o+=len(pp)
    return ud(np.concatenate(P),np.concatenate(N),np.concatenate(TT),mat,tint,korn=korn,**k)
def flade(P4,mat,tint=(1,1,1),nu=1,nv=1,uv=None,**k):
    """firkant (4 hjørner mod uret set forfra)"""
    a,b,c,d=[np.array(q,float) for q in P4]; u=np.linspace(0,1,nu+1);v=np.linspace(0,1,nv+1); U,V=np.meshgrid(u,v,indexing='ij'); U=U.ravel();V=V.ravel()
    P=(a[None]*(1-U)[:,None]+b[None]*U[:,None])*(1-V)[:,None]+(d[None]*(1-U)[:,None]+c[None]*U[:,None])*V[:,None]; n=np.cross(b-a,d-a); n/=np.linalg.norm(n); T=_net(nu+1,nv+1); f=np.cross(P[T[0,1]]-P[T[0,0]],P[T[0,2]]-P[T[0,0]])@n
    if f<0: T=T[:,::-1]
    uvv=None
    if uv is not None: uvv=np.stack([uv[0]+(uv[2]-uv[0])*U,uv[1]+(uv[3]-uv[1])*V],1)
    return ud(P,np.tile(n,(len(P),1)),T,mat,tint,U=uvv,**k)

MAAL.update({"puds":2.5,"sildeben":1.8,"sildeben-moerk":1.8,"travertin":2.4,"terrazzo":1.2,"fliser":.8,"groensten":2.0,"marmor":2.0,"eg":1.0,"valnoed":1.2,"deck":2.24,"linned":.3,"boucle":.4,"taeppe":.5,"gardin":.3})

def gloed(x,y,z,s,art=0): p=_st[-1]@np.array([x,y,z,1.]); GLOED.append([round(float(p[0]),2),round(float(p[1]),2),round(float(p[2]),2),s,art])
