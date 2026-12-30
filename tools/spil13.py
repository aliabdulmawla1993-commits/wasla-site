import sys,time
from playwright.sync_api import sync_playwright
L=sys.argv[1];ids=(sys.argv[2] if len(sys.argv)>2 else 'hoer,mangler,bobler,tael,bygord,raekke,hvilken,duaer,familie,vend,forklar,snakke,gerning').split(',')
eng=sys.argv[3] if len(sys.argv)>3 else 'chromium'
STEP="""()=>{const v=e=>e&&!e.disabled&&e.offsetParent!==null,q=s=>[...document.querySelectorAll('#sb '+s)].filter(v);
 if(document.querySelector('#sb .slut'))return 'slut';
 const n=q('.nx')[0]||q('.svi')[0]||q('#sgo')[0]||q('#kl')[0]||q('.kt button')[0]||q('#ja')[0]||q('#se')[0]||q('#go')[0];if(n){n.click();return n.id||n.className}
 const t=q('.trk button')[0];if(t){t.click();return 'tael'}
 const u=q('.pus:not(.hel) button').filter(b=>b.dataset.p!==b.dataset.i);if(u.length){const v=document.querySelector('#sb .pus .valgt');if(v){document.querySelector(`#sb .pus button[data-i="${v.dataset.p}"]`).click()}else u[0].click();return 'pus'}if(q('.pus:not(.hel)').length)return 'vent';
 const z=q('.sit');if(z.length){const v=q('.sit.valgt')[0],m=q('.dm');if(v)m[Math.floor(Math.random()*m.length)].click();else z[0].click();return 'streg'}
 if(q('.r').length)return 'vent';const o=q('[data-v0]');if(o.length){o[Math.floor(Math.random()*o.length)].click();return 'svar'}
 const b=q('.bri button');if(b.length){b[Math.floor(Math.random()*b.length)].click();return 'bog'}
 const r=q('.rkk:not(.ok) .rkb');if(r.length){r[Math.floor(Math.random()*r.length)].click();return 'rk'}
 const g=q('.ggb[aria-pressed=false]');if(g.length){g[0].click();return 'gg'}if(q('.ggb').length)return 'slut';
 const k=q('.vk button:not(.op)');if(k.length){window.VK=window.VK||0;k[Math.floor(Math.random()*k.length)].click();return 'vk'}return 'vent'}"""
with sync_playwright() as p:
    b=getattr(p,eng).launch();c=b.new_context(viewport={'width':390,'height':780});g=c.new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)[:200]))
    g.goto(f'http://localhost:8123/nour/?sprog={L}#leg');g.wait_for_timeout(2500)
    for i in ids:
        g.evaluate("i=>document.querySelector(`.spk[data-s=\"${i}\"]`).click()",i);t=time.time();r='';mid=False;br=0;n=0
        while time.time()-t<150:
            g.wait_for_timeout(350);r=g.evaluate(STEP);n+=1
            br=max(br,g.evaluate("document.querySelector('#mbody').scrollWidth-document.querySelector('#mbody').clientWidth"))
            if n in(14,):g.screenshot(path=f'/tmp/m-{L}-{i}.png')
            if r=='slut':break
        g.wait_for_timeout(1500);g.screenshot(path=f'/tmp/e-{L}-{i}.png')
        dk=[] if L=='da' else g.evaluate("()=>{const D=new Set(window.NOUR_DA);const o=[];const w=document.createTreeWalker(document.querySelector('#mbody'),4);while(w.nextNode()){const s=w.currentNode.data.trim();if(s.length>5&&/[æøå]|\\b(og|det|er)\\b/i.test(s)&&!w.currentNode.parentElement.closest('[data-nt]'))o.push(s.slice(0,60))}return o}")
        print(L,eng,i,r,round(time.time()-t),'s bred',br,'| dansk',dk[:3],flush=True);g.evaluate('closeMod()');g.wait_for_timeout(200)
    print('fejl',E);b.close()
# kørt på den udgave, der er live (5174ad3)
