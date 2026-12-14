# r11-world-inner: Antigo Lake, frozen, on a December Saturday (round 11, World of Antigo)

Hidden draft. Flag: `/unwritten/?draft=r11-world-inner`. Code: `unwritten/js/drafts/r11-world-inner.js`. No image file is added, changed or replaced, so nothing goes to `assets/originals/`. Nothing is written to the game's save.

The draft keeps its own state in localStorage `unwritten-draft-r11-world-inner`:
- what you've learned, who you've told, and the hole nobody drilled;
- every read and write is wrapped in try/catch;
- it is tied to the save it was played in (`G.started`), so a NEW GAME starts it fresh.

It runs only in the snow season. The real clock gives snow from mid-December; preview with `&season=snow`. Out of season it does nothing, and the ride and the lake are as the public game has them.

Without the flag the file never loads (checked): `DRAFT_R11B` is undefined and no extension comes from a draft.

**Every line of story and NPC text is a stand-in for Christian to rewrite.** Each is marked `(Stand-in.)` in the code, and the game strips the mark in view. "The hole nobody drilled" is a working title. Nobody real appears: the old angler, the dad and his daughter, the man with a bucket, the senior on the shore and the woman on the path are all invented. The grandfather who cut ice is invented too.

## What it answers
The survey found that PLACES > Antigo Lake set you on a lawn among trees with no ice in view, and that the lake was one of the deadest places in town.

This draft makes the middle basin of the lake, south of Lake Park, a frozen place people use on a December Saturday. It also shows what the lake means to each of them.

## How to reach it (from NEW GAME)
1. Open `/unwritten/?draft=r11-world-inner&season=snow`.
   - **Everyone out (a Saturday after lunch):** add `&day=sat&hour=13.5`.
   - **Other times:** `&hour=` (0 to 24) and `&day=` (sun to sat) preview any hour and weekday, as the r9 and r10 drafts do. `&hour` also moves the sun.
2. NEW GAME, then EXPLORE TOWN or THE STORY.
3. **Ride in:** press M for the map, M again for PLACES, choose Antigo Lake, then A. You land on the Lake Park shore, facing the ice.
   - This is the draft's own way in. It overrides wherever the ride would stop, so it doesn't depend on this round's GIS fix.
4. **Or walk:** go to Lake Park, the lawn north of the lake between the Hudson Street bridge and the road to the east. Walk down to the shore.
5. **What you see on arrival** (desktop shows most of it; a phone shows all of it):
   - the senior on the shore at your left;
   - the woman on the path at your right;
   - one step left and below you, the round hole nobody drilled;
   - below, the red shack and the old angler.
   - Walk down the packed trail to reach the father and daughter's tip-ups and the man with a bucket.

## 1. The ice (world design, draft only)
- **Where you can walk.** In the snow season you can walk on the middle basin's ice: water cells east of the Hudson Street bridge and west of the road at x 985, south of Lake Park.
  - Only you walk on it. The town's own wandering walkers stay ashore.
  - You can't walk on the narrows by the bridge, where the water runs under it, or on the small roofed footprint the map has on the water (see the questions).
- **Thin ice at the narrows (folded in from the rival draft after judging).** On the three water columns just east of the Hudson Street bridge (cells x 912-914), the ice turns wet grey, then darker, then open water running down the bridge's side where the deck is (y 926-937).
  - It is drawn under the 1994 rules: flat bands, whole pixels, a 1 px ink edge on the open water, and two ripple dashes that move with the current.
  - Walking into it, or looking at it, stops you short with a stand-in line and the DNR's rule: "avoid inlets, outlets or narrows that may have current that can thin the ice" (DNR ice-safety page).
  - Whether that water really stays open in December is a guess for Christian. The DNR rule is the source; the state of this narrows is not.
- **What's drawn** (code only):
  - packed boot trails from the shore out to the anglers;
  - drilled holes, each with its ring of auger shavings, slush and a knee print. They are open while someone fishes them and skinned over otherwise.
  - old holes from earlier days, skinned over, with their shavings frozen grey. These are there at every hour.
  - a red flip-over portable shack on its sled tub;
  - three tip-ups whose orange flags spring up;
  - a five-gallon bucket.
