# r18-world-b (round 18 draft): the Langlade County Historical Society Museum on a December Saturday, "whose boots" (working title)

Hidden draft. Flag: `/unwritten/?draft=r18-world-b`. Code: `unwritten/js/drafts/r18-world-b.js`. Registered in `js/drafts/loader.js`.

- **No image file is added or changed.** People wear the game's own townsfolk sheets (folksheets.js), each with a set sheet and recolour so nobody twins anybody in the building. Everything new is drawn in code under the 1994 rules: 1 px `#1a1410` ink on whole pixels, flat fills, no anti-aliasing. The only alpha is the game's own ground mark under people and the game's own window glint.
- **Nothing in museum.js is changed or wrapped where the public game's people live.** The curator, the welcome center and the volunteer's "Look something up" menu (and the `Volunteer: What would you like to look up?` prompt the Stories drafts hook) are byte-for-byte the public ones. Tested: Look something up > The first train still gives page 26.
- **Its own state** lives in localStorage under `unwritten-draft-r18-world-b`, tied to the save (`G.started`); every read and write is in try/catch; the game's save is never written. No key is written until you talk or look.
- **Without the flag the file never loads** (tested: never requested; `DRAFT_R18_WORLD_B` undefined).
- **Every line is a stand-in**, marked `(Stand-in.)` in the code and listed below. Everyone is invented and unnamed. No society staff or volunteer is portrayed beyond the game's existing generic curator and volunteer.
- **Coexists with the two public drafts** (the Depot; the page of blanks): both load with the flag, no errors.

## How to reach it
1. Open `/unwritten/?draft=r18-world-b&hour=11&day=sat`, NEW GAME (or CONTINUE).
2. MAP > PLACES > **Historical Society Museum**. Under the flag the ride's caption adds the real hours ("It's open today: Thursday to Saturday, 10 to 4, this time of year." or, outside them, that the south vestibule is open around the clock).
3. Step up into the front door: the foyer line adds Saturday ("Coats on the rack by the door, a newspaper rustling somewhere in the main room, and voices coming up the stair from the lower level.").
4. Take the stair down (the dark well right of the red-runnered stair up). Under the flag the stair lands you at (11, 11) facing the near wall, so at the 1280 desktop (a 12-row view) **the rug, the woman in the purple hat, the boy and the high windows are all in frame** (the public stair lands at (11, 2), where the desktop view can't reach the windows). His dad is at the "made in Antigo" case on the right.

| Try | URL tail |
|---|---|
| Saturday, the whole cast (the exchange) | `&hour=11&day=sat` (boy and dad 10:45-2:45) |
| Saturday afternoon, the woman with a pencil in the research room | `&hour=13&day=sat` |
| Thursday or Friday afternoon, the woman alone downstairs | `&hour=13.5&day=thu` |
| Every day 4-5:30 pm (and Mon-Wed 1-3, Sun 11-3), the woman in the south vestibule (enter by the south door) | `&hour=16.5&day=tue` |
| Morning, the woman in the red hat in the vestibule | `&hour=7.5&day=mon` |
| Evening, a girl waiting for her ride | `&hour=19&day=sat` |
| Night: nobody in the vestibule after 9 pm (the kid is never alone with a stranger late); the rug and the truth still work | `&hour=23&day=sat` |
| The drift | add `&drift=1`, `2` or `3` |

## 1. What changes (under the flag only)
- The **lower level's windows** (the game's own room window: same frame, glass, glint and sill) show what a basement window at lawn level shows: snow banked against the glass (grass May-October), the day or the dark above it, the streetlight's orange on the drift at night, and in the day **a pair of boots going by** every few seconds, drawn as two inked side-view boots 7 px tall that step as they cross (now and then a dog's four legs, 6 px). The other floors' windows are unchanged.
- The ride caption and the foyer's arrival line (above). The museum is still never locked (Christian's open question 4); the draft only puts people in it in the real hours.

