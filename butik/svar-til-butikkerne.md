# Svar til skemaerne hos Apple og Google (Mit Nour)

Alt her er tjekket mod appens kode 1.1.2027. Ændrer appen sig, så ret svarene, før en ny udgave bliver sendt.

## Fælles
- Gratis, ingen køb i appen, ingen reklamer, intet login. Alle lande.
- Kategori: Uddannelse. Nr. 2 hos Apple: Bøger.
- Privatlivspolitik: https://mitnour.com/privatliv/ (samme tekst ligger i appen under "Privatliv og kontakt")
- Udgiver: Sikkertrafikant ApS (navn i butikken: Ali Abdul-Mawla). Kontakt: sikkertrafikant@gmail.com og https://mitnour.com/#mening
- Forhandler efter EU's regler (DSA): appen er gratis og uden indtægt, men udgiveren er et firma. Det er udgiveren, der svarer på det.
- Kunstigt lavet indhold: historierne bliver læst op på dansk, engelsk og arabisk af en AI-genereret version af Alis stemme, lavet efter hans egen optagelse og med hans ja. Det står ved hver historie, på filmens første billede og i butiksteksten. Den læser også duaer og hadith op på dansk og engelsk, og fire af duaerne er vers fra Koranen (20:114, 17:24, 2:201 og 3:173). Suraerne, og duaerne og de seks hadith på arabisk, bliver ikke læst op af den. Den korte forklaring før dhikr-spillene gengiver hadith og bliver læst op af den, også på arabisk. To af de arabiske historier har to-tre ord fra Koranen i en replik (historie-ayyub-4 og historie-musa-hav-2).
- De arabiske bogstaver, stavelser, ord og tal bliver sagt af telefonens egen arabiske stemme, til Ali har indtalt dem (242 korte klip i alt). Appen bruger kun stemmer, der ligger på telefonen, så intet bliver sendt. Har telefonen ingen, siger appen det og viser, hvor den kan hentes. Duaer, hadith og ordene i dhikr-spillene er på arabisk kun tekst og har ingen lydknap, til de er indtalt. `byg.mjs` tager kun klip med, der er hans egne.
- Licenser og kilder: egen side i appen (`app/licenser.html`, link nederst på siden om privatliv). Teksterne hentes ved hver bygning.

## Google Play
- **Målgruppe:** 5 år og derunder, 6-8, 9-12, 13-15, 16-17 og 18+. Appen er til hele familien, ikke kun til børn. Derfor må den bede om omtrentlig placering. Den beder aldrig om præcis placering.
- **Datasikkerhed:** Indsamler data: ja. Kun "Beskeder i appen → Andre beskeder": det, man selv skriver under Ris og ros. Frivilligt, bruges til at rette appen, deles ikke, krypteret undervejs, kan slettes på forespørgsel. Placering: bruges kun på telefonen og bliver ikke sendt, så den tæller ikke som indsamlet. Ingen id'er, ingen statistik, ingen reklame-id.
- **Tjeneste i forgrunden, mediePlayback:** "Reads bedtime stories aloud. The user starts a story and may turn off the screen; the voice continues and can be paused from the lock screen. It stops when the story is closed or after 10 minutes on pause." Google beder om et link til en kort video, der viser det.
- **Præcise påmindelser (`SCHEDULE_EXACT_ALARM`, aldrig `USE_EXACT_ALARM`, som kun er til vækkeure og kalendere):** "Reminders for the prayers the user has chosen. A prayer begins at a given minute, so a late reminder is of little use. From Android 14 the user grants this in the phone's settings. Without it the reminders still work, but can be late, and the app says so." Prøvet 1.1.2027: uden tilladelsen kom beskeden mellem 1 og over 12 minutter for sent i simulatoren.
- **Aldersmærke (IARC):** Opslagsværk, nyheder eller undervisning. Nej til vold, skræk, sex, stoffer, spil om penge, chat mellem brugere, deling af placering og køb.
- **Reklamer:** nej. **Nyhedsapp:** nej. **Sundhed:** nej. **Login til anmelder:** ikke nødvendigt.

## Apple
- **Aldersmærke:** nej til alt. Giver 4+. Ikke "Made for Kids": appen er for hele familien, og navn og tekster siger ikke "for børn".
- **Privatliv (mærkat):** "Customer Support", ikke knyttet til personen, ikke til sporing. Kun til at appen virker.
- **Rettigheder til indhold:** ja, appen viser andres indhold, og den må bruge det:

| Indhold | Kilde | Vilkår (læst 31.12.2026) |
|---|---|---|
| Koranens arabiske tekst | Tanzil | Må kopieres og vises, når teksten ikke ændres, og kilden står der |
| Oversættelser med noter (Saheeh International, Junagarhi, Rowwad, Bamoki) og den korte arabiske forklaring (al-Muyassar) | QuranEnc.com | Må hentes og udgives igen: teksten er uændret, udgiver, kilde og versionsnummer står der, noterne er med, nye versioner bliver hentet, og der er ingen reklamer. Der er intet krav om, at det er uden fortjeneste |
| Al-Mukhtasar og as-Saadi (forklaringer) | QuranEnc.com | Må genudgives uændret, når udgiver, kilde og versionsnummer står der |
| Recitation, udtale med latinske bogstaver og engelsk forklaring til versene | | Er IKKE med i første udgave, for tilladelsen kan ikke dokumenteres. King Fahd-komplekset lod før alle bruge sine optagelser i apps, men 31.12.2026 er den side væk, og på den nye står der "snart" ved recitationerne |
| Stemmen, der læser historierne | Lavet efter udgiverens egen optagelse | Motorens licens (Open RAIL-M) tillader det, når det fremgår, at stemmen er kunstig |
| Billeder, film og spil | Tegnet i vores egen kode | Vores egne |
| Ikoner i nour/ikon | Fluent Emoji (Microsoft), ændret | MIT, teksten er i appen |
| Skrifttyper Amiri, Fredoka og Nunito | Google Fonts | SIL OFL 1.1, teksten er i appen |
| three.js og Capacitor, AndroidX | | MIT og Apache 2.0, teksterne er i appen |

- **Kryptering:** nej (kun almindelig https). Står allerede i appen.
- **Noter til anmelderen:**

> Mit Nour is a free app for Muslim families: bedtime stories, the Quran, prayer times and calm learning games. No account is needed, and there are no ads, purchases or tracking.
>
> The app starts in the phone's language (Danish, English, Arabic, Urdu, Persian, Kurdish or Turkish, otherwise English). You can change it with the globe at the top.
>
> All content is inside the app and works in airplane mode. Only the feedback form uses the internet.
>
> Voice: the stories are read aloud in Danish, English and Arabic by an artificial voice modelled on the publisher's own voice, with his consent. The app says so. In Urdu, Persian, Kurdish and Turkish the stories are text, and the voice can be set to one of the three languages. The same voice reads the Danish and English translations of the duas and hadith; some duas are translations of Quran verses. The surahs are text only and are not read aloud. Single Arabic letters, words and numbers are spoken by the phone's own text-to-speech, using only voices stored on the device.
>
> Background audio: open Stories, play a story and lock the phone. The voice continues, and the lock screen has a picture and controls.
>
> Location: only asked for when you tap "Use my location" or turn on the compass under Prayer. It is reduced accuracy, used on the phone for prayer times and Qibla, and never sent.
>
> Notifications: only if you choose a prayer under Prayer → Prayer reminders. They are local.
>
> Parental gate: links out of the app, sharing and feedback ask for a small multiplication first.
