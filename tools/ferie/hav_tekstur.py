"""Billeder til livet under vandet: hjernekoral, polypper, klippe, viftekoral, fisk, skildpadde og sandriller.
Alt er regnet og tegnet her. Kør: python3 tools/ferie/hav_tekstur.py [ud-mappe]"""
import sys, os, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
UD=sys.argv[1] if len(sys.argv)>1 else 'media/ferie/hav/'; os.makedirs(UD,exist_ok=True)
rng=np.random.default_rng(11)
def gem(a,n,q=82,alfa=False):
    im=Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA' if alfa else ('L' if a.ndim==2 else 'RGB')); im.save(os.path.join(UD,n),quality=q,method=6,alpha_quality=88); print(n,im.size,os.path.getsize(os.path.join(UD,n)))
def stoej(n,f,okt=4,seed=0):
    """gentagelig støj 0..1"""
    r=np.random.default_rng(seed); ud=np.zeros((n,n)); a=1; s=0
    for o in range(okt):
        k=f*2**o
        if k>n//2: break
        g=r.random((k,k)); g=np.pad(g,3,mode='wrap'); z=nd.zoom(g,n/k,order=3,mode='grid-wrap',grid_mode=True); m=round(3*n/k); z=z[m:m+n,m:m+n]; ud+=a*z; s+=a; a*=.5
    ud/=s; return (ud-ud.min())/(ud.max()-ud.min())
def hoejde(h,st,n,q=92):
    """rød = højde, grøn og blå = hældning (så ét opslag giver både farve og relief)"""
    h=np.clip(h,0,1); gx=(np.roll(h,-1,1)-np.roll(h,1,1))*st; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*st; L=np.sqrt(gx*gx+gy*gy+1)
    gem(np.dstack([h*255,(-gx/L*.5+.5)*255,(gy/L*.5+.5)*255]),n,q)
# 1) hjernekoral: labyrint ved reaktion og diffusion
def labyrint(n=256,trin=9000):
    U=np.ones((n,n),np.float32); V=np.zeros((n,n),np.float32); V+=(rng.random((n,n))<.12)*.5; U-=V*.5; V=nd.gaussian_filter(V,1.2,mode='wrap')
    F,k=.037,.060
    for i in range(trin):
        L=lambda A:.05*(np.roll(np.roll(A,1,0),1,1)+np.roll(np.roll(A,1,0),-1,1)+np.roll(np.roll(A,-1,0),1,1)+np.roll(np.roll(A,-1,0),-1,1))+.2*(np.roll(A,1,0)+np.roll(A,-1,0)+np.roll(A,1,1)+np.roll(A,-1,1))-A
        r=U*V*V; U+=.16*L(U)*1.25-r+F*(1-U); V+=.08*L(V)*1.25+r-(F+k)*V
    h=nd.gaussian_filter(V,.8,mode='wrap'); h=(h-h.min())/(h.max()-h.min()); return h
h=labyrint(); rille=nd.gaussian_filter(h,.6,mode='wrap'); fin=stoej(256,64,2,5)
hoejde((.12+.88*np.clip(rille*1.15-.05,0,1))*(.86+.14*fin),1.6,'hjerne.webp')
# 2) polypper: små knopper med hul i midten
def polyp(n=256,ant=520):
    p=[]; r=np.random.default_rng(4); fors=0
    while len(p)<ant and fors<60000:
        fors+=1; q=r.random(2)*n; ok=True
        for a in p:
            d=np.abs(a-q); d=np.minimum(d,n-d)
            if d[0]**2+d[1]**2<8.6**2: ok=False; break
        if ok: p.append(q)
    y,x=np.mgrid[0:n,0:n]; H=np.zeros((n,n))
    for i,(px,py) in enumerate(p):
        dx=np.abs(x-px); dy=np.abs(y-py); dx=np.minimum(dx,n-dx); dy=np.minimum(dy,n-dy); d=np.hypot(dx,dy); R=4.3+1.3*((i*7)%5)/4
        H=np.maximum(H,np.clip(1-(d/R)**2,0,1)**.6*(1-.75*np.exp(-(d/(R*.38))**2)))
    return H
P=polyp(); hoejde(nd.gaussian_filter((.30+.70*P)*(.86+.14*stoej(256,32,3,8)),.5,mode='wrap'),1.5,'polyp.webp')
# 3) klippe med kalkalger
n=512; a=stoej(n,5,6,21); b=stoej(n,7,5,22); c=stoej(n,24,4,23); d=stoej(n,60,3,24); hul=np.clip((stoej(n,40,2,25)-.72)*6,0,1)
def bl(x,y,t): return x*(1-t[...,None])+np.array(y)*t[...,None]
C=np.zeros((n,n,3))+np.array([120,104,84]); C=bl(C,[150,96,118],np.clip((a-.45)*4,0,1)); C=bl(C,[104,118,70],np.clip((b-.55)*4,0,1)*.8); C=bl(C,[196,150,92],np.clip((c-.68)*5,0,1)*.7); C=bl(C,[92,58,104],np.clip((.34-a)*5,0,1)*.7)
C*=(.62+.62*d)[...,None]; C*=(1-.7*hul)[...,None]; gem(np.asarray(Image.fromarray(np.clip(C*1.1,0,255).astype(np.uint8)).resize((256,256),3)),'klippe.webp',80)
hul2=np.clip((stoej(n,26,2,41)-.70)*5,0,1); G=.30*stoej(n,8,5,42)+.34*stoej(n,28,3,43)+.30*stoej(n,90,2,44); G=(G-G.min())/(G.max()-G.min()); G=np.clip(G*1.15-.10,0,1)*(1-.8*hul2)*(1-.6*hul); hoejde(nd.gaussian_filter(G,.7,mode='wrap'),2.2,'klippe-n.webp',86)
# 4) sandriller som normaler, og sandets farve
n=256; y,x=np.mgrid[0:n,0:n]/n; w=stoej(n,3,3,31)*.9; r=np.sin(2*np.pi*(6*y+w*1.3+.18*np.sin(2*np.pi*(2*x+w)))); r=np.sign(r)*np.abs(r)**.8*(.55+.45*stoej(n,4,2,33)); H=r*.5+.16*stoej(n,64,2,34)
gx=(np.roll(H,-1,1)-np.roll(H,1,1))*3.2; gy=(np.roll(H,-1,0)-np.roll(H,1,0))*3.2; L=np.sqrt(gx*gx+gy*gy+1); gem(np.dstack([(-gx/L*.5+.5)*255,(gy/L*.5+.5)*255,(1/L*.5+.5)*255]),'sand-n.webp',80)
