# Bygger lokale sider: /webdesigner-lyngby/, /webdesigner-gentofte/, /webdesigner-virum/, /webdesigner-holte/
import os, sys, html, json
sys.path.insert(0, os.path.dirname(__file__))
from data import T
from style import S, fontlink
import re
from schema import ORG, ORG_ID, service
E = html.escape
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
def img(i, w=700): return f'https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&cs=tinysrgb&w={w}'
by = {d['id']: d for d in T}
MODE = {'order': 'Bestilling', 'shop': 'Webshop', 'book': 'Booking', 'contact': 'Kontakt'}

P = [
 dict(slug='lyngby', by='Kongens Lyngby', kort='Lyngby',
  h1='Hjemmeside til virksomheder i <em>Kongens Lyngby.</em>',
  lead='Wasla holder til i Lyngby. Ali er selv kørelærer i byen, så du får en, der kender gaderne, kunderne og konkurrencen, og som kan komme forbi.',
  why=[('Vi sidder i Lyngby', 'Mød Ali på en café ved Lyngby Hovedgade eller hos dig i butikken. Du behøver ikke køre til København for at tale med dit bureau.'),
       ('Vores egen køreskole i byen', 'SikkerTrafikant i Lyngby er Alis egen køreskole. Den har 107 anmeldelser og 5,0 på Google. Hjemmesiden, Google-profilen og opslagene laver vi.'),
       ('Kunder, der søger lokalt', 'Når folk skriver "frisør Lyngby" eller "pizza nær mig", er det Google-profilen og en hurtig mobilside, der afgør, hvem de ringer til.')],
  tpl=['frisor', 'restaurant', 'koreskole', 'konditori'],
  faq=[('Kan vi mødes i Lyngby?', 'Ja. Ali arbejder i Lyngby, så et møde hos dig eller på en café i byen er det nemmeste.'),
       ('Hvor hurtigt kan vi komme op på Google i Lyngby?', 'Google-profilen kan være sat op og bekræftet på få dage. Hvor højt I ligger, afhænger af anmeldelser, billeder og hvor aktiv profilen er, og det arbejder vi med hver måned.'),
       ('Hvad hvis vi allerede har en hjemmeside?', 'Så kigger vi på den sammen. Mange sider skal bare gøres hurtigere og sættes ordentligt op til Google. Vi kan også flytte og passe den for jer.')]),
 dict(slug='gentofte', by='Gentofte og Hellerup', kort='Gentofte',
  h1='Hjemmeside til butikker og klinikker i <em>Gentofte og Hellerup.</em>',
  lead='Kunderne i Gentofte og Hellerup forventer kvalitet, også online. En side, der ser billig ud, koster kunder, før de har set jer i virkeligheden.',
  why=[('Design, der matcher butikken', 'Vi bygger ikke den samme side til alle. Hver skabelon har sin egen stil, og vi tilpasser farver, skrift og billeder til jeres forretning.'),
       ('Booking uden telefonkø', 'Klinikker og saloner kan lade kunderne booke selv, også om aftenen. I får besked med det samme.'),
       ('Kort fra Lyngby', 'Wasla sidder i nabokommunen, så vi kommer gerne forbi Gentofte Hovedgade eller Strandvejen til en snak.')],
  tpl=['skonhed', 'smykker', 'mode', 'gourmet'],
  faq=[('Kan siden være på flere sprog?', 'Ja. Op til 2 sprog er med i hjemmesiden, og Ali taler selv dansk, engelsk og arabisk.'),
       ('Kan kunderne booke tid direkte?', 'Ja. Booking, bestilling eller webshop er med i hjemmesiden fra 9.495 kr.'),
       ('Ejer vi selv siden?', 'Ja, når den er betalt. Det samme gælder domæne og billeder.')]),
 dict(slug='virum', by='Virum og Sorgenfri', kort='Virum',
  h1='Bliv fundet af kunderne i <em>Virum og Sorgenfri.</em>',
  lead='I Virum vælger folk den butik eller håndværker, de finder først på Google Maps. Det handler mindre om en stor hjemmeside og mere om en profil, der er levende og har gode anmeldelser.',
  why=[('Google Maps først', 'Vi sætter jeres Google-profil op med fotos, åbningstider og ydelser, og vi svarer på alle jeres anmeldelser.'),
       ('Flere anmeldelser', 'Et NFC- eller QR-skilt ved kassen sender kunden direkte til jeres anmeldelse. Det er med i pakkerne.'),
       ('En enkel side, der sælger', 'Mange små virksomheder har brug for én hurtig side med telefon, priser og booking. Den kan være klar på cirka 14 dage.')],
  tpl=['cykel', 'bil', 'vaskeri', 'kaffe'],
  faq=[('Hvad koster det at blive synlig på Google?', 'Pakken Synlig koster 1.795 kr. om måneden ekskl. moms. Den dækker Google-profil, svar på anmeldelser og et NFC-skilt.'),
       ('Er vi for små til en hjemmeside?', 'Nej. Til en lille virksomhed laver vi hellere én god side end ti tomme. Den vigtigste knap er "Ring" eller "Book".'),
       ('Kan I hjælpe med at starte virksomheden?', 'Ja. CVR, moms og MitID Erhverv klarer vi sammen med jer fra 2.395 kr.')]),
 dict(slug='holte', by='Holte og Rudersdal', kort='Holte',
  h1='Hjemmeside og sociale medier til virksomheder i <em>Holte.</em>',
  lead='Holte har mange familier og mange små, lokale virksomheder. Vi hjælper jer med at blive set af dem, der bor tæt på, på Google og på Facebook og Instagram.',
  why=[('Opslag, der bliver set lokalt', 'Vi laver faste opslag og stories til Facebook, Instagram og TikTok. I godkender alt, før det går ud.'),
       ('3D til ejendomsmæglere', 'Mæglere i Holte kan vise boligen i 3D på mobilen, før køberen booker fremvisning. Prøv demoen herunder.'),
       ('Én fast kontakt', 'Du ringer til Ali, ikke til en hotline. Han svarer selv, typisk inden for én hverdag.')],
  tpl=['sauna', 'kursus', 'husmodel', 'konditori'],
  faq=[('Hvad koster sociale medier?', 'Fra 795 kr. om måneden ekskl. moms for 3 opslag og 3 stories om ugen. Annoncer kan lægges oveni.'),
       ('Kan I lave 3D-fremvisning til vores boliger?', 'Ja. Se demoerne på wasla.dk/cases/maegler.html. Vi bygger den på jeres egne sager.'),
       ('Er der binding?', 'Månedspakkerne har 12 måneders binding. Efter bindingen kan I opsige med én måneds varsel. En hjemmeside som engangskøb har ingen binding. Løbende ydelser som drift og sociale medier kan opsiges med 1 måned.')]),
]


