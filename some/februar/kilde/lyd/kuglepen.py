# Musik og lyde til "Hvad koster falaflen?": tarantel med mandolin, klarinet og tamburin, 6/8 ved 133 slag. Alt er lavet her fra bunden.
import sys; sys.path.insert(0,'/home/claude/w/lyd6')
from grund import *
b=.45; O=b/3; SLUT=14.4; S=Spor(SLUT)
def mandolin(m,d,v=.7):
    """to strenge ved siden af hinanden; lange toner spilles med tremolo"""
    n=int(SR*(d+.35)); y=np.zeros((n,2)); k=max(1,int(round(d/.075))) if d>.20 else 1
    for j in range(k):
        g=(.95 if j==0 else .55+.25*(j%2==0))*rng.uniform(.9,1.05)
        for dt,p in((-.05,-.35),(.05,.35)):
            x=guitar(m+dt,min(1,.75*g+.2),.55)*np.exp(-tid(.55)*5.5)*g; i=int((j*.075+rng.uniform(0,.004))*SR); q=min(len(x),n-i)
            if q>0: y[i:i+q]+=np.stack([x*(1-p)/2,x*(1+p)/2],1)[:q]
    return flt(y,'highpass',240)*v*1.25
def tamb(v=1.,ryst=False):
    t=tid(.20 if not ryst else .10); x=flt(rng.normal(size=len(t)),'highpass',6200)*np.exp(-t*(24 if not ryst else 46)); x+=sum(np.sin(2*np.pi*f*t+rng.uniform(0,6))*np.exp(-t*(20+i*4)) for i,f in enumerate((6900,7850,9100,10400)))*.10
    if not ryst: x+=.8*np.sin(2*np.pi*230*t)*np.exp(-t*34)+.35*flt(rng.normal(size=len(t)),'bandpass',[300,2200])*np.exp(-t*60)
    return x*v
def krads(d,v=1.,ved=9.):   # kuglepen paa papir
    t=tid(d); x=flt(rng.normal(size=len(t)),'bandpass',[1700,7200],1); e=.35+.65*np.abs(np.sin(np.pi*ved*t))**.7; return x*e*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.02)*v*.55+flt(rng.normal(size=len(t)),'bandpass',[240,700],1)*e*v*.20*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.02)
def bank(v=1.): t=tid(.10); return (np.sin(2*np.pi*640*t)*np.exp(-t*75)+.6*np.sin(2*np.pi*1500*t)*np.exp(-t*120)+.4*flt(rng.normal(size=len(t)),'bandpass',[900,5000])*np.exp(-t*170))*v
def papir(v=1.,d=.22): t=tid(d); return flt(rng.normal(size=len(t)),'bandpass',[600,6000])*(np.sin(np.pi*t/d)**2*.5+np.exp(-((t-.02)/.010)**2))*v
MEL=[[(76,0,2),(77,2,1),(76,3,1),(74,4,1),(72,5,1)],[(71,0,2),(72,2,1),(74,3,3)],[(74,0,2),(76,2,1),(74,3,1),(72,4,1),(71,5,1)],[(69,0,3),(76,3,3)],
     [(81,0,2),(83,2,1),(81,3,1),(79,4,1),(77,5,1)],[(76,0,2),(77,2,1),(79,3,3)],[(77,0,1),(76,1,1),(74,2,1),(71,3,1),(74,4,1),(76,5,1)],[(69,0,3)],
     [(73,0,2),(74,2,1),(76,3,1),(78,4,1),(76,5,1)],[(81,0,3),(80,3,2),(78,5,1)],[(76,0,1),(78,1,1),(76,2,1),(74,3,1),(73,4,1),(71,5,1)],[(73,0,3),(76,3,3)],
     [(81,0,2),(83,2,1),(85,3,3)],[(83,0,1),(81,1,1),(80,2,1),(78,3,1),(80,4,1),(83,5,1)],[(81,0,2),(76,2,1),(81,3,2),(76,5,1)],[(81,0,1),(81,3,2.6)]]
