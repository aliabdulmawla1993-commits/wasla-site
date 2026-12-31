# Musik og lyde til de seks biograffilm. Alt er lavet her fra bunden.   python3 lyd.py [navn ...]
import numpy as np, soundfile as sf, sys, pyloudnorm as pyln
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000; rng=np.random.default_rng(5); hz=lambda m:440*2**((m-69)/12)
def flt(x,typ,f,o=2): return sosfilt(butter(o,f,typ,fs=SR,output='sos'),x,axis=0)
def tid(d): return np.arange(int(SR*d))/SR
class Spor:
    def __init__(s,dur): s.n=int(SR*dur); s.b={}
    def ind(s,b,t,x,g=1.,pan=0.):
        y=s.b.setdefault(b,np.zeros((s.n+SR*5,2))); i=int(round(t*SR))
        if i<0: x=x[-i:]; i=0
        if x.ndim==1: a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a)*1.414,x*np.sin(a)*1.414],1)
        m=min(len(x),len(y)-i); 
        if m>0: y[i:i+m]+=x[:m]*g
def rum(d,moerk=4200,lys=180):
    n=int(SR*d); t=np.arange(n)/SR; x=rng.normal(size=(n,2))*np.exp(-t*6.9/d)[:,None]; x=flt(flt(x,'lowpass',moerk),'highpass',lys); x[:int(SR*.012)]*=np.linspace(0,1,int(SR*.012))[:,None]; return x/np.sqrt((x**2).sum(0))
def kl(x,ir,v): return x+v*np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1)
env=lambda t,a,d,r:np.clip(t/a,0,1)*np.where(t<d,1,np.exp(-(t-d)/r))
def flade(m,d,a=.6,r=.6,lys=1400,spred=.12):
    """bred, blød klang (savtakker let ude af stemning)"""
    t=tid(d+r*4); x=np.zeros((len(t),2)); f=hz(m)
    for k in range(7):
        q=f*2**(rng.uniform(-spred,spred)/12); p=rng.uniform(-1,1); s=2*((q*t+rng.random())%1)-1; x+=np.stack([s*(1-p)/2,s*(1+p)/2],1)
    return flt(x,'lowpass',lys,2)*env(t,a,d,r)[:,None]*.16
def stryg(m,d,a=.35,r=.5,v=1.,trem=0):
    t=tid(d+r*4); f=hz(m); x=np.zeros((len(t),2)); vib=.0045*np.sin(2*np.pi*5.3*t+rng.uniform(0,6))*np.clip((t-.25)/.6,0,1)
    for k in range(5):
        ph=2*np.pi*np.cumsum(f*2**(rng.uniform(-.07,.07)/12)*(1+vib))/SR+rng.uniform(0,6); s=sum(np.sin(ph*h)/h**1.25*np.exp(-f*h/5200) for h in range(1,13)); p=rng.uniform(-.8,.8); x+=np.stack([s*(1-p)/2,s*(1+p)/2],1)
    e=env(t,a,d,r)*(1-trem*.5*(1+np.sin(2*np.pi*11*t))); return x*e[:,None]*.10*v
def klaver(m,v=.7,d=3.):
    t=tid(d); f=hz(m); x=np.zeros(len(t)); B=.00035
    for h in range(1,16):
        q=f*h*np.sqrt(1+B*h*h); 
        if q>14000: break
        x+=np.sin(2*np.pi*q*t+rng.uniform(0,.3))*np.exp(-h*(.55-.25*v))*np.exp(-t*(.7+.22*h)*(f/260)**.45)
    k=int(SR*.02); x[:k]+=flt(rng.normal(size=k),'lowpass',2400)*np.exp(-np.arange(k)/200)*.22; return x*v*np.minimum(1,t/.0015)*np.minimum(1,(d-t)/.12)*.5
