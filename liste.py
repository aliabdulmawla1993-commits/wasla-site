"""Hvilke udgaver har QuranEnc.com på sine egne sider? Ændrer intet."""
import json,re,urllib.request,urllib.error
def g(u):
    try: r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (mitnour.com)'}),timeout=60); return r.status,r.geturl(),r.read().decode('utf8','replace')
    except urllib.error.HTTPError as e: return e.code,u,''
    except Exception as e: return str(e),u,''
ud={}
for u in ['https://quranenc.com/en','https://quranenc.com/en/home','https://quranenc.com/en/tafsir','https://quranenc.com/en/browse/english_mokhtasar','https://quranenc.com/en/browse/english_mokhtasar/112','https://quranenc.com/en/browse/english_saadi','https://quranenc.com/en/browse/english_moyassar','https://quranenc.com/en/browse/danish_mokhtasar','https://quranenc.com/en/browse/danish_rwwad','https://quranenc.com/en/language/english','https://quranenc.com/en/language/danish']:
    s,e,h=g(u); t=re.search(r'<title>(.*?)</title>',h,re.S); ud[u]={'status':s,'endte':e,'titel':t[1].strip() if t else '','tegn':len(h),'udgaver':sorted(set(re.findall(r'/browse/([a-z_]+)',h))),'version':sorted(set(re.findall(r'V\d+\.\d+\.\d+',h)))[:5],'links':sorted(set(re.findall(r'href="(https://quranenc\.com/en/[a-z_/]+)"',h)))[:60]}
    print(s,u,ud[u]['titel'][:80],len(ud[u]['udgaver']))
json.dump(ud,open('svar-liste.json','w'),ensure_ascii=False,indent=1)
