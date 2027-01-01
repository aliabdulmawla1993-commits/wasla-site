"""Teksterne på dansk. Skriv kun det, vi kan dokumentere (se README, "Til redaktøren")."""
T = {}

T['hjemmesider'] = dict(
    titel='Få lavet en hjemmeside fra 9.495 kr. | Wasla',
    besk='Få lavet en hjemmeside med booking, bestilling eller webshop. Op til 5 sider fra 9.495 kr. ekskl. moms, og den er jeres, når den er betalt. Ring 60 48 44 70.',
    navn='Hjemmesider', kick='Hjemmeside', h1=('Få lavet en hjemmeside,', 'der ligner jer.'),
    lead='Op til 5 sider med booking, bestilling eller webshop, fra 9.495 kr. én gang ekskl. moms. Jeres farver, jeres billeder og jeres priser, så kunden kan bestille, mens I har travlt med noget andet.',
    knapper=[('#kontakt', 'Book en gratis snak'), ('#priser', 'Se prisen')], vis='telefon', alt='Et pizzerias side på en telefon',
    ydelse=('Hjemmeside', 9495, None),
    dele=[
        ('kort', 'Det får I', ('En side, der arbejder,', 'når I har lukket.'), None, [
            ('Booking, bestilling eller webshop', 'Kunden vælger dag, varer eller bord på mobilen. I får besked med det samme.'),
            ('Op til 5 sider og 2 sprog', 'Fx forside, priser, om jer, billeder og kontakt. Skal I have flere, får I prisen først.'),
            ('Bygget til telefonen først', 'Siden skal kunne bruges med én hånd på vej ud ad døren. Derfor begynder vi med den lille skærm.'),
            ('Klar til Google', 'Titler, tekster og fart er på plads fra start. Vi lover ikke en bestemt placering, for den bestemmer Google.'),
            ('I siger til, når den er rigtig', 'I får et udkast på få dage. Vi retter, til I siger, at det er jer.'),
            ('Den er jeres', 'Siden er jeres, når den er betalt. Domænet står i jeres navn. Stopper I, tager I det hele med, og vi hjælper med at flytte det.')]),
        ('del', 'saadan'),
        ('eks', 'Eksempler', ('Prøv dem', 'på jeres egen telefon.'), 'Virksomhederne er opfundne, men siderne virker. Book en tid, læg en vare i kurven, eller bestil en pizza.', ['frisor', 'pizza', 'mode', 'koreskole']),
        ('del', 'proces'),
        ('pris', 'Pris', ('Prisen kender I,', 'før vi går i gang.'), [
            ('Hjemmeside', 'fra 9.495 kr.', 'én gang · op til 5 sider og 2 sprog'), ('Drift', 'fra 245 kr./md.', 'hosting, opdateringer og backup', 'drift'),
            ('Alt-i-én', '3.495 kr./md.', 'ny side, fotodag, Google-profil og 3 opslag om ugen', 'priser'), ('Har I en side i forvejen?', 'gratis tjek', 'se på 30 sekunder, hvor hurtig den er', 'tjek')],
         'Priserne er ekskl. moms. Hjemmesiden er et engangskøb uden binding: 50 % ved start og 50 % ved levering. Alt-i-én har 12 måneders binding. <a href="{priser}">Se alle priser og pakker</a>.'),
        ('faq', [
            ('Hvad koster det at få lavet en hjemmeside?', 'Fra 9.495 kr. ekskl. moms for op til 5 sider og 2 sprog. Drift koster fra 245 kr. om måneden. I vores <a href="{guide}">prisguide</a> kan I se, hvad der gør en hjemmeside dyr eller billig.'),
            ('Hvor hurtigt er den klar?', 'Cirka 14 dage, når vi har jeres tekster, billeder og godkendelser.'),
            ('Hvad skal vi selv gøre?', 'Finde tekster, billeder og priser og sige ja til udkastet. Selve opstarten tager omkring en halv time.'),
            ('Kan vi beholde vores bookingsystem?', 'Ja. Har I allerede et system, kobler vi det på siden. Abonnementet på et betalt bookingsystem er ikke med i prisen.'),
            ('Ejer vi selv hjemmesiden?', 'Ja, når den er betalt. Det samme gælder domæne, profiler og billeder. I beholder det, I har betalt for.')]),
        ('ogsaa', ['brancher', 'frisoer', 'restaurant', 'butik', 'maegler', 'koereskole', 'guide'])])

T['drift'] = dict(
    titel='Drift og vedligeholdelse af hjemmeside | Wasla',
    besk='Vi passer jeres hjemmeside fra 245 kr. om måneden ekskl. moms: hosting, opdateringer, backup og hjælp, når noget driller. Også WordPress og Shopify.',
    navn='Drift af hjemmeside', over='hjemmesider', kick='Drift af hjemmeside', h1=('Vi passer jeres hjemmeside,', 'så I slipper.'),
    lead='Langsom side, spam i formularen eller ingen backup? Vi flytter, retter og passer den side, I allerede har. Også når en anden har lavet den.',
    knapper=[('#kontakt', 'Få siden set igennem'), ('tjek', 'Tag det gratis tjek')], vis='liste',
    vis_tekst=('Eksempel på en måned', 'Jeres hjemmeside', 'januar', [('Backup taget', ''), ('Opdateringer lagt ind', ''), ('Spamfilteret set efter', ''), ('Nye åbningstider rettet', '')]),
    ydelse=('Drift af hjemmeside', 245, 'MON'),
    dele=[
        ('tabel', 'Kender I det?', ('Det driller.', 'Det gør vi ved det.'), None, ['Problemet', 'Det gør vi'], [
            ['Siden er langsom', 'Vi måler den med Googles eget værktøj og retter det, der fylder mest.'],
            ['Der kommer spam i formularen', 'Vi sætter spamfilter på formularen for at begrænse uønskede beskeder.'],
            ['Ingen ved, om der er backup', 'Vi tager faste kopier, så siden kan lægges op igen, hvis noget går galt.'],
            ['Den, der lavede siden, svarer ikke', 'Vi flytter siden til os og passer den derfra.'],
            ['I har fået nyt navn eller domæne', 'Vi flytter siden til den nye adresse og sender de gamle adresser videre.'],
            ['Priser og åbningstider er gamle', 'I skriver, hvad der skal ændres. Vi retter det.']], None),
        ('lister', 'Det er med', ('Ingen overraskelser', 'på regningen.'), None, [
            ('Med i prisen', ['Hosting, så siden er på nettet', 'Opdateringer', 'Backup', 'Hjælp, når noget går i stykker', 'Svar fra Ali, typisk inden for én hverdag']),
            ('Aftaler vi først', ['Nye sider og nye funktioner', 'Større ombygninger', 'Domænet, som I betaler for sig', 'Betalte udvidelser og bookingsystemer'])],
         'Skal noget laves ud over driften, får I prisen, før vi går i gang.'),
        ('trin', 'Sådan foregår det', ('Fra jeres server', 'til vores.'), None, [
            ('Vi ser på siden', 'I sender adressen. Vi måler farten og ser, hvordan siden er lavet.'),
            ('I får en fast pris', 'Fra 245 kr. om måneden. Skal noget rettes først, står prisen på det i tilbuddet.'),
            ('Vi flytter og passer den', 'Siden er stadig jeres, og I kan opsige med 1 måneds varsel.')]),
        ('pris', 'Pris', ('Fast pris.', 'Hver måned.'), [
            ('Drift', 'fra 245 kr./md.', 'ingen binding · 1 måneds opsigelse'), ('Ny hjemmeside', 'fra 9.495 kr.', 'når den gamle ikke er værd at redde', 'hjemmesider'), ('Hastighedstjek', '0 kr.', 'på 30 sekunder, uden tilmelding', 'tjek')],
         'Priserne er ekskl. moms. Prisen afhænger af, hvordan siden er lavet, og hvad den skal kunne.'),
        ('faq', [
            ('Kan I overtage en side, andre har lavet?', 'Ja. Vi passer også WordPress, Shopify og WooCommerce. Vi ser på siden først, så I kender prisen, før I siger ja.'),
            ('Hvad koster vedligeholdelse af en hjemmeside?', 'Hos os fra 245 kr. om måneden ekskl. moms. Hosting, opdateringer og backup er med.'),
            ('Skal vi give jer vores kodeord?', 'Nej. I tilføjer Wasla som bruger, og I kan altid fjerne adgangen igen.'),
            ('Er der binding?', 'Nej. I kan opsige med 1 måneds varsel til udgangen af en måned.'),
            ('Skal vi reparere den gamle side eller lave en ny?', 'Det siger vi ærligt efter det første kig. Er siden sund, er det billigst at passe den.')]),
        ('ogsaa', ['tjek', 'hjemmesider', 'google', 'priser'])])