def city(slug, by, kort, h1, lead, why, tpl, faq):
    return dict(slug=slug, by=by, kort=kort, h1=h1, lead=lead, why=why, tpl=tpl, faq=faq)
P += [
 city('hellerup', 'Hellerup', 'Hellerup', 'Hjemmeside til butikker og spisesteder i <em>Hellerup.</em>',
  'Mange af kunderne i Hellerup taler engelsk, og de finder jer på mobilen, mens de går på Strandvejen. Siden skal virke med det samme, på begge sprog.',
  [('Dansk og engelsk', 'Op til 2 sprog er med i hjemmesiden. Kunderne skifter sprog med ét tryk.'),
   ('Webshop og booking', 'Sælg varer, tag imod bestillinger eller lad kunderne booke tid direkte på siden.'),
   ('Google Maps', 'Vi sætter jeres Google-profil op med fotos og åbningstider og svarer på jeres anmeldelser.')],
  ['parfume', 'ur', 'mobler', 'julelatte'],
  [('Kan siden være på engelsk?', 'Ja. Dansk og engelsk er med i hjemmesiden fra 9.495 kr. Ali taler også arabisk.'),
   ('Kan vi sælge varer på siden?', 'Ja. Webshop er en af de løsninger, der er med i hjemmesiden.'),
   ('Hvor hurtigt er siden klar?', 'Cirka 14 dage, når vi har jeres tekster, billeder og godkendelser.')]),
 city('bagsvaerd', 'Bagsværd', 'Bagsværd', 'Flere kunder til virksomheder i <em>Bagsværd.</em>',
  'De fleste kunder i Bagsværd bor tæt på. De søger "nær mig", ringer og kommer forbi. Det handler om at være den, de finder først.',
  [('Ring-knappen øverst', 'På mobilen er den vigtigste knap "Ring" eller "Bestil". Vi lægger den, hvor tommelfingeren er.'),
   ('Anmeldelser, der sælger', 'Et NFC- eller QR-skilt ved kassen sender kunden direkte til jeres Google-anmeldelse.'),
   ('Bestilling uden mellemled', 'Pizzeria eller grill: kunderne bestiller direkte på jeres egen side.')],
  ['pizza', 'frisor', 'burger', 'vaskeri'],
  [('Kan kunderne bestille mad på siden?', 'Ja. Bestilling er en af de løsninger, der er med i hjemmesiden.'),
   ('Hvad koster det at blive synlig på Google?', 'Pakken Synlig koster 1.795 kr. om måneden ekskl. moms.'),
   ('Kan I komme forbi?', 'Ja. Wasla holder til i Lyngby, så Bagsværd er lige i nærheden.')]),
 city('soeborg', 'Søborg', 'Søborg', 'Hjemmeside og Google til virksomheder i <em>Søborg.</em>',
  'Søborg Hovedgade er fuld af specialbutikker og spisesteder. Konkurrencen om kunderne foregår på Google Maps og Instagram, før nogen går ind ad døren.',
  [('Vis, hvad I laver', 'Billeder og korte videoer af jeres mad, varer eller arbejde gør mere end lange tekster.'),
   ('Sociale medier, I ikke skal tænke på', 'Faste opslag og stories hver uge. I godkender, før noget går ud.'),
   ('Det er jeres', 'Siden, domænet og billederne er jeres, når de er betalt.')],
  ['taco', 'konditori', 'sneaker', 'cykel'],
  [('Hvad koster sociale medier?', 'Fra 795 kr. om måneden ekskl. moms for 3 opslag og 3 stories om ugen.'),
   ('Hvad hvis vi allerede har en side?', 'Så kan vi rette, flytte og passe den. Drift fra 245 kr. om måneden.'),
   ('Er der binding?', 'Månedspakkerne har 12 måneders binding. Efter bindingen kan I opsige med én måneds varsel.')]),
 city('naerum', 'Nærum', 'Nærum', 'Hjemmeside med booking til virksomheder i <em>Nærum.</em>',
  'Klinikker, saloner og andre, der lever af tider i kalenderen, mister kunder, når telefonen ringer forgæves. En side med booking tager imod dem, også om aftenen.',
  [('Booking døgnet rundt', 'Kunderne vælger selv en ledig tid. I får besked med det samme.'),
   ('AI-assistent', 'Svarer jeres kunder på siden, Messenger og WhatsApp, også når I er optaget.'),
   ('Én fast kontakt', 'Du ringer til Ali, ikke til en hotline.')],
  ['skonhed', 'kaffe', 'sauna', 'smykker'],
  [('Kan kunderne booke tid selv?', 'Ja. Booking er med i hjemmesiden fra 9.495 kr.'),
   ('Hvad koster AI-assistenten?', 'Fra 1.195 kr. om måneden ekskl. moms.'),
   ('Ejer vi siden?', 'Ja, når den er betalt, også hvis I stopper.')]),
 city('birkeroed', 'Birkerød', 'Birkerød', 'Hjemmeside og webshop til virksomheder i <em>Birkerød.</em>',
  'Butikker i Birkerød kan sælge til hele landet, ikke kun til dem, der går forbi på Hovedgaden. En enkel webshop gør det muligt.',
  [('Webshop uden besvær', 'Vi sætter varer, priser og levering op. I passer butikken.'),
   ('Billeder, der sælger', 'Vi kan tage en fotodag hos jer, så varerne ser ud, som de gør i virkeligheden.'),
   ('Synlig lokalt', 'Google-profil og anmeldelser, så de lokale også finder jer.')],
  ['gourmet', 'sodavand', 'hifi', 'mode'],
  [('Kan vi få en webshop?', 'Ja. Webshop er en af de løsninger, der er med i hjemmesiden fra 9.495 kr.'),
   ('Hvad koster foto og video?', 'En AI-video koster fra 2.395 kr., en video filmet hos jer fra 3.995 kr. og en fotodag fra 4.695 kr. ekskl. moms.'),
   ('Hvor hurtigt er siden klar?', 'Cirka 14 dage, når vi har jeres tekster, billeder og godkendelser.')]),
]

