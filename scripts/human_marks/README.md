# Marks made by people

`marks.json` holds only what a person decided after reading, watching or hearing the work. It is empty until someone marks
something. No script writes to it, no guide reads it yet, and an AI must never fill it in, including by copying its own
rating after a person said "looks fine".

It has two uses: a correction here can't be lost when an AI rates the title again, and every new AI can be tested against
the same marks.

One row per judgment:

```json
{"guide": "classics", "id": 900006, "field": "philosophy", "label": "Christian", "value": "Affirmed",
 "who": "reader-1", "date": "2027-01-05", "knows_it_from": "whole work", "blind": true, "note": ""}
```

| Field | Values |
| --- | --- |
| `guide`, `id` | the guide and the title's `id` in its `data.json` |
| `field` | `philosophy` (value `Affirmed`, `Critiqued`, `Explored` or `Not there`), `idea` (the 14-idea list: `For`, `Against`, `Explores` or `Not there`), `grade` (label is the tradition, value S to F) or `age` (no label, value a number) |
| `label` | the philosophy, idea key or tradition being judged |
| `who` | a code such as `reader-1`. This repository can be read by others, so no names |
| `knows_it_from` | `whole work`, `part of it` or `memory` |
| `blind` | `true` only if they had not seen our rating first |

Check the file with `scripts/build.sh records`.
