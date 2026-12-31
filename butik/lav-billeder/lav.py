# Laver alle billeder til butikkerne ud fra appen selv.
#   node byg.mjs side        (først: appens indhold i www/)
#   python3 butik/lav-billeder/lav.py [da,en,ar] [apple-iphone,apple-ipad,google-telefon,google-tablet,bred]
# Kræver Python med playwright og pillow. Billederne ender i butik/billeder/ og ligger færdige på grenen nour-app-billeder (kun én commit, så de aldrig fylder i projektet).
# Forsiden er ikke med: den siger "For børn", og det må kun stå i Apples kategori for børn.
import asyncio, base64, io, os, random, subprocess, sys
from PIL import Image
from playwright.async_api import async_playwright
HER=os.path.dirname(os.path.abspath(__file__)); ROD=os.path.dirname(os.path.dirname(HER)); UD=f'{ROD}/butik/billeder'; PORT=8201; U=f'http://127.0.0.1:{PORT}/'
MOCK=open(f'{HER}/mock.js').read(); FORAN="window.__pf='ios';if(window.speechSynthesis)speechSynthesis.getVoices=()=>[{name:'Majed',voiceURI:'Majed',lang:'ar-001',localService:true}];"; F=f'{ROD}/www/nour/font/'; b64=lambda p:base64.b64encode(open(p,'rb').read()).decode(); RAA={}
FONT=''.join(f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/woff2;base64,{b64(F+f)}) format('woff2')}}" for n,w,f in (('Fredoka','300 700','fredoka-latin-wght-normal.woff2'),('Nunito','200 1000','nunito-latin-wght-normal.woff2'),('Amiri','400','amiri-arabic-400-normal.woff2'),('Amiri','700','amiri-arabic-700-normal.woff2')))
T={'da':{'film':('Sæt en historie på, og sluk skærmen','Stemmen fortæller videre i mørket'),'historier':('26 godnathistorier','Kilden står under hver historie'),'koran':('Hele Koranen','Vers for vers med engelsk oversættelse og noter'),'bon':('Bønnetider, dér hvor I er','Regnet ud på telefonen. Placeringen bliver på den'),'paamind':('Qibla og påmindelser om bøn','I vælger selv, hvilke bønner I vil mindes om'),'leg':('21 rolige spil','Uden tidspres, minuspoint og musik'),'arabisk':('Arabisk fra nul','Bogstaver, vokaler, ord og skrivning'),'duaer':('12 duaer til hverdagen','Arabisk, udtale og betydning')},
 'en':{'film':('Start a story, turn off the screen','The voice carries on in the dark'),'historier':('26 bedtime stories','The source is under every story'),'koran':('The whole Quran','Verse by verse, with translation and notes'),'bon':('Prayer times where you are','Worked out on your phone. Your location stays on it'),'paamind':('Qibla and prayer reminders','You choose which prayers to be reminded of'),'leg':('21 calm games','No time pressure, no minus points, no music'),'arabisk':('Arabic from zero','Letters, vowels, words and writing'),'duaer':('12 duas for every day','Arabic, pronunciation and meaning')},
 'ar':{'film':('شغّلوا قصة وأطفئوا الشاشة','والصوت يكمل الحكاية في الظلام'),'historier':('26 قصة قبل النوم','والمصدر مكتوب تحت كل قصة'),'koran':('القرآن الكريم كاملًا','آية آية، مع التفسير'),'bon':('أوقات الصلاة حيث أنتم','تُحسب على الهاتف، ويبقى موقعكم عليه'),'paamind':('القبلة والتذكير بالصلاة','أنتم تختارون الصلوات التي تُذكَّرون بها'),'leg':('21 لعبة هادئة','بلا ضغط وقت ولا نقاط سالبة ولا موسيقى'),'arabisk':('العربية من الصفر','حروف وحركات وكلمات وكتابة'),'duaer':('12 دعاءً لكل يوم','بالعربية مع النطق والمعنى')}}
# navn: (bredde, højde, skala, rå billeder, skærmens bredde i billedet, top til teksten, overskrift, undertekst, afstand, ramme, hjørne, status)
M={'apple-iphone':(440,956,3,'tlf',330,50,35,17.5,20,9,46,28),'apple-ipad':(1032,1376,2,'ipad',820,64,58,28,30,16,34,0),
   'google-telefon':(360,640,3,'gtlf',290,26,27,14,14,8,38,20),'google-tablet':(720,1280,2,'gtab',640,46,44,22,24,13,28,0)}
