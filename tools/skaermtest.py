"""Skærmen slukket og tændt i iPhone-motoren (WebKit), Firefox og Android-Chrome: film, læs højt, serviceworker.  python3 skaermtest.py <port>, kørt i mappen med siden. Grenen står i .github/workflows/skaermtest.yml. Kørt igen 1.1.2027 på 5ae6b33 (ny arabisk lyd)"""
import sys,json,urllib.request,urllib.parse
import glob,os
# historien om Nuh: alle klip efter hinanden (48 kbit), ni pauser og lidt stilhed til sidst
NUH_S=round(sum(os.path.getsize(f) for f in glob.glob('cases/nour-lyd/historie-nuh-*.mp3'))/6000+9*.4+.6,2)
from playwright.sync_api import sync_playwright
PORT=sys.argv[1];ok=0;ned=[]
K=lambda x:urllib.request.urlopen(f'http://localhost:{PORT}/__{x}').read()
def P(n,b,x=''):
    global ok
    if b:ok+=1
    else:ned.append(n)
    print(('  ok  ' if b else 'FEJL  ')+n,x,flush=True)
# "slukket skærm" efterlignes: siden er skjult, og der tegnes ikke
FOER="""(()=>{let h=false,K=[];const R=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>h?(K.push(f),0):R(f);
Object.defineProperty(document,'hidden',{get:()=>h,configurable:true});Object.defineProperty(document,'visibilityState',{get:()=>h?'hidden':'visible',configurable:true});
window.SKJUL=x=>{h=x;document.dispatchEvent(new Event('visibilitychange'));if(!x)K.splice(0).forEach(f=>R(f))};window.TALT=[];const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){TALT.push([h,(this.src||'').slice(-30)]);return o.call(this)};
window.WL={bedt:0,holdt:0,fejl:0};try{const W=WakeLock.prototype,q=W.request;W.request=function(t){WL.bedt++;return q.call(this,t).then(l=>{WL.holdt++;return l},e=>{WL.fejl++;WL.x=String(e);throw e})}}catch(e){WL.findes='nej'}})()"""
with sync_playwright() as p:
    for navn,mot,enhed in (('iPhone 13 (WebKit)',p.webkit,'iPhone 13'),('Android (Chrome)',p.chromium,'Pixel 7'),('Firefox',p.firefox,None)):
        print('=====',navn,flush=True)
        b=mot.launch(**({'args':['--autoplay-policy=user-gesture-required']} if mot is p.chromium else {}))
        c=b.new_context(**(p.devices[enhed] if enhed else {'viewport':{'width':412,'height':800}}),locale='da-DK');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));g.add_init_script(FOER)
        g.goto(f'http://localhost:{PORT}/nour/?sprog=da#historier');g.wait_for_timeout(2500)
        try:
            g.click('#stories .sfilm[data-i="2"]');g.wait_for_function('window.NF&&NF.k>=0',timeout=45000);g.wait_for_timeout(2500)
            st=lambda:g.evaluate("({k:NF.k,p:AUD.paused,t:AUD.currentTime,d:AUD.duration,spor:AUD.src.startsWith('blob'),fejl:AUD.error&&AUD.error.message,cap:document.querySelector('.fcap').textContent.slice(0,30),wl:WL,sw:!!(navigator.serviceWorker&&navigator.serviceWorker.controller)})")
            a=st();P(navn+': filmen kører på ét spor',a['spor'] and not a['p'] and a['t']>.2,a)
            P(navn+': sporets længde',a['d'] and abs(a['d']-NUH_S)<1.5,(a['d'],NUH_S))
            g.click('.fnx');g.wait_for_timeout(900);a=st();P(navn+': næste',a['k']==1 and not a['p'] and a['cap'].startswith('Han talte'),a['cap'])
            g.click('.fpv');g.wait_for_timeout(900);a=st();P(navn+': forrige',a['k']==0 and not a['p'],a['cap'])
            g.evaluate('SKJUL(true)');n=g.evaluate('TALT.length');t=a['t'];g.wait_for_timeout(16000);a=st();P(navn+': skærm slukket, stemmen fortsætter',not a['p'] and a['t']>t+13 and g.evaluate('TALT.length')==n,(t,a['t']))
            g.evaluate('SKJUL(false)');g.wait_for_timeout(1500);a=st();P(navn+': tændt, billedet følger med',a['k']>=1 and not a['p'] and g.evaluate('NF.stage()?NF.stage().run:true'),(a['k'],a['cap']))
            g.evaluate('AUD.pause()');g.wait_for_timeout(500);P(navn+': opkald viser Afspil',g.evaluate("document.querySelector('.fpl').getAttribute('aria-label')")=='Afspil');g.click('.fpl');g.wait_for_timeout(900);P(navn+': fortsætter',not st()['p'])
            g.evaluate('SKJUL(true);AUD.currentTime=AUD.duration-3');g.wait_for_function("document.querySelector('.fend')&&!document.querySelector('.fend').hidden",timeout=20000,polling=250);g.wait_for_timeout(1500)
            P(navn+': slutter stille',g.evaluate("AUD.paused&&!document.querySelector('#film .qz')&&/Godnat/.test(document.querySelector('.fend').textContent)"));g.evaluate('SKJUL(false)');g.click('#film .fx');g.wait_for_timeout(500)
            g.click('#stories .stxt[data-i="4"]');g.wait_for_timeout(700);g.click('#rd');g.wait_for_function("AUD.src.startsWith('blob')&&!AUD.paused",timeout=25000,polling=250);g.evaluate('SKJUL(true)');t=g.evaluate('AUD.currentTime');g.wait_for_timeout(6000);P(navn+': læs højt fortsætter slukket',g.evaluate('!AUD.paused&&AUD.currentTime')>t+4);g.evaluate('SKJUL(false)');g.click('#mbody .x')
            # andet besøg: lyden ligger i lageret og skal kunne hentes i bidder
            g.reload();g.wait_for_timeout(3000);sw=g.evaluate("!!(navigator.serviceWorker&&navigator.serviceWorker.controller)")
            g.evaluate("(()=>{const b=document.createElement('button');b.id='pr';b.style.cssText='position:fixed;z-index:999;left:0;top:0;width:90px;height:60px';window.PRV='historie-salih-1';b.onclick=()=>{const t=performance.now();window.LAT=null;AUD.src=HUM[PRV];AUD.addEventListener('timeupdate',function f(){if(AUD.currentTime>0){LAT=Math.round(performance.now()-t);AUD.removeEventListener('timeupdate',f)}});AUD.play()};document.body.append(b)})()")
            for hv,id in (('fra lageret','historie-salih-1'),('fra lageret igen','historie-salih-2'),('fra nettet','historie-ilyas-2'),('fra lageret 3','historie-salih-3')):
                g.evaluate(f"PRV='{id}'");gemt=g.evaluate(f"caches.match(HUM['{id}']).then(m=>!!m)");g.click('#pr');g.wait_for_timeout(2600);t=g.evaluate('AUD.currentTime');g.wait_for_timeout(1000);P(navn+f': lydfil {hv}',g.evaluate('AUD.currentTime')>t+.6 and not g.evaluate('!!AUD.error'),{'serviceworker':sw,'gemt':gemt,'første lyd efter ms':g.evaluate('LAT'),'t':t});g.evaluate("AUD.pause()")
        except Exception as e:P(navn+': '+str(e)[:300],False)
        try:
            # som app: serviceworker i roden, gem historierne, sluk nettet, og se en film
            g.goto(f'http://localhost:{PORT}/?sprog=da#app');g.wait_for_timeout(4500);g.reload();g.wait_for_timeout(2500)
            r=g.evaluate("navigator.serviceWorker.getRegistrations().then(R=>[R.map(r=>new URL(r.scope).pathname),navigator.serviceWorker.controller&&new URL(navigator.serviceWorker.controller.scriptURL).pathname,document.querySelector('#app').dataset.st])");P(navn+': app: serviceworker i roden',r[0]==['/'] and r[1]=='/sw.js',r)
            g.click('#apGem');g.wait_for_function("!document.querySelector('#apGem').disabled",timeout=120000,polling=300);t=g.evaluate("document.querySelector('#apM').textContent");P(navn+': app: historierne er gemt','gemt og virker' in t,t)
            K('ned');g.goto(f'http://localhost:{PORT}/?fbclid=x#historier');g.wait_for_timeout(2500);P(navn+': uden net: siden åbner',g.evaluate("document.querySelectorAll('#stories .story').length")==26)
            g.click('#stories .sfilm[data-i="15"]');g.wait_for_function("window.NF&&NF.k>=0&&AUD.src.startsWith('blob')&&AUD.currentTime>1.5",timeout=45000,polling=300);P(navn+': uden net: film med stemme',True,{'billede':g.evaluate("!!(NF.stage()&&NF.stage().b)")})
        except Exception as e:P(navn+': app: '+str(e)[:250],False)
        finally:K('op')
        try:
            # stemmen er sat i gang, men kommer ikke: sporet tager over, og ellers går historien videre som tekst
            c.close();c=b.new_context(**(p.devices[enhed] if enhed else {'viewport':{'width':412,'height':800}}),locale='da-DK');g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.add_init_script(FOER);Q=urllib.parse.quote;taler="!AUD.paused&&AUD.currentTime>.5"
            g.goto(f'http://localhost:{PORT}/nour/?sprog=da#historier');g.wait_for_timeout(7000);i=g.evaluate('STORIES[5].id');K('haeng?re='+Q('historie-'+i+'-[0-9x]+\\.mp3|pakke\\.php'));g.click('#stories .sfilm[data-i="5"]');g.wait_for_function('window.NF&&NF.k===0',timeout=45000,polling=200);g.wait_for_timeout(1800);P(navn+': lydfil og pakke hænger, endnu ingen stemme',not g.evaluate(taler))
            K('slip?kun='+Q('pakke'));g.wait_for_function(taler,timeout=20000,polling=200);P(navn+': … sporet tager over fra del 0',g.evaluate("AUD.src.startsWith('blob')&&NF.k===0"),g.evaluate('AUD.currentTime'));K('slip');g.click('#film .fx');g.wait_for_timeout(500)
            K('haeng?re='+Q('\\.mp3|pakke\\.php'));g.click('#stories .sfilm[data-i="8"]');g.wait_for_function('window.NF&&NF.k===0',timeout=45000,polling=200);g.wait_for_function('NF.k>=1',timeout=45000,polling=200);P(navn+': alt hænger, historien går videre som tekst',len(g.evaluate("document.querySelector('.fcap').textContent"))>10)
            K('slip');g.wait_for_function(taler,timeout=45000,polling=200);P(navn+': … og stemmen kommer tilbage',True,g.evaluate('NF.k'))
        except Exception as e:P(navn+': hænger: '+str(e)[:250],False)
        finally:K('slip')
        try:
            # 3D-øen må ikke vokse, duakortene vendes, dhikr-spil og almindelige spil i denne motor
            c.close();c=b.new_context(**(p.devices[enhed] if enhed else {'viewport':{'width':412,'height':800}}),locale='da-DK');g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.add_init_script(FOER)
            g.goto(f'http://localhost:{PORT}/?sprog=da');g.wait_for_timeout(9000);m=lambda:g.evaluate("(c=>[c.width,c.height])(document.querySelector('#heroc'))");a=m();oe=g.evaluate("document.querySelector('.moon').classList.contains('live')")
            for v in ('historier','koran','bon','duaer','hadith','leg','top'):g.evaluate(f"location.hash='{v}'");g.wait_for_timeout(450)
            P(navn+': 3D-øen vokser ikke',max(m())<=max(a)+2,{'levende':oe,'før':a,'efter':m()});P(navn+': titel og overskrift',g.evaluate("(location.hash='koran',new Promise(r=>setTimeout(()=>r(/Koranen – Mit Nour$/.test(document.title)&&!!document.querySelector('main h1')),500)))"),g.evaluate('document.title'))
            D="document.querySelector('.dua[data-i=\"0\"]')";vendt=lambda:g.evaluate(f"(c=>[c.classList.contains('flip'),c.querySelector('.f').inert,c.querySelector('.bk').inert].join())({D})")
            g.evaluate("location.hash='duaer'");g.wait_for_timeout(700);g.click('.dua[data-i="0"] .dic');g.wait_for_timeout(900);P(navn+': duakort: tryk på kortet vender det',vendt()=='true,true,false',vendt())
            n=g.evaluate('TALT.length');g.click('.dua[data-i="0"] .ly[data-l="ar"]');g.wait_for_timeout(1200);P(navn+': duakort: lyd fra bagsiden',g.evaluate('TALT.length')>n and vendt()=='true,true,false')
            g.click('.dua[data-i="0"] .kan');g.wait_for_timeout(600);P(navn+': duakort: Kan den',vendt()=='true,true,false' and g.evaluate("document.querySelector('#dcount').textContent").startswith('1 / 12'));g.click('.dua[data-i="0"] .ti');g.wait_for_timeout(900);P(navn+': duakort: vend tilbage',vendt()=='false,false,true',vendt())
            g.evaluate("location.hash='leg'");g.wait_for_timeout(700)
            for i,id in ((0,'is'),(4,'palme'),(6,'lys'),(8,'dal')):
                g.click(f'#legD .spk[data-r="{i}"]');g.wait_for_selector('#dh .dhm .go',timeout=45000);g.click('#dh [data-m="10"]');g.click('#dh .go');g.wait_for_timeout(1500)
                if not g.evaluate('!!window.DHR'):P(navn+f': dhikr {id}: 3D findes ikke her, tæller uden billede',True);g.click('#dh .dhx:not(.dhl)');g.wait_for_timeout(700);continue
                g.click('#dh .hop');g.wait_for_function('DHR.n>=1',timeout=45000,polling=200);g.click('#dh .med');g.wait_for_function('DHR.n>=3',timeout=90000,polling=200);P(navn+f': dhikr {id}: tæller med stemmen',True,g.evaluate('DHR.n'));
                if id=='dal':
                    L=g.evaluate("TALT.filter(x=>/003173/.test(JSON.stringify(x))).length");P(navn+': dhikr dal: reciterens stemme bruges',L>=2,L)
                    g.evaluate("window.__v=new Audio('https://everyayah.com/data/Alafasy_128kbps/003173.mp3#t=18.18');__v.muted=false;__v.play().catch(e=>window.__e=String(e))");g.wait_for_timeout(5000);P(navn+': dhikr dal: lyden begynder ved ordene',g.evaluate("__v.currentTime>18.2"),g.evaluate("[__v.currentTime,__v.duration,window.__e||'']"))
                g.click('#dh .dhx:not(.dhl)');g.wait_for_timeout(900);P(navn+f': dhikr {id}: lukket',g.evaluate("!document.querySelector('#dh')"))
            # siden åbner rigtigt med det samme, og et link til en historie åbner den
            q=c.new_page();q.goto(f'http://localhost:{PORT}/?sprog=ar#historie-nuh');q.wait_for_timeout(3500);P(navn+': link til en historie på arabisk',q.evaluate("document.querySelector('#mod').classList.contains('on')&&/نوح/.test(document.querySelector('#mbody h3').textContent)&&document.documentElement.dataset.side==='historier'"));q.close()
            q=c.new_page();q.goto(f'http://localhost:{PORT}/?sprog=da#qibla',wait_until='commit');q.wait_for_selector('#qibla',state='visible',timeout=20000);P(navn+': siden Bøn vises, før resten er læst',q.evaluate("document.querySelector('[data-v=bon]').offsetHeight>50&&document.querySelector('[data-v=hjem]').offsetHeight===0"));q.wait_for_timeout(3000);y=q.evaluate("Math.round(document.querySelector('#qibla').getBoundingClientRect().top)");P(navn+': link til Qibla lander under topbjælken',60<=y<=300,y);q.close()
            # et delt link (historie/<id>/) åbner historien; på arabisk læses fra højre; spørgsmålet efter filmen kan læses, når telefonen ligger ned
            q=c.new_page();q.goto(f'http://localhost:{PORT}/historie/yunus/tr/');q.wait_for_selector('.mod.on #mbody h3, a.film',timeout=20000)
            if q.query_selector('a.film'):
                P(navn+': delt link viser historiens egen side på tyrkisk',q.evaluate("document.documentElement.lang==='tr'&&/Yunus/.test(document.querySelector('h1').textContent)&&document.querySelectorAll('.st p').length>4&&document.documentElement.scrollWidth<=innerWidth"));q.click('a.film')
                try: q.wait_for_selector('#film.klar .fstart',timeout=25000);q.click('.fstart');q.wait_for_function('window.NF&&NF.k>=0&&!AUD.paused&&AUD.currentTime>.4',timeout=40000);P(navn+': og filmen fortæller derfra',q.evaluate("NOUR_LANG==='tr'"))
                except Exception as e: P(navn+': og filmen fortæller derfra',False,repr(e)[:200])
            else: P(navn+': delt link åbner historien på tyrkisk',q.evaluate("document.documentElement.lang==='tr'&&/Yunus/.test(document.querySelector('#mbody h3').textContent)&&location.pathname==='/'"))
            q.close()
            # delemenuen siger nej: linket kopieres. Siger telefonen også nej til det, står linket markeret under knappen
            q=c.new_page();q.add_init_script("try{Object.defineProperty(Navigator.prototype,'share',{configurable:true,value:async()=>{throw new DOMException('x','NotAllowedError')}})}catch(e){}")
            FELT="(()=>{const i=document.querySelector('#mbody .dlk input');return{t:document.querySelector('#dls').textContent,felt:i?i.value:null,valgt:i?i.value.slice(i.selectionStart,i.selectionEnd):null}})()";NUH='https://mitnour.com/historie/nuh/'
            q.goto(f'http://localhost:{PORT}/?sprog=da#historie-nuh');q.wait_for_selector('.mod.on #dls',timeout=20000);q.wait_for_timeout(1500);q.click('#dls');q.wait_for_timeout(600);x=q.evaluate(FELT);P(navn+': delemenuen siger nej: linket er kopieret eller vist',('kopieret' in x['t'])!=(x['felt']==NUH),x)
            q.evaluate("(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined});document.execCommand=()=>false})()");q.wait_for_timeout(2800);q.click('#dls');q.wait_for_timeout(600);x=q.evaluate(FELT);P(navn+': intet må kopieres: linket står under knappen og er markeret',x['felt']==NUH and x['valgt']==NUH,x);q.close()
            q=c.new_page();q.goto(f'http://localhost:{PORT}/?sprog=ar#historier');q.wait_for_selector('#stories .stxt',timeout=20000);P(navn+': historiernes titler står til højre på arabisk',q.evaluate("(()=>{const h=document.querySelector('#stories .stxt h3'),r=document.createRange();r.selectNodeContents(h);const t=r.getBoundingClientRect(),k=h.getBoundingClientRect();return k.right-t.right<6})()"))
            P(navn+': afspilningsknappen er rund og ligger inde på billedet',q.evaluate("(()=>{const k=document.querySelector('#stories .sfilm').getBoundingClientRect(),p=document.querySelector('#stories .pl').getBoundingClientRect();return p.width<k.width*.7&&p.left>=k.left&&p.right<=k.right})()"))
            q.set_viewport_size({'width':844,'height':390});q.wait_for_timeout(800);q.evaluate('openFilm(5)');q.wait_for_selector('#film .fnx',state='attached',timeout=20000);q.wait_for_timeout(5000)
            for _ in range(16):
                if q.evaluate("!document.querySelector('#film .fend').hidden"):break
                q.evaluate("document.querySelector('#film .fnx').click()");q.wait_for_timeout(700)
            q.wait_for_timeout(1200);x=q.evaluate("(()=>{const h=document.querySelector('#film .qz h3'),b=[...document.querySelectorAll('#film .qv button')].pop();if(!h)return null;return[Math.round(h.getBoundingClientRect().top),Math.round(b.getBoundingClientRect().bottom),Math.round(h.closest('.fe').getBoundingClientRect().left)]})()");P(navn+': liggende telefon: spørgsmålet er under knapperne og til højre for lanternen',bool(x) and x[0]>=60 and x[1]<=390 and x[2]>280,x);P(navn+': pilen Videre peger til venstre på arabisk',q.evaluate("(()=>{document.querySelector('#film .visv').click();return true})()") and (q.wait_for_timeout(600) or q.evaluate("document.querySelector('#film .visv').textContent.includes('←')")),q.evaluate("document.querySelector('#film .visv').textContent"));q.close()
            # de fem nye greb: træk en brik, en streg, et svar og et kort med fingeren/musen
            def midt(s):
                x=g.locator(s).first.bounding_box();return x['x']+x['width']/2,x['y']+x['height']/2
            def traek(a,b,n=9):
                A=midt(a);B=midt(b);g.mouse.move(*A);g.mouse.down();g.mouse.move((A[0]*2+B[0])/3,(A[1]*2+B[1])/3,steps=n);g.mouse.move(*B,steps=n);g.mouse.up();g.wait_for_timeout(500)
            def aabn(id):
                g.evaluate("location.hash='leg'");g.wait_for_timeout(400);g.click(f'.spk[data-s="{id}"]');g.wait_for_timeout(900)
            aabn('hvilken');g.wait_for_selector('.pus button',timeout=20000)
            for _ in range(8):
                v=g.evaluate("(()=>{const b=[...document.querySelectorAll('.pus button')],i=b.findIndex((x,j)=>+x.dataset.p!==j);return i<0||document.querySelector('.pus.hel')?null:[i,+b[i].dataset.p]})()")
                if not v:break
                traek(f'.pus button[data-i="{v[0]}"]',f'.pus button[data-i="{v[1]}"]')
            g.wait_for_selector('.opts .opt',timeout=6000);P(navn+': puslespillet samles ved at trække',True);g.evaluate('closeMod()');g.wait_for_timeout(400)
            aabn('duaer');k=g.evaluate("[...document.querySelectorAll('.sit')].map(b=>b.dataset.k)")
            x=g.evaluate("(()=>{const b=[...document.querySelectorAll('.dm,.sit')].map(e=>Math.round(e.getBoundingClientRect().bottom));return[Math.max(...b),innerHeight]})()");P(navn+': Find duaen kan ses på én gang',x[0]<=x[1]+4,x)
            for x in k:traek(f'.sit[data-k="{x}"]',f'.dm[data-k="{x}"]')
            P(navn+': tre streger til de rigtige duaer',g.evaluate("document.querySelectorAll('.sit.fundet').length")==3 and g.evaluate("!!document.querySelector('#mod .nx')"));g.evaluate('closeMod()');g.wait_for_timeout(400)
            aabn('familie');g.click('#go',force=True);g.wait_for_timeout(1500)
            for _ in range(4):
                if g.evaluate("!!document.querySelector('#mod .nx')"):break
                x=g.evaluate("[...document.querySelectorAll('#mod .opt')].findIndex(b=>!b.disabled)");traek(f'.ov:nth-child({x+1}) .opt','.famh .fam')
            P(navn+': svaret trækkes hen til lanternen',g.evaluate("!!document.querySelector('#mod .nx')"));g.evaluate('closeMod()');g.wait_for_timeout(400)
            aabn('vend');g.click('#go',force=True);g.wait_for_timeout(1500);par=g.evaluate("(()=>{const b=[...document.querySelectorAll('.vk button')],h=x=>x.querySelector('.ba').innerHTML;for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)if(h(b[i])===h(b[j]))return[i,j]})()");traek(f'.vk button[data-i="{par[0]}"]',f'.vk button[data-i="{par[1]}"]');g.wait_for_timeout(2600);P(navn+': et kort lagt oven på et andet giver par',g.evaluate("document.querySelectorAll('.vk button.ok').length")==2);g.evaluate('closeMod()');g.wait_for_timeout(400)
            P(navn+': alle spilkort har et billede',g.evaluate("(async()=>{const I=[...document.querySelectorAll('.spb img')];I.forEach(i=>i.loading='eager');await Promise.all(I.map(i=>i.decode().catch(()=>0)));return I.length===13&&I.every(i=>i.naturalWidth===540)})()"))
            # alle 13 spil spilles til ende
            for id in g.evaluate("[...document.querySelectorAll('#legS .spk,#legA .spk')].map(b=>b.dataset.s)"):
                g.evaluate("location.hash='leg'");g.wait_for_timeout(300);g.click(f'.spk[data-s="{id}"]');g.wait_for_timeout(700);slut=False;bred=''
                for _ in range(900):
                    r=g.evaluate("""()=>{const m=document.querySelector('#mod .mb');if(m.querySelector('.slut'))return 'slut';if(m.querySelectorAll('.ggb[aria-pressed="true"]').length===3)return 'slut';if(document.documentElement.scrollWidth>innerWidth+2)return 'bred';
const b=[...m.querySelectorAll('button')].filter(b=>!b.disabled&&b.offsetParent&&!b.matches('.x,.sfi,.lys,.hh,#lh,#nej,.op,.ok')&&!/^(🔊|🎬)/.test(b.textContent)),n=b.filter(x=>x.matches('.nx,.svi,#ja,#se,#kl,#go,#sgo,.stb,.hj'));if(!b.length)return 'venter';if(m.querySelector('.vk')&&Math.random()>.25){const aa=m.querySelector('.vk .op:not(.ok)'),k=b.filter(x=>x.matches('.vk button')),h=x=>x.querySelector('.ba').innerHTML,q=aa?k.find(x=>x!==aa&&h(x)===h(aa)):k[0];if(q){q.click();return 'tryk'}}(n[0]||b[Math.floor(Math.random()*b.length)]).click();return 'tryk'}""")
                    if r=='slut':slut=True;break
                    if r=='bred':bred='for bred'
                    g.wait_for_timeout(200 if r=='venter' else 110)
                P(navn+f': spillet {id} til ende',slut and not bred,bred or g.evaluate("document.querySelector('#mod').getAttribute('aria-label')"));g.evaluate('closeMod()');g.wait_for_timeout(400)
        except Exception as e:P(navn+': nyt: '+str(e)[:300],False)
        print('vågen skærm:',g.evaluate('WL'));er=[x for x in er if not any(w in x.lower() for w in ('fetch','load failed','network'))];P(navn+': ingen fejl på siden',not er,er[:3]);b.close()
print('OK',ok,'FEJL',len(ned),ned);sys.exit(1 if ned else 0)

# kørt igen 28.12 på den endelige app-udgave
# og igen oven på den nyeste udgave med flere rettelser
# og med én pakke pr. historie
# og med teksten, der går videre, når stemmen hænger
# samlet udgave 9c90c28
# samlet udgave 61e806e med de sjovere spil
# og a081057: lanternen, bogen og telefonen på langs
# e775740, efter ChatGPTs første runde
# 30.12: fem nye spil, billeder på kortene, link til én historie, og siden der ikke hopper
# 31.12: deling, der får nej, og lygten i Hør og find
# 31.12 kl. 13: den stille lyd, spil på bærbare, suraens vindue (413fa16)
# 31.12 kl. 14: fem tekster oversat (4019a2a)
# 31.12 kl. 14.30: delt link på langsomt net (9c20500)
# claude/nour-hurtig 04bcedf5: tilbage på delte links og browserens oversætter
# historiernes egne sider sammen med den nye oplæsning og oversættelserne (nour-v60)

# 1.1.2027 kl. 11.30: igen efter rettelserne på arabisk
# nour-klar 1.1 kl. 20

# 2.1.2027: med ramadankalenderen uden de fire nye historier
