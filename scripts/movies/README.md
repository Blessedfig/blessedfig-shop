# The Movies page

One file here makes one genre on `movies/index.html`. To add a genre (westerns, say):

1. Write `westerns.json` in the same shape as the others.
2. Add `westerns` to `GENRES` in `movies/movies.js`, a link to `#genres` in `movies/index.html`, and a
   `data-genre="westerns"` note there saying where its list comes from.
3. Run `scripts/build.sh movies`.

Each genre asks its own questions, so its file also says how to show them: `eras` (the time groups), `answers` (every
allowed mark and its words), `facts` (what each card lists), `measures` (the bars), `stories` (the "What happens"
filter) and `numbers` (the counts used in `findings`). The last three use tests such as
`{"lie": [true], "end": ["married"]}`: every field named must hold one of the values.

## How the 100 are chosen

By a rule, never by hand, so the list can show how a genre changed over time: the 100 with the most tickets sold in the
US and Canada. Tickets are the film's gross divided by the average ticket price in the year it came out
(`ticket-prices.json`; years with no published price are filled in between their neighbors).

- `chart` is the pool: `[title, year, US and Canada gross, worldwide gross, tickets]`, in millions. The last two are
  optional. Give `tickets` when a published estimate exists, since it counts re-releases properly. The build ranks the
  pool and stops if one of the top 100 has no entry in `films`.
- Romantic comedies: The Numbers' genre chart. Family and animation: The Numbers' "Kids Fiction" and all-time animated
  charts, with Box Office Mojo's ticket estimates.
- Old films came back to theaters for years, so their ticket counts are rough.

## How each film is marked

Every film has `about`, `rewards` and `pays`, a sentence or two each. Judge what the characters do and what the story then gives them, not what anyone says (the codebook's section 6).

### Romantic comedies

| Field | Question | Values |
| --- | --- | --- |
| `end` | Where does the main couple finish? | `married`, `engaged`, `together`, `apart` |
| `lie` | Does one of the couple hide or fake something big from a partner? | true / false |
| `amends` | What comes of the couple's own worst wrong? | `owned`: they come clean or pay something real before the happy ending. `let off`: they get it without that. `paid`: they lose the love. `none`: no real wrong |
| `cheat` | Is anyone in the main or second story unfaithful? | true / false |
| `taken` | Is one of the couple promised to or living with someone else when it starts? | true / false |
| `sex` | Does the main couple sleep together before marriage, shown or clearly meant? | true / false |
| `changes` | Who changes or gives up the most? | `him`, `her`, `both`, `neither` |
| `over` | What is love chosen over? | a word or two |
| `richer` | Who has much more money or standing? | `him`, `her`, `even` |

### Family and animation

The hero is the character the story follows. For Fantasia that is Mickey in The Sorcerer's Apprentice.

| Field | Question | Values |
| --- | --- | --- |
| `defies` | Does the hero go against a parent, ruler, boss or rule? | `right`: the story proves them right. `wrong`: it goes wrong and they learn. `no` |
| `lie` | Does the hero hide or fake something big? | true / false |
| `amends` | What comes of the hero's own worst wrong? | `owned`, `let off`, `none` |
| `villain` | What becomes of the main villain? | `dies`, `punished`, `changes`, `gets away`, `none` |
| `killer` | If the villain dies, who brings it about? | `hero` (or a friend), `not the hero`, `none` |
| `missing` | Does a child or young hero have a parent dead, missing or gone from home? | true / false |
| `elders` | Are the parents or elders in the story right? | `right`, `changes`, `wrong`, `none` |
| `wins` | What settles the story? | one word or two from the ones already used |

### Both

| Field | Question | Values |
| --- | --- | --- |
| `hooks` | What draws people in? | one or two from the list the other films use |

`critics` is the Rotten Tomatoes score, `cinemascore` the grade opening-night crowds gave (polls began around 1980),
`crowd` who came, only where a source says. Leave a field out when no source was found.

The words in `findings` are filled in from the marks by `scripts/movies_build.py`, so the numbers can't go stale.
