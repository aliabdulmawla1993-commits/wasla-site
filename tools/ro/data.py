# Indhold til Waslas skabeloner (fiktive virksomheder). Fotos: Pexels-ID'er.
# mode: order (bestil mad), shop (webshop/kurv), book (book tid), contact (henvendelse)
H_SHOP = [('Man–fre', '10–17.30'), ('Lørdag', '10–15'), ('Søndag', 'Lukket')]
T = []
def t(**k): T.append(k)

t(id='restaurant', name='Sahten', kind='Libanesisk restaurant', town='Nørrebro, København', addr='Blågårdsgade 9, 2200 København N', phone='31 42 19 08', ac='#8a4b2a',
  mode='book', cta='Book bord', h1='Libanesisk mad, som vi spiser den derhjemme.', lead='Mezze til hele bordet, grillspyd over trækul og brød, der bages, mens I venter. Vi har 40 pladser, så book gerne bord i weekenden.',
  photos=[32401042, 29253330, 14930572], cap='Hummus, mutabal og tabbouleh laves hver morgen.',
  facts=[('Åbent 17–22', 'Tirsdag til søndag'), ('40 pladser', 'Også selskaber op til 20'), ('Take away', 'Ring og bestil')],
  groups=[('Mezze', [('Hummus', 'Kikærter, tahin, citron og olivenolie', 65), ('Mutabal', 'Grillet aubergine med tahin', 65), ('Tabbouleh', 'Persille, bulgur, tomat og mynte', 70), ('Falafel', '5 stk. med tahinsauce', 75)]),
          ('Fra grillen', [('Shish tawook', 'Marineret kylling med hvidløgscreme', 165), ('Kafta', 'Hakket lam med persille og løg', 175), ('Mixed grill', 'Kylling, kafta og lam til to', 395)])],
  note='Min mor lærte mig at lave hummus, før jeg kunne skrive. Opskriften har vi ikke ændret, og brødet bager vi stadig selv hver aften.', owner='Rami, kok og ejer',
  hours=[('Tir–tor', '17–22'), ('Fre–lør', '17–23'), ('Søndag', '17–21'), ('Mandag', 'Lukket')], open=[17, 22], closed=[1], step=30, services=['Bord til 2', 'Bord til 4', 'Bord til 6', 'Selskab 8–20'])

t(id='pizza', name='Forno 450', kind='Pizzeria', town='Roskilde', addr='Skomagergade 31, 4000 Roskilde', phone='46 35 22 10', ac='#a33a24',
  mode='order', cta='Bestil pizza', h1='Napolitansk pizza fra stenovnen på 90 sekunder.', lead='Dejen hæver i 48 timer, og ovnen kører på bøgetræ ved 450 grader. Hent selv eller få den bragt inden for 5 km.',
  photos=[6223172, 9419406, 3343627], cap='Vores ovn er bygget i Napoli og fyret med dansk bøgetræ.',
  facts=[('48 timers dej', 'Italiensk tipo 00-mel'), ('Levering 39 kr.', 'Gratis over 300 kr.'), ('Klar på 15 min.', 'Når du henter selv')],
  groups=[('Pizza', [('Margherita', 'Tomat, fior di latte, basilikum', 95), ('Pepperoni', 'Tomat, mozzarella, pepperoni', 109), ('Diavola', 'Nduja, chili og honning', 119), ('Funghi', 'Hvid bund, svampe, timian og parmesan', 115)]),
          ('Ved siden af', [('Hvidløgsbrød', 'Med smør og persille', 45), ('Tiramisu', 'Lavet her i huset', 55)])],
  note='Jeg åbnede Forno, fordi jeg ikke kunne finde en pizza i Roskilde, der smagte som i Napoli. Nu bager vi omkring 300 om ugen.', owner='Luca, pizzabager',
  hours=[('Man–tor', '16–21'), ('Fre–lør', '12–22'), ('Søndag', '12–21')], open=[16, 21], fee=39, freeFrom=300)

t(id='burger', name='Grill 42', kind='Burgerbar', town='Aarhus C', addr='Frederiksgade 42, 8000 Aarhus C', phone='86 12 42 42', ac='#3d3a36',
  mode='order', cta='Bestil burger', h1='Burgere af dansk oksekød, hakket her hver morgen.', lead='Smashet på jernpladen, sprøde kanter og brioche fra bageren rundt om hjørnet. Spis her eller hent på vej hjem.',
  photos=[27098510, 5488051, 16637682], cap='Pommes frites skæres i hånden og koges to gange.',
  facts=[('Dansk kød', 'Fra Thise-egnen'), ('Vegetar', 'Svampe-patty på alle burgere'), ('Hent selv', 'Klar på 12 minutter')],
  groups=[('Burgere', [('Classic', 'Okse, cheddar, pickles og husets sauce', 119), ('Double smash', 'To bøffer, dobbelt ost og løg', 149), ('Chicken', 'Sprød kylling, kålsalat og chilimayo', 125), ('Svampen', 'Portobello, gedeost og rucola', 115)]),
          ('Tilbehør', [('Pommes frites', 'Med trøffelmayo', 39), ('Milkshake', 'Vanilje, jordbær eller kakao', 49)])],
  note='Vi holder menuen kort med vilje. Seks burgere, som vi laver rigtig godt, i stedet for tyve, vi laver okay.', owner='Mads og Jonas',
  hours=[('Man–tor', '11–21'), ('Fre–lør', '11–22'), ('Søndag', '12–20')], open=[11, 21])

