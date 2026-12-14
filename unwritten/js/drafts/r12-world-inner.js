'use strict';
// =====================================================================
//  DRAFT r12-world-inner (game bots, round 12, World of Antigo). Hidden: loads only with ?draft=r12-world-inner.
//  "The Antigo Depot and the rail line in the week before Christmas." Code only: no image file is added or changed,
//  and nothing is written to the game's save. The draft's own state lives in localStorage 'unwritten-draft-r12-world-inner',
//  tied to the save it was played in (G.started), so a NEW GAME starts it fresh.
//
//  1. THE LANDING AND THE FRONT. The depot's door, footprint and height are unchanged (its townside faces east, onto
//     Morse Street, as the game already has it; the Dec 14 GIS pass put the door at [694, 978] and the PLACES ride lands
//     you facing it, so the draft keeps that landing as it is). The ride also shows the townside front, drawn
//     in code (the curvilinear gable over the central entry, the shed-roofed overhang, red brick and stone trim, from the
//     National Register nomination and the Wisconsin Historical Society record). A step and the doorway's dark reveal are
//     drawn at the wall foot. Looking at the townside shows the same front, and the building's record, read against
//     today's date. The building is homes now (since 1992): the doors are people's front doors, and you don't go in.
//  2. THE TRACKSIDE PLATFORM. The concrete platform along the west wall, where the trains stood. Past its edge, where
//     the rails ran, apartment buildings. Looking past the edge yourself is one way reality comes in.
//  3. THE WEEK BEFORE CHRISTMAS (December 1-24, or &xmas=1). People come home the way they really come now, by car up the
//     highway in the dark, and some of them still meet at the depot because it's where this town meets people. Two pairs
//     are stuck on opposite sides of something (a father on the platform and his daughter by her car on Morse Street,
//     each thinking the other is late, with a 1907 brick wall between them; a man who stayed and a woman who left). You
//     carry what one said to the other; the one you tell walks round the building, and both change, by what they do.
//     Voices: Lutheran, secular, Catholic, Stoic, conservative and progressive, and a resident who lives upstairs.
//  4. THE DOOR FOR THE STORIES SIDE: "the timetable nobody posted" (working title). On the trackside wall, a clean printed
//     timetable: ARRIVING, TRACK ONE: EVERYONE WHO LEFT. Reading it costs (steel draws itself in the snow along the
//     platform, and people start waiting for the train instead of for each other). A lesser fiction (the ending of an
//     old public-domain novel) loosens it at a small cost. The true answer needs only what you see yourself past the
//     platform's edge (any hour), or the noon walker's memory, or the building's record. Hooks: window.DRAFT_R12B.door.
//  Preview: &xmas=1 (outside December), &date=2026-12-18, &hour=11 (0-24), &day=tue (sun..sat), &season=summer.
//  ALL TEXT IS A STAND-IN for Christian to rewrite. No real person: everyone here is invented.
// =====================================================================
const DRAFT_R12B = (() => {
  if (typeof extend !== 'function' || typeof BLD === 'undefined' || typeof LANDMARKS === 'undefined') return null;
  const DEP = LANDMARKS.depot && LANDMARKS.depot.b;
  if (!DEP || !DEP.door) return null;
  const LK = 'unwritten-draft-r12-world-inner';
  const K = '#1a1410'; // ink

  // ------------------------------------------------------------------ state: own key, tied to the save it was played in
  const blank = () => ({ k: {}, met: {}, talks: {}, told: {}, done: {}, gone: {}, fed: 0, solved: 0, lesser: 0 });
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

  // ------------------------------------------------------------------ the clock and the calendar (looks and people only)
  const Q = new URLSearchParams(location.search);
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const DAY_FIX = (() => {
    const d = (Q.get('day') || '').toLowerCase().slice(0, 3);
    if (DAYS.includes(d)) return DAYS.indexOf(d);
    if (/^[0-6]$/.test(d)) return +d;
    return null;
  })();
  if (HOUR_FIX !== null && !Q.has('sun') && typeof sunElevation === 'function' && typeof SKY !== 'undefined') {
    try {
      const n = new Date();
      SKY.sunFix = sunElevation(
        new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 0, 0) + (HOUR_FIX + 6) * 3600e3)
      ); // Antigo is UTC-6 in winter
      SKY.next = 0;
      skyUpdate();
    } catch (e) {}
  }
  const DATE_FIX =
    /^\d{4}-\d{2}-\d{2}$/.test(Q.get('date') || '') && !isNaN(Date.parse(Q.get('date') + 'T12:00:00Z')) ? Q.get('date') : null;
  function clock() {
    let hr = 11,
      day = '2026-12-14';
    try {
      const a = antigoNow();
      hr = a.hr;
      day = a.day;
    } catch (e) {
      const d = new Date();
      hr = d.getHours() + d.getMinutes() / 60;
      day = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    if (DATE_FIX) day = DATE_FIX;
    let dow = new Date(day + 'T12:00:00Z').getUTCDay();
    if (HOUR_FIX !== null) hr = HOUR_FIX;
    if (DAY_FIX !== null) dow = DAY_FIX;
    return { hr, dow, md: day.slice(5), year: +day.slice(0, 4), dom: +day.slice(8, 10), day };
  }
  const SNOWY = () => typeof SKY !== 'undefined' && SKY.phase === 'snow';
  const XMAS = (() => {
    if (Q.get('xmas') === '1') return true;
    if (Q.get('xmas') === '0') return false;
    if (Q.has('season') && Q.get('season') !== 'snow') return false;
    const md = clock().md;
    return md >= '12-01' && md <= '12-24';
  })();
  const hr = () => clock().hr;
  const night = () => hr() < 7 || hr() >= 17; // dark by five in December
  const late = () => hr() < 6 || hr() >= 22;
  const yr = () => clock().year;
  // days to Christmas, said in words (only in December, and only up to the 24th)
  function tilXmas() {
    const c = clock();
    if (c.md < '12-01' || c.md > '12-24') return '';
    const n = 25 - c.dom;
    const W = ['', 'tomorrow', 'two days off', 'three days off', 'four days off', 'five days off', 'six days off', 'a week off'];
    return n <= 7 ? (n === 1 ? 'Christmas is tomorrow' : 'Christmas is ' + W[n]) : 'Christmas is ' + n + ' days off';
  }
  const yearsSince = y => Math.max(0, yr() - y);
  const D = (window.DRAFT_R12B = {
    state: S,
    clock,
    xmas: XMAS,
    // the door for the Stories side: push fn(state, 'look') into hooks and return lines to replace the timetable's look;
    // drawHooks: fn(X, Y) draws over the timetable in world px. Set door.solved = false to re-open it for a drift stage.
    door: { hooks: [], drawHooks: [], fed: 0, solved: false, lesser: false },
  });
  const say2 = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', l] : l)), then);

  // ================================================================== 1. GEOMETRY (all on the game's own walk cells)
  // The townside wall is the east face (x = 695 for the wider north part). The game's own door is on that face (since the
  // Dec 14 GIS pass, [694, 978], at the middle of the wide part); the draft doesn't move it, and the PLACES ride's own
  // landing (the cell outside that door, facing it) is used as it is. LAND is only where the entrance is drawn.
  const LAND = typeof outsideDoorM === 'function' ? outsideDoorM(DEP) : [Math.ceil(DEP.pxMax), DEP.door[1]];
  const WALL_E = DEP.pxMax; // 695
  const WALL_W = DEP.pxMin; // 691.75, the trackside wall
  const PLAT = { x0: Math.floor(WALL_W) - 1, x1: Math.floor(WALL_W), y0: Math.ceil(DEP.pyMin), y1: Math.floor(DEP.pyMax) - 1 }; // cells 690-691, 975-991
  const BOARD = [PLAT.x1, 982]; // the timetable stands in its frame against the trackside wall; it blocks this one cell
  const CAR = [Math.ceil(DEP.pxMax), 985]; // the daughter's car on the drive, cells [695,985] and [695,986]
  const CARC = [
    [CAR[0], CAR[1]],
    [CAR[0], CAR[1] + 1],
  ];
  const onPlatform = (x, y) => x >= PLAT.x0 - 1 && x <= PLAT.x1 && y >= PLAT.y0 - 1 && y <= PLAT.y1;
  const townside = (x, y) => x >= Math.floor(WALL_E) - 1 && x <= Math.floor(WALL_E) + 5 && y >= DEP.pyMin - 2 && y <= DEP.pyMax + 1;
  const depotCell = (x, y) => x >= Math.floor(DEP.pxMin) && x < Math.ceil(DEP.pxMax) && y >= Math.floor(DEP.pyMin) && y < Math.ceil(DEP.pyMax) && solidM(x, y);
  const nearDepot = (x, y) => Math.abs(x - 693) < 40 && Math.abs(y - 983) < 40;

  // ================================================================== 2. PEOPLE (all invented; every line a STAND-IN)
  // sheets: the game's own townsfolk sheets (winter coats in the snow season, ordinary clothes otherwise)
  const W = SNOWY() || XMAS;
  const P = {
    dad: { name: 'A man on the platform', at: [PLAT.x1, 986], dir: 'down', sheet: W ? ['winter_em', 0] : ['elder_m', 0], pr: 'he' },
    dau: { name: 'A woman by her car', at: [CAR[0] + 1, 985], dir: 'left', sheet: W ? ['winter_w', 1] : ['townwoman', 1], pr: 'she' },
    stay: { name: 'A young man', at: [PLAT.x1, 976], dir: 'down', sheet: W ? ['winter_m', 0] : ['townsman', 0], pr: 'he' },
    left: { name: 'A young woman', at: [CAR[0] + 2, 990], dir: 'up', sheet: W ? ['winter_w', 3] : ['townwoman', 3], pr: 'she' },
    gma: { name: 'A grandmother', at: [CAR[0] + 2, 977], dir: 'left', sheet: W ? ['winter_ew', 1] : ['elder_w', 1], pr: 'she' },
    noon: { name: 'The noon walker', at: [PLAT.x0, 979], dir: 'down', sheet: W ? ['winter_em', 2] : ['elder_m', 2], pr: 'he' },
    nurse: { name: 'A nurse', at: [CAR[0] + 1, CAR[1] + 2], dir: 'left', sheet: W ? ['winter_w', 2] : ['townwoman', 2], pr: 'she' },
    res: { name: SNOWY() || XMAS ? 'A man with a shovel' : 'A man with a broom', at: [CAR[0] + 1, 975], dir: 'down', sheet: W ? ['winter_m', 3] : ['townsman', 3], pr: 'he' },
  };
  const h = () => hr();
  // when each is here (the door never depends on any of them)
  P.dad.when = () => XMAS && h() >= 8 && h() < 21 && !S().gone.home;
  P.dau.when = P.dad.when;
  P.stay.when = () => XMAS && h() >= 10 && h() < 22 && !S().gone.stay;
  P.left.when = P.stay.when;
  P.gma.when = () => XMAS && h() >= 9 && h() < 19;
  P.noon.when = () => h() >= 11 && h() < 14; // every day of the year
  P.nurse.when = () => XMAS && h() >= 17 && h() < 21; // on her way to the night shift
  P.res.when = () => h() >= 7 && h() < 16; // every day of the year: shovelling in winter, sweeping in summer
  const PAIRS = { home: ['dad', 'dau'], stay: ['stay', 'left'] };
  const pairOf = id => (id === 'dad' || id === 'dau' ? 'home' : id === 'stay' || id === 'left' ? 'stay' : null);
  const other = id => {
    const p = pairOf(id);
    return p ? PAIRS[p].find(q => q !== id) : null;
  };
  // live positions (people who walk round the building to meet)
  const LIVE = {};
  for (const id of Object.keys(P)) LIVE[id] = { x: P[id].at[0], y: P[id].at[1], dir: P[id].dir, route: null, i: 0, f: 0 };
  const here = id => P[id].when() && !(LIVE[id].away);
  const fed = () => Math.min(3, S().fed | 0);
  const solved = () => !!S().solved;
  const spell = () => fed() > 0 && !solved(); // the timetable has hold of the platform

  const LINES = {
    dad: {
      first: () => [
        '(Stand-in.) "My daughter\'s driving up from the Cities. I told her, meet me at the depot. That\'s where you meet people in this family."',
        '(Stand-in.) "Christmas of sixty-nine I came home on the train from basic training. My mother stood right here on this concrete in her church coat. She didn\'t wave. She just nodded, like I was on time."',
      ],
      again: () => [
        '(Stand-in.) "Pastor says the Christ child came to a town with no room. I always think, well, Antigo would have found him a room."',
        '(Stand-in.) He looks south down the platform, the way the trains used to come in. "She\'s late. She\'s never late."',
      ],
      spell: () => ['(Stand-in.) He doesn\'t look at you. He\'s watching the steel in the snow. "Train\'s due. Says so on the board. She\'ll be on it. They all come home on the train at Christmas."'],
      tellText: "She's on the street side, by her car",
      told: () => [
        '(Stand-in.) "The street side?" He laughs once, at himself. "All these years she\'s been coming home and I\'ve been standing on the wrong side of the building."',
        '(Stand-in.) He walks off round the north end, not fast, the way a man walks who has decided something.',
      ],
      after: () => ['(Stand-in.) "Go on. We\'re fine. We\'re just standing here a minute."'],
    },
    dau: {
      first: () => [
        '(Stand-in.) "Dad said meet at the depot. He always says that. Nobody\'s come in on a train here since before I was born." She checks her phone. "I\'ve been here twenty minutes. He\'s never late."',
        '(Stand-in.) "' + (hr() < 12 ? 'I left the Cities at five this morning.' : 'I left the Cities after work.') + ' Four hours, and the last one is all deer eyes. ' + (tilXmas() ? tilXmas() + ', and my' : 'My') + ' whole family still calls it \'coming in\'. In from where? I drove."',
      ],
      again: () => [
        '(Stand-in.) "Half my class left. Some came back. Every December somebody asks me when I\'m moving home, like it\'s a when."',
        '(Stand-in.) The engine idles. A little cloud of exhaust keeps her company.',
      ],
      spell: () => ['(Stand-in.) She\'s reading her phone. "Huh. It says there\'s a train. Arriving, track one." She doesn\'t look up. "Maybe I\'ll just wait for it."'],
      tellText: "He's on the platform, the track side",
      told: () => [
        '(Stand-in.) "The platform? There\'s no train." She looks at the brick wall between her and the tracks that aren\'t there. "...Of course he is."',
        '(Stand-in.) She turns off the engine and walks round the north end of the depot.',
      ],
      after: () => ['(Stand-in.) "We\'ll go in a minute. He wants to show me where Grandma stood."'],
    },
    stay: {
      first: () => [
        '(Stand-in.) "Nine of us from my class still in town. I counted at the Kove." He kicks snow off the platform edge.',
        '(Stand-in.) "People who leave talk like the ones who stayed got stuck. I didn\'t get stuck. I chose it. My grandpa\'s ground, my church, my kids know the plow driver by name."',
      ],
      again: () => [
        '(Stand-in.) "She\'s home. Her folks still live next door to mine. Her dad taught me to change a tire. I came round this side to think what to say first."',
        '(Stand-in.) "This town doesn\'t need saving. It needs people to live in it."',
      ],
      spell: () => ['(Stand-in.) "Funny. I keep thinking I hear a whistle." He looks down the line instead of at the street.'],
      tellText: 'She misses it every week',
      told: () => [
        '(Stand-in.) "Every week?" He stands there a second. "She never said. Nobody who leaves ever says."',
        '(Stand-in.) He walks round the north end of the building to the street side.',
      ],
      after: () => ['(Stand-in.) "I\'ll look in on her mother when the snow\'s deep. Old neighbours. That\'s how it works here."'],
    },
    left: {
      first: () => [
        '(Stand-in.) "I walked past this depot every day to school. Never once looked at it. Now I come home and drive past it twice just to see it."',
        '(Stand-in.) "There\'s no job here for what I trained for. People act like leaving is a verdict on them. It isn\'t. I miss it every week. I also wanted a life I picked."',
      ],
      again: () => [
        '(Stand-in.) "Antigo had 9,902 people in 1950. The 2020 census said about 8,100. Everybody says it like a score."',
        '(Stand-in.) "If the town wants us back it could make room for us to come back. Jobs, daycare, a place to rent. I\'d come back for that. Maybe."',
      ],
      spell: () => ['(Stand-in.) "There\'s a train? Since when?" She smiles at nothing. "Imagine everybody just... coming back. On one train."'],
      tellText: 'He chose to stay',
      told: () => [
        '(Stand-in.) "Chose it." She says it slowly, like a word in another language. "I never once thought of it as choosing."',
        '(Stand-in.) She walks round the north end of the depot to the platform.',
      ],
      after: () => ['(Stand-in.) "He says my nephews can sit in the plow cab at four in the morning. They\'ll never forgive me if I say no."'],
    },
    gma: {
      first: () => [
        '(Stand-in.) "My brother came home from the service on the train, Christmas of sixty-six. My father stood about where that car is, with his hat in his hands."',
        '(Stand-in.) "Now my grandkids come up the highway in the dark. On my way home from Mass I stop here a minute and say a decade for everybody on the road. ' + (tilXmas() ? tilXmas() + '. ' : '') + 'That\'s a lot of decades."',
      ],
      again: () => ['(Stand-in.) "Father says waiting is what Advent is for. I\'m good at Advent. I\'ve had practice." She goes back to her beads.'],
      spell: () => ['(Stand-in.) "Do you hear a train? No. I didn\'t think so." She holds her beads a little tighter.'],
    },
    noon: {
      first: () => [
        '(Stand-in.) "For about fifty years a train stopped here at noon. My dad set his watch by it." He checks his own watch anyway.',
        '(Stand-in.) "I clerked upstairs for the trainmaster till they closed the office, early eighties. Then the rails came up. You don\'t get to keep a railroad. You get to keep the walk."',
      ],
      again: () => [
        '(Stand-in.) "In the 1880s the streets either side of the old depot were Atlantic and Pacific, and the ground between was called America. Somebody had a sense of humour."',
        '(Stand-in.) "Only whistle left in town is the 440\'s at the museum picnic. Runs on two air compressors. It\'s enough."',
      ],
      spell: () => ['(Stand-in.) He isn\'t looking at his watch. He\'s looking down the line. "Funny. Thought I heard it."'],
      solvedLine: () => ['(Stand-in.) "Quiet today. Good quiet. Nothing coming, and I came anyway. That part\'s mine."'],
    },
    nurse: {
      first: () => [
        carHere()
          ? '(Stand-in.) She is scraping the frost off the windshield of the car with Minnesota plates. Her own car is still white.'
          : '(Stand-in.) She is scraping the frost off a neighbour\'s windshield before her own.',
        '(Stand-in.) "I take the Christmas shifts at the hospital. It isn\'t my holiday, so somebody\'s mom gets to be home for hers. My mother always said: clear your neighbour\'s doorstep before your own, and God sees both. She said it better in Arabic."',
      ],
      again: () => [
        '(Stand-in.) "Twelve hours, then home. I pray when I get there, and sleep. At Eid somebody on my floor covers for me. That\'s the deal we make."',
      ],
      spell: () => ['(Stand-in.) She stops scraping and listens. "Is that a train?" A moment. "No. Shift starts at seven." She goes back to the next windshield.'],
    },
    res: {
      first: () => [
        '(Stand-in.) "I live here. Upstairs, where the train dispatchers worked. My kid\'s room has a radiator older than my grandma."',
        '(Stand-in.) "' + (SNOWY() ? 'Somebody has to shovel the platform. Nobody gets off a train here, but people still walk it.' : 'Every summer people stop and take pictures of my house. I wave.') + '"',
      ],
      again: () => [
        '(Stand-in.) "It\'s a good thing to live in, a building somebody built to last. ' + yearsSince(1907) + ' years and counting. The architect wanted it so solid the trains wouldn\'t shake the waiting rooms."',
        '(Stand-in.) "Rent\'s what I can do on one paycheck. That\'s half the reason I\'m in Antigo. The other half is my mom."',
      ],
      spell: () => ['(Stand-in.) "My kid says she can hear a train. I keep telling her there\'s no train." He leans on the shovel and listens anyway.'],
    },
  };

  // ------------------------------------------------------------------ talking
  function face(id) {
    const L = LIVE[id];
    if (!G) return;
    const dx = G.x - L.x,
      dy = G.y - L.y;
    L.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
  }
  const spoke = id => [P[id].name, ''];
  function talk(id) {
    const s = S(),
      L = LINES[id],
      pr = pairOf(id);
    face(id);
    const nm = P[id].name;
    const lines = x => x.map(l => [nm, l]);
    if (pr && s.done[pr]) return say(lines(L.after()));
    if (LIVE[id].route) return say2(['(Stand-in.) ' + (P[id].pr === 'he' ? 'He' : 'She') + '\'s on the way round the building.']);
    if (id === 'noon' && solved() && s.met.noon) return say(lines(L.solvedLine()));
    if (spell() && (id !== 'noon' || fed() >= 2) && (id !== 'stay' || fed() >= 2) && !((id === 'gma' || id === 'nurse') && fed() < 3) && L.spell)
      return say(lines(L.spell()));
    const first = !s.met[id];
    s.met[id] = 1;
    s.talks[id] = (s.talks[id] | 0) + 1;
    if (id === 'noon') s.k.walker = 1;
    save();
    const L1 = first ? L.first() : L.again();
    const o = pr && other(id);
    say(lines(L1), () => {
      if (!pr || !o || !s.met[o] || s.done[pr] || s.told[pr]) return;
      ask(nm + '.', [
        { t: 'Let them be', f: () => (DLG = null) },
        { t: 'Tell: "' + LINES[id].tellText + '"', f: () => tell(id) },
      ]);
    });
  }
  // tell `id` what the other one said: `id` walks round the building to the other
  function tell(id) {
    const s = S(),
      pr = pairOf(id),
      o = other(id);
    s.told[pr] = id;
    save();
    say(LINES[id].told().map(l => [P[id].name, l]), () => startWalk(id, o));
  }
  // the meeting places (beside the other one, on their side)
  const MEET = {
    dau: [PLAT.x1, 987], // she walks to him on the platform
    dad: [CAR[0] + 1, 986], // he walks to her on the street side
    left: [PLAT.x1, 975], // she walks to him on the platform
    stay: [CAR[0] + 1, 990], // he walks to her on the street side
  };
  function blockedFor(self, x, y) {
    if (solidM(x, y) || (x === BOARD[0] && y === BOARD[1])) return true;
    if (CARC.some(c => c[0] === x && c[1] === y) && carHere()) return true;
    for (const id of Object.keys(P)) if (id !== self && here(id) && LIVE[id].x === x && LIVE[id].y === y) return true;
    return false;
  }
  function route(self, from, to, avoid) {
    const key = (x, y) => x + ',' + y,
      prev = new Map([[key(from[0], from[1]), null]]),
      q = [from];
    let end = null;
    while (q.length && !end) {
      const [x, y] = q.shift();
      for (const [dx, dy] of [
        [0, -1],
        [-1, 0],
        [1, 0],
        [0, 1],
      ]) {
        const a = x + dx,
          b = y + dy,
          k = key(a, b);
        if (prev.has(k) || a < 684 || a > 702 || b < 966 || b > 998 || blockedFor(self, a, b)) continue;
        if (avoid && a === avoid[0] && b === avoid[1]) continue;
        prev.set(k, [x, y]);
        q.push([a, b]);
        if (a === to[0] && b === to[1]) {
          end = [a, b];
          break;
        }
      }
    }
    if (!end) return null;
    const out = [];
    for (let c = end; c; c = prev.get(key(c[0], c[1]))) out.push(c);
    return out.reverse();
  }
  function startWalk(id, o) {
    const L = LIVE[id],
      R = route(id, [L.x, L.y], MEET[id], G ? [G.x, G.y] : null) || route(id, [L.x, L.y], MEET[id]);
    if (!R) {
      // nowhere to walk (someone stands in the way): meet where they stand
      L.x = MEET[id][0];
      L.y = MEET[id][1];
      return arrive(id);
    }
    L.route = R;
    L.i = 0;
    L.f = 0;
  }
  let pendingClose = null;
  function arrive(id) {
    const L = LIVE[id];
    L.route = null;
    L.dir = id === 'dau' || id === 'left' ? 'left' : id === 'dad' ? 'down' : 'down';
    const o = other(id);
    LIVE[o].dir = LIVE[o].x > L.x ? 'left' : LIVE[o].x < L.x ? 'right' : 'down';
    pendingClose = pairOf(id);
  }
  const CLOSE = {
    // the one who walked decides how the meeting goes
    dau: () => [
      ['', '(Stand-in.) She steps up onto the concrete beside him. He doesn\'t wave. He nods, like she\'s on time.'],
      [P.dad.name, '(Stand-in.) "I know there\'s no train. I just wanted you to come home to somewhere that wasn\'t a driveway."'],
      [P.dau.name, '(Stand-in.) "Then I\'ll come in here. Every year. You stand on the platform and I\'ll stand on the platform." She takes his arm.'],
    ],
    dad: () => [
      [P.dau.name, '(Stand-in.) "Dad. I\'ve been here twenty minutes."'],
      [P.dad.name, '(Stand-in.) "I was on the platform. Where the train comes in." A pause. "Came in. I know."'],
      [P.dau.name, '(Stand-in.) "...Show me where Grandma stood." She turns off the engine. In a minute they\'ll walk round together.'],
    ],
    left: () => [
      [P.left.name, '(Stand-in.) "You chose it. I never thought of it as choosing."'],
      [P.stay.name, '(Stand-in.) "And you miss it every week. I never thought of that either."'],
      ['', '(Stand-in.) Neither one says the other was wrong. She asks him to look in on her mother next door while she\'s gone; he asks her to bring her nephews by to see the plow. Neighbours again.'],
    ],
    stay: () => [
      [P.stay.name, '(Stand-in.) "Heard you miss it every week."'],
      [P.left.name, '(Stand-in.) "Heard you chose it." She laughs. "Small town."'],
      ['', '(Stand-in.) Neither one says the other was wrong. He says he\'ll shovel her mother\'s walk with his own; she says she\'ll send the nephews over to help, and means it.'],
    ],
  };
  function playClose(pr) {
    const s = S(),
      id = s.told[pr];
    s.done[pr] = 1;
    save();
    say(CLOSE[id]());
  }

  // ------------------------------------------------------------------ the timetable nobody posted (the door)
  const READS = [
    '(Stand-in.) "...and the town will be just as you left it, and the train will be warm, and nobody will have to drive in the dark, and nobody will have to call first."',
    '(Stand-in.) "...every seat full, every one of them, home for good, and the platform swept, and the band, and nobody ever has to choose again."',
    '(Stand-in.) "...on time. Always on time. Wait here. You don\'t have to do anything. Just wait here."',
  ];
  function syncDoor() {
    D.door.fed = fed();
    D.door.solved = solved();
    D.door.lesser = !!S().lesser && !solved();
  }
  function knowsReal() {
    const k = S().k;
    return !!(k.edge || k.walker || k.rec);
  }
  function costLine() {
    const n = fed();
    if (n === 1)
      return here('dad') || here('dau')
        ? '(Stand-in.) Two lines of steel run out of the snow from the timetable\'s feet, along the platform, where there is no room for a train. Somewhere behind the building, an engine idles on, and nobody walks round to meet anybody.'
        : '(Stand-in.) Two lines of steel run out of the snow from the timetable\'s feet, along the platform, where there is no room for a train.';
    if (n === 2)
      return here('noon')
        ? '(Stand-in.) The steel runs further. The noon walker stops looking at his watch and starts looking down the line.'
        : '(Stand-in.) The steel runs further down the platform. Upstairs, somebody closes a curtain and doesn\'t call anyone.';
    return '(Stand-in.) The steel runs the whole length of the platform now. Far down it, where the tracks would go, a lamp that is not a lamp.';
  }
  function feed() {
    const s = S();
    if (s.fed < 3) s.fed++;
    s.lesser = 0;
    save();
    syncDoor();
  }
  function boardLook() {
    const s = S();
    for (const hk of D.door.hooks) {
      try {
        const r = hk(s, 'look');
        if (r && r.length) return say2(r);
      } catch (e) {}
    }
    if (solved()) return say2(['(Stand-in.) A plain sheet of paper on the trackside wall, damp at the corners, nothing on it. Somebody will take it down in the spring.']);
    const n = fed();
    const head = s.lesser
      ? ['(Stand-in.) The timetable is a smudge now. One line is still faint on it: "ON TIME."']
      : [
          '(Stand-in.) A timetable on the trackside wall, printed so clean it looks wet. No railroad\'s name. No year. One line:',
          XMAS
            ? '"ARRIVING, TRACK ONE: EVERYONE WHO LEFT. HOME FOR CHRISTMAS. ON TIME."'
            : '"ARRIVING, TRACK ONE: EVERYONE WHO LEFT. SOON."',
        ].concat(n ? ['(Stand-in.) The steel in the snow along the platform runs ' + ['', 'a third of the way', 'two thirds of the way', 'the whole way'][n] + ' now.'] : []);
    say2(head, () => {
      const opts = [{ t: 'Leave it', f: () => (DLG = null) }]; // first, so mashing A never feeds it
      opts.push({ t: 'Read it to the end', f: readIt });
      opts.push({ t: 'Wait for the train', f: waitIt });
      if (!s.lesser) opts.push({ t: 'Like the end of an old story', f: lesser });
      if (knowsReal()) opts.push({ t: 'Nothing comes on this line', f: truth });
      else opts.push({ t: 'Something about it is wrong', f: dunno });
      ask('The timetable nobody posted.', opts);
    });
  }
  function readIt() {
    const n = fed();
    if (n >= 3) return say2([READS[2], '(Stand-in.) It has nothing left to promise. It waits for you to wait.']);
    feed();
    say2([READS[n], costLine()]);
  }
  function waitIt() {
    if (fed() >= 3) return say2(['(Stand-in.) You wait. It is very comfortable, waiting. Nothing comes.']);
    feed();
    say2(['(Stand-in.) You stand at the edge of the platform and wait. It\'s lovely, waiting for something that will fix it all. The cold can\'t get in.', costLine()]);
  }
  // a lesser fiction: E. Nesbit's The Railway Children (1906, public domain) ends with a father coming home on a train
  function lesser() {
    const s = S();
    s.fed = 0;
    s.lesser = 1;
    save();
    syncDoor();
    say2([
      '(Stand-in.) You think of the end of an old English novel about three children by a railway line: the platform, the steam, the father stepping down. A good story, and a finished one.',
      '(Stand-in.) The timetable loosens. The steel in the snow goes soft. But one line stays faint on the paper: "ON TIME."',
      here('res')
        ? [P.res.name, '(Stand-in.) "Nice story. That was England, though. Here people drive."']
        : '(Stand-in.) It was a story about somewhere else. Here, people drive.',
    ]);
  }
  function dunno() {
    say2([
      '(Stand-in.) You can\'t say what yet. It reads like a promise somebody needed to hear.',
      '(Stand-in.) Look past the edge of the platform yourself. Or find somebody who remembers the trains, or read the depot\'s own record on the street side.',
    ]);
  }
  function truth() {
    const s = S(),
      was = fed() || s.lesser;
    s.solved = 1;
    s.fed = 0;
    s.lesser = 0;
    save();
    syncDoor();
    FADE.t = 120;
    const who = (here('dad') && !s.done.home && 'dad') || (here('noon') && 'noon') || null;
    say2(
      [
        '(Stand-in.) You look where the rails would be. Snow, and the walls of apartment buildings. The passenger trains stopped in the 1970s, and the rails came up in the 1980s. Nothing comes on this line.',
        was
          ? '(Stand-in.) The steel in the snow is only snow again. The timetable is a plain sheet of paper, damp at the corners.'
          : '(Stand-in.) The timetable is a plain sheet of paper, damp at the corners. It was only ever paper.',
      ].concat(
        who === 'dad'
          ? [[P.dad.name, '(Stand-in.) "...She drove. Of course she drove." He listens: on the other side of the wall, an engine idling. He almost laughs.']]
          : who === 'noon'
            ? [[P.noon.name, '(Stand-in.) "Nothing comes. I know. I come anyway. That part\'s mine to choose."']]
            : ['(Stand-in.) Upstairs a window lights. Through the glass, faintly, someone on the phone: "Are you on the road yet? ...Wausau? Okay. Drive safe. We\'ll leave the porch light on."']
      )
    );
  }
  const FADE = { t: 0 };

  // ------------------------------------------------------------------ the townside: the front and the record
  function recordLines() {
    return [
      '(Stand-in.) THE ANTIGO DEPOT. The first train reached Antigo on August 15, 1881, on the Milwaukee, Lake Shore and Western, ' + yearsSince(1881) + ' years ago. The town met it with a barrel of lemonade.',
      '(Stand-in.) This depot opened in the fall of 1907 for the Chicago and North Western, designed by Charles Sumner Frost of Frost and Granger: two waiting rooms downstairs, the division offices upstairs, from 1907 to 1954.',
      '(Stand-in.) The last steam engine went through on September 24, 1957. Passenger trains stopped in the 1970s, the depot closed about 1984, and the rails were taken up in the 1980s.',
      '(Stand-in.) Since 1992 it has been homes, ' + yearsSince(1992) + ' years now, and it has been on the National Register of Historic Places since February 1992.',
    ];
  }
  function frontLook() {
    const s = S();
    const nt = night();
    say2(
      [
        '(Stand-in.) The townside of the depot, the front that faces downtown. Red brick and stone trim, two storeys, a curved gable over the middle door and a little shed roof over the entrance. It was built to stand still while the trains shook past, and it did.',
        nt
          ? '(Stand-in.) Upstairs, lamps in the windows where the dispatchers worked. Somebody\'s home. The doors are people\'s front doors now.'
          : XMAS
            ? '(Stand-in.) A wreath on one door, a kid\'s sled against the wall. The doors are people\'s front doors now.'
            : '(Stand-in.) Curtains in the windows, a doormat at each door. The doors are people\'s front doors now.',
      ],
      () => {
        ask('The Antigo Depot.', [
          { t: 'Leave it', f: () => (DLG = null) },
          {
            t: 'Read its record',
            f: () => {
              s.k.rec = 1;
              save();
              say2(recordLines());
              DLG.card = DEP;
            },
          },
          { t: 'The old photo', f: () => landmarkLook(DEP) },
        ]);
        DLG.card = DEP;
      }
    );
    DLG.card = DEP;
  }
  function trackWallLook() {
    say2([
      '(Stand-in.) The trackside wall, where the long overhang kept the rain off the platform. The outside ticket window sold its last ticket somewhere in the 1970s.',
      '(Stand-in.) Inside, behind this wall, were the two waiting rooms, built so a mother with children could wait apart from the men and their pipes. Now they are somebody\'s living rooms.',
    ]);
  }
  function edgeLook() {
    const s = S();
    s.k.edge = 1;
    save();
    say2([
      '(Stand-in.) You look past the platform\'s edge, where the rails ran. Apartment buildings and snow. No rails. Nobody has taken them up in your lifetime; they were gone before.',
      spell()
        ? '(Stand-in.) And yet, right at your feet, along the platform: two lines of steel in the snow, where there is no room for a train.'
        : SNOWY()
          ? '(Stand-in.) The snow lies on the platform edge like it has every winter since 1907. Nothing has disturbed it but boots.'
          : '(Stand-in.) The concrete is cracked where the frost gets in. Somebody has planted marigolds in a bucket.',
    ]);
  }

  // ================================================================== 3. THE PLACES RIDE: in front of the townside, facing it
  extend('rideTo', function (next, p) {
    const r = next(p);
    try {
      // the game lands you at the depot's door, facing it; the draft only adds the front card and a line
      if (p && (p.b === DEP || /Antigo Depot/.test(p.name || ''))) {
        if (DLG) {
          DLG.lines.push(['', '(Stand-in.) You come in on the Morse Street side, the townside, where people came to meet the trains.']);
          DLG.card = DEP;
        }
      }
    } catch (e) {}
    return r;
  });

  // ================================================================== 4. STEPPING PEOPLE ROUND THE BUILDING
  let tick = 0,
    resumed = null;
  function resume() {
    const s = S(),
      id = saveId();
    if (resumed === id) return;
    resumed = id;
    for (const pr of Object.keys(PAIRS)) {
      const t = s.told[pr];
      if (t && !s.done[pr] && !LIVE[t].route) {
        LIVE[t].x = MEET[t][0];
        LIVE[t].y = MEET[t][1];
        arrive(t);
      }
    }
  }
  function stepPeople() {
    tick++;
    resume();
    if (FADE.t > 0) FADE.t--;
    if (tick % 10) return;
    for (const id of Object.keys(P)) {
      const L = LIVE[id];
      if (!L.route || !here(id)) continue;
      const nx = L.route[L.i + 1];
      if (!nx) {
        arrive(id);
        continue;
      }
      if (G && G.x === nx[0] && G.y === nx[1]) {
        // wait for the player a moment, then find a way round them (or, if there is none, just meet)
        L.wait = (L.wait | 0) + 1;
        if (L.wait > 12) {
          L.wait = 0;
          const R = route(id, [L.x, L.y], MEET[id], [G.x, G.y]);
          if (R) {
            L.route = R;
            L.i = 0;
          } else {
            L.x = MEET[id][0];
            L.y = MEET[id][1];
            arrive(id);
          }
        }
        continue;
      }
      L.wait = 0;
      L.dir = nx[0] > L.x ? 'right' : nx[0] < L.x ? 'left' : nx[1] > L.y ? 'down' : 'up';
      L.x = nx[0];
      L.y = nx[1];
      L.i++;
    }
    if (pendingClose && !DLG && mode === 'walk' && G && Math.abs(G.x - 693) < 18 && Math.abs(G.y - 983) < 18) {
      const pr = pendingClose;
      pendingClose = null;
      playClose(pr);
    }
    // a pair that has met goes home once you've walked away
    if (G && !(Math.abs(G.x - 693) < 30 && Math.abs(G.y - 983) < 30)) {
      const s = S();
      let ch = 0;
      for (const pr of Object.keys(PAIRS))
        if (s.done[pr] && !s.gone[pr]) {
          s.gone[pr] = 1;
          ch = 1;
        }
      if (ch) save();
    }
  }
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    if (!DLG && typeof G !== 'undefined' && G && !G.inside)
      try {
        stepPeople();
      } catch (e) {}
    return r;
  });
  // the car stays until the father and daughter have met and you've gone (they drive home)
  const carHere = () => XMAS && P.dad.when();
  const engineOn = () => carHere() && !S().done.home && S().told.home !== 'dau';

  // ================================================================== 5. DRAWING (world px; 1 px ink, flat fills, whole pixels)
  const pick = (id, v) => (typeof TFS !== 'undefined' && TFS.find(d => d.id === id) ? { d: TFS.find(d => d.id === id), v } : null);
  const groundMark = (x, y) => {
    // the townsfolk's own ground mark (folksheets.js), so they match everyone else in town
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 8, 2.5, 0, 0, 6.29);
    ctx.fill();
  };
  const CON = ['#b4b0a6', '#c8c4ba', '#9a968c']; // platform concrete
  const SNOW = ['#eef2f4', '#d8e0e6', '#b8c4cc'];
  const STEEL = ['#5a6068', '#8a929a', '#3a3e44'];
  function drawPlatform() {
    const x0 = Math.round(PLAT.x0 * T + 6),
      x1 = Math.round(WALL_W * T),
      y0 = Math.round(DEP.pyMin * T),
      y1 = Math.round(DEP.pyMax * T);
    // the concrete: a long slab with its edge, expansion joints every 4 m, and snow along the edge (winter)
    F(K, x0 - 1, y0, x1 - x0 + 1, y1 - y0);
    F(CON[0], x0, y0, x1 - x0, y1 - y0);
    F(CON[1], x0, y0, 3, y1 - y0); // the edge catches the light
    F(K, x0 + 3, y0, 1, y1 - y0);
    for (let y = y0 + T; y < y1; y += T) F(CON[2], x0 + 4, y, x1 - x0 - 4, 1);
    if (SNOWY()) {
      F(SNOW[1], x0 + 4, y0, 6, y1 - y0); // swept down the middle, banked at the edge and the wall
      F(SNOW[0], x0 + 4, y0, 4, y1 - y0);
      F(SNOW[1], x1 - 5, y0, 5, y1 - y0);
      F(SNOW[2], x1 - 6, y0, 1, y1 - y0);
    }
    // the drift: steel drawing itself along the platform (never off it, never on anyone's wall)
    const n = fed(),
      les = S().lesser && !solved();
    if (n || les) {
      // it starts at the timetable's feet (on screen from wherever you read it) and runs out both ways as it is fed
      const by = Math.round((BOARD[1] + 1) * T),
        reach = les ? 2 * T : [0, 4, 9, 18][n] * T,
        top = Math.max(y0, by - reach),
        bot = Math.min(y1, by + reach);
      if (!les) for (let y = top + 6; y < bot; y += 12) F('#7a5434', x0 + 8, y, 22, 2); // ties under the rails
      for (const rx of [x0 + 12, x0 + 24]) {
        if (les) {
          for (let y = top; y < bot; y += 10) F(STEEL[1], rx, y, 2, 4); // a faint broken line
          continue;
        }
        F(K, rx - 1, top, 4, bot - top);
        F(STEEL[0], rx, top, 2, bot - top);
        F(STEEL[1], rx, top, 1, bot - top);
      }
      // a short spur that runs from the rails to the foot of the frame
      if (!les) {
        F(K, x0 + 24, by - 3, Math.round(BOARD[0] * T) + 8 - (x0 + 24), 3);
        F(STEEL[1], x0 + 25, by - 2, Math.round(BOARD[0] * T) + 6 - (x0 + 25), 1);
      }
      if (n >= 3) {
        // far down the line, a lamp that is not a lamp: pixel-stepped, flat, no alpha
        const cx = x0 + 18,
          cy = y1 + 6;
        F('#f0e0a0', cx - 6, cy - 2, 12, 4);
        F('#f0e0a0', cx - 4, cy - 4, 8, 8);
        F('#fff8d8', cx - 2, cy - 2, 4, 4);
      }
    }
  }
  // the timetable in its frame on two posts, against the trackside wall (no letters: a white sheet with grey lines;
  // the wrong one is too white, and its lines are the drift's violet)
  function drawBoard() {
    const cx = Math.round((BOARD[0] + 0.5) * T),
      by = Math.round((BOARD[1] + 1) * T) - 4;
    F(K, cx - 9, by - 8, 3, 9); // posts
    F(K, cx + 6, by - 8, 3, 9);
    F('#5a3a22', cx - 8, by - 7, 1, 7);
    F('#5a3a22', cx + 7, by - 7, 1, 7);
    F(K, cx - 11, by - 30, 22, 23); // the frame
    F('#7a5434', cx - 10, by - 29, 20, 21);
    if (solved()) F('#d8d2c2', cx - 8, by - 27, 16, 17);
    else {
      F('#ffffff', cx - 8, by - 27, 16, 17);
      for (let i = 0; i < (S().lesser ? 1 : 5); i++) F('#3a2a5a', cx - 6, by - 24 + i * 3, 12 - (i % 2) * 4, 1);
    }
    if (SNOWY()) F(SNOW[0], cx - 11, by - 31, 22, 2);
    for (const fn of D.door.drawHooks)
      try {
        fn(cx - 8, by - 27);
      } catch (e) {}
  }
  // the townside entrance: the doorway's dark reveal, a stone step and the shed-roofed overhang's edge and brackets
  function drawEntry() {
    const xw = Math.round(WALL_E * T),
      yc = Math.round((DEP.door[1] + 0.5) * T); // centred on the game's own door
    // the doorway's dark reveal in the wall foot, with the door's edge
    F(K, xw - 5, yc - 18, 5, 30);
    F('#3a3a42', xw - 4, yc - 17, 4, 28);
    F('#5a3a22', xw - 4, yc - 17, 1, 28);
    // the stone step, three treads stepping down toward the drive
    F(K, xw, yc - 20, 15, 34);
    for (let k = 0; k < 3; k++) {
      F(k % 2 ? '#c4c0b6' : '#b8b4aa', xw + k * 5, yc - 19 + k * 2, 5, 32 - k * 4);
      F('#d0ccc2', xw + k * 5, yc - 19 + k * 2, 1, 32 - k * 4); // the nosing catches the light
    }
    if (SNOWY()) {
      F(SNOW[0], xw + 10, yc - 17, 4, 3);
      F(SNOW[0], xw + 10, yc + 8, 4, 3);
    }
    // the shed-roofed overhang above it, seen from above: a short roof on two brackets, sloping out from the wall
    const oy = yc - 30;
    F(K, xw, oy - 1, 12, 7);
    F(K, xw, oy + 54, 12, 7);
    F(K, xw - 1, oy, 14, 2);
    F(RF[1], xw, oy + 1, 11, 4);
    F(RF[1], xw, oy + 55, 11, 4);
    F(K, xw + 11, oy, 2, 61); // the overhang's far edge
    F(RF[0], xw + 9, oy + 1, 2, 59);
    if (SNOWY()) F(SNOW[0], xw + 9, oy + 1, 1, 59);
    if (night()) {
      F(K, xw + 2, oy + 24, 5, 5); // the entrance lamp under the overhang
      F('#f0d080', xw + 3, oy + 25, 3, 3);
    }
  }
  function drawCar() {
    const im = typeof carImg === 'function' ? carImg(3) : null;
    if (!im) return;
    const cx = Math.round((CAR[0] + 0.5) * T),
      cy = Math.round((CAR[1] + 1) * T);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 2); // nose north, a quarter turn keeps every pixel whole
    ctx.drawImage(im, -Math.round(im.width / 2), -Math.round(im.height / 2));
    ctx.restore();
    if (engineOn()) {
      // exhaust in the cold: three flat puffs that rise and change, behind the car
      const f = (tick >> 4) % 3,
        ex = cx - 3,
        ey = cy + Math.round(im.width / 2) + 2;
      F('#e8ecef', ex + f, ey + 2 - f * 3, 4, 3);
      F('#d4dade', ex - 1 - f, ey + 6 - f * 2, 5, 3);
      if (f) F('#e8ecef', ex + 2, ey + 9 - f, 3, 2);
    }
  }
  function drawPerson(id) {
    const L = LIVE[id],
      sh = P[id].sheet,
      pk = pick(sh[0], sh[1]),
      x = Math.round((L.x + 0.5) * T),
      y = Math.round((L.y + 1) * T);
    groundMark(x, y);
    const moving = !!L.route;
    let dir = L.dir;
    // the drift's pull, felt from inside: people turn to watch the line
    if (!moving && spell() && ((id === 'dad' && fed() >= 1) || (id === 'noon' && fed() >= 2) || (id === 'stay' && fed() >= 2))) dir = 'down';
    if (pk) tfsDraw(pk, x, y, dir, moving ? (tick >> 3) & 3 : (tick >> 6) % 7 === 0 ? 3 : 0);
    if (id === 'res' && !moving) {
      // the shovel (winter) or a broom (summer), held across
      const s = SNOWY();
      F(K, x + 6, y - 22, 2, 20);
      F('#7a5434', x + 7, y - 21, 1, 18);
      F(K, x + 3, y - 3, s ? 9 : 7, 4);
      F(s ? '#8a929a' : '#c8a040', x + 4, y - 2, s ? 7 : 5, 2);
    }
    if (id === 'nurse' && !moving) {
      F(K, x - 12, y - 20, 7, 4); // the ice scraper, held out toward the windshield
      F('#2a6ab0', x - 11, y - 19, 5, 2);
    }
    if (id === 'gma' && !moving) {
      F(K, x - 2, y - 19, 4, 4); // beads in her hands
      F('#a03040', x - 1, y - 18, 2, 2);
    }
  }
  extend('visibleProps', function (next) {
    const v = next();
    if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return v;
    if (!nearDepot(camX + SW / T / 2, camY + SH / T / 2)) return v;
    const add = [];
    add.push({ k: 'r12b', plat: 1, x: PLAT.x0 + 1, y: DEP.pyMin - 0.6 }); // the slab lies on the ground: sort it under people
    add.push({ k: 'r12b', entry: 1, x: WALL_E + 0.2, y: DEP.door[1] - 0.6 });
    add.push({ k: 'r12b', board: 1, x: BOARD[0] + 0.5, y: BOARD[1] + 1 });
    if (carHere()) add.push({ k: 'r12b', car: 1, x: CAR[0] + 0.5, y: CAR[1] + 1.9 });
    for (const id of Object.keys(P)) if (here(id)) add.push({ k: 'r12b', who: id, x: LIVE[id].x + 0.5, y: LIVE[id].y + 1 });
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r12b') return next(p);
    try {
      if (p.plat) return drawPlatform();
      if (p.entry) return drawEntry();
      if (p.board) return drawBoard();
      if (p.car) return drawCar();
      if (p.who) return drawPerson(p.who);
    } catch (e) {
      D.err = String(e && e.stack ? e.stack : e);
    }
  });

  // ------------------------------------------------------------------ the front card: the townside, drawn in code
  // Townside elevation after the National Register nomination (curvilinear gable over the central entry pavilion, the
  // main entrance under a shed-roofed overhang, moulded and bracketed eaves, moulded lintels, brick spandrel panels,
  // red brick with stone trim, two storeys under a hip roof) and the game's own postcard photo for the colours.
  const BR = ['#a24e3a', '#b8604a', '#7e3a2c']; // brick
  const ST3 = ['#e0d8c4', '#f0ead8', '#b8ae98']; // stone trim
  const RF = ['#3e584c', '#567060', '#2c4038']; // roof
  function drawDepotFront() {
    const bx = 10,
      by = 10,
      bw = SW - 20,
      bh = 150;
    win(bx, by, bw, bh);
    ctx.save();
    ctx.beginPath();
    ctx.rect(bx + 4, by + 4, bw - 8, bh - 8);
    ctx.clip();
    const nt = night(),
      sn = SNOWY();
    // sky in three flat bands
    const sky = nt ? ['#141a36', '#1c2444', '#262e50'] : ['#6a9ad8', '#86aee2', '#a6c4ea'];
    F(sky[0], bx + 4, by + 4, bw - 8, 40);
    F(sky[1], bx + 4, by + 44, bw - 8, 36);
    F(sky[2], bx + 4, by + 80, bw - 8, 70);
    const ground = by + bh - 18;
    F(sn ? SNOW[2] : '#8e8a82', bx + 4, ground, bw - 8, 3);
    F(sn ? SNOW[0] : '#bab4a8', bx + 4, ground + 3, bw - 8, 15);
    const Wd = Math.min(bw - 36, 300),
      x0 = Math.round(SW / 2 - Wd / 2),
      H = 76,
      yT = ground - H,
      pw = 58,
      px = Math.round(SW / 2 - pw / 2);
    // the chimney (behind the roof)
    F(K, x0 + 33, yT - 30, 12, 30);
    F(BR[0], x0 + 34, yT - 29, 10, 29);
    F(BR[2], x0 + 34, yT - 29, 10, 2);
    // the hip roof, in whole-pixel steps
    for (let i = 0; i < 16; i++) {
      const inset = Math.round((16 - i) * 1.6);
      F(K, x0 - 6 + inset - 1, yT - 16 + i, Wd + 12 - 2 * inset + 2, 1);
      F(i < 4 && sn ? SNOW[0] : i % 5 === 4 ? RF[2] : RF[0], x0 - 6 + inset, yT - 16 + i, Wd + 12 - 2 * inset, 1);
    }
    if (sn) F(SNOW[1], x0 + 20, yT - 12, Wd - 40, 1);
    // the wall
    F(K, x0 - 1, yT - 1, Wd + 2, H + 1);
    F(BR[0], x0, yT, Wd, H);
    for (let y = yT + 3; y < ground; y += 4) F(BR[2], x0, y, Wd, 1); // brick courses
    // the bracketed eave (moulded, with brackets)
    F(ST3[2], x0 - 4, yT, Wd + 8, 5);
    F(ST3[0], x0 - 4, yT, Wd + 8, 2);
    for (let x = x0; x < x0 + Wd; x += 8) F(K, x, yT + 3, 2, 3);
    // the water table and the belt course between storeys
    F(ST3[2], x0, ground - 6, Wd, 3);
    F(ST3[0], x0, ground - 6, Wd, 1);
    F(ST3[2], x0, yT + 37, Wd, 2);
    // windows: an upper and a lower row, with stone lintels and brick spandrel panels between
    const lit = (i, row) => nt && (row === 0 ? (i * 7 + 3) % 4 !== 0 : (i * 5 + 1) % 3 === 0);
    let i = 0;
    for (let x = x0 + 14; x + 12 < x0 + Wd - 6; x += 24, i++) {
      if (x + 12 > px - 4 && x < px + pw + 4) continue;
      for (const [row, wy, wh] of [
        [0, yT + 11, 20],
        [1, yT + 45, 22],
      ]) {
        F(ST3[0], x - 2, wy - 4, 16, 3); // the moulded lintel
        F(ST3[2], x - 2, wy - 2, 16, 1);
        F(K, x - 1, wy - 1, 14, wh + 2);
        F(lit(i, row) ? '#e8c070' : nt ? '#1c2434' : '#2a3a52', x, wy, 12, wh);
        F(lit(i, row) ? '#c89a40' : '#3a4e6a', x, wy, 12, 2);
        F(ST3[1], x + 5, wy, 2, wh); // the sash bar
        F(ST3[1], x, wy + Math.floor(wh / 2), 12, 1);
        F(ST3[0], x - 2, wy + wh + 1, 16, 2); // the sill
        if (sn) F(SNOW[0], x - 2, wy + wh, 16, 1);
      }
      F(BR[2], x, yT + 33, 12, 6); // the spandrel panel
      F(BR[1], x + 1, yT + 34, 10, 1);
    }
    // the central entry pavilion: forward of the wall, with a curvilinear (stepped and arched) gable over it
    F(K, px - 1, yT - 22, pw + 2, H + 22);
    F(BR[1], px, yT - 21, pw, H + 21);
    for (let y = yT - 18; y < ground; y += 4) F(BR[0], px, y, pw, 1);
    F(BR[2], px, yT - 21, 2, H + 21);
    F(BR[2], px + pw - 2, yT - 21, 2, H + 21);
    // the gable: shoulders, a step, then the arch, all capped with stone coping
    const cap = (x, y, w) => {
      F(K, x - 1, y - 1, w + 2, 4);
      F(ST3[0], x, y, w, 2);
      F(ST3[2], x, y + 2, w, 1);
    };
    cap(px - 3, yT - 24, 14);
    cap(px + pw - 11, yT - 24, 14);
    F(K, px + 10, yT - 33, pw - 20, 10);
    F(BR[1], px + 11, yT - 32, pw - 22, 10);
    cap(px + 9, yT - 34, 8);
    cap(px + pw - 17, yT - 34, 8);
    // the arch, in pixel steps
    const ah = [8, 6, 4, 3, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0];
    const aw = pw - 34,
      ax = px + 17;
    for (let k = 0; k < aw; k++) {
      const d = Math.min(k, aw - 1 - k),
        lift = 12 - (ah[d] || 0);
      F(K, ax + k, yT - 34 - lift - 1, 1, lift + 2);
      F(BR[1], ax + k, yT - 34 - lift + 2, 1, lift);
      F(ST3[0], ax + k, yT - 34 - lift, 1, 2);
    }
    if (sn) F(SNOW[0], ax + 3, yT - 47, aw - 6, 1);
    // a round window in the gable
    F(K, SW / 2 - 5, yT - 30, 10, 10);
    F(nt ? '#e8c070' : '#2a3a52', SW / 2 - 4, yT - 29, 8, 8);
    F(ST3[1], SW / 2 - 1, yT - 29, 2, 8);
    // the pavilion's upper windows (a pair)
    for (const x of [px + 12, px + pw - 24]) {
      F(ST3[0], x - 2, yT + 7, 16, 3);
      F(K, x - 1, yT + 10, 14, 22);
      F(nt ? '#e8c070' : '#2a3a52', x, yT + 11, 12, 20);
      F(ST3[1], x + 5, yT + 11, 2, 20);
      F(ST3[0], x - 2, yT + 32, 16, 2);
    }
    // the door: double, panelled, with a transom, under the shed-roofed overhang on brackets
    const dw = 22,
      dx = Math.round(SW / 2 - dw / 2),
      dh = 30;
    F(K, dx - 1, ground - dh - 9, dw + 2, dh + 9);
    F(nt ? '#e8c070' : '#3a4e6a', dx, ground - dh - 8, dw, 6); // the transom
    F('#5a3a22', dx, ground - dh - 1, dw, dh + 1);
    F('#7a5434', dx + 2, ground - dh + 2, 8, 10);
    F('#7a5434', dx + 12, ground - dh + 2, 8, 10);
    F('#7a5434', dx + 2, ground - dh + 15, 8, 10);
    F('#7a5434', dx + 12, ground - dh + 15, 8, 10);
    F(K, dx + 10, ground - dh, 2, dh);
    const oy = ground - dh - 14,
      ow = pw + 26,
      ox = Math.round(SW / 2 - ow / 2);
    F(K, ox - 1, oy - 1, ow + 2, 7);
    F(RF[1], ox, oy, ow, 3);
    F(RF[2], ox, oy + 3, ow, 2);
    if (sn) F(SNOW[0], ox, oy - 1, ow, 2);
    for (const bx2 of [ox + 3, ox + ow - 9]) {
      F(K, bx2, oy + 5, 6, 2); // the brackets, stepped diagonals
      F(K, bx2 + (bx2 < SW / 2 ? 0 : 4), oy + 7, 2, 6);
      F(K, bx2 + (bx2 < SW / 2 ? 2 : 2), oy + 7, 2, 2);
    }
    if (nt) {
      F(K, SW / 2 - 2, oy + 6, 4, 5);
      F('#f0d080', SW / 2 - 1, oy + 7, 2, 3);
    }
    // a wreath on the door and a sled against the wall, in December (somebody lives here)
    if (XMAS) {
      F(K, SW / 2 - 5, ground - dh + 4, 10, 10);
      F('#2e6a3a', SW / 2 - 4, ground - dh + 5, 8, 8);
      F('#4a8a50', SW / 2 - 4, ground - dh + 5, 8, 2);
      F(nt ? '#1c2434' : '#7a5434', SW / 2 - 2, ground - dh + 7, 4, 4);
      F('#b83a2a', SW / 2 - 1, ground - dh + 12, 2, 2);
      const sx = x0 + Wd - 40;
      F(K, sx - 1, ground - 15, 8, 15);
      F('#b83a2a', sx, ground - 14, 6, 13);
      F('#d0503a', sx, ground - 14, 2, 13);
    }
    // the snow along the wall foot
    if (sn) {
      F(SNOW[1], x0 - 8, ground - 2, Wd + 16, 2);
      F(SNOW[0], x0 - 8, ground - 1, Wd + 16, 1);
    }
    ctx.restore();
  }
  extend('drawFrontCard', function (next, b) {
    if (b !== DEP) return next(b);
    try {
      drawDepotFront();
    } catch (e) {
      D.err = String(e && e.stack ? e.stack : e);
    }
  });

  // ================================================================== 6. LOOKING AND TALKING (A)
  function personAt(x, y) {
    for (const id of Object.keys(P)) if (here(id) && LIVE[id].x === x && LIVE[id].y === y) return id;
    return null;
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && nearDepot(G.x, G.y)) {
      try {
        const id = personAt(x, y);
        if (id) return talk(id);
        if (carHere() && CARC.some(c => c[0] === x && c[1] === y))
          return say2([
            engineOn()
              ? '(Stand-in.) A car with Minnesota plates, the engine running, the wipers parked halfway. A bag of presents on the back seat.'
              : '(Stand-in.) A car with Minnesota plates, the engine off now, ticking as it cools.',
          ]);
        // the trackside: the timetable, the wall, and the edge
        if (x === BOARD[0] && y === BOARD[1]) return boardLook();
        if (onPlatform(G.x, G.y)) {
          if (G.dir === 'right' && depotCell(x, y)) return trackWallLook();
          if (G.dir === 'left') return edgeLook();
        }
        // the townside: the front and the record
        if (townside(G.x, G.y) && G.dir === 'left' && (depotCell(x, y) || bAt(x, y) === DEP)) return frontLook();
      } catch (e) {
        D.err = String(e && e.stack ? e.stack : e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && nearDepot(G.x, G.y)) {
      const [dx, dy] = DIRS[dir],
        tx = G.x + dx,
        ty = G.y + dy;
      if (personAt(tx, ty) || (tx === BOARD[0] && ty === BOARD[1]) || (carHere() && CARC.some(c => c[0] === tx && c[1] === ty))) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });

  // the town's wandering townsfolk who happen to stand on the platform or the townside drive step aside, so the
  // depot's own people are never doubled or walled in (everyone else in town is untouched)
  if (typeof tfOut === 'function')
    extend('tfOut', function (next, n) {
      if (n && n.x >= PLAT.x0 - 1 && n.x <= CAR[0] + 3 && n.y >= DEP.pyMin - 3 && n.y <= DEP.pyMax + 1) return false;
      return next(n);
    });

  syncDoor();
  D._dbg = { P, LIVE, LAND, PLAT, BOARD, CAR, MEET, talk, tell, here, playClose, knowsReal, route: (id, a, b) => route(id, a, b) };
  return D;
})();
