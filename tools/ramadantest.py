"""Ramadankalenderen i motorerne fra iPhone, iPad, Android og Firefox: kortet på forsiden, dagen, lanternerne, deling og siden /ramadan/.  python3 ramadantest.py <port>. Grenen står i .github/workflows/ramadantest.yml"""
import sys,json,os
from playwright.sync_api import sync_playwright
R=f'http://localhost:{sys.argv[1]}';ok=0;ned=[];EXE=os.environ.get('CHROME')
def P(n,b,x=''):
    global ok
    if b:ok+=1;print('  ok ',n,flush=True)
    else:ned.append(n);print('FEJL ',n,str(x)[:400],flush=True)
with sync_playwright() as p:
    for navn,motor,ud in [('iPhone 13 (WebKit)','webkit','iPhone 13'),('iPhone SE (WebKit)','webkit','iPhone SE'),('iPad (WebKit)','webkit','iPad (gen 7)'),('Android (Chrome)','chromium','Pixel 7'),('Firefox','firefox',None)]:
        if EXE and motor!='chromium':continue
        b=getattr(p,motor).launch(**({'executable_path':EXE} if EXE else {}))
        for l in ('da','ar'):
            N=f'{navn} {l}: ';c=b.new_context(**(p.devices[ud] if ud else {'viewport':{'width':390,'height':740}}),timezone_id='Europe/Copenhagen',locale='da-DK' if l=='da' else 'ar-SA',service_workers='block')
            c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(R) else r.abort());g=c.new_page();fejl=[];g.on('pageerror',lambda e:fejl.append(str(e)[:200]))
            g.add_init_script("window.DELT=[];Object.defineProperty(navigator,'share',{configurable:true,value:async x=>{DELT.push(x)}})")
            tryk=lambda s:(g.tap(s) if ud else g.click(s))
            def vent(x,ms=20000):
                try:g.wait_for_function(x,timeout=ms);return True
                except Exception:return False
            H=R+f'/nour/?sprog={l}';S='' if l=='da' else l+'/'
            # 1. kortet på forsiden følger den islamiske kalender
            c.clock.set_fixed_time('2027-01-10T18:00:00+01:00');g.goto(H);g.wait_for_selector('#alt .fl',state='attached');g.wait_for_timeout(1500);P(N+'10. januar: intet kort på forsiden',g.query_selector('#ramf') is None)
            c.clock.set_fixed_time('2027-01-20T18:00:00+01:00');g.goto('about:blank');g.goto(H);P(N+'20. januar: kortet er der',vent("!!document.querySelector('#ramf small')"));t=g.inner_text('#ramf small');P(N+'og siger den 8. februar','8' in t or '٨' in t,t);P(N+'forsiden stikker ikke ud',g.evaluate('document.documentElement.scrollWidth<=innerWidth'))
            # 2. kalenderen
            tryk('#ramf');P(N+'kortet åbner kalenderen',vent("location.hash==='#ramadan'&&document.querySelectorAll('#ramk .rlb').length===30"));P(N+'foreslår 8. februar 2027',g.input_value('#ramd')=='2027-02-08',g.input_value('#ramd'))
            m=g.evaluate("[document.documentElement.scrollWidth-innerWidth,Math.min(...[...document.querySelectorAll('.rlb')].map(b=>Math.min(b.offsetWidth,b.offsetHeight)))]");P(N+'bredde og store nok lanterner',m[0]<=0 and m[1]>=44,m)
            tryk('.rlb[data-n="1"]');P(N+'den første lanterne er en quizaften',vent("document.querySelector('#mod').classList.contains('on')&&document.querySelectorAll('#rkv details').length===3"));d=g.evaluate("[document.querySelector('#mbody').scrollWidth<=document.querySelector('#mbody').clientWidth+1,document.querySelector('#mbody .ar').textContent.length,document.querySelectorAll('.rvalg button').length,!!document.querySelector('#rlaes'),!!document.querySelector('#rtal')]");P(N+'quiz og dua er der, og ingen af de nye historier',d==[True,d[1],9,False,False] and d[1]>40,d)
            g.evaluate("document.querySelector('.rvalg').scrollIntoView({block:'center'})");tryk('.rvalg[data-j="0"] button:nth-child(1)');P(N+'et forkert svar viser det rigtige og forklaringen',vent("document.querySelector('#rkv details').open&&document.querySelectorAll('.rvalg[data-j=\"0\"] .ja').length===1&&document.querySelector('.rvalg[data-j=\"0\"] .ja').textContent===document.querySelector('#rkv .qfb b').textContent&&document.querySelectorAll('.rvalg[data-j=\"0\"] .nej').length===1",6000),g.evaluate("document.querySelector('#rkv').innerText.slice(0,200)"))
            g.evaluate("document.querySelector('#rkv details:nth-of-type(2)').scrollIntoView({block:'center'})");tryk('#rkv details:nth-of-type(2) summary');P(N+'Se svaret åbner også',vent("document.querySelectorAll('#rkv details')[1].open",6000))
            tryk('#mbody .x');g.wait_for_timeout(500);P(N+'kryds lukker, og intet er gemt',g.evaluate("!document.querySelector('#mod').classList.contains('on')&&localStorage.getItem('nour_ram')===null"))
            g.evaluate("document.querySelector('.rlb[data-n=\"1\"]').scrollIntoView({block:'center'})");tryk('.rlb[data-n="1"]');vent("!!document.querySelector('#ralle')");g.evaluate("document.querySelector('#ralle').scrollIntoView({block:'center'})");tryk('#ralle');P(N+'Alle historier lukker lanternen og viser historierne',vent("location.hash==='#historier'&&!document.querySelector('#mod').classList.contains('on')",8000),g.url);g.wait_for_timeout(700);P(N+'og bliver der',g.evaluate("location.hash")=='#historier',g.url);g.go_back();P(N+'tilbage går til kalenderen',vent("location.hash==='#ramadan'&&document.documentElement.dataset.side==='ramadan'",8000),g.url);vent("document.querySelectorAll('#ramk .rlb').length===30&&!!document.querySelector('#ramg')")
            g.evaluate("document.querySelector('#ramg').scrollIntoView({block:'center'})");tryk('#ramg');P(N+'dagen gemmes',g.evaluate("JSON.parse(localStorage.getItem('nour_ram')).s")=='2027-02-08')
            # 3. midt i ramadan
            c.clock.set_fixed_time('2027-02-11T18:00:00+01:00');g.goto('about:blank');g.goto(H+'#ramadan');P(N+'11. februar: aftenens knap er der',vent("!!document.querySelector('#rami')"));P(N+'fire lanterner kan tændes',g.evaluate("document.querySelectorAll('.rlb.rkan').length")==4,g.evaluate("document.querySelectorAll('.rlb.rkan').length"))
            tryk('#rami');P(N+'lanterne 4 tændes og åbner',vent("document.querySelector('#mod').classList.contains('on')&&JSON.parse(localStorage.getItem('nour_ram')).t.includes(4)"));g.wait_for_timeout(600);g.go_back();g.wait_for_timeout(900);P(N+'telefonens tilbage lukker den, og man bliver i kalenderen',g.evaluate("!document.querySelector('#mod').classList.contains('on')&&location.hash==='#ramadan'"),g.url);P(N+'lanternen lyser stadig',g.evaluate("document.querySelectorAll('.rlb.til').length")==1)
            g.evaluate("document.querySelector('#ramdel').scrollIntoView({block:'center'})");tryk('#ramdel');g.wait_for_timeout(300);D=g.evaluate('DELT');P(N+'kalenderen deler sin egen side',len(D)==1 and D[0]['url']=='https://mitnour.com/ramadan/'+S and len(D[0]['title'])>5,D)
            # 4. siden, der bliver delt
            g.goto(R+'/ramadan/'+S);g.wait_for_timeout(900);q=g.evaluate("[document.querySelectorAll('.af a').length,document.documentElement.scrollWidth-innerWidth,document.documentElement.dir||'ltr',[...document.images].every(i=>i.complete&&i.naturalWidth>0)]");P(N+'siden /ramadan/',q[0]==30 and q[1]<=0 and q[2]==('rtl' if l=='ar' else 'ltr') and q[3],q)
            if navn.startswith('iPhone 13'):g.screenshot(path=f'/tmp/ramadan-{l}.png')
            tryk('.film');P(N+'knappen åbner kalenderen på samme sprog',vent(f"location.hash==='#ramadan'&&window.NOUR_LANG==='{l}'&&document.querySelectorAll('#ramk .rlb').length===30"),g.url)
            P(N+'ingen fejl i koden',not fejl,fejl);c.close()
        b.close()
print('OK',ok,'FEJL',len(ned),ned);sys.exit(1 if ned else 0)


# nour-klar 1.1 kl. 20

# 2.1.2027: kalenderen uden de fire nye historier (quizaftener)
