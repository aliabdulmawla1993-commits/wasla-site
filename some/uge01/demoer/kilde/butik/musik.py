# Egen musik til butiks-reelen: 2-step garage, 138,5 slag/min (13 billeder pr. slag), a-mol, 19,93 s. Dæmpet gennem døren, til kunden går ind
import numpy as np, soundfile as sf
from scipy.signal import lfilter, fftconvolve, butter, sosfilt
SR=48000; FPS=30; DUR=598/FPS; N=int(SR*DUR); B=13/FPS; rng=np.random.default_rng(23)
bus={k:np.zeros((N+SR*4,2)) for k in('orgel','bas','tromme','hat','krog','luft','lyd')}
hz=lambda m:440*2**((m-69)/12)
def ind(b,t,x,g=1.,pan=0.):
    i=int(round(t*SR))
    if i<0: x=x[-i:]; i=0
    if x.ndim==1: a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a)*1.414,x*np.sin(a)*1.414],1)
    n=min(len(x),len(bus[b])-i)
    if n>0: bus[b][i:i+n]+=x[:n]*g
def flt(x,typ,f,o=2): return sosfilt(butter(o,f,typ,fs=SR,output='sos'),x,axis=0)
def stoej(d,lo,hi,dk,at=.0008): n=int(SR*d); t=np.arange(n)/SR; return flt(rng.normal(size=n),'bandpass',[lo,hi])*np.exp(-t*dk)*np.minimum(1,t/at)
def tid(takt,trin):            # sving: hver anden sekstendedel kommer lidt sent
    s=trin; return (takt*4+s*.25+(.25*.21 if int(round(s))%2 else 0))*B
fr=lambda i:i/FPS
def stort():  n=int(SR*.34); t=np.arange(n)/SR; p=2*np.pi*np.cumsum(50+120*np.exp(-t*42)+40*np.exp(-t*200))/SR; return np.tanh(1.9*np.sin(p)*np.exp(-t*9.5))+.16*stoej(.34,1800,8000,420)[:n]
def klap():
    n=int(SR*.24); t=np.arange(n)/SR; x=np.zeros(n)
    for d in(0,.009,.019): k=int(d*SR); x[k:]+=(flt(rng.normal(size=n),'bandpass',[950,6800])*np.exp(-t*(120 if d<.015 else 24)))[:n-k]
    return .55*x+.42*np.sin(2*np.pi*np.cumsum(188+70*np.exp(-t*50))/SR)*np.exp(-t*26)
def hat(a,dk): return flt(stoej(.16,7200,16500,dk),'highpass',6500)*a
def kant(f=1650): n=int(SR*.07); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*np.exp(-t*110)+.6*np.sin(2*np.pi*f*1.47*t)*np.exp(-t*150)
def orgel(m,d,v=1.):          # hammondagtig stab
    n=int(SR*(d+.09)); t=np.arange(n)/SR; f=hz(m); x=np.zeros(n)
    for r,a in((.5,.42),(1,1.),(1.5,.34),(2,.62),(3,.36),(4,.22),(6,.09)): x+=a*np.sin(2*np.pi*f*r*t+rng.uniform(0,6))
    x+=.55*np.sin(2*np.pi*f*3*t)*np.exp(-t*22); x=np.tanh(.55*x); return x*np.minimum(1,t/.003)*np.where(t>d,np.exp(-(t-d)*70),1)*(.72+.28*np.exp(-t*12))*v
def bas(m,d,v=1.,gl=0.):      # dyb bas med lidt orgel på toppen
    n=int(SR*(d+.05)); t=np.arange(n)/SR; f=hz(m)*(1-gl*np.exp(-t*38)); p=2*np.pi*np.cumsum(f)/SR
    x=np.sin(p)+.46*np.sin(2*p)+.34*np.sin(3*p)*np.exp(-t*5)+.18*np.sin(4*p)*np.exp(-t*8)+.10*np.sin(6*p)*np.exp(-t*14); return np.tanh(1.5*x)*np.minimum(1,t/.004)*np.where(t>d,np.exp(-(t-d)*90),1)*v
def pluk(m,v=.8,d=.42):       # krogen: kort, lys synth med lukkende filter
    n=int(SR*(d+.4)); t=np.arange(n)/SR; f=hz(m); x=np.zeros(n)
    for h in range(1,15):
        if f*h>15000: break
        x+=np.sin(2*np.pi*f*h*t*(1+.0009*(h%2))+rng.uniform(0,6))/h**1.05*np.exp(-t*(3.6+1.9*h*(1.25-.5*v)))
    return x*np.minimum(1,t/.0025)*v