T['google'] = dict(
    titel='Hjælp til Google-virksomhedsprofil | Wasla',
    besk='Vi sætter jeres Google-virksomhedsprofil op, svarer på anmeldelser og holder åbningstider og billeder ved lige. 1.795 kr. om måneden ekskl. moms.',
    navn='Google-profil', over='ydelser', kick='Google-profil', h1=('Bliv lettere at finde', 'på Google.'),
    lead='Åbningstiderne, billederne og anmeldelserne er tit det første, kunden ser. Vi sætter jeres virksomhedsprofil op og passer den hver måned.',
    knapper=[('#kontakt', 'Få set på jeres profil'), ('kort', 'Se anmeldelseskortene')], vis='liste',
    vis_tekst=('Eksempel på en måned', 'Salon Klip på Google', 'april', [('Åbningstider i påsken rettet', ''), ('Seks anmeldelser besvaret', ''), ('To opslag lagt op', ''), ('Nye billeder af salonen', ''), ('Rapport sendt', '')]),
    ydelse=('Google-virksomhedsprofil', 1795, 'MON'),
    fe=('Opdigtet eksempel', 'Salon Klip', 'Frisør i Valby',
        ('Før', [('nej', 'Åbningstiderne mangler'), ('nej', 'Ét billede, taget af en kunde'), ('nej', 'Tre anmeldelser uden svar'), ('nej', 'Intet link til booking')]),
        ('Efter', [('ja', 'Åbent man–fre 9–18, også helligdage rettet'), ('ja', 'Egne billeder af salonen og arbejdet'), ('ja', 'Svar på alle anmeldelser'), ('ja', 'Knap til booking')])),
    dele=[
        ('fe', 'Før og efter', ('Samme salon.', 'To helt forskellige indtryk.'), None),
        ('kort', 'Hver måned', ('Det passer vi', 'for jer.'), None, [
            ('Oplysningerne er rigtige', 'Navn, adresse, telefon, åbningstider og helligdage. Ændrer I noget, retter vi det.'),
            ('Svar på anmeldelser', 'Vi svarer venligt i jeres navn, normalt inden for 48 timer.'),
            ('2 opslag om måneden', 'Et tilbud, en nyhed eller et billede fra hverdagen, så profilen ikke ser forladt ud.'),
            ('Billeder', 'I sender dem fra mobilen, eller vi tager dem på en fotodag.'),
            ('Skilt og 2 kort', 'Med NFC, QR og jeres logo, så kunden lander direkte på jeres anmeldelser.'),
            ('Rapport', 'Opkald, besøg og placering på Google, kort og uden fagsprog.')]),
        ('huske', 'Gør det selv', ('Syv ting, I kan rette', 'i dag.'), 'Det koster ikke noget, og det tager under en time.', [
            '<b>Søg på jeres eget navn.</b> Passer telefon, adresse og link?', '<b>Sæt åbningstiderne ind.</b> Husk helligdagene.',
            '<b>Vælg den rigtige kategori.</b> "Frisør" er bedre end "Butik".', '<b>Læg fem egne billeder op.</b> Facaden, lokalet, arbejdet, varerne og jer selv.',
            '<b>Sæt et link til booking eller menukort.</b>', '<b>Svar på de tre nyeste anmeldelser.</b> Kort og venligt.',
            '<b>Spørg, mens kunden er glad.</b> Lov aldrig rabat for en anmeldelse. <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=da" target="_blank" rel="noopener">Det er imod Googles regler</a>.']),
        ('trin', 'Sådan foregår det', ('I beholder profilen.', 'Vi gør arbejdet.'), None, [
            ('I giver os adgang', 'I tilføjer Wasla som administrator. I skal ikke give os jeres kodeord.'),
            ('Vi sætter profilen op', 'Google bekræfter den, ofte efter få dage.'),
            ('Vi passer den', 'Hver måned får I en kort rapport. Vil I selv overtage, fjerner I bare vores adgang.')]),
        ('pris', 'Pris', ('Pakken hedder', 'Synlig.'), [
            ('Synlig', '1.795 kr./md.', 'profil, svar på anmeldelser, skilt, 2 kort og rapport'), ('Alt-i-én', '3.495 kr./md.', 'det samme plus ny hjemmeside, fotodag og 3 opslag om ugen', 'priser')],
         'Priserne er ekskl. moms, og opstarten koster 0 kr. Pakkerne har 12 måneders binding og derefter 1 måneds opsigelse. Betaling for annoncer på Google er ikke med.'),
        ('faq', [
            ('Kan I love, at vi kommer øverst?', 'Nej. Placeringen bestemmer Google. Vi lover arbejdet og en rapport hver måned.'),
            ('Vi har en profil. Kan I overtage den?', 'Ja. I tilføjer os som administrator, og I er stadig ejere af profilen.'),
            ('Hvad gør vi ved en dårlig anmeldelse?', 'Svar roligt og kort. Det hjælper den næste, der læser med. En falsk eller grov anmeldelse kan meldes til Google, men det er Google, der bestemmer, om den bliver fjernet.'),
            ('Kan I svare på andre sprog?', 'Ja, på dansk, engelsk og arabisk.'),
            ('Er det det samme som annoncer?', 'Nej. En virksomhedsprofil koster ikke noget hos Google. I betaler os for at passe den.')]),
        ('ogsaa', ['kort', 'some', 'hjemmesider', 'priser'])])

