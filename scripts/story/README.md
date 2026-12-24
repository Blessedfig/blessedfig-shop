# Holy Books and Old Stories: working notes

Christian asked for this guide on Dec 24, 2026: the holy books of different cultures and the old cultural tales, one story at a time, on the same scale as the other guides.

- `entries/*.json` holds the reviews, in the format in `scripts/classics/README.md` without `G`, `F` or `talk`: **this guide gives no letter grades**. Ids run from 970001.
- Fields of its own: `book` (which holy book or cycle), `passage`, `traditions` (who holds it holy), `kinds` (the kind of story, a key of `KINDS` in `story-guide/stories.js`), `form` (`scripture`), `readings` (`{who, text}`, how different people read it) and `year_label`.
- `evidence/*.json` says why each for or against tag is there. Every quote from the King James Bible, the Book of Mormon and Ganguli's Mahabharata was checked word for word by a script. The Quran translation used for checking is under copyright, so Quran notes give the verse and no quote. The Vedas, Upanishads (Sanskrit) and Ramcharitmanas (Awadhi) were read in the original, so they have no quotes either.
- The `readings` were written from general knowledge and have no sources yet. The page says so. Add sources before launch.
- Scores follow `scripts/codebook/age-rule.md`. A story that only shows women being mistreated "explores" feminism; tag it "Critiqued" only when the story itself argues against it.
- Every story had two readers who scored it without seeing each other's scores. Where their ages differed, a third read it, and each score is the middle of the three.
- Killing that God, a god or a hero orders or does, and the story cheers or rewards, is `thrill` (shown on the page as "Celebrated"), for every faith. Told flatly it is `neutral`; shown as wrong it is `condemned`; `consequences` is for harm to wrongdoers with no killer being cheered.
- Where a wife, slave or captive is given or taken and the text doesn't say whether they agreed, sexual content scores 5 or 6 and the note says so. Force shown in the story scores 7 or more.
- A whole book gets an age only once 25 of its stories are reviewed (`ENOUGH` in `stories.js`), so books with few reviews aren't compared.
- Topics are in `scripts/topics/story.json`. Build: `scripts/build.sh story`, then `scripts/build.sh topics`.
- Our copy of the Ramcharitmanas lacks many closing verses and the Katha Upanishad its second half. Lines written without the text in front of us are listed in `/mnt/project-files/guides/holy-books/to-check/unconfirmed.json`; check them before launch, first of all "Sita's Trial by Fire". Claims in `readings` that need a source are in `lookup.json` beside it.
- Before it goes live: take `noindex` out of `story-guide/index.html`, then add the guide to `SITES` and `jobs` in `scripts/sitefamily.py`, `books/index.html`, the home page and `sitemap.xml`. The shared book search, map and ideas pages expect letter grades, so check them before adding it there.
