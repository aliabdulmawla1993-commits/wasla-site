"""Siden /gennemlaes/ i motorerne fra iPhone, Android og Firefox: læs, ret, gem, genindlæs og send.  python3 gennemtest.py <port>. Grenen står i .github/workflows/gennemtest.yml""" 
import sys,json
from playwright.sync_api import sync_playwright
U=f'http://localhost:{sys.argv[1]}/gennemlaes/';ok=0;ned=[]
def P(n,b,x=''):
    global ok
    if b:ok+=1;print('  ok ',n)
    else:ned.append(n);print('FEJL ',n,str(x)[:300])
with sync_playwright() as p:
    for navn,motor,ud in [('iPhone 13 (WebKit)','webkit','iPhone 13'),('iPhone SE (WebKit)','webkit','iPhone SE'),('Android (Chrome)','chromium','Pixel 7'),('Firefox','firefox',None)]:
        b=getattr(p,motor).launch();c=b.new_context(**(p.devices[ud] if ud else {'viewport':{'width':390,'height':740}}))
        for l in ['da','ar']:
            g=c.new_page();fejl=[];g.on('pageerror',lambda e:fejl.append(str(e)));sendt=[];svar=[500]
            def tag(r):
                sendt.append(json.loads(r.request.post_data));k=svar[0];r.fulfill(status=k,content_type='application/json',body='{"ok":%s}'%('true' if k==200 else 'false'))
            g.route('**/svar.php',tag);N=f'{navn} {l}: ';tryk=lambda s:(g.tap(s) if ud else g.click(s))
            g.goto(U+'?sprog='+l);g.wait_for_selector('.li button',state='attached',timeout=20000)
            ant=g.evaluate("fetch('da.json').then(r=>r.json()).then(j=>j.dele.reduce((a,d)=>a+d[1].length,0))")
            P(N+f'{ant} tekster, rigtig retning og bredde',ant>100 and g.evaluate("[document.querySelectorAll('.li button').length,document.documentElement.dir,document.documentElement.scrollWidth<=innerWidth]")==[ant,'rtl' if l=='ar' else 'ltr',True],g.evaluate("[document.querySelectorAll('.li button').length,document.documentElement.dir,document.documentElement.scrollWidth,innerWidth]"))
            tryk('#m>.b');g.wait_for_selector('.p[data-n="1"]');foerste=g.evaluate('location.hash');tryk('#bar .b:last-child');g.wait_for_function('h=>location.hash!==h',arg=foerste);anden=g.evaluate('location.hash')
            tryk('.p[data-n="1"]');g.wait_for_selector('.ret textarea');P(N+'feltet får fokus',g.evaluate("document.activeElement.tagName")=='TEXTAREA');g.keyboard.type('Ny tekst. Bukhari 1.');g.wait_for_timeout(150)
            P(N+'knapperne kan ses og er på én linje',g.evaluate("[...document.querySelectorAll('#bar .b')].every(b=>{const r=b.getBoundingClientRect();return r.bottom<=innerHeight+1&&r.right<=innerWidth&&r.left>=0&&r.height<60})"))
            tryk('#bar .b:last-child');g.wait_for_function('h=>location.hash!==h',arg=anden);g.go_back();g.wait_for_function('h=>location.hash===h',arg=anden);P(N+'tilbage viser rettelsen',g.input_value('.ret textarea')=='Ny tekst. Bukhari 1.')
            tryk('.til');g.wait_for_selector('.af');g.reload();g.wait_for_selector('.li button',state='attached');P(N+'husket efter genindlæsning',g.evaluate("[document.querySelectorAll('.li .ok').length,document.querySelectorAll('.li .re').length]")==[1,1])
            tryk('#bar .b');g.wait_for_selector('.in input');P(N+'uden navn spørges der ikke, om det må stå på siden',not g.is_visible('.in .vi'));g.fill('.in input[type=text]','Prøve');P(N+'med navn spørges der, uden svar på forhånd',g.is_visible('.in .vi') and not g.is_checked('.in .vi input'));tryk('.in button[type=submit]');g.wait_for_selector('.be.fe',timeout=8000);P(N+'fejl fra serveren: intet går tabt',g.is_enabled('.in button[type=submit]') and g.input_value('.in input[type=text]')=='Prøve')
            svar[0]=200;tryk('.in button[type=submit]');g.wait_for_selector('.in input',state='detached',timeout=8000);s=sendt[-1];P(N+'sendt',len(sendt)==2 and s['l']==l and s['navn']=='Prøve' and s['vis'] is False and len(s['ok'])==1 and len(s['ret'])==1 and s['ret'][0]['r']=='Ny tekst. Bukhari 1.' and s['ret'][0]['u'],s)
            g.evaluate("location.hash=''");g.wait_for_selector('.af');P(N+'intet nyt at sende bagefter',g.evaluate("document.querySelector('#bar').hidden"));P(N+'ingen fejl i koden',not fejl,fejl);g.close()
        b.close()
print('OK',ok,'FEJL',len(ned),ned);sys.exit(1 if ned else 0)

# 1.1.2027: prøvet på den samlede udgave med det niende spil og ramadankalenderen

# 1.1.2027 kl. 11.30: igen efter rettelserne på arabisk
# nour-klar 1.1 kl. 20

# 2.1.2027: med ramadankalenderen uden de fire nye historier
