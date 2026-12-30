import asyncio,json,math,sys,shutil,os
from playwright.async_api import async_playwright
FPS=30;W,H=480,700
INIT="""(()=>{let T=1000,Q=[],id=1,TM=[];const D0=Date.now();window.__rs=window.requestAnimationFrame.bind(window);
performance.now=()=>T;Date.now=()=>D0+T;window.requestAnimationFrame=f=>{Q.push([id,f]);return id++;};window.cancelAnimationFrame=i=>{Q=Q.filter(q=>q[0]!==i)};
window.setTimeout=(f,d=0,...a)=>{const i=id++;TM.push([i,T+d,f,a]);return i;};window.clearTimeout=i=>{TM=TM.filter(q=>q[0]!==i)};
window.__step=d=>{T+=d;const n=TM.filter(q=>q[1]<=T);TM=TM.filter(q=>q[1]>T);for(const q of n)try{typeof q[2]==='function'&&q[2](...q[3])}catch(e){console.error(e)}const q=Q;Q=[];for(const[,f]of q)try{f(T)}catch(e){console.error(e)}};})()"""
ease=lambda t:t*t*(3-2*t)
class R:
  def __init__(s,pg):s.pg=pg;s.x,s.y=W*.8,H*.8;s.dn=False;s.n=0;s.meta=[];s.sc=None;s.vis=True
  async def scene(s,name):
    s.sc=name;s.n=0;os.makedirs('fr/'+name,exist_ok=True);s.meta=[]
  async def end(s):
    json.dump(s.meta,open(f'fr/{s.sc}.json','w'));print(s.sc,s.n,s.n/FPS,flush=True)
  async def fr(s,k=1):
    for _ in range(k):
      await s.pg.evaluate('__step(1000/30)')
      await s.pg.screenshot(path=f'fr/{s.sc}/{s.n:04d}.jpg',type='jpeg',quality=93)
      s.meta.append([s.x,s.y,s.dn,s.vis]);s.n+=1
  async def quiet(s,k=20):
    for _ in range(k): await s.pg.evaluate('__step(1000/30)')
  async def mv(s,x,y,n,rec=True):
    a,b=s.x,s.y
    for i in range(1,n+1):
      t=ease(i/n);s.x,s.y=a+(x-a)*t,b+(y-b)*t
      await s.pg.mouse.move(s.x,s.y);await s.fr()
  async def down(s):s.dn=True;await s.pg.mouse.down()
  async def up(s):s.dn=False;await s.pg.mouse.up()
  async def tap(s,sel,n=7,after=2):
    l=s.pg.locator(sel).first
    await l.evaluate("e=>e.scrollIntoView({block:'nearest',inline:'center'})")
    b=await l.bounding_box();await s.mv(b['x']+b['width']/2,b['y']+b['height']/2,n)
    await s.down();await s.fr(1);await s.up();await s.fr(after)
  async def click(s,x,y,n=6,after=2):
    await s.mv(x,y,n);await s.down();await s.fr(1);await s.up();await s.fr(after)
  async def drag(s,a,b,n,pre=5):
    if pre:await s.mv(*a,pre)
    else:
      s.x,s.y=a;await s.pg.mouse.move(*a)
    await s.down();await s.mv(*b,n);await s.up()
  async def qt(s,sel):
    await s.pg.evaluate("q=>document.querySelector(q).click()",sel);await s.quiet(12)
