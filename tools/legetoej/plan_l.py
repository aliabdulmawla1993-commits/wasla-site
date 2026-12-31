# Klodsen: hele butikken. x fra -14 til 14, z fra -10 (bagvæg) til 10 (vinduer mod gaden), y fra 0 til 4,4
import sys,os; HER=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(HER,'../taarn')); sys.path.insert(0,HER)
import json, math, numpy as np
from hus import *
import hus, kit, moebler as M, legetoej as L
from legetoej import *
from matplotlib.textpath import TextPath; from matplotlib.font_manager import FontProperties
X0,X1,Z0,Z1,H=-14,14,-10,10,4.4
KREM=(.92,.88,.80); LOFT=(.90,.885,.85); HVIDT=(.94,.92,.88); STAMME=(1.02,.93,.80)
R_=np.random.default_rng(41)
VARER=[]        # legetøj, der står fremme: [navn,x,y,z,bredde,højde,dybde] -> usynlige trykfelter på siden
SLAGS=['klodser','biler','spil','figurer','bamser','baby','ude','kreativ']
FORM=dict(zip(SLAGS,[1.28,1.5,1.0,.74,.92,1.1,1.2,1.2]))         # forsidens bredde/højde, samme tal som i aesker.mjs
MAAL_=dict(klodser=(.27,.13),biler=(.235,.14),spil=(.30,.085),figurer=(.34,.12),bamser=(.31,.18),baby=(.27,.15),ude=(.31,.20),kreativ=(.265,.085))   # højde, dybde
FARVE=dict(klodser=GUL,biler=BLAA,spil=LILLA,figurer=FERSK,bamser=PINK,baby=MYNTE,ude=GROEN,kreativ=ROED)
VIS=dict(klodser=['klodser','knoptaarn','regnbue'],biler=['bil','bil2','lok','maelkebil','flyver'],spil=['terninger','snurretop','terninger'],figurer=['robot','dukke','raket','dino'],bamser=['bamse','kanin','bamse2'],baby=['stabel','and','badebold','snurretop','regnbue'],ude=['badebold','spand','skateboard'],kreativ=['blyanter','tromme','xylofon'])
STR=dict(klodser=(.34,1.0),knoptaarn=(.20,.86),regnbue=(.42,1.05),bil=(.26,1.15),bil2=(.26,1.15),lok=(.24,1.25),maelkebil=(.40,.95),flyver=(.36,1.0),terninger=(.26,1.25),snurretop=(.17,1.5),robot=(.24,.92),dukke=(.26,1.35),raket=(.24,1.02),dino=(.40,1.05),bamse=(.30,.84),kanin=(.29,.68),bamse2=(.30,.84),stabel=(.17,1.35),**{'and':(.15,1.5)},badebold=(.28,1.0),spand=(.32,1.1),skateboard=(.42,1.0),blyanter=(.13,1.45),tromme=(.22,1.35),xylofon=(.34,1.05))
CW,CH=352/2816,352/2112
def uvf(i,j): e=.6/2816; return (i*CW+e,j*CH+CH*304/352-e,(i+1)*CW-e,j*CH+e)
def aeske(k,j,x,y,z,ry,w,hh,d):
    """æske med tryk: front mod +z før drejning"""
    i=SLAGS.index(k); a,b=w/2,d/2; u0,vb,u1,vt=uvf(i,j); s0=j*CH+CH*(304+3)/352; s1=(j+1)*CH-1.5/2112; m=(s0+s1)/2
    with ved(x,y,z,ry):
        flade([(-a,0,b),(a,0,b),(a,hh,b),(-a,hh,b)],'aeske',(1,1,1),1,2,uv=(u0,vb,u1,vt))
        # siderne: titlen står på højkant
        for sg in(1,-1):
            q=[(sg*a,0,sg*b),(sg*a,0,-sg*b),(sg*a,hh,-sg*b),(sg*a,hh,sg*b)]; o=flade(q,'aeske',(1,1,1),1,2); V=np.tile(np.linspace(0,1,3),2); U=np.repeat([0.,1.],3)
            cu=(i+.5)*CW; lg=min(.96,hh/d*.136)*CW*.5; o['U']=np.stack([cu-lg+2*lg*V,s0+(s1-s0)*U],1)
        o=flade([(-a,hh,b),(a,hh,b),(a,hh,-b),(-a,hh,-b)],'aeske',(1,1,1),1,1); o['U']=np.tile([[i*CW+4/2816,s0+4/2112]],(4,1))+np.array([[0,0],[0,1],[1,0],[1,1]])*1e-4
