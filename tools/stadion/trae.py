# Træer til pladsen udenfor: fire kroner malet af bladklynger. R = lys oppefra, G = dybde i kronen, B = farvetone
import numpy as np,cv2,os
r=np.random.default_rng(4); N=512; ud=np.zeros((N*2,N*2,4),np.float32)
for v in range(4):
    S=2; im=np.zeros((N*S,N*S,4),np.float32); h=N*S; cx=h/2
    # stamme og grene
    def gren(x,y,a,l,w,d):
        x2,y2=x+np.cos(a)*l,y-np.sin(a)*l; cv2.line(im,(int(x),int(y)),(int(x2),int(y2)),(.18,.25,.05,1),max(1,int(w)),cv2.LINE_AA)
        if d: [gren(x2,y2,a+r.uniform(-.7,.7),l*r.uniform(.62,.8),w*.62,d-1) for _ in range(3)]
    gren(cx,h*.985,np.pi/2+r.uniform(-.05,.05),h*.24,h*.030,4)
    K=[(0,.60,.36,.30)]+[(r.uniform(-.24,.24),.52+r.uniform(-.17,.22),r.uniform(.13,.22),r.uniform(.12,.19)) for _ in range(9)]; P=[]
    for _ in range(5200):
        kx,ky,rx,ry=K[r.integers(len(K))]; d=r.normal(size=3); d/=np.linalg.norm(d); q=r.uniform(.62,1.03)**.6; P.append((kx+d[0]*rx*q,ky+d[1]*ry*q,d[2]*rx*q,d[1],q))
    P.sort(key=lambda p:p[2])
    for x,y,z,dy,q in P:
        if y<.27: continue
        lys=np.clip(.42+.40*dy+.55*(y-.55)+.28*z+r.normal()*.07-.18*x,0,1); dyb=np.clip(.55+1.1*z,0,1); R=h*r.uniform(.008,.016); a=r.uniform(0,180); cv2.ellipse(im,(int(cx+x*h),int(h-y*h)),(int(R*1.25),int(R*.75)),a,0,360,(float(lys),float(dyb),float(np.clip(.5+r.normal()*.18,0,1)),1),-1,cv2.LINE_AA)
    im=cv2.resize(im,(N,N),interpolation=cv2.INTER_AREA); ud[(v//2)*N:(v//2)*N+N,(v%2)*N:(v%2)*N+N]=im
ud[...,:3]/=np.maximum(ud[...,3:],1e-3); os.makedirs('ud',exist_ok=True); m=cv2.dilate(ud[...,:3],np.ones((9,9))); ud[...,:3]=np.where(ud[...,3:]>.02,ud[...,:3],m)
cv2.imwrite('ud/trae.webp',np.clip(ud[...,[2,1,0,3]]*255,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,82]); print('trae',os.path.getsize('ud/trae.webp')//1024,'kB')
