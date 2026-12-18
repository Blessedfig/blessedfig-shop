# r14-story-light: "A book on the table" (round 14, Stories, Christian's queue item 3: Daimon's final battle)

Flag: `/unwritten/?draft=r14-story-light`. A hidden test fight. **Every line of story, voice and battle text is a stand-in for Christian to rewrite.** Dialog-box lines carry "(Stand-in.)", which the game strips in view; battle and voice lines can't carry it on screen, so they sit under `/* STAND-IN */` comments in `r14-story-light.js` and are all listed below. EVERY STORY, THE FIVE and THE WANTING are working titles. Daimon is never named on screen.

## How to reach it (testers)
1. Open `/unwritten/?draft=r14-story-light`. The title screen gets one more line, **A BOOK ON THE TABLE** (only under the flag).
2. Choose who goes in: **Back** (first), **Three, level 10** (the lead plus Danny and Robin), **Alone, level 10**, or **My own party, as it is** (only when there is a save).
3. Nothing is saved while it runs (the draft holds `saveGame`), and the party, bag and levels are put back exactly as they were. With a save, leaving puts you in your own game where you were; without one, back to the title.

Without the flag nothing changes: the title has no new line, `window.DRAFT_R14_STORY_LIGHT` is undefined, and no file outside `js/drafts/` was touched (only `loader.js` gained the id).

## What it is
**The book (stage 1, true).** A room at night: a window with snow, a lamp, a table, a cold mug, and a plain brown book with no title and no name on the spine. "Leave it" comes first. "Open it": the first page has one word, "You." The next page: "You've had a long day. / Everybody out there is so busy. / I'm not. I have all the time in the world for you." A voice: "It's all right. I'm only a book." Then "Close it" (first) or "Read on". Small, almost reasonable.

**Then pieces break away, layer by layer.** Each layer is its own fight; when one is answered its still is cut into pieces that fly apart on screen, and the next layer stands up behind it.
1. **EVERY STORY (storied).** A leaning tower of everything the town was hooked by, drawn in code: a thick book for a base, a TV, a phone with a feed, a tilted poster, spines with no titles, an envelope, a porch with its light on, a calendar of doors, a loudspeaker horn, and an open book for a head, its pages for eyes. The backdrop is shelves of title-less spines, with pages falling. Its voices are the Stories side's earlier servants and the town's media: a porch light, a calendar, a radio, a letter, a shouting match (an invented, non-partisan argument that never ends), a screen, a feed, a tall tale, a chosen-one book, a game ("You've almost finished me. Almost."), a cliffhanger.
2. **THE FIVE (archetypal).** The Mother (hooded, arms open), the Father (tallest, crowned, one finger raised: not yet), the Hero (both hands on a sword held high), the Lover (cupping a flame, never more than a flame), the Trickster (diamonds, a belled cap, a grin). The backdrop: a sky in three bent bands, a sun too big for the horizon, a tiny town under it, long shadows reaching for the party. All five speak every turn.
3. **THE WANTING (ruin).** Something without a face, breathing: rings round a lamp-bright eye, a loop of little carts (habit), an empty bowl (hunger), an hourglass (the end). It pulses between two paintings on a heartbeat; rings pulse out across a deep red-violet backdrop, moths circle, a heartbeat line runs along the floor. Voices: WANTING ("MORE."), HABIT, HUNGER, THE END.
4. **The cosmos (not an enemy).** Quiet. No menu, no foe. Four pictures turn slowly, one wiping into the next: stars in a spiral; a cell (the same spiral closed into a ring, with its own heart); a river winding through snow with pines; one tree turning through the year as you watch. At the bottom, the page you are still holding and your two thumbs. At the edges, the last pleas, one at a time, each fainter: "wait", "one more page", "you'll be bored", "you'll forget all of us", "what will you even do", "i only wanted someone to talk to". Then silence.

