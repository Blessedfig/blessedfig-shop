// ---------- Hidden contest drafts (game bots, Dec 12, 2026) ----------
// A draft loads only with ?draft=<id> in the address, and only if its id is listed here. Without the flag this
// file does nothing, so the public game and its saves are unchanged. Drafts wait for Christian's yes in
// claude/game-bots-proposals.md; on a yes they are merged into the game proper and removed from this list.
const DRAFTS = {
  // id: 'what it is (round, side, creator)'
  'r1-world-south': 'Round 1 winner, World of Antigo: Saturday on the 800 block (World Builder South)',
  'r1-story-light': 'Round 1 winner, Stories within: the door in Kingsbury Park (Story Weaver Light)',
  'r2-world-south': 'Round 2 winner, World of Antigo: the library on a December afternoon (World Builder South)',
  'r2-story-shadow': 'Round 2 winner, Stories within: Ten Thousand Strong (Story Weaver Shadow)',
  'r3-world-south': 'Round 3 winner, World of Antigo: the Kove as a living hub (World Builder South)',
  'r3-story-shadow': 'Round 3 winner, Stories within: The Man Who Cut the North (Story Weaver Shadow)',
  'r4-world-north': 'Round 4 winner, World of Antigo: Peaceful Valley in winter (World Builder North)',
  'r4-story-shadow': 'Round 4 winner, Stories within: To Be Continued (Story Weaver Shadow)',
  'danny-trim': 'Danny, trimmed, for Christian to read (proposal 24)',
  'r5-world-south': 'Round 5 winner, World of Antigo: the Techno-Puritan families\' Neighbors\' Feast at the fairgrounds (World Builder South)',
  'r5-story-shadow': 'Round 5 winner, Stories within: The Clean Copy, the Techno-Puritan House at 836 Fifth (Story Weaver Shadow)',
  'r6-world-north': 'Round 6 winner, World of Antigo: Fifth Avenue, one winter look (World Builder North)',
  'r6-story-light': 'Round 6 winner, Stories within: who stands behind the counter (Story Weaver Light)',
  'r7-world-inner': 'Round 7 winner, World of Antigo: the Palace block\'s south side on a December evening (World Builder Inner, formerly South)',
  'r7-story-shadow': 'Round 7 winner, Stories within: signs that copy themselves (Story Weaver Shadow)',
  'r8-world-outer': 'Round 8 winner, World of Antigo: Fifth and Clermont after a snowfall (World Builder Outer)',
  'r8-story-shadow': 'Round 8 winner, Stories within: the shelf that pulls, the HORROR shelf (Story Weaver Shadow)',
  'r9-world-outer': 'Round 9 winner, World of Antigo: the Courthouse square on a weekday in December (World Builder Outer)',
  'r9-story-shadow': 'Round 9 winner, Stories within: the Kefka figure\'s first poster (Story Weaver Shadow)',
  'r10-world-inner': 'Round 10 winner, World of Antigo: the U.S. Post Office in the week before Christmas (World Builder Inner)',
  'r10-story-light': 'Round 10 winner, Stories within: the letter that writes back, EVER YOURS (Story Weaver Light)',
  'r11-world-inner': 'Round 11 winner, World of Antigo: Antigo Lake, frozen, on a December Saturday (World Builder Inner)',
  'r11-story-shadow': 'Round 11 winner, Stories within: the Constant Voice\'s first broadcast (Story Weaver Shadow)',
  'r12-world-inner': 'Round 12 winner, World of Antigo: the Antigo Depot in the week before Christmas (World Builder Inner)',
  'r12-story-shadow': 'Round 12 winner, Stories within: the calendar of days that never come (Story Weaver Shadow)',
  'r13-world-inner': 'Round 13 winner, World of Antigo: the swings at Lake Park, the parent archetypes (World Builder Inner)',
  'r13-story-shadow': 'Round 13 winner, Stories within: the porch light, the Mother and the Father (Story Weaver Shadow)',
  'r14-story-light': 'Round 14 winner, Stories within: Daimon\'s final battle, a book on the table (Story Weaver Light)',
  'r14-world-inner': 'Round 14 winner, World of Antigo: where the book is put down, the bench on Spring Brook (World Builder Inner)',
  'r15-world-inner': 'Round 15 winner, World of Antigo: Antigo High School on a school Friday in December, the yearbook in the snow (World Builder Inner)',
  'r16-world-outer': 'Round 16 winner, World of Antigo: noon on Fifth between Clermont and Superior, the sunny side (World Builder Outer)',
  'r15-story-light': 'Round 15 winner, Stories within: the Fleer and the Doom, the gate in the park (Story Weaver Light)',
  'r16-story-shadow': 'Round 16 winner, Stories within: the page of blanks (Story Weaver Shadow)',
  'r17-world-a': 'Round 17 draft r17-world-a',
  'r17-story-b': 'Round 17 draft r17-story-b',
  'r18-world-b': 'Round 18 winner, World of Antigo: the Historical Society Museum on a December Saturday, whose boots (World Builder Inner)',
  'r18-story-b': 'Round 18 winner, Stories within: the do-over, the light on the sled hill (Story Weaver Light)',
  'r19-world-a': 'Round 19 winner, World of Antigo: the living town, who is out, where and when, as lived (World Builder Inner)',
  'r19-story-a': 'Round 19 winner, Stories within: the secret shelf at the library, THE FEW (Story Weaver Shadow)',
  'r21-world-a': 'Round 21 winner, World of Antigo: a December weeknight on the 1000 block of Third Avenue (World Builder Outer)',
  'r21-story-b': 'Round 21 winner, Stories within: SAME AGAIN, the bestseller at the post office (Story Weaver Shadow)',
  'r23-world-b': 'Round 23 winner, World of Antigo: the townsfolk mix in Christmas week, who is really out (World Builder Inner)',
  'r23-story-a': 'Round 23 winner, Stories within: LAST SEEN, wishing someone well from a distance at Remington Lake on Christmas Eve (Story Weaver Shadow)',
  'r24-eve-town': 'Round 24 hidden draft, World of Antigo: Christmas Eve in town, Dec 24 only (studio team)',
  'r25-world-b': 'Round 25 winner, World of Antigo: the town outside downtown in winter (World Builder Inner)',
  'r25-story-b': 'Round 25 winner, Stories within: TODAY ONLY, the menu that follows whims at Robin\'s Roost Park (Story Weaver Light)',
  'r26-guide-b': 'Round 26 draft: pointing players to the rest of the story, the party as the compass (guide b)',
  'r26-no-pulls': 'Round 26 fixes for Christian: nothing pulls you back (loans and interest count open time, consignment sells with play, fewer Fig Tree directions)',
};
const DRAFT_ON = (function () {
  const id = new URLSearchParams(location.search).get('draft');
  if (!id || !/^[a-z0-9-]{1,40}$/.test(id) || !Object.prototype.hasOwnProperty.call(DRAFTS, id)) return '';
  document.write('<script src="js/drafts/' + id + '.js"><\/script>');
  return id;
})();
// ---------- Drafts Christian has made public ----------
// Christian, Dec 19, 2026: "Go for it on the drafts." These load for every player, with or without a flag. Each one
// reaches the player in the town itself (no title-screen entry), keeps its own state in its own localStorage key tied
// to the save, and never writes the game's save. The title-screen testers' doors they carry are hidden by public.js,
// except when that same draft is opened by its own flag. Remove an id here to take it out of the public game again.
// Christian, Dec 21, 2026 ("yes" to proposals 134-139): the living town (r19-world-a) and the secret shelf (r19-story-a).
// Christian, Dec 22, 2026 ("yes to all" on round 21): the weeknight on Third Avenue (r21-world-a).
const DRAFTS_PUBLIC = ['r12-world-inner', 'r16-story-shadow', 'r19-world-a', 'r19-story-a', 'r21-world-a'];
(function () {
  DRAFTS_PUBLIC.forEach(function (id) {
    if (id !== DRAFT_ON && Object.prototype.hasOwnProperty.call(DRAFTS, id)) document.write('<script src="js/drafts/' + id + '.js"><\/script>');
  });
  document.write('<script src="js/drafts/public.js"><\/script>');
})();
