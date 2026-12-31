# Møbler og inventar. Hvert møbel står i (0,0) med front mod +z; placeres med ved(x,y,z,ry).
import math, numpy as np
from kit import *
from kit import _net
import kit
R=np.random.default_rng(23)
def h(s): s=s.lstrip('#'); c=[int(s[i:i+2],16)/255 for i in (0,2,4)]; return tuple(((q+.055)/1.055)**2.4 if q>.04045 else q/12.92 for q in c)   # sRGB -> lineær
HV=h('#f4f0e8');SO=h('#1d1c1b');BRZ=h('#5a4636');MSG=h('#b98f55');GRA=h('#8b8780')
# lamper: farve i materialet 'lys' er udstråling (W-agtig skala), bruges både af lysbageren og på siden
VARM=np.array([1.0,.70,.42])
def lys(st): return tuple(VARM*st)
def rb(w,hh,d,x=0,y=0,z=0,mat='farve',tint=HV,**k): return rkasse(w,hh,d,x,y,z,mat,tint,**k)
def pude(w,hh,d,x=0,y=0,z=0,mat='linned',tint=HV,ry=0,rx=0,rz=0,pust=.035,sub=.11):
    with ved(x,y,z,ry,rx,rz): return rkasse(w,hh,d,0,0,0,mat,tint,r=min(hh,w,d)*.42,seg=2,sub=sub,pust=pust)
def pyntepude(x,y,z,ry=0,tint=HV,mat='linned',s=.45,rx=-.25):
    with ved(x,y,z,ry): 
        with ved(0,s*.5,0,0,rx+math.pi/2): return rkasse(s,.13,s,0,-.065,0,mat,tint,r=.03,seg=1,sub=.09,pust=.05)
def sofa(w=2.6,d=.98,tint=HV,mat='linned',chaise=0,arm=.2,puder=(),n=None,ben=True):
    """chaise: +1 = højre, -1 = venstre (set forfra)"""
    n=n or max(2,round((w-2*arm)/.85)); iw=w-2*arm; m=iw/n
    rb(w-.04,.17,d-.04,0,.11,0,mat,tint,r=.03,sub=.25)
    for i in range(n):
        x=-iw/2+m*(i+.5); cd=d-.24; dz=.12
        if chaise and i==(n-1 if chaise>0 else 0): cd+=.72;dz+=.36; rb(m+arm-.02,.17,.74,x+chaise*arm/2,.11,d/2+.34,mat,tint,r=.03,sub=.25)
        pude(m-.008,.2,cd,x,.27,dz,mat,tint,pust=.022,sub=.13)
        with ved(x,.43,-d/2+.29,0,-.2): rkasse(m-.02,.44,.2,0,0,0,mat,tint,r=.085,seg=2,sub=.12)
    rb(w,.5,.2,0,.2,-d/2+.1,mat,tint,r=.07,sub=.14)
    for s in (-1,1): rb(arm,.46,d,s*(w/2-arm/2),.13,0,mat,tint,r=.07,sub=.14)
    if ben:
        for s in (-1,1):
            for t in (-1,1): cyl(.018,.13,s*(w/2-.14),0,t*(d/2-.12),'metal',BRZ,n=8)
    for x,t,ma in puder: pyntepude(x,.44,-d/2+.42,R.uniform(-.25,.25),t,ma)
def buepude(prof,a0,a1,k,mat,tint,R=.07):
    """pude i en bue med runde ender. prof er et lukket tværsnit (r,y)"""
    pr=np.array(prof,float); c=(pr.min(0)+pr.max(0))/2; rm=c[0]; da=R/rm; e=[(0,.60),(.12,.78),(.35,.91),(.68,.985),(1,1)]; an=[a0+da*u for u,_ in e]+list(np.linspace(a0+da,a1-da,k+1)[1:-1])+[a1-da*u for u,_ in e[::-1]]; sk=[q for _,q in e]+[1]*(k-1)+[q for _,q in e[::-1]]; m=len(pr); n=len(an); P=[];T=[]
    for a,q in zip(an,sk): P+=[[math.cos(a)*x_,y_,math.sin(a)*x_] for x_,y_ in c+(pr-c)*q]
    for i in range(n-1):
        for j in range(m): a=i*m+j;b=i*m+(j+1)%m; T+=[[a,b,b+m],[a,b+m,a+m]]
    for i in (0,n-1): o=len(P); P.append([math.cos(an[i])*c[0],c[1],math.sin(an[i])*c[0]]); T+=[[o,i*m+j,i*m+(j+1)%m] for j in range(m)]
    P=np.array(P);T=np.array(T); q=P[T].mean(1); w=np.mod(np.arctan2(q[:,2],q[:,0])-a0,2*math.pi); w=np.where(w>math.pi+(a1-a0)/2,w-2*math.pi,w); w=np.clip(w,da,a1-a0-da)+a0; ce=np.stack([np.cos(w)*c[0],np.full(len(w),c[1]),np.sin(w)*c[0]],1); f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); vd=(f*(q-ce)).sum(1)<0; T[vd]=T[vd][:,::-1]; return ud(P,glat(P,T),T,mat,tint)