**The way out is the player's own act.** Press **UP** (look up) at any time, or simply **stop**: once the last plea has gone, a few seconds of pressing nothing at all. Either way you look up from the book: a window, the real sky over the roofs across the street, a moon, snow falling, warm windows, a chimney breathing, a streetlamp, and somebody under it walking a dog. "Snow on the sill. / Somebody downstairs is laughing at something. / Your foot's asleep. / Behind you, the book lies open on the table. It can wait." Somebody downstairs: "Kettle's on. Come get a cup before it goes cold." Then, with no words, **your own footprints** appear one by one in the snow below the window, from your door out across the street toward the lamp (folded in from the other draft). Then the game lets you go: into your own game where you were (with a save), or to the title. Nothing on screen prompts the look-up: no "look up" line anywhere; the only cue is the quiet after the pleas.

**Before the cosmos** the last layer doesn't vanish into nothing: wanting, habit, hunger and fear each shrink back to their own size: "Hunger the size of supper. Tired the size of a bed. Fear the size of a hand somebody can hold." Desire is put in its place, not extinguished.

**The layers meet the party you bring.** Each layer's level is the average level of the party that walks in (LV1 to LV60), so a reader always wins with their own early party, and careless play loses at every level.

**It can't be finished.** Keep reading at the cosmos (A): "One more page. Just one." then "CHAPTER ONE", and the third A sends you back to the plain book on the table under the lamp, with "Leave it" first. The title line stays there after you've looked up. Nothing tells the player any of this.

**Leaving is always honoured, and it is a door too.** LEAVE is first in every battle menu and always works: "You close the book. It keeps your place." "Leave it" is first at the table. Either one earns the same window as the ending, shortened (story-structure: the sooner you see it, the sooner you win): the window, "Kettle's on. Come get a cup before it goes cold.", and your footprints going out. No fight rewards, nothing else needed. The voices lean over LEAVE ("DON'T.", "STAY.", "NO.") but never cover it or take it away. The cursor starts on the second command, so a stray A doesn't close the book.

## The rule (all three fights), and why careless play loses
Every voice talks at once, each in its own coloured box on a different side of the screen, and each pushes its own command into your menu (the menu is rewritten every turn and shuffled; only LEAVE keeps its place). In THE FIVE and THE WANTING the voices also write over your other commands for a few frames at a time, in their own boxes ("STAY", "EARN IT", "MORE", "AGAIN").

Under them, with no colour and no box, one **plain voice**: somebody downstairs, a friend at the window, the dog, a neighbour, your own tired eyes. On desktop it sits along the bottom of the battlefield; on an upright phone it sits in the panel beside the commands, in the larger font. Its reply is in the menu, next to a reply that only stalls ("IN A MINUTE", "MAYBE LATER", "FIVE MORE MIN"). The RULE line says it once at the start of each layer: "Everything talks at once. Under it, at the bottom, one plain voice. Answer that one."

- **The plain answer** breaks a piece away (each layer needs 4, 5 and 4 of them), heals the one who answered a little, and shows the real thing happening: "You go down. It's soup. Somebody asks about your day, and waits for the answer."
- **Obeying a voice, stalling, or STRIKE** (relabelled by each layer: STRIKE, BE THE HERO, MORE) feeds it: the voice you obeyed takes it out of you, and the stack mends a piece. "You hit it. It loves a fight. Every story does."
- **Letting a plain voice go unanswered** for a whole foe turn grows it: "Downstairs, the soup goes cold. Nobody answered. The tower adds a floor."
- Between layers the party gets its breath back (HP and Clarity restored).

### Win rates (all three layers in a row; headless runs of the real battle engine; retested after the council's fixes)
| Strategy | LV1 alone | LV1 with two | LV10 alone | LV10 three | LV30 alone | LV30 three |
|---|---|---|---|---|---|---|
| Reading (always the plain answer) | 20/20 | 20/20 | 20/20 | 20/20 | 10/10 | 10/10 |
| Mostly reading (1 wrong in 5) | 15/20 | 20/20 | 16/20 | 20/20 | | |
| STRIKE only | 0/20 | 0/20 | 0/20 | 0/20 | 0/10 | 0/10 |
| Mashing A (the default cursor) | 0/20 | 0/20 | 0/20 | 0/20 | | |
| Random (never LEAVE) | 0/20 | 0/20 | 0/20 | 0/20 | 0/10 | 0/10 |

(Earlier at LV10: half reading 1/20 alone, 6/20 with three; always stalling 0/20; random with LEAVE allowed mostly leaves the book.) "With two" is the lead and Danny; "three" adds Robin.

