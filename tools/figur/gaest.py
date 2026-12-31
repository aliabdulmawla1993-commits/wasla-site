# Gæster og personale i sommertøj til vores 3D-steder (ferieøen, butikkerne). Menneskekroppe af afstandsfelter med 19 knogler; stillingerne laves i cases/gaester.js.
# python3 gaest.py ud/anna anna 1.0   &&   GROV=2 node pak.mjs ud/anna ud/anna.glb
import sys; from figur import *
NAVN=sys.argv[2] if len(sys.argv)>2 else 'anna'; HUR=float(sys.argv[3]) if len(sys.argv)>3 else 1.
SPEC=dict(
 anna =dict(k=1,hud='#c98f68',haar='#3a2218',fris='langt',toej=['kjole','hat','sandaler'],kjole='#1f7f86',kant='#f5ead2'),
 bella=dict(k=1,hud='#e9bd9c',haar='#a9743c',fris='knold',toej=['badedragt','briller'],drag='#e2603f'),
 maja =dict(k=1,hud='#8a5636',haar='#1d1310',fris='knold',toej=['badedragt','skoert'],drag='#f3c33c',skoert='#f7efe0'),
 malik=dict(k=0,hud='#b97f56',haar='#1c1411',fris='kort',toej=['skjorte','shorts','sandaler','skaeg'],skjorte='#f4efe4',shorts='#2f6f8c'),
 oskar=dict(k=0,hud='#eac3a4',haar='#c79a5b',fris='kort',toej=['badeshorts','briller'],shorts='#f2653f'),
 sofie=dict(k=1,hud='#e3b28f',haar='#b98748',fris='langt',toej=['kjole','sandaler'],kjole='#f1e9da',kant='#e2603f'),
 emil =dict(k=0,hud='#dfae8c',haar='#5d3b21',fris='kort',toej=['skjorte','bukser','sandaler'],skjorte='#dbe6ea',bukser='#bfa77f'),
 clara=dict(k=1,hud='#e6b698',haar='#7d3520',fris='langt',toej=['strik','bukser','sko'],strik='#e8dabd',bukser='#33507a'),
 david=dict(k=0,hud='#a8724c',haar='#1d1512',fris='kort',toej=['strik','bukser','sko','skaeg'],strik='#46624c',bukser='#2c313b'),
 leo  =dict(k=1,hud='#efc6a8',haar='#8f5f30',fris='kort',barn=1,toej=['strik','bukser','sko'],strik='#d2402f',bukser='#38608c'),
 ida  =dict(k=1,hud='#8a5636',haar='#1a110d',fris='fletning',barn=1,toej=['strik','bukser','sko'],strik='#f2bd3a',bukser='#6b4a96'),
 vera =dict(k=1,hud='#efc6a8',haar='#b98748',fris='knold',toej=['strik','bukser','sko','laese'],strik='#7f8f86',bukser='#3a4252'),
 amal =dict(k=1,hud='#d8a27a',haar='#1a1210',fris='knold',toej=['strik','bukser','sko','toerklaede'],strik='#6f5470',bukser='#2c313b',klaede='#cbb799'),
 bo   =dict(k=0,hud='#eac3a4',haar='#a8a39b',fris='kort',toej=['strik','bukser','sko','laese'],strik='#6b6f76',bukser='#3b3f47'),
 jens =dict(k=0,hud='#dfae8c',haar='#5d3b21',fris='kort',toej=['strik','bukser','sko'],strik='#8c4a35',bukser='#33507a'),
 tjener=dict(k=0,hud='#6d4229',haar='#17100d',fris='kort',toej=['skjorte','bukser','forklaede','sko'],skjorte='#f7f5ef',bukser='#26333b',forklaede='#1c6b77'),
 noor =dict(k=1,hud='#d8a27a',haar='#2a1812',fris='fletning',barn=1,toej=['tshirt','badeshorts'],skjorte='#f6c445',shorts='#e2603f'))
Q=SPEC[NAVN]; K_=Q['k']; TJ=Q['toej']; BARN=Q.get('barn',0); G=Figur(NAVN); mel=lambda a,b,t:np.array(a)*(1-t)+np.array(b)*t; har=lambda n:n in TJ
sx=.78 if BARN else .84 if K_ else .945; tyk=.80 if K_ else 1.
NK,HO=A(0,1.492,-.010),A(0,1.640,.014); SK=A(.182*sx,1.428,-.014); AL=SK+A(.150,-.215,-.006); HA=AL+A(.122,-.205,.026); HF,KN,AN=A(.090,.945,0),A(.098,.512,.012),A(.102,.090,-.016)
sp=lambda p:np.concatenate([np.abs(p[...,:1]),p[...,1:]],-1); fw=enh(HA-AL)
# ---------- knogler ----------
B=G.knogle; B('hofter',None,(0,.97,0)); B('ryg','hofter',(0,1.10,-.010)); B('bryst','ryg',(0,1.26,-.012)); B('hals','bryst',NK); B('hoved','hals',(0,1.560,.000))
for n,s in(('V',1),('H',-1)):
    m=lambda v:np.array(v)*[s,1,1]; B('skulder'+n,'bryst',m(SK-A(.090*sx,-.004,0))); B('arm'+n,'skulder'+n,m(SK)); B('albue'+n,'arm'+n,m(AL)); B('haand'+n,'albue'+n,m(HA)); B('laar'+n,'hofter',m(HF)); B('knae'+n,'laar'+n,m(KN)); B('fod'+n,'knae'+n,m(AN))
