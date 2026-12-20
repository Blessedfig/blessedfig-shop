# r18-story-b: "The Do-Over" (round 18, Stories)

Flag: `/unwritten/?draft=r18-story-b`. A servant of Daimon: the reload. Every run on the sled hill can be taken back before it finishes, so no choice ever has to stay made (the puer aeternus, the eternal youth who never commits; the medium is the game's own: save points, undo, rewind). Drift stage 2 (uncanny). The trick is shown on the hill, never used on the player: the game's save is never read for it or written, and the player's own run is the one track on the hill that nothing reels back.

**Every line of story, NPC, voice and battle text is a stand-in for Christian to rewrite.** Dialog lines carry "(Stand-in.)", which the game strips in view. Battle lines sit under `/* STAND-IN */` comments in `r18-story-b.js`; every line is listed at the end of this file. THE DO-OVER is a working title. Daimon is never named. Nobody is named.

## After the council (round 18)
- **No sermon.** Only two people speak a teaching now: the Jewish father (Maimonides, which is also THE SHOUT's truth) and the Muslim mother (Sahih Muslim 2664, ending at "Qadarallah. Go again."). The rest act:
  - the farmer pulls the sled up by the rope without looking back (on Sundays, "Church at eight, hill at ten. Same as my dad did with me."; Luke 9:62 cut);
  - the grandmother pushes ("Nani is the one who pushes."; the Gita cut);
  - the woman with the saucer goes down once (her confession is only "this afternoon"; the paraphrase is cut);
  - the mother calls "Last run!" and hums a hymn from church about mornings (Lamentations cut; "That's the problem." cut);
  - the mother with the laughing boy's after-line is now "Up he goes."
- **The House has a new act.** It is a father with a mended sled, no longer timing or logging (that repeated r13-world-inner's stopwatch): "She cracked this sled last week. We riveted a patch on it Tuesday night." He checks the patch and the knot, checks again, and lets her take it.
- **The run counts.** "For real this time" is gone. The brother's line from the snow is now "It counted… All of it. I'm in front next." and the boy says "That one counted. He says so."
- **No relay.** "Okay if I tell him?" is retired. On a third talk with the boy at the top (while his brother is at the bottom), you can choose **Stand next to him**. You say nothing. His brother yells up the hill at the light, at nobody, and the boy hears it himself and looks down for the first time. If you stood there, his brother rides in front in the ending.
- **The sky follows the hour** in the run scene, the file view and the battle. It is night when `dark()`, a pale winter day when it's light, and the pole's lamp is lit only during the lights' hours. The backdrop canvas is keyed by dark/lit, so a new one is painted when the hour turns.
- **The file window in battle** sits above the light at the top right (y 8), clear of the boy's face, and is still hidden while a message shows.
- **"No tracks at all"** is said only before you've been down yourself. After that it says "The snow under it has no tracks in it, except yours."
- **Every pop in this fight is a word.** The player's hurts read COLD, the light's gains AGAIN, and warmings WARMER. No numbers, phone included (checked: pops seen in a full STRIKE fight were only AGAIN and COLD).

## After the judging (round 18 fixes and the fold-in)
- **The file window in battle** is drawn only while no message box shows, and below it (y 46), at both sizes.
- **The boy at the top keeps the sledding hours only:** from 9 on days off, from 3:15 on school days, and never after the lights go off at 8:30. At night the light turns at the top with nobody in it (a dog walker passes till 10).
- **The girl in purple** now rides higher on the steep side (from 680, 817 to about 676, 818), clear of the spruces at its foot. Her run and its reel-back are in view at the 1280x800 landing. A held run now rests only while you stand right beside its rider, so the boy at the top loops in view too.
- **The light no longer names the medium or looks like a famous save crystal.** The line is now "a blue light turns, slow, like a lamp somebody left on with nobody holding it." It is drawn as a round, stepped glow with two short beams that sweep round as it turns, in town and in battle.
- **Idle kids no longer stand on their sleds.** The sled lies on the snow beside them, with the rope in a hand; this includes the held riders while they wait at the top.
- **PUSH OFF only** now wins 1/20 with two (it was 4/20). "After" moments come up a little more often (62%), and so does the crooked half of the last movement (60%). Reading is unchanged at 20/20.
- **Folded in from the rival: a woman by the railing** (678, 813; from 10 on days off, 3:30 on school days, till 6). "I dug two of these post holes. October, 2018. With the Rotary crew. By hand." / "We picked rocks out of this hill all morning first. Buckets of them. Then the holes. Then the railings." / She takes hold of the post and shakes it, hard. It doesn't move.
  - Hearing her second talk is a **second true thing for THE JUMP**: "The posts somebody dug by hand". Either it or the dirt answers the file, in town and in the fight. Nobody is named.
  - Source: Antigo Daily Journal, Oct 6, 2018, on the Rotary rebuild of the First Avenue sled hill (rocks picked, post holes dug, railings), as given by the round's rival draft. I did not read it myself. The county's own Oct 8, 2018 article confirms the rock-picking, the post holes and the railings. Her two holes are invented.

## How to reach it
- **PLACES > Railway Activity Park.** Under the flag the ride lands just below the top of the sled hill (683, 818), facing a red sled somebody left. The turning light is up and to the left, the boy at the top beside it, and the girl in purple's run on the steep side is to the left. Without the flag the ride is unchanged (684, 838).
- **The banner.** Checked by replaying the public banner logic without the flag: the public landing (684, 838) shows "Railway Activity Park"; the top of the hill (683, 818 and 681, 817) shows no place name; the hill's east foot (685, 819 and 688, 821) shows "Optimist Skate Park", the skate pad's nearer point. Under the flag, standing on the hill names the park it is in: "Railway Activity Park" (the county news calls it "the Railway Activity Park, off First Avenue"). The banner only reads the save's visited list; it never writes it.
- **On foot:** from the Courthouse, north-west to First Avenue; the hill is the mound in the park behind the skate pad (the game's own lidar hillshade already shows it).
- **A cue from the main walk (flag only, 9 am to 8:45 pm):** a girl dragging a red sled home stands on the Fifth Avenue walk two cells west of the Fig Tree's door (746, 955): "I was at the sled hill off First Avenue… People go down and then they're back at the top. Like, without walking."
- **The three true things (all at the hill):**
  - **Your own run:** the red sled at the top (683, 817). Choose the gentle side or the steep side. You wipe out, either way. The track stays.
  - **The dirt:** the worn patch where everybody climbs the steep side (677, 816). Kick it.
  - **Turning:** the father with his daughter (677, 815), second talk. Saturdays he comes after Shabbat is out (5:30 pm on); other days from 10 (days off) or 3:30 (school days) to 8:30.
- **Standing with him:** talk to the boy at the top (682, 816) a third time while his little brother is at the bottom (689, 819), and choose "Stand next to him". You say nothing; his brother's yell comes up the hill and he hears it himself.
- **Previews:** `&hour=13&day=sat` (the Saturday crowd), `&hour=19.5&day=sat` (under the lights, the father after Shabbat, the mother calling the last run), `&hour=21` (lights off, the light at the top, a dog walker), `&hour=10&day=tue` (a school morning: nobody on the hill but the light), `&day=sun&hour=15.5` (everyone in daylight, including the farmer and the woman with the saucer). Under the flag a preview `&hour` also sets the sky roughly (dark before 7:30 and after 4:30), unless `&sun=` is given.
- **Testers:** under the flag the title gets **THE DO-OVER**, with Back (first), Alone at level 1, Two at level 1, and My own party (only with a save). Nothing is saved.
- **Without the flag** nothing changes: no draft script, `window.DRAFT_R18_STORY_B` undefined, title NEW GAME, ALMANAC; `gametrace.py` compares **SAME** to the round's baseline.

## What it is
**The wrongness, seen.** It's a busy afternoon on the sled hill, and the snow on it has no tracks. At the top, a little above the snow, a blue light turns slowly, like a lamp somebody left on with nobody holding it. Runs go down the hill. Just before the bottom, each one stops and reels back up to the top, its track un-making behind it. A girl in a purple snowsuit goes down the steep side and never reaches the snowbank. A boy in a green hat goes down the gentle side, his father yells, and the run reels back to before the yell. A boy at the bottom builds a jump that goes flat every time it's nearly right. A seventeen-year-old at the top pushes off, gets a third of the way, and is back at the top. "I've been up here since lunch. I haven't gone once. I've gone like a hundred times."

**The relief before the harm (rule 5) is theirs:** "Now it keeps going back, so I don't have to have done it." / "If I never go, it's still the best run anybody ever did. Nobody saw it go wrong."

**The light holds three files** (shown as an old-game save window). "Leave it" comes first in every menu, so mashing A never feeds it.

| File | True thing, in person | True decoy (feeds it) |
|---|---|---|
| THE WIPEOUT (the girl in purple) | Go down the hill yourself, once, and wipe out. Your track stays. | "There's always another run" (the lights stay on till 8:30) |
| THE JUMP (the boy at the bottom) | Kick the worn patch: frozen dirt. Or: the woman by the railing who dug two post holes by hand (folded in). The first winter the hill was only snow and it melted, so they built it again out of dirt ("Three hundred fifty dump-truck loads", if you heard the farmer) | "It was only snow, the first year" |
| THE SHOUT (the father) | The other father's Maimonides: you don't go back to it; you'll be in the same spot some other day, and that one counts | "His boy already forgot" (he did) |

- **A made-up answer** ("Say it didn't count") costs a little: one more run on the hill reels back up, and the fight's foe has 5% more to it (at most three times).
- **The lesser fiction:** Peter Pan's barred window (Barrie, *Peter Pan in Kensington Gardens*, 1906, told in our own words): the boy who flew out to play forever and came home to find the window barred and another boy asleep in his bed. It quiets a file at half strength ("Something in it is still flying"). The truth can still replace it.

**The hill's people (the widest voices; each on an errand, each shown by an act).** Talk twice for the second set. Nothing tracks whom you heard.

| Who | Where | Tradition, in their own words | Shown by |
|---|---|---|---|
| A farmer pulling his granddaughter | 686, 813 (days off, 9 to 4) | Lutheran (Sundays: "Church at eight, hill at ten. Same as my dad did with me.") | pulls her up the path by the rope and doesn't look back ("She'll holler."); tells you the hill was snow, then dirt, 350 loads |
| A father with his daughter | 677, 815 (after Shabbat on Saturday) | Jewish: Maimonides on turning (Hilchot Teshuvah 2:1, paraphrased) | sets her sled at the top of the steep side and says "Lean back" once, quietly, and lets go |
| A mother with a laughing boy | 690, 822 (daytime) | Muslim: "If only" (Sahih Muslim 2664, paraphrased) | tips her boy back onto his sled, brushes off his back: "Qadarallah. Go again." |
| A grandmother at the top | 679, 814 (daytime) | Hindu ("My grandson calls me Nani. Nani is the one who pushes.") | pushes the next sled and is already turning to the one after; doesn't watch where it lands |
| A woman with a saucer | 684, 814 (Saturday 3:45 to 6; other days off 1 to 4) | Catholic (Saturday: "Confession was this afternoon. Then I drove past here and thought, well.") | goes down once on the saucer, spinning, coat buttoned to the chin, and walks back up laughing |
| A father with a mended sled, and his daughter | 692, 821 (afternoons and evenings) | Techno-Puritan (the invented House on Fifth): "She cracked this sled last week. We riveted a patch on it Tuesday night." | checks the patch and the knot, checks again, steps back and lets her take it |
| A mother calling the last run | 691, 824 (5 to 8:30) | Evangelical (hums a hymn from church about mornings) | calls "Last run!" and means it |
| A man walking a dog | 692, 817 (6:30 to 8:30 am, 8:30 to 10 pm) | none | waves up at the boy every night; the dog sits down in the snow until he's done |
| His little brother | 689, 819 | none | waits at the bottom; yells at the light |

The simply good are most of this list. None of them is held by the light, and nobody condescends to them. The pull never speaks through a tradition-tagged figure: only the three held ones and the boy at the top are caught, and they have no tradition named.

## The fight (THE STORY only): a rule you read, then it has only him left
LEAVE is first in every menu and always works ("You step back down the hill. The light doesn't follow."). The cursor opens on LET IT STAND every turn, so its place gives nothing away and mashing A never feeds it. The other rows are shuffled every turn.

- **Movement 1: BEFORE: PUSH OFF · AFTER: LET IT STAND.** The light shows one moment each turn.
  - **Before the push** (a little kid on the gentle side, two friends on one toboggan, a grandma on a saucer, a boy "on two" for a while) takes PUSH OFF: "You say 'three.' He goes."
  - **After it happened** (the three files) takes LET IT STAND, as far as what this save went and got:
    - the truth carries full;
    - the fable carries half;
    - a truth you never got: the line says where it is, and the turn ends kindly. Nothing hurts you and nothing grows: the light waits too. "There's a father who comes with his daughter. Saturdays, after Shabbat is out; other days, afternoons. It'll keep."
  - **REWIND really rewinds:** your last good turn comes undone and the light takes it ("It goes back exactly the way it was. So does everything else."). STRIKE is reeled back before it lands. Both feed it.
- **Movement 2: AT THE TOP: PUSH OFF · CROOKED: LET IT STAND.** It has only him left: "A hundred runs, stacked on top of each other, and not one of them finished." Him at the top takes PUSH OFF ("You don't push him. You stand next to him at the top, and you say, 'Go.'"); him halfway down, turning sideways, takes LET IT STAND ("You don't pull him back. You let it go crooked."). Each right answer lets him say one more thing, ending "…Okay. One. Whatever happens."
- Hit pops are words ("IT STANDS", "AGAIN"), never numbers.
- **EXPLORE TOWN never fights.** "Stay" isn't offered; the last file offers "Stay a while", and the same rule plays in words (a before, an after, then him at the top and crooked). A wrong choice is a kind miss ("The light waits.") and you choose again. `start()` refuses in EXPLORE TOWN.

## Integrated: once, crooked, with someone there to see it
"He pushes off. / It isn't a good run. Halfway down the sled turns, and he goes the rest of the way backwards, yelling. / Nothing reels him back. / At the bottom he hits the snowbank and comes out the other side without the sled. / His brother is already there, snow in his hat, laughing so hard he has to sit down. 'That was the WORST run I ever saw!' / Behind them, one crooked track goes all the way from the top to the snowbank, and stays. / At the top of the hill the blue light turns once more, slower, and settles into the light on the pole, ordinary and yellow. / 'It counted,' says his brother, from the snow. 'All of it. I'm in front next.' / They go up the stairs together, dragging the sled."

If you stood next to him at the top, his brother is in front for the run, and both of them come out of the snowbank. Nothing counts it, and nothing is lost without it. Afterwards the hill keeps everybody's tracks, his crooked one to the snowbank, and yours; the two brothers are at the bottom in line for again; the light is the pole's ordinary lamp. The Do-Over is not destroyed: the wish for a clean start goes back to its own size, the next run, which is "again", not "over".

## Doors
- **World** (`window.DRAFT_R18_STORY_B.world`): the place, the light's cell, the sled and the worn patch, the landing, `lit()` (the hill's lights, dusk to 8:30), `lightsOff: 20.5`, `tracks()` (your runs, his), `solved()`, `onHandBack(f)` (where a fight hands the player back). The World side could hang an evening on the 8:30 lights going off: last run, the car, home.
- **The Kefka figure (unnumbered):** after the solve, "Look closer" at the top of the hill: "A slip of paper in the snow where the light was. Printed on it: CONTINUE? and two empty boxes. Nobody ticked either one. / Under it, in pencil, in a tall slanting hand: 'Fine. Let them keep every one. Somebody will have to keep the books.'" (`daimon.note`, `daimon.onRead(f)`, `series: 'unnumbered'`). It points toward a man who wants the county's books.

## Rules kept
- Never writes the game's save. It blocks `saveGame` while a fight or tester runs; party, bag and levels are put back. Its own state is in localStorage `unwritten-draft-r18-story-b`, tied to `G.started`. Tested: the save is byte-identical after a win, a loss and LEAVE.
- No counts, streaks, totals, ranks or real-clock hooks. The light never waits on the clock; only the people keep hours.
- Code art only, on whole pixels, 1 px #1a1410 ink, flat tones: the turning light (a round stepped glow with two sweeping beams; world, and a battle still 60x76 drawn at 1:1, shown at 2x), the boy's battle figure, the sled, the worn patch, the railings, the pole, the jump, the tracks, the old-game file window. The people are the game's own sheets with coats recoloured in code (no image files). The lamp's pool of light at night is three stepped rings of one warm tone, like the game's own light around the kid.
- Checked against earlier drafts: no shovelling, supper, footprints (the tracks are sled runners), mittens, widower or Aesop. Peter Pan, Maimonides and Sahih Muslim 2664 appear in no earlier draft.
- Nothing romantic near the kid. The oldest teen is a boy of about seventeen with his little brother.

## Sources (told in our own words)
- Antigo Chamber of Commerce, sledding page: the First Avenue sled hill "on 1st Avenue between Edison and Dorr Streets", lit from dusk to 8:30 pm when open. https://www.antigochamber.com/recreation-trails/sledding
- Langlade County news, "Beat winter blues on a slippery slope" (Feb 7, 2015): the hill at the Railway Activity Park off First Avenue; the first hill was built of snow, the dirt came a year or so later; 350 dump-truck loads; a gentle incline on the east side for younger sledders, a steep slope on the west. https://www.langladecounty.org/media-center/langlade-county-news/beat-winter-blues-on-a-slippery-slope-2015-02-07/
- Langlade County news, "For local youth, no more tough sledding" (Oct 8, 2018): the hill in the old Chicago and North Western corridor off First Avenue; railings on the east and west sides along the paths to the top; fencing on the north side. https://www.langladecounty.org/media-center/langlade-county-news/for-local-youth-no-more-tough-sledding-2018-10-08/
- Langlade County news, "Antigo adds more recreational opportunities" (Jan 29, 2020), as cited in r4-world-north.js: the sled hill got a stairway in fall 2019 ("they go up the stairs").
- Where it stands: the 2017 county lidar hillshade already in the game (`js/data/terrain.js`) shows the mound at about (674-692, 812-826), top near (681, 817), north-west of the skate pad.
- Sahih Muslim 2664 (paraphrased); Maimonides, Mishneh Torah, Laws of Repentance 2:1 (paraphrased); J. M. Barrie, *Peter Pan in Kensington Gardens* (1906), the barred window (paraphrased; public domain).
- **Unverified (placed, not surveyed):** the exact runs, the railings' and the light pole's positions, and the number of poles; the snowbank at the bottom; that kids build jumps there. The Catholic woman's confession is "this afternoon", with no parish or time asserted. Shabbat's end on Saturday evening is general practice; no time is stated in the game.

## Questions for Christian
- The Chamber calls it the "First Avenue Rotary Sled Hill". The places and narration say only "the sled hill" and "Railway Activity Park". The one place the club is named is the woman by the railing: "With the Rotary crew". I kept it because it is a real civic act, told kindly, and the club is never more than that. Keep the name in her line, or drop it?
- The banner: under the flag, the hill is named "Railway Activity Park" instead of the skate pad. Should the public game do the same?
- Is a Techno-Puritan father checking a riveted sled patch fair to the House?
- The kind-turn pointers in the fight give hours, e.g. "There's a father who comes with his daughter. Saturdays, after Shabbat is out; other days, afternoons. It'll keep." Are the hour pointers wanted, or should they only say where?

## Testing
- **Desktop 1280x800 and phone 390x844** (is_mobile, has_touch), zero page errors and zero console errors in every run below.
  - The ride and the landing; every person at their hours (`&hour=13&day=sat`, `&day=sun&hour=15.5`, `&hour=19.5&day=sat`, `&hour=21`); the dirt; your own run on each side (the scene, then the track in town); standing with him at the top; all three files answered with truths, decoys and the fable; him; the fight to the end through the menu, the ending with and without standing with him, the slip; LEAVE in battle; losing (STRIKE only); the phone fight by tapping only the plain box (won in 8 taps); the woman by the railing and THE JUMP answered with the posts; the reel-back seen at the landing; the cue by the Fig Tree.
- **EXPLORE TOWN:** a full solve in words with a kind miss, no battle ever (`BT` never set); `start()` returned false with the mode still walk; the light's menu has no Stay.
- **The LV1 table** (`DRAFT_R18_STORY_B._test.simFight(policy, kind, 1, 60000, found, made)`, 20 runs each):

| Policy | Alone, all truths | Alone, none | Two, all truths | Two, none |
|---|---|---|---|---|
| Reading (the right one every turn) | 20/20 | 20/20 | 20/20 | 20/20 |
| Mostly reading (1 wrong in 5) | 20/20 | 9/20 | 20/20 | 20/20 |
| STRIKE only | 0/20 | | 0/20 | |
| REWIND only | 0/20 | | 0/20 | |
| Random | 0/20 | 0/20 | 0/20 | 0/20 |
| Mashing A | 0/20 | | 0/20 | |
| PUSH OFF only | 0/20 | | 0/20 | |
| LET IT STAND only | 0/20 | | 0/20 | |

  Reading after three made-up answers (the cap) still wins 20/20, alone and with two. With no truths, reading still wins because the "before" moments carry it and every untold file is a kind turn; going and getting them makes it shorter (about 2,300 frames against 3,900 alone). Careless play with no truths now loses more often (9/20 alone at one wrong in five).
- **Without the flag:** no draft script, no API, title unchanged; `gametrace.py` on this branch compares SAME to `r18/trace-before.json`.
- **Saves:** a save made unflagged CONTINUEs to the same cell flagged and unflagged (684, 821). The save is byte-identical after LEAVE, a loss and a win. The public drafts (the Depot, the page of blanks) load alongside it.
- **Screenshots** in `unwritten/assets/drafts/r18-story-b/before-after/`: 1 before (desktop, phone), 2 after (desktop, phone), 3 under the lights at 7:30 pm, 4 the fight on a phone, 5 after the solve (everybody's tracks).

## Art waiting (ChatGPT prompts, for when art can be drawn)
1. **The boy at the top, walk sheet.** A 4x4 walk sheet (down, up, left, right; stand, step, step, breath) of a seventeen-year-old boy in a green winter jacket (#1e3a2a, #2e5a3e, #4a7e58), dark jeans, a dark headband over brown hair, a red plastic sled's rope in one hand. Set: the game's townsfolk sheets (1994 SNES, FF6 style). 3 flat tones per material, light from the upper left, 1 px #1a1410 outline, no anti-aliasing, whole pixels, cells the same size as `assets/townfolk/runner_cool.png`, flat magenta background. Never: text, logos, brands, a real person, a phone.
2. **THE DO-OVER, battle still.** 150x196 on flat magenta: a round glow of pale blue light (#3a6ab0, #6a9ade, #bfe0ff), like a lamp with nobody holding it, a little above a stepped ring on snow; two short beams sweep round it; no face, nothing human, no crystal or diamond, nothing like any game's save point; 1 px #1a1410 outline, 3 flat tones, light from the upper left, whole pixels. Never: text, symbols, arrows, logos.
3. **A sled-riding frame set.** A 4-frame strip of a child sitting on a red plastic sled (#8a1e1e, #c03030, #e86050), going down, wobbling, turning sideways, tipping into snow; same grid and rules as the townsfolk child sheet. Never: faces of real people, text.

## All stand-in lines (extracted from r18-story-b.js)
- the sled hill at Railway Activity Park, off First Avenue, Antigo
- A girl dragging a sled home
- FILE: THE WIPEOUT. A girl in a purple snowsuit, the steep side, going fast. At the bottom, the snowbank.
- Every time, just before the snowbank, it stops, and reels back to the top. She never has to have hit it.
- Your own run, still there
- You tell her you went down that hill yourself, and wiped out at the bottom. You show her: your track is still there, crooked, all the way down.
- She looks at it for a long time.
- The light can’t reel that one back. It shows something else.
- There’s always another run
- It’s true. The lights stay on till eight-thirty.
- The light likes that one. Her sled reels back up the hill, smooth as anything.
- You haven’t been down the hill yourself yet. There’s a red sled somebody left at the top.
- FILE: THE JUMP. A boy at the bottom of the steep side, building a snow jump. It’s crooked.
- Every time it’s almost done, it goes flat again, and he starts over.
- The dirt under the hill
- You tell him what’s under the snow: dirt, frozen hard. The first winter this hill was only snow, and it melted. So they built it again out of dirt.
- He kicks the bottom of his crooked jump. It holds.
- The light shows something else.
- The posts somebody dug by hand
- You tell him about the woman by the railing: a whole morning picking rocks out of this hill, then two post holes, by hand. The posts don’t move.
- It was only snow, the first year
- It’s true. The first hill was snow, and it melted in the spring.
- Start over, then. His jump goes flat again.
- Where everybody climbs the steep side, the snow is worn through to something dark. Somebody could kick it. And there’s a woman by the railing who knows those posts.
- FILE: THE SHOUT. A father at the bottom of the gentle side, mid-yell: LEAN LEFT! His boy in the fence.
- It reels back to the top of the run. The boy goes again. The father yells again.
- Not back. The same spot, next time.
- You tell him what the other father said: you don’t get to go back to it. You’ll be in the same spot again some other day, and that’s the one that counts.
- He doesn’t say anything. He walks over to his boy.
- His boy already forgot
- It’s true. His boy said so.
- Then it doesn’t count. The run reels back to the top, and the father yells again.
- Tell the one about the boy who wouldn’t grow up
- You tell the old one about the boy who flew out his window to play forever, and stayed away so long that when he flew home, the window was barred, and another little boy was asleep in his bed.
- The light dims a little. Something in it is still flying.
- Say it didn’t count
- You say it didn’t count. That’s just what the light says.
- One more run on the hill reels back up.
- A boy at the top with a sled
- Hang on. Not that one. Again.
- I’ve been up here since lunch. I haven’t gone once. I’ve gone like a hundred times.
- Every time I push off, I can already see how it goes wrong. So I just… go back.
- It’s easier at night. Nobody’s watching me not go.
- His little brother
- He said he’d take me down the big side. He said that at lunch.
- He keeps almost going. Then he’s back at the top again. I watched him do it like fifty times. It’s kind of cool. It’s kind of not.
- Still waiting.
- A girl in a purple snowsuit
- I almost made it to the bottom. Then I didn’t. Then I’m back at the top. That keeps happening.
- I went into the snowbank face first. Everybody saw.
- Now it keeps going back, so I don’t have to have done it.
- Shh. I’m going again.
- I wiped out again! On purpose this time! Kind of!
- Your track’s still there. Mine’s next to it now.
- A boy building a jump
- Not right yet.
- I’ve built it like twenty times. Every time it’s almost right, it goes flat again.
- Snow’s good for that. You can always start over.
- It’s crooked. I hit it anyway. I went sideways. Did you see?
- A father at the bottom of the gentle side
- I yelled at him. Last run. He went into the fence and I yelled LEAN LEFT so loud the whole hill heard.
- If I could just go back to the top of that run.
- And then it does go back. And I tell myself I won’t yell. And he goes, and I yell.
- Here he comes again.
- We’re going home after this one. Hot dogs. He gets to put the ketchup on mine. That’s the deal.
- His boy, with a snowy hat
- He yelled? I forgot.
- I like the fence. The fence is bouncy.
- Again! Again!
- A father with his daughter
- She wants the steep side. I want the steep side. Her mother wants neither of us on the steep side.
- Shabbat’s out. First run of the week.
- Last time she went down that side, I yelled at her the whole way. Lean back, lean back. She cried at the bottom.
- Maimonides says the real turning isn’t going back. It’s when you’re standing in the same spot again, able to do the same thing, and this time you do it different.
- He sets her sled at the top of the steep side. This time he says “Lean back” once, quietly, and lets go.
- She leaned back. Mostly.
- A farmer pulling his granddaughter
- Church at eight, hill at ten. Same as my dad did with me.
- First winter, this hill was just snow. City pushed it up out of snow. Melted in March.
- So the next year they hauled in dirt. Three hundred fifty dump-truck loads. I read that and drove past twice to look at it.
- He pulls her sled up the path by the rope and doesn’t look back to check she’s still on. “She’ll holler.”
- She hollered. She’s on.
- A mother with a laughing boy
- He steered right into me. Twice. I think on purpose.
- The Prophet, peace be upon him, said: when something happens, don’t say “if only I had done it some other way.” Say: God decreed it, and what He willed, He did. “If only” opens a door you don’t want open.
- She tips her boy back onto his sled, brushes off his back, and points him up the hill. “Qadarallah. Go again.”
- A grandmother at the top
- Next! Who’s next. Sit down, hold on.
- My grandson calls me Nani. Nani is the one who pushes.
- She gives the next sled a push and is already turning for the one after it. She doesn’t watch where it lands.
- A woman with a saucer
- I haven’t been down a hill since nineteen-seventy-something.
- Confession was this afternoon. Then I drove past here and thought, well.
- She sits down on the saucer, coat buttoned to the chin, and goes, spinning the whole way, and walks back up laughing.
- Once was plenty. Maybe twice.
- A father with a mended sled
- We’re with the House on Fifth. She cracked this sled last week. We riveted a patch on it Tuesday night.
- He runs his thumb along the patch, checks the knot on the rope, checks it again. Then he steps back and lets her take it.
- A mother calling the last run
- Lights stay on till eight-thirty. There’s always another run till then.
- She hums a hymn from church under her breath, the one about mornings.
- Last run! she calls up the hill, and when they come down she means it. She opens the car door. Nobody argues. Much.
- Last run means last run.
- A woman by the railing
- I dug two of these post holes. October, 2018. With the Rotary crew. By hand.
- We picked rocks out of this hill all morning first. Buckets of them. Then the holes. Then the railings.
- She takes hold of the post and shakes it, hard. It doesn’t move.
- Still there. Told you.
- The boy who went
- Worst run ever. He keeps saying it. He keeps saying it like it’s a good thing.
- That one counted. He says so. Next one, he’s in front.
- A man walking a dog
- Same loop every night. Up First, round the hill, home.
- There’s a kid up there at the top who never goes down. Every night. I wave. He waves.
- He waves up the hill. The dog sits down in the snow until he’s done.
- Round the hill, home.
- Kid at the top went down last night. Wiped out. I saw it. Best run I ever saw.
- He doesn’t look at you. The light at the top has stopped showing other people. It only shows him now.
- The boy at the top.
- Stand next to him
- You stand next to him at the top of the hill. You don’t say anything. You just stand there.
- From the bottom, his brother yells up the hill, at the light, at nobody: “JUST GO. I don’t care if we wipe out. Wiping out is the BEST part.”
- He looks down the hill at his brother, for the first time. His brother waves both arms.
- He looked down here! Did you see? He looked right at me.
- The worn patch where everybody climbs. Frozen dirt, hard as a sidewalk. Your boot remembers it.
- Where everybody climbs the steep side, the snow is worn through to something dark.
- Where everybody climbs the steep side, the grass is worn through to bare ground.
- The worn patch.
- You kick it. It doesn’t give. 
- Frozen dirt, hard as a sidewalk, with a little gravel in it.
- Packed dirt, with a little gravel in it.
- Under everything, the hill is dirt. It isn’t going anywhere.
- The red plastic sled. Still here. Nobody’s claimed it.
- A red plastic sled somebody left at the top. The rope is frozen stiff.
- Another run?
- The red sled.
- The gentle side
- The steep side
- You sit down. You push off. The steep side drops out from under you.
- Halfway down the sled turns, and you go the rest of the way backwards, yelling.
- At the bottom you hit the snowbank and roll out sideways with snow down your collar.
- You sit down. You push off. The gentle side takes its time.
- The sled drifts left, and left, and you lean right too late.
- You tip over at the bottom, slowly, the way a bike tips over when you forget to put a foot down.
- You look back up the hill. Your track is there: one crooked line from the top to where you are. Nothing reels it back.
- Your track is there beside the first one. Nothing reels it back.
- At the top of the hill, a little above the snow, a blue light turns, slow, like a lamp somebody left on with nobody holding it.
- All around it, runs go down the hill and come back up before they reach the bottom.
- The snow under it has no tracks in it, except yours.
- The snow under it has no tracks in it at all.
- The grass under it isn’t even bent.
- The light. It isn’t holding anybody else’s run any more. Only his.
- The light, turning. It’s holding something different now. It always is, when you look back.
- Look into it
- Let it stand. With what?
- Three hundred fifty dump-truck loads of it.
- Now the light holds only him: the boy at the top, sled pointed down, a hundred runs stacked on top of each other and not one of them finished.
- Not that one! You can always take it back!
- Stay a while
- Him, at the top.
- It flickers. For a second it holds somebody else. 
- Before the push.
- Let it stand
- You let it stand at the top. It stands there. It could stand there all night. The light waits.
- Then something that already happened. 
- You think of the boy and the barred window. It goes a little dim.
- You don’t know everything about that one. You know it happened.
- You push it again. It already happened. The light catches it and reels it back to the top. It waits.
- Then only him again, at the top, sled pointed down.
- He’s halfway down. The sled is turning sideways. The light is already pulling him back.
- You can’t push it again. It already happened. It waits.
- You let him stand. He stands. He could stand there all night. It waits.
- At the top of the hill there’s only the light on the pole, ordinary and yellow.
- At the top of the hill there’s only the pole, and the snow, and everybody’s tracks.
- The top of the hill.
- The sled hill off First Avenue. 
- Tracks all over it now, every which way.
- Grass, flattened every which way.
- At the bottom, two brothers are arguing about who steers next time.
- You’re standing at the foot of the hill, 
- snow down your collar
- grass on your knees
- . Nothing is lost.
- He’s still at the top. It can wait.
- You step back down the hill. The light doesn’t follow. It doesn’t have to. It can always start again.
- First Avenue. A car goes by with a sled sticking out the back window.
- A LITTLE KID
- “If I never go, it’s still the best run anybody ever did. Nobody saw it go wrong.”
- “Last winter I did a run in front of everybody and it was a disaster. I keep thinking, what if I’d done it different.”
- “If I go now, it’s just a run. It’s just the one I did.”
- “…Okay. One. Whatever happens.”
- Read the moment. Before the push: PUSH OFF. After it happened: LET IT STAND. Rewinding only feeds it.
- It has only him left. At the top: PUSH OFF. Halfway down, crooked: LET IT STAND.
- BEFORE: PUSH OFF · AFTER: LET IT STAND
- AT THE TOP: PUSH OFF · CROOKED: LET IT STAND
- The light runs out of other people’s runs. It has only his left.
- A hundred runs, stacked on top of each other, and not one of them finished.
- Wait! Don’t go yet! You can always go later!
- What if it goes wrong? Stay at the top!
- Not yet! Not yet!
- That one went wrong! Take it back!
- Rewind it! Nobody has to know!
- Again! Do it over!
- Not that one! Again!
- Stay up here! It’s still perfect up here!
- It’s going wrong! Pull it back!
- Rewind! Rewind! You can always take it back!
- You give her a push. She screams the whole way down, happily, right into her mom.
- You give it a shove before they finish arguing. Nobody steers. They both blame each other at the bottom.
- You give her a push. She spins the whole way down and gets up laughing.
- You say “three.” He goes.
- You rewind it. It goes back exactly the way it was. So does everything else. The light gets brighter.
- You rewind it. Nothing changes but the light, which turns a little faster.
- You try to push it again. It already happened. The light catches it and reels it back to the top.
- You let it stand at the top. It stands there. It could stand there forever. The light likes that.
- You swing at the light. It reels your swing back before it lands.
- You hit it. The light takes the hit back and hands you the moment before it, smooth and clean.
- You don’t push him. You stand next to him at the top, and you say, “Go.”
- You don’t pull him back. You let it go crooked.
- Nothing on the hill was let stand. The light turns a little brighter.
- FILE: THE WIPEOUT. A girl in purple, face first into the snowbank at the bottom. Everybody saw.
- FILE: THE JUMP. A boy’s crooked snow jump at the bottom of the steep side. Not right yet.
- FILE: THE SHOUT. A father at the bottom, mid-yell. His boy in the fence.
- AT THE TOP: a little kid on the gentle side, sled pointed down. Her mom at the bottom, arms open.
- AT THE TOP: two friends on one toboggan, arguing about who steers.
- AT THE TOP: a grandma on a saucer, coat buttoned to the chin.
- AT THE TOP: a boy on the steep side, counting to three. He’s on two. He’s been on two a while.
- HIM, AT THE TOP. Sled pointed down. Not going.
- HIM, HALFWAY DOWN, turning sideways. The light is already pulling him back up.
- Step back down the hill.
- LET IT STAND
- THE DO-OVER turns, slow and blue, over the top of the hill. Everything it holds can still be taken back.
- A turning blue light a little above the snow. It hums very quietly.
- Under the hum, very faint: a sled going down, and going down, and never reaching the bottom.
- The light lets go of the run.
- It holds up your last turn, smooth and clean, the way it was before you took it. It hurts to look at.
- ANY TIME YOU LIKE
- Every run on the hill reels back to the top at once, all of them waiting, all of them still perfect.
- HIM, AT THE TOP
- HIM, CROOKED
- You tell it the one about the boy who came home to a barred window. It goes a little dim.
- You don’t know enough about this one to let it stand yet. 
-  It’ll keep.
- A slip of paper in the snow where the light was. Printed on it: CONTINUE? and two empty boxes. Nobody ticked either one. Under it, in pencil, in a tall slanting hand: “Fine. Let them keep every one. Somebody will have to keep the books.”
- A slip of paper in the snow where the light was. Printed on it: CONTINUE? and two empty boxes. Nobody ticked either one.
- Under it, in pencil, in a tall slanting hand: “Fine. Let them keep every one. Somebody will have to keep the books.”
- He pushes off.
- It isn’t a good run. Halfway down the sled turns, and he goes the rest of the way backwards, yelling.
- Nothing reels him back.
- At the bottom he hits the snowbank and comes out the other side without the sled.
- His brother is already there, snow in his hat, laughing so hard he has to sit down. “That was the WORST run I ever saw!”
- Behind them, one crooked track goes all the way from the top to the snowbank, and stays.
- At the top of the hill the blue light turns once more, slower, and settles into the light on the pole, ordinary and yellow.
- “It counted,” says his brother, from the snow. “All of it. I’m in front next.”
- They go up the stairs together, dragging the sled.
- His brother is in front. It isn’t a good run. Halfway down the sled turns, and they go the rest of the way backwards, both yelling.
- Nothing reels them back.
- At the bottom they hit the snowbank and come out the other side in two directions, without the sled.
- His brother sits up with snow in his hat, laughing so hard he can’t stand. “That was the WORST run I ever saw!”
- “It counted,” says his brother. “I was there. I’m in front again.”
- The hill off First? It’s normal now. Tracks everywhere. Somebody wiped out SO bad last night.
- I wasn’t there. My cousin was. He says it was the best wipeout ever.
- I was at the sled hill off First Avenue. Past the courthouse, up by the skate park.
- It’s weird today. People go down and then they’re back at the top. Like, without walking.
- There’s a light at the top. Blue. My run went back once. I didn’t even ask it to.
- So I came home.
- Go look if you want. Go down once. Mine stayed, the time I went down on purpose.
- The hill’s light. It stays on till eight-thirty.
- The hill’s light, off for the night.
- The hill’s light. It comes on at dusk.
- Railway Activity Park
- NEW PLACE · a real spot in Antigo
- Alone, level 1
- Two, level 1
- My own party, as it is
