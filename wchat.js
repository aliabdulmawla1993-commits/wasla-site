/* Wasla-assistent: chat og mødebooking på wasla.dk (ingen nøgler, kører i browseren) */
(function(){
if(window.__wchat)return;window.__wchat=1;
var FORM='https://docs.google.com/forms/d/e/1FAIpQLScw_bkQncbWB_L1-tOPuCHmiWe8b0I_RMz8Nk7XDziTE82Jlw/formResponse',FIELD='entry.1793443643',WA='4560484470';
function L(){var l=(document.documentElement.lang||'da').slice(0,2);return l==='ar'?'ar':(l==='en'||l==='ku'||l==='tr')?'en':'da'}
var T={
da:{title:'Wasla-assistent',sub:'Automatisk assistent · Ali får samtalen',hi:'Hej! Jeg er Waslas assistent. Hvad kan jeg hjælpe med?',ph:'Skriv dit spørgsmål …',send:'Send',
chips:['Priser','Hjemmeside','Bogføring','Book et møde','Tal med et menneske'],
book:'Book et møde',bookq:'Vælg en dag til et gratis møde på 20 minutter (telefon eller video):',timeq:'Vælg et tidspunkt:',nameq:'Hvad hedder du, og hvilket nummer kan vi ringe på?',name:'Navn',tel:'Telefon',firm:'Virksomhed (valgfri)',confirm:'Send ønsket',
booked:function(d){return 'Tak! Ali har fået dit ønske om '+d+'. Tiden gælder, når han har bekræftet den. Du kan også skrive på WhatsApp, hvis noget ændrer sig.'},
unconf:function(d){return 'Dit ønske om '+d+' er sendt fra din browser, men vi kan ikke bekræfte, at det er kommet frem. Skriv på WhatsApp for at være sikker.'},
human:'Skriv til os på WhatsApp, så får Ali beskeden. Du kan også ringe på +45\u00a060\u00a048\u00a044\u00a070.',wa:'Åbn WhatsApp',call:'Ring nu',
fallback:'Det kan jeg ikke svare sikkert på. Book et kort møde, eller skriv direkte til Ali på WhatsApp, så får du et præcist svar.',
err:'Beskeden kunne ikke sendes. Skriv i stedet på WhatsApp.',days:['søn','man','tir','ons','tor','fre','lør'],at:'kl.',open:'Chat med Wasla'},
en:{title:'Wasla assistant',sub:'Automated assistant · Ali gets the conversation',hi:'Hi! I am Wasla\'s assistant. How can I help?',ph:'Type your question …',send:'Send',
chips:['Prices','Website','Bookkeeping','Book a meeting','Talk to a person'],
book:'Book a meeting',bookq:'Pick a day for a free 20-minute meeting (phone or video):',timeq:'Pick a time:',nameq:'What is your name, and which number can we call?',name:'Name',tel:'Phone',firm:'Company (optional)',confirm:'Send request',
booked:function(d){return 'Thank you! Ali has received your request for '+d+'. The time is fixed once he has confirmed it. You can also message us on WhatsApp if anything changes.'},
unconf:function(d){return 'Your request for '+d+' was sent from your browser, but we cannot confirm that it arrived. Message us on WhatsApp to be sure.'},
human:'Message us on WhatsApp and Ali will get your message. You can also call +45\u00a060\u00a048\u00a044\u00a070.',wa:'Open WhatsApp',call:'Call now',
fallback:'I cannot answer that for sure. Book a short meeting or message Ali on WhatsApp for an exact answer.',
err:'The message could not be sent. Please use WhatsApp instead.',days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],at:'at',open:'Chat with Wasla'},
ar:{title:'مساعد وصلة',sub:'مساعد آلي · تصل المحادثة إلى علي',hi:'أهلاً! أنا مساعد وصلة. كيف أستطيع مساعدتك؟',ph:'اكتب سؤالك …',send:'إرسال',
chips:['الأسعار','موقع إلكتروني','مسك الدفاتر','احجز اجتماعاً','تحدث مع شخص'],
book:'احجز اجتماعاً',bookq:'اختر يوماً لاجتماع مجاني مدته 20 دقيقة (هاتف أو فيديو):',timeq:'اختر الوقت:',nameq:'ما اسمك، وما الرقم الذي نتصل به؟',name:'الاسم',tel:'الهاتف',firm:'الشركة (اختياري)',confirm:'أرسل الطلب',
booked:function(d){return 'شكراً! وصل إلى علي طلبك لموعد '+d+'. يصبح الموعد مؤكداً بعد أن يؤكده. يمكنك أيضاً مراسلتنا على واتساب إذا تغير شيء.'},
unconf:function(d){return 'أُرسل طلبك لموعد '+d+' من متصفحك، لكن لا يمكننا التأكد من وصوله. راسلنا على واتساب للتأكد.'},
human:'راسلنا على واتساب وستصل رسالتك إلى علي. أو اتصل على ‎+45\u00a060\u00a048\u00a044\u00a070.',wa:'افتح واتساب',call:'اتصل الآن',
fallback:'لا أستطيع الإجابة على ذلك بدقة. احجز اجتماعاً قصيراً أو راسل علي على واتساب.',
err:'تعذر إرسال الرسالة. استخدم واتساب بدلاً من ذلك.',days:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],at:'الساعة',open:'تحدث مع وصلة'}};
/* vidensbase: [nøgleord, svar pr. sprog, link]. Linket er det samme på alle sprog eller et pr. sprog: S(dansk side, engelsk og arabisk side) */
function S(d,e){return{da:d,en:'en/'+e,ar:'ar/'+e}}
var KB=[
[/pris|koster|price|cost|pakke|alt-?i-?[ée]n|all-?in-?one|rabat|discount|\bpackages?\b|سعر|أسعار|باق[ةا]|خصم|^\s*بكم|(^|[\s،؟])كم(?=[\s؟،!.]|$)/i,{
da:'Månedspakker (0 kr. i opstart, alle priser er ekskl. moms):\n• Synlig 1.795 kr./md. – Google-profil, anmeldelser, NFC-skilt\n• Alt-i-én 3.495 kr./md. – ny hjemmeside med booking, fotodag, 3 opslag/uge\n• Vækst 6.995 kr./md. – 5 opslag/uge, 1 video/md., lokale sider\n• Komplet 11.995 kr./md. – alt inkl. bogføring og 1 opslag om dagen\nDu kan også bygge din egen pakke og få op til 15 % rabat.\n\nKun hjemmeside? Fra 9.495 kr. én gang.\nKun QR-menu? 1.995 kr. én gang og 95 kr./md.\nKun sociale medier? Fra 795 kr./md. uden binding.',
en:'Monthly packages (DKK 0 setup, all prices excl. VAT):\n• Visible DKK 1,795/mo – Google profile, reviews, NFC sign\n• All-in-one DKK 3,495/mo – new website with booking, photo day, 3 posts/week\n• Growth DKK 6,995/mo – 5 posts/week, 1 video/mo, local pages\n• Complete DKK 11,995/mo – everything incl. bookkeeping and 1 post a day\nYou can also build your own package with up to 15% off.\n\nWebsite only? From DKK 9,495 one-off.\nQR menu only? DKK 1,995 one-off and DKK 95/mo.\nJust social media? From DKK 795/mo, no commitment.',
ar:'الباقات الشهرية (0 كرونة للبدء، وكل الأسعار بدون الضريبة):\n• مرئي 1.795 كرونة/شهر\n• الكل في واحد 3.495 كرونة/شهر – موقع جديد مع حجز\n• نمو 6.995 كرونة/شهر\n• كامل 11.995 كرونة/شهر – يشمل مسك الدفاتر\n\nموقع فقط؟ من 9.495 كرونة مرة واحدة.\nقائمة QR فقط؟ 1.995 كرونة مرة واحدة و95 كرونة/شهر.'},S('priser/','prices/')],
[/\bqr\b|menukort|menukart|\bmenu(en|er|s)?\b|قائمة(?! ?(ال)?[أا]سعار)|منيو/i,{
da:'Kun QR-menuen koster 1.995 kr. én gang og derefter 95 kr./md. (ekskl. moms). Vi skriver menukortet ind på dansk, engelsk og arabisk, op til 100 retter, og I får QR-skilte til alle borde. Vi retter priser og retter, når I skriver. De 95 kr. kan opsiges med 1 måneds varsel.\n\nKøber I en ny hjemmeside, er QR-menuen med. Og et QR-skilt kan I lave gratis selv.',
en:'The QR menu on its own costs DKK 1,995 one-off, then DKK 95/mo (excl. VAT). We type in your menu in Danish, English and Arabic, up to 100 dishes, and you get QR signs for every table. We change prices and dishes when you write to us. The DKK 95 can be cancelled with 1 month’s notice.\n\nIf you buy a new website, the QR menu is included. And you can make a QR sign yourself for free.',
ar:'قائمة QR وحدها تكلف 1.995 كرونة مرة واحدة، ثم 95 كرونة/شهر (بدون الضريبة). نُدخل قائمتكم بالدنماركية والإنجليزية والعربية، حتى 100 طبق، مع لافتات QR لكل الطاولات. ونعدّل الأسعار والأطباق عندما تكتبون إلينا. يمكن الإلغاء بإشعار مدته شهر.\n\nوإذا اشتريتم موقعاً جديداً فقائمة QR ضمنه. ويمكنكم صنع لافتة QR بأنفسكم مجاناً.'},'qr-menu/'],
[/\b3d\b|3d-|dukkehus|ejendom|mægler|boligfilm|\bbolig(en|er|erne)?\b|nybyggeri|real estate|estate agent|apartment|propert(y|ies)|عقار|شقة|وسيط/i,{
da:'En bolig i 3D koster 1.995 kr. pr. bolig ekskl. moms. Har I 10 sager eller flere om måneden, er den 1.495 kr. Vi bygger den ud fra jeres plantegning og fotos, og køberen går rundt i boligen på mobilen uden app. Nybyggeri og hele ejendomme får en pris, når vi har set tegningerne.\n\nPrøv demoerne: et tårn, hvor man løfter en etage ud, en boligfilm og en stue, du selv kan indrette.',
en:'A home in 3D costs DKK 1,995 per home excl. VAT, or DKK 1,495 if you have 10 or more listings a month. We build it from your floor plan and photos, and buyers walk around the home on their phone without an app. New builds and whole buildings get a price once we have seen the drawings.\n\nTry the demos: a tower where you lift out a floor, a property film and a living room you can furnish yourself.',
ar:'المنزل بتقنية 3D يكلف 1.995 كرونة لكل منزل بدون الضريبة، أو 1.495 كرونة لمن لديه 10 عقارات أو أكثر شهرياً. نبنيه من المخطط والصور، ويتجول المشتري فيه من هاتفه دون تطبيق. أما المشاريع الجديدة والمباني الكاملة فنحدد سعرها بعد الاطلاع على الرسومات.'},'cases/maegler.html'],
[/hjemmeside|website|web-?side|(virker|på) .{0,8}\bmobil|\bpages\b|\bsider?\b|webshop|web ?shop|online ?shop|booking|موقع/i,{
da:'Hjemmeside: fra 9.495 kr. engang (op til 5 sider, mobilvenlig, op til 2 sprog), drift fra 245 kr./md. Eller som del af Alt-i-én til 3.495 kr./md. med booking og 0 kr. i opstart. Priserne er ekskl. moms. Siden og domænet er jeres, når de er betalt. Se vores skabeloner for hver branche.',
en:'Website: from DKK 9,495 one-off (up to 5 pages, mobile-friendly, up to 2 languages), hosting from DKK 245/mo. Or included in All-in-one at DKK 3,495/mo with booking and DKK 0 setup. Prices excl. VAT. The site and domain are yours once they are paid for.',
ar:'موقع إلكتروني: من 9.495 كرونة مرة واحدة، والتشغيل من 245 كرونة/شهر. أو ضمن باقة الكل في واحد بـ 3.495 كرونة/شهر مع الحجز. الأسعار بدون الضريبة. الموقع والدومين ملككم بعد دفع ثمنهما.'},S('hjemmesider/','websites/')],
[/bogf|bogholder|regnskab|\bmoms|bilag|\bbank|\bløn|bookkeep|accounting|accountant|\bvat\b|payroll|دفاتر|محاسب|ضريبة/i,{
da:'Bogføring fra 2.395 kr./md. (opsætning 5.795 kr.). Du sender bilag på mail eller WhatsApp, banken kobles på jeres bogføringssystem (e-conomic, Dinero m.fl.), AI læser bilagene, og Ali gennemgår selv hver post. Momsen er klar til godkendelse. Løn fra 445 kr./md. Priserne er ekskl. moms. Vi er ikke revisorer.',
en:'Bookkeeping from DKK 2,395/mo (setup DKK 5,795). Send receipts by email or WhatsApp; your bank connects to your bookkeeping system; AI reads receipts and Ali checks every entry himself. Payroll from DKK 445/mo. Prices excl. VAT. We are not auditors.',
ar:'مسك الدفاتر من 2.395 كرونة/شهر (الإعداد 5.795 كرونة). ترسلون الإيصالات عبر البريد أو واتساب، ويراجع علي كل قيد بنفسه. الرواتب من 445 كرونة/شهر. الأسعار بدون الضريبة.'},S('bogfoering/','bookkeeping/')],
[/cvr|stift|opretter i\b.{0,12}(virksomhed|firma|selskab)|start(e)? (en |et )?(virksomhed|firma|selskab)|start a (company|business)|opret(te)? (en |et )?(virksomhed|firma|selskab|cvr)|enkeltmand|تأسيس/i,{
da:'Vi hjælper ikke med at oprette virksomhed lige nu. Du gør det selv på virk.dk med MitID. Når du er i gang, klarer vi gerne hjemmeside, Google-profil og sociale medier.',
en:'We do not help with registering a company right now. You can do it yourself at virk.dk with MitID. Once you are up and running, we are happy to handle your website, Google profile and social media.',
ar:'لا نقدّم حالياً المساعدة في تأسيس الشركات. يمكنك التسجيل بنفسك على virk.dk باستخدام MitID. وبعدها يسعدنا أن نتولى الموقع وملف جوجل ووسائل التواصل.'},S('hjemmesider/','websites/')],
[/google|anmeld|review|\bseo\b|\bkort\b|\bmaps\b|جوجل|تقييم/i,{
da:'Google og anmeldelser 1.795 kr./md. ekskl. moms (pakken Synlig): vi sætter jeres Google-profil op fra bunden, laver 2 opslag om måneden, svarer på jeres anmeldelser, normalt inden for 48 timer, og I får en anmeldelsesstander og 2 NFC/QR-kort med jeres logo. Tag det gratis tjek på 3 minutter for at se, hvor I står.',
en:'Google and reviews DKK 1,795/mo excl. VAT (the Visible package): we set up your Google profile, post twice a month, reply to your reviews, normally within 48 hours, and you get a review stand and 2 NFC/QR cards with your logo.',
ar:'جوجل والتقييمات 1.795 كرونة/شهر بدون الضريبة (باقة مرئي): نجهز ملفكم على جوجل، وننشر مرتين شهرياً، ونرد على تقييماتكم، عادةً خلال 48 ساعة، مع حامل تقييمات وبطاقتي NFC/QR.'},{da:'google-profil/',en:'en/google-profile/',ar:'ar/google-profile/'}],
[/\bso-?me\b|sociale|facebook|instagram|tiktok|opslag|reels|stories|social|انستغرام|إنستغرام|فيسبوك|تيك|التواصل/i,{
da:'Vi står for jeres sociale medier: Facebook, Instagram og TikTok. Ingen binding, 0 kr. i opstart. Priserne er ekskl. moms:\n• Start 795 kr./md. – 3 opslag + 3 stories om ugen\n• Vækst 1.495 kr./md. – 5 opslag/uge, daglige stories, 2 reels/uge, svar på kommentarer\n• Fuld kontrol 2.495 kr./md. – dagligt opslag, 4 reels/uge, svar på beskeder, optagedag hvert kvartal og annoncer (annoncebudgettet betaler I selv)\nFørste opslag typisk inden for 7 dage. Skriv, så finder vi den rette til jer.',
en:'We run your social media: Facebook, Instagram and TikTok. No commitment, DKK 0 setup. Prices excl. VAT:\n• Start DKK 795/mo – 3 posts + 3 stories a week\n• Growth DKK 1,495/mo – 5 posts/week, daily stories, 2 reels/week, replies to comments\n• Full control DKK 2,495/mo – daily posts, 4 reels/week, replies to messages, quarterly filming day and ads (you pay the ad budget yourself)\nThe first post is usually out within 7 days. Write to us and we will find the right one for you.',
ar:'ندير حساباتكم على فيسبوك وإنستغرام وتيك توك. بدون التزام ومن دون رسوم بدء. الأسعار بدون الضريبة:\n• البداية 795 كرونة/شهر – 3 منشورات و3 ستوري أسبوعياً\n• النمو 1.495 كرونة/شهر – 5 منشورات أسبوعياً وستوري يومي و2 ريلز أسبوعياً والرد على التعليقات\n• تحكم كامل 2.495 كرونة/شهر – منشور يومي و4 ريلز أسبوعياً والرد على الرسائل ويوم تصوير كل ثلاثة أشهر وإعلانات (ميزانية الإعلانات تدفعونها بأنفسكم)\nعادةً يُنشر أول منشور خلال 7 أيام. راسلونا لنختار معكم الأنسب.'},S('some.html','social-media/')],
[/foto|billede|video|film|drone|photo|picture|فيديو|تصوير|صور/i,{
da:'Video og foto (ekskl. moms):\n• Video filmet hos jer: fra 3.995 kr.\n• AI-video lavet af jeres egne billeder: fra 2.395 kr.\n• Fotodag hos jer: 30 fotos 4.695 kr., 50 fotos 7.995 kr.\nFotodagen er med i månedspakkerne Alt-i-én, Vækst og Komplet. Video er med fra månedspakken Vækst.',
en:'Video and photo (excl. VAT):\n• Video filmed at your place: from DKK 3,995\n• AI video made from your own photos: from DKK 2,395\n• Photo day at your place: 30 photos DKK 4,695, 50 photos DKK 7,995\nThe photo day is included in the monthly packages All-in-one, Growth and Complete. Video is included from the monthly package Growth.',
ar:'الفيديو والصور (بدون الضريبة):\n• فيديو مصوّر عندكم: من 3.995 كرونة\n• فيديو بالذكاء الاصطناعي من صوركم: من 2.395 كرونة\n• يوم تصوير عندكم: 30 صورة 4.695 كرونة، 50 صورة 7.995 كرونة\nيوم التصوير ضمن الباقات الشهرية «الكل في واحد» و«نمو» و«متكامل»، والفيديو ابتداءً من الباقة الشهرية «نمو».'},S('foto-og-video/','photo-video/')],
[/\bai\b|chat|telefon(?!nummer)|robot|assistent|assistant|\bphone\b(?! number)|مساعد|هاتف/i,{
da:'AI-assistent: chat og beskeder 1.195 kr./md., telefon 1.795 kr./md. inkl. 200 min., begge 2.395 kr./md. (opsætning 3.495 kr.). Priserne er ekskl. moms. Den kender jeres priser og åbningstider og siger altid, at den er en AI. Den kan også booke tider, når den er koblet til et bookingsystem, vi understøtter.',
en:'AI assistant: chat and messages DKK 1,195/mo, phone DKK 1,795/mo incl. 200 min, both DKK 2,395/mo (setup DKK 3,495). Prices excl. VAT. It knows your prices and opening hours and always says it is an AI. It can also book appointments once it is connected to a booking system we support.',
ar:'المساعد الذكي: الدردشة 1.195 كرونة/شهر، الهاتف 1.795 كرونة/شهر مع 200 دقيقة، الاثنان 2.395 كرونة/شهر (الإعداد 3.495 كرونة). الأسعار بدون الضريبة. يعرف أسعاركم ومواعيد عملكم ويقول دائماً إنه ذكاء اصطناعي. ويحجز المواعيد أيضاً عند ربطه بنظام حجز ندعمه.'},S('ai-telefon/','ai-phone/')],
[/merch|visitkort|gavekort|t-?shirt|hoodie|trøje|\btryk|skilt|\bkrus|kuglepen|flyer|\bprint|business card|طباعة|بطاقات/i,{
da:'Tryk og merch er på vej – vi leder efter den rigtige samarbejdspartner til produktionen. Det bliver: visitkort, gavekort, NFC-anmeldelseskort, skilte, bannere, roll-ups, menukort, flyers, kuglepenne, krus, samt 1 t-shirt og 1 hoodie med jeres logo (vælg farve, bryst eller ryg, tryk eller broderi). Skriv dig op, så kontakter vi dig, når vi er klar.',
en:'Print and merch is coming soon – we are looking for the right production partner. It will include: business cards, gift cards, NFC review cards, signs, banners, roll-ups, menus, flyers, pens, mugs, plus 1 t-shirt and 1 hoodie with your logo. Sign up and we will contact you when we are ready.',
ar:'الطباعة والمنتجات قريباً – نبحث عن شريك إنتاج مناسب. ستشمل: بطاقات عمل، بطاقات هدايا، بطاقات NFC، لافتات، قوائم طعام، أقلام، أكواب، وتيشيرت وهودي بشعاركم.'},'merch.html'],
[/binding|opsig|\bejer\b|ejerskab|\bown\b|cancel|contract|commitment|عقد|إلغاء/i,{
da:'Månedspakkerne har 12 måneders binding. Efter bindingen kan I opsige med én måneds varsel. Hjemmeside, domæne, profiler, billeder og video er jeres, når de er betalt. I beholder det, I har betalt for.',
en:'Monthly packages run for 12 months. After that, you can cancel with one month’s notice. Website, domain, profiles, photos and video are yours once they are paid for. You keep what you have paid for.',
ar:'الباقات الشهرية لمدة 12 شهراً. بعد انتهاء الالتزام يمكنكم الإلغاء بإشعار مدته شهر واحد. كل شيء ملككم بعد دفع ثمنه، وتحتفظون بما دفعتم ثمنه.'},null],
[/sprog|arab|kurd|engelsk|language|tyrk|لغة|عربي/i,{
da:'Vi taler dansk, arabisk og engelsk. Priser og spørgsmål kan også læses på kurdisk og tyrkisk. Hjemmesider kan laves på flere sprog.',
en:'We speak Danish, Arabic and English. You can also read prices and answers in Kurdish and Turkish. Websites can be multilingual.',
ar:'نتحدث الدنماركية والعربية والإنجليزية. ويمكن قراءة الأسعار والأسئلة أيضاً بالكردية والتركية.'},null]];
/* Spørgsmål om firmaet, betaling og levering. Ordlyden er den samme som på siderne, så ret den begge steder (tools/test/chat.mjs siger til, hvis den skrider).
   [nøgleord, svar pr. sprog, link, IKKE hvis disse ord også står der, vis WhatsApp og telefon bagefter]. Den første, der passer, bruges */
