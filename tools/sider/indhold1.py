# Tekster til undersiderne. a = (fil, menu, overskrift, intro, [én tekst pr. vare i samme rækkefølge som i data.py])
# b = (fil, menu, overskrift, intro, trin-overskrift, [(titel, tekst)], beregner, [(spørgsmål, svar)])   c = [(overskrift, tekst)] om at finde vej
# beregner = (overskrift, (antal-tekst, min, max, start), [(valg, pris pr. antal)], [(tilvalg, pris, 'stk' eller 'fast')])
S={}
S['restaurant']=dict(
a=('menu','Menukort','Menukortet, ret for ret.','Alt laves i vores eget køkken. Sig til, hvis du ikke tåler noget, så finder vi en løsning.',[
 'Kikærterne ligger i blød natten over og koges møre, før de blendes med tahin og citron. Den er god alene med varmt brød.',
 'Auberginen grilles direkte på kullene, til skindet er sort. Det er dér, røgsmagen kommer fra.',
 'Mest persille og kun lidt bulgur, sådan som den laves i Libanon. Vi hakker den i hånden lige før servering.',
 'Sprøde udenpå, grønne indeni. Vi steger dem først, når du har bestilt.',
 'Kyllingen trækker et døgn i citron, hvidløg og yoghurt, før den kommer over trækullene. Serveres med hvidløgscreme og brød.',
 'Lammet hakkes samme dag og æltes med persille, løg og syv krydderier. Formes på spyd og grilles hurtigt.',
 'Et fad til to med det hele, så I slipper for at vælge. Der er salat, brød og hvidløgscreme til.']),
b=('selskaber','Selskaber','Fyld bordet, og lad os klare resten.','Fødselsdag, firmamiddag eller hele familien. Vi dækker op til 20 personer og sender maden ind, som den bliver færdig.','Sådan bliver aftenen',[
 ('Mezze først','Otte små retter midt på bordet, så alle kan komme i gang med det samme.'),
 ('Så grillen','Fade med kylling, kafta og lam. Vegetarer får deres eget fad.'),
 ('Noget sødt','Baklava og myntete, når I er klar. Vi skynder ikke på nogen.')],
 ('Regn på jeres aften',('Gæster',6,20,12),[('Mezze-bord',245),('Mezze og grill',345),('Hele menuen med dessert',395)],[('Vand og sodavand hele aftenen',65,'stk'),('Egen kage medbragt',300,'fast')]),
 [('Kan vi få maden med hjem i stedet?','Ja. Bestil to dage før, så pakker vi den i fade, der kan varmes i ovnen.'),('Hvad med allergier?','Skriv dem i beskeden. Vi mærker fadene, så alle ved, hvad de kan spise.'),('Hvornår skal vi give antal?','Senest to dage før. En enkelt mere eller mindre finder vi ud af.')]),
c=[('Med tog og bus','Metroen er fem minutters gang væk, og bussen holder på hjørnet.'),('På cykel','Der er cykelstativer lige foran døren.'),('I bil','Der er betalt parkering i sidegaderne. Regn med ti minutter til at finde en plads.')])
S['pizza']=dict(
a=('menu','Menukort','Fire pizzaer. Én dej. 450 grader.','Vi har få pizzaer på kortet, fordi vi hellere vil lave dem rigtigt. Allergener står ved hver.',[
 'Den, vi selv spiser mest. San Marzano-tomater, fior di latte og basilikum, der lægges på, når pizzaen er ude af ovnen.',
 'Tynde skiver pepperoni, der krøller i varmen og bliver sprøde i kanten.',
 'Nduja er en blød, stærk pølse fra Calabrien. Honningen tager toppen af varmen.',
 'Hvid bund uden tomat. Svampene steges først, så de ikke gør dejen våd.',
 'Rester af pizzadejen, bagt med smør, hvidløg og persille. Godt at dele, mens I venter.',
 'Lavet samme morgen med mascarpone og stærk kaffe. Der er ikke alkohol i.']),
b=('pizzafest','Pizzafest','Vi kommer med ovnen. I kommer sultne.','Vi har en mobil stenovn på trailer. Den kan stå i haven, på arbejdspladsen eller ved forsamlingshuset.','Sådan foregår det',[
 ('Vi kommer en time før','Ovnen skal bruge 45 minutter til at blive varm. Vi skal bruge en plads på 3 gange 5 meter.'),
 ('Pizzaerne bages løbende','Gæsterne vælger mellem fire slags. En pizza tager 90 sekunder.'),
 ('Vi rydder op','Vi tager asken og æskerne med. I skal ikke vaske noget af.')],
 ('Hvad koster jeres fest?',('Gæster',20,150,40),[('To timer, fri pizza',145),('Tre timer, fri pizza',175)],[('Salat og oliven',35,'stk'),('Tiramisu',45,'stk'),('Kørsel over 30 km',600,'fast')]),
 [('Hvad hvis det regner?','Ovnen har tag. Vi bager i al slags vejr undtagen storm.'),('Kan I bage glutenfrit?','Vi har glutenfri bund, men den bages i samme ovn. Den dur derfor ikke til cøliaki.'),('Hvor tidligt skal vi bestille?','Om sommeren gerne to måneder før. Resten af året er to uger som regel nok.')]),
c=[('Hent selv','Der er en kort holdeplads foran døren. Sæt blinklyset på, så kommer vi ud med pizzaen, hvis der er travlt.'),('Levering','Vi kører selv ud inden for 5 km. Du får en sms, når pizzaen er på vej.'),('Spis her','Vi har 14 pladser ved vinduet. Dem kan man ikke booke.')])
S['burger']=dict(
a=('menu','Menukort','Fire burgere. Ingen fyld.','Kødet hakkes hver morgen og smashes på en jernplade, så kanterne bliver sprøde.',[
 'To tynde bøffer, cheddar, syltede agurker og vores egen sauce. Start her, hvis det er første gang.',
 'Dobbelt op på det hele og masser af løg, der steges ned i kødet. Kræver to hænder.',
 'Kyllingelår i kærnemælk natten over, paneret og friteret. Kålsalaten holder den frisk.',
 'En hel portobello med gedeost, der smelter ned i den. Også bestilt af dem, der spiser kød.',
 'Skåret i køkkenet og friteret to gange. Trøffelmayoen er med i prisen.',
 'Rørt på rigtig is. Vælg vanilje, jordbær eller kakao.']),
b=('food-truck','Food truck','Grill 42 på hjul.','Vi kører ud med jernpladen til firmafester, festivaler og bryllupper. I får samme burger som i byen.','Det skal vi bruge',[
 ('Plads og strøm','En plan plads på 7 gange 3 meter og ét almindeligt kraftstik.'),
 ('Et tidspunkt','Vi laver 80 burgere i timen. Er I flere end 120, sætter vi en ekstra plade op.'),
 ('En menu','I vælger to burgere på forhånd. Den ene kan være Svampen, så alle kan være med.')],
 ('Beregn jeres pris',('Gæster',30,300,80),[('Burger',95),('Burger og pommes frites',125),('Burger, pommes frites og sodavand',145)],[('Milkshake',39,'stk'),('Start efter kl. 21',1500,'fast')]),
 [('Er der et mindstebeløb?','Ja, svarende til 30 gæster. Ellers kan det ikke betale sig at tænde pladen.'),('Kan I levere til kontoret?','Ja, fra 15 burgere. Så kommer vi på cykel med termokasser.'),('Har I vegansk?','Svampen kan laves med vegansk ost. Skriv det i bestillingen.')]),
c=[('Til fods','Fem minutter fra banegården. Følg lugten.'),('Take away','Bestil på siden, og gå direkte til lugen. Du skal ikke stå i kø.'),('Pladser','30 siddepladser inde og 20 ude, når vejret er til det.')])
S['taco']=dict(
a=('menu','Menukort','Små tacos. Store smage.','Tortillaerne presses af majsmasa hele dagen. De er glutenfri, og de er bedst inden for to minutter.',[
 'Svinekød marineret i chili og ananas, skåret tyndt og stegt sprødt. Løg og koriander på toppen.',
 'Svinenakke, der har stået i ovnen i seks timer, og en syrlig salsa på grønne tomater.',
 'Kylling simret i chipotle. Den er mildere, end den ser ud, og børn kan som regel godt lide den.',
 'Svampe stegt hårdt på panden med sorte bønner og smuldret cotija. Uden cotija er den vegansk.',
 'Avocadoen moses, når du bestiller. Chipsene er vores egne tortillaer fra i går.',
 'Kold risdrik med kanel. Den slukker chilien bedre end øl.']),
b=('taco-bar','Taco-bar ud af huset','Byg selv. Spis igen.','Vi leverer tortillaer, fyld, salsaer og lime i varme kasser. I stiller det frem og går i gang.','Det er med i kassen',[
 ('Tre slags fyld','Vælg mellem fire. Ét af dem må gerne være Hongos, så vegetarerne er dækket.'),
 ('Tre salsaer','Mild, medium og én, vi advarer om. De er mærket med farver.'),
 ('En vejledning','På ét ark: hvad der skal stå hvor, og hvordan tortillaerne holdes varme.')],
 ('Beregn din taco-bar',('Personer',10,100,20),[('Tre tacos pr. person',115),('Fire tacos pr. person',145)],[('Guacamole og chips',35,'stk'),('Churros',39,'stk'),('Levering i København',250,'fast')]),
 [('Hvor stærkt er det?','Fyldet er mildt. Det stærke ligger i salsaen, så hver kan styre det selv.'),('Hvor længe holder det sig varmt?','To timer i kasserne. Tortillaerne kan også varmes på en tør pande.'),('Hvornår skal jeg bestille?','Dagen før inden kl. 12. Til mere end 50 personer gerne en uge før.')]),
c=[('Til fods','Seks minutter fra stationen, på den solrige side af gaden.'),('Bord','Vi tager ikke imod reservationer. Køen går hurtigt, for tacos tager to minutter.'),('Sent på aftenen','Køkkenet lukker en halv time før døren.')])
S['konditori']=dict(
a=('broed-og-kager','Brød og kager','Bagt i nat. Klar kl. 6.30.','Surdejen er fra 2009 og får mad hver dag. Her kan du læse, hvad der er i det, vi bager.',[
 'Hele kerner, surdej og en lang nat i ovnen. Det holder sig i fem dage i en brødkasse.',
 'Hæver i 20 timer. Sprød skorpe og store huller. Bedst samme dag og ristet dagen efter.',
 'Fire boller med havre og solsikkekerner. De kan fryses, og de smager af noget.',
 'Foldet 27 gange med smør. Den drysser, og det er meningen.',
 'Dej med kardemomme og en remonce, der bliver sej i bunden. Den sælges altid ud først.',
 'Tre bunde, vaniljecreme og bær efter sæson. Skriv, hvad der skal stå på den.']),
b=('bestil-kage','Kager til fest','Kagen, de husker bagefter.','Fødselsdag, barnedåb eller reception. Fortæl, hvor mange I er, og hvad den må smage af, så tegner vi et forslag.','Fra idé til kage',[
 ('Vælg størrelse','Regn med ét stykke til hver. Børn spiser mindre, bedsteforældre mere.'),
 ('Vælg smag','Hindbær, citron, chokolade eller nød. Vi har altid prøver liggende om lørdagen.'),
 ('Hent den kold','Kagen står på en plade i en æske. Den kan tåle en time i en bil uden varme på.')],
 ('Hvad koster kagen?',('Personer',10,60,20),[('Klassisk lagkage',33),('Chokoladekage med bær',38),('Bryllupskage i etager',65)],[('Tekst eller navn på kagen',50,'fast'),('Marcipanfigur',95,'fast'),('Levering i Odense',150,'fast')]),
 [('Hvor lang tid før skal jeg bestille?','To dage for lagkage. Tre uger for bryllupskager, fordi vi mødes til en smagsprøve.'),('Kan I lave uden gluten?','Chokoladekagen kan laves uden mel. Vi bager med hvede i samme lokale, så der kan være spor.'),('Kan jeg få en smagsprøve?','Ja, kig forbi lørdag formiddag.')]),
c=[('Tidligt på dagen','Kom inden kl. 9, hvis du vil have det hele at vælge imellem.'),('Forudbestilt','Din pose står på hylden til venstre. Gå bare forbi køen.'),('Parkering','To pladser med 15 minutters gratis parkering lige foran.')])
S['kaffe']=dict(
a=('boenner','Vores bønner','Fire kaffer, og hvor de kommer fra.','Vi kender navnene på de fire farme, vi køber af. Her er, hvad du kan forvente i koppen.',[
 'Dyrket i 1.700 meters højde. Rund og sød med smag af mælkechokolade og æble. Den, vi giver nye kunder.',
 'Vasket kaffe med duft af blomster og citrus. Lad være med at komme mælk i den første kop.',
 'Tør og nøddeagtig med karamel i slutningen. God til stempelkande og til alle, der bare vil have en god kop kaffe.',
 'En blanding, der er ristet mørkere og kan bære mælk. Kører også fint på en fuldautomatisk maskine.',
 'Keramik holder på varmen og kan komme i opvaskeren. Der er 40 filtre med, så du kan gå i gang samme dag.',
 'Kværner til to kopper ad gangen. Friskmalet gør en større forskel, end en dyr maskine gør.']),
b=('abonnement','Abonnement','Friskristet kaffe, før du løber tør.','Vi rister tirsdag og sender onsdag. Du vælger mængde og kan sætte det på pause fra din telefon.','Sådan kører det',[
 ('Sig, hvordan du brygger','Filter, stempel eller espresso. Så maler vi rigtigt, eller sender hele bønner.'),
 ('Få en ny pose','Hver uge, hver anden uge eller én gang om måneden. Vi skifter mellem farmene, hvis du vil.'),
 ('Skift eller stop','Der er ingen binding. Skriv inden mandag, så når vi det før ristningen.')],
 ('Hvad koster det om måneden?',('Poser på 250 g',1,12,2),[('Husets blanding',79),('Skiftende farme',89),('Kun Etiopien',95)],[('Malet til din brygger',0,'fast'),('Ekstra pose til en ven',85,'fast')]),
 [('Hvor meget kaffe skal jeg bruge?','En pose på 250 g giver cirka 16 kopper filterkaffe.'),('Hvor længe er den frisk?','Den er bedst fra dag 5 til dag 40 efter ristning. Datoen står på posen.'),('Leverer I til kontorer?','Ja. Skriv, hvor mange I er, så regner vi et forslag ud.')]),
c=[('Se ristningen','Kom tirsdag formiddag. Så står døren til risteriet åben, og der er smagsprøver.'),('Hent selv','Vælg afhentning på siden, så sparer du fragten.'),('Parkering','Der er P-hus tre minutter væk.')])
S['julelatte']=dict(
a=('menu','Menukort','Kaffe, som du plejer at få den.','Havremælk koster ikke ekstra. Alle drikke kan laves uden koffein, og isen er med om sommeren.',[
 'Dobbelt shot fra det lokale risteri. Spørg, hvad der er i kværnen i dag.',
 'Dobbelt shot og tæt skum. Vi laver den i en kop på 18 cl, så kaffen stadig kan smages.',
 'Lidt mindre skum og lidt mere kaffe end en cappuccino.',
 'Kanel, appelsinskal og flødeskum. Den er på kortet fra 1. december, til kanden er tom nytårsaften.',
 'Kommer med cykelbud hver morgen kl. 7.15. Er væk omkring kl. 11.',
 'Kogt på havremælk med æbler, der er stegt i smør og kanel. Mætter til frokost.']),
b=('firmakaffe','Kaffe til kontoret','Bedre kaffe til mødet.','Vi kommer med termokander, kopper og snegle på cyklen. Alt hentes igen samme dag.','Sådan gør vi',[
 ('Bestil inden kl. 16','Så står det hos jer næste morgen på det tidspunkt, I vælger.'),
 ('Vi stiller det frem','Kaffe, te, mælk og havremælk. Rigtige kopper, hvis I er under 20.'),
 ('Vi henter igen','Stil bakken i receptionen. I skal ikke skylle noget.')],
 ('Beregn jeres morgen',('Personer',6,60,12),[('Kaffe og te',32),('Kaffe, te og kanelsnegl',58),('Morgenmad med grød og brød',89)],[('Juice',22,'stk'),('Levering før kl. 7.30',120,'fast')]),
 [('Hvor kører I hen?','Frederiksberg og Indre By. Uden for det skriver du, så finder vi ud af det.'),('Kan vi få faktura?','Ja, samlet én gang om måneden.'),('Er kaffen varm?','Termokanderne holder den varm i tre timer.')]),
c=[('Hent på vejen','Bestil, når du går hjemmefra. Den står klar på disken efter fem minutter.'),('Barnevogne','Der er plads til fire inde og flere under markisen.'),('Arbejd her','Vi har strøm ved bænken. I weekenden vil vi helst have pladserne til gæster uden computer.')])
S['jul']=dict(
a=('menu','Menukort','Det smager af december.','Alt på kortet laves i huset. Spørg, hvis du vil have opskriften på gløggen. Du får den nok ikke.',[
 'Mørk chokolade smeltet i mælk, flødeskum og skumfiduser, der får lidt ild. Kan laves på havremælk.',
 'Rødvin, der har trukket med krydderier i tre dage. Rosinerne ligger i rom, så den er til de voksne.',
 'Solbær og de samme krydderier uden alkohol. Serveres i de samme kopper, så ingen føler sig snydt.',
 'Bagt i støbejernspande, mens du ser på. Kommer med hindbærsyltetøj og et bjerg af flormelis.',
 'Vores mormors. Der er kun én mandel pr. bord, og præmien er en marcipangris.']),
b=('juleselskab','Juleselskaber','Hele huset kan blive jeres.','Vi holder julefrokoster, personalehygge og familieeftermiddage for op til 45. I får ild i ovnen og et bord, der er dækket.','Sådan kan det se ud',[
 ('Velkomst','Gløgg eller varm æblemost ved døren og æbleskiver på fade.'),
 ('Maden','Små retter midt på bordet: sild, ribbensteg, rødkål og ost.'),
 ('Slutningen','Risalamande og kaffe. Vi lægger sangbøger frem, men ingen bliver tvunget.')],
 ('Beregn jeres julehygge',('Gæster',10,45,20),[('Gløgg og æbleskiver',115),('Lille julefrokost',265),('Stor julefrokost',345)],[('Kreativt bord til børnene',25,'stk'),('Hele huset for jer selv',2500,'fast')]),
 [('Hvornår kan man booke?','Fra 1. november. Fredag og lørdag går først.'),('Må børnene løbe rundt?','Ja. Der er et hjørne med saks, lim og glanspapir.'),('Hvad laver I resten af året?','Vi holder lukket og glæder os.')]),
c=[('Fra stationen','Ti minutters gang gennem gågaden. Kig efter lyskæderne.'),('Med barnevogn','Der er en rampe i gården. Ring på klokken.'),('Uden bord','Under fire personer finder vi som regel plads, selv om der er travlt.')])
S['gourmet']=dict(
a=('varer','Fra gården','Seks ting, og hvordan vi laver dem.','Vi laver kun det, sæsonen giver. Når et glas er udsolgt, kommer det igen næste år.',[
 'Slynget koldt i juli og rørt i en uge, så den bliver blød. Smager af kløver og lind.',
 'Bierne flyttes til lyngen i august. Den er mørk, kraftig og næsten for god til te.',
 'Bærrene plukkes om morgenen og koges samme dag i små gryder. Der er 70 procent bær i.',
 'Habanero fra drivhuset og hvidløg i dansk rapsolie. Begynd med en dråbe.',
 'Honning, syltetøj og vores eget knækbrød i en æske med hø i bunden.',
 'Seks glas, vi vælger efter, hvad der er bedst lige nu. Skriv, hvis modtageren ikke tåler noget.']),
b=('firmagaver','Firmagaver','En gave, der bliver spist op.','Vi pakker æsker til medarbejdere og kunder med jeres kort i. Alt kommer fra gården eller fra naboer, vi kender.','Fra bestilling til bord',[
 ('Fortæl, hvor mange','Og om der er nogen, der ikke spiser honning eller nødder.'),
 ('Få en prøveæske','Vi sender én, så I ved, hvad de får. Den er gratis fra 25 æsker.'),
 ('Vi sender til alle','Samlet til kontoret eller hjem til hver enkelt. I sender os en liste.')],
 ('Hvad koster gaverne?',('Æsker',10,300,30),[('Lille æske',195),('Mellem æske',295),('Stor æske',395)],[('Kort med jeres tekst',12,'stk'),('Sendt til hver modtager',49,'stk')]),
 [('Hvornår skal vi bestille til jul?','Senest 15. november. Så kan vi love, at alt når frem.'),('Er priserne med moms?','Ja. I får en faktura, hvor momsen står for sig.'),('Kan vi besøge jer?','Ja, vi viser gerne bistaderne frem fra maj til august.')]),
c=[('Vejen hertil','Kør efter det hvide træskilt. Den sidste kilometer er grusvej.'),('Hunde','Er velkomne i snor. Vi har høns.'),('Udenfor åbningstid','Der står et skab ved lågen med honning og æg. Betal med MobilePay.')])
S['sodavand']=dict(
a=('smage','Smagene','Fire smage, og hvad der er i dem.','Vand, frugt, lidt sukker og bobler. Hele listen står på flasken, og den er kort.',[
 'Presset citron og frisk ingefær, der trækker natten over. Den river lidt i halsen på den gode måde.',
 'Rabarberne kommer fra en mark på Tåsinge. Syrlig, lyserød og aldrig farvet.',
 'Vi plukker blomsterne i to uger i juni. Når de er brugt, er de brugt.',
 'Seks af hver, så familien kan blive enige om, hvilken der er bedst. Det bliver de ikke.']),
b=('til-erhverv','Til caféer og butikker','Sæt Smedjebrus på hylden.','Vi leverer til caféer, kantiner og gårdbutikker i hele landet. Små ordrer er fine, og I får svar af os og ikke af et callcenter.','Sådan kommer I i gang',[
 ('Få fire flasker','Vi sender en prøve af hver smag. Det koster ikke noget.'),
 ('Bestil fra to kasser','Skriv eller ring. Vi sender med fragtmand tirsdag og torsdag.'),
 ('Få et skilt','Vi har kridttavler og bordkort, hvis I vil have dem.')],
 ('Pris til erhverv',('Kasser',2,60,8),[('Op til 2 smage',239),('Alle 4 smage',249)],[('Kridttavle til disken',95,'fast'),('Køleskab på lån',0,'fast')]),
 [('Hvor længe kan de holde sig?','12 måneder uåbnet. Hyldeblomst er bedst det første halve år.'),('Tager I tomme flasker retur?','Ja, der er pant på, og fragtmanden kan tage kasserne med.'),('Er priserne med moms?','Beregneren viser priser uden moms, fordi den er til erhverv.')]),
c=[('Smag på stedet','Der er åbent til bryggeriet fredag eftermiddag. Vi skænker, og I spørger.'),('Hent selv','Kasser kan hentes ved porten mod havnen.'),('Parkering','Der er god plads på kajen.')])
S['frisor']=dict(
a=('behandlinger','Behandlinger','Hvad sker der i stolen?','Vi begynder altid med at spørge, hvad du plejer at gøre om morgenen. Så klipper vi noget, du selv kan sætte.',[
 'Vask, klip og styling. Vi klipper med saks i toppen og maskine i siderne, medmindre du vil have det anderledes.',
 'Varmt håndklæde, olie og kniv i kanten. Vi viser dig, hvordan du selv holder formen.',
 'Det hele på én gang, så hår og skæg passer sammen. Det er den, de fleste booker.',
 'Vask, klip og føn. Har du krøller, klipper vi dem tørre.',
 'Vi blander farven, mens du ser på. Klip og pleje er med. Kom gerne til en gratis farvesnak først.',
 'De må sidde på skødet, og de må gerne holde pause. Der er en tegnefilm i spejlet.']),
b=('bryllup-og-fest','Bryllup og fest','Alle klar til tiden.','Vi sætter hår til brude, gomme, konfirmander og hele følget. Det kan være i salonen eller hjemme hos jer.','Planen for dagen',[
 ('Prøven','Cirka en måned før. Tag slør, smykker og billeder med. Vi skriver ned, hvad vi gør.'),
 ('Morgenen','Vi begynder med dem, der er mest rolige. Bruden bliver sat sidst, så det holder.'),
 ('Resten af dagen','I får en lille pose med nåle og spray, hvis noget løsner sig på dansegulvet.')],
 ('Hvad koster det for jer?',('Personer',1,12,3),[('Opsætning',595),('Opsætning og prøve',895)],[('Vi kommer hjem til jer',750,'fast'),('Skægtrim til gommen',175,'fast')]),
 [('Hvor tidligt skal vi booke?','Lørdage i maj til september bør bookes tre måneder før.'),('Hvad hvis nogen bliver syge?','Sig til dagen før, så koster det ikke noget.'),('Kører I uden for byen?','Ja, op til 40 km. Længere væk aftaler vi en pris.')]),
c=[('Med tog','Stationen er fire minutters gang herfra.'),('Uden tid','Vi tager drop-in, når der er en ledig stol. Det er lettest før kl. 11.'),('Kommer du for sent?','Ring. Op til ti minutter når vi det som regel alligevel.')])
S['skonhed']=dict(
a=('behandlinger','Behandlinger','Hvad du får, og hvor lang tid det tager.','Første gang taler vi om din hud, før vi begynder. Er der noget, vi ikke bør røre ved, siger vi det og anbefaler, at du taler med din læge.',[
 'Rens, peeling, maske og massage. Et godt sted at starte, hvis det er første gang.',
 'Grundig rens med damp. Du kan være lidt rød resten af dagen, så book den ikke lige før en fest.',
 'Ansigt, nakke og skuldre. Ingen maske og intet program, bare ro.',
 'Vipperne løftes og farves. De skal holdes tørre det første døgn.',
 'Vi tegner formen op, før vi begynder, så du kan sige til. Farve er med.']),
b=('gavekort','Gavekort og veninder','Giv en time, hvor ingen vil noget.','Et gavekort kan sendes på mail med det samme eller hentes i en konvolut. I kan også komme flere sammen.','Kom to eller tre',[
 ('I får klinikken for jer selv','Tirsdag og torsdag aften holder vi åbent for grupper.'),
 ('I skiftes','Mens den ene får behandling, sidder de andre med te og fødderne oppe.'),
 ('I går hjem sammen','Regn med to en halv time, hvis I er tre.')],
 ('Beregn en aften for jer',('Personer',2,6,3),[('Ansigtsmassage',395),('Klassisk ansigtsbehandling',695)],[('Bryn til alle',245,'stk'),('Bobler og snacks',300,'fast')]),
 [('Hvor længe gælder gavekortet?','Tre år fra den dag, det er købt.'),('Kan det byttes?','Ja, modtageren vælger selv behandling og kan lægge til.'),('Må gravide komme?','Ja, men sig det, når du booker, så tilpasser vi behandlingen.')]),
c=[('Parkering','To timers gratis parkering på vejen. Husk P-skiven.'),('Før du kommer','Kom gerne uden makeup. Ellers fjerner vi den.'),('Afbud','Flyt tiden gratis indtil dagen før via linket i din sms.')])
S['sauna']=dict(
a=('priser','Billetter og tilvalg','Halvfems minutter uden telefon.','Alle billetter gælder begge saunaer, bruser, omklædning og trappen ned i vandet.',[
 'Kom, som du er. Du får et skab med lås og kan gå ud og ind, så tit du vil.',
 'Ti gange til dig og dem, du har med. Kortet er digitalt og udløber ikke.',
 'Den lille sauna for jer selv i to timer. I styrer varmen, og vi kommer med brænde.',
 'Tykt håndklæde og badekåbe. Lægges klar i dit skab, hvis du har booket det.',
 'Saunamesteren styrer varme, duft og musik i tre runder. Man må gå ud undervejs.']),
b=('gruppe','Grupper og firmaer','Den bedste teambuilding er at tie stille.','Vi tager imod firmaer, polterabender og vinterbaderklubber. I behøver ikke have prøvet det før.','Tre runder på to timer',[
 ('Varm op','Ti minutter ved 80 grader. Vi fortæller, hvordan man trækker vejret, før man går i vandet.'),
 ('Gus','Is, birkeris og duft. Det er her, folk begynder at grine.'),
 ('Vandet','Dem, der vil, hopper i. Dem, der ikke vil, hepper. Bagefter er der suppe.')],
 ('Pris for jeres gruppe',('Deltagere',8,14,10),[('To timer med gus',225),('To timer med gus og suppe',295)],[('Håndklæde og badekåbe',40,'stk'),('Kun jer i hele anlægget',2200,'fast')]),
 [('Skal man være i god form?','Nej, men er du gravid eller har problemer med hjertet, så tal med din læge først.'),('Har man badetøj på?','Ja, i de fælles timer. I privat sauna bestemmer I selv.'),('Hvad med alkohol?','Den venter til bagefter. Sauna og alkohol passer dårligt sammen.')]),
c=[('Med letbanen','Stoppestedet er seks minutter fra døren, ud ad kajen.'),('Tag med','Badetøj, vandflaske og noget at sidde på. Resten kan lejes.'),('Vinter','Der er is på trappen i januar og februar. Vi salter, men gå langsomt.')])
S['vaskeri']=dict(
a=('priser','Priser og pleje','Sådan behandler vi dit tøj.','Hver pose vaskes for sig. Vi blander aldrig dit tøj med andres.',[
 'Sorteret, vasket, tørret og foldet. Vejes, når vi henter det, så du kender prisen med det samme.',
 'Vasket ved 60 grader og rullet. Skriv, hvis der er nogen, der ikke tåler vaskemiddel med duft.',
 'Vasket og tørret langsomt med bolde, så fyldet ikke klumper. Tager to døgn.',
 'Strøget i hånden på krave og manchetter. Kommer på bøjle eller foldet.',
 'Jakke og bukser sammen, så farven følges ad. Vi syr løse knapper fast.',
 'Vi tjekker foret og lommerne først. Ja, vi har fundet mange nøgler.']),
b=('abonnement','Abonnement og erhverv','Vasketøj, der passer sig selv.','Vi henter på en fast dag og kommer tilbage to dage efter. Det virker til familier, og det virker til klinikker og restauranter.','En almindelig uge',[
 ('Mandag','Sæt posen på trappen eller i receptionen inden kl. 9.'),
 ('Tirsdag','Vi vasker, tørrer og folder. Du får en sms med vægten.'),
 ('Onsdag','Det hele ligger foldet ved døren, og der er en tom pose til næste uge.')],
 ('Hvad koster det om måneden?',('Kilo om ugen',5,60,8),[('Familie',149),('Klinik eller salon',139),('Restaurant',129)],[('Skjorter på bøjle, 5 om ugen',995,'fast'),('Ekstra afhentning',320,'fast')]),
 [('Hvordan er prisen regnet ud?','Den viser en måned med fire uger. Vejer posen mindre, betaler du for det, den vejer.'),('Kan jeg holde pause?','Ja. Skriv inden søndag, så springer vi en uge over.'),('Hvad hvis noget bliver ødelagt?','Så ringer vi og finder ud af, hvad det kostede. Det sker sjældent.')]),
c=[('Vi kommer til dig','Afhentning på hverdage mellem kl. 7 og 9 eller 17 og 19.'),('Indlevering','Du kan også komme forbi. Kvitteringen kommer på sms.'),('Bygning uden elevator?','Det er vi vant til.')])
