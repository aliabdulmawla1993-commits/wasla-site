# Kælderen: malet murværk, slebet beton og gaden udenfor i den blå time
import numpy as np, cv2, math
rng=np.random.default_rng(11); UD='ud/tex/'
def s2(a): a=np.clip(a,0,1); return np.where(a<=.0031308,a*12.92,1.055*a**(1/2.4)-.055)
def stoej(n,b,lo=0,hi=1e9,seed=0):
    q=np.random.default_rng(seed); f=np.fft.fft2(q.normal(size=(n,n))); k=np.hypot(*np.meshgrid(np.fft.fftfreq(n)*n,np.fft.fftfreq(n)*n)); w=np.where((k>lo)&(k<hi),1/np.maximum(k,1)**b,0); a=np.fft.ifft2(f*w).real; return (a-a.mean())/a.std()
def normal(H,m,styrke=1):      # H i meter, m meter pr. billede
    n=H.shape[0]; dx=(np.roll(H,-1,1)-np.roll(H,1,1))*n/m/2*styrke; dy=(np.roll(H,-1,0)-np.roll(H,1,0))*n/m/2*styrke; N=np.stack([-dx,dy,np.ones_like(H)],2); N/=np.linalg.norm(N,axis=2,keepdims=True); return N
def gem(n,rgb,N=None,q=86,nq=88): cv2.imwrite(UD+n+'.webp',(s2(rgb)[...,::-1]*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q]); N is not None and cv2.imwrite(UD+n+'-n.webp',((N[...,::-1]*.5+.5)*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,nq])
# ---- malet murværk: 1,2 m = 5 sten x 18 skifter ----
n=1024; m=1.2; y,x=np.mgrid[0:n,0:n]/n*m; r=(y/(m/18)).astype(int); xo=(x+(r%2)*.12+.0*r)%m; c=(xo/.24).astype(int); fx=(xo%.24); fy=y%(m/18); wob=stoej(n,1.6,2,60,3)*.0011; wob2=stoej(n,1.6,2,60,4)*.0011
d=np.minimum(np.minimum(fx-.006+wob,.234-fx+wob),np.minimum(fy-.006+wob2,(m/18)-.006-fy+wob2)); t=np.clip((d+.0035)/.0095,0,1); t=t*t*(3-2*t); R=np.random.default_rng(5); hb=R.normal(0,.0009,(18,5)); ta=R.normal(0,.006,(18,5)); tb=R.normal(0,.014,(18,5)); alb=R.normal(0,.018,(18,5))
H=t*(.0052+hb[r,c]+ta[r,c]*(fx-.12)+tb[r,c]*(fy-.033))+stoej(n,1.1,20,400,7)*.00016+stoej(n,1.5,4,40,8)*.00025*t; hul=(stoej(n,.9,60,300,9)>2.9); H-=cv2.GaussianBlur(hul.astype(float),(0,0),1.6,borderType=cv2.BORDER_WRAP if False else cv2.BORDER_REFLECT)*.0022
A=.80+alb[r,c]*t-.055*(1-t)+stoej(n,1.6,2,80,10)*.010; A=A-.10*np.clip(cv2.GaussianBlur((1-t),(0,0),5)-.25,0,1)
gem('mursten',np.stack([A,A*.985,A*.955],2),normal(H,m),84,88)
# ---- slebet beton: 2,4 m ----
m=2.4; a=stoej(n,1.7,1,40,21); b=stoej(n,1.2,8,200,22); s=stoej(n,.2,120,512,23); sky=.40+.030*a+.014*b+.012*s; kor=stoej(n,.5,90,420,24); sky-=.05*np.clip(kor-2.1,0,1); sky+=.05*np.clip(-kor-2.3,0,1); gl=np.stack([sky*1.03,sky*.995,sky*.94],2)
gem('beton',gl,normal(stoej(n,1.4,3,60,25)*.00035+b*.00008,m),84,86)
# ---- gaden udenfor ----
W,HH=1800,520; I=np.zeros((HH,W,3),np.float32); hz=330; Y=np.linspace(0,1,hz)[:,None]
top=np.array([.020,.050,.17]);mid=np.array([.085,.13,.30]);bund=np.array([.62,.34,.24]); g=np.where(Y[...,None]<.62,top+(mid-top)*(Y[...,None]/.62),mid+(bund-mid)*((Y[...,None]-.62)/.38)**1.5); I[:hz]=g.reshape(hz,1,3); q=np.random.default_rng(3); X=-20
glow=np.exp(-((np.arange(W)-W*.63)/330.)**2)[None,:,None]; I[:hz]+=glow*np.array([.55,.24,.10])*(Y[...,None]**3)
while X<W:
    w=int(q.uniform(120,205)); top_=int(q.uniform(60,165)); base=np.array([[.030,.028,.040],[.045,.030,.032],[.026,.034,.046],[.050,.040,.034]][q.integers(4)]); I[top_:hz+18,max(X,0):X+w]=base*(.8+.4*q.random())
    if q.random()<.6:      # gavl
        for k in range(34): x0=X+int(w/2*(k/34)); I[top_-34+ (34-k)-1 if False else top_-k-1, max(x0,0):max(X+w-int(w/2*(k/34)),0)]=base*.8
    c_=int(w/q.uniform(27,34)); st=(w)/(c_); e=int((hz-70-top_)/42)
    for j in range(max(e,1)):
        for i in range(c_):
            x0=int(X+st*i+st*.24); y0=top_+16+j*42; lit=q.random()<.42; col=(np.array([1.0,.58,.24])*q.uniform(.45,1.9) if q.random()<.86 else np.array([.55,.72,1.0])*q.uniform(.3,.9)) if lit else np.array([.05,.075,.13]); 
            if x0>=0: I[y0:y0+24,x0:x0+int(st*.52)]=col
    if q.random()<.8: x0=max(X+8,0); I[hz-46:hz+4,x0:X+w-8]=np.array([[1.0,.60,.28],[1.0,.72,.45],[.95,.45,.32],[.50,.80,.95]][q.integers(4)])*q.uniform(.55,1.25); I[hz-54:hz-46,x0:X+w-8]=np.array([[.30,.06,.05],[.05,.14,.12],[.25,.16,.04]][q.integers(3)])
    X+=w+ (0 if q.random()<.85 else 26)