def guitar(m,v=.7,d=2.4):
    f=hz(m); n=int(SR*d); p=int(round(SR/f)); b=flt(rng.normal(size=p*3),'lowpass',min(9000,1800+4200*v))[p:2*p]; y=np.zeros(n); y[:p]=b; a=.4975
    for i in range(p,n,p-1):
        j=min(n,i+p-1); y[i:j]=.996*(.5*y[i-p:j-p]+.5*np.concatenate([[y[i-p-1] if i>p else 0],y[i-p:j-p-1]]))
    t=np.arange(n)/SR; return flt(y,'highpass',70)*v*np.minimum(1,(d-t)/.1)*.9
def klokke(m,v=.6,d=2.2,hh=((1,1.,1.),(2.76,.45,2.2),(5.4,.22,4.),(8.9,.10,7.))): t=tid(d); f=hz(m); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*2.4*k) for r,a,k in hh)*v*np.minimum(1,t/.001)*.5
def spil(m,v=.6): return klokke(m,v,1.6,((1,1.,1.6),(3.01,.28,3.),(6.1,.12,6.),(2.0,.2,2.)))     # spilledåse
def pizz(m,v=.7): t=tid(.5); f=hz(m); return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(9+5*h))/h**1.1 for h in range(1,9))*v*np.minimum(1,t/.002)*.55
def tuba(m,d,v=.8): t=tid(d+.15); f=hz(m); p=2*np.pi*np.cumsum(f*(1-.02*np.exp(-t*30)))/SR; return np.tanh(1.4*sum(np.sin(p*h)/h**1.15*np.exp(-h*.16) for h in range(1,9)))*np.clip(t/.018,0,1)*np.where(t>d,np.exp(-(t-d)*38),1)*v*.42
def klarinet(m,d,v=.7): t=tid(d+.12); f=hz(m); p=2*np.pi*np.cumsum(f*(1+.003*np.sin(2*np.pi*5*t)*np.clip((t-.12)/.2,0,1)))/SR; return sum(np.sin(p*h)/h*(1 if h%2 else .18)*np.exp(-h*.10) for h in range(1,12))*np.clip(t/.02,0,1)*np.where(t>d,np.exp(-(t-d)*45),1)*v*.34
def bas(m,d,v=.8): t=tid(d+.1); f=hz(m); return np.tanh(1.3*(np.sin(2*np.pi*f*t+.4*np.exp(-t*24))+.35*np.sin(4*np.pi*f*t)*np.exp(-t*5)))*np.minimum(1,t/.004)*np.where(t>d,np.exp(-(t-d)*50),1)*np.exp(-t*1.2)*v*.6
def brag(f0=95,f1=34,d=1.6,st=1.): t=tid(d); x=np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*17))/SR)*np.exp(-t*3.4); k=flt(rng.normal(size=len(t)),'lowpass',900)*np.exp(-t*15)*.55; return np.tanh(2.0*st*(x+k))*.8
def braam(m,d=2.2,v=1.): 
    t=tid(d); x=np.zeros((len(t),2))
    for q in(-12,0,7,12):
        for k in range(3): f=hz(m+q)*2**(rng.uniform(-.10,.10)/12); s=2*((f*t+rng.random())%1)-1; p=rng.uniform(-.7,.7); x+=np.stack([s*(1-p)/2,s*(1+p)/2],1)*(.9 if q<7 else .5)
    y=np.zeros_like(x); K=24
    for j in range(K): a,b=int(j*len(t)/K),int((j+1)*len(t)/K); c=300+2600*np.exp(-j/K*3.6)*min(1,(j+1)/1.5); a0=max(0,a-900); y[a:b]=flt(x[a0:b],'lowpass',c)[a-a0:]
    return np.tanh(1.7*y*(np.clip(t/.02,0,1)*np.exp(-t*1.35))[:,None])*v*.55
def stig(d,lo=300,hi=7000,v=1.):
    n=int(SR*d); x=rng.normal(size=(n,2)); y=np.zeros((n,2)); K=40
    for j in range(K): a,b=int(j*n/K),int((j+1)*n/K); f=lo*(hi/lo)**(j/K); a0=max(0,a-600); y[a:b]=flt(x[a0:b],'bandpass',[f*.7,min(21000,f*1.5)],1)[a-a0:]
    return y*(np.linspace(0,1,n)**2.4)[:,None]*v
