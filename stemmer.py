"""Indtaler de sætninger, der mangler lyd. Hvert klip bliver hørt igennem, og det bedste forsøg gemmes i ud/ sammen med tal:
nll = tab pr. bogstav (lavt er godt), h = det, der blev hørt."""
import hashlib, json, os, re, subprocess, sys, time
import numpy as np, torch
from huggingface_hub import snapshot_download
import oere
DEL, AF = int(sys.argv[1]), int(sys.argv[2]); UD = os.environ.get('UD', 'ud') + '/'; os.makedirs(UD, exist_ok=True); START = time.time(); GR = int(os.environ.get('MINUTTER', '58')) * 60; torch.set_num_threads(os.cpu_count())
KLOK = {'Klokken 20.00': 'Klokken tyve nul nul', 'Klokken 20.05': 'Klokken tyve nul fem', 'Klokken 19.50': 'Klokken nitten halvtreds'}
sig = lambda t: KLOK.get(t) or re.sub(r'\d+', lambda m: oere.tal(int(m[0])), t)  # tal siges som ord
# bydeformer siges kortere, end de skrives: prøv også en lydret skrivemåde
VAR = {'Følg': ('Følj', 'Føl'), 'følg': ('følj', 'føl'), 'Saml': ('Saml,', 'Samml'), 'saml': ('samml',), 'Byg': ('Byk', 'Bygg'), 'byg': ('byk',), 'Læg': ('Læk', 'Lægg'), 'læg': ('læk',), 'Skynd': ('Skynn', 'Skøn'), 'Snig': ('Sni', 'Snii'), 'Lav': ('Lau', 'La'), 'Giv': ('Gi', "Gi'"), 'giv': ('gi',), 'Vælg': ('Vælj', 'Væl'), 'vælg': ('vælj',), 'Tag': ('Ta', "Ta'"), 'tag': ('ta',), 'Sæt': ('Sætt',), 'sæt': ('sætt',), 'Køb': ('Køp',), 'Spil': ('Spill',), 'Kast': ('Kasst',), 'Stav': ('Stau',), 'Hent': ('Hennt',), 'Find': ('Finn', 'Fin'), 'find': ('finn',), 'Plant': ('Plannt',), 'Hej': ('Haj',), 'hej': ('haj',), 'Kære': ('Kære,', 'Kæær')}
def skriv(t, n):
    o = t.split(' '); v = VAR.get(o[0].strip(',.!?'))
    if v and n % (len(v) + 1): q = o[0].strip(',.!?'); o[0] = o[0].replace(q, v[n % (len(v) + 1) - 1])
    return ' '.join(o)


fn = lambda t: hashlib.sha1(t.encode()).hexdigest()[:12] + '.mp3'
T = json.load(open('tekster.json'))[DEL::AF]; ud = {}; print('sætninger', len(T), flush=True)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
m = ChatterboxMultilingualTTS.from_local(snapshot_download('CoRal-project/roest-v3-chatterbox-500m'), device='cpu')
_, pr, mo = oere.model()


def maal(f, t):
    x = pr(oere.hent(f), sampling_rate=16000, return_tensors='pt').input_values
    with torch.no_grad(): lo = mo(x).logits
    h = pr.batch_decode(lo.argmax(-1))[0]; y = pr.tokenizer(oere.ren(sig(t)), return_tensors='pt').input_ids
    lp = lo.log_softmax(-1).transpose(0, 1)
    n = torch.nn.functional.ctc_loss(lp, y, torch.tensor([lp.shape[0]]), torch.tensor([y.shape[1]]), blank=pr.tokenizer.pad_token_id, reduction='sum') / max(1, y.shape[1])
    return round(float(n), 3), oere.ren(h)


if DEL == 0: print('målestok', sorted(maal('kendt/' + f, t)[0] for t, f in json.load(open('kendt/liste.json')).items()), flush=True)
def gem(): json.dump(ud, open(f'{UD}maal-{DEL}.json', 'w'), ensure_ascii=False, indent=0)
RUNDER = ((1, 2), (3, 4), (5, 6), (7, 8)) if UD == 'ud/' else tuple((k, k + 1) for k in range(71, 121, 2))
for runde, froe in enumerate(RUNDER):  # først to forsøg til alle, så flere til dem, der driller
    for t in T:
        if time.time() - START > GR: break
        if t in ud and (ud[t]['nll'] < 0.10 and UD == 'ud/' or ud[t]['h'] == oere.ren(sig(t))): continue
        s = sig(t); s = s[0].upper() + s[1:] + ('' if s[-1] in '.!?"' else '.')
        for fr in froe:
            torch.manual_seed(fr * 100 + DEL); s = skriv(sig(t), fr); s = s[0].upper() + s[1:] + ('' if s[-1] in '.!?"' else '.')
            try: w = m.generate(s, language_id='da', temperature=(0.55, 0.4, 0.7, 0.5)[runde % 4], cfg_weight=(0.5, 0.6, 0.4, 0.3)[runde % 4], exaggeration=(0.5, 0.4, 0.5, 0.35)[runde % 4])[0].numpy()
            except (IndexError, RuntimeError) as e: print('sprunget over', t[:40], type(e).__name__, flush=True); continue
            if len(w) / m.sr > 2.6 + .13 * len(t): continue
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(m.sr), '-ac', '1', '-i', '-', '-b:a', '64k', '/tmp/k.mp3'], input=w.astype(np.float32).tobytes(), check=True)
            n, h = maal('/tmp/k.mp3', t); print(round(time.time() - START), fr, n, t[:44], '|', h[:90], flush=True)
            rigtig = h == oere.ren(sig(t))
            if t not in ud or rigtig or n < ud[t]['nll']: ud[t] = dict(nll=n, h=h, fr=fr, sek=round(len(w) / m.sr, 2), fil=fn(t)); subprocess.run(['cp', '/tmp/k.mp3', UD + fn(t)], check=True); gem()
            if h == oere.ren(sig(t)): break
gem(); print('færdig', len(ud), 'af', len(T))
