# r23-story-a: "Last Seen" (round 23, Stories)

Flag: `/unwritten/?draft=r23-story-a`. Heart theme 6 (claude/heart-themes-from-the-store.md): **wishing someone well from a distance**. It is a quiet scene for one of the aware: someone who still hopes a person they parted from is doing all right, and does nothing about it except mean it. Love without being in each other's lives. Daimon's version of this is the pull to keep checking on them, to stay in their life through a screen. The scene shows the other way. Drift stage 2 (uncanny). It happens at one real public place, **the walkway out to Remington Lake, on Christmas Eve only**.

The one who is aware is invented: an old man of about seventy in a canvas chore coat and a blaze-orange knit cap. The person he parted from is his old ice-fishing partner. He is never shown and never named, and nothing about him is specific enough to point at anyone: "He moved south, eleven years back, down by his kids." Neither man is the store, its owner, Christian or anyone in his life. The theme doc gives the theme only. No business is in it, and no medium is the villain: the woman with the dog and her brother trade one picture of the sky every Christmas Eve, and that's a phone used well. The only villain is the pull to keep checking.

**Every line of story, NPC, voice and battle text is a stand-in for Christian to rewrite.** Dialog lines carry "(Stand-in.)", which the game strips in view. Battle lines sit under `/* STAND-IN */` comments in `r23-story-a.js`. Every line is listed at the end of this file. LAST SEEN and THE WINDOW are working titles. Daimon is never named, and nobody is named.

## How to reach it
- **MAP > PLACES > Remington Lake, on Christmas Eve.** Under the flag on Dec 24 the ride lands out on the walkway (485, 754), facing west. **The first frame holds the subject:** the old man at the end of the walkway, the pane of blue light standing on the ice past him, and the people on the shore are all in view at 1280 and at 390 (screenshots `01-land-*`). Without the flag, or on any other day, the ride lands where the game puts it (492, 768) and the lake is the game's own.
  - Talk to him from the walkway, one step behind him (483, 754, facing left). From his second talk on, he offers "Look at it with him", which opens the pane.
  - The pane can also be faced from the shore on either side of the walkway's end (483, 753 or 483, 755, facing left).
  - **Your own looking:** stand anywhere on the walkway, face east (right, toward the road), and press A. He hints at it on the fourth talk: "Moon'll be up behind you, if you want to look. I've been looking the wrong way since I came out."
- **Only on Christmas Eve, and nothing says so.** The scene is simply there on Dec 24 and absent on every other day. There's no countdown, no "come back", and no line anywhere names the date it waits for. The one pointer is a man carrying a pie on Fifth Avenue by the Fig Tree (746, 955), on Christmas Eve only, 9 am to 5 pm: "Out by Remington Lake there's an old fellow stands at the end of the walkway every Christmas Eve…"
- **Previews:** `&date=2026-12-24` sets the day and `&hour=` the hour, for this flag only (`&hour` also sets the sky roughly: day, dusk from 4:06, dark from 5).
  - `&date=2026-12-24&hour=16.25` (the preview hour to use): everyone is out (the old man, the grandpa and his grandson, the woman with the dog, the young man with the guitar case). This is the best one.
  - `&date=2026-12-24&hour=17.3`: dark, the moon is up, and the boy is still looking for his star. The dog walker has gone home.
  - `&date=2026-12-24&hour=15.6`: just after he comes out, still full daylight. Him, the pane, the grandpa and the boy, and the woman with the dog; the young man isn't there yet.
  - `&date=2026-12-24&hour=17.8` or `&hour=9`: he has gone in (or isn't out yet), so there is no pane and nobody at the end of the walkway. The ride still lands on the walkway. At 9 the pie man is on Fifth.
  - `&date=2026-12-25`: Christmas Day. Nothing is there.
- **Testers:** under the flag the title screen gets **LAST SEEN** (any day), with Back (first), Alone at level 1, Two at level 1, and My own party (only with a save). Nothing is saved, everything is put back, and it always returns to the title.
- **Without the flag** nothing changes. `r23-story-a.js` is never requested, `window.DRAFT_R23_STORY_A` is undefined, the title shows NEW GAME and ALMANAC, and the Remington Lake ride lands at (492, 768).

## What it is
**The wrongness, seen at a glance.** Past the end of the walkway, standing up on the ice, is a pane of blue light as tall as a door: a phone screen grown big. On it there's a blurred warm picture (somebody's kitchen, somebody's tree), LAST SEEN under it, and three little dots that keep going and never become anything. It hums the way a phone hums on a table. It came up through the ice that afternoon (he saw it from his kitchen window across the road), and it has his old fishing partner's page on it. Its light is on the old man's face.

**Him: about seventy, one of the aware.** He stands at the end of the walkway, where the planks run out over the ice. He talks without looking round:
1. "Evening." (He has a thermos at his boots, drawn in the snow, and a hand warmer in each mitten.) "Don't mind that. Came up through the ice this afternoon. I saw it from my kitchen window. Says when he was last seen."
2. "We fished this lake through the ice, him and me. Twenty-six winters. Same shanty, same thermos. He moved south, eleven years back, down by his kids. It's a long way south. We didn't part friendly."
3. "Same house. Same number. I never changed it. If he wants me, that door's open. I don't go pushing on his." / "He needed me once, you know. Couldn't back a trailer onto the ice to save his life."
4. "There's an old Greek, a slave, who said there are things within our power, and things beyond it. Him being all right is beyond it. Meaning it is the part I've got."

What they really parted over is only said in the last movement of the fight, by him and out loud (see below).

**The pane holds three offers.** Leave it comes first in every menu.

| Held offer | What it says | The true thing that answers it | True decoy (feeds it) |
|---|---|---|---|
| JUST SEE IF HE'S ALL RIGHT | "Just see if he's all right. That's all. Just see." | The grandpa on star duty, on his second talk: one more plate than there are people, every Christmas Eve, for whoever isn't there; the wafer broken, and a wish said even to the empty chair | "His page is public anyway" (the woman with the dog, third talk) |
| HE MIGHT NEED YOU | "How would you know, unless you look?" | The old man, third talk: same house, same number, eleven years; the door left open, not pushed on | "He needed him once" (his own words) |
| YOU'LL NEVER KNOW | "You'll never know if he's happy. Not unless you look." | **Your own looking:** turn round on the walkway and face east. The same sky (after about 5:15, the moon) is over wherever he is tonight | "It's a long way south" (his own words) |

- **A made-up answer** ("Say he'd never know") or a decoy costs a little. The fight's foe has 5% more to it, up to three times, and one more little blue window lights up out on the ice (also at most three).
- **The lesser fiction:** Andersen's "The Little Match Girl" (1845), told in our own words: she strikes a match, sees a warm room and a table laid through the wall, and the match goes out. It answers an offer at half strength ("Something in it still wants to strike another."). In the fight, a truth you found still counts in full over it.

**The people at the lake.** Each is shown by an act. Talk two or three times for more; nothing tracks whom you heard.

| Who (age) | Cell | Hours (Dec 24) | Shown by |
|---|---|---|---|
| The old man in the orange cap (about 70) | the end of the walkway (482, 754) | 3:30 to 5:45 pm, until it's answered (out at dusk with a thermos and hand warmers, in for the neighbour's supper) | stands with the pane's light on his face; turns round only at the end |
| A grandpa on star duty (elder) | the shore below the walkway (486, 755) | 3:30 to 5:30 | supper waits for the first star; one more plate for whoever isn't there; the wafer and a wish for the empty chair |
| His grandson, looking up (about 9) | beside him (484, 755) | the same | won't stop looking; "Last year my cousin saw it first. She's in Milwaukee this year. So I'm going to see it for both of us." |
| A woman walking her dog (adult) | the shore (488, 756) | 2:30 to 5 | one picture of the lake for her brother in Germany, one of his sky back, every Christmas Eve for twenty years, then the phone goes in her coat; her niece's "may you be well" |
| A young man with a guitar case (20s) | the shore by the path (490, 755) | 3:45 to 6:15 | walks the lake before playing Silent Night at the late service ("Gets my hands warm."); "First time anybody sang it, it was Christmas Eve, eighteen-eighteen… Two voices and a guitar." His third talk is the pull, honestly: "I looked up my old guitar teacher last week. Didn't message him. Just looked. Felt weird after, like I'd gone through his mail." |

