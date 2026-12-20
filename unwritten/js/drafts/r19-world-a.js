'use strict';
// =====================================================================
//  DRAFT r19-world-a (game bots, round 19, World of Antigo). Hidden: loads only with ?draft=r19-world-a.
//  "The living town: who is out, where, and when", as lived from inside.
//  Calibrates the live routines (js/core/tfroutine.js, RT) to claude/town-day-data.md without rebuilding them: nothing
//  in tfroutine.js is edited. Under the flag each townie's day plan and each stayer's window out of doors come from this
//  file instead, through the same caches RT already reads (n._pd/n._pl and n._sd/n._sw are given getters here, so RT's
//  own plan(), stayWin(), walkNow(), the census's RT.plan and everything downstream run unchanged).
//   - Who: a routine type per person, by the way they look (tfLook age), not by their old flavour: retirees (the elders,
//     about one adult in three), workers (about 7 grown-ups in 10 of the rest; shift types by seed), grown-ups at home,
//     school kids and teens.
//   - When: weekday, Saturday and Sunday differ; a winter factor (December to February: home by dark, shorter dog walks,
//     fewer people standing out of doors) and a summer one (June to August: no school, long afternoons, evening strolls
//     on Fifth until about 8:30). Weekday noon is the lunch peak; morning walks round the block, 7:00 to 8:45. School days walk kids to the nearest school and home at dismissal; the
//     Sunday church walk; workers' errands on the way home; the Saturday plateau from mid-morning to mid-afternoon.
//     School bell times, the winter break, church and shift times are INDUSTRY NORMS, unverified (see the .md).
//   - The inner side, a handful of small moments (no save data, no localStorage):
//     the dog walked at the same minute every morning; the grown-up who waits at the school door at dismissal and the
//     kid who comes out to them; the one worker in twenty who walks; the same pew; the same stops in the same order.
//   - The shared day (folded in from the rival draft r19-world-b): cars by the hour, house windows dark at 10 on work
//     nights, and the hospital 7-to-7 and second-shift (2:30-11) workers.
//  Preview: &hour=15.2 (0-24, also moves the sun), &day=wed (sun..sat: the most recent such day), or &date=2026-12-16.
//  ALL NEW TEXT IS A STAND-IN for Christian to rewrite, marked (Stand-in.) below and listed in r19-world-a.md.
// =====================================================================
const DRAFT_R19_WORLD_A = (() => {
  if (typeof RT !== 'object' || !RT || typeof TF === 'undefined' || typeof extend !== 'function') return null;
  const D = (window.DRAFT_R19_WORLD_A = { err: '', on: 0 });
  const note = e => (D.err = String(e && e.stack ? e.stack : e));
  const H = 3600;
  const rng = s => {
    let a = s >>> 0 || 1;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  const pickN = (u, cum) => cum.findIndex(c => u < c);
  const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);

  // ------------------------------------------------------------------ the knobs (RT.P, extended under the flag only)
  Object.assign(RT.P, {
    out: [0.25, 0.7, 0.93, 1], // grown-ups at home: errands a weekday (mean 1.1; downtown neighbours also stroll)
    stay: [10, 35],
    bmin: [35, 80], // shorter winter strolls (was 60-150)
  });
  const W = (RT.P.r19 = {
    retOut: [0.25, 0.7, 0.95, 1], // retirees' errands, weekday
    satOut: [0.15, 0.55, 0.9, 1], // grown-ups' errands, Saturday
    retSat: [0.25, 0.7, 0.95, 1],
    kidSat: [0.35, 0.8, 1], // kids' and teens' outings on a day with no school
    sunOut: [0.75, 0.95, 1], // Sunday: little shopping (after church, a few)
    workShare: 70, // of the grown-ups who are not retired, percent who work (county participation 57.9% of all 16+)
    walkWork: 20, // one worker in this many walks to work (5-7% walk; town-day-data.md section 2)
    afterWork: 0.55, // odds of an errand on the way home
    church: { retiree: 0.45, worker: 0.3, home: 0.3, kid: 0.25, teen: 0.2 },
    churchAt: [7.75, 9.25, 10.25], // service starts (industry norm, unverified)
    browse: { retiree: [0.2, 0.65, 1], home: [0.3, 0.75, 1], worker: [0.6, 0.92, 1], kid: [0.6, 0.9, 1], teen: [0.5, 0.88, 1] },
    browseSat: [0.15, 0.6, 1],
    browseSun: [0.55, 0.9, 1],
    vis: [0.3, 0.65, 0.9, 1], // visitors' trips downtown, weekday
    visSat: [0.2, 0.55, 0.85, 1],
    visSun: [0.6, 0.9, 1, 1],
    // school (industry norms, unverified): elementary 7:55-3:10, middle and high 7:45-3:15; kids walk up to about
    // 120 cells (~480 m), teens 160 (~640 m); farther, a bus or a car (not seen on foot)
    bellE: [7.92, 15.17],
    bellS: [7.75, 15.25],
    walkE: 120,
    walkS: 160,
    pickup: 0.9, // odds a waiting grown-up comes to the door on a school day
    breakDays: [[12, 23], [1, 1]], // winter break, Dec 23 to Jan 1 (a norm; the district calendar decides)
    morningWalk: 0.6, // retirees with a walk at the same minute every morning
    dark: { kid: 16.75, teen: 17.5, retiree: 16.75 }, // winter: home by dark (sunset about 4:20)
    outdoorWinter: 0.7, // the winter factor on standing out of doors
    dogSlotsWinter: [7, 7.5, 8, 11.75, 14.5, 15.25],
    // the morning walk round the block (7:00-8:45): retirees and some grown-ups at home, 12-22 minutes with stops
    // (a dog sniffing, a word with a neighbour), never far from home
    morningHome: 0.5, // grown-ups at home; and workers who start at 9:30 or later, at this share times 0.6
    morningMin: [15, 30],
    // weekday lunch (town-day-data: noon is the lunch peak)
    lunch: { retiree: 0.7, home: 0.6, worker: 0.5 }, // workers: the day shifts near downtown step out for lunch
    onFifth: 0.75, // a stroll's next stop is on Fifth, when one is in reach
    // summer (June to August): no school from Jun 10 (a norm), long light, evening strolls until about 8:30
    summerBreak: [6, 10],
    summerOut: [0.15, 0.55, 0.85, 1],
    summerEve: 0.45, // odds a grown-up near downtown takes an evening stroll (6 to 8:30 pm)
    summerVis: [0.15, 0.45, 0.8, 1],
    summerBmin: [60, 150],
    browseSummer: [0.1, 0.45, 1], // downtown neighbours' strolls on a summer weekday (not at work)
    summerStay: 1.25, // more people standing out of doors
    // shifts (industry norms, unverified), folded in from the rival draft r19-world-b: hospital 7 to 7 (three days
    // in seven), the plant's second shift 2:30 to 11 pm
    hospDays: 3,
  });

  // ------------------------------------------------------------------ the calendar
  const md = () => {
    const d = new Date(RT.day * 86400000);
    return [d.getUTCMonth() + 1, d.getUTCDate()];
  };
  const winter = () => {
    const m = md()[0];
    return m === 12 || m <= 2;
  };
  const summer = () => {
    const m = md()[0];
    return m >= 6 && m <= 8;
  };
  function schoolDay() {
    if (RT.wd === 0 || RT.wd === 6) return false;
    const [m, d] = md(),
      [[m0, d0], [m1, d1]] = W.breakDays;
    if ((m === m0 && d >= d0) || (m === m1 && d <= d1)) return false;
    // summer: out from Jun 10 to the end of August (a norm; the district calendar decides)
    if ((m === W.summerBreak[0] && d >= W.summerBreak[1]) || m === 7 || m === 8) return false;
    return true;
  }
  const darkFor = rl =>
    winter() ? W.dark[rl] || 21.5 : rl === 'kid' ? 20 : rl === 'teen' ? 21 : summer() && rl === 'retiree' ? 20.75 : 21.5;

  // ------------------------------------------------------------------ who is who
  function role(n) {
    const a = typeof tfLook === 'function' ? tfLook(n).age : 'adult';
    if (a === 'kid') return 'kid';
    if (a === 'teen') return 'teen';
    if (a === 'elder') return 'retiree';
    return hash(n.seed, 1901) % 100 < W.workShare ? 'worker' : 'home';
  }
  // shifts (industry norms, unverified): plants about 6-2:30, care 7-3:30, day jobs 7:30-4:30, shops 9:30-6; and, folded
  // in from the rival draft r19-world-b, the hospital's 7-to-7 (three days in seven) and the plant's second shift 2:30-11
  function shift(n) {
    const h = hash(n.seed, 1902) % 100;
    return h < 25
      ? [6, 14.5, 'plant']
      : h < 35
        ? [7, 19, 'hosp']
        : h < 45
          ? [14.5, 23, 'second']
          : h < 55
            ? [7, 15.5, 'care']
            : h < 80
              ? [7.5, 16.5, 'day']
              : [9.5, 18, 'shop'];
  }
  // a weekday at work? (hospital people work three days in seven, any day of the week)
  const worksToday = n => {
    const k = shift(n)[2];
    return k === 'hosp' ? hash(n.seed, RT.day) % 7 < W.hospDays : RT.wd >= 1 && RT.wd <= 5;
  };
  let ELEM = null,
    SEC = null;
  function schools() {
    if (ELEM) return;
    ELEM = [];
    SEC = [];
    for (const b of BLD) {
      if (b.type !== 'school' || !b.door || b.gone || !RT.door(b)) continue;
      if (/elementary|grade school|peace lutheran school/i.test(b.name || '')) ELEM.push(b);
      else if (/middle school|high school/i.test(b.name || '')) SEC.push(b);
    }
  }
  function schoolOf(n, A) {
    schools();
    const rl = role(n),
      L = rl === 'kid' ? ELEM : SEC;
    let best = null;
    for (const b of L) if (!best || dist(RT.door(b), A) < dist(RT.door(best), A)) best = b;
    if (!best || dist(RT.door(best), A) > (rl === 'kid' ? W.walkE : W.walkS)) return null;
    return best;
  }
  // a kid's waiting grown-up: someone in the same home who is retired or at home (an elder first)
  let WAITER = null; // kid -> grown-up, and grown-up -> kid
  function pairs() {
    if (WAITER) return;
    WAITER = new Map();
    const byHome = new Map();
    for (const n of TF) if (n.tw === 1) (byHome.get(n.home) || byHome.set(n.home, []).get(n.home)).push(n);
    for (const L of byHome.values()) {
      const kids = L.filter(n => role(n) === 'kid'),
        big = L.filter(n => role(n) === 'retiree').concat(L.filter(n => role(n) === 'home'));
      for (const k of kids) {
        const g = big.find(m => !WAITER.has(m));
        if (!g) break;
        WAITER.set(k, g);
        WAITER.set(g, k);
      }
    }
  }
  const kindOf = b => (typeof roomKind === 'function' ? roomKind(b) : 'shop');
  const GROWN = /taphouse|tavern|\bpub\b|saloon|liquor|off-sides|jack's|bar & grill|brew/i;
  const kidOk = b =>
    !GROWN.test(b.name) && !/^(bar|bank|office|garage|salon|court)$/.test(kindOf(b)) && b.type !== 'church';
  const isFood = b => /^(cafe|bakery|bar)$/.test(kindOf(b)) || /restaurant|pizza|grill|diner|cafe|coffee/i.test(b.name || '');

  // ------------------------------------------------------------------ downtown (the same blocks as tfroutine.js CORE)
  const CORE = [705, 912, 806, 1012];
  const NOT_DEST = /^(house|apartments|garage|shed|barn|farmhouse|school)$/;
  const LOCKED = typeof ROOM_LOCKED !== 'undefined' ? ROOM_LOCKED : new Set(['802 5TH AVE', '808 5TH AVE']);
  const nearCore = (p, m) => p[0] > CORE[0] - m && p[0] < CORE[2] + m && p[1] > CORE[1] - m && p[1] < CORE[3] + m;
  let CORE_D = null;
  const coreDests = () =>
    CORE_D ||
    (CORE_D = BLD.filter(
      b =>
        b.door && !b.gone && b.name && b.enter && !NOT_DEST.test(b.type) && !LOCKED.has(b.addr) &&
        b.type !== 'church' && RT.door(b) && nearCore(b.door, 0)
    ));
  const isFifth = b => /\b5TH AVE\b/i.test(b.addr || '');
  const CORE_NB = new Map();
  function coreNb(at) {
    const k = at[0] * 4096 + at[1];
    if (!CORE_NB.has(k)) CORE_NB.set(k, coreDests().filter(b => dist(b.door, at) <= 30 && dist(b.door, at) >= 6));
    return CORE_NB.get(k);
  }

  // ------------------------------------------------------------------ outings, in RT's own shape
  function anchorOf(n) {
    RT.dests(n); // fills n._an
    return n._an;
  }
  // a walk from the anchor through stops and home again: {T, est, pts, legs, delay, skip} (legs found by RT on demand)
  function mk(n, A, t0, stops, stays, tag) {
    let t = t0,
      at = A;
    const T = [],
      est = [];
    const pts = stops.map(b => RT.door(b)).concat([A]);
    for (let i = 0; i < pts.length; i++) {
      T.push(t);
      const e = dist(at, pts[i]) * 1.3 * n.rpace + 4;
      est.push(e);
      t += e + (i < stays.length ? stays[i] : 0);
      at = pts[i];
    }
    return { T, est, pts, legs: pts.map(() => null), delay: pts.map(() => 0), skip: pts.map(() => 0), end: t, r19: tag };
  }
  // one long leg whose cells are made here (lazily, on first look): a loop out and back, or a wait at a door
  function mkOne(n, t0, dur, box, build, tag) {
    const legs = [];
    let cache;
    Object.defineProperty(legs, 0, {
      get() {
        if (cache === undefined) {
          try {
            cache = build() || [];
          } catch (e) {
            note(e);
            cache = [];
          }
        }
        return cache;
      },
      set(v) {
        cache = v;
      },
      enumerable: true,
      configurable: true,
    });
    return { T: [t0], est: [dur], pts: [box], legs, delay: [0], skip: [0], end: t0 + dur, r19: tag };
  }
  const path = (a, b) => (a && b ? RT.astar(a[0], a[1], b[0], b[1], 14, 14000, null) : null);
  // pick `k` stops from the nearest-first list, nearer ones more often (as tfroutine.js does)
  function pickStops(r, pool, k, food) {
    const stops = [],
      P = food ? pool.filter(e => isFood(e.b)) : pool;
    const L = P.length ? P : pool;
    for (let j = 0; j < k && L.length; j++) {
      const e = L[Math.floor(Math.pow(r(), 1.8) * L.length)];
      if (stops[stops.length - 1] !== e.b) stops.push(e.b);
    }
    return stops;
  }
  const stayFor = (r, vis) => {
    const [a, b] = vis ? RT.P.vstay : RT.P.stay;
    return (a + r() * (b - a)) * 60;
  };
  function stroll(n, A, r, rl, mins) {
    const stops = [],
      stays = [];
    const bm = summer() ? W.summerBmin : RT.P.bmin,
      len = (mins || bm[0] + r() * (bm[1] - bm[0])) * 60,
      kidish = rl === 'kid' || rl === 'teen';
    let at = nearCore(A, 0) ? A : null,
      used = 0;
    const bs = () => (RT.P.bstay[0] + r() * (RT.P.bstay[1] - RT.P.bstay[0])) * 60;
    if (!at) {
      let best = null;
      for (const b of coreDests())
        if ((!kidish || kidOk(b)) && (!best || dist(b.door, A) - (isFifth(b) ? 12 : 0) < dist(best.door, A) - (isFifth(best) ? 12 : 0))) best = b;
      if (!best) return null;
      stops.push(best);
      stays.push(bs());
      at = best.door;
      used = dist(A, at) * n.rpace + stays[0];
    }
    while (used < len && stops.length < 60) {
      const opts = coreNb(at);
      let b = null;
      // Fifth is the street people walk: three stops in four are on it, when one is in reach
      const fifth = r() < W.onFifth ? opts.filter(isFifth) : opts,
        O = fifth.length ? fifth : opts;
      for (let tries = 0; tries < 5 && !b; tries++) {
        const c = O[Math.floor(r() * O.length)];
        if (c && c !== stops[stops.length - 1] && (!kidish || kidOk(c))) b = c;
      }
      if (!b) break;
      stops.push(b);
      const st = bs();
      stays.push(st);
      used += dist(at, b.door) * n.rpace + st;
      at = b.door;
    }
    return stops.length ? { stops, stays } : null;
  }

  // the morning walk: the same minute every day (theirs, by the seed), round the block to a nearby door and home again,
  // 12-22 minutes with a few stops on the sidewalk along the way (a dog sniffing, a word with a neighbour)
  const MORNING = new Map(); // day -> anchors of today's morning walkers (the "fresh" treatment near their doors)
  function morning(n, A, pool, r) {
    const at = 7 + (hash(n.seed, 1906) % 7) * 0.25 + ((n.seed % 3) * 5) / 60;
    const near = pool.filter(e => e.d >= 6 && e.d <= 20),
      X = near.length ? RT.door(near[hash(n.seed, 1907) % near.length].b) : RT.door(pool[0].b);
    const mins = W.morningMin[0] + r() * (W.morningMin[1] - W.morningMin[0]),
      dur = Math.max(mins * 60, dist(A, X) * 2 * n.rpace * 1.4 + 10);
    if (!MORNING.has(RT.day)) MORNING.set(RT.day, new Map());
    MORNING.get(RT.day).set(A[0] * 4096 + A[1], A);
    return mkOne(n, at * H, dur, X, () => {
      const p1 = path(A, X),
        p2 = path(X, A);
      if (!p1 || !p2 || p1.length < 2 || p2.length < 2) return [];
      const P = p1.concat(p2.slice(1)),
        extra = Math.floor(dur / n.rpace) - (P.length - 1);
      if (extra <= 0) return P;
      // most of the stopping is on the sidewalk in front of home, going out and coming back (the dog, a neighbour);
      // the rest along the way
      const side = i => RT.cost(P[i][0], P[i][1]) === 1;
      let first = -1,
        last = -1;
      for (let i = 1; i < Math.min(P.length - 1, 8) && first < 0; i++) if (side(i)) first = i;
      for (let i = P.length - 2; i > Math.max(0, P.length - 9) && last < 0; i--) if (side(i)) last = i;
      // two from one house don't stand on one cell
      if (n.seed % 2 && first >= 0 && first + 1 < P.length - 1 && side(first + 1)) first++;
      if (n.seed % 2 && last > 1 && side(last - 1)) last--;
      const add = new Map(),
        put = (i, k) => add.set(i, (add.get(i) || 0) + k);
      const mid = [];
      for (let i = 4; i < P.length - 4; i += Math.max(4, Math.floor(P.length / 4))) if (side(i)) mid.push(i);
      const ends = [first, last].filter(i => i >= 0);
      if (!ends.length && !mid.length) put(0, extra);
      else {
        const e = ends.length ? Math.floor((mid.length ? 0.7 : 1) * extra) : 0,
          m = extra - e;
        ends.forEach((i, j) => put(i, Math.floor(e / ends.length) + (j === 0 ? e % ends.length : 0)));
        mid.forEach((i, j) => put(i, Math.floor(m / mid.length) + (j === 0 ? m % mid.length : 0)));
      }
      const L = [];
      for (let i = 0; i < P.length; i++) {
        L.push(P[i]);
        for (let k = add.get(i) || 0; k > 0; k--) L.push(P[i].slice());
      }
      return L;
    }, 'morning');
  }

  // ------------------------------------------------------------------ the day's plan, by routine type
  function plan(n) {
    if (!n.tw) return [];
    const A = anchorOf(n),
      L = RT.dests(n);
    if (!A) return [];
    const r = rng(hash(n.seed * 2654435761, RT.day * 97 + 19)),
      wd = RT.wd,
      sat = wd === 6,
      sun = wd === 0,
      school = schoolDay(),
      vis = n.tw === 2,
      rl = vis ? 'visitor' : role(n),
      kidish = rl === 'kid' || rl === 'teen',
      dark = darkFor(kidish ? rl : rl === 'retiree' ? 'retiree' : 'grown');
    const fixed = [],
      flex = []; // {t0, stops, stays, food, tag} or a made outing (fixed)
    const pool = L.filter(e => e.b.type !== 'church' && (!kidish || kidOk(e.b)));
    const errand = (t0, food, tag) => {
      const k = vis ? 1 + pickN(r(), [0.2, 0.6, 1]) : 1 + pickN(r(), RT.P.chain);
      const stops = pickStops(r, pool, k, food);
      if (stops.length) flex.push({ t0: t0 * H, stops, stays: stops.map(() => stayFor(r, vis)), tag });
    };
    const block = []; // hours at work (most drive: unseen), kept free of errands
    const summ = summer();
    if (vis) {
      const cnt = pickN(r(), sun ? W.visSun : sat ? W.visSat : summ ? W.summerVis : W.vis);
      for (let i = 0; i < cnt; i++) {
        const u = r();
        errand(
          sun ? 11 + r() * 3 : u < 0.25 ? 11.5 + r() * 1.5 : sat ? 9.5 + r() * 6 : 9.5 + r() * (summ ? 9.5 : 7),
          u < 0.25,
          'errand'
        );
      }
    } else if (sun) {
      // Sunday: church in the morning for some (service times: a norm), a late-morning brunch, little shopping
      const c = L.find(e => e.b.type === 'church');
      if (c && r() < (W.church[rl] || 0.3)) {
        const at = W.churchAt[hash(n.seed, 1905) % W.churchAt.length]; // the same service every week
        const o = mk(n, A, (at - 0.1 - r() * 0.15) * H - dist(A, RT.door(c.b)) * 1.3 * n.rpace, [c.b], [3600 + r() * 900], 'church');
        fixed.push(o);
      }
      if (!kidish && r() < 0.15) errand(11 + r() * 1.5, true, 'brunch');
      for (let i = pickN(r(), W.sunOut); i > 0; i--) errand(12.5 + r() * 3, false, 'errand');
    } else if (kidish) {
      if (school) {
        const S = schoolOf(n, A);
        if (S) {
          const bell = rl === 'kid' ? W.bellE : W.bellS,
            d0 = dist(A, RT.door(S)) * 1.3 * n.rpace;
          const t0 = (bell[0] - 0.05 - r() * 0.15) * H - d0,
            out = (bell[1] + r() * (rl === 'kid' ? 0.06 : 0.13)) * H;
          fixed.push(mk(n, A, t0, [S], [Math.max(600, out - t0 - d0 - 4)], 'school'));
        }
        if (r() < (rl === 'kid' ? 0.25 : 0.35)) errand(15.5 + r() * (rl === 'kid' ? 0.5 : 1.25), false, 'after');
      } else
        for (let i = pickN(r(), W.kidSat); i > 0; i--)
          errand((rl === 'kid' ? 10 : 11) + r() * (summ ? 7.5 : 5), false, 'errand'); // summer: the long afternoons
    } else if (rl === 'retiree') {
      // a walk at the same minute every morning (the minute is theirs, not the day's): round the block and home again
      if (hash(n.seed, 1904) % 100 < W.morningWalk * 100 && r() < 0.9 && pool.length) fixed.push(morning(n, A, pool, r));
      const cnt = pickN(r(), sat ? W.retSat : W.retOut);
      for (let i = 0; i < cnt; i++) {
        const u = r();
        errand(u < 0.65 ? 9 + r() * 2.5 : u < 0.85 ? 11.5 + r() * 1.5 : 13 + r() * 2, u >= 0.65 && u < 0.85 && r() < 0.6, i ? 'errand' : 'order');
      }
    } else if (rl === 'worker' && (!sat || shift(n)[2] === 'hosp') && worksToday(n)) {
      const [s0, s1, kind] = shift(n);
      block.push([(s0 - 0.5) * H, (s1 + 0.25) * H]);
      // one in twenty walks: the same door every day (a stand-in workplace: the nearest place open at that hour)
      if (hash(n.seed, 1903) % W.walkWork === 0) {
        const wk = pool.find(e => !/^(bar)$/.test(kindOf(e.b)) && e.d >= 6);
        if (wk) {
          const d0 = dist(A, RT.door(wk.b)) * 1.3 * n.rpace;
          const t0 = (s0 - 0.12 - r() * 0.1) * H - d0;
          fixed.push(mk(n, A, t0, [wk.b], [(s1 - s0 + 0.12) * H + r() * 300], 'work'));
        }
      }
      if ((kind === 'second' || kind === 'shop') && hash(n.seed, 1908) % 100 < W.morningHome * 60 && r() < 0.85 && pool.length)
        fixed.push(morning(n, A, pool, r));
      if (kind === 'second') {
        if (r() < 0.6) errand(9.5 + r() * 3, r() < 0.3, 'errand'); // the second shift does its errands in the morning
      } else if (kind === 'hosp') {
        if (r() < 0.15) errand(19.4 + r() * 0.6, true, 'errand');
      } else if (r() < W.afterWork) errand(s1 + 0.15 + r() * 1.1, r() < 0.3, 'errand');
    } else {
      // grown-ups at home (and workers on a day off): the errand plateau, a lunch bump and a supper bump
      if (rl === 'home' && hash(n.seed, 1908) % 100 < W.morningHome * 100 && r() < 0.85 && pool.length) fixed.push(morning(n, A, pool, r));
      const cnt = pickN(r(), sat ? W.satOut : summ ? W.summerOut : RT.P.out);
      for (let i = 0; i < cnt; i++) {
        const u = r();
        if (sat) errand(u < 0.15 ? 11.5 + r() * 1.5 : 9.5 + r() * 6, u < 0.15, 'errand');
        else
          errand(
            u < 0.25 ? 11.5 + r() * 1.5 : u < 0.85 ? 9 + r() * 7.5 : 17 + r() * (summ ? 2.5 : 1.5),
            u < 0.25 || u >= 0.85,
            'errand'
          );
      }
    }
    // downtown neighbours stroll Fifth now and then
    if (!vis && nearCore(A, 45)) {
      const working = rl === 'worker' && block.length,
        kind = working ? shift(n)[2] : '',
        lunchDay = !sat && !sun && !kidish;
      const nb = pickN(
        r(),
        sun ? W.browseSun : sat ? (summ ? W.browseSummer : W.browseSat) : summ && !working ? W.browseSummer : W.browse[working ? 'worker' : rl] || W.browse.home
      );
      for (let i = 0; i < nb; i++) {
        const lunch = lunchDay && !working && r() < (W.lunch[rl] || W.lunch.home);
        const s = stroll(n, A, r, rl, lunch && !summ ? 45 + r() * 45 : 0);
        if (!s) break;
        let h;
        if (kidish) h = school ? 15.4 + r() * 0.8 : 10.5 + r() * (summ ? 7 : 5);
        else if (sun) h = 11 + r() * 4;
        else if (sat) h = r() < (summ ? 0.3 : 0.12) ? 17 + r() * 2 : r() < 0.3 ? 11.25 + r() * 1.5 : 10 + r() * 5.5; // a lunch bump
        else if (working)
          h = kind === 'second' ? 10 + r() * 2.5 : kind === 'hosp' ? 20 : r() < 0.05 ? 7 + r() * 1.5 : Math.min(18.5, shift(n)[1] + 0.25 + r() * 1.25);
        else if (lunch) h = 11.25 + r() * 1.25; // the lunch peak
        else h = rl === 'home' && r() < 0.12 ? 17 + r() * 1.5 : 9.5 + r() * (rl === 'retiree' ? 5.5 : 6.5);
        flex.push({ t0: h * H, stops: s.stops, stays: s.stays, tag: 'stroll' });
      }
      // the lunch hour: day-shift people who live (and work) near downtown step out to eat, 20 to 35 minutes
      if (lunchDay && working && /^(day|shop|care)$/.test(kind) && r() < W.lunch.worker) {
        const s = stroll(n, A, r, rl, 20 + r() * 15);
        if (s) fixed.push(mk(n, A, (11.75 + r() * 0.75) * H, s.stops, s.stays, 'stroll'));
      }
      // summer evenings: a stroll down Fifth after supper, out by about 8:30
      if (summ && !kidish && rl !== 'retiree' && !(working && kind === 'second') && r() < W.summerEve) {
        const s = stroll(n, A, r, rl, 25 + r() * 35);
        if (s) flex.push({ t0: (18 + r() * 1.25) * H, stops: s.stops, stays: s.stays, tag: 'stroll' });
      }
      if (summ && rl === 'retiree' && r() < W.summerEve * 0.6) {
        const s = stroll(n, A, r, rl, 25 + r() * 30);
        if (s) flex.push({ t0: (18 + r() * 0.75) * H, stops: s.stops, stays: s.stays, tag: 'stroll' });
      }
    }
    // the school door: a grown-up at home walks to their kid's school and waits outside; they walk home together
    if (!vis && school && !sun && !sat) {
      pairs();
      const kid = WAITER.get(n);
      if (kid && role(n) !== 'kid' && r() < W.pickup) {
        const ko = getPlan(kid).find(o => o.r19 === 'school');
        if (ko) {
          const sd = ko.pts[0],
            tKid = ko.T[1],
            t0 = tKid - (8 + r() * 10) * 60 - dist(A, sd) * 1.3 * n.rpace;
          const o = mkOne(n, t0, tKid - t0 + dist(A, sd) * 1.3 * n.rpace + 20, sd, () => {
            const p2 = path(sd, A);
            if (!p2 || p2.length < 4) return [];
            // wait on the sidewalk, never in the street: across the street on the way home when the way home crosses
            // one right outside (clear of the school's sign), else a step or two out of the doorway
            let w = 1;
            for (let j = 1; j <= Math.min(3, p2.length - 2); j++)
              if (RT.cost(p2[j][0], p2[j][1]) === 1) {
                w = j;
                break;
              }
            let crossed = false;
            for (let j = 1; j < Math.min(10, p2.length - 2); j++) {
              const c = RT.cost(p2[j][0], p2[j][1]);
              if (c === 4) crossed = true;
              else if (crossed && c === 1) {
                w = j;
                break;
              }
            }
            if (w + 1 < p2.length - 2 && RT.cost(p2[w + 1][0], p2[w + 1][1]) === 1) w++;
            const p1 = path(A, p2[w]);
            if (!p1 || p1.length < 2) return [];
            // they set off together once the kid has come out and crossed to them
            const L = p1.slice(),
              leave = Math.ceil((tKid + 0.6 + Math.max(0, w - 1) * (o.kid ? o.kid.rpace : 1) - t0) / n.rpace);
            o.wi0 = L.length - 1;
            while (L.length - 1 < leave) L.push(p2[w].slice());
            o.wi1 = L.length - 1;
            return L.concat(p2.slice(w + 1));
          }, 'wait');
          o.kid = kid;
          o.tKid = tKid;
          ko.waiter = n;
          fixed.push(o);
        }
      }
    }
    // schedule: fixed outings keep their times; the rest fit round them, in order, home by dark (kids) or 11 pm
    const out = [];
    for (const o of fixed) out.push(o);
    const busy = fixed.map(o => [o.T[0] - 300, o.end + 300]).concat(block.filter(() => !fixed.some(o => o.r19 === 'work')));
    flex.sort((a, c) => a.t0 - c.t0);
    let free = 0;
    for (const w of flex) {
      const o = mk(n, A, Math.max(w.t0, free), w.stops, w.stays, w.tag);
      if (o.end > dark * H || o.end > 23 * H) continue;
      if (busy.some(([a, b]) => o.T[0] < b && o.end > a)) continue;
      out.push(o);
      busy.push([o.T[0] - 300, o.end + 300]);
      free = o.end + 300;
    }
    out.sort((a, c) => a.T[0] - c.T[0]);
    return out;
  }
  // cached per person per day (RT's own caches read through these)
  function getPlan(n) {
    if (n._r19d !== RT.day || !n._r19p) {
      n._r19d = RT.day;
      try {
        n._r19p = plan(n);
      } catch (e) {
        note(e);
        n._r19p = [];
      }
    }
    return n._r19p;
  }

  // ------------------------------------------------------------------ stayers: a window out of doors, winter-wise
  function stayWin(n) {
    const r = rng(hash(n.seed * 40503 + 7, RT.day * 131 + 19)),
      wd = RT.wd,
      we = wd === 0 || wd === 6,
      school = schoolDay(),
      wi = winter(),
      age = typeof tfLook === 'function' ? tfLook(n).age : 'adult',
      kidish = age === 'kid' || age === 'teen',
      dark = kidish ? darkFor(age) : wi ? 16.5 : 20;
    let a = 0,
      len = 0,
      p = 0.55,
      out = wi ? W.outdoorWinter : summer() ? W.summerStay : 1;
    const pickOf = L => L[Math.floor(r() * L.length)];
    switch (n.fl) {
      case 0: // kids
      case 7: // students
        len = 0.5 + r() * (wi ? 0.75 : 1.5);
        a = school ? 15.4 + r() * Math.max(0.1, dark - len - 15.4) : 10 + r() * Math.max(0.1, dark - len - 10);
        p = 0.6;
        break;
      case 2: // joggers
        len = 0.5 + r() * 0.5;
        a = wi ? pickOf([6, 6.5, 12, 15.25, 16, we ? 10 : 7]) + r() * 0.5 : pickOf([6, 6.5, 16.5, 17, 17.5, we ? 10 : 7, we ? 11 : 18]) + r() * 0.75;
        break;
      case 3: {
        // dog walkers: the same slot and minute every day (theirs, by the seed); a retiree's in the morning
        const S = wi ? W.dogSlotsWinter : [6.5, 7.5, 11.75, 16.5, 17.5, 18.5];
        const slot = age === 'elder' ? [7, 7.5, 8, 8.5][hash(n.seed, 1911) % 4] : S[hash(n.seed, 1911) % S.length];
        a = slot + (hash(n.seed, 1912) % 4) * (5 / 60);
        len = wi ? 0.33 + r() * 0.5 : 0.5 + r();
        p = 0.85;
        out = 1; // a dog goes out in any weather
        break;
      }
      case 4: // anglers (ice fishing in winter): early, or the early afternoon
        len = 2 + r() * 2;
        a = r() < 0.6 ? 6.5 + r() * 2 : 12.5 + r() * 1.5;
        p = 0.45;
        out = 1;
        break;
      case 10: // birdwatchers, in the morning
        len = 1 + r() * 1.5;
        a = 7.5 + r() * 2.5;
        p = 0.45;
        break;
      case 1: // old-timers, in the daylight
        len = 0.75 + r() * 1.5;
        a = 9.5 + r() * Math.max(0.1, (wi ? 15.5 : 17) - len - 9.5);
        break;
      default:
        len = 0.75 + r() * 1.5;
        a = 8.5 + r() * Math.max(0.1, (wi ? 16 : 18) - len - 8.5);
    }
    // school-age people are at school on school days, whatever they do after
    if (kidish && school && a < 15.4 && a + len > 7.6) a = 15.4 + r() * 0.5;
    if (kidish && a + len > dark) len = dark - a;
    let w = len >= 0.25 && r() < p * out ? [a * H, (a + len) * H] : null;
    // a few downtown grown-ups are out in the evening, near the bars and the supper places, until half past nine
    // (in summer from six, while it's light)
    if (n.env & TFE.DOWNTOWN && n.seed % 11 === 0) w = kidish ? null : summer() ? [18 * H + r() * 1.25 * H, 21.5 * H] : [19 * H + r() * H, 21.5 * H];
    return w;
  }
  function getWin(n) {
    if (n._r19sd !== RT.day) {
      n._r19sd = RT.day;
      try {
        n._r19w = stayWin(n);
      } catch (e) {
        note(e);
        n._r19w = null;
      }
    }
    return n._r19w;
  }

  // ------------------------------------------------------------------ hand RT these days through its own caches
  let installed = 0;
  const init0 = RT.init;
  function install() {
    if (installed) return;
    init0();
    if (!RT.ready) return;
    installed = 1;
    for (const n of TF) {
      if (n.tw) {
        Object.defineProperty(n, '_pd', {
          get: () => RT.day,
          set: v => {
            if (v !== RT.day) n._r19d = -1; // asked to plan afresh
          },
          configurable: true,
        });
        Object.defineProperty(n, '_pl', { get: () => getPlan(n), set: () => {}, configurable: true });
      } else {
        Object.defineProperty(n, '_sd', {
          get: () => RT.day,
          set: v => {
            if (v !== RT.day) n._r19sd = -1;
          },
          configurable: true,
        });
        Object.defineProperty(n, '_sw', { get: () => getWin(n), set: () => {}, configurable: true });
      }
    }
    D.on = 1;
  }
  RT.init = function () {
    const r = init0();
    try {
      install();
    } catch (e) {
      note(e);
    }
    return r;
  };

  // ------------------------------------------------------------------ the preview clock (&hour, &day, &date)
  const Q = new URLSearchParams(location.search);
  let SHIFT = 0;
  try {
    const hr = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
    const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const dq = (Q.get('day') || '').toLowerCase().slice(0, 3),
      dfix = DAYS.indexOf(dq);
    const date = /^\d{4}-\d\d-\d\d$/.test(Q.get('date') || '') ? Q.get('date') : null;
    if (hr !== null || dfix >= 0 || date) {
      const now = Date.now();
      const p = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false,
      }).formatToParts(new Date(now));
      const g = k => +p.find(x => x.type === k).value;
      const locNow = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute'), g('second'));
      const off = locNow - now; // Antigo's offset
      let day0 = Date.UTC(g('year'), g('month') - 1, g('day'));
      if (date) day0 = Date.parse(date + 'T00:00:00Z');
      else if (dfix >= 0) day0 -= ((new Date(day0).getUTCDay() - dfix + 7) % 7) * 86400000;
      const h = hr !== null ? hr : (locNow - Date.UTC(g('year'), g('month') - 1, g('day'))) / 3600000;
      SHIFT = day0 + h * 3600000 - off - now;
      if (!Q.has('sun') && typeof sunElevation === 'function' && typeof SKY !== 'undefined') {
        SKY.sunFix = sunElevation(new Date(now + SHIFT));
        SKY.urlSun = SKY.sunFix;
        SKY.next = 0;
        if (typeof skyUpdate === 'function') skyUpdate();
      }
    }
  } catch (e) {
    note(e);
  }
  D.shift = SHIFT;
  const shifted = fn => {
    if (!SHIFT) return fn();
    const real = Date.now;
    Date.now = () => real.call(Date) + SHIFT;
    try {
      return fn();
    } finally {
      Date.now = real;
    }
  };

  extend('tfUpdate', function (next) {
    try {
      install();
    } catch (e) {
      note(e);
    }
    const r = shifted(() => next());
    // dismissal: kids come out of a school door in plain sight. RT never pops a walker up mid-screen unless the view is
    // fresh, and it scans about once a second, so a kid out of the door could be missed; near a school door, in the
    // minutes after the bell, every scan counts as fresh.
    try {
      const h = RT.sec / H;
      if (
        typeof camX !== 'undefined' &&
        ((h >= W.bellE[1] && h < W.bellE[1] + 0.12) || (h >= W.bellS[1] && h < W.bellS[1] + 0.16)) &&
        schoolDay()
      ) {
        schools();
        const cx = camX + SW / T / 2,
          cy = camY + SH / T / 2;
        if (ELEM.concat(SEC).some(b => dist(RT.door(b), [cx, cy]) < 24)) RT.fresh = performance.now();
      }
      // the same for home doors in the morning walk window (7:00-8:45): a neighbour stepping out with the dog is seen
      // from their own door, even when the scan comes a step or two late
      if (typeof camX !== 'undefined' && h >= 7 && h < 8.75 && MORNING.has(RT.day)) {
        const cx = camX + SW / T / 2,
          cy = camY + SH / T / 2;
        for (const A of MORNING.get(RT.day).values())
          if (dist(A, [cx, cy]) < 24) {
            RT.fresh = performance.now();
            break;
          }
      }
    } catch (e) {
      note(e);
    }
    return r;
  });
  extend('tfIn', function (next, ...a) {
    if (!installed)
      try {
        install();
      } catch (e) {
        note(e);
      }
    return next(...a);
  });

  // ------------------------------------------------------------------ cars carry the commute; windows go dark on work nights
  // Folded in from the rival draft r19-world-b (its carsWanted and work-night windows), adapted to this draft's calendar.
  // The game keeps up to 12 cars around the player at every hour; here the target follows the day: the morning commute
  // and the 3-5:45 shift change at 12, mid-morning 7, the lunch hour 10, evening 4, 11 pm 5 (the second shift home),
  // 3 am 1. Saturday and Sunday are lighter; summer evenings a little busier.
  function carsWanted() {
    const h = RT.sec / H,
      eve = summer() ? 2 : 0;
    if (RT.wd === 0) return h < 6 ? 1 : h < 8 ? 3 : h < 11.5 ? 7 : h < 13.5 ? 6 : h < 17 ? 5 : h < 22 ? 3 + eve : 1;
    if (RT.wd === 6) return h < 6 ? 1 : h < 8 ? 3 : h < 9 ? 6 : h < 17 ? 9 : h < 21 ? 6 + eve : h < 23 ? 4 : 2;
    return h < 5 ? 1 : h < 6 ? 3 : h < 8.25 ? 12 : h < 11.25 ? 7 : h < 13.25 ? 10 : h < 14.75 ? 7 : h < 17.75 ? 12 : h < 19 ? 8 : h < 22 ? 4 + eve : h < 23.25 ? 5 : 2;
  }
  if (typeof carSpawn === 'function' && typeof LIFE !== 'undefined')
    extend('carSpawn', function (next) {
      try {
        if (RT.ready && LIFE.cars.length >= carsWanted()) return null;
      } catch (e) {
        note(e);
      }
      return next();
    });
  // house windows: the game dims most lit windows from 11 pm to 5 am; on work nights (Sunday to Thursday) from 10,
  // and on weekend mornings until 6. The preview clock (&hour) moves SKY.hour with it.
  if (typeof skyUpdate === 'function' && typeof SKY !== 'undefined') {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', weekday: 'short', hour12: false });
    extend('skyUpdate', function (next) {
      const was = SKY.next;
      next();
      if (SKY.next === was) return; // throttled: nothing new this time
      try {
        const p = fmt.formatToParts(new Date(Date.now() + SHIFT)),
          h = +p.find(x => x.type === 'hour').value % 24,
          wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.find(x => x.type === 'weekday').value),
          workNight = wd !== 5 && wd !== 6,
          we = wd === 0 || wd === 6;
        if (SHIFT) SKY.hour = h;
        SKY.late = h >= (workNight ? 22 : 23) || h < (we ? 6 : 5);
      } catch (e) {
        note(e);
      }
    });
    SKY.next = 0;
  }

  // ------------------------------------------------------------------ the inner side: a handful of small moments
  // Each keeps the game's own first line (hello, and where you are) and puts one line of the person's own day after it.
  const clockText = h => {
    const hh = Math.floor(h + 1e-6),
      mm = Math.round((h - hh) * 60);
    return (hh > 12 ? hh - 12 : hh) + ':' + String(mm).padStart(2, '0');
  };
  function momentFor(n) {
    const t = RT.sec / H,
      age = tfLook(n).age;
    // 1. the dog, the same minute every morning
    if (!n.tw && n.fl === 3 && age === 'elder') {
      const w = getWin(n);
      if (w && w[0] < 9 * H && RT.sec >= w[0] && RT.sec < w[1]) {
        const at = w[0] / H;
        return (
          // (Stand-in.)
          clockText(at) + ', every morning. We picked that hour years ago, when there were two of us walking him. ' +
          'I always said it was too early for a dog. He\'s at the door by ' + clockText(at - 5 / 60) + ' anyway. So I was the one who was wrong.'
        );
      }
    }
    const o = n.rw && n.rt;
    if (!o || !o.r19) return null;
    // 2. the school door: who waits for whom
    if (o.r19 === 'wait') {
      if (o.wi0 !== undefined && n.ri >= o.wi0 && n.ri < o.wi1)
        // (Stand-in.)
        return 'They let out at ' + clockText(Math.floor(o.tKid / 300) / 12) + '. I\'m here early every day. I don\'t need the extra minutes. They\'re the part that\'s mine.';
      if (o.wi1 !== undefined && n.ri >= o.wi1)
        return 'On the way home I hear the whole day, every bit of it. By supper it\'s down to \'fine.\''; // (Stand-in.)
      return null;
    }
    if (o.r19 === 'school' && n.rl === 1 && o.waiter)
      return 'When the bell goes, there\'s always somebody out there waiting. Mine\'s always first. Even when it\'s cold.'; // (Stand-in.)
    // 3. the one in twenty who walks to work
    if (o.r19 === 'work' && n.rl === 0 && t < 10)
      return 'I could drive. It\'s a few blocks. This is the only part of the day nobody needs anything from me yet.'; // (Stand-in.)
    // 4. the same pew
    if (o.r19 === 'church' && RT.wd === 0)
      return 'Same pew every week. Nobody\'s name is on it. Everybody knows anyway.'; // (Stand-in.)
    // 5. the same stops in the same order
    if (o.r19 === 'order' && o.pts.length > 2 && t < 12)
      return 'Same stops, same order, every week. Change it around and the whole day feels borrowed.'; // (Stand-in.)
    return null;
  }
  let PEND = null;
  extend('tfTalk', function (next, n) {
    let m = null;
    try {
      m = n && momentFor(n);
    } catch (e) {
      note(e);
    }
    PEND = m;
    // the pair at the school door stand outside it, on the street: their "where you are" is the street or the corner,
    // not "We're in North Elementary School"
    const outside = n && n.rw && n.rt && (n.rt.r19 === 'wait' || n.rt.r19 === 'school') && typeof tfInPark === 'function',
      inPark0 = outside ? window.tfInPark : null;
    if (outside) window.tfInPark = () => false;
    try {
      return next(n);
    } finally {
      PEND = null;
      if (outside) window.tfInPark = inPark0;
    }
  });
  extend('say', function (next, lines, then) {
    if (PEND && Array.isArray(lines) && lines.length && Array.isArray(lines[0])) {
      const m = PEND;
      PEND = null;
      lines = [lines[0], [lines[0][0], m]];
    }
    return next(lines, then);
  });

  D.plan = plan;
  D.getPlan = getPlan;
  D.stayWin = getWin;
  D.role = role;
  D.momentFor = momentFor;
  D.pairs = () => (pairs(), WAITER);
  D.schoolDay = schoolDay;
  D.cars = carsWanted;
  D.shiftOf = n => shift(n)[2];
  return D;
})();
