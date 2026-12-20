# r15-story-light: "The gate in the park" (round 15, Stories: the Fleer and the Doom)

Flag: `/unwritten/?draft=r15-story-light`. A hidden drift scene with a fight in THE STORY, built from Christian's Dec 14 words on death (claude/disordered-loves-frame.md, section 6): "We probably have to have something to do with the graveyards and something you collect in them … what will you live for is another big question here. And to avoid death and to embrace life is its own psychosis."

**Every line of story, NPC, voice and battle text is a stand-in for Christian to rewrite.** Dialog lines carry "(Stand-in.)", which the game strips in view. Battle lines can't carry it on screen, so they sit under `/* STAND-IN */` comments in `r15-story-light.js` and are all listed below. THE FLEER and THE DOOM are working titles. Daimon is never named on screen.

## How to reach it
- **In the town (the real way):** open the flag, then NEW GAME or CONTINUE. The PLACES ride to **City Park East** sets you on the park path with the gate in view (1036, 1110). The gate stands on open ground three steps south of the path (cells 1040-1041, 1114). Stand below it (1040, 1115), face up and press A. It works in THE STORY with your own party, and in Explore Town with the lead alone at LV1.
- **The people:** eight townsfolk stand in City Park East from 7:30 am to 8:30 pm by the game's own clock (preview with `&hour=11`). From 8:30 to 11 pm a man walking his dog is there instead (`&hour=21.5`). Talk to each twice. The second time, they say what they live for.
- **Testers:** the title screen gets one more line under the flag, **THE GATE IN THE PARK**. The choices are Back (first), Alone at level 1, Two at level 1, and My own party (only with a save). Nothing is saved, and everything is put back. A tester's throwaway game goes back to the title. With a save, you are handed back to the park.
- **Without the flag** nothing changes. The title has no new line, `window.DRAFT_R15_STORY_LIGHT` is undefined, no extension is registered, and no file outside `js/drafts/` and `assets/drafts/r15-story-light/` was touched (only `loader.js` gained the id).

## What it is
**The place (real, calm).** City Park East in Antigo, on the path that crosses the park south of East 8th Avenue. North across 8th, past the trees, is the old cemetery, shown the game's own way. It stays untouched: no names, no wrongness, and no fight there.

**The people (invented, unnamed; the answers are people):**
| Who | Where | Tradition, in their own words | What they live for |
|---|---|---|---|
| A grandmother with a cane | 1033, 1110 | Catholic: the Ash Wednesday words, and the resurrection as "a thing I lean on" | seven grandkids who need mittens |
| A farmer, waiting | 1046, 1103 | Lutheran: Ecclesiastes 3, read at his father's and grandfather's funerals | the next planting, and supper after |
| A nurse walking home | 1053, 1110 | secular, with a paraphrase of the doctor who came back from the camps: life asks us | the people who come, and being one of them; then help, said plainly (988) |
| A teenager on a break | 1037, 1119 | none | "I don't know yet." A little brother who thinks they're cool. |
| A man doing laps | 1028, 1104 | Stoic: Marcus Aurelius IV.17 (Long, 1862) | lap seven, then a neighbour's loose step |
| A man at a bird feeder | 1030, 1097 | Buddhist: the Buddha's last words (Rhys Davids, 1910) | filling the feeder now, while it's here |
| A retired teacher, out walking | 1044, 1112 | Jewish: Rabbi Tarfon in Pirkei Avot 2:15-16, paraphrased | the kids who can't read yet; "somebody will finish after me" |
| A father at the playground | 1050, 1117 | Muslim: Qur'an 2:156 (said at any loss) and the hadith of five before five, paraphrased | "my life, before my death: this one, on the slide" |

Nothing on screen says you "got" an answer: there is no count, no list and no chime. The draft remembers quietly, per save, in its own localStorage key.

**The door into the drift.** An iron cemetery gate stands by itself on the snow (or the grass), with no fence on either side. Through its bars it is a different evening, with a sun stuck halfway down and tiny book-stones. The menu is **Leave it** (first) · **Walk round it** (behind it is just the park, and "from this side, through the bars: the same different evening") · **Go through**.

**The yard behind the gate (a book-world graveyard).** A dusk that never ends. The stones are closed books standing on end, with no titles and no names. An hourglass stands on every one, and mirrors lean on a few. A tall obelisk stands to nobody in particular. THE FLEER is a runner with an hourglass for a body and a mirror for a face (yours, a little younger), a gold laurel round it, and its arms full. THE DOOM is a heavy hooded figure sitting on a closed book, head down, snow on its shoulders. "When one leans in, the other leans back." The menu is **Leave it** (first) · **Stay**. B also leaves.

