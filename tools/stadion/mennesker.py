# Stadion: tilskuere (billeder til de fjerne, små 3D-figurer til dem tæt på) og fodboldspilleren med knogler.
# Alt er formet af afstandsfelter fra figursættet i ../figur.   python3 mennesker.py [fans|net|spiller]
import sys,os,json,time,numpy as np,cv2
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','figur'))
from figur import F,A,lg,ss,smin,smax,ell,kap,boks,cyl,enh
from skimage.measure import marching_cubes
HV=sys.argv[1:] or ['fans','net','spiller']; os.makedirs('ud',exist_ok=True)
# ---------- tilskuere ----------
SID=dict(H=(0,.50,-.06),J=(.095,.50,-.04),K=(.135,.525,.37),L=(.135,.09,.34),C=(0,.90,-.10),N=(0,1.05,-.085),D=(0,1.20,-.055),S=(.180,.985,-.095))
STAA=dict(H=(0,.93,0),J=(.095,.92,0),K=(.11,.50,.02),L=(.12,.08,-.01),C=(0,1.33,-.015),N=(0,1.475,-.005),D=(0,1.625,.02),S=(.180,1.41,-.01))
POSER=[dict(SID,E=(.245,.745,-.03),W=(.14,.605,.19),ha='laar'),dict(SID,E=(.25,.77,.06),W=(.048,.90,.23),ha='klap'),dict(STAA,E=(.255,1.17,.07),W=(.048,1.28,.26),ha='klap'),
       dict(STAA,E=(.295,1.625,.02),W=(.36,1.885,.06)),dict(STAA,E=(.335,1.64,.0),W=(.42,1.90,.05),tk=1),dict(STAA,E=(.285,1.635,.02),W=(.30,1.905,.07),E2=(.245,1.15,.0),W2=(.19,.96,.13))]
TYPER=[dict(b=1.,haar='kort'),dict(b=.90,haar='langt',s=.955),dict(b=1.02,haar='kort',hue=1,tk=1,vante=1),dict(b=1.06,haar='kort',kasket=1,haette=1)]
# ---------- hænder ----------
def haandramme(P,s,b,t=None):
    """håndled og tre retninger: ud ad hånden, mod tommelen, og den vej fingrene bøjer"""
    k='2' if s<0 and 'E2' in P else ''; m=lambda n: np.array(P[n+k])*np.array([s*b,1,1]); E,W=m('E'),m('W'); slags=P.get('ha'+k,P.get('ha','naeve'))
    if slags=='klap': a,c=enh((-.05*s,.78,.62)),A(-s,0,0)
    elif slags=='laar': a,c=enh((-.22*s,-.22,.95)),A(0,-1,0)
    else: a=enh(W-E); c=A(0,0,1)
    a=np.array(a,float); c=np.array(c,float); c=enh(c-a*(a@c)); tm=np.cross(a,c)*1.; tm=tm if (tm@np.array([-s,0,0] if slags!='klap' else [0,0,-1]))>0 else -tm
    return W,a,tm,c,slags
