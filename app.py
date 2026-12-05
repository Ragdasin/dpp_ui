"""WSGI app for PythonAnywhere: serves the static files in site/."""
import os

from flask import Flask, send_from_directory

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")
app = Flask(__name__, static_folder=None)


@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve(path):
    if path == "" or path.endswith("/"):
        path += "index.html"
    return send_from_directory(SITE, path)
