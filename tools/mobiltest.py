"""Spiller alle spil i Leg og lær igennem i iPhone-motoren. Kilde: grenen i GREN (lokal server)."""
import subprocess,time,os
from playwright.sync_api import sync_playwright
GREN='claude/nour-leg'
subprocess.run(['git','clone','-q','--depth','1','-b',GREN,'https://github.com/aliabdulmawla1993-commits/wasla-site','/tmp/s'],check=True)
subprocess.Popen(['python','-m','http.server','8123'],cwd='/tmp/s',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(2)
def koer(g,L,W,er):
    shots=[]
    ids=g.evaluate("[...document.querySelectorAll('#leg .spk')].map(b=>b.dataset.s)")
    ids and print(L,W,ids)
    for i in ids:
        g.click(f'.spk[data-s={i}]'); g.wait_for_timeout(250)
        if g.query_selector('#sgo'): g.click('#sgo')
        g.wait_for_timeout(350); bred(i)
        for step in range(400):
            if g.query_selector('.slut'): break
            if i=='gerning':
                for x in g.query_selector_all('.ggb'): x.click()
                break
            r=g.evaluate("""(i)=>{const q=s=>document.querySelector('#sb '+s);const nx=q('.nx');if(nx){nx.click();return 'n'}
             for(const s of ['#kl','#go','#vis','#ja','#se','.svi']){const e=q(s);if(e){e.click();return s}}
             const b=[...document.querySelectorAll('#sb [data-v0]:not(:disabled)')];if(b.length&&!q('[data-v0].r')){b[0].click();return 'v'}
             const br=[...document.querySelectorAll('#sb .bri button:not(:disabled)')];if(br.length){br.forEach(x=>x.click());return 'b'}
             const rk=[...document.querySelectorAll('#sb .rkk:not(.ok) .rkb')];if(rk.length){rk.forEach(x=>x.click());return 'r'}
             const vk=[...document.querySelectorAll('#sb .vk button:not(.op)')];if(vk.length){window._p=window._p||{};const key=e=>e.querySelector('.ba').innerHTML;const a=vk[0];let m=vk.slice(1).find(x=>key(x)===key(a));a.click();(m||vk[1]).click();return 'k'}
             return ''}""",i)
            bred(i)
            g.wait_for_timeout(60 if r else 300)
        else: print('IKKE FÆRDIG',i)
        g.wait_for_timeout(150)
        # tekst, der ikke er oversat
        g.click('#mbody .x'); g.wait_for_timeout(200)
        assert not g.evaluate("document.querySelector('#mod').classList.contains('on')"),i

    print('RES',L,W,'stjerner',g.evaluate("localStorage.nour_sj"),'fejl',er,flush=True)
with sync_playwright() as p:
    for navn in ('iPhone SE','iPhone 13'):
        b=p.webkit.launch()
        for l in ('da','ar'):
            c=b.new_context(**p.devices[navn],service_workers='block');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
            W=navn;S=lambda n:None
            bred=lambda n:(lambda o:o and print('BRED',navn,l,n,o,flush=True))(g.evaluate("()=>{const r=[];const W=innerWidth;document.querySelectorAll('.leg *').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.right>W+1||b.left<-1))r.push(e.className||e.tagName)});return r.slice(0,4)}"))
            g.goto(f'http://localhost:8123/nour/?sprog={l}#leg');g.wait_for_selector('#leg .spk');g.wait_for_timeout(1500)
            g.screenshot(path=f'mob-{navn[-2:]}-{l}.png')
            koer(g,l,navn,er);c.close()
        b.close()
