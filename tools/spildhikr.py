import sys
from playwright.sync_api import sync_playwright
O=['is','regn','hav','nat','palme','bjerg','lys','have']
with sync_playwright() as p:
    b=getattr(p,sys.argv[1]).launch(headless=False);c=b.new_context(viewport={'width':390,'height':760},has_touch=sys.argv[1]!='firefox');g=c.new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
    g.goto('http://localhost:8123/nour/?sprog=da#dhikr');g.wait_for_selector('#legD .spk');g.wait_for_timeout(1000);print('webgl',g.evaluate("!!document.createElement('canvas').getContext('webgl2')"))
    for k,i in enumerate(O):
        g.click(f'#legD .spk[data-r="{k}"]');g.wait_for_selector('#dh .go',timeout=40000);g.click('#dh .go');g.wait_for_timeout(900)
        for _ in range(3):g.evaluate("document.querySelector('#dh .hop').click()");g.wait_for_timeout(6500)
        print(i,g.inner_text('#dh .dhn').replace('\n',' '),flush=True);g.screenshot(path=f'/tmp/w-{i}.png');g.keyboard.press('Escape');g.wait_for_timeout(500)
    print('fejl',E);b.close()
# kørt igen 29.12 kl. 20.35
