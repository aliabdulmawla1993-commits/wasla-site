# Solvig: villaerne indefra og udefra. k = s (strand), l (lagune), h (hav med pool). Gulv i y=0, havet mod +z.
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../taarn'))      # kit.py, hus.py og moebler.py deles med tårnet
import math, numpy as np
from hus import *
import hus, kit, moebler as M
from kit import _net, glat
kit.MAAL.update(planke=1.6,terrasse=1.96,panel=1.3,straa=1.0,flet=.36,jute=.4)
pi=math.pi; h=M.h; WW=(1,1,1); TEAK=(.80,.67,.54); LYS_T=(.92,.80,.66); MOERK=(.44,.35,.28); KALK=h('#efe7da'); LIN=h('#ece3d3'); SAND=h('#d8c6a6'); KORAL=h('#d8583a'); TURK=h('#1f7482'); OKR=h('#d59a45'); GRAA=(.74,.72,.70)
Y=2.75
def P(x,z,ry=0,y=0): return ved(x,y,z,ry)
def traek(a,b,w,d,mat='eg',tint=TEAK,r=.01,op=(0,1,0),sub=.6):
    """firkantet bjælke fra a til b"""
    a=np.array(a,float);b=np.array(b,float);t=b-a;L=np.linalg.norm(t);t/=L;u=np.array(op,float);u=u-t*(u@t);u/=np.linalg.norm(u);s=np.cross(u,t); M4=np.eye(4);M4[:3,0]=t;M4[:3,1]=u;M4[:3,2]=np.cross(t,u);M4[:3,3]=(a+b)/2
    kit._st.append(kit._st[-1]@M4); rkasse(L,d,w,0,-d/2,0,mat,tint,r=r,seg=1,sub=sub); kit._st.pop()
def rund(a,b,r,tint=TEAK,n=9,mat='eg',m=None):
    a=np.array(a,float);b=np.array(b,float); q=m or max(2,int(np.linalg.norm(b-a)/.5)+1); kit.roer([a+(b-a)*i/(q-1) for i in range(q)],r,n,mat,tint)
# ---------- stråtag ----------
def tagflader(ox,z0,z1,y0,yt,rx,zc=None):
    zc=(z0+z1)/2 if zc is None else zc; v=lambda *a:np.array(a,float); A,B,C,D,E,G=v(-ox,y0,z0),v(ox,y0,z0),v(ox,y0,z1),v(-ox,y0,z1),v(-rx,yt,zc),v(rx,yt,zc)
    return [(D,C,E,G),(B,A,G,E),(C,B,G,G),(A,D,E,E)]        # tagfod a->b, rygning a'->b'
def straatag(ox,z0,z1,y0,yt,rx,e=.285,seed=4):
    q=np.random.default_rng(seed); FL=tagflader(ox,z0,z1,y0,yt,rx)
    for a,b,a2,b2 in FL:
        du=(b-a)/np.linalg.norm(b-a); up=((a2+b2)/2-(a+b)/2); up-=du*(up@du); S=np.linalg.norm(up); up/=S; n=np.cross(du,up); n=n if n[1]>0 else -n; N=math.ceil(S/e)
        for i in range(-1,N):
            t0=max(i,-.55)/N; t1=min(1,(i+1.35)/N); p0=a+(a2-a)*t0;p1=b+(b2-b)*t0;r0=a+(a2-a)*t1;r1=b+(b2-b)*t1; L=np.linalg.norm(p1-p0); m=max(3,int(L/.075)); f=np.linspace(0,1,m+1); L2=np.linalg.norm(r1-r0)
            if L<.12: continue
            ned=(q.uniform(0,.075,m+1)+.03*np.sin(f*L*2.1+i*1.7)+.02*np.sin(f*L*5.3+i)) if i>=0 else q.uniform(.0,.022,m+1)+.02; ho=.072+q.uniform(-.018,.018,m+1); hu=.010
            bund=p0+(p1-p0)*f[:,None]-up*ned[:,None]+n*ho[:,None]; top=r0+(r1-r0)*f[:,None]+n*hu; ind=p0+(p1-p0)*f[:,None]-up*(ned[:,None]*.6-.02)-n*.01
            if i<0:      # tagskægget er skåret lige af, 24 cm tykt, så det også ser rigtigt ud nedefra
                uh=up*[1,0,1]; uh/=np.linalg.norm(uh); bund=bund-np.array([0,.13,0]); ind=p0+(p1-p0)*f[:,None]+uh*.25-np.array([0,.17,0])+np.array([0,1,0])*q.uniform(-.008,.008,m+1)[:,None]; op=ind+uh*.03+np.array([0,.30,0]); V=np.concatenate([ind,op]); T=_strip(m+1,0,m+1); nn=np.tile(uh,(2*m+2,1)); ff=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); w=(ff*nn[T[:,0]]).sum(1)<0; T[w]=T[w][:,::-1]; ud(V,nn,T,'straa',(.40,.39,.40),U=np.concatenate([np.stack([f*L,np.zeros(m+1)],1),np.stack([f*L,np.full(m+1,.3)],1)]))
            seg=max(1,int(L/1.1)); kn=np.linspace(0,m,seg+1).astype(int); off=q.random()*3
            for s in range(seg):
                g=slice(kn[s],kn[s+1]+1); c=kn[s+1]-kn[s]+1; ti=.46+.22*q.random(); ti=(ti,ti*(.96+.05*q.random()),ti*(.94+.18*q.random()))
                V=np.concatenate([ind[g],bund[g],top[g]]); nn=np.concatenate([np.tile(-up*.75-n*.4 if i>=0 else np.array([0,-1.,0]),(c,1)),n+du*q.normal(0,.20,(c,1))-up*.22,n+du*q.normal(0,.12,(c,1))]); nn/=np.linalg.norm(nn,axis=1,keepdims=True)
                fu=f[g]*L; U=np.concatenate([np.stack([fu+off,np.full(c,-.12)],1),np.stack([fu+off,np.zeros(c)],1),np.stack([fu+off,np.full(c,S*(t1-t0))],1)])+[0,q.random()]
                V=np.concatenate([V[:c],V[c:2*c],V[c:2*c],V[2*c:]]);nn=np.concatenate([nn[:c],nn[:c],nn[c:2*c],nn[2*c:]]);U=np.concatenate([U[:c],U[c:2*c],U[c:2*c],U[2*c:]]); T=np.concatenate([_strip(c,0,c),_strip(c,2*c,3*c)]); ff=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); w=(ff*nn[T[:,0]]).sum(1)<0; T[w]=T[w][:,::-1]; ud(V,nn,T,'straa',ti,U=U)
    E,G=FL[0][2],FL[0][3]
    for c,e_ in ((FL[0][0],E),(FL[0][1],G),(FL[1][0],G),(FL[1][1],E)): 
        d=e_-c; m=int(np.linalg.norm(d)/.22)
        for j in range(-1,m): p=c+d*((j+.35)/m)+[0,.07,0]; p2=c+d*min(1,(j+1.7)/m)+[0,.045,0]; kit.roer([p,(p+p2)/2+[0,.012,0],p2],.105-.02*(j%2),7,'straa',(.56,.54,.50))
    kit.roer([E+[-.25,.05,0],E+[0,.1,0],(E+G)/2+[0,.115,0],G+[0,.1,0],G+[.25,.05,0]],.19,12,'straa',(.60,.58,.54))
    for x in np.linspace(E[0],G[0],7): 
        for s in (-1,1): kit.roer([(x-.16*s,yt+.02,E[2]-.30),(x,yt+.33,E[2]),(x+.16*s,yt+.02,E[2]+.30)],.018,6,'eg',TEAK)
