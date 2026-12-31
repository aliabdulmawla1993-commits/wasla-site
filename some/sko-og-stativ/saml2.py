import json,subprocess,math,sys
from PIL import Image,ImageDraw,ImageFont,ImageOps
import numpy as np
W,H=1080,1920
F=lambda n,s:ImageFont.truetype(n+'.ttf',s)
def lum(c):return (.3*c[0]+.59*c[1]+.11*c[2])
def fing(im,m):
  X,Y=m[0]*2,m[1]*2;dn=m[2];o=Image.new('RGBA',(160,160),(0,0,0,0));d=ImageDraw.Draw(o);r=34 if dn else 44
  d.ellipse([80-r,86-r,80+r,86+r],fill=(0,0,0,55));d.ellipse([80-r,80-r,80+r,80+r],fill=(255,255,255,225 if dn else 150),outline=(20,20,28,230),width=5);im.paste(o,(int(X-80),int(Y-80)),o)
def logo(im,cx,cy,s,col):
  k=s*3;big=Image.new('RGBA',(int(34*k),int(23*k)),(0,0,0,0));d=ImageDraw.Draw(big)
  for t in np.linspace(0,1,200):
    a=((1-t)**3*5+3*(1-t)**2*t*11+3*(1-t)*t*t*23+t**3*29)*k;c=((1-t)**3*16+3*(1-t)**2*t*2+3*(1-t)*t*t*2+t**3*16)*k;d.ellipse([a-1.5*k,c-1.5*k,a+1.5*k,c+1.5*k],fill=col)
  d.ellipse([.5*k,11.5*k,9.5*k,20.5*k],fill=col);d.ellipse([24.5*k,11.5*k,33.5*k,20.5*k],fill=(255,176,124))
  big=big.resize((big.width//3,big.height//3),Image.LANCZOS);im.paste(big,(int(cx-big.width/2),int(cy-big.height/2)),big)
def fit(n,s,txt,w):
  f=F(n,s)
  while f.getlength(txt)>w:s-=2;f=F(n,s)
  return f
def sticker(font,txt,bg,fg,rad,s=84):
  f=fit(font,s,txt,900);w=max(int(f.getlength(txt))+84,int(F('sch700',28).getlength('Demo fra Wasla. Man kan ikke købe noget.'))+60);im=Image.new('RGBA',(w+16,196),(0,0,0,0));d=ImageDraw.Draw(im)
  d.rounded_rectangle([8,12,w+8,140],rad,fill=(0,0,0,70));d.rounded_rectangle([4,4,w+4,132],rad,fill=bg);d.text((w/2+4,68),txt,font=f,fill=fg,anchor='mm')
  g=F('sch700',28);q='Demo fra Wasla. Man kan ikke købe noget.';b=int(g.getlength(q))+36;x=(w+8-b)/2;d.rounded_rectangle([x,146,x+b,190],22 if rad>40 else 6,fill=fg);d.text((x+b/2,167),q,font=g,fill=bg,anchor='mm');return im
def put(im,st,t,cy,vip):
  s=1 if t>.22 else max(.05,1-math.exp(-t*22)*math.cos(t*30));c=st if s==1 else st.resize((max(1,int(st.width*s)),max(1,int(st.height*s))),Image.BICUBIC)
  c=c.rotate(vip,expand=True,resample=Image.BICUBIC);im.paste(c,(540-c.width//2,int(cy-c.height/2)),c)
def fr(k,i):return Image.open(f'fr/{k}/{int(i):04d}.jpg').convert('RGB')
M={k:json.load(open(f'fr/{k}.json')) for k in ['ta','tb','tc','ba','bb','bc','bd','be']}
HERO=[8,38,65,97,128,170]
CR=[fr('ta',i) for i in HERO];BG=[c.getpixel((12,1300)) for c in CR]
SK=[c.crop((40,500,1040,1160)) for c in CR];HS=[c.crop((0,185,1080,1185)).resize((842,780)) for c in CR]
WH=(255,250,240);BL=(24,20,40)
S={k:sticker('bagel',v,WH,BL,64) for k,v in {'g':'Ligner din webshop det her?','s1':'Stryg til siden','s2':'Hele siden skifter farve','b':'Lad kunden vælge sine egne farver','c':'Og ned i kurven'}.items()}
GR=Image.new('RGB',(W,H),(250,250,250));d=ImageDraw.Draw(GR);d.rectangle([0,0,W,130],fill='white');d.line([0,130,W,130],fill=(225,225,225),width=3)
d.text((50,65),'Webshop',font=F('sch700',40),fill=(150,150,150),anchor='lm');d.text((1030,65),'Kurv (0)',font=F('sch700',32),fill=(170,170,170),anchor='rm')
for i in range(6):
  x,y=50+(i%2)*500,190+(i//2)*560;g=ImageOps.grayscale(SK[0]).resize((440,290));a=np.array(g).astype(float);bgv=np.median(a[:6]);a=np.clip(232+(a-bgv)*.62,0,255);d.rectangle([x,y,x+480,y+400],fill=(232,232,232));GR.paste(Image.fromarray(a.astype('uint8')).convert('RGB'),(x+20,y+60))
  d.rectangle([x,y+425,x+300,y+447],fill=(205,205,205));d.rectangle([x,y+465,x+160,y+485],fill=(220,220,220))
def trin(n):
  t=n/30
  if n<60:
    im=GR.copy()
    if n>=50: # zoom ind i foerste sko
      q=(n-50)/10;q=q*q;bx=(50*q,200*q,W-(W-530)*q,H-(H-1055)*q);im=im.crop(tuple(map(int,bx))).resize((W,H));im=Image.blend(im,CR[0],q)
    else: put(im,S['g'],t,1130,-2)
    if 36<n: fing(im,[145+max(0,46-n)*8,200+max(0,46-n)*10,n>46])
    return im
  n-=60
  if n<180:
    a,b=[0,30,60,90,120,150,180],[0,25,52,82,112,142,173];i=int(np.interp(n,a,b));im=fr('ta',i);fing(im,M['ta'][i]);put(im,S['s1'] if n<60 else S['s2'],(n if n<60 else n-60)/30,1250,-2);return im
  n-=180
  if n<150:
    i=int(n/150*122);im=fr('tb',i);fing(im,M['tb'][i]);put(im,S['b'],n/30,215,2);return im
  n-=150
  if n<75:
    i=int(n/75*74);im=fr('tc',i);fing(im,M['tc'][i]);put(im,S['c'],n/30,1250,-2);return im
  n-=75;j=min(6,n//24)%6;bg=BG[j];fg=BL if lum(bg)>120 else WH;im=Image.new('RGB',(W,H),bg);im.paste(HS[j],(119,170));d=ImageDraw.Draw(im)
  logo(im,540,100,3.2,fg)
  for i,l in enumerate(['Skal jeres varer','have sådan en side?']): d.text((540,1010+i*108),l,font=F('bagel',98),fill=fg,anchor='mm')
  d.rounded_rectangle([210,1225,870,1335],55,fill=fg);d.text((540,1280),'wasla.dk/cases',font=F('bagel',60),fill=bg,anchor='mm');d.text((540,1420),'60 48 44 70',font=F('bagel',84),fill=fg,anchor='mm')
  for i,l in enumerate(['Demo fra Wasla. Mærke, butik og priser er opdigtede.','Man kan ikke købe noget.','3D-model af skoen: Shopify, CC BY 4.0, farver ændret.']): d.text((540,1520+i*42),l,font=F('sch700',30),fill=fg,anchor='mm')
  return im
RO=(212,46,18);NV=(27,24,54)
B={k:sticker('sch900',v,NV,(255,255,255),14,78) for k,v in {'a1':'Kan din webshop det her?','a2':'Skub til stativet','b':'Tryk på jakken','c':'Vend den om','d':'Kig tæt på','e':'Læg den i posen'}.items()}
def boejle(n):
  for k,l,c in [('ba',128,None),('bb',64,'b'),('bc',48,'c'),('bd',48,'d'),('be',80,'e')]:
    if n<l:
      m=M[k];i=min(len(m)-1,int(n/l*len(m)));im=fr(k,i);fing(im,m[i]);t=n
      if c is None: c,t=('a1',n) if n<64 else ('a2',n-64)
      put(im,B[c],t/30,1130,1.5);return im
    n-=l
  m=len(M['be'])-1;im=fr('be',m);o=Image.new('RGB',(W,H),(191,215,245));q=min(1,n/8);im=Image.blend(im,o,q*.0);d=ImageDraw.Draw(im)
  y0=int(-1300+1500*(1-(1-q)**3));tw=880;x=100 # stort maerke
  d.line([540,78,540,y0+70],fill=(240,240,240),width=8);d.rounded_rectangle([x+10,y0+14,x+tw+10,y0+1344],46,fill=(120,140,170));d.rounded_rectangle([x,y0,x+tw,y0+1330],46,fill=(255,255,255));d.ellipse([515,y0+40,565,y0+90],fill=(191,215,245),outline=RO,width=8)
  logo(im,540,y0+190,4.2,NV)
  for i,l in enumerate(['Jeres tøj på','sådan et stativ?']): d.text((540,y0+390+i*112),l,font=F('sch900',104),fill=NV,anchor='mm')
  d.rounded_rectangle([210,y0+620,870,y0+735],14,fill=RO);d.text((540,y0+677),'wasla.dk/cases',font=F('sch900',60),fill='white',anchor='mm');d.text((540,y0+840),'60 48 44 70',font=F('sch900',90),fill=NV,anchor='mm')
  for i in range(46):
    r=[3,5,2,6,3,2,4,2,5,3][i%10];bx=240+i*13;d.rectangle([bx,y0+940,bx+r,y0+1060],fill=NV)
  for i,l in enumerate(['Demo. Butik og priser er opdigtede.','Man kan ikke købe noget.','3D-tøj: CC BY 4.0, tilpasset. Navne på siden.']): d.text((540,y0+1125+i*46),l,font=F('sch700',32),fill=(80,84,110),anchor='mm')
  return im
if __name__=='__main__':
  fn,N,ly,ud={'trin':(trin,630,'lyd_trin.wav','Wasla-reel-sko.mp4'),'b':(boejle,540,'lyd_boejle.wav','Wasla-reel-toejstativ.mp4')}[sys.argv[1]]
  if len(sys.argv)>2:
    I=[fn(int(s)).resize((324,576)) for s in sys.argv[2:]];A=Image.new('RGB',(324*len(I),576))
    for i,q in enumerate(I):A.paste(q,(324*i,0))
    A.save('ark_'+sys.argv[1]+'.jpg',quality=88)
  else:
    p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -i {ly} -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 160k -af loudnorm=I=-15:TP=-2,alimiter=limit=0.8:level=false -ar 44100 -shortest -movflags +faststart {ud}'.split(),stdin=subprocess.PIPE)
    for n in range(N):p.stdin.write(fn(n).tobytes())
    p.stdin.close();p.wait()
