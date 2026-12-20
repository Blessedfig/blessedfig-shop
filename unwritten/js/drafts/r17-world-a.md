# r17-world-a (round 17 winner): Water Tower Park and the Waterworks on a December weekday, "turn at the bird" (round 17, World of Antigo)

Hidden draft. Flag: `/unwritten/?draft=r17-world-a`. Code: `unwritten/js/drafts/r17-world-a.js`. Registered in `js/drafts/loader.js`.

- **No image file is added or changed.** Everything new is drawn in code under the 1994 rules: 1 px `#1a1410` ink on whole pixels (stepped lines, no curves), flat fills, no anti-aliasing, no alpha smears.
  - The only alpha used is the game's own ground mark (`rgba(0,0,0,.22)`) under people.
  - Overlays on the Robin's tank are drawn into small offscreen canvases a pixel at a time and stamped with smoothing off.
- **Its own state** lives in localStorage under `unwritten-draft-r17-world-a`: who you talked to, what you know, the drift stage, solved, told and the walk home. It is tied to the save it was played in (`G.started`), every read and write is wrapped in try/catch, and the game's save is never written.
- **Without the flag the file never loads**, and the public game is unchanged.
- **Every line of story and NPC text is a stand-in** for Christian to rewrite. Each is marked `(Stand-in.)` in the code and listed below. Everyone is invented and unnamed.
  - No staff of the water utility, the city or the school is anyone real. The "man in a utility coat" is a generic role, like the game's own "Operator" inside the Waterworks.
  - Nothing is drawn on any building's front. The Waterworks room is untouched.
- **It coexists with the two public drafts** (the Depot in Christmas week, and the page of blanks). Both load with the flag, with no errors.

## How to reach it
1. Open `/unwritten/?draft=r17-world-a&hour=9.2&day=tue&nosnow`, then NEW GAME (or CONTINUE an old save).
2. Go to MAP > PLACES > **Water Tower Park**. Under the flag the ride lands on the park's Graham Avenue edge, at (851, 779), facing up.
   - The Robin's tower is in view at the upper left, with the whole Robin on desktop and the whole tower on a phone.
   - On desktop (9 rows tall) the camera eases up about two rows while you stand near the landing, so the whole ball shows.
   - North Elementary is across Graham, and the Waterworks is behind you on the right.
   - The postcard lies in the snow two steps down and one left.
   - The public ride lands at the Waterworks door with the tower off screen.

| Try | URL tail |
|---|---|
| Morning: the old man with his back to the tower | `&hour=9.2&day=tue&nosnow` |
| The kids going into North | `&hour=7.8&day=tue` |
| The stroller and the beads | `&hour=10.8&day=tue` |
| Noon, early afternoon: the man at the Waterworks walk (walk down to the door) | `&hour=12.5&day=tue` |
| A quarter past three: the old man and his granddaughter (the exchange) | `&hour=15.3&day=wed&nosnow` |
| Sunset: the last light on the ball (drawn) | `&hour=16.18&day=tue&nosnow` |
| After school: the runner who tags the steel | `&hour=17&day=tue` |
| Evening: a man and his dog | `&hour=19.5&day=tue` |
| Night: nobody; the tower dark against the sky | `&hour=23&day=tue` |
| Saturday or Sunday: the old man and the girl in the park (also 1:30-4 pm) | `&hour=10.5&day=sat` or `&hour=14.5&day=sun` |
| A school day before supper: the pair's walk round the park | `&hour=16.5&day=tue` |
| Sunday: the old man after church | `&hour=12.2&day=sun` |
| The drift | add `&drift=1`, `2` or `3` |

## 1. What changes in the world (under the flag only)
- **The old tower on legs is no longer drawn standing.**
  - Christian, Nov 13: "the old tower on legs was torn down."
  - The game's data still carries it (FURN.WT, kind `legs`, at 850.3, 768, from the 2017 survey), so the public game still draws it north of Graham. The flag takes it out of the props and the town map.
  - Present-day Antigo has only the Robin's tower here. The old one comes back only as the drift's drawing.
- **The PLACES ride lands facing the Robin** (above). One step down and left is the park, and the Waterworks door is a few steps south-east.
- **The tower's look line is replaced** for the Robin's tower only. The public line says the tower was measured "by the county's 2017 laser survey", but the city's own bid notice puts this tank's construction in 2023-24 (see Sources). The flagged line gives no height.

