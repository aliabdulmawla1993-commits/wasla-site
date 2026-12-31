# Biografsalen: x fra -13,8 til 13,8, lærredet ved z = -10,3, bagvæg ved z = 17,4, y op. Sæderne står som på siden: 13 rækker á 20.
import sys,os; HER=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(HER,'../taarn')); sys.path.insert(0,HER)
import math, numpy as np
from hus import *
import hus, kit
from shapely import affinity as AF
W,ZF,ZB,H=13.8,-10.6,17.4,14.0
ROWS,PER,SP,AISLE=13,20,1.08,1.1
SW,SH,SY=24.,10.,6.8
MOERK=(.030,.024,.026); SORT=(.012,.011,.012); BLOMME=(.060,.030,.038); GUMMI=(.045,.042,.042); STAAL=(.80,.78,.75)
MAAL.update({'biotaeppe':1.6,'stof':.42,'laeder':.5})
pi=math.pi
sx=lambda c:(c-(PER-1)/2)*SP+(AISLE/2 if c>=PER/2 else -AISLE/2)
gulvy=lambda z:0. if z<-3+1.35-.675 else min(12,math.floor((z+3.675)/1.35))*.42
def rk(r): return r*.42,-3+r*1.35       # gulvhøjde, midte
def lampe(w,h_,x,y,z,ry=0,rx=0,e=10.,gr=0,nx=1,ny=1,synlig=False):
    """lysende flade, der vender mod +z før drejning. gr: 0 = salens lys, 1/2 = lærredets venstre/højre halvdel"""
    with ved(x,y,z,ry,rx): return flade([(-w/2,-h_/2,0),(w/2,-h_/2,0),(w/2,h_/2,0),(-w/2,h_/2,0)],'lys',(e,e,e),nx,ny,ned=gr,**({} if synlig else {'kun_bag':1}))

# ---------- sædet: forsiden vender mod lærredet (-z). dele: 0 fast, 1 hynde, 2 ryg, 3 fodstøtte. stof: 0 læder, 1 mørkt, 2 metal ----------
def arm(x=0,mat='farve'):
    rkasse(.30,.36,.78,x,.24,-.02,mat,MOERK,r=.03,seg=1,sub=9,bund=False,del_=0,stof=1)
    rkasse(.28,.05,.52,x,.592,.10,mat,(.055,.040,.040),r=.022,seg=1,sub=9,bund=False,del_=0,stof=1)
    rkasse(.306,.012,.60,x,.578,.06,'metal',STAAL,r=.004,seg=1,sub=9,bund=False,del_=0,stof=2)
    drej([(.052,0),(.052,.010),(.044,.012),(.040,.008),(.038,-.035),(0,-.036)],16,'metal',STAAL,x,.602,-.27,del_=0,stof=2)
def saede():
    rkasse(.80,.24,.62,0,.0,.02,'farve',SORT,r=.02,seg=1,sub=9,bund=False,del_=0,stof=1)
    rkasse(.73,.19,.64,0,.27,-.06,'saede',(1,1,1),r=.075,seg=2,sub=.22,pust=.022,bund=False,del_=1,stof=0)
    rkasse(.73,.31,.10,0,.06,-.405,'saede',(1,1,1),r=.04,seg=1,sub=9,del_=3,stof=0)
    with ved(0,.42,.265,0,.20):
        rkasse(.71,.25,.19,0,.02,0,'saede',(1,1,1),r=.075,seg=2,sub=9,bund=False,del_=2,stof=0)
        rkasse(.71,.25,.18,0,.265,.005,'saede',(1,1,1),r=.075,seg=2,sub=9,bund=False,del_=2,stof=0)
        rkasse(.73,.26,.20,0,.51,-.005,'saede',(1,1,1),r=.085,seg=2,sub=9,bund=False,del_=2,stof=0)
        for s in (-1,1): rkasse(.10,.25,.25,s*.335,.515,-.045,'saede',(1,1,1),r=.045,seg=1,sub=9,bund=False,del_=2,stof=0)
        rkasse(.76,.78,.05,0,-.02,.115,'saede',(1,1,1),r=.024,seg=1,sub=9,bund=False,del_=2,stof=0)
        rkasse(.66,.40,.022,0,.33,.148,'saede',(1,1,1),r=.012,seg=1,sub=9,bund=True,del_=2,stof=0)
        rkasse(.62,.26,.014,0,.02,.146,'farve',MOERK,r=.005,seg=1,sub=9,bund=False,del_=2,stof=1)
    arm(.54)
