# Egen musik til "Kan sofaen være der?": 120 slag i minuttet, et slag = 15 billeder. Ukulele, håndklap og et målebånd som slagtøj.
import numpy as np, soundfile as sf
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
SR=48000; DUR=18.5; N=int(SR*DUR); rng=np.random.default_rng(12); B=.5; F=lambda f:f/30
bus={k:np.zeros((N+SR*3,2)) for k in('uku','bas','klok','tromme','lyd')}
hz=lambda m:440*2**((m-69)/12)
def ind(b,t,x,g=1.,pan=0.):
    i=int(round(t*SR))
    if x.ndim==1: a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a)*1.414,x*np.sin(a)*1.414],1)
    n=min(len(x),len(bus[b])-i); bus[b][i:i+n]+=x[:n]*g
def flt(x,typ,f,o=2): return sosfilt(butter(o,f,typ,fs=SR,output='sos'),x,axis=0)
def tid(d): return np.arange(int(SR*d))/SR
def streng(m,d=1.1,lys=.6,demp=1.):
    f=hz(m); L=SR/f-.5; k=int(L); fr=L-k; n=int(SR*d); x=np.zeros(n); b=rng.uniform(-1,1,k); b=lfilter([lys],[1,-(1-lys)],b); b-=np.roll(b,int(k*.23)); x[:k]=b
    a=np.zeros(k+3); a[0]=1; g=.5**(1/(f*.23*demp)); a[k:k+3]-=np.convolve([.5,.5],[1-fr,fr])*g
    y=lfilter([1],a,x); y/=np.abs(y).max()+1e-9; t=tid(d); krop=.22*np.sin(2*np.pi*hz(m)*.5*t)*np.exp(-t*30); return (flt(y,'highpass',150)+krop)*np.minimum(1,(d-t)/.05)
def stoej(d,lo,hi,dk): t=tid(d); return flt(rng.normal(size=len(t)),'bandpass',[lo,hi])*np.exp(-t*dk)*np.minimum(1,t/.0008)
def plus(*x):
    y=np.zeros(max(map(len,x))); 
    for q in x: y[:len(q)]+=q
    return y
def spark(): t=tid(.32); p=2*np.pi*np.cumsum(52+110*np.exp(-t*42))/SR; return np.tanh(1.5*np.sin(p)*np.exp(-t*12))+.1*rng.normal(size=len(t))*np.exp(-t*500)
def klap():
    y=np.zeros(int(SR*.24)); 
    for o,g in ((0,.7),(.009,.8),(.019,1.),(.024,.6)): s=stoej(.2,900,5200,46 if o==.024 else 160)*g; i=int(o*SR); y[i:i+len(s)]+=s[:len(y)-i]
    return y
def klik(f=2100,d=.05): t=tid(d); return .7*np.sin(2*np.pi*f*t)*np.exp(-t*170)+.5*stoej(d,2500,11000,260)
def klak(): return plus(klik(900,.09)*1.1,.8*stoej(.09,700,4200,95),.35*np.pad(klik(2600),(int(.012*SR),0)))   # målebåndets lås
def bas(m,d): t=tid(d+.06); f=hz(m); x=np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)*np.exp(-t*7)+.1*np.sin(6*np.pi*f*t)*np.exp(-t*12); return np.tanh(1.3*x)*np.minimum(1,t/.005)*np.where(t>d,np.exp(-(t-d)*70),1)*np.exp(-t*1.4)
def klok(m,d=1.3): t=tid(d); f=hz(m); return (np.sin(2*np.pi*f*t)*np.exp(-t*4.2)+.45*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9)+.2*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*22))*np.minimum(1,t/.002)
def sus(d,lo,hi,top):
    n=int(SR*d); t=np.linspace(0,1,n); x=rng.normal(size=(n,2)); y=np.zeros((n,2)); K=24
    for j in range(K+1):
        c=j/K; f=lo*(hi/lo)**(np.sin(np.pi*(c/top*.5 if c<top else .5+.5*(c-top)/(1-top)))); a=max(0,int((c-1/K)*n)); b=min(n,int((c+1/K)*n))
        if b-a<200: continue
        y[a:b]+=flt(x[max(0,a-400):b],'bandpass',[f*.62,min(20000,f*1.6)],1)[-(b-a):]*np.hanning(b-a)[:,None]
    return y*np.where(t<top,(t/top)**2,((1-t)/(1-top))**1.5)[:,None]
