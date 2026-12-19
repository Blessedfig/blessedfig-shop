# r17-story-b: "The life you could have" (round 17, Stories)

Flag: `/unwritten/?draft=r17-story-b`. This is the servant of Daimon from `claude/heart-themes-from-the-store.md`, theme 4: wanting someone else's life. It is the borrowed want (René Girard's mimetic desire), made of curated lives you can't stop comparing your own to. It sits at drift stage 2 to 3, in the Antigo Optimist Skate Park under snow. It is undone with reality: things done or read in person, and your own ordinary things kept.

**Every line of story, NPC, voice and battle text is a stand-in for Christian to rewrite.** Dialog lines carry "(Stand-in.)", which the game strips in view. Battle lines sit under `/* STAND-IN */` comments in `r17-story-b.js` and are listed below. THE LIFE YOU COULD HAVE is a working title. The girl's name ("Josie") is said once, at the end, and is a stand-in. Daimon is never named on screen. No real brand, app, platform or influencer is named or drawn. The frame is "a printed photo" with round corners, nothing more.

## How to reach it
- **PLACES > Optimist Skate Park.** Under the flag, the ride lands at the pad's south end, facing the frame (690, 832). The frame and the summer it spills are in view on arrival on desktop (1280x800) and phone (390x844). Without the flag, the ride is unchanged (683, 838).
  - Under the flag, standing on the pad also shows the place banner "Optimist Skate Park". Without the flag, the bigger Railway Activity Park's name wins on the pad (the studio's e03 note).
- **On foot:** from the Courthouse, go about 50 cells north-west, to First Avenue.
- **Talk to the frame:** step up one cell (690, 831) and face it, then press A.
- **The three true things:**
  - The rail is the snow ridge on the pad's east side (692, 827-830). Face it and press A.
  - The old man with the card stands at (694, 828).
  - The young woman stands on the walk along the library's south side (755, 942). Use PLACES > Antigo Public Library, then step down four cells to the walk and face her.
- **Previews:**
  - `&hour=13&day=sat` shows everyone.
  - `&hour=10&day=tue` shows a school morning: the adults and Josie are there, but not the two younger kids (they come at 3:15 on school days, all day on weekends and Dec 21 to Jan 1).
  - `&hour=21` shows night: Josie, her mother by the fence, and the frame's summer drawn over the night tint.
  - Adults are at the park from 8 to 5. The young woman is at the library from 8 to 5.
- **Testers:** under the flag, the title gets **THE LIFE YOU COULD HAVE**, with Back (first), Alone at level 1, Two at level 1, and My own party (only with a save). Nothing is saved.
- **Without the flag** nothing changes. No draft script loads, `window.DRAFT_R17_STORY_B` is undefined, and the title reads NEW GAME, ALMANAC. `gametrace.py` on this branch without the flag compares **SAME** to the round's baseline.

## After the council (round 17)
- **The club's creed is a truth only.** The decoy for THE TABLE YOU WEREN'T AT is now "They really did have fun". It is true: the ten-year-old's brother went to that party ("He said it was really fun."). The frame feeds on that; the card's last line is no longer shown or used.
- **Nothing that can read as romance near minors.**
  - The boy copies the trick, not her: "Everybody's looking at that trick. So I'm looking at that trick. That's how it works." / "She's been looking at it forever. It must be a really good trick. I don't even skate."
  - Josie's name now comes plainly from the ten-year-old at the gate: "Josie! The rink closes at four!" Her own "I'm Josie, by the way" is cut.
- **A stated meaning cut.** The Bestiary's LISTEN line is now a sound: "a board hitting the concrete, and again, and again."
- **The library epilogue reads.**
  - The young woman stands on the walk along the library's south side (755, 942), off Clermont's roadway, in a red coat.
  - Josie stands beside her (756, 942) in green.
  - A recoloured sheet is now drawn without the game's variant hue-turn. That hue-turn had been turning her green coat brown, and the copying kids' yellow too.
