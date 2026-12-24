# r23-world-b (round 23 draft): the townsfolk mix in Christmas week, who is really out

Hidden draft. Flag: `/unwritten/?draft=r23-world-b`. Code: `unwritten/js/drafts/r23-world-b.js`. Registered in `js/drafts/loader.js` (`DRAFTS` only, not `DRAFTS_PUBLIC`). Christian said yes to building this draft.

- **Built on the live routines** (`js/core/tfroutine.js`, RT) **and the public living town** (`r19-world-a`), with **nothing of either edited**. Each townie's day is r19-world-a's own plan, then changed here; it reaches RT through the same cache RT already reads (`n._pl`), so RT's walking, paths, talking, and the census script's `RT.plan` all run unchanged. The weeknight on Third Avenue (`r21-world-a`) runs as before.
- **Its clock is r19-world-a's clock**, `&date=` and `&hour=` included.
- **No save data and no localStorage.** Everything comes from the seeds and the date.
- **Without the flag the file is never requested**, and the public game behaves exactly as before (the only other change is one line in `loader.js`'s `DRAFTS`).
- **No image file is added.** Three small props are drawn in code under the 1994 rules (1 px `#1a1410` ink, flat fills, the game's palette): a red plastic sled (pulled on its rope behind a kid on the way to and from the hill, and under them on the way down), a plate under foil, and a gift bag. Strings of lights on the eaves are drawn the same way (a 1 px ink wire, 2 px bulbs in flat colours). The arrivals' cars are the game's own car images (`carImg`, the parked-car colours). People wear the game's own townsfolk sheets.
- **Every new line is a stand-in**, marked `(Stand-in.)` in the code and listed below. Kids talk like kids.
- **Households are invented.** No house is anyone's, and this draft shows no address (the game's own label still names a building as you pass it, as it always has).

## How to reach it

NEW GAME or CONTINUE with the flag, then walk (or ride PLACES) to the spot. Every row works at 1280 and at 390.

| Try | URL tail | Stand at |
|---|---|---|
| **Sledding on a break day.** Kids from the blocks within a walk come with sleds on ropes, climb the gentle east side a step and a breath at a time, and ride down. Talk to one on the hill, and to one walking home. | `&date=2026-12-23&hour=14.2` | the hill at Railway Activity Park, about 688, 820 |
| **The library with a grown-up**, a break-day morning (they walk in together, one behind the other) | `&date=2026-12-23&hour=11.0` | Antigo Public Library door, 755, 938 |
| **Christmas Eve, 3:40 to 3:50 pm:** families walk to the 4 o'clock service together, one behind the other, the slowest walker in front; the shops have shut at three | `&date=2026-12-24&hour=15.715` | Christ Gospel Church, 718, 1036 (thirteen households walk there); St. Ambrose, 749, 994 |
| ...and walk home in the dark at about 5 | `&date=2026-12-24&hour=16.95` | the same |
| The late service home, the town dark but the windows | `&date=2026-12-24&hour=23.3` | the same |
| **Arriving home from away by car**: it eases in to the curb, they get out and walk up to the door with a gift bag (a kid one step behind in 6 of 10), and the car stays at the curb. This one on the Eve at dusk, with lights on the eaves of two houses on the block (the screenshots) | `&date=2026-12-24&hour=16.9878` | 1007, 1174 |
| ...another at dusk on the Eve; and on Dec 23, on Third Avenue, on r21-world-a's block | `&date=2026-12-24&hour=16.51` / `&date=2026-12-23&hour=16.747` | 712, 1011 / 684, 882 |
| **Lights on the eaves**, about one house in three, after dusk | `&date=2026-12-24&hour=16.8` | 6th Avenue, 724, 998 |
| **Christmas Day, the walk after dinner**: grown-ups (and some kids) round the block, stopping for a word on the sidewalk | `&date=2026-12-25&hour=15.4` | any home block |
| **A plate walked to another house** (more in the week before Christmas) | `&date=2026-12-22&hour=14.5` | any home block |
| **After school:** kids in the yard until the end of dusk, a kid off to a friend's | `&date=2026-12-16&hour=15.9` | 726, 994 |
| **The supper walk**, 5 to 6:30 (Friday is busier) | `&date=2026-12-18&hour=17.4` | Fifth Avenue, 757, 958 |

`DRAFT_R23_WORLD_B.dayPlan()` lists today's household outings; `DRAFT_R23_WORLD_B.getPlan(n)` one person's day; `DRAFT_R23_WORLD_B.K` holds every knob below.

## 1. Who is out (the mix)

The round-21 census found kids at about 4% of the people seen and retirees at about 42%, against the town's own mix (town-day-data.md, sections 1 and 4: about 14 to 15% under 15, about 24 to 26% over 65, "roughly a third should be retirees and roughly 1 in 7 children" of those seen on a weekday). The townsfolk themselves are not changed (their looks and ages stay the game's); who goes out, and when, does.

