# teksten om kilderne under en sura: hvilken forklaring der står hvor. Kun på den udgave, der har QuranEnc.com. python3 tafsirtekst.py <mappe>
import json,sys
R=sys.argv[1]
S={'da':(" Kort tafsir på arabisk: at-Tafsir al-Muyassar (King Fahd-komplekset, 1.0.1), også fra QuranEnc.com. Tafsir: Al-Mukhtasar fra Tafsir Center for Quranic Studies, på urdu Tafsir as-Saadi.",
" Vælger man arabisk, står at-Tafsir al-Muyassar under verset (King Fahd-komplekset, 1.0.1, også fra QuranEnc.com). Forklaringen (tafsir) er Al-Mukhtasar fra Tafsir Center for Quranic Studies (fra QuranEnc.com: arabisk, persisk og kurdisk 1.0.0 og tyrkisk 1.1.0), på urdu Tafsir as-Saadi."),
'en':(" In Arabic: at-Tafsir al-Muyassar (King Fahd Complex, 1.0.1), also from QuranEnc.com. Tafsir: Al-Mukhtasar by the Tafsir Center for Quranic Studies; in Urdu, Tafsir as-Saadi.",
" If you choose Arabic, at-Tafsir al-Muyassar is shown under the verse (King Fahd Complex, 1.0.1, also from QuranEnc.com). The explanation (tafsir) is Al-Mukhtasar by the Tafsir Center for Quranic Studies (from QuranEnc.com: Arabic, Persian and Kurdish 1.0.0 and Turkish 1.1.0); in Urdu it is Tafsir as-Saadi."),
'ar':(" المعنى بالعربية: التفسير الميسر (مجمع الملك فهد، 1.0.1)، من QuranEnc.com أيضًا. التفسير: المختصر في تفسير القرآن الكريم (مركز تفسير للدراسات القرآنية)، وبالأردية تفسير السعدي.",
" وعند اختيار العربية يظهر التفسير الميسر تحت الآية (مجمع الملك فهد، 1.0.1، من QuranEnc.com أيضًا). أما الشرح (التفسير) فهو المختصر في تفسير القرآن الكريم لمركز تفسير للدراسات القرآنية (من QuranEnc.com: العربية والفارسية والكردية 1.0.0 والتركية 1.1.0)، وبالأردية تفسير السعدي."),
'ur':(" عربی میں معنی: التفسیر المیسر (شاہ فہد کمپلیکس، 1.0.1)، یہ بھی QuranEnc.com سے۔ تفسیر: المختصر (مرکز تفسیر للدراسات القرآنیہ)، اردو میں تفسیر السعدی۔",
" اگر آپ عربی چنیں تو آیت کے نیچے التفسیر المیسر آتی ہے (شاہ فہد کمپلیکس، 1.0.1، یہ بھی QuranEnc.com سے)۔ وضاحت (تفسیر) مرکز تفسیر للدراسات القرآنیہ کی المختصر ہے (QuranEnc.com سے: عربی، فارسی اور کردی 1.0.0 اور ترکی 1.1.0)، اور اردو میں تفسیر السعدی۔"),
'fa':(" معنا به عربی: التفسیر المیسر (مجمع ملک فهد، 1.0.1)، آن هم از QuranEnc.com. تفسیر: المختصر (مرکز تفسیر مطالعات قرآنی)، و به اردو تفسیر السعدی.",
" اگر عربی را انتخاب کنید، التفسیر المیسر زیر آیه می‌آید (مجمع ملک فهد، 1.0.1، آن هم از QuranEnc.com). توضیح (تفسیر) المختصر از مرکز تفسیر مطالعات قرآنی است (از QuranEnc.com: عربی، فارسی و کردی 1.0.0 و ترکی 1.1.0) و به اردو تفسیر السعدی."),
'ku':(" Wate bi erebî: et-Tefsîr el-Muyesser (Kompleksa Qral Fehd, 1.0.1), ew jî ji QuranEnc.com. Tefsîr: Al-Mukhtasar (Tafsir Center for Quranic Studies), bi kurdî soranî; bi urdû Tefsîra es-Sedî.",
" Heke tu erebî hilbijêrî, et-Tefsîr el-Muyesser li bin ayetê xuya dibe (Kompleksa Qral Fehd, 1.0.1, ew jî ji QuranEnc.com). Ravekirin (tefsîr) Al-Mukhtasar a Tafsir Center for Quranic Studies e (ji QuranEnc.com: erebî, farisî û kurdî soranî 1.0.0 û tirkî 1.1.0); bi urdû Tefsîra es-Sedî ye."),
'tr':(" Arapça anlam: et-Tefsirü'l-Müyesser (Kral Fahd Kompleksi, 1.0.1), o da QuranEnc.com'dan. Tefsir: el-Muhtasar (Tafsir Center for Quranic Studies), Urducada Sadi tefsiri.",
" Arapçayı seçerseniz ayetin altında et-Tefsirü'l-Müyesser görünür (Kral Fahd Kompleksi, 1.0.1, o da QuranEnc.com'dan). Açıklama (tefsir), Tafsir Center for Quranic Studies'in el-Muhtasar'ıdır (QuranEnc.com'dan: Arapça, Farsça ve Kürtçe 1.0.0 ve Türkçe 1.1.0); Urducada Sadi tefsiridir.")}
for l,(a,b) in S.items():
    p=f'{R}/nour/sprog/{l}.js';s=open(p,encoding='utf8').read();i,j=s.index('['),s.rindex(']')+1;A=json.loads(s[i:j]);k=[n for n,x in enumerate(A) if x and a in x];g=[n for n,x in enumerate(A) if x and b in x]
    assert len(k)==1 or len(g)==1,(l,k,g)
    if k:A[k[0]]=A[k[0]].replace(a,b)
    open(p,'w',encoding='utf8').write(s[:i]+json.dumps(A,ensure_ascii=False,separators=(',',':'))+s[j:]);print(l,k or g)
p=f'{R}/nour/index.html';s=open(p,encoding='utf8').read();a,b=S['da']
if a in s:assert s.count(a)==1;s=s.replace(a,b);open(p,'w',encoding='utf8').write(s)
assert b in s
