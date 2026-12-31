# anden prøve: rigtige tryk på skærmen (AXe) i Apples iPhone-simulator. Hvilke hændelser får siden, og sker der det rigtige?
import json,sys,time,os,subprocess
from selenium import webdriver
from selenium.webdriver.common.by import By
UDID,UD=sys.argv[1],sys.argv[2]; os.makedirs(UD,exist_ok=True); HAR_AXE=subprocess.run(['which','axe'],capture_output=True).returncode==0
o=webdriver.SafariOptions()
for k,v in {'platformName':'iOS','safari:useSimulator':True,'safari:deviceUDID':UDID}.items(): o.set_capability(k,v)
for n in range(4):
    try: d=webdriver.Safari(options=o); break
    except Exception as e: print('starter ikke endnu',n,str(e)[:300],flush=True); time.sleep(20)
else: sys.exit('Safari startede ikke')
c=d.capabilities; print('SAFARI',c.get('safari:platformVersion'),c.get('safari:deviceName'),'axe',HAR_AXE,flush=True); d.set_page_load_timeout(90); d.set_script_timeout(40)
def skud(n):
    p=f'{UD}/{n}.png'
    try: subprocess.run(['xcrun','simctl','io',UDID,'screenshot',p],capture_output=True,timeout=40); subprocess.run(['sips','-Z','900','-s','format','jpeg','-s','formatOptions','55',p,'--out',p[:-4]+'.jpg'],capture_output=True); os.remove(p)
    except Exception as e: print('intet billede',n,str(e)[:100],flush=True)
LOG="window.__h=[];['touchstart','touchend','pointerdown','pointerup','mousedown','click','focusin','input','keydown','submit'].forEach(t=>addEventListener(t,e=>__h.push(t+'>'+(e.target.tagName||'')+(e.target.id?'#'+e.target.id:'')+(typeof e.target.className==='string'&&e.target.className?'.'+e.target.className.split(' ')[0]:'')),true))"
def h(): return d.execute_script("const x=(window.__h||[]).splice(0);return x.slice(0,24)")
def axe(*a):
    r=subprocess.run(['axe',*a,'--udid',UDID],capture_output=True,text=True,timeout=60); return (r.stdout+r.stderr).strip()[-160:]
# hvor ligger siden på skærmen? tryk et kendt sted, og se, hvor det rammer
def kalibrer():
    d.get('http://127.0.0.1:8126/404.html'); time.sleep(1.5); d.execute_script("document.body.innerHTML='<div style=\"height:100vh\"></div>';window.__p=null;addEventListener('pointerdown',e=>{__p=[e.clientX,e.clientY]},true)")
    print('AXE tryk 200,400:',axe('tap','-x','200','-y','400'),flush=True); time.sleep(1); p=d.execute_script('return window.__p'); print('RAMTE',p,'visualViewport',d.execute_script('return [innerWidth,innerHeight,visualViewport.scale,screen.width,screen.height]'),flush=True)
    return (200-p[0],400-p[1]) if p else None
FORSK=None
if HAR_AXE:
    try: FORSK=kalibrer()
    except Exception as e: print('AXE',str(e)[:200],flush=True)
print('FORSKYDNING',FORSK,flush=True)
def midt(sel): return d.execute_script("const e=document.querySelector(arguments[0]);if(!e)return null;const r=e.getBoundingClientRect(),v=visualViewport;return [(r.left+r.width/2-v.offsetLeft)*v.scale,(r.top+r.height/2-v.offsetTop)*v.scale]",sel)
def tryk(sel):
    if FORSK is None: d.find_element(By.CSS_SELECTOR,sel).click(); return 'selenium'
    p=midt(sel); axe('tap','-x',str(round(p[0]+FORSK[0])),'-y',str(round(p[1]+FORSK[1]))); return f'{p}'
def proev(navn,f):
    try: f()
    except Exception as e: print(navn,'STOP',str(e).split('\n')[0][:200],flush=True)
