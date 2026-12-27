# Build scripts

The site is static, so anything that takes real computing is done here, ahead of time, and the results are
committed. Every script is safe to re-run. `build.sh` runs the common ones by name:

```sh
scripts/build.sh classics   # classics-guide/*.json from scripts/classics/entries
scripts/build.sh school     # school-guide/*.json from the classics entries it covers
scripts/build.sh christmas  # christmas-guide/*.json from scripts/christmas/entries, with pictures from pictures.json
scripts/build.sh chapter    # chapter-guide/*.json: reviews shelved from the other guides by scripts/chapter/shelf.json, plus its own entries
scripts/build.sh picture    # picture-guide/*.json, the same way, from scripts/picture/
scripts/build.sh teen       # teen-guide/*.json, the same way, from scripts/teen/
scripts/build.sh catalog    # books/ (the Book Guide, its map and Explore by ideology) from every guide's data
scripts/build.sh manga      # lens corrections and plain-word warnings into the manga guide, then the small first-load copies
scripts/build.sh topics     # each guide's topics.json (What's in it) from scripts/topics
scripts/build.sh titles     # a web page for each well-supported classic, the A to Z list and their sitemap entries
scripts/build.sh records    # who made each review and its standard ids, then a check of the human marks (not in `all`)
scripts/build.sh reorder    # the manga reorder list by tradition (CSV files for the ordering sheet)
scripts/build.sh all        # classics, school, christmas, catalog, manga, topics and titles, in that order
```

`build.sh` rebuilds data only. The guides' app is hand-written code in `guide-app/`, shared by all three guides, so
a change there reaches every guide with no build step (see [guide-app/README.md](../guide-app/README.md)).

## The guides

| Script | Makes |
| --- | --- |
| `classics_build.py` | The Classics guide's data, outlook, reasons and grades, from the hand-written entries in `classics/` |
| `authors_merge.py` | `authors.js`, the author notes the Classics and School guides each serve (written into both) |
| `catalog_build.py` | `books/`, one catalog across every guide |
| `map_build.py` | `books/map/map.json`, where every reviewed title sits by worldview, for the scatter plots |
| `ideas_build.py` | `books/ideas/ideas.json`, every reviewed title under each tradition and philosophy, for Explore by ideology |
| `topics_build.py` | `topics.json` in every guide, the "What's in it" notes from `topics/` |
| `title_pages.py` | A plain page of its own for each classic whose review is sourced and sure enough, so a search for one book can find it |
| `technopuritan.py` | An estimated Techno-Puritan grade for every graded series |
| `manga_evidence.py` | The evidence for each manga's philosophy tags, from `manga/evidence/`: lists what is missing and checks what is written |
| `manga_lens_fixes.py` | Per-series lens corrections from `manga/lens_fixes.json` and the evidence, run after the realign merge |
| `manga_plain_notes.py` | The reviews in plain words, from `manga/plain_notes.json` (warnings) and `manga/plain_text.json` (the rest), in place of the database shorthand |
| `manga_ages.py` | Ages raised, or marked not established, after a second look, from `manga/ages.json` |
| `records_build.py`, `records_check.py` | `records/` (who made each review, when, and its standard ids); checks it with `human_marks/` and `labels/`. Nothing here reaches a page |
| `guide_slim.py` | Small first-load copies of the manga and Christmas catalogs, and one write-up file per title |
| `manga_cast.py`, `manga_creators.py` | The "Who's who" cast lists, and the creator's own words shown beside the grades |
| `manga_reorder/` | The reorder list by tradition, for ordering stock from direct suppliers |
| `top500_merge.py` | A ranked selection list of school-age books for future guides |

## Pages and places

| Script | Makes |
| --- | --- |
| `sitefamily.py` | The shared "More from The Blessed Fig Tree" list and tap-target fixes on every page (the School guide's list is kept by hand in its `index.html`) |
| `bookjar_strip.py` | The ways to give, book jar and shop support (`bookjar/strip.js`), near the bottom of every page; run it after adding or rebuilding a page |
| `almanac_ux.py`, `forage_ux.py`, `goose_ux.py` | Each page held to the *Laws of UX* rules the site uses |
| `almanac_maps.py` | The Almanac's GIS maps |
| `town_aisles.py` | Parking aisles for the game's town map, from OpenStreetMap |

## Inputs that live outside this repository

A few steps read raw research that is too large to commit:

- the manga guide's analysis and its realign merge (`deep/realign/merge.py`), which `manga_lens_fixes.py` follows;
- the town GIS and OpenStreetMap extracts used by `town_aisles.py` and `almanac_maps.py`.

Their outputs are committed, so the site never needs them to run.
