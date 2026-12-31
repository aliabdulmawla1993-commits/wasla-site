# Waslas egne figurer. Formerne er afstandsfelter (bløde klumper, der smelter sammen), folder og fuger er lagt i felterne,
# skyggen i folderne er regnet ud, og hver figur får knogler og bevægelser. Kør fx: python3 jonas.py  &&  node pak.mjs ud/jonas ud/jonas.glb
import numpy as np, json, time
from skimage.measure import marching_cubes
F=np.float32
def A(*v): return np.array(v,F)
def lg(v): return np.sqrt(np.einsum('...i,...i->...',v,v))
def enh(v): v=np.asarray(v,float); return v/np.linalg.norm(v)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def drej(ax,g):
    """matrix, der drejer g grader om aksen ax"""
    a=enh(ax); t=np.radians(g); K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]); return (np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K)
def ell(p,c,r,M=None):
    q=p-A(*c); q=q if M is None else q@M.astype(F); r=A(*r); k0=lg(q/r); k1=lg(q/(r*r)); return k0*(k0-1)/np.maximum(k1,1e-6)
def kap(p,a,b,r,r2=None):
    a=A(*a); d=A(*b)-a; h=np.clip(((p-a)@d)/float(d@d),0,1); q=p-a-h[...,None]*d; return lg(q)-(r if r2 is None else r+(r2-r)*h)
def boks(p,c,h,r=0.,M=None):
    q=p-A(*c); q=q if M is None else q@M.astype(F); q=np.abs(q)-A(*h)+r; return lg(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def cyl(p,c,r,h,k=.002,M=None,r2=None):
    """cylinder om y, halv højde h. r2 er radius i toppen"""
    q=p-A(*c); q=q if M is None else q@M.astype(F); R=r if r2 is None else r+(r2-r)*np.clip((q[...,1]+h)/(2*h),0,1); return smax(np.sqrt(q[...,0]**2+q[...,2]**2)-R,np.abs(q[...,1])-h,k)
def lin(h): h=h.lstrip('#'); c=np.array([int(h[i:i+2],16)/255 for i in(0,2,4)]); return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def stoej(p,f,fro=0):
    """blød støj -1..1"""
    r=np.random.default_rng(fro); s=0
    for i in range(5):
        k=r.normal(size=3); k=k/np.linalg.norm(k)*f*(.7+.6*r.random()); s=s+np.sin(p@k.astype(F)+r.random()*6.28)
    return s/3.2
def akse(a,b):
    """matrix med y langs a->b"""
    y=enh(np.array(b)-np.array(a)); h=np.array([1.,0,0]) if abs(y[0])<.8 else np.array([0,0,1.]); z=enh(np.cross(h,y)); x=np.cross(y,z); return np.stack([x,y,z],1)
def spline(P,n):
    P=[np.array(q,float) for q in P]; P=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]]; m=len(P)-3; u=[]
    for t in np.linspace(0,m,n):
        i=min(int(t),m-1); f=t-i; a,b,c,d=P[i:i+4]; u.append(.5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f*f+(-a+3*b-3*c+d)*f**3))
    return np.array(u)

