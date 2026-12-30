# Kælderen: rummet omkring varerne. x fra -6 til 6, z fra -4 (bagvæg) til 4 (vinduer), y fra 0 til 3,2
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../taarn'))      # kit.py, hus.py og moebler.py deles med tårnet
import json, math, numpy as np
from hus import *
import hus, kit, moebler as M
kit.MAAL.update(mursten=1.2,beton=2.4)
pi=math.pi; h=M.h; H=3.2
CREME=h('#efe8da'); PETROL=h('#1f5f66'); TERRA=h('#c8613c'); SENNEP=h('#dc9a2e'); SALVIE=h('#87a07a'); BLUSH=h('#e6a58c'); BLAA=h('#2f4f86'); LILLA=h('#8a83b8'); KORAL=h('#e0684c'); SKOV=h('#3f6b4f'); KUL=(.052,.047,.044); EG=(.86,.74,.60)
BUE_BAG=[(-4.5,SENNEP),(-2.7,SALVIE),(-.9,TERRA),(.9,PETROL),(2.7,KORAL),(4.5,BLAA)]; BUE_VEN=[(-2.6,SENNEP),(-.85,KORAL),(.9,LILLA),(2.6,SKOV)]
SPOT=[]       # (sted, retning, styrke, halvvinkel)
def spot(x,y,z,tx,ty,tz,i,v): d=np.array([tx-x,ty-y,tz-z],float); d/=np.linalg.norm(d); SPOT.append((np.array([x,y,z],float)+d*.09,d,i,v))
def bue(c,r,top,n=22): a=np.linspace(0,pi,n); return Polygon([(c+r,0)]+[(c+math.cos(t)*r,top-r+math.sin(t)*r) for t in a]+[(c-r,0)])
def ring(c,r1,r2,n=30): a=np.linspace(0,pi,n); return Polygon([(c+math.cos(t)*r1,math.sin(t)*r1) for t in a]+[(c+math.cos(t)*r2,math.sin(t)*r2) for t in a[::-1]])
def byg():
    hus.nulstil(); SPOT.clear()
    # gulv: slebet beton med snit
    oe((-6,0,-4),(1,0,0),(0,0,1),sbox(0,0,12,8),'beton',(1.10,1.08,1.04),46,0,'ark',n=(0,1,0))
    for x in (-3,0,3): flade([(x-.004,.0012,4),(x+.004,.0012,4),(x+.004,.0012,-4),(x-.004,.0012,-4)],'farve',(.11,.10,.095),1,16)
    flade([(-6,.0012,.004),(6,.0012,.004),(6,.0012,-.004),(-6,.0012,-.004)],'farve',(.11,.10,.095),24,1)
    # vægge: hvidmalet murværk med malede buer bag tøjet
    def mur(O,du,n,L,buer):
        w=sbox(0,0,L,H)
        for pol,_ in buer: w=w.difference(pol)
        oe(O,du,(0,1,0),w,'mursten',CREME,62,0,'ark',n=n)
        for pol,t in buer: oe(O,du,(0,1,0),pol,'mursten',tuple(np.array(t)*1.16),62,0,'ark',n=n)
    mur((-6,0,-4),(1,0,0),(0,0,1),12,[(bue(x+6,.70,2.44),t) for x,t in BUE_BAG])
    mur((-6,0,4),(0,0,-1),(1,0,0),8,[(bue(4-z,.70,2.44),t) for z,t in BUE_VEN])
    c=4-.7; mur((6,0,-4),(0,0,1),(-1,0,0),8,[(ring(c,1.62,2.18).intersection(sbox(0,0,8,H)),SENNEP),(ring(c,1.06,1.62),TERRA),(ring(c,.0,1.06).buffer(0) if False else Polygon([(c+math.cos(t)*1.06,math.sin(t)*1.06) for t in np.linspace(0,pi,26)]),BLUSH),(bue(6.62,.98,2.44),PETROL)])
    # facade: mur over og under vinduet, stolper og karm
    for y0,y1 in ((0,.35),(2.60,H)): oe((6,0,3.95),(-1,0,0),(0,1,0),sbox(0,y0,12,y1),'mursten',CREME,34,0,'ark',n=(0,0,-1))
    ST=(.050,.047,.045)
    for x in (-5.96,-3,0,3,5.96): rkasse(.08,2.25,.10,x,.35,3.96,'farve',ST,r=.006,seg=1,sub=.35)
    for y in (.33,2.56): rkasse(12,.06,.13,0,y,3.95,'farve',ST,r=.006,seg=1,sub=.5)
    rkasse(12,.05,.20,0,.346,3.88,'eg',EG,r=.008,seg=1,sub=.4)
    # loft med rør og kabelbakke
    oe((-6,H,-4),(1,0,0),(0,0,1),sbox(0,0,12,8),'farve',KUL,14,0,'ark',n=(0,-1,0))
    GAL=(.30,.29,.28); kit.roer([(-6,2.98,-.95),(6,2.98,-.95)],.145,26,'blank',GAL) if False else kit.roer([(x,2.98,-.95) for x in np.linspace(-6,6,49)],.145,22,'farve',(.21,.205,.20))
    for x in np.linspace(-5.2,5.2,9): kit.roer([(x-.02,2.98,-.95),(x+.02,2.98,-.95)],.155,22,'farve',(.26,.255,.25)); kit.roer([(x+.3,3.12,-.95),(x+.3,3.2,-.95)],.008,5,'farve',(.1,.1,.1))
    for z in (1.42,1.54): kit.roer([(x,3.12,z) for x in np.linspace(-6,6,13)],.028,8,'farve',(.10,.095,.09))
    # lysrør i loftet: tre lange linjer ind mod varerne
    for x in (-3.3,-.55,3.55):
        rkasse(.052,.034,4.9,x,2.796,.55,'farve',(.06,.056,.053),r=.006,seg=1,sub=.35); rkasse(.034,.016,4.84,x,2.781,.55,'lys',(1.0*9,.80*9,.58*9),r=.004,seg=1,sub=.22)
        for z in (-1.5,.55,2.6): kit.roer([(x,2.83,z),(x,H,z)],.0025,4,'farve',(.1,.1,.1))
    # skiltets varme skær på væggen (skiltet selv tegnes på siden, så navnet kan skiftes)
    rkasse(3.0,.012,.012,0,2.90,-3.66,'lys',(17,6.6,3.7),r=.002,seg=1,sub=.2,kun_bag=1)
    # lamperne over bordet og ved indgangen (selve lamperne er færdige modeller)
    for x,z in ((1.4,.6),(2.4,.6),(.1,2.4)): drej([(0,0),(.115,0)],16,'lys',(15,10.8,6.9),x,2.312,z,kun_bag=1)
    # tæpper
    def taeppe(pol,t,k,i=.10,b=.07): oe((0,.0125,0),(1,0,0),(0,0,1),pol.buffer(-.004),'taeppe',t,56,0,'ark',n=(0,1,0)); plade(pol,0,.0115,'taeppe',t,r=.003,sub=.4,bund=False); k and plade(pol.buffer(-i,join_style=2).difference(pol.buffer(-i-b,join_style=2)),.0115,.0165,'taeppe',k,r=0,sub=.35,bund=False)
    taeppe(sbox(.35,-.62,3.45,1.82),PETROL,CREME); cir=lambda x,z,r: Polygon([(x+math.cos(a)*r,z+math.sin(a)*r) for a in np.linspace(0,2*pi,61)[:-1]]); taeppe(cir(-4.32,2.62,1.30),TERRA,BLUSH,.12,.16); taeppe(sbox(-3.25,-.02,-.35,1.22),SENNEP,CREME,.09,.05)
    with ved(-5.52,0,3.58,0): M.gulvlampe(1.62,13)
    # fodpaneler
    for a,b,ry in (((-6,-3.99),(6,-3.99),0),((-5.99,-4),(-5.99,4),pi/2),((5.99,-4),(5.99,4),pi/2)):
        L=math.hypot(b[0]-a[0],b[1]-a[1])
        with ved((a[0]+b[0])/2,0,(a[1]+b[1])/2,ry): rkasse(L,.095,.022,0,0,0,'farve',(.055,.050,.047),r=.004,seg=1,sub=.35,bund=False)
    # spots: samme steder som på siden
    for x in (-4.5,-2.7,-.9,.9,2.7,4.5): spot(x*.92,H-.12,-2.6,x,1.6,-4,30,.42)
    for z in (-2.6,-.85,.9,2.6): spot(-4.3,H-.12,z,-6,1.6,z,30,.42)
    for z in (-1.7,.3): spot(4.3,H-.12,z,6,1,z,36,.55)
    spot(4.3,H-.12,2.35,6,1.15,2.55,34,.62)
    spot(-1.8,H-.12,1.9,-1.8,1.2,.6,46,.6); spot(1.9,H-.12,1.8,1.9,.8,.6,30,.6)
    spot(3.1,H-.12,-1.9,5.2,1.1,-3.48,30,.50); spot(1.5,H-.12,.3,0,1.05,-1.55,28,.40); spot(2.9,H-.12,2.3,4.0,.9,2.3,24,.62)      # prøverum, podie og kasse
    # varer og møbler: kaster skygge og lys tilbage, men tegnes af siden selv
    # TOMT=1: rummet uden varer, vises, til tøjet er hængt op, så der ikke står skygger af noget, der ikke er kommet endnu
    J=[] if os.environ.get('TOMT') else json.load(open('ud/inventar.json')); B=b'' if not J else open('ud/inventar.bin','rb').read()
    for m in J:
        P=np.frombuffer(B,np.float32,m['nv']*3,m['p']).reshape(-1,3).astype(float); T=np.frombuffer(B,np.uint32,m['ni'],m['i']).reshape(-1,3).astype(int); a=P[T[:,0]]; f=np.cross(P[T[:,1]]-a,P[T[:,2]]-a); g=np.linalg.norm(f,axis=1)>1e-9; T=T[g]; f=f[g]
        if len(T)==0: continue
        kit.OBJ.append(dict(P=P,N=np.tile([0,1.,0],(len(P),1)),U=np.zeros((len(P),2)),T=T,mat='vare',tint=tuple(min(.9,c) for c in m['c']),lag='inv',slags='v',kun_bag=1))
