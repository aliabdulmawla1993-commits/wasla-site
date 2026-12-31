from grund import *
D=33.; S=Spor(D); B=.375; I=S.ind; sw=.25   # 160 slag i minuttet, ottendedele med sving
# filmen staar stille i handlingen tre steder i en takt, saa teksten kan laeses. M: handlingens sekund til filmens sekund, MB: det samme for takter
M=lambda t:t+1.5*sum(t>a for a in(2.2,11.55,14.55)); MB=lambda k:k+sum(k>=a for a in(2,8,10))
Tt=lambda takt,slag:takt*1.5+(int(slag)*B+(sw if slag%1 else 0))
def slap(v=1.): t=tid(.05); return (flt(rng.normal(size=len(t)),'bandpass',[900,5200])*np.exp(-t*130)+.5*np.sin(2*np.pi*310*t)*np.exp(-t*110))*v
def kbas(m,d=.34,v=1.): t=tid(d); f=hz(m); x=sum(np.sin(2*np.pi*f*h*t+.2*h)*np.exp(-t*(3.2+2.4*h))/h**.9 for h in range(1,9)); return np.tanh(1.5*x)*np.minimum(1,t/.003)*np.minimum(1,(d-t)/.02)*v*.62
def twang(m,v=.8,d=.7,boej=0.):
    x=guitar(m,v,d); 
    if boej: n=len(x); u=np.cumsum(2**(-boej*np.exp(-np.arange(n)/SR*22)/12)); u=np.clip(u,0,n-1); x=np.interp(u,np.arange(n),x)
    x=flt(x,'highpass',150)+.9*flt(x,'bandpass',[1700,4600]); return np.tanh(x*1.7)*.62
def git(t,m,v=.8,d=.7,g=.62,pan=.25,boej=0.):
    g*=1.25   # guitar med ekko lige efter (slapback)
    x=twang(m,v,d,boej); I('gi',t,x,g,pan); I('gi',t+.118,flt(x,'lowpass',2600),g*.34,-pan)
def lille(v=1.): t=tid(.20); return (.55*np.sin(2*np.pi*np.cumsum(205*(1+.2*np.exp(-t*60)))/SR)*np.exp(-t*30)+flt(rng.normal(size=len(t)),'bandpass',[1500,9500])*np.exp(-t*24))*v*.75
def lt(t,v=1.): x=lille(v); I('tr',t,x,.52,-.05); I('tr',t+.118,flt(x,'lowpass',2400),.13,.1)
def spark(v=1.): t=tid(.26); return np.sin(2*np.pi*np.cumsum(46+72*np.exp(-t*34))/SR)*np.exp(-t*12)*v
AK={'E':(40,(52,56,59,64)),'A':(45,(57,61,64,69)),'B':(47,(54,57,63,66)),'E7':(40,(52,56,62,64))}
def hak(t,ak,v=.6,d=.12):
    for j,m in enumerate(AK[ak][1]): x=twang(m,v,d)*np.linspace(1,.2,int(SR*d))[:len(twang(m,v,d))] if False else twang(m,v,d); I('gi2',t+j*.004,x,.27,-.35)
def takt(k,ak,tromme_=True,hakker=True,vandring=(0,4,7,9)):
    r=AK[ak][0]
    for s in range(4):
        I('ba',Tt(k,s),kbas(r+vandring[s]-(12 if r+vandring[s]>52 else 0),.33),.62); I('sl',Tt(k,s+.5),slap(.8),.30); I('sl',Tt(k,s),slap(.5),.18)
        if tromme_: 
            I('hh',Tt(k,s),hat(.8),.22,.3); I('hh',Tt(k,s+.5),hat(.5),.18,.3)
            if s in(0,2): I('tr',Tt(k,s),spark(1.),.75)
            else: lt(Tt(k,s),.9)
        if hakker and s in(1,3): hak(Tt(k,s),ak)
        if hakker: hak(Tt(k,s+.5),ak,.35,.07)
def lik(k,noder,g=.62):
    for s,m,d,*b in noder: git(Tt(k,s),m,.85,d,g,.25,b[0] if b else 0)
def slag(t,ak='E',v=1.):          # hele bandet slaar en gang
    for j,m in enumerate(AK[ak][1]): git(t+j*.006,m,.95,1.1,.40*v,.15)
    I('ba',t,kbas(AK[ak][0],.8),.95*v); I('tr',t,spark(1.2),.9*v); lt(t,1.1*v); I('bk',t,baekken(1.2,.6),.42*v)