def baenkesofa_rund(r=1.5,a0=0,a1=math.pi,tint=HV,mat='boucle'):
    """rund sofa: siddepude og ryg som buer (tværsnit gås mod uret: ud, op, ind, ned)"""
    n=max(8,int((a1-a0)/.13)); m=max(3,round((a1-a0)*r/.95)); da=(a1-a0)/m
    drej([(r-.2,.05),(r-.2,.24),(r-.95,.24),(r-.95,.05)],n,mat,tint,0,.03,0,a0,a1)
    for i in range(m):
        b0,b1=a0+da*i+.0008,a0+da*(i+1)-.0008; k=max(4,n//m+2)
        buepude([(r-.2,.27),(r-.19,.35),(r-.2,.43),(r-.26,.468),(r-.42,.476),(r-.58,.478),(r-.74,.474),(r-.86,.462),(r-.94,.425),(r-.965,.36),(r-.945,.295),(r-.90,.27),(r-.55,.262)],b0,b1,k,mat,tint)
        buepude([(r-.14,.45),(r-.12,.57),(r-.12,.69),(r-.145,.765),(r-.20,.80),(r-.26,.795),(r-.315,.75),(r-.345,.67),(r-.355,.57),(r-.335,.47),(r-.24,.44)],b0,b1,k,mat,tint)
    drej([(r,.05),(r+.02,.4),(r+.01,.64),(r-.03,.7),(r-.1,.71),(r-.15,.66),(r-.15,.3)],n,mat,tint,0,0,0,a0,a1,skarp=80)
    for a in (a0,a1): 
        with ved(math.cos(a)*(r-.47),0,math.sin(a)*(r-.47),-a): rkasse(1.0,.6,.17,0,.05,0,mat,tint,r=.07,sub=.13)
def laenestol(tint=HV,mat='boucle'):
    a=math.radians(38); drej([(.30,.0),(.36,.06),(.38,.3),(.375,.62),(.34,.7),(.28,.7),(.24,.62),(.235,.36)],22,mat,tint,0,.06,0,math.pi/2+a,math.pi*2.5-a,skarp=80)
    pude(.52,.2,.56,0,.24,.05,mat,tint,pust=.03,sub=.09); cyl(.27,.06,0,0,0,'valnoed',(1,1,1),n=20)
    for s in (-1,1): 
        aa=math.pi/2+s*a
        with ved(math.cos(aa)*.305,.06,math.sin(aa)*.305,-aa): rkasse(.15,.66,.05,0,0,0,mat,tint,r=.024,sub=.15)
def stol(tint=HV,mat='linned',ben='eg',bt=(1,1,1)):
    pude(.46,.08,.45,0,.42,.01,mat,tint,pust=.012,sub=.12); rb(.44,.03,.43,0,.395,.01,ben,bt,r=.01,sub=.3)
    for s in (-1,1):
        roer([(s*.2,.40,.19),(s*.225,0,.215)],.0155,7,ben,bt); roer([(s*.19,.40,-.18),(s*.215,.0,-.235)],.0155,7,ben,bt); roer([(s*.19,.40,-.18),(s*.2,.62,-.215),(s*.19,.74,-.235)],.014,7,ben,bt)
    a=math.radians(52); drej([(.262,.0),(.268,.08),(.262,.2),(.24,.2),(.236,.1),(.24,.0),(.262,.0)],14,mat,tint,0,.60,.02,math.pi*1.5-a,math.pi*1.5+a,skarp=70)
def barstol(tint=HV,mat='linned',hh=.66):
    cyl(.175,.06,0,hh-.05,0,mat,tint,n=18,b=.022); 
    for i in range(4): a=math.pi/4+i*math.pi/2; roer([(math.cos(a)*.11,hh-.05,math.sin(a)*.11),(math.cos(a)*.2,0,math.sin(a)*.2)],.011,7,'metal',BRZ)
    roer([(math.cos(q)*.165,.24,math.sin(q)*.165) for q in np.linspace(0,2*math.pi,17)],.008,6,'metal',BRZ)
    a=math.radians(60); drej([(.18,0),(.185,.13),(.165,.13),(.16,0),(.18,0)],10,mat,tint,0,hh+.06,0,math.pi*1.5-a,math.pi*1.5+a,skarp=70)
def spisebord(w=2.2,d=.98,mat='valnoed',tint=(1,1,1),rund=.45):
    plade(rrekt(-w/2,-d/2,w/2,d/2,min(rund,d/2-.01),8),.71,.745,mat,tint,r=.01,sub=.22)
    for s in (-1,1): plade(rrekt(s*w*.29-.05,-d*.27,s*w*.29+.05,d*.27,.049,4),0,.71,mat,tint,r=0,sub=.3,bund=False,korn='y')
def rundbord(r=.6,hh=.745,mat='eg',tint=(1,1,1),fod='eg'):
    cyl(r,.032,0,hh-.032,0,mat,tint,n=36,b=.01); drej([(.26,0),(.25,.03),(.09,.12),(.06,.3),(.06,.5),(.12,hh-.032)],20,fod,tint,skarp=80)
def sofabord(r=.45,hh=.36,mat='travertin',tint=(1,1,1),fod=None):
    cyl(r,.05,0,hh-.05,0,mat,tint,n=32,b=.012); cyl(r*.55,hh-.05,0,0,0,fod or mat,tint,n=26,bund=False,ringe=2)
def taeppe(w,d,tint=HV,kant=None,rund=0,striber=None,mat='taeppe'):
    p=rrekt(-w/2,-d/2,w/2,d/2,rund if rund else .02,12 if rund else 2); plade(p,.0,.012,mat,tint,r=.004,sub=.3,bund=False)
    if kant is not None:
        g=Polygon(p); plade(g.buffer(-.10).difference(g.buffer(-.16)),.0115,.0145,mat,kant,r=0,sub=.4,bund=False)
    if striber:
        for z,b,t in striber: plade(sbox(-w/2+.05,z-b/2,w/2-.05,z+b/2),.0115,.0145,mat,t,r=0,sub=.4,bund=False)
def gulvlampe(hh=1.55,st=9):
    cyl(.14,.02,0,0,0,'metal',BRZ,n=24); roer([(0,.02,0),(0,hh-.12,0)],.009,7,'metal',BRZ); skaerm(0,hh-.2,0,.2,.26,.16,st)
def skaerm(x,y,z,r,hh,r2,st=8):
    n=24; drej([(r,0),(r2,hh)],n,'skaerm',tuple(np.array(HV)*.95),x,y,z,lysi=tuple(VARM*st*.12)); kugle(.045,x,y+hh*.45,z,'lys',lys(st*2.2),8); gloed(x,y+hh*.4,z,r*4.2)
def kugle(r,x=0,y=0,z=0,mat='farve',tint=HV,n=16,**k): a=np.linspace(-math.pi/2,math.pi/2,n//2+1); return drej([(max(0,math.cos(q)*r),math.sin(q)*r) for q in a],n,mat,tint,x,y,z,skarp=80,**k)
def bordlampe(st=6,tint=HV):
    drej([(.07,0),(.075,.02),(.03,.06),(.05,.14),(.06,.2),(.03,.27),(.012,.3)],18,'blank',tint,skarp=80); skaerm(0,.27,0,.13,.17,.09,st)
def pendel(y,slags='kugle',r=.16,st=9,top=2.7,tint=SO):
    if top>y: roer([(0,y,0),(0,top,0)],.0035,5,'metal',SO)
    gloed(0,y-r*.9,0,r*5.5 if slags!='papir' else r*3.6)
    if slags=='kugle': kugle(r,0,y-r,0,'lys',lys(st),30 if r>.1 else 22); cyl(.03,.05,0,y-.01,0,'metal',MSG,n=12)
    elif slags=='klokke': drej([(max(.012,r*math.cos(t)**.85),r*1.05*math.sin(t)) for t in np.linspace(0,math.pi/2,10)],36,'farve',tint,0,y-r,0,skarp=80,tosidet=1); drej([(0,0),(r*.86,0)],20,'lys',lys(st*1.3),0,y-r+.015,0,ned=1)
    elif slags=='papir': 
        q=np.linspace(-math.pi/2+.12,math.pi/2-.12,19); p=[(math.cos(a)*r*(1+.012*(i%2)),math.sin(a)*r*.8) for i,a in enumerate(q)]; drej(p,42,'lys',tuple(np.array([1,.78,.55])*st*.42),0,y-r*.8,0,skarp=80)
def spots(pts,y,st=16): 
    for x,z in pts: drej([(0,0),(.034,0)],10,'lys',lys(st*9),x,y-.004,z,ned=1); drej([(.034,-.001),(.045,-.001)],12,'metal',SO,x,y-.003,z,ned=1)
def boeger(w,hh=.24,d=.17,pal=None,y=0,x=0,z=0,seed=0):
    r=np.random.default_rng(seed+77); pal=pal or [h(c) for c in ('#c8b79e','#7d4a3a','#2f4a52','#d9d2c4','#a9793f','#4d5a4c','#8c8f92','#e8e0cf')]; a=-w/2
    while a<w/2-.02:
        t=r.uniform(.016,.042); 
        if a+t>w/2: break
        if r.random()<.07: a+=r.uniform(.04,.1); continue
        rkasse(t-.002,hh*r.uniform(.72,1),d*r.uniform(.75,1),x+a+t/2,y,z,'farve',pal[r.integers(len(pal))],r=.002,seg=1,sub=.5,bund=False); a+=t
def reol(w=1.6,hh=2.1,d=.32,fag=4,kol=2,mat='eg',tint=(1,1,1),seed=0,fyld=.8,ryg=None):
    t=.022; r=np.random.default_rng(seed)
    for i in range(kol+1): rb(t,hh,d,-w/2+t/2+(w-t)*i/kol,0,0,mat,tint,r=.003,seg=1,sub=.4,korn='y')
    for j in range(fag+1): rb(w-2*t,t,d-.01,0,min(.06+(hh-.06-t)*j/fag,hh-t),0,mat,tint,r=.002,seg=1,sub=.4)
    if ryg: flade([(-w/2,0,-d/2+.004),(w/2,0,-d/2+.004),(w/2,hh,-d/2+.004),(-w/2,hh,-d/2+.004)],ryg[0],ryg[1],4,6)
    cw=(w-t)/kol; fh=(hh-.06-t)/fag
    for i in range(kol):
        for j in range(fag):
            x=-w/2+t/2+cw*(i+.5); y=.06+fh*j+t
            if r.random()>fyld: continue
            q=r.random()
            if q<.62: b=cw*r.uniform(.5,.88); boeger(b,min(fh*.8,.28),d*.7,None,y,x-(cw-b)/2+.02,0,seed*31+i*7+j)
            elif q<.8: vase(x,y,0,r.integers(4),r.uniform(.6,.9)*min(1,fh/.42))
            else: 
                for k in range(3): rkasse(.22-.02*k,.03,.16,x,y+.03*k,0,'farve',[h('#d9d2c4'),h('#7d4a3a'),h('#c8b79e')][k],r=.003,seg=1,sub=.5)
def vase(x,y,z,k=0,s=1,tint=None):
    f=[[(.05,0),(.085,.05),(.1,.13),(.075,.21),(.035,.27),(.04,.31),(.03,.31)],[(.07,0),(.075,.02),(.06,.16),(.075,.24),(.07,.24)],[(.04,0),(.11,.05),(.125,.1),(.1,.16),(.05,.18),(.045,.2)],[(.045,0),(.05,.02),(.05,.34),(.045,.34)]][int(k)%4]
    t=tint or [h('#e9e2d6'),h('#b86a45'),h('#5d6f66'),h('#c9a14e')][int(k)%4]; drej([(a*s,b*s) for a,b in f],18,'farve',t,x,y,z,skarp=60,tosidet=1)
def skaal(x,y,z,r=.15,tint=None,mat='farve'): drej([(r*.35,0),(r*.8,r*.25),(r,r*.55),(r*.96,r*.55),(r*.74,r*.28),(0,r*.12)],20,mat,tint or h('#5d6f66'),x,y,z,skarp=80)
def frugt(x,y,z):
    skaal(x,y,z,.17,h('#d9d2c4')); 
    for i,(a,b,c) in enumerate([(0,.04,'#d8a13a'),(.07,-.03,'#c8553a'),(-.06,-.04,'#d8a13a'),(.01,.0,'#c8553a')]): kugle(.042,x+a,y+.075+(.05 if i==3 else 0),z+b,'farve',h(c),10)
def billede(w,hh,nr,x=0,y=1.5,z=0,ramme=SO):
    """kunstværk nr. i atlas (4x2)"""
    rkasse(w+.05,hh+.05,.028,x,y-hh/2-.025,z+.014,'farve',ramme,r=.003,seg=1,sub=.5); u=(nr%4)/4;v=(nr//4)/2; e=.004
    flade([(x-w/2,y-hh/2,z+.0295),(x+w/2,y-hh/2,z+.0295),(x+w/2,y+hh/2,z+.0295),(x-w/2,y+hh/2,z+.0295)],'kunst',(1,1,1),3,3,uv=(u+e,.5-v+e,u+.25-e,1-v-e))
def spejl(w,hh,x=0,y=1.5,z=0,rund=False,lyskant=0):
    if rund: 
        with ved(x,y,z+.02,0,math.pi/2): drej([(w/2,0),(0,0)],36,'spejl',(1,1,1),ned=0); roer([(math.cos(a)*w/2,0,math.sin(a)*w/2) for a in np.linspace(0,2*math.pi,41)],.008,6,'metal',MSG)
    else: rkasse(w+.02,hh+.02,.02,x,y-hh/2-.01,z+.01,'metal',BRZ,r=.003,seg=1,sub=.6); flade([(x-w/2,y-hh/2,z+.022),(x+w/2,y-hh/2,z+.022),(x+w/2,y+hh/2,z+.022),(x-w/2,y+hh/2,z+.022)],'spejl',(1,1,1),2,2)
    if lyskant: rkasse(w*.9,.014,.02,x,y+hh/2+.03 if not rund else y+w/2+.04,z+.05,'lys',lys(lyskant),r=.004,seg=1,sub=.4)
def krumblad(l,b,bue=.3,n=5):
    """et blad som en krum flade langs +x"""
    u=np.linspace(0,1,n+1); br=np.sin(np.pi*np.clip(u*.94+.03,0,1))**.8*b/2; P=[];
    for i,q in enumerate(u):
        x=l*q*(1-.12*q*bue*3); y=-bue*l*q*q
        for s in (-1,0,1): P.append([x,y+(abs(s)*br[i]*.35),s*br[i]])
    P=np.array(P); T=_net(n+1,3); return P,T
def blade(l,mat='blade',tint=None):
    """l = liste af (pos, retning(yaw), hældning, længde, bredde, bue, farve)"""
    for (p,ya,pi,le,br,bu,t) in l:
        P,T=krumblad(le,br,bu); 
        with ved(p[0],p[1],p[2],ya,0,pi): N=glat(P,T); N[N[:,1]<0]*=-1; f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); s=(f*N[T[:,0]]).sum(1)<0; T[s]=T[s][:,::-1]; ud(P,N,T,mat,t,tosidet=1)
def krukke(r=.17,hh=.34,tint=None,mat='farve'): 
    drej([(r*.72,0),(r*.78,.01),(r,hh-.03),(r,hh),(r*.88,hh),(r*.86,hh-.05)],22,mat,tint or h('#d8cfc0'),skarp=60); drej([(0,0),(r*.87,0)],14,'farve',h('#3b2f27'),0,hh-.05,0)
def plante(hh=1.3,slags='figen',pot=None,seed=0,r=None):
    q=np.random.default_rng(seed+5); r=r or .10+hh*.07; ph=.18+hh*.12; krukke(r,ph,pot); G=[h('#4d6b3c'),h('#5b7a45'),h('#3f5e38'),h('#6c8a52')]
    B=[]
    if slags=='figen':
        for k in range(3):
            a=k*2.1+q.random(); x,z=math.cos(a)*.04,math.sin(a)*.04; tx,tz=math.cos(a)*hh*.13,math.sin(a)*hh*.13; tp=hh*(.8+.2*q.random()); roer([(x,ph-.06,z),((x+tx)/2,(ph+tp)/2,(z+tz)/2),(tx,tp,tz)],.011,6,'farve',h('#6b5240'))
            m=int(7+hh*4)
            for i in range(m): f=.35+.65*i/m; B.append(((x+(tx-x)*f,ph+(tp-ph)*f,z+(tz-z)*f),i*2.4+k,q.uniform(.15,.75)*(1.2-f*.5),hh*q.uniform(.17,.26),hh*q.uniform(.10,.15),q.uniform(.2,.5),G[q.integers(4)]))
    elif slags=='oliven':
        roer([(0,ph-.06,0),(.02,ph+hh*.28,.01),(-.01,ph+hh*.45,-.02)],.018,7,'farve',h('#7a6a58')); G=[h('#7d8f6a'),h('#8fa07c'),h('#6b7d5b')]
        for k in range(int(10+hh*5)):
            a=k*2.4;el=q.uniform(-.1,1.25); L=hh*q.uniform(.24,.42); d=np.array([math.cos(a)*math.cos(el),math.sin(el),math.sin(a)*math.cos(el)]); b=np.array([0,ph+hh*.44,0]); e=b+d*L; roer([b,(b+e)/2+[0,.02,0],e],.005,4,'farve',h('#7a6a58'))
            for i in range(9): f=.3+.7*i/9; B.append((tuple(b+(e-b)*f),i*2.4+k,q.uniform(-.3,.9),hh*q.uniform(.075,.11),hh*.022,.2,G[q.integers(3)]))
    elif slags=='monstera':
        for i in range(int(8+hh*5)): 
            a=i*2.4; L=hh*q.uniform(.45,.85); el=q.uniform(.75,1.35); e=(math.cos(a)*math.cos(el)*L,ph-.05+math.sin(el)*L,math.sin(a)*math.cos(el)*L); roer([(0,ph-.06,0),(e[0]*.4,ph+(e[1]-ph)*.6,e[2]*.4),e],.006,5,'blade',G[0]); B.append((e,-a,q.uniform(-.7,-.1),hh*q.uniform(.24,.34),hh*q.uniform(.22,.3),.45,G[q.integers(4)]))
    elif slags=='graes':
        G=[h('#a89a6a'),h('#8c9460'),h('#b9a878'),h('#77854f')]
        for i in range(int(46+hh*26)): B.append(((q.normal(0,r*.35),ph-.05,q.normal(0,r*.35)),q.random()*6.283,q.uniform(.9,1.45),hh*q.uniform(.6,1),.014,q.uniform(.2,.7),G[q.integers(4)]))
    blade(B)
def gardin(w,hh=2.62,tint=HV,mat='gardin',bolger=None,dyb=.045):
    n=int((bolger or w/.11)); m=n*6; u=np.linspace(0,1,m+1); v=np.linspace(0,1,5); P=[]
    for a in u:
        for b in v: P.append([(a-.5)*w,b*hh,math.sin(a*n*2*math.pi)*dyb*(1-.25*b)+math.sin(a*7)*.012*(1-b)])
    P=np.array(P);T=_net(m+1,5); N=glat(P,T); 
    if N[:,2].mean()<0: N=-N
    f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); s=(f*N[T[:,0]]).sum(1)<0; T[s]=T[s][:,::-1]; return ud(P,N,T,mat,tint,tosidet=1)
def dyne(w,l,y,tint=HV,mat='linned',fald=.24,seed=0,fold=1):
    """dyne/tæppe, der falder ned over kanten på madrassen"""
    q=np.random.default_rng(seed); nx,nz=34,30; X=np.linspace(-w/2-fald,w/2+fald,nx+1); Z=np.linspace(-l/2,l/2+fald*.8,nz+1); P=np.zeros(((nx+1)*(nz+1),3)); fa=[(q.uniform(2,6),q.uniform(1,5),q.random()*6.28) for _ in range(6)]
    k=0
    for x in X:
        for z in Z:
            ox=max(0,abs(x)-w/2+.03);oz=max(0,z-l/2+.03); yy=y+.055*(1-max(abs(x)/(w/2),abs(z)/(l/2))**4 if ox==0 and oz==0 else 0); px,pz=x,z; o=math.hypot(ox,oz)
            if ox>0: px=math.copysign(w/2-.03+min(ox,.05)+.012*math.sin(z*19+x*3)*min(1,ox*9),x)
            if oz>0: pz=l/2-.03+min(oz,.05)+.012*math.sin(x*17)*min(1,oz*9)
            if o>0: yy=y+.0-max(0,o-.04)
            s=sum(math.sin(x*a+z*b*1.4+c) for a,b,c in fa)*.0055*fold; P[k]=[px,yy+s*(1 if o==0 else .4),pz];k+=1
    T=_net(nx+1,nz+1); N=glat(P,T); 
    if N[:,1].mean()<0: N=-N
    f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); s=(f*N[T[:,0]]).sum(1)<0; T[s]=T[s][:,::-1]; return ud(P,N,T,mat,tint,tosidet=1)
