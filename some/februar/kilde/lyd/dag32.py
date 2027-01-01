# Musik og lyde til "Dage uden ny hjemmeside": ventemusik i telefonen, til nogen ringer op. Alt er lavet her fra bunden.
import sys; sys.path.insert(0,'/home/claude/w/lyd6')
from grund import *
B=.4; SLUT=14.8; OP=11.6; S=Spor(SLUT); V=Spor(SLUT)
def pan(m,d,v=.7):
    t=tid(d+.10); f=hz(m); vib=1+.006*np.sin(2*np.pi*5.0*t)*np.clip((t-.15)/.25,0,1); p=2*np.pi*np.cumsum(f*vib)/SR; l=flt(rng.normal(size=len(t)),'bandpass',[max(200,f*.8),min(9000,f*2.4)]); return (np.sin(p)+.16*np.sin(2*p)+.10*np.sin(3*p)+.20*l*(.35+np.exp(-t*26)))*np.minimum(1,t/.03)*np.where(t>d,np.exp(-(t-d)*40),1)*v*.42
def elk(m,v=.5,d=1.6): t=tid(d); f=hz(m); return (np.sin(2*np.pi*f*t+1.1*np.exp(-t*5)*np.sin(2*np.pi*f*2*t))+.08*np.sin(2*np.pi*f*9*t)*np.exp(-t*30))*np.exp(-t*2.3)*np.minimum(1,t/.003)*v*.34
def rim(v=1.): t=tid(.07); return (np.sin(2*np.pi*1650*t)*np.exp(-t*95)+.5*np.sin(2*np.pi*820*t)*np.exp(-t*80)+.3*flt(rng.normal(size=len(t)),'bandpass',[900,5000])*np.exp(-t*190))*v
AK=[(36,[64,67,71,74]),(33,[64,67,69,72]),(38,[65,69,72,76]),(31,[65,69,71,77]),(40,[62,67,71,74]),(33,[61,67,69,76]),(38,[65,69,72,77]),(31,[65,67,71,74])]
for k in range(8):
    a=k*4*B; b,ns=AK[k]
    if a>=OP: break
    for q,l in((0,1.3),(1.5,.4),(2,1.3),(3.5,.4)): V.ind('bas',a+q*B,bas(b+12 if q in(0,1.5) else b+19-12*(b>38),l*B,.75))
    for q in(0,1,2.5,3.5) if k%2==0 else(.5,1.5,2,3): 
        for j,m in enumerate(ns): V.ind('gt',a+q*B+.010*j,guitar(m-12 if m>72 else m,.42,.7),.55,-.1)
    for q in range(8): V.ind('sk',a+q*B/2,maraca(.30 if q%2==0 else .18))
    for q in(0,1.5,3) if k%2==0 else(1,2.5): V.ind('sk',a+q*B,rim(.34))
    V.ind('ep',a,elk(ns[2],.5)); V.ind('ep',a+.02,elk(ns[3],.45))
MEL=[(0,79,1.5),(1.5,76,.5),(2,74,1),(3,76,1),(4,72,2.6),(7,74,.5),(7.5,76,.5),(8,77,1.5),(9.5,76,.5),(10,74,1),(11,72,1),(12,74,2.6),(15,76,.5),(15.5,77,.5),(16,79,1.5),(17.5,83,.5),(18,81,1),(19,79,1),(20,76,1.5),(21.5,77,.5),(22,79,1.6),(24,81,1.5),(25.5,79,.5),(26,77,1),(27,76,1)]
for q,m,l in MEL:
    if q*B<OP-.3: V.ind('fl',q*B,pan(m,l*B*.92,.62)); V.ind('fl',q*B+.005,pan(m-(4 if m in(79,76,83) else 3),l*B*.9,.26))
