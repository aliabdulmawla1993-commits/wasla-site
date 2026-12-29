"""Indtaler ét dansk klip med sidens egen fortællerstemme og hører det igennem. Klippet skrives i loggen (LYDKLIP), så det kan hentes."""
import asyncio, base64, os, subprocess, sys, time
sys.path.insert(0, 'tools/lyd')
import nour_ord
ID, TEKST = 'dhikr-lys-f', 'Når nogen beder om velsignelse over Profeten ﷺ én gang, så velsigner Allah den person ti gange.'
f = f'/tmp/{ID}.mp3'; dele = nour_ord.tale(TEKST); print('udtale:', dele, flush=True)
for n in range(12):
    try:
        t = asyncio.run(asyncio.wait_for(nour_ord.lav(' '.join(d for d in dele if d), 'da-DK-ChristelNeural', '-8%', '+0Hz', f, dele), 30)); print('indtalt', os.path.getsize(f), 'bytes, ordtider', t, flush=True); break
    except Exception as e: print('igen', n, repr(e)[:120], flush=True); time.sleep(8 + 4 * n)
else: sys.exit('stemmen svarede ikke')
b = open(f, 'rb').read(); print('format', b[:4].hex(), 'rest', len(b) % 144, subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=sample_rate,channels,bit_rate', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.split(), flush=True)
k = base64.b64encode(b).decode()
for i in range(0, len(k), 3000): print('LYDKLIP', i // 3000, k[i:i + 3000], flush=True)
import numpy as np
from faster_whisper import WhisperModel
w = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout, dtype=np.float32)
m = WhisperModel('small', device='cpu', compute_type='int8'); s, _ = m.transcribe(w, language='da', beam_size=5); print('HØRT:', ' '.join(x.text.strip() for x in s), flush=True)
# 29.12.2026 kl. 20.35
