import sys,importlib,base64,numpy as np,cv2
import kit,hus
from collections import deque
for n in ('e','p'):
    PL=importlib.import_module('plan_'+n); hus.nulstil(); G=PL.byg(); J=PL.meta(G); g=J['gang']; k=np.unpackbits(np.frombuffer(base64.b64decode(g['b']),np.uint8))[:g['w']*g['h']].reshape(g['h'],g['w'])
    im=cv2.cvtColor((k*255).astype(np.uint8),cv2.COLOR_GRAY2BGR); im=cv2.resize(im,None,fx=4,fy=4,interpolation=cv2.INTER_NEAREST); grp={}
    lab=cv2.connectedComponents(k,connectivity=4)[1]
    for s in J['st']:
        x,z=int((s['p'][0]-g['x'])*10),int((s['p'][1]-g['z'])*10); f=k[z,x]; grp.setdefault(s['b'],set()).add(int(lab[z,x])); print(n,s['b'],s['n'],'fri' if f else 'SPÆRRET',lab[z,x]); cv2.circle(im,(x*4,z*4),7,(0,160,0) if f else (0,0,255),-1); cv2.putText(im,s['b']+' '+s['n'],(x*4+9,z*4+4),0,.42,(200,80,0),1,cv2.LINE_AA)
    cv2.imwrite(f'ud/gang-{n}.png',im); print(n,'dele',grp,'glød',len(J['gloed']),'døre',hus.DOERE)