I[hz+18:]=np.array([.018,.020,.030]); sp=I[hz-150:hz+4][::-1]; sp=cv2.resize(sp,(W,HH-hz-18)); sp=cv2.GaussianBlur(sp,(0,0),5,sigmaY=26); I[hz+18:]+=sp*.34*np.linspace(1,.45,HH-hz-18)[:,None,None]
def lys(x,y,r,c): cv2.circle(I,(int(x),int(y)),r,[float(v) for v in c],-1)
for i in range(9): x0=90+i*205+q.uniform(-18,18); I[165:hz+24,int(x0)-2:int(x0)+2]=.02; lys(x0,163,5,(26,15,6.5)); 
for i in range(3):
    xa,xb=[(0,620),(560,1240),(1190,1800)][i]
    for u in np.linspace(0,1,22): lys(xa+(xb-xa)*u,96+62*4*u*(1-u)+i*7,2,np.array([(16,8.5,3.2),(14,5,4),(15,11,6)][i])*q.uniform(.7,1.2))
for x0,c in ((250,(20,18,15)),(292,(20,18,15)),(760,(14,1.2,.8)),(796,(14,1.2,.8)),(1330,(20,18,15)),(1376,(20,18,15)),(1580,(14,1.2,.8)),(1610,(14,1.2,.8))): lys(x0,hz+42,4,c)
r=9; k=np.zeros((2*r+1,2*r+1),np.float32); yy,xx=np.mgrid[-r:r+1,-r:r+1]; k[(xx**2+yy**2)<=r*r]=1; k*=1+.35*((xx**2+yy**2)/r/r); k/=k.sum(); B=cv2.filter2D(I,-1,k,borderType=cv2.BORDER_REFLECT); B=B*.93+cv2.GaussianBlur(I,(0,0),34)*.12
out=1-np.exp(-B*1.25); cv2.imwrite('ud/gade.webp',(s2(out)[...,::-1]*255+np.random.default_rng(1).uniform(-.5,.5,out.shape)+.5).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,82])
