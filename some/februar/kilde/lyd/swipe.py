# Musik og lyde til "Dating for hjemmesider". Slow jam med saxofon, halv fart ved 58,7 slag. Alt er lavet her fra bunden.
import sys; sys.path.insert(0,'/home/claude/w/lyd6')
from grund import *
T=60/88*3; B=T/4; SLUT=8.5*T; S=Spor(SLUT)
def rho(m,d=2.6,v=.6):
    t=tid(d); f=hz(m); i=(1.5*np.exp(-t*3.2)+.25)*v; x=np.sin(2*np.pi*f*t+i*np.sin(2*np.pi*f*t))+.10*v*np.sin(2*np.pi*f*14*t)*np.exp(-t*22)+.25*np.sin(2*np.pi*f*2*t)*np.exp(-t*4)
    y=x*np.exp(-t*1.15)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.2)*v*.30; tr=.24*np.sin(2*np.pi*5.1*t); return np.stack([y*(1+tr),y*(1-tr)],1)
def sax(noter,v=.8):
    """noter: (start, tone, laengde) i sekunder, bundet sammen med smaa slid"""
    a=noter[0][0]; z=noter[-1][0]+noter[-1][2]+.25; t=tid(z-a); n=len(t); p=np.zeros(n); e=np.zeros(n)
    for k,(s,m,d) in enumerate(noter):
        i=int((s-a)*SR); j=min(n,i+int(d*SR)); u=np.arange(j-i)/SR; fra=noter[k-1][1] if k and s-(noter[k-1][0]+noter[k-1][2])<.03 else m-1.3
        p[i:]=m; w=min(j-i,int(.075*SR)); p[i:i+w]=fra+(m-fra)*(1-(1-np.linspace(0,1,w))**2.2)
        vib=.22*np.sin(2*np.pi*5.2*u)*np.clip((u-.20)/.35,0,1); p[i:j]+=vib; e[i:j]=np.maximum(e[i:j],np.minimum(1,u/.035)*(.80+.20*np.sin(np.pi*np.minimum(1,u/d)))*np.minimum(1,(d+.001-u)/.05))
    e=flt(e,'lowpass',30,1); f=hz(p); ph=2*np.pi*np.cumsum(f)/SR; x=np.zeros(n)
    for h in range(1,17):
        q=f*h; form=1.0*np.exp(-((q-620)/520)**2)+.75*np.exp(-((q-1350)/650)**2)+.34*np.exp(-((q-2700)/900)**2)+.10; x+=np.sin(ph*h+.35*np.sin(ph))*form*(1 if h%2 else .8)/h**.18*(q<11000)
    x=np.tanh(x*.55*(1+.10*np.sin(2*np.pi*31*t))); luft=flt(rng.normal(size=n),'bandpass',[1500,6500])*.075; y=(x+luft)*e*v*.36
    return a,flt(y,'highpass',150)
def knips(v=1.): t=tid(.14); return (flt(rng.normal(size=len(t)),'bandpass',[1500,4200])*np.exp(-t*70)+.8*np.sin(2*np.pi*1850*t)*np.exp(-t*85)+.5*flt(rng.normal(size=len(t)),'bandpass',[700,1600])*np.exp(-np.abs(t-.012)*150))*v
def summer(v=1.):   # NEJ
    t=tid(.30); f=np.where(t<.13,155.6,116.5); ph=np.cumsum(f)/SR; x=np.sign(np.sin(2*np.pi*ph))*.5+(2*(ph%1)-1)*.5; return flt(x,'lowpass',1900)*np.minimum(1,t/.004)*np.minimum(1,(.30-t)/.05)*v*.32
def sus(d=.30,v=1.,op=False): x=stig(d,500,5200,v); return x if op else x[::-1]*np.minimum(1,np.arange(len(x))/600)[:,None]
def vuf(v=1.):
    t=tid(.17); f=330*(1+.9*np.exp(-((t-.035)/.03)**2)); p=2*np.pi*np.cumsum(f)/SR; x=np.tanh(3*(np.sin(p)+.6*np.sin(2*p)+.5*np.sin(3*p)))+.7*flt(rng.normal(size=len(t)),'bandpass',[600,3200]); return flt(x,'bandpass',[300,3600])*np.sin(np.pi*np.minimum(1,t/.17))**.6*v*.5
