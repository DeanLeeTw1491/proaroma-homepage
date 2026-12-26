# 本機預覽用的小伺服器：python3 serve.py [port]
import sys,os,http.server
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'dist'))
class S(http.server.ThreadingHTTPServer): request_queue_size=128
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self): self.send_header('Cache-Control','no-cache'); super().end_headers()
    def log_message(self,*a): pass
S(('127.0.0.1',int(sys.argv[1]) if len(sys.argv)>1 else 4178),H).serve_forever()
