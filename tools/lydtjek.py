"""Skriver alle danske lydfiler ned, så de kan sammenlignes med teksten på siden."""
import json,sys,traceback
D='cases/nour-lyd'; n=int(sys.argv[1]); ud={}; F=f'lydtjek-{n}.json'
try:
    from faster_whisper import WhisperModel
    m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4)
    X=[x for x in json.load(open(D+'/tekster.json')) if x['lang']=='da'][n::6]
    for x in X:
        s,_=m.transcribe(f"{D}/{x['id']}.mp3",language='da',beam_size=3,condition_on_previous_text=False)
        ud[x['id']]=[x['text'],' '.join(q.text.strip() for q in s)]; print(x['id'],flush=True)
except Exception: ud['FEJL']=traceback.format_exc()
json.dump(ud,open(F,'w'),ensure_ascii=False,indent=0)
