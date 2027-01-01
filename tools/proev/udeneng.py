# Tager den engelske forklaring (tafsir) af siden. De fem andre sprog beholder deres. python3 udeneng.py <mappe> <cache> <sprog>
import json,sys,re,shutil,os
R,C,V=sys.argv[1:4]
p=f'{R}/nour/index.html';s=open(p,encoding='utf8').read()
def byt(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
byt("Hele Koranen med recitation, oversættelser og tafsir på seks sprog.","Hele Koranen med recitation, oversættelser og tafsir på flere sprog.")
byt("en:'Al-Mukhtasar · Tafsir Center for Quranic Studies',","")
byt("/* tafsir på det valgte sprog. Teksten vises uændret fra kilden. */","/* tafsir på det valgte sprog. Teksten vises uændret fra kilden. Kun sprogene i TAFK har en: på dansk og engelsk er knappen skjult */")
byt("${TAFD.replace('</summary>',window.NOUR_LANG==='da'?' på engelsk</summary>':'</summary>')}","${TAFD}")
byt("const te=$('#svs .qf');te.ontoggle=()=>te.open&&visTafsir(te,{en:'en',ar:'ar',ur:'ur',fa:'fa',ku:'ku',tr:'tr'}[window.NOUR_LANG]||'en',sn,an);","const te=$('#svs .qf'),tl=window.NOUR_LANG;te.hidden=!TAFK[tl];te.ontoggle=()=>te.open&&visTafsir(te,tl,sn,an);")
byt("Vi har ikke fundet en anerkendt tafsir på dansk endnu. Forklaringen er på det sprog, du vælger ovenfor.","Der er ingen forklaring (tafsir) på dansk eller engelsk her endnu. Vælger du et af de andre sprog ovenfor, kan du åbne en forklaring ved hvert vers.")
byt("const vt=e=>visTafsir(e,QS.ql,n,","const vt=e=>TAFK[QS.ql]&&visTafsir(e,QS.ql,n,")
byt("$('#qdn').hidden=window.NOUR_LANG!=='da';const l=QS.ql;","const l=QS.ql,tf=!!TAFK[l];$('#qdn').hidden=tf;$('#qtf').parentElement.hidden=!tf;$$('#ayat .qf').forEach(e=>e.hidden=!tf);")
s,n=re.subn(r"NOUR_V='\d+'",f"NOUR_V='{V}'",s);assert n==1
open(p,'w',encoding='utf8').write(s)
p=f'{R}/nour/sw.js';t=open(p,encoding='utf8').read();t,n=re.subn(r"nour-v\d+",C,t);assert n==1;open(p,'w',encoding='utf8').write(t)
KORT={'da':"Hele Koranen med recitation, oversættelser og tafsir på flere sprog.",'en':"The whole Quran with recitation, translations and tafsir in several languages.",'ar':"القرآن كاملًا مع التلاوة والترجمات والتفسير بعدة لغات.",'ur':"مکمل قرآن تلاوت، تراجم اور کئی زبانوں میں تفسیر کے ساتھ۔",'fa':"تمام قرآن با تلاوت، ترجمه‌ها و تفسیر به چند زبان.",'ku':"Tevahiya Quranê bi xwendin, werger û tefsîr bi çend zimanan.",'tr':"Tilavet, çeviriler ve birkaç dilde tefsirle Kur'an'ın tamamı."}
NY={'da':"Der er ingen forklaring (tafsir) på dansk eller engelsk her endnu. Vælger du et af de andre sprog ovenfor, kan du åbne en forklaring ved hvert vers.",
'en':"There is no explanation (tafsir) here in Danish or English yet. If you choose one of the other languages above, you can open an explanation at each verse.",
'ar':"لا يوجد هنا بعدُ تفسير بالدنماركية أو الإنجليزية. وإذا اخترت إحدى اللغات الأخرى أعلاه أمكنك فتح تفسير لكل آية.",
'ur':"یہاں ابھی ڈینش یا انگریزی میں تفسیر نہیں ہے۔ اگر آپ اوپر کوئی اور زبان چنیں تو ہر آیت کی وضاحت کھول سکتے ہیں۔",
'fa':"هنوز تفسیری به دانمارکی یا انگلیسی در اینجا نیست. اگر یکی از زبان‌های دیگر را در بالا انتخاب کنید، می‌توانید توضیح هر آیه را باز کنید.",
'ku':"Hîn li vir ravekirina (tefsîr) bi danîmarkî an îngilîzî tune ye. Heke tu li jor yek ji zimanên din hilbijêrî, tu dikarî ravekirina her ayetê vekî.",
'tr':"Burada henüz Danca veya İngilizce açıklama (tefsir) yok. Yukarıdan diğer dillerden birini seçerseniz her ayetin açıklamasını açabilirsiniz."}
nr=None
for l in ['da','en','ar','ur','fa','ku','tr']:
    p=f'{R}/nour/sprog/{l}.js';t=open(p,encoding='utf8').read();i,j=t.index('['),t.rindex(']')+1;A=json.loads(t[i:j])
    if l=='da':nr=[k for k,x in enumerate(A) if x=="Hele Koranen med recitation, oversættelser og tafsir på seks sprog."];assert len(nr)==1;nr=nr[0]
    A[nr]=KORT[l];A.append(NY[l]);open(p,'w',encoding='utf8').write(t[:i]+json.dumps(A,ensure_ascii=False,separators=(',',':'))+t[j:]);print(l,nr,len(A))
shutil.rmtree(f'{R}/cases/nour-quran/tafsir/en')