def branch(path, link, kick, til, title, desc, h1, lead, why, tpl, faq, extra='', pris0=''):
    return dict(kind='branch', price=(1995 if 'maegler' in path else 9495), path=path, link=link, kick=kick, til=til, title=title, desc=desc, by='Danmark', kort=link, h1=h1, lead=lead, why=why, tpl=tpl, faq=faq, extra=extra, pris0=pris0, whyh='Bygget til<br><em>jeres hverdag.</em>')
P += [
 branch('hjemmeside-til-frisoer/', 'Hjemmeside til frisør', 'Til frisører og saloner', 'til frisører og saloner',
  'Hjemmeside til frisør og salon med online booking | Wasla', 'Hjemmeside til frisører, barberer og skønhedsklinikker med online booking, Google-profil og Instagram. Fra 9.495 kr. Ring 60 48 44 70.',
  'Hjemmeside til frisører, <em>der fylder kalenderen.</em>', 'Når I står med en kunde, kan I ikke tage telefonen. En side med booking lader de næste kunder bestille tid selv, også om aftenen.',
  [('Booking døgnet rundt', 'Kunderne ser ledige tider og booker selv. I får besked med det samme.'), ('Vis jeres arbejde', 'Billeder af klip, farver og behandlinger sælger mere end tekst. Vi kan hente dem fra jeres Instagram.'), ('Anmeldelser', 'NFC-skilt ved spejlet, så kunderne anmelder jer, mens de er glade.')],
  ['frisor', 'skonhed', 'sauna', 'smykker'],
  [('Hvad koster en hjemmeside til en salon?', 'Fra 9.495 kr. ekskl. moms med booking og op til 5 sider. Drift fra 245 kr. om måneden.'), ('Kan vi beholde vores bookingsystem?', 'Ja. Har I allerede et system, kobler vi det på siden.'), ('Kan I lave opslag til Instagram?', 'Ja. Sociale medier fra 795 kr. om måneden.')]),
 branch('hjemmeside-til-restaurant/', 'Hjemmeside til restaurant', 'Til restauranter og caféer', 'til restauranter og caféer',
  'Hjemmeside til restaurant, café og pizzeria | Wasla', 'Hjemmeside til restauranter, caféer og pizzeriaer med menu, bordbooking og bestilling direkte på jeres egen side. Ring 60 48 44 70.',
  'Hjemmeside til restauranter, <em>der får bordene fyldt.</em>', 'Gæsterne vil se menuen og billeder af maden på mobilen, før de vælger. Og de vil kunne booke bord eller bestille med det samme.',
  [('Menu på mobilen', 'Ikke en PDF, men en menu, der er nem at læse og opdatere.'), ('Book bord eller bestil', 'Bordbooking eller bestilling direkte på jeres egen side.'), ('Google og Instagram', 'Profil, fotos og faste opslag, så sultne folk i nærheden finder jer.')],
  ['restaurant', 'pizza', 'burger', 'julelatte'],
  [('Hvad koster det?', 'Hjemmeside fra 9.495 kr. ekskl. moms. Pakken Alt-i-én med ny side, fotodag og 1 opslag om ugen koster 3.495 kr. om måneden.'), ('Kan menuen være på flere sprog?', 'Ja. Op til 2 sprog er med.'), ('Kan I tage billeder af maden?', 'Ja. En fotodag hos jer koster fra 4.695 kr. ekskl. moms, og I får 30 færdige billeder. I pakken Alt-i-én er en fotodag med.')]),
 branch('hjemmeside-til-butik/', 'Webshop til butik', 'Til butikker og webshops', 'til butikker',
  'Webshop og hjemmeside til butikker | Wasla', 'Webshop til fysiske butikker: varer, priser, levering og betaling sat op for jer. Fra 9.495 kr. Ring 60 48 44 70.',
  'Webshop til butikken, <em>der også sælger om natten.</em>', 'Jeres butik har åbent nogle timer om dagen. En webshop sælger hele døgnet og til hele landet.',
  [('Vi sætter det hele op', 'Varer, priser, fragt og betaling. I får en kort vejledning i at tilføje nye varer selv.'), ('Billeder, der sælger', 'En fotodag hos jer giver billeder, der ligner virkeligheden.'), ('Kunder fra Google', 'Google-profil og annoncer som tilvalg, så folk finder vej til shoppen.')],
  ['mode', 'sneaker', 'hifi', 'kaffe'],
  [('Hvad koster en webshop?', 'Fra 9.495 kr. ekskl. moms. Prisen afhænger af antal varer og betalingsløsning, og I får prisen, før vi går i gang.'), ('Ejer vi webshoppen?', 'Ja, når den er betalt.'), ('Kan I også passe den bagefter?', 'Ja. Drift fra 245 kr. om måneden.')]),
 branch('hjemmeside-til-ejendomsmaegler/', '3D til ejendomsmægler', 'Til ejendomsmæglere', 'til ejendomsmæglere',
  'Hjemmeside og 3D-fremvisning til ejendomsmæglere | Wasla', 'Lad køberne gå rundt i boligen i 3D på mobilen, før de booker fremvisning. Se demoen. Ring 60 48 44 70.',
  'Lad køberne gå rundt i boligen <em>før fremvisningen.</em>', 'Med en 3D-fremvisning på mobilen ser køberne boligen fra alle vinkler. De kommer bedre forberedt, og sælgerne ser deres bolig vist frem på en ny måde.',
  [('3D på mobilen', 'Køberen drejer, zoomer og går fra rum til rum direkte i browseren. Ingen app.'), ('Book fremvisning', 'Knappen "Book fremvisning" ligger lige under boligen.'), ('Lavet på jeres sager', 'Vi bygger 3D-modellen ud fra jeres plantegning og billeder.')],
  ['husmodel', 'nybyggeri', 'mobler', 'bil'],
  [('Hvordan ser det ud?', 'Prøv demoerne på wasla.dk/cases/maegler.html på din mobil.'), ('Hvad koster det?', '1.995 kr. ekskl. moms pr. bolig. Har I 10 sager eller flere om måneden, er prisen 1.495 kr. pr. bolig. Ingen binding. Prisen er med jeres egne fotos og plantegning. Skal vi selv fotografere boligen, giver vi en pris oveni.'), ('Virker det på alle telefoner?', 'Ja. Det kører i browseren uden app.')],
  pris0='<div><span>3D-bolig</span><b>1.995 kr.</b><span>pr. bolig · 1.495 kr. ved 10+ sager/md.</span></div>',
  extra='<section class="sec dark"><div class="wrap shead"><p class="kick">Prøv demoen</p><h2>Gå rundt i en bolig<br><em>lige nu.</em></h2><p class="mut">Åbn den på mobilen, og tryk på et rum.</p><div class="lbtns"><a class="btn" href="/cases/maegler.html">Se alle boligdemoer</a><a class="btn ghost" href="/cases/indret-3d.html">Indret en stue i 3D</a></div></div></section>'),
 branch('hjemmeside-til-koereskole/', 'Hjemmeside til køreskole', 'Til køreskoler og kursuscentre', 'til køreskoler og kurser',
  'Hjemmeside til køreskole og kursuscenter | Wasla', 'Hjemmeside til køreskoler og kursuscentre med holdstart, priser og booking. Lavet af en, der selv er kørelærer. Ring 60 48 44 70.',
  'Hjemmeside til køreskoler, <em>lavet af en kørelærer.</em>', 'Ali er selv kørelærer hos SikkerTrafikant i Lyngby. Han ved, hvad elever og forældre leder efter: pris, holdstart, og hvor hurtigt man kan få kørekort.',
  [('Priserne står tydeligt', 'Lovpakker, ekstra timer og køreprøve. Ingen skal ringe for at få en pris.'), ('Holdstart og booking', 'Næste holdstart vises øverst, og eleven kan tilmelde sig med det samme.'), ('Flere sprog', 'Mange elever taler andre sprog. Siden kan være på dansk og et sprog mere.')],
  ['koreskole', 'kursus', 'dyk', 'fodbold'],
  [('Har I lavet hjemmesider til køreskoler før?', 'Ja, til Alis egen køreskole, SikkerTrafikant i Lyngby. Den har 107 anmeldelser og 5,0 på Google, og Ali står selv for skolens hjemmeside, Google-profil og sociale medier.'), ('Hvad koster det?', 'Hjemmeside fra 9.495 kr. ekskl. moms. Drift fra 245 kr. om måneden.'), ('Kan I lave videoer til TikTok og Instagram?', 'Ja. En AI-video koster fra 2.395 kr., og en video filmet hos jer koster fra 3.995 kr. ekskl. moms.')]),
]