def haand(p,P,s,b):
    W,a,t,c,slags=haandramme(P,s,b); q=p-A(*W); u=np.stack([q@A(*t),q@A(*a),q@A(*c)],-1)          # x mod tommelen, y ud ad hånden, z den vej fingrene bøjer
    d=smin(kap(u,(0,-.03,0),(0,.020,0),.0265,.0275),boks(u,(0,.062,0),(.036,.034,.012),.012),.018); d=smin(d,ell(u,(.024,.040,.010),(.017,.030,.017)),.012)
    if slags=='naeve':
        for j,x in enumerate((.029,.0098,-.0098,-.028)):
            k=(.096,.100,.097,.090)[j]; f=np.minimum(kap(u,(x,k-.004,.003),(x*.97,k-.010,.040),.0112,.0108),np.minimum(kap(u,(x*.97,k-.010,.040),(x*.94,k-.040,.043),.0106,.0102),kap(u,(x*.94,k-.040,.043),(x*.94,k-.036,.022),.0100,.0092))); d=smin(d,f,.0035)
        d=smin(d,smin(kap(u,(.034,.040,.014),(.036,.064,.040),.0125,.0118),kap(u,(.036,.064,.040),(.010,.074,.058),.0116,.0100),.006),.004)
    else:
        kr=.10 if slags=='klap' else .28
        for j,(x,l) in enumerate(((.029,.070),(.0098,.079),(-.0098,.073),(-.028,.057))):
            y0=.094-.006*abs(j-1.2); g=lambda r: (x*(1+.30*r*(1 if slags=='laar' else .5)),y0+l*r*(1-.12*kr*r),l*kr*r*r+.002); f=np.minimum(kap(u,g(0),g(.52),.0102,.0092),kap(u,g(.52),g(1),.0092,.0078)); d=smin(d,f,.0045)
        d=smin(d,smin(kap(u,(.033,.030,.010),(.052,.062,.016),.0125,.0110),kap(u,(.052,.062,.016),(.054,.094,.018),.0108,.0090),.006),.006)
    return d
def vante(p,P,s,b):
    W,a,t,c,slags=haandramme(P,s,b); q=p-A(*W); u=np.stack([q@A(*t),q@A(*a),q@A(*c)],-1); aa=slags!='naeve'
    d=smin(kap(u,(0,-.02,0),(0,.025,0),.036,.034),ell(u,(0,.074,.012 if not aa else .004),(.047,.058 if not aa else .080,.036 if not aa else .024)),.02); d=smin(d,smin(kap(u,(.034,.038,.008),(.052,.066,.020),.0165,.0165),kap(u,(.052,.066,.020),(.046,.090,.030),.0165,.0145),.008),.008)
    return np.minimum(d,smax(np.abs(u[...,1]+.004)-.022,kap(u,(0,-.06,0),(0,.05,0),.0425)-0,.008))
