# Dyrene i Klodsen: trækhest i træ, blød ræv og tre fugle til uroen.   python3 dyr.py ud/dyr   -> ud/hest, ud/raev, ud/papegoeje, ud/flamingo, ud/stork
import sys,os; from figur import *
MAPPE=os.path.dirname(sys.argv[1]) if len(sys.argv)>1 else 'ud'; HUR=float(sys.argv[2]) if len(sys.argv)>2 else 1.; KUN=sys.argv[3].split(',') if len(sys.argv)>3 else None
HVID='#f7f2e6'; SORT='#17120e'; ROED='#cf2f2b'; GUL='#f3b325'; BLAA='#2566b4'; TRAE='#f2cd9b'
def ab(p): return np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1)
def kaede(p,L,r,k=.012):
    d=None
    for a,b,q,w in zip(L[:-1],L[1:],r[:-1],r[1:]): e=kap(p,a,b,q,w); d=e if d is None else smin(d,e,k)
    return d
def klip(G,T,spor): G.klip.append(dict(navn='idle',T=[float(t) for t in T],spor={k:[[float(x) for x in q] for q in v] for k,v in spor.items()}))
def faerdig(G,n,ao=1.): G.skygge(ao); G.gem(f'{MAPPE}/{n}')
def vil(n): return KUN is None or n in KUN
Y=lambda y0,y1,fl:((0,y0,0),(0,y1,0),fl)
# ================= trækhest =================
if vil('hest'):
    G=Figur('hest'); G.knogle('base',None,(0,0,0)); G.knogle('hoved','base',(0,.232,.070)); G.knogle('hale','base',(0,.232,-.096)); h=.0026*HUR
    hv=lambda p:(lambda k:dict(base=1-k,hoved=k))(ss(.060,.105,p[:,2]*.75+(p[:,1]-.232)*.66+.018))
    def krop(p):
        q=ab(p); d=ell(p,(0,.202,-.002),(.0500,.0520,.1050)); d=smin(d,ell(p,(0,.212,.066),(.0440,.0540,.0440)),.03); d=smin(d,ell(p,(0,.214,-.070),(.0470,.0480,.0420)),.03)
        for z,zb in((.066,.074),(-.070,-.082)): d=smin(d,kap(q,(.0270,.185,z),(.0330,.050,zb),.0210,.0125),.018)
        n=kap(p,(0,.225,.068),(0,.322,.116),.0385,.0250); n=smin(n,kap(p,(0,.334,.118),(0,.296,.178),.0265,.0175),.014); return smin(d,n,.022)
    G.felt('krop',krop,(-.075,.045,-.130),(.075,.375,.215),h,TRAE,'trae',((0,.2,-.2),(0,.2,.2),.16),hv,.0005)
    G.felt('hove',lambda p:smax(krop(p)-.0014,p[...,1]-.0760,.0015),(-.06,.045,-.110),(.06,.082,.105),h,'#3a2417','glat',None,'base',.0004)
    G.felt('mule',lambda p:smax(krop(p)-.0010,.1660-(p[...,2]*.86-(p[...,1]-.296)*.5),.0015),(-.03,.265,.150),(.03,.325,.205),.0018*HUR,'#d79a72','glat',None,'hoved',.0003)
    for s in(-1,1):
        G.felt('oere',lambda p,s=s:smax(ell(p,(s*.0150,.3640,.108),(.0080,.0220,.0070),drej((0,0,1),-s*14)),-ell(p,(s*.0155,.3660,.1160),(.0045,.0150,.0050),drej((0,0,1),-s*14)),.002),(s*.015-.02,.335,.09),(s*.015+.02,.392,.125),.0014*HUR,TRAE,'trae',((0,.3,.1),(0,.4,.1),.1),'hoved',.0003)
        p,n=G.ram((s*.2,.3345,.1330),(-s,0,0),krop); M=akse((0,0,0),n); G.kugle('oeje',p,.0056,SORT,'blank','hoved',16,(1,.62,1),M); G.kugle('glimt',p+n*.0030+np.array((0,.0020,.0014)),.0013,'#ffffff','blank','hoved',6); p,n=G.ram((s*.0095,.292,.4),(0,0,-1),krop); G.kugle('naesebor',p-n*.0010,.0024,'#5a2d18','glat','hoved',8)
    man=lambda p:kaede(p,[(0,.372,.112),(0,.352,.078),(0,.310,.062),(0,.262,.036),(0,.246,.012)],[.0085,.0135,.0145,.0130,.0060],.012)+.0016*np.sin(p[...,1]*420+p[...,2]*300)
    G.felt('man',man,(-.024,.230,-.005),(.024,.390,.128),.0020*HUR,'#4a2a18','stof',((0,.3,0),(0,.4,0),.012),hv,.0004); G.felt('pandehaar',lambda p:kaede(p,[(0,.373,.112),(0,.365,.134),(0,.346,.148)],[.0085,.0080,.0030],.01)+.0012*np.sin(p[...,0]*900),(-.02,.335,.095),(.02,.388,.160),.0016*HUR,'#4a2a18','stof','xy.012','hoved',.0003)
    G.felt('hale',lambda p:kaede(p,[(0,.236,-.096),(0,.240,-.120),(0,.205,-.146),(0,.150,-.150),(0,.104,-.142)],[.0065,.0100,.0150,.0140,.0040],.012)+.0014*np.sin(np.arctan2(p[...,0],p[...,2]+.14)*9+p[...,1]*60),(-.026,.092,-.178),(.026,.258,-.080),.0020*HUR,'#4a2a18','stof',((0,.1,-.14),(0,.2,-.14),.012),'hale',.0004)
    sad=lambda p:smax(krop(p)-.0042,np.abs(p[...,2]+.004)-.0400,.003); G.felt('daekken',lambda p:smax(sad(p),.186-p[...,1],.003),(-.065,.180,-.055),(.065,.270,.05),h,BLAA,'stof','xy.016','base',.0005); G.felt('sadel',lambda p:smax(smax(krop(p)-.0100-.010*ss(.018,.036,np.abs(p[...,2]+.004)),np.abs(p[...,2]+.004)-.0300,.004),.226-p[...,1],.004),(-.06,.220,-.045),(.06,.290,.04),h,ROED,'blank',None,'base',.0005)
    G.felt('grime',lambda p:smax(krop(p)-.0022,np.minimum(np.abs(p[...,2]*.86-(p[...,1]-.296)*.5-.1440)-.0030,np.abs(p[...,2]*.86-(p[...,1]-.296)*.5-.0870)-.0030),.001),(-.04,.270,.07),(.04,.372,.195),.0016*HUR,ROED,'glat',None,'hoved',.0003)
    G.felt('braet',lambda p:boks(p,(0,.0440,0),(.0560,.0075,.1330),.0060)+.0*p[...,0],(-.064,.030,-.142),(.064,.058,.142),.0030*HUR,ROED,'trae',((0,.044,-.2),(0,.044,.2),.22),'base',.0004)
    for s in(-1,1):
        for z in(-.088,.088): M=drej((0,0,1),-90*s); G.omdr('hjul',[(.0001,-.0075),(.0300,-.0075),(.0325,-.0050),(.0325,.0050),(.0300,.0075),(.0170,.0078),(.0150,.0060),(.0070,.0060)],(s*.0665,.0325,z),M,GUL,'blank','base',30); G.omdr('nav',[(.0078,.0040),(.0078,.0085),(.0055,.0105),(.0001,.0110)],(s*.0665,.0325,z),M,ROED,'blank','base',14)
    for z in(-.088,.088): G.roer('aksel',[(-.062,.0325,z),(.062,.0325,z)],.0045,'#c9c9c9','metal','base',8,2,False)
    G.kugle('oesken',(0,.0440,.1350),.0050,'#d9d9d9','metal','base',10); G.roer('snor',[(0,.0440,.1380),(.010,.020,.158),(.030,.0045,.176),(.062,.0030,.170),(.078,.0030,.140),(.090,.0030,.100)],.0022,HVID,'stof','base',6,30); G.kugle('greb',(.094,.0140,.086),.0140,ROED,'trae','base',16)
    T=np.linspace(0,4.8,17); si=lambda n,f=0:np.sin(T/4.8*2*np.pi*n+f); klip(G,T,dict(hoved=[euler(4+7*a) for a in si(2)],hale=[euler(3*a,0,6*b) for a,b in zip(si(2,1),si(1))])); faerdig(G,'hest')