# 0-3: burgeren lander, og saa springer den i fem lag
slag(.03,'E',1.); I('fx',.02,tryk_(150,45,.35),.8)
lik(0,[(1,64,.3),(1.5,67,.2,1),(2,68,.35),(3,71,.3),(3.5,73,.25)],.70); 
for s in range(1,4): I('ba',Tt(0,s),kbas(40+(0,4,7,9)[s]),.75); I('sl',Tt(0,s+.5),slap(.8),.30); I('hh',Tt(0,s),hat(.8),.22,.3)
lt(Tt(0,1)); lt(Tt(0,3)); I('fx',1.48,stig(.16,500,5000,1.),.35)
for i,m in enumerate((52,56,59,64,68)): git(1.5+i*.035,m+12,.9,.9,.42,-.4+.2*i)
I('fx',1.5,plop(1.2,260),.6); lik(1,[(1,76,.2),(1.5,74,.2),(2,71,.25),(2.5,68,.2)],.55); I('ba',Tt(1,0),kbas(40),.8); I('ba',Tt(1,2),kbas(47),.7)
for i in range(4): I('fx',M(2.45)+i*.05,stig(.24,900-120*i,3800,1.),.26,(-.7,.7,-.7,.7)[i])
for i,(s,m) in enumerate(((2,300),(2.5,350),(3,400),(3.5,460),(4,540))): I('fx',Tt(1,0)+int(s)*B+(sw if s%1 else 0),plop(1.1,m),.62,(.5,-.5,.5,-.5,.4)[i])   # tallene 1-5 springer frem
takt(2,'E'); lik(2,[(0,64,.3),(1,67,.2,1),(1.5,68,.25),(2,71,.3)],.6)
for s,v in((3,.7),(3.33,.7),(3.66,.9)): t=3.0+s*B; lt(t,v)
# 3-18: et lag for hver to takter. Bandet slaar, naar laget lander, og svarer i anden takt
LAG=[('E',[(0,64,.3),(1,68,.3),(1.5,71,.2),(2,73,.3),(3,71,.25),(3.5,68,.2)]),('E7',[(0,74,.3,1),(1,73,.25),(1.5,71,.2),(2,68,.3),(3,67,.2,1),(3.5,68,.25)]),('A',[(0,69,.3),(1,73,.3),(1.5,76,.2),(2,78,.3),(3,76,.25),(3.5,73,.2)]),('E',[(0,76,.3,1),(1,74,.25),(1.5,71,.2),(2,68,.25),(2.5,67,.2,1),(3,68,.2),(3.5,64,.25)]),('B',[(0,71,.3),(1,75,.3),(1.5,78,.2),(2,81,.35,1),(3,78,.25),(3.5,75,.2)])]
for i,(ak,l) in enumerate(LAG):
    k=MB(2+2*i); t0=k*1.5; ek=1.5 if i in(2,3) else 0; I('fx',t0+.02,stig(.35,3600,700,1.)[::1],.20)
    slag(t0+B,ak,.95); I('fx',t0+B,tryk_(170,48,.28),.8)
    for s in(2.5,3,3.5): I('sl',Tt(k,s),slap(.8),.30)
    I('ba',Tt(k,3),kbas(AK[ak][0]+7-(12 if AK[ak][0]>44 else 0)),.72); I('hh',Tt(k,2),hat(.8),.2,.3); I('hh',Tt(k,3),hat(.8),.2,.3); hak(Tt(k,3),ak,.45); 
    I('fx',t0+B+1.05,plop(1.2,460+60*i),.55)                       # det lille billede af siden
    takt(k+1,ak); lik(k+1,l); I('fx',t0+ek+2.72,tik(1.,1900),.5); I('fx',t0+ek+2.98,klokke(88+i,.5,.6),.16)
    if ek: takt(k+2,ak,vandring=(12,9,7,4)); lt(Tt(k+2,3.5),.6); lik(k+2,{2:[(0,81,.35,1),(1,79,.25),(1.5,78,.2),(2,76,.3),(3,73,.25),(3.5,71,.2)],3:[(0,64,.2),(.5,68,.2),(1,71,.2),(1.5,73,.2),(2,74,.3,1),(3,73,.2),(3.5,71,.2)]}[i])
