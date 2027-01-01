# Musik og lyde til "I år slår vi på dårlige hjemmesider": kazoo-march med gryder og tuba, 120 slag. Alt er lavet her fra bunden.
import sys; sys.path.insert(0,'/home/claude/w/lyd6')
from grund import *
B=.5; SLUT=14.5; S=Spor(SLUT); SLAG=[1.5,3.5,5.5,7.5,9.0]
def kazoo(m,d,v=.7,fra=None,st=3):
    t=tid(d+.05); n=len(t); y=np.zeros((n,2))
    for k in range(st):
        dm=rng.uniform(-.22,.22); g=(fra if fra is not None else m-.9); p=m+dm+(g-m)*np.exp(-t/(d*.42 if fra is not None else .028))+.18*np.sin(2*np.pi*(5.6+k*.4)*t+k)*np.clip((t-.10)/.15,0,1); f=hz(p); ph=np.cumsum(f)/SR+rng.random()
        s=2*(ph%1)-1+.7*np.sign(np.sin(2*np.pi*ph)); r=flt(rng.normal(size=n),'bandpass',[1400,5200])*(np.sin(2*np.pi*ph)>.25)*.55; x=np.tanh(1.8*(s+r))
        x=flt(x,'bandpass',[620,1500],1)*1.0+flt(x,'bandpass',[2000,3600],1)*.62+flt(x,'bandpass',[300,620],1)*.35; pa=(k-(st-1)/2)*.55; y+=np.stack([x*(1-pa)/2,x*(1+pa)/2],1)
    return y*(np.minimum(1,t/.012)*np.where(t>d-.02,np.exp(-(t-d+.02)*60),1))[:,None]*v*.34
def traesmaek(v=1.):
    t=tid(.5); return (np.sin(2*np.pi*190*t)*np.exp(-t*26)+.8*np.sin(2*np.pi*415*t)*np.exp(-t*42)+.5*np.sin(2*np.pi*905*t)*np.exp(-t*70)+1.3*flt(rng.normal(size=len(t)),'bandpass',[700,7000])*np.exp(-t*95)+.5*flt(rng.normal(size=len(t))*(rng.random(len(t))<.02)*5,'bandpass',[1500,8000])*np.exp(-t*14))*v
def gryde(f,v=1.): t=tid(.45); return sum(a*np.sin(2*np.pi*f*q*t)*np.exp(-t*k) for q,a,k in((1,1,12),(1.52,.7,15),(2.31,.5,19),(3.9,.35,28),(5.3,.2,40)))*v*.4+flt(rng.normal(size=len(t)),'highpass',3500)*np.exp(-t*160)*v*.35
def hej(v=1.,d=.34,glid=0.):
    t=tid(d); n=len(t); y=np.zeros((n,2)); u=t/d
    for k in range(11):
        f=rng.uniform(290,430)*(1+.10*np.sin(np.pi*u)+glid*u); ph=np.cumsum(f)/SR+rng.random(); s=(2*(ph%1)-1)+.25*rng.normal(size=n); f1,f2=L(560,380,.5),L(1900,2400,.5); x=flt(s,'bandpass',[450,720],1)+.75*flt(s,'bandpass',[1750,2500],1)+.25*flt(s,'bandpass',[2900,3700],1); o=int(rng.uniform(0,.03)*SR); x=np.concatenate([np.zeros(o),x])[:n]; p=rng.uniform(-.9,.9); y+=np.stack([x*(1-p)/2,x*(1+p)/2],1)
    return y*(np.minimum(1,t/.03)*np.minimum(1,(d-t)/.10))[:,None]*v*.16
L=lambda a,b,u:a+(b-a)*u
def mjav(v=1.,d=.62):
    t=tid(d); u=t/d; f=470+330*np.sin(np.pi*np.clip(u*1.15,0,1))**.8-90*u; ph=2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*7*t)))/SR; x=np.zeros(len(t)); F1=L(380,980,np.sin(np.pi*np.clip(u*1.2,0,1)))-250*np.clip((u-.6)/.4,0,1); F2=L(2500,1500,np.clip(u*1.8,0,1))-500*np.clip((u-.6)/.4,0,1)
    for h in range(1,14): q=f*h; x+=np.sin(ph*h)*(np.exp(-((q-F1)/260)**2)+.55*np.exp(-((q-F2)/380)**2)+.10*np.exp(-((q-3600)/600)**2))
    return (x+flt(rng.normal(size=len(t)),'bandpass',[1500,5000])*.05)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.16)*v*.42
def floejte(d,f0,f1,v=1.): t=tid(d); f=f0*(f1/f0)**((t/d)**1.25); p=2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*9*t)))/SR; return (np.sin(p)+.12*np.sin(2*p)+.05*flt(rng.normal(size=len(t)),'bandpass',[1500,6000]))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.03)*v*.28
# --- fire takter: tre slag melodi, og BANG på det fjerde
TAKT=[([(0,67,.5),(.5,67,.25),(.75,69,.25),(1,71,.5),(1.5,74,.5),(2,79,.85)],43,(55,59,62)),([(0,69,.5),(.5,69,.25),(.75,71,.25),(1,72,.5),(1.5,76,.5),(2,78,.85)],38,(54,57,62)),
      ([(0,71,.5),(.5,71,.25),(.75,72,.25),(1,74,.5),(1.5,79,.5),(2,83,.85)],40,(55,59,64)),([(0,84,.5),(.5,83,.25),(.75,81,.25),(1,79,.5),(1.5,76,.5),(2,74,.85)],36,(55,60,64))]