# ================= blød ræv =================
if vil('raev'):
    G=Figur('raev'); G.knogle('krop',None,(0,0,0)); G.knogle('hoved','krop',(0,.180,.004)); G.knogle('hale','krop',(.012,.045,-.055)); G.knogle('oereV','hoved',(.036,.262,.0)); G.knogle('oereH','hoved',(-.036,.262,.0)); h=.0026*HUR
    OR='#d8641f'; BR='#3b2013'; pl=lambda d,p:d+.00055*np.sin(p[...,0]*900)*np.sin(p[...,1]*850)*np.sin(p[...,2]*870)
    def krop(p):
        q=ab(p); d=ell(p,(0,.088,-.004),(.0720,.0900,.0680)); d=smin(d,ell(p,(0,.140,.010),(.0510,.0620,.0490)),.035); d=smin(d,ell(q,(.0480,.0520,.0200),(.0330,.0440,.0480)),.012)
        return smin(d,kap(q,(.0260,.115,.036),(.0300,.0260,.0620),.0180,.0185),.010)
    G.felt('krop',lambda p:pl(krop(p),p),(-.095,-.005,-.085),(.095,.215,.100),h,OR,'stof',(*Y(0,.2,.014),'kuppel'),lambda p:(lambda k:dict(krop=1-k,hoved=k))(ss(.165,.200,p[:,1])),.0007)
    G.felt('fod',lambda p:pl(ell(ab(p),(.0520,.0170,.0720),(.0215,.0175,.0330)),p),(-.082,-.002,.03),(.082,.040,.112),h,BR,'stof','xy.014','krop',.0006)
    G.felt('sok',lambda p:pl(smax(kap(ab(p),(.0260,.115,.036),(.0300,.0230,.0640),.0200,.0208),p[...,1]-.0560,.004),p),(-.058,-.002,.03),(.058,.062,.092),h,BR,'stof','xy.014','krop',.0006)
    G.felt('mave',lambda p:smax(krop(p)-.0020,ell(p,(0,.138,.070),(.0310,.0540,.0500)),.003),(-.045,.070,.02),(.045,.200,.09),.0022*HUR,HVID,'stof','xy.014',lambda p:(lambda k:dict(krop=1-k,hoved=k))(ss(.165,.200,p[:,1])),.0005)
    def hoved(p): d=ell(p,(0,.2270,.006),(.0640,.0520,.0540)); d=smin(d,ell(ab(p),(.0350,.2100,.020),(.0300,.0290,.0330)),.02); return smin(d,kap(p,(0,.2120,.040),(0,.2040,.0880),.0270,.0115),.020)
    G.felt('hoved',lambda p:pl(hoved(p),p),(-.080,.165,-.060),(.080,.290,.110),h,OR,'stof',(*Y(.1,.3,.014),'kuppel'),'hoved',.0006)
    G.felt('kinder',lambda p:smax(hoved(p)-.0018,p[...,1]-.2110-.35*np.abs(p[...,0])+.10*np.clip(p[...,2]-.05,0,1),.003),(-.075,.165,-.01),(.075,.245,.110),.0022*HUR,HVID,'stof','xy.014','hoved',.0005)
    G.kugle('snude',(0,.2075,.1005),.0085,SORT,'blank','hoved',16,(1.15,.85,.8))
    for s,v in((1,'V'),(-1,'H')):
        G.kugle('oeje',(s*.0265,.2330,.0555),.0072,SORT,'blank','hoved',16); G.kugle('glimt',(s*.0265+.0022,.2362,.0620),.0017,'#ffffff','blank','hoved',6); M=drej((0,0,1),-s*20)
        oe=lambda p,s=s,M=M,k=0.:(lambda q:smax(smax(np.abs(q[...,2]+.004)-.0085+k*.5,(np.abs(q[...,0])*.90+q[...,1]*.44-.0215)+k,.006),-.012-q[...,1],.004))((p-A(s*.0390,.2660,.0))@M.astype(F))
        c=np.array((s*.045,.285,0)); G.felt('oere',lambda p,oe=oe:pl(oe(p),p),c-.040,c+np.array((.040,.045,.040)),.0022*HUR,OR,'stof','xy.014','oere'+v,.0005); G.felt('oerespids',lambda p,oe=oe:smax(oe(p)-.0012,.2900-p[...,1],.002),c-.040,c+np.array((.040,.045,.040)),.0020*HUR,BR,'stof','xy.014','oere'+v,.0005)
        G.felt('oereind',lambda p,oe=oe:smax(oe(p,k=.0060)-.0005,-p[...,2]-.0005,.001)-.0018*(p[...,2]>0),c-.040,c+np.array((.040,.045,.040)),.0018*HUR,'#f3d9b8','stof','xy.014','oere'+v,.0005)
    G.roer('mund',[(-.0110,.1935,.0875),(-.0050,.1905,.0940),(0,.1945,.0985),(.0050,.1905,.0940),(.0110,.1935,.0875)],.0011,SORT,'glat','hoved',5,14)
    ha=lambda p:pl(kaede(p,[(0,.040,-.050),(.050,.036,-.098),(.104,.062,-.098),(.128,.112,-.070),(.122,.150,-.050)],[.0170,.0310,.0360,.0270,.0060],.03),p); G.felt('hale',ha,(-.03,-.005,-.150),(.175,.170,-.020),h,OR,'stof',((.0,.04,-.05),(.128,.10,-.09),.014),lambda p:(lambda k:dict(krop=1-k,hale=k))(ss(-.055,-.095,p[:,2]+p[:,0]*-.3)),.0007)
    G.felt('halespids',lambda p:smax(ha(p)-.0018,.1040-p[...,1]-.0040*np.sin(np.arctan2(p[...,0]-.126,p[...,2]+.07)*5),.002),(.08,.090,-.115),(.170,.172,-.025),.0022*HUR,HVID,'stof','xy.014','hale',.0005)
    T=np.linspace(0,6,25); si=lambda n,f=0:np.sin(T/6*2*np.pi*n+f); pu=lambda c,b:np.exp(-((T-c)/b)**2)
    klip(G,T,dict(hoved=[euler(2*a,14*b-12*c,7*b-5*c) for a,b,c in zip(si(2),pu(1.6,.8),pu(4.2,.8))],hale=[euler(0,9*a,0) for a in si(3)],oereV=[euler(-14*a,0,0) for a in pu(2.9,.16)+pu(3.3,.16)],oereH=[euler(-14*a,0,0) for a in pu(5.3,.16)])); faerdig(G,'raev')
