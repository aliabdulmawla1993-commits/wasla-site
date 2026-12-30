"""Palmeblad, busk, bananblad og bark i ét billede til øen. Alt er tegnet her.
Kør: python3 tools/ferie/groent.py [ud-mappe]"""
import sys, os, math, random, colorsys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
UD=sys.argv[1] if len(sys.argv)>1 else 'media/ferie/'; os.makedirs(UD,exist_ok=True)
R=random.Random(7); rng=np.random.default_rng(7)
def hsv(h,s,v): return tuple(int(255*max(0,min(1,c))) for c in colorsys.hsv_to_rgb(h%1,max(0,min(1,s)),max(0,v)))
def bez(a,b,c,n):
    t=np.linspace(0,1,n)[:,None]; return (1-t)**2*np.array(a)+2*t*(1-t)*np.array(b)+t*t*np.array(c)
def blad(d,P,W,f,lys=1.22,moerk=.80,rib=None,spids=.8,rod=.35):
    """ét blad langs midterlinjen P med halv bredde W: to halvdele med hver sin tone og en ribbe"""
    n=len(P); T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]+1e-9; N=np.stack([-T[:,1],T[:,0]],1); t=np.linspace(0,1,n); w=W*((t+.10)/1.1)**rod*np.clip(1-t,0,1)**spids*1.45
    A=P+N*w[:,None]; B=P-N*w[:,None]; h,s,v=f
    d.polygon([tuple(q) for q in np.vstack([A,P[::-1]])],fill=hsv(h,s,v*lys)+(255,)); d.polygon([tuple(q) for q in np.vstack([B,P[::-1]])],fill=hsv(h+.006,s,v*moerk)+(255,))
    if rib: d.line([tuple(q) for q in P[:int(n*.92)]],fill=rib+(255,),width=max(1,int(W*.20)))
