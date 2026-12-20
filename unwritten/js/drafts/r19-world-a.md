# r19-world-a (round 19 draft): the living town, who is out, where, and when, as lived from inside

Hidden draft. Flag: `/unwritten/?draft=r19-world-a`. Code: `unwritten/js/drafts/r19-world-a.js`. Registered in `js/drafts/loader.js`.

- **Calibrates, doesn't rebuild.** Nothing in `js/core/tfroutine.js` is edited. Under the flag the draft hands RT its own day plans and stayer windows through the caches RT already reads (`n._pd/_pl`, `n._sd/_sw` get getters), so RT's walking, pathing, sidewalks-first costs, giving way, talk context and the census's `RT.plan` all run unchanged. The knobs are in `RT.P` (changed: `out`, `stay`, `bmin`) and the new `RT.P.r19`.
- **No image file is added or changed. No save data and no localStorage key** (tested: the keys are `unwritten2_save` and `unwritten2_sky`, with and without the flag).
- **Without the flag the file is never requested** (tested at 1280 and 390).
- **Every new line is a stand-in**, marked `(Stand-in.)` in the code and listed below. Everyone is invented and unnamed. Schools are named only as the doors kids walk to and from; the "where you are" lines and town talk are the game's own.
- **Coexists with the two public drafts** (r12-world-inner, r16-story-shadow): both load with the flag, no errors.

## How to reach it
Open a URL tail, NEW GAME (or CONTINUE), then walk or use MAP to the place. `&hour=` (0-24, also moves the sun), `&day=` (sun..sat: the most recent such day) or `&date=YYYY-MM-DD` set the town's clock for the townsfolk only (shop hours and other systems keep the real clock). Without them the town runs on real Antigo time, as in the public game.