def vgt(p,ben=1.,arm=1.):
    """hvilke knogler følger et punkt på kroppen"""
    y=p[:,1]; q=sp(p); s=p[:,0]>0; ta=(q-SK)@A(*enh(AL-SK)); te=(q-AL)@A(*enh(HA-AL)); ud=q[:,0]-(SK[0]-.062)
    a=ss(-.045,.060,ta)*ss(-.030,.030,torso(p)-np.minimum(arme(p),haand(q,1)))*(y>.70)*arm if arm else 0*y; al=ss(-.040,.040,te); hd=ss(-.022,.022,(q-HA)@A(*fw))
    l=ss(1.005,.865,y)*ss(-.004,.038,q[:,0]+.02*(y<.86))*ben*(1-a); kn=ss(.572,.452,y); an=ss(.120,.066,y); r=1-a-l; hv=ss(1.545,1.590,y); hl=ss(1.455,1.520,y); br=ss(1.13,1.27,y); rg=ss(.985,1.10,y); sk=ss(.055,.135,q[:,0])*ss(1.30,1.40,y)*.45
    W=dict(hoved=r*hv,hals=r*(1-hv)*hl,bryst=r*(1-hv)*(1-hl)*br*(1-sk),ryg=r*(1-br)*rg,hofter=r*(1-rg))
    for n,m in(('V',s),('H',~s)): W['skulder'+n]=m*r*(1-hv)*(1-hl)*br*sk; W['arm'+n]=m*a*(1-al); W['albue'+n]=m*a*al*(1-hd); W['haand'+n]=m*a*al*hd; W['laar'+n]=m*l*(1-kn); W['knae'+n]=m*l*kn*(1-an); W['fod'+n]=m*l*kn*an
    return W
# ---------- kroppen ----------
def torso(p):
    q=sp(p)
    if K_:
        d=ell(p,(0,1.322,-.006),(.140,.166,.099)); d=smin(d,ell(p,(0,1.120,-.002),(.112,.140,.084)),.060); d=smin(d,ell(p,(0,.962,-.006),(.164,.112,.114)),.070); d=smin(d,kap(q,(0,1.424,-.016),SK+A(-.012,-.004,0),.052,.047),.045)
        if not BARN: d=smin(d,ell(q,(.066,1.318,.078),(.059,.058,.050)),.032)
        return smin(d,ell(q,(.076,.930,-.070),(.080,.084,.070)),.045)
    d=ell(p,(0,1.332,-.006),(.164,.176,.113)); d=smin(d,ell(p,(0,1.105,.000),(.140,.150,.098)),.065); d=smin(d,ell(p,(0,.972,-.006),(.158,.112,.116)),.070); d=smin(d,kap(q,(0,1.422,-.016),SK+A(-.012,-.004,0),.061,.058),.045)
    return smin(smin(d,ell(q,(.070,1.362,.076),(.074,.050,.034)),.034),ell(q,(.074,.930,-.066),(.078,.080,.068)),.045)
def arme(p):
    q=sp(p); a=smin(kap(q,SK,AL,.050*tyk,.040*tyk),ell(q,mel(SK,AL,.12)-A(.004,0,0),(.052*tyk,.066,.053*tyk)),.022); a=smin(a,ell(q,mel(SK,AL,.52)+A(0,0,.006),(.044*tyk,.080,.046*tyk)),.022); f=kap(q,AL,HA,.038*tyk,.0262*max(tyk,.88)); f=smin(f,ell(q,mel(AL,HA,.26),(.041*tyk,.070,.041*tyk)),.02); return smin(a,f,.018)
def benene(p):
    q=sp(p); d=smin(kap(q,HF,KN,.078,.051),ell(q,mel(HF,KN,.45)+A(0,0,.012),(.068,.170,.069)),.03); d=smin(d,ell(q,KN+A(0,.004,.016),(.043,.050,.042)),.02); d=smin(d,kap(q,KN,AN,.046,.0300),.02); return smin(d,ell(q,mel(KN,AN,.32)+A(.002,0,-.018),(.048,.108,.050)),.022)
