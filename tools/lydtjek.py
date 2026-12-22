import json,sys
from faster_whisper import WhisperModel
n=int(sys.argv[1]);D='cases/nour-lyd';ud={};m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4)
for x in [x for x in json.load(open(D+'/tekster.json')) if '(AS)' in x['text']][n::6]:
    s,_=m.transcribe(f"{D}/{x['id']}.mp3",language='da',beam_size=3,condition_on_previous_text=False);ud[x['id']]=[x['text'],' '.join(q.text.strip() for q in s)]
json.dump(ud,open(f'lydtjek-{n}.json','w'),ensure_ascii=False,indent=0)