def prototype():
    """sædet som ét net: P,N,U,T,del,stof. Skjulte trekanter er taget ud"""
    gem=list(OBJ); OBJ.clear(); saede(); P=[];N=[];U=[];T=[];D=[];o=0
    for q in OBJ: P.append(q['P']);N.append(q['N']);U.append(q['U']);T.append(q['T']+o);D.append(np.tile([q['del_'],q['stof']],(len(q['P']),1)));o+=len(q['P'])
    OBJ[:]=gem; P=np.concatenate(P);N=np.concatenate(N);U=np.concatenate(U);T=np.concatenate(T);D=np.concatenate(D)
    from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
    A=np.concatenate([P[T]+[dx,0,0] for dx in (-SP,0,SP)]+[np.array([[[-3,0,-3],[3,0,-3],[3,0,3]],[[-3,0,-3],[3,0,3],[-3,0,3]]],float)]); sc=rs.EmbreeScene(); TriangleMesh(sc,A.astype(np.float32))
    a,b,c=P[T[:,0]],P[T[:,1]],P[T[:,2]]; n=np.cross(b-a,c-a); ar=np.linalg.norm(n,axis=1); ok=ar>1e-9; T=T[ok]; n=n[ok]/ar[ok][:,None]; r=np.random.default_rng(3); fri=np.zeros(len(T),bool)
    for _ in range(90):
        w=r.dirichlet((1,1,1),len(T)); p=(P[T]*w[...,None]).sum(1)+n*.003; d=r.normal(size=(len(T),3)); d/=np.linalg.norm(d,axis=1,keepdims=True); d=d+n; d/=np.linalg.norm(d,axis=1,keepdims=True); q=sc.run(p.astype(np.float32),d.astype(np.float32),query='DISTANCE'); fri|=q>.16
    T=T[fri]; k=np.unique(T); re=np.full(len(P),-1); re[k]=np.arange(len(k)); return P[k],N[k],U[k],re[T],D[k]
SAEDER=[(r,c) for r in range(ROWS) for c in range(PER) if not (r==0 and (c<2 or c>=PER-2))]
def saedeplads(r,c): y,z=rk(r); return np.array([sx(c),y,z+.05])

