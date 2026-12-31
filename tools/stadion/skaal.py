# Stadion: skålen er et tværsnit, der trækkes hele vejen rundt om banen. Lyset regnes ud for himmel, sol og lamper hver for sig.
# python3 skaal.py [prøver pr. punkt] [bredde]   -> ud/skaal-l0..2.webp, ud/skaal-t.webp, ud/bane-l0..2.webp, ud/bane-t.webp, ud/skaal.json
import sys,os,json,struct,subprocess,time,ctypes,numpy as np,cv2
N=int(sys.argv[1]) if len(sys.argv)>1 else 24; BR=int(sys.argv[2]) if len(sys.argv)>2 else 1024; t0=time.time(); os.makedirs('ud',exist_ok=True)
A,B,R=50.,30.,10.; pi=np.pi
HJ=44.; LT=4*(A+B)+4*HJ                                     # hjørnerne tæller 44 m, så linjer med samme s står vinkelret på banen
def pt(d,s):
    """punkt og retning væk fra banen, d meter ude. s: 0-1 rundt. d og s er lige lange"""
    d,s=np.broadcast_arrays(np.asarray(d,float),np.asarray(s,float)); r=R+d; u=np.mod(s,1)*LT; o=np.zeros(d.shape+(4,)); L=[2*A,HJ,2*B,HJ,2*A,HJ,2*B,HJ]; g=np.zeros(d.shape,bool)
    for i,l in enumerate(L):
        m=~g&((u<l)|(i==7)); v=u[m]; rr=r[m]
        if i%2==0: o[m]={0:np.stack([-A+v,-B-rr,0*v,0*v-1],-1),2:np.stack([A+rr,-B+v,0*v+1,0*v],-1),4:np.stack([A-v,B+rr,0*v,0*v+1],-1),6:np.stack([-A-rr,B-v,0*v-1,0*v],-1)}[i]
        else: t={1:-pi/2,3:0,5:pi/2,7:pi}[i]+v/HJ*pi/2; cx,cz={1:(A,-B),3:(A,B),5:(-A,B),7:(-A,-B)}[i]; o[m]=np.stack([cx+rr*np.cos(t),cz+rr*np.sin(t),np.cos(t),np.sin(t)],-1)
        g|=m; u=np.where(g,u,u-l)
    return o
# ---------- tværsnittet: (navn, d0,y0, d1,y1, materiale, albedo, punkter på tværs) ----------
S=[]
def st(n,d0,y0,d1,y1,mat,al,k=None,tr=0.,net=True): L=np.hypot(d1-d0,y1-y0); S.append(dict(n=n,a=[round(d0,3),round(y0,3)],b=[round(d1,3),round(y1,3)],mat=mat,al=al,tr=tr,net=net,k=k or max(3,int(round(L/.21)))))
BET=(.30,.30,.31); MOE=(.07,.075,.09); STAAL=(.35,.36,.38); HV=(.62,.63,.66); SAE=(.20,.21,.24)
st('kant',-.2,.0,2.1,.0,'asfalt',(.12,.12,.125)); st('mur',2.1,0,2.1,1.12,'mur',MOE); st('murtop',2.1,1.12,2.32,1.12,'staal',STAAL,3); st('murbag',2.32,1.12,2.32,.32,'beton',BET); st('gang',2.32,.32,2.57,.32,'beton',BET,3)
RINGS=[dict(k=1,rows=22,d0=3.,dr=.85,y0=.5,yr=.42),dict(k=2,rows=18,d0=27.,dr=.85,y0=14.5,yr=.6)]
def trin(T):
    for r in range(T['rows']):
        d=T['d0']+r*T['dr']; y=T['y0']+r*T['yr']-.18; st(f"t{T['k']}.{r}",d-.43,y,d+.42,y,'trin',SAE,4)
        if r<T['rows']-1: st(f"r{T['k']}.{r}",d+.42,y,d+.42,y+T['yr'],'stoed',BET,3)