# gennem telefonen: smalt, let forvraenget og i mono, med lidt sus paa linjen
n=V.n+SR*5; m=sum(x.mean(1) for x in V.b.values()); m=m/np.abs(m).max(); m=flt(flt(m,'highpass',380,3),'lowpass',3100,3); m=np.tanh(m*2.1)*.5; t=np.arange(len(m))/SR; m*=1-.10*(np.sin(2*np.pi*.37*t)>.985); m+=flt(rng.normal(size=len(m)),'bandpass',[400,3000])*.006; i=int(OP*SR); m[i-900:i]*=np.linspace(1,0,900); m[i:]=0
S.ind('tlf',0,m,1.55)
# --- lyde: ny dag paa skiltet, sedlen flyttes, blade vendes
def riv(v=1.,d=.13): t=tid(d); return flt(rng.normal(size=len(t))*(rng.random(len(t))<.25),'bandpass',[1800,9000])*np.sin(np.pi*t/d)**.7*v*2.2
def klask(v=1.): t=tid(.12); return (flt(rng.normal(size=len(t)),'bandpass',[700,4200])*np.exp(-t*70)+.7*np.sin(2*np.pi*150*t)*np.exp(-t*48))*v
def blad(v=1.): t=tid(.17); return flt(rng.normal(size=len(t)),'bandpass',[500,5200])*(np.sin(np.pi*t/.17)**2+.8*np.exp(-((t-.14)/.008)**2))*v
def flap(v=1.): t=tid(.09); return (np.sin(2*np.pi*700*t)*np.exp(-t*90)+flt(rng.normal(size=len(t)),'bandpass',[1200,7000])*np.exp(-t*120)+.6*np.sin(2*np.pi*240*t)*np.exp(-t*60))*v
def hvin(d=.25,f0=1500,f1=2300,v=1.): t=tid(d); f=f0+(f1-f0)*np.sin(np.pi*t/d); p=2*np.pi*np.cumsum(f*(1+.02*flt(rng.normal(size=len(t)),'lowpass',60)*8))/SR; return (np.sin(p)+.4*np.sin(2*p))*np.sin(np.pi*t/d)**.6*v*.12+flt(rng.normal(size=len(t)),'bandpass',[1800,6000])*np.sin(np.pi*t/d)*v*.05
HV=[(1.2,0,0),(2.0,0,0),(2.8,0,0),(3.6,0,0),(4.4,1,0),(5.6,0,1),(6.4,1,1),(7.2,3,1),(8.0,4,1),(8.8,2,1),(9.6,1,1)]
for a,bl,x in HV:
    S.ind('fx',a-.06,riv(.42),1,.25); S.ind('fx',a+.235,klask(.62),1,.2)
    for j in range(3 if x else 2): S.ind('fx',a+.03+j*.055,flap(.34),1,-.2)
    for j in range(bl): S.ind('fx',a-.30+j*.21/bl,blad(.50 if bl<2 else .40),1,-.3+.2*j)
S.ind('fx',0.02,klask(.55),1,.2)
S.ind('fx',5.86,klak(.34,310),1,.1); S.ind('fx',5.90,klokke(91,.16,.5),.6,.1)      # koppen, der saetter ring
S.ind('fx',7.42,riv(.7,.22),1,.1)                                                  # tape
S.ind('fx',10.16,hvin(.16,1700,2500,.8)); S.ind('fx',10.54,klask(.95),1,-.1); S.ind('fx',10.56,tromme(120,.3,.35))
S.ind('fx',11.2,stig(.42,300,6500,.55))
# --- nogen ringer: fuldt band
S.ind('fx',OP,brag(110,38,1.0,1.)*.8); S.ind('fx',OP,baekken(1.8,.26))
for a,d in((OP+.02,.16),(OP+.20,.16),(OP+.40,.20)): S.ind('fx',a,hvin(d,1500,2300,1.),1,-.2)
FB=[(0,36,[64,67,72,76]),(2,41,[65,69,72,77]),(4,43,[67,71,74,79]),(6,36,[64,67,72,79])]
for q,b,ns in FB:
    a=OP+q*B
    for h in(0,.75,1.5): S.ind('bas',a+h*B,bas(b,.55*B,.95))
    S.ind('kick',a,brag(120,45,.35,.9)*.75); S.ind('kick',a+1.5*B,brag(120,45,.3,.8)*.5); S.ind('klap',a+B,bliktromme(.75)); S.ind('klap',a+B+.012,bliktromme(.4),1,.4)
    for h in range(4): S.ind('hat',a+h*B/2,hat(.16 if h%2 else .10),1,.3)
    for j,m in enumerate(ns): S.ind('mess',a,mess(m,.50*B,.50,1.1),.62,-.4+.27*j); S.ind('mess',a+1.5*B,mess(m,.34*B,.44,1.1),.55,-.4+.27*j); S.ind('gt',a+B*.5+.008*j,guitar(m,.5,.5),.5,.3)
for j,m in enumerate((72,76,79,84)): S.ind('mess',OP+8*B-.4,mess(m,.02,.0),0)
for q in(0,.5,1,1.5): 
    for u in range(5): S.ind('ring',12.62+q*.0+u*.05+ (0 if q==0 else 0)*0,klokke(88,.0,.2),0)
for a in(12.62,13.42):                                                              # telefonen ringer
    for u in range(9): S.ind('ring',a+u*.048,klokke(88 if u%2 else 92,.34,.5),.55,.25)
S.ind('fx',12.60,klask(.7)); S.ind('fx',12.60,tromme(140,.3,.5))
gem(S,'/home/claude/w/feb/dag32/lyd.wav',-14.6,.9,.10,5200,toer=('tlf','kick','bas'))