RAEK=['film','historier','koran','paamind','leg','bon','arabisk','duaer']
GLOED=['#ffb45a','#5a7bff','#58c9a7','#8f6bff','#ff8f7a','#58b6ff','#ffcf6b','#7ad0b8']
BRED={'da':('Mit Nour','Godnathistorier,<br>Koranen<br>og bønnetider'),'en':('Mit Nour','Bedtime stories,<br>the Quran<br>and prayer times'),'ar':('نور','قصص قبل النوم،<br>والقرآن،<br>وأوقات الصلاة')}
MAPPE={'da':('da','da-DK'),'en':('en-GB','en-GB'),'ar':('ar-SA','ar')} # butikkernes navne på sprogene
LOK={'da':'da-DK','en':'en-GB','ar':'ar-SA'}; f=lambda w,h,d:dict(viewport={'width':w,'height':h},device_scale_factor=d,is_mobile=True,has_touch=True)
FORM={'tlf':f(412,900,3),'gtlf':f(412,700,3),'gtab':f(1032,1700,2),'ipad':f(1032,1290,2)}
KUN=os.environ.get('KUN','historier,film,koran,bon,paamind,leg,arabisk,duaer').split(',') # fx KUN=koran, når kun ét billede er ændret
def gem(png,but,l,navn,maal):
    d=f'{UD}/{but}/{MAPPE[l][but=="google"]}'; os.makedirs(os.path.dirname(f'{d}/{navn}'),exist_ok=True)
    im=Image.open(io.BytesIO(png)).convert('RGB'); assert im.size==maal,(navn,im.size); im.save(f'{d}/{navn}.jpg',quality=92,subsampling=0,optimize=True); print(but,l,navn,flush=True)
