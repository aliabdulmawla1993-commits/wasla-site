/* Målfast – tekster (da/en/ar) og forståelsen af skrevne ønsker. Regler, ingen tjeneste og ingen løbende udgift. */
export const NAVN={
da:{sofa:'Sofa',hjsofa:'Hjørnesofa',laenestol:'Lænestol',puf:'Puf',stol:'Spisestol',kontorstol:'Kontorstol',barstol:'Barstol',spisebord:'Spisebord',rundbord:'Rundt bord',sofabord:'Sofabord',sidebord:'Sidebord',skrivebord:'Skrivebord',seng:'Dobbeltseng',enkeltseng:'Enkeltseng',barneseng:'Tremmeseng',natbord:'Natbord',reol:'Reol',kommode:'Kommode',skab:'Garderobeskab',tvbord:'Tv-bænk',hylde:'Væghylde',gulvlampe:'Gulvlampe',bordlampe:'Bordlampe',pendel:'Pendel',plante:'Stor plante',potte:'Potteplante',haengeplante:'Hængeplante',taeppe:'Tæppe',billede:'Billede',spejl:'Spejl',gardin:'Gardiner',tv:'Tv',lameller:'Lamelvæg',koekken:'Køkken',koekkenoe:'Køkkenø',koeleskab:'Køleskab',toilet:'Toilet',vask:'Vask og spejl',bruser:'Bruser',badekar:'Badekar',vindue:'Vindue',doer:'Dør',aabning:'Åbning',soejle:'Søjle',klaver:'Klaver',pejs:'Pejs',kasse:'Kasse'},
en:{sofa:'Sofa',hjsofa:'Corner sofa',laenestol:'Armchair',puf:'Pouf',stol:'Dining chair',kontorstol:'Office chair',barstol:'Bar stool',spisebord:'Dining table',rundbord:'Round table',sofabord:'Coffee table',sidebord:'Side table',skrivebord:'Desk',seng:'Double bed',enkeltseng:'Single bed',barneseng:'Cot',natbord:'Bedside table',reol:'Bookcase',kommode:'Chest of drawers',skab:'Wardrobe',tvbord:'TV unit',hylde:'Wall shelf',gulvlampe:'Floor lamp',bordlampe:'Table lamp',pendel:'Pendant',plante:'Large plant',potte:'Potted plant',haengeplante:'Hanging plant',taeppe:'Rug',billede:'Picture',spejl:'Mirror',gardin:'Curtains',tv:'TV',lameller:'Slatted wall',koekken:'Kitchen',koekkenoe:'Kitchen island',koeleskab:'Fridge',toilet:'Toilet',vask:'Basin and mirror',bruser:'Shower',badekar:'Bathtub',vindue:'Window',doer:'Door',aabning:'Opening',soejle:'Column',klaver:'Piano',pejs:'Fireplace',kasse:'Box'},
ar:{sofa:'أريكة',hjsofa:'أريكة زاوية',laenestol:'كرسي بذراعين',puf:'بوف',stol:'كرسي طعام',kontorstol:'كرسي مكتب',barstol:'كرسي بار',spisebord:'طاولة طعام',rundbord:'طاولة مستديرة',sofabord:'طاولة قهوة',sidebord:'طاولة جانبية',skrivebord:'مكتب',seng:'سرير مزدوج',enkeltseng:'سرير مفرد',barneseng:'سرير أطفال',natbord:'طاولة سرير',reol:'مكتبة',kommode:'خزانة أدراج',skab:'خزانة ملابس',tvbord:'وحدة تلفاز',hylde:'رف حائط',gulvlampe:'مصباح أرضي',bordlampe:'مصباح طاولة',pendel:'مصباح معلّق',plante:'نبتة كبيرة',potte:'نبتة في أصيص',haengeplante:'نبتة متدلية',taeppe:'سجادة',billede:'لوحة',spejl:'مرآة',gardin:'ستائر',tv:'تلفاز',lameller:'جدار خشبي مضلّع',koekken:'مطبخ',koekkenoe:'جزيرة مطبخ',koeleskab:'ثلاجة',toilet:'مرحاض',vask:'مغسلة ومرآة',bruser:'دش',badekar:'حوض استحمام',vindue:'نافذة',doer:'باب',aabning:'فتحة',soejle:'عمود',klaver:'بيانو',pejs:'مدفأة',kasse:'صندوق'}};