# ---------- salen ----------
def byg():
    nulstil()
    # gulve og trin
    gulv(sbox(-W,ZF,W,-2.325),'biotaeppe',dens=40)
    for r in range(1,ROWS):
        y,z=rk(r); z0,z1=z-.675,z+.675 if r<ROWS-1 else ZB
        gulv(sbox(-W,z0,W,z1),'biotaeppe',y=y,dens=40)
        oe((-W,y-.42,z0),(1,0,0),(0,1,0),sbox(0,0,2*W,.42),'biotaeppe',(.8,.8,.8),36,n=(0,0,-1))
        rkasse(2*W-.02,.022,.05,0,y-.021,z0+.018,'metal',(.42,.36,.30),r=.004,seg=1,sub=1.2,bund=False)
        for x,b in ((0,AISLE-.06),(-12.62,2.3),(12.62,2.3)):        # ekstra trin i gangene
            rkasse(b,.21,.36,x,y-.42,z0-.18,'biotaeppe',(1,1,1),r=.006,seg=1,sub=.35,bund=False); rkasse(b,.018,.04,x,y-.227,z0-.345,'metal',(.42,.36,.30),r=.004,seg=1,sub=.8,bund=False)
    # vægge
    for s in (-1,1):
        n=(-s,0,0); pol=sbox(0,0,ZB-ZF,H)
        d0,d1=(-9.35-ZF),(-7.55-ZF); pol=pol.difference(sbox(d0,0,d1,2.3))
        oe((s*W,0,ZF),(0,0,1),(0,1,0),pol,'stof',(.10,.050,.060),26,n=n)
        doer(s)
        spiler(s)
    hul=sbox(W-3.2,9.55,W+3.2,10.75); d=[sbox(W+x-1.0,5.04,W+x+1.0,5.04+2.35) for x in (-8.4,8.4)]
    oe((-W,0,ZB),(1,0,0),(0,1,0),sbox(0,5.04,2*W,H).difference(unary_union([hul]+d)),'stof',(.10,.050,.060),26,n=(0,0,-1)); bagvaeg()
    oe((-W,0,ZF),(1,0,0),(0,1,0),sbox(0,0,2*W,H),'farve',(.010,.009,.010),14,n=(0,0,1))
    # scene under lærredet
    sc=Polygon(np.concatenate([[(-12.9,ZF),(12.9,ZF)],[(12.9-25.8*t,-8.75+.55*math.sin(pi*t)) for t in np.linspace(0,1,25)]])); plade(sc,0,.55,'sildeben-moerk',(.45,.42,.42),r=.02,sub=.8,bund=False)
    # loftet: sort dæk og seks svævende skaller med lys bag kanterne
    loft(sbox(-W,ZF,W,ZB),H,'farve',(.20,.14,.13),14); skaller()
    # lærredet som lampe: to halvdele, så farverne kan skifte fra side til side
    for g,x0 in ((1,-SW/2),(2,0)):
        flade([(x0,SY-SH/2,-10.28),(x0+SW/2,SY-SH/2,-10.28),(x0+SW/2,SY+SH/2,-10.28),(x0,SY+SH/2,-10.28)],'lys',(1.,1.,1.),8,6,ned=g,kun_bag=1)
    # forhænget, som det hænger, når det er åbent (kun til lyset; siden tegner det selv)
    for s in (-1,1): o=rkasse(1.35,11.6,.35,s*12.9,.6,-9.85,'farve',(.22,.012,.018),r=.05,seg=1,sub=2); o['kun_bag']=1
    hoejttalere(); gelaender(); traepladser()
    for r in range(ROWS):        # armlæn, hvor en blok begynder
        y,z=rk(r)
        for c in ((2 if r==0 else 0),PER//2):
            with ved(sx(c)-.54,y,z+.05): arm(0)
def spiler(s):
    """lodrette spiler, der bølger ud og ind. Lyset ligger gemt i fem sprækker og oppe under loftet"""
    zz=np.arange(-6.95,ZB-.25,.32); sp=[-4,1,6,11,16]
    for z in zz:
        if min(abs(z-q) for q in sp)<.20: continue
        y0=gulvy(z)+.02; y=np.linspace(y0,12.75,20); d=.12+.34*(.5+.5*np.sin(y*.50+z*.46))*(.55+.45*np.sin(z*.21+1.1))+.06*np.sin(y*1.1-z*.33); d=np.maximum(d,.10); b=.042; m=len(y)
        x=s*(W-d); P=[];N=[];T=[];o=0; i=np.arange(m-1); q=np.concatenate([np.stack([i,i+1,i+m],1),np.stack([i+1,i+m+1,i+m],1)])
        for k in (-1,1):      # siderne
            P+=[np.stack([np.full(m,s*W),y,np.full(m,z+k*b)],1),np.stack([x,y,np.full(m,z+k*b)],1)]; N.append(np.tile([0,0,float(k)],(2*m,1))); T.append(q+o); o+=2*m
        dd=np.gradient(d,y); nn=np.stack([np.full(m,-float(s)),dd*-1.0,np.zeros(m)],1); nn/=np.linalg.norm(nn,axis=1,keepdims=True)
        P+=[np.stack([x,y,np.full(m,z-b)],1),np.stack([x,y,np.full(m,z+b)],1)]; N.append(np.tile(nn,(2,1))); T.append(q+o)
        P=np.concatenate(P);N=np.concatenate(N);T=np.concatenate(T); f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); w=(f*N[T[:,0]]).sum(1)<0; T[w]=T[w][:,::-1]
        U=np.stack([P[:,1],P[:,0]*s+P[:,2]],1)/MAAL['valnoed']+rng.random(2)*5; ud(P,N,T,'valnoed',(1.05,.92,.86),U=U)
    for q in sp:
        y0=gulvy(q)+.5; lampe(.07,11.9-y0,s*(W-.05),(y0+11.9)/2,q,-s*pi/2,e=15.,ny=8)
        with ved(s*(W-.05),0,q,-s*pi/2): 
            for k in (-1,1): rkasse(.03,12.4-y0,.09,k*.09,y0-.3,.02,'metal',(.30,.24,.20),r=.004,seg=1,sub=1.5,bund=False)
    # hylde under loftet med lys ned ad spilerne
    rkasse(.62,.30,ZB-ZF-.02,s*(W-.31),12.95,(ZF+ZB)/2,'farve',(.10,.055,.050),r=.02,seg=1,sub=.8); lampe(ZB+6.9,.05,s*(W-.42),12.945,(ZB-6.9)/2,0,0,e=0,nx=1)
    with ved(s*(W-.47),12.94,(ZB-6.9)/2,0): flade([(-.035,0,-(ZB+6.6)/2),(.035,0,-(ZB+6.6)/2),(.035,0,(ZB+6.6)/2),(-.035,0,(ZB+6.6)/2)],'lys',(15.,15.,15.),1,10,ned=0,kun_bag=1)
