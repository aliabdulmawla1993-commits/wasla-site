# Find duaen: tre streger trækkes, mange gange i træk
import sys
from playwright.sync_api import sync_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 12;ENH=sys.argv[2] if len(sys.argv)>2 else 'iPhone 13';L=sys.argv[3] if len(sys.argv)>3 else 'da'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--autoplay-policy=no-user-gesture-required']);d=dict(p.devices[ENH]);d.pop('default_browser_type',None);c=b.new_context(**d,locale='da-DK');g=c.new_page();ok=0
    g.goto(f'http://localhost:8106/?sprog={L}#leg');g.wait_for_timeout(2500)
    def midt(s):
        x=g.locator(s).first.bounding_box();return x['x']+x['width']/2,x['y']+x['height']/2
    def traek(a,b,n=9):
        A=midt(a);B=midt(b);g.mouse.move(*A);g.mouse.down();g.mouse.move((A[0]*2+B[0])/3,(A[1]*2+B[1])/3,steps=n);g.mouse.move(*B,steps=n);g.mouse.up();g.wait_for_timeout(500);return [round(v) for v in A+B]
    for r in range(N):
        g.evaluate("location.hash='leg'");g.wait_for_timeout(300);g.click('.spk[data-s="duaer"]');g.wait_for_timeout(900);k=g.evaluate("[...document.querySelectorAll('.sit')].map(b=>b.dataset.k)");s=[]
        for x in k:s.append((traek(f'.sit[data-k="{x}"]',f'.dm[data-k="{x}"]'),g.evaluate("document.querySelectorAll('.sit.fundet').length+'/'+document.querySelector('#mbody').scrollTop+'/'+document.querySelector('#mbody').scrollHeight")))
        n=g.evaluate("document.querySelectorAll('.sit.fundet').length");nx=g.evaluate("!!document.querySelector('#mod .nx')")
        if n==3 and nx:ok+=1
        else:print('NED',g.evaluate("innerWidth+'x'+innerHeight"),s,n,nx);g.screenshot(path=f'/tmp/streg{r}.png')
        g.evaluate('closeMod()');g.wait_for_timeout(300)
    print('OK',ok,'af',N);b.close()