def fan(p,P,T,net=0):
    """afstande for hud, hår, overdel, bukser, tørklæde/hue, sko"""
    b=T['b']; m=lambda n,s,k='': tuple(np.array(P.get(n+k,P[n]))*np.array([s*(b if n in'SEW' else 1),1,1])); H,C,N,D=(np.array(P[k]) for k in'HCND'); U=enh(C-H); z=9.
    hud=smin(ell(p,D,(.076,.104,.090)),kap(p,N-U*.04,D-A(0,.03,.012),.052),.03); hud=smin(hud,ell(p,D+A(0,-.012,.088),(.013,.020,.016)),.012); arm=9.; ben=ell(p,H,(.165,.115,.125)); sko=9.
    for s in(-1,1):
        k='2' if s<0 and 'E2' in P else ''; S,E,W,J,K,L=m('S',s),m('E',s,k),m('W',s,k),m('J',s),m('K',s),m('L',s); arm=np.minimum(arm,smin(kap(p,S,E,.066,.054),kap(p,E,W,.053,.041),.02)); d=enh(np.array(W)-np.array(E)); hud=hud if net else np.minimum(hud,smin(ell(p,np.array(W)+d*.045,(.040,.052,.036)),kap(p,W,np.array(W)+d*.03,.028),.02)); arm=smax(arm,-(-(p-A(*W))@A(*d)+.012),.006) if net else arm
        ben=smin(ben,smin(kap(p,J,K,.086,.066),kap(p,K,L,.062,.052),.02),.03); sko=np.minimum(sko,smax(ell(p,np.array(L)+A(0,-.045,.055),(.048,.055,.135)),-(p[...,1]+.0),.01))
    t0,t1=H+U*.03,C+U*.02; q=p-A(*t0); h=np.clip((q@A(*(t1-t0)))/float((t1-t0)@(t1-t0)),0,1); cc=A(*t0)+h[...,None]*A(*(t1-t0)); r=p-cc; bx=(.150+.032*h)*b; bz=.112+.016*np.sin(np.pi*h); tors=(lg(r/np.stack([bx,np.full_like(bx,.11),np.broadcast_to(bz,bx.shape)],-1))-1)*.105
    skul=kap(p,m('S',-1),m('S',1),.070); top=smin(smin(tors,skul,.05),arm,.035); top=np.minimum(top,smax(kap(p,N-U*.05,N+U*.015,.078),-kap(p,N-U*.05,N+U*.05,.058),.01))
    if T.get('haette'): top=smin(top,ell(p,N+A(0,-.02,-.075),(.105,.075,.062)),.03)
    top=top-.0035*np.sin(p[...,1]*62+np.sin(p[...,0]*21)*1.6)*ss(.02,-.01,arm+0*top) if T.get('dun',1) else top
    e=p-A(*D); ha=smax(ell(p,D+A(0,.018,-.012),(.087,.105,.100)),-(np.maximum((e[...,1]+.055)*-1,0)*0+e[...,2]*-1+.052-ss(.02,.08,e[...,1])*.05)*-1-0,.012) if 0 else smax(ell(p,D+A(0,.020,-.012),(.086,.103,.099)),np.minimum(e[...,2]-.030,.075-e[...,1])*1.,.012); ha=smax(ha,-e[...,1]-.062,.01)
    if T['haar']=='langt': ha=smin(ha,smax(ell(p,D+A(0,-.075,-.050),(.098,.165,.062)),e[...,2]-.022,.01),.03)
    kl=9.
    if net and (T.get('hue') or T.get('kasket')): ha=smax(ha,e[...,1]-.040,.004)
    if T.get('hue'): kl=smax(ell(p,D+A(0,.034,-.006),(.092,.098,.103)),-(e[...,1]-.028),.006); kl=np.minimum(kl,ell(p,D+A(0,.150,-.008),(.038,.036,.038))); kl=smin(kl,smax(ell(p,D+A(0,.034,-.006),(.099,.098,.110)),np.abs(e[...,1]-.045)-.020,.006),.006)
    if T.get('kasket'): kl=smax(ell(p,D+A(0,.034,-.008),(.0935,.092,.106)) if net else ell(p,D+A(0,.034,-.008),(.090,.090,.102)),-(e[...,1]-.030),.006); kl=smin(kl,smax(ell(p,D+A(0,.036,.105),(.072,.012,.075)),-(e[...,2]-.05),.01),.012)
    if T.get('tk'):
        n=N+A(0,.005,.008); v=p-A(*n); r=np.sqrt((v[...,0])**2+(v[...,2]*1.05)**2); kl=np.minimum(kl,np.sqrt((r-.078)**2+(v[...,1]*.62)**2)-.030); kl=np.minimum(kl,boks(p,n+A(.045,-.17,.125),(.040,.15,.014),.012)); kl=np.minimum(kl,boks(p,n+A(-.035,-.12,.118),(.040,.11,.014),.012))
    if net and T.get('vante'): kl=np.minimum(kl,np.minimum(vante(p,P,-1,b),vante(p,P,1,b)))
    if P.get('tk'): w=np.array(P['W']); v=p-A(0,w[1]+.03,w[2]); v=v-np.stack([0*v[...,0],-.06*(1-(v[...,0]/(w[0]*b))**2),0*v[...,0]],-1); kl=np.minimum(kl,boks(v,(0,0,0),(w[0]*b+.10,.085,.010),.010))
    return np.stack(np.broadcast_arrays(hud,ha,top,ben,kl,sko),0)
