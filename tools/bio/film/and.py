# Den store badeand: samme form som i Klodsen, men blød hele vejen rundt. Gemmes til filmen.
import numpy as np, json
from skimage.measure import marching_cubes
def ell(p,c,r,rx=0):
    q=p-np.array(c)
    if rx: a,b=np.cos(rx),np.sin(rx); q=np.stack([q[...,0],q[...,1]*a-q[...,2]*b,q[...,1]*b+q[...,2]*a],-1)
    r=np.array(r); q=q/r; k0=np.linalg.norm(q,axis=-1); k1=np.linalg.norm(q/r,axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
s=.0016; lo=np.array([-.066,-.004,-.100]); hi=np.array([.066,.128,.088]); p=np.stack(np.meshgrid(*[np.arange(a,b,s) for a,b in zip(lo,hi)],indexing='ij'),-1)
f=smin(ell(p,(0,.036,-.004),(.050,.037,.058)),ell(p,(0,.088,.030),(.0315,.0305,.0315)),.012); f=smin(f,ell(p,(0,.060,-.062),(.017,.013,.026),-.75),.016)
for q in(-1,1): f=smin(f,ell(p,(q*.046,.045,-.012),(.011,.021,.034),.12),.005)
f=np.maximum(f,.0015-p[...,1])
nb=.5+.0*f
v,t,n,_=marching_cubes(f,0,spacing=(s,)*3); v+=lo; g=np.stack(np.gradient(f,s),-1); from scipy.ndimage import map_coordinates as mc; ix=((v-lo)/s).T; N=np.stack([mc(g[...,k],ix,order=1) for k in range(3)],1); N/=np.linalg.norm(N,axis=1,keepdims=True)
a=v[t[:,0]];fn=np.cross(v[t[:,1]]-a,v[t[:,2]]-a); w=(fn*N[t[:,0]]).sum(1)<0; t[w]=t[w][:,::-1]
json.dump(dict(p=np.round(v,5).ravel().tolist(),n=np.round(N,3).ravel().tolist(),i=t.ravel().tolist()),open('/home/claude/w/trailer/and.json','w')); print(len(v),len(t))
