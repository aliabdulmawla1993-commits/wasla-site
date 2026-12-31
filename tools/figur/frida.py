# Frida: trædukken, der passer kassen i Klodsen. Hoved, arme og ben af træ, smækbukser og stribet trøje af stof, og en optrækkernøgle på ryggen.
import sys; from figur import *
G=Figur('frida'); HUR=float(sys.argv[2]) if len(sys.argv)>2 else 1.
TRAE='#f0c496'; HAAR='#6b3a1f'; BLAA='#eeae1f'; BLAA2='#f8d676'; ROED='#1f4f9c'; ROED2='#d2342c'; HVID='#f6f1e6'; GUL='#d2342c'; SORT='#17120e'; MESS='#e0ac44'
S=lambda s:(s*.150,1.082,-.004); E=lambda s:(s*.226,.905,-.006); H=lambda s:(s*.212,.765,.112); mel=lambda a,b,t:tuple(np.array(a)*(1-t)+np.array(b)*t)
K=G.knogle; K('hofter',None,(0,.68,0)); K('ryg','hofter',(0,.80,0)); K('bryst','ryg',(0,.95,0)); K('hals','bryst',(0,1.150,0)); K('hoved','hals',(0,1.205,0)); K('noegle','bryst',(0,.955,-.20))
for n,s in(('V',1),('H',-1)): K('arm'+n,'bryst',S(s)); K('albue'+n,'arm'+n,E(s)); K('haand'+n,'albue'+n,H(s))
def krop_v(p): y=p[:,1]; a=ss(.70,.82,y); b=ss(.84,.98,y); return dict(hofter=1-a,ryg=a*(1-b),bryst=b)
# ---------- hoved ----------
C=(0,1.390,0)
def hoved(p): h=ell(p,C,(.183,.176,.170)); return smin(h,ell(p,(0,1.330,.018),(.150,.110,.140)),.05)
G.felt('hoved',hoved,(-.20,1.19,-.19),(.20,1.58,.19),.0045*HUR,TRAE,'trae',((0,1.19,0),(0,1.58,0),.30),'hoved',.0006)
pk=lambda x,y,l=.0007:(lambda q:q[0]+q[1]*l)(G.bagfra(x,y,lag=hoved))
def plet(navn,x,y,rx,ry,farve,mat='glat',l=.0009,ringe=3,n=20):
    g=[]
    for i in range(ringe+1): r=i/ringe+1e-3; g.append([pk(x+rx*r*np.cos(a),y+ry*r*np.sin(a),l if i<ringe else -.0003) for a in np.linspace(0,2*np.pi,n,endpoint=False)])
    G.flade(navn,np.array(g),farve,mat,'hoved',(False,True))
for s in(-1,1):
    plet('kind',s*.098,1.345,.027,.021,'#ee8f7c'); p,n=G.bagfra(s*.060,1.402,lag=hoved); M=akse((0,0,0),n); G.kugle('oeje',p-n*.0035,.0135,SORT,'blank','hoved',18,(1,.62,1.42),M); G.kugle('glimt',p+n*.0046+np.array((.0038,.0065,0)),.0030,'#ffffff','blank','hoved',8)
    G.roer('bryn',[pk(s*.036,1.4465,.0018),pk(s*.060,1.4560,.0020),pk(s*.084,1.4465,.0018)],[.0030,.0050,.0028],HAAR,'glat',n=6,k=9)
    for dx,dy in((0,0),(.016,-.010),(-.013,-.012)): plet('fregne',s*(.092+dx),1.374+dy,.0026,.0026,'#c98a5a',l=.0007,ringe=1,n=8)
