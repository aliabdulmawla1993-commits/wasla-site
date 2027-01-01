# telefonens egen log (fejl på siderne) og billederne, så de kan læses i loggen
import os,glob,base64,subprocess,json
os.chdir('/tmp/skud')
print('=== LOG')
for x in open('log.txt',encoding='utf8',errors='replace').read().split('\n')[-400:]:
    if x.strip(): print('LOG',x[:460])
for f in sorted(glob.glob('*.jpg')):
    subprocess.run(['sips','-Z','760','-s','formatOptions','48',f,'--out','/tmp/lille.jpg'],capture_output=True)
    try: b=base64.b64encode(open('/tmp/lille.jpg','rb').read()).decode()
    except Exception: continue
    for i in range(0,len(b),3000): print('BILLEDE',f[:-4],i//3000,b[i:i+3000])