GUIDE = """<section class="sec"><div class="wrap" style="max-width:820px">
<h2>Det korte svar</h2>
<p style="font-size:19px;line-height:1.6">Prisen svinger meget. Shopify skriver i deres danske guide, at en hjemmeside til en lille virksomhed i gennemsnit koster mellem 800 og 67.000 kr. (<a href="https://www.shopify.com/dk/blog/hvor-meget-koster-en-hjemmeside" rel="noopener" target="_blank">kilde</a>). Forskellen ligger i, hvem der bygger den, hvad den skal kunne, og hvad der følger med bagefter.</p>
<h2 style="margin-top:48px">Det, mange glemmer at regne med</h2>
<ul style="font-size:18px;line-height:1.8">
<li><b>Domæne og hosting.</b> Siden skal have en adresse og ligge på en server. Det koster hvert år.</li>
<li><b>Drift og sikkerhed.</b> Opdateringer, backup og hjælp, når noget går i stykker.</li>
<li><b>Ændringer.</b> Nye priser, nye billeder, nye åbningstider. Spørg, hvad det koster, før du skriver under.</li>
<li><b>Hvem ejer siden?</b> Hos nogle bureauer ejer de siden, så længe du betaler. Stopper du, mister du den.</li>
<li><b>Bliver den fundet?</b> En flot side uden Google-profil og anmeldelser får sjældent besøg.</li>
</ul>
<h2 style="margin-top:48px">Fem spørgsmål til dit næste tilbud</h2>
<ol style="font-size:18px;line-height:1.8">
<li>Hvad er prisen i alt det første år, med drift?</li>
<li>Står domæne og side i mit navn?</li>
<li>Hvad koster en lille ændring?</li>
<li>Hvor lang er bindingen, og hvad sker der, når jeg stopper?</li>
<li>Kan jeg se sider, I har lavet til rigtige kunder?</li>
</ol>
<h2 style="margin-top:48px">Waslas svar på de fem spørgsmål</h2>
<p style="font-size:18px;line-height:1.7">Hjemmeside fra 9.495 kr. engang og drift fra 245 kr. om måneden, ekskl. moms. Domæne og side er jeres, når de er betalt. Månedspakkerne har 12 måneders binding. Efter bindingen kan I opsige med én måneds varsel. I beholder det, I har betalt for. Vi laver siden til Alis egen køreskole, SikkerTrafikant i Lyngby, og alle 32 skabeloner kan prøves på <a href="/skabeloner.html">wasla.dk/skabeloner</a>.</p>
</div></section>"""

