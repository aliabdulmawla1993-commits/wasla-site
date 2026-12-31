# Klodsen: gaden udenfor om dagen, let ude af fokus.   python3 gade_dag.py ud.webp
import sys, numpy as np, cv2
S=2; W,H=1536*S,512*S; r=np.random.default_rng(5); Y=np.linspace(0,1,H)[:,None]
c=lambda s:np.array([int(s[i:i+2],16) for i in(1,3,5)],float)
im=(c('#a9d3f0')*(1-Y)+c('#f3ead8')*Y)[:,None,:].repeat(W,1).reshape(H,W,3) if False else np.repeat((c('#9ccbee')[None]*(1-np.clip(Y*1.7,0,1))+c('#f6ecd8')[None]*np.clip(Y*1.7,0,1))[:,None,:],W,1)
def rekt(x0,y0,x1,y1,f): im[int(max(0,y0*H)):int(min(H,y1*H)),int(max(0,x0*W)):int(min(W,x1*W))]=f
def blob(x,y,a,b,f,op=1.):
    m=np.zeros((H,W),np.uint8); cv2.ellipse(m,(int(x*W),int(y*H)),(int(a*W),int(b*W)),0,0,360,255,-1,cv2.LINE_AA); q=(m/255.*op)[...,None]; im[:]=im*(1-q)+np.asarray(f)*q
for i in range(9): x=r.random(); y=.05+.16*r.random(); [blob(x+r.normal()*.03,y+r.normal()*.012,.022+.02*r.random(),.007+.006*r.random(),(255,255,255),.75) for _ in range(5)]
gr=.70; x=-.01; F=['#e6b04a','#c9553f','#f1e2c6','#5f8fb4','#d98a5b','#8fae86','#e9c9a0','#b94a3c','#f4d58a','#7d9fb0']; i=0
while x<1.01:
    b=.045+.022*r.random(); h=.36+.10*r.random(); f=c(F[i%len(F)]); i+=1; top=gr-h; rekt(x,top,x+b,gr,f); tag=c('#8c4a3a') if i%3 else c('#5a5f66')
    p=np.array([[x*W,top*H],[(x+b)*W,top*H],[(x+b*.82)*W,(top-.075)*H],[(x+b*.18)*W,(top-.075)*H]],np.int32); q=im.astype(np.uint8).copy(); cv2.fillPoly(q,[p],tag.tolist(),cv2.LINE_AA); im[:]=q
    n=int(r.integers(3,5))
    for e in range(4):
        for k in range(n): wx=x+b*(k+.5)/n; wy=top+.035+e*(h-.13)/3.6; rekt(wx-b*.075,wy,wx+b*.075,wy+.052,c('#fbf7ee')); rekt(wx-b*.058,wy+.006,wx+b*.058,wy+.046,c('#6d8ea3')+r.normal()*8)
    rekt(x+b*.08,gr-.088,x+b*.92,gr-.012,c(['#2f5d62','#7a3b32','#3d5a80','#e8e0cf'][i%4])); rekt(x+b*.14,gr-.074,x+b*.86,gr-.016,c('#cfe0e4')); rekt(x+b*.06,gr-.108,x+b*.94,gr-.088,c(F[(i*3+2)%len(F)])*.9); x+=b
rekt(0,gr,1,gr+.035,c('#cfc6b6')); rekt(0,gr+.035,1,gr+.15,c('#8d9299')); rekt(0,gr+.15,1,1,c('#d9d1c1'))
for k in range(26): rekt(k/26,gr+.088,k/26+.016,gr+.094,c('#f2efe6'))
for x in np.linspace(.03,.97,9)+r.normal(size=9)*.012:      # træer
    rekt(x-.0022,gr-.13,x+.0022,gr+.035,c('#7a5a40')); [blob(x+r.normal()*.011,gr-.20+r.normal()*.03,.016+.007*r.random(),.017+.007*r.random(),c(['#6fae62','#86c072','#5b9a57','#9bcf80'][int(r.integers(4))]),.95) for _ in range(9)]
for x,f in((.10,'#d9543f'),(.31,'#f0c04a'),(.52,'#e9e5dc'),(.71,'#4f86b5'),(.90,'#6aa77c')):      # biler
    y=gr+.060; rekt(x-.026,y-.012,x+.026,y+.020,c(f)); blob(x,y-.014,.017,.0085,c(f)); blob(x,y-.013,.013,.0055,c('#b9d6e0')); [blob(x+s*.016,y+.021,.0044,.0044,c('#2b2f36')) for s in(-1,1)]
for x in(.05,.19,.24,.41,.46,.60,.655,.80,.86,.97):      # folk
    y=gr+.012+.13*(r.random()>.6); f=c(['#d9543f','#3d6fa0','#f0b63c','#4a4f5c','#7aa77a','#c98aa6'][int(r.integers(6))]); blob(x,y-.052,.0034,.0034,c('#e8b795')); rekt(x-.0040,y-.043,x+.0040,y-.010,f); rekt(x-.0030,y-.010,x+.0030,y+.020,c('#3b4152'))
im=np.clip(im,0,255).astype(np.float32); im=cv2.GaussianBlur(np.concatenate([im[:,::-1][:, -200:],im,im[:,::-1][:,:200]],1),(0,0),4.2*S)[:,200:-200]; im=cv2.resize(im,(1536,512),interpolation=cv2.INTER_AREA); im=im*1.04+4
cv2.imwrite(sys.argv[1],np.clip(im,0,255).astype(np.uint8)[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,80])
