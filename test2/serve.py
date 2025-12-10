import http.server
import socketserver
import mimetypes
import os

# Ensure .js is served with an executable MIME type
mimetypes.add_type('application/javascript', '.js')

PORT = 8000
ROOT = os.path.dirname(__file__)

os.chdir(ROOT)

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

if __name__ == '__main__':
    handler = QuietHandler
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        print(f"Serving HTTP on 0.0.0.0 port {PORT} (http://0.0.0.0:{PORT}/) ...")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print('\nServer stopped')