def foden(p):
    q=sp(p); d=smin(ell(q,AN+A(0,-.052,-.030),(.031,.036,.036)),kap(q,AN+A(0,-.012,-.004),AN+A(.004,-.054,.082),.032,.024),.022); d=smin(d,ell(q,AN+A(.004,-.066,.090),(.041,.022,.055)),.018)
    for i,(x,z,r) in enumerate(((-.026,.150,.0128),(-.008,.155,.0098),(.007,.150,.0092),(.0205,.141,.0086),(.0325,.128,.0080))): d=smin(d,kap(q,AN+A(x*.95,-.070,.105),AN+A(x,-.076,z),r,r*.92),.006)
    return smax(d,.0015-p[...,1],.004)
def hovedet(p):
    q=sp(p); d=ell(p,HO+A(0,.014,-.010),(.0735,.097,.0930)); d=smin(d,ell(p,HO+A(0,-.058,.026),(.050 if K_ else .056,.045,.055)),.036); d=smin(d,ell(q,HO+A(.034,-.020,.048),(.030,.033,.030)),.028); d=smin(d,ell(p,HO+A(0,-.092,.056),(.020,.013,.017)),.020)
    d=smin(d,kap(p,HO+A(0,.018,.080),HO+A(0,-.012,.0965),.0070,.0085),.012); d=smin(d,ell(p,HO+A(0,-.0190,.0965),(.0118,.0098,.0118)),.008); o=ell(q,HO+A(.0765,-.012,-.008),(.0085,.0285,.0175)); return smin(d,o,.007)
def halsen(p): return kap(p,NK-A(0,.055,.004),HO+A(0,-.050,-.012),.056*tyk+.002,.050*tyk+.002)
def krop(p): return smin(smin(smin(torso(p),halsen(p),.036),arme(p),.034),smin(benene(p),foden(p),.018),.036)
def hudf(p): return smin(krop(p),hovedet(p),.020)
def haand(p,s):
    """åben, afslappet hånd. u: x mod tommelen, y ud ad hånden, z den vej fingrene bøjer"""
    W=HA*[s,1,1]; a=enh(fw*[s,1,1]); c=enh(A(-s,0,.10)-a*(a@A(-s,0,.10))); t=np.cross(a,c); t=t if t[2]>0 else -t; q=p-A(*W); u=np.stack([q@A(*t),q@A(*a),q@A(*c)],-1); k=.92 if K_ else 1.; u=u/k
    d=smin(kap(u,(0,-.05,0),(0,.020,0),.0262,.0262),boks(u,(0,.062,0),(.035,.034,.0115),.0115),.018); d=smin(d,ell(u,(.024,.040,.010),(.017,.030,.016)),.012)
    for j,(x,l) in enumerate(((.029,.070),(.0098,.079),(-.0098,.073),(-.028,.057))):
        y0=.094-.006*abs(j-1.2); g=lambda r:(x*(1+.16*r),y0+l*r*(1-.10*r),l*(.42+.05*j)*r*r+.002); d=smin(d,np.minimum(kap(u,g(0),g(.52),.0100,.0090),kap(u,g(.52),g(1),.0090,.0076)),.0045)
    return smin(d,smin(kap(u,(.033,.030,.010),(.047,.060,.020),.0122,.0108),kap(u,(.047,.060,.020),(.043,.090,.030),.0106,.0088),.006),.006)*k
HUD=Q['hud']; rod=lin(HUD)*[1.05,.72,.66]
def hudfarve(P,n):
    """lidt rødere kinder, næse, albuer, knæ og fingre"""
    q=sp(P); r=.75*np.exp(-(lg((q-(HO+A(.040,-.026,.066)))/A(.020,.017,.03))**2))+.5*np.exp(-(lg((P-(HO+A(0,-.02,.106)))/A(.014,.012,.02))**2))+.35*np.exp(-(lg((q-KN-A(0,0,.05))/A(.04,.045,.03))**2))+.35*np.exp(-(lg((q-AL)/A(.035,.035,.035))**2)); return lin(HUD)*(1-.62*np.clip(r,0,1))[:,None]+rod*(.62*np.clip(r,0,1))[:,None]
hs=lambda p:(sp(p)-HA)@A(*fw)
def hudstykke(navn,f,lo,hi,h,behold,fejl):
    """et stykke hud: hele fladen regnes, og kun trekanterne i behold(p) gemmes. Stykkerne overlapper lidt, så samlingen ikke kan ses"""
    G.felt(navn,f,lo,hi,h,hudfarve,'hud',None,vgt,fejl,ao=False); d=G.dele[-1]; k=behold(d['P']); T=d['T'][k[d['T']].all(1)]; br=np.unique(T); om=np.zeros(len(k),np.int64); om[br]=np.arange(len(br)); d['T']=om[T].astype(np.uint32)
    for n in('P','N','C','U','J','W'): d[n]=d[n][br]