async def main():
  only=sys.argv[1:]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    async def side(hash):
      c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,locale='da-DK')
      pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',e));await pg.add_init_script(INIT)
      await pg.goto('http://localhost:8123/cases/byggeri-fil.html#'+hash)
      for _ in range(40):
        await pg.evaluate('__step(50)');await asyncio.sleep(.08)
      return R(pg)
    TX='button:text-is("%s")'
    r=await side('nyt=1&v=tegn&l=da')
    await r.pg.evaluate("document.querySelector('#tomt').click()");await r.quiet(20)
    await r.pg.screenshot(path='tom.png')
    # 1 rodet tegning
    await r.scene('1');await r.qt('[data-i=yder]')
    L=[((60,170),(330,350)),((90,340),(300,140)),((150,130),(190,380)),((240,370),(420,170)),((60,250),(430,300)),((330,140),(390,370)),((280,150),(120,390)),((400,240),(200,180))]
    for i,(a,e) in enumerate(L): await r.drag(a,e,6 if i else 9,3 if i else 2)
    await r.fr(2);await r.tap('[data-vt="3d"]',6,2);
    for _ in range(1): await r.mv(330,250,4)
    await r.down();await r.mv(150,235,26);await r.up();await r.end()
    # 2 rum
    await r.pg.evaluate("document.querySelector('[data-vt=plan]').click()");await r.quiet(5)
    r2=await side('nyt=1&v=tegn&l=da');r2.x,r2.y=240,560
    await r2.pg.evaluate("document.querySelector('#tomt').click()");await r2.quiet(20);r=r2
    await r.scene('2');await r.tap('[data-i=rum]',6,1)
    X0,X1,X2,Y0,Y1,Y2=70,250,410,140,240,345
    await r.drag((X0,Y0),(X2,Y2),22,6);await r.fr(3)
    await r.tap('[data-i=skille]',6,1)
    await r.drag((X1,Y0),(X1,Y2),12,6);await r.drag((X1,Y1),(X2,Y1),10,5);await r.fr(8);await r.end()
    await r.pg.screenshot(path='s2.png')
    # 3 doere, vinduer, moebler
    await r.scene('3');await r.tap('[data-i=doer]',5,1)
    await r.click(150,Y2,5,1);await r.click(X1,300,5,1);await r.click(X1,200,5,1)
    await r.tap('[data-i=vindue]',5,1)
    await r.click(X0,250,4,1)
    await r.click(155,Y0,4,1);await r.click(330,Y0,4,1);await r.click(X2,190,4,1);await r.click(X2,300,4,1);await r.click(330,Y2,4,1)
    await r.end();await r.pg.screenshot(path='s3.png')
    # moebler uden optagelse
    async def moeb(navn,x,y):
      await r.pg.evaluate("document.querySelector('[data-i=moebel]').click()");await r.quiet(3)
      print(navn,await r.pg.evaluate("n=>{const b=[...document.querySelectorAll('#panel button,#panel option')].find(e=>e.textContent.trim()===n);if(!b)return [...document.querySelectorAll('#panel button,#panel select')].map(e=>e.textContent.trim()).join('/');b.click();return 1}",navn))
      await r.quiet(2);r.x,r.y=x,y;await r.pg.mouse.move(x,y);await r.pg.mouse.down();await r.pg.mouse.up();await r.quiet(3)
    for m in [('Dobbeltseng',330,175),('Sofa',160,200),('Spisebord',150,280),('Køkken',340,325)]: await moeb(*m)
    await r.pg.evaluate("document.querySelector('[data-i=vaelg]').click()");await r.quiet(3)
    for _ in range(3): await r.pg.keyboard.press('Escape');await r.quiet(3)
    await r.pg.screenshot(path='s3m.png')
    await r.pg.evaluate("document.querySelector('[data-i=sadel]')&&document.querySelector('[data-i=sadel]').click()");await r.quiet(5)
    # 4 3D
    r.x,r.y=240,450;await r.scene('4');await r.tap('[data-vt="3d"]',7,3);await r.mv(380,280,5);await r.down();await r.mv(110,255,42);await r.up()
    await r.fr(2);await r.end();await r.pg.screenshot(path='s4.png')
    # 5 facade
    await r.scene('5')
    for k in ['#6b7f88','#e9e6df','#3f4a50','#b9654a']: await r.tap(f'[data-i="{k}"]',6,6)
    await r.end()
    # 6 etager
    await r.qt('#t-etage');await r.quiet(25);await r.scene('6');await r.mv(360,270,4);await r.down();await r.mv(200,320,30);await r.up();await r.fr(3);await r.end();await r.pg.screenshot(path='s6.png')
    await r.qt('#t-snit');await r.quiet(25);await r.scene('7')
    sl='#panel input[type=range]';bb=await r.pg.locator(sl).first.bounding_box();print(bb);y=bb['y']+bb['height']/2
    await r.mv(bb['x']+bb['width']*.5,y,4);await r.down();await r.mv(bb['x']+bb['width']*.8,y,16);await r.mv(bb['x']+bb['width']*.3,y,24);await r.up();await r.fr(4);await r.end();await r.pg.screenshot(path='s7.png')
    await r.qt('#t-sol');await r.quiet(25);await r.scene('8');bb=await r.pg.locator(sl).first.bounding_box();y=bb['y']+bb['height']/2
    await r.pg.evaluate("[...document.querySelectorAll('#panel button')].find(b=>b.textContent.includes('juni')).click()");await r.quiet(5);bb=await r.pg.locator(sl).first.bounding_box();y=bb['y']+bb['height']/2
    await r.mv(bb['x']+bb['width']*.5,y,3);await r.down();await r.mv(bb['x']+bb['width']*.93,y,18);await r.mv(bb['x']+bb['width']*.3,y,28);await r.up();await r.fr(2);await r.end();await r.pg.screenshot(path='s8.png')
    r=await side('l=da');await r.pg.evaluate("(()=>{const s=document.querySelector('#vb');s.value='hotel';s.dispatchEvent(new Event('change',{bubbles:true}))})()")
    for _ in range(50): await r.pg.evaluate('__step(50)');await asyncio.sleep(.05)
    await r.qt('#t-ins');await r.quiet(30);r.x,r.y=360,250;await r.scene('9');await r.mv(370,250,3);await r.down();await r.mv(130,220,38);await r.up();await r.fr(3);await r.end();await r.pg.screenshot(path='s9.png')
    await b.close()
asyncio.run(main())