AK=[(45,(57,60,64)),(40,(56,59,64)),(38,(57,62,65)),(45,(57,60,64)),(41,(57,60,65)),(36,(55,60,64)),(38,(56,59,62)),(45,(57,60,64)),(45,(57,61,64)),(38,(57,62,66)),(40,(56,59,64)),(45,(57,61,64)),(45,(57,61,64)),(40,(56,59,64)),(45,(57,61,64)),(45,(57,61,64))]
NED={3:-4,4:-3,8:-3}
for k in range(16):
    a=k*2*b; r0,ak=AK[k]; stille=(k==4)     # pennen leder efter plads
    for m,s,l in MEL[k]:
        S.ind('man',a+s*O,mandolin(m,l*O*.96,.86 if k<15 else .95))
        if k>=8 or k in(4,5,6): S.ind('klar',a+s*O,klarinet(m-(3 if k<8 else (4 if m in(73,80,85,76) else 3)),l*O*.90,.44),1,-.3)
    for s in(0,3):
        if k==15 and s==3: break
        rod=r0 if s==0 else r0+(7 if r0<43 else -5); S.ind('bas',a+s*O,bas(rod,.30,.95)); S.ind('bas',a+s*O,pizz(rod,.55))
    for s in(1,2,4,5) if not stille else(2,5):
        if k==15 and s>2: break
        for j,m in enumerate(ak): S.ind('git',a+s*O+.006*j,guitar(m,.5,.28)*np.exp(-tid(.28)*9),.52,.28)
    for s in range(6):
        if k==15 and s>3: break
        S.ind('tamb',a+s*O,tamb(.30 if s in(0,3) else .0) if s in(0,3) else tamb(.16 if s in(2,5) else .11,True),1,-.25)
    if k>=8 and k<15:
        for s in(0,3): S.ind('stor',a+s*O,tromme(74,.4,.55)); S.ind('klap',a+s*O+1.0*O*0+3*O*0,0*tid(.01))
        S.ind('klap',a+3*O,bliktromme(.34)); S.ind('klap',a+3*O+.011,bliktromme(.22),1,.4)
S.ind('man',15*2*b,mandolin(73,.10,.6)); S.ind('man',15*2*b+3*O,mandolin(73,.40,.6)); S.ind('man',15*2*b+3*O,mandolin(76,.40,.6)); S.ind('fx',15*2*b+3*O,tamb(.6)); S.ind('bas',15*2*b+3*O,bas(45,.4,1.)); S.ind('fx',15*2*b+3*O,tromme(74,.5,.7))
# --- lyde
TID=dict(k1=(1.0,1.5),t1=(1.7,2.7),k2=(3.0,3.5),t2=(3.7,4.7),k3=(5.0,5.5),t3=(5.7,6.7),k4=(7.0,7.6),t4=(9.0,10.0),p4=(10.2,11.1))
for n,(x,y) in TID.items(): S.ind('fx',x*b,krads((y-x)*b,.62 if n[0]=='k' else .46,14 if n[0]=='k' else 7),1,.15)
for q in(7.85,8.15,8.45): S.ind('fx',q*b,bank(.36),1,.1)
S.ind('fx',7.9*b,stig(.42,300,2600,.25)); S.ind('fx',11.3*b,krads(.26,.5,10),1,-.2); S.ind('fx',11.25*b,stig(.55,300,4200,.32)[::-1])
for q in(12.0,15.2): S.ind('fx',q*b,papir(.55)); S.ind('fx',q*b+.02,klak(.30,210))
S.ind('fx',15.1*b,stig(.50,250,3600,.40)); S.ind('fx',15.75*b,tromme(110,.3,.4))
S.ind('fx',16.2*b,plop(.9,520),1,.4); S.ind('fx',16.2*b+.05,klokke(88,.30,.5),.6,.4); S.ind('fx',18.0*b,plop(.9,400),1,-.4); S.ind('fx',18.0*b+.05,klokke(83,.30,.5),.6,-.4)
S.ind('fx',18.9*b,stig(.40,400,5000,.28)); S.ind('fx',19.4*b,tik(.5,1500))
for j,(q,m) in enumerate(((20,88),(21.6,90),(23.2,93))): S.ind('fx',q*b,klokke(m,.42,.9),.62); S.ind('fx',q*b,klak(.30,420)); S.ind('fx',q*b+.03,klokke(m+7,.22,.7),.5,.3)
S.ind('fx',24.7*b,stig(.30,300,5000,.5)); S.ind('fx',25.0*b+.22,papir(.8)); S.ind('fx',25.0*b+.22,tromme(90,.5,.7))
for q,f in((26.0,420),(26.5,520),(27.0,460),(27.5,620)): S.ind('fx',q*b,plop(.5 if f<600 else .8,f),.8)
gem(S,'/home/claude/w/feb/kuglepen/lyd.wav',-14.6,1.0,.13,5600,toer=('bas','stor'))
