"""Laver naturlige lydfiler til Nour (dansk + arabisk) med Microsoft Edge neurale stemmer.
Kører i GitHub Actions. Laver kun filer, der mangler eller hvis tekst er ændret."""
import asyncio, json, hashlib, os, edge_tts
D = 'cases/nour-lyd'
VOICE = {'da': 'da-DK-ChristelNeural', 'ar': 'ar-SA-HamedNeural'}
RATE = {'da': '-8%', 'ar': '-15%'}
items = json.load(open(f'{D}/tekster.json'))
hp = f'{D}/hash.json'
old = json.load(open(hp)) if os.path.exists(hp) else {}
new = {}
async def one(it):
    # 'laer-' = fortællerfiguren i filmene: lysere og friskere stemme
    fig = it['id'].startswith('laer-') and it['lang'] == 'da'
    rate, pitch = ('+4%', '+38Hz') if fig else (RATE[it['lang']], '+0Hz')
    h = hashlib.sha1((VOICE[it['lang']] + (rate + pitch if fig else RATE[it['lang']]) + it['text']).encode()).hexdigest()[:12]
    f = f"{D}/{it['id']}.mp3"
    if old.get(it['id']) == h and os.path.exists(f):
        new[it['id']] = h; return
    for a in range(8):
        try:
            await asyncio.wait_for(edge_tts.Communicate(it['text'], VOICE[it['lang']], rate=rate, pitch=pitch).save(f), 45)
            print('ok', it['id'], os.path.getsize(f), flush=True); new[it['id']] = h; return
        except Exception as e:
            print('retry', it['id'], repr(e)[:200], flush=True); await asyncio.sleep(4 * (a + 1))
    print('SPRUNGET OVER', it['id'], flush=True)  # prøves igen ved næste kørsel
SEM = asyncio.Semaphore(3)
async def lim(it):
    async with SEM:
        await one(it)
async def main():
    print('items', len(items), flush=True)
    await asyncio.gather(*(lim(it) for it in items))
asyncio.run(main())
json.dump(new, open(hp, 'w'), indent=0)
json.dump(sorted(i['id'] for i in items if os.path.exists(f"{D}/{i['id']}.mp3")), open(f'{D}/index.json', 'w'))
