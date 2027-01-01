# wasla.dk

Statisk side på GitHub Pages. Alle nøgler og id'er står ét sted: **`config.js`** i roden.

```js
window.WASLA_CONFIG = {
  LEAD_ENDPOINT: '',  // modtager af kontaktformular, chat-booking og chat-samtaler
  GA_ID: '',          // Google Analytics 4 måle-id, fx 'G-ABC123XYZ'
  PSI_KEY: ''         // Google PageSpeed Insights API-nøgle til "Tjek min side"
};
```

Ret filen direkte på GitHub (blyanten), tryk "Commit changes", og siden er opdateret efter ca. 1 minut.
Når du har ændret `config.js`, så hæv `config` i `V` i `tools/faner/byg.py`, og kør den, så browsere henter den nye fil.

---

## 1. Leads ét sted (LEAD_ENDPOINT)

Kontaktformularen og chatten sender til samme modtager. Felterne er:
`type` (kontakt, booking eller chat), `navn`, `telefon`, `besked`, `booking`, `virksomhed`, `samtale`, `side`, `tidspunkt`, `sprog`.

"Tak, beskeden er modtaget" vises **kun**, når modtageren svarer OK. Ved fejl ser kunden en dansk fejlbesked med WhatsApp-link og telefonnummer.
Så længe `LEAD_ENDPOINT` er tom, sendes til den gamle Google Form, og kunden får at vide, at vi ikke kan bekræfte modtagelsen.

Chat-samtaler sendes, når kunden lukker chatten, efter 2 minutter uden ny besked, eller når siden lukkes.

> **Status (17. dec. 2026):** Valg A er sat op og testet. Projektet hedder **Wasla lead-modtager** og ligger på aliabdulmawla1993@gmail.com. Henvendelser lander i regnearket **Wasla henvendelser** og som mail til samme adresse. Alle felter gemmes som tekst, så telefonnumre ikke ændres. Retter du i scriptet: *Implementer → Administrer implementeringer → blyant → Version: Ny version → Implementer*, så adressen forbliver den samme.

### Valg A: Google Apps Script (gratis, lander i et Google Sheet og en mail til dig)

1. Opret et nyt Google Sheet, fx "Wasla leads". Skriv i række 1: `tidspunkt, type, navn, telefon, besked, booking, virksomhed, side, sprog, samtale`.
2. Menu **Udvidelser → Apps Script**. Slet det, der står, og indsæt:

```js
const MAIL = 'aliabdulmawla1993@gmail.com';
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const sh = SpreadsheetApp.getActive().getSheets()[0];
    sh.appendRow([d.tidspunkt, d.type, d.navn, d.telefon, d.besked, d.booking, d.virksomhed, d.side, d.sprog, d.samtale]);
    const emne = d.type === 'booking' ? 'Ny mødebooking: ' + d.booking : d.type === 'chat' ? 'Ny chat på wasla.dk' : 'Ny henvendelse fra ' + d.navn;
    MailApp.sendEmail(MAIL, emne, Object.keys(d).map(k => k + ': ' + d[k]).join('\n'));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, fejl: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. **Implementer → Ny implementering → Type: Webapp**. "Udfør som": *Mig*. "Hvem har adgang": *Alle*. Tryk Implementer, og godkend adgang.
4. Kopiér webapp-adressen (slutter på `/exec`) ind i `LEAD_ENDPOINT` i `config.js`.
5. Test: send formularen på wasla.dk. Der skal komme en række i arket og en mail.

### Valg B: Formspree

1. Opret en konto på formspree.io, og lav en ny form med din mail som modtager.
2. Kopiér adressen `https://formspree.io/f/XXXXXXX` ind i `LEAD_ENDPOINT`.
3. Under formens indstillinger: tilføj `wasla.dk` som tilladt domæne. Gratisplanen har et loft over antal beskeder pr. måned.

---

## 2. Google Analytics 4 og samtykke (GA_ID)

1. Gå til analytics.google.com → **Administrator → Opret → Ejendom**. Navn: Wasla, land Danmark, valuta DKK.
2. Vælg **Web**, skriv `https://wasla.dk`, og opret datastrømmen.
3. Kopiér **Måle-id** (starter med `G-`) ind i `GA_ID` i `config.js`.

