from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=getattr(p,__import__("sys").argv[1]).launch();E=[]
    for W,H,L in((390,780,'da'),(360,640,'ur'),(844,390,'da'),(1280,800,'tr')):
        g=b.new_page(viewport={'width':W,'height':H});g.on('pageerror',lambda e:E.append(str(e)[:150]));g.goto(f'http://localhost:8123/nour/?sprog={L}#leg');g.wait_for_timeout(2000)
        op=lambda i:(g.evaluate("closeMod()"),g.wait_for_timeout(300),g.evaluate("i=>{document.querySelector(`.spk[data-s=\"${i}\"]`).click()}",i),g.wait_for_timeout(900),g.evaluate("document.querySelector('#sgo,#go')?.click()"),g.wait_for_timeout(900))
        op('hvilken');g.wait_for_selector('.sandk canvas');q=g.locator('.sandk canvas').bounding_box();g.screenshot(path=f'/tmp/r-{W}-0.png')
        g.mouse.move(q['x']+20,q['y']+20);g.mouse.down()
        for k in range(8): g.mouse.move(q['x']+(q['width']-20 if k%2==0 else 20),q['y']+20+k*q['height']/9,steps=8)
        g.wait_for_timeout(100);g.screenshot(path=f'/tmp/r-{W}-1.png');g.mouse.up();g.wait_for_timeout(900);v=g.evaluate("document.querySelector('.sandk canvas').className")
        op('bobler');ok=0
        for _ in range(60):
            t=g.locator('.bob button:not([disabled]):not(.r)').first
            try:
                bb=g.evaluate("()=>{const c=document.querySelector('.bob').getBoundingClientRect();for(const x of document.querySelectorAll('.bob button:not([disabled])')){const r=x.getBoundingClientRect();if(r.top>Math.max(c.top,0)&&r.bottom<Math.min(c.bottom,innerHeight))return[r.x+r.width/2,r.y+r.height/2]}return null}")
                if bb:g.mouse.click(*bb)
            except Exception as e:pass
            g.wait_for_timeout(150);ok=g.evaluate("document.querySelectorAll('.bob .r').length")
            if ok:break
        g.screenshot(path=f'/tmp/r-{W}-2.png')
        op('tael');[ (g.locator('.trk button:not([disabled])').first.click(force=True),g.wait_for_timeout(250)) for _ in range(g.locator('.trk button').count())];g.wait_for_timeout(1900);tv=g.is_visible('.tvg');g.screenshot(path=f'/tmp/r-{W}-3.png')
        op('raekke')
        for x in range(4):g.evaluate("x=>document.querySelector(`.rkk[data-k=\"${x}\"] .rkb`)?.click()",x)
        g.wait_for_timeout(2200);g.screenshot(path=f'/tmp/r-{W}-4.png');print(W,L,'sand',v,'boble',ok,'tæl',tv,'minibog',g.is_visible('.mini .on'));g.close()
    print(E);b.close()
from PIL import Image
o=Image.new('RGB',(1500,1250));y=0
for W,H in((390,780),(360,640),(844,390),(1280,800)):
    h=int(300*H/W) if W<500 else 187;h=min(h,400)
    for k in range(5):
        m=Image.open(f'/tmp/r-{W}-{k}.png').convert('RGB');m.thumbnail((295,h));o.paste(m,(k*300,y))
    y+=h+5
o.save('/tmp/a6.jpg',quality=88)
