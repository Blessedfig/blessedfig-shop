# Danny, trimmed: before and after (draft danny-trim, proposal 24)

Christian, Dec 13: "Can we cut Danny's lines a lot or revise them?"

- **Try it:** /unwritten/?draft=danny-trim, then NEW GAME > THE STORY or EXPLORE TOWN, and walk into UMA (832 Fifth Ave). Danny is at the front desk; the heavy bag is on the mats.
- **What it changes:** only what the flag loads (js/drafts/danny-trim.js). The public game and saves are unchanged without the flag. Joining, the party, flags and saves work as before.
- **Every AFTER line is a stand-in** for Christian to approve or rewrite (marked `// STAND-IN (Christian rewrites)` in the code). Danny should see any line spoken in his name (claude/kinesiology-danny.md, "Safety and voice").

## Totals

A "line" here is one string the game can show. Words are counted as written in the code, including the hidden "(Stand-in lines.)" note.

|  | Before | After |
|---|---|---|
| **Everything that changed (19 places)** | **19 lines / 155 words** | **13 lines / 81 words** |
| Only what Danny himself says (places 1-10) | 14 lines / 115 words | 8 lines / 49 words |

What's left: one greeting, one tip, a one-line join, two short lines at the heavy bag, and one line while he waits at the Fig Tree.

## Side by side

| # | Where (file:line) | Before (verbatim) | After | Lines / words, before → after |
|---|---|---|---|---|
| 1 | core/npcs.js:274-278 (EXPLORE greeting, by who you play) | `Christian! Good to see you.` / `Hey, Robin! Go Robins!` / `Hey there!` | *(cut; one greeting for everyone)* | 3 / 11 → 0 / 0 |
| 2 | core/npcs.js:281 (EXPLORE greeting) | `Welcome to UMA. Mats up here, weights downstairs. Beginners are always welcome.` | `Welcome to UMA. Mats up here, weights downstairs.` | 1 / 12 → 1 / 8 |
| 3 | core/npcs.js:289 (ANY TIPS?) | `Show up. Warm up. Learn to fall before you learn to throw.` | `Breathe out on the effort, in on the way back.` | 1 / 12 → 1 / 10 |
| 4 | core/npcs.js:290 (ANY TIPS?, second line) | `Getting good is mostly just coming back.` | *(cut)* | 1 / 7 → 0 / 0 |
| 5 | core/npcs.js:297 (SEE YOU AROUND) | `Door's open. Come train sometime.` | *(cut; the talk just closes)* | 1 / 5 → 0 / 0 |
| 6 | battle/hooks.js:399 (THE STORY greeting) | `Welcome to UMA. Mats up here, weights downstairs. Beginners are always welcome.` | `Welcome to UMA. Mats up here, weights downstairs.` | 1 / 12 → 1 / 8 |
| 7 | battle/hooks.js:404-405 (join) | `A fight where the body matters? (Stand-in lines.)` / `Then I'm in. Breathe out on the effort. Let's go.` | `Count me in.` | 2 / 18 → 1 / 3 |
| 8 | battle/hooks.js:411 (Any tips?, THE STORY) | `Show up. Warm up. Learn to fall before you learn to throw.` | `Breathe out on the effort, in on the way back.` | 1 / 12 → 1 / 10 |
| 9 | battle/data_foes.js:1074, 1078 (heavy bag, intro and end) | `Hit it when it comes to you. Press A as you land.` / `Good. Again tomorrow.` | `Press A as you land.` / `Good.` | 2 / 15 → 2 / 6 |
| 10 | battle/basecrowd.js:8 (waiting at the Fig Tree) | `Stretching out while I wait. Say the word and I'm in.` | `Ready when you are.` | 1 / 11 → 1 / 4 |
| 11 | battle/data_core.js:683 (COACH skill text) | `"Breathe. Now." An ally acts sooner, and harder.` | `An ally acts sooner, and harder.` | 1 / 8 → 1 / 6 |
| 12 | battle/data_core.js:709 (SPOT skill text) | `"I've got you." Takes the hits meant for an ally for three turns.` | `Takes the hits meant for an ally for three turns.` | 1 / 13 → 1 / 10 |
| 13 | battle/data_core.js:1618 (team bonus NEIGHBORS ON FIFTH) | `Two Fifth Avenue owners: everyone DEF +10%.` | `Two Fifth Avenue neighbors: everyone DEF +10%.` | 1 / 7 → 1 / 7 |
| 14 | battle/engine.js:1093 (TECHNIQUE input, wrong arrow) | `Danny fumbles the combination.` | `The combination slips.` | 1 / 4 → 1 / 3 |
| 15 | battle/engine.js:1099 (TECHNIQUE input, too slow) | `Too slow. Danny falls back on the basics.` | `Too slow. Back to the basics.` | 1 / 8 → 1 / 6 |

