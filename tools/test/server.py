# viser siden lokalt, samler alt.html af sine dele og fanger fejl fra foerste linje
import http.server,socketserver,os,re,sys
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')); PORT=int(sys.argv[1]) if len(sys.argv)>1 else 8126
S=re.search(r"S=b'(.*?)'\nclass",open(R+'/tools/safari/server.py',encoding='utf8').read(),re.S)[1].encode()
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        p=s.translate_path(s.path)
        if os.path.isdir(p):
            if not s.path.split('?')[0].endswith('/'): s.send_response(301); s.send_header('Location',s.path.split('?')[0]+'/'+('?'+s.path.split('?')[1] if '?' in s.path else '')); s.send_header('Content-Length','0'); s.end_headers(); return
            p=os.path.join(p,'index.html')
        elif not os.path.exists(p) and os.path.exists(p+'.html'): p+='.html'
        if p.endswith('.html') and os.path.exists(p):
            t=open(p,encoding='utf8').read()
            if t.startswith('---'): t=re.sub(r'^---.*?---\n','',t,flags=re.S); t=re.sub(r'\{%\s*include\s+([\w.-]+)\s*%\}',lambda m:open(R+'/_includes/'+m[1],encoding='utf8').read(),t)
            b=t.encode(); i=b.lower().find(b'<head'); i=b.find(b'>',i)+1 if i>=0 else 0; b=b[:i]+S+b[i:]
            s.send_response(200); s.send_header('Content-Type','text/html; charset=utf-8'); s.send_header('Content-Length',str(len(b))); s.end_headers(); s.wfile.write(b); return
        if not os.path.exists(p):
            b=open(R+'/404.html','rb').read(); s.send_response(404); s.send_header('Content-Type','text/html; charset=utf-8'); s.send_header('Content-Length',str(len(b))); s.end_headers(); s.wfile.write(b); return
        super().do_GET()
class T(socketserver.ThreadingMixIn,http.server.HTTPServer): daemon_threads=True; allow_reuse_address=True; request_queue_size=128
T(('127.0.0.1',PORT),H).serve_forever()
