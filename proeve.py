import asyncio, json, os, subprocess, sys, time
DEL = sys.argv[1]; os.makedirs('ud', exist_ok=True); log = []
AS = 'عَلَيْهِ السَّلَام'
# samme fire linjer fra siden; navne med arabiske bogstaver, så stemmen kan skifte sprog
ARAB = [f'For lang tid siden levede profeten نُوح {AS}. Han fortalte sit folk om الله, dag og nat, i rigtig mange år.',
        f'إِبْرَاهِيم {AS} lærte dem at bruge både øjnene og hovedet.',
        f'Så kom مُوسَى {AS} tilbage til sin mor. Hun blev glad.',
        'Når vi kigger på himlen i aften, kan vi sige: سُبْحَانَ الله. Godnat.']
STAV = ['For lang tid siden levede profeten Nuuh, alejhi salaam. Han fortalte sit folk om Allaah, dag og nat, i rigtig mange år.',
        'Ibrahiim, alejhi salaam, lærte dem at bruge både øjnene og hovedet.',
        'Så kom Muusa, alejhi salaam, tilbage til sin mor. Hun blev glad.',
        'Når vi kigger på himlen i aften, kan vi sige: Subhaan Allaah. Godnat.']
def saml(filer, ud):
    ind = []; 
    for f in filer: ind += ['-i', f]
    n = len(filer); flt = ''.join(f'[{i}:a]aresample=24000,aformat=channel_layouts=mono,apad=pad_dur=0.55[a{i}];' for i in range(n)) + ''.join(f'[a{i}]' for i in range(n)) + f'concat=n={n}:v=0:a=1,loudnorm=I=-18:TP=-2[o]'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *ind, '-filter_complex', flt, '-map', '[o]', '-ar', '24000', '-b:a', '96k', ud], check=True)
def barn(ind, ud, formant, tone):
    import parselmouth
    from parselmouth.praat import call
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', ind, '-ar', '24000', '-ac', '1', '/tmp/b.wav'], check=True)
    s = parselmouth.Sound('/tmp/b.wav'); call(s, 'Change gender', 75, 600, formant, tone, 1.15, 1.0).save('/tmp/c.wav', 'WAV')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/c.wav', '-af', 'loudnorm=I=-18:TP=-2', '-ar', '24000', '-b:a', '96k', ud], check=True)
def a():
    import edge_tts
    async def sig(t, v, f, rate='-10%'): await edge_tts.Communicate(t, v, rate=rate).save(f)
    def lav(navn, v, linjer):
        fs = []
        for i, t in enumerate(linjer):
            f = f'/tmp/{navn}{i}.mp3'
            for k in range(5):
                try: asyncio.run(asyncio.wait_for(sig(t, v, f), 40)); break
                except Exception as e: print('igen', navn, i, repr(e)[:90], flush=True); time.sleep(6)
            else: return print('OPGIVET', navn, flush=True)
            fs.append(f); time.sleep(1.5)
        saml(fs, f'ud/{navn}.mp3'); print('ok', navn, flush=True)
    for n in ('Andrew', 'Brian', 'Ava', 'Emma'): lav(f'a-{n.lower()}', f'en-US-{n}MultilingualNeural', ARAB)
    lav('a-andrew-stavet', 'en-US-AndrewMultilingualNeural', STAV); lav('a-nu-christel', 'da-DK-ChristelNeural', STAV)
    for n in ('ava', 'emma'):
        if os.path.exists(f'ud/a-{n}.mp3'): barn(f'ud/a-{n}.mp3', f'ud/a-{n}-barn.mp3', 1.18, 285)
def bc(model):
    import torch, numpy as np
    from huggingface_hub import snapshot_download
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    torch.set_num_threads(os.cpu_count())
    m = ChatterboxMultilingualTTS.from_local(snapshot_download('CoRal-project/roest-v3-chatterbox-500m'), device='cpu') if model == 'dansk' else ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    from faster_whisper import WhisperModel
    w = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8'); fs = []
    import difflib, re
    ren = lambda t: re.sub(r'(.)\1', r'\1', re.sub(r'[^a-zæøå]', '', t.lower()))
    for i, t in enumerate(STAV):
        b = (-1, '')
        for k in range(4):
            torch.manual_seed(40 + k); y = m.generate(t, language_id='da', temperature=0.7, cfg_weight=0.4, exaggeration=0.55)[0].numpy()
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(m.sr), '-ac', '1', '-i', '-', '/tmp/k.wav'], input=y.astype(np.float32).tobytes(), check=True)
            h = ' '.join(q.text for q in w.transcribe('/tmp/k.wav', language='da')[0]); r = difflib.SequenceMatcher(None, ren(h), ren(t)).ratio()
            print(model, i, k, round(r, 3), h, flush=True)
            if r > b[0]: b = (r, h); os.replace('/tmp/k.wav', f'/tmp/{model}{i}.wav')
            if r > .95: break
        fs.append(f'/tmp/{model}{i}.wav')
    saml(fs, f'ud/{DEL}-{model}.mp3'); barn(f'ud/{DEL}-{model}.mp3', f'ud/{DEL}-{model}-barn.mp3', 1.18, 285)
{'a': a, 'b': lambda: bc('dansk'), 'c': lambda: bc('flersproget')}[DEL]()
from faster_whisper import WhisperModel
w = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8')
for f in sorted(x for x in os.listdir('ud') if x.startswith(DEL + '-') and x.endswith('.mp3')):
    s, _ = w.transcribe('ud/' + f, language='da', condition_on_previous_text=False); log.append([f, ' '.join(q.text.strip() for q in s)]); print(*log[-1], sep=' => ', flush=True)
json.dump(log, open(f'ud/hoert-{DEL}.json', 'w'), ensure_ascii=False, indent=1)