## 2. Stage 1, alive: who comes, and what the tower is to them
People walk sub-cell along their routes, step around you if you stand in the way, stop and turn to face you when you talk, and give a second set of lines (some a third).

| Who (when) | Routine | What the tower is to them (stand-ins) |
|---|---|---|
| **Two boys** (school days only, 7:42-8:06) | Along the park walk, across Graham, in North's door | "My brother says the bird lives in the high school and comes out at night... That's not true. Right?" / "We're late. We're not late. We're almost late." |
| **A man in a utility coat** (school days 7:00-8:36 and 12:00-2:15; Saturday 8:30-9:06; never held by the drift) | Stands with his ear flat against the Waterworks wall, listening to the pump, then checks the door (a ring of keys drawn at his belt) | "Pump's running. Hear it? Like a cat that won't quit." The tower is the town's pressure: wells, pumped up, the weight pushing down on every tap; it fills at night and draws down by day; moving water doesn't freeze. "Put your hand on it sometime. Cold all the way through." Third talk: 150,000 gallons, then 200,000, and: "City kept its robin, you know. The one on the south side. And the roof, and some of the legs. Going to make a pavilion out of them someday, with a plaque. Where, nobody's said yet." |
| **An old man in a red plaid coat** (Lutheran; school days 8:45-10:18; Sunday 11:48-12:42) | Stands at the park edge **with his back to the Robin**, facing where the old one stood | "Four legs and a pointed hat. I could see it from my mother's kitchen window..." "Had a robin on it too, south side, looking at town. They took it down. Put up the ball." / "I come back into town from anywhere and I look for it... for one second I don't know where I am. In my own town." / "Ninety-some years that old one stood." Psalm 121:1 (KJV), "Hills. In Antigo. We had the tower." |
| **A woman with a stroller** (Muslim; school days 10:15-noon; never held) | Laps of the park | Walks the baby to sleep past the bird. "Look for the big bird with the A on its shirt," she tells her mother in Milwaukee. Second talk: tasbih beads, Subhan Allah thirty-three times, "once around the park is about thirty-three." "Now the man who listens at the Waterworks wall waves. The grandpa nods." |
| **The old man again** (school days 2:15-3:33) | Across Graham from North's door, early | "Waiting on my granddaughter. Quarter after three. I'm always early." |
| **His granddaughter**, second grade, purple hat (school days 3:12-3:33 at pickup and 4:15-5:15 on a walk round the park with him; any other day, him too, 10-11:30 and 1:30-4) | Out North's door at a quarter past, across Graham, stands with him | "That's my bird. If I get lost I look for my bird, and then I know where school is." / "Grandpa doesn't like my bird. He liked the old one. It had LEGS... I think it walked away." |
| **A woman in scrubs under her coat** (Catholic; school days, whenever the real sun is between about 6° up and just below the horizon, so about 3:40-4:35 in December) | Stops between home-care visits and looks up | "Watch the ball. It's the last thing in town the sun lets go of." The pink on the ball is **drawn**: a two-tone crescent on its lower-left (the sun sets in the south-west), only while the sun is that low. Second talk: a Glory Be when the light goes off the ball, "a mittened hand flat on her coat", and she doesn't look away until it's grey. Never held by the drift. |
| **A high-school runner** (school days 4:30-6:15; Saturday 9:30-10:15) | Laps; stops at the tower's foot and slaps the steel | "Coach says pick something and run to it. I pick the bird." "It's always cold. Like, always." / "When the bus comes back from a meet, everybody on the bus looks for it. Nobody says anything." |
| **A man walking a dog** (every evening, 6:15-8:30) | Laps; the dog sniffs the tower's foot | "Every dog in town signs in here." / "You can't see the bird, but you know it's up there. Like your own house in the dark." |

