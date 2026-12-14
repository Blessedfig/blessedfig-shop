# r7-world-inner: the Palace block's south side on a December evening (World Builder Inner (formerly South), round 7)

Hidden draft. Flag: `/unwritten/?draft=r7-world-inner`. The code is in `unwritten/js/drafts/r7-world-inner.js`. No image file is added, changed or replaced, so nothing goes to `assets/originals/`. Nothing is written to the save. The door's state lives in localStorage `unwritten-draft-r7-world-inner` (wrapped in try/catch). Without the flag the file never loads: `DRAFT_SOUTH_R7` is undefined and `drawBuilding` keeps only its core extensions, which was checked.

## What it fixes
Testers saw these problems on the south side of Fifth's 700 and 800 blocks:
- only roofs were drawn, lifted by their wall height over the sidewalk and the parking lane;
- there were no faces and no sidewalk;
- stepping onto a roof walked you into the shop;
- the Palace's marquee and PALACE sign hung in the roadway;
- labels sat on the marquee.

The cause is the camera. It looks north, so a front that faces north is hidden, and the roof covers the ground in front of it.

## The rule: the south row folds up to face the street
This is a consistent restyle of one whole set: all 22 north-facing fronts on the south side of Fifth, from Edison to Superior. It covers every odd 7xx and 8xx address whose wall stands on the south sidewalk, including 801. Nothing outside the set changes, except the evening light and the snowbanks described below, which apply to both rows of the two blocks alike.

1. **The face.** Each front is drawn standing on the curb line of its own sidewalk. The curb line is Fifth's OSM centre line (958.75) plus half its width (2.425 tiles), which puts it at y 961.175.
   - It keeps its real width, x position, wall height and door x.
   - It is painted by the same function that paints the north row and the front cards (`wallDetails`), with the same survey colours, windows, awnings and sign bands. Pixel size, palette and outline are the same.
   - It gets the north row's finish: the eave shadow `rgba(0,0,0,.28)`, the base line `rgba(0,0,0,.45)`, 2 px `#1c1618` wall ends, and the parapet edge (6 px `#1c1618` with the roof's light line, `shade(roofCol, .35)`, inside it).
   - Above the face is a 1 m sliver of its roof.
2. **The sidewalk stays open.** The strip between the face and the real wall is now visible and walkable. People and the kid stand in front of the faces, as on the north side.
   - The faces sort at the curb line, so anyone out in the street is behind them.
   - A face turns see-through over the kid, like any building.
3. **The real building is unchanged.** It keeps its footprint, collision, back wall and roof. Only the part of the roof that hung over the street is cut away (the cutaway convention). The cut gets the parapet's ink and light line.
4. **Doors.**
   - Walking up into a shop's face from its sidewalk goes in by the real door, but only in the door's own column (fixed after judging: every face cell used to send you in). It was tested from all 74 sidewalk columns, 717 to 790: Up enters at exactly the door columns and nowhere else. 727 (Kastawayz) and 735 (813, Flowers From The Heart) enter only by walking down, as in the public game.
   - Walking up anywhere else steps into the parking lane, so the sidewalk is never sealed.
   - Walking down into the real doorway still works.
   - A doorway mark sits on the cut line at each real door.
   - Pressing A on a face away from its door shows the shop's name and front card, with "The door is a few steps along." It never sends you in.
5. **Signs.** The Palace's face shows:
   - brick, with the doors in the middle;
   - a one-sheet case on each side, using palace.js's own two posters;
   - the marquee over the doors, with the same colours, bulbs and two titles the game already shows;
   - the PALACE sign standing on the marquee and rising past the parapet.

   The old marquee and its night glow, which hung over the roadway, are gone.
6. **Labels.**
   - Each label sits above its face.
   - The Palace's label is set by hand after the others, always whole. It goes above the PALACE sign; if the sign runs off the top of the screen, it goes beside the sign on whichever side has room.
   - While the arrival banner ("NEW PLACE") already names the Palace, its label waits.
   - A neighbour's label (Kastawayz, the 819 Flowers From The Heart front) never sits on the Palace's face. If moving it would push it off the screen, it waits until you walk nearer.

