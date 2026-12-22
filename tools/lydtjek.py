"""Skriver alle danske lydfiler ned og gemmer teksten, så den kan sammenlignes med siden."""
import json
from faster_whisper import WhisperModel
D='cases/nour-lyd'; m=WhisperModel('medium',device='cpu',compute_type='int8',cpu_threads=4); ud={}
for x in json.load(open(D+'/tekster.json')):
    if x['lang']!='da': continue
    s,_=m.transcribe(f"{D}/{x['id']}.mp3",language='da',beam_size=3,condition_on_previous_text=False)
    ud[x['id']]=[x['text'],' '.join(q.text.strip() for q in s)]; print(x['id'],ud[x['id']],flush=True)
    json.dump(ud,open('lydtjek.json','w'),ensure_ascii=False,indent=0)
