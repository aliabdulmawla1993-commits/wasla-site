import asyncio,re
s=open('rec.py').read();exec(s[:s.index('async def main')].replace('W,H=480,700','W,H=540,960'))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    async def side(n):
      c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=2,locale='da-DK')
      pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',e));await pg.add_init_script(INIT)
      await pg.goto(f'http://localhost:8124/cases/{n}.html')
      for _ in range(80): await pg.evaluate('__step(50)');await asyncio.sleep(.08)
      return R(pg)
    which=sys.argv[1]
    if which=='trin':
      r=await side('sneaker-3d');r.x,r.y=430,420
      await r.scene('ta')
      for i in range(6):
        if i<5:
          await r.mv(440,400,9 if i else 12);await r.down();await r.mv(120,395,8);await r.up();await r.fr(13 if i else 10)
        else: await r.fr(24)
      await r.end();await r.pg.screenshot(path='t1.png')
      await r.pg.evaluate("(()=>{const e=document.querySelector('#rnd');scrollTo({top:scrollY+e.getBoundingClientRect().top-800,behavior:'instant'})})()");await r.quiet(50);await asyncio.sleep(.5)
      await r.scene('tb');await r.pg.screenshot(path='t2a.png')
      await r.tap('button:has-text("Sål")',10,5);await r.tap('button[aria-label="Neon"],button[title="Neon"],button:has-text("Neon")',10,14)
      for i in range(3): await r.tap('#rnd',12 if not i else 3,20)
      await r.end();await r.pg.screenshot(path='t2.png')
      await r.pg.evaluate("scrollTo({top:0,behavior:'instant'})");await r.quiet(50)
      await r.scene('tc');await r.tap('button:text-is("42")',10,6);await r.tap('#add',12,44);await r.end();await r.pg.screenshot(path='t3.png')
    else:
      r=await side('stativ-3d');r.x,r.y=450,420
      await r.scene('ba')
      await r.fr(6)
      for i in range(3): await r.mv(470,400,7);await r.down();await r.mv(90,400,12);await r.up();await r.fr(18)
      await r.mv(100,400,8);await r.down();await r.mv(330,400,14);await r.up();await r.fr(12)
      await r.end();await r.pg.screenshot(path='b1x.png')
      print(await r.pg.evaluate("[...document.querySelectorAll('button')].filter(b=>/kr\\./.test(b.textContent)).map(b=>b.textContent+JSON.stringify(b.getBoundingClientRect().toJSON())).join('\\n')"))
      await r.scene('bb');await r.click(270,330,12,52);await r.end();await r.pg.screenshot(path='b2x.png')
      await r.scene('bc');await r.tap('#back',10,36);await r.end()
      await r.scene('bd');await r.tap('#zoom',10,36);await r.end();await r.pg.screenshot(path='b3x.png')
      await r.scene('be');await r.tap('#zoom',6,8);await r.pg.wait_for_timeout(300);await r.tap('button:text-is("M")',8,4);await r.tap('#add',10,44);await r.end();await r.pg.screenshot(path='b4x.png')
    await b.close()
asyncio.run(main())
