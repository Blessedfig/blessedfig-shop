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

Both scripts expect Chrome at `/usr/bin/google-chrome`; change `executable_path` if yours is elsewhere.
Set `BASE=http://localhost:PORT` to test another server, such as a copy of an older commit.