## 2. Stage 1, alive: who comes, and what the building is to them
The real hours (the society's site): October-April, Thursday to Saturday, 10 to 4; May-September, Tuesday to Saturday. Closed (a guess, unverified) Dec 24, 25, 31 and Jan 1. The 2021 south vestibule is open around the clock (Clio), so one person at a time steps into it at most other hours.

| Who (when) | Where | What the place is to them |
|---|---|---|
| **A woman in a purple hat** (not tagged; Saturday 10:30-3:30, Thu/Fri 1-3:15; held by the drift until the exchange) | Lower level, a cell below the rug, looking at the middle of the floor | Learned to read in the children's room. "It was the sunniest room in town. A big round rug, and the sun coming in all Saturday afternoon." Her mother left her there Saturdays while she shopped on Fifth. "Now there's a muskie on the wall where the picture books were." |
| **The same woman** (vestibule: 4-5:30 pm daily, Mon-Wed 1-3, Sun 11-3) | South vestibule | On her daily walk, in to get warm; tells the same memory. You can carry the boy's words to her here too. |
| **A boy in a teal hat** (about eight; Saturday 10:45-2:45; on school breaks Thu/Fri 1-3) | Under the high window | Reads the cards to his dad, "on a break", guessing whose boots go by: "You have to guess before they're gone. That's the rule." |
| **His dad** (simply good, never held) | At the "made in Antigo" case | Reads each card aloud, slowly, finger under the words, in his second language: "Saturdays we come here. The cards are short, and nobody hurries you." / "Still people learning to read in it. Me." In the drift he just keeps reading: "Pea... vey. What is a peavey?" |
| **A man with a newspaper** (Catholic; Saturday 10-12:30, Thu/Fri 10-11:30) | Main room, seated on the bench (the old reading room) | Saturday was library day before the building (1897: Tuesdays and Saturdays, the 1922 History p. 41). Came every Saturday from nine until the library moved in 1997. Reads the obituaries first, folds that page into his coat: "That's who I'm praying for this week." Third talk: the 1897 rule, no cards under twelve. |
| **A woman with a pencil** (not tagged, simply good; Saturday 12:30-4, Fri 10-12) | Research room, at the table by the volunteer | Copying the cabin's story out in pencil for her daughter's school report, checking each line against the papers. "Deleglise built it himself" (what she always heard): the National Register papers name five men, so she rubs out "himself" and writes the five names in. Second talk (folded in from the other World draft: the honest record beside the corrected memory): her mother always said forty settlers came to the first Mass; nothing gives a number, so she rubs out forty and writes only UNKNOWN. (Round 18 council: the Techno-Puritan "checking my assistant's summary" device repeated r5-world-south, so she is no longer a Techno-Puritan; this draft now has no Techno-Puritan voice.) |
| **A woman in a red hat** (Jewish; mornings 6:30-9:45, Mon-Wed to 11) | South vestibule | Once round the block, then in to read what's on; two fingers to the door frame on the way out: "Forty years my hand has gone up at every door. There's nothing on this one. My hand doesn't mind." |
| **A girl waiting for her ride** (6-9 pm) | South vestibule | Reads a snowshoe-trail brochure front and back. "I've never been downstairs in here. Is it good? Maybe I'll come in some Saturday when it's open." |
| **A man walking home from work** (5:30-6 pm) | South vestibule | "Got my first library card in this building. Lost it the same year." / His dad, who worked nights, dropped him here Saturday mornings and slept in the truck. |

**The exchange (consent first).** It plays right after the telling whenever the boy is downstairs (if not, the next time both are, as soon as you are down there with them). The guessing lines show in a box at the top of the screen and the camera sits low, so the two of them under the window stay in view; when the box closes the picture holds about 3 seconds, nothing to press, while a pair of boots goes by in the window above them.

 Hear the woman's memory; talk to the boy twice; **"Ask: 'Okay if I tell the lady in the purple hat?'"** ("...Okay. Tell her the dog one was the best."). Then tell her, downstairs or in the vestibule: "...Boots." For the first time she looks at the walls: "We did that. Saturdays, waiting for my mother. Her boots were green rubber, with a buckle... I forgot the window was all the way up there." If he is there she walks to the window and they guess together ("Mailman." / "That's a DOG." / It was a dog.); if not, it plays the next time both are downstairs, once. **Later and elsewhere, once:** in the vestibule she says she looked at the little windows from outside, "Somebody's feet, to them," and goes home. After the exchange the drift can no longer hold her.

## 3. The door (the drift): the rug nobody put there
- **Stage 0, every hour:** a round braided rug on the lower level's tile, faded crayon colours. Close up the braid is one line of handwriting coiled from the middle out (drawn: a spiral seam of ink broken into little words). Menu: **Leave it** (first; 8 presses of A leave the drift at 0, desktop and phone), Read the braid, Sit down on it, Tell it about the owl and the pussy-cat, and either "Something about it is wrong" (no answer handed over: in the day a boot-shaped shadow crosses the tile at your feet, then another; at night a thin line of orange lies along the floor) or, once you have looked out a real basement window, **"The window is up at the snow."**
- **Feeding it** (reading or sitting), each a stage:
  1. the rug warms and grows; a long slant of bright, clear gold light lies across the floor from the high window, though the window is half buried in snow and what comes through a drift is grey (in summer: half grass, green and dim); the woman sits down at its edge (drawn seated); the boy sits in the middle: "Is it story time? When does it start?"
  2. low shelves of picture books rise along the back wall in front of the plow, the milk cans and the canoe (drawn; their looks change); the stair down from the foyer glows warm; the newspaper man upstairs smells paste.
  3. the whole floor and the windows go gold; at the rug's top edge **a small wooden chair, facing it, empty** "the way a chair waits for whoever is going to read" (it blocks its cell). The braid reads only "Once there was a room. Once there was a room."
- **Lesser fiction:** Edward Lear, "The Owl and the Pussy-cat" (1871, public domain; "went to sea in a beautiful pea-green boat"). The rug draws in to a doormat, cool, still; the gold goes out. Reading it again feeds it.
- **The truth is the player's own look:** face any lower-level window: "up at the top of the wall, level with the lawn... It is a basement window. To see out of it you have to look up." (At stage 1+ it adds that the gold light isn't coming through the glass.) Then at the rug: "No light ever came down here like that, not through a drift." The line unwinds to tile; shelves sink; the chair goes. Up to two people there recognise one real thing: the woman ("It was a basement... It was cold down here, and you couldn't see the sky... I loved it anyway." or, after the exchange, "Boots... We guessed whose boots."), the boy ("FEET"), the dad ("Pea-vey," and gets it right). Works at any hour (tested at 11 pm Saturday, alone).
- **Never held:** the dad, the newspaper man, the woman with a pencil, anyone tagged, and the woman herself once she has stood under the real window.

