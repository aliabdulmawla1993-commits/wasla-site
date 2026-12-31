# Popcorn, sodavand og nachos til armlænet.   python3 ting_s.py ud/ting.bin
import sys,os; HER=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(HER,'../taarn')); sys.path.insert(0,HER)
import math, gzip, json, numpy as np, kit
from kit import *
pi=math.pi; ROED=(.52,.018,.030); HVID=(.92,.88,.80); GULD=(.78,.52,.20); R=np.random.default_rng(8)
def kugle(rx,ry,rz,x,y,z,mat='farve',tint=(1,1,1),n=8,m=5):
    a=np.linspace(-pi/2,pi/2,m+1)
    with ved(x,y,z,float(R.uniform(0,6)),float(R.uniform(-.5,.5)),s=1): 
        o=drej([(max(0,math.cos(q))*1.,math.sin(q)) for q in a],n,mat,tint,skarp=179)
    c=np.array([x,y,z]); M=kit._st[-1]; c2=M[:3,:3]@c+M[:3,3]; o['P']=c2+(o['P']-c2)*np.array([rx,ry,rz]); return o
def popcorn():
    # stribet spand, bredest foroven
    n=24
    for i in range(n):
        a0,a1=2*pi*i/n,2*pi*(i+1)/n; t=ROED if i%4<2 else HVID; r0,r1=.062,.088
        for h0,h1 in ((0,.075),(.075,.150)):
            ra,rb=r0+(r1-r0)*h0/.15,r0+(r1-r0)*h1/.15; p=lambda a,r,h:(math.cos(a)*r,h,math.sin(a)*r)
            o=flade([p(a1,ra,h0),p(a0,ra,h0),p(a0,rb,h1),p(a1,rb,h1)],'papir',t); 
            m=np.stack([o['P'][:,0],o['P'][:,1]*0,o['P'][:,2]],1); m/=np.maximum(np.linalg.norm(m,axis=1,keepdims=True),1e-9); o['N']=m if True else o['N']; f=np.cross(o['P'][o['T'][0,1]]-o['P'][o['T'][0,0]],o['P'][o['T'][0,2]]-o['P'][o['T'][0,0]])
            if f@m[o['T'][0,0]]<0: o['T']=o['T'][:,::-1]
    roer(np.array([[math.cos(a)*.089,.150,math.sin(a)*.089] for a in np.linspace(0,2*pi,33)[:-1]]),.0022,6,'papir',HVID,luk=True); cyl(.0615,.004,0,.001,0,'papir',HVID,n=24)
    # popcorn i en top
    for i in range(74):
        r=.080*math.sqrt(R.random()); a=R.uniform(0,2*pi); h=.146+.046*(1-(r/.085)**2)*R.uniform(.55,1.05); c=(math.cos(a)*r,h,math.sin(a)*r); g=R.uniform(.85,1.)
        for k in range(4):
            d=R.normal(size=3); d/=np.linalg.norm(d); s=R.uniform(.0062,.0092); kugle(s,s*.86,s,c[0]+d[0]*.0062,c[1]+d[1]*.0052,c[2]+d[2]*.0062,'popcorn',tuple(np.array([.95,.86,.62] if k else [.92,.66,.26])*g),7,4)
def baeger():
    drej([(0,0),(.031,0),(.032,.002),(.0415,.142),(.0425,.144)],28,'papir',ROED); drej([(.0365,.060),(.0372,.060),(.0388,.092),(.0381,.092)],28,'papir',GULD)
    drej([(.0440,.140),(.0448,.143),(.0445,.149),(.041,.1505),(.040,.156),(.036,.158),(0,.158)],28,'laag',(.80,.80,.80)); roer([(.004,.10,.0),(.006,.205,.002),(.010,.215,.004),(.034,.236,.012)],.0032,8,'papir',HVID)
