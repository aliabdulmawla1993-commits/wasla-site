import sys,json; sys.path.insert(0,'/home/claude/demoer/tools/bio')
import plan_s as S
P,N,U,T,D=S.prototype(); json.dump(dict(P=P.round(5).tolist(),N=N.round(4).tolist(),D=D.tolist(),T=T.tolist()),open('ud/saede_raa.json','w'))
