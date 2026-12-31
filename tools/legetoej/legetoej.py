# Klodsen: legetøjet. Hvert stykke står i (0,0) med front mod +z og er bygget i naturlig størrelse (meter). Placeres med ved(...)
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../taarn'))
import math, numpy as np
from kit import *
from kit import _net
import kit, moebler as M
from moebler import h
from shapely import affinity as AF
pi=math.pi
LOD=[1.0]       # 1 = helt fint, .5 = til hylderne (færre trekanter)
_n=lambda n,m: max(m,int(round(n*LOD[0])))
_cyl,_drej,_roer,_rkasse,_plade=kit.cyl,kit.drej,kit.roer,kit.rkasse,kit.plade
def cyl(r,h,x=0,y=0,z=0,mat='farve',tint=(1,1,1),r2=None,n=20,b=.004,**k): return _cyl(r,h,x,y,z,mat,tint,r2,_n(n,6),b,**k)
def drej(prof,n=24,*a,**k):
    if LOD[0]<.7 and len(prof)>12: prof=list(prof)[::2]+([prof[-1]] if len(prof)%2==0 else [])
    return _drej(prof,_n(n,3) if abs(k.get('a1',7)-k.get('a0',0))<3 else _n(n,7),*a,**k)
def roer(pts,r=.01,n=8,*a,**k): return _roer(pts,r,_n(n,4),*a,**k)
def rkasse(w,h,d,x=0,y=0,z=0,mat='farve',tint=(1,1,1),r=.012,seg=2,sub=.3,**k): return _rkasse(w,h,d,x,y,z,mat,tint,r,1 if LOD[0]<.7 else seg,sub,**k)
def plade(pol,*a,**k):
    if LOD[0]<.7:
        pol=pol if hasattr(pol,'exterior') else Polygon(pol); pol=pol.simplify(.0016); k['sub']=max(.2,k.get('sub',.35))
    return _plade(pol,*a,**k)
