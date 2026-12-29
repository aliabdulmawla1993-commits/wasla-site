#!/bin/bash
# Prøver appen på en iPhone- og en iPad-simulator.  iphone.sh <App.app> <mappe til resultater>
set -u; APP=$1; UD=$2; ID=com.mitnour.app; HER=$(cd "$(dirname "$0")" && pwd); mkdir -p /tmp/skud "$UD"; : > /tmp/skud/log.txt; FEJL=0
find_() { xcrun simctl list devices available -j | python3 -c "
import json,sys,re
D=json.load(sys.stdin)['devices'];V=sorted((tuple(int(t) for t in re.search(r'iOS-(.*)',r)[1].split('-')),d['name'],d['udid']) for r,l in D.items() if 'iOS-' in r for d in l if re.match(sys.argv[1],d['name']))
print(V[-1][2]);print('TELEFON',V[-1][1],'iOS',V[-1][0],file=sys.stderr)" "$1"; }
D=$(find_ 'iPhone \d+$'); xcrun simctl boot "$D"; xcrun simctl bootstatus "$D" -b >/dev/null; xcrun simctl install "$D" "$APP"; xcrun simctl location "$D" set 56.1629,10.2039
start() { xcrun simctl launch --terminate-running-process "$D" $ID -AppleLanguages "($1)" -AppleLocale "$1" -side "$2" >/dev/null; }
# 1) det, iPhone gør anderledes
xcrun simctl privacy "$D" grant location $ID; start da hjem; sleep 25; xcrun simctl io "$D" screenshot "$UD/i-1-forside.png"
start da selvtest; for i in $(seq 1 60); do grep -q SELVTEST /tmp/skud/log.txt && break; sleep 3; done
grep SELVTEST /tmp/skud/log.txt | tail -1 | python3 -c "
import json,sys
L=sys.stdin.read().strip()
if not L: print('PRØVE FEJL selvtesten svarede ikke'); sys.exit()
x=json.loads(L)
for k in x:
    if k in ('ur','h','skjult','tid','pause','spor','del'): continue
    v=str(x[k]); ok={'mp3':v.startswith('200 '),'json':v=='200','pakke':v=='404','lov':v=='granted'}.get(k, not any(f in v for f in ('FEJL','STILLE','NEJ','BREDE')))
    print('PRØVE',('OK  ' if ok else 'FEJL'),k,v)"
for l in ar en tr; do start $l hjem; sleep 7; xcrun simctl io "$D" screenshot "$UD/i-sprog-$l.png"; done; start ar film:2; sleep 14; xcrun simctl io "$D" screenshot "$UD/i-film-ar.png"
xcrun simctl terminate "$D" $ID; xcrun simctl privacy "$D" reset all $ID
# 2) rigtige tryk og låst telefon
cd "$HER" && xcodebuild test -project Proeve.xcodeproj -scheme Proeve -destination "id=$D" -derivedDataPath /tmp/ddp -parallel-testing-enabled NO 2>&1 | tee /tmp/skud/xcuitest.txt | grep -E "PRØVE|error:|Test Case.*(passed|failed)|TEST (SUCC|FAIL)|BUILD FAILED"
python3 - <<'P'
import json
L=[]
for x in open('/tmp/skud/log.txt',encoding='utf8',errors='replace'):
    try: L.append(json.loads(x))
    except Exception: pass
a=[i for i,x in enumerate(L) if x['h']=='### LÅST']; b=[i for i,x in enumerate(L) if x['h']=='### VÆKKES']
if not(a and b): print('PRØVE FEJL telefonen blev ikke låst')
else:
    foer=[x for x in L[:a[-1]] if x['h']=='tid'][-1:]; inde=[x for x in L[a[-1]:b[-1]] if x['h']=='tid' and not x['pause']]; sek=(inde[-1]['ur']-L[a[-1]]['ur'])/1e3 if inde else 0
    print('PRØVE','OK  ' if sek>45 else 'FEJL',f'stemmen fortsætter med låst telefon: {sek:.0f} af 55 s |','før',foer and (foer[0]['del'],foer[0]['tid']),'| sidst',inde and (inde[-1]['del'],inde[-1]['tid'],'skjult' if inde[-1]['skjult'] else 'synlig'))
for x in L:
    if x['h'] in ('KODEFEJL','AFVIST'): print('PRØVE FEJL',x['h'],x.get('t'))
P
# 3) iPad
I=$(find_ 'iPad Pro 13|iPad Air 13|iPad'); D=$I; xcrun simctl boot "$D"; xcrun simctl bootstatus "$D" -b >/dev/null; xcrun simctl install "$D" "$APP"; start da hjem; sleep 25; xcrun simctl io "$D" screenshot "$UD/i-ipad-forside.png"; start da film:2; sleep 14; xcrun simctl io "$D" screenshot "$UD/i-ipad-film.png"
ls ~/Library/Logs/DiagnosticReports/App*.ips >/dev/null 2>&1 && { echo "PRØVE FEJL appen lukkede ned"; cp ~/Library/Logs/DiagnosticReports/App*.ips "$UD/"; }
cp /tmp/skud/* "$UD/" 2>/dev/null; exit 0