## 4. The door for the Stories side
`window.DRAFT_R18_WORLD_B`: `door.hooks` (replace the rug's look), `door.drawHooks` (draw into the rug overlay), `door.onFeed`, `door.onSolved`; `rug` and **`chair`** (stage 3: the reader's chair, empty: a Story Weaver can seat the voice that reads forever in it); `arrive({drift})` puts the player at the foot of the stair facing the rug; `drift` get/set; `state`, `clock`, `open`.

## Sources (every Antigo fact) and what is unverified
- **claude/historical-society.md** and **museum.js** (themselves from the 1978 National Register nomination, Clio's 2022 walking tour and the society's site langladehistory.org): the 1905 Carnegie library; the children's room in the basement in the 1960s; the library moved out in 1997; the 2021 south vestibule open around the clock; the hours (Oct-Apr Thu-Sat 10-4; May-Sep Tue-Sat); the five builders of the Deleglise cabin (Sophie Deleglise Leslie's account, in the nomination); the lower level's plow, milk cans, canoe, peavey and muskie.
- **Dessureau, History of Langlade County (1922), p. 41** (public domain; already in the game): the first free library, 1897, "open two times a week, Tuesdays and Saturdays", and "No cards issued to children under 12".
- **Edward Lear, "The Owl and the Pussy-cat"**, Nonsense Songs (1871), public domain.
- **Which wall the windows are on:** museum.js lays every museum floor out with the front at the bottom, and the building faces east onto Superior Street, so the lower level's drawn windows are on the east (Superior) wall. Low December sun could reach an east window early in the morning, so the drift's wrongness no longer rests on "no sun in December": it is clear gold light coming through glass half buried in snow.
- **Unverified / invented:** everything about the people; that the 1960s children's room had a round rug or any sun (it is her memory, and the draft's point is that it didn't); the holiday closures; school-break dates; that boots are visible from the lower level's windows from inside (the windows are high and at lawn level per the nomination's basement; exact sightlines are a guess); the near-wall windows' exact places (museum.js stand-ins).

## Questions for Christian
0. **Please decide (flagged plainly):** the rug's dream (a sunny room where "somebody always came back for you", said in the braid's first reading) sits close to your own first memory in claude/why-antigo-and-love.md. It is used as a theme only, never as you or anyone in your life, but it is near enough that you should decide whether it stays. Also: **the empty reader's chair** at stage 3 echoes the empty chairs in r10 and r12; say if you'd rather it were something else.
1. Is the children's-room memory (a woman who learned to read downstairs in the 1960s) one you'd keep, and would you rather she be a man, or someone you know of (with consent, first name only)?
2. The dad reads English slowly as a second language; keep, change, or give him his own tradition-in-act?
3. Should the museum lock outside its hours now that people keep them (your open question 4)?
4. "Santa at the historical museum on weekends" in December is in the game's almanac (Chamber, 2025-26): left out here because 2026's days are unverified. Want it?

