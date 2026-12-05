# DPP UI

A gallery of 10 mobile UIs (393×852). Only one UI is shown at a time.

## Work on one UI

```
python3 dev.py 3
```

This opens UI 3 on its own, and the page reloads every time you save.

Each UI lives in its own folder: `site/uis/ui-03/`

- `ui.json` holds the name, the author and the list of screens (1–5), in display order
- `screen-1.html`, `screen-2.html` … are the screens. Each one is a normal HTML page at 393×852
- `style.css` holds styles shared by all the screens

To add a screen, create `screen-2.html` and add it to `"screens"` in `ui.json`.

**Rule:** only change files in your own UI folder. Then you and Matias never get merge conflicts.

## See the whole site

```
python3 dev.py
```

## Deploy

Every push to `main` deploys automatically to PythonAnywhere through GitHub Actions (`.github/workflows/deploy.yml`).
This requires the repo secret `PA_API_TOKEN` (Settings → Secrets and variables → Actions).
