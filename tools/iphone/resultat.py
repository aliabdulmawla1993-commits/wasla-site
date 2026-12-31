# læser telefonens egen log: hvor langt nåede historien, mens skærmen var låst?
import json,sys,os,base64,subprocess,glob
os.chdir('/tmp/skud')
for port in ('8102','8101','8103','8104','8105','8106','8107'):
    # to skriver i loggen på én gang, så en linje kan blive ødelagt: spring den over
    L=[]
    try:T=open(f'log-{port}.txt',encoding='utf8',errors='replace').read().split('\n')
    except Exception as e:print('ingen log',port,e);continue
    for x in T:
        try:y=json.loads(x);L.append(y) if 'ur' in y and 'h' in y else None
        except Exception:
            if x.strip():print('ødelagt linje',port,x[:160])
    if not L:print('tom log',port);continue
    F={}
    for x in L:
        if 'id' in x:F[x['id']]=min(F.get(x['id'],9e18),x['ur']-x['sek']*1e3)
    t0=L[0]['ur'];print(f'\n=== log {port} ({len(L)} linjer)');sidst=None
    for i,x in enumerate(L):
        if x['h']=='tid' and sidst and x['ur']-sidst<9000:continue
        if x['h']=='tid':sidst=x['ur']
        sen=(x['ur']-x['sek']*1e3-F[x['id']])/1e3 if 'id' in x else 0
        print(f"{(x['ur']-t0)/1e3:7.1f}s",f"[{sen:.0f} s forsinket]" if sen>3 else '',json.dumps({k:v for k,v in x.items() if k not in('ur','sek')},ensure_ascii=False)[:420])
    a=None
    for i,x in enumerate(L):
        if x['h']=='### LÅST':a=i
        if x['h']=='### VÆKKES' and a is not None:
            nu=0;nej=0
            for y in L[:a]:
                if y['h']=='åben':nu=nej=0
                nu+=(y['h']=='skærmlås holdt')-(y['h']=='skærmlås sluppet');nej+=y['h']=='skærmlås AFVIST'
            print('SKÆRMEN',port,'| holdes tændt, lige før telefonen låses:','JA' if nu>0 else 'NEJ','| afvist',nej,'gange')
            foer=[y for y in L[:a] if y['h']=='tid'];inde=[y for y in L[a:i] if y['h']=='tid'];app=foer and foer[-1].get('app')
            print('RESULTAT',port,'hjemmeskærm' if app else 'Safari','| låst i',round((x['ur']-L[a]['ur'])/1e3),'s | før: del',foer and foer[-1]['k'],'tid',foer and foer[-1]['tid'],'| låst: første',inde and (inde[0]['k'],inde[0]['tid']),'sidste',inde and (inde[-1]['k'],inde[-1]['tid']),'| lydsekunder fortalt, mens låst:',round((inde[-1]['ur']-L[a]['ur'])/1e3) if inde else 0,'| skjult:',sorted({y['skjult'] for y in inde}))
for f in sorted(glob.glob('*.jpg')):
    subprocess.run(['sips','-Z','620','-s','formatOptions','40',f,'--out','/tmp/lille.jpg'],capture_output=True)
    try:b=base64.b64encode(open('/tmp/lille.jpg','rb').read()).decode()
    except Exception:continue
    for i in range(0,len(b),3000):print('BILLEDE',f[:-4],i//3000,b[i:i+3000])
# kørt på den endelige udgave (oven på dhikr-rejserne)
# kørt på den endelige udgave med pakker
# iOS 27 og hjemmeskærmen på iOS 18, 29.12
# iOS 27, anden gang
# iOS 27, tredje gang
# iOS 27, fjerde gang
# iOS 18, vent på Add
# iOS 27, femte gang
# dansk telefon og lyden under lup
# årsagen på iOS 18 og ordene på fire sprog
# anden gang appen åbnes
# den endelige udgave på iOS 18, 26 og 27
# iOS 18 og 27 igen
# iOS 18 fra hjemmeskærmen med låst skærm
# siderne skiftes mange gange, samlet udgave, 29.12
# samlet udgave 9c90c28, rigtig denne gang
# samlet udgave 61e806e med de sjovere spil
# e775740, efter ChatGPTs første runde
# claude/nour-hurtig fb320357: hurtig åbning, delte links, læseretning
# claude/nour-hurtig dcc92346: spil på små skærme, delemenu
# claude/nour-hurtig 96b8813c: deling, der får nej, forsider i 3:2 og lygten i Hør og find
# det stille spor: låst lige efter trykket på langsomt net
# Safaris tilbage-knap og strøget fra kanten, udgaven 9c205009
# strøget på delte links, også når Safari genbruger fanen, udgaven 04bcedf5
# iOS 26: strøget på flere måder, og fem gange låst lige efter trykket
# første besøg hver gang: lyden er 20 sekunder om at komme, og intet er gemt
# iOS 26: strøget på flere måder, igen
# strøget fra kanten: almindelig side, film og vinduer, én regel ad gangen
