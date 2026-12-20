'use strict';
// =====================================================================
//  DRAFT r18-world-b (game bots, round 18, World of Antigo). Hidden: loads only with ?draft=r18-world-b.
//  "Whose boots" (working title): the Langlade County Historical Society Museum, the 1905 Carnegie library at 404 Superior
//  Street, on a December Saturday.
//  Code only: no image file is added or changed, and nothing is written to the game's save. The draft's own state lives in
//  localStorage 'unwritten-draft-r18-world-b', tied to the save it was played in (G.started), so a NEW GAME starts it fresh.
//
//  1. THE PLACE. The museum's own floors (museum.js): the main floor (foyer, the old reading room, the research room, the
//     2021 south vestibule), and the lower level, which was the library's children's room from the 1960s (National Register
//     nomination). Nothing in museum.js is changed: the curator, the welcome center and the volunteer's "Look something
//     up" work exactly as in the public game (this file never wraps them). Under the flag the lower level's windows
//     (the game's own room window, unchanged in style) show what a basement window shows: snow banked against the glass.
//  2. STAGE 1, ALIVE. The museum keeps its real hours (the society's site): October to April, Thursday to Saturday, 10 to 4;
//     May to September, Tuesday to Saturday. In those hours people are in the rooms, fullest on Saturday. The south
//     vestibule is open around the clock (Clio, 2021), so somebody steps into it at most other hours.
//     THE EXCHANGE: a woman who learned to read in the children's room remembers it as the sunniest room in town. A boy
//     who comes on Saturdays to read the cards to his dad stands under the high window guessing whose boots go by. Ask
//     him first ("Okay if I tell her?"); tell her, and she remembers the real room, and goes and stands beside him.
//  3. THE DOOR FOR THE STORIES SIDE: a round braided rug on the lower level's tile, where no rug is, at every hour. Close up
//     the braid is one line of handwriting coiled round and round. Sitting on it, or reading it, warms the room into the
//     way it is remembered: gold light from a basement window that never let in sun (stage 1), low shelves of picture books
//     in front of the plow and the milk cans (stage 2), a gold floor, gold windows and an empty reader's chair facing the
//     rug (stage 3). Edward Lear's "The Owl and the Pussy-cat" (1871) quiets it at a small cost. The truth is the player's
//     own look out a real basement window: up at the top of the wall, level with the snow. Hooks: window.DRAFT_R18_WORLD_B.
//  Preview: &hour=11 (0-24, also moves the sun), &day=sat (sun..sat), &drift=1..3 (once per save per page load).
//  ALL TEXT IS A STAND-IN for Christian to rewrite. No real person: everyone here is invented and unnamed; no staff or
//  volunteer of the society is portrayed beyond the game's own generic curator and volunteer, who are not changed.
// =====================================================================
const DRAFT_R18_WORLD_B = (() => {
  if (
    typeof extend !== 'function' ||
    typeof MUS0 === 'undefined' ||
    typeof MUS1 === 'undefined' ||
    typeof FIG_FLOORS === 'undefined' ||
    !FIG_FLOORS.mus0 ||
    typeof FOLKS === 'undefined' ||
    typeof MODES === 'undefined' ||
    !MODES.inside
  )
    return null;
  const LK = 'unwritten-draft-r18-world-b';
  const K = '#1a1410'; // ink
  const D = (window.DRAFT_R18_WORLD_B = { err: '' });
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

  // ------------------------------------------------------------------ the clock (who is in; the door never waits on it)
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
      day = '2026-12-19';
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
  const dow = () => clock().dow;
  const between = (a, b) => h() >= a && h() < b;
  const sat = () => dow() === 6;
  const elev = () => (typeof SKY !== 'undefined' && isFinite(SKY.elev) ? SKY.elev : between(7.6, 16.2) ? 15 : -10);
  const daylight = () => elev() > 0;
  const fr = () => (typeof frame !== 'undefined' ? frame : 0);
  // the season: May through September is the summer schedule (museum.js musSummer reads the real month; the draft's own
  // day= preview keeps December)
  const summer = () => {
    const mo = +clock().day.slice(5, 7);
    return mo >= 5 && mo <= 9;
  };
  // the museum's own hours (the society's site): Thursday to Saturday, 10 to 4, October to April; Tuesday to Saturday in summer
  const OPEN_DAYS = () => (summer() ? [2, 3, 4, 5, 6] : [4, 5, 6]);
  // closed on the holidays (a guess, unverified: Christmas Eve and Day, New Year's Eve and Day)
  const holiday = () => ['12-24', '12-25', '12-31', '01-01'].includes(clock().day.slice(5));
  const open = () => OPEN_DAYS().includes(dow()) && between(10, 16) && !holiday();
  // what lies against the lower level's windows: snow from November through March (the game's own snow season when it has
  // one), else the lawn's grass
  const SNOWY = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : [11, 12, 1, 2, 3].includes(+clock().day.slice(5, 7)));
  const at = (sn, gr) => (SNOWY() ? sn : gr);
  const hoursLine = () =>
    summer() ? 'Tuesday to Saturday, 10 to 4, this time of year' : 'Thursday to Saturday, 10 to 4, this time of year';
  // school breaks (unverified dates: winter break about Dec 23 to Jan 1, summer June through August)
  const breakDay = () => {
    const mo = +clock().day.slice(5, 7),
      dd = +clock().day.slice(8, 10);
    return (mo === 12 && dd >= 23) || (mo === 1 && dd <= 1) || (mo >= 6 && mo <= 8);
  };

  // ================================================================== 1. PEOPLE (all invented; every line a STAND-IN)
  // Drawn by the game's own people generator (sprites.js) from FOLKS records, at the indoor scale. tag: a tradition; the
  // drift never speaks through anyone tagged. free: the simply good, never held by the drift.
  Object.assign(FOLKS, {
    r18b_el: { skin: '#ecc19c', hair: '#e8e4dc', shirt: '#6a4a8a', shirt2: '#5a3a7a', pants: '#3a3a44', shoes: '#2a2224', coat: 1, look: { hs: 'bob' } },
    r18b_bo: { sc: 0.8, skin: '#c99878', hair: '#2a1e18', shirt: '#d86a2a', shirt2: '#c85a1a', pants: '#3a4a6a', shoes: '#e8e8ea', look: { hs: 'short' } },
    r18b_da: { skin: '#c99878', hair: '#2a1e18', shirt: '#3a5a8a', shirt2: '#2a4a7a', pants: '#5a4a3a', shoes: '#3a2a20', look: { hs: 'short', beard: 2, top: 'polo' } },
    r18b_nr: { skin: '#f2d0b0', hair: '#c8c4bc', shirt: '#7a3a2a', shirt2: '#5a6a7a', pants: '#3a3a44', shoes: '#2a2224', glasses: 1, look: { hs: 'bald' } },
    r18b_tp: { skin: '#e2b48e', hair: '#6a4a2a', shirt: '#2a8a8a', shirt2: '#e8e4dc', pants: '#2c2f3a', shoes: '#2a2224', look: { hs: 'bun', top: 'open' } },
    r18b_mw: { skin: '#e2b48e', hair: '#b8b4ac', shirt: '#3a5a8a', shirt2: '#2a4a7a', pants: '#3a3a44', shoes: '#2a2224', coat: 1, look: { hs: 'short', hat: 'beanie', hc: '#8a3a5a' } },
    r18b_tn: { sc: 0.92, skin: '#d9a77c', hair: '#141214', shirt: '#2c2f3a', shirt2: '#3c4050', pants: '#3a4a6a', shoes: '#e8e8ea', look: { hs: 'messy', top: 'hoodie' } },
    r18b_ns: { skin: '#a8714e', hair: '#141214', shirt: '#4e5a34', shirt2: '#3e4a2a', pants: '#3a3a44', shoes: '#2a2224', coat: 1, look: { hs: 'short', hat: 'beanie', hc: '#d86a2a' } },
  });
  // fl: the floor; home: where they stand; dir: which way they face there (the room is seen from the front, the near wall
  // at the bottom); when: in the room now
  const elLower = () => open() && (sat() ? between(10.5, 15.5) : between(13, 15.25));
  const boLower = () => open() && (sat() ? between(10.75, 14.75) : breakDay() && between(13, 15));
  const PEO = {
    el: { folk: 'r18b_el', sh: ['winter_ew', 'elder_w', 3], name: 'A woman in a purple hat', fl: 'mus0', home: [12, 9], dir: 'up', when: elLower },
    bo: { folk: 'r18b_bo', sh: ['winter_c', 'child_b', 0], name: 'A boy in a teal hat', fl: 'mus0', home: [16, 15], dir: 'down', when: boLower, kid: 1 },
    da: { folk: 'r18b_da', sh: ['winter_m', 'townsman', 2], name: 'His dad', fl: 'mus0', home: [20, 8], dir: 'up', when: boLower, free: 1 },
    nr: { folk: 'r18b_nr', sh: ['elder_m', 'elder_m', 2], name: 'A man with a newspaper', fl: 'mus1', home: [12, 11], dir: 'down', sit: 1, tag: 'Catholic', free: 1, when: () => open() && (sat() ? between(10, 12.5) : between(10, 11.5)) },
    tp: { folk: 'r18b_tp', sh: ['townwoman', 'townwoman', 1], name: 'A woman with a pencil', fl: 'mus1', home: [14, 2], dir: 'down', free: 1, when: () => open() && (sat() ? between(12.5, 15.9) : dow() === 5 && between(10, 12)) },
    // the south vestibule, open around the clock: one at a time
    ev: { folk: 'r18b_el', sh: ['winter_ew', 'elder_w', 3], name: 'A woman in a purple hat', fl: 'mus1', home: [3, 18], dir: 'up', same: 'el', when: () => !elLower() && !S().k.gone && (between(16, 17.5) || ([1, 2, 3].includes(dow()) && between(13, 15)) || (dow() === 0 && between(11, 15))) },
    mw: { folk: 'r18b_mw', sh: ['winter_ew', 'elder_w', 0], name: 'A woman in a red hat', fl: 'mus1', home: [3, 18], dir: 'up', tag: 'Jewish', free: 1, when: () => between(6.5, [1, 2, 3].includes(dow()) ? 11 : 9.75) },
    tn: { folk: 'r18b_tn', sh: ['student_g', 'student_g', 2], name: 'A girl waiting for her ride', fl: 'mus1', home: [3, 18], dir: 'up', free: 1, when: () => between(18, 21) },
    ns: { folk: 'r18b_ns', sh: ['winter_m', 'townsman', 0], name: 'A man walking home from work', fl: 'mus1', home: [3, 18], dir: 'up', free: 1, when: () => between(17.5, 18) },
  };
  const FOLK2ID = {};
  for (const [id, p] of Object.entries(PEO)) if (!p.same) FOLK2ID[p.folk] = id;
  // live state (not saved): where each stands now, which way they face, walking
  const LIVE = {};
  for (const [id, p] of Object.entries(PEO)) LIVE[id] = { x: p.home[0], y: p.home[1], dir: p.dir, moving: false, pause: 0, path: null };
  const here = id => {
    try {
      return !!PEO[id].when() && !LIVE[id].gone;
    } catch (e) {
      return false;
    }
  };
  // the npc records the room paints and talks to (museum.js's own rooms take them like the curator and the volunteer)
  const NPC = {};
  const FLOOR = { mus0: MUS0, mus1: MUS1 };
  for (const [id, p] of Object.entries(PEO)) {
    const n = { x: p.home[0], y: p.home[1], folk: p.folk, name: p.name, r18b: id, when: () => here(id), talk: () => talk(id) };
    NPC[id] = n;
    FLOOR[p.fl].npcs.push(n);
  }

  // ------------------------------------------------------------------ the drift (0 = none, up to 3)
  const fed = () => Math.min(3, S().fed | 0);
  const solved = () => !!S().solved;
  const spell = () => fed() > 0 && !solved();
  // held: on the lower level, not free, not tagged, and (the woman) not once she has stood under the real window
  const held = id => spell() && PEO[id].fl === 'mus0' && here(id) && !PEO[id].free && !PEO[id].tag && !(id === 'el' && S().told);

  // ================================================================== 2. WHAT THEY SAY (STAND-INS)
  const LINES = {
    el: {
      first: () =>
        S().told
          ? ['(Stand-in.) She is standing under the high window beside the boy, on her toes, looking up at the ' + at('snow', 'grass') + '.', '(Stand-in.) "I\'d remembered sun down here. You can hardly see the sky from down here. You can see feet." She laughs. "I forgot all about the feet."']
          : [
              '(Stand-in.) "When this was the library, this was the children\'s room. Right here. I learned to read about where you\'re standing."',
              '(Stand-in.) "It was the sunniest room in town. A big round rug, and the sun coming in all Saturday afternoon. I can still see it." She is looking at the middle of the floor, not at the walls.',
            ],
      again: () =>
        S().told
          ? ['(Stand-in.) "That one\'s a mailman." She squints. "No. Mailmen walk faster."']
          : [
              '(Stand-in.) "My mother left me down here Saturdays while she did her shopping on Fifth. I don\'t remember waiting for her. I remember the sun."',
              '(Stand-in.) "Now there\'s a muskie on the wall where the picture books were." She shakes her head, smiling. "A muskie."',
            ],
      third: () => ['(Stand-in.) "The new library\'s fine. I go. But this is where I learned. You don\'t forget where you learned."'],
      spell: () => ['(Stand-in.) She is sitting at the edge of the gold rug with her hands in her lap, smiling at the middle of it. She doesn\'t look up when you talk.'],
    },
    ev: {
      first: () => [
        '(Stand-in.) "I walk past every day. I come in here to get warm and read what\'s on." She nods at the door through to the building. "The children\'s room was downstairs, when this was the library."',
        '(Stand-in.) "The sunniest room in town. A big round rug, and the sun coming in all afternoon."',
      ],
      again: () => ['(Stand-in.) "Saturdays, when they\'re open, I go down and stand there a while." She buttons her top button. "Silly."'],
      later: () => [
        '(Stand-in.) "I walked by on the lawn side last night and looked at those little windows from outside. Somebody\'d left a lamp on downstairs."',
        '(Stand-in.) She buttons her coat to the top. "Well. Somebody\'s feet, to them." She goes out into the cold, toward home.',
      ],
    },
    bo: {
      first: () =>
        S().told
          ? ['(Stand-in.) "She\'s good at boots. She\'s not good at dogs."']
          : [
              '(Stand-in.) "I read the cards to my dad. He reads slow in English. I read fast. Now I\'m on a break."',
              '(Stand-in.) He is on his toes under the high window, looking up. "You can see FEET from down here."',
            ],
      again: () =>
        S().told
          ? ['(Stand-in.) "That one\'s a DOG. ' + at('In BOOTS.', 'A BIG one.') + '" He looks at the woman to see if she saw. She saw.']
          : ['(Stand-in.) "I\'m guessing whose ' + at('boots', 'shoes') + ' go by. That\'s a grandpa. That\'s a lady with groceries. ' + at('That one was a dog with boots on, little ones."', 'That one was a dog."'), '(Stand-in.) "You have to guess before they\'re gone. That\'s the rule."'],
      spell: () => ['(Stand-in.) He has sat down on the gold rug, cross-legged, facing the middle. "Is it story time?" he asks nobody. "When does it start?"'],
    },
    da: {
      first: () => [
        '(Stand-in.) He reads the card on the case out loud, slowly, his finger under the words. "Made... in... An-ti-go."',
        '(Stand-in.) "He reads fast. I read slow. In Spanish I read fast." He laughs. "Saturdays we come here. The cards are short, and nobody hurries you."',
      ],
      again: () => ['(Stand-in.) "The lady at the desk says this building was the library before. So." He taps the card. "Still people learning to read in it. Me."'],
      third: () => ['(Stand-in.) He looks over at his son under the window. "Every week, the window. Every week I say, come read me the fish. Every week, the window."'],
      spell: () => ['(Stand-in.) He keeps reading, slowly, his finger under the words, as if the gold light were any other light. "Pea... vey," he says. "What is a peavey?"'],
    },
    nr: {
      first: () => [
        '(Stand-in.) He is sitting on the bench with the paper open. "Saturday was library day in this town before there was a building. The first one opened Tuesdays and Saturdays. It\'s in the old History."',
        '(Stand-in.) "I came every Saturday from when I was nine until they moved it, in \'97. I still come. The building doesn\'t seem to mind."',
      ],
      again: () => ['(Stand-in.) He reads the obituaries first, slowly, then folds that page small and puts it in his coat pocket. "That\'s who I\'m praying for this week." He shakes the paper straight. "Then the box scores."'],
      third: () => ['(Stand-in.) "\'No cards issued to children under twelve.\' It\'s in the old History, from 1897." He snorts. "By my time they\'d thought better of it. I got mine at nine and nobody stopped me."'],
      spell: () => ['(Stand-in.) He lifts his nose. Warm air is coming up the stair from the lower level. "Paste," he says. "Funny. Smells like paste." He goes back to the box scores.'],
    },
    tp: {
      first: () => [
        '(Stand-in.) She is copying the cabin\'s story out in pencil for her daughter\'s school report, checking each line against the papers the volunteer brought up. "I wrote down what I always heard: Deleglise built it himself."',
        '(Stand-in.) She finds the National Register papers. Five men put those logs up, and they are named. She rubs out "himself" with the end of the pencil and writes the five names in, one under the other.',
      ],
      again: () => [
        '(Stand-in.) The next line is what her mother always said: forty settlers came to the first Mass in the cabin. She looks through the papers, then the old History, then the papers again.',
        '(Stand-in.) Nothing gives a number. She rubs out forty, and doesn\'t write a better one. In its place, small and neat: UNKNOWN.',
      ],
      spell: () => ['(Stand-in.) She is checking the next line.'],
    },
    mw: {
      first: () => ['(Stand-in.) "Every morning, once round the block, then in here to read what\'s on." She reads the posters one by one, all the way to the bottom.', '(Stand-in.) On her way out she touches the door frame with two fingers, at shoulder height, without looking.'],
      again: () => ['(Stand-in.) "At home there\'s a mezuzah on the door frame. Forty years my hand has gone up at every door." She shrugs. "There\'s nothing on this one. My hand doesn\'t mind."'],
    },
    tn: {
      first: () => ['(Stand-in.) "Waiting on my ride. My mom\'s always a little late, it\'s fine." She is reading a brochure about snowshoe trails, all of it, front and back.'],
      again: () => ['(Stand-in.) "I\'ve never been downstairs in here. Is it good?" She thinks about it. "Maybe I\'ll come in some Saturday when it\'s open."'],
    },
    ns: {
      first: () => ['(Stand-in.) "Walking home. I stop in here for the warm." He holds his hands out the way you would at a stove. "Got my first library card in this building. Lost it the same year."'],
      again: () => ['(Stand-in.) "My dad worked nights. Saturday mornings he\'d drop me here and sleep in the truck out front. Best deal either of us ever made."'],
    },
  };

  // ------------------------------------------------------------------ talking
  const kidXY = () => (typeof G !== 'undefined' && G && G.inside ? [G.inside.x, G.inside.y] : [0, 0]);
  function faceKid(id) {
    const L = LIVE[id],
      [kx, ky] = kidXY(),
      dx = kx - L.x,
      dy = ky - L.y;
    L.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
    L.pause = 150;
  }
  function talk(id) {
    const s = S(),
      Ls = LINES[id],
      nm = PEO[id].name,
      lines = x => x.map(l => [nm, l]);
    try {
      if (held(id) || (id === 'nr' && fed() >= 3 && spell()) || (id === 'tp' && spell() && fed() >= 3)) return say(lines(Ls.spell()));
      if (!LIVE[id].sit) faceKid(id);
      // the woman in the vestibule, once, after the boots: she says one thing and goes home
      if (id === 'ev' && s.told && !s.k.later) {
        s.k.later = 1;
        save();
        return say(lines(Ls.later()), () => {
          s.k.gone = 1; // she has gone home (this save); she is still downstairs on open days
          save();
        });
      }
      const key = id === 'ev' ? 'el' : id; // the same woman, upstairs or down
      const first = !s.met[key];
      s.met[key] = 1;
      s.talks[id] = (s.talks[id] | 0) + 1;
      save();
      const ls = first || (id === 'el' && s.told && s.talks[id] === 1) ? Ls.first() : s.talks[id] >= 3 && Ls.third ? Ls.third() : Ls.again();
      say(lines(ls), () => {
        try {
          // the boy's words are his: ask before you carry them (once you have heard what the woman remembers)
          if (id === 'bo' && !first && !s.told && !s.k.bok && s.met.el)
            return ask(nm + '.', [
              { t: 'Let him be', f: () => (DLG = null) },
              { t: 'Ask: "Okay if I tell the lady in the purple hat?"', f: askBoy },
            ]);
          // the woman, once he has said yes (downstairs, or in the vestibule on her walk)
          if ((id === 'el' || id === 'ev') && s.k.bok && !s.told)
            return ask(nm + '.', [
              { t: 'Let her be', f: () => (DLG = null) },
              { t: 'Tell: "The boy by the window is guessing whose ' + at('boots', 'shoes') + ' go by."', f: () => tellHer(id) },
            ]);
        } catch (e) {
          note(e);
        }
      });
    } catch (e) {
      note(e);
    }
  }
  function askBoy() {
    const s = S();
    s.k.bok = 1;
    save();
    say([
      [PEO.bo.name, '(Stand-in.) He looks over at her, then back up at the window, and thinks about it until a pair of ' + at('boots', 'shoes') + ' has gone all the way past.'],
      [PEO.bo.name, '(Stand-in.) "...Okay. Tell her the dog one was the best."'],
    ]);
  }
  function tellHer(id) {
    const s = S();
    s.told = 1;
    save();
    const out = [
      [PEO.el.name, '(Stand-in.) "...' + at('Boots', 'Shoes') + '."'],
      ['', '(Stand-in.) She is quiet a while. For the first time since you met her, she looks at the walls instead of the middle of the floor.'],
      [PEO.el.name, '(Stand-in.) "We did that. Saturdays, waiting for my mother. Her boots were green rubber, with a buckle. I\'d have known them anywhere." She laughs, surprised. "I forgot the window was all the way up there."'],
    ];
    if (id === 'el' && here('bo')) {
      say(out, () => playMeet());
    } else {
      s.meet = 1; // they stand under the window together the next time both are downstairs (once)
      save();
      out.push([PEO.el.name, '(Stand-in.) "Saturday, then. I\'ll go and look."']);
      say(out);
    }
  }
  // the two of them under the high window, guessing (plays once: when told with him there, or the next time)
  function playMeet() {
    const s = S();
    s.meet = 0;
    s.met.meetDone = 1;
    save();
    LIVE.el.x = 15;
    LIVE.el.y = 15;
    LIVE.el.dir = 'down';
    LIVE.bo.dir = 'down';
    LIVE.el.path = null;
    NPC.el.x = 15;
    NPC.el.y = 15;
    T0.meetCam = 1; // the camera eases down to the near wall for the scene and the held picture
    say([
      [PEO.bo.name, '(Stand-in.) "You have to guess before they\'re gone."'],
      [PEO.el.name, '(Stand-in.) "I know the rule." She goes up on her toes. "Grandpa."'],
      [PEO.bo.name, '(Stand-in.) "Lady with groceries."'],
      [PEO.el.name, '(Stand-in.) "...Mailman."'],
      [PEO.bo.name, '(Stand-in.) "That\'s a DOG."'],
      ['', '(Stand-in.) It was a dog. They stand under the high window a long time, side by side, looking up at the ' + at('snow', 'grass') + '.'],
    ], () => {
      // then the box closes and the picture holds a few seconds, silent, while a pair of boots goes by above them
      T0.hold = 180;
      T0.meetAt = fr();
    });
    if (DLG) DLG.r18top = 1; // the box at the top of the screen, so the two of them under the window stay in view
  }

  // ------------------------------------------------------------------ walking (one cell at a time, in whole pixels)
  function walkTo(id, to, done) {
    const L = LIVE[id];
    L.path = [];
    let x = Math.round(L.x),
      y = Math.round(L.y);
    while (x !== to[0]) L.path.push([(x += Math.sign(to[0] - x)), y]);
    while (y !== to[1]) L.path.push([x, (y += Math.sign(to[1] - y))]);
    L.done = done || null;
  }
  const STEP = 1 / 12; // two pixels a frame at 24 px a cell
  function tick() {
    const s = S(),
      f = G.inside.f;
    for (const id of Object.keys(PEO)) {
      const p = PEO[id],
        L = LIVE[id],
        n = NPC[id];
      if (p.fl !== f) continue;
      L.sit = !!p.sit;
      L.moving = false;
      if (L.path && L.path.length) {
        const [tx, ty] = L.path[0],
          [kx, ky] = kidXY();
        if (kx === tx && ky === ty) continue; // you are in the way: she waits
        L.dir = tx > L.x ? 'right' : tx < L.x ? 'left' : ty > L.y ? 'down' : 'up';
        L.x += Math.sign(tx - L.x) * Math.min(STEP, Math.abs(tx - L.x));
        L.y += Math.sign(ty - L.y) * Math.min(STEP, Math.abs(ty - L.y));
        L.moving = true;
        if (Math.abs(L.x - tx) < 1e-6 && Math.abs(L.y - ty) < 1e-6) {
          L.x = tx;
          L.y = ty;
          L.path.shift();
          if (!L.path.length) {
            L.moving = false;
            const d = L.done;
            L.done = null;
            if (d) d();
          }
        }
      } else if (held(id)) {
        // on the gold rug, sitting, facing its middle
        const seat = id === 'el' ? [12, 7] : [11, 7];
        const [kx, ky] = kidXY();
        if (!(kx === seat[0] && ky === seat[1])) {
          L.x = seat[0];
          L.y = seat[1];
        }
        L.sit = true;
        L.dir = 'up';
      } else {
        // home: the woman stands under the window with him once told
        let home = id === 'el' && s.told && !s.meet ? [15, 15] : p.home;
        const [kx, ky] = kidXY();
        // you are standing on their spot (a save made there, say): they stand one cell aside
        if (kx === home[0] && ky === home[1]) home = [home[0] - 1, home[1]];
        if ((L.x !== home[0] || L.y !== home[1]) && !(kx === home[0] && ky === home[1])) {
          L.x = home[0];
          L.y = home[1];
        }
        if (L.pause > 0) L.pause--;
        else L.dir = id === 'el' && s.told ? 'down' : p.dir;
      }
      n.x = L.x;
      n.y = L.y;
    }
    // told earlier (in the vestibule, or with him away): now both are downstairs, so they go to the window together (once)
    if (f === 'mus0' && s.meet && here('el') && here('bo') && !LIVE.el.path) {
      const [kx, ky] = kidXY();
      if (ky >= 6 && !DLG) playMeet();
    }
  }
  let resumed = null;
  extendMethod(MODES.inside, 'update', function (next) {
    // the held picture after the two of them start guessing: a few seconds, nothing to press
    if (T0.hold > 0 && !DLG && typeof G !== 'undefined' && G && G.inside && G.inside.f === 'mus0') {
      if (--T0.hold <= 0) T0.meetCam = 0;
      return;
    }
    if (T0.meetCam && !DLG && !(T0.hold > 0)) T0.meetCam = 0;
    const r = next.call(this);
    try {
      if (resumed !== saveId()) {
        resumed = saveId();
        const dq = +Q.get('drift');
        if (dq >= 1 && dq <= 3) {
          const s = S();
          s.fed = dq;
          s.solved = 0;
          s.lesser = 0;
          save();
        }
      }
      if (!DLG && typeof G !== 'undefined' && G && G.inside && FLOOR[G.inside.f]) tick();
    } catch (e) {
      note(e);
    }
    return r;
  });

  // ================================================================== 3. THE DOOR: the rug nobody put there
  // its middle, in the lower level's pixels (between cells 11 and 12, at the top of row 7, between the two old cameras, in view
  // from the foot of the stair); its size by stage
  const RUG = { cx: 12 * 24, cy: 7 * 24 };
  const rugSize = () => {
    if (solved()) return null;
    const s = S(),
      n = fed();
    if (s.lesser) return [20, 13];
    return [[30, 20], [40, 28], [46, 32], [58, 40]][n];
  };
  const CHAIR = [11, 5]; // stage 3: a small reader's chair at the rug's top edge, facing it, empty
  const rugCell = (x, y) => {
    const r = rugSize();
    if (!r) return false;
    const dx = (x * 24 + 12 - RUG.cx) / (r[0] + 12),
      dy = (y * 24 + 12 - RUG.cy) / (r[1] + 12);
    return dx * dx + dy * dy <= 1;
  };
  const READS = [
    '(Stand-in.) Round and round, in a small looping hand: "Once there was a room where it was always Saturday, and the sun came in all afternoon, and somebody always came back for you."',
    '(Stand-in.) Further in, the same hand: "You never have to go up the stairs. You never have to get big. Sit down. It\'s about to start."',
    '(Stand-in.) "Once there was a room. Once there was a room. Once there was a room." It never gets past the first line.',
  ];
  const T0 = {};
  // the stair down from the foyer lands at the foot of the room's middle, facing the near wall: the rug, the woman, the
  // boy and the high windows all in frame at the 1280 desktop (the public stair lands at the top, by the stair, where the
  // 12-row desktop view can't reach the windows). Under the flag only.
  const LAND0 = [11, 11];
  try {
    const lv = FIG_FLOORS.mus1.links && FIG_FLOORS.mus1.links.v;
    if (lv && lv[0] === 'mus0') FIG_FLOORS.mus1.links.v = [lv[0], LAND0[0], LAND0[1], lv[3]];
  } catch (e) {
    note(e);
  }
  // during the scene under the window, the camera sits as low as the room allows, so the near wall's windows are whole
  // (the room is drawn as if you stood a row or two lower; you are drawn where you are)
  extend('roomPaint', function (next, Fm, ox, oy, kx, ky) {
    if (Fm !== MUS0 || !T0.meetCam || typeof drawKid !== 'function') return next(Fm, ox, oy, kx, ky);
    const d = Math.max(0, Math.min(3, 12 - ky)),
      dk = drawKid;
    drawKid = function (kid, x, y, ...rest) {
      return dk(kid, x, y - Math.round(d * IT), ...rest);
    };
    try {
      return next(Fm, ox, oy, kx, ky + d);
    } finally {
      drawKid = dk;
    }
  });
  // the dialog box at the top of the screen for the lines that ask it (the two of them under the window)
  extend('dlgDraw', function (next) {
    if (!(DLG && DLG.r18top) || typeof SH === 'undefined') return next();
    ctx.save();
    ctx.translate(0, -(SH - 72));
    try {
      return next();
    } finally {
      ctx.restore();
    }
  });
  const doorH = (D.door = { hooks: [], drawHooks: [], onSolved: [], onFeed: [] });
  const fire = (L, ...a) => {
    for (const fn of L)
      try {
        fn(...a);
      } catch (e) {
        note(e);
      }
  };
  const anyHeld = () => Object.keys(PEO).some(id => held(id));
  function costLine() {
    const n = fed();
    if (n === 1)
      return [
        '(Stand-in.) The rug grows warm, warmer than anything on a tile floor has a right to be. A long square of gold light lies across the floor from the high window' + at(', bright and clear, though the window is half buried in snow and what comes through a drift is grey.', ', bright and clear, though the window is half grass and what comes through it is green and dim.'),
        here('el') && !S().told
          ? '(Stand-in.) The woman in the purple hat sits down at the rug\'s edge, slowly, the way you do when your knees are nearly seventy, and smiles at the middle of it.'
          : anyHeld()
            ? '(Stand-in.) Down here, somebody sits down on the rug.'
            : '(Stand-in.) Nobody is down here to see it. The light lies there anyway.',
      ];
    if (n === 2) return ['(Stand-in.) Low shelves come up along the back wall, full of picture books with their spines out. The plow and the milk cans and the canoe are behind them somewhere.'];
    return ['(Stand-in.) The floor goes gold, all of it. The high windows fill with gold. At the top of the rug a small wooden chair is standing, facing it, empty, the way a chair waits for whoever is going to read.'];
  }
  function feed() {
    const s = S();
    s.fed = Math.min(3, (s.fed | 0) + 1);
    s.lesser = 0;
    s.solved = 0;
    save();
    fire(doorH.onFeed, s, fed());
  }
  const knowsReal = () => !!S().k.win; // only your own look out a real basement window opens the truth
  function rugLook() {
    const s = S();
    for (const hk of doorH.hooks) {
      try {
        const r = hk(s, fed());
        if (r && r.length) return say(r.map(l => (typeof l === 'string' ? ['', l] : l)));
      } catch (e) {
        note(e);
      }
    }
    const n = fed();
    const head = s.lesser
      ? ['(Stand-in.) A small braided rug between the old cameras, the size of a doormat now. It is cool. The handwriting in the braid has gone too small to read.']
      : n === 0
        ? [
            '(Stand-in.) A round braided rug lies on the tile, faded the colour of old crayons. Nobody has put a rug anywhere else down here.',
            '(Stand-in.) Close up, the braid isn\'t braid. It is one line of handwriting, coiled round and round from the middle out.',
          ]
        : n === 1
          ? ['(Stand-in.) The rug is warm and bright now, and the gold light lies across it from the high window.']
          : n === 2
            ? ['(Stand-in.) The rug is bigger than it was. Picture books look down at it from the low shelves.']
            : ['(Stand-in.) Gold floor, gold windows, the rug in the middle, and the small chair at its top edge, waiting for a reader.'];
    say(
      head.map(l => ['', l]),
      () => {
        const opts = [{ t: 'Leave it', f: () => (DLG = null) }]; // first, so mashing A never feeds it
        opts.push({ t: n || s.lesser ? 'Read the braid again' : 'Read the braid', f: readIt });
        if (n < 3 && !s.lesser) opts.push({ t: 'Sit down on it', f: sitIt });
        if (!s.lesser) opts.push({ t: 'Tell it about the owl and the pussy-cat', f: lesser });
        if (knowsReal()) opts.push({ t: at('The window is up at the snow.', 'The window is up at the grass.'), f: truth });
        else opts.push({ t: 'Something about it is wrong', f: dunno });
        ask('The rug.', opts);
      }
    );
  }
  function readIt() {
    const n = fed();
    if (n >= 3) return say([['', READS[2]], ['', '(Stand-in.) It has nothing new to say. It waits.']]);
    feed();
    say([['', READS[Math.min(n, 1)]], ...costLine().map(l => ['', l])]);
  }
  function sitIt() {
    if (fed() >= 3) return say([['', READS[2]]]);
    feed();
    say([
      ['', '(Stand-in.) You sit down on it, cross-legged. Up close the line of handwriting goes round you and round you. It is very quiet down here. You could stay.'],
      ...costLine().map(l => ['', l]),
    ]);
  }
  // a lesser fiction: Edward Lear's "The Owl and the Pussy-cat" (1871), public domain. It settles the room, and it costs a
  // little: the rug stays, the size of a doormat.
  function lesser() {
    const s = S();
    s.fed = 0;
    s.lesser = 1;
    save();
    say([
      ['', '(Stand-in.) You tell it the one about the Owl and the Pussy-cat, who "went to sea in a beautiful pea-green boat," and sailed away for a year and a day, and came ashore, and danced by the light of the moon.'],
      ['', '(Stand-in.) The rug listens all the way to the end. Then it draws in, smaller and smaller, until it is a little rag rug the size of a doormat, and lies still. The gold goes out of the light.'],
    ]);
  }
  function dunno() {
    say([
      ['', '(Stand-in.) You can\'t say what yet. It looks exactly the way she says it looked.'],
      [
        '',
        daylight()
          ? '(Stand-in.) While you stand there, a shadow crosses the tile at your feet, low and quick, the shape of a boot. Then another.'
          : '(Stand-in.) While you stand there, you notice a thin line of orange lying along the floor at your feet. It doesn\'t move.',
      ],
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
    const out = [
      ['', '(Stand-in.) You remember the real window: up at the top of the wall, level with the lawn, with ' + at('the snow banked right against the glass', 'the grass growing right up against the glass') + '. You had to look up to see out of it, and what you could see was feet.'],
      ['', '(Stand-in.) No light ever came down here like that, ' + at('not through a drift.', 'not through the grass.')],
    ];
    if (was) out.push(['', '(Stand-in.) The line of handwriting comes loose from the middle and unwinds, round and round, thinner and thinner, until there is only tile.']);
    if (from >= 2) out.push(['', '(Stand-in.) The low shelves sink back into the floor. The plow is there, and the milk cans, and the canoe.']);
    if (from >= 3) out.push(['', '(Stand-in.) The gold goes out of the windows, and the small chair is gone. Through the glass, up at the top of the wall, the ' + at('snow', 'grass') + '.']);
    const REC = {
      el: () => [PEO.el.name, S().k.bok || S().met.meetDone ? '(Stand-in.) "' + at('Boots', 'Shoes') + '," she says, looking up at the real window. "We guessed whose ' + at('boots', 'shoes') + '."' : '(Stand-in.) She looks up at the real window for a long time. "It was a basement," she says. "It was cold down here, and you could hardly see the sky." She laughs a little. "I loved it anyway."'],
      bo: () => [PEO.bo.name, '(Stand-in.) "FEET," he says, already back under the window.'],
      da: () => [PEO.da.name, '(Stand-in.) "Pea-vey," he reads, slowly, and gets it right.'],
    };
    const rec = Object.keys(REC).filter(id => here(id)).slice(0, 2).map(id => REC[id]());
    if (rec.length) out.push(...rec);
    else out.push(['', '(Stand-in.) The plow, the milk cans, the muskie on the wall. Up at the top of the wall, the window, and the ' + at('snow', 'grass') + ' against it.']);
    say(out);
    fire(doorH.onSolved, s, from);
  }

  // ================================================================== 4. THE REAL WINDOWS: look out, at lawn level
  function windowLook() {
    const s = S();
    const d = daylight(),
      busy = d && (open() || between(8, 17));
    const lines = d
      ? [
          '(Stand-in.) The window is up at the top of the wall, level with the lawn outside. ' + at('Snow is banked right against the glass, lit grey-white.', 'Grass grows right up against the glass.'),
          busy
            ? '(Stand-in.) A pair of ' + at('boots', 'shoes') + ' goes by on the walk along Superior, and then, a while later, a dog\'s four feet.'
            : '(Stand-in.) Nobody goes by. The light down here comes in thin and sideways, along the top of the ' + at('snow.', 'grass.'),
        ]
      : [
          '(Stand-in.) The window is up at the top of the wall, black now, with the ' + at('snow banked against it', 'grass against it') + '. The streetlight out on Superior lays a little orange along the top of the ' + at('drift.', 'grass.'),
        ];
    lines.push('(Stand-in.) It is a basement window. To see out of it you have to look up.');
    if (spell() && fed() >= 1) lines.push('(Stand-in.) Behind you the gold light still lies across the floor, coming from this window. It doesn\'t come through the glass. It isn\'t coming from anywhere.');
    s.k.win = 1;
    save();
    say(lines.map(l => ['', l]));
  }

  // ------------------------------------------------------------------ looking, on the two floors
  const SHELF_X = new Set([1, 3, 4, 6, 7, 14, 16, 17, 18, 20, 21]);
  const look0 = FIG_FLOORS.mus0.look,
    free0 = FIG_FLOORS.mus0.free,
    look1 = FIG_FLOORS.mus1.look;
  FIG_FLOORS.mus0.look = function (x, y, t) {
    try {
      if (!roomNpcAt(MUS0, x, y)) {
        if (t === 'O' && y === MUS0.H - 1) return windowLook();
        if (spell() && fed() >= 3 && x === CHAIR[0] && y === CHAIR[1])
          return say([['', '(Stand-in.) A small wooden chair, the size for reading aloud to people sitting on a rug. Nobody is in it yet.']]);
        if (spell() && fed() >= 2 && y === 1 && SHELF_X.has(x))
          return say([['', '(Stand-in.) A low shelf of picture books, spines out, standing in front of whatever was here before. You can\'t see past it.']]);
        if (rugCell(x, y)) return rugLook();
      }
    } catch (e) {
      note(e);
    }
    return look0(x, y, t);
  };
  FIG_FLOORS.mus0.free = function (x, y) {
    if (spell() && fed() >= 3 && x === CHAIR[0] && y === CHAIR[1]) return false;
    return free0(x, y);
  };
  FIG_FLOORS.mus1.look = function (x, y, t) {
    try {
      if (!roomNpcAt(MUS1, x, y) && spell() && fed() >= 2 && (x === 13 || x === 14) && y === 16)
        return say([['', '(Stand-in.) Stairs down to the lower level. Warm light is coming up them, and a smell like paste and crayons.']]);
    } catch (e) {
      note(e);
    }
    return look1(x, y, t);
  };

  // ================================================================== 5. DRAWING (whole pixels, flat fills, 1 px ink)
  // people: the game's own townsfolk sheets (folksheets.js), as the museum's curator and volunteer wear them, each with a
  // set sheet and recolour (coats on in winter: they have come in from outside), so nobody twins anybody else in the
  // building. They face and walk; sitting is drawn as the body set down and the legs folded under a lap (a flat strip in
  // the sheet's own trouser colour, inked).
  const PICK = {};
  function sheetFor(id) {
    const sh = PEO[id].sh,
      se = typeof tfsSeason === 'function' ? tfsSeason() : 'winter',
      want = se === 'winter' ? sh[0] : sh[1],
      key = id + want;
    if (PICK[key]) return PICK[key];
    if (typeof TFS === 'undefined' || !TFS.length) return null;
    const d = TFS.find(q => q.id === want) || TFS.find(q => q.id === sh[1]);
    if (!d || !d.im || !d.im.width) return null;
    return (PICK[key] = { d, v: sh[2] });
  }
  function wrapFolk() {
    if (typeof drawFolk !== 'function' || drawFolk._r18b) return;
    const base = drawFolk;
    const w = function (who, cx, by, t, dir, moving) {
      if (!/^r18b_/.test(who)) return base(who, cx, by, t, dir, moving);
      try {
        // the woman upstairs and downstairs share one look; which one is this?
        const f = typeof G !== 'undefined' && G && G.inside && G.inside.f;
        const id = who === 'r18b_el' ? (f === 'mus1' ? 'ev' : 'el') : FOLK2ID[who];
        const L = LIVE[id],
          pk = sheetFor(id);
        if (!L || !pk || typeof tfsDraw !== 'function') return base(who, cx, by, t, dir, moving);
        const fr0 = L.moving ? SPR.walkFrame(fr()) : SPR.idleFrame(fr(), SPR.strHash(who) & 63);
        if (!L.sit) {
          ctx.fillStyle = 'rgba(0,0,0,.22)'; // the townsfolk's own ground mark (folksheets.js)
          ctx.beginPath();
          ctx.ellipse(cx, by - 1, pk.d.age === 'child' ? 6 : 8, 2.5, 0, 0, 6.29);
          ctx.fill();
          return tfsDraw(pk, cx, by, L.dir, fr0);
        }
        ctx.save();
        ctx.beginPath();
        ctx.rect(cx - 30, by - 90, 60, 86);
        ctx.clip();
        tfsDraw(pk, cx, by + 8, L.dir, 0);
        ctx.restore();
        const pc = (FOLKS[who] && FOLKS[who].pants) || '#3a3a44';
        F(K, cx - 9, by - 5, 18, 5);
        F(pc, cx - 8, by - 4, 16, 3);
      } catch (e) {
        note(e);
        return base(who, cx, by, t, dir, moving);
      }
    };
    w._r18b = 1;
    drawFolk = w;
  }
  document.addEventListener('DOMContentLoaded', () => setTimeout(wrapFolk, 0));
  window.addEventListener('load', wrapFolk);

  // the lower level's floor overlay (the rug; the gold light; at stage 3 the gold floor), built a pixel at a time into one
  // canvas the size of the floor, and stamped tile by tile as the room paints its floor, so it lies under everything
  let OV = null,
    OVK = '';
  const WARM = [
    ['#c0483a', '#9a3a30'],
    ['#e0b048', '#b88a30'],
    ['#4a6aa8', '#3a5488'],
    ['#ece0c0', '#cabca0'],
  ];
  const FADE = [
    ['#a8786c', '#8e665c'],
    ['#c8b080', '#ac9668'],
    ['#7a8aa0', '#66748a'],
    ['#d8d0bc', '#bcb4a0'],
  ];
  function buildOverlay(key) {
    const W = MUS0.W * 24,
      H = MUS0.H * 24,
      c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d'),
      put = (col, x, y) => {
        g.fillStyle = col;
        g.fillRect(x, y, 1, 1);
      };
    const s = S(),
      n = solved() ? 0 : fed(),
      r = rugSize();
    // stage 3: the whole floor gold, its tile joints kept
    if (n >= 3) {
      g.fillStyle = '#e6c878';
      g.fillRect(0, 0, W, H);
      g.fillStyle = '#cfae62';
      for (let x = 0; x < W; x += 24) g.fillRect(x, 0, 1, H);
      for (let y = 0; y < H; y += 24) g.fillRect(0, y, W, 1);
    }
    // stages 1-3: a long slant of light from each of the two near-wall windows on the rug's side, toward the back wall
    if (n >= 1) {
      const lit = n >= 3 ? '#f6e4a8' : '#ecd898',
        wins = n >= 2 ? [15, 7] : [15],
        len = 216;
      for (const wx of wins) {
        const y0 = MUS0.H * 24 - 24;
        for (let y = y0 - len; y < y0; y++) {
          const t = (y0 - y) / len,
            xl = Math.round(wx * 24 - 96 * t),
            xr = Math.round((wx + 2) * 24 - 96 * t);
          g.fillStyle = lit;
          g.fillRect(xl, y, xr - xl, 1);
        }
      }
    }
    // the rug: one line coiled from the middle out (a spiral), in four rag colours with a second, darker tone along the
    // braid, the line of handwriting in ink along its seam, and a 1 px ink rim
    if (r) {
      const [rx, ry] = r,
        pal = n >= 1 ? WARM : FADE,
        turns = Math.max(3, Math.round(ry / 4));
      for (let dy = -ry; dy <= ry; dy++)
        for (let dx = -rx; dx <= rx; dx++) {
          const q = (dx / rx) ** 2 + (dy / ry) ** 2;
          if (q > 1) continue;
          const x = RUG.cx + dx,
            y = RUG.cy + dy,
            rr = Math.sqrt(q),
            edge = (Math.abs(dx) + 1.5) ** 2 / (rx * rx) + (Math.abs(dy) + 1.5) ** 2 / (ry * ry) > 1;
          if (edge) {
            put(K, x, y);
            continue;
          }
          const ang = Math.atan2(dy / ry, dx / rx),
            sp = rr * turns + ang / (2 * Math.PI) + 1,
            ring = Math.floor(sp),
            fp = sp - ring;
          const col = pal[((ring % 4) + 4) % 4];
          // the seam between turns: the handwriting, in ink, broken into little words
          const word = Math.floor((ang + Math.PI) * rr * turns * 2.2) % 7;
          if (fp < 0.16 && rr > 0.12 && word !== 0) put(K, x, y);
          else put((Math.floor((ang + Math.PI) * rr * turns * 3) + ring) % 2 ? col[1] : col[0], x, y);
        }
    }
    // stage 3: the reader's chair at the rug's top edge, seen from the front (seat, back, four legs), facing the rug
    if (n >= 3) {
      const X = CHAIR[0] * 24 + 6,
        Y = CHAIR[1] * 24 + 2;
      g.fillStyle = K;
      g.fillRect(X, Y, 12, 18);
      g.fillStyle = '#8a5a30';
      g.fillRect(X + 1, Y + 1, 10, 6); // the back
      g.fillStyle = '#a8703c';
      g.fillRect(X + 1, Y + 8, 10, 4); // the seat
      g.fillStyle = '#6a4224';
      g.fillRect(X + 1, Y + 12, 2, 5);
      g.fillRect(X + 9, Y + 12, 2, 5); // legs
      g.fillStyle = '#e6c878';
      g.fillRect(X + 3, Y + 12, 6, 6);
      g.fillStyle = K;
      g.fillRect(X + 1, Y + 7, 10, 1);
    }
    OV = c;
    OVK = key;
    for (const fn of doorH.drawHooks)
      try {
        fn(g, RUG, n);
      } catch (e) {
        note(e);
      }
  }
  extend('roomFloorTile', function (next, Fm, t, x, y) {
    const r = next(Fm, t, x, y);
    try {
      if (Fm === MUS0) {
        const s = S(),
          key = (solved() ? 's' : fed()) + '|' + (s.lesser ? 1 : 0);
        if (key !== OVK || !OV) buildOverlay(key);
        const prev = ctx.imageSmoothingEnabled;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(OV, x * 24, y * 24, 24, 24, QX + x * 24, QY + y * 24, 24, 24);
        ctx.imageSmoothingEnabled = prev;
      }
    } catch (e) {
      note(e);
    }
    return r;
  });
  // the lower level's windows: the game's own room window (rooms.js roomWindow: frame, glass, sill), at lawn level, so what
  // shows in the glass is the snow banked against it, and the day or the dark above it; in the day, boots going by on the
  // walk along Superior (a pair every few seconds, now and then four small feet). The other floors' windows are unchanged.
  function lowWindow(x, y) {
    const X = x * 24,
      Y = y * 24,
      d = daylight(),
      gold = spell() && fed() >= 3;
    qp('#2a2226', X, Y, 24, 24);
    if (gold) {
      qp('#f0d080', X + 2, Y + 3, 20, 14);
      qp('#e0b850', X + 2, Y + 11, 20, 6);
    } else {
      qp(d ? '#9ab8d0' : '#232a3a', X + 2, Y + 3, 20, 7); // above the drift: the day, or the dark
      const sn = SNOWY();
      qp(sn ? (d ? '#eef2f4' : '#6a7080') : d ? '#5a8a3a' : '#2a3a2a', X + 2, Y + 10, 20, 7); // the snow banked against the glass (or the grass)
      qp(d ? (sn ? '#d0dae2' : '#7aaa4a') : '#c8945a', X + 2, Y + 10, 20, 1); // its top edge (at night, the streetlight on it)
      if (d && (open() || between(8, 17))) {
        const ph = T0.meetAt != null && fr() - T0.meetAt < 240 && (x === 15 || x === 16) ? (fr() - T0.meetAt - 30 - (x - 15) * 120 < 0 ? 999 : fr() - T0.meetAt - 30 - (x - 15) * 120) : (fr() + x * 131) % 420;
        if (ph < 120) {
          const bx = X + 2 + Math.floor((ph / 120) * 8),
            dog = Math.floor((fr() + x * 131) / 420) % 3 === 2,
            st = (ph >> 3) & 1;
          if (dog) {
            // four small legs and the underside of a dog, 6 px tall
            qp(K, Math.min(X + 10, bx), Y + 3, 12, 2);
            for (const o of [0, 3, 7, 10]) qp(K, Math.min(X + 21, bx + o), Y + 4 + ((o >> 1) + st) % 2, 2, 5);
          }
          else {
            // two boots, side view, walking: a 4 px shaft and a 6 px foot, 7 px tall, inked, one lifted a pixel each step
            const boot = (x0, lift) => {
              const bx2 = Math.min(X + 16, x0),
                top = Y + 4 - lift;
              qp(K, bx2, top, 4, 7);
              qp(K, bx2, top + 4, 6, 3);
              qp('#5a3a24', bx2 + 1, top + 1, 2, 4);
              qp('#5a3a24', bx2 + 1, top + 5, 4, 1);
              qp('#7a5434', bx2 + 1, top + 1, 1, 2);
            };
            boot(bx, st);
            boot(bx + 6, 1 - st);
          }
        }
      }
    }
    qp(d && !gold ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.12)', X + 4, Y + 4, 3, 12); // the game's own glint
    qp('#3a3036', X, Y + 18, 24, 6);
  }
  // stage 2 and on: low shelves of picture books along the lower level's back wall, in front of the exhibits there
  extend('roomProp', function (next, Fm, t, x, y) {
    try {
      if (Fm === MUS0 && t === 'O') return lowWindow(x, y);
      // the stair down, seen from the foyer at stage 2 and on: warm light coming up it, the lowest treads lit first
      if (Fm === MUS1 && t === 'v' && spell() && fed() >= 2) {
        const r = next(Fm, t, x, y),
          X = x * 24,
          Y = y * 24,
          warm = ['#5a4226', '#7a5c34', '#a07c44', '#c8a052', '#e0bc64', '#ecd08a'],
          from = fed() >= 3 ? 1 : 3;
        for (let i = from; i < 7; i++) qp(warm[Math.min(5, i - from + (fed() >= 3 ? 0 : 1))], X + 2, Y - 4 + i * 4, 20, 3);
        return r;
      }
      if (Fm === MUS0 && y === 1 && SHELF_X.has(x) && spell() && fed() >= 2) {
        const X = x * 24,
          Y = y * 24;
        qp('rgba(0,0,0,.22)', X + 1, Y + 19, 22, 4);
        qp(K, X, Y - 2, 24, 22);
        qp('#8a5a30', X + 1, Y - 1, 22, 20);
        qp('#6a4224', X + 1, Y + 8, 22, 2);
        qp('#6a4224', X + 1, Y + 17, 22, 2);
        for (let r = 0; r < 2; r++)
          for (let i = 0; i < 6; i++) {
            const q = (x * 7 + i * 3 + r * 5) % 8;
            qp(ROOM_SPINE[q], X + 2 + i * 3 + (q % 2), Y + r * 9 + 1 + (q % 3), 2, 7 - (q % 3));
          }
        return;
      }
    } catch (e) {
      note(e);
    }
    return next(Fm, t, x, y);
  });

  // ================================================================== 6. ARRIVING: the ride, and the front door
  extend('rideTo', function (next, p) {
    const r = next(p);
    try {
      if (p && p.name === 'Historical Society Museum' && DLG && DLG.lines)
        DLG.lines.push([
          '',
          open()
            ? '(Stand-in.) It\'s open today: ' + hoursLine() + '. The front steps face Superior Street.'
            : '(Stand-in.) The museum keeps ' + hoursLine() + '. The south door\'s little vestibule is open around the clock.',
        ]);
    } catch (e) {
      note(e);
    }
    return r;
  });
  extend('musEnter', function (next, how) {
    const r = next(how);
    try {
      if (how !== 'south' && DLG && DLG.lines && open()) {
        const down = here('el') || here('bo');
        DLG.lines.push([
          '',
          sat()
            ? '(Stand-in.) Saturday. Coats on the rack by the door, a newspaper rustling somewhere in the main room' + (down ? ', and voices coming up the stair from the lower level.' : '.')
            : down
              ? '(Stand-in.) A quiet weekday hour. Somebody is downstairs; you can hear a voice on the stair.'
              : '(Stand-in.) A quiet weekday hour. The floorboards tick.',
        ]);
      }
    } catch (e) {
      note(e);
    }
    return r;
  });

  // ================================================================== 7. THE DOOR FOR THE STORIES SIDE
  Object.assign(D, {
    place: 'The Langlade County Historical Society Museum, lower level (the library\'s 1960s children\'s room): the rug in the middle of the floor',
    rug: { floor: 'mus0', cx: RUG.cx / 24, cy: RUG.cy / 24 },
    chair: { floor: 'mus0', x: CHAIR[0], y: CHAIR[1] }, // stage 3: the reader's chair, empty; the Stories side can seat someone in it
    state: S,
    clock,
    open,
    // put the player on the lower level, by the stair, facing the rug (in the museum, inside mode), optionally at a stage
    arrive(o) {
      o = o || {};
      if (typeof G === 'undefined' || !G) return false;
      if (o.drift != null) D.drift = o.drift;
      G.inside = { f: 'mus0', x: LAND0[0], y: LAND0[1] };
      G.dir = 'down';
      DLG = null;
      if (typeof P !== 'undefined') {
        P.t = 0;
        P.mx = P.my = 0;
      }
      if (typeof setMode === 'function') setMode('inside');
      return true;
    },
    _dbg: { PEO, LIVE, NPC, here, held, talk, rugLook, windowLook, truth, lesser, readIt, sitIt, askBoy, tellHer, playMeet, tick, rugCell },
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
