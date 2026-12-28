# Egen musik til tårn-reelen: 96 slag i minuttet, en takt = 2,5 s. Lounge i D-dur, elklaver, knipset guitar, blød bas.
import numpy as np, soundfile as sf, sys
from scipy.signal import lfilter, fftconvolve, butter, sosfilt
SR=48000; DUR=20.5; N=int(SR*DUR); rng=np.random.default_rng(7); B=60/96
bus={k:np.zeros((N+SR*4,2)) for k in('klaver','guitar','bas','tromme','luft','lyd')}
hz=lambda m:440*2**((m-69)/12)
def ind(b,t,x,g=1.,pan=0.):
    i=int(round(t*SR)); 
    if x.ndim==1: a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a)*1.414,x*np.sin(a)*1.414],1)
    n=min(len(x),len(bus[b])-i); bus[b][i:i+n]+=x[:n]*g
def flt(x,typ,f,o=2): return sosfilt(butter(o,f,typ,fs=SR,output='sos'),x,axis=0)
def elklaver(m,d,v=.7):
    n=int(SR*(d+1.2)); t=np.arange(n)/SR; f=hz(m); e=np.exp(-t*(1.15+f/900)); ud=np.where(t>d,np.exp(-(t-d)*7),1)
    x=np.sin(2*np.pi*f*t+(1.25*v)*np.exp(-t*3.2)*np.sin(2*np.pi*f*1.001*t))+.33*np.sin(2*np.pi*2*f*t+.5*np.sin(2*np.pi*f*t))*np.exp(-t*2.6)+.11*v*np.sin(2*np.pi*f*7.02*t)*np.exp(-t*16)
    return x*e*ud*np.minimum(1,t/.004)
def knips(m,d=1.6,lys=.5):
    f=hz(m); L=SR/f-.5; k=int(L); fr=L-k; n=int(SR*d); x=np.zeros(n); b=rng.uniform(-1,1,k); b=lfilter([lys],[1,-(1-lys)],b); b-=np.roll(b,int(k*.17)); x[:k]=b
    a=np.zeros(k+3); a[0]=1; g=.5**(1/(f*.42)); c=np.convolve([.5,.5],[1-fr,fr])*g; a[k:k+3]-=c
    y=lfilter([1],a,x); y/=np.abs(y).max()+1e-9; t=np.arange(n)/SR; return flt(y,'highpass',90)*np.minimum(1,(d-t)/.05)
def bas(m,d):
    n=int(SR*(d+.08)); t=np.arange(n)/SR; f=hz(m); x=np.sin(2*np.pi*f*t)+.28*np.sin(4*np.pi*f*t)*np.exp(-t*5)+.1*np.sin(6*np.pi*f*t)*np.exp(-t*9)
    return np.tanh(1.3*x)*np.minimum(1,t/.006)*np.where(t>d,np.exp(-(t-d)*60),1)*np.exp(-t*.7)
def spark(): n=int(SR*.42); t=np.arange(n)/SR; p=2*np.pi*np.cumsum(47+95*np.exp(-t*34))/SR; return np.tanh(1.6*np.sin(p)*np.exp(-t*8.5))+.12*rng.normal(size=n)*np.exp(-t*420)
def plus(a,b):
    x=np.zeros(max(len(a),len(b))); x[:len(a)]+=a; x[:len(b)]+=b; return x
def stoej(d,lo,hi,dk): n=int(SR*d); t=np.arange(n)/SR; return flt(rng.normal(size=n),'bandpass',[lo,hi])*np.exp(-t*dk)*np.minimum(1,t/.001)
# akkorder: D maj9, B m9, G maj9, A 13sus, D maj9, B m9, G maj9, D 6/9
AK=[[50,57,61,64,66],[47,57,61,62,66],[43,54,57,59,62],[45,55,59,62,66],[50,57,61,64,66],[47,57,61,62,66],[43,54,57,59,62],[50,57,59,64,66,69]]
for i,a in enumerate(AK):
    T=i*4*B
    for (s,d,v) in ([(0,2.3,.95),(2.5,1.4,.7)] if i in(0,) else [(0,6.,.9)] if i==7 else [(0,1.35,.8),(1.5,.9,.55),(2.75,1.2,.62)]):
        for j,m in enumerate(a[1:]): ind('klaver',T+s*B+j*(.018 if i in(0,7) else .006),elklaver(m+(12 if m<55 and i!=2 else 0),d*B,v),.17*v,(-.35,.3,-.1,.4,.15)[j%5])