def strib(p,P,T):
    """tørklædets striber 0/1"""
    D=np.array(P['D']); w=np.array(P['W']); op=(np.abs(p[...,1]-w[1])<.22)&(np.abs(p[...,2]-w[2])<.05)&(P.get('tk',0)==1); s=np.where(op,np.sin(p[...,0]*2*np.pi/.25+1.57)>0,np.sin(p[...,1]*2*np.pi/.085)>0); hue=(p[...,1]>D[1]+.02)&~op; return np.where(hue,(p[...,1]<D[1]+.068)|(p[...,1]>D[1]+.128) if T.get('hue') else False,s)
LY=enh((.12,.80,.55))
def skygge(f,p,n):
    o=0
    for t,w in((.02,.30),(.05,.32),(.11,.34)): o=o+w*np.clip((t-f(p+n*t).min(0))/t,0,1)
    return np.clip(1-o,.12,1)
def billede(P,T,syn,cw=80,ch=160,ss_=2):
    B,Hh=1.15,2.30; nx,ny=cw*ss_,ch*ss_; k=T.get('s',1.); X,Y=np.meshgrid(((np.arange(nx)+.5)/nx-.5)*B/k,(1-(np.arange(ny)+.5)/ny)*Hh/k-.05); el=np.radians(12); a={0:0,1:np.pi,2:np.pi/2}[syn]
    d=-np.array([np.sin(a)*np.cos(el),np.sin(el),np.cos(a)*np.cos(el)]); r=np.array([np.cos(a),0,-np.sin(a)]); u=np.cross(-d,r)*1.; u=np.cross(d,r); u=-u if u[1]<0 else u
    O=(X[...,None]*r+(Y/np.cos(el))[...,None]*0+(Y[...,None])*np.array([0,1,0])-d*2.2).reshape(-1,3).astype(F); f=lambda q:fan(q,P,T); t=np.full(len(O),1.1,F); akt=np.arange(len(O)); hit=np.zeros(len(O),bool); dd=d.astype(F)
    for _ in range(64):
        D=f(O[akt]+dd*t[akt,None]).min(0); t[akt]+=D*.86; h=D<.0022; hit[akt[h]]=True; akt=akt[~h&(t[akt]<3.4)]
        if not len(akt): break
    i=np.where(hit)[0]; p=O[i]+dd*t[i,None]; e=.004; n=np.stack([f(p+A(*np.eye(3)[c]*e)).min(0)-f(p-A(*np.eye(3)[c]*e)).min(0) for c in range(3)],-1); n/=np.maximum(lg(n),1e-9)[:,None]; m=f(p).argmin(0); ao=skygge(f,p,n)
    sh=ao*(.40+.42*np.clip(n@A(*LY),0,1)+.20*np.clip(n[:,1],0,1))*1.12; W=np.zeros((len(O),7),F); st=strib(p,P,T); v=np.where(m==4,np.where(st,5,4),np.where(m==5,3,m)); sh=np.where(m==5,sh*.45,sh); e=p-A(*P['D']); ax=np.abs(e[...,0]); f_=(m==0)&(e[...,2]>.05); oej=ss(.0150,.0080,np.hypot(ax-.031,(e[...,1]-.010)*1.25)); mund=ss(.011,.004,np.abs(e[...,1]+.048))*ss(.030,.020,ax); sh=np.where(f_,sh*(1-.80*oej-.38*mund),sh); W[i,v]=np.sqrt(np.clip(sh,0,1)) if 0 else np.clip(sh,0,1); W[i,6]=1
    W=W.reshape(ny,nx,7); return W.reshape(ch,ss_,cw,ss_,7).mean((1,3))
