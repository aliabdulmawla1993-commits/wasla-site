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
L=['historie-nuh-1','historie-nuh-2','historie-nuh-3','historie-nuh-5','laer-nuh-h','laer-nuh-q','laer-nuh-f','historie-ismail-0','historie-ismail-1','historie-ismail-2','historie-ismail-4','historie-elefanten-1','historie-elefanten-3','laer-elefanten-f','historie-musa-farao-0','historie-musa-farao-1','historie-musa-farao-2','historie-musa-kurv-1','historie-musa-kurv-3','historie-musa-hav-1','historie-musa-hav-2']
from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4);ud=[]
for k,a,f in [(k,a,f) for k,a,_,f in X]+[('fil',i,f'cases/nour-lyd/{i}.mp3') for i in L]:
    if os.path.exists(f) and os.path.getsize(f)>1000:
        r,_=m.transcribe(f,language='da',beam_size=3); ud.append([k,a,' '.join(q.text.strip() for q in r)])
    else: ud.append([k,a,'MANGLER'])
json.dump(ud,open('prov.json','w'),ensure_ascii=False,indent=0)
