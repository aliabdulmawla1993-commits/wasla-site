# python3 flet_ram.py <mappe> <oven på> <ramadan> <base> <cache> <sprog>: lægger ramadankalenderen oven på en nyere udgave.
# Listerne er "oven på" + det, kalenderen har lagt bagest (og gamle linjer, som kun kalenderen har ændret)
import subprocess,json,sys,re
m,ny,ram,base,C,V=sys.argv[1:7]
vis=lambda r,f:subprocess.check_output(['git','-C',m,'show',f'{r}:{f}']).decode()
L=lambda s:json.loads(s[s.index('['):s.rindex(']')+1])
for f in ['da','en','ar','ur','fa','ku','tr']:
    p=f'nour/sprog/{f}.js';b,r,n=(L(vis(x,p)) for x in (base,ram,ny));t=vis(ny,p)
    assert len(r)>=len(b) and len(n)>=len(b)
    ud=list(n);kun=[]
    for i in range(len(b)):
        if r[i]!=b[i]:
            if n[i]==b[i]:ud[i]=r[i];kun.append(i)
            elif n[i]!=r[i]:print('OBS',f,i,'ændret begge steder; den nyere beholdes:',str(n[i])[:80],'|',str(r[i])[:80])
    ud+=r[len(b):];a=t.index('[');e=t.rindex(']')+1
    open(f'{m}/{p}','w',encoding='utf8').write(t[:a]+json.dumps(ud,ensure_ascii=False,separators=(',',':'))+t[e:])
    print(f,len(b),len(r),len(n),'->',len(ud),'kun ramadan har ændret',kun,'dubletter',len(ud)-len(set(ud)) if f=='da' else '')
p=f'{m}/nour/index.html';t=open(p,encoding='utf8').read()
def loes(x):
    h,d=x.group(1),x.group(2)
    if "NOUR_V=" in h:return re.sub(r"NOUR_V='\d+'",f"NOUR_V='{V}'",h)
    if 'spil.js' in h:return h+''.join(l for l in d.splitlines(True) if 'spil.js' not in l)
    raise SystemExit('ukendt konflikt: '+h[:200])
t=re.sub(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',loes,t,flags=re.S);open(p,'w',encoding='utf8').write(t)
p=f'{m}/nour/sw.js';t=open(p,encoding='utf8').read()
t=re.sub(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',lambda x:re.sub(r"nour-v\d+",C,x.group(1)),t,flags=re.S);open(p,'w',encoding='utf8').write(t)
