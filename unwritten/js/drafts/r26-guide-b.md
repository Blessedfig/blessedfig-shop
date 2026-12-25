# r26-guide-b (round 26 draft): pointing players to the rest of the story, the party as the compass

Hidden draft. Flag: `/unwritten/?draft=r26-guide-b`. Code: `unwritten/js/drafts/r26-guide-b.js`. It is registered in `js/drafts/loader.js` under `DRAFTS` only, not `DRAFTS_PUBLIC`.

**What round 25 found:**
- After the Story Mill's Chapter 1, NEXT (`core/ux.js` `uxNext`) turned to the five friends and then said "The town is yours to explore." Mill chapters 2 to 8 were still open, and nothing pointed at them.
- Christian's join text (`battle/hooks.js`, about line 198) named a FICTION shelf as where to go next. NEXT named the basement.
- Two people at Chapter 2's suggested level 5 lose it, and nothing says a third member matters. Three fight at once, and a new member joins at the party's level (`battle/bench.js`).

**The idea: the party is the compass.** The guidance comes from the people beside you, one line at a time, and NEXT follows the same order.

## 1. One order for NEXT
Chapter 1, then Danny, Chapter 2, Cecil, Chapter 3, Daniel, Chapter 4, Vox, Chapter 5, the Robin, then Chapters 6, 7 and 8.
- The rule: after each freed chapter, one more friend, until all five are found. Each friend is how the party gets strong enough for the next floor.
- Out of order is fine. A friend already found and a chapter already freed are both skipped. With all five friends and only Chapter 1 freed, NEXT points at the second floor.
- Friend lines are the game's own, unchanged. Chapter lines are new: "The Mill's second floor is open, in the Fig Tree basement." There's no count and no "of 8". The line is blank while you're inside the Mill, as before.
- The end: once all eight written chapters are freed and all five friends found, NEXT says "The town is yours to explore." The unwritten top floor (DAIMON) is never pointed at.
- Up to Chapter 1, NEXT keeps the game's own lines.

## 2. After a chapter, the one who'd know speaks
After a chapter is freed for the first time, one line is added after "CHAPTER n · … · FREED":
- **When a friend is next**, the person who'd know them speaks: Christian on Danny, Danny on Cecil, Cecil on Daniel, Daniel on Vox, Vox on the Robin. If that person hasn't joined, Christian says it.
- **When a chapter is next**, the most recent friend says: "The *n*th floor is open now. Whenever you want it; no hurry."
- **After the last written chapter**, Christian: "The Mill's quiet. The top floor is still a blank page; that one isn't written yet. Go on, the town's yours." That's the letting go.

## 3. At a chapter's door: the party size that helps
- **Chapter 2 on, with fewer than three who can fight**, one line from Christian after "suggested level": "This floor hits harder than the first. Three of us would stand steadier. Danny at UMA, maybe. Or we go on as we are; your call."
- **With three, but averaging more than a level under the floor**: "We're a little green for this floor. A shelf upstairs or a walk through town first, if you like. No hurry."
- **After a Mill loss on Chapter 2 or later with fewer than three**: "Three of us would have held that. Danny at UMA, maybe. Or we go again as we are; it's your call." The round 25 GENTLE offer follows as before.

## 4. The join text agrees
The "(Where next: a FICTION shelf here …)" line now reads: "(Where next: a door has opened in the basement, just down the stairs. The glowing FICTION shelves up here are side stories, any time. Outside, M opens the map.)" On touch it says MAP. In the draft this is done by rewriting that one line on its way into `say`. On a yes, edit `hooks.js` directly.

## Stand-ins for Christian to rewrite (every one is marked `(Stand-in.)`)
- The NEXT chapter line: "The Mill's *n*th floor is open, in the Fig Tree basement."
- The five "who'd know" lines (`KNOWS`), each with a Christian fallback.
- "The *n*th floor is open now. Whenever you want it; no hurry."
- The end line after Chapter 8.
- The door line about three, the "a little green" line, and the after-loss line, along with the short "Danny at UMA, maybe." pointers (`SHORT`).
- The new "Where next" join line.

## Safety
- **Saves:** nothing new is saved. Everything is read from `G.mill.done` and `G.party.joined`, which the game already keeps. The player is never moved. A save made without the flag loads with it at the same cell, and the reverse works too (tested at 1280 and 390).
- **Without the flag** the file is never requested, so the public game is unchanged.
- **How it hooks in:** through `extend` on `uxNext`, `millDone`, `millEnter`, `millLost` and `say`.

## For merging
- Fold the order into `uxNext` itself.
- Add the companion line in `millDone`, and the size and level lines in `millEnter` and `millLost`.
- Change the join line in `hooks.js`.
- Remove the `say` rewrite.

## After judging (round 26)
- **Judged** by the coordinator from both drafts' test runs and screenshots (the judging agent was cut off by the usage limit before it scored them). This draft won: guidance comes at the moment it matters (the basement door, a loss, a freed chapter) and from the friend who'd know, and every line leaves the choice to the player ("your call", "no hurry").
- **Folded in from the other round 26 draft:** a **"Where to next?"** choice in Christian's counter menu, before "Just browsing", shown once Chapter 1 is freed. He says where the next friend is (for example "Danny's at UMA, the martial arts gym.") or which Mill floor is open, adding the three-of-us line when only two can fight; at the end, "Nothing's running down there now. Go see the town." All are stand-ins. So the player can also ask for guidance instead of only being told.
- **Tested:** at 1280 and 390, with and without the flag. The choice appears only with the flag, and gives the friend line plus the three-of-us line with two fighting, and the second-floor line with three. 0 page or console errors.