def nachos():
    plade(Polygon(rrekt(-.105,-.080,.105,.080,.02)),0,.006,'papir',ROED,r=.002,sub=1); 
    for (a,b,c,d) in ((-.105,-.08,.105,-.08),(.105,-.08,.105,.08),(.105,.08,-.105,.08),(-.105,.08,-.105,-.08)): 
        e=np.array([a,b]);f=np.array([c,d]);m=(e+f)/2; u=m/np.linalg.norm(m)*.012; flade([(a,.004,b),(c,.004,d),(c+u[0],.040,d+u[1]),(a+u[0],.040,b+u[1])],'papir',HVID,tosidet=1); flade([(c,.004,d),(a,.004,b),(a+u[0],.040,b+u[1]),(c+u[0],.040,d+u[1])],'papir',ROED,tosidet=1)
    for i in range(30):
        with ved(R.uniform(-.085,.040),.016+.020*R.random()+i*.0007,R.uniform(-.060,.060),R.uniform(0,6),R.uniform(-.6,.6),R.uniform(-.6,.6)): plade(Polygon([(-.026,-.017),(.026,-.017),(0,.028)]).buffer(.003),0,.0022,'farve',tuple(np.array([.86,.50,.13])*R.uniform(.85,1.1)),r=.0006,sub=1)
    with ved(.070,.006,0): drej([(0,0),(.026,0),(.031,.032),(.030,.033),(.027,.026),(.0,.026)],22,'papir',HVID); drej([(.0268,.0262),(.018,.0285),(0,.0288)],22,'laag',(.62,.05,.02))
if __name__=='__main__':
    hd={};bl=[];bo=0;tot=0
    def add(a):
        global bo
        a=np.ascontiguousarray(a).tobytes(); a+=b'\0'*(-len(a)%4); r=bo; bl.append(a); bo+=len(a); return r
    for n,f in dict(popcorn=popcorn,baeger=baeger,nachos=nachos).items():
        kit.OBJ.clear(); f(); P=np.concatenate([o['P'] for o in kit.OBJ]); lo=P.min(0);hi=P.max(0);G={}; [G.setdefault(o['mat'],[]).append(o) for o in kit.OBJ]; dele=[]
        for m,l in G.items():
            p=np.concatenate([o['P'] for o in l]);N=np.concatenate([o['N'] for o in l]);oo=np.cumsum([0]+[len(o['P']) for o in l]);T=np.concatenate([np.asarray(o['T'])+k for o,k in zip(l,oo)]);c=np.concatenate([np.tile(np.sqrt(np.clip(o['tint'],0,1.2)/1.2)*255,(len(o['P']),1)) for o in l])
            if m=='popcorn': N=glat(p,T,None); N=np.where(((p-np.array([0,.12,0]))*N).sum(1,keepdims=True)<-1,-N,N)
            q=np.round((p-lo)/(hi-lo)*65535).astype(np.uint16);nn=np.round(N*127).astype(np.int8);cc=np.round(c).astype(np.uint8);key=np.concatenate([q.astype(np.int64),nn.astype(np.int64),cc.astype(np.int64)],1);_,g,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);T=inv.reshape(-1)[T];T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])];tot+=len(T)
            dele.append(dict(m=m,nv=len(g),ni=int(T.size),p=add(q[g]),n=add(np.concatenate([nn[g],np.zeros((len(g),1),np.int8)],1)),c=add(np.concatenate([cc[g],np.full((len(g),1),255,np.uint8)],1)),i=add(T.astype(np.uint16).ravel())))
        hd[n]=dict(lo=np.round(lo,5).tolist(),hi=np.round(hi,5).tolist(),dele=dele)
    j=json.dumps(hd,separators=(',',':')).encode();j+=b' '*(-(len(j)+4)%4);z=gzip.compress(len(j).to_bytes(4,'little')+j+b''.join(bl),9);open(sys.argv[1],'wb').write(z);print(sys.argv[1],tot,'trekanter',len(z)//1024,'kB')
