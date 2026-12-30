"""Fisk, skildpadde og viftekoral til livet under vandet. Kør: python3 tools/ferie/hav_dyr.py [ud-mappe]
Fiskenes omrids (KROP) bruges også af cases/ferie-hav.js til at forme kroppen, så billede og form passer sammen."""
import sys, os, math, json, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
from scipy.interpolate import PchipInterpolator, CubicSpline
from scipy.spatial import cKDTree
UD=sys.argv[1] if len(sys.argv)>1 else 'media/ferie/hav/'; os.makedirs(UD,exist_ok=True)
W,H,SS=512,256,3; w,h=W*SS,H*SS
Y,X=np.mgrid[0:h,0:w]; U=X/w; Vv=(h/2-Y)/w      # U: 0 snude .. 1 halespids; Vv: op, i længder (rude -.25 .. .25)
def maske(p,bl=0):
    im=Image.new('L',(w,h),0); ImageDraw.Draw(im).polygon([(x*w,h/2-y*w) for x,y in p],fill=255); a=np.asarray(im,float)/255
    return nd.gaussian_filter(a,bl) if bl else a
def kurve(p,n=80,lukket=False):
    p=np.array(p,float); t=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]; t/=t[-1]; s=np.linspace(0,1,n)
    return np.c_[CubicSpline(t,p[:,0])(s),CubicSpline(t,p[:,1])(s)]
def straaler(fra,p0,p1,n,m,styrke=.35):
    """finnestråler: linjer fra foden og ud"""
    im=Image.new('L',(w,h),0); g=ImageDraw.Draw(im); a=kurve(p0,n); b=kurve(p1,n)
    for q,r in zip(a,b): g.line([(q[0]*w,h/2-q[1]*w),(r[0]*w,h/2-r[1]*w)],fill=255,width=max(1,SS))
    return nd.gaussian_filter(np.asarray(im,float)/255,.8)*m*styrke
def blend(C,f,m): return C*(1-m[...,None])+np.array(f,float)*m[...,None]
def skael(k=62,str_=.12):
    a=U*k; b=Vv*k*1.15; r=np.floor(b); a=a+(r%2)*.5; fa=a-np.floor(a)-.5; fb=b-r-.5; d=np.hypot(fa*1.0,fb*.9+.18); return 1-str_*np.clip((d-.36)*7,0,1)
def fisk(sp):
    top=PchipInterpolator(*zip(*sp['top'])); bot=PchipInterpolator(*zip(*sp['bot'])); e=sp['slut']; s=np.linspace(0,e,160)
    kr=np.r_[np.c_[s,top(s)],np.c_[s[::-1],-bot(s[::-1])]]; mk=maske(kr); C=np.zeros((h,w,3)); A=np.zeros((h,w))
    for f in sp['finner']:
        om=np.r_[kurve(f['fod'],60),kurve(f['kant'],90)[::-1]]; m=maske(om,.7); c=np.zeros((h,w,3))+np.array(f['c'],float)
        if 'c2' in f:
            q=np.clip((nd.distance_transform_edt(m>.5)/(f.get('b',26)*SS/3)),0,1); c=c*q[...,None]+np.array(f['c2'],float)*(1-q)[...,None]
        r=straaler(None,f['fod'],f['kant'],f.get('n',22),m); c*=(1-r)[...,None]; C=C*(1-m[...,None])+c*m[...,None]; A=np.maximum(A,m*f.get('a',.96))
    B=np.zeros((h,w,3))+np.array(sp['c'],float); tt=np.clip((Vv+bot(np.clip(U,0,e)))/np.maximum(top(np.clip(U,0,e))+bot(np.clip(U,0,e)),1e-3),0,1)
    if 'ryg' in sp: B=blend(B,sp['ryg'],np.clip((tt-.52)*2.2,0,1)**1.2)
    if 'bug' in sp: B=blend(B,sp['bug'],np.clip((.42-tt)*2.4,0,1)**1.1)
    B=sp['mal'](B,tt) if 'mal' in sp else B
    B*=skael(sp.get('sk',62),sp.get('sks',.12))[...,None]
    g=np.exp(-((U-sp['gæl']-.012*np.cos(Vv*30))/.0045)**2)*(np.abs(Vv)<.10*sp.get('gh',1)); B*=(1-.30*g)[...,None]
    B*=(.80+.34*np.sin(np.clip(tt,0,1)*math.pi)**.7)[...,None]
    C=C*(1-mk[...,None])+B*mk[...,None]; A=np.maximum(A,mk)
    if 'bryst' in sp:                                   # brystfinne: ligger oven på kroppen
        x,y,l,v,c=sp['bryst']; p=[(x,y+.018),(x+l*.62,y+.018-l*.05+v),(x+l,y-l*.30+v),(x+l*.74,y-l*.62+v),(x+l*.2,y-.03)]; m=maske(kurve(p+[p[0]],70),.8); r=straaler(None,[(x,y+.012),(x+.004,y-.022)],[(x+l*.62,y+.018-l*.05+v),(x+l,y-l*.30+v),(x+l*.74,y-l*.62+v)],14,m,.4)
        C=C*(1-.86*m[...,None])+(np.array(c,float)*(1-r)[...,None])*.86*m[...,None]
    ex,ey,er=sp['oje']; d=np.hypot(U-ex,Vv-ey); C=blend(C,sp.get('ring',[245,225,150]),np.clip((er*1.42-d)/.0022,0,1)); C=blend(C,[8,9,12],np.clip((er-d)/.0018,0,1)); C=blend(C,[255,255,255],np.clip((er*.26-np.hypot(U-ex+er*.28,Vv-ey-er*.34))/.0014,0,1))
    mx,my,ml=sp['mund']; q=np.abs(Vv-(my-(U-mx)*.25)); C=C*(1-.55*(np.clip(1-q/.0032,0,1)*(U>mx)*(U<mx+ml)))[...,None]
    # farven bredes ud under det gennemsigtige, så kanten ikke bliver mørk
    i=nd.distance_transform_edt(A<.5,return_distances=False,return_indices=True); C=np.where((A<.5)[...,None],C[i[0],i[1]],C)
    F=np.dstack([np.clip(C,0,255),A*255]).astype(np.uint8); return Image.fromarray(F,'RGBA').resize((W,H),Image.LANCZOS)