for k,(mel,b,ak) in enumerate(TAKT):
    a=k*2.0
    for q,m,l in mel: S.ind('kaz',a+q*B,kazoo(m,l*B*.94,.80)); S.ind('kaz',a+q*B,kazoo(m-12,l*B*.94,.34,st=2))
    for q,m in((0,b),(1,b+(7 if b<40 else -5)),(2,b)): S.ind('tuba',a+q*B,tuba(m,.30,.95))
    for q in(.5,1.5,2.5): 
        for m in ak: S.ind('ump',a+q*B,kazoo(m+12,.13,.16,st=1))
    for q in(0,1,2): S.ind('tromme',a+q*B,tromme(68,.45,.95)); S.ind('tromme',a+q*B,brag(92,48,.3,.8)*.45)
    for q,v in((0,.5),(.5,.34),(.75,.22),(1,.6),(1.5,.34),(1.75,.22),(2,.55),(2.25,.20),(2.5,.36),(2.75,.24)): S.ind('snare',a+q*B,bliktromme(v*.85),1,.12)
    for q,f in((.5,1180),(1.5,930),(2.5,1180)): S.ind('gryde',a+q*B,gryde(f,.20),1,-.45 if q==1.5 else .45)
for i,a in enumerate(SLAG[:4]):
    S.ind('fx',a-.17,stig(.17,400,5200,.55),1,.5 if i%2==0 else -.5); S.ind('fx',a,traesmaek(.95),1,.12 if i%2==0 else -.12); S.ind('fx',a,tromme(95,.5,.8)); S.ind('hej',a+.02,hej(.9)); S.ind('fx',a+.10,rasl(.35,9,.16)); S.ind('fx',a+.21,klak(.42,230))
    for m in(43,31): S.ind('tuba',a,tuba(m if i!=1 else m-5,.16,.7))
# --- trommehvirvel og glidefløjte op til det store slag
n=46
for j in range(n): a=7.72+(8.96-7.72)*(j/n)**.93; S.ind('snare',a,bliktromme((.10+.55*(j/n)**1.6)*rng.uniform(.8,1.)),1,.12)
S.ind('fx',7.75,floejte(1.10,420,1900,.62)); S.ind('kaz',7.75,kazoo(86,1.12,.55,fra=62)); S.ind('hej',7.9,hej(.55,1.0,.55)); S.ind('fx',8.78,stig(.22,300,7500,.8))
O=9.0
S.ind('fx',O,traesmaek(1.25)); S.ind('fx',O,brag(120,34,1.3,1.2)); S.ind('fx',O,baekken(2.4,.42,4200)); S.ind('fx',O+.04,rasl(1.5,80,.34)); S.ind('hej',O+.10,hej(1.15,.75)); S.ind('hej',O+1.3,hej(.7,.4))
for j in range(6): S.ind('fx',O+.16+j*.13,klak(.22,160+50*j),1,rng.uniform(-.8,.8))
# --- sejrsmarch
SEJR=[(0,79,.75),(.75,79,.25),(1,83,.5),(1.5,79,.5),(2,86,1),(3,83,.5),(3.5,86,.5),(4,91,.95)]
for q,m,l in SEJR:
    a=O+q*B; S.ind('kaz',a,kazoo(m,l*B*.94,.86)); S.ind('kaz',a,kazoo(m-5 if m in(79,91) else m-4,l*B*.94,.44,st=2)); S.ind('kaz',a,kazoo(m-12,l*B*.94,.34,st=2))
E0=11.5
SLUTM=[(0,88,.5),(.5,86,.25),(.75,84,.25),(1,83,.5),(1.5,81,.5),(2,79,.5),(2.5,83,.5),(3,86,.9),(4,79,.28),(4.5,79,.28),(5,79,.5)]
for q,m,l in SLUTM:
    a=E0+q*B; S.ind('kaz',a,kazoo(m,l*B*.94,.82)); S.ind('kaz',a,kazoo(m-(3 if m in(86,88,81) else 4),l*B*.94,.40,st=2))
for q in range(11):
    a=O+q*B
    if q<=9: S.ind('tuba',a,tuba((43,50,43,50,38,45,38,45,43,43)[q] if q<8 else 43,.30,1.)); S.ind('tromme',a,tromme(68,.45,.95)); S.ind('tromme',a,brag(92,48,.3,.8)*.45)
    if q<=8:
        for h,v in((0,.5),(.5,.42),(.75,.28)): S.ind('snare',a+h*B,bliktromme(v*.85),1,.12)
        S.ind('gryde',a+.5*B,gryde(1180 if q%2 else 930,.24),1,.45 if q%2 else -.45)
S.ind('fx',E0-.10,stig(.16,500,6000,.5)); S.ind('fx',E0+.02,tromme(90,.5,.6)); S.ind('fx',12.02,traesmaek(.55)); S.ind('fx',14.0,traesmaek(.7)); S.ind('fx',14.0,baekken(.5,.22))
S.ind('kat',10.12,mjav(.95),1,.05); S.ind('kat',12.78,mjav(.55,.5),1,.45)
gem(S,'/home/claude/w/feb/tonde/lyd.wav',-14.6,.8,.11,5600,toer=('tromme','tuba'))
