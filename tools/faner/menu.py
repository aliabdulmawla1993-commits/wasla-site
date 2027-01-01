"""Menuen, sidefoden og adresserne på alle Waslas egne sider. Ret her, og kør tools/faner/byg.py."""
import html

SPROG = ('da', 'en', 'ar')
ROD = {'da': '/', 'en': '/en/', 'ar': '/ar/'}
TLF, WA = 'tel:+4560484470', 'https://wa.me/4560484470'

# hver side: adressen på dansk, engelsk og arabisk
S = {
    'forside': ('/', '/en/', '/ar/'),
    'hjemmesider': ('/hjemmesider/', '/en/websites/', '/ar/websites/'),
    'drift': ('/drift-af-hjemmeside/', '/en/website-care/', '/ar/website-care/'),
    'tjek': ('/tjek/', '/en/free-check/', '/ar/free-check/'),
    'ydelser': ('/ydelser/', '/en/services/', '/ar/services/'),
    'google': ('/google-profil/', '/en/google-profile/', '/ar/google-profile/'),
    'some': ('/some.html', '/en/social-media/', '/ar/social-media/'),
    'foto': ('/foto-og-video/', '/en/photo-video/', '/ar/photo-video/'),
    'kort': ('/anmeldelseskort/', '/en/review-cards/', '/ar/review-cards/'),
    'telefon': ('/ai-telefon/', '/en/ai-phone/', '/ar/ai-phone/'),
    'chat': ('/ai-chat/', '/en/ai-chat/', '/ar/ai-chat/'),
    'bog': ('/bogfoering/', '/en/bookkeeping/', '/ar/bookkeeping/'),
    'brancher': ('/brancher/', '/en/industries/', '/ar/industries/'),
    'eksempler': ('/skabeloner.html', '/en/examples/', '/ar/examples/'),
    'cases': ('/cases/', '/en/cases/', '/ar/cases/'),
    'priser': ('/priser/', '/en/prices/', '/ar/prices/'),
    'om': ('/om/', '/en/about/', '/ar/about/'),
    'kontakt': ('/kontakt/', '/en/contact/', '/ar/contact/'),
    'qr': ('/qr-menu/', '/qr-menu/?l=en', '/qr-menu/?l=ar'),
    '3d': ('/hjemmeside-til-ejendomsmaegler/', '/cases/bolig-3d.html#l=en', '/cases/bolig-3d.html#l=ar'),
}
# sider, der kun findes på dansk (eller er fælles for alle sprog)
S.update({n: (s,) * 3 for n, s in {
    'merch': '/merch.html', 'guide': '/hvad-koster-en-hjemmeside/', 'frisoer': '/hjemmeside-til-frisoer/', 'restaurant': '/hjemmeside-til-restaurant/',
    'butik': '/hjemmeside-til-butik/', 'maegler': '/hjemmeside-til-ejendomsmaegler/', 'koereskole': '/hjemmeside-til-koereskole/', 'sprogpriser': '/alt.html',
    'vilkaar': '/handelsbetingelser.html', 'privat': '/privatliv.html', 'sammen': '/sammen.html', 'sikker': '/case-sikkertrafikant/', 'saelg': '/saelg-selv/',
}.items()})


def u(navn, l): return S[navn][SPROG.index(l)]