trin(RINGS[0]); yL=.5+.42*21-.18; dL=3+.85*21+.42
st('lmur',dL,yL,dL,10.2,'beton',BET); st('terrasse',dL,10.2,26,10.2,'terrasse',(.22,.20,.18)); st('loge',26,10.2,26,13.0,'loge',(.10,.09,.08)); st('udhaeng',26,13.0,25.4,13.0,'staal',HV,3); st('ribbe',25.4,13.0,25.4,15.38,'ribbe',MOE); st('ribbetop',25.4,15.38,25.62,15.38,'staal',STAAL,3); st('ribbebag',25.62,15.38,25.62,14.32,'beton',BET); st('gang2',25.62,14.32,26.57,14.32,'beton',BET)
trin(RINGS[1]); yU=14.5+.6*17-.18; dU=27+.85*17+.42
st('oemgang',dU,yU,dU+1.6,yU,'beton',BET); st('bagvaeg',dU+1.6,yU,dU+1.6,32.6,'bagvaeg',(.16,.17,.20)); DB=dU+1.6
DUG=(.80,.81,.83); st('tagkant',28.6,34.2,28.6,35.3,'tagkant',HV,4); st('tagunder',49.5,33.2,28.6,34.9,'tagunder',DUG,64,.36); st('tagover',28.6,34.9,49.5,33.2,'tagover',DUG,64,.36,False); st('facade',49.5,33.2,49.5,0,'facade',(.28,.29,.32),72); st('plads',49.5,0,78,0,'plads',(.16,.16,.17),40)
# rækker på lyskortet, en kant på hver side
y=0
for q in S: q['r']=y+1; y+=q['k']+2
HO=y+(-y%4); print('strimler',len(S),'kort',BR,HO)
MAX=dict(tagunder=1)
def normal(q,P):
    d=np.array(q['b'])-np.array(q['a']); n=np.array([-d[1],d[0]])/np.hypot(*d)      # op eller ind mod banen
    return n
# ---------- net til lysberegningen ----------
NS=256; s=np.arange(NS)/NS; Ps=[];Ts=[];Ms=[];ml=[];mk={};off=0;li=[];le=[];ln=[];toff=0
def mat(al,tr=0.):
    k=(tuple(al),tr)
    if k not in mk: mk[k]=len(ml); ml.append([*al,tr])
    return mk[k]
def net(P,T,m,lys=None,g=0):
    global off,toff
    Ps.append(P);Ts.append(np.asarray(T)+off);Ms.append(np.full(len(T),m))
    if lys is not None:
        for i in range(len(T)): li.append(toff+i);le.append(lys);ln.append(g)
    off+=len(P);toff+=len(T)
def strimmel(a,b,m,s=s,lys=None):
    pa,pb=pt(a[0],s),pt(b[0],s); P=np.concatenate([np.stack([pa[:,0],np.full(len(s),a[1]),pa[:,1]],1),np.stack([pb[:,0],np.full(len(s),b[1]),pb[:,1]],1)]); n=len(s); i=np.arange(n); j=(i+1)%n; T=np.concatenate([np.stack([i,j,n+j],1),np.stack([i,n+j,n+i],1)]); net(P,T,m,lys)
for q in S:
    if q['net']: strimmel(q['a'],q['b'],mat(q['al'],q['tr']))
net(np.array([[-61,0,-41],[61,0,-41],[61,0,41],[-61,0,41.]]),[[0,2,1],[0,3,2]],mat((.055,.115,.040)))
net(np.array([[-900,-.1,-900],[900,-.1,-900],[900,-.1,900],[-900,-.1,900.]]),[[0,2,1],[0,3,2]],mat((.08,.08,.085)))
# projektører: fire lange rækker under tagkanten, vendt mod banen
def lampe(p,mod,w,h,e):
    p=np.array(p,float); f=np.array(mod,float)-p; f/=np.linalg.norm(f); x=np.cross([0,1,0],f); x/=np.linalg.norm(x); y=np.cross(f,x); net(np.array([p-x*w/2-y*h/2,p+x*w/2-y*h/2,p+x*w/2+y*h/2,p-x*w/2+y*h/2]),[[0,1,2],[0,2,3]],mat((0,0,0),1e-4),(e,e,e),1)
