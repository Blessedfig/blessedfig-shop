# r25-story-b: "Today Only" (round 25, Stories)

Flag: `/unwritten/?draft=r25-story-b`. A servant of Daimon from heart theme 3 (claude/heart-themes-from-the-store.md): **the menu that follows whims**, a shop that changes with every season and mood and never settles into what works. It ends on a shopkeeper's one small, true business lesson, shown by an act. Drift stage 2 (uncanny). It stands at one real public place: **Robin's Roost Park**, the little triangle of snow where Fourth Avenue bends into Superior Street, a block north of Fifth (the game's own PLACES entry), on December days 1 to 24.

No business is the villain, and nothing in it is a real shop. The hut is a drift thing that stands on the park's snow; it "was just here this morning". Change isn't the villain either: the seasons are real and the almanac says so. The only villain is the pull to change what you sell by the mood of whoever just walked past.

Nothing in it comes from the store or anyone in Christian's life. The theme doc gives the theme only. The young man who is caught is about twenty-four, a man, and he makes cocoa, not books or coffee. The shopkeeper who teaches him is about seventy, kept "a shop" for thirty-one years, and nothing is said of what or where. Neither is the store, its owner, Christian, or anyone he has named. Nobody in it is a couple, a parent or a sibling of anyone else in it, apart from a grandpa and his granddaughter.

**Every line of story, NPC, voice and battle text is a stand-in for Christian to rewrite.** Dialog lines carry "(Stand-in.)", which the game strips in view. Battle lines sit under `/* STAND-IN */` comments in `r25-story-b.js`. TODAY ONLY and THE MENU THAT CHANGES are working titles. Daimon is never named, and nobody is named.

## How to reach it
- **MAP > PLACES > Robin's Roost Park**, on any December day from the 1st to the 24th, between 10 am and a quarter to four. While the hut is out, the ride lands on the snow in front of his counter (799, 925, facing up), so **the first A talks to him** (fixed after judging; if that cell were ever taken, 798, 924 facing right, beside the counter). With no hut (before 10, after a quarter to four, on Christmas Day, or after the solve), the ride lands where the game always puts it (798, 923, facing down). **The first frame holds the subject at both sizes:** the hut with its striped awning, the chalkboard sign changing on the snow, the young man at the counter, and the people round it (screenshots `01-land-*`).
  - **The sign:** stand below it (797, 925, facing up) and press A. From the young man's second talk on, he offers "Read it with him", which does the same.
  - **The young man:** at the counter's left window. The ride sets you at 799, 925, facing up: press A.
  - **The cups:** at the counter's right end. Stand at 800, 925, facing up, and press A. This is your own looking: you count them yourself.
  - **The almanac page:** read WHEN BOOKSTORES SELL in the almanac (from the Fig Tree counter's "Read the Almanac", or from the title). The woman across Superior tells you where to read it, on her fourth talk. The almanac keeps no record of pages read, so while the flag is on, the draft notices the page being open, in its own key. Read from the title with no game loaded, it counts for that sitting only.
- **A cue from Fifth:** under the flag, on the same days and hours, a man with a paper cup stands outside the Fig Tree (752, 956): "Got this from a kid in a little hut up at the park where Fourth bends into Superior. Best cocoa I've had in years. / Went back for another one and the sign said SUNSCREEN. In December."
- **Previews:** `&date=YYYY-MM-DD` sets the day and `&hour=` the hour, for this flag only (`&hour` also sets the sky roughly).
  - `&date=2026-12-23&hour=11` (the one to use, a Wednesday): everyone is out. The young man, the woman across the street, the grandpa and his granddaughter (passing on their way to errands, 10:55 to 11:10), the farmer with the sack, the man in the snowmobile jacket, the teenager, the mail carrier (passing on his route, 10:55 to 11:05). `&hour=11.75` finds the grandpa and the girl back for the cocoa.
  - `&date=2026-12-20&hour=11`: a Sunday. No mail carrier and no farmer (he goes to the pantry on weekdays).
  - `&date=2026-12-24&hour=10.5`: Christmas Eve morning; the mail carrier comes by earlier.
  - `&date=2026-12-23&hour=14`: afternoon. Only the young man at the hut and the woman keeping her walk; everyone else has finished their errands. Nobody stands still in the cold for longer than their errand takes.
  - `&date=2026-12-23&hour=9` or `&hour=16`: the hut isn't there yet, or has gone.
  - `&date=2026-12-25`: Christmas Day. Nothing is there.
- **Testers:** under the flag the title screen gets **TODAY ONLY**, with Back (first), Alone at level 1, Two at level 1, and My own party (only with a save). Nothing is saved, everything is put back, and it always returns to the title.
- **Without the flag** nothing changes. `r25-story-b.js` is never requested, `window.DRAFT_R25_STORY_B` is undefined, the title is the game's own, and the park ride lands at 798, 923.

## What it is
**The wrongness, seen at a glance.** In the little park, a narrow wooden hut that wasn't there yesterday, with snow on its roof and a counter window. Its striped awning changes colour every couple of seconds (red and cream, blue and white, gold and purple, green and pink). On the snow by the sidewalk, a chalkboard sign, the folding kind shops put out, rubs its own chalk out from the middle and draws something new: a cup with steam, a candle, a sun, a pair of sunglasses, a star with a bow. The awning changes each time the sign does. Nothing in the art is lettered; every drawing is a chalk picture.

**Him: about twenty-four, in a blue jacket too thin for December and a brand-new apron, still creased.** The relief comes before the harm (addiction-research rule 5): "It was just here this morning. This hut. With an apron on a hook. I've wanted a shop since I was twelve." The first thing on the board was HOT COCOA, his own: "Milk, not water, and a pinch of salt. I brought it in the big thermos." Eleven people bought it. Then a man said "Cocoa again?" and the board changed, "So I went with it." Since then: "iced tea. Candles. Beef sticks. Sunscreen. Phone cases, for about a minute. Nobody's bought anything since the cocoa. But that just means I haven't found the right thing yet. Right?"

**The sign holds three pulls.** Leave it comes first in every menu.

| Held pull | What it says | The true thing that answers it | True decoy (feeds it) |
|---|---|---|---|
| THEY'RE BORED OF IT | "Everybody's had cocoa. Change it before they say so." | **Your own counting:** at the counter's right end, a sleeve of fifty cups, thirty-nine left; eleven in the trash can, each with a brown ring in the bottom | "Cocoa again?" (a man said it; his own second talk) |
| IT'S THE WRONG SEASON | "Cocoa's a winter thing. Get ahead of it." | **Your own reading:** the almanac's WHEN BOOKSTORES SELL page, from the Census: December about 1.55 times an average month, February the quietest at about 0.80. "Seasons are real. They're just written down. It's December. You sell December in December." | "Summer brings the money" (the snowmobile man, second talk; true, from the almanac's Northwoods page) |
| SOMETHING NEW WILL FIX IT | "Something new. Then they'll come." | The farmer, second talk: the same ground his great-grandfather broke, potatoes every year, "Nobody in this town ever got bored of potatoes." | "New things get looked at" (the teenager, second talk) |

- **A made-up answer** ("Say everybody loves it") or a decoy costs a little: the fight's foe has 5% more to it, up to three times, and the awning changes faster.
- **The lesser fiction:** Aesop's "The Miller, His Son, and Their Donkey", told in our own words: they pleased every passer-by and lost the donkey. It answers a pull at half strength ("Something in it still wants to please the next one."). In the fight, a truth you found still counts in full over it.

**The people at the park.** Each is shown by an act. Talk two to four times for more; nothing tracks whom you heard.

| Who (age) | Cell | Hours (Dec 1 to 24) | Shown by |
|---|---|---|---|
| The young man in a new apron (about 24) | the counter (799, 924) | 10 am to 3:45 pm | looks up at the sign to see what he's selling; after the solve, stands with his thermos: "Thirteen yesterday. I wrote every one down." |
| A woman keeping her walk (about 70) | across Superior, on the walk in front of her building (790, 923) | 10 to 12:30, and 1:30 to 3:30 (in for lunch) | keeps the walk clear with a shovel ("Thirty-one years I kept a shop, and you never stop keeping a walk."); watches from across the street ("Up close you only see your own face in the glass"); counted eleven cocoas from there; points you to the cups and to the almanac, and says to read it yourself; leans her shovel by her door and crosses at the end |
| A grandpa with shopping bags (elder) | the sidewalk (795, 924) | passing twice: 10:55 to 11:10 on the way to errands, and 11:40 to 11:55 back for the cocoa | stops with his granddaughter for the cocoa to come back; his confirmation verse |
| His granddaughter (about 8) | beside him (796, 925) | with him: 10:55 to 11:10, and 11:40 to 11:55 | "I want cocoa. I always want cocoa." / "Who wants a SUN? It's December." |
| A farmer with a sack on his shoulder (60s) | the Superior sidewalk (795, 926) | weekdays, 10 to 11:30 | fifty pounds of potatoes for the food pantry, most weeks all winter; shifts the sack to the other shoulder without putting it down |
| A man in a snowmobile jacket (adult) | by the pine (802, 924) | 10:30 to 11:45 | waiting on a drive belt for his sled; trails open when the county says; the clubs groom them on their own time |
| A teenager waiting for a ride (about 16) | the corner (797, 922) | 11 to 11:45 | filmed the board changing; his third talk is the pull, honestly: "I changed my whole page three times this month… Nobody noticed any of them. I think I was waiting for somebody to notice." |
| A mail carrier (adult) | the Superior sidewalk (795, 922) | Monday to Saturday, passing on the route, 10:55 to 11:05 (10:25 to 10:35 on Christmas Eve) | nineteen years on one route; "Appointed. Not whatever I feel like that day." |

**The lenses, each in its own words, none of them the villain's:**
- **Lutheran:** the grandpa's confirmation verse (the custom is unverified, see below), Ecclesiastes 3:1 (King James): "To every thing there is a season, and a time to every purpose under the heaven." "It isn't saying change everything every minute. It's saying there's a right time. Cocoa in December. Lilacs in May."
- **Catholic, monastic:** the old shopkeeper, who read an old Rule for monks once. The Rule of St. Benedict (6th century; unverified, see below) has a word for monks who wander from house to house, staying wherever suits them that week (the gyrovagues, ch. 1). "They didn't mean it kindly." The word itself isn't said in the game.
- **Classical (Greek):** the mail carrier's line carved over the big post office in New York, from Herodotus on the Persian king's couriers (unverified, see below): "The swift completion of their appointed rounds."
- **The land and the farm:** the farmer. Antigo silt loam, the state soil since 1983; his great-grandfather broke the ground, and his people came from Bohemia.
- **Secular and modern:** the snowmobile man (the county's trails and the clubs that keep them) and the teenager (his page, changed three times, unnoticed).
- **The child's version of the theme:** the girl who always wants cocoa.
- **Aesop:** the miller and the donkey, as the lesser fiction.
- **The record itself:** the almanac's Census page, read by the player, and the cups, counted by the player.

## The fight (THE STORY only): read the moment, then it has only him
LEAVE is first in every menu and always works ("You step back onto the sidewalk. The sign doesn't follow. It doesn't have to."). The other rows are shuffled every turn: CITE SOURCE, SERVE, KEEP IT, OWN IT and CHANGE IT. The cursor always opens on SERVE. That's right for a customer and wrong for a mood, and in the last movement it only treats him like a customer, so its place gives nothing away. Mashing A keeps serving, which loses.

- **Movement 1. RULE: "A MOOD: CITE SOURCE, what really sold. A CUSTOMER: SERVE THEM. Changing it only feeds it."** Each turn the sign holds up one thing:
  - **A mood** takes CITE SOURCE. There are three ordinary ones (a frown, a quiet minute, a glance: "He wasn't going to buy anything; he was going to the bank. That's allowed.") and the three held ones. For the held ones the truth counts in full and the fable at half. A truth you never found gets a kind turn instead: the line says where to find it, nothing hurts and nothing grows.
  - **A customer** takes SERVE: the girl and her grandpa ("Two cocoas, please."), the mail carrier with a dollar out, the teenager ("Do you still have the cocoa?"), a man stamping his feet ("Anything hot?").
  - SERVE at a mood: "You pour a cup for the feeling. There's nobody to hand it to. The feeling walked on." CITE SOURCE at a customer: "You read the customer the morning's numbers. She nods politely. She wanted cocoa." CHANGE IT always feeds it.
- **Movement 2. RULE: "It has only him left. WHAT HE LOVES MAKING: KEEP IT. WHAT HE'S AFRAID OF: OWN IT. Changing it only covers it up."** This is his fear, faced honestly and kept, never destroyed. He needs to say two loves and two fears, in any order:
  - Loves: "Milk, not water. A pinch of salt. You stir it till it coats the spoon. I like making it. I like it a lot." / "And handing it over. Somebody's hands are cold, and then they're not. That's the whole thing."
  - Fears: "If I only sell cocoa, I'm just the cocoa guy. Forever." / "And if they say no to the cocoa, they're saying no to me. So I change it first. Before they can."
  - To the love you say "Keep that." To the fear you say "Yeah. That's scary. That's true too." Keeping a fear unsaid is wrong ("Keeping a fear isn't the same as saying it."), being afraid of a love is wrong, and changing the subject covers it up. The sign's loud voice pushes exactly that: "Cover that up! Write something over it!"
- **Every pop is a word.** Right answers read SOLD, its gains NEW!, your hurts COLD and your warmings WARMER.
- **Losing is gentle:** "You're standing in the snow where you were. Somebody has put a paper cup in your hands. Cocoa, with salt in it. It's still hot. Nothing is lost. / The sign is still changing. It can wait."
- **EXPLORE TOWN never fights.** "Stay" isn't offered. Once all three pulls are answered, the sign's last look offers "Stay a while", which plays the same rule out in words (a mood, a customer, then his loves and fears). A wrong choice is a kind miss ("It waits."), and you choose again. `start()` returns false.

## Integrated: the lesson, shown by an act
"He laughs, once, a little shaky. / 'Both,' he says. 'I love making it, and I'm scared it's all I've got. Okay. Both.' / The sign goes still. The chalk on it runs together into grey, like chalk in the rain. / He comes round the counter, wipes the board clean with his sleeve, and writes on it, slowly, in his own hand: HOT COCOA. / He looks at it a long time, and doesn't change it. / Then, down in the bottom corner, small, he chalks one snowflake. 'Whatever I'm in love with that week goes on the corner,' he says. 'The cocoa stays.' / The hut around him goes thin, like a picture of a hut, and then it's only the park: the pine, the snow, and him, with his own big thermos in his arms and a sleeve of paper cups under one elbow. / Across Superior, the woman who keeps the walk leans her shovel by her door, looks both ways and crosses. She holds out a dollar. 'One cocoa.' / He pours it. She tastes it. 'Salt,' she says. 'Good.' / She takes a stub of pencil and a little notebook out of her coat, tears out a page, and writes the date at the top. Under it: COCOA, and eleven little marks. Then a twelfth, for hers. / She folds his fingers round the pencil. 'Every day,' she says. 'Write down what sold. Read it before you change a thing.' / Then she goes back across Superior with her cup, and doesn't look back to see if he does it."

- If the girl is still out: "The girl is already there, holding up two fingers. He pours two, and makes two marks." Otherwise a stranger asks "Is that cocoa?" and he makes one mark.
- Then: "The little park is only the little park. The sign is a square of cardboard under his arm, and it says what it said."
- **The corner** (folded in from the other Stories draft this round, r25-story-a's "whatever I'm in love with that week goes on the corner"): his love of the new is kept inside the order, not only named. The cocoa stays in front; one small "this week" picture goes on the corner. In the picture it is a chalk snowflake, drawn in code, with no words.
- The picture follows the lines: the sign goes grey, is wiped back to its own green with one steady line of chalk, then the small snowflake appears in its bottom corner, the hut goes, she crosses, the page with its tally marks passes from her hand to his, and the pencil stub is in his hand.

**The lesson** is one small true thing, and it's the almanac's own: "A shop's own records, kept month by month, will say more than any average here" (WHAT THE YEAR SAYS) and "The plainest measure is a shop's own count" (SHOP-LOCAL DAYS). She doesn't explain it. She buys one, writes it down, hands over the pencil, and leaves.

Nothing in him is destroyed. The fear of being "just the cocoa guy" and of a no meaning no to him is said, owned and carried. What he loves is kept. Freeing him reconnects him (rule 6): a shopkeeper who crossed the street, and a girl who always wants cocoa. Daimon keeps you; the game lets you go. After the solve, the hut and the sign are gone; he stands in the park with his thermos ("I'm going to look for a little spot for spring. I'll read what sold first. Then I'll see."), and everyone else has an after-line ("Every day. That's the whole secret, and nobody believes it's the whole secret.").

## Doors
- **World** (`window.DRAFT_R25_STORY_B.world`): `place`, `hut`, `sign`, `counter`, `handBack`; `onHandBack(f)`, called after the fight (left, lost or won); `dec()` (a December shopping day), `on()` (the hut is out now), `solved()`. The World side could hang December's shopping days downtown on this: the bags, the last-minute errands, people stamping their feet between doors.
- **The Kefka figure (unnumbered):** after the solve, "Look closer" in the little park shows a square of cardboard under the pine with chalk on it: SOMETHING NEW TOMORROW. Under it, in pencil, in a tall slanting hand: "Fine. Keep your cocoa. Somebody always wants a change." (`daimon.note`, `daimon.onRead(f)`, `series: 'unnumbered'`). It follows rounds 18, 19, 21 and 23.

## Rules kept
- **The save.** The draft never writes the game's save. It blocks `saveGame` while a fight or the testers' door runs, puts party, bag and levels back, and puts the player back on the exact cell, facing the same way. The PLACES ride is the game's own except under the flag while the hut is out, when it lands two cells over, in front of the counter (the game's own autosave after a ride then keeps that cell, as after any ride). Its own state is in localStorage `unwritten-draft-r25-story-b`, tied to `G.started`.
- **The place.** No tile or cell changes. The hut and the sign stand on open snow in the park and only stop a step into their cells while they're there. The people stand on open snow and sidewalk. The town's wanderers give the little park room only on December days.
- **No real business.** The hut is a drift thing with no name and no sign but the chalkboard. Nothing is sold by a real shop, no address is used, and no business is named. The bookstore on Fifth is mentioned once as the place to read the almanac.
- **No hooks.** There are no counts on screen, streaks, totals, ranks or real-clock countdowns. The tally marks are his, on paper, in the story. Only the people keep hours.
- **Code art only:** whole pixels, 1 px #1a1410 ink, flat tones, no lettering in any picture.
  - In town: the hut (plank walls, snow on the roof, a counter window with him in it, a steel thermos, the sleeve of cups, a trash can with two cup rims showing, an awning whose stripes change colour), and the chalkboard sign whose drawing rubs itself out and changes.
  - The foe: the sign grown as tall as a door, 56x80 at 1:1, shown at 2x, in five drawings (cup, candle, sun, sunglasses, star with a bow), and a grey variant.
  - Him, 26x42, in two poses (chalk hand raised, looking up at the sign; both hands round the thermos). Her, 24x42 (knit hat, long plum coat, a paper cup).
  - One backdrop: the brick backs of the buildings behind the park, the pine, the hut on the snow, the sidewalk.
  - The ending's page with its tally marks, and the pencil stub.
  - The people are the game's own winter sheets, coats recoloured in code. The bags, the shovel, the sack, the satchel, the box, the phone and the cue man's paper cup are drawn here. There are no image files.
- **The family rule, checked figure by figure:** no mother anywhere, no sister, no stepfather, no couple. The child is with her grandpa. The shopkeeper is no one's mother or wife; nothing is said of her family, faith journey or interests (she read an old Rule once, that's all), and her shop has no trade or place. Nothing romantic is anywhere near the kid.
- **Not a real person.** A young man with a thermos of cocoa and a retired shopkeeper are common anywhere. Neither has a name, a trade beyond that, or a detail a local could connect.
- **Not Christian's store.** The heart doc gives theme 3 as a theme only. No bookstore, café-in-a-bookstore or couple starting a shop appears; the one who follows whims is a young man selling cocoa from a hut that a drift put up.
- **Checked against earlier drafts:** no earlier draft uses Robin's Roost Park, a hut, a chalkboard sign, cocoa as the thing that sold, a tally page, Ecclesiastes 3, Herodotus's couriers or Aesop's miller. Kingsbury Park on Fifth is the public r16 draft's (THE PAGE OF BLANKS), so this draft stays off it.

## Sources (told in our own words)
**There was no web access this round.** The facts below come from the project's docs and the repo, or from general knowledge, and say which. The general-knowledge ones need checking before this ships.
- **The place:** Robin's Roost Park is in the game's PLACES list (js/data/places.js, 798.4, 923.2); the game's streets put it at Superior Street and Fourth Avenue (VEC names), a block north of Fifth.
- **When bookstores sell:** the almanac (js/core/almanac.js, page `books`): U.S. Census Bureau, Monthly Retail Trade, book stores (NAICS 451211), not seasonally adjusted, average monthly shares 2022-2025 (FRED MRTSSM451211USN). December about 1.55, February about 0.80.
- **Summer up north:** the almanac (page `north`): a 2002 study of 20 northern counties, Langlade among them, found summer brought about 52 percent of traveler spending. The game rounds it to "about half".
- **Trails and clubs:** the almanac (page `yearw`): trails open and close by county announcement; in 2025-26 they opened Jan 1; the county keeps more than 500 miles of trail through about ten clubs.
- **A shop's own records:** the almanac (pages `sum` and `local`), quoted above.
- **Antigo silt loam, the state soil since 1983:** claude/story-checklist.md and the round 19 draft's sourced line. **Bohemian settlers:** claude/story-checklist.md ("Bohemians, by way of Manitowoc and Kewaunee"). **The food pantry** as one of the town's membership institutions: claude/story-checklist.md.
- **Ecclesiastes 3:1,** King James Version (1611): public domain, quoted.
- **The Rule of St. Benedict,** ch. 1, on the gyrovagues (general knowledge, to verify): monks who wander from house to house, never settled. Paraphrased; the Rule is public domain.
- **"Neither snow nor rain nor heat nor gloom of night stays these couriers from the swift completion of their appointed rounds"** (general knowledge, to verify): the inscription on the James Farley Post Office in New York (1914), William Mitchell Kendall's rendering of Herodotus, Histories 8.98, on the Persian royal couriers. Public domain; quoted in part. It is not the Postal Service's official motto, and the carrier doesn't say it is.
- **Aesop, "The Miller, His Son, and Their Donkey":** paraphrased; public domain.
- **Confirmation verses** (general knowledge, to verify): in Lutheran practice a pastor often gives each confirmand a Bible verse.
- **Cocoa made with milk and a pinch of salt:** general kitchen knowledge.

## Unverified, check before shipping
There was no web access in round 25. Each of these must be checked:
- **Robin's Roost Park itself:** what it is like in December (the game draws a triangle of snow, a bare tree and a pine). Whether anyone stands around in it in winter, and whether a stand of any kind there would be plausible to locals. The scene treats the hut as a drift thing, but people standing in the park all morning should still ring true.
- **The mail carrier's route (UNVERIFIED):** his hours and walking route downtown, and whether carriers walk Superior on foot at all.
- **A pantry taking potatoes (UNVERIFIED):** whether a food pantry in Antigo takes farmers' potato donations in the way the farmer describes (no pantry is named and no hours are given).
- **The Herodotus/Farley inscription (UNVERIFIED, r25-story-b.js, the carrier's second talk):** the wording, that it is carved on the James Farley Post Office in New York, the 1914 date, Kendall as translator, and Herodotus 8.98 as the source.
- **The gyrovagues (UNVERIFIED, the woman's third talk):** that the Rule of St. Benedict, ch. 1, names monks who wander from house to house this way, and the Rule's "fifteen hundred years".
- **The confirmation-verse custom (UNVERIFIED, the grandpa's second talk):** that a Lutheran pastor gives each confirmand a verse, and that this was done in 1962.
- **Sunset about 4:20 pm in late December** in Antigo (used only to set the preview sky).
- **The snowmobile trails' opening** in 2026-27 is unknown; the man speaks only of last winter (Jan 1, from the almanac).

## Fixed after judging (round 25 judges, Stories must-fix)
1. **The landing.** Under the flag, on the days and hours the hut is out, the PLACES ride now lands in front of the counter (799, 925, facing up), as the other Stories draft's landing does, so the first A talks to the young man. Fallback 798, 924 facing right. Without the flag, and whenever the hut isn't out, the game's own landing (798, 923, facing down) is untouched (the `rideTo` extension in r25-story-b.js checks `dec()` and `hutOn()` and only exists when the flag loads the draft).
2. **The cold.** The grandpa and his granddaughter no longer stand ninety minutes on one sidewalk: they pass twice, 15 minutes each (10:55 to 11:10 on the way to errands, 11:40 to 11:55 back for the cocoa). The mail carrier passes in ten minutes (10:55 to 11:05; 10:25 to 10:35 on the Eve), not 45. All three are still out at the preview hour (Dec 23 at 11).
3. **Privacy.** "The sisters who taught me had an old Rule…" is gone (a privacy question from claude/heart-themes-from-the-store.md: too close to a protected faith-journey detail). She now says plainly: "I read an old Rule once, for monks, fifteen hundred years old… It didn't mean it kindly." Nothing is said of who taught her.
4. **Unverified, marked.** The Herodotus/Farley inscription, the gyrovagues, the confirmation-verse custom, a pantry taking potatoes, and the carrier's route are each marked UNVERIFIED in the list above.
5. **The corner, folded in from the other Stories draft** (r25-story-a; credited in Credits below): in the ending, under HOT COCOA he chalks one small snowflake in the bottom corner of the board, and says one stand-in line: "Whatever I'm in love with that week goes on the corner. The cocoa stays." The picture has no words.
6. **Kept for Christian:** the question about the cue man by the Fig Tree door (question 4 below).

## Questions for Christian
1. **The lesson.** Is "Write down what sold. Read it before you change a thing" the lesson you want a shopkeeper to give? It's the almanac's own, and the act (buy one, write it down, hand over the pencil, leave) carries it. If you'd rather a different one (for example "change one thing at a time"), the act can stay and the line can change.
2. **The place.** Robin's Roost Park is a public spot a block from the Fig Tree, with no business in it. Is a little drift hut there believable to you, or would you rather it stood somewhere else downtown (Kingsbury Park is taken by the public page-of-blanks draft)?
3. **The voices.** Ecclesiastes for the Lutheran grandpa, the Benedictine Rule for the old shopkeeper, Herodotus for the mail carrier: keep, swap or cut any?
4. **The cue outside the Fig Tree.** A man with a paper cup stands by your door (752, 956) on December days, 10:15 to 3:45, under the flag only. Fine there, or would you rather he stood somewhere else on Fifth, or not at all?

## Testing
**After judging (round 25 finish), port 8826, Node Playwright, timezone America/Chicago, scripts in /tmp/r25/sb2/:**
- No page or console errors at 1280x800 and 390x844 (touch), with the flag at the preview hour (Dec 23 at 11) and at 16, on Dec 25, and without the flag.
- With the flag at the preview hour, the PLACES ride lands at 799, 925 facing up, and the first real Z press after the ride's dialog opens the young man's first talk, at both sizes. Without the flag, at 16 (no hut) and on Dec 25, it lands at the game's own 798, 923 facing down, and nobody from the draft is there.
- THE STORY by real keys through the testers' door (Alone, level 1): reading wins (11 right at 1280, 10 at 390, no wrong) and the ending plays with the corner line and its snowflake; mashing A loses gently at both sizes; LEAVE is gentle. The save is byte-identical after LEAVE, loss and win, and G is null back at the title.
- A save made without the flag (798, 923) continues under the flag to the same cell, facing the same way.
- Hours: everyone at Dec 23 11; the grandpa and the girl back at 11:45; only the young man at 12:30; the carrier on the Eve at 10:30; nobody on Dec 25.

Local server, Playwright (Chromium), 1280x800 and 390x844 (hasTouch, isMobile), deviceScaleFactor 1. Scripts in /tmp/r25/sb/scripts/. See the round report for the results run on the committed code.

## Credits
**The corner** in the ending is folded in from the other Stories draft this round (r25-story-a, THE MENU THAT CHANGES), as the judges asked. The structure (held pulls with a true thing and a true decoy, a lesser fiction at half strength, a two-movement fight with a read rule, the testers' door, the save guard) follows the round 21 and 23 winners (r21-story-b, r23-story-a), as the brief asks.

## All stand-in lines (extracted from r25-story-b.js)
Every line below is a stand-in for Christian to rewrite. Names shown on screen (A young man in a new apron, and so on) are stand-ins too.

- Robin's Roost Park (the place name, used in the line after the fight)
- Robin's Roost Park, at Superior Street and Fourth Avenue, Antigo (the hand-back place)
- A man with a paper cup
- The chalk on the board rubs itself out. Where the cup was, it draws a face, yawning.
- “They’re bored of it,” it says, in his voice. “Everybody’s had cocoa. Change it before they say so.”
- The cups you counted
- You tell it what you counted at the counter: a sleeve of fifty cups, thirty-nine left. Eleven in the trash can, each with a brown ring in the bottom. Nobody was bored of it. They drank it.
- The yawning face smears into grey.
- “Cocoa again?”
- It’s true. A man said it, this morning, out loud.
- The board writes it up in big letters, COCOA AGAIN?, and underlines it twice.
- You haven’t looked at his counter yet. The cups are at the right end of it. Count them yourself.
- The chalk draws a sun, a big one, with lines coming off it, and a pair of sunglasses under it.
- “Cocoa’s a winter thing,” it says. “Get ahead of it. Everybody else is behind.”
- The almanac page you read
- You tell it what you read in the almanac, from the Census: across the country, December is the busiest month bookstores have, about one and a half times an ordinary month. February is the quietest.
- Seasons are real. They’re just written down. It’s December. You sell December in December.
- The chalk sun goes thin and runs.
- Summer brings the money
- It’s true. Up north, summer brings about half of what visitors spend all year.
- The board draws a second sun. Then sunscreen. Then a beach ball.
- There’s a page about the months in the almanac. The woman across Superior told you where to read it. Read it yourself.
- The chalk draws a star, and then a different star, and then a star with a bow on it.
- “Something new,” it says. “Then they’ll come. Something new will fix it.”
- The farmer’s potatoes
- You tell it about the farmer on the sidewalk, carrying a sack to the pantry: the same ground his great-grandfather broke, the same crop, every year. Nobody in town is bored of potatoes.
- The star with the bow loses its bow, and then its points.
- New things get looked at
- It’s true. Anything new gets looked at.
- “See?” says the board, and draws something new. Everyone looks. Nobody buys it.
- There’s a farmer on the Superior sidewalk with a sack on his shoulder. Ask him what he grows.
- Tell the one about the donkey
- You tell the old one about the miller and his son taking their donkey to market. Folks laughed that nobody rode it, so the boy got on; then the father; then both; then they carried the donkey, and it fell off a bridge into the river.
- They pleased every passer-by, and lost the donkey.
- The board goes a little dim. Something in it still wants to please the next one.
- Say everybody loves it
- You say everybody loves it. That isn’t what you saw. The board knows it isn’t.
- Over the hut, the awning changes colour again, faster.
- A young man in a new apron
- A woman keeping her walk
- I keep the walk in front of my building. Thirty-one years I kept a shop, and you never stop keeping a walk.
- She knocks the snow off the shovel against the curb.
- You learn to watch a window from across the street, too. Up close you only see your own face in the glass.
- He sold eleven cocoas before ten o’clock. I counted from here. Then a man said “Cocoa again?” and that board went and changed itself.
- Don’t ask him what sold. He’ll tell you what it felt like. Count his cups.
- My first year, I changed my window for every face that walked by. A frown was a verdict. A glance was a promise.
- I read an old Rule once, for monks, fifteen hundred years old. It had a word for monks who wandered from house to house, staying wherever suited them that week. It didn’t mean it kindly.
- There’s an almanac at the bookstore on Fifth. They let you read it at the counter. A page on when shops sell, month by month, from the Census.
- Go read it yourself. Don’t take my word for it, and don’t take that board’s.
- I’m only keeping the walk. It isn’t my shop.
- Every day. That’s the whole secret, and nobody believes it’s the whole secret.
- A grandpa with shopping bags
- She wants cocoa. She saw the cup on the board from the corner. By the time we crossed, it was candles.
- “To every thing there is a season, and a time to every purpose under the heaven.” Ecclesiastes. My confirmation verse. Pastor picked it for me in 1962. I thought it was boring.
- It isn’t saying change everything every minute. It’s saying there’s a right time. Cocoa in December. Lilacs in May.
- We’ll wait a minute. She doesn’t give up on cocoa.
- Two cocoas. She says it’s the best one she ever had. She says that every time. She means it every time.
- His granddaughter
- I want cocoa. I always want cocoa.
- It keeps changing! It was a cup. Then a candle. Then a sun. Who wants a SUN? It’s December.
- I’m still going to want cocoa when it comes back.
- It’s got salt in it. It’s good with salt in it.
- A farmer with a sack on his shoulder
- Potatoes. Fifty pounds, for the food pantry. I bring a sack most weeks, all winter.
- He shifts the sack to the other shoulder without putting it down.
- Antigo silt loam. State soil, since 1983. My great-grandfather broke that ground. His people came over from Bohemia.
- Every few years somebody tells me to try something else in it. I grow potatoes. Nobody in this town ever got bored of potatoes.
- I don’t like to keep them waiting at the pantry. Folks are counting on it.
- Kid finally picked something, I see. Good. Now he has to do it a thousand times.
- A man in a snowmobile jacket
- Waiting on a part. Belt for the sled. Trails don’t open till the county says so. Last winter that was New Year’s Day.
- You want money up here, it’s summer. Summer brings about half of what visitors spend all year up north. Everybody knows that.
- He looks at the hut. “Course, it’s December.”
- Five hundred miles of trail in this county, and every mile a club keeps up. Somebody’s out grooming them on their own time.
- Cocoa. Huh. That’s about right, for December.
- A teenager waiting for a ride
- My ride’s late. That board’s been weird all morning. I filmed it changing. Nobody believes me.
- Anything new gets looked at. That’s just how it works.
- I changed my whole page three times this month. New picture, new name, new everything.
- Nobody noticed any of them. I think I was waiting for somebody to notice.
- Still no ride.
- The board stopped. I didn’t film it. I just watched it stop.
- A mail carrier
- Same route nineteen years. Every house gets the same thing. Their own mail.
- There’s a line carved over the big post office in New York. Some old Greek wrote it about the king’s messengers. Neither snow nor rain nor heat nor gloom of night, and so on.
- “The swift completion of their appointed rounds.” Appointed. Not whatever I feel like that day.
- Three more blocks, and then I get to be warm.
- Bought one on my way back. Good. Same tomorrow, I hope.
- Hi! Hi. Welcome. We have, um.
- He looks up at the sign on the sidewalk to see what they have. It’s changing while he looks.
- It was just here this morning. This hut. With an apron on a hook. I’ve wanted a shop since I was twelve.
- First thing on the board was HOT COCOA. My own. Milk, not water, and a pinch of salt. I brought it in the big thermos.
- Then a guy goes, “Cocoa again?” And the board just… changed. So I went with it.
- Since then it’s been iced tea. Candles. Beef sticks. Sunscreen. Phone cases, for about a minute.
- Nobody’s bought anything since the cocoa. But that just means I haven’t found the right thing yet. Right?
- Thirteen yesterday. I wrote every one down.
- I’m going to look for a little spot for spring. I’ll read what sold first. Then I’ll see.
- Milk, not water. Pinch of salt. Want one?
- He isn’t looking at the sign any more. He’s looking at the big thermos on the counter, with both hands round it.
- The sign on the sidewalk.
- Read it with him
- The right end of the counter. A sleeve of paper cups, the kind that come fifty to a plastic tube. The tube says fifty.
- You count what’s left. You count again, to be sure: thirty-nine.
- In the trash can beside the hut, eleven paper cups, each with a brown ring in the bottom. Somebody drank every one.
- Thirty-nine cups in the sleeve. Eleven in the trash can, drunk to the bottom. You counted them yourself.
- A chalkboard sign on the snow, the folding kind shops put out on a sidewalk.
- While you watch, the chalk rubs itself out from the middle, and draws something new. A cup. A candle. A sun. A cup again, smaller.
- Up over the hut, the stripes on the awning change colour every time it does.
- The sign. The chalk isn’t drawing anything new now. It only draws him, at the counter, looking up at the sign.
- The sign, rubbing itself out again. It’s showing something different. It always is, when you look back.
- Answer it. With what?
- Now the sign shows only him: the young man at the counter, in chalk, looking up at a sign, which shows him looking up at a sign.
- One more change. Just one. The next thing will be the thing.
- Him, at the counter.
- The chalk rubs itself out and holds up a feeling. 
- Cite what sold
- Then somebody real, at the counter. 
- Then the sign has nothing left to show but him.
- He looks at the thermos.
- He won’t look at you.
- What he loves making.
- What he’s afraid of.
- The little park. Snow, the pine, the bend in Fourth Avenue. No hut, no sign. A square of trodden snow where they stood.
- The little park, and the snow.
- The little park.
- Snow under the streetlight, and the pine.
- Snow, the pine, and a square of trodden snow where a hut stood.
- Down Superior, Fifth Avenue is busy with people carrying things home. You can go too.
- You’re standing in the snow where you were. Somebody has put a paper cup in your hands. Cocoa, with salt in it. It’s still hot. Nothing is lost.
- The sign is still changing. It can wait.
- You step back onto the sidewalk. The sign doesn’t follow. It doesn’t have to.
- Behind you, the chalk squeaks, and draws something new.
- “Milk, not water. A pinch of salt. You stir it till it coats the spoon. I like making it. I like it a lot.”
- “And handing it over. Somebody’s hands are cold, and then they’re not. That’s the whole thing.”
- “If I only sell cocoa, I’m just the cocoa guy. Forever. That’s all I’d ever be.”
- “And if they say no to the cocoa, they’re saying no to me. So I change it first. Before they can.”
- Read the moment. A MOOD: CITE SOURCE, what really sold. A CUSTOMER: SERVE THEM. Changing it only feeds it.
- It has only him left. WHAT HE LOVES MAKING: KEEP IT. WHAT HE’S AFRAID OF: OWN IT. Changing it only covers it up.
- The sign runs out of things to draw. There’s nothing on it now but him, in chalk, at the counter.
- It has only him left: what he loves making, and what he’s afraid of.
- Change it! Before they say no!
- They’re bored! Something new!
- Quick, while they’re looking!
- Don’t sell them THAT. Sell them something new!
- Ask what else they want! Ask! Ask!
- They only think they want cocoa.
- Anybody can make cocoa! Be something more!
- That’s small! Think bigger! Change it!
- Cover that up! Write something over it!
- Change the subject! Change the sign!
- A woman frowned at the board. You say what sold: eleven cups by ten o’clock. A frown isn’t a sale, and it isn’t a no. It was cold. People frown in the cold.
- Nobody’s come by in ten minutes. You say what sold this morning, and that it’s the middle of a weekday afternoon. Quiet is an hour, not a verdict.
- A man looked at the board and kept walking. You say what sold. He wasn’t going to buy anything; he was going to the bank. That’s allowed.
- The girl and her grandpa. “Two cocoas, please.” You pour two, and the steam goes straight up in the cold. She holds hers with both mittens.
- The mail carrier, with a dollar out. “Is there still cocoa?” There is. She drinks half of it standing there, and goes on.
- The teenager, without looking up from his phone. “Do you still have the cocoa?” You do. He looks up.
- A man with his collar up, stamping his feet. “Anything hot?” Cocoa. He says it’s exactly what he wanted, and he sounds surprised.
- You pour a cup for the feeling. There’s nobody to hand it to. The feeling walked on.
- You read the customer the morning’s numbers. She nods politely. She wanted cocoa.
- That isn’t for now. Somebody’s standing right in front of you.
- You wipe the board and write something new. ICED TEA. It looks great. Nobody wants it.
- You change it. The chalk squeaks, delighted, and the awning goes another colour.
- You change the subject. The sign changes with you, and what he said goes under the new words.
- You tell him to keep it. He looks at you like you’re crazy. Keeping a fear isn’t the same as saying it.
- There’s nothing to be afraid of in that one. He looks at you, puzzled.
- He isn’t a customer right now, and there’s no number for this part.
- You don’t say anything clever. You say, “Keep that.”
- You don’t argue him out of it. You say, “Yeah. That’s scary. That’s true too.”
- Nothing real was answered this turn. The sign rubs itself out and draws something bigger.
- A FROWN. A woman walking by frowned at the board.
- A QUIET MINUTE. Nobody’s come by for ten minutes.
- A GLANCE. A man looked at the board and kept walking.
- THEY’RE BORED OF IT. A face in chalk, yawning.
- IT’S THE WRONG SEASON. A chalk sun and sunglasses.
- SOMETHING NEW WILL FIX IT. A star, and a different star.
- AT THE COUNTER: the girl and her grandpa, holding up two fingers.
- AT THE COUNTER: the mail carrier, with a dollar out.
- AT THE COUNTER: the teenager, asking if there’s still cocoa.
- AT THE COUNTER: a man stamping his feet. “Anything hot?”
- HIM. What he loves making. He’s looking at the thermos.
- HIM. What he’s afraid of. He won’t look at you.
- He’s looking at the thermos, saying what he loves.
- He won’t look at you. It’s the thing he’s afraid of.
- Step back onto the sidewalk.
- TODAY ONLY unfolds on the snow, as tall as the hut. The chalk rubs itself out and draws something new.
- A chalkboard sign the height of a door. Whatever it says, it has just stopped saying it.
- Under the squeak of the chalk, very faint: what about this? what about this? what about this?
- The sign lets go of him.
- It draws exactly the thing you almost wanted. You reach. It rubs it out.
- Every window on the block goes a new colour at once, all of them asking.
- You tell it the one about the miller and the donkey, and everybody he tried to please. It goes a little dim.
- You don’t have an answer for that one yet. 
- Under the pine, half in the snow, a square of cardboard with chalk on it: SOMETHING NEW TOMORROW. Under that, in pencil, in a tall slanting hand: “Fine. Keep your cocoa. Somebody always wants a change.”
- Under the pine, half in the snow, a square of cardboard with chalk on it: SOMETHING NEW TOMORROW.
- Under that, in pencil, in a tall slanting hand: “Fine. Keep your cocoa. Somebody always wants a change.”
- He laughs, once, a little shaky.
- “Both,” he says. “I love making it, and I’m scared it’s all I’ve got. Okay. Both.”
- The sign goes still. The chalk on it runs together into grey, like chalk in the rain.
- He comes round the counter, wipes the board clean with his sleeve, and writes on it, slowly, in his own hand: HOT COCOA.
- He looks at it a long time, and doesn’t change it.
- Then, down in the bottom corner, small, he chalks one snowflake. “Whatever I’m in love with that week goes on the corner,” he says. “The cocoa stays.”
- The hut around him goes thin, like a picture of a hut, and then it’s only the park: the pine, the snow, and him, with his own big thermos in his arms and a sleeve of paper cups under one elbow.
- Across Superior, the woman who keeps the walk leans her shovel by her door, looks both ways and crosses. She holds out a dollar. “One cocoa.”
- He pours it. She tastes it. “Salt,” she says. “Good.”
- She takes a stub of pencil and a little notebook out of her coat, tears out a page, and writes the date at the top. Under it: COCOA, and eleven little marks. Then a twelfth, for hers.
- She folds his fingers round the pencil. “Every day,” she says. “Write down what sold. Read it before you change a thing.”
- Then she goes back across Superior with her cup, and doesn’t look back to see if he does it.
- The girl is already there, holding up two fingers. He pours two, and makes two marks.
- Somebody stamping their feet on the sidewalk says, “Is that cocoa?” He pours one, and makes a mark.
- The little park is only the little park. The sign is a square of cardboard under his arm, and it says what it said.
- The kid up at the little park on Superior? Cocoa, every day now. Same cocoa. I’m having my second.
- Got this from a kid in a little hut up at the park where Fourth bends into Superior. Best cocoa I’ve had in years.
- Went back for another one and the sign said SUNSCREEN. In December.
- A block north, past Fifth, on Superior. If he’s still got cocoa, get it before it changes.
- Alone, level 1
- My own party, as it is
- (Test) The sign at the little park on Superior, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)
