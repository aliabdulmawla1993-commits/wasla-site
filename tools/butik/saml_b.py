# Samler butikken: lys bages i tre lag (vinduer, spots, lamper), støj fjernes, og alt pakkes.   python3 saml_b.py rum [sppKort] [sppPunkt]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../taarn'))      # kit.py, hus.py og moebler.py deles med tårnet
import sys, os, json, math, time, subprocess, ctypes, struct, importlib, numpy as np, cv2
import kit, hus, moebler as M
from kit import *
navn=sys.argv[1]; S1=int(sys.argv[2]) if len(sys.argv)>2 else 24; S2=int(sys.argv[3]) if len(sys.argv)>3 else 64
AW=int(os.environ.get('AW',2048)); UDM='ud'; os.makedirs(UDM,exist_ok=True); t0=time.time()
import plan_b as PL; PL.byg(); nO=len(hus.OE)
O=kit.OBJ
def ret(x,y,z): v=np.array([x,y,z],float); return v/np.linalg.norm(v)
sol=ret(0,1,0); sol2=ret(0,1,0); GRUND=np.array([.45,.40,.36]); open('ud/spots.bin','wb').write(b''.join(struct.pack('8f',*p,*d,i,v) for p,d,i,v in PL.SPOT))
# ---- materialernes middelfarve ----
def lin(a): return np.where(a>.04045,((a+.055)/1.055)**2.4,a/12.92)
mid={}
for n in kit.MAAL:
    p=f'ud/tex/{n}.webp'
    if os.path.exists(p): mid[n]=lin(cv2.imread(p).astype(np.float64)[...,::-1]/255).mean((0,1))
mid.update(vare=np.ones(3),sand=np.ones(3),poolflise=np.array([.25,.62,.62]),vand=np.zeros(3),farve=np.ones(3),blank=np.ones(3)*.9,metal=np.ones(3)*.55,lys=np.zeros(3),ild=np.zeros(3),skaerm=np.ones(3)*.8,spejl=np.ones(3)*.75,blade=np.ones(3),gardin=np.ones(3)*.85,kunst=np.array([.5,.42,.35]),kappe=np.ones(3)*.2)
trans=dict(gardin=.45,skaerm=.45,blade=.3,vare=1e-4); USYNLIG={'glas','frost','vand'}
# ---- læg øerne ud på kortet ----
def pak(oe,W):
    ii=sorted(range(len(oe)),key=lambda i:-oe[i]['h']); x=y=r=0
    for i in ii:
        q=oe[i]
        if x+q['w']+3>W: x=0;y+=r;r=0
        q['x'],q['y']=x+1,y+1; x+=q['w']+3; r=max(r,q['h']+3)
    return y+r
def stoer(sk):
    for q in hus.OE: b=q['b']; q['d']=q['dens']*sk; q['w']=int(math.ceil((b[2]-b[0])*q['d']))+1; q['h']=int(math.ceil((b[3]-b[1])*q['d']))+1
AH=int(os.environ.get('AH',1024)); a,b=.2,3.0
for _ in range(24):
    m=(a+b)/2; stoer(m)
    if max(q['w'] for q in hus.OE)+3<=AW and pak(hus.OE,AW)<=AH: a=m
    else: b=m
stoer(a); pak(hus.OE,AW); TH=AH; print('tæthed',round(a*46),'px/m, øer',nO,'kort',AW,AH)
# ---- scene til lysbageren ----
mats={};ml=[];Ps=[];Ts=[];Ms=[];li=[];le=[];ln=[];off=0;toff=0; BP=[];BN=[];BC=[];BT=[];vo=[]
for o in O:
    P=o['P'];T=o['T'];mt=o['mat']; 
    if mt not in USYNLIG:
        al=tuple(np.round(np.clip(mid.get(mt,np.ones(3)*.6)*np.array(o['tint'] if mt not in('lys','ild') else (0,0,0)),0,.92),3)); tr=1e-4 if o.get('kun_bag') else trans.get(mt,0); k=(al,tr)
        if k not in mats: mats[k]=len(ml); ml.append([*al,tr])
        Ps.append(P);Ts.append(T+off);Ms.append(np.full(len(T),mats[k]))
        if mt=='lys' or 'lysi' in o:
            e=o['tint'] if mt=='lys' else o['lysi']
            for i in range(len(T)): li.append(toff+i);le.append(e);ln.append(o.get('ned',0))
        off+=len(P);toff+=len(T)
    if o['slags']=='v' and mt not in ('glas','lys','frost','vand','ild') and not o.get('kun_bag'):
        n=len(P); f=P[T].mean(1); s=np.zeros((n,3));c=np.zeros(n)
        ar=np.linalg.norm(np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]),axis=1)+1e-9
        for j in range(3): np.add.at(s,T[:,j],f*ar[:,None]); np.add.at(c,T[:,j],ar)
        o['vo']=sum(len(q) for q in BP); BP.append(P);BN.append(o['N']);BC.append(np.where(c[:,None]>0,s/np.maximum(c,1e-12)[:,None],P));BT.append(np.full(n,1 if mt in trans else 0))