(The 19 lines are rows 1-15 counted by string: row 1 has 3, rows 7 and 9 have 2 each.)

## The three biggest cuts

1. **The tips** (rows 3, 4, 8): two different speeches, one said twice, become one fact from the kinesiology doc (chapter 12, "breathe; don't hold it"). 31 words → 20, and the repeated line is gone.
2. **The greetings and goodbye** (rows 1, 2, 5, 6): four greetings and a goodbye pitch become one greeting. 40 words → 16.
3. **The join** (row 7): a stand-in question plus a speech become `Count me in.` 18 words → 3.

## Lines Danny might not have agreed to (why they're cut or changed)

What the docs say he agreed to: to appear, first name only, as the game's health and fitness expert at UMA, teaching general movement and anatomy (claude/kinesiology-danny.md). Nothing says he agreed to speak for UMA's business or to coach players to come back.

- **`Beginners are always welcome.`** and **`Door's open. Come train sometime.`** (rows 2, 5, 6): these speak for UMA's policy and advertise it. Neither Danny nor UMA has said this in the docs. Cut.
- **`Getting good is mostly just coming back.`** and **`Good. Again tomorrow.`** (rows 4, 9): these push the player to return, which the game's own rules forbid ("Never ... daily return hooks"; "the game should let people go"). They're also life advice in his name. Cut.
- **`Two Fifth Avenue owners`** (row 13): says Danny owns UMA. The docs only say he's the instructor. Changed to "neighbors". **Christian, please confirm** whether Danny owns UMA; if he does, the old line can stay.
- **`Danny fumbles the combination.`** / **`Danny falls back on the basics.`** (rows 14, 15): the real Danny is shown failing because of the player's thumbs. Reworded so the miss isn't his.
- **`Learn to fall before you learn to throw.`** (rows 3, 8): a teaching method in his name that isn't in the kinesiology doc. It may well be true at UMA, but Danny should say so. Replaced with the breathing fact, which is from the doc.

## Not changed (Christian may want to look)

- **Playing as Danny.** NEW GAME lets the player choose Danny as their own character (core/kid.js:127-129, screens.js:72), and the town then greets the player as Danny (core/npcs.js:353, "Hey, Danny!"; inside.js:349, "Your front desk."). That is more than appearing as the fitness expert. Christian should check that Danny is OK with it. The draft leaves it alone because it's a mechanic, not his lines.
- **The NEXT line** `Find Danny at UMA, the martial arts gym.` (core/ux.js:106) and the join hint `Danny at UMA` (battle/hooks.js:204): directions, not Danny speaking. Unchanged; proposals 11 and 14 (which stop comes first) wait on this one.
- **Combo text** that names him (battle/data_core.js:1360, 1407, 1452: "Danny hits while Christian names the book it needs", "Danny throws, the Robin flies", "Mash A while Danny counts the rounds"): menu descriptions. Unchanged.
- **BREATHE** (`Out on the effort, in on the way back. Heals and steadies.`, data_core.js): already short, and from the doc. Unchanged.

## Tested (Dec 13, Playwright and Chromium, local copy)

- Desktop 1280x800 and phone 390x844, THE STORY and EXPLORE TOWN, with the flag: the trimmed lines show; Danny joins in THE STORY (party: hero + danny); the heavy bag fight runs and ends back on the mats; a wrong arrow on JAB-CROSS shows "The combination slips."
- Without the flag: Danny's lines are exactly as before.
- Saves: a save made with the flag loads without it (and the reverse) through CONTINUE, with Danny still in the party and the lines matching whichever version is loaded.
- Zero page and console errors.
