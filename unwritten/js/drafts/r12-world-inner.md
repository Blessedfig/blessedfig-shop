# r12-world-inner: the Antigo Depot and the rail line in the week before Christmas (round 12, World of Antigo)

Hidden draft. Flag: `/unwritten/?draft=r12-world-inner`. Code: `unwritten/js/drafts/r12-world-inner.js`.

- No image file is added, changed or replaced. All new art is drawn in code, so nothing goes to `assets/originals/`.
- Nothing is written to the game's save.
- The draft's own state lives in localStorage `unwritten-draft-r12-world-inner`:
  - what you've read;
  - who you've met and told;
  - the timetable.
- That state is wrapped in try/catch and tied to the save it was played in (`G.started`), so a NEW GAME starts it fresh.
- Without the flag the file never loads:
  - `DRAFT_R12B` is undefined;
  - no extension comes from a draft;
  - the PLACES ride lands where it always did (checked).

**Every line of story and NPC text is a stand-in for Christian to rewrite.** Each is marked `(Stand-in.)` in the code, and the game strips that in view. "The timetable nobody posted" is a working title. Nobody real appears: every person here is invented and unnamed.

## What it answers
The survey found two problems:
- the PLACES ride set you down in the dark service drive facing an open notch in the wall, so pressing A did nothing;
- the depot's front, which faces east onto Morse Street, could never be seen from the top-down camera.

There was also nothing alive at the depot, and nothing about the trains, or about who comes home at Christmas and how.

This draft keeps the building exactly as it is (footprint, height, door) and does four things:
1. It makes the townside front visible.
2. It gives the trackside platform back.
3. It puts the town's December homecoming on it, as people really do it now.
4. It leaves one door for the drift.

## How to reach it
1. Open `/unwritten/?draft=r12-world-inner`. The people read the game's real Antigo clock and calendar. The Christmas week is December 1 to 24.
   - Outside December, add `&xmas=1`.
   - To preview a time, add `&hour=12` (0 to 24) and `&day=fri`. `&hour` also moves the sun.
   - To preview a day, add `&date=2026-12-18`. The "Christmas is N days off" lines read it.
   - Everyone at once: `&xmas=1&hour=12.25`.
   - Night, with nobody out: `&hour=2&day=sun`. The front shows lit windows and the door still works.
   - Summer: `&season=summer`. Only the noon walker (11 to 2) and the resident with a broom (7 to 4) are out. The timetable reads "SOON".
2. Start a NEW GAME, then choose THE STORY or EXPLORE TOWN.
3. Press M, then PLACES, then Antigo Depot. You land on the Morse Street side, facing the townside wall, and the ride shows the townside front.
4. **The townside, Morse Street, east of the building:**
   - Press A facing the wall to see the front, its record ("Read its record") and the old photo.
   - In December the following stand there:
     - a woman by her car on the drive, with the engine running;
     - a grandmother saying a decade of the rosary;
     - a young woman by the street;
     - a resident shovelling.
5. **The trackside platform, west of the building:** walk up round the north end and down the platform.
   - Along it:
     - a young man at the north end;
     - the noon walker (11 to 2, every day of the year);
     - the timetable in its frame against the wall;
     - a man on the platform near the south end.
   - Face the timetable and press A. You can face it from above, from below or from the west.
   - Face west from the platform (past the edge) and press A to see for yourself where the rails were.
   - Face the wall itself and press A to read the trackside.

## 1. The landing and the front (the door is not moved)
- **No door is moved, and the landing is not overridden.** The game's own GIS pass (commit b65d351, Dec 14) put the depot's door on its east wall at `[694, 978]`, the middle of the wide part, onto Morse Street. That is the townside: the National Register nomination puts the depot "at the western edge of Antigo's downtown commercial district", so its town front faces east.
  - The public game's PLACES ride now lands you at 695,978, facing that door. This draft keeps that landing as it is.
  - The draft's earlier landing override, written for the old door in the notch, has been dropped.
  - The entrance (step, reveal and overhang) is drawn centred on the game's own door.
  - On the ride, the draft only adds the front card and one line.
  - Before/after: `assets/drafts/r12-world-inner/before-after/landing-before-after.png`.
