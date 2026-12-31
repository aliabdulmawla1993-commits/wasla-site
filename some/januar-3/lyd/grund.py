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

def mess(m,d,v=.8,lys=1.,fald=0.,spred=.5):
    """messing: tre stemmer, lys i ansatsen; fald = halvtoner, tonen falder til sidst"""
    n=tid(d+(.24 if fald else .09)); f=hz(m); x=np.zeros((len(n),2)); e=np.clip(n/.022,0,1)*(.62+.38*np.exp(-n*7)); amp=np.clip(n/.014,0,1)*np.where(n>d,np.exp(-(n-d)*(9 if fald else 60)),1)
    b=2**(-fald*np.clip((n-d)/.24,0,1)**1.4/12) if fald else 1.
    for q,p in((-.07,-spred),(0,0),(.08,spred)):
        ph=2*np.pi*np.cumsum(f*2**(q/12)*b*(1-.035*np.exp(-n*55))*(1+.004*np.sin(2*np.pi*5.4*n+q*9)*np.clip((n-.18)/.2,0,1)))/SR+rng.uniform(0,6)
        s=sum(np.sin(ph*h)*np.exp(-h*(.13+.42*(1-e))/lys)/h**.45 for h in range(1,int(min(20,15000/f))+1)); x+=np.stack([s*(1-p)/2,s*(1+p)/2],1)
    return np.tanh(x*.42)*amp[:,None]*v*.5
def conga(k,v=1.):
    if k=='o': t=tid(.42); return (np.sin(2*np.pi*np.cumsum(205*(1+.10*np.exp(-t*30)))/SR)*np.exp(-t*9.5)+.22*flt(rng.normal(size=len(t)),'bandpass',[500,2600])*np.exp(-t*90))*v
    if k=='l': t=tid(.5); return (np.sin(2*np.pi*np.cumsum(148*(1+.10*np.exp(-t*30)))/SR)*np.exp(-t*8)+.2*flt(rng.normal(size=len(t)),'bandpass',[400,2000])*np.exp(-t*90))*v
    if k=='s': t=tid(.12); return (flt(rng.normal(size=len(t)),'bandpass',[1100,4200])*np.exp(-t*70)*1.3+.5*np.sin(2*np.pi*430*t)*np.exp(-t*48))*v
    t=tid(.10); return (flt(rng.normal(size=len(t)),'bandpass',[250,1200])*np.exp(-t*80)*.9+.4*np.sin(2*np.pi*170*t)*np.exp(-t*40))*v
def ko(v=1.,f=562.,d=.30): t=tid(d); s=lambda q:np.sign(np.sin(2*np.pi*q*t))*.5+.5*np.sin(2*np.pi*q*t); return flt((s(f)+.8*s(f*1.482)),'bandpass',[500,5200],1)*(np.exp(-t*15)+.5*np.exp(-t*60))*v*.34
def clave(v=1.): t=tid(.12); return np.sin(2*np.pi*2480*t)*np.exp(-t*52)*np.minimum(1,t/.0006)*v
def guiro(d=.16,v=1.,f0=62,f1=105): t=tid(d); r=np.cumsum(f0+(f1-f0)*t/d)/SR; return flt(rng.normal(size=len(t)),'bandpass',[2100,7200])*(np.clip(np.sin(2*np.pi*r),0,1)**3)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.02)*v
def maraca(v=1.): t=tid(.06); return flt(rng.normal(size=len(t)),'highpass',5200)*np.exp(-((t-.012)/.011)**2)*v
def skal(v=1.): t=tid(.06); return (.7*np.sin(2*np.pi*3050*t)+.5*np.sin(2*np.pi*4720*t)+.4*flt(rng.normal(size=len(t)),'highpass',4000))*np.exp(-t*115)*v
def timbal(f=310,v=1.): t=tid(.32); return (np.sin(2*np.pi*np.cumsum(f*(1+.18*np.exp(-t*45)))/SR)*np.exp(-t*14)+.6*np.sin(2*np.pi*f*1.59*t)*np.exp(-t*20)+.5*flt(rng.normal(size=len(t)),'bandpass',[1800,9000])*np.exp(-t*42))*v
def baekken(d=1.6,v=1.,f=5200): t=tid(d); x=flt(rng.normal(size=(len(t),2)),'highpass',f); return x*(np.exp(-t*3.2)*.8+np.exp(-t*26)*.7)[:,None]*np.minimum(1,t/.001)[:,None]*v
def rids(d=.16,a=700,b=4200,v=1.): t=tid(d); n=len(t); x=np.zeros(n); f=a+(b-a)*np.sin(np.pi*t/d)**1.2; ph=2*np.pi*np.cumsum(f)/SR; r=flt(rng.normal(size=n),'lowpass',900); r/=np.abs(r).max()+1e-9; return (np.sin(ph+5*r)*.6+.4*np.sin(ph*1.5+4*r))*np.sin(np.pi*t/d)**.5*v
def tryk_(f0=300,f1=70,d=.16,v=1.): t=tid(d); return np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*38))/SR)*np.exp(-t*20)*v
def plop(v=1.,f=420): t=tid(.09); return np.sin(2*np.pi*np.cumsum(f*(1+1.9*t/.09))/SR)*np.sin(np.pi*np.clip(t/.09,0,1))**.7*v
def gem(S,ud,lufs=-14.6,ir=1.0,v=.14,moerk=5200,toer=()):
    n=S.n; R=rum(ir,moerk,260); y=np.zeros((n+SR*5,2)); w=np.zeros_like(y)
    for k,x in S.b.items():
        if k in toer: y+=x
        else: w+=x
    y=y+kl(w,R,v); y=flt(y[:n],'highpass',34); t=np.arange(n)/SR; m=pyln.Meter(SR)
    for _ in range(4): y*=10**((lufs-m.integrated_loudness(y))/20); y=np.tanh(y*.92)/.92
    pk=np.abs(y).max(); y*=min(1,.74/pk); y*=np.minimum(1,(n/SR-t)/.35)[:,None]*np.minimum(1,t/.004)[:,None]; sf.write(ud,y.astype(np.float32),SR); print(ud,round(n/SR,2),'s',round(m.integrated_loudness(y),1),'LUFS, top',round(20*np.log10(float(np.abs(y).max())),1),'dB')
