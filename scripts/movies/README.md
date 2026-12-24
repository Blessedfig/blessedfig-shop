# The Movies page

One file here makes one genre on `movies/index.html`. To add a genre (musicals, say):

1. Write `musicals.json` in the same shape as the others.
2. Add `musicals` to `GENRES` in `movies/movies.js`, a link to `#genres` in `movies/index.html`, and a
   `data-genre="musicals"` note there saying where its list comes from.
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
- Comedy, drama and horror: The Numbers' genre charts. Action and adventure, and thriller and crime: two of its charts
  each. Westerns and war: its western chart and its pages for war, World War II and Vietnam. All with older films added
  from Box Office Mojo's all-time list.
- Romance, and science fiction and fantasy: no chart exists, so the pool was put together from several.
- A film in two genres is marked once for the shared fields and shows in both. Use the same box office figures in each.
- Old films came back to theaters for years, so their ticket counts are rough.

## How each film is marked

Every film has `about`, `rewards` and `pays`, a sentence or two each. Judge what the characters do and what the story then gives them, not what anyone says (the codebook's section 6).

### Romantic comedies

| Field     | Question                                                                     | Values                                                                                                                                                         |
| --------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `end`     | Where does the main couple finish?                                           | `married`, `engaged`, `together`, `apart`                                                                                                                      |
| `lie`     | Does one of the couple hide or fake something big from a partner?            | true / false                                                                                                                                                   |
| `amends`  | What comes of the couple's own worst wrong?                                  | `owned`: they come clean or pay something real before the happy ending. `let off`: they get it without that. `paid`: they lose the love. `none`: no real wrong |
| `cheat`   | Is anyone in the main or second story unfaithful?                            | true / false                                                                                                                                                   |
| `taken`   | Is one of the couple promised to or living with someone else when it starts? | true / false                                                                                                                                                   |
| `sex`     | Does the main couple sleep together before marriage, shown or clearly meant? | true / false                                                                                                                                                   |
| `changes` | Who changes or gives up the most?                                            | `him`, `her`, `both`, `neither`                                                                                                                                |
| `over`    | What is love chosen over?                                                    | a word or two                                                                                                                                                  |
| `richer`  | Who has much more money or standing?                                         | `him`, `her`, `even`                                                                                                                                           |

### Family and animation

The hero is the character the story follows. For Fantasia that is Mickey in The Sorcerer's Apprentice.

| Field     | Question                                                                  | Values                                                                            |
| --------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `defies`  | Does the hero go against a parent, ruler, boss or rule?                   | `right`: the story proves them right. `wrong`: it goes wrong and they learn. `no` |
| `lie`     | Does the hero hide or fake something big?                                 | true / false                                                                      |
| `amends`  | What comes of the hero's own worst wrong?                                 | `owned`, `let off`, `none`                                                        |
| `villain` | What becomes of the main villain?                                         | `dies`, `punished`, `changes`, `gets away`, `none`                                |
| `killer`  | If the villain dies, who brings it about?                                 | `hero` (or a friend), `not the hero`, `none`                                      |
| `missing` | Does a child or young hero have a parent dead, missing or gone from home? | true / false                                                                      |
| `elders`  | Are the parents or elders in the story right?                             | `right`, `changes`, `wrong`, `none`                                               |
| `wins`    | What settles the story?                                                   | one word or two from the ones already used                                        |

### Comedy

| Field     | Question                                         | Values                       |
| --------- | ------------------------------------------------ | ---------------------------- |
| `breaks`  | Does the hero break the law or a serious rule?   | `gets away`, `pays`, `no`    |
| `lie`     | Does the hero hide or fake something big?        | true / false                 |
| `amends`  | What comes of the hero's own worst wrong?        | `owned`, `let off`, `none`   |
| `snob`    | Is someone rich, bossy or snobbish brought down? | true / false                 |
| `raunchy` | Do sex or drugs carry much of the humor?         | true / false                 |
| `grows`   | Does the hero end up a better person?            | true / false                 |
| `wins`    | What settles the story?                          | one of the ones already used |

### Drama

| Field     | Question                                     | Values                                                                        |
| --------- | -------------------------------------------- | ----------------------------------------------------------------------------- |
| `end`     | How does it end?                             | `happy`, `bittersweet`, `sad`                                                 |
| `death`   | Does someone at the center of the story die? | true / false                                                                  |
| `right`   | What does doing the right thing earn?        | `rewarded`, `costly`, `not rewarded`. `costly`: the film says it was worth it |
| `amends`  | What comes of the hero's own worst wrong?    | `owned`, `let off`, `paid`, `none`, as above                                  |
| `real`    | Is it about real people?                     | true / false                                                                  |
| `faith`   | Does faith matter to the story?              | true / false                                                                  |
| `against` | What is the hero up against?                 | `society`, `themselves`, `another person`, `war or fate`                      |

### Romance

| Field    | Question                                                  | Values                                                                                         |
| -------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `end`    | Where does the couple finish?                             | `together`, `apart`, `a death`                                                                 |
| `over`   | What stands in the way?                                   | `family or class`, `a marriage`, `war or danger`, `illness or death`, `themselves`, `a secret` |
| `affair` | Is someone unfaithful, and what does the film make of it? | `sided with`, `pays for it`, `no`                                                              |
| `sex`    | Do they sleep together before or outside marriage?        | true / false                                                                                   |
| `amends` | What comes of the couple's own worst wrong?               | `owned`, `let off`, `paid`, `none`, as above                                                   |
| `gives`  | Does one give up something big for the other?             | true / false                                                                                   |
| `harm`   | Does one hit, force or control the other?                 | true / false                                                                                   |

### Action and adventure

| Field     | Question                                            | Values                                                                                 |
| --------- | --------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `villain` | What becomes of the villain?                        | `killed by the hero`, `dies another way`, `beaten alive`, `spared or won over`, `none` |
| `kills`   | How many does the hero kill?                        | `many`, `a few`, `one or two`, `no`                                                    |
| `law`     | Does the hero break the law or orders?              | `proved right`, `no`                                                                   |
| `why`     | Why does the hero fight?                            | `strangers`, `own people`, `orders`, `revenge`, `gain`                                 |
| `amends`  | What comes of the hero's own worst wrong?           | `owned`, `let off`, `paid`, `none`, as above                                           |
| `gives`   | Does the hero give up life or happiness for others? | true / false                                                                           |
| `loss`    | Does the hero lose someone close?                   | true / false                                                                           |

### Science fiction and fantasy

| Field      | Question                                                | Values                                                                                          |
| ---------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `villain`  | What becomes of the villain?                            | `killed by the hero`, `dies another way`, `beaten or still alive`, `spared or won over`, `none` |
| `power`    | What are the magic or machines?                         | `a danger`, `a gift`, `depends`                                                                 |
| `blame`    | Who or what starts the trouble?                         | `greed or pride`, `a ruler`, `outsiders`, `chance`                                              |
| `chosen`   | Is the hero chosen or born special?                     | true / false                                                                                    |
| `stranger` | Does someone feared or strange turn out to be good?     | true / false                                                                                    |
| `gives`    | Does someone good give their life or future for others? | true / false                                                                                    |
| `amends`   | What comes of the hero's own worst wrong?               | `owned`, `let off`, `paid`, `none`, as above                                                    |
| `end`      | How does it end?                                        | `happy`, `bittersweet`, `sad`                                                                   |

### Horror

| Field   | Question                                                        | Values                                                         |
| ------- | --------------------------------------------------------------- | -------------------------------------------------------------- |
| `win`   | What becomes of the evil?                                       | `beaten`, `still out there`, `wins`                            |
| `cause` | What is it?                                                     | `supernatural`, `human`, `animal or alien`, `science or greed` |
| `lives` | Is the main good person alive at the end?                       | `yes`, `no`                                                    |
| `sin`   | Had most of the people who die done something wrong or foolish? | `yes`, `no`                                                    |
| `faith` | What does faith or a blessing do?                               | `helps`, `fails`, `no part`                                    |
| `past`  | Did an old wrong start it?                                      | `yes`, `no`                                                    |
| `gives` | Does someone give their life for others?                        | true / false                                                   |
| `woman` | Is a woman or girl the one who beats it?                        | true / false                                                   |

### Thriller and crime

| Field     | Question                               | Values                                                 |
| --------- | -------------------------------------- | ------------------------------------------------------ |
| `hero`    | Whom do we follow?                     | `law`: police, a spy or a soldier. `crook`, `ordinary` |
| `crime`   | Does the crime pay?                    | `pays`, `punished`, `mixed`                            |
| `villain` | What becomes of the villain?           | `killed`, `arrested or exposed`, `gets away`, `other`  |
| `rules`   | Does the hero break the law or orders? | `yes`, `no`                                            |
| `corrupt` | Is someone in charge crooked?          | `yes`, `no`                                            |
| `accused` | Is an innocent person blamed?          | true / false                                           |
| `family`  | Is a family or marriage at stake?      | true / false                                           |
| `lust`    | Is desire or an affair the trap?       | true / false                                           |
| `cost`    | Does the hero pay a heavy price?       | `yes`, `no`                                            |

### Westerns and war

| Field     | Question                                      | Values                                                             |
| --------- | --------------------------------------------- | ------------------------------------------------------------------ |
| `kind`    | Which is it?                                  | `war`, `western`                                                   |
| `end`     | How does it end?                              | `happy`, `bittersweet`, `sad`                                      |
| `view`    | How is the fighting shown?                    | `right`, `terrible but needed`, `wrong or pointless`, `hardly any` |
| `enemy`   | How is the other side shown?                  | `people`, `plain bad or faceless`                                  |
| `revenge` | What does the film make of revenge?           | `right`, `wrong or empty`, `no part`                               |
| `sorry`   | Is someone troubled by killing?               | `yes`, `no`                                                        |
| `boss`    | Are those in charge wrong or cruel?           | `yes`, `no`                                                        |
| `gives`   | Does someone good give their life for others? | `yes`, `no`                                                        |

### Every genre

| Field   | Question              | Values                                       |
| ------- | --------------------- | -------------------------------------------- |
| `hooks` | What draws people in? | one or two from the list the other films use |

`critics` is the Rotten Tomatoes score, `cinemascore` the grade opening-night crowds gave (polls began around 1980),
`crowd` who came, only where a source says. Leave a field out when no source was found.

The words in `findings` are filled in from the marks by `scripts/movies_build.py`, so the numbers can't go stale.

## The second reading

On December 24, 2026 all ten genres were marked again by AI readers who saw the questions but not the first answers. The
two readings agreed on 6,387 of 7,700 marks (83%). Every difference was settled from a plot summary, and the agreed marks
and the `about`, `rewards` and `pays` sentences were checked against it too. Four films had no summary that would open:
Think Like a Man, Welcome Stranger, The Life and Times of Grizzly Adams and Fantasia. No person has checked the marks.

- Agreement by genre: horror 88%, drama and thriller and crime 87%, romance and westerns and war 85%, family and animation
  81%, romantic comedies and action and adventure 80%, comedy 79%, science fiction and fantasy 77%.
- The weakest questions (Krippendorff's alpha under 0.5, where 1 is full agreement and 0 is chance): horror `sin`; comedy
  `snob`; science fiction `gives`, `blame` and `amends`; romantic comedies `amends`; thriller `rules`. Lean on these least.
- A finding that says something changed over time should show the same direction in both readings and still be there
  after the differences are settled. Findings that failed this were taken out or reworded.
- The action question `law` has no answer for a hero who is proved wrong, so it can't show that rule breakers always win.