- **Looking at the ice** gives the lake's record once: Kellogg's Pond behind a mill dam on Spring Brook, the Fourth Avenue dam rebuilt in 1936, three basins, about thirty acres, and the city drawing it down over winter so spring doesn't flood. After that it gives a short line, a different one at night.
- **What isn't here, on purpose:**
  - No skating on the lake today. There was a big rink in the 1950s and 60s, and the old angler remembers it, but I found no source for skating there now.
  - No four-wheelers, though the 2015 story mentions them.
  - Nothing at night: the DNR advises against travelling on ice at night. The anglers leave before dark, and the shack goes home with its owner.

## 2. Who is out, and when (all stand-in hours; invented people)
| Who | When | What they do |
|---|---|---|
| Old angler (Catholic, tradition) | Sat 7:30-3:30 (then the Saturday evening Mass); weekdays 8-2; not Sundays ("for the grandkids") | Jigs perch beside his red shack over the same hole he has fished for forty-some winters |
| Dad and daughter (secular) | Sat 9:30-3:30, Sun noon-3:30 | Three tip-ups. Flags go up at random (every 35 to 90 seconds). She runs, he walks. "Phone's in the truck. Rule." |
| Man with a bucket (Muslim) | Sat and Sun 8-11:45 (home before the noon prayer) | Jigs; keeps "what we'll eat, no more"; borrows the old man's auger on Saturdays and brings his wife bread (on Sundays, when the old man isn't out, he says he brought his own) |
| Senior on the shore (novelty, "anywhere") | Sat 1-4:30; weekdays 3:30-4:45, after school | Applying to colleges at least four hours away; "Nothing from here goes anywhere." |
| Woman on the path (Lutheran) | Every day 1:15-2:15, while her mother naps | Walks down to tell her housebound mother what's on the lake |

- **Saturday is the full day.** A weekday morning is the old man alone. After school it's the girl on the shore. At night the lake is empty, and only the round hole is lit.
- **The flags.** Get to a raised flag first and choose:
  - "Let her pull it" (offered first);
  - "Pull it yourself";
  - "Leave it".
- **What comes up:** nothing (a wind flag or a thief), perch, bluegill, crappie, a little northern (back it goes), or a trout from Spring Brook (back it goes).
  - There is no reward and nothing to grind.
  - The thirty-inch northern the girl wants never comes.

## 3. What the lake means (minds changing through real exchanges)
- **The old angler and the girl on the shore (the pair).** Carry what each said to the other, in any order, on any days.
  - **His side:** "Who cut ice here?" His grandfather cut ice on this pond for the ice company: over eight thousand tons in 1932. The railroad took it north by the carload to Watersmeet and cooled its cars with it.
  - **Her side:** "Nothing from here goes anywhere."
  - **Tell her:** "So the lake left." She gets up to ask him how he keeps a hole open: "I want to know how to do one thing here before I go."
  - **Tell him:** "I never went anywhere. Forty-some winters in this one hole … tell her I said go."
  - **When both are told and both are out,** they meet at the red shack. He hands her the skimmer, then drills a second hole where he has never fished ("Somebody ought to try the next one"). She is still going; "The ice goes too. Comes back every winter."
  - Neither says the other was wrong.
  - Afterwards she jigs beside him on Saturdays, at the new hole.
- **The woman and her mother.** She always tells her mother "same as always", and her mother always says, "That's not what I asked."
  - She asks what's out there. The answers you can give: "Same as always", "Lots of shacks, everybody out" (the nicer story; she doesn't write it down), and, only once you've been out on the ice yourself, what is actually there right now ("One red shack, three people on the ice, a flag went up"). The last is counted live from who is out and what you saw.
  - She writes the true one on the back of her hand. From then on she stands at the edge of the ice and counts for herself.
