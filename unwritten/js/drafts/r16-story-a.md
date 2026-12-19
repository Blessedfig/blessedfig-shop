# r16-story-a: "The page of blanks" (round 16, Stories)

Flag: `/unwritten/?draft=r16-story-a`. The pull the player panel named strongest (the public Bestiary's rows of ????? and the legend's "not found yet", addiction-research rule 14) put on Daimon's side of the line: the collector's hunger, made physical in downtown Antigo, possessing an invented townsperson who must fill every blank. It is undone with reality: meeting a thing or a person fully instead of ticking it off, and reading true sources where they are kept.

**This draft does not touch the public Bestiary, the map legend or any file outside `js/drafts/` (plus `loader.js`'s one line and the before/after screenshots).** That is a separate proposal for Christian. The draft itself has no counts, totals, ranks or blanks for the player to fill. Even the battle's hit pop says MET, not a number, and nothing the townsfolk say is counted, kept or turned into a weapon.

**Every line of story, NPC, voice and battle text is a stand-in for Christian to rewrite.** Dialog lines carry "(Stand-in.)", which the game strips in view. Battle lines sit under `/* STAND-IN */` comments in `r16-story-a.js` and are all listed below. THE PAGE OF BLANKS is a working title. The man's name ("Len") is said once, at the end, and is a stand-in. Daimon is never named on screen.

## How to reach it
- **In the town:** open the flag, then NEW GAME or CONTINUE. Walk up Clermont Street from the Fig Tree's corner. The page stands in the little paved lot on the south side of the Antigo Public Library, by the alley, one block north of Fifth.
  - On a phone (portrait, taller view) it is in sight from Clermont about six steps north of Fifth.
  - On desktop the BMO roof hides it until you reach the alley mouth, about ten steps north.
  - Face the man (762, 944) or the page (759-760, 944) and press A.
  - It works with your own party in THE STORY, and with the lead alone at LV1 in Explore Town.
- **Previews:**
  - `&hour=13` sets the people's hour and moves the sun; add `&sun=30` for a bright sky.
  - Eight townsfolk stand in and by the lot from 8 am to 6:30 pm by the game's own clock.
  - The man is there at every hour until he is freed ("Streetlight. Got it."). After that he is there only in the daytime, and he isn't writing.
- **Testers:** the title gets one more line under the flag, **THE PAGE OF BLANKS**, with Back (first), Alone at level 1, Two at level 1, and My own party (only with a save). Nothing is saved. A throwaway game goes back to the title.
- **Without the flag** nothing changes. No draft script loads, `window.DRAFT_R16_STORY_A` is undefined, and the title is unchanged (checked).

## What it is
**The place (real, public).** Clermont Street between Fifth and Fourth is the street a player walks to the library, which is on the Keep list. The page stands in the lot beside the library, not on any business front (the lot backs onto the alley), and not on the Fifth/Clermont crossing. The library is never the pull. It sits behind the page as a long quiet wall, and the cure goes the other way: to the museum (the old Carnegie library) to read things in person.

**The man (invented).** He is an old man in a long coat with a pencil, beside a page taller than he is, ticking off everything that passes: "Kid. Afternoon. Got it." / "Every one I fill, two more open under it. That's how you know it's working." The town says who he was without ever explaining him: he could watch one nuthatch for an hour; his wife named every bird on the line. The relief before the harm (rule 5) is his own: "I thought if I wrote every one down, I wouldn't lose any more of them."

**The town around him (the widest voices; nobody gets the same question).** Each person is on their own errand, and each says something in their own tradition that the scene never points at. Talk twice for the second set. Nothing tracks whom you heard.

| Who | Where | Tradition, in their own words | Shown by |
|---|---|---|---|
| A grandmother with large-print books | 750, 946 | Catholic: her mother's rosary ("Nobody finishes a rosary to have it") | the eight o'clock Mass, every morning's beads |
| A retired farmer, waiting | 757, 942 | Lutheran: Ecclesiastes 1:8 KJV ("the eye is not satisfied with seeing") | he is the man's ride; "you plant it, and then you eat supper" |
| A woman with a library bag | 764, 942 | Jewish: Ben Zoma, Pirkei Avot 4:1, paraphrased; Shabbat as a week stopped on purpose | brought him soup |
| A father and his little girl | 771, 946 | Muslim: the hadith that riches are a content heart (Bukhari, Muslim), paraphrased | she names snowflakes ("That one's Bob") |
| A woman carrying a hotdish | 751, 941 | Evangelical: Matthew 6:21 KJV | a meal train for a new baby; would pray for him by name |
| A man returning a book late | 757, 946 | Buddhist: Dhammapada 186, Müller (1881) | twenty minutes' sitting, "nothing to finish" |
| A woman with binoculars | 768, 942 | Secular: Thoreau, *Walden* (1854) | the nuthatch, headfirst, every time |
| A young man shoveling the lot | 755, 943 | None | had every creature in a game; "Felt like nothing. Like closing the fridge." Now he shovels. |

**The door into the drift.** You talk to the man, then choose **Leave it** (first) or **Look at the page**. Up close it "goes down farther than the lot does". Under every box is a line in his hand. At the very bottom is one box with nothing written under it. Then **Leave it** (first) or **Stay**. B also leaves.

## The fight: a rule you read, and the rule turns
LEAVE is first in every menu and always works ("You step back out into the alley. The page doesn't follow."). The cursor opens on the second row. The menu is shuffled every turn.

**First movement: read the blank.** The rule line reads "HERE: STAY WITH IT · TRUE: READ THE SOURCE". Each turn the page holds up one blank: one box on the still lights up, and the plain box under the noise names it.
- **HERE, NOW** (a chickadee on the lamp post, the plow, a kid with a sled, your breath, a bell ringing the hour): **STAY WITH IT.** For example: "Black cap, grey back, that small hard voice… Then it goes. The box stays empty."
- **TRUE** (where the name came from, where the survey started, the first house, when the old library opened): **READ THE SOURCE**, where it is kept, in person. You read the 1922 county History at the museum, page 99, the cabin's own sign, or the old library's own story. The real text is quoted, from what the game's museum already holds.
- Looking up a living thing ("By the time you find the page, it has gone") and guessing a fact ("A guess is just a tick with feelings") both feed it. **TICK IT OFF** and **STRIKE** always feed it ("Two new boxes open under it, hungry").
- The loud voice always pushes the wrong one ("Look it up later! NEXT!", "Just guess! Close enough!").

**Second movement: the page has only him left.** The rule line reads "READ HIM, NOT THE PAGE". The man stands in front of the page.
- **PENCIL UP** (he's looking at something passing, about to tick it): **STAND WITH HIM.** "You stand next to him and look at the plow going by too. Neither of you says anything. He forgets to tick it."
- **STARING AT THE LAST BOX:** **LISTEN.** He says the next thing, in order: his wife and "forty-one years of mm-hm", the book bought after, birds not being enough, and "There's one at the bottom I can't fill. I don't even know what goes there."
- The last box stays blank whatever anybody says. The fight ends only once he has said it all. At the very end he stops looking at things going by, so it gets said.

**Integrated, not destroyed.** The page folds to a pocket notebook. One box is left in it, empty. He looks a long time, then closes it and puts it in his coat, still empty. Across Clermont, his ride: "Len! You want that ride or not?" He goes, and doesn't write it down. Afterward he stands in the lot by day: "Chickadee. Might be the same one as yesterday. I didn't write it down." / "Len. I don't think I ever said. Len." The farmer and the birder each get one new line.

**Losing is gentle:** "You're standing in the alley by the library, snow on your sleeves. Nobody wrote anything down. Nothing is lost." / "He's still at the page. It can wait."

**Taps (phone):** tapping the plain box or the page picks what the blank asks for; tapping the loud box picks TICK IT OFF. A tap is A, so one tap picks and commits (the round-14 pattern).

### Win rates at LV1
These are headless runs of the real battle engine (`DRAFT_R16_STORY_A._test.simFight`), with timed presses off. 20 runs each.

| Strategy | LV1 alone | LV1 with two |
|---|---|---|
| Reading (the right one every turn) | 20/20 | 20/20 |
| Mostly reading (1 wrong in 5) | 20/20 | 20/20 |
| STRIKE only | 0/20 | 0/20 |
| TICK IT OFF only | 0/20 | 0/20 |
| Random (never LEAVE) | 0/20 | 0/20 |
| Mashing A (default cursor) | 0/20 | 0/20 |
| STAY / STAND only | 0/20 | 0/20 |
| READ / LISTEN only | 1/20 | 2/20 |

READ/LISTEN only is right about half the time (it guesses the kind of blank), so it sits near random and rarely gets through. The longest run of no-effect turns under reading is 0, and 1 under mostly reading. Real taps on a phone (Playwright touch, 390x844) won the fight by tapping only the plain box: 9 taps, every one ran the command it pointed at.

## The doors (`window.DRAFT_R16_STORY_A`)
- **World:**
  - `world.place`, `world.page`, `world.man`, `world.stand`, `world.handBack` (`{x: 759, y: 945, dir: 'up'}`, the alley mouth), and `world.onHandBack(fn)` with `{how: 'won' | 'left' | 'lost'}`.
  - The hand-back picture is the library's long south wall, the half-shoveled lot, and a chickadee on the lamp post that nobody writes down.
  - `start({party, lv})` opens the page from elsewhere.
- **Daimon (the Kefka figure):** `daimon.note`, `daimon.onRead(fn)`. A card on the snow where the page stood, in a tall slanting hand (Leave it first, then Read it): "Leave them one box empty. They will fill every other box for me, looking for what goes in it." Unnumbered, with no teaser.
- `state()` and `_test`.

## Rules kept
- **Saves:** `saveGame` is held while it runs, and party, bag, levels and the bestiary record are put back.
  - Draft state lives in `localStorage['unwritten-draft-r16-story-a']`, tied to `G.started` (talk counts, solved).
  - A save made without the flag CONTINUEs under it at the same cell, and still CONTINUEs without it afterwards. The save's text is byte-identical after a LEAVE and after a loss.
- **Addiction research:**
  - rule 5: relief before harm.
  - rule 6: freeing him gives him back a tie, his ride.
  - rule 8: person-first throughout; nobody calls him anything.
  - rule 9: the boss is the pull, never the person.
  - rule 10: no lecture; the north star is never stated.
  - rule 14: the pattern is shown, never used.
- **Grief:** his wife's death is never said, only "After". There is no despair content.
- **The simply good** (the shoveler, the hotdish, the farmer) are never condescended to.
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
- The place: the game's own map (the library's outline and the paved lot between it and the alley, cells 755-769 × 942-944). Not checked on the ground.
- Winter birds (chickadee, nuthatch, downy woodpecker at Wisconsin feeders): common knowledge, unverified for this lot.

## Every stand-in line
**The man (before):**
- "Kid. Afternoon. Got it." (night: "Streetlight. Got it. Kid, out late. Got it.")
- "He writes it down without looking up."
- "Sorry. Can't stop. There's a box for everything. Pigeon. Got it. Plow. Got it."
- "Every one I fill, two more open under it. That's how you know it's working."
- "Behind him a page stands up out of the snow, taller than he is. Rows and rows of empty boxes. A few have ticks in them. More open at the bottom while you watch."
- Again: "Kid. Again. Got it." / "The page behind him has grown another row since you looked."
- Menu: "The man and the page." Leave it · Look at the page.

**Up close:**
- "Up close, the page goes down farther than the lot does."
- "Under every box, a few words in his small careful hand: a chickadee. the plow. where the name came from. the first house. a kid."
- "At the very bottom there is one box with nothing written under it at all."
- THE PAGE OF BLANKS: "Almost done! Just a few more! Then you'll have all of it, and you can stop!"
- "He doesn't look up. The pencil keeps going."
- Menu: "The page." Leave it · Stay.

**People** (first / second / after; plus after-solved where noted): as in the `P` table in the source, verbatim:
- the grandmother (3 lines + after);
- the farmer (first, 3, after, solved: "Took him for coffee yesterday. He talked the whole way about one nuthatch. One.");
- the woman with the library bag (3 + the Shabbat line);
- the father ("Bob");
- the hotdish woman;
- the late-book man;
- the birder (solved: "He was out here this morning with no pencil. Just standing. Headfirst, I told him. He said, I know.");
- the shoveler.

**Battle:**
- **Intro:** "THE PAGE OF BLANKS turns toward you. Every box on it is empty, and every box wants something."
- **Rules:** "Read the blank. Something here, now: STAY WITH IT. Something true: READ THE SOURCE, where it is kept. Ticking it off only feeds it." / "Read him, not the page. Pencil up: STAND WITH HIM. Staring at the last box: LISTEN."
- **Rule lines:** "HERE: STAY WITH IT · TRUE: READ THE SOURCE" / "READ HIM, NOT THE PAGE".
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
- **Met:** "You stand next to him and look at [the chickadee on the lamp post / the plow going by / the kid with the sled / the snow coming down] too. Neither of you says anything. He forgets to tick it."
- **His four beats:**
  1. "She knew all of them. She'd say nuthatch, and I'd say mm-hm. Forty-one years of mm-hm."
  2. "After, I bought the book. I thought if I wrote every one down, I wouldn't lose any more of them."
  3. "Then birds weren't enough. The plow. Dates. Who sat where at church. Every box I filled, two more."
  4. "There's one at the bottom I can't fill. I don't even know what goes there."
- **Foe moves:** NEXT!: "It turns a fresh page at you. Every box on it is empty. It hurts to look at that many." / ALMOST DONE: ""Just one more, and then you're done!" It is never one more."
- **Bestiary notes** (draft-only foe, not in the public list): "Not a monster: wanting to keep every good thing, so badly there is no time to have one." / "Under the noise, very quietly: "If I miss one, I lose it.""

**Ending:** the eight lines in `ENDING` (the page stops; the pencil "as if he isn't sure whose it is"; the fold; one box left; into his coat, still empty; "Len! You want that ride or not?"; "He lifts a hand. He goes. He doesn't write it down."; the card on the snow). The card is above. "You put it in your pocket. Somebody ought to see this."

**Street:**
- won: "Clermont Street, by the library. The same snow as everywhere else." / "Down at Fifth a door opens and somebody laughs at something." / "A chickadee lands on the lamp post, looks at you, and goes. Nobody writes it down."
- left: "You step back out into the alley. The page doesn't follow. It doesn't need to; it's patient." / "Clermont Street. A plow goes by, and nobody writes it down."
- lost: above.

**After:** the man ×3 lines (above). The page's spot: "The lot, half shoveled. Where the page stood the snow is smooth, like nothing was ever written on it."

**Tester:** "(Test) The page of blanks, by flag. Who goes? Nothing is saved, and everything is put back after."

## Questions for Christian
1. **The place.** Is the lot beside the library right, given that the library is the town's reader and should never look like the pull? The alternative is another public spot just off Clermont with no building behind it.
2. **His name.** "Len", said once at the end. Keep him unnamed instead?
3. **The facts.** All are from what the museum already holds (the 1922 History, p. 99, the cabin, the 1905 library). Do you want others, such as the Opera House or the Post Office?
4. **The Bestiary itself.** This draft leaves it alone. The ????? rows are a separate proposal.
5. **The young man's game** ("collect every creature"). Too near a real franchise's tagline? Change it?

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
  - the walk up Clermont, the lot with all eight people (`&hour=13`), the man, the page, both movements, the ending, the card, the street hand-back, and the man after;
  - LEAVE in battle, losing (STRIKE only, through the real UI), the title tester door, and a real-tap fight on the phone.
  - Zero page errors and zero console errors.
- **Without the flag:** no draft script loaded, no API, title unchanged.
- **Saves:** made unflagged; CONTINUEs flagged and unflagged at the same cell. The save's text is byte-identical after continue, after LEAVE and after a loss.
- **Screenshots:** `unwritten/assets/drafts/r16-story-a/before-after/`.
- **Scripts:** in the round scratchpad, `r16/story-a/`: `sim.py`, `play.py`, `check.py`, `tapfight.py`.
