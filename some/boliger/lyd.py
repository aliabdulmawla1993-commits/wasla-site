"""Egen boogie-woogie på klaver med dørklokke, bas, visker og klap. 140 slag i minuttet. 13 takter."""
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=44100;B=60/140;D=13*4*B;N=int(SR*D);M=np.zeros((N+SR*3,2));rng=np.random.default_rng(11)
T=lambda d:np.arange(int(SR*d))/SR
filt=lambda x,lo,hi:sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def put(x,t,v=1,p=0):
    i=int(round(t*SR));n=min(len(x),len(M)-i)
    if n>0: M[i:i+n,0]+=x[:n]*v*np.sqrt((1-p)/2);M[i:i+n,1]+=x[:n]*v*np.sqrt((1+p)/2)
CA={}
def klav(m,d=.5):
    k=(m,round(d,3))
    if k in CA: return CA[k]
    f=440*2**((m-69)/12);t=T(d+.25);o=np.zeros(len(t));inh=.00035*2**((m-60)/18)
    for de in(-.7,.6):                                  # to strenge, let forstemt
        ff=f*2**(de/1200)
        for n in range(1,15):
            q=n*ff*np.sqrt(1+inh*n*n)
            if q>9500: break
            o+=np.sin(2*np.pi*q*t+n*de)*(.92**n)/n**.75*abs(np.sin(np.pi*n/7.7))*np.exp(-t*(1.6+.55*n+f/700))
    o+=filt(rng.normal(size=len(t)),300,2600)*np.exp(-t*110)*.35
    o*=np.minimum(1,t*900)*np.where(t<d,1,np.exp(-(t-d)*26));CA[k]=o/np.abs(o).max();return CA[k]
def bas(m,d):
    f=440*2**((m-69)/12);t=T(d+.05);return(np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*14))*np.exp(-t*3.2)*np.minimum(1,t*250)*np.where(t<d,1,np.exp(-(t-d)*70))
def stor():t=T(.28);return np.sin(2*np.pi*(50*t+4.2*(1-np.exp(-t*34))))*np.exp(-t*14)
def visk(d=.13):t=T(d);return filt(rng.normal(size=len(t)),2200,9500)*np.exp(-t*24)
def lilt():t=T(.16);return filt(rng.normal(size=len(t)),900,6500)*np.exp(-t*26)+np.sin(2*np.pi*205*t)*np.exp(-t*34)*.5
def klap():t=T(.15);e=sum(np.where(t>=a,np.exp(-(t-a)*95),0) for a in(0,.011,.022));return filt(rng.normal(size=len(t)),800,3200)*e
def klokke(f,d=1.5):t=T(d);return sum(a*np.sin(2*np.pi*f*q*t)*np.exp(-t*k) for q,a,k in[(1,1,2.6),(2.01,.42,4.5),(2.99,.25,6),(4.2,.13,10)])*np.minimum(1,t*600)
def klonk():t=T(.4);return sum(a*np.sin(2*np.pi*q*t)*np.exp(-t*k) for q,a,k in[(640,.7,16),(1513,.5,22),(2790,.28,30)])+filt(rng.normal(size=len(t)),1200,6000)*np.exp(-t*120)*.5
def sus(d):t=T(d);x=rng.normal(size=len(t));y=filt(x,300,1500)*(1-t/d)+filt(x,1500,6000)*(t/d);return y*np.sin(np.pi*t/d)**1.6
sw=lambda s:(s//2+(.655 if s%2 else 0))*B                # ottendedele med sving
G={'C':36,'F':41,'G':43}
form=['C','C','F','C','C','F','F','C','G','F','C','G','C']
lick={0:[(0,[64,67,72]),(3,[63]),(4,[64,67]),(6,[69]),(7,[72])],1:[(0,[76,79]),(1,[75]),(2,[76]),(3,[72]),(4,[69,72]),(6,[67]),(7,[64])],2:[(0,[72,76]),(2,[72,76]),(3,[72,76]),(5,[74]),(6,[75]),(7,[76])],3:[(1,[79]),(2,[79,84]),(4,[79,84]),(5,[81]),(6,[79]),(7,[75])]}
for b,c in enumerate(form):
    t0=b*4*B;r=G[c];slut=b==12
    if not slut:
        for s,i in enumerate([0,12,4,16,7,19,9,21] if b%2==0 else [10,22,9,21,7,19,4,16]):
            put(klav(r+i,.2),t0+sw(s),.30 if s%2==0 else .22,-.35)
        for q in range(4): put(bas(r+[0,4,7,9][q] if b%2==0 else r+[10,9,7,4][q],B*.85),t0+q*B,.46)
        for q in range(4):
            if q%2==0: put(stor(),t0+q*B,.8)
            else: put(lilt(),t0+q*B,.42,.1);(b>=2) and put(klap(),t0+q*B,.32,.3)
            put(visk(),t0+q*B,.16,.35);put(visk(.08),t0+sw(q*2+1),.10,.35)
        if b>=1:
            for s,no in lick[(b*3+1)%4]:
                tr={'C':0,'F':5,'G':7}[c]
                for m in no: put(klav(m+tr,.24),t0+sw(s),.27,.3)
                if len(no)==2 and s in(0,4): put(klav(no[0]+tr-1,.05),t0+sw(s)-.04,.13,.3)
# slutakkord
t0=48*B
for m in(36,43,48,55,60,64,67,72): put(klav(m,1.6),t0,.26,(m-55)/60)
put(stor(),t0,.9);put(lilt(),t0,.4)
for i,m in enumerate([72,75,76,79,84]): put(klav(m,.5),t0+B*1+i*B/3,.24,.3)
# lyde til billedet: dørklokke, skilte, tag, tryk
put(klokke(659.3),.02,.34,.1);put(klokke(523.3,1.9),.42,.36,-.1)
U=4*B
for t in[U,2*U,3*U-.3,4*U,5*U,7*U,7*U+1.2,7*U+2.65,10*U,10*U+.43,11*U,11*U+.43,11*U+.857,11*U+1.286]: put(klonk(),t,.17,.05)
put(sus(1.5),U,.30);put(sus(1.0),4.3,.16)
for i in range(1,4): put(klonk(),5*U+i*U/2,.10,-.2)
for t in(4.2,7*U+.55): put(klap(),t,.25)
for i in range(8): put(visk(.1),10*U+i*B/4,.22,(-1)**i*.4)
put(klokke(659.3),12*U+.86,.22,.1);put(klokke(523.3,1.4),12*U+1.2,.24,-.1)
x=M[:N].copy();rum=np.zeros_like(x)
for d,a in((.031,.16),(.047,.12),(.071,.08)): k=int(d*SR);rum[k:]+=x[:-k,::-1]*a
x=np.tanh((x+rum)*1.15);n=int(.35*SR);x[-n:]*=(np.linspace(1,0,n)**1.3)[:,None];x*=.88/np.abs(x).max()
wavfile.write('lyd.wav',SR,(x*32767).astype('int16'));print(D,np.sqrt((x**2).mean()))