p,n=G.bagfra(0,1.362,lag=hoved); G.kugle('naese',p+n*.0045,.0150,'#ec9d7f','blank','hoved',18,(1.05,.9,.9))
G.roer('mund',[pk(x,1.3000+.0190*(x/.054)**2,.0016) for x in(-.054,-.036,-.018,0,.018,.036,.054)],[.0030,.0044,.0050,.0052,.0050,.0044,.0030],'#8a2620','glat',n=7,k=22)
# ---------- hår skåret i træ ----------
def rille(p,c,k,d): return d*np.sin(np.arctan2(p[...,0]-c[0],p[...,2]-c[2]+.02)*k)
def haar(p):
    d=ell(p,(0,1.398,-.004),(.1960,.1900,.1830)); d=smax(d,-ell(p,(0,1.338,.190),(.146,.142,.215)),.010); d=smax(d,1.262+.05*np.clip(p[...,2]/.15,-1,1)-p[...,1],.012)
    sk=np.abs(p[...,0]); d=d+.0050*np.exp(-(sk/.0045)**2)*ss(1.44,1.50,p[...,1])                          # skilning
    return d+rille(p,(0,0,0),34,.0016)*ss(1.60,1.50,p[...,1])
G.felt('haar',haar,(-.215,1.20,-.205),(.215,1.605,.205),.0040*HUR,HAAR,'trae',((0,1.19,0),(0,1.58,0),.26),'hoved',.0011)
for s in(-1,1):
    c=np.array((s*.142,1.560,-.030)); ud=enh((s*.62,.78,-.10)); M=akse((0,0,0),ud)
    def knold(p,c=c,M=M): q=(p-A(*c))@M.astype(F); v=np.arctan2(q[...,0],q[...,2]); return lg(q)-.0620+.0018*np.sin(v*3+q[...,1]*150)
    G.felt('knold',knold,c-.072,c+.072,.0034*HUR,HAAR,'trae',(c-ud*.06,c+ud*.06,.20),'hoved',.0006); b=c-ud*.0500; G.ring('baand',b,.0420,.0095,akse((0,0,0),ud)@drej((1,0,0),90),GUL,'stof','hoved',26,8)
    for t in(-1,1): G.felt('sloejfe',lambda p,b=b,M=M,t=t:ell((p-A(*b))@M.astype(F),(t*.030,.004,.052),(.030,.0065,.0165),drej((0,1,0),t*18)),b-.09,b+.09,.0030*HUR,GUL,'stof','xy.02','hoved',.0004)
# ---------- hals, trøje og smækbukser ----------
G.omdr('hals',[(.046,1.110),(.048,1.150),(.043,1.165),(.043,1.200),(.047,1.225)],(0,0,0),np.eye(3),TRAE,'trae',lambda p:dict(bryst=1-ss(1.15,1.21,p[:,1]),hals=ss(1.15,1.21,p[:,1])),22)
def krop(p):
    t=smin(kap(p,(0,.800,0),(0,1.035,-.002),.1560,.1230),ell(p,(0,.745,0),(.1700,.1250,.1480)),.05); q=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); return smin(t,kap(q,(0,1.078,-.004),(.098,1.078,-.004),.0600),.045)
def striber(p,n,bred=.036): 
    k=np.mod(p[:,1]+.004,bred)/bred; return np.where((k<.5)[:,None],lin(ROED),lin(HVID))
def troeje(p): return smax(smax(krop(p)-.003,.90-p[...,1],.003),-(np.sqrt(p[...,0]**2+p[...,2]**2)-.052)*np.where(p[...,1]>1.10,1,-1)-9*(p[...,1]<1.10),.004)
# trøjen drejes op i striber, så kanterne er skarpe: hver stribe er sin egen ring på kroppens overflade
def ringe(navn,f,ys,cx,cz,vgt,farver,u=.018,nr=40,R=.5,akseM=None,o=(0,0,0)):
    M=np.eye(3) if akseM is None else akseM; an=np.linspace(0,2*np.pi,nr,endpoint=False); rad=[]
    for y in ys:
        P=np.array([M@np.array((np.sin(a)*1e-3+cx,y,np.cos(a)*1e-3+cz))+np.array(o) for a in an]); D=np.array([M@np.array((np.sin(a),0,np.cos(a))) for a in an]); t=np.zeros(nr)
        for _ in range(60): t=t-f((P+D*t[:,None]).astype(F))*.8
        rad.append(P+D*t[:,None])
    rad=np.array(rad)
    for i in range(len(ys)-1): 
        k=4; g=[]; 
        for j in range(k+1):
            y=ys[i]+(ys[i+1]-ys[i])*j/k; P=np.array([M@np.array((np.sin(a)*1e-3+cx,y,np.cos(a)*1e-3+cz))+np.array(o) for a in an]); D=np.array([M@np.array((np.sin(a),0,np.cos(a))) for a in an]); t=np.zeros(nr)
            for _ in range(60): t=t-f((P+D*t[:,None]).astype(F))*.8
            g.append(P+D*t[:,None])
        g=np.array(g); g=np.concatenate([g,g[:,:1]],1); e=.0015; N=np.stack([f((g+np.eye(3)[c]*e).astype(F))-f((g-np.eye(3)[c]*e).astype(F)) for c in range(3)],-1); N/=np.linalg.norm(N,axis=-1,keepdims=True)
        U=np.stack([np.broadcast_to(np.linspace(0,round(2*np.pi*np.linalg.norm(g[0]-g[0].mean(0),axis=1).mean()/u),nr+1),g.shape[:2]),np.broadcast_to(((ys[i]+(ys[i+1]-ys[i])*np.arange(k+1)/k)/u)[:,None],g.shape[:2])],-1); G.flade(navn,g,farver[i%len(farver)],'stof',vgt,U=U,vend=True,N=N.reshape(-1,3),fejl=.0004)