export const T={
da:{h1:'Indret boligen, før du flytter ind',lead:'Et foto bliver til plantegning og 3D-model i rigtige mål. Flyt møblerne, skriv nye mål, og lav billeder fra den vinkel, du vil.',back:'Alle boligdemoer',backT:'Tilbage til lejligheden',load:'Måler rummet op …',
v_foto:'Foto',v_hus:'3D-model',v_top:'Oppefra',v_oje:'I rummet',v_hjo:'Fra hjørnet',
t_plan:'Plan',t_ting:'Møbler',t_rum:'Rum',t_bil:'Billeder',plan:'Plantegning',liste:'Målliste',kopi:'Kopiér mållisten',hent:'Hent plantegning',
g_sid:'Sofaer og stole',g_bord:'Borde',g_sov:'Soveværelse',g_opb:'Opbevaring',g_lys:'Lamper',g_pynt:'Pynt og tekstiler',g_kok:'Køkken',g_bad:'Bad',g_byg:'Døre, vinduer og søjler',
say:'Skriv, hvad du vil ændre',sayph:'grøn lænestol ved vinduet',sayb:'Gør det',eks:['Sæt en sort gulvlampe ved sofaen','Gør sofaen 280 cm bred','Mal væggene støvet grønne','Fjern søjlen','Læg sildebensparket','Hæng et stort billede over sofaen'],
b:'Bredde',d:'Dybde',h:'Højde',y:'Over gulv',cm:'cm',venstre:'Drej til venstre',hoejre:'Drej til højre',dub:'Kopiér',slet:'Fjern',luk:'Luk',farve:'Farve',und:'Fortryd',red:'Gentag',
rumT:'Rummets mål',loft:'Loftshøjde',vaeg:'Vægge',gulv:'Gulv',stil:'Udseende',s_farve:'Farver',s_hvid:'Hvid model',lysT:'Lys',l_dag:'Dag',l_aften:'Aften',nulstil:'Start forfra',tom:'Tøm rummet',
g_eg:'Lys eg',g_moerk:'Mørkt træ',g_sild:'Sildeben',g_flise:'Fliser',g_beton:'Beton',g_uld:'Tæppegulv',
lav:'Lav billede herfra',laver:n=>`Regner lyset ud … ${n} %`,bilH:'Færdige billeder',bilT:'Find en vinkel, og tryk på knappen. Lyset regnes ud lidt efter lidt, så skygger og hjørner bliver bløde.',foer:'Før',efter:'Efter',gem:'Gem billedet',sml:'Sammenlign med',s_foto:'fotoet',s_tomt:'det tomme rum',s_intet:'ingenting',version:'Billede',
fotoB:'Brug jeres eget foto',sdH:'Kan sofaen være der?',sdT:'Tag et foto, så hele bagvæggen er med. Sæt de fire hjørner, og stil møblerne ind.',sdA:'Tag et foto',sdB:'Vælg et foto',sdC:'Kig på demoen først',fw1:'Træk hjørnerne hen til bagvæggens fire hjørner.',fw2:'Træk den gule prik, til de skrå linjer følger gulvets og loftets kanter.',fwh:'Mål rummet op',fwl:'Loftshøjde i cm',fwb:'Bagvæggens bredde i cm',fwk:'Kamera',k1:'Mobil, almindelig',k2:'Mobil, vidvinkel (0,5×)',k3:'Mobil, zoom (2×)',fwok:'Byg rummet',fwx:'Annullér',fwp:'Fotoet bliver på din enhed. Det bliver ikke sendt nogen steder hen. Målene er vejledende.',fwm:(b,d)=>`Ca. ${b} × ${d} cm`,fwerr:'Billedet kunne ikke åbnes. Prøv et JPG- eller PNG-billede.',
fwdone:'Rummet er målt op. Vælg møbler, og sæt dem oven på dem i fotoet.',mix:'Foto',mix2:'Model',
frit:'Alt står frit',ram:(a,b)=>`${a} rammer ${b.toLowerCase()}`,spaer:(a,b)=>`${a} spærrer for ${b.toLowerCase()}`,ud:a=>`${a} er større end rummet`,
hj_m:'Tryk på et møbel. Træk for at dreje.',hj_d:'Træk i møblerne. Træk ved siden af for at dreje. Rul for at zoome.',hj_oje:'Træk for at se dig om. Tryk på gulvet for at gå derhen.',
del:'Del',delt:'Linket er kopieret',kop:'Mållisten er kopieret',fork:'Dit eget foto kommer ikke med i linket',cta:'Få det på jeres boliger',cta2:'Få det',lng:'Sprog',
ctaH:'Få det på jeres egne boliger',ctaT:'Vi sætter jeres rum, møbler og logo ind, så køberne kan indrette boligen på jeres egen side. Det her er en demo med opdigtede boliger, og intet bliver sendt.',ring:'Ring 60 48 44 70',skriv:'Skriv til Wasla',
i1:'Et foto af stuen',i2:'Rummet måles op',i3:'Møblerne får rigtige mål',i4:'Nu kan du flytte rundt på det hele',spring:'Spring over',igen:'Se det blive bygget',vaelg:'Vælg rum',
r_ok:'Gjort',r_add:(n,m)=>`${n} sat ind, ${m}`,r_del:n=>`${n} fjernet`,r_mv:n=>`${n} flyttet`,r_dim:(n,m)=>`${n} er nu ${m}`,r_col:n=>`${n} har fået ny farve`,r_wall:'Væggene er malet',r_floor:'Gulvet er skiftet',r_room:m=>`Rummet er nu ${m}`,r_find:n=>`Der står ingen ${n.toLowerCase()} i rummet`,r_box:(n,m)=>`Jeg har ingen model af “${n}”, så der står en kasse på ${m}. Ret målene, så passer den.`,r_nej:'Det forstod jeg ikke. Skriv for eksempel “sort gulvlampe ved sofaen” eller “gør sofaen 240 bred”.',r_fuld:'Der er 80 ting i rummet. Fjern noget først.',
P:{foto:'Stue fra et foto',v_tv:'Vesterlys · Stue, 3 værelser',v_mf:'Vesterlys · Stue, 2 værelser',v_th:'Vesterlys · Stue, 4 værelser',v_ph:'Vesterlys · Penthouse',v_sove:'Vesterlys · Soveværelse',solhav:'Villa Solhav · Stue',etage:'Strandparken · Stue',hus07:'Hus 07 · Stue',tom:'Tomt rum',eget:'Jeres foto'}},
en:{h1:'Furnish the home before you move in',lead:'A photo becomes a floor plan and a 3D model to scale. Move the furniture, type new sizes and make pictures from any angle you like.',back:'All property demos',backT:'Back to the flat',load:'Measuring the room …',
v_foto:'Photo',v_hus:'3D model',v_top:'From above',v_oje:'In the room',v_hjo:'From the corner',
t_plan:'Plan',t_ting:'Furniture',t_rum:'Room',t_bil:'Pictures',plan:'Floor plan',liste:'Size list',kopi:'Copy the size list',hent:'Download floor plan',
g_sid:'Sofas and chairs',g_bord:'Tables',g_sov:'Bedroom',g_opb:'Storage',g_lys:'Lamps',g_pynt:'Decoration and textiles',g_kok:'Kitchen',g_bad:'Bathroom',g_byg:'Doors, windows and columns',
say:'Write what you want to change',sayph:'green armchair by the window',sayb:'Do it',eks:['Put a black floor lamp by the sofa','Make the sofa 280 cm wide','Paint the walls dusty green','Remove the column','Lay herringbone flooring','Hang a large picture above the sofa'],
b:'Width',d:'Depth',h:'Height',y:'Above floor',cm:'cm',venstre:'Turn left',hoejre:'Turn right',dub:'Duplicate',slet:'Remove',luk:'Close',farve:'Colour',und:'Undo',red:'Redo',
rumT:'Room size',loft:'Ceiling height',vaeg:'Walls',gulv:'Floor',stil:'Look',s_farve:'Colours',s_hvid:'White model',lysT:'Light',l_dag:'Day',l_aften:'Evening',nulstil:'Start over',tom:'Empty the room',
g_eg:'Light oak',g_moerk:'Dark wood',g_sild:'Herringbone',g_flise:'Tiles',g_beton:'Concrete',g_uld:'Carpet',
lav:'Make a picture from here',laver:n=>`Working out the light … ${n}%`,bilH:'Finished pictures',bilT:'Find an angle and press the button. The light builds up little by little, so shadows and corners turn soft.',foer:'Before',efter:'After',gem:'Save the picture',sml:'Compare with',s_foto:'the photo',s_tomt:'the empty room',s_intet:'nothing',version:'Picture',
fotoB:'Use your own photo',sdH:'Will the sofa fit?',sdT:'Take a photo with the whole back wall in view. Set the four corners, then put the furniture in.',sdA:'Take a photo',sdB:'Choose a photo',sdC:'Look at the demo first',fw1:'Drag the corners to the four corners of the back wall.',fw2:'Drag the yellow dot until the slanted lines follow the edges of the floor and ceiling.',fwh:'Measure the room',fwl:'Ceiling height in cm',fwb:'Back wall width in cm',fwk:'Camera',k1:'Phone, standard',k2:'Phone, wide angle (0.5×)',k3:'Phone, zoom (2×)',fwok:'Build the room',fwx:'Cancel',fwp:'The photo stays on your device. It is not sent anywhere. Sizes are a guide.',fwm:(b,d)=>`About ${b} × ${d} cm`,fwerr:'The picture could not be opened. Try a JPG or PNG file.',
fwdone:'The room is measured. Pick furniture and place it over the pieces in the photo.',mix:'Photo',mix2:'Model',
frit:'Everything fits',ram:(a,b)=>`${a} hits ${b.toLowerCase()}`,spaer:(a,b)=>`${a} blocks the ${b.toLowerCase()}`,ud:a=>`${a} is larger than the room`,
hj_m:'Tap a piece. Drag to turn the room.',hj_d:'Drag the furniture. Drag beside it to turn the room. Scroll to zoom.',hj_oje:'Drag to look around. Tap the floor to walk there.',
del:'Share',delt:'Link copied',kop:'Size list copied',fork:'Your own photo is not included in the link',cta:'Get this for your listings',cta2:'Get this',lng:'Language',
ctaH:'Get this for your own listings',ctaT:'We add your rooms, furniture and logo, so buyers can furnish the home on your own site. This is a demo with made-up homes, and nothing is sent.',ring:'Call +45 60 48 44 70',skriv:'Write to Wasla',
i1:'A photo of the living room',i2:'The room is measured',i3:'The furniture gets real sizes',i4:'Now you can move everything around',spring:'Skip',igen:'Watch it being built',vaelg:'Choose room',
r_ok:'Done',r_add:(n,m)=>`${n} added, ${m}`,r_del:n=>`${n} removed`,r_mv:n=>`${n} moved`,r_dim:(n,m)=>`${n} is now ${m}`,r_col:n=>`${n} has a new colour`,r_wall:'The walls are painted',r_floor:'The floor is changed',r_room:m=>`The room is now ${m}`,r_find:n=>`There is no ${n.toLowerCase()} in the room`,r_box:(n,m)=>`I have no model of “${n}”, so I placed a box of ${m}. Change the sizes to match.`,r_nej:'I did not understand that. Try “black floor lamp by the sofa” or “make the sofa 240 wide”.',r_fuld:'There are 80 items in the room. Remove something first.',
P:{foto:'Living room from a photo',v_tv:'Vesterlys · Living room, 3 rooms',v_mf:'Vesterlys · Living room, 2 rooms',v_th:'Vesterlys · Living room, 4 rooms',v_ph:'Vesterlys · Penthouse',v_sove:'Vesterlys · Bedroom',solhav:'Villa Solhav · Living room',etage:'Strandparken · Living room',hus07:'House 07 · Living room',tom:'Empty room',eget:'Your photo'}},
ar:{h1:'أثّث المنزل قبل أن تنتقل إليه',lead:'تتحول الصورة إلى مخطط ونموذج ثلاثي الأبعاد بمقاسات حقيقية. حرّك الأثاث، واكتب مقاسات جديدة، واصنع صوراً من أي زاوية تريدها.',back:'كل نماذج العقارات',backT:'العودة إلى الشقة',load:'نقيس الغرفة …',
v_foto:'الصورة',v_hus:'نموذج 3D',v_top:'من الأعلى',v_oje:'داخل الغرفة',v_hjo:'من الزاوية',
t_plan:'المخطط',t_ting:'الأثاث',t_rum:'الغرفة',t_bil:'الصور',plan:'المخطط',liste:'قائمة المقاسات',kopi:'انسخ القائمة',hent:'نزّل المخطط',
g_sid:'الأرائك والكراسي',g_bord:'الطاولات',g_sov:'غرفة النوم',g_opb:'التخزين',g_lys:'المصابيح',g_pynt:'الديكور والأقمشة',g_kok:'المطبخ',g_bad:'الحمّام',g_byg:'الأبواب والنوافذ والأعمدة',
say:'اكتب ما تريد تغييره',sayph:'كرسي أخضر بجانب النافذة',sayb:'نفّذ',eks:['ضع مصباح أرضي أسود بجانب الأريكة','اجعل عرض الأريكة 280','ادهن الجدران بالأخضر','احذف العمود','غيّر الأرضية إلى بلاط','علّق لوحة كبيرة فوق الأريكة'],
b:'العرض',d:'العمق',h:'الارتفاع',y:'فوق الأرض',cm:'سم',venstre:'أدر يساراً',hoejre:'أدر يميناً',dub:'نسخ',slet:'حذف',luk:'إغلاق',farve:'اللون',und:'تراجع',red:'إعادة',
rumT:'مقاسات الغرفة',loft:'ارتفاع السقف',vaeg:'الجدران',gulv:'الأرضية',stil:'المظهر',s_farve:'ألوان',s_hvid:'نموذج أبيض',lysT:'الإضاءة',l_dag:'نهار',l_aften:'مساء',nulstil:'ابدأ من جديد',tom:'أفرغ الغرفة',
g_eg:'بلوط فاتح',g_moerk:'خشب داكن',g_sild:'باركيه متعرّج',g_flise:'بلاط',g_beton:'خرسانة',g_uld:'موكيت',
lav:'اصنع صورة من هنا',laver:n=>`نحسب الإضاءة … ${n}٪`,bilH:'الصور الجاهزة',bilT:'اختر زاوية واضغط الزر. تُحسب الإضاءة تدريجياً فتصبح الظلال والزوايا ناعمة.',foer:'قبل',efter:'بعد',gem:'احفظ الصورة',sml:'قارن مع',s_foto:'الصورة الأصلية',s_tomt:'الغرفة الفارغة',s_intet:'لا شيء',version:'صورة',
fotoB:'استخدم صورتك',sdH:'هل تتّسع الغرفة للأريكة؟',sdT:'التقط صورة يظهر فيها الجدار الخلفي كاملًا. حدّد الزوايا الأربع، ثم ضع الأثاث.',sdA:'التقط صورة',sdB:'اختر صورة',sdC:'شاهد النموذج أولًا',fw1:'اسحب الزوايا إلى زوايا الجدار الخلفي الأربع.',fw2:'اسحب النقطة الصفراء حتى تتبع الخطوط المائلة حواف الأرضية والسقف.',fwh:'قياس الغرفة',fwl:'ارتفاع السقف بالسنتيمتر',fwb:'عرض الجدار الخلفي بالسنتيمتر',fwk:'الكاميرا',k1:'هاتف، عادي',k2:'هاتف، زاوية واسعة (0.5×)',k3:'هاتف، تقريب (2×)',fwok:'ابنِ الغرفة',fwx:'إلغاء',fwp:'تبقى الصورة على جهازك ولا تُرسل إلى أي مكان. المقاسات تقريبية.',fwm:(b,d)=>`حوالي ${b} × ${d} سم`,fwerr:'تعذّر فتح الصورة. جرّب ملف JPG أو PNG.',
fwdone:'تم قياس الغرفة. اختر الأثاث وضعه فوق القطع في الصورة.',mix:'الصورة',mix2:'النموذج',
frit:'كل شيء في مكانه',ram:(a,b)=>`${a} يصطدم بـ ${b}`,spaer:(a,b)=>`${a} يسدّ ${b}`,ud:a=>`${a} أكبر من الغرفة`,
hj_m:'اضغط على قطعة. اسحب لتدوير الغرفة.',hj_d:'اسحب الأثاث. اسحب بجانبه لتدوير الغرفة. مرّر للتقريب.',hj_oje:'اسحب لتنظر حولك. اضغط على الأرض لتمشي إليها.',
del:'مشاركة',delt:'تم نسخ الرابط',kop:'تم نسخ القائمة',fork:'صورتك الخاصة غير مضمّنة في الرابط',cta:'احصل عليه لعقاراتكم',cta2:'اطلبه',lng:'اللغة',
ctaH:'احصلوا عليه لعقاراتكم',ctaT:'نضيف غرفكم وأثاثكم وشعاركم، فيستطيع المشترون تأثيث المنزل على موقعكم. هذا نموذج تجريبي لعقارات خيالية، ولا يُرسل أي شيء.',ring:'اتصل 60 48 44 70 45+',skriv:'راسل Wasla',
i1:'صورة لغرفة المعيشة',i2:'نقيس الغرفة',i3:'يأخذ الأثاث مقاساته الحقيقية',i4:'الآن يمكنك تحريك كل شيء',spring:'تخطَّ',igen:'شاهد البناء',vaelg:'اختر الغرفة',
r_ok:'تم',r_add:(n,m)=>`أُضيف: ${n}، ${m}`,r_del:n=>`حُذف: ${n}`,r_mv:n=>`نُقل: ${n}`,r_dim:(n,m)=>`${n} الآن ${m}`,r_col:n=>`لون جديد: ${n}`,r_wall:'تم دهان الجدران',r_floor:'تم تغيير الأرضية',r_room:m=>`الغرفة الآن ${m}`,r_find:n=>`لا يوجد في الغرفة: ${n}`,r_box:(n,m)=>`لا يوجد نموذج لـ “${n}”، فوضعت صندوقاً بمقاس ${m}. عدّل المقاسات لتناسبه.`,r_nej:'لم أفهم ذلك. جرّب “مصباح أرضي أسود بجانب الأريكة” أو “اجعل عرض الأريكة 240”.',r_fuld:'يوجد 80 عنصراً في الغرفة. احذف شيئاً أولاً.',
P:{foto:'غرفة معيشة من صورة',v_tv:'Vesterlys · المعيشة، 3 غرف',v_mf:'Vesterlys · المعيشة، غرفتان',v_th:'Vesterlys · المعيشة، 4 غرف',v_ph:'Vesterlys · البنتهاوس',v_sove:'Vesterlys · غرفة النوم',solhav:'Villa Solhav · المعيشة',etage:'Strandparken · المعيشة',hus07:'Hus 07 · المعيشة',tom:'غرفة فارغة',eget:'صورتكم'}}};