class Figur:
    def __init__(s,navn): s.navn=navn; s.dele=[]; s.felter=[]; s.knogler=[]; s.klip=[]; s.t0=time.time()
    def knogle(s,n,far,p): s.knogler.append(dict(n=n,far=far,p=[float(x) for x in p])); return n
    def _vgt(s,v,p):
        """v: navn på knogle, eller funktion p -> {knogle: vægt}"""
        N=[k['n'] for k in s.knogler]; W=np.zeros((len(p),max(4,len(N))),F)
        if isinstance(v,str): W[:,N.index(v)]=1
        else:
            for k,w in v(p).items(): W[:,N.index(k)]+=np.maximum(w,0)
        W/=np.maximum(W.sum(1,keepdims=True),1e-6); J=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,J,1); w[w<.02]=0; w/=w.sum(1,keepdims=True); J[w==0]=0; return J.astype(np.uint8),w.astype(F)
    def felt(s,navn,f,lo,hi,h,farve,mat='glat',uv=None,vgt='hoved',fejl=.0007,ao=True,skub=1):
        """en form givet ved afstanden f(p). uv=(akse a->b, stoffets fliser i meter)"""
        ax=[np.arange(a,b+h,h,dtype=F) for a,b in zip(lo,hi)]; D=np.empty([len(a) for a in ax],F)
        for i in range(0,len(ax[0]),24): D[i:i+24]=f(np.stack(np.meshgrid(ax[0][i:i+24],ax[1],ax[2],indexing='ij'),-1))
        assert D.min()<0<D.max(),(navn,D.min(),D.max())
        P,T,_,_=marching_cubes(D,0,spacing=(h,)*3); P=(P+np.array(lo)).astype(F); e=.6*h; g=np.stack([f(P+A(*np.eye(3)[i]*e))-f(P-A(*np.eye(3)[i]*e)) for i in range(3)],-1); n=g/np.maximum(lg(g),1e-9)[...,None]
        if skub: P=P-n*np.clip(f(P),-h*.5,h*.5)[...,None]
        q=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); 
        if (np.einsum('ij,ij->i',q,n[T[:,0]])>0).mean()<.5: T=T[:,::-1]
        s._ind(navn,P,n,T,farve,mat,uv,vgt,fejl); 
        if ao: s.felter.append((f,A(*(np.array(lo)-.004)),A(*(np.array(hi)+.004))))
    def _ind(s,navn,P,n,T,farve,mat,uv,vgt,fejl,U=None):
        C=farve(P,n) if callable(farve) else np.broadcast_to(lin(farve) if isinstance(farve,str) else np.array(farve),P.shape); per=0
        if U is None:
            U=np.zeros((len(P),2),F)
            if isinstance(uv,str): U[:]=P[:,:2]/float(uv[2:])                  # 'xy.018': lige på
            elif uv is not None:
                a,b,fl=uv[:3]; M=akse(a,b); q=(P-A(*a))@M.astype(F); r=np.hypot(q[:,0],q[:,2]); q[:,1]-=r if len(uv)>3 else 0; r=np.median(r); per=max(1,round(2*np.pi*r/fl)); U[:,0]=np.arctan2(q[:,0],q[:,2])/(2*np.pi)*per; U[:,1]=-q[:,1]/fl
        J,W=s._vgt(vgt,P); s.dele.append(dict(navn=navn,mat=mat,P=P.astype(F),N=n.astype(F),T=T.astype(np.uint32),C=np.ascontiguousarray(C).astype(F),U=U.astype(F),J=J,W=W,per=float(per),fejl=float(fejl)))
    # ---- former givet ved punkter ----
    def flade(s,navn,G,farve,mat='glat',vgt='hoved',luk=(False,False),U=None,vend=False,fejl=0,N=None,per=0.):
        """gitter af punkter G[i,j]"""
        a,b=G.shape[:2]; G=G.astype(F); I=np.arange(a*b).reshape(a,b); 
        i0=I[:a if luk[0] else a-1,:b if luk[1] else b-1]; i1=np.roll(I,-1,0)[:i0.shape[0],:i0.shape[1]]; j1=np.roll(I,-1,1)[:i0.shape[0],:i0.shape[1]]; ij=np.roll(np.roll(I,-1,0),-1,1)[:i0.shape[0],:i0.shape[1]]
        T=np.concatenate([np.stack([i0,i1,ij],-1).reshape(-1,3),np.stack([i0,ij,j1],-1).reshape(-1,3)]); 
        if vend: T=T[:,::-1]
        P=G.reshape(-1,3); q=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); ok=lg(q)>1e-12; T=T[ok]; q=q[ok]
        if N is None:
            N=np.zeros_like(P); [np.add.at(N,T[:,k],q) for k in range(3)]
            # samme punkt flere steder (poler og lukkede kanter) skal have samme normal
            _,iv=np.unique(np.round(P*2e4).astype(np.int64),axis=0,return_inverse=True); iv=iv.ravel(); S=np.zeros((iv.max()+1,3)); np.add.at(S,iv,N); N=S[iv]; N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
        s._ind(navn,P,N.astype(F),T,farve,mat,None,vgt,fejl,None if U is None else U.reshape(-1,2)); s.dele[-1]['per']=float(per) if U is not None else 0.
    def roer(s,navn,L,r,farve,mat='glat',vgt='hoved',n=8,k=None,glat=True):
        L=np.array(L,float); L=spline(L,k or len(L)*4) if glat else L; m=len(L); R=np.broadcast_to(r,(m,)) if np.ndim(r)==0 else np.interp(np.linspace(0,1,m),np.linspace(0,1,len(r)),r)
        t=np.gradient(L,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True); u=np.cross(t[0],[0,1,0] if abs(t[0][1])<.9 else [1,0,0]); G=[]
        for i in range(m): u=u-t[i]*(u@t[i]); u=u/np.linalg.norm(u); v=np.cross(t[i],u); G.append([L[i]+R[i]*(np.cos(q)*u+np.sin(q)*v) for q in np.linspace(0,2*np.pi,n,endpoint=False)])
        G=np.array([[L[0]-t[0]*R[0]*.5]*n]+G+[[L[-1]+t[-1]*R[-1]*.5]*n]); U,per=s._rundt(np.r_[0,R,0],np.r_[0,np.cumsum(np.r_[R[0]*.5,np.linalg.norm(np.diff(L,axis=0),axis=1),R[-1]*.5])],n,mat); s.flade(navn,G,farve,mat,vgt,(False,True),vend=True,U=U,per=per)
    def omdr(s,navn,prof,c,M,farve,mat='glat',vgt='hoved',n=20,sk=(1,1)):
        """drejet form: prof er [(radius, højde)...] nedefra og op langs y i rammen M"""
        q=np.linspace(0,2*np.pi,n,endpoint=False); G=np.array([[(r*np.sin(a)*sk[0],y,r*np.cos(a)*sk[1]) for a in q] for r,y in prof]); G=G@np.asarray(M).T+np.array(c); U,per=s._rundt(np.array([r for r,y in prof]),np.array([y for r,y in prof]),n,mat); s.flade(navn,G,farve,mat,vgt,(False,True),vend=True,U=U,per=per)
    def _rundt(s,r,y,n,mat):
        """stoffets felter på en drejet form"""
        fl={'trae':.20,'stof':.022,'uld':.05}.get(mat)
        if not fl: return None,0.
        L=np.r_[0,np.cumsum(np.hypot(np.diff(r),np.diff(y)))]; per=max(1,round(2*np.pi*r.max()/fl)); return np.stack([np.broadcast_to((np.arange(n)/n*per)[None],(len(r),n)),np.broadcast_to((L/fl)[:,None],(len(r),n))],-1),per
    def ring(s,navn,c,R,r,M,farve,mat='metal',vgt='hoved',n=28,m=8,sk=(1,1)):
        a=np.linspace(0,2*np.pi,n,endpoint=False); b=np.linspace(0,2*np.pi,m,endpoint=False); G=np.array([[((R+r*np.cos(v))*np.cos(u)*sk[0],(R+r*np.cos(v))*np.sin(u)*sk[1],r*np.sin(v)) for v in b] for u in a])@np.asarray(M).T+np.array(c); U=np.stack(np.meshgrid(np.arange(n)*2*np.pi*R/n/.022,np.arange(m)*2*np.pi*r/m/.022,indexing='ij'),-1) if mat=='stof' else None; s.flade(navn,G,farve,mat,vgt,(True,True),U=U,per=0.)
    def kugle(s,navn,c,r,farve,mat='glat',vgt='hoved',n=14,sk=(1,1,1),M=np.eye(3)):
        t=np.linspace(0,np.pi,max(6,n//2+1)); U,per=s._rundt(np.sin(t)*r,-np.cos(t)*r,n,mat); s.flade(navn,np.array([[(np.sin(a)*np.sin(b)*r*sk[0],-np.cos(a)*r*sk[1],np.sin(a)*np.cos(b)*r*sk[2]) for b in np.linspace(0,2*np.pi,n,endpoint=False)] for a in t])@np.asarray(M).T+np.array(c),farve,mat,vgt,(False,True),vend=True,U=U,per=per)
    def alt(s,p,uden=()):
        d=np.full(p.shape[:-1],9.,F)
        for f,lo,hi in s.felter:
            u=lg(np.maximum(np.maximum(lo-p,p-hi),0)).astype(F); m=u<.09; d=np.where(m,d,np.minimum(d,u))
            if m.any(): d[m]=np.minimum(d[m],f(p[m]))
        return d
    def bagfra(s,x,y,z0=.5,frem=-1.,lag=None):
        """hvor rammer man figuren, når man går fra z0 mod kroppen? giver punkt og normal"""
        f=lag or s.alt; p=A(x,y,z0)[None]
        for _ in range(90):
            d=f(p); p=p+A(0,0,frem)*d[...,None]*.8
        e=.0015; n=np.array([(f(p+A(*np.eye(3)[i]*e))-f(p-A(*np.eye(3)[i]*e)))[0] for i in range(3)]); return p[0].astype(float),enh(n)
    def ram(s,p,d,lag=None):
        """første punkt på figuren fra p i retning d, og normalen dér"""
        f=lag or s.alt; p=A(*p)[None]; d=A(*enh(d))
        for _ in range(120): p=p+d*np.clip(f(p),-1,.2)[...,None]*.8
        e=.0012; return p[0].astype(float),enh([(f(p+A(*np.eye(3)[i]*e))-f(p-A(*np.eye(3)[i]*e)))[0] for i in range(3)])
    def skygge(s,styrke=1.):
        for d in s.dele:
            if d['mat']=='glas': continue
            P,n=d['P'],d['N']; o=0
            for t,w in((.006,.16),(.014,.22),(.032,.30),(.065,.32)): o=o+w*np.clip((t-s.alt(P+n*t))/t,0,1)
            himmel=.90+.10*n[:,1]; d['C']=(d['C']*((1-np.clip(o*1.05*styrke,0,.82))*himmel)[:,None]).astype(F)
    def gem(s,ud):
        b=bytearray(); ho=dict(navn=s.navn,knogler=s.knogler,klip=s.klip,dele=[])
        for d in s.dele:
            e=dict(navn=d['navn'],mat=d['mat'],nv=len(d['P']),nt=len(d['T']),per=d['per'],fejl=d['fejl'])
            for k in('P','N','C','U','J','W','T'):
                while len(b)%4: b.append(0)
                e[k]=len(b); b+=np.ascontiguousarray(d[k]).tobytes()
            ho['dele'].append(e)
        open(ud+'.bin','wb').write(b); json.dump(ho,open(ud+'.json','w')); print(s.navn,'dele',len(s.dele),'trekanter',sum(len(d['T']) for d in s.dele),f'{time.time()-s.t0:.0f} s')
# ---- bevægelser ----
def kv(ax,g): a=enh(ax); t=np.radians(g)/2; return np.array([*(a*np.sin(t)),np.cos(t)])
def kgang(a,b): x,y,z,w=a; X,Y,Z,W=b; return np.array([w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W,w*W-x*X-y*Y-z*Z])
def euler(x=0,y=0,z=0): return kgang(kgang(kv((0,1,0),y),kv((1,0,0),x)),kv((0,0,1),z))
def bue(a,b):
    """korteste drejning fra retning a til b"""
    a,b=enh(a),enh(b); c=np.cross(a,b); q=np.array([*c,1+a@b]); return q/np.linalg.norm(q)
def qv(q,v): u=q[:3]; return np.array(v)+2*np.cross(u,np.cross(u,v)+q[3]*np.array(v))
def konj(q): return np.array([-q[0],-q[1],-q[2],q[3]])
