"""Dansk talegenkendelse: hører klippene igennem."""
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
