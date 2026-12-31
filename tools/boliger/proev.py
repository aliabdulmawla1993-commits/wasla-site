"""Prøver boligsiderne som køber. Kør en server i roden på port 8080 først. Argument: base-adresse."""
import sys,re
from playwright.sync_api import sync_playwright
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8080';ok=0;fejl=[]
def tj(n,v):
    global ok
    if v:ok+=1
    else:fejl.append(n);print('FEJL',n)
IDS=['vesterlys','boegevej','villa-solhav','hus-07','eksempelvej-11','eksempelvej-27','eksempelvej-7','eksempelvej-19']
def ind(pg,S='http'):
    pg.on('pageerror',lambda e:fejl.append('js '+str(e)[:200]) or print('JS',str(e)[:300]))
    pg.on('response',lambda r:r.status>=400 and BASE in r.url and (fejl.append(f'{r.status} {r.url}') or print(r.status,r.url)))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    links=set()
    for navn,vp,mob in(('pc',(1280,800),0),('mobil',(390,844),1),('lille',(320,640),1)):
        c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=bool(mob),is_mobile=bool(mob),reduced_motion='reduce',accept_downloads=True);c.grant_permissions(['clipboard-read','clipboard-write'],origin=BASE)
        pg=c.new_page();ind(pg)
        pg.goto(BASE+'/skabeloner/husmodel.html');pg.wait_for_selector('#boligliste .b-k');n=lambda:pg.locator('#boligliste .b-k').count()
        tj(navn+' otte boliger',n()==8);pg.click('#btype [data-t=Lejlighed]');tj(navn+' lejligheder',n()==3);pg.click('#btype [data-t=Alle]');pg.select_option('#bpris','3000000');tj(navn+' op til 3 mio',n()==2);pg.select_option('#bpris','0');pg.select_option('#bvaer','5');tj(navn+' 5 vær',n()==3);pg.select_option('#bvaer','0')
        pg.select_option('#bsort','op');tj(navn+' billigst',pg.locator('#boligliste h3').first.inner_text().startswith('Eksempelvej 7'));pg.locator('#boligliste .b-hj2').first.click();pg.click('#bfav');tj(navn+' favorit',n()==1);pg.click('#bfav')
        tj(navn+' liste bred',pg.evaluate('document.documentElement.scrollWidth<=innerWidth'));links|=set(pg.eval_on_selector_all('a[href]','l=>l.map(a=>a.href)'))
        for i in IDS:
            T=f'{navn} {i} ';pg.goto(f'{BASE}/boliger/{i}/');pg.wait_for_selector('#lign .b-k');links|=set(pg.eval_on_selector_all('a[href]','l=>l.map(a=>a.href)'))
            pg.wait_for_selector('#dbook .btn')
            tj(T+'bred',pg.evaluate('document.documentElement.scrollWidth<=innerWidth'));tj(T+'billeder',pg.evaluate("[...document.images].filter(i=>i.getAttribute('src')&&i.loading!=='lazy').every(i=>i.complete&&i.naturalWidth)"))
            f=pg.inner_text('#stor em');pg.locator('#tommel button').nth(1).click();tj(T+'galleri',pg.inner_text('#stor em')!=f);pg.click('#stor');tj(T+'stort billede',pg.is_visible('#lys img'));a=pg.inner_text('#lys p');pg.click('#lys .n');tj(T+'næste',pg.inner_text('#lys p')!=a);pg.click('#lys .l');tj(T+'lukket',not pg.is_visible('#lys img'))
            pg.click('#gem');tj(T+'gem','Gemt' in pg.inner_text('#gem') or i=='eksempelvej-7');pg.click('#gem')
            if not mob:pg.click('#del');pg.wait_for_timeout(100);tj(T+'del',pg.evaluate('navigator.clipboard.readText()').endswith(f'/boliger/{i}/'))
            m=pg.inner_text('#ssum');pg.evaluate("()=>{const r=document.getElementById('rud');r.value=60;r.dispatchEvent(new Event('input',{bubbles:true}))}");tj(T+'regn',pg.inner_text('#ssum')!=m)
            pg.locator('#dbook .dnext').click();pg.locator('#dbook .dt button:not([disabled])').first.click();pg.locator('#dbook .dnext').click();pg.fill('#dbn','Test');pg.fill('#dbp','12345678');pg.locator('#dbf .btn').click();tj(T+'booket','Du er booket' in pg.inner_text('#dbook'))
            with pg.expect_download() as d:pg.click('#dics')
            x=open(d.value.path(),encoding='utf8').read();tj(T+'kalender','BEGIN:VEVENT' in x)
            if pg.locator('#tredim').count():
                r=pg.locator('.b-ark:not([hidden]) .p-rum');tj(T+'rum',r.count()>=4);pg.click('#start3d');pg.wait_for_selector('#tredim.klar',timeout=120000);tj(T+'vej ind',pg.evaluate('A3.et.every((q,i)=>q.E.rum.every(r=>A3.vejInd[i][r[0]]&&A3.vejInd[i][r[0]].d>30))'));tj(T+'3D oppefra',pg.evaluate("A3.til==='hus'"));pg.wait_for_function('!A3.tagPaa',timeout=30000);pg.click('#tagk');tj(T+'tag på',pg.evaluate('A3.tagPaa'));pg.click('#tagk');tj(T+'tag af',not pg.evaluate('A3.tagPaa'))
                pg.click('#vaerk');pg.evaluate("()=>{const r=document.getElementById('solur');r.value=12;r.dispatchEvent(new Event('input'))}");tj(T+'sol',pg.inner_text('#solkl')=='kl. 12.00' and pg.evaluate('A3.lys')==0);pg.evaluate("()=>{const r=document.getElementById('solur');r.value=22;r.dispatchEvent(new Event('input'))}");tj(T+'sol nede',pg.evaluate('A3.lys')==1);pg.click('#solm [data-m="2"]');tj(T+'december',pg.locator('#solm [data-m="2"]').get_attribute('aria-pressed')=='true')
                pb=pg.locator('#panel').bounding_box();tb=pg.locator('#tredim').bounding_box();tj(T+'panel inde',pb['x']>=tb['x']-1 and pb['x']+pb['width']<=tb['x']+tb['width']+1 and pb['y']>=tb['y'])
                pg.click('.b-fan [data-p=farver]');pg.locator('#fvaeg button').nth(2).click();pg.locator('#fgulv button').nth(1).click();tj(T+'farver',pg.locator('#fvaeg button').nth(2).get_attribute('aria-pressed')=='true')
                pg.click('.b-fan [data-p=moebel]');pg.fill('#mb','5');pg.click('#mind');tj(T+'mål afvist','30 til 400' in pg.inner_text('#msvar'));pg.click('#tomt');pg.fill('#mb','160');pg.fill('#md','80');pg.click('#mind');tj(T+'eget møbel',pg.inner_text('#msvar').startswith('Ja, møblet passer på gulvet ') and ('vejen ind er' in pg.inner_text('#msvar') or 'på tegningen. Mål selv højde' in pg.inner_text('#msvar')));pg.click('#tomt');pg.click('#mind') if mob else None;pg.fill('#mb','400');pg.fill('#md','300');pg.click('#mind');nej=pg.inner_text('#msvar');tj(T+'for stort',nej.startswith('Nej'));pg.click('#pluk');pg.click('#nulst');tj(T+'panel lukket',not pg.is_visible('#panel'));pg.click('#tilst [data-t=hus]');pg.click('#aften') if pg.evaluate('A3.lys') else None
                pg.click('#turen');pg.wait_for_function("document.getElementById('skiltet').classList.contains('paa')",timeout=40000);tj(T+'rundvisning',pg.evaluate("A3.til==='gaa'"));pg.click('#turen');tj(T+'tur stoppet',pg.inner_text('#turen')=='Vis mig rundt');pg.click('#tilst [data-t=hus]')
                for q in range(pg.evaluate('A3.et.length')):
                    if q:pg.click(f'#etg [data-e="{q}"]')
                    for ru in pg.evaluate(f"A3.et[{q}].E.rum.map(r=>r[0])"):tj(T+f'nå {q}{ru}',pg.evaluate(f'A3.kanNaa("{ru}")'))
                ru=pg.locator('.b-ark:not([hidden]) .p-rum').last;rn=ru.get_attribute('data-r');ru.evaluate("e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true}))");pg.wait_for_timeout(1500);tj(T+'gå ind '+rn,pg.evaluate("A3.til==='gaa'") and pg.is_visible('#rumnu'))
                bx=pg.locator('#tre canvas').bounding_box();v=pg.evaluate('A3.pos')
                pg.mouse.move(bx['x']+150,bx['y']+200);pg.mouse.down();pg.mouse.move(bx['x']+230,bx['y']+200,steps=4);pg.mouse.up();tj(T+'kig',abs(pg.evaluate('A3.pos.y')-v['y'])>.05)
                pg.focus('#tre canvas');g=pg.evaluate('A3.pos');fl=0
                for k in('ArrowUp','ArrowDown'):
                    pg.keyboard.down(k);pg.wait_for_timeout(900);pg.keyboard.up(k);n2=pg.evaluate('A3.pos');fl=max(fl,abs(n2['x']-g['x'])+abs(n2['z']-g['z']))
                tj(T+'gå med taster',fl>.05)
                pg.click('#aften');tj(T+'aften',pg.evaluate('A3.lys')==1);pg.click('#aften')
                pg.click('#tilst [data-t=flyt]');pg.wait_for_timeout(300)
                fd=pg.evaluate("""()=>{const A=A3,b=A.canvas.getBoundingClientRect();A.tegn();A.cam.updateMatrixWorld();for(const g of A.et[A.etage].mob.children){if(!/seng|sofa|spisebord|kommode/.test(g.userData.t))continue;const v=g.position.clone();v.y+=A.etage*2.85+.45;v.project(A.cam);return[b.left+(v.x+1)/2*b.width,b.top+(1-v.y)/2*b.height,g.userData.n,g.position.x,g.position.z]}}""")
                pg.mouse.move(fd[0],fd[1]);pg.mouse.down();pg.mouse.move(fd[0]+30,fd[1]-25,steps=5);pg.mouse.up();tj(T+'flyt møbel',pg.evaluate(f"(()=>{{const g=A3.et[A3.etage].mob.children.some(g=>g.position.x!==g.userData.x0||g.position.z!==g.userData.z0);return g}})()"));tj(T+'gemt',bool(pg.evaluate(f"localStorage.getItem('atrium_{i}')")))
                pg.click('#drej');pg.click('#nulst');tj(T+'sæt tilbage',pg.evaluate("A3.et.every(q=>q.mob.children.every(g=>g.position.x===g.userData.x0&&g.rotation.y===g.userData.r0))"))
                pg.click('#fuld');tj(T+'fuld',pg.locator('#tredim').bounding_box()['height']>=vp[1]-2);pg.keyboard.press('Escape');tj(T+'luk fuld',pg.locator('#tredim.fuld').count()==0)
                ov=pg.evaluate("""()=>{const k=[...document.querySelectorAll('#tredim .b-lin button')].filter(q=>q.offsetParent).map(q=>q.getBoundingClientRect()),b=document.getElementById('tredim').getBoundingClientRect();return k.some(r=>r.left<b.left-1||r.right>b.right+1)}""");tj(T+'knapper inde',not ov)
            if pg.locator('#oplev').count():
                if not pg.locator('#oplev iframe').count():pg.click('#oplev .b-start')
                pg.wait_for_selector('#oplev iframe');fr=pg.locator('#oplev iframe').element_handle().content_frame();fr.wait_for_load_state();tj(T+'live',len(fr.title())>3)
            if i=='vesterlys':
                R=pg.locator('#taarnliste tr');tj(T+'8 ledige',R.count()==8);pg.click('#tflere');tj(T+'24 ledige',R.count()==24);pg.click('#tstat [data-s=alle]');pg.click('#tflere');tj(T+'43',R.count()==43);pg.select_option('#tvaer','2');tj(T+'2 vær','14 af 43' in pg.inner_text('#tantal'));pg.select_option('#tvaer','0');pg.click('#tstat [data-s=l]')
                pg.locator('[data-ind="9-tv"]').click() if pg.locator('[data-ind="9-tv"]').count() else pg.locator('[data-ind]').first.click();pg.wait_for_timeout(600);tj(T+'gå ind i tårnet','#b=' in pg.locator('#oplev iframe').get_attribute('src'))
        c.close()
    pg=b.new_page();ind(pg);pg.goto(BASE+'/cases/maegler.html');links|=set(pg.eval_on_selector_all('a[href]','l=>l.map(a=>a.href)'));tj('mægler 7 kort',pg.locator('.bol a').count()==7)
    if pg.locator('#live button').count():pg.locator('#live').scroll_into_view_if_needed()
    pg.wait_for_selector('#live iframe',timeout=20000);tj('tårn på mæglersiden',True)
    for u in sorted(links):
        if not u.startswith((BASE,'https://wasla.dk')):continue
        q=u.replace('https://wasla.dk',BASE);r=pg.request.get(q.split('#')[0]);tj('link '+q,r.status==200)
        if '#' in q and r.status==200 and '=' not in q and q.split('#')[1] not in('','3d','top','kontakt') :tj('mål '+q,f'id="{q.split("#")[1]}"' in r.text())
print(ok,'i orden,',len(fejl),'fejl');print('\n'.join(fejl))