def seng(w=1.8,l=2.05,tint=HV,stel='linned',st=None,plaid=None,puder=2,gavl=1.05,seed=1,ptint=None):
    """hovedgærde i -z"""
    st=st or h('#b9a78f'); rb(w+.08,.2,l+.06,0,.08,0,stel,st,r=.03,sub=.3); rb(w,.2,l,0,.28,0,'linned',HV,r=.05,sub=.3)
    if gavl: 
        m=max(2,round((w+.3)/.5)); 
        for i in range(m): rb((w+.3)/m-.006,gavl-.05,.1,-(w+.3)/2+(w+.3)/m*(i+.5),.05,-l/2-.07,stel,st,r=.035,sub=.18)
    with ved(0,0,.32): dyne(w,l-.64,.50,tint,'linned',seed=seed)
    if plaid: 
        with ved(0,0,l/2-.62): dyne(w+.02,.5,.525,plaid,'boucle',fald=.26,seed=seed+3,fold=.4)
    for i in range(puder):
        x=(i-(puder-1)/2)*(w/puder); 
        for k,(zz,rx,t) in enumerate([(-l/2+.13,-.95,HV),(-l/2+.34,-.7,ptint or tint)]):
            with ved(x,.50,zz): 
                with ved(0,.2,0,0,rx+math.pi/2): rkasse(w/puder-.12,.15,.46,0,-.07,0,'linned',t,r=.05,seg=1,sub=.1,pust=.045)
