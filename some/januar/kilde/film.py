import sys,subprocess,io,numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
from lav import aabn,bil
navn=sys.argv[1]; K={'arabisk':'Wasla-reel-arabisk','engelsk':'Wasla-reel-engelsk','anmeldelser':'Wasla-reel-anmeldelser','screenshot':'Wasla_screenshot'}[navn]
W,H=1080,1920; src=f'../kilde/{K}.mp4'; ud=f'../ud_{navn}.tmp.mp4'; proeve=[int(x) for x in sys.argv[2:]]
dk=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
lyd='sk_lang.wav' if navn=='screenshot' else src; AF='anull' if navn=='screenshot' else 'volume=3dB,alimiter=limit=0.79:level=disabled'
ek=None if proeve else subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-i',lyd,'-map','0:v','-map','1:a','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-af',AF,'-c:a','aac','-aac_pns','0','-b:a','192k','-ar','48000','-movflags','+faststart',ud],stdin=subprocess.PIPE)
gem={}
with sync_playwright() as p:
    b,g=aabn(p,navn+'.html'); hold={}
    def fast(k,n):
        if k not in hold: hold[k]=bil(g,n)
        return hold[k]
    n=0
    while True:
        d=dk.stdout.read(W*H*3)
        if len(d)<W*H*3: break
        if proeve and n not in proeve: n+=1; continue
        a=np.frombuffer(d,np.uint8).reshape(H,W,3).copy()
        if navn=='arabisk':
            if n<72 or n>=366: a=bil(g,n)
            elif 168<=n<300: a[325:800]=fast('s3',200)[325:800]
            elif 300<=n<366: a=bil(g,n)
        elif navn=='engelsk':
            if 300<=n<366: a[745:1600]=bil(g,n)[745:1600]
        elif navn=='anmeldelser':
            if 171<=n<306: a[345:765]=(bil(g,n) if 222<=n<=240 else fast('a' if n<222 else 'b',n))[345:765]
        elif navn=='screenshot':
            if n>=102:
                kol=a[:,1066].astype(int); fersken=np.where((kol[:,0]>200)&(kol[:,2]<160))[0]; y=int(fersken[0]) if len(fersken) else H
                hd=fast('s1',120); a[185:min(460,y)]=np.where(True,hd[185:min(460,y)],0) if y>185 else a[185:min(460,y)]
                if y<H: a[y:]=fast('s2',300)[:H-y]
        if proeve: gem[n]=a
        else: ek.stdin.write(a.tobytes())
        sidste=a
        n+=1
    b.close()
if navn=='screenshot' and not proeve:
    for _ in range(508-n): ek.stdin.write(sidste.tobytes()); n+=1
if proeve:
    r=[Image.fromarray(gem[i]).resize((432,768)) for i in proeve]; w=min(6,len(r)); t=Image.new('RGB',(432*w,768*((len(r)+w-1)//w)))
    for i,x in enumerate(r): t.paste(x,(432*(i%w),768*(i//w)))
    t.save(f'../pr_{navn}.png')
else: ek.stdin.close(); print(navn,'ffmpeg',ek.wait(),n)
