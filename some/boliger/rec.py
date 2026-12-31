"""Optager reelen billede for billede. Kør server i roden på 8080. rec.py A|B|C|D [prøvetider]"""
import sys,math,subprocess
from playwright.sync_api import sync_playwright
s=sys.argv[1];proev=[float(x) for x in sys.argv[2:]];U=12/7;FPS=30
LEN={'A':5*U,'B':2*U,'C':3*U,'D':3*U+.02}[s];G0={'A':0,'B':5*U,'C':7*U,'D':10*U}[s]
n0,n1=round(G0*FPS),round((G0+LEN)*FPS)
TID="""(()=>{let nu=1000;const kø=[],t=[];window._start=()=>{};performance.now=()=>nu;window.requestAnimationFrame=f=>(kø.push(f),kø.length);const st=window.setTimeout.bind(window);let v=false;window.setTimeout=(f,ms,...a)=>v?(t.push([nu+(ms||0),f]),9e6+t.length):st(f,ms,...a);window._virk=()=>v=true;
window._skridt=ms=>{nu+=ms;for(let i=t.length-1;i>=0;i--)if(t[i][0]<=nu){const f=t[i][1];t.splice(i,1);f()}const k=kø.splice(0);k.forEach(f=>f(nu))}})()"""
BANE=[(0,1.3125,7.52),(.95,1.3125,7.52),(1.65,4.0,7.95),(2.3,4.0,7.95),(2.95,4.2,9.05),(99,4.2,9.05)]
bl=lambda x:0 if x<=0 else 1 if x>=1 else x*x*(3-2*x)
mix=lambda a,b,u:a+(b-a)*u
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:print('FEJL',e));pg.add_init_script(TID)
    pg.goto(f'http://localhost:8080/some/boliger/film.html?s={s}');pg.wait_for_function('window.klar',timeout=180000,polling=300);pg.evaluate('_virk()')
    J=pg.evaluate;done=set()
    def en(k,f):
        if k not in done: done.add(k);f()
    J("for(let i=0;i<4;i++)_skridt(33)")
    if s=='B':
        J("A.gaa('stue')");J("for(let i=0;i<60;i++)_skridt(33)");Y,PI=J('[A.pos.y,A.pos.p]');print('B',J('A.pos'))
    if s=='C':
        J("A.egen('klaver',150,62,122)");J("for(let i=0;i<4;i++)_skridt(33)");J("A.vink({az:.0,po:.62,af:.80})")
        J("""window.kl=()=>A.et[0].mob.children.find(g=>g.userData.eget);window.paaSk=(x,y,z)=>{const c=A.cam;c.updateMatrixWorld();const v=c.position.clone().set(x,y,z).project(c);return[(v.x+1)*540,(1-v.y)*960]}""");J("_skridt(33)")
        print('klaver',J('[kl().position.x,kl().position.z,kl().rotation.y,sidst]'),J("A.et[0].mob.children.map(g=>[g.userData.t,+g.position.x.toFixed(2),+g.position.z.toFixed(2)])"))
    if not proev:
        out=f'{s}.mp4';ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-r','30',f'tmp_{s}.mp4'],stdin=subprocess.PIPE)
    vis=[round(x*FPS) for x in proev]
    ned=False;sted=None
    for i in range(n1-n0):
        t=i/FPS
        if s=='A':
            if t<2*U: J(f"A.vink({{az:{mix(-1.0,-.42,bl(t/(2*U)))},po:{mix(.72,.60,bl((t-U)/U))},af:{mix(1.0,.92,t/(2*U))}}})")
            if t>=U: en('tag',lambda:J('A.tag()'))
            if 2*U<=t<4.35: J(f"A.vink({{az:{mix(-.42,-.2,bl((t-2*U)/1))},po:{mix(.60,.5,bl((t-2*U)/1))},af:.92}})")
            if 3.65<=t<4.5:
                if not sted: sted=J("(()=>{const c=A.cam,r=B.plan.etager[0].rum.find(r=>r[0]==='stue');c.updateMatrixWorld();const v=c.position.clone().set((r[2]+r[4]/2)/100,.9,(r[3]+r[5]/2)/100).project(c);return[(v.x+1)*540,(1-v.y)*960]})()")
                u=bl((t-3.65)/.5);d=t>=4.2;J(f"window.finger=[{mix(960,sted[0],u)},{mix(1500,sted[1],u)},{int(d)},{min(1,(t-3.65)/.15)}]")
            elif t>=4.5: en('v',lambda:J('window.finger=null'))
            if t>=4.28: en('ind',lambda:J("A.gaa('stue')"))
            if t>=5.45:
                en('yy',lambda:done.add(('y',J('A.pos.y'),J('A.pos.p'))));y=[d for d in done if isinstance(d,tuple)][0];J(f"A.saet({{y:{y[1]+.16*math.sin((min(t,4*U+.1)-5.45)*1.0)+.46*bl((t-4*U-.1)/1.05)},p:{y[2]}}})")
            if t>=4*U: en('aften',lambda:J('A.saetLys(1)'))
        if s=='B':
            F=[('#fbf6ec','#ffffff'),('#8fa593','#ffffff'),('#c4836a','#e9d3b4'),('#3f5a78','#b98f66')];k=min(3,int(t/(U/2)))
            en(('f',k),lambda:J(f"A.saetFarve('{F[k][0]}','{F[k][1]}')"));J(f"A.saet({{y:{Y+.22-.44*t/LEN},p:{PI}}})")
        if s=='C':
            en('st',lambda:J("window.k0=[kl().position.x,kl().position.z]"));T=BANE
            for (a,xa,za),(c,xc,zc) in zip(T,T[1:]):
                if a<=t<c: u=bl((t-a)/(c-a));x,z=mix(xa,xc,u),mix(za,zc,u);break
            else: x,z=T[-1][1:]
            P=J(f"paaSk({x},.0,{z})");nede=.55<=t<3.3
            if nede and not ned: pg.mouse.move(*P);pg.mouse.down();ned=True
            elif nede: pg.mouse.move(*P)
            elif ned: pg.mouse.up();ned=False
            if t>=1.2: en('sv',lambda:J('window.visSvar=1'))
            J(f"window.finger=[{P[0]},{P[1]},{int(ned)},{min(1,t/.2) if t<3.4 else max(0,1-(t-3.4)/.25)}]")
            if t>3.3: J(f"A.vink({{az:{mix(0,-.18,bl((t-3.3)/1.8))},af:{mix(.80,.72,bl((t-3.3)/1.8))}}})")
        J(f'_skridt({1000/FPS})');J(f'ov({t})')
        if proev:
            if i in vis: J("window.A&&A.tegn()");pg.screenshot(path=f'/tmp/p_{s}_{i:03d}.jpg',type='jpeg',quality=85);print(s,t,J('window.svar'))
            if i>=max(vis): break
        else: ff.stdin.write(pg.screenshot(type='jpeg',quality=94))
    if not proev:
        ff.stdin.close()
        if ff.wait()==0: subprocess.run(['mv',f'tmp_{s}.mp4',out]);print(out,n1-n0)