CASE = """<section class="sec dark"><div class="wrap lpris">
<div><span>Google</span><b>5,0 ★</b><span>i snit på Google</span></div>
<div><span>Anmeldelser</span><b>107</b><span>på Google</span></div>
<div><span>Sprog</span><b>3</b><span>undervisning på dansk, engelsk og arabisk</span></div>
<div><span>Kanaler</span><b>4</b><span>TikTok, Instagram, Facebook og YouTube</span></div>
</div><div class="wrap"><p class="mut" style="margin-top:20px">Tallene er fra december 2026. Besøg skolen på <a href="https://sikkertrafikant.dk" target="_blank" rel="noopener">sikkertrafikant.dk</a>.</p></div></section>"""

P += [
 branch('hvad-koster-en-hjemmeside/', 'Hvad koster en hjemmeside?', 'Guide · opdateret december 2026', 'til små virksomheder',
  'Hvad koster en hjemmeside i 2027? Ærlig prisguide | Wasla', 'Hvad koster en hjemmeside til en lille virksomhed? Prisspænd, skjulte udgifter og fem spørgsmål, du skal stille, før du skriver under.',
  'Hvad koster <em>en hjemmeside?</em>', 'En ærlig guide til små virksomheder: hvad prisen afhænger af, hvad mange glemmer at regne med, og hvad du skal spørge om, før du skriver under.',
  [('Gør det selv', 'Billigst, men du bruger dine egne timer, og du står selv for design, tekst og Google.'), ('Freelancer', 'Ofte en god pris. Tjek, hvem der hjælper, når noget går i stykker om et år.'), ('Bureau', 'Dyrest, men alt samles ét sted. Tjek ejerskab, binding og hvad ændringer koster.')],
  ['frisor', 'restaurant', 'mode', 'husmodel'],
  [('Hvad koster en simpel hjemmeside?', 'Fra få hundrede kroner om måneden, hvis du bygger den selv, til titusinder hos et bureau. Hos Wasla fra 9.495 kr. ekskl. moms.'), ('Hvad koster drift af en hjemmeside?', 'Typisk et fast beløb om måneden til hosting, opdateringer og backup. Hos Wasla fra 245 kr. om måneden.'), ('Skal jeg betale moms?', 'Priser til virksomheder står normalt ekskl. moms. Det gør Waslas også.')],
  extra=GUIDE),
 branch('case-sikkertrafikant/', 'Case: SikkerTrafikant', 'Case · egen køreskole', 'til køreskoler',
  'Case: SikkerTrafikant køreskole i Lyngby | Wasla', 'Sådan arbejder Wasla med køreskolen SikkerTrafikant i Lyngby: hjemmeside, Google-profil med 107 anmeldelser og 5,0, og sociale medier.',
  'SikkerTrafikant: <em>107 anmeldelser og 5,0.</em>', 'SikkerTrafikant er Alis egen køreskole i Lyngby med kørelærerne Ali og Omar. Wasla står for skolens hjemmeside, Google-profil, anmeldelser og sociale medier.',
  [('Google-profil og anmeldelser', 'Et NFC-skilt på bordet lader eleverne anmelde med et tap på telefonen. Skolen svarer på anmeldelserne.'), ('Hjemmeside med klare priser', 'Lovpakker, ekstra timer og holdstart står tydeligt. Budskabet er "ingen skjulte priser".'), ('Videoer og opslag', 'Undervisningsvideoer, prøveruter og korte klip på TikTok, Instagram, Facebook og YouTube.')],
  ['koreskole', 'kursus', 'frisor', 'restaurant'],
  [('Er SikkerTrafikant en rigtig køreskole?', 'Ja. Skolen ligger på Sorgenfrigårdsvej 78 i Lyngby. Det er Alis egen køreskole. Han står bag Wasla og er selv kørelærer i skolen.'), ('Kan I gøre det samme for os?', 'Ja. Pakken Synlig til 1.795 kr. om måneden dækker Google-profil, svar på anmeldelser og NFC-skilt.'), ('Hvor kan jeg se siden?', 'På sikkertrafikant.dk.')],
  extra=CASE),
]

