import kit, moebler as m, math
tot=0
def tael(navn,f):
    n=len(kit.OBJ); f(); o=kit.OBJ[n:]; print(f"{navn:12s}{len(o):4d} dele {sum(len(q['P']) for q in o):6d} p {sum(len(q['T']) for q in o):6d} t",end=' | ')
for n,f in dict(sofa=lambda:m.sofa(puder=[(-.8,m.HV,'linned')]),chaise=lambda:m.sofa(3.0,chaise=1),laenestol=m.laenestol,stol=m.stol,barstol=m.barstol,spisebord=m.spisebord,koekken=lambda:m.koekken(4,taarn=2,vask=0,kog=1),oe=m.koekkenoe,seng=lambda:m.seng(plaid=m.HV),skab=lambda:m.skab(2),reol=m.reol,figen=m.plante,oliven=lambda:m.plante(1.8,'oliven'),monstera=lambda:m.plante(1,'monstera'),graes=lambda:m.plante(1,'graes'),kasse=m.plantekasse,gardin=lambda:m.gardin(1.2),vask=m.vaskbord,toilet=m.toilet,kar=m.badekar,ligge=m.liggestol,lampe=m.gulvlampe,taeppe=lambda:m.taeppe(2.4,3.2,m.HV,m.SO),tv=m.tvbaenk,bord=m.skrivebord,kstol=m.kontorstol,astol=m.altanstol,billede=lambda:m.billede(.7,1,0),natb=m.natbord).items(): tael(n,f)
print()
import numpy as np
for o in kit.OBJ:
    P,T,N=o['P'],o['T'],o['N']; f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); a=np.linalg.norm(f,axis=1); b=((f*N[T].mean(1)).sum(1)<-1e-12)&(a>1e-9)
    if b.mean()>.02 or not np.isfinite(P).all() or not np.isfinite(N).all(): print('ADVARSEL',o['mat'],len(T),round(b.mean(),3))
