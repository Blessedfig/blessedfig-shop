# Records: who made each review, and its standard ids

`classics.json`, `school.json` and `christmas.json` are written by `scripts/build.sh records`. Don't edit them. Readers never
see them, and no guide's page or data depends on them. The manga guide isn't covered yet: its first analysis was done
outside this repository, so its history starts too late.

**`commits`**: each change that made or changed a rating.

- `committed_by`: the AI named in the commit's co-author line, or `unknown`. It is the AI that saved the work. Helpers it may
  have used are not recorded anywhere.
- `age_rule`: the version of `scripts/codebook/age-rule.md` in the repository at that point, or `null` if there wasn't one. It
  shows which rules existed, not that they were followed.

**`titles`**, by id: `made` and `ratings_changed` point to `commits`, with `what` changed. `made` is when the review first
appeared here. Every one of these reviews is labelled as made from summaries.

**`ids`**: written only on a solid match. `null` or `[]` means blank, not "has none".

- `open_library`: same title and same first author as the cached search result, or listed in `checked.json`.
- `gutenberg`, `standard_ebooks`: only through a solid Open Library match that lists them. An entry's own Gutenberg number
  that Open Library's cached result doesn't list is left blank here.
- `wikipedia`: a source page named exactly like the title, unless two kinds of work here (a song and a book) cite the same page.
- `isbn`, `imdb`, `isrc` (books, films and shows, songs): blank until those sites can be looked up.
