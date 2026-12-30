from fontTools.ttLib import TTFont
for n in ['barlow-condensed-latin-800-normal','barlow-latin-700-normal','barlow-latin-500-normal']:
  f=TTFont('../wasla-site/fonts/'+n+'.woff2');f.flavor=None;f.save(n+'.ttf');print(n,[c for c in 'æøåÆØÅ²·' if ord(c) not in f.getBestCmap()])
