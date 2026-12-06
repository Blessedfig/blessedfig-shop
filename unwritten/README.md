# The Unwritten

A free, browser-based JRPG in the style of the early-'90s console games, set in the real town of Antigo,
Wisconsin. It runs as an easter egg on The Blessed Fig Tree's website: [theblessedfigtree.com/unwritten](https://www.theblessedfigtree.com/unwritten/).

Plain JavaScript in classic `<script>` tags: no build step, no framework. Open `index.html` through any
local web server and it runs.

## How it fits together

```
index.html          loads every script, in order, then starts the loop
js/data/  (46)      the real town as data: parcels, buildings, streets, trees, survey facts, menus.
                    Mostly generated from GIS and survey work; fixes/ holds hand corrections, queued by fixq.js
js/core/  (80)      the engine and the town: screen, input, loop, walking, rooms, people, places, sound
js/battle/ (18)     the story: the party, the foes (genre tropes), the turn-based battles, the opening
js/edu/   (12)      the skill tree and the schools
assets/  audio/     pictures and sound
guide/   law/       the player's guide and the legal page
cinema/  arcade/    the Palace's film player, and the bundled third-party arcade games at Respawn
```

Load order matters, because later files build on earlier ones. `js/core/base.js` comes first among the code and
owns the screen, drawing, text, input and the loop. Data files load just before the code that reads them, so data
and core are interleaved; the story (`battle/`) and the schools (`edu/`) come near the end, followed by a few core
files that extend them. The order of the `<script>` tags in `index.html` is the single source of truth.

### The few things everything shares

| Name | What it is | Where |
| --- | --- | --- |
| `G` | The saved game: where you are, your party, what you've seen. Saved to the browser with `saveGame()` | `core/play.js` |
| `mode`, `MODES` | The current screen, and every screen's `{ enter, update, draw }`. Switch with `setMode('walk')` | `core/base.js` |
| `say(lines, then)`, `ask(prompt, options)` | The dialog box | `core/play.js` |
| `TOWN`, `BLD` | The town data, and every building in it with its real address and outline | `data/town.js`, `core/town.js` |
| `ROOM_HOOK` | What a building's inside is like, by name or address | `core/rooms.js` |
| `FOES` | Every foe, its weaknesses and its lines | `battle/data_foes.js` |
| `extend`, `EXTENSIONS` | How feature files add behaviour to shared functions (below) | `core/base.js` |

### Adding to a shared function: `extend`

Most features are a small file that adds behaviour to a shared function such as `lookAt`, `enterRoom`,
`roomProp` or `drawBuilding`. The file gets the version before it as `next`, handles what is its own, and
passes everything else on:

```js
extend('lookAt', function (next, x, y) {
  if (x === FLAG.x && y === FLAG.y) return say(['The flag snaps in the wind off Antigo Lake.']);
  return next(x, y);
});
```

For a method on an object, such as a screen's `update`, use `extendMethod(MODES.walk, 'update', function (next) { … })`.
Later files wrap earlier ones. To see who extends what, type `EXTENSIONS` in the browser console.

## Common changes

- **A building's inside**: a one-off place (a named shop, the bank, the Kove) gets a `ROOM_HOOK` entry, by its name or
  address; most live in `core/rooms2.js`. Whole kinds of building (restaurants, retail, offices, civic, homes, outdoor spots)
  are handled by their own `core/rooms_*.js` file, which keeps a table of its places and extends `roomEligible` and `roomHook`.
- **A foe**: add it to `FOES` in `battle/data_foes.js`. Its picture goes in `assets/battle/foes/<art>.png`.
- **A screen**: define `MODES.yourscreen = { enter() {}, update() {}, draw() {} }` in a new file, add the file to `index.html`, and `setMode('yourscreen')` to open it.
- **A new file**: add its `<script>` tag to `index.html` after everything it uses.

Story lines marked as stand-ins in the code are placeholders for Christian to write. Players never see those notes;
add `?notes=1` to the game's address to show them while writing.

## Checking a change

```sh
python3 -m http.server 8765                                  # from the repo root
python3 tools/check/gametrace.py /tmp/before.json            # before the change
python3 tools/check/gametrace.py /tmp/after.json             # after it
python3 tools/check/compare.py /tmp/before.json /tmp/after.json
```

The trace fixes the random seed and the clock, looks at hundreds of spots in town, and enters and draws 140 rooms.
A clean-up that changes no behaviour prints `SAME`. See [tools/check](../tools/check/README.md).

Format with `prettier --write "unwritten/js/**/*.js"` (settings in the repo root). `js/data/` is skipped by the formatter.
