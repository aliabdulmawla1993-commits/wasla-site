"""Prøver selve mitnour.com: sider, sprog, dhikr-rejser, spil, film, lyd, Koran og bønnetider.  python3 livetest.py <motor> | filer"""
import sys,json,re,urllib.request,concurrent.futures as cf,datetime,time
U='https://mitnour.com';H={'User-Agent':'Mozilla/5.0 (MitNour-test)'};ned=[];ok=0
def P(n,b,x=''):
    global ok
    if b: ok+=1
    else: ned.append(n); print('FEJL ',n,str(x)[:400],flush=True)
def hent(p,hoved=False):
    for a in range(4):
        try:
            r=urllib.request.urlopen(urllib.request.Request(U+p,headers=H,method='HEAD' if hoved else 'GET'),timeout=30);return r if hoved else r.read()
        except Exception as e: f=e; time.sleep(2+a*3)
    return f
if sys.argv[1]=='filer':
    J=lambda p:json.loads(hent(p)); L=[('',J('/cases/nour-lyd/index.json'))]+[(c+'/',J(f'/cases/nour-lyd/{c}/index.json')) for c in ('en','ar','ur','fa','tr')]
    F=[f'/cases/nour-lyd/{c}{i}.mp3?v={16 if not c else 5}' for c,ids in L for i in ids]; F+=[f'/cases/nour-quran/{i}.json' for i in range(1,115)]+[f'/cases/nour-quran/tafsir/{c}/{i}.json' for c in ('en','ar','ur','fa','ku','tr') for i in range(1,115)]
    def t(p):
        r=hent(p,True); return p,(r.status,int(r.headers.get('Content-Length') or 0)) if hasattr(r,'status') else (0,str(r))
    with cf.ThreadPoolExecutor(6) as x: R=list(x.map(t,F))
    d=[r for r in R if r[1][0]!=200 or (r[1][1] and r[1][1]<(1000 if 'mp3' in r[0] else 50))]; P('filer',not d,(len(d),d[:8])); print('filer prøvet',len(R),{c or 'da':len(i) for c,i in L})
    n=[len(J(f'/cases/nour-quran/{i}.json')) if isinstance(J(f'/cases/nour-quran/{i}.json'),list) else -1 for i in (1,2,108,114)]; print('vers',n)
    for s in (1,2,36,112,114):
        try: r=urllib.request.urlopen(urllib.request.Request(f'https://everyayah.com/data/Alafasy_128kbps/{s:03d}001.mp3',headers=H,method='HEAD'),timeout=30).status
        except Exception as e: r=str(e)
        P(f'recitation {s}:1',r==200,r)