# navn og lille linje (prisen) i menuen
N = {
    'hjemmesider': (('Få lavet en hjemmeside', 'fra 9.495 kr.'), ('Get a website', 'from DKK 9,495'), ('احصل على موقع', 'من 9.495 كرونة')),
    'drift': (('Drift af jeres side', 'fra 245 kr./md.'), ('Website care', 'from DKK 245/month'), ('تشغيل موقعك الحالي', 'من 245 كرونة شهريًا')),
    'tjek': (('Gratis tjek af jeres side', '30 sekunder'), ('Free website check', '30 seconds'), ('فحص مجاني لموقعك', '30 ثانية')),
    'guide': (('Hvad koster en hjemmeside?', 'prisguide'), ('What does a website cost?', 'guide in Danish'), ('كم يكلف الموقع؟', 'دليل بالدنماركية')),
    'google': (('Google-profil', '1.795 kr./md.'), ('Google profile', 'DKK 1,795/month'), ('ملف جوجل التجاري', '1.795 كرونة شهريًا')),
    'some': (('Sociale medier', 'fra 795 kr./md.'), ('Social media', 'from DKK 795/month'), ('وسائل التواصل', 'من 795 كرونة شهريًا')),
    'foto': (('Foto og video', 'fra 2.395 kr.'), ('Photo and video', 'from DKK 2,395'), ('تصوير وفيديو', 'من 2.395 كرونة')),
    'kort': (('Anmeldelseskort', 'med i pakkerne'), ('Review cards', 'included in packages'), ('بطاقات التقييم', 'ضمن الباقات')),
    'telefon': (('AI-telefon', '1.795 kr./md.'), ('AI phone', 'DKK 1,795/month'), ('مجيب هاتفي ذكي', '1.795 كرونة شهريًا')),
    'chat': (('AI-chat', '1.195 kr./md.'), ('AI chat', 'DKK 1,195/month'), ('دردشة ذكية', '1.195 كرونة شهريًا')),
    'bog': (('Bogføring', 'fra 2.395 kr./md.'), ('Bookkeeping', 'from DKK 2,395/month'), ('مسك الدفاتر', 'من 2.395 كرونة شهريًا')),
    'qr': (('QR-menu', '1.995 kr. + 95 kr./md.'), ('QR menu', 'DKK 1,995 + 95/month'), ('قائمة طعام QR', '1.995 + 95 كرونة شهريًا')),
    'merch': (('Tryk og merch', 'på vej'), ('Print and merch', 'coming soon'), ('طباعة ومنتجات', 'قريبًا')),
    '3d': (('Boliger i 3D', '1.995 kr. pr. bolig'), ('Homes in 3D', 'DKK 1,995 per home'), ('منازل ثلاثية الأبعاد', '1.995 كرونة للمنزل')),
    'frisoer': (('Frisør og salon', ''), ('Hairdressers', ''), ('صالونات الحلاقة', '')),
    'restaurant': (('Restaurant og café', ''), ('Restaurants and cafés', ''), ('المطاعم والمقاهي', '')),
    'butik': (('Butik og webshop', ''), ('Shops', ''), ('المتاجر', '')),
    'maegler': (('Ejendomsmægler', ''), ('Estate agents', ''), ('وكلاء العقارات', '')),
    'koereskole': (('Køreskole og kurser', ''), ('Driving schools', ''), ('مدارس القيادة', '')),
    'brancher': (('Alle 32 brancher', ''), ('All 32 industries', ''), ('كل المجالات الـ32', '')),
}
# fanerne: navn, og hvad der ligger under: [(overskrift, [sider])]
FANER = {
    'hjemmesider': (('Hjemmesider', 'Websites', 'المواقع'), [(None, ['hjemmesider', 'drift', 'tjek', 'guide'])]),
    'ydelser': (('Ydelser', 'Services', 'الخدمات'), [
        (('Flere kunder', 'More customers', 'عملاء أكثر'), ['google', 'some', 'foto', 'kort']),
        (('Mindre arbejde', 'Less work', 'عمل أقل'), ['telefon', 'chat', 'bog']),
        (('Hos jer', 'At your place', 'في مكانك'), ['qr', '3d', 'merch'])]),
    'brancher': (('Brancher', 'Industries', 'المجالات'), [(None, ['frisoer', 'restaurant', 'butik', 'maegler', 'koereskole', 'brancher'])]),
    'eksempler': (('Eksempler', 'Examples', 'أمثلة'), None),
    'cases': (('Cases', 'Cases', 'أعمالنا'), None),
    'priser': (('Priser', 'Prices', 'الأسعار'), None),
    'om': (('Om', 'About', 'من نحن'), None),
}
AAR = 2027  # årstallet i sidefoden på alle sider
FIRMA = 'Wasla v/ Ali Abdulmawla · Sorgenfrigårdsvej 78, 2800 Kongens Lyngby · aliabdulmawla1993@gmail.com'  # navn, adresse, e-mail og CVR på én linje. Vises i sidefoden på alle sider, når den er udfyldt
TRE_I_EN = ('qr',)  # sider med alle tre sprog i samme fil (?l=en og ?l=ar): de får tre menuer og tre sidefødder, og sidens egen kode viser den rigtige
KUN_DANSK = ('frisoer', 'restaurant', 'butik', 'maegler', 'koereskole')  # branchesiderne findes kun på dansk: på engelsk og arabisk er Brancher en fane uden undersider
X = {
    'da': dict(menu='Menu', hjem='Wasla forside', under='Vis sider under ', book='Book en snak', skriv='Send en besked', ord='Wasla er arabisk og betyder forbindelse.',
               hjemmesider='Hjemmesider', ydelser='Ydelser', wasla='Wasla', steder='Webdesigner i', guider='Godt at vide', wa='WhatsApp',
               fine=f'© {AAR} Wasla · wasla.dk · Fotos i eksemplerne er fra Pexels.',
               g=[('guide', 'Hvad koster en hjemmeside?'), ('sikker', 'Case: SikkerTrafikant'), ('saelg', 'Sælg bolig uden mægler'), ('sammen', 'Sådan arbejder vi')],
               rest=[('om', 'Om Wasla'), ('cases', 'Cases'), ('eksempler', '33 eksempler'), ('priser', 'Priser og pakker'), ('sprogpriser', 'Priser på fem sprog'), ('vilkaar', 'Handelsbetingelser'), ('privat', 'Privatlivspolitik')]),
    'en': dict(menu='Menu', hjem='Wasla home', under='Show pages under ', book='Book a chat', skriv='Send a message', ord='Wasla is Arabic for connection.',
               hjemmesider='Websites', ydelser='Services', wasla='Wasla', steder='', guider='In Danish', wa='WhatsApp',
               fine=f'© {AAR} Wasla · wasla.dk · Photos in the examples are from Pexels.',
               g=[('guide', 'What does a website cost?'), ('sikker', 'Case: SikkerTrafikant'), ('saelg', 'Sell your home yourself')],
               rest=[('om', 'About Wasla'), ('cases', 'Cases'), ('eksempler', '33 examples'), ('priser', 'Prices and packages'), ('sprogpriser', 'Prices in five languages'), ('vilkaar', 'Terms of sale (Danish)'), ('privat', 'Privacy policy (Danish)')]),
    'ar': dict(menu='القائمة', hjem='Wasla، الصفحة الرئيسية', under='اعرض صفحات ', book='احجز محادثة', skriv='أرسل رسالة', ord='وصلة كلمة عربية تعني التواصل.',
               hjemmesider='المواقع', ydelser='الخدمات', wasla='وصلة', steder='', guider='بالدنماركية', wa='واتساب',
               fine=f'© {AAR} وصلة · wasla.dk · صور الأمثلة من Pexels.',
               g=[('guide', 'كم يكلف الموقع؟'), ('sikker', 'دراسة حالة: SikkerTrafikant'), ('saelg', 'بع منزلك بنفسك')],
               rest=[('om', 'من نحن'), ('cases', 'أعمالنا'), ('eksempler', '33 مثالًا'), ('priser', 'الأسعار والباقات'), ('sprogpriser', 'الأسعار بخمس لغات'), ('vilkaar', 'شروط البيع (بالدنماركية)'), ('privat', 'سياسة الخصوصية (بالدنماركية)')]),
}
BYER = [('lyngby', 'Lyngby'), ('gentofte', 'Gentofte'), ('virum', 'Virum'), ('holte', 'Holte'), ('hellerup', 'Hellerup'), ('bagsvaerd', 'Bagsværd'), ('soeborg', 'Søborg'), ('naerum', 'Nærum'), ('birkeroed', 'Birkerød')]
LOGO = '<svg width="34" height="22" viewBox="0 0 34 22" aria-hidden="true"><path d="M5 16 C 11 2, 23 2, 29 16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="5" cy="16" r="4.5" fill="currentColor"/><circle cx="29" cy="16" r="4.5" fill="#ffb07c"/></svg>'
PIL = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
e = lambda s: html.escape(s, quote=False)
a = lambda s: html.escape(s, quote=True)
NU = ' aria-current="page"'


