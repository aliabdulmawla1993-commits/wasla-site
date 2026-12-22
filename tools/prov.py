import asyncio,json,time,os,edge_tts
V=[('kaaba',a,s) for a in ['Kaaba','Kaba','Kaabah','Kaa-ba'] for s in ["Senere byggede Ibrahim og Ismail {} sammen.","Så ville elefanten ikke gå mod {}."]]+[('farao',a,s) for a in ['Farao','Faarao','Farrao','Fárao'] for s in ["Bag dem kom {} med sin store hær.","{} var en grusom konge."]]+[('hajar',a,s) for a in ['Hadjar','Haadjar','Hahdjar'] for s in ["Ibrahim efterlod sin hustru {} i en tør dal."]]
X=[(k,a,s.replace('{}',a),f'/tmp/{i}.mp3') for i,(k,a,s) in enumerate(V)];S=asyncio.Semaphore(6);T=time.time()+240
async def g(x):
    async with S:
        while time.time()<T:
            try: await asyncio.wait_for(edge_tts.Communicate(x[2],'da-DK-ChristelNeural',rate='-8%').save(x[3]),12); return
            except BaseException as e: print(repr(e)[:120],flush=True); await asyncio.sleep(1.5)
async def m_(): await asyncio.gather(*(g(x) for x in X))
asyncio.run(m_())
L=['historie-nuh-2','historie-nuh-3','historie-ismail-0','historie-ismail-4','historie-hulen-4','historie-elefanten-1','historie-elefanten-3','laer-elefanten-f','laer-nuh-q']
from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4);ud=[]
for k,a,f in [(k,a,f) for k,a,_,f in X]+[('fil',i,f'cases/nour-lyd/{i}.mp3') for i in L]:
    if os.path.exists(f) and os.path.getsize(f)>1000:
        r,_=m.transcribe(f,language='da',beam_size=3); ud.append([k,a,' '.join(q.text.strip() for q in r)])
    else: ud.append([k,a,'MANGLER'])
json.dump(ud,open('prov.json','w'),ensure_ascii=False,indent=0)