S=4
def palme(w=1024,h=512):
    im=Image.new('RGBA',(w*S//2,h*S//2),(0,0,0,0)); d=ImageDraw.Draw(im); W,H=im.size; cy=H/2; L=[]
    for sd in (-1,1):
        n=84
        for i in range(n):
            s=.055+.94*(i+R.random()*.5)/n; a=math.radians(78+(20-78)*s**.85+R.uniform(-4,4)); l=H*.56*math.sin(math.pi*(.13+.83*s))**.62*R.uniform(.92,1.05)*(1-.45*max(0,(s-.86)/.14))
            if R.random()<.025: l*=.55
            L.append((s,sd,a,l))
    L.sort(key=lambda q:q[0])
    for s,sd,a,l in L:
        x=W*(.01+.925*s); p0=(x,cy); b=a*.62; p1=(x+math.cos(a)*l*.5,cy+sd*math.sin(a)*l*.5); p2=(p1[0]+math.cos(b)*l*.52,p1[1]+sd*math.sin(b)*l*.50); p2=(min(p2[0],W-4),max(4,min(H-4,p2[1])))
        g=R.uniform(-1,1); f=(.268+.018*g-.03*max(0,s-.75),.66-.08*g,.44+.085*g+.05*s)
        if R.random()<.05: f=(.15,.55,.58)
        blad(d,bez(p0,p1,p2,16),W*.0052,f,rib=hsv(.22,.45,.62))
    for i in range(200):
        t=i/200; x=W*.94*t; r=H*.017*(1-t)**.8+2; d.ellipse([x-r,cy-r,x+r,cy+r],fill=hsv(.17,.48,.60-.10*t)+(255,))
    return im.resize((w,h),Image.LANCZOS)
def busk(w=512,h=512):
    im=Image.new('RGBA',(w*2,h*2),(0,0,0,0)); d=ImageDraw.Draw(im); W=w*2; L=[]
    for k in range(330):
        r=math.sqrt(R.random())*.385*W*(1+.13*math.sin(k*2.399*3));  a=R.random()*6.283; L.append((r,a))
    L.sort(key=lambda q:-q[0])
    for i,(r,a) in enumerate(L):
        lag=i/len(L); x,y=W/2+math.cos(a)*r,W/2+math.sin(a)*r*.95; b=a+R.uniform(-.9,.9); l=W*R.uniform(.105,.175); p0=(x-math.cos(b)*l*.35,y-math.sin(b)*l*.35); c=b+R.uniform(-.35,.35); p1=(p0[0]+math.cos(b)*l*.5,p0[1]+math.sin(b)*l*.5); p2=(p1[0]+math.cos(c)*l*.5,p1[1]+math.sin(c)*l*.5)
        g=R.uniform(-1,1); f=(.285+.02*g,.62-.10*g,.17+.36*lag**1.2+.05*g)
        if R.random()<.03: f=(.14,.62,.62)
        blad(d,bez(p0,p1,p2,14),l*.225,f,1.16,.86,hsv(.25,.44,.22+.42*lag),.62,.55)
    return im.resize((w,h),Image.LANCZOS)
def banan(w=512,h=256):
    W,H=w*2,h*2; im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im); cy=H/2
    for sd in (-1,1):
        n=130; kant=[]; rev=[R.random()<.085 for _ in range(n)]
        for i in range(n):
            s=i/(n-1); b=H*.455*math.sin(math.pi*min(1,.07+.93*s))**.52*(1-.10*s); kant.append(b)
        for i in range(n-1):
            s=i/(n-1); x0,x1=W*(.03+.95*i/(n-1)),W*(.03+.95*(i+1)/(n-1)); f=.30*W*.12; g=R.uniform(-1,1)*.5+math.sin(i*.9)*.5
            if rev[i]: continue
            c=hsv(.255+.008*g,.64,.50+.05*g+(.05 if sd>0 else -.03)); d.polygon([(x0,cy),(x1+1,cy),(min(W-2,x1+f*(1-s)+1),cy+sd*kant[i+1]),(min(W-2,x0+f*(1-s)),cy+sd*kant[i])],fill=c+(255,))
    for i in range(160):
        t=i/160; r=H*.022*(1-t)+2; x=W*.98*t; d.ellipse([x-r,cy-r,x+r,cy+r],fill=hsv(.20,.40,.66)+(255,))
    return im.resize((w,h),Image.LANCZOS)
def bark(w=512,h=256):
    y,x=np.mgrid[0:h,0:w]; a=np.zeros((h,w)); k=0.; ring=[]
    while k<w: ring.append(k); k+=R.uniform(9,19)
    boel=3.0*np.sin(2*np.pi*y/h+1)+1.7*np.sin(4*np.pi*y/h+2)
    for r in ring:
        q=x-r-boel; a-=.34*np.exp(-(q/1.7)**2); a+=.16*np.exp(-((q-3.6)/2.2)**2)
    st=lambda f,g,s: nd.zoom(np.pad(np.random.default_rng(s).random((f,g)),2,mode='wrap'),(h/f,w/g),order=3,mode='grid-wrap',grid_mode=True)[int(2*h/f):int(2*h/f)+h,int(2*w/g):int(2*w/g)+w]
    n=st(16,40,1)*.5+st(64,40,2)*.35+st(8,8,3)*.5-.65; v=np.clip(.60+a*.8+n*.42,.12,1); C=np.stack([v*176,v*158,v*134],2); m=np.clip((st(6,9,5)-.62)*4,0,1)[...,None]; C=C*(1-m*.35)+np.array([150,154,126])*m*.35
    return Image.fromarray(np.dstack([np.clip(C,0,255),np.full((h,w),255)]).astype(np.uint8),'RGBA')
A=Image.new('RGBA',(1024,1024),(0,0,0,0)); A.paste(palme(),(0,0)); A.paste(busk(),(0,512)); A.paste(banan(),(512,512)); A.paste(bark(),(512,768))
ImageDraw.Draw(A).rectangle([992,0,1023,31],fill=(150,128,62,255))      # kokosnød
a=np.asarray(A).astype(np.float32); al=a[...,3]; i=nd.distance_transform_edt(al<200,return_distances=False,return_indices=True); rgb=a[...,:3][i[0],i[1]]; ud=np.dstack([rgb,al]).astype(np.uint8)
im=Image.fromarray(ud,'RGBA'); im.save(os.path.join(UD,'groent.webp'),quality=84,method=6,alpha_quality=80,exact=True); print('groent.webp',im.size,os.path.getsize(os.path.join(UD,'groent.webp')))
b=Image.new('RGB',im.size,(196,214,222)); b.paste(im,(0,0),im); b.save('/home/claude/w/groent/vis.jpg',quality=88)