t(id='taco', name='Luna Taquería', kind='Tacobar', town='Vesterbro, København', addr='Istedgade 88, 1650 København V', phone='33 21 08 55', ac='#b24a2f',
  mode='order', cta='Bestil tacos', h1='Tacos med majstortillas, vi presser selv.', lead='Små, varme tortillas med langtidsbraiseret kød, frisk salsa og lime. Tre stykker er et måltid, fem er en god aften.',
  photos=[8448169, 15434309, 29349424], cap='Majsen kommer fra Oaxaca og males her hver dag.',
  facts=[('3 for 99 kr.', 'Bland selv'), ('Glutenfri', 'Alle tortillas'), ('Åbent sent', 'Til 23 fredag og lørdag')],
  groups=[('Tacos', [('Al pastor', 'Svin, ananas, løg og koriander', 38), ('Carnitas', 'Langtidsstegt svin og salsa verde', 38), ('Pollo', 'Kylling i chipotle', 36), ('Hongos', 'Svampe, bønner og cotija', 34)]),
          ('Andet', [('Guacamole og chips', 'Lavet på bestilling', 65), ('Horchata', 'Ris, kanel og vanilje', 35)])],
  note='Vi startede med en vogn på Kødbyen og flyttede ind på Istedgade i 2022. Salsaen er stadig den samme.', owner='Ana, kok',
  hours=[('Man–tor', '12–22'), ('Fre–lør', '12–23'), ('Søndag', '12–21')], open=[12, 22])

t(id='konditori', name='Bager Holm', kind='Bageri og konditori', town='Odense', addr='Vestergade 18, 5000 Odense C', phone='66 11 08 18', ac='#8b6a3e',
  mode='order', cta='Bestil til afhentning', h1='Bestil dit morgenbrød i aften, og hent det varmt i morgen.', lead='Surdejsbrød, croissanter og lagkager. Bestil inden kl. 20, så ligger din pose klar fra kl. 6.30.',
  photos=[2245293, 11855347, 29380140], cap='Croissanterne lamineres med dansk smør over to dage.',
  facts=[('Åbner 6.30', 'Alle dage'), ('Surdej', 'Fra vores egen kultur fra 2009'), ('Lagkager', 'Bestil 2 dage før')],
  groups=[('Brød', [('Rugbrød', 'Surdej, 1 kg', 42), ('Hvedebrød', 'Langtidshævet', 38), ('Grovboller', '4 stk.', 32)]),
          ('Kager', [('Croissant', 'Smør', 22), ('Kanelsnegl', 'Med remonce', 24), ('Lagkage', 'Til 10 personer', 325)])],
  note='Vi bager alt fra bunden i baglokalet, og vi står op kl. 3, så du ikke skal. Det har vi gjort i 15 år.', owner='Karen og Ole Holm',
  hours=[('Alle dage', '6.30–17'), ('Søn', '6.30–14')], open=[7, 17])

t(id='kaffe', name='Brænderiet', kind='Kafferisteri', town='Aalborg', addr='Jomfru Ane Gade 4, 9000 Aalborg', phone='98 12 44 07', ac='#5b4636',
  mode='shop', cta='Køb kaffe', h1='Kaffe ristet i små portioner hver tirsdag.', lead='Vi køber bønner direkte fra fire farme og rister dem selv. Du får dem sendt samme uge, så de stadig er friske.',
  photos=[4264047, 894695, 22718754], cap='Vores rister tager 12 kg ad gangen.',
  facts=[('Ristet tirsdag', 'Sendt onsdag'), ('Fri fragt', 'Over 300 kr.'), ('Abonnement', 'Stop når du vil')],
  groups=[('Bønner, 250 g', [('Huila, Colombia', 'Mælkechokolade og rød æble', 89), ('Sidama, Etiopien', 'Blomster og bergamot', 99), ('Cerrado, Brasilien', 'Nødder og karamel', 79), ('Husets espresso', 'Mørk og fyldig', 85)]),
          ('Udstyr', [('V60-filter', 'Keramik, inkl. 40 filtre', 189), ('Håndkværn', 'Justerbar keramik', 449)])],
  note='Jeg begyndte at riste i en popcornmaskine i min kælder. I dag rister vi 400 kg om måneden, men stadig efter smag og ikke efter uret.', owner='Søren, rister',
  hours=H_SHOP, open=[10, 17], fee=39, freeFrom=300)

t(id='julelatte', name='Kaffebaren', kind='Kaffebar', town='Frederiksberg', addr='Gl. Kongevej 120, 1850 Frederiksberg C', phone='33 31 12 20', ac='#7a2f2f',
  mode='order', cta='Bestil til afhentning', h1='Bestil din kaffe på vej, så står den klar.', lead='Espresso fra lokale ristere, havremælk uden ekstra pris og julelatte med kanel og appelsin hele december.',
  photos=[16466496, 30226594, 30298109], cap='Vores baristaer laver omkring 400 kopper om dagen.',
  facts=[('Klar på 5 min.', 'Hent ved disken'), ('Havremælk', 'Uden ekstra pris'), ('Stempelkort', 'Hver 10. kop gratis')],
  groups=[('Kaffe', [('Espresso', 'Dobbelt shot', 30), ('Cappuccino', 'Med skum af hel- eller havremælk', 42), ('Flat white', 'Dobbelt shot og mælk', 45), ('Julelatte', 'Kanel, appelsin og flødeskum', 52)]),
          ('Til', [('Kanelsnegl', 'Fra Bager Holm', 28), ('Havregrød', 'Med æble og nødder', 45)])],
  note='Vi er tre, der deler vagterne. Hvis du kommer hver morgen, kender vi din bestilling, før du siger den.', owner='Ida, Ali og Tobias',
  hours=[('Man–fre', '7–18'), ('Weekend', '8–17')], open=[7, 18])