hel=lambda p,s:smin(hudf(p),haand(p,s),.010)
hudstykke('krop',hudf,(-.52,-.004,-.19),(.52,1.56,.20),.0072*HUR,lambda p:(p[:,1]<1.527)&((hs(p)<.006)|(np.abs(p[:,0])<.29)),.0010)
hudstykke('hoved',hudf,(-.10,1.50,-.12),(.10,1.77,.15),.0040*HUR,lambda p:p[:,1]>1.515,.0005)
for s,n in((1,'V'),(-1,'H')): c=(HA+fw*.085)*[s,1,1]; hudstykke('haand',lambda p,s=s:hel(p,s),c-.125,c+.125,.0034*HUR,lambda p:(hs(p)>-.003)&(np.abs(p[:,0])>.29),.0006)
G.felter.append((lambda p:np.minimum(hudf(p),np.minimum(haand(p,1),haand(p,-1))),A(-.60,-.02,-.20),A(.60,1.79,.21)))
# ---------- ansigt ----------
pk=lambda x,y,l=.0007:(lambda q:q[0]+q[1]*l)(G.bagfra(x,y,lag=hudf))
MOERK='#2a1712' if K_ else Q['haar']; LAEB=lin(HUD)*([1.02,.50,.50] if K_ else [.92,.60,.56])
if not har('briller'):
    for s in(-1,1):
        p,n=G.bagfra(s*.0310,HO[1]+.0060,lag=hudf); M=akse((0,0,0),n); G.kugle('hvide',p-n*.0026,.0098,'#f3efe9','blank','hoved',16,(1.18,.52,.80),M); G.kugle('oeje',p+n*.0012,.0062,'#2b1a12','blank','hoved',14,(1,.42,1),M); G.kugle('glimt',p+n*.0036+np.array((.0020,.0026,0)),.0014,'#ffffff','blank','hoved',6)
        G.roer('vippe',[pk(s*(.0310+x),HO[1]+.0060+y,.0022) for x,y in((-.0125,.0012),(-.006,.0054),(.002,.0066),(.0095,.0048),(.0150,.0012))],[.0012,.0024,.0028,.0024,.0010],MOERK,'glat',n=5,k=9)
for s in(-1,1): G.roer('bryn',[pk(s*(.0310+x),HO[1]+.0245+y,.0012) for x,y in((-.0160,.0012),(-.004,.0045),(.008,.0042),(.0190,-.0030))],[.0018,.0029,.0026,.0010] if K_ else [.0026,.0038,.0036,.0014],Q['haar'],'glat',n=5,k=9)
G.roer('mund',[pk(x,HO[1]-.0560+.0062*(x/.023)**2,.0006) for x in(-.0235,-.014,-.005,0,.005,.014,.0235)],[.0010,.0026,.0032,.0030,.0032,.0026,.0010],LAEB,'glat',n=6,k=15)
G.roer('laebe',[pk(x,HO[1]-.0625+.0062*(x/.023)**2,.0008) for x in(-.017,-.009,0,.009,.017)],[.0010,.0032,.0040,.0032,.0010],LAEB*1.08,'glat',n=6,k=11)
# ---------- hår ----------
def tot(p,k=30,d=.0011): return d*np.sin(np.arctan2(p[...,0],p[...,2]+.03)*k+p[...,1]*22)+d*.6*np.sin(np.arctan2(p[...,0],p[...,2]+.03)*k*2.3+p[...,1]*13+1)
def haar(p):
    e=p-HO; q=np.abs(e[...,0]); t=.0035 if har('hat') else .009
    t=t*(.25+.75*ss(-.03,.05,e[...,1])) if Q['fris']=='kort' else t; r3=np.stack(np.broadcast_arrays(.0790+t*.5,.0985+t,.0990+t*.6),-1).astype(F); q3=p-(HO+A(0,.018,-.013)); k0=lg(q3/r3); d=k0*(k0-1)/np.maximum(lg(q3/(r3*r3)),1e-6); fr=.079-.026*ss(.02,.075,q) if Q['fris']=='kort' else .066-.050*ss(.018,.078,q)
    d=smax(d,smin(e[...,2]-.006-.45*np.maximum(e[...,1],0),fr-e[...,1],.012),.008); d=smax(d,(-.052 if Q['fris']=='kort' else -.080)-e[...,1],.012); d=smax(d,-(ell(sp(p),HO+A(.078,-.012,-.002),(.02,.030,.020))),.004)
    if Q['fris']=='langt': d=smin(d,smax(ell(p,HO+A(0,-.120,-.066),(.092,.165,.050)),e[...,2]+.004,.012),.030)
    if Q['fris']=='kort': d=d+.0018*np.sin(p[...,0]*150+p[...,2]*60)*np.sin(p[...,2]*130-p[...,1]*40)*ss(.03,.08,e[...,1])
    return d+tot(p)