var ADR='Wasla v/ Ali Abdulmawla, Sorgenfrigårdsvej 78, 2800 Kongens Lyngby',MAIL='aliabdulmawla1993@gmail.com';
var OM=[
[/^\W*cvr\W*$|\bcvr\b.{0,4}(nummer|nr|no)|\b(jeres|har i|er i)\b.{0,20}\bcvr\b|\b(company|registration|business) (number|no|registration)\b|رقم (الشركة|السجل|التسجيل)|السجل التجاري/i,{
da:ADR+'. CVR-nummeret har jeg ikke her, så spørg Ali.',
en:ADR+', Denmark. I do not have the company number here, so please ask Ali.',
ar:ADR+'. رقم الشركة غير متوفر لدي هنا، فاسأل علي.'},null,/opret|stift|start/i,1],
[/\ber du\b.{0,12}\b(robot|bot|ai|menneske|rigtig|maskine)|\bhvem er du\b|taler jeg med (en|et)\b|\bare you\b.{0,12}\b(robot|bot|ai|human|real|person|machine)|هل أنت|روبوت/i,{
da:'Jeg er en automatisk assistent med faste svar. Ali får samtalen.',
en:'I am an automated assistant with fixed answers. Ali gets the conversation.',
ar:'أنا مساعد آلي بإجابات ثابتة، وتصل المحادثة إلى علي.'},null],
[/\bhvor (ligger|holder|bor|sidder|er|finder jeg) (i|jer|du|wasla|jeres)\b|\b(jeres|din|hvad er|hvilken)\b.{0,12}\badresse|^\W*adressen?\W*$|\bhar i\b.{0,12}kontor|jeres kontor|komme forbi|besøge? jer|hele landet|\b(arbejder|kører|kommer|dækker) i (også )?(i|på|til|ud|hele)\b|\bi komme (ud|til|forbi)\b|where (are|is) (you|your|wasla)|\b(your|what is the)\b.{0,12}address|^\W*address\W*$|\byour office|do you have.{0,12}office|\bvisit you|(all over|outside|rest of|in the whole).{0,20}(denmark|country|copenhagen)|أين (أنتم|أنت|تقع|يقع|مقر|مكتب|مكان)|عنوانكم|^\W*العنوان|مقركم|مكتبكم|لديكم مكتب|تعملون في|كل الدنمارك|خارج كوبنهاغن/i,{
da:'I Lyngby. Vi arbejder i hele landet, og det meste foregår på telefon og video.\n\n'+ADR+'. Ring, før du kommer: 60\u00a048\u00a044\u00a070.',
en:'In Lyngby, north of Copenhagen. We work all over Denmark, mostly by phone and video.\n\n'+ADR+'. Please call before you come: +45\u00a060\u00a048\u00a044\u00a070.',
ar:'في لينغبي، شمال كوبنهاغن. نعمل في كل الدنمارك، ومعظم العمل عبر الهاتف والفيديو.\n\n'+ADR+'. اتصل قبل أن تأتي: ‎+45\u00a060\u00a048\u00a044\u00a070.'},S('om/','about/'),/web-?adresse|web address|موقعي|weekend|lørdag|søndag|ferie|helligdag|عطلة/i],
[/(jeres|din|deres|your|by|på|via) .{0,6}(e-?)?mail\b|^\W*(e-?)?mail\W*$|\b(e-?)?mail-?adresse|email address|\be-?mail (you|ali)\b|بريد|إيميل|ايميل/i,{
da:MAIL+' · 60\u00a048\u00a044\u00a070\nAli svarer typisk inden for én hverdag, på dansk, engelsk eller arabisk.',
en:MAIL+' · +45\u00a060\u00a048\u00a044\u00a070\nAli usually replies within one working day, in Danish, English or Arabic.',
ar:MAIL+' · ‎+45\u00a060\u00a048\u00a044\u00a070\nيرد علي عادةً خلال يوم عمل واحد بالعربية أو الدنماركية أو الإنجليزية.'},S('kontakt/','contact/')],
[/åbningstid|weekend|helligdag|\b(har|holder) i (åbent|åben|lukket)|hvornår (svarer|ringer) i|hvor hurtigt? (svarer|ringer) i|opening hours|\bwhen (do|will) you (open|reply|answer|call)|\bare you open\b|ساعات العمل|متى (تفتحون|تردون|تتصلون)/i,{
da:'Ali svarer typisk inden for én hverdag, på dansk, engelsk eller arabisk.',
en:'Ali usually replies within one working day, in Danish, English or Arabic.',
ar:'يرد علي عادةً خلال يوم عمل واحد بالعربية أو الدنماركية أو الإنجليزية.'},null,null,1],
[/\bhvem (er|står|ejer|har (startet|grundlagt))\b.{0,12}\b(i|bag|wasla|ali|det)\b|grundlægger|\bwho (are you|is ali|is behind|owns|runs|founded)|\bfounder\b|من (أنتم|أنت|هو علي|وراء|صاحب|أسس)/i,{
da:'Ali er grundlægger af Wasla og kørelærer hos SikkerTrafikant i Lyngby. Han svarer typisk inden for én hverdag.',
en:'Ali is the founder of Wasla and a driving instructor at SikkerTrafikant in Lyngby. He usually replies within one working day.',
ar:'علي هو مؤسس وصلة ومدرب قيادة في SikkerTrafikant في لينغبي. ويرد عادةً خلال يوم عمل واحد.'},S('om/','about/')],
[/hvad betyder|what does .{0,8}wasla|\bwasla mean|meaning of wasla|ماذا تعني|معنى/i,{
da:'Wasla er arabisk og betyder forbindelse.',en:'Wasla is Arabic and means connection.',ar:'وصلة كلمة عربية تعني التواصل.'},S('om/','about/')],
[/(\b(mine|vores|personlige)\b.{0,12}(oplysninger|data))|persondata|\bgdpr\b|privatliv|\bcookies?\b|\b(my|our|personal) (data|details|information)\b|\bprivacy\b|بيانات|خصوصية/i,{
da:'Vi bruger kun jeres oplysninger til at besvare henvendelsen og håndtere samtalen som beskrevet i vores privatlivspolitik.',en:'We only use your details to answer your enquiry and handle the conversation as described in our privacy policy.',ar:'نستخدم بياناتك فقط للرد على استفسارك ومتابعة المحادثة كما هو موضح في سياسة الخصوصية.'},'privatliv.html'],
[/kodeord|password|adgangskode|كلم(ة|ات) (المرور|السر)/i,{
da:'I giver os ikke jeres kodeord. I tilføjer Wasla som bruger, og I kan altid fjerne adgangen igen.',
en:'You do not give us your passwords. You add Wasla as a user, and you can remove the access at any time.',
ar:'لا تعطينا كلمات المرور. تضيف وصلة كمستخدم، ويمكنك إزالة الوصول في أي وقت.'},S('drift-af-hjemmeside/','website-care/')],
[/hvis (vi|jeg) (stopper|siger op|opsiger|skifter)|stopper (vi|jeg)\b|\bif (we|i) (stop|leave|cancel|quit)|إذا (توقفنا|توقفت|ألغي)/i,{
da:'I beholder det, I har betalt for: hjemmeside, domæne, profiler, billeder og video. Vi hjælper med at flytte det.',
en:'You keep what you have paid for: website, domain, profiles, photos and video. We help you move it.',
ar:'تحتفظ بما دفعت ثمنه: الموقع والنطاق والحسابات والصور والفيديو. ونساعدك في نقله.'},S('priser/','prices/')],
[/fortryd|pengene tilbage|handelsbeting|\brefund|terms (and|of)|شروط|استرداد/i,{
da:'Intet er bindende, før I siger ja på skrift. Ved køb som privatperson har I som udgangspunkt 14 dages fortrydelsesret ved fjernsalg. Der gælder lovbestemte undtagelser.',en:'Nothing is binding until you say yes in writing. If you buy as a private person, you generally have a 14-day right to cancel for distance sales. Statutory exceptions apply.',ar:'لا شيء ملزم قبل أن توافق كتابيًا. وعند الشراء كشخص عادي لك مبدئيًا حق التراجع خلال 14 يومًا في البيع عن بُعد، مع استثناءات ينص عليها القانون.'},'handelsbetingelser.html'],
[/hvordan (betaler|foregår betaling)|betalingsfrist|betalingsbeting|\brater\b|afdrag|delbetal|mobile ?pay|\bhow (do|can) (we|i) pay|\binstall?ments?\b|payment terms|\bpay monthly\b|الدفع|ندفع|أدفع|تقسيط|أقساط/i,{
da:'Engangskøb: 50 % ved start og 50 % ved levering. Månedspakker og løbende ydelser faktureres hver måned forud med 8 dages betalingsfrist.',
en:'One-off purchases: 50% when we start and 50% on delivery. Monthly packages and ongoing services are invoiced monthly in advance, with 8 days to pay.',
ar:'المشتريات لمرة واحدة: 50% عند البدء و50% عند التسليم. أما الباقات الشهرية والخدمات المستمرة فتُفوتر شهريًا مقدمًا، ومهلة الدفع 8 أيام.'},S('priser/','prices/')],
[/\b(med|uden|inkl\.?|inklusive?|ekskl\.?|eksklusive?|plus) moms|\bmoms (oven ?i|inkluderet|med)\b|\b(incl\.?|excl\.?|including|excluding|with|without|plus) (vat|tax)\b|\b(vat|tax) (included|extra|on top)|(مع|بدون|شامل\w*|تشمل) (ال)?ضريبة/i,{
da:'Priserne er ekskl. moms.',en:'Prices exclude VAT.',ar:'الأسعار لا تشمل الضريبة.'},S('priser/','prices/'),/hjælp|bogf|regnskab|\blav|indberet|\bhelp|bookkeep/i],
[/hvor lang(t)? tid|leveringstid|hvor hurtigt? (kan|er|bliver|får|laver)|hvornår (er|bliver|kan|får|står|starter).{0,40}(klar|færdig|i gang|starte|levere|siden)|\bhow (long|soon|fast|quickly) (does|do|can|will|is|would)|delivery time|when (will|can|is).{0,25}(ready|start|done)|كم (من الوقت|يستغرق|يوم)|متى .{0,20}(جاهز|يجهز|تبد)|يستغرق/i,{
da:'En hjemmeside er klar på cirka 14 dage, når vi har jeres tekster, billeder og godkendelser.',
en:'A website is ready in about 14 days once we have your texts, photos and approvals.',
ar:'يكون الموقع جاهزًا خلال 14 يومًا تقريبًا بعد استلام نصوصك وصورك وموافقاتك.'},S('hjemmesider/','websites/'),/binding|opsig|hvor hurtig er (min|vores|jeres)|how fast is|lock-?in|cancel/i],
[/\bskal (jeg|vi) selv|hvad skal (jeg|vi) (selv |have )?(gøre|lave|klar|sende)|\bwhat do (we|i) (have|need) to|do (we|i) (have|need) to (write|do|send)|ما المطلوب|المطلوب من/i,{
da:'I finder tekster, billeder og priser og siger ja til udkastet. Selve opstarten tager omkring en halv time.',
en:'You find texts, photos and prices, and approve the draft. Getting started takes about half an hour.',
ar:'عليك تجهيز النصوص والصور والأسعار والموافقة على المسودة. أما البدء نفسه فيأخذ نحو نصف ساعة.'},S('hjemmesider/','websites/'),/moms|bilag|bogf|betal|kode/i],
[/hvor hurtig er (min|vores)|\b(tjekke?|teste?|måle?) (min|vores) (hjemme)?side|gratis tjek|\bhow fast is (my|our)|\b(check|test) (my|our) (web)?site|free check|فحص (مجاني|موقعي)|سرعة موقعي/i,{
da:'Tag det gratis tjek: Skriv jeres adresse, så måler vi hastighed, Google-venlighed og tilgængelighed med Googles eget værktøj.',
en:'Take the free check: Enter your address, and we measure speed, Google-friendliness and accessibility with Google’s own tool.',
ar:'جرّب الفحص المجاني: اكتب عنوان موقعك، فنقيس السرعة وملاءمته لجوجل وسهولة الوصول بأداة جوجل نفسها.'},S('tjek/','free-check/')],
[/(kund|gæst|folk|patient|elev|klient|customers?|guests?|people|clients?|patients?)\w*.{0,24}(book|bestil|reserv|order)|bookingsystem|booking system|\bbook(e|ing)?\b.{0,18}(på|via|on) (min|vores|siden|hjemmesiden|my|our|the site)|(زبائن|للزبائن|عملاء|عملائي|الزبون|العميل|الضيوف|للضيوف).{0,20}(حجز|الحجز|طلب|الطلب)|نظام (ال)?حجز/i,{
da:'Ja. Op til 5 sider med booking, bestilling eller webshop koster fra 9.495 kr. én gang ekskl. moms. Har I allerede et bookingsystem, kobler vi det på siden. Abonnementet på et betalt bookingsystem er ikke med i prisen.',
en:'Yes. Up to 5 pages with booking, ordering or a web shop cost from DKK 9,495 one-off excl. VAT. If you already have a booking system, we connect it to the site. The subscription for a paid booking system is not included.',
ar:'نعم. حتى 5 صفحات مع حجز أو طلب أو متجر إلكتروني من 9.495 كرونة مرة واحدة بدون الضريبة. وإذا كان لديك نظام حجز، نربطه بالموقع. واشتراك نظام الحجز المدفوع غير مشمول في السعر.'},S('hjemmesider/','websites/'),/\bqr\b|3d/i],
[/\b(gamle|nuværende|eksisterende) (hjemme)?side|overtage|\bhar (allerede|selv) en (hjemme|web)?-?side|wordpress|shopify|woocommerce|\b(existing|current|old) (web)?site|already have a (web)?site|take over|موقعي? (الحالي|القديم)|لد(ي|ينا) موقع|عند(ي|نا) موقع/i,{
da:'Vi passer også sider, andre har lavet: WordPress, Shopify og WooCommerce. Vi ser på siden først, så I kender prisen, før I siger ja.',
en:'We also look after sites somebody else built: WordPress, Shopify and WooCommerce. We look at the site first, so you know the price before you say yes.',
ar:'نعتني أيضًا بمواقع بناها غيرنا: WordPress وShopify وWooCommerce. نراجع الموقع أولًا، لتعرف السعر قبل أن توافق.'},S('drift-af-hjemmeside/','website-care/'),/google|profil|facebook|instagram|tiktok|sociale|social|bogf|regnskab/i],
[/\bdom(æ|ae|a)(ne|in)|hosting|webhotel|vedligehold|\bbackup|\bdrift\b|maintenance|نطاق|دومين|استضافة|صيانة/i,{
da:'Drift koster fra 245 kr. om måneden ekskl. moms. Hosting, opdateringer og backup er med. Domænet står i jeres navn og er ikke med i prisen.',
en:'Website care costs from DKK 245 a month excl. VAT. Hosting, updates and backup are included. The domain is in your name and is not included in the price.',
ar:'تشغيل الموقع من 245 كرونة شهريًا بدون الضريبة، وتشمل الاستضافة والتحديثات والنسخ الاحتياطي. النطاق باسمك، وهو غير مشمول في السعر.'},S('drift-af-hjemmeside/','website-care/'),/ejer|\bown\b/i],
[/øverst|\bnummer (1|et|ét)\b(?!.*kokkedal)|\bnr\.? ?1\b|første (plads|side) (på|i)|\btop (of|on|spot)\b|first (page|place)|\brank(ing)?\b|المركز الأول|الصفحة الأولى/i,{
da:'Vi lover ikke, at I kommer øverst. Placeringen bestemmer Google. Vi lover arbejdet og en rapport hver måned.',
en:'We cannot promise you the top spot. Google decides the ranking. We promise the work and a report every month.',
ar:'لا نعد بأن تظهر في المركز الأول. جوجل هو من يقرر الترتيب. نعد بالعمل وبتقرير كل شهر.'},S('google-profil/','google-profile/')],
[/google ads|\bads\b|annonc|reklamer? (på|i) (google|facebook|instagram|meta)|advertis|إعلان/i,{
da:'Annoncer er et tilvalg. Annoncebudgettet til Google og Meta er ikke med i priserne. Ali kan give jer en pris.',
en:'Ads are an add-on. Ad budgets for Google and Meta are not included in the prices. Ali can give you a price.',
ar:'الإعلانات خدمة إضافية، وميزانية الإعلانات على جوجل وميتا غير مشمولة في الأسعار. يمكن لعلي أن يعطيك سعرًا.'},null,null,1],
[/referenc|\b(hvem|hvilke|andre|kunder)\b.{0,25}\b(lavet|arbejdet|hjulpet|bygget)|portef|portfolio|\bcases\b|who have you|\b(previous|your) (work|clients|customers)\b|لمن عملتم|أعمالكم|عملاؤكم/i,{
da:'Køreskolen SikkerTrafikant er Alis egen, og Frisør Number 1 er en salon i Kokkedal. Resten på siden med cases er demoer og egne projekter, og det står der.',
en:'The driving school SikkerTrafikant is Ali’s own, and Frisør Number 1 is a hair salon in Kokkedal. The rest on the cases page are demos and projects of our own, and it says so there.',
ar:'مدرسة القيادة SikkerTrafikant هي مدرسة علي نفسه، وFrisør Number 1 صالون حلاقة في كوكيدال. أما الباقي في صفحة أعمالنا فنماذج ومشاريع خاصة بنا، وهذا مكتوب هناك.'},S('cases/','cases/')],
[/eksemp|skabelon|\bexamples?\b|\btemplates?\b|\bsamples?\b|أمثلة|نماذج|قوالب/i,{
da:'Eksemplerne viser, hvad der kan lade sig gøre. Vi tilpasser siden med jeres navn, billeder, farver og priser.',
en:'The examples show what is possible. We adapt the site with your name, photos, colours and prices.',
ar:'الأمثلة تُظهر ما هو ممكن. ونعدّل الموقع باسمك وصورك وألوانك وأسعارك.'},S('skabeloner.html','examples/'),/for eksempel|for example|f\.? ?eks/i],
[/\b(et|få|have|give) (et )?tilbud\b|\bpristilbud|\b(a|get|free) quote\b|\bestimate\b|عرض سعر/i,{
da:'I får tre forslag og én pris. Den første snak er gratis, og intet er bindende, før I siger ja på skrift.',
en:'You get three suggestions and one price. The first chat is free, and nothing is binding until you say yes in writing.',
ar:'تحصل على ثلاثة اقتراحات وسعر واحد. المحادثة الأولى مجانية، ولا شيء ملزم قبل أن توافق كتابيًا.'},S('kontakt/','contact/')],
[/\bhvad (laver|tilbyder|gør|kan) i\b|\bhvad er wasla\b|\bhvordan kan i hjælpe|flere kunder|\bwhat (do|can) you (do|offer|help)|\bhow can you help|what is wasla|more customers|ماذا (تقدمون|تفعلون|تعملون)|ما هي وصلة|خدماتكم|كيف تساعدون/i,{
da:'Vi forbinder jeres virksomhed med kunderne. I passer det, I er bedst til. Vi klarer hjemmeside, Google og sociale medier.',
en:'We connect your business with customers. You do what you do best. We handle your website, Google and social media.',
ar:'نربط شركتك مع العملاء. ركّز على ما تجيده، ونحن نتولى الموقع وجوجل ووسائل التواصل.'},S('ydelser/','services/')]
];
/* Nævnes branchen, går linket til brancheens egen side */
var BR=[[/pizz|restaurant|caf[eé]\b|kaffebar|take ?-?away|burger|sushi|\bbager|kebab|grill|spisested|værtshus/i,'hjemmeside-til-restaurant/'],[/fris[øo]r|\bsalon|barber|negle|skønhed|kosmetolog|klinik|massage/i,'hjemmeside-til-frisoer/'],[/\bbutik|forretning(?!s)|tøjbutik|webshop|web ?shop/i,'hjemmeside-til-butik/'],[/køreskole|kørelærer|\bkurs(us|er)\b/i,'hjemmeside-til-koereskole/'],[/håndværker|tømrer|murer|\bmaler|elektriker|\bvvs|tandlæge|\blæge|advokat|fotograf|\bhotel|fitness|rengøring|\btaxa|gartner|værksted|mekaniker|blomster/i,'brancher/'],[/restaurant|cafe|hairdress|hair salon|\bsalon|barber|\bshops?\b|\bstore\b|clinic|dentist|driving school|plumber|electrician|builder|hotel|مطعم|مقهى|صالون|حلاق|محل|متجر|عيادة|مدرسة قيادة/i,'brancher/','industries/']];
function branche(q){for(var i=0;i<BR.length;i++)if(BR[i][0].test(q)){if(L()==='da')return BR[i][1];if(BR[i][2])return L()+'/'+BR[i][2]}return null}
/* Finder svaret: 'hej', 'tak', 'book', 'human', en linje fra OM eller KB, eller null. Prøverne i tools/test bruger den samme funktion */
function find(q){
 if(/^\W*(hej+|hejsa|hey+|hi+|hello|halløj|goddag|godmorgen|godaften|salam|مرحبا|مرحباً|أهلا|أهلاً|اهلا|سلام|السلام عليكم)( med (dig|jer)| der| there)?\W*$/i.test(q))return 'hej';
 if(/^\W*(mange tak|tusind tak|tak|super tak|ok tak|thanks|thank you|thx|شكرا|شكراً)( for (hjælpen|det)| skal du have| so much)?\W*$/i.test(q))return 'tak';
 if(L()==='en')q=q.replace(/\bsome\b/gi,' ');
 /* først spørgsmål om firmaet, så møde og menneske, så ydelserne */
 for(var o=0;o<OM.length;o++){var p=OM[o];if(p[0].test(q)&&!(p[3]&&p[3].test(q))){if(o===OM.length-1&&branche(q))break;return p}}
 if(/møde|meeting|\bbook(e|er)?\b(?! ?keep)|ring.*\bmig\b|\bkan i ringe\b(?! til jer)|call me|اجتماع|موعد/i.test(q))return 'book';
 if(/menneske|\bperson\b|\bali\b|whatsapp|\bhuman\b|telefonnummer|jeres nummer|ringe? til jer|phone number|call you|شخص|واتساب|رقم|أتصل|اتصل بكم|(التحدث|أتحدث|الكلام|أتكلم) مع|أتواصل|تواصل معكم/i.test(q))return 'human';
 /* nævner spørgsmålet en bestemt ydelse, svares der på den og ikke med hele prislisten (KB[0], som prøves til sidst) */
 for(var i=1,hit=null;i<=KB.length&&!hit;i++){var k=KB[i%KB.length];if(k[0].test(q))hit=k}
 var b=branche(q);return b&&(!hit||hit===KB[3])?[0,KB[3][1],b]:hit}
