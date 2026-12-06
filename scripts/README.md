# Build scripts

The site is static, so anything that takes real computing is done here, ahead of time, and the results are
committed. Every script is safe to re-run. `build.sh` runs the common ones by name:

```sh
scripts/build.sh classics   # classics-guide/*.json from scripts/classics/entries
scripts/build.sh school     # school-guide/ from the classics entries it covers, then its own app copy
scripts/build.sh catalog    # books/ (the Book Guide) from every guide's data
scripts/build.sh manga      # lens corrections into manga-guide/realign.json, then the small first-load copies
scripts/build.sh reorder    # the manga reorder list by tradition (CSV files for the ordering sheet)
scripts/build.sh all        # classics, school, catalog and manga, in that order
```

`build.sh` rebuilds data, not the guide apps themselves. After changing the manga guide's app (`manga-guide/index.html`
and its scripts), run `classics_fork.py` and then `school_fork.py` so the other two guides pick up the change.

## The guides

| Script | Makes |
| --- | --- |
| `classics_build.py` | The Classics guide's data, outlook, reasons and grades, from the hand-written entries in `classics/` |
| `classics_fork.py` | The Classics guide's app, as a copy of the manga guide's with the wording changed (run once per change to the manga app) |
| `school_fork.py` | The School guide's app, as a copy of the Classics guide's |
| `authors_merge.py` | `authors.js`, the author notes the Classics and School guides share |
| `catalog_build.py` | `books/`, one catalog across every guide |
| `evidence_install.py` | The "Why we say so" evidence box on each guide's book page |
| `numbers_install.py` | The worst-first sort and the "By the numbers" page on each guide |
| `technopuritan.py` | An estimated Techno-Puritan grade for every graded series |
| `manga_lens_fixes.py` | Per-series lens corrections from `manga/lens_fixes.json`, run after the realign merge |
| `manga_slim.py` | Small first-load copies of the manga catalog |
| `manga_cast.py`, `manga_creators.py` | The "Who's who" cast lists, and the creator's own words shown beside the grades |
| `manga_reorder/` | The reorder list by tradition, for ordering stock from direct suppliers |
| `top500_merge.py` | A ranked selection list of school-age books for future guides |

## Pages and places

| Script | Makes |
| --- | --- |
| `sitefamily.py` | The shared "More from The Blessed Fig Tree" list and tap-target fixes on every page |
| `manga_ux.py`, `almanac_ux.py`, `forage_ux.py`, `goose_ux.py` | Each page held to the *Laws of UX* rules the site uses |
| `almanac_maps.py` | The Almanac's GIS maps |
| `town_aisles.py` | Parking aisles for the game's town map, from OpenStreetMap |

## Inputs that live outside this repository

A few steps read raw research that is too large to commit:

- the manga guide's analysis and its realign merge (`deep/realign/merge.py`), which `manga_lens_fixes.py` follows;
- the town GIS and OpenStreetMap extracts used by `town_aisles.py` and `almanac_maps.py`.

Their outputs are committed, so the site never needs them to run.