def doer(s):
    """udgang ved lærredet: niche, karm og dobbeltdør"""
    x=s*W; zc=-8.45
    with ved(x,0,zc,-s*pi/2):         # +z peger ind i salen
        for k in (-1,1): rkasse(.09,2.42,.16,k*.945,0,.04,'metal',(.40,.33,.27),r=.008,seg=1,sub=.9,bund=False)
        rkasse(1.98,.09,.16,0,2.30,.04,'metal',(.40,.33,.27),r=.008,seg=1,sub=.9)
        for k in (-1,1):
            rkasse(.888,2.28,.05,k*.448,.01,-.05,'valnoed',(.80,.66,.62),r=.006,seg=1,sub=.45,korn='y',bund=False)
            drej([(0,0),(.13,0),(.13,.012),(0,.014)],20,'metal',(.5,.42,.34),k*.448,1.62,-.02) if 0 else None
            rkasse(.025,.62,.03,k*.075,.82,.02,'metal',STAAL,r=.010,seg=1,sub=.9)
        rkasse(1.10,.34,.10,0,2.62,.07,'farve',(.02,.05,.03),r=.02,seg=1,sub=.6)
        lampe(.94,.22,0,2.79,.135,e=1.6)
def bagvaeg():
    # polstrede felter
    for i in range(-10,10):
        for j in range(6):
            x=(i+.5)*1.35; y=5.14+j*1.42
            if j<2 and min(abs(x-8.4),abs(x+8.4))<1.75 or j==3 and abs(x)<4 : continue
            rkasse(1.29,1.36,.07,x,y,ZB-.036,'stof',(.17,.060,.075) if (i+j)%3 else (.20,.085,.085),r=.03,seg=1,sub=.46,bund=True)
    for x in (-8.4,8.4):
        with ved(x,5.04,ZB,pi):
            for k in (-1,1): rkasse(.09,2.44,.16,k*1.045,0,.02,'metal',(.40,.33,.27),r=.008,seg=1,sub=.9,bund=False); rkasse(.985,2.33,.05,k*.497,.01,-.05,'valnoed',(.80,.66,.62),r=.006,seg=1,sub=.45,korn='y',bund=False); rkasse(.025,.62,.03,k*.075,.82,.0,'metal',STAAL,r=.010,seg=1,sub=.9)
            rkasse(2.18,.09,.16,0,2.35,.02,'metal',(.40,.33,.27),r=.008,seg=1,sub=.9); rkasse(1.10,.34,.10,0,2.67,.07,'farve',(.02,.05,.03),r=.02,seg=1,sub=.6); lampe(.94,.22,0,2.84,.135,e=1.6)
    # operatørrummet bag ruden: karm, bagvæg og to projektorer
    for k in (-1,1): rkasse(.10,1.40,.22,k*3.25,9.45,ZB-.04,'metal',(.30,.24,.20),r=.01,seg=1,sub=.9)
    for y in (9.45,10.75): rkasse(6.6,.10,.22,0,y,ZB-.04,'metal',(.30,.24,.20),r=.01,seg=1,sub=.9)
    rkasse(6.6,.02,2.2,0,9.53,ZB+1.1,'farve',(.10,.08,.08),r=.004,seg=1,sub=.8); rkasse(6.6,1.6,.02,0,9.4,ZB+2.2,'farve',(.32,.22,.18),r=.004,seg=1,sub=.6)
    for k in (-1.35,1.35):
        with ved(k,9.55,ZB+.95): rkasse(.62,.50,1.0,0,.12,0,'farve',(.05,.05,.055),r=.05,seg=2,sub=.5); rkasse(.5,.12,.7,0,0,0,'farve',SORT,r=.02,seg=1,sub=.7); 
        with ved(k,9.92,ZB+.42,0,-pi/2): cyl(.13,.24,0,0,0,'metal',(.25,.25,.27),n=24); cyl(.105,.02,0,.235,0,'blank',(.10,.12,.18),n=24)
    lampe(2.4,.05,0,10.72,ZB+1.3,0,pi/2,e=22.)
