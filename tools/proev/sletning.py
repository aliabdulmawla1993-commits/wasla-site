# hvornår gennemlæsninger bliver slettet: teksten på /gennemlaes/, under Privatliv og kontakt, og selve sletningen på serveren. python3 sletning.py <mappe>
import json,sys,re
R=sys.argv[1]
GL={'da':("Vi bruger det kun til at gennemgå og rette Mit Nour, og vi sletter det, når vi ikke skal bruge det mere.","Vi bruger det kun til at gennemgå og rette Mit Nour og sletter det igen, når rettelserne er gennemgået, senest efter et år."),
'en':("We use it only to review and correct Mit Nour, and we delete it when we no longer need it.","We use it only to review and correct Mit Nour, and we delete it once the corrections have been reviewed, after one year at the latest."),
'ar':("نستعمله لمراجعة Mit Nour وتصحيحه فقط، ونحذفه عندما لا نحتاج إليه.","نستعمله لمراجعة Mit Nour وتصحيحه فقط، ونحذفه بعد أن نراجع التصحيحات، وبعد سنة على الأكثر."),
'ur':("ہم اسے صرف Mit Nour کا جائزہ لینے اور اسے درست کرنے کے لیے استعمال کرتے ہیں، اور جب اس کی ضرورت نہ رہے تو حذف کر دیتے ہیں۔","ہم اسے صرف Mit Nour کا جائزہ لینے اور اسے درست کرنے کے لیے استعمال کرتے ہیں، اور درستیوں کا جائزہ لینے کے بعد حذف کر دیتے ہیں، زیادہ سے زیادہ ایک سال میں۔"),
'fa':("از آن فقط برای بازبینی و اصلاح Mit Nour استفاده می‌کنیم و وقتی دیگر لازم نباشد، حذفش می‌کنیم.","از آن فقط برای بازبینی و اصلاح Mit Nour استفاده می‌کنیم و پس از بررسی اصلاح‌ها، حداکثر پس از یک سال، حذفش می‌کنیم."),
'ku':("Em wê tenê ji bo kontrol û rastkirina Mit Nour bi kar tînin, û dema ku êdî hewce nebe, em wê jê dibin.","Em wê tenê ji bo kontrol û rastkirina Mit Nour bi kar tînin, û piştî ku me rastkirin kontrol kirin, herî dereng piştî salekê, em wê jê dibin."),
'tr':("Bunu yalnızca Mit Nour'u gözden geçirmek ve düzeltmek için kullanırız, artık gerekmediğinde sileriz.","Bunu yalnızca Mit Nour'u gözden geçirmek ve düzeltmek için kullanırız; düzeltmeler incelendikten sonra, en geç bir yıl sonra sileriz.")}
p=f'{R}/gennemlaes/index.html' if len(sys.argv)<3 else sys.argv[2];s=open(p,encoding='utf8').read()
for l,(a,b) in GL.items():
    assert s.count(a)+s.count(b)==1,(l,s.count(a),s.count(b));s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s);print('gennemlæsning ok')
if len(sys.argv)>2:sys.exit()
# under Privatliv og kontakt, lige før "Skriv til os via ..."
P={'da':("Skriv til os via wasla.dk","Retter du tekster på siden Gennemlæsning, gemmer vi det, du sender, til rettelserne er gennemgået, højst et år. "),
'en':("Write to us via wasla.dk","If you correct texts on the Review page, we keep what you send until the corrections have been reviewed, for one year at most. "),
'ar':("اكتب لنا عبر wasla.dk","إذا صحّحت نصوصًا في صفحة «مراجعة النصوص»، نحتفظ بما ترسله حتى نراجع التصحيحات، ولمدة سنة على الأكثر. "),
'ur':("wasla.dk کے ذریعے لکھیں","اگر آپ «متن کا جائزہ» کے صفحے پر متن درست کریں تو جو آپ بھیجتے ہیں اسے ہم درستیوں کا جائزہ لینے تک رکھتے ہیں، زیادہ سے زیادہ ایک سال۔ "),
'fa':("از طریق wasla.dk برای ما بنویسید","اگر در صفحهٔ «بازبینی متن‌ها» متنی را اصلاح کنید، آنچه می‌فرستید تا بررسی اصلاح‌ها، حداکثر یک سال، نگه داشته می‌شود. "),
'ku':("Bi rêya wasla.dk ji me re binivîse","Heke tu li rûpela «Kontrola nivîsan» nivîsan rast bikî, em tiştê ku tu dişînî heta ku me rastkirin kontrol kirin diparêzin, herî zêde salekê. "),
'tr':("wasla.dk üzerinden bize yaz","“Metin incelemesi” sayfasında metin düzeltirsen, gönderdiklerini düzeltmeler incelenene kadar, en fazla bir yıl saklarız. ")}
def L(l):
    t=open(f'{R}/nour/sprog/{l}.js',encoding='utf8').read();return t,t.index('['),t.rindex(']')+1
t,i,j=L('da');D=json.loads(t[i:j]);k=[n for n,x in enumerate(D) if x and x.startswith('Nour har ingen konto, ingen reklamer og ingen sporing. Sprog, fremgang og din placering')];assert len(k)==1;k=k[0]
for l,(a,b) in P.items():
    t,i,j=L(l);A=json.loads(t[i:j]);x=A[k];assert x.count(a)==1,(l,x)
    if b not in x:A[k]=x.replace(a,b+a)
    open(f'{R}/nour/sprog/{l}.js','w',encoding='utf8').write(t[:i]+json.dumps(A,ensure_ascii=False,separators=(',',':'))+t[j:])
    if l=='da':ny=A[k]
p=f'{R}/nour/index.html';s=open(p,encoding='utf8').read()
if ny not in s:assert s.count(D[k])==1;s=s.replace(D[k],ny);open(p,'w',encoding='utf8').write(s)
print('privatliv ok, plads',k)
# serveren
p=f'{R}/nour/svar.php';s=open(p,encoding='utf8').read()
if 'function ryd(' not in s:
    a="function ud($k,$o){http_response_code($k);echo json_encode($o);exit;}\n";assert s.count(a)==1
    s=s.replace(a,a+"""// gennemlæsninger, der er over et år gamle, slettes, hver gang der kommer et nyt svar. Alle andre linjer bliver stående, som de er
function ryd($f,$foer){ $h=@fopen($f,'r+'); if(!$h||!flock($h,LOCK_EX)) return; $ud=''; $n=0;
 while(($l=fgets($h))!==false){ $j=json_decode($l,true); $t=is_array($j)&&($j['type']??'')==='gennemlaesning'&&is_string($j['tid']??null)?strtotime($j['tid']):false; if($t!==false&&$t<$foer){$n++;continue;} $ud.=$l; }
 if($n){ rewind($h); if(fwrite($h,$ud)===strlen($ud)){ fflush($h); ftruncate($h,strlen($ud)); } } flock($h,LOCK_UN); fclose($h); }
""")
    a="ud($r?200:500,['ok'=>(bool)$r]);";assert s.count(a)==1
    s=s.replace(a,"if($r) ryd(\"$m/svar.jsonl\",time()-365*86400);\n"+a);open(p,'w',encoding='utf8').write(s)
print('server ok')
