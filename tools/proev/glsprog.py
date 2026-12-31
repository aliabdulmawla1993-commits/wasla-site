# lægger linket til /gennemlaes/ ind på siden og teksten i ordlisterne på alle syv sprog. python3 glsprog.py <mappe>
import json,sys,re
R=sys.argv[1];T={'da':'Er du imam eller islamlærer? Eller er urdu, persisk, kurdisk eller tyrkisk dit modersmål? Hjælp os med at læse teksterne igennem.',
'en':'Are you an imam or a teacher of Islam? Or is Urdu, Persian, Kurdish or Turkish your mother tongue? Help us review the texts.',
'ar':'هل أنت إمام أو معلم تربية إسلامية؟ أو هل لغتك الأم الأردية أو الفارسية أو الكردية أو التركية؟ ساعدنا في مراجعة النصوص.',
'ur':'کیا آپ امام یا اسلامی استاد ہیں؟ یا اردو، فارسی، کردی یا ترکی آپ کی مادری زبان ہے؟ متن کا جائزہ لینے میں ہماری مدد کریں۔',
'fa':'امام یا معلم دینی هستید؟ یا زبان مادری شما اردو، فارسی، کردی یا ترکی است؟ در بازبینی متن\u200cها به ما کمک کنید.',
'ku':'Tu îmam an mamosteyê olî yî? An zimanê te yê dayikê urdû, farisî, kurdî an tirkî ye? Alîkariya me bike ku em nivîsan kontrol bikin.',
'tr':'İmam veya din öğretmeni misiniz? Ya da ana diliniz Urduca, Farsça, Kürtçe veya Türkçe mi? Metinleri gözden geçirmemize yardım edin.'}
# den tidligere ordlyd byttes ud på sin plads, så rækkefølgen i listerne er den samme
GL={'da':'Er du imam eller islamlærer, eller er et af sidens andre sprog dit modersmål? Hjælp os med at læse teksterne igennem.',
'en':"Are you an imam or a teacher of Islam, or is one of the site's other languages your mother tongue? Help us review the texts.",
'ar':'هل أنت إمام أو معلم تربية إسلامية، أو إحدى لغات الموقع لغتك الأم؟ ساعدنا في مراجعة النصوص.',
'ur':'کیا آپ امام یا اسلامی استاد ہیں، یا سائٹ کی کوئی زبان آپ کی مادری زبان ہے؟ متن کا جائزہ لینے میں ہماری مدد کریں۔',
'fa':'امام یا معلم دینی هستید، یا یکی از زبان\u200cهای سایت زبان مادری شماست؟ در بازبینی متن\u200cها به ما کمک کنید.',
'ku':'Tu îmam an mamosteyê olî yî, an yek ji zimanên malperê zimanê te yê dayikê ye? Alîkariya me bike ku em nivîsan kontrol bikin.',
'tr':'İmam veya din öğretmeni misiniz, ya da sitedeki dillerden biri ana diliniz mi? Metinleri gözden geçirmemize yardım edin.'}
n=set()
for l,t in T.items():
    p=f'{R}/nour/sprog/{l}.js';s=open(p,encoding='utf8').read();i,j=s.index('['),s.rindex(']')+1;A=json.loads(s[i:j])
    if GL[l] in A:A[A.index(GL[l])]=t
    if t not in A:A.append(t)
    n.add((len(A),A.index(t)));open(p,'w',encoding='utf8').write(s[:i]+json.dumps(A,ensure_ascii=False,separators=(',',':'))+s[j:])
assert len(n)==1,n;print('antal og plads på alle sprog',n)
p=f'{R}/nour/index.html';s=open(p,encoding='utf8').read()
if GL['da'] in s:s=s.replace(GL['da'],T['da']);open(p,'w',encoding='utf8').write(s)
if '/gennemlaes/' not in s:
    a='Vi gemmer kun dine valg, din tekst, sproget og tidspunktet.</p></form>\n</div></section>';assert s.count(a)==1
    s=s.replace(a,a.replace('\n</div>',f'\n<p class="gla"><a href="/gennemlaes/">{T["da"]}</a></p>\n</div>'))
    a='og kan afvige fra din lokale moskés kalender.</details>';assert s.count(a)==1
    s=s.replace(a,a.replace('</details>',f'<p class="gla"><a href="/gennemlaes/">{T["da"]}</a></p></details>'))
    a='.tale{margin:0 0 14px}';assert s.count(a)==1
    s=s.replace(a,'.gla{margin:16px 0 0}.gla a{display:inline-block;padding:10px 0;color:var(--gold);font-weight:700;line-height:1.5}'+a)
    open(p,'w',encoding='utf8').write(s)
