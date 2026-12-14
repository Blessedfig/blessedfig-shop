# r10-world-inner: the U.S. Post Office in the week before Christmas (round 10, World of Antigo)

Hidden draft. Flag: `/unwritten/?draft=r10-world-inner`. Code: `unwritten/js/drafts/r10-world-inner.js`. No image file is added, changed or replaced, so nothing goes to `assets/originals/`. Nothing is written to the game's save. The draft's own state (what you've read, who you've talked to, the card) lives in localStorage `unwritten-draft-r10-world-inner`, wrapped in try/catch and tied to the save it was played in (`G.started`), so a NEW GAME starts it fresh. Without the flag the file never loads: `DRAFT_R10A` is undefined, no extension comes from a draft, the post office keeps its old door on Sixth Avenue and its old room (checked).

**Every line of story and NPC text is a stand-in for Christian to rewrite.** Each is marked `(Stand-in.)` in the code, which the game strips in view. "The card nobody wrote" is a working title. Nobody real appears: every clerk, carrier, box holder and customer is invented, and no postal worker is named.

## What it answers
The survey found the post office lobby empty in the busiest mailing week, under a room line that promises "Brass boxes, a high ceiling". The game also drew its door on Sixth Avenue, while the real main entrance faces Clermont Street.

This draft keeps the footprint and fills the building with what a December post office actually holds: a line, three windows, brass boxes, a workroom of parcels, people carrying things that matter to them. What each thing means is shown by what people do with it.

## How to reach it
1. Open `/unwritten/?draft=r10-world-inner`. The post office reads the game's real Antigo clock and calendar. The Christmas week runs December 1 to 24.
   - Outside December, add `&xmas=1` to see it.
   - To preview a time, add `&hour=11` (0 to 24) and `&day=tue` (sun to sat). `&hour` also moves the sun.
   - To preview a calendar day, add `&date=2026-12-18` (YYYY-MM-DD). The mail-by card, the clerk, and Christmas Day closing read it; the weekday follows it unless `&day` is also given.
   - The mail-by facts changing: `&xmas=1&date=2026-12-14&hour=10` (all in time), `&date=2026-12-17&hour=10` (last day for Ground), `&date=2026-12-17&hour=18` (Ground gone), `&date=2026-12-19&hour=10` (Express only), `&date=2026-12-22&hour=10` (all passed), `&date=2027-12-14` (no specifics).
   - The line and the windows: `&xmas=1&hour=11&day=tue`.
   - The busy hour, with the line out to the steps: `&xmas=1&hour=12&day=tue`.
   - Carriers casing mail in the workroom: `&xmas=1&hour=7&day=tue`.
   - Late at night, with the custodian: `&xmas=1&hour=2&day=sun`.
   - July: `&season=summer` (no line, no white cards; the building and its door stay).
2. NEW GAME, then THE STORY or EXPLORE TOWN.
3. Go to the post office: MAP, PLACES, U.S. Post Office, or walk south on Clermont from the Fig Tree corner. It is the tan brick building on the east side of Clermont at Sixth.
4. **Outside, on Clermont (the real front):**
   - Granite steps on the strip in front of the west wall, with the flagpole and a blue collection box just north of them.
   - The National Register plaque: stand on the sidewalk just south of the steps (one cell below the door) and face right.
   - In December, in window hours: people carry parcels up and down Clermont to the door. At the busy hours (11:30 to 1:15, 4 to 5) two people wait by the wall below the steps. A carrier with a satchel walks out from the back of the building and up toward Fifth from 9:30 to 3:30.
5. **Go in:** from the sidewalk in front of the steps, step right (east).
6. **Inside:**
   - The line is to your right as you come in, along a brass-and-rope stanchion; the three windows are straight ahead. Talk to anyone in line (face them from the row above the rope).
   - The window clerks: stand below a window, face up.
   - The mail-by card is on the easel to the left of the door aisle.
   - The writing desk is further left: the right half of it holds the card nobody wrote.
   - The box holder (by day) or the custodian (by night) stands at the brass boxes at the far left.
   - The two pairs: a man with a shoebox (left of the desk) and a girl with a box (right of the desk); an old soldier and a woman with a tote bag (bottom right, by the second writing ledge).

