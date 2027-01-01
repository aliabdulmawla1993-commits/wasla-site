# Musik og lyde til "Den lange hund". Alt er lavet her fra bunden.   python3 lyd.py
from grund import *
D=18.; S=Spor(D); I=S.ind
SW=[1.8,2.6,3.3,3.9,4.42,4.87]; BUND,ZOOM,FLOEJT,TRAEVL,LAND=5.52,7.25,7.98,8.36,8.9; QA=[9.85,11.,12.15]; SLUT=13.3; b=.2875; VOV=[17.0375,17.325]
def banjo(m,v=.8,d=.9):                     # strengen er stemt helt rent
    y=guitar(m,min(1,v+.2),d+.1); f=hz(m); p=int(round(SR/f)); t=tid(d); u=np.arange(len(t))*f*(p+.5)/SR; x=np.interp(u,np.arange(len(y)),y); x=x*np.exp(-t*4.2); k=flt(x,'bandpass',[650,1500],1)*.9+flt(x,'bandpass',[2200,6500])*1.25+flt(x,'highpass',170)*.55
    k+=flt(rng.normal(size=len(t)),'bandpass',[1500,5200])*np.exp(-t*420)*.10*v; return np.tanh(k*1.5)*.60*v
def kbas(m,d=.34,v=1.): t=tid(d); f=hz(m); x=sum(np.sin(2*np.pi*f*h*t+.2*h)*np.exp(-t*(3.0+2.3*h))/h**.9 for h in range(1,9)); return np.tanh(1.5*x)*np.minimum(1,t/.003)*np.minimum(1,(d-t)/.02)*v*.66
def hak(t,ak,v=.6):                         # mandolin: kort anslag paa to og fire
    for j,m in enumerate(ak): x=guitar(m,.95,.16); u=tid(.16); I('ma',t+j*.0035,flt(x[:len(u)],'highpass',500)*np.exp(-u*26),.42*v,.35)
def boerste(v=1.): t=tid(.12); return flt(rng.normal(size=len(t)),'bandpass',[1800,9000])*np.exp(-t*34)*v
def floejte(noder,v=.5):
    """noder: (start, slut, tone) i sekunder. Mundfloejt med glid, luft og lidt vibrato"""
    a,z=noder[0][0],noder[-1][1]; n=int(SR*(z-a+.12)); t=np.arange(n)/SR; f=np.zeros(n); e=np.zeros(n); sidst=hz(noder[0][2])
    for s,l,m in noder:
        i,j=int((s-a)*SR),int((l-a)*SR); u=np.arange(n-i)/SR; f[i:]=hz(m)+(sidst-hz(m))*np.exp(-u/.016); sidst=hz(m); q=np.arange(j-i)/SR; e[i:j]=np.maximum(e[i:j],np.clip(q/.028,0,1)*np.clip((l-s-q)/.035,0,1))
    e=np.convolve(e,np.ones(300)/300,'same'); ph=2*np.pi*np.cumsum(f*(1+.0055*np.sin(2*np.pi*5.6*t)))/SR; luft=flt(rng.normal(size=n),'bandpass',[900,5200],1); return a,(np.sin(ph)+.035*np.sin(2*ph)+.07*luft)*e*v
def hundefloejt(t0,v=.6):                   # foerst kort op, saa op og ned
    for s,d,p in((0,.13,(1500,2350)),(.17,.24,(1850,2900,2050))):
        t=tid(d); f=np.interp(t/d,np.linspace(0,1,len(p)),p); e=np.clip(t/.02,0,1)*np.clip((d-t)/.03,0,1); ph=2*np.pi*np.cumsum(f)/SR; I('fl',t0+s,(np.sin(ph)+.05*flt(rng.normal(size=len(t)),'bandpass',[1200,5000],1))*e,v)
def vov(f=1.,v=1.,d=.15):
    t=tid(d); u=t/d; p=(330+430*np.sin(np.pi*np.clip(u*1.25,0,1))**1.3)*f; ph=np.cumsum(p)/SR; s=2*(ph%1)-1; s+=.5*flt(rng.normal(size=len(t)),'lowpass',5000)*np.exp(-t*30); y=sum(flt(s,'bandpass',[c*.82,c*1.2],1)*g for c,g in((820*f**.4,1.),(1750*f**.4,.75),(3000,.35))); return np.tanh(y*2.2)*np.clip(t/.006,0,1)*np.clip((d-t)/.05,0,1)*v
def mundharpe(m,d=.9,v=1.):                 # boing
    t=tid(d); f=hz(m); s=sum(np.sin(2*np.pi*f*h*t)/h**.35 for h in range(1,34)); y=np.zeros(len(t)); K=36
    for j in range(K): a,z=int(j*len(t)/K),int((j+1)*len(t)/K); c=520+1900*abs(np.sin(np.pi*(j/K)*2.6))*np.exp(-j/K*1.1); a0=max(0,a-700); y[a:z]=flt(s[a0:z],'bandpass',[c*.8,c*1.25],1)[a-a0:]
    return np.tanh(y*.5)*np.exp(-t*4.2)*np.clip(t/.004,0,1)*v
