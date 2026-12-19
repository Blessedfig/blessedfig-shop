# r16-world-outer: noon on Fifth between Clermont and Superior, the sunny side (round 16, World of Antigo)

Hidden draft. Flag: `/unwritten/?draft=r16-world-outer`. Code: `unwritten/js/drafts/r16-world-outer.js`. Registered in `js/drafts/loader.js`.

- No image file is added or changed. Everything new is drawn in code under the 1994 rules: 1 px `#1a1410` ink, whole pixels, flat fills, no anti-aliasing. The one alpha used is the game's own ground mark (`rgba(0,0,0,.22)`) under people, and a single flat shadow tone (see section 2).
- The draft keeps its own state in localStorage under `unwritten-draft-r16-world-outer`: who you talked to, what you know, the drift stage, solved, and the stool. Every read and write is wrapped in try/catch, and the state is tied to the save it was played in (`G.started`). It never writes the game's save.
- Without the flag the file never loads, and the public game is unchanged.
- **Every line of story and NPC text is a stand-in for Christian to rewrite.** Each is marked `(Stand-in.)` in the code. Everyone is invented and unnamed. No staff or owner of any business appears, and nothing is drawn on a business front.
- Only the room's code is wrapped. Dixie Lunch stays the one-storey counter diner it is in the game: its room, server and menu are untouched. Three customers are added on stools, at noon on weekdays only.

## How to reach it
1. Open `/unwritten/?draft=r16-world-outer&hour=12&day=tue&nosnow`, then NEW GAME (or CONTINUE an old save).
2. Leave the Fig Tree and walk east across Clermont. The block starts three steps from the door: the BMO corner, then the banks, Dixie Lunch (716) in the middle, 710, and the Chase corner at Superior. Dixie has no PLACES row; the PLACES ride to The Blessed Fig Tree drops you at that door.

| Try | URL tail |
|---|---|
| The noon hour, full | `&hour=12.1&day=tue&nosnow` |
| The young man's half hour (12:00 to 12:30) and the counter | `&hour=12.2&day=wed&nosnow` |
| Morning and afternoon errands (quieter) | `&hour=10&day=tue&nosnow`, `&hour=15.4&day=tue&nosnow` (long shadows to the northeast) |
| Saturday | `&hour=12&day=sat&nosnow` |
| Night (nobody out; the wrong shadow is still there) | `&hour=22&day=tue` |
| A snowing day (no hard shadows; the wrong one stays sharp) | `&hour=12&day=tue&snow` |
| The drift | add `&drift=1`, `2` or `3` |

## 1. The low sun (a study for the Painter, one whole set: the big casters)
The set is **every building and every tree in town**. Buildings are all drawn by `drawShadows`, which the flag replaces by day. Trees are cast in the same pass, and their old round mark under the trunk is left out.
- **Small things are not in the set.** People, lamps, benches, trash cans and hydrants keep the game's own contact marks under their feet. Those marks have no direction, so nothing on screen points against the sun. A first try that streaked people and lamps too was a half-set (old foot marks under new streaks, and streaks climbing onto roofs), so it was scaled back.
- Each shadow falls away from the real sun at the game's hour. The direction is the solar azimuth from the same method `sky.js` uses. The length is the wall height ÷ tan(sun height), capped at six heights.
- The shadow is one flat tone, filled into a mask at the game's own pixel size, thresholded, and scaled up without smoothing, so every edge falls on a whole game pixel. The tone is cooled a step (blue-grey) in the snow season.
- At a December noon the sun is 21.4° up (computed for Antigo, Dec 19, 2026), so a two-storey south-side front throws about 5 cells of shade. The south sidewalk and most of Fifth's roadway lie in shade, and the north sidewalk is the sunny side. That is why everybody walks there, and why the people in this draft say so.
- At night and on snowing (overcast) days the game's own shadows are kept.
- **Not done:** the Painter's "lit faces warmed a step". There was no clean single hook for every front wall, so a partial set would have broken the consistency rule. It is left out, and the rest of the set is whole.