Ps=np.concatenate(Ps);Ts=np.concatenate(Ts);Ms=np.concatenate(Ms);BP=np.concatenate(BP);BN=np.concatenate(BN);BC=np.concatenate(BC);BT=np.concatenate(BT)
with open('ud/ind.bin','wb') as f:
    f.write(struct.pack('8I',len(Ps),len(Ts),len(ml),len(li),len(hus.OE),AW,TH,len(BP))); f.write(np.array([*sol,.03,*sol2,*GRUND],np.float32).tobytes())
    for a_,t in ((Ps,'f4'),(Ts,'u4'),(Ms,'u4'),(np.array(ml),'f4'),(np.array(li),'u4'),(np.array(le).reshape(-1,3),'f4'),(np.array(ln),'f4')): f.write(np.asarray(a_).astype(t).tobytes())
    for q in hus.OE: f.write(struct.pack('12f',*q['O'],*q['du'],*q['dv'],*q['n'])+struct.pack('5f',*q['b'],q['d'])+struct.pack('4i',q['x'],q['y'],q['w'],q['h']))
    for a_,t in ((BP,'f4'),(BN,'f4'),(BC,'f4'),(BT,'u4')): f.write(a_.astype(t).tobytes())
del Ps,Ts,Ms; print('bygget',round(time.time()-t0,1),'s; punkter',len(BP),flush=True)
subprocess.run(['./bag','ud/ind.bin','ud/lys.bin',str(S1),str(S2)],check=True)
D=np.fromfile('ud/lys.bin',np.float32); K=D[:AW*TH*13].reshape(TH,AW,13); PV=D[AW*TH*13:].reshape(-1,4,3)
# ---- fyld huller, fjern støj ----
def fyld(img,ok,n=64):
    img=img.copy();ok=ok.copy().astype(np.float32); k=np.ones((3,3),np.float32)
    for _ in range(n):
        if ok.min()>0: break
        s=cv2.filter2D(img*ok[...,None],-1,k,borderType=cv2.BORDER_CONSTANT); w=cv2.filter2D(ok,-1,k,borderType=cv2.BORDER_CONSTANT); m=(ok==0)&(w>0); img[m]=s[m]/w[m][:,None]; ok[m]=1
    return img
oid=ctypes.CDLL(os.path.abspath('lib/libOpenImageDenoise.so.1')) if os.path.exists('lib/libOpenImageDenoise.so.1') else None
def stoejfri(img):
    img=np.ascontiguousarray(img,np.float32); out=np.empty_like(img); h,w=img.shape[:2]; o=oid
    o.oidnNewDevice.restype=ctypes.c_void_p; o.oidnNewFilter.restype=ctypes.c_void_p; o.oidnNewFilter.argtypes=[ctypes.c_void_p,ctypes.c_char_p]; dv=o.oidnNewDevice(0); o.oidnCommitDevice(ctypes.c_void_p(dv)); f=o.oidnNewFilter(dv,b'RTLightmap')
    o.oidnSetSharedFilterImage.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_void_p,ctypes.c_int]+[ctypes.c_size_t]*5
    for n,a in ((b'color',img),(b'output',out)): o.oidnSetSharedFilterImage(f,n,a.ctypes.data,3,w,h,0,0,0)
    o.oidnSetFilter1i.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_int]; o.oidnSetFilter1i(f,b'maxMemoryMB',900); o.oidnCommitFilter(ctypes.c_void_p(f)); o.oidnExecuteFilter(ctypes.c_void_p(f)); e=ctypes.c_char_p(); o.oidnGetDeviceError.argtypes=[ctypes.c_void_p,ctypes.c_void_p]; r=o.oidnGetDeviceError(dv,ctypes.byref(e))
    if r: print('OIDN',r,e.value)
    o.oidnReleaseFilter(ctypes.c_void_p(f)); o.oidnReleaseDevice(ctypes.c_void_p(dv)); return out
