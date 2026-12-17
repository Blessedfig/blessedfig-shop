# r13-world-inner: the swings at Lake Park, "one more push" (round 13, World of Antigo, the parent archetypes)

Judged blind in round 13; won 57 to 56.

Hidden draft. Flag: `/unwritten/?draft=r13-world-inner`. Code: `unwritten/js/drafts/r13-world-inner.js`.

- No image file is added, changed or replaced. All new art is drawn in code, so nothing goes to `assets/originals/`.
- Nothing is written to the game's save. The draft's own state lives in localStorage `unwritten-draft-r13-world-inner` (what you've learned, who you've met and told, the door), wrapped in try/catch and tied to the save it was played in (`G.started`), so a NEW GAME starts it fresh.
- Without the flag the file never loads: `DRAFT_R13A` is undefined, no extension comes from a draft, and the Lake Park ride lands where it always did.

**Every line of story and NPC text is a stand-in for Christian to rewrite.** Each is marked `(Stand-in.)` in the code, and the game strips that in view. "One more push" and "five more minutes" are working titles. Everyone here is invented and unnamed. Nobody is drawn from Christian's family.

## What it answers
Christian's queue item 2, the parent archetypes, World side: the place in real Antigo where the Mother and the Father touch the town, at stage 1, how it drifts, and a door for the Stories side.

The place is a public one where families really gather: **the playground at Lake Park, by Antigo Lake.** The game already has it (four play areas, three swing sets and three climbers, placed from the May 2025 aerial in `js/core/playgrounds.js`), but nobody was ever there, and the PLACES ride set you down across the lake on the far shore.

The Mother here is care and control at once, felt from inside: a woman who stands three steps back because "if I go over there I'll hold on to the chain". The Father is provision and its passive shadow: a man with the plant's overtime schedule on his phone saying "I'm watching" to a boy he isn't watching. Both are answered by an act, not a speech: one last push and a step back; a phone put away and "I said I was watching. I wasn't. That's on me."

## How to reach it
1. Open `/unwritten/?draft=r13-world-inner`. People follow the game's Antigo clock. Previews: `&hour=12` (0 to 24, also moves the sun), `&day=sat` (sun..sat), `&season=summer`.
   - Everyone but the teacher: `&hour=12&day=sat`. With the teacher and the young mother: `&hour=10.5&day=sat`. The father and son after school on a weekday: `&hour=16&day=thu`.
   - Night, nobody out (the door still works): `&hour=2`.
2. Start a NEW GAME, then THE STORY or EXPLORE TOWN.
3. Press M, then PLACES, then **Lake Park**. With the flag you land at the playground (942, 904), facing the swing set with the door. The empty swing going on its own, the young man beside it, his mother three steps off, and the father and the boy are all in the first view on desktop and on a phone (checked by screenshot).

## 1. The landing (no door, building or business is moved)
- The public ride takes you to the nearest road, which is across the lake on the south shore (946, 930), with the playground out of sight. With the flag only, it sets you down at the north-west play area, facing up. Nothing else about the ride or the park changes.
- **Not verified:** which side of the lake the real playground is on. The game's own data (and the city's shelter brochure, which puts the Lake Park concession at 301 Third Avenue) are what it follows.

## 2. Stage 1: the playground, alive (felt from inside)
**Carry what one said to the other.** Meet both people of a pair and a "Tell" option appears; "Let them be" comes first, so mashing A tells nobody. The one you tell walks over. The closing is what they do, and neither is shown to be wrong. While the drift has hold of them (below), they won't be told.

- **The Mother pair** (10 a.m. to 5 p.m., every day). A Catholic mother standing three steps back (944, 902), and her son at the door's own swing set (941, 902), beside the seat that swings by itself, who "leaves on the first" for an electrician's apprenticeship in Milwaukee and sits on a swing too small for him.
  - She: "When he was four he wouldn't get off. Every single time I had to carry him to the car, kicking." "NTC has programs right here in Antigo."
  - He: "she always did one more push. Always one more." "If I stay, I'll never find out what I'm like."
  - **Tell her** "he remembers you always gave one more push": she walks over, says "Sit", gives one push as far as her arms go, steps back and puts her hands in her pockets. "That's the last one. Go on. Call me Sundays. Not because I'll be sad. Because I'll want to know." He gets off by himself.
  - **Tell him** "she says you never once got off by yourself": he drags his feet, gets off by himself and walks over. "I got off by myself." She gives him her St. Christopher medal, the one her own mother gave her when she went away to school for a semester. "You never told me you went away to school." "You never asked."
  - Either way the fence of feeling ("I'd be so sad") is named and set down, and the blessing is given.