# guitar: brudte akkorder i ottendedele, lidt svaj på hver anden
MO=[0,2,3,1,4,2,3,5]
for i,a in enumerate(AK[:7]):
    h=[m+12 for m in a[1:]]; h=sorted(h)+[sorted(h)[1]+12,sorted(h)[2]+12]
    for k in range(8):
        if i==0 and k<2: continue
        t=(i*4+k*.5+(.06 if k%2 else 0))*B; ind('guitar',t,knips(h[MO[k]%len(h)],1.5,.55 if k%4==0 else .4),(.23 if k%2==0 else .17)*(1.25 if i==0 else 1),.45 if k%2 else -.45)
# lille melodi i stuen, på terrassen og til sidst
for t,m,v in [(16.5,78,.8),(17.5,76,.6),(18,73,.8),(19,74,.6),(24.5,78,.8),(25.25,81,.7),(26,78,.8),(27,76,.6),(28,74,.95),(28.02,81,.5)]: ind('guitar',t*B,knips(m,2.4,.62),.3*v,.1); ind('klaver',t*B,elklaver(m,.8,.9),.07*v,.1)
# bas og trommer kommer ind på trykket på etagen
R=[38,35,43,33,38,35,43,38]
for i in range(1,7):
    T=i*4
    for s,d,o in [(0,1.3,0),(1.5,.4,12 if i%2 else 7),(2.5,.9,0),(3.5,.42,7)]: ind('bas',(T+s)*B,bas(R[i]+(12 if R[i]<33 else 0)*0+(o if s else 0),d*B),.42)
    if i==6: pass
    for s in (0,1,2,3): ind('tromme',(T+s)*B,spark(),.62 if s%2==0 else .5)
    for s in (1,3): ind('tromme',(T+s)*B,plus(stoej(.2,1400,6500,28),.6*stoej(.05,2200,9000,90)),.17,.05)
    for s in np.arange(0,4,.25): ind('tromme',(T+s+(.035 if (s*4)%2 else 0))*B,stoej(.07,6500,15000,60 if (s*2)%2!=1 else 30),(.05 if s%.5 else .035)*(1.5 if (s*2)%2==1 else 1),-.25)
