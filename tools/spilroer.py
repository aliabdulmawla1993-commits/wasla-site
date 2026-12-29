# rigtige bevægelser i de fem nye spil på fire skærme
import sys,time
from playwright.sync_api import sync_playwright
eng=sys.argv[1] if len(sys.argv)>1 else 'chromium';E=[]
def c(b):return b['x']+b['width']/2,b['y']+b['height']/2
with sync_playwright() as p:
    br=getattr(p,eng).launch()
    for W,H,L in((390,780,'da'),(360,640,'ur'),(844,390,'da'),(820,1180,'ar'),(1280,800,'tr')):
        g=br.new_page(viewport={'width':W,'height':H});g.set_default_timeout(6000);g.on('pageerror',lambda e:E.append(str(e)[:200]));g.goto(f'http://localhost:8123/nour/?sprog={L}#leg');g.wait_for_timeout(2200);U=[]
        def op(i):
            g.evaluate("closeMod()");g.wait_for_timeout(300);g.evaluate("i=>document.querySelector(`.spk[data-s=\"${i}\"]`).click()",i);g.wait_for_timeout(700)
            for _ in range(2):g.evaluate("document.querySelector('#sgo,#go')?.click()");g.wait_for_timeout(400)
        def drag(a,b,shot=None):
            for l in(a,b):l.evaluate("e=>{const r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)e.scrollIntoView({block:'nearest'})}")
            x,y=c(a.bounding_box());u,v=c(b.bounding_box());g.mouse.move(x,y);g.mouse.down();g.mouse.move((x+u)/2,(y+v)/2,steps=6);g.wait_for_timeout(60)
            if shot:g.screenshot(path=shot)
            g.mouse.move(u,v,steps=6);g.wait_for_timeout(60);g.mouse.up()
        bred=lambda:g.evaluate("document.querySelector('#mbody').scrollWidth-document.querySelector('#mbody').clientWidth")
        # 1 lygten: tryk i mørket er ikke et svar, tryk i lyset er
        op('hoer');n=g.locator('.nat');bs=[c(x.bounding_box()) for x in n.locator('button').all()];g.mouse.click(*bs[3]) if False else None
        g.mouse.move(*bs[0]);g.wait_for_timeout(100);g.screenshot(path=f'/tmp/f-{W}-0.png')
        # berøring uden mus: pointer fra mørke
        d=g.evaluate("""([x,y])=>{const b=document.elementFromPoint(x,y).closest('button');const n=b.closest('.nat');const s=(t,o)=>b.dispatchEvent(new PointerEvent(t,{bubbles:true,pointerId:7,pointerType:'touch',clientX:x,clientY:y,...o}));s('pointerdown');s('pointerup');b.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:x,clientY:y}));const f=b.className;s('pointerdown');b.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1,clientX:x,clientY:y}));return[f,b.className]}""",bs[-1]);U.append(('lygte',d,bred()))
        for x in bs[:-1]:
            if g.locator('.nat .r').count():break
            g.mouse.move(*x);g.mouse.click(*x);g.wait_for_timeout(80)
        U.append(g.locator('.nat .r').count());g.wait_for_timeout(500);g.screenshot(path=f'/tmp/f-{W}-1.png')
        # 2 puslespil
        op('hvilken');g.wait_for_selector('.pus button');g.wait_for_timeout(600)
        for k in range(6):
            t=g.evaluate("()=>{const b=[...document.querySelectorAll('.pus button')].find(b=>b.dataset.p!==b.dataset.i);return b?[b.dataset.i,b.dataset.p]:null}")
            if not t:break
            drag(g.locator(f'.pus button[data-i="{t[0]}"]'),g.locator(f'.pus button[data-i="{t[1]}"]'),f'/tmp/f-{W}-2.png' if not k else None);g.wait_for_timeout(400)
        g.wait_for_timeout(900);U.append(('pus',k,g.locator('#sb .opt').count(),bred()));g.screenshot(path=f'/tmp/f-{W}-3.png')
        # 3 streg
        op('duaer');ks=g.evaluate("[...document.querySelectorAll('.sit')].map(b=>b.dataset.k)")
        S=lambda k:g.locator(f'.sit[data-k="{k}"]');D=lambda k:g.locator(f'.dm[data-k="{k}"]')
        drag(S(ks[0]),D(ks[1]));fj=g.locator('.nej').count();g.wait_for_timeout(800);drag(S(ks[0]),D(ks[0]));g.wait_for_timeout(200);drag(S(ks[1]),D(ks[1]),f'/tmp/f-{W}-4.png') if H>600 else (S(ks[1]).click(),D(ks[1]).click());D(ks[2]).click();S(ks[2]).click();g.wait_for_timeout(1000);U.append(('streg',fj,g.locator('.streg path.ok').count(),g.locator('.nx').count(),bred()))
        g.evaluate("document.querySelector('#mbody').scrollTop=0");g.screenshot(path=f'/tmp/f-{W}-5.png')
        # 4 familie
        op('familie');k=0
        for k in range(5):
            o=g.locator('#sb .opt:not([disabled])').first;drag(o,g.locator('.famh'),f'/tmp/f-{W}-6.png' if not k else None);g.wait_for_timeout(500)
            if g.locator('.opt.r').count():break
        U.append(('fam',k,g.locator('.opt.r').count(),g.evaluate("document.querySelector('.fam').style.getPropertyValue('--l')"),bred()))
        # 5 vend
        op('vend');K=g.locator('.vk button');drag(K.nth(0),K.nth(1),f'/tmp/f-{W}-7.png');g.wait_for_timeout(1100);U.append(('vend',g.locator('.vk .op').count(),bred()));g.screenshot(path=f'/tmp/f-{W}-8.png');g.wait_for_timeout(1700);U.append(g.locator('.vk .op').count())
        print(eng,W,L,U,flush=True);g.close()
    print('fejl',E);br.close()
from PIL import Image
o=Image.new('RGB',(9*230,460+410+110+340+150));y=0
for W,h in((390,460),(360,410),(844,110),(820,340),(1280,150)):
    for k in range(9):
        try:m=Image.open(f'/tmp/f-{W}-{k}.png').convert('RGB');m.thumbnail((226,h));o.paste(m,(k*230,y))
        except Exception:pass
    y+=h
o.save('/tmp/fem.jpg',quality=88)
