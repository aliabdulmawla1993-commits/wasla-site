# Jonas: skrædderdukken, der passer butikken. Hoved og arme af lærred, hænder af træ, vest, butterfly, målebånd og nålepude.
import sys; from figur import *
G=Figur('jonas'); HUR=float(sys.argv[2]) if len(sys.argv)>2 else 1.   # 1 = fuld, 1.6 = hurtig prøve
LAER='#dccdb2'; TRAE='#b07a45'; VEST='#742231'; BUKS='#3b4259'; SKJ='#eef0f3'; HAT='#8d6a45'; BAAND='#4a1622'; SKO='#5b3018'; SAAL='#1d1512'; MESS='#d9a94a'; SORT='#16130f'; SKAEG='#4a2a17'
S=lambda s:(s*.176,1.428,-.014); E=lambda s:(s*.252,1.178,-.040); H=lambda s:(s*.232,1.012,.120)
mel=lambda a,b,t:tuple(np.array(a)*(1-t)+np.array(b)*t)
K=G.knogle; K('hofter',None,(0,.95,0)); K('ryg','hofter',(0,1.09,0)); K('bryst','ryg',(0,1.26,0)); K('hals','bryst',(0,1.49,-.008)); K('hoved','hals',(0,1.590,-.004))
for n,s in(('V',1),('H',-1)): K('arm'+n,'bryst',S(s)); K('albue'+n,'arm'+n,E(s)); K('haand'+n,'albue'+n,H(s))
def krop_v(p):
    y=p[:,1]; a=ss(.98,1.12,y); b=ss(1.13,1.29,y); c=ss(1.478,1.540,y); d=ss(1.548,1.600,y); return dict(hofter=1-a,ryg=a*(1-b),bryst=b*(1-c),hals=c*(1-d),hoved=c*d)
# ---------- hoved ----------
def hoved(p):
    x=np.abs(p[...,0]); q=np.stack([x,p[...,1],p[...,2]],-1)                                  # ens i begge sider
    h=ell(q,(0,1.692,-.006),(.0850,.0980,.1010)); h=smin(h,ell(q,(0,1.628,.018),(.0655,.0800,.0770)),.045); h=smin(h,ell(q,(0,1.5715,.054),(.0330,.0205,.0290)),.024)
    h=smin(h,ell(q,(.040,1.628,.060),(.027,.031,.028)),.026); h=smin(h,ell(q,(.020,1.694,.068),(.044,.018,.028)),.030); h=smax(h,-ell(q,(.0345,1.6635,.114),(.0215,.0145,.022)),.017)
    n=kap(q,(0,1.682,.088),(0,1.640,.1125),.0068,.0118); n=smin(n,ell(q,(.0055,1.6335,.1115),(.0125,.0112,.0125)),.008); h=smin(h,n,.013)
    o=ell(q,(.0868,1.655,-.006),(.0095,.0300,.0195),drej((0,1,0),-14)); o=smax(o,-ell(q,(.0965,1.657,-.001),(.0080,.0185,.0110)),.005); h=smin(h,o,.007)
    return smin(h,kap(q,(0,1.455,-.016),(0,1.600,-.016),.0530,.0455),.014)
G.felt('hoved',hoved,(-.115,1.47,-.125),(.115,1.80,.145),.0021*HUR,LAER,'stof',((0,1.45,0),(0,1.8,0),.034),krop_v,.00045)
# sømmen ned ad baghovedet og siden af halsen
for k,x0 in enumerate((0,)):
    for y in np.arange(1.545,1.715,.0125):
        p,n=G.bagfra(x0,y,-.4,1.); G.roer('soem',[p+np.array((-.0042,.0016,0))-n*.0005,p+n*.0010,p+np.array((.0042,-.0016,0))-n*.0005],.0009,'#8b6a4a',n=5,k=5)
for s in(-1,1):
    p,n=G.bagfra(s*.0335,1.6595); G.kugle('oeje',p-n*.0010,.0061,SORT,'blank',n=16)