def _strip(c,a,b): i=np.arange(c-1); return np.concatenate([np.stack([a+i,a+i+1,b+i],1),np.stack([a+i+1,b+i+1,b+i],1)])
def loftskel(W,top,z0=-7.0,z1=0.0):
    ox=W-.06; FL=tagflader(ox,z0+.06,z1-.06,Y+.17,top-.60,1.6,(z0+z1)/2)
    with lag('loft'):
        for a,b,a2,b2 in FL:
            du=(b-a)/np.linalg.norm(b-a); up=((a2+b2)/2-(a+b)/2); up-=du*(up@du); S=np.linalg.norm(up); up/=S; n=np.cross(du,up); n=-n if n[1]>0 else n; L=np.linalg.norm(b-a); x2,x3=(a2-a)@du,(b2-a)@du; pol=Polygon([(0,0),(L,0),(x3,S),(x2,S)]) if x3-x2>.01 else Polygon([(0,0),(L,0),(x2,S)])
            oe(a,du,up,pol,'flet',(1.50,1.56,1.86),26,0,'loft',n=n)
            for j in range(1,int(S/.52)+1):
                t=j*.52/S; 
                if t<.97: rund(a+(a2-a)*t+n*.025,b+(b2-b)*t+n*.025,.017,(.80,.66,.46),6)
            m=int(L/.86); 
            for j in range(m+1):
                x=L*(j+.5)/(m+1); te=1 if x2<=x<=x3 else (x/max(x2,1e-6) if x<x2 else (L-x)/max(L-x3,1e-6)); 
                if te>.12: p=a+du*x+n*.075; rund(p,p+up*S*(te-.015),.036,TEAK,8)
        E,G=FL[0][2],FL[0][3]
        for c,e_ in ((FL[0][0],E),(FL[0][1],G),(FL[1][0],G),(FL[1][1],E)): rund(c+[0,-.07,0],e_+[0,-.12,0],.058,TEAK,9)
        rund(E+[-.1,-.13,0],G+[.1,-.13,0],.075,TEAK,10)
        for z in (-1.35,-4.45): rund((-W+.05,Y+.13,z),(W-.05,Y+.13,z),.082,TEAK,11)
# ---------- løst ----------
def rattanlampe(y,r=.50,st=10,top=4.8):
    kit.roer([(0,y+.28,0),(0,top,0)],.006,5,'farve',h('#6b5138')); n=22; F=(.80,.60,.36)
    def pr(u): return r*math.sin(pi*(.10+.80*u))**.62, .29-.60*u
    for s in (-1,1):
        for i in range(n):
            q=[]
            for u in np.linspace(0,1,15): rr,yy=pr(u); a=i/n*2*pi+s*u*1.25; q.append((math.cos(a)*(rr+.004*s),y+yy,math.sin(a)*(rr+.004*s)))
            kit.roer(q,.0062,4,'farve',F)
    for u in (0,.12,.5,.88,1): rr,yy=pr(u); kit.roer([(math.cos(a)*rr,y+yy,math.sin(a)*rr) for a in np.linspace(0,2*pi,33)[:-1]],.010,5,'farve',(.62,.44,.25),luk=True)
    M.kugle(.085,0,y,0,'lys',M.lys(st*3.2),18)
