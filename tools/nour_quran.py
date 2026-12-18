"""Henter hele Koranen (arabisk, translitteration, engelsk Saheeh International) til cases/nour-quran/. Kører i GitHub Actions."""
import json, os, re, urllib.request, time
B = 'https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1'
D = 'cases/nour-quran'; os.makedirs(D, exist_ok=True)
def get(u):
    for a in range(5):
        try:
            with urllib.request.urlopen(u, timeout=40) as r: return json.loads(r.read().decode('utf-8'))
        except Exception as e:
            print('retry', u, e, flush=True); time.sleep(2 + 3 * a)
    raise SystemExit('fejl ' + u)
info = get(B + '/info.json')
chs = info['chapters']
ED = {'a': 'ara-quransimple', 't': 'ara-quran-la', 'd': 'eng-ummmuhammad'}
BIS = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'
def strip_tags(s): return re.sub(r'<[^>]+>', '', s).strip()
idx = []
for c in chs:
    n = c['chapter']
    cols = {}
    for k, ed in ED.items():
        j = get(f'{B}/editions/{ed}/{n}.json')
        rows = j.get('chapter') or j.get('verses') or j
        cols[k] = [strip_tags(r['text']) for r in rows]
    ay = []
    for i in range(len(cols['a'])):
        a = cols['a'][i]
        if i == 0 and n not in (1, 9):
            norm = lambda s: re.sub(r'[ً-ٰٟۖ-ۭـ]', '', s)
            if norm(a).startswith(norm(BIS)) and len(norm(a)) > len(norm(BIS)) + 2:
                a = a[len(BIS):].strip() if a.startswith(BIS) else a.split(' ', 4)[-1]
        ay.append({'a': a, 't': cols['t'][i] if i < len(cols['t']) else '', 'd': cols['d'][i] if i < len(cols['d']) else ''})
    json.dump(ay, open(f'{D}/{n}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    idx.append({'n': n, 'name': c.get('name'), 'ar': c.get('arabicname'), 'en': c.get('englishname'), 'v': len(ay), 'r': c.get('revelation')})
    print('ok', n, len(ay), flush=True)
json.dump(idx, open(f'{D}/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
