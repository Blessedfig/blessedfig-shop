'use strict';
// =====================================================================
//  DRAFT r23-world-b (game bots, round 23, World of Antigo). Hidden: loads only with ?draft=r23-world-b.
//  "The townsfolk mix in Christmas week: who is really out."
//  Built on the live routines (js/core/tfroutine.js, RT) and the public living town (r19-world-a) without editing
//  either: under the flag each townie's day is r19-world-a's own plan, then changed here, read through the same cache
//  RT already reads (n._pl), so RT's walkNow(), the census's RT.plan and everything downstream run unchanged.
//  What changes (the numbers behind each are in r23-world-b.md):
//   1. WHO IS OUT. Kids were about 4% of the people seen and retirees about 42%; the town's own mix (town-day-data.md)
//      is about 1 in 7 children and about 1 in 3 adults retired. In winter, retirees go out a little less (fewer errands,
//      fewer morning walks, fewer strolls on Fifth), and kids get the hour after school until the end of dusk (4:55 pm,
//      not 4:45): the yard, a friend's house, the walk home the long way.
//   2. HOME BLOCKS OUTSIDE THE MORNINGS: kids in the front yard after school and on days off; a kid walking to a
//      friend's house; a neighbour walking a plate across to another house (more of them in the week before
//      Christmas); the supper walk (takeout or a booth at a food place, 5 to 6:30, more on Friday and Saturday).
//   3. WINTER BREAK (from Wednesday Dec 23, as r19-world-a has it; the district calendar decides): kids out in the
//      daytime, sledding at the hill at Railway Activity Park (the kids who live within a walk of it), at the library
//      with a grown-up from their house, in the yard, at a friend's.
//   4. CHRISTMAS EVE (Thursday Dec 24, 2026): shops close early (3 pm, a norm, unverified), so the morning is busier
//      and the afternoon empties; people who walk to work come home at three; families walk to church together for a
//      4 pm, 7 pm or 10 pm service (norms, unverified) and walk home in the dark; some families arrive home from away
//      by car (it pulls up at the curb and stays) with a bag; neighbours bring plates. CHRISTMAS DAY: shops shut, a
//      morning service, visits, the walk round the block after dinner.
//   5. LIGHTS ON THE EAVES of about one house in three, dusk to bedtime, December to Twelfth Night.
//  Fixed after judging (r23-world-b.md, "Fixed after judging"): the arrivals' cars and the eave lights are folded in
//  from the other World draft (r23-world-a's curbOf, drawCar and drawEaves).
//  No save data and no localStorage. Without the flag this file is never requested.
//  ALL NEW TEXT IS A STAND-IN for Christian to rewrite, marked (Stand-in.) below and listed in r23-world-b.md.
//  Households are invented; no house is anyone's, and no address is shown.
// =====================================================================
const DRAFT_R23_WORLD_B = (() => {
  if (typeof RT !== 'object' || !RT || typeof TF === 'undefined' || typeof extend !== 'function') return null;
  const D = (window.DRAFT_R23_WORLD_B = { err: '', on: 0 });
  const note = e => (D.err = String(e && e.stack ? e.stack : e));
  const H = 3600;
  const INK = '#1a1410';
  const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  const rng = s => {
    let a = s >>> 0 || 1;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  const R19 = () => window.DRAFT_R19_WORLD_A || null;

  // ------------------------------------------------------------------ the knobs (all here, all named)
  const K = (D.K = {
    // winter retirees (Dec-Feb): errands a day (cumulative odds of 0, 1, 2, 3), morning walks, strolls on Fifth
    retOutWinter: [0.33, 0.78, 0.96, 1],
    morningWalkWinter: 0.5,
    browseRetWinter: [0.5, 0.88, 1],
    lunchRetWinter: 0.45,
    // kids: home by the end of dusk in winter (civil twilight ends about 4:55 pm in late December at 45 N: UNVERIFIED,
    // an almanac figure from memory, not looked up this round; check before merging); teens 5:30
    darkKid: 16.95,
    darkTeen: 17.5,
    kidOff: [0.15, 0.55, 0.85, 1], // kids' and teens' outings on a day with no school (was 0.35, 0.8, 1)
    // the yard (kids and teens at home): odds a day, and the hours
    yardSchool: 0.1, // after school (from 3:35)
    yardOff: 0.2, // a day off (Saturday, break; half that on Sunday, after noon)
    yardMin: [20, 45],
    // a friend's house (another house within 6-40 cells): odds a day, minutes there
    friendSchool: 0.12,
    friendOff: 0.22,
    friendStay: [40, 100],
    // sledding at the hill at Railway Activity Park: kids within a walk of it (cells, door to the bottom of the run)
    hillTop: [683, 817],
    hillFoot: [690, 820], // the gentle (east) side
    hillWalk: 170,
    sledOff: 0.4, // a day off in winter, with snow season
    sledMin: [45, 90],
    // the library with a grown-up from the same house, on a break day (not Sunday; Christmas Eve mornings only)
    libraryOdds: 0.3,
    libraryWalk: 130,
    libraryStay: [30, 60],
    // the walk home from school, the long way (kids and teens without a grown-up waiting): odds, and how long it takes
    dawdle: 0.55,
    dawdleMin: [7, 20],
    // teens near downtown (within this many cells of Fifth and Clermont) walking Fifth on a day off
    teenWalk: 140,
    teenFifth: 0.35,
    teenAfter: 0.2, // a school day: straight from the high school to Fifth, then home
    // grown-ups out front in winter (the steps, the walk, the mailbox): odds a day, minutes
    frontHome: 0.35,
    frontRet: 0.2,
    frontWork: 0.15,
    frontMin: [6, 15],
    // a plate walked to another house: odds a grown-up does it today
    plate: 0.03,
    plateWeek: 0.09, // Dec 18 to 23
    plateEve: 0.16, // Dec 24
    plateStay: [8, 25],
    // the supper walk, 5 to 6:30 (Monday to Saturday): odds for a grown-up who isn't at work then
    supper: 0.5, // of those with a food place within a walk (most of the town drives, and isn't seen)
    supperFriSat: 0.6,
    supperVis: 0.3, // people who drive in and park downtown for supper
    supperVisFriSat: 0.45,
    // Christmas Eve
    close: 15, // shops close at 3 pm (a norm)
    rushEve: 0.3, // a grown-up adds a last errand in the morning
    churchWalk: 110, // households within this walk of a church may walk to it
    churchEve: 0.42, // odds a household walks to a Christmas Eve service
    eveServices: [16, 19, 22], // a norm; each church's own page decides
    arriveOdds: 0.1, // a house where someone arrives home from away by car (Dec 23 2 to 7:30 pm, Dec 24 10 am to 5 pm)
    churchDay: 0.3, // Christmas morning service (9 or 10:30), households within a walk
    visitDay: 0.22, // Christmas Day: a household walks to another house in the afternoon
    walkDay: 0.4, // Christmas Day: of the households not visiting, the walk round the block after dinner (2 to 4 pm)
    walkDayKid: 0.5, // ...and the odds each kid of the house comes too
    walkDayMin: [15, 30],
    sledDay: 0.2, // Christmas Day: the hill (half the usual day off: the family is home, the presents are new)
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
  const isEve = () => {
    const [m, d] = md();
    return m === 12 && d === 24;
  };
  const isDay = () => {
    const [m, d] = md();
    return m === 12 && d === 25;
  };
  const xmasWeek = () => {
    const [m, d] = md();
    return m === 12 && d >= 18 && d <= 23;
  };
  const schoolDay = () => {
    const r = R19();
    return r && r.schoolDay ? r.schoolDay() : RT.wd >= 1 && RT.wd <= 5;
  };
  const role = n => {
    const r = R19();
    if (r && r.role) return r.role(n);
    const a = tfLook(n).age;
    return a === 'kid' || a === 'teen' ? a : a === 'elder' ? 'retiree' : 'home';
  };
  const kidish = rl => rl === 'kid' || rl === 'teen';
  // at work today (r19-world-a's shifts: hospital three days in seven, the rest Monday to Friday)
  function atWork(n) {
    if (role(n) !== 'worker') return null;
    const r = R19(),
      kind = r && r.shiftOf ? r.shiftOf(n) : 'day';
    const S = { plant: [6, 14.5], hosp: [7, 19], second: [14.5, 23], care: [7, 15.5], day: [7.5, 16.5], shop: [9.5, 18] }[kind] || [7.5, 16.5];
    const on = kind === 'hosp' ? hash(n.seed, RT.day) % 7 < 3 : RT.wd >= 1 && RT.wd <= 5;
    if (!on) return null;
    if (isDay() && kind !== 'hosp') return null; // Christmas Day: only the hospital
    if (isEve() && (kind === 'day' || kind === 'shop' || kind === 'care')) return [S[0], Math.min(S[1], K.close + 0.1)];
    return S;
  }
  const darkFor = rl => (rl === 'kid' ? K.darkKid : rl === 'teen' ? K.darkTeen : rl === 'retiree' ? 16.75 : 21.5);

  // ------------------------------------------------------------------ places
  const kindOf = b => (typeof roomKind === 'function' ? roomKind(b) : 'shop');
  const GROWN = /taphouse|tavern|\bpub\b|saloon|liquor|off-sides|jack's|bar & grill|brew/i;
  const kidOk = b => !GROWN.test(b.name || '') && !/^(bar|bank|office|garage|salon|court)$/.test(kindOf(b)) && b.type !== 'church';
  const isFood = b => /^(cafe|bakery)$/.test(kindOf(b)) || /restaurant|pizza|grill|diner|cafe|coffee|supper club/i.test(b.name || '');
  let LIB = null,
    CHURCH = null,
    HOUSES = null;
  function places() {
    if (CHURCH) return;
    CHURCH = BLD.filter(b => b.type === 'church' && b.door && !b.gone && RT.door(b));
    LIB = BLD.find(b => /antigo public library/i.test(b.name || '') && b.door && RT.door(b)) || null;
    HOUSES = new Map(); // a 16-cell grid of houses with a door, for walks to another house
    for (const b of BLD)
      if (b.type === 'house' && !b.name && b.door && !b.gone && RT.door(b)) {
        const k = Math.floor(b.door[1] / 16) * 1000 + Math.floor(b.door[0] / 16);
        (HOUSES.get(k) || HOUSES.set(k, []).get(k)).push(b);
      }
  }
  function housesNear(A, r0, r1, self) {
    places();
    const L = [];
    for (let gy = Math.floor((A[1] - r1) / 16); gy <= Math.floor((A[1] + r1) / 16); gy++)
      for (let gx = Math.floor((A[0] - r1) / 16); gx <= Math.floor((A[0] + r1) / 16); gx++)
        for (const b of HOUSES.get(gy * 1000 + gx) || []) {
          const d = dist(RT.door(b), A);
          if (b !== self && d >= r0 && d <= r1) L.push(b);
        }
    L.sort((a, c) => dist(RT.door(a), A) - dist(RT.door(c), A));
    return L;
  }
  function nearestChurch(A) {
    places();
    let best = null;
    for (const b of CHURCH) if (!best || dist(RT.door(b), A) < dist(RT.door(best), A)) best = b;
    return best && dist(RT.door(best), A) <= K.churchWalk ? best : null;
  }

  // ------------------------------------------------------------------ outings, in RT's own shape
  // {T: start of each leg, est, pts, legs (found by RT on demand, or made here), delay, skip, end, r23: tag}
  function mkPts(n, A, t0, pts0, stays, tag) {
    let t = t0,
      at = A;
    const T = [],
      est = [];
    const pts = pts0.concat([A]);
    for (let i = 0; i < pts.length; i++) {
      T.push(t);
      const e = dist(at, pts[i]) * 1.3 * n.rpace + 4;
      est.push(e);
      t += e + (i < stays.length ? stays[i] : 0);
      at = pts[i];
    }
    return { T, est, pts, legs: pts.map(() => null), delay: pts.map(() => 0), skip: pts.map(() => 0), end: t, r23: tag };
  }
  const mk = (n, A, t0, stops, stays, tag) => mkPts(n, A, t0, stops.map(b => RT.door(b)), stays, tag);
  // a lazily built leg (cells made here on first look)
  function lazyLeg(build) {
    let cache;
    return {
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
    };
  }
  // one long leg, made here: a loop out and back (the yard, the hill), or a walk that ends inside (an arrival)
  function mkOne(n, t0, dur, box, build, tag) {
    const legs = [];
    Object.defineProperty(legs, 0, lazyLeg(build));
    return { T: [t0], est: [dur], pts: [box], legs, delay: [0], skip: [0], end: t0 + dur, r23: tag };
  }
  const path = (a, b) => (a && b ? RT.astar(a[0], a[1], b[0], b[1], 14, 14000, null) : null);
  // walking together: a follower k cells behind a leader on the same walk. The leader is the slowest of the group, so
  // the follower never has to skip a cell to keep up; its leg is the leader's leg, resampled to its own pace.
  function follow(n, lead, O, k, tag) {
    const lp = lead.rpace,
      fp = n.rpace,
      lag = k * lp;
    const F = {
      T: O.T.map(t => t + lag),
      est: O.est.map(e => e),
      pts: O.pts,
      legs: [],
      delay: O.pts.map(() => 0),
      skip: O.pts.map(() => 0),
      end: O.end + lag,
      r23: tag || O.r23,
      lead,
      k,
    };
    O.pts.forEach((_, i) =>
      Object.defineProperty(
        F.legs,
        i,
        lazyLeg(() => {
          let P = O.legs[i];
          if (!P && !O.mine) {
            RT.pathFor(lead, O, i);
            P = O.legs[i];
          }
          if (!P || P.length < 2) return [];
          const J = Math.ceil(((P.length - 1) * lp) / fp),
            L = [];
          for (let j = 0; j <= J; j++) L.push(P[Math.min(P.length - 1, Math.floor((j * fp) / lp))].slice());
          return L;
        })
      )
    );
    return F;
  }
  // a small patch of yard and sidewalk in front of a door (no road, no stall), for kids to play in
  function yardCells(A, r) {
    const seen = new Set([A[0] * 4096 + A[1]]),
      out = [A],
      q = [[A[0], A[1], 0]];
    while (q.length) {
      const [x, y, d] = q.shift();
      if (d >= r) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + dx,
          Y = y + dy,
          k = X * 4096 + Y;
        if (seen.has(k)) continue;
        seen.add(k);
        const c = RT.cost(X, Y);
        if (c !== 1 && c !== 3) continue;
        out.push([X, Y]);
        q.push([X, Y, d + 1]);
      }
    }
    return out;
  }
  // wander a patch: step to a neighbouring cell of the patch, stand a little, step again (cells per second = 1 / pace)
  function wander(P, start, steps, r) {
    const S = new Set(P.map(c => c[0] * 4096 + c[1])),
      L = [start.slice()];
    let [x, y] = start;
    while (L.length < steps) {
      const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [x + dx, y + dy]).filter(c => S.has(c[0] * 4096 + c[1]));
      if (opts.length && r() < 0.55) {
        [x, y] = opts[Math.floor(r() * opts.length)];
        L.push([x, y]);
      } else for (let k = 1 + Math.floor(r() * 4); k > 0 && L.length < steps; k--) L.push([x, y]);
    }
    return L;
  }

  // ------------------------------------------------------------------ households (the people who share a home)
  // A house holds up to four; an apartment building holds many, split into households of up to four in the game's own
  // order. All of it from the seeds and the date: nothing new is saved.
  let HH = null;
  function households() {
    if (HH) return HH;
    HH = [];
    const by = new Map();
    for (const n of TF) if (n.tw === 1 && n.home) (by.get(n.home) || by.set(n.home, []).get(n.home)).push(n);
    for (const [home, L] of by) for (let i = 0; i < L.length; i += 4) HH.push({ home, apt: home.type === 'apartments', m: L.slice(i, i + 4), id: hash(home.door[0] * 4096 + home.door[1], i) });
    for (const h of HH) for (const n of h.m) n._r23h = h;
    return HH;
  }

  // ------------------------------------------------------------------ the day: household outings first
  // DAY.fix: person -> outings that win over whatever else they had (church with the family, the library with a kid,
  // arriving home); DAY.from: person -> the hour before which nothing else of theirs happens (they weren't in town yet)
  let DAY = null;
  function dayPlan() {
    if (DAY && DAY.day === RT.day) return DAY;
    DAY = { day: RT.day, fix: new Map(), from: new Map(), cars: [] };
    const add = (n, o) => (DAY.fix.get(n) || DAY.fix.set(n, []).get(n)).push(o);
    const sun = RT.wd === 0,
      eve = isEve(),
      xday = isDay(),
      off = !schoolDay();
    for (const h of households()) {
      const A = RT.door(h.home);
      if (!A) continue;
      const r = rng(hash(h.id, RT.day * 53 + 23)),
        M = h.m,
        kids = M.filter(n => kidish(role(n))),
        big = M.filter(n => !kidish(role(n))),
        free = big.filter(n => !atWork(n));
      const slowest = L => L.reduce((a, b) => (b.rpace > a.rpace ? b : a), L[0]);
      // arriving home from away (houses only), by car: Dec 23 from 2 pm, Dec 24 from 10 am to 5 pm. One grown-up, and a kid with them
      const [m, d] = md();
      let arrive = null;
      if (!h.apt && m === 12 && (d === 23 || d === 24) && big.length && r() < K.arriveOdds) {
        const who = big.find(n => role(n) !== 'retiree') || null;
        if (who) {
          const t = (d === 23 ? 14 + r() * 5.5 : 10 + r() * 7) * H; // the Eve: 10 am to 5 pm
          const kid = kids.length && r() < 0.6 ? kids[0] : null;
          const group = kid ? [who, kid] : [who];
          const lead = slowest(group);
          const O = arrival(lead, A, t, h);
          if (O) {
            DAY.cars.push(O.car);
            add(lead, O);
            DAY.from.set(lead, O.end);
            group
              .filter(n => n !== lead)
              .forEach((n, i) => {
                const F = follow(n, lead, O, i + 1, 'arrive');
                add(n, F);
                DAY.from.set(n, F.end);
              });
            arrive = O.end;
          }
        }
      }
      // Christmas Eve: the household walks to a service together (4 pm with kids; 7 or 10 pm otherwise)
      if (eve) {
        const c = nearestChurch(A);
        if (c && r() < K.churchEve) {
          const at = kids.length ? (r() < 0.8 ? K.eveServices[0] : K.eveServices[1]) : K.eveServices[[0, 1, 1, 2, 2][Math.floor(r() * 5)]];
          const group = M.filter(n => !atWork(n) || atWork(n)[1] < at - 0.5);
          if (group.length && (!arrive || arrive < at * H - 1800)) {
            const lead = slowest(group),
              walk = dist(A, RT.door(c)) * 1.3 * lead.rpace;
            const O = mk(lead, A, (at - 0.2 - r() * 0.1) * H - walk, [c], [(at === 22 ? 1.5 : 1.25) * H + r() * 300], 'eve');
            add(lead, O);
            group.filter(n => n !== lead).forEach((n, i) => add(n, follow(n, lead, O, i + 1, 'eve')));
          }
        }
      }
      // Christmas Day: a morning service for some, and an afternoon walk to another house for others
      if (xday) {
        const c = nearestChurch(A),
          church = !!c && r() < K.churchDay;
        if (church) {
          const at = r() < 0.5 ? 9 : 10.5,
            lead = slowest(M),
            walk = dist(A, RT.door(c)) * 1.3 * lead.rpace;
          const O = mk(lead, A, (at - 0.2) * H - walk, [c], [H + r() * 300], 'day');
          add(lead, O);
          M.filter(n => n !== lead).forEach((n, i) => add(n, follow(n, lead, O, i + 1, 'day')));
        }
        let visiting = false;
        if (!church && r() < K.visitDay) {
          const L = housesNear(A, 8, 60, h.home);
          if (L.length) {
            const b = L[Math.floor(r() * L.length)],
              group = M.filter(n => !atWork(n)),
              lead = group.length ? slowest(group) : null;
            if (lead) {
              const O = mk(lead, A, (13 + r() * 2) * H, [b], [(1.5 + r() * 1.5) * H], 'visit');
              add(lead, O);
              group.filter(n => n !== lead).forEach((n, i) => add(n, follow(n, lead, O, i + 1, 'visit')));
              visiting = true;
            }
          }
        }
        // the walk after Christmas dinner (dinner in the early afternoon, a norm): the grown-ups, and some of the kids,
        // round the block and home before dark, along the sidewalk past two other houses, 15 to 30 minutes with stops
        // (a word with a neighbour out front, a look at somebody's new sled), as r19-world-a's morning walk
        if (!visiting && r() < K.walkDay) {
          const L = housesNear(A, 15, 45, h.home),
            pts = [];
          for (let k = 0; k < 2 && L.length; k++) {
            const cb = curbOf(RT.door(L[Math.floor(r() * L.length)]));
            if (cb && !pts.some(p => p[0] === cb.walkFrom[0] && p[1] === cb.walkFrom[1])) pts.push(cb.walkFrom);
          }
          const group = big.filter(n => !atWork(n)).concat(kids.filter(() => r() < K.walkDayKid));
          if (pts.length && group.some(n => !kidish(role(n)))) {
            const lead = slowest(group);
            const O = loopWalk(lead, A, pts, (14 + r() * 1.5) * H, K.walkDayMin[0] + r() * (K.walkDayMin[1] - K.walkDayMin[0]));
            add(lead, O);
            group.filter(n => n !== lead).forEach((n, i) => add(n, follow(n, lead, O, i + 1, 'walk')));
          }
        }
      }
      // a break day (not Sunday, not Christmas Day): the library with a grown-up from the house
      if (off && !sun && !xday && RT.wd !== 6 && kids.length && free.length && LIB) {
        const kid = kids.find(n => role(n) === 'kid') || kids[0];
        const gu = free.find(n => role(n) === 'home') || free.find(n => role(n) === 'retiree') || free[0];
        if (dist(A, RT.door(LIB)) <= K.libraryWalk && r() < K.libraryOdds) {
          const t0 = (eve ? 9.75 + r() * 1.25 : 10 + r() * 4) * H;
          const group = [gu, kid].concat(kids.filter(n => n !== kid && r() < 0.5)),
            lead = slowest(group);
          const O = mk(lead, A, t0, [LIB], [(K.libraryStay[0] + r() * (K.libraryStay[1] - K.libraryStay[0])) * 60], 'library');
          if (O.end < (eve ? 12.5 : 16.5) * H && (!arrive || t0 > arrive + 600)) {
            add(lead, O);
            group.filter(n => n !== lead).forEach((n, i) => add(n, follow(n, lead, O, i + 1, 'library')));
          }
        }
      }
    }
    return DAY;
  }
  // arriving home: a car pulls up at the curb in front of the house, they get out and walk up to the door with a bag;
  // the car stays at the curb (daytime and evening parking is legal; Antigo's winter ban is 2:30 to 7 am) until it is
  // moved round to the garage late in the evening. The curb and the car are folded in from the other World draft
  // (r23-world-a's curbOf and drawCar, drawn with the game's own car images).
  function curbOf(d) {
    if (!d || typeof ROADS === 'undefined') return null;
    let best = null;
    for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
      for (let k = 1; k <= 9; k++) {
        const x = d[0] + dx * k,
          y = d[1] + dy * k,
          c = RT.cost(x, y);
        if (c === 0) break;
        if (c === 4) {
          if (!best || k < best.k) best = { k, x, y, dx, dy, side: [x - dx, y - dy] };
          break;
        }
      }
    }
    if (!best || best.k < 2 || RT.cost(best.side[0], best.side[1]) === 4) return null;
    // the road's centre line near that cell, in metres
    const px = (best.x + 0.5) * 4,
      py = (best.y + 0.5) * 4;
    let bl = null;
    for (const r of ROADS) {
      if (r.major) continue;
      for (let i = 1; i < r.P.length; i++) {
        const [ax, ay] = r.P[i - 1],
          [bx, by] = r.P[i],
          vx = bx - ax,
          vy = by - ay,
          L2 = vx * vx + vy * vy || 1,
          t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L2)),
          qx = ax + vx * t,
          qy = ay + vy * t,
          dd = Math.hypot(qx - px, qy - py);
        if (dd < 14 && (!bl || dd < bl.dd)) bl = { dd, qx, qy, ux: vx / Math.sqrt(L2), uy: vy / Math.sqrt(L2), w: r.w };
      }
    }
    if (!bl) return null;
    // parked on the house's side, heading so the curb is on its right, tight to the curb
    const hx = (d[0] + 0.5) * 4 - bl.qx,
      hy = (d[1] + 0.5) * 4 - bl.qy;
    let ux = bl.ux,
      uy = bl.uy;
    if (-uy * hx + ux * hy < 0) {
      ux = -ux;
      uy = -uy;
    }
    const off = Math.max(2.2, bl.w / 2 - 1.1); // a car is 1.9 m wide: about 15 cm off the curb
    const cx = bl.qx - uy * off,
      cy = bl.qy + ux * off;
    // a little along the curb, so the car is beside the walk, not across the driveway
    return { x: cx + ux * 3, y: cy + uy * 3, h: Math.atan2(uy, ux), ux, uy, walkFrom: best.side };
  }
  const CAR_IN = 9, // seconds driving in, slowing
    CAR_OUT = 4; // seconds after the car stops before the first door opens
  function arrival(n, A, t0, h) {
    const cb = curbOf(A);
    if (!cb) return null;
    const r = rng(hash(h.id, RT.day * 97 + 5));
    const C = cb.walkFrom;
    const dur = dist(C, A) * 1.3 * n.rpace + 6;
    const O = mkOne(n, t0, dur, A, () => path(C, A), 'arrive');
    O.mine = 1;
    O.curb = C;
    // the car: in at t0 - CAR_OUT, and round to the garage between 11:30 pm and midnight
    O.car = { x: cb.x, y: cb.y, h: cb.h, ux: cb.ux, uy: cb.uy, ci: Math.floor(r() * 9), at: t0 - CAR_OUT, away: (23.5 + r() * 0.4) * H, curb: C, door: A };
    return O;
  }

  // ------------------------------------------------------------------ one person's day: r19-world-a's, then changed
  const SHOP_TAGS = /^(errand|stroll|order|brunch|after)$/;
  function plan(n) {
    const r19 = R19();
    const base = r19 && r19.getPlan ? r19.getPlan(n) : [];
    if (!n.tw) return base;
    const A = n._an !== undefined ? n._an : (RT.dests(n), n._an);
    if (!A) return base;
    const day = dayPlan(),
      fix = n.tw === 1 ? day.fix.get(n) || [] : [],
      from = n.tw === 1 ? day.from.get(n) || 0 : 0,
      eve = isEve(),
      xday = isDay(),
      rl = n.tw === 2 ? 'visitor' : role(n),
      r = rng(hash(n.seed * 2654435761, RT.day * 89 + 23));
    const endOf = o => (o.end !== undefined ? o.end : o.T[o.T.length - 1] + o.est[o.est.length - 1]);
    let out = [];
    for (const o of base) {
      const e = endOf(o),
        tag = o.r19 || 'errand';
      if (o.T[0] < from) continue; // not in town yet
      if (xday && (SHOP_TAGS.test(tag) || (tag === 'work' && !atWork(n)))) continue; // Christmas Day: everything shut
      if (eve && SHOP_TAGS.test(tag) && e > K.close * H + 600) continue; // Christmas Eve: shut at three
      if (eve && tag === 'work' && e > (K.close + 0.5) * H && atWork(n) && atWork(n)[1] <= K.close + 0.1) {
        // walking to work, home at three
        const st = (K.close + 0.05 + r() * 0.25) * H - (o.T[0] + o.est[0]);
        if (st > 1800) {
          const w = mkPts(n, A, o.T[0], [o.pts[0]], [st], 'closed');
          out.push(w);
        }
        continue;
      }
      if (kidish(rl) && winter() && e > darkFor(rl) * H && o.r19 !== 'school' && o.r19 !== 'wait') continue;
      if (o.r19 === 'school' && rl === 'teen' && n.tw === 1 && dist(A, [755, 960]) <= K.teenWalk && r() < K.teenAfter) {
        // the high school lets out and a few walk down to Fifth before going home
        const L = fifthShops();
        if (L.length) {
          const b1 = L[Math.floor(r() * L.length)],
            b2 = L[Math.floor(r() * L.length)],
            stops = b1 === b2 ? [b1] : [b1, b2];
          const atSchool = o.T[1] - (o.T[0] + o.est[0]);
          out.push(mkPts(n, A, o.T[0], [o.pts[0]].concat(stops.map(b => RT.door(b))), [atSchool].concat(stops.map(() => (2 + r() * 6) * 60)), 'fifth'));
          continue;
        }
      }
      if (o.r19 === 'school' && !o.waiter && n.tw === 1 && !(r19.pairs && r19.pairs().has(n)) && r() < K.dawdle) {
        out.push(dawdle(n, o, r));
        continue;
      }
      out.push(o);
    }
    // a slow walk home crowds out whatever was planned right after it
    for (const d of out.filter(o => o.r23 === 'dawdle')) out = out.filter(o => o === d || o.T[0] >= d.end + 120 || endOf(o) <= d.T[0]);
    // the household's outings win over anything they cross
    const cross = (o, p, pad) => o.T[0] < endOf(p) + pad && endOf(o) > p.T[0] - pad;
    if (fix.length) out = out.filter(o => !fix.some(f => cross(o, f, 300))).concat(fix);
    // then this person's own additions, each only where the day is free
    const want = [];
    const addIf = o => {
      if (!o) return;
      if (o.T[0] < from + 300) return;
      // supper wins over an errand or a stroll it crosses (that errand was the supper)
      if (/^supper/.test(o.r23)) out = out.filter(p => !(SHOP_TAGS.test(p.r19 || '') && cross(o, p, 300)));
      if (out.some(p => cross(o, p, 300))) return;
      if (n.tw === 1 && kidish(rl) && endOf(o) > darkFor(rl) * H && !/^(eve|day|arrive)$/.test(o.r23)) return;
      out.push(o);
    };
    if (n.tw === 1) {
      const school = schoolDay(),
        sun = RT.wd === 0,
        work = atWork(n);
      if (kidish(rl)) {
        // after school, the hour before dark; a day off, the daytime
        const lo = school ? 15.6 : sun ? 12.5 : 10,
          hi = darkFor(rl),
          half = sun || xday ? 0.5 : 1; // Sunday and Christmas Day: half the yard and the friend's house
        // the hill (winter days off, within a walk)
        if (!school && winter() && !sun && r() < (xday ? K.sledDay : K.sledOff)) {
          const t0 = (12.5 + r() * 2.5) * H;
          want.push(sled(n, A, t0, r));
        }
        if (r() < (school ? K.friendSchool : K.friendOff * half)) {
          const L = housesNear(A, 6, 40, n.home);
          if (L.length) {
            const b = L[Math.floor(Math.pow(r(), 1.5) * L.length)],
              st = (K.friendStay[0] + r() * (K.friendStay[1] - K.friendStay[0])) * 60;
            const t0 = (lo + r() * Math.max(0.2, hi - lo - st / H - 0.3)) * H;
            want.push(mk(n, A, t0, [b], [st], 'friend'));
          }
        }
        if (r() < (school ? K.yardSchool : K.yardOff * half)) {
          // brothers and sisters go out to the yard together: the start is the household's, not the kid's
          const h = n._r23h,
            hr = rng(hash(h ? h.id : n.seed, RT.day * 61 + 7));
          const mins = K.yardMin[0] + hr() * (K.yardMin[1] - K.yardMin[0]);
          const t0 = (lo + hr() * Math.max(0.1, hi - lo - mins / 60 - 0.1)) * H;
          want.push(yard(n, A, t0, mins, r));
        }
        // teens (and older kids) who live near downtown walk Fifth on a day off, in and out of a few shops
        if (!school && !xday && (rl === 'teen' || r() < 0.4) && dist(A, [755, 960]) <= K.teenWalk && r() < (sun ? K.teenFifth / 2 : K.teenFifth)) {
          const t0 = (sun ? 12.5 : 11) + r() * (hi - (sun ? 12.5 : 11) - 1.2);
          want.push(fifth(n, A, t0 * H, r));
        }
      } else {
        // out front: the steps, the walk, the mailbox (10 am to the end of the afternoon; after work for workers)
        const fOdds = rl === 'retiree' ? K.frontRet : work ? K.frontWork : K.frontHome;
        if (winter() && !xday && r() < fOdds) {
          const lo = work ? Math.max(10, work[1] + 0.3) : 10,
            hi = rl === 'retiree' ? 16.4 : Math.max(lo + 0.5, work ? Math.min(19, work[1] + 2) : 17.5);
          const mins = K.frontMin[0] + r() * (K.frontMin[1] - K.frontMin[0]);
          const o = yard(n, A, (lo + r() * Math.max(0.1, hi - lo - 0.3)) * H, mins, r, 2);
          if (o) o.r23 = 'front';
          want.push(o);
        }
        // a plate across to another house
        const pOdds = eve ? K.plateEve : xmasWeek() ? K.plateWeek : K.plate;
        if (!xday && r() < pOdds) {
          const L = housesNear(A, 4, 30, n.home);
          if (L.length) {
            const b = L[Math.floor(Math.pow(r(), 1.3) * L.length)];
            const lo = work ? Math.min(20, work[1] + 0.75) : 10,
              hi = eve ? 15.5 : rl === 'retiree' ? 16.2 : 19.5;
            if (hi > lo + 0.4) {
              const t0 = (lo + r() * (hi - lo - 0.4)) * H;
              const o = mk(n, A, t0, [b], [(K.plateStay[0] + r() * (K.plateStay[1] - K.plateStay[0])) * 60], 'plate');
              want.push(o);
            }
          }
        }
        // the supper walk (not Sunday, not the Eve or the Day)
        if (!sun && !eve && !xday && rl !== 'retiree' && (!work || work[1] <= 18) && r() < (RT.wd >= 5 ? K.supperFriSat : K.supper)) {
          const L = RT.dests(n).filter(e => isFood(e.b) && e.b.type !== 'church' && kindOf(e.b) !== 'bar');
          if (L.length) {
            const b = L[Math.floor(Math.pow(r(), 1.8) * L.length)].b,
              eatIn = r() < 0.45;
            const t0 = Math.max(17, work ? work[1] + 0.2 : 0) + r() * 1.4;
            if (t0 < 18.75) want.push(mk(n, A, t0 * H, [b], [(eatIn ? 30 + r() * 25 : 5 + r() * 9) * 60], eatIn ? 'supper-in' : 'supper'));
          }
        }
        // Christmas Eve morning: the last thing on the list, before the shops close
        if (eve && !work && rl !== 'retiree' && r() < K.rushEve) {
          const L = RT.dests(n).filter(e => e.b.type !== 'church' && !isFood(e.b));
          if (L.length) {
            const b = L[Math.floor(Math.pow(r(), 1.8) * L.length)].b;
            want.push(mk(n, A, (9 + r() * 4.5) * H, [b], [(8 + r() * 15) * 60], 'rush'));
          }
        }
      }
    } else if (!eve && !isDay() && RT.wd !== 0 && !kidish(tfLook(n).age) && r() < (RT.wd >= 5 ? K.supperVisFriSat : K.supperVis)) {
      // people who drive in and park downtown for supper (a booth, 35 to 60 minutes)
      const L = RT.dests(n).filter(e => isFood(e.b) && kindOf(e.b) !== 'bar');
      if (L.length) want.push(mk(n, A, (17 + r() * 1.5) * H, [L[Math.floor(Math.pow(r(), 1.5) * L.length)].b], [(35 + r() * 25) * 60], 'supper-in'));
    } else if (eve) {
      // visitors on the Eve morning: in before the shops close
      if (r() < K.rushEve) {
        const L = RT.dests(n).filter(e => e.b.type !== 'church');
        if (L.length) want.push(mk(n, A, (9.5 + r() * 4) * H, [L[Math.floor(Math.pow(r(), 1.8) * L.length)].b], [(5 + r() * 12) * 60], 'rush'));
      }
    }
    for (const o of want) addIf(o);
    out.sort((a, c) => a.T[0] - c.T[0]);
    return out;
  }
  // a walk round the block: out past each point (sidewalk cells) and home, stopping now and then on the sidewalk
  function loopWalk(n, A, pts, t0, mins) {
    const stops = [A].concat(pts, [A]);
    let cells = 0;
    for (let i = 1; i < stops.length; i++) cells += dist(stops[i - 1], stops[i]);
    const dur = Math.max(mins * 60, cells * 1.4 * n.rpace + 10);
    const seed = n.seed;
    const O = mkOne(n, t0, dur, A, () => {
      let P = [A];
      for (let i = 1; i < stops.length; i++) {
        const q = path(stops[i - 1], stops[i]);
        if (!q || q.length < 2) return [];
        P = P.concat(q.slice(1));
      }
      const extra = Math.floor(dur / n.rpace) - (P.length - 1);
      if (extra <= 0) return P;
      const rr = rng(hash(seed, RT.day * 13 + 25)),
        at = [];
      for (let k = 0; k < 5; k++) {
        const i = 3 + Math.floor(rr() * Math.max(1, P.length - 6));
        if (i < P.length - 1 && RT.cost(P[i][0], P[i][1]) === 1) at.push(i);
      }
      if (!at.length) at.push(Math.floor(P.length / 2));
      const per = Math.floor(extra / at.length),
        L = [];
      for (let i = 0; i < P.length; i++) {
        L.push(P[i]);
        for (const j of at) if (j === i) for (let k = 0; k < per; k++) L.push(P[i].slice());
      }
      return L;
    }, 'walk');
    O.mine = 1;
    return O;
  }
  // the yard: out of the door, a while in front of the house, and in again
  function yard(n, A, t0, mins, r, rad) {
    const P = yardCells(A, rad || 3);
    if (P.length < 4) return null;
    const steps = Math.max(8, Math.floor((mins * 60) / n.rpace));
    const seed = n.seed;
    const O = mkOne(n, t0, steps * n.rpace, A, () => {
      const rr = rng(hash(seed, RT.day * 7 + 3));
      // start a step or two from the door, each kid of the house on their own cell
      const s0 = P[1 + (seed % (P.length - 1))],
        p1 = path(A, s0) || [A, s0];
      const mid = wander(P.slice(1), s0, Math.max(4, steps - p1.length * 2), rr),
        last = mid[mid.length - 1],
        p2 = path(last, A) || [last, A];
      return p1.concat(mid.slice(1), p2.slice(1));
    }, 'yard');
    O.mine = 1;
    return O;
  }
  // the hill: walk there, climb the gentle side (slowly), ride down (on the sled), again, then home before dark
  function sled(n, A, t0, r) {
    const foot = K.hillFoot,
      top = K.hillTop;
    if (dist(A, foot) > K.hillWalk) return null;
    const mins = K.sledMin[0] + r() * (K.sledMin[1] - K.sledMin[0]);
    const walk = dist(A, foot) * 1.3 * n.rpace;
    const dur = walk * 2 + mins * 60;
    const seed = n.seed;
    const O = mkOne(n, t0, dur, foot, () => {
      const go = path(A, foot),
        back = path(foot, A),
        up = path(foot, top);
      if (!go || !back || !up || go.length < 2 || back.length < 2 || up.length < 2) return [];
      const L = go.slice(),
        ride = new Set(),
        lane = (seed % 3) - 1; // three lanes side by side, so a crowd of kids doesn't queue on one line
      const shift = c => {
        const s = [c[0], c[1] + lane];
        return RT.cost(s[0], s[1]) === 1 ? s : c;
      };
      const total = Math.floor(dur / n.rpace) - (back.length - 1);
      while (L.length < total) {
        for (let i = 1; i < up.length && L.length < total; i++) {
          const c = shift(up[i]);
          L.push(c, c.slice()); // climbing: a step, a breath
        }
        for (let k = 0; k < 2 && L.length < total; k++) L.push(shift(top).slice()); // at the top: settle on the sled
        for (let i = up.length - 2; i >= 0 && L.length < total; i--) {
          ride.add(L.length);
          L.push(shift(up[i]));
        }
        for (let k = 0; k < 3 && L.length < total; k++) L.push(shift(foot).slice()); // at the bottom: get up, laugh
      }
      L.push(...back.slice(1));
      O.ride = ride;
      O.hill = [go.length - 1, L.length - back.length];
      return L;
    }, 'sled');
    O.mine = 1;
    return O;
  }
  // the walk home from school, the long way: the same path, with stops (a snowball, a friend's corner, a puddle of ice)
  function dawdle(n, o, r) {
    const mins = K.dawdleMin[0] + r() * (K.dawdleMin[1] - K.dawdleMin[0]);
    const D = { T: o.T.slice(), est: o.est.slice(), pts: o.pts, legs: [], delay: o.pts.map(() => 0), skip: o.pts.map(() => 0), r23: 'dawdle', r19: 'school' };
    const seed = n.seed;
    D.legs[0] = null;
    Object.defineProperty(D.legs, 0, {
      get: () => o.legs[0],
      set: v => (o.legs[0] = v),
      enumerable: true,
      configurable: true,
    });
    Object.defineProperty(
      D.legs,
      1,
      lazyLeg(() => {
        const a = o.pts[0],
          P = path(a, o.pts[1]);
        if (!P || P.length < 2) return [];
        const want = Math.max(P.length, Math.floor((mins * 60) / n.rpace)),
          extra = want - P.length,
          rr = rng(hash(seed, RT.day * 5 + 11)),
          stops = [];
        // a few stops along the way, on the sidewalk (never in the street)
        for (let k = 0; k < 4; k++) {
          const i = 2 + Math.floor(rr() * Math.max(1, P.length - 4));
          if (RT.cost(P[i][0], P[i][1]) === 1) stops.push(i);
        }
        const per = stops.length ? Math.floor(extra / stops.length) : 0,
          L = [];
        for (let i = 0; i < P.length; i++) {
          L.push(P[i]);
          for (const s of stops) if (s === i) for (let k = 0; k < per; k++) L.push(P[i].slice());
        }
        return L;
      })
    );
    D.est[1] = Math.max(o.est[1], mins * 60);
    D.end = D.T[1] + D.est[1];
    return D;
  }
  // the shops a kid may walk into on Fifth Avenue downtown (Lincoln to Superior, as tfroutine.js's CORE)
  let FIFTH = null;
  const NOT_DEST = /^(house|apartments|garage|shed|barn|farmhouse|school)$/;
  const LOCKED = typeof ROOM_LOCKED !== 'undefined' ? ROOM_LOCKED : new Set(['802 5TH AVE', '808 5TH AVE']);
  const fifthShops = () =>
    FIFTH ||
    (FIFTH = BLD.filter(
      b =>
        b.door && !b.gone && b.name && b.enter && !NOT_DEST.test(b.type) && !LOCKED.has(b.addr) && /\b5TH AVE\b/i.test(b.addr || '') &&
        b.door[0] > 705 && b.door[0] < 806 && b.door[1] > 912 && b.door[1] < 1012 && kidOk(b) && RT.door(b)
    ));
  // Fifth Avenue on a day off: a few shops a kid may go in, a couple of minutes in each, home again
  function fifth(n, A, t0, r) {
    const L = fifthShops();
    if (L.length < 2) return null;
    const stops = [],
      k = 2 + Math.floor(r() * 3);
    for (let j = 0; j < k; j++) {
      const b = L[Math.floor(r() * L.length)];
      if (stops[stops.length - 1] !== b) stops.push(b);
    }
    return mk(n, A, t0, stops, stops.map(() => (1 + r() * 4) * 60), 'fifth');
  }
  function getPlan(n) {
    if (n._r23d !== RT.day || !n._r23p) {
      n._r23d = RT.day;
      try {
        n._r23p = plan(n);
      } catch (e) {
        note(e);
        const r19 = R19();
        n._r23p = r19 && r19.getPlan ? r19.getPlan(n) : [];
      }
    }
    return n._r23p;
  }

  // ------------------------------------------------------------------ install over r19-world-a (it loads after this file)
  let installed = 0;
  function install() {
    if (installed) return;
    const r19 = R19();
    if (!r19 || !r19.on || !RT.ready) return;
    installed = 1;
    // the winter knobs, read by r19-world-a when it plans (its own W object, RT.P.r19)
    const W = RT.P.r19;
    if (W) {
      const both = (k, win) => {
        const was = W[k];
        Object.defineProperty(W, k, { get: () => (winter() ? win : was), set: () => {}, configurable: true, enumerable: true });
      };
      both('retOut', K.retOutWinter);
      both('retSat', K.retOutWinter);
      both('morningWalk', K.morningWalkWinter);
      both('kidSat', K.kidOff);
      if (W.browse) {
        const b0 = W.browse.retiree;
        Object.defineProperty(W.browse, 'retiree', { get: () => (winter() ? K.browseRetWinter : b0), set: () => {}, configurable: true, enumerable: true });
      }
      if (W.lunch) {
        const l0 = W.lunch.retiree;
        Object.defineProperty(W.lunch, 'retiree', { get: () => (winter() ? K.lunchRetWinter : l0), set: () => {}, configurable: true, enumerable: true });
      }
      if (W.dark) {
        W.dark.kid = K.darkKid;
        W.dark.teen = K.darkTeen;
      }
    }
    for (const n of TF) {
      if (!n.tw) continue;
      n._r19d = -1; // r19-world-a plans afresh with the knobs above
      Object.defineProperty(n, '_pl', { get: () => getPlan(n), set: () => {}, configurable: true });
      const d0 = Object.getOwnPropertyDescriptor(n, '_pd');
      Object.defineProperty(n, '_pd', {
        get: () => RT.day,
        set: v => {
          if (d0 && d0.set) d0.set(v);
          if (v !== RT.day) n._r23d = -1;
        },
        configurable: true,
      });
    }
    households();
    D.on = 1;
  }
  // r19-world-a loads after this file and installs itself on its first tick or RT.init(); this goes on just after it.
  // Once every script has run, RT.init (by then r19-world-a's) is wrapped so a plan asked for before the first tick
  // (the census) is already this draft's.
  document.addEventListener('DOMContentLoaded', () => {
    try {
      const i0 = RT.init;
      RT.init = function () {
        const r = i0.apply(this, arguments);
        try {
          install();
        } catch (e) {
          note(e);
        }
        return r;
      };
      if (RT.ready) RT.init();
    } catch (e) {
      note(e);
    }
  });
  extend('tfUpdate', function (next) {
    const r = next();
    try {
      install();
      if (installed) freshNear();
    } catch (e) {
      note(e);
    }
    return r;
  });
  extend('tfIn', function (next, ...a) {
    if (!installed)
      try {
        if (R19() && !R19().on) RT.init();
        install();
      } catch (e) {
        note(e);
      }
    return next(...a);
  });
  // RT never pops a walker up in plain sight unless the view is fresh. A kid stepping out into the yard, a family
  // setting off for church, someone getting out at the curb: near the camera, in the seconds a walk begins, every
  // scan counts as fresh.
  let lastFresh = 0;
  function freshNear() {
    if (typeof camX === 'undefined' || typeof G === 'undefined' || !G || G.inside || !HH) return;
    const now = performance.now();
    if (now - lastFresh < 900) return;
    lastFresh = now;
    const cx = camX + SW / T / 2,
      cy = camY + SH / T / 2,
      s = RT.sec;
    let hit = false;
    for (const h of HH) {
      if (hit) break;
      for (const n of h.m) {
        if (n.rw || n._r23d !== RT.day || !n._r23p) continue;
        for (const o of n._r23p) {
          if (!o.r23 || s < o.T[0] || s > o.end + 60) continue;
          for (let i = 0; i < o.T.length; i++)
            if (s >= o.T[i] && s < o.T[i] + 3.5) {
              const a = i ? o.pts[i - 1] : o.curb || n._an;
              if (a && dist(a, [cx, cy]) < 22) hit = true;
            }
        }
      }
    }
    if (hit) RT.fresh = now;
  }

  // ------------------------------------------------------------------ drawn in code: the sled, the plate, the bag
  // 1994 rules: 1 px #1a1410 ink, flat fills, the game's palette; small (a sled about the length of a kid's step)
  function px(c, x, y, w, h) {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  }
  function drawSled(x, y, riding, left) {
    // a red plastic sled, seen from above at an angle: ink outline, red body, a lighter lip at the front, a rope
    const w = 12,
      h = 5,
      x0 = Math.round(x - w / 2),
      y0 = Math.round(y - h + 1);
    px(INK, x0, y0, w, h);
    px('#b8322a', x0 + 1, y0 + 1, w - 2, h - 2);
    px('#e0584a', left ? x0 + 1 : x0 + w - 3, y0 + 1, 2, h - 2);
    if (!riding) px('#d8d0b8', left ? x0 - 3 : x0 + w, y0 + 2, 3, 1);
  }
  function stateOf(n) {
    const o = n.rw && n.rt;
    return o && o.r23 ? o : null;
  }
  extend('drawTf', function (next, p) {
    let o = null;
    try {
      o = p && p.n && stateOf(p.n);
    } catch (e) {
      note(e);
    }
    if (!o) return next(p);
    // a dog walker's dog stays home for church, the library, a plate, supper, the shops, arriving home
    if (p.n.fl === 3 && !/^(front|yard|walk)$/.test(o.r23)) {
      tfLook(p.n); // the look is kept as it was
      p.n.fl = 9;
      try {
        return drawMine(next, p, o);
      } finally {
        p.n.fl = 3;
      }
    }
    return drawMine(next, p, o);
  });
  function drawMine(next, p, o) {
    const n = p.n,
      x = Math.round(p.x * T),
      y = Math.round(p.y * T) - 1;
    let r;
    try {
      if (o.r23 === 'sled') {
        const riding = !!(o.ride && o.ride.has(n.ri));
        const left = n.mx > 0 || (!n.mx && !!n.flip);
        if (riding) {
          drawSled(x, y + 1, true, left);
        } else {
          // pulled behind on its rope
          const bx = n.mx > 0 ? x + 11 : n.mx < 0 ? x - 11 : n.my > 0 ? x : n.my < 0 ? x : left ? x + 11 : x - 11,
            by = n.my > 0 ? y + 6 : n.my < 0 ? y - 9 : y;
          if (by < y) drawSled(bx, by, false, bx < x);
          r = next(p);
          if (by >= y) drawSled(bx, by, false, bx < x);
          return r;
        }
      }
    } catch (e) {
      note(e);
    }
    r = next(p);
    try {
      const L = tfLook(n),
        hy = y - (L.age === 'kid' ? 8 : 11),
        side = n.mx > 0 || (!n.mx && !!n.flip) ? -6 : 5;
      if (o.r23 === 'plate' && n.rl === 0) {
        // a plate under foil, carried in front
        px(INK, x + side - 1, hy - 1, 7, 4);
        px('#c8ccd4', x + side, hy, 5, 2);
        px('#eef0f4', x + side + 1, hy, 2, 1);
      } else if (o.r23 === 'arrive' && !o.lead) {
        // a gift bag
        px(INK, x + side - 1, hy - 2, 6, 7);
        px('#2e6a3e', x + side, hy - 1, 4, 5);
        px('#b8322a', x + side + 1, hy - 1, 2, 5);
      }
    } catch (e) {
      note(e);
    }
    return r;
  }

  // ------------------------------------------------------------------ the arrivals' cars, and lights on the eaves
  // Both folded in from the other World draft (r23-world-a: drawCar and drawEaves), drawn the same way.
  // A car where it is at second s: easing in to the curb over CAR_IN seconds, parked, then away along the street.
  function carAt(c, s) {
    const a = c.at;
    if (s < a - CAR_IN || s > c.away + 20) return null;
    let x = c.x,
      y = c.y;
    if (s < a) {
      const u = (a - s) / CAR_IN,
        e = u * u;
      x -= c.ux * 24 * e;
      y -= c.uy * 24 * e;
    } else if (s > c.away) {
      const u = (s - c.away) / 20,
        e = u * u;
      x += c.ux * 72 * e;
      y += c.uy * 72 * e;
    }
    return { x, y, h: c.h, ci: c.ci };
  }
  function drawCar(c) {
    const im = carImg(c.ci);
    const X = (c.x / 4 - camX) * T,
      Y = (c.y / 4 - camY) * T;
    if (X < -60 || X > SW + 60 || Y < -60 || Y > SH + 60) return;
    ctx.save();
    ctx.translate(Math.round(X), Math.round(Y));
    ctx.rotate(c.h);
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.fillRect(-im.width / 2 + 2, -im.height / 2 + 2, im.width, im.height);
    ctx.drawImage(im, -im.width / 2, -im.height / 2);
    ctx.restore();
  }
  if (typeof drawStreets === 'function' && typeof carImg === 'function')
    extend('drawStreets', function (next) {
      next();
      if (!installed || typeof mode === 'undefined' || mode !== 'walk' || !DAY || DAY.day !== RT.day) return;
      try {
        const s = RT.sec;
        for (const c of DAY.cars) {
          const p = carAt(c, s);
          if (p) drawCar(p);
        }
      } catch (e) {
        note(e);
      }
    });
  // strings of lights on the eaves: about one house in three, December to Twelfth Night (Jan 6), dusk to bedtime
  // (11 pm; 1 am on Christmas Eve). Hung over the house's lower windows. 1994 rules: a 1 px ink wire, 2 px bulbs in
  // flat colours, a soft glow only once it is properly dark.
  function eavesOn(b) {
    return hash(hash(b.id, 2312), 7151) % 3 === 0;
  }
  let BG = null;
  function nearHouses(x, y, fn) {
    if (!BG) {
      BG = new Map();
      for (const b of BLD) {
        if (b.type !== 'house' || b.gone || b.pxMin === undefined) continue;
        for (let gy = Math.floor(b.pyMin / 16); gy <= Math.floor(b.pyMax / 16); gy++)
          for (let gx = Math.floor(b.pxMin / 16); gx <= Math.floor(b.pxMax / 16); gx++) {
            const k = gy * 1000 + gx;
            (BG.get(k) || BG.set(k, []).get(k)).push(b);
          }
      }
    }
    const L = BG.get(Math.floor(y / 16) * 1000 + Math.floor(x / 16));
    if (L) for (const b of L) fn(b);
  }
  function drawEaves(lit) {
    const [m, d] = md(),
      h = RT.sec / H;
    if (!(m === 12 || (m === 1 && d <= 6))) return;
    if (m === 12 && d === 24 ? h >= 1 && h < 16 : h >= 23 || h < 16) return;
    const sc = ctx.canvas.width / SW;
    const byB = new Map();
    for (const q of lit) {
      const X = q[0] / sc + camX * T,
        Y = q[1] / sc + camY * T;
      const cx = X / T,
        cy = Y / T;
      let b = null;
      nearHouses(cx, cy, k => {
        if (!b && cx >= k.pxMin && cx <= k.pxMax && cy >= k.pyMin - 2 && cy <= k.pyMax + 0.2) b = k;
      });
      if (b && eavesOn(b)) (byB.get(b) || byB.set(b, []).get(b)).push(Y);
    }
    if (!byB.size) return;
    const a = Math.min(1, (SKY.d - 0.15) / 0.4);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(sc, sc);
    const COLS = ['#ff4a3a', '#3aff6a', '#4a8aff', '#ffc040', '#ff70d0'];
    for (const [b, Ys] of byB) {
      const base = b.pyMax * T,
        low = Ys.filter(Y => base - Y < 34);
      if (!low.length) continue;
      const top = Math.min(...low) - 5;
      const xa = Math.round((b.pxMin - camX) * T) + 3,
        xb = Math.round((b.pxMax - camX) * T) - 3,
        y = Math.round(top - camY * T);
      if (xb - xa < 12) continue;
      const set = hash(b.id, 2313) % 3; // all colours, all warm white, or red and green
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = INK;
      for (let x = xa; x <= xb; x++) ctx.fillRect(x, y + ((x - xa) % 8 < 4 ? 0 : 1), 1, 1);
      ctx.globalCompositeOperation = 'lighter';
      let i = 0;
      for (let x = xa + 2; x <= xb - 1; x += 4, i++) {
        ctx.globalAlpha = a;
        ctx.fillStyle = set === 1 ? '#ffe0a0' : set === 2 ? (i % 2 ? '#ff4a3a' : '#3aff6a') : COLS[i % COLS.length];
        ctx.fillRect(x, y + 1, 2, 2);
        ctx.globalAlpha = a * 0.35;
        ctx.fillRect(x - 1, y, 4, 4);
      }
    }
    ctx.restore();
  }
  if (typeof drawNight === 'function')
    extend('drawNight', function (next) {
      let lit = null;
      try {
        if (installed && typeof mode !== 'undefined' && mode === 'walk' && typeof SKY !== 'undefined' && SKY.d > 0.15) lit = SKY.lit.slice();
      } catch (e) {
        note(e);
      }
      next();
      if (!lit) return;
      try {
        drawEaves(lit);
        carLights();
      } catch (e) {
        note(e);
      }
    });
  // headlights on an arriving car while it moves, after dark (as the game's own traffic has them)
  function carLights() {
    if (!DAY || DAY.day !== RT.day || typeof glowImg !== 'function') return;
    const s = RT.sec,
      sc = ctx.canvas.width / SW;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(sc, sc);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(1, (SKY.d - 0.15) / 0.4);
    for (const c of DAY.cars) {
      if (!(s >= c.at - CAR_IN && s < c.at) && !(s > c.away && s < c.away + 20)) continue;
      const p = carAt(c, s),
        X = (p.x / 4 - camX) * T,
        Y = (p.y / 4 - camY) * T;
      if (X < -60 || X > SW + 60 || Y < -60 || Y > SH + 60) continue;
      ctx.drawImage(glowImg(30, 'rgba(255,240,200,A)'), X + c.ux * 34 - 30, Y + c.uy * 34 - 30);
      ctx.drawImage(glowImg(6, 'rgba(255,40,30,A)'), X - c.ux * 19 - 6, Y - c.uy * 19 - 6);
    }
    ctx.restore();
  }
  D.cars = () => (DAY ? DAY.cars.slice() : []);
  D.eavesOn = eavesOn;

  // ------------------------------------------------------------------ what they say: one line of their own day
  // Each keeps the game's own first line (hello, and where you are) and puts one line after it, as r19-world-a does.
  // Kids talk like kids. Every line here is a stand-in.
  function momentFor(n) {
    const o = stateOf(n);
    if (!o) return null;
    const rl = role(n),
      kid = rl === 'kid',
      teen = rl === 'teen',
      out = n.rl === 0,
      t = RT.sec / H,
      v = n.seed % 2;
    switch (o.r23) {
      case 'yard':
        if (kid)
          return schoolDay()
            ? 'I have to come in when the streetlights come on. They come on super early now. Like, before supper.' // (Stand-in.)
            : v
              ? 'We\'re making a fort. It has two rooms. One\'s for my sister if she\'s nice.' // (Stand-in.)
              : 'No school till next year. That\'s a joke. It\'s like a week and a half.'; // (Stand-in.)
        return 'I\'m supposed to be watching my brother. I am watching him. He\'s eating snow.'; // (Stand-in.)
      case 'sled': {
        const onHill = o.hill && n.ri >= o.hill[0] && n.ri <= o.hill[1];
        if (onHill)
          return kid
            ? 'You walk up the side with the railing. The middle part is all ice now. That\'s the fast part.' // (Stand-in.)
            : 'The lights stay on till eight-thirty. I have to be home way before that, though.'; // (Stand-in.)
        return out
          ? kid
            ? 'Everybody\'s at the hill. My mom said go now, while it\'s light.' // (Stand-in.)
            : 'I\'m taking him sledding so my mom can wrap stuff. I\'m not supposed to know that.' // (Stand-in.)
          : kid
            ? 'My boots are full of snow. Both of them. It was worth it.' // (Stand-in.)
            : 'He went down the steep side once. Don\'t tell our mom.'; // (Stand-in.)
      }
      case 'dawdle':
        if (n.rl !== 1) return null;
        return kid
          ? 'We go home the long way. It\'s not longer. It just takes longer.' // (Stand-in.)
          : 'I walk her to her corner, then I walk back to mine. It\'s on the way. Sort of.'; // (Stand-in.)
      case 'fifth':
        return kid
          ? 'I have eleven dollars. I\'m getting something for everybody. It\'s going to be small stuff.' // (Stand-in.)
          : 'We\'re just walking around. There\'s nothing to do. It\'s kind of the best part of break.'; // (Stand-in.)
      case 'front':
        return rl === 'retiree'
          ? 'Mail comes about one. I\'m out here at a quarter to. It gets me out of the house.' // (Stand-in.)
          : 'I do the steps before the kids get home. Somebody always runs up them.'; // (Stand-in.)
      case 'friend':
        if (!out) return null;
        return kid
          ? 'I\'m going to my friend\'s. His mom makes the hot chocolate with the little marshmallows.' // (Stand-in.)
          : 'Going over to a friend\'s. We\'re not doing anything. That\'s the plan.'; // (Stand-in.)
      case 'library':
        if (kidish(rl))
          return out
            ? 'I can get six books. I already know four of them.' // (Stand-in.)
            : 'I\'m not allowed to start one till we get home. I already started one.'; // (Stand-in.)
        return out
          ? 'Every break we come. I don\'t pick. I just carry.' // (Stand-in.)
          : 'Six books. They\'ll be read by Saturday, and then we come back.'; // (Stand-in.)
      case 'plate':
        if (!out) return null;
        return rl === 'retiree'
          ? 'She can\'t do the steps when it\'s icy. So the cookies go to her.' // (Stand-in.)
          : 'Same plate every year. It goes over with cookies and comes back with something else on it.'; // (Stand-in.)
      case 'supper':
        return out
          ? RT.wd === 5
            ? 'Friday\'s pizza. Nobody remembers deciding that. It\'s just Friday.' // (Stand-in.)
            : 'Picking up supper. Somebody had a long day, and it wasn\'t me, so I\'m the one walking.' // (Stand-in.)
          : 'It\'s still hot. If I walk fast it stays hot.'; // (Stand-in.)
      case 'supper-in':
        return out ? 'We eat out on the nights neither of us can face the dishes. It\'s more nights in December.' : null; // (Stand-in.)
      case 'rush':
        return out ? 'Last thing on the list. It\'s tape. Every year it\'s tape.' : null; // (Stand-in.)
      case 'closed':
        return out ? null : 'We closed at three. Everybody who forgot something came in at five to.'; // (Stand-in.)
      case 'arrive':
        if (kidish(rl)) return 'We\'re here! I saw the window from the car. Grandma put the candles in.'; // (Stand-in.)
        return t < 16.3
          ? 'Four hours up 45 after work. The porch light was on in the middle of the afternoon.' // (Stand-in.)
          : 'Four hours up 45. You could see the lights on the eaves from the corner. That\'s how you know you\'re home.'; // (Stand-in.)
      case 'eve':
        if (out) {
          if (kid) return 'We have to sit still the whole time. Then we can open one present. Just one.'; // (Stand-in.)
          if (teen) return 'We sit in the same spot every year. I could find it with my eyes closed.'; // (Stand-in.)
          return t < 17
            ? 'The four o\'clock is the loud one. Little kids, a lot of coughing. We like that one.' // (Stand-in.)
            : 'We walk to the late one. You come out and the whole town is dark except the windows.'; // (Stand-in.)
        }
        if (kid) return 'I didn\'t fall asleep. I almost did. That doesn\'t count.'; // (Stand-in.)
        return 'Same walk home every year. Somebody always says the stars look closer. Usually me.'; // (Stand-in.)
      case 'day':
        if (kid) return out ? 'I got a sled. I can\'t use it till after church.' : 'Now I can use my sled.'; // (Stand-in.)
        return out ? 'Christmas morning service. Half the coats in there are new.' : null; // (Stand-in.)
      case 'walk':
        if (kid) return out ? 'We have to go around the block. Everybody has to. Even Grandpa.' : 'My cheeks are frozen. Now I can have pie.'; // (Stand-in.)
        if (teen) return 'They make us walk after dinner. I don\'t mind. Don\'t tell them.'; // (Stand-in.)
        return out ? 'Dinner at one, and by three somebody says let\'s walk it off. Nobody wants to. Everybody goes.' : 'Once around and the house smells like the turkey all over again when you come in.'; // (Stand-in.)
      case 'visit':
        if (kid) return out ? 'We\'re going to my cousins\'. They got the same sled as me.' : null; // (Stand-in.)
        return out ? 'The dishes are already done. We do them before we go so we can stay longer.' : null; // (Stand-in.)
    }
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
    try {
      const a = m ? tfLook(n).age : '';
      PENDN = a === 'kid' ? 'Kid' : a === 'teen' ? 'Teen' : stateOf(n) && stateOf(n).r23 === 'arrive' ? 'Home from Away' : 'Neighbor';
    } catch (e) {
      PENDN = null;
    }
    // out in the yard or at the hill, their "where you are" is the street, not a building
    const outside = m && typeof tfInPark === 'function',
      inPark0 = outside ? window.tfInPark : null;
    if (outside) window.tfInPark = () => false;
    try {
      return next(n);
    } finally {
      PEND = null;
      if (outside) window.tfInPark = inPark0;
    }
  });
  // the line is theirs alone, under a plain name for who they are (the game's first line belongs to whoever usually
  // stands at the nearest spot, a dog walker's or an angler's, and would not fit someone on their way to church)
  let PENDN = null;
  extend('say', function (next, lines, then) {
    if (PEND && Array.isArray(lines) && lines.length && Array.isArray(lines[0])) {
      const m = PEND,
        who = PENDN || lines[0][0];
      PEND = null;
      lines = [[who, m]];
    }
    return next(lines, then);
  });

  D.plan = plan;
  D.getPlan = getPlan;
  D.dayPlan = dayPlan;
  D.households = households;
  D.momentFor = momentFor;
  D.isEve = isEve;
  return D;
})();
