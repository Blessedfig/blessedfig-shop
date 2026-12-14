'use strict';
// =====================================================================
//  DRAFT r11-world-inner (game bots, round 11, World of Antigo). Hidden: loads only with ?draft=r11-world-inner.
//  "Antigo Lake, frozen, on a December Saturday." Code only: no image file is added or changed, and nothing is written
//  to the game's save. The draft's own state lives in localStorage 'unwritten-draft-r11-world-inner', tied to the save it was
//  played in (G.started), so a NEW GAME starts it fresh. Only in the snow season (&season=snow previews it).
//
//  1. THE WAY IN. PLACES > Antigo Lake sets you on the north shore of the lake's middle basin, in Lake Park, facing the
//     ice (the ride otherwise stopped on a lawn with no ice in view). Walking: the basin is the one between the Hudson
//     Street bridge and the road to the east, south of the Lake Park path.
//  2. THE ICE. In the snow season the middle basin is frozen and you can walk on it (never near the Hudson Street bridge,
//     where the water runs under it). Packed trails go out from the shore to the anglers; holes are drilled, skimmed and
//     left; old holes from earlier days are skinned over, with their shavings frozen grey. A red portable shack; a
//     father and daughter's tip-ups whose flags go up; a man with a bucket. All of it is what the sources say people do on
//     this lake in winter: portable shacks, tip-ups and jigging, perch, crappies, bluegills, northerns, the odd trout.
//  3. WHO IS OUT, AND WHEN (Antigo's clock; &hour= and &day= preview). Saturday is the full day. Weekdays: the old angler
//     in the morning, a girl after school. Every day after lunch: a woman who walks down to tell her mother what's on the
//     lake. Everyone is off the ice by dark (the DNR's own advice).
//  4. WHAT THE LAKE MEANS (minds changing through real exchanges). The old angler skated the big rink out here as a kid,
//     and his grandfather cut ice here for the railroad; a senior on the shore says nothing from here goes anywhere. Carry
//     what each said to the other. A woman tells her housebound mother "same as always"; tell her what's really out there.
//  5. THE DOOR FOR THE STORIES SIDE: "the hole nobody drilled" (working title). A perfectly round hole near the shore, lit
//     from below like the old rink on a Saturday night. Leave it (first, so mashing A never feeds it), look in (it costs:
//     another lit hole opens and someone you met goes out and stands over it), or say "that's the old rink" (true, but not
//     what's here: it costs too). The true answer is your own recognition, from having looked at a real hole up close:
//     nobody knelt here. Then the cold does what it does to any hole nobody keeps open. Real holes are out there at every
//     hour, so the door is never locked by the clock. Hooks: window.DRAFT_R11B.door.
//  Preview: &season=snow (outside winter), &day=sat&hour=13.5 (everyone), &hour=8 (a weekday morning), &hour=21 (night).
//  ALL TEXT IS A STAND-IN for Christian to rewrite. Nobody real: every person here is invented.
// =====================================================================
(function () {
  if (typeof extend !== 'function' || typeof TT === 'undefined' || typeof TL === 'undefined') return;
  if (typeof SKY === 'undefined' || SKY.phase !== 'snow') {
    window.DRAFT_R11B = { off: 'not the snow season (add &season=snow)' };
    return;
  }
  const LK = 'unwritten-draft-r11-world-inner';
  const K = '#1a1410'; // ink
  const Q = new URLSearchParams(location.search);

  // ------------------------------------------------------------------ state: own key, tied to the save it was played in
  const blank = () => ({ met: {}, talks: {}, told: {}, done: {}, topic: {}, real: 0, fed: 0, solved: 0, back: {}, tally: 0, fish: 0 });
  let ST = null;
  const saveId = () => (typeof G !== 'undefined' && G && G.started ? String(G.started) : null);
  function S() {
    const id = saveId();
    if (ST && (!id || ST.sid === id)) return ST;
    let s = null;
    try {
      s = JSON.parse(localStorage.getItem(LK) || 'null');
    } catch (e) {}
    if (!s || typeof s !== 'object') s = {};
    if (id && s.sid !== id) s = { sid: id };
    for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
    return (ST = s);
  }
  function save() {
    try {
      localStorage.setItem(LK, JSON.stringify(S()));
    } catch (e) {}
  }
  // what you saw this visit (not saved): a flag go up, a fish come out, your boots on the ice
  const SEEN = { flag: 0, fish: 0, onIce: 0 };

  // ------------------------------------------------------------------ the clock (looks only; nothing here is locked by it)
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const DAY_FIX = (() => {
    const d = (Q.get('day') || '').toLowerCase().slice(0, 3);
    if (DAYS.includes(d)) return DAYS.indexOf(d);
    if (/^[0-6]$/.test(d)) return +d;
    return null;
  })();
  if (HOUR_FIX !== null && !Q.has('sun') && typeof sunElevation === 'function') {
    try {
      const n = new Date();
      SKY.sunFix = sunElevation(
        new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 0, 0) + (HOUR_FIX + 6) * 3600e3)
      ); // Antigo is UTC-6 in winter
      SKY.next = 0;
      skyUpdate();
    } catch (e) {}
  }
  function clock() {
    let hr = 12,
      day = '2026-12-19';
    try {
      const a = antigoNow();
      hr = a.hr;
      day = a.day;
    } catch (e) {}
    let dow = new Date(day + 'T12:00:00Z').getUTCDay();
    if (HOUR_FIX !== null) hr = HOUR_FIX;
    if (DAY_FIX !== null) dow = DAY_FIX;
    return { hr, dow };
  }
  const within = (a, b) => {
    const h = clock().hr;
    return h >= a && h < b;
  };
  // STAND-IN routines (invented people; the hours are guesses for Christian to change). Everyone is off the ice by dark.
  const HOURS = {
    ang: c => (c.dow === 6 ? [7.5, 15.5] : c.dow === 0 ? null : [8, 14]), // Saturday until the evening Mass; Sunday is for grandkids
    dad: c => (c.dow === 6 ? [9.5, 15.5] : c.dow === 0 ? [12, 15.5] : null),
    kid: c => (c.dow === 6 ? [9.5, 15.5] : c.dow === 0 ? [12, 15.5] : null),
    mus: c => (c.dow === 6 || c.dow === 0 ? [8, 11.75] : null), // home before the noon prayer
    teen: c => (c.dow === 6 ? [13, 16.5] : c.dow === 0 ? null : [15.5, 16.75]), // after school
    wom: () => [13.25, 14.25], // every day while her mother naps
  };
  const present = id => {
    const c = clock(),
      r = HOURS[id] && HOURS[id](c);
    return !!r && c.hr >= r[0] && c.hr < r[1];
  };
  const night = () => !within(7, 16.75);

  // ------------------------------------------------------------------ the place: the lake's middle basin (cells)
  const WATER = (x, y) => TT[y * TW + x] === TL.WATER;
  const BASIN = { x0: 915, x1: 984, y0: 914, y1: 937 }; // east of the Hudson Street bridge (x 908-911), west of the road at 985
  const SHED = typeof bAt === 'function' ? bAt(952, 918) : null; // a small roofed footprint on the water, left as the game has it
  function iceCell(x, y) {
    if (x < BASIN.x0 || x > BASIN.x1 || y < BASIN.y0 || y > BASIN.y1) return false;
    if (!WATER(x, y)) return false;
    if (SHED && x >= Math.floor(SHED.pxMin) && x <= Math.floor(SHED.pxMax) && y >= Math.floor(SHED.pyMin) && y <= Math.floor(SHED.pyMax)) return false;
    return true;
  }
  // the narrows by the Hudson Street bridge (deck x 908-911): water cells just east of it, where the current keeps the ice
  // thin (DNR: avoid inlets, outlets or narrows with current). Wet grey ice, then open water nearest the bridge. Not walkable.
  const thinCell = (x, y) => x >= 912 && x <= 914 && y >= 914 && y <= 937 && WATER(x, y);
  const openCell = (x, y) => x === 912 && y >= 926 && y <= 937 && WATER(x, y);
  const THIN_LINES = [
    '(Stand-in.) The ice goes grey and wet here, then black where the water runs under the bridge. Current keeps it thin.',
    "(Stand-in.) The DNR's own advice: avoid inlets, outlets and narrows, where current can thin the ice. You stay on the white.",
  ];
  const ARRIVE = [941, 916]; // Lake Park's lawn at the shore, facing the ice
  const DOOR = [940, 917]; // the hole nobody drilled
  const FED_HOLES = [
    { x: 936, y: 917, who: 'teen', stand: [936, 916] },
    { x: 946, y: 918, who: 'wom', stand: [946, 917] },
    { x: 934, y: 920, who: 'dad', stand: [934, 919] },
  ];
  const SHACK = [937, 919];
  // real holes: open while someone fishes them, skinned over otherwise; the old ones from earlier days are always there
  const HOLES = [
    { x: 938, y: 920, by: 'ang' },
    { x: 944, y: 921, by: 'mus' },
    { x: 944, y: 923, old: 1 },
    { x: 947, y: 920, old: 1 },
    { x: 934, y: 922, old: 1 },
    { x: 940, y: 921, by: 'pair' }, // drilled for the girl when the two of them have met
  ];
  const TIPS = [
    { x: 935, y: 923, up: 0, next: 0 },
    { x: 938, y: 924, up: 0, next: 0 },
    { x: 942, y: 924, up: 0, next: 0 },
  ];
  const BUCKET = [945, 920];
  // packed trails out from the shore (stamped down by boots over days)
  const TRAIL = [];
  {
    const run = (a, b) => {
      let [x, y] = a;
      TRAIL.push([x, y]);
      while (x !== b[0] || y !== b[1]) {
        if (y !== b[1]) y += Math.sign(b[1] - y);
        else x += Math.sign(b[0] - x);
        TRAIL.push([x, y]);
      }
    };
    run([941, 917], [941, 918]);
    run([941, 918], [936, 918]);
    run([936, 918], [936, 922]);
    run([941, 918], [941, 922]);
    run([941, 920], [943, 920]);
  }
  const onTrail = (x, y) => TRAIL.some(([a, b]) => a === x && b === y);

  // ------------------------------------------------------------------ the door's hooks (for a Stories draft)
  const D = (window.DRAFT_R11B = {
    state: S,
    clock,
    present,
    ice: iceCell,
    // push fn(state, 'look') into hooks; return lines to replace the look. drawHooks: fn(sx, sy) draws over the hole in
    // world px (the props layer). door.solved reads true once it is solved; set door.reopen = true to open it again.
    door: { hooks: [], drawHooks: [], fed: 0, solved: false, reopen: false, cell: DOOR },
  });
  const syncDoor = () => {
    const s = S();
    D.door.fed = s.fed;
    if (s.solved) D.door.solved = true;
  };
  // open until solved; a Stories draft can set door.reopen = true to open it again for a drift stage
  const isOpen = () => !S().solved || D.door.reopen === true;

  // ------------------------------------------------------------------ people
  const SHEET = { ang: ['winter_em', 0], dad: ['winter_m', 0], kid: ['winter_c', 0], mus: ['winter_m', 'navy'], teen: ['winter_w', 0], wom: ['winter_ew', 0] };
  const NAME = { ang: 'Old angler', dad: 'Dad with tip-ups', kid: 'Girl with tip-ups', mus: 'Man with a bucket', teen: 'Girl on the shore', wom: 'Woman on the path' };
  const ENTRY = [941, 913]; // where they come down from the Lake Park path
  const FOLK = {};
  for (const id of Object.keys(SHEET)) FOLK[id] = { id, x: 0, y: 0, dir: 'down', moving: false, t: 0, vis: false, goal: null, leaving: false };
  const staring = id => isOpen() && S().fed > FED_HOLES.findIndex(h => h.who === id) && FED_HOLES.some(h => h.who === id);
  function spot(id) {
    const s = S();
    if (staring(id)) {
      const h = FED_HOLES.find(q => q.who === id);
      return { c: h.stand, dir: 'down' };
    }
    if (id === 'ang') return { c: [938, 919], dir: 'down' };
    if (id === 'mus') return { c: [944, 920], dir: 'down' };
    if (id === 'dad') return { c: [936, 922], dir: 'down' };
    if (id === 'kid') return KIDRUN.to ? { c: KIDRUN.to, dir: KIDRUN.dir || 'down' } : { c: [939, 923], dir: 'left' };
    if (id === 'teen') {
      if (s.done.pair && present('ang')) return { c: [940, 920], dir: 'down' };
      if (s.told.teen && present('ang')) return { c: [939, 919], dir: 'left' };
      return { c: [936, 915], dir: 'down' };
    }
    if (id === 'wom') return s.done.wom ? { c: [944, 917], dir: 'down' } : { c: [944, 915], dir: 'down' };
    return { c: ENTRY, dir: 'down' };
  }
  const KIDRUN = { to: null, dir: null, tip: null, wait: 0 };
  const cellOf = f => [Math.floor(f.x), Math.floor(f.y - 0.05)];
  const folkAt = (x, y) => {
    for (const f of Object.values(FOLK)) {
      if (!f.vis) continue;
      const [a, b] = cellOf(f);
      if (a === x && b === y) return f;
    }
    return null;
  };
  const itemSolid = (x, y) =>
    (x === SHACK[0] && y === SHACK[1] && present('ang')) ||
    (x === BUCKET[0] && y === BUCKET[1] && present('mus')) ||
    (x === DOOR[0] && y === DOOR[1]) ||
    FED_HOLES.some((h, i) => isOpen() && i < S().fed && h.x === x && h.y === y) ||
    HOLES.some(h => h.x === x && h.y === y && holeShown(h)) ||
    (present('dad') && TIPS.some(t => t.x === x && t.y === y));
  const holeShown = h => !(h.by === 'pair' && !S().done.pair);
  const kidAt = (x, y) => typeof G !== 'undefined' && G && G.x === x && G.y === y;
  const placeAt = (f, c) => {
    f.x = c[0] + 0.5;
    f.y = c[1] + 0.88;
  };
  function stepFolk(f) {
    f.t++;
    const want = present(f.id);
    if (want && !f.vis) {
      f.vis = true;
      // arriving while you're here: walk down from the path; otherwise they are already in place
      if (f._seen) placeAt(f, ENTRY);
      else placeAt(f, spot(f.id).c);
    }
    f._seen = 1;
    if (!f.vis) return;
    const sp = want ? spot(f.id) : { c: ENTRY, dir: 'up' };
    const tx = sp.c[0] + 0.5,
      ty = sp.c[1] + 0.88;
    const v = f.id === 'kid' && KIDRUN.to ? 0.05 : 0.025;
    if (Math.abs(f.x - tx) < 0.01 && Math.abs(f.y - ty) < 0.01) {
      f.moving = false;
      f.dir = sp.dir;
      if (!want) f.vis = false;
      return;
    }
    // one axis at a time, x first; if you're in the way on that axis, try the other; else wait
    const tryX = () => {
      if (Math.abs(f.x - tx) < 0.01) return null;
      const s = Math.sign(tx - f.x),
        x2 = Math.abs(tx - f.x) < v ? tx : f.x + s * v;
      return kidAt(Math.floor(x2 + s * 0.45), Math.floor(f.y - 0.05)) ? null : [x2, f.y, s > 0 ? 'right' : 'left'];
    };
    const tryY = () => {
      if (Math.abs(f.y - ty) < 0.01) return null;
      const s = Math.sign(ty - f.y),
        y2 = Math.abs(ty - f.y) < v ? ty : f.y + s * v;
      return kidAt(Math.floor(f.x), Math.floor(y2 - 0.05 + s * 0.45)) ? null : [f.x, y2, s > 0 ? 'down' : 'up'];
    };
    // only turn a corner on a cell boundary, so people keep to the grid
    const onGridX = Math.abs(f.x - Math.floor(f.x) - 0.5) < 0.01,
      onGridY = Math.abs(f.y - Math.floor(f.y) - 0.88) < 0.01;
    const m = (onGridY ? tryX() : null) || (onGridX ? tryY() : null) || (!onGridY ? tryY() : null) || (!onGridX ? tryX() : null);
    if (!m) return void (f.moving = false);
    const [nx, ny] = m;
    f.dir = m[2];
    f.x = nx;
    f.y = ny;
    f.moving = true;
  }

  // ------------------------------------------------------------------ tip-up flags (only while the father and daughter are out)
  const FPS = 60;
  const newTimer = () => frame + Math.floor((35 + Math.random() * 55) * FPS);
  function tipsStep() {
    if (!present('dad')) {
      for (const t of TIPS) t.up = 0;
      KIDRUN.to = null;
      return;
    }
    for (const t of TIPS) {
      if (!t.next) t.next = newTimer();
      if (!t.up && frame >= t.next) {
        t.up = frame;
        if (inView(t.x, t.y)) SEEN.flag = 1;
        if (!KIDRUN.to && FOLK.kid.vis) {
          KIDRUN.to = [t.x + 1, t.y];
          KIDRUN.dir = 'left';
          KIDRUN.tip = t;
          KIDRUN.wait = 0;
        }
      }
      // nobody handled it: the girl gets there and deals with it herself
      if (t.up && frame - t.up > 9 * FPS && !(DLG && DLG.r11tip === t)) resolveTip(t, 'kid', true);
    }
    if (KIDRUN.to && !KIDRUN.tip.up) KIDRUN.to = null;
  }
  const CATCH = [
    [30, 'perch', 1],
    [15, 'bluegill', 1],
    [10, 'crappie', 1],
    [10, 'little northern', 0],
    [5, 'trout', 0],
    [30, '', 0],
  ];
  function rollCatch() {
    let r = Math.random() * 100;
    for (const c of CATCH) if ((r -= c[0]) < 0) return c;
    return CATCH[CATCH.length - 1];
  }
  function resolveTip(t, who, quiet) {
    const c = rollCatch(),
      s = S();
    t.up = 0;
    t.next = newTimer();
    KIDRUN.to = null;
    s.tally = (s.tally || 0) + 1;
    if (c[1]) s.fish = (s.fish || 0) + 1;
    save();
    if (quiet) return null;
    if (c[1]) SEEN.fish = 1;
    const a = who === 'kid';
    const lines = [];
    if (a) lines.push('(Stand-in.) She pulls the line up hand over hand, slow, the way her dad showed her.');
    else lines.push('(Stand-in.) You pull the line up hand over hand. It is cold and wet and it goes on longer than you think.');
    if (!c[1]) lines.push("(Stand-in.) Nothing on it. The minnow's gone. Something took it and let go.", ['Dad with tip-ups', '(Stand-in.) Wind flag, or a thief. Rebait it. That counts as a flag.']);
    else if (c[1] === 'trout')
      lines.push('(Stand-in.) A trout, speckled, out of place on the ice.', ['Dad with tip-ups', "(Stand-in.) That's a brook fish. Came down from Spring Brook. That one goes back."], '(Stand-in.) It goes back down the hole like it was never here.');
    else if (c[1] === 'little northern')
      lines.push('(Stand-in.) A little northern pike, all teeth and no patience.', ['Girl with tip-ups', "(Stand-in.) Not thirty inches. Grow, buddy."], '(Stand-in.) Back down the hole it goes.');
    else lines.push('(Stand-in.) A ' + c[1] + ', flipping on the snow.', ['Girl with tip-ups', '(Stand-in.) In the bucket! That one is supper.']);
    return lines;
  }
  function tipLook(t) {
    if (!present('dad')) return say2(['(Stand-in.) A hole drilled this morning, skinned over now. Shavings frozen grey around it.']);
    if (!t.up)
      return say2([
        '(Stand-in.) A tip-up: two sticks crossed over a hole, a spool of line under the water, a flag folded down on a spring.',
        '(Stand-in.) When something takes the minnow, the spool turns and the flag jumps up.',
      ]);
    const lines = ['(Stand-in.) The flag is up. The spool under the ice is turning.'];
    const kid = FOLK.kid.vis;
    const opts = [];
    if (kid) opts.push(['Let her pull it', () => say2(resolveTip(t, 'kid'))]);
    opts.push(['Pull it yourself', () => say2(resolveTip(t, 'you'))]);
    opts.push(['Leave it', () => (DLG = null)]);
    ask2(lines[0], opts);
    DLG.r11tip = t;
  }

  // ------------------------------------------------------------------ walking on the ice (only you; the town's other walkers stay ashore)
  let ICE_OK = false;
  const NIGHT_NOTE = { wait: 0, still: 0, at: '' };
  extend('solidM', function (next, x, y) {
    if (ICE_OK && iceCell(x, y)) return false;
    return next(x, y);
  });
  const outdoors = () => mode === 'walk' && typeof G !== 'undefined' && G && !G.inside;
  extend('tryMove', function (next, dir) {
    if (!outdoors()) return next(dir);
    const [dx, dy] = DIRS[dir],
      nx = G.x + dx,
      ny = G.y + dy;
    if (folkAt(nx, ny) || itemSolid(nx, ny)) {
      G.dir = dir;
      return false;
    }
    if (thinCell(nx, ny) && iceCell(G.x, G.y)) {
      // you walk up to the thin ice and stop short of it
      G.dir = dir;
      if (!DLG) say2(THIN_LINES);
      return false;
    }
    ICE_OK = true;
    let r;
    try {
      r = next(dir);
    } finally {
      ICE_OK = false;
    }
    if (iceCell(G.x, G.y)) {
      if (!SEEN.onIce && night()) NIGHT_NOTE.wait = 1; // said once you stop walking, so it never eats a key press mid-walk
      SEEN.onIce = 1;
    }
    return r;
  });

  // ------------------------------------------------------------------ the way in: PLACES > Antigo Lake
  if (typeof rideTo === 'function')
    extend('rideTo', function (next, p) {
      const r = next(p);
      if (p && p.name === 'Antigo Lake') {
        G.x = ARRIVE[0];
        G.y = ARRIVE[1];
        G.dir = 'down';
        if (typeof LAST_STREET !== 'undefined') LAST_STREET = '';
      }
      return r;
    });

  // ------------------------------------------------------------------ the update
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    if (outdoors() && Math.abs(G.x - 941) < 40 && Math.abs(G.y - 920) < 30) {
      try {
        syncDoor();
        tipsStep();
        if (NIGHT_NOTE.wait) {
          const at = G.x + ',' + G.y;
          NIGHT_NOTE.still = at === NIGHT_NOTE.at && P.t <= 0 && !DLG ? NIGHT_NOTE.still + 1 : 0;
          NIGHT_NOTE.at = at;
          if (NIGHT_NOTE.still > 45) {
            NIGHT_NOTE.wait = 0;
            if (iceCell(G.x, G.y))
              say2(["(Stand-in.) Nobody's out. Everyone who fishes here left before dark, and you can see why: the shore is just a line now."]);
          }
        }
        for (const f of Object.values(FOLK)) stepFolk(f);
      } catch (e) {}
    }
    return r;
  });

  // ------------------------------------------------------------------ talking (every line a stand-in)
  const say2 = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', l] : l)), then || (() => (DLG = null)));
  const ask2 = (prompt, opts) => ask(prompt, opts.map(([t, f]) => ({ t, f })));
  const asAs = (id, prompt, opts) => {
    ask2(prompt, opts);
    DLG.lines = [[NAME[id], prompt]];
  };
  const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  function face(f) {
    const dx = G.x - Math.floor(f.x),
      dy = G.y - Math.floor(f.y - 0.05);
    f.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
  }
  function talk(f) {
    const s = S(),
      id = f.id;
    s.talks[id] = (s.talks[id] || 0) + 1;
    const n = s.talks[id];
    save();
    face(f);
    const W = l => [NAME[id], '(Stand-in.) ' + l];
    // back from the hole: their own recognition, once
    if (s.solved && s.fed > FED_HOLES.findIndex(h => h.who === id) && FED_HOLES.some(h => h.who === id) && !s.back[id]) {
      s.back[id] = 1;
      save();
      if (id === 'teen') return say2([W('My feet are freezing. How long was I standing there?'), W("That wasn't anywhere. That was nowhere with the lights on.")]);
      if (id === 'wom')
        return say2([W('Mom never skated in her life. She was scared of ice. Why would I see her skating?'), W("I'm going to tell her what's actually out here.")]);
      if (id === 'dad') return say2([W('Flag. Right. FLAG.'), '(Stand-in.) He turns around. His daughter is already running.', W("I'm here. I'm right behind you.")]);
    }
    if (staring(id)) {
      if (id === 'teen') return say2(["(Stand-in.) She doesn't look up.", W("It's a city. I've never been there. Everybody's walking somewhere important. Shh.")]);
      if (id === 'wom') return say2(["(Stand-in.) She doesn't look up.", W("That's Mom down there. Young. Skating. She'd love this. I'll just... one more minute.")]);
      if (id === 'dad') return say2(["(Stand-in.) He doesn't look up.", W("My dad's down there with a rod. He never once took a Saturday. Hang on. Hang on.")]);
    }
    if (id === 'kid' && staring('dad'))
      return say2(
        TIPS.some(t => t.up)
          ? [W('Dad? DAD. Flag!'), W("He's looking down that hole like it's TV.")]
          : [W("Dad's looking down that hole like it's TV. I'm watching all three flags by myself.")]
      );
    if (id === 'ang') return angTalk(f, n, W);
    if (id === 'teen') return teenTalk(f, n, W);
    if (id === 'wom') return womTalk(f, n, W);
    if (id === 'dad')
      return say2(
        [
          [W("Phone's in the truck. Rule. Out here nobody needs me but the flags.")],
          [W('Perch, crappies, bluegills, northerns. Bass. Now and then a trout that wandered down from Spring Brook. Those go back.')],
          [W("First time out every winter I chisel-check every step. DNR says no ice is ever a hundred percent safe, and they don't measure it. You ask at the bait shop.")],
          [W("My dad never had a Saturday off in his life. So I take all of hers.")],
        ][(n - 1) % 4]
      );
    if (id === 'kid') {
      const t = s.tally || 0;
      return say2(
        [
          [W("I'm the flag watcher. Dad's the hole guy.")],
          [W("Dad's got a page from the paper on the fridge. Two kids from here got a thirty-inch northern on a tip-up over Christmas break. THIRTY inches.")],
          [W(t ? 'That\'s ' + t + ' flag' + (t === 1 ? '' : 's') + ' so far. ' + (s.fish || 0) + ' were fish. The rest were the wind, or thieves.' : 'No flags yet. You have to watch. If you look away, that\'s when.')],
        ][(n - 1) % 3]
      );
    }
    if (id === 'mus')
      return say2(
        [
          [W("The Qur'an says the catch of the water is lawful for you, food for you and for travelers. So I fish. I keep what we'll eat, no more.")],
          [W('I go home before the noon prayer. The ice is clean enough to pray on. My knees are not young enough.')],
          [
            present('ang')
              ? W('The man in the red shack lends me his auger. I bring his wife bread. Twelve winters now.')
              : W("Saturdays the man with the red shack lends me his auger. Sundays he's not out, so I brought my own."),
          ],
        ][(n - 1) % 3]
      );
  }
  function angTalk(f, n, W) {
    const s = S();
    if (n === 1)
      return say2([W("Perch, if they're biting. Crappies come up toward dark. Me, I come for the hole."), W("Forty-some winters, same hole. Don't step in it.")]);
    // the pair: the girl on the shore
    if (s.told.teen && s.told.ang && !s.done.pair && present('teen')) return pairClose();
    const opts = [];
    if (s.met.teen && !s.told.ang) opts.push(['Tell him what she said', () => tellAng(W)]);
    opts.push(['The old rink', () => topic('rink', [W('When I was a kid there was a big rink right out there. Warming house, lights, music on a speaker. Hundreds of us on a Saturday.'), W("Gone a long time. People still talk about it like it's Saturday night.")])]);
    opts.push(['Your hole', () => topic('hole', [W('Look at it. Shavings from the auger, slush, my knee print where I kneel to skim it.'), W('Cut it, keep it open. Leave it an hour and the lake takes it back.')], () => (S().real = 1))]);
    opts.push(['Who cut ice here?', () => topic('train', [W('My grandfather, for the ice company. Over eight thousand tons in one winter, 1932.'), W('The railroad took it north by the carload, up to Watersmeet, and cooled its cars with it all over the north. This pond went everywhere.')])]);
    opts.push(['The water looks low', () => topic('low', [W("City lets it down over winter at the Fourth Avenue dam, so spring doesn't flood."), W('Fish crowd into the deep holes. Some say that helps the fishing, some say it hurts it. I just fish the deep hole.')])]);
    opts.push([present('ang') && clock().dow === 6 && clock().hr > 13 ? 'When do you go in?' : 'So long', () => (clock().dow === 6 ? say2([W("Half past three. Evening Mass. I go in my fishing clothes; God's seen worse."), W('Off the ice before dark anyhow. Nobody with sense walks a lake at night.')]) : (DLG = null))]);
    asAs('ang', s.done.pair ? '(Stand-in.) She skims it better than I did at her age.' : '(Stand-in.) Something you want to know?', opts);
  }
  function topic(k, lines, then) {
    S().topic[k] = 1;
    then && then();
    save();
    say2(lines);
  }
  function tellAng(W) {
    const s = S();
    s.told.ang = 1;
    save();
    say2([
      '(Stand-in.) You tell him what the girl on the shore said: nothing from here goes anywhere.',
      W('Ha. Says who? The ice did.'),
      "(Stand-in.) He's quiet a while, jigging.",
      W("I never went anywhere. Forty-some winters in this one hole. You tell her the ice went north on the train. And tell her I said go."),
    ], pairNext);
  }
  function teenTalk(f, n, W) {
    const s = S();
    if (!s.met.teen) {
      s.met.teen = 1;
      save();
      return say2([W('Senior year. Every place I applied is at least four hours from here.'), W("Nothing from here goes anywhere. That's kind of the point of here.")]);
    }
    if (s.told.teen && s.told.ang && !s.done.pair && present('ang')) return pairClose();
    if (s.done.pair) return say2([W("I'm still going. He knows."), W('Cut it, keep it open. He says the lake takes it back in an hour. Like it wants you to stay.')]);
    if (s.topic.train && !s.told.teen)
      return ask2('(Stand-in.) She is looking at the ice like it owes her money.', [
        ['Tell her about the ice', () => tellTeen(W)],
        ['Just stand here', () => say2([W("You can stand here. It's a free pond.")])],
      ]);
    if (s.told.teen) return say2([W(present('ang') ? 'Is that him in the red one? Okay. Okay, going.' : "He's not out. I'll wait. It's not like I've got somewhere to be. Yet.")]);
    return say2([[W("My grandma says I'll come back. Everybody's grandma says that.")], [W("I come down here to look at it. I don't know why. It's a pond.")]][n % 2]);
  }
  function tellTeen(W) {
    const s = S();
    s.told.teen = 1;
    save();
    say2([
      '(Stand-in.) You tell her what the old man in the red shack said: in the ice-cutting days the ice from this pond went north by the carload and cooled the trains.',
      W('...So the lake left. Every winter they cut it.'),
      W('And it was still here in the spring.'),
      "(Stand-in.) She stands up and brushes off her knees.",
      W(present('ang') ? 'Is he the one in the red shack? I want to know how to do one thing here before I go.' : "When he's out I'm going to ask him how he does the hole. One thing here I'll know how to do."),
    ], pairNext);
  }
  // when both have been told and both are out, the two of them meet at once (else on your next talk to either)
  function pairNext() {
    const s = S();
    if (s.told.teen && s.told.ang && !s.done.pair && present('teen') && present('ang')) pairClose();
    else DLG = null;
  }
  function pairClose() {
    const s = S();
    s.done.pair = 1;
    save();
    const T1 = l => [NAME.teen, '(Stand-in.) ' + l],
      A1 = l => [NAME.ang, '(Stand-in.) ' + l];
    say2([
      '(Stand-in.) The girl from the shore walks out on the trail to the red shack.',
      T1('Show me the hole thing.'),
      A1('Cut it, keep it open. Skim it every few minutes or the lake takes it back.'),
      '(Stand-in.) He hands her the skimmer and lets her clear his hole. Then he drills a second one, a few steps off, where he has never fished.',
      A1('Forty years in one hole. Somebody ought to try the next one.'),
      T1("I'm still going."),
      A1('I know. The ice goes too. Comes back every winter.'),
      '(Stand-in.) Neither of them says the other was wrong.',
    ]);
  }
  function lakeNow() {
    // what's really out there right now, the way you'd tell it
    let n = 0;
    for (const f of Object.values(FOLK)) if (f.vis && iceCell(...cellOf(f))) n++;
    const bits = [];
    if (present('ang')) bits.push('one red shack');
    bits.push((NUM[n] || n) + (n === 1 ? ' person' : ' people') + ' on the ice');
    if (SEEN.flag) bits.push('a flag went up');
    if (SEEN.fish) bits.push('a fish came out');
    if (!isOpen()) bits.push('a hole that closed by itself');
    while (bits.length > 2 && bits.join(', ').length > 48) bits.pop();
    return bits.join(', ');
  }
  function womTalk(f, n, W) {
    const s = S();
    if (!s.met.wom) {
      s.met.wom = 1;
      save();
      return say2([W("My mother can't get down here anymore. After lunch she naps, and I walk down and tell her what's on the lake.")]);
    }
    if (s.done.wom)
      return say2(
        [
          [W('She asked me how many holes. I didn\'t know. So now I count.')],
          [W('Mom always said fishing is a cruel way to spend a Saturday. Dad said it was the only quiet he ever got. They had that argument for fifty years.')],
          [W("Tonight we'll say Luther's evening prayer, the one she taught me. Then I'll tell her the lake again, slower.")],
        ][n % 3]
      );
    const opts = [];
    if (!SEEN.onIce) opts.push(["I haven't been out yet", () => say2([W('Go look, then. I have a few minutes.')])]);
    opts.push(['Same as always', () => say2([W("That's what I always tell her. And she always says, 'That's not what I asked.'")])]);
    opts.push(['Lots of shacks, everybody out', () => say2([W("That's how she remembers it. That's what I'd have said too."), "(Stand-in.) She nods, but she doesn't write it down."])]);
    if (SEEN.onIce) {
      const now = lakeNow();
      opts.push([cap(now), () => womTrue(now, W)]);
    }
    asAs('wom', "(Stand-in.) What's out there today? You've been closer than me.", opts);
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  function womTrue(now, W) {
    const s = S();
    s.done.wom = 1;
    save();
    say2([
      W(cap(now) + '.'),
      '(Stand-in.) She takes a pen out of her mitten and writes it on the back of her hand, the way her mother taught her to write grocery lists.',
      W("Not 'same as always.' She'll know the difference. She always knew."),
      "(Stand-in.) She steps off the grass onto the ice, just to the edge, and starts counting for herself.",
    ]);
  }

  // ------------------------------------------------------------------ the door: the hole nobody drilled
  function feed(why) {
    const s = S();
    if (s.fed >= 3) return [why]; // already as far as it goes: no new hole, nobody new walks out
    s.fed++;
    save();
    syncDoor();
    const h = FED_HOLES[s.fed - 1];
    const lines = [why, '(Stand-in.) When you straighten up, there is another round hole in the ice, lit the same way.'];
    if (h && present(h.who)) lines.push('(Stand-in.) ' + { teen: 'The girl from the shore', wom: 'The woman from the path', dad: 'The dad with the tip-ups' }[h.who] + ' has walked out to it. ' + (h.who === 'wom' ? 'She' : h.who === 'dad' ? 'He' : 'She') + ' is looking down.');
    return lines;
  }
  function doorLook() {
    const s = S();
    for (const h of D.door.hooks) {
      try {
        const r = h(s, 'look');
        if (r) return say2(r);
      } catch (e) {}
    }
    if (!isOpen()) return say2(['(Stand-in.) A frozen circle, the same color as the rest of the ice. Snow has sifted into it.']);
    const lines =
      s.fed > 0
        ? ['(Stand-in.) The round hole is still lit from below. There are ' + NUM[s.fed + 1] + ' of them now.']
        : [
            '(Stand-in.) A hole in the ice, perfectly round. No shavings, no slush, no knee print beside it. No tracks come to it.',
            "(Stand-in.) The water in it isn't black. Far down there are lights: a rink on a Saturday night, a warming house, music you can almost hear.",
          ];
    const opts = [
      ['Leave it', () => (DLG = null)],
      ['Look in', () => lookIn()],
      ["That's the old rink", () => oldRink()],
    ];
    if (s.real) opts.push(['Nobody knelt here', () => solve()]);
    else opts.push(["Something's off", () => say2(["(Stand-in.) You can't say what yet. You haven't looked at a real hole up close. There are plenty out here."])]);
    say2(lines, () => {
      ask2('(Stand-in.) What do you do?', opts);
      DLG.r11 = 'door';
    });
    DLG.r11 = 'door';
  }
  function lookIn() {
    const lines = [
      "(Stand-in.) You lean over. Down there it's always the fifties and always Saturday night. Nobody falls. Nobody goes home. Nobody is cold.",
      "(Stand-in.) It's the lake the way somebody would tell it. You notice you've stopped feeling your hands.",
    ];
    say2(lines.concat(feed('').slice(1)));
    DLG.r11 = 'look';
  }
  function oldRink() {
    say2(
      [
        '(Stand-in.) It\'s true. There was a big rink on this lake in the fifties and sixties, with a warming house, lights and music, and people still talk about it.',
        "(Stand-in.) But it isn't what's here. The lights brighten, the way a story does when you agree with it.",
      ].concat(feed('').slice(1))
    );
    DLG.r11 = 'look';
  }
  function solve() {
    const s = S();
    s.solved = 1;
    save();
    syncDoor();
    D.door.solved = true;
    CLOSE.t = frame;
    const lines = [
      '(Stand-in.) You kneel where the knee print should be. The snow there is smooth.',
      "(Stand-in.) Every hole on this lake has somebody's knees beside it, somebody's shavings, somebody's slush. This one was never cut. It was told.",
      '(Stand-in.) And the lake does what it does to any hole nobody keeps open. A skin of ice slides over the lights. Then another. Snow sifts in.',
      "(Stand-in.) It's a frozen circle now, the color of the rest of the ice.",
    ];
    if (s.fed > 0) lines.push('(Stand-in.) Out on the lake the other round holes go grey and close the same way.');
    if (present('ang')) lines.push([NAME.ang, "(Stand-in.) Huh. Didn't cut that one. Nobody did."]);
    say2(lines);
  }
  const CLOSE = { t: 0 };
  function holeLook(h) {
    const s = S();
    const open = h.by && present(h.by === 'pair' ? 'ang' : h.by);
    s.real = 1;
    save();
    if (h.by === 'ang' && present('ang'))
      return say2([[NAME.ang, "(Stand-in.) That's mine. Skim it, don't step in it."], '(Stand-in.) A ring of grey auger shavings, slush in the water, a knee print in the snow where he kneels. The water is black. You can see your own hat in it and nothing else.']);
    if (open) return say2(['(Stand-in.) A hole somebody is keeping open: shavings, slush, a knee print beside it. The water is black. You see your own hat in it and nothing else.']);
    return say2([
      "(Stand-in.) An old hole from somebody's morning, skinned over: a ring of auger shavings frozen grey, a crust of slush, a knee print where they knelt to skim it.",
      '(Stand-in.) Somebody stood here, cold, and waited. You can tell.',
    ]);
  }
  let LAKE_SEEN = 0;
  function iceLook() {
    if (LAKE_SEEN++ % 3)
      return say2([night() ? '(Stand-in.) Ice under snow, and nobody on it. The anglers went in before dark.' : '(Stand-in.) Ice, with snow packed on it by the wind. It holds.']);
    return say2([
      "(Stand-in.) Antigo Lake, frozen. It was Kellogg's Pond once, behind a mill dam on Spring Brook; the dam at Fourth Avenue was rebuilt in 1936.",
      '(Stand-in.) Three basins, about thirty acres. In winter the city lets the water down so spring doesn\'t flood.',
    ]);
  }
  extend('lookAt', function (next, x, y) {
    if (outdoors() && x > 900 && x < 990 && y > 905 && y < 940) {
      const f = folkAt(x, y);
      if (f) return talk(f);
      if (x === DOOR[0] && y === DOOR[1]) return doorLook();
      const fh = FED_HOLES.findIndex((h, i) => i < S().fed && h.x === x && h.y === y);
      if (fh >= 0) return isOpen() ? doorLook() : say2(['(Stand-in.) A frozen circle. You would never know.']);
      const t = present('dad') && TIPS.find(q => q.x === x && q.y === y);
      if (t) return tipLook(t);
      if (x === SHACK[0] && y === SHACK[1] && present('ang'))
        return say2([
          '(Stand-in.) A portable shack: red canvas that flips up over a sled tub. Inside, a little heater, a bucket to sit on, and his hole.',
          '(Stand-in.) He drags the whole thing home behind him every night.',
        ]);
      if (x === BUCKET[0] && y === BUCKET[1] && present('mus')) return say2(['(Stand-in.) A five-gallon bucket: a seat, a tackle box and, at the bottom, three perch in the snow.']);
      const h = HOLES.find(q => q.x === x && q.y === y && holeShown(q));
      if (h) return holeLook(h);
      if (thinCell(x, y)) return say2(THIN_LINES);
      if (iceCell(x, y) || (WATER(x, y) && x >= BASIN.x0 && y >= BASIN.y0)) return iceLook();
    }
    return next(x, y);
  });

  // ------------------------------------------------------------------ drawing (1 px #1a1410 ink, flat 3-tone fills, whole pixels)
  const ICE = '#ccdce8',
    ICE_HI = '#ecf2f8',
    ICE_LO = '#a8bccc',
    PACK = '#dde7ee',
    PACK_LO = '#b8c8d4',
    SHAV = ['#8e9aa4', '#b4c0ca', '#6e7a84'],
    WAT = '#1e2a36',
    WAT_HI = '#33465a';
  const inView = (x, y) => x > camX - 2 && x < camX + SW / T + 2 && y > camY - 1 && y < camY + SH / T + 2;
  function disk(cx, cy, r, c) {
    for (let dy = -r; dy <= r; dy++) {
      const w = Math.floor(Math.sqrt(r * r - dy * dy) + 0.35);
      F(c, cx - w, cy + dy, 2 * w + 1, 1);
    }
  }
  // the ground layer: trails, holes, the door (screen px; drawn over the ice tiles, under people)
  extend('drawStreets', function (next) {
    next();
    if (!outdoors()) return;
    if (camX > 990 || camX + SW / T < 911 || camY > 940 || camY + SH / T < 910) return;
    try {
      const ox = Math.round(camX * T),
        oy = Math.round(camY * T);
      const X = x => Math.round(x * T) - ox,
        Y = y => Math.round(y * T) - oy;
      // the thin ice at the narrows: wet grey, darker toward the bridge, open water at its foot (flat bands, whole pixels)
      for (let y = 914; y <= 937; y++)
        for (let x = 912; x <= 914; x++) {
          if (!thinCell(x, y) || !inView(x, y)) continue;
          const sx = X(x),
            sy = Y(y),
            jag = hash(x * 13, y * 7) % 6;
          if (x === 914) {
            F('#b4c2ce', sx, sy, 32, 32); // wet grey ice, its east edge ragged against the snow
            F('#ccdce8', sx + 26 - jag, sy, 6 + jag, 32);
            for (let i = 0; i < 4; i++) F('#98a8b6', sx + (hash(x + i, y) % 22), sy + (hash(y + i, x) % 28), 4, 2);
          } else if (openCell(x, y)) {
            F('#7e8e9c', sx, sy, 32, 32); // rotten grey ice going to water
            F('#1e2a36', sx, sy, 16 + jag, 32); // open water, one run down the bridge's side
            F(K, sx + 16 + jag, sy, 1, 32); // its ragged edge
            F('#33465a', sx + 3 + (((frame >> 4) + y) % 8), sy + 9 + (y % 3) * 6, 5, 1); // the current moving
            F('#33465a', sx + 2 + (((frame >> 4) + y * 3) % 10), sy + 20, 4, 1);
          } else {
            F('#98a8b6', sx, sy, 32, 32); // darker, wetter, thinner
            for (let i = 0; i < 5; i++) F('#7e8e9c', sx + (hash(x * 3 + i, y) % 26), sy + (hash(y * 5 + i, x) % 28), 5, 2);
          }
        }
      // packed trails, stamped by boots
      for (const [x, y] of TRAIL) {
        if (!inView(x, y) || !iceCell(x, y)) continue;
        const sx = X(x),
          sy = Y(y);
        const l = onTrail(x - 1, y),
          r = onTrail(x + 1, y),
          u = onTrail(x, y - 1) || !iceCell(x, y - 1),
          d = onTrail(x, y + 1);
        const a = l ? 0 : 9,
          b = r ? 32 : 23,
          c = u ? 0 : 9,
          e = d ? 32 : 23;
        F(PACK_LO, sx + a, sy + c + 1, b - a, e - c);
        F(PACK, sx + a, sy + c, b - a, e - c - 1);
        for (let i = 0; i < 5; i++) {
          const hx = a + 2 + (hash(x * 5 + i, y * 3) % Math.max(1, b - a - 5)),
            hy = c + 2 + (hash(y * 7 + i, x) % Math.max(1, e - c - 5));
          F(PACK_LO, sx + hx, sy + hy, 3, 2); // boot dimples
        }
      }
      // real holes
      for (const h of HOLES) {
        if (!holeShown(h) || !inView(h.x, h.y)) continue;
        const open = h.by && present(h.by === 'pair' ? 'ang' : h.by);
        drawHole(X(h.x) + 16, Y(h.y) + 16, open, h.x * 3 + h.y);
      }
      if (present('dad')) for (const t of TIPS) if (inView(t.x, t.y)) drawHole(X(t.x) + 16, Y(t.y) + 18, true, t.x + t.y * 5, 3);
      // the door and the holes it opened
      const open = isOpen();
      if (inView(DOOR[0], DOOR[1])) drawDoorHole(X(DOOR[0]) + 16, Y(DOOR[1]) + 16, open, 0);
      FED_HOLES.forEach((h, i) => {
        if (i < S().fed && inView(h.x, h.y)) drawDoorHole(X(h.x) + 16, Y(h.y) + 16, open, i + 1);
      });
    } catch (e) {}
  });
  function drawHole(cx, cy, open, seed, r0) {
    const r = r0 || 5;
    // auger shavings thrown out round it, frozen in
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * 6.283 + (hash(seed, i) % 10) / 10,
        d = r + 3 + (hash(i, seed) % 4);
      F(SHAV[hash(seed + i, 7) % 3], cx + Math.round(Math.cos(a) * d), cy + Math.round(Math.sin(a) * d * 0.7), 3, 2);
    }
    for (let i = 0; i < 8; i++) F(SHAV[2], cx - 9 + (hash(seed, i * 5) % 18), cy + 5 + (hash(i, seed * 3) % 4), 2, 1); // the heap kicked aside
    // the knee print beside it
    F(ICE_LO, cx + r + 3, cy - 2, 4, 6);
    F(ICE_LO, cx + r + 8, cy - 1, 3, 5);
    disk(cx, cy, r + 2, '#d4e0e8'); // slush ring
    disk(cx, cy, r + 1, open ? K : ICE_LO);
    if (open) {
      disk(cx, cy, r, WAT);
      F(WAT_HI, cx - 2, cy - 2, 2, 1);
      F('#d4e0e8', cx + 1, cy, 2, 1); // a crumb of slush floating
    } else {
      disk(cx, cy, r, '#b8c8d4');
      F(ICE_HI, cx - 2, cy - 1, 3, 1);
    }
  }
  function drawDoorHole(cx, cy, open, n) {
    const r = 7;
    if (!open) {
      const k = Math.min(1, (frame - CLOSE.t) / 120);
      disk(cx, cy, r + 1, ICE_LO);
      disk(cx, cy, r, k < 1 && CLOSE.t ? WAT : ICE);
      if (k < 1 && CLOSE.t) disk(cx, cy, Math.max(0, Math.round(r * k)), ICE);
      F(ICE_HI, cx - 3, cy - 2, 4, 1);
      F(ICE_HI, cx + 1, cy + 2, 3, 1);
      return;
    }
    // a perfect circle in untouched snow: no shavings, no slush, no knee print
    disk(cx, cy, r + 1, K);
    disk(cx, cy, r, '#26345a'); // lit from below
    disk(cx, cy, r - 1, '#10182a');
    // far down: a string of lights and skaters going round, nobody falling
    const t = frame + n * 37;
    for (let i = 0; i < 5; i++) F((t >> 4) % 5 === i ? '#fff8c0' : '#ffd860', cx - 4 + i * 2, cy - 3 + (i === 0 || i === 4 ? 0 : 1), 1, 1);
    for (let i = 0; i < 3; i++) {
      const a = t / 40 + (i * 6.283) / 3;
      F('#e8eef8', cx + Math.round(Math.cos(a) * 3), cy + 1 + Math.round(Math.sin(a) * 2), 1, 2);
    }
    F('#c8a040', cx + 3, cy + 3, 2, 1); // the warming house window
  }
  // after dark the lit holes show through the night tint (flat pixels over it, like the town's lit windows)
  if (typeof drawNight === 'function')
    extend('drawNight', function (next) {
      next();
      try {
        if (!outdoors() || !isOpen() || typeof SKY === 'undefined' || SKY.d <= 0.15) return;
        const ox = Math.round(camX * T),
          oy = Math.round(camY * T);
        const L = [DOOR].concat(FED_HOLES.slice(0, S().fed).map(h => [h.x, h.y]));
        L.forEach(([x, y], n) => {
          if (!inView(x, y)) return;
          const cx = Math.round(x * T) - ox + 16,
            cy = Math.round(y * T) - oy + 16,
            t = frame + n * 37;
          disk(cx, cy, 7, '#d8b050'); // the only light out on the lake
          disk(cx, cy, 6, '#2a3050');
          for (let i = 0; i < 5; i++) F((t >> 4) % 5 === i ? '#fff8c0' : '#ffd860', cx - 4 + i * 2, cy - 3 + (i === 0 || i === 4 ? 0 : 1), 1, 1);
          F('#c8a040', cx + 3, cy + 3, 2, 1);
          for (let i = 0; i < 3; i++) {
            const a = t / 40 + (i * 6.283) / 3;
            F('#e8eef8', cx + Math.round(Math.cos(a) * 3), cy + 1 + Math.round(Math.sin(a) * 2), 1, 2);
          }
        });
      } catch (e) {}
    });
  // the props layer: people, the shack, tip-ups, the bucket (world px; depth-sorted with the town)
  extend('visibleProps', function (next) {
    const v = next();
    if (!outdoors() || camX > 990 || camX + SW / T < 912 || camY > 940 || camY + SH / T < 908) return v;
    const add = [];
    for (const f of Object.values(FOLK)) if (f.vis && inView(f.x, f.y)) add.push({ k: 'r11b', f, x: f.x, y: f.y });
    if (present('ang') && inView(SHACK[0], SHACK[1])) add.push({ k: 'r11b', shack: 1, x: SHACK[0] + 0.5, y: SHACK[1] + 0.8 });
    if (present('mus') && inView(BUCKET[0], BUCKET[1])) add.push({ k: 'r11b', bucket: 1, x: BUCKET[0] + 0.5, y: BUCKET[1] + 0.7 });
    if (present('dad')) for (const t of TIPS) if (inView(t.x, t.y)) add.push({ k: 'r11b', tip: t, x: t.x + 0.5, y: t.y + 0.62 });
    if (D.door.drawHooks.length && inView(DOOR[0], DOOR[1])) add.push({ k: 'r11b', hook: 1, x: DOOR[0] + 0.5, y: DOOR[1] + 0.6 });
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r11b') return next(p);
    try {
      if (p.f) return drawFolk(p.f);
      if (p.shack) return drawShack(Math.round(p.x * T), Math.round(p.y * T));
      if (p.bucket) return drawBucket(Math.round(p.x * T), Math.round(p.y * T));
      if (p.tip) return drawTip(p.tip, Math.round(p.x * T), Math.round(p.y * T));
      if (p.hook) for (const h of D.door.drawHooks) h(DOOR[0] * T + 16, DOOR[1] * T + 16);
    } catch (e) {}
  });
  // the winter man's sheet with its red coat turned dark navy (only the coat's dark saturated reds move; skin, boots,
  // scarf, outline untouched), so the man with a bucket is in the winter set but doesn't wear the dad's coat
  const NAVY = {};
  function navySheet(d) {
    if (NAVY[d.id]) return NAVY[d.id];
    if (!d.im || !d.im.naturalWidth) return null;
    const c = document.createElement('canvas');
    c.width = d.im.naturalWidth;
    c.height = d.im.naturalHeight;
    const g = c.getContext('2d');
    g.drawImage(d.im, 0, 0);
    const D = g.getImageData(0, 0, c.width, c.height),
      p = D.data;
    for (let i = 0; i < p.length; i += 4) {
      if (!p[i + 3]) continue;
      const r = p[i],
        gg = p[i + 1],
        b = p[i + 2],
        mx = Math.max(r, gg, b),
        mn = Math.min(r, gg, b);
      // a coat red: red clearly highest, green and blue close together, dark to mid, strongly coloured
      if (r === mx && mx - mn > 40 && Math.abs(gg - b) < 14 && mx < 190 && (mx + mn) / 2 < 120) {
        const k = mx / 165; // keep its shade (dark fold, mid, light) as a navy of the same value
        p[i] = Math.round(38 * k);
        p[i + 1] = Math.round(58 * k);
        p[i + 2] = Math.round(110 * k);
      }
    }
    g.putImageData(D, 0, 0);
    return (NAVY[d.id] = Object.assign(Object.create(d), { var: { 1: c } }));
  }
  const pickSheet = id => {
    const w = SHEET[id],
      d = typeof TFS !== 'undefined' && TFS.find(q => q.id === w[0]);
    if (!d) return null;
    if (w[1] === 'navy') {
      const n = navySheet(d);
      return n ? { d: n, v: 1 } : { d, v: 0 };
    }
    return { d, v: w[1] };
  };
  function drawFolk(f) {
    const x = Math.round(f.x * T),
      y = Math.round(f.y * T);
    F(ICE_LO, x - 7, y - 1, 14, 2); // a flat shadow on the snow
    F(ICE_LO, x - 5, y + 1, 10, 1);
    const pick = pickSheet(f.id);
    const fr = f.moving ? (f.t >> 3) & 3 : (f.t >> 6) % 7 === 0 ? 3 : 0;
    // the jigging rod: a short stick and a line down into the hole
    if (!f.moving && !staring(f.id) && (f.id === 'ang' || f.id === 'mus' || (f.id === 'teen' && S().done.pair && present('ang'))) && f.dir === 'down') {
      const bob = (frame >> 4) % 2;
      F(K, x + 6, y - 15, 2, 9);
      F('#7a5434', x + 6, y - 14, 1, 7);
      F('#5a5a64', x + 7, y - 7, 1, 13 + bob);
    }
    if (pick) tfsDraw(pick, x, y, f.dir, fr);
    // the girl's alarm when a flag goes up: a speech mark of plain pixels
    if (f.id === 'kid' && KIDRUN.to && (frame >> 3) % 2) {
      const bx = x + 9,
        by = y - 46; // beside her head, so it never reads as part of someone behind her
      F(K, bx, by, 9, 13);
      F('#ffffff', bx + 1, by + 1, 7, 11);
      F(K, bx - 2, by + 10, 3, 2); // the tail toward her
      F('#c83a2a', bx + 3, by + 3, 3, 5);
      F('#c83a2a', bx + 3, by + 9, 3, 2);
    }
  }
  function drawShack(x, y) {
    // a flip-over portable: a black sled tub on the ice, red canvas up over its frame (no lettering)
    const L = x - 17,
      B = y;
    F(K, L, B - 8, 34, 9);
    F('#2a2c34', L + 1, B - 7, 32, 7);
    F('#4a4e5a', L + 1, B - 7, 32, 2); // the tub's lip
    F(K, L + 2, B - 39, 30, 32);
    F(K, L + 4, B - 41, 26, 2);
    F('#c84a36', L + 3, B - 38, 28, 30); // canvas, lit side
    F('#a83a2a', L + 3, B - 38, 6, 30); // the shaded side
    F('#a83a2a', L + 25, B - 38, 6, 30);
    F('#e06048', L + 5, B - 40, 24, 2); // the curve of the top
    F('#7a2618', L + 9, B - 38, 1, 30); // frame poles under the canvas
    F('#7a2618', L + 24, B - 38, 1, 30);
    F(K, L + 12, B - 30, 10, 22); // the door flap, rolled half up
    F('#3a1a14', L + 13, B - 29, 8, 21);
    F('#a83a2a', L + 12, B - 31, 10, 3);
    F(ICE_HI, L + 5, B - 41, 24, 1); // snow on the top
    F(ICE_HI, L + 3, B - 39, 4, 1);
    // the sled's tow rope back to shore
    F(K, L + 33, B - 5, 5, 1);
    if (!night() && (frame >> 5) % 3 === 0) F('#dfe4e8', L + 28, B - 46, 2, 2); // the heater's breath out the vent
  }
  function drawBucket(x, y) {
    F(K, x - 6, y - 13, 12, 13);
    F('#e8e4d8', x - 5, y - 12, 10, 11);
    F('#c8c0b0', x + 2, y - 12, 3, 11);
    F('#f4f2ea', x - 5, y - 12, 10, 2);
    F(K, x - 5, y - 15, 10, 1); // the handle
    F(K, x - 6, y - 14, 1, 2);
    F(K, x + 5, y - 14, 1, 2);
  }
  function drawTip(t, x, y) {
    // two sticks crossed over the hole, a spring and a flag
    F(K, x - 12, y - 4, 24, 4);
    F('#9a6a40', x - 11, y - 3, 22, 2);
    F(K, x - 2, y - 9, 4, 13);
    F('#7a5434', x - 1, y - 8, 2, 11);
    if (t.up) {
      const w = (frame >> 3) % 2;
      F(K, x, y - 26, 2, 18); // the spring steel, standing
      F(K, x + 2, y - 27, 9, 7);
      F('#e8862a', x + 2, y - 26, 8 - w, 5);
      F('#c86a1a', x + 2, y - 22, 8 - w, 1);
    } else {
      F(K, x - 1, y - 9, 12, 3); // the flag folded down along the stick
      F('#e8862a', x + 3, y - 8, 7, 1);
    }
  }
  // the view down the hole, drawn as a round panel above the box while you look in (screen px)
  extend('dlgDraw', function (next, ...a) {
    try {
      if (DLG && DLG.r11 === 'look') drawLookIn();
    } catch (e) {}
    return next(...a);
  });
  function drawLookIn() {
    const r = 54,
      cx = Math.round(SW / 2),
      cy = Math.max(r + 8, Math.round((SH - 64) / 2) - 4);
    disk(cx, cy, r + 2, K);
    disk(cx, cy, r + 1, '#e8e4d8');
    disk(cx, cy, r, '#18203a'); // a Saturday night sky
    // the rink: an oval of ice
    for (let dy = -14; dy <= 14; dy++) {
      const w = Math.floor(Math.sqrt(1 - (dy * dy) / 196) * 40);
      F(dy < -10 ? '#c8d4e4' : '#a8bccc', cx - w, cy + 18 + dy, 2 * w + 1, 1);
    }
    // the warming house, one lit window
    F(K, cx - 46, cy - 6, 22, 18);
    F('#7a5434', cx - 45, cy - 5, 20, 16);
    F(K, cx - 48, cy - 10, 26, 5);
    F('#5a3a22', cx - 47, cy - 9, 24, 3);
    F('#ffd860', cx - 39, cy, 7, 6);
    // a string of lights across, sagging
    for (let i = 0; i <= 20; i++) {
      const x = cx - 44 + i * 4.4,
        y = cy - 24 + Math.round(Math.sin((i / 20) * 3.1416) * 7);
      F(K, x, y, 1, 1);
      if (i % 2 === 0) F((frame >> 4) % 4 === (i >> 1) % 4 ? '#fff8c0' : ['#ffd860', '#e86040', '#60c0e8', '#80e070'][(i >> 1) % 4], x - 1, y + 1, 3, 3);
    }
    // skaters going round and round; nobody falls
    for (let i = 0; i < 9; i++) {
      const a = frame / 70 + (i * 6.283) / 9,
        x = cx + Math.round(Math.cos(a) * 32),
        y = cy + 18 + Math.round(Math.sin(a) * 9);
      F(K, x - 2, y - 9, 5, 10);
      F(['#c83a2a', '#3a5a9a', '#2e6a3a', '#e8c040'][i % 4], x - 1, y - 8, 3, 5);
      F('#e2b48e', x - 1, y - 9, 3, 2);
      F('#2a2224', x - 1, y - 3, 3, 3);
    }
  }

  syncDoor();
  D._dbg = { FOLK, TIPS, KIDRUN, SEEN, HOLES, TRAIL, FED_HOLES };
  D.reach = {
    ride: 'MAP > PLACES > Antigo Lake: you land at ' + ARRIVE.join(',') + ', facing the ice',
    door: 'the round hole at ' + DOOR.join(',') + ': from the landing spot step left once, then face down and press A',
  };
})();