def natbord(mat='eg',tint=(1,1,1),lampe=6):
    rb(.46,.34,.38,0,.12,0,mat,tint,r=.008,sub=.3); rb(.42,.004,.006,0,.29,.19,'farve',SO,r=.001,seg=1); rb(.4,.12,.32,0,0,-.01,'farve',SO,r=.004,seg=1)
    if lampe: 
        with ved(-.05,.46,-.04): bordlampe(lampe)
    rkasse(.14,.025,.2,.12,.46,.06,'farve',h('#7d4a3a'),r=.003,seg=1,sub=.5)
def skab(w,hh=2.4,d=.6,n=3,mat='farve',tint=HV,greb=MSG,sokkel=.06):
    rb(w,sokkel,d-.05,0,0,-.02,'farve',SO,r=.002,seg=1,sub=.6); rb(w,hh-sokkel,d-.022,0,sokkel,-.011,mat,tint,r=.002,seg=1,sub=.45,korn='y')
    for i in range(n):
        x=-w/2+w/n*(i+.5); rb(w/n-.005,hh-sokkel-.008,.02,x,sokkel+.004,d/2-.01,mat,tint,r=.003,seg=1,sub=.45,korn='y'); s=1 if i%2==0 else -1; rkasse(.012,.32,.018,x+s*(w/n/2-.035),1.0,d/2+.009,'metal',greb,r=.004,seg=1,sub=.5)