for _o in P:
    if _o.get('path') in ('hvad-koster-en-hjemmeside/', 'case-sikkertrafikant/'):
        _o['kind'] = 'article'; _o.pop('price', None)

fonts = fontlink(sorted({S[i][1] for p in P for i in p['tpl']}))
CSS = '''<style>
.top,.top .logo,.top .menu a{color:#0e1311}
.lhero{padding:150px 0 70px;background:var(--cream,#f2efe8)}
.lhero h1{font-size:clamp(38px,6vw,84px);line-height:1;letter-spacing:-.04em;margin:14px 0 22px;max-width:14em}
.lhero h1 em{font-family:'Instrument Serif',serif;font-weight:400;font-style:italic}
.lhero .lead{font-size:clamp(17px,1.6vw,21px);max-width:34em;color:#3c4440}
.lbtns{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.why{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.why div{background:#fbfaf6;border:1px solid #e3dfd5;border-radius:22px;padding:28px}
.why h3{margin:0 0 10px;font-size:21px}.why p{margin:0;color:#4a524e;line-height:1.55}
.ltpl{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.ltpl .tc{display:block;text-decoration:none}
.ltpl .tci{aspect-ratio:4/5;overflow:hidden;border-radius:18px}.ltpl .tci img{width:100%;height:100%;object-fit:cover}
.ltpl b{display:block;margin-top:10px;font-size:19px;color:inherit}.ltpl span{font-size:14px;opacity:.7}.ltpl i{font-style:normal;font-size:12px;text-transform:uppercase;letter-spacing:.08em;opacity:.6;display:block;margin-top:10px}
.lpris{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.lpris div{border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:24px}.lpris b{display:block;font-size:26px;margin:8px 0}.lpris span{opacity:.75;font-size:15px}
.faq details{border-bottom:1px solid #ddd8cc;padding:18px 0}.faq summary{font-weight:700;font-size:19px;cursor:pointer}.faq p{color:#4a524e;line-height:1.6;max-width:44em}
.lother{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.lother a{border:1px solid currentColor;border-radius:99px;padding:8px 16px;text-decoration:none;color:inherit;opacity:.8}
@media(max-width:900px){.why,.lpris{grid-template-columns:1fr}.ltpl{grid-template-columns:1fr 1fr}.lhero{padding-top:120px}}
</style>'''

EXTRA_FAQ = [
 ('Ejer vi selv hjemmesiden?', 'Ja, når den er betalt. Det samme gælder domæne, profiler og billeder. I beholder det, I har betalt for.'),
 ('Hvor hurtigt er siden klar?', 'Cirka 14 dage, når vi har jeres tekster, billeder og godkendelser.'),
 ('Er der binding?', 'Månedspakkerne har 12 måneders binding. Efter bindingen kan I opsige med én måneds varsel. En hjemmeside som engangskøb har ingen binding. Løbende ydelser som drift og sociale medier kan opsiges med 1 måned.'),
 ('Er priserne med moms?', 'Nej. Alle priser på wasla.dk er ekskl. moms.'),
 ('Hvad hvis vi allerede har en hjemmeside?', 'Så kigger vi på den sammen. Vi kan rette, flytte og passe den. Drift fra 245 kr. om måneden.'),
]
TPL_BRANCH = {}
for _b, _ids in {'hjemmeside-til-frisoer/': 'frisor skonhed sauna smykker parfume',
                 'hjemmeside-til-restaurant/': 'restaurant pizza burger taco konditori kaffe julelatte gourmet jul sodavand',
                 'hjemmeside-til-butik/': 'mode sneaker hifi mobler ur cykel bil vaskeri skraedder',
                 'hjemmeside-til-ejendomsmaegler/': 'husmodel nybyggeri',
                 'hjemmeside-til-koereskole/': 'koreskole kursus dyk fodbold'}.items():
    for _i in _ids.split(): TPL_BRANCH[_i] = _b
