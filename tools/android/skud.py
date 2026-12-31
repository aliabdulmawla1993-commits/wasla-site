"""Lægger telefonens skærmbilleder i ark og skriver dem i loggen, så de kan hentes derfra."""
import glob,base64
from PIL import Image,ImageDraw
F=sorted(glob.glob('/tmp/skud/*.png'));B=[]
for f in F:
    try:b=Image.open(f).convert('RGB');b.thumbnail((330,740));B.append((f.split('/')[-1][:-4],b))
    except Exception as e:print('kan ikke læses',f,e)
for nr in range(0,len(B),6):
    d=B[nr:nr+6];o=Image.new('RGB',(6*336,770),'white')
    for i,(n,b) in enumerate(d):o.paste(b,(i*336,24));ImageDraw.Draw(o).text((i*336+4,6),n,fill='black')
    f=f'/tmp/ark{nr//6}.jpg';o.save(f,quality=62);s=base64.b64encode(open(f,'rb').read()).decode();print('ARK',nr//6,[n for n,_ in d])
    for i in range(0,len(s),4000):print(f'BILLEDE ark{nr//6} {i//4000} {s[i:i+4000]}')