def stryg_(d=.19,a=700,z=3600,v=1.):        # finger over strik
    x=stig(d+.04,a,z,1.); n=len(x); t=np.arange(n)/SR; return x*(.55+.45*np.sign(np.sin(2*np.pi*64*t)))[:,None]*np.clip((d+.04-t)/.05,0,1)[:,None]*v
ned=lambda d,a,z,v:stig(d,a,z,v)[::-1].copy()
# ---- 1: banjoen loeber, mens der rulles. En halv tone op for hvert ryk, og hurtigere og hurtigere
G=[0,.9,1.8,2.6,3.3,3.9,4.42,4.87,5.25,BUND]
RUL=[[55,59,62,67,62,59,62,67],[55,60,64,67,64,60,62,59],[55,59,62,67,71,67,62,67],[59,62,67,71,67,74,71,67],[55,62,67,71,74,71,67,62],[59,67,71,74,71,67,74,71],[62,67,71,74,79,74,71,74],[67,71,74,79,74,79,83,79],[79,78,77,76,75,74,73,72]]
TR=[0,0,1,2,3,4,5,6,7]; BA=[(43,50),(48,43)]+[(43,50)]*7
for k in range(9):
    a,z=G[k],G[k+1]; e=(z-a)/8; q=TR[k]
    for i,m in enumerate(RUL[k]): I('bj',a+i*e,banjo(m+q,.92 if i in(0,3,6) else .70,min(.9,e*7+.12)),.62,-.18)
    for i in(0,4): I('ba',a+i*e,kbas(BA[k][i//4]+q-(12 if BA[k][i//4]+q>54 else 0),min(.36,e*3.6)),.80)
    if k<8:
        for i in(2,6): hak(a+i*e,[67+q,71+q,74+q],.95); I('tr',a+i*e,boerste(.9),.34,.1)
        for i in range(8): I('hh',a+i*e,hat(.5+.3*(i%2)),.10,.3)
for i,s in enumerate(SW): I('fx',s-.01,stryg_(.19,600+120*i,3400+260*i,1.),.62,.35); I('fx',s+.02,plop(.9,620+70*i),.34,-.1)        # spoergsmaalstegnet springer frem
I('fx',1.30,ned(.26,500,1500,1.),.12,.5)                                                                                              # haanden kommer ind
# ---- 2: bunden. Alt stopper
I('ba',BUND,kbas(38,.6),1.0); I('tr',BUND,tryk_(170,46,.30),.85); I('fx',BUND,klak(1.,150),.45); I('bj',BUND,banjo(50,1.,1.2),.7,-.1)
for i,u in enumerate((.18,.55,.92,1.29)): I('fx',BUND+u,ned(.15,700,1900,1.),.075,.45 if i%2 else .1)                                # halen logrer
I('fx',BUND+.13,plop(1.1,360),.55,.4); I('fx',BUND+.33,mundharpe(38,1.0),.60,0); I('ba',BUND+.33,kbas(43,.4),.6); I('ba',BUND+.90,kbas(38,.5),.6)
# ---- 3: kameraet traekker sig tilbage
x=tid(.62); f=np.interp(x/.62,[0,1],[1150,310]); I('fx',ZOOM,(np.sin(2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*7*x)))/SR)+.05*flt(rng.normal(size=len(x)),'bandpass',[600,4000],1))*np.clip(x/.03,0,1)*np.clip((.62-x)/.06,0,1),.20,0)
for i,m in enumerate((74,71,67,62,59,55)): I('bj',ZOOM+.08+i*.085,banjo(m+5,.7,.5),.42,-.3+.1*i)
I('fx',ZOOM+.50,plop(1.1,330),.5,-.5); I('ba',ZOOM+.50,kbas(36,.5),.9); I('bj',ZOOM+.50,banjo(48,.9,.8),.5,-.1)
hundefloejt(FLOEJT,.42); I('fx',FLOEJT+.02,tik(1.,1700),.25,.4)
# ---- 4: troejen traevles op
n=46
for i in range(n): u=(i/n)**.78; I('zi',TRAEVL+.5*u,tik(.55+.5*u,1300+2700*u)*.9,.30,.7-1.1*u)
I('zi',TRAEVL,stig(.52,500,6500,1.),.34,.3)
for i,m in enumerate((55,60,62,64,67,72,74,76,79,84,86,88)): I('bj',TRAEVL+.02+i*.040,banjo(m,.8,.4),.46,-.5+.08*i)
I('bk',TRAEVL+.5,baekken(.9,.5),.30); I('fx',TRAEVL+.49,plop(1.2,520),.5); I('fx',TRAEVL+.24,klak(.8,230),.28,.5)
# ---- 5: fem hvalpe lander
for n_,(m,p) in enumerate(((67,0.),(69,-.3),(72,.35),(74,-.6),(76,.6))):
    t=LAND-.04+n_*.08; I('fx',t,ned(.30,500,2400,1.),.09,p); t+=.5; I('fx',t,tryk_(210-12*n_,70,.14),.50,p); I('bj',t,banjo(m,.95,.6),.58,p*.6); I('fx',t+.01,plop(.8,420+60*n_),.28,p)