def read_also(p):
    links = []
    kind = p.get('kind', 'city')
    if kind == 'city':
        for i in p['tpl']:
            b = TPL_BRANCH.get(i)
            if b and b not in [l[0] for l in links]:
                links.append((b, next(o['link'] for o in P if o.get('path') == b)))
        links += [('hvad-koster-en-hjemmeside/', 'Hvad koster en hjemmeside?'), ('case-sikkertrafikant/', 'Case: SikkerTrafikant')]
    elif kind == 'branch':
        links += [(f"webdesigner-{o['slug']}/", f"Webdesigner i {o['kort']}") for o in P if 'path' not in o]
        if p['path'] == 'hjemmeside-til-ejendomsmaegler/': links.append(('cases/maegler.html', 'Case: boliger i 3D'))
        links += [('case-sikkertrafikant/', 'Case: SikkerTrafikant'), ('hvad-koster-en-hjemmeside/', 'Hvad koster en hjemmeside?')]
    else:
        links += [(o['path'], o['link']) for o in P if o.get('kind') == 'branch'] + [('webdesigner-lyngby/', 'Webdesigner i Lyngby')]
        links = [l for l in links if l[0] != p.get('path')]
    if not links: return ''
    a = ''.join(f'<a href="/{h}">{E(t)}</a>' for h, t in links)
    return f'<section class="sec"><div class="wrap"><p class="kick">Læs også</p><div class="lother also">{a}</div></div></section>'

