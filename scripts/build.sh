#!/usr/bin/env bash
# Rebuild the guides' generated files from their sources. Run from anywhere:
#   scripts/build.sh classics | school | christmas | picture | chapter | teen | catalog | manga | topics | titles | reorder | records | all
# Each step is safe to re-run. Check the result with tools/check/ before you push.
set -euo pipefail
cd "$(dirname "$0")/.."

sizes() { python3 scripts/loading_sizes.py "$@"; } # the loading bar needs each catalog file's size
classics() { python3 scripts/classics_build.py && sizes classics-guide && titles; }
school() {
  python3 scripts/classics_build.py --out school-guide --dirs scripts/classics/newer,scripts/classics/short \
    --pick scripts/school/classics_grades.json --grades scripts/school/notes_grades.json
  sizes school-guide
}
christmas() {
  python3 scripts/classics_build.py --out christmas-guide --dirs scripts/christmas/entries \
    --pick scripts/christmas/pick.json --pictures scripts/christmas/pictures.json \
    --intent scripts/christmas/intent.json --offline
  python3 scripts/guide_slim.py christmas-guide
  sizes christmas-guide
}
shelf() { # a guide for young readers: its own reviews, and the ones its shelf.json borrows from the other guides
  python3 scripts/classics_build.py --out "$1-guide" --dirs "scripts/$1/entries" --shelf "scripts/$1/shelf.json" \
    --pictures scripts/christmas/pictures.json --intent "scripts/christmas/intent.json,scripts/$1/intent.json" --offline
  sizes "$1-guide"
}
picture() { shelf picture; }
chapter() { shelf chapter; }
teen() { shelf teen; }
catalog() { python3 scripts/catalog_build.py && python3 scripts/map_build.py && python3 scripts/ideas_build.py; }
manga() { python3 scripts/manga_evidence.py check && python3 scripts/manga_lens_fixes.py && python3 scripts/manga_shown.py && python3 scripts/manga_ages.py && python3 scripts/manga_plain_notes.py && python3 scripts/manga_similar.py && python3 scripts/guide_slim.py manga-guide && sizes manga-guide; }
topics() { python3 scripts/topics_build.py && titles; } # what is in each title: every guide
titles() { python3 scripts/title_pages.py; } # a web page of its own for each well-supported classic
reorder() { python3 scripts/manga_reorder/build.py && python3 scripts/manga_reorder/csvs.py; }
records() { python3 scripts/records_build.py && python3 scripts/records_check.py; } # who made each review, ids, human marks: nothing readers see

case "${1:-}" in
  classics | school | christmas | picture | chapter | teen | catalog | manga | topics | titles | reorder | records) "$1" ;;
  all) classics && school && christmas && picture && chapter && teen && catalog && manga && topics ;;
  *) sed -n '2,4p' "$0"; exit 1 ;;
esac