def hane(x,y,z,hh=.3,frem=.2,mat=MSG): p=[(x,y,z)]+[(x,y+hh-.09+.09*math.sin(a),z+frem/2-frem/2*math.cos(a)) for a in np.linspace(0,math.pi,9)]; p.append((x,y+hh-.14,z+frem)); roer(p,.011,8,'metal',mat); cyl(.022,.03,x,y,z,'metal',mat,n=12); roer([(x+.02,y+.05,z),(x+.08,y+.07,z)],.006,6,'metal',mat)
def koekken(w,front='farve',tint=HV,plademat='marmor',ptint=(1,1,1),over=True,taarn=0,vask=None,kog=None,led=7,splash=2.7,ovh=.72,hylde=None):
    """køkkenvæg med ryg i z=0 (væggen) og front mod +z. taarn: antal højskabe i venstre side"""
    d=.62; x0=-w/2; tw=.62*taarn
    for i in range(taarn):
        x=x0+.31+.62*i; rb(.616,2.42,d-.02,x,0,d/2-.01,front,tint,r=.003,seg=1,sub=.45,korn='y')
        for a,b in ((.08,.72),(.815,1.53),(2.36-.01,.05)) if i!=taarn-1 else ((.08,.55),(1.27,1.13)): rb(.608,b,.02,x,a,d-.0,front,tint,r=.003,seg=1,sub=.45,korn='y')
        if i==taarn-1:
            rb(.6,.6,.012,x,.65,d+.004,'blank',SO,r=.004,seg=1,sub=.4); roer([(x-.24,1.18,d+.045),(x+.24,1.18,d+.045)],.008,6,'metal',GRA); rb(.6,.05,.01,x,1.215,d+.004,'metal',GRA,r=.002,seg=1)
    bw=w-tw; bx=x0+tw+bw/2; rb(bw,.1,d-.06,bx,0,d/2-.03,'farve',SO,r=.001,seg=1,sub=.6); rb(bw-.004,.77,d-.04,bx,.1,d/2-.02,front,tint,r=.002,seg=1,sub=.5); n=max(1,round(bw/.6))
    for i in range(n):
        x=bx-bw/2+bw/n*(i+.5)
        if i%3==1: 
            for a,b in ((.105,.36),(.47,.22),(.695,.165)): rb(bw/n-.006,b,.02,x,a,d-.02,front,tint,r=.003,seg=1,sub=.45)
        else: rb(bw/n-.006,.755,.02,x,.105,d-.02,front,tint,r=.003,seg=1,sub=.45,korn='y')
    rb(bw,.03,d+.02,bx,.87,d/2+.01,plademat,ptint,r=.004,seg=1,sub=.18)
    if splash: flade([(bx-bw/2,.9,.006),(bx+bw/2,.9,.006),(bx+bw/2,min(splash,1.5 if over else splash),.006),(bx-bw/2,min(splash,1.5 if over else splash),.006)],plademat,ptint,max(2,int(bw/.18)),4)
    if vask is not None: x=bx+vask; rb(.56,.004,.42,x,.8985,d/2+.02,'metal',GRA,r=.001,seg=1,sub=.2); rb(.52,.002,.38,x,.9021,d/2+.02,'farve',h('#3c3a38'),r=.0005,seg=1,sub=.15); hane(x,.9,d*.17,.32,.2)
    if kog is not None: x=bx+kog; rb(.76,.006,.5,x,.8995,d/2+.01,'blank',SO,r=.002,seg=1,sub=.25)
    if over:
        rb(bw,ovh,.34,bx,1.52,.17,front,tint,r=.002,seg=1,sub=.45)
        for i in range(n): x=bx-bw/2+bw/n*(i+.5); rb(bw/n-.006,ovh-.006,.02,x,1.523,.35,front,tint,r=.003,seg=1,sub=.45,korn='y')
        if led: rb(bw-.1,.008,.02,bx,1.511,.27,'lys',lys(led),r=.002,seg=1,sub=.3)
    if hylde: rb(bw-.1,.035,.24,bx,hylde,.12,'eg',(1,1,1),r=.004,seg=1,sub=.3); (rb(bw-.16,.008,.016,bx,hylde-.009,.2,'lys',lys(led),r=.002,seg=1,sub=.3) if led else None)
    if hylde:
        q=np.random.default_rng(int(w*100)); x=bx-bw/2+.18
        while x<bx+bw/2-.2:
            k=q.random(); 
            if k<.45: [drej([(.03,0),(.055,.03),(.06,.075),(.055,.075)],14,'farve',h('#d9cdb8'),x+.13*j,hylde+.035,.12,skarp=70,tosidet=1) for j in range(3)]; x+=.45
            elif k<.75: vase(x,hylde+.035,.12,q.integers(4),.75); x+=.3
            else: [cyl(.09,.012,x,hylde+.035+.013*j,.12,'farve',h('#efe8da'),n=18) for j in range(5)]; x+=.32