# ================= fuglene i uroen =================
def fugl(navn,krop,lo,hi,farve,vinger,mere,rod=.030):
    G=Figur(navn); G.knogle('krop',None,(0,0,0)); G.knogle('vingeV','krop',(rod,.014,0)); G.knogle('vingeH','krop',(-rod,.014,0)); G.felt('krop',krop,lo,hi,.0026*HUR,farve,'trae',((0,0,-.2),(0,0,.2),.18),'krop',.0005)
    for s,v in((1,'V'),(-1,'H')):
        for i,(x0,x1,b,zf,fv) in enumerate(vinger): # plader som taglagte fjer: fra roden x0 til x1, bredde b
            def d(p,s=s,x0=x0,x1=x1,b=b,zf=zf,i=i):
                x,y,z=p[...,0]*s,p[...,1],p[...,2]; t=np.clip((x-x0)/(x1-x0),0,1); m=zf*t; fj=.010*np.abs(np.sin((z-m)/b*np.pi*2.0))*ss(.55,1,t); br=b*(1-.30*t**2); pl=smax(np.sqrt(((x-(x0+x1)/2)/((x1-x0)/2))**4+((z-m)/br)**4+1e-9)**.5*br-br+fj,np.abs(y-.016-.0032*(len(vinger)-i)-.16*(x-rod)*0)-.0032,.002); return pl
            G.felt('vinge',d,(min(s*x0,s*x1)-.012,-.004,-.125),(max(s*x0,s*x1)+.012,.040,.100),.0024*HUR,fv,'trae',((0,0,0),(1.,0,0),.14),'vinge'+v,.0005)
    mere(G); T=np.linspace(0,2.4,13); b=np.sin(T/2.4*2*np.pi); klip(G,T,dict(vingeV=[euler(0,0,10+17*a) for a in b],vingeH=[euler(0,0,-10-17*a) for a in b],krop=[euler(1.5*a) for a in np.sin(T/2.4*2*np.pi+1.2)])); faerdig(G,navn)