def skilt(nr,a,b,c,d,nu=2,nv=3):
    """felt i skilte.png: nr 0-3 plakater, 4-7 gangskilte, 8-11 øvrige"""
    e=.8/1920; f=.8/1180
    if nr<4: uv=(nr*.25+e,900/1180-f,(nr+1)*.25-e,f)
    else: q=nr-4; y=900+140*(q//4); uv=((q%4)*.25+e,(y+140)/1180-f,(q%4+1)*.25-e,y/1180+f)
    flade([a,b,c,d],'skilt',(1,1,1),nu,nv,uv=uv)
_fp=FontProperties(fname=os.environ.get('SKRIFT','bagel.ttf'))
def tekst(s,size):
    """bogstaver som flader (shapely), venstrestillet i 0,0"""
    out=[]; x=0
    for t in s:
        tp=TextPath((0,0),t,size=100,prop=_fp); k=size/72.; p=None
        for q in tp.to_polygons():
            if len(q)<4: continue
            g=Polygon(q).buffer(0); p=g if p is None else p.symmetric_difference(g)
        w=TextPath((0,0),t+'|',size=100,prop=_fp).get_extents().x1-TextPath((0,0),'|',size=100,prop=_fp).get_extents().x1
        if p is not None and not p.is_empty: out.append(AF.translate(AF.scale(p.simplify(.6),k*.72,k*.72,origin=(0,0)),x*k*.72,0))
        x+=w+1.2
    return out
def bogstaver(s,size,x,y,z,ry,t,d=.05,midt=True):
    P=tekst(s,size); x1=max(p.bounds[2] for p in P)
    with ved(x,y,z,ry):
        with ved(-x1/2 if midt else 0,0,0):
            for i,p in enumerate(P): 
                for g in(p.geoms if hasattr(p,'geoms') else [p]): staa(g,d,'farve',t[i%len(t)] if isinstance(t,list) else t,r=.006,sub=.5,z=d/2)
def saet(n,x,y,z,ry=0,s=None,lod=None):
    """legetøj på en hylde, med trykfelt"""
    b,s0=STR[n]; s=s or s0; L.LOD[0]=lod or (.72 if n in('bamse','bamse2','kanin') and .9<y<1.6 else .5)
    with ved(x,y,z,ry,s=s): ALT[n]()
    L.LOD[0]=1.
    VARER.append([n,round(x,2),round(y,2),round(z,2),round(b,2),.36,.34])
def fyld(k,x,z,ry,l,y,rk,plys=0):
    """én hylde: x,z er midten af hyldens forkant, varerne vender mod +z før drejning"""
    hh,dd=MAAL_[k]; w=hh*FORM[k]; c,s=math.cos(ry),math.sin(ry); p=-l/2+.05; j=int(R_.integers(6)); n=0; vis=rk in(2,3)
    while p<l/2-.10:
        if plys or (vis and n and R_.random()<.42):
            t=VIS[k][int(R_.integers(len(VIS[k])))]; b=STR[t][0]
            if p+b>l/2-.04: break
            a=p+b/2; qx,qz=x+c*a-s*.20,z-s*a-c*.20; saet(t,qx,y,qz,ry+float(R_.uniform(-.22,.22))+(.45 if t in('lok','maelkebil','bil','bil2') else 0)); p+=b+(.02 if plys else .05); n+=1
            if plys: continue
        m=int(R_.integers(2,5))
        for _ in range(m):
            if p+w>l/2-.03: p=l; break
            a=p+w/2; rk2=int(1+R_.random()*1.6); ind=dd/2+.035+float(R_.uniform(0,.012)); aeske(k,j,x+c*a-s*ind,y,z-s*a-c*ind,ry+float(R_.uniform(-.018,.018)),w-.006,hh,dd); p+=w+.006
        j=(j+int(R_.integers(1,4)))%6; p+=.03; n+=1
LEV=[.13,.56,.99,1.42,1.85]
def reol(x,z0,z1,k1,k2,nr):
    """midterreol: k1 vender mod vest, k2 mod øst"""
    l=z1-z0; zc=(z0+z1)/2
    rkasse(1.02,.11,l-.04,x,0,zc,'farve',MOERK,r=.004,seg=1,sub=.7); rkasse(.03,2.12,l-.04,x,.12,zc,'farve',KREM,r=.003,seg=1,sub=.45)
    for y in LEV: rkasse(1.10,.024,l-.02,x,y-.026,zc,'eg',STAMME,r=.004,seg=1,sub=.45,korn='z')
    rkasse(1.14,.034,l+.02,x,2.27,zc,'eg',STAMME,r=.006,seg=1,sub=.6,korn='z')
    for i in range(1,4): rkasse(1.08,2.16,.026,x,.11,z0+l*i/4,'eg',STAMME,r=.004,seg=1,sub=.45,korn='y')
    for a,ry,q in((z1,0,1),(z0,pi,-1)):       # gavle: afrundet plade med plakat
        with ved(x,0,a,ry):
            staa(AF.translate(Polygon(rrekt(-.63,0,.63,2.46,[.16,.16,.02,.02])),0,0),.05,'farve',FARVE[k1],r=.010,sub=.4,z=.026)
            skilt(nr,(-.54,.20,.0535),(.54,.20,.0535),(.54,2.225,.0535),(-.54,2.225,.0535),3,5)
            rkasse(.03,.34,.03,-.42,2.44,.026,'eg',STAMME,r=.004,seg=1); rkasse(.03,.34,.03,.42,2.44,.026,'eg',STAMME,r=.004,seg=1)
            staa(Polygon(rrekt(-.66,2.66,.66,3.05,.07)),.05,'eg',STAMME,r=.008,sub=.4,z=.026)
            for sg in(1,-1):
                with ved(0,0,.026,0 if sg>0 else pi): skilt(4+nr,(-.62,2.70,.0265),(.62,2.70,.0265),(.62,3.01,.0265),(-.62,3.01,.0265),3,1)
    for f in range(4):
        zz=z0+l*(f+.5)/4; b=l/4-.05
        for r_,y in enumerate(LEV):
            with lag('v%d'%(0 if zz>-2.5 else 1)): fyld(k1,x-.545,zz,-pi/2,b,y,r_,plys=k1=='bamser' and r_ in(1,2,3)); fyld(k2,x+.545,zz,pi/2,b,y,r_)
def vaegreol(p0,l,ry,k,plys=()):
    """vægreol langs en væg: p0 = midten af bagkanten"""
    with ved(p0[0],0,p0[1],ry):
        rkasse(l,.11,.52,0,0,.27,'farve',MOERK,r=.004,seg=1,sub=.8); rkasse(l,2.2,.02,0,.1,.012,'farve',FARVE[k],r=.002,seg=1,sub=.45)
        for y in LEV+[2.29]: rkasse(l,.026,.55,0,y-.028,.285,'eg',STAMME,r=.004,seg=1,sub=.45)
        n=max(1,round(l/2.2)); 
        for i in range(n+1): rkasse(.03,2.26,.56,-l/2+l*i/n,.02,.285,'eg',STAMME,r=.004,seg=1,sub=.45,korn='y')
    c,s=math.cos(ry),math.sin(ry)
    for i in range(n):
        a=-l/2+l*(i+.5)/n; x,z=p0[0]+c*a+s*.555,p0[1]-s*a+c*.555
        with lag('w%s%d'%(k[0],0 if i<n/2 else 1)): [fyld(k,x,z,ry,l/n-.05,y,r_,plys=r_ in plys) for r_,y in enumerate(LEV)]
def podie(x,z,r,hh,t,top=STAMME):
    drej([(r*.96,0),(r*.96,.05)],44,'farve',MOERK,x,0,z); drej([(r-.01,.05),(r,.06),(r,hh-.05),(r-.01,hh-.04)],44,'farve',t,x,0,z); drej([(r+.004,hh-.04),(r+.016,hh-.03),(r+.016,hh-.008),(r+.006,hh),(r*.5,hh),(0,hh)],44,'eg',top,x,0,z)
def skygge(form,*a): 
    """kun til lyset: skygge fra ting, som siden selv tegner (robot, bil, ræv, hest, medarbejder)"""
    o=form(*a); o['kun_bag']=1; o['mat']='vare'; return o
def sky(x,y,z,s=1,seed=0):
    r=np.random.default_rng(seed); K=[(0,0,0,.40),(-.42,-.05,.03,.29),(.42,-.04,-.03,.30),(-.18,.17,-.05,.29),(.20,.19,.05,.27),(-.70,-.12,0,.18),(.72,-.11,0,.19)]
    with ved(x,y,z,float(r.uniform(-.3,.3)),s=s):
        for a,b,c,q in K: el(q,q*.86,q*.86,a,b,c,'skylampe',(1,1,1),12)
        plade(Polygon(rrekt(-.78,-.26,.78,.26,.25)),-.300,-.296,'lys',tuple(np.array(LYS_)*1.0),r=0,sub=.6,bund=True,kun_bag=1)
    for q in(-.38,.38): roer([(x+q*s,y+.1,z),(x+q*s,H,z)],.004,5,'farve',HVIDT)
LYS_=(7.2,6.3,4.9)
def ballon(x,y,z,f,s=1,ry=0):
    a=np.linspace(-pi/2,pi/2,11); pr=[(max(0,math.cos(q)*(.42 if q>0 else .42*(1-.10*(-q/(pi/2))))),math.sin(q)*(.44 if q>0 else .56)) for q in a]
    with ved(x,y,z,ry,s=s):
        for i in range(12): drej([(p,q) for p,q in pr if p>.02 or q>0],3,'farve',f[i%len(f)],a0=i*pi/6,a1=(i+1)*pi/6)
        drej([(.10,-.80),(.13,-.66),(.12,-.655)],14,'eg',BRUN); ring(.13,.012,0,-.66,0,'eg',BIRK,6,16); [roer([(math.cos(b)*.12,-.66,math.sin(b)*.12),(math.cos(b)*.13,-.50,math.sin(b)*.13)],.004,4,'farve',HVID) for b in(.6,2.2,3.8,5.3)]
        roer([(0,.44,0),(0,(H-y)/s,0)],.003,4,'farve',HVID)
def byg():
    hus.nulstil(); VARER.clear(); g='gulv'
    # ---------- gulv med legetøjsvej ----------
    vej=sbox(8.35,Z0+3,10.45,Z1); rund_=Point(9.4,-6.2).buffer(1.05,quad_segs=16); vej=vej.union(rund_)
    ovf=lambda p,t,y,mat='farve',dens=22: oe((0,y,0),(1,0,0),(0,0,1),p,mat,t,dens,0,'ark',n=(0,1,0))
    zebra=[sbox(8.55+i*.30,3.55,8.72+i*.30,4.75) for i in range(6)]; streg=[sbox(9.36,z,9.44,z+.62) for z in np.arange(-6.9,9.2,1.24) if not(3.0<z<4.9 or z<-6.0)]; kant=[sbox(8.43,-5.6,8.49,Z1),sbox(10.31,-5.6,10.37,Z1)]
    hv=unary_union(zebra+streg+kant).intersection(vej); taep=[(Point(2.25,4.6).buffer(.01),PINK)]
    oe((0,0,0),(1,0,0),(0,0,1),sbox(X0,Z0,X1,Z1).difference(vej),'terrazzo',(1.0,.965,.90),30,0,'ark',n=(0,1,0)); ovf(vej.difference(hv),h('#5b7f9c'),0); ovf(hv,(.93,.90,.84),0)
    # ---------- vægge: malet landskab over reolerne ----------
    himmel=h('#bfe2f4'); bakke=[(h('#8fcfa0'),.55,.32,.9,0),(h('#f4c65a'),.42,.26,1.35,1.9),(h('#ef9d7c'),.30,.22,1.05,4.1)]
    def mur(O,du,n,l,huller=None,fase=0.,prik=(),fri=None):
        hel=sbox(0,0,l,H); hel=hel if huller is None else hel.difference(huller); xs=np.linspace(0,l,int(l*5)+1); rest=hel; lagp=[]
        for t,a,b,f,q in bakke[::-1]:
            y=2.36+a+b*np.sin(xs*f*.62+q+fase)+.10*np.sin(xs*1.7+q*2+fase); p=Polygon([(0,0)]+[(l,0)]+[(x,yy) for x,yy in zip(xs[::-1],y[::-1])]).buffer(0); p=p.intersection(rest); lagp.append((p,t)); rest=rest.difference(p)
        krem=sbox(0,0,l,2.30)
        for p,t in lagp:
            for w,c in((p.difference(krem),t),): oe(O,du,(0,1,0),w,'puds',c,15,0,'ark',n=n)
        bund=hel.intersection(krem); r=np.random.default_rng(int(fase*7)+11); C=[]
        for u0,u1 in prik:
            for _ in range(900):
                q=float(r.choice([.09,.13,.18,.25,.33],p=[.25,.25,.22,.18,.10])); a,b=float(r.uniform(u0+q,u1-q)),float(r.uniform(.30+q,2.16-q)); c=Point(a,b).buffer(q,quad_segs=11)
                if all(math.hypot(a-x,b-y)>q+w+.10 for x,y,w,_ in C) and (fri is None or not c.buffer(.06).intersects(fri)): C.append((a,b,q,c))
        for i,(a,b,q,c) in enumerate(C): oe(O,du,(0,1,0),c,'puds',tuple(.62*np.array(REGN[int(r.integers(6))])+.38*np.array(KREM)),17,0,'ark',n=n)
        if C: bund=bund.difference(unary_union([c[3] for c in C]))
        oe(O,du,(0,1,0),bund,'puds',KREM,17,0,'ark',n=n)
        sk=[]; r=np.random.default_rng(int(fase*10)+3)
        for x in np.arange(1.6,l-1.2,3.7): 
            x+=float(r.uniform(-.6,.6)); y=float(r.uniform(3.70,3.98)); s=float(r.uniform(.75,1.15)); sk.append(unary_union([Point(x+a*s,y+b*s).buffer(c*s,quad_segs=9) for a,b,c in((0,0,.24),(-.27,-.05,.17),(.28,-.05,.19),(.10,.10,.18))]).intersection(sbox(0,y-.16*s,l,H)))
        sk=unary_union(sk).intersection(rest); oe(O,du,(0,1,0),rest.difference(sk),'puds',himmel,15,0,'ark',n=n); oe(O,du,(0,1,0),sk,'puds',(.97,.97,.95),15,0,'ark',n=n)
    mur((X0,0,Z0),(1,0,0),(0,0,1),28); mur((X0,0,Z1),(0,0,-1),(1,0,0),20,fase=2.,prik=((.5,6.5),),fri=unary_union([sbox(1.0+i*.62,.55,1.42+i*.62,1.62) for i in range(4)])); mur((X1,0,Z0),(0,0,1),(-1,0,0),20,fase=4.,prik=((6.9,19.5),),fri=unary_union([sbox(8.5,1.55,10.8,2.4)]+[sbox(15.2+i*1.35,.55,15.9+i*1.35,2.1) for i in range(3)]))
    # solen på bagvæggen
    staa(AF.translate(Point(0,0).buffer(.50,quad_segs=16),.0,3.62),.05,'farve',GUL,r=.012,sub=.3,z=Z0+.03); [staa(AF.translate(AF.rotate(rund((-.045,.60),(.045,.60),(.028,.80),(-.028,.80),r=.02),a,origin=(0,0)),0,3.62),.04,'farve',GUL,r=.008,z=Z0+.025) for a in range(0,360,30)]
    # ---------- facade: glas mod gaden ----------
    oe((X1,0,Z1),(-1,0,0),(0,1,0),sbox(0,3.35,28,H),'puds',KREM,12,0,'ark',n=(0,0,-1)); oe((X1,0,Z1),(-1,0,0),(0,1,0),sbox(0,0,12,.42).union(sbox(16,0,28,.42)),'puds',KREM,12,0,'ark',n=(0,0,-1))
    for x in list(np.linspace(-14,-2,5))+list(np.linspace(2,14,5)): rkasse(.12,3.36,.16,min(13.93,max(-13.93,x)),0,Z1+.02,'eg',STAMME,r=.008,seg=1,sub=.45,korn='y')
    for a,b in((-14,-2),(2,14)): rkasse(b-a,.05,.34,(a+b)/2,.40,Z1-.09,'eg',STAMME,r=.008,seg=1,sub=.6); rkasse(b-a,.07,.12,(a+b)/2,3.30,Z1+.02,'eg',STAMME,r=.006,seg=1,sub=.6)
    rkasse(4,.09,.14,0,2.42,Z1+.02,'eg',STAMME,r=.006,seg=1,sub=.6); rkasse(.06,2.42,.08,0,0,Z1+.02,'eg',STAMME,r=.006,seg=1,sub=.5,korn='y'); rkasse(4,.07,.12,0,3.30,Z1+.02,'eg',STAMME,r=.006,seg=1,sub=.6); [roer([(s*.14,.85,Z1-.07),(s*.14,1.45,Z1-.07)],.018,10,'metal',GRAA) for s in(-1,1)]
    plade(Polygon(rrekt(-1.7,8.35,1.7,9.75,.12)),0,.012,'taeppe',MOERK,r=.003,sub=.5,bund=False)
    # klodser og bamser i vinduet
    for x,n,s,ry in((-12.6,'knoptaarn',1.9,2.8),(-11.5,'bamse',1.7,3.4),(-9.0,'raket',1.7,3.0),(-7.6,'regnbue',1.6,3.14),(-4.4,'stabel',2.2,3.),(-3.3,'kanin',1.5,2.9),(3.4,'robot',1.7,3.3),(4.8,'klodser',1.7,3.0),(7.3,'badebold',1.7,3.),(11.9,'dukkehus',1.0,3.14),(13.0,'bamse2',1.7,2.8)):
        with lag('front'): rkasse(.9,.36,.50,x,0,9.52,'farve',REGN[int(abs(x)*3)%6],r=.02,seg=1,sub=.3); saet(n,x,.36,9.50,ry,s,.7)
    # ---------- loft: bjælker og skylamper ----------
    oe((X0,H,Z0),(1,0,0),(0,0,1),sbox(0,0,28,20),'puds',LOFT,11,0,'ark',n=(0,-1,0))
    for z in(-7.4,-2.5,2.5,7.4): rkasse(28,.26,.14,0,H-.26,z,'eg',STAMME,r=.008,seg=1,sub=.7)
    i=0
    for z in(-4.95,0.0,4.95):
        for x in(-11.8,-7.15,-2.45,2.25,6.9,11.6): sky(x,3.78 if abs(z)>1 else 3.86,z+(.35 if i%2 else -.35),1.12,i); i+=1
    # ---------- reoler ----------
    reol(-9.5,-7,2,'klodser','biler',0); reol(-4.8,-7,2,'spil','figurer',1); reol(-.1,-7,2,'bamser','baby',2); reol(4.6,-7,1,'kreativ','spil',3)
    vaegreol((-7.3,Z0),12.6,0,'ude'); vaegreol((6.5,Z0),14.2,0,'kreativ'); vaegreol((X0,-2.5),11,pi/2,'bamser',plys=(1,2,3))
    bogstaver('UDELEG',.62,-7.3,2.62,Z0+.01,0,[ROED,GUL,BLAA,GROEN,PINK,LILLA],.09); bogstaver('KREATIV',.62,6.5,2.62,Z0+.01,0,[BLAA,ROED,GROEN,GUL,LILLA,PINK,FERSK],.09); bogstaver('BAMSER',.62,X0+.01,2.62,-2.5,pi/2,[PINK,LILLA,BLAA,GROEN,GUL,ROED],.09); bogstaver('NYHEDER',.62,X0+.01,2.62,6.5,pi/2,[ROED,GUL,GROEN,BLAA,LILLA,PINK,FERSK],.09)
    # skateboards og drager på væggen
    with lag('front'):
        for i,t in enumerate((ROED,GUL,BLAA,GROEN)):
            with ved(X0+.145,1.08,8.79-i*.62,0,0,pi/2,s=1.9): L.LOD[0]=.8; skateboard(t); L.LOD[0]=1.
            VARER.append(['skateboard',X0+.12,.70,round(8.79-i*.62,2),.3,.78,.3])
    with lag('hoejre'):
        for i in range(3):
            with ved(X1-.05,1.42,5.55+i*1.35,-pi/2,s=1.75): drage()
            VARER.append(['drage',X1-.1,.75,round(5.55+i*1.35,2),.6,1.25,.3])
    # ---------- KLODSEN i store klodser over midtergangen ----------
    with lag('top'):
        f=[ROED,GUL,BLAA,GROEN,PINK,LILLA,FERSK]
        rkasse(4.66,.08,.48,0,3.16,1.62,'eg',STAMME,r=.012,seg=1,sub=.5); [roer([(x,3.2,1.62),(x,H,1.62)],.012,8,'farve',HVIDT) for x in(-2.24,2.24)]
        for i,c in enumerate('KLODSEN'):
            x=-1.86+i*.62
            with ved(x,3.24,1.62,(.05,-.07,.04,-.03,.08,-.05,.03)[i]):
                rkasse(.55,.55,.46,0,0,0,'farve',f[i],r=.045,seg=2,sub=.3)
                for ry in(0,pi):
                    with ved(ry=ry): bogstaver(c,.48,0,.10,.23,0,HVID,.03)
        for x,n,s,ry in((-9.5,'maelkebil',2.6,.5),(-4.8,'terninger',3.0,.3),(4.6,'tog',1.9,.35)):
            with ved(x,2.304,.9 if x<4 else 0,ry,s=s): ALT[n]()
        for x,z,n,s,ry in((-9.5,-3.6,'knoptaarn',1.9,.4),(-4.8,-3.4,'dino',2.4,1.2),(-.1,-3.5,'kanin',1.6,.6),(-.1,-5.2,'stabel',2.4,0),(4.6,-3.9,'tromme',2.4,0),(-9.5,-5.8,'flyver',2.2,.8),(-4.8,-5.7,'robot',1.7,.4)):
            L.LOD[0]=.6
            with ved(x,2.304,z,ry,s=s): ALT[n]()
            L.LOD[0]=1.
    # ---------- kæmperne ved gavlene ----------
    with lag('front'):
        with ved(-.1,0,2.72,.0,s=3.35): bamse(HONNING,sl=ROED,n=26)
        for i,(x,z) in enumerate(((3.62,1.45),(3.42,1.82))): stor_blyant([GROEN,GUL][i],1.95-.35*i,.10) if False else None
        for x,z,t,hh in((3.60,1.32,BLAA,2.1),(3.44,1.60,GUL,1.7),(5.62,1.32,GROEN,1.9),(5.80,1.62,PINK,1.5)):
            with ved(x,0,z,.2): stor_blyant(t,hh,.095)
        # Kapløbet: birkebord med tre store æsker og en terning
        plade(Polygon(rrekt(3.75,1.36,5.45,2.02,.10)),.70,.745,'eg',STAMME,r=.008,sub=.3); [cyl(.028,.70,x,0,z,'eg',STAMME,r2=.036,n=12) for x in(3.92,5.28) for z in(1.50,1.88)]
        for i,x in enumerate((4.05,4.60,5.15)): aeske('spil',0,x,.745,1.66,(.10,0,-.08)[i],.46,.46,.11)
        with ved(4.36,.745,1.90,.5): terning(.10,GUL,MOERK)
        with ved(4.86,.745,1.92,-.3): terning(.10,ROED,HVID)
    # ---------- nyheder på podier ----------
        PD=dict(car=(-12.2,5.3,.55,.55,GUL),truck=(-9.95,7.75,.62,.45,HIMMEL),robot=(-7.4,6.3,.66,.40,ROED),fox=(-12.2,7.9,.50,.50,GROEN),horse=(-10.35,5.35,.52,.50,LILLA),bricks=(-9.5,3.35,.62,.36,BLAA),teddy=(-12.5,1.9,.55,.40,PINK) if False else (-12.55,3.25,.52,.40,PINK))
        for n,(x,z,r,hh,t) in PD.items(): podie(x,z,r,hh,t)
        with ved(-9.95,.45,7.75,-.45,s=2.05): maelkebil()
        with ved(-9.5,.36,3.35,.35,s=1.75): knoptaarn()
        with ved(-9.05,.36,3.62,-.4,s=1.35): knopklods(4,2,ROED,0,0,0); knopklods(2,2,GUL,.02,.048,0)
        with ved(-9.86,.36,3.66,.7,s=1.35): knopklods(3,2,GROEN)
        with ved(-12.55,.40,3.25,.45,s=1.55): bamse(HONNING)
        # skygger af det, siden selv tegner
        skygge(el,.24,.12,.13,-12.2,.69,5.3); skygge(el,.24,.40,.20,-7.4,.88,6.3); skygge(el,.09,.13,.24,-12.2,.66,7.9); skygge(el,.24,.15,.10,-10.35,.70,5.35)
    # ---------- boldbassin ----------
        x,z,r=-2.6,6.2,1.5; n=12
        for i in range(n): a0,a1=i*2*pi/n+.001,(i+1)*2*pi/n-.001; t=np.linspace(0,2*pi,13); pr=[(r+math.cos(q)*.13,.42+math.sin(q)*.115) for q in t]; drej(pr,5,'linned2',REGN[i%6],x,0,z,a0=a0,a1=a1); drej([(r+.10,0),(r+.115,.02),(r+.115,.36)],5,'linned2',tuple(np.array(REGN[(i+3)%6])*1.0),x,0,z,a0=a0,a1=a1); drej([(r-.105,.40),(r-.105,.02)],5,'linned2',HVIDT,x,0,z,a0=a0,a1=a1)
        drej([(0,.02),(r-.1,.02)],36,'farve',HIMMEL,x,0,z); skygge(lambda: plade(Point(x,z).buffer(r-.12,quad_segs=10),.02,.30,'farve',(.7,.55,.5),r=0,sub=.5))
    # ---------- badeænder ----------
        x,z=4.6,4.35; drej([(.60,0),(.66,.02),(.76,.50),(.775,.53),(.74,.53),(.63,.05),(0,.05)],40,'blank2',HVIDT,x,0,z); skygge(lambda: plade(Point(x,z).buffer(.70,quad_segs=10),.40,.45,'farve',(.25,.62,.70),r=0,sub=.5))
    # ---------- byggebordet ----------
        x,z=6.95,-3.3; drej([(.70,.60),(.78,.61),(.79,.625),(.79,.645),(.78,.655),(0,.655)],40,'eg',STAMME,x,0,z); [cyl(.035,.60,x+math.cos(a)*.52,0,z+math.sin(a)*.52,'eg',STAMME,r2=.05,n=12) for a in np.arange(4)*pi/2+.78]
        with ved(x,.655,z,.2): rkasse(.82,.016,.82,0,0,0,'blank2',h('#8ccf9a'),r=.004,seg=1,sub=.2)
        with ved(x,.671,z,.2,s=1.25):
            for a,c,e,t,l,ry in((-.16,-.16,2,ROED,0,0),(-.08,-.16,2,GUL,0,0),(0,-.16,2,ROED,0,0),(.08,-.16,2,GUL,0,0),(-.12,-.16,2,BLAA,1,0),(-.04,-.16,2,HVID,1,0),(.04,-.16,2,BLAA,1,0),(-.16,-.08,2,GROEN,0,0),(-.16,0,2,BLAA,0,0),(-.16,-.08,2,GUL,1,0),(-.16,-.16,2,ROED,2,0),(-.16,-.16,1,GUL,3,0),(.08,-.16,2,ROED,2,0),(.08,-.16,1,GUL,3,0),(.10,.10,2,PINK,0,.6),(.04,.16,1,GROEN,0,.2),(-.04,.12,2,HVID,0,-.5),(.18,.0,1,BLAA,0,.9)): knopklods(e,e,t,a,l*.048,c,ry=ry,n=8)
        for i,(a,t) in enumerate(((.5,ROED),(2.1,GUL),(3.7,BLAA),(5.3,GROEN))): cyl(.17,.30,x+math.cos(a)*1.06,0,z+math.sin(a)*1.06,'farve',t,r2=.15,n=22,b=.02); drej([(.15,.30),(.155,.33),(.13,.35),(0,.355)],22,'linned',HVIDT,x+math.cos(a)*1.06,0,z+math.sin(a)*1.06)
        staa(Polygon(rrekt(x-.62,1.62,x+.62,1.98,.07)),.04,'eg',STAMME,r=.008,sub=.4,z=z-.95); [rkasse(.035,1.70,.035,x+s*.5,0,z-.95,'eg',STAMME,r=.005,seg=1,korn='y') for s in(-1,1)]
        for ry,o in((0,.0215),(pi,.0215)):
            with ved(x,0,z-.95,ry): skilt(10,(-.58,1.655,o),(.58,1.655,o),(.58,1.945,o),(-.58,1.945,o),3,1)
    # ---------- racerbanen ----------
    with lag('hoejre'):
        x,z=12.05,-.4; plade(Polygon(rrekt(x-1.05,z-2.3,x+1.05,z+2.3,.22)),.62,.68,'eg',STAMME,r=.010,sub=.35); [cyl(.045,.62,x+a*.82,0,z+b*2.0,'eg',STAMME,r2=.06,n=12) for a in(-1,1) for b in(-1,0,1)]
        b=BANE(x,z); yd=b.buffer(.135,quad_segs=8); graes=Polygon(rrekt(x-.98,z-2.23,x+.98,z+2.23,.18)).difference(yd.buffer(-.004)); [plade(q,.68,.686,'taeppe',h('#6fbf7e'),r=0,sub=.24) for q in graes.geoms]; plade(yd,.686,.700,'farve',h('#3b4150'),r=.003,sub=.22); [plade(b.parallel_offset(o,'left').buffer(.0045) if False else LineString(b.coords).buffer(.135-.004).exterior.buffer(.006),.700,.7025,'farve',HVID,r=0,sub=.3) for o in(0,)]
        for q in np.linspace(0,1,60)[:-1:2]: p,p2=b.interpolate(q,normalized=True),b.interpolate(q+.008,normalized=True); plade(LineString([p,p2]).buffer(.006,cap_style=2),.700,.7022,'farve',GUL,r=0,sub=.5)
        for a,c,s in((-.30,-1.2,1.),(.10,-.95,.8),(-.2,.9,1.1),(.22,1.25,.9),(.0,.05,1.)): cyl(.014*s,.07*s,x+a,.686,z+c,'eg',BRUN,n=8); el(.055*s,.085*s,.055*s,x+a,.686+.13*s,z+c,'farve',GROEN,12)
        with ved(x+.30,.686,z+.15,.4,s=.55): dukkehus() if False else klodser(2)
        staa(rund((-.34,0),(-.30,0),(-.30,.34),(.30,.34),(.30,0),(.34,0),(.34,.46),(-.34,.46),r=.012),.03,'farve',ROED,r=.006,z=0) if False else None
        with ved(X1-.03,1.70,z,-pi/2): staa(Polygon(rrekt(-.95,0,.95,.60,.08)),.04,'eg',STAMME,r=.008,sub=.4,z=.02); skilt(9,(-.90,.05,.0415),(.90,.05,.0415),(.90,.55,.0415),(-.90,.55,.0415),4,2)
        # dukkehuse på en lav reol, og cykler
        rkasse(.52,.62,3.3,X1-.28,0,-5.2,'eg',STAMME,r=.01,seg=1,sub=.4,korn='z'); [rkasse(.02,.50,.98,X1-.545,.06,-5.2+(i-1)*1.08,'farve',[PINK,MYNTE,GUL][i],r=.006,seg=1,sub=.3) for i in range(3)]
        for i,s in enumerate((1.25,1.0,1.1)): saet('dukkehus',X1-.28,.62,-6.3+i*1.12,-pi/2+(.05,-.04,.06)[i],s) if 'dukkehus' in STR else None
        for i,t in enumerate((MYNTE,ROED,GUL,LILLA)):
            L.LOD[0]=.7
            with ved(12.35,0,3.2+i*.52,-.5 if i%2 else -.42,s=1.55): loebecykel(t)
            L.LOD[0]=1.
        rkasse(1.2,.05,2.2,12.35,0,3.98,'eg',STAMME,r=.01,seg=1,sub=.4) if False else None
        with ved(13.1,0,7.6,-.8,s=1.0): drej([(0,.0),(.34,0),(.38,.62),(.36,.62),(.33,.03),(0,.03)],26,'eg',BRUN); [el(.14,.14,.14,math.cos(a)*q,.58+dy,math.sin(a)*q,'blank2',t,14) for a,q,dy,t in((0,.17,0,ROED),(2.1,.17,.01,GUL),(4.2,.17,0,BLAA),(1,.02,.14,GROEN))]
    # ---------- kassen ----------
        x,z=10.6,6.6; k=.372
        for i in range(7):
            for j in range(2): rkasse(k-.006,.455,.42,x-3*k+i*k,.04+j*.462,z+.18,'farve',REGN[(i+j*3)%6],r=.028,seg=1,sub=.24)
        rkasse(2.60,.90,.42,x,.04,z-.20,'eg',STAMME,r=.01,seg=1,sub=.4); rkasse(2.5,.05,.72,x,0,z,'farve',MOERK,r=.004,seg=1); plade(Polygon(rrekt(x-1.40,z-.47,x+1.40,z+.47,.10)),.965,1.015,'eg',STAMME,r=.010,sub=.3)
        rkasse(.20,.012,.16,x-.55,1.015,z-.05,'farve',MOERK,r=.004,seg=1); rkasse(.03,.20,.03,x-.55,1.02,z-.07,'farve',MOERK,r=.006,seg=1)
        with ved(x-.55,1.20,z-.05,0,-.18): rkasse(.42,.28,.022,0,0,0,'farve',MOERK,r=.008,seg=1)
        rkasse(.10,.05,.17,x+.12,1.015,z+.20,'farve',MOERK,r=.012,seg=1); drej([(0,0),(.085,0),(.10,.03),(.10,.16),(.085,.19),(.082,.19),(.095,.16),(.095,.035),(0,.02)],22,'blank2',h('#cfe6ea'),x+.95,1.015,z+.12); [el(.028,.028,.028,x+.95+math.cos(a)*q,1.07+dy,z+.12+math.sin(a)*q,'blank2',t,10) for a,q,dy,t in((0,.05,0,ROED),(1.3,.05,.0,GUL),(2.6,.05,.0,BLAA),(3.9,.05,0,GROEN),(5.1,.05,0,PINK),(.6,.03,.05,LILLA),(2.6,.03,.05,ROED),(4.7,.03,.05,GUL))]
        for i,t in enumerate((ROED,BLAA,GUL,GROEN)):       # gavepapir
            with ved(x+1.86,.25+.0,z-.35+i*.2,0,0,0): cyl(.055,.95,0,0,0,'farve',t,n=16)
        drej([(0,.0),(.0,.0)],3,'farve',ROED) if False else rkasse(.30,.26,.92,x+1.86,0,z-.05,'eg',STAMME,r=.01,seg=1,sub=.3)
        for y0 in(0,):
            staa(Polygon(rrekt(x-.75,2.60,x+.75,3.06,.08)),.05,'eg',STAMME,r=.008,sub=.4,z=z); [roer([(x+s*.6,3.05,z),(x+s*.6,H,z)],.006,6,'farve',HVIDT) for s in(-1,1)]
            for ry in(0,pi):
                with ved(x,0,z,ry): skilt(8,(-.70,2.64,.0265),(.70,2.64,.0265),(.70,3.02,.0265),(-.70,3.02,.0265),3,1)
        skygge(el,.20,.88,.16,x,.90,5.72)
    # ---------- under loftet: togskinner og balloner ----------
    with lag('top'):
        y=3.45; xa,xb,za,zb=X0+1.6,X1-1.6,Z0+1.6,Z1-1.8; sp=Polygon(rrekt(xa-.13,za-.13,xb+.13,zb+.13,.9)).difference(Polygon(rrekt(xa+.13,za+.13,xb-.13,zb-.13,.68))); plade(sp,y-.05,y-.012,'eg',STAMME,r=.006,sub=.5)
        for o in(-.075,.075): q=np.array(rrekt(xa-o,za-o,xb+o,zb+o,.80 +o)); 
        for o in(-.075,.075): c=Polygon(rrekt(xa-o,za-o,xb+o,zb+o,.80+o)).exterior; plade(c.buffer(.010),y-.012,y+.004,'farve',BRUN,r=0,sub=.7)
        for x in np.arange(xa+.9,xb-.5,3.02): [roer([(x,y,zz),(x,H,zz)],.007,5,'farve',HVIDT) for zz in(za-.12,za+.12,zb-.12,zb+.12)]
        for zz in np.arange(za+1.2,zb-.6,3.1): [roer([(x,y,zz),(x,H,zz)],.007,5,'farve',HVIDT) for x in(xa-.12,xa+.12,xb-.12,xb+.12)]
        ballon(-7.15,3.30,-3.2,[ROED,HVID,GUL,HVID],1.05); ballon(2.3,3.32,-4.6,[BLAA,HVID],1.0,.3); ballon(7.2,3.25,3.3,[GUL,FERSK,ROED],1.15,.6); ballon(-6.0,3.35,5.0,[GROEN,HVID,MYNTE,HVID],.95,.2)
def BANE(x,z):
    """racerbanens midterlinje som lukket kurve (bruges også på siden)"""
    P=np.array([(-.62,-1.75),(.0,-1.95),(.62,-1.72),(.70,-1.05),(.42,-.45),(.52,.25),(.72,.95),(.55,1.70),(.0,1.92),(-.55,1.70),(-.70,1.05),(-.42,.45),(-.62,-.15),(-.74,-.95)]); n=len(P); out=[]
    for i in range(n):
        a,b,c,d=P[i-1],P[i],P[(i+1)%n],P[(i+2)%n]
        for t in np.linspace(0,1,9)[:-1]: out.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    out.append(out[0]); return LineString(np.array(out)+[x,z])
STR['dukkehus']=(.62,1.0)
if __name__=='__main__':
    byg(); import collections; c=collections.Counter(); 
    for o in kit.OBJ: c[(o['lag'],o['mat'],o['slags'],bool(o.get('kun_bag')))]+=len(o['T'])
    for k,v in sorted(c.items(),key=lambda q:-q[1])[:40]: print(v,k)
    print('i alt',sum(v for k,v in c.items() if not k[3]),'stykker',len(kit.OBJ),'varer',len(VARER),'øer',len(hus.OE))
