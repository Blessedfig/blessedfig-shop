# Classics Worldview Guide: working notes (Dec 1, 2026)
Christian: "begin an alternative to manga page for the classics. So similar in all respects, but it goes into the ideology of each classic book."
- App: classics-guide/ in the shop repo: a page shell with its window.GUIDE settings over the shared guide-app/ (see guide-app/README.md). About page: classics-guide/about.js (hand-written).
- Entries: scripts/classics/entries/*.json in the repo (the build's default). Copyrighted books: "copyright": true (no free-text link; an 'ask us for a copy' link instead). olkey/ol_q pin the Open Library work. Build: scripts/classics_build.py -> classics-guide/{data,realign,reasons,outlook,technopuritan,previews}.json (+ .slim copies).
- Entry format (compact): slug,id(900001+),title,author,year,lang,native?,pg (Gutenberg no.),genres,premise,life,overall,hope(G R F L E S P K J N),outlook(h m b),
  content [[cat,score,framing,note]x8], lenses [[lens,strength,stance]], axes [econ,social,cultural,community] (0-10, 5 takes no side; see Leanings below), found [care,loyalty,fairness,sanctity,authority,liberty],
  delivery [style,preachiness,opposing,evidence,[[char,ideology,role,treatment]]], winners, verify[], sources[],
  G {CH,PR,JW,MU,DH,SE: [grade,weight,aligns,concerns]}, F {frame: [...]} overrides incl. Wiccan / Pagan, Scientologist, Satanist, Conservative / traditional, Techno-Puritan, Bahá'í,
  talk {group or frame: question}.
- Groups: CH = 15 Christian traditions incl. Historically Black Protestant; PR = Mainline progressive Protestant, Reform Jewish, Unitarian Universalist, Secular progressive;
  JW = Orthodox + Conservative Jewish; MU = Muslim; DH = Hindu, Buddhist, Sikh, Shinto; SE = Secular humanist, Atheist, Agnostic, Nothing in particular.
- Grade what the work says against what the tradition teaches, never the music, art, fame or heritage. A hymn, prayer or service of one faith is graded by its worship: nonreligious frames D (C if it also carries a strong human message), and each of the four SE frames gets its own reason.
- House rules: neutral words, grade the message (not intensity), quotes under 15 words, no critical-theory framing, evenhanded.
- Where minds change and the two "Talk about it" questions: `turns.json`, by slug (the fields are section 7 of scripts/codebook/age-rule.md). An entry's own `turns` or `ask` wins. All 292 titles have them.
- Actions over words (section 6): `actions` in `turns.json`, a short neutral note written only where what people do, and what comes of it, differs from the message or needs explaining beside it (160 titles). All 292 were compared on Dec 22, 2026.
- Why the author wrote it: `WHY` in `classics-guide/authors.js` (`scripts/authors_merge.py` copies it to the School guide), with the pages each note was checked against in `WHY_SOURCES`. Say "We found no statement" when there is none.
- Who the author was: `AUTHORS` in the same file, with the pages each life was checked against in `LIFE_SOURCES`, by author name. Leave out any detail no page supports. All 214 were checked on Dec 24, 2026.
- Leanings: every batch must run the four scales the same way, as the title pages label them. Economic 0 collective, 10 free market. Social 0 authority, 10 liberty. Cultural 0 traditional, 10 progressive. Community 0 individual first, 10 community first. (On Dec 22, 2026, 31 batches were found with cultural, and mostly social too, written backwards and were turned round.)
