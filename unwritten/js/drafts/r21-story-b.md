# r21-story-b: "Same Again" (round 21, Stories)

Flag: `/unwritten/?draft=r21-story-b`. A servant of Daimon from heart theme 2 (claude/heart-themes-from-the-store.md): **the bestseller its maker hates**, the thing everyone buys, which the one making it dreads. It's about success as a cage, and about making what sells against making what you love. Drift stage 2 (uncanny). It stands at one real public place: the U.S. Post Office, 501 Clermont Street, in the week before Christmas.

The maker is invented: a woodcarver of about sixty, a man, with a carved bear. He isn't the store, its owner, Christian or anyone in his life, and nothing in him comes from the store's own history. The theme doc gives the theme only. No business is the villain, and selling isn't either: the young woman with the soap says so in her own words, and the game agrees with her that you need both. The only villain is the pull to be nothing but the thing that sells.

**Every line of story, NPC, voice and battle text is a stand-in for Christian to rewrite.** Dialog lines carry "(Stand-in.)", which the game strips in view. Battle lines sit under `/* STAND-IN */` comments in `r21-story-b.js`. Every line is listed at the end of this file. SAME AGAIN and THE BESTSELLER are working titles. Daimon is never named, and nobody is named.

## How to reach it
- **MAP > PLACES > U.S. Post Office.** The ride stops at the door (the game's own landing), and one step in enters the lobby. Under the flag, the entry line adds: "At the end of the counter, a stack of boxes goes up and up." **While that line is up, the view rises and swings left to the stack, with the carver beside it, and settles back on you once it's read or you move** (judges' change; only the picture moves, never your cell or the save; it doesn't happen after the solve, or when you're already standing near the counter). The stack is at the left end of the counter. Stand in front of it and press A. The carver stands just to its right.
- **Testers:** under the flag the title screen gets **SAME AGAIN**, with Back (first), Alone at level 1, Two at level 1, and My own party (only with a save). Nothing is saved, and party, bag and levels are put back afterwards.
- **Previews** (people keep the window's real hours; the stack keeps none). **School break comes from the living town's own calendar** (`RT.P.r19.breakDays`, Dec 23 to Jan 1, from the public r19-world-a; the same numbers are the fallback), so the lobby's children are out on the same days as the town's. Mon Dec 21 and Tue Dec 22 are school days. `&school=out` previews a break day (Dec 28), `&school=in` a school day (Dec 15).
  - `&hour=11&day=mon&school=out`: a break-week morning. The carver, the boy and his dad, the girl and her grandpa, the card writer, the man with the little box, and the man at the window with a rosary.
  - `&hour=13&day=tue&school=out`: break-week afternoon. The same people, but the sweater knitter replaces the man with the little box.
  - `&hour=11&day=mon` on the real Dec 21 or 22: a school day. No children until the bell.
  - `&hour=11&day=tue&school=in`: a school-day morning (`school=in` previews a day in mid-December). No children; the carver, the card writer and the man with the little box.
  - `&hour=15.5&day=tue&school=in`: after the bell. The children come in for the last half hour.
  - `&hour=10&day=sat`: Saturday, 9 to noon.
  - `&hour=11&day=sun` or `&hour=12.5&day=sat`: closed. The stack is still there: "The window is closed. The lobby lights are low. The stack keeps growing anyway."
- **Without the flag** nothing changes. `r21-story-b.js` is never requested, `window.DRAFT_R21_STORY_B` is undefined, the title shows NEW GAME and ALMANAC, and the post office is the game's own.

## What it is
**The wrongness, seen at a glance.** At the left end of the counter, a stack of small kraft boxes rises past the counter and the sorting shelves, out of sight above the room. Every box has the same red ribbon and the same little stamp of a sitting bear. People in line step around it "the way you step around a coat rack". The rest of the post office is its ordinary self. The clerk, asked, frowns "as if counting it, and losing count."

**Him: a carver of about sixty.** He wears a red wool coat, a green knit cap and a short grey beard, and he is taping a box. Twenty-six years ago he carved a little bear one winter, off the woodpile, for nobody. Somebody bought it, and then everybody did. He has been at the counter every open day since before Thanksgiving, and every box he tapes, there's another. The relief comes before the harm (rule 5): "You want a bear? Everybody wants a bear." / "Before the bear, I was a man who whittled. Now I'm the bear man. Who says no to that?" The harm: "My hands make them. I'm somewhere else. I sand them in my sleep." What he loves is in his coat: half a ruffed grouse in basswood, the head and ruff carved, the tail still a block, "since the spring before last."

**The stack holds two orders.** Leave it comes first in every menu.

| Held order | What it claims | The true thing, found in a child's hands | True decoy (feeds it) |
|---|---|---|---|
| THE BEAR THAT NEVER SLEEPS | "Christmas doesn't wait. Neither does the bear." | A boy (about 8) in line with his dad reads it from his library book on the second talk: Wisconsin's black bears go into their dens in October and come out in late March or April, and the cubs are born in January while the mother sleeps | "People really do love that bear" (his own words) |
| THE ONLY THING THEY WANT | "Nobody waits for anything slow. Nobody wants your birds." | A girl (about 10) at the lobby table with her grandpa reads it from her winter-break packet on the second talk: in 1928 the county voted yes to a county forest on the land the loggers cut; the Antigo paper called it the first in Wisconsin; it's about 130,000 acres now. "They voted for trees they'd never even get to cut." | "A man has to make a living" (his own words) |

- **A made-up answer** ("Say it's only one more year") or a decoy costs a little: the fight's foe has 5% more to it, up to three times.
- **The lesser fiction:** Aesop, "The Goose That Laid the Golden Eggs" (told in our own words). It answers an order at half strength ("Something in it still wants one more egg"). In the fight, a truth you found still counts in full over it.
- **Look for yourself (folded in from r21-story-a, where the truth is your own looking: "It's blue").** Here nobody tells you anything: face the front window (the row of windows either side of the way in) and press A. "You look out the front window yourself. / Clermont Street. The post office steps, trodden every which way since nine: big boots, little boots, the round dots of a cane, a dog. Somebody stopped halfway up and turned around. / Not one print the same as the next." If you looked, the first time you REFLECT his hands in the second movement you tell him what you saw ("He looks past the stack, at the window."), and in the ending he stops on the top step on his way out, looks down at all the prints a while, "Then he adds his own." It changes no numbers in the fight.
- **"Ask to see the grouse"** (from the third talk with him on): he takes it out, says what it is ("Basswood. From up the county. They drum on a log in the spring, grouse."), and says "Huh. I forgot I liked this." If you asked, the ending changes one line: he hands the grouse to you to set on the counter ("You asked").

**The post office's people (each shown by an act; talk twice for the second set; nothing tracks whom you heard).**

| Who (age) | Cell (room grid) | Hours | Shown by |
|---|---|---|---|
| The carver (about 60) | beside his stack, at the counter | any open hour, until it's solved | taping box after box |
| A boy in line with a book (about 8) | in line, beside his dad | any open hour on break days and Saturday; 3:10 to 4 on school days | reading his bear book out loud |
| His dad, with a box to send back | in line | the same | waves the woman with the cane ahead of him, and the next one too; keeps a hand on the boy's hat |
| A girl at the table with a packet (about 10) | at the lobby table | the same | does her winter-break social studies |
| Her grandpa, with one stamp (elder) | beside her | the same | buys one stamp a day, "hello to the clerk, hello to whoever's in line"; holds it up to the light |
| A woman writing Christmas cards (elder) | across the table | weekdays 10 to 4; Saturday | writes one card at a time, front of the address book to back; her lips move over each name before she seals it ("One card, one name, one prayer.") |
| A man with a little box (elder) | next in line at the window | weekdays 9 to noon | chocolate coins for his granddaughter; "Hanukkah was early this year. Late is still on time"; writes her name in Hebrew letters and in English |
| A man at the window with a rosary (elder; folded in from r21-story-a) | at the front window, two steps right of the way in, looking out at Clermont Street | weekdays 10:30 to 1:30; Saturday | finishes the decade before he looks round ("I say one for whoever's in line. It's a long line today."); on the second talk he tears open a hand warmer and holds it out to you, already warm. If you've met him, losing the fight ends with a hand warmer pushed into your mitten. |
| A young woman with boxes of dog sweaters (20s) | in the lobby | weekdays noon to 4 | "Find what sells and do more of it. That's not evil, that's rent." Then: one weird batch a month just for her ("It sells terribly. It's my favourite."). "You need both." |
| The game's own clerk | behind the window | always | three questions under the flag: stamps (the game's own line), the man with all the boxes, and "your work, this time of year" ("The line is the line. I can only do the one in front of me.") |

**The lenses, widened.** Each speaks for itself in one person, and none is anybody's villain:
- **Market and consumerism:** the sweater knitter, fairly ("that's rent"), and the stack's own voice ("A gift for under twenty? Bear.").
- **Marx on alienated work:** the carver ("My hands make them. I'm somewhere else.").
- **The Stoic:** the clerk ("I can only do the one in front of me.").
- **Craft and tradition:** the bird carved from life, "never the same twice".
- **Civic and secular humanist:** the 1928 vote for trees nobody voting would cut.
- **Christian:** the card writer's one prayer per name, and the man at the window with the rosary, who says one for whoever's in line and gives you a hand warmer (an act; he doesn't explain it).
- **Jewish:** the man's late Hanukkah box, written in two alphabets.
- **Rest:** the bear's winter, which needs no tradition to name it. The Sabbath and the fallow season are there without being said.

## The fight (THE STORY only): a rule you read, then it has only him left
LEAVE is first in every menu and always works ("You step back from the end of the counter. The stack doesn't follow."). The other rows are the game's own commands, shuffled every turn: QUESTION, LISTEN, REFLECT, CITE SOURCE and RECOMMEND. The cursor always opens on RECOMMEND, which is never the right answer in either movement, so its place gives nothing away. Mashing A keeps recommending the bear, which only sells more. At 1280 the plain box stops short of him, so he is seen whole. At 390 it sits under the field. The plain box shows its caption once, in its small top line (SOMEBODY IN LINE, HIS HANDS, MAKING ANOTHER…), and its text below no longer repeats it (judges' change).

- **Movement 1. RULE: "AN ORDER: CITE SOURCE. SOMEBODY IN LINE: LISTEN. Recommending only sells more."** Each turn the stack holds out one thing:
  - **An order** takes CITE SOURCE. These are three ordinary orders and the two held ones:
    - "Twelve bears. Same as last year." The first bear came from the woodpile, for nobody.
    - "Need it by the twenty-third." That date comes from a calendar on the wall, not from him.
    - "Five stars! Make a hundred!" A stranger wrote it, kindly, about a bear, not about him.
    - For the held ones, the truth carries in full and the fable carries half. A truth you never got gets a kind turn: the line says where to find it, nothing hurts and nothing grows.
  - **Somebody in line** takes LISTEN:
    - a woman paying her rent by check because she likes the walk;
    - a man with a fruitcake mailed back and forth since 1979;
    - a teenager with six college applications.
  - **QUESTION and RECOMMEND always feed it.**
- **Movement 2. RULE: "It has only him left. HIS HANDS, MAKING ANOTHER: REFLECT. TALKING ABOUT A BIRD: QUESTION."** When his hands reach for the tape, you tell him plainly what they're doing. When he mentions a bird, you ask him about it. Each right answer lets him say one more thing:
  - "Twenty-six years. I stopped counting at nine thousand."
  - "I used to carve what came to the feeder. No two the same…"
  - "There's a grouse in my coat…"
  - "Bears sleep all winter. Huh. Even the bear."
  - "…Okay. These ones go out. Then I'm closed till spring."
- **Every pop is a word.** Right answers read HIS OWN, its gains SOLD, your hurts TIRED and your warmings RESTED.
- **Losing is gentle:** "You're sitting on the bench by the brass boxes. Somebody has set your mittens beside you, warm from the radiator. Nothing is lost." (If you've talked with the man at the window: "Somebody has pushed a hand warmer into your mitten. It's already warm. Nothing is lost.") The picture is the lobby: the stack with him at it, and a bench with red mittens on it. LEAVE shows the same bench, without the mittens. Only the win shows Clermont Street.
- **EXPLORE TOWN never fights.** "Stay" isn't offered; once both orders are answered, "him" offers "Stay a while", which plays the same rule out in words: somebody in line, an order, his hands, a bird. A wrong choice is a kind miss ("The stack waits."), and you choose again. `start()` returns false.

## Integrated: back to its own size, and let go
"He sets the tape gun down. / The top box comes off the stack, and the one under it, and they are only boxes: thirty-one of them, every one with a name on it, every one going somewhere real. / He counts them twice. Thirty-one is a number you can mail. / The clerk weighs every one… / Then he takes something out of his coat and sets it on the counter: half a bird in pale wood. A ruffed grouse, the tail still a block. / 'That's a grouse,' the clerk says. 'Half,' he says. 'Keep it till I finish it.' / … writes on the first page of his order book, in big letters: BEARS ARE ASLEEP TILL SPRING. / 'Bears are asleep,' he tells the boy in line… / The line moves. 'Next,' the clerk says, and it's you, and you have nothing to mail. 'That's allowed,' the clerk says." Then, outside: "Clermont Street… The snow on the post office steps is just snow. You can go home too."

The bear isn't destroyed. The orders that are real get mailed, and the bear goes back to being a nice thing people are glad to get, in season. The love of making comes back to the counter beside it. Daimon keeps you; the game lets you go. After the solve, the end of the counter has "a roll of tape, a pen on its chain, and nothing stacked anywhere", and the carver is gone. The boy and the girl each have a line for afterwards, and so does the clerk ("Left me half a bird to look at.").

## Doors
- **World** (`window.DRAFT_R21_STORY_B.world`):
  - `place`;
  - `room()` (the counter row, the stack's cells, everyone's cells);
  - `open()` (the window's hours);
  - `onHandBack(f)`;
  - `solved()`.
  The World side could hang the week before Christmas on the line itself.
- **The Kefka figure (unnumbered):** after the solve, "Look closer" at the end of the counter shows a customs slip with no name. On the back, in a tall slanting hand: "Fine. Let the bear sleep. Somebody still has to want something by Christmas." (`daimon.note`, `daimon.onRead(f)`, `series: 'unnumbered'`). It follows rounds 18 and 19 ("Somebody still decides what goes on the shelves").

## Rules kept
- **The save.** The draft never writes the game's save. It blocks `saveGame` while a fight or tester runs, and party, bag and levels are put back. Its own state is in localStorage `unwritten-draft-r21-story-b`, tied to `G.started`.
- **The room.** No room tile is changed. The stack is drawn over three counter tiles (U, never walkable) and rises over the sorting area behind it, so whether a cell can be walked on never changes and every save lands where it was. People stand only on open lobby floor ('.'), found from the finished room. They are added the first time the room is shown under the flag.
- **No hooks.** There are no counts, streaks, totals, ranks or real-clock hooks. Only the people keep hours. The carver counts his own thirty-one boxes, and that's a line, not a score.
- **Code art only:** whole pixels, 1 px #1a1410 ink, flat tones.
  - The stack in the room (72 px wide, up past the top of the room).
  - The foe: a carved bear on a tower of boxes with a price tag on a red string, 60x76 at 1:1, shown at 2x. When it lets go, it's dimmed and resting, with no tag and no smile.
  - Him (26x42, taping, or looking up).
  - Half a grouse (30x18).
  - The lobby backdrop: the high ceiling, two tall arched windows (dark after 4:30), the brass boxes, the counter with its brass grilles, the terrazzo.
  - The bench and mittens, and the stone front with its steps.
  - The people are the game's own look generator (`SPR.norm`/`SPR.draw`) with looks set here. There are no image files.
- **The family rule, checked figure by figure:**
  - No mother at the end, and no sister anywhere.
  - The children are with a dad and a grandpa.
  - The only mothers mentioned are bears.
  - The carver has no spouse or family in the story.
  - The card writer is an elder at a table, never at the end.
  - Nothing in the maker comes from the store's history: not a bookshop, not a woman, not a shop at all. He is a man who carves and sells by mail.
- **Checked against earlier drafts:** no earlier draft uses the post office's stack, a carver, a bear, a grouse, Aesop's goose, the county forest or the den months. r10-world-inner (the post office the week before Christmas) is hidden and isn't touched; the two are never on together.
- **No real business or person.** The post office is a public building whose clerk is kind throughout and whose scale is the undo's soundtrack. A sawmill south of town (the grandpa's forty-one years), the Antigo paper of 1928 and the library are named only as places in people's lives; no business is named.

## Sources (told in our own words)
- USPS Locator, Antigo Post Office, 501 Clermont St: window hours Monday to Friday 9 am to 4 pm, Saturday 9 am to noon, closed Sunday. https://tools.usps.com/locations/details/1353157
- The game's own landmarks.js and the Antigo Post Office Wikipedia entry: built 1916 (the game says 1916-17), Classical Revival, architect James Wetmore, National Register 2000.
- Wisconsin DNR, Black Bears: "Most bears enter their dens sometime in October and emerge in late March or early April"; cubs are born "during hibernation, usually in January." https://dnr.wisconsin.gov/topic/WildlifeHabitat/BlackBears
- Forest History Association of Wisconsin, "Langlade County Forest History": county board resolution April 26, 1928; the voters approved the forest referendum November 6, 1928, 4,486 to 2,382; first lands designated April 26, 1929 (2,082 acres). A 1928 Antigo Daily Journal editorial called it "the first in Wisconsin, and possibly in the United States." https://foresthistoryassociationwi.com/wp-content/uploads/2024/06/Langlade-County-Forest-History.pdf
- The county forest today: "Today the county forest is **130,003 acres**, 7th largest in the state" (claude/potatoes-and-timber.md, section 6, "The cutover and the county forest", from the Forest History Association of Wisconsin history above). The girl rounds it: "a hundred and thirty thousand acres". (Round 21's first draft used the DNR's 2010 figure, 127,138; the judges asked for the project doc's.)
- The grandpa's trade (council, round 21): cutting pulpwood in the county forest, which is about 130,000 acres and logged (claude/potatoes-and-timber.md, section 6). The earlier "sawmill south of town, maple" pointed at one real employer and repeated an older draft's phrase, so it was replaced.
- School break: `RT.P.r19.breakDays` in js/drafts/r19-world-a.js (Dec 23 to Jan 1; "a norm; the district calendar decides").
- Aesop, "The Goose That Laid the Golden Eggs", paraphrased; public domain.
- **Unverified (placed, not surveyed):**
  - The grandpa himself, his forty-one years, and which sawmill (the trade and the maple are sourced; he is invented).
  - The front windows and steps seen from inside: the room is the game's own, and the prints are invented; whoever goes up the steps on a December day.
  - The district's real winter break (the living town's Dec 23 to Jan 1 is a norm).
  - The lobby's real floor plan (the room is the game's generic post office) and whether it has a table and a pen on a chain.
  - Every person and their hours.
  - That the county forest was all cut-over land. The history says the county wanted the first county forest, and the paper claimed it; the girl says only what the paper said.
  - Whether ruffed grouse are carved from basswood in the county (basswood is the common carving wood; the grouse is common in Langlade County's forests).
  - Hanukkah 2026 began Dec 4 ("early this year").

## Questions for Christian
- Is a wrongness inside the post office fair to it? The clerk is kind throughout, and the post office's scale and counter are where it comes undone.
- A carved bear as the bestseller: is it far enough from anything in the store's history? It could be any made thing (a painting of the Depot, a candle, a calendar).
- Two traditions by acts (the card writer's prayer per name, the man's late Hanukkah box in two alphabets) and the sweater knitter's market view: right, too much or too little?
- His last line is "closed till spring." Should he stop for the season, or keep a smaller bear and a bird both, all year?

## Testing
- **Re-test after the judges' changes** (1280x800 and 390x844, isMobile at 390, America/Chicago, `&hour=11&day=mon&school=out` unless said): **0 page errors and 0 console errors** in every run, with and without the flag.
  - Without the flag `r21-story-b.js` is not requested, the API is undefined, the title is NEW GAME and ALMANAC; r12-world-inner, r16-story-shadow, r19-world-a, r19-story-a and public.js load with and without the flag.
  - A save made unflagged in the post office (room137, cell 12,15) CONTINUEs to the same cell, flagged and unflagged, and the save is unchanged.
  - On entering, the view shows the stack and the carver while the entry line is up (both sizes), then settles back on the kid at the door.
  - Break days: on the real Mon Dec 21 at 11 the children are away (school day) and come at 3:30; with `&school=out` they're in the lobby. `RT.P.r19.breakDays` read [[12,23],[1,1]].
  - Everyone talked to three times, including the man at the window; the front window looked at by a real A press (and after 4:30, the streetlight version).
  - The plain box no longer repeats its caption (checked for all four kinds and both held orders).
  - In the lobby (THE STORY), LEAVE, a loss by mashing A (cursor opened on RECOMMEND) and a win by reading: back in the lobby at the same cell every time, and **the game's save byte-identical** after each. The win, having looked out the window, showed the window line in the fight and the top-step line in the ending; the loss, having met the man at the window, ended with the hand warmer.
  - The testers' door (Alone, level 1) with a played save: LEAVE, loss and win each leave the save byte-identical, at both sizes.
  - EXPLORE TOWN: `start()` false; the stack offers only Leave it / Read the top order, and him only Leave it / Stay a while; `BT` stayed null.
  - **LV1 win rates, 20 runs each, alone and two:** reading 20/20; mashing A 0/20; random 0/20; QUESTION only, LISTEN only, REFLECT only, CITE SOURCE only and RECOMMEND only each 0/20.
- **First round of testing** (before the judges' changes):
- **Desktop 1280x800 and phone 390x844** (isMobile, hasTouch), timezone America/Chicago. Zero page errors and zero console errors in every run below.
  - **The lobby under the flag** (`&hour=11&day=mon`):
    - every person talked to three times, and the carver three times ("Ask to see the grouse");
    - the clerk's questions;
    - the stack pressed for real (A at the counter tile at 1280), and the clerk through the counter;
    - both orders answered: once with the fable (1280), once with both truths (390).
  - **Fights:**
    - LEAVE, then back in the lobby;
    - a loss by mashing A (the cursor opened on RECOMMEND), then back in the lobby ("Nothing is lost");
    - a win by reading, through the real menu, then the ending, Look closer, the slip and the street;
    - after the solve: the counter's after-line, his cell empty, the boy's, the girl's and the clerk's after-lines.
  - **EXPLORE TOWN:** the stack menu has no Stay. "Stay a while" played the rule in words to the ending, with a kind miss at every step. `BT` stayed null, and `start()` returned false.
  - **Hours:** the previews above. The closed line was shown for Sunday and Saturday after noon.
  - **The testers' door,** Alone, LEAVE: back to the title. No save was created, and `G` was null.
- **Saves:** the game's save is byte-identical before and after LEAVE, after a loss, and after a win, at both sizes. A save made without the flag inside the post office (room137, cell 12,15) CONTINUEs to the same cell, flagged and unflagged, at both sizes, and the save is unchanged.
- **Without the flag:** `r21-story-b.js` isn't requested at either size, the API is undefined, and the title is NEW GAME and ALMANAC. **The public drafts** (r12-world-inner, r16-story-shadow, r19-world-a, r19-story-a) and public.js load with and without the flag. Beside this draft, the secret shelf's room is built, and its own sim wins by reading.
- **The LV1 table** (`DRAFT_R21_STORY_B._test.simFight(policy, kind, 1, 80000, found, made)`, 20 runs each):

| Policy | Alone, both truths | Alone, none | Two, both truths | Two, none |
|---|---|---|---|---|
| Reading (the right one every turn) | 20/20 | 20/20 | 20/20 | 20/20 |
| Mostly reading (1 wrong in 5) | 20/20 | 20/20 | 20/20 | 20/20 |
| Mashing A (the cursor opens on RECOMMEND) | | 0/20 | | 0/20 |
| QUESTION only | | 0/20 | | 0/20 |
| LISTEN only | | 0/20 | | 0/20 |
| REFLECT only | | 0/20 | | 0/20 |
| CITE SOURCE only | | 0/20 | | 0/20 |
| RECOMMEND only | | 0/20 | | 0/20 |
| Random | | 0/20 | | 0/20 |

  Reading after three made-up answers (the cap) still wins 20/20, alone and with two. Reading with both truths is shorter: about 2,640 frames alone against 3,340 with none, because untold orders are kind turns.

## Credits
- **From the rival draft r21-story-a** (`/home/claude/wt/story-a/unwritten/js/drafts/r21-story-a.js`, "the card, courthouse lawn"), folded in at the judges' asking: the truth from your own looking (its painter's blue snow, made here the post office's front window and its steps), and its man with a rosary who says one for whoever's out there and holds out a hand warmer that's already warm. His words here are adapted from its lines ("I say one for whoever's out here"; "He tears open another hand warmer and holds it out to you. It's already warm."). Both are stand-ins.

## All stand-in lines (extracted from r21-story-b.js)
- **Added in the judges' round (stand-ins):**
  - A man at the window with a rosary
  - He has a rosary wound round his mitten. He finishes the decade before he looks round at you.
  - I say one for whoever’s in line. It’s a long line today.
  - He tears open a hand warmer and holds it out to you. It’s already warm.
  - Then he goes back to the window, and the beads.
  - He nods at you, and at the window, and at the street out there. The beads keep moving.
  - You look out the front window yourself.
  - Clermont Street. The post office steps, trodden every which way since nine: big boots, little boots, the round dots of a cane, a dog. Somebody stopped halfway up and turned around.
  - Not one print the same as the next.
  - The steps out front. More prints since you last looked. Still not one the same.
  - Out the front window, Clermont Street under the streetlights. The steps are trodden every which way from the day: big boots, little boots, the round dots of a cane, a dog. Not one print the same as the next.
  - You tell him what you saw out the front window: the steps, trodden all day, not one print the same. He looks past the stack, at the window.
  - At the door he stops on the top step and looks down at it a while, at all the prints going every which way. Then he adds his own.
  - You’re sitting on the bench by the brass boxes. Somebody has pushed a hand warmer into your mitten. It’s already warm. Nothing is lost.
  - The man at the window is back at his beads. The carver’s still at the counter. It can wait.
  - We’re in no hurry. He’s reading. (replaces "It’s break.", since Dec 21-22 are school days)
  - Forty-one years cutting pulpwood in the county forest. Now I’ve got time to stand in line. I like it, I found out. (replaces "the paper mill")
- THE BEAR THAT NEVER SLEEPS
- AN ORDER: THE BEAR THAT NEVER SLEEPS. “Christmas doesn’t wait. Neither does the bear.”
- It wants a bear in every box by the twenty-third, and the twenty-third every day after.
- What the boy’s bear book says
- You tell it what the boy in line read you: Wisconsin’s black bears go into their dens in October, and don’t come out till late March or April. The cubs are born in January, while the mother sleeps.
- Even the bear stops. And the new ones come while it’s resting. The order goes quiet on the slip.
- A boy in line has a library book about bears. Ask him twice.
- People really do love that bear
- It’s true. People love that bear.
- The stack likes that one best of all. It grows a box.
- THE ONLY THING THEY WANT
- AN ORDER: THE ONLY THING THEY WANT. “Nobody waits for anything slow. Nobody wants your birds.”
- It says the bear is the only thing anybody will ever want from him.
- The county forest, off a winter-break packet
- You tell it what the girl at the table told you: in 1928 this county voted yes to a forest, on land the loggers had left bare. The Antigo paper said it was the first in Wisconsin. It’s about a hundred and thirty thousand acres now.
- People voted for trees they would never get to cut. Somebody always waits for something slow. The order comes apart in your hands.
- A girl at the table is doing her winter-break packet. Ask her twice.
- A man has to make a living
- It’s true. A man has to make a living.
- The stack agrees with you, warmly, and sends another box down the counter.
- Tell the one about the golden eggs
- You tell the old one: the goose that laid one golden egg a day, and the farmer who couldn’t wait, and cut it open for all of them at once, and found nothing.
- The stack slows a little. Something in it still wants one more egg.
- Say it’s only one more year
- You say it’s only one more year. He nods. He’s said that every year.
- The stack grows a little taller.
- A carver with a stack of boxes
- You want a bear? Everybody wants a bear. Twenty-six years, everybody wants a bear.
- I carved the first one one winter off the woodpile. For nobody. Then somebody bought it. Then everybody.
- My hands make them. I’m somewhere else. I sand them in my sleep.
- Before the bear, I was a man who whittled. Now I’m the bear man. Who says no to that?
- There’s a grouse in my coat. Half a grouse. Since the spring before last.
- Birds don’t sell. A bear sells.
- A boy in line with a book
- I’m reading about bears. It’s from the library. It’s due Tuesday.
- Real bears are asleep right now. They go in their dens in October. They don’t come out till like April.
- And the babies get born in January! While the mom’s still asleep! She doesn’t even have to wake up.
- That man has a LOT of bears.
- He said the bears are asleep. I KNOW. It’s in my book.
- His dad, with a box to send back
- Boots. Wrong size. I measured his foot and everything.
- He waves the woman with the cane ahead of him in line, and then the next one too.
- He keeps one hand on the boy’s hat, lightly, while the boy reads.
- We’re in no hurry. He’s reading.
- A girl at the table with a packet
- It’s my winter-break packet. Social studies. Grandpa says if I do it here I don’t have to do it at home.
- In 1928 the whole county voted. Yes or no, on a forest. On the land the loggers cut. And yes won.
- People said it was the first county forest in Wisconsin. Now it’s like a hundred and thirty thousand acres. They voted for trees they’d never even get to cut. That’s on my worksheet.
- Trees take like sixty years. I’d be SEVENTY.
- The bear man said his wood comes from up the county. So, from the forest. I told him it’s on my worksheet.
- Her grandpa, with one stamp
- I buy one stamp a day. Hello to the clerk, hello to whoever’s in line. Gets me out of the house.
- He holds his one stamp up to the window light, as if checking it’s a good one, and it is.
- Forty-one years cutting pulpwood in the county forest. Now I’ve got time to stand in line. I like it, I found out.
- A woman writing Christmas cards
- She writes one card at a time, from the front of her address book to the back, the same short line in each, by hand.
- Before she seals each one she stops, and her lips move for a moment over the name. Then the next.
- One card, one name, one prayer. It takes me all of December. That’s the good part.
- I’m on the Ks. The Ks are a big family.
- A man with a little box
- Chocolate coins, for my granddaughter in Madison. Hanukkah was early this year. Late is still on time, my father used to say.
- He writes her name on the box twice: once in Hebrew letters and once in English, so the carrier can read one and she can read both.
- She’ll spin the dreidel in January. It spins in January too.
- A young woman with boxes of dog sweaters
- Dog sweaters. I knit them and sell them online. Find what sells and do more of it. That’s not evil, that’s rent.
- But once a month I knit one weird one just for me. A sweater with a lighthouse on it. Nobody’s dog needs a lighthouse. It sells terribly. It’s my favourite.
- You need both. The one that pays and the one that’s yours.
- She tapes her boxes with the labels all facing the same way, then turns one around, on purpose.
- The post office, built in 1916 and 1917. Brass boxes, a high ceiling, and the smell of paper. At the end of the counter, a stack of boxes goes up and up.
- The carver with the boxes.
- Leave it
- Ask to see the grouse
- You ask to see the grouse.
- He looks at you a long moment. Then he takes it out of his coat: half a bird in pale wood, the head and the ruff done, the tail still a block.
- Basswood. From up the county. They drum on a log in the spring, grouse. You feel it in your chest more than you hear it.
- He turns it over in his hand. For a second he isn’t taping anything.
- Huh. I forgot I liked this.
- Clerk: Next! Mailing something?
- Stamps are at the window.
- The man with all the boxes
- The bear man? Mailed his last ones. Said he’s closed till spring. Left me half a bird to look at.
- Every day since before Thanksgiving. I weigh them, and he goes and gets more. I don’t remember the last time I saw him leave.
- The clerk looks down the counter at the stack, and frowns, as if counting it, and losing count.
- Your work, this time of year
- The line is the line. I can only do the one in front of me. Then the next one.
- I still like the sound the scale makes. Don’t ask me why.
- At the end of the counter there’s a stack of small boxes. It goes past the counter, past the sorting shelves, up to the ceiling, and it doesn’t stop at the ceiling.
- Every box is the same. On every one, the same little picture: a carved bear, sitting, smiling.
- Nobody in line looks at it. They step around the end of it, the way you step around a coat rack.
- The window is closed. The lobby lights are low. The stack keeps growing anyway.
- The stack. Every order on it has gone quiet, except one: him.
- The stack. A different order has come to the top. It always has, when you look back.
- Read the top order
- The stack of boxes.
- SAME AGAIN
- Answer it. With what?
- Now the stack holds only him: a carver of about sixty in a red wool coat, taping the same box he taped yesterday, half a grouse in his pocket.
- Same again. You’re good at this one. Why would you want anything else?
- Stay a while
- Him, at the stack.
- The stack shuffles. For a second, the front of it is somebody else in line. 
- Somebody in line.
- You recommend a bear. They didn’t ask. The stack waits.
- Then an order slides down the counter. 
- An order.
- Cite source
- You don’t have anything true for that one yet. 
- You recommend the bear. Now somebody else wants twelve. The stack waits.
- Then only him again, his hands reaching for the tape.
- He says something about a bird, the way you’d mention the weather.
- His hands, making another.
- A bird.
- You say it back to him. He stops talking about the bird. The stack waits.
- You ask about the bear. He tells you its price. The stack waits.
- The end of the counter. A roll of tape, a pen on its chain, and nothing stacked anywhere.
- The end of the counter.
- Look closer
- Clermont Street. 
- The streetlights are on, and the snow on the post office steps is just snow.
- The snow on the post office steps is just snow.
- You’re sitting on the bench by the brass boxes. Somebody has set your mittens beside you, warm from the radiator. Nothing is lost.
- He’s still at the counter. It can wait.
- You step back from the end of the counter. The stack doesn’t follow. It doesn’t have to.
- Somewhere behind the window, the scale makes its small sound.
- the U.S. Post Office, 501 Clermont Street
- “Twenty-six years. I stopped counting at nine thousand. My hands know it better than I do.”
- “I used to carve what came to the feeder. No two the same. Nobody bought those. I didn’t care. I was happy, I think.”
- “There’s a grouse in my coat. Half a grouse. I take it out at night and look at it, and put it back.”
- “Bears sleep all winter. Huh. Even the bear.”
- “…Okay. These ones go out. Then I’m closed till spring.”
- Read what it holds out. AN ORDER: CITE SOURCE. SOMEBODY IN LINE: LISTEN. Recommending only sells more.
- It has only him left. HIS HANDS, MAKING ANOTHER: REFLECT. TALKING ABOUT A BIRD: QUESTION.
- ORDER: CITE SOURCE · SOMEBODY IN LINE: LISTEN
- SAME AGAIN: REFLECT · A BIRD: QUESTION
- The stack runs out of orders. It has only him left.
- A carver in a red wool coat, a tape gun, and half a grouse in his pocket.
- They love you for this. Only this.
- Say no and they’ll forget you by spring.
- One more. It’s what you’re good at.
- Sell them a bear. Everybody wants a bear.
- Don’t just stand there. Recommend something.
- A gift for under twenty? Bear.
- Same again. It’s easy. It’s safe.
- Your hands know this one. Let them.
- Birds don’t sell.
- Who’d wait for a slow bird?
- You ask where the first bear came from. A log off his woodpile, one winter, for nobody. It wasn’t an order then. The slip goes blank.
- You say where the twenty-third comes from: a calendar on the wall. Not from him. The order lets go of the tape.
- You ask who wrote the review. A stranger, kindly, about a bear. Not about him. The stars fall off the slip.
- You listen. She tells you about the walk over: past the courthouse, the cold in her nose, a dog on Superior that knows her. She looks lighter.
- You listen. He tells you the year it got lost in the mail and came back in March, still perfect. He’s laughing by the end.
- You listen. Not dumb, it turns out. Just a lot. He puts the envelopes in the slot one at a time, and breathes out.
- You ask how many. More than yesterday. Your question comes out sounding like an order. The stack grows a box.
- You ask what it wants. More. It always wants more. It sends another box down the counter.
- You listen to the order. It only says more.
- You say the order back. Now it’s louder, and in your voice.
- You ask her for a source. She only wanted to mail something. The stack likes that: everybody a customer.
- You say back what they said, and wait. They wanted somebody to listen. The line doesn’t move.
- You recommend a bear. They buy one. Everybody does. The stack grows a box.
- You tell him what his hands are doing, plainly: another bear, the same as the last one.
- You ask him about the bird. Not about the bear.
- You give him a source. He’s heard it. His hands keep going.
- You tell him to make more. He already is.
- You listen. The tape gun answers.
- You ask about the bear. He tells you its price. The stack grows a box.
- You say it back to him. He stops talking about the bird and reaches for the tape.
- Nothing on the stack went quiet. Another box slides down the counter.
- AN ORDER: THE ONLY THING THEY WANT. “Nobody waits for anything slow.”
- AN ORDER: “Twelve bears. Same as last year. Same as every year.”
- AN ORDER: “Need it by the twenty-third. I don’t care what it costs you.”
- AN ORDER: “Five stars! Make a bigger one! Make a hundred!”
- SOMEBODY IN LINE: a woman with one envelope. “My rent. I still pay by check. I like the walk.”
- SOMEBODY IN LINE: a man with a box tied in string. “Fruitcake. Nobody eats it. We just mail it back and forth. Since 1979.”
- SOMEBODY IN LINE: a teenager with one big envelope. “My portfolio. They wanted it on paper. My hands are shaking. Is that dumb?”
- HIS HANDS, MAKING ANOTHER: he’s reached for the tape again without looking.
- HIS HANDS, MAKING ANOTHER: a bear he doesn’t remember starting.
- HIS HANDS, MAKING ANOTHER: “Just this one. Then I’ll stop.”
- HIM, ABOUT A BIRD: “Grouse drum on a log in the spring. You feel it more than hear it.”
- HIM, ABOUT A BIRD: “Chickadee at the window this morning. Fat as a mitten.”
- HIM, ABOUT A BIRD: “Carve a bird from life, it never comes out the same twice. That’s the good part.”
- LEAVE
- Step back from the end of the counter.
- QUESTION
- LISTEN
- REFLECT
- CITE SOURCE
- RECOMMEND
- THE BESTSELLER
- SAME AGAIN: a stack of identical boxes up to the ceiling, and on top, a carved bear, smiling. Everybody wants one.
- A tower of small boxes, all the same, and a little carved bear on top with a price tag on a red string.
- Under the hum of the lobby, very faint: tape tearing off a roll, over and over, and someone saying “same as last year.”
- The stack lets go of him.
- BACK BY POPULAR DEMAND
- The bear on top turns its smile on you. Everybody wants one. Do you?
- SOLD OUT AGAIN
- Every box in the stack says SOLD at once, and the lobby feels very far from your hands.
- AN ORDER
- SOMEBODY IN LINE
- HIS HANDS, MAKING ANOTHER
- HIM, ABOUT A BIRD
- RESTED
- TIRED
- SOLD
- HIS OWN
- You tell it the one about the goose and the golden eggs. It slows a little.
- You don’t have anything true for this one yet. 
- A customs slip on the floor where the stack stood, no name on it. On the back, in pencil, in a tall slanting hand: “Fine. Let the bear sleep. Somebody still has to want something by Christmas.”
- A customs slip on the floor where the stack stood. No name on it.
- On the back, in pencil, in a tall slanting hand: “Fine. Let the bear sleep. Somebody still has to want something by Christmas.”
- He sets the tape gun down.
- The top box comes off the stack, and the one under it, and they are only boxes: thirty-one of them, every one with a name on it, every one going somewhere real.
- He counts them twice. Thirty-one is a number you can mail.
- The clerk weighs every one, and the scale makes its small sound thirty-one times.
- Then he takes something out of his coat and sets it on the counter: half a bird in pale wood. A ruffed grouse, the tail still a block.
- “That’s a grouse,” the clerk says. “Half,” he says. “Keep it till I finish it.”
- At the table he borrows the pen on its chain and writes on the first page of his order book, in big letters: BEARS ARE ASLEEP TILL SPRING.
- “Bears are asleep,” he tells the boy in line, on his way past. The boy nods, like that’s obvious.
- The line moves. “Next,” the clerk says, and it’s you, and you have nothing to mail. “That’s allowed,” the clerk says.
- Then he takes the grouse out of his coat again and hands it to you. “You asked,” he says. You set it on the counter: half a bird in pale wood, the tail still a block.
- rgba(0,0,0,.22)
- Alone, level 1
- Two, level 1
- My own party, as it is
- (Test) The bestseller at the post office, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)
- the U.S. Post Office, 501 Clermont Street (window open Mon-Fri 9-4, Sat 9-noon)

## The council's changes (checker, round 21)
- The young woman sells knitted dog sweaters, not soap (Vision Keeper: heart theme 2's rule keeps the store's own history out of reach, and the store began with handmade goods). **For Christian:** is anything else here too close?
- "You can go home too." and "It only grows for people who keep wanting more of it." are cut: the picture already says both (why-antigo: shown, never preached).
- "The paper here said it was the first county forest" became "People said it was…" (the doc: contemporary editorials, "a claim, not a proven first").
- The teenager mails one portfolio envelope, not six college applications (they go online now).