## 1. The real door, on Clermont (a world-design change: needs Christian's yes)
**This moves a real building's door in the game, so it waits for Christian's yes like any world-design change.** It applies only under the flag; the public game keeps the door on Sixth. Before/after: `unwritten/assets/drafts/r10-world-inner/before-after/outside-clermont-before-after.png` (left: the public game, door on Sixth, nothing on Clermont; right: the draft, steps, flagpole and box on Clermont) and `lobby-before-after.png`. If he says no, delete the four lines under "1. THE REAL DOOR" in the .js and the rest of the draft still works on the old door (the room checks its plan and falls back).

The National Register marker is "at eye level just right of the main front entrance, facing Clermont Street" (HMdb). The game had the door on the south side, onto Sixth Avenue. With the flag:
- The door is at the middle of the west front, onto Clermont. The building's outline, size and height are unchanged.
- The game's own postcard photo (assets/landmarks/po.png) shows the front this draft follows:
  - steps up to a central arched door;
  - the flagpole to the left as you face it;
  - blue collection boxes beyond it.
- In the game's top-down view the west wall itself can't be seen, so the steps, the flagpole and the box are drawn on the ground in front of it. The doorway shows as a dark reveal at the top of the steps.
- The room is rebuilt the way the game builds every room, turned so the door is at the bottom. A save made inside the old room loads with the flag and puts you just inside the door (checked).

## 2. The lobby of a 1916 federal post office
This follows the usual plan of a Supervising Architect's office post office: a long public lobby along the front, a "screen line" of boxes and windows behind it, and the workroom behind that. **This is the type, not a survey of this lobby:** see the questions below.
- **The screen line:**
  - brass box doors in oak frames on both sides, each with a little window and a dial;
  - three service windows with marble counters and open bronze grilles (the clerks show between the bars), with pale marble piers between them;
  - outside window hours, each window's shade is pulled down.
- **The workroom** can be seen over the counters but never entered:
  - maple floor;
  - carriers' cases, each a grid of pigeonholes;
  - canvas hampers and heaped parcels (more in December).
  - From 6 to 9:30 a.m. three carriers stand at their cases, casing the day's mail. After that, a clerk sorts parcels.
- **In the lobby:**
  - an oak writing desk with blank slips and a pen on a chain, and a second ledge;
  - the mail-by card on an easel;
  - a brass-post-and-rope line.
