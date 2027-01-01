"""Henter den urdu forklaring (Tafsir as-Saadi, udgave 1.0.0) fra QuranEnc.coms egne sider, så den kan vises uændret med kilde og udgave."""
import os,time,urllib.request
from concurrent.futures import ThreadPoolExecutor
def g(n):
    u=f'https://quranenc.com/en/browse/urdu_saadi/{n}'
    for i in range(6):
        try: b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (mitnour.com)'}),timeout=60).read(); open(f'ud/{n}.html','wb').write(b); return n,len(b)
        except Exception as e: f=e; time.sleep(2*(i+1))
    return n,str(f)
os.makedirs('ud',exist_ok=True)
with ThreadPoolExecutor(6) as p: r=list(p.map(g,range(1,115)))
print([x for x in r if not isinstance(x[1],int)],sum(x[1] for x in r if isinstance(x[1],int)))
