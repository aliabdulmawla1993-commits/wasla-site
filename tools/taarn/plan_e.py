# Standardetagen: tre lejligheder (tv 3 vær., mf 2 vær., th 4 vær.) omkring trappe og elevatorer.
import math, numpy as np, json
from hus import *
import hus
pi=math.pi; X,Z,RR=12.0,6.0,2.6; HH=2.7
OMR=Polygon(rrekt(-X,-Z,X,Z,RR,14))
KB=h('#2f4a52');RUST=h('#a5502f');OKR=h('#c98f3a');SAND=h('#d9cbb4');LIN=h('#e6ddcf');GRBL=h('#8ea2a6');MOS=h('#5d6b4a');KGR=h('#39483f');TERR=h('#c67b5c');LEVE=h('#ece6da');BLOM=h('#d8a79a');DUEB=h('#a9bcc4')
def byg():
    M.R=np.random.default_rng(23)
    W=lambda *a,**k: vaeg(*a,hh=HH,**k); PU=lambda c:('puds',c); EG=('eg',(1,1,1)); GS=('groensten',(1,1,1)); FL=('fliser',(1,1,1)); VA=('valnoed',(1,1,1)); TV=('travertin',(1,1,1))
    lz=1.0
    # ---- facade ----
    c=rrekt(-X,-Z,X,Z,RR,14); fr=[p for p in c]            # mod uret: starter ved højre-for hjørne
    # rækkefølge i rrekt: (x1,z1) bue, (x0,z1) bue, (x0,z0) bue, (x1,z0) bue
    n=15; hf=c[0:n];vf=c[n:2*n];vb=c[2*n:3*n];hb=c[3*n:4*n]
    glas=np.concatenate([hb,hf,vf,vb]); facade(glas,HH,1.36,aaben=(-7.15,-1.0,7.4))
    W((-X+RR,-Z),(X-RR,-Z),t=.24,A=PU(HV),B=EG,huller=[('v',2.35,1.5,.75,2.35),('v',4.75,1.5,.75,2.35),('v',2.9-.0+.0,.01,1.0,1.02)][:0]+[('v',X-RR-6.9,.7,1.45,2.35),('v',X-RR-4.65,1.5,.72,2.38),('v',X-RR+4.9,1.5,.72,2.38),('v',X-RR+7.2,.6,1.45,2.35)])
    # ---- kerne ----
    W((-3.4,-Z),(-3.4,Z),t=.2,A=PU(HV),B=PU(HV),huller=[('d',Z-2.25,.95,dict(haengsel=-1,side=1,blad=EG,v=1.5))]); W((3.4,-Z),(3.4,Z),t=.2,A=PU(HV),B=PU(HV),huller=[('d',Z-2.25,.95,dict(haengsel=-1,side=-1,blad=EG,v=1.5))])
    W((-3.4,-3.0),(3.4,-3.0),t=.2,A=EG,B=PU(GRA),fod=False,huller=[('p',1.2,1.1)]); W((-3.4,-1.7),(3.4,-1.7),t=.2,A=PU(HV),B=EG,fod=False,huller=[('d',2.9,.95,dict(haengsel=1,side=1,blad=EG,v=1.5))]); W((-.9,-Z),(-.9,-3.0),t=.2,A=PU(GRA),B=PU(GRA),fod=False); W((1.25,-Z),(1.25,-3.0),t=.12,A=PU(GRA),B=PU(GRA),fod=False)
    for x in (.18,2.3): 
        rkasse(1.12,2.16,.04,x,0,-2.89,'metal',BRZ,r=.004,seg=1,sub=.4,korn='y'); rkasse(.01,2.1,.012,x,.02,-2.865,'farve',SO,r=.001,seg=1); 
        with lag('inv'): rkasse(1.9 if x>1 else 1.9,.02,2.6,x+(.05 if x>1 else -.0),-.02,-4.55,'farve',h('#26282a'),r=.002,seg=1,sub=.5)
    for i in range(8): rkasse(1.12,.17,.3,-2.78,.0+.17*i,-3.35-.3*i,'terrazzo',(1,1,1),r=.004,seg=1,sub=.3); rkasse(1.12,.17,.3,-1.55,1.36+.17*i,-5.45+.3*i,'terrazzo',(1,1,1),r=.004,seg=1,sub=.3) if i<7 else None
    # ---- tv ----
    W((-X,-.3),(-3.4,-.3),A=PU(LEVE),B=PU(HV),huller=[('p',X-6.3,1.9)]); W((-7.9,-Z),(-7.9,-.3),A=PU(DUEB),B=PU(HV),huller=[('d',Z-1.5,.9,dict(haengsel=1,side=1))]); W((-7.9,-2.9),(-3.4,-2.9),A=PU(HV),B=PU(HV),huller=[('d',1.35,.8,dict(haengsel=-1,side=1,v=None)),('d',3.3,.85,dict(haengsel=1,side=-1))])
    W((-5.9,-Z),(-5.9,-2.9),A=GS,B=PU(LEVE),fod=True)
    # ---- mf ----
    W((1.2,-1.7),(1.2,.9),A=PU(HV),B=TV,huller=[('d',1.9,.8,dict(haengsel=1,side=1,v=None))]); W((1.2,.9),(3.4,.9),A=PU(HV),B=TV); W((.4,2.2),(3.4,2.2),A=PU(BLOM),B=PU(HV),huller=[('d',.6,.82,dict(v=None))]); W((.4,2.2),(.4,Z),A=PU(LEVE),B=PU(BLOM))
    # ---- th ----
    W((3.4,-1.1),(X,-1.1),A=PU(LEVE),B=PU(HV),huller=[('p',2.85,1.8),('d',5.95,.8,dict(haengsel=1,side=-1,v=None))]); W((3.4,-2.9),(9.8,-2.9),A=PU(HV),B=PU(HV),huller=[('d',1.5,.85,dict(v=None)),('d',3.8,.75,dict(haengsel=1,side=-1,v=None)),('d',5.65,.85,dict(v=None))]); W((9.8,-2.9),(9.8,-1.1),A=PU(HV),B=PU(SAND))
    W((6.4,-Z),(6.4,-2.9),A=PU(DUEB),B=FL); W((8.0,-Z),(8.0,-2.9),A=FL,B=PU(SAND)); W((8.8,-1.1),(8.8,Z),A=PU(LEVE),B=PU(HV),huller=[('d',6.45,.85,dict(v=None))]); W((8.8,1.9),(X,1.9),A=PU(LIN),B=FL)
    kapper()
    F=fri(OMR); B=lambda *a: sbox(*a); G={}
    def rum(navn,pol,mat,tint=(1,1,1),rot=0): p=pol.intersection(F); G[navn]=p; gulv(p,mat,tint,rot)
    S45=math.radians(45)
    rum('tv-stue',unary_union([B(-X,-.3,-3.4,Z)]),'sildeben',rot=S45); rum('tv-entre',B(-7.9,-2.9,-3.4,-.3),'sildeben',rot=S45); rum('tv-sove',B(-X,-Z,-7.9,-.3),'sildeben',rot=S45); rum('tv-bad',B(-7.9,-Z,-5.9,-2.9),'terrazzo'); rum('tv-kontor',B(-5.9,-Z,-3.4,-2.9),'sildeben',rot=S45)
    rum('kerne',unary_union([B(-3.4,-3.0,3.4,-1.7),B(-3.4,-Z,-.9,-3.0)]),'terrazzo')
    rum('mf-stue',unary_union([B(-3.4,-1.7,1.2,2.2),B(-3.4,2.2,.4,Z),B(1.2,.9,3.4,2.2)]),'sildeben-moerk',rot=S45); rum('mf-bad',B(1.2,-1.7,3.4,.9),'travertin'); rum('mf-sove',B(.4,2.2,3.4,Z),'sildeben-moerk',rot=S45)
    rum('th-gang',B(3.4,-2.9,9.8,-1.1),'sildeben',rot=S45); rum('th-stue',B(3.4,-1.1,8.8,Z),'sildeben',rot=S45); rum('th-sove',B(8.8,1.9,X,Z),'sildeben',rot=S45); rum('th-bad',B(8.8,-1.1,X,1.9),'terrazzo'); rum('th-barn',B(3.4,-Z,6.4,-2.9),'sildeben',rot=S45); rum('th-wc',B(6.4,-Z,8.0,-2.9),'terrazzo'); rum('th-vaer',unary_union([B(8.0,-Z,X,-2.9),B(9.8,-2.9,X,-1.1)]),'sildeben',rot=S45)
    loft(F.difference(B(-3.3,-5.9,3.3,-3.1)),HH)
    P=lambda x,z,ry=0: ved(x,0,z,ry); V,H_=pi/2,-pi/2      # V: front mod +x, H_: front mod -x
    # ================= tv: "Fjord" =================
    with P(-3.51,2.15,H_): M.koekken(3.9,'farve',KGR,'marmor',over=False,taarn=2,vask=-.2,kog=.75,splash=2.7,hylde=1.62,led=6)
    with P(-5.75,2.25,H_): M.koekkenoe(2.5,.95,'marmor',(1,1,1),'farve',KGR,3,h('#b98a5c'),'linned')
    M.frugt(-5.8,.91,1.75); 
    for z in (1.6,2.9): 
        with P(-5.75,z): M.pendel(1.95,'kugle',.13,9)
    with P(-8.35,4.45): M.spisebord(2.1,.95,'valnoed'); M.vase(.1,.745,.05,1,.9); [M.lysestage(.45+.1*i,.745,-.02*i,.07+.04*i) for i in range(2)]
    for i in range(3):
        for s in (-1,1):
            with P(-8.35+(i-1)*.66,4.45+s*(.68+.04*(i%2)),0 if s<0 else pi): M.stol(h('#5c6e70') if s<0 else h('#cdbfa8'),'linned','valnoed')
    with P(-8.35,4.45): M.pendel(2.06,'papir',.30,11)
    with P(-9.95,.42): M.sofa(3.15,1.0,h('#7f959b'),'linned',chaise=-1,puder=[(1.15,h('#d9cbb4'),'boucle'),(.7,RUST,'linned'),(-.35,h('#33505a'),'linned')])
    with P(-9.7,1.95): M.taeppe(3.3,2.5,LIN,h('#8ea2a6'))
    with P(-9.55,1.85): M.sofabord(.46,.36,'travertin'); M.skaal(.1,.36,-.05,.13); 
    with P(-9.0,2.35): M.sofabord(.28,.46,'valnoed')
    with P(-11.15,3.0,2.25): M.laenestol(h('#d8c9ae'),'boucle')
    with P(-10.75,4.55): M.plante(1.9,'figen',h('#cfc6b6'),3)
    with P(-11.55,1.1): M.gulvlampe(1.55,10)
    with P(-9.95,-.236): M.billede(1.5,1.0,0,0,1.62)
    with P(-4.42,-.7,pi): M.skab(1.75,2.4,.58,3,'eg',(1,1,1))
    with P(-5.75,-1.85): M.taeppe(2.2,.8,h('#b9a78f'),h('#6e4a33'))
    with P(-7.83,-2.35,V): M.spejl(.62,.62,0,1.5,rund=True); 
    with P(-7.62,-2.35,V): rkasse(.62,.04,.3,0,.8,0,'valnoed',r=.006,seg=1,sub=.2); [rkasse(.03,.8,.28,s*.27,0,0,'valnoed',r=.004,seg=1,sub=.4) for s in (-1,1)]; M.vase(.12,.84,0,2,.7)
    with P(-9.06,-3.7,H_): M.taeppe(2.9,2.0,LIN); M.seng(1.8,2.05,h('#e9e4da'),'linned',h('#5b7178'),h('#33505a'),2,1.1,1,h('#8ea2a6'))
    for z in (-4.95,-2.45):
        with P(-8.18,z,H_): M.natbord('valnoed',(1,1,1),6)
    with P(-7.965,-3.7,H_): M.billede(1.3,.62,4,0,1.72)
    with P(-9.93,-.67,pi): M.skab(3.75,2.5,.6,7,'farve',h('#d5cfc4'))
    with P(-10.95,-4.75,.8): M.laenestol(h('#c9b79c'),'boucle')
    with P(-11.35,-3.75): M.gulvlampe(1.5,8)
    with P(-7.835,-4.05,V): M.vaskbord(1.1,'valnoed',(1,1,1),'travertin')
    with P(-5.965,-4.35,H_): M.toilet()
    with P(-6.9,-5.87): M.bruser(mat=MSG)
    flade([(-7.83,.02,-4.95),(-6.75,.02,-4.95),(-6.75,2.15,-4.95),(-7.83,2.15,-4.95)],'glas',tosidet=1)
    with P(-5.965,-3.4,H_): M.haandklaede(0,1.5,0,.42,h('#d9cbb4'))
    with P(-4.65,-5.5): M.skrivebord(1.6,.62,'valnoed'); 
    with P(-4.2,-5.6): 
        with ved(0,.74,0): M.bordlampe(6,h('#33505a'))
    with P(-4.7,-4.85,pi): M.kontorstol(h('#5c6e70'))
    with P(-3.68,-3.95,H_): M.reol(1.7,2.15,.32,5,2,'eg',(1,1,1),4)
    with P(-4.75,-4.2): M.taeppe(1.7,1.7,h('#c9b79c'),None,.84)
    with P(-5.55,-5.35): M.plante(1.05,'monstera',h('#8ea2a6'),6)
    # ================= mf: "Rust" =================
    with P(-3.29,.1,V): M.koekken(3.1,'eg',(1,1,1),'travertin',(1,1,1),True,1,vask=.55,kog=-.6,led=7)
    with P(-.75,1.3): M.rundbord(.52,.745,'travertin',(1,1,1),'eg'); M.vase(0,.745,0,3,.7); M.pendel(1.75,'klokke',.2,11,HH,RUST)
    for a in (.6,2.7,4.8):
        with P(-.75+math.sin(a)*.72,1.3+math.cos(a)*.72,a+pi): M.stol(h('#c9b79c'),'linned','eg')
    with P(-2.78,3.95,V): M.sofa(2.15,.92,RUST,'boucle',puder=[(-.6,h('#e2c9b4'),'linned'),(.55,OKR,'linned')])
    with P(-1.55,3.95): M.taeppe(2.0,2.7,h('#e2d3bf'),RUST)
    with P(-1.6,3.95): M.sofabord(.4,.34,'marmor',(1,1,1)); M.skaal(0,.34,.05,.11,RUST)
    with P(.33,3.95,H_): M.tvbaenk(1.7,'eg',(1,1,1),1.25,.4)
    with P(-2.75,5.45): M.plante(1.5,'oliven',TERR,8)
    with P(-3.29,3.95,V): M.billede(.85,1.1,2,-.0,1.72)
    with P(-2.95,2.35): M.gulvlampe(1.5,9)
    with P(.62,-1.29): M.skab(1.02,2.4,.58,2,'eg',(1,1,1))
    with P(-.5,-.85): M.taeppe(.95,.65,h('#8b6a50'))
    with P(3.29,.32,H_): M.vaskbord(.95,'eg',(1,1,1),'marmor')
    with P(3.29,-.72,H_): M.toilet()
    with P(1.95,-1.59): M.bruser()
    flade([(1.27,.02,-.62),(2.45,.02,-.62),(2.45,2.15,-.62),(1.27,2.15,-.62)],'glas',tosidet=1)
    with P(2.4,1.26): M.skab(1.95,2.4,.58,4,'farve',h('#e2c9b4'))
    with P(2.33,3.38): M.taeppe(2.2,2.6,h('#e2d3bf')); M.seng(1.6,2.0,h('#efe6da'),'boucle',h('#c98f78'),RUST,2,1.05,5,h('#d8a79a'))
    with P(2.33,2.27): M.billede(1.1,.6,5,0,1.75)
    with P(3.24,2.62): M.pendel(1.42,'kugle',.085,16)
    with P(1.42,2.44): M.pendel(1.42,'kugle',.085,16)
    # ================= th: "Familie" =================
    with P(3.51,.98,V): M.koekken(3.5,'farve',h('#e8e2d6'),'travertin',(1,1,1),True,1,vask=.4,kog=-.75,led=7)
    with P(6.1,1.0,V): M.spisebord(2.1,.95,'eg',(1,1,1),.2); M.frugt(-.3,.745,0); 
    for i in range(3):
        for s in (-1,1):
            with P(6.1+s*.69,1.0+(i-1)*.66,H_ if s>0 else V): M.stol([h('#c98f3a'),h('#cdbfa8'),h('#cdbfa8')][(i+(s>0))%3],'linned','eg')
    for z in (.45,1.55): 
        with P(6.1,z): M.pendel(1.75,'klokke',.19,12,HH,h('#e8e2d6'))
    with P(5.75,3.38): M.sofa(2.7,.96,h('#d6c8b0'),'linned',puder=[(-.95,OKR,'linned'),(.9,h('#7d8f6a'),'linned'),(.45,HV,'boucle')])
    with P(5.9,4.65): M.taeppe(3.1,2.2,h('#e3d9c6'),None,0,[(z,.05,h('#b9a078')) for z in (-.8,-.5,.5,.8)])
    with P(5.7,4.75): M.sofabord(.5,.34,'eg',(1,1,1)); rkasse(.3,.03,.22,.1,.34,.1,'farve',h('#7d4a3a'),r=.003,seg=1); M.vase(-.18,.34,-.1,0,.6)
    with P(8.73,3.95,H_): M.tvbaenk(1.75,'eg',(1,1,1),1.4,.4)
    with P(4.1,5.05,2.0): M.laenestol(h('#7d8f6a'),'boucle')
    with P(3.95,3.95): M.gulvlampe(1.55,9)
    with P(8.25,.2): M.plante(1.7,'figen',h('#d8cfc0'),12)
    with P(8.73,.9,H_): M.billede(.9,1.15,1,0,1.7)
    with P(4.1,-1.45,pi): M.skab(1.2,2.4,.5,2,'farve',h('#e8e2d6')) 
    with P(6.6,-2.0): M.taeppe(3.6,.8,h('#c9b79c'),h('#7d8f6a'))
    with P(10.35,3.12): M.taeppe(2.5,2.3,h('#e6ddcf')); M.seng(1.6,2.05,h('#efe9de'),'linned',h('#b9a078'),h('#7d8f6a'),2,1.05,9,h('#d6c8b0'))
    for x in (9.28,11.42):
        with P(x,2.2): M.natbord('eg',(1,1,1),6)
    with P(10.35,1.97): M.billede(1.2,.62,6,0,1.75)
    with P(11.15,.0,0): 
        with ved(0,0,-.05,pi/2): M.badekar(1.65,.76); roer([(.55,0,-.55),(.55,.78,-.55),(.55,.86,-.48),(.55,.86,-.28)],.013,8,'metal',MSG)
    with P(10.55,1.835,pi): M.vaskbord(1.15,'eg',(1,1,1),'marmor')
    with P(10.35,-1.035): M.toilet()
    with P(8.865,1.2,V): M.bruser()
    flade([(8.87,.02,.52),(9.95,.02,.52),(9.95,2.15,.52),(8.87,2.15,.52)],'glas',tosidet=1)
    with P(8.865,-.35,V): M.haandklaede(0,1.5,0,.45,OKR)
    # børneværelse
    with P(4.05,-4.95,0): 
        rb=M.rb; rb(.98,.24,2.0,0,.0,0,'eg',(1,1,1),r=.006,seg=1,sub=.4); rkasse(.9,.14,1.9,0,.2,0,'linned',HV,r=.05,sub=.25); M.pyntepude(0,.3,-.75,0,OKR,s=.4,rx=-.6)
        with ved(0,0,.3): M.dyne(.9,1.25,.35,h('#a9bcc4'),fald=.1,seed=4)
        for x in (-.47,.47):
            for z in (-.97,.97): roer([(x,.2,z),(x,1.45,z)],.02,6,'eg')
        for z in (-.97,.97): roer([(-.47,1.45,z),(0,1.95,z),(.47,1.45,z)],.02,6,'eg')
        roer([(0,1.95,-.97),(0,1.95,.97)],.02,6,'eg'); [roer([(x,1.45,-.97),(x,1.45,.97)],.02,6,'eg') for x in (-.47,.47)]
    with P(6.2,-4.4,H_): M.reol(1.5,1.15,.3,3,3,'eg',(1,1,1),31,.9)
    with P(5.2,-4.3): M.taeppe(1.6,1.6,h('#d8a79a'),HV,.79)
    for i,(x,z,s_,c_) in enumerate([(5.1,-4.5,.12,'#c98f3a'),(5.28,-4.42,.1,'#5c6e70'),(5.18,-4.25,.09,'#a5502f'),(5.45,-4.15,.12,'#7d8f6a')]): 
        with P(x,z,i*.7): rkasse(s_,s_,s_,0,.012,0,'farve',h(c_),r=.008,seg=1)
    kugle_=M.kugle; kugle_(.13,5.7,.14,-4.75,'farve',h('#e2c9b4'),14)
    with P(5.0,-5.55): M.skrivebord(1.1,.5,'eg',laptop=False); 
    with P(4.95,-5.0,pi): M.stol(OKR,'linned','eg')
    with P(6.335,-3.75,H_): M.billede(.5,.65,7,0,1.65)
    with P(4.95,-4.55): M.pendel(2.52,'papir',.22,10)
    with P(6.465,-4.9,V): M.toilet()
    with P(7.935,-3.8,H_): M.vaskbord(.7,'farve',h('#e8e2d6'),'marmor')
    with P(7.6,-5.55,0): rkasse(.6,.85,.6,0,0,0,'farve',HV,r=.02,seg=1,sub=.3); rkasse(.6,.85,.6,0,.87,0,'farve',HV,r=.02,seg=1,sub=.3)
    # værelse
    with P(9.2,-4.75,V): M.taeppe(2.2,2.7,h('#cfc0a6')); M.seng(1.4,2.05,h('#dfe3dc'),'linned',h('#7d8f6a'),OKR,2,1.0,13,h('#b9a078'))
    with P(8.38,-3.72,V): M.natbord('eg',(1,1,1),6)
    with P(8.065,-4.75,V): M.billede(.9,.6,3,0,1.65)
    with P(11.55,-2.45,V): M.skrivebord(1.35,.6,'eg'); 
    with P(10.95,-2.45,V): M.kontorstol(h('#b9a078'))
    with P(11.1,-4.6): M.plante(1.35,'monstera',h('#d8cfc0'),17)
    with P(10.03,-1.75,V): M.reol(1.05,2.1,.3,5,1,'eg',(1,1,1),9)
    # ---- gardiner ----
    for x,w in ((-9.35,.95),(-3.95,.75),(3.95,.7),(8.35,.6)): 
        with P(x,5.80): M.gardin(w)
    for x,w,t in ((-.05,.55,h('#eadfce')),(.78,.55,h('#eadfce')),(3.0,.55,h('#eadfce')),(9.2,.6,HV)):
        with P(x,5.80): M.gardin(w,tint=t)
    for z,w in ((-3.1,.7),(-1.15,.0)):
        if w:
            with P(-11.80,z,V): M.gardin(w)
    with P(-10.95,-5.35,.72): M.gardin(.8)
    with P(11.80,2.6,H_): M.gardin(.7)
    with P(11.80,-3.2,H_): M.gardin(.6)
    with P(11.80,-.75,H_): M.gardin(.5); 
    with P(11.80,1.45,H_): M.gardin(.55)
    # ---- spots ----
    with lag('loft'):
        M.spots([(-11,1),(-9.6,1),(-8.2,1),(-10.9,3.2),(-7,.6),(-5,.6),(-4.6,3.4),(-4.6,1.4),(-6.6,5),(-5,5)],HH); M.spots([(-7.1,-1.6),(-5.6,-1.6),(-4.2,-1.6),(-10.8,-2),(-9.2,-1.6),(-10.8,-4.2),(-6.9,-3.5),(-6.9,-5.4),(-4.6,-3.6),(-4.6,-5.2)],HH,13)
        M.spots([(-2.4,-.8),(-2.4,.8),(-.4,-.9),(-2.4,3),(-.8,5),(2.3,-1.1),(2.3,.2),(2.3,1.9),(1.2,4.8),(2.9,4.8),(-.8,3)],HH,13); M.spots([(-2.4,-2.35),(0,-2.35),(2.4,-2.35),(-2.1,-4.5)],HH,12)
        M.spots([(4.6,-.3),(4.6,1.2),(4.6,2.6),(7.8,-.3),(7.8,2.2),(4.6,5.2),(7.6,5.2),(4.6,-2),(6.6,-2),(8.8,-2),(9.6,-.4),(10.9,.9),(11.2,-.6),(9.5,5.1),(11,4.9),(7.2,-3.6),(7.2,-5.2),(4.3,-3.5),(5.9,-5.4),(9.2,-3.4),(11,-3.6),(10.6,-5)],HH,13)
    # ---- altanmøbler ----
    with lag('ude'):
        for x,t in ((-8.6,GRBL),(-2.35,h('#d9a58c')),(6.4,h('#cdbb93'))):
            for s in (-1,1):
                with ved(x+s*.72,0,6.86,-s*.55): M.altanstol(t)
            with ved(x,0,6.9): cyl(.24,.03,0,.46,0,'eg',(.8,.75,.7),n=22); roer([(0,0,0),(0,.46,0)],.02,8,'metal',BRZ); cyl(.16,.015,0,0,0,'metal',BRZ,n=18); M.lysestage(.05,.49,.03,.06)
        for i,(x,w) in enumerate(((-11.2,.0),(-5.4,1.5),(-2.75,.0),(1.9,1.3),(3.95,.9),(9.2,1.4))):
            if w: 
                with ved(x,0,6.52): M.plantekasse(w,.32,.4,i,.5)
        with ved(-10.6,0,6.35,.35): M.plante(1.5,'oliven',h('#cfc6b6'),21)
        with ved(10.9,0,6.15,-.4): M.plante(1.5,'oliven',h('#cfc6b6'),22)
        for x in (-3.4,3.4): 
            for i in range(7): rkasse(.045,2.4,.09,x,0,6.15+i*.17,'eg',(.85,.8,.75),r=.004,seg=1,sub=.6)
    return G