T['foto'] = dict(
    titel='Foto og video til virksomheder | Wasla',
    besk='Fotodag fra 4.695 kr., video filmet hos jer fra 3.995 kr. og AI-video fra 2.395 kr. ekskl. moms. Til hjemmeside, Google og sociale medier.',
    navn='Foto og video', over='ydelser', kick='Foto og video', h1=('Vis jeres forretning,', 'som den er.'),
    lead='Vi kommer ud til jer med det udstyr, opgaven kræver, fra drone til mobil. Billederne kan I bruge på hjemmesiden, på Google og på sociale medier.',
    knapper=[('#kontakt', 'Aftal en fotodag'), ('#priser', 'Se priserne')], vis='liste',
    vis_tekst=('Eksempel på en optageliste', 'Fotodag i en salon', '30 billeder', [('Facaden og skiltet', ''), ('Hænder i arbejde', ''), ('Holdet, som kunden møder', ''), ('Før og efter et klip', ''), ('Detaljer til opslag', '')]),
    ydelse=('Foto og video', 2395, None),
    dele=[
        ('tabel', 'Priser', ('Vælg lille', 'eller stor.'), 'Priserne er pr. gang og ekskl. moms.', ['Ydelse', 'Lille', 'Stor'], [
            ['Fotodag hos jer', '30 billeder · 4.695 kr.', '50 billeder · 7.995 kr.'], ['Video filmet hos jer', '1 video · 3.995 kr.', '4 videoer · 13.995 kr.'],
            ['AI-video af jeres egne billeder, 15–30 sekunder', '1 video · 2.395 kr.', '4 videoer · 7.995 kr.'], ['AI-billeder', '10 billeder · 1.795 kr.', '30 billeder · 3.995 kr.']],
         'Fotodagen er med i pakkerne Alt-i-én, Vækst og Komplet. Video er med fra Vækst. <a href="{priser}">Se pakkerne</a>.', 'priser'),
        ('kort', 'Det kan vi lave', ('Fra luften, fra kameraet', 'eller fra jeres øjne.'), None, [
            ('Drone', 'Jeres bygning, byggeplads eller område set fra luften. Vi flyver efter de gældende droneregler.'),
            ('Smartbriller', 'Optaget fra jeres egne øjne, mens I arbejder. Fx frisøren, kokken eller montøren.'),
            ('Kamera og interview', 'Jer og jeres hold, der selv fortæller historien.'),
            ('Reels og TikTok', 'Korte videoer, der er lavet til mobilen.'),
            ('Varer og mad', 'Billeder til hjemmeside, menukort og webshop.'),
            ('AI-video og AI-billeder', 'Når der ikke er brug for, at vi kommer ud. Mærket som AI, når loven kræver det.')]),
        ('huske', 'Før vi kommer', ('Sådan får I mest', 'ud af dagen.'), None, [
            '<b>Vælg et tidspunkt med dagslys,</b> og gerne når der er roligt.', '<b>Ryd op det sted, kunden ser først.</b> Disken, vinduet og indgangen.',
            '<b>Spørg dem, der skal med.</b> Alle, der kan genkendes, siger ja først.', '<b>Find tre ting, I er stolte af.</b> Et arbejde, en vare eller en person.',
            '<b>Gem lidt til opslag.</b> Små detaljer rækker langt på sociale medier.', '<b>Tænk på højformat.</b> Videoer til mobilen filmes på højkant.']),
        ('trin', 'Sådan foregår det', ('En aftale, et besøg', 'og færdige filer.'), None, [
            ('Vi aftaler listen', 'Hvad skal billederne bruges til, og hvem skal med?'), ('Vi kommer forbi', 'Med kamera, drone eller mobil, alt efter opgaven.'),
            ('I får filerne', 'Billeder og video er jeres, når de er betalt.')]),
        ('faq', [
            ('Hvad er en AI-video?', 'En kort film, der er lavet af jeres egne billeder. Vi skal ikke ud og filme, og derfor er den billigere.'),
            ('Må I flyve med drone hos os?', 'Det afhænger af stedet. Vi tjekker reglerne først og siger til, hvis det ikke kan lade sig gøre.'),
            ('Kommer I i hele landet?', 'Ja. Til foto og video kommer vi ud til jer.'),
            ('Hvem ejer billederne?', 'Det gør I, når de er betalt.'),
            ('Kan I også lægge dem op?', 'Ja. Med en pakke til <a href="{some}">sociale medier</a> laver vi opslag, stories og reels hver uge.')]),
        ('ogsaa', ['some', 'google', 'hjemmesider', 'priser'])])

