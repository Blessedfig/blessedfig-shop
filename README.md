# The Blessed Fig Tree

The website of The Blessed Fig Tree, an independent bookstore at 800 5th Avenue in Antigo, Wisconsin:
[theblessedfigtree.com](https://www.theblessedfigtree.com).

It is a static site. Every page is plain HTML, CSS and JavaScript, served as-is by GitHub Pages:
no framework, no bundler, no server. What needs computing is computed ahead of time by the scripts
in `scripts/` and committed as data files.

## What's where

| Folder | What it is |
| --- | --- |
| `index.html` | The home page: hours, the shop, the guides, the game, stays upstairs |
| `guide-app/` | The app the three worldview guides share: one CSS file, one app script and its views ([its own README](guide-app/README.md)) |
| `manga-guide/` | The Manga Worldview Guide: about 3,000 series graded for each family's tradition |
| `classics-guide/` | The Classics Worldview Guide, the shared app for classic books |
| `school-guide/` | The School Reading Guide, the shared app for books schools assign |
| `books/` | The Book Guide: one catalog across all the guides |
| `movies/` | Top 100 movies by type: how they did, and what each story rewards. Romantic comedies first |
| `book-guide/` | The Old Book Guide: materials, dating, and buying used manga and older books |
| `foraging/` | The Langlade County foraging map and field guide |
| `almanac/` | The Antigo Almanac: the county in facts and maps |
| `chili/` | The Great Fifth Avenue Chili Cook-Off, a choose-what-happens story |
| `unwritten/` | The Unwritten, the browser JRPG set in Antigo ([its own README](unwritten/README.md)) |
| `goose.html`, `op/` | Goose Goose, the shop's mascot, and its opening film |
| `helper/` | The "Ask a question" helper shown on every page |
| `img/` | Shared images (`img/originals/` keeps the full-size photos the `.webp` files were made from) |
| `scripts/` | Build scripts that make the guides' data files ([its own README](scripts/README.md)) |
| `tools/check/` | Smoke tests for every page, a behaviour snapshot of the guides, and a seeded test of the game ([how](tools/check/README.md)) |

## Working on it

```sh
python3 -m http.server 8765        # then open http://localhost:8765
scripts/build.sh all               # rebuild the guides' data after editing their sources
```

Code style is enforced by tools, not by taste:

- **JavaScript**: [Prettier](https://prettier.io), settings in `.prettierrc.json`
  (`prettier --write .`). `.prettierignore` skips generated data and scripts, the bundled arcade games, and the
  guides' `index.html` pages (kept as written, since whitespace in them shows on the page).
- **Python**: [Ruff](https://docs.astral.sh/ruff/), settings in `ruff.toml` (`ruff format scripts && ruff check scripts`).
- **Everything**: `.editorconfig` (UTF-8, LF, two spaces; four in Python).

Before pushing a change you can't check by eye, run the checks in `tools/check/` before and after it.

## Rules the content follows

- Guides describe and grade; they don't preach. Wording stays neutral, and every tradition is graded the same way.
- Quotes from sources stay under 15 words; everything else is in our own words, with sources listed.
- Real people appear only with their consent, by first name.
- 18+ titles are labelled, never hidden, and explicit material stays off the site.