def koekkenoe(w=2.4,d=.95,mat='marmor',tint=(1,1,1),front='farve',ft=HV,stole=3,st=HV,smat='linned',kog=False,vask=False):
    """ø med stole på +z siden"""
    rb(w,.04,d,0,.87,0,mat,tint,r=.004,seg=1,sub=.16)
    for s in (-1,1): rb(.04,.87,d,s*(w/2-.02),0,0,mat,tint,r=.003,seg=1,sub=.22,korn='y')
    rb(w-.1,.77,d-.34,0,.1,-.15,front,ft,r=.003,seg=1,sub=.4,korn='y'); rb(w-.1,.1,d-.42,0,0,-.13,'farve',SO,r=.001,seg=1,sub=.6); n=max(2,round((w-.1)/.6))
    for i in range(n): rb((w-.1)/n-.006,.75,.02,-(w-.1)/2+(w-.1)/n*(i+.5),.11,-d/2+.01,front,ft,r=.003,seg=1,sub=.4,korn='y')
    if kog: rb(.78,.006,.5,-w*.18,.9085,-.1,'blank',SO,r=.002,seg=1,sub=.25)
    if vask: rb(.5,.003,.38,w*.24,.9095,-.12,'farve',h('#3c3a38'),r=.0005,seg=1,sub=.15); 
    if vask:
        with ved(w*.24,0,-.36): hane(0,.91,0,.3,.18)
    for i in range(stole):
        with ved((i-(stole-1)/2)*min(.68,(w-.5)/max(1,stole-1) if stole>1 else 0),0,d/2+.16,math.pi): barstol(st,smat)
