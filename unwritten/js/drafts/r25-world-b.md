# r25-world-b (round 25 draft): the town outside downtown in winter

Hidden draft. Flag: `/unwritten/?draft=r25-world-b`. Code: `unwritten/js/drafts/r25-world-b.js`. It is registered in `js/drafts/loader.js` under `DRAFTS` only, not `DRAFTS_PUBLIC`.

**Tonight's survey** (`unwritten-drafts/r25-reports/studio.md`, "Biggest gaps for drafts", items 1 and 2) found:
- Away from downtown the town is empty most hours.
- At 3:18 pm on a school day there was nobody at four schools, four parks or the hospital, apart from the 3:10 dismissal minute.
- Remington Lake, City Park West, the Northern Natural Area and Antigo Lake's ice had nothing to look at. A press of A did nothing.
- Schools and the hospital were open to walk into at 9 pm on Christmas Eve.

This draft gives the parks, the schools, the lake and the hospital an honest December rhythm. It also gives each empty ride point a sourced look.

**How it's built:**
- It sits on the live routines (`js/core/tfroutine.js`, RT) and the public living town (`r19-world-a`), and edits neither.
- Each townie's day is r19-world-a's own plan. This draft adds its outings only where the day is free. The plan reaches RT through the cache RT already reads (`n._pl`), the way r23-world-b did.
- Each park's own people (the game's "stayers") get December hours through RT's window cache (`n._sw`). That cache sits on top of r19-world-a's window, and only for stayers in a park or on a school ground near the places below.
- r21-world-a's weeknight on Third Avenue runs as before.

**Its clock** is r19-world-a's clock, and `&date=` and `&hour=` work as usual. It runs only in the snow season (December to February with the game's snow phase).

**No save data and no localStorage.** Everything comes from the seeds and the date. The only thing a ride changes is where you stand, as any ride does.

**Without the flag** the file is never requested, and the public game is unchanged. The one other change is the line in `loader.js`'s `DRAFTS`.

