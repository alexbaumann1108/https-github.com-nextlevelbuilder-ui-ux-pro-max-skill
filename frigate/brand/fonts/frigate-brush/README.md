# Frigate Brush

Capital letters traced from the hand-brushed alphabet in `alphabet.jpg`, and
numbers and symbols from `symbols.png`, so they match the logo lettering.

- `FrigateBrush.otf`: install on your computer for flyers, shirts, signs.
- Capitals only. Lowercase typing shows the same capitals.
- Includes A–Z, 0–9 and `. , : ; ! ? ' " ( ) [ ] { } - – — _ / \ @ # $ % & * + = < > ~ ^ | € £ ¥`
  (curly quotes and phone dashes map to these). Anything else falls back to
  the next font.
- `build_font.py` rebuilds it from the two images (needs Python with numpy,
  scipy, pillow, potracer and fonttools, plus the letter and symbol position
  files it reads).

On the website it's used for headlines: the home page title, each page's
title, the fishery names and the closing "Let's go fishing" line.
