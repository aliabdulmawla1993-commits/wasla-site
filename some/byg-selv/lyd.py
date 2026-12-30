import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=44100;D=23.5;N=int(SR*D);M=np.zeros((N+SR*2,2));rng=np.random.default_rng(4);b=.5
def put(x,t,v=1,p=0):
  i=int(t*SR);n=min(len(x),len(M)-i);M[i:i+n,0]+=x[:n]*v*(1-max(p,0));M[i:i+n,1]+=x[:n]*v*(1+min(p,0))
T=lambda d:np.arange(int(SR*d))/SR
f=lambda x,lo,hi:sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def banjo(m,d=.9):
  fr=440*2**((m-69)/12);p=int(SR/fr);buf=rng.uniform(-1,1,p);n=int(SR*d);o=np.zeros(n)
  o[:p]=buf
  for i in range(p,n,p):
    q=o[i-p:i];r=.5*(q+np.roll(q,1))*.988;o[i:i+p]=r[:min(p,n-i)]
  o=o-.55*np.roll(o,3);return o*np.exp(-T(d)[:n]*2.6)
def stomp():t=T(.3);return np.sin(2*np.pi*(52*t+22*(1-np.exp(-t*28))/28*4))*np.exp(-t*13)+f(rng.normal(size=len(t)),150,700)*np.exp(-t*45)*.5
def hammer():t=T(.35);return sum(a*np.sin(2*np.pi*q*t)*np.exp(-t*k) for q,a,k in[(2310,.5,22),(3725,.35,30),(5480,.25,42),(910,.4,50)])+f(rng.normal(size=len(t)),900,5000)*np.exp(-t*90)*.9
def sav(d,up):t=T(d);e=np.sin(np.pi*t/d)**.7;return f(rng.normal(size=len(t)),*((1700,5200) if up else (1100,3600)))*e*(.6+.4*np.sign(np.sin(2*np.pi*95*t)))
def klap():t=T(.12);return f(rng.normal(size=len(t)),500,2400)*np.exp(-t*60)
def bas(m,d=.42):t=T(d);fr=440*2**((m-69)/12);return (np.sin(2*np.pi*fr*t)+.4*np.sin(4*np.pi*fr*t))*np.exp(-t*5)*np.minimum(1,t*300)
ch={'G':[55,59,62,67,71],'C':[55,60,64,67,72],'D':[54,57,62,66,69],'E':[52,59,64,67,71]};ro={'G':43,'C':36,'D':38,'E':40}
seq=['G','G','C','G','E','C','D','D','G','C']
for bar,c in enumerate(seq):
  t0=bar*2;k=ch[c]
  if bar>=1 or 1:
    for i,s in enumerate([3,1,4,2,3,0,4,2,3,1,4,2,0,2,4,3]):
      if bar==0 and i<0: continue
      put(banjo(k[s]+12),t0+i*.125+(.018 if i%2 else 0),.30*(1.15 if i%4==0 else .8),[-.3,.3][i%2])
  for q in range(4):
    if q%2==0: put(stomp(),t0+q*b,.9)
    if bar>0 or q==3: 
      if q%2==1: put(hammer(),t0+q*b,.26,.15);put(klap(),t0+q*b,.5,-.2)
    put(bas(ro[c]+(7 if q%2 else 0)),t0+q*b,.42)
  if bar>=2:
    for i in range(4): put(sav(.2,i%2),t0+i*b+.25,.10,.4)
# slut
for m in [43,55,59,62,67,71,79]: put(banjo(m+(12 if m>50 else 0),2.6),20,.30)
put(stomp(),20,1);put(hammer(),20,.35)
for t in [20.5,20.75,21]: put(hammer(),t,.3 if t<21 else .42);put(stomp(),t,.6)
for i,m in enumerate([79,83,86,91]): put(banjo(m,1.6),21.5+i*.125,.22)
x=M[:N];x=np.tanh(x*1.05);fo=np.ones(N);n=int(.9*SR);fo[-n:]=np.linspace(1,0,n)**1.5;x*=fo[:,None];x/=np.abs(x).max()/.89
wavfile.write('lyd.wav',SR,(x*32767).astype('int16'))