- **Night** (8:30 pm to 7 am): nobody out. The tower look says the Robin is a dark round shape you know is there. Between sunset and real dark (the sun 0° to 6° below the horizon) a dusk line plays instead: "In the last of the light the tower is a grey shape..."
- **Saturday, Sunday and school breaks:** the old man and the girl are in the park 10-11:30 and 1:30-4 (he stands at his spot, she walks circles near him), so the exchange can be played most of the day. The utility man checks in on Saturday morning; the runner comes Saturday morning; on Sunday the old man also comes alone after church.
- **School breaks** (unverified dates: winter break Dec 23-Jan 1, summer June-August): no boys going into North and no 3:15 pickup. The pair keep their weekend hours instead.
- **Sunday:** only the old man, after church, and the dog in the evening.

**The exchange (consent first, then two people going together).**
1. On a second talk, the girl says her grandpa doesn't like her bird.
2. **Let it be** comes first. Then: **Ask: "Okay if I tell your grandpa what you said?"** She thinks, then: "...Okay. Tell him it's a nice bird. Tell him it's a ROBIN. He keeps saying 'the ball.'"
3. The old man then offers **Let him be** or **Tell: "She finds her way by the bird."** He turns around for the first time, looks up at the Robin, and says: "When she's lost... Huh. A robin."
4. If she is there:
   - "Grandpa! That's my bird!" / "I know it. Show me the way home from here." / "You KNOW the way." / "Show me anyway."
   - They go off down Graham together, hand in hand, her pointing.
5. If you told him in the morning, the same walk plays once, the next time both are out (3:15 on a school day, or Saturday morning).
6. **After:** in the mornings he stands facing the Robin ("Seventy-some years I looked for four legs. Same water up there, I suppose."; "'I will lift up mine eyes.' He does. 'Getting a crick in my neck.'"). She says: "Grandpa said ROBIN. He said it right!"
**The kept robin (folded in after judging).** The old tower carried a red robin too. When it came down in March 2025 the city kept that robin, the roof and some of the legs for a future pavilion with a plaque, location undecided.
- The utility man says so on a third talk.
- After that the old man offers **Let him be** or **Tell: "The city kept its robin. And the roof."** It's a public fact, so no consent is asked.
- He answers: "...Kept it?" / "A pavilion. Well. Somebody down there has some sense." He stays a while longer, looking across Graham.
- This is the real record answering his longing, beside the girl's bird (which answers it from the other side).

- Nothing is counted or rewarded. Mashing A never carries anyone's words: every choice puts "Let..." first.

## 3. The door (the drift): the postcard nobody sent
**What it is.** A picture postcard lies face down in the snow at the park's Graham Avenue edge, (850, 781). It is public ground, not on any front, and it is there at every hour and in every season. Face it and press A to open its menu. You stop at it the way you stop at a person, so you can't walk onto it.

**Leave it** comes first, so mashing A never feeds it. Checked: 8 A presses on desktop and 8 taps on the phone's A left the drift at 0.

| Choice | What happens |
|---|---|
| Leave it | Nothing. |
| Turn it over / Read it again (+1) | The old tower in ink; "It's just like it was. Wish you were here." Then "Nothing has to change. Come and stand where you stood." |
| Stand where you stood (+1, from stage 1) | "You go and stand under the drawing, between its legs... You could stay." |
| **Stage 1** | Beside the Robin's tower, between it and the Waterworks, the old tower stands again: four legs, cross-braced, a tank and a pointed hat, drawn in 1 px pen lines on the air, about 155 ft tall (WJFW). You see the snow through it. The old man takes his cap off and stands under it. |
| **Stage 2** | The drawing fills in paper-white and shades itself (ink hatching on its right third). Over the Robin's tank, cross-hatching covers the bird. The girl: "Grandpa, where did my bird go?" The runner can't find the bird to tag. |
| **Stage 3** | The park's snow is hatched in ink like an old engraving (ground layer only, under everyone). Nobody in it moves. |
| Tell it about the old street lamp (the lesser fiction: Andersen, "The Old Street Lamp", 1847, paraphrased) | The drawing "sits down, sort of": it thins to pencil lines, half as tall, and keeps still beside the Robin's tower, "like a lamp somebody kept". People go on with their day. The small cost is that it stays. |
| Something about it is wrong (hint) | "The real tower is right there. Go and find out something about it that a picture couldn't tell you. The runner who tags it, or the man at the Waterworks door, could tell you how." |
| **It held water. A picture doesn't.** (once you've done it) | The truth. |