def sejl(x0,z0,x1,z1,y,sag,mat='gardin',tint=KALK,n=14):
    u=np.linspace(0,1,n+1); A,B=np.meshgrid(u,u,indexing='ij'); A=A.ravel();B=B.ravel(); V=np.stack([x0+(x1-x0)*A,y-sag*4*A*(1-A)*(.6+.4*np.sin(B*pi*3)**2),z0+(z1-z0)*B],1); T=_net(n+1,n+1); N=glat(V,T); N[N[:,1]<0]*=-1; f=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); s=(f*N[T[:,0]]).sum(1)<0; T[s]=T[s][:,::-1]; ud(V,N,T,mat,tint,tosidet=1)
def kurvestol(hynde=KALK,pude_=KORAL):
    a=math.radians(42); drej([(.31,.0),(.37,.08),(.42,.32),(.435,.60),(.415,.74),(.375,.74),(.37,.60),(.34,.34),(.27,.12)],26,'flet',(.92,.78,.58),0,.10,0,pi/2+a,pi*2.5-a,skarp=80); drej([(0,.10),(.33,.10),(.34,.13),(0,.13)],24,'eg',TEAK)
    for i in range(4): b=pi/4+i*pi/2; rund((math.cos(b)*.24,.10,math.sin(b)*.24),(math.cos(b)*.30,0,math.sin(b)*.30),.017,TEAK,7,m=2)
    M.pude(.58,.16,.60,0,.24,.04,'linned',hynde,pust=.035,sub=.09); M.pyntepude(0,.42,-.20,0,pude_,'linned',.42)
def parasol(r=1.6,y=2.42):
    cyl(.27,.07,0,0,0,'travertin',WW,n=24); rund((0,.05,0),(0,y+.62,0),.024,LYS_T,9); n=8; Pp=[];Tt=[]
    for i in range(n):
        a0,a1=i/n*2*pi,(i+1)/n*2*pi; k=6; V=[]
        for q in range(k+1):
            t=q/k
            for s in np.linspace(0,1,5): a=a0+(a1-a0)*s; rr=r*t*(1-.045*4*s*(1-s)); V.append([math.cos(a)*rr,y+.52*(1-t)**.92-.035*4*s*(1-s)*t,math.sin(a)*rr])
        for s in np.linspace(0,1,5): a=a0+(a1-a0)*s; rr=r*(1-.045*4*s*(1-s)); V.append([math.cos(a)*rr*1.004,y-.035*4*s*(1-s)-.14,math.sin(a)*rr*1.004])
        V=np.array(V);T=_net(k+2,5); N=glat(V,T); m=N[:,1]<0; N[m]*=-1; f=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); w=(f*N[T[:,0]]).sum(1)<0; T[w]=T[w][:,::-1]; ud(V,N,T,'gardin',LIN if i%2 else KALK,tosidet=1)
        rund((0,y+.50,0),(math.cos(a0)*r*.99,y-.012,math.sin(a0)*r*.99),.010,LYS_T,5,m=5); rund((0,y-.10,0),(math.cos(a0)*r*.52,y+.215,math.sin(a0)*r*.52),.008,LYS_T,5,m=2)
def net(x0,z0,x1,z1,y=-.10):
    kit.rng
    for a,b in (((x0,z0),(x0,z1)),((x1,z0),(x1,z1)),((x0-.08,z1),(x1+.08,z1))): rund((a[0],y+.02,a[1]),(b[0],y+.02,b[1]),.075,TEAK,10)
    d=.105; W_=x1-x0;D_=z1-z0; hg=lambda x,z:y-.02-.20*(4*(x-x0)/W_*(1-(x-x0)/W_))*(4*(z-z0)/D_*(1-(z-z0)/D_))**.8
    for x in np.arange(x0+d,x1-.02,d): kit.roer([(x,hg(x,z),z) for z in np.linspace(z0,z1,12)],.0068,4,'farve',h('#efe6d2'))
    for z in np.arange(z0+d,z1-.02,d): kit.roer([(x,hg(x,z)+.004,z) for x in np.linspace(x0,x1,15)],.0068,4,'farve',h('#efe6d2'))
    with ved(x0+.75,hg(x0+.75,z0+.85)+.02,z0+.8,.35): M.pude(.62,.16,.62,0,0,0,'linned',TURK,pust=.05)
    with ved(x1-.85,hg(x1-.85,z0+.7)+.02,z0+.7,-.5): M.pude(.62,.16,.62,0,0,0,'linned',KALK,pust=.05)
def kokos(x,y,z):
    M.kugle(.062,x,y+.055,z,'farve',h('#6f9a4b'),16); cyl(.030,.012,x,y+.108,z,'farve',h('#f5efe0'),n=14); kit.roer([(x+.01,y+.09,z),(x+.045,y+.20,z-.01)],.0042,5,'farve',KORAL)
def glasv(x,y,z,s=1): drej([(.028*s,0),(.03*s,.004),(.004*s,.01),(.004*s,.09*s),(.034*s,.13*s),(.036*s,.17*s),(.030*s,.205*s)],14,'glas',WW,x,y,z,skarp=80,tosidet=1)
def lanterne(x,z,hh=.42,b=.22):
    for a in (-1,1):
        for c in (-1,1): traek((x+a*b/2,0,z+c*b/2),(x+a*b/2,hh,z+c*b/2),.022,.022,op=(1,0,0),r=.003)
    rkasse(b+.05,.025,b+.05,x,0,z,'eg',TEAK,r=.004,seg=1); rkasse(b+.06,.03,b+.06,x,hh,z,'eg',TEAK,r=.006,seg=1); kit.roer([(x-.05,hh+.03,z),(x,hh+.12,z),(x+.05,hh+.03,z)],.006,5,'metal',M.BRZ); cyl(.045,.16,x,.025,z,'farve',h('#f3ead8'),n=14); M.flamme(x,.19,z,.07,.012,x%1)
