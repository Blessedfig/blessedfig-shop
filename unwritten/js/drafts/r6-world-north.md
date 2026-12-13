# r6-world-north: Fifth Avenue, one winter look (World Builder North, round 6)

Hidden draft. Flag: `/unwritten/?draft=r6-world-north`. Code only: `unwritten/js/drafts/r6-world-north.js`. No image file is added, changed or replaced, so nothing went to `assets/originals/`. Nothing is written to the save. The only state is the door's, kept in localStorage `unwritten-draft-r6-world-north`.

## What it is
A restyle of four **whole sets**, done in code, so Antigo in snow reads as one crisp 1994 pixel-art winter town by day and by night. Each set changes for every member, all over town, not just on Fifth. Real geography is untouched: every footprint, street and landmark is where it was. Only the way each one is inked and shaded changes.

| Set | Before (public game) | After (this draft) | Match or diverge |
|---|---|---|---|
| **Building ink**: all roofs (flat, parapet, pitched, hip, gambrel, dormers, gables), wall corners, wall feet | Flat roofs outlined 4-6 px in soft #1c1618 (`(parapet?5:3)+1`), pitched roofs 3 px, wall corners 2 px, wall feet with no ink; anti-aliased edges on fractional corners | One **1 px #1a1410** line set pixel by pixel. Building corners are rounded to whole pixels first, so the fills meet the ink with no soft edge. The roof's own tones sit inside the ink | Diverges, applied to the whole set |
| **Bare trees** (every deciduous tree in every bare phase: Nov `bare`, Dec–Mar `snow`, Mar–May `spring`) | Smooth vector branches, fractional line widths, a 0.1-alpha haze ellipse | Pixel art from the same seed at the same canvas size: a 3-tone bark trunk and limbs with a 1 px ink outline, 1 px twigs, 1 px of snow on top of each limb (snow season only), no haze. Evergreens in `bare` and `spring` are redrawn on the same rules without snow, so no smooth tree stands beside an inked one | Diverges, applied to the whole set |
| **Evergreens in snow** (every conifer in the snow season) | The summer tree with every 7th diagonal pixel turned white, giving stripes | Redrawn tier by tier on whole pixels: 1 px ink edge, 3 greens lit from the upper left, a shade row under each lip, and snow in clumps on the slopes and lips | Diverges, applied to the whole set |
| **Ground shadows**: townsfolk (both sheet systems), birds, deer and squirrels, trees, boulders, and every small oval shadow | Anti-aliased ellipses in four different tones (.2, .22, .25 and .09) | One crisp pixel oval in one tone, `rgba(12,16,10,.26)`, the same tone as the buildings' own shadows. Bare trees cast only a small, flat trunk shadow (ry ≤ rx/2) | Diverges, applied to the whole set. **The kid's shadow is left alone** (its own proposal) |

| **Awnings in snow** (every awning: the scalloped awnings of north-facing fronts and the sloped wall awnings of south-facing fronts, whatever file gave them their colour) | No snow | Scallops: pixel half-discs with their top 2 rows #eef3f8. Wall awnings: 2 px #eef3f8 along the top edge, broken #b8c8d8 row under it | New winter layer on the whole set (first version reached only some awnings; fixed) |
| **Vapour from flat-roof heating units** (snow days; folded in from World Builder South) | None | About two in three units (by a fixed hash per unit) breathe 2 small rising puffs: 1 px #1a1410 ink, #c4ced8 body, #e6ecf2 light, one #ffffff glint; no alpha haze. A unit the game clips off its roof outline doesn't breathe | New winter layer on the whole set |

The wall foot is now exactly **one 1 px #1a1410 line**: the old 3 px rgba(0,0,0,.45) band from buildings.js is suppressed under the flag.