**Reality is the player's own act, and only that opens the truth.**
1. Face the foot of the Robin's tower and press A (for example, stand at (849, 786) facing left).
2. Choose **Put your hand on the steel**: "It is colder than the air, cold all the way through, the deep kind of cold a full thing has. Somewhere above your head the town's water is standing in the dark, holding up every tap in Antigo. It doesn't need anybody to remember it. It only needs to be full."
3. The runner and the utility man tell you about it, but talking to them does not unlock the truth.

It works at any hour and in any season. Out of the snow season the steel is "cool... the way a full thing is".

**What the truth does.**
- "A drawing doesn't hold anything."
- When that line is on screen, the drawing's pen strokes come loose and fall, and halfway down they turn to snow (or light).
- The hatching "slips down off the Robin's tank and runs off the bottom of the ball like meltwater." The park's engraving "comes apart into what was really there: a sled's two runners, a dog's zigzag to the tower and back, the stroller's tracks going round and round."
- The postcard becomes a blank grey scrap.
- The first two people out each recognise one real thing:
  - The old man: "There you are." (if told), or he nods once at where the old one stood: "All right."
  - The girl: "There's my bird!"
  - The runner: "Tag."
  - The woman in scrubs: "Glory be."
  - The dog walker: "Come on, girl."
  - The boys: "BELL!"

**The pull never speaks through a tradition-tagged figure, and never holds the simply good.**
- The old man (Lutheran) is held, but shown only in narration. His nostalgia is what the drift pulls on.
- The simply good stay free:
  - The woman in scrubs (Catholic) looks at the drawing once, then back at the real light on the ball, and says her Glory Be as on any day.
  - The stroller woman (Muslim) keeps her laps and her beads.
  - The utility man goes back to work: "Water's still got to go out."
- Only untagged people speak while held: the girl, the runner, the boys and the dog walker.

**Hooks: `window.DRAFT_R17_WORLD_A`**
- `place`, `card`, `tower`, `ghost`, `landing`
- `drift` (live get/set 0..3), `solved`, `state()`, `clock()`
- `arrive({drift})`: out of any room, in walk mode, at the landing
- `door.hooks`: fn(state, drift) returns lines that replace the postcard's look
- `door.drawHooks`: fn(x, top, base) draws over the drawing
- `door.onFeed`, `door.onSolved`

## Sources (every Antigo fact) and what is unverified
- **The place:** the game's own data.
  - Water Tower Park (PL), the sphere tower with Christian's Robin at (848, 786) (FURN.WT), and Antigo Waterworks, 520 1st Ave, door (855, 790) (BLD).
  - North Elementary, 506 Graham Ave, doors on Graham (BLD).
- **North Elementary, 506 Graham Ave, grades 2-4** (305 students, 2025-26): SchoolDigger, https://schooldigger.com/go/WI/schools/0036000042/school.aspx. The granddaughter is in second grade.
  - **Unverified:** the bell times (in at about 7:50, out at about 3:15) are invented. Christian, please check.
- **The old tower: built 1930, replaced.** WXPR / WAOW, "Antigo working to replace an aging water tower" (Sept. 27, 2022), https://www.wxpr.org/politics-government/2022-09-27/antigo-working-to-replace-an-aging-water-tower: the tower under consideration was built in 1930, the city has two towers, and the plan was a bigger tower.
- **150,000 gallons on legs, then 200,000.** The city's bid listing "Elevated Storage Tank and SCADA System Replacement" (bid Feb. 6, 2023; start Apr. 10, 2023; est. completion May 15, 2024), via ConstructConnect, https://projects.constructconnect.com/details/6099397-elevated-storage-tank-and-scada-system-replacement&find_loc=WI-54409:
  - a new 200,000-gallon elevated tank at "Well Station No. 15";
  - "a 150,000-gallon legged elevated storage tank to be decommissioned and demolished".
  - **Unverified:**
    - that Well Station No. 15 is this park;
    - the exact year the old tower came down;
    - that the 1930 tower (WXPR) and the legged 150,000-gallon tank (bid) are the same tower. Both are very likely, and both fit Christian's Nov 13 note.
