# Publikum: seks mennesker set bagfra, så man kan mærke, hvordan det er at sidde i en fuld sal.   python3 publikum.py -> ud/folk_raa.json
# Formerne er bløde klumper, der smelter sammen (afstandsfelter), og de sidder som i stolen: forsiden mod -z.
import numpy as np, json
from skimage.measure import marching_cubes
def grid(lo,hi,s): return np.stack(np.meshgrid(*[np.arange(a,b+s,s) for a,b in zip(lo,hi)],indexing='ij'),-1)
def ell(p,c,r): c=np.array(c);r=np.array(r); q=(p-c)/r; k0=np.linalg.norm(q,axis=-1); k1=np.linalg.norm(q/r,axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
def kap(p,a,b,r,r2=None): a=np.array(a,float);b=np.array(b,float); h=np.clip(((p-a)@(b-a))/((b-a)@(b-a)),0,1); return np.linalg.norm(p-a-h[...,None]*(b-a),axis=-1)-(r if r2 is None else r+(r2-r)*h)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def net(f,p,s,lo):
    v,t,_,_=marching_cubes(f,0,spacing=(s,s,s)); v=v+np.array(lo); return v,t[:,::-1]
def krop(p,bred=1.,arm=1):
    t=ell(p,(0,.74,.13),(.185*bred,.33,.125)); t=smin(t,kap(p,(-.155*bred,.955,.125),(.155*bred,.955,.125),.075),.09); t=smin(t,ell(p,(0,.42,.02),(.20*bred,.13,.22)),.10)
    for s in(-1,1):
        t=smin(t,kap(p,(s*.205*bred,.945,.12),(s*.315,.69,.03),.058,.050),.05); t=smin(t,kap(p,(s*.315,.69,.03),(s*.41,.695,-.20) if arm else (s*.17,.60,-.24),.048,.036),.03); t=smin(t,kap(p,(s*.10,.42,-.05),(s*.14,.44,-.46),.085,.07),.06)
    return t
def hoved(p,y=0.):
    h=ell(p,(0,1.235+y,.060),(.076,.105,.096)); h=smin(h,ell(p,(0,1.185+y,.030),(.056,.070,.066)),.04); h=smin(h,kap(p,(0,.99,.115),(0,1.16+y,.075),.054),.03); h=smin(h,ell(p,(0,1.205+y,-.044),(.013,.020,.017)),.015)
    for s in(-1,1): h=smin(h,ell(p,(s*.078,1.215+y,.068),(.011,.030,.019)),.010)
    return h
def haar(p,art,y=0.):
    b=ell(p,(0,1.250+y,.070),(.088,.108,.106)); fri=.028-(p[...,2])-np.clip(p[...,1]-1.275-y,0,1)*1.9        # ansigtet er frit foran
    if art=='kort': return smax(smax(b,fri,.03),1.185+y-p[...,1]-(p[...,2]-.06)*.35,.02)
    if art=='krop': return smax(smax(ell(p,(0,1.243+y,.066),(.0825,.1045,.1015)),fri+.012,.02),1.19+y-p[...,1]-(p[...,2]-.06)*.4,.015)
    if art=='page': q=smin(b,ell(p,(0,1.165+y,.092),(.105,.105,.088)),.05); return smax(smax(q,fri,.03),1.075+y-p[...,1],.02)
    if art=='langt': q=smin(b,ell(p,(0,1.165+y,.100),(.102,.12,.080)),.05); q=smin(q,kap(p*np.array([1,1,1.]),(0,1.12+y,.135),(0,.86,.215),.078,.060),.05); return smax(q,fri,.03)
    if art=='knold': q=smax(smax(ell(p,(0,1.246+y,.068),(.0845,.105,.103)),fri,.03),1.17+y-p[...,1]-(p[...,2]-.06)*.45,.02); return smin(q,ell(p,(0,1.355+y,.115),(.044,.038,.044)),.012)
    if art=='hue': q=smax(ell(p,(0,1.265+y,.062),(.092,.112,.112)),1.245+y-p[...,1]-(p[...,2]-.06)*.25,.012); return smin(q,ell(p,(0,1.385+y,.070),(.030,.026,.030)),.015)
    if art=='toerklaede': q=smin(ell(p,(0,1.238+y,.070),(.095,.118,.113)),ell(p,(0,1.07+y,.095),(.115,.115,.105)),.09); q=smin(q,ell(p,(0,.955,.120),(.200,.070,.125)),.10); return smax(q,.012-p[...,2]-np.clip(np.abs(p[...,1]-1.215-y)-.075,0,1)*3.,.025)
FOLK=[('kort',1.06,0.02,1),('page',.92,-.02,1),('langt',.90,-.03,0),('knold',.93,-.01,1),('krop',1.10,.03,0),('toerklaede',.94,-.02,1),('hue',1.0,0.,1)]
ud=[]
for art,b,y,arm in FOLK:
    d=[]
    s=.017; lo=(-.50,.30,-.56); p=grid(lo,(.50,1.08,.30),s); v,t=net(krop(p,b,arm),p,s,lo); d.append((v,t,0))
    s=.0105; lo=(-.13,.98,-.10); p=grid(lo,(.13,1.42,.21),s); v,t=net(hoved(p,y),p,s,lo); d.append((v,t,1))
    if arm:
        for q in(-1,1): s=.012; lo=(q*.44-.08,.62,-.33); p=grid(lo,(q*.44+.08,.78,-.14),s); v,t=net(smin(ell(p,(q*.425,.700,-.235),(.036,.022,.055)),ell(p,(q*.43,.697,-.280),(.030,.016,.036)),.02),p,s,lo); d.append((v,t,1))
    s=.0105; lo=(-.25,.76,-.09); p=grid(lo,(.25,1.45,.32),s); v,t=net(haar(p,art,y),p,s,lo); d.append((v,t,2))
    V=[];T=[];K=[];o=0
    for v,t,k in d: V.append(v);T.append(t+o);K.append(np.full(len(v),k));o+=len(v)
    V=np.concatenate(V);T=np.concatenate(T);K=np.concatenate(K); f=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); N=np.zeros_like(V); [np.add.at(N,T[:,j],f) for j in range(3)]; N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    # udad?
    c=np.array([0,.9,.08]); 
    if ((V[K==1]-V[K==1].mean(0))*N[K==1]).sum(1).mean()<0: N=-N; T=T[:,::-1]
    ud.append(dict(navn=art,P=V.round(4).tolist(),N=N.round(3).tolist(),K=K.tolist(),T=T.tolist())); print(art,len(V),len(T))
json.dump(ud,open('ud/folk_raa.json','w'))