- **Josie looks the same in the fight as in town:** a cream knit beanie and long brown hair (the battle still is redrawn on whole pixels).
- **Small things:**
  - "Said to the frame." (this draft has no glass).
  - The card man is now a different sheet and coat from the old man walking the fence.
  - "Don't tell him." replaces "like a crazy person".
  - The old man walking the fence no longer hangs a mitten. He holds the gate for three kids with a sled and waits till the last one is through ("Doctor says walk. So I walk this fence. Twice around, then home.").
- **Re-tested:**
  - Both sizes, zero errors.
  - EXPLORE TOWN never battles, and `start()` refuses there.
  - An old save continues at the same cell, flagged and unflagged.
  - The save is byte-identical after leave, loss and win.
  - The LV1 table, 20 runs each: reading 20/20 in all four columns; one wrong in five 20/20 in all four. STRIKE-only, mashing A and random lose 0/20, except random with two and all truths, 1/20.
- **For Christian (no change made):**
  - The decoy for THE TRICK is the city's real 2024 parks plan (grand rail, skate bench, pyramid; WXPR). It is true and kindly told, but a real civic plan is used as "a could have". Keep it, or swap in an invented one?
  - Aesop is the lesser fiction for a third draft running. Is a different fable wanted?

## After the judging (round 17 must-fixes, and the fold-in)
- **Desktop battle text fits.**
  - The fight's plain box now uses short lines (`SHORT`). Each is at most four lines at 1280, checked with the game's own `wrap()`, and the box grows to four lines.
  - The row is now **LOOK OUTSIDE**, inside the command panel at 1280x800.
- **Only the jackets are recoloured.** The copying kids keep their hats, hair, faces and legs. In each cell of the sheet, only the band between the shoulders and the hips takes the picture's yellow, so they read as children, not gold statues.
- **The creed card is the old man's father's.**
  - "Optimist. That's the name on this park. My dad used to say it like a joke. Then he'd go out and do the thing anyway." / "This was his. He carried it in his wallet longer than I've been alive. Now I carry it." / "…Dad could do most of it. Some of it I can do."
  - Nothing asserts a real club's practice.
- **EXPLORE TOWN plays the THEIRS/YOURS rule in words** before "Stand next to her", still with no battle ever.
  - Her picture offers "Stay a while". Then it shows somebody else's picture (Look outside it / Keep it), then one of yours (Keep it / Look outside it).
  - A wrong choice is a kind miss and you choose again. Then come "Stand next to her" and the empty frame.
- **A cue from the main walk, under the flag only.** A kid with a skateboard stands on the Fifth Avenue sidewalk two cells west of the Fig Tree's door (746, 955), in view from the door in the daytime:
  - "Everybody's at the skate park on First, staring at some picture somebody stood up in the snow. Like, a big one." / "It's past the courthouse. Up toward First."
  - Again: "I looked at it for a while. Then my stomach felt weird, so I came here. It's warmer here." / "Go look if you want. Then come back. It's warmer here."
  - After the solve: "It's just a frame now. Empty. You can see right through it." / "Josie said I can have her old pads. They smell like feet."
- **Folded in from the rival: CARRY IT** (said to the glass, meant for the other; carried one step, with consent).
  - The third time you talk to Josie, she says it to the frame, not to you: "My mom stands by that fence every night till I come. I know she's there. I just can't look at her looking at me."
  - Choose **Okay if I tell her?** first, and she answers: "…Tell her I know she's there. Don't tell her the other part."
  - Her mother waits by the fence from 4:30 pm until morning (`&hour=16.75`). Tell her, and you say only the part you were allowed: "She knows you're there." / "Okay." / "She puts the car keys in her pocket."
  - If you carried it, the ending gains one line: "At the gate her mother is waiting, keys in her pocket. Josie stops beside her a second. Neither of them says anything. Then she runs to catch up."
  - Nothing counts it, and nothing is lost without it.

