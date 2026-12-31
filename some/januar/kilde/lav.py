# lav.py proev <html> f1 f2 … | film <navn> <kilde.mp4> <ud.mp4>
import sys,subprocess,os,io
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
M=os.getcwd()
def aabn(p,h):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']); g=b.new_page(viewport={'width':1080,'height':1920}); g.on('pageerror',lambda e:print('fejl',e)); g.goto(f'file://{M}/{h}'); g.wait_for_function('window.klar===true',timeout=20000); g.wait_for_timeout(200); return b,g
def bil(g,n): g.evaluate(f'tegn({n})'); return np.asarray(Image.open(io.BytesIO(g.screenshot(type='png'))).convert('RGB'))
if __name__=='__main__' and sys.argv[1]=='proev':
    with sync_playwright() as p:
        b,g=aabn(p,sys.argv[2]); r=[Image.fromarray(bil(g,int(n))).resize((432,768)) for n in sys.argv[3:]]; b.close()
    w=min(6,len(r)); a=Image.new('RGB',(432*w,768*((len(r)+w-1)//w)))
    for i,x in enumerate(r): a.paste(x,(432*(i%w),768*(i//w)))
    a.save('proev.png')
