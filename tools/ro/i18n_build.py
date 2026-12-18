# Bygger /en/ og /ar/ ud fra den danske index.html. Kør efter home.py.
import os, re, sys, html as H
sys.path.insert(0, os.path.dirname(__file__))
from i18n import T, A, META
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
src = open(os.path.join(ROOT, 'index.html')).read()

def tr_text(s, k):
    def rep(m):
        raw = m.group(1)
        key = H.unescape(raw.strip())
        if key in T:
            new = H.escape(T[key][k], quote=False)
            lead = raw[:len(raw) - len(raw.lstrip())]; tail = raw[len(raw.rstrip()):]
            return '>' + lead + new + tail + '<'
        return m.group(0)
    # oversæt kun uden for <script> og <style>
    parts = re.split(r'(<script.*?</script>|<style.*?</style>)', s, flags=re.S)
    for i in range(0, len(parts), 2):
        parts[i] = re.sub(r'>([^<>]+)<', rep, parts[i])
        parts[i] = re.sub(r'(placeholder|aria-label|alt|title)="([^"]+)"',
                          lambda m: f'{m.group(1)}="{H.escape(T.get(m.group(2), A.get(m.group(2), (m.group(2), m.group(2))))[k] if (m.group(2) in T or m.group(2) in A) else m.group(2))}"', parts[i])
    return ''.join(parts)

def absolutize(s):
    def fix(m):
        attr, q, url = m.group(1), m.group(2), m.group(3)
        if re.match(r'^(https?:|/|#|mailto:|tel:|data:|javascript:|\{)', url): return m.group(0)
        return f'{attr}={q}/{url}'
    return re.sub(r'\b(href|src)=(["\'])([^"\']*)', fix, s)

for lang, k in (('en', 0), ('ar', 1)):
    m = META[lang]
    s = tr_text(src, k)
    s = absolutize(s)
    s = s.replace('<html lang="da"', f'<html lang="{lang}"' + (' dir="rtl"' if lang == 'ar' else ''), 1)
    s = re.sub(r'<title>[^<]*</title>', f'<title>{H.escape(m["title"])}</title>', s, 1)
    s = re.sub(r'<meta name="description" content="[^"]*"', f'<meta name="description" content="{H.escape(m["desc"])}"', s, 1)
    s = re.sub(r'<meta property="og:title" content="[^"]*"', f'<meta property="og:title" content="{H.escape(m["ogt"])}"', s, 1)
    s = re.sub(r'<meta property="og:description" content="[^"]*"', f'<meta property="og:description" content="{H.escape(m["ogd"])}"', s, 1)
    s = s.replace('<meta property="og:url" content="https://wasla.dk/"', f'<meta property="og:url" content="https://wasla.dk/{lang}/"', 1)
    s = s.replace('<meta property="og:locale" content="da_DK"', f'<meta property="og:locale" content="{m["loc"]}"', 1)
    s = s.replace('<link rel="canonical" href="https://wasla.dk/">', f'<link rel="canonical" href="https://wasla.dk/{lang}/">', 1)
    if lang == 'ar':
        s = s.replace('</head>', '<style>body{font-family:"Schibsted Grotesk","Noto Sans Arabic",Tahoma,system-ui,sans-serif}.hero h1,h1,h2{letter-spacing:0!important;line-height:1.15!important}.marq div{direction:ltr}</style>\n</head>', 1)
    os.makedirs(os.path.join(ROOT, lang), exist_ok=True)
    open(os.path.join(ROOT, lang, 'index.html'), 'w').write(s)
    # rapport over tekst, der ikke blev oversat
    body = re.sub(r'<script.*?</script>|<style.*?</style>', '', s[s.index('<body'):], flags=re.S)
    left = [t.strip() for t in re.findall(r'>([^<>]+)<', body) if re.search(r'[æøåÆØÅ]|\b(og|til|jeres|med|på|det)\b', t)]
    print(lang, 'ikke oversat:', len(left), left[:15])
