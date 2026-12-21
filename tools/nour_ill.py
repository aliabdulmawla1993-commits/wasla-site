# Laver illustrationerne i nour/ill ud fra 3D-scenerne. Start 'python3 -m http.server 8777' i roden, og koer: python3 tools/nour_ill.py nour/ill [historie-id ...]
import sys,base64,os,time
from playwright.sync_api import sync_playwright
out,ids=sys.argv[1],sys.argv[2:]
os.makedirs(out,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':760,'height':520});pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type=='error' and print('CON',m.text))
    pg.goto('http://localhost:8777/tools/nour_ill.html');pg.wait_for_function('window.ok',timeout=60000)
    L=pg.evaluate('Object.fromEntries(Object.entries(S).map(([k,v])=>[k,v.length]))')
    t=time.time()
    for i in (ids or [k for k in L if k!='hero']):
        i,_,only=i.partition(':')
        for k in ([int(only)] if only else range(L[i])):
            try: d=pg.evaluate('([i,k])=>snap(i,k)',[i,k])
            except Exception as e: print('FEJL',i,k,str(e)[:200]);continue
            open(f'{out}/{i}-{k}.webp','wb').write(base64.b64decode(d.split(',')[1]))
    print('tid',round(time.time()-t))
