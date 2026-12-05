#!/usr/bin/env python3
"""Local server with live reload.

    python3 dev.py 3    -> shows only UI 3, reloads when its files change
    python3 dev.py      -> the full site (contents + all 10 UIs)
"""
import json
import os
import sys
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")


def latest_mtime(*dirs):
    return max(
        (os.path.getmtime(os.path.join(d, f)) for top in dirs for d, _, fs in os.walk(top) for f in fs),
        default=0,
    )


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):
        pass

    def do_GET(self):
        url = urlparse(self.path)
        if url.path == "/__version":
            n = parse_qs(url.query).get("ui", [""])[0]
            dirs = [os.path.join(SITE, "assets")]
            if n.isdigit():
                dirs.append(os.path.join(SITE, "uis", f"ui-{int(n):02d}"))
            body = json.dumps({"v": latest_mtime(*dirs)}).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()


def main():
    ui = sys.argv[1] if len(sys.argv) > 1 else None
    if ui and not (ui.isdigit() and 1 <= int(ui) <= 10):
        sys.exit("Usage: python3 dev.py [1-10]")
    for port in range(8000, 8020):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", port), partial(Handler, directory=SITE))
            break
        except OSError:
            continue
    else:
        sys.exit("No free port between 8000 and 8019")
    url = f"http://localhost:{port}/" + (f"preview.html?ui={int(ui)}" if ui else "")
    print(f"Serving {url}  (Ctrl+C to stop)")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
