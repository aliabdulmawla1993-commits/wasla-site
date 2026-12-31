# Pakker legetøjet til siden (3D-visning, tog, racerbiler, ænder).   python3 pak_ting.py ud.bin navn,navn,...   (eller "alle")
import sys, gzip, json, numpy as np
import legetoej as L, kit
EK=dict(vogn=lambda:L.vogn(L.GROEN),vogn2=lambda:L.vogn(L.GUL),vogn3=lambda:L.vogn(L.BLAA),klods1=lambda:L.knopklods(1,1,(1,1,1)),klods2=lambda:L.knopklods(2,1,(1,1,1)),klods22=lambda:L.knopklods(2,2,(1,1,1)),klods24=lambda:L.knopklods(4,2,(1,1,1)))
navne=list(L.ALT)+[k for k in EK if k.startswith('klods')] if sys.argv[2]=='alle' else sys.argv[2].split(',')
hd={}; bl=[]; bo=0
def add(a):
    global bo
    a=np.ascontiguousarray(a).tobytes(); a+=b'\0'*(-len(a)%4); r=bo; bl.append(a); bo+=len(a); return r
tot=0
for n in navne:
    kit.OBJ.clear(); (L.ALT.get(n) or EK[n])(); P=np.concatenate([o['P'] for o in kit.OBJ]); lo=P.min(0); hi=P.max(0); G={}
    for o in kit.OBJ: G.setdefault(o['mat'],[]).append(o)
    dele=[]
    for m,l in G.items():
        p=np.concatenate([o['P'] for o in l]);N=np.concatenate([o['N'] for o in l]);oo=np.cumsum([0]+[len(o['P']) for o in l]);T=np.concatenate([np.asarray(o['T'])+k for o,k in zip(l,oo)]);c=np.concatenate([np.tile(np.sqrt(np.clip(o['tint'],0,1.2)/1.2)*255,(len(o['P']),1)) for o in l])
        q=np.round((p-lo)/(hi-lo)*65535).astype(np.uint16); nn=np.round(N*127).astype(np.int8); cc=np.round(c).astype(np.uint8); key=np.concatenate([q.astype(np.int64),nn.astype(np.int64),cc.astype(np.int64)],1)
        uv=np.concatenate([o['U'] for o in l]) if m in('eg','boucle','linned') else None
        if uv is not None: key=np.concatenate([key,np.round(uv*2000).astype(np.int64)],1)
        _,f,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1); T=inv[T]; T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]; tot+=len(T)
        e=dict(m=m,nv=len(f),ni=int(T.size),p=add(q[f]),n=add(np.concatenate([nn[f],np.zeros((len(f),1),np.int8)],1)),c=add(np.concatenate([cc[f],np.full((len(f),1),255,np.uint8)],1)),i=add(T.astype(np.uint16 if len(f)<65536 else np.uint32).ravel()))
        if uv is not None: e['u']=add(uv[f].astype(np.float32))
        dele.append(e)
    hd[n]=dict(lo=np.round(lo,5).tolist(),hi=np.round(hi,5).tolist(),dele=dele)
j=json.dumps(hd,separators=(',',':')).encode(); j+=b' '*(-(len(j)+4)%4); raa=len(j).to_bytes(4,'little')+j+b''.join(bl); z=gzip.compress(raa,9); open(sys.argv[1],'wb').write(z); print(sys.argv[1],len(navne),'stykker',tot,'trekanter',len(z)//1024,'kB')
