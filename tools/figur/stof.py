# Stofferne til figurerne: lærredsvæv, sildeben i uld og målebånd.   python3 stof.py ud/tex
import numpy as np, sys, os; from PIL import Image, ImageDraw, ImageFont
UD=sys.argv[1] if len(sys.argv)>1 else 'ud/tex'; os.makedirs(UD,exist_ok=True); r=np.random.default_rng(3)
def gem(n,a,q=86): Image.fromarray(np.clip(a*255+.5,0,255).astype(np.uint8)).save(f'{UD}/{n}.webp',quality=q,method=6)
def normal(n,h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; l=1/np.sqrt(dx*dx+dy*dy+1); gem(n,np.stack([-dx*l*.5+.5,dy*l*.5+.5,l*.5+.5],2),90)
def glat(a,n):
    for _ in range(n): a=(a+np.roll(a,1,0)+np.roll(a,-1,0)+np.roll(a,1,1)+np.roll(a,-1,1))/5
    return a
N=256; y,x=np.mgrid[0:N,0:N].astype(float)
# lærred: 32 tråde hver vej, ujævne i tykkelse og lyshed
t=8; ix=(x//t).astype(int); iy=(y//t).astype(int); fx=(x%t+.5)/t-.5; fy=(y%t+.5)/t-.5; over=((ix+iy)%2)==0; bx=.80+.20*r.random(32); by=.80+.20*r.random(32); wx=np.sqrt(np.clip(1-(fx*2.05)**2,0,1)); wy=np.sqrt(np.clip(1-(fy*2.05)**2,0,1))
kaede=wx*(.72+.28*np.cos(fy*np.pi)*np.where(over,1,-1)); skud=wy*(.72+.28*np.cos(fx*np.pi)*np.where(over,-1,1)); h=np.maximum(kaede,skud); f=np.where(kaede>skud,bx[ix],by[iy]); lys=f*(.70+.30*np.clip(h,0,1))+.035*(glat(r.random((N,N)),2)-.5)*4*.35
lys=lys/lys.mean()*.90; gem('vaev',np.repeat(lys[...,None],3,2)*np.array([1,.992,.975])); normal('vaev-n',glat(h,1),2.6)
# sildeben: skrå tråde, der vender for hver stribe
b=32; st=(x//b).astype(int)%2; d=np.where(st==0,x+y,y-x)%8; kant=np.minimum(x%b,b-x%b); h=np.clip(1-np.abs(d-3.5)/3.6,0,1)**.8*np.clip(kant/1.6,.35,1); moerk=(d<4); f=np.where(moerk,.66,1.06)*(.90+.20*glat(r.random((N,N)),1)); lys=f*(.72+.28*h); lys=lys/lys.mean()*.88; gem('sildeben',np.repeat(lys[...,None],3,2)); normal('sildeben-n',glat(h,1),2.0)
# målebånd: 10 cm ad gangen
W,H=512,64; im=Image.new('RGB',(W,H),'#f2c632'); g=ImageDraw.Draw(im); 
for m in range(100): X=int((m+.5)*W/100); L=30 if m%10==0 else 22 if m%5==0 else 13; g.line([(X,0),(X,L)],fill='#1c1711',width=2 if m%5==0 else 1)
try: fo=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
except Exception: fo=ImageFont.load_default()
for c in range(10): g.text(((c+.5)*W/10+4,36),str(c+1),fill='#a3201f' if c==9 else '#1c1711',font=fo)
im.save(f'{UD}/maalebaand.webp',quality=88)

# træ: den samme eg som i lejlighederne (Poly Haven, CC0), gjort lys
a=np.asarray(Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../media/taarn/t/eg.webp')).convert('RGB').resize((256,256),Image.LANCZOS)).astype(float)/255; g=a.mean(2,keepdims=True); g=(g-g.mean())*1.5+.80; gem('trae',np.clip(g,0,1)*np.array([1,.965,.90]),84)