def skaller():
    n=6; L=(ZB-ZF-1.0)/n
    for i in range(n):
        z0=ZF+.75+i*L; z1=z0+L-.55; nu,nv=30,7; u=np.linspace(-12.55,12.55,nu+1); v=np.linspace(0,1,nv+1); Ug,Vg=np.meshgrid(u,v,indexing='ij'); Ug=Ug.ravel();Vg=Vg.ravel()
        f=lambda x,t:12.55+.62*(1-(x/12.55)**2)+.26*np.sin(pi*t)-.10*(1-t)       # buet hen over salen
        P=np.stack([Ug,f(Ug,Vg),z0+(z1-z0)*Vg],1); e=1e-3; dx=(f(Ug+e,Vg)-f(Ug-e,Vg))/(2*e); dz=(f(Ug,Vg+e)-f(Ug,Vg-e))/(2*e)/(z1-z0); N=np.stack([dx,-np.ones_like(dx),dz],1); N/=np.linalg.norm(N,axis=1,keepdims=True); T=kit._net(nu+1,nv+1); fl=np.cross(P[T[0,1]]-P[T[0,0]],P[T[0,2]]-P[T[0,0]])@N[T[0,0]]
        if fl<0: T=T[:,::-1]
        ud(P,N,T,'valnoed',(.62,.50,.46),U=np.stack([Ug,z0+Vg*(z1-z0)],1)/1.2+rng.random(2)*4)
        for zz,k in ((z0,-1),(z1,1)):       # kant og lyset gemt bag den
            y=f(u,0. if k<0 else 1.); m=len(u); Pk=np.concatenate([np.stack([u,y,np.full(m,zz)],1),np.stack([u,y+.13,np.full(m,zz)],1)]); Nk=np.tile([0,0,float(k)],(2*m,1)); i_=np.arange(m-1); Tk=np.concatenate([np.stack([i_,i_+1,i_+m],1),np.stack([i_+1,i_+m+1,i_+m],1)]); fk=np.cross(Pk[Tk[:,1]]-Pk[Tk[:,0]],Pk[Tk[:,2]]-Pk[Tk[:,0]])[:,2]*k; Tk[fk<0]=Tk[fk<0][:,::-1]; ud(Pk,Nk,Tk,'metal',(.42,.33,.26))
            for a in range(0,nu,3):
                xa,xb=u[a],u[a+3]; ya,yb=f(xa,0. if k<0 else 1.)+.15,f(xb,0. if k<0 else 1.)+.15; zc=zz-k*.14; flade([(xa,ya,zc-.03),(xb,yb,zc-.03),(xb,yb,zc+.03),(xa,ya,zc+.03)][::-1 if 1 else 1],'lys',(11.,11.,11.),1,1,ned=0,kun_bag=1)
        # spots i skallen
        for x in (-9.2,-5.2,-1.75,1.75,5.2,9.2):
            t=.5; y=f(np.array(x),t); SPOT.append((float(x),float(y)-.012,float(z0+(z1-z0)*t)))
    for x,y,z in SPOT:
        drej([(.075,.012),(.105,.0),(.112,.004),(.115,.02)],18,'metal',(.55,.45,.36),x,y-.004,z); a=np.linspace(0,2*pi,9)[:-1]; 
        for k in range(8): b=(k+1)%8; P=np.array([[x,y+.006,z],[x+.075*math.cos(a[k]),y+.006,z+.075*math.sin(a[k])],[x+.075*math.cos(a[b]),y+.006,z+.075*math.sin(a[b])]]); ud(P,np.tile([0,-1.,0],(3,1)),np.array([[0,1,2]]),'lys',(130.,130.,130.),ned=0,kun_bag=1)
