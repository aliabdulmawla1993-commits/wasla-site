/* Chattens svar uden browser: typiske kundespørgsmål på dansk, engelsk og arabisk, og at tallene i svarene stadig står på den side, svaret linker til.
   Brug: node tools/test/chat-svar.mjs   (--alle viser også de rigtige) */
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const rod = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), src = fs.readFileSync(rod + '/wchat.js', 'utf8');
const G = { l: 'da' }, del = src.slice(src.indexOf('function S('), src.indexOf("var css="));
const { KB, OM, find } = new Function('G', 'function L(){return G.l}' + del + ';return {KB,OM,find}')(G);
const FALD = '(kan ikke svare)', BOOK = '(møde)', HUM = '(menneske)';
function svar(q, l) { G.l = l; const r = find(q); return r === 'book' ? BOOK : r === 'human' ? HUM : r === 'hej' || r === 'tak' ? '(' + r + ')' : !r ? FALD : (r[1][l] || r[1].da) + (typeof r[2] === 'string' ? ' @' + r[2] : r[2] ? ' @' + r[2][l] : ''); }
const P = {
da: [
 [/^I Lyngby\. Vi arbejder i hele landet.*Sorgenfrigårdsvej 78/s, 'Hvor ligger I?|Hvor holder I til?|Hvad er jeres adresse?|adresse|Kan jeg komme forbi?|Har I et kontor?|Kan I komme ud til os?|Arbejder I i Aarhus?|hvor er i henne'],
 [/^Wasla v\/ Ali Abdulmawla.*CVR-nummeret har jeg ikke her/s, 'Hvad er jeres CVR-nummer?|Har I CVR?|cvr|Hvad er Waslas cvr nr?'],
 [/^Vi hjælper ikke med at oprette virksomhed/, 'Kan I hjælpe med at oprette CVR?|Jeg vil starte et firma|Opretter I virksomheder?'],
 [/^Jeg er en automatisk assistent/, 'Er du en robot?|Er du et menneske?|Hvem er du?'],
 [/^aliabdulmawla1993@gmail\.com/, 'Hvad er jeres mail?|Hvad er jeres e-mail?|mail|Kan jeg skrive til jer på mail?'],
 [/^Ali svarer typisk inden for én hverdag/, 'Hvornår har I åbent?|Hvor hurtigt svarer I?|Hvad er jeres åbningstider?|Arbejder I i weekenden?'],
 [/^Ali er grundlægger af Wasla/, 'Hvem står bag Wasla?|Hvem er I?|Hvem er Ali?'],
 [/^Wasla er arabisk/, 'Hvad betyder Wasla?'],
 [/^Vi bruger kun jeres oplysninger/, 'Hvad gør I med mine oplysninger?|Hvad med GDPR?'],
 [/^I giver os ikke jeres kodeord/, 'Skal I have mit kodeord?'],
 [/^I beholder det/, 'Hvad sker der, hvis jeg stopper?|Hvad sker der hvis vi opsiger?'],
 [/^Intet er bindende/, 'Kan jeg fortryde?'],
 [/^Engangskøb: 50 %/, 'Hvordan betaler jeg?|Kan jeg betale i rater?|Tager I MobilePay?'],
 [/^Priserne er ekskl\. moms/, 'Er prisen med moms?|Er det inkl. moms?|Er prisen ekskl. moms?'],
 [/^Bogføring fra/, 'Kan I hjælpe med moms?|Kan I lave min moms?|Hvad koster bogføring?|moms og bogføring'],
 [/^En hjemmeside er klar på cirka 14 dage/, 'Hvor lang tid tager det?|Hvor hurtigt kan I lave en hjemmeside?|Hvornår er siden klar?|Hvornår kan I gå i gang?'],
 [/^I finder tekster, billeder/, 'Skal jeg selv skrive teksterne?|Hvad skal vi selv gøre?'],
 [/^Skriv jeres adresse\. Vi måler/, 'Hvor hurtig er min side?|Kan I teste min side?'],
 [/^Ja\. Op til 5 sider med booking/, 'Kan kunderne booke tid på siden?|Mine kunder skal kunne bestille bord|Kan folk bestille mad på hjemmesiden?|Kan I lave et bookingsystem?'],
 [/^Vi passer også sider/, 'Kan I flytte min gamle side?|Jeg har allerede en hjemmeside, kan I gøre den bedre?|Kan I overtage vores hjemmeside?'],
 [/^Drift koster fra 245/, 'Har I hosting?|Kan I hjælpe med et domæne?|Hvad koster drift?'],
 [/^Vi lover ikke, at I kommer øverst/, 'Kommer jeg øverst på Google?|Kan I få os på første side på Google?'],
 [/^Annoncer er et tilvalg/, 'Hvad koster Google Ads?|Laver I annoncer på Facebook?'],
 [/^Køreskolen SikkerTrafikant/, 'Har I referencer?|Hvem har I lavet sider for?'],
 [/^Eksemplerne viser/, 'Kan jeg se eksempler?|Har I skabeloner?'],
 [/^I får tre forslag/, 'Kan jeg få et tilbud?'],
 [/^Vi forbinder jeres virksomhed/, 'Hvad laver I?|Hvad kan I hjælpe med?|Jeg vil gerne have flere kunder|Hvad er Wasla?'],
 [/^Hjemmeside: fra 9\.495.*@hjemmeside-til-restaurant\//s, 'Jeg har en pizzeria, hvad kan I gøre?|Hvad koster en hjemmeside til en restaurant?'],
 [/^Hjemmeside: fra 9\.495.*@hjemmeside-til-frisoer\//s, 'Jeg er frisør|Kan I lave for eksempel en side til en frisør?|Jeg har en salon i Lyngby'],
 [/^Hjemmeside: fra 9\.495.*@hjemmeside-til-butik\//s, 'Kan I lave en webshop?|Kan I lave en side til min butik på Nørrebro?'],
 [/^Hjemmeside: fra 9\.495.*@brancher\//s, 'Jeg er tømrer|Vi er et rengøringsfirma'],
 [/^Hjemmeside: fra 9\.495.*@hjemmesider\//s, 'Hej, hvad koster en hjemmeside?|Hvor mange sider får jeg?|Virker den på mobil?|Vi har et kontor i Lyngby og vil have en ny hjemmeside|Kan I lave en side på arabisk?'],
 [/^Månedspakker/, 'Hvad koster det?|Hvad er jeres priser|Har I rabat?|Hvad er forskellen på pakkerne?|Hvad er der med i Alt-i-én?'],
 [/^Månedspakkerne har 12/, 'Er der binding?|Hvor lang er bindingen?|Kan jeg opsige?'],
 [/^Kun QR-menuen/, 'Hvad koster et QR-menukort?|Kan gæsterne bestille via QR?'],
 [/^Google og anmeldelser/, 'Kan I hjælpe med Google?|Kan I overtage vores Google-profil?|Jeg fik en dårlig anmeldelse'],
 [/^Vi står for jeres sociale/, 'Kan I styre vores Facebook?|Kan I overtage vores Facebook?|Har I et godt tilbud på SoMe?'],
 [/^Video og foto/, 'Kan I lave video?|Kan I tage billeder på vores adresse?'],
 [/^AI-assistent/, 'Hvad er en AI-telefon?|Jeg vil have en AI der tager telefonen'],
 [/^Vi taler dansk/, 'Taler I arabisk?'],
 [/^\(møde\)/, 'Jeg vil gerne booke en tid|Book et møde|Kan vi mødes?|Kan I ringe til mig?|Kan I ringe i morgen?'],
 [/^\(menneske\)/, 'Hvad er jeres telefonnummer?|Kan jeg ringe til jer?|Kan jeg tale med Ali?'],
 [/^\(kan ikke svare\)/, 'Laver I apps?|Kan I lave et logo?|Har I ledige job?|Jeg vil gerne klage|Hvad er klokken?'] ],
en: [
 [/^In Lyngby, north of Copenhagen.*Sorgenfrigårdsvej 78/s, 'Where are you located?|Where are you based?|What is your address?|Do you have an office?|Do you work outside Copenhagen?'],
 [/^Wasla v\/ Ali Abdulmawla.*do not have the company number/s, 'What is your company number?|What is your registration number?'],
 [/^I am an automated assistant/, 'Are you a robot?|Are you a real person?'],
 [/^aliabdulmawla1993@gmail\.com/, 'What is your email?|Can I email you?'],
 [/^Ali usually replies/, 'When do you open?|What are your opening hours?'],
 [/^Ali is the founder/, 'Who are you?|Who is Ali?'],
 [/^Wasla is Arabic/, 'What does Wasla mean?'],
 [/^We only use your details/, 'What do you do with my data?'],
 [/^You do not give us your passwords/, 'Do you need my password?'],
 [/^You keep what you have paid for/, 'What happens if we stop?'],
 [/^One-off purchases: 50%/, 'How do I pay?|Can I pay in instalments?'],
 [/^Prices exclude VAT/, 'Is VAT included?|Prices including VAT?'],
 [/^A website is ready in about 14 days/, 'How long does it take?|When will it be ready?'],
 [/^You find texts, photos/, 'What do we have to do?'],
 [/^Enter your address/, 'How fast is my website?'],
 [/^Yes\. Up to 5 pages with booking/, 'Can customers book on the site?|Can my guests order food online?'],
 [/^We also look after sites/, 'Can you take over our existing website?|I already have a website'],
 [/^Website care costs from DKK 245/, 'Do you do hosting?|Can you help with a domain?'],
 [/^We cannot promise you the top spot/, 'Can you get me to the top of Google?'],
 [/^Ads are an add-on/, 'Do you do ads?'],
 [/^The driving school SikkerTrafikant/, 'Who have you worked with?'],
 [/^The examples show/, 'Can I see examples?|Do you have some examples?'],
 [/^You get three suggestions/, 'Can I get a quote?'],
 [/^We connect your business/, 'What do you do?|How can you help me?'],
 [/@en\/industries\//, 'I run a restaurant|I need a new website for my shop'],
 [/^Monthly packages \(/, 'prices|Is there a discount?'], [/^Monthly packages run/, 'Can I cancel?'],
 [/^Bookkeeping from/, 'Do you offer bookkeeping?'], [/^\(menneske\)/, 'Can I call you?|phone number?'], [/^\(møde\)/, 'book a meeting'], [/^\(kan ikke svare\)/, 'Do you make apps?|Can you help in case it breaks?'] ],
ar: [
 [/^في لينغبي.*Sorgenfrigårdsvej 78/s, 'أين أنتم؟|ما هو عنوانكم؟|هل تعملون في كل الدنمارك؟|هل تعملون في آرهوس؟'],
 [/رقم الشركة غير متوفر لدي هنا/, 'ما هو رقم الشركة؟'],
 [/^أنا مساعد آلي/, 'هل أنت روبوت؟'], [/^aliabdulmawla1993@gmail\.com/, 'ما هو بريدكم الإلكتروني؟'], [/^علي هو مؤسس وصلة/, 'من أنتم؟'], [/^وصلة كلمة عربية/, 'ما معنى وصلة؟'],
 [/^تحتفظ بما دفعت/, 'ماذا يحدث إذا توقفنا؟'], [/^المشتريات لمرة واحدة/, 'كيف ندفع؟|هل يمكن التقسيط؟'], [/^الأسعار لا تشمل/, 'هل الأسعار تشمل الضريبة؟'],
 [/^يكون الموقع جاهزًا خلال 14/, 'كم يستغرق العمل؟|متى يكون الموقع جاهز؟'], [/^نعم\. حتى 5 صفحات/, 'هل يمكن للعملاء الحجز على الموقع؟'], [/^نعتني أيضًا/, 'لدي موقع قديم'],
 [/^الأمثلة/, 'هل يمكنني رؤية أمثلة؟'], [/^نربط شركتك/, 'ماذا تقدمون؟|ما هي خدماتكم؟'], [/@ar\/industries\//, 'عندي مطعم|أريد موقعاً لمطعمي'],
 [/^الباقات الشهرية \(/, 'كم السعر؟|بكم؟|الأسعار|هل لديكم خصم؟'], [/^موقع إلكتروني/, 'كم سعر الموقع|كم تكلفة الموقع؟'], [/^مسك الدفاتر/, 'ضريبة'], [/^نتحدث/, 'هل تتحدثون العربية؟'],
 [/^\(menneske\)/, 'كيف أتصل بكم؟|أريد التحدث مع علي|رقم الهاتف'], [/^\(møde\)/, 'أريد حجز موعد'] ] };
let ok = 0, fejl = 0;
for (const l in P) for (const [re, qs] of P[l]) for (const q of qs.split('|')) { const s = svar(q, l); if (re.test(s)) { ok++; if (process.argv.includes('--alle')) console.log('ok  ', l, q); } else { fejl++; console.log('FEJL', l, q, '→', s.replace(/\s+/g, ' ').slice(0, 110)); } }
/* hvert svar findes på tre sprog, linket findes, og hvert tal i svaret står også på den side, det linker til */
const tekst = f => fs.readFileSync(f, 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' '), fil = h => { const f = rod + '/' + h; return fs.existsSync(f) && fs.statSync(f).isDirectory() ? f + '/index.html' : f; };
const tal = t => (t.match(/\d[\d.,]*\d|\d(?= ?%)/g) || []).map(x => x.replace(/[.,]/g, ''));
for (const k of OM) for (const l of ['da', 'en', 'ar']) { if (!k[1][l]) { fejl++; console.log('FEJL mangler', l, k[1].da); continue; } const h = k[2] && (k[2][l] || k[2]); if (!h) continue; const f = fil(h); if (!fs.existsSync(f)) { fejl++; console.log('FEJL linket findes ikke', h); continue; }
  const paa = new Set([...tal(tekst(f)), '60484470', '45', '60', '48', '44', '70']); for (const n of tal(k[1][l])) if (!paa.has(n)) { fejl++; console.log('FEJL tallet', n, 'står ikke på', h, '·', k[1][l].slice(0, 70)); } }
console.log('chattens svar: rigtige', ok, '· fejl', fejl); process.exit(fejl ? 1 : 0);