var css='#wc-b{position:fixed;inset-inline-end:18px;bottom:18px;z-index:2147483000;display:flex;align-items:center;gap:10px;background:#ffb07c;color:#131b4a;border:0;border-radius:999px;padding:13px 18px;font:600 15px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:pointer}#wc-b i{width:9px;height:9px;border-radius:50%;background:#131b4a;box-shadow:0 0 0 0 #131b4a;animation:wcp 2s infinite}@keyframes wcp{70%{box-shadow:0 0 0 7px #131b4a00}}'+
'#wc{position:fixed;inset-inline-end:18px;bottom:18px;z-index:2147483001;width:min(380px,calc(100vw - 24px));height:min(600px,calc(100svh - 36px));background:#14237f;color:#ffffff;border:1px solid #ffffff1f;border-radius:20px;box-shadow:0 30px 80px rgba(0,0,0,.55);display:none;flex-direction:column;overflow:hidden;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#wc.on{display:flex}'+
'#wc header{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#2845d8;border-bottom:1px solid #ffffff14}#wc header .av{width:38px;height:38px;border-radius:50%;background:#ffb07c;display:grid;place-items:center;font-weight:800;color:#131b4a}#wc header b{display:block;font-size:15px}#wc header span{font-size:12px;color:#c7d0ff}#wc header button{margin-inline-start:auto;background:none;border:0;color:#ffffff;font-size:24px;cursor:pointer;line-height:1;min-width:44px;min-height:44px;margin-block:-3px;margin-inline-end:-8px}'+
'#wc .ms{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}#wc .m{max-width:86%;padding:10px 13px;border-radius:14px;white-space:pre-line;word-wrap:break-word}#wc .m.a{background:#3450e0;border-start-start-radius:4px}#wc .m.u{background:#ffb07c;color:#131b4a;align-self:flex-end;border-start-end-radius:4px}#wc .m a{color:#ffe0c8}'+
'#wc .ch{display:flex;flex-wrap:wrap;gap:6px}#wc .ch button{background:transparent;border:1px solid #ffb07c88;color:#ffb07c;border-radius:999px;padding:8px 13px;min-height:44px;font-size:14px;font-weight:500;font-family:inherit;cursor:pointer}#wc .ch button:hover{background:#ffb07c22}#wc .ch button.on{background:#ffb07c;color:#131b4a}'+
'#wc form.in{display:flex;gap:8px;padding:12px;border-top:1px solid #ffffff14}#wc form.in input{flex:1;min-width:0;background:#2845d8;border:1px solid #ffffff1f;color:#ffffff;border-radius:12px;padding:11px 12px;font-size:16px;font-family:inherit}#wc form.in button,#wc .go{background:#ffb07c;color:#131b4a;border:0;border-radius:12px;padding:0 16px;font-weight:700;cursor:pointer;font-family:inherit}'+
'#wc input::placeholder{color:#c7d0ff;opacity:1}#wc .m:has(.bf){width:100%;max-width:100%;box-sizing:border-box}#wc .bf{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;width:100%}#wc .bf input{width:100%;min-width:0;box-sizing:border-box;background:#2845d8;border:1px solid #ffffff1f;color:#ffffff;border-radius:10px;padding:10px 12px;font-size:16px;font-family:inherit}#wc .go{padding:11px 16px;text-decoration:none;display:inline-block;text-align:center}#wc .m a.go:not(.o){color:#131b4a}#wc .go.o{background:transparent;border:1px solid #ffb07c;color:#ffb07c}#wc .m a.go.o{color:#ffb07c}'+
'@media(max-width:520px){#wc{inset:auto 0 0 0;width:100%;height:88svh;border-radius:20px 20px 0 0}#wc-b{bottom:14px;inset-inline-end:14px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var fab=document.querySelector('.wx-fab');
var btn=document.createElement('button');btn.id='wc-b';btn.type='button';btn.innerHTML='<i></i><span></span>';
var box=document.createElement('div');box.id='wc';box.setAttribute('role','dialog');box.setAttribute('aria-modal','false');
box.innerHTML='<header><div class="av">W</div><div><b></b><span></span></div><button type="button" aria-label="Luk">×</button></header><div class="ms" aria-live="polite"></div><form class="in"><input autocomplete="off" maxlength="400"><button type="submit"></button></form>';
document.body.appendChild(box);
if(fab){fab.addEventListener('click',function(e){e.preventDefault();open()});}else document.body.appendChild(btn);
var ms=box.querySelector('.ms'),inp=box.querySelector('form.in input'),log=[],started=false,lang=L();
function t(){return T[L()]}
function paint(){var x=t();btn.querySelector('span').textContent=x.open;box.querySelector('header b').textContent=x.title;box.querySelector('header span').textContent=x.sub;inp.placeholder=x.ph;box.querySelector('form.in button').textContent=x.send;box.dir=L()==='ar'?'rtl':'ltr';box.setAttribute('aria-label',x.title);inp.setAttribute('aria-label',x.ph);box.querySelector('header button').setAttribute('aria-label',{da:'Luk chatten',en:'Close the chat',ar:'أغلق المحادثة'}[L()])}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function add(who,html,raw){var d=document.createElement('div');d.className='m '+who;d.innerHTML=html;ms.appendChild(d);ms.scrollTop=ms.scrollHeight;log.push((who==='u'?'Kunde: ':'Wasla: ')+(raw||d.textContent));return d}
function chips(list,fn){var d=document.createElement('div');d.className='ch';list.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=function(){fn(i,c,b)};d.appendChild(b)});ms.appendChild(d);ms.scrollTop=ms.scrollHeight;return d}
function menu(){chips(t().chips,function(i,c){add('u',esc(c),c);route(i)})}
function route(i){if(i===3)return book();if(i===4)return human();answer(KB[[0,3,4][i]])/* 1 er QR-menuen og 2 er boliger i 3D, som ikke har en knap */}
function answer(k,efter){var x=k[1][L()]||k[1].da,lk=k[2]&&(k[2][L()]||k[2]);var h=esc(x);if(lk)h+='<br><a href="/'+lk+(k[2]==='qr-menu/'&&L()!=='da'?'?l='+L():'')+'">'+(L()==='ar'?'←':'→')+' '+({da:'Læs mere',en:'Read more',ar:'اقرأ المزيد'})[L()]+'</a>';setTimeout(function(){add('a',h,x);(efter||menu)()},350)}
function human(){var x=t();var txt=encodeURIComponent('Hej Wasla!\n'+log.slice(-8).join('\n'));setTimeout(function(){var d=add('a',esc(x.human),x.human);d.insertAdjacentHTML('beforeend','<div class="ch" style="margin-top:8px"><a class="go" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+txt+'">'+x.wa+'</a><a class="go o" href="tel:+'+WA+'">'+x.call+'</a></div>');ms.scrollTop=ms.scrollHeight},300)}
function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da)}
function holiday(d){var md=(d.getMonth()+1)+'-'+d.getDate();if(['12-24','12-25','12-26','12-31','1-1','6-5'].indexOf(md)>-1)return true;var e=easter(d.getFullYear()),diff=Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-e)/864e5);return [-3,-2,0,1,39,49,50].indexOf(diff)>-1}
function book(){var x=t(),days=[],d=new Date();while(days.length<8){d.setDate(d.getDate()+1);if(d.getDay()>0&&d.getDay()<6&&!holiday(d))days.push(new Date(d))}
 setTimeout(function(){add('a',esc(x.bookq),x.bookq);var cd=chips(days.map(function(dd){return x.days[dd.getDay()]+' '+dd.getDate()+'/'+(dd.getMonth()+1)}),function(i,lab,b){[].forEach.call(cd.children,function(c){c.classList.remove('on')});b.classList.add('on');pickTime(days[i],lab)})},300)}