T['telefon'] = dict(
    titel='AI-telefonpasning til små virksomheder | Wasla',
    besk='AI-telefonen svarer, når I har travlt eller lukket, og sender jer en besked. Kan booke i understøttede systemer. 1.795 kr. om måneden ekskl. moms.',
    navn='AI-telefon', over='ydelser', kick='AI-telefon', h1=('Telefonen bliver taget,', 'også når I har travlt.'),
    lead='Når I står med en kunde, tager vores AI-telefon den. Den kender jeres priser og åbningstider, kan booke tider i bookingsystemer, vi understøtter, og siger altid, at den er en AI. I får en besked med det samme.',
    knapper=[('#kontakt', 'Hør, om den passer til jer'), ('#priser', 'Se prisen')], vis='samtale',
    samtale=('Opdigtet eksempel', [
        ('a', 'AI-telefonen', 'Hej, du har ringet til Salon Klip. Jeg er salonens AI-assistent. Hvad kan jeg hjælpe med?'), ('k', 'Kunden', 'Hvad koster en herreklip, og har I tid på torsdag?'),
        ('a', 'AI-telefonen', '325 kroner med vask. Torsdag er der ledigt klokken 14.30 og 16.'), ('k', 'Kunden', '16 er fint. Jeg hedder Jonas.'), ('a', 'AI-telefonen', 'Tak, Jonas. Du har tid på torsdag klokken 16.')],
        ('Besked til salonen', 'Ny tid: Jonas, torsdag kl. 16.00, herreklip')),
    ydelse=('AI-telefon', 1795, 'MON'),
    dele=[
        ('kort', 'Det kan den', ('En kollega,', 'der altid når telefonen.'), None, [
            ('Svarer med det samme', 'I bestemmer, om den skal svare altid, kun når I har travlt, eller kun når I har lukket.'),
            ('Booker tider', 'Når den er koblet til et bookingsystem, vi understøtter, ser den, hvad der er ledigt, og skriver kunden op i kalenderen.'),
            ('Ringer tilbage', 'Den kan ringe tilbage til dem, der ringede, mens I havde travlt. Den ringer ikke til andre.'),
            ('Stiller videre', 'Haster det, sender den opkaldet eller beskeden videre til jer.'),
            ('Taler tre sprog', 'Dansk, engelsk og arabisk.'),
            ('Skriver et resumé', 'Efter hver samtale kan I se, hvem der ringede, hvad de ville, og hvad der blev aftalt.')]),
        ('lister', 'Ærligt talt', ('Det er den god til.', 'Det tager I selv.'), None, [
            ('Lad AI-telefonen tage', ['Spørgsmål om priser og ydelser', 'Åbningstider, og hvor I ligger', 'Nye tider i kalenderen', 'Beskeder, når I har lukket']),
            ('Tag selv', ['Klager og svære samtaler', 'Rådgivning, der kræver et skøn', 'Særlige aftaler og rabatter', 'Alt, hvor kunden beder om et menneske'])],
         'En AI kan tage fejl. Derfor får I besked om alle samtaler, så I kan følge op.'),
        ('trin', 'Sådan kommer I i gang', ('I beholder', 'jeres nummer.'), None, [
            ('Vi lærer den jeres forretning', 'Priser, ydelser, åbningstider og de spørgsmål, I oftest får.'), ('Vi kobler den på', 'På det nummer, I har i dag. I bestemmer, hvornår den svarer.'),
            ('Den svarer kunderne', 'Den svarer, booker eller tager imod en besked.'), ('I får besked', 'Et kort resumé efter hver samtale.')]),
        ('pris', 'Pris', ('Ingen binding.', '1 måneds opsigelse.'), [
            ('AI-telefon', '1.795 kr./md.', 'med 200 minutter · derefter 3 kr. pr. minut'), ('AI-chat', '1.195 kr./md.', 'op til 1.000 samtaler om måneden', 'chat'),
            ('Begge dele', '2.395 kr./md.', 'telefon og chat samlet'), ('Opsætning', '3.495 kr.', 'én gang')],
         'Priserne er ekskl. moms. Koster jeres bookingsystem et abonnement, betaler I det selv. AI-telefon og AI-chat er med i pakkerne Vækst og Komplet. <a href="{priser}">Se pakkerne</a>.'),
        ('faq', [
            ('Kan vi beholde vores telefonnummer?', 'Ja. Vi kobler den på det nummer, I har, og I bestemmer, hvornår den svarer.'),
            ('Ved kunden, at det er en AI?', 'Ja. Den siger det altid selv.'),
            ('Hvad er forskellen på almindelig telefonpasning?', 'Ved telefonpasning svarer et menneske. AI-telefonen svarer selv ud fra jeres oplysninger, også om aftenen og i weekenden.'),
            ('Hvad gør den, når den ikke kan svare?', 'Den tager imod en besked eller stiller videre. Den svarer kun ud fra de oplysninger, I har givet den.'),
            ('Hvad med persondata?', 'Vi laver en databehandleraftale med jer, fordi samtalerne kan indeholde navne og numre.')]),
        ('ogsaa', ['chat', 'google', 'hjemmesider', 'priser'])])

T['chat'] = dict(
    titel='AI-chat til hjemmeside, Messenger og WhatsApp | Wasla',
    besk='En AI-assistent, der svarer jeres kunder på hjemmesiden, Messenger, Instagram og WhatsApp, også om aftenen. 1.195 kr. om måneden ekskl. moms.',
    navn='AI-chat', over='ydelser', kick='AI-chat', h1=('Svar til kunderne,', 'også klokken 23.'),
    lead='AI-chatten kender jeres priser, ydelser og åbningstider. Den svarer på hjemmesiden, Messenger, Instagram og WhatsApp og siger altid, at den er en AI.',
    knapper=[('#kontakt', 'Hør, om den passer til jer'), ('#priser', 'Se prisen')], vis='samtale',
    samtale=('Opdigtet eksempel', [
        ('k', 'Kunden, kl. 22.47', 'Har I åbent på søndag?'), ('a', 'AI-assistenten', 'Hej! Jeg er Sahtens AI-assistent. Vi har åbent på søndag fra kl. 17 til 21. Vil du have et bord?'),
        ('k', 'Kunden', 'Ja tak, fire personer kl. 18'), ('a', 'AI-assistenten', 'Der er et bord til fire kl. 18.00. Hvilket navn skal jeg skrive?')],
        ('Besked til restauranten', 'Nyt bord: søndag kl. 18.00, 4 personer')),
    ydelse=('AI-chat', 1195, 'MON'),
    dele=[
        ('kort', 'Det kan den', ('Den svarer,', 'hvor kunden skriver.'), None, [
            ('Fire steder', 'Hjemmesiden, Messenger, Instagram og WhatsApp.'), ('Kun jeres oplysninger', 'Den svarer ud fra de priser, tider og regler, I har givet den.'),
            ('Booker tider', 'Når den er koblet til et bookingsystem, vi understøtter, ser den, hvad der er ledigt, og skriver kunden op.'), ('Kalder på jer', 'Haster det, eller beder kunden om et menneske, får I beskeden.'),
            ('Taler tre sprog', 'Dansk, engelsk og arabisk.'), ('Skriver et resumé', 'I kan se, hvem der skrev, hvad de ville, og hvad der blev aftalt.')]),
        ('huske', 'Gør klar', ('Det skal vi bruge', 'fra jer.'), 'Har I det liggende, går det hurtigt.', [
            '<b>Prislisten,</b> som den er i dag.', '<b>Åbningstider,</b> også på helligdage.', '<b>De ti spørgsmål,</b> I oftest får.',
            '<b>Det, den ikke må svare på.</b> Fx rabatter og klager.', '<b>Hvem der skal have besked,</b> når det haster.', '<b>Adgang som bruger</b> til jeres side og profiler. Ikke jeres kodeord.']),
        ('trin', 'Sådan kommer I i gang', ('Først lærer den jer', 'at kende.'), None, [
            ('Vi lærer den jeres forretning', 'Priser, ydelser, åbningstider og de spørgsmål, I oftest får.'), ('Vi kobler den på', 'På hjemmesiden og de profiler, I vælger. I bestemmer, hvornår den svarer.'),
            ('Den svarer kunderne', 'Den svarer, booker eller tager imod en besked.'), ('I følger med', 'Et resumé efter hver samtale. Vi retter svarene, når noget skal være anderledes.')]),
        ('pris', 'Pris', ('Ingen binding.', '1 måneds opsigelse.'), [
            ('AI-chat', '1.195 kr./md.', 'op til 1.000 samtaler om måneden'), ('AI-telefon', '1.795 kr./md.', 'med 200 minutter', 'telefon'), ('Begge dele', '2.395 kr./md.', 'chat og telefon samlet'), ('Opsætning', '3.495 kr.', 'én gang')],
         'Priserne er ekskl. moms. Koster jeres bookingsystem et abonnement, betaler I det selv. AI-chat og AI-telefon er med i pakkerne Vækst og Komplet. <a href="{priser}">Se pakkerne</a>.'),
        ('faq', [
            ('Er det den samme chat som her på wasla.dk?', 'Nej. Chatten her på siden er enklere og har faste svar. Jeres AI-chat bliver sat op med jeres egne oplysninger.'),
            ('Kan den tage fejl?', 'Ja, det kan enhver AI. Derfor får I besked om samtalerne, så I kan følge op.'),
            ('Ved kunden, at det er en AI?', 'Ja. Den siger det altid selv.'),
            ('Hvad sker der, når nogen skriver om natten?', 'Den svarer med det samme. Er det noget, I selv skal tage, ligger beskeden klar om morgenen.'),
            ('Hvad med persondata?', 'Vi laver en databehandleraftale med jer, fordi samtalerne kan indeholde navne og numre.')]),
        ('ogsaa', ['telefon', 'some', 'hjemmesider', 'priser'])])

