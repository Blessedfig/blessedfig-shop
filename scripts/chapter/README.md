# Chapter Book Guide: working notes

The Picture Book and Teen Book guides (`scripts/picture/`, `scripts/teen/`) are built the same way. All three share `guide-app/shelf.js` and `guide-app/shelf.css`; what differs is in `GUIDE.shelf` in each `index.html`.

Christian picked chapter books (ages 7 to 12) as the first of the new kids' guides on Dec 24, 2026.

- `shelf.json` lists the reviews this guide borrows from the Classics, School and Christmas entries: `{slug: {ages, form, series}}`. The review itself stays where it was written. `ages` is who usually reads the book, `[youngest, oldest]`. It is our estimate until the publisher's age is looked up, and the page says so.
- New reviews go in `entries/*.json`, in the format in `scripts/classics/README.md`, with ids from 962001. Give each one a line in `shelf.json` too, with `"sold": true` when the ages are the publisher's or a bookseller's.
- `age_unset` on an entry says which kinds of content no source covered. The page then shows "Age not established" and keeps the book out of the age lists. Take it out once someone has read the book. Commercial content never sets an age, so it isn't counted.
- `age_set` on an entry, `[age, why]`, is an age a person chose over the scores, such as 7+ for a picture book made to help a grieving child. The page shows the reason. Use it rarely.
- `intent.json` holds what the author said the book was for, in the format at the top of `guide-app/intent.js`: `{slug: {text, url, how, result}}`, or `{none: true}` after a search that found nothing. `how` and `result` go only with an aim the author stated, judged by what characters do and what the story rewards; where an idea came from is not an aim. Never infer an aim. A book with no line hasn't been searched yet. Books with a note in `classics-guide/authors.js` keep their aim and result there.
- What the book touches on goes in `scripts/topics/chapter.json`.
- The first 127 (Dec 24 to 26, 2026) were written from about 840 pages of publishers' listings, reviews and summaries, then checked by a second reader against those notes. Nobody has read the books for this yet.
- Build: `scripts/build.sh chapter`, then `scripts/build.sh topics`.
- Before it goes live: take `noindex` out of `chapter-guide/index.html`, then add the guide to `SITES` and `jobs` in `scripts/sitefamily.py`, `GUIDES` in `scripts/catalog_build.py`, `books/index.html` (marked "Coming"), the home page and `sitemap.xml`.

## Decisions the reviews follow

Christian said "do your best" on these on Dec 25, 2026, so they are working rules that can change:

- Groping, a forced kiss, forced undressing or a threat scores 3 to 6 under Sexuality and is named in the note. 7 or more is for rape and coerced sex that happens to someone in the story. When it is attempted, told as backstory or implied, score it by the table in the codebook and name it.
- Two teens having sex doesn't make a book 18+ by itself. An explicit scene does.
- Drugs named only to warn against them score 3 at most.
- Magic the hero learns is a C for Muslim readers. Magic at the edge of the story is a B.
- A trick that works is a B for Christian, Jewish and Muslim readers, even a kind one.
- A character's own faith never lowers a nonreligious letter. Only a book that asks the reader to believe does.
- A loving family of another faith never lowers a letter for conservative readers.
- Review the edition sold today and mention the older one.
- Commercial is 1 when the only commercial side is that sequels, films or toys exist.