/* ---------- ord ---------- længste ord vinder, så "sofabord" ikke bliver til "sofa" */
const ORD={
 hjsofa:'hjørnesofa,chaiselong,chaiselongsofa,l-sofa,u-sofa,corner sofa,sectional,l-shaped sofa,أريكة زاوية,كنبة زاوية',
 sofa:'sofa,sofaen,couch,settee,أريكة,الأريكة,كنبة,الكنبة',
 laenestol:'lænestol,lænestolen,armstol,øreklapstol,armchair,lounge chair,كرسي بذراعين,فوتيه',
 puf:'puf,puffen,skammel,pouf,ottoman,footstool,بوف',
 kontorstol:'kontorstol,kontorstolen,skrivebordsstol,office chair,desk chair,كرسي مكتب',
 barstol:'barstol,barstolen,barstole,bar stool,barstool,bar stools,كرسي بار',
 stol:'stol,stolen,stole,stolene,spisestol,spisestole,spisebordsstol,spisebordsstole,chair,chairs,dining chair,dining chairs,كرسي,الكرسي,كراسي',
 rundbord:'rundt bord,rundt spisebord,round table,round dining table,طاولة مستديرة',
 spisebord:'spisebord,spisebordet,bord,bordet,table,dining table,طاولة طعام,طاولة,الطاولة',
 sofabord:'sofabord,sofabordet,coffee table,طاولة قهوة,طاولة القهوة',
 sidebord:'sidebord,sidebordet,hjørnebord,side table,end table,طاولة جانبية',
 skrivebord:'skrivebord,skrivebordet,arbejdsbord,desk,مكتب,المكتب',
 enkeltseng:'enkeltseng,enkeltsengen,single bed,سرير مفرد',barneseng:'tremmeseng,tremmesengen,barneseng,babyseng,cot,crib,سرير أطفال',
 seng:'seng,sengen,dobbeltseng,dobbeltsengen,boxmadras,bed,double bed,سرير,السرير',
 natbord:'natbord,natbordet,natborde,sengebord,bedside table,nightstand,طاولة سرير',
 reol:'reol,reolen,bogreol,bogreolen,bookcase,bookshelf,مكتبة,المكتبة',kommode:'kommode,kommoden,skænk,skænken,chest of drawers,dresser,sideboard,خزانة أدراج',
 skab:'skab,skabet,garderobeskab,garderobe,klædeskab,wardrobe,closet,خزانة,خزانة ملابس',tvbord:'tv-bænk,tv-bænken,tv-bord,tvbord,tv-møbel,mediebænk,tv unit,tv stand,media unit,وحدة تلفاز',
 hylde:'hylde,hylden,væghylde,vægreol,shelf,wall shelf,رف,الرف',gulvlampe:'gulvlampe,gulvlampen,standerlampe,lampe,floor lamp,lamp,مصباح أرضي,مصباح,المصباح',
 bordlampe:'bordlampe,bordlampen,table lamp,مصباح طاولة',pendel:'pendel,pendlen,loftslampe,hængelampe,pendant,ceiling lamp,pendant lamp,مصباح معلق,مصباح معلّق,ثريا',
 potte:'potteplante,potteplanten,lille plante,potted plant,small plant,نبتة صغيرة',haengeplante:'hængeplante,hængeplanten,hanging plant,نبتة متدلية',
 plante:'plante,planten,stueplante,stor plante,palme,træ i potte,plant,tree,نبتة,النبتة',taeppe:'tæppe,tæppet,gulvtæppe,løber,rug,سجادة,السجادة',
 billede:'billede,billedet,maleri,plakat,kunst,picture,painting,poster,art,لوحة,صورة,اللوحة',spejl:'spejl,spejlet,mirror,مرآة,المرآة',
 gardin:'gardin,gardiner,gardinerne,curtain,curtains,ستائر,ستارة,الستائر',tv:'tv,tvet,fjernsyn,fjernsynet,skærm,television,تلفاز,التلفاز,تلفزيون',
 lameller:'lamelvæg,lamelvæggen,lameller,trælameller,trævæg,slatted wall,slats,wood panels,جدار خشبي',
 koekkenoe:'køkkenø,køkkenøen,kogeø,kitchen island,island,جزيرة مطبخ,جزيرة',koekken:'køkken,køkkenet,køkkenskabe,kitchen,مطبخ,المطبخ',koeleskab:'køleskab,køleskabet,køl,fridge,refrigerator,ثلاجة,الثلاجة',
 toilet:'toilet,toilettet,wc,مرحاض',vask:'vask,vasken,håndvask,basin,sink,مغسلة',bruser:'bruser,bruseren,brus,brusekabine,shower,دش',badekar:'badekar,badekarret,bathtub,bath,حوض استحمام',
 vindue:'vindue,vinduet,vinduer,terrassedør,window,نافذة,النافذة,شباك',doer:'dør,døren,door,باب,الباب',aabning:'åbning,åbningen,opening,فتحة',soejle:'søjle,søjlen,stolpe,column,pillar,عمود,العمود',klaver:'klaver,klaveret,piano,بيانو',pejs:'pejs,pejsen,brændeovn,brændeovnen,fireplace,stove,مدفأة,المدفأة',kasse:'kasse,kassen,box,صندوق'};