def tvbaenk(w=2.0,mat='valnoed',tint=(1,1,1),tv=1.45,hh=.42):
    rb(w,hh-.12,.42,0,.12,.21,mat,tint,r=.006,seg=1,sub=.3); n=max(2,round(w/.6))
    for i in range(n): rb(w/n-.006,hh-.14,.016,-w/2+w/n*(i+.5),.13,.425,mat,tint,r=.002,seg=1,sub=.3)
    for s in (-1,1): 
        for t in (.06,.36): cyl(.014,.12,s*(w/2-.12),0,t,'metal',BRZ,n=8)
    if tv: rkasse(tv,tv*.57,.035,0,.85,.03,'blank',h('#0c0d10'),r=.006,seg=1,sub=.3)
def skrivebord(w=1.4,d=.65,mat='eg',tint=(1,1,1),laptop=True):
    rb(w,.03,d,0,.71,0,mat,tint,r=.006,seg=1,sub=.2)
    for s in (-1,1): 
        for t in (-1,1): roer([(s*(w/2-.08),.71,t*(d/2-.08)),(s*(w/2-.05),0,t*(d/2-.05))],.014,7,'metal',BRZ)
    if laptop: 
        rkasse(.33,.014,.23,-.05,.74,-.02,'metal',GRA,r=.004,seg=1,sub=.2)
        with ved(-.05,.754,-.135,0,-.3): rkasse(.33,.22,.008,0,0,0,'metal',GRA,r=.003,seg=1,sub=.2); flade([(-.155,.012,.0045),(.155,.012,.0045),(.155,.208,.0045),(-.155,.208,.0045)],'lys',(.5,.62,.8),3,2)
def kontorstol(tint=SO,mat='linned'):
    for i in range(5): a=i*2*math.pi/5; roer([(0,.09,0),(math.cos(a)*.27,.05,math.sin(a)*.27)],.013,6,'metal',GRA); kugle(.022,math.cos(a)*.27,.022,math.sin(a)*.27,'farve',SO,8)
    cyl(.022,.36,0,.08,0,'metal',GRA,n=10); pude(.48,.08,.47,0,.43,0,mat,tint,pust=.01); a=math.radians(48); drej([(.27,0),(.29,.2),(.27,.46),(.245,.46),(.262,.2),(.245,0),(.27,0)],14,mat,tint,0,.56,.04,math.pi*1.5-a,math.pi*1.5+a,skarp=70); roer([(0,.42,-.1),(0,.45,-.24),(0,.66,-.245)],.014,6,'metal',GRA)
def vaskbord(w=1.0,front='eg',tint=(1,1,1),plademat='travertin',n=1,spejl_=True,lyskant=9):
    """væghængt, ryg i z=0"""
    rb(w,.36,.46,0,.46,.23,front,tint,r=.004,seg=1,sub=.3); rb(w+.01,.03,.49,0,.82,.245,plademat,(1,1,1),r=.004,seg=1,sub=.16); rb(w-.01,.004,.008,0,.64,.462,'farve',SO,r=.001,seg=1)
    for i in range(n):
        x=(i-(n-1)/2)*w/n; drej([(.13,0),(.17,.02),(.2,.11),(.19,.115),(.155,.03),(0,.018)],26,'blank',HV,x,.85,.25,skarp=70); hane(x,.85,.06,.24,.14)
    if spejl_: spejl(min(w*.86,1.5),.95,0,1.62,.0,lyskant=lyskant)
