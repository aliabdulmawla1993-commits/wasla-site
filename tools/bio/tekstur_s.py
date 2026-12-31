# Tæppet i biografsalen: vifter i vinrødt, blomme og guld (egen tegning), og læderets korn.   python3 tekstur_s.py -> ud/tex/biotaeppe.webp, laeder-n.webp
import numpy as np, cv2, os
os.makedirs('ud/tex',exist_ok=True); N=1024; S=2; n=N*S; rng=np.random.default_rng(4)
yy,xx=np.mgrid[0:n,0:n].astype(np.float32)/n; F=np.zeros((n,n,3),np.float32); Z=np.full((n,n),-1.,np.float32)
rgb=lambda h:np.array([int(h[i:i+2],16)/255 for i in (0,2,4)],np.float32)
VIN,BLOM,GULD,DYB,TEAL=rgb('5a1420'),rgb('2c1220'),rgb('b98a45'),rgb('1c0c14'),rgb('1d4a4c')
k=4; b=1/k; r=b/2*1.0; hh=b/2          # 4 vifter på tværs, 8 rækker
def lag(m,c): F[m]=c
F[:]=DYB; TE=np.zeros((2*k,k),bool); TE[[0,1,3,4,6,7],[0,2,1,3,0,2]]=1
rk=[]
for j in range(-1,2*k+2):
    for i in range(-1,k+1): rk.append((j,i))
for j,i in sorted(rk):          # øverste rækker først, de næste ligger ovenpå
    cx=(i+.5+(j%2)*.5)*b; cy=j*hh+r; dx=xx-cx; dy=yy-cy; d=np.hypot(dx,dy)/r; ind=(d<1)&(yy<=cy)
    a=np.arctan2(-dy,dx); st=np.abs(((a/np.pi*9)%1)-.5)
    c=np.where((d>.955)[...,None],GULD,np.where((d>.80)[...,None],VIN,np.where((d>.765)[...,None],GULD*.8,np.where((d>.34)[...,None],np.where((st>.455)[...,None],GULD*.72,np.where(TE[j%(2*k),i%k],TEAL*.62,BLOM)),np.where((d>.30)[...,None],GULD*.9,VIN*1.15)))))
    F[ind]=c[ind]
    dm=np.abs(xx-cx-b/2)/(b*.045)+np.abs(yy-cy-hh*.42)/(b*.09); m=dm<1; F[m]=np.where((dm<.55)[...,None],VIN*1.2,GULD)[m]
F=cv2.resize(F,(N,N),interpolation=cv2.INTER_AREA)
# garn: små totter og let slid
g=rng.random((N//4,N//4)).astype(np.float32); g=cv2.resize(g,(N,N),interpolation=cv2.INTER_NEAREST); s=cv2.GaussianBlur(rng.random((N,N)).astype(np.float32),(0,0),1.1); s=(s-s.mean())/s.std(); bl=cv2.GaussianBlur(np.tile(rng.random((N//8,N//8)).astype(np.float32),(8,8)),(0,0),14); bl=(bl-bl.mean())/bl.std()
F=np.clip(F*(1+.10*s+.035*bl+.05*(g-.5))[...,None],0,1); cv2.imwrite('ud/tex/biotaeppe.webp',(F[...,::-1]*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80])
# læder: celler med bløde furer
M=512; p=rng.random((900,2))*M; P=np.concatenate([p+[a,b_] for a in(-M,0,M) for b_ in(-M,0,M)]); from scipy.spatial import cKDTree
q=np.stack(np.meshgrid(np.arange(M),np.arange(M)),-1).reshape(-1,2)+.5; dd,_=cKDTree(P).query(q,k=2); h=np.clip((dd[:,1]-dd[:,0])/5.5,0,1).reshape(M,M).astype(np.float32); h=h**.6; f=np.tile(h,(3,3)); f=cv2.GaussianBlur(f,(0,0),1.0)[M:2*M,M:2*M]
gx=(np.roll(f,-1,1)-np.roll(f,1,1))*2.2; gy=(np.roll(f,-1,0)-np.roll(f,1,0))*2.2; l=1/np.sqrt(gx*gx+gy*gy+1); im=np.stack([l*.5+.5,(gy*l)*.5+.5,(-gx*l)*.5+.5],2); cv2.imwrite('ud/tex/laeder-n.webp',(im*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88])
