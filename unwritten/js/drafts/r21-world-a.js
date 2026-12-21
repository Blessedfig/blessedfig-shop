'use strict';
// =====================================================================
//  DRAFT r21-world-a (game bots, round 21, World of Antigo, Outer). Hidden: loads only with ?draft=r21-world-a.
//  "A December weeknight on a home block": the 1000 block of Third Avenue, between Lincoln and Dorr streets, from about
//  4:30 pm (dark) to 11:30 pm, Monday to Friday, December to February.
//  Built on the public living town (r19-world-a): nothing of it is changed. Its clock (RT.sec, RT.day, RT.wd, and its
//  &date= / &hour= preview) is the clock used here, and the game's own townsfolk on the block keep their own day.
//  What this adds, all drawn in code (1994 rules: 1 px #1a1410 ink, flat fills, the game's palette), no new image file:
//   - cars coming home at the hours the town's work shifts end (town-day-data.md section 2: day jobs out about 4:30,
//     shops about 6, the hospital's 7-to-7, the second shift at 11), pulling in to the driveway aprons, and one car
//     going out again and back (a kid driven to something);
//   - windows lit by room and hour: a lamp in the front room when someone is home, the kitchen at supper, the blue of a
//     TV from after supper (TV is the evening's biggest activity, 25-33% at 7-8 pm), bedrooms after 8, the block dark by
//     about 10 to 10:30 on a work night; porch lights;
//   - people: a neighbour shovelling the walk at dusk, the dog walk after supper, a neighbour bringing a borrowed roaster
//     back across the street, a kid at a window, the plow at 8:38 and the end of the driveway shovelled out after it;
//   - one person's evening, on screen: after a twelve-hour shift a car pulls in and the engine goes off, and nobody gets
//     out. A kid comes to the window; the porch light comes on; then the door of the car opens.
//   - One door into the drift: a Christmas card face up on the sidewalk. Open it and the block becomes the card (every
//     window the same gold, no cars, nobody moving). The tire tracks in a driveway, and the hour they came home, undo it.
//  No save data and no localStorage: the drift lasts for the page. Without the flag this file is never requested.
//  ALL NEW TEXT IS A STAND-IN for Christian to rewrite, marked (Stand-in.) below and listed in r21-world-a.md.
//  Households are invented; no house is anyone's, and no address is shown.
// =====================================================================
const DRAFT_R21_WORLD_A = (() => {
  if (typeof RT !== 'object' || !RT || typeof extend !== 'function' || typeof BLD === 'undefined') return null;
  const D = (window.DRAFT_R21_WORLD_A = { err: '', on: 0, drift: 0 });
  const note = e => (D.err = String(e && e.stack ? e.stack : e));
  const H = 3600;
  const INK = '#1a1410';

  // ------------------------------------------------------------------ the block (found by the map's own records)
  // Third Avenue's centre line here is y 879.75 (ROADS), 9 m wide: the westbound lane at 879.3, the eastbound at 880.2.
  const BOX = [636, 862, 696, 900]; // the block and its yards, in cells
  const ROADY = 879.75,
    LANE_W = 879.3,
    LANE_E = 880.2;
  const findHouse = (addr, ymin, ymax) =>
    BLD.find(b => b.addr === addr && b.type === 'house' && b.door && !b.gone && b.door[1] >= ymin && b.door[1] <= ymax) || null;
  const HS = {}; // key -> building
  const SPEC = {
    n0: ['1050 3RD AVE', 870, 878],
    n1: ['1042 3RD AVE', 870, 878],
    n2: ['1038 3RD AVE', 870, 878], // the dog walk after supper
    n3: ['1032 3RD AVE', 873, 878], // the long day (the garage beside it, 1034, is its driveway)
    n4: ['1028 3RD AVE', 870, 878], // the roaster comes back here
    n5: ['1018 3RD AVE', 870, 878], // a kid at the window for the plow
    n6: ['1010 3RD AVE', 870, 878], // shovels the walk at dusk
    n7: ['1006 3RD AVE', 870, 878],
    s1: ['1041 3RD AVE', 881, 886],
    s2: ['1039 3RD AVE', 881, 886],
    s3: ['1037 3RD AVE', 881, 886],
    s4: ['1033 3RD AVE', 881, 886],
    s5: ['1027 3RD AVE', 881, 886], // two cars; the end of the driveway after the plow
    s6: ['1017 3RD AVE', 881, 886],
    s7: ['1015 3RD AVE', 881, 886], // borrowed the roaster at Thanksgiving
    s8: ['1009 3RD AVE', 881, 886], // two cars, one goes out again
    s9: ['1005 3RD AVE', 881, 886], // the second shift: home at 11:20
  };
  let ready = 0;
  const HOUSES = []; // {k, b, sched}
  function setup() {
    if (ready) return ready > 0;
    ready = -1;
    for (const [k, [a, y0, y1]] of Object.entries(SPEC)) {
      const b = findHouse(a, y0, y1);
      if (b) HS[k] = b;
    }
    if (!HS.n3 || !HS.s5 || !HS.s7 || !HS.n4) return false;
    for (const k of Object.keys(HS)) HOUSES.push({ k, b: HS[k] });
    ready = 1;
    return true;
  }

  // ------------------------------------------------------------------ the clock (the living town's, preview included)
  const hr = () => RT.sec / H;
  const month = () => new Date(RT.day * 86400000).getUTCMonth() + 1;
  const winter = () => {
    const m = month();
    return m === 12 || m <= 2;
  };
  const weekday = () => RT.wd >= 1 && RT.wd <= 5;
  const evening = () => hr() >= 15.75 || hr() < 0.25;
  // the block's evening runs Monday to Friday in winter; Friday night the second shift still comes home at 11:20
  const live = () => ready > 0 && RT.ready && winter() && weekday() && evening();
  const near = () => typeof camX !== 'undefined' && camX + SW / T > BOX[0] - 14 && camX < BOX[2] + 14 && camY + SH / T > BOX[1] - 10 && camY < BOX[3] + 10;
  const jit = (salt, mins) => ((hash(RT.day, salt) % (2 * mins + 1)) - mins) / 60; // a few minutes either way, by the day
  // the hospital people work three twelves a week here (Monday, Wednesday, Thursday): the hospital's 7-to-7 (a norm)
  const longDay = () => RT.wd === 1 || RT.wd === 3 || RT.wd === 4;
  // it snowed today: the game's own snow (weather.js) or, on the preview clock, two weekdays in five by the date
  let wxOwn = null;
  const snowDay = () => {
    if (typeof SKY === 'undefined' || SKY.phase !== 'snow') return false;
    let w = 0;
    try {
      w = wxOwn ? wxOwn() : 0;
    } catch (e) {}
    return w > 0 || hash(RT.day, 2113) % 100 < 40;
  };
  const clockText = h => {
    const hh = Math.floor(h + 1e-6),
      mm = Math.floor((h - hh) * 60 + 1e-6);
    return (hh > 12 ? hh - 12 : hh) + ':' + String(mm).padStart(2, '0');
  };

  // ------------------------------------------------------------------ the times of the evening (hours)
  function times() {
    const d = RT.day;
    if (times.d === d && times.v) return times.v;
    const v = {
      longDay: longDay(),
      n3home: 19.29 + jit(2101, 2), // the long day: the car pulls in (shift ends 7, a 15-20 minute drive)
      s5b: 17.2 + jit(2102, 6), // day job (7:30-4:30) and an errand on the way
      s4: 17.55 + jit(2103, 8), // day job, groceries on the way home
      s8a: 16.87 + jit(2104, 4), // day job, straight home
      s8b: 18.37 + jit(2105, 5), // a shop job, 9:30 to 6
      s8out: 18.83 + jit(2106, 3), // out again with a kid
      s8back: 19.75 + jit(2107, 4),
      s9: 23.37 + jit(2108, 3), // the second shift, 2:30 to 11 (a norm)
      dog: 18.58 + jit(2109, 6), // the dog walk after supper
      roaster: 18.92 + jit(2110, 4),
      shovel: 16.42 + jit(2111, 5), // the walk shovelled at dusk
      plow1: 20.63 + jit(2112, 3), // the plow, eastbound
      snow: snowDay(),
    };
    v.plow2 = v.plow1 + 0.19; // and back westbound
    v.dig = v.plow2 + 0.22; // the end of the driveway, after the plow
    times.d = d;
    times.v = v;
    return v;
  }

  // ------------------------------------------------------------------ cars (drawn here; never in LIFE.cars)
  // spot: where it parks (cells) and its heading there; side: 'n' pulls in from the westbound lane, 's' from the eastbound
  const CARS = [
    { id: 'n3', x: 660.5, y: 876.4, side: 'n', ci: 3, arrive: v => (v.longDay ? v.n3home : 0) },
    { id: 's4', x: 664.6, y: 881.45, side: 's', ci: 1, arrive: v => v.s4 },
    { id: 's5a', x: 668.7, y: 881.45, side: 's', ci: 6, arrive: () => 0 }, // the first shift: home since about 3
    { id: 's5b', x: 669.85, y: 881.45, side: 's', ci: 2, arrive: v => v.s5b },
    { id: 's8a', x: 676.55, y: 881.45, side: 's', ci: 7, arrive: v => v.s8a },
    { id: 's8b', x: 677.75, y: 881.45, side: 's', ci: 0, arrive: v => v.s8b, out: v => [v.s8out, v.s8back] },
    { id: 's9', x: 686.9, y: 881.45, side: 's', ci: 5, arrive: v => v.s9 },
  ];
  const T_LANE = 7, // seconds along the lane before the turn
    T_TURN = 3.2,
    T_BACK = 4,
    RUN = 17; // cells of approach
  const bez = (a, c, b, u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
  // where a car is at second s: null (away), or {x, y, h, lights, moving}
  function carAt(c, s) {
    const v = times();
    const dir = c.side === 's' ? 1 : -1,
      lane = c.side === 's' ? LANE_E : LANE_W,
      hp = c.side === 's' ? Math.PI / 2 : -Math.PI / 2,
      hl = dir > 0 ? 0 : Math.PI;
    const spot = [c.x, c.y],
      t0 = [c.x - dir * 1.1, lane],
      ctl = [c.x - dir * 0.1, lane];
    const inAt = a => {
      // arriving at a (hours): on the lane, then the turn in
      const ta = a * H;
      if (s >= ta) return { x: c.x, y: c.y, h: hp, lights: s < ta + 4, moving: 0, parked: 1 };
      const tt = ta - T_TURN,
        tl = tt - T_LANE;
      if (s < tl) return null;
      if (s < tt) {
        const u = (s - tl) / T_LANE,
          e = 1 - (1 - u) * (1 - u) * 0.35 - 0.65 * (1 - u); // slowing
        return { x: t0[0] - dir * RUN * (1 - e), y: lane, h: hl, lights: 1, moving: 1 };
      }
      const u = (s - tt) / T_TURN,
        p = bez(t0, ctl, spot, u),
        q = bez(t0, ctl, spot, Math.min(1, u + 0.05)),
        r = bez(t0, ctl, spot, Math.max(0, u - 0.05));
      return { x: p[0], y: p[1], h: Math.atan2(q[1] - r[1], q[0] - r[0]), lights: 1, moving: 1 };
    };
    const outAt = a => {
      // leaving at a: back out onto the lane, swing round, drive on
      const ta = a * H;
      if (s < ta) return { x: c.x, y: c.y, h: hp, lights: s > ta - 20, moving: 0, parked: 1 };
      const u = (s - ta) / T_BACK;
      if (u < 1) {
        const p = bez(spot, [c.x, lane], [c.x + dir * 0.9, lane], u),
          w = Math.max(0, (u - 0.5) * 2);
        let dh = hl - hp;
        while (dh > Math.PI) dh -= 2 * Math.PI;
        while (dh < -Math.PI) dh += 2 * Math.PI;
        return { x: p[0], y: p[1], h: hp + dh * w, lights: 1, moving: 1, back: u < 0.5 };
      }
      const k = (s - ta - T_BACK) * 2.2;
      if (k > RUN + 4) return null;
      return { x: c.x + dir * (0.9 + k), y: lane, h: hl, lights: 1, moving: 1 };
    };
    const a = c.arrive(v);
    if (c.id === 's9') {
      // the second shift: away all evening, home at 11:20
      if (s < 14.1 * H) return { x: c.x, y: c.y, h: hp, lights: 0, moving: 0, parked: 1 };
      if (s < a * H - T_LANE - T_TURN) return null;
      return inAt(a);
    }
    if (c.out) {
      const [o, b] = c.out(v);
      if (s < o * H + 1) return s < a * H - T_LANE - T_TURN - 1 ? null : inAt(a);
      if (s < b * H - T_LANE - T_TURN - 1) return outAt(o);
      return inAt(b);
    }
    if (!a) return { x: c.x, y: c.y, h: hp, lights: 0, moving: 0, parked: 1 };
    return inAt(a);
  }
  // whether a car came home on this apron today, and when (the tracks in the snow)
  function tracksOf(c) {
    const v = times(),
      s = RT.sec;
    const a = c.out ? c.out(v)[1] : c.arrive(v);
    const first = c.arrive(v);
    if (c.id === 's9') return null; // gone since 2 pm: the morning's tracks are snowed over
    if (first && s >= first * H) return first;
    if (!first) return 15.0 + (hash(RT.day, c.ci) % 60) / 60; // home since mid-afternoon
    return a && s >= a * H ? a : null;
  }

  // ------------------------------------------------------------------ the plow
  const PLOW = { x0: 634, x1: 700, v: 1.35 }; // cells per second, about 5 m/s
  function plowAt(s) {
    const v = times();
    if (!v.snow) return null;
    for (const [t, dir, lane] of [[v.plow1, 1, LANE_E], [v.plow2, -1, LANE_W]]) {
      const k = (s - t * H) * PLOW.v;
      if (k >= 0 && k <= PLOW.x1 - PLOW.x0) return { x: dir > 0 ? PLOW.x0 + k : PLOW.x1 - k, y: lane, dir };
    }
    return null;
  }
  // how far each windrow reaches along the curb now (cells), [south, north]; and the end of s5's drive dug out
  function windrow(s) {
    const v = times();
    if (!v.snow) return null;
    const a = (s - v.plow1 * H) * PLOW.v,
      b = (s - v.plow2 * H) * PLOW.v;
    return {
      s: a <= 0 ? null : [PLOW.x0, Math.min(PLOW.x1, PLOW.x0 + a)],
      n: b <= 0 ? null : [Math.max(PLOW.x0, PLOW.x1 - b), PLOW.x1],
      dug: Math.max(0, Math.min(1, (s - (v.dig * H + 25)) / (11 * 60))),
    };
  }

  // ------------------------------------------------------------------ people (the game's own townsfolk sheets)
  // Each wears a sheet by its seed, chosen so the age fits; street context ("where you are") is the block's own.
  let CTX0 = null;
  function ctx0() {
    if (CTX0) return CTX0;
    let best = null;
    for (const n of TF) if (n.s1 >= 0 && Math.abs(n.hy - 880) < 4 && Math.abs(n.hx - 666) < 12 && (!best || Math.abs(n.hx - 666) < Math.abs(best.hx - 666))) best = n;
    CTX0 = best || { s1: -1, s2: -1, pi: -1, pd: 0, inP: -1, env: 0, hx: 666, hy: 880, wat: 0, topic: '' };
    return CTX0;
  }
  function person(id, age, fl, base, home) {
    const c = ctx0();
    const n = {
      tf: 1,
      r21: id,
      id: 'r21-' + id,
      fl,
      spr: c.spr || 'Visitor',
      seed: base,
      x: home[0],
      y: home[1],
      mx: 0,
      my: 0,
      t: 0,
      flip: 0,
      talking: false,
      wait: 0,
      k: 0,
      r: c.r || 0,
      s1: c.s1,
      s2: c.s2,
      pi: c.pi,
      pd: c.pd,
      inP: -1,
      env: c.env,
      hx: c.hx,
      hy: c.hy,
      wat: c.wat,
      topic: '',
    };
    // the seed whose look is this age (tfLook reads the flavour, the role and the seed)
    for (let i = 0; i < 400; i++) {
      n.seed = base + i * 7919;
      n._lk = null;
      n._lkp = null;
      n._tfs = null;
      try {
        if (tfLook(n).age === age) break;
      } catch (e) {
        break;
      }
    }
    n.delay = 0;
    return n;
  }
  const FIG = {},
    FIGS = [];
  const path = (a, b) => {
    if (!a || !b) return null;
    const p = RT.astar(a[0], a[1], b[0], b[1], 14, 14000, null);
    return p && p.length >= 2 ? p : null;
  };
  const rep = (c, k) => Array.from({ length: k }, () => c.slice());
  // a figure's walk today: {t0 (sec), L (cells, a repeat is a second stood still), pace, carry, faceAt, line}
  const PLANS = new Map();
  function planOf(f) {
    const key = f.r21 + ':' + RT.day;
    if (PLANS.has(key)) return PLANS.get(key);
    let p = null;
    try {
      p = f.plan();
    } catch (e) {
      note(e);
    }
    PLANS.set(key, p);
    return p;
  }
  function makeFigures() {
    if (FIG.made) return;
    FIG.made = 1;
    const v0 = () => times();
    const dn = b => RT.door(b) || [b.door[0], b.door[1] + (b.face === 'N' ? -1 : 1)];
    // 1. the long day (n3): out of the car, up the walk, a moment on the step knocking the snow off, in
    FIG.long = Object.assign(person('long', 'adult', 8, 210377, [661, 876]), {
      plan() {
        const v = v0();
        if (!v.longDay) return null;
        const d = dn(HS.n3),
          tS = v.n3home * H + 150; // the minute (and a half) in the car
        const L = [[661, 876], [661, 876], [662, 876]];
        if (d[0] !== 662 || d[1] !== 876) L.push(d.slice());
        L.push(...rep(L[L.length - 1], 8), L[L.length - 1].slice());
        return { t0: tS, L, pace: 1, faceEnd: 'up', line: 'long' };
      },
    });
    // 2. the dog after supper (n2): round the block, slow, with stops
    FIG.dog = Object.assign(person('dog', 'adult', 3, 77311, dn(HS.n2)), {
      plan() {
        const v = v0(),
          d = dn(HS.n2);
        const W = [d, [d[0], 877], [689, 877], [690, 891], [641, 891], [641, 877], [d[0], 877], d];
        let L = [];
        for (let i = 1; i < W.length; i++) {
          const p = path(W[i - 1], W[i]);
          if (!p) {
            L = null;
            break;
          }
          L.push(...(L.length ? p.slice(1) : p));
        }
        if (!L) {
          const a = path(d, [689, 877]),
            b = a && path([689, 877], d);
          if (!a || !b) return null;
          L = a.concat(b.slice(1));
        }
        // a dog's pace: every few cells a sniff, longer at the corners and the trees
        const out = [];
        L.forEach((c, i) => {
          out.push(c);
          const k = hash(i, RT.day + 2120) % 9;
          if (i > 2 && i < L.length - 3 && k < 3) out.push(...rep(c, 2 + k * 3));
        });
        return { t0: v.dog * H, L: out, pace: 1.25, line: null };
      },
    });
    // 3. the roaster comes back (s7 across to n4): over, a few minutes at the door, home without it
    FIG.ros = Object.assign(person('ros', 'elder', 1, 44123, dn(HS.s7)), {
      plan() {
        const v = v0(),
          a = dn(HS.s7),
          b = dn(HS.n4);
        const p1 = path(a, b),
          p2 = path(b, a);
        if (!p1 || !p2) return null;
        const wait = 160;
        const L = p1.concat(rep(b, wait), p2.slice(1));
        return { t0: v.roaster * H, L, pace: 1.1, carry: i => (i < p1.length + wait - 25 ? 'roaster' : null), faceAt: i => (i >= p1.length - 1 && i < p1.length + wait ? 'up' : null), line: 'roaster', lineUntil: p1.length + wait - 25 };
      },
    });
    // 4. the walk shovelled at dusk (n6), on a snow day
    FIG.walk = Object.assign(person('walk', 'elder', 1, 91541, dn(HS.n6)), {
      plan() {
        const v = v0();
        if (!v.snow) return null;
        const d = dn(HS.n6),
          L = [d, [d[0], 877]];
        // along the walk and back, a stroke a cell (two seconds each), three times over
        for (let r = 0; r < 5; r++) {
          for (let x = d[0] - 1; x >= d[0] - 4; x--) L.push([x, 877], [x, 877]);
          for (let x = d[0] - 3; x <= d[0] + 4; x++) L.push([x, 877], [x, 877]);
          for (let x = d[0] + 3; x >= d[0]; x--) L.push([x, 877], [x, 877]);
          L.push(...rep([d[0], 877], 30)); // a breather, leaning on the shovel
        }
        L.push(d.slice());
        return { t0: v.shovel * H, L, pace: 3, carry: () => 'shovel', work: 1, line: null };
      },
    });
    // 5. the end of the driveway after the plow (s5)
    FIG.dig = Object.assign(person('dig', 'adult', 2, 13337, dn(HS.s5)), {
      plan() {
        const v = v0();
        if (!v.snow) return null;
        const d = dn(HS.s5),
          L = [d, [d[0] + 1, 882], [d[0] + 1, 881]];
        L.length = 0;
        L.push(d, [d[0], 881], [d[0], 880]);
        for (let r = 0; r < 4; r++) for (const x of r % 2 ? [670, 669, 668] : [668, 669, 670]) L.push(...rep([x, 880], 14));
        L.push([d[0], 880], [d[0], 881], d.slice());
        return { t0: v.dig * H, L, pace: 1.6, carry: () => 'shovel', work: 1, faceAt: () => 'up', line: 'dig' };
      },
    });
    // 6. the others coming home: out of the car, a moment for the bags, up the walk and in (s8's second car brings a kid back)
    const home = (id, car, hk, age, fl, seed, when, bag) =>
      (FIG[id] = Object.assign(person(id, age, fl, seed, dn(HS[hk])), {
        plan() {
          const c = CARS.find(q => q.id === car),
            t = when(v0());
          if (!c || !t) return null;
          const a = [Math.floor(c.x + (age === 'kid' ? 0.5 : -0.1)), 882],
            p = path(a, dn(HS[hk]));
          if (!p) return null;
          const wait = age === 'kid' ? 4 : bag ? 9 : 5;
          const L = rep(a, wait).concat(p);
          return { t0: t * H + 5, L, pace: 1, carry: bag ? () => bag : null, line: null };
        },
      }));
    home('s4', 's4', 's4', 'adult', 8, 52021, v => v.s4, 'bag'); // groceries on the way home
    home('s5b', 's5b', 's5', 'adult', 7, 63311, v => v.s5b);
    home('s8a', 's8a', 's8', 'adult', 8, 70117, v => v.s8a);
    home('s8b', 's8b', 's8', 'adult', 8, 81223, v => v.s8b);
    home('s8k', 's8b', 's8', 'kid', 0, 91999, v => v.s8back);
    home('s8c', 's8b', 's8', 'adult', 8, 81223, v => v.s8back);
    // and out again: the parent and the kid down the walk to the car, a quarter to seven
    const out = (id, age, fl, seed) =>
      (FIG[id] = Object.assign(person(id, age, fl, seed, dn(HS.s8)), {
        plan() {
          const v = v0(),
            c = CARS.find(q => q.id === 's8b'),
            a = [Math.floor(c.x + (age === 'kid' ? 0.5 : -0.1)), 882],
            p = path(dn(HS.s8), a);
          if (!p) return null;
          return { t0: v.s8out * H - 40 - p.length + (age === 'kid' ? 2 : 0), L: p.concat(rep(a, 3)), pace: 1, line: null };
        },
      }));
    out('s8o', 'adult', 8, 81223);
    out('s8ko', 'kid', 0, 91999);
    for (const k of Object.keys(FIG)) if (FIG[k] && FIG[k].r21) FIGS.push(FIG[k]);
  }
  // where a figure is at second s: sets n.x/y/mx/my/t and returns its plan entry, or null (indoors)
  function place(f, s) {
    const p = planOf(f);
    if (!p || !p.L || p.L.length < 2) return null;
    const k = (s - p.t0) / p.pace - f.delay;
    if (k < 0 || k > p.L.length - 1) return null;
    const i = Math.floor(k),
      fr = k - i,
      a = p.L[i],
      b = p.L[Math.min(p.L.length - 1, i + 1)];
    const moving = a[0] !== b[0] || a[1] !== b[1];
    // drawn as moving from the cell before into this one (as drawTf does), half a step behind the clock
    if (moving && fr > 0.5) {
      f.x = b[0];
      f.y = b[1];
      f.mx = a[0] - b[0];
      f.my = a[1] - b[1];
      f.t = Math.min(1, 1 - (fr - 0.5) * 2 + 0.0001);
      if (f.mx) f.flip = f.mx > 0 ? 1 : 0;
    } else {
      f.x = a[0];
      f.y = a[1];
      f.mx = f.my = 0;
      f.t = 0;
    }
    const face = p.faceAt ? p.faceAt(i) : i === p.L.length - 1 ? p.faceEnd : null;
    if (f.t === 0) {
      f._f = f.flip; // drawTf: no turning about while standing
      if (face) f._d = face;
      else if (p.work) f._d = 'down';
    }
    p.i = i;
    return p;
  }
  let lastNow = 0;
  const FROZE = { s: 0 };
  function figuresNow() {
    const out = [];
    if (!live() || !near()) return out;
    makeFigures();
    const now = performance.now(),
      dt = Math.min(0.25, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;
    const s = D.drift ? FROZE.s : RT.sec;
    for (const f of FIGS) {
      // a talk holds them where they are (as the game's walkers wait)
      if (!D.drift && (f.talking || (typeof DLG !== 'undefined' && DLG && G && Math.abs(G.x - f.x) + Math.abs(G.y - f.y) <= 1 && f._seen)))
        f.delay += dt / (planOf(f) ? planOf(f).pace : 1);
      const p = place(f, s);
      f._seen = !!p;
      if (!p) continue;
      if (D.drift) {
        f.mx = f.my = 0;
        f.t = 0;
        f._d = 'down';
      }
      out.push(f);
    }
    return out;
  }
  D.figs = () => figuresNow().map(f => [f.r21, f.x, f.y]);

  // ------------------------------------------------------------------ windows by room and hour
  // Each house keeps an evening: when the first lamp goes on, supper (the kitchen), the TV, bedrooms, lights out.
  function sched(h) {
    if (h._s && h._sd === RT.day) return h._s;
    const v = times(),
      u = k => (hash(h.b.id * 31 + k, RT.day) % 1000) / 1000;
    let S = {
      on: 16.3 + u(1) * 1.4, // someone home (the lamp)
      sup: [17.4 + u(2) * 1.1, 0],
      tv: [0, 20.8 + u(3) * 1.0],
      bed: [20.4 + u(4) * 1.0, 0],
      out: 21.9 + u(5) * 0.6, // a work night: dark by 10 to 10:30 (one house in six keeps a lamp later)
      porch: u(6) < 0.45 ? [16.4 + u(7) * 0.5, 21.6 + u(8)] : null,
    };
    if (u(9) < 0.17) S.out = 22.6 + u(10) * 0.6;
    S.kit = u(14) < 0.45;
    switch (h.k) {
      case 'n3': // the long day: a grandparent and a kid home all evening; on a long day supper waits
        S = v.longDay
          ? { on: 16.1, sup: [17.2, 17.85], sup2: [v.n3home + 0.05, v.n3home + 0.7], tv: [18.0, 20.9], bed: [20.4, 21.0], out: 21.7, porch: [v.n3home + 95 / H, 22.0] }
          : { on: 16.1, sup: [17.6, 18.4], tv: [18.6, 21.2], bed: [20.4, 21.0], out: 22.0, porch: null };
        break;
      case 'n5': // a kid's bedroom upstairs, lit for the plow
        S.bed = [20.25, 21.0];
        S.out = Math.max(S.out, 21.9);
        break;
      case 'n6': // a retiree on their own: early supper, TV, bed by half past nine
        S = { on: 15.9, sup: [16.95, 17.5], tv: [17.8, 21.0], bed: [20.9, 21.45], out: 21.5, porch: [16.3, 21.4] };
        break;
      case 'n4': // the porch light comes on for the neighbour at the door
        S.porch = [v.roaster + 40 / H, v.roaster + 6.2 / 60];
        break;
      case 's9': // the second shift: the teen home, a lamp left on and the porch light for 11:20
        S = { on: 15.8, sup: [17.2, 17.6], tv: [19.0, 22.3], bed: [21.8, 22.6], out: 23.5, porch: [16.4, v.s9 + 4 / 60] };
        break;
      case 's7': // retired: supper at five
        S = { on: 15.9, sup: [16.9, 17.55], tv: [18.0, 21.0], bed: [21.0, 21.6], out: 21.6, porch: [16.4, 21.0] };
        break;
    }
    if (!S.sup[1]) S.sup[1] = S.sup[0] + 0.55 + u(11) * 0.35;
    if (!S.tv[0]) S.tv[0] = S.sup[1] + 0.15 + u(12) * 0.6;
    if (!S.bed[1]) S.bed[1] = Math.min(S.out, S.bed[0] + 0.6 + u(13) * 0.6);
    h._s = S;
    h._sd = RT.day;
    return S;
  }
  const inn = (w, x) => w && x >= w[0] && x < w[1];
  // what a window shows now: null (dark), 'lamp', 'kitchen', 'tv', 'bed'
  function roomLight(h, room, x) {
    const S = sched(h);
    if (x < S.on || x >= S.out) return room === 'living' && inn(S.porch, x) && h.k === 's9' && x < 23.4 ? 'lamp' : null;
    // the kitchen: supper, the first quarter hour home, and in some houses all evening (dishes, homework at the table)
    if (room === 'kitchen') return inn(S.sup, x) || inn(S.sup2, x) || x < S.on + 0.25 || (S.kit && x < S.tv[1]) ? 'kitchen' : null;
    if (room === 'bed') return inn(S.bed, x) ? 'bed' : null;
    if (inn(S.tv, x)) return 'tv';
    return x < S.bed[1] + 0.1 ? 'lamp' : null;
  }
  // the windows the game drew this frame (sky.js remembers each glass rectangle) belong to which house, and which room
  const HW = new Map(); // house -> rects this frame
  function houseOfRect(X, Y) {
    let best = null,
      bd = 1e9;
    for (const h of HOUSES) {
      const b = h.b;
      if (X < b.pxMin * T - 2 || X > b.pxMax * T + 2) continue;
      const base = b.pyMax * T,
        up = base - Y;
      if (up < -4 || up > 84) continue;
      if (up < bd) {
        bd = up;
        best = h;
      }
    }
    return best;
  }
  const COL = {
    lamp: 'rgba(255,196,110,.85)',
    kitchen: 'rgba(255,232,168,.9)',
    bed: 'rgba(240,150,80,.6)',
    gold: 'rgba(255,206,96,.95)',
  };
  function tvCol(h) {
    // the TV's blue, changing with the picture (a new shade every second or so, by the house and the second)
    const q = hash(h.b.id, Math.floor(RT.sec / (0.6 + (h.b.id % 3) * 0.3))) % 5;
    return ['rgba(120,150,235,.75)', 'rgba(150,180,255,.85)', 'rgba(100,130,210,.6)', 'rgba(170,200,255,.9)', 'rgba(130,170,240,.7)'][q];
  }

  // ------------------------------------------------------------------ the drift: the card on the sidewalk
  const CARD = { x: 667, y: 877 }; // on the north walk in front of n4, near the curb side
  const cardHere = () => live() && !D.cardGone && hr() >= 16.3 && hr() < 23.9;
  const lines = {
    // (Stand-in.)
    card: 'A Christmas card on the sidewalk, face up, a little wet at one corner. On the front is this block at night: every window lit the same gold, and no cars anywhere.',
    // (Stand-in.)
    open: 'Inside, nothing printed and nothing signed. When you look up, every window on the block is that same gold, and nothing moves.',
    // (Stand-in.) {time} is the hour this car really came home today
    tracks: t => 'Tire tracks, packed into the snow from the street to where a car stands every night. Somebody got home at ' + clockText(t) + ' tonight, and went in.',
    // (Stand-in.) the driver, after the minute in the car
    long: 'Sat out there a minute. I do that, after a twelve. Then the porch light came on.',
    // (Stand-in.) the neighbour with the roaster
    roaster: 'Bringing back their roaster. Borrowed it at Thanksgiving. It\'s nearly Christmas, so that\'s about right.',
    // (Stand-in.) the end of the driveway, after the plow; {time} is when the plow came by tonight
    dig: t => 'Plow came through at ' + clockText(t) + '. Every snow, right across the end of the driveway. The driver\'s doing a job. So am I.',
  };
  function openCard() {
    D.drift = 1;
    FROZE.s = RT.sec;
    say([['', lines.open]]);
  }
  function lookCard() {
    say([['', lines.card]], () =>
      ask('A Christmas card.', [
        // (Stand-in.) the prompt and both choices
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Open it', f: openCard },
      ])
    );
  }
  // the truth: a driveway where a car came home today (the tracks stay when the card takes the cars)
  function tracksAt(x, y) {
    for (const c of CARS) {
      const cx0 = Math.floor(c.x - 0.3),
        cx1 = Math.floor(c.x + 0.3);
      const ys = c.side === 's' ? [880, 881] : [876, 877];
      if (x >= cx0 && x <= cx1 && ys.includes(y)) {
        const t = tracksOf(c);
        if (t !== null && t !== undefined) return t;
      }
    }
    return null;
  }

  // ------------------------------------------------------------------ hooks
  try {
    if (typeof wxSnowing === 'function') {
      wxOwn = window.wxSnowing;
      extend('wxSnowing', function (next) {
        if (D.drift && near()) return 0; // the card's snow doesn't fall
        return next();
      });
    }
  } catch (e) {
    note(e);
  }
  extend('tfUpdate', function (next) {
    const r = next();
    try {
      if (!ready && RT.ready) setup();
      D.on = live() ? 1 : 0;
    } catch (e) {
      note(e);
    }
    return r;
  });

  // people and the things they carry, in the depth-sorted props
  extend('visibleProps', function (next) {
    const v = next();
    if (mode !== 'walk') return v;
    let F = [];
    try {
      F = figuresNow();
    } catch (e) {
      note(e);
    }
    if (!F.length) return v;
    const x0 = camX - 1,
      x1 = camX + SW / T + 1,
      y0 = camY - 0.5,
      y1 = camY + SH / T + 2;
    const add = [];
    for (const n of F) {
      const x = n.x + n.mx * n.t + 0.5,
        y = n.y + n.my * n.t + 1;
      if (x < x0 || x > x1 || y < y0 || y > y1) continue;
      add.push({ k: 'tf', n, x, y });
      const p = planOf(n),
        c = p && p.carry ? p.carry(p.i) : null;
      if (c) add.push({ k: 'r21x', n, c, x, y: y + 0.001 });
    }
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r21x') return next(p);
    try {
      drawCarry(p);
    } catch (e) {
      note(e);
    }
  });
  function drawCarry(p) {
    const n = p.n,
      X = Math.round(p.x * T),
      Y = Math.round(p.y * T) - 1;
    const dir = n.t > 0 ? (n.mx > 0 ? 'left' : n.mx < 0 ? 'right' : n.my > 0 ? 'up' : 'down') : n._d || 'down';
    const F = (c, x, y, w, h) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
    };
    if (p.c === 'roaster') {
      // a speckled blue enamel roaster with its lid, held in front in both hands
      if (dir === 'up') {
        // held in front: from behind, only its ends show past the elbows
        F(INK, X - 9, Y - 15, 3, 5);
        F('#2a3e7a', X - 8, Y - 14, 1, 3);
        F(INK, X + 6, Y - 15, 3, 5);
        F('#2a3e7a', X + 7, Y - 14, 1, 3);
        return;
      }
      const x = X - 6 + (dir === 'left' ? -3 : dir === 'right' ? 3 : 0),
        y = Y - 17;
      F(INK, x, y + 1, 12, 6);
      F(INK, x + 1, y, 10, 8);
      F('#2a3e7a', x + 1, y + 1, 10, 6);
      F('#3a5296', x + 2, y + 1, 8, 2);
      F('#1e2c58', x + 1, y + 6, 10, 1);
      F(INK, x + 5, y - 1, 2, 1);
      F('#e8e4dc', x + 3, y + 3, 1, 1);
      F('#e8e4dc', x + 7, y + 4, 1, 1);
      F('#e8e4dc', x + 5, y + 2, 1, 1);
      return;
    }
    if (p.c === 'bag') {
      // a paper grocery bag on the arm
      if (dir === 'up') return;
      const side = dir === 'left' ? -1 : dir === 'right' ? 1 : n.flip ? -1 : 1,
        x = X + side * 7 - 3,
        y = Y - 15;
      F(INK, x - 1, y - 1, 8, 10);
      F('#c8a26a', x, y, 6, 8);
      F('#a8844e', x, y + 6, 6, 2);
      F('#e0c08a', x, y, 6, 1);
      F('#3a7a3a', x + 1, y - 2, 2, 2); // something green out of the top
      return;
    }
    if (p.c === 'shovel') {
      // a snow shovel: the handle to the hands, the blade on the snow; down for the push, up for the throw
      const pl = planOf(n),
        stroke = pl && pl.work && n.t === 0 ? Math.floor(performance.now() / 650) % 2 : 0;
      const side = dir === 'left' ? -1 : dir === 'right' ? 1 : n.flip ? -1 : 1;
      const bx = X + side * 8 - 4,
        by = Y - 4 - stroke * 5;
      for (let k = 0; k < 9; k++) F(INK, X + side * (2 + Math.round(k * 0.5)), Y - 14 + k + (stroke ? -Math.round(k * 0.4) : 0), 1, 1);
      F(INK, bx - 1, by - 1, 10, 5);
      F('#8a96a4', bx, by, 8, 3);
      F('#b8c2cc', bx, by, 8, 1);
      if (stroke) {
        F('#f4f6f8', bx + 2 + side * 3, by - 3, 2, 2);
        F('#f4f6f8', bx + 5 + side * 4, by - 5, 1, 1);
      } else F('#eef2f4', bx + 1, by - 1, 6, 1);
    }
  }

  // drawn flat on the ground (screen coordinates): tracks, the windrow, the card, the cars, the plow
  function sx(x) {
    return Math.round((x - camX) * T);
  }
  function sy(y) {
    return Math.round((y - camY) * T);
  }
  function drawCar(c, at) {
    const im = carImg(c.ci);
    ctx.save();
    ctx.translate(sx(at.x), sy(at.y));
    ctx.rotate(at.h);
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.fillRect(-im.width / 2 + 2, -im.height / 2 + 2, im.width, im.height);
    ctx.drawImage(im, -im.width / 2, -im.height / 2);
    if (at.sitting) {
      // somebody in the driver's seat, engine off: a dark head behind the windshield
      const L = im.width - 2,
        q = Math.round(L * 0.6);
      ctx.fillStyle = INK;
      ctx.fillRect(-im.width / 2 + q, -im.height / 2 + 3 + (at.look ? 0 : 1), 4, 4);
    }
    ctx.restore();
  }
  function drawTracks(c) {
    // two packed lines from the road's edge to the car's spot
    const x = c.x,
      dir = c.side === 's' ? 1 : -1,
      y0 = c.side === 's' ? ROADY + 1.12 : ROADY - 1.12,
      y1 = c.y + dir * 0.4;
    ctx.fillStyle = 'rgba(120,128,140,.55)';
    for (const o of [-0.17, 0.17]) {
      const X = sx(x + o) - 1;
      const a = Math.min(sy(y0), sy(y1)),
        b = Math.max(sy(y0), sy(y1));
      ctx.fillRect(X, a, 3, b - a);
    }
  }
  function drawWindrow(w) {
    const ridge = (xa, xb, y, up) => {
      const X0 = sx(xa),
        X1 = sx(xb),
        Y = sy(y);
      if (X1 < -4 || X0 > SW + 4) return;
      ctx.fillStyle = INK;
      ctx.fillRect(X0, up ? Y + 5 : Y - 6, X1 - X0, 1);
      ctx.fillStyle = '#9aa6b2';
      ctx.fillRect(X0, up ? Y + 2 : Y - 5, X1 - X0, 3);
      ctx.fillStyle = '#c8d2da';
      ctx.fillRect(X0, up ? Y : Y - 3, X1 - X0, 2);
      ctx.fillStyle = '#eef2f6';
      ctx.fillRect(X0, up ? Y : Y - 2, X1 - X0, 1);
    };
    if (w.s) {
      // the south curb, across the driveway aprons; the end of s5's drive shovelled out as they go
      const ys = ROADY + 1.12,
        dug0 = 667.6,
        dug1 = 667.6 + 3.0 * w.dug;
      if (w.dug > 0 && w.s[0] < dug0 && w.s[1] > dug1) {
        ridge(w.s[0], dug0, ys, false);
        ridge(dug1, w.s[1], ys, false);
      } else ridge(w.s[0], w.s[1], ys, false);
    }
    if (w.n) ridge(w.n[0], w.n[1], ROADY - 1.12, true);
  }
  function drawPlow(p) {
    // a city plow, from above: the blade angled in front, an orange cab, the box behind, a beacon on the cab
    ctx.save();
    ctx.translate(sx(p.x), sy(p.y));
    if (p.dir < 0) ctx.scale(-1, 1);
    const F = (c, x, y, w, h) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
    };
    F('rgba(0,0,0,.25)', -34, -8, 66, 20);
    F(INK, -36, -10, 50, 21); // box
    F('#c8601a', -35, -9, 48, 19);
    F('#a84c12', -35, 6, 48, 4);
    F('#d87a2e', -35, -9, 48, 2);
    F(INK, 14, -10, 16, 21); // cab
    F('#e07a1a', 15, -9, 14, 19);
    F('#20262e', 24, -7, 4, 15); // windshield
    F('#f09a3a', 15, -9, 8, 2);
    const on = Math.floor(performance.now() / 380) % 2;
    F(on ? '#ffd040' : '#8a6a10', 18, -2, 3, 3); // beacon
    // the blade, angled to throw to the right
    for (let k = 0; k < 26; k++) {
      const x = 34 + Math.round(k * 0.3),
        y = -13 + k;
      F(INK, x - 1, y, 5, 1);
      F('#3a3e44', x, y, 3, 1);
    }
    F('#eef2f6', 40, 8, 3, 6); // snow rolling off the blade
    F('#c8d2da', 41, 12, 2, 3);
    ctx.restore();
  }
  function drawCard() {
    const X = sx(CARD.x + 0.55),
      Y = sy(CARD.y + 0.6);
    const F = (c, x, y, w, h) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
    };
    F(INK, X - 1, Y - 1, 9, 7);
    F('#f4f0e4', X, Y, 7, 5);
    F(D.drift ? '#ffce60' : '#2a3a52', X + 1, Y + 1, 5, 3); // the picture: the block at night (gold once it's open)
    F('#ffce60', X + 2, Y + 2, 1, 1);
    F('#ffce60', X + 4, Y + 2, 1, 1);
    F('#c8d2da', X + 5, Y + 4, 2, 1); // wet at a corner
  }
  const CAR_NOW = new Map();
  extend('drawStreets', function (next) {
    next();
    try {
      CAR_NOW.clear();
      if (mode !== 'walk' || !live() || !near()) return;
      const s = RT.sec;
      // the tracks under every car that came home today (they stay when the card takes the cars)
      for (const c of CARS) if (tracksOf(c) !== null) drawTracks(c);
      const w = D.drift ? null : windrow(s);
      if (w) drawWindrow(w);
      if (cardHere()) drawCard();
      if (!D.drift) {
        const v = times();
        for (const c of CARS) {
          const at = carAt(c, s);
          if (!at) continue;
          if (c.id === 'n3' && v.longDay && at.parked) {
            const ta = v.n3home * H;
            at.sitting = s >= ta && s < ta + 150;
            at.look = s >= ta + 60; // the head comes up when the kid is at the window
          }
          CAR_NOW.set(c.id, at);
          drawCar(c, at);
        }
        const p = plowAt(s);
        if (p) {
          CAR_NOW.set('plow', { x: p.x, y: p.y, h: p.dir > 0 ? 0 : Math.PI, lights: 1, moving: 1, plow: 1 });
          drawPlow(p);
        }
      }
    } catch (e) {
      note(e);
    }
  });
  // the card's block has no cars: the passing ones go too while it holds (drawn and lit)
  extend('drawCarsMoving', function (next) {
    if (!D.drift || !near()) return next();
    const keep = LIFE.cars;
    LIFE.cars = [];
    try {
      next();
    } finally {
      LIFE.cars = keep;
    }
  });

  // the night pass: this block's windows by room and hour, porch lights, headlights, the plow's beacon, a kid at a window
  extend('drawNight', function (next) {
    if (!live() || !near() || mode !== 'walk') return next();
    let mine = [],
      sc = 1;
    const keepCars = LIFE.cars;
    try {
      sc = ctx.canvas.width / SW;
      HW.clear();
      const rest = [];
      for (const r of SKY.lit) {
        const X = r[0] / sc + camX * T + r[2] / sc / 2,
          Y = r[1] / sc + camY * T + r[3] / sc / 2;
        const h = houseOfRect(X, Y);
        if (!h) {
          rest.push(r);
          continue;
        }
        mine.push([r, h, X, Y]);
        (HW.get(h) || HW.set(h, []).get(h)).push([r, X, Y]);
      }
      SKY.lit.length = 0;
      SKY.lit.push(...rest);
      if (D.measure) D.dbg = { mine: mine.map(([r, h, X, Y]) => [h.k, Math.round(X), Math.round(Y), h.b.pyMax * T]), rest: rest.map(r => [Math.round(r[0] / sc + camX * T), Math.round(r[1] / sc + camY * T)]) };
      if (D.drift) LIFE.cars = [];
    } catch (e) {
      note(e);
    }
    const d = SKY.d;
    next();
    LIFE.cars = keepCars;
    try {
      if (d <= 0.15) return;
      const a = Math.min(1, (d - 0.15) / 0.4),
        x = hr();
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(sc, sc);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = a;
      const lit = [];
      const kidAt = []; // [rect, waving]
      const v = times();
      for (const [h, L] of HW) {
        // rooms: upstairs are bedrooms; downstairs the front room (the TV) and the kitchen, by the house
        const base = h.b.pyMax * T,
          floors = (h.b.style && h.b.style.floors) || 1;
        const low = L.filter(([, , Y]) => !(floors > 1 && base - Y > 30)).sort((p, q) => p[1] - q[1]),
          upp = L.filter(([, , Y]) => floors > 1 && base - Y > 30).sort((p, q) => p[1] - q[1]);
        const flip = h.b.id % 2,
          lowLit = [];
        low.forEach(([r, X], i) => {
          const room = low.length === 1 ? 'living' : (i + flip) % 2 ? 'kitchen' : 'living';
          const k = D.drift ? 'gold' : roomLight(h, room, x);
          if (k) {
            lit.push([r, k, h]);
            lowLit.push([r, X]);
          }
        });
        // the window a kid would watch from: a lit one downstairs, nearest the door
        const dX = (h.b.door[0] + 0.5) * T;
        lowLit.sort((p, q) => Math.abs(p[1] - dX) - Math.abs(q[1] - dX));
        upp.forEach(([r], i) => {
          const k = D.drift ? 'gold' : roomLight(h, i === 0 ? 'bed' : x < sched(h).bed[0] - 0.3 ? 'living' : 'bed', x);
          if (k) lit.push([r, k, h]);
        });
        if (!D.drift) {
          // the long day: the kid at the front window from the minute the car is in until the door opens
          if (h.k === 'n3' && v.longDay && lowLit.length) {
            const ta = v.n3home * H;
            if (RT.sec >= ta + 55 && RT.sec < ta + 162) kidAt.push([lowLit[0][0], RT.sec >= ta + 90]);
          }
          // the plow: a kid watching from upstairs (or the front room), waving as it goes by
          if (h.k === 'n5' && v.snow && x >= v.plow1 - 0.05 && x < v.plow2 + 0.06) {
            const r = (upp[0] || lowLit[0] || [])[0];
            if (r) kidAt.push([r, !!plowAt(RT.sec)]);
          }
        }
      }
      for (const [r, k, h] of lit) {
        ctx.fillStyle = k === 'tv' ? tvCol(h) : COL[k];
        ctx.fillRect(r[0] / sc, r[1] / sc, r[2] / sc, r[3] / sc);
      }
      D.lit = lit.length;
      if (D.measure) D.litAt = lit.map(([r]) => [Math.round(r[0] / sc + camX * T), Math.round(r[1] / sc + camY * T)]);
      // porch lights
      for (const h of HOUSES) {
        const S = sched(h);
        if (!(D.drift ? true : inn(S.porch, x))) continue;
        const b = h.b,
          dx = (b.door[0] + 0.5 - camX) * T + 7,
          dy = b.face === 'S' ? (b.pyMax - camY) * T - 22 : (b.door[1] - 0.3 - camY) * T;
        if (dx < -40 || dx > SW + 40 || dy < -40 || dy > SH + 40) continue;
        ctx.drawImage(glowImg(22, 'rgba(255,214,140,A)'), dx - 22, dy - 22);
        ctx.drawImage(glowImg(6, 'rgba(255,240,200,A)'), dx - 6, dy - 6);
      }
      // headlights of this block's cars, and the plow's beacon
      for (const [, at] of CAR_NOW) {
        if (!at.lights) continue;
        const X = (at.x - camX) * T,
          Y = (at.y - camY) * T,
          ux = Math.cos(at.h),
          uy = Math.sin(at.h);
        if (X < -60 || X > SW + 60 || Y < -60 || Y > SH + 60) continue;
        if (at.plow) {
          const on = Math.floor(performance.now() / 380) % 2;
          ctx.drawImage(glowImg(30, 'rgba(255,240,200,A)'), X + ux * 44 - 30, Y + uy * 44 - 30);
          if (on) ctx.drawImage(glowImg(26, 'rgba(255,170,40,A)'), X + ux * 20 - 26, Y - 26);
          continue;
        }
        if (!at.back) ctx.drawImage(glowImg(30, 'rgba(255,240,200,A)'), X + ux * 34 - 30, Y + uy * 34 - 30);
        ctx.drawImage(glowImg(6, 'rgba(255,40,30,A)'), X - ux * 19 - 6, Y - uy * 19 - 6);
      }
      // a kid at a window: a dark head and shoulders against the light, an arm up to wave
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      for (const [r, wave] of kidAt) {
        const X = Math.round(r[0] / sc),
          Y = Math.round(r[1] / sc),
          w = Math.round(r[2] / sc),
          hh = Math.round(r[3] / sc);
        if (w < 3 || hh < 3) continue;
        const cx = X + Math.floor(w / 2);
        ctx.fillStyle = INK;
        ctx.fillRect(cx - 1, Y + hh - Math.min(hh, 5), 3, 2); // head
        ctx.fillRect(cx - 2, Y + hh - Math.min(hh, 5) + 2, 5, Math.min(hh, 5) - 2); // shoulders
        if (wave && Math.floor(performance.now() / 300) % 2) ctx.fillRect(cx + 2, Y + Math.max(0, hh - 6), 1, 3);
      }
      ctx.restore();
    } catch (e) {
      note(e);
      try {
        ctx.restore();
      } catch (e2) {}
    }
  });

  // people: solid, and they talk (the game's own first line, then one of theirs)
  function figAt(x, y) {
    if (D.drift || !live() || !near()) return null;
    for (const f of FIGS) if (f && f._seen && f.x === x && f.y === y) return f;
    return null;
  }
  extend('npcAt', function (next, x, y) {
    const r = next(x, y);
    if (r) return r;
    try {
      return figAt(x, y);
    } catch (e) {
      note(e);
      return null;
    }
  });
  let PEND = null;
  function momentOf(f) {
    const p = planOf(f),
      v = times();
    if (!p || !p.line) return null;
    if (p.line === 'long') return lines.long;
    if (p.line === 'roaster') return p.i < p.lineUntil ? lines.roaster : null;
    if (p.line === 'dig') return lines.dig(v.plow1);
    return null;
  }
  extend('tfTalk', function (next, n) {
    if (!n || !n.r21) return next(n);
    try {
      PEND = momentOf(n);
    } catch (e) {
      note(e);
    }
    try {
      return next(n);
    } finally {
      PEND = null;
    }
  });
  extend('say', function (next, L, then) {
    if (PEND && Array.isArray(L) && L.length && Array.isArray(L[0])) {
      const m = PEND;
      PEND = null;
      L = [L[0], [L[0][0], m]];
    }
    return next(L, then);
  });
  // the card, and the tracks that undo it
  extend('lookAt', function (next, x, y) {
    try {
      if (live() && near()) {
        if (cardHere() && x === CARD.x && y === CARD.y) {
          if (!D.drift) return lookCard();
        }
        if (D.drift) {
          const t = tracksAt(x, y);
          if (t !== null) {
            say([['', lines.tracks(t)]], () => {
              D.drift = 0;
              D.cardGone = 1; // gone with the wind, the next time you look
            });
            return;
          }
        }
      }
    } catch (e) {
      note(e);
    }
    return next(x, y);
  });

  // ------------------------------------------------------------------ for the tests and the counts
  D.times = () => times();
  D.cars = () => {
    const s = RT.sec,
      out = [];
    for (const c of CARS) {
      const at = carAt(c, s);
      if (at) out.push([c.id, +at.x.toFixed(2), +at.y.toFixed(2), at.parked ? 'parked' : 'moving']);
    }
    if (plowAt(s)) out.push(['plow']);
    return out;
  };
  // people out on the block at second s (plans only; no drawing): for the counts
  D.peopleNear = (s, m) => {
    const seen = new Set();
    for (let t = s - m * 60; t <= s + m * 60; t += 30) for (const id of D.peopleAt(t)) seen.add(id);
    return [...seen];
  };
  D.peopleAt = s => {
    if (!live()) return [];
    makeFigures();
    const out = [];
    for (const f of FIGS) {
      const p = planOf(f);
      if (!p) continue;
      const k = (s - p.t0) / p.pace;
      if (k >= 0 && k <= p.L.length - 1) {
        const c = p.L[Math.floor(k)];
        if (c[0] >= BOX[0] && c[0] <= BOX[2] && c[1] >= BOX[1] && c[1] <= BOX[3]) out.push(f.r21);
      }
    }
    return out;
  };
  D.setup = setup;
  D.houses = () => HOUSES.map(h => [h.k, h.b.id, h.b.door, h.b.face]);
  D.sched = k => {
    const h = HOUSES.find(q => q.k === k);
    return h ? sched(h) : null;
  };
  D.card = CARD;
  return D;
})();
