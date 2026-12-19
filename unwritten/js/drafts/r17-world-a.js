'use strict';
// =====================================================================
//  DRAFT r17-world-a (game bots, round 17, World of Antigo). Hidden: loads only with ?draft=r17-world-a.
//  "Turn at the bird" (working title): Water Tower Park and the Waterworks on a December weekday.
//  Code only: no image file is added or changed, and nothing is written to the game's save. The draft's own state lives in
//  localStorage 'unwritten-draft-r17-world-a', tied to the save it was played in (G.started), so a NEW GAME starts it fresh.
//
//  1. THE PLACE. Water Tower Park on Graham Avenue (the game's own cells 830-862, 778-798): the sphere tower with the Robin
//     at (848, 786), the Waterworks (520 1st Ave) behind it, North Elementary (506 Graham Ave) across Graham.
//     Under the flag the PLACES ride lands on the park's Graham Avenue edge facing the tower, with the Robin in view (the
//     public ride lands at the Waterworks door with the tower off screen).
//     The old tower on legs (torn down; Christian, Nov 13) is no longer drawn as standing, under the flag only: the game's
//     data still carries it from the 2017 survey (FURN.WT, kind 'legs'). It comes back only as the drift's drawing.
//  2. STAGE 1, ALIVE (every hour has its people; nobody after half past eight at night):
//     two kids on their way into North at a quarter to eight; a man from the water utility on the walk at the Waterworks
//     door (mornings and early afternoon); an old man in a plaid coat who stands every morning with his back to the new tower,
//     looking across Graham at where the old one stood; a woman pushing a stroller around the park, prayer beads moving;
//     at a quarter past three the old man again, across from North's door, and his granddaughter, who finds her way by the
//     bird; a woman between home-care visits who watches the last light leave the top of the ball (drawn); a high-school
//     runner who tags the steel every lap; after dark, a man and his dog. Saturday: the old man and the girl in the park in
//     the morning, the runner, the utility man's quick check. Sunday: the old man after church.
//     THE EXCHANGE: the girl says her grandpa doesn't like her bird. Ask her first ("Okay if I tell your grandpa?"); tell
//     him she finds her way by it, and he turns around. They go home down Graham together, her pointing.
//  3. THE DOOR FOR THE STORIES SIDE: a picture postcard face down in the snow at the park's edge, at every hour. Turned over,
//     it is the old tower in ink and "It's just like it was. Wish you were here." Reading it costs: the old tower stands
//     again beside the new one, a pen drawing on the air (stage 1), fills in and hatches over the Robin (stage 2), and the
//     park's snow is hatched like an old engraving and nobody moves (stage 3). A lesser fiction (Andersen's "The Old Street
//     Lamp", 1847) settles it at a small cost. The truth is the player's own act: a hand on the real tower's steel, cold all
//     the way through, because it holds water. A drawing doesn't. Hooks: window.DRAFT_R17_WORLD_A.
//  Preview: &hour=9 (0-24, also moves the sun), &day=tue (sun..sat), &drift=1..3 (once per save per page load).
//  ALL TEXT IS A STAND-IN for Christian to rewrite. No real person: everyone here is invented and unnamed; no staff of the
//  utility, the city or the school is portrayed as anyone real, and no business front is drawn on or changed.
// =====================================================================
const DRAFT_R17_WORLD_A = (() => {
  if (typeof extend !== 'function' || typeof PROPS === 'undefined' || typeof solidM !== 'function' || typeof MODES === 'undefined' || !MODES.walk) return null;
  const LK = 'unwritten-draft-r17-world-a';
  const K = '#1a1410'; // ink
  const PAPER = '#efe6d0',
    PAPER2 = '#d8ccb0';
  const D = (window.DRAFT_R17_WORLD_A = { err: '' });
  const note = e => (D.err = String(e && e.stack ? e.stack : e));

  // ------------------------------------------------------------------ state: own key, tied to the save it was played in
  const blank = () => ({ k: {}, met: {}, talks: {}, fed: 0, solved: 0, lesser: 0, told: 0, meet: 0 });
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
  let CLK = null,
    CLK_T = -1e9;
  function clock() {
    const now = performance.now();
    if (CLK && now - CLK_T < 500 && !D._fix) return CLK;
    CLK_T = now;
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
    if (D._fix) [hr, dow, day] = [D._fix[0], D._fix[1], D._fix[2] || day]; // tests only (set from the console); nothing in the game sets it
    return (CLK = { hr, dow, day });
  }
  const h = () => clock().hr;
  const weekday = () => clock().dow >= 1 && clock().dow <= 5;
  // school breaks (unverified dates: winter break about Dec 23 to Jan 1, summer June through August): no school traffic
  const breakDay = () => {
    const mo = +clock().day.slice(5, 7),
      dd = +clock().day.slice(8, 10);
    return (mo === 12 && dd >= 23) || (mo === 1 && dd <= 1) || (mo >= 6 && mo <= 8);
  };
  const schoolDay = () => weekday() && !breakDay();
  // the old man and his granddaughter: at pickup on school days (and a walk round the park before supper); on any other
  // day, together in the park late morning and again through the afternoon
  const pickup = () => schoolDay() && between(14.25, 15.6);
  const together = () => (schoolDay() ? between(15.2, 15.55) || between(16.25, 17.25) : between(10, 11.5) || between(13.5, 16));
  const saturday = () => clock().dow === 6;
  const sunday = () => clock().dow === 0;
  const between = (a, b) => h() >= a && h() < b;
  const WINTER = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : true);
  const snowing = () => (typeof wxSnowing === 'function' ? wxSnowing() > 0 : false);
  const elev = () => (typeof SKY !== 'undefined' && isFinite(SKY.elev) ? SKY.elev : between(7.6, 16.2) ? 15 : -10);
  const daylight = () => elev() > 0;
  const fr = () => (typeof frame !== 'undefined' ? frame : 0);

  // ================================================================== 1. GEOMETRY (walking cells, from the game's own data)
  const TOWER = { x: 848, y: 786 }; // the Robin's tower (FURN.WT), base of the pedestal
  const LAND = [851, 779]; // the PLACES landing: the park's Graham Avenue edge, facing the tower and the Robin
  const CARD = [850, 781]; // the postcard in the snow
  const GHOST = { x: 852.8, y: 785.5 }; // where the drawing stands (between the Robin's tower and the Waterworks)
  const SCHOOL = [863, 775]; // North Elementary's door on Graham (the game's own door cell)
  const PARK = { x0: 830, x1: 853, y0: 779, y1: 799 };
  const near = (x, y) => x >= 822 && x <= 880 && y >= 766 && y <= 806;
  const isFoot = (x, y) => Math.abs(x - TOWER.x) <= 1 && y >= TOWER.y - 1 && y <= TOWER.y + 1;

  // the old tower on legs is gone (Christian, Nov 13): under the flag it is no longer drawn standing, or on the town map
  try {
    for (let i = PROPS.length - 1; i >= 0; i--) if (PROPS[i].k === 'tower' && PROPS[i].kind === 'legs') PROPS.splice(i, 1);
  } catch (e) {
    note(e);
  }

  // ================================================================== 2. PEOPLE (all invented; every line a STAND-IN)
  // sh: [winter sheet, other seasons sheet, variant] (the game's own townsfolk sheets). tag: a tradition; the drift never
  // speaks through anyone tagged (their held lines are narration). free: the simply good, never held by the drift.
  const P = {
    k1: { name: 'A boy with a big backpack', sh: ['winter_c', 'child_b', 2], kid: 1 },
    k2: { name: 'A boy in a green hat', sh: ['winter_c', 'child_b', 3], kid: 1 },
    op: { name: 'A man in a utility coat', sh: ['winter_m', 'worker', 2], free: 1 },
    gp: { name: 'A man in a plaid coat', sh: ['winter_em', 'elder_m', 0], red: 1, tag: 'Lutheran' },
    sm: { name: 'A woman with a stroller', sh: ['winter_w', 'townwoman', 3], tag: 'Muslim', free: 1 },
    gd: { name: 'A girl in a purple hat', sh: ['winter_c', 'child_b', 1], kid: 1 },
    sw: { name: 'A woman in scrubs under her coat', sh: ['winter_w', 'townwoman', 1], tag: 'Catholic', free: 1 },
    rn: { name: 'A high-school runner', sh: ['runner_cool', 'runner', 1] },
    dw: { name: 'A man walking a dog', sh: ['winter_m', 'townsman', 0] },
  };
  // when each is out (weekday times are December's; the sunset watcher follows the real sun, so she moves with the season)
  const W = {
    k1: () => schoolDay() && between(7.7, 8.1),
    k2: () => schoolDay() && between(7.7, 8.1),
    op: () => (weekday() && (between(7, 8.6) || between(12, 14.25))) || (saturday() && between(8.5, 9.1)),
    gp: () => together() || (weekday() && between(8.75, 10.3)) || pickup() || (sunday() && between(11.8, 12.7)),
    sm: () => weekday() && between(10.25, 12),
    gd: () => together(),
    sw: () => weekday() && h() > 12 && elev() > -2.5 && elev() < 6,
    rn: () => (weekday() && between(16.5, 18.25)) || (saturday() && between(9.5, 10.25)),
    dw: () => between(18.25, 20.5),
  };
  const here = id => {
    try {
      return !!W[id]();
    } catch (e) {
      return false;
    }
  };
  const SPEED = { k1: 0.05, k2: 0.05, op: 0.03, gp: 0.025, sm: 0.028, gd: 0.04, sw: 0.035, rn: 0.075, dw: 0.035 };

  // routes: [x, y] to walk to (one axis at a time); {look, stay, until} stand facing a way; {gone} out of sight
  const FOREVER = 1e9;
  const gpMorningLook = () => (S().told ? 'left' : 'up');
  const ROUTES = {
    k1: () => [[834, 780], [862, 780], [862, 777], [863, 777], [863, 775], { gone: FOREVER }],
    k2: () => [[834, 780], { look: 'right', stay: 50 }, [862, 780], [862, 777], [863, 777], [863, 775], { gone: FOREVER }],
    op: () => [[853, 791], [853, 788], { look: 'right', stay: 420 }, [853, 791], [855, 791], { look: 'up', stay: 240 }],
    gp: () => {
      if (pickup()) return [[838, 780], [861, 780], [861, 779], { look: 'up', stay: FOREVER, until: () => girlArrived() }, { pair: 1 }];
      return [[838, 780], [854, 780], [854, 779], { look: 'gp', stay: FOREVER }];
    },
    gd: () => {
      if (!pickup()) return [[849, 780], { look: 'up', stay: 300 }, [853, 780], { look: 'left', stay: 200 }, [853, 779], [849, 779], { look: 'up', stay: 240 }];
      return [[863, 775], [863, 778], [860, 778], [860, 779], { look: 'right', stay: 2400, arrived: 1 }, { pair: 1 }];
    },
    sm: () => [[834, 782], [851, 782], [851, 797], [834, 797]],
    sw: () => [[838, 780], [852, 780], { look: 'up', stay: FOREVER }],
    rn: () => [[849, 786], { look: 'left', stay: 40, tag: 1 }, [849, 797], [833, 797], [833, 781], [849, 781]],
    dw: () => [[836, 782], [849, 782], [849, 787], { look: 'left', stay: 260 }, [836, 787]],
  };
  // start partway along so people are already out when you arrive
  const OFFSET = { k1: 1, k2: 0, op: 1, gp: 3, sm: 1, gd: 0, sw: 2, rn: 2, dw: 1 };
  const LIVE = {};
  function resetLive(id) {
    const r = ROUTES[id]();
    const L = (LIVE[id] = { x: r[0][0], y: r[0][1], dir: 'down', r, i: 0, wait: 0, hidden: 0, pause: 0, moving: false });
    let off = OFFSET[id] | 0;
    if (id === 'gd' && pickup()) off = h() >= 15.25 ? 4 : 0; // she is out the door by twenty past

    for (let k = 0; k < off; k++) jump(L);
    return L;
  }
  function jump(L) {
    L.i = (L.i + 1) % L.r.length;
    // when jumping ahead, stand on the last point walked to
    for (let j = L.i; j >= 0; j--)
      if (Array.isArray(L.r[j])) {
        L.x = L.r[j][0];
        L.y = L.r[j][1];
        break;
      }
    L.wait = 0;
  }
  function advance(L) {
    L.i = (L.i + 1) % L.r.length;
    L.wait = 0;
  }
  const visible = id => here(id) && LIVE[id] && !LIVE[id].hidden && !LIVE[id].away;
  const cellOf = L => [Math.round(L.x), Math.round(L.y)];
  // the old man waits until his granddaughter has crossed and stood with him a while (about forty seconds of play), and
  // never walks off while you are standing there with them
  const girlArrived = () => {
    const g = LIVE.gd;
    if (!g || g.away) return false;
    if (typeof G !== 'undefined' && G && LIVE.gp && Math.hypot(G.x - LIVE.gp.x, G.y - LIVE.gp.y) < 3.5) return false;
    const st = g.r[g.i];
    return !!g.pair || !!(st && st.pair) || !!(st && st.arrived && g.wait > 900);
  };

  // ------------------------------------------------------------------ the drift (0 = none, up to 3)
  const fed = () => Math.min(3, S().fed | 0);
  const solved = () => !!S().solved;
  const spell = () => fed() > 0 && !solved();
  const held = id => spell() && visible(id) && !P[id].free;

  // ================================================================== 3. WHAT THEY SAY (STAND-INS)
  const LINES = {
    k1: {
      first: () => ['(Stand-in.) "My brother says the bird lives in the high school and comes out at night." He thinks about it. "That\'s not true. Right?"'],
      again: () => ['(Stand-in.) "In art we drew the tower. Mine has a face. It\'s not supposed to but it does."'],
      spell: () => ['(Stand-in.) He has stopped in the middle of the walk with his mouth open. "Is that the old one? Did it come back?"'],
    },
    k2: {
      first: () => ['(Stand-in.) "We\'re late. We\'re not late. We\'re almost late."'],
      again: () => ['(Stand-in.) "Bye. Bell."'],
      spell: () => ['(Stand-in.) "We\'re gonna be late," he says, and doesn\'t move.'],
    },
    op: {
      first: () => [
        '(Stand-in.) He has had his ear flat against the Waterworks wall, eyes shut. He straightens up. "Pump\'s running. Hear it? Like a cat that won\'t quit. People think the tower\'s a decoration with a bird on it. It\'s the pressure."',
        '(Stand-in.) "Water comes up out of the wells, gets pumped up into the tank, and the weight of it pushes back down on every tap in town. Six in the morning, half the town turns on a shower at once. That\'s the tower."',
      ],
      again: () => [
        '(Stand-in.) "Night, when nobody\'s using it, it fills back up. Day, it comes down. Up and down, all winter. Water that sits still up there is the kind that freezes."',
        '(Stand-in.) "Put your hand on it sometime. Cold all the way through, December to March. That\'s the water in it."',
      ],
      third: () => [
        '(Stand-in.) "The old one? Hundred and fifty thousand gallons. This one\'s two hundred. Nothing wrong with the old one but it was ninety-some years old."',
        '(Stand-in.) "City kept its robin, you know. The one on the south side. And the roof, and some of the legs. Going to make a pavilion out of them someday, with a plaque. Where, nobody\'s said yet."',
      ],
      spell: () => ['(Stand-in.) He glances at the drawing standing beside the tower, then goes back to work. "Water\'s still got to go out," he says, to nobody in particular.'],
    },
    gp: {
      first: () =>
        S().told
          ? [
              '(Stand-in.) He is standing where he always stands, only turned around. He is looking up at the Robin.',
              '(Stand-in.) "She looks for the bird. Seventy-some years I looked for four legs. Same water up there, I suppose."',
            ]
          : pickup()
            ? visible('gd')
              ? ['(Stand-in.) "There she is. Came out of that door pointing at something, same as every day."']
              : ['(Stand-in.) "Waiting on my granddaughter. Quarter after three. I\'m always early. They come out that door like somebody pulled a cork."']
            : [
                '(Stand-in.) He stands at the edge of the park with his back to the Robin\'s tower, looking across Graham at where the old one stood.',
                '(Stand-in.) "Right over there. Four legs and a pointed hat. I could see it from my mother\'s kitchen window when I was smaller than you."',
                '(Stand-in.) "Had a robin on it too, south side, looking at town. They took it down. Put up the ball." He doesn\'t turn around to look at it.',
              ],
      again: () =>
        S().told
          ? ['(Stand-in.) "\'I will lift up mine eyes.\'" He does. "Getting a crick in my neck."']
          : pickup()
            ? ['(Stand-in.) "She\'ll come out pointing at something. She always comes out that door pointing at something."']
            : [
              '(Stand-in.) "You know what it is? I come back into town from anywhere and I look for it. Every time. And it isn\'t there, and for one second I don\'t know where I am. In my own town."',
              '(Stand-in.) "My granddaughter\'s across the street at North. Second grade. I get her at quarter after three. Only thing that gets me out of the house some days. That, and this."',
            ],
      third: () =>
        S().told
          ? ['(Stand-in.) "Ninety-some years, the old one. Older than me, and it went first." He doesn\'t sound sad about it, exactly.']
          : [
              '(Stand-in.) "Ninety-some years that old one stood. A hundred and fifty thousand gallons. Older than me, and it went first."',
              '(Stand-in.) "My mother\'s verse, for when you were lost: \'I will lift up mine eyes unto the hills.\'" A short laugh. "Hills. In Antigo. We had the tower."',
            ],
      spell: () => ['(Stand-in.) He stands with his cap in his hands, looking up at the drawing. He has been standing like that a long time.'],
    },
    sm: {
      first: () => [
        '(Stand-in.) "When she won\'t nap, I walk. Around the park, past the tower, around again. She watches the bird go by up there and her eyes get heavy."',
        '(Stand-in.) "We came in August, for my husband\'s job. My mother calls from Milwaukee and asks where we live. I say, look for the big bird with the A on its shirt. She thinks I\'m joking."',
      ],
      again: () => [
        '(Stand-in.) Prayer beads move through her fingers as she pushes, one bead at a time. "Subhan Allah, thirty-three times. Once around the park is about thirty-three. I didn\'t plan it. The park did."',
        '(Stand-in.) "In August I didn\'t know anybody. Now the man who listens at the Waterworks wall waves. The grandpa nods. It\'s a start."',
      ],
      spell: () => ['(Stand-in.) She pushes right past the drawing without looking up, the beads moving through her fingers, and goes on around the park.'],
    },
    gd: {
      first: () =>
        S().told
          ? ['(Stand-in.) "Grandpa said ROBIN. He said it right!"']
          : [
              '(Stand-in.) She points straight up at the Robin. "That\'s my bird."',
              '(Stand-in.) "If I get lost I look for my bird, and then I know where school is. And then I know where Grandpa is, because he\'s always right there."',
            ],
      again: () =>
        S().told
          ? ['(Stand-in.) "When I\'m in high school I\'m gonna be a Red Robin. You have to be in high school. That\'s the rule."']
          : ['(Stand-in.) "Grandpa doesn\'t like my bird. He liked the old one. It had LEGS." She thinks about it. "I think it walked away."'],
      spell: () => ['(Stand-in.) She is looking up at the lines across the tank. "Where\'s my bird?" she says. "Grandpa, where did my bird go?"'],
    },
    sw: {
      first: () => [
        '(Stand-in.) She has stopped between visits, looking up. "Watch the ball. It\'s the last thing in town the sun lets go of. Everything down here goes blue first, and the top stays pink a while."',
        '(Stand-in.) "When it goes grey, that\'s my day. Not the clock. I\'ve got two more after this."',
      ],
      again: () => ['(Stand-in.) "My mother said a Glory Be when the street lights came on. I say it when the light goes off the ball." She does, under her breath, a mittened hand flat on her coat, and doesn\'t look away from the ball until it has gone grey.'],
      spell: () => ['(Stand-in.) She looks at the drawing once, then back up at the top of the real ball, where the light is, and says her Glory Be the same as any day.'],
    },
    rn: {
      first: () => [
        '(Stand-in.) She is jogging in place, her breath smoking. "Winter miles. Coach says pick something and run to it. I pick the bird."',
        '(Stand-in.) "Every lap I tag it." She slaps the steel at the bottom of the tower. "It\'s always cold. Like, always. Even after I\'ve been running an hour."',
      ],
      again: () => ['(Stand-in.) "When the bus comes back from a meet, everybody on the bus looks for it. Nobody says anything. You just look."'],
      spell: () => ['(Stand-in.) She is jogging in place in front of the drawing. "I can\'t find the bird," she says. "I always tag the bird."'],
    },
    dw: {
      first: () => ['(Stand-in.) "She won\'t go home till she\'s sniffed the tower. Every night. Every dog in town signs in here."'],
      again: () => ['(Stand-in.) "I like it out here at night. You can\'t see the bird, but you know it\'s up there. Like your own house in the dark. You don\'t need the lights on."'],
      spell: () => ['(Stand-in.) "Dog won\'t go near it," he says. He doesn\'t go home either. He just stands there holding the leash.'],
    },
  };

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
    lv.pause = 150;
    const lines = x => x.map(l => [nm, l]);
    if (held(id)) return say(lines(L.spell()));
    face(lv);
    const first = !s.met[id];
    s.met[id] = 1;
    s.talks[id] = (s.talks[id] | 0) + 1;
    save();
    const ls = first ? L.first() : s.talks[id] >= 3 && L.third ? L.third() : L.again();
    say(lines(ls), () => {
      try {
        // the girl's words are hers: ask before you carry them
        if (id === 'gd' && !first && !s.told && !s.k.gok)
          return ask(nm + '.', [
            { t: 'Let it be', f: () => (DLG = null) },
            { t: 'Ask: "Okay if I tell your grandpa what you said?"', f: askGirl },
          ]);
        // the utility man's third talk: the city kept the old tower's robin (a public fact, no one's confidence)
        if (id === 'op' && s.talks.op >= 3) {
          s.k.kept = 1;
          save();
        }
        // the old man, once you know they kept it: a public fact, yours to tell
        if (id === 'gp' && s.k.kept && !s.k.keptTold && !(s.k.gok && !s.told))
          return ask(nm + '.', [
            { t: 'Let him be', f: () => (DLG = null) },
            { t: 'Tell: "The city kept its robin. And the roof."', f: tellKept },
          ]);
        // the old man, once she has said yes
        if (id === 'gp' && s.k.gok && !s.told)
          return ask(nm + '.', [
            { t: 'Let him be', f: () => (DLG = null) },
            { t: 'Tell: "She finds her way by the bird."', f: tellGrandpa },
          ]);
      } catch (e) {
        note(e);
      }
    });
  }
  function tellKept() {
    const s = S();
    s.k.keptTold = 1;
    save();
    say([
      [P.gp.name, '(Stand-in.) "...Kept it?"'],
      ['', '(Stand-in.) He is quiet for a while, looking across Graham.'],
      [P.gp.name, '(Stand-in.) "A pavilion." He nods slowly. "Well. Somebody down there has some sense." He puts his hands in his pockets and stays a while longer, looking across Graham.'],
    ]);
  }
  function askGirl() {
    const s = S();
    s.k.gok = 1;
    save();
    say([
      [P.gd.name, '(Stand-in.) She looks over at her grandpa, then back at you, and thinks about it for a long time for somebody her size.'],
      [P.gd.name, '(Stand-in.) "...Okay. Tell him it\'s a nice bird. Tell him it\'s a ROBIN. He keeps saying \'the ball.\'"'],
    ]);
  }
  function tellGrandpa() {
    const s = S();
    s.told = 1;
    save();
    const gdHere = visible('gd');
    const out = [
      [P.gp.name, '(Stand-in.) "...She does?"'],
      ['', '(Stand-in.) He turns around. For a while he only looks up at it: the Robin on the tank, looking out over town.'],
      [P.gp.name, '(Stand-in.) "When she\'s lost." He clears his throat. "Huh. A robin."'],
    ];
    if (LIVE.gp) LIVE.gp.dir = 'left';
    if (gdHere) {
      say(out, () => playMeet());
    } else {
      s.meet = 1; // they go home together the next time both are out (once)
      save();
      out.push([P.gp.name, '(Stand-in.) "I\'ll have her show me. Quarter after three." He stays turned around.']);
      say(out);
    }
  }
  // the two of them go home down Graham together, her pointing (plays once: when told with her there, or the next time)
  function playMeet() {
    const s = S();
    s.meet = 0;
    s.met.meetDone = 1;
    save();
    say(
      [
        [P.gd.name, '(Stand-in.) "Grandpa! That\'s my bird!"'],
        [P.gp.name, '(Stand-in.) "I know it. Show me the way home from here."'],
        [P.gd.name, '(Stand-in.) "You KNOW the way."'],
        [P.gp.name, '(Stand-in.) "Show me anyway."'],
        ['', '(Stand-in.) She takes his hand. They go off down Graham together, her pointing up, him looking where she points.'],
      ],
      () => {
        for (const id of ['gp', 'gd']) {
          const L = LIVE[id];
          if (!L) continue;
          L.r = [[Math.round(L.x), 780], [834, 780], { gone: FOREVER }];
          L.i = 0;
          L.wait = 0;
          L.pair = 1;
        }
      }
    );
  }

  // ================================================================== 4. THE DOOR: the postcard nobody sent
  const READS = [
    '(Stand-in.) On the front, drawn in ink, the old water tower on its four legs, with its pointed hat. On the back, in handwriting with no stamp and no address: "It\'s just like it was. Wish you were here."',
    '(Stand-in.) More writing has come up under the first, in the same hand: "Nothing has to change. Come and stand where you stood."',
    '(Stand-in.) "It\'s just like it was. It\'s just like it was. It\'s just like it was."',
  ];
  const T0 = { solvedAt: -1e9 }; // animation time (frames), not saved
  const doorH = (D.door = { hooks: [], drawHooks: [], onSolved: [], onFeed: [] });
  const fire = (L, ...a) => {
    for (const fn of L)
      try {
        fn(...a);
      } catch (e) {
        note(e);
      }
  };
  const anyOut = () => Object.keys(P).some(id => visible(id) && !P[id].free);
  function costLine() {
    const n = fed();
    if (n === 1)
      return [
        '(Stand-in.) Beside the Robin\'s tower, between it and the Waterworks, the old tower is standing again: four legs and a pointed hat, drawn in pen on the air. You can see the snow through it.',
        visible('gp') ? '(Stand-in.) The man in the plaid coat has turned to it. He takes his cap off.' : anyOut() ? '(Stand-in.) In the park, people stop where they are and look at it.' : '(Stand-in.) Nobody is out to see it. It stands there anyway.',
      ];
    if (n === 2) return ['(Stand-in.) The pen lines fill in, paper-white, and the drawing shades itself. Over the Robin\'s tank fine lines hatch across and across, until the bird is gone under them.'];
    return ['(Stand-in.) The snow in the park is hatched in ink, every drift and every footprint, like an old engraving on a postcard. Nobody in it moves.'];
  }
  function feed(n) {
    const s = S();
    s.fed = Math.min(3, (s.fed | 0) + (n || 1));
    s.lesser = 0;
    s.solved = 0;
    save();
    fire(doorH.onFeed, s, fed());
  }
  const knowsReal = () => !!S().k.touch; // only your own hand on the real tower opens the truth
  function cardLook() {
    const s = S();
    for (const hk of doorH.hooks) {
      try {
        const r = hk(s, fed());
        if (r && r.length) return say(r.map(l => (typeof l === 'string' ? ['', l] : l)));
      } catch (e) {
        note(e);
      }
    }
    if (solved()) return say([['', '(Stand-in.) A scrap of soft grey paper in the snow, blank on both sides, the way paper goes when it has been out all night.']]);
    const n = fed();
    const head = s.lesser
      ? ['(Stand-in.) The postcard lies face up now. The little drawing of the old tower stands beside the new one, thin as a pencil line, keeping still.']
      : n
        ? ['(Stand-in.) The postcard lies face up in the snow, dry. The ink tower on it is the one standing in the park.']
        : [
            '(Stand-in.) A picture postcard lies face down in the snow at the edge of the walk. It is dry, as if it fell a minute ago. No stamp, no address.',
          ];
    if (n >= 2) head.push('(Stand-in.) ' + (n === 2 ? 'Over the Robin\'s tank, the hatching has covered the bird.' : 'The whole park is an engraving, and nobody in it moves.'));
    say(
      head.map(l => ['', l]),
      () => {
        const opts = [{ t: 'Leave it', f: () => (DLG = null) }]; // first, so mashing A never feeds it
        if (n < 1 && !s.lesser) opts.push({ t: 'Turn it over', f: readIt });
        else opts.push({ t: 'Read it again', f: readIt });
        if (n >= 1 && n < 3 && !s.lesser) opts.push({ t: 'Stand where you stood', f: standIt });
        if (!s.lesser) opts.push({ t: 'Tell it about the old street lamp', f: lesser });
        if (knowsReal()) opts.push({ t: 'It held water. A picture doesn\'t.', f: truth });
        else opts.push({ t: 'Something about it is wrong', f: dunno });
        ask('The postcard.', opts);
      }
    );
  }
  function readIt() {
    const n = fed();
    if (n >= 3) return say([['', READS[2]], ['', '(Stand-in.) It has nothing new to say. It waits.']]);
    feed(1);
    say([['', READS[Math.min(n, 1)]], ...costLine().map(l => ['', l])]);
  }
  function standIt() {
    if (fed() >= 3) return say([['', READS[2]]]);
    feed(1);
    say([
      ['', '(Stand-in.) You go and stand under the drawing, between its legs, where people must have stood to look up at the old one. It is very quiet under there. You could stay.'],
      ...costLine().map(l => ['', l]),
    ]);
  }
  // a lesser fiction: Andersen's "The Old Street Lamp" (1847), paraphrased. It settles the park, and it costs a little: the
  // drawing stays, thin and half as tall, beside the real tower.
  function lesser() {
    const s = S();
    s.fed = 0;
    s.lesser = 1;
    save();
    say([
      ['', '(Stand-in.) You tell it the old one: the street lamp that was taken down after its last night on the corner, and how the old watchman carried it home, and set it on the table, and loved it for every night it had stood out in the weather.'],
      ['', '(Stand-in.) The drawing sits down, sort of. It thins back to pencil lines, half as tall, and keeps still beside the Robin\'s tower, like a lamp somebody kept. In the park, people blink and go on with their day.'],
    ]);
  }
  function dunno() {
    say([
      ['', '(Stand-in.) You can\'t say what yet. It looks exactly the way people say it looked.'],
      ['', '(Stand-in.) The real tower is right there. Go and find out something about it that a picture couldn\'t tell you. The runner who tags it, or the man at the Waterworks door, could tell you how.'],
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
    // the drawing keeps its stage until the line that lets it go is on screen, then falls (drawGhost)
    T0.wait = 1;
    T0.from = from;
    T0.lesser = !from && was ? 1 : 0;
    T0.solvedAt = 1e12;
    const out = [
      ['', '(Stand-in.) You remember the steel under your hand, cold all the way through. Up there in the dark, the town\'s water, pushing down on every tap. The old one did that too, for ninety-some years, and then it was done.'],
      ['', '(Stand-in.) A drawing doesn\'t hold anything.'],
    ];
    if (was) out.push(['', '(Stand-in.) The pen lines come loose from the air and fall, slowly, and by the time they reach the ground they are only ' + (WINTER() ? 'snow.' : 'light.')]);
    if (from >= 2) out.push(['', '(Stand-in.) The hatching slips down off the Robin\'s tank and runs off the bottom of the ball like meltwater. The bird is looking out over town again.']);
    if (from >= 3) out.push(['', '(Stand-in.) The engraving comes apart into what was really there: a sled\'s two runners, a dog\'s zigzag to the tower and back, the stroller\'s tracks going round and round.']);
    // the first two out recognise one real thing each
    const REC = {
      gp: () => [P.gp.name, S().told ? '(Stand-in.) He looks up at the Robin. "There you are." He puts his cap back on.' : '(Stand-in.) He looks across Graham at where it stood, and nods once, the way you nod at a grave. "All right." He puts his cap back on.'],
      gd: () => [P.gd.name, '(Stand-in.) "There\'s my bird!"'],
      rn: () => [P.rn.name, '(Stand-in.) "Tag." She slaps the cold steel and runs.'],
      sw: () => [P.sw.name, '(Stand-in.) "Glory be," she says, looking at the top of the ball, and goes on to her next visit.'],
      dw: () => [P.dw.name, '(Stand-in.) "Come on, girl." The dog sniffs the tower, and they go home.'],
      k1: () => [P.k1.name, '(Stand-in.) "BELL!" Both boys run for the door.'],
      op: () => [P.op.name, '(Stand-in.) "Water\'s still got to go out," he says, and it does.'],
      sm: () => [P.sm.name, '(Stand-in.) The stroller goes by. The baby is asleep.'],
    };
    const rec = Object.keys(REC).filter(id => visible(id)).slice(0, 2).map(id => REC[id]());
    if (rec.length) out.push(...rec);
    else out.push(['', '(Stand-in.) The Robin\'s tower stands where it stands. Somebody will be along.']);
    say(out);
    fire(doorH.onSolved, s, from);
  }

  // ================================================================== 5. THE REAL TOWER: look up, and put your hand on it
  function towerLook(foot) {
    const s = S();
    const day = daylight(),
      dusk = !day && elev() > -6; // between sunset and real dark (civil twilight)
    const lines = [
      day
        ? '(Stand-in.) The Robin\'s tower. From down here the bird is looking out over your head, over the whole town.'
        : dusk
          ? '(Stand-in.) In the last of the light the tower is a grey shape, and the Robin is only a darker patch up on the ball. In a few minutes you won\'t see it at all, and you\'ll still know it\'s there.'
          : '(Stand-in.) At night the tower is a dark round shape against the sky. You can\'t see the Robin, and you know it is there, the way you know your own front door in the dark.',
    ];
    if (s.lesser && !solved()) lines.push('(Stand-in.) Beside it, the thin pencil drawing of the old one keeps still.');
    say(
      lines.map(l => ['', l]),
      () => {
        if (!foot) return;
        ask('The tower.', [
          { t: 'Leave it', f: () => (DLG = null) },
          { t: 'Put your hand on the steel', f: touch },
        ]);
      }
    );
  }
  function touch() {
    const s = S();
    s.k.touch = 1;
    save();
    const cold = WINTER()
      ? '(Stand-in.) You put your hand flat on the steel. It is colder than the air, cold all the way through, the deep kind of cold a full thing has.'
      : '(Stand-in.) You put your palm flat on the steel. Even ' + (daylight() ? 'in the sun' : 'now') + ' it is cool, cool all the way through, the way a full thing is.';
    say([
      ['', cold],
      ['', '(Stand-in.) Somewhere above your head the town\'s water is standing in the dark, holding up every tap in Antigo. It doesn\'t need anybody to remember it. It only needs to be full.'],
    ]);
  }

  // ================================================================== 6. STEPPING PEOPLE
  let resumed = null;
  function playerAt(x, y) {
    return typeof G !== 'undefined' && G && !G.inside && G.x === x && G.y === y;
  }
  function moveToward(id, L, tx, ty) {
    const sp = SPEED[id] || 0.035;
    let nx = L.x,
      ny = L.y;
    if (Math.abs(tx - L.x) > 1e-3) nx = L.x + Math.sign(tx - L.x) * Math.min(sp, Math.abs(tx - L.x));
    else if (Math.abs(ty - L.y) > 1e-3) ny = L.y + Math.sign(ty - L.y) * Math.min(sp, Math.abs(ty - L.y));
    const cx = Math.round(nx + Math.sign(nx - L.x) * 0.45),
      cy = Math.round(ny + Math.sign(ny - L.y) * 0.45);
    if (playerAt(cx, cy) && !(cx === Math.round(L.x) && cy === Math.round(L.y))) {
      // the player is in the way: wait a moment, then step around (a half cell aside, and back)
      L.moving = false;
      L.blocked = (L.blocked | 0) + 1;
      if (L.blocked > 45) {
        if (nx !== L.x) L.y += playerAt(cx, Math.round(L.y) + 1) ? -1 : 1;
        else L.x += playerAt(Math.round(L.x) + 1, cy) ? -1 : 1;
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
      L.dir = Math.round(L.x) < GHOST.x ? 'right' : 'up'; // they face the drawing
      return;
    }
    if (L.pause > 0) {
      if (!DLG) L.pause--;
      L.moving = false;
      return;
    }
    // the girl walking home holds her grandpa's hand
    if (id === 'gd' && L.pair && LIVE.gp && LIVE.gp.pair) {
      const g = LIVE.gp;
      if (g.hidden) {
        L.hidden = 1;
        return;
      }
      L.x = g.x + (g.dir === 'left' ? 0.75 : g.dir === 'right' ? -0.75 : 0.6);
      L.y = g.y;
      L.dir = g.dir;
      L.moving = g.moving;
      return;
    }
    const s = L.r[L.i];
    if (Array.isArray(s)) {
      if (moveToward(id, L, s[0], s[1])) advance(L);
      return;
    }
    L.moving = false;
    if (s.pair) {
      // both are here: they go home down Graham together (the old man first; she takes his hand)
      if (id === 'gp' && !L.pair) {
        if (S().meet && visible('gd') && !DLG) return playMeet();
        L.r = [[Math.round(L.x), 780], [834, 780], { gone: FOREVER }];
        L.i = 0;
        L.pair = 1;
        if (LIVE.gd) LIVE.gd.pair = 1;
      }
      return;
    }
    if (s.look) {
      L.dir = s.look === 'gp' ? gpMorningLook() : s.look;
      L.wait++;
      if (s.until && s.until()) return advance(L);
      if (L.wait >= s.stay) advance(L);
      return;
    }
    if (s.gone != null) {
      L.hidden = 1;
      L.wait++;
      if (L.wait >= s.gone) {
        L.hidden = 0;
        L.i = 0;
        L.x = L.r[0][0];
        L.y = L.r[0][1];
        L.wait = 0;
      }
    }
  }
  function stepPeople() {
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
    for (const id of Object.keys(P))
      try {
        stepOne(id);
      } catch (e) {
        note(e);
      }
    // Saturday, or a later weekday: told earlier, and now both are out: they go home together (once)
    if (S().meet && visible('gp') && visible('gd') && !DLG && typeof G !== 'undefined' && Math.hypot(G.x - LIVE.gp.x, G.y - LIVE.gp.y) < 7) playMeet();
  }
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    if (typeof G !== 'undefined' && G && !G.inside && near(G.x, G.y))
      try {
        stepPeople();
      } catch (e) {
        note(e);
      }
    return r;
  });

  // ================================================================== 7. DRAWING (world px; whole pixels, flat fills, 1 px ink)
  const pick = (id, v) => {
    const d = typeof TFS !== 'undefined' && TFS.find(q => q.id === id);
    return d ? { d, v } : null;
  };
  // the old man's coat, recoloured in code to red buffalo plaid (no image file): the sheet's greens turned to red, lightness
  // kept, so its shading and 1 px ink are the sheet's own. The game's own variants never turn green to red, so he never
  // twins a passer-by.
  const RED = new Map();
  function redPick(pk) {
    if (!pk || !pk.d.im || !pk.d.im.width) return pk;
    if (RED.has(pk.d.id)) return RED.get(pk.d.id);
    const im = pk.d.im,
      c = document.createElement('canvas');
    c.width = im.width;
    c.height = im.height;
    const g = c.getContext('2d');
    g.drawImage(im, 0, 0);
    const Dd = g.getImageData(0, 0, c.width, c.height),
      px = Dd.data;
    for (let i = 0; i < px.length; i += 4) {
      if (!px[i + 3]) continue;
      const r = px[i] / 255,
        gg = px[i + 1] / 255,
        b = px[i + 2] / 255,
        mx = Math.max(r, gg, b),
        mn = Math.min(r, gg, b),
        dd = mx - mn;
      if (dd < 0.06 || mx !== gg) continue; // greens only
      // red takes the green's place, at the same brightness
      px[i] = Math.round(gg * 255);
      px[i + 1] = Math.round(Math.min(r, b) * 255 * 0.8);
      px[i + 2] = Math.round(Math.min(r, b) * 255 * 0.8);
    }
    g.putImageData(Dd, 0, 0);
    const out = { d: Object.assign({}, pk.d, { im: c, var: {} }), v: 0 };
    RED.set(pk.d.id, out);
    return out;
  }
  const groundMark = (x, y, kid) => {
    ctx.fillStyle = 'rgba(0,0,0,.22)'; // the townsfolk's own ground mark (folksheets.js)
    ctx.beginPath();
    ctx.ellipse(x, y - 1, kid ? 6 : 8, 2.5, 0, 0, 6.29);
    ctx.fill();
  };
  // a 1 px ink line on whole pixels (stepped, no smoothing)
  function line(x0, y0, x1, y1, c) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0),
      dy = -Math.abs(y1 - y0),
      sx = x0 < x1 ? 1 : -1,
      sy = y0 < y1 ? 1 : -1;
    let e = dx + dy,
      n = 0;
    for (;;) {
      F(c || K, x0, y0, 1, 1);
      if ((x0 === x1 && y0 === y1) || ++n > 2000) break;
      const e2 = 2 * e;
      if (e2 >= dy) {
        e += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        e += dx;
        y0 += sy;
      }
    }
  }
  function drawPerson(id) {
    const L = LIVE[id],
      sh = P[id].sh,
      pk0 = pick(WINTER() ? sh[0] : sh[1], sh[2]) || pick(sh[1], sh[2]),
      pk = P[id].red ? redPick(pk0) : pk0;
    const x = Math.round((L.x + 0.5) * T),
      y = Math.round((L.y + 1) * T);
    groundMark(x, y, P[id].kid);
    const moving = !!L.moving && !held(id);
    // the stroller goes in front of her, the dog beside him (drawn first when behind)
    if (id === 'sm') drawStroller(x, y, L.dir);
    if (pk) tfsDraw(pk, x, y, L.dir, moving ? (fr() >> 3) & 3 : (fr() >> 6) % 7 === 0 ? 3 : 0);
    if (id === 'op') {
      F(K, x - 9, y - 17, 5, 4);
      F('#c8a040', x - 8, y - 16, 3, 2); // a ring of keys at his belt
    }
    if (id === 'dw') drawDog(x, y, L);
    if (id === 'sm' && !moving) {
      F(K, x + 3, y - 16, 3, 3);
      F('#c8b8f0', x + 4, y - 15, 1, 1); // the beads in her hand
    }
  }
  function drawStroller(x, y, dir) {
    const ox = dir === 'left' ? -14 : dir === 'right' ? 14 : 0,
      oy = dir === 'up' ? -8 : dir === 'down' ? 6 : 0;
    const bx = x + ox - 6,
      by = y + oy - 12;
    F(K, bx, by, 13, 9);
    F('#3a5a7a', bx + 1, by + 1, 11, 7);
    F('#2a4460', bx + 7, by + 1, 5, 7); // shade on the canopy side
    F(K, bx + 1, by + 9, 3, 3);
    F(K, bx + 9, by + 9, 3, 3); // wheels
  }
  function drawDog(x, y, L) {
    const sx = L.dir === 'left' ? -1 : 1,
      bx = x + sx * 12 - 5,
      by = y - 8;
    F(K, bx, by, 11, 6);
    F('#a87a4a', bx + 1, by + 1, 9, 4);
    F('#7a5432', bx + 1, by + 4, 9, 1);
    const hx = sx > 0 ? bx + 9 : bx - 3;
    F(K, hx, by - 3, 5, 5);
    F('#a87a4a', hx + 1, by - 2, 3, 3);
    F(K, bx + 1, by + 6, 1, 2);
    F(K, bx + 8, by + 6, 1, 2); // legs
    line(x + sx * 3, y - 14, hx + 2, by - 1, '#3a3a3a'); // the leash
  }
  // the postcard: a small card lying in the snow (face down: plain; face up: a tiny ink tower)
  function drawCard() {
    if (solved()) {
      const t = fr() - T0.solvedAt;
      if (t > 90) {
        F('#b8b8b0', Math.round(CARD[0] * T) + 12, Math.round(CARD[1] * T) + 6, 6, 3); // a scrap of grey
        return;
      }
    }
    const x = Math.round(CARD[0] * T) + 10,
      y = Math.round(CARD[1] * T) + 3; // high in its cell, so the desktop footer never covers it
    F(K, x, y, 12, 9);
    F(fed() || S().lesser ? PAPER : '#f6f2ea', x + 1, y + 1, 10, 7);
    if (fed() || S().lesser) {
      // the old tower in ink, the size of a thumbnail: tank, hat, legs
      F(K, x + 4, y + 2, 4, 2);
      F(K, x + 5, y + 1, 2, 1);
      F(K, x + 4, y + 4, 1, 3);
      F(K, x + 7, y + 4, 1, 3);
    } else F('#d8d0c0', x + 2, y + 3, 8, 1);
  }
  // the drawing: the old tower on four legs, in ink on the air, about 155 ft (47 m) tall (WJFW), the tank and hat as furniture.js drawTower draws them
  function drawGhost() {
    const s = S(),
      n = fed();
    let sc = 1,
      fill = n >= 2,
      fall = 0;
    if (solved() && T0.wait) {
      // still on screen until the third line of the truth (or the box closes)
      if (!DLG || DLG.i >= 2) {
        T0.wait = 0;
        T0.solvedAt = fr();
      } else if (T0.from || T0.lesser) {
        fill = T0.from >= 2;
        if (T0.lesser) sc = 0.5;
      } else return;
    }
    if (solved() && !T0.wait) {
      const t = fr() - T0.solvedAt;
      if (t > 75) return;
      fall = t / 75;
      if (T0.lesser) sc = 0.5;
    } else if (s.lesser) sc = 0.5;
    else if (!n) return;
    const m = v => Math.round(v * PM * sc);
    const x = Math.round(GHOST.x * T),
      y = Math.round(GHOST.y * T),
      H = m(47),
      tw = m(3.6),
      tb = m(5.4),
      th = m(5.5),
      tt = y - H,
      legTop = tt + th + m(1.0),
      tankTop = tt + m(1.6);
    if (fall) {
      // the pen lines come loose and fall; halfway down they are only snow (or light)
      const sn = WINTER() ? '#f4f4f0' : '#fff6d8';
      for (let k = 0; k < 40; k++) {
        const px = x - tb + ((k * 37) % (tb * 2 + 1)),
          py = tt + ((k * 53) % (H + 1)) + Math.round(fall * H * 0.9);
        if (py > y + 4) continue;
        F(fall > 0.45 ? sn : K, px, py, 1, 3);
      }
      return;
    }
    // legs: two at the corners, two between, ink lines (stage 2 and on: a paper line beside each, so they read solid)
    for (const sx of [-1, 1]) {
      line(x + sx * tb, y, x + sx * Math.round(tw * 0.8), legTop);
      line(x + sx * Math.round(tb * 0.45), y + 2, x + sx * Math.round(tw * 0.35), legTop);
      if (fill) {
        line(x + sx * tb - sx, y, x + sx * Math.round(tw * 0.8) - sx, legTop, PAPER);
        line(x + sx * Math.round(tb * 0.45) - sx, y + 2, x + sx * Math.round(tw * 0.35) - sx, legTop, PAPER);
      }
    }
    // the cross braces: a strut at each level, and an X in each panel between them
    const lvl = k => [Math.round(y - ((y - legTop) * k) / 4), Math.round(tb - ((tb - tw * 0.8) * k) / 4)];
    for (let k = 1; k <= 4; k++) {
      const [ya, wa] = lvl(k - 1),
        [yb, wb] = lvl(k);
      line(x - wb, yb, x + wb, yb);
      line(x - wa, ya, x + wb, yb);
      line(x + wa, ya, x - wb, yb);
    }
    // the tank: an ink box (paper-filled from stage 2, its right third hatched in ink)
    if (fill) {
      F(PAPER, x - tw, tankTop, tw * 2, th - m(1.6));
      for (let yy = tankTop + 1; yy < tt + th; yy++) for (let xx = x + Math.round(tw * 0.3); xx < x + tw; xx++) if ((xx + yy) % 3 === 0) F(K, xx, yy, 1, 1);
    }
    line(x - tw, tankTop, x + tw, tankTop);
    line(x - tw, tt + th, x + tw, tt + th);
    line(x - tw, tankTop, x - tw, tt + th);
    line(x + tw, tankTop, x + tw, tt + th);
    // the pointed hat
    if (fill)
      for (let yy = tt; yy < tankTop; yy++) {
        const w = Math.round(((yy - tt) / Math.max(1, tankTop - tt)) * tw);
        F(PAPER2, x - w, yy, w * 2 + 1, 1);
      }
    line(x - tw - 2, tankTop, x, tt - 2);
    line(x, tt - 2, x + tw + 2, tankTop);
    // the catwalk
    line(x - tw - 3, tt + th + 2, x + tw + 3, tt + th + 2);
    for (const fn of doorH.drawHooks)
      try {
        fn(x, tt, y);
      } catch (e) {
        note(e);
      }
  }
  // overlays on the Robin's tank: the last pink light at sunset, and (stage 2 and 3) the hatching over the bird
  const OV = new Map();
  function sphereGeom() {
    const m = v => Math.round(v * PM),
      r = m(7.5),
      top = Math.round(TOWER.y * T) - m(50.7);
    return { x: Math.round(TOWER.x * T), cy: top + r, r };
  }
  function overlay(kind, r) {
    const key = kind + r;
    if (OV.has(key)) return OV.get(key);
    const c = document.createElement('canvas');
    c.width = c.height = 2 * r + 1;
    const g = c.getContext('2d');
    for (let dy = -r; dy <= r; dy++) {
      const w = Math.floor(Math.sqrt(r * r - dy * dy));
      for (let dx = -w; dx <= w; dx++) {
        let col = null;
        if (kind === 'hatch') col = (dx + dy + 999) % 3 === 0 || (dx - dy + 999) % 6 === 0 ? K : PAPER;
        else {
          // the low sun from the south-west: a lit crescent on the lower-left of the ball, in two flat tones
          const o1 = (dx - 0.32 * r) ** 2 + (dy + 0.32 * r) ** 2 > r * r,
            o2 = (dx - 0.16 * r) ** 2 + (dy + 0.16 * r) ** 2 > r * r;
          col = o2 ? '#f0a08a' : o1 ? '#d88a84' : null;
        }
        if (!col) continue;
        g.fillStyle = col;
        g.fillRect(dx + r, dy + r, 1, 1);
      }
    }
    OV.set(key, c);
    return c;
  }
  function drawSphereOver() {
    const q = sphereGeom();
    const prev = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    try {
      const n = solved() ? (T0.wait ? T0.from : 0) : fed(),
        hatch = n >= 2;
      if (hatch) ctx.drawImage(overlay('hatch', q.r - 1), q.x - q.r + 1, q.cy - q.r + 1);
      else if (elev() > -1 && elev() < 4 && !snowing() && typeof SKY !== 'undefined' && SKY.mode !== 'day' && h() > 12)
        ctx.drawImage(overlay('pink', q.r - 1), q.x - q.r + 1, q.cy - q.r + 1);
    } finally {
      ctx.imageSmoothingEnabled = prev;
    }
  }
  // stage 3: the park's snow hatched like an engraving (ground layer, under everyone)
  let HP = null;
  extend('drawShadows', function (next, list) {
    const r = next(list);
    try {
      if ((solved() ? T0.wait && T0.from >= 3 : fed() >= 3) && typeof G !== 'undefined' && G && !G.inside && near(G.x, G.y)) {
        if (!HP) {
          const c = document.createElement('canvas');
          c.width = c.height = 8;
          const g = c.getContext('2d');
          g.fillStyle = '#5a5048';
          for (let i = 0; i < 8; i++) g.fillRect(i, 7 - i, 1, 1);
          HP = ctx.createPattern(c, 'repeat');
        }
        ctx.fillStyle = HP;
        ctx.fillRect(PARK.x0 * T, PARK.y0 * T, (PARK.x1 - PARK.x0 + 1) * T, (PARK.y1 - PARK.y0 + 1) * T);
      }
    } catch (e) {
      note(e);
    }
    return r;
  });
  extend('visibleProps', function (next) {
    const v = next();
    if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return v;
    const cx = camX + SW / T / 2,
      cy = camY + SH / T / 2;
    if (!near(cx, cy)) return v;
    const add = [{ k: 'r17a', card: 1, x: CARD[0] + 0.5, y: CARD[1] + 0.2 }, { k: 'r17a', ghost: 1, x: GHOST.x, y: 776 }];
    for (const id of Object.keys(P)) if (visible(id)) add.push({ k: 'r17a', who: id, x: LIVE[id].x + 0.5, y: LIVE[id].y + 1 });
    return v.concat(add).sort((a, b) => a.y - b.y);
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r17a') {
      const r = next(p);
      if (p.k === 'tower' && p.decal === 'robin')
        try {
          drawSphereOver();
        } catch (e) {
          note(e);
        }
      return r;
    }
    try {
      if (p.card) return drawCard();
      if (p.ghost) return drawGhost();
      if (p.who) return drawPerson(p.who);
    } catch (e) {
      note(e);
    }
  });

  // ================================================================== 8. LOOKING, TALKING, ARRIVING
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
        if (x === CARD[0] && y === CARD[1]) return cardLook();
        if (isFoot(x, y)) return towerLook(true);
        if (Math.hypot(x - TOWER.x, y - TOWER.y) < 3) return towerLook(false);
      } catch (e) {
        note(e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && near(G.x, G.y)) {
      const [dx, dy] = DIRS[dir];
      // people, and the postcard (you stop at it, the way you stop at anything lying on the walk)
      if (personAt(G.x + dx, G.y + dy) || (G.x + dx === CARD[0] && G.y + dy === CARD[1] && !solved())) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });
  // the desktop view is 9 rows tall and the tower about 13: near the landing the camera eases up about two rows, so the
  // whole Robin shows (phones see the whole tower anyway). Only under the flag, only here.
  let CAM_UP = 0;
  extend('camFollow', function (next) {
    const r = next();
    try {
      const want = typeof G !== 'undefined' && G && !G.inside && mode === 'walk' && SH / T < 12 && G.x >= 845 && G.x <= 857 && G.y >= 777 && G.y <= 783 ? 1.9 : 0;
      CAM_UP += Math.max(-0.08, Math.min(0.08, want - CAM_UP));
      if (CAM_UP > 0.001) camY = Math.max(0, camY - CAM_UP);
    } catch (e) {
      note(e);
    }
    return r;
  });
  // the PLACES ride: the park's Graham Avenue edge, facing the tower, with the Robin in view
  extend('rideTo', function (next, p) {
    const r = next(p);
    try {
      if (p && p.name === 'Water Tower Park' && typeof G !== 'undefined' && G && !solidM(LAND[0], LAND[1])) {
        G.x = LAND[0];
        G.y = LAND[1];
        G.dir = 'up';
      }
    } catch (e) {
      note(e);
    }
    return r;
  });

  // ================================================================== 9. THE DOOR FOR THE STORIES SIDE
  Object.assign(D, {
    place: 'Water Tower Park, Graham Avenue (the postcard at the park edge; the drawing beside the Robin\'s tower)',
    card: CARD.slice(),
    tower: { x: TOWER.x, y: TOWER.y },
    ghost: { x: GHOST.x, y: GHOST.y },
    landing: { x: LAND[0], y: LAND[1], dir: 'up' },
    state: S,
    clock,
    // put the player at the landing (out of any room, in walk mode), optionally at a stage
    arrive(o) {
      o = o || {};
      if (typeof G === 'undefined' || !G) return false;
      if (o.drift != null) D.drift = o.drift;
      G.inside = null;
      G.x = LAND[0];
      G.y = LAND[1];
      G.dir = 'up';
      DLG = null;
      if (typeof setMode === 'function') setMode('walk');
      return true;
    },
    _dbg: { P, LIVE, here, visible, held, talk, cardLook, towerLook, touch, truth, lesser, readIt, standIt, askGirl, tellGrandpa, tellKept, playMeet, stepPeople },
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