def rulle(x,y,z,l=.42,r=.055,tint=KALK,ry=0):
    with ved(x,y+r,z,ry,0,pi/2): drej([(0,-l/2),(r*.86,-l/2),(r,-l/2+.02),(r,l/2-.02),(r*.86,l/2),(0,l/2)],16,'boucle',tint,skarp=50)
def ramme(x0,x1,z,y1,mid=True,glas_=True):
    """indrammet glasparti i facaden"""
    for x in (x0+.035,x1-.035): traek((x,.02,z),(x,y1,z),.07,.075,op=(1,0,0))
    for y in (.06,y1-.045): traek((x0+.07,y,z),(x1-.07,y,z),.07,.08)
    if mid: traek((x0+.07,.92,z),(x1-.07,.92,z),.05,.05)
    if glas_: flade([(x0+.07,.1,z),(x1-.07,.1,z),(x1-.07,y1-.08,z),(x0+.07,y1-.08,z)],'glas',tosidet=1)
def byg(k):
    hus.nulstil(); M.R=np.random.default_rng(31+ord(k)); big=k=='h'; W=5.4 if big else 4.6; F=8.2 if big else 6.6; DW=W+1.5; top=6.5 if big else 6.1; vand=k!='s'
    # ---- gulv og terrasse ----
    RUM=sbox(-W+.09,-6.91,W-.09,-.02); HUL=sbox(2.05,-4.5,3.85,-2.7) if k=='l' else None; g=RUM.difference(HUL) if HUL else RUM; gulv(g,'planke',WW,0,0,46)
    TER=sbox(-DW,-.02,DW,F); POOL=sbox(1.1,2.4,5.9,6.9) if big else None; t=TER.difference(POOL.buffer(.26,join_style=2)) if big else TER; oe((0,0,0),(1,0,0),(0,0,1),t,'terrasse',(.80,.765,.72),34,pi/2,'ude',n=(0,1,0)); kit.LAG='ude'
    for a,b in (((-DW,F),(DW,F)),((-DW,0),(-DW,F)),((DW,0),(DW,F)),((-DW,0),(-W,0)),((W,0),(DW,0)),((-W,-7),(-W,0)),((W,-7),(W,0)),((-W,-7),(W,-7))): traek((a[0],-.013,a[1]),(b[0],-.013,b[1]),.055,.25,'eg',(.52,.43,.36))
    kit.LAG='inv'
    with lag('ude'): 
        def under(x0,z0,x1,z1,h=None):      # undersiden af dækket, med hul til pool og glasgulv
            if h: a,b,c,d=h; [under(*q) for q in ((x0,z0,x1,b),(x0,d,x1,z1),(x0,b,a,d),(c,b,x1,d))]; return
            flade([(x0,-.26,z0),(x1,-.26,z0),(x1,-.26,z1),(x0,-.26,z1)],'farve',(.10,.075,.055),max(1,int((x1-x0)/1.2)),max(1,int((z1-z0)/1.2)))
        under(-DW,0,DW,F,(1.02,2.32,5.98,6.98) if big else None); under(-W,-7,W,0,HUL.bounds if HUL else None)
    if HUL:
        for a,b in (((2.0,-4.5),(3.9,-4.5)),((2.0,-2.7),(3.9,-2.7)),((2.05,-4.5),(2.05,-2.7)),((3.85,-4.5),(3.85,-2.7))): traek((a[0],.022,a[1]),(b[0],.022,b[1]),.10,.09,'eg',TEAK)
        flade([(2.09,-.02,-2.74),(3.81,-.02,-2.74),(3.81,-.02,-4.46),(2.09,-.02,-4.46)],'glas',tosidet=1); traek((2.95,-.05,-4.46),(2.95,-.05,-2.74),.05,.06,'eg',TEAK)
    # ---- pæle og bro ----
    kit.LAG='ude'
    if vand:
        for x in (-W+.3,0,W-.3):
            for z in (-6.6,-3.3,.2): rund((x,-7,z),(x,-.25,z),.15,MOERK,12,m=4)
        for x in (-DW+.3,0,DW-.3): rund((x,-7,F-.4),(x,-.25,F-.4),.14,MOERK,12,m=4)
        for x in (-DW+.6,-DW+1.3): rund((x,-2.6,F+.06),(x,.92,F+.06),.032,TEAK,8); kit.roer([(x,.92,F+.06),(x,1.0,F+.02),(x,1.0,F-.18),(x,.92,F-.22),(x,.0,F-.22)],.032,8,'eg',TEAK)
        for y in np.arange(-2,.1,.33): traek((-DW+.6,y,F+.06),(-DW+1.3,y,F+.06),.12,.035,'eg',TEAK)
        oe((0,0,0),(1,0,0),(0,0,1),sbox(-.85,-14.2,.85,-7.03),'terrasse',WW,18,0,'ude',n=(0,1,0))
        for s in (-1,1): traek((s*.85,-.013,-14.2),(s*.85,-.013,-7),.06,.2,'eg',(.52,.43,.36))
        for z in (-9,-12):
            for s in (-1,1): rund((s*.7,-7,z),(s*.7,.95,z),.075,MOERK,9,m=5)
        for s in (-1,1): 
            for z0,z1 in ((-14.2,-12),(-12,-9),(-9,-7.1)): kit.roer([(s*.7,.88-.16*4*u*(1-u),z0+(z1-z0)*u) for u in np.linspace(0,1,9)],.014,6,'farve',h('#d9c8a4'))
    else:
        flade([(-26,-1.42,-24),(26,-1.42,-24),(26,-1.42,26),(-26,-1.42,26)],'farve',(.74,.63,.47),12,12,kun_bag=1)
        for z,x0,x1 in ((F-.35,-DW+.1,DW-.1),(-6.9,-W+.1,W-.1)): flade([(x0,-1.45,z),(x1,-1.45,z),(x1,-.2,z),(x0,-.2,z)],'eg',MOERK,14,2)
        for x,z0,z1 in ((-W+.1,-6.9,0),(W-.1,-6.9,0),(-DW+.1,0,F-.35),(DW-.1,0,F-.35)): flade([(x,-1.45,z0),(x,-1.45,z1),(x,-.2,z1),(x,-.2,z0)],'eg',MOERK,8,2)
        for i in range(4): traek((-1.6,-.13-i*.29,F+.22+i*.36),(1.6,-.13-i*.29,F+.22+i*.36),.44,.09,'terrasse',WW)
    # ---- vægge ----
    kit.LAG='inv'
    VI=dict(karm=(.42,.31,.225),plade='eg'); UDE=('panel',(.52,.385,.275)); IND=('puds',h('#eee4d3'))
    vaeg((-W,-6.91),(W,-6.91),.18,(),IND,UDE,Y,fod=False,dens=42)
    vaeg((-W+.09,-7),(-W+.09,-.1),.18,[('x',3.7,2.6,.55,2.3,VI)],UDE,IND,Y,fod=False,dens=42)
    vaeg((W-.09,-.1),(W-.09,-7),.18,[('x',3.2,2.6,.55,2.3,VI)],UDE,IND,Y,fod=False,dens=42)
    for s in (-1,1):      # vinduer: rammer, glas og lameller foldet til side
        x=s*(W-.09)
        for z in (-4.56,-3.3,-2.04): traek((x,.57,z),(x,2.28,z),.07,.06,op=(1,0,0))
        for y in (.60,2.27): traek((x,y,-4.6),(x,y,-2.0),.07,.06)
        flade([(x,.6,-4.56),(x,.6,-2.04),(x,2.27,-2.04),(x,2.27,-4.56)],'glas',tosidet=1)
        for zz in (-4.93,-1.67):
            for z in (zz-.29,zz+.29): traek((s*(W+.035),.55,z),(s*(W+.035),2.3,z),.05,.045,op=(1,0,0))
            for y in np.arange(.60,2.29,.075): traek((s*(W+.035),y,zz-.27),(s*(W+.035),y-.0,zz+.27),.05,.012,op=(s*.75,1,0),r=.002)
        with P(s*(W-.24),-4.75,-s*pi/2): M.gardin(.42,2.42,KALK)
        with P(s*(W-.24),-1.85,-s*pi/2): M.gardin(.42,2.42,KALK)
        rund((s*(W-.24),2.45,-5.05),(s*(W-.24),2.45,-1.55),.014,TEAK,7)
    for s in (-1,1):
        for z in (-6.95,-.1): traek((s*(W-.09),0,z),(s*(W-.09),Y,z),.24,.24,op=(1,0,0),r=.02)
    for a,b in (((-W-.05,-6.93),(W+.05,-6.93)),((-W-.05,-.1),(W+.05,-.1)),((-W+.07,-7),(-W+.07,0)),((W-.07,-7),(W-.07,0))): traek((a[0],Y+.10,a[1]),(b[0],Y+.10,b[1]),.24,.22,r=.012)
    traek((-.5,1.05,-7.03),(.5,1.05,-7.03),.05,2.1,'eg',(.45,.34,.25)); rund((.36,1.0,-7.08),(.36,1.2,-7.08),.012,M.MSG,6,'metal',2)
    # ---- facade mod havet ----
    for s in (-1,1):
        x0,x1=sorted((s*2.42,s*(W-.21))); n=2 if big else 2
        for i in range(n): ramme(x0+(x1-x0)*i/n,x0+(x1-x0)*(i+1)/n,-.08,Y-.02)
        traek((s*2.35,0,-.08),(s*2.35,Y,-.08),.13,.13,op=(1,0,0),r=.012)
        with P(s*1.92,-.34): M.gardin(.86,Y-.09,KALK,bolger=9,dyb=.06)
        with P(s*(W-.62),-.34): M.gardin(.62,Y-.09,KALK,bolger=6,dyb=.055)
    rund((-W+.2,Y-.06,-.34),(W-.2,Y-.06,-.34),.017,TEAK,8)
    # ---- tag ----
    ox=W+1.05; straatag(ox,-8,1.75,Y+.02,top,1.7,seed=4+ord(k))
    with lag('ude'):
        I=[(-W-.02,-7.02),(W+.02,-7.02),(W+.02,.02),(-W-.02,.02)]; U_=[(-ox+.08,-7.92),(ox-.08,-7.92),(ox-.08,1.67),(-ox+.08,1.67)]
        for i in range(4): b,a,d,c=I[i],I[(i+1)%4],U_[(i+1)%4],U_[i]; flade([(a[0],Y+.36,a[1]),(b[0],Y+.36,b[1]),(c[0],Y-.02,c[1]),(d[0],Y-.02,d[1])],'flet',(1.35,1.38,1.6),16,3)
        for s in (-1,1): 
            for z in np.arange(-6.6,1.2,.92): rund((s*(W+.0),Y+.33,z),(s*(ox-.1),Y-.035,z),.034,TEAK,7,m=3)
        for x in np.arange(-W+.3,W,.92): rund((x,Y+.33,0),(x,Y-.035,1.62),.034,TEAK,7,m=4); rund((x,Y+.33,-7),(x,Y-.035,-7.85),.034,TEAK,7,m=3)
        for s in (-1,1): rund((s*(W+.55),0,1.35),(s*(W+.55),Y+.04,1.35),.095,TEAK,14,m=5)
        rund((-W-.85,Y+.04,1.35),(W+.85,Y+.04,1.35),.085,TEAK,12)
    loftskel(W,top)
    # ---- soveplads ----
    BZ=-5.68; rkasse(3.7,1.55,.05,0,.12,-6.79,'flet',(.95,.86,.72),r=.006,seg=1,sub=.22); 
    for y in (.12,1.67): traek((-1.9,y+.03,-6.77),(1.9,y+.03,-6.77),.07,.06)
    for x in (-1.87,1.87): traek((x,.1,-6.77),(x,1.72,-6.77),.07,.06,op=(1,0,0))
    rkasse(3.6,.02,.02,0,1.735,-6.80,'lys',M.lys(6),r=.004,seg=1,sub=.3)
    with P(0,BZ): M.seng(1.86,2.08,KALK,'eg',TEAK,TURK,2,0,5+ord(k)%7,LIN)
    M.pyntepude(-.34,.60,BZ-.42,.12,KORAL,'linned',.44); M.pyntepude(.38,.60,BZ-.40,-.1,TURK,'linned',.42); M.pyntepude(.03,.58,BZ-.20,.05,OKR,'boucle',.36)
    for sx in (-1,1):
        for z in (-6.72,-4.56): traek((sx*1.16,0,z),(sx*1.16,2.36,z),.085,.085,op=(1,0,0),r=.014)
        traek((sx*1.16,2.33,-6.72),(sx*1.16,2.33,-4.56),.075,.075)
        for z,b in ((-6.50,.29),(-4.79,.29)):
            with P(sx*1.17,z,pi/2): M.gardin(b,2.24,KALK,bolger=5,dyb=.05)
        with P(sx*.955,-4.515): M.gardin(.27,2.24,KALK,bolger=4,dyb=.05)
    for z in (-6.72,-4.56): traek((-1.16,2.33,z),(1.16,2.33,z),.075,.075)
    for i in range(3): sejl(-1.12+i*.747,-6.70,-1.12+(i+1)*.747,-4.58,2.345,.13)
    for s in (-1,1):
        with P(s*1.66,-6.52): M.natbord('eg',LYS_T,8)
    M.vase(-1.79,.46,-6.42,1,.62)
    with P(0,-4.16): rkasse(1.45,.05,.42,0,.38,0,'eg',TEAK,r=.012,seg=1); M.pude(1.40,.09,.40,0,.42,0,'jute',WW,pust=.012); [rund((sx*.64,0,sz*.15),(sx*.60,.39,sz*.13),.02,TEAK,7,m=2) for sx in (-1,1) for sz in (-1,1)]
    rulle(-.36,.50,-4.16,.34,.055,KALK,.1); rulle(-.36,.50,-4.03,.34,.05,TURK,.1)
    drej([(.20,0),(.205,.006),(.12,.014),(.115,.02),(.112,.085),(.09,.115),(0,.12)],28,'flet',(1.0,.88,.66),.34,.505,-4.16,skarp=60); kit.roer([(.34+math.cos(a)*.117,.532,-4.16+math.sin(a)*.117) for a in np.linspace(0,2*pi,25)[:-1]],.011,5,'farve',TURK,luk=True)
    TA=(1.62,1.72,2.0); plade(sbox(-1.95,-3.625,1.95,-1.275),0,.012,'jute',TA,r=.004,sub=.5,bund=False); oe((-1.945,.0135,-3.62),(1,0,0),(0,0,1),sbox(0,0,3.89,2.34),'jute',TA,40,0,'ark',n=(0,1,0)); K_=sbox(-1.95,-3.625,1.95,-1.275); plade(K_.buffer(-.11,join_style=2).difference(K_.buffer(-.19,join_style=2)),.0125,.0165,'linned',h('#2c7682'),r=0,sub=.3,bund=False)
    for z in (-1.35,-4.45): rkasse(2*W-.9,.018,.034,0,Y+.215,z,'lys',M.lys(7),r=.004,seg=1,sub=.4); [rkasse(2*W-.86,.058,.013,0,Y+.200,z+q*.032,'eg',TEAK,r=.003,seg=1,sub=.6) for q in (-1,1)]     # skjult lys på hanebjælkerne
    rattanlampe_(0,-2.9,top)
    with P(-.62,-2.42): M.sofabord(.44,.33,'eg',LYS_T); M.skaal(.13,.33,.06,.15,h('#e9e0d0')); M.frugt(.13,.385,.06); rkasse(.26,.03,.19,-.16,.33,-.10,'farve',h('#efe6d2'),r=.003,seg=1); rkasse(.22,.025,.17,-.15,.36,-.10,'farve',h('#1f7482'),r=.003,seg=1); M.lysestage(-.10,.33,.17,.10) if hasattr(M,'lysestage') else None
    for x,z,c in ((.34,-2.82,KALK),(.12,-1.86,TURK)):
        with P(x,z,x): drej([(.0,.0),(.27,.0),(.30,.04),(.30,.20),(.27,.24),(0,.24)],26,'flet',(1.45,1.40,1.40),skarp=60); M.pude(.50,.11,.50,0,.24,0,'linned',c,pust=.035)
    for x,y,rr in ((-W+1.25,1.98,.34),(-W+1.72,1.60,.26),(-W+1.12,1.38,.20)):      # flettede fade på væggen
        with ved(x,y,-6.80,0,pi/2): drej([(0,.0),(rr*.55,.004),(rr*.93,.045),(rr,.062),(rr*.97,.070),(rr*.55,.020),(0,.016)],34,'flet',(1.35,1.25,1.15),skarp=70); kit.roer([(math.cos(a)*rr*.985,.064,math.sin(a)*rr*.985) for a in np.linspace(0,2*pi,41)[:-1]],.011,6,'farve',(.45,.30,.17),luk=True)
    # ---- venstre side ----
    if big:
        rkasse(1.55,.10,2.6,-W+1.05,0,-4.95,'terrasse',WW,r=.01,seg=1,sub=.25)
        with ved(-W+1.05,.10,-4.95,pi/2): M.badekar(1.75,.84)
        kit.roer([(-W+.42,.1,-3.92),(-W+.42,1.0,-3.92),(-W+.48,1.07,-3.98),(-W+.66,1.07,-4.16),(-W+.68,1.02,-4.18)],.015,9,'metal',M.MSG)
        with P(-W+1.55,-3.4): rkasse(.36,.40,.36,0,0,0,'eg',TEAK,r=.01,seg=1); 
        rulle(-W+1.55,.40,-3.45); rulle(-W+1.55,.40,-3.33)
    else:
        with P(-W+.46,-5.7,pi/2): 
            rkasse(1.5,.045,.42,0,.76,0,'eg',TEAK,r=.008,seg=1); [rund((sx*.68,0,sz*.15),(sx*.66,.77,sz*.14),.019,TEAK,7,m=3) for sx in (-1,1) for sz in (-1,1)]; rkasse(1.3,.025,.34,0,.24,0,'eg',TEAK,r=.006,seg=1)
            M.skaal(.35,.805,.02,.17,h('#e9e0d0')); M.frugt(.35,.86,.02); M.vase(-.45,.805,0,2,.9); rkasse(.40,.26,.30,-.35,.265,0,'flet',(.95,.82,.62),r=.03,seg=1); rkasse(.40,.26,.30,.30,.265,0,'flet',(.95,.82,.62),r=.03,seg=1)
        with P(-W+.20,-5.7,pi/2): M.spejl(.78,.78,0,1.62,0,True)
    with P(-W+1.25,-2.05,pi/2+.35): kurvestol()
    with P(-W+1.98,-1.28,.4): drej([(.22,0),(.25,.03),(.255,.26),(.24,.30)],24,'flet',(.92,.78,.58),skarp=60); M.pude(.46,.10,.46,0,.28,0,'linned',KALK,pust=.03)
    with P(-W+.72,-3.0): cyl(.23,.03,0,.47,0,'eg',TEAK,n=26); cyl(.02,.47,0,0,0,'eg',TEAK,n=10); cyl(.16,.02,0,0,0,'eg',TEAK,n=22); rkasse(.17,.025,.23,.02,.50,-.02,'farve',h('#1f7482'),r=.003,seg=1); glasv(-.08,.50,.09,.9)
    with P(-W+.55,-1.05): M.gulvlampe(1.55,8)
    # ---- højre side ----
    if k!='l':
        with P(W-.72,-3.3,-pi/2): M.sofa(2.05,.88,KALK,'linned',0,.16,(),2); M.pyntepude(-.62,.45,-.12,.3,KORAL,'linned',.44); M.pyntepude(.60,.45,-.12,-.3,TURK,'linned',.44); M.pyntepude(.28,.45,-.16,-.1,OKR,'boucle',.38)
        with P(W-1.95,-3.3): M.sofabord(.42,.34,'eg',TEAK); M.skaal(.1,.34,.05,.13,h('#5d6f66')); rkasse(.24,.03,.18,-.14,.34,-.08,'farve',h('#efe6d2'),r=.003,seg=1)
    with P(W-.42,-5.95,-pi/2): M.skab(1.4,2.15,.52,2,'eg',LYS_T,M.MSG)
    with P(W-.80,-.95): palme(1.75,7+ord(k),h('#d9cdb8'))
    # ---- terrasse ----
    with lag('ude'):
        lz=4.2 if big else 3.4
        for x,s in ((-DW+1.5,1),(-DW+3.1,2)):
            with P(x,lz): M.liggestol(KALK); rulle(0,.385,.80,.44,.055,TURK if s==1 else KORAL,0); M.pude(.44,.12,.28,0,.56,-.52,'linned',KALK,rx=.62,pust=.03)
        with P(-DW+2.3,lz-.72): parasol(1.75,2.50)
        with P(-DW+2.3,lz+.42): cyl(.21,.40,0,0,0,'travertin',WW,n=26); kokos(-.07,.40,.03); kokos(.09,.40,-.04)
        if big:
            x0,z0,x1,z1=POOL.bounds; plade(POOL.buffer(.27,join_style=2).difference(POOL),-.05,.012,'travertin',WW,r=.006,sub=.3); D=-1.35
            flade([(x0,D,z1),(x1,D,z1),(x1,D,z0),(x0,D,z0)],'poolflise',WW,20,18)
            for A in ([(x0,D,z0),(x1,D,z0)],[(x1,D,z1),(x0,D,z1)],[(x0,D,z1),(x0,D,z0)],[(x1,D,z0),(x1,D,z1)]): a,b=A; flade([a,b,(b[0],-.02,b[2]),(a[0],-.02,a[2])],'poolflise',WW,20,7)
            flade([(x0,-.10,z1),(x1,-.10,z1),(x1,-.10,z0),(x0,-.10,z0)],'vand',WW,2,2); rkasse(1.6,.9,.6,x0+.8,D,z0+.3,'poolflise',WW,r=.01,seg=1,sub=.2)
            for a,b in (((x0-.2,z0-.2),(x1+.2,z0-.2)),((x0-.2,z1+.2),(x1+.2,z1+.2)),((x0-.2,z0-.2),(x0-.2,z1+.2)),((x1+.2,z0-.2),(x1+.2,z1+.2))): flade([(a[0],-1.5,a[1]),(b[0],-1.5,b[1]),(b[0],-.2,b[1]),(a[0],-.2,a[1])],'eg',MOERK,10,3,tosidet=1)
            with P(-1.9,F-2.0): M.rundbord(.52,.74,'eg',TEAK); lyspaa(0,.74,0)
            for s in (-1,1):
                with P(-1.9+s*.95,F-2.0,-s*pi/2): M.stol(KALK,'linned','eg',TEAK)
        else:
            with P(3.2,3.6): M.rundbord(.60,.74,'eg',TEAK); lyspaa(0,.74,0)
            for s in (-1,1):
                with P(3.2+s*1.05,3.6,-s*pi/2): M.stol(KALK,'linned','eg',TEAK); M.pyntepude(0,.49,-.015,0,KORAL if s<0 else TURK,'linned',.32)
        if vand: net(-1.55,F+.03,1.55,F+2.25)
        for s in (-1,1):
            x=s*(DW-.2); traek((x,0,F-.21),(x,.50,F-.21),.11,.11,op=(1,0,0),r=.01); rkasse(.17,.20,.17,x,.52,F-.21,'lys',M.lys(5),r=.012,seg=1); rkasse(.22,.03,.22,x,.72,F-.21,'eg',TEAK,r=.006,seg=1); rkasse(.20,.02,.20,x,.50,F-.21,'eg',TEAK,r=.004,seg=1)
        with P(-DW+.72,.92): palme(1.9,21,h('#cfc2ab'),12)
        with P(DW-.72,.92): M.plante(1.35,'graes',h('#b9ab94'),19)
        lanterne(-1.05 if big else 1.62,1.05); lanterne(-.72 if big else 1.98,1.22,.30,.18)
