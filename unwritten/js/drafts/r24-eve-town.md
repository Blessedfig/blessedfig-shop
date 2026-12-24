# r24-eve-town · Christmas Eve in town (hidden draft)

Round 24 hidden draft, World of Antigo. Loads only with `?draft=r24-eve-town` (listed in `DRAFTS` in `loader.js`, **not** in `DRAFTS_PUBLIC`). Everything happens on **December 24 only**, by the real Antigo clock (America/Chicago) or the preview clock `&date=2026-12-24&hour=H.H`. On every other date nothing is drawn, nothing is said, every hook passes straight through (tested on Dec 23 and Dec 25).

Nothing is announced, counted or asked back for. No image files: all art is drawn in code (1 px `#1a1410` ink, flat fills, no text or logos). **No save writes and no localStorage at all** (the draft neither reads nor writes storage; the r16 man's state is read through `DRAFT_R16_STORY_SHADOW.state()`). The player's position is never moved. Every on-screen line is a **stand-in** for Christian to rewrite (each is passed through `SI()`, which adds "(Stand-in.)"; the game strips it in view). Everyone is invented and unnamed.

## What it does, scene by scene, and how to reach it

All URLs: `http://127.0.0.1:<port>/unwritten/?draft=r24-eve-town&date=2026-12-24&hour=H.H`. Cells are walking cells (`G.x, G.y`).

1. **Fifth Avenue busy in the morning** (`hour=11`; stand on Fifth near the Fig Tree, about 757,957). Last-minute shoppers on both sidewalks of the 700 and 800 blocks, from 9:36 am to 2:24 pm (thickest 10:20 to 1:10): about one every five seconds, walking past (with a stop at a window), going in a door or coming out of one, carrying a paper bag or a wrapped box; now and then a kid a step behind a parent. Face one and press Z/Enter. Talking holds them where they stand.
2. **The shops close at three** (`hour=15.0165`, same spot). From 3:00 to 3:23 each shop on the stretch closes; the three nearest the Fig Tree on the north side (BMO Bank, Koss Wealth Advisors, Vintage Addiction Interiors in the game's data) have a shopkeeper step out, stand at the door ten seconds facing it, and walk off. From each shop's closing minute a small cream card with a red rule (no words) hangs in its door glass (north side, the fronts you see). Walk into any closed shop's door (`hour=15.5`): "The door is locked…". Left open as they are: the Fig Tree (question below), the bars, the theatre, the laundromat, and the resale shop whose name shares the shopkeeper's first name.
3. **Families walking to church** (`hour=15.85`; stand at Fifth and Clermont, about 750,952). 30 families (2 to 4 people, kids, grandparents) walk from Fifth to the three churches near the corner in the game's data (628 Clermont; St. Ambrose Episcopal, 502 Clermont; Christ Central, 630 Superior), arriving 3:41 to 3:58 pm, and home again 5:00 to 5:18; 20 more before a late service (arriving 10:09 to 10:27 pm) and 14 home 11:27 to 11:42. Each walk lasts about a minute. Spread evenly over the three churches; no church is named on screen by this draft.
4. **Lit church doors at dusk** (`hour=17.1`, stand at about 752,929 on Clermont). From 3:48 pm, once the sky is dark enough, every church in the game (not just these three) has a warm glow spilling from its door onto the walk, and its arched windows lit from inside; the lit shop windows on Fifth go warm amber until ten. A faint far bell strikes three times, once, if you are outdoors near the corner between 4:12 and 4:42 pm (game sound on).
5. **Coffee downstairs at 628 Clermont, sit and be let go** (`hour=17.1`; stand at 750,926 facing up, press Z). From 4:57 to 6:45 pm someone stands at the open door; two people talk on the walk below (till 5:36). Choose "Go in a while": a drawn still of the church basement (urn, cups, cookies, a little tree, a string of lights, a coat over a chair) above the dialog, a few lines, and "Go on home now. Merry Christmas." Once only per page; after that, "Merry Christmas. Get home safe."
6. **The Fig Tree chair** (`hour=16.5`; go into the Fig Tree as anyone but Christian, stand at 4,19 facing the counter, press Z). From 4 pm, the first talk to the shopkeeper is closing up and offers the chair by the register. "Sit a while": three lines and "Okay. Go on home. Merry Christmas." After that his normal counter talk returns.
7. **The pencil man's plate** (`hour=19.5` to watch it arrive; `hour=19.75` to find it; Kingsbury Park, about 783,963). At about 7:29 pm a neighbour walks west along the south sidewalk of Fifth, steps into the park at its east edge, stands by him ten minutes, and walks back. From 7:30 a covered plate sits at 784,965 by his boots for the rest of the night. Look at it (stand at 784,964 facing down); talk to him (783,964 facing down) and one line of narration follows his own. Only while his r16 story is unsolved (r16's own rule for his nights).
8. **The young man at the grey shelf** (library hours per r19-story-a; `hour=15`, Antigo Public Library, face him and press Z). The first time you talk to him on the Eve, two lines follow his own: his phone lights up; his mom is parked out front. Once per page.

## Every stand-in line

Shoppers (speaker names are stand-ins too):
- Someone with a shopping bag: "Last thing on my list. I say that every year." / "Forgot tape. Every year, the tape." / "They're closing at three. I've got till three."
- Someone carrying a wrapped box: "Wrapped it in the store so I can't change my mind."
- An older person, not hurrying: "I like it now, with everybody rushing. I'm done. I just walk."
- A kid holding a parent's sleeve: "We're getting Grandpa socks. He always says he wants socks." / "I already know what I'm getting. I'm not supposed to know."
- A shopkeeper with keys: "Locking up at three, same as every year. Home for supper."

Families, on the way to the four o'clock:
- Someone with their family: "Four o'clock's the one with all the little kids. It's loud. It's the best one."
- A kid in a snowsuit: "I was a sheep last year. This year I'm a star. I have to hold it up the whole time."
- A grandparent in a church coat: "Same pew sixty years. They know to leave it for us."

On the way to the late one:
- Someone with their family: "We go to the late one. Then home, and nobody opens anything till morning."
- A kid in a snowsuit: "I get to stay up. I'm not even tired. I'm a little tired."
- A grandparent in a church coat: "My mother never missed the late one. So I don't."

Home again:
- Someone with their family: "Home now. I hope somebody remembered the oven."
- A kid in a snowsuit: "Now we get to open ONE. Mom said one."
- A grandparent in a church coat: "Good to see the place full. Merry Christmas."

Outside 628 Clermont after the service:
- Someone outside the church: "Did you see the little one? Waved at her grandma the whole time." / "Every year I say I'll bring the bars, and every year somebody already did."
- Someone at the church door: "Service let out. There's coffee and cocoa downstairs, and the kids have about finished the cookies." / "Come in out of the cold a while, if you like." Prompt "The open door." Options "Go in a while" / "Not tonight" ("All right. Merry Christmas, then.").
- Downstairs (narration unless named): "Downstairs it's warm and smells like coffee that's been on since three. Folding tables, somebody's good tablecloth, a plate of cookies going fast." / A kid with frosting on their sleeve: "You can have the one with the most sprinkles. I already had three. Don't tell." / An old man at the end of the table: "The year the furnace quit, we sang in our coats. You could see everybody's breath. That was a good one." / "Somebody fills a cup halfway for you, so it won't spill, and goes back to the dishes. Nobody asks where you're from." / "You sit a while. Coats on the backs of chairs. Laughing from the kitchen. A little one asleep across two chairs." / "Then the chairs start getting stacked. Somebody folds two cookies into a napkin and puts them in your hand." / Someone at the church door: "Go on home now. Merry Christmas."
- After: "Merry Christmas. Get home safe."

Closed shops: "The door is locked. A card hangs inside the glass, turned to the street. The lights in the window are still on."

The Fig Tree (Christian's own words are his to write; kept to a minimum):
- Christian: "Closing up a little early. It's Christmas Eve." / "There's a chair by the register, if you want to sit a minute." Prompt "A chair by the register." Options "Sit a while" / "Not now" (Christian: "Merry Christmas.").
- "The window lights are on a timer. Outside, Fifth goes blue, then dark." / "He counts the drawer and doesn't say much. It's a good kind of not much." / Christian: "Okay. Go on home. Merry Christmas."

The plate:
- A neighbour with a covered plate: "My sister makes enough for the whole block. He's out here every night, so." / "He'll say he isn't hungry. He'll eat it after I'm round the corner."
- Looking at the plate: "A plate under foil, on the snow by his boots. Ham, potatoes, two kinds of bars. Some of it is gone already."
- After his own lines: "A plate under foil sits on the snow by his boots. Some of it is gone."

The grey shelf:
- "His phone lights up in his coat pocket. He reads it, and for once he doesn't put it straight back." / A young man at the grey shelf: "My mom. She's parked out front. She says the car's warm."

## Sources (docs and repo only; no web this round)

- The game's own data in the repo: the churches' addresses and names (`BLD`, type `church`: 628 CLERMONT ST, "St. Ambrose Episcopal Church" at 502 CLERMONT ST, "Christ Central Church" at 630 SUPERIOR ST); the shops on Fifth and their doors; the Fig Tree floor (`js/core/inside.js`).
- `js/drafts/r16-story-shadow.js` (the man with the pencil, Kingsbury Park, his night rule) and `js/drafts/r19-story-a.js` (the young man at the grey shelf, the library's hours).
- `town-day-data.md` (church service times should come from each church's own page; none were checked this round).
- `/tmp/r23/common.md` (hard limits).

## Unverified, check before shipping

- **Service times**: a 4 pm service and a late one around 10:30 pm are invented for all three churches alike. Each church's real Christmas Eve times (or whether it holds one) are unchecked.
- **Which church hosts coffee**: only 628 Clermont gets the open door and the basement. Whether that congregation does anything like it is unknown; it could be any church, or rotate, or be cut so none is singled out.
- **The church at 628 Clermont has no name in the game's data**; St. Ambrose Episcopal (502 Clermont) and Christ Central (630 Superior) are named there. Addresses as in the game's data, unchecked against the real ones.
- **Closing hours**: every shop on the stretch closes between 3:00 and 3:23 pm. Real Christmas Eve hours (banks, the lunch counter, salons, the craft shed) are unchecked; some may close earlier or not open.
- **The library on Christmas Eve**: r19-story-a uses its normal Thursday hours (9 to 8); it is likely closed or short that day.
- **The Fig Tree's own Christmas Eve hours** (left open in the game; the closing-up scene starts at 4).
- Sunset and the dusk glow come from the game's sky; the bell window (4:12 to 4:42) is invented.

## Questions for Christian

1. Is the Fig Tree open on Christmas Eve, and until when? Should its door get the closed card too?
2. Do you want the shopkeeper in this at all? His lines are three short ones and an action ("counts the drawer"); rewrite or cut.
3. The basement coffee: keep it at one church, give each church near the corner its own small version, or cut it?
4. Service times for the three churches (or let the families just walk at dusk without a time).
5. The young man's mom outside the library: does that fit where you are taking his story?

## Fixes made while finishing (round 24)

- The neighbour with the plate never appeared: the townsfolk path-finder will not enter Kingsbury Park (r16 keeps townsfolk out), so her path was null. Now a hand-made straight walk along the south sidewalk and in at the park's east edge.
- The plate arrived at 7:25; moved to 7:30 to match the header.
- Everyone jittered back and forth now and then: the clock was read to the whole second every 300 ms, so the smooth time stepped back up to a second. Milliseconds are now included (tested: 0 steps back in 60 reads).
- The man's night rule read r16's localStorage key directly; now read through `DRAFT_R16_STORY_SHADOW.state()`.
- Families were too sparse to see (14 families over 26 minutes, each walk about a minute): now 30 / 16 / 20 / 14, packed into the last twenty minutes before each service.
- The theatre (it has its own room, so the locked door never showed), the laundromat, and the resale shop sharing Christian's first name no longer close.

## Test results (Dec 24, 2026, port 8798, Node Playwright, 1280x800 and 390x844 hasTouch/isMobile)

- **0 page errors, 0 console errors, `DRAFT_R24_EVE_TOWN.err` empty** at both sizes with the flag at hours 11, 15.5, 16.5, 19.5, 22 and the real clock, after walking with the arrow keys; and without the flag (file never requested).
- **Dec 23 and Dec 25** (hours 11, 16.5, 19.6, 22.3, both sizes): nothing drawn (`on` 0, no figures), a closed shop's door opens normally, the Fig Tree counter gives the normal greeting, no plate.
- Scenes, by real key presses (the test places the player, then presses Z/Enter and the arrows): shopper talk at 11 (both sizes); a shopkeeper locking up at 3:01; 37 of 37 closed doors locked at 3:30 by walking into them; a kid on the way to church at 3:51; the bell at 4:30; the greeter, the basement still and "Go on home now. Merry Christmas." at 5:06 (both sizes); the Fig Tree chair at 4:30 (both sizes); the neighbour arriving at 7:29, the plate looked at and the man's added line at 7:45; the shelf beat at 3 pm (both sizes).
- **Saves**: a save made without the flag continues to the same cell (757,957) with the flag, at both sizes. The `unwritten2_save` string is byte-identical before and after the basement, the Fig Tree chair and the shelf beat.
- Screenshots: `/tmp/r24/build/{fifth-morning,shop-closed,walk-to-church,church-dusk,hall-coffee,fig-chair,plate,shelf}-{1280,390}.png`.
