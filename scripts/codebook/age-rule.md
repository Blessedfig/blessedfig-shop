# Codebook: content scores and the age rule

This is the written standard every review is scored against, by a person or a model, so that two reviewers looking at
the same book reach the same numbers. It covers the eight content scores and how they become a suggested age.
Christian approved the "how it's shown" and "purpose" parts on Dec 10, 2026. A test on 32 reference works (Dec 10)
set the purpose step's 13+ floor: without it, children's books such as The Giver and Hatchet came out a band younger
than Common Sense Media.

## 1. Score: how much is on the page (unchanged)

Sexual violence that happens to someone in the story scores 7 or 8 when it is not shown explicitly, and 9 or 10 when it
is. When it is only attempted, told as backstory or implied, that minimum doesn't apply: score it by the table below,
and name it in the note (Christian, Dec 24, 2026).

Each category gets 0 to 10 for how much of it there is and how intense the strongest moments are. The score does not
change with the story's message, so the warnings never disappear.

| Score | Meaning |
| --- | --- |
| 0 | None |
| 1 to 3 | Mild: cartoon fights, a kiss, a few rude words, brief peril |
| 4 to 6 | Moderate: blood and injury, frightening scenes, innuendo or fan service, some swearing, drinking |
| 7 to 8 | Strong: graphic violence, nudity or sexual situations, frequent strong language, self-harm shown |
| 9 to 10 | Extreme: gore and torture, explicit sex or sexual violence, drug use shown in detail |

Categories: Violence; Fear and intensity; Sexuality and romance; Language; Substances; Mental health and self-harm;
Imitable behavior; Commercial.

**Substances anchors (Dec 12, 2026).** Christian: "Drinking is mature but societally known." Adults drinking without
getting drunk (a toast, wine at dinner, a pipe or a cigar) is 1 to 2. A drunk adult, drinking played for laughs at
length, or a child drinking or smoking is 3 or more. Drugs and drunk driving start at 4. The 7+ and 10+ limits were
raised by one (to 2 and 3) the same day, so everyday adult drinking alone no longer makes a title older; it is still
scored and shown.

## 2. Shown: how the strongest moments reach the reader

Judge the most intense instances in the category, not the average. A scene the story builds to and slows down for
counts as `dwelt` even without gore: the climax of a children's book is rarely a passing mention.

| Value | Meaning | Example |
| --- | --- | --- |
| `brief` | Named or summed up in a sentence or two, with no sensory detail. | "Many were killed in the battle." |
| `plain` | Told directly and clearly, but without lingering on the physical detail. | A hanging is described in a short paragraph: who, what, the crowd's silence. |
| `dwelt` | Lingered on in sensory detail or repeated, **or drawn on the page or shown on screen**. Any visual medium that shows the act counts as `dwelt`. | A two-page spread of a dismemberment; a paragraph on the wound itself. |

Language and Commercial are always `n/a`: words on the page are the thing itself.

## 3. Purpose: what the story does with it

| Value | Meaning |
| --- | --- |
| `condemned` | The story clearly presents it as wrong or tragic, and its cost is shown. |
| `consequences` | It has real consequences in the story, without the story taking a side. |
| `neutral` | It is simply there; the story takes no stance and nothing follows from it. |
| `thrill` | It is played for excitement, spectacle, humour or titillation, or it is rewarded or made glamorous. |

When a category mixes these, record the one that fits its strongest moments.

## 4. The age rule

1. **Counted score** = score − 2 if `brief`, − 1 if `plain`, − 0 if `dwelt` or `n/a` (never below 0).
2. **Band** = the youngest band whose limits every counted score fits:

   | Category | 7+ | 10+ | 13+ | 16+ |
   | --- | --- | --- | --- | --- |
   | Violence | 3 | 4 | 6 | 8 |
   | Fear and intensity | 3 | 5 | 6 | 8 |
   | Sexuality and romance | 2 | 3 | 5 | 7 |
   | Language | 2 | 3 | 5 | 8 |
   | Substances | 2 | 3 | 4 | 7 |
   | Mental health and self-harm | 2 | 4 | 5 | 7 |
   | Imitable behavior | 3 | 4 | 5 | 7 |

   Anything over the 16+ limits is 18+.
3. **Purpose step**: when the band is 16+ or 18+, lower it by one when every category that keeps the book out of the
   next younger band has purpose `condemned` or `consequences`. The step never reaches below 13+ (for young children,
   what is on the page matters more than the message), and it never applies when one of those categories is Sexuality
   and romance with a score of 7 or more.
4. **Floors still hold**: a title flagged adult (sexual content involving minors, explicit sex, or a pornographic
   rating) is 18+, and the floor from strong reader tags (gore, psychosexual horror and the like) still applies.

5. **The age readers see** is the oldest of three:
   - the content age from steps 1 to 4;
   - **who it is made for**: the youngest band that is the title's real audience and can follow it, whatever its
     content (`scripts/ages/written_for.json`). Walden has nothing mature in it and is not a read-aloud. A gentle
     family film is 7+ even when its leads are grown-ups. Poems, speeches and songs for everyone have no line there.
     When two readers disagree, use the younger band;
   - **the publisher's minimum age**, as one of our bands (PG-13 and TV-14 are 13+, 15+ is 16+, R and TV-MA are 16+).
     Manga does not use this part yet; it would raise about 300 series, and Christian has not decided.

   Badges, filters and the Book Guide all use this age (`shownAge()` in `guide-app/app.js`, `shown_age()` in
   `scripts/catalog_build.py`; keep the two the same). Missing evidence never lowers it.

Titles reviewed before Dec 10, 2026 have no `shown` or `purpose` yet. For them the old rule applies, which is the same
as treating every category as `dwelt` with no purpose step.

5. **A second look** (manga, Christian approved Dec 24, 2026): `scripts/manga/ages.json` lists titles whose own notes
   describe content for older readers than the scores gave, with the age and the reason. It works as a floor.
6. **Age not established**: when the notes only hint at stronger content (a database label nobody describes), don't
   score it low and don't guess. List the title under `not_established` in the same file. Its page says "Age not
   established", and it stays out of every filter below 18+ until someone looks it up.

## 5. Evidence

Each `shown` and `purpose` gets a one-line reason naming the strongest scene, so a reader can check it. If unsure,
say so with "not yet checked"; don't guess toward the younger band.

## 6. Actions over words (Christian, Dec 12, 2026)

"Make sure to analyze actions, not just what people say." Judge a work by what its characters do and what the story
rewards or punishes through outcomes, not only by the moral they state: who gets the happy ending and by what action,
who is shamed or punished and for what, whose lying, theft, defiance, romantic choice, spending or forgiving is
vindicated. "What it teaches" follows the rewarded actions; when they differ from the stated moral, the delivery note
says so neutrally. "Who wins" names the action. Name plot actions a parent would want to know (who chooses whom,
proposals, affairs, a parent leaving, a child deceiving parents, how parents and authorities are shown).

## 7. Where minds change (Christian, Dec 12, 2026)

"We need to specifically, in the future, study when a mindset changes within a story." Every review records the
turns: for each character whose mindset changes (villains and parents too), who, from what to what, what turns it
(the event, person, loss, vision, gift, argument, punishment or faith, and when), whether it happens all at once, over
time, or under pressure more than conviction, what it comes through (their own choice, another person, fear or loss,
the supernatural, faith, circumstance), and whether the story shows the change holding in later actions. A change
counts only if the character then acts differently. If no one's outlook really changes, say so. Field: "turns".

