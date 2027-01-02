"""Efterprøver selve mitnour.com, lige efter at en ny udgave er lagt op.  python3 livetjek.py <webkit|chromium|firefox>
Første ord i den sidste linje i tools/live.txt er det cache-navn, der skal være live, fx nour-v53. Andet ord kan være en anden adresse, der skal prøves i stedet. Prøven henter kun det nødvendige, for webhotellet siger stop ved mange opslag på én gang."""
import sys,json,re,urllib.request,datetime,pathlib
from playwright.sync_api import sync_playwright
_l=[l for l in (pathlib.Path(__file__).parent/'live.txt').read_text(encoding='utf8').splitlines() if l.strip()][-1].split();V=_l[0];U=_l[1] if len(_l)>1 and _l[1].startswith('https://') else 'https://mitnour.com';M=sys.argv[1];ned=[];ok=0
def P(n,b,x=''):
    global ok
    if b: ok+=1
    else: ned.append(n);print('FEJL ',n,str(x)[:500],flush=True)
EN={'webkit':'iPhone 13','chromium':'Pixel 7','firefox':None}[M]
with sync_playwright() as p:
    b=getattr(p,M).launch(**({'args':['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=document-user-activation-required']} if M=='chromium' else {}))
    er=[]
    def K(**k): return b.new_context(**(p.devices[EN] if EN else {'viewport':{'width':412,'height':800}}),timezone_id='Europe/Copenhagen',**{'locale':'da-DK',**k})
    def side(c):
        g=c.new_page();g0=g.goto;g.goto=lambda u:g0(u,wait_until='domcontentloaded',timeout=60000)
        g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 and r.url.startswith(U) else None);return g
    def vent(g,x,ms=45000):
        try: g.wait_for_function(x,timeout=ms);return True
        except Exception: return False
    SP="window.NF&&NF.k>=0&&!AUD.paused&&AUD.currentTime>.6"
    # 0. er den nye udgave live?
    def del0():
        c=K();g=side(c);g.goto(U+'/?sprog=da');s=g.evaluate("fetch('/nour/sw.js?t='+Date.now()).then(r=>r.text())");P('ny udgave er live',V in s,s[:300]);print('live:',re.search(r"nour-v\d+",s)[0],'ventet:',V,flush=True);c.close()
    # 1. sider og sprog
    def del1():
        for l in ('da','en','ar','ur','fa','ku','tr'):
            c=K();g=side(c);er.clear();g.goto(f'{U}/?sprog={l}');g.wait_for_selector('#legD .spk',state='attached');g.wait_for_timeout(1200)
            S=g.evaluate("[...new Set([...document.querySelectorAll('section[id][data-v]')].map(x=>x.id))]")
            for s in S+['dhikr','mere','mening']:
                g.evaluate("s=>{location.hash=s}",s);g.wait_for_timeout(300);br=g.evaluate("document.documentElement.scrollWidth-innerWidth");P(f'{l} #{s} bredde',br<=1,br)
            P(f'{l}: ingen fejl på siderne',not er,er[:4])
            if l!='da':
                g.evaluate("location.hash='historier'");g.wait_for_timeout(500);t=g.inner_text('#stories');P(f'{l}: ingen danske ord i listen',not re.search(r'[æøåÆØÅ]| og | ikke ',t),t[:200])
            c.close()
        print(M,'sider ok',flush=True)
    # 2. delt link: historien åbner, læses højt, og tilbage lukker den, så der er stille
    def del2():
        for l,sti in (('da','/historie/nuh/'),('ar','/historie/yunus/ar/'),('en','/historie/hud/en/')):
            c=K();g=side(c);er.clear();g.goto(U+sti);g.wait_for_timeout(2500)
            if g.evaluate("!!document.querySelector('.st')&&!document.getElementById('mod')"):# historien har sin egen side
                P(f'delt link {l}: hele historien står på siden',g.evaluate("document.querySelectorAll('.st p').length>4&&document.documentElement.lang")==l,g.url);g.click('a.film');P(f'delt link {l}: filmen ligger klar',vent(g,"document.querySelector('#film.klar .fstart')",30000));g.click('.fstart');P(f'delt link {l}: filmen fortæller',vent(g,SP));g.click('#film .fx');g.wait_for_timeout(1500);P(f'delt link {l}: stille bagefter',g.evaluate('AUD.paused'))
            else:
                P(f'delt link {l}: historien åbner',vent(g,"document.querySelector('#mod.on #rd')",30000),g.url);P(f'delt link {l}: sproget',g.evaluate('NOUR_LANG')==l);g.click('#rd');P(f'delt link {l}: der læses højt',vent(g,"!AUD.paused&&AUD.currentTime>.6"),g.evaluate("[AUD.paused,AUD.currentTime,AUD.src.slice(-50)]"));g.go_back();g.wait_for_timeout(1500);P(f'delt link {l}: tilbage lukker, og der er stille',g.evaluate("!document.querySelector('#mod').classList.contains('on')&&AUD.paused&&location.hash==='#historier'"),g.url)
            P(f'delt link {l}: ingen fejl',not er,er[:4]);c.close()
        print(M,'delte links ok',flush=True)
    # 3. film: starter på ét tryk, stemmen taler, tilbage lukker, og der er stille bagefter
    def del3():
        c=K();g=side(c);er.clear();g.add_init_script("window.DELT=[];Object.defineProperty(navigator,'share',{value:o=>{DELT.push(o);return Promise.resolve()},configurable:true})");g.goto(f'{U}/?sprog=da#historier');g.wait_for_selector('#stories .sfilm');g.wait_for_timeout(1500)
        for i in (2,0,6,13,19,22,25):
            g.click(f'#stories .sfilm[data-i="{i}"]');o=vent(g,SP);P(f'film {i}: stemmen fortæller',o,g.evaluate("[window.NF&&NF.k,AUD.paused,AUD.currentTime,AUD.src.slice(-50)]"))
            if i%2: g.go_back()
            else: g.click('#film .fx')
            g.wait_for_timeout(2500);P(f'film {i}: lukket og stille',g.evaluate("!document.querySelector('#film')&&AUD.paused"));g.evaluate("window.NF=null")
        g.evaluate("openStory(2)");g.wait_for_timeout(700);g.click('#dls');g.wait_for_timeout(500);d=g.evaluate("JSON.stringify(DELT)");P('deling: historiens eget link',f'{U}/historie/nuh/' in d,d);g.evaluate('closeMod()');P('film: ingen fejl',not er,er[:4]);c.close();print(M,'film ok',flush=True)
        c=K();g=side(c);g.goto(f'{U}/?sprog=tr#historier');g.wait_for_selector('#stories .sfilm');g.wait_for_timeout(1500);g.click('#stories .sfilm[data-i="5"]');P('tyrkisk film: stemmen fortæller',vent(g,SP));g.wait_for_timeout(1500);tx=g.inner_text('#film');P('tyrkisk film: ingen danske ord',not re.search(r'[æøåÆØÅ]| og | ikke ',tx),tx[:200]);c.close()
    # 4. sura, spil, dhikr og bønnetider
    def del4():
        c=K();g=side(c);er.clear();g.goto(f'{U}/?sprog=da#koran');g.wait_for_timeout(2500);g.evaluate("[...document.querySelectorAll('#koran button')].find(b=>/Faatiha/.test(b.textContent)).click()");g.wait_for_timeout(2500);P('sura: versene står der',g.evaluate("document.querySelectorAll('#mbody .ar').length")>=7,g.evaluate("document.querySelectorAll('#mbody .ar').length"));P('sura: første vers ses med det samme',g.evaluate("(()=>{const e=document.querySelector('#mbody .ar');return e&&e.getBoundingClientRect().top<innerHeight})()"));g.click('#qall');P('sura: oplæsningen spiller',vent(g,"!AUD.paused&&AUD.currentTime>.6&&/Hudhaify_64kbps.001001/.test(AUD.src)",30000),g.evaluate("[AUD.paused,AUD.currentTime,AUD.src,AUD.error&&AUD.error.code]"));P('sura: næste vers kommer af sig selv',vent(g,"!AUD.paused&&AUD.currentTime>.3&&/001002/.test(AUD.src)&&document.querySelector('#ay2').classList.contains('cur')",30000),g.evaluate("[AUD.paused,AUD.currentTime,AUD.src]"))
        g.go_back();g.wait_for_timeout(700);P('sura: tilbage lukker',g.evaluate("!document.querySelector('#mod').classList.contains('on')"));P('sura: stille, når den er lukket',g.evaluate('AUD.paused'))
        g.evaluate("location.hash='duaer'");g.wait_for_timeout(900);g.evaluate("(i=>document.querySelector(`.dua .ly[data-i=\"${i}\"][data-l=ar]`).click())(DUAS.findIndex(d=>/Koranen/.test(d.s)))");P('dua fra Koranen: oplæsningen spiller',vent(g,"!AUD.paused&&AUD.currentTime>.5&&/Hudhaify_64kbps/.test(AUD.src)",30000),g.evaluate("[AUD.paused,AUD.currentTime,AUD.src]"));g.evaluate('stopAll()')
        g.evaluate("location.hash='leg'");g.wait_for_timeout(1200);n=g.evaluate("document.querySelectorAll('#legS .spk,#legA .spk').length");P('13 spil',n==13,n)
        for s in ('tael','hoer','par'):
            if g.evaluate("s=>!!document.querySelector('.spk[data-s=\"'+s+'\"]')",s): g.evaluate("s=>document.querySelector('.spk[data-s=\"'+s+'\"]').click()",s);g.wait_for_timeout(1200);P(f'spil {s} åbner',g.evaluate("!!document.querySelector('#mod.on .leg')"));g.evaluate('closeMod()');g.wait_for_timeout(400)
        g.evaluate("location.hash='bon'");g.wait_for_timeout(900);T=g.evaluate("[...document.querySelectorAll('#ptl > *')].map(x=>x.innerText.replace(/\\s+/g,' '))");d=datetime.datetime.now(datetime.timezone.utc)+datetime.timedelta(hours=1)
        try:
            A=json.loads(urllib.request.urlopen(urllib.request.Request(f'https://api.aladhan.com/v1/timings/{d:%d-%m-%Y}?latitude=55.6761&longitude=12.5683&method=3&school=0',headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read())['data']['timings'];mn=lambda s:int(s[:2])*60+int(s[3:5]);D={k:mn(re.search(r'\d\d[.:]\d\d',x)[0])-mn(A[k]) for k,x in zip(('Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'),T)}
            P('bønnetider mod Aladhan',max(abs(v) for v in D.values())<=2,D);print('bønnetider, afvigelse i minutter',D)
        except Exception as e: print('Aladhan ikke prøvet',repr(e)[:200],T)
        P('resten: ingen fejl',not er,er[:4]);c.close()
    # 5. uden internet: siden og en historie, der er set, virker stadig (ikke Firefox og Safaris motor her, for de kan ikke slå nettet fra)
    def del5():
        if M=='chromium':
            c=K();g=side(c);g.goto(f'{U}/?sprog=da#historier');g.wait_for_selector('#stories .sfilm');g.wait_for_timeout(6000);g.reload(wait_until='domcontentloaded');g.wait_for_timeout(4000);c.set_offline(True);er.clear()
            try: g.reload(wait_until='domcontentloaded',timeout=30000);g.wait_for_timeout(2500);P('uden internet: siden åbner',g.evaluate("document.querySelectorAll('#stories .sfilm').length")==26)
            except Exception as e: P('uden internet: siden åbner',False,e)
            c.close()
    # 6. historiernes sider, sidekortet og siden, hvor en imam kan læse med
    def del6():
        c=K();g=side(c);er.clear();g.goto(U+'/historie/nuh/');g.wait_for_timeout(1500)
        if not g.evaluate("!!document.querySelector('.st')&&!document.getElementById('mod')"): print('historierne har ikke egne sider i den her udgave');c.close();return
        q=json.loads(g.evaluate("(async()=>{const x=await fetch('/sitemap.xml'),t=await x.text(),L=[...t.matchAll(/<loc>([^<]+)<\\/loc>/g)].map(m=>m[1]),r=await fetch('/robots.txt').then(r=>r.text());return JSON.stringify({s:x.status,n:L.length,x:new Set(L).size,r,sti:L.slice(1).map(u=>new URL(u).pathname)})})()"));ram='/ramadan/' in q['sti'];ant=82 if ram else 79
        P(f'sidekortet: {ant} adresser, og robots.txt peger på det',q['s']==200 and q['n']==ant and q['x']==ant and 'sitemap.xml' in q['r'],{k:v for k,v in q.items() if k!='sti'})
        for st in q['sti'][::13]: P('sidekortets side findes '+st,g.evaluate("u=>fetch(u).then(async r=>r.status===200&&/<h1>/.test(await r.text()))",st));g.wait_for_timeout(250)
        P('historien: kilden er et link, og billedet til deling findes',g.evaluate("(async()=>!!document.querySelector('.kil a[href^=\"https://quran.com/\"]')&&(await fetch(document.querySelector('meta[property=\"og:image\"]').content.replace(/^https:\\/\\/[^/]+/,''))).status===200)()"))
        P('historien: genfortalt med udgangspunkt i Koranen','med udgangspunkt i Koranen' in g.inner_text('.gen'),g.inner_text('.gen'))
        for l in ('ur','ku'): g.goto(f'{U}/historie/nuh/{l}/');P(f'historien på {l} er ude af søgning',g.evaluate("document.querySelector('meta[name=robots]')?.content")=='noindex')
        P('historiernes sider: ingen fejl',not er,er[:4]);c.close()
        if ram:# ramadankalenderens egen side og vejen til kalenderen
            for l in ('da','ar','ku'):
                c=K();g=side(c);er.clear();g.goto(f"{U}/ramadan/{'' if l=='da' else l+'/'}");g.wait_for_timeout(1200);n=json.loads(g.evaluate("JSON.stringify({li:document.querySelectorAll('.af a').length,br:document.documentElement.scrollWidth-innerWidth,d:document.documentElement.dir||'ltr',r:document.querySelector('meta[name=robots]')?.content||'',b:[...document.images].every(i=>i.complete&&i.naturalWidth>0)})"))
                P(f'ramadansiden {l}',n['li']==30 and n['br']<=0 and n['d']==('rtl' if l=='ar' else 'ltr') and n['r']==('noindex' if l=='ku' else '') and n['b'],n)
                g.click('.film');P(f'ramadansiden {l}: knappen åbner kalenderen',vent(g,"location.hash==='#ramadan'&&document.querySelectorAll('#ramk .rlb').length===30&&!!document.querySelector('#ramdel')",30000),g.url)
                P(f'ramadansiden {l}: ingen fejl',not er,er[:4]);c.close()
            print(M,'ramadan ok',flush=True)
        c=K();g=side(c);er.clear();g.goto(U+'/gennemlaes/')
        for l in ('da','ar','ku'):
            g.goto(f'{U}/gennemlaes/?sprog={l}');g.wait_for_selector('.li button',state='attached',timeout=30000);n=g.evaluate("[document.querySelectorAll('.li button').length,document.documentElement.scrollWidth-innerWidth,document.documentElement.dir]");P(f'gennemlæsning {l}',n[0]>100 and n[1]<=0 and n[2]==('rtl' if l=='ar' else 'ltr'),n)
        g.goto(U+'/gennemlaes/?sprog=da');g.wait_for_selector('.li button',state='attached');g.click('#m>.b');g.wait_for_selector('.p[data-n="1"]');h=g.evaluate('location.hash');g.click('#bar .b:last-child');g.wait_for_function('h=>location.hash!==h',arg=h);h=g.evaluate('location.hash');g.click('.p[data-n="1"]');g.wait_for_selector('.ret textarea');g.keyboard.type('TEST af os selv');g.click('#bar .b:last-child');g.wait_for_function('h=>location.hash!==h',arg=h);g.click('.til');g.wait_for_selector('.af');P('gennemlæsning: læst og rettet huskes',g.evaluate("[document.querySelectorAll('.li .ok').length,document.querySelectorAll('.li .re').length]")==[1,1])
        if M=='chromium':# kun én rigtig besked til serveren, mærket TEST
            g.click('#bar .b');g.wait_for_selector('.in input');g.fill('.in input[type=text]','TEST');g.click('.in button[type=submit]');P('gennemlæsning: serveren tager imod',vent(g,"!document.querySelector('.in input')&&/Vi har fået det/.test(document.querySelector('.in').textContent)",20000),g.inner_text('.in'))
        P('gennemlæsning: ingen fejl',not er,er[:4]);c.close()
        c=K();g=side(c);g.goto(U+'/?sprog=da#mening');g.wait_for_timeout(1500);P('linket til gennemlæsningen står under Skriv til os',g.is_visible('#mening a[href="/gennemlaes/"]'));c.close();print(M,'historiernes sider og gennemlæsning ok',flush=True)
    for navn,f in (('udgaven',del0),('sider og sprog',del1),('delte links',del2),('film',del3),('sura, spil og bønnetider',del4),('uden internet',del5),('historiernes sider og gennemlæsning',del6)):
        try: f()
        except Exception as e: P(f'delen {navn} nåede til ende',False,repr(e))
    b.close()
print('RESULTAT',M,'ok',ok,'fejl',len(ned),ned,flush=True);sys.exit(bool(ned))