def sus(d,lo,hi,top,o=1):
    n=int(SR*d); x=rng.normal(size=(n,2)); y=np.zeros((n,2)); K=26
    for j in range(K+1):
        c=j/K; f=lo*(hi/lo)**(np.sin(np.pi*(min(1,c/top)*.5 if c<top else .5+.5*(c-top)/(1-top+1e-9)))); a=max(0,int((c-1/K)*n)); b=min(n,int((c+1/K)*n))
        if b-a<200: continue
        a0=max(0,a-400); y[a:b]+=flt(x[a0:b],'bandpass',[f*.6,min(20000,f*1.65)],o)[a-a0:]*np.hanning(b-a)[:,None]
    t=np.linspace(0,1,n); return y*np.where(t<top,(t/top)**2,((1-t)/(1-top+1e-9))**1.5)[:,None]
# akkorder: Am9, Fmaj9, Dm9, E7(#9)/E7
AK=[(45,[60,64,67,71]),(41,[57,60,64,67]),(38,[57,60,64,65]),(40,[56,62,67,71])]
RK=[0,1,2,3,0,1,2,3,0,1,3,0]                         # akkord pr. takt
# trommer
for T in range(12):
    let=T==4                                          # 3D-visningen: lettere
    if T==11: break
    K=[0,10] if T%2==0 else [0,7,10]
    if T in(3,6,9): K=K+[13.0]
    if let: K=[0]
    for s in K: ind('tromme',tid(T,s),stort(),.92 if s==0 else .74)
    for s in(4,12): ind('tromme',tid(T,s),klap(),.62 if not(let and s==4) else .4,.04)
    if T in(2,5,8,10): ind('tromme',tid(T,15),klap(),.2,-.2)
    for s in range(16):
        if s%4==0 and s%8!=0: continue
        v=.30 if s%4==2 else .17 if s%2 else .12; ind('hat',tid(T,s)+rng.uniform(-.001,.0015),hat(v,26 if s%4==2 else 75),1.,.25 if s%2 else -.15)
    for s in(3,6,9,14) if T%2 else (3,9,11): ind('hat',tid(T,s),kant(1650 if s%2 else 1380),.12,-.42)
    for s in(1,5,11): ind('hat',tid(T,s),stoej(.045,3000,9000,90),.055,.5)
ind('tromme',tid(11,0),stort(),.95); ind('tromme',tid(11,0),klap(),.5)
n=int(SR*1.6); t=np.arange(n)/SR
for f0 in(52,416,520): ind('hat',fr(f0),np.stack([flt(rng.normal(size=n),'highpass',5200)*np.exp(-t*3.2) for _ in(0,1)],1),.075)
# orgel-stabs og bas
ST=[(0,.9),(3,.55),(6,.8),(9,.5),(11,.75),(14,.5)]; ST2=[(0,.9),(2.99,.5),(6,.8),(8,.45),(11,.75),(13,.5)]
BL=[(0,.9,0,1.),(3,.42,0,.8),(6,.42,12,.75),(8,.8,0,.9),(11,.42,7,.8),(14,.4,10,.8)]; BL2=[(0,.42,0,1.),(2,.42,12,.6),(5,.8,0,.9),(8,.42,7,.8),(10,.8,0,.95),(13,.42,-2,.75),(15,.3,-1,.7)]
for T in range(11):
    r,A=AK[RK[T]]; let=T==4
    for s,v in(ST if T%2==0 else ST2):
        if let and s not in(0,6): continue
        for j,m in enumerate(A): ind('orgel',tid(T,s)+j*.0015,orgel(m,.115 if s else .15,v),.13,(-.45,.4,-.2,.5)[j])
    for s,d,o,v in(BL if T%2==0 else BL2):
        if let and s>8: continue
        m=r+o; m=m if m<52 else m-12; ind('bas',tid(T,s),bas(m-(12 if m>47 else 0) if o==0 else m,d*B*.92,v,.05 if s%4 else 0),.50)
r,A=AK[RK[11]]
for j,m in enumerate(A+[76]): ind('orgel',tid(11,0)+j*.004,orgel(m,.75,.9),.14,(-.45,.4,-.2,.5,0)[j])
ind('bas',tid(11,0),bas(33,.78),.62)
# krogen: spørgsmål og svar
KR={1:[(0,76),(3,79),(6,81),(9,79),(11,76),(14,74)],2:[(2,72),(5,74),(8,76),(11,79),(14,76)],3:[(0,74),(3,76),(6,80),(10,83)],5:[(0,72),(3,76),(6,79),(9,81),(12,84)],
    6:[(8,81),(11,84),(14,86)],7:[(0,88),(3,86),(6,83),(9,80),(12,83),(14,86)],9:[(0,84),(3,81),(6,79),(9,81),(11,84),(14,88)],10:[(0,86),(3,83),(6,80),(9,83),(11,86),(14,88)],11:[(0,93),(0.02,88)]}
