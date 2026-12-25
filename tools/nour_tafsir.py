"""Henter tafsir pr. sprog fra udgiveren QuranEnc.com (uændret tekst, med versionsnummer)."""
import json,os,time,urllib.request
B='https://quranenc.com/api/v1/'
def g(u):
    for i in range(6):
        try:return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (mitnour.com)'}),timeout=60))
        except Exception as e:print(u,e,flush=True);time.sleep(3*(i+1))
    raise SystemExit('fejl '+u)
A=g(B+'translations/list')['translations']
for t in A:
    if t['language_iso_code'] in('en','ar','tr','fa','ku','ur','da','kmr') or 'mokht' in t['key']:print(json.dumps(t,ensure_ascii=False),flush=True)
K={t['key']:t for t in A};V={}
W={'en':['english_mokhtasar'],'ar':['arabic_mokhtasar'],'tr':['turkish_mokhtasar'],'fa':['persian_mokhtasar'],'ku':['kurdish_mokhtasar'],'ur':['urdu_mokhtasar','urdu_saadi']}
for l,ks in W.items():
    k=next((k for k in ks if k in K),None)
    if not k:print('FINDES IKKE',l,ks);continue
    os.makedirs(f'cases/nour-quran/tafsir/{l}',exist_ok=True)
    for n in range(1,115):
        r=g(f'{B}translation/sura/{k}/{n}')['result'];r.sort(key=lambda x:int(x['aya']))
        assert [int(x['aya']) for x in r]==list(range(1,len(r)+1)),(k,n)
        d=[x['translation'] for x in r];f=[x.get('footnotes') or '' for x in r]
        json.dump(d,open(f'cases/nour-quran/tafsir/{l}/{n}.json','w'),ensure_ascii=False,separators=(',',':'))
        if any(f) and n<4:print(k,n,'fodnoter',[x for x in f if x][:2])
    V[l]={a:K[k][a] for a in('key','version','title','last_update') if a in K[k]};print('ok',l,V[l],flush=True)
json.dump(V,open('cases/nour-quran/tafsir/version.json','w'),ensure_ascii=False,indent=1)
