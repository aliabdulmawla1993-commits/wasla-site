import sys,subprocess,io,numpy as np
from PIL import Image,ImageFilter
from playwright.sync_api import sync_playwright
from lav import aabn
W,H=1080,1920; src='../kilde/kurt-reel.mp4'; F=np.load('../kurtF.npy'); pr=len(sys.argv)>1
rene0=F[26].astype(np.float32); rene1=F[90].astype(np.float32)   # billede 326 og 390 er uden tekst
# maske: hvor den gamle tekst og dens skygge ligger
D=np.max(np.stack([abs(F[i].astype(np.float32)-(rene0+(rene1-rene0)*((300+i-326)/64))).max(2) for i in range(27,87,4)]),0)
m=(D>16)&(np.arange(640)[:,None]>255)&(np.arange(640)[:,None]<505)
M=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.GaussianBlur(9)); M=np.asarray(M).astype(np.float32)[:,:,None]/255
print('maske',float(M.mean()))
with sync_playwright() as p:
    b,g=aabn(p,'kurt.html'); hold={}
    def tekst(n):
        k=min(n,352)
        if k not in hold: g.evaluate(f'tegn({n})'); hold[k]=np.asarray(Image.open(io.BytesIO(g.screenshot(type='png',omit_background=True))).convert('RGBA'))[:640].astype(np.float32)
        return hold[k]
    dk=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    ek=None if pr else subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart','../ud_kurt.tmp.mp4'],stdin=subprocess.PIPE)
    n=0; ud=[]
    while True:
        d=dk.stdout.read(W*H*3)
        if len(d)<W*H*3: break
        if 327<=n<=388:
            a=np.frombuffer(d,np.uint8).reshape(H,W,3).copy(); o=a[:640].astype(np.float32); ren=rene0+(rene1-rene0)*((n-326)/64)
            o=o*(1-M)+ren*M; t=tekst(n); al=t[:,:,3:]/255*{386:.83,387:.5,388:.18}.get(n,1); o=o*(1-al)+t[:,:,:3]*al; a[:640]=np.clip(o+.5,0,255).astype(np.uint8); d=a.tobytes()
        if pr and n in (327,331,337,345,352,370,386,387,388,389): ud.append(Image.fromarray(np.frombuffer(d,np.uint8).reshape(H,W,3)).resize((432,768)))
        if ek: ek.stdin.write(d)
        n+=1
    b.close()
if pr:
    t=Image.new('RGB',(432*5,768*2)); [t.paste(x,(432*(i%5),768*(i//5))) for i,x in enumerate(ud)]; t.save('../pr_kurt.png')
else: ek.stdin.close(); print('ffmpeg',ek.wait(),n)