band=lambda B,x0,x1,f,kant=.004,buet=0.: blend(B,f,np.clip((U-(x0+buet*(Vv*Vv*4.5+Vv*.10)))/kant,0,1)*np.clip(((x1+buet*(Vv*Vv*4.5+Vv*.10))-U)/kant,0,1))
def klovn(B,tt):
    for a,b,q in((.205,.285,.45),(.445,.535,-.2),(.70,.755,-.2)): B=band(B,a-.012,b+.012,[14,10,10],.005,q); B=band(B,a,b,[250,250,246],.005,q)
    return B
def tang(B,tt):
    y=Vv; m=np.clip((y-(.055-.9*(U-.44)**2*1.6))/.008,0,1)*np.clip((U-.17)/.03,0,1)*np.clip((.80-U)/.02,0,1); hul=((U-.50)/.115)**2+((y-.035)/.05)**2; m2=np.clip((1.9-hul)/.25,0,1)*np.clip((hul-1)/.25,0,1)*np.clip((U-.36)/.02,0,1); return blend(blend(B,[10,14,40],m*.96),[10,14,40],m2*.0)
def sommer(B,tt):
    for k in range(9): B=blend(B,[228,150,20],np.clip(1-np.abs(Vv+.42*U-.34+.055*k)/.0045,0,1)*.45*np.clip((U-.27)/.05,0,1))
    B=band(B,.135,.185,[20,18,20],.006,.3); return blend(B,[250,250,240],np.clip((U-.19)/.004,0,1)*np.clip((.222-U)/.006,0,1)*.9)
def idol(B,tt):
    B=band(B,.17,.36,[16,15,18],.006,.35); B=band(B,.36,.55,[250,246,232],.02,.3); B=band(B,.50,.70,[246,206,58],.04,.1); return band(B,.66,.765,[16,15,18],.006,-.1)
def papegoje(B,tt):
    a=U*30; b=Vv*30*1.1; r=np.floor(b); fa=a+(r%2)*.5; fa=fa-np.floor(fa)-.5; fb=b-r-.5; d=np.hypot(fa,fb*.95+.15); B=blend(B,[232,110,150],np.clip((d-.40)*9,0,1)*.62*np.clip((U-.2)/.05,0,1)); B=blend(B,[236,120,160],np.clip(1-np.abs(Vv-.012-.35*(U-.12))/.006,0,1)*(U<.2)); return blend(B,[250,200,70],np.clip((U-.74)/.05,0,1)*.7)
def sergent(B,tt):
    for k,x in enumerate((.225,.345,.465,.585,.695)): B=band(B,x,x+.045,[24,26,34],.008,.25-.12*k)
    return B
