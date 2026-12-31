"""Samler prøvens to optagelser til den korte film, Google Play beder om (tjeneste i forgrunden: afspilning af lyd).
  python3 lav.py <mappe med google-del1.mp4, google-del2.mp4, google-tider.json> <ud.mp4>"""
import asyncio,json,subprocess,sys,html,os
from playwright.async_api import async_playwright
ind,ud=sys.argv[1:3]; T={h:t for t,h in json.load(open(ind+'/google-tider.json'))}; tmp=ind+'/_trin'; os.makedirs(tmp,exist_ok=True)
dur=lambda f: float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
TRIN=['The family opens a bedtime story','The voice starts reading aloud','The phone is locked. The voice keeps reading','Pause from the lock screen','Play again from the lock screen','Unlocked: the story has moved on','Closing the story stops the service']
a,b=ind+'/google-del1.mp4',ind+'/google-del2.mp4'; A,B=dur(a),dur(b); t1=T['stemmen høres']-T['del1']; g=lambda h: T[h]-T['del2']
KLIP=[(a,0,t1,0),(a,t1,A,1),(None,0,3.2,2),(b,0,g('pause'),2),(b,g('pause'),g('afspil'),3),(b,g('afspil'),g('låst op'),4),(b,g('låst op'),g('historien lukkes'),5),(b,g('historien lukkes'),B,6)]
def side(n,lukket):
    li=''.join(f'<li class="{"nu" if i==n else "foer" if i<n else ""}"><b>{i+1}</b><span>{html.escape(x)}</span></li>' for i,x in enumerate(TRIN))
    return f'''<style>*{{margin:0;box-sizing:border-box}}body{{width:1920px;height:1080px;background:#0b1030;color:#fff;font-family:"DejaVu Sans",sans-serif}}.t{{position:absolute;left:60px;top:40px;width:450px;height:1000px;border-radius:28px;background:#000;display:grid;place-items:center;text-align:center;font-size:30px;color:#9aa3d0;padding:40px;line-height:1.4}}main{{position:absolute;left:600px;top:70px;width:1240px}}h1{{font-size:52px}}p{{font-size:28px;color:#b9c0e6;margin:14px 0 46px;line-height:1.4}}ol{{list-style:none;padding:0}}li{{display:flex;gap:26px;align-items:center;font-size:36px;padding:17px 26px;border-radius:20px;color:#7f88ba}}li b{{width:54px;height:54px;border-radius:50%;background:#1a2256;display:grid;place-items:center;font-size:28px;flex:none}}li.foer{{color:#b9c0e6}}li.nu{{background:#1d2766;color:#fff}}li.nu b{{background:#ffcf5c;color:#0b1030}}</style><div class="t">{"The screen is off.<br><br>The voice is still reading." if lukket else ""}</div><main><h1>Mit Nour for Android</h1><p>Foreground service type: mediaPlayback. It runs only while a story is being read aloud.<br>Recorded on a test phone, without sound.</p><ol>{li}</ol></main>'''
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(); s=await br.new_page(viewport={'width':1920,'height':1080})
        for i,(f,x,y,n) in enumerate(KLIP): await s.set_content(side(n,f is None)); await s.screenshot(path=f'{tmp}/{i}.png')
        await br.close()
asyncio.run(main()); L=[]
for i,(f,x,y,n) in enumerate(KLIP):
    o=f'{tmp}/{i}.mp4'; L.append(f"file '{o}'"); d=y-x; g_=['-c:v','libx264','-crf','20','-preset','medium','-r','30','-pix_fmt','yuv420p','-an',o]
    if f: subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-framerate','30','-i',f'{tmp}/{i}.png','-i',f,'-filter_complex',f'[1:v]fps=30,tpad=stop_mode=clone:stop_duration=30,trim={x:.3f}:{y:.3f},setpts=PTS-STARTPTS,scale=450:1000[v];[0:v][v]overlay=60:40:shortest=1','-t',f'{d:.3f}',*g_],check=True)
    else: subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-framerate','30','-i',f'{tmp}/{i}.png','-t',f'{d:.3f}',*g_],check=True)
open(tmp+'/l.txt','w').write('\n'.join(L)); subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',tmp+'/l.txt','-c','copy','-movflags','+faststart',ud],check=True); print(round(dur(ud),1),'sek.')