def smask(v=1.): t=tid(.16); return (flt(rng.normal(size=len(t)),'bandpass',[500,2600])*np.exp(-t*42)+.9*np.sin(2*np.pi*np.cumsum(210*np.exp(-t*9))/SR)*np.exp(-t*26))*v
# --- akkorder, en pr. takt
AK=[(39,[55,58,62,65,70]),(38,[53,57,60,64,69]),(36,[51,55,58,62,67]),(41,[51,55,58,63,67]),(34,[53,57,60,62,69]),(32,[51,55,58,60,67]),(39,[55,58,62,65,70]),(34,[50,53,57,60,65]),(34,[50,53,57,60,65])]
for k,(b,ns) in enumerate(AK):
    a=k*T
    if a>SLUT-.3: break
    for j,m in enumerate(ns): S.ind('rho',a+.018*j,rho(m,2.7,.62)); 
    for j,m in enumerate(ns[1:]): S.ind('rho',a+2.5*B+.012*j,rho(m,1.1,.34))
    S.ind('bas',a,bas(b,1.1*B*1.6,.95)); S.ind('bas',a+1.75*B,bas(b+12,.22*B,.5)); S.ind('bas',a+2.5*B,bas(b+7,.9*B,.7)); S.ind('bas',a+3.5*B,bas(b+(2 if k%2 else -1),.4*B,.55))
    S.ind('kick',a,brag(120,41,.6,1.)*.9); S.ind('kick',a+2.75*B,brag(120,41,.5,.8)*.6); S.ind('knips',a+2*B,knips(1.),1.05,.05); S.ind('klap',a+2*B,bliktromme(.35),.5)
    for h in range(16):
        if h%2==0 or rng.random()<.45: S.ind('hat',a+h*B/4+(.012 if h%2 else 0),hat(.10+.10*(h%4==2)),1,.35)
    if k in(1,3): 
        for q in range(6): S.ind('hat',a+3.5*B+q*B/12,hat(.06+.02*q),1,.35)
    S.ind('skind',a+1*B,maraca(.16),1,-.4); S.ind('skind',a+3*B,maraca(.16),1,-.4)
S.ind('flade',4*T,flade(58,1.4*T,.25,.5,1500),.32); S.ind('flade',4*T,flade(65,1.4*T,.25,.5,1500),.28); S.ind('flade',4*T,flade(69,1.4*T,.25,.5,1500),.24)
# --- saxofonen: korte svar under kortene, solo ved det sidste
for ns in ([(.10*T,74,.12*T),(.22*T,77,.14*T),(.36*T,79,.40*T)],[(1.12*T,76,.12*T),(1.24*T,77,.10*T),(1.34*T,74,.42*T)],[(2.30*T,75,.12*T),(2.42*T,74,.36*T)],[(3.10*T,77,.10*T),(3.20*T,75,.10*T),(3.30*T,74,.10*T),(3.40*T,72,.38*T)],
           [(3.90*T,77,.10*T),(4.0*T,82,.42*T),(4.42*T,81,.12*T),(4.54*T,79,.12*T),(4.66*T,77,.30*T),(4.98*T,79,.12*T),(5.10*T,81,.12*T),(5.22*T,82,.24*T)],[(5.5*T,86,.55*T),(6.05*T,84,.14*T),(6.19*T,82,.28*T)],[(6.62*T,77,.14*T),(6.76*T,79,.14*T),(6.90*T,82,.50*T)],[(7.62*T,81,.12*T),(7.74*T,79,.12*T),(7.86*T,77,.55*T)]):
    a,y=sax(ns,.78); S.ind('sax',a,y,1.,.10)
# --- lyde
for a in(.03,1.18): S.ind('fx',a,smask(.55),1,-.2); S.ind('fx',a+.12,smask(.35),1,-.2)
for a in(.85,1.85,2.85,3.85): S.ind('fx',a*T-.02,summer(.85)); S.ind('fx',a*T+.05,sus(.30,.5))
for j,(q,m) in enumerate(((.12,82),(.46,84),(.80,86),(1.22,89))): S.ind('fx',T+q,klokke(m,.42,.7),.55,(-.4,.4,-.3,.1)[j]); S.ind('fx',T+q,plop(.5,500+90*j),.6)
S.ind('fx',T+.0,tik(.6,1900),.8); S.ind('fx',T+.05,tik(.5,1300),.8)
for q in range(11): S.ind('fx',2*T+.12+q*.145,tik(.20,900 if q<9 else 700),.8,.3)
t=tid(1.5); g=2*np.pi*np.cumsum(620+240*np.sin(2*np.pi*.55*t-1.0)+9*np.sin(2*np.pi*6*t))/SR; S.ind('fx',3*T+.10,np.sin(g)*np.sin(np.pi*t/1.5)**1.2*.11,1,-.2)
for q in(.30,.62,.94,1.26,1.95,2.25): S.ind('fx',4*T+q,tik(.34,4200),1,-.5); S.ind('fx',4*T+q+.035,tik(.26,3300),1,-.5)
S.ind('fx',4*T+1.02,vuf(.42),1,.5); S.ind('fx',4*T+1.26,vuf(.36),1,.5)
for j,m in enumerate((82,86,89)): S.ind('fx',5.32*T-.02+j*.05,klokke(m,.5,1.0),.6)
S.ind('fx',5.32*T+.06,sus(.34,.6,True)); 
for j,m in enumerate((58,62,65,69,70,74,77,81,82,86,89,93)): S.ind('fx',5.5*T-.30+j*.028,spil(m,.42),.7,-.7+j*.12)
S.ind('fx',5.5*T,baekken(2.0,.20)); S.ind('fx',5.5*T,brag(100,36,1.0,1.)*.6); S.ind('fx',5.5*T+.98,plop(.6,560),.7); S.ind('fx',5.5*T+1.05,klokke(89,.4,.9),.5)
S.ind('fx',6.5*T-.10,sus(.4,.55)); S.ind('fx',6.5*T+.64,plop(.7,430),.8)
for a in(1.30,1.42,2.34,2.46): S.ind('fx',6.5*T+a,smask(.42),1,.4)
S.ind('fx',6.5*T+1.52,plop(.6,640),.8,-.3)
gem(S,'/home/claude/w/feb/swipe/lyd.wav',-14.6,1.5,.20,4600,toer=('kick','bas'))