- **The old tower's height, robin and demolition:**
  - WJFW, "Nearly century-old Antigo water tower demolition started" (March 2025): about 155 ft, the drawing's height.
  - The Antigo Daily Journal (March 26, 2025): demolition began that Wednesday.
  - Both sources: it carried a red robin on its south side, and the city kept the robin, the roof and some legs for a future pavilion or plaque.
  - Checked by the round's judges. The URLs are not in hand here, so add them before merging.
- **Its age is contested.** WXPR says built in 1930, and the Journal's "98 years old" in 2025 points to about 1927, so every line says "ninety-some years" and no year.
- **Where the old one stood.** "Across Graham" comes from the game's data (the legs tower at 850.3, 768, from the 2017 survey). It is unverified on the ground.
- **The utility:** groundwater only (100%), 7,780 people served, 3,895 connections. Wisconsin DNR drinking water system record, Antigo Waterworks PWS 73400866, https://apps.dnr.wi.gov/dwsportalpub/DS/View/147425. The game already says the waterworks softens and disinfects well water (DNR permit WI-0066672, summon.js).
  - **General, not Antigo-specific (flag):** towers fill at night when demand is low and draw down by day; water kept moving resists freezing; a full steel tank stays cold through.
- **The Robin is the high school's mascot** (the Antigo Red Robins, as in Christian's own art), and Christian, Nov 13: "the new sphere tower carries the Robin". The girl's "You have to be in high school" is a child's line.
- **The sun:** the game's own sky (SKY.elev). On Dec 19 in Antigo the sun sets about 4:17 pm in the south-west (round 12's NOAA-checked figures). The pink is drawn only while the sun is between 4° up and 1° below the horizon.
- **Traditions, in their own words:**
  - Psalm 121:1, KJV ("I will lift up mine eyes unto the hills"), public domain.
  - Subhan Allah, thirty-three times on the beads (tasbih), a common practice.
  - The Glory Be (traditional).
  - Andersen, "The Old Street Lamp" (1847), paraphrased, public domain.
- **Invented:** every person, routine and hour; the stroller woman's move in August; the runner's coach; "once around the park is about thirty-three".

## What Christian must decide
1. **The legs tower in the public game** (left as it is here, for you and the GIS lane). It is still drawn standing north of Graham (FURN.WT), and the look line says "by the county's 2017 laser survey" about a tank built in 2023-24. Take the legs out of the public data, and drop the survey phrase for the Robin's tower? This draft removes it only under its own flag.
2. **The PLACES landing** for Water Tower Park: facing the Robin from the Graham edge, as here, or keep the Waterworks door?
3. **Where did the old tower really stand?** Across Graham, by North (as the data has it), or in the park?
4. **Is the old man's Psalm right for him,** and the beads for the stroller woman? Is "the man in a utility coat" acceptable as a generic utility worker, or should it be a passer-by?
5. **North's bell times,** and whether second graders come out the Graham Avenue door.

## Art waiting (ChatGPT, when the Painter's style guide is approved)
1. **The old man in a red buffalo-plaid coat**, an elder winter walk sheet: 4x4 grid on flat magenta, the kid's pixel size, elder height from the art-pipeline table, 1 px #1a1410 outline, flat 3-tone shading. He has a brown cap with ear flaps and a red scarf, holds a cap in one hand in the "held" frame, and has no logos. (It is now the elder winter sheet recoloured in code.)
2. **The girl** (second grade): a purple knit hat and a puffy coat. Same sheet rules, child height.
3. **The drift's drawing**, as a prop sheet on magenta: the old water tower on four cross-braced legs with a cylindrical tank, a pointed conical roof and a catwalk, drawn as pen-and-ink line art on nothing. Three frames:
   - ink only (you see through it);
   - filled paper-white with ink hatching on the right third;
   - the same, coming apart into falling strokes.
   It is about 155 ft (47 m) tall at PM 8 (about 376 px tall, 86 px across the feet). It should also show the red robin on its south side. No text, no letters, no logos.