ind('bas',28*B,bas(38,3.0),.42); ind('tromme',28*B,spark(),.6)
# lydene til billedet
def sus(d,lo,hi,top):
    n=int(SR*d); t=np.linspace(0,1,n); x=rng.normal(size=(n,2)); y=np.zeros((n,2)); K=24; w=np.hanning(2*(n//K)+2)
    for j in range(K+1):
        c=j/K; f=lo*(hi/lo)**(np.sin(np.pi*min(1,c/top*.5) if c<top else np.pi*(.5+.5*(c-top)/(1-top)))); a=max(0,int((c-1/K)*n)); b=min(n,int((c+1/K)*n)); 
        if b-a<200: continue
        y[a:b]+=flt(x[max(0,a-400):b],'bandpass',[f*.62,min(20000,f*1.6)],1)[-(b-a):]*np.hanning(b-a)[:,None]
    e=np.where(t<top,(t/top)**2.2,((1-t)/(1-top))**1.5); return y*e[:,None]
ind('lyd',1.35,sus(1.2,500,5200,.95),.06)                       # opløb til trykket
def tryk(f=1150): n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(f*.55+f*.45*np.exp(-t*70))/SR)*np.exp(-t*48)+.4*stoej(.12,2500,9000,240)[:n]
for t in (75/30,225/30): ind('lyd',t,tryk(),.42)
ind('lyd',2.55,sus(2.05,240,2600,.42),.2); ind('lyd',7.55,sus(2.35,240,3000,.55),.2)
for j,m in enumerate((86,90,93)): n=int(SR*.6); t=np.arange(n)/SR; ind('lyd',151/30+j*.09,np.sin(2*np.pi*hz(m)*t)*np.exp(-t*11)+.3*np.sin(2*np.pi*hz(m)*2.76*t)*np.exp(-t*30),.075,(-.3,0,.3)[j])
for a in (306,340): ind('lyd',a/30,sus(.75,500,2400,.45),.075)
for u in np.linspace(0,1,9): ind('lyd',(387+u*40)/30,stoej(.02,3000+2500*(1-u),9000,300),.12)
ind('lyd',14.27,tryk(700),.34); n=int(SR*1.3); t=np.arange(n)/SR; ind('lyd',14.29,(np.sin(2*np.pi*hz(66)*t)+.5*np.sin(2*np.pi*hz(73)*t))*np.sin(np.pi*np.minimum(1,t/1.3))**1.5,.05)
# bålet knitrer på terrassen
n=int(SR*2.6); t=np.arange(n)/SR; fi=flt(rng.normal(size=(n,2)),'bandpass',[90,420])*.05*np.minimum(1,np.minimum(t/.08,(2.6-t)/.3))[:,None]
for q in rng.uniform(0,2.4,46): i=int(q*SR); s=stoej(.018,1500,9500,rng.uniform(200,420))*rng.uniform(.05,.32); fi[i:i+len(s)]+=s[:,None]*rng.uniform(.4,1,2)
ind('lyd',14.98,fi,.62)
for j,m in enumerate((74,81,86,90)): ind('lyd',17.5+.0+j*.075,elklaver(m,1.4,1),.06,(-.4,.4,-.15,.15)[j])
# luft: blød flade under det hele
for i,a in enumerate(AK):
    d=4*B*(1.0 if i<7 else 1.25); n=int(SR*(d+.5)); t=np.arange(n)/SR; e=np.minimum(1,np.minimum(t/.45,(d+.5-t)/.5)); y=np.zeros((n,2))
    for m in a[1:]:
        for s,(de,p) in enumerate(((-.07,0),(.06,1))): f=hz(m+12+de); y[:,p]+=sum(np.sin(2*np.pi*f*h*t+rng.uniform(0,6))/h**2.1 for h in(1,2,3))
    ind('luft',i*4*B,y*e[:,None],.018)
for k,g in(('guitar',2.7),('luft',1.9),('bas',.62),('klaver',1.25),('lyd',1.8),('tromme',.8)): bus[k]*=g
# rum og bånd
n=int(SR*1.9); t=np.arange(n)/SR; ir=flt(rng.normal(size=(n,2)),'lowpass',5200)*np.exp(-t*3.6)[:,None]; ir[:int(.012*SR)]=0; ir/=np.sqrt((ir**2).sum(0))
tid=np.arange(N+SR*4)/SR; tr=1+.09*np.sin(2*np.pi*4.8*tid); bus['klaver']*=np.stack([tr,2-tr],1); bus['klaver']=flt(bus['klaver'],'lowpass',5200)
# aftenen gør det blødere: elklaver og guitar bliver mørkere fra 14,2 til 15 s
du=np.ones(N+SR*4)                                              # stortrommen skubber resten lidt ned
for i in range(1,7):
    for s in range(4): a=int((i*4+s)*B*SR); n=int(.26*SR); du[a:a+n]=np.minimum(du[a:a+n],1-.34*np.exp(-np.arange(n)/SR*11))
send=bus['klaver']*.5+bus['guitar']*.55+bus['luft']*.6+bus['lyd']*.5+flt(bus['tromme'],'highpass',700)*.3
vaad=np.stack([fftconvolve(send[:,c],ir[:,c])[:len(send)] for c in(0,1)],1)
mix=(bus['klaver']+bus['guitar']+bus['luft']+vaad*.34)*du[:,None]+bus['bas']*(.35+.65*du[:,None])+bus['tromme']+bus['lyd']
mix=flt(mix,'highpass',32)[:N]; t=np.arange(N)/SR; mix*=np.minimum(1,t/.01)[:,None]*np.clip((DUR-t)/1.1,0,1)[:,None]**1.3
for k in bus: print(k,round(20*np.log10(np.sqrt((bus[k][:N]**2).mean())+1e-9),1),end='  ')
sf.write('raa.wav',(mix/np.abs(mix).max()*.9).astype(np.float32),SR,subtype='FLOAT')
