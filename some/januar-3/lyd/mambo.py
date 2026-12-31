from grund import *
D=25.2; S=Spor(D); s=.15; T=lambda k,q:1.2+2.4*k+q*s      # takt k, trin q (16 i takten)
I=S.ind
# optakt 0-1,2: slag, koklokke tæller, timbal-fill
for m,p in((60,-.3),(67,.3),(76,-.4),(79,.4),(84,0)): I('me',0,mess(m,.20,.8,1.15,3),.62,p)
I('sl',0,baekken(1.0,.5),.5); I('sl',0,timbal(300),.6); I('sl',0,tryk_(180,55,.3),.7)
for i in range(4): I('ko',i*.3,ko(.8 if i%2==0 else .6),.5,.25)
for t,f in((.6,300),(.675,300),(.75,300),(.825,300),(.9,360),(.975,360),(1.05,420),(1.125,420)): I('ti',t,timbal(f,.7),.42,-.2)
I('fx',.45,plop(.9,380),.5)
KOR={'IV':(5,9,12),'V':(7,11,14,17),'I':(0,4,7)}
def groove(k,rod,fuld=True,piano=.5,messing=None,sidste=16):
    celler=['IV','V','I','I']
    for q in range(sidste):
        t=T(k,q); h=1 if q%4==0 else .7
        I('ma',t,maraca(.55 if q%2==0 else .34),.30,.45)
        c='hoslhhoo'[q%8] if False else {0:'h',1:'t',2:'s',3:'t',4:'h',5:'t',6:'o',7:'o'}[q%8]
        I('co',t,conga({'t':'h'}.get(c,c),1. if c in 'os' else .5),.50,-.3)
        if q%2==0: I('ko',t,ko(.8 if q%4==0 else .42,562 if q%4==0 else 610,.22),.34,.25)
        if q in(0,2,3,5,7,8,10,11,13,15): I('ca',t,skal(.8 if q in(0,3,8,11) else .5),.20,-.5)
        if q in(2,4,8,11,14): I('cl',t,clave(.8),.22,.55)
        if q in(0,8): I('gu',t,guiro(.26,.8),.20,.6)
        if q in(4,6,12,14): I('gu',t,guiro(.09,.7,90,120),.18,.6)
    for q,m,d in((0,5,.34),(3,7,.36),(6,7,.24),(8,0,.36),(11,7,.36),(14,0,.24)):
        if q<sidste: I('ba',T(k,q),bas(36+rod+m-(12 if m>6 else 0),d,1.),.56)
    if piano:
        for q in(0,2,3,5,6,8,9,11,12,14,15):
            if q>=sidste: continue
            a=KOR[celler[min(3,q//4)]]; lav=(q in(0,3,6,9,12,15)); 
            for m in((a[0],) if lav else a[1:3]): I('pi',T(k,q),klaver(60+rod+m,.75,.55),piano*(.62 if lav else .5),-.15); I('pi',T(k,q),klaver(72+rod+m,.75,.5),piano*.42,.2)
STAB=[((8,.16,0),(10,.10,0),(11,.24,3)),((8,.10,0),(9,.10,0),(11,.24,3)),((8,.16,0),(11,.12,0),(12,.12,0),(14,.16,2)),((8,.10,0),(11,.24,3)),((8,.16,0),(10,.10,0),(11,.24,3)),((8,.10,0),(9,.10,0),(10,.10,0),(12,.24,3)),((8,.14,0),(10,.14,0),(12,.14,0),(14,.18,4))]
def stab(t,rod,d,fald,v=.7,op=0):
    for m,p in((48,-.2),(55,.2),(64,-.5),(67,.5),(72,-.3),(76,.3)): I('me',t,mess(m+rod+op,d,.8,1.1,fald),v*(.42 if m<60 else .40),p)
for k in range(7):
    groove(k,k); u=T(k,0)
    for j in range(4): I('ur',u+j*.3,tik(1.,1500+260*j),.50); I('ur',u+j*.3+.15,tik(.6,1100+200*j),.26)
    for m,p in((55,-.4),(59,.4),(65,0)): # svulmer op mod svaret
        x=mess(m+k,.46,.8,.8); x*=(np.linspace(.05,1,len(x))**1.6)[:,None]; I('me',u+.72,x,.26,p)
    for q,d,f in STAB[k]: stab(T(k,q),k,d,f)
    a=T(k,8); I('sl',a,baekken(1.1,.5),.42); I('sl',a,tryk_(170,50,.3),.75); I('sl',a+.10,tryk_(260,90,.12),.4)
    for j in range(4): I('ti',T(k,14)+j*.075,timbal(300+30*j,.5),.20,-.2)
A=lambda k:T(k,8)
# butikkernes egne lyde
def snip(t,g=1.):
    for d,f in((0,5200),(.055,3600)): x=flt(rng.normal(size=int(SR*.05)),'bandpass',[f*.7,min(20000,f*2.1)])*np.exp(-np.arange(int(SR*.05))/SR*75); I('fx',t+d,x,.75*g,.2)
    I('fx',t+.055,klokke(100,.35,.18),.20*g,.2)
for t in(.12,.34,.70,.92): snip(A(0)+t)
for t,d,a_,b_ in((.02,.13,700,3600),(.17,.10,3000,800),(.62,.09,900,4200),(.73,.16,3800,700)): I('fx',A(1)+t,rids(d,a_,b_,.9),.40,-.2)
for i in range(26): I('fx',T(1,0)+rng.uniform(0,2.2),tik(rng.uniform(.2,.6),rng.uniform(2500,6000)),.10,rng.uniform(-.6,.6))
for t in(.10,.40,.70,.85,1.0): I('fx',A(2)+t,maraca(1.4),.50,.3)
I('fx',A(2)+.24,rasl(.16,16,.8),.42)
I('fx',T(3,0)+.42,plop(1.,520),.6,.2)                                  # "Dykkerskole?"
q=tid(.24); bz=flt(np.sign(np.sin(2*np.pi*116*q))+.7*np.sign(np.sin(2*np.pi*123*q)),'lowpass',1500)*np.minimum(1,q/.005)*np.minimum(1,(.24-q)/.03); I('fx',A(3)+.0,bz,.20)
for i in range(16): I('fx',A(3)+.32+rng.uniform(0,.8),boble(1.),.30,rng.uniform(-.7,.7))
I('fx',A(3)+.3,havbrus(.9,1.)*np.sin(np.linspace(0,np.pi,int(SR*.9)))[:,None],.30)
for i in range(30): I('fx',T(4,0)+.1+rng.uniform(0,2.0),boble(1.),.28,rng.uniform(-.8,.8))
x=flt(rng.normal(size=(int(SR*.9),2)),'bandpass',[160,1500],1)*np.sin(np.linspace(0,np.pi,int(SR*.9)))[:,None]**1.3; I('fx',A(5)+.02,x,.50)
for i in range(20): I('fx',A(5)+rng.uniform(.05,1.0),tik(rng.uniform(.4,1.),rng.uniform(1200,4200)),.22,rng.uniform(-.6,.6))
for j in range(4): I('fx',A(6)+.05+j*.3,klak(.9,900 if j%2==0 else 700),.30,.2)
I('fx',A(6)+.02,klokke(88,.7,1.4),.34)
# spørgsmålet 18,0: syv telefoner spretter op, og ringen lander
r=7; groove(7,r,piano=.0,sidste=14); stab(18.0,r,.18,0,.85); I('sl',18.0,baekken(1.4,.6),.5); I('sl',18.0,tryk_(180,50,.34),.9)
for i,m in enumerate((0,2,4,7,9,12,14)): I('xy',18.06+i*.075,spil(79+m,.8),.36,-.6+.2*i); I('xy',18.06+i*.075,plop(.5,420+50*i),.24,-.6+.2*i)
I('fx',18.32,tryk_(240,80,.16),.6); stab(18.45,r,.14,0,.6); I('fx',18.62,plop(1.,500),.5); stab(19.2,r,.14,0,.55,5); stab(19.35,r,.24,3,.6,5)
for j in range(8): I('ti',19.8+j*.075,timbal(300 if j<4 else 380,.45+.06*j),.30,-.2)
# finale 20,4-25,2
groove(8,r); groove(9,r,sidste=10); I('sl',20.4,baekken(1.6,.6),.5); I('sl',20.4,tryk_(180,50,.34),.9)
MEL=[(8,0,76,.26,0),(8,2,79,.12,0),(8,3,81,.13,0),(8,5,79,.13,0),(8,6,76,.24,0),(8,8,72,.13,0),(8,10,74,.12,0),(8,11,76,.40,0),(9,0,77,.26,0),(9,2,81,.12,0),(9,3,83,.13,0),(9,5,81,.13,0),(9,6,79,.26,0)]
for k,q,m,d,f in MEL:
    for op,p,g in((0,.25,.52),({72:-5,74:-3,76:-4,77:-3,79:-3,81:-4,83:-4}[m],-.35,.38),(-12,-.1,.30)): I('me',T(k,q),mess(m+op+r-12+(0),d,.85,1.15,f),g,p); 
I('sl',T(8,8),baekken(1.0,.4),.3); I('ti',T(8,14),timbal(330,.6),.3); I('ti',T(8,15),timbal(380,.6),.3); I('sl',22.8,tryk_(180,50,.34),.8)
for q,d,f,v in((8,.10,0,.75),(9,.10,0,.75),(11,.34,4,1.0)): stab(T(9,q),r,d,f,v); I('sl',T(9,q),tryk_(180,50,.3),.8*v); I('sl',T(9,q),timbal(300),.5*v); I('ko',T(9,q),ko(.9),.4)
I('sl',T(9,11),baekken(1.9,.8),.55); I('fx',21.6,tryk_(260,80,.16),.5)
gem(S,'/arbejde/gaet/lyd.wav',-14.6,.9,.12,5600,('ur','fx','cl'))
