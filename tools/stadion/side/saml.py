# Samler stadionsiden: hovedet fra den gamle side (git), nyt udseende, ny krop og ny kode.  python3 saml.py
import subprocess,re
D='/home/claude/w/stadion/side/'; L=lambda n:open(D+n,encoding='utf-8').read().strip()
g=subprocess.run(['git','-C','/home/claude/demoer','show','7bbd852f:cases/stadion.html'],capture_output=True,text=True,check=True).stdout
skrift=re.search(r"<style>(@font-face.*?)</style>",g,re.S).group(1)
TI='Stadion: se banen fra din plads i 3D · Wasla case'; BE='Skriv jeres klub, og se tribunen vende kortene. Vælg en plads, og se banen derfra, før du køber billetten. En demo fra Wasla.'
ld=re.search(r'<script type="application/ld\+json">.*?</script>',g,re.S).group(0)
gt='Wasla Stadion – 3D billetvælger'; gb='Wasla Stadion: drej arenaen i 3D, vælg sektion og se banen fra din plads, før du køber billetten. En demo fra Wasla.'
assert gt in ld and gb in ld; ld=ld.replace(gt,TI).replace(gb,BE)
ud=f'''<!DOCTYPE html>
<html lang="da">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{TI}</title>
<meta name="description" content="{BE}">
<meta name="theme-color" content="#060912">
<link rel="preload" href="/fonts/barlow-condensed-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/inter-tight-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>{skrift}</style>
<style>
{L('css.txt')}
</style>
<link rel="canonical" href="https://wasla.dk/cases/stadion.html">
<meta property="og:title" content="{TI}">
<meta property="og:description" content="{BE}">
<meta property="og:url" content="https://wasla.dk/cases/stadion.html">
<meta property="og:type" content="website">
<meta property="og:image" content="https://wasla.dk/media/og/stadion.jpg?v=2">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:locale" content="da_DK">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script src="/config.js?v=4"></script>
{ld}
<script>window.WASLA_DEMO=1</script>
<script type="importmap">{{"imports":{{"three":"/lib/three160.js?v=745530"}}}}</script>
<link rel="modulepreload" href="/lib/three160.js?v=745530"><link rel="modulepreload" href="/cases/bolig-3d-model.js?v=2"><link rel="modulepreload" href="/cases/stadion-3d.js?v=2"><link rel="modulepreload" href="/cases/stadion-kamp.js?v=2"><link rel="modulepreload" href="/cases/stadion-data.js?v=2">
</head>
<body>
{L('krop.html')}
<script src="/lib/tempo.js?v=ced14b"></script>
<script type="module">
{L('js.txt')}
</script>
<script src="/site.js?v=9" defer></script>
</body>
</html>
'''
open('/home/claude/demoer/cases/stadion.html','w',encoding='utf-8').write(ud); print('side',len(ud))