T['bog'] = dict(
    titel='Bogføring til små virksomheder fra 2.395 kr. | Wasla',
    besk='Send bilagene på WhatsApp. Vi bogfører, afstemmer med banken og gør momsen klar til jeres godkendelse. Fra 2.395 kr. om måneden ekskl. moms.',
    navn='Bogføring', over='ydelser', kick='Bogføring', h1=('Send bilaget på WhatsApp.', 'Vi bogfører det.'),
    lead='Ingen mapper med bilag og ingen aftener med regneark. Vi arbejder i jeres e-conomic, Dinero eller et andet digitalt bogføringssystem, og Ali gennemgår selv hver post.',
    knapper=[('#kontakt', 'Få hjælp til bogføringen'), ('#priser', 'Se prisen')], vis='bilag',
    bilag=('Opdigtet eksempel', 'Kvittering fra telefonen', 'Kontorartikler', '248,00 kr.', [('Konto', 'Kontorartikler'), ('Heraf moms', '49,60 kr.'), ('Fundet i banken', 'Ja'), ('Gennemgået af', 'Ali')]),
    ydelse=('Bogføring', 2395, 'MON'),
    dele=[
        ('trin', 'Sådan foregår det', ('Fire trin', 'hver måned.'), None, [
            ('I sender', 'Et billede på WhatsApp, eller videresend fakturaen til jeres bilagsmail.'), ('Vi bogfører', 'AI læser bilaget og foreslår bogføringen. Ali gennemgår hver post og afstemmer med banken.'),
            ('I godkender', 'Momsen ligger klar. I godkender og indberetter selv.'), ('I får overblik', 'En kort oversigt over indtægter, udgifter og moms.')]),
        ('lister', 'Hvem gør hvad', ('Klare aftaler', 'om ansvaret.'), None, [
            ('Det gør vi', ['Bogfører bilag og bank', 'Afstemmer med banken', 'Siger til, når et bilag mangler', 'Gør momsen klar', 'Minder jer om momsfristen']),
            ('Det gør I', ['Sender bilagene', 'Godkender og indberetter momsen', 'Har ansvaret for regnskabet, som loven siger']),
            ('Det gør jeres revisor', ['Laver årsregnskabet', 'Svarer på de svære spørgsmål om skat'])],
         'Vi er ikke revisorer. Skal der en revisor eller advokat til, siger vi det.'),
        ('kort', 'Det slipper I for', ('Mindre papir.', 'Færre rykkere.'), None, [
            ('Banken er koblet på', 'Vi har kun læseadgang og kan aldrig flytte jeres penge. I kan slå forbindelsen fra når som helst.'),
            ('Besked, når noget mangler', 'I får en kort besked med det samme og ikke en bunke ved årets slut.'),
            ('Løn til medarbejdere', 'Vi kører lønnen og sender lønsedlerne. Fra 445 kr. om måneden.'),
            ('Breve fra myndighederne', 'Tag et billede af brevet. Vi forklarer, hvad der står, og hvad I skal gøre.'),
            ('På jeres sprog', 'Dansk, engelsk eller arabisk, så I forstår, hvad der sker.'),
            ('Klar til revisoren', 'Jeres revisor får et ryddeligt regnskab, når året er slut.')]),
        ('pris', 'Pris', ('Fast pris', 'hver måned.'), [
            ('Bogføring', 'fra 2.395 kr./md.', 'bilag, bank og moms'), ('Løn', 'fra 445 kr./md.', 'hvis I har ansatte'), ('Opsætning', '5.795 kr.', 'én gang · vi sætter systemet op og kobler banken på'), ('Pakken Komplet', '11.995 kr./md.', 'her er bogføringen med', 'priser')],
         'Priserne er ekskl. moms. 12 måneders binding og derefter 1 måneds opsigelse. I får jeres pris på skrift, før I siger ja.'),
        ('faq', [
            ('Er I revisorer?', 'Nej. Vi bogfører og gør momsen klar. Årsregnskabet laver jeres revisor.'),
            ('Kan I se eller bruge pengene på vores konto?', 'Vi kan se posteringerne gennem jeres bogføringssystem, men vi kan ikke overføre penge.'),
            ('Bruger I AI?', 'Ja, til at læse bilagene og foreslå bogføringen. Ali gennemgår selv hver post, før den bliver bogført.'),
            ('Hvem har ansvaret for momsen?', 'Det har virksomheden selv. Derfor godkender I altid momsen, før den bliver indberettet.'),
            ('Hvorfor spørger I, hvem vi er?', 'Vi bogfører for andre virksomheder og er derfor omfattet af hvidvaskloven. Derfor skal vi se legitimation og vide, hvem der ejer virksomheden, før vi går i gang.'),
            ('Vi er nye i Danmark. Kan I hjælpe?', 'Ja. Vi forklarer reglerne på dansk, engelsk eller arabisk og minder jer om fristerne.')]),
        ('ogsaa', ['priser', 'telefon', 'hjemmesider', 'om'])])

