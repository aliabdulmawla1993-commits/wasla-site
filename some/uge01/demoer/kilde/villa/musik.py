# Egen musik til villa-reelen: steelpan og blød bossa, 128,6 slag/min (14 billeder pr. slag), F-dur, 19,6 s
import numpy as np, soundfile as sf
from scipy.signal import lfilter, fftconvolve, butter, sosfilt
SR=48000; FPS=30; DUR=588/FPS; N=int(SR*DUR); B=14/FPS; rng=np.random.default_rng(11)
bus={k:np.zeros((N+SR*4,2)) for k in('pan','komp','bas','slag','flade','hav','lyd')}
hz=lambda m:440*2**((m-69)/12)
def ind(b,t,x,g=1.,pan=0.):
    i=int(round(t*SR))
    if i<0: x=x[-i:]; i=0
    if x.ndim==1: a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a)*1.414,x*np.sin(a)*1.414],1)
    n=min(len(x),len(bus[b])-i); bus[b][i:i+n]+=x[:n]*g
def flt(x,typ,f,o=2): return sosfilt(butter(o,f,typ,fs=SR,output='sos'),x,axis=0)
def stoej(d,lo,hi,dk): n=int(SR*d); t=np.arange(n)/SR; return flt(rng.normal(size=n),'bandpass',[lo,hi])*np.exp(-t*dk)*np.minimum(1,t/.0008)
def steelpan(m,v=.8,laeng=1.,moerk=0.):
    f=hz(m); n=int(SR*2.2*laeng); t=np.arange(n)/SR; x=np.zeros(n); s=(440/f)**.35*laeng
    for r,a,ta,td in((1,1.,.0018,.62),(2,.62*(.55+.6*v),.011,.46),(3,.34*(.4+.8*v),.020,.33),(4.02,.13*v,.008,.17),(5.12,.085*v,.005,.10),(6.35,.05*v,.004,.07)):
        a*= (1-moerk*.75) if r>1 else 1; fr=f*r
        if fr>16000: continue
        d=rng.uniform(.5,1.3)*(1 if r<4 else 2); g=1+.007*np.exp(-t/.028); ph=2*np.pi*np.cumsum(fr*g)/SR
        x+=a*(1-np.exp(-t/ta))*np.exp(-t/(td*s))*(.62*np.sin(ph+rng.uniform(0,.4))+.38*np.sin(ph+2*np.pi*d*t+rng.uniform(0,6)))
    k=int(SR*.03); x[:k]+=(.22*v)*flt(rng.normal(size=k),'bandpass',[max(300,f*1.5),min(15000,f*7)])*np.exp(-np.arange(k)/SR*260); x[:int(SR*.09)]+=.12*v*np.sin(2*np.pi*215*t[:int(SR*.09)])*np.exp(-t[:int(SR*.09)]*46)
    return x*v*np.minimum(1,(n-np.arange(n))/2400)
def bas(m,d,v=1.):
    n=int(SR*(d+.1)); t=np.arange(n)/SR; f=hz(m); x=np.sin(2*np.pi*f*t+.25*np.exp(-t*30))+.42*np.sin(4*np.pi*f*t)*np.exp(-t*6)+.18*np.sin(6*np.pi*f*t)*np.exp(-t*11)+.05*np.sin(10*np.pi*f*t)*np.exp(-t*22)
    x[:900]+=.10*rng.normal(size=900)*np.exp(-np.arange(900)/170); return np.tanh(1.2*x)*np.minimum(1,t/.005)*np.where(t>d,np.exp(-(t-d)*55),1)*np.exp(-t*1.5)*v
def conga(f=205,d=.26): n=int(SR*d); t=np.arange(n)/SR; return (np.sin(2*np.pi*np.cumsum(f*(1+.16*np.exp(-t*60)))/SR)*np.exp(-t*15)+.35*np.sin(2*np.pi*f*1.62*t)*np.exp(-t*30))+.10*stoej(d,900,5200,170)[:n]
def kant(): n=int(SR*.09); t=np.arange(n)/SR; return (np.sin(2*np.pi*1720*t)*np.exp(-t*95)+.6*np.sin(2*np.pi*2480*t)*np.exp(-t*130)+.35*np.sin(2*np.pi*820*t)*np.exp(-t*80))*.7+.2*stoej(.09,1500,7000,210)[:n]
def surdo(): n=int(SR*.5); t=np.arange(n)/SR; return np.tanh(1.3*np.sin(2*np.pi*np.cumsum(62+30*np.exp(-t*26))/SR)*np.exp(-t*7.5))
def shaker(a): n=int(SR*.085); t=np.arange(n)/SR; e=np.minimum(1,t/.016)*np.exp(-np.maximum(0,t-.016)*(46 if a else 78)); return flt(rng.normal(size=n),'bandpass',[4600,13500])*e
def sus(d,lo,hi,top,o=1):
    n=int(SR*d); x=rng.normal(size=(n,2)); y=np.zeros((n,2)); K=26
    for j in range(K+1):
        c=j/K; f=lo*(hi/lo)**(np.sin(np.pi*(min(1,c/top)*.5 if c<top else .5+.5*(c-top)/(1-top+1e-9)))); a=max(0,int((c-1/K)*n)); b=min(n,int((c+1/K)*n))
        if b-a<200: continue
        a0=max(0,a-400); y[a:b]+=flt(x[a0:b],'bandpass',[f*.6,min(20000,f*1.65)],o)[a-a0:]*np.hanning(b-a)[:,None]
    t=np.linspace(0,1,n); return y*np.where(t<top,(t/top)**2,((1-t)/(1-top+1e-9))**1.5)[:,None]