else:
    from playwright.sync_api import sync_playwright
    M=sys.argv[1]; EN={'webkit':'iPhone 13','chromium':'Pixel 7','firefox':None}[M]
    with sync_playwright() as p:
        b=getattr(p,M).launch(**({'args':['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']} if M=='chromium' else {})); K=lambda:b.new_context(**(p.devices[EN] if EN else {'viewport':{'width':412,'height':800}}),locale='da-DK',timezone_id='Europe/Copenhagen')
        er=[]
        def side(c):
            g=c.new_page();g0=g.goto;g.goto=lambda u:g0(u,wait_until='domcontentloaded',timeout=60000);g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('response',lambda r:er.append(f'{r.status} {r.url}') if r.status>=400 and 'mitnour' in r.url else None);return g
        c=K();g=side(c);g.goto(U+'/?sprog=da');v=g.evaluate("fetch('/nour/spil.js?v=3').then(r=>r.text()).then(t=>t.includes('dhikr.js?v=2'))");P('ny udgave er live',v);print('ny udgave live',v);c.close()
        # 1 sider og sprog
        for l in ('da','en','ar','ur','fa','ku','tr'):
            c=K();g=side(c);er.clear();g.goto(f'{U}/?sprog={l}');g.wait_for_selector('#legD .spk',state='attached');g.wait_for_timeout(1200)
            S=g.evaluate("[...new Set([...document.querySelectorAll('section[id][data-v]')].map(x=>x.id))]")
            for s in S+['dhikr','mere','mening']:
                g.evaluate("s=>{location.hash=s}",s);g.wait_for_timeout(350);br=g.evaluate("document.documentElement.scrollWidth-innerWidth");P(f'{l} #{s} bredde',br<=1,br)
            P(f'{l} sidefejl',not er,er[:4]);print(M,l,len(S)+3,'sider',flush=True);c.close()
        # 2 dhikr-rejser
        for l in ('da','ar'):
            c=K();g=side(c);er.clear();g.goto(f'{U}/?sprog={l}#dhikr');g.wait_for_selector('#legD .spk');g.wait_for_timeout(1500)
            for r in range(8):
                g.click(f'#legD .spk[data-r="{r}"]');g.wait_for_selector('#dh .go',timeout=60000)
                for _ in range(r%3): g.click('#dh .fig');g.wait_for_timeout(300)
                if r!=3: g.click('#dh [data-m="10"]')
                g.click('#dh .go');g.wait_for_timeout(500);m=100 if r==3 else 10;t=time.time()
                gl=g.evaluate("!!window.DHR&&DHR.run");
                while g.evaluate("document.querySelector('#dh .dhm').hidden") and time.time()-t<240: g.evaluate("(()=>{const h=document.querySelector('#dh .dhk');if(!h.hidden)document.querySelector('#dh .hop').click()})()");g.wait_for_timeout(60)
                n=g.inner_text('#dh .dhn').replace('\n',' ');P(f'{l} rejse {r} færdig',n.split()[0]==str(m) and g.is_visible('#dh .vid'),n);print(M,l,'rejse',r,n,'3D' if gl else 'uden 3D',round(time.time()-t),'s',flush=True)
                if r==1: g.go_back();g.wait_for_timeout(600);P(f'{l} tilbage lukker rejsen',g.query_selector('#dh') is None and '#dhikr' in g.url,g.url)
                else: g.click('#dh .dhx >> nth=0');g.wait_for_timeout(500)
            # stemmen
            g.click('#legD .spk[data-r="0"]');g.wait_for_selector('#dh .go');g.click('#dh .hoer');g.wait_for_timeout(2500);P(f'{l} hadith læses op',g.evaluate("AUD.currentTime>.3&&!AUD.paused&&/dhikr-is-f/.test(AUD.src)"),g.evaluate("[AUD.src.slice(-40),AUD.currentTime,AUD.paused,AUD.error&&AUD.error.message]"))
            g.click('#dh .go');g.wait_for_timeout(600);g.click('#dh .med');g.wait_for_timeout(14000);n=int(g.inner_text('#dh .dhn').split()[0]);P(f'{l} sig med stemmen',n>=3,n);g.click('#dh .dhx >> nth=0');g.wait_for_timeout(500);P(f'{l} stemmen stopper',g.evaluate("AUD.paused"))
            g.click('#legD .spk[data-r="0"]');g.wait_for_selector('#dh .fort');g.click('#dh .fort');g.wait_for_timeout(600);P(f'{l} fortsæt rejsen',int(g.inner_text('#dh .dhn').split()[0])>=n);g.click('#dh .dhx >> nth=0');g.wait_for_timeout(400)
            P(f'{l} dhikr fejl',not er,er[:4]);c.close()
        # 3 film
        c=K();g=side(c);er.clear();g.goto(f'{U}/?sprog=da#historier');g.wait_for_selector('#stories .sfilm');g.wait_for_timeout(1500);N=g.evaluate("document.querySelectorAll('#stories .sfilm').length")
        for i in range(N):
            g.click(f'#stories .sfilm[data-i="{i}"]')
            try: g.wait_for_function('window.NF&&NF.k>=0&&!AUD.paused&&AUD.currentTime>.4',timeout=45000);o=True
            except Exception as e: o=False
            P(f'film {i}',o,g.evaluate("[window.NF&&NF.k,AUD.paused,AUD.currentTime,AUD.src.slice(-40)]"));g.click('#film .fx');g.wait_for_timeout(4000);g.evaluate("window.NF=null")
        P('film fejl',not er,er[:4]);print(M,'film',N,flush=True)
        # 4 Koran, bøn, quiz
        g.evaluate("location.hash='bon'");g.wait_for_timeout(800)
        T=g.evaluate("[...document.querySelectorAll('#ptl > *')].map(x=>x.innerText.replace(/\\s+/g,' '))");d=datetime.datetime.now(datetime.timezone.utc)+datetime.timedelta(hours=1)
        try:
            A=json.loads(urllib.request.urlopen(urllib.request.Request(f'https://api.aladhan.com/v1/timings/{d:%d-%m-%Y}?latitude=55.6761&longitude=12.5683&method=3&school=0',headers=H),timeout=30).read())['data']['timings'];mn=lambda s:int(s[:2])*60+int(s[3:5]);D={}
            for k,x in zip(('Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'),T): D[k]=mn(re.search(r'\d\d[.:]\d\d',x)[0])-mn(A[k])
            P('bønnetider mod Aladhan',max(abs(v) for v in D.values())<=2,D);print('bønnetider afvigelse i minutter',D)
        except Exception as e: print('aladhan ikke prøvet',repr(e)[:200],T)
        c.close()
        # 5 spil
        kode=open('tools/mobiltest.py').read(); kode=kode[kode.index('def koer('):kode.index('with sync_playwright()')].replace("'#leg .spk'","'#legA .spk,#legS .spk'")
        for l in ('da','ar'):
            c=K();g=side(c);er.clear();ns={'bred':lambda n:None,'shots':[]};exec(kode,ns);g.goto(f'{U}/?sprog={l}#leg');g.wait_for_selector('#legA .spk');g.wait_for_timeout(1500)
            try: ns['koer'](g,l,M,er);P(f'{l} spil',not er,er[:4])
            except Exception as e: P(f'{l} spil',False,repr(e)[:300])
            c.close()
        b.close()
print('RESULTAT',sys.argv[1],'ok',ok,'fejl',len(ned),ned,flush=True);sys.exit(bool(ned))