T['kort'] = dict(
    titel='Anmeldelseskort med NFC og QR til Google | Wasla',
    besk='Kunden holder telefonen hen til kortet og lander på jeres Google-anmeldelser. Skilt og 2 kort er med i alle månedspakker. Lav også et QR-skilt gratis.',
    navn='Anmeldelseskort', over='ydelser', kick='Anmeldelseskort', h1=('Flere anmeldelser.', 'Uden at spørge to gange.'),
    lead='Et skilt ved kassen og kort på bordene. Kunden holder telefonen hen til det og lander direkte i jeres Google-anmeldelse. Det virker også med QR-kode og uden app.',
    knapper=[('#kontakt', 'Få kort med jeres logo'), ('/qr-menu/#skilt', 'Lav et QR-skilt gratis')], vis='stander',
    stander=('Eksempel. Koden åbner denne side', 'Hvordan var det?', 'Hold telefonen her, eller scan koden'),
    ydelse=('Anmeldelseskort til Google', 1795, 'MON'),
    dele=[
        ('trin', 'Sådan virker det', ('Tre sekunder', 'fra tak til anmeldelse.'), None, [
            ('Kunden er glad', 'Hun står ved kassen eller venter på regningen.'), ('Telefonen hen til kortet', 'Eller kameraet på QR-koden. Hun skal ikke hente en app.'),
            ('Anmeldelsen er åben', 'Hun skriver den med det samme. Vi svarer for jer.')]),
        ('kort', 'Det får I', ('Med i alle', 'månedspakker.'), None, [
            ('Et skilt og 2 kort', 'Med NFC, QR-kode og jeres eget logo.'), ('Vi svarer på anmeldelserne', 'Venligt og i jeres navn, normalt inden for 48 timer.'),
            ('Vi passer profilen', 'Åbningstider, billeder og 2 opslag om måneden på <a href="{google}">jeres Google-profil</a>.')]),
        ('lister', 'Spørg rigtigt', ('Sådan beder I om', 'en anmeldelse.'), None, [
            ('Gør det her', ['Spørg, mens kunden er glad', 'Sig, at det tager et øjeblik', 'Stil skiltet dér, hvor kunden alligevel venter', 'Svar på alle, også de korte og de sure']),
            ('Lad være med det her', ['Lov rabat eller gaver for en anmeldelse', 'Spørg kun de kunder, I ved er glade', 'Skriv anmeldelser af jer selv', 'Skændes i svaret'])],
         'De to første er ikke bare dårlig stil. De er <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=da" target="_blank" rel="noopener">imod Googles regler</a>, og Google kan fjerne anmeldelserne.'),
        ('pris', 'Pris', ('Kortene følger med', 'pakken.'), [
            ('Synlig', '1.795 kr./md.', 'Google-profil, svar på anmeldelser, skilt og 2 kort'), ('Alt-i-én', '3.495 kr./md.', 'det samme plus ny hjemmeside, fotodag og 3 opslag om ugen', 'priser'), ('Lav det selv', '0 kr.', 'print jeres eget QR-skilt', 'qr')],
         'Priserne er ekskl. moms. Månedspakkerne har 12 måneders binding og derefter 1 måneds opsigelse.'),
        ('faq', [
            ('Skal kunden have en app?', 'Nej. Siden åbner i telefonens egen browser.'),
            ('Virker det på alle telefoner?', 'De fleste nyere telefoner kan læse NFC. På resten virker QR-koden med kameraet.'),
            ('Kan vi købe et kort uden en pakke?', 'Kortene hører til månedspakkerne. Vil I bare have et skilt med QR-kode, kan I lave det gratis og printe det selv.'),
            ('Kan I fjerne en dårlig anmeldelse?', 'Nej. Falske og grove anmeldelser kan meldes, men det er Google, der bestemmer.')]),
        ('ogsaa', ['google', 'qr', 'some', 'priser'])])

T['ydelser'] = dict(
    titel='Ydelser: hjemmeside, Google, SoMe og bogføring | Wasla',
    besk='Se alt, Wasla kan gøre for små virksomheder: hjemmeside, Google-profil, sociale medier, foto, AI-telefon, bogføring og QR-menu. Prisen står ved hver ydelse.',
    navn='Ydelser', kick='Ydelser', h1=('Alt det, der får', 'kunderne ind ad døren.'),
    lead='Vælg én ting, eller lad os klare det hele. Hver ydelse har sin egen side med pris, hvad der er med, og svar på det, vi oftest bliver spurgt om.',
    knapper=[('#kontakt', 'Book en gratis snak'), ('priser', 'Se priser og pakker')], vis=None,
    dele=[
        ('hub', [
            ('Hjemmeside', [('hjemmesider', 'Hjemmeside', 'Op til 5 sider med booking, bestilling eller webshop.'), ('drift', 'Drift', 'Vi flytter, retter og passer den side, I allerede har.'), ('tjek', 'Gratis tjek', 'Se, hvor hurtig jeres side er på mobil.')]),
            ('Flere kunder', [('google', 'Google-profil', 'Åbningstider, billeder og svar på anmeldelser.'), ('some', 'Sociale medier', 'Faste opslag på Facebook, Instagram og TikTok.'), ('foto', 'Foto og video', 'Fotodag, reels og korte film.'), ('kort', 'Anmeldelseskort', 'NFC- og QR-kort ved kassen.')]),
            ('Mindre arbejde', [('telefon', 'AI-telefon', 'Tager telefonen, når I har travlt eller lukket.'), ('chat', 'AI-chat', 'Svarer på hjemmesiden, Messenger, Instagram og WhatsApp.'), ('bog', 'Bogføring', 'Send bilag på WhatsApp. Momsen er klar til godkendelse.')]),
            ('Hos jer', [('qr', 'QR-menu', 'Menukortet på tre sprog, direkte på gæstens telefon.'), ('3d', 'Boliger i 3D', 'Køberen går rundt i boligen på mobilen, uden app.'), ('merch', 'Tryk og merch', 'Visitkort, skilte og tøj med jeres logo. Vi finder den rette producent først.')])]),
        ('note', 'Binding', 'Priserne er ekskl. moms. Engangskøb har ingen binding. Drift, QR-menu, sociale medier, AI-telefon og AI-chat kan opsiges med 1 måned. Andre månedlige ydelser og månedspakkerne har 12 måneders binding.')])

