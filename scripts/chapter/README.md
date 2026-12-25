# Chapter Book Guide: working notes

Christian picked chapter books (ages 7 to 12) as the first of the new kids' guides on Dec 24, 2026.

- `shelf.json` lists the reviews this guide borrows from the Classics, School and Christmas entries: `{slug: {ages, form, series}}`. The review itself stays where it was written. `ages` is who usually reads the book, `[youngest, oldest]`. It is our estimate until the publisher's age is looked up, and the page says so.
- New reviews go in `entries/*.json`, in the format in `scripts/classics/README.md`, with ids from 962001. Give each one a line in `shelf.json` too, with `"sold": true` when the ages are the publisher's or a bookseller's.
- `age_unset` on an entry says which kinds of content no source covered. The page then shows "Age not established" and keeps the book out of the age lists. Take it out once someone has read the book. Commercial content never sets an age, so it isn't counted.
- What the book touches on goes in `scripts/topics/chapter.json`.
- The first 84 (Dec 24 and 25, 2026) were written from about 620 pages of publishers' listings, reviews and summaries, then checked by a second reader against those notes. Nobody has read the books for this yet.
- Build: `scripts/build.sh chapter`, then `scripts/build.sh topics`.
- Before it goes live: take `noindex` out of `chapter-guide/index.html`, then add the guide to `SITES` and `jobs` in `scripts/sitefamily.py`, `GUIDES` in `scripts/catalog_build.py`, `books/index.html` (marked "Coming"), the home page and `sitemap.xml`.