# øjenbryn og overskæg af filt
def filt(p,L,r,k=.005,riller=0.):
    d=9.
    for a,b,q,w in zip(L[:-1],L[1:],r[:-1],r[1:]): e=kap(p,a,b,q,w); d=e if isinstance(d,float) else smin(d,e,k)
    return d+(riller*np.sin(p[...,1]*900+p[...,0]*330) if riller else 0)
def skaeg(p):
    q=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); L=[(.0015,1.6205,.1130),(.014,1.6175,.1125),(.031,1.6100,.1035),(.047,1.6105,.0890),(.0585,1.6185,.0795),(.0635,1.6285,.0765),(.0605,1.6350,.0785)]
    return smax(filt(q,L,[.0070,.0098,.0094,.0068,.0046,.0032,.0018],.006,.00042),.0008-q[...,0],.002)
G.felt('skaeg',skaeg,(-.075,1.594,.066),(.075,1.645,.130),.00115*HUR,SKAEG,'stof','xy.011','hoved',.00018)
BL=[(x,y,float(G.bagfra(x,y,lag=hoved)[0][2])+.0012) for x,y in((.0150,1.6935),(.0240,1.6985),(.0350,1.7005),(.0460,1.6970),(.0550,1.6895))]
def bryn(p): q=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); return filt(q,BL,[.0030,.0042,.0044,.0036,.0018],.004,.0003)
G.felt('bryn',bryn,(-.064,1.682,.060),(.064,1.712,.110),.0012*HUR,SKAEG,'stof','xy.011','hoved',.0003)
# ---------- briller ----------
for s in(-1,1):
    M=drej((0,1,0),s*9)@drej((1,0,0),5); c=(s*.0338,1.6625,.1155); G.ring('glas',c,.0236,.00155,M,MESS,'metal',n=36,m=7)
    for r0,r1,a0,a1 in((.0158,.0196,112,158),(.0160,.0192,166,176)): u=np.radians(np.linspace(a0,a1,9)); b=np.sin(np.linspace(0,np.pi,9))*.5+.5; G.flade('glans',np.array([[((r0+r1)/2+w*(r1-r0)/2*k)*np.array((np.cos(q),np.sin(q),0)) for w in(-1,1)] for q,k in zip(u,b)])@M.T+np.array(c),'#ffffff','glas')
    G.roer('stang',[(s*.0565,1.6665,.1105),(s*.0720,1.6680,.0880),(s*.0905,1.6675,.0200),(s*.0965,1.6655,-.0060),(s*.0935,1.6480,-.0260)],.0013,MESS,'metal',n=6,k=16)
G.roer('bro',[(-.0108,1.6665,.1185),(-.0050,1.6715,.1215),(.0050,1.6715,.1215),(.0108,1.6665,.1185)],.0014,MESS,'metal',n=6,k=9)
# ---------- hat ----------
HM=drej((0,0,1),-4.5)@drej((1,0,0),-3.); HC=np.array((.0015,1.7265,-.004)); hl=lambda p:(p-A(*HC))@HM.astype(F)
def puld(q,ud=0.):
    y=np.clip(q[...,1],-.01,.13); rx=.0925-.13*y; rz=.1130-.115*y; k=np.sqrt((q[...,0]/rx)**2+(q[...,2]/rz)**2); d=(k-1)*rx
    d=smax(d,q[...,1]-.112+.10*np.maximum(-q[...,2],0)*.35,.032); a=np.stack([np.abs(q[...,0]),q[...,1],q[...,2]],-1)
    d=smax(d,-ell(a,(0,.134,-.004),(.026,.036,.094)),.022); return smax(d,-ell(a,(.066,.100,.088),(.026,.036,.044)),.024)-ud
def hat(p):
    q=hl(p); x,y,z=q[...,0],q[...,1],q[...,2]; b=.024*(np.abs(x)/.15)**2.3-.016*np.clip(z/.17,0,1.2)**2+.004*np.clip(-z/.17,0,1.2)**2; k=np.sqrt((x/.152)**2+(z/.176)**2)
    s=smax(np.abs(y-b)-.0019,(k-1)*.152,.0022); s=np.minimum(s,np.sqrt((y-b)**2+((k-1)*.152+.0015)**2)-.0029); return smin(s,smax(puld(q),b-.0015-y,.002),.007)