def havbrus(d,v=1.): n=int(SR*d); t=np.arange(n)/SR; x=flt(rng.normal(size=(n,2)),'bandpass',[180,2600],1); return x*(.35+.65*np.sin(np.pi*((t/4.2+.12)%1))**2.2)[:,None]*v*.5
def brum(d,f=50,v=1.): t=tid(d); return sum(np.sin(2*np.pi*f*h*t+h)/h**.7 for h in(1,2,3,5,7))*v*.2
def zap(d=.10,v=1.): n=int(SR*d); t=np.arange(n)/SR; return flt(rng.normal(size=n)*(rng.random(n)<.05)*6,'bandpass',[1500,9000])*np.exp(-t*18)*v+brum(d,100,v*.6)[:n]*np.exp(-t*9)
def klak(v=1.,f=180): t=tid(.35); return (np.sin(2*np.pi*f*t)*np.exp(-t*38)+.6*np.sin(2*np.pi*f*2.7*t)*np.exp(-t*70)+.7*flt(rng.normal(size=len(t)),'bandpass',[900,6000])*np.exp(-t*160))*v
def tik(v=1.,f=2600): t=tid(.05); return (np.sin(2*np.pi*f*t)*np.exp(-t*170)+.5*flt(rng.normal(size=len(t)),'highpass',3000)*np.exp(-t*420))*v
def pib(d=.24,f0=620,f1=1250,v=1.,hviskeri=.35):
    """gummiandens pib"""
    t=tid(d); u=t/d; f=f0+(f1-f0)*np.sin(np.pi*np.clip(u*1.05,0,1))**.7; p=2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*34*t)))/SR; x=np.tanh(2.2*(np.sin(p)+.55*np.sin(2*p)+.35*np.sin(3*p)+.18*np.sin(5*p))); x+=hviskeri*flt(rng.normal(size=len(t)),'bandpass',[f0,min(12000,f1*5)]); return x*np.clip(u/.05,0,1)*np.clip((1-u)/.22,0,1)*v*.4
def rasl(d=.8,n_=34,v=1.):
    y=np.zeros((int(SR*(d+.3)),2))
    for k in range(n_): t0=d*rng.random()**1.6; f=rng.uniform(900,3600); t=tid(.07); s=(np.sin(2*np.pi*f*t)*np.exp(-t*rng.uniform(70,150))+.4*np.sin(2*np.pi*f*2.3*t)*np.exp(-t*160))*rng.uniform(.3,1); i=int(t0*SR); p=rng.uniform(-.9,.9); y[i:i+len(t)]+=np.stack([s*(1-p)/2,s*(1+p)/2],1)
    return y*v
def tromme(f=170,d=.4,v=1.): t=tid(d); return (np.sin(2*np.pi*np.cumsum(f*(1+.5*np.exp(-t*40)))/SR)*np.exp(-t*11)+.3*flt(rng.normal(size=len(t)),'bandpass',[300,3000])*np.exp(-t*40))*v
def bliktromme(v=1.): t=tid(.16); return (.5*np.sin(2*np.pi*190*t)*np.exp(-t*40)+flt(rng.normal(size=len(t)),'bandpass',[1400,8500])*np.exp(-t*27))*v*.6
def hat(v=1.): t=tid(.05); return flt(rng.normal(size=len(t)),'highpass',7000)*np.exp(-t*95)*v
def boble(v=1.): d=rng.uniform(.04,.10); t=tid(d); f=rng.uniform(500,1300); return np.sin(2*np.pi*np.cumsum(f*(1+1.2*t/d))/SR)*np.sin(np.pi*t/d)**1.5*v
def slut(S,navn,ir=2.2,v=.28,lufs=-17.,moerk=4200,toer=()):
    n=S.n; R=rum(ir,moerk); y=np.zeros((n+SR*5,2)); w=np.zeros_like(y)
    for k,x in S.b.items(): 
        if k in toer: y+=x
        else: w+=x
    y=y+kl(w,R,v); y=flt(y[:n],'highpass',26); m=pyln.Meter(SR); y*=10**((lufs-m.integrated_loudness(y))/20); 
    y=np.tanh(y*.95)/.95; pk=np.abs(y).max(); y*=min(1,.80/pk); t=np.arange(n)/SR; y*=np.minimum(1,(n/SR-t)/.30)[:,None]*np.minimum(1,t/.01)[:,None]; sf.write(f'/home/claude/w/trailer/lyd/{navn}.wav',y.astype(np.float32),SR); print(navn,round(n/SR,2),'s',round(m.integrated_loudness(y),1),'LUFS, top',round(float(np.abs(y).max()),2))