const TING_ORD=Object.entries(ORD).flatMap(([t,s])=>s.split(',').map(o=>[o,t])).sort((a,b)=>b[0].length-a[0].length);
const FARVER=[['støvet grøn,støvgrøn,salviegrøn,salvie,dusty green,sage','#a9b8a2'],['mørkegrøn,flaskegrøn,dark green','#2f4a3d'],['grøn,green,أخضر,الأخضر,خضراء','#5f8064'],['mørkeblå,marineblå,navy,dark blue,كحلي','#27394f'],['lyseblå,light blue,سماوي','#aac4d3'],['støvet blå,dusty blue','#8fa5b3'],['blå,blue,أزرق,الأزرق,زرقاء','#46698c'],
 ['terrakotta,terracotta,rust,brændt orange','#b5653c'],['bordeaux,vinrød,burgundy','#6b2a35'],['rød,red,أحمر,الأحمر,حمراء','#b23b30'],['orange,برتقالي','#d9813b'],['karrygul,sennepsgul,okker,mustard,ochre','#c99a35'],['gul,yellow,أصفر,الأصفر,صفراء','#e8c24a'],['støvet rosa,rosa,lyserød,pink,dusty pink,وردي','#d9aea6'],['lilla,purple,بنفسجي','#7d6590'],
 ['mørkegrå,koksgrå,antracit,dark grey,dark gray,charcoal,رمادي داكن','#4a4e50'],['lysegrå,light grey,light gray','#cfd1cf'],['grå,grey,gray,رمادي,رمادية','#9a9d9c'],['sort,black,أسود,الأسود,سوداء','#262829'],['knækket hvid,råhvid,off-white,offwhite,cream,creme','#f0ebe0'],['hvid,white,أبيض,الأبيض,بيضاء','#f6f5f1'],['beige,sand,بيج','#d3c4ab'],
 ['valnød,walnut','#6f4a30'],['mørkt træ,dark wood','#5d3a26'],['egetræ,eg,oak,بلوط','#c79a68'],['fyr,birk,lyst træ,pine,birch,light wood','#dcc096'],['brun,cognac,læder,brown,leather,بني','#8a5836'],['messing,guld,brass,gold,ذهبي','#c2a05a']]
 .flatMap(([s,c])=>s.split(',').map(o=>[o,c])).sort((a,b)=>b[0].length-a[0].length);