if not har('toerklaede'): G.felt('haar',haar,(-.125,1.33 if Q['fris']=='langt' else 1.52,-.16),(.125,1.80,.13),.0044*HUR,Q['haar'],'haar',None,vgt,.0006)
if Q['fris']=='knold' and not har('toerklaede'): c=HO+A(0,.095,-.072); G.felt('knold',lambda p:ell(p,c,(.044,.040,.044))+.0022*np.sin(np.arctan2(p[...,0]-c[0],p[...,1]-c[1])*4+p[...,2]*160),c-.06,c+.06,.0042*HUR,Q['haar'],'haar',None,'hoved',.0010); G.ring('elastik',HO+A(0,.074,-.056),.026,.006,drej((1,0,0),40),'#f3e6cf','glat','hoved',16,6)
if Q['fris']=='fletning':
    for s in(-1,1): G.felt('fletning',lambda p,s=s:np.minimum.reduce([ell(p,HO+A(s*(.082+.006*i),-.055-.030*i,-.030+.004*i),(.0185-.001*i,.021,.0185-.001*i)) for i in range(6)]),HO+A(s*.095-.055,-.245,-.08),HO+A(s*.095+.055,-.02,.04),.0040*HUR,Q['haar'],'haar',None,'hoved',.0010); G.ring('elastik',HO+A(s*.116,-.212,-.010),.010,.006,drej((1,0,0),90),'#e2603f','glat','hoved',12,6)
if har('skaeg'): G.felt('skaeg',lambda p:smax(smax(smax(hovedet(p)-.0024+tot(p,60,.0005),p[...,1]-(HO[1]-.0375+1.15*np.maximum(np.abs(p[...,0])-.040,0)+.10*np.maximum(.020-np.abs(p[...,0]),0)),.004),HO[2]-.004-p[...,2],.006),-ell(p,HO+A(0,-.0600,.084),(.0265,.0115,.03)),.003),HO+A(-.09,-.12,-.03),HO+A(.09,.03,.12),.0032*HUR,Q['haar'],'haar',None,'hoved',.0006)
if har('toerklaede'):
    def klaede(p):
        e=p-HO; d=smin(ell(p,HO+A(0,.014,-.018),(.0935,.1130,.1120)),ell(p,HO+A(0,-.118,-.012),(.094,.080,.092)),.060); d=smin(d,ell(p,A(0,1.402,.014),(.146,.074,.120)),.075)
        th=np.arctan2(p[...,0],p[...,2]+.02); d=d+.0030*np.sin(p[...,1]*62+th*2.2+1.2*np.sin(th*1.5))*ss(1.62,1.50,p[...,1])+.0012*np.sin(p[...,1]*48-th*3)*ss(1.60,1.70,p[...,1])
        return smax(d,-ell(p,HO+A(0,-.010,.092),(.0665,.0860,.0700)),.007)
    G.felt('klaede',klaede,(-.18,1.31,-.16),(.18,1.79,.16),.0050*HUR,Q['klaede'],'toej',None,lambda p:vgt(p,1,0),.0009)
if har('laese'):
    for s in(-1,1):
        p,n=G.bagfra(s*.0320,HO[1]+.0045,lag=hudf); MM=akse((0,0,0),n); G.ring('stel',p+n*.0050,.0225,.0017,MM@drej((1,0,0),90),'#22201e','blank','hoved',20,6,(1.10,.90)); G.roer('stang',[p+n*.004+np.array((s*.024,.004,-.004)),HO+A(s*.079,.008,.040),HO+A(s*.084,.004,-.004)],.0018,'#22201e','blank','hoved',6,8)
    G.roer('bro',[pk(-.010,HO[1]+.009,.005),pk(0,HO[1]+.012,.004),pk(.010,HO[1]+.009,.005)],.0018,'#22201e','blank','hoved',6,6)
# ---------- tøj ----------
fold=lambda p,f,a:a*(np.sin(p[...,1]*f+np.sin(p[...,0]*23+p[...,2]*17)*1.4)*.6+np.sin(p[...,1]*f*.53+p[...,0]*31-p[...,2]*27)*.4)
def hals_ud(p,r=.066): return ell(p,NK+A(0,.022,.016),(r,.062,r*1.18))
if har('shorts') or har('badeshorts'):
    ne=.590 if har('shorts') else .665
    def shorts(p): q=sp(p); d=smin(torso(p)-.011,ell(p,(0,.955,-.004),(.170 if not K_ else .172,.105,.132)),.04); d=smax(d,.845-p[...,1],.02); l=smax(kap(q,HF+A(.002,.02,0),A(.122,ne,.012),.096,.106),ne-p[...,1],.003); l=smax(l,-(q[...,0]-.006)-9*(p[...,1]>.865),.006); d=smin(d,l,.030); return smax(d,p[...,1]-(1.030 if not K_ else 1.010),.003)+fold(p,34,.0030)
    G.felt('shorts',shorts,(-.27,ne-.02,-.19),(.27,1.05,.19),.0066*HUR,Q['shorts'],'toej',None,lambda p:vgt(p,1.,0),.0011)
    if har('badeshorts') and not BARN: [G.roer('snor',[pkt for pkt in (np.array((s*.004,1.012,.150)),np.array((s*.020,.985,.153)),np.array((s*.026,.950,.150)))],.0028,'#ffffff','glat','hofter',6,7) for s in(-1,1)]