## 2. Stage 1, alive (weekdays, about 11:30 to 1:30)
People walk sub-cell, as smooth movement rather than cell hops. Everyone walks on the sidewalk row by the doors (955), never in the parking stalls. They step out to the curb only to get around you. They go in and out of the real doors in row 955: BMO 757, 728 at 762, Associated Bank 768, Dixie Lunch 773, 710 at 779, 700 at 781, and Chase 785. They turn the corner up Clermont or up Superior.
- If you stand in someone's way, they wait, then step around you.
- Talking to someone stops them and turns them to face you.
- Nobody blocks you for longer than one step.

| Who (when) | Routine | What it means to them, in their words |
|---|---|---|
| **The mail carrier** (Mon–Sat 11:00–13:15) | Mostly businesses downtown; in and out of doors on this block, briefly | "North side at noon, south side at ten." The 1885 sidewalk ordinance. "You read the number on the glass, not the sign." |
| **A woman with a bank bag** (Catholic; lunch hour) | The bank, then her to-go order at Dixie, then back around Clermont | Dark to work and dark home; "this block at noon is my sun for the day". She says the Angelus walking, as her grandmother did. |
| **A man on his lunch break** (Muslim; 11:36–12:45) | Stops at the curb to read his shadow on the bricks, then coffee and pie at Dixie | Dhuhr comes in just after the sun passes the top ("the shadow's shortest, then it starts to grow"), about six minutes to twelve this week. "The shadow's never been wrong." |
| **A young man in a work jacket** (12:00–12:30) | A to-go bag from Dixie, eaten in his truck | Second week at a tire shop; he doesn't know anybody yet. |
| **A mother and a little girl** (lunch hour; Saturday 10–1) | BMO, then grilled cheese at Dixie | The kid: "Is it lunch for everybody? Even the bank?" and "My shadow is climbing the bank!" |
| **A retired teacher, walking** (secular; 11:15–1:30, Saturday too) | Four laps, Clermont to Superior | Teaches the fist rule: two fists up at a December noon, nearly seven in June. "A shadow falls away from the sun. Always." On a third talk, the white way of 1921 and the one-storey lot at 716 on every fire map from 1904 to 1919. |
| **A man with a bank envelope** (9–11:30, 1:30–4:30) | Pays a bill in person at the bank on the corner | "They know me in there." |
| **Inside Dixie: a man at the counter** (Lutheran; 11:30–1:15) | Same stool every weekday | Says the common table prayer under his breath. "House is quiet at noon. The counter isn't." (Earlier: "Forty-one years she made lunch at home. House is too quiet at noon now." "Counter's the least lonely seat in town." A potato farmer in December: seed in the cellar at 38–40°. |
| **Inside: a man in coveralls** (11:45–12:30) | Soup, half a sandwich, back by 12:30 | Reads the paper's weather. |

**The routine changed by a fact you carry.** On a second talk the man at the counter says the young man eats in his truck, and that "the end stool's open at twelve-fifteen, every day". After that the young man offers **Let him be** (first) or **Tell: "The end stool's open at twelve-fifteen. Every day."** He goes back in, and from then on he isn't on the street: you find him on the stool beside the widower. The widower: "Best lunch all week." Nothing is counted and nothing is rewarded.

Quieter outside the noon hour: the carrier from 11, the man with the envelope morning and afternoon, a few on Saturday, nobody at night or on Sunday.

## 3. The door (the drift): the lamp post's shadow, the wrong way
Street furniture on the public curb: the game's own lamp in front of 710 (777.5, 956.23). It is not on a business front and not on the Fifth/Clermont crossing. Its shadow lies **south**, across the roadway toward the sun, as a dark band of small joined-up writing. The band stops at the far curb and never reaches the south sidewalk or a front. It is there at every hour and in every season: at noon against every other shadow, at night as a noon shadow under the lamp, and on an overcast day as a hard shadow with no sun. Look at the post, or at the shadow, to open the menu. **Leave it** comes first, so mashing A never feeds it (checked: 8 presses, stage 0, on desktop and phone).

| Choice | What happens |
|---|---|
| Leave it | Nothing. |
| Read the shadow (+1) | "stay a little longer it's still noon". Stage 1: along the sunny side people stop, faces up to the sun, eyes shut. Nobody goes in any door. The shadow reaches the far curb. |
| Sit in the sun a minute (+2) | "You've earned a break. Take a longer one. Take all of it." |
| Stage 2 | Whatever the hour, the block's shadows stick where noon puts them, and they fill with rows of handwriting. |
| Stage 3 | The street is a ruled page from curb to curb: blue lines and a red margin at the Clermont end. This is drawn on the roadway only. |
| Tell it about the North Wind and the Sun (the lesser fiction, Aesop) | People unbutton their coats and walk on. Small cost: the shadow stays, half as long, still pointing at the sun. |
| A shadow can't point at the sun (once you know) / Something about it is wrong (a hint that sends you to the teacher, or to anyone who keeps time by the sun) | The truth. |

**Reality is a measure you make yourself, and only that opens the truth.** Face south on the sunny sidewalk (from the door row or the curb row) and press A. You hold your fists out. The count ("about two fists up") and the direction (southeast, south or southwest) are computed from the sun's real height and azimuth, and the truth and the overcast lines use the same numbers. At night your shadow falls away from the street lamp instead. On a snowing day you measure the brighter patch. The teacher and the Dhuhr man tell you about it, but talking to them does not unlock the truth.

Then the truth: the long shadow "pulls back across the street like a tape measure rolling in" and lies down north at the foot of the post (animated). The page lines are the plow's scrapes in the snow season, and the painted stall lines otherwise. The writing is grit. The first two people out on the block each recognise one real thing:
- The teacher counts two fists.
- The woman says "Noon", crosses herself, and walks on.
- The Dhuhr man: "Past the top. It's growing again."
- The carrier reads "seven-sixteen" off the glass and goes in.
- The kid: "My shadow's back on the bank!"

It works at any hour and in any season, by sun, by street lamp, or under cloud.

**The pull never speaks through a tradition- or lens-tagged figure, and it never holds the simply good.**
- The Dhuhr man is not held. He glances at his shadow ("Past the top.") and goes on to work to pray, as on any day.
- The man at the counter is not held either. He finishes his pie, leaves a quarter under the saucer and goes back to work: a quiet failure for the pull.
- The bank-bag woman and the teacher are shown as narration when held.
- Only untagged people voice the pull, in their own words, with no "five more minutes": the carrier, the young man, the mother, the man with the envelope, and the kid.

**Hooks: `window.DRAFT_R16_WORLD_OUTER`**
- `place`, `post` [777, 956], `ink` (cells), `stand`, `landing`
- `drift` (live get/set 0..3), `solved`, `state()`, `clock()`, `sunAz()`
- `arrive({drift})`: out of any room, in walk mode, next to the post
- `door.hooks`: fn(state, drift) returns lines that replace the post's look
- `door.drawHooks`: fn(x, y0, y1) draws over the shadow
- `door.onFeed`, `door.onSolved`

## Sources (every Antigo fact)
- **The block, its doors and the lamps:** the game's own data (`BLD` doors in row 955; `PROPS` lamps at 759.5–783.5, 956.23; facades.js on Dixie Lunch as one storey, Christian, Dec 14).
- **716 one storey on the fire maps:** claude/fifth-avenue-addresses.md, the 700 block north table. 716 is F1 on the 1904, 1909 and 1919 Sanborn maps (also F1 in 1889; the doc warns that 1889 numbers may be off by one door).
- **"The first ordinance set the width of the board sidewalks" (1885):** claude/fifth-avenue-history.md (from Dessureau, 1922).
- **The "white way" lamps for Fifth, 1921:** claude/fifth-avenue-history.md (FJ, Sept. 27, 1921, p. 2; ADJ, Sept. 28, 1921, p. 1). The line says the city "voted" them in 1921; the lamps went up later, and the date is not in hand.
- **Sun figures:** computed for Antigo (45.14° N, 89.152° W) with the same solar method as the game's sky.js and checked against NOAA's figures in round 12's sources.
  - Dec 19, 2026: solar noon 11:54 CST, height 21.4°, shadow 2.55 × height; sunrise 7:32, sunset 4:17.
  - June solstice noon: 68.3° (about seven fists).
  - A fist at arm's length is about 10° (a common rule of thumb, approximate).
- **Seed potatoes stored at about 38–40 °F:** Utah State University Extension, "Potato Seed Handling and Treatment" (https://extension.usu.edu/vegetableguide/potato/potato-seed-handling-treament.php); also University of Minnesota Extension, *Commercial Postharvest Handling of Potatoes*.
- **Traditions, in their own words:**
  - The common Lutheran table prayer ("Come, Lord Jesus, be our guest…"), traditional and public domain.
  - The Angelus versicle ("The Angel of the Lord declared unto Mary"), traditional, said at noon.
  - Dhuhr begins just after the sun passes its zenith, when shadows start to lengthen again (the standard definition).
  - Aesop, "The North Wind and the Sun" (public domain), paraphrased.
- **Invented and unverified:** the carrier's route order and times, all the routines and hours, the tire shop, and the 12:15 stool.

## Tests (Playwright, worktree served on 8782)
- **Desktop 1280×800 and phone 390×844 (touch):** zero page or console errors, and `DRAFT_R16_WORLD_OUTER.err` empty, through every talk, the curb act, the post (mashing A, Read, Sit, the truth), inside Dixie (the widower twice), and the stool tell. The young man then leaves the street (`stool` = 1).
- **Phone tap:** a tap opens the post, and further taps pick **Leave it** (drift stays 0).
- **Saves:** a save made on the unflagged game CONTINUEs at the same cell (770, 956) under the flag and without it, on desktop and phone. After CONTINUE and saveGame, the save is byte-identical with and without the flag (the `saved` time field excluded). Only `unwritten2_save` and `unwritten2_sky` are written until you talk to someone.
- **Without the flag:** no draft script is requested (`DRAFT_R16_WORLD_OUTER` undefined). `tools/check/smoke.py` against 8782: every page err=0 con=0.
- **Frame rate.** Phone 390 with a 4× CPU slowdown, standing at Dixie's door: noon 9.5–9.75 fps with the flag against 9.25 without; night 7.5 against 7.75–8.25. Headless desktop: 50 against 58.5. The building and tree mask is read back only when the camera or the sun moves, and the clock is read at most twice a second. The first council measurement (5 against 9) came from reading the clock on every call.
- **No fight** in this draft.

## Questions for Christian
1. Is the lamp in front of 710 the right post, or would one at the BMO corner read better from the Fig Tree's door?
2. Real noon routines: does a carrier walk Fifth's north side around noon? Is the counter at Dixie busy 11:30–1? (Hours are drawn, not sourced.)
3. The Dhuhr man and the mother wear the game's cool-season sheets (no winter coat sheet with variety exists). Is that acceptable until art can be drawn?
4. Do you want the Painter's "lit faces warmed a step" built as its own whole-set pass?

## Before and after
`unwritten/assets/drafts/r16-world-outer/before-after/`: `before-noon.png` (public game, sun at 21.4°), `after-noon.png`, `after-drift3.png`, `phone-drift2.png`.

## Changes after judging (won 55 to 51)
1. **Shadows (superseded by "After the council" below).** Lamp and people streaks were tried here and then removed. The set is now buildings and trees.
2. **Winter coats, recoloured in code (no image files).**
   - The Dhuhr man wears the winter coat sheet with its red turned blue-grey.
   - The two women who wore the same coat are now apart: the carrier in postal blue, the woman with the bank bag in camel.
   - The mother wears green.
   - The man from the counter (on the step) wears a brown plaid.

   Only the coat's colour band changes; the sheet's shading, skin, hair and 1 px ink are its own.
3. **The wrong shadow is joined to the post's foot.**
4. **The building-shadow mask is cached.** `getImageData` runs only when the camera or the sun moves. People and lamps go into their own layer, which touches only the pixels that change each frame.
5. **Every way into the drift passes through stage 1.** "Sit in the sun a minute" from stage 0 now goes to stage 1, then +2 from there.
6. **In view from the Fig Tree's door at noon.** The teacher starts each lap with a ten-second stop at the BMO corner (755, 956), so she is in the first view from the Fig Tree's door on desktop and phone. The little girl is placed with her mother from the first frame.
7. **Folded in from the rival: consent before carrying someone's word.**
   - The man at the counter's second talk offers **Let it be** (first) or **Ask: "Okay if I tell him?"** He answers: "Tell him. Don't make it sound like charity." / "Tell him the pie's better at the counter. That's true, too."
   - Only then can you tell the young man. He heads for Dixie's door, where the man from the counter has stepped out to meet him: "End stool's yours. I'm the one next to it. I talk about potatoes." / "...I don't know anything about potatoes." / "Good. I'll tell you." He holds the door, and they go in together.
   - From then on the young man eats on the stool beside him.
8. **Renamed:**
   - r16-world-b is now **r16-world-outer**: files, the screenshot folder, `window.DRAFT_R16_WORLD_OUTER` and the localStorage key `unwritten-draft-r16-world-outer`.
   - Rebased on main at ccca3b3f.

**Re-tested after the changes:**
- Desktop 1280 and phone 390 touch: zero page and console errors through every path (the consent, the meeting at the door, the drift, the truth).
- An old save CONTINUEs with and without the flag, and the save is byte-identical.
- No draft script loads without the flag.
- `smoke.py`: err=0 on every page.

## After the council (round 16)
1. **The consistency rule.** The sun-shadow set is now complete as **buildings and trees**. Trees cast in the same pass, and their old SE marks are dropped under the flag. The people and lamp streaks are gone: they doubled the old foot marks and climbed onto roofs. Small things keep the game's own contact marks. The post's second look and the solved look were reworded to match.
2. **The truth.** It opens only through your own fist measure (`k.fists`), from row 955 or 956 facing south. The truth and the overcast lines share the computed fists and direction. The plow line is season-gated. The claims above are corrected and backed by measurements.
3. **Shown, not stated.**
   - Cut: "That's the whole lesson", the night "Every shadow falls away…" line, and "Some things on this street just stay their size".
   - "A shadow falls away from what makes it" is kept once, in the truth.
   - The first look at the post only describes it. The second look compares it with the other shadows.
   - On phone the text box sits below the band (checked).
4. **The simply good.**
   - The Dhuhr man and the widower are never held.
   - The widower's line no longer says why the house is quiet.
   - The carrier's route is vague.
   - Every "five more minutes" is gone.
5. **People.** Walkers use the door row, not the parking stalls. The three women use different sheet variants (scarves differ) under their coat recolours.

## Every stand-in line (from the code)
- A satchel on one hip, a stack of envelopes held in a rubber band. "North side at noon, south side at ten. I time it so this half's in the sun."
- "Mostly businesses downtown, every day but Sunday. You learn the doors. You learn who wants it handed to them and who wants it on the counter."
- "First thing this city ever passed, in 1885, was how wide the sidewalks had to be. Board sidewalks, then. I think about that on the ice."
- "You read the number on the glass, not the sign. Signs change. Numbers mostly don't."
- "The mail keeps," the carrier says, standing in the sun with the envelopes held close, not moving on.
- A zippered bank bag under one arm. "Deposit, then my order at Dixie, then back. I take the north side. Everybody who works downtown knows: in December, this is the sunny side."
- "I get to work in the dark and leave in the dark this week. Sun's up about half past seven and down by quarter after four. This block at noon is my sun for the day."
- "My grandmother stopped whatever she was doing at noon and said the Angelus. 'The Angel of the Lord declared unto Mary.' I say it walking. It takes about one block."
- She has stopped in the middle of the sidewalk with the bank bag held to her chest and her face turned up into the sun. She doesn't go on.
- He has stopped at the curb and is looking, not at the sky, at his own shadow on the bricks. "Dhuhr comes in just after the sun goes over the top. You can see it. The shadow's shortest, then it starts to grow."
- "This week here that's about six minutes to twelve. I pray it at work, in the back room, on a clean mat. Five minutes. Then coffee and a slice of pie, and the rest of the shift."
- "In December up here even the noon shadow is long. Two and a half of me, up the wall. The sun never gets far off the roofs across the street."
- "My father checked it with a stick in the yard. I check the phone, then I check the phone against my shadow. The shadow's never been wrong."
- He glances at his shadow on the bricks, as always. "Past the top." He goes on to work to pray, the same as any day.
- A work jacket with somebody else's name sewn over the pocket. "Thirty minutes. Clock out at twelve, clock in at twelve-thirty. I get it to go and eat in the truck."
- "Second week. Tires, out on the highway. Good job. I don't know anybody yet."
- "Counter's all old guys. They all know each other. I'd just be the new guy, sitting there."
- "...Open, like nobody sits there?" He looks at the white bag in his hand, then at the door.
- "Huh. Okay." He heads for the door.
- The young man has stopped with his eyes shut and his face up. "Nobody's timing me," he says. "Nobody's waiting on me."
- "Bank, then grilled cheese. That's the deal." She holds a small mittened hand. "We're on our second lap of the deal."
- "I park on the far side on purpose, so we have to walk through the sun. She sleeps better."
- "She asked why it's dark when I pick her up. I said the sun's tired in December. She said, 'Me too.'"
- The mother has stopped with her face up. "The bank'll be there," she says. "Everything will be there." She doesn't move.
- "Is it lunch for everybody? Even the bank?"
- "Look! My shadow is climbing the bank! It's taller than Mom!" She stomps on it. It stays on the wall.
- "Can we stay in the sun forever?" she asks, and nobody answers, and she stands still too.
- Good boots, a scarf wound twice. "Clermont to Superior and back, four times, every noon. My doctor said walk. I said where. He said wherever the sun is in December. That's here."
- "Thirty-four years of eighth-grade science. I still can't walk past a shadow without measuring it."
- "Go stand at the curb. Hold your fists out at arm's length, one on top of the other, and count up to the sun. Two fists. That's noon this week, the lowest it gets all year. In June it's nearly seven."
- "And your shadow will be up the bricks behind you, two and a half of you long."
- "In 1921 the city voted ornamental lamps for Fifth. The paper called it the white way." She nods at the posts. "Not these ones. But lamps right here, a hundred years."
- "And Dixie's lot? Every fire map from 1904 to 1919 shows a one-storey building on it."
- The teacher has stopped mid-lap, face up into the sun, eyes shut. She isn't counting.
- He has stepped out without his coat, holding the door. "Waiting on somebody."
- "Pie's better at the counter."
- He stands in the doorway with the door held open, not going in or out.
- "Paying the gas bill in person. My wife says it's the twenty-first century. I say I like the walk."
- "They know me in there. That's worth the walk too."
- He stands in the sun with the envelope, not going on. "Bill keeps," he says.
- He bows his head over the plate for a moment and says something under his breath: "Come, Lord Jesus, be our guest, and let these gifts to us be blessed."
- "Quarter to twelve, this stool, every weekday. House is quiet at noon. The counter isn't."
- He tips his head at the young man on the next stool. "Tires. Knows everybody's truck already. I don't know a thing about tires." He looks pleased about it. "Best lunch all week."
- "People think a counter's lonely. It's the least lonely seat in town. You're elbow to elbow."
- "Young fella in the work jacket gets his to go and eats in his truck. End stool's open at twelve-fifteen, every day. Nobody wants to sit by an old man."
- "December's the quiet month on the farm. Seed's in the cellar at thirty-eight, forty degrees, and you go look at it every morning, and that's December."
- Everybody else at the counter is sitting very still, looking at the bright window. He finishes his pie, counts out exact change, slides a quarter under the saucer, and goes back to work. The window doesn't seem to bother him.
- He has the paper folded to the weather. "Snow tonight, it says." He turns the page. "It says that a lot."
- "Soup, half a sandwich, back by twelve-thirty. Thirty years. My doctor would rather I walked, like her." He nods at the window, where a woman in a scarf goes by.
- "Nobody's going back," he says, not to anybody. "Not yet. It's still noon."
- "He asked where I work. Said his grandson's looking. Asked what I'd tell him." He laughs. "Nobody's asked me what I'd tell anybody."
- "Twelve twenty-two. Eight minutes." He doesn't hurry.
- "Nobody's going back yet," he says, and doesn't look at the clock.
- He thinks about it over his coffee. "Tell him. Don't make it sound like charity."
- "Tell him the pie's better at the counter. That's true, too."
- Up close the shadow is writing, small and joined-up, the same line over and over all the way across the street: stay a little longer it's still noon stay a little longer it's still noon
- "You've earned a break. Take a longer one. Take all of it. Nobody is waiting for you to come back. The sun will stay right where it is. I'll hold it there."
- "It's noon. It's noon. It's always noon."
- Along the sunny side, people slow down and stop where they are, and turn their faces up into the sun, eyes shut. Nobody goes in any door.
- The shadow lengthens until its end touches the far curb. Nothing else on the block moves.
- The block's shadows stop moving. Whatever the hour, they lie where noon puts them, and inside them, in rows, the same small handwriting.
- Blue lines run across the whole street from curb to curb, evenly spaced, with a red margin line down the Clermont end. The street is a page, and at the top of every line it says noon.
- A lamp post, an ordinary one. Nothing lies across the street from its foot.
- A lamp post, an ordinary one. Its light is on the snow, and nothing else.
- The lamp post's shadow still points across the street toward the sun, only shorter now, like it is waiting.
- A lamp post at the curb in front of 710. 
- 
- It has nothing new to say. It waits for you to sit down.
- You sit on the bench by the trash can, in the sun. It is warm on your face, warmer than December. You could stay.
- You tell it the old one: the North Wind and the Sun bet on who could get a traveller's coat off. The Wind blew, and he held it tighter. The Sun just shone, and he took it off himself and walked on.
- Along the block people unbutton their coats, blink, and walk on. The shadow pulls back halfway across the street and stays there, still pointing at the sun.
- You can't say what yet. It feels like a break you have been owed for a long time.
- Measure something out here that isn't writing. The teacher walking laps knows how. So does anybody who keeps time by the sun.
- You turn to the bright patch in the grey, low in the 
- You face the sun and hold your fists out at arm's length, one on top of the other: 
- No sun. Under the lamp your own shadow falls away from the light, back toward the stores. This one has nothing to make it.
- The blue lines are only 
- The long shadow pulls back across the street like a tape measure rolling in and lies down north, at the foot of the post. Along the block, people open their eyes.
- The short shadow swings around and lies down north at the foot of the post, where it belongs.
- The shadow pulls back across the street and lies down north, at the foot of the post, where it belongs.
- The teacher holds her fists up, counts, and nods. "Two. Lowest of the year, give or take a week. Then it starts back up." She finishes her lap.
- "Noon." She crosses herself, tucks the bank bag under her arm, and walks on, her lips moving.
- He looks down at his shadow on the bricks. "Past the top. It's growing again." He heads back to work, not hurrying.
- The carrier reads the number on the glass, "seven-sixteen", and goes in.
- "My shadow's back on the bank!"
- "Bank, then grilled cheese," the mother says. "That's the deal."
- He checks his phone. "Twelve twenty-two. Eight minutes." He goes.
- "Bill doesn't pay itself," he says, and goes on.
- The lamp post stands at the curb in front of 710, the way it has. Somebody will be along.
- No sun now; it went down behind the roofs a while ago. Under the street lamp your own shadow falls back toward the stores, away from the light.
- Grey sky. Low in the 
- No hard shadows today. But the sun is still there, in the south, where it always is at this time of day.
- You face the sun and hold your fists out at arm's length, one on top of the other: 
- Behind you, your own shadow lies the other way, 
- "End stool's yours. I'm the one next to it. I talk about potatoes."
- "...I don't know anything about potatoes."
- "Good. I'll tell you." He holds the door, and they go in together.
