"""Lytter alle oplæsninger igennem med talegenkendelse og viser dem, der afviger mest fra teksten."""
import json,sys,re,difflib,unicodedata
from faster_whisper import WhisperModel
L=sys.argv[1];D='cases/nour-lyd/' if L=='da' else f'cases/nour-lyd/{L}/';M=WhisperModel('large-v3-turbo',compute_type='int8',cpu_threads=4)
n=lambda s:re.sub(r'\s+',' ',''.join(c if c.isalnum() else ' ' for c in unicodedata.normalize('NFKD',s.lower()) if not unicodedata.combining(c))).strip()
import subprocess,numpy as np
lyd=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True,check=True).stdout,np.int16).astype(np.float32)/32768
ud=[]
for x in [x for x in json.load(open(D+'tekster.json')) if re.search(r'x\d$',x['id'])]:
    s,i=M.transcribe(lyd(D+x['id']+'.mp3'),language=L,beam_size=3,vad_filter=False);h=' '.join(a.text for a in s)
    ud.append((difflib.SequenceMatcher(None,n(x['text']),n(h),autojunk=False).ratio(),x['id'],round(i.duration,1),x['text'],h))
ud.sort();print('snit',sum(u[0] for u in ud)/len(ud))
for u in ud[:16]:print(f'{u[0]:.2f} {u[1]} {u[2]}s\n   T: {u[3]}\n   H: {u[4]}')