if har('bukser'):
    def bukser(p): q=sp(p); d=smax(torso(p)-.009,.845-p[...,1],.02); l=smin(kap(q,HF,KN+A(0,0,-.004),.090,.073),kap(q,KN+A(0,0,-.004),AN+A(0,-.03,.010),.073,.060),.02); l=smin(l,ell(q,mel(HF,KN,.45)+A(0,0,.010),(.085,.200,.088)),.03); l=smax(smax(l,-(q[...,0]-.006)-9*(p[...,1]>.865),.006),.040-p[...,1],.003); return smax(smin(d,l,.03),p[...,1]-1.050,.003)+fold(p,30,.0026)
    G.felt('bukser',bukser,(-.23,.03,-.17),(.23,1.07,.17),.0070*HUR,Q['bukser'],'toej',None,lambda p:vgt(p,1.,0),.0011)
if har('skjorte') or har('tshirt'):
    aaben=har('skjorte') and NAVN!='tjener'
    def skjorte(p):
        q=sp(p); y=p[...,1]; b=smin(torso(p)-.010,ell(p,(0,1.01,-.002),(.176 if not K_ else .160,.17,.132)),.06); d=smin(b,kap(q,(0,1.428,-.016),SK+A(-.006,.002,0),.069*tyk+(.010 if BARN else .005),.066*tyk+(.012 if BARN else .005)),.035); e=mel(SK,AL,.62); ar=kap(q,SK,e,.064*tyk+(.011 if BARN else .005),.073*tyk+(.009 if BARN else .005)); t=(q-SK)@A(*enh(AL-SK)); d=smin(d,smax(ar,t-(.150 if har('skjorte') else .118),.003),.028)+fold(p,40,.0032); under=shorts if har('shorts') or har('badeshorts') else bukser; d=np.minimum(d,np.where(y<1.06,under(p)-.0075,9))
        d=smax(d,(.880 if har('skjorte') else .915)-y+.012*np.cos(np.arctan2(p[...,0],p[...,2])*2)*har('skjorte'),.003); d=smax(d,-hals_ud(p,.058 if not aaben else .064),.004)
        if aaben: d=smax(d,-smax(np.abs(p[...,0])-.006-.115*np.clip(y-1.235,0,1)-.10*np.clip(1.10-y,0,1),-p[...,2],.004),.004)
        return d
    G.felt('skjorte',skjorte,(-.42,.86,-.20),(.42,1.52,.21),.0066*HUR,Q['skjorte'],'toej',None,vgt,.0011)
    if har('skjorte'):
        def krave(p): q=sp(p); y=p[...,1]; r=np.sqrt(p[...,0]**2+((p[...,2]+.004)*.88)**2)-(.0650*tyk+.0062)-.30*np.clip(1.500-y,0,.06); d=smax(np.abs(r)-.0050,np.abs(y-1.478-.030*np.clip(-p[...,2]/.07,-1,1))-.020,.004); return smax(d,-smax(q[...,0]-.012-(.30 if aaben else .05),-p[...,2]+(.030 if aaben else 0),.004),.004) if aaben else smax(d,-smax(q[...,0]-.006,-p[...,2],.004),.004)
        G.felt('krave',krave,(-.12,1.42,-.13),(.12,1.54,.15),.0034*HUR,lin(Q['skjorte'])*.97,'toej',None,lambda p:dict(bryst=np.full(len(p),.75),hals=np.full(len(p),.25)),.0007)
        if NAVN=='tjener': [G.kugle('knap',(lambda q:q[0]+q[1]*.001)(G.bagfra(0,y)),.0048,'#d9d2c2','blank','bryst' if y>1.2 else 'ryg',10,(1,1,.5)) for y in(1.42,1.345,1.27,1.195,1.12)]
if har('strik'):
    def strik(p):
        q=sp(p); y=p[...,1]; b=smin(torso(p)-.0125,ell(p,(0,1.01,-.002),(.178 if not K_ else .164,.17,.136)),.06); d=smin(b,kap(q,(0,1.428,-.016),SK+A(-.006,.002,0),.068*tyk+.008,.065*tyk+.008),.035); ar=smin(kap(q,SK,AL,.060*tyk+.008,.050*tyk+.008),kap(q,AL,HA,.050*tyk+.008,.036*tyk+.0095),.02); ar=smin(ar,arme(p)-.0072,.006); ar=smax(ar,hs(p)+.010,.003); d=smin(d,ar,.030)+fold(p,38,.0030)
        d=np.minimum(d,np.where(y<1.06,bukser(p)-.0080,9)); d=d-.0030*np.exp(-((y-.925)/.018)**4)*(q[...,0]<.25); return smax(smax(d,.898-y,.003),-hals_ud(p,.0585),.004)
    G.felt('strik',strik,(-.52,.88,-.21),(.52,1.53,.22),.0066*HUR,Q['strik'],'toej',None,vgt,.0011); G.felt('halsrib',lambda p:smax(np.abs(ell(p,NK+A(0,.010,.010),(.066,.052,.080)))-.0052,np.abs(p[...,1]-1.483+.16*p[...,2])-.013,.003),(-.09,1.43,-.11),(.09,1.53,.12),.0036*HUR,lin(Q['strik'])*.90,'toej',None,lambda p:dict(bryst=np.full(len(p),.7),hals=np.full(len(p),.3)),.0007)
