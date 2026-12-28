"""Udtale og ordtider til den danske fortællerstemme (fælles)."""
import re, edge_tts
SAY = [("(AS)","alejhi salaam"),("Yaqub","Jakub"),("Yusuf","Jusuf"),("Yunus","Junus"),("Yahya","Jahja"),("Ayyub","Ajjub"),("Sulayman","Sulejman"),("Zakariya","Sakarija"),("Ilyas","Iljas"),
 ("Shu'ayb","Sjuajb"),("Hudhud","Huudhuud"),("Hud","Huud"),("Lut","Luut"),("Ishaq","Ishaak"),("Al-Yasa'","Al-Jasa"),("Dhul-Kifl","Dul-Kifl"),("Jalut","Djaluut"),("Jibril","Djibriil"),
 ("Hajar","Haadjar"),("Kaaba","Kaba"),("Farao","Faarao"),("Nuh","Nuuh"),("Ba'l","Baal"),("Madyan","Madjan"),("al-Judi","al-Djudi"),("'Ad","Aad"),("Shaytan","Sjejtan"),("Qibla","Kibla"),("Luqman","Lukmaan"),
 ("Dawud","Dauud"),("Makkah","Makka"),("Madinah","Madina"),("alayhi","alejhi"),("SubhanAllah","Subhaan-Allah"),("Eid","Iid"),("jinn","djinn"),("ishrah","isjrah"),("Nour","Nuur"),("\ufdfa","salla Allahu alejhi wa sallam")]
def sig(ord_):
    for a, b in SAY:
        if a in ord_:
            i = ord_.index(a); foer = ord_[:i]; efter = ord_[i+len(a):]
            if not re.search(r"[A-Za-zÆØÅæøå]$", foer) and re.match(r"(s|en|ens)?([^A-Za-zÆØÅæøå]|$)", efter): return foer + b + efter
    return ord_
def tale(t):
    """liste med ét udtalt stykke pr. synligt ord; tegn uden bogstaver (fx måne-emoji) læses ikke op"""
    return [sig(o) if re.search(r"[0-9A-Za-zÆØÅæøåÉé\ufdfa]", o) else '' for o in t.split()]
async def lav(tekst, v, rate, pitch, f, dele):
    lyd = b''; g = []
    async for c in edge_tts.Communicate(tekst, v, rate=rate, pitch=pitch, boundary='WordBoundary').stream():
        if c['type'] == 'audio': lyd += c['data']
        elif c['type'] == 'WordBoundary': g.append((c['offset'] / 1e4, c['text']))
    if len(lyd) < 1000: raise ValueError('tom lyd')
    open(f, 'wb').write(lyd)
    if dele is None: return None
    n = lambda x: re.sub(r"[^0-9a-zæøåé]", '', x.lower())
    ud = [None] * len(dele); j = 0
    pos = [(i, n(w)) for i, d in enumerate(dele) for w in d.split() if n(w)]
    for ms, w in g:
        w = n(w)
        if not w: continue
        for k in range(j, min(j + 5, len(pos))):
            if w in pos[k][1] or pos[k][1] in w:
                if ud[pos[k][0]] is None: ud[pos[k][0]] = round(ms)
                j = k if pos[k][1] != w and w in pos[k][1] else k + 1; break
    sidst = 0
    for i, x in enumerate(ud):
        if x is None: ud[i] = sidst
        else: sidst = x
    return ud