var tchips=null;
function pickTime(day,lab){var x=t();if(tchips){tchips.previousSibling&&tchips.previousSibling.remove();tchips.remove()}add('a',esc(x.timeq),x.timeq);
 var S=['10:00','11:00','13:00','14:00','15:00','16:00'];tchips=chips(S,function(i,tm,b){[].forEach.call(tchips.children,function(c){c.classList.remove('on')});b.classList.add('on');form(lab+' '+x.at+' '+tm)})}
var bfEl=null;
function form(when){var x=t();if(bfEl)bfEl.remove();bfEl=add('a','<div>'+esc(x.nameq)+'</div><form class="bf"><input required name="n" placeholder="'+x.name+'" autocomplete="name"><input required name="p" type="tel" placeholder="'+x.tel+'" autocomplete="tel"><input name="f" placeholder="'+x.firm+'" autocomplete="organization"><button class="go" type="submit">'+x.confirm+' · '+esc(when)+'</button><small style="opacity:.7">'+({da:'Vi bruger kun oplysningerne til at kontakte dig.',en:'We only use this to contact you.',ar:'نستخدم بياناتك فقط للتواصل معك.'})[L()]+' <a href="/privatliv.html">'+({da:'Privatlivspolitik',en:'Privacy',ar:'الخصوصية'})[L()]+'</a></small></form>',x.nameq);
 bfEl.querySelector('form').onsubmit=function(e){e.preventDefault();var f=e.target,b=f.querySelector('button');b.disabled=true;
  var msg='MØDEBOOKING via chat\nTid: '+when+'\nNavn: '+f.n.value+'\nTelefon: '+f.p.value+'\nVirksomhed: '+(f.f.value||'-')+'\nSprog: '+L()+'\nSide: '+location.pathname+'\n\nSamtale:\n'+log.join('\n');
  sentLen=log.length;var lead={type:'booking',navn:f.n.value,telefon:f.p.value,virksomhed:f.f.value,booking:when,samtale:log.join('\n')};
  (window.WaslaLead?WaslaLead.send(lead):send(msg).then(function(){return{confirmed:false}})).then(function(r){var sv=(r.confirmed?x.booked:x.unconf)(when);f.remove();add('a',esc(sv),sv);if(window.wTrack)wTrack('booking_complete',{method:'chat',confirmed:!!r.confirmed});if(!r.confirmed)human()},function(){sentLen=0;b.disabled=false;add('a',esc(x.err),x.err);human()})}}
