"""Andet par ører: dansk talegenkendelse (CoRal Røst, wav2vec2) måler, hvor godt hvert klip passer til sin tekst.

Skriver lyd/oere.json, værste først. nll = CTC-tab pr. bogstav (lavere er bedre). hoert = det, modellen hørte.
"""
import json, os, re, subprocess
import numpy as np, torch
from huggingface_hub import list_models
from transformers import Wav2Vec2CTCTokenizer, Wav2Vec2FeatureExtractor, Wav2Vec2ForCTC, Wav2Vec2Processor

E = 'nul en to tre fire fem seks syv otte ni ti elleve tolv tretten fjorten femten seksten sytten atten nitten'.split()
T = {2: 'tyve', 3: 'tredive', 4: 'fyrre', 5: 'halvtreds', 6: 'tres', 7: 'halvfjerds', 8: 'firs', 9: 'halvfems'}


def tal(n):
    if n < 20:
        return E[n]
    return ((('en' if n % 10 == 1 else E[n % 10]) + 'og') if n % 10 else '') + T[n // 10] if n < 100 else str(n)


def ren(s):
    s = re.sub(r'\d+', lambda m: tal(int(m[0])), s.lower().replace('é', 'e'))
    return re.sub(r'\s+', ' ', re.sub(r'[^a-zæøå ]', ' ', s)).strip()


def hent(f):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(p, np.int16).astype(np.float32) / 32768
    return np.concatenate([np.zeros(3200, np.float32), x, np.zeros(3200, np.float32)])


def model():
    ids = sorted((m.id for m in list_models(author='CoRal-project') if 'wav2vec2' in m.id.lower()), key=lambda i: ('315m' in i, i))
    print('modeller', ids, flush=True)
    for i in reversed(ids):
        try:
            return i, Wav2Vec2Processor(feature_extractor=Wav2Vec2FeatureExtractor.from_pretrained(i), tokenizer=Wav2Vec2CTCTokenizer.from_pretrained(i)), Wav2Vec2ForCTC.from_pretrained(i).float().eval()
        except Exception as e:
            print('kunne ikke hente', i, repr(e)[:200], flush=True)
    raise SystemExit('ingen model')


if __name__ == '__main__':
    navn, pr, mo = model()
    tk = pr.tokenizer
    pad = tk.pad_token_id
    ordb = tk.get_vocab()
    mel = '|' if '|' in ordb else ' '
    print('bruger', navn, 'tegn', len(ordb), flush=True)
    gl = {(r['m'], r['f']): r for r in (json.load(open('lyd/oere.json'))['klip'] if os.path.exists('lyd/oere.json') else [])}
    ud = []
    for m in ('lilia', 'start', 'lektioner', 'dele'):
        p = f'lyd/{m}/liste.json'
        for t, f in (json.load(open(p)) if os.path.exists(p) else {}).items():
            if m == 'dele':
                if not t.startswith('da|'):
                    continue
                t = t[3:]
            st = os.path.getsize(f'lyd/{m}/{f}')
            g = gl.get((m, f))
            if g and g.get('st') == st:
                ud.append(g)
                continue
            r = ren(t)
            maal = [ordb[c] for c in r.replace(' ', mel) if c in ordb]
            if not maal:
                continue
            x = hent(f'lyd/{m}/{f}')
            with torch.no_grad():
                lo = mo(**pr(x, sampling_rate=16000, return_tensors='pt')).logits[0].log_softmax(-1)
            nll = torch.nn.functional.ctc_loss(lo[:, None], torch.tensor([maal]), [lo.shape[0]], [len(maal)], blank=pad, reduction='sum').item() / len(maal)
            ud.append({'m': m, 't': t, 'f': f, 'st': st, 'nll': round(nll, 3), 'hoert': tk.decode(lo.argmax(-1)), 'sek': round(len(x) / 16000 - 0.4, 2)})
    ud.sort(key=lambda r: -r['nll'])
    json.dump({'model': navn, 'klip': ud}, open('lyd/oere.json', 'w'), ensure_ascii=False, indent=0)
    n = [r['nll'] for r in ud]
    print(len(ud), 'klip, median', round(float(np.median(n)), 3), 'over 0,8:', sum(x > 0.8 for x in n))
    for r in ud[:90]:
        print(r['nll'], r['m'], '|', r['t'], '=>', r['hoert'], '|', r['sek'])