AK={'C':(67,60,64,72),'Am':(69,60,64,69),'F':(69,60,65,69),'G':(67,62,67,71),'Em':(67,64,67,71)}
def anslag(t,a,op=False,g=1.,d=1.1,lys=.6,demp=1.):
    s=list(AK[a]); s=s[::-1] if op else s
    for j,m in enumerate(s): ind('uku',t+j*(.007 if op else .011),streng(m,d,lys,demp),.2*g*(.8 if op else 1),(-.35,-.1,.15,.35)[j])
R={'C':36,'Am':33,'F':41,'G':43,'Em':40}
gang=['C','Am','F','G','C','Am','F','G','C']
M=[(0,0,1.),(1,0,.8),(1.5,1,.62),(2.5,1,.7),(3,0,.85),(3.5,1,.6)]     # strøgmønster
# takt 1: kun knips og målebånd. takt 5-6: stop på "Nej.", med igen på "Ja."
for i,a in enumerate(gang[:8]):
    T=i*4*B
    for s,op,g in M:
        t=T+s*B; f=t*30
        if i==0 and s not in(0,1,3,3.5): continue
        if 284<f<344: continue
        anslag(t,a if not(i==3 and s>=2.5) else 'G',bool(op),g*(.75 if i==0 else 1),1.1 if i else 1.3)
    if i==0: continue
    for s,d,o in ((0,.8,0),(1.5,.35,7),(2,.7,0),(3.5,.3,7)):
        f=(T+s*B)*30
        if 284<f<344: continue
        ind('bas',T+s*B,bas(R[a]+o-(12 if o and R[a]>40 else 0),d*B),.5)
    for s in np.arange(0,4,.5):
        t=T+s*B; f=t*30
        if 284<f<344: continue
        if s in(0,2): ind('tromme',t,spark(),.62)
        if s in(1,3): ind('tromme',t,klap(),.3,.1); ind('tromme',t,klak(),.12,-.2)
        if s%1: ind('tromme',t,stoej(.05,6000,14000,70),.11,-.3)
        ind('tromme',t+.25*B,stoej(.03,7000,15000,110),.05,.3)
# lille melodi på klokkespil
for s,m,v in [(4,79,.8),(5,76,.6),(5.5,79,.7),(6.5,84,.8),(8,81,.7),(9,79,.6),(9.5,76,.7),(10.5,72,.6),(12,81,.7),(13,84,.7),(13.5,86,.8),(14.5,83,.7),(24,77,.7),(25,81,.8),(26,84,.8),(27,81,.7),(28,79,.7),(29,83,.8),(30,86,.9),(31,83,.7)]: ind('klok',s*B,klok(m),.13*v,.2)
# slutkort: buen i logoet får tre toner, så akkorden
T=492/30
anslag(480/30,'G',False,.8); ind('tromme',16.5,spark(),.6); anslag(16.5,'C',False,1.25,2.0,.65,1.5); ind('bas',16.5,bas(36,1.5),.55); ind('tromme',16.5,klap(),.26)
for f,m in ((502,79),(512,83),(521,88)): ind('klok',F(f),klok(m,1.6),.19,0)
anslag(F(525),'C',False,1.,1.5,.7,1.5); ind('klok',F(525),klok(84,1.6),.14,.2); ind('tromme',F(525),spark(),.5)
# ---- lyde til billedet ----
for q in range(0,50): 
    u=q/50; f=14+24*(1-(1-u)**(1/3)); ind('lyd',F(f),klik(2600+900*u,.02),.13,-.5+u)          # målebåndet kører ud, en tik for hver 5 cm