SPOT=[]
def hoejttalere():
    for s in (-1,1):
        for z in (-1.5,3.5,8.5,13.5):
            y=gulvy(z)+5.4
            with ved(s*(W-.86),y,z,-s*pi/2,.34):
                rkasse(.46,.70,.36,0,-.35,0,'farve',(.018,.017,.018),r=.03,seg=1,sub=.6); rkasse(.42,.66,.02,0,-.33,.182,'stof',(.05,.045,.05),r=.008,seg=1,sub=.4)
            roer([(s*(W-.70),y+.1,z),(s*(W-.1),y+.24,z)],.022,8,'metal',(.30,.26,.24))
def gelaender():
    for s in (-1,1):
        x=s*(W-.62); p=[(x,.93,-3.9),(x,.93,-2.4)]+[(x,rk(r)[0]+.93,rk(r)[1]-.35) for r in range(1,ROWS)]+[(x,5.04+.93,14.6)]; roer(p,.022,8,'metal',(.62,.50,.40))
        for r in range(0,ROWS,2): y,z=rk(r); roer([(x,y+.93-(0.0 if r else 0),z-.35),(x+s*.10,y+.86,z-.35),(s*(W-.12),y+.86,z-.35)],.012,6,'metal',(.62,.50,.40))
def traepladser():
    """kørestolspladser på række 1: lavt værn bagved og ledsagersæde følger med den almindelige række"""
    for s in (-1,1):
        a,b=(sx(0)-.5,sx(1)+.5) if s<0 else (sx(18)-.5,sx(19)+.5); roer([(a,.02,-2.42),(a,.86,-2.42),(b,.86,-2.42),(b,.02,-2.42)],.020,8,'metal',(.62,.50,.40)); roer([(a,.45,-2.42),(b,.45,-2.42)],.014,6,'metal',(.62,.50,.40))
