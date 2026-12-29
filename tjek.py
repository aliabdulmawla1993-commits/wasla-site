"""Hører hvert klip igennem før og efter tilskæring. ud/N.json: tekst -> [tab før, tab efter, hørt efter]."""
import json, os, sys, time
import torch
import oere
DEL, AF = int(sys.argv[1]), int(sys.argv[2]); torch.set_num_threads(os.cpu_count()); START = time.time()
sig = json.load(open('sig.json', encoding='utf8')) if os.path.exists('sig.json') else {}
L = list(json.load(open('klar/liste.json', encoding='utf8')).items())[DEL::AF]; navn, pr, mo = oere.model(); print(navn, len(L), flush=True); ud = {}


def maal(f, t):
    x = pr(oere.hent(f), sampling_rate=16000, return_tensors='pt').input_values
    with torch.no_grad(): lo = mo(x).logits
    y = pr.tokenizer(oere.ren(t), return_tensors='pt').input_ids; lp = lo.log_softmax(-1).transpose(0, 1)
    n = torch.nn.functional.ctc_loss(lp, y, torch.tensor([lp.shape[0]]), torch.tensor([y.shape[1]]), blank=pr.tokenizer.pad_token_id, reduction='sum') / max(1, y.shape[1])
    return round(float(n), 3), oere.ren(pr.batch_decode(lo.argmax(-1))[0])


for t, f in L:
    s = sig.get(t, t); a, g = maal('raa/' + f, s) if os.path.exists('raa/' + f) else (None, None); b, h = maal('klar/' + f, s); ud[t] = [a, b, h, g]
json.dump(ud, open(f'ud/{DEL}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0); print('færdig', len(ud), round(time.time() - START), 'sek')