## Every stand-in line (all marked `(Stand-in.)` in the code)
- "My brother says the bird lives in the high school and comes out at night." He thinks about it. "That's not true. Right?"
- "In art we drew the tower. Mine has a face. It's not supposed to but it does."
- He has stopped in the middle of the walk with his mouth open. "Is that the old one? Did it come back?"
- "We're late. We're not late. We're almost late."
- "Bye. Bell."
- "We're gonna be late," he says, and doesn't move.
- He has had his ear flat against the Waterworks wall, eyes shut. He straightens up. "Pump's running. Hear it? Like a cat that won't quit. People think the tower's a decoration with a bird on it. It's the pressure."
- He checks the door at the Waterworks and turns around. "People think the tower's a decoration with a bird on it. It's the pressure."
- "Water comes up out of the wells, gets pumped up into the tank, and the weight of it pushes back down on every tap in town. Six in the morning, half the town turns on a shower at once. That's the tower."
- "Night, when nobody's using it, it fills back up. Day, it comes down. Up and down, all winter. Water that sits still up there is the kind that freezes."
- "Put your hand on it sometime. Cold all the way through, December to March. That's the water in it."
- "The old one? Hundred and fifty thousand gallons. This one's two hundred. Nothing wrong with the old one but it was ninety-some years old."
- He glances at the drawing standing beside the tower, then goes back to work. "Water's still got to go out," he says, to nobody in particular.
- He is standing where he always stands, only turned around. He is looking up at the Robin.
- "She looks for the bird. Seventy-some years I looked for four legs. Same water up there, I suppose."
- "There she is. Came out of that door pointing at something, same as every day."
- "Waiting on my granddaughter. Quarter after three. I'm always early. They come out that door like somebody pulled a cork."
- He stands at the edge of the park with his back to the Robin's tower, looking across Graham at where the old one stood.
- "Right over there. Four legs and a pointed hat. I could see it from my mother's kitchen window when I was smaller than you."
- "Had a robin on it too, south side, looking at town. They took it down. Put up the ball." He doesn't turn around to look at it.
- "'I will lift up mine eyes.'" He does. "Getting a crick in my neck."
- "She'll come out pointing at something. She always comes out that door pointing at something."
- "You know what it is? I come back into town from anywhere and I look for it. Every time. And it isn't there, and for one second I don't know where I am. In my own town."
- "My granddaughter's across the street at North. Second grade. I get her at quarter after three. Only thing that gets me out of the house some days. That, and this."
- "Ninety-some years, the old one. Older than me, and it went first." He doesn't sound sad about it, exactly.
- "Ninety-some years that old one stood. A hundred and fifty thousand gallons. Older than me, and it went first."
- "My mother's verse, for when you were lost: 'I will lift up mine eyes unto the hills.'" A short laugh. "Hills. In Antigo. We had the tower."
- He stands with his cap in his hands, looking up at the drawing. He has been standing like that a long time.
- "When she won't nap, I walk. Around the park, past the tower, around again. She watches the bird go by up there and her eyes get heavy."
- "We came in August, for my husband's job. My mother calls from Milwaukee and asks where we live. I say, look for the big bird with the A on its shirt. She thinks I'm joking."
- Prayer beads move through her fingers as she pushes, one bead at a time. "Subhan Allah, thirty-three times. Once around the park is about thirty-three. I didn't plan it. The park did."
- "In August I didn't know anybody. Now the man who listens at the Waterworks wall waves. The grandpa nods. It's a start."
- She pushes right past the drawing without looking up, the beads moving through her fingers, and goes on around the park.
- "Grandpa said ROBIN. He said it right!"
- She points straight up at the Robin. "That's my bird."
- "If I get lost I look for my bird, and then I know where school is. And then I know where Grandpa is, because he's always right there."
- "When I'm in high school I'm gonna be a Red Robin. You have to be in high school. That's the rule."
- "Grandpa doesn't like my bird. He liked the old one. It had LEGS." She thinks about it. "I think it walked away."
- She is looking up at the lines across the tank. "Where's my bird?" she says. "Grandpa, where did my bird go?"
- She has stopped between visits, looking up. "Watch the ball. It's the last thing in town the sun lets go of. Everything down here goes blue first, and the top stays pink a while."
- "When it goes grey, that's my day. Not the clock. I've got two more after this."
- "My mother said a Glory Be when the street lights came on. I say it when the light goes off the ball." She does, under her breath, a mittened hand flat on her coat, and doesn't look away from the ball until it has gone grey.
- She looks at the drawing once, then back up at the top of the real ball, where the light is, and says her Glory Be the same as any day.
- She is jogging in place, her breath smoking. "Winter miles. Coach says pick something and run to it. I pick the bird."
- "Every lap I tag it." She slaps the steel at the bottom of the tower. "It's always cold. Like, always. Even after I've been running an hour."
- "When the bus comes back from a meet, everybody on the bus looks for it. Nobody says anything. You just look."
- She is jogging in place in front of the drawing. "I can't find the bird," she says. "I always tag the bird."
- "She won't go home till she's sniffed the tower. Every night. Every dog in town signs in here."
- "I like it out here at night. You can't see the bird, but you know it's up there. Like your own house in the dark. You don't need the lights on."
- "Dog won't go near it," he says. He doesn't go home either. He just stands there holding the leash.
- She looks over at her grandpa, then back at you, and thinks about it for a long time for somebody her size.
- "...Okay. Tell him it's a nice bird. Tell him it's a ROBIN. He keeps saying 'the ball.'"
- "...She does?"
- He turns around. For a while he only looks up at it: the Robin on the tank, looking out over town.
- "When she's lost." He clears his throat. "Huh. A robin."
- "I'll have her show me. Quarter after three." He stays turned around.
- "Grandpa! That's my bird!"
- "I know it. Show me the way home from here."
- "You KNOW the way."
- "Show me anyway."
- She takes his hand. They go off down Graham together, her pointing up, him looking where she points.
- On the front, drawn in ink, the old water tower on its four legs, with its pointed hat. On the back, in handwriting with no stamp and no address: "It's just like it was. Wish you were here."
- More writing has come up under the first, in the same hand: "Nothing has to change. Come and stand where you stood."
- "It's just like it was. It's just like it was. It's just like it was."
- Beside the Robin's tower, between it and the Waterworks, the old tower is standing again: four legs and a pointed hat, drawn in pen on the air. You can see the snow through it.
- The man in the plaid coat has turned to it. He takes his cap off.
- In the park, people stop where they are and look at it.
- Nobody is out to see it. It stands there anyway.
- The pen lines fill in, paper-white, and the drawing shades itself. Over the Robin's tank fine lines hatch across and across, until the bird is gone under them.
- The snow in the park is hatched in ink, every drift and every footprint, like an old engraving on a postcard. Nobody in it moves.
- A scrap of soft grey paper in the snow, blank on both sides, the way paper goes when it has been out all night.
- The postcard lies face up now. The little drawing of the old tower stands beside the new one, thin as a pencil line, keeping still.
- The postcard lies face up in the snow, dry. The ink tower on it is the one standing in the park.
- A picture postcard lies face down in the snow at the edge of the walk. It is dry, as if it fell a minute ago. No stamp, no address.
- It has nothing new to say. It waits.
- You go and stand under the drawing, between its legs, where people must have stood to look up at the old one. It is very quiet under there. You could stay.
- You tell it the old one: the street lamp that was taken down after its last night on the corner, and how the old watchman carried it home, and set it on the table, and loved it for every night it had stood out in the weather.
- The drawing sits down, sort of. It thins back to pencil lines, half as tall, and keeps still beside the Robin's tower, like a lamp somebody kept. In the park, people blink and go on with their day.
- You can't say what yet. It looks exactly the way people say it looked.
- The real tower is right there. Go and find out something about it that a picture couldn't tell you. The runner who tags it, or the man at the Waterworks door, could tell you how.
- You remember the steel under your hand, cold all the way through. Up there in the dark, the town's water, pushing down on every tap. The old one did that too, for ninety-some years, and then it was done.
- A drawing doesn't hold anything.
- The pen lines come loose from the air and fall, slowly, and by the time they reach the ground they are only snow. (light. outside the snow season)
- The hatching slips down off the Robin's tank and runs off the bottom of the ball like meltwater. The bird is looking out over town again.
- The engraving comes apart into what was really there: a sled's two runners, a dog's zigzag to the tower and back, the stroller's tracks going round and round.
- He looks up at the Robin. "There you are." He puts his cap back on.
- He looks across Graham at where it stood, and nods once, the way you nod at a grave. "All right." He puts his cap back on.
- "There's my bird!"
- "Tag." She slaps the cold steel and runs.
- "Glory be," she says, looking at the top of the ball, and goes on to her next visit.
- "Come on, girl." The dog sniffs the tower, and they go home.
- "BELL!" Both boys run for the door.
- "Water's still got to go out," he says, and it does.
- The stroller goes by. The baby is asleep.
- The Robin's tower stands where it stands. Somebody will be along.
- The Robin's tower. From down here the bird is looking out over your head, over the whole town.
- In the last of the light the tower is a grey shape, and the Robin is only a darker patch up on the ball. In a few minutes you won't see it at all, and you'll still know it's there.
- At night the tower is a dark round shape against the sky. You can't see the Robin, and you know it is there, the way you know your own front door in the dark.
- Beside it, the thin pencil drawing of the old one keeps still.
- You put your hand flat on the steel. It is colder than the air, cold all the way through, the deep kind of cold a full thing has.
- You put your palm flat on the steel. Even (in the sun | now) it is cool, cool all the way through, the way a full thing is.
- Somewhere above your head the town's water is standing in the dark, holding up every tap in Antigo. It doesn't need anybody to remember it. It only needs to be full.
- Over the Robin's tank, the hatching has covered the bird. / The whole park is an engraving, and nobody in it moves. (on the postcard at stage 2 / 3)


