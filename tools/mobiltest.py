from playwright.sync_api import sync_playwright
U='https://mitnour.com/'
with sync_playwright() as p:
  for navn,mot in (('iPhone SE','webkit'),('iPhone 13','webkit')):
    b=p.webkit.launch()
    for l in ('da','ar'):
      c=b.new_context(**p.devices[navn]);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
      g.goto(U+'?sprog='+l,wait_until='load',timeout=60000);g.wait_for_timeout(3000)
      br={}
      for h in ('historier','arabisk','koran','bon'):g.evaluate("h=>{location.hash=h}",h);g.wait_for_timeout(500);br[h]=g.evaluate("[document.documentElement.scrollWidth-innerWidth,Math.round(document.querySelector('#mereBtn').getBoundingClientRect().right)-innerWidth]")
      rg=g.evaluate("fetch('/cases/nour-lyd/historie-nuh-2x1.mp3',{headers:{Range:'bytes=0-99'}}).then(r=>[r.status,r.headers.get('content-range'),r.headers.get('content-type')])")
      g.evaluate("location.hash='historier'");g.wait_for_timeout(500)
      g.locator('button.pl, [aria-label*="film" i]').first
      g.evaluate("openFilm(2)");g.wait_for_function("window.NF&&NF.k>=0",timeout=60000)
      k=[]
      for i in range(8):g.wait_for_timeout(6000);k.append(g.evaluate("NF.k"))
      print('RES',navn,l,'bredde',br,'range',rg,'afsnit over 48 s',k,'fejl',er,flush=True);c.close()
    b.close()
