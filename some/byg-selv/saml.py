import json,subprocess,os,math,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
W,H=1080,1920;FPS=30
F=lambda n,s:ImageFont.truetype(n+'.ttf',s)
BC='barlow-condensed-latin-800-normal';B7='barlow-latin-700-normal';B5='barlow-latin-500-normal'
INK=(28,34,38);GUL=(255,210,31)
rng=np.random.default_rng(3)
# krydsfiner
y,x=np.mgrid[0:H,0:W];v=np.sin(x*.018+3*np.sin(y*.0021)+2.2*np.sin(x*.004+y*.0013))*.5+np.sin(x*.11+5*np.sin(y*.0016))*.25
no=np.array(Image.fromarray((rng.random((H//40,W))*255).astype('uint8')).resize((W,H),Image.BICUBIC)).astype(float)/255-.5
g=(v*7+no*16)[...,None];TRAE=Image.fromarray(np.clip(np.array([222,190,143])+g*np.array([1,1,.9]),0,255).astype('uint8'))
RX,RY,RW,RH=60,400,960,1400
sh=Image.new('L',(W,H),0);ImageDraw.Draw(sh).rounded_rectangle([RX-4,RY+8,RX+RW+4,RY+RH+22],34,fill=150);sh=sh.filter(ImageFilter.GaussianBlur(16))
TRAE.paste((70,45,20),(0,0),sh)
MASK=Image.new('L',(RW,RH),0);ImageDraw.Draw(MASK).rounded_rectangle([0,0,RW-1,RH-1],30,fill=255)
def tape(txt,s=92):
  f=F(BC,s);w=int(f.getlength(txt));
  while w>880: s-=2;f=F(BC,s);w=int(f.getlength(txt))
  h=136;im=Image.new('RGBA',(w+90,h+20),(0,0,0,0));d=ImageDraw.Draw(im);r=np.random.default_rng(len(txt))
  L=[(6+r.integers(0,12),8+i*(h-4)/9) for i in range(10)];Rr=[(w+82-r.integers(0,12),8+i*(h-4)/9) for i in range(10)][::-1]
  d.polygon([(a+4,c+6) for a,c in L+Rr],fill=(60,38,15,90));d.polygon(L+Rr,fill=GUL+(255,));d.text((45+w/2,8+h/2),txt,font=f,fill=INK,anchor='mm');return im
SC=[('1',8,None),('2',6,'Tegn rummene, og se m²'),('3',5,'Sæt døre og vinduer i'),('4',4,'Tryk 3D, og se huset'),('5',4,'Skift facaden'),('6',3,'Løft taget af'),('7',3,'Skær huset over'),('8',4,'Se, hvor skyggen falder'),('9',3,'Se rørene i et opdigtet hotel')]
C1=tape('Kan du tegne en streg?');C2=tape('Så kan du prøve at tegne et hus i 3D');CP={k:tape(c) for k,_,c in SC if c}
def baand(im,p): # målebånd som fremdrift
  d=ImageDraw.Draw(im);y0=312;x1=60+int(960*p);d.rectangle([60,y0,x1,y0+46],fill=(250,204,28));cm=0
  for i,xx in enumerate(range(60,x1-2,12)):
    d.line([xx,y0,xx,y0+(24 if i%10==0 else 17 if i%5==0 else 10)],fill=INK,width=2)
    if i%10==0 and i and xx<x1-30: d.text((xx-4,y0+44),str(i),font=F(B7,20),fill=INK if i%50 else (200,30,20),anchor='rs')
  d.rectangle([x1-6,y0-5,x1+6,y0+58],fill=(150,156,160))
def pop(t):
  return 1 if t>=.2 else (1+.12*math.sin(t/.2*math.pi))*min(1,.6+t/.2*.4)
def cap(im,c,t):
  s=pop(t);c2=c if s==1 else c.resize((int(c.width*s),int(c.height*s)),Image.BICUBIC);c2=c2.rotate(-1.2,expand=True,resample=Image.BICUBIC);im.paste(c2,(W//2-c2.width//2,222-c2.height//2),c2)
def finger(im,m):
  X,Y=RX+m[0]*2,RY+m[1]*2;dn=m[2];o=Image.new('RGBA',(160,160),(0,0,0,0));d=ImageDraw.Draw(o);r=34 if dn else 44
  d.ellipse([80-r,86-r,80+r,86+r],fill=(0,0,0,50));d.ellipse([80-r,80-r,80+r,80+r],fill=(255,255,255,215 if dn else 150),outline=INK+(230,),width=5);im.paste(o,(int(X-80),int(Y-80)),o)
def logo(im,cx,cy,s,col=INK):
  big=Image.new('RGBA',(int(34*s*2),int(26*s*2)),(0,0,0,0));d=ImageDraw.Draw(big);k=s*2
  P=[(((1-t)**3*5+3*(1-t)**2*t*11+3*(1-t)*t*t*23+t**3*29)*k,((1-t)**3*16+3*(1-t)**2*t*2+3*(1-t)*t*t*2+t**3*16)*k) for t in np.linspace(0,1,80)]
  for a,c in P:d.ellipse([a-1.5*k,c-1.5*k,a+1.5*k,c+1.5*k],fill=col)
  d.ellipse([.5*k,11.5*k,9.5*k,20.5*k],fill=col);d.ellipse([24.5*k,11.5*k,33.5*k,20.5*k],fill=(255,176,124))
  big=big.resize((big.width//2,big.height//2),Image.LANCZOS);im.paste(big,(int(cx-big.width/2),int(cy-big.height/2)),big)
def slut(t):
  im=TRAE0.copy();d=ImageDraw.Draw(im)
  d.rounded_rectangle([70,330,1010,1500],36,fill=(247,246,242))
  logo(im,540,470,7.5);d.text((540,600),'Wasla',font=F(B7,84),fill=INK,anchor='mm')
  if t>.15:
    d.text((540,775),'Skal jeres byggeri',font=F(BC,112),fill=INK,anchor='mm');d.text((540,890),'vises i 3D?',font=F(BC,112),fill=INK,anchor='mm')
  if t>.5:
    d.rounded_rectangle([170,985,910,1105],22,fill=GUL);d.text((540,1045),'wasla.dk/cases/byggeri-fil.html',font=F(B7,43),fill=INK,anchor='mm')
  if t>.75: d.text((540,1190),'60 48 44 70',font=F(BC,104),fill=INK,anchor='mm')
  d.text((540,1330),'Husene er opdigtede eksempler.',font=F(B5,36),fill=(80,90,96),anchor='mm');d.text((540,1385),'Et skitseværktøj, ikke en byggetegning.',font=F(B5,36),fill=(80,90,96),anchor='mm')
  baand(im,1);return im
TRAE0=Image.fromarray(np.clip(np.array([222,190,143])+g*np.array([1,1,.9]),0,255).astype('uint8'))
TOT=int(23.5*FPS)
def frame(n):
  t=n/FPS;a=0
  for k,be,c in SC:
    d=be*.5
    if t<a+d-1e-6:
      M=META[k];i=min(len(M)-1,int((t-a)/d*len(M)));im=TRAE.copy();im.paste(Image.open(f'fr/{k}/{i:04d}.jpg'),(RX,RY),MASK);finger(im,M[i])
      ImageDraw.Draw(im).text((540,1855),'Demo fra Wasla · opdigtede eksempler',font=F(B7,34),fill=INK,anchor='mm')
      baand(im,t/23.5)
      if k=='1': cap(im,C1,9) if i<84 else cap(im,C2,(i-84)/len(M)*d)
      else: cap(im,CP[k],t-a)
      return im
    a+=d
  return slut(t-a)
META={k:json.load(open(f'fr/{k}.json')) for k,_,_ in SC}
if __name__=='__main__':
  if len(sys.argv)>1:
    I=[frame(int(float(s)*30)).resize((360,640)) for s in sys.argv[1:]];n=6;S=Image.new('RGB',(360*n,640*math.ceil(len(I)/n)))
    for i,q in enumerate(I):S.paste(q,(i%n*360,i//n*640))
    S.save('ark.jpg',quality=88)
  else:
    p=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -i lyd.wav -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -c:a aac -b:a 160k -af loudnorm=I=-15:TP=-2,alimiter=limit=0.8:level=false -ar 44100 -shortest -movflags +faststart Wasla-reel-tegn-dit-hus.mp4'.split(),stdin=subprocess.PIPE)
    for n in range(TOT):p.stdin.write(frame(n).tobytes())
    p.stdin.close();p.wait()