- **Other lines:**
  - **Her parents' argument, both sides:** "Fishing is a cruel way to spend a Saturday" against "the only quiet he ever got". They had it for fifty years.
  - The girl's grandma "says I'll come back. Everybody's grandma says that."
- **Lenses, each through what people do:**
  - **Catholic:** the old man leaves the ice for the Saturday evening Mass in his fishing clothes.
  - **Lutheran:** Luther's evening prayer, said with her mother, then "the lake again, slower".
  - **Muslim:** the catch of the water is lawful (Qur'an 5:96, paraphrased); keep only what you'll eat; go home for the noon prayer.
  - **Secular:** the dad keeps his phone in the truck and gives his daughter the Saturdays his own father never had.
  - **Tradition and novelty:** the old man and the girl, and each one moves.
  - **The critic:** the mother.

## 4. The door for the Stories side: the hole nobody drilled
- **What you see.** One step left and below the landing spot, beside the trail: a perfectly round hole in untouched snow.
  - It has no shavings, no slush, no knee print and no tracks.
  - It is lit from below: a string of lights, a warming house, skaters going round.
  - At night it is the only light out on the lake: a warm rim and lights, drawn over the night tint in flat pixels.
- **The choice.** "Leave it" comes first, so mashing A never feeds it (checked: ten A presses, fed stays 0).
  - **Look in.** A round panel shows the rink: always the fifties, always Saturday night, nobody falls, nobody goes home, nobody is cold. "You notice you've stopped feeling your hands." **The cost:** another lit hole opens in the ice. The next person you've met walks out to it and stands over it, looking down (the girl on the shore, then the woman, then the dad).
    - Each sees their own wished-for place: a city she's never been to; her mother young and skating; his own father with a rod.
    - With the dad staring, his daughter watches three flags alone: "Dad? DAD. Flag!"
  - **"That's the old rink."** True: there was a big rink on this lake in the fifties and sixties. But it isn't what's here, and "the lights brighten, the way a story does when you agree with it." It costs the same. A true fact used as nostalgia is the lesser fiction here.
  - **"Something's off."** Offered until you have looked at a real hole up close. It costs nothing and points you to the real holes.
  - **"Nobody knelt here."** Offered once you've looked at any real hole, at any hour: the old ones are always there, and the old angler also shows you his. **Reality acts:**
    - "Every hole on this lake has somebody's knees beside it … This one was never cut. It was told."
    - Then the cold does what it does to any hole nobody keeps open: it skins over, then again, and snow sifts in.
    - Every lit hole closes.
    - Each person who stood over one comes back with their own recognition, the next time you talk to them:
      - the girl: "That wasn't anywhere. That was nowhere with the lights on."
      - the woman: "Mom never skated in her life. She was scared of ice."
      - the dad: "Flag. Right. FLAG. I'm right behind you."
- **Never on the clock.** The true answer needs only your own look at a real hole, and those are on the ice at every hour of every day (checked at 9 p.m. on a Tuesday, alone). People make it richer, but nothing in the door depends on them.
- **Why this door:** writing itself as nostalgia. It is a perfect telling of the lake ("the lake the way somebody would tell it") that pulls people out of the cold, real afternoon they are in. The cure is your own recognition of what a real hole looks like: somebody's knees beside it.
- **Hooks** (`window.DRAFT_R11B.door`):
  - `.hooks`: push `fn(state, 'look')` and return lines to replace the look;
  - `.drawHooks`: push `fn(px, py)` to draw over the hole in world px;
  - `.fed`: 0 to 3;
  - `.solved`;
  - `.reopen = true` opens it again for a drift stage;
  - `.cell`: the hole's cell.
  - Also exposed: `DRAFT_R11B.clock()`, `.present(id)` and `.ice(x, y)`.

## The art rules (a new sub-set: the lake in winter)
All of it is drawn in code on the town's 32 px cell. It covers the trails, holes, shavings, knee prints, the shack, the tip-ups, the bucket, the jig rods, the round hole, the look-in panel, the girl's alarm mark and the people's flat shadows. Every piece follows the same rules:
- 1 px `#1a1410` ink round solid pieces;
- flat fills in three tones;
- whole pixels only (circles are stepped row by row);
- no alpha, no gradients, no arcs.
- **No letters or logos.** The girl's "!" is a white mark with a red bar and dot drawn as plain pixels.

**Palette:**
- ice, sampled from the game's own winter water: `#ccdce8`, `#ecf2f8`, `#a8bccc`;
- packed snow: `#dde7ee`, `#b8c8d4`;
- shavings: `#8e9aa4`, `#b4c0ca`, `#6e7a84`;
- open water: `#1e2a36`, `#33465a`;
- shack canvas: `#c84a36`, `#a83a2a`, `#7a2618`, with `#e06048` on top;
- sled tub: `#2a2c34`, `#4a4e5a`;
- tip-up wood: `#9a6a40`, `#7a5434`;
- flag: `#e8862a`, `#c86a1a`, the game's street orange;
- bucket: `#e8e4d8`, `#c8c0b0`, `#f4f2ea`;
- the round hole: `#10182a` and `#26345a`, lights `#ffd860` and `#fff8c0`, and at night a `#d8b050` rim.

People are the game's own winter townsfolk sheets, used as given:
- `winter_em` (old angler), `winter_m` (dad), `winter_c` (daughter), `winter_w` (girl on the shore), `winter_ew` (woman on the path);
- `winter_m` again for the man with a bucket, with its red coat turned dark navy in code. Only the coat's dark, saturated reds move; skin, boots, scarf and outline are untouched, and no image file changes. So he is in the winter set without wearing the dad's coat. (The first version borrowed the summer `hiker` flannel; the judges flagged it under the consistency rule.)

Nothing else in the town is restyled.

## Sources
- **Antigo Lake today:**
  - Langlade County news, "Quietly, Antigo Lake growing great fish" (Antigo Daily Journal, Jan. 9, 2018), https://www.langladecounty.org/media-center/langlade-county-news/quietly-antigo-lake-growing-great-fish-2018-01-09/ :
    - three basins;
    - more anglers, especially through the ice; northern pike, perch, crappies;
    - two teens' 30-inch northern on a tip-up over the holiday break (names not used);
    - the city's winter drawdowns at the Fourth Avenue dam to cut spring flood risk, and the debate over whether they help or hurt the fish (lower water crowds fish into the deep pools);
    - the lake ringed by parks, trails and boardwalks.
  - Langlade County news, "Hard water fishing sure to beat blues" (Jan. 26, 2015), https://www.langladecounty.org/media-center/langlade-county-news/hard-water-fishing-sure-to-beat-blues-2015-01-26/ :
    - downtown, three basins, about 20 acres in winter;
    - bluegill, perch, crappies, northern pike, largemouth bass and trout (common, from Spring Brook);
    - portable shacks and four-wheelers on the ice, tip-ups and jigging.
    - (Its trout-season remark was dated 2015, so it isn't used; the dad's "those go back" is his own habit.)
  - Wisconsin DNR water detail, "Antigo Lake (Kellog Pond)", WBIC 1441100, https://apps.dnr.wi.gov/water/waterDetail.aspx?key=127833 : 32 acres; an impoundment of Spring Brook within the city, for flood control.
- **The lake's past:**
  - The Clio, "The Fourth Avenue Dam" (624 Fourth Ave), https://theclio.com/entry/139381 :
    - the Novotny dam of 1879; Kellogg's mill bought in 1883, so "Kellogg's Pond";
    - the present dam built in 1936 with FERA funds;
    - the city's skating area and warming house from the mid-1920s;
    - the ice company's 8,000-plus tons stored in 1932;
    - the Chicago & North Western shipping Kellogg's Pond ice to Watersmeet and cooling its cars across the north;
    - the 1936 New Deal work and the Hudson Street Bridge.
  - Langlade County news, "Ice skating, with a 3,000-year history, remains a great way to enjoy winter" (Feb. 2, 2015), https://www.langladecounty.org/media-center/langlade-county-news/ice-skating-with-a-3000-year-history-remains-at-great-way-to-enjoy-winter-2015-02-02/ : "the big rink on Antigo Lake" with a warming house, lights and music, drawing hundreds a day in the 50s and 60s.
- **Ice safety:**
  - Wisconsin DNR, ice safety page, https://dnr.wisconsin.gov/topic/OutdoorRecreation/activities/iceSafety.html : don't travel at night; avoid inlets, outlets and narrows with current; the DNR doesn't monitor ice thickness, so ask local bait shops.
  - Wisconsin DNR release of Feb. 20, 2026, https://dnr.wisconsin.gov/newsroom/release/118121 : "no ice is ever 100% safe"; ask local clubs and bait shops. Its shelter-removal dates fall in March, so the draft doesn't use them in December.
- **Words in game:**
  - Qur'an 5:96, paraphrased in the speaker's own words ("the catch of the water is lawful for you, food for you and for travelers").
  - Luther's evening prayer is named, not quoted.
- **The map:** the game's own tiles (TT) for the water and Lake Park, and its own `PLACES` entry for Antigo Lake.
- **Guesses for Christian (not sourced):**
  - every hour in the table;
  - whether the middle basin is where people fish;
  - when the ice is usually safe in December;
  - whether there is a Saturday evening Mass the old man would go to;
  - the red flip-over shack (a common kind, not a sourced one);
  - whether the water by the Hudson Street bridge stays open (the draft only keeps you off it; it draws no open water).

## Questions for Christian
1. **Where do people actually fish on Antigo Lake in winter?** Which basin, from which shore? The draft uses the middle basin off Lake Park.
2. **Is the lake usually safe by mid-December?** The draft has it frozen through the whole snow season.
3. **The small roofed footprint on the water** at about cells 951-953, 917-918, south of Lake Park: is it a dock, a pier or a shelter? The draft leaves it alone and keeps you off it, but in winter it reads like a shanty next to the red one.
4. **People.** Do the routines ring true: a retired angler on weekday mornings, a family on Saturday, someone who walks down every day? Are there real regulars you'd want (with consent, first names only)?
5. **Voices.** Every line is a stand-in, including the six people, the pair's exchange, the woman's report and all the door's text.
6. **The door.** Is nostalgia (the old rink) the right pull for this place? Is "That's the old rink" (true, but not what's here) a fair cost?

## Art waiting (for when ChatGPT is reachable)
None is needed to play. For a winter angler of his own instead of the recoloured `winter_m`, one prompt:

> "1994 Super Nintendo JRPG (Final Fantasy VI style) townsperson walk sheet, 4 columns x 4 rows (down, up, left, right; stand, step, step, breath) on flat magenta (#ff00ff), same pixel size and proportions as the attached winter townsfolk sheet, 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading: an adult man in an ice-fishing outfit: insulated dark green bib overalls over a grey hooded sweatshirt, a black knit cap, brown insulated boots, tan work gloves, a short jigging rod in his right hand. Feet on one baseline, left and right rows mirrored. No text, no letters, no logos."

## Tests (Dec 14; Python Playwright and Chromium, desktop 1280x800 and phone 390x844 with touch)
There were no page errors and no console errors in any run.
- **Without the flag:**
  - `DRAFT_R11B` is undefined, and `EXTENSIONS` lists nothing from a draft.
  - The four saves in `/home/claude/r11/saves/` load through CONTINUE and walk, with and without the flag. These are: explore start, the story with Christian joined, inside the post office, and the Story Mill after fight 1.
  - A save made standing on the ice loads without the flag (and with it) onto the nearest shore cell, by the game's own rule.
- **The ride:** PLACES > Antigo Lake lands at 941,916 facing the ice, on desktop and phone.
  - With `&season=summer` the draft is off, and the ride is as the public game has it.
- **The door, by key presses:**
  - Mashing A ten times leaves fed at 0.
  - "Something's off" points to the real holes.
  - "Look in" feeds to 1 and the girl on the shore walks out to it.
  - "That's the old rink" feeds to 2.
  - "Look in" again feeds to 3, and the dad stands over the third hole while his daughter watches the flags alone.
  - Looking at a real hole unlocks "Nobody knelt here". It solves the door, every hole closes, and each person gives their recognition line once.
- **Night** (Tuesday 9 p.m.): nobody is out. The first step onto the ice gives the "nobody's out" line. The lit hole shows through the night tint. It is solved alone, through an old hole.
- **The pair, both orders:**
  - A: his ice story, tell her, tell him; they meet at once.
  - B: meet her, tell him, his ice story, tell her; they meet at once.
  - Afterwards she jigs at his new hole.
  - **Every order:** the "tell" option shows whenever its condition is met (her met, or his ice story heard) and stays until used. If one of them isn't out, the meeting waits for the next time both are.
- **The woman, by key presses:** walk onto the ice, come back, talk.
  - The true option read "One red shack, three people on the ice", counted live.
  - She writes it down, and then counts at the ice's edge.
- **Flags:** a forced flag goes up, the girl runs to it with her alarm mark beside her, and "Pull it yourself" resolves it. Unanswered flags she handles herself after about nine seconds.
- **Who is out:**
  - Sunday 10 a.m.: the man with a bucket.
  - Monday 9 a.m.: the old angler.
  - Wednesday 4 p.m.: the girl on the shore.
  - Saturday 1:30 p.m.: everyone but the man with a bucket.
- **Phone, touch** (CDP touch events on the on-screen pad):
  - walked onto the ice with the d-pad;
  - tapped A to look;
  - the whole scene is in frame from the landing spot.
- **Before/after screenshots** are in `unwritten/assets/drafts/r11-world-inner/before-after/`:
  - `places-ride-before-after.png`;
  - `phone-before-after.png`;
  - `look-in-the-hole.png`;
  - `night-the-lit-hole.png`.

## Known weaknesses
- People move cell by cell. They wait if you stand in their way and only turn corners on cell lines, so standing in someone's doorway path holds them up.
- The flags are random (35 to 90 seconds), so a quick visitor may see none.
- The man with a bucket is the winter man's sheet recoloured, so he and the dad share a build (see Art waiting).
- The old angler and the man with a bucket stand rather than sit, because the walk sheets have no seated frames.
- The draft covers one basin. The north arm (where this round's GIS fix may land the ride) and the west basin by Hudson Park are untouched.

## Fixed after judging (round 11)
- **"Look in" past three:** once three lit holes are open, looking again gives only the look-in lines. No new hole is claimed, and nobody new walks out.
- **The night line no longer eats key presses.** "Nobody's out" used to open 300 ms after your first step onto the ice at night. Now it waits until you've stood still on the ice for about three quarters of a second. Checked: four quick key presses all moved, then the line came.
- **The man with a bucket** wears the winter man's sheet with the coat recoloured navy in code (see the art rules), not the summer flannel.
- **His auger line follows who is out.** With the old angler out he says the man in the red shack lends it to him. On Sundays, when the old angler isn't out, he says he brought his own (a stand-in alternative).
- **No jig rod while staring.** The girl's rod (after the pair) is hidden while she stands over a lit hole.
- **Thin ice at the Hudson Street bridge narrows,** folded in from the rival draft (see "1. The ice").
- **Retested** on desktop 1280 with real keys and on phone 390 with real touch-pad taps (CDP touch events): walked, opened the hole, chose Look in by d-pad and A, and the girl walked out to it. The four saves and the on-ice save load with and without the flag. Without the flag nothing loads. No page or console errors.
- New screenshots: `thin-ice-at-the-narrows.png` and `saturday-morning-winter-coats.png`.

## Process note
This round the creators' scratch folders were shared: one session's scratchpad held both World creators' test scripts, and one overwrote the other. This draft used nothing from the other side's files during the build. Its rival's idea (the thin ice) was folded in only after judging, on the coordinator's instruction.