def anthias(B,tt): return blend(blend(B,[236,60,140],np.clip((U-.42)/.3,0,1)*.75),[250,210,90],np.clip(1-np.abs(Vv+.02-.25*(U-.1))/.006,0,1)*(U<.24))
def fysil(B,tt): B=blend(B,[250,214,50],np.clip(1-np.abs(Vv-.030+.02*(U-.5))/.016,0,1)*np.clip((U-.1)/.05,0,1)); return blend(B,[236,244,250],np.clip((-Vv-.012)/.02,0,1)*.8)
S=[dict(n='klovn',c=[245,112,18],ryg=[226,84,8],bug=[255,150,44],slut=.80,top=[(0,0),(.05,.055),(.18,.125),(.38,.165),(.58,.135),(.74,.062),(.80,.052)],bot=[(0,0),(.05,.045),(.18,.105),(.38,.145),(.58,.12),(.74,.056),(.80,.050)],gæl=.215,oje=(.115,.036,.0175),mund=(.0,.0,.045),ring=[255,150,60],sk=70,sks=.07,bryst=(.29,-.03,.13,0,[250,130,30]),mal=klovn,
  finner=[dict(fod=[(.79,.048),(.80,0),(.79,-.046)],kant=[(.90,.088),(.99,.052),(1.0,0),(.99,-.052),(.90,-.086)],c=[250,140,36],c2=[16,12,12],b=16),dict(fod=[(.26,.14),(.45,.155),(.70,.08)],kant=[(.27,.175),(.36,.212),(.48,.196),(.56,.205),(.68,.172),(.755,.105)],c=[248,128,26],c2=[16,12,12],b=14),dict(fod=[(.50,-.128),(.60,-.10),(.72,-.058)],kant=[(.52,-.165),(.62,-.196),(.72,-.165),(.765,-.095)],c=[248,128,26],c2=[16,12,12],b=14),dict(fod=[(.27,-.125),(.34,-.135),(.39,-.138)],kant=[(.30,-.20),(.38,-.225),(.44,-.17)],c=[248,128,26],c2=[16,12,12],b=14)]),
 dict(n='kirurg',c=[24,74,226],ryg=[20,58,200],bug=[44,104,240],slut=.79,top=[(0,-.01),(.04,.045),(.16,.142),(.36,.185),(.58,.155),(.73,.052),(.79,.040)],bot=[(0,.01),(.04,.05),(.16,.13),(.36,.172),(.58,.145),(.73,.050),(.79,.038)],gæl=.20,oje=(.125,.056,.0145),mund=(.0,-.008,.03),ring=[40,60,140],sk=92,sks=.05,bryst=(.24,-.01,.14,0,[245,210,40]),mal=tang,
  finner=[dict(fod=[(.785,.036),(.79,0),(.785,-.034)],kant=[(.985,.125),(.945,.05),(.935,0),(.945,-.05),(.985,-.125)],c=[250,214,30],c2=[14,16,40],b=12,n=16),dict(fod=[(.16,.135),(.42,.18),(.74,.05)],kant=[(.17,.16),(.32,.225),(.55,.212),(.72,.13),(.775,.055)],c=[18,52,190],c2=[8,10,34],b=18,n=34),dict(fod=[(.30,-.165),(.50,-.158),(.74,-.048)],kant=[(.33,-.20),(.48,-.212),(.66,-.158),(.77,-.052)],c=[18,52,190],c2=[8,10,34],b=18,n=28)]),
 dict(n='sommerfugl',c=[250,206,30],ryg=[246,190,20],bug=[255,224,80],slut=.83,top=[(0,.0),(.05,.016),(.12,.05),(.24,.165),(.44,.215),(.64,.175),(.78,.052),(.83,.045)],bot=[(0,.0),(.05,.012),(.12,.04),(.24,.135),(.44,.19),(.64,.16),(.78,.05),(.83,.043)],gæl=.25,oje=(.165,.045,.0150),mund=(.0,.002,.03),ring=[60,50,30],sk=58,sks=.09,bryst=(.29,-.02,.12,0,[252,226,120]),mal=sommer,
  finner=[dict(fod=[(.825,.042),(.83,0),(.825,-.040)],kant=[(.985,.072),(.99,0),(.985,-.070)],c=[252,214,60],c2=[250,250,240],b=18,n=16),dict(fod=[(.24,.16),(.46,.21),(.77,.055)],kant=[(.27,.215),(.44,.243),(.66,.236),(.80,.165),(.835,.075)],c=[248,196,24],c2=[24,20,20],b=9,n=36),dict(fod=[(.36,-.175),(.56,-.175),(.77,-.052)],kant=[(.42,-.225),(.62,-.238),(.78,-.17),(.832,-.075)],c=[248,196,24],c2=[24,20,20],b=9,n=28),dict(fod=[(.27,-.145),(.33,-.165)],kant=[(.30,-.235),(.38,-.215)],c=[250,206,40],n=8)]),
 dict(n='idol',c=[250,244,226],slut=.82,top=[(0,-.01),(.05,.012),(.12,.045),(.22,.13),(.40,.19),(.60,.155),(.76,.05),(.82,.042)],bot=[(0,.02),(.05,.03),(.12,.055),(.22,.12),(.40,.178),(.60,.15),(.76,.05),(.82,.040)],gæl=.23,oje=(.165,.05,.0140),mund=(.0,-.018,.03),ring=[240,150,50],sk=88,sks=.05,mal=idol,bryst=(.27,-.03,.10,0,[30,28,30]),
  finner=[dict(fod=[(.815,.040),(.82,0),(.815,-.038)],kant=[(.975,.085),(.955,0),(.975,-.083)],c=[18,17,20],c2=[250,250,240],b=9,n=14),dict(fod=[(.24,.14),(.42,.188),(.75,.052)],kant=[(.30,.205),(.46,.240),(.70,.243),(.985,.225),(.82,.175),(.78,.075)],c=[248,238,206],c2=[244,214,90],b=20,n=20),dict(fod=[(.36,-.165),(.54,-.162),(.75,-.05)],kant=[(.42,-.215),(.60,-.236),(.74,-.19),(.80,-.075)],c=[22,20,22],c2=[246,214,90],b=14,n=24)]),
 dict(n='papegoje',c=[36,178,170],ryg=[26,140,170],bug=[120,214,170],slut=.83,top=[(0,.012),(.03,.05),(.12,.088),(.34,.112),(.58,.098),(.76,.052),(.83,.050)],bot=[(0,.012),(.03,.04),(.12,.078),(.34,.105),(.58,.090),(.76,.050),(.83,.048)],gæl=.235,oje=(.135,.045,.0115),mund=(.0,.012,.035),ring=[240,190,90],sk=30,sks=.0,mal=papegoje,bryst=(.26,-.012,.13,0,[80,200,200]),
  finner=[dict(fod=[(.825,.048),(.83,0),(.825,-.046)],kant=[(.995,.108),(.955,.03),(.955,-.03),(.995,-.106)],c=[250,190,90],c2=[40,150,190],b=14,n=16),dict(fod=[(.23,.10),(.46,.108),(.76,.052)],kant=[(.25,.148),(.50,.158),(.74,.112),(.79,.062)],c=[238,130,160],c2=[40,160,200],b=12,n=36),dict(fod=[(.50,-.095),(.76,-.050)],kant=[(.53,-.142),(.74,-.106),(.79,-.060)],c=[238,130,160],c2=[40,160,200],b=12,n=20),dict(fod=[(.28,-.10),(.34,-.105)],kant=[(.36,-.168),(.42,-.142)],c=[238,150,170],n=8)]),
 dict(n='sergent',c=[214,226,222],ryg=[236,214,80],bug=[240,246,246],slut=.79,top=[(0,.0),(.04,.045),(.16,.12),(.36,.155),(.56,.125),(.72,.055),(.79,.046)],bot=[(0,.0),(.04,.04),(.16,.105),(.36,.14),(.56,.115),(.72,.052),(.79,.044)],gæl=.205,oje=(.115,.036,.0165),mund=(.0,.0,.035),ring=[230,230,220],sk=44,sks=.13,mal=sergent,bryst=(.25,-.01,.13,0,[220,226,220]),
  finner=[dict(fod=[(.785,.042),(.79,0),(.785,-.040)],kant=[(.985,.125),(.925,.07),(.893,.028),(.886,0),(.893,-.028),(.925,-.069),(.985,-.123)],c=[60,66,76],c2=[190,200,200],b=9,n=16),dict(fod=[(.24,.135),(.44,.148),(.72,.056)],kant=[(.27,.18),(.46,.195),(.64,.19),(.755,.115)],c=[150,160,150],c2=[70,76,80],b=9,n=28),dict(fod=[(.46,-.128),(.72,-.054)],kant=[(.50,-.175),(.64,-.182),(.75,-.105)],c=[150,160,150],c2=[70,76,80],b=9,n=20),dict(fod=[(.25,-.12),(.32,-.135)],kant=[(.32,-.205),(.40,-.175)],c=[220,226,220],n=8)]),
 dict(n='anthias',c=[255,122,60],ryg=[250,96,70],bug=[255,176,130],slut=.74,top=[(0,.0),(.03,.035),(.12,.075),(.30,.095),(.50,.078),(.67,.036),(.74,.032)],bot=[(0,.0),(.03,.03),(.12,.066),(.30,.086),(.50,.072),(.67,.034),(.74,.030)],gæl=.19,oje=(.095,.024,.0135),mund=(.0,.0,.03),ring=[200,90,220],sk=54,sks=.09,mal=anthias,bryst=(.21,-.012,.12,0,[255,150,110]),
  finner=[dict(fod=[(.735,.030),(.74,0),(.735,-.028)],kant=[(.995,.118),(.90,.072),(.848,.030),(.838,0),(.848,-.030),(.90,-.070),(.995,-.116)],c=[246,90,150],c2=[255,170,120],b=8,n=16),dict(fod=[(.19,.084),(.40,.09),(.66,.038)],kant=[(.21,.172),(.27,.122),(.50,.136),(.70,.092),(.71,.045)],c=[255,130,90],c2=[240,70,150],b=10,n=30),dict(fod=[(.42,-.08),(.66,-.036)],kant=[(.50,-.14),(.66,-.10),(.70,-.045)],c=[255,130,90],c2=[240,70,150],b=10,n=16),dict(fod=[(.20,-.078),(.26,-.085)],kant=[(.36,-.165),(.34,-.11)],c=[250,110,130],n=8)]),
 dict(n='fysiler',c=[44,128,214],ryg=[24,84,170],bug=[230,240,248],slut=.80,top=[(0,.0),(.03,.026),(.14,.058),(.36,.072),(.58,.058),(.74,.026),(.80,.022)],bot=[(0,.0),(.03,.022),(.14,.052),(.36,.066),(.58,.054),(.74,.025),(.80,.021)],gæl=.185,oje=(.085,.016,.0125),mund=(.0,.0,.03),ring=[240,244,248],sk=70,sks=.07,mal=fysil,bryst=(.20,-.008,.12,0,[200,224,240]),
  finner=[dict(fod=[(.795,.020),(.80,0),(.795,-.019)],kant=[(.99,.098),(.915,.055),(.880,.020),(.872,0),(.880,-.020),(.915,-.054),(.99,-.097)],c=[60,120,190],c2=[20,40,80],b=8,n=14),dict(fod=[(.28,.068),(.50,.062),(.73,.027)],kant=[(.31,.108),(.52,.088),(.73,.048),(.745,.030)],c=[120,170,210],n=26,a=.9),dict(fod=[(.52,-.058),(.73,-.026)],kant=[(.56,-.088),(.72,-.046),(.745,-.029)],c=[190,214,230],n=16,a=.9)])]
