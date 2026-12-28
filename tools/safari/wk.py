# lille WebDriver-klient til WebKit (Safaris motor)
import json,urllib.request,subprocess,os,time,base64,sys
class WK:
    def __init__(s,w=390,h=844,port=4599,env=None):
        e=dict(os.environ,DISPLAY=os.environ.get('DISPLAY',':77'),LIBGL_ALWAYS_SOFTWARE='1',WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1',GDK_BACKEND='x11',NO_AT_BRIDGE='1',no_proxy='127.0.0.1,localhost',**(env or {})); [e.pop(k,None) for k in('HTTP_PROXY','HTTPS_PROXY','http_proxy','https_proxy','ALL_PROXY','all_proxy')]
        s.p=subprocess.Popen(['WebKitWebDriver',f'--port={port}'],env=e,stdout=open('/tmp/wkd.log','w'),stderr=subprocess.STDOUT); s.b=f'http://127.0.0.1:{port}'; time.sleep(1)
        s.op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
        r=s.r('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser','args':['--automation']}}}}); s.sid=r['sessionId']; s.cap=r['capabilities']
        s.r('POST',f'/session/{s.sid}/timeouts',{'script':240000,'pageLoad':240000,'implicit':0}); s.stoer(w,h)
    def r(s,m,u,d=None):
        q=urllib.request.Request(s.b+u,method=m,data=None if d is None else json.dumps(d).encode(),headers={'Content-Type':'application/json'})
        try: return json.loads(s.op.open(q,timeout=300).read())['value']
        except urllib.error.HTTPError as e: raise RuntimeError(e.read().decode()[:600])
    def S(s,m,u,d=None): return s.r(m,f'/session/{s.sid}{u}',d)
    def stoer(s,w,h):
        s.S('POST','/window/rect',{'width':w,'height':h,'x':0,'y':0}); time.sleep(.3)
        iw,ih=s.js('return [innerWidth,innerHeight]'); s.S('POST','/window/rect',{'width':w+(w-iw),'height':h+(h-ih),'x':0,'y':0}); time.sleep(.4)
    def gaa(s,u): return s.S('POST','/url',{'url':u})
    def js(s,k,*a): return s.S('POST','/execute/sync',{'script':k,'args':list(a)})
    def asy(s,k,*a): return s.S('POST','/execute/async',{'script':'const F=arguments[arguments.length-1];(async()=>{'+k+'})().then(v=>F(v),e=>F("FEJL "+e+" "+(e.stack||"")))','args':list(a)})
    def foto(s,f): open(f,'wb').write(base64.b64decode(s.S('GET','/screenshot')))
    def vent(s,k,t=240):
        a=time.time()
        while time.time()-a<t:
            if s.js('return !!('+k+')'): return time.time()-a
            time.sleep(.4)
        raise TimeoutError(k)
    def luk(s):
        try: s.S('DELETE','')
        except Exception: pass
        s.p.terminate()
