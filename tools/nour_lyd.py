"""Laver naturlige lydfiler til Nour (dansk + arabisk) med Microsoft Edge neurale stemmer.
Kører i GitHub Actions. Laver kun filer, der mangler eller hvis tekst er ændret."""
import asyncio, time, json, hashlib, os, re, edge_tts
D = 'cases/nour-lyd'
VOICE = {'da': 'da-DK-ChristelNeural', 'ar': 'ar-SA-HamedNeural'}
RATE = {'da': '-8%', 'ar': '-15%'}
items = json.load(open(f'{D}/tekster.json'))
hp = f'{D}/hash.json'
old = json.load(open(hp)) if os.path.exists(hp) else {}
new = {}
# Udtale: arabiske navne staves, så den danske stemme siger dem rigtigt. Teksten på siden ændres ikke.
SAY = [("(AS)","alejhi salaam"),("Yaqub","Jakub"),("Yusuf","Jusuf"),("Yunus","Junus"),("Yahya","Jahja"),("Ayyub","Ajjub"),("Sulayman","Sulejman"),("Zakariya","Sakarija"),("Ilyas","Iljas"),
 ("Shu'ayb","Sjuajb"),("Hudhud","Huudhuud"),("Hud","Huud"),("Lut","Luut"),("Ishaq","Ishaak"),("Al-Yasa'","Al-Jasa"),("Dhul-Kifl","Dul-Kifl"),("Jalut","Djaluut"),("Jibril","Djibriil"),
 ("Hajar","Haadjar"),("Kaaba","Kaba"),("Farao","Faarao"),("Nuh","Nuuh"),("Ba'l","Baal"),("Madyan","Madjan"),("al-Judi","al-Djudi"),("'Ad","Aad"),("Shaytan","Sjejtan"),("Qibla","Kibla"),("Luqman","Lukmaan"),
 ("Dawud","Dauud"),("Makkah","Makka"),("Madinah","Madina"),("alayhi","alejhi"),("SubhanAllah","Subhaan-Allah"),("Eid","Iid"),("jinn","djinn"),("ishrah","isjrah"),("Nour","Nuur"),("\ufdfa","salla Allahu alejhi wa sallam")]
def sig(ord_):
    for a, b in SAY:
        if a in ord_:
            i = ord_.index(a); foer = ord_[:i]; efter = ord_[i+len(a):]
            if not re.search(r"[A-Za-zÆØÅæøå]$", foer) and re.match(r"(s|en|ens)?([^A-Za-zÆØÅæøå]|$)", efter): return foer + b + efter
    return ord_
def tale(t):
    """liste med ét udtalt stykke pr. synligt ord; tegn uden bogstaver (fx måne-emoji) læses ikke op"""
    return [sig(o) if re.search(r"[0-9A-Za-zÆØÅæøåÉé\ufdfa]", o) else '' for o in t.split()]
tp = f'{D}/tid.json'
TID = json.load(open(tp)) if os.path.exists(tp) else {}
async def lav(tekst, v, rate, pitch, f, dele):
    lyd = b''; g = []
    async for c in edge_tts.Communicate(tekst, v, rate=rate, pitch=pitch, boundary='WordBoundary').stream():
        if c['type'] == 'audio': lyd += c['data']
        elif c['type'] == 'WordBoundary': g.append((c['offset'] / 1e4, c['text']))
    if len(lyd) < 1000: raise ValueError('tom lyd')
    open(f, 'wb').write(lyd)
    if dele is None: return None
    n = lambda x: re.sub(r"[^0-9a-zæøåé]", '', x.lower())
    ud = [None] * len(dele); j = 0
    pos = [(i, n(w)) for i, d in enumerate(dele) for w in d.split() if n(w)]
    for ms, w in g:
        w = n(w)
        if not w: continue
        for k in range(j, min(j + 5, len(pos))):
            if w in pos[k][1] or pos[k][1] in w:
                if ud[pos[k][0]] is None: ud[pos[k][0]] = round(ms)
                j = k if pos[k][1] != w and w in pos[k][1] else k + 1; break
    sidst = 0
    for i, x in enumerate(ud):
        if x is None: ud[i] = sidst
        else: sidst = x
    return ud
async def one(it):
    # 'laer-' = fortællerfiguren i filmene: lysere og friskere stemme
    fig = it['id'].startswith('laer-') and it['lang'] == 'da'
    rate, pitch = ('+4%', '+38Hz') if fig else (RATE[it['lang']], '+0Hz')
    ny = it['lang'] == 'da' and re.match(r'historie|hadith|laer', it['id'])  # ny udtale + ordtider
    dele = tale(it['text']) if ny else None
    tekst = ' '.join(d for d in dele if d) if ny else it['text']
    h = hashlib.sha1((VOICE[it['lang']] + (rate + pitch if fig else RATE[it['lang']]) + (tekst + '|v2' if ny else tekst)).encode()).hexdigest()[:12]
    f = f"{D}/{it['id']}.mp3"
    if old.get(it['id']) == h and os.path.exists(f):
        new[it['id']] = h; return
    for a in range(3):
        try:
            t = await asyncio.wait_for(lav(tekst, VOICE[it['lang']], rate, pitch, f + '.tmp', dele), 25); os.replace(f + '.tmp', f)
            if t: TID[it['id']] = t
            print('ok', it['id'], os.path.getsize(f), flush=True); new[it['id']] = h; return
        except Exception as e:
            print('retry', it['id'], repr(e)[:200], flush=True); await asyncio.sleep(1.5)
    print('SPRUNGET OVER', it['id'], flush=True)  # prøves igen ved næste kørsel
SEM = asyncio.Semaphore(6)
SLUT = time.time() + 11 * 60  # stop i god tid, så det færdige altid bliver gemt
async def lim(it):
    async with SEM:
        if it['id'] not in new and time.time() < SLUT:
            await one(it)
async def main():
    print('items', len(items), flush=True)
    while time.time() < SLUT:
        await asyncio.gather(*(lim(it) for it in items))
        if len(new) >= len(items): break
        await asyncio.sleep(5)
    print('mangler', [i['id'] for i in items if i['id'] not in new], flush=True)
items.sort(key=lambda i: 0 if re.search('nuh|hadith-3|laer-ord', i['id']) else 1)  # pilotfilmen først
asyncio.run(main())
json.dump(TID, open(tp, 'w'), separators=(',', ':'))
for k, v in old.items(): new.setdefault(k, v)
json.dump(new, open(hp, 'w'), indent=0)
json.dump(sorted(i['id'] for i in items if os.path.exists(f"{D}/{i['id']}.mp3") and os.path.getsize(f"{D}/{i['id']}.mp3") > 1000), open(f'{D}/index.json', 'w'))
