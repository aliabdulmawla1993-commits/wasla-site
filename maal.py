import numpy as np,subprocess
from faster_whisper import WhisperModel
def pcm(a,sr=16000): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','v.mp3','-ss',str(a),'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
x=pcm(0)
print('dB',' '.join(f'{t:.2f}:{20*np.log10(np.sqrt((x[int(t*16000):int((t+.04)*16000)]**2).mean())+1e-6):.0f}' for t in np.arange(17.4,19,.04)))
M=WhisperModel('large-v3',compute_type='int8')
s,_=M.transcribe(x,language='ar',word_timestamps=True)
for q in s:
    for w in q.words: print(f'{w.start:.2f}-{w.end:.2f} {w.word}')
for a in (17.9,18.0,18.08,18.16,18.24,18.32):
    s,_=M.transcribe(pcm(a),language='ar'); print(a,' '.join(q.text for q in s))