if 'fans' in HV:
    t0=time.time(); CW,CH,KO=80,160,16; n=len(TYPER)*3*len(POSER); RK=-(-n//KO); X1=np.zeros((RK*CH,KO*CW,4)); X2=np.zeros((RK*CH,KO*CW,4)); c=0
    for T in TYPER:
        for syn in range(3):
            for P in POSER:
                w=billede(P,T,syn); w[:2]=w[-1:]=0; w[:,:2]=w[:,-2:]=0; y,x=c//KO*CH,c%KO*CW; X1[y:y+CH,x:x+CW]=w[...,[0,1,2,6]]; X2[y:y+CH,x:x+CW]=w[...,[3,4,5,6]]; c+=1
        print('type',c,round(time.time()-t0),'s',flush=True)
    def gem(n,X): cv2.imwrite(n,(np.clip(X[...,[2,1,0,3]],0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88]); print(n,X.shape,os.path.getsize(n)//1024,'kB')
    gem('ud/fan-a.webp',X1); gem('ud/fan-b.webp',X2)
    PAL=np.array([[.80,.56,.42],[.16,.10,.07],[.16,.27,.55],[.10,.11,.15],[.95,.95,.95],[.85,.25,.15]]); W=np.concatenate([X1[...,:3],X2[...,:3]],-1); im=(W@PAL)+(1-X1[...,3:])*.30; cv2.imwrite('se-fan.png',(np.clip(im,0,1)**(1/2.2)*255).astype(np.uint8)[...,::-1])
def net(f,lo,hi,h,mat):
    ax=[np.arange(a,b+h,h,dtype=F) for a,b in zip(lo,hi)]; D=np.empty([len(a) for a in ax],F)
    for i in range(0,len(ax[0]),20): D[i:i+20]=f(np.stack(np.meshgrid(ax[0][i:i+20],ax[1],ax[2],indexing='ij'),-1))
    P,T,_,_=marching_cubes(D,0,spacing=(h,)*3); P=(P+np.array(lo)).astype(F); e=.6*h; g=np.stack([f(P+A(*np.eye(3)[i]*e))-f(P-A(*np.eye(3)[i]*e)) for i in range(3)],-1); n=g/np.maximum(lg(g),1e-9)[...,None]; P=P-n*np.clip(f(P),-h*.5,h*.5)[...,None]
    q=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); T=T[:,::-1] if (np.einsum('ij,ij->i',q,n[T[:,0]])>0).mean()<.5 else T; return P,n,T,mat(P)
if 'net' in HV:
    U=[]
    for ti,T in enumerate(TYPER):
        for pi,P in enumerate(POSER):
            if pi==5: continue
            # hvert materiale får sin egen flade, så kanten mellem hår, hue og hud bliver skarp; det, der ligger inde i noget andet, klippes væk
            k=T.get('s',1.); b=T['b']; HH=[]; lo,hi,h=(-.66,-.02,-.36),(.66,2.10,.56),.0115; ax=[np.arange(u,v+h,h,dtype=F) for u,v in zip(lo,hi)]
            G=np.concatenate([fan(np.stack(np.meshgrid(ax[0][i:i+16],ax[1],ax[2],indexing='ij'),-1),P,T,1) for i in range(0,len(ax[0]),16)],1)
            for m in range(6):
                if G[m].min()>0: continue
                p,t,_,_=marching_cubes(G[m],0,spacing=(h,)*3); p=(p+np.array(lo)).astype(F); g=lambda q:fan(q,P,T,1)[m]; e=.006; n=np.stack([g(p+A(*np.eye(3)[i]*e))-g(p-A(*np.eye(3)[i]*e)) for i in range(3)],-1); n/=np.maximum(lg(n),1e-9)[...,None]; p=p-n*np.clip(g(p),-.006,.006)[...,None]
                q=np.cross(p[t[:,1]]-p[t[:,0]],p[t[:,2]]-p[t[:,0]]); t=t[:,::-1] if (np.einsum('ij,ij->i',q,n[t[:,0]])>0).mean()<.5 else t; D=fan(p,P,T,1); D[m]=9; t=t[~(D.min(0)<-.010)[t].all(1)]
                br=np.unique(t); om=np.full(len(p),-1); om[br]=np.arange(len(br)); HH.append(dict(P=np.round(p[br]*k,4).tolist(),N=np.round(n[br],3).tolist(),T=om[t].tolist(),K=[6 if m==5 else m]*len(br),del_=m))
            if not T.get('vante'):
                for s in(-1,1):
                    W,a,*_=haandramme(P,s,b); c=W+a*.07; hp,hn,ht,_=net(lambda q:haand(q,P,s,b),tuple(c-.135),tuple(c+.135),.0052,lambda p:np.zeros(len(p))); HH.append(dict(P=np.round(hp*k,4).tolist(),N=np.round(hn,3).tolist(),T=ht.tolist(),K=[0]*len(hp),del_=9))
            U.append(dict(navn=f'f{ti}{pi}',H=HH)); print(U[-1]['navn'],[len(h['T']) for h in HH],flush=True)
    # sædet tæt på: buet sæde og ryg af ét stykke plast på en stålbøjle
    def stol(p):
        x,y,z=p[...,0],p[...,1],p[...,2]; q=np.stack([x,y-.42-.45*x*x+.10*np.clip(z,-.2,.2)-.05*ss(.12,.22,z)*0,z-.01],-1); d=boks(q,(0,0,0),(.222,.013,.205),.013); a=np.radians(13); r=np.stack([x,(y-.41)*np.cos(a)-(z+.185)*np.sin(a)*-1*-1,(z+.185)*np.cos(a)+(y-.41)*np.sin(a)-.55*x*x],-1); ry=boks(r,(0,.205,0),(.222,.215,.012),.012); d=smin(d,ry,.05)
        hul=boks(r,(0,.30,0),(.055,.013,.05),.012); d=smax(d,-hul,.006); st=np.minimum(kap(p,(0,.40,-.10),(0,.22,-.36),.020),boks(p,(0,.16,-.40),(.05,.09,.012),.004)); return d,st
    def fs(p): a,b=stol(p); return np.minimum(a,b)
    P,n,t,m=net(fs,(-.27,.02,-.46),(.27,.90,.27),.0085,lambda p:np.where(stol(p)[0]<stol(p)[1],0,1)); U.append(dict(navn='stol',P=np.round(P,4).tolist(),N=np.round(n,3).tolist(),T=t.tolist(),K=m.astype(int).tolist())); print('stol',len(t))
    json.dump(U,open('ud/fan_raa.json','w'))
# ---------- spilleren ----------
if 'spiller' in HV:
    PE,BR,NK,HO,SK,AL,HA,HF,KN,AN=[np.array(v) for v in((0,.98,0),(0,1.28,0),(0,1.50,-.005),(0,1.635,.018),(.185,1.435,-.01),(.262,1.165,-.02),(.312,.935,.012),(.095,.95,0),(.108,.51,.018),(.118,.085,-.018))]
    KNO=[('hofte',-1,PE),('bryst',0,(0,1.10,0)),('hoved',1,NK),('va',1,SK*[-1,1,1]),('vu',3,AL*[-1,1,1]),('ha',1,SK),('hu',5,AL),('vl',0,HF*[-1,1,1]),('vs',7,KN*[-1,1,1]),('vf',8,AN*[-1,1,1]),('hl',0,HF),('hs',10,KN),('hf',11,AN)]
    sp=lambda p:np.concatenate([np.abs(p[...,:1]),p[...,1:]],-1)                       # figuren er ens på begge sider
    def fold(p,f,a): return a*(np.sin(p[...,1]*f+np.sin(p[...,0]*23+p[...,2]*17)*1.4)*.6+np.sin(p[...,1]*f*.53+p[...,0]*31-p[...,2]*27)*.4)
    def hud(p):
        q=sp(p); d=smin(ell(p,HO,(.074,.106,.092)),kap(p,NK-A(0,.05,0),HO-A(0,.04,.018),.054,.050),.03); d=smin(d,ell(p,HO+A(0,-.062,.030),(.052,.042,.056)),.03); d=smin(d,ell(p,HO+A(0,-.010,.090),(.012,.021,.016)),.012); d=np.minimum(d,ell(q,HO+A(.077,-.010,-.006),(.012,.028,.018)))
        a=smin(kap(q,SK,AL,.052,.043),ell(q,AL*.62+SK*.38,(.050,.085,.052)),.02); a=smin(a,kap(q,AL,HA,.041,.029),.02); a=smin(a,ell(q,AL*.70+HA*.30+A(0,0,.004),(.043,.075,.044)),.02); dd=enh(HA-AL); a=smin(a,ell(q,HA+dd*.055,(.022,.052,.040)),.016); a=smin(a,kap(q,HA+dd*.05+A(0,0,.02),HA+dd*.085+A(-.006,0,.042),.012,.010),.012)
        l=smin(kap(q,HF,KN,.062,.056),ell(q,HF*.50+KN*.50+A(0,0,.016),(.064,.15,.068)),.03); l=smin(l,ell(q,KN+A(0,.0,.022),(.046,.056,.046)),.02); l=smin(l,kap(q,KN,KN*.6+AN*.4,.054,.050),.02); return np.minimum(np.minimum(d,a),l)
    def haar(p): e=p-A(*HO); d=smax(ell(p,HO+A(0,.022,-.010),(.083,.102,.101)),np.minimum(e[...,2]-.034,.066-e[...,1]),.012); return smax(d,-e[...,1]-.045,.01)-.0015*np.sin(p[...,0]*160)*np.sin(p[...,2]*140)
    def troje(p):
        q=sp(p); d=smin(ell(p,(0,1.345,.002),(.172,.165,.118)),ell(p,(0,1.12,-.004),(.150,.185,.108)),.09); d=smin(d,kap(q,(0,1.44,-.012),SK+A(-.012,-.004,0),.066,.064),.05); d=smin(d,smax(cyl(p,(0,1.00,-.004),.168,.10,.01),0*p[...,0]-9,.01)*1. if 0 else ell(p,(0,1.02,-.004),(.168,.13,.124)),.06); e=SK*.42+AL*.58; ar=kap(q,SK,e,.069,.074); t=((q-A(*SK))@A(*enh(AL-SK))); ar=smax(ar,t-.165,.004); d=smin(d,ar,.030); d=d+fold(p,46,.0032)*ss(1.42,1.2,p[...,1]); d=smax(d,.945-p[...,1],.004); hals=ell(p,NK+A(0,.018,.010),(.064,.055,.070)); return smax(d,-hals,.006)
    def shorts(p): q=sp(p); d=ell(p,(0,.965,-.006),(.158,.105,.118)); d=smin(d,smax(kap(q,HF+A(.006,.02,0),A(.122,.66,.012),.103,.112),.655-p[...,1],.004),.028); return smax(d,p[...,1]-1.015,.01)+fold(p,38,.0030)
    def stroemper(p): q=sp(p); m=KN*.52+AN*.48; d=smin(kap(q,KN+A(0,-.050,-.004),AN,.057,.041),ell(q,KN*.66+AN*.34+A(0,0,-.020),(.054,.105,.056)),.02); d=smax(d,p[...,1]-.445,.004); return np.minimum(d,smax(np.abs(p[...,1]-.432)-.014,d-.004,.003))
    def stoevler(p): q=sp(p); d=smin(ell(q,AN+A(0,-.022,.045),(.040,.044,.120)),ell(q,AN+A(0,-.012,-.022),(.040,.052,.048)),.03); d=smax(d,-(p[...,1]-.012),.006); return d
    DEL=[('hud',0,hud,(-.42,.40,-.20),(.42,1.78,.24),.0085),('troje',1,troje,(-.36,.90,-.20),(.36,1.56,.20),.0085),('shorts',2,shorts,(-.28,.63,-.20),(.28,1.04,.20),.0085),('stroemper',3,stroemper,(-.22,.04,-.14),(.22,.47,.12),.0075),('stoevler',4,stoevler,(-.20,-.02,-.16),(.20,.13,.20),.0065),('haar',5,haar,(-.12,1.55,-.14),(.12,1.80,.14),.0075)]
    def vgt(p,m):
        n=len(p); W=np.zeros((n,len(KNO)),F); x,y,z=p.T; h=(x>0); sg=np.where(h,1.,-1.); q=np.stack([np.abs(x),y,z],1)
        ta=(q-A(*SK))@A(*enh(AL-SK)); u=lg((q-A(*SK))-ta[:,None]*A(*enh(AL-SK))); arm=ss(-.035,.075,ta)*ss(.135,.175,np.abs(x))*(m in(0,1))*(y>.72)*(ss(1.18,1.24,y) if m==1 else 1)
        if m==0: arm=np.where((np.abs(x)>np.where(y<1.06,.212,.15))&(y>.70)&(y<1.50),np.maximum(arm,ss(.02,.05,ta)),0)      # hænderne hænger ud for hoften i hvilestillingen
        if m in(2,3,4,5): arm=arm*0
        te=(q-A(*AL))@A(*enh(HA-AL)); un=ss(-.045,.045,te); lb=(y<1.0)&(arm==0)&(m!=1)&(m!=5); lk=ss(1.0,.90,y) if m==2 else np.where(lb,1.,0.); lk=lk*ss(0,.03,np.abs(x)) if m==2 else lk; kn=ss(.560,.455,y); an=ss(.125,.065,y) if m!=4 else ss(.14,.09,y)
        if m==0: lk=np.where((y<1.02)&(arm<.01),1.,0.)
        r=1-arm-lk; hov=ss(1.49,1.545,y) if m!=1 else 0*y; br=ss(1.0,1.18,y); W[:,2]=r*hov; W[:,1]=r*(1-hov)*br; W[:,0]=r*(1-hov)*(1-br)
        for s,(a,b,l,k_,f_) in((-1,(3,4,7,8,9)),(1,(5,6,10,11,12))):
            i=sg==s; W[i,a]=(arm*(1-un))[i]; W[i,b]=(arm*un)[i]; W[i,l]=(lk*(1-kn))[i]; W[i,k_]=(lk*kn*(1-an))[i]; W[i,f_]=(lk*kn*an)[i]
        W=np.maximum(W,0); W/=np.maximum(W.sum(1,keepdims=True),1e-6); J=np.argsort(-W,1)[:,:2]; w=np.take_along_axis(W,J,1); w=w/w.sum(1,keepdims=True); return J,w[:,0]
    U=[]; alt=lambda p:np.stack([d[2](p) for d in DEL],0)
    for n,m,f,lo,hi,h in DEL:
        P,N,T,_=net(f,lo,hi,h,lambda p:np.zeros(len(p))); J,w=vgt(P,m); 
        # skygge i folder og fuger
        o=np.ones(len(P)); D=0
        for t,k in((.012,.25),(.035,.35),(.08,.35)): D=D+k*np.clip((t-np.minimum.reduce([g(P+N*t) for nn,mm,g,*_ in DEL if nn!=n or 1]))/t,0,1)
        o=np.clip(1-D,.25,1); mm=np.full(len(P),m); 
        U.append(dict(navn=n,P=np.round(P,5).tolist(),N=np.round(N,4).tolist(),T=T.tolist(),K=mm.astype(int).tolist(),J=J.astype(int).tolist(),W=np.round(w,4).tolist(),O=np.round(o,3).tolist())); print(n,len(T),flush=True)
    json.dump(dict(knogler=[dict(n=n,far=f,p=[float(x) for x in p]) for n,f,p in KNO],dele=U),open('ud/spiller_raa.json','w'))
