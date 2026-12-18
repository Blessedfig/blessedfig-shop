# r15-world-inner: a Friday in December at Antigo High School (round 15, World of Antigo)

Hidden draft. Flag: `/unwritten/?draft=r15-world-inner`. Code: `unwritten/js/drafts/r15-world-inner.js`.

- No image file is added, changed or replaced. Everything new is drawn in code under the 1994 rules (1 px `#1a1410` ink, whole pixels, flat fills, no anti-aliasing). The only alpha is the game's own ground-shadow convention (`rgba(0,0,0,.22)`), used as every townsperson uses it.
- The draft's own state lives in localStorage `unwritten-draft-r15-world-inner` (who you've talked to, the pair's meeting, the drift stage, solved), wrapped in try/catch and tied to the save it was played in (`G.started`). It never writes the game's save. A save made without the flag loads and CONTINUEs with it, and goes back to the public game unchanged (checked).
- Without the flag the file never loads: `DRAFT_R15_WORLD_INNER` is undefined and the PLACES ride lands where it always did (341, 1165).

**Revised after judging (won 53 to 51):** stage-3 border on the ground layer only; flags down at sunset; the music-folder girl's line made neutral; landing moved so the lead bus is whole on desktop; the sunset flag-folding folded in from the rival. See "Changes after judging" below.

**Every line of story and NPC text is a stand-in for Christian to rewrite.** Each is marked `(Stand-in.)` in the code (the game strips the marker on screen). Everyone is invented and unnamed; no real staff or student, and no teacher named after anyone.

## How to reach it
1. Open `/unwritten/?draft=r15-world-inner`, NEW GAME (or CONTINUE an old save).
2. M, then M again (PLACES), then **Antigo High School**. On a phone: MAP, PLACES, tap the row.
3. You land at (338, 1165) on the apron three steps west of the front door, facing the school. The door, the crosswalk, the two flagpoles, the buses and whoever is out front are in the first view on desktop (1280x800) and phone (390x844).

**Previews:** `&hour=` (0 to 24, also moves the sun), `&day=fri` (sun..sat; a set day ignores the break calendar, so a preview always shows a school day), `&drift=1..3` (once per save per page load).

| Try | URL tail |
|---|---|
| Arrival: buses, crossing helper, senior, eighth grader, custodian, bus driver | `&hour=7.5&day=fri` |
| Mid-morning: forgotten trombone / grandfather for a sick kid | `&hour=9&day=fri`, `&hour=10.5&day=fri` |
| Lunch: the Techno-Puritan junior with her notebook | `&hour=12&day=fri` |
| Early pickup: the father forty minutes early | `&hour=14.5&day=fri` |
| Dismissal: everyone, buses with stop arms out | `&hour=15.3&day=fri` |
| After practice and rehearsal: the coach and the last kid | `&hour=17.8&day=fri` |
| Evening: the second-shift custodian | `&hour=20&day=fri` |
| Sundown: the custodian lowering the flag (Grab the other end?) | `&hour=16.25&day=fri` |
| Night: nobody, flagpoles bare (the yearbook still works) | `&hour=2&day=fri` |
| Saturday: a girl learning to park in the empty lot | `&hour=12&day=sat` |
| The drift at full | `&hour=15.3&day=fri&drift=3` |

## 1. The school alive across the day
Gated to school days (Mon to Fri, not Dec 23 to Jan 1 or Jun 10 to Aug 31; those break dates are **unverified**, the district sets its calendar) and to the hour. Bell times are **unverified** (no public schedule found); arrival is drawn about 7:15 to 8 and dismissal about 3:05 to 3:45.

