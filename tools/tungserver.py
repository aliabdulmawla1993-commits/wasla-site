"""Serverer en udgave af siden og lader den selv åbne et spil og flytte fingeren. Målinger skrives til skærmen."""
import http.server,sys,os,functools,urllib.parse
ROD,PORT,SPIL=sys.argv[1],int(sys.argv[2]),sys.argv[3]
JS=b'''<script>addEventListener('load',()=>{const v=ms=>new Promise(r=>setTimeout(r,ms)),rap=t=>fetch('/rapport?'+encodeURIComponent(t));
addEventListener('error',e=>rap('FEJL '+e.message));
(async()=>{await v(5000);const k=[...document.querySelectorAll('button')].find(b=>b.textContent.includes('NAVN'));if(!k)return rap('kortet mangler');
rap('start dpr '+devicePixelRatio+' '+innerWidth+'x'+innerHeight);k.click();await v(1500);const s=document.querySelector('#sgo');if(s)s.click();
for(let r=0;r<12;r++){let n=0,m=0,l=performance.now(),t0=l;const f=document.querySelector('.nat')||document.querySelector('.mb.leg');
await new Promise(d=>{const g=()=>{const t=performance.now();n++;m=Math.max(m,t-l);l=t;const b=f.getBoundingClientRect(),a=(t-t0)/600;
if(r>=2)for(const y of n==1?['pointerdown']:['pointermove'])f.dispatchEvent(new PointerEvent(y,{bubbles:true,pointerType:'touch',clientX:b.x+b.width*(.5+.4*Math.cos(a)),clientY:b.y+b.height*(.5+.4*Math.sin(a))}));
t-t0<4000?requestAnimationFrame(g):d()};requestAnimationFrame(g)});rap((r<2?'stille ':'finger ')+'billeder/s '+Math.round(n/4)+' laengste ms '+Math.round(m))}
rap('SLUT')})()})</script></body>'''.replace(b'NAVN',SPIL.encode())
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def do_GET(s):
        if s.path.startswith('/rapport'):
            print('MÅL',urllib.parse.unquote(s.path[9:]),flush=True);s.send_response(204);s.end_headers();return
        if s.path.split('?')[0] in('/','/nour/','/nour/index.html'):
            d=open(ROD+'/nour/index.html','rb').read();i=d.rindex(b'</body>');d=d[:i]+JS+d[i+7:]
            s.send_response(200);s.send_header('Content-Type','text/html; charset=utf-8');s.send_header('Content-Length',str(len(d)));s.end_headers();s.wfile.write(d);return
        super().do_GET()
http.server.ThreadingHTTPServer(('127.0.0.1',PORT),functools.partial(H,directory=ROD)).serve_forever()
