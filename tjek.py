"""Sammenligner Koranens oversættelser og forklaringer på Mit Nour med QuranEnc.com, vers for vers. Ændrer intet."""
import json,os,re,sys,time,difflib,urllib.request
from concurrent.futures import ThreadPoolExecutor
B='https://quranenc.com/api/v1/'; Q='side/cases/nour-quran/'
def g(u,raa=False):
    for i in range(6):
        try:
            r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (mitnour.com)'}),timeout=60).read()
            return r.decode('utf8') if raa else json.loads(r)
        except Exception as e: f=str(e); time.sleep(2*(i+1))
    return {'fejl':f}
ud={'liste':[],'ens':{},'sider':{}}
L=g(B+'translations/list').get('translations',[])
for t in L:
    if t.get('language_iso_code') in ('en','ar','tr','fa','ku','ur','da','kmr') or 'mokht' in t['key'] or 'saadi' in t['key']: ud['liste'].append({k:t.get(k) for k in ('key','language_iso_code','version','last_update','title','description')})
print(json.dumps(ud['liste'],ensure_ascii=False,indent=0)[:6000],flush=True)
P={'t/ar':'arabic_moyassar','t/ur':'urdu_junagarhi','t/fa':'persian_ih','t/ku':'kurdish_bamoki','t/tr':'turkish_rwwad','d':'english_saheeh',
   'tafsir/ar':'arabic_mokhtasar','tafsir/tr':'turkish_mokhtasar','tafsir/fa':'persian_mokhtasar','tafsir/ku':'kurdish_mokhtasar','tafsir/ur':'urdu_saadi','tafsir/en':'english_mokhtasar'}
def lokal(m,n):
    if m=='d': return [v['d'] for v in json.load(open(f'{Q}{n}.json'))]
    return json.load(open(f'{Q}{m}/{n}.json'))
norm=lambda s: re.sub(r'\s+',' ',str(s or '')).strip()
for m,k in P.items():
    with ThreadPoolExecutor(6) as p: R=list(p.map(lambda n:g(f'{B}translation/sura/{k}/{n}'),range(1,115)))
    ens=naesten=forsk=mangler=0; ex=[]; fejl=[r['fejl'] for r in R if 'fejl' in r]
    for n,r in enumerate(R,1):
        if 'result' not in r: mangler+=1; continue
        x=sorted(r['result'],key=lambda v:int(v['aya'])); y=lokal(m,n)
        if len(x)!=len(y): ex.append([n,'antal',len(x),len(y)]); 
        for a,(q,o) in enumerate(zip(x,y),1):
            if isinstance(o,int): o=y[o-1]
            t=q['translation']
            if t==o: ens+=1
            elif norm(t)==norm(o): naesten+=1
            else:
                forsk+=1
                if len(ex)<4: ex.append([n,a,round(difflib.SequenceMatcher(None,norm(t)[:1500],norm(o)[:1500]).ratio(),3),t[:400],str(o)[:400]])
    h=g('https://quranenc.com/en/browse/'+k,True); h=h if isinstance(h,str) else ''
    v=sorted(set(re.findall(r'[Vv]\s?(\d+\.\d+\.\d+)',re.sub(r'<script.*?</script>','',h,flags=re.S))))[:6]
    ud['ens'][m]={'key':k,'ens':ens,'ens_på_nær_mellemrum':naesten,'forskellige':forsk,'suraer_der_ikke_kunne_hentes':mangler,'fejl':fejl[:2],'versioner_på_siden':v,'eksempler':ex}
    print(m,k,ens,naesten,forsk,mangler,v,flush=True)
json.dump(ud,open('svar.json','w'),ensure_ascii=False,indent=1)
