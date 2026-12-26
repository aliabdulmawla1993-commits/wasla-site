import sys,json
from playwright.sync_api import sync_playwright
U='https://mitnour.com/'
with sync_playwright() as p:
  for navn,mot in (('iPhone 13','webkit'),('iPhone SE','webkit'),('Pixel 7','chromium'),('Galaxy S9+','chromium')):
    b=getattr(p,mot).launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] if mot=='chromium' else [])
    for l in ('da','ar','ku'):
      c=b.new_context(**p.devices[navn]);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
      try:
        g.goto(U+'?sprog='+l,wait_until='load',timeout=60000);g.wait_for_timeout(3500)
        ud=[]
        for s in ('top','historier','koran','duaer','hadith','arabisk','quiz','bon','islam','foraeldre','mening','mere'):
          g.evaluate("s=>{location.hash=s}",s);g.wait_for_timeout(400);o=g.evaluate("document.documentElement.scrollWidth-innerWidth")
          if o>0:ud.append((s,o))
        g.evaluate("location.hash='historier'");g.wait_for_timeout(400)
        g.evaluate("openStory(2)");g.wait_for_selector('.snq',timeout=15000)
        luq=g.evaluate("document.documentElement.innerHTML.includes('Luqman sagde, at vi skal tale stille')")
        k=g.locator('.snq button').first;k.scroll_into_view_if_needed();k.tap();g.wait_for_timeout(300);sv=g.locator('.sna:visible').count();h=k.bounding_box()['height']
        g.locator('.snal').tap();alle=g.locator('.sna:visible').count()
        ly=g.evaluate("""async()=>{const a=new Audio('/cases/nour-lyd/historie-nuh-2x1.mp3');return await new Promise(r=>{a.onloadedmetadata=()=>r(a.duration);a.onerror=()=>r('fejl '+(a.error&&a.error.code));a.load();setTimeout(()=>r('timeout'),9000)})}""")
        g.screenshot(path=f'mob-{navn}-{l}-svar.png'.replace(' ','_'))
        g.evaluate("openFilm(2)")
        try:g.wait_for_function("window.NF&&NF.k>=0",timeout=60000);film='ok';g.wait_for_timeout(2500);g.screenshot(path=f'mob-{navn}-{l}-film.png'.replace(' ','_'));g.evaluate("NF.quiz()");g.wait_for_selector('.visv',timeout=15000);g.locator('.visv').tap();g.wait_for_timeout(700);film='quiz: '+g.locator('.svt').inner_text();g.screenshot(path=f'mob-{navn}-{l}-quiz.png'.replace(' ','_'))
        except Exception as e:film='FEJL '+str(e)[:150]
        print('RES',navn,mot,l,'ny version',luq,'svar',sv,'alle',alle,'knaphøjde',round(h),'lyd',ly,'film',film,'for bred',ud,'fejl',er,flush=True)
      except Exception as e:print('RES',navn,l,'STOP',str(e)[:300],er,flush=True)
      c.close()
    b.close()