if har('forklaede'):
    def forkl(p): d=(np.sqrt((p[...,0]/.206)**2+((p[...,2]+.004)/.160)**2)-1)*.150+.0016*np.sin(p[...,0]*70+p[...,1]*9)*ss(1.0,.7,p[...,1]); d=smax(d,np.abs(p[...,0])-.150,.004); return smax(smax(smax(d,.035-p[...,2],.004),p[...,1]-1.030,.004),.540-p[...,1],.004)
    G.felt('forklaede',forkl,(-.17,.52,-.02),(.17,1.045,.18),.0056*HUR,Q['forklaede'],'toej',None,lambda p:vgt(p,.55,0),.0009); G.felt('baelte',lambda p:smax(np.abs(np.sqrt((p[...,0]/.190)**2+((p[...,2]+.004)/.150)**2)-1)*.15-.0045,np.abs(p[...,1]-1.020)-.013,.003),(-.21,.99,-.17),(.21,1.05,.17),.0054*HUR,lin(Q['forklaede'])*.8,'toej',None,'hofter',.0009)
if har('kjole'):
    def kjole(p):
        y=p[...,1]; b=smax(krop(p)-.0065,np.abs(p[...,0])-.150,.006); th=np.arctan2(p[...,0],p[...,2]); h=np.clip((1.075-y)/.60,0,1); rx=.137+.155*h**.75; rz=.106+.124*h**.75; n=(.004+.016*h)*np.sin(th*12+np.sin(y*9)*.6); sk=(np.sqrt((p[...,0]/rx)**2+((p[...,2]+.006)/rz)**2)-1)*np.minimum(rx,rz)*.92-n; sk=smax(sk,y-1.080,.012); d=smin(b,sk,.020); d=smax(d,.475-y,.004); return smax(d,y-(1.372-.9*np.abs(np.abs(p[...,0])-.066)*(p[...,2]>0)-.060*(p[...,2]<=0)),.004)
    G.felt('kjole',kjole,(-.33,.46,-.27),(.33,1.40,.27),.0068*HUR,Q['kjole'],'toej',None,lambda p:vgt(p,.96,0),.0011)
    G.felt('kant',lambda p:smax(np.abs(kjole(p)+.001)-.0042,np.abs(p[...,1]-.497)-.013,.003),(-.33,.47,-.27),(.33,.52,.27),.0062*HUR,Q['kant'],'toej',None,lambda p:vgt(p,.96,0),.0011)
    for s in(-1,1): G.roer('strop',[pk(s*.074,1.362,.004),pk(s*.080,1.405,.004),np.array((s*.082,1.482,-.010)),np.array((s*.076,1.452,-.074)),np.array((s*.066,1.335,-.106))],.0056,Q['kjole'],'toej','bryst',7,16)
if har('badedragt'):
    def drag(p): q=sp(p); y=p[...,1]; d=krop(p)-.0042; d=smax(d,(q[...,0]-.036)*.62-(y-.872)*.78,.003); d=smax(d,.846-y,.004); d=smax(d,y-np.where(p[...,2]>0,1.378-.9*np.abs(q[...,0]-.066),1.24),.004); return smax(d,q[...,0]-.146,.004)
    G.felt('dragt',drag,(-.20,.82,-.19),(.20,1.40,.17),.0058*HUR,Q['drag'],'toej',None,lambda p:vgt(p,.35,0),.0008)
    for s in(-1,1): G.roer('strop',[pk(s*.070,1.364,.003),pk(s*.074,1.410,.003),np.array((s*.072,1.480,-.012)),np.array((s*.060,1.440,-.082)),np.array((s*.045,1.235,-.100))],.0052,Q['drag'],'toej','bryst',7,16)
if har('skoert'):
    def skoert(p): y=p[...,1]; th=np.arctan2(p[...,0],p[...,2]); h=np.clip((1.02-y)/.50,0,1); rx=.181+.066*h; rz=.152+.060*h; d=(np.sqrt((p[...,0]/rx)**2+((p[...,2]+.008)/rz)**2)-1)*rz*.95-(.002+.012*h)*np.sin(th*9+y*4)-.010*np.exp(-((th-.75)/.05)**2)*h; return smax(smax(d,y-1.012-.022*np.sin(th),.003),.570-y+.13*np.sin(th+.9),.004)
    G.felt('skoert',skoert,(-.27,.44,-.24),(.27,1.06,.24),.0056*HUR,Q['skoert'],'toej',None,lambda p:vgt(p,.96,0),.0010)