A=Image.new('RGBA',(W*2,H*4)); KR=[]
for i,sp in enumerate(S):
    A.paste(fisk(sp),((i%2)*W,(i//2)*H)); KR.append(dict(n=sp['n'],e=sp['slut'],t=[[round(a,3),round(b,3)] for a,b in sp['top']],b=[[round(a,3),round(b,3)] for a,b in sp['bot']]))
A.save(os.path.join(UD,'fisk.webp'),quality=84,method=6,alpha_quality=86); json.dump(KR,open('/tmp/krop.json','w'),separators=(',',':')); print('fisk',A.size,os.path.getsize(os.path.join(UD,'fisk.webp')))

# ---------- skildpadde: øverst skjoldet set oppefra, nederst skindet ----------
n=512; R2=np.random.default_rng(3)
def voronoi(pts,n,fx=1.,fy=1.):
    y,x=np.mgrid[0:n,0:n]/n; t=cKDTree(np.array(pts)*[fx,fy]); d,i=t.query(np.c_[(x*fx).ravel(),(y*fy).ravel()],k=2); return d[:,0].reshape(n,n),d[:,1].reshape(n,n),i[:,0].reshape(n,n),x,y
# skjold: 5 rygplader, 4 par sideplader og randplader (x = venstre-højre, y = forfra og bagud)
P=[(.5,.11),(.5,.29),(.5,.48),(.5,.67),(.5,.85)]+[(.5+s*.255,y) for s in(-1,1) for y in(.20,.40,.60,.78)]
for k in range(24):
    a=2*math.pi*(k+.5)/24; P.append((.5+.475*math.sin(a),.5-.485*math.cos(a)))
d0,d1,i,x,y=voronoi(P,n); kant=np.clip((d1-d0)/.016,0,1); q=np.array(P); vx,vy=x-q[i,0],y-q[i,1]; v=np.arctan2(vy,vx)
straale=.5+.5*np.sin(v*17+R2.random(len(P))[i]*6+6*np.sin(v*3)); f=np.clip(d0/.13,0,1); C=np.array([104,74,38.])*(1-f[...,None])+np.array([170,122,58.])*f[...,None]; C=C*(1-.55*(straale*f)[...,None])+np.array([58,40,22.])*(.55*(straale*f))[...,None]
C=C*(.35+.65*kant)[...,None]+np.array([206,180,120.])*((1-kant)*.55)[...,None]; C*=(.86+.28*nd.gaussian_filter(R2.random((n,n)),2)/.5*.5)[...,None]
# skind: mørke plader med lyse fuger
def poi(m,r,n0=60000):
    p=[]
    for _ in range(n0):
        a=R2.random(2)
        if all((a[0]-b[0])**2+(a[1]-b[1])**2>r*r for b in p): p.append(a)
        if len(p)>=m: break
    return p
d0,d1,i,x,y=voronoi(poi(330,.040),n); kant=np.clip((d1-d0)/.012,0,1); t=(.8+.4*R2.random(400))[i]; D=np.array([92,84,52.])[None,None]*t[...,None]*kant[...,None]+np.array([222,206,158.])[None,None]*(1-kant)[...,None]
Image.fromarray(np.clip(np.hstack([C,D]),0,255).astype(np.uint8)).resize((768,384),Image.LANCZOS).save(os.path.join(UD,'padde.webp'),quality=80,method=6); print('padde',os.path.getsize(os.path.join(UD,'padde.webp')))
# ---------- viftekoral: grene, der vokser mod lyset (space colonization) ----------
N=1024; r=np.random.default_rng(6); pk=[]
while len(pk)<5200:
    a=r.uniform(.03*math.pi,.97*math.pi); q=math.sqrt(r.random()); ymax=.90*(.90+.08*math.sin(5*a+1)); pk.append((.5+.49*q*math.cos(a)*1.0,.02+ymax*q*math.sin(a)))
pk=np.array(pk)*N; nod=[(N*.5,2.)]; far=[-1]; ak=np.ones(len(pk),bool); ST=7.
for it in range(420):
    T=cKDTree(np.array(nod)); dd,ii=T.query(pk[ak]); med=dd<120
    if not med.any(): break
    ret={}
    for p_,j in zip(pk[ak][med],ii[med]):
        u=p_-np.array(nod[j]); u/=np.hypot(*u)+1e-9; ret.setdefault(j,np.zeros(2)); ret[j]+=u
    ny=0
    for j,u in ret.items():
        u=u/(np.hypot(*u)+1e-9)+r.normal(0,.10,2); u/=np.hypot(*u); q=np.array(nod[j])+u*ST
        if T.query(q)[0]<ST*.55: continue
        nod.append(tuple(q)); far.append(j); ny+=1
    T=cKDTree(np.array(nod)); dd,_=T.query(pk); ak&=dd>13
    if not ak.any() or ny==0: break
vaegt=np.ones(len(nod))
for j in range(len(nod)-1,0,-1): vaegt[far[j]]+=vaegt[j]
im=Image.new('L',(N,N),0); g=ImageDraw.Draw(im)
for j in range(1,len(nod)):
    a,b=nod[j],nod[far[j]]; w_=3.4+.62*vaegt[j]**.44; g.line([(a[0],N-a[1]),(b[0],N-b[1])],fill=255,width=int(round(w_))); g.ellipse([a[0]-w_/2,N-a[1]-w_/2,a[0]+w_/2,N-a[1]+w_/2],fill=255)
v=np.asarray(im,float)/255; s=.62+.38*np.clip(nd.gaussian_filter(v,3)*1.5-.45,0,1); s*=.9+.2*nd.gaussian_filter(r.random((N,N)),1.4)/.5-.1
F=Image.fromarray(np.dstack([s*255]*3+[v*255]).clip(0,255).astype(np.uint8),'RGBA').resize((512,512),Image.LANCZOS); F.save(os.path.join(UD,'vifte.webp'),quality=72,method=6,alpha_quality=84); print('vifte',len(nod),os.path.getsize(os.path.join(UD,'vifte.webp')))