def tryk(f=1000): n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(f*.55+f*.45*np.exp(-t*70))/SR)*np.exp(-t*48)+.35*stoej(.12,2500,9000,240)[:n]
b=lambda takt,slag=0:(takt*4+slag)*B
fr=lambda i:i/FPS
# akkorder pr. takt: [(slag, bas, toner)]
AK=[[(0,41,[57,60,64,67])],[(0,41,[57,60,64,67])],[(0,38,[57,60,64,65])],[(0,43,[58,62,65,69]),(2,36,[58,62,64,69])],
    [(0,46,[57,60,62,65])],[(0,46,[55,58,61,65])],[(0,45,[55,60,64,67]),(2,38,[54,60,63,66])],[(0,43,[58,62,65,69]),(2,36,[58,60,65,69])],
    [(0,41,[57,60,64,67])],[(0,46,[57,58,62,65]),(2,36,[58,62,64,69])],[(0,41,[57,60,62,67])]]
def akk(takt,s): L=AK[takt]; return [a for a in L if a[0]<=s][-1]
# komp: lave steelpander i bossa-rytme fra takt 1
KR=[0,1.5,2.5,3.5]; KR2=[.5,1.5,3]
for T in range(1,10):
    if T==9: R=[0,1.5,2,3.5]
    else: R=KR if T%2 else KR2
    for s in R:
        A=akk(T,s)[2]; v=.62 if s in(0,) else .5
        for j,m in enumerate(A): ind('komp',b(T,s)+j*.007+rng.uniform(0,.004),steelpan(m,v*rng.uniform(.88,1.05),.62,.35),.20,(-.55,.45,-.25,.6)[j])
for j,m in enumerate(AK[10][0][2]): ind('komp',b(10)+j*.02,steelpan(m,.7,1.3,.3),.26,(-.55,.45,-.25,.6)[j])
for j,m in enumerate((69,72)): ind('komp',b(0,0)+j*.02,steelpan(m,.45,1.1,.4),.2,(-.3,.3)[j])   # én blid tone, mens der skrives
for j,m in enumerate((67,72,76)): ind('komp',b(0,2)+j*.02,steelpan(m,.4,1.1,.4),.2,(-.3,.3,.1)[j])
# melodi: (takt, slag, tone, styrke)
ME=[(0,3,72,.55),(0,3.5,76,.7),(1,0,84,1.),(1,.75,81,.7),(1,1.5,79,.75),(1,2,81,.7),(1,2.5,84,.85),(1,3.5,81,.65),
    (2,.5,77,.7),(2,1,81,.75),(2,1.5,88,.95),(2,2.5,86,.8),(2,3.5,84,.7),
    (3,0,82,.85),(3,1,81,.65),(3,1.5,79,.75),(3,2.5,76,.7),(3,3,81,.8),(3,3.5,79,.7),
    (6,2,78,.7),(6,2.5,81,.8),(6,3,84,.8),(6,3.5,87,.95),
    (7,0,86,.8),(7,1,89,1.),(7,2,86,.7),(7,2.5,84,.75),(7,3,81,.75),(7,3.5,79,.8),
    (8,0,84,1.),(8,.75,81,.7),(8,1.5,79,.7),(8,2.5,76,.65),(8,3.5,77,.6),(9,.5,81,.7),(9,1,82,.7),(9,1.5,86,.85),(9,2.5,84,.75),(9,3,79,.7),(9,3.5,76,.7)]
for T,s,m,v in ME: ind('pan',b(T,s)+rng.uniform(-.004,.006),steelpan(m,v,1.05),.46,.12*np.sin(m*1.7)); 
for T,s,m,v in ME:
    if v>.8 and T in(1,2,7,8): ind('pan',b(T,s)+.012,steelpan(m-12,v*.6,.9),.3,-.2)
