'use strict';
// =====================================================================
//  DRAFT r26-guide-b (game bots, round 26). Hidden: loads only with ?draft=r26-guide-b.
//  "Pointing players to the rest of the story": THE PARTY AS THE COMPASS.
//  Round 25 found that after the Story Mill's first chapter the NEXT line turned to the recruits and ended on "The town is
//  yours to explore." while chapters 2-8 were still open; that Christian's join text named a FICTION shelf as next while
//  NEXT named the basement; and that Chapter 2 is lost by a party of two at its suggested level with nothing saying that
//  a third member matters. This draft:
//   1. NEXT follows one order: Chapter 1, then a friend, then the next chapter, a friend, a chapter ... (Danny before
//      Chapter 2, Cecil before 3, Daniel before 4, Vox before 5, the Robin before 6), then Chapters 6, 7 and 8. Each new
//      friend is how the party gets strong enough for the next floor (three fight at once; a new member joins at the
//      party's level, bench.js). Played out of order it simply follows: a friend already found is skipped, and a chapter
//      already freed is skipped. When every written chapter is freed and every friend found: "The town is yours to explore."
//   2. After a chapter is freed, the companion who'd know says one line about where next and who could help (Christian
//      knows Danny; Danny knows Cecil; Cecil, Daniel; Daniel, Vox; Vox, the Robin). After the last written chapter, one
//      line that lets go.
//   3. At a chapter's door (Chapter 2 on), if fewer than three can fight, Christian says one line that three stand
//      steadier and who might come. If the party is well under the floor's level, one line that there's no hurry.
//      A Mill loss with fewer than three adds the same thought once more before the usual GENTLE offer.
//   4. Christian's join text names the basement door as next (the FICTION shelves become "side stories, any time").
//  No counts, no "X of 8", no quest log, no timers. Nothing is saved: everything is read from G.mill.done and
//  G.party.joined, which the game already keeps. Never moves the player. Without the flag this file is never requested.
//  ALL NEW TEXT IS A STAND-IN for Christian to rewrite, marked (Stand-in.) and listed in r26-guide-b.md.
// =====================================================================
const DRAFT_R26_GUIDE_B = (() => {
  if (typeof extend !== 'function' || typeof MILL_CHAPTERS === 'undefined' || typeof uxNext !== 'function') return null;
  const D = (window.DRAFT_R26_GUIDE_B = { err: '' });
  const SI = ' (Stand-in.)';
  const RECRUITS = ['danny', 'cecil', 'daniel', 'vox', 'robin'];
  // NEXT lines for the friends: the game's own wording (core/ux.js), unchanged
  const FIND = {
    danny: 'Find Danny at UMA, the martial arts gym.',
    cecil: 'Find Cecil at Respawn Gaming Lounge.',
    daniel: 'Ask for Daniel at the Palace Theatre.',
    vox: 'Look for Vox in the Antigo Public Library.',
    robin: 'Someone is waiting outside Antigo High School.',
  };
  // who'd know each friend, and what they say after a chapter (the first one in the list who has joined speaks)
  const KNOWS = {
    danny: [['christian', 'Christian', 'Danny at UMA teaches people to keep their feet. Three of us would stand steadier on the next floor.']],
    cecil: [
      ['danny', 'Danny', 'Cecil at Respawn keeps the old games, boxes and all. Good to have on the next floor.'],
      ['christian', 'Christian', 'Cecil at Respawn keeps the old games, boxes and all. Worth asking before the next floor.'],
    ],
    daniel: [
      ['cecil', 'Cecil', 'Ask for Daniel at the Palace. Somebody who knows how a picture is cut together would help up there.'],
      ['christian', 'Christian', 'Ask for Daniel at the Palace. Somebody who knows how a picture is cut together would help up there.'],
    ],
    vox: [
      ['daniel', 'Daniel', "There's a voice in the library's audiobooks. Vox. Worth a listen before the next floor."],
      ['christian', 'Christian', "There's a voice in the library's audiobooks. Vox. Worth a listen before the next floor."],
    ],
    robin: [
      ['vox', 'Vox', 'Something has been waiting outside the high school. The whole town sent it, I think.'],
      ['christian', 'Christian', 'Something has been waiting outside the high school. The whole town sent it, I think.'],
    ],
  };
  const SHORT = {
    danny: 'Danny at UMA, maybe.',
    cecil: 'Cecil at Respawn, maybe.',
    daniel: 'Daniel at the Palace, maybe.',
    vox: 'Vox at the library, maybe.',
    robin: 'Whoever is waiting at the high school, maybe.',
  };
  const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'];
  const written = () => MILL_CHAPTERS.filter(c => !c.unwritten && c.boss);
  const doneMap = () => (G && G.mill && G.mill.done) || {};
  const fighters = () =>
    Object.keys((G && G.party && G.party.joined) || {}).filter(
      id => G.party.joined[id] && CLASSES[id] && !CLASSES[id].summon && id !== 'admin'
    );
  const name = id => (id === 'vox' ? 'Vox' : id.charAt(0).toUpperCase() + id.slice(1));
  // the one place in order: { kind: 'chapter', i } | { kind: 'friend', id } | { kind: 'end' }
  function step() {
    const W = written(),
      done = doneMap(),
      i = W.findIndex(c => !done[c.id]); // the first written chapter not yet freed
    const want = Math.min(RECRUITS.length, i < 0 ? RECRUITS.length : i); // one friend after each chapter freed
    const have = RECRUITS.filter(id => partyHas(id)).length;
    const friend = RECRUITS.find(id => CLASSES[id] && !partyHas(id));
    if (friend && have < want) return { kind: 'friend', id: friend };
    if (i >= 0) return { kind: 'chapter', i: MILL_CHAPTERS.indexOf(W[i]) };
    if (friend) return { kind: 'friend', id: friend };
    return { kind: 'end' };
  }
  D.step = step;
  // a speaker who has joined (falls back to Christian, who is always there once the Mill is open)
  function speaker(list) {
    for (const [id, nm, line] of list) if (partyHas(id)) return [nm, line + SI];
    const [, nm, line] = list[list.length - 1];
    return [nm, line + SI];
  }
  function lastFriend() {
    const order = (G.party && G.party.order) || [];
    for (let k = order.length - 1; k >= 0; k--) if (RECRUITS.includes(order[k]) && order[k] !== 'robin') return order[k];
    return 'christian';
  }

  // ---------- 1. NEXT: one order through the chapters and the friends ----------
  try {
    extend('uxNext', function (next) {
      const base = next();
      if (!G || !G.party || !partyHas('christian')) return base;
      if (!doneMap()[MILL_CHAPTERS[0].id]) return base; // up to Chapter 1, the game's own lines
      const s = step();
      if (s.kind === 'friend') return FIND[s.id];
      if (s.kind === 'chapter')
        return G.inside && G.inside.f === 'mill'
          ? '' // not while you're already in it
          : pubText("The Mill's " + ORD[s.i] + ' floor is open, in the Fig Tree basement.' + SI); // the street banner draws raw text
      return 'The town is yours to explore.';
    });
  } catch (e) {
    D.err = String(e);
  }

  // ---------- 2. after a chapter: the companion who'd know says where next ----------
  try {
    extend('millDone', function (next, c) {
      const first = !doneMap()[c.id];
      const r = next(c);
      if (!first || !DLG || !Array.isArray(DLG.lines)) return r;
      const s = step();
      let line;
      if (s.kind === 'friend') line = speaker(KNOWS[s.id]);
      else if (s.kind === 'chapter') {
        const who = lastFriend();
        line = [
          who === 'christian' ? 'Christian' : name(who),
          'The ' + ORD[s.i] + ' floor is open now. Whenever you want it; no hurry.' + SI,
        ];
      } else
        line = [
          'Christian',
          "The Mill's quiet. The top floor is still a blank page; that one isn't written yet. Go on, the town's yours." + SI,
        ];
      DLG.lines.push(line);
      return r;
    });
  } catch (e) {
    D.err = String(e);
  }

  // ---------- 3. at a chapter's door, and after a loss: the party size that helps ----------
  function sizeLine(after) {
    const s = step(),
      who = s.kind === 'friend' ? s.id : RECRUITS.find(id => !partyHas(id));
    const ask = who ? ' ' + SHORT[who] : '';
    return after
      ? ['Christian', 'Three of us would have held that.' + ask + " Or we go again as we are; it's your call." + SI]
      : ['Christian', 'This floor hits harder than the first. Three of us would stand steadier.' + ask + " Or we go on as we are; your call." + SI];
  }
  const avgLv = () => {
    const ids = typeof partyIds === 'function' ? partyIds() : [];
    return ids.length ? ids.reduce((a, id) => a + ((G.party.m[id] && G.party.m[id].lv) || 1), 0) / ids.length : 1;
  };
  try {
    extend('millEnter', function (next, i) {
      const r = next(i);
      const c = MILL_CHAPTERS[i];
      if (!c || i < 1 || c.unwritten || doneMap()[c.id] || !DLG || !Array.isArray(DLG.lines)) return r;
      if (fighters().length < 3) DLG.lines.push(sizeLine(false));
      else if (avgLv() < millLv(c) - 1)
        DLG.lines.push(['Christian', "We're a little green for this floor. A shelf upstairs or a walk through town first, if you like. No hurry." + SI]);
      return r;
    });
    extend('millLost', function (next) {
      const at = G && G.mill ? G.mill.at : 0;
      const r = next();
      if (at >= 1 && fighters().length < 3 && DLG && Array.isArray(DLG.lines)) DLG.lines.push(sizeLine(true));
      return r;
    });
  } catch (e) {
    D.err = String(e);
  }

  // ---------- 4. Christian's join text names the same next step as NEXT ----------
  try {
    extend('say', function (next, lines, then) {
      if (Array.isArray(lines))
        lines = lines.map(l =>
          Array.isArray(l) && typeof l[1] === 'string' && /^\(Where next: a FICTION shelf here/.test(l[1])
            ? [
                l[0],
                '(Where next: a door has opened in the basement, just down the stairs. The glowing FICTION shelves up here are side stories, any time. Outside, ' +
                  (typeof IS_TOUCH !== 'undefined' && IS_TOUCH ? 'MAP' : 'M') +
                  ' opens the map.)' +
                  SI,
              ]
            : l
        );
      return next(lines, then);
    });
  } catch (e) {
    D.err = String(e);
  }

  // ---------- 5. ask him yourself: "Where to next?" at the counter (folded in from the other round 26 draft) ----------
  // Guidance only when the player asks for it: one more choice in Christian's counter menu, before "Just browsing".
  function where() {
    const s = step(),
      L = [];
    if (s.kind === 'friend') {
      const AT = {
        danny: "Danny's at UMA, the martial arts gym.",
        cecil: "Cecil's at Respawn, the gaming lounge.",
        daniel: 'Ask for Daniel at the Palace Theatre.',
        vox: 'Look for Vox at the library.',
        robin: 'Someone is waiting outside the high school.',
      };
      L.push(['Christian', AT[s.id] + SI]);
      if (fighters().length < 3) L.push(['Christian', 'The next floor runs heavier. Three of us would carry it better than two.' + SI]);
    } else if (s.kind === 'chapter') {
      L.push(['Christian', 'The ' + ORD[s.i] + ' floor of the Mill is open, down in the basement. Whenever you want it; no hurry.' + SI]);
      if (fighters().length < 3) L.push(sizeLine(false));
    } else L.push(['Christian', "Nothing's running down there now. Go see the town." + SI]);
    say(L);
  }
  try {
    if (typeof christianBase === 'function')
      extend('christianBase', function (next) {
        next();
        try {
          if (!partyHas('christian') || !doneMap()[MILL_CHAPTERS[0].id] || !DLG || !DLG.opts) return;
          const at = DLG.opts.findIndex(o => o.t === 'Just browsing');
          const o = { t: 'Where to next?', f: where }; // (Stand-in.)
          if (at >= 0) DLG.opts.splice(at, 0, o);
          else DLG.opts.push(o);
        } catch (e) {
          D.err = String(e);
        }
      });
  } catch (e) {
    D.err = String(e);
  }
  return D;
})();
