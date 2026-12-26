# One table between the three label lists

The work is marked with three lists. None replaces another; `crosswalk.json` says how they line up.

| List | Used for |
| --- | --- |
| 41 philosophies (33 in `data.json`, one retired and nine added by `realign.json`) | the manga, classics, school and Christmas guides |
| 14 ideas (`SYS`, `CLS`, `FEM`…) | songs, and the count of how common each idea is |
| Questions about what happens (`law`, `view`, `faith`…) | films, a different set for each genre |

**This is a draft that no person has checked.** Nothing reads it yet.

- `match`: `same` (either label could be used), `close` (one is a bit wider; read the note), `part` (they overlap, and one
  must never be turned into the other without looking at the title).
- `films` are only hints. They say what happens, not what a story argues, so they never count as a mark for an idea.
- `guides_only`: philosophies with no matching idea on the 14-idea list.
- Strengths don't convert: the guides use 1 to 10, songs 1 to 3, and the count none.
