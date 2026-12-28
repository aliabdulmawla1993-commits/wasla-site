"""Prøve på rigtig Safari i Apples iPhone-simulator: går historien i stå, når skærmen slukkes, og fortsætter den nye udgave?  python3 iphonetest.py <ny port> <gammel port>"""
import base64,json,os,subprocess,sys,time,urllib.request,urllib.error
def sh(*a,t=180):
    try:r=subprocess.run(a,capture_output=True,text=True,timeout=t);return (r.stdout+r.stderr).strip()
    except Exception as e:return 'FEJL '+str(e)[:200]
def wd(m,p,d=None,t=240):
    q=urllib.request.Request('http://localhost:4444'+p,method=m,data=None if d is None else json.dumps(d).encode(),headers={'Content-Type':'application/json'})
    try:return json.loads(urllib.request.urlopen(q,timeout=t).read())['value']
    except urllib.error.HTTPError as e:raise Exception(e.read().decode()[:600])
D=json.loads(sh('xcrun','simctl','list','devices','available','-j'))['devices']
V=[(tuple(int(x) for x in r.split('iOS-')[1].split('-')),d['name'],d['udid']) for r,l in D.items() if 'iOS-' in r for d in l if d['name'].startswith('iPhone')]
print('iOS-udgaver:',sorted({v[0] for v in V}),flush=True)
H=os.environ.get('IOS');W=[v for v in V if not H or v[0][0]==int(H)] or V;nyest=max(v[0] for v in W);ver,navn,U=sorted([v for v in V if v[0]==nyest],key=lambda v:v[1])[0];print('bruger',navn,ver,flush=True)
print(sh('xcrun','simctl','boot',U));sh('open','-a','Simulator');print(sh('xcrun','simctl','bootstatus',U,'-b',t=600)[-200:],flush=True)
sh('osascript','-e','set volume output volume 30')
subprocess.Popen(['safaridriver','-p','4444']);time.sleep(3)
S=None
for i in range(4):
    try:S=wd('POST','/session',{'capabilities':{'alwaysMatch':{'browserName':'Safari','platformName':'iOS','safari:useSimulator':True,'safari:deviceUDID':U}}})['sessionId'];break
    except Exception as e:print('session',i,str(e)[:400],flush=True);time.sleep(20)
if not S:sys.exit('ingen session')
P='/session/'+S
js=lambda s:wd('POST',P+'/execute/sync',{'script':s,'args':[]})
def til(s,n=60):
    for _ in range(n*2):
        try:
            if js('return '+s):return True
        except Exception as e:x=e
        time.sleep(.5)
    print('kom ikke:',s,flush=True);return False
def klik(sel,virker=None):
    js(f"document.querySelector({json.dumps(sel)}).scrollIntoView({{block:'center'}});window.TRYK=window.TRYK||[];if(!window.TRL){{window.TRL=1;['pointerdown','click','touchend'].forEach(h=>document.addEventListener(h,e=>TRYK.push(h+':'+(e.target.className||e.target.tagName)+':'+e.isTrusted),true));addEventListener('error',e=>TRYK.push('FEJL '+e.message))}}");time.sleep(.8)
    r=json.loads(js(f"const b=document.querySelector({json.dumps(sel)}).getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,e=document.elementFromPoint(x,y);return JSON.stringify([x,y,e&&(e.className||e.tagName),innerWidth,innerHeight,scrollY])"))
    def finger():
        wd('POST',P+'/actions',{'actions':[{'type':'pointer','id':'f1','parameters':{'pointerType':'touch'},'actions':[{'type':'pointerMove','duration':0,'x':round(r[0]),'y':round(r[1])},{'type':'pointerDown','button':0},{'type':'pause','duration':80},{'type':'pointerUp','button':0}]}]})
    def element():
        e=list(wd('POST',P+'/element',{'using':'css selector','value':sel}).values())[0];wd('POST',P+f'/element/{e}/click',{})
    for n,f in (('element',element),('finger',finger),('element igen',element)):
        try:f()
        except Exception as e:print('   tryk',n,str(e)[:200])
        time.sleep(1.2)
        if not virker or js('return !!('+virker+')'):print('   tryk virkede:',n,r,flush=True);return
        print('   tryk virkede ikke:',n,r,js('return JSON.stringify(window.TRYK)')[-300:],flush=True)
        if n=='element':bort()
def bort():
    # Safari viser et tip første gang ("View Bookmarks, Share Menu"), som sluger alle tryk. Klik det væk i simulatorens vindue
    b=sh('osascript','-e','tell application "Simulator" to activate','-e','delay 1','-e','tell application "System Events" to tell process "Simulator" to get {position, size} of window 1');print('   vindue',b)
    try:x,y,w,h=[int(t) for t in b.replace(' ','').split(',')]
    except Exception:return
    for fx,fy in ((.87,.72),(.5,.30),(.88,.70),(.5,.12)):
        print('   klik',fx,fy,sh('osascript','-e',f'tell application "System Events" to tell process "Simulator" to click at {{{int(x+w*fx)}, {int(y+h*fy)}}}')[-90:]);time.sleep(1.2)
