"""Henter tafsir pr. sprog fra udgiveren QuranEnc.com (uændret tekst, med versionsnummer)."""
import json,os,time,urllib.request
B='https://quranenc.com/api/v1/'
def g(u):
    for i in range(6):
        try:return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (mitnour.com)'}),timeout=60))
        except Exception as e:print(u,e,flush=True);time.sleep(3*(i+1))
    raise SystemExit('fejl '+u)
import re
V={}
for l,k in {'ar':'arabic_mokhtasar','tr':'turkish_mokhtasar','fa':'persian_mokhtasar','ku':'kurdish_mokhtasar'}.items():
    h=urllib.request.urlopen(urllib.request.Request('https://quranenc.com/en/browse/'+k,headers={'User-Agent':'Mozilla/5.0 (mitnour.com)'}),timeout=60).read().decode('utf8')
    ver=re.findall(r'[Vv]\s?(\d+\.\d+\.\d+)',re.sub(r'<script.*?</script>','',h,flags=re.S))
    os.makedirs(f'cases/nour-quran/tafsir/{l}',exist_ok=True)
    for n in range(1,115):
        r=g(f'{B}translation/sura/{k}/{n}')['result'];r.sort(key=lambda x:int(x['aya']))
        assert [int(x['aya']) for x in r]==list(range(1,len(r)+1)),(k,n)
        if any(x.get('footnotes') for x in r):print('FODNOTE',k,n,[x['footnotes'] for x in r if x.get('footnotes')][:2],flush=True)
        json.dump([x['translation'] for x in r],open(f'cases/nour-quran/tafsir/{l}/{n}.json','w'),ensure_ascii=False,separators=(',',':'))
    V[l]={'key':k,'version':ver[:1],'alle':sorted(set(ver))[:5]};print('ok',l,V[l],flush=True)
json.dump(V,open('cases/nour-quran/tafsir/version.json','w'),ensure_ascii=False,indent=1)