- "City kept its robin, you know. The one on the south side. And the roof, and some of the legs. Going to make a pavilion out of them someday, with a plaque. Where, nobody's said yet."
- "...Kept it?"
- He is quiet for a while, looking across Graham.
- "A pavilion." He nods slowly. "Well. Somebody down there has some sense." He puts his hands in his pockets and stays a while longer, looking across Graham.

## Tests (Playwright + Chrome, worktree served on 8781)
- **Desktop 1280×800 and phone 390×844 (touch):** zero page and console errors, and `DRAFT_R17_WORLD_A.err` is empty. These were checked across:
  - the ride;
  - talks with the old man three times;
  - the girl and the consent ask;
  - the tell, and the walk home together;
  - the postcard: mashing A, Turn it over, Stand where you stood, the hint, the lesser fiction, and Read it again after it;
  - the hand on the steel, and the truth from stage 2;
  - sunset, Saturday, Sunday and night.
- **Every quarter hour** on a Tuesday, Saturday and Sunday (a test-only clock override): the cast appears as in the table, with no errors.
  - School days: someone is out from 7:00 am to 8:30 pm.
  - Nobody is out from 8:30 pm to 7 am.
- **Phone:** the pad walks to the postcard, and 8 taps on A leave the drift at 0 (Leave it is first). The pad's down then A picks Turn it over (stage 1).
- **Saves:** a save made on main (no flag) at (852, 783) CONTINUEs to (852, 783) with the flag and without it, on desktop and phone.
  - After CONTINUE and saveGame, the save is identical (the `saved` time excluded).
  - No `r17` key is written until you talk or look.
  - Without the flag, `r17-world-a.js` is never requested and `DRAFT_R17_WORLD_A` is undefined.