## Answers to last round's coaching and today's panel
- **EXPLORE TOWN never starts a battle** (today's bug in the public page of blanks).
  - In EXPLORE TOWN the frame's menu has no Stay. The last picture offers "Stand next to her", and the rule is played in words: what's outside her picture, and then keep the empty frame empty.
  - A wrong choice is only a kind miss ("The picture waits"), and you choose again.
  - `enterFight` refuses to run when `isRPG()` is false, and `start()` returns false in EXPLORE TOWN.
  - Tested: a full EXPLORE TOWN solve ends with no `BT` ever created. `start()` returned false with mode still walk.
- **GO READ IT is a real walk, not narrated.** In the fight, LOOK OUTSIDE on someone else's picture works fully only if this save went and got that truth.
  - If it didn't, the line says where the truth is and the turn ends kindly. Nothing hurts you and nothing grows: the frame waits too. For example: "You don't know what happened before this one. She's home for the holidays. Somebody said she's waiting by the library door on Clermont. It'll keep."
  - Each truth needs your own act: you brush the snow off the rail, ask her in person at the library, or read the card he holds out.
- **Show, don't gloss.** Nobody explains anyone. Each tradition's line is followed by an act, and nobody points at it:
  - she stands with her arms out, not touching;
  - he holds the gate till the last kid with a sled is through;
  - she gives the whole peel to the little boy;
  - he slides forward on the toboggan;
  - he tightens the nut;
  - she asks how his day was.

  The ending never says what happened. The coat line was cut; the drawing turns green on its own.
- **Checked against earlier drafts:**
  - No bird is named anywhere. No cardinal, chickadee, waxwing, creeper or crow is used. The park's own ambient birds come from the game.
  - No supper, shovelling, soup, hotdish, thermos, cocoa, rosary or mittens-for-grandkids errand is used. No mitten either (cut after the council).
  - No "ride" call at the end. Len's "You want that ride or not?" is not echoed. She says her own name and "Wait up."
  - No numbered Kefka note.
  - None of these sources were used by r16: Dhammapada 186, Avot 4:1, Ecclesiastes 1:8, Matthew 6:21 and Thoreau. The new sources are Exodus 20:17, the Gita 3.35, Philippians 4:11, Augustine's pears, Luther's catechism meanings for the ninth and tenth commandments, Sahih Muslim on looking at those below you, and the 1912 Optimist Creed.
- **Built on the box that stays empty, kept, not filled.**
  - The last picture is nothing. The right act is KEEP IT, empty. Filling it ("Put something in it", COPY IT) feeds it.
  - At the end she stands the frame in the snow, empty, and leaves it there.
  - Afterwards it stands on the ramp as an empty frame. It is drawn as four bars, so the real park shows through it, and the snow falls through it.
  - Nobody hangs a picture in it.

## What it is
**The wrongness, seen.** The skate pad is snowed in. Its ramps are humps, its box a mound and its rail a ruler-straight ridge. On the mound a picture frame stands taller than you: a white border and round corners like a printed photo. Inside it is always summer: the top of a trick, never the climb or the landing. Dry concrete in gold light spills from its foot onto the snow. At night the summer in it doesn't take the night tint.

Three kids stand in a chain:
- a girl of fifteen stares up at it;
- a boy of thirteen stares at her ("Look at how she's looking at it. I want to look at something like that.");
- a girl of ten stares at him ("My brother says I copy everything. I don't copy everything." / "…I copy some things.").

The ones who are copying wear the jacket's yellow. Each is drawn from the game's own winter sheets, recoloured in code. Each true thing you bring frees one, back to their own colours and their own things. The ten-year-old goes off to climb the snowbank "like a crab", copying the eight-year-old who did it first.

**The relief before the harm (rule 5) is hers.** It comes out only in the last movement:
- "When I'm looking at it, I'm not here. Here's just me. Same park. Same me."
- "She did it first, and everybody watched. Nobody's ever going to watch me do anything."
- "I kept thinking if I looked at it long enough, I'd turn into it."

**The frame shows three lives that are someone else's best second.** Look at it, then answer what's outside it. "Leave it" is always first, so mashing A never feeds it.

| Picture | True thing, in person | True decoy (feeds it) |
|---|---|---|
| THE TRICK: a long new rail, a yellow jacket at the top | Brush the snow off the real rail yourself: worn paint, two dents, October's wax | The city's planned grand rail, skate bench and pyramid. True, but a "could have": "The rail in the picture gets longer." |
| THE ONE WHO DID IT FIRST: an older girl, arms up, three summers ago | Ask her, by the library: "Forty tries. I broke my wrist on try twelve… That's the one where I'm not on the ground." | "Did you land it?" "Yeah. I landed it. Eventually." True, but it's the picture's own story |
| THE TABLE YOU WEREN'T AT: a birthday, every chair full | Read his father's card: "To be just as enthusiastic about the success of others as you are about your own." (Larson, 1912) | "They really did have fun" (the ten-year-old's brother was there). True, but it's the picture's own story |

- **A made-up answer** ("Say it's fake") costs a little. One more kid turns to look, and the fight's foe has 5% more to it (at most three times).
- **The lesser fiction:** Aesop's dog with the bone, who sees a bigger bone in the water. It quiets a picture at half strength: "The picture goes a little dim. Something in it is still shining." In the fight it carries half as far as the truth. The truth can still replace it later.

**The town around her (the widest voices; each on an errand, each shown by an act).** Talk twice for the second set. Nothing tracks whom you heard.

| Who | Where | Tradition, in their own words | Shown by |
|---|---|---|---|
| An old man with his father's card | 694, 828 | Civic: the 1912 Optimist Creed, on his late father's card | holds it out for you to read yourself; "Dad could do most of it. Some of it I can do." |
| A father fixing a skateboard | 694, 834 | Muslim: look at those who have less, not more (Sahih Muslim, paraphrased) | tightens the loose truck: "There. Same board." He also tells you the city's plan (the decoy) |
| A mother at the bottom of a snowbank | 684, 832 | Hindu: the Gita, better your own duty badly than another's well (3.35, paraphrased) | arms out, not touching, while her son crabs up by himself |
| An old man walking the fence | 686, 828 | Catholic: Augustine's pears ("he'd never have done it alone") | holds the gate for three kids with a sled till the last one is through |
| A woman with a bag of clementines | 683, 836 | Lutheran: the commandments with their meanings, from confirmation | peels one in a single spiral and gives the peel to the little boy |
| A man pulling a toboggan | 692, 837 | Jewish: Exodus 20:17 KJV ("nor his ox, nor his ass") | slides forward so two neighbour kids fit |
| A woman waiting for her son | 681, 834 | Evangelical: Philippians 4:11 KJV | prayed for something wise, then asked how his day was |
| A woman with her car keys (night) | 683, 833 | none | stays where her daughter could see her, if she ever looks |
| A young woman with a skateboard | the library's south walk, 755, 942 | none | home for break, her brother's ride |

The simply good are most of this list. None of them is pulled, and nobody condescends to them. The pull never speaks through a tradition-tagged figure.

## The fight (THE STORY only): a rule you read, then it has only her left
LEAVE is first in every menu and always works ("You step back off the ramp. The frame doesn't follow."). The cursor opens on KEEP IT, so it gives nothing away. The menu is shuffled every turn.

**Movement 1: THEIRS: LOOK OUTSIDE · YOURS: KEEP IT.** The foe still is the frame itself, and it changes picture every turn.
- **Someone else's best second** (THE TRICK, THE ONE WHO DID IT FIRST, THE TABLE YOU WEREN'T AT) takes LOOK OUTSIDE. What it does depends on what this save got:
  - the truth carries full, with its own line;
  - the fable carries half;
  - with neither, the kind turn says where to go.
- **Something of your own, greyed over by the frame** (YOUR HANDS, THE KID WATCHING YOU, YOUR BOOTS, THE WAY HOME) takes KEEP IT: "You keep it: your hands, red and stiff and yours. You blow on them. That's a whole thing too."
- The wrong pairing feeds it ("You try to keep it. It isn't yours. It weighs more than your own board." / "You look past your own hands for something better."). So do COPY IT and STRIKE.
- The loud voice (top left) pushes COPY IT: "That could be you! Don't you want it?" / "Ugh. Nobody wants that one."
- The plain box (bottom) says what's in the frame. Hit pops read SEEN and GOLDER, never a number.

**Movement 2: it has only her left.** HER, BETTER (yellow jacket, mid-air, everybody watching) takes LOOK OUTSIDE. NOTHING (an empty frame, the park through it) takes KEEP IT, empty. Each right answer lets her say the next thing. It ends only when she has said all four: "…It's just the park."

**Integrated, not destroyed.**
- The frame stops changing. She looks through it at the real park.
- She stands it in the snow at the top of the ramp, empty, and the snow falls through it.
- Her coat is drawn green, her own colour.
- From the gate the ten-year-old yells, "Josie! The rink closes at four!" The other two are already halfway out. "Wait up."
- **Elsewhere, later, once:** by the library, the young woman says "She came to the rink. Fell on her butt eleven times. I was so proud of her." Josie, in green: "Twelve." Next time: "We're going back Thursday. She says I can borrow her old pads. They smell like feet." Then they're gone.

**Losing is gentle:** "You're standing at the bottom of the ramp, snow on your sleeves. Nothing is lost." / "She's still looking up at it. It can wait."

**Taps (phone):** tapping the plain box or the frame picks what the picture asks for. Tapping the loud box picks COPY IT. A tap is A (the round-14 pattern).

### Win rates at LV1 (headless, the real battle engine, 20 runs each, timed presses off)
`DRAFT_R17_STORY_B._test.simFight(policy, kind, 1, 80000, found, made)`

| Strategy | Alone, no truths | Two, no truths | Alone, all three truths | Two, all three truths |
|---|---|---|---|---|
| Reading (the right one every turn) | 20/20 | 20/20 | 20/20 | 20/20 |
| Mostly reading (1 wrong in 5) | 20/20 | 20/20 | 20/20 | 20/20 |
| STRIKE only | 0/20 | 0/20 | 0/20 | 0/20 |
| COPY IT only | 0/20 | 0/20 | 0/20 | 0/20 |
| Random (never LEAVE) | 0/20 | 0/20 | 0/20 | 0/20 |
| Mashing A (default cursor) | 0/20 | 0/20 | 0/20 | 0/20 |
| KEEP IT only | 0/20 | 0/20 | 0/20 | 0/20 |
| LOOK OUTSIDE only | 0/20 | 0/20 | 2/20 | 4/20 |

- Reading after three made-up answers (5% more each, the cap) still wins 20/20, alone and with two.
- The longest run of turns that change nothing under reading is 0.
- With no truths, reading still wins, through the kind turns. It is slower: about 3,200 frames against 2,300. The truths make it shorter. Nothing counts them.
- A real tap fight on the phone (Playwright touch, 390x844) won in 11 taps, tapping only the plain box.

## The doors (`window.DRAFT_R17_STORY_B`)
- **World:**
  - `world.place`, `world.frame`, `world.rail`, `world.land`, and `world.model` (the library spot);
  - `world.handBack` (690, 832, facing up) and `world.onHandBack(fn)`, called with `{how: 'won' | 'left' | 'lost'}`;
  - `world.emptyFrame()`, true once solved. The empty frame on the ramp is a door a World draft can use: look through it and there is only the park.
- **Daimon:** `daimon.note` and `daimon.onRead(fn)`.
  - The back of the empty frame reads: "On the back: a hanging wire, and a rectangle drawn in pencil, measured out a little bigger than this one."
  - It is unnumbered, with no teaser. Next time the life will be a little bigger.
- `start({party, lv})` refuses in EXPLORE TOWN. `state()` and `_test` are also exported.

## Rules kept
- **Saves:**
  - `saveGame` is held while it runs, and party and bag are put back.
  - Draft state lives in `localStorage['unwritten-draft-r17-story-b']`, tied to `G.started`.
  - A save made without the flag (at the library, 752, 938) CONTINUEs under the flag at the same cell, and still CONTINUEs without it afterwards.
  - The save's text is byte-identical after a LEAVE, after a loss and after a win.
- **Coexistence:** the two public drafts (the Depot and the page of blanks) load alongside it with zero errors. Its hooks act only near the skate park and the library's west door.
- **Addiction research:**
  - rule 5: relief before harm (hers);
  - rule 6: freeing her gives her back the other two and the rink;
  - rule 7: she turns up once elsewhere, changed;
  - rule 9: the foe is the pull (a frame), never a person;
  - rule 10: no lecture;
  - rule 14: the comparison is shown, never used on the player. Nothing is counted or ranked, and there are no likes or followers.
- **Kids:** nothing romantic anywhere. The teen's model is an older girl she skates after. The boy watches the girl watching. The ten-year-old copies her brother. Kids talk like kids. A parent is present at every hour the kids are (the night mother). Nobody is out alone after dark without one.
- **Art:**
  - No image file was added (only before/after screenshots).
  - The frame still (9 pictures), the girl (3 poses) and the battle backdrop are drawn at 1:1 on whole pixels with 1 px #1a1410 ink and flat tones, and shown at exactly 2x.
  - The world frame, snow humps and rail are whole-pixel fills. The only alpha is the game's own standard dark patch on the ground under figures, the same as every draft.
  - The townsfolk are the game's own sheets, some recoloured in code. Colours are mapped to flat tones by brightness; ink, skin, hair and whites are left alone.
- **Drift:** stage 2 (one wrong thing in a real place) leaning to 3 (people turning into one look). It never runs on the real clock. Josie is there at every hour, so the frame can be undone at any hour. The truths need daytime people, and the fable, the kind turns and the KEEP IT answers work at any hour.

## Sources
- The place:
  - the Antigo Chamber's skating page: "Antigo Optimist Skate Park, 1011 First Ave… ramps, rails, and boxes… open seasonally, 8:00 am to dusk";
  - the game's own OSM pad (`js/data/sports.js`), 33 x 26 m.
- The city's plan (the decoy): WXPR, Hannah Davis-Reid, Feb 16, 2024, "Antigo parks projects approved for 2024":
  - the skate park's infrastructure is "over 20 years old";
  - a public survey at Monday's council meeting got "113 votes out of 172 in support of their grand rail, skate bench, and pyramid plan";
  - the department plans to replace "1 to 3 features… over the next 3 to 5 years".

  No official or the mayor is quoted or portrayed.
- The rink the kids walk to: the Chamber lists the Peaceful Valley outdoor rinks (flooded in winter).
- The Optimist Creed, Christian D. Larson, 1912 (adopted by Optimist International 1922; public domain). The two lines are checked against a club's posted copy.
- Exodus 20:17 and Philippians 4:11, KJV.
- Bhagavad Gita 3.35, paraphrased.
- Sahih Muslim 2963 ("look at those below you…"), paraphrased.
- Augustine, *Confessions* II (the pears: "alone I would not have done it"), paraphrased.
- Luther's Small Catechism, ninth and tenth commandments, paraphrased.
- Aesop, "The Dog and Its Reflection" (Perry 133), retold.
- Girard's mimetic desire is the design idea only. It is never quoted or named on screen.

**Unverified, flag for Christian:**
- Whether the Optimist Club built or funds the park. Only the name is sourced. The old man says only "That's the name on this park", and the card is his late father's keepsake, so it asserts no club practice.
- The rail's paint colour and its dents are invented detail.
- Whether the skate park's real ground looks as drawn under snow.
- The young woman, her brother and the library wait are invented.

## Every stand-in line
**The frame (world):**
- "On top of the snowed-in ramp, a picture frame stands up, taller than you, with a white border and round corners like a printed photo." / "Inside it, it's summer." / "The snow comes down all around it. None of it lands inside." (out of season: "The light inside it is a different afternoon from this one.")
- Again: "The frame. It's showing something else now. It always is, when you look back." After the three: "The frame. It isn't showing other people any more. It's showing her."
- Menus: "The frame." Leave it · Look at it · Stay (THE STORY only). "What's outside it?" Leave it · (truths, decoys, the fable, Say it's fake, shuffled).
- The pictures, truths, decoys, the "where" lines, the fable and the fake: all in `PICS`, `FABLE` and `FAKE`, verbatim.
- Her, better: "Now the frame shows her. Not her: her, better. The yellow jacket, mid-air, everybody watching." / "She stands in front of it, looking up at herself." / THE LIFE YOU COULD HAVE: "That's you! That could really be you! Don't look away!"
- In words (EXPLORE TOWN):
  - "You stand next to her and look up at it too."
  - "What's outside that one?" Look past it, at her ("You look past the picture, at her: here, red-nosed, snow on her hat, holding the board.") · Keep it for her ("You can't keep that for her. It isn't even her. The picture waits.")
  - "The frame goes empty. Through it there's only the park." Keep it empty ("You leave it empty. Nobody puts anything in it.") · Put something in it ("Whatever you think of, it takes, and it's a picture again. You take it back out.")
- The empty frame: "The empty frame, standing in the snow where she set it. The snow falls straight through it." Leave it · Look at the back (the Daimon card above).

**The rail:** "A long ridge of snow along the side of the park, straight as a ruler. Something is under it." Brush the snow off: "You brush the snow off with your sleeve, a whole arm's length at a time." / "Under it, the old rail. Paint worn down to bare metal where it gets ridden. Two dents. Somebody's wax from October, still on the edge." / "It's cold enough to sting through your sleeve." After: "The old rail. Worn paint, two dents, last fall's wax. Your sleeve is still wet from it."

**People:** as in the `P` table in the source, verbatim (first / second / after / free / solved). The card reading: "PROMISE YOURSELF, it says along the top…", the two creed lines, and "A man named Larson wrote that in 1912. Dad could do most of it. Some of it I can do."

**The young woman:**
- "Home for break. My brother's in there renewing books he hasn't read. I'm the ride."
- "Somebody told me there's a picture of me going around…"
- Before: three lines.
- Land: "Yeah. I landed it. Eventually." / "She shrugs. That's all she says about it."
- After, with Josie: three lines, then one.

**Josie:** "Hold on. She's about to land it." / "Have you ever seen a park like that? Dry. In July. That's what a park is supposed to look like." / night: "It's better at night. It's still summer in there." Her four beats are in `BEATS`.

**Battle** (all in `TX`, `MINE`, `PICS`, `FOES`, `FSKILLS`, verbatim):
- the intro;
- the two rules and their rule lines;
- the turn ("The frame runs out of other people's lives. It has only her left.");
- the loud voices;
- the misses;
- the kind turns;
- the four YOURS lines;
- COMPARE ("It holds the picture up beside you. The picture is warmer. It hurts to stand next to.");
- EVERYBODY ELSE;
- the Bestiary notes ("A frame with round corners. It has no back you can see." / "Under the cheering, very quietly: a board hitting the concrete, and again, and again.").

**Ending:** the seven lines in `ENDING`. Street: won / left / lost, in `streetWords`.

**Tester:** "(Test) The life you could have, by flag. Who goes? Nothing is saved, and everything is put back after."

**After the must-fixes:**
- The cue kid: lines as above.
- Said to the frame: "She says it to the frame, not to you." / the line above; menu "Said to the frame." Leave it · Okay if I tell her?
- The mother: "That's my daughter. I'm not going to drag her. I'm going to stand here."; menu "Her mother." Leave it · Tell her what she said. Then "You tell her: she knows you're there." / "Her mother doesn't say anything for a while." / "Okay." / "She puts the car keys in her pocket."
- EXPLORE TOWN rule:
  - "It flickers. For a second it shows somebody else's again. …";
  - "Then it shows you something of yours, greyed over. …";
  - the misses: "You try to keep it. It isn't yours. It weighs more than your own board. The picture waits." / "You look past it for something better. The frame fills the gap with gold. It waits.";
  - unfound: "You don't know what's outside that one. You know there is an outside."
- The fight's short plain lines: all in `SHORT`, verbatim.

## Questions for Christian
1. **The place.** The skate park under snow, on First Avenue. Is a fictional frame on the real pad all right? No real business, the city and the Optimists are shown only kindly.
2. **The Optimist Creed** as the third truth (on an invented member's card). Would you rather it were read somewhere in town?
3. **Her name.** "Josie", said once at the end. Keep her unnamed instead?
4. **The flag's ride and banner change** (landing facing the frame, and the pad naming the skate park). Should the banner fix go to the public game through the GIS lane?

## Art waiting (for a run with ChatGPT; agreed chat only, artcheck after)
1. **THE LIFE YOU COULD HAVE, foe still,** 136x140, 1994 SNES FF6-style painted still on flat magenta:
   - a free-standing printed photograph taller than a person, white border with rounded corners, a thicker bottom margin;
   - inside, a sunlit summer skate park in gold light with a figure in a yellow jacket frozen at the top of a trick;
   - a gold glow spilling from its bottom edge onto snow;
   - crisp 1 px #1a1410 outline, 3 flat tones per material, light from the upper left;
   - never: letters, logos, app icons, real people.
2. **The girl, three poses:** looking up (yellow parka), turned to you (yellow), at the end (green parka); a purple knit hat and a skateboard under her arm. Same rules.
3. **The backdrop,** 384x196: a snowed-in skate park, humps where the ramps are, a chain fence and bare trees, a white winter sky, and one trapezoid of dry summer concrete on the snow. Uncanny-to-storied: plain, with one wrong patch.

## Testing
- **Desktop 1280x800 and phone 390x844** (is_mobile, has_touch). Zero page errors and zero console errors in every run below.
  - The ride (landing and view).
  - Every person.
  - The rail.
  - The card.
  - The library.
  - All three pictures answered with their truths.
  - Her picture.
  - The fight to the end through the real UI, the ending, the empty frame and its back, and Josie at the library afterwards.
  - LEAVE in battle.
  - Losing (STRIKE only).
  - Night (`&hour=21`).
  - A phone tap fight.
- **EXPLORE TOWN:**
  - a full solve in words, with no battle ever started (`BT` never set);
  - `start()` refused;
  - the frame's menu has no Stay.
- **Without the flag:** no draft script loaded, no API, title unchanged. `gametrace.py` compares SAME to `r17/trace-before.json`.
- **Saves:** made unflagged; CONTINUEs flagged and unflagged at the same cell. The save is byte-identical after LEAVE, a loss and a win.
- **Screenshots:** `unwritten/assets/drafts/r17-story-b/before-after/`:
  - 1 before, desktop;
  - 2 after, desktop;
  - 3 the fight, phone;
  - 4 the empty frame, after;
  - 5 the cue kid by the Fig Tree's door (re-run after the must-fixes);
  - 6 the library epilogue (after the council).
- **Scripts:** in the round scratchpad, `r17/story-b/`:
  - `t3.py` (walkthrough; `phone`, `explore`);
  - `t4.py` (saves, no flag, night, explore start);
  - `t5.py` (the real-UI fight: leave, lose, win);
  - `t7.py` (the phone tap fight);
  - `sim.py` (the table).
