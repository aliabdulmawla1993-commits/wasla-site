import asyncio,json,edge_tts
from faster_whisper import WhisperModel
V={'kaaba':(["Senere byggede Ibrahim og Ismail {} sammen.","Så ville elefanten ikke gå mod {}. Allah beskyttede {}."],["Kaaba","Kaba","Kaabah","Kaabaen","Kába"]),
'farao':(["Allah sendte Musa til {}.","Bag dem kom {} med sin store hær.","{} var en grusom konge."],["Farao","Faarao","Fa-ra-o","Farrao","Fárao","Faraó"]),
'hajar':(["Ibrahim efterlod sin hustru {} i en tør dal. {} løb frem og tilbage."],["Hadjar","Haadjar","Hájar","Haa-djar"]),
'nuh':(["Allah sagde til {}, at han skulle bygge en stor båd. {} byggede og byggede.","Hvorfor byggede {} en kæmpe båd?"],["Nuh","Nuuh","Nuuch","Núh"]),
'haer':(["Så kom {} til byen.","Han stoppede {}."],["hæren","hææren"]),
'musa':(["{} kastede sin stav."],["Musa","Musaa"])}
async def g(t,f):
    for i in range(8):
        try: return await asyncio.wait_for(edge_tts.Communicate(t,'da-DK-ChristelNeural',rate='-8%').save(f),20)
        except Exception as e: print(e,flush=True); await asyncio.sleep(2)
import traceback
ud=[]
try:
    m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8')
    for k,(S,A) in V.items():
        for a in A:
            for x in S:
                try:
                    asyncio.run(g(x.replace('{}',a),'/tmp/a.mp3')); r,_=m.transcribe('/tmp/a.mp3',language='da',beam_size=3); ud.append([k,a,' '.join(q.text.strip() for q in r)])
                except Exception as e: ud.append([k,a,'FEJL '+repr(e)[:150]])
except Exception: ud.append([traceback.format_exc()])
json.dump(ud,open('prov.json','w'),ensure_ascii=False,indent=0)
