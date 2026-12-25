'use strict';
// =====================================================================
//  DRAFT r26-no-pulls (game bots, round 26). Hidden: loads only with ?draft=r26-no-pulls. Without the flag this file is
//  never requested and the game is unchanged.
//  Round 25 found three things that pull a player back, against villains.md ("putting the game down is never punished")
//  and the Keep list ("Nothing pulls you back"). Three separate fixes, each its own block below with its own switch in
//  K, so Christian can take any one of them:
//   1. LOANS count only time the game is open. Time away (tab closed, hidden, computer asleep) is taken off every loan's
//      clock, so being away can never make a loan late or put it in default. Old saves: never punished on load.
//      (1b. INTEREST, the same clock for savings: interest builds while the game is open, not while it is away.)
//   2. CONSIGNMENT sells after a while of play (K.consignMs of open time), not after a real day, and the clerk no longer
//      says "Check back after a day".
//   3. FIG TREE DIRECTIONS in townsfolk talk: none once the player has been inside the Fig Tree (or Christian has
//      joined); before that, at most one talk in four.
//  How time away is measured: this draft keeps one small localStorage key of its own (LK), tied to the save by
//  G.started: when the game was last seen open, and whether this save has been inside the Fig Tree. The game's save
//  keeps its format: the fixes only move existing timestamps forward (start, notice, defaulted, cures, at, last), which
//  is always in the player's favour and reads fine without the flag.
//  Every new on-screen line is a stand-in for Christian, marked (Stand-in.) and listed in r26-no-pulls.md.
// =====================================================================
const DRAFT_R26_NO_PULLS = (() => {
  if (typeof extend !== 'function') return null;
  const D = (window.DRAFT_R26_NO_PULLS = { err: '', away: 0, log: [] });
  const note = e => (D.err = String(e && e.stack ? e.stack : e));
  const K = (D.K = {
    loans: true, // fix 1
    interest: true, // fix 1b
    consign: true, // fix 2
    figTalk: true, // fix 3
    waits: true, // fix 4: no appointment in the potato plot's and the cabin's lines
    beat: 5000, // the heartbeat, ms
    gapMin: 20000, // a pause in the heartbeat longer than this (sleep, a frozen tab) counts as time away
    consignMs: 10 * 60000, // fix 2: a consigned thing sells after 10 minutes of play (placeholder)
    figEvery: 4, // fix 3: before the Fig Tree, at most one talk in this many gives directions
  });
  const LK = 'unwritten-draft-r26-no-pulls';
  const hasG = () => typeof G !== 'undefined' && G && typeof G === 'object';
  const sid = () => (hasG() && G.started ? String(G.started) : 'none');
  function readLS() {
    let s = null;
    try {
      s = JSON.parse(localStorage.getItem(LK) || 'null');
    } catch (e) {}
    return s && typeof s === 'object' ? s : {};
  }
  function writeLS(patch) {
    try {
      const s = Object.assign(readLS(), patch);
      localStorage.setItem(LK, JSON.stringify(s));
    } catch (e) {}
  }

  // ================================================================== THE CLOCK: how long the game was away
  // Called with the length of each stretch the game was put down. Each fix takes that time off its own timestamps.
  const AWAY = [];
  function away(ms) {
    if (!(ms > 0) || !hasG()) return;
    D.away += ms;
    for (const f of AWAY)
      try {
        f(ms);
      } catch (e) {
        note(e);
      }
    // save the moved timestamps now if it's safe (the game's own rule: walking, or in an ordinary room, no box open)
    if (typeof saveOnHide === 'function') saveOnHide();
  }
  const ATTACH = []; // run once each time a save is opened (CONTINUE or NEW GAME), after the time away is taken off
  let attached = null,
    lastBeat = Date.now(),
    hiddenAt = 0;
  function attach() {
    const now = Date.now(),
      s = readLS();
    attached = G;
    // the time since this save was last seen open; the first time under the flag there's no record, and the ATTACH
    // conversions below make sure nothing is late on load anyway
    if (s.sid === sid() && s.seen > 0 && now > s.seen) away(now - s.seen);
    for (const f of ATTACH)
      try {
        f(now);
      } catch (e) {
        note(e);
      }
    if (s.sid !== sid()) writeLS({ sid: sid(), fig: 0 });
    writeLS({ seen: now });
    lastBeat = now;
  }
  function beat() {
    try {
      if (!hasG()) return;
      const now = Date.now();
      if (G !== attached) return attach();
      if (document.hidden) return; // counted on the way back (visibilitychange)
      const gap = now - lastBeat - K.beat;
      if (gap > K.gapMin) away(gap);
      lastBeat = now;
      writeLS({ sid: sid(), seen: now });
    } catch (e) {
      note(e);
    }
  }
  setInterval(beat, K.beat);
  document.addEventListener('visibilitychange', () => {
    try {
      const now = Date.now();
      if (document.hidden) {
        hiddenAt = now;
        if (hasG() && G === attached) writeLS({ sid: sid(), seen: now });
      } else if (hiddenAt) {
        if (hasG() && G === attached) away(now - hiddenAt);
        hiddenAt = 0;
        lastBeat = now;
      }
    } catch (e) {
      note(e);
    }
  });
  window.addEventListener('pagehide', () => {
    if (hasG() && G === attached) writeLS({ sid: sid(), seen: Date.now() });
  });
  // swap say for the length of one call, to reword a line (used by fixes 1 and 3)
  function sayThrough(fn, map) {
    const real = window.say;
    window.say = function (lines, then) {
      return real.call(this, map(lines), then);
    };
    try {
      return fn();
    } finally {
      window.say = real;
    }
  }
  D.away_ = away; // for tests
  D.beat_ = beat;

  // ================================================================== FIX 1: LOANS COUNT ONLY OPEN TIME
  // banks.js keeps every loan's dates as real timestamps (start, notice, defaulted, cures) and checks them against
  // Date.now() at the teller. Moving each one forward by the time away is the same as stopping the loan's clock while
  // the game is put down; banks.js's own rules (7 days to a payment, 10 days late, 15 to cure, 30 after a default,
  // a property loan's 120 days) then all count open time only.
  if (typeof LOAN === 'object' && typeof loanDue === 'function') {
    const live = () => (hasG() && Array.isArray(G.loans) ? G.loans.filter(L => L && L.left > 0) : []);
    function loansAway(ms) {
      if (!K.loans) return;
      for (const L of live()) {
        if (L.start) L.start += ms;
        if (L.notice) L.notice += ms;
        if (L.defaulted) L.defaulted += ms;
        if (Array.isArray(L.cures)) L.cures = L.cures.map(t => t + ms);
      }
      // a paid-off loan that went into default still blocks a new loan for 30 days (banks.js loanDecide): open time too
      if (hasG() && Array.isArray(G.loans))
        for (const L of G.loans) if (L && !(L.left > 0) && L.defaulted) L.defaulted += ms;
    }
    // on load: a save from before the flag may hold a loan whose payment fell due while the player was away. Nothing
    // is taken from what's already on the record (a notice given, a default), but nothing new is added on load:
    //  - a payment past due with no notice yet: the loan's dates move so the next unpaid payment is due one full
    //    loan week from now (and the rest follow it a week apart);
    //  - a notice whose 15 days ran out while away (it would turn into a default at the next teller visit): the 15
    //    days start again from now.
    function loansOnLoad(now) {
      if (!K.loans) return;
      for (const L of live()) {
        const k = L.n - L.left;
        if (L.kind === 'property') {
          if (!L.defaulted && loanPastDue(L, now).length) L.start = now - k * LOAN.dueEvery;
          continue;
        }
        if (!L.notice && !L.defaulted && loanDue(L, k) < now) L.start = now - k * LOAN.dueEvery;
        if (L.notice && !L.defaulted && !L.noCure && now > L.notice + LOAN.cure) L.notice = now;
      }
    }
    AWAY.push(loansAway);
    ATTACH.push(loansOnLoad);
    D.loansAway = loansAway;
    D.loansOnLoad = loansOnLoad;
    // the words: "due in a week" and the cure notice's calendar date both point at the real calendar
    extend('loanAccept', function (next) {
      if (!K.loans) return next();
      return sayThrough(next, lines =>
        lines.map(l =>
          Array.isArray(l) && / is due in a week\.$/.test(l[1])
            ? [
                l[0],
                l[1].replace(/ is due in a week\.$/, ' is due after a week of playing time. (Stand-in.)'),
              ]
            : l
        )
      );
    });
    extend('loanNotice', function (next, id, L) {
      const out = next(id, L);
      if (!K.loans || !L || !L.notice || !Array.isArray(out)) return out;
      const date = ' by ' + new Date(L.notice + LOAN.cure).toLocaleDateString() + '.',
        days = Math.max(1, Math.ceil((L.notice + LOAN.cure - Date.now()) / DAY_MS));
      return out.map(s =>
        typeof s === 'string' && s.includes(date)
          ? s.replace(date, ' within ' + days + (days === 1 ? ' day' : ' days') + ' of playing time.') +
            ' (Stand-in: time away from the game does not count.)'
          : s
      );
    });
  }

  // ================================================================== FIX 1b: SAVINGS INTEREST COUNTS ONLY OPEN TIME
  // banks.js accrue() credits interest for each real day since A.last. Moving A.last forward by the time away means
  // interest builds while the game is open, so there's nothing waiting to be collected after time away.
  if (typeof accrue === 'function') {
    function interestAway(ms) {
      if (!K.interest || !hasG() || !G.acct) return;
      for (const id in G.acct) {
        const A = G.acct[id];
        if (A && A.open && A.last) A.last = Math.min(Date.now(), A.last + ms);
      }
    }
    AWAY.push(interestAway);
    D.interestAway = interestAway;
  }

  // ================================================================== FIX 2: CONSIGNMENT SELLS WITH PLAY
  // shops.js: a consigned thing pays 70% "after a real day" (G.consign: { id, c, at }). Here it sells after
  // K.consignMs of open time: the time away is taken off each `at`, like the loans. Old saves: anything consigned
  // before is already past 10 minutes, so it has sold at the next "Check my consignments".
  if (typeof resaleCollect === 'function' && typeof resaleSell === 'function') {
    function consignAway(ms) {
      if (!K.consign || !hasG() || !Array.isArray(G.consign)) return;
      for (const q of G.consign) if (q && q.at) q.at += ms;
    }
    AWAY.push(consignAway);
    D.consignAway = consignAway;
    extend('resaleCollect', function (next) {
      if (!K.consign) return next();
      const now = Date.now(),
        all = G.consign || [],
        sold = all.filter(q => now - q.at >= K.consignMs),
        wait = all.length - sold.length,
        sum = sold.reduce((s, q) => s + q.c, 0);
      G.consign = all.filter(q => now - q.at < K.consignMs);
      if (sum) earn(sum);
      saveGame();
      say([
        [
          'Clerk',
          (sum ? "Your things sold. Here's " + money(sum) + '.' : 'Nothing has sold yet.') +
            (wait ? ' ' + wait + ' still on the rack.' : '') +
            (wait || !sum ? ' (Stand-in.)' : ''),
        ],
      ]);
    });
    extend('resaleSell', function (next, consign) {
      if (!consign || !K.consign) return next(consign);
      const real = window.shopOpen;
      window.shopOpen = function (title, items, opts) {
        const o = Object.assign({}, opts, {
          note: 'We sell it for you and you get 70% when it sells. Placeholder rates. (Stand-in.)',
          onPick: (it, S) => {
            const r = opts.onPick(it, S);
            if (S && S.msg === 'Consigned. Check back after a day.')
              S.msg = "Consigned. It'll sell in its own time. (Stand-in.)";
            return r;
          },
        });
        return real.call(
          this,
          'CONSIGN · PAID WHEN IT SELLS', // stand-in title (shop titles aren't run through pubText, so no marker on screen)
          items,
          o
        );
      };
      try {
        return next(consign);
      } finally {
        window.shopOpen = real;
      }
    });
  }

  // ================================================================== FIX 3: FEWER FIG TREE DIRECTIONS
  // townfolk.js adds one line of directions to the Fig Tree (TF_FIG, or TF_FIGHERE close by) to about 63% of talks.
  // Here: none once the player has been inside the Fig Tree (this session, or remembered for this save in LK), or once
  // Christian has joined, or once the Mill has been opened (its door is in the Fig Tree basement). Before that, at
  // most one talk in K.figEvery keeps the line (the first talk that has one keeps it).
  if (typeof tfTalk === 'function' && typeof TF_FIG !== 'undefined') {
    const esc = s => s.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
    const figRx = TF_FIG.concat(typeof TF_FIGHERE !== 'undefined' ? TF_FIGHERE : []).map(
      t => new RegExp('^' + esc(t).replace(/\\?\{\w+\\?\}/g, '.+?') + '$')
    );
    const isFig = s => typeof s === 'string' && figRx.some(r => r.test(s));
    let since = K.figEvery - 1; // talks since the last one that gave directions
    let inFig = false;
    // the Fig Tree's own floors (FIG_FLOORS also holds the kid's room, UMA, the museum and others)
    const FIG_OWN = new Set(['main', 'up', 'base', 'mill', 'stacks']);
    function beenInFig() {
      if (inFig) return true;
      if (!hasG()) return false;
      const now =
        (typeof partyHas === 'function' && partyHas('christian')) ||
        !!(G.mill && G.mill.done && Object.keys(G.mill.done).length) ||
        !!(G.inside && FIG_OWN.has(G.inside.f));
      if (now) return markFig();
      const s = readLS();
      return (inFig = s.sid === sid() && !!s.fig);
    }
    function markFig() {
      inFig = true;
      writeLS({ sid: sid(), fig: 1 });
      return true;
    }
    if (typeof enterFig === 'function')
      extend('enterFig', function (next, ...a) {
        if (K.figTalk) markFig();
        return next(...a);
      });
    ATTACH.push(() => {
      inFig = false;
      since = K.figEvery - 1;
    });
    function figFilter(lines) {
      if (!Array.isArray(lines)) return lines;
      const has = lines.some(l => Array.isArray(l) && isFig(l[1]));
      if (!has) return (since++, lines);
      if (!beenInFig() && since >= K.figEvery - 1) {
        since = 0;
        return lines;
      }
      since++;
      return lines.filter(l => !(Array.isArray(l) && isFig(l[1])));
    }
    extend('tfTalk', function (next, n) {
      if (!K.figTalk) return next(n);
      return sayThrough(() => next(n), figFilter);
    });
    D.isFig = isFig;
    D.figSince = () => since;
    D.beenInFig = beenInFig;
  }
  D.on = 1;
  // ================================================================== FIX 4: NO APPOINTMENTS IN THE WAITING LINES
  // Christian, Dec 25 ("ok" to the coordinator's recommendation): the potato plot and the cabin keep their real waits
  // (nothing is lost by waiting), but their lines stop naming a day to come back. The mortgage's week and a half is
  // a real-world fact and costs nothing to wait out, so it stays as it is.
  try {
    extend('say', function (next, lines, then) {
      if (K.waits && Array.isArray(lines))
        lines = lines.map(l => {
          if (!Array.isArray(l) || typeof l[1] !== 'string') return l;
          if (/^You dug here this week\. Give the plants time\. Next dig: /.test(l[1]))
            return [l[0], 'You dug here this week. Give the plants time. (Stand-in.)'];
          if (l[1] === 'You were just up there. The cabin will keep until tomorrow.')
            return [l[0], 'You were just up there. The cabin will keep. (Stand-in.)'];
          return l;
        });
      return next(lines, then);
    });
  } catch (e) {
    note(e);
  }
  return D;
})();
