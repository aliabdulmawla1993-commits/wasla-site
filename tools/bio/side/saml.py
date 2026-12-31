# Samler biografsiden ud fra den gamle side (git), ny scene, nyt udseende og ny kode
import subprocess,re
D='/home/claude/w/bio/side/'; g=subprocess.run(['git','-C','/home/claude/demoer','show','f025418b:cases/bio.html'],capture_output=True,text=True,check=True).stdout
def sk(a,b,n=1):
    global g
    assert g.count(a)==n,(g.count(a),a[:90]); g=g.replace(a,b)
sk('<title>Biograf – 3D billetkøb · Wasla case</title>','<title>Biograf: vælg plads i en 3D-sal · Wasla case</title>')
# scenen
a=g.index('<section class="hero" id="billetter">'); b=g.index('</section>',a)+len('</section>'); g=g[:a]+open(D+'scene.html',encoding='utf-8').read().strip()+g[b:]
# udseende: det gamle udseende for scenen ud, det nye ind
a=g.index('<style>\n.hero{position:relative'); b=g.index('</style>',a)+8; g=g[:a]+'<style>\n'+open(D+'css.txt',encoding='utf-8').read().strip()+'\n</style>'+g[b:]
# reglerne til telefon og tværs står efter kurven, så de vinder
a=g.index('<style>\n@media(max-width:600px){\n .top{position:relative}'); b=g.index('</style>',a)+8; g=g[:a]+'<style>\n'+open(D+'css2.txt',encoding='utf-8').read().strip()+'\n</style>\n'+g[b:].lstrip('\n')
# kode
a=g.index('<script src="/lib/three128.js"></script>'); b=g.index('<script src="/site.js',a)
g=g[:a]+'<script type="importmap">{"imports":{"three":"/lib/three160.js?v=745530"}}</script>\n<link rel="modulepreload" href="/lib/three160.js?v=745530"><link rel="modulepreload" href="/cases/bolig-3d-model.js?v=2"><link rel="modulepreload" href="/cases/bio-sal.js?v=2">\n<script src="/lib/tempo.js?v=ced14b"></script>\n<script type="module">\n'+open(D+'js.txt',encoding='utf-8').read().strip()+'\n</script>\n'+g[b:]
# overskrifter og tekster
sk('<div class="logo"><b>W</b><div>Wasla Biograf<small>Demo · København</small></div></div>','<div class="logo"><b>W</b><div>Wasla Biograf<small>Fiktiv demo</small></div></div>')
sk('<h2>Sædekort</h2><p>Tryk på en plads her eller i 3D. Lærredet er øverst.</p>','<h2>Sædekort</h2><p>Tryk på en plads her eller i salen. Lærredet er øverst.</p>')
sk('<h2>På plakaten</h2>\n  <p>Vælg en film – salen og lærredet skifter med det samme.</p>','<h2>På plakaten</h2>\n  <p>Tryk på en plakat. Så lukker forhænget, og filmen skifter. Alle seks film er lavet i Waslas egne 3D-verdener.</p>')
sk('<div class="note">Film, tider og priser er eksempler – i den rigtige løsning hentes de live fra jeres billetsystem.</div>','<div class="note">Film, tider og priser er opfundet. I den rigtige løsning hentes de fra jeres billetsystem.</div>')
sk('<div><b>3D</b><p>Gæsten ser salen og lærredet fra sin egen plads, før de betaler. Det giver færre fortrudte køb og mere tryghed.</p></div>','<div><b>Udsigten</b><p>Gæsten sidder på sin egen plads og ser filmen på lærredet, før de betaler. Så ved de, hvad de køber.</p></div>')
sk('<div><b>Premium</b><p>De bedste rækker og recliners sælger sig selv, når man kan se forskellen. Opgradering tilbydes direkte ved sædet.</p></div>','<div><b>Premium</b><p>Forskellen på række 2 og række 8 kan ses, og den bedre plads tilbydes med ét tryk.</p></div>')
sk('<div><b>Ét flow</b><p>Billet, snacks og betaling i samme køb, også med MobilePay. Kobles på jeres eget billetsystem.</p></div>','<div><b>Ét køb</b><p>Billet, popcorn og betaling samlet, også med MobilePay. Kobles på jeres eget billetsystem.</p></div>')
sk('<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="sheet">','<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="sheet"><button type="button" id="mluk" aria-label="Luk">×</button>')
sk('<p class="demo">Priser, snacks og betaling er eksempler i denne demo.</p>','<p class="demo">Priser, snacks og betaling er eksempler. Der trækkes ingen penge.</p>')
BESK='Sæt dig på din egen plads i en 3D-biograf, og se filmen derfra, før du køber billetten. Seks film fra Waslas egne 3D-verdener. En demo fra Wasla.'
sk('Wasla Biograf: vælg film og sæde i en 3D-sal og se lærredet fra netop din plads, før du køber billetten. En demo fra Wasla.',BESK,3)
sk('Biograf – 3D billetkøb · Wasla case','Biograf: vælg plads i en 3D-sal · Wasla case',2)
sk('https://wasla.dk/media/og/bio.jpg','https://wasla.dk/media/og/bio.jpg?v=2')
# modeller lavet af andre: listen hentes fra tøjbutikken, hvor filmen „Den sidste kunde" er optaget
import json,html
b=open('/home/claude/demoer/cases/butik-3d.html',encoding='utf-8').read(); m=re.search(r"const CRED=(\[\[.*?\]\]);",b,re.S); L=json.loads(m.group(1).replace("\\'","\u0001").replace('"','\\"').replace("'",'"').replace("\u0001","'"))
liste=' · '.join(f'<a href="https://sketchfab.com/3d-models/{i}" target="_blank" rel="noopener">„{html.escape(n,quote=False)}“ af {html.escape(af,quote=False)}</a>' for n,af,i in L)
sk('<footer><div class="wrap">','<footer><div class="wrap">\n  <details class="kred"><summary>3D-modeller i filmene, som andre har lavet</summary><p>Filmene er optaget i Waslas egne demoer. „Den sidste kunde“ foregår i tøjbutikken. Jonas har vi selv bygget, men tøjet, skoene og taskerne er lavet af andre (<a href="https://creativecommons.org/licenses/by/4.0/deed.da" target="_blank" rel="noopener">CC BY 4.0</a>). Vi har fjernet mærker, rettet nogle ærmer og sat nyt lys: '+liste+' · „Materials Variants Shoe“ af Khronos Group. Møbler, planter og lamper: Poly Haven (CC0). Robotten i „Når Klodsen lukker“: „Robot Expressive“ af Tomás Laulhé (CC0).</p></details>')
g=g.replace('Lad gæsterne se lærredet, før de køber','Lad gæsterne se filmen fra deres egen plads, før de køber')
open('/home/claude/demoer/cases/bio.html','w',encoding='utf-8').write(g); print('side',len(g))