var x0={da:['Hej! Hvad kan jeg hjælpe dig med?','Selv tak! Skriv endelig, hvis der er mere.'],en:['Hi! What can I help you with?','You are welcome! Just write if there is anything else.'],ar:['أهلاً! كيف أستطيع مساعدتك؟','على الرحب والسعة! اكتب لي إن احتجت أي شيء آخر.']};
function send(msg){var fd=new URLSearchParams();fd.append(FIELD,msg);return fetch(FORM,{method:'POST',mode:'no-cors',body:fd})}
function reply(q){var g=L(),r=find(q),x=t();
 if(r==='hej'){setTimeout(function(){add('a',esc(x0[g][0]),x0[g][0]);menu()},300);return}
 if(r==='tak'){setTimeout(function(){add('a',esc(x0[g][1]),x0[g][1])},300);return}
 if(r==='book')return book();if(r==='human')return human();
 if(r)return answer(r,r[4]?human:0);
 setTimeout(function(){add('a',esc(x.fallback),x.fallback);chips([x.chips[3],x.chips[4]],function(i,c){add('u',esc(c),c);i?human():book()})},350)}
box.querySelector('form.in').onsubmit=function(e){e.preventDefault();var q=inp.value.trim();if(!q)return;inp.value='';add('u',esc(q),q);reply(q);idle()};
/* Samtalen sendes til Ali, når chatten lukkes, eller efter 2 minutter uden ny besked. */
var sentLen=0,idleT=null;function idle(){clearTimeout(idleT);idleT=setTimeout(flush,120000)}
function flush(){clearTimeout(idleT);if(log.length<=sentLen||!log.some(function(l){return l.indexOf('Kunde: ')===0}))return;var lead={type:'chat',samtale:log.join('\n')};sentLen=log.length;if(window.WaslaLead)WaslaLead.send(lead).catch(function(){sentLen=0});else send('CHAT\n'+lead.samtale)}
window.addEventListener('pagehide',flush);
function open(mode){if(window.wTrack&&!box.classList.contains('on'))wTrack('chat_open',{mode:mode||'menu'});paint();box.classList.add('on');btn.style.display='none';if(!started||lang!==L()){started=true;lang=L();ms.innerHTML='';log=[];add('a',esc(t().hi),t().hi);if(mode==='book')book();else menu()}else if(mode==='book')book();setTimeout(function(){(window.matchMedia&&matchMedia('(pointer:fine)').matches?inp:box.querySelector('header button')).focus({preventScroll:true})},50)}
function close(){flush();box.classList.remove('on');if(!fab)btn.style.display=''}
btn.onclick=function(){open()};box.querySelector('header button').onclick=close;
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('on'))close()});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-wchat]');if(a){e.preventDefault();open(a.getAttribute('data-wchat'))}});
paint();window.WaslaChat={open:open};
})();
