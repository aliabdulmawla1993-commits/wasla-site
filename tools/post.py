# Køres efter generatorerne. Tilføjer favicon, config.js, site.js og leads.js på Waslas egne sider.
# Idempotent: kan køres igen og igen.
import os, re, glob
ROOT = os.path.join(os.path.dirname(__file__), '..')
os.chdir(ROOT)
SKIP = re.compile(r'^(skabeloner/|nour/|_includes/|node_modules/)')
V = {"site": 4, 'leads': 2, 'config': 4, 'wchat': 3, 'w.js': 7, 'w.css': 13}
FAV = '<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">'
CFG = f'<script src="/config.js?v={V["config"]}"></script>'
pages = sorted(set(glob.glob('*.html') + glob.glob('*/*.html') + glob.glob('*/index.html')))
pages = [f for f in pages if not re.match(r'google[0-9a-f]+\.html$', os.path.basename(f))]
changed = []
for f in pages:
    if SKIP.match(f): continue
    s = o = open(f).read()
    head_file = f
    if f == 'alt.html':  # Jekyll: <head> ligger i _includes/p1.html
        hs = open('_includes/p1.html').read(); h0 = hs
        if 'favicon.svg' not in hs: hs = hs.replace('</head>', FAV + '\n</head>', 1)
        if '/config.js' not in hs: hs = hs.replace('</head>', CFG + '\n</head>', 1)
        if hs != h0: open('_includes/p1.html', 'w').write(hs); changed.append('_includes/p1.html')
    elif '</head>' in s:
        if 'favicon.svg' not in s: s = s.replace('</head>', FAV + '\n</head>', 1)
        if '/config.js' not in s: s = s.replace('</head>', CFG + '\n</head>', 1)
    # versioner
    s = re.sub(r'(["\'/])w\.js(\?v=\d+)?(["\'])', lambda m: f'{m.group(1)}w.js?v={V["w.js"]}{m.group(3)}', s)
    s = re.sub(r'(["\'/])w\.css(\?v=\d+)?(["\'])', lambda m: f'{m.group(1)}w.css?v={V["w.css"]}{m.group(3)}', s)
    s = re.sub(r'(["\'/])wchat\.js(\?v=\d+)?(["\'])', lambda m: f'{m.group(1)}wchat.js?v={V["wchat"]}{m.group(3)}', s)
    s = re.sub(r'/config\.js\?v=\d+', f'/config.js?v={V["config"]}', s)
    s = re.sub(r'<script src="/site\.js\?v=\d+" defer></script>\n?', '', s)
    s = re.sub(r'<script src="/leads\.js\?v=\d+" defer></script>\n?', '', s)
    tail = ''
    if 'id="cf"' in s or 'wchat.js' in s: tail += f'<script src="/leads.js?v={V["leads"]}" defer></script>\n'
    tail += f'<script src="/site.js?v={V["site"]}" defer></script>\n'
    if '</body>' in s: s = s.replace('</body>', tail + '</body>', 1)
    else: s = s.rstrip('\n') + '\n' + tail
    if s != o: open(f, 'w').write(s); changed.append(f)
print(len(changed), 'filer opdateret')

# Egne billeder (media/px) i stedet for Pexels, hvis de er hentet
import subprocess, sys as _s
subprocess.run([_s.executable, os.path.join("tools", "px.py"), "rewrite"])

# SEO: WebPage + BreadcrumbList på Waslas egne sider uden structured data, og og:image hvis den mangler.
import json, html as _H
OG = '<meta property="og:image" content="https://wasla.dk/og-wasla.jpg">'
seo = []
for f in pages:
    if SKIP.match(f) or f in ('404.html', 'alt.html', 'portal.html') or f.startswith('preview/'): continue
    s = o = open(f).read()
    if 'noindex' in s.lower() or '</head>' not in s: continue
    if 'og:image' not in s: s = s.replace('</head>', OG + '\n</head>', 1)
    if 'application/ld+json' not in s:
        t = re.search(r'<title>(.*?)</title>', s, re.S); t = _H.unescape(t.group(1).strip()) if t else 'Wasla'
        d = re.search(r'<meta name="description" content="([^"]*)"', s); d = _H.unescape(d.group(1)) if d else ''
        url = 'https://wasla.dk/' + (f[:-10] if f.endswith('index.html') else f)
        crumbs = [{"@type": "ListItem", "position": 1, "name": "Wasla", "item": "https://wasla.dk/"}]
        if f.startswith('cases/'): crumbs.append({"@type": "ListItem", "position": 2, "name": "Cases", "item": "https://wasla.dk/#cases"})
        crumbs.append({"@type": "ListItem", "position": len(crumbs) + 1, "name": t.split(' – ')[0].split(' | ')[0], "item": url})
        ld = [{"@context": "https://schema.org", "@type": "WebPage", "name": t, "description": d, "url": url, "inLanguage": re.search(r'<html[^>]*lang="([^"]+)"', s).group(1) if re.search(r'<html[^>]*lang="([^"]+)"', s) else 'da',
               "publisher": {"@type": "Organization", "name": "Wasla", "url": "https://wasla.dk/", "telephone": "+45 60 48 44 70"}},
              {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": crumbs}]
        s = s.replace('</head>', '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>\n</head>', 1)
    if s != o: open(f, 'w').write(s); seo.append(f)
print(len(seo), 'sider fik SEO-data:', ' '.join(seo))

# Responsive billeder: srcset ud fra de størrelser, der findes i media/px.
_px = {}
for fn in os.listdir('media/px'):
    m = re.match(r'(\d+)-(\d+)\.webp$', fn)
    if m: _px.setdefault(m.group(1), []).append(int(m.group(2)))
def _srcset(m):
    tag, pid, w = m.group(0), m.group(1), int(m.group(2))
    if 'srcset=' in tag: return tag
    ws = sorted(x for x in _px.get(pid, []) if x <= w)
    if len(ws) < 2: return tag
    ss = ', '.join(f'/media/px/{pid}-{x}.webp {x}w' for x in ws)
    return tag.replace('<img ', f'<img srcset="{ss}" sizes="(max-width: 700px) 100vw, 50vw" ', 1)
n = 0
for f in sorted(set(glob.glob('*.html') + glob.glob('*/*.html') + glob.glob('*/*/index.html'))):
    if f.startswith(('preview/', '_includes/')): continue
    s = o = open(f).read()
    s = re.sub(r'<img [^>]*src="/media/px/(\d+)-(\d+)\.webp"[^>]*>', _srcset, s)
    if s != o: open(f, 'w').write(s); n += 1
print(n, 'sider fik responsive billeder')