def html(l,k,m,i):
    B,H,_,raa,sb,top,h1,h2,af,ra,hj,st=M[m]; im=Image.open(io.BytesIO(RAA[raa,l,k])); forh=im.height/im.width; r=random.Random(i*7+len(m)); ar=l=='ar'
    stj=''.join(f'<i style="left:{r.uniform(0,100):.1f}%;top:{r.uniform(0,100):.1f}%;width:{(d:=r.choice([1,1.4,2])) }px;height:{d}px;opacity:{r.uniform(.25,.9):.2f}"></i>' for _ in range(70))
    tid='20.30' if l=='da' else '20:30'
    status=f'<div class="st"><b>{tid}</b><svg width="{st*.95}" height="{st*.5}" viewBox="0 0 26 13"><rect x=".7" y=".7" width="21.6" height="11.6" rx="3.4" fill="none" stroke="#f6f1e7" stroke-opacity=".55" stroke-width="1.2"/><rect x="2.4" y="2.4" width="15" height="8.2" rx="2" fill="#f6f1e7"/><rect x="23.4" y="4.3" width="1.9" height="4.4" rx="1" fill="#f6f1e7" fill-opacity=".55"/></svg></div>' if st else ''
    return f'''<!doctype html><meta charset=utf-8><style>{FONT}
*{{box-sizing:border-box;margin:0}}body{{width:{B}px;height:{H}px;overflow:hidden;position:relative;color:#f6f1e7;background:radial-gradient(ellipse 90% 46% at 50% 60%,{GLOED[i]}38,transparent 72%),linear-gradient(180deg,#19235a 0%,#0f1740 46%,#090e2a 100%)}}
i{{position:absolute;border-radius:50%;background:#fff}}.t{{position:relative;text-align:center;padding:{top}px {B*.055}px 0}}
h1{{font:600 {h1*(1.18 if ar else 1)}px/{1.25 if ar else 1.1} {'Amiri' if ar else 'Fredoka'},sans-serif;{'font-weight:700;' if ar else ''}text-wrap:balance}}
p{{font:600 {h2*(1.2 if ar else 1)}px/1.35 {'Amiri' if ar else 'Nunito'},sans-serif;{'font-weight:400;' if ar else ''}color:#ffcf6b;margin-top:{h2*.45}px;text-wrap:balance}}
.r{{position:relative;width:{sb+2*ra}px;margin:{af}px auto 0;padding:{ra}px;border-radius:{hj}px;background:#050817;box-shadow:0 0 0 1.5px rgba(255,255,255,.2),0 {B*.05}px {B*.14}px rgba(0,0,0,.55)}}
.s{{border-radius:{hj-ra}px;overflow:hidden;background:#0d1433;width:{sb}px}}.s img{{display:block;width:{sb}px;height:{sb*forh}px}}
.st{{direction:ltr;height:{st}px;display:flex;justify-content:space-between;align-items:center;padding:0 {st*.95}px;font:700 {st*.52}px Nunito}}
</style><body>{stj}<div class=t dir={'rtl' if ar else 'ltr'}><h1>{T[l][k][0]}</h1><p>{T[l][k][1]}</p></div><div class=r><div class=s>{status}<img src="data:image/png;base64,{base64.b64encode(RAA[raa,l,k]).decode()}"></div></div>'''
async def tag(b,sprog,former):
    """De rå skærmbilleder af appen."""
    for form in former:
        for l in sprog:
            c=await b.new_context(locale=LOK[l],timezone_id='Europe/Copenhagen',**FORM[form])
            await c.add_init_script(FORAN+MOCK); p=await c.new_page(); fejl=[]
            p.on('pageerror',lambda e:fejl.append(str(e)))
            async def skud(n): RAA[form,l,n]=await p.screenshot(); print(form,l,n,flush=True)
            async def til(h,v=900): await p.evaluate(f"location.hash='{h}'"); await p.wait_for_timeout(v)
            await p.goto(U); await p.wait_for_timeout(4000); assert await p.evaluate('NOUR_LANG')==l
            await p.add_style_tag(content='.skift{transition:none!important} *{caret-color:transparent!important} #film .fx:focus{outline:none!important;box-shadow:none!important}')
            bred="(innerWidth>700)"
            if 'historier' in KUN:
                await til('historier',2500); await p.evaluate(f"window.scrollTo(0,document.querySelector('#stories .sfilm').getBoundingClientRect().top+scrollY-({bred}?190:150))"); await p.wait_for_timeout(2500); await skud('historier')
            if 'film' in KUN:
                await til('historier',800); await p.evaluate("openFilm(2)"); await p.wait_for_function("document.querySelector('#film .fcap').innerText.length>5",timeout=60000)
                for i in range(6): await p.evaluate("document.querySelector('#film .fnx').click()"); await p.wait_for_timeout(900)
                await p.wait_for_timeout(3500); await p.evaluate("document.querySelector('#film .fpl').click()"); await p.wait_for_timeout(1200); await skud('film')
                await p.evaluate("document.querySelector('#film .fx').click()"); await p.wait_for_timeout(700)
            if 'koran' in KUN:
                await til('koran',2500); await p.evaluate("openSurah(1)"); await p.wait_for_timeout(3000)
                await p.evaluate("(()=>{let e=document.querySelector('#ayat .ayah');while(e&&!(e.scrollHeight>e.clientHeight+20&&/auto|scroll/.test(getComputedStyle(e).overflowY)))e=e.parentElement;const a=document.querySelector('#ayat .ayah').getBoundingClientRect();(e||document.scrollingElement).scrollBy(0,a.top-(innerWidth>700?250:78));document.activeElement&&document.activeElement.blur()})()"); await p.wait_for_timeout(700); await skud('koran')
                await p.evaluate("document.querySelector('#mod .x')&&document.querySelector('#mod .x').click()"); await p.wait_for_timeout(500)
            if 'bon' in KUN: await til('bon',1800); await skud('bon')
            if 'paamind' in KUN:
                await til('bon',1200); await p.locator('#budk').scroll_into_view_if_needed()
                for i in (0,3): await p.locator('.budb').nth(i).click(); await p.wait_for_timeout(350)
                await p.evaluate(f"window.scrollTo(0,document.querySelector('#budk').getBoundingClientRect().bottom+scrollY-innerHeight+({bred}?40:110))"); await p.wait_for_timeout(900); await skud('paamind')
            for n,v in (('leg',2500),('arabisk',2000),('duaer',1500)):
                if n in KUN: await til(n,v); await skud(n)
            print(form,l,'fejl',fejl[:3],flush=True); await c.close()
