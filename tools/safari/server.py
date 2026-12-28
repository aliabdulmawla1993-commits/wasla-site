# viser siden lokalt og samler fejl fra første linje
import http.server,socketserver,os,mimetypes
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')); S=b'<script>window.__e=[];addEventListener("error",function(e){__e.push(e.message?String(e.message).slice(0,160)+" @"+String(e.filename||"").split("/").pop().split("?")[0]+":"+e.lineno:"mangler "+((e.target&&(e.target.currentSrc||e.target.src||e.target.href))||"?"))},true);addEventListener("unhandledrejection",function(e){__e.push("afvist: "+String(e.reason).slice(0,160))});(function(c){console.error=function(){__e.push("console: "+[].map.call(arguments,String).join(" ").slice(0,200));c.apply(console,arguments)}})(console.error);</script>'
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        p=s.translate_path(s.path)
        if os.path.isdir(p): p=os.path.join(p,'index.html')
        elif not os.path.exists(p) and os.path.exists(p+'.html'): p+='.html'
        if p.endswith('.html') and os.path.exists(p):
            b=open(p,'rb').read(); i=b.lower().find(b'<head'); i=b.find(b'>',i)+1; b=b[:i]+S+b[i:]; s.send_response(200); s.send_header('Content-Type','text/html; charset=utf-8'); s.send_header('Content-Length',str(len(b))); s.end_headers(); s.wfile.write(b); return
        super().do_GET()
class T(socketserver.ThreadingMixIn,http.server.HTTPServer): daemon_threads=True
T(('127.0.0.1',8125),H).serve_forever()