## After the judging (round 15 must-fixes)
- **The lean can no longer stall.** It rolls once per round: after a right answer, or on the leaning foe's own turn if nobody answered. A foe already at its movement-1 floor (60%) never leans in while the other still has a way to go, and this is checked every time a menu opens. Measured: under reading, the longest run of turns with no effect is 0 in every run; with 1 wrong in 5 it is 1 (the wrong turn itself). Before the fix, a Fleer at its floor could keep leaning for 6 turns.
- **"Never give in!" is gone** from the STRIKE line, since it echoes Churchill (1941). It now reads: "Yes! Hit it! Hit everything! Then run!"
- **CALL HOME is now CALL SOMEBODY,** and it never assumes a home or parents. It reaches a friend, the neighbor lady who always waves, an aunt, a cousin or an old coach, picked at random and never the same twice running. The phone texts in the park now come from a friend ("Where'd you go? We're all at the hill." / "On my way."), and the plain voice says "Somebody who knows your number."
- **Battle backdrop:** no book-stone stands in front of the party's feet. The near row is left out for x < 160.
- **A Jewish and a Muslim answer were added** in their own words, paraphrased from pre-1930 sources (table above). Each is shown by an act: tutoring reading, one more time down the slide.
- **Folded in from the rival:** the yard's front stones carry the invented names of stories this save has really freed, read from the game's own record (`G.party.best[id].freed`). Up to two are shown, alphabetically (no ranking), with only the name carved on a closed book-stone. On a new save they are blank. An intro line reads them out ("Except a few, near the front, where somebody has carved a name after all: GRAND GESTURE. PLOT HOOK."). Once the stuck sun sets, these stones close like the rest.

## After the council (round 15)
- **The ending no longer states the theme.** "So I guess Tuesday matters" / "Tuesday?" / "Whatever's in front of you" and "They are the same size, and so are you" are cut. One gesture is left in their place: "The one who ran sits down on a book. The one who sat holds out a hand to it, and stays." The feeder man's fight line no longer ends "And so are you."
- **The nurse:** "you tell somebody you trust. A teacher, a friend's mom, anybody. Or call or text 988, any hour." She no longer says "your folks" or "me".
- **The Daimon card** is unnumbered with no teaser (`daimon.series` says so).
- **Freed-name stones:** alphabetical, never ranked by count. They carry only the name, with no "HERE ENDED", and close with the rest.
- **The grandmother** speaks plainly: "I believe in the resurrection. I lean on it."
- **"Not you."** is cut from the park after a win.
- **The nurse's Frankl paraphrase** in the fight is now unquoted.
- **Evening reach:** a man walking his dog, 8:30 to 11 pm, at 1034, 1108 (Methodist, Micah 6:8 KJV: do justly, love mercy, walk humbly). He drives the church van Sundays and walks the dog: "Took me about forty years to notice it says walk." His dog is drawn in code. Command: THE DOG MAN.
- **The turn bar** shows only the foe that is leaning in (the quiet one is hidden from the bar while it is drawn).
- **Re-run (10 each, LV1):**
  - Alone: reading 10/10, 1 wrong in 5 10/10.
  - With two: reading 10/10, 1 wrong in 5 10/10.
  - STRIKE only, random, mashing A, LOOK only and CALL SOMEBODY only: 0/10 alone and with two.
  - Longest no-effect run under reading: 0.
  - Both sizes have 0 errors, flag-off is unchanged, the old save CONTINUEs byte-identical, and the real-tap phone fight won.

