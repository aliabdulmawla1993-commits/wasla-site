# samler den nye side ud fra den gamle (HTML, bevægelse, kort) og den nye kode i js.txt
import re,subprocess
gl=subprocess.run(['git','-C','/home/claude/demoer','show','0d6d2b2d:cases/legetoej-3d.html'],capture_output=True,text=True,check=True).stdout
js=open('/home/claude/w/toy/ny/js.txt',encoding='utf-8').read()
def mellem(a,b): i=gl.index(a); return gl[i:gl.index(b,i)]
bev=mellem('/* ---------- bevægelse ---------- */','/* ---------- pege, trække, trykke ---------- */')
rute=mellem('function naeste(){','/* ---------- varekort og kurv ---------- */')
kort=mellem('/* ---------- kort ---------- */','/* ---------- nærmeste vare ---------- */')
naer=mellem('/* ---------- nærmeste vare ---------- */','/* ---------- loop ---------- */')
def en(t,a,b,n=1): assert t.count(a)==n,(t.count(a),a[:80]); return t.replace(a,b)
kort=en(kort,"['Nyheder',-9.9,9.1],['Bolde',-2.6,6.2],['Kasse',10.6,8.2]]","['Nyheder',-9.6,8.95],['Bolde',-2.6,6.2],['Kasse',10.6,7.9],['Byg selv',6.95,-1.4],['Klaver',1.35,5.75],['Racer',11.9,2.65]]")
kort=en(kort,"if(!c||c.y>3)continue;mx.beginPath();mx.arc(X(c.x),Z(c.z),6,0,7);","if(!c||c.y>3)continue;mx.beginPath();mx.arc(X(c.x),Z(c.z),5,0,7);")
kort=en(kort,"rgba(255,204,51,.95)","rgba(246,185,44,.95)")
naer=en(naer,"$('nearp').textContent=fmt(best.userData.p.p);","$('nearp').textContent=best.userData.p.byg?'byg selv':fmt(best.userData.p.p);")
naer=en(naer,"nearB.onclick=()=>{if(nearW)openCard(nearW);};","nearB.onclick=()=>{if(!nearW)return;const u=nearW.userData;if(u.p.byg)aabnByg();else{if(u.leg)u.leg(null);openCard(nearW);}};")
naer=en(naer,"let best=null,bd=3.2;if(!down&&","let best=null,bd=3.2;if(!(KLAV&&KLAV.sang)&&!down&&")
bev=en(bev,"if(e.code==='Escape'){if($('drawer')","if(e.code==='Escape'){if(viewing)stLuk();else if($('drawer')")
bev=en(bev,"addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input'))return;keys[e.code]=true;","addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input')&&e.code!=='Escape')return;if(viewing&&e.code!=='Escape')return;keys[e.code]=true;")
bev=en(bev,"$('find').classList.remove('on');}});","$('find').classList.remove('on');$('findb').setAttribute('aria-expanded','false');}});")
bev=en(bev,'9.4-e*1.6','9.4-e*(innerWidth<innerHeight?1:1.6)')
for k,v in(('@@BEVAEGELSE@@',bev),('@@RUTE@@',rute),('@@KORT@@',kort),('@@NAER@@',naer)): js=en(js,k,v.strip())
i=gl.index('<script type="module">')+len('<script type="module">'); j=gl.index('</script>',i); ny=gl[:i]+'\n'+js+gl[j:]
ny=en(ny,'<script type="importmap">{"imports":{"three":"/lib/three160.js?v=745530",','<script type="importmap">{"imports":{"three":"/lib/three160.js?v=745530",')
# --- HTML ---
ny=en(ny,'<b style="background:#3fa9f5"></b><b style="background:#3ccf7a"></b></i>Klodsen','<b style="background:#3fa9f5"></b></i>Klodsen')
ny=en(ny,'Det her er en demo. I jeres butik kobler vi betaling på med MobilePay, kort, klik og hent og levering.','Det her er en demo. Betaling og levering kan muligvis kobles til jeres nuværende systemer. Først undersøger vi muligheder, pris og omfang, så I ved, hvad løsningen kræver.')
ny=en(ny,'''  <button type="button" class="x" id="cardx" aria-label="Luk">×</button>
  <small id="ckind">Legetøj</small>
  <h2 id="cname">Navn</h2>
  <p id="cdesc"></p>
  <p class="stock" id="cstock"></p>
  <div class="pr" id="cprice"></div>
  <div class="row"><button type="button" class="btn d" id="cadd">Læg i kurv</button><button type="button" class="btn l" id="cgo">Gå tættere på</button></div>''','''  <button type="button" class="x" id="cardx" aria-label="Luk">×</button>
  <div class="ct"><i class="cfoto" id="cfoto" hidden></i><div><small id="ckind">Legetøj</small>
  <h2 id="cname">Navn</h2>
  <div class="pr" id="cprice"></div></div></div>
  <p id="cdesc"></p>
  <p class="stock" id="cstock"></p>
  <div class="row"><button type="button" class="btn d" id="cadd">Læg i kurv</button><button type="button" class="btn l" id="coen" aria-pressed="false">♡ Ønsk</button></div>
  <div class="row r2"><button type="button" class="lk" id="csang" hidden>Lær en sang</button><button type="button" class="lk" id="c3d">Se i 3D</button><button type="button" class="lk" id="cgo">Gå hen til den</button></div>''')