for navn,port in (('foer',8101),('nu',8126)):
    B=f'http://127.0.0.1:{port}'; d.get(B+'/404.html'); d.execute_script("try{localStorage.setItem('wasla-consent','no')}catch(e){}")
    for s in ('gourmet','sneaker','parfume'):
        def vare():
            d.get(B+f'/skabeloner/{s}.html'); time.sleep(1.8); d.execute_script(LOG); d.execute_script("document.querySelector('.dprod').scrollIntoView({block:'center'})"); time.sleep(.6); h()
            tryk('.dprod'); time.sleep(1.4); a=d.execute_script("return document.querySelectorAll('.dsheet').length"); e1=h()
            if not a: d.execute_script("document.querySelector('.dprod').click()"); time.sleep(1); h()
            p=tryk('.dsheet .dx'); time.sleep(1.5); b=d.execute_script("return document.querySelectorAll('.dsheet').length"); print(navn,s,'åbnet med tryk:',a,'vinduer efter tryk på krydset:',b,p,json.dumps(h()),'| åbning:',json.dumps(e1[:8]),flush=True)
            if s=='gourmet': skud(navn+'-kryds-efter')
        proev(navn+' '+s,vare)
    def prisfelt():
        d.get(B+'/skabeloner/husmodel.html'); time.sleep(1.8); d.execute_script(LOG); d.execute_script("document.querySelector('#dhp').scrollIntoView({block:'center'})"); time.sleep(.6); f=d.execute_script('return visualViewport.scale'); tryk('#dhp'); time.sleep(2); print(navn,'husmodel zoom før/efter tryk i feltet:',f,d.execute_script('return visualViewport.scale'),json.dumps(h()),flush=True); skud(navn+'-felt')
    proev(navn+' felt',prisfelt)
    def chat():
        d.get(B+'/'); time.sleep(2); d.execute_script(LOG); d.execute_script("window.WaslaLead={send:()=>Promise.resolve({confirmed:true})}"); tryk('#wc-b'); time.sleep(1.5); aaben=d.execute_script("return document.getElementById('wc').classList.contains('on')"); h()
        if not aaben: d.execute_script("document.getElementById('wc-b').click()"); time.sleep(1)
        tryk('#wc form.in input'); time.sleep(1.8); z=d.execute_script('return visualViewport.scale'); skud(navn+'-chat-tastatur')
        if FORSK is not None: ud=axe('type','Kan I styre vores Facebook?')
        else: d.find_element(By.CSS_SELECTOR,'#wc form.in input').send_keys('Kan I styre vores Facebook?'); ud='selenium'
        time.sleep(1.5); v=d.execute_script("return document.querySelector('#wc form.in input').value"); print(navn,'chat åbnet med tryk:',aaben,'zoom',z,'skrevet:',repr(v),ud,json.dumps(h()[:14]),flush=True)
        if not v: d.execute_script("document.querySelector('#wc form.in input').value='Kan I styre vores Facebook?'")
        tryk('#wc form.in button'); time.sleep(2.2); skud(navn+'-chat-svar'); print(navn,'chat svar:',d.execute_script("return [...document.querySelectorAll('#wc .m')].map(e=>e.className+': '+e.innerText.slice(0,170))"),json.dumps(h()),flush=True)
        r=d.execute_script("const i=document.querySelector('#wc form.in').getBoundingClientRect(),v=visualViewport;return [Math.round(i.bottom),Math.round(v.height+v.offsetTop),innerHeight]"); print(navn,'feltets bund / synlig højde / vindue:',r,flush=True)
    proev(navn+' chat',chat)
    def qr():
        d.get(B+'/qr-menu/'); time.sleep(2.2); d.execute_script(LOG); f=d.execute_script("const e=[...document.querySelectorAll('input[type=text],input:not([type])')].find(e=>e.getClientRects().length);if(!e)return null;e.scrollIntoView({block:'center'});e.setAttribute('data-proeve','1');return e.id||e.name||e.className"); time.sleep(.8); tryk('[data-proeve]'); time.sleep(1.6); ud=axe('type','Cafe Test') if FORSK is not None else ''; time.sleep(1.2); print(navn,'qr-felt',f,'zoom',d.execute_script('return visualViewport.scale'),'værdi',repr(d.execute_script("return document.querySelector('[data-proeve]').value")),json.dumps(h()[:10]),flush=True); skud(navn+'-qr-felt')
    proev(navn+' qr',qr)
d.quit()