T['brancher'] = dict(
    titel='Hjemmeside til jeres branche: 32 brancher | Wasla',
    besk='Frisør, restaurant, butik, ejendomsmægler, køreskole og 27 andre brancher. Se, hvad siden skal kunne hos jer, og prøv et eksempel på mobilen.',
    navn='Brancher', kick='Brancher', h1=('Hvad skal siden kunne', 'i jeres branche?'),
    lead='En frisør skal have fyldt kalenderen. En pizzeria skal have bestillinger. Find jeres branche, og prøv en side, der er lavet til den.',
    knapper=[('#kontakt', 'Book en gratis snak'), ('eksempler', 'Se alle 33 eksempler')], vis=None,
    dele=[
        ('store', [
            ('frisoer', 'frisor', 'Frisør og salon', 'Kunden ser ledige tider og booker selv, også om aftenen.', 'Hjemmeside til frisør'), ('restaurant', 'restaurant', 'Restaurant og café', 'Menukort, bordbooking og bestilling på jeres egen side.', 'Hjemmeside til restaurant'),
            ('butik', 'mode', 'Butik og webshop', 'Varer, priser, levering og betaling sat op for jer.', 'Webshop til butik'), ('maegler', 'husmodel', 'Ejendomsmægler', 'Køberen går rundt i boligen, før hun ser den.', '3D til ejendomsmægler'),
            ('koereskole', 'koreskole', 'Køreskole og kurser', 'Holdstart, priser og booking. Lavet af en kørelærer.', 'Hjemmeside til køreskole')]),
        ('alle', 'Alle brancher', ('Find jeres,', 'og prøv den.'), 'Virksomhederne er opfundne, men siderne virker. Tryk på en branche, og se, hvordan kunden booker, bestiller eller køber.'),
        ('faq', [
            ('Vores branche står her ikke. Kan I så hjælpe?', 'Ja. Eksemplerne viser, hvad der kan lade sig gøre. Vi bygger siden efter jeres kunder.'),
            ('Kan vi få en side som et af eksemplerne?', 'Ja. Vi tilpasser den med jeres navn, billeder, farver og priser.'),
            ('Hvad koster det?', 'En hjemmeside koster fra 9.495 kr. ekskl. moms med op til 5 sider. <a href="{priser}">Se alle priser</a>.')])])

T['priser'] = dict(
    titel='Priser og pakker til små virksomheder | Wasla',
    besk='Alle Waslas priser på én side: hjemmeside fra 9.495 kr., drift fra 245 kr./md., sociale medier fra 795 kr./md. og månedspakker fra 1.795 kr./md. Ekskl. moms.',
    navn='Priser', del_top='priser',
    dele=[
        ('pakker', 'Sammenlign', ('Se forskellen', 'på pakkerne.'), None),
        ('tabel', 'Enkeltvis', ('Alt kan også', 'købes for sig.'), 'Priserne er ekskl. moms. Tryk på en ydelse, og læs, hvad der er med.', ['Ydelse', 'Pris', 'Godt at vide'], [
            ['{hjemmesider|Hjemmeside}', 'fra 9.495 kr. én gang', 'Op til 5 sider og 2 sprog'], ['{drift|Drift af hjemmeside}', 'fra 245 kr./md.', '1 måneds opsigelse'], ['{qr|QR-menu}', '1.995 kr. + 95 kr./md.', 'Op til 100 retter på 3 sprog'],
            ['{some|Sociale medier}', '795, 1.495 eller 2.495 kr./md.', '3 eller 5 opslag om ugen eller et hver dag'], ['{google|Google-profil}', '1.795 kr./md.', 'Pakken Synlig, 12 måneders binding'],
            ['{telefon|AI-telefon}', '1.795 kr./md.', '200 minutter, derefter 3 kr. pr. minut · opsætning 3.495 kr. én gang'], ['{chat|AI-chat}', '1.195 kr./md.', 'Op til 1.000 samtaler om måneden · opsætning 3.495 kr. én gang'], ['AI-telefon og AI-chat samlet', '2.395 kr./md.', 'Opsætning 3.495 kr. én gang'],
            ['{bog|Bogføring}', 'fra 2.395 kr./md.', 'Opsætning 5.795 kr. én gang · 12 måneders binding · løn fra 445 kr./md.'], ['{foto|Fotodag}', '4.695 eller 7.995 kr.', '30 eller 50 billeder'], ['{foto|Video filmet hos jer}', 'fra 3.995 kr.', '4 videoer koster 13.995 kr.'],
            ['{foto|AI-video}', 'fra 2.395 kr.', '4 videoer koster 7.995 kr.'], ['{3d|Bolig i 3D}', '1.995 kr. pr. bolig', '1.495 kr. ved 10 sager eller flere om måneden'], ['Oversættelse', 'fra 595 kr. pr. side', '10 sider koster 4.695 kr.'], ['Præsentation eller brochure', 'fra 3.995 kr.', '10 sider. 25 sider koster 7.995 kr.']],
         'Annoncebudget til Google og Meta, domæne og betalte bookingsystemer er ikke med i priserne.', None, 'prisliste'),
        ('faq', [
            ('Hvordan betaler vi?', 'Engangskøb: 50 % ved start og 50 % ved levering. Månedspakker og løbende ydelser faktureres hver måned forud med 8 dages betalingsfrist.'),
            ('Hvor lang er bindingen?', 'Månedspakkerne har 12 måneder og derefter 1 måneds opsigelse. Drift, QR-menu, sociale medier, AI-telefon og AI-chat har ingen binding og 1 måneds opsigelse.'),
            ('Hvad sker der, hvis vi stopper?', 'I beholder det, I har betalt for: hjemmeside, domæne, profiler, billeder og video. Vi hjælper med at flytte det.'),
            ('Kan vi sætte vores egen pakke sammen?', 'Ja. På siden med <a href="{sprogpriser}#byg">byg din egen pakke</a> kan I vælge til og fra og få op til 15 % rabat.'),
            ('Koster den første snak noget?', 'Nej. Den er gratis, og intet er bindende, før I siger ja på skrift.')])])

T['om'] = dict(
    titel='Om Wasla: Ali, køreskolen og måden, vi arbejder på',
    besk='Wasla holder til i Lyngby. Ali har selv startet virksomhed i Danmark og driver køreskolen SikkerTrafikant. Læs, hvordan vi arbejder, og hvad vi lover.',
    navn='Om Wasla', kick='Om Wasla', h1=('Wasla betyder', 'forbindelse.'),
    lead='Vi forbinder jeres virksomhed med kunderne. I passer det, I er bedst til. Vi klarer hjemmeside, Google og sociale medier.',
    knapper=[('#kontakt', 'Book en gratis snak'), ('cases', 'Se cases')], vis=None,
    dele=[
        ('del', 'om'),
        ('kort', 'Det lover vi', ('Seks regler,', 'vi holder os til.'), None, [
            ('Det er jeres', 'Hjemmeside, domæne, profiler, billeder og video er jeres, når de er betalt.'), ('Ingen kodeord', 'I giver os adgang som bruger og kan fjerne den igen med ét klik.'),
            ('Fast pris', 'Ingen skjulte gebyrer og ingen timepris, der løber.'), ('Én kontakt', 'Ali kender jer og svarer typisk inden for én hverdag, på dansk, engelsk eller arabisk.'),
            ('I godkender først', 'Opslag og tekster går først ud, når I har sagt ja, medmindre vi har aftalt andet.'), ('Ærlige løfter', 'Vi lover arbejdet, men aldrig en placering, ingen kan garantere.')]),
        ('lister', 'Sådan arbejder vi', ('Et menneske bestemmer.', 'Maskinen hjælper.'), None, [
            ('Ali', ['Taler med jer', 'Vælger retningen', 'Siger god for det færdige resultat']), ('AI', ['Laver udkast og skriver kode', 'Tester siden på mobil og computer', 'Læser bilag, før Ali gennemgår dem'])],
         'Læs mere om <a href="{sammen}">menneske og maskine</a>.'),
        ('faq', [
            ('Hvor holder I til?', 'I Lyngby. Vi arbejder i hele landet, og det meste foregår på telefon og video.'),
            ('Hvem har I arbejdet for?', 'Køreskolen <a href="{sikker}">SikkerTrafikant</a> er Alis egen, og <a href="/cases/frisoer-number-1/">Frisør Number 1</a> er en salon i Kokkedal. Resten på siden med <a href="{cases}">cases</a> er demoer og egne projekter, og det står der.'),
            ('Hvilke sprog taler I?', 'Dansk, engelsk og arabisk. Priserne kan også læses på <a href="{sprogpriser}">kurdisk og tyrkisk</a>.')]),
        ('ogsaa', ['ydelser', 'cases', 'eksempler', 'priser'])])

