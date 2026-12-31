# lægger kalenderens faste tekster ind i ordlisterne på alle syv sprog (samme rækkefølge). python3 ramsprog.py <mappe>
import json,sys
R=sys.argv[1]+'/nour/sprog/';S=['da','en','ar','ur','fa','ku','tr']
T=[
["30 lanterner til ramadan","30 lanterns for Ramadan","30 فانوسًا لرمضان","رمضان کے لیے 30 لالٹینیں","30 فانوس برای رمضان","30 fanos ji bo Remezanê","Ramazan için 30 fener"],
["Ramadan","Ramadan","رمضان","رمضان","رمضان","Remezan","Ramazan"],
["Tænd en lanterne hver aften. I hver er der en historie, en dua, en god gerning og noget at tale om ved iftar.","Light a lantern every evening. Each one holds a story, a dua, a good deed and something to talk about at iftar.","أضيئوا فانوسًا كل مساء. في كل فانوس قصة ودعاء وعمل طيب وموضوع للحديث عند الإفطار.","ہر شام ایک لالٹین روشن کریں۔ ہر لالٹین میں ایک کہانی، ایک دعا، ایک نیک کام اور افطار پر بات کرنے کے لیے کچھ ہے۔","هر شب یک فانوس روشن کنید. در هر فانوس یک داستان، یک دعا، یک کار خوب و موضوعی برای گفتگو سر افطار هست.","Her êvar fanosekê vêxin. Di her yekê de çîrokek, duayek, kareke baş û tiştek ji bo axaftina li ser fitarê heye.","Her akşam bir fener yakın. Her birinde bir hikâye, bir dua, bir iyilik ve iftarda konuşacak bir şey var."],
["Kalenderen kunne ikke hentes. Tjek internettet, og prøv igen.","The calendar could not be loaded. Check your internet connection and try again.","تعذّر تحميل التقويم. تحققوا من الإنترنت ثم حاولوا مرة أخرى.","کیلنڈر لوڈ نہیں ہو سکا۔ انٹرنیٹ چیک کریں اور دوبارہ کوشش کریں۔","تقویم بارگیری نشد. اینترنت را بررسی کنید و دوباره امتحان کنید.","Salname nehat barkirin. Înternetê kontrol bikin û dîsa biceribînin.","Takvim yüklenemedi. İnterneti kontrol edip yeniden deneyin."],
["Hvilken dag begynder ramadan hos jer?","Which day does Ramadan begin where you are?","في أي يوم يبدأ رمضان عندكم؟","آپ کے ہاں رمضان کس دن شروع ہوتا ہے؟","رمضان نزد شما چه روزی آغاز می‌شود؟","Remezan li cem we kîjan rojê dest pê dike?","Ramazan sizde hangi gün başlıyor?"],
["Efter kalenderen er det omkring","According to the calendar, it is around","حسب التقويم يكون ذلك في حدود","کیلنڈر کے مطابق یہ تقریباً اس دن ہے:","طبق تقویم، حدوداً در این روز است:","Li gorî salnameyê, nêzîkî vê rojê ye:","Takvime göre yaklaşık şu gün:"],
["Følg jeres moské. Den første lanterne tændes den aften, ved den første iftar. I kan altid rette dagen.","Follow your mosque. The first lantern is lit that evening, at the first iftar. You can always change the day.","اتبعوا مسجدكم. يُضاء الفانوس الأول في مساء ذلك اليوم عند أول إفطار. ويمكنكم تغيير اليوم في أي وقت.","اپنی مسجد کی پیروی کریں۔ پہلی لالٹین اسی شام، پہلے افطار پر روشن ہوتی ہے۔ آپ دن کبھی بھی بدل سکتے ہیں۔","از مسجد خود پیروی کنید. نخستین فانوس همان شب، هنگام اولین افطار روشن می‌شود. همیشه می‌توانید روز را تغییر دهید.","Li gorî mizgefta xwe bikin. Fanosa yekem wê êvarê, li fitara yekem tê vêxistin. Hûn her tim dikarin rojê biguherînin.","Caminize uyun. İlk fener o akşam, ilk iftarda yakılır. Günü istediğiniz zaman değiştirebilirsiniz."],
["Den første fastedag","The first day of fasting","أول يوم صيام","روزے کا پہلا دن","اولین روز روزه","Roja yekem a rojiyê","Orucun ilk günü"],
["Gem dagen","Save this day","احفظوا اليوم","دن محفوظ کریں","ذخیرهٔ روز","Rojê tomar bikin","Günü kaydet"],
["Prøv den første lanterne","Try the first lantern","جرّبوا الفانوس الأول","پہلی لالٹین آزمائیں","نخستین فانوس را امتحان کنید","Fanosa yekem biceribînin","İlk feneri deneyin"],
["Ramadan begynder","Ramadan begins","يبدأ رمضان","رمضان شروع ہوتا ہے","رمضان آغاز می‌شود","Remezan dest pê dike","Ramazan başlıyor"],
["Ramadan begynder omkring","Ramadan begins around","يبدأ رمضان في حدود","رمضان تقریباً اس دن شروع ہوگا:","رمضان حدوداً در این روز آغاز می‌شود:","Remezan nêzîkî vê rojê dest pê dike:","Ramazan yaklaşık şu gün başlıyor:"],
["Ramadan er slut for i år. I kan stadig åbne alle lanternerne.","Ramadan is over for this year. You can still open all the lanterns.","انتهى رمضان لهذا العام. وما زال بإمكانكم فتح جميع الفوانيس.","اس سال کا رمضان ختم ہو گیا۔ آپ اب بھی تمام لالٹینیں کھول سکتے ہیں۔","رمضان امسال به پایان رسید. هنوز می‌توانید همهٔ فانوس‌ها را باز کنید.","Remezana îsal qediya. Hûn hîn jî dikarin hemû fanosan vekin.","Bu yılki Ramazan sona erdi. Tüm fenerleri hâlâ açabilirsiniz."],
["I aften:","This evening:","هذا المساء:","آج شام:","امشب:","Vê êvarê:","Bu akşam:"],
["Aften","Evening","مساء اليوم","شام","شامگاه روز","Êvara","akşam"],
["Åbn aftenens lanterne","Open this evening's lantern","افتحوا فانوس هذا المساء","آج شام کی لالٹین کھولیں","فانوس امشب را باز کنید","Fanosa vê êvarê vekin","Bu akşamın fenerini açın"],
["Tænd aftenens lanterne","Light this evening's lantern","أضيئوا فانوس هذا المساء","آج شام کی لالٹین روشن کریں","فانوس امشب را روشن کنید","Fanosa vê êvarê vêxin","Bu akşamın fenerini yakın"],
["Ret dagen","Change the day","تغيير اليوم","دن بدلیں","تغییر روز","Rojê biguherînin","Günü değiştir"],
["Har I misset en aften, kan I altid tænde den senere. Intet går tabt.","If you missed an evening, you can always light it later. Nothing is lost.","إن فاتكم مساء فيمكنكم إضاءة فانوسه لاحقًا. لا يضيع شيء.","اگر کوئی شام رہ جائے تو آپ اسے بعد میں بھی روشن کر سکتے ہیں۔ کچھ ضائع نہیں ہوتا۔","اگر شبی را از دست دادید، همیشه می‌توانید بعداً روشنش کنید. چیزی از دست نمی‌رود.","Heke êvarek ji destê we çûbe, hûn her tim dikarin paşê wê vêxin. Tiştek winda nabe.","Bir akşamı kaçırdıysanız, onu her zaman sonra yakabilirsiniz. Hiçbir şey kaybolmaz."],
["Den 30. lanterne er kun til de år, hvor ramadan bliver 30 dage.","The 30th lantern is only for the years when Ramadan has 30 days.","الفانوس الثلاثون هو فقط للسنوات التي يكون فيها رمضان ثلاثين يومًا.","30ویں لالٹین صرف ان سالوں کے لیے ہے جب رمضان 30 دن کا ہو۔","فانوس سی‌ام فقط برای سال‌هایی است که رمضان 30 روز باشد.","Fanosa 30. tenê ji bo wan salan e ku Remezan 30 roj be.","30. fener yalnızca Ramazan'ın 30 gün olduğu yıllar içindir."],
["Børn behøver ikke at faste for at være med.","Children do not need to fast to join in.","لا يحتاج الأطفال إلى الصيام ليشاركوا.","بچوں کو شامل ہونے کے لیے روزہ رکھنا ضروری نہیں۔","کودکان برای همراهی لازم نیست روزه بگیرند.","Ne hewce ye ku zarok ji bo beşdarbûnê rojî bigirin.","Çocukların katılmak için oruç tutması gerekmez."],
["Den kan tændes","It can be lit on","يمكن إضاءته يوم","اسے اس دن روشن کیا جا سکتا ہے:","می‌توان آن را در این روز روشن کرد:","Di vê rojê de dikare were vêxistin:","Şu gün yakılabilir:"],
["Aftenens dua","This evening's dua","دعاء هذا المساء","آج شام کی دعا","دعای امشب","Duaya vê êvarê","Bu akşamın duası"],
["En dua at lære","A dua to learn","دعاء نتعلّمه","سیکھنے کے لیے ایک دعا","دعایی برای یادگیری","Duayek ji bo fêrbûnê","Öğrenilecek bir dua"],
["En god gerning","A good deed","عمل طيب","ایک نیک کام","یک کار خوب","Kareke baş","Bir iyilik"],
["Tal om det ved iftar","Talk about it at iftar","تحدّثوا عنه عند الإفطار","افطار پر اس بارے میں بات کریں","سر افطار درباره‌اش گفتگو کنید","Li ser fitarê behsa wê bikin","İftarda bunu konuşun"],
["Det har vi gjort","We did it","لقد فعلناه","ہم نے یہ کر لیا","انجامش دادیم","Me ew kir","Bunu yaptık"],
["I aften er det nat #. Det er en af de nætter, hvor vi leder efter Laylat al-Qadr.","Tonight is night #. It is one of the nights when we look for Laylat al-Qadr.","الليلة هي ليلة #. وهي من الليالي التي نتحرّى فيها ليلة القدر.","آج #ویں رات ہے۔ یہ ان راتوں میں سے ہے جن میں ہم لیلۃ القدر تلاش کرتے ہیں۔","امشب شب # است. یکی از شب‌هایی است که در آن به دنبال شب قدر می‌گردیم.","Îşev şeva #. e. Ew yek ji wan şevan e ku em li Şeva Qedrê digerin.","Bu gece #. gece. Kadir Gecesi'ni aradığımız gecelerden biri."],
["Når man har brudt fasten","After breaking the fast","بعد الإفطار","روزہ افطار کرنے کے بعد","پس از افطار","Piştî vekirina rojiyê","Orucu açtıktan sonra"],
["Når man leder efter Laylat al-Qadr","When looking for Laylat al-Qadr","عند تحرّي ليلة القدر","لیلۃ القدر تلاش کرتے وقت","هنگام جستجوی شب قدر","Dema ku li Şeva Qedrê digerin","Kadir Gecesi'ni ararken"],
["Tørsten er væk, kroppen har fået vand igen, og belønningen er sikker, hvis Allah vil.","The thirst is gone, the body has had water again, and the reward is certain, if Allah wills.","زال العطش وارتوى الجسم وثبت الأجر إن شاء الله.","پیاس بجھ گئی، جسم کو پانی مل گیا، اور اگر اللہ نے چاہا تو اجر ثابت ہو گیا۔","تشنگی رفت، بدن سیراب شد و اگر الله بخواهد پاداش ثابت شد.","Tîbûn çû, laş dîsa av girt û eger Allah bixwaze xelat misoger e.","Susuzluk gitti, beden suya kandı ve Allah dilerse ecir kesinleşti."],
["O Allah, Du tilgiver, og Du elsker at tilgive, så tilgiv mig.","O Allah, You forgive and You love to forgive, so forgive me.","يا الله، أنت تعفو وتحب العفو، فاعف عني.","اے اللہ! تو معاف کرنے والا ہے اور معاف کرنے کو پسند کرتا ہے، پس مجھے معاف فرما۔","خدایا، تو می‌بخشی و بخشیدن را دوست داری، پس مرا ببخش.","Ya Allah, Tu lêborîner î û ji lêborînê hez dikî, vêca min bibore.","Allah'ım, Sen affedicisin, affetmeyi seversin, beni affet."],
["Eid mubarak","Eid mubarak","عيد مبارك","عید مبارک","عید مبارک","Cejna we pîroz be","Bayramınız mübarek olsun"],
["Tænd en lanterne hver aften","Light a lantern every evening","أضيئوا فانوسًا كل مساء","ہر شام ایک لالٹین روشن کریں","هر شب یک فانوس روشن کنید","Her êvar fanosekê vêxin","Her akşam bir fener yakın"],
]
assert all(len(t)==7 for t in T)
L={}
for l in S:
    s=open(R+l+'.js',encoding='utf8').read();a=s.index('[');b=s.rindex(']')+1;L[l]=[s[:a],json.loads(s[a:b]),s[b:]]
n0=len(L['da'][1]);ny=0
for t in T:
    if t[0] in L['da'][1]:
        i=L['da'][1].index(t[0]);print('findes:',t[0],'→',[L[l][1][i] for l in S[1:]])
        for l,x in zip(S[1:],t[1:]):
            if not L[l][1][i]:L[l][1][i]=x
        if '--ret' in sys.argv:
            for l,x in zip(S,t):L[l][1][i]=x
        continue
    for l,x in zip(S,t):L[l][1].append(x)
    ny+=1
assert len({len(L[l][1]) for l in S})==1
for l in S:open(R+l+'.js','w',encoding='utf8').write(L[l][0]+json.dumps(L[l][1],ensure_ascii=False,separators=(',',':'))+L[l][2])
print('nye',ny,'i alt',len(L['da'][1]),'før',n0)