- **Retirees, December to February:** a little fewer errands a weekday (none 33%, one 45%, two 18%, three 4%; was 25/45/25/5), a morning walk for half of them (was 60%), fewer strolls on Fifth and fewer lunches out. In summer r19-world-a's numbers stand. Why: the census target, and a northern winter (ice, and dark by 4:20).
- **Kids:** home by the end of dusk, 4:57 pm (civil twilight ends about 4:55 pm in late December at Antigo's latitude; sunset about 4:22: **both unverified**, almanac figures from memory, not looked up this round because there was no web access; check before merging), not 4:45; teens 5:30 as before. On a day with no school, more of them out (none 15%, one 40%, two 30%, three 15%; was 35/45/20).
- **The hour after school** (from 3:35 on a school day): 1 in 10 kids out in the yard in front of their own house, 20 to 45 minutes, brothers and sisters together; 12% walk to a friend's house (another house 6 to 40 cells away) for 40 to 100 minutes and walk home before dark.
- **The walk home the long way:** of the kids and teens who walk home from school with no grown-up waiting at the door, 55% take 7 to 20 minutes over it instead of two or three, stopping a few times on the sidewalk on the way (the same path; never in the street).
- **Teens and Fifth Avenue:** 1 in 5 teens who live within 140 cells (about 560 m) of Fifth and Clermont walk from the high school down to Fifth after the bell, in and out of a shop or two, then home; on a day off 35% of them (and some older kids) walk Fifth in the middle of the day, two to four shops a kid may go in, a few minutes in each.

## 2. Home blocks outside the mornings

- **The yard:** kids in a small patch of yard and sidewalk in front of their door (never the street or a parking stall), stepping about, standing, stepping again. After school and on days off (20% on a day off, half that on Sunday, after noon).
- **A friend's house** (above), and on days off 22%.
- **Out front** (December to February): the steps, the walk, the mailbox, 6 to 15 minutes in front of the house: 35% of grown-ups at home a day, 20% of retirees (by 4:25), 15% of workers after their shift.
- **A plate walked to another house** (4 to 30 cells away), 8 to 25 minutes inside, home again: 3% of grown-ups a day; 9% from Dec 18 to 23; 16% on Christmas Eve. Grown-ups who work go after their shift. A plate under foil is carried there.
- **The supper walk**, Monday to Saturday, 5 to 6:30: half the grown-ups (60% on Friday and Saturday) who have a food place within a walk and are home from work go for takeout (5 to 14 minutes inside) or a booth (30 to 55); 30% of the people who park downtown (45% Friday and Saturday) stay for supper. An errand or stroll it would cross is dropped (it was the supper). Not Sunday, not Christmas Eve or Day. Why: the ATUS eating row peaks at 6 pm (15%), and town-day-data asks for "a supper bump (5 to 6:30 pm, food places only)". Most of the town drives to supper and isn't seen; these are the ones who'd walk.

## 3. Winter break

Break days are r19-world-a's (Wednesday Dec 23 to Friday Jan 1; a norm, unverified: the district calendar decides). On a break day:
- **Sledding** at the hill at Railway Activity Park (off First Avenue; the hill r18-story-b placed from the county lidar in the game's own terrain: top near 683, 817, the gentle side east to 690, 820). Kids and teens who live within 170 cells (about 680 m) of the foot of the run, 40% of them on a winter day off (not Sunday), set off between 12:30 and 3 with a sled, spend 45 to 90 minutes going up and down in three lanes side by side, and walk home before dark. The hill is lit dusk to 8:30 pm (the Chamber's sledding page, as r18-story-b cites it), but kids keep the town's "home by dark".
- **The library with a grown-up from their house** (one who isn't at work: a grown-up at home first, then a retiree): 30% of such households within 130 cells of the door, 10 am to 2 pm, 30 to 60 minutes inside; sometimes a brother or sister comes too. On Christmas Eve, mornings only (out by 12:30). They walk together.
- **The yard, a friend's house, errands** as above, in the daytime.

## 4. Christmas Eve (Thursday, Dec 24, 2026) and Christmas Day

- **The shops close at 3 pm** (a norm; each shop's own hours decide): every errand and stroll that would end after 3:10 is dropped. The one in twenty who walks to work at a day job, a shop or a care job comes home at about 3. The hospital, the plants and the second shift keep their hours.
- **A busier morning:** 30% of grown-ups who aren't at work and aren't retired add one last errand between 9 and 1:30, and 30% of the people who drive in come downtown before the close.
- **Church, walked together:** households within 110 cells (about 440 m) of their nearest church, 42% of them, walk to a Christmas Eve service: **4 pm** (most households with kids), **7 pm**, or **10 pm** (norms, unverified; each church's own page decides). They set off together, the slowest walker in front and the others one step behind each other, arrive 12 to 18 minutes early, stay through the service (about an hour; the 10 pm about 75 minutes), and walk home together; the 4 pm families are home a little after 5, after dark, together. Anything else of theirs that crosses it is dropped. Most of the town drives to church and isn't seen.
- **Arriving home from away, by car:** at 1 house in 10 (houses, not apartments, with a side street in front: houses on a major road are left out), one grown-up (and in 6 of 10 a kid with them) arrives on Dec 23 between 2 and 7:30 pm or Dec 24 between 10 am and 5 pm. The car eases in to the curb in front of the house over about nine seconds, they get out about four seconds after it stops and walk up to the door with a gift bag, and the car **stays at the curb**: parking there in the afternoon and evening is legal, since Antigo's winter street-parking ban runs 2:30 to 7 am (r21-world-a's .md). Between 11:30 pm and midnight it drives off along the street (moved round to the garage before the ban). Its headlights are on while it moves after dark. Nothing of theirs happens in town before they arrive. They often go on to the 4 pm service with the house. A car from Dec 23 isn't drawn on Dec 24 (each day's cars are that day's own). The game's moving traffic doesn't steer round parked cars (true of the game's own parked cars too), so the car is parked about 15 cm off the curb, clear of the traffic lane on an ordinary side street.
- **Christmas Day:** every shop shut (only the hospital works); 30% of households within a walk go to a 9 or 10:30 am service together; 22% of the rest walk to another house in the afternoon for 1½ to 3 hours. **The walk after dinner:** of the households not out visiting, 40% walk round the block between 2 and 4 pm (dinner in the early afternoon: a norm), 15 to 30 minutes past two other houses and home, stopping now and then on the sidewalk, the slowest in front; the grown-ups who aren't at work go, and each kid of the house in 1 of 2. A dog walker's dog comes along. Kids' own outings that day are fewer: the yard and a friend's house at half the day-off odds (as on a Sunday), the hill at 20% (not 40%).
- **Lights on the eaves** (folded in from the other World draft, r23-world-a's `drawEaves`): about one house in three (34% of the town's 3,359 houses; on the 6th Avenue blocks 0 to 8 of each block's houses), December 1 to Twelfth Night (Jan 6), from dusk (once the night tint is up) to 11 pm, and to 1 am on Christmas Eve. The string hangs just above the house's lower lit windows: a 1 px ink wire, bulbs every 4 px in one of three sets (all colours, all warm white, or red and green), each with a faint glow. Which houses is fixed by a hash of the house, not the date, so a house that has lights has them every night. (The other draft's pick ran the house id through the game's hash once and the judges saw every house on one 6th Avenue block lit; here it is run twice, and checked across the town.)

## 5. Census, before and after

Measured with the census script (`unwritten-drafts/tools/census.js`, round 19), run against this checkout on port 8784: the public game (no flag: r19-world-a and r21-world-a as they are live) against `?draft=r23-world-b`. Two measures:
- **A. People in view**, the script's own: two screens (Fifth Avenue's 700-800 block, and the residential block south of downtown) at fixed hours, five samples each.
- **B. The whole town** (added for this round in a copy of the script, `/tmp/r23/wb/tools/census.js`; the only other changes there are a `--days`/`--hours`/`--bonly` choice and waiting for the drafts to load): person-minutes on foot out of doors from 6 am to 10 pm, by who, computed from `RT.plan` for every townie, the same code the game runs. The two screens see about ten people a day between them, so a single kid more or less moves A by several points; B counts everyone.

**A. The census script itself** (live, two screens, December weekday Wed 16, Saturday 19, Sunday 20; 15 slots, five samples each):

| | sightings | kids | retirees |
|---|---|---|---|
| Public game (before) | 10.0 | 4% | 42% |
| This draft | 9.2 | 4% | 41% |

**Unchanged on these two screens, and why:** at the script's slots (6 and 7:30 am, noon, 3:15, 5 and 9 pm, 3 am) kids are at school, or on a walk to school of two or three minutes, or (at 5) home by dark; what this draft adds falls between the slots (3:35 to 4:57 after school, the middle of a day off, 5 to 6:30 supper) and mostly away from Fifth's 700 block and the one residential screen. A slot at about 4 pm, and more than one home-block screen, would let the script see it (A2 below does both).

The two screens see so few people that this is noisy: one kid seen in one sample is 2 points of share. The same two screens computed from the plans (no rendering, the same slots, so it can be run for any day) agree with the live count within a few sightings, and are used for Christmas week below.

**A2. People in view, computed from the plans** (`/tmp/r23/wb/tools/expect.js`: every walker placed on the path RT would walk, by the clock; stayers at their spot; the census's 12 x 9-cell desktop screen). Standard days: the census's 15 slots. Christmas week: Wed Dec 23 (break), Thu Dec 24 (the Eve), Sat Dec 26, at 7:30, 10:30, 12, 1:30, 3:15, 4:30, 5:30, 7:15 and 10:30 pm.

| Screens | before: sightings, kids, retirees | after |
|---|---|---|
| The census's two screens, Dec 16/19/20 | 13.2, 8%, 38% | 12.4, 8%, 34% |
| 37 home-block screens (every 15th home in town), Dec 16/19/20 | 5.6, 4%, 43% | **10.4, 19%, 27%** |
| 8 more screens along Fifth, Lincoln to Superior, Dec 16/19/20 | 35.0, 12%, 37% | 34.6, 17%, 31% |
| The census's two screens, Christmas week | 21.4, 7%, 49% | 19.8, 15%, 36% |
| 37 home-block screens, Christmas week | 6.6, 9%, 39% | 9.8, 12%, 29% |
| 8 screens along Fifth, Christmas week | 74.8, 8%, 39% | 60.4, 14%, 31% |

**B. The whole town:** person-minutes on foot out of doors, 6 am to 10 pm (townies and visitors walking; stayers, who are the same before and after except kids' hours, are left out):

| Day | before: person-minutes, kids, retirees | after |
|---|---|---|
| Weekday (Wed Dec 16, school) | 18,381, 8%, 37% | 18,534, **13%, 27%** |
| Saturday Dec 19 | 22,990, 14%, 30% | 26,645, 21%, 26% |
| Sunday Dec 20 | 8,708, 12%, 25% | 11,572, 13%, 23% |
| Break day (Wed Dec 23) | 17,325, 9%, 39% | 17,641, 21%, 27% |
| Christmas Eve (Thu Dec 24) | 18,119, 9%, 41% | 15,600, 21%, 33% |
| Saturday Dec 26 | 21,538, 11%, 32% | 25,416, 19%, 26% |

- **Minutes out a weekday** (door to door, the script's own table): grown-ups 64 to 71 (the target is 60 to 75), retirees 66 to 51, visitors 24 to 33; kids 154 to 163 (school included). Saturday grown-ups 70 to 79.
- **The supper bump** (outings starting each hour, weekday): 5 pm 40 to 101, 6 pm 39 to 80: 8% of the day's outings to 14% (the ATUS shopping-and-eating shape has 15% at 5 to 7 pm). Noon stays the larger peak (117 to 109 outings).
- **Christmas Eve by the hour** (walking person-minutes): 3 pm 1,127 to 774, 4 pm 582 to 444, 6 pm 730 to 139, 7 pm 430 to 4 (the shops shut; before, the Eve was an ordinary break day), with the church walks at 3:40, 5, 6:45, 8, 9:45 and 11:15 pm.
- **Kids are out after school, home by the end of dusk.** Weekday kids on foot by hour (person-minutes): 3 pm 371 to 860, 4 pm 688 to 1,184, 5 pm 133 to 140; none after 5.

Files: `/tmp/r23/wb/census_before.md`, `live_after_std.md`, `live_final_std.md` (A); `exp_before_*.md`, `exp_after_*.md` (A2); `b_before_std.md`, `b_before_xmas.md`, `b_final_std.md`, `b_final_xmas.md` (B).

**C. The judges' census** (`/tmp/r23/judges/scripts/census.js`: townies out walking, `RT.walkNow`, every half hour 7 am to 10 pm), run again after the fixes below, port 8795. Kids / retirees among walkers:

| | Wed Dec 16 | Sat Dec 19 | Wed Dec 23 (break) | Thu Dec 24 (the Eve) | Fri Dec 25 |
|---|---|---|---|---|---|
| Public game | 5% / 45% | 11% / 34% | 7% / 46% | 8% / 42% | 7% / 40% |
| This draft, as judged | 13% / 32% | 22% / 26% | 21% / 32% | 23% / 33% | 49% / 25% |
| **This draft, after the fixes** | 13% / 32% | 22% / 26% | 21% / 32% | 22% / 33% | **20% / 31%** |

Christmas Day walkers (slot-sightings over the day) went from 245 to 343 (the public game has 379, as an ordinary weekday with the shops open). The other days barely move (the Eve's arrivals now run to 5 pm, and houses on major roads, with no side-street curb, have none). Files: `/tmp/r23/wb-final/census_final.txt`, `census_public.txt`.

## Fixed after judging

What the judges asked for (`/tmp/r23/judges.md`, must-fix 1 to 4 and the fold-in), and what was done:
1. **Arrivals now come by car** (must-fix 1). The car eases in to the curb in front of the house, they get out and walk up with the bag, and it **stays** at the curb into the evening; the wrong reason in §4 (the parking ban) is corrected: the ban is 2:30 to 7 am, so afternoon and evening parking is legal. The car leaves between 11:30 pm and midnight. The curb-finding and car drawing are **folded in from the other World draft** (r23-world-a's `curbOf` and `drawCar`, with its ease-in; headlights while it moves after dark, as the game's own traffic has them). On the Eve, arrivals now run 10 am to 5 pm (was to 2:30), so some come in at dusk.
2. **The arriving grown-up's name** is now "Home from Away" (was "Neighbor"); a kid arriving with them is still "Kid". After about 4:20 pm the grown-up has a dusk line (the eave lights seen from the corner).
3. **Christmas Day is 20% kids among walkers** (was 49%), by the judges' own census: the yard and a friend's house at half the day-off odds, the hill at 20% instead of 40%, and more grown-ups out, on **the walk round the block after dinner** (40% of households not visiting, 2 to 4 pm, 15 to 30 minutes, some kids along).
4. **Civil twilight at about 4:55 pm is marked unverified** (§1, §7, §8 and the knob's comment in the code); no web this round.
5. **Lights on the eaves, folded in from the other World draft** (r23-world-a's `drawEaves`): about one house in three, December to Twelfth Night, dusk to bedtime (1 am on the Eve), drawn under the 1994 rules (§4). The house pick is hashed twice, so a block doesn't come out all lit (34% of houses town-wide).
- Not done: must-fix 5 (a 4 pm slot and a second home-block screen in `unwritten-drafts/tools/census.js`) is outside this checkout's draft files and wasn't in this pass. No drift door (optional this round).

**Tested after the fixes** (Node Playwright, port 8795, timezone America/Chicago): 0 page errors and 0 console errors at 1280x800 and at 390x844 (touch) with `?draft=r23-world-b` on 2026-12-24 at 16.8 and 19 and on 2026-12-25 at 14, and the same without the flag (the draft's file isn't requested then). A save made without the flag continues to the same cell with the flag, and the save is unchanged by the draft. Screenshots: `/tmp/r23/wb-final/eve-arrival-car-eaves_1280.png`, `_390.png` (the Eve at 4:59 pm: the car at the curb, the grown-up walking up with the gift bag, eave lights on two houses).

## 6. What they say (all stand-ins)

Each is the person's own line, under a plain name for who they are (Kid, Teen, Neighbor; a grown-up arriving home from away is "Home from Away"). The game's usual first line is left off for these walks: a walker away from home borrows it from whoever usually stands at the nearest spot (a dog walker's, an angler's), and "Sniffing every post, as usual" from someone on the way to church didn't fit. A dog walker's dog stays home for church, the library, a plate, supper, the shops and arriving home (still out for the steps and the yard).

| Who, when | Line |
|---|---|
| A kid in the yard after school | I have to come in when the streetlights come on. They come on super early now. Like, before supper. |
| A kid in the yard on a day off | We're making a fort. It has two rooms. One's for my sister if she's nice. / No school till next year. That's a joke. It's like a week and a half. |
| A teen in the yard | I'm supposed to be watching my brother. I am watching him. He's eating snow. |
| A kid on the hill | You walk up the side with the railing. The middle part is all ice now. That's the fast part. |
| A teen on the hill | The lights stay on till eight-thirty. I have to be home way before that, though. |
| A kid / a teen on the way to the hill | Everybody's at the hill. My mom said go now, while it's light. / I'm taking him sledding so my mom can wrap stuff. I'm not supposed to know that. |
| A kid / a teen on the way home | My boots are full of snow. Both of them. It was worth it. / He went down the steep side once. Don't tell our mom. |
| A kid / a teen on the long way home from school | We go home the long way. It's not longer. It just takes longer. / I walk her to her corner, then I walk back to mine. It's on the way. Sort of. |
| A kid / a teen on Fifth on a day off (or after school) | I have eleven dollars. I'm getting something for everybody. It's going to be small stuff. / We're just walking around. There's nothing to do. It's kind of the best part of break. |
| Out front: a retiree / anyone else | Mail comes about one. I'm out here at a quarter to. It gets me out of the house. / I do the steps before the kids get home. Somebody always runs up them. |
| A kid / a teen off to a friend's | I'm going to my friend's. His mom makes the hot chocolate with the little marshmallows. / Going over to a friend's. We're not doing anything. That's the plan. |
| The library, a kid going / coming home | I can get six books. I already know four of them. / I'm not allowed to start one till we get home. I already started one. |
| The library, the grown-up going / coming home | Every break we come. I don't pick. I just carry. / Six books. They'll be read by Saturday, and then we come back. |
| A plate across to another house (a retiree / anyone else) | She can't do the steps when it's icy. So the cookies go to her. / Same plate every year. It goes over with cookies and comes back with something else on it. |
| The supper walk, going (Friday / other days) | Friday's pizza. Nobody remembers deciding that. It's just Friday. / Picking up supper. Somebody had a long day, and it wasn't me, so I'm the one walking. |
| The supper walk, coming home | It's still hot. If I walk fast it stays hot. |
| Supper in a booth | We eat out on the nights neither of us can face the dishes. It's more nights in December. |
| Christmas Eve morning, the last errand | Last thing on the list. It's tape. Every year it's tape. |
| Christmas Eve, home from work at three | We closed at three. Everybody who forgot something came in at five to. |
| Arriving home (a grown-up before / after about 4:20 pm; a kid) | Four hours up 45 after work. The porch light was on in the middle of the afternoon. / Four hours up 45. You could see the lights on the eaves from the corner. That's how you know you're home. / We're here! I saw the window from the car. Grandma put the candles in. |
| Christmas Eve, walking to church: a kid / a teen | We have to sit still the whole time. Then we can open one present. Just one. / We sit in the same spot every year. I could find it with my eyes closed. |
| ...a grown-up, 4 pm / later | The four o'clock is the loud one. Little kids, a lot of coughing. We like that one. / We walk to the late one. You come out and the whole town is dark except the windows. |
| Walking home from church: a kid / a grown-up | I didn't fall asleep. I almost did. That doesn't count. / Same walk home every year. Somebody always says the stars look closer. Usually me. |
| Christmas morning, to church: a kid / a grown-up | I got a sled. I can't use it till after church. / Christmas morning service. Half the coats in there are new. |
| ...coming home, a kid | Now I can use my sled. |
| Christmas Day, the walk after dinner: a kid going / coming back | We have to go around the block. Everybody has to. Even Grandpa. / My cheeks are frozen. Now I can have pie. |
| ...a teen | They make us walk after dinner. I don't mind. Don't tell them. |
| ...a grown-up going / coming back | Dinner at one, and by three somebody says let's walk it off. Nobody wants to. Everybody goes. / Once around and the house smells like the turkey all over again when you come in. |
| Christmas Day, walking to another house: a kid / a grown-up | We're going to my cousins'. They got the same sled as me. / The dishes are already done. We do them before we go so we can stay longer. |

## 7. Sources

- **claude/town-day-data.md** (Dec 20): Antigo's age mix (Wisconsin DOA 2024; ACS 2019-23), the census targets (section 4, item 5), the ATUS 2025 hour-by-hour rows (eating peaks at noon and 6 pm; shopping falls after 6 and is nearly gone by 9), commuting (5 to 7% walk), the winter factor (dark by about 4:20 pm), and its list of what isn't known (school, church and shift times).
- **r19-world-a** (public): routine types, shifts, the school calendar, Sunday church; its numbers stand except the winter knobs named above.
- **r18-story-b**: the hill at Railway Activity Park (its place from the 2017 county lidar in the game's terrain, the gentle and steep sides, lit dusk to 8:30 pm from the Chamber's sledding page). This draft uses only the place and the hours; nothing of that story.
- **r21-world-a's .md**: Antigo's winter street-parking ban (2:30 to 7 am), why a car at the curb in the afternoon and evening is legal, and why the arrivals' cars leave the curb before midnight.
- **r23-world-a** (the other World draft this round): the curb-finding and car drawing (`curbOf`, `drawCar`) and the eave lights (`drawEaves`), folded in from the other World draft after judging, as the judges asked.
- **Civil twilight** about 4:55 pm in late December at 45° N (and sunset about 4:22): **unverified**, a standard almanac figure from memory, not looked up this round (no web access); check before merging.

## 8. Unverified (norms, not Antigo facts)

- **Civil twilight about 4:55 pm in late December** (the kids' "home by the end of dusk", `K.darkKid` 16.95): not looked up this round; check before merging.
- Christmas dinner in the early afternoon and the walk after it (2 to 4 pm): a norm, not an Antigo count.
- How long an arriving car stays at the curb (until about midnight): a guess inside the parking rule.
- Christmas Eve service times (4, 7 and 10 pm) and Christmas morning (9 and 10:30): each church's own page decides.
- Shops closing at 3 pm on Christmas Eve: each shop's own hours decide.
- The winter break (Dec 23 to Jan 1, r19-world-a's): the district calendar decides.
- The library's hours on break days and Christmas Eve.
- Who sleds where: the share of kids at the hill is a guess at a December afternoon, not a count.

## 9. Not built

- No door into the drift (optional this round).
- The weeknight on Third Avenue (r21-world-a) runs on Christmas Eve as on any Thursday; its cars still come home at the usual shift hours that night.
