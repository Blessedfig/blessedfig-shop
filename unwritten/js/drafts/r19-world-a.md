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
| Dismissal: a grandparent waits on the sidewalk, the kid comes out, they walk home together | `&date=2026-12-16&hour=15.2` | North Elementary's door, 506 Graham (about 864, 779); also Saint John Grade School |
| The same minute every morning: a retiree and the dog | `&date=2026-12-16&hour=7.6` | Arctic Street (about 839, 793) |
| Kids walking to school, morning walks in the neighbourhoods | `&day=wed&hour=7.6` | 6th Avenue block south of Fifth (726, 994) |
| Weekday noon: the lunch bump on Fifth, mostly retirees | `&day=wed&hour=12` | Fifth at the Fig corner (757, 958) |
| Saturday's plateau, mid-morning to mid-afternoon; quiet by 5 pm (dark) | `&day=sat&hour=13` / `&hour=17` | Fifth |
| Sunday: church walks, then a late-morning brunch bump | `&day=sun&hour=9.2` / `&hour=11.5` | near any church; Fifth |
| Night: downtown almost empty, no kids out | `&day=wed&hour=21` | Fifth |

## 1. What changes (under the flag only)
**Who** (a routine type per person, by how they look, `tfLook(n).age`, not by their old flavour; town-day-data.md section 4.3):
- **Retirees:** the elders, 228 of 715 grown-up townies (32%: "about one adult in three").
- **Workers:** 70% of the other grown-ups (county labour participation is 57.9% of everyone 16+), by seed. Shift types (industry norms, unverified): plants about 6 to 2:30, hospital and care 7 to 3:30, day jobs 7:30 to 4:30, shops 9:30 to 6. Most drive (unseen); **one in twenty walks to work**, to the same door every day.
- **Grown-ups at home:** the rest.
- **Kids and teens:** school on school days. Teen-looking people no longer run as grown-ups (the survey found 56 such school-hours outings).