G.felter.append((lambda p:krop(p)-.003,A(-.2,.55,-.2),A(.2,1.16,.2)))
ringe('troeje',lambda p:krop(p)-.003,np.r_[np.arange(.875,1.120,.0205),1.1215],0,0,krop_v,[HVID,ROED])
G.ring('halskant',(0,1.1235,-.002),.0565,.0075,drej((1,0,0),90),ROED,'stof',krop_v,30,8)
def smaek(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; a=np.abs(x); d=krop(p); fold=.0020*np.sin(np.arctan2(x,z)*9+y*30)*(1-ss(.80,.92,y)); s=smax(d-.0125+fold,-(d-.003),.002)
    bib=smin(smax(a-.092,y-1.068,.018),y-.905,.030); ryg=smin(smax(a-.060,y-.950,.020),y-.905,.030); s=smax(s,np.where(z>0,bib,ryg),.004)
    q=np.stack([a,y,z],-1); ben=kap(q,(.080,.700,0),(.090,.225,.002),.0920,.0800); ben=ben+.0022*np.sin(y*62+x*26+z*30)*(1-ss(.35,.55,y)); ben=smax(ben,.205-y,.004); return smin(s,ben,.045)
def lomme(p): x,y,z=p[...,0],p[...,1],p[...,2]; d=krop(p)-.0125; return smax(smax(np.abs(d-.0022-.0075*ss(.930,.990,y)*np.clip(1-(x/.052)**2,0,1))-.0030,np.maximum(np.abs(x)-.050,np.abs(y-.955)-.040),.004),-z,.002)
G.felt('smaek',smaek,(-.205,.190,-.200),(.205,1.090,.200),.0044*HUR,BLAA,'stof',((0,0,0),(0,1,0),.026),krop_v,.0010)
G.felt('lomme',lomme,(-.062,.905,.08),(.062,1.005,.20),.0026*HUR,'#dc9a12','stof','xy.026',krop_v,.0004)
for s in(-1,1):
    G.felt('opslag',lambda p,s=s:smax(np.abs(np.sqrt((p[...,0]-s*.0898)**2+(p[...,2]-.002)**2)-.0835)-.0062,np.abs(p[...,1]-.2300)-.0245,.004),(s*.0898-.1,.198,-.1),(s*.0898+.1,.262,.104),.0032*HUR,BLAA2,'stof',((s*.0898,0,0),(s*.0898,1,0),.026),'hofter',.0005)
    # seler: fra smækken over skulderen til ryggen
    f=lambda x,y,l=.006:(lambda q:q[0]+q[1]*l)(G.bagfra(x,y,lag=lambda p:krop(p)-.004)); b=lambda x,y,l=.006:(lambda q:q[0]+q[1]*l)(G.bagfra(x,y,-.5,1.,lag=lambda p:krop(p)-.004)); L=[f(s*.066,1.035,.0125),f(s*.072,1.070,.0080),f(s*.080,1.105),np.array((s*.084,1.1470,.012)),np.array((s*.078,1.1480,-.018)),b(s*.062,1.100),b(s*.030,1.03),b(-s*.010,.96),b(-s*.030,.925)]
    P=spline(L,44); t=np.gradient(P,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True); e=.002; N=np.stack([krop((P+np.eye(3)[c]*e).astype(F))-krop((P-np.eye(3)[c]*e).astype(F)) for c in range(3)],-1); N/=np.linalg.norm(N,axis=1,keepdims=True); B=np.cross(t,N); B/=np.linalg.norm(B,axis=1,keepdims=True); w,h=.0165,.0030
    g=np.stack([P-B*w-N*h,P-B*w+N*h*.6,P-B*w*.86+N*h,P+B*w*.86+N*h,P+B*w+N*h*.6,P+B*w-N*h],1); U=np.stack([np.broadcast_to(np.array([0,.1,.2,1.1,1.2,1.3])[None],g.shape[:2]),np.broadcast_to((np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]/.026)[:,None],g.shape[:2])],-1); G.flade('sele',g,BLAA,'stof',krop_v,U=U,vend=True)
    p,n=G.bagfra(s*.066,1.040); p=p+n*.0028; G.omdr('knap',[(.0170,-.002),(.0178,.0030),(.0165,.0062),(.0130,.0068),(.0110,.0050),(.0001,.0050)],p,akse((0,0,0),n),GUL,'blank',krop_v,24)
    for a in range(4): q=p+n*.0053+akse((0,0,0),n)@np.array((np.cos(a*np.pi/2+.78)*.0045,0,np.sin(a*np.pi/2+.78)*.0045)); G.kugle('hul',q,.0017,'#6d1512','glat',krop_v,6)