def rattanlampe_(x,z,top):
    with ved(x,0,z): rattanlampe(2.58,.50,9,top-.75)
def palme(hh=1.8,seed=0,pot=None,n=11):
    q=np.random.default_rng(seed); ph=.22+hh*.09; r=.13+hh*.05; M.krukke(r,ph,pot); G=[h('#7ba75a'),h('#689850'),h('#8db565'),h('#5c8a4a')]; P=[];N=[];T=[];C=0
    for i in range(n):
        a=i*2.39996+q.uniform(-.2,.2); L=hh*q.uniform(.72,1.0); el=q.uniform(1.12,1.42) if i>3 else q.uniform(1.35,1.5); d=np.array([math.cos(a),0,math.sin(a)]); u=np.linspace(0,1,9)
        def pt(t): b=.10+.42*t*t*(1.55-el); return np.array([0,ph-.04,0])+d*(L*(t*math.cos(el)+b*t*.9))+np.array([0,L*(t*math.sin(el)-t*t*t*.30),0])+d*.05
        kit.roer([tuple(pt(t)) for t in u],.0085,5,'blade',(.52,.60,.30)); g=G[q.integers(4)]
        s_=np.cross(d,[0,1,0]); m=17
        for j in range(m):
            t=.30+.70*(j+.5)/m; c=pt(t); tg=pt(min(1,t+.03))-pt(t-.03); tg/=np.linalg.norm(tg); l=hh*.27*math.sin(pi*(.18+.80*(j+.5)/m))**.8*q.uniform(.9,1.1); w=.017+.010*hh
            for sd in (-1,1):
                di=tg*.62+s_*sd*.80+np.array([0,.16-.10*t,0]); di/=np.linalg.norm(di); br=np.cross(di,np.cross(s_*sd,tg)); br/=max(np.linalg.norm(br),1e-6); up=np.cross(br,di); up=up if up[1]>0 else -up; e=c+di*l+np.array([0,-l*.24,0]); mi=c+di*l*.42+np.array([0,-l*.02,0])
                o=len(P); P+=[c,mi+br*w,mi-br*w,e]; nn=up*.8+np.array([0,.45,0])+di*.15; nn/=np.linalg.norm(nn); N+=[nn]*4; T+=[[o,o+1,o+2],[o+1,o+3,o+2]]
        P_=np.array(P);N_=np.array(N);T_=np.array(T); f=np.cross(P_[T_[:,1]]-P_[T_[:,0]],P_[T_[:,2]]-P_[T_[:,0]]); w_=(f*N_[T_[:,0]]).sum(1)<0; T_[w_]=T_[w_][:,::-1]; ud(P_,N_,T_,'blade',g,tosidet=1); P=[];N=[];T=[]
def lyspaa(x,y,z):
    drej([(.07,0),(.075,.01),(.075,.17),(.07,.17),(.07,.012),(0,.012)],18,'glas',WW,x,y,z,skarp=60,tosidet=1); cyl(.032,.09,x,y+.012,z,'farve',h('#f3ead8'),n=12); M.flamme(x,y+.105,z,.055,.010,.3)
    for s in (-1,1): drej([(0,0),(.10,.002),(.125,.012),(.12,.016),(.09,.008),(0,.006)],26,'farve',KALK,x+s*.34,y,z,skarp=70); glasv(x+s*.26,y,z-.20,1.0)
