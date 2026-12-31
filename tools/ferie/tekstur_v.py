# Materialebilleder til villaen: plankegulv, terrasse, stråtag, flet, brædder og jute. Træet kommer fra Poly Haven (CC0), resten er regnet ud.
import re,os
src=open('../taarn/tekstur.py',encoding='utf-8').read(); exec(src[:src.index('# ---- eg i sildeben')].replace("PH='kilde/' if os.path.isdir('kilde') else '../ph/'","PH='../taarn/kilde/'"))
eg=np.rot90(laes('oak_veneer_01_diff.webp')).copy(); wt=laes('wood_table_001_diff.webp'); wt=cv2.resize(wt,(1024,1024))
if wt.mean(0).std()>wt.mean(1).std(): wt=np.rot90(wt).copy()          # årer langs x
vn=eg[::-1].copy()*(.76+.48*stoej(1024,3,4,88,ay=5,ax=1))[...,None]
def braet(navn,kilde,basis,b,staerk,spred,fuge=1.5,stoed=True,graa=0,nk=1.2,dyb=.18,q=82,seed=3):
    r=np.random.default_rng(seed); c=N//b; A=np.zeros((N,N,3),np.float32);H=np.zeros((N,N),np.float32); K=ens(np.concatenate([kilde,kilde[:,::-1]],1),basis,staerk); g=stoej(N,3,5,seed+7,ay=8,ax=1)
    for i in range(b):
        y=r.integers(0,N-c);x=r.integers(0,2*N); s=np.roll(K,-x,1)[y:y+c,:N]*(1+r.normal(0,spred)); s=s*(1-graa)+graa*(s.mean(2,keepdims=True)*np.array([.96,.99,1.0],np.float32)); e=np.minimum(np.arange(c)+.5,c-.5-np.arange(c)); sp=np.clip((e-fuge)/2.2,0,1)[:,None]
        if stoed: st=r.integers(0,N); xe=np.minimum(np.abs((np.arange(N)-st+N//2)%N-N//2),50); sp=np.minimum(sp,np.clip((xe-.8)/1.4,0,1)[None])
        A[i*c:(i+1)*c]=s*(dyb+(1-dyb)*sp[...,None]); H[i*c:(i+1)*c]=sp
    A=A*(.93+.14*g[...,None]); gem(navn,A,q); normal(navn+'-n',H+A.mean(2)*.5,nk)
braet('planke',eg,rgb('#cdb08a'),8,.9,.06,1.0,seed=3,dyb=.35,nk=.8)                   # 1,6 m = 8 brede planker
braet('terrasse',eg,rgb('#b49a7a'),14,.8,.05,2.0,seed=5,graa=.45,nk=1.3)             # 1,96 m = 14 brædder
braet('panel',eg,rgb('#e4dccd'),10,.55,.03,1.6,stoed=False,seed=9,nk=1.3,dyb=.45)     # 1,3 m = 10 kalkede brædder
# ---- stråtag: tætte strå langs y (taghældningen), 1 x 1 m ----
r=np.random.default_rng(21); L=np.ones((N,N),np.float32)*.35; H=np.zeros((N,N),np.float32)
for k in range(9000):
    x=r.uniform(0,N); y=r.uniform(0,N); l=r.uniform(90,320); dx=r.normal(0,.05)*l; w=int(r.integers(1,4)); v=float(np.clip(r.normal(.62,.16),.2,1)); hh=k/9000
    for oy in (-N,0,N):
        for ox in (-N,0,N):
            p0=(x+ox,y+oy);p1=(x+ox+dx,y+oy+l)
            if max(p0[1],p1[1])<0 or min(p0[1],p1[1])>N or max(p0[0],p1[0])<-4 or min(p0[0],p1[0])>N+4: continue
            a=(int(p0[0]*8),int(p0[1]*8));b=(int(p1[0]*8),int(p1[1]*8)); cv2.line(L,a,b,v,w,cv2.LINE_AA,3); cv2.line(H,a,b,hh,w,cv2.LINE_AA,3)
m=stoej(N,4,4,33)[...,None]; A=rgb('#5d4a30')*(1-L[...,None])+rgb('#d9bf8c')*L[...,None]; A=A*(1-.35*m)+rgb('#a7a08c')*.35*m*(.4+.8*L[...,None]); gem('straa',A,80); normal('straa-n',cv2.GaussianBlur(H,(0,0),.8)*1.2+L*.8,1.5)
# ---- flet: palmeblade vævet over og under, 60 cm = 12 bånd ----
b=12;c=N//b;yy,xx=np.mgrid[0:N,0:N]; i=yy//c;j=xx//c; over=((i+j)%2==0); u=np.where(over,(yy%c)/c,(xx%c)/c); t=np.where(over,(xx%c)/c,(yy%c)/c); H=(np.sin(np.pi*np.clip(u,0,1))**.35)*(.55+.45*np.sin(np.pi*t))
fx=stoej(N,4,4,51,ay=26,ax=1);fy=stoej(N,4,4,52,ay=1,ax=26); F=np.where(over,fx,fy); r=np.random.default_rng(5); th=r.normal(1,.09,(b,1));tv=r.normal(1,.09,(1,b)); ton=np.where(over,np.repeat(np.repeat(th,c,0),N,1)[:N,:N] if False else th[np.minimum(i,b-1),0],tv[0,np.minimum(j,b-1)])
A=rgb('#c9a873')*(ton*(.70+.42*F))[...,None]*(.40+.60*np.clip(H*1.35,0,1))[...,None]; gem('flet',A.astype(np.float32),82); normal('flet-n',(H*1.4+F*.5).astype(np.float32),1.6)
# ---- jute, 40 cm ----
n=512;yy,xx=np.mgrid[0:n,0:n]; f=22; q=(np.abs(np.sin((xx/n*f+.5*((yy*f//n)%2))*math.pi))**.6)*(np.abs(np.sin(yy/n*f*math.pi))**.6); st=stoej(n,10,4,71); A=rgb('#c8a97e')*(.52+.42*q+.22*(st-.5))[...,None]; gem('jute',A.astype(np.float32),80); normal('jute-n',(q+.4*st).astype(np.float32),1.7)
print({f:os.path.getsize('ud/tex/'+f)//1024 for f in sorted(os.listdir('ud/tex')) if f.split('.')[0].replace('-n','') in('planke','terrasse','panel','straa','flet','jute')})