def toilet():
    rb(.52,1.12,.14,0,0,.07,'puds',HV,r=.004,seg=1,sub=.4); rb(.24,.14,.012,0,.9,.146,'metal',MSG,r=.004,seg=1)
    with ved(0,0,.14): plade(rrekt(-.18,0,.18,.52,[.17,.17,.05,.05],8),.18,.4,'blank',HV,r=.03,sub=.14); plade(rrekt(-.185,.0,.185,.525,[.175,.175,.05,.05],8),.405,.43,'blank',HV,r=.008,sub=.16)
def bruser(w=1.2,d=.95,glas='x',mat=MSG):
    """bruseniche: rør på bagvæggen z=0"""
    roer([(0,1.0,.05),(0,2.15,.05),(0,2.22,.1),(0,2.22,.34)],.01,8,'metal',mat); cyl(.13,.012,0,2.2,.36,'metal',mat,n=26); rb(.2,.05,.05,0,1.05,.04,'metal',mat,r=.01,seg=1); rb(.6,.002,.07,0,.004,.12,'metal',GRA,r=.0005,seg=1)
def badekar(l=1.7,b=.78):
    n=40; a=np.linspace(0,2*math.pi,n+1); prof=[(.80,.0),(.86,.02),(.93,.3),(1.0,.57),(.985,.585),(.955,.575),(.88,.3),(.78,.14),(0,.12)]; P=[]
    for t in a: 
        c,s=math.cos(t),math.sin(t); k=1/((abs(c)**2.6+abs(s)**2.6)**(1/2.6))
        for r,y in prof: P.append([c*k*r*l/2,y,s*k*r*b/2])
    P=np.array(P); T=_net(n+1,len(prof)); N=glat(P,T); c0=P-[0,.3,0]; 
    m=len(prof); ydre=(np.arange(len(P))%m)<4; sg=np.where(ydre,1,-1)*np.sign((N*np.stack([P[:,0],P[:,1]*0,P[:,2]],1)).sum(1)); N[(ydre)&(sg<0)]*=-1; inn=~ydre; N[inn&(N[:,1]<0)]*=-1; f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); s=(f*N[T].mean(1)).sum(1)<0; T[s]=T[s][:,::-1]; ud(P,N,T,'blank',HV)
def haandklaede(x,y,z,w=.45,tint=None):
    roer([(x-w*.62,y,z+.05),(x+w*.62,y,z+.05)],.007,6,'metal',MSG); rkasse(w,.62,.05,x,y-.6,z+.05,'boucle',tint or HV,r=.022,seg=1,sub=.16)
def liggestol(tint=HV):
    rb(.68,.05,1.95,0,.24,0,'eg',(.8,.75,.7),r=.008,seg=1,sub=.4)
    for s in (-1,1): 
        for t in (-.8,.8): rb(.05,.24,.05,s*.3,0,t,'eg',(.8,.75,.7),r=.006,seg=1)
    pude(.62,.09,1.25,0,.29,.33,'linned',tint,pust=.01); 
    with ved(0,.33,-.28,0,.62): rkasse(.62,.09,.74,0,0,-.37,'linned',tint,r=.035,seg=2,sub=.14)
def altanstol(tint=HV):
    for s in (-1,1): roer([(s*.28,0,.24),(s*.28,.42,.27),(s*.28,.6,.2),(s*.28,.6,-.26),(s*.27,0,-.3)],.012,7,'metal',BRZ)
    pude(.52,.1,.52,0,.33,0,'linned',tint,pust=.02)
    with ved(0,.42,-.24,0,-.22): rkasse(.52,.42,.11,0,0,0,'linned',tint,r=.045,seg=2,sub=.14)
def plantekasse(w=1.2,d=.35,hh=.42,seed=0,hoej=.55,tint=None):
    rb(w,hh,d,0,0,0,'farve',tint or h('#cfc6b6'),r=.012,seg=1,sub=.3); rb(w-.06,.004,d-.06,0,hh-.002,0,'farve',h('#3b2f27'),r=.001,seg=1,sub=.4); q=np.random.default_rng(seed+90); B=[]; G=[h('#a89a6a'),h('#8c9460'),h('#77854f'),h('#5b7a45'),h('#b9a878')]
    for i in range(int(w*70)): B.append(((q.uniform(-w/2+.08,w/2-.08),hh-.02,q.uniform(-d/2+.07,d/2-.07)),q.random()*6.283,q.uniform(.85,1.5),hoej*q.uniform(.55,1),.017,q.uniform(.15,.6),G[q.integers(5)]))
    blade(B)
def lysestage(x,y,z,hh=.09): cyl(.022,hh,x,y,z,'farve',HV,n=10); kugle(.011,x,y+hh+.014,z,'lys',(4,2.2,.8),6)

def flamme(x,y,z,hh,b=.045,fase=0):
    """uv: u = fase, v = højde 0..1 (siden får flammen til at bevæge sig)"""
    P=[];U=[];T=[];n=6;m=6
    for i in range(m+1):
        v=i/m; r=b*(math.sin(math.pi*min(1,v*.92+.10))**.8)*(1.05-.35*v)
        for j in range(n+1): a=j/n*2*math.pi; P.append([x+math.cos(a)*r,y+hh*v,z+math.sin(a)*r]); U.append([fase,v])
    gloed(x,y+hh*.45,z,.42,1); P=np.array(P); T=_net(m+1,n+1); N=np.tile([0,1,0.],(len(P),1)); return ud(P,N,T,'ild',(1,.45,.12),U=np.array(U),tosidet=1,lysi=(7.5,3.1,.75))
