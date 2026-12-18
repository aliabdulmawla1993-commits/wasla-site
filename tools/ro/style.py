# Hver skabelon får sin egen personlighed: tema (layout), skrifter og farver.
# tema: poster, editorial, warm, dark, playful, luxe, brutal
# (tema, overskrift-font, brødtekst-font, bg, tekst, accent, tekst-på-accent, accent2, ekstra)
S = {
 'restaurant': ('editorial', 'Playfair Display', 'Work Sans', '#f3ebe0', '#2b1a12', '#9c3d1c', '#fff', '#d9a441', {}),
 'pizza':      ('poster', 'Anton', 'Work Sans', '#f4e9d8', '#1c1a17', '#d2321f', '#fff', '#2e6b3a', {'sticker': '450°'}),
 'burger':     ('poster', 'Bebas Neue', 'Archivo', '#ffd23f', '#111111', '#111111', '#ffd23f', '#e63b2e', {'sticker': 'Smash!'}),
 'taco':       ('poster', 'Bowlby One', 'Rubik', '#1f5c4a', '#fbe9d2', '#ff7aa8', '#1b1b1b', '#ffc93c', {'sticker': '3 for 99', 'h1k': .74}),
 'konditori':  ('warm', 'Fraunces', 'Nunito Sans', '#fbeef0', '#4a2a2a', '#c2566f', '#fff', '#7a4a35', {'script': 'Bagt i nat'}),
 'kaffe':      ('warm', 'DM Serif Display', 'DM Sans', '#efe6da', '#2a1d16', '#6b3f26', '#fff', '#c48a52', {'script': 'Ristet i går'}),
 'julelatte':  ('playful', 'Bricolage Grotesque', 'Bricolage Grotesque', '#b3261e', '#fff6ea', '#fff6ea', '#b3261e', '#f5c542', {'sticker': 'Kun i dec.'}),
 'jul':        ('warm', 'Fraunces', 'Nunito Sans', '#0f3b2c', '#f6eedd', '#d7a742', '#10261d', '#e05a47', {'script': 'Glædelig jul'}),
 'gourmet':    ('editorial', 'Cormorant Garamond', 'Jost', '#14120f', '#ece4d6', '#c9a45c', '#14120f', '#7d6a4a', {}),
 'sodavand':   ('playful', 'Bricolage Grotesque', 'Bricolage Grotesque', '#d7f25c', '#1b1440', '#6c3bff', '#fff', '#ff5fa2', {'sticker': 'Dansk brus'}),
 'frisor':     ('brutal', 'Space Grotesk', 'Space Mono', '#ece9e2', '#121212', '#121212', '#ece9e2', '#ff4d2e', {}),
 'skonhed':    ('luxe', 'Cormorant Garamond', 'Jost', '#f4ebe6', '#3d2e2a', '#a26b5b', '#fff', '#d8bfb3', {}),
 'sauna':      ('dark', 'Syne', 'Inter', '#161412', '#efe7dc', '#ff7a3d', '#161412', '#ffb46b', {}),
 'vaskeri':    ('playful', 'Nunito', 'Nunito', '#dff1ff', '#0d2a4a', '#1f6fff', '#fff', '#ffd34d', {'sticker': 'Hentes & bringes'}),
 'skraedder':  ('editorial', 'Libre Baskerville', 'Karla', '#f1eee8', '#1d2433', '#1d2433', '#f1eee8', '#a3342b', {}),
 'smykker':    ('luxe', 'Italiana', 'Jost', '#faf7f2', '#1a1a1a', '#1a1a1a', '#faf7f2', '#b8925a', {}),
 'ur':         ('dark', 'Marcellus', 'Inter', '#0e1a2b', '#e9e2d0', '#c8a35a', '#0e1a2b', '#7f93ad', {}),
 'cykel':      ('playful', 'Archivo Black', 'Archivo', '#fff3e3', '#14213d', '#ff6b1a', '#fff', '#2ec4b6', {'sticker': 'Samme dag'}),
 'bil':        ('dark', 'Barlow Condensed', 'Barlow', '#0b0b0c', '#f2f2f2', '#e10600', '#fff', '#8a8a8a', {'upper': True}),
 'hifi':       ('dark', 'Space Grotesk', 'Space Grotesk', '#1a1713', '#efe3cc', '#f2a93b', '#1a1713', '#9b7b4b', {}),
 'mobler':     ('warm', 'Fraunces', 'Inter', '#ece5d8', '#2d2a24', '#6e7d4f', '#fff', '#b0643c', {'script': 'Lavet i Danmark'}),
 'mode':       ('editorial', 'Bodoni Moda', 'Inter', '#f6f4f0', '#111111', '#111111', '#f6f4f0', '#d43c2c', {}),
 'sneaker':    ('poster', 'Anton', 'Inter', '#1d3cff', '#ffffff', '#d7ff3a', '#111', '#111111', {'sticker': 'Drop fredag'}),
 'parfume':    ('luxe', 'Cormorant Garamond', 'Jost', '#f6e6e4', '#3a2328', '#8e3b4e', '#fff', '#d9a7a9', {}),
 'dyk':        ('dark', 'Unbounded', 'Inter', '#062a3a', '#e6f6f7', '#39d0c7', '#062a3a', '#8fd8ff', {}),
 'koreskole':  ('playful', 'Archivo Black', 'Archivo', '#ffd400', '#111111', '#111111', '#ffd400', '#1e5eff', {'sticker': 'Bestå 1. gang'}),
 'kursus':     ('brutal', 'Space Grotesk', 'Space Grotesk', '#f5f2ea', '#111111', '#2140ff', '#fff', '#ffcf3f', {}),
 'fodbold':    ('poster', 'Bebas Neue', 'Barlow', '#0d5a32', '#ffffff', '#f2c230', '#111', '#ffffff', {'sticker': 'Gratis prøve'}),
 'studie':     ('dark', 'Syne', 'Inter', '#0a0a0a', '#f3f3f3', '#c6ff3d', '#0a0a0a', '#7a7a7a', {}),
 'bureau':     ('brutal', 'Space Grotesk', 'Space Mono', '#ffffff', '#111111', '#ff4d2e', '#fff', '#111111', {}),
 'husmodel':   ('editorial', 'DM Serif Display', 'Inter', '#f3f1ec', '#1f2a2e', '#2f4a52', '#fff', '#b48a5a', {}),
 'nybyggeri':  ('editorial', 'Fraunces', 'Inter', '#eef0ea', '#1d2b22', '#3b6b4a', '#fff', '#c9a26b', {}),
}
FW = {'Playfair Display': 'ital,wght@0,500;0,700;1,500', 'Work Sans': 'wght@400;500;700', 'Anton': '', 'Bebas Neue': '',
      'Archivo': 'wght@400;500;700', 'Bowlby One': '', 'Rubik': 'wght@400;500;700', 'Fraunces': 'ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400',
      'Nunito Sans': 'wght@400;600;700', 'DM Serif Display': 'ital@0;1', 'DM Sans': 'wght@400;500;700', 'Bricolage Grotesque': 'wght@400;600;800',
      'Cormorant Garamond': 'ital,wght@0,500;0,600;1,500', 'Jost': 'wght@300;400;500', 'Space Grotesk': 'wght@400;500;700', 'Space Mono': 'wght@400;700',
      'Syne': 'wght@600;800', 'Inter': 'wght@400;500;700', 'Nunito': 'wght@400;700;900', 'Libre Baskerville': 'ital,wght@0,400;0,700;1,400', 'Karla': 'wght@400;500;700',
      'Italiana': '', 'Marcellus': '', 'Archivo Black': '', 'Barlow Condensed': 'wght@500;700;800', 'Barlow': 'wght@400;500;700', 'Bodoni Moda': 'ital,opsz,wght@0,6..96,500;1,6..96,500',
      'Unbounded': 'wght@500;700', 'Caveat': 'wght@600'}

def fontlink(fams):
    q = '&'.join('family=' + f.replace(' ', '+') + ((':' + FW[f]) if FW.get(f) else '') for f in dict.fromkeys(fams))
    return f'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?{q}&display=swap" rel="stylesheet">'