**The lenses, each in its own words, none anybody's villain:**
- **Polish Catholic:** the grandpa's Wigilia, with supper at the first star, the extra plate and the wafer. It is also the old man's ending: his ninety-year-old neighbour across the road sets an extra plate "for whoever".
- **Christian, broadly:** Silent Night, first sung on Christmas Eve 1818 with a guitar; the late service with candles. The church is unnamed.
- **Stoic:** the old man's Epictetus ("things within our power, and things beyond it"), from the Enchiridion, ch. 1, in Higginson's 1865 wording, paraphrased.
- **Buddhist:** the niece's loving-kindness: "May you be well. May you be happy. She says start with somebody easy."
- **Secular and modern:** the woman with the dog and her brother's one picture a year. A screen used well, not the villain.
- **The child's version of the theme:** the boy seeing the first star for a cousin who isn't there.
- **The layers beneath Daimon:** the sky and the moon, which need no author. You find the truth by turning your back on the pane and looking up.

## The fight (THE STORY only): read the moment, then it has only him
LEAVE is first in every menu and always works ("You step back along the walkway. The pane doesn't follow. It doesn't have to."). The other rows are shuffled every turn: WISH HIM WELL, LOOK UP, OWN IT, REFRESH and STRIKE. The cursor always opens on LOOK UP. That's right for the lake, wrong for an offer, and in the last movement only a way of looking away from him, so its place gives nothing away. Mashing A keeps looking up, which loses.

- **Movement 1. RULE: "AN OFFER TO LOOK HIM UP: WISH HIM WELL. SOMETHING REAL AT THE LAKE: LOOK UP. Refreshing only feeds it."** Each turn the pane holds out one thing:
  - **An offer** takes WISH HIM WELL: you don't look, you mean it. There are three ordinary ones ("He posted one an hour ago. You could see his tree." → "Hope it's a good tree."; LAST SEEN 4 MIN AGO → "Four minutes ago, his thumb was on a phone. That's all it says. It says nothing about how a man is, or his knees. You hope they're good, and leave it there." (folded in from the other Stories draft, r23-story-b's "Active 2 minutes ago… That says nothing about how a person is"); the dots → "Merry Christmas, whoever's typing.") and the three held ones. For the held ones the truth counts in full and the fable at half. A truth you never found gets a kind turn instead: the line says where to find it, nothing hurts and nothing grows.
  - **Something real at the lake** takes LOOK UP: the ice booming, long and low; the dog shaking off the snow; the boy looking for his star; chimney smoke going straight up.
  - LOOK UP at an offer is "right at the pane. It is the brightest thing here." WISH HIM WELL at the lake misses it. REFRESH and STRIKE always feed it ("Being angry at it is still looking at it.").