t(id='jul', name='Vinterhaven', kind='Julecafé', town='Helsingør', addr='Stengade 52, 3000 Helsingør', phone='49 21 52 52', ac='#2f5a45',
  mode='book', cta='Book bord', h1='Varm kakao, æbleskiver og plads til hele familien.', lead='I december er vi en julecafé med hjemmelavet kakao, gløgg og æbleskiver. Book bord, hvis I er mere end fire.',
  photos=[14829096, 3329110, 35085043], cap='Kakaoen laves på mørk chokolade og sødmælk.',
  facts=[('Åbent til 23. dec.', 'Alle dage'), ('Børnehjørne', 'Med juleklip'), ('Gavekort', 'Fra 100 kr.')],
  groups=[('Drikke', [('Varm kakao', 'Med flødeskum og skumfiduser', 48), ('Gløgg', 'Med rosiner og mandler', 55), ('Børnegløgg', 'Uden alkohol', 35)]),
          ('Spise', [('Æbleskiver', '5 stk. med syltetøj og flormelis', 59), ('Risalamande', 'Med kirsebærsauce', 55)])],
  note='Hele december pynter vi op, og hver lørdag læser vi julehistorie kl. 11. Kom gerne forbi med de små.', owner='Lone, vært',
  hours=[('Man–fre', '11–20'), ('Weekend', '10–20')], open=[11, 20], services=['Bord til 2', 'Bord til 4', 'Bord til 6', 'Bord til 8'])

t(id='gourmet', name='Markhuset', kind='Gårdbutik og delikatesser', town='Stevns', addr='Højstrupvej 7, 4660 Store Heddinge', phone='56 50 12 77', ac='#7d6a2c',
  mode='shop', cta='Se varerne', h1='Honning, syltetøj og chili fra vores egen gård.', lead='Vi har 40 bistader og en køkkenhave på 2 hektar. Det, vi ikke selv spiser, kommer på glas og sælges her.',
  photos=[38179370, 9105967, 38179370], cap='Sommerhonningen slynges i juli og august.',
  facts=[('Egen gård', 'På Stevns siden 1988'), ('Gaveæsker', 'Fra 195 kr.'), ('Fragt 49 kr.', 'Gratis over 400 kr.')],
  groups=[('Fra gården', [('Sommerhonning', '450 g, kold slynget', 85), ('Lynghonning', '250 g, fra Rold Skov', 95), ('Jordbærsyltetøj', 'Med 70 % bær', 59), ('Chiliolie', 'Habanero og hvidløg', 75)]),
          ('Gaver', [('Lille gaveæske', 'Honning, syltetøj og knækbrød', 195), ('Stor gaveæske', 'Seks glas efter sæson', 395)])],
  note='Min far startede med fem bistader. Jeg har overtaget gården, og honningen smager stadig af det, der blomstrer her.', owner='Birgitte, gårdejer',
  hours=[('Fre–søn', '10–16'), ('Resten', 'Webshop')], open=[10, 16], fee=49, freeFrom=400)

t(id='sodavand', name='Smedjebrus', kind='Lokalt bryggeri', town='Svendborg', addr='Havnepladsen 3, 5700 Svendborg', phone='62 21 03 03', ac='#2f6b6b',
  mode='shop', cta='Køb en kasse', h1='Sodavand brygget på frugt og ikke på farvestof.', lead='Fire smage, rigtig frugt og en tredjedel af sukkeret. Køb en kasse på 24 og få den leveret med fragtmand.',
  photos=[8792418, 3651044, 18223320], cap='Vi brygger 2.000 flasker om ugen i den gamle smedje på havnen.',
  facts=[('Rigtig frugt', 'Ingen farvestoffer'), ('33 cl glas', 'Pant 1 kr.'), ('Til erhverv', 'Caféer og butikker')],
  groups=[('Kasser á 24', [('Citron og ingefær', 'Frisk og skarp', 336), ('Rabarber', 'Fra Fyn', 336), ('Hyldeblomst', 'Plukket i juni', 336), ('Blandet kasse', '6 af hver', 336)])],
  note='Vi ville lave en sodavand, vores egne børn måtte drikke. Det tog to år at få smagen rigtig uden alt sukkeret.', owner='Mette og Kasper',
  hours=H_SHOP, open=[10, 16], fee=99, freeFrom=1000)

t(id='frisor', name='Salon Klip', kind='Frisør og barber', town='Valby', addr='Valby Langgade 61, 2500 Valby', phone='36 16 61 61', ac='#3b4a5a',
  mode='book', cta='Book tid', h1='Klip, skæg og farve. Book selv på 30 sekunder.', lead='Vi er fire frisører, der har klippet i Valby siden 2014. Book online, eller kig forbi, hvis der er en ledig stol.',
  photos=[9992820, 4625632, 7697319], cap='Vi bruger kun produkter uden parfume til følsom hovedbund.',
  facts=[('Book online', 'Døgnet rundt'), ('Walk-in', 'Når der er plads'), ('Gavekort', 'Fra 200 kr.')],
  groups=[('Herre', [('Herreklip', 'Inkl. vask', 325), ('Skægtrim', 'Med varmt håndklæde', 175), ('Klip og skæg', 'Den samlede pakke', 450)]),
          ('Dame', [('Dameklip', 'Kort til mellemlangt hår', 495), ('Farve', 'Hel farve inkl. klip', 1195), ('Børneklip', 'Under 12 år', 225)])],
  note='Vi taler hellere om din dag end om produkter. Det er derfor, de fleste af vores kunder har været her i mange år.', owner='Yasmin, ejer',
  hours=[('Man–fre', '9–18'), ('Lørdag', '9–15'), ('Søndag', 'Lukket')], open=[9, 18], closed=[0], step=30, services=['Herreklip', 'Klip og skæg', 'Dameklip', 'Farve', 'Børneklip'])

