# Checks

Run these before and after any change you can't eyeball. They need Python with Playwright and a local server.

```sh
python3 -m http.server 8765            # from the repo root, in another terminal
python3 tools/check/smoke.py /tmp/before.json      # every page: errors, console errors, a fingerprint
python3 tools/check/gametrace.py /tmp/before.json  # the game, seeded: look, enter and draw rooms
# … make the change …
python3 tools/check/gametrace.py /tmp/after.json
python3 tools/check/compare.py /tmp/before.json /tmp/after.json   # SAME, or what changed
```

`gametrace.py` fixes the random seed and the clock, waits for every image, then:
looks at a 25×25 grid around the bookstore door, asks every building whether it has a room,
enters and draws 140 rooms, and draws the title, create, map and almanac screens.
A refactor that changes no behaviour gives `SAME`. Outdoor walk frames load map tiles
asynchronously, so `compare.py` treats their pixels as advisory.

## The worldview guides

`guides.py` records what the manga, classics and school guides show through one fixed sequence and compares two
recordings. Use it for any change to `guide-app/` or a guide's page:

```sh
python3 -m http.server 8790                                     # from the repo root
BASE=http://localhost:8790 python3 tools/check/guides.py record /tmp/before.json.gz
# … make the change …
BASE=http://localhost:8790 python3 tools/check/guides.py record /tmp/after.json.gz
python3 tools/check/guides.py compare /tmp/before.json.gz /tmp/after.json.gz   # SAME, or the exact differences
```

Each guide runs in a fresh browser with cleared storage, a fixed clock and fixed random numbers. Requests to other
sites are blocked (cover pictures and web fonts don't load), except the two script libraries the entry pages use,
which are fetched once into `/tmp/guides-check-cache` and served from there. The sequence: the loading screen (with
only the realign file in, so its percentage is fixed), first load, the landing page, two searches, the first two
results' entry pages, two traditions, an age or grade filter, worst-first sort, By the numbers, Popular, By
philosophy, About, Glossary, How we grade, four steps of the family quiz, the Explore menu opened, and a 390×844
phone load. After each step it keeps the visible text, counts of key elements, the URL hash, localStorage, a few
computed colours, a layout fingerprint, and page and console errors. A full run takes about two minutes;
`GUIDES=school-guide` runs one guide. `compare` prints text as line diffs and layout as counts of moved boxes.
Keep baselines in `tools/check/baselines/` (ignored by git) or `/tmp`.

All scripts expect Chrome at `/usr/bin/google-chrome`; change `executable_path` if yours is elsewhere.
Set `BASE=http://localhost:PORT` to test another server, such as a copy of an older commit.

## New art for the game

`artcheck.py` checks a freshly drawn sprite (a ChatGPT walk sheet on flat magenta, or a still foe) against the art
rules in claude/sprite-art-pipeline.md before it goes into a hidden draft: background, 4x4 grid, one pixel size,
the #1a1410 outline, no anti-aliasing, palette size, one baseline for the feet, and left/right rows that mirror.
It prints each fault with its measurement so the image can be sent back, and exits 1 on any fault. It is meant for
raw drawings; the game's finished, cut-out sheets were processed by hand and are not expected to pass.

```sh
python3 tools/check/artcheck.py drawn.png --kind walk
python3 tools/check/artcheck.py foe.png --kind foe
```
