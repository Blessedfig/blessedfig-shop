# r21-world-a (round 21 draft, Outer): a December weeknight on a home block

Hidden draft. Flag: `/unwritten/?draft=r21-world-a`. Code: `unwritten/js/drafts/r21-world-a.js`. Registered in `js/drafts/loader.js`.

**The block:** Third Avenue between Lincoln Street and Dorr Street (the 1000 block): eight houses facing south on the north side, nine facing north on the south side, short driveway aprons between the street and the south walk. It is a real block, picked because its driveways meet the street in the map (2025 aerial tiles), so cars can be seen coming home. Every household on it is **invented and unnamed**; no address is shown and no house is anyone's.

- **Built on the public living town (r19-world-a); nothing of it changes.** Its clock is this draft's clock: `RT.sec`, `RT.day`, `RT.wd`, and its `&date=` / `&hour=` preview. The game's own townsfolk who live on the block keep their own day; this draft adds the evening around them.
- **No image file is added.** Everything new is drawn in code under the 1994 rules (1 px `#1a1410` ink, flat three-tone fills, the game's palette): the city's motor grader, the windrow, the driver's head lit by the dash, the open car door, a breath in the cold, the cleared strip of a shovelled walk, tire tracks, a shovel, a roaster, a grocery bag, the card, a kid's silhouette in a window. People wear the game's own townsfolk sheets (`folksheets.js`, drawn by `drawTf`, dog and leash included). Cars are the game's own `carImg`.
- **No save data and no localStorage.** The drift lasts for the page. Tested: the save changes in the same two game-owned fields (`seenCtl`, `visited`) with and without the flag; keys are `unwritten2_save` and `unwritten2_sky` only.
- **Without the flag the file is never requested** (tested at 1280 and 390).
- **Active:** Monday to Friday, December to February, from about 3:45 pm to 12:15 am, only when the camera is near the block. Other days and seasons: nothing changes.
- **Every new line is a stand-in** (seven lines, one folded in from r21-world-b, and one three-part menu), marked `(Stand-in.)` in the code, listed below.
- **No car is parked on the street overnight:** Antigo bans winter street parking from 2:30 to 7 am (antigo-city.org, checked in round 8). Every car on the block parks in a driveway or on its apron; only the game's own passing traffic and the plow use the street.

## Round 21, the judges' changes (this revision)
1. **The minute in the driveway, visible at 1280 and 390.** While the driver sits, their head shows behind the windshield, 3 px and lit warm from the dash, with a small amber glow; it is low (chin down) until the kid comes to the window, then up. At 2½ minutes the driver's door swings open on the west side, the dome light comes on, and the driver stands by the open door for 7 seconds with their breath showing in the cold. Then they walk up to the step and stand there 9 seconds knocking the snow off, under the porch light the kid turned on. The dome light stays on a few seconds after the door shuts. Filmed from 19:18 to 19:20 at both sizes: `/tmp/r21wa2/mont_w1280.png`, `/tmp/r21wa2/mont_w390.png`, and the head in `/tmp/r21wa2/m1280_28_c.png`.
2. **The plow is a motor grader**, as the city uses: front wheels, the long gooseneck frame, the moldboard slung under it at an angle (snow rolls off its trailing end toward the curb), the cab with an amber beacon on its roof, the engine, and the tandem wheels behind. It is about 8.5 by 2.5 m at the game's 8 px a metre, drawn in code, with no name or marking. Westbound it is turned half round, so it still throws to the driver's right. The windrow is kept. (`/tmp/r21wa2/plow_m.png`)
3. **`DRAFT_R21_WORLD_A.door`**, for the Stories side, modelled on r21-world-b's: `{state, hooks, at, day, hour}`. `state` is 0 (card not opened), 1 (the card open, the block holding still) or 2 (undone by the tracks). Each function in `hooks` is called as `f(state, door)` when the card opens and when it is undone; `hour` is the real arrival hour the tracks named. `DRAFT_R21_WORLD_A.drift` still mirrors state 1. Nothing is saved. Tested: the hook saw `[1]` then `[2, hour 17.65]`.
4. **Folded in from r21-world-b (credit: the round-21 Inner world draft):**
   - *The walk shovelled without being asked.* On a snow evening, the retiree who shovels at dusk finishes their own walk, then goes on down the next house's public walk and up the strip to her door (n7: a neighbour who lives alone, invented; her kitchen is lit from four). They stand a moment at her step, look back, and go home. This is the one snow-evening act; it runs about 4:39 to 4:41. Only the public walk and the door strip show cleared, as a narrow strip; yards stay white (r21-world-b's judges disliked its pale slabs). Talk to them while they're at it: "Mine was done. Hers was right there." (r21-world-b's line, a stand-in.)
   - *No look-alikes on one screen* (r21-world-b's swap, as it wrote it). When someone comes into view wearing the same sheet as someone already on screen, with a near coat colour (under 64 apart in `TFS_COAT`; on the unmasked sheets, the same variant), they get the nearest outfit that doesn't clash, kept for the session. People already in view never change. Town-wide, under the flag only (`DRAFT_R21_WORLD_A.swaps` counts the changes).
   - Not folded in: r21-world-b's town-wide evening shares, which take minutes out over 75.
5. **The winter parking ban** is recorded above and under "Unverified" (now verified).

## How to reach it

Open the URL, NEW GAME (or CONTINUE), then walk there (north-west of downtown: Fifth Avenue west to Lincoln Street, north to Third Avenue). `&snow` makes it a snow day (the game's own switch); without it, the plow comes on about two weekdays in five by the date.

| Try | URL tail | Stand at |
|---|---|---|
| **The minute in the driveway** (a long day: Mon, Wed, Thu). The car pulls in at about 7:16 and the engine goes off. Nobody gets out: a head shows behind the windshield, lit by the dash, chin down. About a minute later a kid comes to the front window and the head comes up. Half a minute after, the kid waves and the porch light comes on. At 2½ minutes the door opens, the dome light comes on, and the driver stands by the car with their breath showing, then walks to the step, knocks the snow off and goes in. Talk to them on the walk. | `&date=2026-12-16&hour=19.267&snow` (the head); `&hour=19.3148` (the door) | 663, 878 (the garage drive at 660) |
| Shovelling the walk at dusk | `&date=2026-12-16&hour=16.5&snow` | 678, 878 |
| ...and on down the neighbour's walk to her step, unasked (talk to them) | `&date=2026-12-16&hour=16.664&snow` | 682, 878 |
| Cars home from day jobs, a grocery bag carried in | `&date=2026-12-16&hour=17.64` | 664, 879 |
| The dog walk after supper | `&date=2026-12-16&hour=18.58` | 657, 878 |
| The roaster comes back across the street (talk to them) | `&date=2026-12-16&hour=18.9` | 666, 878 |
| A parent and a kid out to the car and away; back at 7:48 | `&date=2026-12-16&hour=18.85` / `&hour=19.79` | 678, 879 |
| The plow, eastbound then back, a kid waving from an upstairs window | `&date=2026-12-16&hour=20.663&snow` | 669, 878 |
| The end of the driveway dug out after the plow (talk to them) | `&date=2026-12-16&hour=21.08&snow` | 669, 878 |
| Work night: the block dark by 10 to 10:30, one teen's lamp and a porch light left on for the second shift | `&date=2026-12-16&hour=22.5` | 680, 878 |
| The second shift home at 11:25 | `&date=2026-12-16&hour=23.41` | 686, 878 |
| **The drift:** the card on the sidewalk | any hour above | face 667, 877 (from 667, 876 facing down) |

## 1. What changes (under the flag only)

**Cars come home at the hours the town's shifts end** (town-day-data.md section 2; all shift times are industry norms, unverified):

| Car (invented household) | Evening | Why |
|---|---|---|
| South side, first shift (6-2:30) | home all evening | home about 3 |
| South side, day job, straight home | 4:52 pm (±4 min by the day) | 7:30-4:30 |
| South side, day job and an errand | 5:08 pm (±6) | errands on the way home, 3:30-6 |
| South side, day job and groceries (a bag carried in) | 5:39 pm (±8) | the same |
| South side, a shop job | 6:18 pm (±5); out again with a kid 6:52, back 7:48 | 9:30-6 |
| North side, the hospital's 7-to-7 (Mon, Wed, Thu) | 7:16 pm (±2), then the minute in the driveway | 7 pm changeover |
| South side, the second shift | gone from 2:06 pm, home 11:25 pm | 2:30-11 |

A car drives in along its lane with its headlights on, slows, turns in to its apron, sits with its lights on a few seconds, goes dark. The driver gets out after a few seconds (with the groceries, after nine) and walks in. A car that leaves backs out, swings round and drives on. Tire tracks lie under each car that came home today. These cars are drawn by the draft and never join the game's own traffic (`LIFE.cars`), whose count r19-world-a already sets by the hour.

**Windows by room and hour.** The game's own lit-window pass (`sky.js` remembers each glass rectangle drawn) is used; on this block's houses each window gets a room: upstairs are bedrooms; downstairs the front room and the kitchen, by the house. Each household keeps an evening:
- the front room's lamp from the first person home (about 4:20 to 6), the kitchen for the first quarter hour home and at supper (5 to 7:15, retirees first), and in some houses all evening;
- the **TV's blue**, changing shade with the picture, from after supper (the evening's biggest activity: 25-33% of people at 7-8 pm, town-day-data section 3) to about 9 to 10;
- bedrooms from about 8:15 (a kid's) to 10;
- **dark by about 10 to 10:30 on a work night** (one house in six keeps a lamp to about 11; r19-world-a's work-night rule);
- the second-shift house: a teen's lamp to 10:30, the porch light on until the car is in at 11:25.

**Porch lights:** about half the houses from dusk to bedtime; the long-day house only once the kid sees the car; the house across the street for the neighbour at the door.

**People** (all invented; the game's own sheets; solid; talk gives the game's own first line, "where you are", then theirs if they have one):
- a retiree shovels the walk in front of their house at 4:27-4:39 (snow days), leaning on the shovel between passes, then goes on down the next house's walk to her step without being asked (folded in from r21-world-b);
- the drivers coming home (above), a kid among them at 7:48;
- the dog walk after supper, 6:35, round the block (Third, Dorr, the next avenue, Lincoln), at a dog's pace with sniffing stops (about 8 minutes; winter walks are shorter);
- **the roaster comes back:** a retiree from the south side crosses with a blue enamel roaster at 6:54, waits at the door about three minutes (the porch light comes on), and walks home without it;
- **the plow, the city's motor grader** (snow days): eastbound at 8:39, back westbound at 8:51, beacon flashing, blade throwing a windrow along each curb, right across the driveway aprons. A kid watches from an upstairs window and waves as it passes;
- **the end of the driveway:** at 9:04 the first-shift neighbour digs the windrow out of the end of their driveway, and it goes as they work.

**The minute in the driveway** (the coaching: one person's inner life changing on screen). After a twelve-hour shift the car pulls in and goes dark. Nobody gets out: a head shows behind the windshield, lit warm by the dash, low. About a minute later a kid comes to the lit front window and the head comes up. Then the kid waves and the porch light comes on. At about two and a half minutes the door opens and the dome light comes on; the driver stands by the car a few seconds, breath showing, then walks up, stands on the step knocking the snow off, and goes in. The kitchen lights for a late supper. Nothing is said unless you ask.

## 2. The door into the drift: the card

- **Stage 0, any evening on the block:** a Christmas card lies face up on the north walk (667, 877), wet at a corner. Look: its front is this block at night, "every window lit the same gold, and no cars anywhere". Menu: **Leave it** (first) / Open it.
- **Open it:** the block becomes the card. Every window on the block goes the same gold, still (no TV, no kitchen, no dark bedroom, the second-shift house lit like the rest); every porch light on; no cars anywhere (the parked ones, the ones coming home, the plow and the passing traffic all gone); the snow stops falling; whoever is out stands still facing the street, like figures in a picture, and won't talk. Only the tire tracks are left in the driveways.
- **Undone by something real you notice:** face any driveway where a car came home today and look at the tracks: "Somebody got home at 5:39 tonight, and went in." (the real hour that household's car came in today). The cars, the rooms, the TVs, the snow and the people all come back on their own times; the card is gone.
- It is triggered only by the player, never the clock. It is not saved.
- **For Stories:** `DRAFT_R21_WORLD_A.door` (`state` 0/1/2, `hooks` called with `(state, door)` when the card opens or is undone; see the changes above).

## 3. Measured

**People, cars and lit windows on the block** (`/tmp/r21wa/count.js`: Wednesday Dec 16, 2026, with `&snow`; desktop 1280; the camera stood 2.2 s at each of five spots along the block, x 646-692, y 879; box x 636-696, y 862-900. "Passing cars" are the game's own traffic, distinct cars seen over the five stops. "People within 10 min" is the draft's own plans, sampled every 30 s from 10 minutes before to 10 after).

| Time | People on screen, flag (public) | People within 10 min (flag) | Cars at home or arriving, flag (public) | Passing cars seen, flag (public) | Lit windows, flag (public) |
|---|---|---|---|---|---|
| 4:30 pm | 1 (0): the walk shovelled | 1 | 1 (0) | 15 (10) | 22 of 24 (41 of 60) |
| 6:00 pm | 0 (0) | 0 | 4 (0) | 9 (8) | 46 of 48 (41 of 60) |
| 7:30 pm | 0 (0) | 0 (the driver went in at 7:19; the next car is 7:48) | 5 (0) | 4 (5) | 39 of 41 (41 of 60) |
| 9:00 pm | 0 (0) | 1 (the driveway end) | 6 (0) | 4 (6) | 40 of 42 (41 of 60) |
| 10:30 pm | 0 (0) | 0 | 6 (0) | 6 (5) | 3 (12 of 60) |

- The public game lights the same 41 windows of 60 at every hour from dusk to 11 (its lights follow a hash of the position; on work nights r19-world-a dims them from 10). Under the flag the block fills as people get home (22 at 4:30, 46 at supper), holds through the TV hours, and is nearly dark at 10:30. ("of N" counts only the windows each run saw, so the flagged totals are smaller where unlit windows aren't listed.)
- No townsperson of the game's own was out on the block at these five times, with or without the flag: the living town already keeps people in after dark in winter, as the data says. Under the flag about a dozen people step out across the evening (the shoveller, five drivers and a kid, the dog walk, the roaster, the digger); none is out for long, as in a real December. The life is in the cars and the windows.

**The census, full run, with the flag** (`census.js --q '?draft=r21-world-a'`, after these changes; `/tmp/r21wa2/census/census_r21-world-a.md`). Fifth at the Fig corner and the neighbourhood screen; the draft is not active on either screen. The judges' full runs without the flag are in `/tmp/r21/judge/census_noflag.md`.

**Part B, minutes out per day** (door to door; grown-ups / retirees; target 60-75):

| | weekday | Saturday | Sunday |
|---|---|---|---|
| public (the judges' run) | 64 / 66 | 70 / 71 | 36 / 36 |
| r21-world-a, this revision | 64 / 66 | 70 / 71 | 36 / 36 |

- **Part A (people in view)** at all 15 slots matches the public run exactly; nobody is in the road, and no outfit is seen twice. No page errors.
- The census is unchanged because this draft never touches the living town's routines (`RT.P`). Its own figures are drawn by the draft and never join `TF`, and the folded-in shovelling is one of them. The look-alike swap only changes outfits.

## 4. Tests (all passed; re-run after the judges' changes, `/tmp/r21wa2/tests.js`, `talk.js`, `savediff.js`)

- **This revision:** 0 page and 0 console errors, and `DRAFT_R21_WORLD_A.err` empty, in 16 runs at 1280x800 and 390x844 (touch), with and without the flag: the real clock at both sizes, both sizes at the driver stepping out (19:18:53), the grader at both sizes, and the shovelled walk at both sizes. Without the flag `r21-world-a.js` was never requested; with it, all four public drafts and `public.js` loaded beside it, and `DRAFT_R19_WORLD_A.err` stayed empty. A save made without the flag at (666, 877) CONTINUEd in walk mode to (666, 877) without the flag, with it, and without it again. With and without the flag, the save changed only in the game's own `seenCtl` and `visited`. Talk: the shoveller at her walk gave the game's own first line, then "Mine was done. Hers was right there." The driver gave theirs. The card opened (door state 1, hook called), and the tracks undid it (state 2, hook called with the hour).

Round 21's first tests (before the judges' changes):

- **Errors:** 0 page and 0 console errors, and `DRAFT_R21_WORLD_A.err` empty, at 1280x800 and 390x844, with and without the flag: the block at 7:18 pm, the plow at 8:41, the roaster at 6:55 (390), the real clock, a Saturday (`&date=2026-12-19`, nothing changes), walking the block both ways, talking (Z) and walking to Fifth (`/tmp/r21wa/tests.js`). The drift run (open the card, undo by the tracks), the filmed arrival and the counts: 0 errors.
- **Without the flag:** `r21-world-a.js` is never requested; only `loader.js`, `r12-world-inner.js`, `r16-story-shadow.js`, `r19-world-a.js`, `r19-story-a.js` and `public.js` load. `DRAFT_R21_WORLD_A` is undefined.
- **Public drafts beside it:** with the flag all four public drafts and `public.js` load, `DRAFT_R19_WORLD_A.err` is empty, and the living town's clock and preview drive this block.
- **Saves:** a save made without the flag at (666, 877) CONTINUEs in walk mode to (666, 877) without the flag, with it, and without it again. The save differs afterwards only in the game's own `seenCtl` and `visited`, the same with and without the flag.
- **Talk** (`/tmp/r21wa/talk.js`): the neighbour with the roaster gives the game's own "Ah, a visitor. This stretch is 3rd Avenue." then their line. The card's look, menu, opening (drift 1), the tracks' line with the real hour (5:39, the grocery car) and the undoing (drift 0, card gone) all work.

## Every stand-in (all marked `(Stand-in.)` in the code)
1. Card, look: "A Christmas card on the sidewalk, face up, a little wet at one corner. On the front is this block at night: every window lit the same gold, and no cars anywhere."
2. Card, menu: "A Christmas card." / **Leave it** / **Open it**
3. Card, opened: "Inside, nothing printed and nothing signed. When you look up, every window on the block is that same gold, and nothing moves."
4. The tracks (the truth): "Tire tracks, packed into the snow from the street to where a car stands every night. Somebody got home at {5:39} tonight, and went in." (the hour is that car's real arrival today)
5. The driver after the minute in the car: "Sat out there a minute. I do that, after a twelve. Then the porch light came on."
6. The neighbour with the roaster (on the way over and at the door): "Bringing back their roaster. Borrowed it at Thanksgiving. It's nearly Christmas, so that's about right."
7. The end of the driveway: "Plow came through at {8:39}. Every snow, right across the end of the driveway. The driver's doing a job. So am I." (the hour is tonight's plow)
8. **New in this revision, folded in from r21-world-b:** the neighbour shovelling the next walk without being asked: "Mine was done. Hers was right there." (r21-world-b's line, unchanged)

No other new line in this revision: the driver's door, the dash light, the breath, the grader and the cleared walk are wordless.

Everyone else says only the game's own lines.

## Unverified (norms or guesses until confirmed)
- Shift times (first shift 6-2:30, day jobs 7:30-4:30, shops 9:30-6, hospital 7-to-7 on three days, second shift 2:30-11) and commute minutes: industry norms (town-day-data.md section 2).
- Antigo's plow routes and hours on residential streets, and whether this block is plowed in the evening: a guess. That the city plows with motor graders is from the round-21 judges (antigo-city.org); I didn't re-check it this round. The grader carries no name or marking.
- That the north-side house parks in front of its garage, and the south side on the aprons: from the map's paved tiles, not a look at the street.
- (Verified, no longer a guess.) Antigo's winter street-parking ban, 2:30 to 7 am (antigo-city.org, checked in round 8), is why no car parks on the street overnight. Every car on this block parks in a driveway or on its apron.
- That a neighbour shovels the next walk without being asked, and that she lives alone: invented (folded in from r21-world-b), not anyone's.

## Questions for Christian
1. Is the plow coming down a side street at 8:40 pm right for Antigo, and does the windrow across the end of the driveway ring true?
2. The minute in the driveway: keep it wordless, or give the kid at the window a line too?
3. Is Third Avenue between Lincoln and Dorr a good block for this, or is there one you'd rather see?

## The council's notes (checker, round 21)
- **Houses and real addresses:** the invented households are tied to real house outlines on the 1000 block of Third (in code only; no address or name is shown). The Red Team and Vision Keeper asked for a ruling: Christian's Dec 20 rule is "no private homes shown as anyone's". The "lives alone" cue was taken out of the code's notes. **For Christian:** is a lit or dark window on a real house, with no name or address, all right?
- **The digger at the end of the driveway** stands on the road's edge cells (668-670, 880) while clearing the plow's windrow. Kept: that is exactly where people in Antigo stand to dig one out, and only after the grader has passed.