ny=en(ny,'''  <h2 id="dtitle"><span id="dt">Kurv</span> <button type="button" id="close">Luk</button></h2>
''','''  <h2 id="dtitle"><span id="dt">Kurv</span> <button type="button" id="close">Luk</button></h2>
  <div class="faner" id="faner" role="tablist"><button type="button" role="tab" id="fk" aria-selected="true">Kurv <b></b></button><button type="button" role="tab" id="fo" aria-selected="false">Ønskeseddel <b></b></button></div>
  <div id="oenpart" style="display:none">
    <label class="onavn">Hvis ønskeseddel er det?<input id="onavn" maxlength="40" placeholder="Skriv et navn" autocomplete="off"></label>
    <div class="lines" id="olines"></div>
    <div class="tot"><span>Alle ønsker</span><span id="osum">0 kr.</span></div>
    <button type="button" class="pay" id="odel" disabled>Send ønskesedlen</button>
    <p class="note">Linket virker med det samme. Den, der får det, ser ønskerne og kan gå hen til varen i butikken.</p>
  </div>
''')
ny=en(ny,'aria-live="polite"><b>Emil</b>','aria-live="polite"><b>Frida</b>')
ny=en(ny,'<button type="button" class="bub glass" id="bub"','<button type="button" class="aften glass" id="aften" aria-pressed="false"><i></i><span>Aften</span></button>\n<button type="button" class="bub glass" id="bub"')
ny=en(ny,'<a class="badge glass" href="/#kontakt"><b>W</b><span>Demo bygget af<strong>Wasla</strong></span></a>','''<section class="studie" id="studie" aria-live="polite">
  <div class="sh"><div><b id="stt"></b><span id="stp"></span></div><button type="button" id="stx">Luk</button></div>
  <p class="sthj">Træk for at dreje. Knib for at komme tættere på.</p>
  <div class="sb vis"><button type="button" class="btn d" id="stk">Læg i kurv</button></div>
  <div class="sb byg"><div class="bl"><div class="bk" id="bk" role="group" aria-label="Klods"></div><button type="button" class="lk" id="bdrej" aria-pressed="false">Drej</button></div><div class="bf" id="bf" role="group" aria-label="Farve"></div><p id="bn"></p><div class="br"><button type="button" class="lk" id="bfor">Fortryd</button><button type="button" class="lk" id="bryd">Ryd</button><button type="button" class="lk" id="bhus">Byg et hus for mig</button></div><button type="button" class="btn d" id="bkob">Læg modellen i kurven</button></div>
</section>

<a class="badge glass" href="/#kontakt"><b>W</b><span>Fiktiv demo fra<strong>Wasla</strong></span></a>''')
ny=en(ny,"Klodsen er en demo af en stor legetøjsbutik, man kan gå rundt i på nettet. Gå ned ad gangene, find varen på kortet, se pris og lager, og læg den i kurven. Klodsen er en fiktiv butik, og varer og priser er eksempler.","Klodsen er en demo af en stor legetøjsbutik, man kan gå rundt i på nettet. Tryk på en æske, og se varen i 3D. Byg din egen model ved byggebordet, og send ønskesedlen til familien. Klodsen er en fiktiv butik, og varer og priser er eksempler.")
ny=en(ny,'Gå rundt i en stor legetøjsbutik på nettet: gange med varer, nyheder på podier, boldbassin, tog under loftet og en medarbejder ved kassen. En demo fra Wasla.','Gå rundt i en stor legetøjsbutik på nettet. Se varerne i 3D, byg din egen model ved byggebordet, og send ønskesedlen til familien. En demo fra Wasla.')
ny=en(ny,'Gå med <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> eller piletasterne · træk for at kigge · tryk på gulvet eller en vare','<span class="tast">Gå med <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> eller piletasterne</span><span class="ror">Gå med knappen</span> · træk for at kigge · tryk på gulvet eller en vare')
# --- udseende ---
css='''
@font-face{font-family:Bagel;font-display:swap;src:url(/fonts/bagel-fat-one-latin-400-normal.woff2) format('woff2')}
:root{--acc:#f6b92c;--dark:#23283c;--glass:rgba(35,40,60,.80)}
.logo,.card h2,.drawer h2,.load b,.sh b{font-family:Bagel,'Archivo',sans-serif;font-weight:400;letter-spacing:-.01em}
.logo{font-size:clamp(21px,2.3vw,28px)}
.card{width:min(360px,calc(100% - 28px));border-radius:22px;padding:16px}
.card .ct{display:flex;gap:14px;align-items:flex-start;margin-bottom:10px;padding-right:26px}.card h2{font-size:25px;margin:3px 0 7px;line-height:1.02}.card .pr{margin:0;font-size:19px}
.cfoto{flex:none;width:116px;height:100px;border-radius:12px;background-color:#eee4d3;box-shadow:0 2px 10px rgba(60,40,10,.18)}.cfoto[hidden],.btn[hidden],.lk[hidden]{display:none}
.card .age{vertical-align:middle;margin-left:7px;font:800 12px/1.5 'Archivo'}
.card .r2{margin-top:4px;justify-content:center;gap:22px}.lk{min-height:44px;padding:0 6px;font-weight:700;font-size:14px;color:var(--dark);text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(35,40,60,.35)}.lk:hover{text-decoration-color:currentColor}.lk:disabled{opacity:.35}
#coen[aria-pressed=true]{background:#fbe3e0;border-color:#d13a24;color:#a92a17}
.faner{display:flex;gap:4px;padding:4px;border-radius:14px;background:rgba(35,40,60,.08);margin-bottom:12px}.faner button{flex:1;min-height:44px;border-radius:11px;font-weight:700;font-size:14px;color:#4c4a52}.faner button[aria-selected=true]{background:#fff;color:var(--dark);box-shadow:0 1px 5px rgba(35,40,60,.16)}.faner b{color:#b3301c}
.mini{flex:none;width:62px;height:54px;border-radius:9px;background-color:#eee4d3;display:block}.line{align-items:center}.oen{display:flex;gap:2px;margin-left:auto}.oen button{min-height:44px;padding:0 8px;font-weight:700;font-size:13px;border-radius:10px;color:var(--dark)}.oen button:hover{background:rgba(0,0,0,.05)}.oen .f{font-size:19px;color:#6b5f52}
.onavn{display:block;font-size:13px;font-weight:700;color:#4c4a52}.onavn input{display:block;width:100%;margin:6px 0 10px;min-height:46px;padding:0 14px;border-radius:12px;border:1.5px solid rgba(0,0,0,.16);background:#fff;color:var(--dark);font:700 16px 'Archivo',sans-serif}
button.pay{display:block;width:100%;border:0}button.pay:disabled{opacity:.4;cursor:default}
.find .soeg{display:block;padding:6px 6px 2px}.find input{width:100%;min-height:46px;padding:0 14px;border-radius:12px;border:1.5px solid rgba(255,255,255,.22);background:rgba(255,255,255,.10);color:#fff;font:600 16px 'Archivo',sans-serif}.find input::placeholder{color:rgba(255,250,242,.7)}.find button{align-items:center;padding:6px 10px;min-height:48px}.find button span{flex:1}.find .mini{width:40px;height:35px;border-radius:7px}.find .mini.tom{background:conic-gradient(#f6b92c 25%,#43a868 0 50%,#3a8bd6 0 75%,#e0442c 0)}.ingen{padding:8px 14px 14px;color:var(--mute)}
.skjult{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.aften{position:fixed;z-index:5;left:clamp(14px,3vw,30px);top:calc(220px + env(safe-area-inset-top));display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px 0 11px;border-radius:999px;font-weight:700;font-size:14px}.aften i{width:15px;height:15px;border-radius:50%;box-shadow:inset -5px -3px 0 0 var(--acc);transform:rotate(-20deg)}.aften[aria-pressed=true] i{background:var(--acc);box-shadow:none}
@media(max-width:640px){.aften{left:auto;right:14px;top:calc(118px + env(safe-area-inset-top))}}
.help .tast{display:inline}.help .ror{display:none}@media(pointer:coarse){.help .tast{display:none}.help .ror{display:inline}}@media(max-width:760px) and (pointer:fine){.help{white-space:normal;width:max-content;max-width:calc(100vw - 28px);text-align:center;border-radius:20px;bottom:calc(80px + env(safe-area-inset-bottom))}}
body.viewing .aften,body.viewing .top,body.viewing .joy,body.viewing .help,body.viewing .badge,body.viewing .card,body.viewing .find,body.viewing .bub,body.viewing .near,body.viewing .map,body.viewing .maplbl{display:none!important}
.studie{position:fixed;inset:0;z-index:12;pointer-events:none;display:none;color:var(--dark)}body.viewing .studie{display:block}.studie button{pointer-events:auto}
.sh{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:14px;padding:calc(18px + env(safe-area-inset-top)) clamp(16px,3vw,34px) 0}.sh b{display:block;font-size:clamp(26px,4vw,42px);line-height:1}.sh span{display:block;margin-top:6px;font-weight:800;font-size:17px}.sh button{min-height:44px;padding:0 20px;border-radius:999px;background:var(--dark);color:#fff;font-weight:700}
.sthj{position:absolute;left:0;right:0;top:calc(96px + env(safe-area-inset-top));margin:0;text-align:center;font-size:13px;font-weight:600;color:#5d5a63;opacity:.9}@media(min-width:760px){.sthj{top:auto;bottom:26px;left:clamp(16px,3vw,34px);right:auto}}
.sb{position:absolute;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;width:min(400px,calc(100% - 28px))}body[data-st=vis] .sb.vis{display:flex}body[data-st=byg] .sb.byg{display:block}
.sb .btn{width:100%;min-height:52px;font-size:16px}.sb .btn:disabled{opacity:.4;cursor:default}
.sb.byg{padding:12px 14px 14px;border-radius:22px;background:#fffaf2;box-shadow:0 14px 44px rgba(40,50,70,.20);pointer-events:auto}
.bl{display:flex;justify-content:space-between;align-items:center;gap:6px}.bk,.bf{display:flex;gap:6px}.bk button{display:grid;place-items:center;width:58px;height:48px;border-radius:12px;border:1.5px solid rgba(35,40,60,.14)}.bk button[aria-pressed=true]{border-color:var(--dark);background:rgba(35,40,60,.07)}.bk i{display:grid;gap:3px}.bk i b{width:7px;height:7px;border-radius:2px;background:var(--dark)}
.bf{margin-top:9px;justify-content:space-between}.bf button{width:44px;height:44px;border-radius:50%;display:grid;place-items:center}.bf button::before{content:'';width:32px;height:32px;border-radius:50%;background:var(--f);box-shadow:inset 0 0 0 1.5px rgba(35,40,60,.16)}.bf button[aria-pressed=true]::before{outline:3px solid var(--dark);outline-offset:2px}
#bdrej[aria-pressed=true]{color:#b3301c}#bn{margin:8px 0 0;font-weight:800;font-size:15px}.br{display:flex;justify-content:space-between;gap:4px;margin-bottom:4px}
[hidden]{display:none!important}.sang{position:fixed;left:50%;top:calc(118px + env(safe-area-inset-top));transform:translateX(-50%);z-index:20;display:flex;align-items:center;gap:12px;padding:6px 6px 6px 16px;border-radius:999px;background:#fffaf2;color:#23283c;box-shadow:0 8px 26px rgba(40,50,70,.22);white-space:nowrap;font-size:15px}.sang i{width:min(34vw,150px);height:8px;border-radius:9px;background:rgba(35,40,60,.13);overflow:hidden}.sang u{display:block;height:100%;width:0;border-radius:9px;background:#e0442c;transition:width .2s}.sang button{min-height:40px;padding:0 14px;border-radius:999px;background:#23283c;color:#fffaf2;font-weight:800;font-size:14px}@media(max-width:640px){.sang{top:calc(178px + env(safe-area-inset-top))}}@media(max-height:520px){.sang{top:auto;bottom:calc(14px + env(safe-area-inset-bottom))}}
@media(max-width:374px){.top{padding-left:10px;padding-right:10px;gap:6px}.nav{gap:3px}.nav a,.nav button{padding:0 7px;font-size:11.5px;gap:4px}.nav .bag b{min-width:20px;height:20px}.logo{font-size:16px;gap:5px}.logo i{grid-template-columns:repeat(2,7px);gap:2px}.logo i b{width:7px;height:7px}}
@media(min-width:760px){.sb.byg{left:auto;right:clamp(16px,3vw,34px);transform:none;width:360px}}
@media(max-width:640px){.card{left:12px;right:12px;width:auto;top:auto;bottom:calc(12px + env(safe-area-inset-bottom));transform:none;padding:14px}.card p{font-size:14px;margin-bottom:6px}.cfoto{width:98px;height:85px}.card h2{font-size:22px}body.carding .joy,body.carding .help,body.carding .badge{display:none}}
@media(max-height:520px){.card{top:auto;bottom:10px;transform:none;max-height:calc(100% - 20px);overflow:auto}.sthj{display:none}.aften{top:calc(64px + env(safe-area-inset-top));left:calc(clamp(14px,3vw,30px) + 188px)}.sb.byg{bottom:10px;max-height:calc(100% - 84px);overflow:auto}}
'''
ny=en(ny,'https://wasla.dk/media/og/legetoej-3d.jpg"','https://wasla.dk/media/og/legetoej-3d.jpg?v=3"')
ny=en(ny,'<div class="toast" id="toast"></div>','<div class="toast" id="toast"></div>\n<div class="sang" id="sang" hidden><b id="sangn"></b><i><u id="sangu"></u></i><button type="button" id="sangx">Stop</button></div>')
k=ny.index('</style>\n<script>window.WASLA_DEMO=1'); ny=ny[:k]+css+ny[k:]
open('/home/claude/demoer/cases/legetoej-3d.html','w',encoding='utf-8').write(ny); print('side',len(ny))
