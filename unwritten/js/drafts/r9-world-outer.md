# r9-world-outer: the Courthouse square on a weekday morning in December (round 9, World of Antigo)

Hidden draft. Flag: `/unwritten/?draft=r9-world-outer`. Code: `unwritten/js/drafts/r9-world-outer.js`. No image file is added, changed or replaced, so nothing goes to `assets/originals/`. Nothing is written to the game's save. The draft's own state (what you've read, the errands, the notice) lives in localStorage `unwritten-draft-r9-world-outer`, wrapped in try/catch and tied to the save it was played in (`G.started`), so a NEW GAME starts it fresh. Without the flag the file never loads: `DRAFT_R9B` is undefined, no extension comes from a draft, and the courthouse room is the public one (checked).

**Every line of story and NPC text is a stand-in for Christian to rewrite.** Each one is marked `(Stand-in.)` in the code, which the game already strips in the public view. "The notice nobody posted" is a working title. Nobody real appears: every clerk, neighbour, juror and visitor is invented, and the county board is only ever "the board".

## What it answers
The survey found the Courthouse block the deadest part of town on a weekday. Inside, the building was one plain room: a judge's bench and pews right behind the front door, with one clerk. Nothing read the weekday or the hour.

This draft keeps the courthouse where it is, on its real outline, and fills it with the public business people actually come for. The weekday and the hour decide what you find.

## How to reach it
1. Open `/unwritten/?draft=r9-world-outer`. The courthouse reads the game's real Antigo clock. To preview another time, add `&day=tue` (sun to sat) and `&hour=10` (0 to 24). `&hour` also moves the sun.
   - Morning business: `&day=tue&hour=10`.
   - Deeds window at lunch: `&day=wed&hour=12.5`.
   - Weekend: `&day=sat&hour=10`.
   - Night, with the custodian: `&day=tue&hour=20`.
2. NEW GAME, then EXPLORE TOWN (or THE STORY).
3. Get to the courthouse, at 800 Clermont St. In EXPLORE TOWN, use MAP, PLACES, Langlade County Courthouse, or walk up Clermont from Fifth to between 2nd and 3rd Avenues. The front door is on the west side, under the tower, facing the lot.
4. **Outside (weekday, 8 a.m. to 4:30 p.m.):**
   - People cross from the lot to the front door with a folder or an envelope. Face one and press A.
   - In the morning (8 to noon), an old man stands just below the walk, looking up at the stone. Talk to him.
5. **Go in:** from the walk in front of the door, step right. You start in the entry.
   - The directory board is on the left wall, at the top of the entry: walk up, then face left.
   - The county clerk's counter is on the left, at the bottom.
6. **The main hall:** walk straight up out of the entry.
   - Three office windows line the back of the hall, left to right: the TREASURER, the REGISTER OF DEEDS and the CLERK OF CIRCUIT COURT. Each has a coloured placard. Stand below a window, face up and press A: talk, or READ THE PLACARD.
   - The notice board is on the left wall. The upper sheet is the board's agenda; the lower sheet is the notice nobody posted.
7. **The courtroom:** walk up through the open double doors in the hall's back wall. The Liberty and Justice murals hang above the bench: stand under them and face up.

## 1. The building, recognisable inside
The interior is built on the courthouse's real outline, the same 31 x 32 m plan the game already turns so the door is at the bottom. It is now three parts:
- **the entry:** the directory board with a brass plate, and the county clerk's counter, kept from the public game;
- **the main hall:**
  - the three office windows, each a counter with glass above and a placard in its office's colour;
  - oak benches along the front wall;
  - the cork notice board.
- **the courtroom,** behind a wall with open double doors:
  - the judge's bench, whose CIRCUIT COURT cards are kept;
  - the jury box and the gallery benches;
  - the murals.

The directory board and the murals tell the building's own facts (sources below). It was built in 1905 to plans by Kinney and Detweiler of Minneapolis, and replaced the county's first, plainer courthouse. It is Port Wing brownstone, a reddish stone the county chose because it cost the least. A double stair curves up to an arched entrance. A glass addition came in 2000, and it has been on the National Register since 1977. Its murals of Liberty and Justice are by Axel E. Soderberg. The game's entry line says marble floors, and this draft keeps that. **Unverified:** what the mural figures hold. The scales and torch are drawn from the usual emblems, and the in-game line says so.

## 2. The weekday matters
- **The register of deeds' real hours.** Open 8:30 to 4:30, closed noon to one, with recording until 3:30.
  - At noon its window is shuttered, with a "back at one" card hanging in it.
  - **STAND-IN:** the other offices are given the same 8:30 to 4:30 until Christian checks them.
- **Weekday office hours:** the hall has its business, with the visitors, the neighbours at the board and the three clerks at their windows. Outside, people cross from the lot to the door, most of them in the morning (four walkers until 11, three until 1, then two).
- **After hours and at weekends:**
  - Every window is shuttered, but its placard can still be read.
  - The county clerk has gone home, and a custodian is in the entry.
  - Outside the square is empty, which is the true weekend look of a county seat.
- Inside, visitors keep their coats on (the game's own winter sheets); staff wear the indoor sheets.

## 3. The morning's errands (facts you use)
Four visitors in the hall each need one true thing. The answer is on the right window's placard. Until you've read it, the only answer you can give is "I don't know yet", which points you to the placards. Once you've read it, they offer three answers in a shuffled order.

1. **The woman with a tax bill** asks whether she must pay all of it before Christmas.
   - True (treasurer's placard): pay it all, or the first installment, by January 31; the rest by July 31.
   - She'll pay half now and writes July on her kitchen calendar, then heads out to pay. **No window is named or used for paying.** Whether Antigo residents pay the first installment to the city or the county is unverified, and the placard says so in a stand-in note.
2. **The man with a summons** asks how long jury duty can keep him.
   - True (clerk of circuit court's placard): no more than five days, unless he's picked for a trial that runs longer.
   - Also on the placard: jurors are drawn at random from the state's licence and ID list; a term can't run past 31 days ("31 days" is offered as an answer, and the game says it's the longest a term can run, not what anyone has to serve); pay is at least $16 a day, plus mileage.
   - He goes to sign in: "Twelve people who don't know each other, made to decide something carefully."
3. **The woman with a deed** asks whether it can still be recorded today. **The true answer changes with the clock:**
   - "Yes: go now" before noon, or from 1 to 3:30;
   - "After one o'clock" during lunch;
   - "At 8:30, when it opens" before opening;
   - "Next business day" after 3:30 or at the weekend.

   If you tell her to wait, she sits on a bench and goes to the window by herself when it opens.
4. **The man with a passport form** asks what two certified birth certificates cost.
   - True: $23 ($20, then $3 for a second copy in the same order).
   - His daughter is in school ("it's a weekday, so it's me").

A wrong answer sends that person to the wrong window for a few seconds and back, with a line saying what went wrong. When all four are done, a closing line says the hall has gone quiet.

## 4. Lenses, through what people do (all stand-ins)
- **Two neighbours at the board's agenda disagree about the vacant administrator seat.** Neither is a real person.
  - One wants a professional hired: "Post the job, pay what it takes." She doesn't complain online; she signs in to speak under "citizens and delegations". A sign-in slip appears on the board.
  - The other says the three-person team is covering it: "why buy a whole salary?" He admits he hasn't read the budget, and goes to ask the clerk for it, a public record, before he says a word.
  - Once you've heard both, they leave to do what they said. A closing line: "Either way, the board appoints. Majority vote."
  - This is progressive and conservative civic sense, each in its own words, and each ends in an action.
- **The woman with the tax bill** came the long way, past Sts. Mary and Hyacinth across Third Avenue, and "always stops at the door a minute" (no Mass schedule is assumed). The church is only a place here: it is her route, not a sermon. She likes to start the year "knowing what's owed".
- **The juror** comes in grumbling, "Why me?", and changes his mind on a true fact: it's drawn at random, and it's five days. His line, "Twelve people who don't know each other...", is a secular civic faith.
- **The custodian** speaks as a Stoic: "Building's older than anybody in it. You don't hurry it. You keep it."
- **The old man outside** speaks as a traditionalist about thrift: the county chose the cheapest stone in 1905, "and it has outlasted every man who picked it."
- **The father** wants his daughter to see the old country, a family's pull toward where it came from.

## 5. The door for the Stories side: the notice nobody posted
- **What you see.** On the hall's notice board, beside the board's real agenda (white, typed, pinned), hangs a second sheet. It is whiter than white, and its lines keep looping.
  - Look at it: NOTICE OF SPECIAL MEETING. SUBJECT: filling the vacant seat. TIME, DATE and PLACE are blank. Nobody's initials.
- **The choice** ("Leave it" is the first, pre-selected option, so mashing A never feeds it):
  - **Read it to the end. The cost: it posts itself in one more public place.** First the courthouse's front door (a white sheet by the door, seen outside), then a post outside the Public Safety Building's door, then a post outside City Hall's door. Each reading gives a line of its prose (stand-in): "Reading counts as a vote. You have just voted." After the third: "Posted in three public places. Now it looks like a notice." That echoes 19.84's "at least 3 public places".
  - **Take it to the county clerk** (the custodian after hours). She asks what a notice of a meeting must give, and how far ahead:
    - **"Time, date, place, subject; 24 hours ahead."** This is offered only after you've read the board's real agenda, whose typed foot gives the rule. Reality acts: she unpins it, stamps it RECEIVED, and pencils across it NOT A NOTICE. NO TIME, DATE OR PLACE. It is filed with the board's papers as a record ("We don't throw records out"). The custodian takes every posted copy down. This is saved.
    - **"Two hours is enough."** True, just not here: that is the floor, and only for good cause. Nothing changes.
    - **"Just the subject. Everyone knows where."** The nicer story. It feeds the notice at the same cost as reading it.
    - **"I don't know yet"** points you to the real agenda.
  - **Leave it.**
- **Why this door:** writing that dresses itself as public process to fill a seat, undone by the plain rules of public process. The Stories side can carry it on with the board's own rule, pencilled on the real agenda: the administrator is appointed by majority vote of the board (59.18). That suits a campaign poster for a seat nobody votes on.
- **Hooks** (`window.DRAFT_R9B.door`):
  - `.hooks`: push `fn(state, 'look')`; return lines to replace the notice's look.
  - `.drawHooks`: push `fn(X, Y)`, which draws over the notice in screen px inside the room.
  - `.fed`: 0 to 3.
  - `.places`: ids of the public places it's posted in (`court`, `psb`, `city`).
  - `.solved`: set it to false to re-open the door for a drift stage.
  - `DRAFT_R9B.clock()`, `.open()` and `.lunch()` give the courthouse's hours to other drafts.

## Fixed after judging
- **The entry line reads the clock.** There are four versions: weekday open, noon, before opening or after hours with the custodian, and weekend. At 3 a.m. on a Sunday it says the weekend wording. The building stays enterable at all hours, and the custodian can take the notice, so the door is never gated by the real clock.
- **Unverified claims cut or flagged:**
  - "terrazzo" is gone; it is marble, as in the game's own line;
  - the mural emblems are flagged in game and here;
  - the morning-Mass schedule is cut.
- **The tax woman** no longer pays at a named window; she leaves to pay (see above).
- **Hands-free sheets:** no clerk wears the townsman sheet with its grocery bag. The deeds clerk wears the hiker sheet, the custodian the farmer's overalls, the treasurer's clerk the townwoman sheet.
- **The two neighbours** moved off the board's front cells, to (4,14) and (5,20), so the kid never overlaps them at the board (checked on phone).
- **"Leave it" first** in the notice's menu.
- **The closing line** now waits until any open dialogue ends; before, it could be lost.

## Folded in
**The courthouse tower, from the other World draft.** It is code-drawn over the game's `drawCourtTower`, at the same place and size:
- a brownstone shaft with rusticated quoins;
- an arched, diamond-paned stage between engaged columns;
- a cornice with knobbed finials;
- a pixel-stepped dome with a lantern;
- 1 px #1a1410 ink, whole pixels.

The only alpha is the tower's cast on the roof, which is the game's own building shade, as before. The "Langlade County Courthouse" label now sits above the lantern instead of across the tower windows. While the town's labels are placed, the building reads as tall as its tower; the building's own drawing is untouched.

## The fittings' art rules (a new sub-set: the courthouse fittings)
Drawn in code, on the rooms' 24 px tile: the office windows, the placards, the "back at one" card, the notice board and its sheets, the murals, the directory board, the posted copies and their posts.
- 1 px `#1a1410` ink round every piece.
- Flat fills in three tones, whole pixels only.
- No alpha, no gradients, no arcs.
- No letters anywhere: placards, papers and the directory board show grey or white lines.
- **Palette:**
  - oak: `#7a5434`, `#9a6a40`, `#5a3a22`;
  - glass: `#9ab8d0`, highlight `#c8dce8`;
  - shade drawn down: `#c8bca0`, `#a89c80`;
  - cork: `#b08a5a`, `#c8a070`;
  - paper: `#f4f2ea`; the wrong notice: pure `#ffffff`, with `#3a2a5a` loops;
  - gilt: `#c8a040`, `#8a6a20`;
  - mural sky: `#6a8ab0`, `#8aa8c8`;
  - office bands: treasurer green `#4a8a5a`, deeds blue `#3a5a9a`, court maroon `#8a3a3a`.

People are the game's own townsfolk sheets, picked through `tfsFolkPick`. The walkers outside use the game's own ground mark under each person (the townsfolk set's, unchanged) so they match everyone else in town. Nothing else in the room set is restyled; the floor, walls, benches, the judge's bench and plants are the game's own.

## Sources
- **The building:**
  - SAH Archipedia, "Langlade County Courthouse" (sah-archipedia.org/node/21437): 1905, Kinney and Detweiler of Minneapolis; Beaux-Arts classical; Port Wing brownstone, chosen as the least costly; three storeys; the double staircase to an arched entrance; the dome; the murals in the courtroom and on the top floor of Liberty and Justice.
  - Wikipedia, "Langlade County Courthouse": replaced the first courthouse of 1882; murals by Swedish artist Axel E. Soderberg; a glass addition in 2000; NRHP listing July 25, 1977 (77000034); 800 Clermont St.
  - The game's own landmark card (landmarks.js): red sandstone under a domed tower, on the National Register.
- **The register of deeds:** Wisconsin Register of Deeds Association, Langlade profile (wrdaonline.org/profiles/langlade): 800 Clermont St.; 8:30 a.m. to 4:30 p.m., closed 12 to 1; recording cut-off 3:30 p.m. by county board resolution; real estate and vital records.
- **Birth certificate fees:** Wisconsin DHS, Vital Records, "Requesting a Vital Record" (dhs.wisconsin.gov/vitalrecords/record.htm): $20 for the first copy, $3 for each additional copy of the same record; records available through county register of deeds offices.
- **Jury service:** Wisconsin Court System, juror general information (wicourts.gov/services/juror/general.htm): drawn at random from the DOT list of licences and ID cards; terms set by each county, no more than 31 consecutive days; no one required to attend more than five days unless on a trial that may need more; pay set by the county board, at least $16 a day, plus travel.
- **Property tax due dates:** the game's own civic cards (edu/civic.js, `TAX_BILL`, sourced there to Wis. Stat. 74.11): bills in December; all or the first installment by January 31, the rest by July 31.
- **Meeting notices:** Wis. Stat. 19.84 (read on law.justia.com):
  - (1)(b) posting in at least 3 public places likely to give notice;
  - (2) the notice must set forth the time, date, place and subject matter;
  - (3) at least 24 hours before, or for good cause shorter, but never less than 2 hours.
- **The administrator:** Wis. Stat. 59.18 (law.justia.com): appointed by majority vote of the board. The seat being vacant and covered by a team: claude/ai-county-administrator.md.
- **The board's meeting order:** the board's own minutes for July 27, 2026 (posted on wpr.org): the Pledge of Allegiance and a moment of silence, roll call, "Citizens and Delegations", the administrative coordinator's report. The internal title is "Administrative Coordinator", currently held by a team. No member, date or room is used.
- **Places:** Sts. Mary and Hyacinth (819 3rd Ave), the Public Safety Building and City Hall are the game's own buildings (BLD).
- **Could not be read** (permission timed out): docs.legis.wisconsin.gov pages for 19.84, 59.18 and 74.11. The same text was read on law.justia.com, except for 74.11, which relies on the game's existing card.

## What Christian must decide or check
1. **Office hours.** Only the register of deeds' hours are sourced. Are the treasurer and the clerk of circuit court also 8:30 to 4:30? Does the building close at noon too?
2. **The first installment.** The game's tax card says "the city treasurer collects it". Is that right for Antigo? If so, she could be sent to City Hall. For now she just leaves to pay, and no window is named.
3. **Holidays.** The courthouse shuts on weekends here, but not on December 24 and 25 or other county holidays. Should it?
4. **The layout.** Which floor are the offices really on? The real courtroom is upstairs; here it is behind the hall on one floor, so it can be reached without stairs.
5. **The front.** The game's door faces west, onto the lot, under the tower. Is that the courthouse's real front? The address is on Clermont.
6. **Real wording.** The placards' wording, the agenda, and every line are stand-ins.
7. **The vacant seat.** The two neighbours argue both sides of filling it. Keep them, or keep the seat out of town talk until the Stories side uses it?

## Art waiting (for when ChatGPT is reachable)
None is needed. If you want the murals and the window wall drawn properly:

> "1994 Super Nintendo JRPG (Final Fantasy VI style) interior wall piece, 72 x 30 px on flat magenta (#ff00ff), 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading, one pixel size: a gilt-framed allegorical mural of two standing robed classical women on a pale blue sky, the left holding up balance scales, the right holding up a torch, a plain gilt ring between them. Gilt #c8a040 / #8a6a20, robes #e8e0cc / #c8bca0, sky #6a8ab0 / #8aa8c8. No text, letters, logos or faces of real people."

> "1994 Super Nintendo JRPG (Final Fantasy VI style) interior tile strip, 96 x 40 px on flat magenta (#ff00ff), 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading: a 1905 county office service window, four bays of oak counter (#7a5434 / #9a6a40 / #5a3a22) with glass panes (#9ab8d0) in dark oak frames above, and one small cream placard with a coloured band and grey lines on the first bay. Second frame: the same with cream roller shades pulled down. No text or letters."

## Tests (Dec 14; Python Playwright and Chromium, desktop 1280x800 and phone 390x844 with touch)
No page errors and no console errors in any run, with or without the flag.
- **Desktop, by key presses, Tuesday at 10:**
  - The treasurer's window menu, then its placard; then the tax woman's true answer, and she walked to the treasurer's window (since judging she leaves by the entry instead).
  - The clerk of circuit court's placard; the juror's true answer.
  - The register of deeds' placard; the deed woman's "go now".
  - The father's "$23".
  - Both neighbours, then both leave.
  - The notice: before the agenda is read, only three answers are offered and the true one is missing. Read it once: fed 1, and the copy shows on the courthouse door outside. Read the agenda, then take it to the clerk with the true rule: solved, stamped and saved, and every copy is gone.
- **Desktop, Friday at 11:** all four errands done, with one wrong answer first. The juror went to another window and came back to his spot. The closing line appeared.
- **Desktop, Tuesday at 20:00:** the custodian handles the notice. "Just the subject" fed it to 3: copies on the courthouse door, the Public Safety Building post and the City Hall post. Then the true rule solved it.
- **Phone, by d-pad and A taps, Thursday at 12:30:**
  - Walked into the courthouse door by tapping right.
  - Walked to the deeds window: the closed menu, then the placard.
  - The deed woman offered "After one o'clock" (the true answer at lunch), chosen with the d-pad; she went to a bench to wait.
  - The lunch card is visible on the window at phone size.
- **Weekend (Saturday at 10):** every window is shuttered, the custodian is in, and no visitor or walker appears.
- **Without the flag:** `DRAFT_R9B` is undefined, `DRAFT_ON` is empty, no extension comes from a draft, the draft key is absent, and the courthouse is the public one-room layout.
- **Saves:** a save made inside the courthouse without the flag loads with the flag (CONTINUE), and you can walk on. A save made with the flag on a cell that is a pew in the public layout should be sent back to the door by the game's own roomRefresh (rooms2.js); this case was not tested.
- **Site smoke test** (tools/check/smoke.py): every page err=0 con=0.
- **Re-run after judging,** on desktop 1280 and phone 390, with no page or console errors:
  - the entry line on Sunday at 3 a.m. (weekend wording) and Tuesday at 10;
  - the notice menu has "Leave it" first, and pressing A leaves `fed` at 0 (desktop and phone taps);
  - all four errands and the closing line (Friday at 11);
  - the tower and the label, with the flag and without it;
  - without the flag, `DRAFT_R9B` is undefined.
- Before/after shots are in `unwritten/assets/drafts/r9-world-outer/before-after/` (refreshed: the before shot shows the label across the old tower).

## Known weaknesses
- The clock is the real one unless `&hour`/`&day` is given, so one visit shows one hour's state. That is the point, but a player who only ever comes at night sees the empty building, with the custodian and the placards.
- Moving people inside step cell by cell. The room's own drawing gives them no walking frames, only a facing.
- "Take it to the county clerk" works from the board; you don't carry the sheet to her counter.
- The courtroom is on the ground floor behind the hall, not upstairs as in the real building.
- Walkers outside follow one path between the lot and the door. They wait rather than walk through you, but they don't step around you.