- **Hours change only what you see.**
  - **Window hours** (stand-in, unverified): weekdays 8:30 to 5, Saturday 9 to noon.
  - **After the windows close:** the people who came for their boxes are still around.
  - **Late at night:** the lights are low (the room's own night dimming) and a custodian mops.
  - The building can be entered at every hour, as every room in the game can.

## 3. The week before Christmas
From December 1 to 24 (or with `&xmas=1`), during window hours:
- **A line forms and moves.** A free window takes the person at the head of the line. They stand at the counter a few seconds, then walk out the door. New people come in the door and join the end.
  - There are five or six in line, seven at the busy hours, and six on Saturday morning.
  - The third window opens only in December.
  - People wait rather than walk through you, and step around each other.
  - The line is already full when you walk in, so the lobby is never empty in window hours.
- **The mail-by card and the clerk read today's date and hour** ("which way still gets there by Christmas, today"). 2026's dates (lower 48): Ground Advantage and First-Class Mail by December 17, Priority Mail by December 18, Priority Mail Express by December 19.
  - Before the 17th: all of them are in time.
  - On a deadline day: "Today is the last day for …", until the windows close; after that the day counts as passed.
  - From the 20th: every date has passed. The clerk says honestly it will arrive after, notes that in some places Express is delivered on Christmas Day for a fee (USPS, Dec. 8), "Send it anyway. Late is still from you."
  - **Any year but 2026, or outside December:** no dates at all. The card and the clerk only say the dates go up every December, so nothing goes stale or false.
  - The windows are shut on Christmas Day (and on Sundays), whatever the hour.
- **Outside:** walkers with parcels, the line reaching the steps at the busy hours, and a carrier on the route.

## 4. What the box, the card and the letter mean (minds changing through real exchanges)
Everyone in line carries something, and says what it is in their own words. Talk once for the first thing, again for a second.
- **A Catholic grandmother:**
  - asks for "the Madonna stamps, the Mother and Child";
  - says a Hail Mary for each name;
  - puts one on the card to the son who "doesn't go anymore. Especially that one."
- **A Lutheran choir member** writes Isaiah 9:6 in every card ("For unto us a child is born", in the King James words). Her grandmother wrote it in German.
- **A Jewish grandmother** mails her grandson's dreidels the Monday after Hanukkah ended: "The miracle was that the oil lasted, dear. Not that it was on time."
- **A Muslim neighbour** isn't keeping the holiday. He is sending something back to the cousins of the kids who taped cards to his door, and quotes the hadith "give gifts to one another and you will love one another".
- **A secular dad** is mailing his daughter's letter to Santa with the spelling left alone, "the way my dad mailed mine".
- **A woman who knits hats at her kitchen table:** "This counter is my whole shipping department … Nobody handed me a business."
- **A farmer** ships ten pounds of potatoes to his son in Phoenix: "You can't mail him the field, so you mail him what it grew."

**The two pairs.** Two pairs of strangers in the lobby are each stuck on the same thing from opposite sides. Talk to both people in a pair, then carry what one said to the other. Each one you tell changes, walks to the desk, writes in their own hand, joins the line, mails it and leaves. When both are told, a short closing scene plays. If the other one has already gone home, a variant plays instead.
- **The man with a shoebox and the girl with a box:**
  - **His side:** forty-one years his wife wrote the cards. "She never once wrote 'thinking of you.' She wrote what the dog did on Tuesday." He has bought pre-printed cards to sign.
  - **Her side:** her brother's first Christmas away. "Everything I write sounds like a card from the store … I just want to write 'I don't know what to say.'"
  - **What changes:** tell him her line, and he writes that he doesn't know how to do this without her. Tell her his wife's rule, and she writes that the dog sleeps on her brother's bed now.
  - **At the end** he shows her where the return address goes ("Top left. So it can find its way home").
- **The old soldier and the volunteer:**
  - **His side** (loyalty to your own): he writes to the nine men left from his unit. "You look after your own, or nobody does."
  - **Her side** (care for strangers): she writes cards for nursing-home residents who get none. "That's what a town is for."
  - **What changes:** each finds the same man, Walt (invented), on their own list. He takes ten of her cards to strangers ("a stranger's card is worth what you put in it"). She addresses Walt's card by hand and has him sign it.
  - **At the end** neither says they were wrong; they split the stack.
- **Who holds the hand:**
  - **By day, the box holder** has rented her mother's box. She opens it "dial left, right, left, and a little knock". Her sister's capital A is "like a little tent with no floor … I'd know it in the dark."
  - **By night, the custodian** carries his nine-year-old granddaughter's card, with a cat drawn in the corner of everything she writes.
- **Lenses** (each through what people do): Catholic, Lutheran, Jewish, Muslim, secular, Stoic, conservative and progressive civic values, the small-business owner, and the farmer's tradition. Minds change in both pairs, by what they do, never by one side winning.
  - The carrier is Stoic: "Snow isn't mine to choose. The route is."
  - The custodian is Stoic too: "Building's from 1916. You keep it."

## 5. The door for the Stories side: the card nobody wrote
- **What you see.** On the writing desk, among the blank slips, a white card with lines that keep looping.
  - Look at it: a Christmas card, already written in a perfect hand ("every letter the same height, no crossings-out, no smudge where a wrist rested"): "Thinking of you this season, exactly as you are." No name, nothing on the envelope, no stamp.
  - Outside December it is a plain greeting card ("Thinking of you, exactly as you are."), so the door is never shut by the calendar either.
- **The choice.** "Leave it" comes first, so mashing A never feeds it.
  - **Read it to the end. The cost:** it writes another.
    - One more card appears on the desk.
    - In window hours in December, someone in line finds a white card in hand they don't remember writing, and talks in its smooth voice. In order: the dad, the farmer, then the grandmother.
    - At three, a white card lies face-down in the snow by the front steps, outside.
    - Its lines (stand-ins): "I know what you meant to say to them. I've already said it, better … I'll always be here." / "Your hand shakes. Mine doesn't. Why make them squint?" / "Everyone you love is on my list now. Rest your hand."
  - **Send it to anyone.** The nicer story. It feeds it at the same cost.
  - **Something about it is wrong.** Offered until you have seen a real hand. It points you to the person at the boxes.
  - **Nobody's hand is on it.** Offered once you've talked to the box holder or the custodian, so it is available at every hour of every day. Reality acts:
    - you hold the card beside the real hand you saw;
    - the box holder (or custodian) says: "That isn't a letter. That's a weather report";
    - the ink lets go "the way frost lets go of a window", and it is a plain blank card;
    - she takes it to write to her sister, with her own crooked A;
    - every copy goes blank too, and the people in line hold their own cards again. Talk to them once more and each says what they nearly sent.
- **Why this door:** writing itself, in the voice of a perfect correspondent nobody is, at the one place in town built to carry a person's own hand to another person. Nothing about the post office is wrong: it is where the card turns up, and the place, the people and the plain blank card are what restore it. It fits the round's Stories assignment (a letter that writes back).
- **Hooks** (`window.DRAFT_R10A.door`):
  - `.hooks`: push `fn(state, 'look')`; return lines to replace the card's look.
  - `.drawHooks`: push `fn(X, Y)` to draw over the card in screen px.
  - `.fed`: 0 to 3.
  - `.solved`: set it to false to re-open it for a drift stage.
  - Also exposed: `DRAFT_R10A.clock()`, `.open()` and `.xmas`.
- **Never on the clock:** the true answer needs only a real hand. The box holder is in the lobby from 7 a.m. to 8:30 p.m. and the custodian the rest of the night, so someone is there at every hour (checked at 2 a.m. on a Sunday). The two pairs, the line and the clerks are extra life; nothing in the door depends on them.

## The fittings' art rules (a new sub-set: the post office fittings)
Drawn in code, on the rooms' 24 px tile and the town's 32 px cell. The set covers:
- inside: the box doors, the marble piers, the windows and grilles, the shades, the desk and the card, the stanchions, the easel, the carriers' cases, the hampers, the parcels and the workroom floor;
- held things: parcels, a shoebox, cards, a sack;
- outside: the steps, the flagpole and flag, the collection box, the carrier's satchel and the lost card.

Every piece follows the same rules:
- 1 px `#1a1410` ink round every piece.
- Flat fills in three tones, whole pixels only.
- No alpha, no gradients, no arcs.
- **No letters or logos anywhere:** the box and the mail-by card show only colour bands and grey lines.

**Palette:**
- brass: `#c8a040`, `#e0c070`, `#8a6a20`;
- oak: `#7a5434`, `#9a6a40`, `#5a3a22`;
- marble: `#e8e4d8`, `#f4f2ea`, `#c8c0b0`;
- bronze grille: `#a8823a`;
- shade: `#c8bca0`, `#a89c80`;
- maple floor: `#b8925a`, `#a07a48`, `#c8a26a`;
- parcels: `#b08a5a`, `#9a7448`, `#c8a070`;
- canvas: `#c8bca0`, `#e0d8c0`;
- granite: `#b8b4aa`, `#d0ccc2`, `#8e8a82`;
- collection box: `#2a4a8a`, `#4a6aaa`, `#1e3a6e`;
- the wrong card: pure `#ffffff` with `#3a2a5a` loops.

People are the game's own townsfolk sheets, picked through `tfsFolkPick`. Visitors wear the winter coats; clerks, carriers and the custodian wear indoor sheets with their hands free. The brown parcel-courier sheet is not used for postal carriers. The walkers outside use the game's own ground mark, and the night lobby uses the room's own `dim`. Both are the game's existing conventions, unchanged. Nothing else in the room set or the town is restyled.

## Sources
- **The building:**
  - Wisconsin Historical Society, National Register record NR1733 (wisconsinhistory.org/Records/NationalRegister/NR1733): 501 Clermont; built 1916 for $60,000; James A. Wetmore of the Supervising Architect's Office; the first federally owned and built post office in Antigo; the first post office opened in 1879 in a general store; the site bought in 1911; Neo-Classical Revival with Beaux-Arts touches (two-story pilasters, a large cornice, large arched openings); listed October 24, 2000.
  - Wikipedia, "Antigo Post Office": brick with limestone and granite features; NRHP reference 00001255.
  - HMdb marker 129809: the plaque's text ("This property has been placed on the National Register of Historic Places by the United States Department of the Interior. Antigo Post Office 1916."), "at eye level just right of the main front entrance, facing Clermont Street".
  - The game's postcard photo (assets/landmarks/po.png, Wikimedia Commons, public domain): the front, steps, arched openings, flagpole and blue boxes.
  - Project docs: claude/fifth-avenue-history.md (bids December 1915, work June 1916, "practically done" March 1917); claude/fifth-avenue-addresses.md (the post office at 819 Fifth on the 1909 map; its old rooms let to a gift shop by September 1917, probable). The clerk's "we rented rooms on Fifth Avenue" rests on these.
- **This December:**
  - USPS national release, Sept. 22, 2026 (about.usps.com): mail-by dates for delivery before December 25 in the contiguous U.S.: Ground Advantage and First-Class Mail December 17, Priority Mail December 18, Priority Mail Express December 19.
  - USPS national release, Dec. 8, 2026: "the week of Dec. 14 expected to be the busiest week of the year"; post offices close on Christmas Day; hours may vary on December 24 and 31.
- **The carrier's line:** USPS history paper "Postal Service Mission and 'Motto'" (about.usps.com/who/profile/history/pdf/mission-motto.pdf):
  - the Postal Service has no official motto;
  - the inscription over the New York General Post Office (opened 1914) comes from Herodotus, *The Persian Wars* 8.98, adapted by William Mitchell Kendall from George Herbert Palmer's translation.
- **Hanukkah 2026:** first candles at sundown December 4 (Axios, Nov. 24, 2026). Eight nights, so it ended on Saturday, December 12. The end day is counted, not quoted.
- **Words quoted in game (public domain):**
  - Isaiah 9:6, King James Version.
  - The hadith "Give gifts to one another and you will love one another" (al-Bukhari, al-Adab al-Mufrad), given in the speaker's paraphrase.
- **Antigo silt loam:** the state soil (claude/story-checklist.md, the geography study).
- **Return address top left:** standard USPS addressing guidance.
- **Not verified, so written as stand-ins and listed below:**
  - the office's window hours, Saturday hours and lobby hours;
  - where carriers case and leave from;
  - whether the flagpole and collection box are where the photo shows today;
  - the 2026 traditional Christmas stamp's design;
  - what the 1916 lobby looks like now.

## Questions for Christian
1. **The door.** Is the main entrance on Clermont, as the plaque record says? This draft moves the door there. If the public game should change too, it is one line: `PO.face = 'W'` plus the door cell.
2. **Hours.** What are the window hours (weekdays, Saturday)? Are the box lobby's hours longer? The draft uses 8:30 to 5 and Saturday 9 to noon as stand-ins, and keeps the building enterable at all hours like every room in the game.
3. **The lobby today.** Brass boxes or modern ones? How many windows? Marble? The draft draws the type of a 1916 federal lobby, not a survey of this one.
4. **Carriers.** Do Antigo's carriers case mail in this building in the morning? Which side do they leave from? Does anyone walk a downtown route? The carrier's route here, out the back, along the north side and up Clermont, is a guess.
5. **Outside.** Are the flagpole and the blue collection box still beside the steps, as in the photo?
6. **Stamps.** Is the 2026 traditional Christmas stamp a Mother and Child? The grandmother asks for "the Madonna stamps".
7. **Dates.** Only 2026's mail-by dates are in the code (`MAILBY`). In any other year the card and clerk give no specifics; add each year's dates to keep the date-aware lines.
8. **Voices.** Every line in all seven faith and civic voices, the two pairs, the box holder, the custodian, the carrier and the clerks is a stand-in. "Walt" is invented.

## Art waiting (for when ChatGPT is reachable)
None is needed to play. If you want the front shown properly (as a front card when you step up), one prompt:

> "1994 Super Nintendo JRPG (Final Fantasy VI style) building front, 192 x 96 px on flat magenta (#ff00ff), 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading, one pixel size: a two-storey 1916 Classical Revival small-town post office in buff-tan brick with pale limestone trim, five bays between flat two-storey pilasters, a large plain cornice and a blank frieze band, five tall round-arched ground-floor openings with white multi-pane windows (the centre one a double door), five small rectangular upper windows, granite steps up to the centre door with iron railings, lower one-storey wings left and right each with one arched window, a white flagpole at the left with a small flag, a dark blue street mailbox at the far left. Palette: brick #c8a878 / #b0905e / #8e7448, limestone #e8e0cc / #d0c8b4, glass #2a3a52. No text, no letters, no logos, no people."

## Tests (Dec 14; Python Playwright and Chromium, desktop 1280x800 and phone 390x844 with touch)
No page errors and no console errors from the draft in any run.
- **Without the flag:**
  - `DRAFT_R10A` is undefined;
  - no extension comes from a draft (`EXTENSIONS` lists none);
  - the draft's localStorage key is absent;
  - the post office faces S with its old room.
- **A save made inside the post office in the public game** (old plan, cell 19,29) loads with the flag through CONTINUE. You arrive just inside the new door and can walk.
- **Desktop, Wednesday at 10, by key presses: the card.**
  - Mashing A on the card leaves `fed` at 0.
  - "Something about it is wrong" points to the box holder.
  - "Read it to the end" feeds it to 1, and the dad holds a white card.
  - "Send it to anyone" feeds it to 2, and the farmer holds one.
  - Talking to the box holder unlocks "Nobody's hand is on it", which solves it. The card goes blank and is saved.
  - Also checked: the window clerk's three topics, the mail-by card and the boxes.
- **Night, Sunday at 2 a.m.:**
  - only the custodian is in the lobby;
  - the lights are low;
  - the card is solved through him, with the cat-in-the-corner card.
- **July** (`&season=summer`, Tuesday at 11):
  - no line, pairs or white cards;
  - two windows open and the box holder in a summer sheet;
  - the card reads as a greeting card;
  - the steps and door stay.
- **Every order for the pairs** (each run to the end, with the people walking to the desk, joining the line, being served and leaving, saved as done):
  1. man, then tell the girl, then tell the man;
  2. the girl twice, then tell the man, then tell the girl;
  3. the soldier, then tell the volunteer, wait until she has left, then tell the soldier (the "already gone" variant);
  4. the volunteer, tell the soldier, tell the volunteer, then the shoebox man twice (no tell offered until the girl is met).

  No order blocks the other; the tell option appears whenever both of a pair have been met, and never disappears until used.
- **Saturday at 11, two minutes:**
  - every one of the seven went round the line several times (in, queue, window, serve, leave, out);
  - standing in the line's cells on purpose only made them wait;
  - the line never stalled.
- **Phone, touch (CDP touch events on the on-screen pad), Friday at noon:**
  - walked into the door from Clermont by tapping right;
  - walked to the desk by d-pad taps and opened the card;
  - chose "Read it to the end" with down and A;
  - walked to the boxes and talked to the box holder.
  - The line, the windows, the desk and the box holder are all in frame on a 390 px phone from the door.
- **Outside, Tuesday at noon:**
  - the plaque, the collection box and the line at the steps all answer;
  - the sidewalk north past the box stays open (the box and flagpole stand on the strip by the wall, not on the walk);
  - the walkers and the carrier follow their routes.
- Before/after screenshots are in `unwritten/assets/drafts/r10-world-inner/before-after/`:
  - `outside-clermont-before-after.png`;
  - `lobby-before-after.png`;
  - `lobby-7am-carriers-casing.png`;
  - `phone-the-card-nobody-wrote.png`.

## Fixed after judging
- **Mail-by facts follow the date and hour** (above), with a `&date=` preview. Checked on desktop at 2026-12-14 10:00, 12-17 10:00, 12-17 18:00, 12-19 10:00, 12-22 10:00, 2027-12-14 and in July: each says only what is true that day.
- **No stale year:** only 2026 gets specific dates; other years say the dates are posted each December.
- **Pronouns:** "a white card in his hand, one he doesn't remember writing" (each person in line has a pronoun).
- **The pair's closing is never skipped:** someone you told who hadn't yet mailed it is back at the desk, still writing, on your next visit (even after a reload), so the full closing plays when you tell the other. Checked: tell the man, leave, save, reload, CONTINUE, go back in; he is writing; telling the girl plays the full desk scene.
- Re-tested desktop 1280 and phone 390 (touch, on 2026-12-18 at noon): no page or console errors; without the flag nothing loads and the post office keeps its old door.

## Known weaknesses
- From above, the steps read more as a granite slab than as steps, and the classical front itself can only be seen in the front card (see Art waiting). The south wall is still the game's generic brick-and-windows wall: it was left alone rather than invented, since the real Sixth Avenue side is unverified.
- People inside step cell by cell; the room gives them a facing and a stride but no smooth motion.
- The window and carrier hours are stand-ins until Christian checks them; "the windows have closed" is what ends a deadline day here, which is a stand-in for the office's real last collection.
- The town's own wandering townsfolk sometimes cross the sidewalk in front of the door, as they do anywhere.