def oejne(G,x,y,z,r=.0060,hvid=None):
    for s in(-1,1):
        if hvid: G.kugle('hvidt',(s*x*.97,y,z),r*1.75,hvid,'glat','krop',14,(.45,1,1))
        G.kugle('oeje',(s*(x+r*(.42 if hvid else 0)),y+.001,z+.002),r,SORT,'blank','krop',12,(.7,1,1))
if vil('papegoeje'):
    k=lambda p:smin(smin(ell(p,(0,0,0),(.0420,.0440,.0980)),ell(p,(0,.034,.092),(.0375,.0400,.0420)),.03),ell(p,(0,-.010,-.150),(.0220,.0090,.1000)),.03)
    def m(G):
        G.felt('naeb',lambda p:smin(kap(p,(0,.036,.128),(0,.020,.150),.0165,.0090),kap(p,(0,.020,.150),(0,.000,.146),.0090,.0025),.008),(-.022,-.008,.108),(.022,.060,.168),.0016*HUR,'#2a221c','blank',None,'krop',.0003); G.felt('kind',lambda p:smax(k(p)-.0014,ell(ab(p),(.034,.036,.108),(.020,.0190,.0190)),.0015),(-.045,.010,.080),(.045,.062,.135),.0018*HUR,HVID,'glat',None,'krop',.0003); oejne(G,.0360,.0440,.1120,.0055)
        for x,f,l in((-.012,BLAA,.03),(.012,GUL,.02),(0,'#2f9a57',.05)): G.felt('hale',lambda p,x=x,l=l:ell(p,(x,-.014-.0*l,-.225-l*.4),(.0110,.0040,.0640+l*.3)),(x-.02,-.03,-.34),(x+.02,.002,-.14),.0022*HUR,f,'trae',((0,0,-.3),(0,0,.0),.14),'krop',.0004)
    fugl('papegoeje',k,(-.06,-.06,-.27),(.06,.09,.15),ROED,[(.018,.118,.066,-.012,ROED),(.080,.168,.058,-.030,GUL),(.130,.232,.048,-.052,BLAA)],m)
