'use strict';
// =====================================================================
//  DRAFT r25-world-b (game bots, round 25, World of Antigo). Hidden: loads only with ?draft=r25-world-b.
//  "The town outside downtown in winter."
//  Tonight's survey: away from downtown the town was empty most hours. On a school afternoon nobody at four schools,
//  four parks or the hospital apart from the 3:10 dismissal minute; Remington Lake, City Park West, the Northern Natural
//  Area and Antigo Lake's ice had nothing to look at; schools and the hospital were open to walk into at 9 pm on
//  Christmas Eve. This draft gives the parks, the schools, the lake and the hospital an honest December rhythm:
//   1. THE PARKS. The people who already belong to each park (the game's own "stayers") keep December hours: kids after
//      school until dark and through the day on Saturdays and break days, old-timers in the middle of the day, very few
//      cyclists; the dog walkers keep their own minute (r19-world-a's). Kids from the houses within a walk go to the
//      nearest park after school or on a day off and play in the snow, brothers and sisters together. A snowman they
//      built stays after they've gone in.
//   2. THE SLED HILL (Railway Activity Park, the First Avenue hill) and THE RINK (Peaceful Valley's big rink, flooded in
//      winter): kids who live within a walk sled or skate laps after school and on days off, home by dark.
//   3. A DOG WALKER'S LOOP: townies who walk a dog and live near a park take it round the park once a day at the same
//      minute, every day, Christmas included.
//   4. THE HOSPITAL'S SHIFT CHANGE at 7 am and 7 pm (a norm, unverified): the day shift walks in from the lot in the
//      twenty minutes before seven and out after it; the night shift the other way round.
//   5. ICE FISHING on Antigo Lake (the docs support it): a few people on the ice by their holes and tip-ups in daylight,
//      more on Saturdays and break days, never after dark; the holes stay when they've gone.
//   6. SCHOOLS LOCKED after hours, on weekends and on the winter break. The door says so, and what you see through it.
//   7. A SOURCED LOOK at each ride point outside downtown that had none (A, facing nothing in particular): what the
//      place is, what's there in December, and what it's like right now.
//   8. ONE SMALL DRIFT DOOR (folded in from the other World draft of round 25, r25-world-a): on a break night North
//      Elementary's windows all breathe the same gold; "Leave it" comes first, and reading the posted dates puts it out.
//  Built on the live routines (js/core/tfroutine.js, RT) and the public living town (r19-world-a) without editing
//  either; each townie's day is r19-world-a's, with this draft's outings added only where the day is free, and handed to
//  RT through the same cache it already reads (n._pl), as r23-world-b did. The sled and its drawing are folded in from
//  r23-world-b (its sled(), drawSled()); the rink's place and facts from the round 4 World draft; the ice facts from the round 11 World draft.
//  No save data and no localStorage. Without the flag this file is never requested.
//  ALL NEW TEXT IS A STAND-IN for Christian to rewrite, marked (Stand-in.) below and listed in r25-world-b.md.
//  Nobody here is anyone real; no house is anyone's.
// =====================================================================
const DRAFT_R25_WORLD_B = (() => {
  if (typeof RT !== 'object' || !RT || typeof TF === 'undefined' || typeof extend !== 'function') return null;
  const D = (window.DRAFT_R25_WORLD_B = { err: '', on: 0 });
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
    darkKid: 16.75, // r19-world-a's winter "home by dark" (sunset about 4:20: unverified)
    darkTeen: 17.5,
    sunUp: 7.75, // first light in late December, about 7:45 (unverified); nobody on the ice before it
    sunDown: 16.35,
    // park stayers (the people the game already places in a park or on a school ground)
    stayKidSchool: 0.7, // a school day: after school, 3:27 to dark
    stayKidOff: 0.7, // Saturday and break days, 10:30 to dark (Sunday from noon, at 0.5)
    stayKidYard: 0.25, // a school ground on a day with no school (a few on the playground)
    stayOld: 0.4, // old-timers, the middle of the day only (10 to 2:30)
    stayCyc: 0.1, // cyclists in December
    // kids from the houses near a park: play in the snow there
    snowWalk: 130, // cells (about 360 m) from the door to the park
    snowSchool: 0.18,
    snowOff: 0.3,
    snowMin: [30, 70],
    // the First Avenue sled hill (Railway Activity Park; placed by r18-story-b from the county lidar)
    hillTop: [683, 817],
    hillFoot: [690, 820],
    hillWalk: 170,
    sledSchool: 0.12,
    sledOff: 0.45,
    sledMin: [40, 90],
    // Peaceful Valley's big rink (placed by the round 4 World draft on open lawn: the real rinks' layout is unverified)
    rink: { x0: 838, x1: 846, y0: 1018, y1: 1026 },
    rinkWalk: 150,
    rinkSchool: 0.2,
    rinkOff: 0.4,
    rinkMin: [35, 80],
    rinkTeenTill: 19, // the rink is lit for evening skating; teens may stay till 7 (kids keep home by dark)
    // the dog's loop round the park: townies who walk a dog and live within this many cells of a park
    dogWalk: 70,
    dogOdds: 0.92, // nearly every day (a dog goes out in any weather)
    dogSlots: [7.25, 7.75, 8.25, 12, 14.75, 15.5],
    dogMin: [18, 32],
    // the hospital: 7 am and 7 pm changeovers (town-day-data.md: a norm, not an Antigo fact)
    hospNights: 0.45, // of the hospital people off by day, the ones on nights
    // Antigo Lake: ice fishing (the round 11 World draft's sources)
    iceOn: [12, 1, 2], // months with ice (December's first safe ice is unverified)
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
  const snowy = () => winter() && (typeof TF_SEASON !== 'function' || TF_SEASON() === 'snow');
  const isEve = () => {
    const [m, d] = md();
    return m === 12 && d === 24;
  };
  const isDay = () => {
    const [m, d] = md();
    return m === 12 && d === 25;
  };
  const schoolDay = () => {
    const r = R19();
    return r && r.schoolDay ? r.schoolDay() : RT.wd >= 1 && RT.wd <= 5;
  };
  const breakDay = () => !schoolDay() && RT.wd >= 1 && RT.wd <= 5;
  const hr = () => RT.sec / H;
  const role = n => {
    const r = R19();
    if (r && r.role) return r.role(n);
    const a = tfLook(n).age;
    return a === 'kid' || a === 'teen' ? a : a === 'elder' ? 'retiree' : 'home';
  };
  const kidish = rl => rl === 'kid' || rl === 'teen';
  const darkFor = rl => (rl === 'kid' ? K.darkKid : rl === 'teen' ? K.darkTeen : 21.5);
  const clock = h => {
    let H24 = Math.floor(h),
      m = Math.round((h - H24) * 60);
    if (m === 60) {
      H24++;
      m = 0;
    }
    return ((H24 + 11) % 12) + 1 + ':' + String(m).padStart(2, '0');
  };

  // ------------------------------------------------------------------ the places (the game's own PLACES list)
  const PARKT = new Set([TL.LAWN, TL.GRASS, TL.PITCH, TL.PATH, TL.SAND]);
  const placeXY = name => {
    const p = typeof PLACES !== 'undefined' ? PLACES.find(q => q[0] === name) : null;
    return p ? [Math.round(p[2]), Math.round(p[3])] : null;
  };
  // the parks where kids play in the snow and dogs go round (not the hill, the rink, the lake or the natural area)
  const PLAYPARKS = ['Hudson Park', 'Lake Park', 'Third Ward Park', 'Seventh Avenue Park', 'City Park East', 'City Park West', 'Kretz Park', 'Saratoga Park', 'Mendik Park', 'Cherry Street Park', 'Water Tower Park', 'Jaycee Park'];
  const DOGPARKS = PLAYPARKS.concat(['Remington Lake', 'Northern Natural Area', 'Peaceful Valley Park', 'Railway Activity Park']);
  const SCHOOLS = /elementary|middle school|high school|grade school|lutheran school|hyacinth/i;
  let PK = null; // name -> {name, at, cells}
  // where the PLACES ride sets you down (mapplus.js rideTo, measured in the public game)
  const RIDE = { 'Hudson Park': [851, 939], 'Lake Park': [946, 930], 'Third Ward Park': [602, 826], 'Seventh Avenue Park': [552, 1039], 'City Park East': [1027, 1110], 'City Park West': [1020, 1107], 'Remington Lake': [492, 768], 'Northern Natural Area': [953, 778] };
  function patchOf(at, r, cap) {
    // a patch of open park ground round a point: lawn, grass, pitch, path, sand, walkable, not road
    let seed = null;
    for (let d = 0; d <= 16 && !seed; d++)
      for (let dy = -d; dy <= d && !seed; dy++)
        for (let dx = -d; dx <= d && !seed; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== d) continue;
          const x = at[0] + dx,
            y = at[1] + dy;
          if (PARKT.has(tAt(x, y)) && RT.cost(x, y) === 1) seed = [x, y];
        }
    if (!seed) return [];
    const seen = new Set([seed[0] * 4096 + seed[1]]),
      out = [seed],
      q = [seed];
    while (q.length && out.length < cap) {
      const [x, y] = q.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + dx,
          Y = y + dy,
          k = X * 4096 + Y;
        if (seen.has(k)) continue;
        seen.add(k);
        if (dist([X, Y], seed) > r || !PARKT.has(tAt(X, Y)) || RT.cost(X, Y) !== 1) continue;
        out.push([X, Y]);
        q.push([X, Y]);
      }
    }
    return out;
  }
  function parks() {
    if (PK) return PK;
    PK = {};
    for (const name of DOGPARKS) {
      // the patch is round where the ride sets you down, when there is one (that's where a local stands and looks),
      // else round the place's own point
      const at = RIDE[name] || placeXY(name);
      if (!at) continue;
      const cells = patchOf(at, RIDE[name] ? 8 : 10, 180);
      if (cells.length >= 12) PK[name] = { name, at, cells, i: Object.keys(PK).length };
    }
    return PK;
  }
  function nearestPark(A, list, max) {
    let best = null;
    for (const name of list) {
      const p = parks()[name];
      if (!p) continue;
      const d = dist(A, p.cells[0]);
      if (d <= max && (!best || d < best.d)) best = { p, d };
    }
    return best && best.p;
  }

  // ------------------------------------------------------------------ outings, in RT's own shape (as r23-world-b)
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
  // one long leg, made here: out, a while somewhere, and back (or a walk that ends inside)
  function mkOne(n, t0, dur, box, build, tag) {
    const legs = [];
    Object.defineProperty(legs, 0, lazyLeg(build));
    const O = { T: [t0], est: [dur], pts: [box], legs, delay: [0], skip: [0], end: t0 + dur, r25: tag };
    O.mine = 1;
    return O;
  }
  const path = (a, b) => (a && b ? RT.astar(a[0], a[1], b[0], b[1], 14, 14000, null) : null);
  // wander a patch: step to a neighbouring cell of the patch, stand a little, step again
  function wander(P, start, steps, r, still) {
    const S = new Set(P.map(c => c[0] * 4096 + c[1])),
      L = [start.slice()];
    let [x, y] = start;
    while (L.length < steps) {
      const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [x + dx, y + dy]).filter(c => S.has(c[0] * 4096 + c[1]));
      if (opts.length && r() < (still || 0.55)) {
        [x, y] = opts[Math.floor(r() * opts.length)];
        L.push([x, y]);
      } else for (let k = 1 + Math.floor(r() * 4); k > 0 && L.length < steps; k--) L.push([x, y]);
    }
    return L;
  }
  // there, a while in a patch, and home: the snow in the park
  function patchTrip(n, A, P, t0, mins, tag, seedK) {
    const walk = dist(A, P[0]) * 1.3 * n.rpace;
    const dur = walk * 2 + mins * 60;
    const seed = n.seed;
    const O = mkOne(n, t0, dur, P[0], () => {
      const rr = rng(hash(seed, RT.day * 7 + seedK));
      const s0 = P[Math.floor(rr() * P.length)],
        go = path(A, s0);
      if (!go || go.length < 2) return [];
      const steps = Math.max(8, Math.floor(dur / n.rpace) - (go.length - 1) * 2);
      const mid = wander(P, s0, steps, rr),
        last = mid[mid.length - 1],
        back = path(last, A);
      if (!back || back.length < 2) return [];
      const L = go.concat(mid.slice(1), back.slice(1));
      O.at = [go.length - 1, go.length - 1 + mid.length - 1];
      return L;
    }, tag);
    return O;
  }
  // the hill: walk there, climb the gentle side (slowly), ride down (on the sled), again, then home (r23-world-b's sled)
  function sled(n, A, t0, mins) {
    const foot = K.hillFoot,
      top = K.hillTop;
    if (dist(A, foot) > K.hillWalk) return null;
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
        lane = (seed % 3) - 1;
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
        for (let k = 0; k < 2 && L.length < total; k++) L.push(shift(top).slice());
        for (let i = up.length - 2; i >= 0 && L.length < total; i--) {
          ride.add(L.length);
          L.push(shift(up[i]));
        }
        for (let k = 0; k < 3 && L.length < total; k++) L.push(shift(foot).slice());
      }
      L.push(...back.slice(1));
      O.ride = ride;
      O.at = [go.length - 1, L.length - back.length];
      return L;
    }, 'sled');
    return O;
  }
  // the rink: laps, counter-clockwise, round the inside of the boards; a breather at the edge now and then
  function rinkRing() {
    const R = K.rink,
      L = [];
    for (let x = R.x0 + 1; x <= R.x1 - 1; x++) L.push([x, R.y1 - 1]); // along the bottom, west to east
    for (let y = R.y1 - 2; y >= R.y0 + 1; y--) L.push([R.x1 - 1, y]); // up the east side
    for (let x = R.x1 - 2; x >= R.x0 + 1; x--) L.push([x, R.y0 + 1]); // along the top, east to west
    for (let y = R.y0 + 2; y <= R.y1 - 2; y++) L.push([R.x0 + 1, y]); // down the west side
    return L;
  }
  const RING_IN = () => [Math.round((K.rink.x0 + K.rink.x1) / 2), K.rink.y1 + 1]; // the gate, by the warming-house path
  function skate(n, A, t0, mins) {
    const gate = RING_IN();
    if (dist(A, gate) > K.rinkWalk) return null;
    const walk = dist(A, gate) * 1.3 * n.rpace;
    const dur = walk * 2 + mins * 60;
    const seed = n.seed;
    const O = mkOne(n, t0, dur, gate, () => {
      const go = path(A, gate),
        back = path(gate, A);
      if (!go || !back || go.length < 2 || back.length < 2) return [];
      const ring = rinkRing(),
        rr = rng(hash(seed, RT.day * 11 + 5)),
        L = go.slice();
      L.push([gate[0], K.rink.y1], [gate[0], K.rink.y1], [gate[0], K.rink.y1]); // lacing up at the gate
      let i = ring.findIndex(c => c[0] === gate[0]);
      if (i < 0) i = 0;
      i = (i + (seed % 7)) % ring.length; // not everybody starts in the same cell
      const total = Math.floor(dur / n.rpace) - (back.length - 1) - 2;
      while (L.length < total) {
        L.push(ring[i].slice());
        i = (i + 1) % ring.length;
        if (rr() < 0.03) for (let k = 0; k < 3 + Math.floor(rr() * 5) && L.length < total; k++) L.push(ring[i].slice()); // a breather
      }
      // off the ice at the gate
      const g = [gate[0], K.rink.y1];
      const off = path(L[L.length - 1], g) || [L[L.length - 1], g];
      L.push(...off.slice(1), gate.slice(), ...back.slice(1));
      O.at = [go.length + 2, L.length - back.length - 1];
      return L;
    }, 'rink');
    return O;
  }
  // a walk round the park with the dog: out, two points in the park, and home
  function dogLoop(n, A, P, t0, mins) {
    const seed = n.seed;
    const a = P.cells[hash(seed, 2501) % P.cells.length],
      b = P.cells[hash(seed, 2502) % P.cells.length];
    const stops = [A, a, b, A];
    let cells = 0;
    for (let i = 1; i < stops.length; i++) cells += dist(stops[i - 1], stops[i]);
    const dur = Math.max(mins * 60, cells * 1.4 * n.rpace + 10);
    const O = mkOne(n, t0, dur, a, () => {
      let L = [A];
      for (let i = 1; i < stops.length; i++) {
        const q = path(stops[i - 1], stops[i]);
        if (!q || q.length < 2) return [];
        L = L.concat(q.slice(1));
      }
      // stops along the way: a sniff, a word with somebody, the dog's own business
      const extra = Math.floor(dur / n.rpace) - (L.length - 1);
      if (extra > 0) {
        const rr = rng(hash(seed, RT.day * 13 + 25)),
          at = [];
        for (let k = 0; k < 4; k++) at.push(3 + Math.floor(rr() * Math.max(1, L.length - 6)));
        const per = Math.floor(extra / at.length),
          M = [];
        for (let i = 0; i < L.length; i++) {
          M.push(L[i]);
          for (const j of at) if (j === i) for (let k = 0; k < per; k++) M.push(L[i].slice());
        }
        L = M;
      }
      O.park = P.name;
      return L;
    }, 'dog');
    return O;
  }

  // ------------------------------------------------------------------ the hospital: the lot, the door
  let HOSP = null;
  function hosp() {
    if (HOSP !== null) return HOSP;
    HOSP = false;
    const b = BLD.find(q => q.type === 'hospital' && /langlade hospital/i.test(q.name || '') && q.door);
    if (!b) return HOSP;
    // the cell in front of the main door (where the ride sets you down: RT's own door cell for this outline is out in
    // the lot, mapplus.js rideTo's note), and the lot on that side of the building
    const [fx, fy] = (typeof FDIR !== 'undefined' && FDIR[b.face || 'S']) || [0, 1];
    let door = null;
    for (let k = 1; k <= 4 && !door; k++) {
      const x = Math.floor(b.door[0]) + fx * k,
        y = Math.floor(b.door[1]) + fy * k;
      if (!solidM(x, y) && RT.cost(x, y)) door = [x, y];
    }
    if (!door) return HOSP;
    const lot = [];
    for (let dy = -25; dy <= 25; dy++)
      for (let dx = -25; dx <= 25; dx++) {
        const x = door[0] + dx,
          y = door[1] + dy;
        if ((fx && Math.sign(dx) !== fx) || (fy && Math.sign(dy) !== fy)) continue; // the door's side
        if (tAt(x, y) === TL.PARKING && RT.cost(x, y) === 3) lot.push([x, y]);
      }
    lot.sort((p, q) => dist(p, door) - dist(q, door));
    if (lot.length < 6) return HOSP;
    HOSP = { b, door, lot: lot.slice(2, 50) };
    return HOSP;
  }
  const hospKind = n => {
    const r = R19();
    return n.tw === 1 && r && r.shiftOf && role(n) === 'worker' && r.shiftOf(n) === 'hosp';
  };
  const worksDay = (n, day) => hash(n.seed, day) % 7 < 3; // r19-world-a's three days in seven
  const onNights = n => !!(hash(n.seed, 2519) % 100 < K.hospNights * 100);
  // in from the lot (the walk ends inside), or out to the lot (it ends at the car). Shift change is a few minutes by the
  // door as well as a walk: the one going in stops a moment outside (a word with whoever's coming out); the one coming
  // out stands a while first (the cold air, the phone, the people they worked with).
  function hospWalk(n, t0, inward, tag) {
    const Hh = hosp();
    if (!Hh) return null;
    const car = Hh.lot[hash(n.seed, 2520) % Hh.lot.length];
    const lg = { dayIn: [20, 60], nightIn: [40, 120], dayOut: [120, 360], nightOut: [60, 240] }[tag] || [30, 90];
    const linger = Math.round((lg[0] + (hash(n.seed, 2521) % (lg[1] - lg[0]))) / n.rpace); // steps
    const dur = (dist(car, Hh.door) * 1.3 + 6 + linger) * n.rpace;
    const seed = n.seed;
    const O = mkOne(n, t0, dur, inward ? Hh.door : car, () => {
      const P = inward ? path(car, Hh.door) : path(Hh.door, car);
      if (!P || P.length < 4) return P || [];
      // the cell to stand on: two or three cells out from the door, along the walk
      const k = inward ? P.length - 3 - (seed % 2) : 2 + (seed % 2);
      const L = P.slice(0, k + 1);
      for (let i = 0; i < linger; i++) L.push(P[k].slice());
      return L.concat(P.slice(k + 1));
    }, tag);
    O.car = car;
    return O;
  }

  // ------------------------------------------------------------------ one person's day: r19-world-a's, then added to
  const endOf = o => (o.end !== undefined ? o.end : o.T[o.T.length - 1] + o.est[o.est.length - 1]);
  const cross = (o, p, pad) => o.T[0] < endOf(p) + pad && endOf(o) > p.T[0] - pad;
  function plan(n) {
    const r19 = R19();
    const base = r19 && r19.getPlan ? r19.getPlan(n) : [];
    if (n.tw !== 1 || !snowy()) return base;
    const A = n._an !== undefined ? n._an : (RT.dests(n), n._an);
    if (!A) return base;
    const rl = role(n),
      r = rng(hash(n.seed * 2654435761, RT.day * 89 + 25)),
      school = schoolDay(),
      sun = RT.wd === 0,
      eve = isEve(),
      xday = isDay();
    let out = base.slice();
    const fix = [],
      want = [];
    // the hospital: shift change at seven (these win over anything they cross)
    if (hospKind(n) && hosp()) {
      const rr = rng(hash(n.seed, RT.day * 31 + 7));
      if (worksDay(n, RT.day)) {
        // the day shift: in by seven, out after seven
        fix.push(hospWalk(n, (6.55 + rr() * 0.37) * H, true, 'dayIn'));
        fix.push(hospWalk(n, (19.02 + rr() * 0.23) * H, false, 'dayOut'));
      } else if (onNights(n)) {
        // nights: out this morning if they worked last night, in again tonight if it's their night
        if (worksDay(n, RT.day - 1 + 3)) fix.push(hospWalk(n, (7.02 + rr() * 0.23) * H, false, 'nightOut'));
        if (worksDay(n, RT.day + 3)) fix.push(hospWalk(n, (18.55 + rr() * 0.37) * H, true, 'nightIn'));
      }
    }
    // the dog's loop round the park, at the same minute every day
    if (n.fl === 3 && !kidish(rl)) {
      const P = nearestPark(A, DOGPARKS, K.dogWalk);
      if (P && hash(n.seed, RT.day * 3 + 2503) % 100 < K.dogOdds * 100) {
        const slot = K.dogSlots[hash(n.seed, 2504) % K.dogSlots.length] + (hash(n.seed, 2505) % 4) * (5 / 60);
        const mins = K.dogMin[0] + (hash(n.seed, 2506) % 100) / 100 * (K.dogMin[1] - K.dogMin[0]);
        // the dog's walk is the day's fixed point: an errand or a stroll it crosses moves out of its way (not work,
        // not church, not school)
        const o = dogLoop(n, A, P, slot * H, mins);
        const hit = out.filter(q => cross(o, q, 300));
        if (hit.every(q => /^(errand|stroll|order|brunch|after|morning)$/.test(q.r19 || 'errand') && !q.r25)) {
          out = out.filter(q => !hit.includes(q));
          fix.push(o);
        }
      }
    }
    if (kidish(rl)) {
      const dark = darkFor(rl),
        lo = school ? 15.55 : sun ? 12.25 : eve ? 10 : xday ? 12.5 : 10.5,
        hi = eve ? 14.75 : dark;
      // brothers and sisters set off together: the hour is the house's, not the kid's
      const hh = rng(hash(n.home ? n.home.door[0] * 4096 + n.home.door[1] : n.seed, RT.day * 61 + 9));
      const hu = hh(),
        hv = hh(),
        lo2 = !school && !eve && hh() < 0.7 ? Math.max(lo, 12.25) : lo; // on a day off most go after lunch
      // the sled hill
      if (dist(A, K.hillFoot) <= K.hillWalk && r() < (school ? K.sledSchool : xday ? K.sledOff * 0.6 : K.sledOff)) {
        const mins = K.sledMin[0] + hv * (K.sledMin[1] - K.sledMin[0]);
        const t0 = lo2 + hu * Math.max(0.15, hi - lo2 - mins / 60 - 0.35);
        want.push(sled(n, A, t0 * H, mins));
      }
      // the rink (teens may stay into the evening under the lights)
      if (dist(A, RING_IN()) <= K.rinkWalk && r() < (school ? K.rinkSchool : xday ? K.rinkOff * 0.6 : K.rinkOff)) {
        const top = rl === 'teen' && !eve ? K.rinkTeenTill : hi;
        const mins = K.rinkMin[0] + hv * (K.rinkMin[1] - K.rinkMin[0]);
        const t0 = lo2 + hu * Math.max(0.15, top - lo2 - mins / 60 - 0.35);
        const o = skate(n, A, t0 * H, mins);
        if (o) o.late = rl === 'teen';
        want.push(o);
      }
      // the snow in the nearest park
      const P = nearestPark(A, PLAYPARKS, K.snowWalk);
      if (P && r() < (school ? K.snowSchool : sun || xday ? K.snowOff / 2 : K.snowOff)) {
        const mins = K.snowMin[0] + hv * (K.snowMin[1] - K.snowMin[0]);
        const t0 = lo + hu * Math.max(0.15, hi - lo - mins / 60 - 0.35);
        const o = patchTrip(n, A, P.cells, t0 * H, mins, 'snow', 3);
        o.park = P.name;
        want.push(o);
      }
    }
    // the fixed ones push out whatever they cross; the rest go only where the day is free
    const fixed = fix.filter(Boolean);
    if (fixed.length) out = out.filter(o => !fixed.some(f => cross(o, f, 300))).concat(fixed);
    for (const o of want) {
      if (!o) continue;
      // if something else of theirs is on at that hour, go after it instead (a kid goes to the hill after the errand)
      for (let k = 0; k < 4; k++) {
        const hit = out.find(p => cross(o, p, 300));
        if (!hit) break;
        const d = endOf(hit) + 600 - o.T[0];
        if (d <= 0) break;
        o.T[0] += d;
        o.end += d;
      }
      if (out.some(p => cross(o, p, 300))) continue;
      if (!o.late && endOf(o) > darkFor(rl) * H + 120) continue;
      out.push(o);
    }
    out.sort((a, c) => a.T[0] - c.T[0]);
    return out;
  }
  function getPlan(n) {
    if (n._r25d !== RT.day || !n._r25p) {
      n._r25d = RT.day;
      try {
        n._r25p = plan(n);
      } catch (e) {
        note(e);
        const r19 = R19();
        n._r25p = r19 && r19.getPlan ? r19.getPlan(n) : [];
      }
    }
    return n._r25p;
  }

  // ------------------------------------------------------------------ the park's own people (stayers), December hours
  // Only stayers whose spot is a park or a school ground near one of the places above; everyone else keeps
  // r19-world-a's window. Dog walkers, joggers and birdwatchers keep theirs too (the dog's minute is the dog's).
  let NEAR = null;
  function placeOf(n) {
    if (n._r25pl !== undefined) return n._r25pl;
    if (!NEAR) {
      NEAR = [];
      for (const name of DOGPARKS) {
        const at = placeXY(name);
        if (at) NEAR.push({ name, at, school: 0 });
      }
      for (const p of typeof PLACES !== 'undefined' ? PLACES : [])
        if (p[1] === 'school' && SCHOOLS.test(p[0])) NEAR.push({ name: p[0], at: [Math.round(p[2]), Math.round(p[3])], school: 1 });
    }
    let best = null;
    if (n.env & (TFE.PARK | TFE.SCHOOL))
      for (const q of NEAR) {
        const d = Math.abs(q.at[0] - n.hx) + Math.abs(q.at[1] - n.hy);
        if (d <= 26 && (!best || d < best.d)) best = { q, d };
      }
    return (n._r25pl = best ? best.q : null);
  }
  function stayWin(n) {
    const r19 = R19();
    const base = r19 && r19.stayWin ? r19.stayWin(n) : null;
    const pl = placeOf(n);
    if (!pl || !snowy()) return base;
    const age = tfLook(n).age,
      kid = age === 'kid' || age === 'teen',
      r = rng(hash(n.seed * 40503 + 11, RT.day * 131 + 25)),
      school = schoolDay(),
      sun = RT.wd === 0,
      eve = isEve(),
      xday = isDay();
    if (kid) {
      const dark = darkFor(age === 'teen' ? 'teen' : 'kid');
      let lo, hi, len, p;
      if (pl.school) {
        // the school ground: a little while after the bell; on a day off, a few on the playground
        if (school) {
          lo = 15.25;
          hi = 16.2;
          len = 0.25 + r() * 0.4;
          p = 0.5;
        } else {
          lo = sun ? 12.5 : 11;
          hi = dark;
          len = 0.5 + r();
          p = eve || xday ? K.stayKidYard / 2 : K.stayKidYard;
        }
      } else if (school) {
        lo = 15.45;
        hi = dark;
        len = 0.5 + r() * 0.6;
        p = K.stayKidSchool;
      } else if (eve) {
        lo = 10;
        hi = 14.75; // home for the afternoon: the house is getting ready
        len = 0.75 + r() * 0.75;
        p = 0.45;
      } else if (xday) {
        lo = 12.5;
        hi = 16;
        len = 0.75 + r();
        p = 0.5;
      } else {
        lo = sun ? 12 : 10.5;
        hi = dark;
        len = 1 + r() * 1.2;
        p = sun ? 0.5 : K.stayKidOff;
      }
      len = Math.min(len, Math.max(0.25, hi - lo));
      const a = lo + r() * Math.max(0.05, hi - lo - len);
      return r() < p ? [a * H, Math.min(hi, a + len) * H] : null;
    }
    switch (n.fl) {
      case 1: {
        // old-timers: the middle of the day, when the paths have had the sun on them
        const len = 0.5 + r() * 0.7,
          a = 10 + r() * (14.5 - len - 10);
        return !xday && r() < K.stayOld ? [a * H, (a + len) * H] : null;
      }
      case 9: {
        const len = 0.4 + r() * 0.5,
          a = 11 + r() * 3;
        return r() < K.stayCyc ? [a * H, (a + len) * H] : null;
      }
      default:
        return base;
    }
  }
  function getWin(n) {
    if (n._r25sd !== RT.day) {
      n._r25sd = RT.day;
      try {
        n._r25w = stayWin(n);
      } catch (e) {
        note(e);
        n._r25w = null;
      }
    }
    return n._r25w;
  }

  // ------------------------------------------------------------------ install over r19-world-a (it loads after this file)
  let installed = 0;
  function install() {
    if (installed) return;
    const r19 = R19();
    if (!r19 || !r19.on || !RT.ready) return;
    installed = 1;
    for (const n of TF) {
      if (n.tw === 1) {
        Object.defineProperty(n, '_pl', { get: () => getPlan(n), set: () => {}, configurable: true });
        const d0 = Object.getOwnPropertyDescriptor(n, '_pd');
        Object.defineProperty(n, '_pd', {
          get: () => RT.day,
          set: v => {
            if (d0 && d0.set) d0.set(v);
            if (v !== RT.day) n._r25d = -1;
          },
          configurable: true,
        });
      } else if (!n.tw) {
        const d0 = Object.getOwnPropertyDescriptor(n, '_sd');
        Object.defineProperty(n, '_sd', {
          get: () => RT.day,
          set: v => {
            if (d0 && d0.set) d0.set(v);
            if (v !== RT.day) n._r25sd = -1;
          },
          configurable: true,
        });
        Object.defineProperty(n, '_sw', { get: () => getWin(n), set: () => {}, configurable: true });
      }
    }
    D.on = 1;
  }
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
      if (installed) {
        freshNear();
        farStart();
      }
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
  // RT never pops a walker up in plain sight unless the view is fresh. A nurse stepping out of the hospital door, a kid
  // setting off from the house: near the camera, in the seconds a walk begins, every scan counts as fresh.
  let lastFresh = 0;
  function freshNear() {
    if (typeof camX === 'undefined' || typeof G === 'undefined' || !G || G.inside) return;
    const now = performance.now();
    if (now - lastFresh < 900) return;
    lastFresh = now;
    const cx = camX + SW / T / 2,
      cy = camY + SH / T / 2,
      s = RT.sec;
    let hit = false;
    for (const n of TF) {
      if (hit) break;
      if (n.tw !== 1 || n.rw || n._r25d !== RT.day || !n._r25p) continue;
      for (const o of n._r25p)
        if (o.r25 && s >= o.T[0] && s < o.T[0] + 3.5) {
          const a = o.car && /In$/.test(o.r25) ? o.car : o.r25 === 'dayOut' || o.r25 === 'nightOut' ? hosp().door : n._an;
          if (a && dist(a, [cx, cy]) < 22) hit = true;
        }
    }
    if (hit) RT.fresh = now;
  }
  // RT looks for walkers only among the townies who live within about 110 cells of the camera (tfroutine.js scan). This
  // draft's walks can be farther from home than that: a nurse's walk from the hospital lot (they live all over town),
  // a kid's to the hill or the rink from 150 cells off. So those are started here, the way RT starts its own: on the
  // cell the clock says, never popping up mid-screen unless the view has just opened or the walk is just beginning.
  let CAND = null,
    candDay = -1,
    lastFar = 0,
    lastCam = null,
    camJump = 0;
  function farStart() {
    if (typeof camX === 'undefined' || !G || G.inside || typeof mode === 'undefined' || mode !== 'walk') return;
    const now = performance.now();
    if (!lastCam || Math.abs(camX - lastCam[0]) + Math.abs(camY - lastCam[1]) > 6) camJump = now;
    lastCam = [camX, camY];
    if (now - lastFar < 400) return;
    lastFar = now;
    if (candDay !== RT.day) {
      candDay = RT.day;
      CAND = [];
      for (const n of TF) if (n.tw === 1 && getPlan(n).some(o => o.r25)) CAND.push(n);
    }
    const fresh = now - camJump < 1500,
      cx = camX + SW / T / 2,
      cy = camY + SH / T / 2,
      NB = 18;
    for (const n of CAND) {
      if (n.rw) continue;
      // RT's own scan reaches this one: leave it to RT
      if (Math.abs(n.hx - cx) < 100 && Math.abs(n.hy - cy) < 100) continue;
      const w = RT.walkNow(n);
      if (!w || !w.o.r25 || w.o.skip[w.leg]) continue;
      const L = w.o.legs[w.leg];
      if (!L || !L.length) continue;
      const i = Math.max(0, Math.min(L.length - 1, Math.floor(w.k))),
        [x, y] = L[i];
      if (x < camX - NB || x > camX + SW / T + NB || y < camY - NB || y > camY + SH / T + NB) continue;
      const seen = x > camX - 1.5 && x < camX + SW / T + 1.5 && y > camY - 1.5 && y < camY + SH / T + 2.5;
      if (seen && !fresh && i > 0) {
        w.o.skip[w.leg] = 1;
        continue;
      }
      if (G.x === x && G.y === y) continue;
      if (typeof tfAt === 'function' && tfAt(x, y)) continue;
      n.rw = 1;
      n.rt = w.o;
      n.rl = w.leg;
      n.ri = i;
      n.x = x;
      n.y = y;
      n.t = 0;
      n.mx = n.my = 0;
      n.talking = false;
      RT.act.push(n);
    }
  }
  // the unwrapped tfIn of the moment this file loads (townfolk.js's and tfroutine.js's), for looking without RT.skip games
  const tfIn0 = (...a) => {
    const s = RT.skip;
    RT.skip = 1;
    try {
      return tfIn(...a);
    } finally {
      RT.skip = s;
    }
  };

  // ------------------------------------------------------------------ Antigo Lake: the ice, the holes, the tip-ups
  // Who is out on the ice, and when (the round 11 World draft's sources: anglers through the ice on Antigo Lake, tip-ups and
  // jigging; the DNR: don't travel on ice at night). They are drawn on the ice with the game's own townsfolk sheets and
  // can't be walked up to (the ice isn't the player's here); A from the shore tells you who's there.
  let ICE = null;
  function iceSpots() {
    if (ICE !== null) return ICE;
    ICE = false;
    const at = [1018, 889]; // the Antigo Lake ride's shore (mapplus.js rideTo, the nearest shore to the lake's point)
    const L = [];
    // in view from the shore where the ride sets you down: out on the ice to the right and below (the lake's side)
    for (let dy = -3; dy <= 6; dy++)
      for (let dx = 1; dx <= 8; dx++) {
        const x = at[0] + dx,
          y = at[1] + dy,
          d = Math.abs(dx) + Math.abs(dy);
        if (d < 3) continue;
        let ok = true;
        for (let k = -2; k <= 2 && ok; k++) for (let j = -1; j <= 2 && ok; j++) if (tAt(x + k, y + j) !== TL.WATER) ok = false;
        if (ok) L.push([x, y, d]);
      }
    if (L.length < 3) return ICE;
    L.sort((p, q) => hash(p[0], p[1]) - hash(q[0], q[1]));
    const pick = [];
    for (const c of L) if (pick.every(p => Math.abs(p[0] - c[0]) >= 3 || Math.abs(p[1] - c[1]) >= 3)) pick.push(c);
    ICE = { shore: at, spots: pick.slice(0, 3) };
    return ICE;
  }
  // today's people on the ice: [spot, from, to, look]
  function iceToday() {
    if (!snowy() || !K.iceOn.includes(md()[0]) || !iceSpots()) return [];
    const S = iceSpots().spots,
      sat = RT.wd === 6,
      sun = RT.wd === 0,
      off = sat || sun || breakDay(),
      out = [];
    const add = (i, a, b, who) => S[i] && out.push({ i, at: S[i], a, b, who });
    if (isDay()) add(1, 13, 15.5, 'dad'); // Christmas afternoon: an hour out of the house
    else if (isEve()) add(0, 8, 11.5, 'old');
    else if (off) {
      add(0, 8, 12.5, 'old');
      add(1, sun ? 12.5 : 9.25, 15.75, 'dad');
      if (!sun) add(2, 12.75, 15.75, 'kid'); // the dad's kid, out to the third hole after lunch
    } else if (hash(RT.day, 2530) % 3) add(0, 8, 11, 'old'); // most weekday mornings
    return out;
  }
  const FAKE = {};
  function fake(who, i) {
    const k = who + i;
    if (!FAKE[k])
      FAKE[k] = {
        id: 'r25ice' + k,
        seed: { old: 9101, dad: 9203, kid: 9307 }[who] || 9401,
        fl: who === 'kid' ? 0 : 4,
        spr: who === 'kid' ? 'Kid' : 'Ice Fisher',
        env: TFE.WATER,
        x: 0,
        y: 0,
        hx: 0,
        hy: 0,
        mx: 0,
        my: 0,
        t: 0,
        flip: i % 2,
        r25ice: who,
      };
    return FAKE[k];
  }
  const onIce = () => {
    const h = hr();
    return iceToday().filter(p => h >= p.a && h < p.b && h >= K.sunUp && h < K.sunDown + 0.25);
  };
  extend('tfProps', function (next) {
    const out = next();
    try {
      if (!installed || typeof G === 'undefined' || !G || G.inside) return out;
      for (const p of onIce()) {
        const n = fake(p.who, p.i);
        n.x = n.hx = p.at[0] + 1;
        n.y = n.hy = p.at[1];
        const x = n.x + 0.5,
          y = n.y + 1;
        if (x > camX - 1 && x < camX + SW / T + 1 && y > camY - 0.5 && y < camY + SH / T + 2) out.push({ k: 'tf', n, x, y });
      }
    } catch (e) {
      note(e);
    }
    return out;
  });
  function px(c, x, y, w, h) {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  }
  // a hole (dark, ringed with slush), a tip-up beside it (orange flag up when there's a bite), a bucket
  function drawHole(X, Y, fresh) {
    px(INK, X - 4, Y - 2, 9, 5);
    px(fresh ? '#1e2a36' : '#8a96a2', X - 3, Y - 1, 7, 3);
    px('#e8eef2', X - 4, Y - 3, 9, 1);
  }
  function drawTipUp(X, Y, up) {
    px(INK, X - 4, Y, 9, 2); // the cross piece on the ice
    px('#9a6a40', X - 3, Y, 7, 1);
    px(INK, X, Y - (up ? 12 : 5), 1, up ? 12 : 5); // the spring and the staff
    if (up) {
      px(INK, X + 1, Y - 13, 6, 5);
      px('#e8862a', X + 1, Y - 12, 5, 3);
    } else {
      px(INK, X - 1, Y - 3, 5, 3);
      px('#e8862a', X, Y - 2, 3, 1);
    }
  }
  function drawBucket(X, Y) {
    px(INK, X - 3, Y - 7, 7, 8);
    px('#e8e4d8', X - 2, Y - 6, 5, 6);
    px('#c8c0b0', X - 2, Y - 2, 5, 2);
  }
  function drawIce() {
    const I = iceSpots();
    if (!I || !snowy() || !K.iceOn.includes(md()[0])) return;
    const today = iceToday(),
      h = hr(),
      on = onIce(),
      s = Math.floor(RT.sec / 40);
    // holes stay all day once they've been drilled: skinned over (grey) after the angler's gone
    for (const p of today) {
      if (h < p.a) continue;
      const here = on.includes(p);
      const X = Math.round((p.at[0] + 0.5 - camX) * T),
        Y = Math.round((p.at[1] + 0.7 - camY) * T);
      if (X < -60 || X > SW + 60 || Y < -60 || Y > SH + 60) continue;
      drawHole(X, Y, here);
      drawHole(X - 40, Y + 22, here);
      if (here) {
        drawTipUp(X - 40 + 10, Y + 22, hash(s, p.i * 7 + 1) % 11 === 0);
        drawBucket(X + 46, Y + 6);
      }
    }
  }

  // ------------------------------------------------------------------ Peaceful Valley's rink, and the snowmen
  // The rink: a flat sheet of ice inside a low snowbank (the round 4 World draft's big rink, on the same cells). 1994 rules: flat
  // fills, 1 px ink. Lit for evening skating (two poles), dusk to 9 pm (a stand-in for the posted hours, unverified).
  function drawRink() {
    const R = K.rink;
    const X0 = Math.round((R.x0 - camX) * T),
      Y0 = Math.round((R.y0 - camY) * T),
      W = (R.x1 - R.x0 + 1) * T,
      Hh = (R.y1 - R.y0 + 1) * T;
    if (X0 > SW + 20 || Y0 > SH + 20 || X0 + W < -20 || Y0 + Hh < -40) return;
    px(INK, X0 - 1, Y0 - 1, W + 2, Hh + 2);
    px('#fbfcfd', X0, Y0, W, Hh); // the bank of shovelled snow
    px('#dfe6ee', X0, Y0 + Hh - 4, W, 4); // its shaded foot
    px(INK, X0 + 6, Y0 + 6, W - 12, Hh - 12);
    px('#9fc0dc', X0 + 7, Y0 + 7, W - 14, Hh - 14); // the ice
    px('#b9d3e8', X0 + 7, Y0 + 7, W - 14, 6); // light off the far side
    px('#86aacb', X0 + 7, Y0 + Hh - 13, W - 14, 6); // shade under the near bank
    // skating worn into it: the ring the laps make, a shade lighter, and a few scrapes
    px('#b4cfe4', X0 + 26, Y0 + 26, W - 52, 2);
    px('#b4cfe4', X0 + 26, Y0 + Hh - 28, W - 52, 2);
    px('#b4cfe4', X0 + 26, Y0 + 26, 2, Hh - 52);
    px('#b4cfe4', X0 + W - 28, Y0 + 26, 2, Hh - 52);
    for (let k = 0; k < 7; k++) px('#cfe0ee', X0 + 40 + ((k * 53) % (W - 90)), Y0 + 40 + ((k * 31) % (Hh - 90)), 9 + (k % 3) * 4, 1);
    // the gate in the bank, by the path
    const gx = Math.round((RING_IN()[0] - camX) * T);
    px('#9fc0dc', gx, Y0 + Hh - 7, T, 7);
    px(INK, gx - 1, Y0 + Hh - 6, 1, 6);
    px(INK, gx + T, Y0 + Hh - 6, 1, 6);
    // the two light poles, lit after dusk until nine
    const h = hr(),
      lit = h >= K.sunDown && h < 21;
    for (const [cx, cy] of [[R.x0 - 0.4, R.y0 - 0.2], [R.x1 + 1.4, R.y1 + 0.6]]) {
      const X = Math.round((cx - camX) * T),
        Y = Math.round((cy - camY) * T);
      px(INK, X - 1, Y - 46, 3, 47);
      px('#6a6e76', X, Y - 45, 1, 45);
      px(INK, X - 4, Y - 50, 9, 5);
      px(lit ? '#fff4c0' : '#9a9ca2', X - 3, Y - 49, 7, 3);
      if (lit) {
        ctx.fillStyle = 'rgba(255,244,192,.10)';
        ctx.beginPath();
        ctx.ellipse(X, Y + 20, 90, 60, 0, 0, 6.29);
        ctx.fill();
      }
    }
  }
  // a snowman in a park, built on a Saturday or a break day and left standing for the week after
  function snowmanIn(p) {
    if (!snowy() || p.name === 'Remington Lake' || p.name === 'Northern Natural Area' || p.name === 'Railway Activity Park' || p.name === 'Peaceful Valley Park') return null;
    for (let back = 0; back <= 6; back++) {
      const day = RT.day - back,
        wd = (((day + 4) % 7) + 7) % 7,
        dt = new Date(day * 86400000),
        m = dt.getUTCMonth() + 1,
        d = dt.getUTCDate();
      if (!(m === 12 || m <= 2)) continue;
      const off = wd === 6 || (m === 12 && d >= 23) || (m === 1 && d <= 1);
      if (!off || hash(p.i * 977 + 3, day) % 3) continue;
      if (back === 0 && hr() < 13) continue; // being built this afternoon
      const c = p.cells[hash(p.i, 2540) % p.cells.length];
      return { x: c[0], y: c[1], day, age: back };
    }
    return null;
  }
  function drawSnowman(c) {
    const X = Math.round((c.x + 0.5 - camX) * T),
      Y = Math.round((c.y + 0.9 - camY) * T);
    if (X < -30 || X > SW + 30 || Y < -40 || Y > SH + 40) return;
    const lean = c.age >= 4 ? 1 : 0; // after a few days the sun has had a go at it
    ctx.fillStyle = 'rgba(0,0,0,.2)';
    ctx.beginPath();
    ctx.ellipse(X, Y, 9, 3, 0, 0, 6.29);
    ctx.fill();
    const ball = (cx, cy, r) => {
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(cx, cy, r + 1, 0, 6.29);
      ctx.fill();
      ctx.fillStyle = '#f4f6f8';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, 6.29);
      ctx.fill();
      ctx.fillStyle = '#d8e0e8';
      ctx.fillRect(Math.round(cx - r + 2), Math.round(cy + r / 3), Math.round(r * 2 - 4), Math.max(1, Math.round(r / 3)));
    };
    ball(X, Y - 7, 8);
    ball(X + lean, Y - 19, 6);
    ball(X + lean * 2, Y - 28, 4);
    px(INK, X + lean * 2 - 2, Y - 30, 1, 1); // eyes (stones)
    px(INK, X + lean * 2 + 1, Y - 30, 1, 1);
    px('#e8862a', X + lean * 2, Y - 28, 3, 1); // a carrot
    px('#b8322a', X + lean - 5, Y - 24, 11, 2); // a scarf somebody gave it
    px('#b8322a', X + lean + 3, Y - 23, 2, 5);
    px('#6a4a30', X + lean - 13, Y - 22, 7, 1); // stick arms
    px('#6a4a30', X + lean + 7, Y - 21, 7, 1);
  }
  if (typeof drawStreets === 'function')
    extend('drawStreets', function (next) {
      next();
      if (!installed || typeof mode === 'undefined' || mode !== 'walk' || !G || G.inside) return;
      try {
        if (snowy()) {
          drawRink();
          for (const name in parks()) {
            const c = snowmanIn(parks()[name]);
            if (c) drawSnowman(c);
          }
        }
        drawIce();
      } catch (e) {
        note(e);
      }
    });
  // the rink's ice is a skating floor, not the lawn: nobody from RT's paths cuts across it except the skaters (their
  // own legs are made here); the player can walk on it, as on any rink
  // (no change to RT.cost: the skaters' legs never ask it)

  // ------------------------------------------------------------------ drawn with the people: the sled, a skater's blades
  // (drawSled is r23-world-b's: a red plastic sled, ink outline, red body, a lighter lip at the front, a rope)
  function drawSled(x, y, riding, left) {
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
    return o && o.r25 ? o : null;
  }
  const inRink = (x, y) => x >= K.rink.x0 && x <= K.rink.x1 && y >= K.rink.y0 && y <= K.rink.y1;
  extend('drawTf', function (next, p) {
    let o = null;
    try {
      o = p && p.n && stateOf(p.n);
    } catch (e) {
      note(e);
    }
    const n = p && p.n;
    // a kid the game already puts at the sled hill has a sled beside them (Railway Activity Park, in the snow)
    if (!o && n && !n.tw && !n.rw && snowy())
      try {
        const pl = placeOf(n);
        if (pl && pl.name === 'Railway Activity Park' && tfLook(n).age === 'kid') {
          const r = next(p);
          drawSled(Math.round(p.x * T) + (n.seed % 2 ? 12 : -12), Math.round(p.y * T) - 1, true, !!(n.seed % 2));
          return r;
        }
      } catch (e) {
        note(e);
      }
    if (!o) return next(p);
    // a dog walker's dog comes on the dog's loop and nowhere else of this draft's
    if (n.fl === 3 && o.r25 !== 'dog') {
      tfLook(n);
      n.fl = 9;
      try {
        return drawMine(next, p, o);
      } finally {
        n.fl = 3;
      }
    }
    return drawMine(next, p, o);
  });
  function drawMine(next, p, o) {
    const n = p.n,
      x = Math.round(p.x * T),
      y = Math.round(p.y * T) - 1;
    try {
      if (o.r25 === 'sled') {
        const riding = !!(o.ride && o.ride.has(n.ri));
        const left = n.mx > 0 || (!n.mx && !!n.flip);
        if (riding) {
          drawSled(x, y + 1, true, left);
        } else {
          const bx = n.mx > 0 ? x + 11 : n.mx < 0 ? x - 11 : n.my !== 0 ? x : left ? x + 11 : x - 11,
            by = n.my > 0 ? y + 6 : n.my < 0 ? y - 9 : y;
          if (by < y) drawSled(bx, by, false, bx < x);
          const r = next(p);
          if (by >= y) drawSled(bx, by, false, bx < x);
          return r;
        }
      }
    } catch (e) {
      note(e);
    }
    const r = next(p);
    try {
      if (o.r25 === 'rink' && inRink(n.x, n.y)) {
        // blades: two short grey lines under the boots
        px(INK, x - 5, y, 4, 1);
        px(INK, x + 1, y, 4, 1);
        px('#c8ccd4', x - 5, y + 1, 4, 1);
        px('#c8ccd4', x + 1, y + 1, 4, 1);
      } else if (/^(dayIn|nightIn)$/.test(o.r25)) {
        // a lunch bag (the night shift's is bigger)
        const side = n.mx > 0 || (!n.mx && !!n.flip) ? -7 : 5,
          by = y - 9;
        px(INK, x + side - 1, by - 1, 5, 6);
        px(o.r25 === 'nightIn' ? '#3a5a8a' : '#6a7a4a', x + side, by, 3, 4);
      }
    } catch (e) {
      note(e);
    }
    return r;
  }

  // ------------------------------------------------------------------ what they say (one line, kids talk like kids)
  // Every line here is a stand-in.
  function momentFor(n) {
    const o = stateOf(n);
    const rl = role(n),
      kid = rl === 'kid',
      teen = rl === 'teen',
      h = hr(),
      v = n.seed % 3;
    if (!o) return stayerLine(n);
    const out = n.ri !== undefined && o.at ? n.ri < o.at[0] : false,
      home = n.ri !== undefined && o.at ? n.ri > o.at[1] : false;
    switch (o.r25) {
      case 'sled':
        if (out) return kid ? 'My mom said go now, while it\'s light. She timed it. She has a timer.' : 'I\'m walking him over. I\'m not sledding. Okay, I\'m sledding.'; // (Stand-in.)
        if (home) return kid ? 'My mittens are frozen into claws. Look. Claws.' : 'He went down on his stomach. Head first. I didn\'t see anything.'; // (Stand-in.)
        return kid
          ? v === 0
            ? 'You walk up the side with the railing. The middle is all ice now. That\'s the fast part.' // (Stand-in.)
            : v === 1
              ? 'My big brother pulls my sled up for me if I go first. He says it\'s for his legs. It\'s not.' // (Stand-in.)
              : 'One more. That\'s what I said last time too.' // (Stand-in.)
          : 'The lights come on at dark. Doesn\'t matter. I\'m supposed to be home before them.'; // (Stand-in.)
      case 'rink':
        if (out) return kid ? 'I can skate backwards. Sort of. Mostly I can fall backwards.' : 'Skates are in the bag. Laced together so I don\'t lose one. Again.'; // (Stand-in.)
        if (home) return kid ? 'My feet don\'t feel like feet. That\'s how you know you skated good.' : 'We closed down the rink. Me and two other guys and the lights.'; // (Stand-in.)
        return kid
          ? v === 0
            ? 'You go this way round. Everybody does. Nobody told me, I just know.' // (Stand-in.)
            : v === 1
              ? 'I hold onto the snow when I stop. The snow is my brakes.' // (Stand-in.)
              : 'My grandpa skated on the lake when it was a big rink. He says. I believe him a little.' // (Stand-in.)
          : v === 0
            ? 'I tie my little brother\'s skates first. Then mine. Then his again, because he wiggles.' // (Stand-in.)
            : 'Over break somebody always brings a net and there\'s a game. You just show up and you\'re on a team.'; // (Stand-in.)
      case 'snow':
        if (out) return kid ? 'We\'re going to the park. Not to do anything. Just to be in it.' : 'Taking my sister to the park so she stops asking.'; // (Stand-in.)
        if (home) return kid ? 'I have snow in my sleeve. All the way up. It\'s still there.' : 'She wanted to stay. They always want to stay. It\'s getting dark.'; // (Stand-in.)
        return kid
          ? v === 0
            ? 'We\'re making a snowman for the lady across the street. She can see it from her window.' // (Stand-in.)
            : v === 1
              ? 'This is our fort. That\'s the door. You can\'t come in, but you can look at the door.' // (Stand-in.)
              : 'If you lie down here you can see the sky go pink. Right now. Look.' // (Stand-in.)
          : 'I\'m in charge of her. That means I\'m also in charge of the snow down her back.'; // (Stand-in.)
      case 'dog': {
        const at = clock(o.T[0] / H);
        if (rl === 'retiree')
          return v === 0
            ? at + ', every day. Same loop. He\'d sit at the door if I was late. I\'m not late.' // (Stand-in.)
            : 'She\'s thirteen. Her legs give out by the shelter now, so that\'s where we turn round. It used to be the far end.'; // (Stand-in.)
        return v === 0
          ? 'Twice round before work, once after. In the dark, mostly, this time of year. He doesn\'t mind the dark.' // (Stand-in.)
          : isDay()
            ? 'Christmas or not, it\'s ' + at + '. Somebody has to tell him it\'s a holiday. Not me.' // (Stand-in.)
            : 'He knows the park\'s at the end of it. He pulls the whole first block.'; // (Stand-in.)
      }
      case 'dayIn':
        return v === 0
          ? 'Night shift leaves me the list. I bring them coffee. Nobody ever agreed to that. It\'s just how it goes.' // (Stand-in.)
          : 'Ten to seven. I like to be up there before report. You don\'t want to walk in on somebody else\'s hard night.'; // (Stand-in.)
      case 'dayOut':
        return v === 0
          ? 'The man in nine wanted his blinds left open so he can see the lake. I told the night nurse twice. I\'ll tell her again tomorrow.' // (Stand-in.)
          : 'Twelve hours. I sit in the car a minute before I start it. That minute\'s mine.'; // (Stand-in.)
      case 'nightIn':
        return isEve()
          ? 'Somebody\'s always on, Christmas Eve. This year it\'s me. I brought the good cookies, so nobody can be mad.' // (Stand-in.)
          : v === 0
            ? 'Nights. My kids think I go to the hospital to sleep there. I let them.' // (Stand-in.)
            : 'The day nurses leave the lights low by seven so the ones who can sleep, sleep. That\'s the first kind thing. Then it\'s my turn.'; // (Stand-in.)
      case 'nightOut':
        return 'Home, sleep, then the school pickup. I set two alarms. The second one\'s for the first one.'; // (Stand-in.)
    }
    return null;
  }
  // the park's own people: one line each, by who they are and what the hour is
  function stayerLine(n) {
    if (n.tw || n.rw) return null;
    const pl = placeOf(n);
    if (!pl || !snowy()) return null;
    const age = tfLook(n).age,
      v = n.seed % 3,
      school = schoolDay();
    if (age === 'kid' || age === 'teen') {
      if (pl.school)
        return school
          ? 'The doors lock after the buses go. So we play out here till somebody\'s mom honks.' // (Stand-in.)
          : 'There\'s no school but the playground\'s still here. It doesn\'t know about break.'; // (Stand-in.)
      if (pl.name === 'Railway Activity Park')
        return v === 0 ? 'Every time I go down I count. I got to nine before I fell off.' : 'The hill\'s best right after the plows go by on First. I don\'t know why. It just is.'; // (Stand-in.)
      if (pl.name === 'Peaceful Valley Park') return 'The ice is free. My dad says that like it\'s the best part. It\'s not the best part. Skating\'s the best part.'; // (Stand-in.)
      return school
        ? v === 0
          ? 'I have till the streetlights. They come on super early now. Like, before supper.' // (Stand-in.)
          : v === 1
            ? 'We get off the bus and come straight here. My backpack\'s in the snow. It\'s fine.' // (Stand-in.)
            : 'I\'m waiting for my friend. She has to do her homework first. I already did mine. Some of it.' // (Stand-in.)
        : isDay()
          ? 'I got new boots. I\'m testing them. So far they\'re good at snow.' // (Stand-in.)
          : v === 0
            ? 'No school till next year. That\'s a joke. It\'s like a week and a half.' // (Stand-in.)
            : 'We\'re out here all day. My mom says it\'s good for us. I think it\'s good for her.'; // (Stand-in.)
    }
    if (n.fl === 1)
      return v === 0
        ? 'I come out when the paths have had the sun on them. Noon, about. I\'m not in a hurry to fall.' // (Stand-in.)
        : 'My wife and I walked this every day. I still do. I tell her how it looks.'; // (Stand-in.)
    if (n.fl === 9) return 'Yes, in December. Fat tires, and the park paths are packed better than the roads. I\'m not the only one. I\'m close, though.'; // (Stand-in.)
    return null;
  }
  let PEND = null,
    PENDN = null,
    PENDR = false;
  extend('tfTalk', function (next, n) {
    let m = null;
    try {
      m = n && installed && !n.r25ice ? momentFor(n) : null;
    } catch (e) {
      note(e);
    }
    PEND = m;
    let stayer = false;
    try {
      stayer = !!(m && n && !n.rw && !n.tw && !stateOf(n)); // a park's own person, in the snow, in their park (stayerLine)
    } catch (e) {
      note(e);
    }
    // a walker's line replaces the spot's (they're not from round here); so does a stayer's in the snow season: the
    // public role hello ("You're on 2nd Avenue") doesn't fit a kid on the sled hill (judges, rounds 23 and 25)
    PENDR = !!(m && n && (n.rw || stayer));
    try {
      const o = n && stateOf(n),
        a = m ? tfLook(n).age : '';
      PENDN = o && /^(day|night)/.test(o.r25) ? 'Nurse' : a === 'kid' ? 'Kid' : a === 'teen' ? 'Teen' : o && o.r25 === 'dog' ? 'Dog Walker' : stayer ? (n.fl === 9 ? 'Cyclist' : 'Neighbor') : null;
    } catch (e) {
      PENDN = null;
    }
    const outside = m && n && n.rw && typeof tfInPark === 'function',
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
      const m = PEND,
        who = PENDN || lines[0][0];
      PEND = null;
      lines = PENDR ? [[who, m]] : [lines[0], [lines[0][0], m]];
    }
    return next(lines, then);
  });

  // ------------------------------------------------------------------ the schools: locked after hours and on the break
  // Open on a school day from 7:15 am (staff in by about 7:30: town-day-data.md, a norm) to 4:30 pm (unverified); locked
  // on Saturdays, Sundays, the winter break (r19-world-a's calendar: Dec 23 to Jan 1, a norm) and at night.
  const schoolOpen = () => schoolDay() && hr() >= 7.25 && hr() < 16.5;
  function schoolAt(x, y) {
    let b = null;
    try {
      const d = typeof roomDoorAt === 'function' ? roomDoorAt(x, y) : null;
      b = d && d.b;
    } catch (e) {
      note(e);
    }
    if (!b)
      for (const q of BLD)
        if (q.type === 'school' && q.door && Math.abs(q.door[0] - x) <= 1.5 && Math.abs(q.door[1] - y) <= 1.5) {
          b = q;
          break;
        }
    return b && b.type === 'school' && SCHOOLS.test(b.name || '') ? b : null;
  }
  function lockedLines(b) {
    const h = hr(),
      nm = (b.name || 'The school').replace(/\bSchool\b/, 'School'),
      sat = RT.wd === 6,
      sun = RT.wd === 0,
      brk = breakDay() || isEve() || isDay(),
      dark = h >= K.sunDown || h < K.sunUp;
    const L = [['', nm + '. The doors are locked.']]; // (Stand-in.)
    if (brk)
      L.push([
        '',
        dark
          ? 'Locked for the break. Through the glass, the hall is dark except the red exit sign, and one paper snowflake on the office window, cut too many times.' // (Stand-in.)
          : 'Locked for the break. Through the glass, the chairs are up on the desks in the first classroom, and somebody\'s mitten is on the lost-and-found table by itself.', // (Stand-in.)
      ]);
    else if (sat || sun)
      L.push(['', 'Through the glass: the hall\'s lit at half, the floor shines, and a mop bucket is parked by the office. Somebody was here this morning and left it ready for Monday.']); // (Stand-in.)
    else if (h < 7.25) L.push(['', 'Not open yet. One light on in the office. Somebody\'s here before anybody.']); // (Stand-in.)
    else L.push(['', dark ? 'Everybody\'s gone home. The hall lights are on a timer; they\'re down to every other one.' : 'The buses have gone. Through the glass, a cart of chairs, and the long hall to the gym, empty.']); // (Stand-in.)
    return L;
  }
  extend('doorEnter', function (next, x, y) {
    const go = next(x, y);
    if (!go || typeof go !== 'function' || !installed) return go;
    try {
      const b = schoolAt(x, y);
      if (b && !schoolOpen()) return driftAt(b) ? () => driftDoor() : () => say(lockedLines(b));
    } catch (e) {
      note(e);
    }
    return go;
  });

  // ------------------------------------------------------------------ a drift at North Elementary (Daimon's small door)
  // Folded in from the other World draft of round 25 (r25-world-a's driftOn/setDoor): on a break night, not Christmas Eve
  // or Christmas Day, every window of North Elementary is lit the same gold and breathes slowly, all at once (no real
  // building does that), with nobody inside. At the door "Leave it" comes first; reading the paper taped to the glass
  // (the posted break dates) puts it out, one classroom at a time, for the rest of that night. Nothing is saved.
  const NORTH_AT = [861, 768];
  let outDay = -1,
    outAt = 0;
  const isNorth = b => !!(b && /^North Elementary/i.test(b.name || ''));
  function driftOn() {
    const h = hr();
    return installed && outDay !== RT.day && snowy() && breakDay() && !isEve() && !isDay() && h >= 16.5 && h < 22 && (h >= K.sunDown || h < K.sunUp);
  }
  const driftAt = b => isNorth(b) && driftOn();
  function driftDoor() {
    say([['', 'North Elementary. Locked. Every window is lit, the same gold all the way down the hall, and nobody is inside.']], () => // (Stand-in.)
      ask("There's a paper taped to the glass.", [ // (Stand-in.)
        { t: 'Leave it', f: () => {} },
        {
          t: 'Read the paper',
          f: () => {
            outDay = RT.day;
            outAt = typeof frame === 'number' ? frame : 0;
            say([
              ['', 'WINTER BREAK. NO SCHOOL DEC 23 TO JAN 1. OFFICE CLOSED.'], // (Stand-in: the district's own calendar decides the dates.)
              ['', 'The windows go dark, one classroom at a time, down the hall. Just the night light by the office.'], // (Stand-in.)
            ]);
          },
        },
      ])
    );
  }
  let NBLD = null;
  const northBlds = () => NBLD || (NBLD = (typeof BLD !== 'undefined' ? BLD : []).filter(isNorth));
  function northOfRect(X, Y) {
    for (const b of northBlds()) if (X >= b.pxMin * T - 2 && X <= b.pxMax * T + 2 && Y >= b.pyMin * T - 140 && Y <= b.pyMax * T + 4) return b;
    return null;
  }
  if (typeof drawNight === 'function')
    extend('drawNight', function (next) {
      let mine = [],
        sc = 1;
      const gold = driftOn(),
        out = outDay === RT.day;
      try {
        if ((gold || out) && mode === 'walk' && typeof SKY !== 'undefined' && SKY.d > 0.15 && G && dist([G.x, G.y], NORTH_AT) < 60) {
          sc = ctx.canvas.width / SW;
          const rest = [];
          for (const r of SKY.lit) {
            const X = r[0] / sc + camX * T + r[2] / sc / 2,
              Y = r[1] / sc + camY * T + r[3] / sc / 2;
            const b = northOfRect(X, Y);
            if (b) mine.push([r, b, X]);
            else rest.push(r);
          }
          SKY.lit.length = 0;
          SKY.lit.push(...rest);
        }
      } catch (e) {
        note(e);
        mine = [];
      }
      const d = typeof SKY !== 'undefined' ? SKY.d : 0;
      next();
      try {
        if (!mine.length) return;
        mine.sort((p, q) => p[2] - q[2]);
        const since = typeof frame === 'number' ? frame - outAt : 999;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(sc, sc);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(1, (d - 0.15) / 0.4);
        const breathe = 'rgba(255,206,96,' + (0.72 + 0.26 * (0.5 + 0.5 * Math.sin((typeof frame === 'number' ? frame : 0) / 50))).toFixed(2) + ')';
        mine.forEach(([r], i) => {
          const night = i === 0; // the night light by the office
          const lit = gold || (out && since < 24 * (mine.length - i)); // put out one classroom at a time, far end last
          if (!lit && !night) return;
          ctx.fillStyle = lit ? breathe : 'rgba(150,170,200,.35)';
          ctx.fillRect(r[0] / sc, r[1] / sc, r[2] / sc, r[3] / sc);
          if (lit) ctx.drawImage(glowImg(22, 'rgba(255,206,96,A)'), r[0] / sc + r[2] / sc / 2 - 22, r[1] / sc + r[3] / sc - 6);
        });
        ctx.restore();
      } catch (e) {
        note(e);
      }
    });

  // ------------------------------------------------------------------ a look at each ride point (A, facing nothing else)
  // name -> where the ride sets you down (mapplus.js rideTo, measured), how near counts, and the lines
  const LOOKS = {
    'Remington Lake': [[492, 768], 9],
    'City Park West': [[1020, 1107], 9],
    'City Park East': [[1027, 1110], 8],
    'Northern Natural Area': [[953, 778], 9],
    'Antigo Lake': [[1018, 889], 10],
    'Lake Park': [[946, 930], 9],
    'Hudson Park': [[851, 939], 8],
    'Third Ward Park': [[602, 826], 8],
    'Seventh Avenue Park': [[552, 1039], 8],
    'Peaceful Valley Park': [[849, 1022], 12],
    'Railway Activity Park': [[688, 824], 12],
  };
  // who is in a patch of town right now (the people drawn), for the look's "right now"
  function peopleNear(at, r) {
    const L = [];
    try {
      tfIn0(at[0] - r, at[1] - r, at[0] + r, at[1] + r, n => {
        if (!n.tw && tfOut(n)) L.push(n);
      });
      for (const n of RT.act) if (n.rw && Math.abs(n.x - at[0]) <= r && Math.abs(n.y - at[1]) <= r) L.push(n);
    } catch (e) {
      note(e);
    }
    return L;
  }
  function lookLines(name) {
    const h = hr(),
      dark = h >= K.sunDown + 0.3 || h < K.sunUp - 0.3,
      school = schoolDay(),
      [at] = LOOKS[name],
      P = parks()[name],
      who = peopleNear([G.x, G.y], 9),
      kids = who.filter(n => /kid|teen/.test(tfLook(n).age)).length,
      dogs = who.filter(n => n.fl === 3).length;
    const now = () => {
      if (dark) return dogs ? 'Dark already. One dog walker, the dog in front, the leash slack. Everybody else is in.' : 'Dark already, and nobody out. The snow holds the light from the street.'; // (Stand-in.)
      if (kids >= 2) return 'Kids out in the snow, their coats open, somebody yelling a rule nobody else is keeping.'; // (Stand-in.)
      if (kids === 1) return 'One kid out, kicking a path in the snow from here to there and back.'; // (Stand-in.)
      if (dogs) return 'A dog walker on the loop, the same footprints as yesterday\'s, packed hard.'; // (Stand-in.)
      if (school && h > 8 && h < 15.3) return 'Nobody here in the school day. The tracks from yesterday afternoon are still the only tracks.'; // (Stand-in.)
      return 'Nobody here just now. Tracks, though: boots, a sled\'s runners, a dog\'s going everywhere at once.'; // (Stand-in.)
    };
    const sm = P ? snowmanIn(P) : null;
    const man = sm ? ['', 'A snowman stands out on the lawn, turned to face the houses across the street, a red scarf round it that\'s still good enough to wear.'] : null; // (Stand-in.)
    switch (name) {
      case 'Remington Lake':
        return [
          ['', 'Remington Lake. Snow lies flat on the ice, and on the walkway out to it.'], // (Stand-in.)
          ['', dark ? 'Out on the ice it\'s dark. The DNR\'s advice is plain: don\'t go out on ice at night.' : now()], // (Stand-in.)
          ['', 'The DNR doesn\'t measure anybody\'s ice. Ask at a bait shop, it says, and no ice is ever 100% safe.'], // (Stand-in.)
        ];
      case 'Antigo Lake': {
        const on = onIce();
        const today = iceToday().filter(p => h >= p.a);
        // built from who is out there now: the older man is named only while he's on the ice (judges, round 25)
        const kidOut = on.some(p => p.who === 'kid'),
          oldOut = on.some(p => p.who === 'old');
        const ice = dark
          ? 'Nobody on the ice after dark. Out where the holes were, the snow\'s already drifting into them.' // (Stand-in.)
          : on.length >= 2
            ? 'Out on the ice: ' + (kidOut ? (oldOut ? 'a dad and his kid by their holes, and an older man on a bucket, tip-ups set, the orange flags down.' : 'a dad and his kid by their holes, tip-ups set.') : 'two people by their holes, tip-ups set, the orange flags down. Waiting is most of it.') // (Stand-in.)
            : on.length === 1
              ? 'One man out on the ice by his holes, on a bucket, a tip-up beside him. He hasn\'t moved since you got here.' // (Stand-in.)
              : today.length
                ? 'Nobody on the ice now. Their holes are still out there, skinned over grey, and the boot tracks out to them.' // (Stand-in.)
                : 'Nobody on the ice today. Snow, and the shapes of old holes under it.'; // (Stand-in.)
        return [
          ['', 'Antigo Lake, frozen. Before it was a city lake it was Kellogg\'s Pond, after the mill the Kelloggs bought in 1883.'], // (Stand-in.)
          ['', ice],
          ['', 'People fish it through the ice: northern pike, perch, crappies. In the 1950s and 60s there was a big rink out here, with a warming house, lights and music.'], // (Stand-in.)
        ];
      }
      case 'Lake Park':
        return [['', 'Lake Park, on the shore of Antigo Lake.'], ['', now()], man || ['', 'Youth hockey in Antigo got its start on an old outdoor rink here at Lake Park, the county\'s news said in 2015.']]; // (Stand-in.)
      case 'Peaceful Valley Park': {
        // from the ride's landing (the public cell) the rink is a short walk west, out of view; at the rink it's right here.
        // The skaters are counted at the rink itself, so the line is true from either place.
        const rc = [Math.round((K.rink.x0 + K.rink.x1) / 2), Math.round((K.rink.y0 + K.rink.y1) / 2)],
          sk = peopleNear(rc, 6).filter(n => n.rw && n.rt && n.rt.r25 === 'rink').length;
        const away = typeof G !== 'undefined' && G && dist([G.x, G.y], rc) > 8,
          there = away ? 'Down the path to the west, the' : 'The', // (Stand-in.)
          there2 = away ? 'Down the path to the west, skaters' : 'Skaters'; // (Stand-in.)
        return [
          ['', 'Peaceful Valley. The city floods the rinks here in winter, and they\'re free, any age.'], // (Stand-in.)
          ['', dark ? (h < 21 ? (sk ? there + ' rink lights are on. ' + (sk > 1 ? 'A few skaters going round, the same way round, nobody saying so.' : 'One skater going round under them, slow, like the rink is theirs.') : there + ' rink lights are on, and nobody under them. Somebody will come.') : there + ' rink lights are off. The ice is a grey sheet in the dark.') : sk ? there2 + ' going round, the same way round, nobody saying so.' : now()], // (Stand-in.)
          ['', 'The warming house is on Field Street, heated, lit for evening skating. Over Christmas break there\'s always a pick-up game.'], // (Stand-in.)
        ];
      }
      case 'Railway Activity Park':
        return [
          ['', 'The sled hill off First Avenue. It\'s lit from dusk to 8:30 when it\'s open.'], // (Stand-in.)
          ['', now()],
          ['', 'The railings up the side went in in 2018, after a crew picked the rocks off the hill and dug the post holes. The skate park\'s ramps are under snow till spring.'], // (Stand-in.)
        ];
      case 'Northern Natural Area':
        return [
          ['', 'The Northern Natural Area. Snow in the grass, and the woods standing at the back of it, bare.'], // (Stand-in.)
          ['', now()],
          ['', 'About three-quarters of Langlade County is forest: 419,690 acres of it, the county\'s development people count.'], // (Stand-in.)
        ];
      case 'Seventh Avenue Park':
        return [['', 'Seventh Avenue Park, beside West Elementary.'], ['', school && h > 15.1 && h < 15.5 ? 'The bell\'s just gone. Half of West is coming across here, and half of that is lying down in it.' : now()], man || ['', school ? 'On school days this is the way home for half the school.' : 'No school today. The swings hang still.']]; // (Stand-in.)
      case 'City Park West':
      case 'City Park East':
        return [['', name + '.'], ['', now()], man || ['', dark ? 'The swings hang still in the dark.' : 'The swings hang still. Somebody kicked the snow off one seat and then didn\'t sit on it.']]; // (Stand-in.)
      default:
        return [['', name + '.'], ['', now()]].concat(man ? [man] : []); // (Stand-in.)
    }
  }
  function lookHere(x, y) {
    if (!installed || !snowy()) return null;
    // a snowman right in front of you
    for (const name in parks()) {
      const c = snowmanIn(parks()[name]);
      if (c && Math.abs(c.x - x) <= 0 && Math.abs(c.y - y) <= 0)
        return [
          ['', c.age === 0 ? 'A snowman, new today. The carrot\'s the real kind; somebody\'s supper is a carrot short.' : 'A snowman, ' + (c.age >= 4 ? 'leaning a little now, the sun has had a few days at it.' : 'a few days old.')], // (Stand-in.)
          ['', 'It\'s been turned round to face the houses across the street, so whoever\'s at that window can see it.'], // (Stand-in.)
        ];
    }
    // the rink
    if (inRink(x, y)) return [['', 'The rink. The ice is flooded smooth and skated a little grey; the bank round it is shovelled snow, about knee high.']].concat(lookLines('Peaceful Valley Park').slice(0, 3)); // (Stand-in.)
    const name = lookPlace();
    return name ? lookLines(name) : null;
  }
  // the ride point you're standing near (the nearest, if two are close: City Park East and West share a lawn)
  function lookPlace() {
    let best = null;
    for (const name in LOOKS) {
      const [at, r] = LOOKS[name],
        d = Math.max(Math.abs(G.x - at[0]), Math.abs(G.y - at[1]));
      if (d <= r && (!best || d < best.d)) best = { name, d };
    }
    return best && best.name;
  }
  extend('lookAt', function (next, x, y) {
    // facing the ice on Antigo Lake or Remington Lake in winter: the ice, and who's on it, before the water's own line
    try {
      if (installed && snowy() && typeof mode !== 'undefined' && mode === 'walk' && G && !G.inside) {
        const nm = lookPlace();
        const thing = (typeof tfAt === 'function' && tfAt(x, y)) || (typeof npcAt === 'function' && npcAt(x, y)) || (typeof bldgAtM === 'function' && bldgAtM(x, y));
        if ((nm === 'Antigo Lake' || nm === 'Remington Lake') && !thing) return say(lookLines(nm));
      }
    } catch (e) {
      note(e);
    }
    const before = typeof DLG !== 'undefined' ? DLG : null,
      m0 = typeof mode !== 'undefined' ? mode : '';
    const r = next(x, y);
    try {
      if (installed && DLG === before && mode === m0 && mode === 'walk' && G && !G.inside) {
        const L = lookHere(x, y);
        if (L) say(L);
      }
    } catch (e) {
      note(e);
    }
    return r;
  });

  // ------------------------------------------------------------------ one ride that lands beside what's there in winter
  // The Railway Activity Park ride set you on the lawn below the hill, the hill out of view. In the snow season, under the
  // flag, it lands at the foot of the sled hill (facing up it). Nothing is saved but where you stand, as with any ride.
  // Peaceful Valley's ride keeps its public landing (855,1014): another draft redirects it, and only one may.
  if (typeof rideTo === 'function')
    extend('rideTo', function (next, p) {
      const r = next(p);
      try {
        if (!installed || !snowy() || !p || typeof G === 'undefined' || !G) return r;
        // Peaceful Valley's ride is left as the public game has it (a story draft lands there too; judges, round 25)
        const to = p.name === 'Railway Activity Park' ? [[K.hillFoot[0] - 2, K.hillFoot[1] + 4], 'up'] : null;
        if (to) {
          const [[x, y], dir] = to;
          if (!solidM(x, y)) {
            G.x = x;
            G.y = y;
            G.dir = dir;
            if (typeof streetAt === 'function') LAST_STREET = streetAt(x + 0.5, y + 0.5) || '';
          }
        }
      } catch (e) {
        note(e);
      }
      return r;
    });

  // ------------------------------------------------------------------ a door for the Stories side (Daimon is the hinge)
  // The places a story can use, and what each holds right now; nothing here runs a drift or a fight.
  D.door = {
    drift: () => driftOn(), // North Elementary lit gold on a break night (folded in from r25-world-a)
    places: () => Object.keys(LOOKS),
    schoolLocked: () => !schoolOpen(),
    onIce,
    snowman: name => (parks()[name] ? snowmanIn(parks()[name]) : null),
    shiftChange: () => {
      const h = hr();
      return (h >= 6.55 && h < 7.45) || (h >= 18.55 && h < 19.45);
    },
  };
  D.plan = plan;
  D.getPlan = getPlan;
  D.stayWin = getWin;
  D.parks = parks;
  D.hosp = hosp;
  D.iceToday = iceToday;
  D.lookLines = lookLines;
  D.momentFor = momentFor;
  return D;
})();
