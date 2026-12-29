"""Finder, hvornår den første og den sidste lyd i teksten bliver sagt. ud/N.json: fil -> [start, slut, måde] i sekunder."""
import json, os, sys, time
import numpy as np, torch
import oere
DEL, AF = int(sys.argv[1]), int(sys.argv[2]); torch.set_num_threads(os.cpu_count()); START = time.time()
sig = json.load(open('sig.json', encoding='utf8')); L = list(json.load(open('raa/liste.json', encoding='utf8')).items())[DEL::AF]; navn, pr, mo = oere.model(); ud = {}


def vej(lp, y, tom):
    """Den mest sandsynlige placering af bogstaverne y i lyden (Viterbi)."""
    s = [tom]; [s.extend((c, tom)) for c in y]; N, F = len(s), len(lp); d = np.full(N, -1e9); d[0] = lp[0, tom]; d[1] = lp[0, s[1]]; tb = np.zeros((F, N), np.int8)
    for f in range(1, F):
        a, b = d, np.r_[-1e9, d[:-1]]; c = np.r_[-1e9, -1e9, d[:-2]].copy()
        for n in range(N):
            if s[n] == tom or n < 2 or s[n] == s[n - 2]: c[n] = -1e9
        m = np.stack([a, b, c]); k = m.argmax(0); tb[f] = k; d = m.max(0) + lp[f, s]
    n = N - 1 if d[N - 1] > d[N - 2] else N - 2; r = []
    for f in range(F - 1, -1, -1): r.append(n); n -= int(tb[f, n])
    r = r[::-1]; t = [f for f, n in enumerate(r) if s[n] != tom]; return t[0], t[-1]


for t, f in L:
    s = sig.get(t, t); x = pr(oere.hent('raa/' + f), sampling_rate=16000, return_tensors='pt').input_values
    with torch.no_grad(): lp = mo(x).logits.log_softmax(-1)[0]
    tom = pr.tokenizer.pad_token_id; g = lp.argmax(-1); h = oere.ren(pr.batch_decode(g[None])[0]); mel = pr.tokenizer.convert_tokens_to_ids(pr.tokenizer.word_delimiter_token or '|')
    if h.replace(' ', '') == oere.ren(s).replace(' ', ''): k = [i for i, q in enumerate(g.tolist()) if q not in (tom, mel)]; a, b, m = k[0], k[-1], 'hørt'
    else: a, b = vej(lp.numpy(), pr.tokenizer(oere.ren(s)).input_ids, tom); m = 'lagt'
    ud[f] = [round(a * .02 - .2, 2), round((b + 1) * .02 - .2, 2), m]
json.dump(ud, open(f'ud/{DEL}.json', 'w', encoding='utf8'), indent=0); print('færdig', len(ud), round(time.time() - START), 'sek')