There is also a small winter touch under the same rules:
- **Icicles** under the eave that faces us on every pitched roof: 1 px wide, 1 to 4 px long, in three tones (#f2f6fa, #c4d6e6, #8aa2b8).
- (Awning snow is now its own set, in the table above.)

## The restyle rules (for all later art)
1. **Ink.** Building, prop and tree outlines are **1 world pixel of #1a1410**, never thicker and never anti-aliased. A building's ink sits on the polygon's inner edge pixel.
2. **Whole pixels.** Building corners are rounded to whole world pixels before filling. Lines are set as runs of whole pixels (Bresenham). Filled arcs on buildings (roof units, awning scallops, arched windows) are pixel discs.
3. **Three tones lit from the upper left.** For roofs:
   - parapet: a 2 px cap in the roof's light tone, then a 1 px shadow ring in the roof tone −0.3 on the inner top and left sides only;
   - flat roof without a parapet: a 1 px light ring;
   - pitched roof: a 1 px light ring and a 2 px ridge cap.

   Bark is #7a6048, #54402e and #3a2a1e (light on the left). Pine needles are #3a7442, #245030 and #163420. Snow is #f2f6fa (lit), #c8d6e4 (shade) and #9cb0c4 (deep).
4. **Snow lies on top.** It goes only on surfaces that face up: the top pixel of a limb, the slopes and lips of a pine tier, awning tops and roof fills. It falls in clumps, never as a second outline or as stripes.
5. **Vapour and other moving winter details** are drawn on whole pixels with the 1 px ink, in three tones, never as alpha haze.
6. **One shadow tone** for everything that stands on the ground (except the kid): `rgba(12,16,10,.26)`, as a pixel oval.
7. **Scale.** World art is 1 world px per art px (the townsfolk sheets are 1.33). The palette is the game's own: no new hues beyond the snow and bark tones above.

## How to reach it
1. Open `/unwritten/?draft=r6-world-north`. Before Dec and after mid-March, add `&season=snow` to preview. Add `&sun=30` for day or `&sun=-18` for night.
2. NEW GAME, pick a hero, then EXPLORE TOWN (or THE STORY).
3. Step out of the Fig Tree onto Fifth Avenue. The roofs of the 700 and 800 blocks are right there.
4. For trees: Kingsbury Park (just east, past the library), Lake Park or City Park East.

## The Daimon door: "the line that kept going"
- **What you see.** One roof on Fifth was missed. **737 Fifth Avenue**, the unnamed storefront across from the bank corner, keeps the **old soft, heavy ink**. At its north-east corner the line doesn't stop. It lifts off the parapet and runs out over the roof snow in smooth cursive loops, ending in a blot. In the newly crisp town it is the one thing drawn by a pen rather than set on the grid: writing, visibly not the world's own hand. You can see it from the north sidewalk, day and night.
- **What you do.** Face its wall from the sidewalk and press A. You get a short look (stand-in), then four choices. After the first look, the shop's own entrance (the door cell, x 756) goes straight inside as in the public game; the two wall cells beside it keep the look and its menu:
  - **Read the block's own record.** The real past: hardware in 1889 and 1904, gents' furnishings in 1909, a confectionery in 1919; the Odd Fellows' hall at the Clermont corner, where a congregation held Sunday services in 1916–18; a pharmacy in 1996. Reading it pulls the loops back toward the corner. They don't vanish (stage 1, reversible; reality is the weapon).
  - **What is it, though?** Three readings, each answered evenly and none rewarded:
    - "a slip of the pen": the practical or Stoic answer, *the walk still needs shoveling*;
    - "somebody's hand is in it": discernment, *test a sign before you trust it*, shared across the Abrahamic traditions;
    - "everything here is drawn": the postmodern answer, *who's holding the pen, and would you know?*
  - **Go inside.** The building's normal room, unchanged.
  - **Leave it.**
- **Hooks for the Stories side** (`window.DRAFT_NORTH_R6.door`):
  - push `fn(state, 'look')` onto `.hooks` (a non-null array of lines shows instead);
  - set `.text = 'SOME WORDS'` and the pen writes those words over the roof snow in a smooth italic hand;
  - set `.tail` (0 to 1.6) for how far the line has run. A drift stage can lengthen it; real knowledge shortens it.
- **Sources** for the record, from claude/fifth-avenue-addresses.md:
  - the Sanborn tables for 737 (B2 = brick, two stories);
  - ADJ, Sept. 30, 1916, p. 4 (services in the Odd Fellow hall, corner Fifth and Clermont);
  - ADJ, Nov. 4, 1996, p. 18 (pharmacy at 737).

  Nothing is said about 737 today, and no owner or business is named.

## Lenses and traditions
- The restyle itself takes no side.
- At the door, the three readings give the Stoic or secular-practical voice, the religious voice (discernment, which Catholic, Evangelical, Orthodox and Reform Jewish, and Muslim traditions each teach in their own terms) and the postmodern voice equal length, and none is rewarded. What the game rewards is an action: reading the real record.
- The record itself carries faith as plain history: a congregation without a church building yet, meeting upstairs in a lodge hall.
- Traditionalist reading: the old ink is kept, not erased, and it is the past (the record) that calms it.
- Techno-Puritan reading (no mysticism, check what the machine shows you): "test a sign before you trust it" is their own rule too.

## Christian must decide or write
1. **Yes or no to each set separately:** building ink, bare trees, snowy evergreens, shadows, and the icicles and awning snow. They are independent.
2. **All the door's text is a stand-in.** Christian may also prefer a different building for the door, or none on Fifth.
3. **Next sub-sets under the same rules:**
   - bare trees in Nov and spring;
   - leafy trees in summer and fall;
   - props (lamps, boulders, the pool, the propane tank, all still anti-aliased);
   - the Fig Tree's painted front arcs (pixelized here as part of the building set; Christian should look at them).
4. **For the automatic lane** (public game bug, found while building): sky.js `bareTree` (~line 357-372) can throw `IndexSizeError: The major-axis radius provided is negative` from `g.ellipse(cx, cy, r * 0.9, ...)` when a tree's canvas is narrower than 8 px. Fix: `Math.max(0, ...)` on the radii. Under the flag the draft's own bare tree replaces that path, so it never throws there.

## Art waiting (for when ChatGPT is reachable)
None is needed for this draft. If Christian wants drawn tiles to follow these rules, here is a prompt:

> "1994 Super Nintendo JRPG (Final Fantasy VI style) top-down 3/4 town tile sheet on flat magenta (#ff00ff): 4 bare deciduous winter trees and 4 snow-laden spruces of different heights, 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading lit from the upper left. Bark #7a6048/#54402e/#3a2a1e, needles #3a7442/#245030/#163420, snow #f2f6fa/#c8d6e4/#9cb0c4. Snow only on upward-facing surfaces, in clumps. No text, no logos."

## How it hooks in
The draft wraps the canvas's path, fill, stroke and fillRect calls only while `MODES.walk.draw` runs (the town). It puts the browser's own methods back after every frame, so rooms, battles, menus and the map draw exactly as in the public game. When merged, these rules belong directly in buildings.js and sky.js.

## Tests (Dec 13)
- Playwright desktop 1280x800 and phone 390x844 (isMobile, hasTouch), EXPLORE TOWN and THE STORY, day and night: no page errors and no console errors.
- Door flow tested on both: look, record (tail 1 → 0.45, saved), the readings, go inside (the normal room), leave. After the first look, the door cell enters directly and the side cells show the look.
- Seasons tested: `snow` and `bare`, each by day and by night.
- The canvas methods are native between frames and inside rooms.
- A walk along Fifth is not blocked.
- Without the flag: `DRAFT_NORTH_R6` is undefined and ctx is not patched. The before shots are the public game.
- Frame time with the flag is within noise of the public game (about 20 ms per draw headless in both).

## Screenshots (/tmp/claude-0/r6/r6-world-north/)
- **Side by side**, before on the left and after on the right: `side-{desk,phone}-{day,night}-{fig,700e,800w,door,park,lake,citypk}.png`.
  - fig is the Fig Tree at Fifth and Clermont;
  - 700e and 800w are the 700 and 800 blocks;
  - door is 737 Fifth;
  - park is Kingsbury Park; lake is Lake Park; citypk is City Park East.
- Raw shots: `before-*.png` and `after-*.png`.
- Bare-phase side-by-sides: `side-bare-{desk,phone}-{day,night}-*.png`.
- Tree sprite sheets: `trees-pair.png` (snow) and `trees-bare-pair.png` (bare).
- Vapour and icicles: `vapour-roofs-desk.png` and `vapour-roofs-phone.png`.
- Door: `door-ask-phone.png`, `door-look-desk.png` and `door-after-read-desk.png`.