if har('sko'): G.felt('sko',lambda p:smax(foden(p)-.0075,p[...,1]-.082,.004),(-.17,-.012,-.10),(.17,.10,.18),.0060*HUR,'#efece4','toej',None,vgt,.0010)
if har('sandaler'):
    G.felt('saal',lambda p:smax(foden(p)-.006,p[...,1]-.012,.003),(-.17,-.010,-.10),(.17,.02,.18),.0055*HUR,'#8a5a34','toej',None,vgt,.0010); G.felt('rem',lambda p:smax(foden(p)-.0045,np.minimum(np.abs((sp(p)-AN-A(0,-.03,.075))@A(*enh((0,-.35,1))))-.0085,np.abs((sp(p)-AN-A(0,-.012,.004))@A(*enh((0,1,-.25))))-.0075),.002),(-.17,.0,-.10),(.17,.12,.18),.0042*HUR,'#6e4526','toej',None,vgt,.0008)
if har('hat'):
    M=drej((1,0,0),-7); c=HO+A(0,.052,-.010); G.omdr('hat',[(.0001,.002),(.092,.0),(.215,-.014),(.226,-.018),(.226,-.013),(.212,-.007),(.108,.006),(.099,.030),(.094,.066),(.080,.084),(.050,.092),(.0001,.094)],c,M,'#e6cf9a','toej','hoved',34,(.93,1.05)); G.ring('hatbaand',c+M@np.array((0,.019,0)),.1035,.0088,M@drej((1,0,0),90),'#1c6b77','toej','hoved',30,6,(.93,1.05))
if har('briller'):
    for s in(-1,1): p,n=G.bagfra(s*.0320,HO[1]+.0045,lag=hudf); MM=akse((0,0,0),n); G.kugle('glas',p+n*.0020,.0245,'#14181c','blank','hoved',18,(1.06,.20,.80),MM); G.roer('stang',[p+n*.003+np.array((s*.022,.004,-.004)),HO+A(s*.078,.008,.040),HO+A(s*.083,.004,-.004)],.0022,'#1c1a18','blank','hoved',6,8)
    G.roer('bro',[pk(-.012,HO[1]+.009,.004),pk(0,HO[1]+.012,.003),pk(.012,HO[1]+.009,.004)],.0022,'#1c1a18','blank','hoved',6,6)
# hud, der er helt gemt under tøjet, klippes væk, så den ikke kan stikke igennem, når figuren bevæger sig
def skjul(f,mar,ymin=0,ymax=9,del_='krop',bred=9.):
    d=next(d for d in G.dele if d['navn']==del_); k=(f(d['P'])<-mar)&(d['P'][:,1]>ymin)&(d['P'][:,1]<ymax)&(np.abs(d['P'][:,0])<bred); T=d['T'][~k[d['T']].all(1)]; br=np.unique(T); om=np.zeros(len(k),np.int64); om[br]=np.arange(len(br)); d['T']=om[T].astype(np.uint32)
    for n in('P','N','C','U','J','W'): d[n]=d[n][br]
if har('kjole'): skjul(kjole,.0055,.60)
if har('skoert'): skjul(skoert,.006,.70)
if har('badedragt'): skjul(drag,.0030)
if har('shorts') or har('badeshorts'): skjul(shorts,.006,ne+.05)
if har('bukser'): skjul(bukser,.0015,.10)
if har('skjorte') or har('tshirt'): skjul(skjorte,.003,.90,9,'krop',SK[0]+(.070 if har('skjorte') else .052)); skjul(skjorte,.004,.905,9,'shorts' if har('shorts') or har('badeshorts') else 'bukser')
if har('strik'): skjul(lambda p:np.where(hs(p)<-.034,strik(p),9),.003,.90); skjul(strik,.004,.905,9,'bukser')
G.skygge(.8)
if BARN:                                                             # et barn på ca. 1,15 m: større hoved, kortere arme og ben
    def om(P):
        y=P[:,1]; k=np.where(y<.95,y*.545,.518+(y-.95)*.700); P[:,0]*=.66; P[:,2]*=.68; P[:,1]=k; return P
    Hc=om(np.array(HO,float)[None].copy())[0]
    for d in G.dele:
        i=[k['n'] for k in G.knogler].index('hoved'); w=((d['J']==i)*d['W']).sum(1)[:,None]; P0=d['P'].copy(); P=om(P0.astype(float)); H2=Hc+(P0-np.array(HO))*.86+np.array((0,.018,0)); d['P']=(P*(1-w)+H2*w).astype(F)
    for k in G.knogler: k['p']=[float(v) for v in om(np.array(k['p'],float)[None])[0]]
G.gem(sys.argv[1] if len(sys.argv)>1 else 'ud/'+NAVN)