for T,L in KR.items():
    for s,m in L:
        x=pluk(m,.85 if s%4==0 else .7); ind('krog',tid(T,s),x,.24,.1)
        for e,g,p in((3,.36,-.6),(6,.17,.6)): ind('krog',tid(T,s)+e*.25*B,flt(x,'lowpass',3800-e*250),.24*g,p)
for k in range(9): ind('krog',fr(416+3.25*k),pluk([69,72,76,79,81,84,88,91,93][k],.8,.3),.22,-.5+k/8)      # bogstaverne på skiltet
# luft: bred flade, og gaden om natten før døren går op
for T in range(1,12):
    A=AK[RK[T]][1]; d=4*B*(1 if T<11 else .55)+.35; n=int(SR*d); t=np.arange(n)/SR; e=np.minimum(1,np.minimum(t/.25,(d-t)/.35)); y=np.zeros((n,2))
    for m in A:
        for de,p in((-.08,0),(.08,1)): y[:,p]+=sum(np.sin(2*np.pi*hz(m+12+de)*h*t+rng.uniform(0,6))/h**1.6 for h in(1,2,3,4))
    ind('luft',tid(T,0)-.05,flt(y,'bandpass',[420,3600],1)*e[:,None],.011)

# lydene til billedet
def printer(v=1.):
    n=int(SR*.088); t=np.arange(n)/SR; g=(.5+.5*np.sign(np.sin(2*np.pi*118*t)))*np.minimum(1,np.minimum(t/.003,(.088-t)/.01)); return v*g*(flt(rng.normal(size=n),'bandpass',[2100,7200])*.55+.20*np.sign(np.sin(2*np.pi*472*t))+.12*np.sign(np.sin(2*np.pi*944*t)))
def riv(): 
    n=int(SR*.15); t=np.arange(n)/SR; y=np.zeros(n); K=10
    for j in range(K): a,b=int(j*n/K),int((j+1)*n/K); y[a:b]=flt(rng.normal(size=b-a+300),'bandpass',[1100+j*330,4200+j*900])[300:]
    return y*(.6+.4*np.abs(np.sin(2*np.pi*95*t)))*np.minimum(1,t/.004)*np.clip((.15-t)/.03,0,1)
def klonk(f=1.): n=int(SR*.5); t=np.arange(n)/SR; return .9*np.sin(2*np.pi*np.cumsum((92+60*np.exp(-t*55))*f)/SR)*np.exp(-t*17)+.35*np.sin(2*np.pi*2350*f*t)*np.exp(-t*85)+.22*np.sin(2*np.pi*3720*f*t)*np.exp(-t*120)+.30*stoej(.5,700,6000,130)[:n]+.035*np.sin(2*np.pi*100*t)*np.minimum(1,t/.05)*np.exp(-t*5)
def klokke(fs,d,v): n=int(SR*d); t=np.arange(n)/SR; return v*sum(a*np.sin(2*np.pi*f*t+rng.uniform(0,6))*np.exp(-t*k) for f,a,k in fs)*np.minimum(1,t/.0012)
def tryk(f=1000): n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(f*.55+f*.45*np.exp(-t*70))/SR)*np.exp(-t*48)+.35*stoej(.12,2500,9000,240)[:n]
for a,z in((-9,55),(58,146),(218,327),(329,404),(414,466)):
    for k in range(5):
        if a+3.25*k>=-2: ind('lyd',fr(max(0,a+3.25*k)),printer(),.21,.0)
    ind('lyd',fr(z),riv(),.42,.1)