async def saml(b,sprog,m):
    """Skærmbilledet i en ramme med overskrift."""
    B,H,d,raa=M[m][:4]; c=await b.new_context(viewport={'width':B,'height':H},device_scale_factor=d); p=await c.new_page(); but,form=m.split('-')
    for l in sprog:
        n=0
        for i,k in enumerate(RAEK):
            if k=='bon' and raa in('ipad','gtab'): continue # på tablet er tider, Qibla og påmindelser på samme side
            n+=1
            if k not in KUN: continue
            await p.set_content(html(l,k,m,i)); await p.evaluate('document.fonts.ready'); await p.wait_for_timeout(120)
            assert await p.evaluate("document.querySelector('.r').getBoundingClientRect().top>document.querySelector('.t').getBoundingClientRect().bottom-1"),(l,k)
            gem(await p.screenshot(),but,l,f'{form}/{n}-{k}',(B*d,H*d))
    await c.close()
async def bred(b,sprog):
    """Det brede billede øverst i Google Play."""
    c=await b.new_context(locale='da-DK',timezone_id='Europe/Copenhagen',viewport={'width':1024,'height':500},device_scale_factor=2)
    await c.add_init_script(FORAN+MOCK); p=await c.new_page(); await p.goto(U); await p.wait_for_timeout(4000)
    await p.evaluate("location.hash='historier'"); await p.wait_for_timeout(1500); await p.evaluate("openFilm(2)"); await p.wait_for_function("document.querySelector('#film .fcap').innerText.length>5",timeout=60000)
    for i in range(6): await p.evaluate("document.querySelector('#film .fnx').click()"); await p.wait_for_timeout(900)
    await p.wait_for_timeout(3500); await p.evaluate("document.querySelector('#film .fpl').click()"); await p.wait_for_timeout(800)
    await p.add_style_tag(content='#film *{visibility:hidden!important} #film canvas{visibility:visible!important} #film::before,#film::after,#film *::before,#film *::after{display:none!important}')
    await p.wait_for_timeout(500); raa=base64.b64encode(await p.screenshot()).decode(); await c.close()
    c=await b.new_context(viewport={'width':1024,'height':500}); p=await c.new_page()
    for l in sprog:
        n,u=BRED[l]; ar=l=='ar'
        await p.set_content(f'''<!doctype html><meta charset=utf-8><style>{FONT}*{{box-sizing:border-box;margin:0}}body{{width:1024px;height:500px;overflow:hidden;position:relative;background:#0f1740;color:#f6f1e7}}
.b{{position:absolute;inset:0;background:url(data:image/png;base64,{raa}) 300px 0/1024px 500px no-repeat;{'transform:scaleX(-1)' if ar else ''}}}
.g{{position:absolute;inset:0;background:linear-gradient(to {'left' if ar else 'right'},#0d1438 0%,#0d1438 29.5%,#0d143870 38%,#0d143800 50%)}}
.t{{position:absolute;top:0;bottom:0;{'right' if ar else 'left'}:64px;width:470px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:14px}}
.t img{{width:92px;height:92px;border-radius:21px;box-shadow:0 10px 30px #0008}}
h1{{font:{'700 92px/1.05 Amiri' if ar else '600 78px/1 Fredoka'}}}p{{font:{'400 40px/1.35 Amiri' if ar else '700 31px/1.28 Nunito'};color:#ffcf6b}}</style><div class=b></div><div class=g></div><div class=t dir={'rtl' if ar else 'ltr'}><img src="data:image/png;base64,{b64(ROD+'/butik/ikon/ikon-1024.png')}"><h1>{n}</h1><p>{u}</p></div>''')
        await p.evaluate('document.fonts.ready'); await p.wait_for_timeout(300); gem(await p.screenshot(),'google',l,'bred',(1024,500))
    await c.close()
async def main(sprog,former):
    s=subprocess.Popen(['node',f'{HER}/server.mjs',f'{ROD}/www',str(PORT)])
    try:
        async with async_playwright() as pw:
            b=await pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
            for m in former:
                if m=='bred': await bred(b,sprog); continue
                await tag(b,sprog,[M[m][3]]); await saml(b,sprog,m)
            await b.close()
    finally: s.kill()
if __name__=='__main__': asyncio.run(main((sys.argv[1] if len(sys.argv)>1 else 'da,en,ar').split(','),(sys.argv[2] if len(sys.argv)>2 else 'apple-iphone,apple-ipad,google-telefon,google-tablet,bred').split(',')))