**When** (weekday, Saturday, Sunday, and a winter factor for December to February):
- **School days:** kids walk to the nearest elementary school (West, North, East, Saint John Grade School, Peace Lutheran School) if it's within about 480 m, teens to the Middle or High School within about 640 m; farther, a bus or a car, unseen. **Bell times are industry norms, unverified:** elementary 7:55 to 3:10, middle and high 7:45 to 3:15. **Winter break, Dec 23 to Jan 1, is also a norm;** the district calendar decides. After school, a short outing for a quarter of kids, home by dark (4:45; teens 5:30).
- **The school door:** a kid with a retired or at-home grown-up in the same home is met at the door on 9 school days in 10. The grown-up walks over, waits on the sidewalk a step or two from the door (never in the street), and they walk home together. For the minutes after each bell, near a school door, RT's scan counts as fresh, so kids coming out are seen.
- **Retirees, weekdays:** errands mostly 9 to 11:30 am, a lunch bump, home by dark. 35% have **a walk at the same minute every morning** (between 7:00 and 8:40, set by their seed, not the day), out to a nearby door and home.
- **Workers:** an errand on the way home for about half (shift end plus up to an hour); downtown neighbours stroll Fifth after work.
- **Saturday:** errands mid-morning to mid-afternoon (9:30 to 3:30), a lunch bump; kids 10 to 3; supper strolls for a few.
- **Sunday:** church for some (retirees 45%, grown-ups 30%, kids 25%, teens 20%), always the same service (7:45, 9:15 or 10:15: **norms, unverified;** each church's own page decides), about an hour inside. A brunch bump 11 to 12:30. Little shopping.
- **Strolls on Fifth** (downtown neighbours): fewer and shorter in winter (35 to 80 minutes, was 60 to 150), with a lunch bump on weekdays.
- **Stayers out of doors (winter):** 70% as many stand out. **Dog walkers keep the same slot and minute every day** (retirees in the morning, 7:00 to 8:45; others 7, 7:30, 8, 11:45, 2:30 or 3:15), shorter walks, in any weather. Joggers at 6, 6:30, noon, 3:15 or 4. Old-timers 9:30 to 3:30. School-age stayers are at school on school days and home by dark. The **downtown evening stayers are grown-ups only and go home at 9:30** (was 11:30 pm, kids among them).

## 2. The inner side: the same day as lived
A handful of small moments. Each keeps the game's own first line (hello, and where you are) and then gives one line of that person's own day. Nothing is counted or kept.
- **The dog at the same minute.** A retired dog walker, in the morning, gives the minute of the walk ("7:35, every morning") and a memory corrected without shaming the love: two people used to walk him. "I always said it was too early for a dog. He's at the door by 7:30 anyway. So I was the one who was wrong."
- **Who waits for whom.** The grown-up on the sidewalk at the school door says when they let out, and that the early minutes are "the part that's mine". Walking home, they hear the whole day. The kid says somebody's always waiting, "Mine's always first."
- **The one in twenty who walks to work**, before 10 am.
- **The same pew,** on the Sunday church walk.
- **The same stops in the same order,** a retiree's first errand of the morning with two or more stops.

## 3. Measured before and after (December; /tmp/r19/census.js, `--quick`, desktop 1280)
**Live census** (people drawn on a 12x9 screen; one sample per slot, so single counts are noisy). F = Fifth at the Fig corner, N = 6th Avenue block.

| Slot | before F / N | after F / N |
|---|---|---|
| Wed 6:00 | 0 / 0 | 0 / 0 |
| Wed 7:30 | 0 / 0 | 0 / 0 |
| Wed 12:00 | 4 / 0 | 2 / 0 |
| Wed 3:15 pm | 0 / 0 | 0 / 0 |
| Wed 5 pm | 2 / 0 | 0 / 0 |
| Wed 9 pm | 1 / 0 | 0 / 0 |
| Wed 3 am | 0 / 0 | 0 / 0 |
| Sat 6:00 / 7:30 | 0 / 0 | 0 / 0 |
| Sat 12:00 | 3 / 0 | 2 / 0 |
| Sat 3:15 pm | 2 / 0 | 4 / 0 |
| Sat 5 pm | 3 / 0 | 0 / 0 |
| Sat 9 pm | 2 / 0 | 0 / 0 |
| Sat 3 am | 0 / 0 | 0 / 0 |
| Sun 9:30 | 0 / 0 | 0 / 0 |

**Expected people on screen** (from every townie's plan and every stayer's window, averaged over 13 times from 30 minutes before to 30 after each slot; the steadier measure; `/tmp/r19/wa/q5.js`). Fifth / 6th Ave block:

| Slot | before | after |
|---|---|---|
| Wed 7:30 | 0.85 / 0.08 | 0 / 0.31 |
| Wed noon | 2.62 / 0 | 1.54 / 0.08 |
| Wed 3:15 pm | 1.46 / 0 | 1.00 / 0 |
| Wed 5 pm | 0.62 / 0 | 0.92 / 0 |
| Wed 9 pm | 0.46 / 0 | 0 / 0 |
| Sat 7:30 | 0 / 0 | 0 / 0.23 |
| Sat noon | 2.85 / 0 | 1.77 / 0 |
| Sat 3:15 pm | 4.31 / 0.08 | 2.23 / 0.08 |
| Sat 5 pm | 4.00 / 0.15 | 0.08 / 0 |
| Sat 9 pm | 0.69 / 0 | 0 / 0 |
| Sun 9:30 | 0.23 / 0 | 0 / 0 |
| 6:00 and 3 am, all days | 0 | 0 |

**Minutes out per townie per day** (door to door, census part B). Before → after:

| | Wed | Sat | Sun |
|---|---|---|---|
| grown-ups | 92 → 59 (40 without the walk-to-work shifts) | 118 → 68 | 134 → 36 |
| retirees | 100 → 60 | 116 → 63 | 129 → 36 |
| kids and teens | 75 → 152 (10 without the school day itself) | 91 → 35 | 98 → 12 |
| visitors | 117 → 24 | 169 → 32 | 165 → 11 |

- **What it fixes:**
  - Sunday is now the quietest day, not the busiest.
  - Saturday peaks at midday and is quiet by 5 pm, after dark (it was busiest at 5 pm).
  - Grown-ups and retirees sit in the 60-75 minute winter target on weekdays and Saturdays.
  - No kids are out after dark.
  - The residential block has people in the morning (school walks, morning walks).
  - Dismissal shows at the school doors (tested: the pair below).
- **What it doesn't:**
  - The 3:15 bump shows at the school doors, not on the census's two screens: a walk home takes a minute or two at the game's pace.
  - Weekday noon on Fifth is lower than before (1.5 against 2.6): fewer people, which Christian asked for, but say if it now feels too empty.
  - Kids' "minutes out" include the school day, because the census counts door to door.

## 4. Tests (all passed)
- **Errors:** 0 page or console errors with and without the flag, and with `&date=2026-12-16&hour=15.1`, at 1280x800 and 390x844, walking Fifth, the 6th Avenue block, North Elementary and the Fig corner, and talking to a townsperson.
- **The file without the flag:** never requested; only loader.js, r12-world-inner.js, r16-story-shadow.js and public.js load.
- **Public drafts:** r12-world-inner and r16-story-shadow load beside r19-world-a.
- **Saves:** a save made without the flag (739, 959, walk mode, hidden tab) CONTINUEs to the same cell in walk mode without the flag, with it, and without it again. The save's bytes don't change while playing with the flag.
- **The school door, both sizes:** at 3:13 pm on Wed Dec 16 the grandparent and the kid are both in frame at the North Elementary door at 1280 and at 390, walking home together. Each says their own line.
- **The dog walker:** 7:35 at both sizes, in frame, with the line.
- **Census:** no one stands in the road (0), no outfit appears twice on a screen (0), no page errors.

## Unverified (industry norms until confirmed)
- School bell times, the winter break dates, Sunday service times, plant and hospital shift times.
- Which schools kids walk to: the nearest one of the right level, by straight walking distance; real attendance areas aren't modelled.
- The 70% working share of non-retired grown-ups.
- The one in twenty who walk to work go to a nearby business door as a stand-in workplace: nobody there is anyone real.

## Every stand-in line (all marked `(Stand-in.)` in the code)
1. "{7:35}, every morning. We picked that hour years ago, when there were two of us walking him. I always said it was too early for a dog. He's at the door by {7:30} anyway. So I was the one who was wrong." (The times are the walker's own minute, and five minutes before it.)
2. "They let out at {3:10}. I'm here early every day. I don't need the extra minutes. They're the part that's mine."
3. "On the way home I hear the whole day, every bit of it. By supper it's down to 'fine.'"
4. "When the bell goes, there's always somebody out there waiting. Mine's always first. Even when it's cold."
5. "I could drive. It's a few blocks. This is the only part of the day nobody needs anything from me yet."
6. "Same pew every week. Nobody's name is on it. Everybody knows anyway."
7. "Same stops, same order, every week. Change it around and the whole day feels borrowed."

## Questions for Christian
1. School bell times and the winter break: are 7:55-3:10 (elementary) and 7:45-3:15 (middle and high) close? Which schools do kids really walk to?
2. Is the weekday noon on Fifth (about 1.5 people per screen) now too quiet, or about right?
3. The dog walker's line carries a quiet loss (two people used to walk him). Keep it, soften it, or give the minute some other reason?
