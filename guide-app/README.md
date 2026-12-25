# guide-app: the worldview guides' shared app

The Manga Worldview Guide (`manga-guide/`), the Classics Worldview Guide (`classics-guide/`) and the School Reading
Guide (`school-guide/`) are one app. The app lives here; each guide's `index.html` is a small page that says what is
different about that guide and loads the app. There is no build step: edit a file here and every guide changes.

| File           | What it does                                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------------------------------- |
| `app.css`      | Every style the app uses: layout, the beige theme, the loading screen, the shelf note                            |
| `app.js`       | The app: loading the catalog, the router, the start, browse, popular, philosophy, values, method and title pages |
| `deep.js`      | The family match quiz (`#deep`)                                                                                  |
| `explained.js` | The glossary (`#explained`)                                                                                      |
| `numbers.js`   | By the numbers (`#numbers`) and the worst-first sort                                                             |
| `story.js`     | What happens in it, Where minds change, Actions over words and Talk about it on a title page (on when `GUIDE.storyBlocks` is set) |
| `search.js`    | Title search for every guide and the Book Guide: number titles, misspellings, best match first. Load it before `app.js` |
| `compact.js`   | The short title page: regroups a finished title page into what a parent needs first and closed drawers. Load it last |
| `compact.css`  | Styles for `compact.js` and the "rough guess" mark beside an age                                                 |
| `family.css`   | The family look the two book guides share (linked by `classics-guide/` and `school-guide/` only)                 |

## How a guide page works

A guide's `index.html` holds only what is its own:

1. its `<head>`: title, description, Open Graph tags, canonical URL, fonts, `<link rel="stylesheet" href="../guide-app/app.css">`,
   any look of its own (`family.css`, `library.css`, `school.css`), and `<script src="about.js" defer>`;
2. the header and Explore menu words, the loading screen shown until the catalog arrives, and the
   "Find them on the shelf" note;
3. the shared footer list, kept by `scripts/sitefamily.py` (manga and classics; the School guide's is kept by hand);
4. a `<script>` that sets `window.GUIDE` (below), then, in this order, `../guide-app/search.js`, `app.js`, `deep.js`,
   `explained.js`, `numbers.js`, `story.js`, the guide's own scripts, and `compact.js`.

All of these are classic scripts, so they share one set of globals. A guide's own script can read `D` (the
catalog), `state` (the reader's choices), call `render()`, `link()`, `esc()`, `coverImg()`, `gradeTile()`,
`fitFor()`, `ageBand()` and the rest, and replace a view by assigning it, e.g. `window.viewStart = function () {…}`
(see `classics-guide/family.js` and `school-guide/school.js`). Optional views are picked up when present:
`window.viewAbout` (`#about`), `window.viewHistory` (wired through `viewStart` in `classics-guide/history.js`).

Data stays in each guide's folder and is fetched relative to the page: `data.json`, `realign.json` (and their
`.slim.json` first-load copies), `reasons.json`, `outlook.json`, `technopuritan.json`, `previews.json`,
`topics.json` (What's in it, below), and for the manga guide `entries/*.md`. The scripts in `scripts/` build them.

## What's in it

A title's page lists the topics it touches (adoption, having children, divorce, losing a parent, LGBTQ, racism,
drinking and drugs, war, and faith by religion), and All titles can filter by them (`#see-in` opens the filters).
Every topic is written and shown the same way, with no warning color for any of them, and none changes a grade or an
age. Two things are kept apart: how much of the story it takes up (a moment, a thread, the heart of it) and whether
the story speaks for it, speaks against it, or takes no clear side.

Write the notes in `scripts/topics/books.json` (classics and school) or `christmas.json`, by entry slug, or in
`manga-*.json`, by title id, then run
`scripts/build.sh topics`. The rules for a note are at the top of `scripts/topics_build.py`. Say what happens, and
name what a character is only where the work or its maker does. A guide with no `topics.json` shows none of
this.

## `window.GUIDE`

