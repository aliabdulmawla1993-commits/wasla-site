"""Sammenligner den urdu forklaring (Tafsir as-Saadi) på Mit Nour med QuranEnc.coms egne sider, afsnit for afsnit. Ændrer intet."""
import json,re,html,time,urllib.request,difflib
from concurrent.futures import ThreadPoolExecutor
def g(u):
    for i in range(5):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (mitnour.com)'}),timeout=60).read().decode('utf8')
        except Exception as e: f=e; time.sleep(2*(i+1))
    return ''
def ren(s): return re.sub(r'[^\u0600-\u06ff0-9a-zA-Z]','',re.sub(r'[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff\u0640]','',s))
def side(n):
    h=g(f'https://quranenc.com/en/browse/urdu_saadi/{n}'); h=re.sub(r'<(script|style).*?</\1>','',h,flags=re.S)
    return n,len(h),ren(html.unescape(re.sub(r'<[^>]+>','',h)))
ud={'suraer':{},'eksempler':[]}; ialt=fundet=tegn=tegnf=0
with ThreadPoolExecutor(8) as p: S=dict((n,(l,t)) for n,l,t in p.map(side,range(1,115)))
for n in range(1,115):
    l,t=S[n]; o=[x for x in json.load(open(f'side/cases/nour-quran/tafsir/ur/{n}.json')) if isinstance(x,str)]; a=b=0
    for x in o:
        for q in re.split(r'\n\s*\n',x):
            r=ren(q)
            if len(r)<12: continue
            ialt+=1; a+=1; tegn+=len(r)
            if r in t: fundet+=1; b+=1; tegnf+=len(r)
            elif len(ud['eksempler'])<12:
                m=difflib.SequenceMatcher(None,r[:400],t,autojunk=False) if len(t)<60000 else None
                ud['eksempler'].append([n,q[:300],(t[max(0,m.find_longest_match(0,min(400,len(r)),0,len(t)).b-20):][:300] if m else '')])
    ud['suraer'][n]=[l,a,b]
ud['ialt']=[ialt,fundet,tegn,tegnf]; print(ud['ialt'],flush=True); json.dump(ud,open('svar-saadi.json','w'),ensure_ascii=False,indent=1)
