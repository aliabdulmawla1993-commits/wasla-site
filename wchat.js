/* Wasla-assistent: chat og mødebooking på wasla.dk (ingen nøgler, kører i browseren) */
(function(){
if(window.__wchat)return;window.__wchat=1;
var FORM='https://docs.google.com/forms/d/e/1FAIpQLScw_bkQncbWB_L1-tOPuCHmiWe8b0I_RMz8Nk7XDziTE82Jlw/formResponse',FIELD='entry.1793443643',WA='4560484470';
function L(){var l=(document.documentElement.lang||'da').slice(0,2);return l==='ar'?'ar':(l==='en'||l==='ku'||l==='tr')?'en':'da'}
var T={
da:{title:'Wasla-assistent',sub:'Automatisk assistent · Ali får samtalen',hi:'Hej! Jeg er Waslas assistent. Hvad kan jeg hjælpe med?',ph:'Skriv dit spørgsmål …',send:'Send',
chips:['Priser','Hjemmeside','Bogføring','Book et møde','Tal med et menneske'],
book:'Book et møde',bookq:'Vælg en dag til et gratis møde på 20 minutter (telefon eller video):',timeq:'Vælg et tidspunkt:',nameq:'Hvad hedder du, og hvilket nummer kan vi ringe på?',name:'Navn',tel:'Telefon',firm:'Virksomhed (valgfri)',confirm:'Book mødet',
booked:function(d){return 'Tak! Dit møde er booket '+d+'. Ali ringer til dig på det aftalte tidspunkt. Du kan også skrive på WhatsApp, hvis noget ændrer sig.'},
human:'Skriv til os på WhatsApp, så får Ali beskeden. Du kan også ringe på +45 60 48 44 70.',wa:'Åbn WhatsApp',call:'Ring nu',
fallback:'Det kan jeg ikke svare sikkert på. Book et kort møde, eller skriv direkte til Ali på WhatsApp, så får du et præcist svar.',
err:'Beskeden kunne ikke sendes. Skriv i stedet på WhatsApp.',days:['søn','man','tir','ons','tor','fre','lør'],at:'kl.',open:'Chat med Wasla'},
en:{title:'Wasla assistant',sub:'Automated assistant · Ali gets the conversation',hi:'Hi! I am Wasla\'s assistant. How can I help?',ph:'Type your question …',send:'Send',
chips:['Prices','Website','Bookkeeping','Book a meeting','Talk to a person'],
book:'Book a meeting',bookq:'Pick a day for a free 20-minute meeting (phone or video):',timeq:'Pick a time:',nameq:'What is your name, and which number can we call?',name:'Name',tel:'Phone',firm:'Company (optional)',confirm:'Book the meeting',
booked:function(d){return 'Thank you! Your meeting is booked '+d+'. Ali will call you at that time. You can also message us on WhatsApp if anything changes.'},
human:'Message us on WhatsApp and Ali will get your message. You can also call +45 60 48 44 70.',wa:'Open WhatsApp',call:'Call now',
fallback:'I cannot answer that for sure. Book a short meeting or message Ali on WhatsApp for an exact answer.',
err:'The message could not be sent. Please use WhatsApp instead.',days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],at:'at',open:'Chat with Wasla'},
ar:{title:'مساعد وصلة',sub:'مساعد آلي · تصل المحادثة إلى علي',hi:'أهلاً! أنا مساعد وصلة. كيف أستطيع مساعدتك؟',ph:'اكتب سؤالك …',send:'إرسال',
chips:['الأسعار','موقع إلكتروني','مسك الدفاتر','احجز اجتماعاً','تحدث مع شخص'],
book:'احجز اجتماعاً',bookq:'اختر يوماً لاجتماع مجاني مدته 20 دقيقة (هاتف أو فيديو):',timeq:'اختر الوقت:',nameq:'ما اسمك، وما الرقم الذي نتصل به؟',name:'الاسم',tel:'الهاتف',firm:'الشركة (اختياري)',confirm:'احجز الاجتماع',
booked:function(d){return 'شكراً! تم حجز اجتماعك '+d+'. سيتصل بك علي في الموعد. يمكنك أيضاً مراسلتنا على واتساب إذا تغير شيء.'},
human:'راسلنا على واتساب وستصل رسالتك إلى علي. أو اتصل على ‎+45 60 48 44 70.',wa:'افتح واتساب',call:'اتصل الآن',
fallback:'لا أستطيع الإجابة على ذلك بدقة. احجز اجتماعاً قصيراً أو راسل علي على واتساب.',
err:'تعذر إرسال الرسالة. استخدم واتساب بدلاً من ذلك.',days:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],at:'الساعة',open:'تحدث مع وصلة'}};
/* vidensbase: [nøgleord, svar pr. sprog, link]. Linket er det samme på alle sprog eller et pr. sprog: S(dansk side, engelsk og arabisk side) */
function S(d,e){return{da:d,en:'en/'+e,ar:'ar/'+e}}
var KB=[
[/pris|koster|price|cost|سعر|أسعار|كم/i,{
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
[/hjemmeside|website|web-?side|\bsider?\b|webshop|web ?shop|online ?shop|booking|موقع/i,{
da:'Hjemmeside: fra 9.495 kr. engang (op til 5 sider, mobilvenlig, op til 2 sprog), drift fra 245 kr./md. Eller som del af Alt-i-én til 3.495 kr./md. med booking og 0 kr. i opstart. Priserne er ekskl. moms. Siden og domænet er jeres, når de er betalt. Se vores skabeloner for hver branche.',
en:'Website: from DKK 9,495 one-off (up to 5 pages, mobile-friendly, up to 2 languages), hosting from DKK 245/mo. Or included in All-in-one at DKK 3,495/mo with booking and DKK 0 setup. Prices excl. VAT. The site and domain are yours once they are paid for.',
ar:'موقع إلكتروني: من 9.495 كرونة مرة واحدة، والتشغيل من 245 كرونة/شهر. أو ضمن باقة الكل في واحد بـ 3.495 كرونة/شهر مع الحجز. الأسعار بدون الضريبة. الموقع والدومين ملككم بعد دفع ثمنهما.'},S('hjemmesider/','websites/')],
[/bogf|bogholder|regnskab|\bmoms|bilag|\bbank|\bløn|bookkeep|accounting|accountant|\bvat\b|payroll|دفاتر|محاسب|ضريبة/i,{
da:'Bogføring fra 2.395 kr./md. (opsætning 5.795 kr.). Du sender bilag på mail eller WhatsApp, banken kobles på jeres bogføringssystem (e-conomic, Dinero m.fl.), AI læser bilagene, og Ali gennemgår selv hver post. Momsen er klar til godkendelse. Løn fra 445 kr./md. Priserne er ekskl. moms. Vi er ikke revisorer.',
en:'Bookkeeping from DKK 2,395/mo (setup DKK 5,795). Send receipts by email or WhatsApp; your bank connects to your bookkeeping system; AI reads receipts and Ali checks every entry himself. Payroll from DKK 445/mo. Prices excl. VAT. We are not auditors.',
ar:'مسك الدفاتر من 2.395 كرونة/شهر (الإعداد 5.795 كرونة). ترسلون الإيصالات عبر البريد أو واتساب، ويراجع علي كل قيد بنفسه. الرواتب من 445 كرونة/شهر. الأسعار بدون الضريبة.'},S('bogfoering/','bookkeeping/')],
[/cvr|stift|start(e)? (en |et )?(virksomhed|firma|selskab)|start a (company|business)|opret(te)? (en |et )?(virksomhed|firma|selskab|cvr)|enkeltmand|تأسيس/i,{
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
da:'AI-assistent: chat og beskeder 1.195 kr./md., telefon 1.795 kr./md. inkl. 200 min., begge 2.395 kr./md. (opsætning 3.495 kr.). Priserne er ekskl. moms. Den kender jeres priser og åbningstider, booker tider og siger altid, at den er en AI.',
en:'AI assistant: chat and messages DKK 1,195/mo, phone DKK 1,795/mo incl. 200 min, both DKK 2,395/mo (setup DKK 3,495). Prices excl. VAT. It knows your prices and hours, books appointments and always says it is an AI.',
ar:'المساعد الذكي: الدردشة 1.195 كرونة/شهر، الهاتف 1.795 كرونة/شهر مع 200 دقيقة، الاثنان 2.395 كرونة/شهر. الأسعار بدون الضريبة.'},S('ai-telefon/','ai-phone/')],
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
var css='#wc-b{position:fixed;inset-inline-end:18px;bottom:18px;z-index:2147483000;display:flex;align-items:center;gap:10px;background:#ffb07c;color:#131b4a;border:0;border-radius:999px;padding:13px 18px;font:600 15px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:pointer}#wc-b i{width:9px;height:9px;border-radius:50%;background:#131b4a;box-shadow:0 0 0 0 #131b4a;animation:wcp 2s infinite}@keyframes wcp{70%{box-shadow:0 0 0 7px #131b4a00}}'+
'#wc{position:fixed;inset-inline-end:18px;bottom:18px;z-index:2147483001;width:min(380px,calc(100vw - 24px));height:min(600px,calc(100svh - 36px));background:#14237f;color:#ffffff;border:1px solid #ffffff1f;border-radius:20px;box-shadow:0 30px 80px rgba(0,0,0,.55);display:none;flex-direction:column;overflow:hidden;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#wc.on{display:flex}'+
'#wc header{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#2845d8;border-bottom:1px solid #ffffff14}#wc header .av{width:38px;height:38px;border-radius:50%;background:#ffb07c;display:grid;place-items:center;font-weight:800;color:#131b4a}#wc header b{display:block;font-size:15px}#wc header span{font-size:12px;color:#c7d0ff}#wc header button{margin-inline-start:auto;background:none;border:0;color:#ffffff;font-size:24px;cursor:pointer;line-height:1;min-width:44px;min-height:44px;margin-block:-3px;margin-inline-end:-8px}'+
'#wc .ms{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}#wc .m{max-width:86%;padding:10px 13px;border-radius:14px;white-space:pre-line;word-wrap:break-word}#wc .m.a{background:#3450e0;border-start-start-radius:4px}#wc .m.u{background:#ffb07c;color:#131b4a;align-self:flex-end;border-start-end-radius:4px}#wc .m a{color:#ffe0c8}'+
'#wc .ch{display:flex;flex-wrap:wrap;gap:6px}#wc .ch button{background:transparent;border:1px solid #ffb07c88;color:#ffb07c;border-radius:999px;padding:8px 13px;min-height:38px;font-size:14px;font-weight:500;font-family:inherit;cursor:pointer}#wc .ch button:hover{background:#ffb07c22}#wc .ch button.on{background:#ffb07c;color:#131b4a}'+
'#wc form.in{display:flex;gap:8px;padding:12px;border-top:1px solid #ffffff14}#wc form.in input{flex:1;min-width:0;background:#2845d8;border:1px solid #ffffff1f;color:#ffffff;border-radius:12px;padding:11px 12px;font-size:16px;font-family:inherit}#wc form.in button,#wc .go{background:#ffb07c;color:#131b4a;border:0;border-radius:12px;padding:0 16px;font-weight:700;cursor:pointer;font-family:inherit}'+
'#wc input::placeholder{color:#c7d0ff;opacity:1}#wc .bf{display:grid;gap:8px;width:100%}#wc .bf input{background:#2845d8;border:1px solid #ffffff1f;color:#ffffff;border-radius:10px;padding:10px 12px;font-size:16px;font-family:inherit}#wc .go{padding:11px 16px;text-decoration:none;display:inline-block;text-align:center}#wc .go.o{background:transparent;border:1px solid #ffb07c;color:#ffb07c}'+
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
function answer(k){var x=k[1][L()]||k[1].da,lk=k[2]&&(k[2][L()]||k[2]);var h=esc(x);if(lk)h+='<br><a href="/'+lk+(k[2]==='qr-menu/'&&L()!=='da'?'?l='+L():'')+'">'+(L()==='ar'?'←':'→')+' '+({da:'Læs mere',en:'Read more',ar:'اقرأ المزيد'})[L()]+'</a>';setTimeout(function(){add('a',h,x);menu()},350)}
function human(){var x=t();var txt=encodeURIComponent('Hej Wasla!\n'+log.slice(-8).join('\n'));setTimeout(function(){var d=add('a',esc(x.human),x.human);d.insertAdjacentHTML('beforeend','<div class="ch" style="margin-top:8px"><a class="go" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+txt+'">'+x.wa+'</a><a class="go o" href="tel:+'+WA+'">'+x.call+'</a></div>')},300)}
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
  (window.WaslaLead?WaslaLead.send(lead):send(msg).then(function(){return{confirmed:false}})).then(function(r){f.remove();add('a',esc(x.booked(when)),x.booked(when));if(window.wTrack)wTrack('booking_complete',{method:'chat',confirmed:!!r.confirmed});if(!r.confirmed)human()},function(){sentLen=0;b.disabled=false;add('a',esc(x.err),x.err);human()})}}
var x0={da:['Hej! Hvad kan jeg hjælpe dig med?','Selv tak! Skriv endelig, hvis der er mere.'],en:['Hi! What can I help you with?','You are welcome! Just write if there is anything else.'],ar:['أهلاً! كيف أستطيع مساعدتك؟','على الرحب والسعة! اكتب لي إن احتجت أي شيء آخر.']};
function send(msg){var fd=new URLSearchParams();fd.append(FIELD,msg);return fetch(FORM,{method:'POST',mode:'no-cors',body:fd})}
function reply(q){var hit=null,g=L();
 /* hilsen og tak */
 if(/^\W*(hej+|hejsa|hey+|hi+|hello|halløj|goddag|godmorgen|godaften|salam|مرحبا|مرحباً|أهلا|أهلاً|اهلا|سلام|السلام عليكم)( med (dig|jer)| der| there)?\W*$/i.test(q)){setTimeout(function(){add('a',esc(x0[g][0]),x0[g][0]);menu()},300);return}
 if(/^\W*(mange tak|tusind tak|tak|super tak|ok tak|thanks|thank you|thx|شكرا|شكراً)( for (hjælpen|det)| skal du have| so much)?\W*$/i.test(q)){setTimeout(function(){add('a',esc(x0[g][1]),x0[g][1])},300);return}
 if(g==='en')q=q.replace(/\bsome\b/gi,' ');
 if(/møde|meeting|\bbook(e|er)?\b(?! ?keep)|ring.*\bmig\b|call me|اجتماع|موعد/i.test(q))return book();if(/menneske|\bperson\b|\bali\b|whatsapp|\bhuman\b|telefonnummer|jeres nummer|ringe? til jer|phone number|call you|شخص|واتساب|رقم/i.test(q))return human();
 /* nævner spørgsmålet en bestemt ydelse, svares der på den og ikke med hele prislisten */
 for(var i=1;i<=KB.length&&!hit;i++){var k=KB[i%KB.length];if(k[0].test(q))hit=k}
 if(hit)return answer(hit);var x=t();setTimeout(function(){add('a',esc(x.fallback),x.fallback);chips([x.chips[3],x.chips[4]],function(i,c){add('u',esc(c),c);i?human():book()})},350)}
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