t(id='skonhed', name='Glød', kind='Skønhedsklinik', town='Hellerup', addr='Strandvejen 140, 2900 Hellerup', phone='39 62 40 14', ac='#9a5a5a',
  mode='book', cta='Book behandling', h1='Ansigtsbehandlinger, vipper og bryn. I ro og uden pres.', lead='Vi starter altid med en snak om din hud, så du kun får det, du har brug for. Ingen salg af cremer, du ikke skal bruge.',
  photos=[4207234, 5069494, 4207234], cap='Behandlingsrummet ligger ud mod gården, så der er stille.',
  facts=[('Uddannede kosmetologer', 'Medlem af FDK'), ('Første gang', '15 % rabat'), ('Gavekort', 'Fra 300 kr.')],
  groups=[('Ansigt', [('Klassisk ansigtsbehandling', '60 minutter', 695), ('Dybderens', '75 minutter', 845), ('Ansigtsmassage', '30 minutter', 395)]),
          ('Vipper og bryn', [('Vippe-lift', 'Holder 6–8 uger', 495), ('Brynsfarve og form', '30 minutter', 295)])],
  note='Jeg har arbejdet som kosmetolog i 12 år. Det vigtigste, jeg har lært, er at lytte, før jeg rører ved noget.', owner='Camilla, kosmetolog',
  hours=[('Tir–fre', '10–19'), ('Lørdag', '10–15'), ('Søn–man', 'Lukket')], open=[10, 19], closed=[0, 1], step=30, services=['Klassisk ansigtsbehandling', 'Dybderens', 'Ansigtsmassage', 'Vippe-lift', 'Brynsfarve og form'])

t(id='sauna', name='Hede', kind='Sauna ved havnen', town='Aarhus Ø', addr='Bassin 7, 8000 Aarhus C', phone='86 70 07 07', ac='#7a4a2e',
  mode='book', cta='Book saunatid', h1='Sauna på 85 grader og et koldt dyk i havnen.', lead='To saunaer med plads til 14, saunagus hver hele time og en trappe direkte ned i vandet. Book en tid på 90 minutter.',
  photos=[13286770, 31092898, 36818223], cap='Vi fyrer med birketræ fra Djursland.',
  facts=[('90 minutter', 'Pr. booking'), ('Saunagus', 'Hver hele time'), ('Privat sauna', 'Til 8 personer')],
  groups=[('Billetter', [('Enkeltbillet', '90 minutter', 145), ('Klippekort', '10 besøg', 1195), ('Privat sauna', 'Op til 8 personer, 2 timer', 1600)]),
          ('Tilvalg', [('Leje af håndklæde', 'Og badekåbe', 40), ('Saunagus-hold', 'Med duftolier, 45 minutter', 95)])],
  note='Vi byggede saunaen af gamle bådplanker. Det lugter stadig lidt af tjære, og det er meningen.', owner='Mikkel, saunamester',
  hours=[('Alle dage', '7–22')], open=[7, 21], step=90, services=['Enkeltbillet', 'Privat sauna', 'Saunagus-hold'])

t(id='vaskeri', name='Skum', kind='Vaskeri og rens', town='Østerbro', addr='Østerbrogade 102, 2100 København Ø', phone='35 26 10 20', ac='#3a5a78',
  mode='book', cta='Book afhentning', h1='Vi henter dit vasketøj og bringer det foldet tilbage.', lead='Book en afhentning, læg posen på trappen, og få det hele vasket, tørret og foldet inden for 48 timer.',
  photos=[2347642, 15108275, 10207554], cap='Vi bruger svanemærket vaskemiddel uden parfume.',
  facts=[('Retur på 48 timer', 'Hverdage'), ('Svanemærket', 'Uden parfume'), ('Abonnement', 'Fra 349 kr./md.')],
  groups=[('Vask', [('Vask og fold', 'Pr. kg', 39), ('Sengetøj', 'Pr. sæt', 69), ('Dyne', 'Enkelt', 149)]),
          ('Rens', [('Skjorte', 'Vasket og strøget', 59), ('Habit', 'Jakke og bukser', 249), ('Frakke', 'Uld eller dun', 229)])],
  note='Vi er et familievaskeri med tre maskiner og en varebil. Vi kender de fleste af vores kunders skjorter.', owner='Henrik og Pia',
  hours=[('Man–fre', '7–19'), ('Lørdag', '9–14'), ('Søndag', 'Lukket')], open=[8, 19], closed=[0], step=60, services=['Afhentning af vasketøj', 'Afhentning af rens', 'Abonnement'])

t(id='skraedder', name='Nål og Tråd', kind='Skrædder', town='Frederiksberg', addr='Værnedamsvej 12, 1819 Frederiksberg C', phone='33 24 12 12', ac='#2f3b5a',
  mode='book', cta='Book prøvning', h1='Skræddersyet jakkesæt og ændringer, der sidder.', lead='Vi syr habitter efter mål og retter det tøj, du allerede har. Book en prøvning, så tager vi målene og viser stofferne.',
  photos=[6764997, 6765655, 6766383], cap='Vi har over 200 stoffer fra italienske og engelske væverier.',
  facts=[('Efter mål', 'Klar på 6 uger'), ('Ændringer', 'Klar på 3 dage'), ('Siden 1996', 'Samme værksted')],
  groups=[('Efter mål', [('Jakkesæt', 'To prøvninger, uld', 8900), ('Skjorte', 'Bomuld, efter mål', 1100), ('Frakke', 'Uld eller kashmir', 7500)]),
          ('Ændringer', [('Opsyning af bukser', 'Med usynlig søm', 195), ('Indsyning af jakke', 'I siden', 450), ('Ny lynlås', 'Bukser eller nederdel', 225)])],
  note='Jeg lærte faget af min far, som lærte det af sin. En god jakke skal kunne holde i tyve år, og den skal sidde fra første dag.', owner='Hassan, skrædder',
  hours=[('Man–fre', '10–18'), ('Lørdag', '10–14')], open=[10, 18], closed=[0], services=['Prøvning til jakkesæt', 'Prøvning til skjorte', 'Ændring'])