Når `GA_ID` er udfyldt, vises en dansk samtykke-boks. GA4 indlæses **kun**, hvis besøgende trykker "Ja tak". Valget gemmes i browseren.

Events, der sendes:

| Event | Hvornår |
|---|---|
| `click_tel` | klik på et telefonnummer (header, bundbjælke, tekst) |
| `click_whatsapp` | klik på et wa.me-link |
| `generate_lead` | kontaktformularen er modtaget (kun ved bekræftet svar) |
| `chat_open` | chatten åbnes |
| `booking_complete` | mødebooking i chatten er sendt |

Markér `generate_lead` og `booking_complete` som **nøglebegivenheder** i GA4 (Administrator → Begivenheder).

## 3. Google Search Console

1. Gå til search.google.com/search-console, og tilføj ejendommen `wasla.dk` som **Domæne**.
2. Google viser en TXT-post. Læg den ind i DNS hos One.com (Avanceret DNS → TXT), og tryk Bekræft. Det kan tage op til et døgn.
3. Vælg **Sitemaps**, skriv `sitemap.xml`, og tryk Send.
4. Kig under **Forbedringer** efter fejl i FAQ og structured data efter et par dage.

## 4. "Tjek min side" (PSI_KEY)

Uden nøgle bruger målingen Googles fælles kvote og fejler ofte med 429. Så vises en besked med et link til pagespeed.web.dev.

1. Gå til console.cloud.google.com, opret et projekt "Wasla".
2. **API'er og tjenester → Bibliotek**: søg "PageSpeed Insights API", og tryk Aktivér.
3. **Loginoplysninger → Opret loginoplysninger → API-nøgle**.
4. Tryk på nøglen og begræns den:
   - Programbegrænsninger: **Websites**, tilføj `https://wasla.dk/*` og `https://www.wasla.dk/*`.
   - API-begrænsninger: kun **PageSpeed Insights API**.
5. Kopiér nøglen ind i `PSI_KEY`.

---

## Siderne og fanerne (tools/faner, 1.1.2027)

Siden har faner øverst og en side til hver ydelse, på dansk, engelsk og arabisk. Ret i kilden, og kør `python3 tools/faner/byg.py`. Se `git diff`, før noget lægges ud.

| Det vil du rette | Her står det |
|---|---|
| Fanerne, menuen, sidefoden, sidernes adresser, ydelsernes navne og priser, årstallet | `tools/faner/menu.py` |
| Teksten på en side og de korte afsnit på forsiden | `tools/faner/da.py`, `en.py` og `ar.py` |
| Afsnit, som flere sider deler (Sådan foregår det, pakkerne, gratis tjek) | `tools/faner/dele/<sprog>/` |
| De 33 eksempler og sammenligningen af pakkerne | `tools/faner/eksempler.json` og `pakker.json` |
| Udseendet | `faner.css` (faner og sidefod), `side.css` (siderne), `w.css` (forsiden) |

- `byg.py` skriver ydelsessiderne, sætter samme menu og sidefod på de sider, der er skrevet i hånden (brancher, byer, guider, vilkår og de tre forsider), fylder forsidens afsnit mellem `<!-- faner:… -->`, opdaterer `sitemap.xml` og kører `tools/cases/byg.py`.
- `python3 tools/faner/byg.py --tjek` skriver intet, men siger til, hvis noget er forældet, et link eller et anker mangler, eller en titel eller beskrivelse er for lang til Google.
- Ny side: giv den en adresse på alle tre sprog i `S` og et navn i `N` (menu.py), sæt den i en fane i `FANER`, og skriv teksten i `da.py`, `en.py` og `ar.py`. Findes en side kun på dansk, så skriv den i `KUN_DANSK`. Ligger alle tre sprog i samme fil som på `/qr-menu/`, så skriv den i `TRE_I_EN`, og lad sidens egen kode vise den rigtige menu og sidefod (se de første linjer i `qr-menu/side.js`).
- Hver side skal kunne noget, de andre ikke kan: sit eget søgeord i titel og overskrift, egne svar og et eksempel. Lav ikke to sider om det samme.
- Rettes en css- eller js-fil, så hæv dens nummer i `V` i `byg.py`.
- Gamle links til forsiden, fx `/#priser`, sendes videre af linjen øverst i de tre forsider. Lad den stå.
- Brancher, byer og guider rettes direkte i deres egen `index.html`. Skabelonerne har deres egne værktøjer, se længere nede.
- Kør ikke `tools/ro/home.py`, `i18n_build.py`, `local.py` eller `build.py`. De laver de gamle udgaver af siderne.