def under(navn, l):
    """Det, der ligger under en fane på det sprog."""
    g = FANER[navn][1]
    if not g or (navn == 'brancher' and l != 'da'): return None
    return [(o, [x for x in liste if l == 'da' or x not in KUN_DANSK]) for o, liste in g]


def nav(l, her=None, alle=False):
    """Menuen. her er sidens navn i S; fanen over den bliver markeret. alle: siden skifter selv sprog, så menuen findes på alle tre."""
    i, ud = SPROG.index(l), []
    for navn, (titel, _) in FANER.items():
        t, grupper = titel[i], under(navn, l)
        inde = [x for _, g in (grupper or []) for x in g]
        nu = NU if her == navn else (' class="her"' if her in inde else '')
        link = f'<a href="{a(u(navn, l))}"{nu}>{e(t)}</a>'
        if not grupper: ud.append(link); continue
        nr = f'mp-{navn}' + (f'-{l}' if alle else '')
        kol = ''
        for ov, g in grupper:
            punkter = ''.join(f'<a href="{a(u(x, l))}"{NU if x == her else ""}><b>{e(N[x][i][0])}</b>' + (f'<span>{e(N[x][i][1])}</span>' if N[x][i][1] else '') + '</a>' for x in g)
            kol += '<div>' + (f'<p>{e(ov[i])}</p>' if ov else '') + punkter + '</div>'
        ud.append(f'<div class="mi">{link}<button type="button" aria-expanded="false" aria-controls="{nr}" aria-label="{a(X[l]["under"] + t)}">{PIL}</button><div class="mp{" bred" if len(grupper) > 1 else ""}" id="{nr}">{kol}</div></div>')
    m = f' data-l="{l}" lang="{l}" dir="{"rtl" if l == "ar" else "ltr"}"' + ('' if l == 'da' else ' hidden') if alle else ''
    return f'<nav class="menu faner" aria-label="{a(X[l]["menu"])}"{m}>{"".join(ud)}</nav>'