- **The front card, drawn in code.** It appears on the ride, when you look from the townside, and when you read the record. Before/after: `ride-front-before-after.png`.
  - It shows the townside elevation as the National Register nomination and the Wisconsin Historical Society record describe it:
    - two storeys of red brick with stone trim under a hip roof;
    - moulded, bracketed eaves;
    - moulded lintels and brick spandrel panels;
    - the central entry pavilion with its curvilinear gable (stepped, then arched, with stone coping);
    - the main entrance under a shed-roofed overhang on brackets;
    - a chimney.
  - The colours come from the game's own postcard photo (`assets/landmarks/depot.png`) and the landmark style.
  - At night the windows are lit, because it's homes now. In December there's a wreath and a sled.
  - **Not verified:** the exact bay count and window rhythm, which are drawn as the type.
- **At the wall foot** (top-down): the doorway's dark reveal, a three-tread stone step, and the overhang's roof edge on two brackets. A lamp under it at night.
- **Inside: deliberately not built.** The depot has been apartments since 1992, so its rooms are people's homes and the game doesn't invent them.
  - The inside is given only as it was: two waiting rooms (one for women and children, kept apart from the smoking men), the ticket office, and the dispatchers' office upstairs. These come from the nomination, told by the trackside wall and by the resident who lives "where the train dispatchers worked".

## 2. The trackside platform
- **The concrete platform along the whole west wall** (the nomination: "A concrete platform spans the entire length of the depot on the trackside"):
  - a slab with a lit edge and joints every 4 m;
  - snow banked at the edge and the wall, and swept down the middle in winter.
- Before, the game had a slanting footpath there. The slab covers cells 690 and 691, beside the wall, which are already walkable, so nothing about walking changes. Before/after: `platform-before-after.png`.
- **Past the edge**, where the rails ran, stand two newer apartment buildings on the same parcel.
  - Clio reports that the 1991-92 renovation planned two eight-unit buildings on the grounds.
  - That they stand on the old track bed is an inference from the platform and the map. The game only says "where the rails ran ... apartment buildings and snow."
- **The town's own wandering townsfolk step aside, flag only.** The ones whose spots fell on the platform or the townside drive (a Veteran, a Book Club Member and a few others) aren't drawn there. Nobody is doubled or walled in, and everyone else in town is untouched.

## 3. The week before Christmas: coming home, how it's really done now
Nobody comes in by train. People drive up the highway in the dark, or get a ride from the bus or the airport down at Wausau. But some families still say "meet at the depot".

The lines that change with the date read the clock:
- "Christmas is 11 days off" (on Dec 14), and so on;
- "145 years ago" for the first train in 2026, "34 years now" for the homes.

Every year count follows the year.

**The two pairs (carry what one said to the other).** Talk to both, and a "Tell" option appears with either one. It never disappears until it is used. "Let them be" comes first, so mashing A tells nobody. The one you tell walks round the north (or south) end of the building to the other. When they arrive, a short closing plays. Neither one is shown to be wrong; both change by what they do.

- **The father and the daughter, a 1907 brick wall between them.** The father is Lutheran. He came home from basic training on the train at Christmas of 1969, and his mother stood on this concrete and nodded "like I was on time". He waits on the platform. His daughter, home from the Twin Cities, waits by her car on the street side with the engine running: "Nobody's come in on a train here since before I was born." Each thinks the other is late.
  - **Tell her**, and she turns the engine off and walks round. "I know there's no train. I just wanted you to come home to somewhere that wasn't a driveway." She answers: "Then I'll come in here. Every year."
  - **Tell him**, and he walks round, laughing at himself. "I was on the platform. Where the train comes in ... Came in. I know." She answers: "Show me where Grandma stood."
  - After the meeting they stay until you walk away, then go home. Their car goes too.
