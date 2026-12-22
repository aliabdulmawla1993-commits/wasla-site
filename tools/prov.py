import asyncio,json,time,os,edge_tts
V=[]
X=[(k,a,s.replace('{}',a),f'/tmp/{i}.mp3') for i,(k,a,s) in enumerate(V)];S=asyncio.Semaphore(6);T=time.time()+240
async def g(x):
    async with S:
        while time.time()<T:
            try: await asyncio.wait_for(edge_tts.Communicate(x[2],'da-DK-ChristelNeural',rate='-8%').save(x[3]),12); return
            except BaseException as e: print(repr(e)[:120],flush=True); await asyncio.sleep(1.5)
async def m_(): await asyncio.gather(*(g(x) for x in X))
asyncio.run(m_())
L=[x['id'] for x in json.load(open('cases/nour-lyd/tekster.json')) if '(AS)' in x['text']]
from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4);ud=[]
for k,a,f in [(k,a,f) for k,a,_,f in X]+[('fil',i,f'cases/nour-lyd/{i}.mp3') for i in L]:
    if os.path.exists(f) and os.path.getsize(f)>1000:
        r,_=m.transcribe(f,language='da',beam_size=3); ud.append([k,a,' '.join(q.text.strip() for q in r)])
    else: ud.append([k,a,'MANGLER'])
json.dump(ud,open('prov.json','w'),ensure_ascii=False,indent=0)
