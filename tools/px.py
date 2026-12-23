# Egne billeder i stedet for Pexels-links.
#   python3 tools/px.py fetch    -> henter alle Pexels-billeder sitet bruger og gemmer dem som WebP i media/px/
#                                   (kræver internet; køres af GitHub Actions: .github/workflows/billeder.yml)
#   python3 tools/px.py rewrite  -> skifter Pexels-adresser ud med /media/px/... når filen findes lokalt
# Begge er idempotente. Hent altid billederne hjem, før en side udgives – fremmede servere gør siden langsom.
import os, re, sys, glob, io, urllib.request
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(ROOT)
OUT = 'media/px'
URL = re.compile(r'https://images\.pexels\.com/photos/(\d+)/pexels-photo-\1\.(?:jpe?g|png)(?:\?[^"\'\s)<>,]*)?')

def files():
    fs = set()
    for pat in ('**/*.html', '**/*.js', '**/*.css'):
        fs.update(glob.glob(pat, recursive=True))
    return sorted(f for f in fs if not f.startswith(('node_modules/', '.git/', 'media/')))

def key(m):
    q = m.group(0)
    w = re.search(r'[?&]w=(\d+)', q)
    return m.group(1), int(w.group(1)) if w else 1600

def local(pid, w):
    return f'{OUT}/{pid}-{w}.webp'

def fetch():
    from PIL import Image
    os.makedirs(OUT, exist_ok=True)
    want = set()
    for f in files():
        for m in URL.finditer(open(f, encoding='utf-8', errors='ignore').read()):
            want.add(key(m))
    ok = fail = 0
    for pid, w in sorted(want):
        p = local(pid, w)
        if os.path.exists(p): ok += 1; continue
        src = f'https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w={w}'
        try:
            req = urllib.request.Request(src, headers={'User-Agent': 'Mozilla/5.0 wasla.dk'})
            data = urllib.request.urlopen(req, timeout=60).read()
            im = Image.open(io.BytesIO(data)).convert('RGB')
            if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            im.save(p, 'WEBP', quality=78, method=6)
            ok += 1
        except Exception as e:
            fail += 1; print('FEJL', pid, w, e)
    print(f'{ok} billeder klar, {fail} fejl')

def rewrite():
    n = 0
    for f in files():
        s = o = open(f, encoding='utf-8').read()
        def rep(m):
            pid, w = key(m)
            p = local(pid, w)
            return '/' + p if os.path.exists(p) else m.group(0)
        s = URL.sub(rep, s)
        # og:image / twitter:image / JSON-LD skal være fuld adresse
        s = re.sub(r'(<meta[^>]+content=")(/media/px/)', r'\1https://wasla.dk\2', s)
        s = re.sub(r'("image"\s*:\s*")(/media/px/)', r'\1https://wasla.dk\2', s)
        if s != o: open(f, 'w', encoding='utf-8').write(s); n += 1
    print(n, 'filer bruger nu egne billeder')

if __name__ == '__main__':
    {'fetch': fetch, 'rewrite': rewrite}[sys.argv[1] if len(sys.argv) > 1 else 'rewrite']()
