# samme klient, men Firefox
from wk import WK
import subprocess,os,time,urllib.request
class FX(WK):
    def __init__(s,w=390,h=844,port=4601):
        e=dict(os.environ,DISPLAY=os.environ.get('DISPLAY',':77'),LIBGL_ALWAYS_SOFTWARE='1',MOZ_WEBRENDER='1',HOME='/tmp/ffhjem',no_proxy='127.0.0.1,localhost'); os.makedirs('/tmp/ffhjem',exist_ok=True); [e.pop(k,None) for k in('HTTP_PROXY','HTTPS_PROXY','http_proxy','https_proxy','ALL_PROXY','all_proxy')]
        s.p=subprocess.Popen([os.environ.get('GECKO','/tmp/ff/x/bin/geckodriver'),'--port',str(port)],env=e,stdout=open('/tmp/fxd.log','w'),stderr=subprocess.STDOUT); s.b=f'http://127.0.0.1:{port}'; time.sleep(1.2); s.op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
        r=s.r('POST','/session',{'capabilities':{'alwaysMatch':{'moz:firefoxOptions':{'binary':os.environ.get('FIREFOX','/tmp/ff/x/bin/FirefoxApp/firefox'),'args':['-width',str(w),'-height',str(h)],'prefs':{'webgl.force-enabled':True,'webgl.disabled':False,'gfx.webrender.software':True,'browser.shell.checkDefaultBrowser':False,'datareporting.policy.dataSubmissionEnabled':False,'app.update.enabled':False,'browser.aboutwelcome.enabled':False,'dom.w3c_touch_events.enabled':1}}}}}); s.sid=r['sessionId']; s.cap=r['capabilities']
        s.r('POST',f'/session/{s.sid}/timeouts',{'script':240000,'pageLoad':240000,'implicit':0}); s.stoer(w,h)
