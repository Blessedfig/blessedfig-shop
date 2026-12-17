'use strict';
// =====================================================================
//  DRAFT r13-world-inner (game bots, round 13, World of Antigo). Hidden: loads only with ?draft=r13-world-inner.
//  "The swings at Lake Park: one more push" (working title). Christian's queue item 2, the parent archetypes, World side.
//  Code only: no image file is added or changed, and nothing is written to the game's save. The draft's own state lives in
//  localStorage 'unwritten-draft-r13-world-inner', tied to the save it was played in (G.started), so a NEW GAME starts it fresh.
//
//  1. THE PLACE. The playground at Lake Park, by Antigo Lake (the game's own play areas and swing sets, placed from the
//     May 2025 aerial; the Chamber's shelter brochure: every city park shelter has playground equipment nearby). The
//     PLACES ride used to set you down across the lake; with the flag it sets you down at the playground, facing the swings.
//  2. STAGE 1, ALIVE: families as they are, felt from inside. A mother who stands three steps back so she won't hold the
//     chain, and her son who leaves on the first; a father by the slide with the plant's schedule on his phone, and a boy
//     at the top of the ladder waiting for him to look. Carry what one said to the other; the one you tell walks over, and
//     each closing is an act (a last push and a step back; a phone put away and a mistake owned). Later, elsewhere in town,
//     one of them remembers, then goes home. Voices: Catholic, Lutheran, Muslim, a retired teacher (a poet's bow and arrows, a pendulum),
//     a Techno-Puritan mother and daughter, and the old father who is the critic.
//  3. THE DOOR FOR THE STORIES SIDE: "five more minutes" (working title). One empty swing goes high and steady with nobody
//     pushing, and a lunch-bag note on its chain says you never have to come in. Reading it or sitting on it costs (a gold,
//     five o'clock light that never moves spreads over the play areas; more swings start by themselves; people stop calling
//     each other). A lesser fiction (an 1885 poem) loosens it at a small cost. The true answer is your own: push a real
//     swing and watch it come to rest (any hour), or ask the teacher, or listen to the mother who has to get home.
//     Hooks: window.DRAFT_R13A.door.
//  Preview: &hour=12 (0-24), &day=sat (sun..sat), &season=summer.
//  ALL TEXT IS A STAND-IN for Christian to rewrite. No real person: everyone here is invented and unnamed.
// =====================================================================
const DRAFT_R13A = (() => {
  if (typeof extend !== 'function' || typeof PROPS === 'undefined' || typeof solidM !== 'function') return null;
  const LPS = PROPS.filter(p => p.k === 'swings' && p.name === 'Lake Park');
  const near = (x, y) => LPS.slice().sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
  if (LPS.length < 3) return null;
  const SA = near(940.5, 901.25), // the door's swing set (north-west play area)
    SB = near(951, 902.5), // the north-east set (the little one in the baby swing)
    SC = near(951.5, 907.75); // the south-east set (the young man)
  if (!SA || !SB || !SC || SA === SB || SB === SC || SA === SC) return null;
  const LK = 'unwritten-draft-r13-world-inner';
  const K = '#1a1410'; // ink

  // ------------------------------------------------------------------ state: own key, tied to the save it was played in
  const blank = () => ({ k: {}, met: {}, talks: {}, told: {}, done: {}, gone: {}, later: {}, fed: 0, solved: 0, lesser: 0 });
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

  // ------------------------------------------------------------------ the clock (looks and people only; the door never waits on it)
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
      SKY.next = 0;
      skyUpdate();
    } catch (e) {}
  }
  function clock() {
    let hr = 12,
      day = '2026-12-17';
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
    return { hr, dow, md: day.slice(5) };
  }
  const hr = () => clock().hr;
  const weekend = () => clock().dow === 0 || clock().dow === 6;
  const SNOWY = () => typeof SKY !== 'undefined' && SKY.phase === 'snow';
  const WINTER = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : SNOWY());
  const holidays = () => {
    const md = clock().md;
    return md >= '11-20' || md <= '01-05';
  };
  const D = (window.DRAFT_R13A = {
    state: S,
    clock,
    // the door for the Stories side: push fn(state, 'look') into hooks and return lines to replace the note's look;
    // drawHooks: fn(X, Y) draws over the note in world px. Set door.solved = false to re-open it for a drift stage.
    door: { hooks: [], drawHooks: [], fed: 0, solved: false, lesser: false },
  });
  const say2 = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', l] : l)), then);

  // ================================================================== 1. GEOMETRY (all on the game's own walk cells)
  const PARK = [946, 906]; // the middle of the play areas
  const cellsOf = (p, wide) => {
    const out = [];
    for (let x = Math.floor(p.x - wide); x <= Math.floor(p.x + wide); x++) for (let y = Math.floor(p.y) - 1; y <= Math.floor(p.y); y++) out.push([x, y]);
    return out;
  };
  const DOORC = cellsOf(SA, 0.9); // the swing sets: you don't walk through them (flag only); A on the door's set reads the note
  const PUSHB = cellsOf(SB, 0.9),
    PUSHC = cellsOf(SC, 0.9);
  const inC = (L, x, y) => L.some(c => c[0] === x && c[1] === y);
  const LAND = [942, 904]; // the ride sets you down here, facing the swings (flag only)
  const LIB = [754, 940]; // later: the library's front walk on Clermont, south of its door (755, 938)
  const POS = [755, 993]; // later: the post office's walk on Clermont, by its west wall (501 Clermont)
  const nearPark = (x, y) => Math.abs(x - PARK[0]) < 24 && Math.abs(y - PARK[1]) < 20;
  const nearLib = (x, y) => Math.abs(x - LIB[0]) < 16 && Math.abs(y - LIB[1]) < 14;
  const nearPO = (x, y) => Math.abs(x - POS[0]) < 16 && Math.abs(y - POS[1]) < 14;

  // ================================================================== 2. PEOPLE (all invented; every line a STAND-IN)
  // sheets: [winter sheet, other seasons sheet, variant]; the game's own townsfolk sheets, recoloured by variant
  const P = {
    mom: { name: 'A woman standing back', at: [944, 902], dir: 'left', sh: ['winter_w', 'townwoman', 1], pr: 'she' },
    son: { name: 'A young man at the swings', at: [941, 902], dir: 'down', sh: ['winter_m', 'gamer', 0], pr: 'he' },
    dad: { name: 'A man on his phone', at: [946, 904], dir: 'down', sh: ['winter_m', 'townsman', 3], pr: 'he' },
    boy: { name: 'A boy on the ladder', at: [947, 901], dir: 'down', sh: ['winter_c', 'child_b', 1], pr: 'he' },
    mum: { name: 'A woman with a little one', at: [951, 903], dir: 'up', sh: ['winter_w', 'townwoman', 3], pr: 'she' },
    tch: { name: 'A man with a broom', at: [942, 906], dir: 'left', sh: ['winter_em', 'elder_m', 1], pr: 'he' },
    tpm: { name: 'A woman with a stopwatch', at: [943, 910], dir: 'left', sh: ['winter_w', 'townwoman', 0], pr: 'she' },
    tpd: { name: 'A girl at the bars', at: [941, 909], dir: 'up', sh: ['winter_c', 'student_g', 2], pr: 'she' },
    gd: { name: 'A woman with her father', at: [938, 912], dir: 'right', sh: ['winter_w', 'townwoman', 2], pr: 'she' },
    gp: { name: 'An old man with a cane', at: [939, 912], dir: 'left', sh: ['winter_em', 'elder_m', 3], pr: 'he' },
    gma: { name: 'A grandmother with a thermos', at: [938, 906], dir: 'right', sh: ['winter_ew', 'elder_w', 0], pr: 'she' },
  };
  // names follow what they do: once he has put the phone away, he isn't "a man on his phone" any more
  Object.defineProperty(P.dad, 'name', { get: () => (S().told.F ? 'The boy\'s dad' : 'A man on his phone') });
  const h = () => hr();
  // when each is at the park (the door never depends on any of them)
  P.mom.when = () => h() >= 10 && h() < 17 && !S().gone.M;
  P.son.when = P.mom.when;
  P.dad.when = () => (weekend() ? h() >= 9 && h() < 17 : h() >= 15.5 && h() < 18) && !S().gone.F; // after school, or his off days
  P.boy.when = P.dad.when;
  P.mum.when = () => (h() >= 10 && h() < 12) || (h() >= 15 && h() < 17);
  P.tch.when = () => h() >= 8 && h() < 11; // every day of the year
  P.gma.when = () => h() >= 11 && h() < 15; // she comes early and waits where her grandson will be after school
  P.tpm.when = () => h() >= 11 && h() < 14;
  P.tpd.when = P.tpm.when;
  P.gd.when = () => h() >= 12 && h() < 15;
  P.gp.when = P.gd.when;
  const PAIRS = { M: ['mom', 'son'], F: ['dad', 'boy'] };
  const pairOf = id => (id === 'mom' || id === 'son' ? 'M' : id === 'dad' || id === 'boy' ? 'F' : null);
  const other = id => {
    const p = pairOf(id);
    return p ? PAIRS[p].find(q => q !== id) : null;
  };
  const LIVE = {};
  for (const id of Object.keys(P)) LIVE[id] = { x: P[id].at[0], y: P[id].at[1], dir: P[id].dir, route: null, i: 0 };
  const here = id => P[id].when();
  const fed = () => Math.min(3, S().fed | 0);
  const solved = () => !!S().solved;
  const spell = () => fed() > 0 && !solved();
  // who the drift has hold of, from inside: the young man and his mother first, then the boy and the women, then everyone
  const held = id => spell() && ((id === 'son' || id === 'mom') ? fed() >= 1 : id === 'boy' || id === 'mum' ? fed() >= 2 : fed() >= 3);
  const snowWord = () => (SNOWY() ? 'snow' : 'sand');

  const LINES = {
    mom: {
      first: () => [
        '(Stand-in.) "He leaves on the first. An electrician\'s apprenticeship, down in Milwaukee. Four years." She doesn\'t go any closer to the swings.',
        '(Stand-in.) "I wanted one more look at him on those. If I go over there I\'ll hold on to the chain. So I stand here."',
      ],
      again: () => [
        '(Stand-in.) "When he was four he wouldn\'t get off. Every single time I had to carry him to the car, kicking. He never once got off by himself."',
        '(Stand-in.) "NTC has programs right here in Antigo. Right here. I keep saying it. He keeps nodding." She laughs, not much.',
      ],
      spell: () => ['(Stand-in.) "Take all the time you want, honey." She has stopped looking at her watch. "There\'s no hurry. There\'s never any hurry here."'],
      tellText: 'He remembers you always gave one more push',
      told: () => [
        '(Stand-in.) "One more." She puts a mitten over her mouth. "Every time. Till my arms gave out."',
        '(Stand-in.) She walks across the ' + snowWord() + ' to the swings, not fast.',
      ],
      after: () => ['(Stand-in.) "Go on. We\'re fine. He\'s just getting his boots wet."'],
    },
    son: {
      first: () => [
        '(Stand-in.) "She drove me out here. Said she wanted one more look at me on these. I\'m six foot two. I don\'t fit." He sits on one anyway, knees up by his chin.',
        '(Stand-in.) "I leave on the first. Milwaukee. I want to be somewhere nobody knows whose kid I am. For a while."',
      ],
      again: () => [
        '(Stand-in.) "When I was little I\'d yell higher, higher, and she always did one more push. Always one more. Even when her arms were done."',
        '(Stand-in.) "She keeps saying NTC. NTC\'s good. I looked. I just... if I stay, I\'ll never find out what I\'m like."',
      ],
      spell: () => ['(Stand-in.) "Five more minutes." He doesn\'t look up. "It\'s warm here. Why would anybody go anywhere?"'],
      tellText: 'She says you never once got off by yourself',
      told: () => [
        '(Stand-in.) "Never once?" He looks down at his boots. "Huh."',
        '(Stand-in.) He drags his feet till the swing stops, gets off by himself, and walks over to her.',
      ],
      after: () => ['(Stand-in.) "She gave me her St. Christopher. I haven\'t been to Mass in two years. I\'m keeping it."'],
    },
    dad: {
      first: () => [
        '(Stand-in.) "I\'m watching, bud!" He doesn\'t look up from his phone. To you: "Plant posted the schedule. Mandatory Saturdays through January. ' + (holidays() ? 'That\'s Christmas paid for, so."' : 'That\'s the furnace paid for, so."'),
        '(Stand-in.) "My old man never came to the park. Not once. So I come. That has to count for something."',
      ],
      again: () => ['(Stand-in.) "Twelve-hour shifts, four on, three off. Off days, I\'m here." He scrolls. "I\'m watching. I am."'],
      spell: () => ['(Stand-in.) "I\'m watching," he says, to nobody. The boy has stopped asking.'],
      tellText: "He's been waiting at the top for you to look",
      told: () => [
        '(Stand-in.) "The top?" He looks up for the first time. "How long has he been up there?"',
        '(Stand-in.) He puts the phone in his coat pocket, all the way in, and walks over to the slide.',
      ],
      after: () => ['(Stand-in.) "Go on, we\'re good. He\'s doing it backwards now. I\'m watching."'],
    },
    boy: {
      first: () => ['(Stand-in.) "Dad! Dad, watch! ...Dad!"', '(Stand-in.) "He says he\'s watching." He waits at the top of the ladder, one mitten on the rail, and doesn\'t go down.'],
      again: () => ['(Stand-in.) "I can go down backwards. But only if somebody watches, or it doesn\'t count."'],
      spell: () => ['(Stand-in.) He goes down the slide, climbs up, goes down again. Again. He doesn\'t call for anybody now. He doesn\'t look happy or sad.'],
      tellText: 'He says his dad never came to the park, not once',
      told: () => ['(Stand-in.) "Never?" He thinks about it hard, the way kids do. "Not even once?"', '(Stand-in.) He climbs down the ladder and runs to his dad.'],
      after: () => ['(Stand-in.) "I went down backwards. He saw."'],
    },
    mum: {
      first: () => [
        SNOWY()
          ? '(Stand-in.) Before she lifts the little one into the baby swing, she brushes the snow off every seat on the set with her mitten. Not just hers.'
          : '(Stand-in.) Before she lifts the little one into the baby swing, she wipes every seat on the set dry with her sleeve. Not just hers.',
        '(Stand-in.) "Bismillah," she says under her breath before the first push, the way her own mother did before anything that mattered. Then she counts the pushes out loud with him, in two languages.',
      ],
      again: () => ['(Stand-in.) "Ten minutes, then home, then cocoa. Ten minutes is a whole world when you\'re two. Then it\'s over, and that\'s fine too."'],
      spell: () => ['(Stand-in.) "We could stay," she says, and doesn\'t lift him out. "It\'s so warm by these swings." Then, slowly: "Ten minutes. That was the deal. Ten minutes, and then it\'s over."'],
    },
    gma: {
      first: () => [
        '(Stand-in.) "My daughter works nights at a plant in Wausau, so he\'s mine on weekdays. There\'s a card in the school office with three names on it. That\'s his whole net."',
      ],
      again: () => [
        '(Stand-in.) She is writing her number on a paper napkin for whoever is on the next bench over, and pouring cocoa into the thermos lid for them. "Three\'s thin. I\'m asking around for a fourth."',
      ],
      spell: () => ['(Stand-in.) "School\'s out at three." She looks at the gold light. "Is it three? It feels like it\'s always almost three."'],
    },
    tch: {
      first: () => [
        SNOWY() ? '(Stand-in.) He is sweeping the snow off the slide with a kitchen broom he brought from home.' : '(Stand-in.) He is sweeping bottle caps out of the sand with a kitchen broom he brought from home.',
        '(Stand-in.) "Thirty-one years of fourth grade. Half the parents on this playground, I taught." He watches the young man on the too-small swing for a while, and doesn\'t go over.',
      ],
      again: () => [
        '(Stand-in.) "There\'s an old poet who said the parents are the bow and the children are the arrows. Nobody quotes the part where the bow stays put." He goes back to sweeping.',
        '(Stand-in.) "And a swing\'s a pendulum. Give it a push and count. It always comes to rest. Fourth-grade science."',
      ],
      spell: () => ['(Stand-in.) "Somebody keeps pushing that empty swing." He leans on the broom and watches it. "Nobody\'s pushing it. And a swing nobody pushes comes to rest. Always has."'],
    },
    tpm: {
      first: () => [
        '(Stand-in.) "Thirty-eight seconds on the bars. Last week, thirty-one." She doesn\'t write it down. Her daughter does, in a small notebook.',
        '(Stand-in.) "In our house the children record their own results in the family Index. Not ours. We don\'t want her to inherit what we believe. We want her to test it."',
      ],
      again: () => ['(Stand-in.) "People think we\'re strange because we write things down. Every family is a culture. We just admit we\'re building one."'],
      spell: () => ['(Stand-in.) "That light isn\'t right." She checks the time. "It was this light an hour ago." She writes it down. Her hand is slow.'],
    },
    tpd: {
      first: () => ['(Stand-in.) "Thirty-eight." She writes it down. "Mom says I can\'t copy her numbers. I have to get my own."'],
      again: () => ['(Stand-in.) "Next I\'m testing if cocoa makes you hang on longer. Hypothesis: yes."'],
      spell: () => ['(Stand-in.) She has stopped writing. "I don\'t want to measure anything. I just want to stay."'],
    },
    gd: {
      first: () => [
        '(Stand-in.) "He wanted to come see the swings. ' + (SNOWY() ? 'In the snow. ' : '') + 'So here we are." She keeps one hand under his elbow.',
        '(Stand-in.) "He says he pushed me on those every Sunday after church, all summer. I don\'t remember it at all. He\'s the one who\'s supposed to be forgetting things, and he remembers everything about me."',
      ],
      again: () => [
        '(Stand-in.) "Every Thanksgiving we sing \'who from our mothers\' arms hath blessed us on our way.\' I always thought that meant when you\'re little. It means now too." She tucks his scarf in.',
        '(Stand-in.) "That family with the notebooks writes everything down. Dad thinks it\'s cold. I can\'t remember half my childhood. They\'ll have theirs."',
      ],
      spell: () => ['(Stand-in.) "We should go in. Dad\'s cold." She doesn\'t move. "In a minute. Five more minutes."'],
    },
    gp: {
      first: () => [
        '(Stand-in.) "Pushed her on those every Sunday after church. Different swings. Same lake. She wouldn\'t get off. Had to carry her to the car."',
        '(Stand-in.) "She thinks I don\'t know she comes for me. Let her think it."',
      ],
      again: () => ['(Stand-in.) "That family with the notebooks writes it all down. Writing it down isn\'t the same as being there." A pause. "Though I wish I\'d written down a few things."'],
      spell: () => ['(Stand-in.) "I could sit right here till spring," he says. He has never once in his life said that.'],
    },
  };

  // ------------------------------------------------------------------ talking
  function face(id) {
    const L = LIVE[id];
    const dx = G.x - L.x,
      dy = G.y - L.y;
    if (id !== 'boy') L.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
  }
  function talk(id) {
    const s = S(),
      L = LINES[id],
      pr = pairOf(id),
      nm = P[id].name;
    face(id);
    const lines = x => x.map(l => [nm, l]);
    if (pr && s.done[pr]) return say(lines(L.after()));
    if (LIVE[id].route) return say2(['(Stand-in.) ' + (P[id].pr === 'he' ? 'He' : 'She') + '\'s on the way over.']);
    if (held(id) && L.spell) {
      // the held still know what they know: the teacher and the young mother teach the answer even under the spell
      if (id === 'tch') s.k.walker = 1;
      if (id === 'mum') s.k.mum = 1;
      save();
      return say(lines(L.spell()));
    }
    const first = !s.met[id];
    s.met[id] = 1;
    s.talks[id] = (s.talks[id] | 0) + 1;
    if (id === 'tch' && !first) s.k.walker = 1;
    if (id === 'mum' && !first) s.k.mum = 1;
    save();
    const o = pr && other(id);
    say(lines(first ? L.first() : L.again()), () => {
      if (!pr || !o || !s.met[o] || s.done[pr] || s.told[pr] || spell()) return;
      ask(nm + '.', [
        { t: 'Let them be', f: () => (DLG = null) },
        { t: 'Tell: "' + LINES[id].tellText + '"', f: () => tell(id) },
      ]);
    });
  }
  function tell(id) {
    const s = S(),
      pr = pairOf(id);
    s.told[pr] = id;
    save();
    say(LINES[id].told().map(l => [P[id].name, l]), () => startWalk(id));
  }
  // where the one told walks to (beside the other one)
  const MEET = { mom: [942, 902], son: [943, 902], dad: [947, 902], boy: [947, 904] };
  function blockedFor(self, x, y) {
    if (solidM(x, y) || inC(DOORC, x, y) || inC(PUSHB, x, y) || inC(PUSHC, x, y)) return true;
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
        if (prev.has(k) || a < 930 || a > 962 || b < 895 || b > 914 || blockedFor(self, a, b)) continue;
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
  let pendingClose = null;
  function startWalk(id) {
    const L = LIVE[id],
      R = route(id, [L.x, L.y], MEET[id], G ? [G.x, G.y] : null) || route(id, [L.x, L.y], MEET[id]);
    if (!R) {
      L.x = MEET[id][0];
      L.y = MEET[id][1];
      return arrive(id);
    }
    L.route = R;
    L.i = 0;
  }
  function arrive(id) {
    const L = LIVE[id],
      o = other(id);
    L.route = null;
    LIVE[o].dir = LIVE[o].x > L.x ? 'left' : LIVE[o].x < L.x ? 'right' : LIVE[o].y > L.y ? 'up' : 'down';
    L.dir = L.x > LIVE[o].x ? 'left' : L.x < LIVE[o].x ? 'right' : L.y > LIVE[o].y ? 'up' : 'down';
    pendingClose = pairOf(id);
  }
  const CLOSE = {
    // the one who walked decides how the meeting goes
    mom: () => [
      [P.son.name, '(Stand-in.) "Mom. You came over."'],
      [P.mom.name, '(Stand-in.) "Sit." He sits, knees to his chin. She takes both chains, pulls him back as far as her arms go, and lets go. One push. Then she steps back and puts her hands in her pockets.'],
      [P.mom.name, '(Stand-in.) "That\'s the last one. Go on. Call me Sundays. Not because I\'ll be sad. Because I\'ll want to know."'],
      ['', '(Stand-in.) He swings till it\'s done, and gets off by himself.'],
    ],
    son: () => [
      [P.son.name, '(Stand-in.) "I got off by myself."'],
      [P.mom.name, '(Stand-in.) "You did." She takes a little medal on a chain out of her coat pocket. "St. Christopher. For the road. Your grandma gave it to me when I went away to school for a semester."'],
      [P.son.name, '(Stand-in.) "You never told me you went away to school."'],
      [P.mom.name, '(Stand-in.) "You never asked. Go on. Call me Sundays. Not because I\'ll be sad. Because I\'ll want to know."'],
    ],
    dad: () => [
      [P.dad.name, '(Stand-in.) "Hey. I said I was watching. I wasn\'t. That\'s on me."'],
      [P.boy.name, '(Stand-in.) "Watch now?"'],
      [P.dad.name, '(Stand-in.) "Watching now."'],
      ['', '(Stand-in.) The boy goes down backwards, yelling the whole way, and lands in the ' + snowWord() + '. The man laughs out loud, and doesn\'t take the phone back out.'],
    ],
    boy: () => [
      [P.boy.name, '(Stand-in.) "Grandpa never came to the park? Not once?"'],
      [P.dad.name, '(Stand-in.) "Not once."'],
      [P.boy.name, '(Stand-in.) He leans on his dad\'s arm. "You come."'],
      ['', '(Stand-in.) The man looks at the phone in his hand for a second, and puts it in his pocket. "Show me backwards."'],
    ],
  };
  function playClose(pr) {
    const s = S(),
      id = s.told[pr];
    s.done[pr] = 1;
    save();
    say(CLOSE[id]());
  }

  // ------------------------------------------------------------------ later, elsewhere: one of them remembers, then goes home
  // (after the pair has met and you've left the park; once each; then they go home for good)
  const LATER = {
    F: {
      at: [LIB, [LIB[0], LIB[1] + 1]],
      who: ['dad', 'boy'],
      when: () => h() >= 9 && h() < 20,
      lines: () => [
        ['The man from the park', '(Stand-in.) "Hey. You\'re the one from the swings." He has a stack of library books under one arm. "Got him his own card. He picked three about trains, so now I\'m reading about trains."'],
        ['The boy from the park', '(Stand-in.) "He reads the train ones out loud. He does the voices wrong."'],
        ['', '(Stand-in.) They go off down Clermont toward home, the boy holding the top book on the stack so it doesn\'t slide.'],
      ],
    },
    M: {
      at: [POS],
      who: ['mom'],
      when: () => h() >= 9 && h() < 17,
      lines: () => [
        ['The woman from the park', '(Stand-in.) She is walking home the long way, coat open, nothing in her hands. "You\'re the one who told him. At the swings."'],
        ['The woman from the park', '(Stand-in.) "He called me from the end of our street last night to say he\'d call on Sunday. He was only at the end of the street." She almost laughs.'],
        ['', '(Stand-in.) She buttons her coat and walks on, toward home.'],
      ],
    },
  };
  const laterHere = pr => {
    const s = S();
    return !!(s.gone[pr] && (s.later[pr] | 0) < 2 && LATER[pr].when());
  };
  function laterAt(x, y) {
    for (const pr of Object.keys(LATER)) if (laterHere(pr) && LATER[pr].at.some(c => c[0] === x && c[1] === y)) return pr;
    return null;
  }
  function talkLater(pr) {
    const s = S();
    if (s.later[pr]) return say2(['(Stand-in.) ' + (pr === 'F' ? 'They\'re on their way home.' : 'She\'s on her way home.')]);
    s.later[pr] = 1;
    save();
    say(LATER[pr].lines());
  }

  // ------------------------------------------------------------------ the swing that pushes itself (the door)
  const READS = [
    '(Stand-in.) "...and nobody will call you in, and nobody will be disappointed in you, and the light will stay just like this, the gold kind, right before supper."',
    '(Stand-in.) "...and you won\'t have to grow, because growing is leaving, and leaving makes people sad, and you don\'t want to make anybody sad."',
    '(Stand-in.) "...stay. I\'d be so sad if you went. Stay."',
  ];
  const T0 = { solvedAt: -1e9, push: {} }; // animation times (frames), not saved
  function syncDoor() {
    D.door.fed = fed();
    D.door.solved = solved();
    D.door.lesser = !!S().lesser && !solved();
  }
  const knowsReal = () => {
    const k = S().k;
    return !!(k.push || k.walker || k.mum);
  };
  function costLine() {
    const n = fed();
    if (n === 1)
      return '(Stand-in.) The light over this corner of the playground goes gold, the gold of five o\'clock in summer, and stays there. ' + (here('son') && !S().done.M ? 'Beside it, the young man sits back down on the other seat, and it starts to go with him on it. "Five more minutes."' : 'Nothing else moves.');
    if (n === 2) return '(Stand-in.) The gold spreads. A second empty swing starts to go, in time with the first.' + (here('boy') && !S().done.F ? ' On the slide, the boy stops calling for anybody.' : '');
    return '(Stand-in.) Every swing in the park is going now, by itself, in time. Down by the shore, a porch light that isn\'t a porch light comes on, and stays on.';
  }
  function feed() {
    const s = S();
    if (s.fed < 3) s.fed++;
    s.lesser = 0;
    save();
    syncDoor();
  }
  function doorLook() {
    const s = S();
    for (const hk of D.door.hooks) {
      try {
        const r = hk(s, 'look');
        if (r && r.length) return say2(r);
      } catch (e) {}
    }
    if (solved())
      return say2(['(Stand-in.) An empty swing, hanging still, turning a little on its chains. A blank lunch-bag note is tied to one chain, damp at the corners. Somebody will throw it out.']);
    const n = fed();
    const head = s.lesser
      ? ['(Stand-in.) The empty swing goes low and slow now, but it still doesn\'t stop. One line is left on the note: "Five more minutes."']
      : [
          '(Stand-in.) One swing on this set is going, high and steady, with nobody on it and nobody pushing. It doesn\'t slow down. Tied to the chain, a note in round, warm handwriting, like a note in a lunch bag:',
          '"Stay out as long as you like. Supper will keep. It\'s always five more minutes here. You never have to come in."',
        ].concat(n ? ['(Stand-in.) The gold light lies over ' + ['', 'this corner of the playground', 'half the playground', 'the whole playground'][n] + ' now.'] : []);
    say2(head, () => {
      const opts = [{ t: 'Leave it', f: () => (DLG = null) }]; // first, so mashing A never feeds it
      opts.push({ t: 'Read the note to the end', f: readIt });
      opts.push({ t: 'Sit on the swing', f: sitIt });
      if (!s.lesser) opts.push({ t: 'Like an old poem', f: lesser });
      if (knowsReal()) opts.push({ t: 'It will come to rest', f: truth });
      else opts.push({ t: 'Something about it is wrong', f: dunno });
      ask('Five more minutes.', opts);
    });
  }
  function readIt() {
    const n = fed();
    if (n >= 3) return say2([READS[2], '(Stand-in.) It has nothing left to say. It waits for you to sit down.']);
    feed();
    say2([READS[n], costLine()]);
  }
  function sitIt() {
    if (fed() >= 3) return say2(['(Stand-in.) You sit. It pushes you, exactly right. Nobody calls. Nothing happens. Nothing will.']);
    feed();
    say2(['(Stand-in.) You sit. It pushes you, not too high, exactly the way you like. It is the best swing you have ever been on. You could stay all day.', costLine()]);
  }
  // a lesser fiction: Robert Louis Stevenson, "The Swing", A Child's Garden of Verses (1885), public domain
  function lesser() {
    const s = S();
    s.fed = 0;
    s.lesser = 1;
    save();
    syncDoor();
    const who = here('tch') ? 'tch' : here('gp') ? 'gp' : null;
    say2([
      '(Stand-in.) You think of an old poem: "How do you like to go up in a swing, / Up in the air so blue?" A child\'s poem, and a finished one. The child goes up, and comes down, and the poem ends.',
      '(Stand-in.) The gold light goes thin. The empty swing goes lower and slower. But it doesn\'t stop, and one line stays on the note: "Five more minutes."',
      who
        ? [P[who].name, '(Stand-in.) "Good poem. Same fellow wrote one about having to go to bed while it\'s still light out. He knew you get called in."']
        : '(Stand-in.) A good poem. The same poet wrote one about being sent to bed while it was still light out.',
    ]);
  }
  function dunno() {
    say2([
      '(Stand-in.) You can\'t say what yet. It reads like something you always wanted somebody to say.',
      '(Stand-in.) Push one of the other swings yourself and watch what it does. Or ask somebody who has been out here every day for years. Or listen to a mother who has to get home.',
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
    T0.solvedAt = frame;
    const who = (here('son') && !s.done.M && 'son') || (here('mum') && 'mum') || null;
    say2(
      [
        '(Stand-in.) You think of the swing you pushed, or the one somebody told you about: out and back, a little lower each time.',
        was
          ? '(Stand-in.) The gold light goes out like a cloud passing. The empty swing goes lower, and lower, and hangs still. The note on its chain is a blank lunch-bag note, damp at the corners.'
          : '(Stand-in.) The empty swing goes lower, and lower, and hangs still. The note on its chain is a blank lunch-bag note, damp at the corners.',
      ].concat(
        who === 'son'
          ? [[P.son.name, '(Stand-in.) "Five more minutes." He laughs at himself and drags his boots in the ' + snowWord() + ' till his swing stops. "No. That\'s enough."']]
          : who === 'mum'
            ? [[P.mum.name, '(Stand-in.) "Ten minutes. Home. Cocoa." She lifts the little one out, and he doesn\'t even fuss.']]
            : ['(Stand-in.) Somewhere across the lake a door opens and a voice calls a name for supper. Somebody goes in.']
      ).concat(
        // one wordless act at the end
        here('gma')
          ? ['(Stand-in.) The grandmother screws the lid back on her thermos and looks at her watch. Almost three.']
          : here('tch')
            ? ['(Stand-in.) The man with the broom goes back to sweeping the slide.']
            : []
      )
    );
  }
  // a real swing: push it and watch it come to rest (any hour, any season; this is how you know)
  function pushLook(set) {
    const s = S();
    s.k.push = 1;
    save();
    T0.push[set === SB ? 'B' : 'C'] = frame;
    say2([
      spell() && fed() >= 2
        ? '(Stand-in.) This one is going by itself. You take hold of a chain and hold on. It pulls a little, then it\'s only a swing, and when you let go it goes out and back, lower each time.'
        : '(Stand-in.) You give the empty swing a push. It goes out and back, out and back, a little lower each time.',
      '(Stand-in.) In a while it hangs still, turning a little on its chains.',
    ]);
  }

  // ================================================================== 3. THE PLACES RIDE: at the playground, facing the swings
  extend('rideTo', function (next, p) {
    const r = next(p);
    try {
      if (p && p.name === 'Lake Park' && typeof G !== 'undefined' && G && !solidM(LAND[0], LAND[1])) {
        G.x = LAND[0];
        G.y = LAND[1];
        G.dir = 'up';
        if (DLG) DLG.lines.push(['', '(Stand-in.) You come to the playground by the shelter, a stone\'s throw from the lake.']);
      }
    } catch (e) {
      D.err = String(e && e.stack ? e.stack : e);
    }
    return r;
  });

  // ================================================================== 4. STEPPING PEOPLE
  let tick = 0;
  let resumed = null;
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
      if (t && s.done[pr]) {
        LIVE[t].x = MEET[t][0];
        LIVE[t].y = MEET[t][1];
      }
    }
  }
  function stepPeople() {
    tick++;
    resume();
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
    if (pendingClose && !DLG && mode === 'walk' && G && Math.abs(G.x - PARK[0]) < 16 && Math.abs(G.y - PARK[1]) < 14) {
      const pr = pendingClose;
      pendingClose = null;
      playClose(pr);
    }
    const s = S();
    let ch = 0;
    // a pair that has met goes home once you've walked away from the park
    if (G && !(Math.abs(G.x - PARK[0]) < 30 && Math.abs(G.y - PARK[1]) < 30))
      for (const pr of Object.keys(PAIRS))
        if (s.done[pr] && !s.gone[pr]) {
          s.gone[pr] = 1;
          ch = 1;
        }
    // once they've remembered you, they go home for good when you walk on
    for (const pr of Object.keys(LATER))
      if (s.later[pr] === 1 && G && Math.hypot(G.x - LATER[pr].at[0][0], G.y - LATER[pr].at[0][1]) > 12) {
        s.later[pr] = 2;
        ch = 1;
      }
    if (ch) save();
  }
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    if (!DLG && typeof G !== 'undefined' && G && !G.inside)
      try {
        stepPeople();
      } catch (e) {
        D.err = String(e && e.stack ? e.stack : e);
      }
    return r;
  });

  // ================================================================== 5. DRAWING (world px; whole pixels, flat fills)
  const pick = (id, v) => {
    const d = typeof TFS !== 'undefined' && TFS.find(q => q.id === id);
    return d ? { d, v } : null;
  };
  const groundMark = (x, y) => {
    // the townsfolk's own ground mark (folksheets.js), so they match everyone else in town
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 8, 2.5, 0, 0, 6.29);
    ctx.fill();
  };
  const m = v => Math.round(v * PM);
  // a 1 px stepped line (no anti-aliasing): a chain
  function pline(x0, y0, x1, y1, c) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) F(c, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), 1, 1);
  }
  // how far each seat swings: the game's own little sway, a pushed swing coming to rest, or a swing nobody pushes
  function seatSway(p, e) {
    const base = Math.sin(frame / 22 + p.x) * 2; // the game's own (sports.js)
    const self = a => ({ sw: a * Math.sin(frame / 16), self: 1 });
    if (p === SA && e === -1) {
      if (solved()) {
        const t = frame - T0.solvedAt;
        return t < 700 ? { sw: 12 * Math.exp(-t / 120) * Math.sin(frame / 16) } : { sw: 0 };
      }
      return self(S().lesser ? 5 : 12);
    }
    const key = p === SB ? 'B' : p === SC ? 'C' : null;
    if (key && T0.push[key] != null && e === -1) {
      const t = frame - T0.push[key];
      if (t < 1800) return { sw: 11 * Math.exp(-t / 300) * Math.sin(frame / 16) };
    }
    if (spell() && key) {
      if (p === SB && e === -1 && fed() >= 2) return self(12);
      if (fed() >= 3 && !(p === SB && e === 1 && here('mum'))) return self(12);
    }
    if (p === SA && e === 1 && spell() && fed() >= 1) return self(12);
    return { sw: base };
  }
  // the game's own A-frame swing set (sports.js), redrawn so each seat can swing on its own; chains follow the seat
  function drawSwings(p) {
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    F('rgba(0,0,0,.22)', x - m(2.4), y - 2, m(4.8), 5); // the game's own ground shadow convention
    // the A-frame legs as stepped whole-pixel lines: 1 px #1a1410 ink either side of a 1 px blue tube (no canvas strokes)
    const top0 = y - m(2.6);
    for (const e of [-1, 1])
      for (const s2 of [-1, 1]) {
        const x0 = x + e * m(3) + s2 * m(0.6),
          x1 = x + e * m(3),
          n = y - top0;
        for (let i = 0; i <= n; i++) {
          const px = Math.round(x1 + ((x0 - x1) * i) / n);
          F(K, px - 1, top0 + i, 3, 1);
        }
        for (let i = 1; i < n; i++) F('#3a6ab0', Math.round(x1 + ((x0 - x1) * i) / n), top0 + i, 1, 1);
      }
    // the top bar
    F(K, x - m(3) - 1, top0 - 2, m(6) + 3, 4);
    F('#3a6ab0', x - m(3), top0 - 1, m(6) + 1, 2);
    F('#4a7ac0', x - m(3), top0 - 1, m(6) + 1, 1);
    for (const e of [-1, 1]) {
      const cx = x + e * m(1.2),
        q = seatSway(p, e),
        sw = Math.round(q.sw),
        lift = Math.round(Math.abs(q.sw) / 3),
        top = y - m(2.6),
        sy = y - m(0.7) - lift;
      pline(cx - 3, top, cx - 3 + sw, sy, '#8a8e94');
      pline(cx + 2, top, cx + 2 + sw, sy, '#8a8e94');
      F(K, cx - 4 + sw, sy - 1, 8, 3);
      F(q.self && spell() ? '#5a3a6a' : '#202024', cx - 3 + sw, sy, 6, 1);
      if (p === SB && e === 1 && here('mum')) drawBaby(cx + sw, sy);
      if (p === SA && e === -1 && !solved()) drawNote(cx - 3 + Math.round(sw * 0.55), top + Math.round((sy - top) * 0.55));
    }
  }
  // the little one in the baby swing: a bundled snowsuit (summer: a sun hat), 1 px ink, three tones
  function drawBaby(x, y) {
    const w = WINTER();
    F(K, x - 4, y - 9, 8, 10);
    F(w ? '#c05a8a' : '#e0c060', x - 3, y - 8, 6, 8);
    F(w ? '#d87aa4' : '#f0d880', x - 3, y - 8, 2, 8);
    F(w ? '#9a4470' : '#c0a040', x + 2, y - 8, 1, 8);
    F('#e8b890', x - 2, y - 6, 4, 2);
    F(K, x - 1, y - 6, 1, 1);
    F(K, x + 1, y - 6, 1, 1);
  }
  // the note on the chain: too white, with the drift's violet lines; no letters
  function drawNote(x, y) {
    F(K, x - 4, y - 2, 8, 7);
    F('#ffffff', x - 3, y - 1, 6, 5);
    F('#3a2a5a', x - 2, y, 4, 1);
    F('#3a2a5a', x - 2, y + 2, 3, 1);
    for (const fn of D.door.drawHooks)
      try {
        fn(x - 3, y - 1);
      } catch (e) {}
  }
  // the gold that doesn't move: one flat tone of five o'clock light over a play area (prerendered once)
  const GOLD = {};
  function goldCanvas(w, h) {
    const k = w + 'x' + h;
    if (GOLD[k]) return GOLD[k];
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.fillStyle = '#e8bc68'; // one flat tone: the sand at five o'clock in summer
    g.fillRect(0, 0, w, h);
    return (GOLD[k] = c);
  }
  // the play areas (from the game's own playgrounds.js, in metres: x0, y0, x1, y1)
  const AREAS = [
    [3757, 3598, 3768, 3608], // the door's set
    [3780, 3598, 3810, 3612], // the north-east area
    [3757, 3614, 3770, 3634],
    [3801, 3626, 3811, 3634],
  ];
  function drawGold() {
    const n = fed(),
      les = S().lesser && !solved();
    if (!(n || les) || solved()) return;
    const k = les ? 1 : n === 1 ? 1 : n === 2 ? 2 : 4;
    for (let i = 0; i < k; i++) {
      const [a, b, c, d] = AREAS[i],
        X = Math.round((a / 4) * T),
        Y = Math.round((b / 4) * T),
        W = Math.round(((c - a) / 4) * T),
        H = Math.round(((d - b) / 4) * T);
      if (les) {
        // only a thin band is left: the edge of the light
        ctx.drawImage(goldCanvas(W, 6), X, Y);
        continue;
      }
      ctx.drawImage(goldCanvas(W, H), X, Y);
    }
    if (n >= 3 && !les) {
      // down by the shore, a porch light that isn't a porch light (flat, stepped, no alpha)
      const cx = Math.round(946 * T),
        cy = Math.round(913.6 * T);
      F(K, cx - 4, cy - 14, 8, 14);
      F('#5a3a22', cx - 1, cy - 10, 2, 10);
      F('#f0e0a0', cx - 3, cy - 13, 6, 4);
      F('#fff8d8', cx - 1, cy - 12, 2, 2);
    }
  }
  // the father's coat: the sheet's strong reds turned to hunter's blaze orange, in code (the image file is untouched)
  const TINT = new Map();
  function tinted(pk) {
    if (!pk || !pk.d || !pk.d.im) return pk;
    const key = pk.d.id + ':' + pk.v;
    if (TINT.has(key)) return TINT.get(key);
    const src = tfsVariant(pk.d, pk.v),
      c = document.createElement('canvas');
    c.width = src.width;
    c.height = src.height;
    const g = c.getContext('2d');
    g.drawImage(src, 0, 0);
    const Dd = g.getImageData(0, 0, c.width, c.height),
      q = Dd.data;
    for (let i = 0; i < q.length; i += 4) {
      if (!q[i + 3]) continue;
      const r = q[i] / 255,
        gg = q[i + 1] / 255,
        b = q[i + 2] / 255,
        mx = Math.max(r, gg, b),
        mn = Math.min(r, gg, b),
        dd = mx - mn,
        l = (mx + mn) / 2;
      if (dd < 0.2 || mx !== r || l < 0.1) continue;
      const sat = dd / (1 - Math.abs(2 * l - 1));
      const hh = (((gg - b) / dd) % 6) / 6;
      if (sat < 0.45 || hh > 0.035 || hh < -0.06) continue; // only strong reds (the coat); skin and hair stay
      // blaze orange at the same lightness
      const C = (1 - Math.abs(2 * l - 1)) * 0.95,
        X = C * (1 - Math.abs(((0.075 * 6) % 2) - 1)),
        mm = l - C / 2;
      q[i] = (C + mm) * 255;
      q[i + 1] = (X + mm) * 255;
      q[i + 2] = mm * 255;
    }
    g.putImageData(Dd, 0, 0);
    const out = { d: { id: pk.d.id + '-r13', im: c, cw: pk.d.cw, ch: pk.d.ch, var: {} }, v: 0 };
    TINT.set(key, out);
    return out;
  }
  function drawPerson(id, ox, oy) {
    const L = LIVE[id],
      sh = P[id].sh,
      pk0 = pick(WINTER() ? sh[0] : sh[1], sh[2]),
      pk = id === 'dad' ? tinted(pk0) : pk0;
    const atHome = L.x === P[id].at[0] && L.y === P[id].at[1] && !L.route;
    let x = ox != null ? ox : Math.round((L.x + 0.5) * T),
      y = oy != null ? oy : Math.round((L.y + 1) * T);
    // the boy stands up the climber's ladder, a little off the ground
    if (id === 'boy' && atHome && ox == null) {
      x = Math.round((L.x + 0.5) * T) - 2;
      y = Math.round((L.y + 1) * T) - 10;
    }
    if (!(id === 'boy' && atHome && ox == null)) groundMark(x, y);
    const moving = !!L.route;
    let dir = L.dir;
    // the drift's pull, felt from inside: the held turn toward the empty swing
    if (!moving && held(id) && id !== 'boy') dir = L.x > SA.x ? 'left' : 'right';
    if (pk) tfsDraw(pk, x, y, dir, moving ? (tick >> 3) & 3 : (tick >> 6) % 7 === 0 ? 3 : 0);
    if (moving) return;
    if (id === 'dad' && atHome && !S().done.F && !S().told.F) {
      // the phone in his hands, lit
      F(K, x - 2, y - 21, 5, 6);
      F('#8ad0f0', x - 1, y - 20, 3, 4);
    }
    if (id === 'tch') {
      // the kitchen broom, held across
      F(K, x - 8, y - 22, 2, 20);
      F('#7a5434', x - 7, y - 21, 1, 18);
      F(K, x - 11, y - 4, 8, 4);
      F('#c8a040', x - 10, y - 3, 6, 2);
    }
    if (id === 'gp') {
      F(K, x - 8, y - 16, 2, 16); // the cane
      F('#7a5434', x - 7, y - 15, 1, 14);
    }
    if (id === 'tpd') {
      F(K, x + 5, y - 18, 6, 7); // her notebook
      F('#e8e0c8', x + 6, y - 17, 4, 5);
    }
  }
  extend('visibleProps', function (next) {
    const v = next();
    if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return v;
    const cx = camX + SW / T / 2,
      cy = camY + SH / T / 2;
    const add = [];
    if (nearPark(cx, cy)) {
      add.push({ k: 'r13a', gold: 1, x: 939, y: 899.4 }); // ground light: under everything on the play areas
      for (const id of Object.keys(P)) if (here(id)) add.push({ k: 'r13a', who: id, x: LIVE[id].x + 0.5, y: id === 'boy' && LIVE.boy.x === P.boy.at[0] && LIVE.boy.y === P.boy.at[1] && !LIVE.boy.route ? 901.8 : LIVE[id].y + 1 });
    }
    if (nearLib(cx, cy) || nearPO(cx, cy))
      for (const pr of Object.keys(LATER))
        if (laterHere(pr)) LATER[pr].at.forEach((c, i) => add.push({ k: 'r13a', later: pr, i, x: c[0] + 0.5, y: c[1] + 1 }));
    return add.length ? v.concat(add).sort((a, b) => a.y - b.y) : v;
  });
  extend('drawProp', function (next, p) {
    try {
      if (p.k === 'swings' && (p === SA || p === SB || p === SC)) return drawSwings(p);
    } catch (e) {
      D.err = String(e && e.stack ? e.stack : e);
      return next(p);
    }
    if (p.k !== 'r13a') return next(p);
    try {
      if (p.gold) return drawGold();
      if (p.who) return drawPerson(p.who);
      if (p.later) {
        const id = LATER[p.later].who[p.i],
          c = LATER[p.later].at[p.i];
        const keep = LIVE[id].dir;
        LIVE[id].dir = p.later === 'F' ? (p.i ? 'up' : 'down') : 'up';
        drawPerson(id, Math.round((c[0] + 0.5) * T), Math.round((c[1] + 1) * T));
        LIVE[id].dir = keep;
        if (p.later === 'F' && p.i === 0) {
          // the stack of library books under his arm
          const x = Math.round((c[0] + 0.5) * T),
            y = Math.round((c[1] + 1) * T);
          // drawn in front of him at his side, so they show whichever way he faces
          F(K, x + 5, y - 24, 11, 13);
          F('#3a6ab0', x + 6, y - 23, 9, 3);
          F('#b83a2a', x + 6, y - 19, 9, 3);
          F('#4a8a50', x + 6, y - 15, 9, 3);
          F('#e8e0c8', x + 14, y - 23, 1, 11); // the pages' edge
        }
      }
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
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside) {
      try {
        if (nearPark(G.x, G.y)) {
          const id = personAt(x, y);
          if (id) return talk(id);
          if (inC(DOORC, x, y)) return doorLook();
          if (inC(PUSHB, x, y)) return pushLook(SB);
          if (inC(PUSHC, x, y)) return pushLook(SC);
        }
        if (nearLib(G.x, G.y) || nearPO(G.x, G.y)) {
          const pr = laterAt(x, y);
          if (pr) return talkLater(pr);
        }
      } catch (e) {
        D.err = String(e && e.stack ? e.stack : e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside) {
      const [dx, dy] = DIRS[dir],
        tx = G.x + dx,
        ty = G.y + dy;
      if ((nearPark(G.x, G.y) && (personAt(tx, ty) || inC(DOORC, tx, ty) || inC(PUSHB, tx, ty) || inC(PUSHC, tx, ty))) || ((nearLib(G.x, G.y) || nearPO(G.x, G.y)) && laterAt(tx, ty))) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });
  // the town's wandering townsfolk keep clear of the play areas and of the two later spots, so nobody is doubled
  // or walled in (flag only; everyone else in town is untouched)
  if (typeof tfOut === 'function')
    extend('tfOut', function (next, n) {
      if (n && n.x >= 935 && n.x <= 956 && n.y >= 898 && n.y <= 914) return false;
      if (n && ((Math.abs(n.x - LIB[0]) <= 2 && Math.abs(n.y - LIB[1] - 0.5) <= 3) || (Math.abs(n.x - POS[0]) <= 2 && Math.abs(n.y - POS[1]) <= 3))) return false;
      return next(n);
    });

  syncDoor();
  D._dbg = { P, LIVE, SA, SB, SC, DOORC, PUSHB, PUSHC, MEET, LAND, LIB, POS, talk, tell, here, held, playClose, knowsReal, laterHere };
  return D;
})();
