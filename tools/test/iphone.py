# prøver siden i Safari i Apples iPhone-simulator: udgaven på main (8101) mod udgaven på grenen (8126)
import json,sys,time,os,subprocess
from selenium import webdriver
from selenium.webdriver.common.by import By
UDID,UD=sys.argv[1],sys.argv[2]; os.makedirs(UD,exist_ok=True)
o=webdriver.SafariOptions()
for k,v in {'platformName':'iOS','safari:useSimulator':True,'safari:deviceUDID':UDID}.items(): o.set_capability(k,v)
for n in range(4):
    try: d=webdriver.Safari(options=o); break
    except Exception as e: print('starter ikke endnu',n,str(e)[:300],flush=True); time.sleep(20)
else: sys.exit('Safari startede ikke')
c=d.capabilities; print('SAFARI',c.get('browserVersion'),c.get('safari:platformVersion'),c.get('safari:deviceName'),flush=True); d.set_page_load_timeout(90); d.set_script_timeout(40)
def skud(n):
    p=f'{UD}/{n}.png'
    try: d.save_screenshot(p); subprocess.run(['sips','-Z','900','-s','format','jpeg','-s','formatOptions','55',p,'--out',p[:-4]+'.jpg'],capture_output=True); os.remove(p)
    except Exception as e: print('intet billede',n,str(e)[:100],flush=True)
SIDER=['/','/en/','/ar/','/some.html','/qr-menu/','/qr-menu/?l=ar','/menu/','/hjemmeside-til-restaurant/','/cases/']+sorted('/skabeloner/'+f for f in os.listdir('skabeloner') if f.endswith('.html') and '-' not in f.replace('studie-2','studie2'))
MAAL='''const vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&c.display!=='none'};
const smaa=[...document.querySelectorAll('input,select,textarea')].filter(e=>vis(e)&&!/checkbox|radio|range|color|button|submit|file|hidden/.test(e.type)&&parseFloat(getComputedStyle(e).fontSize)<16).map(e=>(e.id||e.name||e.tagName)+' '+getComputedStyle(e).fontSize).slice(0,4);
const ud=[...document.querySelectorAll('.dtrackf .btn,.dtrackf button')].filter(vis).map(e=>Math.round(e.getBoundingClientRect().right-e.closest('.dtrackf').parentElement.getBoundingClientRect().right)).filter(x=>x>0);
const tlf=[]; const w=document.createTreeWalker(document.body,4); let n; while(n=w.nextNode()){const i=n.textContent.indexOf('60 48 44 70'); if(i<0||!n.parentElement||!vis(n.parentElement))continue; const x=(a,b)=>{const r=document.createRange();r.setStart(n,a);r.setEnd(n,b);return r.getBoundingClientRect()}; const a=x(i,i+2),b=x(i+9,i+11); if(Math.abs(a.top-b.top)<8) tlf.push(a.left<b.left?'ok':'BAGVENDT')}
return {bred:document.documentElement.scrollWidth-innerWidth,smaa,ud,tlf,varer:document.querySelectorAll('.dprod').length,felt:!!document.querySelector('#dhp'),fejl:(window.__fejl||[]).slice(0,2)}'''
R={}
for navn,port in (('foer',8101),('nu',8126)):
    B=f'http://127.0.0.1:{port}'; d.get(B+'/404.html'); d.execute_script("try{localStorage.setItem('wasla-consent','no')}catch(e){}")
    for s in SIDER:
        x={}
        try:
            d.get(B+s); time.sleep(1.2); d.execute_script('window.scrollTo(0,document.body.scrollHeight/2)'); time.sleep(.4); x=d.execute_script(MAAL)
            if x['varer']:
                d.execute_script("const e=document.querySelector('.dprod');e.scrollIntoView({block:'center'});e.click()"); time.sleep(1.1)
                x['kryds']=d.execute_script("const e=document.querySelector('.dsheet .dx');if(!e)return 'intet vindue';const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return h===e||e.contains(h)?'frit':'DÆKKET af '+(h?h.tagName+'.'+h.className:'intet')")
                if s in ('/skabeloner/gourmet.html','/skabeloner/smykker.html','/skabeloner/ur.html'): skud(navn+'-vare-'+s.split('/')[-1][:-5])
                try: d.find_element(By.CSS_SELECTOR,'.dsheet .dx').click(); time.sleep(.6); x['lukket']=d.execute_script("return !document.querySelector('.dsheet')")
                except Exception as e: x['lukket']='kunne ikke trykkes: '+str(e).split('\n')[0][:90]; d.execute_script("document.querySelectorAll('.dsheet').forEach(e=>e.remove())")
            if x['felt']:
                try:
                    e=d.find_element(By.CSS_SELECTOR,'#dhp'); d.execute_script("arguments[0].scrollIntoView({block:'center'})",e); time.sleep(.4); f=d.execute_script('return visualViewport.scale'); e.click(); time.sleep(1.4); x['zoom']=[round(f,2),round(d.execute_script('return visualViewport.scale'),2)]
                except Exception as e: x['zoom']=str(e).split('\n')[0][:90]
        except Exception as e: x['stop']=str(e).split('\n')[0][:160]
        R[navn+' '+s]=x; print(navn,s,json.dumps(x,ensure_ascii=False),flush=True)
    for s,n in (('/ar/','ar'),('/qr-menu/?l=ar','qr-ar'),('/qr-menu/','qr')):
        d.get(B+s); time.sleep(1.5); d.execute_script("const w=document.createTreeWalker(document.body,4);let n,e;while(n=w.nextNode())if(n.textContent.includes('60 48 44 70')&&n.parentElement.getClientRects().length)e=n.parentElement;if(e)e.scrollIntoView({block:'center'})"); time.sleep(.7); skud(f'{navn}-{n}-tlf')
# chatten på en telefon, kun på udgaven fra grenen
d.get('http://127.0.0.1:8126/'); time.sleep(1.5)
try:
    d.execute_script("document.getElementById('wc-b').click()"); time.sleep(.8); f=d.find_element(By.CSS_SELECTOR,'#wc form.in input'); f.click(); f.send_keys('Kan I styre vores Facebook?'); time.sleep(.8); skud('nu-chat-skriv'); print('CHAT zoom',d.execute_script('return visualViewport.scale'),flush=True)
    d.execute_script("document.querySelector('#wc form.in button').click()"); time.sleep(2.2); skud('nu-chat-svar'); print('CHAT svar',d.execute_script("return [...document.querySelectorAll('#wc .m.a')].pop().innerText.slice(0,120)"),flush=True)
except Exception as e: print('CHAT',str(e)[:200],flush=True)
json.dump({'safari':[c.get('browserVersion'),c.get('safari:platformVersion'),c.get('safari:deviceName')],'sider':R},open(f'{UD}/resultat.json','w'),ensure_ascii=False,indent=0); d.quit()
