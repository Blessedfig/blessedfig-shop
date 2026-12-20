# r14-world-inner: where the book is put down (round 14, World of Antigo, Daimon's final battle)

Hidden draft. Flag: `/unwritten/?draft=r14-world-inner`. Code: `unwritten/js/drafts/r14-world-inner.js`.

- No image file is added, changed or replaced. All new art is drawn in code under the 1994 rules, so nothing goes to `assets/originals/`.
- The draft's own state lives in localStorage `unwritten-draft-r14-world-inner` (who you've talked to, the drift stage, whether it was solved), wrapped in try/catch and tied to the save it was played in (`G.started`), so a NEW GAME starts it fresh.
- It writes the game's save only when the player picks **Stop here for now** on the bench. That calls the game's own `saveGame()`, the same as the SAVE button, and the save's format doesn't change.
- Without the flag the file never loads: `DRAFT_R14_WORLD_INNER` is undefined and the Peaceful Valley Park ride lands where it always did (855, 1014, on Field Street).

**Every line of story and NPC text is a stand-in for Christian to rewrite.** Each is marked `(Stand-in.)` in the code, and the game strips that marker on screen. "Where the book is put down" is a working title. Everyone here is invented and unnamed, and nobody is drawn from Christian's life.

## What it answers
This is the World half of Christian's queue item 3, Daimon's final battle (claude/disordered-loves-frame.md, section 5). On the Stories side, the battle ends at the cosmos layer, where there's nothing to strike and the way out is the player's own act: stopping, putting the book down, looking up. This draft builds the real place in Antigo that opens onto.

