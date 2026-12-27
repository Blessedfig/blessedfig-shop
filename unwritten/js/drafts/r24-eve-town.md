# r24-eve-town · Christmas Eve in town (hidden draft)

Round 24 hidden draft, World of Antigo. Loads only with `?draft=r24-eve-town` (listed in `DRAFTS` in `loader.js`, **not** in `DRAFTS_PUBLIC`). Everything happens on **December 24 only**, by the real Antigo clock (America/Chicago) or the preview clock `&date=2026-12-24&hour=H.H`. On every other date nothing is drawn, nothing is said, every hook passes straight through (tested on Dec 23 and Dec 25).

Nothing is announced, counted or asked back for. No image files: all art is drawn in code (1 px `#1a1410` ink, flat fills, no text or logos). **No save writes and no localStorage at all** (the draft neither reads nor writes storage; the r16 man's state is read through `DRAFT_R16_STORY_SHADOW.state()`). The player's position is never moved. Every on-screen line is a **stand-in** for Christian to rewrite (each is passed through `SI()`, which adds "(Stand-in.)"; the game strips it in view). Everyone is invented and unnamed.

## What it does, scene by scene, and how to reach it

All URLs: `http://127.0.0.1:<port>/unwritten/?draft=r24-eve-town&date=2026-12-24&hour=H.H`. Cells are walking cells (`G.x, G.y`).

1. **Fifth Avenue busy in the morning** (`hour=11`; stand on Fifth near the Fig Tree, about 757,957). Last-minute shoppers on both sidewalks of the 700 and 800 blocks, from 9:36 am to 2:24 pm (thickest 10:20 to 1:10): about one every five seconds, walking past (with a stop at a window), going in a door or coming out of one, carrying a paper bag or a wrapped box, or nothing; now and then a kid one cell behind a parent (never on the parent's cell). Each one's label and line go by their age and what they carry (an older person walks slower). Face one and press Z/Enter. Talking holds them where they stand, and their kid or family with them. Nobody walks into your cell or appears on it: they wait a cell short until you step aside (and whoever comes up behind them waits a cell back).
2. **The shops close at three** (`hour=15.0165`, same spot). From 3:00 to 3:23 each shop on the stretch closes; the three nearest the Fig Tree on the north side (BMO Bank, Koss Wealth Advisors, Vintage Addiction Interiors in the game's data) have a shopkeeper step out, stand at the door ten seconds facing it, and walk off. From each shop's closing minute a small cream card with a red rule (no words) hangs in its door glass (north side, the fronts you see). Walk into any closed shop's door (`hour=15.5`): "The door is locked…". Left open as they are: the Fig Tree (question below), the bars, the theatre, the laundromat, and the resale shop whose name shares the shopkeeper's first name.
3. **Families walking to church** (`hour=15.85`; stand at the corner of Fifth and Clermont, 752,955). 30 families (2 to 4 people, kids, grandparents) walk from Fifth to the three churches near the corner in the game's data (628 Clermont; St. Ambrose Episcopal, 502 Clermont; Christ Central, 630 Superior), arriving 3:41 to 3:58 pm, and home again 5:00 to 5:18; 20 more before a late service (arriving 10:09 to 10:27 pm) and 14 home 11:27 to 11:42. Each walk lasts about a minute. Spread evenly over the three churches; no church is named on screen by this draft. A family is held together: if one of them stops (a talk, or you in the way), they all do.
4. **Lit church doors at dusk** (`hour=17.1`, stand at about 752,929 on Clermont). From 3:48 pm, once the sky is dark enough, every church in the game (not just these three) has a warm glow spilling from its door onto the walk, and its arched windows lit from inside; the lit shop windows on Fifth go warm amber until ten. A faint far bell strikes three times, once, if you are outdoors near the corner between 4:12 and 4:42 pm (game sound on).
5. **Coffee downstairs, at each of the three churches alike; sit and be let go** (`hour=17.1`). From 4:57 to 6:45 pm someone stands at each church's open door (one cell north of its outside-door cell) and two people talk on the walk two cells below (till 5:36): 628 Clermont (greeter 750,925), St. Ambrose Episcopal at 502 Clermont (greeter 750,991), Christ Central at 630 Superior (greeter 789,933). The same greeter, the same lines and the same still at each; no church is named by the draft. To reach one: stand one cell east of its door cell (751,926; 751,992; 790,934), step left onto the door cell, face up, press Z. (At 628 Clermont the talking pair stand at 750,928 and 749,928 and block the west walk until 5:36, so come up Clermont, column 751, to 751,927, then left and up.) The choice opens on **"Not tonight"** (the cursor starts there; A on it gives "All right. Merry Christmas, then."). Press down for "Go in a while": a drawn still of a church basement (urn, cups, cookies, a little tree, a string of lights, a coat over a chair) above the dialog, a few lines, and "Go on home now. Merry Christmas." Once per page at whichever church; after that every greeter says "Merry Christmas. Get home safe."
6. **The Fig Tree chair** (`hour=16.5`; go into the Fig Tree as anyone but Christian, stand at 4,19 facing the counter, press Z). From 4 pm, the first talk to the shopkeeper is closing up and offers the chair by the register. The choice opens on **"Not now"** (Christian: "Merry Christmas."); press down for "Sit a while": three lines and "Okay. Go on home. Merry Christmas." The next talk after "Go on home" is only "Merry Christmas." (no welcome menu, no joining the party); the talk after that is his normal counter talk.
7. **The pencil man's plate** (`hour=19.5` to watch it arrive; `hour=19.75` to find it; Kingsbury Park, about 783,963). At about 7:29 pm a neighbour walks west along the south sidewalk of Fifth, steps into the park at its east edge, stands by him ten minutes, and walks back. From 7:30 a covered plate sits at 784,965 by his boots for the rest of the night; its cell is solid while it's down (you can't stand on it). Look at it (stand at 784,964 facing down); talk to him (783,964 facing down) and one line of narration comes right after his first line (before r16's page and its choice). Only while his r16 story is unsolved (r16's own rule for his nights).
8. **The young man at the grey shelf** (library hours per r19-story-a; `hour=15`, Antigo Public Library, walk up the middle aisle to 29,2, press Z). The first time you talk to him on the Eve, two lines follow his own: his phone lights up; his mom is parked out front. After that, for the rest of the page, every talk is only a short close ("He's pulling his coat on, his phone still lit in his hand."): his old lines and r19's later choice don't come back that visit, so the beat isn't undone.

## Every stand-in line

Shoppers (speaker names are stand-ins too):
- Someone hurrying along (empty-handed): "I just have to pick one thing up. One thing."
- Someone with a shopping bag: "Last thing on my list. I say that every year." / "Forgot tape. Every year, the tape." / "They're closing at three. I've got till three."
- Someone carrying a wrapped box (only those drawn with one): "Wrapped it in the store so I can't change my mind."
- An older person, not hurrying (every older shopper, whatever they carry): "I like it now, with everybody rushing. I'm done. I just walk."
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

Outside each of the three churches after the service (the same at each):
- Someone outside the church: "Did you see the little one? Waved at her grandma the whole time." / "Every year I say I'll bring the bars, and every year somebody already did."
- Someone at the church door: "Service let out. There's coffee and cocoa downstairs, and the kids have about finished the cookies." / "Come in out of the cold a while, if you like." Prompt "The open door." Options "Not tonight" (first, the default; "All right. Merry Christmas, then.") / "Go in a while".
- Downstairs (narration unless named): "Downstairs it's warm and smells like coffee that's been on since three. Folding tables, somebody's good tablecloth, a plate of cookies going fast." / A kid with frosting on their sleeve: "You can have the one with the most sprinkles. I already had three. Don't tell." / An old man at the end of the table: "The year the furnace quit, we sang in our coats. You could see everybody's breath. That was a good one." / "Somebody fills a cup halfway for you, so it won't spill, and goes back to the dishes. Nobody asks where you're from." / "You sit a while. Coats on the backs of chairs. Laughing from the kitchen. A little one asleep across two chairs." / "Then the chairs start getting stacked. Somebody folds two cookies into a napkin and puts them in your hand." / Someone at the church door: "Go on home now. Merry Christmas."
- After: "Merry Christmas. Get home safe."

Closed shops: "The door is locked. A card hangs inside the glass, turned to the street. The lights in the window are still on."

The Fig Tree (Christian's own words are his to write; kept to a minimum):
- Christian: "Christmas Eve. Quiet in here tonight." / "There's a chair by the register, if you want to sit a minute." Prompt "A chair by the register." Options "Not now" (first, the default; Christian: "Merry Christmas.") / "Sit a while".
- "The window lights are on a timer. Outside, Fifth goes blue, then dark." / "He counts the drawer and doesn't say much. It's a good kind of not much." / Christian: "Okay. Go on home. Merry Christmas."
- The next talk after that: Christian: "Merry Christmas."

The plate:
- A neighbour with a covered plate: "My sister makes enough for the whole block. He's out here every night, so." / "He'll say he isn't hungry. He'll eat it after I'm round the corner."
- Looking at the plate: "A plate under foil, on the snow by his boots. Ham, potatoes, two kinds of bars. Some of it is gone already."
- After his own lines: "A plate under foil sits on the snow by his boots. Some of it is gone."

The grey shelf:
- "His phone lights up in his coat pocket. He reads it, and for once he doesn't put it straight back." / A young man at the grey shelf: "My mom. She's parked out front. She says the car's warm."
- Every later talk that page: "He's pulling his coat on, his phone still lit in his hand."

## Sources (docs and repo only; no web this round)

- The game's own data in the repo: the churches' addresses and names (`BLD`, type `church`: 628 CLERMONT ST, "St. Ambrose Episcopal Church" at 502 CLERMONT ST, "Christ Central Church" at 630 SUPERIOR ST); the shops on Fifth and their doors; the Fig Tree floor (`js/core/inside.js`).
- `js/drafts/r16-story-shadow.js` (the man with the pencil, Kingsbury Park, his night rule) and `js/drafts/r19-story-a.js` (the young man at the grey shelf, the library's hours).
- `town-day-data.md` (church service times should come from each church's own page; none were checked this round).
- `/tmp/r23/common.md` (hard limits).

## Unverified, check before shipping

- **Service times**: a 4 pm service and a late one around 10:30 pm are invented for all three churches alike. Each church's real Christmas Eve times (or whether it holds one) are unchecked.
- **Coffee after the service**: all three churches by the corner now get the same open door, greeter and basement, so none is singled out. Whether any of these congregations does anything like it is unknown.
- **The church at 628 Clermont has no `name` in the game's data, but it is identified there**: its owner field reads "Faith United Church Of Christ", and the game's own look card prints it when you face its door ("Church · 628 Clermont St / Owned by Faith United Church Of Christ"). (Corrected after the playtest; the earlier note said it had no name.) St. Ambrose Episcopal (502 Clermont) and Christ Central (630 Superior) are named there. Addresses as in the game's data, unchecked against the real ones.
- **Closing hours**: every shop on the stretch closes between 3:00 and 3:23 pm. Real Christmas Eve hours (banks, the lunch counter, salons, the craft shed) are unchecked; some may close earlier or not open.
- **The library on Christmas Eve**: r19-story-a uses its normal Thursday hours (9 to 8); it is likely closed or short that day.
- **The Fig Tree's closing time on Christmas Eve.** Christian confirmed on Dec 24 that it's open on the Eve and closed on Christmas Day; the hour it closes on the Eve is not known, so the chair scene runs from 4 pm on and nobody locks up.
- Sunset and the dusk glow come from the game's sky; the bell window (4:12 to 4:42) is invented.

## Questions for Christian

1. ~~Is the Fig Tree open on Christmas Eve?~~ Answered Dec 24: open on Christmas Eve, closed on Christmas Day. On Dec 25 (with this draft) the Fig Tree's door shows the card and is locked: "The door is locked. A card hangs inside the glass. Closed today. Merry Christmas." (stand-in). A save made inside still continues inside. Open: what time it closes on the Eve; and whether shutting the game's home base for one day is right, or Christian should be inside anyway.
2. Do you want the shopkeeper in this at all? His lines are three short ones and an action ("counts the drawer"); rewrite or cut.
3. The basement coffee is now at all three churches by the corner alike (one greeter each, the same lines). Keep it that way, or cut it?
4. Service times for the three churches (or let the families just walk at dusk without a time).
5. The young man's mom outside the library: does that fit where you are taking his story?

## Fixes made while finishing (round 24)

- The neighbour with the plate never appeared: the townsfolk path-finder will not enter Kingsbury Park (r16 keeps townsfolk out), so her path was null. Now a hand-made straight walk along the south sidewalk and in at the park's east edge.
- The plate arrived at 7:25; moved to 7:30 to match the header.
- Everyone jittered back and forth now and then: the clock was read to the whole second every 300 ms, so the smooth time stepped back up to a second. Milliseconds are now included (tested: 0 steps back in 60 reads).
- The man's night rule read r16's localStorage key directly; now read through `DRAFT_R16_STORY_SHADOW.state()`.
- Families were too sparse to see (14 families over 26 minutes, each walk about a minute): now 30 / 16 / 20 / 14, packed into the last twenty minutes before each service.
- The theatre (it has its own room, so the locked door never showed), the laundromat, and the resale shop sharing Christian's first name no longer close.

## Fixed after playtest (round 24, from /tmp/r24/playtest.md)

1. **No church set above another**: `hall()` loops over `c628`, `amb`, `cc`; each gets its own greeter (one cell north of its outside-door cell) and talking pair, the same marked stand-in lines and the same basement still. The md's note on 628 Clermont's name is corrected (the game's data names its owner).
2. **Invitations default to no**: "Not tonight" (church doors) and "Not now" (the Fig chair) are the first option; `ask()` starts the cursor at 0, so A on arrival declines.
3. **The shelf beat is not undone**: after the mom beat, every later talk to him that page is one stand-in close ("He's pulling his coat on…"), with no old lines and no r19 choice after it.
4. **The plate line** goes right after the pencil man's first line, not between r16's page and its choice.
5. **Shopper labels** go by age and carry: older → "An older person, not hurrying" (and they walk slower); box → "Someone carrying a wrapped box"; bag → one of the three bag lines; empty-handed → a new stand-in, "Someone hurrying along".
6. **Overlaps**: the kid's path is the parent's, one distinct cell behind (it comes out after the parent's first step and follows into the door last); kid and parent, and each family, share one hold. A figure holds rather than step into (or appear on) the player's cell, and one coming up behind a waiting figure waits a cell back. The plate's cell is solid (`solidM`) while it's down and you're near.
- Also: after the Fig chair's "Go on home", the next counter talk is only "Merry Christmas."; the one after is the normal menu. The md's cells are corrected (the corner is 752,955; 628 Clermont's door is reached via column 751).
- Not changed (outside the fix list): unrelated shoppers walking opposite ways on the one-cell sidewalk still pass through each other, as before; the basement still's people; the walks' density.

## Test results after the playtest fixes (Dec 24, 2026, port 8800, Node Playwright, 1280x800 and 390x844 hasTouch/isMobile)

- **0 page errors, 0 console errors, `DRAFT_R24_EVE_TOWN.err` empty** at both sizes at hours 11, 15.5, 17.2, 19.75 and 22.3, with the flag (draft file requested) and without it (file never requested, `DRAFT_R24_EVE_TOWN` undefined): 20 runs, each walking a few steps by arrow keys.
- **Fix 1 and 2, by real presses (both sizes):** at 17.2, from a new game, at each church in turn (628 Clermont, Christ Central, St. Ambrose): step left onto the door cell, up, Z. Each greeter gives the same two lines and "The open door." with options [Not tonight | Go in a while] and the cursor on 0; A gives "All right. Merry Christmas, then." At St. Ambrose: down, A goes into the basement (7 lines, the still), then "Merry Christmas. Get home safe." Greeters at 750,925 / 750,991 / 789,933.
- **Fig chair (both sizes):** [Not now | Sit a while], cursor on 0; A on the default gives "Merry Christmas." Down, A: the chair scene and "Go on home"; the next Z is only "Merry Christmas."; the Z after that is the normal "Welcome in!" menu.
- **Shelf (both sizes):** hour 15.05, walked up the middle aisle to 29,2. Talk 1: his first lines plus the phone and mom; talks 2 to 4: only "He's pulling his coat on, his phone still lit in his hand."
- **Plate (both sizes):** hour 19.75, Z on the man at 783,964: his first line, then the plate line, then the rest, then r16's page and "The man and the page." choice. From 784,963 two presses down stop at 784,964 (the plate's cell is solid); at 19.3 (before it's down) the same presses reach 784,965. Looking at it still gives the foil line.
- **Shoppers (1280, hour 11, 30 s):** 29 shoppers, 0 whose label mismatched their age, drawn age or carry; 360 kid-and-parent samples, 0 on the same cell; 0 samples of a figure on the player's cell. A real talk to an adult with a bag: "Someone with a shopping bag: Last thing on my list…".
- **The player in the way:** standing on the north walk at 765,955 for 30 s at 11:30, 0 samples with a figure on the player's cell (shoppers queue a cell short and go on when you step off). Standing on the Koss Wealth Advisors keeper's spawn cell (762,955) at the keeper's minute: nobody appears for 10 s; the keeper steps out 3 s after you step aside. Families at 3:51 from the corner (752,955): 168 samples, 0 shared cells.
- **Saves (both sizes):** a save made without the flag at 751,927 CONTINUEs to 751,927 with the flag; then left, up, Z, (the cursor on "Not tonight") down, A, the basement: `unwritten2_save` byte-identical before and after; localStorage keys only `unwritten2_save` and `unwritten2_sky`. Also byte-identical across the Fig chair and the St. Ambrose basement in a new game.
- **Dec 23 and Dec 25** (17.2, 19.75, 16.5, 11; both sizes): no figures, `on` 0, the plate cell not solid, the Fig counter gives the normal "Welcome in!" menu.
- Scripts and logs: `/tmp/r24/fix/s/` (t.js, m.js, sv.js, d.js), `/tmp/r24/fix/out-*.txt`.

## Test results before the playtest (Dec 24, 2026, port 8798, Node Playwright, 1280x800 and 390x844 hasTouch/isMobile)

- **0 page errors, 0 console errors, `DRAFT_R24_EVE_TOWN.err` empty** at both sizes with the flag at hours 11, 15.5, 16.5, 19.5, 22 and the real clock, after walking with the arrow keys; and without the flag (file never requested).
- **Dec 23 and Dec 25** (hours 11, 16.5, 19.6, 22.3, both sizes): nothing drawn (`on` 0, no figures), a closed shop's door opens normally, the Fig Tree counter gives the normal greeting, no plate.
- Scenes, by real key presses (the test places the player, then presses Z/Enter and the arrows): shopper talk at 11 (both sizes); a shopkeeper locking up at 3:01; 37 of 37 closed doors locked at 3:30 by walking into them; a kid on the way to church at 3:51; the bell at 4:30; the greeter, the basement still and "Go on home now. Merry Christmas." at 5:06 (both sizes); the Fig Tree chair at 4:30 (both sizes); the neighbour arriving at 7:29, the plate looked at and the man's added line at 7:45; the shelf beat at 3 pm (both sizes).
- **Saves**: a save made without the flag continues to the same cell (757,957) with the flag, at both sizes. The `unwritten2_save` string is byte-identical before and after the basement, the Fig Tree chair and the shelf beat.
- Screenshots: `/tmp/r24/build/{fifth-morning,shop-closed,walk-to-church,church-dusk,hall-coffee,fig-chair,plate,shelf}-{1280,390}.png`.

## Changed after Christian's answer (Dec 24)
- The Fig Tree stays open all Christmas Eve, so the shopkeeper no longer says he's closing early: "Christmas Eve. Quiet in here tonight." (stand-in).
- On Christmas Day only, the Fig Tree's door shows the closed card and is locked. Nothing else in this draft shows on the 25th. Without the draft, the public game still keeps the Fig Tree open every day: the game has no store hours.
