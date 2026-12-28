"""Bygger undersiderne til skabelonerne: skabeloner/<navn>-<side>.html. Kør fra repo-roden: python3 tools/sider/byg.py
Alt andet end teksterne (skrift, farver, hoved, fod) hentes fra skabeloner/<navn>.html, så rettelser dér følger med. Kan køres igen og igen.
Retter også menuen, mobilmenuen og "Se mere"-felterne på selve skabelonen (mellem <!--u--> og <!--/u-->)."""
import re,sys,json,glob,os
from html import escape as E
sys.path[:0]=['tools/sider','tools/ro']
import indhold1,indhold2,data
S={**indhold1.S,**indhold2.S}
T={t['id']:t for v in vars(data).values() if isinstance(v,list) and v and isinstance(v[0],dict) and 'id' in v[0] for t in v}
kr=lambda n:f'{n:,}'.replace(',','.')+' kr.'
# ekstra knap på enkelte undersider
EKSTRA={'husmodel-rummene.html':' <a class="btn ghost" href="/cases/indret-3d.html">Indret stuen i 3D</a>'}

def find(p,s,d=''):
    m=re.search(p,s,re.S); return m.group(0) if m else d
fejl=[]
for nr,(k,c) in enumerate(S.items()):
    f=f'skabeloner/{k}.html'; s=open(f,encoding='utf8').read(); t=T[k]
    s=re.sub(r'<!--u-->.*?<!--/u-->\n?','',s,flags=re.S)
    navn=t['name']; A,B,C=c['a'],c['b'],c['c']; ho=f'{k}.html'
    fa,fb,fc=[f'{k}-{x}.html' for x in(A[0],B[0],'kontakt')]
    nav=find(r'<nav class="menu".*?</nav>',s)
    links=re.findall(r'<a [^>]*?href="([^"]*)"[^>]*>(.*?)</a>',nav)
    cta=[l for l in links if re.search(r'#(book|bestil|kontakt)$',l[0])][-1]; ctah=ho+'#'+cta[0].split('#')[1]
    ekstra=[(ho+l[0],l[1]) for l in links if l[0]=='#tre-d' or l[0].endswith('.html#tre-d')]; ekstra=[(ho+'#tre-d',x[1]) for x in ekstra]
    sider=[(fa,A[1]),(fb,B[1])]+ekstra+[(fc,'Kontakt')]
    def menu(nu):
        a=lambda h,n:f'<a href="{h.replace(ho+"#","#") if nu==ho else h}"'+(' aria-current="page"' if h==nu else '')+f'>{n}</a>'
        return '<nav class="menu" aria-label="Menu">'+''.join(a(*x) for x in sider+[(ctah,cta[1])])+'</nav>', '<!--u--><nav class="umenu" aria-label="Sider">'+a(ho,'Forside')+''.join(a(*x) for x in sider)+'</nav><!--/u-->'
    # ---- selve skabelonen ----
    m,u=menu(ho); h=s.replace(nav,m).replace('</header>','</header>'+u,1)
    go=f'<!--u--><section class="sec"><div class="wrap"><div class="head fade"><h2>Se mere</h2></div><div class="ugo fade">'+''.join(f'<a href="{x}"><b>{E(b)}</b><span>{E(p)} →</span></a>' for x,b,p in((fa,A[1],A[2]),(fb,B[1],B[2]),(fc,'Kontakt','Åbningstider, vej og parkering.')))+'</div></div></section><!--/u-->\n'
    h=h.replace('</main>',go+'</main>',1); open(f,'w',encoding='utf8').write(h)
    # ---- fælles dele ----
    hoved=s[:s.index('<body')]; body=find(r'<body[^>]*>',s); ex=find(r'<div class="exbar".*?</div>',s)
    head=find(r'<div class="prog".*?</header>',s) or find(r'<header class="top">.*?</header>',s); fod=find(r'<footer class="foot">.*?</footer>',s); tag=find(r'<a class="wtag".*?</a>',s); js=find(r'<script src="/skab\.js.*?</script>',s)
    img=[]
    for x in re.findall(r'<img[^>]*?srcset="[^"]*"[^>]*>',s):
        ss=re.search(r'srcset="([^"]*)"',x).group(1); i=re.search(r'/px/([\w-]+?)-\d+\.webp',ss)
        if i and i.group(1) not in [y[0] for y in img]: img.append((i.group(1),ss,re.search(r' src="([^"]*)"',x).group(1)))
    def pic(n,sz='(max-width:860px) 92vw, 46vw',først=False):
        i=img[n%len(img)]; return f'<figure class="uph"><img srcset="{i[1]}" sizes="{sz}" src="{i[2]}" alt="" '+('fetchpriority="high"' if først else 'loading="lazy" decoding="async"')+'></figure>'
    def side(fil,titel,h1,intro,ind):
        d=hoved; besk=E(intro)
        d=re.sub(r'<title>.*?</title>',f'<title>{E(titel)} – {E(navn)} · Skabelon fra Wasla</title>',d); d=re.sub(r'<meta name="description" content="[^"]*">',lambda _:f'<meta name="description" content="{besk}"><meta name="robots" content="noindex,follow">',d)
        d=d.replace(f'/skabeloner/{k}.html',f'/skabeloner/{fil}'); d=re.sub(r'(og:title" content=")[^"]*',lambda m:m.group(1)+E(navn+' – '+h1),d); d=re.sub(r'(og:description" content=")[^"]*',lambda m:m.group(1)+besk,d)
        d=re.sub(r'<script type="application/ld\+json">.*?</script>\n?','',d,flags=re.S)
        m,u=menu(fil); hd=head.replace(nav,m).replace('class="brand" href="#"',f'class="brand" href="{ho}"')
        o=f'''{d}{body}
{ex}
{hd}{u}
<main>
<section class="uh"><div class="wrap"><div><p class="ucr"><a href="{ho}">{E(navn)}</a> / {E(titel)}</p><h1>{E(h1)}</h1></div><p>{E(intro)}</p></div></section>
{ind}
</main>
{fod}
{tag}
{js}
</body>
</html>
'''
        open('skabeloner/'+fil,'w',encoding='utf8').write(o)
    # ---- A: ydelser ----
    varer=[(g,*v) for g,vs in t['groups'] for v in vs]; ud=[]; sidst=None
    rent=re.sub(r'<[^>]+>',' ',s)
    for i,((g,n,kort,p),tx) in enumerate(zip(varer,A[4])):
        if n not in rent and n not in s: fejl.append((k,'vare',n))
        if p and kr(p) not in rent and str(p) not in s: fejl.append((k,'pris',n,p))
        pris=f'<span class="pr">{kr(p)}</span>' if p else f'<span class="pr">{E(kort)}</span>'; under=E(kort) if p else ''
        if g!=sidst and len(t['groups'])>1: ud.append(f'<h2 class="ug fade">{E(g)}</h2>')
        sidst=g
        ud.append(f'<article class="ui fade"><div><h3>{E(n)}</h3><span class="uk">{under}</span></div><p>{E(tx)}</p>{pris}</article>')
    par=f'<section class="sec" style="padding-top:0;border:0"><div class="wrap upar fade">{pic(1,"(max-width:860px) 92vw, 60vw",True)}{pic(2 if len(img)>2 else 0)}</div></section>'
    side(fa,A[1],A[2],A[3],par+f'\n<section class="sec"><div class="wrap uv">{"".join(ud)}<p style="margin:34px 0 0"><a class="btn" href="{ctah}">{cta[1]}</a>{EKSTRA.get(fa,"")}</p></div></section>\n<section class="sec"><div class="wrap"><div class="ugo fade"><a href="{fb}"><b>{E(B[1])}</b><span>{E(B[3])}</span></a><a href="{fc}"><b>Kontakt</b><span>Åbningstider, vej og parkering.</span></a><a href="{ctah}"><b>{cta[1]}</b><span>Det tager under et minut.</span></a></div></div></section>')
    # ---- B: det særlige ----
    v=nr%4; trin=''.join(f'<div><h3>{E(a)}</h3><p>{E(b)}</p></div>' for a,b in B[5])
    if v==3: midt=f'<section class="sec"><div class="wrap uspl fade">{pic(1)}<div><h2 style="margin-bottom:28px">{E(B[4])}</h2><div class="utr v0">{trin}</div></div></div></section>'
    else: midt=f'<section class="sec uwide" style="padding-top:0;border:0"><div class="wrap">{pic(1+nr%2,"92vw",True)}</div></section>\n<section class="sec"><div class="wrap"><div class="head fade"><h2>{E(B[4])}</h2></div><div class="utr v{v} fade">{trin}</div></div></section>'
    b=B[6]; q,valg,til=b[1],b[2],b[3]; mode=b[4] if len(b)>4 else ''
    enh=lambda p:kr(p) if p else 'Med i prisen'
    js_=E(json.dumps({'q':q[0],'v':valg,'t':til,'m':mode},ensure_ascii=False),quote=True)
    ber=f'<section class="sec"><div class="wrap"><div class="head fade"><h2>{E(b[0])}</h2><p>Træk i skyderen, og vælg til. Prisen regner sig selv ud.</p></div><div class="ube fade" data-c="{js_}"><div class="v"><fieldset><label class="ql" for="uq">{E(q[0])}: <span class="qn">{q[3]}</span></label><input id="uq" type="range" min="{q[1]}" max="{q[2]}" value="{q[3]}"></fieldset><fieldset><legend>Vælg</legend>'+''.join(f'<label class="o"><input type="radio" name="uv" value="{i}"{" checked" if not i else ""}><span>{E(n)}</span><b>{enh(p)}</b></label>' for i,(n,p) in enumerate(valg))+'</fieldset>'+('<fieldset style="margin:0"><legend>Tilvalg</legend>'+''.join(f'<label class="o"><input type="checkbox" value="{i}"><span>{E(n)}</span><b>{enh(p)}{" pr. stk." if x=="stk" and p else ""}</b></label>' for i,(n,p,x) in enumerate(til))+'</fieldset>' if til else '')+f'</div><div class="h" aria-live="polite"><p>Jeres pris</p><output class="t">–</output><p class="d"></p><button type="button" class="send">Send forespørgsel</button><p class="dm" hidden>Det her er et eksempel, så intet er sendt.</p></div></div></div></section>'
    faq=f'<section class="sec"><div class="wrap"><div class="head fade"><h2>Det spørger folk om</h2></div><div class="ufaq fade">'+''.join(f'<div><h3>{E(a)}</h3><p>{E(x)}</p></div>' for a,x in B[7])+'</div></div></section>'
    side(fb,B[1],B[2],B[3],midt+'\n'+ber+'\n'+faq)
    # ---- C: kontakt ----
    info=find(r'<div class="info">.*?</dl>',s); dl=find(r'<dl>.*?</dl>',info); adr=re.search(r'Find os</h3><p class="mut">(.*?)</p>',s,re.S); adr=adr.group(1) if adr else 'Eksempelvej 1'
    x0=[150,430,300,520][nr%4]; y0=[120,210,150,190][(nr//4)%4]
    kort=f'<svg class="umap" viewBox="0 0 680 330" role="img" aria-label="Tegnet kort med en markering, hvor {E(navn)} ligger"><g fill="none" stroke="var(--line)" stroke-linecap="round"><path stroke-width="26" d="M-10 {y0+34}H700"/><path stroke-width="20" d="M{x0-70} -10V340M{(x0+240)%640} -10V340"/><path stroke-width="12" d="M-10 {(y0+150)%300}C200 {(y0+120)%300} 400 {(y0+190)%300} 700 {(y0+140)%300}M{(x0+400)%660} -10V340"/></g><g fill="var(--ac)"><path d="M{x0} {y0+18}c-20-26-30-38-30-54a30 30 0 1 1 60 0c0 16-10 28-30 54z"/><circle cx="{x0}" cy="{y0-36}" r="11" fill="var(--ac-tx)"/></g><text x="{x0+42 if x0<340 else x0-42}" y="{y0-28}"{"" if x0<340 else ' text-anchor="end"'} fill="var(--tx)" font-family="var(--hf)" font-size="25" font-weight="700">{E(navn)}</text></svg>'
    side(fc,'Kontakt','Skriv, ring eller kom forbi.',f'{t["owner"].split(",")[0]} læser beskederne og svarer inden for én hverdag.' if t['owner'] not in('Bestyrelsen','Rådgiverne i salgspavillonen') else 'Vi svarer på alle beskeder inden for én hverdag.',f'''<section class="sec" style="padding-top:0;border:0"><div class="wrap uko"><div class="fade"><h2 style="margin-bottom:20px">Åbningstider</h2>{dl}<h2 style="margin-bottom:12px">Adresse</h2><p style="font-size:18px;line-height:1.6">{adr}</p></div>
<form class="uform fade"><h2>Skriv til os</h2><label>Navn<input name="navn" autocomplete="name" required></label><label>Telefon eller mail<input name="kontakt" required></label><label>Hvad kan vi hjælpe med?<textarea name="besked" rows="4" required></textarea></label><button class="btn" type="submit">Send besked</button><p class="unote">Eksempel: Beskeden bliver ikke sendt.</p></form></div></section>
<section class="sec"><div class="wrap"><div class="head fade"><h2>Find vej</h2></div><div class="fade" style="margin-bottom:34px">{kort}</div><div class="ufaq fade">{"".join(f"<div><h3>{E(a)}</h3><p>{E(b)}</p></div>" for a,b in C)}</div></div></section>''')
print(len(S),'skabeloner,',len(S)*3,'undersider'); [print('TJEK',x) for x in fejl]