LAMPER=[]; r=np.random.default_rng(2)
for i in range(72):
    f=(i+.5)/72; p=pt(29.6,f); kk=(i%3)*.17; maal=[-p[0]*(.42-kk)+r.uniform(-12,12),0,-p[1]*(.34-kk)+r.uniform(-8,8)]; LAMPER.append([round(float(p[0]),2),33.55,round(float(p[1]),2)]); lampe([p[0],33.5,p[1]],maal,1.9,.75,115.)
# lys bag tagdugen, i logerne og under øverste ring
for i in range(120): f=(i+.5)/120; p=pt(25.95,f); lampe([p[0],11.7,p[1]],[p[0]-p[2]*3,10.6,p[1]-p[3]*3],2.6,1.3,2.2)
for i in range(96): f=(i+.5)/96; p=pt(40.5,f); lampe([p[0],32.3,p[1]],[p[0]-p[2]*2.,20,p[1]-p[3]*2.],2.2,.14,16.)
for i in range(80): f=(i+.5)/80; p=pt(52,f); lampe([p[0],.4,p[1]],[p[0]-p[2]*2.4,18,p[1]-p[3]*2.4],1.0,.5,26.)
# ---------- punkter, der skal have lys ----------
u=(np.arange(BR)+.5)/BR; BP=[];BN=[]
for q in S:
    a,b=np.array(q['a']),np.array(q['b']); n=normal(q,0); k=q['k']; v=(np.arange(k)+.5)/k; v=np.clip(v,.04,.96); L=np.hypot(*(b-a)); g=.012
    for w in v:
        d,yy=a+(b-a)*w; kk=u*NS; i0=np.floor(kk); f=(kk-i0)[:,None]; p=pt(d,u); p[:,:2]=pt(d,i0/NS)[:,:2]*(1-f)+pt(d,(i0+1)/NS)[:,:2]*f; BP.append(np.stack([p[:,0]+p[:,2]*n[0]*g,np.full(BR,yy+n[1]*g),p[:,1]+p[:,3]*n[0]*g],1)); BN.append(np.stack([p[:,2]*n[0],np.full(BR,n[1]),p[:,3]*n[0]],1))
nS=sum(len(x) for x in BP); BX,BY_=BR//2,BR//2*2//3; X,Z=np.meshgrid((np.arange(BX)+.5)/BX*124-62,(np.arange(BY_)+.5)/BY_*84-42); BP.append(np.stack([X.ravel(),np.full(X.size,.012),Z.ravel()],1)); BN.append(np.tile([0,1.,0],(X.size,1)))
JN=320; X,Z=np.meshgrid((np.arange(JN)+.5)/JN*800-400,(np.arange(JN)+.5)/JN*800-400); nB=X.size; BP.append(np.stack([X.ravel(),np.full(X.size,-.085),Z.ravel()],1)); BN.append(np.tile([0,1.,0],(X.size,1)))
BP=np.concatenate(BP).astype('f4');BN=np.concatenate(BN).astype('f4'); Ps=np.concatenate(Ps);Ts=np.concatenate(Ts);Ms=np.concatenate(Ms); sol=np.array([-.80,.46,.36]); sol/=np.linalg.norm(sol)
with open('ud/ind.bin','wb') as f:
    f.write(struct.pack('8I',len(Ps),len(Ts),len(ml),len(li),0,16,16,len(BP))); f.write(np.array([*sol,.012],np.float32).tobytes())
    for a_,t in ((Ps,'f4'),(Ts,'u4'),(Ms,'u4'),(np.array(ml),'f4'),(np.array(li),'u4'),(np.array(le).reshape(-1,3),'f4'),(np.array(ln),'f4')): f.write(np.asarray(a_).astype(t).tobytes())
    for a_,t in ((BP,'f4'),(BN,'f4'),(BP,'f4'),(np.zeros(len(BP)),'u4')): f.write(np.asarray(a_).astype(t).tobytes())
