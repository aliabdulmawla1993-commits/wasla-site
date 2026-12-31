# alle sider i WebKit (Safaris motor) på telefonbredde: fejl i koden og tekst, der ikke bliver tegnet
from wk import WK; import time,json,cv2,numpy as np,glob,os,sys
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))+'/'; L=[]
for g in ['*.html','en/*.html','ar/*.html','ku/*.html','tr/*.html','cases/*.html','skabeloner/*.html','skabeloner/*/*.html','*/index.html','cases/*/index.html','en/*/index.html','ar/*/index.html','*/cases/*/index.html']: L+=glob.glob(R+g)
L=sorted({f[len(R):] for f in L if not any(q in f for q in ('/_','/preview/','404.html','/some/'))}); print(len(L),'sider',flush=True); D3=('3d','stadion','bio','etage','resort')
if len(sys.argv)>1: L=[f for f in L if any(a in f for a in sys.argv[1:])]
b=None; ud=[]
K='''const o=[],w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const t=n.data.trim();if(t.length<2)continue;const e=n.parentElement;if(!e||/SCRIPT|STYLE|NOSCRIPT|OPTION|TEXTAREA|TITLE/.test(e.tagName))continue;const c=getComputedStyle(e);if(c.visibility!=="visible"||+c.opacity<.35||c.webkitTextFillColor==="rgba(0, 0, 0, 0)")continue;let p=e,op=1,cl=null;while(p&&p!==document.body){const d=getComputedStyle(p);op*=+d.opacity;if(d.overflowX!=="visible"||d.overflowY!=="visible"){const q=p.getBoundingClientRect();cl=cl?[Math.max(cl[0],q.left),Math.max(cl[1],q.top),Math.min(cl[2],q.right),Math.min(cl[3],q.bottom)]:[q.left,q.top,q.right,q.bottom];}p=p.parentElement;}if(op<.4)continue;const r=document.createRange();r.selectNodeContents(n);const q=r.getClientRects()[0];if(!q||q.width<8||q.height<7)continue;let x=[q.left,q.top,q.right,q.bottom];if(cl)x=[Math.max(x[0],cl[0]),Math.max(x[1],cl[1]),Math.min(x[2],cl[2]),Math.min(x[3],cl[3])];if(x[2]-x[0]<8||x[3]-x[1]<7||x[0]<0||x[1]<0||x[2]>innerWidth||x[3]>innerHeight)continue;const m=document.elementFromPoint((x[0]+x[2])/2,(x[1]+x[3])/2);if(m&&!(e===m||e.contains(m)||m.contains(e)))continue;o.push([t.slice(0,40),e.tagName+(e.id?"#"+e.id:"")+"."+String(e.className).slice(0,24),...x.map(Math.round)]);if(o.length>220)break;}return o;'''
for i,f in enumerate(L):
    if b is None: b=WK(447,844,port=int(os.environ.get('P0','4610'))+i%50)
    t=time.time(); fejl=[]; tomme=[]
    try:
        b.gaa('http://127.0.0.1:8125/'+f); time.sleep(11 if any(d in f for d in D3) else 1.6); H=b.js('return document.documentElement.scrollHeight'); bred=b.js('return document.documentElement.scrollWidth-innerWidth')
        for s in range(0,min(7,max(1,int(np.ceil(H/780))))):
            b.js('window.scrollTo({top:arguments[0],behavior:"instant"})',s*780); time.sleep(.75); q=b.js(K); b.foto('/tmp/al'+os.environ.get('P0','')+'.png'); im=cv2.imread('/tmp/al'+os.environ.get('P0','')+'.png').astype(int); k=im.shape[1]/447
            for tx,sel,x0,y0,x1,y1 in q:
                a=im[int(y0*k):int(y1*k),int(x0*k):int(x1*k)]
                if a.size and int(np.ptp(a.reshape(-1,3),axis=0).max())<14: tomme.append((tx,sel,s))
        fejl=b.js('return window.__e||[]')
        if bred>1: fejl.append(f'siden er {bred} px for bred')
    except Exception as e: fejl=['STOP '+str(e)[:160]]; b.luk(); b=None
    fejl=[e for e in dict.fromkeys(fejl) if 'accounts.google' not in e and 'gsi' not in e]
    if fejl or tomme: print(f'{f}  {round(time.time()-t)}s  fejl={fejl[:4]}  usynlig tekst={tomme[:5]} ({len(tomme)})',flush=True)
    elif i%15==0: print('…',i,f,flush=True)
if b: b.luk()
print('FÆRDIG',len(L))