const GULV=[['sildebensparket,sildeben,herringbone,متعرج,متعرّج','sild'],['mørkt træ,mørkt trægulv,mørke planker,dark wood,خشب داكن','moerk'],['fliser,klinker,marmor,tiles,tile,marble,بلاط,رخام','flise'],['beton,concrete,microcement,خرسانة','beton'],['gulvtæppe,væg-til-væg,tæppegulv,carpet,موكيت','uld'],['lys eg,eg,egeplanker,planker,trægulv,parket,parketgulv,oak,wood,wooden,خشب,بلوط','eg']].flatMap(([s,k])=>s.split(',').map(o=>[o,k])).sort((a,b)=>b[0].length-a[0].length);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const B='[^\\p{L}\\p{N}]',end='(?:e|t|et|en|ne|s)?';
function find(s,liste,boej){for(const[o,k]of liste){const m=new RegExp(`(^|${B})(?:و|ال|بال|لل)?${esc(o)}${boej&&/[a-zæøå]$/.test(o)?end:''}(?=$|${B})`,'u').exec(s);if(m)return{k,i:m.index+m[1].length,l:m[0].length-m[1].length,o}}return null}
const har=(s,...o)=>o.some(x=>new RegExp(`(^|${B})(?:${x})(?=$|${B})`,'u').test(s));
const TAL={en:1,et:1,to:2,tre:3,fire:4,fem:5,seks:6,otte:8,one:1,a:1,an:1,two:2,three:3,four:4,five:5,six:6,eight:8,'كرسيين':2,'ثلاثة':3,'أربعة':4,'ستة':6};