def skaerm(n):
    sh('xcrun','simctl','io',U,'screenshot','--type=jpeg',n+'.jpg');sh('sips','-Z','640','-s','formatOptions','45',n+'.jpg','--out','lille.jpg')
    try:b=base64.b64encode(open('lille.jpg','rb').read()).decode()
    except Exception as e:print('intet billede',e);return
    for i in range(0,len(b),3000):print('BILLEDE',n,i//3000,b[i:i+3000])
    print('BILLEDE',n,'slut',flush=True)
def tast(k,m):return sh('osascript','-e','tell application "Simulator" to activate','-e','delay 1','-e',f'tell application "System Events" to keystroke "{k}" using {{{m}}}')
ST="""return JSON.stringify({k:window.NF?NF.k:null,skjult:document.hidden,pauset:AUD.paused,tid:+AUD.currentTime.toFixed(1),af:+(AUD.duration||0).toFixed(1),spor:AUD.src.slice(0,4)==='blob',fil:AUD.src.split('/').pop().slice(0,26),sikker:isSecureContext,laas:window.WL,metadata:navigator.mediaSession&&navigator.mediaSession.metadata&&navigator.mediaSession.metadata.title,panel:(document.querySelector('.fend')||{}).innerText?.slice(0,40)})"""
LOG="""window.LOG=[];window.TALT=[];AUD.addEventListener('timeupdate',()=>LOG.push([Math.round(Date.now()/1000),document.hidden?1:0,+AUD.currentTime.toFixed(1)]));['pause','play','ended','error'].forEach(h=>AUD.addEventListener(h,()=>LOG.push([Math.round(Date.now()/1000),document.hidden?1:0,h])));document.addEventListener('visibilitychange',()=>LOG.push([Math.round(Date.now()/1000),document.hidden?1:0,'SKÆRM '+(document.hidden?'SLUKKET':'TÆNDT')]));
window.WL={bedt:0,holdt:0,sluppet:0,fejl:0};try{const W=WakeLock.prototype,o=W.request;W.request=function(t){WL.bedt++;return o.call(this,t).then(l=>{WL.holdt++;l.addEventListener('release',()=>WL.sluppet++);return l},e=>{WL.fejl++;WL.sidste=String(e);throw e})}}catch(e){WL.findes=String(e)}"""
def kort(L):
    ud=[];sidst=None
    for t,h,v in L:
        if isinstance(v,str) or sidst is None or t-sidst>=5:ud.append((t-L[0][0],'slukket' if h else 'tændt',v));sidst=t
    return ud
def proev(navn,port,maade):
    print(f'\n===== {navn} · {maade} =====',flush=True)
    wd('POST',P+'/url',{'url':f'http://localhost:{port}/nour/?sprog=da#historier'});time.sleep(4);til("typeof AUD!=='undefined'&&document.querySelector('#stories .sfilm')&&Object.keys(HUM).length>100")
    js(LOG);klik('#stories .sfilm[data-i="2"]',"document.querySelector('#film')");time.sleep(2);skaerm(f'{navn}-1-titel');til("window.NF&&NF.k>=0&&!AUD.paused&&AUD.currentTime>1",40);time.sleep(3);print('kører  ',js(ST),flush=True);skaerm(f'{navn}-2-film')
    a=js('return NF.k')
    if maade=='laas':print('lås:',tast('l','command down') or 'ok');time.sleep(3);skaerm(f'{navn}-3-laast')
    else:print('anden app:',sh('xcrun','simctl','launch',U,'com.apple.Preferences'));time.sleep(3);skaerm(f'{navn}-3-anden-app')
    time.sleep(42);skaerm(f'{navn}-4-efter-45s')
    if maade=='laas':
        for _ in range(2):tast('h','command down, shift down');time.sleep(2)
        skaerm(f'{navn}-5-oplaast')
    print('tilbage:',sh('xcrun','simctl','launch',U,'com.apple.mobilesafari'));time.sleep(4);skaerm(f'{navn}-6-tilbage')
    print('tilbage',js(ST));L=js('return window.LOG||[]');print('log',kort(L));sk=[x for x in L if x[1] and not isinstance(x[2],str)]
    print('RESULTAT',navn,maade,'| skjult i',(sk[-1][0]-sk[0][0]) if sk else 0,'s | stemmen gik fra',sk[0][2] if sk else None,'til',sk[-1][2] if sk else None,'| del',a,'→',js('return NF.k'),flush=True)
    try:klik('#film .fx',"!document.querySelector('#film')")
    except Exception as e:print('luk',str(e)[:100])
    time.sleep(1);print('efter luk',js("return JSON.stringify([AUD.paused,window.WL])"),flush=True)
ny,gl=sys.argv[1:3]
for a in (('ny',ny,'laas'),('gammel',gl,'laas'),('ny-app',ny,'app')):
    try:proev(*a)
    except Exception as e:print('FEJL',a,str(e)[:500],flush=True)
try:wd('DELETE',P)
except Exception:pass