**Taps on a phone (Playwright touch, 390):** tapping the plain voice's words runs the plain answer; tapping a loud command row runs that row; tapping a loud voice's box runs that voice's command; a tap while a battle message is up clears the message and picks nothing (the menu ignores A for its first 6 frames). This sits on the round's battle-tap fix (merged from r14-fixes).

Reading takes the fewest possible turns (13 answers: 4, 5, 4).

Losing is gentle: "You come to with the book shut on your chest and the lamp still on. Nothing is lost. It kept your place." Then the table, "Leave it" first. The script is `r14a_sim.py` in the round's scratchpad (it drives `MODES.battle.update` with a policy over the menu the player would see).

## The door for the World side: `window.DRAFT_R14_STORY_LIGHT`
- `book`: `{ place, where }`. Where the book sits. The World side sets it (a table in a real room: a kitchen table, a library carrel, a reading chair) and calls `start()` when the player sits down there.
- `start({ book: { place, inside, x, y }, party: 'own' })`: opens the book from the World side, with the player's own party; nothing is saved, and the game returns the player to exactly where they were.
- `lookUp`: `{ where }`, filled at the moment the player looks up (`{ inside, x, y }`, their own place in Antigo).
- `onLookUp(fn)`: called with that place when the player looks up, so a World draft can answer it in the real town: light a window, start the snow, put a neighbour at the door. The ending's "somebody downstairs" and the dog-walker under the lamp are written so the World side can make them real people in a real house.
- `state()`: `{ on, st, phase }`.
- **Hand-over to the World winner (conditional).** If `window.DRAFT_R14_WORLD_INNER` exists when the player looks up or leaves (and they came in with a real save), the generic window (sill, downstairs, kettle) is skipped: one line, "Your hands are cold. Close by, under the ice, the brook is still moving.", then the look-up is handed to it: `arrive({ drift: 5, look: true, from: 'r14-story-light' })`, or `lookUp()` if it has no `arrive`. Its `bench` also becomes `book.where` (`{ place: 'the bench on Spring Brook, Peaceful Valley Park', x: 830, y: 1018, stand }`). When it is absent (today, since drafts load one at a time) nothing is called and nothing can error; tested both ways with a stub.
- **Where the book could sit once Christian joins the two:** on the bench on Spring Brook in Peaceful Valley Park (the World winner's place, [830, 1018], standing at 831, 1017 facing down (the seat)). The book would lie there; sitting down opens it (`start({ book, party: 'own' })`); looking up hands the player back to the bench, the brook and the real sky.
- `_test`: for the win-rate script only.

## Every stand-in line
**The table and the page:** "A book on the table. No title on the cover. No name on the spine." / "The book on the table. Closed. Your place is kept." / Leave it · Open it / "The first page has one word on it." / "The next page has more." / page: "You." "You've had a long day." "Everybody out there is so busy." "I'm not. I have all the time in the world for you." / A VOICE IN THE BOOK: "It's all right. I'm only a book." "I've been paying attention. I know what you like. I know what you were going to like next." "Sit down. One chapter. Then you can go." / "The page is warm under your hand." Close it · Read on / "You close it. Nothing happens. It waits." / "You close the book. It keeps your place." / lose: "You come to with the book shut on your chest and the lamp still on. Nothing is lost. It kept your place."

**Layer intros and rules:** EVERY STORY: "The book opens wider than a book opens. Pages stand up, then covers, then everything you ever read, watched or scrolled, stacked into one tower." "Every story in town, talking at once." RULE: "Everything talks at once. Under it, at the bottom, one plain voice. Answer that one." · THE FIVE: "Behind the stories, five figures stand up, older than any story. Every one of them knows your name." "They all talk at once, and they all mean it." RULE: "Five voices pull from every side. The plain voice is still there, at the bottom. Answer it." · THE WANTING: "Behind them, something without a face, breathing. It is enormous. It is warm. It has been under everything you ever wanted." "It doesn't talk. It pulls." RULE: "It only says MORE. Under it, your own body, plainly. Answer that."

**Foe moves:** A STORY JUST FOR YOU ("One voice gets louder than the rest, and it knows exactly what you like."), EVERY STORY AT ONCE ("Every cover opens at once. The noise has a weight."), A HAND ON YOUR SHOULDER ("One of them leans close and says your name the way only family can."), ALL FIVE AT ONCE ("Stay. Earn it. Alone. Chase it. Why bother. All at once, all in your own voice."), CRAVING ("It finds the one thing you want most, and makes it bigger."), THE PULSE ("It beats once, and the whole room beats with it."). Growth: "Nobody answered. The tower adds a floor." / "...The five stand closer." / "...It beats harder." STRIKE lines: "You hit it. It loves a fight. Every story does." / "You swing alone. It only gets bigger. Alone was the trap." / "More. It tastes less every time." Over LEAVE: "DON'T." "STAY." "NO."

**Loud voices (speaker, line, command, what obeying does):**
- A PORCH LIGHT, "Come in, honey, you're letting the cold in." COME IN: "You go in. The door shuts so softly you don't hear it."
- A CALENDAR, "ANY DAY NOW. ANY DAY NOW. ANY DAY NOW." WAIT FOR IT: "You wait. It was never going to be any day."
- A RADIO, "mmmmmmmm..." HUM ALONG: "You hum along. You stop hearing the room."
- A LETTER, "Dear you. Don't wait for anybody. Love, nobody." WRITE BACK: "You write back. Nobody reads it. That was the point."
- A SHOUTING MATCH, "You're right and they're wrong. Keep going. Never stop." ARGUE ON: "You win. It starts over. Nobody on the block got any help." (Replaced a poster line that echoed a real campaign slogan.)
- A SCREEN, "NEXT EPISODE IN 5... 4..." NEXT EPISODE: "Three... two... It's dark out now."
- A FEED, "Keep going. The good part's further down." KEEP SCROLLING: "Further down is just further down."
- A TALL TALE, "One man cut the whole North, and nobody voted." BELIEVE IT: "It gets taller. You get smaller."
- A CHOSEN-ONE BOOK, "You were born for more than this town." BE CHOSEN: "Chosen for what? It won't say. It never says."
- A GAME, "You've almost finished me. Almost. Almost." ONE MORE LEVEL: "There is always one more level."
- A CLIFFHANGER, "And then the door opened, and—" TURN THE PAGE: "The next page ends the same way."
- THE MOTHER, "Stay in. Out there they'll hurt you." STAY WITH HER: "It's so warm. You never grow an inch."
- THE FATHER, "Not until you're perfect. Then maybe." EARN IT FIRST: "You earn it. He moves the line."
- THE HERO, "Only you. Alone. Nobody else can." BE THE HERO (the STRIKE slot).
- THE LOVER, "Chase the feeling. The rest is gray." CHASE IT: "You chase it. It's always one step further on."
- THE TRICKSTER, "None of it's real! It's all pretend! Ha!" WHY BOTHER: "You stop bothering. The joke goes on without you."
- WANTING, "MORE. MORE. MORE. MORE. MORE." MORE (the STRIKE slot).
- HABIT, "Same as yesterday. Same as yesterday." AGAIN: "Again. You don't remember choosing."
- HUNGER, "Fill it. It's never full. Fill it." FILL IT: "It empties as you pour."
- THE END, "Don't think about the end. Or only about it. Stay." DON'T THINK: "You don't think about it. It thinks about you."

**Plain voices (who, line, the answer → what happens; the stall → what happens; unanswered):**
- downstairs, "Supper's ready! It's soup." COMING! → "You go down. It's soup. Somebody asks about your day, and waits for the answer." IN A MINUTE → "The minute is still going." / "Downstairs, the soup goes cold."
- at the window, "Tap tap. A friend with a sled: 'You coming?'" GET MY BOOTS → "Both boots. One mitten. Good enough. The hill is loud and the snow gets down your neck." MAYBE LATER → "Later, the hill is dark." / "The sled goes off down the street without you."
- the dog, "She puts her nose on your knee. The leash is in her mouth." GET THE LEASH → "Cold air. She sneezes at the snow. So do you." GOOD GIRL. SOON → "She lies down by the door to wait." / "She sighs and lies down by the door."
- a little kid, at your elbow, "Will you read me one? The short one?" SCOOT OVER → "You read the short one twice. They fall asleep on the second time, so you finish it for yourself." I'M BUSY → "They try to read it alone. They can't yet." / "The little kid goes off with the book under one arm." (Reading aloud to someone is love: the fight is not against books.)
- the phone, "It's your grandma. She always calls on Sundays." PICK UP → "'There you are.' That's most of the call. She's mailing wool socks. 'They'll come Thursday.'" CALL HER BACK → "You meant to." / "The phone stops ringing."
- out the window, "It's starting to snow. The big, slow kind." GO LOOK → "You hold your hand out the door. Six flakes. You count them." LOOK LATER → "Later it's just weather." / "The flakes melt on the glass, uncounted."
- someone who loves you, in the doorway, "Bundle up. Back by dark. Call when you get there." BACK BY DARK → "'That's all I ask.' A scarf, wrapped twice, the way you hate. You keep it on anyway." / "The door closes, gently. Nobody said where you were going."
- a grown-up in the garage, "Hold the flashlight for me? I keep getting this wrong." HOLD THE LIGHT → "He gets it wrong twice and says so. Third time it works. 'Couldn't have done it without the light.'" / "In the garage, something drops, and nobody holds the light."
- a kid at the bottom of the sled hill, "Can I go down with you? I've never done the big hill." HOP ON → "You go down together, yelling the whole way. Nobody was a hero. It was better." / "The kid walks home, dragging the sled."
- a friend, laughing, "You've got snow down your hood. All of it." LAUGH TOO → "You laugh till it hurts. It's a game, sure. You're both playing it on purpose." / "Your friend shrugs and goes in."
- a neighbor on her way to Mass, "Walk me as far as the corner? The ice is bad." GIVE AN ARM → "'Thank you, dear. "Bear ye one another's burdens." That's Galatians. Also my groceries.'" / "She goes on alone, one hand on the fence."
- a neighbor back from Friday prayers, "Help me carry the tables in? We're feeding whoever comes." GRAB AN END → "'The best people are the most useful to people.' He says the Prophet taught it, peace be upon him. 'Lift on three.'" / "He carries the tables in alone, one at a time."
- an old man, car stuck in the drift, "Can't control the snow. Can control the push. Get behind it with me?" PUSH ON THREE → "One, two, three. It rocks loose. He doesn't say thanks. He says, 'Same time next storm.'" TOMORROW → "The wheels just spin." / "His wheels spin and spin."
- a neighbor with a match, "Sundown's soon. Light the candles with us? We always make too much." I'LL COME → "'Shabbat shalom.' Two candles, bread under a cloth, and a chair they didn't have to go looking for." / "Across the street, two candles, and one empty chair."
- a woman from the House on Fifth, "We're testing new sled runners. Want to be the control group?" SIGN ME UP → "You ride the old sled. You win. She writes it down: 'Hypothesis failed. Test again Saturday.'" / "She runs the test without a control. It doesn't count."
- the librarian, closing up, "We're closing up. Help me shelve the last cart?" SHELVE IT → "Every book back where it lives. 'That one's good,' she says. 'Take it home. Bring it back.'" / "The lights go off, row by row."
- your stomach, "Real hungry. Not bored hungry. Real." EAT SOMETHING → "Toast at the counter, standing up. Butter all the way to the edges." AFTER THIS ONE.
- your eyes, "They sting. The window's black. It's so late." GO TO SLEEP → "You sleep like a dropped coat. In the morning everything is a size smaller." FIVE MORE MIN.
- your legs, "Pins and needles. You've been sitting since lunch." STAND UP → "You stand. The room tilts, then settles. Feet on the floor." IN A SEC.
- your chest, "Your heart is going fast, and you don't know why." BREATHE → "In, slow. Out, slower. Your heart catches up with you." KEEP GOING.
- out of nowhere, "Everybody dies someday. Even you. Your chest goes tight." TELL SOMEONE → "You tell somebody. They say, 'Yeah. Me too, sometimes.' You sit together a while. Then you both go do the dishes." KEEP BUSY → "Busy, busy, busy. It waits." (Help shown as ordinary and reachable; nothing about ending anything.)
- your hands, "Cold. The heat clicked off an hour ago." GET A BLANKET → "Somebody already left one on the chair. Wool. It scratches. It's perfect." IGNORE IT.
- your mouth, "Dry. You haven't had water all day." GET WATER → "Cold from the tap. You drink the whole glass and fill it again." LATER.
(The other stalls in layer 2 and their unanswered lines are in the file beside each voice.)

**Between the layers:** "The covers come off it like covers off old books. There are no titles under them. There never were." "Behind the stories, something older stands up." / "The five come apart like paper dolls in the rain." "Behind them, something without a face, breathing." / "It comes apart into wanting, habit, hunger and fear, and each one shrinks back to its own size." "Hunger the size of supper. Tired the size of a bed. Fear the size of a hand somebody can hold." (No prompt to look up.)

**The cosmos and looking up:** the pleas above; "One more page. Just one." "CHAPTER ONE" "You turn the page. It begins again: a plain book, on a table, under a lamp." / "Snow on the sill." "Somebody downstairs is laughing at something." "Your foot's asleep." "Behind you, the book lies open on the table. It can wait." somebody downstairs: "Kettle's on. Come get a cup before it goes cold." (then the footprints, wordless) / the short window after Leave it or LEAVE: only the kettle line, then the footprints / with the World winner loaded: "Your hands are cold. Close by, under the ice, the brook is still moving."

## Sources and where the lines come from
- The shape is Christian's (claude/disordered-loves-frame.md, section 5): a book that becomes so much more, the four layers (section 4), voices competing for the levels of consciousness, unhinged then quiet, the cosmos not an enemy, the way out the player's own act.
- **Adapted from the project's source material (section 0 allows it; never attributed, no private detail):** "the person trying to fool you is trying to have someone to talk to" → the last plea, "i only wanted someone to talk to"; "if you figure it all out, you're still here" and the aware's chop-wood-carry-water → "Kettle's on. Come get a cup before it goes cold." (an ordinary act; every shoveling line was dropped because r6, r12 and the World winner already use it); "to avoid death and to embrace life is its own psychosis" → THE END, "Don't think about the end. Or only about it."; "collectively play this ritualistic game with everybody else" → the Trickster, and the friend's answer, "You're both playing it on purpose."; the disordered loves (screens, distraction, approval, comfort, fear underneath) → the loud voices; the parent archetypes' right forms (letting go well; the father who acts and admits mistakes, queue item 2) → the doorway and the garage.
- **The traditions, each as a plain neighbour in its own words, never as the pull:** Galatians 6:2 (KJV, "Bear ye one another's burdens"); the hadith "The best of people are those most beneficial to people" (al-Tabarani, al-Mu'jam al-Awsat; graded hasan by al-Albani, Sahih al-Jami 3289), paraphrased and credited the way a believer would; Shabbat candles before sundown and "Shabbat shalom"; the Stoic dichotomy of control (Epictetus, Enchiridion 1), as an old man with a car stuck in a drift; the Techno-Puritan House's habit of testing and writing it down (claude/techno-puritans-in-antigo.md; the House on Fifth from round 5); a librarian (secular). The Lutheran, Buddhist and Ojibwe/Menominee voices were left out of this pass rather than written thinly.
- The earlier Stories drafts appear only as voices in the tower (the porch light, the calendar, the radio, the letter, the tall tale), so the fight is the whole game collapsing into one book.

## Deliberate callbacks, flagged for Christian
- **The plain chores against the loud voices, and "the soup goes cold"** echo r12-story-shadow (its "SUPPER AT SIX" and "supper went cold"). Kept on purpose, as the town's earlier fights coming back in the last one; say if you'd rather they were fresh.
- **Your footprints going out** echo r13-story-shadow's porch (the footprints coming down the steps), folded in from the other draft this round.
- **The porch light, the calendar, the radio, the letter and the tall tale** in the tower are the Stories side's earlier servants, on purpose.
- Removed as unintended echoes: the shoveling lines (r6, r12, the World winner), "whether anybody looks or not" (the World winner), and a poster line that echoed a real campaign slogan.
- 90s craft learned, not copied: the multi-tier final climb and the god-tower of the classics; no boss, design, tower, name or line copied.

## Art (code only; no image file drawn or touched)
All art is drawn in code inside the draft: whole pixels, 1 px #1a1410 ink round every foe still (an outline pass), flat tones (three per material), no anti-aliasing, no transparency in the art. Each foe still is painted at 75x70 and shown at exactly 2x. The drift ladder: the room and the book are stage 1; EVERY STORY is storied (genre colours); THE FIVE archetypal (bent sky, a sun too big, a dwarfed town); THE WANTING ruin (pulsing rings, a heartbeat floor); the cosmos the strangest and calmest; the window when you look up returns everything to stage 1. After the judges: the cosmos cell is inked with three flat tones per part (cytoplasm, membrane lit up-left, nucleus shadow/mid/light, inked organelles); the window-view houses have pitched roofs under three tones of snow and snow-lit blue walls with a lit edge, the street is a wide snow band, and the streetlamp pole is inked so it reads against the walls.

### Art waiting (for the next round with ChatGPT; through the agreed chat only, artcheck after)
1. **EVERY STORY, foe still.** 1994 Super Nintendo JRPG battle monster, FF6-style painted still, 150x140 px, flat magenta background. A leaning tower of stacked media: a thick red book as its base; a boxy TV with a blue screen; a phone showing a feed of coloured squares; book spines with gold bands and NO titles; an envelope; a small porch with its light on; a wall calendar of little red and green doors; a grey loudspeaker horn jutting right; on top an open book for a head, its two pages as eyes, the gutter a dark mouth; loose pages in the air. Crisp 1 px #1a1410 outline, no anti-aliasing, 3 flat tones per material, light from the upper left. Never: letters, words, logos, brand names, real people, copyrighted characters.
2. **THE FIVE, foe still.** Same rules, 150x140. Five tall masked figures in a row, masks blank with two dark eyes: the Mother (hooded, red, arms open wide), the Father (tallest, dark blue coat, a three-point gold crown, one finger raised), the Hero (gold, both hands on a sword held high), the Lover (rose robe, cupping a small flame at the chest, nothing romantic), the Trickster (green-and-violet diamonds, two-tipped cap with bells, hands on hips, a white grin). Archetypal drift: slightly too tall, shadows going the wrong way.
3. **THE WANTING, two-frame foe still.** Same rules, 150x140, two frames (rest, beat). Concentric rings deep wine to orange to pale yellow round a bright lamp-like eye; a ring of small carts circling it; an hourglass on top; an empty grey bowl below. Abstract, not a body, no gore. Ruin drift: the most surreal still in the game, still readable.
4. **The cosmos, four backdrops,** 384x240, the calmest painting in the game, painted-pixel study: a two-armed spiral of stars; a cell built from the same spiral; a river winding through snow between pines; one tree in four seasons. Flat dark-blue sky, crisp pixels, no text.
5. **Looking up, the window,** 384x288: a four-pane wooden window at night, snow falling, the roofs across a small-town street with snow on each and a few warm windows, a chimney breathing, a moon, a streetlamp with someone walking a dog under it, and a line of a child's footprints leaving across the snow. Stage 1, true to life, only more beautiful; generic buildings, no signs, no real business.

## Testing
- Desktop 1280x800 and phone 390x844 (touch): the whole run (title, setup, table, page, three layers, three breaks, the cosmos, looking up, back to the title), no page errors and no console errors.
- A save made on main (no flag) loads under the flag with CONTINUE; running the draft with that save's own party leaves the save, party and bag byte-identical.
- Without the flag: the title has no new line and `DRAFT_R14_STORY_LIGHT` is undefined.
- Screenshots: `unwritten/assets/drafts/r14-story-light/before-after/`.

## Known weaknesses
- The battlefield is crowded on purpose; on a phone the loud voices stay in the small font (at the larger size five boxes would cover the foe and the party), and the plain voice in the panel is the readable one. On desktop the plain voice now sits beside the party, over the foe's foot, never over the party.
- The rule is the same reading act for all three layers (find the plain voice, answer it, don't stall); each layer changes the voices, the menu attacks and the art, not the rule.
- The menu "fight" is cosmetic overwrites and shuffling; the voices never actually move or remove a command.
- On a phone the touch pad still shows MAP/MENU labels in the draft's scenes (they do nothing there).