G.felt('hat',hat,(-.165,1.695,-.190),(.165,1.862,.185),.0019*HUR,HAT,'stof',(HC,HC+HM[:,1]*.1,.016,'kuppel'),'hoved',.0005)
G.felt('hatbaand',lambda p:(lambda q:smax(puld(q,.0020),np.abs(q[...,1]-.0180)-.0135,.0010))(hl(p)),(-.100,1.722,-.122),(.102,1.772,.116),.0014*HUR,BAAND,'stof',(HC,HC+HM[:,1]*.1,.010),'hoved',.0003)
def sloejfe(p): q=hl(p); d=boks(q,(.0930,.0212,.004),(.0042,.0108,.0135),.002); return np.minimum(d,boks(q,(.0950,.0212,.004),(.0045,.0116,.0035),.0015))
G.felt('hatsloejfe',sloejfe,(.080,1.722,-.02),(.108,1.768,.03),.0013*HUR,BAAND,'stof',(HC,HC+HM[:,1]*.1,.010),'hoved',.0003)
# ---------- krop, skjorte og vest ----------
def krop(p):
    t=ell(p,(0,1.315,-.006),(.168,.175,.110)); t=smin(t,ell(p,(0,1.120,.016),(.150,.150,.120)),.075); t=smin(t,ell(p,(0,.965,-.004),(.158,.110,.114)),.06)
    q=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); t=smin(t,kap(q,(0,1.430,-.016),(.130,1.424,-.014),.056),.045); return smin(t,kap(p,(0,1.42,-.014),(0,1.492,-.012),.060,.054),.032)
def vhals(p):
    """under 0 inde i åbningen ved hals og bryst"""
    x=np.abs(p[...,0]); y,z=p[...,1],p[...,2]; v=smax((x-.008-(y-1.232)*.385)*.93,1.232-y,.004); v=smax(v,-(z+.020),.006); n=smax(np.sqrt(x*x+(z+.012)**2)-.0765,1.452-y,.004); return np.minimum(v,n)