FH=3.15; ALTB=(-14.7,-7.4,14.7,9.0); ALTD=22
def dybde(n,s,etage,L):
    """altanens dybde: bølger hen over facaden, forskudt fra etage til etage (samme formel på siden)"""
    f=max(0,n[1]);b=max(0,-n[1]);sd=1-f-b; return 1.9*f+.55*b+1.15*sd+(.7*f+.12*b+.4*sd)*math.sin(2*pi*s*4/L+etage*.62)
def altan():
    g=Polygon(rrekt(-X-1.15,-Z-.55,X+1.15,Z+1.9,RR+1.0,14)).difference(OMR.buffer(.12)); return [(-.02,g,'deck',1),(FH-.34,g,'eg',-1)]
def meta(G):
    st=[]
    def s(b,n,x,z,tx,tz): st.append(dict(b=b,n=n,p=[x,z],s=[tx,tz]))
    s('tv','stue',-7.15,2.5,-11.6,4.2);s('tv','koekken',-6.9,.55,-3.6,3.4);s('tv','spis',-7.0,3.5,-9.2,6);s('tv','sove',-10.75,-1.6,-8.6,-5.2);s('tv','kontor',-5.35,-3.3,-4.2,-6);s('tv','bad',-6.6,-3.2,-7.2,-6);s('tv','altan',-6.9,6.75,-10,7.6)
    s('mf','stue',-.35,2.95,-3.3,5.0);s('mf','koekken',.55,.6,-3.3,-.5);s('mf','sove',1.0,5.4,2.8,2.6);s('mf','bad',1.62,.55,3.1,-1.6);s('mf','altan',.62,6.68,-1.8,8)
    s('th','spis',7.6,-.35,5.2,2.2);s('th','stue',7.45,3.0,4.6,5.8);s('th','sove',9.35,5.2,10.9,2.6);s('th','bad',9.6,-.45,11.6,1.0);s('th','barn',5.72,-3.42,4.35,-5.6);s('th','vaer',10.6,-3.05,8.9,-5.3);s('th','altan',8.0,6.7,5,7.8)
    gk,k=hus.gangkort(OMR,Polygon(rrekt(-X-.7,-Z-.2,X+.7,Z+1.05,RR+.6,12)).intersection(sbox(-X-1,Z-2.4,X+1,Z+2)),ekstra=[(-3.5,6,-3.3,8),(3.3,6,3.5,8)])
    return dict(gang=gk,gloed=kit.GLOED,FH=FH,HH=HH,st=st,rum={k:round(v.area,1) for k,v in G.items()},plan=hus.planrids(G),omr=[X,Z,RR])
