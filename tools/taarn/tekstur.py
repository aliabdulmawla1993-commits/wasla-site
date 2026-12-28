# Laver alle materialebilleder. Træ og puds kommer fra Poly Haven (CC0), resten er regnet ud.
import numpy as np, cv2, os, math
UD='ud/tex'; os.makedirs(UD,exist_ok=True); PH='kilde/' if os.path.isdir('kilde') else '../ph/'
rng=np.random.default_rng(11)
def laes(n): return cv2.imread(PH+n,cv2.IMREAD_COLOR).astype(np.float32)/255
def gem(n,a,q=84): cv2.imwrite(f'{UD}/{n}.webp',np.clip(a*255+.5,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q])
def rgb(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16)/255 for i in (4,2,0)],np.float32)      # BGR
def stoej(n,f,okt=5,seed=0,ay=1,ax=1,g=.5):
    """fliselagt støj 0..1"""
    r=np.random.default_rng(seed); out=np.zeros((n,n),np.float32); s=0;a=1
    for o in range(okt):
        fy,fx=max(1,int(round(f*ay*2**o))),max(1,int(round(f*ax*2**o))); 
        if max(fy,fx)>n//2: break
        z=r.random((fy,fx)).astype(np.float32); z=np.pad(z,((2,3),(2,3)),mode='wrap'); 
        yy=(np.arange(n)+.5)/n*fy+2-.5; xx=(np.arange(n)+.5)/n*fx+2-.5; mx,my=np.meshgrid(xx.astype(np.float32),yy.astype(np.float32)); out+=a*cv2.remap(z,mx,my,cv2.INTER_CUBIC); s+=a;a*=g
    return out/s
def normal(n,h,k,q=88):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; l=1/np.sqrt(dx*dx+dy*dy+1); gem(n,np.stack([l,(dy*l)*.5+.5,(-dx*l)*.5+.5],2)*np.array([.5,1,1],np.float32)+np.array([.5,0,0],np.float32),q)
def ens(a,maal,staerk=1):
    """samme middelfarve, men behold tegningen"""
    m=a.mean((0,1)); g=a.mean(2,keepdims=True)/a.mean(); return np.clip(maal*(1+(g-1)*staerk)*(.35*(a/np.maximum(m,1e-3))+.65),0,1)
N=1024
# ---- eg i sildeben (1,8 m felt) ----
eg=np.rot90(laes('oak_veneer_01_diff.webp')).copy(); vn=eg[::-1].copy(); vn=vn*(.72+.56*stoej(1024,3,4,88,ay=5,ax=1))[...,None]
def sildeben(navn,kilde,basis,k=6,per=2,spred=.09,staerk=1.0):
    c=N//(2*k*per); n=c*2*k*per; A=np.zeros((n,n,3),np.float32);H=np.zeros((n,n),np.float32); K=ens(kilde,basis,staerk); M=2*k*per; seen={}
    kh=cv2.rotate(K,cv2.ROTATE_90_CLOCKWISE)
    for j in range(M):
        for i in range(M):
            m=(i-j)%(2*k)
            if m==0:   # vandret stav starter
                t=1+rng.normal(0,spred); w,h=k*c,c; y,x=rng.integers(0,K.shape[0]-h),rng.integers(0,K.shape[1]-w); s=K[y:y+h,x:x+w]*t; hh=np.ones((h,w),np.float32)
            elif m==k: # lodret stav: celler (i, j..j-k+1)
                t=1+rng.normal(0,spred); w,h=c,k*c; y,x=rng.integers(0,kh.shape[0]-h),rng.integers(0,kh.shape[1]-w); s=kh[y:y+h,x:x+w]*t; hh=np.ones((h,w),np.float32)
            else: continue
            e=np.minimum(np.minimum(np.arange(w)[None]+.5,w-.5-np.arange(w)[None]),np.minimum(np.arange(h)[:,None]+.5,h-.5-np.arange(h)[:,None])); hh=np.clip(e/2.2,0,1); s=s*(.45+.55*np.clip(e/1.6,0,1))[...,None]
            ty=j*c if m==0 else (j-k+1)*c; yy=(np.arange(h)+ty)%n; xx=(np.arange(w)+i*c)%n; A[np.ix_(yy,xx)]=s;H[np.ix_(yy,xx)]=hh+rng.normal(0,.05)
    A=cv2.resize(A,(N,N),interpolation=cv2.INTER_AREA);H=cv2.resize(H,(N,N),interpolation=cv2.INTER_AREA); g=A.mean(2); gem(navn,A,82); normal(navn+'-n',H*1.0+g*.5,1.1)