| Hours (school day) | Who | What it means to them |
|---|---|---|
| 5:00 to 15:30 | **The custodian** (untagged; one of the aware) | His fortieth December salting this walk. Knows who comes in first and who's always late laughing; they don't know he knows. "Every fall they come back changed. Good. That's what the building's for." |
| arrival, dismissal, after rehearsal (16:54 to 18:36) | **A senior with no coat** | Her last December: everything is a last, and she keeps missing them by trying to feel them hard enough. A phone note titled LASTS. |
| arrival, dismissal, after rehearsal | **An eighth grader in a big coat** | Eighth grade is in the high school building now (2023-24 federal data: grades 8 to 12). She goes the long way to band so nobody sees her not know. She blinked in her school picture and kept it. |
| arrival, dismissal | **A crossing helper** (Catholic) | A Hail Mary for every bus that pulls out. Her grandson walks past her like he doesn't know her: "He's supposed to. I'd worry if he didn't." |
| arrival, dismissal | **The bus driver** (Lutheran) | Counts twenty-two on and twenty-two off, twice. Luther's "daily bread" (Small Catechism) includes faithful neighbors; she figures it includes twenty-two kids. |
| 8:12 to 9:36 | **A woman with a trombone case** | Third time this month she said she wouldn't bring it. |
| 9:36 to 11:12 | **A grandfather, keys in hand** | Third name on the emergency card; came out of this door in the sixties. |
| 11:12 to 12:45 | **A junior with a notebook** (Techno-Puritan) | Ten quiet minutes out of the loudest twenty-five; records her own temperatures, not her parents'. |
| 14:15 to 15:36 | **A father by the curb** | Forty minutes early for a four-minute drive. Learned not to ask on the drive. |
| 15:30 to 23:00 | **The second-shift custodian** | An empty hall "like a big room letting its breath out." At sundown she is at the west flagpole bringing the flag down (see below). |
| 16:54 to 18:36 | **A girl with a music folder** | Waiting for her mom, who comes straight from work in scrubs and always says sorry; "She doesn't have to." |
| 17:24 to 18:36 | **A coach with a clipboard** (Stoic) | Waits till the last ride, every night: can't control when it comes, can control that he's standing there (Epictetus, paraphrased). |
| 23:00 to 5:00 | nobody | The building asleep. |
| weekends 10 to 15 | **A girl with a learner's permit and her dad** | A lunch tray and a coffee can for cones. He swore he wouldn't yell like his father; "so far." |

**A mind changed through an exchange the player carries.** Talk to each kid twice. What each one told you is theirs, so you ask first: *Ask: "Okay if I tell her?"*. The eighth grader shrugs: "...Fine. She won't laugh?" The senior says: "Tell her. It's a good story now." Then the other kid offers *Tell: ...*:
- tell the senior "She goes the long way to band so nobody sees her not know": "That was me. Exactly that." She walks over and offers to show the short way Monday at 7:40;
- or tell the eighth grader "She went the wrong way around the whole building for a week": she laughs out of the coat and crosses to ask.

Either way the meeting ends with the senior typing at the bottom of her LASTS note: *Mon 7:40 trophy case*. Afterwards: "That one's not a last." From then on the two come and go together. "Leave it" is first ("Let them be").