## Art waiting (ChatGPT, when the Painter's style guide is approved)
- **The rug (drift prop, three sizes):** "A round braided rag rug seen from a 3/4 top-down JRPG camera, 1994 SNES/FF6 style, 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading per colour, palette #c0483a/#9a3a30, #e0b048/#b88a30, #4a6aa8/#3a5488, #ece0c0/#cabca0, light from the lower right. The braid's seam is one continuous line of tiny looping handwriting spiralling from the centre (no readable letters). Sizes 60x40, 80x56, 116x80 px on flat magenta #ff00ff. Never: text, logos, faces."
- **The reader's chair:** "A child-sized wooden reading chair, front view, 12x18 px, same rules, wood #8a5a30/#a8703c/#6a4224, on magenta."
- **Lower-level window views:** "Inside view of a basement window at lawn level, 20x14 px glass: snow banked to half height (#eef2f4/#d0dae2), grey-blue day above (#9ab8d0); a night version (#232a3a, snow #6a7080, a 1 px streetlight line #c8945a); a walk cycle of two winter boots crossing, 4 frames. Never: faces, text."

## Every stand-in line (all marked `(Stand-in.)` in the code; a few splice a seasonal word: snow/grass, boots/shoes)
1. She is standing under the high window beside the boy, on her toes, looking up at the 
2. "I'd remembered sun down here. You can hardly see the sky from down here. You can see feet." She laughs. "I forgot all about the feet."
3. "When this was the library, this was the children's room. Right here. I learned to read about where you're standing."
4. "It was the sunniest room in town. A big round rug, and the sun coming in all Saturday afternoon. I can still see it." She is looking at the middle of the floor, not at the walls.
5. "That one's a mailman." She squints. "No. Mailmen walk faster."
6. "My mother left me down here Saturdays while she did her shopping on Fifth. I don't remember waiting for her. I remember the sun."
7. "Now there's a muskie on the wall where the picture books were." She shakes her head, smiling. "A muskie."
8. "The new library's fine. I go. But this is where I learned. You don't forget where you learned."
9. She is sitting at the edge of the gold rug with her hands in her lap, smiling at the middle of it. She doesn't look up when you talk.
10. "I walk past every day. I come in here to get warm and read what's on." She nods at the door through to the building. "The children's room was downstairs, when this was the library."
11. "The sunniest room in town. A big round rug, and the sun coming in all afternoon."
12. "Saturdays, when they're open, I go down and stand there a while." She buttons her top button. "Silly."
13. "I walked by on the lawn side last night and looked at those little windows from outside. Somebody'd left a lamp on downstairs."
14. She buttons her coat to the top. "Well. Somebody's feet, to them." She goes out into the cold, toward home.
15. "She's good at boots. She's not good at dogs."
16. "I read the cards to my dad. He reads slow in English. I read fast. Now I'm on a break."
17. He is on his toes under the high window, looking up. "You can see FEET from down here."
18. "That one's a DOG. 
19. "I'm guessing whose 
20. "You have to guess before they're gone. That's the rule."
21. He has sat down on the gold rug, cross-legged, facing the middle. "Is it story time?" he asks nobody. "When does it start?"
22. He reads the card on the case out loud, slowly, his finger under the words. "Made... in... An-ti-go."
23. "He reads fast. I read slow. In Spanish I read fast." He laughs. "Saturdays we come here. The cards are short, and nobody hurries you."
24. "The lady at the desk says this building was the library before. So." He taps the card. "Still people learning to read in it. Me."
25. He looks over at his son under the window. "Every week, the window. Every week I say, come read me the fish. Every week, the window."
26. He keeps reading, slowly, his finger under the words, as if the gold light were any other light. "Pea... vey," he says. "What is a peavey?"
27. He is sitting on the bench with the paper open. "Saturday was library day in this town before there was a building. The first one opened Tuesdays and Saturdays. It's in the old History."
28. "I came every Saturday from when I was nine until they moved it, in '97. I still come. The building doesn't seem to mind."
29. He reads the obituaries first, slowly, then folds that page small and puts it in his coat pocket. "That's who I'm praying for this week." He shakes the paper straight. "Then the box scores."
30. "'No cards issued to children under twelve.' It's in the old History, from 1897." He snorts. "By my time they'd thought better of it. I got mine at nine and nobody stopped me."
31. He lifts his nose. Warm air is coming up the stair from the lower level. "Paste," he says. "Funny. Smells like paste." He goes back to the box scores.
32. She is copying the cabin's story out in pencil for her daughter's school report, checking each line against the papers the volunteer brought up. "I wrote down what I always heard: Deleglise built it himself."
33. She finds the National Register papers. Five men put those logs up, and they are named. She rubs out "himself" with the end of the pencil and writes the five names in, one under the other.
34. The next line is what her mother always said: forty settlers came to the first Mass in the cabin. She looks through the papers, then the old History, then the papers again.
35. Nothing gives a number. She rubs out forty, and doesn't write a better one. In its place, small and neat: UNKNOWN.
36. She is checking the next line.
37. "Every morning, once round the block, then in here to read what's on." She reads the posters one by one, all the way to the bottom.
38. On her way out she touches the door frame with two fingers, at shoulder height, without looking.
39. "At home there's a mezuzah on the door frame. Forty years my hand has gone up at every door." She shrugs. "There's nothing on this one. My hand doesn't mind."
40. "Waiting on my ride. My mom's always a little late, it's fine." She is reading a brochure about snowshoe trails, all of it, front and back.
41. "I've never been downstairs in here. Is it good?" She thinks about it. "Maybe I'll come in some Saturday when it's open."
42. "Walking home. I stop in here for the warm." He holds his hands out the way you would at a stove. "Got my first library card in this building. Lost it the same year."
43. "My dad worked nights. Saturday mornings he'd drop me here and sleep in the truck out front. Best deal either of us ever made."
44. He looks over at her, then back up at the window, and thinks about it until a pair of 
45. "...Okay. Tell her the dog one was the best."
46. "...
47. She is quiet a while. For the first time since you met her, she looks at the walls instead of the middle of the floor.
48. "We did that. Saturdays, waiting for my mother. Her boots were green rubber, with a buckle. I'd have known them anywhere." She laughs, surprised. "I forgot the window was all the way up there."
49. "Saturday, then. I'll go and look."
50. "You have to guess before they're gone."
51. "I know the rule." She goes up on her toes. "Grandpa."
52. "Lady with groceries."
53. "...Mailman."
54. "That's a DOG."
55. It was a dog. They stand under the high window a long time, side by side, looking up at the 
56. Round and round, in a small looping hand: "Once there was a room where it was always Saturday, and the sun came in all afternoon, and somebody always came back for you."
57. Further in, the same hand: "You never have to go up the stairs. You never have to get big. Sit down. It's about to start."
58. "Once there was a room. Once there was a room. Once there was a room." It never gets past the first line.
59. The rug grows warm, warmer than anything on a tile floor has a right to be. A long square of gold light lies across the floor from the high window
60. Nobody is down here to see it. The light lies there anyway.
61. Low shelves come up along the back wall, full of picture books with their spines out. The plow and the milk cans and the canoe are behind them somewhere.
62. The floor goes gold, all of it. The high windows fill with gold. At the top of the rug a small wooden chair is standing, facing it, empty, the way a chair waits for whoever is going to read.
63. A small braided rug between the old cameras, the size of a doormat now. It is cool. The handwriting in the braid has gone too small to read.
64. A round braided rug lies on the tile, faded the colour of old crayons. Nobody has put a rug anywhere else down here.
65. Close up, the braid isn't braid. It is one line of handwriting, coiled round and round from the middle out.
66. The rug is warm and bright now, and the gold light lies across it from the high window.
67. The rug is bigger than it was. Picture books look down at it from the low shelves.
68. Gold floor, gold windows, the rug in the middle, and the small chair at its top edge, waiting for a reader.
69. It has nothing new to say. It waits.
70. You sit down on it, cross-legged. Up close the line of handwriting goes round you and round you. It is very quiet down here. You could stay.
71. You tell it the one about the Owl and the Pussy-cat, who "went to sea in a beautiful pea-green boat," and sailed away for a year and a day, and came ashore, and danced by the light of the moon.
72. The rug listens all the way to the end. Then it draws in, smaller and smaller, until it is a little rag rug the size of a doormat, and lies still. The gold goes out of the light.
73. You can't say what yet. It looks exactly the way she says it looked.
74. While you stand there, you notice a thin line of orange lying along the floor at your feet. It doesn't move.
75. You remember the real window: up at the top of the wall, level with the lawn, with 
76. No light ever came down here like that, 
77. The line of handwriting comes loose from the middle and unwinds, round and round, thinner and thinner, until there is only tile.
78. The low shelves sink back into the floor. The plow is there, and the milk cans, and the canoe.
79. The gold goes out of the windows, and the small chair is gone. Through the glass, up at the top of the wall, the 
80. "
81. She looks up at the real window for a long time. "It was a basement," she says. "It was cold down here, and you could hardly see the sky." She laughs a little. "I loved it anyway."
82. "FEET," he says, already back under the window.
83. "Pea-vey," he reads, slowly, and gets it right.
84. The plow, the milk cans, the muskie on the wall. Up at the top of the wall, the window, and the 
85. The window is up at the top of the wall, level with the lawn outside. 
86. A pair of 
87. Nobody goes by. The light down here comes in thin and sideways, along the top of the 
88. The window is up at the top of the wall, black now, with the 
89. It is a basement window. To see out of it you have to look up.
90. Behind you the gold light still lies across the floor, coming from this window. It doesn't come through the glass. It isn't coming from anywhere.
91. A small wooden chair, the size for reading aloud to people sitting on a rug. Nobody is in it yet.
92. A low shelf of picture books, spines out, standing in front of whatever was here before. You can't see past it.
93. Stairs down to the lower level. Warm light is coming up them, and a smell like paste and crayons.
94. It's open today: 
95. The museum keeps 
96. Saturday. Coats on the rack by the door, a newspaper rustling somewhere in the main room
97. A quiet weekday hour. The floorboards tick.