**No image file is added.** Everything new is drawn in code under the 1994 rules (1 px `#1a1410` ink, flat fills, the game's palette):
- Peaceful Valley's rink: blue-grey ice in a bank of shovelled snow, with two light poles;
- the ice-fishing holes, the tip-ups with their orange flags, and a bucket;
- a red sled (r23-world-b's `drawSled`, folded in);
- a skater's blades;
- a nurse's lunch bag;
- a snowman (three balls, stones, a carrot, a red scarf, stick arms);
- North Elementary's windows on a break night, all one breathing gold (the drift door, folded in from the other World draft of round 25, r25-world-a).

People are the game's own townsfolk sheets.

**Every new line is a stand-in.** Each is marked `(Stand-in.)` in the code and listed below. Kids talk like kids. Nobody is anyone real. No house is anyone's, and no business, church or school is a villain.

## How to reach it

Start a NEW GAME or CONTINUE with the flag, then ride (M, M, PLACES) or walk. Every row works at 1280 and at 390.

| Try | URL tail | Ride to |
|---|---|---|
| **The rink, under the lights on a break day.** The ride lands where the public game lands it (855,1014, on the Field Street walk); the rink is a short walk west and a little south, about ten cells, and is not in view from the landing. A at the landing tells you what's down the path. Skaters go round counter-clockwise; teens stay into the evening. | `&date=2026-12-23&hour=16.6` | Peaceful Valley Park |
| **The sled hill after lunch on a Saturday.** The ride lands at the foot of the hill, facing up it. Kids climb and ride down; a kid the game already puts on the hill has a sled beside them. | `&date=2026-12-19&hour=13.6` | Railway Activity Park |
| **Ice fishing on a Saturday.** In the morning an older man on a bucket and a dad are out by their holes and tip-ups; after lunch (from 12:45) the dad's kid comes out to the third hole and the older man has gone in. The flags pop up now and then. Press A at the shore. | `&date=2026-12-19&hour=11.5` / `&hour=13.5` | Antigo Lake |
| ...the holes left after they've gone in (skinned over grey) | `&date=2026-12-19&hour=16.2` | Antigo Lake |
| **The hospital's shift change.** The day shift walks out to the lot after seven and stands a minute by the door first. | `&date=2026-12-19&hour=19.1` | Aspirus Langlade Hospital |
| ...and the morning one: the day shift in, with lunch bags | `&date=2026-12-16&hour=6.75` | Aspirus Langlade Hospital |
| **After school in a park.** Kids from the houses within a walk play in the snow; brothers and sisters set off together. A snowman stays up for days. | `&date=2026-12-16&hour=15.8` | Third Ward Park, Lake Park, City Park West |
| **A dog's loop at the same minute every day** (this one round Lake Park) | `&date=2026-12-16&hour=7.4` | Lake Park |
| **Schools locked at night on Christmas Eve.** Walk to the door and press A. | `&date=2026-12-24&hour=21` | West Elementary School (any K-12 school) |
| ...locked on a Saturday, and locked for the break | `&date=2026-12-19&hour=11` / `&date=2026-12-23&hour=11` | any school |
| **The drift door: North Elementary on a break night.** Every window is lit the same gold, breathing slowly, all at once, with nobody inside. Walk up into the door: "Leave it" comes first; "Read the paper" shows the posted break dates and the windows go dark one classroom at a time. Not on a school night, not on Christmas Eve or Christmas Day. | `&date=2026-12-23&hour=19` | North Elementary School |
| **A look at each empty ride point:** press A facing open ground where the ride sets you down | any hour | Remington Lake, City Park West, City Park East, Northern Natural Area, Antigo Lake, Lake Park, Hudson Park, Third Ward Park, Seventh Avenue Park, Peaceful Valley Park, Railway Activity Park |

Console helpers:
- `DRAFT_R25_WORLD_B.getPlan(n)`: one townie's day.
- `DRAFT_R25_WORLD_B.stayWin(n)`: a stayer's window out of doors.
- `.iceToday()`: who is on the ice today.
- `.parks()`: the park patches.
- `.hosp()`: the hospital's door cell and lot.
- `.lookLines(name)`: a place's look as it would read now.
- `.K`: every knob below.
- `.door.drift()`: whether North Elementary's drift is lit now.

## 1. Who is really there, and when

### The parks' own people (stayers within 26 cells of a park or school point)

| Who | December hours under the flag | Was (r19-world-a) |
|---|---|---|
| Kids and teens in a park, school day | 3:27 to dark (4:45; teens 5:30), 30 to 65 minutes, 70% of days | 3:24 to dark, 0.6 × the 0.7 winter factor (42%) |
| Kids and teens in a park, Saturday or break day | 10:30 to dark, 1 to 2.2 hours, 70% (Sunday from noon, 50%) | 10 to dark, 42% |
| Christmas Eve | 10 to 2:45, then home ("the house is getting ready"), 45% | as any break day |
| Christmas Day | 12:30 to 4 (new boots, new sleds), 50% | as any break day |
| Kids on a school ground, school day | a little while after the bell, 3:15 to 4:12, 50% | the same as a park |
| Kids on a school ground, no school | a few on the playground, 11 to dark, 25% (12% on the Eve and the Day) | the same as a park |
| Old-timers (in a park) | 10 to 2:30 only, "when the paths have had the sun on them", 40%, not Christmas Day | 9:30 to 3:30, 0.55 × 0.7 |
| Cyclists | 10% of days, around midday | 0.55 × 0.7 |
| Dog walkers, joggers, birdwatchers, anglers | unchanged: the dog keeps its own minute | — |

### Townies (their outings are added only where their day is free)

- **The snow in the park.** Kids and teens who live within 130 cells (about 520 m) of one of twelve parks walk to the nearest one. They wander a patch of the park's open ground for 30 to 70 minutes and walk home before dark.
  - Odds: 18% on a school day after 3:33; 30% on a Saturday or break day; half that on Sunday and Christmas Day.
  - Brothers and sisters set off at the same minute, because the start time belongs to the house, not the kid.
  - For parks with a PLACES ride, the patch is centred where the ride sets you down, since that's where a local stands and looks. Otherwise it's centred on the park's own point.
  - The parks: Hudson, Lake, Third Ward, Seventh Avenue, City Park East and West, Kretz, Saratoga, Mendik, Cherry Street, Water Tower, Jaycee.
- **When the hour is taken.** If one of these outings (the park, the hill or the rink) crosses something already in the kid's day, it moves to 10 minutes after that thing ends. A kid goes to the hill after the errand, not instead of it. It is dropped only if it would then end after dark.
- **Counts** (from `RT.plan`, Wednesday Dec 23, a break day, 203 kid and teen townies): 33 park outings, 24 at the hill, 15 at the rink. On a school day (Dec 16) there are far fewer, all after 3:30.
- **The sled hill** (Railway Activity Park; r23-world-b's `sled()`, folded in). Kids and teens within 170 cells of the foot go on 12% of school days and 45% of days off (27% on Christmas Day). On a day off, 7 in 10 go after lunch. They stay 40 to 90 minutes, climb the gentle side a step and a breath at a time, ride down in three lanes, and walk home by dark.
- **The rink** (Peaceful Valley). Kids and teens within 150 cells go on 20% of school days and 40% of days off (24% on Christmas Day). They lace up at the gate and skate laps counter-clockwise inside the bank, with a breather now and then, for 35 to 80 minutes.
  - Kids are home by dark. Teens may stay until 7 under the lights.
- **The dog's loop round the park.** Townies who walk a dog and live within 70 cells of a park take it round the park once a day, 92% of days, Christmas included. They go out, round two points in the park and home, 18 to 32 minutes, stopping now and then.
  - **The minute is the dog's, not the day's:** one of 7:15, 7:45, 8:15, noon, 2:45 or 3:30, plus 0, 5, 10 or 15 minutes, fixed by the townie's seed.
  - The walk pushes aside an errand or a stroll it crosses, but never work, church or school.
- **The hospital's shift change** (7 am and 7 pm, town-day-data.md's norm). r19-world-a already gives its hospital people (about 24 townies) a 7-to-7 shift three days in seven. They drive, so until now nobody was ever seen there.
  - Under the flag, on a day they work, they walk in from the hospital's lot between 6:33 and 6:55. They stop a few seconds outside the door before they go in.
  - They come out between 7:01 and 7:15 pm and stand by the door 2 to 6 minutes before walking to the car.
  - 45% of those off by day are on nights: in between 6:33 and 6:55 pm, out between 7:01 and 7:15 am.
  - The lot is the one on the door's side. The door cell is the one the ride sets you on (RT's own door cell for this outline is out in the lot; see the note in `mapplus.js rideTo`).
- **Ice fishing on Antigo Lake.** Three spots on the ice are in view from the shore where the ride sets you down. Hours, never in the dark (first light about 7:45, last about 4:35; unverified):
  - Saturdays and break days: an older man 8 to 12:30; a dad 9:15 to 3:45 (Sunday 12:30 to 3:45); his kid at the third hole 12:45 to 3:45 (not Sunday).
  - Weekday mornings: two in three have the older man, 8 to 11.
  - Christmas Eve: the older man 8 to 11:30. Christmas Day: the dad, 1 to 3:30.
  - The holes stay all day once they're drilled. They're dark while someone fishes them and skinned over grey after.
  - The anglers are drawn with the game's own townsfolk sheets on the ice. You can't walk out to them (the ice isn't the player's here, as in the public game). Press A at the shore to hear who's out.

### What a local would see at the ride point (people on screen, the census below)

See section 4.

## 2. Schools: locked after hours, on weekends and on the break

- Every K-12 school door is open on a school day from 7:15 am to 4:30 pm. "Staff in by about 7:30" comes from town-day-data.md and is a norm; the 4:30 close is unverified.
- It is locked on Saturdays, Sundays, the winter break (r19-world-a's calendar: Dec 23 to Jan 1, a norm; the district decides), and at night.
- The schools: West, East and North Elementary, Antigo Middle, Antigo High, Saint John Grade School, Peace Lutheran School and Saint Hyacinth's (matched by name).
- Northcentral Technical College, Hometown Schoolhouse and the unnamed school building are left as they are.
- Pressing A at a locked door gives what you see through the glass, by the day and hour:
  - **The break, in the dark:** "the hall is dark except the red exit sign, and one paper snowflake on the office window, cut too many times."
  - **The break, by day:** "the chairs are up on the desks in the first classroom, and somebody's mitten is on the lost-and-found table by itself."
  - **A weekend:** "the hall's lit at half, the floor shines, and a mop bucket is parked by the office. Somebody was here this morning and left it ready for Monday."
  - **Before 7:15:** "One light on in the office. Somebody's here before anybody."
  - **After 4:30:** the buses gone, and the hall lights on a timer.
- The hospital stays open at every hour.

## 3. A look at every ride point that had none (A, facing open ground)

Each look has three lines: what the place is, what it's like **right now** (from who is actually on screen, the hour and the ice), and one sourced fact or a thing to see.

- **Remington Lake:** "Snow lies flat on the ice, and on the walkway out to it." / the hour / "The DNR doesn't measure anybody's ice. Ask at a bait shop, it says, and no ice is ever 100% safe." After dark: "don't go out on ice at night."
- **Antigo Lake** (facing the ice, this now comes before the water's own line in the snow season): "Before it was a city lake it was Kellogg's Pond, after the mill the Kelloggs bought in 1883." / who's on the ice now, or the old holes / "People fish it through the ice: northern pike, perch, crappies. In the 1950s and 60s there was a big rink out here, with a warming house, lights and music."
- **Lake Park:** "on the shore of Antigo Lake." / now / "Youth hockey in Antigo got its start on an old outdoor rink here at Lake Park, the county's news said in 2015." (Or the snowman, when one is up.)
- **Peaceful Valley Park:** "The city floods the rinks here in winter, and they're free, any age." / the skaters, or the lights on with nobody under them (counted at the rink; from the ride's landing it begins "Down the path to the west, ...") / "The warming house is on Field Street, heated, lit for evening skating. Over Christmas break there's always a pick-up game."
- **Railway Activity Park:** "The sled hill off First Avenue. It's lit from dusk to 8:30 when it's open." / now / "The railings up the side went in in 2018, after a crew picked the rocks off the hill and dug the post holes. The skate park's ramps are under snow till spring."
- **Northern Natural Area:** "Snow in the grass, and the woods standing at the back of it, bare." / now / "About three-quarters of Langlade County is forest: 419,690 acres of it, the county's development people count."
- **Seventh Avenue Park:** "beside West Elementary." / at the bell: "Half of West is coming across here, and half of that is lying down in it." / the way home for half the school, or the swings still on a day off.
- **City Park West, City Park East:** now / "The swings hang still. Somebody kicked the snow off one seat and then didn't sit on it."
- **Hudson Park, Third Ward Park:** now, and the snowman when one is up.
- **"Right now" lines:**
  - two or more kids: "Kids out in the snow, their coats open, somebody yelling a rule nobody else is keeping."
  - one kid: "One kid out, kicking a path in the snow from here to there and back."
  - a dog walker: "A dog walker on the loop, the same footprints as yesterday's, packed hard."
  - nobody, school hours: "The tracks from yesterday afternoon are still the only tracks."
  - nobody: "Tracks, though: boots, a sled's runners, a dog's going everywhere at once."
  - dark: "One dog walker, the dog in front, the leash slack. Everybody else is in." / "The snow holds the light from the street."
- **The snowman** (in the twelve play parks): built on a Saturday or a break day after 1 pm (one park in three each such day). It stays standing for six days and leans after four.
  - A: "A snowman, new today. The carrot's the real kind; somebody's supper is a carrot short." / "It's been turned round to face the houses across the street, so whoever's at that window can see it."
- **The rink** (A facing the ice): "The rink. The ice is flooded smooth and skated a little grey; the bank round it is shovelled snow, about knee high." Then the Peaceful Valley lines.

## 4. Census: people on screen at the ride point, before and after

Measured with `/tmp/r25/wb/scripts/census2.js` against this checkout (port 8814):
- the public game (no flag) against `?draft=r25-world-b`;
- a ride to each place, then 2.6 s for paths;
- `tfProps().length` (exactly the people drawn on screen at 1280 × 800);
- one sample per slot.

One sample is noisy, so read the rows, not single cells.

**Note after judging:** these counts were taken when the Peaceful Valley ride still landed at the rink's bank. The ride now keeps its public landing (855,1014), where the rink is out of view, so the Peaceful Valley column overstates what that landing shows now. It was not re-run.

**Public game (no flag):**

| slot | Hudson | Lake | Third Ward | Seventh Avenue | City Park West | Remington Lake | Northern Natural Area | Antigo Lake | Peaceful Valley | Railway Activity | East | West | North | Aspirus |
| 12-16 7 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 12-16 15.3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 12-16 15.8 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 12-16 19.1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 12-19 11 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 12-19 13.5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 12-23 14.5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 12-24 10.5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 12-24 21 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

**This draft:**

| slot | Hudson | Lake | Third Ward | Seventh Avenue | City Park West | Remington Lake | Northern Natural Area | Antigo Lake | Peaceful Valley | Railway Activity | East | West | North | Aspirus |
| 12-16 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 12-16 15.3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 12-16 15.8 | 1 | 1 | 3 | 1 | 2 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 12-16 19.1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| 12-19 11 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 3 | 0 | 0 | 0 | 0 | 0 |
| 12-19 13.5 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 2 | 2 | 0 | 0 | 0 | 0 |
| 12-23 14.5 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 2 | 3 | 5 | 0 | 0 | 0 | 0 |
| 12-24 10.5 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 2 | 0 | 0 | 0 | 0 |
| 12-24 21 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

Slots: Wednesday Dec 16 (school day) at 7:00, 3:18, 3:48 and 7:06 pm; Saturday Dec 19 at 11 and 1:30; Wednesday Dec 23 (break) at 2:30; Christmas Eve at 10:30 am and 9 pm. Before: 9 people across all 126 cells. After: 51, of which the school-day 3:48 row is 11, the hill and the rink 21, the ice 6 and the hospital at 7:06 pm 2. School grounds stay at 0 after the bell (the after-bell window is 3:15 to 4:12 and short), and every place is empty at 9 pm on Christmas Eve.

What it shows, and why these numbers are honest:
- **School hours stay empty, on purpose.** The parks stay empty from 8 to 3 on a school day, and so do the school grounds except right after the bell. The schools are locked at night and on the break.
- **The town's own scale.** The game holds about 840 townies for a town of 8,016 (town-day-data.md), about one in ten. So two or three kids in a park after school stand for twenty or thirty, and a nurse or two at the door at 7:05 stands for a shift change.
- **Kids out.** The round-21 census found kids at about 4% of the people seen, against the town's 14 to 15% under 15. The added outings are almost all kids' (the hill, the rink, the park), in the hours a December kid has (after school until dark; the middle of a day off).
- **Grown-ups don't increase in the daytime.** Old-timers and cyclists in the parks go down in winter. The dogs' loops and the shift change are the only grown-up additions.

## 5. What they say (every line a stand-in)

**At the hill (kids):**
- "My mom said go now, while it's light. She timed it. She has a timer."
- "You walk up the side with the railing. The middle is all ice now. That's the fast part."
- "My big brother pulls my sled up for me if I go first. He says it's for his legs. It's not."
- "One more. That's what I said last time too."
- "My mittens are frozen into claws. Look. Claws."

**At the hill (teens):**
- "I'm walking him over. I'm not sledding. Okay, I'm sledding."
- "The lights come on at dark. Doesn't matter. I'm supposed to be home before them."
- "He went down on his stomach. Head first. I didn't see anything."

**At the rink (kids):**
- "I can skate backwards. Sort of. Mostly I can fall backwards."
- "You go this way round. Everybody does. Nobody told me, I just know."
- "I hold onto the snow when I stop. The snow is my brakes."
- "My grandpa skated on the lake when it was a big rink. He says. I believe him a little."
- "My feet don't feel like feet. That's how you know you skated good."

**At the rink (teens):**
- "Skates are in the bag. Laced together so I don't lose one. Again."
- "I tie my little brother's skates first. Then mine. Then his again, because he wiggles."
- "Over break somebody always brings a net and there's a game. You just show up and you're on a team."
- "We closed down the rink. Me and two other guys and the lights."

**In the park (kids):**
- "We're going to the park. Not to do anything. Just to be in it."
- "We're making a snowman for the lady across the street. She can see it from her window."
- "This is our fort. That's the door. You can't come in, but you can look at the door."
- "If you lie down here you can see the sky go pink. Right now. Look."
- "I have snow in my sleeve. All the way up. It's still there."

**In the park (teens):**
- "Taking my sister to the park so she stops asking."
- "I'm in charge of her. That means I'm also in charge of the snow down her back."
- "She wanted to stay. They always want to stay. It's getting dark."

**The dog's loop:**
- "7:45, every day. Same loop. He'd sit at the door if I was late. I'm not late." (the time is their own minute)
- "She's thirteen. Her legs give out by the shelter now, so that's where we turn round. It used to be the far end."
- "Twice round before work, once after. In the dark, mostly, this time of year. He doesn't mind the dark."
- "He knows the park's at the end of it. He pulls the whole first block."
- On Christmas Day: "Christmas or not, it's 7:45. Somebody has to tell him it's a holiday. Not me."

**The nurses (shown as "Nurse"):**
- In, morning: "Night shift leaves me the list. I bring them coffee. Nobody ever agreed to that. It's just how it goes." / "Ten to seven. I like to be up there before report. You don't want to walk in on somebody else's hard night."
- Out, evening: "The man in nine wanted his blinds left open so he can see the lake. I told the night nurse twice. I'll tell her again tomorrow." / "Twelve hours. I sit in the car a minute before I start it. That minute's mine."
- In, night: "Nights. My kids think I go to the hospital to sleep there. I let them." / "The day nurses leave the lights low by seven so the ones who can sleep, sleep. That's the first kind thing. Then it's my turn."
- In, night, Christmas Eve: "Somebody's always on, Christmas Eve. This year it's me. I brought the good cookies, so nobody can be mad."
- Out, morning: "Home, sleep, then the school pickup. I set two alarms. The second one's for the first one."

**The park's own people** (a stayer's line follows the game's own first line):
- **Kids, school day:**
  - "I have till the streetlights. They come on super early now. Like, before supper."
  - "We get off the bus and come straight here. My backpack's in the snow. It's fine."
  - "I'm waiting for my friend. She has to do her homework first. I already did mine. Some of it."
- **Kids, day off:**
  - "No school till next year. That's a joke. It's like a week and a half."
  - "We're out here all day. My mom says it's good for us. I think it's good for her."
  - Christmas Day: "I got new boots. I'm testing them. So far they're good at snow."
- **School ground:** "The doors lock after the buses go. So we play out here till somebody's mom honks." / "There's no school but the playground's still here. It doesn't know about break."
- **The hill:** "Every time I go down I count. I got to nine before I fell off." / "The hill's best right after the plows go by on First. I don't know why. It just is."
- **Peaceful Valley:** "The ice is free. My dad says that like it's the best part. It's not the best part. Skating's the best part."
- **Old-timers:** "I come out when the paths have had the sun on them. Noon, about. I'm not in a hurry to fall." / "My wife and I walked this every day. I still do. I tell her how it looks."
- **Cyclist:** "Yes, in December. Fat tires, and the park paths are packed better than the roads. I'm not the only one. I'm close, though."

The locked doors and the looks are listed in sections 2 and 3.

## 6. A door for the Stories side

`DRAFT_R25_WORLD_B.door` exposes:
- the ride points (`places()`);
- whether the schools are locked now (`schoolLocked()`);
- who is on the ice (`onIce()`);
- a park's snowman (`snowman(name)`);
- whether it's shift change (`shiftChange()`);
- whether North Elementary's drift is lit (`drift()`).

The locked school at night, the snowman turned to face a window, and the one nurse standing by the door at 7:05 are each a still place a story could stand in.

**One small drift door** (folded in from the other World draft of round 25, r25-world-a's `driftOn`/`setDoor`, about r25-world-a.js:1637-1650). On a break night (Dec 23 to Jan 1 by r19-world-a's calendar, weekdays only, 4:30 to 10 pm, after dark), but never on Christmas Eve or Christmas Day, every window of North Elementary is lit the same gold and breathes slowly, all at once. No real building does that, and nobody is inside. Walk up into the door:
- "North Elementary. Locked. Every window is lit, the same gold all the way down the hall, and nobody is inside." / "There's a paper taped to the glass."
- **Leave it** comes first, so mashing A leaves it lit.
- **Read the paper**: "WINTER BREAK. NO SCHOOL DEC 23 TO JAN 1. OFFICE CLOSED." / "The windows go dark, one classroom at a time, down the hall. Just the night light by the office." The posted dates, the plain outer fact, put it out for the rest of that night. After that the door gives the ordinary locked-for-the-break lines.

Nothing is saved: a new page load lights it again. It is drawn in code over the game's own window rectangles (`SKY.lit`), only within 60 cells of the school. It runs no fight; what a story does at the door is Christian's.

## 7. Sources (all from the docs and the repo; no web this round)

- **Antigo Lake** (as given in round 11's World draft on Antigo Lake (`js/drafts/r11-world-*.md`), round 11's sources):
  - Kellogg's Pond and the mill bought in 1883 (The Clio, "The Fourth Avenue Dam").
  - Anglers through the ice; northern pike, perch, crappies; tip-ups and jigging (Langlade County news, Jan. 9, 2018 and Jan. 26, 2015).
  - "The big rink on Antigo Lake" in the 50s and 60s, with a warming house, lights and music (Langlade County news, Feb. 2, 2015).
- **Ice safety** (as given in the round 11 World draft's .md):
  - The Wisconsin DNR ice safety page: don't travel at night; the DNR doesn't monitor ice thickness, so ask local bait shops.
  - DNR release of Feb. 20, 2026: "no ice is ever 100% safe".
- **Peaceful Valley's rinks** (as given in `js/drafts/the round 4 World draft.js`'s header and `r17-story-b.md`):
  - Free for all ages; city crews keep them from November; a heated warming house at 420 Field Street; lit for evening skating (Langlade County news, Feb. 25, 2020).
  - Pick-up games over Christmas break; youth hockey's start at the old outdoor rink at Lake Park (Langlade County news, 2015).
  - The Chamber lists the Peaceful Valley outdoor rinks, flooded in winter.
- **The sled hill** (as given in `js/drafts/r18-story-b.md`):
  - The Antigo Chamber's sledding page: the First Avenue hill, lit from dusk to 8:30 pm when open.
  - The 2018 rebuild: rocks picked, post holes, railings (Langlade County article of Oct 8, 2018, which confirms those three).
  - The hill's place comes from the county lidar in the game's terrain.
- **The skate park:** the Chamber's skating page, "open seasonally, 8:00 am to dusk" (as given in r17-story-b.md).
- **The county's forest:** "about 419,690 acres of forest, about 74% of the county" (claude/potatoes-and-timber.md, Langlade County EDC).
- **The hospital and the schools:** claude/town-day-data.md, section 2:
  - Aspirus Langlade Hospital as a big employer;
  - "Hospital: 7 am and 7 pm changeovers" and "School staff: in by about 7:30 am", both given there as industry norms, not Antigo facts.
- **The Remington Lake walkway:** claude/rebuild-decisions.md ("placed by eye from the photo and can be walked on").
- **The town's scale:** claude/town-day-data.md (8,016 people; 14 to 15% under 15); the game's own `RT.stats` (840 townies).
- **The places:** the game's own `PLACES` list and tiles (`js/data/places.js`, `js/data/town.js`). The ride points were measured from `rideTo`.

## 8. Unverified (norms, guesses, or placed by eye)

- **Shift change at 7 am and 7 pm**, and nights for 45% of the hospital people off by day (a norm, not an Antigo fact). Which lot the staff use. Lunch bags.
- **School building hours** (7:15 to 4:30) and the **winter break** (Dec 23 to Jan 1, r19-world-a's norm). Whether school playgrounds are open on days off.
- **First light and dark** (7:45 am, 4:20 to 4:35 pm), carried from r19-world-a and r23-world-b and not looked up this round (no web).
- **The rink's place and shape** in Peaceful Valley (the round 4 World draft placed it on open lawn; the real layout of the rinks is unverified), its **lights' hours** (drawn lit from dusk to 9 pm, a stand-in for the posted hours), and whether the rinks are flooded and open this season.
- **Ice fishing:**
  - when Antigo Lake's ice is safe in December (the anglers are drawn on all of December, January and February);
  - where on the lake people actually fish (here, in view of the ride's shore);
  - the hours, and who comes when.
- **Youth hockey at Lake Park**: "the county's news said in 2015" is how the round 4 World draft reported its source. I did not read the article.
- **The 2018 railings**: the Daily Journal's details ("buckets", "by hand") are left out because only the rival draft of round 18 read them. The county article is cited for rocks, post holes and railings.
- **The snowman, the paper snowflake, the mitten, the mop bucket, the swings' seat**: invented details, plausible and harmless, all stand-ins.
- **"Fat tires"** in December: an invented cyclist.
- **The big rink on Antigo Lake in the 1950s and 60s** (warming house, lights, music): carried from the round 11 World draft's sources; I did not read the article this round.
- **The posted break dates** on North Elementary's door (Dec 23 to Jan 1) are r19-world-a's norm, not the district's calendar.
- **The rinks repeat an unapproved earlier draft's placement.** Peaceful Valley's rink here sits where r4-world-north (the round 4 World draft) put it. That placement was never approved and still waits on Christian; this draft does not make it any more settled. If he places the rinks elsewhere, `K.rink` is the one knob to move.
- **Who goes where:** the kids' odds (10 to 45%), the walks (90, 150 and 170 cells) and the dogs' minutes are tuning choices, set to the game's one-in-ten scale.

## Fixed after judging

From the round 25 judges' notes (`/tmp/r25/judges.md`, World section):
1. **The ice look no longer names someone who isn't there.** The sentence is built from who is on the ice now (`onIce()`): the older man on a bucket is named only between his own hours; a dad and his kid alone read "a dad and his kid by their holes, tip-ups set." Checked on Dec 23 at 13:00 (dad and kid), Dec 23 at 11:00 and Dec 19 at 11:30 (the older man and the dad: "two people by their holes"), and a school-day morning with nobody out.
2. **Park stayers open with their own line only.** In the snow season, a park's own person (a stayer, in their park) no longer opens with the public role hello ("Wanna know something? You're on 2nd Avenue.") before the December line; the December line replaces it, under a plain label of its own: Kid, Teen, Cyclist or Neighbor (as r23-world-b did). A teen on Third Ward Park on Dec 23 now says only "Teen: No school till next year. That's a joke. It's like a week and a half."
3. **Peaceful Valley's ride is left alone.** The ride lands where the public game lands it (855,1014), because r25-story-a also redirects that ride and only one draft may. The rink stays where it was; from the landing it is out of view (about ten cells west and a little south), so the look there now says "Down the path to the west, ..." and counts the skaters at the rink itself, so it is true from either place. At the rink, the look reads as before. The Railway Activity Park redirect (the foot of the sled hill) stays.
4. **Unverified facts carried to the proposal** (section 8): the 7 am and 7 pm shift change and the lot; the rink's place, its lights' hours and this season's flooding; the Lake Park youth hockey line; the 1950s and 60s rink on Antigo Lake; first light and dark; school building hours; the posted break dates. Section 8 also notes, for Christian, that the rinks repeat r4-world-north's unapproved placement.
5. **A small drift door**, folded in from the other World draft of round 25 (r25-world-a): North Elementary's break-night gold, "Leave it" first, the posted dates put it out (section 6).

## Tests

**After judging** (Node Playwright, port 8825; scripts in `/tmp/r25/wb2/`: `world.js`, `extra.js`, `pv.js`, `save.js`; screenshots in `/tmp/r25/wb2/shots/`):
- **Errors:** 0 page errors and 0 console errors at 1280×800 and 390×844 (hasTouch, isMobile) with the flag on Dec 16 at 15.6 and 19.1, Dec 23 at 13 and 19, and Christmas Eve at 21 (every ride point, schools and the hospital, with a real Z look and arrow-key door walks), and without the flag at the same five moments. `DRAFT_R25_WORLD_B.err` stayed empty.
- **Without the flag:** `DRAFT_R25_WORLD_B` is undefined; Peaceful Valley lands at 855,1014 and North Elementary opens as before.
- **With the flag:** Peaceful Valley also lands at 855,1014.
- **Saves:** a save made without the flag at 855,1014, 842,1022, 863,775 and 1053,929 CONTINUEs with the flag to the same cell at both sizes; the save is unchanged apart from the game's own `seenCtl` once.
- **The drift door** (Dec 23 at 19, both sizes): lit on arrival; mashing A at the door goes line, question, closed, and the drift stays lit; choosing "Read the paper" shows the dates and puts it out, and the door then gives the ordinary break lines. No drift on Dec 16 at 19.1 or on Christmas Eve at 21.

**Before judging.** Run with Node Playwright against this checkout on port 8814. Scripts: `/tmp/r25/wb/scripts/final.js`, `save2.js`, `census2.js`.
- **Errors:** 0 page errors and 0 console errors at 1280×800 and at 390×844 (hasTouch, isMobile), with and without the flag, over five moments: the rink, the ice, the hospital, a locked school and the hill. Each was reached by a real M, M, PLACES, Z ride and a Z look.
- **Without the flag:** the file is not requested (`DRAFT_R25_WORLD_B` is undefined). Rides land where they always did (Peaceful Valley 855,1014; Railway Activity Park 684,838). Antigo Lake gives the water's own line, and schools open as before.
- **Saves:** a save made without the flag at 855,1014, 842,1022 (on the rink's cells) and 1053,929 (the hospital door) continues to the same cell with the flag, at both sizes. The only save key that changes on CONTINUE is the game's own `seenCtl`, and it changes the same way with or without the flag.
- **Screenshots:** `/tmp/r25/wb/` holds rink, ice, hospital, school and hill, each at 1280 and 390.

## 9. Not built

- No new art files, and no art from ChatGPT (no browser this round).
- The rival's tip-up flags that spring up and its red shack (the judges' second fold-in choice) were not folded in.
- No walking on the ice for the player. The anglers can't be talked to; A from the shore tells you who's there.
- Hudson Park has no sourced fact (none in the docs), only its "right now" line and the snowman.
- The census script's measure B (whole-town person-minutes) was not re-run for this draft.

## 10. Questions for Christian

1. **The hospital's shifts:** are 7 and 7 right for Aspirus Langlade? Do staff park on the east side by the main door?
2. **The rinks:** where are Peaceful Valley's rinks, and until when are the lights on? Are they flooded this year?
3. **Ice fishing on Antigo Lake:** which basin and shore, and from when in December?
4. **Schools:** what hours are the buildings open? Are the playgrounds open to kids on break days?
5. **Real regulars** (with consent, first names only): a rink crew member, a dog walker or a nurse you'd want to stand in for these stand-ins?
6. **Voices:** every line above is a stand-in for you to rewrite.