T['kontakt'] = dict(
    titel='Kontakt Wasla: ring, skriv eller book en snak',
    besk='Ring 60 48 44 70, skriv på WhatsApp eller send en besked. Ali svarer typisk inden for én hverdag, på dansk, engelsk eller arabisk.',
    navn='Kontakt', kontakt_top=True,
    dele=[
        ('trin', 'Hvad sker der så?', ('Fra besked', 'til en fast pris.'), None, [
            ('Ali ringer', 'Typisk inden for én hverdag. Fortæl, hvad I laver, og hvad der driller.'), ('I får tre forslag og én pris', 'Vi ser på jeres Google-profil, anmeldelser og hjemmeside først.'),
            ('I bestemmer', 'Intet er bindende, før I siger ja på skrift.')]),
        ('faq', [
            ('Koster det noget at tale med jer?', 'Nej. Den første snak er gratis.'), ('Kan vi mødes?', 'Ja. I Lyngby eller hos jer. Ellers tager vi den på telefon eller video.'),
            ('Hvad skal vi have klar?', 'Adressen på jeres hjemmeside eller Google-profil, hvis I har en. Ellers er firmaets navn nok.'), ('Hvad bruger I vores oplysninger til?', 'Kun til at svare jer. Læs <a href="{privat}">privatlivspolitikken</a>.')]),
        ('ogsaa', ['priser', 'ydelser', 'tjek', 'om'])])

T['tjek'] = dict(
    titel='Gratis tjek: hvor hurtig er jeres hjemmeside? | Wasla',
    besk='Skriv jeres adresse, og se på 30 sekunder, hvor hurtig siden er på mobil, og hvor let den er at læse for Google og kunderne. Gratis og uden tilmelding.',
    navn='Gratis tjek', over='hjemmesider', kick='Gratis tjek · 30 sekunder', h1=('Hvor hurtig er', 'jeres side?'),
    lead='Skriv jeres adresse. Vi måler hastighed, Google-venlighed og tilgængelighed med Googles eget værktøj, lige her på siden.', knapper=[], vis='tjek', boks=('Jeres hjemmeside', 'Gratis og uden tilmelding. Det tager 15–30 sekunder.'),
    dele=[
        ('kort', 'De tre tal', ('Det betyder', 'tallene.'), '90–100 er godt. 50–89 kan blive bedre. Under 50 er der noget, der skal rettes.', [
            ('Hastighed på mobil', 'Hvor længe kunden venter på en almindelig telefon, før siden kan bruges.'), ('Google-venlig', 'Om Google kan læse siden: titel, beskrivelse, links og tekst.'),
            ('Tilgængelighed', 'Om alle kan bruge siden, også med svagt syn eller en skærmlæser.')]),
        ('tabel', 'Er tallet lavt?', ('Her er de', 'sædvanlige grunde.'), None, ['Grunden', 'Det hjælper'], [
            ['Store billeder', 'Gem dem mindre og i et nyere format. Det er tit den hurtigste forbedring.'], ['For mange udvidelser', 'Fjern dem, I ikke bruger. Hver af dem henter noget, kunden skal vente på.'],
            ['Langsom hosting', 'Flyt siden til en server, der svarer hurtigere.'], ['Video og kort øverst', 'Vis et billede først, og hent resten, når kunden trykker.']],
         'Vil I ikke selv, så <a href="{drift}">passer vi siden for jer</a> fra 245 kr. om måneden.'),
        ('faq', [
            ('Gemmer I vores adresse?', 'Nej. Den bliver sendt til Googles værktøj, som måler siden, og vi gemmer den ikke.'),
            ('Hvorfor får vi et andet tal næste gang?', 'Målingen svinger lidt, fordi nettet og serveren ikke altid er lige hurtige. Mål gerne to gange.'),
            ('Er et højt tal nok til at blive fundet?', 'Nej. Fart hjælper, men indhold, anmeldelser og en god <a href="{google}">Google-profil</a> betyder også noget.'),
            ('Kan I se på mere end farten?', 'Ja. På siden <a href="{sprogpriser}#tjek">Hvor nemt er I at finde?</a> er der 11 spørgsmål, og I får de tre vigtigste ting at rette.')]),
        ('ogsaa', ['drift', 'hjemmesider', 'google', 'guide'])])

FORSIDE = dict(
    hjemmeside='Hjemmeside', fliser=['hjemmesider', 'drift', 'google', 'some', 'foto', 'kort', 'telefon', 'chat', 'bog', 'qr'],
    ydelser=('Ydelser', ('Hvad har I', 'brug for?'), 'Tryk på det, I mangler. Hver ydelse har sin egen side med pris, og hvad der er med. Priserne er ekskl. moms.'), alle_ydelser='Se alle ydelser',
    eksempler=('Eksempler', ('Prøv en side', 'fra jeres branche.'), 'Fire af vores 33 eksempler. Virksomhederne er opfundne, men siderne virker. Hver har sin egen stil og en funktion, der passer til branchen: bestilling, booking eller webshop.'), eks=['pizza', 'frisor', 'sauna', 'mode'], alle_eksempler='Se alle 33 eksempler',
    priser=('Priser', ('Prisen står her.', 'Og den holder.'), None),
    pakker=[('Alt-i-én', '3.495 kr./md.', 'ny hjemmeside, Google-profil, fotodag og 3 opslag om ugen'), ('Synlig', '1.795 kr./md.', 'Google-profil, svar på anmeldelser og NFC-skilt'), ('Kun hjemmeside', 'fra 9.495 kr.', 'én gang · drift fra 245 kr./md.'), ('Kun sociale medier', 'fra 795 kr./md.', '3 opslag og 3 stories om ugen')],
    prisnote='Priserne er ekskl. moms. Månedspakkerne koster 0 kr. i opstart og har 12 måneders binding. <a href="{priser}">Se alle pakker og priser</a>.')