- **Movement 2. RULE: "It has only him left. WHAT HE HOPES: WISH HIM WELL. WHAT HE'S ASHAMED TO WANT: OWN IT. Striking it only drives it under."** This is the part of him he's ashamed of, faced honestly and kept, never destroyed. He needs to say two hopes and two shames, in any order:
  - Hopes: "I hope he's warm down there. I hope there's somebody to shovel for him." / "I hope he got the good spot. Wherever he fishes now."
  - Shames: "And some mean little part of me hopes he misses it. Misses me. Hopes the new spot's no good." / "He was right about me, you know. Twenty-six winters, I picked the spot. Every time. He said so in front of the guys, and I couldn't stand him being right."
  - To the hope you say "I hope so too." To the shame you say "That's true too." Wishing the shame away is wrong ("It doesn't go. It only stops being said."). So is striking it ("It goes under, like a fish under the ice, and comes back brighter."), and so is being ashamed of a plain hope. The pane's loud voice pushes exactly that: "Hide that! Beat it down!"
- **Every pop is a word.** Right answers read MEANT, its gains CHECKED, your hurts COLD and your warmings WARMER.
- **Losing is gentle:** "You're standing on the walkway where you were. Somebody has pushed a thermos lid of cocoa into your mittens. It's still warm. Nothing is lost. He's still at the end of the walkway. It can wait."
- **EXPLORE TOWN never fights.** "Stay" isn't offered. Once all three offers are answered, the pane's last look offers "Stay a while", which plays the same rule out in words (an offer, the lake, then his hopes and shames). A wrong choice is a kind miss ("It waits."), and you choose again. `start()` returns false.

## Integrated: both halves said out loud, and let go
"He laughs, once, through his nose. / 'Both,' he says. 'All right. Both. The mean part can come along. It just doesn't get to drive.' / He looks at the pane. It is the size of a door, and then of a window, and then it is a phone, lit, in his mitten. / On it, the clock says the time, and nothing else. / He holds the button down till it goes dark, puts it in his chest pocket, and buttons the pocket. / Then he takes his cap off, there at the end of the walkway, and says it to the lake: 'Merry Christmas. I hope your knees are good. I hope you got the good spot.' / He puts the cap back on. 'That's all,' he says. 'That's all I do.'"

