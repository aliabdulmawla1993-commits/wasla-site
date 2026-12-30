"""Lægger skærmbillederne i ét ark og skriver det i loggen."""
import glob,base64
from PIL import Image
F=sorted(glob.glob('/tmp/skud/*.jpg')+glob.glob('/tmp/skud/*.png'));B=[Image.open(f).convert('RGB') for f in F]
for b in B:b.thumbnail((240,480))
n=9;o=Image.new('RGB',(n*245,((len(B)-1)//n+1)*485) if B else (10,10))
for i,b in enumerate(B):o.paste(b,(i%n*245,i//n*485))
o.save('/tmp/ark.jpg',quality=60);s=base64.b64encode(open('/tmp/ark.jpg','rb').read()).decode();print('BILLEDER',[f.split('/')[-1] for f in F])
for i in range(0,len(s),4000):print('ARK:'+s[i:i+4000])
