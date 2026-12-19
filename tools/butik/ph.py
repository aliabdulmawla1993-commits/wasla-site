# Henter CC0-materialer, HDRI og inventar fra Poly Haven til 3D-butikken.
import json, os, io, urllib.request, subprocess
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'wasla.dk'}), timeout=120).read()
OUT = 'tools/butik/ph'; os.makedirs(OUT, exist_ok=True)
allm = json.loads(get('https://api.polyhaven.com/assets?t=models'))
json.dump({k: {'name': v['name'], 'cat': v.get('categories'), 'tags': v.get('tags')} for k, v in allm.items()}, open(OUT + '/models.json', 'w'), indent=0)
allt = json.loads(get('https://api.polyhaven.com/assets?t=textures'))
json.dump({k: {'name': v['name'], 'cat': v.get('categories')} for k, v in allt.items()}, open(OUT + '/textures.json', 'w'), indent=0)
from PIL import Image
TEX = ['concrete_floor_02', 'polished_concrete_01', 'concrete_floor_painted', 'white_plaster_02', 'painted_plaster_wall', 'plaster_grey_04', 'oak_veneer_01', 'wood_table_001', 'fine_grained_wood', 'light_wood']
for t in TEX:
    if t not in allt: print('mangler tekstur', t); continue
    f = json.loads(get(f'https://api.polyhaven.com/files/{t}'))
    for key, short in [('Diffuse', 'diff'), ('nor_gl', 'nor'), ('Rough', 'rough'), ('arm', 'arm')]:
        try:
            u = f[key]['1k']['jpg']['url']
            Image.open(io.BytesIO(get(u))).convert('RGB').save(f'{OUT}/{t}_{short}.webp', 'WEBP', quality=82)
        except Exception as e: print('tekstur', t, key, e)
for h in ['brown_photostudio_02', 'studio_small_08', 'photo_studio_loft_hall', 'brown_photostudio_06']:
    try:
        f = json.loads(get(f'https://api.polyhaven.com/files/{h}'))
        open(f'{OUT}/{h}_1k.hdr', 'wb').write(get(f['hdri']['1k']['hdr']['url']))
    except Exception as e: print('hdri', h, e)
want = [k for k, v in allm.items() if any(c in (v.get('categories') or []) for c in ['potted plants', 'shelves', 'lighting', 'seating', 'table', 'office', 'decorative', 'vases'])]
print('modeller i kategorier', len(want))
for m in want:
    try:
        f = json.loads(get(f'https://api.polyhaven.com/files/{m}'))
        g = f['gltf']['1k']['gltf']; d = f'/tmp/ph/{m}'; os.makedirs(d, exist_ok=True)
        open(f'{d}/{m}.gltf', 'wb').write(get(g['url']))
        for rel, inc in (g.get('include') or {}).items():
            p = os.path.join(d, rel); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(get(inc['url']))
        r = subprocess.run(['gltf-transform', 'optimize', f'{d}/{m}.gltf', f'{OUT}/{m}.glb', '--texture-compress', 'webp', '--texture-size', '1024', '--compress', 'meshopt'], capture_output=True, text=True, timeout=300)
        if r.returncode: print('FEJL', m, r.stderr[-300:])
        else: print('ok', m, os.path.getsize(f'{OUT}/{m}.glb') // 1024, 'kB')
    except Exception as e: print('model', m, e)