- If you looked behind you: "Behind you both, the moon has cleared the trees" (or, before moonrise, "the deep blue that comes right before stars").
- If the boy is still out: "On the shore the boy yells, 'THERE! THERE'S ONE!' and his grandpa says, 'Then it's supper.'"
- Then: "He walks back along the walkway, past you, and stops. 'I'm due across the road. My neighbour's ninety. She sets an extra plate, the Polish way. Says it's for whoever.' / 'Took me eleven years to work out the whoever was me.' / The end of the walkway is only the end of the walkway. The ice is only ice, going blue."
- Outside: "Remington Lake… Across the road, every window is lit its own colour. You can go home too." (By day, only seen at a preview hour from the testers' door: "Across the road, chimney smoke goes straight up from every house." Before dawn: "The ice dark before morning, and stars over the walkway.")

Nothing in him is destroyed. The wish to be missed, and the old pride of always picking the spot, are said, owned and carried. The love that is left is the ordering kind: he wants his friend's good, he leaves the door open, and he doesn't push on it. He is himself the "whoever" at someone else's table. Daimon keeps you; the game lets you go. After the solve the end of the walkway is empty, the grandpa says "Wesołych Świąt", and the boy says "I SAW IT. I saw it for her too."

## Doors
- **World** (`window.DRAFT_R23_STORY_A.world`):
  - `place`, `end` (the walkway's end), `pane`, `land`, `handBack`;
  - `onHandBack(f)`, called after the fight (left, lost or won);
  - `eve()` (it's Christmas Eve), `on()` (the scene is out now), `solved()`.

  The World side could hang a whole Christmas Eve on this: supper at the first star, and lit windows across the road.
- **The Kefka figure (unnumbered):** after the solve, "Look closer" at the end of the walkway shows a little white florist's card frozen into the ice. Printed on it: SEEN. Under it, in a tall slanting hand: "Fine. Let him mean it. Somebody always checks." (`daimon.note`, `daimon.onRead(f)`, `series: 'unnumbered'`). It follows rounds 18, 19 and 21.

## Rules kept
- **The save.** The draft never writes the game's save. It blocks `saveGame` while a fight or the testers' door runs, puts party, bag and levels back, and puts the player back on the exact cell, facing the same way. Its own state is in localStorage `unwritten-draft-r23-story-a`, tied to `G.started`.
- **The place.** No tile or cell changes. The pane stands on ice cells that were already solid, the man on the walkway's last plank, and the people on open shore. The town's wanderers give the walkway room only while the scene is on.
- **No hooks.** There are no counts, streaks, totals, ranks or real-clock countdowns. The day gates it; nothing points at the day. Only the people keep hours.
- **Code art only:** whole pixels, 1 px #1a1410 ink, flat tones.
  - The pane in town (42x90 at world size), with its pool of light on the ice.
  - The foe, the pane, 60x76 at 1:1, shown at 2x: frame, three-band screen, the blurred kitchen and tree, LAST SEEN lines, the typing bubble with its dots. A dim variant is used for rest and the street.
  - Him, 26x42, in three poses: bent over the light, looking up, and bare-headed with his cap in his hand.
  - The moon, 22x22, a day past full.
  - Two backdrops: west over the frozen lake to the far shore (spruce, lit roofs, the walkway coming in), and east over the road (houses, chimney smoke going straight up, the moon).
  - The people are the game's own winter sheets, coats recoloured in code. The orange cap, the dog, the guitar case and the pie are drawn here. There are no image files.
- **The family rule, checked figure by figure:**
  - No mother anywhere, and no sister.
  - The child is with his grandpa. The cousin he sees the star for is a cousin.
  - The old man's partner is a fishing partner, a man, with nothing romantic.
  - The neighbour who sets the extra plate is ninety.
  - The woman with the dog has a brother and a niece.
  - Nothing romantic is anywhere near the kid.
- **Not a real person.** Ice-fishing partners who fell out are common anywhere in the north. The partner has no name, trade, town or face, and the only things said about him are his knees, a trailer and "down south, by his kids".
- **Checked against earlier drafts:** no earlier draft uses Remington Lake, the walkway, a screen as the foe, a fishing partner, Wigilia, Silent Night or Andersen's matches. The post office (r21), the sled hill (r18) and the library (r19) are elsewhere.

## Sources (told in our own words)
**There was no web access this round.** The facts below come from the project's docs and the repo, or from general knowledge, and say which. The general-knowledge ones need checking before this ships.
- **The walkway:** js/data/parkbits.js and js/core/parkbits.js, from the 2025 aerial ("The Remington Lake walkway is placed by eye from the photo and can be walked on", claude/rebuild-decisions.md). Remington Lake is in the game's PLACES list.
- **Polish settlers in the county:** claude/story-checklist.md ("Poles from Prussian provinces").
- **Wigilia** (general knowledge, to verify): the Polish Christmas Eve supper begins when the first star is seen, with children often sent to watch for it. An extra place is set for an absent or unexpected guest. The opłatek wafer is shared before the meal, each person breaking a piece with each other person and wishing them well.
- **Silent Night** (general knowledge, to verify): first sung on Christmas Eve 1818 at St. Nicholas Church in Oberndorf, Austria. The words are Joseph Mohr's and the tune Franz Xaver Gruber's, for two voices and guitar. Nothing of the song's text is quoted.
- **Epictetus,** Enchiridion 1, in T. W. Higginson's 1865 translation: "There are things which are within our power, and there are things which are beyond our power." Paraphrased; public domain.
- **Loving-kindness** (mettā): the Buddhist practice of wishing beings well, traditionally starting with someone easy. In the niece's words; general knowledge.
- **Hans Christian Andersen, "The Little Match Girl" (1845):** paraphrased; public domain.
- **Lake ice booming** as it cools and settles at night is common on northern lakes (general knowledge).
- **The sky on Christmas Eve 2026** (computed, to verify):
  - Sunset in Antigo (45.14 N, 89.15 W) is about 4:20 pm CST.
  - Full moon, from the mean month (29.53 days) counted from the full moon of Jan 3, 2026, falls about Dec 23 to 24. So on the evening of Dec 24 the moon is about a day past full and rises north of east a little after sunset, about 5:15 pm. The draft uses 5:15 (17.25).
  - **The morning, checked against the same computation.** A moon about a day past full sets roughly an hour after sunrise (sunrise is about 7:40 am, so it sets about 8:30), and before dawn it is low in the **west**, over the far shore behind the pane. The scene only ever draws the moon east over the road, where it rises. The old rule (`moonUp = hr() >= 17.25 || hr() < 7`) therefore put the moon on the wrong side of the sky before 7 am. The morning half is dropped (`moonUp = hr() >= 17.25`), so morning hours read as plain dark (before about 7:30) or plain day. Nobody is out at the lake in the morning anyway; it only showed in a testers' fight backdrop or the ending's last line at a preview hour.

## Unverified, check before shipping
There was no web access in round 23 either. Each of these must be checked before the draft ships:
- **Ice fishing on Remington Lake:** whether people fish it through the ice at all (it is a small impoundment in town), and whether a shanty would be out there. The whole old man rests on it.
- **The walkway in winter:** whether the Remington Lake walkway stays in, and is walkable and open, in late December (js/data/parkbits.js places it by eye from the 2025 aerial).
- **Sunset about 4:20 pm CST and moonrise about 5:15 pm on Dec 24, 2026** in Antigo, and the morning moonset about 8:30 (computed from the mean month and a rough solar formula, not looked up). The date of the December 2026 full moon itself.
- **The Wigilia details:** supper waits for the first star, children sent to watch for it; one extra plate for the absent or the unexpected guest; the opłatek wafer broken with each person and a wish said (r23-story-a.js, the grandpa's lines and the "plate" truth). And "Wesołych Świąt" spelled and used right.
- **Silent Night:** first sung on Christmas Eve 1818 at St. Nicholas, Oberndorf, Austria, Mohr's words and Gruber's tune, two voices and guitar (the young man's second line).
- Also placed, not surveyed: the houses and road east of the walkway as drawn in the east backdrop, the far shore's spruce, every person and their hours.

## Questions for Christian
- A screen as the foe. The draft balances it with the woman who trades one picture a year, and with the young man's honest "Felt weird after, like I'd gone through his mail." Is that even enough, or does it still read as "phones bad"?
- The second shame, "He was right about me… I picked the spot. Every time.", carries the reason they parted. Is that the right weight, or should the reason stay unsaid?
- Wigilia carries both the grandpa's truth and the old man's ending (the neighbour's plate "for whoever"). Is one Polish household enough, or should the second be another tradition's way of keeping a place?
- Christmas Eve only. The day gates it, with no pointer to the day except the pie man on Fifth that same day. Should it be Christmas week instead?

## Fixed after judging
Round 23 judging (r23-story-a won Stories, 60 to 59). The judges' must-fixes, done on branch r23-sa:
1. **The cold (judges' must-fix 1).** The old man was out on the ice from 1:30 to 6:30 pm. He now comes out at **3:30 and goes in at 5:45** (`here()`, `h >= 15.5 && h < 17.75`), dusk into the first dark, which is a believable hour for a man of seventy with a thermos. He has something real for the cold: a **thermos at his boots** (drawn, 5x10 px, beside him in the snow) and **a hand warmer in each mitten** (his first talk). The pane came up "this afternoon; I saw it from my kitchen window" (he lives across the road, by the neighbour with the extra plate) instead of "about noon", and "looking the wrong way all afternoon" is now "since I came out", in both places. The preview hours above are updated: **16.25** is the one to use (everyone out), 15.6 is just after he comes out, 17.3 is dark with the moon up, 13.75 is dropped.
2. **The status line (judges' must-fix 2).** "Good. He's up and about." read LAST SEEN as proof he was fine, which the rest of the draft argues against. It is now: "Four minutes ago, his thumb was on a phone. That's all it says. It says nothing about how a man is, or his knees. You hope they're good, and leave it there." **Folded in from the other Stories draft, r23-story-b** ("Active 2 minutes ago… That says nothing about how a person is", r23-story-b.js:823), reworded for this man; "his knees" sets up his own wish at the end ("I hope your knees are good").
3. **The moon's morning half (judges' must-fix 4).** See Sources: the morning moon is in the west, not where the scene draws it, so the `|| hr() < 7` half is dropped. At hour 9 nothing odd shows: no pane, nobody on the walkway, day sky; a testers' fight at 9 has a day backdrop and no moon.
4. **Facts to verify (judges' must-fix 3)** are gathered in "Unverified, check before shipping" above.
5. **For Christian (judges' must-fix 5):** the two questions stand in "Questions for Christian": is a screen as the foe balanced enough, and Christmas Eve only or all of Christmas week.

**Re-tested after the fixes** (1280x800 and 390x844 touch, timezone America/Chicago, `&date=2026-12-24&hour=16.25` unless noted). **0 page errors and 0 console errors** in every run, and `DRAFT_R23_STORY_A.err` empty:
- **Without the flag:** `r23-story-a.js` not requested, the API undefined, the title NEW GAME / ALMANAC, the ride lands at (492, 768). A save made there (484, 754, facing left) CONTINUEs under the flag on Christmas Eve to the same cell and facing, with the save unchanged.
- **THE STORY by real key presses** (the testers' door, Alone at level 1, a played save on the device), at hour 16.25 and at hour 9, at both sizes: reading wins every time (9 to 14 right answers, 0 wrong); mashing A loses, gently (the cocoa in your mittens); LEAVE is gentle ("The pane doesn't follow. It doesn't have to."). The save is byte-identical after each, and `G` is null back at the title.
- **In the walk:** LEAVE and a loss leave the player on the same cell and facing, with the save byte-identical. A full playthrough by real keys (talks, looking east, all three truths, Stay, the fight won, the ending, Look closer) at both sizes: the player is not moved and the party is the same.
- **By the hour** (both sizes): 9 am and 3 am, nobody out and no pane, though the ride still lands on the walkway; 3:36 pm (15.6), him, the pane, the grandpa and the boy, and the woman with the dog; 5:18 pm (17.3), him, the grandpa and the boy, and the young man, with the moon up; 5:48 pm (17.8), only the young man.
- **EXPLORE TOWN:** `start()` is false, Stay is never offered, the rule played in words reaches the ending, and `BT` stays null. **Christmas Day:** nothing there.
- Screenshots: /tmp/r23/sa-final/ (`01-land-*` arrival, `05-ending-*` ending, and the rest).

## Testing
All at 1280x800 and 390x844 (isMobile and hasTouch at 390), timezone America/Chicago, `&date=2026-12-24&hour=16.6` unless noted (the round-23 creator's runs; the re-test after judging is under "Fixed after judging"). There were **0 page errors and 0 console errors** in every run, flagged and unflagged, and `DRAFT_R23_STORY_A.err` was empty.
- **Without the flag:** `r23-story-a.js` is not requested, the API is undefined, the title is NEW GAME and ALMANAC, and the Remington Lake ride lands at (492, 768).
- **A save made without the flag** (on the walkway, 484, 754, facing left) CONTINUEs under the flag on Christmas Eve to the same cell, facing the same way, and the save on the device is unchanged. The title then reads CONTINUE, NEW GAME, LAST SEEN, ALMANAC.
- **The player is never moved.** In THE STORY, LEAVE and a loss by mashing A each return to the walk on the same cell, facing the same way, with the save on the device byte-identical. A full win is the same (the player stands where they stood when Stay was chosen), with the party the same as before.
- **The testers' door** with a played save (Alone, level 1): LEAVE, a loss by mashing and a win by reading each return to the title with `G` null and the save on the device byte-identical.
- **EXPLORE TOWN:** `start()` is false. Stay is never offered (the menus read Leave it / Look into it, then Leave it / Stay a while, then the words). The rule played in words reaches the ending, and `BT` stays null.
- **Christmas Day** (`&date=2026-12-25`): `eve` is false, the ride lands at (492, 768), nobody is there, and no props are drawn.
- **A full playthrough by real key presses** at 1280 (hour 16.6) and at 390 (hour 17.3, dark, moon up): walked to him and talked four times; turned round on the walkway and looked (the sky; at 17.3, the moon); the grandpa twice, the woman with the dog three times, the young man three times, the boy once; the pane from the shore, all three offers answered with their truths; then Stay, the fight won by reading, the ending, Look closer and the card, and back on the walkway.
- **Screenshots** (`/tmp/r23/sa/`): `01-land-*` (the first frame), `02-sky-*` (your own looking), `03-fight1-*`, `04-fight2-*`, `05-ending-*` (cap off), `06-whoever-*`.
- **LV1 win rates** (`DRAFT_R23_STORY_A._test.simFight(policy, kind, 1, 80000, found, made)`, 20 runs each):

| Policy | Alone, all truths | Alone, none | Two, all truths | Two, none |
|---|---|---|---|---|
| Reading (the right one every turn) | 20/20 (~2,440 frames) | 20/20 (~3,070) | 20/20 (~1,720) | 20/20 (~2,040) |
| Mostly reading (1 wrong in 5) | | 20/20 | | 20/20 |
| Reading after three made-up answers | | 20/20 | | |
| Mashing A (the cursor opens on LOOK UP) | | 0/20 | | 0/20 |
| WISH HIM WELL only | 0/20 | | 0/20 | |
| LOOK UP only | | 0/20 | | |
| OWN IT only | | 0/20 | | |
| REFRESH only | | 0/20 | | |
| STRIKE only | | 0/20 | | |
| Random | | 0/20 | | 0/20 |

## All stand-in lines (extracted from r23-story-a.js)
- the walkway at Remington Lake, Antigo, on Christmas Eve
- A man carrying a pie
- On the pane, a blurred square of warm light: somebody’s kitchen, somebody’s tree. Under it, small: LAST SEEN 12 MIN AGO.
- “Just see if he’s all right,” it says, in the old man’s own voice. “That’s all. Just see.”
- The plate nobody’s sitting at
- You tell it about the grandpa’s table: one more plate than there are people, every Christmas Eve, for whoever isn’t there. Nobody checks on the chair. They set the plate, and say what they wish it.
- The blurred kitchen goes dim.
- His page is public anyway
- It’s true. Anybody can see anybody’s anything.
- The pane brightens. It shows his tree again, closer.
- There’s a grandpa on the shore keeping star duty with his grandson. Ask him about supper.
- On the pane, a phone is ringing in a room you can’t see. Nobody picks it up.
- “He might need you,” it says. “How would you know, unless you look?”
- The number he never changed
- You tell it what he told you: same house, same number, eleven years. If he’s needed, the door’s there and it’s open. Nobody has to push on it.
- The ringing stops. The room goes dim.
- He needed him once
- It’s true. He couldn’t back a trailer onto the ice to save his life.
- “See?” says the pane. “He needs you.” It lights up brighter.
- The man at the end of the walkway knows something about that. Talk with him a few times.
- On the pane, a little dot that says LAST SEEN, and then nothing, and then LAST SEEN again.
- “You’ll never know if he’s happy,” it says. “Not unless you look.”
- The same sky
- It’s a long way south
- It’s true. Two days of driving.
- “So look,” says the pane. “It’s quicker.”
- You haven’t turned round. The man at the end of the walkway has been looking the wrong way since he came out.
- You tell it what you saw when you turned round on the walkway: the moon over the trees, nearly full. Wherever he is tonight, it’s over him too. Nobody has to check that.
- The little dot goes out.
- You tell it what you saw when you turned round on the walkway: the same sky going blue over the houses. Wherever he is tonight, it’s over him too. Nobody has to check that.
- Tell the one about the matches
- You tell the old one about the girl selling matches on a cold street, who struck one, and through the wall saw a warm room and a table laid for supper; and the match went out, and there was only the wall.
- The pane dims a little. Something in it still wants to strike another.
- Say he’d never know
- You say he’d never know. That’s just what the pane says.
- Out on the ice, one more little window lights up, the same blue.
- An old man in an orange cap
- A grandpa on star duty
- We’re on star duty. Supper doesn’t start till he sees the first one. That’s the rule. My grandmother’s rule, and hers.
- And we set one more plate than there are people. For whoever isn’t here. Or whoever comes to the door.
- Before we eat, we break the wafer, everybody with everybody, and you say what you wish them. The empty plate gets a wish too. You just say it to the chair.
- Keep looking. Up there, not at me.
- There it is. Supper. Wesołych Świąt.
- His grandson, looking up
- I’m looking for the first star. I’m not allowed to stop looking.
- Last year my cousin saw it first. She’s in Milwaukee this year. So I’m going to see it for both of us.
- Not yet. Not yet.
- I SAW IT. I saw it for her too.
- A woman walking her dog
- Same loop every Christmas Eve. Round the lake, then the ham goes in.
- My brother’s in Germany. Every Christmas Eve he sends me one picture of his sky, and I send him one of this lake. That’s it. Twenty years.
- She holds her phone up at the ice, takes one picture, and puts it away in her coat.
- You can see anybody’s anything on there, you know. Everybody’s page is public.
- My niece does a Buddhist thing for people she can’t call. May you be well. May you be happy. She says start with somebody easy.
- Ham’s in at five. Come on, you.
- A young man with a guitar case
- I’m playing at the late service tonight. Silent Night, when they turn the lights down and everybody lights a candle. I walk the lake first. Gets my hands warm.
- First time anybody sang it, it was Christmas Eve, eighteen-eighteen. A little church in Austria. Two voices and a guitar.
- He flexes his fingers inside his gloves. “So. No pressure.”
- I looked up my old guitar teacher last week. Didn’t message him. Just looked. Felt weird after, like I’d gone through his mail.
- Hands are warm. Head’s getting there.
- He doesn’t look round. There’s a thermos at his boots and a hand warmer in each mitten, and the blue light from the ice is on his face.
- Don’t mind that. Came up through the ice this afternoon. I saw it from my kitchen window. Says when he was last seen.
- We fished this lake through the ice, him and me. Twenty-six winters. Same shanty, same thermos.
- He moved south, eleven years back, down by his kids. It’s a long way south.
- We didn’t part friendly.
- Same house. Same number. I never changed it. If he wants me, that door’s open. I don’t go pushing on his.
- He needed me once, you know. Couldn’t back a trailer onto the ice to save his life.
- There’s an old Greek, a slave, who said there are things within our power, and things beyond it.
- Him being all right is beyond it. Meaning it is the part I’ve got.
- Moon’ll be up behind you, if you want to look. I’ve been looking the wrong way since I came out.
- He doesn’t answer. The pane isn’t showing pictures any more. It only shows his own face, lit blue, looking back at him.
- The light on the ice.
- Look at it with him
- You turn round on the walkway, your back to the ice and the blue.
- Over the trees past the road, the moon is up, nearly full, and so big it looks close.
- It’s the same one over wherever anybody is tonight. Nobody had to look anybody up for that.
- Still there. Still the same one, everywhere.
- Over the houses across the road, the sky is going the deep blue that comes before stars. Down by the treeline it’s getting lighter, where the moon will come up.
- It’s the same sky over wherever anybody is tonight. Nobody had to look anybody up for that.
- Still the same sky, everywhere.
- Over the houses across the road, a plain December sky, pale and enormous. Somebody’s chimney smoke goes straight up into it.
- It’s the same sky over wherever anybody is today. Nobody had to look anybody up for that.
- Past the end of the walkway, standing up on the ice, a pane of blue light as big as a door.
- A blurred picture on it, warm, like somebody’s kitchen. Under it, LAST SEEN. Under that, three little dots, going and going.
- It hums, the way a phone hums on a table.
- The pane. It isn’t showing pictures any more. Only his face, lit blue.
- The pane, humming. It’s showing something different now. It always is, when you look back.
- Look into it
- Answer it. With what?
- Now the pane shows only him: the old man at the end of the walkway, lit blue, looking at himself looking.
- One look. Just one. Then you’ll know.
- Stay a while
- Him, at the end of the walkway.
- It flickers, and holds something out. 
- Wish him well
- Then something real, out on the lake. 
- Then the pane has nothing left to show but him.
- He looks out at the ice.
- He won’t look at you.
- What he hopes.
- What he’s ashamed to want.
- The end of the walkway. Snow on the planks, and the ice going blue past them. Nothing standing on it.
- The end of the walkway, and the ice past it.
- The end of the walkway.
- The moon over the trees, and the ice gone blue under it.
- The ice going blue in the last of the light.
- Snow on the ice, and the walkway, and nobody out at the end of it.
- Across the road, every window is lit its own colour. You can go home too.
- The ice dark before morning, and stars over the walkway.
- Across the road, chimney smoke goes straight up from every house. You can go home too.
- You’re standing on the walkway where you were. Somebody has pushed a thermos lid of cocoa into your mittens. It’s still warm. Nothing is lost.
- He’s still at the end of the walkway. It can wait.
- You step back along the walkway. The pane doesn’t follow. It doesn’t have to.
- Out on the lake the ice booms once, long and low, and settles.
- “I hope he’s warm down there. I hope there’s somebody to shovel for him.”
- “I hope he got the good spot. Wherever he fishes now.”
- “And some mean little part of me hopes he misses it. Misses me. Hopes the new spot’s no good.”
- “He was right about me, you know. Twenty-six winters, I picked the spot. Every time. He said so in front of the guys, and I couldn’t stand him being right.”
- Read the moment. AN OFFER TO LOOK HIM UP: WISH HIM WELL. SOMETHING REAL AT THE LAKE: LOOK UP. Refreshing only feeds it.
- It has only him left. WHAT HE HOPES: WISH HIM WELL. WHAT HE’S ASHAMED TO WANT: OWN IT. Striking it only drives it under.
- The pane runs out of pictures. There is nothing on it now but his own face, lit blue, looking back.
- It has only him left: what he hopes, and what he’s ashamed to want.
- One look. He’d never know.
- Just see if he’s all right!
- Refresh! Maybe there’s something new!
- Don’t look at that. Look at me!
- It’s only a lake. He’s right HERE.
- Nothing’s happening out there. Refresh!
- If you really hoped, you’d check!
- Look him up! Make sure!
- Hide that! Nobody wants to see that part!
- Beat it down! You’re better than that!
- You don’t look at it. You say, out loud, “Hope it’s a good tree.” You mean it.
- Four minutes ago, his thumb was on a phone. That’s all it says. It says nothing about how a man is, or his knees. You hope they’re good, and leave it there.
- You don’t wait for the dots. “Merry Christmas, whoever’s typing.”
- You listen to the whole of it. Out on the lake the ice booms, long and low, and settles.
- You watch the dog shake the snow off, nose to tail. It is the best thing that has happened all day, for the dog.
- You look where the boy is looking. Nothing yet. The sky is very big.
- Across the road the chimney smoke goes straight up. No wind at all. You watch it go.
- You look up, right at the pane. It is the brightest thing here.
- You wish the lake well. The lake doesn’t need it. While you were saying it, you missed it.
- There’s nothing of yours to own in that. Not yet.
- You refresh it. Nothing new. You refresh it again. The pane gets brighter.
- You pull it down to refresh. The little wheel turns. Your hands get colder.
- You hit the pane. It lights up brighter. Being angry at it is still looking at it.
- You strike it. It flickers and comes back, a little bigger.
- You try to knock the mean part out of him. It goes under, like a fish under the ice, and comes back brighter.
- You wish it away. It doesn’t go. It only stops being said.
- There’s nothing to be ashamed of in that one. He looks at you, puzzled.
- You look at the sky instead of at him. He’s still standing there.
- You don’t say anything clever. You say, “I hope so too.”
- You don’t pretend he didn’t say it. You say, “That’s true too.”
- Nothing was meant this turn. The pane gets a little brighter.
- A NEW PICTURE. “He posted one an hour ago. You could see his tree.”
- LAST SEEN 4 MIN AGO. “He’s right there. Right now.”
- THE DOTS. Somebody’s typing. It isn’t him. It could be.
- JUST SEE IF HE’S ALL RIGHT. A blurred kitchen, a tree, a time.
- HE MIGHT NEED YOU. A phone ringing in a room you can’t see.
- YOU’LL NEVER KNOW. A dot that says LAST SEEN, then nothing.
- THE ICE. Somewhere out on the lake, a long, low boom.
- THE SHORE. A dog shaking the snow off itself, delighted.
- THE BOY ON THE SHORE, head back, looking for the first star.
- ACROSS THE ROAD. Chimney smoke going straight up.
- HIM. What he hopes. He’s looking out at the ice.
- HIM. What he’s ashamed to want. He won’t look at you.
- He’s looking out at the ice, saying what he hopes.
- He won’t look at you. It’s the part he’s ashamed of.
- Step back along the walkway.
- LAST SEEN stands up on the ice, as tall as a door, humming. Three little dots go and go.
- A pane of blue light standing on the ice. It hums the way a phone hums on a table.
- Under the hum, very faint: a refresh, and a refresh, and a refresh.
- The pane lets go of him.
- It shows you a picture you can almost make out. You lean closer. It hurts to lean.
- Every lit window across the road goes the same blue at once, all of them asking.
- You tell it the one about the girl and the matches, and the warm room through the wall. It goes a little dim.
- You don’t have an answer for that one yet. 
-  It’ll keep.
- Frozen into the ice just past the end of the walkway, a little white card, the kind that comes with flowers. Printed on it: SEEN. Under it, in pencil, in a tall slanting hand: “Fine. Let him mean it. Somebody always checks.”
- Frozen into the ice just past the end of the walkway, a little white card, the kind that comes with flowers. Printed on it: SEEN.
- Under it, in pencil, in a tall slanting hand: “Fine. Let him mean it. Somebody always checks.”
- He laughs, once, through his nose.
- “Both,” he says. “All right. Both. The mean part can come along. It just doesn’t get to drive.”
- He looks at the pane. It is the size of a door, and then of a window, and then it is a phone, lit, in his mitten.
- On it, the clock says the time, and nothing else.
- He holds the button down till it goes dark, puts it in his chest pocket, and buttons the pocket.
- Then he takes his cap off, there at the end of the walkway, and says it to the lake: “Merry Christmas. I hope your knees are good. I hope you got the good spot.”
- He puts the cap back on. “That’s all,” he says. “That’s all I do.”
- Behind you both, the moon has cleared the trees.
- Behind you both, the sky over the road has gone the deep blue that comes right before stars.
- On the shore the boy yells, “THERE! THERE’S ONE!” and his grandpa says, “Then it’s supper.”
- He walks back along the walkway, past you, and stops. “I’m due across the road. My neighbour’s ninety. She sets an extra plate, the Polish way. Says it’s for whoever.”
- “Took me eleven years to work out the whoever was me.”
- The end of the walkway is only the end of the walkway. The ice is only ice, going blue.
- The old fellow out at Remington Lake? Went across the road to supper, I heard. The light on the ice is gone.
- Out by Remington Lake there’s an old fellow stands at the end of the walkway every Christmas Eve. I wave. He waves.
- This year there’s a light out there on the ice. Blue. Like a phone somebody left on.
- Pie’s for across the street. Pumpkin. She’ll say I shouldn’t have. I should have.
- NEW PLACE · a real spot in Antigo
- Alone, level 1
- Two, level 1
- My own party, as it is
- (Test) The pane on the ice at Remington Lake, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)
- the walkway at Remington Lake, on Christmas Eve
