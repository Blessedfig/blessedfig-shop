'use strict';
// =====================================================================
//  DRAFT r16-world-outer (game bots, round 16, World of Antigo). Hidden: loads only with ?draft=r16-world-outer.
//  "The sunny side" (working title): noon on Fifth Avenue between Clermont and Superior, a December weekday.
//  Code only: no image file is added or changed, and nothing is written to the game's save. The draft's own state lives in
//  localStorage 'unwritten-draft-r16-world-outer', tied to the save it was played in (G.started), so a NEW GAME starts it fresh.
//
//  1. THE PLACE. The north sidewalk of the 700 block of Fifth (cells 755-788, rows 955-956), from the BMO corner at
//     Clermont to the Chase corner at Superior, with Dixie Lunch's door (716) in the middle.
//  2. THE LOW SUN (a study for the Painter, the whole set): by day every building in town casts its shadow away from the
//     real sun, as long as the sun's height makes it (at a December noon in Antigo, about 21 degrees up: 2.5 times the
//     wall's height), in one flat whole-pixel tone, cooled a step on snow. At noon the south side of Fifth throws the street
//     into shade and the north sidewalk is the sunny side. Overcast (snowing) days and night keep the game's own shadows.
//  3. STAGE 1, ALIVE. On weekdays from about 11:30 to 1:30 the sunny side fills: a mail carrier in and out of every door,
//     a woman with a bank bag (the bank, then a to-go order at Dixie), a man who reads the noon off his shadow before Dhuhr,
//     a young man with a thirty-minute lunch who eats in his truck, a mother and a little girl (the bank, then grilled
//     cheese), a retired teacher walking laps in the sun. Inside Dixie Lunch's counter, a widower on the same stool every
//     weekday, and a man in coveralls. Quieter before and after, a little on Saturday, nobody at night.
//     Tell the young man the end stool is open (the widower says so) and he eats at the counter from then on.
//  4. THE DOOR FOR THE STORIES SIDE: the lamp post in front of 710 throws a shadow the wrong way, south across the street
//     toward the sun, at every hour; up close it is a line of small handwriting ("stay a little longer it's still noon").
//     Reading it costs (people stop in the sun; the block's shadows stick at noon and fill with writing; the street becomes
//     a ruled page). A lesser fiction (Aesop's North Wind and the Sun) settles it at a small cost. The truth is a measure
//     you make yourself at the curb: two fists up to the sun, your own shadow north up the bricks. A shadow can't point at
//     the sun. Hooks: window.DRAFT_R16_WORLD_OUTER.
//  Preview: &hour=12 (0-24, also moves the sun), &day=tue (sun..sat), &drift=1..3 (once per save per page load), &nosnow.
//  ALL TEXT IS A STAND-IN for Christian to rewrite. No real person: everyone here is invented and unnamed; no staff or owner
//  of any business appears, and no business front is drawn on or changed.
// =====================================================================
// the kid's step in progress (play.js's own P), reached here before the draft's people table shadows the name
const R16O_STEP = () => (typeof P !== 'undefined' && P && isFinite(P.mx) ? P : { mx: 0, my: 0, t: 0 });
const DRAFT_R16_WORLD_OUTER = (() => {
  if (typeof extend !== 'function' || typeof PROPS === 'undefined' || typeof solidM !== 'function' || typeof MODES === 'undefined' || !MODES.walk) return null;
  const LK = 'unwritten-draft-r16-world-outer';
  const K = '#1a1410'; // ink
  const D = (window.DRAFT_R16_WORLD_OUTER = { err: '' });
  const note = e => (D.err = String(e && e.stack ? e.stack : e));

  // ------------------------------------------------------------------ state: own key, tied to the save it was played in
  const blank = () => ({ k: {}, met: {}, talks: {}, fed: 0, solved: 0, lesser: 0, stool: 0 });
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
    for (const [k, v] of Object.entries(blank())) if (s[k] === undefined) s[k] = v;
    return (ST = s);
  }
  function save() {
    try {
      localStorage.setItem(LK, JSON.stringify(S()));
    } catch (e) {}
  }

  // ------------------------------------------------------------------ the clock (who is out; the door never waits on it)
  const Q = new URLSearchParams(location.search);
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const DAY_FIX = (() => {
    const d = (Q.get('day') || '').toLowerCase().slice(0, 3);
    return DAYS.includes(d) ? DAYS.indexOf(d) : /^[0-6]$/.test(d) ? +d : null;
  })();
  if (HOUR_FIX !== null && !Q.has('sun') && typeof sunElevation === 'function' && typeof SKY !== 'undefined') {
    try {
      const n = new Date();
      SKY.sunFix = sunElevation(new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 0, 0) + (HOUR_FIX + 6) * 3600e3));
      SKY.urlSun = SKY.sunFix;
      SKY.next = 0;
      skyUpdate();
    } catch (e) {}
  }
  function clock() {
    let hr = 12,
      day = '2026-12-18';
    try {
      const a = antigoNow();
      hr = a.hr;
      day = a.day;
    } catch (e) {
      const d = new Date();
      hr = d.getHours() + d.getMinutes() / 60;
      day = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    let dow = new Date(day + 'T12:00:00Z').getUTCDay();
    if (HOUR_FIX !== null) hr = HOUR_FIX;
    if (DAY_FIX !== null) dow = DAY_FIX;
    return { hr, dow, md: day.slice(5), day };
  }
  const h = () => clock().hr;
  const weekday = () => {
    const d = clock().dow;
    return d >= 1 && d <= 5;
  };
  const saturday = () => clock().dow === 6;
  const between = (a, b) => h() >= a && h() < b;
  const SNOWY = () => typeof SKY !== 'undefined' && SKY.phase === 'snow';
  const WINTER = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : SNOWY());
  const snowing = () => (typeof wxSnowing === 'function' ? wxSnowing() > 0 : false);
  const elev = () => (typeof SKY !== 'undefined' && isFinite(SKY.elev) ? SKY.elev : between(7.6, 16.2) ? 15 : -10);
  const daylight = () => elev() > 2;
  const lunch = () => weekday() && between(11.5, 13.5); // the noon hour, about 11:30 to 1:30

  // the sun's direction from north (degrees, clockwise) at the game's hour in Antigo (same method as sky.js)
  function sunAz() {
    if (typeof SKY !== 'undefined' && SKY.mode === 'day') return 180; // "always day": a noon sun
    const c = clock(),
      d = new Date(c.day + 'T00:00:00Z'),
      t = new Date(d.getTime() + (c.hr + 6) * 3600e3); // Antigo is UTC-6 in winter
    const n = t.getTime() / 864e5 + 2440587.5 - 2451545.0,
      rad = Math.PI / 180;
    const L = (280.46 + 0.9856474 * n) % 360,
      g = ((357.528 + 0.9856003 * n) % 360) * rad;
    const lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad,
      eps = (23.439 - 4e-7 * n) * rad;
    const dec = Math.asin(Math.sin(eps) * Math.sin(lam)),
      ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam));
    const gmst = (((18.697374558 + 24.06570982441908 * n) % 24) + 24) % 24,
      ha = (gmst * 15 + -89.152) * rad - ra,
      lat = 45.14 * rad;
    const az = Math.atan2(-Math.sin(ha), Math.tan(dec) * Math.cos(lat) - Math.sin(lat) * Math.cos(ha)) / rad;
    return (az + 360) % 360;
  }

  // ================================================================== 1. GEOMETRY (walking cells, from the game's own data)
  const X0 = 755,
    X1 = 788; // the north sidewalk of the 700 block: the BMO corner at Clermont to the Chase corner at Superior
  const WALK = 955,
    CURB = 956; // westbound lane by the doors, eastbound lane by the curb
  const DOORS = { bmo: 757, koss: 762, assoc: 768, dixie: 773, d710: 779, d700: 781, chase: 785 }; // door cells (row 955)
  const POST = [777, 956]; // the lamp in front of 710 (the game's own lamp at 777.5, 956.23)
  const INK = [957, 958, 959, 960].map(y => [777, y]); // its wrong shadow, across the roadway (never the south sidewalk)
  const LAND = [773, 956]; // in front of Dixie Lunch's door, facing it
  const WEST = [754, 953],
    EAST = [789, 953]; // where people turn the corner, up Clermont and up Superior
  const near = (x, y) => x >= 748 && x <= 796 && y >= 948 && y <= 964;
  const onWalk = (x, y) => x >= X0 && x <= X1 && (y === WALK || y === CURB);
  const inC = (L, x, y) => L.some(c => c[0] === x && c[1] === y);

  // ================================================================== 2. PEOPLE (all invented; every line a STAND-IN)
  // sheets: [winter sheet, other seasons sheet, variant] (the game's own townsfolk sheets, recoloured by variant).
  // tag: a tradition or lens; the drift never speaks through anyone tagged (their held lines are plain narration).
  const P = {
    // rc: a code recolour of the winter sheet's coat and hat (no image file): {h: hue 0..1, s: saturation scale}
    car: { name: 'The mail carrier', sh: ['winter_w', 'townwoman', 0], rc: { h: 0.58, s: 0.55, band: 'coat' } },
    bag: { name: 'A woman with a bank bag', sh: ['winter_w', 'townwoman', 0], rc: { h: 0.07, s: 0.5, band: 'coat' }, tag: 'Catholic' },
    dhu: { name: 'A man on his lunch break', sh: ['winter_m', 'townsman', 0], rc: { h: 0.54, s: 0.45 }, tag: 'Muslim' },
    yng: { name: 'A young man in a work jacket', sh: ['winter_m', 'townsman', 0] },
    mom: { name: 'A mother', sh: ['winter_w', 'townwoman', 0], rc: { h: 0.38, s: 0.42, band: 'coat' } },
    kid: { name: 'A little girl', sh: ['winter_c', 'student_g', 1], kid: 1 },
    tch: { name: 'A retired teacher, walking', sh: ['winter_ew', 'elder_w', 0], tag: 'secular' },
    err: { name: 'A man with a bank envelope', sh: ['winter_em', 'elder_m', 0] },
    // the widower, out on the step only for the meeting at Dixie's door (no route)
    wid: { name: 'The man from the counter', sh: ['winter_em', 'elder_m', 0], rc: { h: 0.1, s: 0.5 }, noRoute: 1, tag: 'Lutheran' },
  };
  // when each is out on the block
  P.car.when = () => (weekday() || saturday()) && between(11, 13.25);
  P.bag.when = () => lunch();
  P.dhu.when = () => weekday() && between(11.6, 12.75);
  P.yng.when = () => weekday() && between(12, 12.5) && !S().stool;
  P.mom.when = () => (weekday() && between(11.5, 13.5)) || (saturday() && between(10, 13));
  P.kid.when = P.mom.when;
  P.tch.when = () => (weekday() && between(11.25, 13.5)) || (saturday() && between(11.5, 13));
  P.err.when = () => weekday() && (between(9, 11.5) || between(13.5, 16.5));
  P.wid.when = () => !!MEET.on;
  const MEET = { on: 0, t: 0, played: 0 }; // the meeting at Dixie's door (not saved: it plays once, then both go in)
  const here = id => {
    try {
      return !!P[id].when();
    } catch (e) {
      return false;
    }
  };

  // ------------------------------------------------------------------ routes: walk, go in a door, come out, turn the corner
  // a route is a loop of steps: [x, y] to walk to (one axis at a time), {door: x, stay: frames}, {gone: frames} (around the
  // corner, out of sight). Eastbound walkers keep to the curb lane, westbound to the door lane, so people pass each other.
  const fromW = [[WEST[0], WEST[1]], [754, WALK], [755, CURB]];
  const toW = [[755, WALK], [754, WALK], [WEST[0], WEST[1]]];
  const fromE = [[EAST[0], EAST[1]], [789, WALK], [788, WALK]];
  const toE = [[788, CURB], [789, CURB], [EAST[0], EAST[1]]];
  const door = (x, stay) => [[x, CURB], { door: x, stay }];
  const ROUTES = {
    // in and out of every door on the block, eastbound, then up Superior and back around
    car: () => [...fromW, ...door(DOORS.bmo, 70), ...door(DOORS.koss, 60), ...door(DOORS.assoc, 70), ...door(DOORS.dixie, 60), ...door(DOORS.d710, 60), ...door(DOORS.d700, 50), ...door(DOORS.chase, 70), ...toE, { gone: 900 }],
    // the bank, then her to-go order at Dixie, then back toward Clermont (her office is around the corner)
    bag: () => [...fromW, ...door(DOORS.assoc, 300), ...door(DOORS.dixie, 360), [773, WALK], ...toW, { gone: 700 }],
    // from Superior: stops at the curb to look at his shadow on the bricks, coffee and pie at Dixie, then back east
    dhu: () => [...fromE, [781, WALK], [781, CURB], { look: 'up', stay: 150 }, [774, CURB], ...door(DOORS.dixie, 300), [774, CURB], ...toE, { gone: 800 }],
    // from his truck up Superior: a to-go bag at Dixie, then back to the truck
    yng: () => [...fromE, [774, WALK], [774, CURB], ...door(DOORS.dixie, 240), [774, CURB], ...toE, { gone: 1200 }],
    // the bank first (that's the deal), then grilled cheese
    mom: () => [...fromW, ...door(DOORS.bmo, 300), ...door(DOORS.dixie, 600), [772, WALK], ...toW, { gone: 900 }],
    // laps in the sun: east on the curb side, west by the doors
    tch: () => [...fromW, { look: 'down', stay: 600 }, [788, CURB], [788, WALK], [755, WALK], [755, CURB], [788, CURB], [788, WALK], [755, WALK], [754, WALK], [WEST[0], WEST[1]], { gone: 600 }],
    err: () => [...fromE, [785, WALK], { door: DOORS.chase, stay: 300 }, [785, WALK], [783, WALK], [783, CURB], ...toE, { gone: 1400 }],
  };
  ROUTES.kid = ROUTES.mom;
  const SPEED = { car: 0.045, bag: 0.04, dhu: 0.04, yng: 0.055, mom: 0.03, kid: 0.03, tch: 0.035, err: 0.032 };
  const LIVE = {};
  // stagger the starts so the block never fills or empties all at once
  const OFFSET = { car: 9, bag: 3, dhu: 4, yng: 3, mom: 3, kid: 3, tch: 3, err: 3 }; // each starts on the block (the teacher at the BMO corner, in view from the Fig Tree's door)
  function resetLive(id) {
    const r = ROUTES[id]();
    const L = (LIVE[id] = { x: r[0][0], y: r[0][1], dir: 'down', r, i: 0, wait: 0, hidden: 0, inDoor: 0, pause: 0, moving: false });
    // start partway along the loop, so people are already out when you arrive
    for (let k = 0; k < OFFSET[id]; k++) advanceStep(L, true);
    if (id === 'mom') placeKid();
    return L;
  }
  function advanceStep(L, jump) {
    L.i = (L.i + 1) % L.r.length;
    const s = L.r[L.i];
    if (Array.isArray(s) && jump) {
      L.x = s[0];
      L.y = s[1];
    }
    L.wait = 0;
  }
  const visible = id => here(id) && LIVE[id] && !LIVE[id].hidden && !LIVE[id].inDoor && LIVE[id].y >= 954;
  const cellOf = L => [Math.round(L.x), Math.round(L.y)];

  // ------------------------------------------------------------------ the drift (0 = none, up to 3)
  const fed = () => Math.min(3, S().fed | 0);
  const solved = () => !!S().solved;
  const spell = () => fed() > 0 && !solved();
  const held = id => spell() && visible(id); // everyone out on the sunny side stops in the sun, facing it

  const LINES = {
    car: {
      first: () => [
        '(Stand-in.) A satchel on one hip, a stack of envelopes held in a rubber band. "North side at noon, south side at ten. I time it so this half\'s in the sun."',
        '(Stand-in.) "Every door on this block, every day but Sunday. Bank, office, bank, the diner, next door, next door, bank. You learn the doors."',
      ],
      again: () => [
        '(Stand-in.) "First thing this city ever passed, in 1885, was how wide the sidewalks had to be. Board sidewalks, then. I think about that on the ice."',
        '(Stand-in.) "You read the number on the glass, not the sign. Signs change. Seven-sixteen\'s been seven-sixteen my whole route."',
      ],
      spell: () => ['(Stand-in.) "Nobody\'s waiting on the mail," the carrier says, standing in the sun with the envelopes held close. "Five more minutes."'],
    },
    bag: {
      first: () => [
        '(Stand-in.) A zippered bank bag under one arm. "Deposit, then my order at Dixie, then back. I take the north side. Everybody who works downtown knows: in December, this is the sunny side."',
        '(Stand-in.) "I get to work in the dark and leave in the dark this week. Sun\'s up about half past seven and down by quarter after four. This block at noon is my sun for the day."',
      ],
      again: () => [
        '(Stand-in.) "My grandmother stopped whatever she was doing at noon and said the Angelus. \'The Angel of the Lord declared unto Mary.\' I say it walking. It takes about one block."',
      ],
      spell: () => ['(Stand-in.) She has stopped in the middle of the sidewalk with the bank bag held to her chest and her face turned up into the sun. She doesn\'t go on.'],
    },
    dhu: {
      first: () => [
        '(Stand-in.) He has stopped at the curb and is looking, not at the sky, at his own shadow on the bricks. "Dhuhr comes in just after the sun goes over the top. You can see it. The shadow\'s shortest, then it starts to grow."',
        '(Stand-in.) "This week here that\'s about six minutes to twelve. I pray it at work, in the back room, on a clean mat. Five minutes. Then coffee and a slice of pie, and the rest of the shift."',
      ],
      again: () => [
        '(Stand-in.) "In December up here even the noon shadow is long. Two and a half of me, up the wall. The sun never gets far off the roofs across the street."',
        '(Stand-in.) "My father checked it with a stick in the yard. I check the phone, then I check the phone against my shadow. The shadow\'s never been wrong."',
      ],
      spell: () => ['(Stand-in.) He stands at the curb with his back to the bricks, facing the sun, not looking at his shadow any more. The time for the prayer comes and goes.'],
    },
    yng: {
      first: () => [
        '(Stand-in.) A work jacket with somebody else\'s name sewn over the pocket. "Thirty minutes. Clock out at twelve, clock in at twelve-thirty. I get it to go and eat in the truck."',
        '(Stand-in.) "Second week. Tires, out on the highway. Good job. I don\'t know anybody yet."',
      ],
      again: () => ['(Stand-in.) "Counter\'s all old guys. They all know each other. I\'d just be the new guy, sitting there."'],
      tellText: 'The end stool\'s open at twelve-fifteen. Every day.',
      told: () => [
        '(Stand-in.) "...Open, like nobody sits there?" He looks at the white bag in his hand, then at the door.',
        '(Stand-in.) "Huh. Okay." He heads for the door.',
      ],
      spell: () => ['(Stand-in.) "Five more minutes," the young man says, eyes shut, face up. "Nobody\'s timing me. Nobody\'s waiting."'],
    },
    mom: {
      first: () => [
        '(Stand-in.) "Bank, then grilled cheese. That\'s the deal." She holds a small mittened hand. "We\'re on our second lap of the deal."',
        '(Stand-in.) "I park on the far side on purpose, so we have to walk through the sun. She sleeps better."',
      ],
      again: () => ['(Stand-in.) "She asked why it\'s dark when I pick her up. I said the sun\'s tired in December. She said, \'Me too.\'"'],
      spell: () => ['(Stand-in.) "Five more minutes," the mother says, standing still, her face up. "Then the bank. Then the rest of it." She doesn\'t move.'],
    },
    kid: {
      first: () => ['(Stand-in.) "Is it lunch for everybody? Even the bank?"'],
      again: () => ['(Stand-in.) "Look! My shadow is climbing the bank! It\'s taller than Mom!" She stomps on it. It stays on the wall.'],
      spell: () => ['(Stand-in.) "Can we stay in the sun forever?" she asks, and nobody answers, and she stands still too.'],
    },
    tch: {
      first: () => [
        '(Stand-in.) Good boots, a scarf wound twice. "Clermont to Superior and back, four times, every noon. My doctor said walk. I said where. He said wherever the sun is in December. That\'s here."',
        '(Stand-in.) "Thirty-four years of eighth-grade science. I still can\'t walk past a shadow without measuring it."',
      ],
      again: () => [
        '(Stand-in.) "Go stand at the curb. Hold your fists out at arm\'s length, one on top of the other, and count up to the sun. Two fists. That\'s noon this week, the lowest it gets all year. In June it\'s nearly seven."',
        '(Stand-in.) "And your shadow will be up the bricks behind you, two and a half of you long. A shadow falls away from the sun. Always. That\'s the whole lesson."',
      ],
      third: () => [
        '(Stand-in.) "In 1921 the city voted ornamental lamps for Fifth. The paper called it the white way." She nods at the posts. "Not these ones. But lamps right here, a hundred years."',
        '(Stand-in.) "And Dixie\'s lot? Every fire map from 1904 to 1919 shows a one-storey building on it. Some things on this street just stay their size."',
      ],
      spell: () => ['(Stand-in.) The teacher has stopped mid-lap, face up into the sun, eyes shut. She isn\'t counting.'],
    },
    wid: {
      first: () => ['(Stand-in.) He has stepped out without his coat, holding the door. "Waiting on somebody."'],
      again: () => ['(Stand-in.) "Pie\'s better at the counter."'],
      spell: () => ['(Stand-in.) He stands in the doorway with the door held open, not going in or out.'],
    },
    err: {
      first: () => ['(Stand-in.) "Paying the gas bill in person. My wife says it\'s the twenty-first century. I say I like the walk."'],
      again: () => ['(Stand-in.) "They know me in there. That\'s worth the walk too."'],
      spell: () => ['(Stand-in.) "Five more minutes," he says, standing in the sun with the envelope. "Bill keeps."'],
    },
  };
  // a held person who carries a tradition or lens is shown, not voiced: their spell lines above are narration only.

  // ------------------------------------------------------------------ talking
  function face(L) {
    const dx = G.x - L.x,
      dy = G.y - L.y;
    L.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
  }
  function talk(id) {
    const s = S(),
      L = LINES[id],
      nm = P[id].name,
      lv = LIVE[id];
    lv.pause = 120;
    const lines = x => x.map(l => [nm, l]);
    if (held(id)) return say(lines(L.spell()));
    face(lv);
    const first = !s.met[id];
    s.met[id] = 1;
    s.talks[id] = (s.talks[id] | 0) + 1;
    if (id === 'dhu' && !first) s.k.dhu = 1;
    save();
    const ls = first ? L.first() : s.talks[id] >= 3 && L.third ? L.third() : L.again();
    say(lines(ls), () => {
      if (id !== 'yng' || s.stool || !s.k.stool || spell()) return;
      // the widower told you about the end stool, and said yes when you asked to pass it on (it's his word, so you ask first)
      ask(nm + '.', [
        { t: 'Let him be', f: () => (DLG = null) },
        { t: 'Tell: "' + L.tellText + '"', f: tellStool },
      ]);
    });
  }
  function tellStool() {
    const s = S();
    say(LINES.yng.told().map(l => [P.yng.name, l]), () => {
      const L = LIVE.yng;
      // he walks to Dixie's door, where the man from the counter has stepped out to meet him; then they go in together
      MEET.on = 1;
      MEET.played = 0;
      LIVE.wid = { x: DOORS.dixie, y: WALK, dir: 'right', r: [], i: 0, hidden: 0, inDoor: 0, pause: 0 };
      if (L) L.walkIn = 1;
      else {
        s.stool = 1;
        save();
        MEET.on = 0;
      }
    });
  }

  // ------------------------------------------------------------------ inside Dixie Lunch at noon: customers at the counter
  // The room itself is the game's own (Christian, Dec 14: one storey, two sides). Only customers are added, on the stools,
  // in the noon hour; no staff is changed or named.
  if (typeof FOLKS !== 'undefined') {
    FOLKS.r16b_widower = { skin: '#e8c0a0', hair: '#d8d4cc', shirt: '#4a5a3a', shirt2: '#3a4630', pants: '#3a3e4a', shoes: '#2a2420', glasses: 1 };
    FOLKS.r16b_cover = { skin: '#d8a880', hair: '#6a4a2a', shirt: '#5a6a7a', shirt2: '#4a5866', pants: '#4a5866', shoes: '#2a2420' };
    FOLKS.r16b_young = { skin: '#c89070', hair: '#2a1e18', shirt: '#3a5a7a', shirt2: '#2a4460', pants: '#3a3e4a', shoes: '#2a2420' };
  }
  const IN = {
    widower: {
      name: 'A man at the counter',
      first: () => [
        '(Stand-in.) He bows his head over the plate for a moment and says something under his breath: "Come, Lord Jesus, be our guest, and let these gifts to us be blessed."',
        '(Stand-in.) "Quarter to twelve, this stool, every weekday. Forty-one years she made lunch at home. House is too quiet at noon now."',
      ],
      again: () =>
        S().stool
          ? ['(Stand-in.) He tips his head at the young man on the next stool. "Tires. Knows everybody\'s truck already. I don\'t know a thing about tires." He looks pleased about it. "Best lunch all week."']
          : [
              '(Stand-in.) "People think a counter\'s lonely. It\'s the least lonely seat in town. You\'re elbow to elbow."',
              '(Stand-in.) "Young fella in the work jacket gets his to go and eats in his truck. End stool\'s open at twelve-fifteen, every day. Nobody wants to sit by an old man."',
            ],
      third: () => ['(Stand-in.) "December\'s the quiet month on the farm. Seed\'s in the cellar at thirty-eight, forty degrees, and you go look at it every morning, and that\'s December."'],
      spell: () => ['(Stand-in.) He sits with his fork down and his coffee gone cold, looking out at the bright window. Nobody at the counter has gotten up in a long time.'],
    },
    cover: {
      name: 'A man in coveralls',
      first: () => ['(Stand-in.) He has the paper folded to the weather. "Snow tonight, it says." He turns the page. "It says that a lot."'],
      again: () => ['(Stand-in.) "Soup, half a sandwich, back by twelve-thirty. Thirty years. My doctor would rather I walked, like her." He nods at the window, where a woman in a scarf goes by.'],
      spell: () => ['(Stand-in.) "Nobody\'s going back," he says, not to anybody. "Not yet. It\'s still noon."'],
    },
    young: {
      name: 'The young man in the work jacket',
      first: () => ['(Stand-in.) "He asked where I work. Said his grandson\'s looking. Asked what I\'d tell him." He laughs. "Nobody\'s asked me what I\'d tell anybody."'],
      again: () => ['(Stand-in.) "Twelve twenty-two. Eight minutes." He doesn\'t hurry.'],
      spell: () => ['(Stand-in.) "Five more minutes," he says, and doesn\'t look at the clock.'],
    },
  };
  function inTalk(key) {
    const s = S(),
      L = IN[key];
    const tk = 'in_' + key;
    if (spell() && L.spell) return say(L.spell().map(l => [L.name, l]));
    const first = !s.met[tk];
    s.met[tk] = 1;
    s.talks[tk] = (s.talks[tk] | 0) + 1;
    save();
    const ls = first ? L.first() : s.talks[tk] >= 3 && L.third ? L.third() : L.again();
    say(ls.map(l => [L.name, l]), () => {
      // what he said about the end stool is his: ask before you carry it (folded in from the rival draft)
      if (key !== 'widower' || first || s.stool || s.k.stool) return;
      ask(L.name + '.', [
        { t: 'Let it be', f: () => (DLG = null) },
        {
          t: 'Ask: "Okay if I tell him?"',
          f: () => {
            s.k.stool = 1;
            save();
            say([
              [L.name, '(Stand-in.) He thinks about it over his coffee. "Tell him. Don\'t make it sound like charity."'],
              [L.name, '(Stand-in.) "Tell him the pie\'s better at the counter. That\'s true, too."'],
            ]);
          },
        },
      ]);
    });
  }
  if (typeof ROOM_HOOK !== 'undefined' && ROOM_HOOK['Dixie Lunch'] && typeof ROOM_HOOK['Dixie Lunch'].layout === 'function') {
    const orig = ROOM_HOOK['Dixie Lunch'].layout;
    ROOM_HOOK['Dixie Lunch'].layout = function (F, c) {
      const r = orig.call(this, F, c);
      try {
        // the stools are the column right of the counter (rooms2.js): put customers on three of them
        const st = [];
        for (let v = 0; v < F.R.length; v++) for (let u = 0; u < (F.R[v] || []).length; u++) if (F.R[v][u] === 's') st.push([u, v]);
        st.sort((a, b) => a[1] - b[1]);
        const at = i => st[Math.min(i, st.length - 1)];
        if (st.length >= 3) {
          const noon = () => weekday() && between(11.5, 13.25);
          F.npcs.push({ x: at(2)[0], y: at(2)[1], folk: 'r16b_widower', name: IN.widower.name, when: noon, talk: () => inTalk('widower') });
          F.npcs.push({ x: at(0)[0], y: at(0)[1], folk: 'r16b_cover', name: IN.cover.name, when: () => weekday() && between(11.75, 12.5), talk: () => inTalk('cover') });
          F.npcs.push({ x: at(1)[0], y: at(1)[1], folk: 'r16b_young', name: IN.young.name, when: () => weekday() && between(12, 12.5) && !!S().stool, talk: () => inTalk('young') });
        }
      } catch (e) {
        note(e);
      }
      return r;
    };
  }

  // ================================================================== 3. THE DOOR: the lamp post's shadow, the wrong way
  const READS = [
    '(Stand-in.) Up close the shadow is writing, small and joined-up, the same line over and over all the way across the street: stay a little longer it\'s still noon stay a little longer it\'s still noon',
    '(Stand-in.) "You\'ve earned a break. Take a longer one. Take all of it. Nobody is waiting for you to come back. The sun will stay right where it is. I\'ll hold it there."',
    '(Stand-in.) "It\'s noon. It\'s noon. It\'s always noon."',
  ];
  const T0 = { solvedAt: -1e9 }; // animation time (frames), not saved
  const doorH = (D.door = { hooks: [], drawHooks: [], onSolved: [], onFeed: [] });
  const knowsReal = () => {
    const k = S().k;
    return !!(k.fists || k.dhu);
  };
  const fire = (L, ...a) => {
    for (const fn of L)
      try {
        fn(...a);
      } catch (e) {
        note(e);
      }
  };
  const anyOut = () => Object.keys(P).some(visible);
  function costLine() {
    const n = fed();
    if (n === 1)
      return anyOut()
        ? '(Stand-in.) Along the sunny side, people slow down and stop where they are, and turn their faces up into the sun, eyes shut. Nobody goes in any door.'
        : '(Stand-in.) The shadow lengthens until its end touches the far curb. Nothing else on the block moves.';
    if (n === 2) return '(Stand-in.) The block\'s shadows stop moving. Whatever the hour, they lie where noon puts them, and inside them, in rows, the same small handwriting.';
    return '(Stand-in.) Blue lines run across the whole street from curb to curb, evenly spaced, with a red margin line down the Clermont end. The street is a page, and at the top of every line it says noon.';
  }
  function feed(n) {
    const s = S();
    s.fed = Math.min(3, (s.fed | 0) + (n || 1));
    s.lesser = 0;
    s.solved = 0;
    save();
    fire(doorH.onFeed, s, fed());
  }
  function postLook() {
    const s = S();
    for (const hk of doorH.hooks) {
      try {
        const r = hk(s, fed());
        if (r && r.length) return say(r.map(l => (typeof l === 'string' ? ['', l] : l)));
      } catch (e) {
        note(e);
      }
    }
    if (solved())
      return say([['', daylight() && !snowing() ? '(Stand-in.) A lamp post. Its shadow lies north up the sidewalk toward the stores, the way every shadow on the block does.' : '(Stand-in.) A lamp post, an ordinary one. Its light is on the snow, and nothing else.']]);
    const n = fed();
    const when = !daylight()
      ? 'It is dark out. The lamp is lit. And still the post throws a long, sharp noon shadow south across Fifth, as if the sun were up over the roofs across the street.'
      : snowing()
        ? 'Under a grey sky with no sun in it, the post throws a long, sharp shadow south across Fifth, toward where the sun would be.'
        : 'Every other shadow on the block, the stores\', the lamps\', the people\'s, lies away from the low sun. This one lies south across Fifth, toward it.';
    const head = s.lesser
      ? ['(Stand-in.) The lamp post\'s shadow still points across the street toward the sun, only shorter now, like it is waiting.']
      : ['(Stand-in.) A lamp post at the curb in front of 710. ' + when];
    if (n) head.push('(Stand-in.) ' + ['', 'Along the sunny side, people are standing still with their faces up.', 'The shadows on the block have stopped moving, and they are full of writing.', 'The street is a ruled page.'][n]);
    say(
      head.map(l => ['', l]),
      () => {
        const opts = [{ t: 'Leave it', f: () => (DLG = null) }]; // first, so mashing A never feeds it
        opts.push({ t: s.lesser ? 'Read it again' : 'Read the shadow', f: readIt });
        if (!s.lesser) opts.push({ t: 'Sit in the sun a minute', f: sitIt });
        if (!s.lesser) opts.push({ t: 'Tell it about the North Wind and the Sun', f: lesser });
        if (knowsReal()) opts.push({ t: 'A shadow can\'t point at the sun', f: truth });
        else opts.push({ t: 'Something about it is wrong', f: dunno });
        ask('The lamp post.', opts);
      }
    );
  }
  function readIt() {
    const n = fed();
    if (n >= 3) return say([['', READS[2]], ['', '(Stand-in.) It has nothing new to say. It waits for you to sit down.']]);
    feed(1);
    say([['', READS[Math.min(n, 1)]], ['', costLine()]]);
  }
  function sitIt() {
    if (fed() >= 3) return say([['', READS[2]]]);
    feed(fed() === 0 ? 1 : 2); // every way in passes through the first stage
    say([
      ['', '(Stand-in.) You sit on the bench by the trash can, in the sun. It is warm on your face, warmer than December. You could stay.'],
      ['', READS[1]],
      ['', costLine()],
    ]);
  }
  // a lesser fiction: Aesop's North Wind and the Sun (the sun wins by warmth; the traveller takes off his own coat). It
  // settles the block, and it costs a little: the shadow stays, shorter, still pointing the wrong way.
  function lesser() {
    const s = S();
    s.fed = 0;
    s.lesser = 1;
    save();
    say([
      ['', '(Stand-in.) You tell it the old one: the North Wind and the Sun bet on who could get a traveller\'s coat off. The Wind blew, and he held it tighter. The Sun just shone, and he took it off himself and walked on.'],
      ['', '(Stand-in.) Along the block people unbutton their coats, blink, and walk on. The shadow pulls back halfway across the street and stays there, still pointing at the sun.'],
    ]);
  }
  function dunno() {
    say([
      ['', '(Stand-in.) You can\'t say what yet. It feels like a break you have been owed for a long time.'],
      ['', '(Stand-in.) Measure something out here that isn\'t writing. The teacher walking laps knows how. So does anybody who keeps time by the sun.'],
    ]);
  }
  function truth() {
    const s = S(),
      from = fed(),
      was = from || s.lesser;
    s.solved = 1;
    s.fed = 0;
    s.lesser = 0;
    save();
    T0.solvedAt = typeof frame !== 'undefined' ? frame : 0;
    const act = daylight()
      ? snowing()
        ? '(Stand-in.) You turn to the bright patch in the grey, low in the south, and hold your fists out: about two up. Whatever the sun is doing behind that cloud, it is there, in the south, and every shadow falls the other way.'
        : '(Stand-in.) You face the sun and hold your fists out at arm\'s length, one on top of the other: two fists up, low in the south. Behind you your own shadow climbs the bricks, two and a half of you long. A shadow falls away from what makes it.'
      : '(Stand-in.) No sun. Under the lamp your own shadow falls away from the light, back toward the stores, the way every shadow falls away from what makes it. This one has nothing to make it.';
    const out = [
      ['', act],
      [
        '',
        from >= 3
          ? '(Stand-in.) The blue lines are only the plow\'s scrapes in the snow. The writing in the shadows is grit. The long shadow pulls back across the street like a tape measure rolling in, and lies down north at the foot of the post, where it belongs.'
          : from >= 1
            ? '(Stand-in.) The long shadow pulls back across the street like a tape measure rolling in and lies down north, at the foot of the post. Along the block, people open their eyes.'
            : was
              ? '(Stand-in.) The short shadow swings around and lies down north at the foot of the post, where it belongs.'
              : '(Stand-in.) The shadow pulls back across the street and lies down north, at the foot of the post, where it belongs.',
      ],
    ];
    // each person out on the block recognises one real thing (the first two who are out)
    const REC = {
      tch: [P.tch.name, '(Stand-in.) The teacher holds her fists up, counts, and nods. "Two. Lowest of the year, give or take a week. Then it starts back up." She finishes her lap.'],
      bag: [P.bag.name, '(Stand-in.) "Noon." She crosses herself, tucks the bank bag under her arm, and walks on, her lips moving.'],
      dhu: [P.dhu.name, '(Stand-in.) He looks down at his shadow on the bricks. "Past the top. It\'s growing again." He heads back to work, not hurrying.'],
      car: [P.car.name, '(Stand-in.) The carrier reads the number on the glass, "seven-sixteen", and goes in.'],
      kid: [P.kid.name, '(Stand-in.) "My shadow\'s back on the bank!"'],
      mom: [P.mom.name, '(Stand-in.) "Bank, then grilled cheese," the mother says. "That\'s the deal."'],
      yng: [P.yng.name, '(Stand-in.) He checks his phone. "Twelve twenty-two. Eight minutes." He goes.'],
      err: [P.err.name, '(Stand-in.) "Bill doesn\'t pay itself," he says, and goes on.'],
    };
    const rec = Object.keys(REC).filter(visible).slice(0, 2).map(id => REC[id]);
    if (rec.length) out.push(...rec);
    else out.push(['', '(Stand-in.) The lamp post stands at the curb in front of 710, the way it has. Somebody will be along.']);
    say(out);
    fire(doorH.onSolved, s, from);
  }
  // the curb: your own measure of the sun (day), or of the lamp (night). Any hour, any season; this is how you know.
  function curbLook() {
    const s = S();
    s.k.fists = 1;
    save();
    if (!daylight())
      return say([
        ['', '(Stand-in.) No sun now; it went down behind the roofs a while ago. Under the street lamp your own shadow falls back toward the stores, away from the light.'],
        ['', '(Stand-in.) Every shadow falls away from whatever is making it.'],
      ]);
    if (snowing())
      return say([
        ['', '(Stand-in.) Grey sky. Low in the south there is a brighter patch where the sun is. You hold your fists out at arm\'s length, one on top of the other: about two fists up.'],
        ['', '(Stand-in.) No hard shadows today. But the sun is still there, in the south, where it always is at this time of day.'],
      ]);
    const lo = elev();
    const fists = Math.max(0, Math.round(lo / 10));
    return say([
      ['', '(Stand-in.) You stand at the curb, face the sun, and hold your fists out at arm\'s length, one on top of the other: ' + (fists <= 1 ? 'about one fist up' : 'about ' + ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'][Math.min(7, fists)] + ' fists up') + ', in the ' + (sunAz() < 160 ? 'southeast' : sunAz() > 200 ? 'southwest' : 'south') + '.'],
      ['', '(Stand-in.) Behind you, your own shadow climbs the bricks, ' + (lo < 30 ? 'longer than you are tall' : 'short') + '. A shadow falls away from the sun.'],
    ]);
  }

  // ================================================================== 4. ARRIVING
  // Dixie Lunch has no PLACES row: the block is reached on foot, three steps east of the Fig Tree's door across Clermont
  // (or with the PLACES ride to The Blessed Fig Tree). Nothing about arriving is changed.

  // ================================================================== 5. STEPPING PEOPLE
  let tick = 0;
  let resumed = null;
  function playerAt(x, y) {
    return typeof G !== 'undefined' && G && !G.inside && G.x === x && G.y === y;
  }
  function moveToward(id, L, tx, ty) {
    const sp = SPEED[id] || 0.035;
    // one axis at a time: along the row first, then across
    let nx = L.x,
      ny = L.y;
    if (Math.abs(tx - L.x) > 1e-3) nx = L.x + Math.sign(tx - L.x) * Math.min(sp, Math.abs(tx - L.x));
    else if (Math.abs(ty - L.y) > 1e-3) ny = L.y + Math.sign(ty - L.y) * Math.min(sp, Math.abs(ty - L.y));
    const cx = Math.round(nx + Math.sign(nx - L.x) * 0.45),
      cy = Math.round(ny + Math.sign(ny - L.y) * 0.45);
    if (playerAt(cx, cy) && !(cx === Math.round(L.x) && cy === Math.round(L.y))) {
      // the player is in the way: wait, then step to the other lane to pass
      L.moving = false;
      L.blocked = (L.blocked | 0) + 1;
      if (L.blocked > 50 && (L.y === WALK || L.y === CURB) && nx !== L.x) {
        const oy = L.y === WALK ? CURB : WALK;
        if (!playerAt(Math.round(L.x), oy)) L.y = oy;
        L.blocked = 0;
      }
      return false;
    }
    L.blocked = 0;
    L.dir = nx > L.x ? 'right' : nx < L.x ? 'left' : ny > L.y ? 'down' : 'up';
    L.x = nx;
    L.y = ny;
    L.moving = true;
    return Math.abs(L.x - tx) < 1e-3 && Math.abs(L.y - ty) < 1e-3;
  }
  function stepOne(id) {
    let L = LIVE[id];
    if (!here(id)) {
      if (L) L.away = 1;
      return;
    }
    if (!L || L.away) L = resetLive(id);
    if (held(id)) {
      L.moving = false;
      L.dir = 'down';
      return;
    }
    if (DLG && L.pause > 0) {
      L.moving = false;
      return;
    }
    if (L.pause > 0) {
      L.pause--;
      L.moving = false;
      return;
    }
    // the young man, told about the stool: straight to Dixie's door, in, and on to the counter
    if (L.walkIn) {
      const tx = DOORS.dixie + 1; // beside the door, where the man from the counter is waiting
      if (Math.round(L.y) === WALK && Math.abs(L.x - tx) < 1e-3) {
        L.dir = 'left';
        if (LIVE.wid) LIVE.wid.dir = 'right';
        if (!MEET.played && !DLG) {
          MEET.played = 1;
          say(
            [
              [P.wid.name, '(Stand-in.) "End stool\'s yours. I\'m the one next to it. I talk about potatoes."'],
              [P.yng.name, '(Stand-in.) "...I don\'t know anything about potatoes."'],
              [P.wid.name, '(Stand-in.) "Good. I\'ll tell you." He holds the door, and they go in together.'],
            ],
            () => {
              const s = S();
              s.stool = 1;
              save();
              L.hidden = 1;
              L.walkIn = 0;
              MEET.on = 0;
              delete LIVE.wid;
            }
          );
        }
        return;
      }
      moveToward(id, L, Math.abs(L.x - tx) > 1e-3 ? tx : L.x, Math.abs(L.x - tx) > 1e-3 ? L.y : WALK);
      return;
    }
    const s = L.r[L.i];
    if (Array.isArray(s)) {
      if (moveToward(id, L, s[0], s[1])) advanceStep(L);
      if (L.y < 954) L.hidden = 1;
      else L.hidden = 0;
      return;
    }
    L.moving = false;
    if (s.door != null) {
      // to the door cell, face it, go in; wait inside; come out facing the street
      if (!L.inDoor) {
        if (!moveToward(id, L, s.door, WALK)) return;
        L.dir = 'up';
        if (playerAt(s.door, CURB)) return; // don't vanish under the player's nose mid-talk; wait a beat
        L.inDoor = 1;
        L.wait = 0;
        return;
      }
      L.wait++;
      if (L.wait >= s.stay) {
        if (playerAt(s.door, WALK)) return; // the doorway is blocked by the player: wait inside
        L.inDoor = 0;
        L.dir = 'down';
        L.pause = 20;
        advanceStep(L);
      }
      return;
    }
    if (s.look) {
      L.dir = s.look;
      L.wait++;
      if (L.wait >= s.stay) advanceStep(L);
      return;
    }
    if (s.gone != null) {
      L.hidden = 1;
      L.wait++;
      if (L.wait >= s.gone) {
        L.hidden = 0;
        L.i = 0;
        const f = L.r[0];
        L.x = f[0];
        L.y = f[1];
        L.wait = 0;
      }
    }
  }
  function stepPeople() {
    tick++;
    if (resumed !== saveId()) {
      resumed = saveId();
      for (const k of Object.keys(LIVE)) delete LIVE[k];
      const dq = +Q.get('drift');
      if (dq >= 1 && dq <= 3) {
        const s = S();
        s.fed = dq;
        s.solved = 0;
        s.lesser = 0;
        save();
      }
    }
    for (const id of Object.keys(P)) {
      if (id === 'kid' || P[id].noRoute) continue;
      try {
        stepOne(id);
      } catch (e) {
        note(e);
      }
    }
    placeKid();
    // the young man's half hour ended before he reached the door: he still eats at the counter from now on
    if (MEET.on && !here('yng')) {
      const s = S();
      s.stool = 1;
      save();
      MEET.on = 0;
      delete LIVE.wid;
    }
  }
  // the girl keeps hold of her mother's hand: one step behind, on the same lane
  function placeKid() {
    const m = LIVE.mom;
    if (m && here('kid')) {
      const k = LIVE.kid || (LIVE.kid = { x: m.x, y: m.y, dir: m.dir, r: [], i: 0 });
      const back = m.dir === 'right' ? -0.7 : m.dir === 'left' ? 0.7 : 0;
      k.x = m.x + back + (m.dir === 'up' || m.dir === 'down' ? 0.6 : 0);
      k.y = m.y;
      k.dir = held('mom') ? 'down' : m.dir;
      k.moving = m.moving;
      k.hidden = m.hidden;
      k.inDoor = m.inDoor;
      k.away = 0;
    }
  }
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    if (typeof G !== 'undefined' && G && !G.inside && near(G.x, G.y))
      try {
        if (!DLG) stepPeople();
        else {
          // under a message box nobody walks, but whoever is out is already standing on the block
          for (const id of Object.keys(P)) if (id !== 'kid' && !P[id].noRoute && here(id) && (!LIVE[id] || LIVE[id].away)) resetLive(id);
          for (const id of Object.keys(LIVE)) if (LIVE[id].pause > 0) LIVE[id].pause = Math.max(LIVE[id].pause, 60);
        }
      } catch (e) {
        note(e);
      }
    return r;
  });

  // ================================================================== 6. THE LOW SUN: every cast shadow, by day (three whole sets)
  // By day every BUILDING, every LAMP POST and every PERSON (the town's walkers and neighbours, this draft's people and the
  // kid) casts a shadow away from the real sun, as long as its height makes it (h / tan(sun height)), in one flat tone with
  // whole-pixel edges: the shapes go into a mask at the game's own pixel size, which is thresholded, so no edge is
  // half-covered. Cooled a step on snow. Overcast days and night keep the game's own shadows. The buildings and lamps are
  // cached and redrawn only when the camera or the sun moves; people are stepped in each frame they move. At drift 2 and 3
  // the block's shadows stick at noon and fill with writing.
  let MASK = null,
    DYN = null,
    DYN_IM = null,
    DYN_SET = [],
    DYN_ON = -1,
    DYN_Y = 0,
    TONE = null,
    STAT = null,
    statKey = '',
    toneKey = '';
  const blockBox = (wx, wy) => wx >= 748 * T && wx <= 796 * T && wy >= 940 * T && wy <= 972 * T;
  const onBlockCell = (x, y) => x >= 740 && x <= 800 && y >= 938 && y <= 975;
  const isPost = p => Math.abs(p.x - (POST[0] + 0.5)) < 0.3 && Math.abs(p.y - 956.23) < 0.3;
  const frameNo = () => (typeof frame !== 'undefined' ? frame : tick);
  // the one tone (the game's shadow green-grey, or a step cooler on snow); inside the block's stuck shadows, handwriting
  function paintTone(cv, bits, mw, mh, tr, stuck) {
    const t = cv.getContext('2d'),
      out = t.createImageData(mw, mh),
      od = out.data;
    const tc = SNOWY() || WINTER() ? [28, 36, 74, 84] : [10, 20, 10, 66];
    const ink = [0x1a, 0x14, 0x10, 200];
    for (let y = 0; y < mh; y++)
      for (let x = 0; x < mw; x++) {
        const i = y * mw + x;
        if (!bits[i]) continue;
        let c = tc;
        if (stuck) {
          const wx = (x - tr.e) / (tr.a || 1),
            wy = (y - tr.f) / (tr.d || 1);
          if (blockBox(wx, wy)) {
            const r = Math.floor(wy) % 7,
              k = Math.floor(wx / 3) + Math.floor(wy / 7) * 5;
            if (r === 0 && k % 9 !== 0 && (k * 7) % 11 !== 3) c = ink;
            else if (r === 1 && k % 4 === 1) c = ink;
          }
        }
        const o = i * 4;
        od[o] = c[0];
        od[o + 1] = c[1];
        od[o + 2] = c[2];
        od[o + 3] = c[3];
      }
    t.putImageData(out, 0, 0);
  }
  const LAMP_H = 4.2, // metres, as buildings.js draws the post
    FOLK_H = 1.7,
    KID_H = 1.1;
  // the shadow vector (world px) of something hm metres tall at (x, y) cells
  function shadowVec(hm, x, y, e0, a0, stuck) {
    const st = stuck && onBlockCell(x, y);
    const e = st ? 21.4 : e0,
      az = (st ? 180 : a0) * (Math.PI / 180);
    const Lm = Math.min(hm * 6, hm / Math.tan(e * (Math.PI / 180)));
    return [-Math.sin(az) * (Lm / 4) * T, Math.cos(az) * (Lm / 4) * T];
  }
  extend('drawShadows', function (next, list) {
    try {
      if (typeof G === 'undefined' || !G || G.inside || !daylight() || snowing() || typeof ctx === 'undefined') return next(list);
      const cv = ctx.canvas;
      const mw = Math.max(1, Math.round(SW)),
        mh = Math.max(1, Math.round(SH)),
        up = cv.width / mw;
      if (!MASK || MASK.width !== mw || MASK.height !== mh) {
        MASK = document.createElement('canvas');
        MASK.width = mw;
        MASK.height = mh;
        TONE = document.createElement('canvas');
        TONE.width = mw;
        TONE.height = mh;
        statKey = toneKey = '';
      }
      const t0 = ctx.getTransform();
      const tr = new DOMMatrix([t0.a / up, t0.b / up, t0.c / up, t0.d / up, t0.e / up, t0.f / up]);
      const stuck = fed() >= 2 && !solved();
      const e0 = Math.max(4, elev()),
        a0 = sunAz();
      // 1. buildings: a mask and its tone, cached; redrawn only when the camera or the sun moves
      const sk = [Math.round(tr.e), Math.round(tr.f), mw, mh, Math.round(e0 * 10), Math.round(a0 * 10), stuck, solved(), list.length, list.length ? list[0].id : 0].join(',');
      if (sk !== statKey || !STAT) {
        const m = MASK.getContext('2d');
        m.setTransform(1, 0, 0, 1, 0, 0);
        m.clearRect(0, 0, mw, mh);
        m.setTransform(tr);
        m.fillStyle = '#000';
        for (const b of list) {
          const [vx, vy] = shadowVec(bstyle(b).h / PM, (b.pxMin + b.pxMax) / 2, (b.pyMin + b.pyMax) / 2, e0, a0, stuck);
          const P2 = b.poly.map(p => [p[0] * T, p[1] * T]);
          m.beginPath();
          P2.forEach((p, i) => (i ? m.lineTo(p[0] + vx, p[1] + vy) : m.moveTo(p[0] + vx, p[1] + vy)));
          m.closePath();
          m.fill();
          for (let i = 0; i < P2.length; i++) {
            const a = P2[i],
              c = P2[(i + 1) % P2.length];
            m.beginPath();
            m.moveTo(a[0], a[1]);
            m.lineTo(c[0], c[1]);
            m.lineTo(c[0] + vx, c[1] + vy);
            m.lineTo(a[0] + vx, a[1] + vy);
            m.closePath();
            m.fill();
          }
        }
        // a building's shadow lies on the ground around it, never on its own footprint (that's under the building)
        m.globalCompositeOperation = 'destination-out';
        for (const b of list) {
          m.beginPath();
          b.poly.forEach((p, i) => (i ? m.lineTo(p[0] * T, p[1] * T) : m.moveTo(p[0] * T, p[1] * T)));
          m.closePath();
          m.fill();
        }
        m.globalCompositeOperation = 'source-over';
        const d = m.getImageData(0, 0, mw, mh).data;
        STAT = new Uint8Array(mw * mh);
        for (let i = 0; i < STAT.length; i++) STAT[i] = d[i * 4 + 3] >= 128 ? 1 : 0;
        paintTone(TONE, STAT, mw, mh, tr, stuck);
        statKey = sk;
        toneKey = '';
      }
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(TONE, 0, 0, cv.width, cv.height);
      ctx.restore();
      // 2. lamp posts and people: stepped into their own layer (no readback), drawn just after the buildings behind them so
      // a shadow that falls north climbs the wall, and never over a building shadow (one tone, never doubled)
      const props = visibleProps();
      const feet = [];
      for (const p of props) {
        if (p.k === 'lamp' && !(isPost(p) && !solved())) feet.push([p.x, p.y, LAMP_H, 2]); // the post with the wrong shadow casts only that
        else if (p.k === 'tf' || p.k === 'npc') feet.push([p.x, p.y, FOLK_H, 2]);
        else if (p.k === 'r16o' && p.who) feet.push([p.x, p.y, P[p.who] && P[p.who].kid ? KID_H : FOLK_H, 2]);
      }
      const mv = R16O_STEP();
      feet.push([(G.x + mv.mx * mv.t) / CPD + 0.5, (G.y + mv.my * mv.t) / CPD + 1, KID_H + 0.2, 2]);
      const fk = statKey + '|' + feet.map(f => Math.round(f[0] * 32) + ':' + Math.round(f[1] * 32)).join(',');
      if (fk !== toneKey) {
        if (!DYN || DYN.width !== mw || DYN.height !== mh) {
          DYN = document.createElement('canvas');
          DYN.width = mw;
          DYN.height = mh;
          DYN_IM = DYN.getContext('2d').createImageData(mw, mh);
          DYN_SET = [];
        }
        // only the pixels that change are touched: last frame's are cleared, this frame's are set
        const od = DYN_IM.data;
        for (const i of DYN_SET) od[i * 4 + 3] = 0;
        DYN_SET = [];
        const tc = SNOWY() || WINTER() ? [28, 36, 74, 84] : [10, 20, 10, 66];
        for (const [fx, fy, hm, hw] of feet) {
          const [vx, vy] = shadowVec(hm, fx, fy, e0, a0, stuck);
          const mx0 = tr.a * fx * T + tr.e,
            my0 = tr.d * fy * T + tr.f,
            mvx = vx * tr.a,
            mvy = vy * tr.d;
          const N = Math.max(1, Math.ceil(Math.max(Math.abs(mvx), Math.abs(mvy))));
          for (let k = 0; k <= N; k++) {
            const cy = Math.round(my0 + (mvy * k) / N - 1),
              cx = Math.round(mx0 + (mvx * k) / N);
            if (cy < 0 || cy >= mh) continue;
            for (let x = cx - hw; x < cx + hw; x++) {
              const i = cy * mw + x;
              if (x < 0 || x >= mw || STAT[i] || od[i * 4 + 3]) continue; // one tone: never over a building's shadow, never doubled
              od[i * 4] = tc[0];
              od[i * 4 + 1] = tc[1];
              od[i * 4 + 2] = tc[2];
              od[i * 4 + 3] = tc[3];
              DYN_SET.push(i);
            }
          }
        }
        DYN.getContext('2d').putImageData(DYN_IM, 0, 0);
        toneKey = fk;
      }
      DYN_ON = frameNo();
      DYN_Y = feet.reduce((a, f) => Math.min(a, f[1]), 1e9) - 0.05;
    } catch (e) {
      note(e);
      return next(list);
    }
  });
  // ================================================================== 7. DRAWING (world px; whole pixels, flat fills, 1 px ink)
  const pick = (id, v) => {
    const d = typeof TFS !== 'undefined' && TFS.find(q => q.id === id);
    return d ? { d, v } : null;
  };
  // a winter sheet recoloured in code (no image file): the coat's and hat's saturated reds and pinks turned to one hue,
  // lightness kept, so the shading and the 1 px ink are the sheet's own. Skin, hair, greys and the outline stay.
  const RC = new Map();
  function pickRc(id, rc) {
    const base = pick(id, 0);
    if (!base || !rc || !base.d.im || !base.d.im.width) return base;
    const key = id + ':' + rc.h + ':' + rc.s + ':' + (rc.band || 'red');
    if (RC.has(key)) return RC.get(key);
    const im = base.d.im,
      c = document.createElement('canvas');
    c.width = im.width;
    c.height = im.height;
    const g = c.getContext('2d');
    g.drawImage(im, 0, 0);
    const D = g.getImageData(0, 0, c.width, c.height),
      px = D.data;
    const hsl2 = (h, s, l) => {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s,
        p = 2 * l - q,
        f = t => {
          t = (t + 1) % 1;
          return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
        };
      return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map(v => Math.round(v * 255));
    };
    for (let i = 0; i < px.length; i += 4) {
      if (!px[i + 3]) continue;
      const r = px[i] / 255,
        gg = px[i + 1] / 255,
        b = px[i + 2] / 255,
        mx = Math.max(r, gg, b),
        mn = Math.min(r, gg, b),
        l = (mx + mn) / 2,
        dd = mx - mn;
      if (dd < 0.05 || l < 0.12) continue;
      const sat = dd / (1 - Math.abs(2 * l - 1));
      let hh = mx === r ? ((gg - b) / dd) % 6 : mx === gg ? (b - r) / dd + 2 : (r - gg) / dd + 4;
      hh = (hh / 6 + 1) % 1;
      // 'red': the man's red coat; 'coat': the woman's navy coat (its muted blue-violet band)
      const hit = rc.band === 'coat' ? hh > 0.6 && hh < 0.76 && sat > 0.12 && sat < 0.4 && l < 0.5 : sat > 0.4 && (hh > 0.86 || hh < 0.03);
      if (!hit) continue;
      const [nr, ng, nb] = hsl2(rc.h, rc.band === 'coat' ? rc.s : Math.min(1, sat * rc.s), l);
      px[i] = nr;
      px[i + 1] = ng;
      px[i + 2] = nb;
    }
    g.putImageData(D, 0, 0);
    const d2 = Object.assign({}, base.d, { im: c, var: {} });
    const out = { d: d2, v: 0 };
    RC.set(key, out);
    return out;
  }
  const groundMark = (x, y, kid) => {
    // the townsfolk's own ground mark (folksheets.js), so they match everyone else in town
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, kid ? 6 : 8, 2.5, 0, 0, 6.29);
    ctx.fill();
  };
  const fr = () => (typeof frame !== 'undefined' ? frame : tick);
  // the wrong shadow: a dark band from the post's foot south across the roadway, made of joined-up writing
  function drawInk() {
    const s = S();
    let len; // in cells, from the post's foot
    const t = fr() - T0.solvedAt;
    if (solved()) {
      if (t > 60) return;
      len = 4.4 * (1 - t / 60); // rolling back in like a tape measure
    } else len = s.lesser ? 2.2 : fed() >= 1 ? 4.6 : 4.0;
    if (len <= 0.1) return;
    const x = Math.round(777.5 * T) - 3,
      y0 = Math.round(956.23 * T) - 2, // joined to the post's foot
      y1 = Math.round((956.23 + len) * T);
    F(K, x - 1, y0, 8, y1 - y0 + 1); // outline
    F('#2e2620', x, y0, 6, y1 - y0); // the shadow, ink-dark
    // the writing: short pale strokes in a joined line down the middle (stepped, no curves)
    for (let yy = y0 + 3, k = 0; yy < y1 - 2; yy += 3, k++) {
      const w = 1 + ((k * 5) % 3);
      if (k % 7 === 6) continue; // a gap between words
      F('#8a7a68', x + 1 + ((k * 3) % 3), yy, w, 1);
    }
    F(K, x - 2, y1 - 1, 10, 2); // the end, blunt like a pen stroke lifted
    for (const fn of doorH.drawHooks)
      try {
        fn(x, y0, y1);
      } catch (e) {
        note(e);
      }
  }
  // drift 3: the street becomes a ruled page, curb to curb (the roadway only, never a front or the south sidewalk)
  function drawPage() {
    if (fed() < 3 || solved()) return;
    const x0 = Math.round(755 * T),
      x1 = Math.round(788 * T),
      y0 = Math.round(957 * T) + 4,
      y1 = Math.round(961 * T) - 2;
    for (let y = y0; y < y1; y += 10) F('#6a8ac0', x0, y, x1 - x0, 1);
    F('#c04040', Math.round(757 * T) + 6, y0 - 4, 1, y1 - y0 + 4);
  }
  function drawPerson(id) {
    const L = LIVE[id],
      sh = P[id].sh,
      pk = WINTER() && P[id].rc ? pickRc(sh[0], P[id].rc) : pick(WINTER() ? sh[0] : sh[1], sh[2]);
    const x = Math.round((L.x + 0.5) * T),
      y = Math.round((L.y + 1) * T);
    groundMark(x, y, P[id].kid);
    const moving = !!L.moving && !held(id);
    if (pk) tfsDraw(pk, x, y, held(id) ? 'down' : L.dir, moving ? (fr() >> 3) & 3 : held(id) ? 0 : (fr() >> 6) % 7 === 0 ? 3 : 0);
    const props = {
      car: () => {
        F(K, x - 10, y - 20, 6, 9);
        F('#5a4a3a', x - 9, y - 19, 4, 7); // the satchel
        F(K, x + 5, y - 17, 6, 4);
        F('#f0ece2', x + 6, y - 16, 4, 2); // envelopes
      },
      bag: () => {
        F(K, x + 5, y - 17, 7, 5);
        F('#3a4a6a', x + 6, y - 16, 5, 3); // the zippered bank bag
      },
      yng: () => {
        if (L.r && L.i > 6) {
          F(K, x + 5, y - 14, 6, 7);
          F('#f4f0e4', x + 6, y - 13, 4, 5); // the white to-go bag, after Dixie
        }
      },
      tch: () => {
        F(K, x - 6, y - 27, 12, 3);
        F('#b8323a', x - 5, y - 26, 10, 1); // the scarf, wound twice
      },
      err: () => {
        F(K, x + 5, y - 16, 6, 4);
        F('#e8dcc0', x + 6, y - 15, 4, 2);
      },
    };
    if (props[id]) props[id]();
  }
  extend('visibleProps', function (next) {
    const v = next();
    if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return v;
    const cx = camX + SW / T / 2,
      cy = camY + SH / T / 2;
    if (!near(cx, cy)) return v;
    const add = [];
    add.push({ k: 'r16o', page: 1, x: 770, y: 956.9 });
    if (DYN && DYN_ON >= frameNo() - 1) add.push({ k: 'r16o', shade: 1, x: cx, y: DYN_Y }); // lamp and people shadows // the ruled page, on the roadway, under everything standing
    add.push({ k: 'r16o', ink: 1, x: POST[0] + 0.5, y: 956.3 }); // the wrong shadow, just after the lamp itself
    for (const id of Object.keys(P)) if (visible(id)) add.push({ k: 'r16o', who: id, x: LIVE[id].x + 0.5, y: LIVE[id].y + 1 });
    return v.concat(add).sort((a, b) => a.y - b.y);
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r16o') return next(p);
    try {
      if (p.shade) {
        if (!DYN || DYN_ON < frameNo() - 1) return;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(DYN, 0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.restore();
        return;
      }
      if (p.page) return drawPage();
      if (p.ink) return drawInk();
      if (p.who) return drawPerson(p.who);
    } catch (e) {
      note(e);
    }
  });

  // ================================================================== 8. LOOKING AND TALKING (A)
  function personAt(x, y) {
    for (const id of Object.keys(P)) {
      if (!visible(id)) continue;
      const [cx, cy] = cellOf(LIVE[id]);
      if (cx === x && cy === y) return id;
    }
    return null;
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && near(G.x, G.y)) {
      try {
        const id = personAt(x, y);
        if (id) return talk(id);
        if ((x === POST[0] && y === POST[1]) || (inC(INK, x, y) && !solved())) return postLook();
        // the curb: facing south from the sunny sidewalk onto the roadway, with nothing in the way
        if (G.dir === 'down' && G.y === CURB && y === 957 && x >= X0 && x <= X1 && !inC(INK, x, y)) return curbLook();
      } catch (e) {
        note(e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && near(G.x, G.y)) {
      const [dx, dy] = DIRS[dir],
        tx = G.x + dx,
        ty = G.y + dy;
      if (personAt(tx, ty)) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });

  // ================================================================== 9. THE DOOR FOR THE STORIES SIDE
  Object.assign(D, {
    place: 'Fifth Avenue, 700 block, north sidewalk (the lamp post in front of 710)',
    post: POST.slice(),
    ink: INK.map(c => c.slice()),
    stand: { x: POST[0], y: 957, dir: 'up' },
    landing: { x: LAND[0], y: LAND[1], dir: 'up' },
    state: S,
    clock,
    sunAz,
    // put the player on the sunny side, south of the post facing it (out of any room, in walk mode), optionally at a stage
    arrive(o) {
      o = o || {};
      if (typeof G === 'undefined' || !G) return false;
      if (o.drift != null) D.drift = o.drift;
      G.inside = null;
      G.x = POST[0] + 1;
      G.y = CURB;
      G.dir = 'left';
      DLG = null;
      if (typeof setMode === 'function') setMode('walk');
      return true;
    },
    _dbg: { shade: () => ({ on: DYN_ON, f: frameNo(), y: DYN_Y, key: toneKey.slice(0, 80), stat: statKey }), P, LIVE, here, visible, held, talk, inTalk, postLook, curbLook, truth, lesser, tellStool, stepPeople },
  });
  Object.defineProperty(D, 'drift', {
    get: () => fed(),
    set: n => {
      const s = S();
      s.fed = Math.max(0, Math.min(3, n | 0));
      s.solved = 0;
      s.lesser = 0;
      save();
    },
  });
  Object.defineProperty(D, 'solved', { get: () => solved() });
  return D;
})();