t(id='smykker', name='Aurum', kind='Guldsmed', town='Aarhus C', addr='Badstuegade 6, 8000 Aarhus C', phone='86 13 06 06', ac='#8a6d2f',
  mode='book', cta='Book en snak', h1='Vielsesringe og smykker, vi laver i hånden.', lead='Vi tegner ringen sammen med jer, støber den i genbrugsguld og graverer den, inden I henter den.',
  photos=[6262837, 6263060, 7167017], cap='Alt guld i værkstedet er genbrugsguld.',
  facts=[('Genbrugsguld', '14 og 18 karat'), ('Klar på 3 uger', 'Vielsesringe'), ('Gravering', 'Med i prisen')],
  groups=[('Ringe', [('Vielsesring', '14 kt., 4 mm, pr. stk.', 4800), ('Forlovelsesring', 'Med lab-diamant 0,3 ct', 9500), ('Ring af jeres eget guld', 'Vi smelter om', 2200)]),
          ('Service', [('Ændring af størrelse', 'Op eller ned', 450), ('Rens og polering', 'Mens du venter', 150)])],
  note='De fleste ringe, vi laver, er til nogen, der skal giftes. Det er stadig den bedste del af jobbet at høre historien bag.', owner='Sofie, guldsmed',
  hours=[('Tir–fre', '11–17.30'), ('Lørdag', '10–14')], open=[11, 17], closed=[0, 1], services=['Snak om vielsesringe', 'Snak om forlovelsesring', 'Omsmeltning af guld'])

t(id='ur', name='Hora', kind='Urmager', town='Kolding', addr='Jernbanegade 22, 6000 Kolding', phone='75 52 22 22', ac='#3a3a3a',
  mode='book', cta='Book service', h1='Service og reparation af ure. Også dem fra din farfar.', lead='Vi skiller uret ad, renser, smører og justerer det, så det går præcist igen. Du får et fast tilbud, før vi går i gang.',
  photos=[8327880, 8327581, 8327686], cap='Værkstedet har repareret ure i Kolding siden 1971.',
  facts=[('Fast pris', 'Før vi starter'), ('2 års garanti', 'På service'), ('Batteri', 'Mens du venter')],
  groups=[('Service', [('Batteriskift', 'Inkl. tæthedstest', 195), ('Service af automatur', 'Rens, smøring og justering', 1950), ('Service af lommeur', 'Efter vurdering', 2400)]),
          ('Andet', [('Nyt glas', 'Mineral eller safir', 450), ('Rem', 'Læder, med montering', 395)])],
  note='Jeg er tredje generation i forretningen. Min farfar reparerede ure for halvdelen af byen, og nogle af dem kommer stadig ind til mig.', owner='Erik, urmager',
  hours=[('Man–fre', '10–17.30'), ('Lørdag', '10–13')], open=[10, 17], closed=[0], services=['Batteriskift', 'Service af ur', 'Vurdering'])

t(id='cykel', name='Tråd Cykler', kind='Cykelværksted', town='Nørrebro, København', addr='Jægersborggade 14, 2200 København N', phone='35 85 14 14', ac='#2f5d50',
  mode='book', cta='Book værksted', h1='Værksted og cykler til hverdagen i byen.', lead='Vi lapper, justerer og servicerer alle slags cykler, også ladcykler og elcykler. Book tid, så er den klar samme dag.',
  photos=[11526454, 11242855, 10263879], cap='Vi har tre mekanikere og en kaffemaskine, der altid kører.',
  facts=[('Klar samme dag', 'Ved booking før 10'), ('Elcykler', 'Alle mærker'), ('Lånecykel', 'Mens vi arbejder')],
  groups=[('Værksted', [('Lappe slange', 'For- eller baghjul', 149), ('Lille service', 'Bremser, gear og kæde', 449), ('Stor service', 'Adskilt og renset', 995), ('Elcykel-service', 'Inkl. software', 1195)]),
          ('Cykler', [('Bycykel, 7 gear', 'Herre eller dame', 4995), ('Ladcykel, el', 'Plads til to børn', 24995)])],
  note='Vi reparerer hellere din gamle cykel end sælger dig en ny. Det er godt for dig, og det er godt for byen.', owner='Peter, mekaniker',
  hours=[('Man–fre', '8–18'), ('Lørdag', '10–14')], open=[8, 18], closed=[0], services=['Lappe slange', 'Lille service', 'Stor service', 'Elcykel-service'])

t(id='bil', name='Nordhavn Biler', kind='Bilforhandler', town='Glostrup', addr='Hovedvejen 120, 2600 Glostrup', phone='43 45 12 00', ac='#2e3a46',
  mode='contact', cta='Book prøvetur', h1='Brugte biler, gennemgået og med 12 måneders garanti.', lead='Alle biler er synet, gennemgået af vores mekaniker og klar til at køre. Book en prøvetur, så holder vi bilen klar.',
  photos=[40895083, 6732604, 40895083], cap='Vi har omkring 60 biler på pladsen.',
  facts=[('12 mdr. garanti', 'På alle biler'), ('Byttebil', 'Fast pris på 24 timer'), ('Finansiering', 'Fra 0 kr. i udbetaling')],
  groups=[('På lager lige nu', [('VW ID.3 Pro', '2022 · 38.000 km · el', 219900), ('Toyota Yaris Hybrid', '2021 · 51.000 km', 159900), ('Skoda Octavia Combi', '2020 · 88.000 km · diesel', 174900), ('Peugeot e-208', '2022 · 29.000 km · el', 169900)])],
  note='Vi sælger omkring 30 biler om måneden, og de fleste af vores kunder kommer igen, når de skal skifte.', owner='Kim, indehaver',
  hours=[('Man–fre', '10–18'), ('Lørdag', '10–15'), ('Søndag', 'Fremvisning efter aftale')], open=[10, 18], ctype='Prøvetur, byttebil eller finansiering?')