def page(p):
    url = 'https://wasla.dk/' + (p['path'] if 'path' in p else f"webdesigner-{p['slug']}/")
    tpls = ''.join(
        f'<a class="tc" href="/skabeloner/{i}.html" style="color:inherit"><div class="tci"><img src="{img(by[i]["photos"][0],600)}" alt="{E(by[i]["kind"])}" loading="lazy" width="600" height="750"></div>'
        f'<i>{MODE[by[i]["mode"]]}</i><b style="font-family:\'{S[i][1]}\'">{E(by[i]["name"])}</b><span>{E(by[i]["kind"])}</span></a>' for i in p['tpl'])
    why = ''.join(f'<div><h3>{E(a)}</h3><p>{E(b)}</p></div>' for a, b in p['why'])
    faqs = list(p['faq'])
    for q, a in EXTRA_FAQ:
        if len(faqs) >= 5: break
        if all(q.lower() != x[0].lower() and not (('binding' in q.lower()) and ('binding' in x[0].lower())) and not (('ejer' in q.lower()) and ('ejer' in x[0].lower())) and not (('klar' in q.lower()) and ('klar' in x[0].lower())) for x in faqs):
            faqs.append((q, a))
    p['faq'] = faqs
    def ed(a): return ''
    faq = ''.join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p>{ed(a)}</details>' for q, a in faqs)
    other = ''.join(f'<a href="/webdesigner-{o["slug"]}/">Webdesigner i {E(o["kort"])}</a>' for o in P if o is not p and 'path' not in o) + ''.join(f'<a href="/{o["path"]}">{E(o["link"])}</a>' for o in P if o is not p and 'path' in o and 'link' in o)
    kind = p.get('kind', 'city')
    if kind == 'city':
        main = dict(ORG); main.update({"@id": url + "#wasla", "url": url, "areaServed": {"@type": "City", "name": p['by']},
                     "description": f"Hjemmesider, Google-profil og sociale medier til virksomheder i {p['by']}.", "parentOrganization": {"@id": ORG_ID}})
    elif kind == 'branch':
        main = service(p['link'], p['desc'], p.get('price'), None, "DK", url)
        if not p.get('price'): main["offers"] = {"@type": "Offer", "priceCurrency": "DKK", "description": "Pris efter aftale"}
    else:
        main = {"@context": "https://schema.org", "@type": "Article", "headline": re.sub('<[^>]+>', '', p['h1']), "description": p['desc'], "url": url,
                "inLanguage": "da", "author": {"@type": "Person", "name": "Ali"}, "publisher": {"@id": ORG_ID}, "dateModified": "2026-12-17"}
    ld = [main, {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p['faq']]}]
    also = read_also(p)
    title = p.get('title', f"Webdesigner i {p['kort']} – hjemmeside, Google og SoMe | Wasla")
    desc = p.get('desc', f"Hjemmeside, Google-profil og sociale medier til virksomheder i {p['by']}. Faste priser, siden bliver jeres, og Ali svarer selv. Ring 60 48 44 70.")
    return f'''<!doctype html>
<html lang="da">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}"><meta property="og:type" content="website"><meta property="og:image" content="https://wasla.dk/og-wasla.jpg"><meta property="og:locale" content="da_DK">
<meta name="theme-color" content="#0e1311">
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700;800&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
{fonts}
<link rel="stylesheet" href="/w.css?v=10">
{CSS}
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<header class="top"><div class="wrap">
<a class="logo" href="/" aria-label="Wasla forside"><svg width="34" height="22" viewBox="0 0 34 22" aria-hidden="true"><path d="M5 16 C 11 2, 23 2, 29 16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="5" cy="16" r="4.5" fill="currentColor"/><circle cx="29" cy="16" r="4.5" fill="var(--mint)"/></svg>Wasla</a>
<nav class="menu" aria-label="Menu"><a href="/#arbejde">Eksempler</a><a href="/#cases">Cases</a><a href="/#ydelser">Ydelser</a><a href="/#priser">Priser</a><a href="/#om">Om Ali</a></nav>
<a class="pill" href="#kontakt">Book en snak</a>
</div></header>
<main>
<section class="lhero"><div class="wrap">
<p class="kick">{E(p.get('kick', 'Webdesigner i ' + p['by']))}</p>
<h1>{p['h1']}</h1>
<p class="lead">{E(p['lead'])}</p>
<div class="lbtns"><a class="btn" href="tel:+4560484470">Ring 60 48 44 70</a><a class="btn ghost" href="#eksempler">Se eksempler</a></div>
</div></section>

<section class="sec"><div class="wrap shead"><p class="kick">Hvorfor Wasla</p><h2>{p.get('whyh', 'Lokalt, personligt<br><em>og med faste priser.</em>')}</h2></div>
<div class="wrap why">{why}</div></section>
{p.get('extra', '')}

<section class="sec" id="eksempler"><div class="wrap shead"><p class="kick">Eksempler</p><h2>Skabeloner, der passer<br><em>{E(p.get('til', 'til ' + p['kort']))}.</em></h2><p class="mut">Klik og prøv dem på mobilen. Alle 32 skabeloner ligger på <a href="/skabeloner.html">wasla.dk/skabeloner</a>.</p></div>
<div class="wrap ltpl">{tpls}</div></section>

<section class="sec dark"><div class="wrap shead"><p class="kick">Priser</p><h2>Prisen står her.<br><em>Ekskl. moms.</em></h2></div>
<div class="wrap lpris">
{p.get('pris0', '')}<div><span>Hjemmeside</span><b>fra 9.495 kr.</b><span>engang · drift fra 245 kr./md.</span></div>
<div><span>Synlig på Google</span><b>1.795 kr./md.</b><span>profil, anmeldelser og NFC-skilt</span></div>
<div><span>Alt-i-én</span><b>3.495 kr./md.</b><span>ny side, fotodag og 1 opslag om ugen</span></div>
{'' if p.get('pris0') else '<div><span>Sociale medier</span><b>fra 795 kr./md.</b><span>3 opslag og 3 stories om ugen</span></div>'}
</div>
<div class="wrap"><p class="mut" style="margin-top:20px">Månedspakkerne har 12 måneders binding. Efter bindingen kan I opsige med én måneds varsel. Se alle pakker på <a href="/#priser">forsiden</a>.</p></div></section>

<section class="sec"><div class="wrap shead"><p class="kick">Spørgsmål</p><h2>Det bliver vi<br><em>tit spurgt om.</em></h2></div>
<div class="wrap faq">{faq}</div></section>

{also}
<section class="sec dark" id="kontakt">
<div class="wrap action">
<div><p class="kick">Kontakt</p><h2 class="huge">Lad os tage<br><em>en snak.</em></h2><p class="mut">Skriv, hvad du gerne vil have hjælp til. Ali svarer typisk inden for én hverdag.</p>
<div class="clinks"><a href="tel:+4560484470">Ring 60 48 44 70</a><a href="https://wa.me/4560484470" target="_blank" rel="noopener">Skriv på WhatsApp</a></div></div>
<div class="card"><form id="cf"><label for="n">Navn</label><input id="n" required autocomplete="name"><label for="t">Telefon</label><input id="t" type="tel" required autocomplete="tel"><label for="b">Hvad vil du have hjælp til?</label><textarea id="b" rows="4"></textarea><button class="btn" type="submit">Send</button></form>
<div class="done" id="ok" role="status"></div><p class="sm mut">Jeg bruger kun dine oplysninger til at kontakte dig. Læs <a href="/privatliv.html">privatlivspolitikken</a>.</p></div>
</div>
</section>
</main>
<footer class="foot dark"><div class="wrap">
<div class="fcols"><div><b>Wasla</b><span class="mut">Wasla er arabisk og betyder forbindelse.</span></div><div><b>Kontakt</b><a href="tel:+4560484470">60 48 44 70</a><a href="https://wa.me/4560484470" target="_blank" rel="noopener">WhatsApp</a></div><div><b>Mere</b><a href="/">Forsiden</a><a href="/skabeloner.html">Alle skabeloner</a><a href="/handelsbetingelser.html">Handelsbetingelser</a><a href="/privatliv.html">Privatlivspolitik</a></div></div>
<div class="lother">{other}</div>
<p class="fine">© 2026 Wasla · wasla.dk · Fotos i eksemplerne er fra Pexels.</p>
</div></footer>

<script src="/wchat.js" defer></script>
</body>
</html>
'''

for p in P:
    d = os.path.join(ROOT, (p['path'] if 'path' in p else f"webdesigner-{p['slug']}/").rstrip('/'))
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w').write(page(p))
print('ok', len(P))
