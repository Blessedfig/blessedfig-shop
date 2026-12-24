# Chapter Book Guide: working notes

Christian picked chapter books (ages 7 to 12) as the first of the new kids' guides on Dec 24, 2026.

- `shelf.json` lists the reviews this guide borrows from the Classics, School and Christmas entries: `{slug: {ages, form, series}}`. The review itself stays where it was written. `ages` is who usually reads the book, `[youngest, oldest]`. It is our estimate until the publisher's age is looked up, and the page says so.
- New reviews go in `entries/*.json`, in the format in `scripts/classics/README.md`, with ids from 962001. Give each one a line in `shelf.json` too.
- Build: `scripts/build.sh chapter`, then `scripts/build.sh topics`.
- Before it goes live: take `noindex` out of `chapter-guide/index.html`, then add the guide to `SITES` and `jobs` in `scripts/sitefamily.py`, `GUIDES` in `scripts/catalog_build.py`, `books/index.html` (marked "Coming"), the home page and `sitemap.xml`.