# lagenes egne lyde
def blod(t,g=1.): x=flt(rng.normal(size=int(SR*.16)),'lowpass',700)*np.exp(-tid(.16)*26); I('fx',t,x,1.6*g)
blod(M(3.375)); blod(M(15.375),1.2)
q=tid(3.0); h=flt(rng.normal(size=(len(q),2)),'bandpass',[2600,9500],1)*(.55+.45*rng.random((len(q)//600+1,1)).repeat(600,0)[:len(q)])*(np.minimum(1,q/.02)*np.exp(-q*.55)*np.minimum(1,(3.0-q)/.3))[:,None]; I('st',M(6.375),h,.20)
for _ in range(70): I('st',M(6.38)+2.8*rng.random()**1.3,tik(rng.uniform(.3,1.),rng.uniform(1800,6500)),.22,rng.uniform(-.7,.7))
x=flt(rng.normal(size=int(SR*.24)),'bandpass',[240,1500])*np.sin(np.pi*np.minimum(1,tid(.24)/.24))**.7; I('fx',M(9.39),x,.85); I('fx',M(9.42),plop(1.,190),.7)
for j in range(5): 
    k_=flt(rng.normal(size=int(SR*.07)),'bandpass',[1400,8000])*np.exp(-tid(.07)*60); I('fx',M(12.375)+j*.045,k_,.75-.1*j,rng.uniform(-.5,.5))
I('fx',M(12.38),rasl(.25,26,.7),.3)
# 18-24: burgeren hopper ind paa siden. Kokkens klokke hver gang et lag er fundet
for k,ak in((12,'A'),(13,'A'),(14,'E'),(15,'B')): takt(MB(k),ak)
I('fx',M(18.),stig(.6,400,4200,1.),.28); I('fx',M(18.62),tryk_(220,70,.2),.7); I('fx',M(18.62),plop(1.,330),.6)
lik(MB(12),[(0,69,.25),(.5,73,.2),(1,76,.3),(2,78,.25),(2.5,79,.2,1),(3,78,.3)],.5); lik(MB(13),[(0,81,.35,1),(1,78,.25),(1.5,76,.2),(2,73,.3),(3,69,.25),(3.5,73,.2)],.5); lik(MB(14),[(0,76,.3),(.5,74,.2),(1,71,.25),(1.5,68,.2),(2,71,.25),(3,73,.2),(3.5,71,.2)],.5); lik(MB(15),[(0,78,.25),(.5,75,.2),(1,71,.3),(2,75,.25),(2.5,78,.2),(3,81,.3,1)],.5)
def ding(t,g=1.): t=M(t); I('kl',t,klokke(96,.9,1.8,((1,1.,1.),(2.41,.5,1.6),(3.9,.3,2.4),(5.8,.16,4.))),.46*g,.1); I('kl',t,tik(1.,3400),.35*g,.1)
for t in(18.75,19.875,20.25,21.75,23.25): ding(t)
for t,d in((19.3,.5),(21.0,.5),(22.45,.55)): x=flt(rng.normal(size=(int(SR*d),2)),'bandpass',[500,3200],1)*np.sin(np.pi*np.linspace(0,1,int(SR*d)))[:,None]**1.4; I('fx',M(t),x,.20)
# 24-28,5: slutkortet
slag(M(24.),'E',1.); takt(MB(16),'E',True,True); lik(MB(16),[(1,76,.2),(1.5,78,.2),(2,79,.2,1),(2.5,80,.2),(3,83,.35)],.5)
for i in range(5): I('fx',M(24.25)+i*.1875,plop(1.,380+60*i),.42,-.4+.2*i)
I('fx',M(25.38),plop(1.2,300),.55); I('fx',M(25.52),stig(.35,500,3000,1.),.2); I('fx',M(26.02),tryk_(180,55,.24),.75); blod(M(26.02),.8)
# "bank paa": fem slag og to dings
for t,ms,r in((25.5,(76,71,68),40),(25.875,(71,68,64),40),(26.0625+.0625,(71,68,64),40),(26.25,(73,69,64),45),(26.625,(71,68,64),47)):
    t=M(t)
    for j,m in enumerate(ms): git(t+j*.005,m,.95,.34,.46,.2-.2*j)
    I('ba',t,kbas(r,.32),.9); I('tr',t,spark(1.),.7); I('sl',t,slap(.8),.3)
for t,ms in((27.375,(75,71,69)),(27.75,(76,71,68,64))):
    for j,m in enumerate(ms): git(M(t)+j*.005,m,.95,.9,.42,.2-.13*j)
    ding(t,1.05); lt(M(t),.9); I('ba',M(t),kbas(47 if t<27.5 else 40,.6),.95); I('tr',M(t),spark(1.),.8)
I('bk',M(27.75),baekken(1.0,.5),.4)
gem(S,'/arbejde/burger/lyd33.wav',-14.6,.7,.10,5200,('fx','kl','sl'))
