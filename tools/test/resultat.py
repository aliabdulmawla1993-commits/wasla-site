import json,collections,re,os,urllib.parse as U,sys
D=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'crawl.json')); R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
def vis(t,f,n=30):
    X=[(u,x) for u,o in D.items() for x in (f(o) or [])]; print('==',t,len(X)); [print('   ',u,'|',str(x)[:230]) for u,x in X[:n]]
vis('kodefejl',lambda o:o['fejl']); vis('netfejl',lambda o:o['net']); vis('billede vises ikke',lambda o:o.get('img')); vis('for bred',lambda o:[f'{k}: {v}' for k,v in o.get('bred',{}).items()],60)
vis('tekst klippet',lambda o:o.get('klip'),60); vis('felt under 16 px (iPhone zoomer)',lambda o:o.get('zoom'),40); vis('knap uden navn',lambda o:o.get('navn'),40)
C=collections.Counter(); E={}
for u,o in D.items():
    for x in o.get('smaa',[]): k=re.sub(r'\s\d+x\d+$','',x); C[k]+=1; E.setdefault(k,(u,x))
print('== smaa knapper',len(C)); [print('   ',n,E[k]) for k,n in C.most_common(40)]
A=collections.defaultdict(list)
for u,o in D.items():
    for v in o.get('axe',[]): A[(v[0],v[1])].append((u,v[2],v[3]))
print('== axe'); 
for k,v in sorted(A.items(),key=lambda x:-len(x[1])):
    print('  ',k,len(v),'sider',sum(x[1] for x in v),'steder')
    for x in v[:7]: print('       ',x[0],x[1],x[2][:2])
# links efter kode er koert
ids={}
def side(p):
    q=R+p
    if os.path.isdir(q): return os.path.exists(q+'/index.html')
    return os.path.exists(q) or os.path.exists(q+'.html')
bad=collections.defaultdict(set)
for u,o in D.items():
    for h in o.get('links',[]):
        if re.match(r'(mailto:|tel:|javascript:|data:|blob:|sms:|#)',h) or h.startswith('http') and 'wasla.dk' not in h: continue
        p=U.unquote(U.urlparse(U.urljoin('https://wasla.dk'+u,h)).path)
        if not side(p): bad[h].add(u)
print('== doede links efter koden er koert',len(bad)); [print('   ',h,list(v)[:3]) for h,v in bad.items()]