for k in range(13): ind('lyd',fr(468+3.25*k),printer(.95),.22,-.15+.3*(k%2))
ind('lyd',fr(52),klonk(),.75); ind('lyd',fr(65),klonk(1.12),.72,.2); ind('lyd',fr(51.4),stoej(.03,1800,7000,190),.6)
for d,v in((0,1.),(.13,.75),(.31,.5)): ind('lyd',fr(55)+d,klokke([(2093,1,7),(2794,.7,9),(4186*1.01,.45,13),(5920,.25,18)],.9,v),.085,.35)       # klokken over døren
ind('lyd',fr(53),sus(.95,300,2600,.35),.17); ind('lyd',fr(36),sus(.56,260,5200,.96),.16)
for i in np.arange(62,150,10.13): ind('lyd',fr(i),stoej(.07,180,1500,70),.20,-.1 if int(i)%2 else .1)                                      # skridt
for i,f,g in((169,950,.42),(195,1250,.36),(208,1000,.42),(325,820,.4)): ind('lyd',fr(i),tryk(f),g)
ind('lyd',fr(216),sus(1.25,380,3000,.5),.15); ind('lyd',fr(263),sus(1.35,380,3300,.5),.15); ind('lyd',fr(326),sus(.42,4200,700,.25),.16); ind('lyd',fr(338),sus(1.9,260,1900,.42),.14)
# kassen: skuffe og klokke
ind('lyd',fr(325)+.028,stoej(.06,900,5200,75),.75); ind('lyd',fr(325)+.085,klokke([(1975,1,5.5),(3136,.8,7),(4699,.55,9),(6645,.4,12),(8372,.22,16)],1.5,1.),.17,.15); ind('lyd',fr(325)+.165,klokke([(2349,1,5),(3729,.75,7),(5588,.5,9),(7902,.3,13)],1.6,1.),.19,-.1); ind('lyd',fr(325)+.10,klonk(1.7),.3)
ind('lyd',fr(510),klokke([(2349,1,5),(3729,.7,7),(5588,.45,9)],1.3,1.),.13,.1)
n=int(SR*2.0); gade=lfilter([1],[1,-.992],rng.normal(size=(n,2)),axis=0); gade/=gade.std(); t=np.arange(n)/SR; ind('lyd',0,(flt(gade,'bandpass',[55,520])+.10*flt(rng.normal(size=(n,2)),'bandpass',[900,3800],1))*np.minimum(1,(2.0-t)/.3)[:,None],.055)
for k,g in(('orgel',2.3),('bas',.46),('tromme',.60),('hat',.85),('krog',1.55),('luft',3.0),('lyd',1.4)): bus[k]*=g
# rum
M=N+SR*4; n=int(SR*1.3); t=np.arange(n)/SR; ir=flt(rng.normal(size=(n,2)),'bandpass',[260,7000],1)*np.exp(-t*5.2)[:,None]; ir[:int(.011*SR)]=0; ir/=np.sqrt((ir**2).sum(0))
send=bus['orgel']*.40+bus['krog']*.5+bus['luft']*.4+flt(bus['tromme'],'highpass',600)*.22+bus['hat']*.15
vaad=np.stack([fftconvolve(send[:,c],ir[:,c])[:M] for c in(0,1)],1); vl=np.stack([fftconvolve((bus['lyd'])[:,c],ir[:,c])[:M] for c in(0,1)],1)
du=np.ones(M)
for T in range(12):
    for s in([0,10] if T%2==0 else [0,7,10]): a=int(tid(T,s)*SR); q=int(.2*SR); du[a:a+q]=np.minimum(du[a:a+q],1-.36*np.exp(-np.arange(q)/SR*15))
mus=(bus['orgel']+bus['krog']+bus['luft']+vaad*.33)*du[:,None]+bus['bas']*(.45+.55*du[:,None])+bus['tromme']+bus['hat']
# gennem døren: kun bunden slipper ud. Klokken 23.07 plus 1,73 sekund går døren op
aa=int(fr(52)*SR); f0=flt(flt(mus,'lowpass',330),'highpass',45); w=np.clip((np.arange(M)-aa)/(.05*SR),0,1)[:,None]; w=w**.6; mus=f0*(1-w)*.85+mus*w
# musikken holder vejret lige før kassen
h=np.ones(M); a,b=int(fr(318.5)*SR),int(fr(325)*SR); h[a:b]=np.linspace(1,.12,b-a); q=int(.42*SR); h[b:b+q]=.35+.65*(np.arange(q)/q)**1.5; mus*=h[:,None]
mix=mus+bus['lyd']+vl*.16
mix=mix-.30*flt(mix,'highpass',6200,1)      # diskanten lidt ned
mix=flt(mix,'highpass',32)[:N]; t=np.arange(N)/SR; mix*=np.minimum(1,t/.006)[:,None]*np.clip((DUR-t)/.45,0,1)[:,None]**1.2
if __name__=='__main__':
    for k in bus: print(k,round(20*np.log10(np.sqrt((bus[k][:N]**2).mean())+1e-9),1),end='  ')
    print()
    for T in range(12): a,c=int(T*4*B*SR),int(min(DUR,(T+1)*4*B)*SR); print(T,round(20*np.log10(np.sqrt((mix[a:c]**2).mean())+1e-9),1),end=' | ')
    sf.write('raa.wav',(mix/np.abs(mix).max()*.9).astype(np.float32),SR,subtype='FLOAT')