def top(l, her=None, pille=None, alle=False):
    menu = '\n'.join(nav(x, her, True) for x in SPROG) if alle else nav(l, her)
    return (f'<header class="top"><div class="wrap">\n<a class="logo" href="{ROD[l]}" aria-label="{a(X[l]["hjem"])}">{LOGO}Wasla</a>\n{menu}\n'
            f'<a class="pill" href="{a(pille or u("kontakt", l))}"{" data-t=" + chr(34) + "m6" + chr(34) if alle else ""}>{e(X[l]["book"])}</a>\n</div></header>')


def fod(l, her=None, stor=False, fine=None, sti=''):
    """Sidefoden. sti er en side under her, fx cases/<kunde>/, når den findes på alle tre sprog."""
    x, i = X[l], SPROG.index(l)
    li = lambda navne: ''.join(f'<a href="{a(u(n, l))}">{e(N[n][i][0])}</a>' for n in navne)
    par = lambda liste: ''.join(f'<a href="{a(u(n, l))}">{e(t)}</a>' for n, t in liste)
    tlf = '60 48 44 70' if l == 'da' else '<bdi dir="ltr">+45 60 48 44 70</bdi>'
    kol = [f'<div class="fw"><b>Wasla</b><span class="mut">{e(x["ord"])}</span><a href="{TLF}">{tlf}</a><a href="{WA}" target="_blank" rel="noopener">{e(x["wa"])}</a><a href="{a(u("kontakt", l))}">{e(x["skriv"])}</a></div>',
           f'<div><b>{e(x["ydelser"])}</b>{li([n for _, g in FANER["ydelser"][1] for n in g])}</div>',
           f'<div><b>{e(x["hjemmesider"])}</b>{li(["hjemmesider", "drift", "tjek"] + (list(KUN_DANSK) if l == "da" else []) + ["brancher"])}</div>']
    if x['steder']: kol.append(f'<div><b>{e(x["steder"])}</b>' + ''.join(f'<a href="/webdesigner-{s}/">{n}</a>' for s, n in BYER) + '</div>')
    kol.append(f'<div><b>{e(x["guider"])}</b>{par(x["g"])}</div>')
    kol.append(f'<div><b>{e(x["wasla"])}</b>{par(x["rest"])}</div>')
    andre = her if her in S and len(set(S[her])) == 3 and her not in TRE_I_EN else 'forside'
    sprog = ' · '.join(f'<a href="{a(u(andre, s) + sti)}" hreflang="{s}" lang="{s}">{n}</a>' for s, n in (('da', 'Dansk'), ('en', 'English'), ('ar', 'العربية')))
    return ('<footer class="foot dark ff"><div class="wrap">\n' + ('<div class="mega" aria-hidden="true">Wasla</div>\n' if stor else '') +
            f'<div class="fk n{len(kol)}">{"".join(kol)}</div>\n<p class="fine langs">{sprog}</p>\n' + (f'<p class="fine"><bdi>{e(FIRMA)}</bdi></p>\n' if FIRMA else '') + f'<p class="fine">{fine or e(x["fine"])}</p>\n</div></footer>')