# blyant og tommestok i lommen
o=G.bagfra(.020,.985)[0]; G.omdr('blyant',[(.0062,-.045),(.0062,.045),(.0001,.0451)],o+np.array((0,.022,.0085)),drej((1,0,0),-10)@drej((0,0,1),-7),'#2f8f5b','blank',krop_v,6); G.omdr('viskelaeder',[(.0064,0),(.0064,.012),(.0050,.0145),(.0001,.0150)],o+np.array((0,.022,.0085))+drej((1,0,0),-10)@drej((0,0,1),-7)@np.array((0,.045,0)),drej((1,0,0),-10)@drej((0,0,1),-7),'#e78a86','glat',krop_v,12)
o=G.bagfra(-.022,.985)[0]; G.felt('tommestok',lambda p:boks(p,tuple(o+np.array((0,.022,.0075))),(.0105,.045,.0035),.0015,drej((1,0,0),-10)@drej((0,0,1),5)),o+np.array((-.03,-.04,-.02)),o+np.array((.03,.08,.03)),.0022*HUR,'#e9c07a','trae',(o,o+np.array((0,1.,0)),.05),krop_v,.0003)
# ---------- arme ----------
def om(v,s):
    def f(p):
        a,b,c=np.array(S(s)),np.array(E(s)),np.array(H(s)); u=enh(b-a); w=enh(c-b); t=(p-a)@u; k=ss(-.022,.022,(p-b)@enh(u+w)); br=(1-ss(-.02,.05,t))*.8; return {'bryst':br,'arm'+v:(1-br)*(1-k),'albue'+v:(1-br)*k}
    return f