export function forstaa(raa){
 const dele=raa.toLowerCase().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/(\d),(\d)/g,'$1.$2').split(/\s*(?:[;\n]|,(?!\d)|\.(?:\s|$)|(?:^|\s)(?:og så|og|and then|and|then|derefter)\s+(?=(?:sæt|tilføj|læg|hæng|stil|fjern|slet|gør|mal|flyt|drej|skift|put|add|place|hang|remove|delete|make|paint|move|turn|rotate|change|lay)\s)|\s+ثم\s+)\s*/u).map(x=>x&&x.trim()).filter(Boolean);
 return dele.map(d=>led(d,raa))}
function maal(s){const r={},cm=(a,u)=>{a=parseFloat(a);return Math.round(u&&/^m(?!m)|^م$/.test(u)&&!/^cm/.test(u)?a*100:!u&&a<12&&!Number.isInteger(a)?a*100:a)};
 const x=/(\d+(?:\.\d+)?)\s*(cm|m|سم|م)?\s*(?:x|×|\*|gange|by|في)\s*(\d+(?:\.\d+)?)\s*(cm|m|سم|م)?(?:\s*(?:x|×|\*|gange|by|في)\s*(\d+(?:\.\d+)?)\s*(cm|m|سم|م)?)?/u.exec(s);
 if(x){const u=x[6]||x[4]||x[2];r.w=cm(x[1],u);r.d=cm(x[3],u);if(x[5])r.h=cm(x[5],u);r.kryds=1;s=s.replace(x[0],' ')}
 for(const[k,o]of[['w','bred|bredt|brede|bredde|bredden|lang|langt|længde|wide|width|long|length|عرض|عرضه|عرضها|طول'],['d','dyb|dybt|dybde|dybden|deep|depth|عمق'],['h','høj|højt|høje|højde|højden|high|tall|height|ارتفاع']]){
  let m=new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(cm|m|سم|م)?\\s*(?:i\\s+|in\\s+)?(?:${o})(?=$|${B})`,'u').exec(s)||new RegExp(`(?:^|${B})(?:${o})((?:\\s+[^\\s\\d]+){0,2}?)\\s+(?:på |til |of |to |إلى )?(\\d+(?:\\.\\d+)?)\\s*(cm|m|سم|م)?`,'u').exec(s);
  if(m){const v=m.length>3;r[k]=v?cm(m[2],m[3]):cm(m[1],m[2]);s=s.replace(m[0],v?' '+m[1]+' ':' ')}}
 if(r.w==null&&r.d==null&&r.h==null){const m=/(\d+(?:\.\d+)?)\s*(cm|m|سم|م)(?=$|[^\p{L}])/u.exec(s);if(m){r.w=cm(m[1],m[2]);s=s.replace(m[0],' ')}}
 return{r,s}}
function led(s,raa){
 const hele=s,{r:mm,s:u}=maal(s);s=u;
 const pers=/(\d)[\s-]*(?:personers|pers|seater|person)/.exec(s);if(pers)s=s.replace(pers[0],' ');
 /* hvor: del sætningen ved forholdsordet, så "lampe ved sofaen" ikke flytter sofaen */
 const steder=[['over','oven over|over|above|فوق'],['under','under|beneath|below|تحت'],['foran','foran|in front of|أمام'],['ved','ved siden af|ved|hen til|over til|til|over to|to|إلى|nær|tæt på|next to|beside|by|near|بجانب|عند|قرب|إلى جانب'],['mod','op ad|op mod|mod|langs|against|along|على طول'],['paa','oven på|på|on top of|on|على'],['i','i|in|في']];
 let sted=null,foer=s,efter='';for(const[k,o]of steder){const m=new RegExp(`(^|\\s)(?:${o})\\s+(.+)$`,'u').exec(s);if(m&&(!sted||m.index<foer.length)){const t=find(m[2],TING_ORD),v=har(m[2],'hjørnet','hjørne','corner','the corner','الزاوية','زاوية','midten','middle','center','centre','المنتصف','الوسط','væggen','vægge','wall','the wall','الحائط','الجدار','venstre.*','højre.*','left.*','right.*');if(t||v){sted={k,t:t&&t.k,hj:har(m[2],'hjørnet','hjørne','.*corner','الزاوية','زاوية'),mi:har(m[2],'midten','.*middle','.*center','.*centre','المنتصف','الوسط'),si:har(m[2],'venstre.*','.*left.*','يسار.*')?'W':har(m[2],'højre.*','.*right.*','يمين.*')?'E':har(m[2],'bag.*','back.*')?'N':null};foer=s.slice(0,m.index);efter=m[2]}}}
 const ting=find(foer,TING_ORD)||(sted?null:find(s,TING_ORD)),farve=find(ting?foer.slice(0,ting.i)+' '+foer.slice(ting.i+ting.l)+(sted?'':' '):s,FARVER,1)||(sted?find(efter,FARVER,1):null),k={maal:mm,farve:farve&&farve.k,sted,ting:ting&&ting.k};
 const slet=har(hele,'fjern','slet','væk med','tag .* væk','remove','delete','take away','get rid of','احذف','أزل'),flyt=har(hele,'flyt','ryk','move','shift','انقل','حرّك','حرك'),drej=har(hele,'drej','roter','vend','turn','rotate','أدر'),nyt=har(hele,'sæt','tilføj','stil','hæng','læg','indsæt','ny','nyt','endnu','add','put','place','hang','insert','new','another','ضع','أضف','علّق','علق'),goer=har(hele,'gør','skal være','ændr','skift','lav','make','change','set','اجعل','غيّر','غير');
 const stor=har(foer,'stor','stort','store','large','big','كبيرة','كبير'),lille=har(foer,'lille','små','small','صغيرة','صغير');if(stor)k.skala=1.35;if(lille&&k.ting!=='potte')k.skala=.75;
 if(har(hele,'gulv','gulvet','floor','flooring','الأرضية','أرضية')||(!ting&&find(s,GULV)&&har(hele,'læg','lay','trægulv','mørkt trægulv','mørke planker','sildeben','sildebensparket','tæppegulv','parketgulv','egeplanker'))){const g=find(s,GULV);if(g&&(!ting||ting.k==='taeppe'))return{gør:'gulv',v:g.k}}
 if(!slet&&!(ting&&(ting.k!=='lameller')&&(nyt||!har(hele,'mal','paint','ادهن')))&&(har(hele,'mal','paint','ادهن')||har(foer,'væg','væggen','vægge','væggene','wall','walls','the walls','الجدران','الحائط'))&&k.farve)return{gør:'vaeg',v:k.farve};
 if(har(foer,'rum','rummet','stuen','værelset','room','the room','الغرفة')&&!ting&&(mm.w||mm.d||mm.h))return{gør:'rum',maal:mm};
 if(har(hele,'loft','loftet','loftshøjde','loftshøjden','ceiling','السقف')&&!ting&&(mm.w||mm.h))return{gør:'rum',maal:{h:mm.h||mm.w}};
 if(ting){
  if(slet)return{gør:'slet',ting:ting.k,alle:har(hele,'alle','all','كل')};
  if(drej){const g=/(\d+)\s*(?:grader|°|degrees)/.exec(hele);return{gør:'drej',ting:ting.k,v:g?+g[1]:har(hele,'rundt','around')?180:90}}
  if(flyt)return{gør:'flyt',...k};
  if(goer&&!nyt||(!nyt&&/(en|et|ne)$/.test(ting.o)&&/^[a-zæøå-]+$/.test(ting.o)&&ORDBEST.has(ting.o)&&(mm.w||mm.d||mm.h||k.farve))||(!nyt&&har(foer,'the')&&(k.farve||mm.w||mm.h)))return{gør:'ret',...k,bredere:har(hele,'bredere','større','længere','wider','bigger','larger','longer','أكبر','أعرض')?1.2:har(hele,'smallere','mindre','kortere','narrower','smaller','shorter','أصغر')?.8:0};
  const f=foer.slice(0,ting.i).trim().split(/\s+/);let antal=1;for(const o of f)if(TAL[o]>1)antal=TAL[o];else if(/^[2-9]$/.test(o))antal=+o;
  if(pers&&(ting.k==='sofa'||ting.k==='hjsofa')&&!mm.w)k.maal={...mm,w:[0,90,165,220,280,340][Math.min(5,+pers[1])]};
  return{gør:'ny',...k,antal:Math.min(8,antal)}}
 /* ukendt ting med mål: en kasse med det rigtige navn */
 if(!slet&&!flyt&&!drej&&(nyt||(mm.w&&mm.d))){const o=foer.replace(new RegExp(`(^|\\s)(sæt|tilføj|stil|hæng|læg|indsæt|ny|nyt|en|et|der er|add|put|place|hang|insert|new|a|an|ضع|أضف|علّق|cm|سم)(?=\\s|$)`,'gu'),' ').replace(farve?farve.o:'\0','').replace(/\s+/g,' ').trim();
  if(/\p{L}{3}/u.test(o)&&o.length<34)return{gør:'ukendt',navn:o,...k}}
 return{gør:'nej'}}
const ORDBEST=new Set(TING_ORD.map(x=>x[0]).filter(o=>/(en|et|erne)$/.test(o)&&!/^(garden|table)$/.test(o)));
