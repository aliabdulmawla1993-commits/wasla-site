import numpy as np
from scipy.signal import butter,sosfilt,sawtooth,square
from scipy.io import wavfile
SR=44100;T=lambda d:np.arange(int(SR*d))/SR
hz=lambda m:440*2**((m-69)/12)
def fl(x,a,b=None,k='band'):
  return sosfilt(butter(2,[a,b] if k=='band' else a,k,fs=SR,output='sos'),x)
def run(D,fn,navn,slut):
  N=int(SR*D);M=np.zeros((N+SR*3,2))
  def put(x,t,v=1,p=0):
    i=int(t*SR);n=min(len(x),len(M)-i);M[i:i+n,0]+=x[:n]*v*(1-max(p,0));M[i:i+n,1]+=x[:n]*v*(1+min(p,0))
  fn(put,np.random.default_rng(9));x=np.tanh(M[:N]*.9);n=int(slut*SR);f=np.ones(N);f[-n:]=np.linspace(1,0,n)**1.4;x=x*f[:,None];x/=abs(x).max()/.88
  wavfile.write(navn,SR,(x*32767).astype('int16'))
def kick(d=.28,a=50):t=T(d);return np.sin(2*np.pi*(a*t+9*(1-np.exp(-t*32))))*np.exp(-t*11)
def clap(r):t=T(.2);e=sum(np.where(t>=o,np.exp(-(t-o)*70),0) for o in(0,.012,.024))+.4*np.exp(-t*20);return fl(r.normal(size=len(t)),900,3800)*e
def hat(r,d=.05):t=T(d);return fl(r.normal(size=len(t)),7000,k='high')*np.exp(-t*(3/d))
def trin(put,r): # boblende funk, saal-knirk
  b=.5
  def boble(m):t=T(.22);return np.sin(2*np.pi*np.cumsum(hz(m)*(1+.5*np.exp(-t*60)))/SR)*np.exp(-t*16)
  def bas(m,d):t=T(d);return fl(square(2*np.pi*hz(m)*t,.35)+.6*sawtooth(2*np.pi*hz(m)*t),700,k='low')*np.exp(-t*4.5)*np.minimum(1,t*400)
  def stab(ms):t=T(.3);return sum(fl(sawtooth(2*np.pi*hz(m)*t)+sawtooth(2*np.pi*hz(m)*1.007*t),300,3600) for m in ms)*np.exp(-t*12)
  def knirk(u):t=T(.13);f=np.linspace(1500,2500,len(t)) if u else np.linspace(2600,1500,len(t));return np.sin(2*np.pi*np.cumsum(f)/SR+3*np.sin(2*np.pi*190*t))*np.sin(np.pi*t/.13)**2
  # kedelig ventemusik 0-2s
  for i,m in enumerate([72,76,79,76]): put(boble(m-12),i*.5,.18)
  put(np.sin(2*np.pi*90*T(.4))*np.exp(-T(.4)*9),1.9,.2)
  CH=[([57,60,64,67],33),([62,65,69,72],38),([55,59,62,65],31),([60,64,67,71],36)]
  for k in range(19):
    t0=2+k; c,ro=CH[(k//2)%4]
    if k>=18: break
    for q in(0,1): put(kick(),t0+q*b,.95)
    put(clap(r),t0+b,.55)
    for q in range(8): put(hat(r,.09 if q%4==2 else .035),t0+q*.125,.16 if q%4==2 else .09,.3)
    for o,m,d in[(0,ro,.2),(.375,ro+12,.12),(.5,ro,.12),(.625,ro+10,.1),(.75,ro+12,.12),(.875,ro+7,.12)]: put(bas(m,d+.1),t0+o,.33)
    for o in(.25,.625): put(stab(c),t0+o,.075,-.25)
    for o,j in[(0,0),(.125,2),(.375,3),(.75,1)]: put(boble(c[j]+24),t0+o,.16,.35)
    if k<6 or 11<=k<12: put(knirk(k%2),t0+.92,.10,-.4)
  put(kick(),20,1);put(stab([57,60,64,67,72]),20,.12)
def boejle(put,r): # disco med boejleklir
  b=16/30
  def st(ms,d):t=T(d);v=1+.006*np.sin(2*np.pi*5.5*t);return sum(fl(sawtooth(2*np.pi*np.cumsum(hz(m)*v*(1+q))/SR),500,5200) for m in ms for q in(-.004,.004))*np.minimum(1,t*25)*np.minimum(1,(d-t)*14)
  def bas(m,d=.22):t=T(d);return np.tanh(2*np.sin(2*np.pi*hz(m)*t)+.5*np.sin(4*np.pi*hz(m)*t))*np.exp(-t*7)*np.minimum(1,t*300)
  def gt(ms):t=T(.09);return sum(fl(sawtooth(2*np.pi*hz(m)*t),900,4200) for m in ms)*np.exp(-t*38)
  def klir():t=T(.25);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in[(3140,.5,30),(4870,.4,38),(6920,.25,50)])
  CH=[([65,69,72],41),([67,70,74],43),([69,72,76],45),([70,74,77],46)]
  for k in range(34):
    t0=k*b;c,ro=CH[(k//4)%4]
    if k<32:
      put(kick(.25,48),t0,.95);put(hat(r,.12),t0+b/2,.22,.2);put(hat(r,.03),t0+b/4,.08);put(hat(r,.03),t0+3*b/4,.08)
      if k%2: put(clap(r),t0,.5)
      put(bas(ro-12),t0,.34);put(bas(ro),t0+b/2,.34);
      if k%4==3: put(bas(ro-5),t0+3*b/4,.28)
      for o in(b/4,b/2,3*b/4): put(gt([m+0 for m in c]),t0+o,.10,-.4)
      if k%4==0: put(st([m+12 for m in c],b*3.2 if k%8 else b*2),t0,.030,.25)
      if k%8==7:
        for i in range(4): put(st([c[i%3]+24 if i<3 else c[0]+36],b/4.2),t0+i*b/4,.07,.25)
      if k%4==2 or k<8 and k%2: put(klir(),t0+b/2,.10,-.5)
  put(st([65,69,72,77],1.4),32*b,.05);put(kick(),32*b,1);put(klir(),32*b,.2)
run(21,trin,'lyd_trin.wav',.5);run(18,boejle,'lyd_boejle.wav',.5)