## The fight: a rule you read, and the rule turns
LEAVE is first in every menu and always works ("You turn round and walk back out through the gate. Nobody stops you."). The cursor opens on the second row, so a stray A doesn't leave. The menu is shuffled each turn: STRIKE, LOOK AT IT, KEEP RUNNING (the Fleer's push), WHY BOTHER (the Doom's push), CALL SOMEBODY (always), and one thing someone in the park told you (a different one each turn, if you have any).

**First movement: they lean in one at a time.** The rule line reads "LOOK AT WHAT RUNS · ANSWER WHAT SITS". The leaning one moves forward, and its voice speaks from a box over the party, headed "THE FLEER · RUNNING" or "THE DOOM · SITTING". Under the noise, in a plain box with no colour, the ordinary world speaks:
- When the Fleer leans in, the plain world says stop and look: your breath, a crow on the gatepost, the slow snow, your soaked boots.
- When the Doom leans in, it is people: "You okay in there? Holler if you want company", your phone buzzing, somebody calling a kid in for supper.
- **Fleer leaning → LOOK AT IT.** It stumbles.
- **Doom leaning → an answer from a person** (CALL SOMEBODY or what someone told you). It lifts its head. The Doom is never moved by looking or hitting, only by people.
- **STRIKE always feeds the runner** ("Yes! Hit it! Hit everything! Then run!").
- Answering the runner lets it carve your answer on a monument. Looking at the Doom alone "isn't an answer". Obeying either voice feeds it. An unanswered lean grows.
- Only the leaning one acts on its turn.

**Second movement: the stone.** Once both are down to the middle, "the runner stops running, the one sitting stands up", and they come together at one blank stone. "From both sides at once, the same question: what are you living for?" The rule line reads "READ THE STONE, NOT THEM".
- Now their voices **tell you the right thing at the wrong time**. When snow is on the stone, the Fleer says "Don't look! Just answer!" When the face is clear, the Doom says "Keep looking."
- **Snow on its face → LOOK AT IT** (you brush it off: "Nothing written there. Not yet.").
- **Face clear → answer** ("The stone stays blank. That's all right. It isn't yours yet.").
- After an answer the snow sometimes comes back and sometimes doesn't, so you have to read it every turn.

**Integrated, not destroyed.** The runner lays its hourglasses on their sides. THE FLEER: "If I stop, I end." THE DOOM, standing: "You do. So do I. So does everybody." Then a gesture, not a moral: "The one who ran sits down on a book. The one who sat holds out a hand to it, and stays." The stuck sun finishes setting, "the way it is supposed to: once." The book-stones close. The two go out ahead of you: "In the park they are two long shadows, and then not even that." The ending has its own two poses, drawn in code.

**Losing is gentle:** "You come to sitting on a bench in the park, snow on your knees. Somebody's dog is sniffing your boot. Nothing is lost. The gate is still standing there. It can wait."

**Taps (phone):** tapping the plain box picks what it asks for, tapping the loud box picks what it pushes, tapping the stone picks what it shows, and menu rows work as usual. This uses the round-14 tap pattern: a tap is A, and the tapped thing becomes the cursor first.

### Win rates at LV1
Headless runs of the real battle engine (`DRAFT_R15_STORY_LIGHT._test.simFight`), driving `MODES.battle.update` with a policy over the menu the player would see. Timed presses were off, so blocking gave no help. 20 runs each.

| Strategy | LV1 alone | LV1 with two | LV1 alone, three answers heard (nurse, teacher, father) |
|---|---|---|---|
| Reading (the right one every turn) | 20/20 | 20/20 | 20/20 |
| Mostly reading (1 wrong in 5) | 17/20 | 20/20 | 20/20 |
| STRIKE only | 0/20 | 0/20 | 0/20 |
| Random (never LEAVE) | 0/20 | 0/20 | 0/20 |
| Mashing A (default cursor) | 0/20 | 0/20 | 0/20 |
| LOOK only | 0/20 | 0/20 | 0/20 |
| Answer only (CALL SOMEBODY) | 0/20 | 0/20 | 0/20 |

Retested after the must-fixes (Dec 18). The longest run of no-effect turns is 0 under reading and 1 under mostly reading. The pair takes the party's average level, so reading also won 10/10 at LV10 alone, LV10 with three, LV30 alone and LV30 with three. STRIKE and random lost 10/10 at each. A real-tap run on the phone (Playwright touch, 390x844) won by tapping the plain box, the stone and the menu rows. Every tap ran the command it pointed at.

## The doors (`window.DRAFT_R15_STORY_LIGHT`)
- **World:** `world.place`, `world.gate` (cells), `world.stand`, `world.land`, `world.handBack` (`{place, x: 1040, y: 1111, dir: 'up'}`), and `world.onHandBack(fn)`, called with `{how: 'won' | 'left' | 'lost', place, x, y}` when the player is back in the park.
  - Every way out ends in the real park. After a win you get the cemetery quiet north across 8th ("Somebody's footprints go out to it across the snow, and come back"), somebody calling a kid home, then your phone buzzes with a friend's text: "Where'd you go? We're all at the hill." / "On my way."
  - After a win the gate stands open, and through it there is only the park.
  - `answers()` lists whom the player heard, for a World draft that wants to remember them.
  - `start({party, lv})` opens the yard from elsewhere.
- **Daimon (the Kefka figure):** `daimon.note` and `daimon.onRead(fn)`. Where the tallest monument stood there is a card in a tall slanting hand (Leave it first, then Read it): "Make them afraid of the end, and they will build anything I ask. Make them sure it doesn't matter, and they won't stop me building." Unnumbered, with no teaser (council).
- `state()`, plus `_test` for the scripts.

## Rules kept
- Saves:
  - Nothing is written to the game's save while the draft runs (`saveGame` is held), and party, bag and levels are put back.
  - The draft's own state lives in `localStorage['unwritten-draft-r15-story-light']`, tied to `G.started`. A tester's throwaway game writes nothing.
  - Checked: a save made without the flag CONTINUEs under the flag, at the same place with the same party, and the save's text is byte-identical after a run of the draft.
- Real cemeteries stay calm: the only cemetery shown is the real one, from across the street, with plain unnamed stones. The fight is behind an invented gate in a public park, away from any business, home or school front, and nowhere near 802/808.
- Death and despair:
  - The Doom never offers an ending as an answer. Its lines are futility ("Every book closes. Yours too."), answered only by people.
  - Help is ordinary and reachable. CALL SOMEBODY always works (a friend, a neighbor, an aunt, a cousin, a coach; never assumes parents), and the nurse says: "If it ever gets heavy … you tell somebody you trust. A teacher, a friend's mom, anybody. Or call or text 988, any hour."
  - No real local death is depicted, located or alluded to. Nothing is graphic.
  - Heavy scenes have gentle exits: Leave it first everywhere, LEAVE always works, and B leaves.
- Traditions are evenhanded, each in its own words and shown by an act (knitting, planting, a shift, a step fixed, a feeder filled). The pull never speaks through a tradition-tagged figure.
- Loud voices were checked against the news: no campaign slogan found (WebSearch, Dec 18). One near miss is flagged below.
- The north star is never stated.
- Art: no image file was added. Everything is drawn in code on whole pixels with 1 px #1a1410 ink and flat tones. Foe stills are designed on a 56x66 grid and set down at 3/4 before the ink pass (42x50, shown at exactly 2x).

## Sources
- The scene, the pair and the collecting are from claude/disordered-loves-frame.md, section 6 (Christian, Dec 14, 11:08 am). "To avoid death and to embrace life is its own psychosis" became the matched pair. "What will you live for" became the question at the stone.
- The map is the game's own OSM-derived data (`js/data/places.js`, the cemetery polygons in `js/data/cemeteries.js`). City Park East lies south of East 8th Avenue. The cemetery's stones begin north of 8th past a band of lawn and trees. Aspirus Langlade Hospital is about 170 cells north ("the hospital up the road"). Not checked on the ground.
- Ash Wednesday: "Remember, man, that thou art dust, and unto dust thou shalt return" (the traditional formula, from Genesis 3:19).
- Ecclesiastes 3:1-2 and 9:7 (KJV).
- Marcus Aurelius, Meditations IV.17, tr. George Long (1862).
- The Mahaparinibbana Sutta (DN 16), Rhys Davids, *Dialogues of the Buddha* II (1910): "Decay is inherent in all component things! Work out your salvation with diligence!"
- Viktor Frankl, *Man's Search for Meaning* (1946): a paraphrase only (post-1930, so not quoted), unnamed in the game.
- Micah 6:8 (KJV).
- Pirkei Avot 2:15-16 (Rabbi Tarfon), paraphrased after C. Taylor, *Sayings of the Jewish Fathers* (1897).
- Qur'an 2:156, the istirja' (a common rendering); the hadith "Take advantage of five before five" (al-Hakim, al-Mustadrak; graded sahih by al-Albani, Sahih al-Jami' 1077), paraphrased.
- 988 Suicide & Crisis Lifeline (US, call or text, since July 2022).
- Chickadees and white-breasted nuthatches at Wisconsin winter feeders: common knowledge, unverified for this park.

## Every stand-in line
**Gate:** "An iron gate, the kind a cemetery has, standing by itself on the snow/grass. No fence on either side. You could walk round it." / "Through the bars it is a different evening. The sun is stuck halfway down." / Leave it · Walk round it · Go through / "You walk round it. Behind it is the park, the same as ever." "From this side, through the bars: the same different evening." / solved: "The iron gate stands open now. Through it, only the park." Leave it · Go through / "You go through. It's the park on the other side, the same as this side."

**People** (first / answer / after):
- **Grandmother.**
  - First: "This is the only path in the park they keep clear properly. I come the long way round just to use it." "My knees are eighty-one. The rest of me is about forty."
  - Answer: "You want to know something? Every Ash Wednesday the priest puts the ashes on my forehead and says, 'Remember, man, that thou art dust, and unto dust thou shalt return.'" "Eighty-one years I've heard it. I'm not scared of the dust. I believe in the resurrection. I lean on it." "And in between the dust and the rising, there's seven grandkids. Somebody has to knit mittens for seven grandkids."
  - After: "Go on, now. Hat on. You'll catch your death, my mother used to say. She lived to ninety-four."
- **Farmer.**
  - First: "Grandkids are over at the playground. I'm the ride home. Somebody's got to stand here and be the ride home."
  - Answer: "My dad farmed out east of town. His dad before him. They're both gone, and the field's still there, and I still plant it." "Pastor read the same thing for both of them: 'To every thing there is a season… a time to plant, and a time to pluck up that which is planted.' Ecclesiastes. Didn't make it hurt less. Made it make sense." "So I live for the next planting. And supper after. 'Eat thy bread with joy,' it says in there too. I do."
  - After: "Kids! Five minutes! ...They never hear five minutes."
- **Nurse.**
  - First: "Twelve-hour shift at the hospital up the road. My feet think it's still going." "I walk home through the park so my head can catch up with the rest of me."
  - Answer: "I've held a lot of hands near the end. You know what nobody asks for? More work. More stuff. They ask who's coming." "A doctor who lived through the camps in the war wrote that it isn't for us to ask what we want from life. Life asks us. Every shift I get asked." "So that's mine. I live for the people who come. And to be one of them." "And hey. If it ever gets heavy, thinking about all this, you tell somebody you trust. A teacher, a friend's mom, anybody. Or call or text 988, any hour. That's what it's there for."
  - After: "Bed. Then soup. Then bed again. Night, kiddo."
- **Teenager.**
  - First: "My little brother made me push him on the swings, like, nine hundred times. I'm on break. He doesn't know that yet."
  - Answer: "What am I living for? I'm sixteen. I don't know yet." "...My brother thinks I'm cool, though. He's wrong. But he thinks it. That's kind of enough for this week."
  - After: "Okay, okay! I'm coming! ...Nine hundred and one."
- **Walker.**
  - First: "Lap six. Doctor says walk, so I walk. Laps of the park, every day it isn't a blizzard."
  - Answer: "Every morning I read a page of an old Roman emperor. Marcus Aurelius. Wrote notes to himself in a tent, out on campaign." "One of them goes: 'Do not act as if thou wert going to live ten thousand years. Death hangs over thee. While thou livest, while it is in thy power, be good.'" "So. Lap seven. Then my neighbor's porch step, it's loose. That's today's while-it's-in-my-power."
  - After: "Lap eight. Don't tell my doctor I counted."
- **Feeder man.**
  - First: "Chickadees first. Always the chickadees. Then the nuthatch, upside down. Then the squirrel, who was not invited."
  - Answer: "I sit every morning, twenty minutes, before work. Buddhist. Since my thirties. My mother's still getting used to it." "The Buddha's last words, in the old translation: 'Decay is inherent in all component things! Work out your salvation with diligence!'" "Everything comes apart. The feeder, the birds, me. So I fill it now, while it's here. And so am I."
  - After: "Shh. Nuthatch."
- **Retired teacher (Jewish).**
  - First: "Thirty-one years of second grade. Now I tutor reading, two kids a week. Today I sit and watch that man lose his birdseed to a squirrel."
  - Answer: "In the Ethics of the Fathers, Rabbi Tarfon says: the day is short, and the work is great." "And then: it isn't on you to finish the work. But you aren't free to walk away from it, either." "My grandmother said it over the dishes. I say it over spelling words. So: the kids who can't read yet. Somebody will finish after me. That's allowed."
  - After: "Go on. Read something tonight. Out loud, if anybody's listening."
- **Man walking his dog (Methodist; evenings 8:30-11 pm).**
  - First: "She gets one more lap after supper. Every night. Rain, snow, doesn't matter to her. Matters to me some."
  - Answer: "Grew up Methodist. One verse stuck: 'What doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?' Micah." "Took me about forty years to notice it says walk." "So I drive the church van Sundays for folks who can't drive any more. And I walk her. That's most of it."
  - After: "Night, now. Get home safe."
  - Fight: "You say what the man with the dog said: do justly, love mercy, walk humbly. A van on Sundays. One more lap after supper."
- **Father at the playground (Muslim).**
  - First: "She wants to go down the slide 'one more time.' That was six one-more-times ago. I'm not complaining."
  - Answer: "When we lose something, even a small thing, we say: Inna lillahi wa inna ilayhi raji'un. We belong to God, and to Him we return. It's in the Qur'an." "And the Prophet, peace be upon him, said to take hold of five things before five others: your youth before you're old, your health before you're sick, your free time before you're busy, your plenty before you're poor, your life before your death." "So. My life, before my death: this one, on the slide. One more time."
  - After: "Okay, habibti, last one! ...That's what I said last time."

**In the fight, each answer said back:**
- Grandmother: "You say it the way the grandmother did: 'Dust, and then the rising. In between, seven grandkids who need mittens.'"
- Farmer: "You say what the farmer said: 'A time to plant, and a time to pluck up.' The next planting. Supper after."
- Nurse: "You say what the nurse said: life asks you. The people who come, and being one of them." (No quotation marks: a paraphrase, not a quote of a post-1930 text.)
- Teenager: "You say what the teenager said: 'I don't know yet.' And a little brother who thinks you're cool. Enough for this week."
- Walker: "You say what the walker said: 'While it is in thy power, be good.' Lap seven. A neighbor's loose step."
- Teacher: "You say what the teacher said: 'It isn't on you to finish the work. You aren't free to walk away from it, either.' The kids who can't read yet."
- Father: "You say what the father at the playground said: 'Your life, before your death.' One more time down the slide."
- Feeder man: "You say what the man at the feeder said: 'Decay is inherent in all component things.' So you fill it now, while it's here."

**Yard:** "Behind the gate it is a different evening. The sun is stuck halfway down, and has been for a long time." / "The stones are books, standing on end. No titles. No names." / "On every one, an hourglass. Something keeps running past and turning them over." / THE FLEER: "Don't stop! Don't look down! There's still time! There's always more time if you keep moving!" / "It carries mirrors. Your face is in every one, a little younger in each." / THE DOOM: "...Why'd you even come in. Everybody ends up here. Every book closes." / "The two of them are the same size. When one leans in, the other leans back." / Leave it · Stay

**Battle:**
- **Intros:** "THE FLEER runs circles round the stones with an armful of hourglasses, turning each one over as it passes." / "THE DOOM sits on a stone with its hands hanging between its knees, and doesn't look up."
- **Rules:** RULE: "They lean in one at a time. What runs: stop, and look at it. What sits: answer it with a person." / rule line: "LOOK AT WHAT RUNS · ANSWER WHAT SITS".
- **Turn to the stone:** "The runner stops running. The one sitting stands up. They come together at one stone in the middle: a book on end, with nothing written on it." / "From both sides at once, the same question: what are you living for?" / RULE: "Read the stone, not them. Snow on its face: LOOK AT IT. Face clear: answer it." / rule line: "READ THE STONE, NOT THEM" / stone labels: "SNOW ON ITS FACE", "ITS FACE, CLEAR".
- **Loud voices:**
  - Fleer: "RUN! There's still time! There's always more if you keep moving!" / "Build something with your name on it! Something that lasts!" / "Don't look down. Don't look back. Don't look." / "Stay young! Stay new! Turn the glass over!"
  - Doom: "Why bother. Everybody ends up here." / "Every book closes. Yours too." / "Nothing you do is going to last. So sit." / "It's all the same in the end. All of it."
  - At the stone: "Don't look! Just answer! Something big! Quick!" / "Say something they'll carve! Hurry! Don't look first!" / "Look at it. Keep looking. There's nothing else." / "Look. Look longer. Don't say anything."
- **Plain world:**
  - your breath: "You can see your breath. It hangs there, then goes."
  - a crow: "A crow on the gatepost, looking right at you, not in any hurry at all."
  - the snow: "It is coming down straight, slow, the big flakes. You could stop and watch it."
  - your boots: "Your boots are soaked through. You've been standing in the same place a while."
  - from the park: "Somebody rolling down the hill: 'LOOK OUT BELOW!' Then laughing."
  - from the park: "Through the gate somebody calls: 'You okay in there? Holler if you want company.'"
  - your pocket: "Your phone buzzes. Somebody is thinking about you."
  - from the park: "Somebody is calling a kid in for supper, the way people do when supper is ready."
  - your pocket: "Your phone, buzzing again. Somebody who knows your number."
  - from the park: "A kid on the swings: 'Watch me! Are you watching? Watch!'"
- **Outcomes:**
  - Looking: "You stop. You look at it straight. A stone, snow on it, evening. The runner stumbles." / "You look and look. The sitting one looks back. Looking alone isn't an answer, not to this one." / "You brush the snow off its face and look. Nothing written there. Not yet." / "You look at the blank stone until it is all there is. The sitting one nods: see?"
  - Answering: "The sitting one lifts its head." / "The stone stays blank. That's all right. It isn't yours yet." / "The runner snatches your answer, carves it on a monument and runs off with it. One more thing that has to last." / "You answer without looking, too fast, like a line from a speech. The runner catches it and carves it."
  - CALL SOMEBODY: "You call your friend. 'Hey. What's up?' 'Nothing. Just wanted to hear somebody.' 'Okay. I'm here. Want to come over?'" / "You call the neighbor lady who always waves. 'Well, hi there! You need anything?' 'No. Just saying hi.' 'Then hi back. Come by Saturday, I'm baking.'" / "You call your aunt. She picks up on the second ring. 'There you are. Talk to me, kiddo. I've got all night.'" / "You call your cousin. 'You okay?' 'Sort of.' 'Sort of is fine. Stay on the line a while.'" / "You call your old coach. 'Hey, you. Rough day? …Yeah. Those happen. Walk me through it.'"
  - STRIKE: "You smash an hourglass. Sand everywhere. The runner whoops and turns over another: MORE TIME!" / "You swing at the sitting one. The runner cheers: 'Yes! Hit it! Hit everything! Then run!' and runs faster." / "You hit the stone. Your hand hurts. The runner laughs and carves the dent into a monument."
  - Obeying the voices: "You run with it. The stones go by and by. The sun doesn't move at all." / "You stop bothering. Everything gets heavier, you too."
  - Growth: "Nobody stopped it. It turns over every glass in the yard." / "Nobody answered it. It sinks a little deeper into its stone."
- **Foe moves:** MORE TIME: "It shoves an hourglass into your hands. 'Don't let it run out!' It runs out." / THE MIRROR: "It holds up a mirror: you, a little younger. 'Stay like this!' You can't. It hurts to try." / WHY BOTHER: "It says it again, quietly. The words weigh more than words should." / THE WEIGHT: "It doesn't move. Somehow all of you feel heavier."
- **Bestiary notes:** "Not a monster: the wish to be here, running so hard it never is." / "Under the noise, very quietly: 'If I stop, I end.'" / "Not a monster: knowing it ends, with nobody to tell." / "Under the noise, very quietly: 'Is anybody coming?'"

**Ending, card, park:**
- **The yard settles:** "The runner stops. It has been running so long it doesn't know how to stand still. It sets the hourglasses down in the snow one by one, on their sides." / FLEER "If I stop, I end." / "The sitting one stands up." / DOOM "You do. So do I. So does everybody." / "The one who ran sits down on a book. The one who sat holds out a hand to it, and stays." / "The stuck sun finishes going down, the way it is supposed to: once." / "The stones were books standing on end. They close, one after another, the way a book closes when somebody has finished it." / "The two of them go out through the gate ahead of you, side by side. In the park they are two long shadows, and then not even that." / "Where the tallest monument stood, something is left on the snow: a card, written in a tall slanting hand."
- **The card:** Leave it · Read it / the card text (above) / "You put it in your pocket. Somebody ought to see this."
- **Park after a win:** "Out through the gate. City Park, and the same sky as everywhere else." / "North across East 8th Avenue, past the trees, the old cemetery lies quiet under the snow. Somebody's footprints go out to it across the snow, and come back." (out of season: "…lies quiet. A robin on the lawn is minding its own business.") / "Somewhere in the park somebody is calling a kid home." / "Then your phone buzzes. A friend: 'Where'd you go? We're all at the hill.'" / "You write back: 'On my way.'"
- **Park after a loss:** "You come to sitting on a bench in the park, snow/grass on your knees. Somebody's dog is sniffing your boot. Nothing is lost." / "The gate is still standing there. It can wait."
- **Park after leaving:** "You turn round and walk back out through the gate. Nobody stops you." / "The park. Somebody on the swings is yelling about how high they are. Your phone buzzes. A friend: 'You coming or what?'"
- **Tester:** "(Test) The gate in the park, by flag. Who goes through? Nothing is saved, and everything is put back after."

## Questions for Christian
1. **The pair's names and looks.** Do you want THE FLEER (hourglass body, mirror face, laurel) and THE DOOM (hooded, sitting on a book)?
2. **The place.** Is a gate in City Park East, with the old cemetery in sight across 8th, the right distance from a real cemetery? Or would you rather it stand somewhere with no cemetery near?
3. **988 in the nurse's mouth.** Keep it, keep only "tell somebody", or move it?
4. **The eight answers.** Are these the right voices? The Jewish and Muslim answers were added after judging, paraphrased from Pirkei Avot, the Qur'an and a hadith; please check their wording with people of each tradition. Ojibwe and Menominee answers are still left out rather than written thinly. Should the grandmother's resurrection line be stronger or softer?
5. **"WHY BOTHER"** sits near Nike's 2025 "Why Do It?" tagline (a brand line, not a campaign). Keep or change?
6. **The card** is unnumbered and has no teaser (council). Should it join the numbered series later?
7. **The callbacks.** The friend's text in the park and the long shadows sit near the round-13/14 footprint endings. Keep them, or make them fresh?
8. **The people's hours.** Should they keep to daylight (7:30 am to 8:30 pm), or always be there?

## Art waiting (for a run with ChatGPT; through the agreed chat only, artcheck after)
1. **THE FLEER, foe still.** 1994 Super Nintendo JRPG battle monster, FF6-style painted still, 100x120 px, flat magenta background. A lean running figure mid-stride, facing left. Its body is a tall hourglass in a gold frame with the top bulb nearly empty and sand falling. Its head is an oval hand mirror reflecting a young face, ringed with a gold laurel. One arm is flung forward holding a hand mirror, the other back clutching a small hourglass. Violet speed lines trail behind. Crisp 1 px #1a1410 outline, no anti-aliasing, 3 flat tones per material, light from the upper left. Never: letters, logos, real people, copyrighted characters.
2. **THE DOOM, foe still.** Same rules, 100x110. A heavy hooded figure in a grey-blue cloak, seated on a tall closed brown book standing on end (page edges showing), head bowed so only the hood top and a dark opening show, forearms on knees and hands hanging. Snow is settled on the hood and shoulders. Calm and heavy, never frightening or gory.
3. **The ending poses**, same rules: the Fleer sitting on a book with an hourglass on its side in its lap, and the Doom standing upright with its hood raised and its book beside it.
4. **The yard backdrop,** 384x196: a dusk in five flat bands (violet to orange) with a half sun stuck on the horizon, and violet-grey snow. Rows of closed books standing on end as gravestones, no titles, a tiny brass hourglass on each, small mirrors leaning on a few. A tall plain obelisk with no inscription. Storied-to-archetypal drift: beautiful and wrong.
5. **The gate prop,** 64x80: a wrought-iron cemetery gate between two stone posts, arched top with no words, standing alone with no fence. Through the bars is a different evening (dusk sky, half sun, tiny book-stones).
6. **The park handed back,** 384x288, stage 1, true to life: looking north from a snowy park path across a residential avenue, past bare trees, to a small-town cemetery with plain unmarked stones under snow. Footprints go out across the snow and back, under a soft overcast winter day. No signs, no names, no businesses.

## Testing
- **Desktop 1280x800 and phone 390x844** (is_mobile, has_touch, real taps for the fight): the world, all nine people (the dog walker in the evening), the gate, the yard, both movements, the ending, the card, the park, Leave it/LEAVE/B exits, the title door, Explore Town, and the PLACES ride to City Park East (lands at 1036, 1110). Zero page errors and zero console errors.
- **Without the flag:** no title line, no API, no extensions registered.
- **Saves:** a save made without the flag CONTINUEs under it, and the save's text is identical after the draft runs.
- **Screenshots:** `unwritten/assets/drafts/r15-story-light/before-after/` (before-park and after-park-gate are the same cell without and with the flag; then people, yard, both battle movements, ending, card, park handed back, the gate open after; 1280 and 390).
- **Scripts:** in the round scratchpad, `story-a/`: `sim.py`, `play2.py`, `tapfight.py`, `check.py`, `edge.py`, `shots.py`.
