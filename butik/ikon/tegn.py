"""Tegner alle ikoner til Mit Nour-appen ud fra den samme måne som på mitnour.com.  python3 butik/ikon/tegn.py"""
import math, os, asyncio
from playwright.async_api import async_playwright
ROD=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# månen: en stor cirkel med en mindre cirkel taget ud. Mål i et felt på 512
(x0,y0,r0),(x1,y1,r1)=(273,255,159),(329,232,134)
d=math.hypot(x1-x0,y1-y0);a=(r0*r0-r1*r1+d*d)/(2*d);h=math.sqrt(r0*r0-a*a);mx,my=x0+a*(x1-x0)/d,y0+a*(y1-y0)/d
P=[(mx+h*(y1-y0)/d,my-h*(x1-x0)/d),(mx-h*(y1-y0)/d,my+h*(x1-x0)/d)];P.sort(key=lambda p:p[1]);A,B=P
def maane(s=1,dx=0,dy=0):
    f=lambda p:f'{p[0]*s+dx:.2f},{p[1]*s+dy:.2f}'
    return f'M{f(A)}A{r0*s:.2f},{r0*s:.2f} 0 1,0 {f(B)}A{r1*s:.2f},{r1*s:.2f} 0 1,1 {f(A)}Z'
def stjerne(cx,cy,r,s=1,dx=0,dy=0):
    cx,cy,r=cx*s+dx,cy*s+dy,r*s;k=r*.17
    Q=lambda sx,sy,ex,ey:f'Q{cx+sx*k:.2f},{cy+sy*k:.2f} {ex:.2f},{ey:.2f}'
    return f'M{cx:.2f},{cy-r:.2f}'+Q(1,-1,cx+r,cy)+Q(1,1,cx,cy+r)+Q(-1,1,cx-r,cy)+Q(-1,-1,cx,cy-r)+'Z'
STJ=[(356,186,46),(302,262,17),(392,284,13)]
def svg(skala=1,bund=True,maerke=True,b=512,hh=512):
    s=skala;dx,dy=(b-512*s)/2,(hh-512*s)/2
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {b} {hh}" width="100%" height="100%"><defs>
<radialGradient id="b" cx=".36" cy=".3" r=".95"><stop offset="0" stop-color="#2c3a8c"/><stop offset=".55" stop-color="#1b2664"/><stop offset="1" stop-color="#0d1433"/></radialGradient>
<radialGradient id="g" gradientUnits="userSpaceOnUse" cx="{250*s+dx}" cy="{265*s+dy}" r="{235*s}"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".34"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient>
<linearGradient id="m" gradientUnits="userSpaceOnUse" x1="{170*s+dx}" y1="{100*s+dy}" x2="{360*s+dx}" y2="{410*s+dy}"><stop offset="0" stop-color="#ffebb4"/><stop offset=".5" stop-color="#ffcf6b"/><stop offset="1" stop-color="#ec9a34"/></linearGradient></defs>
{'<rect width="100%" height="100%" fill="url(#b)"/>' if bund else ''}{'<rect width="100%" height="100%" fill="url(#g)"/>' if maerke else ''}
{f'<path d="{maane(s,dx,dy)}" fill="url(#m)"/>'+''.join(f'<path d="{stjerne(*x,s,dx,dy)}" fill="#fff"/>' for x in STJ) if maerke else ''}</svg>'''
def vektor(navn,s,ensfarvet):
    """Android: vektor i et felt på 108 (kun de midterste 66-72 er sikre)"""
    f=108/512*s;dx=dy=(108-512*f)/2
    m='<path android:fillColor="#FFFFFFFF" android:pathData="%s"/>'%maane(f,dx,dy) if ensfarvet else f'''<path android:pathData="{maane(f,dx,dy)}">
        <aapt:attr name="android:fillColor">
            <gradient android:type="linear" android:startX="{170*f+dx:.2f}" android:startY="{100*f+dy:.2f}" android:endX="{360*f+dx:.2f}" android:endY="{410*f+dy:.2f}">
                <item android:offset="0" android:color="#FFFFEBB4"/>
                <item android:offset="0.5" android:color="#FFFFCF6B"/>
                <item android:offset="1" android:color="#FFEC9A34"/>
            </gradient>
        </aapt:attr>
    </path>'''
    st=''.join(f'\n    <path android:fillColor="#FFFFFFFF" android:pathData="{stjerne(*x,f,dx,dy)}"/>' for x in STJ)
    open(f'{ROD}/android/app/src/main/res/drawable/{navn}.xml','w').write(f'''<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android" xmlns:aapt="http://schemas.android.com/aapt" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
    {m}{st}
</vector>
''')
async def main():
    R=f'{ROD}/android/app/src/main/res';I=f'{ROD}/ios/App/App/Assets.xcassets'
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        async def png(s,fil,w,hh=None,gennemsigtig=False):
            os.makedirs(os.path.dirname(fil),exist_ok=True);await pg.set_viewport_size({'width':w,'height':hh or w});await pg.set_content(f'<style>*{{margin:0}}body{{width:{w}px;height:{hh or w}px;overflow:hidden}}svg{{display:block}}</style>'+s);await pg.screenshot(path=fil,omit_background=gennemsigtig)
        await png(svg(),f'{I}/AppIcon.appiconset/AppIcon-512@2x.png',1024)
        await png(svg(),f'{ROD}/butik/ikon/ikon-1024.png',1024);await png(svg(),f'{ROD}/butik/ikon/play-512.png',512)
        for n,k in (('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)):
            for navn,rund in (('ic_launcher','22%'),('ic_launcher_round','50%')):
                await png(f'<div style="width:{k}px;height:{k}px;border-radius:{rund};overflow:hidden">{svg(.92)}</div>',f'{R}/mipmap-{n}/{navn}.png',k,None,True)
            await png(svg(1,True,False),f'{R}/mipmap-{n}/ic_launcher_bund.png',round(k*108/48))
        # startbilledet på iPhone: månen midt på en rolig flade i sidens farve
        s=.32
        await png(f'<div style="background:#0d1433;width:2732px;height:2732px;display:grid;place-items:center"><div style="width:720px;height:720px">{svg(1,False)}</div></div>',f'{I}/Splash.imageset/splash-2732x2732.png',2732)
        await b.close()
    for x in ('-1','-2'):
        open(f'{I}/Splash.imageset/splash-2732x2732{x}.png','wb').write(open(f'{I}/Splash.imageset/splash-2732x2732.png','rb').read())
    vektor('ic_launcher_foreground',.80,False);vektor('ic_launcher_ensfarvet',.80,True);vektor('ic_maane',1.45,True)
    from PIL import Image
    for f in (f'{I}/AppIcon.appiconset/AppIcon-512@2x.png',f'{ROD}/butik/ikon/ikon-1024.png',f'{I}/Splash.imageset/splash-2732x2732.png'):
        Image.open(f).convert('RGB').save(f,optimize=True) # Apple afviser ikoner med gennemsigtighed
    im=Image.open(f'{I}/Splash.imageset/splash-2732x2732.png').quantize(255,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG)
    for x in ('','-1','-2'): im.save(f'{I}/Splash.imageset/splash-2732x2732{x}.png',optimize=True)
asyncio.run(main())
