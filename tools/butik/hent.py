# Henter udvalgte Objaverse-modeller (uid-præfiks i tools/butik/valg.txt) og skriver dem til tools/butik/raw/
import json, os, sys, urllib.request, subprocess
BASE = 'https://huggingface.co/datasets/allenai/objaverse/resolve/main/'
d = {x['uid'][:10]: x for x in json.load(open('tools/butik/kandidater.json'))}
os.makedirs('tools/butik/raw', exist_ok=True)
info = {}
for line in open('tools/butik/valg.txt'):
    u = line.split('#')[0].strip()
    if not u: continue
    x = d[u]; out = f'tools/butik/raw/{u}.glb'
    if not os.path.exists(out):
        tmp = f'/tmp/{u}.glb'
        try:
            urllib.request.urlretrieve(BASE + x['path'], tmp)
            r = subprocess.run(['gltf-transform', 'optimize', tmp, out, '--texture-compress', 'webp', '--texture-size', '1024', '--compress', 'meshopt', '--simplify', 'false'], capture_output=True, text=True, timeout=600)
            if r.returncode: print('FEJL optimize', u, r.stderr[-400:]); continue
        except Exception as e:
            print('FEJL', u, e); continue
    info[u] = {'name': x['name'], 'user': x['user'], 'lic': x['lic'], 'url': x['url'], 'kb': os.path.getsize(out) // 1024}
    print(u, info[u])
json.dump(info, open('tools/butik/raw/info.json', 'w'), indent=1, ensure_ascii=False)