def rulle(t0,t1,toner,v0,v1,pr=6):       # hurtige skiftende slag: så lang en tone kan en steelpan holde
    n=int(round((t1-t0)/B*pr))
    for i in range(n): u=i/max(1,n-1); m=toner[i%len(toner)]; ind('pan',t0+i*B/pr+rng.uniform(-.003,.003),steelpan(m,(v0+(v1-v0)*u)*rng.uniform(.88,1.06),.5,.15),.30,.35 if i%2 else -.35)
rulle(b(4),b(4,2.5),(86,81),.35,.85); rulle(b(4,2.5),b(5),(86,81),.85,.5); rulle(b(5),b(5,3),(85,79),.4,.95); rulle(b(5,3),b(6),(82,77),.9,.4)
for k in range(12): ind('pan',fr(352+k),steelpan([69,72,76,79,81,84,86,88,91,93,96,98][k],.42+.03*k,.7),.34,-.7+1.4*k/11)    # de 12 villaer popper op
for j,m in enumerate((77,81,84,86,91)): ind('pan',b(10)+j*.045,steelpan(m,.85-.05*j,1.35),.36,(-.4,.3,-.1,.4,0)[j])
# bas
for T in range(1,10):
    for s,d,o in((0,1.3,0),(1.5,.45,7),(2,1.3,7),(3.5,.45,0)):
        r=akk(T,s)[1]; two=len(AK[T])>1; m=r if (two and s in(0,2)) else r+o; m=m-12 if m>48 else m; ind('bas',b(T,s),bas(m,d*B,.95 if s in(0,2) else .7),.46)
ind('bas',b(10),bas(41,2.6*B),.5); ind('bas',b(10)+.004,bas(29,2.6*B,.6),.3)
# slagtøj: ind, når fotoet åbner sig
KL=([0,1.5,3],[1,2.5])
for T in range(1,10):
    lav=T in(4,8)
    for s in KL[(T+1)%2]: ind('slag',b(T,s),kant(),.17*(.7 if lav else 1),.28)
    for s in(0,2): ind('slag',b(T,s),surdo(),.34 if s==0 else .52)
    for k in range(16):
        s=k/4; a=k%4==0 or k%4==2; ind('slag',b(T,s)+(.012 if k%2 else 0)+rng.uniform(-.002,.002),shaker(k%4==2),(.085 if k%4==2 else .05 if a else .03)*(.75 if lav else 1),-.3)
    for s,f,g in((1,300,.10),(3,205,.24),(3.5,205,.20)): ind('slag',b(T,s),conga(f,.14 if f>250 else .26),g*(.7 if lav else 1),.4)
    if T in(3,7,9): 
        for s,f in((3.25,250),(3.75,250)): ind('slag',b(T,s),conga(f),.15,-.35)
for T in(4,8): n=int(SR*2.0); t=np.arange(n)/SR; ind('slag',b(T),np.stack([flt(rng.normal(size=n),'highpass',5200)*np.exp(-t*2.6) for _ in(0,1)],1),.05)
ind('slag',b(10),surdo(),.6); n=int(SR*2.4); t=np.arange(n)/SR; ind('slag',b(10),np.stack([flt(rng.normal(size=n),'highpass',5000)*np.exp(-t*2.) for _ in(0,1)],1),.045)
# flade under solnedgangen og slutningen
for T,L,g in((4,1,1.),(5,1,1.),(6,1,.7),(7,1,.6),(8,1,.8),(9,1,.7),(10,.55,.9)):
    d=4*B*L+.7; n=int(SR*d); t=np.arange(n)/SR; e=np.minimum(1,np.minimum(t/.55,(d-t)/.7))
    y=np.zeros((n,2))
    for m in akk(T,0)[2]:
        for de,p in((-.06,0),(.07,1)): f=hz(m+de); y[:,p]+=sum(np.sin(2*np.pi*f*h*t+rng.uniform(0,6))/h**1.9 for h in(1,2,3,4))
    ind('flade',b(T)-.1,flt(y,'lowpass',1900)*e[:,None],.028*g)
