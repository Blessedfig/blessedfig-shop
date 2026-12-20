# r19-story-a: "The Secret Shelf" (round 19, Stories)

Flag: `/unwritten/?draft=r19-story-a`. A servant of Daimon from heart theme 5 (claude/heart-themes-from-the-store.md): **the pull of hidden knowledge**, the Gnostic temptation. It is the wish to be one of the few who know, and to have secret, special knowledge and mastery over it. Drift stage 2 (uncanny). It stands at one real public place: the Antigo Public Library, 617 Clermont Street, in December. No faith, folk practice or tradition is the villain. The folk custom in it (opening the window after a death) is honoured. The shelf's only power is the pull to make something special by keeping it secret, and it is undone by knowledge that is common.

**Every line of story, NPC, voice and battle text is a stand-in for Christian to rewrite.** Dialog lines carry "(Stand-in.)", which the game strips in view. Battle lines sit under `/* STAND-IN */` comments in `r19-story-a.js`. Every line is listed at the end of this file (253 strings, the judges' changes included). THE SECRET SHELF and THE FEW are working titles. Daimon is never named, and nobody is named.

## The judges' changes (round 19, after the win)
1. **He is seen whole in the fight at 1280.** The plain box ("A SEALED BOOK: …", "SOMEBODY ASKS: …") now runs from the left edge and stops short of him (`drawBoard`: it ends at `fx + 62`, he stands at `fx + 66`), so his boots show. At 390 the box sits under the field, as before.
2. **The loss is in the aisle.** "You're sitting at one of the reading tables. Somebody has set a cup of water by your hand." now shows the aisle backdrop (`paintAisle`), the grey shelf with him at it, and the near edge of a reading table with a paper cup of water on it, above the dialogue box. LEAVE shows the same aisle and table, without the cup. Only the win shows Clermont Street.
3. **The cursor opens on QUESTION,** which is never the right answer in either movement, so its place gives nothing away. Mashing A keeps questioning the shelf, which only takes it deeper: 0/20, alone and with two (table below).
4. **Two faith traditions, each shown by an act** (folded in from r19-story-b, adapted, credited below): a Muslim mother holding the library door while her daughter reads the hours on it out loud; and an old man reading his wife the weather page and the church bulletin, then the bulletin's list of the sick, one at a time, while she says each name after him. Neither teaches. No tradition is anyone's villain, and the held ones still have none named.
5. **"Ask him to teach you"** (from r19-story-b): from the third talk with the young man on. He tells it out loud from the start, and it takes about a minute: "Huh. It sounded bigger back there." If you asked, the ending changes one line: he holds the grey book out to you first ("You asked"), and you open it on the road atlas.
6. **Every folded-in line is listed as a stand-in** in "Folded in from r19-story-b" below, marked as kept or adapted, and in the full list at the end.

## How to reach it
- **MAP > PLACES > Antigo Public Library.** The ride stops at the door (the game's own landing), and one step in enters the library. Under the flag, the entry line adds: "At the far end of the middle aisle, one shelf is darker than the others." Walk straight up the middle aisle from the door to the back wall.
- **Testers:** under the flag the title screen gets **THE SECRET SHELF**, with Back (first), Alone at level 1, Two at level 1, and My own party (only with a save). Nothing is saved, and party, bag and levels are put back afterwards.
- **Previews** (people keep the library's real hours; the shelf keeps none):
  - `&hour=15.5&day=tue`: after school. The young man, the old man and his grandson, the woman in the 300s, the mother and daughter by the door, and the couple with the paper.
  - `&hour=11.5&day=tue`: a morning. The man with the flyers, the two women at the computer, and the couple with the paper.
  - `&hour=12&day=sat`: Saturday, 10 to 2. Everyone except the man with the flyers and the couple.
  - `&hour=12&day=sun`: closed. The shelf only: "The library is closed. Its lights are low. The grey shelf's aren't."
- **Without the flag** nothing changes. `r19-story-a.js` is never requested, `window.DRAFT_R19_STORY_A` is undefined, the title shows NEW GAME and ALMANAC, and the library is the game's own.

## What it is
**The wrongness, seen at a glance.** In the game's own library room, at the end of the middle aisle where the back wall should be, stands a shelf that isn't on the map by the door. It is tall, narrow and grey, taller than the wall, and its inside steps back darker than any wall could. Its books have nothing on their spines. A red cord on two brass posts hangs across it, with a small brass card: FOR THOSE WHO KNOW. The two stacks on either side of the aisle nearest it have gone grey too, with no titles and no numbers. The rest of the library is its ordinary bright self. Nobody else looks at the shelf.

**Him: the young man at the crossroads (built on round 18).** He is nineteen, slim and clean-shaven, in a brown work jacket over a grey hood, and he holds a grey book. He has stood at the shelf every open day since October, reading for what is "under" everything, so that he never has to let a plain yes be yes. The relief comes before the harm (rule 5): "Back here nobody can tell me I'm wrong. I'm ahead of all of them." / "The letter's from the electricians. The apprenticeship. It's been in my coat since October." / "It says yes. I just haven't let it be yes."

**The shelf holds two sealed books.** Leave it comes first in every menu.

| Sealed book | Whose | The common thing, found in person | True decoy (feeds it) |
|---|---|---|---|
| THE GROUND | An old man (late 70s; potatoes on the Flats for 51 years) writes in a code "so it stays ours" | His grandson (about 10, at the table with him after school), on a second talk, reads it off his science worksheet: Antigo silt loam, the state soil since 1983, a few feet of wind-laid silt over glacier gravel; a marker about it stands out on Highway 52 | "Not every field is the same" (his own words) |
| THE LAST HOUR | A woman (about 60) whose neighbour died in October keeps what her grandmother did (keep talking to them; open the window, after) as "the one thing I know that nobody else does" | Ask the librarian where books on sitting with someone at the end are kept ("306.9, in the 300s… Nobody has to ask me first"), then go and look at the shelf yourself: wakes, vigils, open windows, stopped clocks, covered mirrors, "A library sticker on every spine. Anybody can take one home." | "Nobody told her what to do" |

- **A made-up answer** ("Say you knew it all along") or a decoy costs a little: the fight's foe has 5% more to it, up to three times.
- **The lesser fiction:** Hans Christian Andersen, "The Emperor's New Clothes" (1837, in our own words): the cloth only the clever could see, and the child who said he had nothing on. It opens a book at half strength ("Something in it still pretends to see the cloth"). In the fight, a truth you found still counts in full over it.
- **When a book comes open, its keeper changes on screen.** The old man tears out the coded page and slides the notebook to his grandson: "There. Now you know too." The woman takes a book off 306.9 for a stranger at the desk whose father is in the hospital.

**The library's people (each shown by an act; talk twice for the second set; nothing tracks whom you heard).**

| Who (age) | Cell | Hours | Shown by |
|---|---|---|---|
| The young man (19) | the end of the middle aisle | any open hour, until it's solved | reading with his back to you |
| An old man with a notebook (late 70s, seed cap) | beside the first reading table | weekdays 1 to 5; Saturday | covers the page with his hand |
| His grandson (about 10) | the other end of that table | from 3:30 on school days (1 on days off) to 5; Saturday | does his worksheet |
| A woman in the 300s (about 60) | the aisle under 306.9 | weekdays 10 to 6; Saturday | stands in front of the shelf without reading it |
| A man with a stack of flyers (about 45) | by the desk | weekdays 11 to 3 | hands you a church's Christmas Day dinner flyer, "Anybody can come. You don't have to be anything. … Take two. Give one away." (no church named) |
| A woman at the computer (elder) and her neighbour | the side-wall computers | weekdays 9 to noon; Saturday | the neighbour teaches; the elder finds the book herself ("It says it's on the shelf. That means I can just go get it.") |
| A mother holding the door (adult, a blue headscarf) | just inside the front door, beside it, never in the doorway | after school (3:30 on school days, 10 on days off) to 6; Saturday | holds the door for whoever is behind her; nods at her daughter, who reads the hours out loud |
| Her daughter (about 8, a stack of books) | beside her | the same | "These are all due back. I read them all. Two twice." / "Mama says the first word was Read. The first word that came to the Prophet, peace be upon him. So we come every week." |
| A man reading the paper to his wife (elder) | a reading table, two over and one row down from the old man's | weekdays 10 to 4 | reads her the weather and the church bulletin, then the list of the sick one name at a time, waiting while she says each one after him; asks "What do your knees say this year?" |
| His wife (elder) | across the table from him | the same | "I can read it myself. I just like it better in his voice." |
| The game's own librarian | the desk | always | adds two questions under the flag; at the second ("That's the back wall. The community board's there."), she frowns as if she's lost her place in a book |

Three people carry a tradition, and each is shown by what they do, not by a teaching: the man with the flyers (his unnamed church's Christmas Day dinner), the mother holding the door (Muslim; the one sentence about it is her daughter's, about why they come every week), and the man reading his wife the church bulletin's list of the sick. The held ones have no tradition named.

## The fight (THE STORY only): a rule you read, then it has only him left
LEAVE is first in every menu and always works ("You step back from the end of the aisle. The shelf doesn't follow."). The other rows are the game's own commands, shuffled every turn: QUESTION, LISTEN, REFLECT, CITE SOURCE and RECOMMEND. The cursor always opens on QUESTION, which is never the right answer, so its place gives nothing away. Mashing A questions the shelf every turn, which only takes it deeper. In the fight at 1280 the plain box stops short of the young man, so he is seen whole.

- **Movement 1. RULE: "A SEALED BOOK: CITE SOURCE. SOMEBODY ASKS: RECOMMEND. Questions only take it deeper."** Each turn the shelf holds out one thing:
  - **A sealed book** takes CITE SOURCE. These are the three claims of secret knowledge ("WHAT THEY NEVER TELL YOU ABOUT THE LAKE", "THE REAL REASON FOR THE STREET NAMES", "ONLY ONE READER IN A THOUSAND…"), which open on blank pages, and the two held books:
    - the truth carries in full;
    - the fable carries half;
    - a truth you never got gets a kind turn: the line says where it is, nothing hurts and nothing grows.
  - **Somebody asks** takes RECOMMEND. A girl wants the dinosaurs (567.9), a man asks whether the library is open Saturday ("ten to two"), a woman wants mittens for a beginner (the 740s).
  - **QUESTION always feeds it:** "Every answer opens onto another, more secret, for fewer people."
- **Movement 2. RULE: "It has only him left. REACHING: LISTEN. SAYING SOMETHING PLAIN: REFLECT."** When he reaches for the next volume, you listen to him, not the book. When he says something plain ("My truck needs tires before January."), you say it back. Each right answer lets him say one more thing:
  - "Everybody out there just does things…"
  - "My dad poured concrete thirty years. Never read one of these. He was fine. I don't get how he was fine."
  - "…I just haven't let it be yes."
  - "It's not on the shelf, is it. It's just yes or no. Like everybody."
  - "…Okay. Yes."
- **Every pop is a word.** Right answers read COMMON, its gains SECRET, your hurts APART and warmings WARMER.
- **Losing is gentle:** "You're sitting at one of the reading tables. Somebody has set a cup of water by your hand. Nothing is lost." The picture is the aisle: the shelf with him at it, and the near edge of a reading table with a paper cup of water.
- **EXPLORE TOWN never fights.** "Stay" isn't offered, and him offers "Stay a while" instead. The same rule plays out in words: somebody asks, a sealed book, him reaching, him plain. A wrong choice is a kind miss ("The shelf waits."), and you choose again. `start()` returns false.

## Integrated: put back on the open shelves, and let go
"He closes the grey book. / He puts it back, between two others, and it's an ordinary book: a road atlas of Wisconsin, a few years out of date, with a number on its spine. / So are the rest of them. Every book on the grey shelf was always out on the open shelves somewhere, with a sticker and a number. / … the community board: a mitten drive, a lost cat, a free dinner on Christmas Day. / He takes the letter out of his coat… signs it on the counter, standing up. / 'Can I use the copier?' … 'My mom's going to want one.' / The lights blink twice. The library will close in fifteen minutes. / He holds the door for you on the way out. He goes left, toward Fifth. He doesn't look back." Then, outside: "Clermont Street, after closing… You can go home too. Or anywhere you like."

If you asked him to teach you, the second line becomes: "He holds it out to you first. 'You asked,' he says. You open it: a road atlas of Wisconsin, a few years out of date, with a number on its spine. He puts it back, between two others."

The wish to know is not destroyed. It goes back to its own size: a numbered book anyone can borrow. Daimon keeps you, and the game lets you go. After the solve, the end of the aisle is the back wall with the community board (drawn in code), every stack has its colours back, and the young man is gone. The old man, the boy and the woman each have a line for afterwards ("She said Grandma told everybody that, at every wake. So it was never just mine.").

## Doors
- **World** (`window.DRAFT_R19_STORY_A.world`):
  - `place`;
  - `room()` (the aisle column, the shelf's cells, the 300s cells, everyone's cells);
  - `open()` (the library's hours);
  - `onHandBack(f)`;
  - `solved()`.
  The World side could hang an evening on the 8 pm closing (the lights blink twice).
- **The Kefka figure (unnumbered):** after the solve, "Look closer" at the community board shows a library card with no name. On the back, in a tall slanting hand: "Fine. Let them all have cards. Somebody still decides what goes on the shelves." (`daimon.note`, `daimon.onRead(f)`, `series: 'unnumbered'`). It follows round 18's slip ("Somebody will have to keep the books").

## Rules kept
- **The save.** The draft never writes the game's save. It blocks `saveGame` while a fight or tester runs, and party, bag and levels are put back. Its own state is in localStorage `unwritten-draft-r19-story-a`, tied to `G.started`.
- **The room.** No room tile is changed. The shelf is drawn over three back-wall tiles, and the grey spines over existing shelf tiles, so whether a cell can be walked on never changes and every save lands where it was. People stand only on open floor, found from the finished room. They are added the first time the room is shown under the flag.
- **No hooks.** No counts, streaks, totals, ranks or real-clock hooks. Only the people keep hours.
- **Code art only:** whole pixels, 1 px #1a1410 ink, flat tones.
  - The grey shelf in the room (72 px, over the wall), and as the battle foe (60x76 at 1:1, shown at 2x).
  - Him (26x42, reading or looking up).
  - The aisle backdrop: stacks in the game's spine colours, light panels, high windows that go dark after 4:30.
  - The held thing (a sealed book, an open book, him), the community board, the street front.
  - The people are the game's own look generator (`SPR.norm`/`SPR.draw`) with looks set here. No image files.
- **Checked against earlier drafts:** no "The Emperor's New Clothes", 306.9, 567.9, grey shelf or THE FEW in any earlier draft. The library's 1897 rules, the 1905 opening and the newspaper archive (used by r2, r4 and r16) are not reused. Silt loam is in the game's own science lessons, which fits a fourth-grader knowing it.
- **Ages and practice checked.** The young man is 19, clean-shaven, and works with his hands. The grandson is about 10 and always beside his grandfather. Nothing is romantic. The woman's custom is her grandmother's ("at every wake"); no faith is named for it. The daughter by the door is about 8 and always beside her mother. The mother's headscarf is drawn with the game's own look generator (long hair in a scarf colour); no new art. The flyer man's church is unnamed. No real church, business or person appears.

## Sources (told in our own words)
- Antigo Chamber of Commerce, library page: Antigo Public Library, 617 Clermont Street; Monday to Thursday 9 to 8, Friday 10 to 5:30, Saturday 10 to 2; "books, movies, … local newspapers, genealogy information". https://www.antigochamber.com/things-to-do/library/
- USDA NRCS, "WI Antigo Silt Loam": named Wisconsin's state soil by the Legislature in 1983; named for Antigo; supports mainly dairy, potato and timber production. https://www.nrcs.usda.gov/resources/wi-antigo-silt-loam
- Wisconsin Historical Society marker 280, "Antigo Silt Loam" (1987), transcribed at HMdb: glacial meltwater gravel covered by about four feet of windblown silt; state soil in 1983; at a pull-off near the Langlade County Airport. https://www.hmdb.org/m.asp?m=36822
- The game's own museum.js: the library was in the Carnegie building on Superior Street until 1997 (the elder at the computer).
- Dewey: 306.9 (institutions pertaining to death), 155.9 (grief, in the 155s), 567.9 (dinosaurs), 746.43 (knitting; "the 740s").
- Hans Christian Andersen, "The Emperor's New Clothes" (1837), paraphrased; public domain.
- **Unverified (placed, not surveyed):**
  - the library's real floor plan (the room is the game's generic library), and whether it has a community board, copier pen-on-a-chain or closing blink;
  - that it holds books at 306.9 on the open shelf;
  - every person and their hours.
  The NRCS page says the soil was "first mapped in 1947", and the marker says it was identified in a 1933 survey. The game says neither.

## Folded in from r19-story-b (credited; every line a stand-in)
From r19-story-b (the frosted case on the library lawn, round 19's other Stories draft). Its people stood in Clermont Street; here they are inside the library, on open floor. "Kept" means word for word; "adapted" means changed to fit this draft.

- **The mother holding the door** (B: "A mother holding the library door"):
  - "A mother holding the door" (name; adapted)
  - "She holds the door for whoever is behind her, and waits while her daughter gets her stack of books straight." (kept)
  - "She nods at her daughter, who reads the hours on the door out loud, every word, to nobody in particular." (adapted: B's daughter reads "the sign")
  - "She holds the door again. A man with a walker comes in out of the cold. Then she lets it close, slowly." (new here)
  - "She holds the door. Somebody goes in." (kept)
- **Her daughter** (B: "Her daughter, with a stack of books"):
  - "Her daughter, with a stack of books" (name; kept)
  - "These are all due back. I read them all. Two twice." (kept)
  - "Mama says the first word was Read. The first word that came to the Prophet, peace be upon him. So we come every week." (adapted: in B the mother says "The first word that came down to the Prophet, peace be upon him, was Read." Here it is the daughter's, as the reason they come)
  - "“Book drop for after hours.” See? I read it." (adapted from B's "Read the door, Mama said. …")
- **The man reading the paper to his wife** (B: the same name):
  - "A man reading the paper to his wife" (name; kept)
  - "Paper says two inches tonight. Paper’s wrong half the time." (kept)
  - "He reads her the whole weather page out loud, and then the church bulletin, because she left her glasses at home again." (kept)
  - "He reads the list of the sick slowly, every one. After each, she says the name again, quietly, and he waits for her before he reads the next." (new here)
  - "Then he folds the paper and asks her: “What do your knees say this year?” She tells him. He listens like it’s the news." (kept)
  - "Her knees say a hard one. I believe her knees." (kept)
- **His wife** (new here; in B she is spoken of, not met):
  - "His wife" (name)
  - "I can read it myself. I just like it better in his voice."
  - "She puts her hand flat on the folded paper, and leaves it there."
  - "My knees say a hard one. They’ve never been wrong yet."
- **"Ask him to teach you"** (B's third talk with its young man at the glass):
  - "The young man at the grey shelf." (menu title; adapted from "The young man at the glass.")
  - "Ask him to teach you" (kept)
  - "You ask him to teach you. What’s under everything. Just tell it to you, out loud, from the start." (adapted)
  - "He opens his mouth. He starts with the lake, and the street names, and the reader in a thousand. It takes about a minute. Then he stops." (adapted: B's is "He opens his mouth. He starts. It takes about a minute. Then he stops.")
  - "Huh. It sounded bigger back there." (adapted from "Huh. It sounded bigger in there.")
  - "He looks at you, not at the shelf, for the first time." (adapted from "…not at the glass…")
  - "He holds it out to you first. “You asked,” he says. You open it: a road atlas of Wisconsin, a few years out of date, with a number on its spine. He puts it back, between two others." (adapted from B's ending line, "On the walk he holds the book out to you first. 'You asked,' he says. …")

## Questions for Christian
- The library is a real public building, and the shelf stands inside it. Is a wrongness inside the library fair to it? The librarian is kind and helpful throughout, and the library is what undoes the shelf.
- Is the woman's custom (her grandmother opened the window after a death) all right in the game? It is shown as honoured and shared, never as the villain.
- The mother holding the door is Muslim (her daughter says so in one sentence, with "peace be upon him"), and the man reads his wife the church bulletin's list of the sick. Are these two right as acts, and is one sentence about why they come too much or too little?
- "The letter's from the electricians. The apprenticeship.": should his yes be a trade, school, the service, or left unnamed?

## Testing
- **Desktop 1280x800 and phone 390x844** (isMobile, hasTouch), timezone America/Chicago. Zero page errors and zero console errors in every run below.
  - **Re-run after the judges' changes (Dec 20),** every check below, at both sizes: the new people talked to twice each (and the young man three times, choosing "Ask him to teach you"; the ending then showed "You asked"); the fight at 1280 with him whole beside the plain box; the loss and LEAVE pictures in the aisle; the cursor opening on QUESTION (checked in the live fight, and mashing A lost). The LV1 table below is the re-run. A first re-run had one loss in 20 for "mostly reading, alone, no truths" (19/20); the second was 20/20.
  - **The library under the flag** (`&hour=15.5&day=tue`): every person talked to twice or three times; the librarian's two questions; the 300s found; a grey neighbour shelf; both books looked into (one with the fable, one with the truth); him.
  - **Fights:**
    - LEAVE, then back in the library;
    - a loss by mashing A, then back in the library ("Nothing is lost");
    - a win by reading, then the ending, Look closer, the slip and the street;
    - after the solve: the community board, his cell empty, the others' after-lines.
  - **Hours:** `&hour=11.5&day=tue` (the flyer man and the computer pair, all three talks each) and `&hour=12&day=sun` (closed: the shelf's closed line). The hours table was checked for Tue 11:30, Tue 3:30, Thu 7, Sat noon, Sat 3 (closed), Sun noon (closed) and Fri 5.
  - **EXPLORE TOWN:** the shelf menu has no Stay; "Stay a while" played the rule in words to the ending, with kind misses; `BT` stayed null; `start()` returned false.
  - **The testers' door,** Alone, LEAVE: back to the title, and no save was created.
- **Saves:** the game's save is byte-identical before and after LEAVE, after a loss, and after a win, at both sizes. A save made without the flag inside the library (room129, cell 30,1) CONTINUEs to the same cell, flagged and unflagged, at both sizes.
- **Without the flag:** no `r19-story-a.js` request at either size; the API is undefined; the title is NEW GAME and ALMANAC. **The public drafts** (r12-world-inner, r16-story-shadow) and public.js load with and without the flag.
- **The LV1 table** (`DRAFT_R19_STORY_A._test.simFight(policy, kind, 1, 60000, found, made)`, 20 runs each):

| Policy | Alone, both truths | Alone, none | Two, both truths | Two, none |
|---|---|---|---|---|
| Reading (the right one every turn) | 20/20 | 20/20 | 20/20 | 20/20 |
| Mostly reading (1 wrong in 5) | 20/20 | 20/20 | 20/20 | 20/20 |
| Mashing A (the cursor opens on QUESTION) | 0/20 | | 0/20 | |
| QUESTION only | 0/20 | | 0/20 | |
| LISTEN only | 0/20 | | 0/20 | |
| REFLECT only | 0/20 | | 0/20 | |
| CITE SOURCE only | 0/20 | | 0/20 | |
| RECOMMEND only | 0/20 | | 0/20 | |
| Random | 0/20 | 0/20 | 0/20 | 0/20 |

  Reading after three made-up answers (the cap) still wins 20/20, alone and with two. Reading with both truths is shorter, about 2,600 frames alone against 3,350 with none, because untold books are kind turns.

## All stand-in lines (extracted from r19-story-a.js)
- THE GROUND
- A SEALED BOOK: THE GROUND. An old man’s notebook, written in a code only he can read: why his family’s potatoes were the best on the Flats.
- He keeps writing in it. Nobody else is ever going to read it. That’s the point.
- The state soil, off a fourth-grade worksheet
- You tell it what the boy at the table told you: Antigo silt loam. A few feet of silt the wind laid over glacier gravel. The state named its soil for this town in 1983. There’s a sign about it out on Highway 52.
- The code in the notebook comes apart into plain words. It was never a secret. It was the ground.
- His grandson sits with him after school, doing science homework.
- Not every field is the same
- It’s true. Not every field is the same.
- The shelf likes that one. The old man writes another line in code.
- THE LAST HOUR
- A SEALED BOOK: THE LAST HOUR. A woman who sat with a neighbour at the end, and what an old woman showed her to do.
- She keeps it shut. It’s the one thing she knows that nobody else does.
- Shelf 306.9, out in the open
- You tell it where you found it: 306.9, right out on the open shelf. Open windows, stopped clocks, somebody sitting up all night. People everywhere have always told each other.
- The grey cover goes soft, like any library book with a sticker on its spine.
- Ask at the desk where those books are kept. Then go and look.
- Nobody told her what to do
- It’s true. Nobody told her.
- So it’s hers alone. The shelf holds it tighter.
- Tell the one about the emperor’s cloth
- You tell the old one: the emperor’s new cloth that only the clever could see, and the child in the crowd who said he had nothing on.
- The shelf dims a little. Something in it still pretends to see the cloth.
- Say you knew it all along
- You say you knew it all along. Now you’re one of the few too.
- The grey shelf grows a little taller.
- A young man at the grey shelf
- I’m nineteen. Everybody keeps telling me that like it means something.
- I’ve been here every day it’s open since October. This shelf isn’t on the map by the door. You have to already know.
- Everything out there is the top layer. This is what’s under it.
- Back here nobody can tell me I’m wrong. I’m ahead of all of them.
- The letter’s from the electricians. The apprenticeship. It’s been in my coat since October.
- It says yes. I just haven’t let it be yes.
- An old man with a notebook
- My wife and I grew potatoes out on the Flats fifty-one years.
- Not every field’s the same. Ours was different. I’m writing down why.
- In a code. So it stays ours.
- The young ones don’t ask anymore. When you know something nobody else does, you’re still somebody.
- He covers the page with his hand and keeps writing.
- Blown silt, feet of it. The state put it in the law. Huh.
- He tears the page with the code out of the notebook and slides the rest across the table to his grandson. “There. Now you know too.”
- The boy’s taking the notebook to school. Show his teacher. Fine by me.
- His grandson
- I’m doing my science. Grandpa’s doing his secret thing.
- It’s on my worksheet. Antigo silt loam. It’s the state soil. Like, of the whole state. Since 1983.
- The wind blew it here after the glaciers. Feet of it, on top of the gravel. There’s a sign about it out on Highway 52.
- Grandpa says the good potatoes are a secret. It’s on my WORKSHEET.
- Grandpa gave me his notebook. It’s mostly about rain.
- A woman in the 300s
- The woman next door died in October. Her kids couldn’t get here in time. I sat with her.
- Nobody tells you what to do. Nobody. My grandmother did it when Grandpa died, and I remembered: keep talking to them. Open the window, after.
- I haven’t told anybody. It’s the one thing I know that nobody else does.
- If I tell it, it’s just… a thing people know.
- She stands in front of the shelf without reading it.
- There was a woman at the desk asking. Her dad’s up at the hospital. I told her. The window and all of it.
- She goes and takes a book off 306.9 for her, and carries it to the desk.
- I told the women at coffee after church. Two of them said their grandmothers did the same, at every wake. So it was never just mine.
- A man with a stack of flyers
- Free dinner Christmas Day, at our church. Turkey, the works. Anybody can come. You don’t have to be anything.
- He hands you a flyer, still warm from the copier. “Take two. Give one away.”
- I do the copies every year. My mother did them before me, on the old purple machine.
- He squares the stack on the counter, and squares it again.
- A woman at the computer
- I came to this library when it was in the old building on Superior Street. Now look at me.
- She clicks. She finds the book herself. Her neighbour doesn’t say anything; she just grins.
- It says it’s on the shelf. That means I can just go get it.
- She writes the number on the back of her hand.
- Her neighbour
- No, the little arrow. There. See? Now you can do it without me.
- Next week she’s showing me how to put things on hold. She already figured it out. Don’t tell her I said so.
- Go on. You know where it is.
- The Antigo Public Library. Quiet, bright, and full of true things. At the far end of the middle aisle, one shelf is darker than the others.
- The spines on this shelf have gone grey. No titles, no numbers. They used to have both.
- He doesn’t look up. The grey shelf isn’t holding anybody else’s book any more. Only his.
- Librarian: Welcome in. What can I help you find?
- The library tour
- Books on sitting with someone at the end
- Right out on the open shelves. 306.9, in the 300s, the second stack from the left wall. Grief is over in the 155s.
- Nobody has to ask me first. People do, though. It helps, I think, to say it out loud.
- The shelf at the end of the middle aisle
- The community board? Help yourself. Anybody can pin something up.
- At the end of the middle aisle? That’s the back wall. The community board’s there.
- She looks down the aisle, and frowns, as if she’s lost her place in a book.
- Thanks
- Shelf 300: social sciences. 306.9, the row with the white stickers. You know where it is now. So does anybody.
- Shelf 300: social sciences. Customs, government, money, law.
- Down at the end, a row of spines with white stickers: 306.9.
- Leave it
- Read the spines
- How people meet death, everywhere. Books on wakes and vigils, on keeping watch, on what families do after.
- Open windows. Stopped clocks. Covered mirrors. Somebody sitting up all night so nobody is alone.
- A library sticker on every spine. Anybody can take one home.
- At the end of the middle aisle, where the back wall should be, there’s a shelf. Tall, narrow, grey. It goes back further than the wall does.
- Its books have nothing on their spines. A cord hangs across it, with a small brass card: FOR THOSE WHO KNOW.
- Nobody else in the library looks at it. They walk past the end of the aisle as if it weren’t there.
- The library is closed. Its lights are low. The grey shelf’s aren’t.
- The grey shelf. Every sealed book on it has come open, except one, and he’s holding it.
- The grey shelf. A different book has come forward. It always has, when you look back.
- Look into it
- Stay
- The grey shelf.
- Open it. With what?
- Now the shelf holds only him: a nineteen-year-old in a work jacket, reading for what’s under everything, a letter in his coat since October.
- One more volume. Then you’ll be one of the ones who know.
- Stay a while
- Him, at the shelf.
- It flickers. For a second it shows somebody else. 
- Somebody asks.
- Recommend
- Cite source
- You ask for a source. They only wanted a book. The shelf waits.
- Then a sealed book. 
- Sealed.
- You don’t have a source for that one yet. 
- You recommend it. Now somebody else wants in too. The shelf waits.
- Then only him again, reaching for the next grey volume.
- He says something plain, the way anybody would.
- Reaching.
- Plain.
- Listen
- You wait for something deeper. There isn’t anything deeper. The shelf waits.
- Reflect
- You say back what the book says. Now two of you are saying it. The shelf waits.
- At the end of the middle aisle there’s the back wall, and the community board: a mitten drive, a lost cat, a free dinner on Christmas Day.
- The community board.
- Look closer
- Clermont Street. 
- The streetlights are on, and the snow under them is just snow.
- The snow on the library lawn is just snow.
- You can go home too.
- You’re sitting at one of the reading tables. Somebody has set a cup of water by your hand. Nothing is lost.
- He’s still at the shelf. It can wait.
- You step back from the end of the aisle. The shelf doesn’t follow. It doesn’t have to. It only waits for people who come looking.
- Somewhere by the desk, a printer starts up.
- the Antigo Public Library, 617 Clermont Street
- “Everybody out there just does things. Takes the job. Shovels the walk. They don’t even know there’s a shelf.”
- “My dad poured concrete thirty years. Never read one of these. He was fine. I don’t get how he was fine.”
- “The letter’s been in my coat since October. It says yes. I just haven’t let it be yes.”
- “It’s not on the shelf, is it. It’s just yes or no. Like everybody.”
- “…Okay. Yes.”
- Read what it holds out. A SEALED BOOK: CITE SOURCE. SOMEBODY ASKS: RECOMMEND. Questions only take it deeper.
- It has only him left. REACHING: LISTEN. SAYING SOMETHING PLAIN: REFLECT.
- SEALED: CITE SOURCE · SOMEBODY ASKS: RECOMMEND
- REACHING: LISTEN · PLAIN: REFLECT
- The shelf runs out of other people’s secrets. It has only him left.
- A nineteen-year-old, a grey book, and a letter in his coat.
- Only a few people in this whole town could understand this.
- They don’t want you to know this one.
- You’re not like them. You can see it.
- Why should she get it for free?
- Let them find it themselves. You did.
- They wouldn’t understand it anyway.
- One more. Then you’ll be one of the ones who know.
- Don’t go back out there with them.
- That’s nothing. That’s what everybody says.
- Tires? Cookies? Is that all you want?
- You ask where it comes from. It has no where. The grey cover opens on blank pages.
- You ask for a source. There isn’t one. The street names are on a sign at every corner, for anybody.
- You ask who counted. Nobody did. The pages are blank all the way through.
- You walk her to 567.9. Dinosaurs, a whole shelf, low enough to reach. Her dad mouths “thank you.”
- You show him the hours on the door: Saturday, ten to two. He writes it on his hand.
- You find her the knitting books, in the 740s. She takes two, and tells you about her niece’s mittens all the way to the desk.
- You question it. It’s delighted. Every answer opens onto another, more secret, for fewer people.
- You ask what’s under it. There’s always something under it. It goes down another shelf.
- You listen. It whispers, just for you, the way it whispers to him. It likes being listened to.
- You look at yourself in it: one of the few. It likes that very much.
- You ask her for a source. She only wanted a book. The shelf loves that: knowing better than somebody.
- You recommend it. Now somebody else wants in too. The shelf grows a row.
- You don’t listen to the book. You listen to him.
- You say it back to him, plainly, the way he said it.
- You ask him for his source. He isn’t a book.
- You hand him a book. He has plenty of books.
- You wait for something deeper. There isn’t anything deeper. The shelf fills the quiet.
- You say back what the book says. Now two of you are saying it.
- Nothing on the shelf came open. It goes back a little further into the wall.
- A SEALED BOOK: THE GROUND. An old man’s notebook in code. Why his potatoes were the best.
- A SEALED BOOK: THE LAST HOUR. What a woman did when her neighbour died, kept shut.
- A SEALED BOOK: WHAT THEY NEVER TELL YOU ABOUT THE LAKE.
- A SEALED BOOK: THE REAL REASON FOR THE STREET NAMES.
- A SEALED BOOK: ONLY ONE READER IN A THOUSAND CAN FINISH THIS.
- SOMEBODY ASKS: a girl, about six, with her dad. “Where are the dinosaurs?”
- SOMEBODY ASKS: a man in a hunting jacket. “You open Saturday?”
- SOMEBODY ASKS: a woman with a bag of yarn. “Mittens. For a beginner.”
- HIM, REACHING for the next grey volume. “One more. Then I’ll know.”
- HIM, REACHING past the cord. “There’s a shelf behind this one. I can feel it.”
- HIM, REACHING. “The real answer’s never in the first book.”
- HIM, SAYING SOMETHING PLAIN: “My truck needs tires before January.”
- HIM, SAYING SOMETHING PLAIN: “My mom does the cookies on the twenty-third. I always burn one batch.”
- HIM, SAYING SOMETHING PLAIN: “I shoveled the neighbour’s walk this morning. She waved.”
- Step back from the end of the aisle.
- THE SECRET SHELF
- THE FEW: a grey shelf at the end of the aisle, deeper than the wall. Everything on it is for those who already know.
- A tall grey shelf. Nothing on any spine. A cord across it, and a brass card.
- Under the hum of the lights, very faint: pages turning, and someone whispering “not yet, not you.”
- The shelf lets go of the book.
- NOT FOR YOU
- The cord tightens across the shelf. The brass card turns to face you.
- ONLY THE FEW
- Every spine in the aisle goes grey at once, and the library looks very far away.
- A SEALED BOOK
- SOMEBODY ASKS
- HIM, REACHING
- HIM, PLAIN
- You tell it the one about the emperor’s cloth only the clever could see. It goes a little dim.
- You don’t have a source for this one yet. 
-  It’ll keep.
- RULE: 
- A library card on the floor where the cord hung, no name on it. On the back, in pencil, in a tall slanting hand: “Fine. Let them all have cards. Somebody still decides what goes on the shelves.”
- A library card on the floor where the cord hung. No name on it.
- On the back, in pencil, in a tall slanting hand: “Fine. Let them all have cards. Somebody still decides what goes on the shelves.”
- He closes the grey book.
- He puts it back, between two others, and it’s an ordinary book: a road atlas of Wisconsin, a few years out of date, with a number on its spine.
- So are the rest of them. Every book on the grey shelf was always out on the open shelves somewhere, with a sticker and a number.
- At the end of the middle aisle there’s only the back wall now, and the community board: a mitten drive, a lost cat, a free dinner on Christmas Day.
- He takes the letter out of his coat. It’s gone soft at the folds.
- At the desk he borrows the pen on its little chain and signs it on the counter, standing up.
- “Can I use the copier?” he asks the librarian. “My mom’s going to want one.”
- The lights blink twice. The library will close in fifteen minutes.
- He holds the door for you on the way out. He goes left, toward Fifth. He doesn’t look back.
- The end of the aisle.
- Back
- Alone, level 1
- Two, level 1
- My own party, as it is
- (Test) The secret shelf, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)
- error: 
- the Antigo Public Library, 617 Clermont Street (open Mon-Thu 9-8, Fri 10-5:30, Sat 10-2)
- A mother holding the door
- She holds the door for whoever is behind her, and waits while her daughter gets her stack of books straight.
- She nods at her daughter, who reads the hours on the door out loud, every word, to nobody in particular.
- She holds the door again. A man with a walker comes in out of the cold. Then she lets it close, slowly.
- She holds the door. Somebody goes in.
- Her daughter, with a stack of books
- These are all due back. I read them all. Two twice.
- Mama says the first word was Read. The first word that came to the Prophet, peace be upon him. So we come every week.
- “Book drop for after hours.” See? I read it.
- A man reading the paper to his wife
- Paper says two inches tonight. Paper’s wrong half the time.
- He reads her the whole weather page out loud, and then the church bulletin, because she left her glasses at home again.
- He reads the list of the sick slowly, every one. After each, she says the name again, quietly, and he waits for her before he reads the next.
- Then he folds the paper and asks her: “What do your knees say this year?” She tells him. He listens like it’s the news.
- Her knees say a hard one. I believe her knees.
- His wife
- I can read it myself. I just like it better in his voice.
- She puts her hand flat on the folded paper, and leaves it there.
- My knees say a hard one. They’ve never been wrong yet.
- The young man at the grey shelf.
- Ask him to teach you
- You ask him to teach you. What’s under everything. Just tell it to you, out loud, from the start.
- He opens his mouth. He starts with the lake, and the street names, and the reader in a thousand. It takes about a minute. Then he stops.
- Huh. It sounded bigger back there.
- He looks at you, not at the shelf, for the first time.
- He holds it out to you first. “You asked,” he says. You open it: a road atlas of Wisconsin, a few years out of date, with a number on its spine. He puts it back, between two others.

## The council's changes (checker, round 19)
- THE LAST HOUR's woman now sat with the woman next door, not her mother, and tells the women at coffee after church, not a sister (the Vision Keeper: a woman with her mother at the end and a sister came too close to the heart docs' rule that the store's people and Christian's family are never recognisable). **For Christian:** may end-of-life customs appear at all? The custom (keep talking to them; open the window, after) is honoured and shared, never the villain.
- The soil: "a few feet" of wind-laid silt (the project doc, from NRCS, says 2 to 3 feet; the 1987 marker's transcription says about four), and the marker is "out on Highway 52" (the doc: northeast of Antigo on Highway 52), not "by the airport".
- The ending's second sentence ("Or anywhere you like.") is cut: it told what the picture already shows. "after closing" is gone from the ending, since a win can come at 10 am.
- Still open (Vision Keeper): QUESTION always feeds the shelf, which can read as curiosity itself being the vice. Christian may want only questions asked *of the shelf alone* to feed it.
- The library's hours come from the Chamber's listing, not a project doc: unverified.
