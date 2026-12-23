# Top 100 movies, by type

One file here makes one page under `movies/`. `romantic-comedies.json` is the first. To add a type (westerns, say),
write `westerns.json` in the same shape, copy `movies/romantic-comedies/index.html` to `movies/westerns/` and change
its words, then run `scripts/build.sh movies`.

## How the 100 are chosen

By a rule, never by hand, so the list can show how a type changed over time: the 100 with the most tickets sold in the
US and Canada. Tickets are the film's gross divided by the average ticket price in the year it came out
(`ticket-prices.json`; years with no published price are filled in between their neighbors).

- `chart` is the pool: `[title, year, US and Canada gross, worldwide gross]`, in millions of dollars, from
  The Numbers' chart for the type. The build ranks it and stops if one of the top 100 has no entry in `films`.
- Old films came back to theaters for years, so their ticket counts are rough.

## How each film is marked

Judge what the characters do and what the story then gives them, not what anyone says (the codebook's section 6).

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
| `hooks` | What draws people in? | one or two from the list the other films use |

`critics` is the Rotten Tomatoes score, `cinemascore` the grade opening-night crowds gave (polls began around 1980),
`crowd` who came, only where a source says. Leave a field out when no source was found.

The words in `findings` are filled in from the marks by `scripts/movies_build.py`, so the numbers can't go stale.
