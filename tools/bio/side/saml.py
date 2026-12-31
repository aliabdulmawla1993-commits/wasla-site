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
# de særlige regler til telefon stod i to blokke; de ligger nu samlet i css.txt
a=g.index('<style>\n@media(max-width:600px){\n .top{position:relative}'); b=g.index('</style>',a)+8; g=g[:a]+g[b:].lstrip('\n')
# kode
a=g.index('<script src="/lib/three128.js"></script>'); b=g.index('<script src="/site.js',a)
g=g[:a]+'<script type="importmap">{"imports":{"three":"/lib/three160.js?v=745530"}}</script>\n<link rel="modulepreload" href="/lib/three160.js?v=745530"><link rel="modulepreload" href="/cases/bolig-3d-model.js?v=2"><link rel="modulepreload" href="/cases/bio-sal.js?v=1">\n<script src="/lib/tempo.js?v=ced14b"></script>\n<script type="module">\n'+open(D+'js.txt',encoding='utf-8').read().strip()+'\n</script>\n'+g[b:]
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
g=g.replace('Lad gæsterne se lærredet, før de køber','Lad gæsterne se filmen fra deres egen plads, før de køber')
open('/home/claude/demoer/cases/bio.html','w',encoding='utf-8').write(g); print('side',len(g))