print('punkter',len(BP),'trekanter',len(Ts),'lamper',len(li)); subprocess.run(['./bag_st','ud/ind.bin','ud/lys.bin','1',str(N)],check=True)
D=np.fromfile('ud/lys.bin',np.float32)[16*16*10:].reshape(-1,3,3)
oid=ctypes.CDLL(os.path.abspath('lib/libOpenImageDenoise.so.1')) if os.path.exists('lib/libOpenImageDenoise.so.1') else None
def stoejfri(img):
    img=np.ascontiguousarray(img,np.float32); out=np.empty_like(img); h,w=img.shape[:2]; o=oid
    if o is None: return img
    o.oidnNewDevice.restype=ctypes.c_void_p; o.oidnNewFilter.restype=ctypes.c_void_p; o.oidnNewFilter.argtypes=[ctypes.c_void_p,ctypes.c_char_p]; dv=o.oidnNewDevice(0); o.oidnCommitDevice(ctypes.c_void_p(dv)); f=o.oidnNewFilter(dv,b'RTLightmap'); o.oidnSetSharedFilterImage.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_void_p,ctypes.c_int]+[ctypes.c_size_t]*5
    for n,a in ((b'color',img),(b'output',out)): o.oidnSetSharedFilterImage(f,n,a.ctypes.data,3,w,h,0,0,0)
    o.oidnCommitFilter(ctypes.c_void_p(f)); o.oidnExecuteFilter(ctypes.c_void_p(f)); o.oidnReleaseFilter(ctypes.c_void_p(f)); o.oidnReleaseDevice(ctypes.c_void_p(dv)); return np.maximum(out,0)
K=np.zeros((3,HO,BR,3),np.float32); i=0
for q in S:
    m=D[i:i+q['k']*BR].reshape(q['k'],BR,3,3); i+=q['k']*BR
    for g in range(3):
        im=np.concatenate([m[:,-24:,g],m[:,:,g],m[:,:24,g]],1); im=np.repeat(im,4,0) if q['k']<12 else im; r_=stoejfri(np.clip(im,0,60)); r_=r_.reshape(q['k'],4,-1,3).mean(1) if q['k']<12 else r_; r_=r_[:,24:-24]; K[g,q['r']:q['r']+q['k']]=r_; K[g,q['r']-1]=r_[0]; K[g,q['r']+q['k']]=r_[-1]
nBa=BX*BY_; BA=[stoejfri(np.clip(D[nS:nS+nBa,g].reshape(BY_,BX,3),0,60)) for g in range(3)]; JO=[stoejfri(np.clip(D[nS+nBa:,g].reshape(JN,JN,3),0,60)) for g in range(3)]; LW=np.array([.2126,.7152,.0722]); sk=[]
for g in range(3): l=K[g]@LW; b=BA[g]@LW; m=float(max(np.percentile(l[l>0],99.7),np.percentile(b,99.7))); sk.append(round(m,4)); [cv2.imwrite(f'ud/{n}-l{g}.webp',np.clip(np.sqrt(np.clip(x/m,0,1))*255+.5,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90]) for n,x in (('skaal',l),('bane',b),('jord',JO[g]@LW))]
json.dump(dict(br=BR,ho=HO,sk=sk,sol=[round(float(x),4) for x in sol],lamper=LAMPER,st=[dict(n=q['n'],a=q['a'],b=q['b'],m=q['mat'],r=q['r'],k=q['k']) for q in S]),open('ud/skaal.json','w'),separators=(',',':'))
print('skala',sk,'filer',{f:os.path.getsize('ud/'+f)//1024 for f in sorted(os.listdir('ud')) if f.endswith(('.webp','.json'))},'i alt',round(time.time()-t0),'s')