| Key                   | What it is                                                                                                                                                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `storage.key`         | The localStorage key for the reader's saved choices: `mwg-state2`, `cwg-state2`, `swg-state2`. Never rename one: readers would lose their choices.                                                                           |
| `storage.also`        | Optional list of older keys read (in order) when `key` is empty; the School guide reads `cwg-state2`.                                                                                                                        |
| `storage.inherit`     | Optional key of another guide whose saved tradition, age and band seed a first visit (`mwg-state2` for both book guides).                                                                                                    |
| `words`               | The words for one title and its kind, used all through the app: `item` / `items` / `Item` / `Items` (`series`, or `book` / `books`), and `kind` / `kinds` (`manga`; `classic` / `classics`; `school book` / `school books`). |
| `text`                | The longer phrases that differ, one key each (next table).                                                                                                                                                                   |
| `loadingSizes`        | Byte sizes of each catalog file the page waits for, for the loading bar. Written by `scripts/loading_sizes.py` (run by `scripts/build.sh`).                                                                                  |
| `entryFiles`          | `true` when each entry has its own write-up file in `series/<id>.json` plus `frames.json` (the manga and Christmas guides; made by `scripts/guide_slim.py`). Opening an entry then downloads only that file, not the whole catalog.         |
| `startHero`           | HTML for the picture beside the start page headline (`''` for none).                                                                                                                                                         |
| `publishersInSubline` | `true` to list publishers under each title (manga).                                                                                                                                                                          |
| `storyBlocks`         | `true` to show the story blocks from `story.js` on title pages. They read `turns`, `actions` and `ask`, from `scripts/classics/turns.json`. |
| `findLabelClass`      | Class for the search box label on the start page (`eyebrow`, or `fam-ask` in the book guides).                                                                                                                               |
| `previewSources`      | `{src: v => [link text, line under it]}` for each kind of link in `previews.json` (VIZ, MANGA Plus…; Gutenberg, Standard Ebooks, ask the shop).                                                                              |
| `facts(s)`            | Returns the `[label, value]` rows of a title's facts table; empty values are dropped.                                                                                                                                        |
| `sourceLinks(s)`      | Returns the outside database links shown under a title's tags (AniList, MangaUpdates; Open Library, Wikipedia); empty ones are dropped.                                                                                      |

`text` keys:

| Key                                                        | Where it shows                                                                   |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `headline`, `lede`                                         | Start page heading and the line under it                                         |
| `findLabel`, `findPlaceholder`                             | The start page search box                                                        |
| `findNav`                                                  | The name of the start page in links ("Find manga", "Find a classic")             |
| `aboutBlurb`, `popularName`, `popularBlurb`, `browseBlurb` | Explore cards (`popularName` is also the Popular page heading)                   |
| `browseLede`                                               | First sentence of the All titles page                                            |
| `popularLede`, `popularNote`                               | Popular page: what the ranking is, and where popularity comes from               |
| `bandSource`                                               | Source named after the reasons for a raised minimum age (`' (AniList)'` or `''`) |
| `noPubRating`                                              | Shown when there is no publisher rating (`''` to show nothing)                   |
| `bandFloor`                                                | The paragraph on minimum age bands in the age band legend (HTML)                 |
| `previewEyebrow`, `previewNote`                            | The "look inside" / "read it" box on a title page                                |
| `coverCredit`                                              | Credit under a title's cover                                                     |
| `tagsNote`, `noTags`                                       | Notes on outside content tags                                                    |
| `labelNotAnalyzed`, `labelSummaries`, `labelFull`          | How we grade: what each review label means                                       |
| `sources`                                                  | How we grade: the sources paragraph                                              |
| `dataCredit`                                               | Data sources named in the footer line                                            |

Everything else, including every grade, label and tradition, is the same in every guide.

## Adding a guide (for example, cartoons)

1. **Data.** Make `cartoon-guide/` with `data.json`, `realign.json`, `reasons.json`, `outlook.json`,
   `technopuritan.json`, `previews.json` and the `.slim.json` copies, in the same shape as the other guides
   (`scripts/classics_build.py --out cartoon-guide` is the model: it builds all of them from hand-written entries).
2. **Page.** Copy `classics-guide/index.html` to `cartoon-guide/index.html`. Change the `<head>` (title, description,
   canonical and `og:` URLs), the brand and menu words, the loading screen, the shelf note and the footer's
   `aria-current`. Drop the scripts and styles that belong to the classics (`authors.js`, `family.js`, `history.js`,
   `library.css`) or point them at your own.
3. **Settings.** Rewrite its `window.GUIDE`: a new `storage.key` (e.g. `tvg-state2`, with `inherit: 'mwg-state2'`),
   the `words` (`show` / `shows`, `cartoon` / `cartoons`), every `text` phrase, `loadingSizes` from your two slim
   files' byte sizes, and the `facts`, `sourceLinks` and `previewSources` hooks for your sources.
4. **About page.** Write `cartoon-guide/about.js` setting `window.viewAbout` (copy one of the others for its shape).
5. **Check and link.** Add the page to `tools/check/smoke.py`, a search pair to `SEARCH` in `tools/check/guides.py`,
   and the guide to `SITES` and the page list in `main()` of `scripts/sitefamily.py` (then run it). Run both checks, and add the guide to
   `scripts/catalog_build.py` if it belongs in the Book Guide.
