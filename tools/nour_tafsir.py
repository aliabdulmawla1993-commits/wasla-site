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

def p(u):
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (mitnour.com)'}),timeout=60);b=r.read().decode('utf8','replace');print('PROBE',r.status,u,len(b),b[:260].replace('\n',' '),flush=True)
    except Exception as e:print('PROBE',u,e,flush=True)
for k in ['english_mokhtasar','arabic_mokhtasar','arabic_moyassar','turkish_mokhtasar','persian_mokhtasar','kurdish_mokhtasar','urdu_mokhtasar','urdu_saadi','persian_saadi','kurdish_saadi','danish_mokhtasar']:p(B+'translation/sura/'+k+'/112');p('https://quranenc.com/en/browse/'+k)
