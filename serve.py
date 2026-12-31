#!/usr/bin/env python3
"""Serve the atlas locally and open it in your browser. No dependencies."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Timer
import webbrowser

ROOT = Path(__file__).resolve().parent

class AtlasHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

handler = partial(AtlasHandler, directory=str(ROOT))
server = None
for port in range(8000, 8021):
    try:
        server = ThreadingHTTPServer(("127.0.0.1", port), handler)
        break
    except OSError:
        continue
if server is None:
    raise SystemExit("All local ports 8000–8020 are busy. Close an old local server and try again.")
url = f"http://127.0.0.1:{server.server_port}/"
print(f"NarVis Animation Atlas: {url}\nKeep this window open. Replace papers.csv and refresh to update.\nPress Ctrl+C to stop.", flush=True)
Timer(0.4, lambda: webbrowser.open(url)).start()
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