## Tests (Playwright + Chrome, worktree served on 8822)
- **Desktop 1280x800 and phone 390x844 (touch):** zero page and console errors with the flag (and the two public drafts), `DRAFT_R18_WORLD_B.err` empty. Played: the ride caption, the foyer, the newspaper man, the woman twice, the boy twice and the consent ask, a window look, the tell, her walk to the window and the scene, 8 presses of A at the rug (drift stays 0), Sit / Read / Sit to stage 3, the foyer stair at stage 3, the truth from stage 3, then the volunteer's Look something up > The first train (unchanged).
- **A quarter-hour sweep** (test-only clock) of a Saturday, Thursday, Tuesday, Sunday, Christmas Day (closed) and a July Tuesday matches the tables; each floor drawn at seven hours with no errors. Night (11 pm Saturday): the man walking home in the vestibule; the window look and the truth from stage 2 work alone.
- **The lesser fiction** sets the drift to 0 and leaves the doormat; **the vestibule "later" line** plays once and she goes home.
- **Saves:** a save made without the flag on the lower level at (12, 8) (the woman's own spot) CONTINUEs to the same cell with the flag and without it, desktop and phone; after CONTINUE and saveGame the save is identical (time excluded); no r18 key is written. She stands one cell aside.
- **tools/check/smoke.py against 8822:** identical to the round's smoke-before.json (13 pages).
- **No fight** in this draft.
- **After judging (winner fixes):** re-run at both sizes with zero errors: the full play-through, mashing A at the rug (drift stays 0), the quarter-hour sweep, the old save CONTINUEs to (12, 8) with and without the flag (save identical, no draft key), no flag = file never requested, smoke.py identical (13 pages). The UNKNOWN line plays on the red-pencil woman's second talk; the boots read at 1280.
- **After the council:** re-run at both sizes with zero errors: the full play-through (mashing A at the rug leaves the drift at 0), the stair landing at (11, 11), the exchange with the top box and the held picture (input waits about 3 s, then walking works), the quarter-hour sweep (nobody in the vestibule 9 pm-6:30 am), the old save CONTINUEs to (12, 8) with and without the flag (save identical, no draft key), no flag = file never requested, smoke.py identical (13 pages).
- **Before/after:** `unwritten/assets/drafts/r18-world-b/before-after/` (the lower level before and after at Saturday 11:12, desktop and phone; the pair under the window; drift 2 and 3).