# havet: dæmpet inde i rummet, åbent på terrassen
n=N; t=np.arange(n)/SR; br=lfilter([1],[1,-.985],rng.normal(size=(n,2)),axis=0); br/=br.std(); hv=.55*flt(br,'bandpass',[120,900])+.5*flt(rng.normal(size=(n,2)),'bandpass',[700,5200],1)
boelge=np.stack([.55+.45*np.sin(2*np.pi*(t/4.3+p))**2 for p in(.10,.18)],1); aaben=np.interp(t,[0,fr(60),fr(118),fr(152),fr(282),fr(345),fr(440),fr(480),DUR],[.18,.22,.35,1,1,.55,.7,.6,.75])
ind('hav',0,hv*boelge*aaben[:,None],.042)
for k in range(16): f=rng.uniform(700,1700); m=int(SR*.06); q=np.arange(m)/SR; ind('lyd',fr(182+k*2.6)+rng.uniform(0,.05),np.sin(2*np.pi*np.cumsum(f*(1+.9*q/.06))/SR)*np.exp(-q*70)*np.minimum(1,q/.004),.05*rng.uniform(.4,1),rng.uniform(-.7,.5))   # klukken fra poolen
# lydene til billedet
def pen(i0,i1,takt=11.):      # kuglepen mod papir
    d=(i1-i0)/FPS; n=int(SR*d); t=np.arange(n)/SR; e=np.clip(np.abs(np.sin(np.pi*takt*t+.7*np.sin(2*np.pi*2.3*t)))**.7+.12*rng.normal(size=n//480+1).repeat(480)[:n],0,1.2); e=flt(e,'lowpass',90,1)
    return (flt(rng.normal(size=n),'bandpass',[1900,6400])*.8+flt(rng.normal(size=n),'bandpass',[380,900])*.5)*e*np.minimum(1,np.minimum(t/.01,(d-t)/.02))
ind('lyd',fr(2),pen(2,19),.125,-.15); ind('lyd',fr(21),pen(21,39),.125,.05); ind('lyd',fr(482),pen(482,499),.11,-.1); ind('lyd',fr(500),pen(500,510),.11,0); ind('lyd',fr(513),pen(513,529,3.1),.15,-.1)
for i,f,g in((57,820,.34),(224,1000,.4),(406,1100,.4)): ind('lyd',fr(i),tryk(f),g)
ind('lyd',fr(56),sus(1.15,500,4300,.38),.15); ind('lyd',fr(446),sus(1.2,3800,520,.45),.14); ind('lyd',fr(479),stoej(.16,90,700,38),.5)
ind('lyd',fr(116),sus(1.35,260,1900,.5),.13); ind('lyd',fr(176),sus(.95,260,1500,.5),.08); ind('lyd',fr(281),sus(1.6,220,3000,.56),.20); ind('lyd',fr(336),sus(1.35,240,2300,.42),.16); ind('lyd',fr(408),sus(1.75,240,2800,.68),.18)
n=int(SR*1.5); q=np.arange(n)/SR; ind('lyd',fr(226),(np.sin(2*np.pi*hz(74)*q)+.5*np.sin(2*np.pi*hz(81)*q)+.3*np.sin(2*np.pi*hz(86)*q))*np.sin(np.pi*np.minimum(1,q/1.5))**1.5,.045)
for k,g in(('pan',.72),('komp',1.45),('bas',.74),('slag',1.3),('flade',2.5),('hav',2.6),('lyd',1.9)): bus[k]*=g
# rum
M=N+SR*4; n=int(SR*2.1); t=np.arange(n)/SR; ir=flt(rng.normal(size=(n,2)),'bandpass',[180,6200],1)*np.exp(-t*3.1)[:,None]; ir[:int(.016*SR)]=0; ir/=np.sqrt((ir**2).sum(0))
send=bus['pan']*.55+bus['komp']*.45+bus['flade']*.5+bus['lyd']*.35+flt(bus['slag'],'highpass',500)*.25
vaad=np.stack([fftconvolve(send[:,c],ir[:,c])[:M] for c in(0,1)],1)
du=np.ones(M)
for T in range(1,10):
    for s in(0,2): a=int(b(T,s)*SR); q=int(.24*SR); du[a:a+q]=np.minimum(du[a:a+q],1-.2*np.exp(-np.arange(q)/SR*12))
mix=(bus['pan']+bus['komp']+bus['flade']+vaad*.36)*du[:,None]+bus['bas']+bus['slag']+bus['hav']+bus['lyd']
mix=flt(mix,'highpass',34)[:N]; t=np.arange(N)/SR; mix*=np.minimum(1,t/.008)[:,None]*np.clip((DUR-t)/.75,0,1)[:,None]**1.2
if __name__=='__main__':
    for k in bus: print(k,round(20*np.log10(np.sqrt((bus[k][:N]**2).mean())+1e-9),1),end='  ')
    print(); 
    for T in range(11): a,c=int(b(T)*SR),int(min(DUR,b(T+1))*SR); print(T,round(20*np.log10(np.sqrt((mix[a:c]**2).mean())+1e-9),1),end=' | ')
    sf.write('raa.wav',(mix/np.abs(mix).max()*.9).astype(np.float32),SR,subtype='FLOAT')