if vil('flamingo'):
    PI_='#f07f97'; k=lambda p:smin(smin(ell(p,(0,0,0),(.0430,.0460,.0820)),ell(p,(0,.004,-.080),(.0220,.0170,.0420)),.03),kaede(p,[(0,.012,.066),(0,.052,.118),(0,.086,.160),(0,.082,.202),(0,.050,.222)],[.0230,.0140,.0120,.0120,.0130],.014),.022); hd=lambda p:ell(p,(0,.040,.232),(.0165,.0170,.0230))
    def m(G):
        G.felt('hoved',hd,(-.025,.015,.200),(.025,.066,.264),.0017*HUR,PI_,'trae',((0,0,.2),(0,0,.3),.18),'krop',.0003); G.felt('naeb',lambda p:kap(p,(0,.036,.250),(0,.020,.272),.0105,.0085),(-.016,.004,.236),(.016,.052,.288),.0014*HUR,'#f8d9c6','blank',None,'krop',.0003); G.felt('naebspids',lambda p:kap(p,(0,.016,.274),(0,-.004,.268),.0082,.0030),(-.014,-.012,.256),(.014,.030,.288),.0013*HUR,SORT,'blank',None,'krop',.0003); oejne(G,.0140,.0450,.2360,.0038)
        for s in(-1,1): G.roer('ben',[(s*.014,-.030,-.050),(s*.014,-.040,-.120),(s*.014,-.036,-.190),(s*.014,-.040,-.262)],[.0062,.0046,.0056,.0040],'#e86a7f','glat','krop',8,18); G.felt('fod',lambda p,s=s:ell(p,(s*.014,-.042,-.282),(.0130,.0030,.0220)),(s*.014-.018,-.050,-.31),(s*.014+.018,-.034,-.254),.0018*HUR,'#e86a7f','glat',None,'krop',.0003)
    fugl('flamingo',k,(-.055,-.055,-.13),(.055,.108,.245),PI_,[(.018,.112,.058,-.012,PI_),(.076,.164,.050,-.028,'#f7a9b6'),(.126,.222,.042,-.048,SORT)],m)
