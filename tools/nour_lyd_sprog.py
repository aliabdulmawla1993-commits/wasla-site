"""Oplæsning af historier, hadith, duaer og quiz på andre sprog end dansk. Brug: python tools/nour_lyd_sprog.py en
Laver kun filer, der mangler, eller hvis tekst er ændret. "fri" = den talte tekst er en genfortælling (koranvers læses aldrig af en computerstemme)."""
import asyncio, time, json, hashlib, os, re, sys, unicodedata, edge_tts
L = sys.argv[1]; D = f'cases/nour-lyd/{L}'
V = {'en': 'en-GB-SoniaNeural', 'ar': 'ar-SA-ZariyahNeural', 'ur': 'ur-PK-UzmaNeural', 'fa': 'fa-IR-DilaraNeural', 'tr': 'tr-TR-EmelNeural'}[L]
SAY = {'en': [('(AS)', 'alayhi salaam'), ('ﷺ', 'sallallahu alayhi wa sallam'), ('Nour', 'Noor'), ('Kaaba', 'Kaabah'), ('surah', 'soorah')],
       'tr': [('(AS)', 'aleyhisselam'), ('ﷺ', 'sallallahu aleyhi ve sellem')],
       'ar': [('ﷺ', 'صلى الله عليه وسلم')], 'ur': [('ﷺ', 'صلی اللہ علیہ وسلم')], 'fa': [('ﷺ', 'صلی الله علیه و سلم')]}[L]
items = json.load(open(f'{D}/tekster.json'))
rd = lambda f, x: json.load(open(f'{D}/{f}')) if os.path.exists(f'{D}/{f}') else x
old, TID, new = rd('hash.json', {}), rd('tid.json', {}), {}
def tale(t):
    ud = []
    for o in t.split():
        for a, b in SAY: o = o.replace(a, b)
        ud.append(o if re.search(r'\w', o) else '')
    return ud
def n(x): return ''.join(c for c in unicodedata.normalize('NFKD', x.lower()) if c.isalnum())
async def lav(tekst, rate, pitch, f, dele):
    lyd = b''; g = []
    async for c in edge_tts.Communicate(tekst, V, rate=rate, pitch=pitch, boundary='WordBoundary').stream():
        if c['type'] == 'audio': lyd += c['data']
        elif c['type'] == 'WordBoundary': g.append((c['offset'] / 1e4, c['text']))
    if len(lyd) < 1000: raise ValueError('tom lyd')
    open(f, 'wb').write(lyd)
    ud = [None] * len(dele); j = 0
    pos = [(i, n(w)) for i, d in enumerate(dele) for w in d.split() if n(w)]
    for ms, w in g:
        w = n(w)
        if not w: continue
        for k in range(j, min(j + 5, len(pos))):
            if w in pos[k][1] or pos[k][1] in w:
                if ud[pos[k][0]] is None: ud[pos[k][0]] = round(ms)
                j = k if pos[k][1] != w and w in pos[k][1] else k + 1; break
    s = 0
    for i, x in enumerate(ud):
        if x is None: ud[i] = s
        else: s = x
    return ud
async def one(it):
    fig = it['id'].startswith('laer-')
    rate, pitch = ('+2%', '+30Hz') if fig else ('-8%', '+0Hz')
    dele = tale(it['text']); tekst = ' '.join(d for d in dele if d)
    h = hashlib.sha1((V + rate + pitch + tekst).encode()).hexdigest()[:12]; f = f"{D}/{it['id']}.mp3"
    if old.get(it['id']) == h and os.path.exists(f): new[it['id']] = h; return
    try:
        t = await asyncio.wait_for(lav(tekst, rate, pitch, f + '.tmp', dele), 40); os.replace(f + '.tmp', f)
        TID.pop(it['id'], None)
        if not it.get('fri'): TID[it['id']] = t
        new[it['id']] = h; print('ok', it['id'], os.path.getsize(f), flush=True)
    except Exception as e:
        print('retry', it['id'], repr(e)[:160], flush=True); await asyncio.sleep(3)
SEM = asyncio.Semaphore(4); SLUT = time.time() + 38 * 60
async def lim(it):
    async with SEM:
        if it['id'] not in new and time.time() < SLUT: await one(it)
async def main():
    while time.time() < SLUT and len(new) < len(items):
        await asyncio.gather(*(lim(it) for it in items)); await asyncio.sleep(3)
    print(L, 'mangler', [i['id'] for i in items if i['id'] not in new], flush=True)
asyncio.run(main())
json.dump(TID, open(f'{D}/tid.json', 'w'), separators=(',', ':'))
json.dump({**old, **new}, open(f'{D}/hash.json', 'w'), indent=0)
json.dump(sorted(i['id'] for i in items if os.path.exists(f"{D}/{i['id']}.mp3")), open(f'{D}/index.json', 'w'))
