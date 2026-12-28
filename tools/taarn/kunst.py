# Otte egne billeder til væggene (4x2 felter)
import numpy as np, cv2, math
C=384; A=np.zeros((2*C,4*C,3),np.uint8); r=np.random.default_rng(5)
def c(s): s=s.lstrip('#'); return tuple(int(s[i:i+2],16) for i in (4,2,0))
def ny(b): return np.full((C*3,C*3,3),c(b),np.uint8)
S=C*3
def pol(im,p,f): cv2.fillPoly(im,[np.round(np.array(p)*S*8).astype(np.int32)],c(f),cv2.LINE_AA,3)
def cir(im,x,y,q,f,t=-1): cv2.circle(im,(int(x*S*8),int(y*S*8)),int(q*S*8),c(f),t,cv2.LINE_AA,3)
def lag(im,y,amp,f,s,n=3):
    q=np.random.default_rng(s); x=np.linspace(0,1,120); k=sum(math.exp(-i*.7)*np.sin(x*(i+1)*q.uniform(2.5,5)+q.random()*6) for i in range(n)); pol(im,[(0,1)]+[(a,y+amp*b) for a,b in zip(x,k)]+[(1,1)],f)
L=[]
im=ny('#e9d3b4'); cir(im,.66,.40,.17,'#d9653b'); [lag(im,.56+.10*i,.03,f,i+2) for i,f in enumerate(['#8fb0b3','#5b8790','#33616d','#1f3f4b'])]; L.append(im)
im=ny('#efe6d6'); pol(im,[(.18,.9)]+[(.18+.20*(1-math.cos(a)),.48-.30*math.sin(a)) for a in np.linspace(0,math.pi,40)]+[(.58,.9)],'#c98f3a'); pol(im,[(.46,.9)]+[(.46+.19*(1-math.cos(a)),.62-.24*math.sin(a)) for a in np.linspace(0,math.pi,40)]+[(.84,.9)],'#5d6b4a'); cir(im,.73,.22,.085,'#a5502f'); L.append(im)
im=ny('#f0ddc6'); [cir(im,.5,.62,.44-.055*i,f) for i,f in enumerate(['#a5502f','#f0ddc6','#c67b5c','#f0ddc6','#e0a070','#f0ddc6','#d9653b'])]; pol(im,[(0,.62),(1,.62),(1,1),(0,1)],'#f0ddc6'); [pol(im,[(.06,.66+.055*i),(.94,.66+.055*i),(.94,.675+.055*i),(.06,.675+.055*i)],'#a5502f') for i in range(5)]; L.append(im)
im=ny('#e6ddcf')
for i in range(17): x=np.linspace(.07,.93,160); y=.12+.047*i+.028*np.sin(x*7+i*.42)*np.exp(-((x-.55)/.26)**2)*2.2; cv2.polylines(im,[np.round(np.stack([x,y],1)*S*8).astype(np.int32)],False,c('#2f4a52'),7,cv2.LINE_AA,3)
L.append(im)
im=ny('#cfd9da'); cir(im,.25,.27,.08,'#f4efe6'); [lag(im,.42+.12*i,.06,f,i+12) for i,f in enumerate(['#a9bcc4','#7f9aa4','#54727d','#2f4a52'])]; L.append(im)
im=ny('#ecd9cc'); pol(im,[(.5+.23*math.cos(a)*(1+.12*math.sin(3*a)),.5+.33*math.sin(a)*(1+.1*math.cos(2*a))) for a in np.linspace(0,2*math.pi,90)],'#c67b5c'); pol(im,[(.36+.15*math.cos(a)*(1+.15*math.sin(2*a+1)),.45+.24*math.sin(a)) for a in np.linspace(0,2*math.pi,90)],'#e8b9a2'); x=np.linspace(0,1,200); cv2.polylines(im,[np.round(np.stack([.12+.76*x,.5+.2*np.sin(x*9)*np.cos(x*3)],1)*S*8).astype(np.int32)],False,c('#3b2a24'),8,cv2.LINE_AA,3); L.append(im)
im=ny('#f1e4cd'); [lag(im,.34+.14*i,.07,f,i+31) for i,f in enumerate(['#e4c795','#d3a765','#b9834a','#7d5836'])]; L.append(im)
im=ny('#cfe0e2'); lag(im,.72,.02,'#5b8790',55); pol(im,[(.24,.62),(.78,.62),(.69,.78),(.33,.78)],'#a5502f'); pol(im,[(.49,.58),(.49,.16),(.27,.58)],'#f4efe6'); pol(im,[(.52,.58),(.52,.24),(.71,.58)],'#c98f3a'); cir(im,.82,.2,.07,'#e9b44c'); L.append(im)
for i,im in enumerate(L):
    g=cv2.GaussianBlur(r.normal(0,1,(S,S)).astype(np.float32),(0,0),1.6); g=g/g.std(); w=cv2.GaussianBlur(r.normal(0,1,(S,S)).astype(np.float32),(0,0),30); w=w/w.std(); q=np.clip(im.astype(np.float32)*(1+.028*g[...,None]+.02*w[...,None]),0,255).astype(np.uint8); A[(i//4)*C:(i//4+1)*C,(i%4)*C:(i%4+1)*C]=cv2.resize(q,(C,C),interpolation=cv2.INTER_AREA)
cv2.imwrite('ud/tex/kunst.webp',A,[cv2.IMWRITE_WEBP_QUALITY,82])