- **`tools/check/smoke.py` against 8781:** identical to the round's smoke-before.json (13 pages; the manga guide's old console error remains).
- **Public drafts:** the Depot draft and the page of blanks load alongside the flag with no errors.
- **After judging (winner fixes):** re-run at both sizes, with no errors.
  - Mashing A at the postcard still feeds nothing (desktop and phone).
  - The old save still CONTINUEs to (852, 783) with an identical save.
  - The full truth flow still works.
  - The kept-robin tell plays.
  - The desktop landing shows the whole Robin.
- **After the council:** re-run at both sizes, with no errors.
  - Mashing A feeds nothing: 8 presses at the postcard leave stage 3 at 3 on desktop and stage 0 at 0 on the phone.
  - The old save still CONTINUEs to (852, 783) with an identical save.
  - The exchange at 3:15 and the truth from stage 3 both play.
  - A quarter-hour sweep of a school Tuesday, a break Tuesday (Dec 29), a Saturday, a Sunday and a July Wednesday matches the cast tables.
  - The postcard sits clear of the desktop footer.
  - The dusk and night tower lines follow the real sun.
- **No fight** in this draft, so nothing can start a battle in EXPLORE TOWN.
- **Before/after:** `unwritten/assets/drafts/r17-world-a/before-after/` (the public ride; the flagged ride at 9 am; drift 1; drift 2 on a phone; the pair in the park on a Saturday afternoon).