sildeben('sildeben',eg,rgb('#c9a47a'))
sildeben('sildeben-moerk',vn,rgb('#6a4835'),staerk=1.35)
# ---- finer: eg og valnød ----
gem('eg',ens(cv2.resize(eg,(768,768)),rgb('#c39b6e'),1.0)); 
w=vn; gem('valnoed',ens(cv2.resize(w,(768,768)),rgb('#6e4a33'),1.6))
# ---- terrassebrædder (2,24 m = 16 brædder) ----
b=16;c=N//b;A=np.zeros((N,N,3),np.float32);H=np.zeros((N,N),np.float32);K=ens(np.concatenate([w,w],1),rgb('#a9744c'),1.5)
for i in range(b):
    y=rng.integers(0,N-c);x=rng.integers(0,N); s=np.roll(K,-x,1)[y:y+c,:N]*(1+rng.normal(0,.10)); e=np.minimum(np.arange(c)+.5,c-.5-np.arange(c)); sp=np.clip((e-1.5)/2.5,0,1)[:,None]; st=rng.integers(0,N); xe=np.minimum(np.abs((np.arange(N)-st+N//2)%N-N//2),50); sp=np.minimum(sp,np.clip((xe-.8)/1.5,0,1)[None]); A[i*c:(i+1)*c]=s*(.18+.82*sp[...,None]); H[i*c:(i+1)*c]=sp
gem('deck',A,82);normal('deck-n',H+A.mean(2)*.6,1.3)
# ---- travertin (2,4 x 2,4 m, fliser 120 x 60) ----
n1=stoej(N,3,6,1,ay=5,ax=1);n2=stoej(N,8,5,2,ay=6,ax=1);n3=stoej(N,40,3,3,ay=2.2,ax=1); h=n1*.6+n2*.4; h=(h-h.min())/(h.max()-h.min()); A=(1-h[...,None])*rgb('#e6d9c4')+h[...,None]*rgb('#cdb596'); por=np.clip((n3-.76)*9,0,1)*np.clip((n2-.45)*5,0,1); A=A*(1-.20*por[...,None])
J=np.ones((N,N),np.float32)
for r in range(4):
    y0=r*N//4; o=(r%2)*N//4
    for q in range(2): x0=(o+q*N//2)%N; f=1+rng.normal(0,.025); xs=(np.arange(N//2)+x0)%N; sh=rng.integers(0,N); A[y0:y0+N//4,xs]=np.roll(A,sh,1)[y0:y0+N//4,xs]*f; J[y0:y0+N//4,[x0,(x0+1)%N]]=0
    J[[y0,(y0+1)%N]]=0
A*=(.72+.28*J)[...,None]; gem('travertin',A,82); normal('travertin-n',J*.8-por*.8,1.0)
# ---- marmor med vinrøde årer (2 m) ----
def aarer(seed,f,skarp): 
    d=stoej(N,3,5,seed+50)*1.0; mx,my=np.meshgrid(np.arange(N,dtype=np.float32),np.arange(N,dtype=np.float32)); q=stoej(N,f,5,seed); q=cv2.remap(np.pad(q,((0,1),(0,1)),mode='wrap'),(mx+d*260)%N,(my+np.roll(d,300,1)*260)%N,cv2.INTER_LINEAR); return np.exp(-np.abs(q-.5)*skarp)
a1=aarer(5,3,34)*np.clip((stoej(N,3,3,9)-.35)*3,0,1);a2=aarer(6,6,60)*.55*np.clip((stoej(N,4,3,19)-.4)*3,0,1); sky=stoej(N,3,4,77); A=rgb('#efe9e2')*(1-.10*sky[...,None]); v=np.clip(a1+a2,0,1)[...,None]; A=A*(1-v)+(rgb('#6d2f35')*.75+rgb('#b0897c')*.25)*v; gem('marmor',A,84)
# ---- mørkegrøn sten til bad ----
a1=aarer(15,4,40)*np.clip((stoej(N,3,3,29)-.35)*3,0,1); g0=stoej(N,5,6,31); A=(rgb('#24443c')*(1-g0[...,None])+rgb('#3f6a5c')*g0[...,None]); v=np.clip(a1*.8,0,1)[...,None]; A=A*(1-v)+rgb('#cfd8c8')*v; gem('groensten',A,84)
# ---- små fliser (zellige, 80 cm = 8) ----
c=N//8;A=np.zeros((N,N,3),np.float32);H=np.zeros((N,N),np.float32)
for i in range(8):
    for j in range(8):
        e=np.minimum(np.minimum(np.arange(c)[None]+.5,c-.5-np.arange(c)[None]),np.minimum(np.arange(c)[:,None]+.5,c-.5-np.arange(c)[:,None])); k=np.clip((e-1.5)/3,0,1); A[i*c:(i+1)*c,j*c:(j+1)*c]=(rgb('#e9e4da')*(1+rng.normal(0,.045)))*k[...,None]+rgb('#b9b4a8')*(1-k[...,None]); gx,gy=rng.normal(0,.35,2); xx,yy=np.meshgrid(np.linspace(-1,1,c),np.linspace(-1,1,c)); H[i*c:(i+1)*c,j*c:(j+1)*c]=k*(1.2+gx*xx+gy*yy)
gem('fliser',A,80);normal('fliser-n',H+stoej(N,10,3,41)*1.2,1.6)
# ---- stof: linned og bouclé (30 cm / 40 cm) ----
n=512;yy,xx=np.mgrid[0:n,0:n]; f=48; tw=np.sin(xx/n*2*math.pi*f)*.5+.5; tv=np.sin(yy/n*2*math.pi*f)*.5+.5; chk=((xx*f*2//n+yy*f*2//n)%2); H=np.where(chk,tw,tv).astype(np.float32)
def st(s,ay,ax): return cv2.resize(stoej(n,8,4,s,ay=ay,ax=ax),(n,n))
A=(.86+.10*H+.10*(st(61,1,8)-.5)+.10*(st(62,8,1)-.5)); gem('linned',np.repeat(A[...,None],3,2),80); normal('linned-n',H,1.1)
q=np.random.default_rng(3); P=np.zeros((n,n),np.float32)
for _ in range(2600):
    x,y=q.integers(0,n,2); r=q.uniform(5,11); X=(xx-x+n//2)%n-n//2;Y=(yy-y+n//2)%n-n//2; s=slice(max(0,y-14),y+15);t=slice(max(0,x-14),x+15); d=np.sqrt(X[s,t]**2+Y[s,t]**2); P[s,t]=np.maximum(P[s,t],np.sqrt(np.clip(1-(d/r)**2,0,1))*q.uniform(.7,1))
gem('boucle',np.repeat((.90+.10*P)[...,None],3,2),78); normal('boucle-n',P,2.0)
# ---- vævet tæppe (50 cm) ----
f=20; H=(np.abs(np.sin(xx/n*math.pi*f))*.7+.3)*(np.abs(np.sin((yy/n*f*2+((xx*f//n)%2)*.5)*math.pi))*.6+.4); H=H.astype(np.float32); gem('taeppe',np.repeat((.72+.28*H+.08*(st(71,2,2)-.5))[...,None],3,2),78); normal('taeppe-n',H,1.6)
# ---- puds ----
p=laes('white_plaster_02_diff.webp').mean(2); p=cv2.resize(p,(512,512)); p=p/cv2.GaussianBlur(np.tile(p,(3,3)),(0,0),40)[512:1024,512:1024]; gem('puds',np.repeat((.975+(p-1)*.16)[...,None],3,2),80); cv2.imwrite(UD+'/puds-n.webp',cv2.resize(cv2.imread(PH+'white_plaster_02_nor.webp'),(512,512)),[cv2.IMWRITE_WEBP_QUALITY,84])
# ---- terrazzo (1,2 m) ----
T=np.ones((N,N,3),np.float32)*rgb('#e4ded3'); far=[rgb(x) for x in ('#b9785a','#8d9a94','#d9b98c','#5e6a68','#f4efe6','#c9a793')]
for _ in range(1500):
    x,y=rng.integers(0,N,2); r=rng.uniform(3,17)*rng.uniform(.5,1); m=rng.integers(4,7); an=np.sort(rng.random(m))*2*math.pi; pts=np.stack([np.cos(an),np.sin(an)],1)*r*rng.uniform(.6,1,(m,1)); col=far[rng.integers(len(far))]*rng.uniform(.9,1.06)
    for ox in (-N,0,N):
        for oy in (-N,0,N):
            if -20<x+ox<N+20 and -20<y+oy<N+20: cv2.fillPoly(T,[np.round((pts+[x+ox,y+oy])*8).astype(np.int32)],col.tolist(),cv2.LINE_AA,3)
gem('terrazzo',T,82)
print({f:os.path.getsize(UD+'/'+f)//1024 for f in sorted(os.listdir(UD))}, sum(os.path.getsize(UD+'/'+f) for f in os.listdir(UD))//1024,'kB')