It also answers proposal 96 (the panel's top "let go" ask): an honest stopping point with no pull. It does this through an act, not a speech.

**The place is a bench on the east bank of Spring Brook in Peaceful Valley Park.** It sits between the brook's fieldstone walls and the Springbrook Trail, about a six-minute walk from the Fig Tree. The town is named for this water. story-structure.md item 6 already names "sitting by Spring Brook while the water runs" as the place nothing needs an author, and villains.md names Spring Brook as a candidate for the quiet centre.

## How to reach it
1. Open `/unwritten/?draft=r14-world-inner`, then NEW GAME and THE STORY or EXPLORE TOWN.
2. Press M, then M again (PLACES), then **Peaceful Valley Park**. On a phone, tap MAP, then PLACES, then tap the row.
3. With the flag, you land at (831, 1017), in front of the bench, facing it (down). The bench faces north, upstream toward Fifth Avenue, and so does the look-up panel.
   - The bench, the plain book, the brook and whoever is out at that hour are all in the first view on desktop and on a phone (checked by screenshot).
   - A on the bench gives **Sit and look up**, **Stop here for now** or **Walk on**.
   - One step left (830, 1017), facing down, is the plain book.

**Previews:**
- `&hour=` takes 0 to 24 and moves the sun too.
- `&day=sat`.
- `&season=summer` is the game's own.
- `&snow` and `&nosnow` are the game's own.
- `&drift=1` to `&drift=5` previews a drift stage; it is applied once per save per page load.

**Useful combinations:**
- Everyone in the evening: `&hour=19.5&nosnow`. That brings the woman with the library book, the Techno-Puritan father and daughter, and the dog walker.
- Morning: `&hour=8.5` (the man at the wall and the dog walker).
- Midday: `&hour=13` (the mother and the little boy).
- Winter dusk: `&hour=16` (the young woman before sunset) and `&hour=16.6` (after sunset: she goes home).
- Night, nobody out: `&hour=2`. The bench and the book still work.
- Ruin: `&drift=5&hour=19.5&nosnow`.

## 1. Stage 1: the brook, alive (felt from inside)
People come down to the water on their own routines. None of them is there to teach. Each does one real thing, and the place matters to each in their own way.

- **The man at the wall** (7 to 11 a.m., Lutheran, simply good). He looks at the water level against the second stone every morning and doesn't write it down. He stood here in waders in the March 2004 flood. He also knows:
  - that the town is named for this water (Nequi-Antigo-Seebeh, "balsam evergreen river");
  - Psalm 104:10, which his mother had over the sink.

  On the third talk: "You can't see it move if you keep poking at it. Stand still a minute."
- **A mother and a little boy** (11 a.m. to 3 p.m., Catholic, simply good). Every day they come to check whether the water stops in the cold. "Not yet." She makes a little cross on his forehead with her mitten thumb, the way her mother did at every bridge. "God bless the water," he says, and throws. "Where does it go?" "It just doesn't stop."
- **A young woman on her way home** (3 to 6 p.m., Muslim, simply good; folded in from the rival draft). She stops on the trail and watches the west for Maghrib, the sunset prayer. Her father has an app for it, "always right, about the same minute", and she checks the sky anyway, as her grandmother did at the window.
  - Before sunset: "Not yet. A few more minutes."
  - Once the sun is down (by the game's real sun): "There. That's it." She doesn't check the phone, says "Allahu akbar" quietly, pulls her hood up and walks home up the trail to pray with her family. She is gone for the rest of that day.
- **A woman with a library book** (6 to 9:30 p.m., secular; *one of the aware*).
  - She reads on the bench end until the light goes. Then she switches off her flashlight, lays the book face down and open so it keeps her place, and looks up: "I worked nights most of my life. People come in, people go out. Then you come down here after, and it's all still up there." (No workplace is named, so she points at nobody.)
  - An act, not a speech: she gets up, scrapes the frost off a stranger's windshield at the curb with her library card, and sits back down. She doesn't mention it.
  - On the third talk: "Your eyes take a while... The longer you sit still, the more of them there are."
  - On the fourth, she is fair to the counters: "I've done both. Both's fine."
- **A Techno-Puritan father and daughter** (6:30 to 9 p.m., clear dark nights only). They count what they can see in Orion, match it to a chart of the sky, and send it in every month. No programme is named on screen. The father: "We don't take anybody's word for what's up there. Not ours either." The daughter won't copy his count and means to test Heraclitus.
- **A man walking his dog** (6 to 8 p.m. and 6:30 to 8 a.m., simply good). "She has to smell that post. Every night. Every night it's news to her." His wife says grace and he walks the dog: "Division of labor."

## 2. Look up (the act in the player's hands)
**Sit and look up** shows the sky over the brook, framed close and filling the screen on desktop and phone. You lean back on the bench and look up and upstream, north over the water toward Fifth Avenue: Polaris ahead at 45 degrees, the Big Dipper low, Cassiopeia high, and the water coming toward you. The view spans about 210 degrees (west through north to east) and up to 84 degrees, so Orion shows at the east edge as it rises. The sun and the moon stay mostly behind you in the south, but a bright moon still washes out the faint stars.

**What the panel shows:**
- **The real sky for Antigo at that moment** (45.14 N, 89.15 W, Central time). About 60 bright stars are at their true places: Orion, the Pleiades and Hyades, the Big Dipper, Cassiopeia, the summer triangle and others.
- **The sun and the moon,** computed at low precision. The moon is drawn in its real phase, and a bright moon hides the faint stars.
- **The tree line** in its season, with a house on the far bank whose one window turns warm (`#ffd88a`/`#e8a858`, flat, inked, no glow) once the light goes (the Painter's note), and **the brook running away from you between its stone walls,** with open water down the middle when it's frozen at the edges.
- **When it's snowing in town,** an overcast sky with snow coming down. Nothing is made prettier than it is.

**Keep still and more stars come out,** the way eyes adjust in the dark. Nothing on the screen says so: the woman on the bench does, if you talk to her three times. Any key gets you up.

**The goodbye that lets you leave.** If you sat a while (3 s or more), whoever is out says goodbye as you get up:
- the woman: "Go on home. You've got the same sky out your window.";
- the man at the wall: "Water'll be here. Go get warm.";
- the boy: "Bye, water!";
- the dog walker: "Night.";
- nobody out: "You get up. The brook goes on by."

**Stop here for now (proposal 96).** This saves the game with the game's own save, says plainly what was saved ("The game is saved here, on the bench by Spring Brook"), and leaves you looking up. Nothing is asked of you and nothing counts down. A small line at the bottom reads SAVED, ON THE BENCH BY SPRING BROOK. Any key stands you up.

## 3. The drift, and the door for the Stories side
**The plain book.** A plain cloth book with no title lies on the west end of the bench, and nobody brought it. "Leave it" comes first, so mashing A never opens it (checked: six presses, still stage 1). Each "Open it" or "Read on" walks the place one step up the ladder. Every cost is felt from inside, in town art and in the panel:

| Stage | What the book says (stand-in) | What happens in town | What the panel shows |
|---|---|---|---|
| 2, uncanny | "Why look up? ... every star was put up there for you." | The brook's open water goes still and glassy, with no ripples. | One star too many in Orion's belt (or beside the brightest star in view). By day the clouds hold still. The water is still. |
| 3, storied | "The sky is only a page nobody finished. Let me finish it for you." | Everybody by the brook has a book open, heads down. The plain book glows. People's lines change (the girl: "I don't have to look"). | Ruled lines and a margin across the sky. |
| 4, archetypal | "Rivers go where they're told. Watch." | The brook runs backward, up toward Fifth Avenue (villains.md's "the river runs the wrong way"). | Every star snapped to a grid and made the same. By day the clouds line up in a written row. The ripples run away from you, uphill. |
| 5, ruin | "There. A ceiling. ... Nobody ever has to look up again." | The valley floor becomes a page, ruled lines and all. The brook runs in its fold (the gutter) as ink. Paper scraps fall instead of snow. Everyone sits on the page with a glowing open book. | The underside of a page where the sky was: the spine sagging overhead, two red ribbon bookmarks, ruled lines and a margin. The gutter runs down to you. Paper scraps fall. |

**The way back is the player's own act: sit, look up, and stop.**
- In the panel at stage 2 and up, pressing A turns the page. Your hands do it by themselves, as the woman says at ruin: "Every time I go to look up, I turn the page instead."
- Holding still lets the wrongness thin, block by block from the middle of the view outward. It takes 9 seconds at ruin and 5 below it, and the real sky for that hour shows through.
- B gets up at no cost.
- **Stop here for now** works too, because stopping is the act.
- No source has to be found first, so it works at any hour and in any season.

**Then each person there recognises one real thing:**
- the man at the wall: "Two inches under the second stone... Going the right way, too.";
- the boy: "Mama! It's going!";
- the woman closes her book on her finger, takes her finger out and lays it face down: "It'll keep.";
- the girl: "Chart four. It's chart four.", and her father: "Record it.";
- the dog: "Post's still there.";
- the young woman at dusk: "There it is." She goes home.;
- nobody out: "The brook goes on by, the right way."

The art returns to stage 1. The last line is wordless: the plain book is closed, face down on the end of the bench.

**The pull never speaks through a tradition.** Every tradition-tagged figure (the Lutheran man, the Catholic mother, the Muslim young woman, the Techno-Puritan father and daughter) keeps their own words for stage 1 and for recognition. When the drift holds them, their lines are plain narration of what the book is doing to them: reading, not looking up, not feeling a tug on the sleeve. They never voice the book's case. The book speaks only for itself.

**The seam with the final battle.** When the Stories side calls `arrive({drift: 5, look: true, from: 'r14-story-light'})` (or passes its own `pleas: [up to 4 strings]`), the fight's last pleas are written on the underside of the page, low down where it thins last. They show one at a time, about 2.5 s each, darken in two flat steps, and are gone once the page has thinned halfway. Stillness then brings the real sky back as usual. Without `from` or `pleas` (for example, sitting on the bench in town), nothing is written. The default stand-in pleas: "STAY. ONE MORE CHAPTER.", "YOU'LL NEVER KNOW HOW IT ENDS.", "WE WERE SO CLOSE.", "DON'T LOOK UP. LOOK AT ME." This is canvas text in the game's small UI font, like the panel's other words.

**The door: `window.DRAFT_R14_WORLD_INNER`** (from the Stories side's final battle):
- `place`, `bench` (its two cells, [830,1018] and [831,1018]; it faces north), `book` ([830,1018], where the plain book sits) and `stand` ({x: 831, y: 1017, dir: 'down'}, in front of the seat, where the player stands to sit and look up).
- `drift` (get/set 1 to 5) and `solved` (get).
- `arrive({drift, look, stopped, from, pleas})` puts the player at the bench (out of any room, in walk mode, any open box closed), optionally at a drift stage, optionally already looking up. If no game is loaded at all, it starts one (a test fight with no save). **This is the battle's exit:** at the cosmos layer, call `DRAFT_R14_WORLD_INNER.arrive({drift: 5, look: true})` and the player is sitting on the bench under the page. Stopping (holding still about 9 s) brings the real sky back. `door.onSolved` fires with `fromStage` 5, the people there each recognise one real thing, and the town lets them go.
  - **Checked standalone** (desktop and phone): from the title screen with no game loaded, and from inside a room (the Kove). It lands at 831,1017 facing the bench in walk mode, the panel opens, `onLookUp` fires with 5, stillness solves it, `onSolved` fires with 5, and drift returns to 1. The Stories side only has to leave its battle mode cleanly before calling it.
- `lookUp(stopped)` and `panel` (its live state: `p`, the thinning from 0 to 1, and `still`, in frames).
- `door.bookHooks` (fn(state, drift) returns lines that replace the plain book's look), `door.drawHooks` (fn(x, y) draws over the plain book, in world px), `door.onLookUp` and `door.onSolved` (fn(state, fromStage)).

## Art (all code-drawn; 1 px #1a1410 ink, whole pixels, flat fills, no anti-aliasing)
- **The bench:** facing north, so seen from behind: the seat beyond, two back slats on two posts, a two-plank seat and steel legs, in the game's wood tones (`#a87448`, `#c89060`, `#8a5a34`, `#6a4428`) with 1 px ink. Snow on the top rail in snow season.
- **The plain book:** `#6a7a6a` cloth with a `#e8e0c8` page edge; `#7a6a5a` from stage 2. At stages 3 and 4 it has a flat `#fff8d8` lit rim (no alpha).
- **Her library book:** face down and open as a tent, `#b83a2a` and `#9a2a20`.
- **The brook's open water:** a flat `#1e3456` strip, 12 px wide, inked on both sides down each water cell. Ripples are 3x1 `#8ab0d8` ticks moving downstream. At stage 2 the water is flat `#7aa0d0` with no ticks. At stage 4 the ticks are `#c8a0e0` and move upstream.
- **Ruin in town:** page `#ece2c8` cells with `#8a98c8` ruled lines, stacked page edges at the border, and the gutter `#241e38`. Paper scraps are 5x3 `#f4f0e4` with a `#7a6a9a` line and ink.
- **Small things:** the dog and its post, the cardboard tube, the clipboard and the flashlight, all in 1 px ink and flat tones.
- **The panel:**
  - the sky in four flat bands per light (day, low sun, civil and nautical twilight, night, overcast day and night);
  - stars as 1 px points, or a 1 px plus for the brightest, in five star colours;
  - the moon as a stepped disk with a flat terminator and 1 px ink; the sun flat with no ink, as a light source;
  - stepped spruces and round bare hardwoods along the tree line;
  - the brook in perspective with stepped stone walls;
  - the bench end in the foreground;
  - the dissolve in whole 6 px blocks.
- **Matching the game:** people are the game's own townsfolk sheets, recoloured by variant (winter coats in winter). The ground shadows under the bench and people use the game's own convention (`rgba(0,0,0,.22)`), as every townsperson does. That is the one alpha in the draft, and it matches the existing set.

## Sources
- **The place:**
  - The game's own data: the 'Spring Brook' polyline and water cells (OpenStreetMap, the May 2025 photo), the fieldstone channel past Peaceful Valley Park (streetlife.js, from the Street View survey) and the Springbrook Trail.
  - Peaceful Valley Park at 420 Field St (almanac.js).
  - The park was the old railroad beltline floodplain, and Spring Brook last overflowed it in March 2004. Sources: claude/story-structure.md, citing Langlade County EDC, "Antigo's Peaceful Valley Transformed", and the Antigo Daily Journal, Dec. 28, 2015.
- **The town's name:** Dessureau, *History of Langlade County* (1922), p. 99: *Nequi-Antigo-Seebeh*, the Chippewa name of Spring River, "balsam evergreen river" (claude/fifth-avenue-history.md; claude/historical-society.md). Said by an old resident as "the old county history says".
- **Traditions, each in its own words:**
  - Psalm 104:10, KJV (public domain);
  - Catholic: the sign of the cross traced on a child's forehead as a blessing, a common family practice, and "God bless the water" in the boy's own words;
  - the young woman at Maghrib (above) is the draft's one Muslim figure;
  - Heraclitus on the river (the fragment as Plato reports it in *Cratylus*), paraphrased;
  - Techno-Puritan testing and recording in their own words (claude/techno-puritans-in-antigo.md);
  - the woman's act of scraping a stranger's windshield shows claude/disordered-loves-frame.md section 7 (the aware: the ordinary ritual goes on) without saying it. Earlier lines that stated it are gone.
- **The family's star count:** no programme is named on screen. They only say they match what they see in Orion to a chart of the sky each month and send it in. Citizen-science sky-brightness counts like this exist (Globe at Night is one), but that is **unverified** here (not fetched this round), so the game makes no claim about any programme.
- **Maghrib:** the sunset prayer, whose time begins when the sun has set. Families often use a prayer-times app, and many still look at the sky. "Allahu akbar" ("God is greatest") opens the call and the prayer. It is shown as her own act; she is invented.
- **The sky:**
  - star positions are Yale Bright Star Catalogue values, rounded, from memory, with low-precision sidereal time (about a degree);
  - the sun uses the Astronomical Almanac's low-precision formula, and the moon a low-precision (Meeus-type) longitude and latitude;
  - the faint stars (magnitude 3.4 to 4.8, 520 of them over the whole sky) are a fixed decorative scatter, **not a catalogue**;
  - dark adaptation is shortened, not invented. Keeping still raises the faintest visible magnitude from 3.0 to about 5.0 over about 8 s, with the moon down. A moon over half lit caps it at 3.4 while it is high (above 20 degrees) and at 4.3 while low; a thinner moon caps it at 4.5. Checked at 2 a.m.: the sky fills noticeably after 11 s of stillness;
  - eyes adjusting to the dark over many minutes is ordinary physiology, shortened here to seconds.
- **Not verified, so written as stand-ins:**
  - whether there is a bench at this exact spot;
  - whether this stretch keeps open water in December (moving water freezes last, but the draft draws it every winter);
  - every routine and hour;
  - which river Spring Brook joins first (the boy only says "a river, and then a bigger river, and then the sea").
- **Heart docs (shape, never quoted as anyone):**
  - claude/why-antigo-and-love.md: "Daimon keeps you; the game lets you go"; a goodbye that lets you leave; reality "always there whether you need it or not";
  - claude/disordered-loves-frame.md: section 4 (the layers: "the night sky, the river, the seasons turning, places that need no author"), section 5 (the final battle's exit) and section 7 (the aware);
  - claude/the-simply-good.md;
  - claude/addiction-research.md: rule 12 (stopping points; "say plainly what is saved") and rule 13 (a look-away moment at a rest point, never mid-flow).

## Every stand-in line
All lines are in the code marked `(Stand-in.)`. These are listed in full.

**People:**
- **The man at the wall:**
  - "Two inches under the second stone." He's looking at the wall where it meets the water, not at you. "I come down every morning and look. I don't write it down."
  - "March of '04 it came up over all of this. The whole valley. I stood about where you are, in waders. Then it went back down where it belongs."
  - "Town's named for this water, you know. The old county history says the Chippewa called it Nequi-Antigo-Seebeh. Balsam evergreen river. We kept the middle of it."
  - "'He sendeth the springs into the valleys, which run among the hills.' Psalm a hundred and four. My mother had it over the sink."
  - "You can't see it move if you keep poking at it. Stand still a minute." He does. So does the water, almost.
  - *Storied:* He is reading a book, standing right beside the brook. He doesn't look at the water.
  - *Ruin:* He is sitting on the page with his back to the water, reading. "I used to come down here and look at something. I can't think what."
  - *Back:* He looks at the wall. "Two inches under the second stone." He looks again. "Going the right way, too."
  - *Bye:* "Water'll be here. Go get warm."
- **The mother:**
  - "He wants to know if the water stops when it gets cold. Every day we come and check. Does it stop? Not yet."
  - She makes a little cross on his forehead with her mitten thumb, the way her mother did at every bridge. "God bless the water," he says, and throws.
  - "Ten more throws, and then lunch." She counts them out with him, and doesn't skip any.
  - *Storied:* She has a book open that she didn't bring. The boy isn't throwing anything. He's waiting for her to look up.
  - *Ruin:* She is reading. The boy is tugging her sleeve, and she doesn't feel it.
  - *Bye:* "Say bye to the water."
- **The boy:**
  - He throws a handful of snow onto the open water (summer: He drops a leaf onto the water) and watches it go. "Where does it go?"
  - "Mama says to the river, and then a bigger river, and then the sea. That's far."
  - "It doesn't stop." He is delighted about this. "It just doesn't stop."
  - *Storied:* "Is the river in the book the same as this one?" Nobody answers. He doesn't look.
  - *Ruin:* "Mama, where's the water?"
  - *Back:* "Mama! It's going!" He throws snow (a leaf) on it to prove it.
  - *Bye:* "Bye, water!"
- **The woman with a library book:**
  - (dark) She switches off her flashlight. "That's enough of that." She lays her library book face down on the bench, open, so it keeps her place, and looks up.
  - (dark) "I worked nights most of my life. People come in, people go out. Then you come down here after, and it's all still up there. Same as when I was nine."
  - (light) She is reading on the end of the bench with her coat buttoned to the top. "I read till the light goes. Then I put it down and look." She turns a page. "Not yet."
  - She gets up, scrapes the frost off a stranger's windshield at the curb with her library card, and sits back down. She doesn't mention it.
  - "My sister goes to church and I come down here. We both get home about the same time."
  - "Sit, if you want. Your eyes take a while. Don't look at anything bright. The longer you sit still, the more of them there are."
  - "Those two count them. I just look. I've done both." She shrugs. "Both's fine."
  - *Storied:* The flashlight is on and the book is open, and she's on the last page. She turns it, and there is another last page.
  - *Ruin:* "Every time I go to look up, I turn the page instead. My hands do it by themselves." She doesn't look up from it.
  - *Back:* She closes the book on her finger. Then she takes her finger out, and lays the book face down on the bench. "It'll keep."
  - *Bye:* "Go on home. You've got the same sky out your window."
- **The young woman on her way home** (dusk):
  - She is looking west over the trees, where the sky is going orange. "Maghrib is at sunset. My dad has an app for it. It's always right, about the same minute."
  - "I check the sky anyway. My grandmother never had an app. She just looked out the window."
  - "The app and the window always agree. I like seeing them agree. Not yet. A few more minutes."
  - *After sunset:* She looks west. The sun is down behind the trees. "There. That's it." She doesn't check the phone.
  - *After sunset:* "Allahu akbar." She says it quietly, to herself, then pulls her hood up and walks fast up the trail toward home, to pray with her family.
  - *Storied:* She has stopped on the trail with a book open. Behind her the west goes orange, and she doesn't turn.
  - *Ruin:* "I keep missing it. There's a page where the west should be."
  - *Back:* She looks west, past the trees. "There it is." She pulls her hood up and goes home.
- **The Techno-Puritan father:**
  - "We count what we can see and match it to a chart of the sky. Every month. Do it long enough and you can watch a town get brighter."
  - "We don't take anybody's word for what's up there. Not ours either. She does her own count."
  - "People think we're cold because we measure. You can't love what you won't look at properly. That's our view, anyway."
  - *Storied:* He is copying a chart out of a book onto his clipboard, star by star. He hasn't looked up.
  - *Ruin:* He holds the clipboard up to the page where the sky was, and waits for it to match.
  - *Back:* He writes something down, then looks up from the clipboard and keeps looking. "Record it," he says, to her.
- **The Techno-Puritan daughter:**
  - She is looking at Orion through an empty paper-towel tube. "Chart four. Maybe five. I'm not allowed to copy Dad's."
  - "You can't step in the same river twice. Heraclitus said that. Dad says it's untested. I'm going to test it."
  - *Storied:* She has a book balanced on the end of the tube, like a lid. She isn't counting.
  - *Ruin:* The tube is pointed at the page. "I can't find the belt."
  - *Back:* She lowers the tube, then raises it again. "Chart four. It's chart four."
- **The dog walker:**
  - "She has to smell that post. Every night. Every night it's news to her." The dog doesn't look up either.
  - "Wife says grace, I walk the dog. Division of labor. Supper's on at six whether I'm back or not."
  - *Storied:* He is reading the leash like it's a sentence. The dog waits.
  - *Ruin:* The dog is pulling toward the water. He is reading.
  - *Back:* The dog barks once. He looks up from nothing in his hands. "All right, all right. Post's still there."
  - *Bye:* "Night."

**The plain book (each pair is what it says, then its cost):**
- "Why look up? It's cold up there, and far, and none of it knows your name. In here, every star was put up there for you." / The open water in the brook goes still as glass. It doesn't make a sound now.
- "The sky is only a page nobody finished. Let me finish it for you." / Everybody down by the brook has a book open now. Nobody brought one.
- "Rivers go where they're told. Watch." / The brook turns around, and runs back up toward Fifth Avenue.
- "There. A ceiling. Nothing can get lost now. Nobody ever has to look up again." / The book opens the rest of the way. Its pages come down over the whole valley, and the brook runs in the fold between them. Where the sky was, there is the underside of a page.
- **Looks:**
  - A plain book on the end of the bench. Cloth cover, no title on the front or the spine. It has been snowing, and it is dry. (Otherwise: Nobody around says it's theirs.)
  - The plain book lies open on the end of the bench. The pages are warm, like somebody just put it down.
  - The book is open as wide as the valley. You are standing on the page.
  - A plain book, closed, face down on the end of the bench. Nobody is reading it.
  - No title, front or back. You put it down again, face down.

**The bench, the ride and the return:**
- A park bench on the bank of Spring Brook, facing upstream, toward Fifth Avenue. The slats are dry where somebody brushed the snow off. (Otherwise: The slats are warm where the sun has been on them.)
- The bench is still here, on the page. Above it, where the sky should be, the underside of a page, and the fold running down the middle where the brook was.
- You sit down, facing upstream. The game is saved here, on the bench by Spring Brook.
- You come down to the bench by Spring Brook, where the water runs between its stone walls.
- You get up. The brook goes on by.
- The page goes thin as tissue, and then it is only the sky. Then one of these, by the real sky:
  - Snow coming down out of the dark.
  - Snow coming down, grey and soft.
  - Clouds going over, the ordinary way.
  - The last light, going.
  - The moon, and the stars around it.
  - Stars. More of them the longer you look.
- You keep looking, and it is only the sky. (Stages 2 to 4.)
- Down by the water, people look up from what they were reading, one at a time.
- Nobody else is out. The brook goes on by, the right way.
- On the end of the bench, the plain book is closed, face down.

**Shown without a stand-in marker** (option labels, names and panel words aren't passed through the stand-in filter; all are stand-ins):
- **Menus and choices:**
  - the bench menu: "The bench.", with "Sit and look up", "Stop here for now", "Walk on";
  - the book: "A plain book.", with "Leave it", "Open it", "Read on", "Turn it over".
- **Names:** "A young woman on her way home", "A man at the wall", "A woman with a little boy", "A little boy", "A woman with a library book", "A man with a clipboard", "A girl with a cardboard tube", "A man walking his dog".
- **Panel words:**
  - "Z: TURN THE PAGE   X: GET UP" (phone: "A: TURN THE PAGE   B: GET UP"), shown for about 3 s at stage 2 and up;
  - "ANY KEY: GET UP" (phone: "A OR B: GET UP");
  - "SAVED, ON THE BENCH BY SPRING BROOK";
  - after the battle only: "STAY. ONE MORE CHAPTER.", "YOU'LL NEVER KNOW HOW IT ENDS.", "WE WERE SO CLOSE.", "DON'T LOOK UP. LOOK AT ME."

## What Christian must decide or write
1. **The place.** Is the bench on Spring Brook in Peaceful Valley the right real place for "where the book is put down"? Is landing there with the flag right? Is there a real bench near there?
2. **The people.** The man at the wall, the mother and boy, the young woman at dusk, the woman with the library book (the one aware person), the Techno-Puritan father and daughter, and the dog walker. Do they ring true for Antigo without pointing at anyone? Is the woman's night-shift past (now general, with no workplace named) too close to anyone? Is the young woman at Maghrib right for her family?
3. **The act.** "Keep still and the page thins" as the way out, with A turning the page. Is that the right mechanic for the battle's last layer?
4. **Stop here for now.** Is it right as the honest stopping point (it saves with the game's own save and says so)? Should the public game have it on other benches?
5. **The drift ladder** here (still water; everyone reading; the brook backward; the book as a ceiling). And the exit `arrive({drift: 5, look: true})` for the Stories side.
6. **The family's star count:** no programme is named. If you want one named (e.g. Globe at Night), verify it first.
7. **Every line** is a stand-in for you to rewrite.

## Art waiting (for when ChatGPT is reachable)
None is needed to play. Optional:
- **A seated pose** for the townsfolk sheets (adults on a bench), so the woman and the player can sit.
  - Prompt: "1994 Super Nintendo JRPG (Final Fantasy VI style) sprite sheet addition, 4 frames on flat magenta (#ff00ff), at the game's townsfolk pixel size: an older woman in a long winter coat and knit hat seated on a park bench seen from the front, (1) reading a book in her lap, (2) the book laid face down beside her, (3) head tilted back looking up, (4) same, seen from behind. 1 px #1a1410 outline, flat 3-tone shading, no anti-aliasing, feet on one baseline. No text, no logos."
- **The look-up panel as a painted backdrop,** for the Painter's style study.
  - Prompt: "1994 SNES JRPG backdrop, 384x288, pixel art, no anti-aliasing, 1 px #1a1410 ink on foreground shapes only: a winter night looking north up a small brook, the water coming toward the viewer between low fieldstone walls, open dark water down the middle with ice at the edges, snowy banks, a far tree line of spruce and bare maples, a sky in four flat bands from #05071a to #121838 with a waxing gibbous moon and scattered 1 px stars, the end of a wooden park bench in the lower right corner with a plain closed cloth book on it. No text, no letters, no logos, no people."

## Tests (Dec 18; Python Playwright and Chrome; desktop 1280x800 by key presses, phone 390x844 with touch on the on-screen pad)
There were no page errors and no console errors in any run; `DRAFT_R14_WORLD_INNER.err` stayed empty and `LOOP_ERRS` stayed empty.

**Without the flag:**
- `DRAFT_R14_WORLD_INNER` is undefined and `DRAFT_ON` is ''.
- The Peaceful Valley ride lands at 855, 1014 as before.
- The site smoke test (tools/check/smoke.py) shows 0 page errors on every page. The manga guide's one console error is there without the draft too.

**An old save:**
- It was made without the flag: ride to Peaceful Valley, then saveGame.
- With the flag, CONTINUE from the title by keys resumes at 855, 1014, at drift 1. The save's keys are unchanged, and you can walk around.

**Desktop, 7:30 p.m., clear:**
1. M, M, then Peaceful Valley Park picked from PLACES by arrow keys: you land at 831, 1017, facing the bench.
2. The woman's first lines play.
3. Six A presses on the plain book leave it at drift 1.
4. Opening it four times reaches drift 2, 3, 4 and 5, each with its cost.
5. Sit at ruin, press Z (the page resets), then keep still: the page thins, and recognition plays for the woman, the girl, the father and the dog walker. You're back at drift 1, solved.
6. Stop here for now: the game's save holds 831, 1017. The panel shows the saved line. X gets up, and the woman's goodbye plays.

**Phone, touch only after the ride:**
- the bench menu by tapping A;
- Sit, and the panel fills the canvas; B gets up and the goodbye plays;
- the d-pad steps left to the book, and Open it reaches drift 2;
- at drift 5, Sit and keep still to reach recognition;
- the page is 390 wide with no horizontal scroll.

**Previews checked:**
- morning (the man at the wall, summer season);
- midday Saturday (the mother and boy);
- night (the moon in its phase);
- snowing (an overcast sky, snow falling);
- stages 2, 3 and 4 by day and night.

**Before/after screenshots** are in `unwritten/assets/drafts/r14-world-inner/before-after/` (364 KB):
- `landing-desktop-night.png`, `landing-desktop-day.png` and `landing-phone.png`: the public ride on the left, the draft on the right;
- `look-up-night-and-day.png` (north at 2 a.m. after stillness, by day, and the ruin page with the battle's first plea);
- `drift-ladder-town.png` (stages 1 to 5);
- `ruin-and-return.png` (the page, the thinning, the recognition);
- `stop-here-and-goodbye.png`;
- `phone-look-up-ruin-return.png`;
- `dusk-maghrib-and-window.png` (round 14 fixes: the young woman at dusk, and the warm window on the far bank).

**Retest after the council's notes (Dec 18):** there were no page or console errors in any run.
- **Desktop by keys:** a new landing at 831,1017 facing the bench, the nurse, the book (mash, then four openings), ruin, page turn, stillness, recognition, stop here (the save holds 831,1017), and the new goodbye.
- **Phone, touch only:** the same flow through ruin and recognition.
- **`arrive` with `from:'r14-story-light'`,** from the title and from a room, on both sizes. The pleas show, then fade, then the sky returns, and `onLookUp` and `onSolved` fire.
- **Stars:** 2 a.m., 11 s of stillness.
- **A main save** loads under the flag; without the flag, `DRAFT_R14_WORLD_INNER` is undefined.

**Retest after the judges' fixes (Dec 18):** there were no page or console errors in any run.
- **Desktop by keys:** ride, mash, four openings, ruin, page turn, stillness, recognition, stop here, goodbye.
- **Phone, touch only:** bench, sit, get up, d-pad to the book, open, ruin, recognition. The page is 390 wide with no horizontal scroll.
- **The young woman:** before sunset (3:30 pm), and after sunset (4:36 pm), when she goes home after her lines.
- **`arrive({drift:5, look:true})` standalone,** from the title and from a room, on both sizes.
- **The plain book under `&nosnow`:** no "it has been snowing".
- **A main save** CONTINUEd under the flag (855,1014, keys unchanged).
- **Without the flag:** `DRAFT_R14_WORLD_INNER` is undefined.

## Known weaknesses
- **Nobody can sit:** the game has no sitting frames, so the woman stands at the bench end with her back to you, looking up, and the player "sits" only in the panel.
- **The look-up panel is one composition.** You always look north, upstream. The southern sky (the moon most nights, Sirius, the winter sun) is behind you and out of frame. Stars above 84 degrees are cut off.
- **A bright moon makes the night panel sparse.** That's honest, but less of a spectacle.
- **Planets are not drawn,** so on a real night Jupiter or Venus may be missing.
- **The faint stars are decorative,** not catalogued.
- **No sound:** the brook's sound and the page turning are described, not played.
- **The ruin in town is a ground change** (the valley floor as a page) rather than a roof, so that the top-down view stays readable. The "ceiling" is only in the panel.
- **The act is discoverable** through the woman's and the man's lines, and through stage 1 rewarding stillness. A player who never talks to anyone may press A at ruin and only see the page turn, until they stop.