def uden_gnister(im,o):
    """enkelte alt for lyse prikker (tilfældige lysveje) dæmpes, før hullerne fyldes, så de ikke breder sig i hjørnerne"""
    im=np.ascontiguousarray(im,np.float32); L=im@np.array([.2126,.7152,.0722],np.float32); f=np.ascontiguousarray(fyld(im,o,3)@np.array([.2126,.7152,.0722],np.float32)); med=cv2.medianBlur(f,5); g=(L>med*2.2+.01)&o
    if not g.any(): return im
    nb=cv2.filter2D(((L>med*1.7+.008)&o).astype(np.float32),-1,np.ones((3,3),np.float32),borderType=cv2.BORDER_CONSTANT); g&=nb<=3; im=im.copy(); im[g]*=(np.maximum(med[g],1e-4)/np.maximum(L[g],1e-6))[:,None]; return im
ok=K[...,12]>0; Q=[]
for g in range(3):
    im=np.zeros((TH,AW,3),np.float32)
    for q in hus.OE:           # hver ø for sig, så lyset ikke smitter mellem fladerne
        s=np.s_[q['y']:q['y']+q['h'],q['x']:q['x']+q['w']]; im[s]=fyld(uden_gnister(K[s][...,g*3:g*3+3],ok[s]) if min(q['w'],q['h'])>6 else K[s][...,g*3:g*3+3],ok[s],400)
    im=np.clip(im,0,40); r=stoejfri(im); r=np.maximum(r,0); mk=np.zeros((TH,AW),bool)
    for q in hus.OE: mk[q['y']:q['y']+q['h'],q['x']:q['x']+q['w']]=1
    Q.append(fyld(r,mk,3))