for i in range(5): I('fx',LAND+.71+i*.05,tik(.9,1500+240*i),.22,-.6+.3*i)
for s,m in((9.5625,67),(9.70625,71)): I('ba',s,kbas(m-24,.14),.6)
# ---- 6: spoergsmaal og svar, en takt til hver. 208 slag i minuttet
C=[60,64,67,72]; Fk=[60,65,69,72]; Gk=[59,62,67,74]
def takt(t,ak,bs,rul=True,v=1.,g=.44):
    o=[0,2,1,3,2,0,3,1] if rul else [0,1,2,3,2,1,3,2]
    for i in range(8): I('bj',t+i*b/2,banjo(ak[o[i]],.86 if i%3==0 else .64,.5),g*v,-.25)
    for i,m in enumerate((bs,bs+7 if bs<43 else bs-5)): I('ba',t+i*2*b,kbas(m,.30),.84*v)
    for i in(1,3): hak(t+i*b,[m+12 for m in ak[:3]],.9*v); I('tr',t+i*b,boerste(1.),.36*v,.12)
    for i in(0,2): I('tr',t+i*b,tryk_(120,48,.16),.50*v)
    for i in range(8): I('hh',t+i*b/2,hat(.45+.3*(i%2)),.11*v,.3)
for k,(q,ak,bs,f) in enumerate(zip(QA,(C,Fk,Gk),(36,41,43),(1.35,1.,1.16))):
    takt(q,ak,bs)
    for i in range(6): I('fx',q-.01+i*.030,tik(.6,2100+rng.uniform(-300,300)),.16,-.2)                    # der tastes
    I('fx',q+.14,ned(.25,600,2600,1.),.10); m=ak[3]; a,y=floejte([(q+.02,q+.13,m+12-5),(q+.15,q+.34,m+12)],.24); I('fl',a,y,1.,.1)
    I('fx',q+.415,vov(f,1.),.50,0); I('tr',q+.431,tryk_(190,60,.16),.45); a,y=floejte([(q+.575,q+.70,m+16),(q+.72,q+.84,m+12),(q+.865,q+1.06,m+19-(0 if k<2 else 3))],.24); I('fl',a,y,1.,.1)
# ---- 7: slut. To takter, og saa den gamle vits om en klipning
I('bk',SLUT,baekken(1.4,.5),.34); I('fx',SLUT+.02,ned(.34,500,3000,1.),.16); I('fx',SLUT+.14,tryk_(150,44,.22),.6)
takt(SLUT,C,36,v=1.05); takt(SLUT+4*b,Fk,41,rul=False,v=1.05)
mel=[(0,1,76),(1,1.5,79),(1.5,2,76),(2,3.4,84),(4,5,81),(5,5.5,84),(5.5,6,81),(6,6.9,79),(7,7.9,83)]
a,y=floejte([(SLUT+s*b+.004,SLUT+l*b-.02,m+12) for s,l,m in mel],.22); I('fl',a,y,1.,.12)
T0=SLUT+8*b
for s,m,bs in((0,72,36),(1,67,43),(1.5,67,None),(2,69,41),(3,67,43)):
    t=T0+s*b; I('bj',t,banjo(m,1.,.8),.60,-.12); I('bj',t,banjo(m-5 if s!=2 else m-4,.8,.7),.38,.12); a,y=floejte([(t,t+(b*.45 if s in(1,1.5) else b*.85),m+12)],.24); I('fl',a,y,1.,.1)
    if bs: I('ba',t,kbas(bs,.3),.9); I('tr',t,boerste(1.),.34)
for k,(t,m,bs) in enumerate(((VOV[0],71,43),(VOV[1],72,36))):
    for f,p,d in(((1.35,-.5,0),(1.1,.5,.012)) if k==0 else ((1.3,-.7,0),(1.45,-.3,.014),(1.,.0,.006),(1.1,.35,.018),(1.22,.7,.01))): I('fx',t+d,vov(f,1.,.16),.36 if k else .42,p)
    for q in(0,-5 if k else -4,-8 if k else -9): I('bj',t,banjo(m+q,1.,1.2),.42,-.1)
    I('ba',t,kbas(bs,.5 if k else .25),1.); I('tr',t,tryk_(160,46,.24),.7); I('tr',t,boerste(1.1),.4)
I('bk',VOV[1],baekken(1.2,.45),.26)
gem(S,'lyd.wav',ir=.55,v=.10,moerk=5200,toer=('zi',))

if 'stem' in sys.argv:
    for k,x in S.b.items():
        y=x[:S.n]; r=lambda a,z:20*np.log10(np.sqrt((y[int(a*SR):int(z*SR)]**2).mean())+1e-9); print(k.ljust(3),' '.join(f'{r(a,z):6.1f}' for a,z in((0,1.8),(1.8,5.5),(5.5,7.25),(7.25,8.36),(8.36,9.85),(9.85,13.3),(13.3,15.6),(15.6,18))))
