# familiequiz: træk svaret hen til lanternen, mange gange i træk
import sys,re
from playwright.sync_api import sync_playwright
PORT=8106;N=int(sys.argv[1]) if len(sys.argv)>1 else 12;ENH=sys.argv[2] if len(sys.argv)>2 else 'Pixel 7'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--autoplay-policy=no-user-gesture-required']);c=b.new_context(**p.devices[ENH],locale='da-DK');g=c.new_page();ok=0;ned=[]
    g.goto(f'http://localhost:{PORT}/?sprog=da#leg');g.wait_for_timeout(2500)
    def midt(s):
        x=g.locator(s).first.bounding_box();return x['x']+x['width']/2,x['y']+x['height']/2
    def traek(a,b,n=9):
        A=midt(a);B=midt(b);g.mouse.move(*A);g.mouse.down();g.mouse.move((A[0]*2+B[0])/3,(A[1]*2+B[1])/3,steps=n);g.mouse.move(*B,steps=n);g.mouse.up();g.wait_for_timeout(500);return A,B
    for r in range(N):
        g.evaluate("location.hash='leg'");g.wait_for_timeout(300);g.click('.spk[data-s="familie"]');g.wait_for_timeout(700);g.click('#go',force=True);g.wait_for_timeout(1500);spor=[]
        for _ in range(4):
            if g.evaluate("!!document.querySelector('#mod .nx')"):break
            x=g.evaluate("[...document.querySelectorAll('#mod .opt')].findIndex(b=>!b.disabled)");A,B=traek(f'.ov:nth-child({x+1}) .opt','.famh .fam');spor.append((x,[round(v) for v in A+B],g.evaluate("[...document.querySelectorAll('.opt')].map(b=>b.className+(b.disabled?'-':''))"),g.evaluate("scrollY+'/'+document.querySelector('#mbody').scrollTop")))
        if g.evaluate("!!document.querySelector('#mod .nx')"):ok+=1
        else:
            ned.append(spor);g.screenshot(path=f'/tmp/fam{r}.png');print('NED',spor,g.evaluate("innerWidth+'x'+innerHeight+' '+document.querySelector('.qq').textContent.slice(0,90)"))
        g.evaluate('closeMod()');g.wait_for_timeout(300)
    print('OK',ok,'af',N);b.close()