ind('lyd',F(12),sus(.95,700,5200,.35),.16); ind('lyd',F(38),klak(),.62,.35)
ind('lyd',F(51),sus(.9,300,2200,.4),.12)
def zing(d,a,b): t=tid(d); f=a*(b/a)**(t/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)**.7
ind('lyd',F(74),zing(.85,500,1500),.045); ind('lyd',F(74),sus(.85,1200,6500,.7),.07)
def plop(f=520): t=tid(.13); return np.sin(2*np.pi*np.cumsum(f*(1+1.2*np.exp(-t*60)))/SR)*np.exp(-t*34)
for f,h in ((92,560),(99,470)): ind('lyd',F(f),plop(h),.34)
for f in (61,120,182,375,438): ind('lyd',F(f),plop(330),.26,-.3)
ind('lyd',F(119),sus(1.65,300,4200,.55),.26); ind('lyd',F(179),sus(1.8,220,2600,.4),.24)
for a,t0 in (('gør sofaen 320 cm bred',238),('gør sofaen 240 cm bred',303)):
    for q,c in enumerate(a): 
        if c!=' ': ind('lyd',F(t0+(q+1)/.95),klik(1500+rng.uniform(-250,250),.035),.17,rng.uniform(-.2,.2))
def tryk(f=1150): t=tid(.12); return np.sin(2*np.pi*np.cumsum(f*.55+f*.45*np.exp(-t*70))/SR)*np.exp(-t*48)+.4*stoej(.12,2500,9000,240)
for f in (264,329): ind('lyd',F(f),tryk(),.42)
ind('lyd',F(269),zing(.45,180,520),.16); ind('lyd',F(333),zing(.36,520,210),.13)
# "Nej.": to dybe toner og stilhed. "Ja.": to klokker
for f,m in ((285,46),(294,42)): 
    t=tid(.34 if m==46 else .62); x=sum(np.sin(2*np.pi*hz(m)*k*t+k)/k for k in range(1,14)); ind('lyd',F(f),np.tanh(.9*flt(x,'lowpass',1500))*np.minimum(1,t/.004)*np.minimum(1,(t[-1]-t)/.05),.2)
ind('tromme',F(285),spark(),.75); ind('lyd',F(285),stoej(.12,200,1800,40),.3)
for f,m in ((345,84),(349,91)): ind('klok',F(f),klok(m,1.5),.24)
for f,h in ((390,620),(405,520),(420,700)): ind('lyd',F(f),plop(h),.34,.2); ind('lyd',F(f),sus(.28,900,4200,.4),.12)
ind('lyd',F(435),plus(klik(1700,.05),np.pad(klik(1300,.05),(int(.05*SR),0))),.3); ind('lyd',F(434),sus(.5,600,3600,.5),.12)
ind('lyd',F(462),klik(1200,.05),.42,.4); ind('lyd',F(491),sus(.55,400,3000,.55),.2); ind('lyd',F(523),plop(440),.3)
# rum
def rum(x,d=.9,g=.16):
    n=int(SR*d); t=np.arange(n)/SR; ir=flt(rng.normal(size=(n,2)),'bandpass',[300,7500])*np.exp(-t*7.5)[:,None]; ir/=np.sqrt((ir**2).sum(0)); return np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1)*g
mix=bus['uku']*1.05+rum(bus['uku'],.7,.13)+bus['bas']+bus['klok']+rum(bus['klok'],1.4,.35)+bus['tromme']+rum(bus['tromme'],.5,.08)+bus['lyd']+rum(bus['lyd'],.6,.1)
mix=flt(mix,'highpass',34)[:N]; t=np.arange(N)/SR; mix*=np.minimum(1,(DUR-t)/.5)[:,None]; mix/=np.abs(mix).max()/.8
sf.write('raa.wav',mix,SR,subtype='FLOAT'); print('raa.wav',round(DUR,2),'sek., spids',round(float(np.abs(mix).max()),2),end='')