t(id='hifi', name='Falk Hi-Fi', kind='Hi-fi og plader', town='Aarhus C', addr='Mejlgade 54, 8000 Aarhus C', phone='86 19 54 54', ac='#3b3330',
  mode='shop', cta='Se pladerne', h1='Pladespillere, højttalere og 3.000 plader.', lead='Vi sælger nyt og brugt hi-fi og har et lytterum, hvor du kan høre anlægget, før du køber.',
  photos=[8533553, 6131930, 31267559], cap='Brugte plader renses i maskine, før de kommer i kassen.',
  facts=[('Lytterum', 'Book en time'), ('Brugt hi-fi', 'Med 1 års garanti'), ('Køb og salg', 'Vi køber samlinger')],
  groups=[('Plader', [('Jazz-klassiker, brugt', 'Renset og testet', 149), ('Ny vinyl', 'Udvalgte nyheder', 249), ('Grab bag', '5 overraskelser', 199)]),
          ('Udstyr', [('Pladespiller, brugt', 'Gennemgået med ny nål', 2495), ('Højttalere, par', 'Danske, fra 80erne', 3995)])],
  note='Butikken startede som en kasse plader i min stue. Nu har vi fyldt en kælder, men vi lytter stadig til alt, før det kommer på hylden.', owner='Thomas, pladesamler',
  hours=[('Tir–fre', '11–18'), ('Lørdag', '10–16')], open=[11, 18], fee=59, freeFrom=500)

t(id='mobler', name='Rum', kind='Møbler og indretning', town='Vejle', addr='Søndergade 40, 7100 Vejle', phone='75 82 40 40', ac='#6b5a44',
  mode='shop', cta='Se møblerne', h1='Møbler i massivt træ fra danske snedkere.', lead='Borde, sofaer og reoler, der er lavet til at holde og kan repareres. Kom forbi showroomet, eller bestil hjem.',
  photos=[4857757, 9565782, 3705529], cap='Alle borde laves i eg eller ask fra danske skove.',
  facts=[('Massivt træ', 'Ingen spånplade'), ('Levering', 'Inden for 4 uger'), ('Hjemmebesøg', 'Gratis rådgivning')],
  groups=[('Udvalgte møbler', [('Spisebord i eg', '200 × 95 cm', 12900), ('Sofa, 3 pers.', 'Uldstof, aftageligt betræk', 14900), ('Reol i ask', '180 × 90 cm', 5900), ('Sofabord', 'Eg, Ø 80 cm', 3900)])],
  note='Vi har selv været trætte af møbler, der går i stykker efter tre år. Derfor sælger vi kun det, vi selv har derhjemme.', owner='Anne og Bo',
  hours=[('Man–fre', '10–17.30'), ('Lørdag', '10–15')], open=[10, 17], fee=495, freeFrom=10000)

t(id='mode', name='Søm', kind='Tøjbutik', town='Aalborg', addr='Algade 23, 9000 Aalborg', phone='98 10 23 23', ac='#43493a',
  mode='shop', cta='Shop tøjet', h1='Tøj i gode materialer, syet i Europa.', lead='Vi har et lille udvalg af basistøj i uld, hør og bomuld. Færre ting, der holder længere.',
  photos=[5490970, 4940756, 7024954], cap='Butikken ligger i en gammel skomagerbutik fra 1920.',
  facts=[('Syet i Europa', 'Portugal og Italien'), ('Gratis bytte', 'I 30 dage'), ('Reparation', 'Vi syr knapper i gratis')],
  groups=[('Nyheder', [('Strik i merinould', 'Rund hals, 4 farver', 899), ('Hørskjorte', 'Afslappet pasform', 649), ('Chinos', 'Økologisk bomuld', 749), ('Uldfrakke', 'Lang, med for', 2499)])],
  note='Vi køber hellere få ting ind, som vi kan stå inde for, end at have fyldte stativer. Kom ind og mærk på stofferne.', owner='Signe, indehaver',
  hours=H_SHOP, open=[10, 17], fee=39, freeFrom=500)

t(id='sneaker', name='Løb', kind='Sneakers og løbesko', town='Odense', addr='Kongensgade 50, 5000 Odense C', phone='66 12 50 50', ac='#3a4f3a',
  mode='shop', cta='Shop sko', h1='Sneakers og løbesko. Vi måler din fod først.', lead='Vi scanner din fod og ser, hvordan du løber, før du vælger. Så får du en sko, der passer til netop dig.',
  photos=['sko-trappe', 'sko-vaeg', 'sko-hylde'], cap='Fodscanningen tager to minutter og er gratis.',
  facts=[('Fodscan', 'Gratis i butikken'), ('Løbeklub', 'Tirsdag kl. 18'), ('Bytte', 'I 30 dage')],
  groups=[('Udvalgte sko', [('Hverdagssneaker', 'Hvid læder', 899), ('Løbesko, neutral', 'Til lange ture', 1199), ('Trailsko', 'Til skov og grus', 1299), ('Børnesneaker', 'Str. 24–35', 499)])],
  note='Vi løber selv, og vi har prøvet de fleste sko i butikken. Spørg os bare, vi har en mening om dem alle.', owner='Rasmus og Nadia',
  hours=H_SHOP, open=[10, 17], fee=39, freeFrom=500)

t(id='parfume', name='Note', kind='Parfumeri', town='København K', addr='Kronprinsensgade 4, 1114 København K', phone='33 14 04 04', ac='#6a4a5a',
  mode='shop', cta='Find din duft', h1='Nicheparfumer fra små huse, du ikke finder andre steder.', lead='Vi har 60 dufte fra 14 små parfumehuse. Bestil tre prøver for 75 kr., og få beløbet tilbage, når du køber en flaske.',
  photos=[1653085, 12456280, 15007559], cap='Alle dufte kan prøves i butikken.',
  facts=[('3 prøver', '75 kr. inkl. fragt'), ('14 små huse', 'Fra Frankrig og Italien'), ('Gaveindpakning', 'Gratis')],
  groups=[('Udvalgte dufte, 50 ml', [('Figen og cedertræ', 'Grøn og varm', 895), ('Iris og læder', 'Pudret og blød', 1150), ('Neroli', 'Frisk og let', 795), ('Prøvesæt', '3 dufte efter eget valg', 75)])],
  note='Jeg vil hellere hjælpe dig med at finde én duft, du elsker, end sælge dig tre, du er i tvivl om.', owner='Clara, parfumør',
  hours=H_SHOP, open=[10, 17], fee=0)

