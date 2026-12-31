"""Tager billederne til boligsiderne fra 3D-visningen. Kør en server i roden på port 8080 først."""
import io,sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
ROD=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');UD=os.path.join(ROD,'media','boliger')
def gem(b,n):
    im=Image.open(io.BytesIO(b)).convert('RGB').resize((1200,800),Image.LANCZOS)
    im.save(f'{UD}/{n}-1200.webp',quality=80,method=6);im.resize((600,400),Image.LANCZOS).save(f'{UD}/{n}-600.webp',quality=78,method=6)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':2400,'height':1600},reduced_motion='reduce');pg.on('pageerror',lambda e:print('FEJL',e))
    for i in sys.argv[1:] or ['boegevej','eksempelvej-11','eksempelvej-27','eksempelvej-7','eksempelvej-19']:
        pg.goto(f'http://localhost:8080/tools/boliger/proeve.html?u=1&b={i}');pg.wait_for_function('window.klar',timeout=120000)
        n=pg.evaluate('B.plan.etager.length')
        for e in range(n):
            pg.evaluate(f'A.hus();A.saetEtage({e})')
            d=[r for r in pg.evaluate(f'B.plan.etager[{e}].rum.map(r=>r[0])') if not pg.evaluate(f'A.kanNaa("{r}")')]
            print(i,e,'kan ikke nås:',d)
            pg.evaluate("A.vink({az:-.42,po:.66,af:.94})");pg.wait_for_timeout(400);pg.evaluate('A.tegn()');gem(pg.screenshot(),f'{i}-hus'+(str(e) if e else ''))
        for r in pg.evaluate('B.vis'):
            e=pg.evaluate(f'B.plan.etager.findIndex(q=>q.rum.some(r=>r[0]==="{r}"))');pg.evaluate(f'A.hus();A.saetEtage({e});A.gaa("{r}")');pg.wait_for_timeout(400);pg.evaluate('A.tegn()');gem(pg.screenshot(),f'{i}-{r}')