def revet():
    S=Spor(246/24)
    for m in(37,49,56): S.ind('f',0,flade(m,7.6,1.8,.9,700),.5)
    for m in(61,65,68,72): S.ind('f',2.6,flade(m,4.6,1.6,.8,1500),.30)
    for m in(37,44,56,61,65,68,75): S.ind('f',7.75,flade(m,2.0,.5,.9,2100),.46); S.ind('s',7.75,stryg(m+12 if m>50 else m,1.9,.35,.6),.5)
    for i,m in enumerate([68,73,77,80,84,80,77,73,68,75,80,84,87,84,80,75,66,73,78,82,85,82,78,73,68,73,77,80,84,89,92,96]): S.ind('h',.55+i*.225,klaver(m,.36+.10*(i%8==4),2.4)*.9,.42,.6*np.sin(i*.8))
    for t0,a,b in((3.2,52,59),(5.2,56,49)):            # sang langt væk
        t=tid(1.9); f=hz(a)*(hz(b)/hz(a))**np.clip((t-.25)/1.2,0,1); S.ind('hv',t0,(np.sin(2*np.pi*np.cumsum(f)/SR)+.4*np.sin(4*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*t/1.9)**1.4,.17,.3)
    for k in range(46): S.ind('bo',rng.uniform(0,9.4),boble(),.045,rng.uniform(-.8,.8))
    S.ind('su',2.55,stig(.5,300,2500),.05); S.ind('d',7.72,brag(70,36,2.0,.6),.42); slut(S,'revet',3.4,.55)
def bade():
    S=Spor(274/24); S.ind('hav',0,havbrus(12,1.),.16); B=.375
    A=[[45,57,60,64,69],[41,53,57,60,67],[48,55,60,64,71],[43,55,59,62,69],[45,57,60,64,72],[41,57,60,65,69],[43,55,59,62,67],[48,55,60,64,67]]
    for k in range(5):
        a=A[k]
        for i,(j,v) in enumerate([(0,.85),(2,.5),(3,.55),(4,.7),(3,.5),(2,.45),(4,.62),(3,.48)]):
            t=.35+k*1.5+i*B*.5; 
            if t<7.55: S.ind('g',t+rng.uniform(-.006,.008),guitar(a[j],v,2.6),.55,-.18+.1*(j-2))
    for t,m,d in((1.85,76,.75),(2.6,74,.4),(3.0,72,1.0),(4.85,71,.7),(5.55,72,.4),(5.95,74,1.1),(7.0,69,.6)): S.ind('m',t,klaver(m,.55,2.6),.52,.15)
    for m in(57,60,64): S.ind('s',3.0,stryg(m,3.9,1.3,.6),.32)
    for i in range(260): t=rng.uniform(3.1,7.5); S.ind('ild',t,tik(rng.uniform(.1,.6),rng.uniform(1500,5200)),.045,rng.uniform(-.4,.6))
    S.ind('m',8.0,klaver(64,.5,2.6),.5); S.ind('m',8.55,klaver(62,.45,2.4),.46)
    for j,m in enumerate((41,53,57,60,64,69,72)): S.ind('g',9.22+j*.05,guitar(m,.75,3.),.5,-.3+.1*j); S.ind('s',9.2,stryg(m+(12 if m<50 else 0),1.8,.5,.6),.34)
    S.ind('m',9.55,klaver(76,.7,2.6),.5); S.ind('m',10.2,klaver(79,.62,2.4),.46); slut(S,'bade',2.4,.34,toer=('hav','ild'))
def klodsen():
    S=Spor(304/24)
    for i,m in enumerate([76,79,84,83,79,76,81]): S.ind('sp',.08+i*.16,spil(m,.7),.6,.2*(-1)**i)
    S.ind('k',1.22,klak(1.,150),.9); S.ind('k',1.77,klak(1.,120),1.1); S.ind('k',1.77,brag(80,40,1.1,.5),.4); S.ind('b',1.8,brum(.9,50,.5)*np.exp(-tid(.9)*3),.5)
    B=60/138; t0=2.62; b=lambda n:t0+n*B
    ako=[(48,[60,64,67]),(43,[59,62,67]),(45,[60,64,69]),(43,[59,65,67]),(48,[60,64,67]),(41,[60,65,69]),(43,[59,62,65])]
    for k in range(13):
        r,a=ako[(k//2)%len(ako)]; S.ind('tu',b(k),tuba(r if k%2==0 else r+(7 if r<46 else -5),B*.42,.85),.62)
        for m in a: S.ind('pz',b(k+.5),pizz(m+12,.6),.26,.3)
        S.ind('ha',b(k+.5),hat(.5),.18,.3); S.ind('ha',b(k),tik(.35,1900),.16,-.3)
        if k%2: S.ind('ha',b(k),bliktromme(.35),.30)
    for n,m,d in((0,72,.4),(.5,76,.4),(1,79,.7),(2,77,.4),(2.5,74,.4),(3,71,.7),(4,72,.35),(4.5,76,.35),(5,81,.8),(6,79,.4),(6.5,77,.4),(7,74,.7),(8,76,.35),(8.5,79,.35),(9,84,.35),(9.5,83,.35),(10,81,.35),(10.5,79,.35),(11,77,.35),(11.5,74,.35),(12,79,.5)): S.ind('kl',b(n),klarinet(m,d*B*1.5,.8),.52,-.15); S.ind('sp',b(n),spil(m+12,.45),.26,.35)
    for t,f in((2.7,1),(3.15,1)): 
        x=tid(.36 if t<3 else .6); S.ind('tog',t,sum(np.sin(2*np.pi*hz(m)*x)+.3*np.sin(6*np.pi*hz(m)*x) for m in(74,77,81))*np.minimum(1,x/.02)*np.minimum(1,(x[-1]-x)/.06)*.10,1.,-.3)
    for k in range(16): S.ind('bo',4.6+rng.random()*1.9,pib(.09,300,520,.5,.05)*.8,.5,rng.uniform(-.2,.9))
    x=tid(1.75); f=95+70*np.clip(x/1.4,0,1)+16*np.sin(x*9); s=2*((np.cumsum(f)/SR)%1)-1; S.ind('bil',6.42,flt(s+.6*(2*((np.cumsum(f*1.506)/SR)%1)-1),'lowpass',1300)*np.sin(np.pi*x/1.75)**.6,.24)
    # Frida: optrækkernøglen knager, musikken holder vejret, og så drejer hun hovedet
    for k in range(9): S.ind('noe',8.20+k*.092,tik(.95,900+(k%3)*120),.62,.15); S.ind('noe',8.20+k*.092,klak(.30,240),.30,.15)
    S.ind('noe',9.00,klak(.8,170),.55,.1); x=tid(.30); S.ind('noe',9.00,np.sign(np.sin(2*np.pi*np.cumsum(120+90*x/.3)/SR))*np.exp(-x*7)*.10,.5)
    S.ind('sp',9.34,spil(88,.8),.55,-.1); S.ind('sp',9.44,spil(93,.8),.50,.1)
    for t,m in((8.35,67),(8.78,66)): S.ind('pz',t,pizz(m,.8),.42,-.2)
    U=1.75; S.ind('st',8.0+U,stig(.75,500,6000),.10)
    for j,m in enumerate((48,60,64,67,72,76,79,84)): S.ind('sp',8.86+U+j*.028,spil(m+12,.7),.40,-.5+.14*j); S.ind('tu',8.86+U,tuba(36,1.0,.9),.5) if j==0 else None; S.ind('kl',8.86+U,klarinet(m,1.0,.5),.18)
    S.ind('k',8.86+U,brag(90,42,1.3,.6),.45); S.ind('sp',9.75+U,spil(91,.6),.4,.3); S.ind('sp',9.95+U,spil(96,.6),.4,.4); slut(S,'klodsen',1.5,.24)
def kunde():
    S=Spor(270/24); B=60/112; mz=lambda t0,t1:[(t0+k*B/2) for k in range(int((t1-t0)/(B/2)))]
    def muzak(t0,t1,g=1.):
        ako=[(41,[57,60,64,67]),(46,[58,62,65,69]),(43,[58,62,65,69]),(36,[58,62,64,69])]
        for i,t in enumerate(mz(t0,t1)):
            r,a=ako[(i//4)%4]
            if i%4 in(0,3): S.ind('mz',t,bas(r,B*.6,.7),.5*g)
            if i%4 in(1,2) or i%8==7: [S.ind('mz',t+rng.uniform(0,.006),klaver(m,.38,.9),.34*g,.25) for m in a]
            S.ind('mz',t,hat(.35),.12*g,-.3)
            if i%4==2: S.ind('mz',t,klak(.35,900),.16*g,.3)
        for t,m in((.0,72),(.5,76),(1.,79),(1.5,77),(2.5,76),(3.,74),(3.5,72),(4.,74),(4.75,77)):
            if t0+t*B<t1: S.ind('mz',t0+t*B,klokke(m,.5,.9),.34*g,-.15)
    muzak(.05,2.6); S.ind('k',2.62,klak(1.,95),1.4); S.ind('k',2.62,brag(75,36,1.6,.7),.8)
    for m in(33,34,45): S.ind('d',2.7,flade(m,5.4,.5,.3,420,.25),.55)
    S.ind('d',2.7,brum(5.6,50,.6),.10)
    for k in range(10): S.ind('u',2.95+k*.5,tik(.8,2300 if k%2 else 1900),.34,.5)
    for t in(3.55,3.66,4.36,4.48,4.57,6.78,6.92,7.06,7.2,7.36): S.ind('z',t,zap(.09),.5,rng.uniform(-.4,.4))
    for t,m in((3.6,88),(4.4,87),(5.1,86)): S.ind('v',t,stryg(m,.9+(t>5)*1.0,.5,.3,1.,.6),.42,.2)
    S.ind('v',6.0,stig(1.5,400,8000),.16)
    for m in(38,50,51,56,57,62,63,68,69,74,75,81,82,87): S.ind('sk',7.5,stryg(m,.62,.004,.10,1.6),.62)
    S.ind('sk',7.5,brag(120,38,1.4,1.4),1.1); S.ind('sk',7.5,bliktromme(1.),.6)
    # han vinker: dørklokken ringer pænt
    for j,m in enumerate((88,84)): S.ind('di',7.98+j*.24,klokke(m,.9,1.6),.62,.1)
    for k in range(16): S.ind('p',9.02+k*.0385,tik(.7,1500+(k%3)*350),.5); S.ind('p',9.02+k*.0385,klak(.30,420),.30)
    for m in(88,93): S.ind('di',9.72,klokke(m,.7,2.),.5)
    S.ind('p',9.70,klak(.7,240),.5); muzak(9.95,11.2,.55); slut(S,'kunde',1.7,.30,-17.5)
def etage():
    S=Spor(262/24)
    for m,a in((29,.55),(36,.5),(41,.35)): S.ind('f',0,flade(m,5.5,1.3,.5,480,.10),a); S.ind('f',5.8,flade(m,2.9,.3,.4,360,.16),a)
    P=[53,56,60,63,60,56,53,51]
    for i in range(44):
        t=.45+i*.1667
        if t<5.72: S.ind('p',t,flt(np.tanh(2*np.sin(2*np.pi*hz(P[i%8]-12)*tid(.16))),'lowpass',500+1100*min(1,t/5))*np.exp(-tid(.16)*17),.26,.4*np.sin(i))
    for t in np.arange(0.4,5.6,1.333): S.ind('h',t,brag(62,40,.5,.5),.42); S.ind('h',t+.24,brag(55,38,.4,.4),.30)
    for t in(3.15,): S.ind('el',t,klokke(81,.6,2.2),.55,.1); S.ind('el',t+.42,klokke(77,.6,2.4),.5,.1)
    for t in(3.9,4.12,5.75,5.82): S.ind('z',t,zap(.09),.5)
    S.ind('k',5.90,klak(1.,70),1.5); S.ind('k',5.90,brag(80,30,2.,1.),1.0)
    x=tid(1.2)
    for m in(84,85,89): S.ind('v',6.0,stryg(m,1.3,.7,.3,.8,.4),.30)
    for k in range(5): S.ind('u',6.1+k*.36,klak(.5,60+k*2),.5,-.2)
    S.ind('z',7.9,zap(.08),.45); S.ind('k',8.10,klak(1.,62),1.5); S.ind('k',8.10,brag(70,30,1.6,.8),.8); S.ind('st',7.5,stig(1.25,200,5200),.13)
    S.ind('br',8.74,braam(29,2.2),.95); S.ind('br',8.74,brag(95,27,2.4,1.1),.9); S.ind('el',9.75,klokke(81,.5,2.),.42); slut(S,'etage',3.0,.42)
def kaiju():
    S=Spor(280/24)
    for m,a in((28,.6),(40,.4)): S.ind('f',0,flade(m,2.3,.5,.3,420,.2),a)
    for i,t in enumerate((.55,1.15,1.75,2.2)): S.ind('tr',t,brag(88,28,1.6,1.3),.75+.12*i); S.ind('tr',t+.05,rasl(.5,22),.10)
    for t in(.62,1.22,1.82): S.ind('al',t,flt(np.sign(np.sin(2*np.pi*np.where((tid(.5)*6%1)<.5,700,560)*tid(.5))),'lowpass',2200)*np.exp(-tid(.5)*1.5),.05,.6)
    for j,(t,m) in enumerate(((2.4,40),(3.0,43),(3.6,47),(4.15,51))): S.ind('br',t,braam(m-12,1.25,.8),.62)
    for i in range(18): S.ind('dr',2.4+i*.155,tromme(95 if i%3 else 70,.4,.9),.42+.02*i,.3*(-1)**i)
    S.ind('v',4.0,stig(1.2,300,7000),.16)
    for i in range(17): S.ind('dr',5.25+i*.1445,tromme(120 if i%2 else 78,.35,1.),.62,.35*(-1)**i); S.ind('dr',5.25+i*.1445,bliktromme(.5),.22)
    for t in(5.45,6.1,6.75,7.35): S.ind('tr',t,brag(100,28,1.4,1.4),1.0); S.ind('ra',t+.02,rasl(1.0,70),.30)
    for j,(t,m) in enumerate(((5.25,39),(5.85,40),(6.45,42),(7.05,44))): S.ind('br',t,braam(m-12,.95,.9),.62); [S.ind('br',t,stryg(m+q,.5,.02,.15,1.3),.5) for q in(24,30,36)]
    S.ind('vi',7.7,flt(rng.normal(size=(int(SR*1.6),2)),'bandpass',[200,900],1)*.12,.5)
    for t,d,f in((8.17,.42,150),(8.55,.34,170)): S.ind('kv',t,pib(d,f,f*1.75,1.,.25),1.6); S.ind('kv',t,pib(d,f/2,f*.9,1.,.1),.9)
    S.ind('br',9.34,braam(28,1.4,1.),.95); S.ind('br',9.34,brag(120,27,1.6,1.4),1.1)
    S.ind('pl',10.0,klak(.5,320),.5); S.ind('pl',10.02,pib(.13,760,1200,.6),.75); S.ind('pl',10.50,pib(.24,820,1650,.9),1.0,.05); slut(S,'kaiju',2.4,.32,-16.)
if __name__=='__main__':
    for n in(sys.argv[1:] or ['revet','bade','klodsen','kunde','etage','kaiju']): globals()[n]()
