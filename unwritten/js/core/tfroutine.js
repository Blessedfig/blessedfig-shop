'use strict';
// =====================================================================
//  TOWNSFOLK ROUTINES (Dec 20, 2026). Christian, looking at a downtown lot holding six near-identical women with
//  beagles: "We need less people, or more variety, or some more sensible patterns, cant we have people live in their
//  homes and go around town like they do on errands and stuff?"
//  So the townsfolk of townfolk.js now keep a day. Two kinds:
//   - "stayers" belong to a place that is not a building (a park, the trail, the water, the woods, the fields, a school
//     ground, the fair): they keep their old idling, but only for a seeded window of an hour or a few that fits what they
//     do (dog walkers morning, noon or evening; anglers in the morning; kids after school), so far fewer stand around.
//   - "townies" (downtown, the lots, the walks, neighbourhood streets) live in the nearest house or apartment building
//     (25 cells at most; a house holds four) and stay indoors, except on errands: 0-3 a day by their seed and the date,
//     at hours that fit them (kids after school and weekend days, home by 8 pm; grown-ups 7 am to 9 pm; church on Sunday
//     morning). An errand walks from the home door to a named public building or business door (one or a few in a row),
//     10-45 minutes inside each, and home again.
//   - Folks who live near downtown also come down for a stroll now and then: in and out of the shops on Fifth, a minute
//     or so in each, mostly late morning to late afternoon (a few for supper in the evening, a few on the way to work).
//     This is what keeps Fifth Avenue looking alive: at a real walking pace, errands alone would leave a downtown screen
//     empty nearly all day. Downtown and lot folks with no home within reach are visitors who park and do the same.
//  So at 1 pm on a Saturday a Fifth Avenue screen holds a few people, nearly all going somewhere, the lots are no
//  longer full of people standing about, and at 2 am the streets are empty.
//  Everything comes from the real Antigo clock and the seeds, so nothing new goes into the save. Paths are found only
//  for the walks that cross the camera's neighbourhood, a few a frame, on sidewalks first (a road cell costs 4, a
//  parking lot 3, a painted stall 25). Walkers are solid; they wait for whoever is in their next cell (two
//  meeting head on, one steps aside; somebody standing in the way, they walk round after a while) and pause to talk.
//  A walker talking away from home speaks from the nearest townsfolk spot to where they stand (no new lines).
//  Public drafts that keep townsfolk out of a box (tfOut: the Depot platform, Kingsbury Park) are honoured: walks avoid
//  those cells. Hooks: tfIn, tfOut, tfUpdate, tfTalk (townfolk.js).
// =====================================================================
const RT = {
  ready: 0,
  skip: 0,
  act: [], // townies walking near the camera now
  sec: 0, // Antigo's second of the day
  day: 0, // days since 1970 in Antigo
  wd: 0, // weekday, 0 = Sunday
  q: [], // walks waiting for a path
  stats: { townies: 0, stayers: 0, homeless: 0, paths: 0, fails: 0 },
};
(function () {
  if (typeof TF === 'undefined' || !TF.length) return;
  const STAY_ENV =
    TFE.PARK |
    TFE.TRAIL |
    TFE.WATER |
    TFE.WOODS |
    TFE.FARM |
    TFE.RURAL |
    TFE.BROOK |
    TFE.MARSH |
    TFE.SCHOOL |
    TFE.FAIR;
  const HOME_R = 25,
    DEST_R = 40,
    DEST_R2 = 70; // a home with nothing open within 40 cells looks a little further
  const G16 = 16;
  const rng = s => {
    let a = s >>> 0 || 1;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  // ---------- Antigo's clock ----------
  let offAt = -1e12,
    offS = 0;
  function clock() {
    const now = Date.now();
    if (Math.abs(now - offAt) > 60000) {
      offAt = now;
      try {
        const p = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Chicago',
          year: 'numeric',
          month: 'numeric',
          day: 'numeric',
          hour: 'numeric',
          minute: 'numeric',
          second: 'numeric',
          hour12: false,
        }).formatToParts(new Date(now));
        const g = k => +p.find(x => x.type === k).value;
        const loc = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute'), g('second'));
        offS = Math.round((loc - now) / 60000) * 60;
      } catch (e) {
        offS = -new Date(now).getTimezoneOffset() * 60;
      }
    }
    const t = now / 1000 + offS;
    RT.day = Math.floor(t / 86400);
    RT.sec = t - RT.day * 86400;
    RT.wd = (RT.day + 4) % 7;
  }
  // ---------- who is who ----------
  const doorOf = new Map(); // building -> [x, y] outside its door, or null
  function door(b) {
    if (doorOf.has(b)) return doorOf.get(b);
    let d = null;
    if (b && b.door && !b.gone) {
      const o = outsideDoorM(b);
      if (o && !solidM(o[0], o[1]) && Math.abs(o[0] - b.door[0]) + Math.abs(o[1] - b.door[1]) < 8) d = o;
    }
    doorOf.set(b, d);
    return d;
  }
  const grid = () => new Map();
  const put = (M, x, y, v) => {
    const k = Math.floor(y / G16) * 1000 + Math.floor(x / G16);
    if (!M.has(k)) M.set(k, []);
    M.get(k).push(v);
  };
  const near = (M, x, y, r, fn) => {
    for (let gy = Math.floor((y - r) / G16); gy <= Math.floor((y + r) / G16); gy++)
      for (let gx = Math.floor((x - r) / G16); gx <= Math.floor((x + r) / G16); gx++) {
        const L = M.get(gy * 1000 + gx);
        if (L) for (const v of L) fn(v);
      }
  };
  const LOCKED = typeof ROOM_LOCKED !== 'undefined' ? ROOM_LOCKED : new Set(['802 5TH AVE', '808 5TH AVE']);
  const NOT_DEST = /^(house|apartments|garage|shed|barn|farmhouse|school)$/;
  const GROWN = /taphouse|tavern|\bpub\b|saloon|liquor|off-sides|jack's|bar & grill|brew/i;
  let HOMES, DESTS;
  // the knobs (RT.P): outings a day (cumulative odds of 0, 1, 2, 3), stops per outing, minutes inside
  const P = (RT.P = {
    out: [0.1, 0.3, 0.6, 1],
    chain: [0.45, 0.8, 1],
    stay: [10, 45],
    vis: [0.15, 0.45, 0.8, 1], // visitors' trips downtown a day
    vstay: [4, 14],
    browse: [0.3, 0.75, 1], // downtown: strolls from shop to shop a day (cumulative odds of 0, 1, 2)
    browseWE: [0.05, 0.35, 1], // the same on Saturday and Sunday
    bmin: [45, 120], // a stroll's length, minutes
    bstay: [0.3, 1.5], // minutes in each shop on a stroll
  });
  // downtown Antigo's shopping blocks (Fifth Avenue from Lincoln to Superior and a block each side), in cells
  const CORE = [705, 912, 806, 1012];
  const nearCore = (p, m) =>
    p[0] > CORE[0] - m && p[0] < CORE[2] + m && p[1] > CORE[1] - m && p[1] < CORE[3] + m;
  let CORE_D = null;
  const coreDests = () =>
    CORE_D ||
    (CORE_D = [...DESTS.values()].flat().filter(b => door(b) && nearCore(b.door, 0) && b.type !== 'church'));
  const CORE_NB = new Map(); // a shop's neighbours a short walk away (6 to 30 cells)
  function coreNb(at) {
    const k = at[0] * 4096 + at[1];
    if (!CORE_NB.has(k))
      CORE_NB.set(
        k,
        coreDests().filter(b => dist(b.door, at) <= 30 && dist(b.door, at) >= 6)
      );
    return CORE_NB.get(k);
  }
  function init() {
    RT.ready = 1;
    clock();
    HOMES = grid();
    DESTS = grid();
    for (const b of BLD) {
      if (!b.door || b.gone) continue;
      if ((b.type === 'house' || b.type === 'apartments') && !b.name) put(HOMES, b.door[0], b.door[1], b);
      else if (b.name && b.enter && !NOT_DEST.test(b.type) && !LOCKED.has(b.addr))
        put(DESTS, b.door[0], b.door[1], b);
    }
    const used = new Map();
    for (const n of TF) {
      n.rpace = n.fl === 1 ? 1.2 : n.fl === 0 ? 0.8 : 0.9 + (n.seed % 5) * 0.05;
      const placeBound = n.env & STAY_ENV || n.fl === 4 || n.fl === 10;
      if (placeBound) {
        RT.stats.stayers++;
        continue;
      }
      let best = null,
        bd = 1e9;
      near(HOMES, n.hx, n.hy, HOME_R + 2, b => {
        const cap = b.type === 'apartments' ? 40 : 4;
        if ((used.get(b) || 0) >= cap) return;
        const dx = b.door[0] - n.hx,
          dy = b.door[1] - n.hy,
          d = dx * dx + dy * dy;
        if (d < bd && d <= HOME_R * HOME_R && door(b)) {
          bd = d;
          best = b;
        }
      });
      if (best) {
        used.set(best, (used.get(best) || 0) + 1);
        n.tw = 1; // a townie: lives at n.home
        n.home = best;
        RT.stats.townies++;
      } else if (n.env & (TFE.DOWNTOWN | TFE.LOT) && n.fl !== 0) {
        // nobody lives right here, downtown or in a lot: a visitor, who drives in, parks and walks to the shops
        n.tw = 2;
        RT.stats.visitors = (RT.stats.visitors || 0) + 1;
      } else {
        RT.stats.homeless++;
        RT.stats.stayers++;
      }
    }
  }
  // where a townie's outings start and end: the home's door, or for a visitor the parked car (off the stall, off the road)
  function anchor(n) {
    if (n._an !== undefined) return n._an;
    if (n.tw === 1) return (n._an = door(n.home));
    let a = null;
    for (let r = 0; r <= 4 && !a; r++)
      for (let dy = -r; dy <= r && !a; dy++)
        for (let dx = -r; dx <= r && !a; dx++)
          if (Math.max(Math.abs(dx), Math.abs(dy)) === r) {
            const c = cost(n.hx + dx, n.hy + dy);
            if (c === 1 || c === 3) a = [n.hx + dx, n.hy + dy];
          }
    return (n._an = a);
  }
  // the errands' destinations for one townie, nearest first (cached)
  function dests(n) {
    if (n._dl) return n._dl;
    const a = anchor(n),
      L = [];
    if (!a) return (n._dl = L);
    const [hx, hy] = a;
    for (const R of n.tw === 2 ? [DEST_R] : [DEST_R, DEST_R2]) {
      near(DESTS, hx, hy, R, b => {
        const d = Math.abs(b.door[0] - hx) + Math.abs(b.door[1] - hy);
        if (d <= R * 1.2 && d >= 3 && door(b) && !L.some(e => e.b === b)) L.push({ b, d });
      });
      if (L.length >= 3) break;
    }
    L.sort((a, c) => a.d - c.d);
    return (n._dl = L);
  }
  const kindOf = b => (typeof roomKind === 'function' ? roomKind(b) : 'shop');
  function kidOk(b) {
    const k = kindOf(b);
    return !GROWN.test(b.name) && !/^(bar|bank|office|garage|salon|court)$/.test(k) && b.type !== 'church';
  }
  // ---------- the day's plan ----------
  // hours an outing may start, by who it is and the day (weekday 1-5 vs weekend)
  function startHour(n, r, wd) {
    const we = wd === 0 || wd === 6;
    if (n.fl === 0) return we ? 9.5 + r() * 9.5 : 15.5 + r() * 3.5; // kids: after school, weekend days, home by 8
    if (n.fl === 7) return we ? 10 + r() * 10 : r() < 0.3 ? 7 + r() : 15 + r() * 5.5; // students
    if (n.fl === 1) return 8 + r() * 9; // old-timers keep the daylight hours
    const u = r(); // grown-ups: mostly late morning and the afternoon, a few early or in the evening
    return u < 0.12 ? 7 + r() * 2 : u < 0.5 ? 9 + r() * 4 : u < 0.88 ? 13 + r() * 5 : 18 + r() * 2.8;
  }
  const pickN = (u, cum) => cum.findIndex(c => u < c);
  const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  // an outing: {T: start of each leg, legs: [[x, y]...] per leg (found lazily), stops: buildings, delay, skip}
  // leg i walks from stop i-1 (or the anchor) to stop i (or back to the anchor); between legs they are inside
  function plan(n) {
    if (n._pd === RT.day) return n._pl;
    n._pd = RT.day;
    const out = (n._pl = []);
    if (!n.tw) return out;
    const L = dests(n),
      A = anchor(n);
    if (!L.length || !A) return out;
    const wd = RT.wd,
      vis = n.tw === 2,
      r = rng(hash(n.seed * 2654435761, RT.day * 97 + 13));
    const cnt = pickN(r(), vis ? P.vis : P.out);
    const want = [];
    // church on Sunday morning, for some of the grown-ups with a church within reach
    if (wd === 0 && n.fl !== 0 && !vis && r() < 0.35) {
      const c = L.find(e => e.b.type === 'church');
      if (c) want.push({ t0: (8 + r() * 2.5) * 3600, stops: [c.b], stays: [3000 + r() * 1800] });
    }
    const pool = L.filter(e => e.b.type !== 'church' && (n.fl !== 0 || kidOk(e.b)));
    for (let i = 0; i < cnt && pool.length; i++) {
      const k = vis ? 1 + pickN(r(), [0.2, 0.6, 1]) : 1 + pickN(r(), P.chain),
        stops = [],
        stays = [];
      for (let j = 0; j < k; j++) {
        // nearer places more often: a skewed pick along the nearest-first list
        const e = pool[Math.floor(Math.pow(r(), 1.8) * pool.length)];
        if (stops[stops.length - 1] === e.b) continue;
        stops.push(e.b);
        const [m0, m1] = vis ? P.vstay : P.stay;
        stays.push((m0 + r() * (m1 - m0)) * 60);
      }
      want.push({ t0: startHour(n, r, wd) * 3600, stops, stays });
    }
    // downtown strolls: in and out of the shops, a minute or so in each, mostly late morning to late afternoon
    if (nearCore(A, 45)) {
      const we = wd === 0 || wd === 6,
        nb = pickN(r(), we ? P.browseWE : P.browse);
      for (let i = 0; i < nb; i++) {
        const len = (P.bmin[0] + r() * (P.bmin[1] - P.bmin[0])) * 60,
          stops = [],
          stays = [];
        let at = nearCore(A, 0) ? A : null,
          used = 0;
        if (!at) {
          // from home, the walk in to the nearest shop first
          const c = coreDests().filter(b => n.fl !== 0 || kidOk(b));
          let best = null;
          for (const b of c) if (!best || dist(b.door, A) < dist(best.door, A)) best = b;
          if (!best) break;
          stops.push(best);
          stays.push((P.bstay[0] + r() * (P.bstay[1] - P.bstay[0])) * 60);
          at = best.door;
          used = dist(A, at) * n.rpace + stays[0];
        }
        while (used < len && stops.length < 60) {
          const opts = coreNb(at);
          let b = null;
          for (let tries = 0; tries < 5 && !b; tries++) {
            const c = opts[Math.floor(r() * opts.length)];
            if (c && c !== stops[stops.length - 1] && (n.fl !== 0 || kidOk(c))) b = c;
          }
          if (!b) break;
          stops.push(b);
          const st = (P.bstay[0] + r() * (P.bstay[1] - P.bstay[0])) * 60;
          stays.push(st);
          used += dist(at, b.door) * n.rpace + st;
          at = b.door;
        }
        // grown-ups now and then come down for supper or a drink in the evening instead
        const eve = n.fl !== 0 && n.fl !== 1 && r() < (we ? 0.15 : 0.1);
        // and on weekdays some stop in on the way to work, for coffee or the bank
        const early = !we && !eve && n.fl !== 0 && r() < 0.15;
        const h =
          n.fl === 0
            ? we
              ? 10 + r() * 7.5
              : 15.5 + r() * 2.5
            : eve
              ? 17.5 + r() * 3
              : early
                ? 7 + r() * 1.5
                : 9.5 + r() * 7.5;
        if (stops.length) want.push({ t0: h * 3600, stops, stays });
      }
    }
    want.sort((a, c) => a.t0 - c.t0);
    let free = 0;
    for (const w of want) {
      let t = Math.max(w.t0, free),
        at = A;
      const T = [],
        est = [];
      const pts = w.stops.map(b => door(b)).concat([A]);
      for (let i = 0; i < pts.length; i++) {
        T.push(t);
        const e = dist(at, pts[i]) * 1.3 * n.rpace + 4;
        est.push(e);
        t += e + (i < w.stays.length ? w.stays[i] : 0);
        at = pts[i];
      }
      if (n.fl === 0 && t > 20 * 3600) continue; // kids are home by eight
      if (t > 23 * 3600) continue;
      out.push({ T, est, pts, legs: pts.map(() => null), delay: pts.map(() => 0), skip: pts.map(() => 0) });
      free = t + 300;
    }
    return out;
  }
  // ---------- stayers: a window out of doors that fits what they do ----------
  function stayWin(n) {
    if (n._sd === RT.day) return n._sw;
    n._sd = RT.day;
    const r = rng(hash(n.seed * 40503 + 7, RT.day * 131 + 5)),
      wd = RT.wd,
      we = wd === 0 || wd === 6;
    let a = 0,
      len = 0,
      p = 0.55;
    const pickOf = W => W[Math.floor(r() * W.length)];
    switch (n.fl) {
      case 0: // kids
        len = 1 + r() * 1.5;
        a = we ? 9.5 + r() * (9.5 - len) : 15.5 + r() * Math.max(0.2, 19.5 - len - 15.5);
        p = 0.6;
        break;
      case 7: // students
        len = 1 + r() * 1.5;
        a = we ? 10 + r() * (10 - len) : 15 + r() * Math.max(0.2, 20.5 - len - 15);
        break;
      case 2: // joggers
        len = 0.75 + r() * 0.75;
        a = pickOf([6, 6.5, 16.5, 17, 17.5, we ? 10 : 7, we ? 11 : 18]) + r() * 0.75;
        break;
      case 3: // dog walkers
        len = 0.5 + r();
        a = pickOf([6.5, 7.5, 11.75, 16.5, 17.5, 18.5]) + r() * 0.75;
        p = 0.65;
        break;
      case 4: // anglers: early, or the late afternoon
        len = 2 + r() * 2;
        a = r() < 0.6 ? 5.5 + r() * 3 : 14 + r() * 2;
        p = 0.45;
        break;
      case 10: // birdwatchers, in the morning
        len = 1.5 + r() * 1.5;
        a = 6.5 + r() * 3.5;
        p = 0.45;
        break;
      case 1: // old-timers, in the daylight
        len = 1 + r() * 2;
        a = 9 + r() * (16 - len - 9);
        break;
      default:
        len = 1 + r() * 2;
        a = 8 + r() * (18 - len - 8);
    }
    let w = r() < p ? [a * 3600, (a + len) * 3600] : null;
    // a few downtown folks are out in the evening (the old night rule's "a few stay out, more downtown")
    if (n.env & TFE.DOWNTOWN && n.seed % 11 === 0) w = [19 * 3600 + r() * 3600, 23.5 * 3600];
    return (n._sw = w);
  }
  // ---------- paths: A* on the walking grid, sidewalks first ----------
  const COST = new Map(),
    TWW = TW * CPD;
  let STALLC = null;
  function stallCells() {
    STALLC = new Set();
    if (typeof STL === 'undefined') return;
    for (const s of STL) {
      const n = Math.ceil(Math.hypot(s.x2 - s.x1, s.y2 - s.y1) * 4) + 1;
      for (let i = 0; i <= n; i++) {
        const x = Math.floor(s.x1 + ((s.x2 - s.x1) * i) / n),
          y = Math.floor(s.y1 + ((s.y2 - s.y1) * i) / n);
        STALLC.add(y * TWW + x);
      }
    }
  }
  const probe = { rw: 1, probe: 1, x: 0, y: 0, hx: 0, hy: 0, seed: 0, env: 0, fl: 0 };
  function cost(x, y) {
    const k = y * TWW + x;
    let c = COST.get(k);
    if (c !== undefined) return c;
    if (!STALLC) stallCells();
    probe.x = probe.hx = x;
    probe.y = probe.hy = y;
    if (solidM(x, y) || !tfOut(probe)) c = 0;
    else if (typeof swRoadAt === 'function' && swRoadAt(x + 0.5, y + 0.5, 0)) c = 4;
    else if (STALLC.has(k))
      c = 25; // painted stalls: walk round them, and cross the street where none are painted
    else if (typeof TL !== 'undefined' && tAt(x, y) === TL.PARKING) c = 3;
    else c = 1;
    if (COST.size > 300000) COST.clear();
    COST.set(k, c);
    return c;
  }
  function astar(sx, sy, gx, gy, pad, cap, avoid) {
    const x0 = Math.min(sx, gx) - pad,
      y0 = Math.min(sy, gy) - pad,
      W = Math.max(sx, gx) + pad - x0 + 1,
      H = Math.max(sy, gy) + pad - y0 + 1;
    const N = W * H,
      g = new Float32Array(N).fill(1e9),
      from = new Int32Array(N).fill(-1),
      shut = new Uint8Array(N);
    const heap = [],
      hf = [];
    const push = (i, f) => {
      heap.push(i);
      hf.push(f);
      let j = heap.length - 1;
      while (j > 0) {
        const p = (j - 1) >> 1;
        if (hf[p] <= hf[j]) break;
        [heap[p], heap[j]] = [heap[j], heap[p]];
        [hf[p], hf[j]] = [hf[j], hf[p]];
        j = p;
      }
    };
    const pop = () => {
      const top = heap[0],
        li = heap.pop(),
        lf = hf.pop();
      if (heap.length) {
        heap[0] = li;
        hf[0] = lf;
        let j = 0;
        for (;;) {
          const a = 2 * j + 1,
            c = a + 1;
          let m = j;
          if (a < heap.length && hf[a] < hf[m]) m = a;
          if (c < heap.length && hf[c] < hf[m]) m = c;
          if (m === j) break;
          [heap[m], heap[j]] = [heap[j], heap[m]];
          [hf[m], hf[j]] = [hf[j], hf[m]];
          j = m;
        }
      }
      return top;
    };
    const s = (sy - y0) * W + (sx - x0),
      goal = (gy - y0) * W + (gx - x0);
    g[s] = 0;
    push(s, 0);
    let n = 0;
    while (heap.length && n++ < cap) {
      const i = pop();
      if (shut[i]) continue;
      shut[i] = 1;
      if (i === goal) break;
      const ux = i % W,
        uy = (i / W) | 0;
      for (let d = 0; d < 4; d++) {
        const vx = ux + (d === 0 ? 1 : d === 1 ? -1 : 0),
          vy = uy + (d === 2 ? 1 : d === 3 ? -1 : 0);
        if (vx < 0 || vy < 0 || vx >= W || vy >= H) continue;
        const j = vy * W + vx;
        if (shut[j]) continue;
        const ax = vx + x0,
          ay = vy + y0;
        let c = cost(ax, ay);
        if (!c) continue;
        if (avoid && j !== goal && avoid(ax, ay)) continue;
        const ng = g[i] + c;
        if (ng < g[j]) {
          g[j] = ng;
          from[j] = i;
          push(j, ng + Math.abs(ax - gx) + Math.abs(ay - gy));
        }
      }
    }
    if (from[goal] < 0 && goal !== s) return null;
    const out = [];
    for (let i = goal; i >= 0; i = from[i]) {
      out.push([(i % W) + x0, ((i / W) | 0) + y0]);
      if (i === s) break;
    }
    return out.reverse();
  }
  const npcCell = (x, y) => typeof NPCS !== 'undefined' && NPCS.some(m => m.x === x && m.y === y);
  function pathFor(n, o, i) {
    const a = i ? o.pts[i - 1] : anchor(n),
      b = o.pts[i];
    RT.stats.paths++;
    const q = astar(a[0], a[1], b[0], b[1], 14, 14000, npcCell);
    if (!q || q.length < 2) RT.stats.fails++;
    o.legs[i] = q && q.length >= 2 ? q : []; // a walk with no way through is not made today
  }
  // ---------- where a townie is now ----------
  // returns {o, leg, k} while walking (k: cells along the leg by the clock), else null (indoors)
  function walkNow(n) {
    const t = RT.sec;
    for (const o of plan(n)) {
      if (t < o.T[0]) return null;
      for (let i = 0; i < o.T.length; i++) {
        if (t < o.T[i]) return null; // inside, between legs
        const len = o.legs[i] ? o.legs[i].length - 1 : o.est[i] / n.rpace,
          k = (t - o.T[i]) / n.rpace - o.delay[i];
        if (k < len) return { o, leg: i, k };
      }
    }
    return null;
  }
  // ---------- per frame: keep the walkers near the camera walking ----------
  let lastT = 0,
    lastScan = -1e9,
    scanKey = '',
    lastCam = null;
  const NB = 18; // cells of neighbourhood around the screen that walkers live in
  function inNB(x, y) {
    const cx = camX,
      cy = camY;
    return x > cx - NB && x < cx + SW / T + NB && y > cy - NB && y < cy + SH / T + NB;
  }
  function onScreen(x, y) {
    return x > camX - 1.5 && x < camX + SW / T + 1.5 && y > camY - 1.5 && y < camY + SH / T + 2.5;
  }
  // the scan is spread over frames (a few ms each), so a phone never stalls on it
  let SL = null,
    SI = 0,
    SF = false;
  function scan(fresh) {
    const cx = Math.floor(camX + SW / T / 2),
      cy = Math.floor(camY + SH / T / 2),
      R = DEST_R2 + HOME_R + NB;
    SL = [];
    SI = 0;
    SF = fresh;
    tfIn0(cx - R, cy - R, cx + R, cy + R, n => {
      if (n.tw) SL.push(n);
    });
  }
  function scanStep(until) {
    while (SL && SI < SL.length) {
      if ((SI & 15) === 0 && performance.now() > until) return;
      scanOne(SL[SI++], SF);
    }
    SL = null;
  }
  function scanOne(n, fresh) {
    {
      if (n.rw) return;
      const w = walkNow(n);
      if (!w) return;
      const tr = w.o;
      if (tr.skip[w.leg]) return;
      const a = w.leg ? tr.pts[w.leg - 1] : anchor(n),
        b = tr.pts[w.leg];
      // the walk's box must touch the camera's neighbourhood
      if (
        Math.max(a[0], b[0]) < camX - NB ||
        Math.min(a[0], b[0]) > camX + SW / T + NB ||
        Math.max(a[1], b[1]) < camY - NB ||
        Math.min(a[1], b[1]) > camY + SH / T + NB
      )
        return;
      if (!tr.legs[w.leg]) {
        if (!RT.q.some(e => e.o === tr && e.leg === w.leg)) RT.q.push({ n, o: tr, leg: w.leg });
        return;
      }
      const L = tr.legs[w.leg];
      if (!L.length) return;
      const i = Math.max(0, Math.min(L.length - 1, Math.floor(w.k)));
      const [x, y] = L[i];
      if (!inNB(x, y)) return;
      // nobody pops up in plain sight: a walk first seen mid-screen stays unseen (unless the view itself just opened)
      if (!fresh && onScreen(x, y) && i > 0) {
        tr.skip[w.leg] = 1;
        return;
      }
      if (G && G.x === x && G.y === y) return;
      if (tfAt(x, y)) return;
      start(n, tr, w.leg, i);
    }
  }
  function start(n, tr, leg, i) {
    const L = tr.legs[leg];
    n.rw = 1;
    n.rt = tr;
    n.rl = leg;
    n.ri = i;
    n.x = L[i][0];
    n.y = L[i][1];
    n.t = 0;
    n.mx = n.my = 0;
    n.talking = false;
    if (i === 0) RT.stats.outDoor = (RT.stats.outDoor || 0) + 1;
    RT.act.push(n);
  }
  function stop(n) {
    n.rw = 0;
    n.rt = null;
    n.t = 0;
    n.mx = n.my = 0;
    n.x = n.hx;
    n.y = n.hy;
    n.talking = false;
  }
  function blockedBy(x, y, self) {
    if (G && G.x === x && G.y === y) return 'g';
    if (npcCell(x, y)) return 'n';
    const o = tfAt(x, y);
    return o && o !== self ? o : null;
  }
  function stepWalkers(dt) {
    const keep = [];
    for (const n of RT.act) {
      const tr = n.rt,
        leg = n.rl,
        L = tr.legs[leg];
      if (n.t > 0) {
        n.t = Math.max(0, n.t - dt / n.rpace);
        if (n.t <= 0) n.mx = n.my = 0;
      }
      let gone = false;
      if (n.t <= 0) {
        if (
          n.talking ||
          (G && Math.abs(G.x - n.x) + Math.abs(G.y - n.y) <= 1 && typeof DLG !== 'undefined' && DLG)
        ) {
          tr.delay[leg] += dt / n.rpace; // paused for a talk
        } else {
          const t = RT.sec,
            k = (t - tr.T[leg]) / n.rpace - tr.delay[leg];
          if (n.ri >= L.length - 1)
            gone = true; // at the door: in they go
          else if (k >= n.ri + 1) {
            const [nx, ny] = L[n.ri + 1];
            const who = blockedBy(nx, ny, n);
            if (who) {
              tr.delay[leg] += dt / n.rpace;
              n._wt = (n._wt || 0) + dt;
              // two walkers meeting head on: after a moment one steps aside to let the other by;
              // somebody standing still in the way: after a few seconds, walk round them
              // (and if it is you standing there, they wait a while longer before going round)
              if (who !== 'g') {
                const head =
                  who.rw &&
                  who.rt &&
                  (who.rt.legs[who.rl][who.ri + 1] || [])[0] === n.x &&
                  who.rt.legs[who.rl][who.ri + 1][1] === n.y;
                if (head && n._wt > 1.2) sidestep(n, L, nx - n.x, ny - n.y);
                else if (n._wt > 3) detour(n, L);
              } else if (n._wt > 5 && !n.talking) detour(n, L);
            } else {
              n._wt = 0;
              const ax = nx - n.x,
                ay = ny - n.y;
              n.x = nx;
              n.y = ny;
              n.mx = -ax;
              n.my = -ay;
              n.t = 1;
              n.ri++;
              if (ax) n.flip = ax < 0 ? 1 : 0;
              // far behind the clock (long hidden pauses): catch up quietly while out of sight
              if (k > n.ri + 4 && !onScreen(n.x, n.y)) tr.delay[leg] += k - n.ri - 1;
            }
          }
        }
      }
      if (gone || !inNB(n.x, n.y)) {
        if (gone) {
          tr.skip[leg] = 1; // this leg is done for the day
          RT.stats.inDoor = (RT.stats.inDoor || 0) + 1;
        }
        stop(n);
        continue;
      }
      keep.push(n);
    }
    RT.act = keep;
  }
  function detour(n, L) {
    n._wt = 0;
    for (const ahead of [3, 5, 8]) {
      const j = Math.min(L.length - 1, n.ri + ahead),
        [gx, gy] = L[j];
      if (j <= n.ri + 1 || blockedBy(gx, gy, n)) continue;
      const p = astar(n.x, n.y, gx, gy, 3, 500, (x, y) => !!blockedBy(x, y, n));
      if (!p || p.length < 2) continue;
      L.splice(n.ri, j - n.ri + 1, ...p); // each leg is its own array, so only this walk changes
      return;
    }
  }
  function sidestep(n, L, dx, dy) {
    const x = n.x,
      y = n.y;
    let best = null,
      bc = 99;
    for (const [sx, sy] of [
      [x + dy, y + dx],
      [x - dy, y - dx],
    ]) {
      const c = cost(sx, sy);
      if (!c || c === 25 || blockedBy(sx, sy, n) || c >= bc) continue;
      best = [sx, sy];
      bc = c;
    }
    if (!best) return;
    n._wt = 0;
    L.splice(n.ri + 1, 0, best, [x, y]); // step aside, let them by, step back
  }
  function update() {
    if (!RT.ready) init();
    clock();
    const now = performance.now(),
      dt = Math.min(0.25, Math.max(0, (now - lastT) / 1000));
    lastT = now;
    if (typeof G === 'undefined' || !G || G.inside) return;
    // a jump of the camera (a new game, a load, a teleport) opens a fresh view
    const fresh = !lastCam || Math.abs(camX - lastCam[0]) > 12 || Math.abs(camY - lastCam[1]) > 12;
    lastCam = [camX, camY];
    if (fresh) {
      for (const n of RT.act) stop(n);
      RT.act = [];
      RT.q = [];
    }
    const key = Math.floor(camX / 6) + ',' + Math.floor(camY / 6);
    if (fresh || key !== scanKey || now - lastScan > 1000) {
      scan(fresh || now - RT.fresh < 1500);
      scanKey = key;
      lastScan = now;
    }
    if (fresh) RT.fresh = now;
    scanStep(now + 3);
    // a few paths a frame, within a few ms
    for (let i = 0; i < 3 && RT.q.length && (i === 0 || performance.now() < now + 5); i++) {
      const e = RT.q.shift();
      if (!e.o.legs[e.leg]) pathFor(e.n, e.o, e.leg);
      if (RT.q.length === 0) lastScan = 0; // rescan to place the newly pathed
    }
    stepWalkers(dt);
  }
  RT.fresh = 0;
  // ---------- hooks ----------
  const tfIn0 = tfIn;
  extend('tfIn', function (next, x0, y0, x1, y1, fn) {
    if (!RT.ready) init();
    const own = RT.skip;
    RT.skip = 0;
    next(x0, y0, x1, y1, n => {
      if (!n.tw) fn(n);
    });
    if (!own)
      for (const n of RT.act)
        if (n.rw && n.x >= x0 - 1 && n.x <= x1 + 1 && n.y >= y0 - 1 && n.y <= y1 + 1) fn(n);
  });
  extend('tfOut', function (next, n) {
    if (!n) return next(n);
    if (n.probe) return true;
    if (n.tw) return !!n.rw;
    if (!RT.ready) init();
    // a stayer whose spot is on a road or a painted stall stays home (no one stands in the street)
    if (n._rd === undefined) n._rd = cost(n.hx, n.hy) === 4 || cost(n.hx, n.hy) === 25 ? 1 : 0;
    if (n._rd) return false;
    const w = stayWin(n);
    return !!w && RT.sec >= w[0] && RT.sec < w[1];
  });
  extend('tfUpdate', function (next) {
    RT.skip = 1;
    next();
    RT.skip = 0;
    // a stayer idling about does not step off the curb into the road or onto a stall: that step is taken back
    if (typeof G !== 'undefined' && G && !G.inside)
      tfIn0(
        Math.floor(camX) - 3,
        Math.floor(camY) - 3,
        Math.ceil(camX + SW / T) + 3,
        Math.ceil(camY + SH / T) + 3,
        n => {
          if (n.tw || n.t !== 1 || !(n.mx || n.my)) return;
          const c = cost(n.x, n.y);
          if (c !== 4 && c !== 25) return;
          n.x += n.mx;
          n.y += n.my;
          n.t = 0;
          n.mx = n.my = 0;
        }
      );
    update();
  });
  // a walker away from home speaks from the nearest townsfolk spot to where they stand
  const CTX = ['s1', 's2', 'pi', 'pd', 'inP', 'env', 'hx', 'hy', 'wat', 'topic'];
  extend('tfTalk', function (next, n) {
    if (!n || !n.rw) return next(n);
    let best = null,
      bd = 1e9;
    for (const r of [16, 48]) {
      tfIn0(n.x - r, n.y - r, n.x + r, n.y + r, m => {
        const d = (m.hx - n.x) ** 2 + (m.hy - n.y) ** 2;
        if (d < bd) {
          bd = d;
          best = m;
        }
      });
      if (best) break;
    }
    if (!best) return next(n);
    const save = CTX.map(k => n[k]);
    for (const k of CTX) n[k] = best[k];
    try {
      return next(n);
    } finally {
      CTX.forEach((k, i) => (n[k] = save[i]));
    }
  });
  RT.walkNow = walkNow;
  RT.dests = dests;
  RT.astar = astar;
  RT.pathFor = pathFor;
  RT.cost = cost;
  RT.plan = plan;
  RT.door = door;
  RT.init = () => RT.ready || init();
})();