## 1b. The flag at sunset (folded in from the rival)
The idea is the losing draft's, credited here as **folded in from the rival**.
- The two flags out front fly only from sunrise to sunset (the U.S. Flag Code, 4 U.S.C. 6(a): sunrise to sunset unless lit; that these aren't lit is **unverified**). The draft decides by the game's own sun height (`SKY.elev`). Before sunrise and after sundown only the bare poles are drawn (the game's own pole, without the cloth). This applies only near the school, and only with the flag.
- In the evening's sunset window (sun between about +1.5 and -3 degrees, by the game's sun at Antigo; the window itself is the draft's choice, roughly twenty minutes around a December sundown) on a school day, the second-shift custodian stands at the west pole (341, 1167). A on her: "Grab the other end? Keep it off the snow." Then **Leave it** (first) or **Take the other end**.
- Taking it gives a short fold with no speech: the cloth comes down into your hands; long way twice; the triangles, corner over corner, until only the blue shows; she tucks the end in, nods, carries it in, and comes back out for the bins. There is no reward, nothing counted, and it's once per day (`fold` = that day in the draft's own key). If you leave it, the flag simply comes down when the window passes.

## 2. The door (the drift): the yearbook
A maroon-and-white yearbook lies open in the snow between the flagpoles (342, 1167): dry, warm, from a year that hasn't happened, and every page is somebody out front right now, captioned. It is there at every hour, every day, every season; never locked to the clock. Menu, **Leave it** first (mashing A never feeds it: checked, 8 presses, stage 0):

| Choice | What happens |
|---|---|
| Leave it | nothing |
| Turn the pages (cost, +1) | stage 1: the two kids stop and face the camera, chins up. Stage 2: everyone out front faces the camera, a white caption plate under each. Stage 3: a square white photograph's border lies on the ground across the front of the school. It is drawn on the ground layer only: sorted under everyone and every bus, and clipped below the wall row, so it never crosses the school's wall, windows, door or the custodian. |
| Find your own picture (cost, +2) | "Your caption: EVERYBODY LIKED YOU. Finished. Isn't that a relief?" |
| Write what everybody writes (the lesser fiction) | You write "Never change. Have a great summer." The front settles and the book closes on your words. Small cost: your words stay in it and the book stays ("Open it again" is still offered). The custodian: "Nobody ever means the first part." |
| It's only a picture (once you know) / Something about it is wrong (a hint) | The truth |

**Reality acting (the player's own act).** Breathe on the glass beside the door (A on 340,1164 or 342,1164): your reflection, the hall behind it at that hour, and a patch of fog that goes from the edges in. The custodian ("A picture don't fog up") and the eighth grader (she blinked in hers) also teach it. Then *It's only a picture*: "A picture doesn't breathe." Everyone lets their breath out, two people out front each recognise one real thing (the senior: "My hands are freezing. Okay. Good."; the eighth grader: "I blinked in mine. I'm keeping it."; the driver counts again from one; the coach sees the headlights), and the custodian takes the book in to lost-and-found, where it will wait twenty years. Works at any hour, any season, outside December.

**The pull never speaks through a tradition-tagged figure.** The crossing helper, driver, junior, coach (and the trombone mother and grandfather) get plain narration when held. Only the untagged kids voice the enchantment from inside ("If I don't move, it stays like this... That's what I wanted, right?"). The custodians are never held. The book speaks only for itself.

**Hooks: `window.DRAFT_R15_WORLD_INNER`**: `place`, `book` [342,1167], `glass`, `stand` {338,1165,'up'}, `drift` (live get/set 0..3), `solved`, `clock()`, `schoolDay()`, `arrive({drift})` (out of any room, walk mode, at the landing; checked), `door.hooks` (fn(state, drift) returns lines replacing the book's look), `door.drawHooks` (fn(x, y) draws over the book), `door.onFeed`, `door.onSolved` (fn(state, fromStage)).

## Art (code only)
School bus (3 cells at 333–335 so the lead bus is whole at the landing on desktop, yellow `#e8b020`/`#f0c850`/`#c08a18`, black rub rails, window row, red stop arm and alternating red lamps at dismissal and arrival), a second bus behind it, the yearbook (`#7a1e2a` maroon, `#f4f0e4` pages, little photo squares; a flat `#fff8d8` rim at stage 2+), caption plates, the photograph border, the fog patch, a salt bucket, a STOP paddle and orange vest band, trombone case, keys, notebook with thermometer, clipboard, music folder, phone, a small sedan with a lunch tray and a coffee can. People are the game's own townsfolk sheets, recoloured by variant.

## Sources
- Antigo High School, home of the Red Robins, on Tenth Avenue; grades 8 through 12 in 2023-24 federal (NCES) data: the game's own `js/edu/schools.js` and claude/k12-schools.md.
- Maroon and white school colours; the Robin out front: claude/design-notes.md.
- The front door (building 13, 1914 10th Ave, face S), the flagpoles, the crosswalk: the game's own data (parcels, OSM, the 2025 photo; `js/data/fixes/hs.js`).
- Langlade County and seed potatoes ("out past the potato fields"): claude/design-notes.md.
- Luther, Small Catechism (1529), the fourth petition's "daily bread" (food, clothing, good weather, faithful neighbors), public domain, paraphrased.
- Epictetus, *Enchiridion* 1 (what is and isn't in our control), paraphrased.
- The Hail Mary (traditional prayer), named, not quoted.
- Techno-Puritan family culture in their own words: claude/techno-puritans-in-antigo.md (as used in earlier drafts).
- **Unverified:** bell times, the winter-break and summer dates, bus counts, routes and years of service (all invented, plausible).

## Questions for Christian
1. **Bell times (unverified).** Arrival is drawn about 7:15 to 8 and dismissal about 3:05 to 3:45. What are the real ones?
2. **Break dates (unverified).** Winter break is drawn as Dec 23 to Jan 1 and summer as Jun 10 to Aug 31. What are the district's real dates?
3. **"Eighth grade's in the high school now."** This rests on the 2023-24 federal data (grades 8 to 12). Is it still true this year?
4. Is the front door on 10th Ave (1914) the one families actually use for drop-off and pickup, and where do the buses really line up?
5. Who lowers the flags at the school, and when? Are they lit at night (then they could stay up)?
7. **Flags in snow.** 4 U.S.C. 6(c) says the flag isn't displayed in inclement weather unless it's an all-weather flag. Are the school's all-weather? Should the draft take them down on snowy days?
6. Is a yearbook the right object for the persona (the Mask's) door, or would the trophy case or the class composite photos read better?

## After the council
1. **Reach.** The senior and the eighth grader also wait after rehearsal on school days (16:54 to 18:36), so the Tell can be found after work hours. Each has an evening first line ("waiting on a ride after rehearsal"; "Rehearsal ran long").
2. **The evening scene is never a man alone with one girl.** At that hour the second-shift custodian stands in the desktop landing view (343, 1165, beside the coach and the girl), and the senior and the eighth grader are waiting too.
   - The girl's line is about her mom only.
   - The coach no longer singles anyone out: "there's always a few of them out here with me and her... Somebody's ride always comes."
3. **Consent before passing a confidence.** *Tell:* appears only after the player has asked the one whose story it is ("Okay if I tell her?") and they said yes. The eighth grader: a shrug, "...Fine. She won't laugh?", then "Okay. You can tell her." The senior: "Tell her. It's a good story now. It wasn't then."
4. **Flags.** The stage-1 line about still flags plays only while they fly. At night the line is "Nothing moves, not even the snow on the walk." "These aren't lit" is marked unverified, and there is a new question on flags in snow (4 U.S.C. 6(c)).
5. **The fold is shown.** A code-drawn cloth hangs between the player and the custodian for the three lines of the fold: open and held straight (stripes and canton), folded the long way, then the stepped triangle at her side. It uses 1 px ink and flat tones.
   - Only the west pole (the one being folded) goes bare during the fold.
   - The east flag stays up. She then stands at the east pole ("I've got this one.") and it comes down when the sunset window ends.
6. **The Techno-Puritan junior's thesis line is cut.** It is replaced by "Mostly it just means I write things down." The "My dad says don't take his word for anything" line is kept.
7. **The town remembers once.** On the first school-day morning after the pair met, the senior and the eighth grader stand together in front of the door (340 and 341, 1166) during arrival. There is no prompt and no reward. After that morning they stand in their usual spot (the draft's key keeps `doneDay` and `doorDay`).
8. **Skipped: a glass-door canopy at the entrance.** The real entrance's look isn't sourced, and drawing over the game's surveyed facade risks the consistency rule. It is left as an art question.

## Changes after judging
1. **The photograph border is on the ground layer only.** It is sorted under people and buses and clipped below y 1165.4 (the wall row is 1164). It no longer crosses the wall, the windows or the custodian.
2. **Flags down at sunset.** They are drawn only while the sun is above about +1.5 degrees, plus the sunset window until folded. The night line now reads "the flagpoles bare".
3. **The music-folder girl's line** now reads "I like this part. Coach waits. Every night. It's quiet."
4. **The lead bus is whole at the landing.** The landing moved to (338, 1165) and the buses one cell east (333 and 329). The lead bus is fully in view 7:15 to 8 on desktop and phone.
5. **The flagged questions are kept.** Bell times, break dates and eighth grade in the building are listed above as questions.
6. **Folded in from the rival:** the custodian lowering the flag at sunset, with "Grab the other end?" (section 1b).



## Art waiting (prompts for ChatGPT when it's allowed)
- "A 4x4 sprite sheet on flat magenta, FF6-era chibi, 1 px dark outline, flat 3-tone shading: a yellow American school bus seen from 3/4 top-down, facing right, idle (stop arm in), stop arm out, lamps on; same pixel size as the attached template."
- "Same rules: a teenager in a hooded sweatshirt with no coat, hands pulled into the sleeves (winter teen, 31 px tall), four directions."
- "Same rules: an elderly school custodian in a work jacket carrying a salt bucket, four directions."

## Every stand-in line (from the code; lines built with the weather word show it as code)
- He is walking the front with a bucket, throwing salt in wide, even fans, the way you'd feed chickens. "First one here, last one to the buses. Fortieth December I've salted this walk."
- He leans on a push broom by the door. "Fortieth December I've done this walk. Started when I was twenty-two. My hair was a different color and so was the building."
- "I know who comes in first. Kid off the early bus who always grabs the rail with both hands. Girl who's always late, always running, always laughing about it. They don't know I know. That's fine."
- "Every spring they get their yearbooks and write 'never change' in each other's. And every fall they come back changed." He throws another fan of salt. "Good. That's what the building's for."
- "Lost-and-found's by the office. Forty years, the thing nobody comes back for is the yearbook. They don't want it till they're forty. Then they want it bad."
- He looks over at the book in the 
- "You want to know what's real out here, breathe on the glass by the door. A picture don't fog up."
- She is dragging two bins of recycling out to the curb, one in each hand. "Second shift. I do the halls after everybody's gone."
- "You'd be surprised what an empty hall sounds like. Like a big room letting its breath out. Then at seven tomorrow it breathes in again."
- "Somebody always leaves one glove on the radiator by the gym. Every winter. I put it in the box. Somebody always comes back for it."
- She stops with a bin in each hand and looks at the book in the 
- No coat, a hoodie, her hands pulled up into the sleeves, waiting on a ride after rehearsal. "Seniors don't wear coats. It's a rule nobody made."
- No coat, a hoodie, her hands pulled up into the sleeves. "Seniors don't wear coats. It's a rule nobody made."
- "This is my last December here. Everything's a last now. Last first snow. Last winter concert. I keep trying to feel each one hard enough to keep it, and then it's over, and I spent it trying."
- "Freshman year I went the wrong way around the whole building. For a week. I ended up in the shop room twice. Now I could do it with my eyes shut. Five more months of it."
- She shows you a note on her phone titled LASTS. It's long.
- "The long way?" She looks across the drive at the kid in the big coat for a while. "That was me. Exactly that."
- She pulls her hands out of her sleeves and walks over.
- "Monday, seven-forty, by the trophy case. I'll be early." She puts the phone away without opening the note. "That one's not a last."
- She stands very still, chin up, the way you do for a picture. "If I don't move, it stays like this. Last December, always. That's what I wanted, right?"
- The coat is two sizes big, zipped to the nose; a band folder under one arm. "Rehearsal ran long. Mom made me wear this. Nobody else wears one."
- The coat is two sizes big, zipped to the nose. "Mom made me. Nobody else wears one."
- "Eighth grade's in the high school now. Everybody's so big. The seniors walk like they know where everything is."
- "I have band in the room by the gym. I go the long way, outside the cafeteria, so nobody sees me not know the short way."
- "I blinked in my school picture. They said I could retake it. I said no. That's what I looked like that day."
- "The wrong way? Her? For a week?" A laugh gets out of the coat before she can stop it.
- She crosses the drive to the senior, looking both ways twice.
- "There's a short way to band. Past the trophy case. I know it now." She has unzipped the coat to the chin.
- She has turned toward the street and stopped, smiling with her mouth shut. "Don't blink," she says to herself. "Don't blink this time."
- An orange vest over a long coat, and a hand-held STOP paddle. "Twenty-one years at this crosswalk. Retired from the phone company, couldn't sit still."
- "I say a Hail Mary for every bus that pulls out. Takes just about as long as a bus takes to clear the drive."
- "My grandson's in there. A junior. He walks right past me like he doesn't know me." She laughs. "He's supposed to. I'd worry if he didn't."
- She stands at the crosswalk with the paddle held up and level, facing the street, smiling at nothing. Nobody crosses. She doesn't lower it.
- She stands at the bus door with her hands in her armpits, counting under her breath. "Twenty-two on in the morning, twenty-two off at night. Out past the potato fields and back."
- "Luther says daily bread means everything you need for the day. Food, clothes, good weather, faithful neighbors. I always figured that includes twenty-two kids on a bus."
- "I don't pull out till I've counted twice. Nobody's ever been mad about the extra minute. Not once in nineteen years."
- She stands at the bus door with her hand raised in a half-wave, as if for a camera. She has stopped counting.
- She has a trombone case in one hand and is pressing the office buzzer with the other. "Third time this month. I said I wouldn't bring it. I brought it."
- "Winter concert's Thursday. If he doesn't practice in sectionals, he's lost, and if he's lost he's miserable, and if he's miserable, so am I. So." She lifts the case.
- "My mother never once brought me anything I forgot. I turned out fine. I just don't want him to have to." The buzzer clicks and she pulls the door.
- She holds the case up beside her face, like a picture for the paper, and doesn't press the buzzer.
- He has his truck keys in his hand and the engine running at the curb. "Nurse called. Fever. Her mom's at work in Wausau, so they called me. I'm third on the card."
- "I came out of this door in nineteen sixty-something. Same door, I think. Painted."
- "She'll be mad I brought the truck with no heat. She'll be asleep before we hit the corner." He pulls the door for whoever's coming out.
- He stands at the door with the keys up in his hand, very still, and doesn't go in. The truck at the curb keeps running.
- She is writing in a small paper notebook with a pencil, a thermometer clipped to its cover. "Lunch is the loudest twenty-five minutes of the day. I come out for ten."
- "In our house the kids record their own results. Not our parents'. Minus four, ten past eleven. Tuesday it was minus six." She shows you the page: dates, temperatures, and one line that just says "quiet."
- "No phone till sixteen. People think we're strange. Mostly it just means I write things down."
- "My dad says don't take his word for anything. Not even that. So I measure."
- She stands with the notebook open and the pencil up, looking down the drive at nothing. She hasn't written today's number.
- "Forty minutes early for a four-minute drive. I get the front spot." He has the truck parked right there with the heater on high.
- "She says she can take the bus. I know she can. She's sixteen in March. Then she drives herself, and then she's off to wherever she's going."
- "There she is." He doesn't wave, because she'd hate that. He just opens the passenger door from the inside and leaves it open.
- "I don't talk on the drive. She does. Four minutes, she tells me everything. If I ask, she tells me nothing. Took me a year to figure that out."
- He stands by the truck with his hand on the door, looking at the school as if it were a photo of itself. The truck has stopped running.
- He has a clipboard and a whistle he isn't using. "Practice is done at five-thirty. I wait out here till the last one's picked up. Every night."
- "I can't control when their rides come. I can control that I'm standing here." He shrugs. "Some old Greek said that, more or less. Epictetus. A slave, then a teacher."
- "Rehearsal runs long on Fridays, so there's always a few of them out here with me and her." He nods at the custodian with the bins. "Somebody's ride always comes. Never once been more than twenty minutes."
- He stands with the clipboard up against his chest, facing the street, straight as a team photo. He has stopped looking for headlights.
- A black music folder held against her coat. "Winter concert rehearsal. Second altos. We have one bar that's still a disaster."
- "Mom works till six. She comes straight from work in her scrubs and always says sorry. She doesn't have to."
- She hums the disaster bar under her breath, stops, tries it again, a little different. "Closer."
- She stands with the folder held in front of her like a sign, smiling. "If she doesn't come, I never have to go home and practice," she says, and frowns at herself.
- "Empty lot on a Saturday. Dad's teaching me to parallel park." She points at a lunch tray and a coffee can in the snow. "Those are cars."
- "I've hit the coffee can four times. Dad says the coffee can forgives me."
- "In there I'm a junior. Out here I'm nobody. I kind of like being nobody in the parking lot."
- She stands by the car with the keys held up, the way you'd hold them up for a picture. She doesn't get in.
- "I learned in this exact lot. Different car. Same coffee can, probably." He sets the tray straight with his boot.
- "My dad yelled. I swore I wouldn't. So far I'm keeping it." He breathes out, long. "So far."
- "She'll be gone in two years. I keep thinking that. Then I think, well, she's here today, and she's about to hit the coffee can again."
- He holds the coffee can under his arm and smiles at the school, standing perfectly still.
- She's on her way over.
- She is bringing the second one down by herself, hand over hand. "I've got this one."
- She thinks about it, coat zipped to her nose. A shrug. "...Fine. She won't laugh?"
- "Okay. You can tell her."
- "The shop room thing?" She laughs. "Tell her. It's a good story now. It wasn't then."
- "Hey. Band room's by the gym, right?"
- "...Yeah."
- "There's a short way. Past the trophy case, left at the drinking fountain that doesn't work. I'll show you Monday. Seven-forty, before first bell."
- "Okay." Then, quieter: "Okay."
- The senior takes out her phone, opens the note titled LASTS, and at the bottom types: Mon 7:40 trophy case.
- "Did you really go the wrong way around the whole building? For a week?"
- "For a WEEK. I ended up in the shop room twice. The shop teacher gave me safety glasses the second time, like I was staying." She laughs. "Where do you get lost?"
- "Band. By the gym."
- "Short way's past the trophy case. I'll show you Monday. Seven-forty." She takes out her phone, opens the note titled LASTS, and at the bottom types: Mon 7:40 trophy case.
- She has the halyard unwound from the cleat and the flag coming down hand over hand. "Grab the other end? Keep it off the snow."
- The cloth comes down into your hands, cold and stiff at the edges. You back up until it's straight between you.
- Long way, once. Long way, twice. Then the triangles, corner over corner, walking toward each other, until only the blue shows.
- She tucks the end in, nods once, and walks over to the other pole with it under her arm.
- Under every picture, a line in neat maroon type. MOST LIKELY TO STAY EXACTLY LIKE THIS. MOST LIKELY TO NEVER HAVE TO DECIDE. "You don't have to become anybody. You already are somebody. It's printed."
- Your page. Your picture, the good one, the one where your hair did the thing. Your caption: EVERYBODY LIKED YOU. "Finished. Isn't that a relief? Nobody can get it wrong now. Not even you."
- "Hold still. Smile. Hold it. Hold it. Hold it."
- Across the front, the senior and the eighth grader stop where they are and turn toward the street, chins up, the way you stand for a picture. Neither of them is looking at anything.
- The front of the school goes very still. Even the flags hang without moving.
- The front of the school goes very still. Nothing moves, not even the snow on the walk.
- Everyone out front has turned to face the same way, smiling the same smile. Under each of them, on the ground, a small white caption plate. The snow on the walk doesn't blow.
- A wide white border lies on the ground across the front of the school, square-cornered, like the edge of a photograph.
- Nothing in the 
- A yearbook, closed now, lying in the 
- A yearbook lies open in the 
- Every page is somebody out here, right now, smiling the right way, with a caption underneath.
- 
- It has nothing left to say. It waits for you to hold still.
- There's a pen in the gutter of the book. You write what everybody writes, small, in a corner: Never change. Have a great summer.
- The people out front blink and move again, and the book closes itself on your words, softly, like a door somebody else shut.
- "Everybody writes that one." Not unkindly. "Nobody ever means the first part."
- You can't say what yet. It reads like something you always wanted somebody to say about you.
- Look at something out here that isn't a picture. Or ask somebody who has been out here every morning for years.
- You think of the glass by the door: your breath on it, the fog, and the fog going. A picture doesn't breathe.
- The white border on the ground is only the edge of the snow. The caption plates are salt. Everybody out front lets their breath out at once.
- Everybody out front lets their breath out at once, and moves, and is cold again.
- The pages you wrote on are only damp paper. Your "never change" has run in the wet. Somebody dropped this last spring.
- The pages are only damp paper. The cover is last spring's. Somebody dropped it.
- "My hands are freezing." She blows on them and laughs. "Okay. Good."
- "I blinked in mine," she says, to nobody. "I'm keeping it."
- "...nineteen, twenty, twenty-one, twenty-two." She counts again from one.
- She lowers the paddle, looks both ways, and waves the next kid across.
- He looks at his watch. "Three-oh-eight." He opens the passenger door from inside and leaves it open.
- Headlights turn in off Tenth. "That's yours," he says to the girl. "Go on."
- She hums the disaster bar once more. "Closer."
- She writes the number down: minus four. Under it, in small letters: "picture in the snow. wasn't."
- She presses the buzzer. "Third time this month," she says to the speaker, and the door clicks.
- He pulls the door open. "Come on, kiddo. Truck's warm. Ish."
- She gets back in the car. "Coffee can. Round five."
- He sets the coffee can back down in its spot. "Round five."
- The snow comes down on the empty front of the school, the way it does.
- The custodian picks the book up, knocks the snow off it against his knee, and takes it in to lost-and-found.
- The second-shift custodian picks the book up, knocks the snow off it against her knee, and takes it in to lost-and-found.
- In the morning the custodian will find it and take it in to lost-and-found.
- The glass beside the door. Behind it, 
- You lean in and breathe. Even now, the glass fogs where your breath hits it, and then the fog goes, from the edges in.
- You lean in close and breathe. A round patch of fog, and then it goes, from the edges in.
- 
- A school bus with its stop arm out and its lamps blinking. Nobody is getting on.
- A school bus with its stop arm out, the engine idling. It smells like every bus you ever rode.
- A small sedan with a STUDENT DRIVER magnet on the trunk, crooked.

Menu labels (stand-ins too): "Let them be", "Ask: Okay if I tell her?", "Tell: ...", "The yearbook.", "Leave it", "Turn the pages", "Open it again", "Find your own picture", "Write what everybody writes", "It's only a picture", "Something about it is wrong", "Take the other end".