if vil('stork'):
    k=lambda p:smin(smin(ell(p,(0,0,0),(.0420,.0440,.0850)),ell(p,(0,.002,-.082),(.0260,.0160,.0460)),.03),kaede(p,[(0,.012,.066),(0,.040,.116),(0,.050,.160),(0,.050,.182)],[.0240,.0160,.0150,.0175],.014),.022)
    def m(G):
        G.omdr('naeb',[(.0100,0),(.0088,.030),(.0058,.074),(.0022,.112),(.0001,.114)],(0,.047,.190),drej((1,0,0),98),ROED,'blank','krop',14); oejne(G,.0150,.0560,.1860,.0040)
        for s in(-1,1): G.roer('ben',[(s*.014,-.028,-.055),(s*.014,-.038,-.130),(s*.014,-.034,-.195),(s*.014,-.038,-.265)],[.0062,.0046,.0056,.0040],ROED,'glat','krop',8,18); G.felt('fod',lambda p,s=s:ell(p,(s*.014,-.040,-.285),(.0120,.0030,.0210)),(s*.014-.018,-.048,-.31),(s*.014+.018,-.032,-.258),.0018*HUR,ROED,'glat',None,'krop',.0003)
        b=lambda p:smin(ell(p,(0,-.052,.262),(.0340,.0360,.0330)),kap(p,(0,-.020,.262),(0,.026,.264),.0170,.0060),.020)+.0022*np.sin(np.arctan2(p[...,0],p[...,2]-.262)*7)*ss(-.05,-.01,p[...,1]); G.felt('byldt',b,(-.045,-.095,.215),(.045,.040,.308),.0022*HUR,'#a9cdec','stof',((0,-.1,.262),(0,.1,.262),.016),'krop',.0005)
        for s in(-1,1): G.felt('knude',lambda p,s=s:ell(p,(s*.0150,.034,.264),(.0170,.0060,.0085),drej((0,0,1),s*24)),(s*.015-.024,.016,.248),(s*.015+.024,.054,.280),.0016*HUR,'#a9cdec','stof','xy.016','krop',.0003)
    fugl('stork',k,(-.055,-.055,-.14),(.055,.080,.212),HVID,[(.018,.112,.062,-.012,HVID),(.076,.166,.054,-.030,HVID),(.128,.236,.046,-.052,'#241d1a')],m)