ROED=h('#e0442c');GUL=h('#f6b92c');BLAA=h('#3a8bd6');GROEN=h('#43a868');PINK=h('#f28fb0');LILLA=h('#8f7bd6');PETROL=h('#1f6670');FERSK=h('#f7a673');MYNTE=h('#8ed2bf');HIMMEL=h('#9fd2f2');CREME=h('#f8f0e2');MOERK=h('#23283c');BRUN=h('#9a6238');HONNING=h('#d99a4e');GRAA=h('#9aa1ab');HVID=h('#fbf8f2')
BIRK=(1.00,.90,.76); REGN=[ROED,FERSK,GUL,GROEN,BLAA,LILLA]
def el(a,b,c,x=0,y=0,z=0,mat='farve',t=HVID,n=14,ry=0,rx=0,rz=0,**k):
    n=_n(n/2,3)*2 if LOD[0]<.99 else n; th=np.linspace(-pi/2,pi/2,n//2+1); ph=np.linspace(0,2*pi,n+1); A,B=np.meshgrid(ph,th,indexing='ij'); A=A.ravel();B=B.ravel(); q=np.stack([np.cos(B)*np.cos(A),np.sin(B),np.cos(B)*np.sin(A)],1)
    P=q*[a,b,c]; N=q/[a,b,c]; N/=np.linalg.norm(N,axis=1,keepdims=True); T=_net(n+1,n//2+1); p0=P[T[:,0]]; ar=np.linalg.norm(np.cross(P[T[:,1]]-p0,P[T[:,2]]-p0),axis=1); T=T[ar>1e-10]; f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); s=(f*N[T].mean(1)).sum(1)<0; T[s]=T[s][:,::-1]
    with ved(x,y,z,ry,rx,rz): return ud(P,N,T,mat,t,**k)
def staa(pol,d,mat='farve',t=HVID,r=.004,sub=.25,z=0,**k):
    """udskåret figur, der står op: pol er (x,y), tykkelsen går ud ad z"""
    with ved(0,0,z,0,-pi/2): return plade(pol,-d/2,d/2,mat,t,r=r,sub=sub,begge=True,**k)
def ring(R,r,x=0,y=0,z=0,mat='farve',t=HVID,n=10,m=28,**k): m=_n(m,10); a=np.linspace(0,2*pi,m+1)[:-1]; return roer(np.stack([x+np.cos(a)*R,np.full(m,y),z+np.sin(a)*R],1),r,n,mat,t,luk=True,**k)
def hjul(x,y,z,r,b,t=MOERK,nav=BIRK,n=18):
    with ved(x,y,z,0,pi/2): cyl(r,b,0,-b/2,0,'farve',t,n=n,b=min(.004,b*.25)); cyl(r*.42,b+.006,0,-b/2-.003,0,'eg',nav,n=10,b=.002)
def rund(*p,r=.01):
    q=Polygon(p); a=q.buffer(-r,join_style=1).buffer(r*2,quad_segs=5).buffer(-r); return a if a.geom_type=='Polygon' and not a.is_empty else q
def kaps(a,b,r1,r2):  # to cirkler med en flade imellem
    return Point(a).buffer(r1,quad_segs=8).union(Point(b).buffer(r2,quad_segs=8)).convex_hull

def bamse(c=HONNING,l=None,sl=ROED,n=14,oerer='bjoern',mat='boucle'):
    l=l or tuple(.45*np.array(c)+.55*np.array(CREME)); q=dict(mat=mat,n=n)
    el(.105,.122,.095,0,.128,0,t=c,**q); el(.074,.084,.050,0,.128,.056,t=l,**q); el(.087,.082,.080,0,.292,.012,t=c,**q); el(.041,.032,.034,0,.274,.082,t=l,mat=mat,n=max(8,n-4))
    el(.0145,.0105,.0095,0,.287,.113,'blank',MOERK,8)
    for s in(-1,1):
        el(.0088,.0095,.0070,s*.034,.310,.084,'blank',MOERK,8)
        if oerer=='kanin': el(.024,.080,.014,s*.036,.432,-.004,t=c,mat=mat,n=max(8,n-4),rz=-s*.16); el(.014,.058,.006,s*.036,.430,.010,'farve',PINK,8,rz=-s*.16)
        else: el(.031,.031,.015,s*.064,.360,.004,t=c,mat=mat,n=max(8,n-4)); el(.019,.019,.008,s*.064,.359,.017,t=l,mat=mat,n=8)
        el(.033,.075,.035,s*.108,.168,.040,t=c,mat=mat,n=max(8,n-4),rz=s*.62,rx=-.55); el(.043,.045,.082,s*.076,.046,.098,t=c,mat=mat,n=max(8,n-2),ry=s*.32); el(.031,.031,.010,s*.102,.049,.174,t=l,mat=mat,n=8,ry=s*.32)
        if sl: el(.030,.019,.012,s*.030,.214,.082,'linned',sl,8,rz=s*.25)
    if sl: el(.011,.011,.010,0,.214,.090,'linned',sl,8)
def bil(c=ROED,nr=CREME,sv=1):
    p=rund((-.115,.022),(.115,.022),(.118,.045),(.075,.058),(.030,.062),(.008,.085),(-.055,.088),(-.085,.062),(-.116,.058),r=.008); staa(p,.078,'farve',c,r=.010,sub=.05)
    staa(rund((-.045,.062),(.004,.062),(-.004,.080),(-.047,.081),r=.003),.081,'blank',h('#bfe3f2'),r=.003,sub=.05); staa(Point(.052,.044).buffer(.0135,quad_segs=5),.084,'farve',nr,r=.002)
    for x in(-.070,.070):
        for z in(-.044,.044): hjul(x,.024,z,.024,.015)
def maelkebil():
    rkasse(.40,.022,.150,0,.044,0,'eg',BIRK,r=.006,seg=1); staa(rund((.085,.066),(.195,.066),(.195,.120),(.165,.128),(.150,.186),(.085,.186),r=.012),.140,'farve',HIMMEL,r=.010,sub=.06)
    staa(rund((.105,.124),(.152,.124),(.143,.170),(.105,.170),r=.004),.143,'blank',h('#28425c'),r=.003); rkasse(.006,.016,.10,.196,.082,0,'farve',CREME,r=.002,seg=1)
    for z in(-.05,.05): el(.008,.012,.012,.197,.108,z,'blank',GUL,8)
    for z in(-.069,.069): rkasse(.262,.030,.008,-.056,.066,z,'eg',BIRK,r=.003,seg=1)
    rkasse(.008,.030,.146,-.187,.066,0,'eg',BIRK,r=.003,seg=1)
    for i in range(4):
        for j in(-1,1): 
            drej([(0,0),(.022,0),(.0235,.004),(.0235,.062),(.012,.086),(.011,.104)],14,'blank',HVID,-.150+i*.060,.067,j*.033); cyl(.0125,.011,-.150+i*.060,.170,j*.033,'farve',(BLAA,ROED)[(i+j)%2],n=12,b=.002)
    for x in(-.130,.125):
        for z in(-.082,.082): hjul(x,.040,z,.040,.022)
def lok(c=ROED):
    rkasse(.20,.018,.085,0,.034,0,'eg',BIRK,r=.004,seg=1)
    with ved(.022,.085,0,0,0,-pi/2): cyl(.034,.115,0,-.0575,0,'farve',c,n=20,b=.006); cyl(.027,.010,0,.056,0,'farve',GUL,n=18,b=.003)
    rkasse(.070,.088,.080,-.062,.052,0,'farve',BLAA,r=.007,seg=1); rkasse(.088,.012,.096,-.062,.138,0,'farve',GUL,r=.005,seg=1); staa(rund((-.084,.092),(-.042,.092),(-.042,.126),(-.084,.126),r=.004),.083,'blank',MOERK,r=.002)
    drej([(.011,0),(.010,.030),(.018,.040),(.018,.050),(0,.050)],14,'farve',MOERK,.052,.112,0); el(.012,.012,.012,.016,.122,0,'metal',h('#d8b04a'),10)
    for x in(-.062,.005,.066):
        for z in(-.044,.044): hjul(x,.026,z,.026,.013,ROED if c is not ROED else MOERK)
def vogn(c=GROEN,last=1):
    rkasse(.150,.016,.080,0,.032,0,'eg',BIRK,r=.004,seg=1)
    for z in(-.037,.037): rkasse(.150,.034,.008,0,.048,z,'farve',c,r=.003,seg=1)
    for x in(-.071,.071): rkasse(.008,.034,.080,x,.048,0,'farve',c,r=.003,seg=1)
    if last: rkasse(.036,.036,.036,-.040,.049,0,'farve',GUL,r=.004,seg=1); cyl(.018,.040,.004,.049,.012,'farve',ROED,n=14); rkasse(.034,.034,.034,.044,.049,-.006,'farve',BLAA,r=.004,seg=1); el(.017,.017,.017,.022,.084,-.012,'farve',LILLA,10)
    for x in(-.046,.046):
        for z in(-.042,.042): hjul(x,.022,z,.022,.012)
def klodser(s=0):
    b=.052; f=[ROED,GUL,BLAA,GROEN,PINK,LILLA]; ter=lambda x,y,z,k,ry=0: _ter(x,y,z,b,f[(k+s)%6],ry)
    ter(-.060,0,0,0,.05); ter(.062,0,0,1,-.06); staa(AF.translate(sbox(-.090,0,.090,.052).difference(Point(0,0).buffer(.034,quad_segs=8)),0,.053),b,'farve',f[(2+s)%6],r=.004,sub=.06); ter(-.030,.106,0,3,.12); cyl(.024,.052,.036,.106,0,'farve',f[(4+s)%6],n=18,b=.003)
    staa(rund((-.060,.159),(.006,.159),(-.027,.198),r=.004),b*.95,'farve',f[(5+s)%6],r=.003); ter(.142,0,.020,3,.5); cyl(.024,.052,-.140,0,.028,'farve',f[(2+s)%6],n=18,b=.003); el(.022,.022,.022,-.085,.022,.070,'farve',f[(1+s)%6],12)
def _ter(x,y,z,b,t,ry=0):
    with ved(x,y,z,ry): rkasse(b,b,b,0,0,0,'farve',t,r=.0045,seg=1)
def knopklods(nx,nz,t,x=0,y=0,z=0,u=.04,ry=0,hh=.048,n=12):
    """Klodsens egen klods: bløde kanter og lave, firkantede knopper"""
    with ved(x,y,z,ry):
        rkasse(u*nx-.0012,hh,u*nz-.0012,0,0,0,'blank2',t,r=.0062,seg=2,sub=.2)
        for i in range(nx):
            for j in range(nz): rkasse(u*.54,u*.15,u*.54,(i-(nx-1)/2)*u,hh-.0004,(j-(nz-1)/2)*u,'blank2',t,r=.0034,seg=1,sub=1.)
def knoptaarn():
    f=[ROED,GUL,BLAA,GROEN,HVID,PINK]; k=0
    for l,(nx,nz) in enumerate(((4,3),(4,3),(3,3),(3,2),(2,2),(2,2),(1,1))):
        if nx>=3: knopklods(nx-2,nz,f[k%6],-.04,l*.048,0); knopklods(2,nz,f[(k+1)%6],.04 if nx==4 else .02,l*.048,0); k+=2
        else: knopklods(nx,nz,f[k%6],0,l*.048,0,ry=.0); k+=1
def robot(c=MYNTE):
    rkasse(.120,.130,.080,0,.085,0,'farve',c,r=.012); rkasse(.095,.075,.074,0,.232,0,'farve',CREME,r=.012); cyl(.012,.018,0,.215,0,'metal',GRAA,n=12); rkasse(.070,.046,.006,0,.140,.040,'farve',CREME,r=.004,seg=1)
    for i,t in enumerate((ROED,GUL,BLAA)): 
        with ved(-.020+i*.020,.163,.043,0,pi/2): cyl(.0062,.005,0,0,0,'blank',t,n=10,b=.001)
    for s in(-1,1):
        with ved(s*.022,.272,.037,0,pi/2): cyl(.014,.006,0,0,0,'blank',MOERK,n=14,b=.001); cyl(.006,.009,0,0,0,'blank',HIMMEL,n=8,b=.001)
        roer([(s*.062,.190,0),(s*.085,.180,.004),(s*.092,.140,.016),(s*.090,.115,.030)],.0095,8,'farve',GRAA); el(.016,.016,.016,s*.090,.104,.035,'farve',ROED,10); rkasse(.030,.072,.032,s*.032,.016,0,'farve',GRAA,r=.006,seg=1); rkasse(.042,.020,.058,s*.032,0,.008,'farve',ROED,r=.007,seg=1)
        with ved(s*.050,.270,0,0,0,pi/2): cyl(.013,.010,0,-.005,0,'farve',GUL,n=12,b=.002)
    roer([(0,.305,0),(0,.338,0)],.003,6,'metal',GRAA); el(.0085,.0085,.0085,0,.343,0,'blank',ROED,10); staa(rund((-.018,.246),(.018,.246),(.018,.252),(-.018,.252),r=.002),.004,'farve',MOERK,r=.001,z=.038)
def raket():
    drej([(0,.040),(.036,.040),(.050,.075),(.054,.130),(.049,.190),(.037,.236)],22,'farve',HVID); drej([(.037,.236),(.022,.275),(.007,.305),(0,.312)],22,'farve',ROED); drej([(.0525,.098),(.0535,.112)],22,'farve',ROED); drej([(.024,.020),(.036,.041)],18,'metal',GRAA); drej([(0,.022),(.024,.022)],14,'farve',MOERK)
    for a in range(3):
        with ved(0,0,0,a*2*pi/3+.5): staa(rund((.040,.060),(.050,.125),(.105,.055),(.108,0),(.086,.010),(.048,.050),r=.004),.012,'farve',BLAA,r=.004)
    with ved(0,.165,.0465,0,pi/2-.02): cyl(.020,.008,0,0,0,'farve',GUL,n=18,b=.002); cyl(.0145,.011,0,0,0,'blank',h('#2c5f86'),n=16,b=.001)
def dukkehus(s=1):
    B=.62;D=.26;H=.44; bl=lambda *a,**k: rkasse(*a,**{'r':.004,'seg':1,'sub':.12,**k})
    rum=[(PINK,GUL),(MYNTE,HIMMEL)]
    for e in range(2):
        for k in range(2): flade([(-B/2+.012+k*B/2,.02+e*.21,-D/2+.013),(-.006+k*B/2,.02+e*.21,-D/2+.013),(-.006+k*B/2,.215+e*.21,-D/2+.013),(-B/2+.012+k*B/2,.215+e*.21,-D/2+.013)],'farve',rum[e][k],3,2)
    bl(B,.018,D,0,0,0,'eg',BIRK); bl(B-.02,.012,D-.01,0,.215,0,'eg',BIRK); bl(B,.012,D,0,.428,0,'eg',BIRK)
    for x in(-B/2+.006,0,B/2-.006): bl(.012,.42,D-.004,x,.016,0,'farve',CREME)
    bl(B,.42,.010,0,.016,-D/2+.006,'farve',CREME)
    for sg in(-1,1):
        with ved(sg*.170,.520,0,0,0,sg*-.62): bl(.415,.018,D+.05,0,-.009,0,'farve',ROED)
    staa(Polygon([(-B/2+.02,.44),(B/2-.02,.44),(0,.625)]).difference(Point(0,.515).buffer(.034)),.010,'farve',CREME,r=.002,z=-D/2+.008); bl(.05,.10,.05,.17,.545,-.03,'farve',BLAA)
    # små møbler
    with ved(-.155,.228,-.03): bl(.13,.030,.085,0,.012,0,'farve',LILLA); bl(.13,.016,.060,0,.040,.012,'linned',HVID,r=.006); bl(.010,.075,.085,-.066,0,0,'farve',LILLA)
    with ved(.155,.228,-.02): cyl(.038,.006,0,.050,0,'farve',ROED,n=18,b=.001); cyl(.006,.050,0,0,0,'eg',BIRK,n=8); [cyl(.016,.030,x,0,z,'farve',GUL,n=12) for x,z in((-.055,.01),(.056,.0))]
    with ved(-.155,.018,-.02): bl(.12,.040,.05,0,0,0,'linned',PETROL,r=.010); bl(.12,.035,.016,0,.036,-.020,'linned',PETROL,r=.007)
    with ved(.155,.018,-.05): bl(.14,.060,.05,0,0,0,'farve',CREME); bl(.045,.13,.05,.045,0,0,'farve',HIMMEL)
    for x,y,t in((-.05,.018,ROED),(-.10,.228,GUL)): dukke(t,.33,x,y,.06)
def dukke(c=ROED,s=1,x=0,y=0,z=0,haar=BRUN,ry=0,hud=h('#eebd95')):
    with ved(x,y,z,ry,s=s): drej([(0,0),(.052,0),(.055,.006),(.040,.060),(.024,.105),(.016,.118)],18,'farve',c); drej([(.056,.004),(.0555,.016),(.0525,.017)],18,'farve',HVID); el(.040,.042,.040,0,.152,0,'farve',hud,16); el(.0425,.040,.041,0,.163,-.007,'farve',haar,16); el(.017,.017,.017,0,.205,-.012,'farve',haar,10); [el(.0042,.0052,.003,q*.0135,.150,.0385,'farve',MOERK,6) for q in(-1,1)]; [el(.0065,.0045,.002,q*.023,.140,.0325,'farve',PINK,6) for q in(-1,1)]
def stabel():
    cyl(.062,.014,0,0,0,'eg',BIRK,n=24); cyl(.0075,.150,0,.012,0,'eg',BIRK,n=10); y=.014
    for i,t in enumerate((ROED,FERSK,GUL,GROEN,BLAA,LILLA)): r=.0125; R=.050-i*.0062; ring(R-.006,r,0,y+r,0,'farve',t,10,26); y+=r*1.86
    el(.017,.017,.017,0,y+.016,0,'farve',ROED,12)
def xylofon():
    for z,a in((-.032,.0),(.032,.0)): rkasse(.300,.022,.018,0,.012,z*1.2,'eg',BIRK,r=.004,seg=1)
    f=[ROED,h('#f0743a'),GUL,h('#b9cf3a'),GROEN,h('#3fb8b8'),BLAA,LILLA]
    for i,t in enumerate(f): l=.150-.0095*i; rkasse(.029,.010,l,-.126+i*.036,.036,0,'metal2',t,r=.003,seg=1,sub=.08); [el(.0035,.0025,.0035,-.126+i*.036,.047,q*l*.33,'metal',GRAA,6) for q in(-1,1)]
    for q,t in((0,ROED),(1,BLAA)): roer([(-.10+q*.02,.053+q*.004,.055+q*.02),(.06+q*.02,.060,.095+q*.012)],.0035,6,'eg',BIRK); el(.0125,.0125,.0125,-.102+q*.02,.055+q*.004,.054+q*.02,'farve',t,10)
def badebold(r=.12,f=(ROED,HVID,GUL,HVID,BLAA,HVID)):
    a=np.linspace(-pi/2,pi/2,13); pr=[(max(0,math.cos(q)*r),r+math.sin(q)*r) for q in a]
    with ved(0,r,0,.3,.35,.3):
        for i,t in enumerate(f): drej([(x,y-r) for x,y in pr],4,'blank2',t,a0=i*pi/3,a1=(i+1)*pi/3)
        for s in(-1,1): el(.022,.006,.022,0,s*(r-.003),0,'blank2',ROED,10)
def dino(c=GROEN):
    k=unary_union([Point(0,0).buffer(1,quad_segs=12)]); kr=AF.translate(AF.scale(k,.095,.060),0,.105); hal=Polygon([(-.06,.135),(-.215,.060),(-.225,.052),(-.20,.052),(-.055,.075)]); hals=LineString([(.060,.120),(.105,.165),(.125,.225)]).buffer(.026,quad_segs=6); hv=AF.translate(AF.scale(k,.040,.026),.142,.240); ben=unary_union([sbox(-.074,0,-.030,.10),sbox(.030,0,.074,.10)])
    p=unary_union([kr,hal,hals,hv,ben]).buffer(.009,quad_segs=6).buffer(-.016,quad_segs=6).buffer(.007,quad_segs=4); p=max(p.geoms,key=lambda g:g.area) if hasattr(p,'geoms') else p
    staa(p.simplify(.0006),.045,'farve',c,r=.007,sub=.07); [staa(Point(.150,.246).buffer(.0045,quad_segs=4),.049,'farve',MOERK,r=.0008) for _ in(0,)]; [staa(Point(x,y).buffer(q,quad_segs=5),.048,'farve',GUL,r=.001) for x,y,q in((-.035,.125,.012),(.0,.138,.010),(.035,.122,.013),(-.07,.108,.009),(.012,.108,.008))]
def flyver(c=ROED):
    with ved(0,.060,0,0,pi/2): drej([(0,-.150),(.010,-.148),(.018,-.110),(.030,-.030),(.034,.040),(.032,.085),(.026,.100),(0,.104)],20,'farve',c)
    plade(rund((-.170,-.004),(.170,-.004),(.165,.052),(-.165,.052),r=.016),.058,.068,'farve',GUL,r=.004,sub=.08); plade(rund((-.062,-.150),(.062,-.150),(.056,-.115),(-.056,-.115),r=.010),.062,.070,'farve',GUL,r=.003); 
    with ved(0,.062,-.130,pi/2): staa(rund((-.004,0),(.032,0),(.026,.062),(.012,.066),r=.006),.009,'farve',BLAA,r=.003)
    el(.017,.018,.024,0,.096,.010,'blank',h('#bfe3f2'),12); [hjul(s*.040,.018,.040,.018,.012) for s in(-1,1)]; roer([(-.040,.018,.040),(0,.045,.040),(.040,.018,.040)],.004,6,'metal',GRAA); el(.010,.010,.010,0,.060,.108,'farve',MOERK,10); staa(rund((-.052,.054),(-.010,.057),(.010,.057),(.052,.054),(.052,.066),(.010,.063),(-.010,.063),(-.052,.066),r=.003),.005,'eg',BIRK,r=.001,z=.110)
def snurretop(): 
    with ved(0,0,0,0,.18,.10): drej([(0,0),(.004,.004),(.014,.024),(.056,.060)],24,'farve',ROED); drej([(.056,.060),(.060,.068),(.056,.076)],24,'farve',GUL); drej([(.056,.076),(.030,.090),(.010,.094)],24,'farve',BLAA); cyl(.0055,.050,0,.092,0,'eg',BIRK,n=10); el(.009,.009,.009,0,.145,0,'farve',ROED,10)
def brik(c=BLAA,s=.05,x=0,y=0,z=0,ry=0,d=.012,k=0):
    p=sbox(-s/2,-s/2,s/2,s/2); r=s*.17; u=[(0,s/2+r*.55),(s/2+r*.55,0)]; i=[(0,-s/2+r*.55),(-s/2+r*.55,0)]
    if k: u,i=i[::-1] and [(0,s/2+r*.55),(-s/2-r*.55,0)],[(0,-s/2+r*.55),(s/2-r*.55,0)]
    for a in u: p=p.union(Point(a).buffer(r,quad_segs=5))
    for a in i: p=p.difference(Point(a).buffer(r,quad_segs=5))
    with ved(x,y,z,ry): plade(p,0,d,'farve',c,r=.0022,sub=.08)
def puslespil():
    f=[ROED,GUL,BLAA,GROEN,LILLA,FERSK]
    for i in range(3):
        for j in range(2): brik(f[(i*2+j*3)%6],.05,-.0505+i*.0505,0,-.02+j*.0505,0)
    brik(PINK,.05,.118,.0,.060,.5); brik(MYNTE,.05,-.110,.008,.075,-.4)
def terning(b=.09,t=HVID,p=MOERK,x=0,y=0,z=0,ry=0):
    with ved(x,y,z,ry):
        rkasse(b,b,b,0,0,0,'farve',t,r=b*.13); q=b*.26; S={1:[(0,0)],2:[(-q,-q),(q,q)],3:[(-q,-q),(0,0),(q,q)],5:[(-q,-q),(q,q),(0,0),(q,-q),(-q,q)],6:[(-q,-q),(-q,0),(-q,q),(q,-q),(q,0),(q,q)]}
        for (rx,rz,dy),n in (((0,0,b),5),((pi/2,0,b/2),3),((0,-pi/2,b/2),2),((0,pi/2,b/2),6)):
            with ved(0,b/2,0,0,rx,rz): [cyl(b*.085,.0014,u,b/2-.0006,v,'farve',p,n=12,b=.0004,bund=False) for u,v in S[n]]
def terninger(): terning(.075,ROED,HVID,-.05,0,0,.35); terning(.075,GUL,MOERK,.048,0,.030,-.4); terning(.075,BLAA,HVID,.002,.075,.012,.15)
def blyanter():
    drej([(0,0),(.040,0),(.043,.090),(.040,.090),(.037,.006),(0,.006)],20,'farve',MYNTE); f=[ROED,GUL,BLAA,GROEN,PINK,LILLA,FERSK]
    for i,t in enumerate(f):
        a=i/7*2*pi; r=.022
        with ved(math.cos(a)*r,.008,math.sin(a)*r,0,math.sin(a)*.16,-math.cos(a)*.16): cyl(.0072,.135+.012*(i%3),0,0,0,'farve',t,n=8,b=.001); drej([(.0072,0),(.0025,.018)],8,'eg',BIRK,0,.135+.012*(i%3),0); drej([(.0026,.018),(0,.024)],8,'farve',t,0,.135+.012*(i%3),0)
def stor_blyant(c,hh=1.7,r=.085):
    cyl(r*1.02,hh*.05,0,0,0,'farve',PINK,n=6,b=.012); cyl(r*1.03,hh*.05,0,hh*.05,0,'metal',h('#d9c07a'),n=12,b=.006); drej([(r,hh*.10),(r,hh*.45),(r,hh*.82)],6,'farve',c,skarp=1); drej([(r,hh*.82),(r*.32,hh*.95)],6,'eg',BIRK); drej([(r*.33,hh*.95),(0,hh)],6,'farve',c)
def spand(c=ROED):
    drej([(0,0),(.052,0),(.068,.105),(.072,.108),(.068,.111),(.064,.107),(.049,.006),(0,.006)],24,'blank2',c); a=np.linspace(0,pi,13); roer([(math.cos(q)*.069,.104+math.sin(q)*.060,0) for q in a],.0035,6,'farve',HVID)
    with ved(.105,.004,.050,.6,-pi/2+.1): staa(rund((-.030,-.02),(.030,-.02),(.028,.055),(0,.066),(-.028,.055),r=.010),.008,'blank2',GUL,r=.002); roer([(0,-.02,0),(0,-.115,0)],.0065,8,'blank2',GUL); rkasse(.042,.012,.012,0,-.128,0,'blank2',GUL,r=.005,seg=1)
    drej([(.034,0),(.036,.004),(.022,.040),(.008,.052),(0,.053)],8,'blank2',BLAA,-.105,0,.060)
def drage():
    f=[ROED,GUL,BLAA,GROEN]; q=[(0,.30),(.17,.10),(0,-.22),(-.17,.10)]
    for i in range(4): staa(Polygon([(0,.10),q[i],q[(i+1)%4]]),.004,'linned',f[i],r=0,sub=.08)
    roer([(0,.30,.004),(0,-.22,.004)],.004,6,'eg',BIRK); roer([(-.17,.10,.004),(.17,.10,.004)],.004,6,'eg',BIRK); t=np.linspace(0,1,14); hl=[(math.sin(u*7)*.035,-.22-u*.34,.01*math.sin(u*9)) for u in t]; roer(hl,.0022,5,'farve',CREME)
    for i in(2,5,8,11): x,y,z=hl[i]; [el(.022,.012,.005,x+s*.018,y,z,'linned',REGN[i%6],8,rz=s*.3) for s in(-1,1)]
def loebecykel(c=MYNTE):
    for x in(-.185,.185): 
        with ved(x,.115,0,0,pi/2): ring(.098,.016,0,0,0,'farve',MOERK,10,30); cyl(.018,.040,0,-.020,0,'metal',GRAA,n=12); [roer([(math.cos(a)*.016,0,math.sin(a)*.016),(math.cos(a)*.086,0,math.sin(a)*.086)],.0042,5,'eg',BIRK) for a in np.linspace(0,2*pi,9)[:-1]]
    roer([(-.185,.115,.026),(-.10,.215,.012),(.0,.235,0),(.115,.255,0)],.0145,10,'farve',c); roer([(-.185,.115,-.026),(-.10,.215,-.012)],.0125,8,'farve',c); [roer([(.185,.115,z),(.150,.235,z*.7),(.140,.270,0)],.011,8,'farve',c) for z in(-.026,.026)]
    roer([(.140,.262,0),(.112,.385,0)],.0115,8,'metal',GRAA); roer([(.092,.395,-.150),(.108,.390,-.06),(.112,.386,0),(.108,.390,.06),(.092,.395,.150)],.0105,8,'metal',GRAA); [roer([(.090,.396,s*.105),(.082,.397,s*.165)],.0155,8,'farve',ROED) for s in(-1,1)]
    roer([(-.085,.225,0),(-.095,.275,0)],.010,8,'metal',GRAA); el(.082,.020,.048,-.105,.288,0,'farve',ROED,14,rz=.06)
def skateboard(c=ROED):
    plade(rund((-.200,-.052),(.200,-.052),(.200,.052),(-.200,.052),r=.050),.052,.063,'eg',BIRK,r=.003,sub=.08); plade(rund((-.192,-.046),(.192,-.046),(.192,.046),(-.192,.046),r=.044),.063,.0645,'farve',MOERK,r=0,sub=.08)
    for x in(-.125,.125): rkasse(.030,.016,.070,x,.036,0,'metal',GRAA,r=.003,seg=1); [hjul(x,.024,z,.024,.026,c,HVID) for z in(-.050,.050)]
def tromme(c=ROED):
    cyl(.085,.110,0,.004,0,'farve',c,n=26,b=.002); [ring(.0865,.0065,0,y,0,'eg',BIRK,8,26) for y in(.008,.112)]; drej([(.084,.114),(0,.115)],24,'linned',HVID); n=12
    for i in range(n): a=i/n*2*pi;b=(i+.5)/n*2*pi; c1=(i+1)/n*2*pi; roer([(math.cos(a)*.0875,.106,math.sin(a)*.0875),(math.cos(b)*.0875,.014,math.sin(b)*.0875),(math.cos(c1)*.0875,.106,math.sin(c1)*.0875)],.002,4,'farve',HVID)
    for q in(-1,1): roer([(q*.02,.122,-.06),(q*.075,.128,.095)],.0045,6,'eg',BIRK); el(.009,.009,.012,q*.018,.123,-.066,'eg',BIRK,8)
def regnbue(s=1,d=.05):
    with ved(s=s): [staa((Point(0,0).buffer(.030+.026*(i+1)-.0012,quad_segs=14).difference(Point(0,0).buffer(.030+.026*i,quad_segs=14))).intersection(sbox(-1,0,1,1)),d,'farve',t,r=.004,sub=.08) for i,t in enumerate(REGN[::-1])]
def rangle(c=MYNTE): ring(.040,.0085,0,.0085,0,'eg',BIRK,8,24); [el(.012,.012,.012,math.cos(a)*.040,.0095,math.sin(a)*.040,'farve',t,10) for a,t in((.3,ROED),(.9,GUL),(1.5,BLAA))]; roer([(0,.0085,-.040),(0,.012,-.090)],.007,8,'eg',BIRK); el(.022,.018,.022,0,.016,-.105,'farve',c,14)
def and_(c=GUL): el(.050,.036,.060,0,.036,-.005,'blank2',c,16); el(.031,.030,.031,0,.088,.030,'blank2',c,14); el(.016,.005,.016,0,.084,.062,'blank2',h('#f0762a'),10); el(.018,.022,.034,0,.052,-.056,'blank2',c,10,rx=.6); [el(.0045,.0055,.0035,s*.014,.097,.055,'blank',MOERK,6) for s in(-1,1)]; [el(.010,.022,.036,s*.046,.042,-.010,'blank2',c,10) for s in(-1,1)]
def tog():
    with ved(.20,0,0): lok()
    with ved(.012,0,0): vogn(GROEN)
    with ved(-.165,0,0): vogn(GUL,1)
ALT={'bamse':lambda:bamse(),'bamse2':lambda:bamse(h('#8f6f5a'),sl=GUL),'kanin':lambda:bamse(h('#e9dccb'),h('#fbf5ea'),PINK,oerer='kanin'),'bil':lambda:bil(),'bil2':lambda:bil(BLAA,GUL),'maelkebil':maelkebil,'lok':lok,'tog':tog,'klodser':klodser,'knoptaarn':knoptaarn,'robot':robot,'raket':raket,'dukkehus':dukkehus,'dukke':lambda:[dukke(ROED,1,-.062,0,0),dukke(BLAA,1,.062,0,.01,h('#3a2a22'))],'stabel':stabel,'xylofon':xylofon,'badebold':badebold,'dino':dino,'flyver':flyver,'snurretop':snurretop,'puslespil':puslespil,'terninger':terninger,'blyanter':blyanter,'spand':spand,'drage':drage,'loebecykel':loebecykel,'skateboard':skateboard,'tromme':tromme,'regnbue':regnbue,'rangle':rangle,'and':and_}
if __name__=='__main__':       # python3 legetoej.py ud.json : alle stykker som tal, så de kan fotograferes til æskerne
    import json; J={}
    for n,f in ALT.items():
        kit.OBJ.clear(); f(); J[n]=[dict(m=o['mat'],t=[round(float(c),4) for c in o['tint']],p=np.round(o['P'],5).ravel().tolist(),n=np.round(o['N'],3).ravel().tolist(),i=np.asarray(o['T']).ravel().tolist()) for o in kit.OBJ]; print(n,sum(len(o['T']) for o in kit.OBJ),end='  ')
    json.dump(J,open(sys.argv[1],'w'))
