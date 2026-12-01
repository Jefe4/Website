#!/usr/bin/env python3
"""Local preview of the static export in out/ (Python standard library only).

Like `python3 -m http.server`, plus gzip for text files and cache headers for
hashed assets, so a local Lighthouse run sees roughly what a real static host serves.
Usage: python3 scripts/serve.py [port]   (binds to 127.0.0.1 only)
"""
import gzip
import http.server
import os
import sys
from functools import partial

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'out')
TEXT = ('.html', '.css', '.js', '.json', '.svg', '.txt', '.map')


class Handler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            if not self.path.split('?')[0].endswith('/'):
                return super().send_head()
            path = os.path.join(path, 'index.html')
        if not os.path.exists(path):
            self.send_response(404)
            body = open(os.path.join(ROOT, '404.html'), 'rb').read() if os.path.exists(os.path.join(ROOT, '404.html')) else b'Not found'
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return None
        ctype = self.guess_type(path)
        data = open(path, 'rb').read()
        gz = path.endswith(TEXT) and 'gzip' in self.headers.get('Accept-Encoding', '')
        if gz:
            data = gzip.compress(data, 6)
        self.send_response(200)
        self.send_header('Content-Type', ctype + ('; charset=utf-8' if ctype.startswith('text/') or ctype.endswith('javascript') else ''))
        if gz:
            self.send_header('Content-Encoding', 'gzip')
            self.send_header('Vary', 'Accept-Encoding')
        if '/_next/static/' in self.path or '/assets/' in self.path:
            self.send_header('Cache-Control', 'public, max-age=31536000, immutable')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        import io
        return io.BytesIO(data)


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 4317
    server = http.server.ThreadingHTTPServer(('127.0.0.1', port), partial(Handler, directory=ROOT))
    print(f'Serving out/ at http://127.0.0.1:{port}/', flush=True)
    server.serve_forever()