def vest(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; a=np.abs(x); q=np.stack([a,y,z],-1); d=krop(p); fr=ss(.0,.03,z); v=vhals(p)
    e=.0020*ss(-.0128,-.0116,x)*(1-ss(.02,.09,x))*fr*(1-ss(1.22,1.25,y))                                      # overlæg ved knapperne
    rv=ss(1.235,1.262,y); e=np.maximum(e,.0036*(1-ss(.0270,.0285,v+.006*np.sin(np.clip((y-1.30)/.09,0,1)*np.pi)))*rv*ss(-.01,.02,z))          # revers
    lx=a-.083; ly=y-1.074-lx*.13; e=np.maximum(e,.0030*(1-ss(.0390,.0402,np.abs(lx)))*(1-ss(.0062,.0074,np.abs(ly)))*fr)                              # lommer
    fold=.0016*np.sin(y*52+a*22+2*np.sin(x*17))*ss(.05,.15,a)*(1-ss(1.16,1.28,y)); s=smax(d-.0105-e+fold,-(d-.0025),.0012); s=smax(s,-v,.0030)
    s=smax(s,-ell(q,(.2300,1.360,-.014),(.0800,.122,.115)),.0040); yb=.984-fr*(.058*np.exp(-((a-.047)/.034)**2)-.010*np.exp(-(a/.012)**2)); return smax(s,yb-y,.0025)
def skjorte(p): x,y,z=p[...,0],p[...,1],p[...,2]; return smax(krop(p)-.0022-.0016*ss(-.0112,-.0104,x)*(1-ss(.0104,.0112,x))*ss(.03,.05,z),np.maximum(1.13-y,y-1.505),.003)
G.felt('skjorte',skjorte,(-.20,1.125,-.14),(.20,1.512,.14),.0042*HUR,SKJ,'stof',((0,1.1,0),(0,1.5,0),.018),krop_v,.0008)
G.felt('vest',vest,(-.190,.905,-.140),(.190,1.500,.152),.0023*HUR,VEST,'uld',((0,.9,0),(0,1.5,0),.050),krop_v,.00045)
for i,y in enumerate((1.206,1.163,1.120,1.077,1.034)):
    p,n=G.bagfra(.0015,y); M=akse((0,0,0),n); G.omdr('knap',[(.0080,0),(.0084,.0026),(.0078,.0040),(.0060,.0042),(.0052,.0034),(.0001,.0035)],p-n*.0004,M,'#2a1410','blank',krop_v,18); 
    if i==2: KNAP=p+n*.003
for y in(1.300,1.352,1.404):
    p,n=G.bagfra(0,y); G.omdr('skjorteknap',[(.0050,0),(.0052,.0008),(.0045,.0018),(.0001,.0016)],p,akse((0,0,0),n),'#f6f3ea','blank',krop_v,12)
# urkæde fra knap til lomme
L=[KNAP]
for t in np.linspace(.12,1,9): x=.0015+.078*t; y=1.120-.046*t-.052*np.sin(np.pi*t)*(1-.25*t); p,n=G.bagfra(x,y); L.append(p+n*.0022)
G.roer('urkaede',L,.0014,MESS,'metal',krop_v,6,46)
# ---------- ærmer ----------
def om(v,s):
    def f(p):
        a,b,c=np.array(S(s)),np.array(E(s)),np.array(H(s)); u=enh(b-a); w=enh(c-b); L1=np.linalg.norm(b-a); t=(p-a)@u; k=ss(-.032,.032,(p-b)@enh(u+w)); br=(1-ss(-.012,.075,t)); return {'bryst':br,'arm'+v:(1-br)*(1-k),'albue'+v:(1-br)*k}
    return f
def aerme(s):
    a,b,c=S(s),E(s),H(s); a0=mel(a,b,.02); f=mel(b,c,.33); u=enh(np.array(b)-np.array(a)); fr=np.random.default_rng(5+s).random(4)*6
    def d(p):
        q=smin(kap(p,a0,b,.0600,.0510),kap(p,b,f,.0520,.0490),.022); t=(p-A(*a))@u.astype(F); m=ss(.10,.24,t)*(1-ss(.27,.40,t)*.4); w=(p-A(*a))@A(*np.cross(u,(s,0,.2)))
        q=q+.0036*m*np.sin(t*118+w*46+fr[0]+1.6*np.sin(w*40+fr[1])); q=q+.0020*(1-m)*np.sin(t*60+w*34+fr[2]); q=q-.0045*np.exp(-((t-.178)/.030)**2)-.0040*np.exp(-((t-.128)/.024)**2)      # poser over og under ærmeholderen
        return q+.0110*np.exp(-((t-.152)/.0085)**2)
    return d
for v,s in(('V',1),('H',-1)):
    a,b,c=np.array(S(s)),np.array(E(s)),np.array(H(s)); lo=np.minimum(np.minimum(a,b),c)-.072; hi=np.maximum(np.maximum(a,b),c)+.072; G.felt('aerme'+v,aerme(s),lo,hi,.0032*HUR,SKJ,'stof',(a,b,.018),om(v,s),.0007)
    M=akse(a,b); q=mel(a,b,.152/np.linalg.norm(b-a)); G.omdr('holder'+v,[(.0460,-.0062),(.0528,-.0066),(.0538,0),(.0528,.0066),(.0460,.0062)],q,M,BAAND,'glat',om(v,s),28)
    MF=akse(b,c); m=mel(b,c,.335); G.felt('opslag'+v,lambda p,m=m,MF=MF,s=s:np.minimum(cyl(p,m,.0535,.0195,.006,MF),cyl(p,tuple(np.array(m)-MF[:,1]*.007),.0555,.0110,.005,MF))+.0011*np.sin(((p-A(*m))@MF.astype(F))[...,0]*95+s),np.array(m)-.075,np.array(m)+.075,.0026*HUR,SKJ,'stof',(b,c,.018),'albue'+v,.0006)
    G.felt('underarm'+v,lambda p,c=c,b=b:kap(p,mel(b,c,.25),c,.0400,.0265),np.minimum(b,c)-.05,np.maximum(b,c)+.05,.0032*HUR,LAER,'stof',(b,c,.034),'albue'+v,.0006)
# ---------- hænder af træ ----------
def haand(s,kr=(10,16,14)):
    c=np.array(H(s)); w=enh(c-np.array(E(s))); w=enh(w+np.array((0,-.30,.12))); ind=enh(np.array((-s*1.,-.10,.16))); z=enh(-ind+w*(ind@w)); x=np.cross(w,z); M=np.stack([x,w,z],1)     # x: på tværs, y: ud ad fingrene, z: håndryggen udad
    x*=np.sign(x[2])*1. if abs(x[2])>.1 else 1.; M=np.stack([x,w,np.cross(x,w)],1); ryg=np.sign(M[:,2]@np.array((s*1.,0,0))); led=[]
    for bx,l,r in((-.0290,.050,.0076),(-.0100,.064,.0084),(.0098,.070,.0086),(.0288,.063,.0082)):
        p=np.array((bx*1.,.090-(abs(bx)>.02)*.004,0.)); a=0.; kaede=[p.copy()]
        for g,f in zip(kr,(.46,.31,.25)): a+=np.radians(g*(1.15 if bx<0 else 1)); p=p+np.array((bx*.10,np.cos(a),-np.sin(a)*ryg))*l*f*1.12; kaede.append(p.copy())
        led.append((kaede,r))
    tm=[np.array((.031,.030,-.004*ryg)),np.array((.050,.056,-.013*ryg)),np.array((.057,.083,-.022*ryg))]
    def d(p):
        q=(p-A(*c))@M.astype(F); h=boks(q,(0,.054,0),(.0375,.0365,.0135),.0125); h=smin(h,ell(q,(.020,.034,-.004*ryg),(.020,.026,.015)),.012); h=smin(h,kap(q,(0,.012,0),(0,.034,0),.0165,.021),.010)
        for L,r in led:
            for i in range(3): h=np.minimum(h,smax(kap(q,tuple(L[i]),tuple(L[i+1]),r*(1.04-.10*i),r*(.96-.10*i)),.0016+r*.30-np.minimum((q-A(*L[i]))@enh(L[i+1]-L[i]).astype(F),(A(*L[i+1])-q)@enh(L[i+1]-L[i]).astype(F)+(9 if i==2 else 0)),.0022))
            for i in range(3): h=np.minimum(h,lg(q-A(*L[i]))-r*(.86-.08*i))
        for i in range(2): h=np.minimum(h,kap(q,tuple(tm[i]),tuple(tm[i+1]),.0100-.0012*i,.0088-.0012*i))
        return np.minimum(h,lg(q)-.0225)
    return d,c,w
for v,s in(('V',1),('H',-1)): d,c,w=haand(s); m=c+w*.075; G.felt('haand'+v,d,m-.115,m+.115,.0021*HUR,'#e8b98a','trae',(c,c+w,.055),'haand'+v,.0005)
# ---------- bukser og sko ----------
def bukser(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; a=np.abs(x); q=np.stack([a,y,z],-1); h=ell(p,(0,.968,-.004),(.166,.115,.121)); b=smin(kap(q,(.080,.930,-.004),(.092,.520,.010),.0960,.0700),kap(q,(.092,.520,.010),(.099,.060,-.014),.0700,.0630),.05)
    dx=a-np.interp(y,[.06,.52,.93],[.099,.092,.080]).astype(F); b=b-.0042*np.exp(-(dx/.0085)**2)*(1-ss(.78,.90,y)); fo=.0042*np.sin(y*84+dx*24*np.sign(x)+np.sign(x))*(1-ss(.10,.26,y)); fo=fo+.0022*np.sin(y*46+dx*34)*np.exp(-((y-.52)/.10)**2)+.0020*np.sin(y*24+z*40)*ss(.5,.8,y)
    return smax(smax(smin(h,b+fo,.030),y-1.010,.004),.050+.30*np.clip(z,0,.08)-y,.004)
G.felt('bukser',bukser,(-.185,.030,-.130),(.185,1.018,.128),.0048*HUR,BUKS,'uld',((0,0,0),(0,1,0),.050),'hofter',.0010)
for s in(-1,1):
    M=drej((0,1,0),s*8); c=np.array((s*.102,0,-.012)); lok=lambda p,c=c,M=M:(p-A(*c))@M.astype(F)
    def spor(q,u=0.): x,z=q[...,0],q[...,2]; a=np.sqrt((x/(.0345+u))**2+((z+.030)/(.040+u))**2)-1; b=np.sqrt((x/(.0430+u))**2+((z-.098)/(.080+u))**2)-1; return smin(a*.035,b*.043,.020)
    def sko(p,lok=lok): q=lok(p); d=smin(ell(q,(0,.052,-.030),(.0350,.052,.044)),kap(q,(0,.082,-.010),(0,.046,.082),.0330,.0300),.03); d=smin(d,ell(q,(0,.036,.128),(.0410,.0300,.0540)),.030); t=q[...,2]-.118-.35*q[...,0]**2/.04; return smax(d-.0014*(1-ss(.0,.0025,t)),.012-q[...,1],.003)
    lo=c+np.array((-.075,0,-.095)); hi=c+np.array((.075,.135,.205)); G.felt('sko',sko,lo,hi,.0030*HUR,SKO,'blank',None,'hofter',.0006)
    G.felt('saal',lambda p,lok=lok:(lambda q:np.minimum(smax(spor(q,.004),np.abs(q[...,1]-.0095)-.0060,.002),smax(smax(spor(q,.003),q[...,2]+.002,.002),np.abs(q[...,1]-.0060)-.0060,.002)))(lok(p)),lo-.004,hi*np.array((1,.25,1))+.004,.0030*HUR,SAAL,'glat',None,'hofter',.0006)
# ---------- flip og butterfly ----------
def flip(s_):
    G1=[]; n=46
    for t in np.linspace(-1,1,n):
        v=t*np.pi*.965; a=abs(t); hul=np.array((np.sin(v),0,-np.cos(v))); top=np.array((0,1.5245+.010*(1-a),-.010))+hul*np.array((.0605,1,.0625)); ud=.0125+.0015*a; pt=ss(.70,.97,a); ned=.0340+.0270*pt
        bund=np.array((0,top[1]-ned,-.010))+hul*np.array((.0605+ud,1,.0625+ud+.004*pt))+np.array((np.sign(t)*.018*pt,0,.002*pt)); midt=(top+bund)/2+hul*np.array((.0030,0,.0030)); inde=np.array((0,1.488,-.010))+hul*np.array((.0590,1,.0600))
        G1.append([inde,top-hul*.0012+np.array((0,-.004,0)),top+np.array((0,.0012,0)),top+hul*.0022+np.array((0,-.003,0)),midt,bund,bund-hul*.0022+np.array((0,.001,0)),midt-hul*.0022])
    return np.array(G1)
g=flip(0); U=np.stack([np.repeat(np.linspace(0,22,g.shape[0])[:,None],g.shape[1],1),np.repeat(np.linspace(0,4,g.shape[1])[None],g.shape[0],0)],-1); G.flade('flip',g,SKJ,'stof',krop_v,U=U); G.flade('flipkant',np.stack([g[0],np.broadcast_to(g[0].mean(0),g[0].shape)]),SKJ,'stof',krop_v,vend=True,U=np.stack([g[0],np.broadcast_to(g[0].mean(0),g[0].shape)])[...,1:]*55); G.flade('flipkant',np.stack([g[-1],np.broadcast_to(g[-1].mean(0),g[-1].shape)]),SKJ,'stof',krop_v,U=np.stack([g[-1],np.broadcast_to(g[-1].mean(0),g[-1].shape)])[...,1:]*55)
BC=np.array((0,1.4950,.0800))
def butter(p):
    q=p-A(*BC); x=np.abs(q[...,0]); y,z=q[...,1],q[...,2]-.10*0; zb=z+x*x*2.4; h=.0080+.0225*ss(.004,.054,x)+.0010*np.cos(x*0); d=smax(np.abs(y)-h,x-.0580+.0035*np.cos(y*70),.004); fold=.0022*np.cos(y*330)*(1-ss(.012,.044,x)); s=smax(d,np.abs(zb)-.0052-.0022*np.sin(np.clip(x/.058,0,1)*np.pi)+fold,.0030)
    return np.minimum(s,boks(q,(0,0,.0040),(.0088,.0112,.0085),.0050))
G.felt('butterfly',butter,BC-np.array((.066,.040,.034)),BC+np.array((.066,.040,.022)),.0011*HUR,'#d99a28','stof','xy.018',krop_v,.00028)
# ---------- målebånd om halsen ----------
def baand():
    f=lambda x,y,l:(lambda q:q[0]+q[1]*l)(G.bagfra(x,y)); bx=lambda y:np.interp(y,[1.0,1.24,1.36,1.42],[.073,.080,.089,.096]); hl=lambda y:.0046+.0034*float(ss(1.30,1.38,y)); V=[f(bx(y),y,hl(y)) for y in(1.060,1.12,1.18,1.24,1.30,1.36,1.41,1.44)]; R=[f(-bx(y)-.001,y,hl(y)) for y in(1.44,1.41,1.36,1.30,1.24,1.18,1.12,1.06,1.00)]
    ov=lambda x,z,l:(lambda p:np.array((x,p,z)))(next(y for y in np.arange(1.56,1.40,-.0008) if G.alt(A(x,y,z)[None])[0]<l)); top=[ov(.0965,.028,.0075),ov(.0960,-.006,.0065),ov(.0880,-.040,.0055),(.0600,1.5090,-.0730),(0,1.5130,-.0870)]; H_=[np.array((-q[0],q[1],q[2])) for q in top[:-1]][::-1]; P=spline(V+top+H_+R,190); t=np.gradient(P,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True)
    e=.002; N=np.array([(G.alt((A(*(p+np.eye(3)[i]*e)))[None])-G.alt((A(*(p-np.eye(3)[i]*e)))[None]))[0] for p in P for i in range(3)]).reshape(-1,3); N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    for _ in range(6): N=(N+np.roll(N,1,0)+np.roll(N,-1,0)); N/=np.linalg.norm(N,axis=1,keepdims=True)
    B=np.cross(t,N); B/=np.linalg.norm(B,axis=1,keepdims=True); N=np.cross(B,t); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; b=.0088; G1=np.stack([P-B*b+N*.0006,P+B*b+N*.0006,P+B*b-N*.0006,P-B*b-N*.0006],1); return G1,L
g,L=baand(); U=np.stack([np.repeat((L/.10)[:,None],4,1),np.repeat(np.array([0,1,1,0.])[None],len(L),0)],-1)
for i,j,vend in((0,1,True),(2,3,True)): G.flade('maalebaand',g[:,[i,j]],'#ffffff','maal',krop_v,U=U[:,[i,j]],vend=vend)
# ---------- nålepude på venstre underarm ----------
b,c=np.array(E(1)),np.array(H(1)); w=enh(c-b); m=mel(b,c,.78); ud=enh(np.array((.55,.75,.30))-w*(np.array((.55,.75,.30))@w)); M=np.stack([np.cross(ud,w),ud,w],1); pc=np.array(m)+ud*.031
G.omdr('pudebaand',[(.0300,-.0060),(.0318,-.0062),(.0318,.0062),(.0300,.0060)],m,akse(b,c),SORT,'glat','albueV',26)
G.felt('pude',lambda p:ell(p,pc,(.0205,.0150,.0225),M)+.0012*np.sin(np.arctan2(((p-A(*pc))@M.astype(F))[...,0],((p-A(*pc))@M.astype(F))[...,2])*6),pc-.034,pc+.034,.0019*HUR,'#a81a25','stof',(pc,pc+ud,.012,'kuppel'),'albueV',.0004)
r=np.random.default_rng(4)
for i,f in enumerate(('#f3c63a','#2f7fd0','#ffffff','#2fae72','#ef6a3a','#f3c63a','#ffffff')):
    a=i*2.4; q=.0045+.0052*np.sqrt(i); o=pc+M@np.array((np.cos(a)*q,.0132-q*.25,np.sin(a)*q)); n=enh(M@np.array((np.cos(a)*.35,1,np.sin(a)*.35))); G.roer('naal',[o,o+n*.013],.00055,'#d8d8d8','metal','albueV',5,2,False); G.kugle('naalehoved',o+n*.014,.0024,f,'blank','albueV',10)
G.skygge()
PIV=np.array((0,1.545,-.006),F)
for d in G.dele:
    n=[k['n'] for k in G.knogler].index('hoved'); w=((d['J']==n)*d['W']).sum(1)[:,None]; d['P']=(PIV+(d['P']-PIV)*(1+.10*w)).astype(F)
# ---------- bevægelser ----------
def klip(navn,T,spor): G.klip.append(dict(navn=navn,T=[float(t) for t in T],spor={k:[[float(x) for x in q] for q in v] for k,v in spor.items()}))
T=np.linspace(0,6,25); si=lambda n,f=0:np.sin(T/6*2*np.pi*n+f)
kig=[8*np.exp(-((t-1.9)/.7)**2)-10*np.exp(-((t-4.2)/.8)**2) for t in T]
klip('idle',T,dict(hofter=[euler(0,.8*a,.9*b) for a,b in zip(si(1),si(1,.6))],ryg=[euler(.5*a,0,-.7*b) for a,b in zip(si(2),si(1,.6))],bryst=[euler(-.9*a,.8*b,-.5*c) for a,b,c in zip(si(2),si(1,.4),si(1,.6))],hals=[euler(.5*a,k*.35,0) for a,k in zip(si(2),kig)],hoved=[euler(1.0*a+.4,k*.65,.8*b) for a,k,b in zip(si(1,1.),kig,si(1,2))],
  armV=[euler(1.0*a,0,.8+.8*b) for a,b in zip(si(1,.3),si(2))],armH=[euler(1.1*a,0,-.8-.8*b) for a,b in zip(si(1,2.3),si(2))],albueV=[euler(-1.4*a,0,0) for a in si(1,1.1)],albueH=[euler(-1.4*a,0,0) for a in si(1,2.8)],haandV=[euler(1.5*a,0,0) for a in si(1,.9)],haandH=[euler(1.5*a,0,0) for a in si(1,2.6)]))
T2=[0,.22,.45,.68,.92,1.2,1.55]; klip('agree',T2,dict(hoved=[euler(a) for a in(0,11,2,10,3,2,0)],hals=[euler(a) for a in(0,5,2,5,2,1,0)],bryst=[euler(a) for a in(0,3,3.5,4,3,1.5,0)],armH=[euler(a,0,-1) for a in(0,-3,-5,-5,-4,-2,0)],albueH=[euler(a) for a in(0,-6,-10,-10,-7,-3,0)]))
# vink med højre arm: albuen op foran, hånden svinger
f0=np.array(H(-1))-np.array(E(-1)); T3=[0,.30,.55,.80,1.05,1.30,1.55,1.80,2.10,2.50]; op=[0,.75,1,1,1,1,1,1,.6,0]; sv=[0,0,16,-14,16,-14,16,-6,0,0]; AR,AL,HA=[],[],[]
nul=np.array((0,0,0,1.)); 
def lerpq(a,b,t): b=b if a@b>0 else -b; q=a*(1-t)+b*t; return q/np.linalg.norm(q)
for o,v in zip(op,sv):
    ar=euler(-16*o,0,-20*o); ret=enh((-.30+np.sin(np.radians(v))*.8,1.0,.42)); al=bue(f0,qv(konj(ar),ret)); al=lerpq(nul,al,o); AR.append(ar); AL.append(al); HA.append(kgang(kv(f0,-62*o),nul))
klip('vink',T3,dict(armH=AR,albueH=AL,haandH=HA,hoved=[euler(a,0,b) for a,b in zip((0,3,4,4,4,4,4,3,1,0),(0,3,5,5,5,5,5,4,2,0))],bryst=[euler(1*o,0,-1.5*o) for o in op]))
G.gem(sys.argv[1] if len(sys.argv)>1 else 'ud/jonas')