| Try | URL tail | Where |
|---|---|---|
| Dismissal: a grandparent waits across Graham Avenue from the door, the kid comes out and crosses, they walk home together | `&date=2026-12-16&hour=15.2` | North Elementary, 506 Graham: stand at about 864, 782 (the pair wait at 865, 780, clear of the school's name label at 1280); also Saint John Grade School |
| The same minute every morning: a retiree and the dog | `&date=2026-12-16&hour=7.6` | Arctic Street (about 839, 793) |
| Morning walks round the block (7:00-8:45), kids walking to school | `&date=2026-12-16&hour=7.5` or `&date=2026-12-19&hour=7.5` | 6th Avenue block south of Fifth (726, 994) |
| Summer: lunch and an evening stroll on Fifth until about 8:30 | `&date=2026-07-15&hour=12` / `&hour=19` | Fifth at the Fig corner (757, 958) |
| Cars by the hour; windows dark at 10 on a work night | `&date=2026-12-16&hour=7.5` / `&hour=22.5` (and `&date=2026-12-18&hour=22.5`, a Friday, still lit) | anywhere with houses and a road |
| Weekday noon: the lunch peak on Fifth (retirees, people at home, day-shift neighbours out to eat) | `&day=wed&hour=12` | Fifth at the Fig corner (757, 958) |
| Saturday's plateau, mid-morning to mid-afternoon; quiet by 5 pm (dark) | `&day=sat&hour=13` / `&hour=17` | Fifth |
| Sunday: church walks, then a late-morning brunch bump | `&day=sun&hour=9.2` / `&hour=11.5` | near any church; Fifth |
| Night: downtown almost empty, no kids out | `&day=wed&hour=21` | Fifth |

## 0. The judges' changes (round 19, after the win)
1. **No quote marks.** The seven stand-in lines no longer show wrapped in literal `"` marks; they read like every other townsfolk line.
2. **The school-door pair's "where you are"** is now the street or the corner ("Graham Avenue. I know every crack in this sidewalk."), never "We're in North Elementary School": while one of the pair is on the walk to or from the school, the game's "in a park or school" line is skipped for them (the game's own street and corner lines are used; no new text).
3. **Morning walkers on the residential blocks.** A walk round the block at the same minute every morning (7:00 to 8:45, set by the person, not the day) for 6 retirees in 10 (about 54% walk on a given morning), half the grown-ups at home (about 43% a morning) and 3 in 10 of the shop and second-shift workers who start late: 15 to 30 minutes, to a door 6 to 20 cells away and back, with most of the stopping on the sidewalk in front of home (the dog, a word with a neighbour), the rest along the way. Near their home doors in that window, RT's scan counts as fresh, the same treatment as the school doors at dismissal, so a neighbour who steps out a moment before you look is seen. (The cost: someone can appear a step from their own door while you watch.)
4. **Weekday noon on Fifth about 2 per screen** (the lunch peak). Downtown neighbours' lunch strolls (retirees 7 in 10, people at home 6 in 10 of their strolls fall at lunch, 45 to 90 minutes), day-shift workers who live near downtown step out to eat (half of them, 20 to 35 minutes), a quarter of visitors' errands are lunch, and a stroll's next stop is on Fifth three times in four when one is in reach (Fifth is the street people walk). Saturday gets a lunch bump too.
5. **Summer (June to August).** No school from June 10 (a norm; the district calendar decides). Kids and teens out over the long afternoons (10 am to about 6, home by 8 or 9). Strolls 60 to 150 minutes, as in the public game. Grown-ups near downtown take an evening stroll down Fifth (45% of them, 6 to about 8:30), retirees too (about 1 in 4, home by 8:45). The downtown evening stayers come out from 6, not 7. A quarter more people standing out of doors. More visitors, later.
6. **Folded in from the rival draft r19-world-b** (its idea and much of its code, adapted to this draft's calendar; credit to r19-world-b's creator):
   - **Cars by the hour** (its `carsWanted`, as a cap on the game's `carSpawn`): weekdays 12 at the morning commute and the 3-5:45 shift change, 7 mid-morning, 10 over lunch, 8 at 5:45-7, 4 in the evening (6 in summer), 5 from 10 to 11:15 pm (the second shift home), 2 late, 1 at 3 am. Saturday and Sunday lighter.
   - **House windows go dark at 10 on work nights** (Sunday to Thursday; the game's own dimming starts at 11 pm), and stay dimmed until 6 on weekend mornings (5 on weekdays). The preview clock (`&hour`) moves `SKY.hour` too.
   - **Hospital and second-shift workers.** Shift types are now: plant 6 to 2:30 (25%), hospital 7 to 7, three days in seven, any day of the week (10%), second shift 2:30 to 11 pm (10%), care 7 to 3:30 (10%), day jobs 7:30 to 4:30 (25%), shops 9:30 to 6 (20%). The second shift does its errands in the morning; the hospital people one in seven stop for supper on the way home; nobody runs errands during their shift (most drive, unseen).
   - Its **summer school calendar** (out from June 10 through August).
7. **The pair stand a step south.** The grandparent now waits across Graham Avenue from the door, on the sidewalk on the way home (865, 780). The kid comes out, crosses, and they set off together. Stand at about 864, 782: at 1280 the pair are in frame and the "North Elementary" label is out of it; at 390 the door, the label and the pair are all in frame, the label well above their heads.

## 1. What changes (under the flag only)
**Who** (a routine type per person, by how they look, `tfLook(n).age`, not by their old flavour; town-day-data.md section 4.3):
- **Retirees:** the elders, 228 of 715 grown-up townies (32%: "about one adult in three").
- **Workers:** 70% of the other grown-ups (county labour participation is 57.9% of everyone 16+), by seed. Shift types (industry norms, unverified): see section 0, item 6. Most drive (unseen); **one in twenty walks to work**, to the same door every day.
- **Grown-ups at home:** the rest.
- **Kids and teens:** school on school days. Teen-looking people no longer run as grown-ups (the survey found 56 such school-hours outings).

**When** (weekday, Saturday, Sunday, and a winter factor for December to February):
- **School days:** kids walk to the nearest elementary school (West, North, East, Saint John Grade School, Peace Lutheran School) if it's within about 480 m, teens to the Middle or High School within about 640 m; farther, a bus or a car, unseen. **Bell times are industry norms, unverified:** elementary 7:55 to 3:10, middle and high 7:45 to 3:15. **Winter break, Dec 23 to Jan 1, is also a norm;** the district calendar decides. After school, a short outing for a quarter of kids, home by dark (4:45; teens 5:30).
- **The school door:** a kid with a retired or at-home grown-up in the same home is met at the school on 9 school days in 10. The grown-up walks over and waits on the sidewalk (never in the street): across the street from the door when the way home crosses one right outside, else a step or two from the door. They walk home together. For the minutes after each bell, near a school door, RT's scan counts as fresh, so kids coming out are seen.
- **Retirees, weekdays:** errands mostly 9 to 11:30 am, a lunch bump, home by dark. 60% have **a walk at the same minute every morning** (between 7:00 and 8:40, set by their seed, not the day), round the block and home (section 0, item 3).
- **Workers:** an errand on the way home for about half (shift end plus up to an hour); downtown neighbours stroll Fifth after work.
- **Saturday:** errands mid-morning to mid-afternoon (9:30 to 3:30), a lunch bump; kids 10 to 3; supper strolls for a few.
- **Sunday:** church for some (retirees 45%, grown-ups 30%, kids 25%, teens 20%), always the same service (7:45, 9:15 or 10:15: **norms, unverified;** each church's own page decides), about an hour inside. A brunch bump 11 to 12:30. Little shopping.
- **Strolls on Fifth** (downtown neighbours): fewer and shorter in winter (35 to 80 minutes, was 60 to 150), with a lunch bump on weekdays.
- **Stayers out of doors (winter):** 70% as many stand out. **Dog walkers keep the same slot and minute every day** (retirees in the morning, 7:00 to 8:45; others 7, 7:30, 8, 11:45, 2:30 or 3:15), shorter walks, in any weather. Joggers at 6, 6:30, noon, 3:15 or 4. Old-timers 9:30 to 3:30. School-age stayers are at school on school days and home by dark. The **downtown evening stayers are grown-ups only and go home at 9:30** (was 11:30 pm, kids among them).

## 2. The inner side: the same day as lived
A handful of small moments. Each keeps the game's own first line (hello, and where you are; for the school-door pair, the street, since they stand outside) and then gives one line of that person's own day, with no quote marks, like every other townsfolk line. Nothing is counted or kept.
- **The dog at the same minute.** A retired dog walker, in the morning, gives the minute of the walk ("7:35, every morning") and a memory corrected without shaming the love: two people used to walk him. "I always said it was too early for a dog. He's at the door by 7:30 anyway. So I was the one who was wrong."
- **Who waits for whom.** The grown-up on the sidewalk at the school door says when they let out, and that the early minutes are "the part that's mine". Walking home, they hear the whole day. The kid says somebody's always waiting, "Mine's always first."
- **The one in twenty who walks to work**, before 10 am.
- **The same pew,** on the Sunday church walk.
- **The same stops in the same order,** a retiree's first errand of the morning with two or more stops.

## 3. Measured before and after
**December, live census** (`/tmp/r19/census.js`, full run: each slot the mean of 5 samples at -10/-5/0/+5/+10 minutes from a fresh view, desktop 1280, a 12x9-cell screen; output `/tmp/r19/census_world_a_final.md`). F = Fifth at the Fig corner (757, 958), N = the 6th Avenue residential block (726, 994). "Public" is the public game's full run (`/tmp/r19/census_full.md`); "round-19 draft" is the judges' run of this draft before these changes (one sample per slot).

| Slot | public F / N | round-19 draft F / N | **now F / N** |
|---|---|---|---|
| Wed 6:00 | 0 / 0 | 0 / 0 | 0 / 0 |
| Wed 7:30 | 0.4 / 0 | 0 / 0 | **0.4 / 0.4** |
| Wed 12:00 | 2.2 / 0.2 | 2 / 0 | **2.0 / 0.2** |
| Wed 3:15 pm | 0.8 / 0 | 0 / 0 | 0.4 / 0 |
| Wed 5 pm | 0.8 / 0 | 0 / 0 | 0.8 / 0 |
| Wed 9 pm | 0.8 / 0.2 | 0 / 0 | 0 / 0 |
| Wed 3 am | 0 / 0 | 0 / 0 | 0 / 0 |
| Sat 6:00 | 0 / 0 | 0 / 0 | 0 / 0 |
| Sat 7:30 | 0 / 0 | 0 / 0 | **0.4 / 1.2** |
| Sat 12:00 | 1.8 / 0 | 2 / 0 | **2.0 / 0** |
| Sat 3:15 pm | 1.8 / 0 | 4 / 0 | 2.0 / 0.2 |
| Sat 5 pm (dark) | 2.4 / 0 | 0 / 0 | 0 / 0 |
| Sat 9 pm | 0.6 / 0 | 0 / 0 | 0 / 0 |
| Sat 3 am | 0 / 0 | 0 / 0 | 0 / 0 |
| Sun 9:30 | 0 / 0 | 0 / 0 | 0 / 0 |

No one standing in the road (0) and no outfit twice on one screen (0) at any slot; no page errors.

**July, live** (the same method, `/tmp/r19/wa/live2.js`: 5 samples per slot, fresh view, 1280; the census itself measures only December). Fifth unless marked:

| Slot | public | **now** |
|---|---|---|
| Weekday noon (Tue 14, Wed 15, Thu 16 Jul) | 1.6, 1.8, 1.0 (mean 1.5) | 2.2, 1.6, 2.4 (mean 2.1) |
| Weekday 7 pm (Wed 15, Thu 16) | 0.4, 0.8 | 1.2, 1.8 |
| Saturday noon (11, 18, 25 Jul) | 2.6, 2.0, 2.0 (mean 2.2) | 4.2, 2.2, 1.8 (mean 2.7) |
| Saturday 7 pm (18 Jul) | 0.6 | 3.6 |
| Weekday 7:30 am, 6th Ave block | 0 | 0.6 |

**Minutes out per townie per day** (door to door, census part B, December). Public → now:

| | Wed | Sat | Sun |
|---|---|---|---|
| grown-ups | 92 → 64 | 118 → 70 | 134 → 36 |
| retirees | 100 → 66 | 116 → 71 | 129 → 36 |
| kids and teens | 75 → 154 (the school day counts door to door) | 91 → 41 | 98 → 14 |
| visitors | 117 → 24 | 169 → 32 | 165 → 11 |

- **What it fixes:**
  - Weekday noon on Fifth is back to about 2 (the lunch peak), on Saturday too.
  - The 6th Avenue block has people in the morning: neighbours walking round the block (0.4 on a Wednesday, 1.2 on a Saturday, against 0 in the public game and the earlier draft).
  - July is no emptier than the public game at noon, and Fifth has people at 7 pm in July (1.2 to 3.6, against 0.4 to 0.8).
  - Sunday is still the quietest day, Saturday has no peak after dark, and no kids are out after dark.
- **What it doesn't:**
  - The residential block is still empty most of the day: people there are indoors, at work, or downtown. A morning walk is 15 to 30 minutes; the screen catches a couple of them at most.
  - The 3:15 bump shows at the school doors, not on the census's two screens.
  - A neighbour can appear a step from their own door while you watch, in the morning walk window (the "fresh" treatment).
  - Single slots are noisy (one 5-sample mean): read a run of slots, not one number.

**Cars and windows, checked by hand** (`/tmp/r19/wa/cars.js`, the preview clock): wanted cars at 7:30 Wed 12, 10 am 7, 10:30 pm 5, 3 am 1, Sunday noon 6; windows dimmed ("late") at 10:30 pm on Wednesday, not at 10:30 pm on Friday, still dimmed at 5:30 am on Saturday.

## 4. Tests (all passed, after these changes)
- **Errors:** 0 page or console errors with and without the flag, and with `&date=2026-12-16&hour=15.1`, at 1280x800 and 390x844, walking Fifth, the 6th Avenue block, North Elementary and the Fig corner, and talking to a townsperson (`/tmp/r19/wa/test91.js`). 0 errors in the census, the July runs, the school-door runs and the car/window run.
- **The file without the flag:** never requested; only loader.js, r12-world-inner.js, r16-story-shadow.js and public.js load.
- **Public drafts:** r12-world-inner and r16-story-shadow load beside r19-world-a.
- **Saves:** a save made without the flag (739, 959, walk mode) CONTINUEs to the same cell in walk mode without the flag, with it, and without it again. The only change to the save while playing is the game's own `seenCtl` (the controls hint), and it happens the same with and without the flag. Local storage keys: `unwritten2_save` and `unwritten2_sky` only.
- **The school door, both sizes** (`&date=2026-12-16&hour=15.2`, standing at 864, 782): the grandparent waits at 865, 780 across Graham Avenue (a sidewalk cell); the kid comes out at 3:10, crosses, and they walk home together. At 1280 the pair are in frame and the "North Elementary" label is out of frame; at 390 the door, the label and the pair are all in frame, the label well above them. Her lines: "Nice day for a walk. Graham Avenue. I know every crack in this sidewalk." then "They let out at 3:10. …", with no quote marks.

## Unverified (industry norms until confirmed)
- School bell times, the winter break and summer break dates, Sunday service times, plant, hospital and second-shift times, and the cars-by-the-hour targets.
- Which schools kids walk to: the nearest one of the right level, by straight walking distance; real attendance areas aren't modelled.
- The 70% working share of non-retired grown-ups.
- The one in twenty who walk to work go to a nearby business door as a stand-in workplace: nobody there is anyone real.

## Every stand-in line (all marked `(Stand-in.)` in the code; shown without quote marks)
No new lines this time: the folded-in work from r19-world-b is cars, windows and shift times, not text.
1. "{7:35}, every morning. We picked that hour years ago, when there were two of us walking him. I always said it was too early for a dog. He's at the door by {7:30} anyway. So I was the one who was wrong." (The times are the walker's own minute, and five minutes before it.)
2. "They let out at {3:10}. I'm here early every day. I don't need the extra minutes. They're the part that's mine."
3. "On the way home I hear the whole day, every bit of it. By supper it's down to 'fine.'"
4. "When the bell goes, there's always somebody out there waiting. Mine's always first. Even when it's cold."
5. "I could drive. It's a few blocks. This is the only part of the day nobody needs anything from me yet."
6. "Same pew every week. Nobody's name is on it. Everybody knows anyway."
7. "Same stops, same order, every week. Change it around and the whole day feels borrowed."

## Questions for Christian
1. School bell times and the winter break: are 7:55-3:10 (elementary) and 7:45-3:15 (middle and high) close? Which schools do kids really walk to?
2. Is the weekday noon on Fifth (about 2 people per screen) about right? Are the hospital (7 to 7) and second-shift (2:30 to 11) times right for Antigo?
3. The dog walker's line carries a quiet loss (two people used to walk him). Keep it, soften it, or give the minute some other reason?
