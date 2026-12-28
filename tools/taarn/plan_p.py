# Penthousen: hele øverste etage med terrasse, pool og bålsted.
import math, numpy as np
from hus import *
import hus
from plan_e import KB,RUST,OKR,SAND,LIN,GRBL,MOS,KGR,TERR,LEVE,BLOM,DUEB,OMR as OMR_E
pi=math.pi; X0,X1,Z0,Z1,RR=-9.6,9.6,-5.6,2.6,2.2; HH=2.95; FH=3.25; ALTB=(-14.7,-7.4,14.7,9.0); ALTD=26
OMR=Polygon(rrekt(X0,Z0,X1,Z1,RR,12)); TER=Polygon(rrekt(-13.4,-6.6,13.4,8.0,3.8,14))
PDK=sbox(-.4,3.75,9.6,7.35); POOL=sbox(.5,4.35,8.9,6.85); PY=.42
def altan(): return [(-.02,TER.difference(OMR.buffer(.12)),'deck',1),(HH+.03,Polygon(rrekt(X0-1.3,Z0-.7,X1+1.3,Z1+1.5,RR+1.2,12)).difference(OMR.buffer(.12)),'eg',-1)]
def byg():
    M.R=np.random.default_rng(41); W=lambda *a,**k: vaeg(*a,hh=HH,**k); PU=lambda c:('puds',c); EG=('eg',(1,1,1)); GS=('groensten',(1,1,1)); VA=('valnoed',(1,1,1)); TV=('travertin',(1,1,1)); WW=(1,1,1)
    c=rrekt(X0,Z0,X1,Z1,RR,12); n=13; hf=c[0:n];vf=c[n:2*n];vb=c[2*n:3*n];hb=c[3*n:4*n]; facade(np.concatenate([hb,hf,vf,vb]),HH,1.5,aaben=(-3.4,2.9))
    W((X0+RR,Z0),(X1-RR,Z0),t=.24,A=TV,B=EG,fod=False,huller=[('v',10.8,1.3,.75,2.45)])
    # kerne med elevator
    W((-1.2,Z0),(-1.2,-2.6),t=.16,A=PU(LEVE),B=PU(GRA),fod=False); W((2.2,Z0),(2.2,-2.6),t=.16,A=PU(GRA),B=PU(LEVE)); W((-1.2,-2.6),(4.6,-2.6),t=.16,A=VA,B=PU(LEVE),fod=False,huller=[('d',1.0,1.1,dict(v=None,karm=BRZ)),('d',4.55,.9,dict(v=None,karm=BRZ))])
    rkasse(1.04,2.06,.04,-.2,0,-2.69,'metal',BRZ,r=.003,seg=1,sub=.4,korn='y'); rkasse(.01,2.0,.01,-.2,.02,-2.665,'farve',SO,r=.001,seg=1); rkasse(3.2,.02,2.7,.5,-.02,-4.2,'farve',h('#26282a'),r=.002,seg=1,sub=.6)
    W((4.6,Z0),(4.6,Z1),t=.14,A=VA,B=PU(LEVE),fod=False,huller=[('d',4.42,.95,dict(v=None,karm=BRZ))]); W((4.6,-1.7),(X1,-1.7),t=.14,A=PU(h('#cdbca4')),B=GS,fod=False,huller=[('d',.75,.95,dict(v=None,karm=BRZ))])
    kapper(); F=fri(OMR); B=lambda *a: sbox(*a); G={}; S45=math.radians(45)
    def rum(navn,pol,mat,tint=(1,1,1),rot=0): p=pol.intersection(F); G[navn]=p; gulv(p,mat,tint,rot)
    rum('ph-stue',unary_union([B(X0,-2.6,4.6,Z1),B(X0,Z0,-1.2,-2.6)]),'travertin'); rum('ph-kontor',B(2.2,Z0,4.6,-2.6),'sildeben-moerk',rot=S45); rum('ph-sove',B(4.6,-1.7,X1,Z1),'sildeben-moerk',rot=S45); rum('ph-bad',B(4.6,Z0,X1,-1.7),'travertin')
    loft(F.difference(B(-1.1,-5.5,2.1,-2.7)),HH)
    P=lambda x,z,ry=0,y=0: ved(x,y,z,ry); V,H_=pi/2,-pi/2; RC=h('#d9c6a8'); RO=h('#8c3b2e')
    # køkken
    with P(-4.35,-5.47): M.koekken(5.9,'valnoed',WW,'marmor',WW,False,2,vask=.3,kog=1.75,splash=2.95,hylde=1.65,led=7)
    with P(-4.6,-3.15): M.koekkenoe(3.3,1.1,'marmor',WW,'valnoed',WW,4,h('#c9b79c'),'boucle')
    M.frugt(-3.6,.91,-3.2); M.vase(-5.9,.91,-3.25,0,1.0); 
    for x in (-5.7,-4.6,-3.5): 
        with P(x,-3.1): M.pendel(2.0,'kugle',.14,10,HH)
    # stue: rund sofa om lave borde, ryg mod køkkenet
    with P(-6.35,.55): M.taeppe(4.7,4.0,LIN,None,1.95); M.baenkesofa_rund(2.05,pi*1.02,pi*1.98,h('#e3d7c3'),'boucle')
    for a,t,ma in ((1.18,RO,'linned'),(1.3,h('#c98f3a'),'boucle'),(1.68,h('#33505a'),'linned'),(1.82,RO,'boucle')): 
        with P(-6.35+math.cos(a*pi)*1.62,.55+math.sin(a*pi)*1.62,-a*pi-pi/2+pi): M.pyntepude(0,.45,0,0,t,ma,.46)
    with P(-6.35,.65): M.sofabord(.62,.32,'marmor'); M.skaal(.15,.32,-.1,.15,h('#5d6f66')); rkasse(.32,.035,.24,-.2,.32,.12,'farve',h('#7d4a3a'),r=.003,seg=1)
    with P(-5.55,1.35): M.sofabord(.34,.42,'valnoed')
    with P(-8.55,1.55,2.4): M.laenestol(RO,'boucle')
    with P(-8.75,-1.2): M.plante(2.1,'oliven',h('#cfc6b6'),31)
    with P(-8.2,-2.5): M.gulvlampe(1.65,11)
    # pejs man kan se igennem
    rkasse(.55,.42,2.5,-2.35,0,-.35,'travertin',WW,r=.01,seg=1,sub=.16); rkasse(.55,HH-1.05-.0,2.5,-2.35,1.05,-.35,'travertin',WW,r=.01,seg=1,sub=.18); rkasse(.55,.64,.5,-2.35,.42,-1.35,'travertin',WW,r=.01,seg=1,sub=.16); rkasse(.5,.02,1.9,-2.35,.42,.0,'farve',SO,r=.002,seg=1,sub=.3)
    q=np.random.default_rng(3)
    for i in range(15): z=-.92+1.75*i/14; M.flamme(-2.35+q.uniform(-.07,.07),.43,z,q.uniform(.16,.40),.05,q.random())
    # spisebord til ti
    with P(1.25,.05): M.spisebord(3.1,1.08,'valnoed',WW,.5); M.vase(0,.745,.0,2,1.15); [M.lysestage(.5+.11*i,.745,.02*i,.08+.05*i) for i in range(3)]; [M.skaal(-1.15+.58*i,.745,s*.36,.12,h('#efe8da')) for i in range(5) for s in (-1,1)]
    for i in range(4):
        for s in (-1,1):
            with P(1.25+(i-1.5)*.7,.05+s*.76,0 if s<0 else pi): M.stol(h('#e3d7c3'),'boucle','valnoed')
    for s in (-1,1): 
        with P(1.25+s*1.88,.05,-s*pi/2): M.stol(RO,'boucle','valnoed')
    roer([(-.1,2.95,.05),(-.1,1.95,.05)],.004,5,'metal',MSG); roer([(2.6,2.95,.05),(2.6,1.95,.05)],.004,5,'metal',MSG); rkasse(2.9,.05,.05,1.25,1.93,.05,'metal',MSG,r=.012,seg=1,sub=.4); rkasse(2.8,.012,.035,1.25,1.918,.05,'lys',lys(12),r=.003,seg=1,sub=.35)
    with P(3.75,1.95): M.plante(1.9,'figen',h('#b9a78f'),33)
    with P(4.52,.85,H_): M.billede(1.7,1.2,0,0,1.65)
    # kontor
    with P(3.4,-5.1): M.skrivebord(1.6,.65,'valnoed')
    with P(3.35,-4.45,pi): M.kontorstol(h('#b98a5c'))
    with P(2.86,-5.2,0,.74): M.bordlampe(9,RO)
    with P(2.46,-3.75,V): M.reol(1.9,2.4,.3,6,2,'valnoed',WW,51,.9)
    # soveværelse
    with P(7.15,-.5): M.taeppe(3.4,3.0,h('#d9cbb4')); M.seng(2.0,2.1,h('#efe6da'),'linned',h('#9c7a5c'),RO,2,1.2,21,h('#b9917a'))
    for s in (-1,1):
        with P(7.15+s*1.42,-1.38): M.natbord('valnoed',WW,7)
    with P(7.15,-1.62): M.billede(1.7,.7,6,0,1.95)
    with P(7.15,.92): rkasse(1.5,.42,.42,0,0,0,'boucle',h('#e3d7c3'),r=.06,sub=.14)
    with P(5.25,1.75,2.5): M.laenestol(h('#c9b79c'),'boucle')
    with P(4.9,1.15): M.gulvlampe(1.5,8)
    # bad
    with P(8.15,-4.25,-.25): M.badekar(1.8,.82); 
    roer([(7.35,0,-3.55),(7.35,.85,-3.55),(7.42,.93,-3.62),(7.6,.93,-3.78)],.014,8,'metal',MSG)
    with P(7.55,-1.775,pi): M.vaskbord(2.1,'valnoed',WW,'marmor',2)
    with P(5.35,-5.47): M.bruser()
    flade([(6.1,.02,-5.45),(6.1,.02,-4.3),(6.1,2.3,-4.3),(6.1,2.3,-5.45)],'glas',tosidet=1); flade([(5.35,.02,-4.3),(6.1,.02,-4.3),(6.1,2.3,-4.3),(5.35,2.3,-4.3)],'glas',tosidet=1)
    with P(4.675,-3.5,V): M.toilet()
    with P(8.95,-2.6): M.plante(1.2,'monstera',h('#8ea2a6'),36)
    # gardiner
    for x,w,ry,z in ((4.95,.6,0,2.4),(9.38,.7,H_,-.6),(-9.38,.7,V,-3.2),(-2.6,.5,0,2.4),(4.2,.5,0,2.4)):
        with P(x,z,ry): M.gardin(w,HH-.08)
    with P(8.75,1.75,-pi/2-.8+pi/2): M.gardin(.8,HH-.08)
    with lag('loft'):
        M.spots([(-8.6,-.6),(-8.4,1.6),(-4.4,1.7),(-4.2,-1.2),(-8.4,-4.4),(-7,-4.4),(-5.3,-4.4),(-3.6,-4.4),(-2,-4.4),(-.8,1.8),(1.2,-1.6),(3.4,-1.6),(1.2,1.9),(-.6,-2.1),(3.4,-3.4),(3.4,-5),(5.4,-.9),(5.4,.8),(8.8,-.9),(8.7,1),(5.5,-2.3),(5.5,-3.4),(7.4,-2.5),(8.4,-4.3),(6.9,-5),(5.35,-4.9)],HH,14)
    # ---- terrasse ----
    with lag('ude'):
        # pooldæk med trin, lys under kanten og vandet
        d=PDK.difference(POOL); oe((0,PY,0),(1,0,0),(0,0,1),d,'deck',WW,44,0,'ude',n=(0,1,0)); 
        for a,b,z,y in ((-.4,9.6,3.75,PY),): 
            flade([(b,0,z),(a,0,z),(a,y,z),(b,y,z)],'travertin',WW,40,3); 
        flade([(-.4,0,3.75),(-.4,0,7.35),(-.4,PY,7.35),(-.4,PY,3.75)],'travertin',WW,16,3); flade([(9.6,0,7.35),(9.6,0,3.75),(9.6,PY,3.75),(9.6,PY,7.35)],'travertin',WW,16,3); flade([(-.4,0,7.35),(9.6,0,7.35),(9.6,PY,7.35),(-.4,PY,7.35)],'travertin',WW,40,3)
        rkasse(10,.21,.34,4.6,0,3.58,'travertin',WW,r=.006,seg=1,sub=.2); 
        for y,z in ((.195,3.405),(PY-.015,3.745)): rkasse(9.8,.012,.02,4.6,y-.012,z,'lys',lys(7),r=.002,seg=1,sub=.35)
        x0,z0,x1,z1=POOL.bounds; flade([(x0,-.0,z1),(x1,-.0,z1),(x1,-.0,z0),(x0,-.0,z0)],'poolflise',WW,42,13)
        for A in ([(x0,0,z0),(x1,0,z0)],[(x1,0,z1),(x0,0,z1)],[(x0,0,z1),(x0,0,z0)],[(x1,0,z0),(x1,0,z1)]): a,b=A; flade([a,b,(b[0],PY,b[2]),(a[0],PY,a[2])],'poolflise',WW,30 if a[2]==b[2] else 10,3)
        for A,w_ in ((sbox(x0-.16,z0-.16,x1+.16,z1+.16).difference(sbox(x0,z0,x1,z1)),0),): plade(A,PY-.02,PY+.03,'travertin',WW,r=.006,sub=.3)
        flade([(x0,PY-.07,z1),(x1,PY-.07,z1),(x1,PY-.07,z0),(x0,PY-.07,z0)],'vand',(1,1,1),2,2)
        # bålsted med rund sofa
        with ved(-6.7,0,5.25): 
            M.taeppe(4.3,4.3,h('#cbbda3'),None,2.14); M.baenkesofa_rund(1.95,pi*.72,pi*2.28,h('#e6dccb'),'linned'); drej([(.5,0),(.56,.03),(.58,.36),(.5,.4),(.42,.4),(.4,.3),(0,.3)],32,'travertin',WW,skarp=50)
            for i in range(16): a=i*2.4; r_=.30*math.sqrt(q.random()); M.flamme(math.cos(a)*r_,.30,math.sin(a)*r_,q.uniform(.2,.5)*(1.2-r_*1.6),.06,q.random())
            for a,t in ((1.0,RO),(1.35,h('#c98f3a')),(1.75,h('#33505a'))): 
                with ved(math.cos(a*pi)*1.52,0,math.sin(a*pi)*1.52,-a*pi-pi/2+pi): M.pyntepude(0,.45,0,0,t,'linned',.46)
        # pergola
        for x in (-10.4,-3.0): 
            for z in (3.05,7.1): rkasse(.14,2.75,.14,x,0,z,'eg',(.78,.72,.66),r=.008,seg=1,sub=.5,korn='y')
        for z in (3.05,7.1): rkasse(7.9,.18,.09,-6.7,2.75,z,'eg',(.78,.72,.66),r=.006,seg=1,sub=.6)
        for i in range(16): rkasse(.06,.15,4.5,-10.35+7.3*i/15,2.93,5.08,'eg',(.78,.72,.66),r=.005,seg=1,sub=.7,korn='z')
        for x in (-1.35,-2.15): 
            with ved(x,0,6.0,pi+.12): M.liggestol(h('#e6ddcf'))
        with ved(-1.75,0,5.0): cyl(.2,.4,0,0,0,'travertin',WW,n=20)
        # udekøkken og bord i siden
        for x,z,w,ry,s_ in ((-11.7,1.2,1.5,V,1),(-11.9,-2.2,1.6,V,2),(11.7,1.0,1.5,V,3),(11.9,-2.4,1.6,V,4),(10.6,5.0,1.7,V,5),(-1.0,7.45,1.5,0,6),(-3.6,7.45,1.5,0,7)): 
            with ved(x,0,z,ry): M.plantekasse(w,.4,.5,s_+30,.7)
        for x,z,s_,hh in ((-11.2,3.6,61,2.2),(11.0,3.0,62,2.3),(10.9,7.0,63,1.5),(-10.9,7.0,64,1.6)): 
            with ved(x,0,z): M.plante(hh,'oliven',h('#cfc6b6'),s_)
        with ved(11.4,0,-.8,H_): M.altanstol(h('#d6c8b0'))
        with ved(-11.35,0,-.6,V): M.altanstol(h('#d6c8b0'))
    return G
def meta(G):
    st=[]
    def s(b,n,x,z,tx,tz,y=0): st.append(dict(b=b,n=n,p=[x,z],s=[tx,tz],y=y))
    s('ph','stue',-3.6,1.7,-8.6,-.2);s('ph','koekken',-7.4,-2.05,-3.2,-4.6);s('ph','spis',4.0,-1.9,-.8,1.4);s('ph','sove',5.5,.7,8.5,-.85);s('ph','bad',5.35,-2.35,8.6,-4.6);s('ph','kontor',4.05,-2.95,3.0,-5.4);s('ph','terrasse',-3.3,3.75,3.2,6.6);s('ph','baal',-4.0,4.6,-8.4,6.4)
    gk,k=hus.gangkort(OMR,TER.buffer(-.45),ekstra=[(-.45,3.3,9.65,7.4)])
    return dict(gang=gk,gloed=kit.GLOED,FH=FH,HH=HH,st=st,rum={k:round(v.area,1) for k,v in G.items()},plan=hus.planrids(G),omr=[X0,Z0,X1,Z1,RR],pool=list(POOL.bounds)+[PY-.07])
