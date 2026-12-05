#!/usr/bin/env python3
"""Upload site/ + app.py to PythonAnywhere (EU) and reload the web app.

    PA_API_TOKEN=... python3 deploy.py           # deploy
    PA_API_TOKEN=... python3 deploy.py --setup   # first time only: create the web app

Runs automatically from GitHub Actions on every push to main.
Without PA_API_TOKEN it skips (exit 0), so pushes never fail before hosting is set up.
"""
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid

USER = "AUCC"
API = f"https://eu.pythonanywhere.com/api/v0/user/{USER}"
DOMAIN = f"{USER.lower()}.eu.pythonanywhere.com"
REMOTE = f"/home/{USER}/dpp_ui"
WSGI_FILE = f"/var/www/{DOMAIN.replace('.', '_')}_wsgi.py"
HERE = os.path.dirname(os.path.abspath(__file__))
TOKEN = os.environ.get("PA_API_TOKEN", "").strip()


def call(method, path, body=None, content_type=None, ok_codes=(200, 201, 204)):
    for attempt in range(6):
        req = urllib.request.Request(API + path, data=body, method=method)
        req.add_header("Authorization", f"Token {TOKEN}")
        if content_type:
            req.add_header("Content-Type", content_type)
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.status, r.read().decode(errors="replace")
        except urllib.error.HTTPError as e:
            text = e.read().decode(errors="replace")
            if e.code == 429 and attempt < 5:
                # PythonAnywhere rate limit: wait as long as it asks, then retry.
                m = re.search(r"(\d+) seconds", text)
                wait = int(m.group(1)) + 2 if m else 30
                print(f"rate limited, waiting {wait}s …")
                time.sleep(wait)
                continue
            if e.code in ok_codes:
                return e.code, ""
            raise SystemExit(f"{method} {path} failed: {e.code} {text[:300]}")


def upload(remote_path, content):
    b = uuid.uuid4().hex
    body = (
        f'--{b}\r\nContent-Disposition: form-data; name="content"; filename="f"\r\n'
        f"Content-Type: application/octet-stream\r\n\r\n"
    ).encode() + content + f"\r\n--{b}--\r\n".encode()
    call("POST", f"/files/path{urllib.parse.quote(remote_path)}", body, f"multipart/form-data; boundary={b}")


def form(data):
    return urllib.parse.urlencode(data).encode(), "application/x-www-form-urlencoded"


def setup():
    status, text = call("POST", "/webapps/", *form({"domain_name": DOMAIN, "python_version": "python310"}),
                        ok_codes=(200, 201, 400))
    print("Web app:", "created" if status in (200, 201) else f"not created ({text or 'probably exists already'})")
    wsgi = f'import sys\nsys.path.insert(0, "{REMOTE}")\nfrom app import app as application\n'
    upload(WSGI_FILE, wsgi.encode())
    print("WSGI file written:", WSGI_FILE)


def deploy():
    files = [("app.py", os.path.join(HERE, "app.py"))]
    site = os.path.join(HERE, "site")
    for d, _, fs in os.walk(site):
        for f in fs:
            if f.startswith("."):
                continue
            full = os.path.join(d, f)
            files.append((os.path.relpath(full, HERE).replace(os.sep, "/"), full))
    for rel, full in sorted(files):
        with open(full, "rb") as fh:
            upload(f"{REMOTE}/{rel}", fh.read())
        print("uploaded", rel)
    call("POST", f"/webapps/{DOMAIN}/reload/")
    print(f"Reloaded https://{DOMAIN}/")


if __name__ == "__main__":
    if not TOKEN:
        if os.environ.get("GITHUB_ACTIONS"):
            # Shows as a yellow warning on the run in GitHub, instead of a silent green tick.
            print("::warning::Not deployed: add the repo secret PA_API_TOKEN "
                  "(Settings → Secrets and variables → Actions).")
        print("PA_API_TOKEN not set: skipping deploy.")
        sys.exit(0)
    if "--setup" in sys.argv:
        setup()
    deploy()
