# r8-world-outer: Fifth and Clermont after a snowfall (round 8, World of Antigo)

Hidden draft. Flag: `/unwritten/?draft=r8-world-outer`. The code is in `unwritten/js/drafts/r8-world-outer.js`. No image file is added, changed or replaced, so nothing goes to `assets/originals/`. Nothing is written to the game's save; the draft's own state (the windrow, salt, what you've read, the door) lives in localStorage `unwritten-draft-r8-world-outer`, wrapped in try/catch. Without the flag the file never loads: `DRAFT_R8A` is undefined, `FURN.CW` is a plain array, and no extension list names a draft (checked).

The draft acts only in the snow season (by the real calendar, December to mid-March, or with `&season=snow`). Out of season it does nothing.

**All story and NPC lines are stand-ins for Christian to rewrite.** "The car with nobody in it" is a working title.

## What it answers
The survey found that with snow on, it snows but every street, sidewalk and lot stays bare dark asphalt with no banks; downtown is nearly empty; one townsperson stands frozen in a parking space east of Clermont, in summer clothes, in every season.

This draft shows how a snow day in Antigo works, seen from outside: the city's own rules, crews, machines and hours, the shops' own shovelling, people going in and out of real doors. The facts are things you meet and use, not a list.

## How to reach it
1. Open `/unwritten/?draft=r8-world-outer` (in December the snow is on; otherwise add `&season=snow`). Add `&snow` to make it snow, and `&hour=8` (any hour, 0 to 24) to see another time of day. `&hour=` moves the sky with the routines: it sets the sun to its real height over Antigo at that hour today (Central time, UTC-6). An explicit `&sun=` still wins. Without `&hour`, the draft follows the game's real Antigo clock.
2. NEW GAME, then EXPLORE TOWN (or THE STORY). You start at the Fig Tree's door, at Fifth and Clermont.
3. **The sawhorse:** one step left (749, 955), face down, A.
4. **The windrow:** after the grader has passed going west (about a minute), it lies across the crosswalk landing right below the Fig Tree's door. Face down from the door and press A.
5. **The man brushing his car, and the door:** walk right (east) along the sidewalk, across Clermont, to the front of Associated Bank (769, 955). Step down once into the parking lane (769, 956). He is on your left (face left, A). The car-shaped drift is below you (face down, A).

## 1. One snow set for every street, sidewalk and lot in town
This is a consistent restyle of one whole set: every ground surface in town while the snow season is on. Nothing is drawn as a new image; it is painted in code over the game's own street shapes, in the same order the game paints them.

**Palette (3 snow tones plus surfaces):** every fill has whole-pixel edges. No ellipse, arc or alpha is used for snow: piles and crossings are pixel-stepped (2 px rows), and crosswalk bars are one flat faint colour `#d3d8df`. fresh snow `#f4f7fa`, snow `#dde3ea`, snow shadow `#a9b3c0`; packed snow on streets and lots `#c6ccd4`; wheel ruts `#8d929b`; shovelled concrete `#bcb9b1` with joints `#a8a49b` and salt `#eceae2`. Flat fills only, no gradients, no anti-aliased edges beyond the game's own stroke style for streets. Machines and props use the cars' own outline `#16161a` or the props' `#1a1410`.

**The rules:**
1. **Streets** (every road, major and service way): packed snow between the windrows, with two wheel ruts in each lane, 0.85 m either side of the lane's centre. The ruts are broken into tyre-track segments (26/10/14/12 px, each rut on its own offset) so they never read as painted lane lines. One-lane ways get one pair.
2. **Windrows:** one bank straddles every curb, about 1 m into the street (from the plow) and 0.8 m onto the walk (from the shovels), in three tones with a bright crest.
3. **Breaks:** the windrows break at every street crossing (the crossing is one pixel-stepped packed patch, clipped to the streets so it never spills onto a corner). At a crosswalk the bank is cut only where someone has shovelled it: downtown (the street crew opens every one), and the Fig Tree's landing once you or the worker clear the grader's ridge. Elsewhere the bank runs across the ramp.
4. **Paint:** centre dashes and parking-stall lines are buried. Crosswalk bars show through the packed snow in one flat faint colour.
5. **Sidewalk slabs** (the game's sidewalk ground everywhere) are shovelled and salted: wet concrete, salt grains, a few crumbs of snow.
6. **Sidewalk lines** (OpenStreetMap walks): snow to the edges, with a shovelled path down the middle. Gravel and dirt trails stay white.
7. **Lots:** packed snow with a plowed edge, and a plowed pile (three tones) at each lot's north-west corner.
8. **Parked cars** carry snow on the roof, hood and trunk. Moving cars are brushed off.
9. **Fifth Avenue while it snows:** snow settles back into the ruts where the grader hasn't been by for about 30 seconds (one flat step), until it passes again.
10. **Your own footprints** (folded in from the rival draft, redrawn in this set's rules): two boot prints a step on packed snow (streets, lots) and on unshovelled slabs, never on cleared concrete. A print is a 3x4 px flat mark. New snow fills it in three flat steps (`#a9b3c0`, `#bcc4ce`, `#cfd5dd`) over about four minutes, faster while it snows. Prints on a slab vanish when that slab is shovelled. The game's own boot prints on lawns and fields are unchanged.

## 2. How the town works in snow (the City of Antigo's own rules)
- **The motor grader.** The city plows with five graders. One works Fifth Avenue at the same speed at any frame rate. It first comes past the Fig Tree within about 20 seconds, west on the north lane and back east on the south lane. It stops for you (and for anyone) in its lane, amber light going. Each westbound pass rolls a ridge of snow across the Fig Tree's crosswalk landing. It is drawn from above, in the parked cars' own style: 1 px outline, flat colours, the orange of the game's own SNOWPLOW summon, a tandem pair of tyres behind, the angled moldboard under the middle.
- **The windrow at the corner (playable).** The ridge blocks that one cell of the crosswalk. Kick a path through it yourself, or leave it: the city worker comes over and opens it in about 25 seconds. If you did it, he notices. He never steps onto your cell: he waits, then goes round.
- **The winter parking ban.** From 2:30 to 7 a.m. there are no parked cars on any street in town; city lots empty from 2:30 to 6. Cars in the municipal lots behind the 800 and 700 blocks stay, for the downtown residents' overnight permits. The man east of Clermont moves his car out too.
- **The sawhorse** in front of the Fig Tree marks the block for snow removal. Its card gives the posting rule, the winter ban and the fine.
- **Shovelling, by the hour.** Each downtown shop on the north side of the 800 and 700 blocks shovels its own frontage at its own hour between 7 and 10 a.m., from its door outward. A shoveller is shown at whichever one is under way, with snow flying off the blade. Unshovelled slabs stand white and a little proud of the cleared ones, with a cut edge where the shovel stopped. The Fig Tree's walk is done first, before anyone's about. The two locked addresses (802 and 808) get no shoveller drawn at their door; their walk still clears.
- **The day changing:** the ban empties the street before dawn; shovels from 7 to 10; the salt worker at the corner from 6 to 4; the mail carrier from 10 to 2; shoppers from 9 to 6. Then the evening lights are the game's own.

## 3. People with public routines, in and out of real doors
They wear the game's own winter sheets (`winter_m`, `winter_w`, `winter_em`). Tools are code-drawn in the props' style.
- **A holiday shopper** walks out of one real door on the 800/700 blocks' north row and into another. She goes in and comes back out a while later. Doors used include the Fig Tree, Harper's, BMO and Associated Bank. The two locked addresses are left out.
- **The mail carrier** walks every door in turn, west to the end of the row and back, and stops facing each one. Talk to him and he names the last door he did.
- **The city worker** salts the Fig Tree corner's crosswalk with a push spreader, down and back. He clears the grader's ridge when it's there.
- **A shopkeeper shovelling,** whichever frontage is under way (7 to 10 a.m.).
- **Sunday mornings (8:30 to 10:30):** an older woman walks from the 700 block to the corner and up Clermont's west walk toward the church. If the city worker is out, she stops beside him for a moment. You don't see what she hands him; he tells you afterwards it was coffee, "every Sunday it snows. I never asked her to." She says only that she leaves early so there's time to stop at the corner.
- **The man who stood frozen in a parking space east of Clermont** (the game's Respawn fan) is now brushing a foot of snow off his car in that stall, and he wears a winter coat like every townsperson in winter. The snow comes off the car over about forty seconds of play. His first line gives the parking ban, and then he points at the stall beside his. His two Respawn lines follow. Their lead-in, which said someone on the sidewalk, is replaced in this draft only by a marked stand-in that fits a man at his car: he leans the brush on the bumper and takes a handheld game from his coat.
- Walkers step off the curb into the parking lane to get round you, never onto the sawhorse or the ridge. If anyone ever boxes you in, you can step through them.

**Lenses, through what people do (all stand-ins):**
- The churchgoer's coffee for the city worker, seen only as a stop and told by him, not her (Christian practice as an action; the worker's own view stays his).
- The shoveller clears one slab past his own. Someone did his the winter his wife was laid up (Christian and Lutheran neighbourliness: the neighbour as the one who's there).
- The city worker: "Snow's not a problem, it's a schedule." He clears what the grader leaves, whoever's job it was (Stoic and civic).
- The shopper makes the most of the lifted two-hour limit and buys one for herself (consumer, and family).
- The carrier: "every door, every day it's open" (duty, secular).
- The man brushing his car moves it out by 2:30 every night until April, "after one ticket" (rules learned by living them).

## 4. The door for the Stories side: the car with nobody in it
- **What you see.** In the stall beside the man brushing his car, east of Clermont in front of Associated Bank, there is a drift the exact shape of a parked car: hood, roof, trunk, the dip where a windshield would be. No car is under it. Fine handwriting runs across its roof and gets longer while you watch. The grader goes round it. At night, during the parking ban, it is the only "car" on the street.
- **The choice.**
  - **Read the writing.** A line of the drift's prose (stand-in: the snow keeping everyone inside, "where the stories are"). **The cost:** reading feeds it. Another empty car-shaped drift fills the next stall, up to four, and the writing grows.
  - **Call it in to the street department.** The dispatcher can blade the stall only if nobody's allowed to park there: "When is every city street empty by law this time of year?"
    - **2:30 to 7 a.m.** is true. It shows only once you've read the sawhorse or heard the man brushing his car (gated on the source). **Reality acts:** the grader comes now, swings its blade into the stall, and the drift comes apart like any snow, the writing going into the windrow and the windrow to the snow dump. Every extra drift goes too. This is saved.
    - **2 to 6 a.m.** is "true, just not here": it's the winter rule for the north side of Second Avenue between Clermont and Edison. Nothing changes.
    - **Whenever it snows** is the nicer story. It feeds the drift, at the same cost as reading it.
    - **I don't know yet** (before you've found a source) points you to the sawhorse and the man.
  - **Leave it.**
- **Hooks** (`window.DRAFT_R8A.door`):
  - `.hooks`: push `fn(state, 'look')`; any lines it returns replace the look;
  - `.drawHooks`: `fn(x, y, i)` draws over drift `i`, in world px;
  - `.fed`: how many times it's been fed;
  - `.solved`: set it to false to re-open it, for a drift stage.

  The pull for the Stories side: writing that parks itself in the town's shared space, and is cleared only by the town's own ordinary rules.

## Sources
- City of Antigo, Parking (antigo-city.org/parking):
  - winter parking ban Nov. 1 to Mar. 31, no parking on all city streets 2:30 to 7:00 a.m. (Sec. 38-274(c));
  - city lots 2:30 to 6:00 a.m. (Sec. 38-267(3));
  - $25 ticket, $35 after 48 hours;
  - parking banned one hour after a street is marked for special snow removal (Sec. 38-262(c));
  - overnight permits for 700/800-block residents in the municipal lots (Sec. 38-268(b)(3));
  - downtown two-hour limits lifted from the day after Thanksgiving through Dec. 31 (Sec. 38-267(4)(c));
  - the north side of Second Avenue between Clermont and Edison, no parking 2 to 6 a.m. during the winter ban (Sec. 38-267(4)(f)).
- City of Antigo, Transportation Division (antigo-city.org/transportation-division):
  - five graders, typically 6 to 8 hours to cover more than 60 miles;
  - snow blowers, loaders and tandem trucks;
  - salt and sand on streets, alleys, lots and busy intersections;
  - free salt and sand for residents at the Street Shop, 1020 W Pierce Ave.
- Fifth Avenue's and Clermont's geometry, the stalls, crosswalks and parked cars: the game's own data (OSM vectors, `STL`, `FURN.CW`, `PARKED`).

## What Christian must decide
1. **The snow set.** Keep this one winter look for every street, walk and lot? Its rules are above. Or would you rather have the windrows only downtown?
2. **The tree at Fifth and Clermont.** Townsfolk say "At Christmas they take free photos by the big tree at Fifth and Clermont." No project doc or game data supports a tree there, so this draft adds none. Is there one? Which corner? Is it a real tree, or a decorated one put up for the season? The Christmas parade (Dec. 2, 2026, down Fifth at 6:30) is already in the game's town events and has passed, so this draft shows nothing of it.
3. **The man east of Clermont** is the game's Respawn fan. Is it all right to dress him for winter and give him a car to brush? His Respawn lines are untouched.
4. **The sawhorse** stands at the curb in front of the Fig Tree as a stand-in for the street department's snow-removal marking. Where do the real ones go on Fifth?
5. **The shopkeepers' hours.** Each shop's shovelling hour is invented (7 to 10 a.m.). Nobody is named, and no shop is said to be late.
6. All lines, and the drift's prose, are stand-ins.

## Art waiting (for when ChatGPT is reachable)
None is needed. If you want drawn art in place of the code-drawn grader:

> "1994 Super Nintendo JRPG (Final Fantasy VI style) top-down vehicle sprite on flat magenta (#ff00ff), 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading, 8 px per metre: a municipal motor grader seen from directly above, 8.4 m long and 2.5 m wide, safety-orange body (#e8862a, shade #c86a1a, light #f0a040), cab at the rear third with dark glass, a long narrow front frame, an angled steel moldboard under the middle, one front axle and a rear tandem pair of black tyres, an amber beacon on the cab roof. Two frames: beacon lit and unlit. No text, letters, logos or numbers."

## Tests (Dec 13; Python Playwright and Chromium, desktop 1280x800 and phone 390x844 with touch)
- **Re-run after judging,** on both sizes, with no page or console errors:
  - `&hour=8` with no `&sun`: the sun is at 3.9 degrees (morning light).
  - In 70 s at the Fig Tree door, the windrow appeared at 16 s and the worker cleared it. The worker never stood on the kid's cell (0 of 70 samples).
  - Footprints were laid by key presses (10 on desktop, 16 on phone).
  - The respfan stand-in lead-in, then his two lines.
  - At 9 a.m. on a Sunday the churchgoer reached the corner, and the worker's coffee line followed.
  - The 4 a.m. ban.
  - No flag: `DRAFT_R8A` is undefined, no draft extensions, `FURN.CW` has no getter, and `SKY.sunFix` is untouched.
- No page errors and no console errors, flag on or off, at 4 a.m., 8:40 a.m., 11 a.m. and noon.
- **By key presses (desktop):**
  - The sawhorse card.
  - The man brushing his car: his ban line, then his own Respawn lines.
  - The drift: read it (fed 1, a second drift appears), then call it in with 2:30 to 7. The grader comes, the drift is cleared, and it's saved.
  - The windrow: it appears after a westbound pass; kick it, and the cell opens. The ridge is solid until then.
- **By touch (phone d-pad and A):**
  - The sawhorse.
  - The drift: read it, then call it in. Before you've read a source the true answer isn't offered; after the sawhorse it is.
  - The grader arrives.
- **Routines:** the shopper went into 728 and came out of the Fig Tree's door; the carrier stopped at each door ("Just did BMO Bank"). At 4 a.m. the street cars are gone, the lot permit cars stay, and the drift is the only car shape on the street.
- **Without the flag:** `DRAFT_R8A` is undefined, `DRAFT_ON` is empty, no extension comes from a draft, and `FURN.CW` has no getter.
- **Saves:** the explore save made without the flag loads with the flag. The only new localStorage key is `unwritten-draft-r8-world-outer`.
- Before/after shots are in `unwritten/assets/drafts/r8-world-outer/before-after/`.

## Known weaknesses
- The grader can overlap a moving town car in its lane (the town's cars don't know about it).
- The windrows themselves are the game's own street strokes (round caps), as every street in the game is drawn.
- The shovelling hours follow the real clock, so on a single visit you see one hour's state. Use `&hour=` to preview.
- The shopper and the carrier work only the north row of the 800 and 700 blocks.
