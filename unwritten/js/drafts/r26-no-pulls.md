# Draft r26-no-pulls: nothing pulls you back (game bots, round 26)

Hidden: loads only with `?draft=r26-no-pulls` (listed in `loader.js` DRAFTS, not DRAFTS_PUBLIC). Without the flag the
file is never requested and the public game is unchanged.

Round 25 (studio report) found three things that pull a player back to the game, against villains.md ("Real time away
never powers them, so putting the game down is never punished") and the Keep list ("Nothing pulls you back"). These are
fixes for Christian to take or leave, **each one separate**: every fix is its own block in `r26-no-pulls.js` with its
own switch in `DRAFT_R26_NO_PULLS.K` (`loans`, `interest`, `consign`, `figTalk`). To take one into the game proper,
copy that block (and the shared clock, for fixes 1, 1b and 2).

## The shared clock: how "time away" is measured

- Every 5 seconds while the game is open and visible, the draft writes when it last saw the game open to its own
  localStorage key `unwritten-draft-r26-no-pulls` (`{ sid, seen, fig }`), tied to the save by `G.started`.
- Time away is: the time between `seen` and the next CONTINUE of the same save (game closed), the time the tab was
  hidden (phone switched apps, other tab), and any pause of the heartbeat longer than 20 seconds (computer asleep).
- For each stretch away, each fix moves its own timestamps forward by that much, which is the same as stopping its
  clock while the game is put down. Then it saves, only where the game's own `saveOnHide()` rule says it's safe
  (walking, or in an ordinary room, with no box open). Otherwise the moved times are saved at the game's next save.
- **The save's format doesn't change.** No new fields in the save. Only existing timestamps move, always later
  (in the player's favour), so a save touched by the flag loads and plays the same without it.

## Fix 1: loans count only time the game is open

**The problem.** `banks.js` (`LOAN`, lines 60-65; `loanCheck`, 366-388) dates loans by the real calendar: a payment
falls due every 7 real days, a loan goes into default when more than one payment is over 10 days late, and the cure
notice gives 15 real days. A player who takes a loan and puts the game down for a month comes back to a NOTICE OF
RIGHT TO CURE DEFAULT and `G.credit.late`, then a default on the record. A recent default also blocks a new loan for
30 real days.

**The change.** For every unpaid loan, `start`, `notice`, `defaulted` and `cures` move forward by each stretch of time
away (a paid-off loan's `defaulted` too, for the 30-day rule). All of banks.js's own numbers stay as they are (7, 10,
15, 30 days; a property loan's 120), but they now count only time with the game open. Two words change, as stand-ins:
"Your first payment ... is due in a week." becomes "... is due after a week of playing time.", and the cure notice's
calendar date ("pay $X by 12/31/2026") becomes "pay $X within N days of playing time." (the date would drift).

Note for Christian: with the bank's numbers counted in open time, a payment falls due after a full week of play, which
in practice is "never". If you'd like loans to have weight inside play, the place to change is `LOAN.dueEvery` (for
example one loan week = one hour of play); this draft leaves the numbers alone.

**Old saves (before / after).** Example tested: a save made without the flag holding a $50 loan taken 30 days ago,
nothing paid.
- Without the flag (as today): on load, 4 payments are past due; at the first teller visit the loan gets a cure
  notice and `G.credit.late` = 1. Fifteen real days later it's a default.
- With the flag: on load, nothing is added to the record. A loan with a payment past due and no notice yet has its
  dates moved so the next unpaid payment is due one full loan week from now (the rest follow it a week apart). The
  teller shows the ordinary menu ("Make a loan payment"), no notice, `G.credit` stays empty.
- A loan that already had a notice when the flag arrives keeps it; if its 15 days ran out while the player was away,
  the 15 days start again from now (so the next visit doesn't turn it into a default). A loan already in default stays
  in default (what's already on the record isn't taken away; it can still be paid).
- Later, without the flag again: the moved dates are ordinary timestamps, later than the real ones, so the loan is
  simply further from due. Nothing breaks.
- This load-time rule runs every time the save is opened under the flag, so a payment can only fall due in the middle
  of a session of play, never "while you were gone".

**The test.** `/tmp/r26/c/scripts/keys.js`: the old save without the flag (notice and `late: 1` at the teller, as
today) and with the flag (payment due in 7.00 days, no notice, credit empty, real Enter/arrow presses at the teller);
then the computer "sleeps" 3 days with the game open (Playwright clock): the loan's due date moved 3.00 days, so it is
still 7 days away; then the game is closed for 2 days and CONTINUEd: time to the payment 7.00 days before and after,
position the same cell. A new loan taken by key presses under the flag shows the reworded line.

## Fix 1b: savings interest counts only open time

**The problem.** `accrue()` (banks.js 93-102) credits interest for each real day since `A.last`, so the bank pays you
for being away: something waiting to be collected.

**The change.** Each stretch away moves every open account's `A.last` forward by the same time. Interest builds only
while the game is open (at the placeholder rate that's next to nothing; the point is that time away earns nothing and
costs nothing). Own switch: `K.interest`.

**Old saves.** Interest already credited stays. Interest for days before the flag arrived is still credited at the
next visit (the first time under the flag there's no record of how long the game was away). After that, only open time
counts.

**The test.** keys.js: after the 3-day sleep, `A.last` moved 3.00 days.

## Fix 2: consignment sells with play, and doesn't ask you back

**The problem.** At Christian's Upscale Resale, consigning pays 70% "after a real day" (shops.js 373-416): the screen
says "We sell it for you and you get 70% after a real day.", and on consigning, "Consigned. Check back after a day." A
soft daily return.

**The change.** A consigned thing sells after 10 minutes of the game being open (`K.consignMs`, a placeholder), with
the time away taken off its `at` like the loans. The words, as stand-ins:
- the list title "CONSIGN · PAID AFTER A DAY" becomes "CONSIGN · PAID WHEN IT SELLS";
- the note becomes "We sell it for you and you get 70% when it sells. Placeholder rates.";
- the message becomes "Consigned. It'll sell in its own time.";
- "Check my consignments" is otherwise the same ("Nothing has sold yet. 1 still on the rack." / "Your things sold.
  Here's $X.").

**Old saves.** Anything consigned before the flag is already more than 10 minutes old, so it has sold at the next
"Check my consignments" (tested: a consignment from 2 hours ago pays out under the flag; without the flag it's still
"on the rack"). Without the flag later, `at` is an ordinary (later) timestamp and the real-day rule applies.

**The test.** keys.js, by key presses at the resale counter: Consign something, A on the first item (message above),
Check my consignments right away ("Nothing has sold yet. 1 still on the rack."), 3 days asleep (`at` moved 3.00 days,
still not sold), then 11 minutes of play (stood in by moving `at` back 11 minutes): "Your things sold."

## Fix 3: fewer directions to the Fig Tree in townsfolk talk

**The problem.** `tfTalk` (townfolk.js 1220-1233) adds a line of directions to the Fig Tree (`TF_FIG`, or
`TF_FIGHERE` near it) to most talks: in 300 talks on Dec 24 at 1 pm, 190 (63%) ended with "The Fig Tree on Fifth
is…", "The bookstore at 800 Fifth Ave is… Corner door." and the like, and it stays that way after Christian joins. It
reads like an ad and keeps pulling the player back toward the store.

**The change.** The draft wraps `tfTalk` and drops the directions line (matched exactly against the `TF_FIG` and
`TF_FIGHERE` templates; nothing else in the talk changes):
- none at all once the player has been inside the Fig Tree (its main floor, upstairs, the basement, the Mill or the
  Stacks), or Christian has joined, or a Mill chapter is done;
- before that, at most one talk in four (`K.figEvery`) keeps the line. The first talk that has one keeps it, so a
  new player still hears the way early.
"Been inside" is remembered for this save in the draft's own key (`fig: 1`, tied to `G.started`), so it holds after a
reload. A talk that loses the line is one line shorter; nothing is put in its place.

**Old saves.** Nothing is written to the save. A save that has Christian in the party, or that is standing in the Fig
Tree, gets no directions from the first talk. A save that was inside the Fig Tree before the flag but hasn't recruited
Christian gets the one-in-four rule until the player next steps inside.

**The test.** `/tmp/r26/c/scripts/talk.js`, the same 300-talk sample as round 25 (every Nth townsperson, Dec 24,
1 pm, a new game):

| | before the Fig Tree | after being inside it |
|---|---|---|
| no flag (today) | 190 / 300 (63%) | 190 / 300 (63%) |
| `?draft=r26-no-pulls` | 67 / 300 (22%) | 0 / 300 |

By real key presses (dbg3.js): walking out of the house, Enter on a cyclist gave "Head west, about a block, and you'll
find The Blessed Fig Tree."; the next six talks with one townsperson gave the directions once (the fourth).

## Checked, not changed: a kid can take a loan in the trenchcoat

Yes. `passesAsAdult()` (banks.js) lets a kid player (`G.kid.g` girl or boy) apply for a loan while wearing the
trenchcoat disguise (`G.disguise`, from the two kids in a trenchcoat outside the Hoffman House, bars.js). Without the
coat: "I'm sorry, you have to be 18 to take out a loan." In the coat: "...Oh! Sorry, sir. For a second there I thought
you were a kid." and the loan goes through (tested on the phone: $25 over 4 weeks, signed). This is Christian's design
(his Nov 14 note in banks.js); left as is, for him to decide with fix 1 in mind.

## Other real-time clocks seen, not touched (for Christian)

- property.js: the mortgage takes "about a week and a half" of real days to close ("Come back here to close.",
  lines 183, 402-406); the potato plot can be dug once per 7 real days ("Next dig: <date>"), and the cabin "will keep
  until tomorrow" (lines 518-552). These are the same kind of pull (a real date to come back on). The property loan
  itself is covered by fix 1.
- battle/engine.js 1233: practice once paid per real day; that daily reward was already removed (it now pays once).

## All on-screen stand-ins (marked "(Stand-in.)", stripped in view)

1. "Your first payment of $X is due after a week of playing time."
2. "To cure it, pay $X within N days of playing time." (+ a note to Christian: time away does not count)
3. "CONSIGN · PAID WHEN IT SELLS" (a shop title: titles are drawn as is, so this one carries the marker only in the source comment)
4. "We sell it for you and you get 70% when it sells. Placeholder rates."
5. "Consigned. It'll sell in its own time."
6. "Nothing has sold yet." / "N still on the rack." (unchanged words, marked because the rule behind them changed)

## Christian's answers (Dec 25) and the picks made from them
Christian said "ok" to the three questions without picking answers, so the coordinator's recommendations were used. Each is easy to change.
1. **The kid in the trenchcoat can still take a loan.** Kept as is: it is Christian's own Nov 14 joke (`passesAsAdult` in banks.js).
2. **Loan "week":** the bank's numbers stay as they are, counted only while the game is open. In practice a payment rarely comes due, so a loan never punishes time away. To make loans matter, shorten `LOAN.dueEvery` later.
3. **Real-day waits:** the potato plot and the cabin keep their waits, since nothing is lost by waiting, but their lines no longer name a day to come back (fix 4, switch `K.waits`). "...Next dig: <date>." becomes "You dug here this week. Give the plants time." and "The cabin will keep until tomorrow." becomes "The cabin will keep." Both are stand-ins. The mortgage's "week and a half" is a real fact that costs nothing to wait out, so it stays.