for v,s in(('V',1),('H',-1)):
    a,b,c=np.array(S(s)),np.array(E(s)),np.array(H(s)); M=akse(a,b); L=np.linalg.norm(b-a); aer=lambda p,a=a,b=b:kap(p,mel(a,b,-.05),mel(a,b,.60),.0560,.0540); ringe('aerme',lambda p,a=a,b=b:smin(lg(p-A(*a))-.0585,kap(p,tuple(a),mel(a,b,.70),.0585,.0560),.01),np.linspace(-.036,.114,8),0,0,om(v,s),[ROED,HVID],nr=26,akseM=M,o=a); G.felter.append((aer,A(*(np.minimum(a,b)-.07)),A(*(np.maximum(a,b)+.07))))
    G.ring('aermekant',a+M[:,1]*.114,.0510,.0068,M@drej((1,0,0),90),ROED,'stof',om(v,s),26,8); G.omdr('top',[(.0565,-.034),(.045,-.047),(.028,-.056),(.0001,-.059)][::-1],a,M,ROED,'stof',om(v,s),26)
    G.omdr('overarm',[(.0300,.06),(.0320,.10),(.0330,.130),(.0290,L-.022),(.0200,L-.012)],a,M,TRAE,'trae',om(v,s),18); G.kugle('albueled',b,.0300,'#dba873','trae','albue'+v,18)
    M=akse(b,c); L=np.linalg.norm(c-b); G.omdr('underarm',[(.0200,.012),(.0290,.024),(.0325,.060),(.0290,L-.050),(.0240,L-.024),(.0170,L-.016)],b,M,TRAE,'trae','albue'+v,18); G.kugle('haandled',c,.0215,'#dba873','trae','haand'+v,16)
    w=enh(c-b); w=enh(w+np.array((0,-.25,.1))); ind=enh(np.array((-s*1.,-.1,.25))); z=enh(ind-w*(ind@w)); x=np.cross(w,z); M=np.stack([x,w,z],1); tom=np.sign(x@np.array((0,.2,1.))) or 1.
    def haand(p,c=c,M=M,tom=tom):
        q=(p-A(*c))@M.astype(F); h=smin(ell(q,(0,.050,0),(.0385,.0400,.0200)),ell(q,(0,.080,.004),(.0360,.0330,.0185),drej((1,0,0),12)),.012); h=smin(h,kap(q,(tom*.026,.040,.002),(tom*.054,.072,.010),.0135,.0125),.007); h=smin(h,kap(q,(0,.010,0),(0,.030,0),.0170,.020),.008)
        for f in(-.0120,.0010,.0140): h=h+.0032*np.exp(-((q[...,0]-f)/.0022)**2)*ss(.066,.080,q[...,1])                   # tre riller er fingrene
        return h
    m=c+w*.055; G.felt('haand',haand,m-.088,m+.088,.0030*HUR,TRAE,'trae',(c,c+w,.20),'haand'+v,.0005)
# ---------- ben og sko ----------
for s in(-1,1):
    G.omdr('ben',[(.0300,.045),(.0330,.080),(.0350,.150),(.0400,.240)],(s*.0898,0,.002),np.eye(3),TRAE,'trae','hofter',18); G.omdr('sok',[(.0375,.060),(.0400,.080),(.0400,.128),(.0420,.133),(.0420,.142),(.0370,.146)],(s*.0898,0,.002),np.eye(3),HVID,'stof','hofter',20)
    M=drej((0,1,0),s*10); c=np.array((s*.092,0,.010)); sko=lambda p,c=c,M=M:(lambda q:smax(smin(smin(ell(q,(0,.052,-.020),(.0560,.0560,.0620)),ell(q,(0,.050,.075),(.0640,.0530,.0780)),.03),ell(q,(0,.085,.010),(.050,.034,.052)),.02),.018-q[...,1],.004))((p-A(*c))@M.astype(F))
    G.felt('sko',sko,c+np.array((-.10,.005,-.11)),c+np.array((.10,.135,.19)),.0040*HUR,ROED2,'blank',None,'hofter',.0007)
    G.felt('saal',lambda p,c=c,M=M:(lambda q:smax(smin(ell(q,(0,.010,-.020),(.0600,.05,.0660)),ell(q,(0,.010,.075),(.0680,.05,.0820)),.03),np.abs(q[...,1]-.0110)-.0110,.004))((p-A(*c))@M.astype(F)),c+np.array((-.10,-.004,-.11)),c+np.array((.10,.030,.19)),.0036*HUR,HVID,'glat',None,'hofter',.0006)
    G.roer('snoere',[c+M@np.array(q) for q in((-.030,.098,.050),(0,.112,.046),(.030,.098,.050))],.0052,HVID,'stof','hofter',7,12); G.roer('snoere',[c+M@np.array(q) for q in((-.034,.084,.078),(0,.099,.076),(.034,.084,.078))],.0052,HVID,'stof','hofter',7,12)
