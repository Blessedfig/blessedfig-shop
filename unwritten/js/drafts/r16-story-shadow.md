# r16-story-shadow: "The page of blanks" (round 16, Stories)

Flag: `/unwritten/?draft=r16-story-shadow`. The pull the player panel named strongest (the public Bestiary's rows of ????? and the legend's "not found yet", addiction-research rule 14) put on Daimon's side of the line: the collector's hunger, made physical in downtown Antigo, possessing an invented townsperson who must fill every blank. It is undone with reality: meeting a thing or a person fully instead of ticking it off, and reading true sources where they are kept.

**This draft does not touch the public Bestiary, the map legend or any file outside `js/drafts/` (plus `loader.js`'s one line and the before/after screenshots).** That is a separate proposal for Christian. The draft itself has no counts, totals, ranks or blanks for the player to fill. Even the battle's hit pop says MET, not a number, and nothing the townsfolk say is counted, kept or turned into a weapon.

**Every line of story, NPC, voice and battle text is a stand-in for Christian to rewrite.** Dialog lines carry "(Stand-in.)", which the game strips in view. Battle lines sit under `/* STAND-IN */` comments in `r16-story-shadow.js` and are all listed below. THE PAGE OF BLANKS is a working title. The man's name ("Len") is said once, at the end, and is a stand-in. Daimon is never named on screen.

## How to reach it
- **In the town:** open the flag, then NEW GAME or CONTINUE. Walk east along Fifth from the Fig Tree. The page stands in **Kingsbury Park**, the pocket park on the south side of Fifth just before Superior (the gap between 715 and 705 Fifth; the game's own park box, 781-784 × 962-970). There is no building behind it.
  - From the north sidewalk (both sizes), a few blank slips of paper blow out of the park and skitter west across Fifth.
  - From the south sidewalk the page itself is in view (desktop and phone).
  - Face the man (783, 965) or the page (781-782, 964) and press A.
  - It works with your own party in THE STORY, and with the lead alone at LV1 in Explore Town.
- **Previews:**
  - `&hour=13` sets the people's hour and moves the sun; add `&sun=30` for a bright sky.
  - Eight townsfolk stand in and by the little park from 8 am to 6:30 pm by the game's own clock.
  - The man is there at every hour until he is freed ("Streetlight. Got it."). After that he is there only in the daytime, and he isn't writing.
- **Testers:** the title gets one more line under the flag, **THE PAGE OF BLANKS**, with Back (first), Alone at level 1, Two at level 1, and My own party (only with a save). Nothing is saved. A throwaway game goes back to the title.
- **Without the flag** nothing changes. No draft script loads, `window.DRAFT_R16_STORY_SHADOW` is undefined, and the title is unchanged (checked).

## After the judging (round 16 must-fixes)
- **Moved** off the library's lot to Kingsbury Park on Fifth (no building behind it). Every line that named the library, Clermont or the alley in the scene, the loss, the leave and the hand-back now names the park or Fifth; the hand-back picture is redrawn.
- **A cue from the street:** blank slips blowing west across Fifth from the park, visible from the north sidewalk at both sizes; the page itself is in view from the south sidewalk.
- **READ THE SOURCE is now GO READ IT,** so it fits the menu column at both sizes.
- **The young man's game** no longer echoes a franchise tagline ("one of everything").
- **The battle still:** the page sits 4 px lower (its top is no longer clipped), its ribbon is shorter and the man stands 4 px higher, so the desktop plain box stays off both.
- **Folded in from the rival:** if this save really read the matching museum page, GO READ IT carries further, with its own line. The museum doesn't record pages, so while the flag is on the draft notices the museum's own lines in its own key; the cabin also counts from the game's own `G.seen` (read-only). Unseen, unnumbered, no new save field. A page read without the flag isn't noticed (except the cabin).
- **Renamed** from r16-story-a to r16-story-shadow (files, global `DRAFT_R16_STORY_SHADOW`, storage key, screenshot folder).

## After the council (round 16)
- **The rule line** is hidden while a battle message shows, so it never covers his confession (both sizes).
- **No numbers, no verdicts:** the victory line is "The page lets go." (no "Understood."); heals in this fight pop nothing; the foe's window name is "PAGE OF BLANKS" so it isn't cut off; the cursor always opens on STAY WITH IT / STAND WITH HIM, never a row that feeds it; the page sits 8 px lower (ribbon shortened to stay clear of the plain box).
- **Show, don't state:** the townsfolk's glosses are cut and replaced by acts (a bead moved at the light; a farmer standing at his field in December; a dog-eared page read and closed; Shabbat candles set out). The bestiary note is seen, not explained. The Daimon card is now nearly wordless: a square of stiff paper with one empty box drawn in long thin strokes, drawn on screen; no keepsake ("The snow starts to cover it again."). "Doesn't write it down" is kept once, in the ending.
- **Fresh, not repeated:** no "supper"; no shoveling (the young man carries his aunt's sewing machine to be fixed); the birder's birds are waxwings and the brown creeper (his hour on one bird kept); the page's bird is a cardinal; the card is no longer "in a tall slanting hand".
- **Len has his own colours:** the elder sheet recoloured in code (greys to a warm brown coat, blues to deep green), never the plain sheet another draft uses.

## What it is
**The place (real, public).** Kingsbury Park, the pocket park on Fifth, on the walk east from the Fig Tree: public, with no building behind the page and no business front (the neighbours' side walls only flank it), and not on the Fifth/Clermont crossing. The cure goes elsewhere in town: to the museum on Superior (the old Carnegie library) to read things in person.

**The man (invented).** He is an old man in a long coat with a pencil, beside a page taller than he is, ticking off everything that passes: "Kid. Afternoon. Got it." / "Every one I fill, two more open under it. That's how you know it's working." The town says who he was without ever explaining him: he could watch one nuthatch for an hour; his wife named every bird on the line. The relief before the harm (rule 5) is his own: "I thought if I wrote every one down, I wouldn't lose any more of them."

**The town around him (the widest voices; nobody gets the same question).** Each person is on their own errand, and each says something in their own tradition that the scene never points at. Talk twice for the second set. Nothing tracks whom you heard.

| Who | Where | Tradition, in their own words | Shown by |
|---|---|---|---|
| A grandmother with large-print books | 778, 961 | Catholic: her mother's rosary | moves one bead along, and waits for the light before the next |
| A retired farmer, waiting | 780, 968 | Lutheran: Ecclesiastes 1:8 KJV ("the eye is not satisfied with seeing") | he is the man's ride; still drives out in December to stand at the edge of his field |
| A woman with a library bag | 787, 961 | Jewish: Ben Zoma, Pirkei Avot 4:1, paraphrased; Shabbat as a week stopped on purpose | brought him soup |
| A father and his little girl | 784, 969 | Muslim: the hadith that riches are a content heart (Bukhari, Muslim), paraphrased | she names snowflakes ("That one's Bob") |
| A woman carrying a hotdish | 775, 961 | Evangelical: Matthew 6:21 KJV | a meal train for a new baby; would pray for him by name |
| A man returning a book late | 780, 962 | Buddhist: Dhammapada 186, Müller (1881) | opens it to a dog-eared page, reads a line to himself, closes it |
| A woman with binoculars | 784, 963 | Secular: Thoreau, *Walden* (1854) | waxwings in the crabapples; the brown creeper he taught her, up and round the trunk |
| A young man carrying a sewing machine | 781, 967 | None | had "one of everything" in a game; "Felt like nothing. Like closing the fridge." Now he fixes things: his aunt's machine, not fixed yet, which is why he's carrying it |

**The door into the drift.** You talk to the man, then choose **Leave it** (first) or **Look at the page**. Up close it "goes down farther than the park does". Under every box is a line in his hand. At the very bottom is one box with nothing written under it. Then **Leave it** (first) or **Stay**. B also leaves.

## The fight: a rule you read, and the rule turns
LEAVE is first in every menu and always works ("You step back out onto the Fifth Avenue sidewalk. The page doesn't follow."). The cursor opens on the second row. The menu is shuffled every turn.

**First movement: read the blank.** The rule line reads "HERE: STAY WITH IT · TRUE: GO READ IT". Each turn the page holds up one blank: one box on the still lights up, and the plain box under the noise names it.
- **HERE, NOW** (a cardinal on the lamp post, the plow, a kid with a sled, your breath, a bell ringing the hour): **STAY WITH IT.** For example: "Black cap, grey back, that small hard voice… Then it goes. The box stays empty."
- **TRUE** (where the name came from, where the survey started, the first house, when the old library opened): **GO READ IT**, where it is kept, in person. **If you really read that page in the museum this save** (or looked at the cabin), the answer carries further: a stronger effect and its own line ("You don't have to go. You stood in the museum and read it yourself…"). Nothing is shown or counted. You read the 1922 county History at the museum, page 99, the cabin's own sign, or the old library's own story. The real text is quoted, from what the game's museum already holds.
- Looking up a living thing ("By the time you find the page, it has gone") and guessing a fact ("A guess is just a tick with feelings") both feed it. **TICK IT OFF** and **STRIKE** always feed it ("Two new boxes open under it, hungry").
- The loud voice always pushes the wrong one ("Look it up later! NEXT!", "Just guess! Close enough!").

**Second movement: the page has only him left.** The rule line reads "READ HIM, NOT THE PAGE". The man stands in front of the page.
- **PENCIL UP** (he's looking at something passing, about to tick it): **STAND WITH HIM.** "You stand next to him and look at the plow going by too. Neither of you says anything. He forgets to tick it."
- **STARING AT THE LAST BOX:** **LISTEN.** He says the next thing, in order: his wife and "forty-one years of mm-hm", the book bought after, birds not being enough, and "There's one at the bottom I can't fill. I don't even know what goes there."
- The last box stays blank whatever anybody says. The fight ends only once he has said it all. At the very end he stops looking at things going by, so it gets said.

**Integrated, not destroyed.** The page folds to a pocket notebook. One box is left in it, empty. He looks a long time, then closes it and puts it in his coat, still empty. Out on Fifth, his ride: "Len! You want that ride or not?" He goes, and doesn't write it down. Afterward he stands in the little park by day: "Chickadee. Might be the same one as yesterday. I didn't write it down." / "Len. I don't think I ever said. Len." The farmer and the birder each get one new line.

**Losing is gentle:** "You're standing at the edge of the little park, snow on your sleeves. Nobody wrote anything down. Nothing is lost." / "He's still at the page. It can wait."

**Taps (phone):** tapping the plain box or the page picks what the blank asks for; tapping the loud box picks TICK IT OFF. A tap is A, so one tap picks and commits (the round-14 pattern).

### Win rates at LV1 (re-run after the must-fixes, Dec 19)
These are headless runs of the real battle engine (`DRAFT_R16_STORY_SHADOW._test.simFight`), with timed presses off. 20 runs each.

| Strategy | LV1 alone | LV1 with two |
|---|---|---|
| Reading (the right one every turn) | 20/20 | 20/20 |
| Mostly reading (1 wrong in 5) | 20/20 | 20/20 |
| STRIKE only | 0/20 | 0/20 |
| TICK IT OFF only | 0/20 | 0/20 |
| Random (never LEAVE) | 0/20 | 0/20 |
| Mashing A (default cursor) | 0/20 | 0/20 |
| STAY / STAND only (pre-fix run) | 0/20 | 0/20 |
| READ / LISTEN only (pre-fix run) | 1/20 | 2/20 |

READ/LISTEN only is right about half the time (it guesses the kind of blank), so it sits near random and rarely gets through. The longest run of no-effect turns under reading is 0, and 1 under mostly reading. Real taps on a phone (Playwright touch, 390x844) won the fight by tapping only the plain box: 11 taps after the fixes, every one ran the command it pointed at.

## The doors (`window.DRAFT_R16_STORY_SHADOW`)
- **World:**
  - `world.place`, `world.page`, `world.man`, `world.stand`, `world.handBack` (`{x: 783, y: 962, dir: 'down'}`, the park's front), and `world.onHandBack(fn)` with `{how: 'won' | 'left' | 'lost'}`.
  - The hand-back picture looks north from the park between its two brick side walls, across Fifth to a row of generic fronts (no signs), with a bench, the lamp post and a chickadee that nobody writes down.
  - `start({party, lv})` opens the page from elsewhere.
- **Daimon (the Kefka figure):** `daimon.note`, `daimon.onRead(fn)`. A square of stiff paper pressed face up into the snow where the page stood (Leave it first, then Look at it): one empty box, drawn in long thin strokes, nothing written. Unnumbered, with no teaser. The old written line ("Leave them one box empty…") is kept here only for Christian, not in the game.
- `state()` and `_test`.

## Rules kept
- **Saves:** `saveGame` is held while it runs, and party, bag, levels and the bestiary record are put back.
  - Draft state lives in `localStorage['unwritten-draft-r16-story-shadow']`, tied to `G.started` (talk counts, solved, and which of the four museum facts the museum showed you while the flag was on).
  - A save made without the flag CONTINUEs under it at the same cell, and still CONTINUEs without it afterwards. The save's text is byte-identical after a LEAVE and after a loss.
- **Addiction research:**
  - rule 5: relief before harm.
  - rule 6: freeing him gives him back a tie, his ride.
  - rule 8: person-first throughout; nobody calls him anything.
  - rule 9: the boss is the pull, never the person.
  - rule 10: no lecture; the north star is never stated.
  - rule 14: the pattern is shown, never used.
- **Grief:** his wife's death is never said, only "After". There is no despair content.
- **The simply good** (the young man with the sewing machine, the hotdish, the farmer) are never condescended to.
- **Traditions:** evenhanded, each in its own words and shown by an act. The pull never speaks through a tradition-tagged figure. Ojibwe and Menominee voices are left out rather than written thinly.
- **Art:** no image file was added (only before/after screenshots).
  - Every still (the page, the man in three poses, the notebook) is drawn at 1:1 on its own grid with 1 px #1a1410 ink and flat tones, and shown at exactly 2x.
  - The page in battle is 68x70, inside the 150x140 boss box, so the engine's own fit is exactly 2x.
  - The fold is a crop, never a resize. The world prop is whole-pixel fills.
  - The townsfolk are the game's own sheets.

## Sources
- The 1922 county History, p. 99 (as transcribed in the game's museum, `js/core/museum.js`):
  - the name ("Nequi-Antigo-Seebeh… balsam evergreen river");
  - the survey ("at the south end of what is known today as Virginia street on October 12, 1878", "with the single assistance of his daughter, Virginia").
- The Deleglise cabin, 1878, elm log walls, the first house: the museum's sign and room text in `museum.js`.
- The Carnegie library: opened November 7, 1905, the library until 1997 (`museum.js`).
- Ecclesiastes 1:8 and Matthew 6:21 (KJV).
- Pirkei Avot 4:1 (Ben Zoma), paraphrased.
- Sahih al-Bukhari 6446 / Sahih Muslim 1051 ("riches is self-contentment"), paraphrased.
- Dhammapada 186, tr. F. Max Müller (1881).
- Thoreau, *Walden* (1854), "Where I Lived, and What I Lived For", lightly paraphrased.
- The place: the game's own map and park box (`TF_PARKBOX['Kingsbury Park']`, core/townfolk.js). Not checked on the ground.
- Winter birds (cardinal; Bohemian and cedar waxwings in crabapples; the brown creeper's spiral up a trunk, then down to the next tree's foot): common knowledge in Wisconsin, unverified for this park.

## Every stand-in line
**The man (before):** (ending: "Out on Fifth somebody calls, “Len! You want that ride or not?”")
- "Kid. Afternoon. Got it." (night: "Streetlight. Got it. Kid, out late. Got it.")
- "He writes it down without looking up."
- "Sorry. Can't stop. There's a box for everything. Pigeon. Got it. Plow. Got it."
- "Every one I fill, two more open under it. That's how you know it's working."
- "Behind him a page stands up out of the snow, taller than he is. Rows and rows of empty boxes. A few have ticks in them. More open at the bottom while you watch."
- Again: "Kid. Again. Got it." / "The page behind him has grown another row since you looked."
- Menu: "The man and the page." Leave it · Look at the page.

**Up close:**
- "Up close, the page goes down farther than the park does."
- "Under every box, a few words in his small careful hand: a cardinal. the plow. where the name came from. the first house. a kid."
- "At the very bottom there is one box with nothing written under it at all."
- THE PAGE OF BLANKS: "Almost done! Just a few more! Then you'll have all of it, and you can stop!"
- "He doesn't look up. The pencil keeps going."
- Menu: "The page." Leave it · Stay.

**People** (first / second / after; plus after-solved where noted): as in the `P` table in the source, verbatim:
- the grandmother (3 lines + after);
- the farmer (first, 3, after, solved: "Took him for coffee yesterday. He talked the whole way about a little brown bird going round a tree.");
- the woman with the library bag (3 + the Shabbat line);
- the father ("Bob");
- the hotdish woman;
- the late-book man;
- the birder (solved: "He was out here this morning with no pencil. watching the tree by the wall. Up and round, I told him. He said, I know.");
- the young man with the sewing machine (first: "My aunt's sewing machine. Taking it to get fixed…"; after: "Setting it down a second. Okay. Okay. Up.").

**Battle:**
- **Intro:** "THE PAGE OF BLANKS turns toward you. Every box on it is empty, and every box wants something."
- **Rules:** "Read the blank. Something here, now: STAY WITH IT. Something true: GO READ IT, where it is kept. Ticking it off only feeds it." / "Read him, not the page. Pencil up: STAND WITH HIM. Staring at the last box: LISTEN."
- **Rule lines:** "HERE: STAY WITH IT · TRUE: GO READ IT" / "READ HIM, NOT THE PAGE".
- **Turn:** "The page runs out of things to want. It has only him left." / "He stands in front of it with the pencil. The last box at the bottom stays empty, whatever anybody says."
- **Blanks** (caption / plain line / met):
  - A CHICKADEE;
  - THE PLOW;
  - A KID WITH A SLED;
  - YOUR BREATH;
  - THE BELL ("You lost count. That's fine.");
  - WHERE THE NAME CAME FROM;
  - WHERE THE SURVEY STARTED;
  - THE FIRST HOUSE;
  - WHEN THE OLD LIBRARY OPENED.

  All are in `BLANKS`, verbatim.
- **Loud voice:**
  - here: "GOT IT? Tick it! Look it up later! NEXT!" / "Don't look at it, it'll go! Tick it before it goes!" / "Quick! Write it down! There are so many more!"
  - true: "Just guess! Close enough! Tick!" / "Who has time to go and read it? Tick it and move on!" / "Everybody knows that one. Tick!"
  - man: "Next! Next! Don't look up!" / "Almost done! Just one more!" / "Don't stop now, you'll lose your place!"
- **Misses:** "You look it up instead of looking at it. By the time you find the page, it has gone. The page ticks it anyway." / "You stand and stare and guess. A guess is just a tick with feelings. The page takes it." / "You tick it off. Two new boxes open under it, hungry." / "He ticks it. Two more boxes open under it." / "You tear a corner off the page. It grows back with more boxes on it." / "You swing at the page. It turns, and there's a fresh one underneath, all empty." / "You stand next to him and stare at the empty box too. It gets bigger the longer you both look." / "You wait for him to talk. He's busy. "Plow. Got it."" / "Nobody met it. The page opens another row."
- **Met:** "You stand next to him and look at [the cardinal on the lamp post / the plow going by / the kid with the sled / the snow coming down] too. Neither of you says anything. He forgets to tick it."
- **His four beats:**
  1. "She knew all of them. She'd say brown creeper, and I'd say mm-hm. Forty-one years of mm-hm."
  2. "After, I bought the book. I thought if I wrote every one down, I wouldn't lose any more of them."
  3. "Then birds weren't enough. The plow. Dates. Who sat where at church. Every box I filled, two more."
  4. "There's one at the bottom I can't fill. I don't even know what goes there."
- **Foe moves:** NEXT!: "It turns a fresh page at you. Every box on it is empty. It hurts to look at that many." / ALMOST DONE: ""Just one more, and then you're done!" It is never one more."
- **Bestiary notes** (draft-only foe, not in the public list): "It has no eyes. Only boxes, and two of them are dark." / "Under the noise, very quietly: "If I miss one, I lose it.""

**Ending:** the eight lines in `ENDING` (the page stops; the pencil "as if he isn't sure whose it is"; the fold; one box left; into his coat, still empty; "Len! You want that ride or not?"; "He lifts a hand. He goes. He doesn't write it down."; "Where the page stood, a square of stiff paper is pressed face up into the snow."). Menu: "Something in the snow." Leave it · Look at it. Look: "One empty box, drawn in long thin strokes. Nothing else." (the card drawn on screen) / "The snow starts to cover it again."

**Street:**
- won: "The little park on Fifth. The same snow as everywhere else." / "Across the street a door opens and somebody laughs at something." / "A cardinal lands on the lamp post, looks at you, and goes."
- left: "You step back out onto the Fifth Avenue sidewalk. The page doesn't follow. It doesn't need to; it's patient." / "Fifth Avenue. A plow goes by."
- lost: above.

**After:** the man ×3 lines (above). The page's spot: "The little park. Where the page stood the snow is smooth, like nothing was ever written on it."

**Tester:** "(Test) The page of blanks, by flag. Who goes? Nothing is saved, and everything is put back after."

## Questions for Christian
1. **The place.** Kingsbury Park (moved here from the library's lot after judging). Is a pocket park between two storefronts right, with its neighbours' walls only at its sides?
2. **His name.** "Len", said once at the end. Keep him unnamed instead?
3. **The facts.** All are from what the museum already holds (the 1922 History, p. 99, the cabin, the 1905 library). Do you want others, such as the Opera House or the Post Office?
4. **The Bestiary itself.** This draft leaves it alone. The ????? rows are a separate proposal.
5. **The young man's game** now reads "the whole point was to have one of everything" (reworded after judging).

## Art waiting (for a run with ChatGPT; agreed chat only, artcheck after)
1. **THE PAGE OF BLANKS, foe still,** 136x140, 1994 SNES FF6-style painted still on flat magenta:
   - A tall ledger page torn from a book, standing on its torn bottom edge like teeth, a red ribbon bookmark hanging out like a tongue, two more pages fanned behind.
   - A grid of empty boxes in ink, a few ticked. The two top boxes are dark, like eyes. The bottom-right box is always plain and empty.
   - Crisp 1 px #1a1410 outline, 3 flat tones of cream paper, light from the upper left.
   - Never: letters, numbers, logos.
2. **The man, three poses:** pencil up, head bowed at the page, and hands in his coat with a notebook. Long grey-brown coat, red scarf, navy cap, white stubble. Same rules.
3. **The backdrop,** 384x196: white winter sky, blank slips of paper falling like snow, flat grey roofs of a small-town block (no signs), and snow on the ground ruled into a receding grid of boxes. Uncanny-to-storied drift: plain and wrong.

## Testing
- **Desktop 1280x800 and phone 390x844** (is_mobile, has_touch):
  - the walk along Fifth (slips from the north sidewalk, the page from the south), the park with all eight people (`&hour=13`), the man, the page, both movements, the ending, the card, the street hand-back, and the man after;
  - LEAVE in battle, losing (STRIKE only, through the real UI), the title tester door, and a real-tap fight on the phone.
  - Zero page errors and zero console errors.
- **Without the flag:** no draft script loaded, no API, title unchanged.
- **Saves:** made unflagged; CONTINUEs flagged and unflagged at the same cell. The save's text is byte-identical after continue, after LEAVE and after a loss.
- **Screenshots:** `unwritten/assets/drafts/r16-story-shadow/before-after/`.
- **Scripts:** in the round scratchpad, `r16/story-a/`: `sim.py`, `play.py`, `check.py`, `tapfight.py`.