**What this costs in truth:** the painted face stands about 4.3 m (one sidewalk's width) north of the real wall. This is a projection rule, like the 3/4 view itself. No footprint, door cell or collision moves. If Christian dislikes it, the alternative is the cutaway alone: open sidewalk, no faces, with the faces shown only on the front cards.

## Evening life (stage 1)
- **Window light, both rows alike.** After dusk, display windows (`#1e2a3e`) light up through the game's own window light. About 62% light in the evening and 18% late at night, the same rule as upstairs windows.
- **Spill.** Each lit window throws a faint warm spill onto its own sidewalk.
- **Snowbanks.** In snow season, shovelled banks run along both curbs: 2 px pixel runs in three snow tones, with gaps at every door.
- **People.** They wear the game's own winter sheets (`winter_ew`, `winter_m`, `winter_w`, `winter_em`; in other seasons the matching townsfolk sheets).
  - A line of three waits at the Palace, facing the doors.
  - Two people walk the 800 block's south sidewalk and wait for you rather than walk through you. Push into one and they step off the curb into the parking lane for a moment to let you by.
  - The line keeps its place, but you can always pass it through the parking lane: walk up at any column that isn't a door.
  - All of them are solid, and each has two lines.
- **Lenses, through what people do (all stand-ins):**
  - a churchgoer who comes to a picture every Christmas after church (Christian and Catholic);
  - a man who buys two unreachable hours and "picks his own stories" (consumerist and postmodern);
  - a woman for whom "the walk home is real either way" (Stoic and secular);
  - an old man who misses busier nights (traditionalist).

## The door for the Stories side: the fourth shadow and the fallen letter
- **What you see.** At the end of the Palace line, in the marquee light, there is one more shadow on the snow than there are people. It is long and patient and person-shaped, and nobody is standing in it. It is stronger after dusk and faint by day.
- **The fallen letter** (folded in from the rival's best idea). One changeable marquee letter, an O, lies face up in the snow just past the shadow: a cream card with an inked edge and a rim of snow, drawn like the marquee's own board. Up on the marquee the moon is missing its O ("A TRIP TO THE M ON").
  - Pressing A on the letter offers the same record.
  - The true number puts the letter back (the board reads whole again).
  - The nicer story drops another letter, the Y of ROBBERY, which lands beside the first.
- **How to reach it.** Stand on the sidewalk east of the line (cell 736, 961), face left (west) and press A for the shadow. Stand at 737, 961, face left and press A for the letters.
- **The menu:**
  - **Count the line:** "Three people in coats. Four shadows on the snow."
  - **Read the lot's own record:**
    - The lot belonged to the city clerk. His store burned in 1891 with the city's records, because "the city did not own a safe".
    - The Palace bought the clerk's lot in 1913.
    - It opened on Christmas Day 1913.

    Then: "How many seats did it open with?"
    - **700** is true. Reality acts: the shadow draws back into the marquee light until it is only the marquee's edge. Three people, three shadows. This is saved.
    - **1,100** is a true number from the wrong place (the Opera House): "True, just not here." Nothing changes.
    - **Room for everyone** is a nicer story. It feeds the shadow, which lies longer (`len` +0.2, up to 1.6), and drops a second marquee letter. This is the cost of lesser fictions.
  - **Leave it.**
- **Hooks** (`window.DRAFT_SOUTH_R7.door`):
  - `.hooks`: push `fn(state, 'look')`; any lines it returns replace the look;
  - `.drawHooks`: `fn(x, y, len)` draws over the shadow, in world px;
  - `.owner`: whose shadow it is;
  - `.len`: 0 to 1.6;
  - `.solved = false` re-opens it, for a drift stage.

  The pull for the Stories side: a figure that has stepped out of the projector light and is waiting to be let in, in a town whose own records once burned.

## How to reach it
1. Open `/unwritten/?draft=r7-world-inner`. In December the snow look is on already; at other times add `&season=snow`. Add `&sun=-8` for evening.
2. NEW GAME, then EXPLORE TOWN (or THE STORY). You start at the Fig Tree corner.
3. Cross Fifth to the south side. The 800 block runs to the left (west): Simply Vintage, the Flowers From The Heart fronts, then the Palace with its line.
4. The 700 block (Respawn, CR Realty, Be U and others) is right (east) of Clermont.

## Sources
- Fifth Avenue's centre line and width: the game's OSM vectors (`VEC`, '5th Avenue', w 4.85 tiles).
- 1891 fire and the city's records: *Weekly News Item*, Dec. 12, 1891, p. 5 (claude/fifth-avenue-history.md).
- The clerk's lot bought for the Palace: *Antigo Daily Journal*, May 17, 1913, p. 1. In-game the owner is unnamed; the history doc names him.
- The Palace opened on Christmas Day 1913 with 700 seats: ADJ, Dec. 20, 1913, p. 1; WNI, Dec. 26, 1913, p. 1.
- The Opera House's 1,100 seats (1904): the history doc and the game's own Opera House sign.

## Questions for Christian
1. Do you accept the fold-up rule (faces at the curb, sidewalk open)? Or would you rather have the cutaway only, with faces on the front cards?
2. Should the rule spread to every north-facing storefront in town (the 500, 600, 900 and 1000 blocks), as one complete set?
3. The Palace line, and its four stand-in voices: keep them, rewrite them, or line them up only on evenings?
4. The fourth shadow and its text are stand-ins. Whose shadow is it, if anyone's? That is the Stories side's call, or yours.
5. The record calls the lot's 1891 owner only "the city clerk", because the rule is that private owners are never named. The papers and the history doc name him (a public official of 1891, long dead). May the game name him, or should it stay "the city clerk"?
6. 801 (the Dawley corner) folds as the game's "garage". If the building there came down in 2026, say what stands there now.

## Art waiting (for when ChatGPT is reachable)
None is needed. If you want drawn tiles:

> "1994 Super Nintendo JRPG (Final Fantasy VI style) front elevation tile set on flat magenta (#ff00ff), 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading, 8 px per metre: a 17 m wide red-brick 1913 small-town movie theatre front (#9a4a36 brick), centred triple glass doors, a lit marquee 12 m wide with a cream letter board and a bulb border (blank board, no letters), a 2.2 x 9.5 m red vertical blade sign with a bulb border (blank, no letters), two poster cases, and two upstairs windows west of the sign. The same set at night with warm-lit windows. No text, letters or logos."

## Tests (Dec 13, re-run after judging; Python Playwright and Chromium, desktop 1280x800 and phone 390x844 with touch)
- **The judges' repro:** NEW GAME, Down 6 to (750, 961), Left 3 to 747, then Up. You step into the parking lane instead of entering the 801 garage. This was checked on both sizes.
- **Up from every sidewalk column, 717 to 790:** it enters only at the door columns; extra entries: none.
- **The whole south sidewalk end to end by key presses,** Edison to Superior on both sizes. You reach 790 with no unwanted entries. Two detours through the parking lane were needed (the queue and a walker); nothing got stuck.
- **The fallen letters:** one O by default; after "Room for everyone", an O and a Y, with the gaps on the marquee; after 700, none, and the board is whole.
- No page errors, no console errors, and no loop errors, flag on or off, by day and by evening.
- Doors:
  - up into the Palace goes to `palace`;
  - up into 819 and down into its real door both go to `room375`;
  - up into Respawn goes to `respawn`;
  - up into CR Realty goes to `room379`;
  - A on a face shows that shop's look.
- The line blocks the kid, and each person gives two lines in turn.
- The fourth shadow: count, record, 1,100 (no change), "Room for everyone" (len 1.2), 700 (solved, saved, shadow gone).
- The save holds the same keys as the public game.
- A selection of before/after shots (resized to 1000 px wide to keep the site small) is in `unwritten/assets/drafts/r7-world-inner/before-after/`: desk evening at the Palace sidewalk, the 800 block, the fourth shadow and the two fallen letters; desk day on the 700 block; phone evening at the Palace and the 800 block.

## Known weaknesses
- The faces stand one sidewalk-width north of the real walls (the projection rule above).
- The roofs behind the sidewalk are large, plain snowy slabs.
- At night the Palace's sign glow (palace.js's own) washes its letters.
- 727 and 735 can't be entered by walking up (their room doors register only from below), so they behave as in the public game.
- Parked cars in the south parking lane, where there are any, are hidden behind the faces.
