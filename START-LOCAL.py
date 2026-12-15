#!/usr/bin/env python3
"""Launch Audio Visual React without internet or additional Python packages."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser
root = Path(__file__).resolve().parent
handler = partial(SimpleHTTPRequestHandler, directory=str(root))
with ThreadingHTTPServer(("127.0.0.1", 8765), handler) as server:
    url = f"http://127.0.0.1:{server.server_port}/"
    print(f"Audio Visual React: {url}\nKeep this window open. Ctrl+C to stop.")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