t(id='dyk', name='Dybde', kind='Dykkerskole', town='Helsingør', addr='Havnevej 2, 3000 Helsingør', phone='49 26 02 02', ac='#2c4f6b',
  mode='book', cta='Book kursus', h1='Lær at dykke i Øresund. Små hold, erfarne instruktører.', lead='Vi starter i svømmehallen og slutter i havet. Efter to weekender har du dit internationale dykkercertifikat.',
  photos=[11481753, 3046582, 10519046], cap='Vores bådture går til vrag og stenrev i Nordsjælland.',
  facts=[('Maks. 4 elever', 'Pr. instruktør'), ('Udstyr', 'Med i prisen'), ('Bådture', 'Hver weekend maj–sep.')],
  groups=[('Kurser', [('Prøvedyk', '2 timer i svømmehal', 450), ('Open Water', '2 weekender, inkl. bevis', 4995), ('Advanced', '5 dyk på 2 dage', 3995)]),
          ('Ture', [('Bådtur, 2 dyk', 'Inkl. luft og bly', 695), ('Leje af udstyr', 'Pr. dag', 395)])],
  note='Jeg har dykket i Øresund i 20 år og bliver stadig overrasket. Sigtbarheden er bedre end sit rygte, og der er masser af liv.', owner='Jesper, instruktør',
  hours=[('Man–fre', '10–18'), ('Weekend', '8–16')], open=[9, 17], services=['Prøvedyk', 'Open Water', 'Advanced', 'Bådtur'])

t(id='koreskole', name='Grønt Lys Køreskole', kind='Køreskole', town='Herlev', addr='Herlev Hovedgade 98, 2730 Herlev', phone='44 92 98 98', ac='#2f5d3a',
  mode='book', cta='Book køretime', h1='Kørekort med rolige lærere og nye biler.', lead='Teori i små hold, køretimer der passer ind i din hverdag og en plan, du kan følge fra første time til prøven.',
  photos=[9518018, 9518015, 9518026], cap='Vi kører i automatgear eller manuel, du vælger.',
  facts=[('Hold hver måned', 'Teori mandag og onsdag'), ('Automat eller manuel', 'Samme pris'), ('Betal i rater', 'Uden renter')],
  groups=[('Pakker', [('Kørekort B, komplet', 'Teori, køretimer, glat bane og prøver', 15995), ('Ekstra køretime', '45 minutter', 595), ('Opfriskning', '3 timer til dig, der har kørekort', 1650)])],
  note='Mange er nervøse, når de starter. Det er helt normalt, og vi tager det i dit tempo. Det vigtigste er, at du kører sikkert, når du er færdig.', owner='Henrik, kørelærer',
  hours=[('Man–fre', '8–19'), ('Lørdag', '9–14')], open=[8, 19], closed=[0], services=['Køretime', 'Teorihold', 'Opfriskning'])

t(id='kursus', name='Transportskolen', kind='Kursuscenter for chauffører', town='Taastrup', addr='Taastrup Hovedgade 200, 2630 Taastrup', phone='43 99 20 20', ac='#3b4a5a',
  mode='book', cta='Tilmeld kursus', h1='Efteruddannelse og kørekort til lastbil og bus.', lead='Vi holder kurser hver uge. Mange af dem kan betales med VEU-godtgørelse, så din arbejdsgiver ikke mister løn.',
  photos=[7541982, 27852301, 14797990], cap='Vores undervisere har alle selv kørt i mange år.',
  facts=[('Kurser hver uge', 'Dag og aften'), ('VEU-godtgørelse', 'Vi hjælper med ansøgningen'), ('Firmahold', 'Hos jer')],
  groups=[('Kurser', [('Kørekort C (lastbil)', 'Teori og praksis', 24900), ('EU-efteruddannelse', '5 dage, 35 timer', 7900), ('ADR-grundkursus', 'Farligt gods', 5900), ('Kran, 5 dage', 'Lastbilmonteret kran', 9900)])],
  note='Vi ved, at tid væk fra vejen koster. Derfor holder vi kurserne korte og praktiske, og du kan altid ringe, hvis du er i tvivl.', owner='Lars, kursusleder',
  hours=[('Man–fre', '7–16')], open=[8, 16], closed=[0, 6], services=['Kørekort C', 'EU-efteruddannelse', 'ADR-grundkursus', 'Kran'])

t(id='fodbold', name='Eksempelby BK', kind='Fodboldklub', town='Eksempelby', addr='Stadionvej 1, 4600 Køge', phone='56 65 01 01', ac='#2f5d3a',
  mode='contact', cta='Bliv medlem', h1='Fodbold for alle fra 4 år. Første træning er gratis.', lead='Vi har 24 hold, 600 medlemmer og frivillige trænere, der elsker at være på banen. Kom til en prøvetræning.',
  photos=['fodbold-hold', 'fodbold-bane', 'fodbold-stoevler'], cap='Vores ungdomsafdeling træner på kunstgræs hele vinteren.',
  facts=[('Første træning', 'Gratis'), ('24 hold', 'Fra 4 år til oldboys'), ('Frivillige', 'Vi søger altid trænere')],
  groups=[('Kontingent pr. halvår', [('Børn 4–8 år', 'Én træning om ugen', 450), ('Ungdom 9–18 år', 'To træninger og kampe', 950), ('Senior', 'Herre, dame og oldboys', 1250)])],
  note='Klubben drives af frivillige. Hvis du har en time om ugen, så har vi en opgave til dig, og en kop kaffe i klubhuset.', owner='Bestyrelsen',
  hours=[('Træning', 'Man–tor 16–21'), ('Kampe', 'Weekender')], open=[16, 21], ctype='Hvilket hold og hvilken alder?')

