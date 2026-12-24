# Poster rendering

Turns a poster artboard from the Claude posters canvas into a PNG for the website.

    cd tools/poster && npm install && cd ../..
    pip install --break-system-packages playwright   # if needed
    python3 tools/poster/render.py P006.dc.html src/assets/posters/2026-12-28-short-title.png

Name the PNG `YYYY-MM-DD-short-title.png` with the day it should be posted.
The website hides a poster until that day (Japan time), shows the newest 3 on
the home page and all of them on /reminders. Commit to `main`; Netlify publishes it.