`tools/post.py` sætter favicon, `config.js`, `site.js` og `leads.js` på en helt ny side, der er skrevet i hånden.

## Til redaktøren

**Tekster:** Skriv kun det, vi kan dokumentere. Ejerskab: "Det er jeres, når det er betalt. I beholder det, I har betalt for." "Cirka 14 dage" har altid forbeholdet "når vi har jeres tekster, billeder og godkendelser". Lov ikke et bestemt antal kunder eller en bestemt placering på Google. Vi svarer på dansk, arabisk og engelsk; prissiden kan også læses på kurdisk og tyrkisk. SikkerTrafikant omtales som Alis egen køreskole. Bogføring: "Ali gennemgår selv hver post". Foto: "vi tager billeder". Google Analytics starter først efter ja.

Svarene på spørgsmål ligger i `tools/faner/da.py`, `en.py` og `ar.py`. På brancher, byer, guider og `some.html` står de i selve siden, både i teksten og i data til Google: ret begge steder.

## Status (17. dec. 2026)
- GA4: konto "Wasla", ejendom wasla.dk, måle-id G-5QNCRP7KCQ (aliabdulmawla1993@gmail.com). Testet live: kun efter "Ja tak".
- Search Console: https://wasla.dk/ verificeret med google5b2a791a93759f8d.html (slet ikke filen). sitemap.xml indsendt, 62 sider.
- PSI_KEY: Google Cloud-projekt "wasla-hjemmeside", nøgle kun til PageSpeed API og wasla.dk/*. "Tjek min side" testet live.

## Små bevægelser (mikro.js)

Alle sider og skabeloner bruger `mikro.js`. Nye skabeloner skal have linjen før `</body>` med deres egen stil, så de ikke ligner hinanden:

`<script src="/mikro.js?v=1" data-m="fill" defer></script>`

Stilarter til knapper: `relay`, `roll`, `fill`, `trace`, `tilt`, `brackets`. Pen-understregning, plus til kryds, hop ved valg, markørring og "Sendt" er altid med. `mkSent(knap)` må kun kaldes, når noget faktisk er sendt.

## De to lydstudier

`skabeloner/studie.html` (Studio Nord, pult) og `skabeloner/studie-2.html` (Halvtone, ét signal ad gangen) er rettet i hånden og må ikke bygges af `tools/`. De deler `skabeloner/studie/`: `motor.js` (lydmotor og eksport), `lyd-worklet.js` (kompressor, limiter, loudness), `flader.js` (betjening) og `sange.js` (demosange). De bruger med vilje ikke `mikro.js`, fordi ringen om markøren generer, når man drejer på knapper.
## Hastighed

- Skabelonerne henter én CSS-fil (`skab.css`) og én JS-fil (`skab.js`). Ret i kildefilerne (`ro`, `th`, `deep`, `fx`, `fx3`, `fxamb`, `fxpx`, `mikro`), og kør derefter `npm i --no-save esbuild && node tools/hurtig/byg.mjs`. Ellers ses ændringen ikke.
- Skrifttyper ligger i `/fonts` og 3D-biblioteket i `/lib`. Brug ikke Google Fonts, cdnjs eller jsdelivr i skabeloner og cases.
- `lib/tempo.js` sænker opløsningen, hvis en 3D-side hakker, og halverer tempoet, når kunden ikke rører noget.
- `lib/skarp.js` styrer skarpheden i tøjbutikken, legetøjsbutikken og ferievillaen. Sluk aldrig lamper for at spare: det ændrer udseendet, mens kunden går rundt. Målingen starter først, når alt er hentet, og opløsningen sænkes kun, hvis det hjælper.
- 3D-modeller: højst ca. 18.000 trekanter, farvebillede 1024 px, øvrige 512 px, meshopt-pakket. Tøjbutikken åbner, når rummet er klar, og henter varerne bagefter.

## Farver og egne temaer (23.12.2026)
- Wasla: kobolt `#1b36c8`, abrikos `#ffb07c`, lys baggrund `#eef2fa`, blæk `#131b4a`. Kontaktsektionen er abrikos. Ingen kursiv serif, ingen lysende pletter.
- Skabeloner: hver side har `<body data-s="navn">` og sin egen verden i `egen.css`. Efter rettelser: `npm i --no-save esbuild && node tools/hurtig/byg.mjs`.
- Lydstudierne: `skabeloner/studie/auto.js` skriver sangen (`Auto.producer`), mixer (`Auto.mix`) og masterer (`Auto.master`) ud fra målinger og faste regler. Alt kan fortrydes.
- Studio Nord har kontakten Automatisk/Manuelt, og hvert spor kan stå på Auto eller Selv. Knapper, der er rørt med hånden, bliver aldrig ændret af automatikken.
- `skabeloner/studie/stemme.js` er teknikeren til stemmen: støj, jævnt niveau, s-lyde, tone, dublering, harmoni. Kører i en baggrundstråd. Originalen gemmes.

### Chatten i Studio Nord (`skabeloner/studie/spar.js`)
Regler, ingen tjeneste og ingen løbende udgift. `Spar.forstå(tekst)` giver handlinger, `Spar.gør(handling)` udfører dem og fortæller hvad der blev ændret. Kan den ikke noget, siger den det (`type:'nej'`). Ny sætning, den misforstår: ret ordlisterne øverst, og kør de gamle prøvesætninger igen, så intet andet går i stykker.

## Skobutikken og tøjstativet (24. dec. 2026)

- `cases/sneaker-3d.html` + `.js` ("Trin"): skoens farver ligger i `PRE` (overdel, stropper, striber, sål, snørebånd, hælkappe). `media/sko/zone-a.webp` og `zone-b.webp` fortæller, hvilken del af skoen et punkt hører til. Skoen er ændret fra Khronos/Shopify-modellen (CC BY 4.0), uden logo.
- `cases/stativ-3d.html` + `.js` ("Bøjle"): varerne ligger i `V`. `arm` drejer ærmerne ned, så en jakke i T-stilling hænger rigtigt på bøjlen. `media/toej/t-*.webp` og `saet-*.webp` er færdige billeder af varerne.
- Begge kan åbnes med kundens navn: `#n=Navn&l=en`.

## Byggeri i 3D (23.12.2026)
- De to sider skal føles som én: `byggeri-valg.js` er den fælles bygningsvælger øverst i panelet, og fanerne har samme navne og rækkefølge begge steder. `byggeri-3d.html` er indgangen. Valgt bygning, fane og sprog står i adressen (`#b=hotel&v=lag&l=da`, `#fil=1` for egen fil).
- `cases/byggeri-3d.html` er Mågekaj (tidsplan, sol, kollisioner). `cases/byggeri-fil.html` åbner kundens egen IFC-fil og har seks eksempler. De deler `byggeri-regn.js` (kollisioner, snit, mængder), `byggeri-plan.js` (2D) og `byggeri-gem.js` (skriver IFC4).
- IFC læses i en baggrundstråd (`byggeri-ifc.js`) med `lib/ifc81.*`. Filen forlader aldrig kundens browser; det står på siden, så det skal blive ved med at passe. Biblioteket hentes først, når en fil åbnes (ca. 1 MB). Licensen ligger i `lib/ifc81-licens.txt`.
- Fremviseren har otte visninger: Bygning, Tidsplan, Lag, Etager (også løft og 2D), Ledninger (gennemlyst), Kollisioner, Sol og Snit. Tidsplanens rækkefølge regnes ud fra etagerne og er et eksempel. Grund, vej og træer (`anlaeg`) vises kun ved eksemplerne, ikke ved kundens egen fil.
- "Byg fra bunden" og "Rediger": `byggeri-tegn.js` er tegnebordet (2D, mus og finger, fanger hjørner, tegning lagt under fra billede, PDF eller DXF), `byggeri-egen.js` laver tegningen om til bygningsdele (gulv og tag følger ydervæggene, trapper skærer hul i dækket). Den bruger samme model som eksemplerne, så tidsplan, lag, kollisioner, sol, snit, Excel og IFC virker på alt, brugeren tegner. Arbejdet gemmes i brugerens browser (`wasla-byg-*`) og sendes ingen steder hen. `lib/pdf410*.js` hentes først, når en PDF åbnes.
- Test: gem et eksempel som IFC, og åbn det igen. Antal dele og kollisioner skal være ens (Mågekaj: 100 kollisioner).

## Undersider til skabelonerne (tools/sider)

30 skabeloner har hver tre undersider (`skabeloner/<navn>-<side>.html`): ydelser, noget særligt for branchen med prisberegner, og kontakt. Teksterne står i `tools/sider/indhold1.py` og `indhold2.py`. Stil og prisberegner ligger i `under.css` og `under.js`.
Efter rettelser, også i en skabelons menu, hoved eller fod: `python3 tools/sider/byg.py && npm i --no-save esbuild && node tools/hurtig/byg.mjs`. Det kan køres igen og igen og rører ikke resten af skabelonen. Undersiderne er `noindex`, fordi virksomhederne er opfundne.

## Cases: ét sted at rette (tools/cases, 28.12.2026)

Alle kort står i `tools/cases/kort.json`: billede, link, mærkat, titel og tekst på dansk, engelsk og arabisk. Derfra bygges både kortene på de tre forsider og siderne med alle cases (`/cases/`, `/en/cases/`, `/ar/cases/`).

- Efter rettelser: `python3 tools/cases/byg.py`. `--tjek` skriver intet, men siger til, hvis noget er forældet, eller et link eller billede mangler.
- `forside` er kortene på forsiden. Hold det på fem: det første er stort, og de fire andre fylder rækkerne ud. De andre cases ligger på `/cases/`.
- Ret ikke i kortene mellem de to mærker på forsiderne eller i `cases/index.html`: de bliver skrevet over. Top og sidefod på `/cases/` kommer fra `tools/faner/menu.py` og kontakten fra forsiden.
- En ny case skal stå i `kort` og i netop én gruppe.
- `udsnit` på et kort styrer, hvad der ses, når `/cases/` beskærer billedet (`object-position`).
- Rigtige forretninger får deres egen side på tre sprog, `/cases/<navn>/`. Tekster, billeder og kundens farver står i `tools/cases/kunder.json`, og udseendet i `cases/kunde.css` (hæv `KCSS` i `byg.py`, når den ændres). Vis kun en forretning, når ejeren har sagt ja.
- `link` i `kunder.json` er kundens egen adresse. Er den tom, er der ingen knap til kundens side, sætningen i `udenlink` står nederst, og siden er `noindex`, så Wasla ikke ligger foran kunden selv i Google. Sæt adressen ind, når kundens eget domæne virker, kør `byg.py`, og føj de tre sider til `sitemap.xml`.
- "Alle cases" på en demo peger på `/cases/`. Det samme gør fanen Cases.

## Øriget og Første uge i Danmark (cases/oeriget/ og cases/foerste-uge/)

`cases/oeriget/{oe,verden,eng,puslespil,stemme}` og `cases/foerste-uge/` bliver bygget og må ikke rettes i hånden her. Caseteksterne ligger i `cases/oeriget/index.html` (dansk) og `ord.js` (engelsk og arabisk).

- Alt kører i den besøgendes browser: ingen server og ingen login. Børnene er opdigtede, og fremskridt gemmes kun på enheden. Børn bruger siderne, så `site.js` og `config.js` må ikke sættes ind her: ingen statistik og ingen cookies.
- Direkte links: `cases/oeriget/verden/?barn=alma`, `oe/?barn=nora`, `eng/?barn=ella`, `puslespil/`. Casen kan åbnes med `?l=en` og `?l=ar`, sprogsiden med `?sprog=da`, `en` og `ar`.
- Stemmen er lavet på computer og ligger som færdige lydfiler. Mangler en sætning, læser enhedens egen danske stemme den op.

## Bookingdemoen (cases/booking.html og cases/booking/)

Siden og filerne er bygget fra bookingsystemets egen private kode (`node demo/case/build.mjs`) og må ikke rettes i hånden her. Motoren (`worker.js` og `*.gz`) bygges med `node demo/build.mjs --motor`: databasen er gjort færdig på forhånd, så den åbner på omkring et sekund, og filerne gemmes i browseren. Alt kører i den besøgendes browser med opdigtede virksomheder: ingen server, ingen mails og ingen betaling. Kortene på forsiderne (da, en, ar) er rettet direkte i HTML-filerne.

## Dukkehuset: tårnet Vesterlys (cases/bolig-3d.html, 28.12.2026)

Én visning i tre trin: tårnet, en etage med låget af, og boligen i øjenhøjde. 14 etager med tre lejligheder (tv, mf, th) og en penthouse øverst. Navn, priser og status er opdigtet, og det står på siden.

- `cases/bolig-3d-ord.js`: alle tekster (da, en, ar) og boligerne. Status ligger i `ST`: én linje pr. etage oppefra (14 til 1), ét bogstav pr. lejlighed i rækkefølgen tv, mf, th. `l` = ledig, `r` = reserveret, `s` = solgt. Pris og areal regnes ud lige under.
- `cases/bolig-3d.js`: kamera, gang, knapper, liste, plan, booking og links. `cases/bolig-3d-model.js`: henter modellerne og laver materialerne. `cases/bolig-3d-verden.js`: himmel, hav, havn, by og selve tårnet.
- Links kan pege på en etage, en bolig eller et rum: `#e=9`, `#b=9-tv`, `#b=9-tv&r=stue`, `#b=ph&r=spis&t=2`. `t` er tidspunktet (0 dag, 1 solnedgang, 2 aften), `l` sproget og `n` kundens eget projektnavn: `#n=Havnetårnet&l=en`.
- Lyset er regnet ud på forhånd i tre lag (himmel, sol, lamper) og blandes på siden. Derfor kan tidspunktet ændres uden ventetid, også på mobilen. Rum og møbler er tegnet i kode i `tools/taarn` (`plan_e.py` er etagen, `plan_p.py` penthousen, `moebler.py` møblerne). Byg igen med `tools/taarn/byg.sh`, og hæv `V` i `bolig-3d-model.js`.
- `gangtjek.py` stopper ikke bygningen, men viser, om man kan gå til alle rum. Ret døre eller møbler, hvis et rum står som SPÆRRET.
- De små billeder i `media/taarn/r/` (vises, når musen holdes over et rum) er taget fra visningen selv.

## Ferievillaen: villaerne tæt på (cases/ferie-3d.html, 29.12.2026)

- `cases/ferie-3d.js` tegner øen, havet og tolv enkle villaer. Vælger man en villa, henter `cases/ferie-villa.js` den fine udgave af netop den slags (`s` strand, `l` lagune, `h` hav med pool) og sætter den ind samme sted. Kan den ikke hentes, bliver den enkle stående, og siden virker som før.
- Lyset er regnet ud på forhånd i fire lag (himmel, dagsol, lamper, aftensol). Tallene for dag, solnedgang og nat står i `MODE` i `ferie-3d.js`: `vs`, `va`, `vb` og `vl` er lagenes farver, `lu` er, hvor meget lyset løftes, når man står indenfor.
- Solen drejer med den villa, man vælger, så aftensolen altid går ned foran terrassen.
- Villaerne er tegnet i kode i `tools/ferie/plan_v.py` med møblerne fra `tools/taarn`. Byg igen med `tools/ferie/byg.sh`, og hæv `V` i `ferie-villa.js`.
- Strandvillaerne står på plant sand (`H` i `ferie-3d.js`). Flyttes en villa, så se efter, at bakken ikke går op gennem gulvet.

## Tøjbutikken: rummet (cases/butik-3d.html, 29.12.2026)

- Vægge, gulv, tæpper, rør og lamper ligger i `media/butik/rum.*` med lyset regnet ud på forhånd. Varer og møbler er færdige modeller og får lys på siden, men deres skygger ligger i rummet. Til de er hængt op, vises lyset fra det tomme rum (`rum0-l?.webp`), og derefter falder skyggerne på plads (`skyggeTrin`).
- Farverne bag varerne, tæpperne og væggen med sko står øverst i `tools/butik/plan_b.py`. Flyttes en vare, så kør `dump.mjs` først, og byg igen med `tools/butik/byg.sh`.
- Lysskiltet tegnes af `SIGN.tegn(navn)`, både til "Kælderen" og til det navn, man selv skriver under Jeres varer.
- Kan rummet ikke hentes, bygger `enkeltRum()` et enkelt rum, så butikken stadig virker.

## QR-menuen (menu/, qr-menu/ og lib/qr.js, 28.12.2026)

Koden på bordet, menuen bag den og en side, hvor ejeren selv laver sit skilt. Figuren hedder Kurt: de tre store firkanter i koden er hans øjne.

- `/menu/` er det, gæsten ser. Links: `/menu/#n=Café Sol&t=kaffe&b=7&l=en`. `n` er stedets navn, `t` typen (`sahten`, `forno`, `kaffe`), `b` bordet og `l` sproget (`da`, `en`, `ar`). Uden `l` følger siden telefonens sprog. Intet sendes nogen steder hen: listen til tjeneren bliver på gæstens telefon. Siden er `noindex`, fordi stederne er opdigtede.
- `menu/retter.js` har retter, priser og indhold på tre sprog. Én ret er `[id, pris, [indhold], kost, billede, {da, en, ar}]`. Kosten er `'vegansk'`, `'vegetar'`, `'loebe'` (vegetarisk, men med osteløbe) eller tom. Billeder ligger i `media/menu/<id>.webp`.
- Listen til tjeneren er altid på dansk først. Har gæsten valgt noget fra, står det i rødt øverst og ved de retter, der alligevel indeholder det.
- `/qr-menu/` er siden til ejeren (engelsk og arabisk med `?l=en` og `?l=ar`). Den danske tekst står i HTML'en, de to andre sprog i `tekst.js`. `side.js` styrer prøven, prisknapperne og print. `skilt.js` tegner skiltene (`kurt`, `enkel`, `fliser`, `tern`, `markise`) til skærm, billede og papir.
- `lib/qr.js` laver selve koden uden tjenester udefra: `QR.svg(tekst)`, `QR.bedst(tekst)` og `QR.dele(tekst)`. Koden kan kun scannes, når øjnene kigger lige ud, så `QR.liv(el)` lader dem altid falde til ro. Ret ikke i mønsteret uden at scanne resultatet bagefter.
- Pris (28.12.2026): kun QR-menuen 1.995 kr. én gang og derefter 95 kr./md. ekskl. moms, 1 måneds opsigelse. Med: hele menukortet ind (op til 100 retter), dansk, engelsk og arabisk, allergener efter kundens oplysninger, navn og farver, QR-skilte til alle borde og op til 5 rettelser om måneden. Uden for prisen: fotos, andre sprog og en side, hvor ejeren selv retter. QR-menuen er med i en ny hjemmeside. Prisen står på `/qr-menu/`, i `tools/faner/` (`menu.py` og prislisten på de tre sprog), på `/hjemmeside-til-restaurant/`, prislisten i `alt.html` (`EXTRAS` på fem sprog), vilkårene og i chatten (`wchat.js`). Ret alle steder på én gang.
- Til en rigtig kunde: kopiér `menu/` over på kundens side, skriv retterne i `retter.js`, og fjern bjælken og linjerne med "Eksempel". Lad kunden læse allergenerne igennem, før koden kommer på bordet.

## Prøv siden som kunde (tools/test, 29.12.2026)
Køb, booking, beregnere, chat, formularer, cookievalg og alle sider i ni bredder kan prøves på en gang uden at sende noget: se tools/test/README.md. Kør dem efter større rettelser.

- Chatten (`wchat.js`): `OM` har svarene om firmaet, betaling og levering i samme ordlyd som på siderne, og `KB` har ydelserne. Retter du en pris eller et løfte på en side, så ret det også dér. Kør `node tools/test/chat-svar.mjs` (spørgsmål på tre sprog, og at tallene står på siderne), `node tools/test/chat.mjs` (i browseren) og `node tools/test/chat-sendes.mjs` (samtalen kommer frem, når siden lukkes), og tilføj dit eget spørgsmål.
- `site.js` sætter linket "Cookies" og årstallet nederst på alle sider. Skriv dem ikke ind i hånden.
- Lange ord i store overskrifter: sæt `&shy;` der, hvor ordet må deles (Åbnings&shy;tider).
- Skabelonernes store billede øverst: `sizes="100vw"`, når det fylder hele bredden, så det er skarpt på en pc.

## Afprøv i Safari og Firefox (tools/safari, 28.12.2026)
Safaris motor kan køre uden en iPhone: se tools/safari/README.md. Kør `tools/safari/alle.py` før større udgivelser. Alle 174 sider er gennemgået 28.12.2026 uden åbne fejl.

## Boligerne: ét forløb (`cases/maegler.html`)

Mæglersiden viser fem demoer i den rækkefølge, de bruges i et salg, og de linker til hinanden:
1. Før det er bygget: Hus 07 (`byg.html`)
2. Når der skal vælges: tårnet Vesterlys (`bolig-3d.html`). Den gamle etagevælger (`etage.html`) sender videre dertil.
3. Når boligen er til salg: boligfilmen Villa Solhav (`bolig.html`)
4. Før køberen flytter ind: Målfast (`indret-3d.html`)
5. Til hele forretningen: Atrium Bolig (`skabeloner/husmodel.html`)

Skriv ikke antal ("4 demoer") på andre sider. Skriv "Se alle boligdemoer", så teksten ikke bliver forkert næste gang.
Kortbillederne ligger i `media/case/`: `byg-*`, `vesterlys-etage-*`, `vesterlys-stue-*`, `indret-delt-*` (foto og model af samme stue) og `indret-<rum>-700`.
Hus 07 bruger three r128, hvor farver ikke omregnes af sig selv. Brug `LI('#hex')`, ellers bliver alt vasket ud. `HUS07.frem()` springer animationen frem i en test.

## Boligernes egne sider (`/boliger/<id>/`, 30.12.2026)

Atrium Boligs otte opdigtede boliger har hver sin side. Alt kommer fra `boliger/data.js`: tekster, priser, rum, åbninger og møbler i cm.
- Ret i `boliger/data.js`, og kør `node tools/boliger/byg.mjs`. Siderne må ikke rettes i hånden. Scriptet stopper, hvis et billede mangler, eller hvis Vesterlys ikke passer med tårnets egne tal.
- `boliger/plan.js` laver vægge og plantegning, `boliger/bolig-3d.js` er 3D-visningen (oppefra, gå indenfor, flyt møbler, tag, rundvisning, sol, farver og eget møbel med tjek af gulvplads og smalleste dør), og `boliger/side.js` er resten af siden og listen på `skabeloner/husmodel.html`. Møblerne er Målfasts (`cases/indret-ting.js`).
- Nye 3D-billeder: start en server i roden på port 8080, og kør `python3 tools/boliger/billeder.py <id>`. Den skriver også, om der er rum, man ikke kan gå ind i.
- Links: `/boliger/boegevej/#3d=stue` åbner rummet i 3D, `#3d=1.sov1` er 1. sal. Prøv alt med `python3 tools/boliger/proev.py`.
- `/boliger/` uden navn sender stadig videre til mæglersiden.

## Målfast: indretning i 3D (`cases/indret-3d.html`)

Et foto bliver til plantegning og 3D-model med mål. Alt kører i browseren uden tjeneste og uden løbende udgift, og kundens foto forlader ikke enheden.
- `indret-ting.js`: møbler tegnet i kode i cm. Nyt møbel: tilføj det i `TING` og `F`, og giv det navn og søgeord i `indret-ord.js`.
- `indret-ord.js`: tekster (da/en/ar) og `forstaa(tekst)`, som gør en sætning til handlinger. Regler, ingen sprogmodel.
- `indret-3d.js`: rummene ligger i `RUM`. Et foto måles op med bagvæggens fire hjørner (`x0,y0,x1,y1`), punktet hvor gulv- og loftslinjer mødes (`vx,vy`) og kameraets brændvidde i billedpunkter (`f`).
- Rummene `v_tv`, `v_mf`, `v_th`, `v_ph` og `v_sove` er tårnets egne stuer og soveværelse med samme mål og farver. Ændres tårnets plan, skal de rettes her.
- Direkte links: `?b=foto|v_tv|v_mf|v_th|v_ph|v_sove|solhav|hus07|tom` og `?b=etage&id=A32&m2=86&rum=3`. `&l=da|en|ar` vælger sprog, `&i=0` springer åbningen over, og `&fra=9-tv` giver et link tilbage til lejligheden i tårnet.
- Kobles på: tårnet (plantegningen i hver lejlighed), boligfilmen, etagevælgeren, Hus 07, mæglersiden og husmodel.
