# Søger i Objaverse (allenai/objaverse på Hugging Face) efter rigtige 3D-modeller af tøj og sko
# med fri licens (CC0 / CC BY). Skriver tools/butik/kandidater.json.
import json, gzip, re, urllib.request, concurrent.futures as cf
BASE = 'https://huggingface.co/datasets/allenai/objaverse/resolve/main/'
def get(p):
    for i in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(BASE + p, headers={'User-Agent': 'wasla'}), timeout=120).read()
        except Exception as e: err = e
    raise err
WORDS = {
 'jakke': r'\b(jacket|bomber|parka|anorak|windbreaker|puffer|blazer|coat|trench)\b',
 'hoodie': r'\b(hoodie|hoody|sweatshirt|sweater|cardigan)\b',
 'sko': r'\b(sneaker|sneakers|trainer|trainers|shoe|shoes|boot|boots|nike|jordan|converse|vans)\b',
 'buks': r'\b(jeans|pants|trousers|chinos)\b',
 'tshirt': r'\b(t-?shirt|tee|shirt|polo)\b',
 'taske': r'\b(backpack|handbag|tote|bag|cap|beanie)\b',
 'butik': r'\b(clothing rack|clothes rack|garment rack|hanger|mannequin|shop interior|clothing store|boutique|fitting room)\b',
}
BAD = r'(character|girl|boy|woman|man\b|lowpoly|low poly|low-poly|anime|cartoon|game ready avatar|rig|stylized|toon|fortnite|roblox|minecraft|voxel|lego|nft|cyber|armor|armour)'
OKLIC = {'by', 'cc0', 'by-sa'}
def shard(i):
    d = json.loads(gzip.decompress(get(f'metadata/000-{i:03d}.json.gz')))
    out = []
    for uid, m in d.items():
        name = (m.get('name') or '')
        tags = ' '.join(t.get('name', '') for t in (m.get('tags') or []))
        txt = (name + ' ' + tags).lower()
        lic = (m.get('license') or '').lower()
        if lic not in OKLIC: continue
        kinds = [k for k, r in WORDS.items() if re.search(r, txt)]
        if not kinds: continue
        if re.search(BAD, name.lower()): continue
        fc = m.get('faceCount') or 0
        if fc < 2000 or fc > 400000: continue
        th = sorted((m.get('thumbnails') or {}).get('images') or [], key=lambda x: abs((x.get('width') or 0) - 480))
        out.append({'uid': uid, 'name': name, 'kinds': kinds, 'lic': lic, 'faces': fc, 'likes': m.get('likeCount', 0), 'views': m.get('viewCount', 0),
                    'user': (m.get('user') or {}).get('username', ''), 'url': m.get('viewerUrl', ''), 'thumb': th[0]['url'] if th else '',
                    'anim': m.get('animationCount', 0), 'tags': tags[:200]})
    return out
res = []
with cf.ThreadPoolExecutor(12) as ex:
    for r in ex.map(shard, range(160)): res += r
paths = json.loads(gzip.decompress(get('object-paths.json.gz')))
for r in res: r['path'] = paths.get(r['uid'], '')
res.sort(key=lambda r: (-(r['likes'] or 0)))
json.dump(res, open('tools/butik/kandidater.json', 'w'), indent=0, ensure_ascii=False)
from collections import Counter
print(len(res), Counter(k for r in res for k in r['kinds']))