t(id='studie', name='Lydstudiet', kind='Mix og mastering', town='Valby', addr='Gammel Køge Landevej 55, 2500 Valby', phone='36 44 55 55', ac='#3a3a4a',
  mode='contact', cta='Send din sang', h1='Mix og mastering, så din sang kan spilles overalt.', lead='Send dine spor, så mixer og masterer vi sangen til streaming, radio og vinyl. Du får to rettelser med i prisen.',
  photos=[4988128, 4988139, 7087608], cap='Kontrolrummet er akustisk reguleret og målt.',
  facts=[('Svar på 24 timer', 'Hverdage'), ('2 rettelser', 'Med i prisen'), ('Klar til Spotify', 'Og vinyl')],
  groups=[('Priser pr. sang', [('Mastering', 'Stereo-fil', 495), ('Mix og mastering', 'Op til 40 spor', 1995), ('Stem-mastering', 'Op til 8 stems', 895)])],
  note='Jeg har mixet for danske kunstnere i 15 år. Jeg lytter først til, hvad du vil have sangen til at føles som, og så arbejder vi derfra.', owner='Marcus, lydtekniker',
  hours=[('Man–fre', '10–18')], open=[10, 18], ctype='Link til dine filer og hvad du ønsker')

t(id='bureau', name='Kant Studio', kind='Designstudie', town='København', addr='Refshalevej 163, 1432 København K', phone='31 10 63 63', ac='#3a3a3a',
  mode='contact', cta='Fortæl om jeres projekt', h1='Hjemmesider og brands for små virksomheder.', lead='Vi er et lille studie på to. Vi laver færre projekter ad gangen, så hver kunde får vores fulde opmærksomhed.',
  photos=[4857757, 6131930, 4988128], cap='Vi arbejder fra et værksted på Refshaleøen.',
  facts=[('2 personer', 'Ingen mellemled'), ('Fast pris', 'Før vi starter'), ('3–6 uger', 'Typisk tidsramme')],
  groups=[('Pakker', [('Hjemmeside', 'Op til 5 sider', 18000), ('Brand', 'Logo, farver og skrift', 15000), ('Hjemmeside og brand', 'Den samlede pakke', 29000)])],
  note='Vi siger hellere nej til et projekt end at lave noget halvt. Hvis vi ikke er de rigtige til opgaven, så siger vi det og henviser videre.', owner='Emil og Sara',
  hours=[('Man–fre', '9–17')], open=[9, 17], ctype='Hvad skal der laves, og hvornår?')

t(id='husmodel', name='Atrium Bolig', kind='Ejendomsmægler', town='Kgs. Lyngby', addr='Lyngby Hovedgade 30, 2800 Kgs. Lyngby', phone='45 87 30 30', ac='#2f4f45',
  mode='book', cta='Book fremvisning', h1='Villa på Bøgevej med have mod syd.', lead='142 m² på en grund på 612 m², opført i 2019 med energimærke A. Stor stue og køkken-alrum ud til terrassen.',
  photos=[280222, 9565782, 280229], cap='Stuen har dør direkte ud til terrassen.',
  facts=[('4.295.000 kr.', 'Kontantpris'), ('142 m²', '5 værelser'), ('Energimærke A', 'Opført 2019')],
  groups=[('Rummene', [('Stue og køkken', '35 m², lys fra syd og vest', 0), ('Soveværelse', '22 m², med walk-in', 0), ('Børneværelse', '12 m²', 0), ('Kontor', '9 m²', 0), ('Badeværelse', '9 m², gulvvarme', 0)])],
  note='Jeg viser selv boligen og kender den godt. Spørg mig om alt, også det, der ikke står i salgsopstillingen.', owner='Lea Mortensen, ejendomsmægler',
  hours=[('Fremvisning', 'Man–lør'), ('Åbent hus', 'Søndag 13–14')], open=[10, 19], step=30, services=['Fremvisning', 'Åbent hus'])

t(id='nybyggeri', name='Søbredden', kind='Nyt boligområde', town='Eksempelby', addr='Salgspavillonen, Søvej 1, 4600 Køge', phone='56 60 10 10', ac='#2c5a5a',
  mode='book', cta='Book rådgivning', h1='Byggegrunde ved søen, 25 minutter fra København.', lead='24 grunde i første etape, tæt på skole, S-tog og skov. Book et møde i salgspavillonen, og få et samlet prisoverslag.',
  photos=[7937283, 32170345, 7937310], cap='Alle grunde ligger højst 300 meter fra søen.',
  facts=[('24 grunde', 'I første etape'), ('Fra 1.150.000 kr.', 'Pr. grund'), ('Indflytning 2028', 'Første etape')],
  groups=[('Hustyper', [('Søhus, 128 m²', '1 plan, 4 værelser', 2795000), ('Stuehus, 146 m²', '1½ plan, 5 værelser', 3195000), ('Villa, 172 m²', '2 plan, 6 værelser', 3695000)]),
          ('Grunde', [('Grund ved søen', '700–760 m²', 1400000), ('Grund mod skoven', '620–700 m²', 1150000)])],
  note='Vi bygger kun, når køberen er med fra start. Så får du huset, du har valgt, og ikke det, vi gættede på.', owner='Rådgiverne i salgspavillonen',
  hours=[('Salgspavillon', 'Tir–søn 11–17')], open=[11, 17], closed=[1], services=['Rådgivning om grund og hus', 'Finansiering', 'Rundvisning på grunden'])
