"""Fortæller Bing og de andre søgemaskiner bag IndexNow, at siderne i sidekortet er nye. Kør den kun, når de er live.  python3 indexnow.py"""
import json,re,urllib.request
V='https://mitnour.com';hent=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (Mit Nour)'}),timeout=30)
K=re.search(r'^[0-9a-f]{32}$',open('tools/indexnow.txt').read(),re.M)[0]
assert hent(f'{V}/{K}.txt').read().decode().strip()==K,'nøglefilen er ikke live'
U=re.findall(r'<loc>([^<]+)</loc>',hent(V+'/sitemap.xml').read().decode());assert len(U)>70,len(U)
for u in U[1:4]:assert hent(u).status==200
r=urllib.request.Request('https://api.indexnow.org/indexnow',data=json.dumps({'host':'mitnour.com','key':K,'keyLocation':f'{V}/{K}.txt','urlList':U}).encode(),headers={'Content-Type':'application/json; charset=utf-8'})
print('sendt',len(U),'adresser, svar',urllib.request.urlopen(r,timeout=30).status)
