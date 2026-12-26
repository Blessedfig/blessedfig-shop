'use strict';
// =====================================================================
//  DRAFT r24-eve-town · "Christmas Eve in town" (game bots, round 24, Dec 24, 2026). Hidden: loads only with
//  ?draft=r24-eve-town. Everything here happens on December 24 only (the real clock, or &date=2026-12-24 with &hour=),
//  and nothing on any other day except one thing on Christmas Day: the Fig Tree is shut (its door's card, locked). No countdown, nothing announced, nothing that asks you back: found, not explained.
//
//  1. FIFTH AVENUE ON THE EVE (the 700 and 800 blocks). A busier late morning: last-minute shoppers on both sidewalks,
//     bags and wrapped boxes, a parent and a kid, people stopping at a window, going in a door, coming out of one.
//     From about three the shops close early: three shopkeepers step out and lock up, and every closed shop's door shows
//     a small hung card in its glass (no words on it; the door says it). The door is locked if you try it. The Fig Tree
//     is left as it is (a question for Christian), and so are the bars, the theatre, the laundromat and the resale shop
//     that shares the shopkeeper's first name.
//  2. THE WALK TO CHURCH. Families walk from Fifth up and down Clermont and Superior to the churches already in the game's
//     data near the corner (628 Clermont, St. Ambrose Episcopal at 502 Clermont, Christ Central at 630 Superior), in the
//     last twenty minutes before four (about 3:41-3:58) and before a late service (about 10:09-10:27), and home again
//     after (about 5:00-5:18 and 11:27-11:42). Each walk lasts about a minute. No church is named on screen by this
//     draft and none is set above another; each gets families and a lit door.
//  3. DUSK. From about four, every church door glows warm on the snow, and the shop windows on Fifth stay lit till ten.
//     A faint, far church bell rings once at dusk, if the game's sound is on (three slow strikes).
//  4. THE WARM COUNTERWEIGHT (by an act, not a speech):
//     - At each of the three churches by the corner alike, after the four o'clock lets out (4:57-6:45 pm), someone at the open
//       door: coffee downstairs. Go in a while (a still of a church basement), sit, and be let go: "Go on home now. Merry
//       Christmas." No church is set above the others: the same greeter, the same lines, the same still, at each one's own door.
//       Every invitation in this draft opens on "no" (the cursor starts on "Not tonight" / "Not now").
//     - In the Fig Tree from four on, Christian (the existing shopkeeper character; every word a marked stand-in, nothing of
//       his real life) is closing up, and there's a chair by the register. Sit a minute; he lets you go.
//  5. THE LONELY FIGURES, a small beat each, without rewriting their stories (both read only through their drafts' own
//     hooks: r16's DRAFT_R16_STORY_SHADOW.state(), r19's dialog; never their storage):
//     - The man with the pencil in Kingsbury Park (r16-story-shadow), at half past seven: a neighbour brings him a covered
//       plate, sets it down by his boots and goes. It stays there the rest of the night. Talk to him and you see it.
//     - The young man at the grey shelf (r19-story-a): on the Eve his phone lights up once. His mom is outside.
//  RULES KEPT: no image file; all art in code (1 px #1a1410 ink, flat fills, no text or logos). No save data and no
//  localStorage: nothing is written anywhere, and the player's save and position are never touched. Every line of text in
//  this file is a STAND-IN for Christian to rewrite, marked "(Stand-in.)" (which the game strips in view) and listed in
//  r24-eve-town.md. Everyone is invented and unnamed.
// =====================================================================
const DRAFT_R24_EVE_TOWN = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof RT !== 'object' || !RT || typeof TF === 'undefined' || typeof MODES === 'undefined')
    return null;
  const D = (window.DRAFT_R24_EVE_TOWN = { err: '', on: 0, bell: 0, sat: {}, figs: null });
  const note = e => (D.err = String(e && e.stack ? e.stack : e));
  const K = '#1a1410',
    H = 3600;
  const SI = s => (/Stand-in/.test(s) ? s : s + ' (Stand-in.)');
  const sa = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', SI(l)] : [l[0], SI(l[1])])), then);

  // ------------------------------------------------------------------ the clock: Antigo's, with the living town's preview
  // r19-world-a (public) turns &date= and &hour= into a shift on Date.now; the same shift is read here, so the preview and
  // the real clock agree with the townsfolk. Works indoors too (the Fig Tree), where the townsfolk clock doesn't run.
  let CK = { t: -1e12, mo: 0, dd: 0, hr: 0 };
  let FMT = null;
  function clock() {
    const now = Date.now();
    if (now - CK.t < 300) return CK;
    const sh = (window.DRAFT_R19_WORLD_A && +window.DRAFT_R19_WORLD_A.shift) || 0;
    try {
      FMT =
        FMT ||
        new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false });
      const p = FMT.formatToParts(new Date(now + sh)),
        g = k => +p.find(x => x.type === k).value;
      CK = { t: now, mo: g('month'), dd: g('day'), hr: (g('hour') % 24) + g('minute') / 60 + (g('second') + (((now + sh) % 1000) + 1000) % 1000 / 1000) / 3600 }; // with the milliseconds, so sec() never steps back
    } catch (e) {
      const d = new Date(now + sh);
      CK = { t: now, mo: d.getMonth() + 1, dd: d.getDate(), hr: d.getHours() + d.getMinutes() / 60 + (d.getSeconds() + d.getMilliseconds() / 1000) / 3600 };
    }
    return CK;
  }
  const eve = () => {
    const c = clock();
    return c.mo === 12 && c.dd === 24;
  };
  const hr = () => clock().hr;
  // Christmas Day: the Fig Tree is shut (Christian, Dec 24: open on Christmas Eve, "but not day"). Only its door changes.
  const xmas = () => {
    const c = clock();
    return c.mo === 12 && c.dd === 25;
  };
  D.xmas = xmas;
  const sec = () => clock().hr * H + ((Date.now() - CK.t) / 1000); // smooth between clock reads
  const outdoors = () => mode === 'walk' && typeof G !== 'undefined' && G && !G.inside;
  // the corner and what's round it: Fifth from 700 to 822, Clermont and Superior from Third-ish to Fourth-ish
  const AREA = [696, 912, 826, 1000];
  const near = () =>
    typeof camX !== 'undefined' && camX + SW / T > AREA[0] && camX < AREA[2] && camY + SH / T > AREA[1] && camY < AREA[3];
  const live = () => eve() && outdoors() && near();

  // ------------------------------------------------------------------ the places (found in the game's own data)
  const NROW = 955, // north sidewalk of Fifth (the even side's shop doors open onto it; the curb is at 956)
    SROW = 961; // south sidewalk (the odd side's doors open onto 961)
  const X0 = 700,
    X1 = 822;
  const onFifth = b => b && b.door && !b.gone && b.door[0] >= X0 && b.door[0] <= X1 && (b.door[1] === 955 || b.door[1] === 962);
  const BAR = /\b(bar|grill|tavern|pub|lounge)\b/i;
  // left as they are too: the theatre (its own room), the laundromat (likely open anyway), and the resale shop whose name
  // shares the shopkeeper's first name (nothing here should read as being about him)
  const KEEP_OPEN = /\b(theat(re|er)|laundry|laundromat|christian)/i;
  let SHOPS = null; // stores on Fifth that close early: {b, out: [x, y], side: 'n'|'s', at (hours)}
  function shops() {
    if (SHOPS) return SHOPS;
    SHOPS = [];
    for (const b of BLD) {
      if (!onFifth(b) || b.type !== 'store' || BAR.test(b.name || '') || KEEP_OPEN.test(b.name || '')) continue;
      const side = b.face === 'S' ? 'n' : b.face === 'N' ? 's' : null;
      if (!side) continue;
      SHOPS.push({ b, side, out: side === 'n' ? [b.door[0], 955] : [b.door[0], 961], at: 15 + (hash(b.id, 2412) % 25) / 60 });
    }
    return SHOPS;
  }
  const CHURCH = {}; // key -> {b, door: the cell outside it}
  function churches() {
    if (CHURCH.done) return CHURCH;
    CHURCH.done = 1;
    const find = (addr, nm) => BLD.find(b => b.type === 'church' && b.door && !b.gone && (b.addr || '') === addr && (nm == null || (b.name || '') === nm));
    for (const [k, a] of [
      ['c628', '628 CLERMONT ST'],
      ['amb', '502 CLERMONT ST'],
      ['cc', '630 SUPERIOR ST'],
    ]) {
      const b = find(a);
      if (b) CHURCH[k] = { b, door: (typeof outsideDoorM === 'function' && outsideDoorM(b)) || [b.door[0] + 1, b.door[1]] };
    }
    return CHURCH;
  }
  const ALL_CHURCHES = () => BLD.filter(b => b.type === 'church' && b.door && !b.gone);
  let CHURCH_LIST = null;

  // ------------------------------------------------------------------ people (the game's own townsfolk sheets, drawTf)
  let CTX0 = null;
  function ctx0() {
    if (CTX0) return CTX0;
    let best = null;
    for (const n of TF)
      if (n.s1 >= 0 && Math.abs(n.hy - 958) < 6 && Math.abs(n.hx - 757) < 20 && (!best || Math.abs(n.hx - 757) < Math.abs(best.hx - 757))) best = n;
    CTX0 = best || { s1: -1, s2: -1, pi: -1, pd: 0, inP: -1, env: 0, hx: 757, hy: 958, wat: 0, topic: '' };
    return CTX0;
  }
  const FL = { kid: 0, adult: 8, elder: 1 };
  function person(id, age, base, home) {
    const c = ctx0();
    const n = {
      tf: 1,
      r24: id,
      id: 'r24-' + id,
      fl: FL[age] != null ? FL[age] : 8,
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
      age,
      delay: 0,
    };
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
    return n;
  }
  const path = (a, b) => {
    if (!a || !b || !RT.astar) return null;
    const p = RT.astar(a[0], a[1], b[0], b[1], 14, 14000, null);
    return p && p.length >= 2 ? p.map(c => [c[0], c[1]]) : null;
  };
  const rep = (c, k) => Array.from({ length: Math.max(0, k) }, () => c.slice());
  const line = (a, b) => {
    // a straight walk along a row or a column (sidewalks are open cells all the way along)
    const L = [a.slice()];
    let [x, y] = a;
    while (x !== b[0] || y !== b[1]) {
      if (x !== b[0]) x += Math.sign(b[0] - x);
      else y += Math.sign(b[1] - y);
      L.push([x, y]);
    }
    return L;
  };

  // A plan: {t0 (sec of day), L (cells; a repeat is a second stood still), pace (sec per cell), carry(i), faceAt(i), say}
  function place(f, s) {
    const p = f.plan;
    if (!p || !p.L || p.L.length < 2) return null;
    const k = (s - p.t0) / p.pace - f.delay;
    if (k < 0 || k > p.L.length - 1) return null;
    const i = Math.floor(k),
      fr = k - i,
      a = p.L[i],
      b = p.L[Math.min(p.L.length - 1, i + 1)];
    const moving = a[0] !== b[0] || a[1] !== b[1];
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
    const face = p.faceAt ? p.faceAt(i) : null;
    if (f.t === 0) {
      f._f = f.flip;
      if (face) f._d = face;
    }
    p.i = i;
    return p;
  }

  // ------------------------------------------------------------------ the day's people (built once, for Dec 24)
  // (Stand-in.) every line below; the speaker names too
  const LINES = {
    shop: [
      ['Someone with a shopping bag', 'Last thing on my list. I say that every year.'],
      ['Someone with a shopping bag', 'Forgot tape. Every year, the tape.'],
      ['Someone carrying a wrapped box', 'Wrapped it in the store so I can’t change my mind.'],
      ['An older person, not hurrying', 'I like it now, with everybody rushing. I’m done. I just walk.'],
      ['Someone with a shopping bag', 'They’re closing at three. I’ve got till three.'],
      ['Someone hurrying along', 'I just have to pick one thing up. One thing.'],
    ],
    shopKid: [
      ['A kid holding a parent’s sleeve', 'We’re getting Grandpa socks. He always says he wants socks.'],
      ['A kid holding a parent’s sleeve', 'I already know what I’m getting. I’m not supposed to know.'],
    ],
    keeper: [['A shopkeeper with keys', 'Locking up at three, same as every year. Home for supper.']],
    go4: {
      adult: ['Someone with their family', 'Four o’clock’s the one with all the little kids. It’s loud. It’s the best one.'],
      kid: ['A kid in a snowsuit', 'I was a sheep last year. This year I’m a star. I have to hold it up the whole time.'],
      elder: ['A grandparent in a church coat', 'Same pew sixty years. They know to leave it for us.'],
    },
    goLate: {
      adult: ['Someone with their family', 'We go to the late one. Then home, and nobody opens anything till morning.'],
      kid: ['A kid in a snowsuit', 'I get to stay up. I’m not even tired. I’m a little tired.'],
      elder: ['A grandparent in a church coat', 'My mother never missed the late one. So I don’t.'],
    },
    home: {
      adult: ['Someone with their family', 'Home now. I hope somebody remembered the oven.'],
      kid: ['A kid in a snowsuit', 'Now we get to open ONE. Mom said one.'],
      elder: ['A grandparent in a church coat', 'Good to see the place full. Merry Christmas.'],
    },
    chat: [
      ['Someone outside the church', 'Did you see the little one? Waved at her grandma the whole time.'],
      ['Someone outside the church', 'Every year I say I’ll bring the bars, and every year somebody already did.'],
    ],
    plate: [
      ['A neighbour with a covered plate', 'My sister makes enough for the whole block. He’s out here every night, so.'],
      ['A neighbour with a covered plate', 'He’ll say he isn’t hungry. He’ll eat it after I’m round the corner.'],
    ],
  };
  const FIGS = { list: [], made: 0 };
  function make() {
    if (FIGS.made) return FIGS.list;
    FIGS.made = 1;
    if (!RT.ready && !RT.astar) {
      FIGS.made = 0;
      return FIGS.list;
    }
    const out = FIGS.list;
    let seq = 0;
    const add = (age, base, plan, talk) => {
      const f = person('p' + seq++, age, base, plan.L[0]);
      f.plan = plan;
      f.talk = talk;
      out.push(f);
      return f;
    };
    try {
      keepers(add);
    } catch (e) {
      note(e);
    }
    try {
      churchgoers(add);
    } catch (e) {
      note(e);
    }
    try {
      hall(add);
    } catch (e) {
      note(e);
    }
    try {
      plate(add);
    } catch (e) {
      note(e);
    }
    D.figs = out;
    return out;
  }

  // 1. last-minute shoppers, about one every five seconds from half past nine to half past two (most from 10:20 to 1:10).
  //    Made lazily, a slot at a time, as the clock reaches it (a slot is 5 s; one shopper, sometimes with a kid).
  const SHOP_T = [9.6 * H, 14.4 * H],
    SLOT = 5;
  const SHOPC = new Map();
  function shopSlot(k) {
    if (SHOPC.has(k)) return SHOPC.get(k);
    const out = [];
    SHOPC.set(k, out);
    const s = SHOP_T[0] + k * SLOT;
    if (s < SHOP_T[0] || s >= SHOP_T[1]) return out;
    const S = shops();
    const h = s / H,
      w = h < 10.3 ? (h - 9.6) / 0.7 : h > 13.2 ? (14.4 - h) / 1.2 : 1;
    const u = q => (hash(k * 13 + q, 2424) % 1000) / 1000;
    if (u(1) > w) return out;
    const north = u(2) < 0.75, // the south walk is mostly behind the roofs in this view
      row = north ? NROW : SROW,
      east = u(3) < 0.5;
    const doors = S.filter(o => o.side === (north ? 'n' : 's'));
    const kind = u(4) < 0.4 ? 'pass' : u(4) < 0.7 ? 'in' : 'out';
    const age = u(5) < 0.22 ? 'elder' : 'adult';
    const carry = kind === 'in' ? (u(6) < 0.4 ? 'bag' : null) : u(6) < 0.45 ? 'bag' : u(6) < 0.72 ? 'box' : null;
    const pace = age === 'elder' ? 1.5 + u(7) * 0.25 : 1.15 + u(7) * 0.35; // an older person doesn't hurry
    let L;
    const end = east ? X1 : X0;
    if (kind === 'pass' || !doors.length) {
      const a = [east ? X0 + Math.floor(u(8) * 30) : X1 - Math.floor(u(8) * 30), row],
        b = [end, row];
      L = line(a, b);
      // a stop at a window on the way
      const at = Math.floor(L.length * (0.3 + u(9) * 0.4));
      L.splice(at, 0, ...rep(L[at], 4 + Math.floor(u(10) * 5)));
    } else {
      const d = doors[Math.floor(u(8) * doors.length)];
      const step = d.out; // the cell before the door
      if (kind === 'in') {
        L = line([east ? X0 : X1, row], [step[0], row]);
        if (step[1] !== row) L.push(step.slice());
        L.push(...rep(step, 2));
      } else {
        L = [step.slice(), step.slice()];
        if (step[1] !== row) L.push([step[0], row]);
        L.push(...line([step[0], row], [end, row]).slice(1));
      }
    }
    const mk = (a, base, plan, talk) => {
      const f = person('s' + k + a, a, base, plan.L[0]);
      f.plan = plan;
      f.talk = talk;
      f.why = 'shop';
      out.push(f);
      return f;
    };
    // the line goes by who it is and what they carry (an older person never hurries; a box is a box; a bag is a bag)
    const SH = LINES.shop,
      talk = age === 'elder' ? SH[3] : carry === 'box' ? SH[2] : carry === 'bag' ? SH[[0, 1, 4][k % 3]] : SH[5];
    const lead = mk(age, 31000 + k * 17, { t0: s, L, pace, carry: () => carry }, talk);
    // now and then a kid along with them, always one cell behind (never on the parent's cell, even at a window stop)
    if (age === 'adult' && u(11) < 0.18) {
      const KL = [];
      let j0 = -1;
      for (let i = 0; i < L.length; i++) {
        let b = null;
        for (let j = i - 1; j >= 0; j--)
          if (L[j][0] !== L[i][0] || L[j][1] !== L[i][1]) {
            b = L[j];
            break;
          }
        if (!b) continue; // the parent hasn't moved yet: the kid isn't out yet
        if (j0 < 0) j0 = i;
        KL.push(b.slice());
      }
      KL.push(L[L.length - 1].slice()); // and last into the door (or off the end of the street) after the parent
      if (j0 >= 0 && KL.length >= 2) {
        const kid = mk('kid', 52000 + k * 29, { t0: s + j0 * pace, L: KL, pace, carry: () => null }, LINES.shopKid[k % LINES.shopKid.length]);
        kid.g = lead.g = { delay: 0 }; // held together: a talk to either holds both
      }
    }
    return out;
  }
  function shoppersNow(s) {
    if (s < SHOP_T[0] - 5 || s > SHOP_T[1] + 300) return [];
    const k1 = Math.floor((s - SHOP_T[0]) / SLOT),
      k0 = k1 - 60; // nobody's walk lasts five minutes
    const out = [];
    for (let k = Math.max(0, k0); k <= k1; k++) out.push(...shopSlot(k));
    for (const k of SHOPC.keys()) if (k < k0 - 2) SHOPC.delete(k);
    return out;
  }
  // 2. three shopkeepers lock up (the even side's doors face you); every closed door shows its card from then on
  function keepers(add) {
    const S = shops().filter(o => o.side === 'n' && o.b.name);
    const fig = BLD[TOWN.fig];
    S.sort((a, b) => Math.abs(a.b.door[0] - fig.door[0]) - Math.abs(b.b.door[0] - fig.door[0]));
    S.slice(0, 3).forEach((o, i) => {
      const st = o.out,
        end = o.b.door[0] < fig.door[0] ? X0 : X1;
      const L = [st.slice()].concat(rep(st, 9), [[st[0], NROW]], line([st[0], NROW], [end, NROW]).slice(1));
      o.keeper = 1;
      const f = add(i === 1 ? 'elder' : 'adult', 71000 + i * 101, { t0: o.at * H - 10, L, pace: 1.1, faceAt: j => (j < 10 ? 'up' : null), carry: () => null }, LINES.keeper[0]);
      f.why = 'keeper';
    });
  }
  // 3. families to church and home again (4 pm, the late service), to each of the three churches near the corner
  const FAMS = [
    ['adult', 'adult', 'kid'],
    ['adult', 'kid', 'kid'],
    ['elder', 'adult', 'kid'],
    ['elder', 'elder'],
    ['adult', 'adult', 'kid', 'kid'],
    ['adult', 'kid'],
  ];
  function churchgoers(add) {
    const C = churches(),
      keys = ['c628', 'amb', 'cc'].filter(k => C[k]);
    if (!keys.length) return;
    const starts = [
      [708, NROW],
      [716, SROW],
      [730, NROW],
      [742, SROW],
      [764, NROW],
      [776, SROW],
      [796, NROW],
      [810, SROW],
      [820, NROW],
      [704, SROW],
    ];
    const trip = (n, arrive0, arrive1, kind, k0) => {
      for (let i = 0; i < n; i++) {
        const u = q => (hash(k0 + i * 7 + q, 2431) % 1000) / 1000;
        const ck = keys[i % keys.length],
          c = C[ck];
        const st = starts[(i * 3 + k0) % starts.length];
        const fam = FAMS[(i + k0) % FAMS.length];
        let P = kind === 'home' ? path(c.door, st) : path(st, c.door);
        if (!P) continue;
        const arrive = (arrive0 + (arrive1 - arrive0) * u(1)) * H;
        const t0 = kind === 'home' ? arrive : arrive - P.length * 1.05;
        if (kind === 'home') P = rep(P[0], 2).concat(P);
        const set = kind === 'home' ? LINES.home : kind === 'late' ? LINES.goLate : LINES.go4;
        const g = { delay: 0 }; // a family is held together
        fam.forEach((age, j) => {
          const f = add(age, 81000 + k0 * 1000 + i * 37 + j * 5, { t0: t0 + j * 1.05, L: P, pace: 1.05, carry: () => null }, set[age]);
          f.why = kind;
          f.church = ck;
          f.g = g;
        });
      }
    };
    // (each walk lasts about a minute, so the arrivals are packed into the last quarter hour or so before each service:
    // enough that a family or two is always somewhere on Fifth or Clermont then)
    trip(30, 15.68, 15.97, 'go4', 0);
    trip(16, 17.0, 17.3, 'home', 100);
    trip(20, 22.15, 22.45, 'late', 200);
    trip(14, 23.45, 23.7, 'home', 300);
  }
  // 4. after the four o'clock, at each of the three churches by the corner alike (none set above another): someone at the
  //    open door, and two people talking on the walk below. The same lines and the same still at each one's own door.
  const HALL = { open: [16.95, 18.75], chat: [16.95, 17.6] };
  const GREETERS = {};
  function hall(add) {
    const C = churches();
    ['c628', 'amb', 'cc'].forEach((k, i) => {
      const c = C[k];
      if (!c) return;
      const d = c.door; // the cell outside the door (all three face east, onto the walk)
      const at = [d[0], d[1] - 1];
      if (typeof solidM === 'function' && solidM(at[0], at[1])) return;
      const L = rep(at, Math.round((HALL.open[1] - HALL.open[0]) * H));
      const g = add('elder', 91001 + i * 211, { t0: HALL.open[0] * H, L, pace: 1, faceAt: () => 'down', carry: () => null }, null);
      g.why = 'greeter';
      g.church = k;
      g.name = 'Someone at the church door';
      GREETERS[k] = g;
      const chat = (x, y, dir, base, ln, age) => {
        if (typeof solidM === 'function' && solidM(x, y)) return;
        const f = add(age, base, { t0: HALL.chat[0] * H, L: rep([x, y], Math.round((HALL.chat[1] - HALL.chat[0]) * H)), pace: 1, faceAt: () => dir, carry: () => null }, ln);
        f.why = 'chat';
        f.church = k;
      };
      chat(d[0], d[1] + 2, 'left', 92011 + i * 307, LINES.chat[0], 'adult');
      chat(d[0] - 1, d[1] + 2, 'right', 92213 + i * 307, LINES.chat[1], 'elder');
    });
  }
  // 5. half past seven in Kingsbury Park: a neighbour brings the man with the pencil a covered plate, and goes
  const PL = { at: [784, 964], plate: [784, 965], arrive: 19.5, stay: 600 };
  let BRINGER = null;
  function plate(add) {
    const from = [800, SROW];
    // by hand: the townsfolk's paths give the little park a wide berth (r16-story-shadow keeps them out of it), so she
    // walks the south sidewalk west and steps straight in at the park's east edge (open cells all the way)
    const a = line(from, [PL.at[0], SROW]).concat(line([PL.at[0], SROW], PL.at).slice(1)),
      b = a.slice().reverse();
    if (typeof solidM === 'function' && a.some(c => solidM(c[0], c[1]))) return;
    const L = a.concat(rep(PL.at, PL.stay), b.slice(1));
    BRINGER = add('elder', 93007, { t0: PL.arrive * H - a.length * 1.1, L, pace: 1.1, faceAt: i => (i >= a.length - 1 && i < a.length + PL.stay ? 'left' : null), carry: i => (i < a.length - 1 ? 'plate' : null) }, null);
    BRINGER.why = 'plate';
    BRINGER.name = LINES.plate[0][0];
  }
  // the man is out there at night only while his story isn't over (r16-story-shadow's own rule)
  function manOut() {
    const R = window.DRAFT_R16_STORY_SHADOW;
    if (!R) return false;
    try {
      return !(R.state && R.state().solved); // read through its own hook; this draft never reads or writes storage
    } catch (e) {
      return true;
    }
  }
  const plateDown = () => eve() && hr() >= PL.arrive && manOut();
  // the plate is solid while it's down (you step round it, not onto it)
  extend('solidM', function (next, x, y) {
    try {
      if (x === PL.plate[0] && y === PL.plate[1] && live() && plateDown()) return true;
    } catch (e) {
      note(e);
    }
    return next(x, y);
  });

  // ------------------------------------------------------------------ who is out now
  let lastNow = 0;
  let WAIT = new Map(),
    WAIT2 = new Map();
  WAIT.t = 0;
  function now() {
    const out = [];
    if (!live()) return out;
    const L = make(),
      s = sec(),
      t = performance.now(),
      dt = Math.min(0.25, Math.max(0, (t - lastNow) / 1000));
    lastNow = t;
    const x0 = camX - 3,
      x1 = camX + SW / T + 3,
      y0 = camY - 3,
      y1 = camY + SH / T + 4;
    let SL = [];
    try {
      SL = shoppersNow(s);
    } catch (e) {
      note(e);
    }
    if (t - WAIT.t > 8) {
      // the cells where someone stood waiting, as of the last frame
      WAIT = WAIT2;
      WAIT.t = t;
      WAIT2 = new Map();
    }
    for (const f of SL.length ? L.concat(SL) : L) {
      const p = f.plan;
      if (!p) continue;
      if (s < p.t0 - 2 || s > p.t0 + (p.L.length + f.delay + 2) * p.pace) {
        f._seen = false;
        continue;
      }
      if (f.why === 'plate' && !manOut()) continue;
      const g = f.g || (f.g = { delay: 0 });
      f.delay = g.delay;
      // a talk holds them where they stand (and the rest of their family with them)
      let hold = f.talking || (typeof DLG !== 'undefined' && DLG && G && f._seen && Math.abs(G.x - f.x) + Math.abs(G.y - f.y) <= 1);
      // and nobody walks into the player's cell, or appears on it: they wait till you step aside (and whoever comes up
      // behind someone waiting waits too, a cell back, rather than walking into them)
      if (!hold && G && !G.inside) {
        const k = (s - p.t0) / p.pace - f.delay;
        if (k > -1 && k < p.L.length - 1) {
          const i = Math.floor(k),
            a = k < 0 ? null : p.L[i],
            b = p.L[k < 0 ? 0 : i + 1];
          const moving = !a || a[0] !== b[0] || a[1] !== b[1];
          if (moving && (k < 0 || k - i <= 0.5)) {
            const w = WAIT.get(b[0] + ',' + b[1]);
            if ((b[0] === G.x && b[1] === G.y) || (w && w !== g)) hold = true;
          }
        }
      }
      if (hold && f._seen) WAIT2.set(f.x + ',' + f.y, g);
      if (hold && g.t !== t) {
        g.t = t; // once a frame for the whole family
        g.delay += dt / p.pace;
        f.delay = g.delay;
      }
      const q = place(f, s);
      f._seen = !!q;
      if (!q) continue;
      if (f.x < x0 || f.x > x1 || f.y < y0 || f.y > y1) continue;
      out.push(f);
    }
    return out;
  }
  D.now = () => now().map(f => [f.why, f.age, f.x, f.y]);

  // ------------------------------------------------------------------ drawing
  extend('visibleProps', function (next) {
    const v = next();
    ARCH.list.length = 0;
    ARCH.on = 0;
    if (xmas() && outdoors() && near()) {
      // Christmas Day: the card in the Fig Tree's own door glass, and nothing else from this draft
      try {
        const fb = BLD[TOWN.fig];
        if (fb) return v.concat([{ k: 'r24c', b: fb, x: fb.door[0] + 0.5, y: fb.pyMax + 0.002 }]).sort((a, b) => a.y - b.y);
      } catch (e) {
        note(e);
      }
      return v;
    }
    if (!live()) return v;
    ARCH.on = glowOn() && typeof SKY !== 'undefined' && SKY.d > 0.15 ? 1 : 0;
    const add = [];
    try {
      for (const f of now()) {
        const x = f.x + f.mx * f.t + 0.5,
          y = f.y + f.my * f.t + 1;
        add.push({ k: 'tf', n: f, x, y });
        const c = f.plan.carry ? f.plan.carry(f.plan.i) : null;
        if (c) add.push({ k: 'r24x', n: f, c, x, y: y + 0.001 });
      }
      // the closed cards on the even side's doors (the side whose fronts you see)
      const h = hr();
      if (h >= 14.9)
        for (const o of shops()) {
          if (o.side !== 'n' || h < o.at) continue;
          const dx = o.b.door[0];
          if (dx < camX - 2 || dx > camX + SW / T + 2) continue;
          add.push({ k: 'r24c', b: o.b, x: dx + 0.5, y: o.b.pyMax + 0.002 });
        }
      if (plateDown() && !(BRINGER && BRINGER._seen && BRINGER.plan.i < 40)) add.push({ k: 'r24p', x: PL.plate[0] + 0.5, y: PL.plate[1] + 0.95 });
    } catch (e) {
      note(e);
    }
    D.on = add.length ? 1 : 0;
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r24x' && p.k !== 'r24c' && p.k !== 'r24p') return next(p);
    try {
      if (p.k === 'r24x') drawCarry(p);
      else if (p.k === 'r24c') drawCard(p);
      else drawPlate(Math.round(p.x * T), Math.round(p.y * T) - 6, true);
    } catch (e) {
      note(e);
    }
  });
  const Fx = (c, x, y, w, h) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  function drawPlate(x, y, ground) {
    // a dinner plate under foil: a low silver dome with a crimped rim
    Fx(K, x - 6, y - 1, 12, 5);
    Fx(K, x - 5, y - 2, 10, 1);
    Fx('#e8e4dc', x - 5, y + 2, 10, 1); // the plate's rim
    Fx('#a8acb4', x - 5, y - 1, 10, 3);
    Fx('#d8dce4', x - 3, y - 1, 4, 1);
    Fx('#f4f6f8', x - 2, y, 1, 1);
    if (ground) Fx('rgba(0,0,0,.2)', x - 6, y + 4, 12, 1);
  }
  function drawCarry(p) {
    const n = p.n,
      X = Math.round(p.x * T),
      Y = Math.round(p.y * T) - 1;
    const dir = n.t > 0 ? (n.mx > 0 ? 'left' : n.mx < 0 ? 'right' : n.my > 0 ? 'up' : 'down') : n._d || 'down';
    if (dir === 'up') return; // in front of them, out of sight
    const side = dir === 'left' ? -1 : dir === 'right' ? 1 : n.flip ? -1 : 1;
    if (p.c === 'bag') {
      const x = X + side * 7 - 3,
        y = Y - 15;
      Fx(K, x - 1, y - 1, 8, 10);
      Fx('#c8a26a', x, y, 6, 8);
      Fx('#a8844e', x, y + 6, 6, 2);
      Fx('#e0c08a', x, y, 6, 1);
      Fx(K, x + 1, y - 3, 1, 2); // the handles
      Fx(K, x + 4, y - 3, 1, 2);
      return;
    }
    if (p.c === 'box') {
      // a wrapped box under the arm: green paper, a red ribbon both ways
      const x = X + side * 7 - 4,
        y = Y - 17;
      Fx(K, x - 1, y - 1, 10, 8);
      Fx('#2e7a44', x, y, 8, 6);
      Fx('#3e9456', x, y, 8, 1);
      Fx('#c03030', x + 3, y, 2, 6);
      Fx('#c03030', x, y + 2, 8, 2);
      Fx('#e05050', x + 3, y - 2, 2, 2); // the bow
      return;
    }
    if (p.c === 'plate') {
      const x = X + (dir === 'left' ? -3 : dir === 'right' ? 3 : 0),
        y = Y - 16;
      drawPlate(x, y, false);
    }
  }
  function drawCard(p) {
    // a small card hung in the door's glass on a string: cream, an ink border, no words (the door says it)
    const b = p.b,
      st = typeof bstyle === 'function' ? bstyle(b) : {},
      xl = b.pxMin * T,
      xr = b.pxMax * T;
    const dX = st && st.shop === 'wdw' ? (xl + xr) / 2 : (b.door[0] + 0.5) * T;
    const by = Math.round(b.pyMax * T),
      h = (st && st.h) || 40,
      dh = Math.min(h - 3, Math.max(10, 2.2 * PM));
    const x = Math.round(dX) - 3,
      y = Math.round(by - dh + 6);
    Fx(K, x + 2, y - 3, 1, 1); // the string, from a hook at the top of the glass
    Fx(K, x + 3, y - 4, 1, 1);
    Fx(K, x + 4, y - 3, 1, 1);
    Fx(K, x, y - 2, 7, 6);
    Fx('#f2ead2', x + 1, y - 1, 5, 4);
    Fx('#d8ccac', x + 1, y + 2, 5, 1);
    Fx('#b03028', x + 2, y, 3, 1); // a red rule across it, where a word would be on a real one
  }

  // the church doors, warm on the snow at dusk; the shop windows on Fifth lit till ten
  const glowOn = () => eve() && hr() >= 15.8;
  // the churches' arched windows (buildings.js draws each one's frame in '#e8e0d0', 1.3 by 4.2 m): remembered as they
  // are drawn, like the game's own lit glass, and lit from inside over the dark
  const ARCH = { on: 0, list: [] };
  extend('F', function (next, c, x, y, w, h) {
    next(c, x, y, w, h);
    if (ARCH.on && c === '#e8e0d0' && Math.abs(w - 1.3 * PM) < 0.6 && Math.abs(h - 4.2 * PM) < 0.6) {
      const t = ctx.getTransform();
      ARCH.list.push([t.a * x + t.e, t.d * y + t.f, t.a * w, t.d * h]);
    }
  });
  extend('drawNight', function (next) {
    if (!live() || typeof SKY === 'undefined' || SKY.d <= 0.15) return next();
    const h = hr();
    let mine = [],
      sc = 1;
    try {
      sc = ctx.canvas.width / SW;
      if (h >= 15.8 && h < 22) {
        const fifth = shops().filter(o => o.side === 'n');
        const rest = [];
        for (const r of SKY.lit) {
          const X = r[0] / sc + camX * T + r[2] / sc / 2,
            Y = r[1] / sc + camY * T + r[3] / sc / 2;
          const o = fifth.find(q => X >= q.b.pxMin * T - 1 && X <= q.b.pxMax * T + 1 && Y <= q.b.pyMax * T + 2 && Y >= q.b.pyMax * T - 90);
          if (o) mine.push(r);
          else rest.push(r);
        }
        SKY.lit.length = 0;
        SKY.lit.push(...rest);
      }
    } catch (e) {
      note(e);
    }
    next();
    try {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(sc, sc);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(1, (SKY.d - 0.15) / 0.4);
      for (const r of mine) {
        ctx.fillStyle = hash(Math.round(r[0] / sc + camX * T), 7) % 3 ? 'rgba(255,196,110,.85)' : 'rgba(255,226,160,.8)';
        ctx.fillRect(r[0] / sc, r[1] / sc, r[2] / sc, r[3] / sc);
      }
      for (const r of ARCH.list) {
        // the glass inside the frame, warm, a little amber at the top of the arch
        const x = r[0] / sc,
          y = r[1] / sc,
          w = r[2] / sc,
          hh = r[3] / sc;
        ctx.fillStyle = 'rgba(255,186,96,.8)';
        ctx.fillRect(x + w * 0.12, y + hh * 0.2, w * 0.76, hh * 0.71);
        ctx.fillStyle = 'rgba(255,150,70,.6)';
        ctx.fillRect(x + w * 0.25, y + hh * 0.1, w * 0.5, hh * 0.1);
        ctx.drawImage(glowImg(14, 'rgba(255,190,110,A)'), x + w / 2 - 14, y + hh * 0.55 - 14);
      }
      ARCH.list.length = 0;
      if (glowOn() && typeof glowImg === 'function') {
        CHURCH_LIST = CHURCH_LIST || ALL_CHURCHES();
        for (const b of CHURCH_LIST) {
          const d = (typeof outsideDoorM === 'function' && outsideDoorM(b)) || b.door;
          const sx = (d[0] + 0.5 - camX) * T,
            sy = (d[1] + 0.5 - camY) * T;
          if (sx < -90 || sx > SW + 90 || sy < -90 || sy > SH + 90) continue;
          // the light through the open door, spilling out over the step and the walk
          const wx = (b.door[0] + 0.5 - camX) * T,
            wy = (b.door[1] + 0.5 - camY) * T;
          ctx.drawImage(glowImg(46, 'rgba(255,190,110,A)'), (sx + wx) / 2 - 46, (sy + wy) / 2 - 46 - 6);
          ctx.drawImage(glowImg(16, 'rgba(255,232,180,A)'), (sx * 0.3 + wx * 0.7) - 16, (sy * 0.3 + wy * 0.7) - 16 - 10);
        }
      }
      ctx.restore();
    } catch (e) {
      note(e);
      try {
        ctx.restore();
      } catch (e2) {}
    }
  });

  // ------------------------------------------------------------------ the bell: once, faint and far, at dusk
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    try {
      if (!D.bell && eve() && outdoors()) {
        const h = hr();
        if (h >= 16.2 && h < 16.7) {
          D.bell = 1;
          if (typeof tone === 'function')
            for (let i = 0; i < 3; i++) {
              const t = i * 2.6;
              tone(392, 3.2, 'sine', 0.012, t);
              tone(784, 2.2, 'sine', 0.005, t);
              tone(988, 1.6, 'sine', 0.003, t + 0.01);
            }
        }
      }
    } catch (e) {
      note(e);
    }
    return r;
  });

  // ------------------------------------------------------------------ talking and looking
  function figAt(x, y) {
    if (!live()) return null;
    for (const f of FIGS.list.concat([...SHOPC.values()].flat())) if (f._seen && f.x === x && f.y === y && (f.why !== 'plate' || manOut())) return f;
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
  extend('npcTalk', function (next, n) {
    if (!n || !n.r24) return next(n);
    try {
      n.talking = true;
      const back = () => {
        n.talking = false;
      };
      const dx = G.x - n.x;
      if (dx) n.flip = dx < 0 ? 1 : 0;
      n.k = (n.k | 0) + 1;
      if (n.why === 'greeter') return greet(n, back);
      if (n.why === 'plate') return sa([LINES.plate[Math.min(n.k, 2) - 1]], back);
      if (n.talk) return sa([n.talk], back);
      back();
    } catch (e) {
      note(e);
      n.talking = false;
    }
  });
  // the open door: coffee downstairs, a while sitting, and let go
  /* STAND-IN: every line */
  const HALL_CARD = { r24: 'hall' };
  function greet(n, back) {
    const who = n.name;
    if (D.sat.hall) return sa([[who, 'Merry Christmas. Get home safe.']], back);
    sa(
      [
        [who, 'Service let out. There’s coffee and cocoa downstairs, and the kids have about finished the cookies.'],
        [who, 'Come in out of the cold a while, if you like.'],
      ],
      () =>
        ask(SI('The open door.'), [
          { t: SI('Not tonight'), f: () => sa([[who, 'All right. Merry Christmas, then.']], back) }, // the default is the way you came
          { t: SI('Go in a while'), f: () => sitHall(n, back) },
        ])
    );
  }
  function sitHall(n, back) {
    D.sat.hall = 1;
    sa(
      [
        'Downstairs it’s warm and smells like coffee that’s been on since three. Folding tables, somebody’s good tablecloth, a plate of cookies going fast.',
        ['A kid with frosting on their sleeve', 'You can have the one with the most sprinkles. I already had three. Don’t tell.'],
        ['An old man at the end of the table', 'The year the furnace quit, we sang in our coats. You could see everybody’s breath. That was a good one.'],
        'Somebody fills a cup halfway for you, so it won’t spill, and goes back to the dishes. Nobody asks where you’re from.',
        'You sit a while. Coats on the backs of chairs. Laughing from the kitchen. A little one asleep across two chairs.',
        'Then the chairs start getting stacked. Somebody folds two cookies into a napkin and puts them in your hand.',
        [n.name, 'Go on home now. Merry Christmas.'],
      ],
      back
    );
    if (DLG) DLG.card = HALL_CARD;
  }
  extend('drawFrontCard', function (next, b) {
    if (!b || b.r24 !== 'hall') return next(b);
    try {
      drawHall();
    } catch (e) {
      note(e);
    }
  });
  // the church basement after the service, drawn in code (1994 rules): a still above the dialog box
  function drawHall() {
    const bx = 10,
      by = 10,
      bw = SW - 20,
      bh = 150;
    win(bx, by, bw, bh);
    ctx.save();
    ctx.beginPath();
    ctx.rect(bx + 4, by + 4, bw - 8, bh - 8);
    ctx.clip();
    const X = bx + 4,
      Y = by + 4,
      W = bw - 8,
      Hh = bh - 8;
    // the wall: painted block, a wainscot, the floor tile
    Fx('#e6d8b8', X, Y, W, Hh);
    for (let y = Y + 6; y < Y + 86; y += 8) Fx('#d8c8a6', X, y, W, 1);
    Fx(K, X, Y + 86, W, 1);
    Fx('#8a6a48', X, Y + 87, W, 12);
    Fx('#a4825c', X, Y + 87, W, 2);
    Fx(K, X, Y + 99, W, 1);
    for (let y = Y + 100, r = 0; y < Y + Hh; y += 8, r++)
      for (let x = X - (r % 2) * 8; x < X + W; x += 16) {
        Fx('#c8c0ae', x, y, 8, 8);
        Fx('#b4ab98', x + 8, y, 8, 8);
      }
    // a high basement window with the night and the snow outside
    const wx = X + 24,
      wy = Y + 10;
    Fx(K, wx - 1, wy - 1, 50, 20);
    Fx('#1c2648', wx, wy, 48, 18);
    Fx('#2a3660', wx, wy, 48, 6);
    Fx('#eef2f6', wx, wy + 14, 48, 4);
    Fx('#c8d2da', wx, wy + 13, 48, 1);
    Fx(K, wx + 23, wy, 2, 18);
    for (const [sx, sy] of [[5, 3], [14, 8], [31, 5], [40, 10], [9, 11], [36, 2]]) Fx('#f4f6f8', wx + sx, wy + sy, 1, 1);
    // a string of small lights along the top of the wall
    for (let x = X + 6, i = 0; x < X + W - 4; x += 12, i++) {
      Fx(K, x, Y + 3, 12, 1);
      Fx(['#e04040', '#f0c040', '#40a060', '#4070d0'][i % 4], x + 5, Y + 4, 2, 3);
    }
    // a little tree in the corner
    const tx = X + W - 40,
      ty = Y + 34;
    for (let i = 0; i < 6; i++) {
      const w = 6 + i * 5;
      Fx(K, tx - w / 2 - 1, ty + i * 9 - 1, w + 2, 10);
      Fx(i % 2 ? '#2e6a3c' : '#3a7c48', tx - w / 2, ty + i * 9, w, 9);
    }
    Fx(K, tx - 3, ty + 54, 6, 6);
    Fx('#6a4a2a', tx - 2, ty + 54, 4, 5);
    for (const [ox, oy, c] of [[-4, 12, '#e04040'], [5, 22, '#f0c040'], [-8, 32, '#4070d0'], [9, 40, '#e04040'], [-2, 44, '#f0c040']]) Fx(c, tx + ox, ty + oy, 2, 2);
    // the long folding table under its cloth
    const tbx = X + 40,
      tby = Y + 88,
      tbw = W - 110;
    Fx(K, tbx - 1, tby - 1, tbw + 2, 14);
    Fx('#f2eee4', tbx, tby, tbw, 12);
    Fx('#d8d2c4', tbx, tby + 9, tbw, 3);
    Fx(K, tbx + 4, tby + 13, 2, 16);
    Fx(K, tbx + tbw - 6, tby + 13, 2, 16);
    // the coffee urn, paper cups, the plate of cookies
    const ux = tbx + 10;
    Fx(K, ux - 1, tby - 27, 16, 27);
    Fx('#a8acb4', ux, tby - 26, 14, 26);
    Fx('#d8dce4', ux + 2, tby - 26, 3, 26);
    Fx('#6a6e76', ux, tby - 26, 14, 2);
    Fx(K, ux + 5, tby - 30, 4, 4);
    Fx(K, ux + 14, tby - 9, 4, 2); // the spigot
    for (let i = 0; i < 4; i++) {
      Fx(K, ux + 22 + i * 6, tby - 7, 5, 7);
      Fx('#f4f0e6', ux + 23 + i * 6, tby - 6, 3, 6);
    }
    const px = tbx + Math.round(tbw * 0.55);
    Fx(K, px - 16, tby - 4, 32, 4);
    Fx('#e8e4dc', px - 15, tby - 3, 30, 2);
    for (let i = 0; i < 6; i++) {
      const cx = px - 12 + i * 4 + (i % 2),
        cy = tby - 7 - (i % 3 === 1 ? 2 : 0);
      Fx(K, cx - 1, cy - 1, 5, 4);
      Fx('#d8a868', cx, cy, 3, 2);
      Fx(['#e04040', '#40a060', '#f0c040', '#4070d0'][i % 4], cx + 1, cy, 1, 1);
    }
    // people, flat and simple: the old man sitting at the far end, a kid reaching for a cookie, someone at the urn
    const body = (x, y, h, coat, skin, hair, kid) => {
      const w = kid ? 8 : 10;
      Fx(K, x - 1, y - h - 9, w + 2, h + 10);
      Fx(coat, x, y - h, w, h);
      Fx(skin, x + 1, y - h - 8, w - 2, 7);
      Fx(hair, x + 1, y - h - 8, w - 2, 2);
      Fx(K, x + 2, y - h - 5, 1, 1);
      Fx(K, x + w - 3, y - h - 5, 1, 1);
    };
    // the old man, sitting (a folding chair under him), a cardigan, white hair
    const ox = tbx + tbw - 24;
    Fx(K, ox - 3, tby - 2, 16, 2);
    Fx('#5a5e66', ox - 2, tby - 2, 14, 1);
    body(ox, tby - 2, 14, '#7a4a3a', '#e2b48e', '#e8e8e8');
    // the kid, standing on tiptoe at the plate
    body(px + 18, tby + 1, 13, '#3a6ab0', '#c89068', '#3a2a1c', 1);
    Fx(K, px + 14, tby - 10, 5, 2); // the reaching arm
    // someone at the urn, an apron over their good clothes
    body(ux - 14, tby + 3, 20, '#5a3a6a', '#a87050', '#2a1a10');
    Fx('#f2eee4', ux - 12, tby - 12, 6, 10);
    // a coat over the back of an empty chair, near you
    const cx = X + 18;
    Fx(K, cx - 1, Y + Hh - 34, 14, 26);
    Fx('#5a5e66', cx, Y + Hh - 33, 12, 2);
    Fx('#2e4a7a', cx + 1, Y + Hh - 31, 10, 18);
    Fx('#3e5a8a', cx + 1, Y + Hh - 31, 3, 18);
    Fx(K, cx, Y + Hh - 12, 2, 6);
    Fx(K, cx + 10, Y + Hh - 12, 2, 6);
    ctx.restore();
  }
  extend('lookAt', function (next, x, y) {
    try {
      if (live() && plateDown() && x === PL.plate[0] && y === PL.plate[1] && !(BRINGER && BRINGER._seen && BRINGER.x === x && BRINGER.y === y))
        return sa(['A plate under foil, on the snow by his boots. Ham, potatoes, two kinds of bars. Some of it is gone already.']);
    } catch (e) {
      note(e);
    }
    return next(x, y);
  });
  // the closed doors: locked, with the card in the glass
  extend('enterRoom', function (next, b) {
    try {
      // Christmas Day: the Fig Tree is closed (a save made inside still continues inside; only the door is shut)
      if (xmas() && b && typeof TOWN !== 'undefined' && b === BLD[TOWN.fig])
        return sa(['The door is locked. A card hangs inside the glass. Closed today. Merry Christmas.']);
      if (eve() && b && onFifth(b)) {
        const o = shops().find(q => q.b === b);
        if (o && hr() >= o.at) return sa(['The door is locked. A card hangs inside the glass, turned to the street. The lights in the window are still on.']);
      }
    } catch (e) {
      note(e);
    }
    return next(b);
  });

  // ------------------------------------------------------------------ the Fig Tree: closing up, and a chair
  /* STAND-IN: every line (Christian writes his own shopkeeper's words) */
  if (typeof figLook === 'function')
    extend('figLook', function (next, x, y) {
      try {
        const here = typeof figChristianHere === 'function' && figChristianHere() && G.inside && FIG_FLOORS[G.inside.f] && !FIG_FLOORS[G.inside.f].look;
        // the first talk after "Go on home": only goodbye (not the welcome and the party), then his normal counter talk
        if (eve() && D.sat.figBye && here) {
          const t = figTile(x, y);
          if (t === 'X' || ((t === 'c' || t === 'k') && y === 18)) {
            D.sat.figBye = 0;
            return sa([['Christian', 'Merry Christmas.']]);
          }
        }
        if (eve() && hr() >= 16 && !D.sat.fig && typeof figChristianHere === 'function' && figChristianHere() && G.inside && FIG_FLOORS[G.inside.f] && !FIG_FLOORS[G.inside.f].look) {
          const t = figTile(x, y);
          if (t === 'X' || ((t === 'c' || t === 'k') && y === 18)) {
            D.sat.fig = 1;
            return sa(
              [
                ['Christian', 'Christmas Eve. Quiet in here tonight.'],
                ['Christian', 'There’s a chair by the register, if you want to sit a minute.'],
              ],
              () =>
                ask(SI('A chair by the register.'), [
                  { t: SI('Not now'), f: () => sa([['Christian', 'Merry Christmas.']]) }, // the default is no
                  {
                    t: SI('Sit a while'),
                    f: () =>
                      sa([
                        'The window lights are on a timer. Outside, Fifth goes blue, then dark.',
                        'He counts the drawer and doesn’t say much. It’s a good kind of not much.',
                        ['Christian', 'Okay. Go on home. Merry Christmas.'],
                      ], () => (D.sat.figBye = 1)),
                  },
                ])
            );
          }
        }
      } catch (e) {
        note(e);
      }
      return next(x, y);
    });

  // ------------------------------------------------------------------ the two lonely figures, a beat each
  // The man with the pencil (r16-story-shadow) speaks as 'A man with a pencil'; on the Eve, once the plate is down, one
  // line of narration follows his own. The young man at the grey shelf (r19-story-a): once on the Eve, his phone.
  /* STAND-IN */
  const BEAT = {
    pencil: 'A plate under foil sits on the snow by his boots. Some of it is gone.',
    shelf1: 'His phone lights up in his coat pocket. He reads it, and for once he doesn’t put it straight back.',
    shelf2: 'My mom. She’s parked out front. She says the car’s warm.',
    shelf3: 'He’s pulling his coat on, his phone still lit in his hand.',
  };
  extend('say', function (next, L, then) {
    try {
      if (eve() && Array.isArray(L) && L.length && Array.isArray(L[0])) {
        const who = L[0][0];
        // right after his first line (never between r16's page and its choice)
        if (who === 'A man with a pencil' && plateDown() && hr() >= PL.arrive + 0.03) L = [L[0], ['', SI(BEAT.pencil)]].concat(L.slice(1));
        else if (who === 'A young man at the grey shelf') {
          if (D.sat.shelf) return next([['', SI(BEAT.shelf3)]]); // the beat stays: he's going (no old lines, no choice after)
          D.sat.shelf = 1;
          L = L.concat([['', SI(BEAT.shelf1)], [who, SI(BEAT.shelf2)]]);
        }
      }
    } catch (e) {
      note(e);
    }
    return next(L, then);
  });

  // ------------------------------------------------------------------ for the tests
  D.clock = clock;
  D.eve = eve;
  D.shops = () => shops().map(o => [o.b.name || o.b.addr, o.side, o.out, +o.at.toFixed(3), o.keeper ? 1 : 0]);
  D.churches = () => Object.entries(churches()).filter(([k]) => k !== 'done').map(([k, c]) => [k, c.b.name || c.b.addr, c.door]);
  D.HALL = HALL;
  D.PL = PL;
  D.greeter = k => {
    const g = GREETERS[k || 'c628'];
    return g && [g.x, g.y, g._seen];
  };
  D.shop = () =>
    live()
      ? shoppersNow(sec())
          .filter(f => f._seen)
          .map(f => ({ id: f.id, age: f.age, look: (() => { try { return tfLook(f).age; } catch (e) { return '?'; } })(), carry: f.plan.carry(f.plan.i), who: f.talk && f.talk[0], x: f.x, y: f.y, grp: f.g && f.g.delay != null ? f.id.replace(/(adult|kid|elder)$/, '') : '' }))
      : [];
  D.greeters = () => Object.entries(GREETERS).map(([k, g]) => [k, g.x, g.y, g._seen]);
  D.bringer = () => BRINGER && [BRINGER.x, BRINGER.y, BRINGER._seen];
  return D;
})();