- **The one who stayed and the one who left: old neighbours** (her folks still live next door to his). They give conservative and progressive views in their own words, each through what they do. There is nothing romantic between them; after the judging they were rewritten from "lab partners" into neighbours.
  - **He stayed:** "I didn't get stuck. I chose it. My grandpa's ground, my church, my kids know the plow driver by name." "This town doesn't need saving. It needs people to live in it."
  - **She left:** "There's no job here for what I trained for ... I miss it every week." She adds: "If the town wants us back it could make room for us to come back. Jobs, daycare, a place to rent." She also has the real numbers: 9,902 people in 1950, and "about 8,100" in the 2020 census (the project doc's figure; the census count is 8,101).
  - **Tell either one**, and that one walks round. Then they act as neighbours: she asks him to look in on her mother while she's gone, and he'll shovel her mother's walk with his own; her nephews get to see the plow. Neither says the other was wrong.

**Voices** (each acts):
- **Muslim:** a nurse (folded in from the rival draft, small), on the townside from 5 to 9 p.m. in December on her way to the night shift.
  - She scrapes the frost off the next car first: the daughter's, while it's there. Her own car stays white.
  - "I take the Christmas shifts at the hospital. It isn't my holiday, so somebody's mom gets to be home for hers."
  - Her mother's saying, in the nurse's own words (a stand-in): "clear your neighbour's doorstep before your own, and God sees both."
  - Talk again: "At Eid somebody on my floor covers for me. That's the deal we make."
  - It is kept as an act, and the cover goes both ways.
- **Catholic:** the grandmother whose brother came home on the train in 1966. She stops on her way home from Mass to say a decade "for everybody on the road".
- **Stoic:** the noon walker, who clerked for the trainmaster upstairs until the office closed in the early eighties. "You don't get to keep a railroad. You get to keep the walk."
  - He also tells of "America", the ground between Atlantic and Pacific streets.
  - He mentions the 440's whistle at the museum picnic, on two air compressors.
- **Civic and secular:** the resident who lives upstairs, where the dispatchers worked. Rent is what he can do on one paycheck. He shovels the platform nobody gets off a train onto.
- Also Lutheran, secular, conservative and progressive, in the pairs above.

**Hours:**

| Who | When |
|---|---|
| The pairs | Dec 1-24; father and daughter 8 a.m. to 9 p.m., the other pair 10 a.m. to 10 p.m. |
| The grandmother | Dec 1-24, 9 to 7 |
| The nurse | Dec 1-24, 5 to 9 p.m. |
| The noon walker | 11 to 2, every day of the year |
| The resident | 7 to 4, every day of the year |

The door never depends on any of them.

## 4. The door for the Stories side: the timetable nobody posted
**What you see:**
- On the platform, in a wooden frame against the trackside wall, a timetable printed so clean it looks wet. It names no railroad and no year.
- December: "ARRIVING, TRACK ONE: EVERYONE WHO LEFT. HOME FOR CHRISTMAS. ON TIME."
- Any other month: "...SOON."
- It is writing itself, in the voice of the old Christmas homecoming story, at the one place in town built for real arrivals.
- Nothing about the railroad, the depot or its residents is wrong: it is where the paper turns up, and the place and the people are what restore it.

**The choice.** "Leave it" comes first, so mashing A never feeds it (checked: ten presses, `fed` stays 1).
- **Read it to the end** and **Wait for the train** both feed it. The cost is felt from inside:
  - **1:** two lines of steel run out of the snow from the timetable's own feet, with ties under them and a short spur to the frame, along the platform, where there is no room for a train. Only on the platform, never on a wall or another building.
    - **Changed after judging:** the steel used to grow from the far south end, out of sight from the timetable. Now it starts at the timetable and reaches 4 cells each way at 1, 9 at 2 and the whole platform at 3. The cost is on screen on desktop and phone from wherever you read it.
    - Before/after: `steel-from-the-timetable.png` and `phone-platform-timetable.png`. The father stops watching for his daughter and watches the line ("They all come home on the train at Christmas"). The daughter reads her phone ("Huh. It says there's a train"). **Neither will walk round until it's undone.**
  - **2:** the noon walker stops looking at his watch and looks down the line. The young man hears a whistle.
  - **3:** the steel runs the whole platform, and far down it there's "a lamp that is not a lamp".
- **Like the end of an old story** is the lesser fiction: E. Nesbit's *The Railway Children* (1906, public domain), the platform, the steam, the father stepping down.
  - It works: the steel goes soft and `fed` goes to 0.
  - The small cost: a faint broken line stays in the snow and "ON TIME." stays faint on the paper. The door stays half-open (`door.lesser`) until the true answer is given.
  - The resident adds: "Nice story. That was England, though. Here people drive."
- **Something about it is wrong** is offered until you know the real thing. It points you to the platform edge, the noon walker or the record.
- **Nothing comes on this line** is offered once you have done any one of these:
  - looked past the platform's edge yourself (any hour);
  - talked to the noon walker;
  - read the depot's record on the townside (any hour).

  Reality acts:
  - "The passenger trains stopped in the 1970s, and the rails came up in the 1980s. Nothing comes on this line."
  - The steel is only snow, and the timetable is a plain damp sheet.
  - Then a person's own recognition:
    - **the father**, if he's waiting: "...She drove. Of course she drove." He hears the engine idling on the other side of the wall;
    - **or the noon walker**: "Nothing comes. I know. I come anyway. That part's mine to choose.";
    - **or, at night**, a window lights upstairs and someone is on the phone: "Are you on the road yet? ...Wausau? Okay. Drive safe."
- **Never on the clock:** the platform edge and the record are there at every hour of every day (checked at 2 a.m. on a Sunday in December, and in July).
- **Hooks** (`window.DRAFT_R12B.door`):
  - `.hooks`: push `fn(state, 'look')` and return lines to replace the look.
  - `.drawHooks`: push `fn(X, Y)` to draw over the sheet.
  - `.fed`: 0 to 3.
  - `.lesser`.
  - `.solved`: set it to false to re-open the door for a drift stage.

## Art rules (a new sub-set: the depot pieces, all code-drawn)
Every piece is drawn in code:
- the front card;
- the platform slab;
- the timetable frame;
- the steel;
- the step, reveal and overhang;
- the shovel, broom and beads.

Every piece follows the same rules:
- 1 px `#1a1410` ink;
- whole pixels and flat fills, three tones per material;
- no alpha, no gradients and no arcs. The card's sky is three flat bands, and the arch is pixel steps;
- no letters or logos (the timetable is white with violet lines).

The palette:
- brick `#a24e3a` / `#b8604a` / `#7e3a2c`;
- stone `#e0d8c4` / `#f0ead8` / `#b8ae98`;
- roof `#3e584c` / `#567060` / `#2c4038`;
- glass `#2a3a52`, lit `#e8c070`;
- concrete `#b4b0a6` / `#c8c4ba` / `#9a968c`;
- snow `#eef2f4` / `#d8e0e6` / `#b8c4cc`;
- steel `#5a6068` / `#8a929a`;
- the wrong timetable: pure `#ffffff` with `#3a2a5a` lines.

People are the game's own townsfolk sheets: winter coats in December, ordinary clothes otherwise. The car is the game's own `carImg`, turned a quarter turn so every pixel stays whole. Ground marks follow the existing convention. Nothing else is restyled.

## Sources
- **Wisconsin Historical Society, property record 22068** (wisconsinhistory.org/Records/Property/HI22068):
  - 522 Morse St, 1907, Neoclassical/Beaux Arts, brick;
  - "stepped and arched parapet over a gabled entrance bay, moulded and bracketed eaves, moulded lintels, and brick spandrel panels";
  - State Register Dec 26, 1991; National Register Feb 10, 1992.
- **National Register nomination, Antigo Depot** (npgallery.nps.gov, asset 8458f7d9-51a2-4d29-ae46-130698d949a4):
  - Frost and Granger for the C&NW; opened fall 1907;
  - "at the western edge of Antigo's downtown commercial district";
  - townside and trackside elevations, the curvilinear gable over the central entry pavilion, and the main entrance under a shed-roofed overhang;
  - "A concrete platform spans the entire length of the depot on the trackside";
  - the two waiting rooms (women's about 27 x 30 ft, men's about 17 x 30 ft), so that women and children could wait apart from men who might be smoking; terrazzo floors;
  - the dispatchers' office and the superintendents upstairs;
  - Frost's concern that the "vibrations of trains" not disturb waiting passengers;
  - passenger service ended "in the 1970s"; the trainmaster's and roadmaster's offices stayed until the early 1980s; all operations ended around 1984; the tracks were abandoned and removed in that decade.
- **Wikipedia, "Antigo station":** Charles Sumner Frost of Frost and Granger; Classical Revival; converted to apartments in 1992.
- **Clio, entry 147629 (theclio.com):**
  - the old depot moved up the track in 1907;
  - a noon stop for trains, begun in 1905, lasted about 50 years;
  - by 1991 almost a decade had passed since any train went through;
  - the renovation plan: commercial space below, six apartments above, and two eight-unit buildings on the grounds;
  - affordable housing today.
- **Langlade County news, "Antigo's history linked closely to the railroad" (2016-07-07, langladecounty.org):**
  - first train August 15, 1881, from Aniwa, with sandwiches and lemonade;
  - C&NW took over in 1893;
  - new depot and Ashland Division headquarters in 1907;
  - fishermen's specials 1917-1950;
  - repairs moved and the last steam in 1957;
  - abandonment announced in 1981.
- **Project docs:**
  - claude/fifth-avenue-history.md: the first train and the barrel of lemonade (ADJ, Feb. 14, 1931, p. 9; Dessureau 1922, p. 26, per claude/historical-society.md); Atlantic, Pacific and "America" (Dessureau 1922, p. 99); the division offices Feb 1, 1907 to 1954 (ADJ, Aug. 18, 1954); the last steam engine, Sept. 24, 1957 (ADJ, Sept. 24, 1957, p. 8); 9,902 people in 1950.
  - Robert M. Dessureau, *History of Langlade County* (1922), p. 99 (archive.org, item historyoflanglad00dess): Atlantic and Pacific were the streets on either side of the depot, and the ground between was called "America". This is the noon walker's line.
  - claude/historical-society.md: the 440's whistle on two air compressors at the summer picnic (2015 news story).
- **Population:** 9,902 in 1950 (project doc, ADJ 1951). For 2020 the game says "about 8,100", the project doc's figure; the U.S. Census 2020 count for Antigo city is 8,101 (via citypopulation.de, census table P1).
- **Travel:** rome2rio.com, Chicago to Antigo. Bus routes end at Wausau or Wittenberg and need a car or taxi for the last leg; the Central Wisconsin Airport is near Wausau. This is behind "nobody comes in by train" and the phone call from Wausau.
- **The lesser fiction:** E. Nesbit, *The Railway Children* (1906), public domain. Referred to, never quoted.
- **Words in game:** "no room" is from Luke 2:7, paraphrased.

**Not verified, so written as stand-ins:**
- the exact window rhythm and bay count of the townside;
- whether the trackside overhang still stands;
- whether the two newer buildings sit on the old track bed;
- what the drive and the strip by Morse Street are used for;
- every routine and hour of every person.

## Questions for Christian
1. **The front.** Is a code-drawn front card for the depot welcome, or would you rather have a ChatGPT drawing (prompt below)? Does the townside look right to you: the bays, the gable, the overhang?
2. **The inside.** This draft keeps the apartments private. Is that how you want it?
3. **The platform.** Does a concrete slab along the west wall match what's there today? Is the overhang still up?
4. **Voices.** Every line is a stand-in:
   - the father and daughter;
   - the stayer and the leaver;
   - the grandmother, the noon walker, the resident and the nurse.

   Are a pastor's line and a decade of the rosary the right touch? Does "meet at the depot" ring true for Antigo families?
5. **The door.** Is "the timetable nobody posted" the right first sign of the drift at the depot? Is *The Railway Children* the right lesser fiction?

## Art waiting (for when ChatGPT is reachable)
None is needed to play. If you'd rather have the front drawn by hand, use this prompt:

> "1994 Super Nintendo JRPG (Final Fantasy VI style) building front, 288 x 112 px on flat magenta (#ff00ff), 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading, one pixel size: a long two-storey 1907 Classical Revival railroad depot in red brick with pale limestone trim, under a dark green hip roof with moulded bracketed eaves; a central entry pavilion rising above the eaves into a curvilinear gable (stepped shoulders then a round arch with stone coping and a small round window); double panelled wooden doors with a transom under a shed-roofed overhang on two iron brackets; tall two-over-two windows with stone lintels in two rows, brick spandrel panels between the rows; a brick chimney at the left; winter: snow on the roof, the overhang and the sills. Palette: brick #a24e3a / #b8604a / #7e3a2c, stone #e0d8c4 / #b8ae98, roof #3e584c / #567060, glass #2a3a52. No text, no letters, no logos, no people."

## Tests (Dec 14; Python Playwright and Chromium, desktop 1280x800 and phone 390x844 with touch)
No page errors and no console errors in any run. `DRAFT_R12B.err` stayed empty.
- **Without the flag:**
  - `DRAFT_R12B` is undefined;
  - no extension comes from a draft;
  - the draft's localStorage key is absent;
  - the ride lands at 695,978 facing the door, as the public game (after the GIS pass) does.
- **Old save:** made without the flag at the depot, then CONTINUE with the flag. It resumes at 695,978 and walks. The save has the same keys as before; the only additions come from the game's own bump flags.
- **Desktop, Dec 14 at 10, by key presses:**
  - the ride lands at the game's own 695,978 facing the door, with the front card;
  - A opens the front, then the record;
  - walked round the north end to the platform and faced the timetable;
  - "Something about it is wrong" points to the edge;
  - "Read it to the end" feeds to 1, and the steel shows;
  - ten A presses leave `fed` at 1;
  - the father speaks under the spell and won't be told;
  - looked past the edge, and "Nothing comes on this line" appeared and solved it (the father's own recognition);
  - then the father, then walked to the daughter: the tell appeared, she walked round the north end, and the closing played and was saved.
- **Every order for the pairs** (each run to its closing, saved as done):
  1. daughter, then father, then tell the father (he walks round);
  2. stayer, then leaver, then tell the leaver;
  3. leaver, then stayer, then tell the stayer, while the player stands in his way. He waits, then routes round the player.
  - Tell, save and reload mid-walk: on CONTINUE the one told stands at the meeting place and the closing plays.
- **Lesser fiction, Dec 14 at noon:**
  - wait for the train and read it, to 2: the noon walker turns to the line;
  - the old story sets `fed` to 0 and `lesser` to 1, with the smudge and "ON TIME.";
  - the true answer still clears it.
- **Night, Sunday Dec 13 at 2 a.m.:** nobody out, lit windows on the front, the edge look, then the true answer, and the upstairs phone call.
- **July 14 at 11:30:** not December. The noon walker and the resident (with a broom) are out, and the timetable reads "SOON".
- **Phone, Dec 18 at 12:15, CDP touch on the on-screen pad:**
  - ride, then A for the front card;
  - d-pad up round the north end, down the platform past the noon walker, faced the timetable, then down and A: `fed` 1;
  - everything in frame at 390 px, with no horizontal scroll.
- **Before/after screenshots** are in `unwritten/assets/drafts/r12-world-inner/before-after/`:
  - `landing-before-after.png`;
  - `ride-front-before-after.png`;
  - `platform-before-after.png`;
  - `steel-from-the-timetable.png` (fed 1 at 10 a.m., and fed 1 read from the timetable at 6 p.m.);
  - `phone-platform-timetable.png`;
  - `townside-evening-nurse.png`.

**Ported onto commit b65d351** (the new depot door at [694, 978] and the new landing rules), in /tmp/claude-0/r12/rebase-r12-world-inner. Re-tested there: flag off, old save, the desktop key path with ten mashes (fed stays 1), the phone touch path, the nurse, both neighbour orders and night all pass with no errors. Screenshots were retaken on the new base.

**Re-tested after judging** (Dec 14), desktop 1280 and phone 390 with touch, with no page or console errors:
- Without the flag nothing loads, and the old save continues.
- The main key path still works.
- Both neighbour orders reach their new closings.
- The nurse at 6 p.m.: both lines, then the father's walk round.
- The steel is drawn from the timetable on desktop and phone.

## Known weaknesses
- From above, the townside front is still only a wall line. The front is seen on the card, as with every east- or north-facing front in the game.
- People walking round the building step cell by cell.
- The father and daughter vanish once you walk away after their meeting; you never see them drive off.
- The platform slab replaces the game's slanting footpath there; the real platform's present state is unverified.
- The nurse, the daughter and the young woman all wear the winter-coat women's sheet in different recolours, so they read alike at a glance. The nurse has her scraper, but no sheet shows a headscarf.