print('lys færdigt',round(time.time()-t0),'s',flush=True)
LW=np.array([.2126,.7152,.0722]); VN=np.array(M.VARM); VN=VN/(VN@LW)
gr=[Q[0]@LW,Q[1]@LW,(Q[2]/VN)@LW]; SK=[float(max(.05,np.percentile(x[ok],99.8))) for x in gr]; SK[2]=min(SK[2],4.0); print('skala',[round(x,2) for x in SK])
if os.environ.get('TOMT'):     # samme skala som det fyldte rum, halv størrelse
    SK=json.load(open(f'ud/{navn}.json'))['skK']
    for i,x in enumerate(gr):
        y=cv2.resize(np.sqrt(np.clip(x/SK[i],0,1)).astype(np.float32),(AW//2,AH//2),interpolation=cv2.INTER_AREA); cv2.imwrite(f'ud/{navn}0-l{i}.webp',np.clip(y*255+np.random.default_rng(i).uniform(-.35,.35,y.shape)+.5,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
    print('tomt rum, i alt',round(time.time()-t0),'s'); raise SystemExit
for i,x in enumerate(gr):
    y=np.sqrt(np.clip(x/SK[i],0,1)); y=np.clip(y*255+np.random.default_rng(i).uniform(-.35,.35,y.shape)+.5,0,255).astype(np.uint8); cv2.imwrite(f'ud/{navn}-l{i}.webp',y,[cv2.IMWRITE_WEBP_QUALITY,94])
tot=Q[0]*.4+Q[1]+Q[2]/VN; g_=(gr[0]*.4+gr[1]+gr[2])[...,None]; tn=np.clip((tot+.004)/(g_+.004),0,2)/2; cv2.imwrite(f'ud/{navn}-t.webp',(cv2.resize(tn,(AW//4,AH//4),interpolation=cv2.INTER_AREA)[...,::-1]*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88])
# ---- punktlys: glat ens punkter (samme sted, samme retning) ----
PL2=[PV[:,0]@LW,PV[:,1]@LW,(PV[:,2]/VN)@LW,PV[:,3]@LW]; key=np.concatenate([np.round(BP*500),np.round(BN*3)],1).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.reshape(-1); cnt=np.bincount(inv); U2=[np.bincount(inv,w)/cnt for w in PL2]
# udjævn mellem naboer med samme retning: møbler får blødt lys uden pletter
Ee=[]; 
for o in O:
    if 'vo' in o: T=o['T']+o['vo']; Ee.append(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]))
Ee=np.concatenate(Ee); w_=np.clip((BN[Ee[:,0]]*BN[Ee[:,1]]).sum(1)-.55,0,1)*np.exp(-((BP[Ee[:,0]]-BP[Ee[:,1]])**2).sum(1)/.018); m_=w_>.01; Ea,Eb,w_=inv[Ee[m_,0]],inv[Ee[m_,1]],w_[m_]; nU=len(cnt); W_=np.bincount(Ea,w_,nU)+np.bincount(Eb,w_,nU)
for k_,(lam,it) in enumerate(((.8,3),(.35,1),(.8,3),(.35,1))):
    for _ in range(it): U2[k_]=(U2[k_]+lam*(np.bincount(Ea,w_*U2[k_][Eb],nU)+np.bincount(Eb,w_*U2[k_][Ea],nU)))/(1+lam*W_)
PL2=[u[inv] for u in U2]
SP=[.6,4.0,4.0]; PLq=np.concatenate([np.stack([np.sqrt(np.clip(w/s,0,1)) for w,s in zip(PL2,SP)],1),np.ones((len(BP),1))],1)
# ---- pak til siden ----
gr={}
for o in O:
    if o.get('kun_bag'): continue
    gr.setdefault((o['lag'],o['mat'],o['slags']),[]).append(o)
hd=[];bl=[];bo=0
allP=np.concatenate([o['P'] for o in O if not o.get('kun_bag')]); lo=allP.min(0)-.01;hi=allP.max(0)+.01
def add(a): 
    global bo
    a=np.ascontiguousarray(a).tobytes(); r=(bo,len(a)); bl.append(a); bo+=len(a); return r
for (lg,mt,sl),l in gr.items():
    P=np.concatenate([o['P'] for o in l]);N=np.concatenate([o['N'] for o in l]);oo=np.cumsum([0]+[len(o['P']) for o in l]);T=np.concatenate([o['T']+k for o,k in zip(l,oo)])
    Us=[]
    for o in l: U=o['U']; Us.append(U-np.floor(U.min(0)) if mt not in('kunst','ild') else U)
    U=np.concatenate(Us);ul=U.min(0);uh=np.maximum(U.max(0),ul+1e-6); nv=len(P)
    e=dict(lag=lg,mat=mt,slags=sl,nv=nv,ni=T.size,ul=ul.tolist(),uh=uh.tolist(),ts=bool(l[0].get('tosidet',0)) or mt in('blade','gardin','skaerm'))
    e['p']=add(np.concatenate([np.round((P-lo)/(hi-lo)*65535),np.zeros((nv,1))],1).astype(np.uint16)); e['n']=add(np.concatenate([np.round(N*127),np.zeros((nv,1))],1).astype(np.int8)); e['u']=add(np.round((U-ul)/(uh-ul)*65535).astype(np.uint16)); e['i']=add(T.astype(np.uint32).ravel())
    tm=max(1.0,max(max(o['tint']) for o in l)); e['tm']=tm
    if any(tuple(o['tint'])!=(1,1,1) for o in l): e['t']=add(np.concatenate([np.tile(np.append(np.round(np.sqrt(np.clip(np.array(o['tint'])/tm,0,1))*255),255),(len(o['P']),1)) for o in l]).astype(np.uint8))
    if sl=='l': e['v']=add(np.round(np.concatenate([(o['uv1']*hus.OE[o['isl']]['d']+[hus.OE[o['isl']]['x']+0,hus.OE[o['isl']]['y']+0])/[AW,AH] for o in l]).clip(0,1)*65535).astype(np.uint16))
    elif 'vo' in l[0]: e['c']=add(np.round(np.concatenate([PLq[o['vo']:o['vo']+len(o['P'])] for o in l])*255).astype(np.uint8))
    hd.append(e)
meta=dict(navn=navn,lo=lo.tolist(),hi=hi.tolist(),skK=SK,skP=SP,grp=hd,kort=[AW,AH])
open(f'ud/{navn}.raw','wb').write(b''.join(bl)); json.dump(meta,open(f'ud/{navn}.json','w'))
print('grupper',len(hd),'rå',bo//1024,'kB; i alt',round(time.time()-t0),'s')