# ---------- nøglen ----------
z0=-.150; Z=drej((1,0,0),-90); G.omdr('beslag',[(.034,.0),(.036,.010),(.030,.016),(.0001,.017)],(0,.955,z0-.006),Z,MESS,'metal','bryst',26); G.omdr('stilk',[(.0095,0),(.0095,.072),(.0125,.074),(.0125,.088),(.0001,.089)],(0,.955,z0),Z,MESS,'metal','noegle',14)
for s in(-1,1): G.ring('noegle',(s*.0445,.955,z0-.082),.0340,.0092,np.eye(3),MESS,'metal','noegle',26,8,(1,1.12))
G.skygge()
NED=.026
for d in G.dele:
    i=[k['n'] for k in G.knogler].index('hoved'); w=((d['J']==i)*d['W']).sum(1); d['P'][:,1]-=NED*w
for k in G.knogler:
    if k['n']=='hoved': k['p'][1]-=NED
# ---------- bevægelser ----------
def klip(navn,T,spor): G.klip.append(dict(navn=navn,T=[float(t) for t in T],spor={k:[[float(x) for x in q] for q in v] for k,v in spor.items()}))
T=np.linspace(0,6,25); si=lambda n,f=0:np.sin(T/6*2*np.pi*n+f)
klip('idle',T,dict(hofter=[euler(0,1.0*a,1.4*b) for a,b in zip(si(1),si(1,.5))],ryg=[euler(.6*a,0,-1.1*b) for a,b in zip(si(2),si(1,.5))],bryst=[euler(-1.*a,1.*b,-.8*c) for a,b,c in zip(si(2),si(1,.3),si(1,.5))],hals=[euler(.5*a,0,1.2*b) for a,b in zip(si(2),si(1,2.2))],hoved=[euler(1.4*a,3*b,2.2*c) for a,b,c in zip(si(1,1.),si(1,.2),si(1,2.2))],
  armV=[euler(2.*a,0,1.5+1.5*b) for a,b in zip(si(1,.3),si(2))],armH=[euler(2.2*a,0,-1.5-1.5*b) for a,b in zip(si(1,2.3),si(2))],albueV=[euler(-3*a,0,0) for a in si(1,1.1)],albueH=[euler(-3*a,0,0) for a in si(1,2.8)],haandV=[euler(3*a,0,0) for a in si(1,.9)],haandH=[euler(3*a,0,0) for a in si(1,2.6)],noegle=[euler(0,0,-360*t/6) for t in T]))
T2=[0,.20,.42,.64,.88,1.15,1.5]; klip('agree',T2,dict(hoved=[euler(a,0,b) for a,b in((0,0),(13,2),(2,3),(12,3),(3,2),(2,1),(0,0))],hals=[euler(a) for a in(0,5,2,5,2,1,0)],bryst=[euler(a) for a in(0,3,3.5,4,3,1.5,0)],armV=[euler(0,0,a) for a in(0,8,12,12,9,4,0)],armH=[euler(0,0,-a) for a in(0,8,12,12,9,4,0)],noegle=[euler(0,0,-a) for a in(0,30,60,90,120,150,180)]))
f0=np.array(H(-1))-np.array(E(-1)); T3=[0,.26,.48,.70,.92,1.14,1.36,1.58,1.90,2.30]; op=[0,.8,1,1,1,1,1,1,.6,0]; sv=[0,0,20,-18,20,-18,20,-8,0,0]; AR,AL,HA=[],[],[]; nul=np.array((0,0,0,1.))
def lerpq(a,b,t): b=b if a@b>0 else -b; q=a*(1-t)+b*t; return q/np.linalg.norm(q)
for o,v in zip(op,sv): ar=euler(-12*o,0,-52*o); ret=enh((-.34+np.sin(np.radians(v))*.9,1.0,.36)); al=lerpq(nul,bue(f0,qv(konj(ar),ret)),o); AR.append(ar); AL.append(al); HA.append(kgang(kv(f0,-70*o),nul))
klip('vink',T3,dict(armH=AR,albueH=AL,haandH=HA,hoved=[euler(a,0,b) for a,b in zip((0,2,3,3,3,3,3,2,1,0),(0,5,8,7,8,7,8,6,3,0))],bryst=[euler(0,0,-3*o) for o in op],armV=[euler(0,0,10*o) for o in op],noegle=[euler(0,0,-t*110) for t in T3]))
G.gem(sys.argv[1] if len(sys.argv)>1 else 'ud/frida')