- **The Father pair** (weekdays 3:30 to 6, after school; weekends 9 to 5, his off days). A man on twelve-hour shifts with the plant's "mandatory Saturdays" on his phone ("That's Christmas paid for, so"; outside the holidays, "the furnace"), and his boy at the top of the ladder: "Dad! Dad, watch!"
  - He: "My old man never came to the park. Not once. So I come. That has to count for something."
  - **Tell him** "he's been waiting at the top for you to look": he puts the phone in his pocket, all the way in, walks to the slide: "I said I was watching. I wasn't. That's on me." "Watch now?" "Watching now."
  - **Tell the boy** "his dad never came to the park, not once": the boy comes down and leans on his arm: "You come." The man puts the phone away. "Show me backwards."
  - His name changes from "A man on his phone" to "The boy's dad" once he has been told.
  - His coat is recoloured in code to hunter's blaze orange (the sheet's strong reds only; the image file is untouched), so at the park and at the library he is never one of the town's red-coated wanderers. At the library his stack of books is drawn in front of him, so it shows whichever way he faces.
- **Later, elsewhere, then home** (built on last round's coaching). After a pair's closing, once you've left the park, one of them turns up once in town, remembers you carried it, and goes home for good when you walk on:
  - the father and the boy on the library's front walk on Clermont (754, 940), 9 a.m. to 8 p.m.: "Got him his own card. He picked three about trains, so now I'm reading about trains." "He does the voices wrong."
  - the mother on the Clermont walk by the post office (755, 993), 9 to 5, walking home the long way with nothing in her hands: "He called me from the end of our street last night to say he'd call on Sunday." She buttons her coat and walks on.
  - Neither stands in a doorway; the town's own wanderers step clear of both spots (flag only).

**Voices** (each acts; every tradition in its own words, none ranked):
- **A grandmother raising her grandson** (11 to 3; folded in from the rival draft): "My daughter works nights at a plant in Wausau, so he's mine on weekdays. There's a card in the school office with three names on it. That's his whole net." Talk again and she is writing her number on a napkin for whoever is on the next bench and pouring them cocoa: "Three's thin. I'm asking around for a fourth."
- **Muslim:** a young mother with a little one in the baby swing (10 to noon and 3 to 5). She wipes every seat on the set, not just hers, says "Bismillah" under her breath before the first push, the way her own mother did, and counts the pushes with him in two languages. "Ten minutes, then home, then cocoa."
- **Secular, Stoic:** a retired fourth-grade teacher who sweeps the slide with his own kitchen broom (8 to 11, every day). "Half the parents on this playground, I taught." He watches the young man on the too-small swing and doesn't go over. "There's an old poet who said the parents are the bow and the children are the arrows. Nobody quotes the part where the bow stays put." "A swing's a pendulum. Give it a push and count."
- **Techno-Puritan:** a mother with a stopwatch and her daughter at the bars (11 to 2). "In our house the children record their own results in the family Index. Not ours. We don't want her to inherit what we believe. We want her to test it." The daughter: "Mom says I can't copy her numbers."
- **Lutheran, and the critic:** a grown daughter walking her old father by the lake (noon to 3). She: "Every Thanksgiving we sing 'who from our mothers' arms hath blessed us on our way.' I always thought that meant when you're little. It means now too." She tucks his scarf in. He: "Pushed her on those every Sunday after church. Different swings. Same lake." "She thinks I don't know she comes for me. Let her think it." On the family with the notebooks, he is the critic and she the sympathiser: "Writing it down isn't the same as being there." "Though I wish I'd written down a few things."
- **Catholic:** the mother of the young man (above). The working-class provider: the father (above).

The two old lines rhyme on purpose: the grandmother-age father "had to carry her to the car", like the mother with her four-year-old. A local grown child should hear their own parent in one, and a local parent their own voice in the other.

## 3. The door for the Stories side: "five more minutes"
**What you see, from the landing:** on the north-west swing set, one empty seat goes high and steady with nobody pushing, and doesn't slow down. Tied to its chain, a note, too white, with violet lines (no letters drawn). Read: in round, warm handwriting, like a note in a lunch bag, "Stay out as long as you like. Supper will keep. It's always five more minutes here. You never have to come in." It is the Great Mother's shadow, at the scale of one afternoon: the love that keeps you.

**The choice.** "Leave it" comes first, so mashing A never feeds it (checked: ten presses, `fed` stays 0).
- **Read the note to the end** and **Sit on the swing** both feed it. The cost is felt from inside:
  - **1:** one flat gold tone, the light of five o'clock in summer, lies over that play area and doesn't move; both seats on that set swing in time; the young man sits back down on the seat beside it ("Five more minutes. It's warm here. Why would anybody go anywhere?") and his mother stops looking at her watch.
  - **2:** the gold spreads to the north-east area; a second empty swing starts by itself; the boy stops calling for anybody and just slides, over and over; the young mother doesn't lift her little one out ("Why is it so warm?").
  - **3:** every swing in the park goes by itself, in time, and down by the shore "a porch light that isn't a porch light" comes on and stays on. Everyone else is held too, each in their own way (the old man: "I could sit right here till spring." He has never once in his life said that.).
  - The note's three readings end on "stay. I'd be so sad if you went. Stay."
- **Like an old poem** is the lesser fiction: R. L. Stevenson, "The Swing" (A Child's Garden of Verses, 1885, public domain): "How do you like to go up in a swing, / Up in the air so blue?" A finished poem: the child comes down. It works (`fed` to 0), at a small cost: the swing goes low and slow but never stops, a thin band of gold stays, and the note keeps "Five more minutes." (`door.lesser`) until the true answer is given. The teacher or the old man adds that the same poet wrote about being sent to bed while it was still light ("Bed in Summer").
- **Something about it is wrong** is offered until you know the real thing, and points to the three ways.
- **It will come to rest** is offered once you have done any one of these, at any hour and season:
  - **pushed a real swing yourself** (face either of the other two sets and press A): it goes out and back, lower each time, and hangs still, turning a little on its chains (drawn: the seat's sway decays on screen). Nothing states the lesson. Under the spell you take hold of a possessed chain and it becomes only a swing.
  - talked twice to the teacher ("a swing's a pendulum ... It always comes to rest"), or once while the spell holds him ("a swing nobody pushes comes to rest. Always has.");
  - talked twice to the young mother ("Ten minutes ... Then it's over, and that's fine too."), or once while the spell holds her ("Ten minutes. That was the deal.").
  - The held still know what they know, so the answer can be learned at any drift stage.

  Reality acts: "You think of the swing you pushed ... out and back, a little lower each time." The empty swing slows on screen and hangs still; the gold goes; the note is a blank lunch-bag note. Then a person's own recognition: the young man ("Five more minutes." He laughs at himself and drags his boots till his swing stops. "No. That's enough."), or the young mother ("Ten minutes. Home. Cocoa."), or at night, across the lake, a door opens and a voice calls a name for supper, and somebody goes in. It ends on one wordless act if she or he is there: the grandmother screws the lid back on her thermos (almost three), or the teacher goes back to sweeping the slide.
- **Never on the clock:** the other swings are there at every hour of every season (checked at 2 a.m. and in summer).
- **Hooks** (`window.DRAFT_R13A.door`): `.hooks` (push `fn(state, 'look')`, return lines to replace the look), `.drawHooks` (`fn(X, Y)` draws over the note), `.fed` 0 to 3, `.lesser`, `.solved` (set false to re-open it for a drift stage). The porch light by the shore at stage 3 is where a Stories-side "house where nobody leaves" can open.

## Art rules (all code-drawn; matches the existing sets)
- The three Lake Park swing sets are redrawn by the draft (flag only) on the game's own geometry from `sports.js`, wholly on the 1994 rules: the A-frame legs are stepped whole-pixel lines (1 px `#1a1410` ink either side of a 1 px `#3a6ab0` tube), the top bar is a flat inked bar in `#3a6ab0`/`#4a7ac0`, the seats are inked in `#1a1410`; no canvas strokes. Every other swing set in town is still drawn by the game. Chains are 1 px stepped lines that follow the seat. A possessed seat's top line turns the drift's violet `#5a3a6a`.
- The gold: one flat tone, `#e8bc68`, over the play area; no alpha, no dither. The porch light: flat, stepped, `#f0e0a0` / `#fff8d8` in 1 px `#1a1410` ink.
- The note: `#ffffff` with `#3a2a5a` lines in 1 px ink, no letters. The little one in the baby swing: a snowsuit `#c05a8a` / `#d87aa4` / `#9a4470` (summer: a sun hat in yellows), 1 px ink. Small props (the phone's lit screen, the broom, the cane, the notebook, the library books) in 1 px ink and flat tones.
- People are the game's own townsfolk sheets (winter coats in winter, ordinary clothes otherwise), recoloured by variant in code; the boy stands on the climber's ladder. Ground marks follow the existing convention.

## Sources
- **The place:** the game's own playground data, `js/core/playgrounds.js` (Lake Park's four play areas, measured off the WROC May 2025 aerial). Antigo Chamber, "shelter park trails" brochure (antigochamber.com/media/1393/resized_shelter_park_trails_brochures.pdf): "Lake Park Concession: 301 Third Avenue"; "All Shelters have playground equipment and restrooms within the park and nearby the shelter"; a ball diamond at Lake Park; the RV campground at 815 Hudson St "close to Lake Park, ball diamonds".
- **The town:** claude/character-bible.md 1.2 (a factory and farm town; three factory shifts; NTC); claude/potatoes-and-timber.md and claude/rebuild-decisions.md (NTC's Antigo campus with its labs). The library's door and the post office's footprint are the game's own (`BLD`).
- **Traditions, each in its own words:**
  - Islam: saying "Bismillah" ("in the name of God") before beginning a task, a common everyday practice; shown as an act, no text quoted.
  - The teacher: Kahlil Gibran, *The Prophet* (1923), "On Children" (the parents as the bows, the children as living arrows), paraphrased; public domain in the US.
  - Lutheran: "Now Thank We All Our God" (Martin Rinkart, 1636; tr. Catherine Winkworth, 1858): "Who from our mothers' arms / Hath blessed us on our way", a Thanksgiving hymn in Lutheran hymnals; public domain.
  - Catholic: St. Christopher, patron of travellers; the medal as a parting gift is common practice.
  - Techno-Puritan: claude/techno-puritans-in-antigo.md ("children add their own results rather than simply inheriting their parents' beliefs", the Index).
- **The lesser fiction:** Robert Louis Stevenson, "The Swing" and "Bed in Summer", A Child's Garden of Verses (1885), public domain.
- **The true answer:** a swing is a damped pendulum; without a push it loses height each swing and comes to rest (ordinary physics; no number is given in the game).
- **Heart docs (shape, never quoted as anyone):** claude/why-antigo-and-love.md ("Daimon keeps you; the game lets you go"; the Mother's fence of feelings, "I'd be so sad if you went"; the Father's passive shadow and the father who admits mistakes; elders who act); claude/the-simply-good.md; claude/disordered-loves-frame.md.

**Not verified, so written as stand-ins:** which side of the lake the real playground is on; the exact equipment (the game draws it generic); every routine and hour of every person; that families use it in December (it is plausible in Wisconsin; the cast stays in all seasons).

## What Christian must decide or write
1. **The place.** Is the Lake Park playground the right public place for the parents in town? Is landing there with the flag right?
2. **The pairs.** The mother and her son leaving for Milwaukee; the father on his phone and his boy. Do they ring true for Antigo families without pointing at anyone? Is the St. Christopher medal right for her, and "mandatory Saturdays" right for him?
3. **Later, elsewhere.** The library card and the boots at the post office: keep both, one, or neither?
4. **The door.** Is "five more minutes", the swing that pushes itself, the right first sign of the Great Mother's shadow in town? Is Stevenson's "The Swing" the right lesser fiction? The porch light at stage 3 as the Stories side's way in?
5. **Every line** is a stand-in for you to rewrite.
6. **Stand-in labels shown without a marker.** Option labels aren't passed through the game's stand-in filter, so they are listed here; all are stand-ins:
   - the tell choices: "Let them be"; "Tell: He remembers you always gave one more push"; "Tell: She says you never once got off by yourself"; "Tell: He's been waiting at the top for you to look"; "Tell: He says his dad never came to the park, not once";
   - the door's choices: "Leave it", "Read the note to the end", "Sit on the swing", "Like an old poem", "Something about it is wrong", "It will come to rest";
   - the box titles ("Five more minutes.") and every person's name ("A man on his phone", "The boy's dad", "A woman standing back", "A grandmother with a thermos", and the rest).

## Art waiting (for when ChatGPT is reachable)
None is needed to play. Optional: a seated pose for the townsfolk sheets (adults on a bench, a young man on a swing), so people can sit; and a toddler sheet. Prompt for the toddler: "1994 Super Nintendo JRPG (Final Fantasy VI style) walk sheet, 4 x 4 grid on flat magenta (#ff00ff), at the game's townsfolk pixel size, a two-year-old in a one-piece snowsuit and hood, 1 px #1a1410 outline, flat 3-tone shading, no anti-aliasing, rows down/up/left/right, feet on one baseline, left and right rows mirrored. No text, no logos."

## Tests (Dec 17; Python Playwright and Chrome, desktop 1280x800 by key presses, phone 390x844 with touch on the on-screen pad)
No page errors and no console errors in any run; `DRAFT_R13A.err` stayed empty.
- **Without the flag:** `DRAFT_R13A` undefined, no draft key in localStorage, the Lake Park ride lands at 946,930 as before.
- **Old save:** made without the flag (Lake Park, 946,930), then CONTINUE with the flag: it resumes at 946,930 and walks to the playground. The save has the same keys, plus the game's own `_quiet` and `_bump` flags (not the draft's).
- **Desktop, Saturday 11:30 and noon:** ride lands at 942,904 facing the door; ten A presses on the door leave `fed` at 0; boy then father, Tell, he walks to the slide, closing plays and saves; mother then son, Read the note (fed 1), the son's spell line, push swing C, "It will come to rest" appears and solves it with the son's recognition; then Tell the son, he walks to her, closing plays; ride away, and the mother is on the post office walk once ("The woman from the park").
- **Desktop, Saturday 3:30 p.m.:** Tell the boy (other direction) after a mash on "Let them be" (nobody told); Sit three times (fed 1, 2, 3, each cost shown); the young mother's spell line; the poem (fed 0, lesser 1); the young mother twice unlocks the true answer; solved; ride to the library, the father and boy there once; walk on and they're gone (`later.F` 2).
- **Night, Sunday 2 a.m.:** nobody out; read (fed 1), push a real swing, the true answer solves it.
- **Summer** (`&season=summer`, Saturday 10:30): ordinary clothes, the summer lines ("wipes every seat dry"), the baby's sun hat.
- **Phone, Thursday 4 p.m., touch only in play:** ride, the door in view from the landing; Sit (fed 1); the boy and the father; push swing C; the true answer; page width 390, no horizontal scroll.
- Before/after screenshots in `unwritten/assets/drafts/r13-world-inner/before-after/` (408 KB): `landing-desktop.png`, `playground-desktop.png`, `landing-phone.png`, `door-stage1-and-fed1-desktop.png`, `phone-fed1-and-solved.png`.

## Known weaknesses
- People stand; the game has no sitting frames, so the young man is "at the swings" and the boy stands on the ladder.
- The view is small (12 x 9 cells), so the two pairs are a few steps apart and you find them by walking around the play areas.
- The father and son are gone on weekday mornings and middays (school), by design; preview with `&day=sat`.
- The flat gold covers the sand's own speckle while it lasts (on purpose: a light that doesn't belong there).
- The young man and his mother are only three steps apart now, so the carry is short; her line says why she won't go closer.
