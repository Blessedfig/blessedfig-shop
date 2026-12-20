'use strict';
// =====================================================================
//  DRAFT r14-world-inner (game bots, round 14, World of Antigo). Hidden: loads only with ?draft=r14-world-inner.
//  "Where the book is put down" (working title). The World half of Christian's queue item 3, Daimon's final battle.
//  Code only: no image file is added or changed, and nothing is written to the game's save except by the game's own
//  saveGame() when the player chooses "Stop here for now" (the same thing the SAVE button does). The draft's own state
//  lives in localStorage 'unwritten-draft-r14-world-inner', tied to the save it was played in (G.started).
//
//  1. THE PLACE. A bench on the east bank of Spring Brook in Peaceful Valley Park, between the brook's fieldstone walls
//     and the Springbrook Trail, about a six-minute walk from the Fig Tree. The town is named for this water (Dessureau,
//     1922, p. 99). With the flag, the PLACES ride to Peaceful Valley Park sets you down beside the bench, facing the water.
//  2. STAGE 1, ALIVE. People with routines who come down to the water: a retired man who looks at the water level every
//     morning and doesn't write it down; a mother and a small boy who checks whether the water stops in the cold; after
//     supper, a woman who reads on the bench until the light goes, then lays her book face down and looks up; a
//     Techno-Puritan father and daughter matching Orion to a star chart; a man whose dog smells the same post.
//  3. LOOK UP. Sit on the bench and the game shows the sky over the brook, framed close: the real sky for Antigo at that
//     hour (bright stars, the sun and the moon computed for 45.14 N, 89.15 W), the trees, the brook's open water running
//     downstream. Keep still and more stars come out, the way eyes adjust. "Stop here for now" saves the game where you
//     sit and leaves you looking up, with nothing asked of you.
//  4. THE DRIFT AND THE DOOR FOR THE STORIES SIDE. A plain book nobody brought lies on the end of the bench. Opening it
//     walks the place up the drift ladder (the water goes still and silent; everyone reads; the brook runs backward;
//     ruin: the book opens over the whole valley, the brook runs in its fold, and where the sky was there is the underside
//     of a page). The way back is the player's own act: sit, look up, and stop. Pressing A turns the page. Holding still
//     lets the page thin until the real sky shows through; then each person there recognises one real thing, and the
//     place is stage 1 again. The plain book is left closed, face down. Hooks: window.DRAFT_R14_WORLD_INNER.
//  Preview: &hour=21 (0-24, also moves the sun), &day=sat, &season=summer (the game's own), &drift=1..5, &snow / &nosnow.
//  ALL TEXT IS A STAND-IN for Christian to rewrite. No real person: everyone here is invented and unnamed.
// =====================================================================
const DRAFT_R14_WORLD_INNER = (() => {
  if (typeof extend !== 'function' || typeof PROPS === 'undefined' || typeof solidM !== 'function' || typeof MODES === 'undefined' || !MODES.walk) return null;
  const LK = 'unwritten-draft-r14-world-inner';
  const K = '#1a1410'; // ink
  const D = (window.DRAFT_R14_WORLD_INNER = { err: '' });
  const note = e => (D.err = String(e && e.stack ? e.stack : e));

  // ------------------------------------------------------------------ geometry (walking cells; the brook is the game's own water)
  const BENCH = [
    [830, 1018],
    [831, 1018],
  ]; // a bench on the east bank, between the stone wall and the trail, facing north: upstream, along the water toward Fifth Avenue
  const BOOKC = [830, 1018]; // the plain book, on the west end of the seat (the water's end)
  const STAND = [831, 1017]; // where you stand at the bench (and where the Stories side sets you down): in front of the seat, facing down at it
  const PARK = [831, 1018];
  const nearPark = (x, y) => Math.abs(x - PARK[0]) < 26 && Math.abs(y - PARK[1]) < 24;
  const inC = (L, x, y) => L.some(c => c[0] === x && c[1] === y);
  // the brook's line through the park (the game's own 'Spring Brook' polyline, cells)
  const BROOK = [
    [818, 963],
    [816, 978],
    [816, 985],
    [819, 996],
    [822, 1001],
    [825, 1012],
    [825, 1014],
    [839, 1036],
    [842, 1040],
    [847, 1050],
  ];
  function brookDist(x, y) {
    let best = 1e9;
    for (let i = 1; i < BROOK.length; i++) {
      const [ax, ay] = BROOK[i - 1],
        [bx, by] = BROOK[i],
        dx = bx - ax,
        dy = by - ay,
        L = dx * dx + dy * dy,
        t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L));
      best = Math.min(best, Math.hypot(x - (ax + t * dx), y - (ay + t * dy)));
    }
    return best;
  }

  // ------------------------------------------------------------------ state: own key, tied to the save it was played in
  const blank = () => ({ k: {}, met: {}, talks: {}, drift: 1, solved: 0, opened: 0 });
  let ST = null;
  const saveId = () => (typeof G !== 'undefined' && G && G.started ? String(G.started) : null);
  const Q = new URLSearchParams(location.search);
  const DRIFT_FIX = /^[1-5]$/.test(Q.get('drift') || '') ? +Q.get('drift') : null;
  let fixApplied = null;
  function S() {
    const id = saveId();
    if (!(ST && (!id || ST.sid === id))) {
      let s = null;
      try {
        s = JSON.parse(localStorage.getItem(LK) || 'null');
      } catch (e) {}
      if (!s || typeof s !== 'object') s = {};
      if (id && s.sid !== id) s = { sid: id };
      for (const [k, v] of Object.entries(blank())) if (s[k] == null) s[k] = v;
      ST = s;
    }
    // a preview of a drift stage (&drift=N), applied once per save per page load
    if (DRIFT_FIX !== null && fixApplied !== (id || '-')) {
      fixApplied = id || '-';
      ST.drift = DRIFT_FIX;
      ST.solved = DRIFT_FIX === 1 ? ST.solved : 0;
    }
    return ST;
  }
  function save() {
    try {
      localStorage.setItem(LK, JSON.stringify(S()));
    } catch (e) {}
  }
  const drift = () => Math.max(1, Math.min(5, S().drift | 0));

  // ------------------------------------------------------------------ the clock (people and the sky; the door never waits on it)
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const DAY_FIX = (() => {
    const d = (Q.get('day') || '').toLowerCase().slice(0, 3);
    return DAYS.includes(d) ? DAYS.indexOf(d) : /^[0-6]$/.test(d) ? +d : null;
  })();
  const tzOff = md => (md >= '03-09' && md < '11-02' ? 5 : 6); // Central time: CDT about Mar to Nov, else CST
  if (HOUR_FIX !== null && !Q.has('sun') && typeof sunElevation === 'function' && typeof SKY !== 'undefined') {
    try {
      const n = new Date(),
        md = String(n.getUTCMonth() + 1).padStart(2, '0') + '-' + String(n.getUTCDate()).padStart(2, '0');
      SKY.sunFix = sunElevation(new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 0, 0) + (HOUR_FIX + tzOff(md)) * 3600e3));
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
    return { hr, dow, day, md: day.slice(5) };
  }
  // the moment the sky is drawn for: Antigo's date and hour, in UTC
  function skyDate() {
    const c = clock(),
      [Y, M, Dd] = c.day.split('-').map(Number);
    return new Date(Date.UTC(Y, M - 1, Dd, 0, 0) + (c.hr + tzOff(c.md)) * 3600e3);
  }
  const hr = () => clock().hr;
  const SNOWY = () => typeof SKY !== 'undefined' && SKY.phase === 'snow';
  const WINTER = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : SNOWY());
  const FROZEN = () => typeof SKY !== 'undefined' && !!SKY.frozen;
  const snowing = () => (typeof wxSnowing === 'function' ? wxSnowing() > 0 : false);
  const elev = () => (typeof SKY !== 'undefined' && isFinite(SKY.elev) ? SKY.elev : 30);
  const dark = () => elev() < -6;

  // ================================================================== PEOPLE (all invented; every line a STAND-IN)
  // sheets: [winter sheet, other seasons sheet, variant]: the game's own townsfolk sheets, recoloured by variant
  const P = {
    ww: { name: 'A man at the wall', at: [829, 1017], dir: 'left', sh: ['winter_em', 'elder_m', 2], when: () => hr() >= 7 && hr() < 11 },
    mo: { name: 'A woman with a little boy', at: [832, 1021], dir: 'left', sh: ['winter_w', 'townwoman', 2], when: () => hr() >= 11 && hr() < 15 },
    ch: { name: 'A little boy', at: [831, 1021], dir: 'left', sh: ['winter_c', 'child_b', 2], when: () => hr() >= 11 && hr() < 15 },
    nu: { name: 'A woman with a library book', at: [832, 1018], dir: 'up', sh: ['winter_ew', 'elder_w', 1], when: () => hr() >= 18 && hr() < 21.5 },
    tpd: { name: 'A man with a clipboard', at: [836, 1017], dir: 'right', sh: ['winter_m', 'townsman', 2], when: () => hr() >= 18.5 && hr() < 21 && dark() && !snowing() },
    tpg: { name: 'A girl with a cardboard tube', at: [835, 1017], dir: 'right', sh: ['winter_c', 'student_g', 1], when: () => hr() >= 18.5 && hr() < 21 && dark() && !snowing() },
    yw: { name: 'A young woman on her way home', at: [833, 1017], dir: 'left', sh: ['winter_w', 'townwoman', 0], when: () => hr() >= 15 && hr() < 18 && !ywGone() },
    dw: { name: 'A man walking his dog', at: [835, 1021], dir: 'down', sh: ['winter_m', 'townsman', 1], when: () => (hr() >= 18 && hr() < 20) || (hr() >= 6.5 && hr() < 8) },
  };
  // the young woman goes home once she has seen the sun go down (for the rest of that Antigo day)
  const ywGone = () => S().k.ywGone === clock().day;
  const here = id => P[id].when();
  const LIVE = {};
  for (const id of Object.keys(P)) LIVE[id] = { x: P[id].at[0], y: P[id].at[1], dir: P[id].dir };
  const sn = () => (SNOWY() ? 'snow' : 'grass');
  // the stage a person is in: 1 their own life; 3-4 reading (storied, archetypal); 5 sitting heads-down on the page
  const reading = () => drift() >= 3;

  const LINES = {
    ww: {
      first: () => [
        '(Stand-in.) "Two inches under the second stone." He\'s looking at the wall where it meets the water, not at you. "I come down every morning and look. I don\'t write it down."',
        '(Stand-in.) "March of \'04 it came up over all of this. The whole valley. I stood about where you are, in waders. Then it went back down where it belongs."',
      ],
      again: () => [
        '(Stand-in.) "Town\'s named for this water, you know. The old county history says the Chippewa called it Nequi-Antigo-Seebeh. Balsam evergreen river. We kept the middle of it."',
        '(Stand-in.) "\'He sendeth the springs into the valleys, which run among the hills.\' Psalm a hundred and four. My mother had it over the sink."',
      ],
      third: () => ['(Stand-in.) "You can\'t see it move if you keep poking at it. Stand still a minute." He does. So does the water, almost.'],
      read: () => ['(Stand-in.) He is reading a book, standing right beside the brook. He doesn\'t look at the water.'],
      ruin: () => ['(Stand-in.) He is sitting on the page with his back to the water, reading. "I used to come down here and look at something. I can\'t think what."'],
      back: () => ['(Stand-in.) He looks at the wall. "Two inches under the second stone." He looks again. "Going the right way, too."'],
      bye: () => ['(Stand-in.) "Water\'ll be here. Go get warm."'],
    },
    mo: {
      first: () => [
        '(Stand-in.) "He wants to know if the water stops when it gets cold. Every day we come and check. Does it stop? Not yet."',
        '(Stand-in.) She makes a little cross on his forehead with her mitten thumb, the way her mother did at every bridge. "God bless the water," he says, and throws.',
      ],
      again: () => ['(Stand-in.) "Ten more throws, and then lunch." She counts them out with him, and doesn\'t skip any.'],
      read: () => ['(Stand-in.) She has a book open that she didn\'t bring. The boy isn\'t throwing anything. He\'s waiting for her to look up.'],
      ruin: () => ['(Stand-in.) She is reading. The boy is tugging her sleeve, and she doesn\'t feel it.'],
      bye: () => ['(Stand-in.) "Say bye to the water."'],
    },
    ch: {
      first: () => [
        SNOWY() ? '(Stand-in.) He throws a handful of snow onto the open water and watches it go. "Where does it go?"' : '(Stand-in.) He drops a leaf onto the water and watches it go. "Where does it go?"',
        '(Stand-in.) "Mama says to the river, and then a bigger river, and then the sea. That\'s far."',
      ],
      again: () => ['(Stand-in.) "It doesn\'t stop." He is delighted about this. "It just doesn\'t stop."'],
      read: () => ['(Stand-in.) "Is the river in the book the same as this one?" Nobody answers. He doesn\'t look.'],
      ruin: () => ['(Stand-in.) "Mama, where\'s the water?"'],
      back: () => ['(Stand-in.) "Mama! It\'s going!" He throws ' + (SNOWY() ? 'snow' : 'a leaf') + ' on it to prove it.'],
      bye: () => ['(Stand-in.) "Bye, water!"'],
    },
    nu: {
      first: () =>
        dark()
          ? [
              '(Stand-in.) She switches off her flashlight. "That\'s enough of that." She lays her library book face down on the bench, open, so it keeps her place, and looks up.',
              '(Stand-in.) "I worked nights most of my life. People come in, people go out. Then you come down here after, and it\'s all still up there. Same as when I was nine."',
            ]
          : ['(Stand-in.) She is reading on the end of the bench with her coat buttoned to the top. "I read till the light goes. Then I put it down and look." She turns a page. "Not yet."'],
      again: () => [
        '(Stand-in.) She gets up, scrapes the frost off a stranger\'s windshield at the curb with her library card, and sits back down. She doesn\'t mention it.',
        '(Stand-in.) "My sister goes to church and I come down here. We both get home about the same time."',
      ],
      third: () => ['(Stand-in.) "Sit, if you want. Your eyes take a while. Don\'t look at anything bright. The longer you sit still, the more of them there are."'],
      fourth: () => ['(Stand-in.) "Those two count them. I just look. I\'ve done both." She shrugs. "Both\'s fine."'],
      read: () => ['(Stand-in.) The flashlight is on and the book is open, and she\'s on the last page. She turns it, and there is another last page.'],
      ruin: () => ['(Stand-in.) "Every time I go to look up, I turn the page instead. My hands do it by themselves." She doesn\'t look up from it.'],
      back: () => ['(Stand-in.) She closes the book on her finger. Then she takes her finger out, and lays the book face down on the bench. "It\'ll keep."'],
      bye: () => ['(Stand-in.) "Go on home. You\'ve got the same sky out your window."'],
    },
    tpd: {
      first: () => [
        '(Stand-in.) "We count what we can see and match it to a chart of the sky. Every month. Do it long enough and you can watch a town get brighter."',
        '(Stand-in.) "We don\'t take anybody\'s word for what\'s up there. Not ours either. She does her own count."',
      ],
      again: () => ['(Stand-in.) "People think we\'re cold because we measure. You can\'t love what you won\'t look at properly. That\'s our view, anyway."'],
      read: () => ['(Stand-in.) He is copying a chart out of a book onto his clipboard, star by star. He hasn\'t looked up.'],
      ruin: () => ['(Stand-in.) He holds the clipboard up to the page where the sky was, and waits for it to match.'],
      back: () => ['(Stand-in.) He writes something down, then looks up from the clipboard and keeps looking. "Record it," he says, to her.'],
    },
    tpg: {
      first: () => ['(Stand-in.) She is looking at Orion through an empty paper-towel tube. "Chart four. Maybe five. I\'m not allowed to copy Dad\'s."'],
      again: () => ['(Stand-in.) "You can\'t step in the same river twice. Heraclitus said that. Dad says it\'s untested. I\'m going to test it."'],
      read: () => ['(Stand-in.) She has a book balanced on the end of the tube, like a lid. She isn\'t counting.'],
      ruin: () => ['(Stand-in.) The tube is pointed at the page. "I can\'t find the belt."'],
      back: () => ['(Stand-in.) She lowers the tube, then raises it again. "Chart four. It\'s chart four."'],
    },
    yw: {
      first: () => [
        '(Stand-in.) She is looking west over the trees, where the sky is going orange. "Maghrib is at sunset. My dad has an app for it. It\'s always right, about the same minute."',
        '(Stand-in.) "I check the sky anyway. My grandmother never had an app. She just looked out the window."',
      ],
      again: () => ['(Stand-in.) "The app and the window always agree. I like seeing them agree. Not yet. A few more minutes."'],
      gone: () => [
        '(Stand-in.) She looks west. The sun is down behind the trees. "There. That\'s it." She doesn\'t check the phone.',
        '(Stand-in.) "Allahu akbar." She says it quietly, to herself, then pulls her hood up and walks fast up the trail toward home, to pray with her family.',
      ],
      read: () => ['(Stand-in.) She has stopped on the trail with a book open. Behind her the west goes orange, and she doesn\'t turn.'],
      ruin: () => ['(Stand-in.) "I keep missing it. There\'s a page where the west should be."'],
      back: () => ['(Stand-in.) She looks west, past the trees. "There it is." She pulls her hood up and goes home.'],
    },
    dw: {
      first: () => ['(Stand-in.) "She has to smell that post. Every night. Every night it\'s news to her." The dog doesn\'t look up either.'],
      again: () => ['(Stand-in.) "Wife says grace, I walk the dog. Division of labor. Supper\'s on at six whether I\'m back or not."'],
      read: () => ['(Stand-in.) He is reading the leash like it\'s a sentence. The dog waits.'],
      ruin: () => ['(Stand-in.) The dog is pulling toward the water. He is reading.'],
      back: () => ['(Stand-in.) The dog barks once. He looks up from nothing in his hands. "All right, all right. Post\'s still there."'],
      bye: () => ['(Stand-in.) "Night."'],
    },
  };

  function face(id) {
    const L = LIVE[id],
      dx = G.x - L.x,
      dy = G.y - L.y;
    L.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
    L.faced = frame;
  }
  function talk(id) {
    const s = S(),
      L = LINES[id],
      nm = P[id].name;
    face(id);
    const out = x => say(x.map(l => [nm, l]));
    if (drift() >= 5) return out(L.ruin());
    if (reading()) return out(L.read());
    if (id === 'yw' && elev() < 0) {
      // the sun is down: she says so in her own words, and goes home (an act, and she leaves)
      s.met.yw = 1;
      save();
      return say(L.gone().map(l => [nm, l]), () => {
        S().k.ywGone = clock().day; // she is up the trail and gone once she has said it
        save();
      });
    }
    const n = (s.talks[id] = (s.talks[id] | 0) + 1);
    s.met[id] = 1;
    if ((id === 'nu' && n >= 3) || (id === 'ww' && n >= 3)) s.k.still = 1; // somebody told you to keep still
    save();
    if (n === 1) return out(L.first());
    if (n === 2 || !L.third) return out(L.again());
    if (n === 3 || !L.fourth) return out(L.third());
    return out(L.fourth());
  }

  // ================================================================== THE BENCH AND THE PLAIN BOOK
  const OPEN = [
    // what the plain book says, and what it costs (stage n -> n + 1)
    [
      '(Stand-in.) "Why look up? It\'s cold up there, and far, and none of it knows your name. In here, every star was put up there for you."',
      '(Stand-in.) The open water in the brook goes still as glass. It doesn\'t make a sound now.',
    ],
    [
      '(Stand-in.) "The sky is only a page nobody finished. Let me finish it for you."',
      '(Stand-in.) Everybody down by the brook has a book open now. Nobody brought one.',
    ],
    ['(Stand-in.) "Rivers go where they\'re told. Watch."', '(Stand-in.) The brook turns around, and runs back up toward Fifth Avenue.'],
    [
      '(Stand-in.) "There. A ceiling. Nothing can get lost now. Nobody ever has to look up again."',
      '(Stand-in.) The book opens the rest of the way. Its pages come down over the whole valley, and the brook runs in the fold between them. Where the sky was, there is the underside of a page.',
    ],
  ];
  function bookLook() {
    const s = S();
    for (const hk of D.door.bookHooks)
      try {
        const r = hk(s, drift());
        if (r && r.length) return say(r.map(l => (typeof l === 'string' ? ['', l] : l)));
      } catch (e) {}
    if (s.solved && drift() === 1) {
      return say([['', '(Stand-in.) A plain book, closed, face down on the end of the bench. Nobody is reading it.']], () =>
        ask('A plain book.', [
          { t: 'Leave it', f: () => (DLG = null) },
          { t: 'Turn it over', f: () => say([['', '(Stand-in.) No title, front or back. You put it down again, face down.']]) },
        ])
      );
    }
    const n = drift();
    const head =
      n >= 5
        ? ['(Stand-in.) The book is open as wide as the valley. You are standing on the page.']
        : n === 1
          ? [snowing() ? '(Stand-in.) A plain book on the end of the bench. Cloth cover, no title on the front or the spine. It has been snowing, and it is dry.' : '(Stand-in.) A plain book on the end of the bench. Cloth cover, no title on the front or the spine. Nobody around says it\'s theirs.']
          : ['(Stand-in.) The plain book lies open on the end of the bench. The pages are warm, like somebody just put it down.'];
    say(
      head.map(l => ['', l]),
      () => {
        const o = [{ t: 'Leave it', f: () => (DLG = null) }]; // first, so mashing A never opens it
        if (n < 5) o.push({ t: n === 1 ? 'Open it' : 'Read on', f: openBook });
        ask('A plain book.', o);
      }
    );
  }
  function openBook() {
    const s = S(),
      n = drift();
    if (n >= 5) return;
    s.drift = n + 1;
    s.solved = 0;
    s.opened = (s.opened | 0) + 1;
    save();
    T0.changed = frame;
    say(OPEN[n - 1].map(l => ['', l]));
  }
  function benchLook() {
    const n = drift();
    const head =
      n >= 5
        ? '(Stand-in.) The bench is still here, on the page. Above it, where the sky should be, the underside of a page, and the fold running down the middle where the brook was.'
        : SNOWY()
          ? '(Stand-in.) A park bench on the bank of Spring Brook, facing upstream, toward Fifth Avenue. The slats are dry where somebody brushed the snow off.'
          : '(Stand-in.) A park bench on the bank of Spring Brook, facing upstream, toward Fifth Avenue. The slats are warm where the sun has been on them.';
    say([['', head]], () =>
      ask('The bench.', [
        { t: 'Sit and look up', f: () => openPanel(false) },
        { t: 'Stop here for now', f: stopHere },
        { t: 'Walk on', f: () => (DLG = null) },
      ])
    );
  }
  // an honest stopping point: the game's own save, said plainly, then nothing asked of you
  function stopHere() {
    try {
      if (typeof saveGame === 'function') saveGame();
    } catch (e) {
      note(e);
    }
    say([['', '(Stand-in.) You sit down, facing upstream. The game is saved here, on the bench by Spring Brook.']], () => openPanel(true));
  }

  // ================================================================== THE PLACES RIDE: beside the bench, facing the water
  extend('rideTo', function (next, p) {
    const r = next(p);
    try {
      if (p && p.name === 'Peaceful Valley Park' && typeof G !== 'undefined' && G && !solidM(STAND[0], STAND[1])) {
        G.x = STAND[0];
        G.y = STAND[1];
        G.dir = 'down';
        if (DLG) DLG.lines.push(['', '(Stand-in.) You come down to the bench by Spring Brook, where the water runs between its stone walls.']);
      }
    } catch (e) {
      note(e);
    }
    return r;
  });

  // ================================================================== THE SKY (real positions for Antigo; low precision, about a degree)
  const LAT = 45.14,
    LON = -89.152,
    RAD = Math.PI / 180;
  // [RA hours, Dec degrees, magnitude, colour class] for the bright stars (Yale Bright Star values, rounded)
  const STARS = [
    [6.752, -16.72, -1.46, 'w'], // Sirius
    [14.261, 19.18, -0.05, 'o'], // Arcturus
    [18.616, 38.78, 0.03, 'w'], // Vega
    [5.278, 46.0, 0.08, 'y'], // Capella
    [5.242, -8.2, 0.13, 'b'], // Rigel
    [7.655, 5.22, 0.34, 'y'], // Procyon
    [5.919, 7.41, 0.5, 'r'], // Betelgeuse
    [19.846, 8.87, 0.77, 'w'], // Altair
    [4.599, 16.51, 0.85, 'o'], // Aldebaran
    [13.42, -11.16, 0.97, 'b'], // Spica
    [16.49, -26.43, 1.09, 'r'], // Antares
    [7.755, 28.03, 1.14, 'o'], // Pollux
    [22.96, -29.62, 1.16, 'w'], // Fomalhaut
    [20.69, 45.28, 1.25, 'w'], // Deneb
    [10.139, 11.97, 1.35, 'b'], // Regulus
    [7.577, 31.89, 1.58, 'w'], // Castor
    [5.419, 6.35, 1.64, 'b'], // Bellatrix
    [5.438, 28.61, 1.65, 'b'], // Elnath
    [5.604, -1.2, 1.69, 'b'], // Alnilam
    [5.679, -1.94, 1.77, 'b'], // Alnitak
    [5.533, -0.3, 2.23, 'b'], // Mintaka
    [5.796, -9.67, 2.06, 'b'], // Saiph
    [12.9, 55.96, 1.77, 'w'], // Alioth
    [11.062, 61.75, 1.79, 'o'], // Dubhe
    [13.792, 49.31, 1.86, 'b'], // Alkaid
    [13.399, 54.93, 2.23, 'w'], // Mizar
    [11.031, 56.38, 2.37, 'w'], // Merak
    [11.897, 53.69, 2.44, 'w'], // Phecda
    [12.257, 57.03, 3.31, 'w'], // Megrez
    [2.53, 89.26, 1.98, 'y'], // Polaris
    [0.675, 56.54, 2.24, 'o'], // Schedar
    [0.153, 59.15, 2.28, 'w'], // Caph
    [0.945, 60.72, 2.47, 'b'], // Navi
    [1.43, 60.24, 2.68, 'w'], // Ruchbah
    [1.907, 63.67, 3.37, 'b'], // Segin
    [3.791, 24.11, 2.87, 'b'], // Alcyone (the Pleiades)
    [3.819, 24.05, 3.62, 'b'], // Atlas
    [3.747, 24.11, 3.7, 'b'], // Electra
    [3.763, 24.37, 3.87, 'b'], // Maia
    [3.773, 23.95, 4.18, 'b'], // Merope
    [3.736, 24.47, 4.3, 'b'], // Taygeta
    [3.136, 40.96, 2.12, 'b'], // Algol
    [3.405, 49.86, 1.79, 'y'], // Mirfak
    [2.065, 42.33, 2.1, 'o'], // Almach
    [0.14, 29.09, 2.06, 'b'], // Alpheratz
    [23.063, 28.08, 2.42, 'r'], // Scheat
    [23.079, 15.21, 2.49, 'b'], // Markab
    [0.221, 15.18, 2.83, 'b'], // Algenib
    [2.12, 23.46, 2.0, 'o'], // Hamal
    [4.33, 15.63, 3.4, 'o'], // the Hyades (Ain)
    [4.477, 15.87, 3.53, 'y'], // the Hyades
    [6.628, 16.4, 1.93, 'w'], // Alhena
    [6.378, -17.96, 1.98, 'b'], // Mirzam
    [7.14, -26.39, 1.84, 'w'], // Wezen
    [20.37, 40.26, 2.23, 'y'], // Sadr
    [19.512, 27.96, 3.05, 'o'], // Albireo
    [17.582, 12.56, 2.08, 'w'], // Rasalhague
    [16.69, 31.6, 2.81, 'y'], // Hercules (zeta)
    [15.578, 26.71, 2.22, 'w'], // Alphecca
    [11.818, 14.57, 2.14, 'w'], // Denebola
    [10.333, 19.84, 2.08, 'o'], // Algieba
  ];
  // a scatter of faint stars (magnitude 3.4 to 4.8) at fixed places, for the dark-adapted sky (decoration, not a catalogue)
  const FAINT = [];
  for (let i = 0; i < 520; i++) {
    const h1 = hash(i * 7 + 3, 977) >>> 0,
      h2 = hash(i * 13 + 5, 331) >>> 0,
      h3 = hash(i * 3 + 11, 71) >>> 0;
    FAINT.push([(h1 % 24000) / 1000, Math.asin(((h2 % 20000) / 10000) - 1) / RAD, 3.4 + (h3 % 140) / 100, 'f']);
  }
  const jd = d => d.getTime() / 864e5 + 2440587.5;
  function lst(d) {
    const gmst = 280.46061837 + 360.98564736629 * (jd(d) - 2451545);
    return (((gmst + LON) % 360) + 360) % 360;
  }
  function altaz(raDeg, dec, d, L) {
    const ha = (L - raDeg) * RAD,
      de = dec * RAD,
      la = LAT * RAD;
    const alt = Math.asin(Math.sin(de) * Math.sin(la) + Math.cos(de) * Math.cos(la) * Math.cos(ha));
    const az = Math.atan2(-Math.sin(ha) * Math.cos(de), Math.cos(la) * Math.sin(de) - Math.sin(la) * Math.cos(de) * Math.cos(ha));
    return [alt / RAD, ((az / RAD) + 360) % 360];
  }
  function eqFromEcl(lon, lat, n) {
    const e = (23.439 - 0.0000004 * n) * RAD,
      l = lon * RAD,
      b = lat * RAD;
    const ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
    const dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
    return [((ra / RAD) + 360) % 360, dec / RAD];
  }
  function sunMoon(d) {
    const n = jd(d) - 2451545;
    const g = (357.528 + 0.9856003 * n) * RAD;
    const sl = (280.46 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) % 360;
    const Lm = 218.316 + 13.176396 * n,
      Mm = (134.963 + 13.064993 * n) * RAD,
      Fm = (93.272 + 13.22935 * n) * RAD;
    const ml = Lm + 6.289 * Math.sin(Mm),
      mb = 5.128 * Math.sin(Fm);
    const elong = (((ml - sl) % 360) + 360) % 360; // 0 new, 180 full
    return { sun: eqFromEcl(sl, 0, n), moon: eqFromEcl(ml, mb, n), elong };
  }

  // ================================================================== THE LOOK-UP PANEL (screen px; whole pixels, flat fills)
  const PANEL = { on: false, stopped: false, t: 0, still: 0, p: 0, done: 0, solvedFrame: 0, stage: 1, open: 0 };
  const T0 = { changed: -1e9 };
  // stand-in: the fight's last pleas, fading on the page-sky (only when the final battle sends the player here)
  const PLEAS = ['STAY. ONE MORE CHAPTER.', "YOU'LL NEVER KNOW HOW IT ENDS.", 'WE WERE SO CLOSE.', "DON'T LOOK UP. LOOK AT ME."];
  function openPanel(stopped) {
    DLG = null;
    PANEL.on = true;
    PANEL.stopped = !!stopped;
    PANEL.t = 0;
    PANEL.still = 0;
    PANEL.p = 0;
    PANEL.done = 0;
    PANEL.stage = drift();
    PANEL.open = frame;
    S().k.looked = 1;
    save();
    for (const hk of D.door.onLookUp)
      try {
        hk(S(), drift());
      } catch (e) {}
  }
  function closePanel() {
    PANEL.on = false;
    PANEL.pleas = null;
    const s = S(),
      long = PANEL.still >= 180;
    // a goodbye that lets you leave, from whoever is down by the water (stage 1 only)
    if (drift() === 1 && long) {
      const who = ['nu', 'ww', 'mo', 'dw'].find(id => here(id) && LINES[id].bye);
      if (who === 'mo') return say([[P.mo.name, LINES.mo.bye()[0]], [P.ch.name, LINES.ch.bye()[0]]]);
      if (who) return say([[P[who].name, LINES[who].bye()[0]]]);
      return say([['', '(Stand-in.) You get up. The brook goes on by.']]);
    }
    s.k.sat = 1;
    save();
  }
  // what the real sky is doing right now, in a few plain words
  function skyWords() {
    if (snowing()) return dark() ? 'Snow coming down out of the dark.' : 'Snow coming down, grey and soft.';
    if (!dark()) return elev() > 0 ? 'Clouds going over, the ordinary way.' : 'The last light, going.';
    const d = skyDate(),
      sm = sunMoon(d),
      ma = altaz(sm.moon[0], sm.moon[1], d, lst(d))[0];
    return ma > 0 && sm.elong > 60 && sm.elong < 300 ? 'The moon, and the stars around it.' : 'Stars. More of them the longer you look.';
  }
  // a person's own recognition of what is real: the page thins, and each one there sees one real thing
  function recognise() {
    const s = S(),
      was = PANEL.stage;
    s.drift = 1;
    s.solved = 1;
    save();
    T0.changed = frame;
    PANEL.on = false;
    PANEL.pleas = null;
    const lines = [];
    lines.push([
      '',
      was >= 5
        ? '(Stand-in.) The page goes thin as tissue, and then it is only the sky. ' + skyWords()
        : '(Stand-in.) You keep looking, and it is only the sky.',
    ]);
    if (was >= 3) lines.push(['', '(Stand-in.) Down by the water, people look up from what they were reading, one at a time.']);
    for (const id of ['ww', 'ch', 'yw', 'nu', 'tpg', 'tpd', 'dw']) if (here(id) && LINES[id].back) lines.push([P[id].name, LINES[id].back()[0]]);
    if (lines.length === (was >= 3 ? 2 : 1)) lines.push(['', '(Stand-in.) Nobody else is out. The brook goes on by, the right way.']);
    lines.push(['', '(Stand-in.) On the end of the bench, the plain book is closed, face down.']);
    for (const hk of D.door.onSolved)
      try {
        hk(s, was);
      } catch (e) {}
    say(lines);
  }
  const anyPress = () => {
    for (const k of ['a', 'b', 'up', 'down', 'left', 'right', 'map', 'menu', 'sky', 'layer']) if (pressed[k]) return k;
    return dirHeld() ? 'dir' : null;
  };
  extendMethod(MODES.walk, 'update', function (next) {
    if (PANEL.on && !DLG) {
      try {
        PANEL.t++;
        const k = PANEL.t > 20 ? anyPress() : null;
        const wrong = PANEL.stage >= 2 && drift() >= 2;
        if (PANEL.done) {
          if (frame - PANEL.done > 150) recognise();
        } else if (k) {
          if (wrong && k === 'a') {
            // the pull: your hands turn the page
            PANEL.p = 0;
            PANEL.still = 0;
            PANEL.turned = frame;
          } else closePanel();
        } else {
          PANEL.still++;
          if (wrong) {
            const need = PANEL.stage >= 5 ? 540 : 300; // nine seconds of stillness at ruin, five below it
            PANEL.p = Math.min(1, PANEL.still / need);
            if (PANEL.p >= 1) PANEL.done = frame;
          }
        }
      } catch (e) {
        note(e);
        PANEL.on = false;
      }
      for (const k in pressed) pressed[k] = false;
      return;
    }
    const r = next.call(this);
    return r;
  });

  // ---- the panel's own drawing
  const SKYC = {
    day: ['#4a7cc8', '#5e8ed2', '#7aa6de', '#a4c4ea'],
    low: ['#3a68b8', '#6a8ccc', '#b8acc0', '#ecc08a'],
    civil: ['#1e2a6a', '#34437e', '#8a607e', '#d88c62'],
    naut: ['#0e1440', '#162058', '#222e68', '#3a3e70'],
    night: ['#05071a', '#080c24', '#0c112e', '#121838'],
    ocDay: ['#8a8e98', '#969aa2', '#a2a6ac', '#b0b4b8'],
    ocNight: ['#221f2a', '#2a2530', '#332c36', '#3e343c'],
  };
  const STARC = { b: ['#c8d8ff', '#7a88b8'], w: ['#f8f8ff', '#9098b8'], y: ['#fff0c0', '#a89878'], o: ['#ffc888', '#a07850'], r: ['#ff9a78', '#a06048'], f: ['#b8bcd8', '#6a7090'] };
  function band() {
    const e = elev(),
      oc = snowing();
    if (oc) return e > -4 ? SKYC.ocDay : SKYC.ocNight;
    return e > 10 ? SKYC.day : e > 0 ? SKYC.low : e > -6 ? SKYC.civil : e > -12 ? SKYC.naut : SKYC.night;
  }
  // block dissolve order: from where you're looking (the middle of the sky) outward, with a little scatter
  const thr = (bx, by, cx, cy, rmax) => 0.62 * Math.min(1, Math.hypot(bx - cx, by - cy) / rmax) + 0.38 * (((hash(bx, by) >>> 0) % 1000) / 1000);
  const LAYER = {}; // prerendered wrongness layers, by stage and size
  function ruinLayer(w, h, hy, brook) {
    const key = 'r' + w + 'x' + h;
    if (LAYER[key]) return LAYER[key];
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    const f = (col, x, y, ww, hh) => {
      g.fillStyle = col;
      g.fillRect(x, y, ww, hh);
    };
    f('#ece2c8', 0, 0, w, h); // the page
    // the underside of the page darkens toward the spine overhead (three flat steps)
    f('#d8ccb0', 0, 0, w, Math.round(h * 0.16));
    f('#c4b494', 0, 0, w, Math.round(h * 0.08));
    // the spine: a stepped dark band across the top, sagging in the middle
    for (let x = 0; x < w; x++) {
      const sag = Math.round(5 + 6 * Math.sin((x / w) * Math.PI));
      f(K, x, 0, 1, sag + 1);
      f('#3a2a24', x, 0, 1, sag);
    }
    // ruled lines and a margin, no letters
    for (let y = 14; y < h; y += 10) f('#8a98c8', 0, y, w, 1);
    f('#c87070', Math.round(w * 0.14), Math.round(h * 0.12), 1, h);
    // the fold where the brook was: the gutter, ink-dark, running down to you
    for (let y = hy + 2; y < h; y++) {
      const t = (y - hy) / (h - hy),
        cx = brook.cx(t),
        hw = Math.round(1 + t * brook.hw * 0.7);
      f('#241e38', cx - hw, y, hw * 2 + 1, 1);
      f('#4a3e5a', cx - hw - 2, y, 2, 1);
      f('#4a3e5a', cx + hw + 1, y, 2, 1);
    }
    // two ribbon bookmarks hanging down out of the spine, ending in notched tails
    for (const [rx, rl] of [
      [Math.round(w * 0.31), Math.round(h * 0.46)],
      [Math.round(w * 0.71), Math.round(h * 0.3)],
    ]) {
      f(K, rx - 1, 6, 7, rl);
      f('#b83a2a', rx, 6, 5, rl - 1);
      f('#d8584a', rx, 6, 1, rl - 1);
      f('#8a2a20', rx + 4, 6, 1, rl - 1);
      f('#ece2c8', rx + 2, 6 + rl - 4, 1, 4); // the notch
    }
    // stacked page edges where the trees were
    for (let i = 0; i < 4; i++) {
      f(i % 2 ? '#f4ecd8' : K, 0, hy - 8 + i * 2, w, 1);
      f(i % 2 ? '#e0d4b8' : '#6a5a48', 0, hy - 7 + i * 2, w, 1);
    }
    return (LAYER[key] = c);
  }
  function pageLinesLayer(w, h, hy) {
    const key = 'l' + w + 'x' + h;
    if (LAYER[key]) return LAYER[key];
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.fillStyle = '#5a6aa8';
    for (let y = 12; y < hy - 10; y += 12) g.fillRect(0, y, w, 1);
    g.fillStyle = '#a05a6a';
    g.fillRect(Math.round(w * 0.14), 0, 1, hy - 10);
    return (LAYER[key] = c);
  }
  function drawPanel() {
    const X0 = 4,
      Y0 = 4,
      W = SW - 8,
      H = SH - 8;
    const hy = Y0 + Math.round(H * (SH > SW ? 0.6 : 0.64)); // the horizon (the tree line's foot)
    const st = PANEL.stage,
      p = PANEL.p,
      wrong = st >= 2 && drift() >= 2;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    // the frame: the game's own blue window edge, then 1 px ink
    R(0, 0, SW, SH, '#f0f0f8');
    R(1, 1, SW - 2, SH - 2, '#1a1c4a');
    R(2, 2, SW - 4, SH - 4, '#2c3a8c');
    R(X0 - 1, Y0 - 1, W + 2, H + 2, K);
    ctx.beginPath();
    ctx.rect(X0, Y0, W, H);
    ctx.clip();
    // --- the sky, in four flat bands
    const B = band(),
      bh = Math.ceil((hy - Y0) / 4);
    for (let i = 0; i < 4; i++) R(X0, Y0 + i * bh, W, bh + 1, B[i]);
    // --- the sky's objects, computed for Antigo at this moment
    const d = skyDate(),
      L = lst(d),
      sm = sunMoon(d);
    const proj = (alt, az) => {
      let da = az - 0; // you look north, upstream, toward Fifth Avenue: Polaris and the Dipper ahead
      if (da > 180) da -= 360;
      if (da < -180) da += 360;
      return [Math.round(X0 + W / 2 + (da / 105) * (W / 2)), Math.round(hy - 10 - (alt / 84) * (hy - 10 - Y0 - 4))];
    };
    const e = elev(),
      oc = snowing();
    const [malt, maz] = altaz(sm.moon[0], sm.moon[1], d, L);
    const illum = (1 - Math.cos(sm.elong * RAD)) / 2;
    const moonUp = malt > 0;
    // how faint a star you can see: twilight, the moon, the town's own lights, and how long you have kept still
    let lim = e > -4 ? -9 : e > -8 ? 0.6 : e > -12 ? 2.0 : 3.0;
    if (e <= -12) lim += Math.min(2.0, PANEL.still / 240); // eyes adjusting: about eight seconds here stands for twenty minutes
    // the moon washes the faint ones out: high and bright hides most; low or thin hides some
    if (moonUp && illum > 0.5) lim = Math.min(lim, malt > 20 ? 3.4 : 4.3);
    else if (moonUp && illum > 0.2) lim = Math.min(lim, 4.5);
    if (oc) lim = -9;
    if (!oc && e < -4) {
      const twk = (i, m) => (m < 1.7 && ((frame >> 3) + i * 7) % 37 === 0 ? 1 : 0);
      const pts = [];
      STARS.concat(FAINT).forEach((s, i) => {
        if (s[2] > lim) return;
        const [alt, az] = altaz(s[0] * 15, s[1], d, L);
        if (alt < 2) return;
        const [sx, sy] = proj(alt, az);
        if (sx < X0 || sx >= X0 + W || sy < Y0 || sy > hy - 6) return;
        pts.push([sx, sy, s[2], s[3], i]);
      });
      // stage 4: every star snapped to a grid and made the same (a written sky), until you have looked long enough
      for (const [sx0, sy0, m, c, i] of pts) {
        let sx = sx0,
          sy = sy0,
          mm = m;
        if (wrong && st === 4 && ((hash(i, 4) >>> 0) % 1000) / 1000 >= p) {
          sx = Math.round(sx0 / 16) * 16 + 6;
          sy = Math.round(sy0 / 16) * 16 + 6;
          mm = 0.4;
        }
        const C = STARC[c] || STARC.w,
          tw = twk(i, mm);
        if (mm < 0.6) {
          R(sx - 1, sy, 3, 1, C[1]);
          R(sx, sy - 1, 1, 3, C[1]);
          R(sx, sy, 1, 1, tw ? C[1] : C[0]);
        } else R(sx, sy, 1, 1, mm < 2.6 ? (tw ? C[1] : C[0]) : C[1]);
      }
      // stage 2: one star too many in Orion's belt (or by the brightest star in view), gone once you have kept still
      if (wrong && st === 2 && p < 0.7) {
        const [a1, z1] = altaz(5.604 * 15, -1.2, d, L),
          [a2, z2] = altaz(5.533 * 15, -0.3, d, L);
        let q = null;
        if (a1 > 2 && a2 > 2) {
          const A = proj(a1, z1),
            Bq = proj(a2, z2);
          q = [Math.round((A[0] + Bq[0]) / 2), Math.round((A[1] + Bq[1]) / 2) - 1];
        } else if (pts.length) {
          const b = pts.slice().sort((u, v) => u[2] - v[2])[0];
          q = [b[0] + 5, b[1] - 3];
        }
        if (q) {
          R(q[0] - 1, q[1], 3, 1, '#d8c8ff');
          R(q[0], q[1] - 1, 1, 3, '#d8c8ff');
          R(q[0], q[1], 1, 1, '#ffffff');
        }
      }
    }
    // the moon (phase from its distance to the sun), flat two tones and 1 px ink
    if (moonUp && !oc) {
      const [mx, my] = proj(malt, maz);
      if (mx > X0 + 6 && mx < X0 + W - 6 && my > Y0 + 6 && my < hy - 8) {
        const r = 5,
          waxing = sm.elong < 180;
        for (let yy = -r - 1; yy <= r + 1; yy++) {
          const half = Math.floor(Math.sqrt(Math.max(0, (r + 0.5) * (r + 0.5) - yy * yy)));
          if (!half) continue;
          R(mx - half - 1, my + yy, half * 2 + 3, 1, K);
        }
        for (let yy = -r; yy <= r; yy++) {
          const half = Math.floor(Math.sqrt(Math.max(0, (r + 0.5) * (r + 0.5) - yy * yy)));
          if (!half) continue;
          R(mx - half, my + yy, half * 2 + 1, 1, '#4a4e6a');
          // the lit part: the terminator at x = half * cos(phase angle)
          const tx = Math.round(half * Math.cos(sm.elong * RAD));
          if (waxing) R(mx + tx, my + yy, half - tx + 1, 1, '#f0ecd4');
          else R(mx - half, my + yy, half + tx + 1, 1, '#f0ecd4');
        }
      }
    }
    // the sun (December: low in the south all day), flat, no ink
    if (!oc && e > -1) {
      const [sal, saz] = altaz(sm.sun[0], sm.sun[1], d, L);
      const [sx, sy] = proj(sal, saz);
      if (sx > X0 && sx < X0 + W && sy < hy) {
        R(sx - 4, sy - 2, 9, 5, '#fff0b8');
        R(sx - 2, sy - 4, 5, 9, '#fff0b8');
        R(sx - 3, sy - 3, 7, 7, '#fff0b8');
        R(sx - 2, sy - 2, 5, 5, '#fffae8');
      }
    }
    // clouds by day (slow, flat, two tones), and falling snow when it is snowing
    if (!oc && e > -2) {
      // stage 2: the clouds hold still (the sky holding its breath); stage 4: they line up in a written row
      const fr = wrong && st === 2 && p < 0.8 ? PANEL.open : frame;
      for (let i = 0; i < 4; i++) {
        let cw = 28 + ((hash(i, 9) >>> 0) % 30),
          cy = Y0 + 10 + ((hash(i, 5) >>> 0) % Math.max(1, hy - Y0 - 50)),
          cx = Math.round((((hash(i, 2) >>> 0) % W) + fr * (0.04 + i * 0.012)) % (W + cw)) + X0 - cw;
        if (wrong && st === 4 && ((hash(i, 14) >>> 0) % 1000) / 1000 >= p) {
          cw = 36;
          cx = X0 + Math.round(W / 8) + Math.round((i * W) / 4) - 18;
          cy = Y0 + 24;
        }
        const cl = e > 4 ? ['#f4f6fa', '#d0d8e4'] : ['#e8c4b4', '#a8889c']; // lit from below at sundown
        R(cx + 4, cy, cw - 8, 3, cl[0]);
        R(cx, cy + 3, cw, 4, cl[0]);
        R(cx + 2, cy + 7, cw - 4, 2, cl[1]);
      }
    }
    // --- the tree line across the far bank (spruce and bare hardwoods; snow in winter, leaves in summer)
    const night = e < -6,
      wint = WINTER(),
      treeF = night ? '#0a0c14' : wint ? '#22382c' : '#2a5a2a',
      treeH = night ? '#141a24' : wint ? '#34503e' : '#3a6a32',
      bare = night ? '#0e1018' : wint ? '#4a4248' : '#3a6a32',
      bareH = night ? '#161822' : wint ? '#5e5660' : '#4a7a3a',
      snowT = night ? '#4a5266' : '#e8eef4';
    R(X0, hy - 7, W, 8, bare); // the low brush along the far bank
    R(X0, hy - 7, W, 1, K);
    let tx = X0 - 6,
      ti = 0;
    while (tx < X0 + W + 6) {
      const hh = (hash(ti, 77) >>> 0) % 100,
        spruce = hh % 3 !== 0,
        th = spruce ? 16 + (hh % 15) : 12 + (hh % 9);
      if (spruce) {
        // a stepped spruce: rows widen every two pixels, a 1 px ink edge, snow on a few boughs
        for (let r = 0; r <= th; r++) {
          const half = Math.floor(r * 0.32) + (r % 5 === 4 ? 1 : 0);
          R(tx - half - 1, hy - th + r - 1, half * 2 + 3, 1, K);
        }
        for (let r = 0; r <= th; r++) {
          const half = Math.floor(r * 0.32) + (r % 5 === 4 ? 1 : 0);
          R(tx - half, hy - th + r, half * 2 + 1, 1, r % 5 === 4 ? treeH : treeF);
          if (wint && r % 5 === 4 && half > 1) R(tx - half, hy - th + r - 1, half, 1, snowT);
        }
        tx += 5 + (hh % 6);
      } else {
        // a bare hardwood: a trunk and a round, twiggy crown
        R(tx, hy - th + 4, 1, th - 4, K);
        const cr = 4 + (hh % 3);
        for (let r = -cr; r <= cr; r++) {
          const half = Math.floor(Math.sqrt(cr * cr - r * r));
          R(tx - half - 1, hy - th + cr + r, half * 2 + 3, 1, K);
          R(tx - half, hy - th + cr + r, half * 2 + 1, 1, r % 2 ? bare : bareH);
        }
        tx += 8 + (hh % 7);
      }
      ti++;
    }
    // a house on the far bank, half behind the trees: one warm window once the light goes (flat, 1 px ink, no glow)
    {
      const hx = X0 + Math.round(W * 0.74),
        hb = hy - 2;
      R(hx - 1, hb - 9, 14, 10, K);
      R(hx, hb - 8, 12, 8, night ? '#1a1c26' : wint ? '#8a7a6a' : '#7a6a5a');
      for (let r = 0; r < 4; r++) R(hx - 2 + r, hb - 13 + r, 16 - r * 2, 1, K); // the roof, stepped
      R(hx + 1, hb - 12, 10, 3, night ? '#14161e' : '#4a3e3a');
      if (wint && !night) R(hx + 1, hb - 12, 10, 1, '#e8eef4');
      R(hx + 3, hb - 7, 6, 5, K);
      R(hx + 4, hb - 6, 4, 2, e < 2 ? '#ffd88a' : '#9ab0c8');
      R(hx + 4, hb - 4, 4, 1, e < 2 ? '#e8a858' : '#7a90a8');
    }
    // --- below the horizon: the far bank, the brook coming down toward you between stone walls, the near banks
    const bot = Y0 + H;
    const brook = { vx: X0 + Math.round(W * 0.46), dx: -Math.round(W * 0.06), hw: Math.round(W * 0.2) };
    const dusk = !night && e < 2;
    const bankA = night ? (wint ? '#343c52' : '#1a2a1e') : dusk ? (wint ? '#b8b8cc' : '#4a6a3a') : wint ? '#e4eaf0' : '#5a8a3a',
      bankB = night ? (wint ? '#2a3044' : '#14221a') : dusk ? (wint ? '#9e9eb8' : '#3a5a2e') : wint ? '#cfd8e2' : '#4a7a32';
    R(X0, hy + 1, W, bot - hy, bankA);
    // a few drifts and tussocks on the banks, nearer ones bigger
    for (let i = 0; i < 26; i++) {
      const t = ((hash(i, 61) >>> 0) % 1000) / 1000,
        yy = Math.round(hy + 3 + t * t * (bot - hy - 6)),
        xx = X0 + ((hash(i, 62) >>> 0) % W),
        ww = 3 + Math.round(t * 14);
      R(xx, yy, ww, 1, bankB);
    }
    const iceC = night ? '#3a4660' : '#c8d8e8',
      waterC = night ? '#0a1222' : '#1e3456',
      rip = night ? '#34466a' : '#7a9ac0',
      wallA = night ? '#3a3632' : '#8a8070',
      wallB = night ? '#4a4640' : '#a8a294';
    const still = st >= 2 && drift() >= 2 && st !== 4 && !(wrong && p >= 1);
    const flow = wrong && st === 4 && p < 0.7 ? 1 : -1; // it comes toward you (you face upstream); stage 4: it runs away, uphill, the wrong way
    const bcx = (y, t) => Math.round(brook.vx + t * brook.dx + Math.sin(t * 7.5 + 0.6) * (2 + t * 26)); // it bends, the way it does
    for (let y = hy + 1; y < bot; y++) {
      const t = (y - hy) / (bot - hy),
        cx = bcx(y, t),
        hw = Math.round(1 + t * brook.hw);
      const wt = Math.max(1, Math.round(1 + t * 5)); // the stone walls, wider as they come near
      R(cx - hw - wt, y, wt, 1, wallA);
      R(cx + hw + 1, y, wt, 1, wallA);
      if ((y + Math.round(t * 40)) % 4 === 0) {
        R(cx - hw - wt, y, wt, 1, wallB);
        R(cx + hw + 1, y, wt, 1, wallB);
      }
      R(cx - hw - wt - 1, y, 1, 1, K);
      R(cx + hw + wt + 1, y, 1, 1, K);
      const open = FROZEN() ? Math.max(0, Math.round(hw * 0.5)) : hw;
      if (FROZEN()) R(cx - hw, y, hw * 2 + 1, 1, iceC);
      R(cx - open, y, open * 2 + 1, 1, waterC);
      // ripples run away from you, downstream, south (stage 2 holds still; stage 4 runs back)
      if (!still) {
        const ph = Math.floor(frame / 6) * flow;
        const rr = (((Math.round(Math.log(1 + t * 9) * 26) + ph) % 9) + 9) % 9;
        if (rr === 0 && open > 2) R(cx - Math.round(open * 0.5), y, Math.max(1, Math.round(open * 0.4)), 1, rip);
      }
    }
    const by = bot - Math.round(H * 0.12),
      bx = X0 + W - Math.round(W * 0.36);
    // --- the wrongness, thinning block by block while you keep still
    if (wrong && (st === 3 || st === 5)) {
      const lay = st === 5 ? ruinLayer(W, H, hy - Y0, { hw: brook.hw, cx: t => bcx(0, t) - X0 }) : pageLinesLayer(W, H, hy - Y0);
      const bs = 6,
        cx = W / 2,
        cy = (hy - Y0) * 0.45,
        rmax = Math.hypot(W, H) * 0.6;
      const maxY = st === 5 ? H : hy - Y0;
      if (p <= 0) ctx.drawImage(lay, 0, 0, W, maxY, X0, Y0, W, maxY);
      else
        for (let y = 0; y < maxY; y += bs)
          for (let x = 0; x < W; x += bs) {
            if (thr(x / bs, y / bs, cx / bs, cy / bs, rmax / bs) < p) continue;
            const ww = Math.min(bs, W - x),
              hh = Math.min(bs, maxY - y);
            ctx.drawImage(lay, x, y, ww, hh, X0 + x, Y0 + y, ww, hh);
          }
      if (st === 5) {
        // paper scraps coming down where snow should
        const n = Math.round(46 * (1 - p));
        for (let i = 0; i < n; i++) {
          const sx = X0 + (((hash(i, 21) >>> 0) % W) + Math.round(Math.sin(frame / 40 + i) * 4));
          const sy = Y0 + (((hash(i, 22) >>> 0) % H) + Math.floor(frame * (0.3 + (i % 5) * 0.08))) % H;
          R(sx - 1, sy - 1, 6, 5, K);
          R(sx, sy, 4, 3, '#f4f0e4');
          R(sx, sy + 1, 4, 1, '#7a6a9a');
        }
      }
    }
    const foreground = () => {
    // --- the foreground: the end of the bench, and what lies on it
    R(bx - 1, by - 1, X0 + W - bx + 1, bot - by + 1, K);
    const WD = night ? ['#4a3222', '#3a2618', '#2a1a10', '#5a3e2a'] : ['#a87448', '#8a5a34', '#6a4428', '#c89060'];
    R(bx, by, X0 + W - bx, Math.round((bot - by) * 0.45), WD[0]);
    R(bx, by + Math.round((bot - by) * 0.45), X0 + W - bx, bot - by, WD[1]);
    for (let x = bx + 10; x < X0 + W; x += 14) R(x, by, 1, bot - by, WD[2]);
    R(bx, by, X0 + W - bx, 1, WD[3]);
    if (SNOWY() && !PANEL.stopped) R(bx + 40, by, 30, 1, night ? '#4a5266' : '#f4f6fa');
    // the plain book: closed, plain cloth (stage 1), face down once it has been put down
    if (drift() < 5) {
      const kx = bx + 14,
        ky = by - 6;
      R(kx - 1, ky - 1, 24, 10, K);
      R(kx, ky, 22, 8, drift() >= 2 ? '#7a6a5a' : '#6a7a6a');
      R(kx, ky + 6, 22, 2, '#e8e0c8');
      R(kx, ky, 22, 1, drift() >= 2 ? '#9a8a7a' : '#8a9a8a');
      if (drift() >= 3) R(kx - 2, ky - 2, 26, 1, '#fff8d8'); // a light that comes from nowhere
    }
    // her library book, face down and open, keeping her place (when she has put it down to look)
    if (here('nu') && dark() && drift() === 1) {
      const kx = bx + 44,
        ky = by - 7;
      R(kx + 4, ky - 1, 6, 1, K);
      R(kx + 2, ky, 10, 1, K);
      R(kx, ky + 1, 14, 1, K);
      R(kx - 1, ky + 2, 16, 6, K);
      R(kx + 3, ky, 8, 1, '#b83a2a');
      R(kx + 1, ky + 1, 12, 1, '#b83a2a');
      R(kx, ky + 2, 14, 4, '#9a2a20');
      R(kx, ky + 6, 14, 1, '#e8e0c8');
    }
    };
    foreground();
    // the fight's last pleas, written on the underside of the page, fading as it thins (ruin only, after the battle)
    if (PANEL.pleas && wrong && st === 5 && p < 0.5) {
      ctx.font = SMALL;
      const n = PANEL.pleas.length,
        k = Math.floor(PANEL.t / 150) % n,
        line = PANEL.pleas[k],
        ty = hy + 14 + 12 * (k % 2); // low on the page, where it thins last
      const tw = Math.ceil(ctx.measureText(line).width);
      if (p < 0.25) R(X0 + Math.round(W / 2) - Math.ceil(tw / 2) - 3, ty - 2, tw + 6, 10, '#ece2c8');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = p < 0.25 ? '#3a2a24' : '#8a7a68'; // two flat steps, then gone
      ctx.fillText(line, X0 + Math.round(W / 2), ty);
    }
    // a page turning (you pressed A): one stepped flap sweeping across, for a moment
    if (PANEL.turned && frame - PANEL.turned < 18) {
      const k = (frame - PANEL.turned) / 18,
        fx = Math.round(X0 + W * (1 - k));
      R(fx - 1, Y0, 3, H, K);
      R(fx + 2, Y0, Math.round(W * 0.08), H, '#ece2c8');
    }
    // falling snow, flat 2 px flakes (when it is snowing in town)
    if (oc && SNOWY()) {
      for (let i = 0; i < 60; i++) {
        const sx = X0 + (((hash(i, 31) >>> 0) % W) + Math.round(Math.sin(frame / 50 + i) * 5));
        const sy = Y0 + (((hash(i, 32) >>> 0) % H) + Math.floor(frame * (0.25 + (i % 4) * 0.1))) % H;
        R(sx, sy, 2, 2, '#f4f6fa');
      }
    }
    ctx.restore();
    // the only words on the panel: how to get up (for a moment), and, after "Stop here for now", what was saved
    ctx.font = SMALL;
    if (PANEL.t < 200) {
      const hint = wrong ? (IS_T() ? 'A: TURN THE PAGE   B: GET UP' : 'Z: TURN THE PAGE   X: GET UP') : IS_T() ? 'A OR B: GET UP' : 'ANY KEY: GET UP';
      const hw = Math.ceil(ctx.measureText(hint).width);
      R(SW - hw - 12, SH - 16, hw + 8, 11, '#141850');
      txt(hint, SW - 8, SH - 14, '#c8c8e8', 'right', SMALL);
    }
    if (PANEL.stopped) {
      const s2 = 'SAVED, ON THE BENCH BY SPRING BROOK';
      const hw = Math.ceil(ctx.measureText(s2).width);
      R(8, SH - 16, hw + 8, 11, '#141850');
      txt(s2, 12, SH - 14, '#c8c8e8', 'left', SMALL);
    }
  }
  const IS_T = () => typeof IS_TOUCH !== 'undefined' && IS_TOUCH;
  extendMethod(MODES.walk, 'draw', function (next) {
    const r = next.call(this);
    if (PANEL.on) {
      try {
        drawPanel();
      } catch (e) {
        note(e);
        PANEL.on = false;
      }
      if (DLG && typeof dlgDraw === 'function') dlgDraw();
    }
    return r;
  });

  // ================================================================== THE PLACE IN TOWN (world art; whole pixels, flat fills)
  const m = v => Math.round(v * PM);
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
  // the open water down the middle of the brook (moving water freezes last), and its ripples running downstream
  const LEAD = [];
  for (let y = 1000; y <= 1040; y++) for (let x = 812; x <= 850; x++) if (tAt(x, y) === TL.WATER) LEAD.push([x, y]);
  extend('drawStreets', function (next) {
    next();
    try {
      if (typeof G === 'undefined' || !G || G.inside || mode !== 'walk') return;
      if (camX > 860 || camX + SW / T < 806 || camY > 1046 || camY + SH / T < 994) return;
      const X = x => Math.round((x - camX) * T),
        Y = y => Math.round((y - camY) * T),
        n = drift();
      // ruin: the valley is the page; the brook runs in its fold
      if (n >= 5) {
        for (let y = 1000; y <= 1036; y++)
          for (let x = 808; x <= 858; x++) {
            const dd = brookDist(x + 0.5, y + 0.5);
            if (dd > 14 || tAt(x, y) === TL.WATER || bAt(x, y) || tAt(x, y) === TL.ROAD || tAt(x, y) === TL.MAJOR) continue;
            const sx = X(x),
              sy = Y(y);
            F('#ece2c8', sx, sy, T, T);
            F('#8a98c8', sx, sy + 10, T, 1);
            F('#8a98c8', sx, sy + 26, T, 1);
            if (dd > 12.8) {
              // stacked page edges at the outer border
              F(K, sx, sy + 4, T, 1);
              F('#f4ecd8', sx, sy + 6, T, 1);
              F(K, sx, sy + 8, T, 1);
            }
          }
      }
      // the brook: open water down the middle in winter, ripples always (still at 2, backward at 4, the gutter at 5)
      const ph = Math.floor(frame / 8);
      for (const [x, y] of LEAD) {
        const sx = X(x),
          sy = Y(y);
        if (sx < -T || sy < -T || sx > SW + T || sy > SH + T) continue;
        if (n >= 5) {
          F('#241e38', sx, sy, T, T);
          F('#4a3e5a', sx, sy + 8, T, 1);
          F('#4a3e5a', sx, sy + 20, T, 1);
          continue;
        }
        if (FROZEN()) {
          F(K, sx + 9, sy, 1, T);
          F(K, sx + 22, sy, 1, T);
          F(n === 2 ? '#7aa0d0' : '#1e3456', sx + 10, sy, 12, T);
        }
        if (n !== 2) {
          const dir = n === 4 ? -1 : 1; // the brook runs south; at stage 4 it runs back up toward Fifth Avenue
          for (let k = 0; k < 3; k++) {
            const yy = ((((k * 11 + ph * dir) % T) + T) % T) | 0;
            F(n === 4 ? '#c8a0e0' : '#8ab0d8', sx + 12 + ((k * 5) % 7), sy + yy, 3, 1);
          }
        }
      }
    } catch (e) {
      note(e);
    }
  });
  // the bench: a park bench facing south, downstream along the water, seen the way the game draws things (from the front and above)
  function drawBench() {
    const x0 = Math.round(BENCH[0][0] * T) + 4,
      w = T * 2 - 8,
      yb = Math.round((BENCH[0][1] + 1) * T) - 2,
      n = drift();
    F('rgba(0,0,0,.22)', x0 + 2, yb - 3, w - 4, 5); // the game's own ground shadow convention
    // seen from behind (it faces north, away from the camera): the seat beyond, the back nearer, legs below
    F(K, x0 - 1, yb - 25, w + 2, 8);
    F('#a87448', x0, yb - 24, w, 6);
    F('#c89060', x0, yb - 24, w, 1);
    F('#8a5a34', x0, yb - 21, w, 1);
    if (SNOWY()) F('#f4f6fa', x0 + 18, yb - 24, w - 20, 1);
    for (const lx of [x0 + 3, x0 + w - 7]) {
      F(K, lx, yb - 8, 4, 8);
      F('#3a3a3a', lx + 1, yb - 7, 2, 6);
    }
    for (const lx of [x0 + 2, x0 + w - 5]) {
      F(K, lx, yb - 18, 4, 12);
      F('#6a4428', lx + 1, yb - 17, 2, 10);
    }
    for (const [yy, hh] of [
      [yb - 17, 5],
      [yb - 10, 5],
    ]) {
      F(K, x0, yy, w, hh);
      F('#8a5a34', x0 + 1, yy + 1, w - 2, hh - 2);
      F('#a87448', x0 + 1, yy + 1, w - 2, 1);
    }
    if (SNOWY()) F('#f4f6fa', x0 + 1, yb - 17, w - 2, 1); // a little snow on the top rail
    // the plain book, lying closed on the west end of the seat (the water's end)
    if (n < 5) {
      const bx = x0 + 4,
        by = yb - 29;
      F(K, bx - 1, by - 1, 16, 8);
      F(n >= 2 ? '#7a6a5a' : '#6a7a6a', bx, by, 14, 4);
      F(n >= 2 ? '#9a8a7a' : '#8a9a8a', bx, by, 14, 1);
      F('#e8e0c8', bx, by + 4, 14, 2); // the page edges
      if (n >= 3) {
        // stage 3 and 4: it glows (a flat lit rim, no alpha)
        F('#fff8d8', bx - 3, by - 3, 20, 1);
        F('#fff8d8', bx - 3, by + 8, 20, 1);
        F('#fff8d8', bx - 3, by - 3, 1, 12);
        F('#fff8d8', bx + 16, by - 3, 1, 12);
      }
      for (const fn of D.door.drawHooks)
        try {
          fn(bx, by);
        } catch (e) {}
    }
    // her library book, face down on the east end, open at her place (after dark, while she looks up)
    if (here('nu') && dark() && n === 1) {
      const kx = x0 + w - 18,
        ky = yb - 30;
      F(K, kx + 4, ky - 1, 6, 1);
      F(K, kx + 2, ky, 10, 1);
      F(K, kx, ky + 1, 14, 1);
      F(K, kx - 1, ky + 2, 16, 6);
      F('#b83a2a', kx + 4, ky, 6, 1);
      F('#b83a2a', kx + 2, ky + 1, 10, 1);
      F('#9a2a20', kx, ky + 2, 14, 4);
      F('#e8e0c8', kx, ky + 6, 14, 1);
    }
  }
  // small things people hold, all 1 px ink and flat tones
  function drawHeld(id, x, y, dir) {
    const n = drift();
    if (n >= 3 && id !== 'ch') {
      // everyone has a book open now (stage 3 and up; at ruin the pages give the only light)
      F(K, x - 7, y - 21, 14, 8);
      F(n >= 5 ? '#fff8d8' : '#ece2c8', x - 6, y - 20, 12, 6);
      F('#8a98c8', x - 5, y - 18, 4, 1);
      F('#8a98c8', x + 1, y - 18, 4, 1);
      F(K, x, y - 20, 1, 6);
      return;
    }
    if (n >= 5) return;
    if (id === 'nu' && !dark()) {
      F(K, x - 6, y - 21, 12, 8); // her library book, open, reading
      F('#e8e0c8', x - 5, y - 20, 10, 6);
      F('#b83a2a', x - 6, y - 14, 12, 1);
    }
    if (id === 'nu' && dark()) {
      F(K, x + 5, y - 15, 3, 8); // the flashlight, switched off
      F('#6a6a72', x + 6, y - 14, 1, 6);
    }
    if (id === 'tpg') {
      // the cardboard tube, raised toward Orion
      F(K, x + 3, y - 30, 5, 12);
      F('#c8a070', x + 4, y - 29, 3, 10);
    }
    if (id === 'tpd') {
      F(K, x - 9, y - 20, 8, 10); // a clipboard with the chart
      F('#e8e0c8', x - 8, y - 19, 6, 8);
      F('#3a3a5a', x - 7, y - 17, 4, 1);
    }
    if (id === 'ww' && dir === 'left') {
      F(K, x - 9, y - 4, 2, 4); // his boots at the wall's edge; he leans on nothing
    }
  }
  // the dog, smelling the same post (code-drawn: 1 px ink, three tones)
  function drawDog(x, y) {
    const sniff = (frame >> 4) % 6 < 4 ? 1 : 0;
    F(K, x - 9, y - 9, 16, 7);
    F('#8a5a34', x - 8, y - 8, 14, 5);
    F('#a87448', x - 8, y - 8, 14, 1);
    F(K, x - 12, y - 10 + sniff * 2, 5, 5); // head, down to the post
    F('#8a5a34', x - 11, y - 9 + sniff * 2, 3, 3);
    F(K, x + 5, y - 12, 2, 4); // tail
    for (const lx of [x - 7, x - 3, x + 1, x + 4]) F(K, lx, y - 3, 2, 3);
    // the post
    F(K, x - 17, y - 16, 5, 16);
    F('#7a5434', x - 16, y - 15, 3, 14);
    F('#9a7454', x - 16, y - 15, 1, 14);
  }
  function drawPerson(id) {
    const L = LIVE[id],
      sh = P[id].sh,
      pk = pick(WINTER() ? sh[0] : sh[1], sh[2]);
    const x = Math.round((L.x + 0.5) * T),
      y = Math.round((L.y + 1) * T);
    groundMark(x, y);
    let dir = frame - (L.faced || -1e9) < 240 ? L.dir : P[id].dir;
    const n = drift();
    if (n >= 3) dir = 'down'; // reading, head down, toward their book
    if (id === 'nu' && n === 1 && !(frame - (L.faced || -1e9) < 240)) dir = dark() ? 'up' : 'left';
    if (pk) tfsDraw(pk, x, y, dir, (frame >> 6) % 9 === 0 ? 3 : 0);
    drawHeld(id, x, y, dir);
    if (id === 'dw' && n < 5) drawDog(x, y + T);
  }
  const PEOPLE = Object.keys(P);
  extend('visibleProps', function (next) {
    const v = next();
    try {
      if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return v;
      const cx = camX + SW / T / 2,
        cy = camY + SH / T / 2;
      if (!nearPark(cx, cy)) return v;
      const add = [{ k: 'r14a', bench: 1, x: BENCH[0][0] + 1, y: BENCH[0][1] + 0.98 }];
      for (const id of PEOPLE) if (here(id)) add.push({ k: 'r14a', who: id, x: LIVE[id].x + 0.5, y: LIVE[id].y + 1 });
      return v.concat(add).sort((a, b) => a.y - b.y);
    } catch (e) {
      note(e);
      return v;
    }
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r14a') return next(p);
    try {
      if (p.bench) return drawBench();
      if (p.who) return drawPerson(p.who);
    } catch (e) {
      note(e);
    }
  });
  // ruin: paper coming down over the valley instead of snow (screen px, under the night, over everything else)
  extend('drawTownLabels', function (next, cx, cy) {
    try {
      if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && drift() >= 5 && nearPark(camX + SW / T / 2, camY + SH / T / 2) && !PANEL.on) {
        for (let i = 0; i < 40; i++) {
          const sx = ((hash(i, 41) >>> 0) % SW) + Math.round(Math.sin(frame / 45 + i) * 6);
          const sy = (((hash(i, 42) >>> 0) % SH) + Math.floor(frame * (0.35 + (i % 5) * 0.07))) % SH;
          F(K, sx - 1, sy - 1, 7, 5);
          F('#f4f0e4', sx, sy, 5, 3);
          F('#7a6a9a', sx, sy + 1, 5, 1);
        }
      }
    } catch (e) {
      note(e);
    }
    next(cx, cy);
  });

  // ================================================================== LOOKING AND TALKING (A)
  function personAt(x, y) {
    for (const id of PEOPLE) if (here(id) && LIVE[id].x === x && LIVE[id].y === y) return id;
    return null;
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && !PANEL.on) {
      try {
        if (nearPark(G.x, G.y)) {
          const id = personAt(x, y);
          if (id) return talk(id);
          if (x === BOOKC[0] && y === BOOKC[1]) return bookLook();
          if (inC(BENCH, x, y)) return benchLook();
        }
      } catch (e) {
        note(e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && nearPark(G.x, G.y)) {
      const [dx, dy] = DIRS[dir],
        tx = G.x + dx,
        ty = G.y + dy;
      if (personAt(tx, ty) || inC(BENCH, tx, ty)) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });
  // the town's wandering townsfolk keep clear of the bench and its people (flag only; everyone else in town is untouched)
  if (typeof tfOut === 'function')
    extend('tfOut', function (next, n) {
      if (n && n.x >= 825 && n.x <= 839 && n.y >= 1013 && n.y <= 1025) return false;
      return next(n);
    });

  // ================================================================== THE DOOR FOR THE STORIES SIDE
  Object.assign(D, {
    state: S,
    clock,
    place: 'Peaceful Valley Park, east bank of Spring Brook (the bench between the stone wall and the Springbrook Trail)',
    bench: BENCH.map(c => c.slice()), // the bench's two cells (walking cells); A on either looks at it
    book: BOOKC.slice(), // where the plain book sits: the north end of the seat; A on that cell looks at it
    stand: { x: STAND[0], y: STAND[1], dir: 'down' }, // where the player stands to sit and look up
    // put the player at the bench (after the final battle, say), optionally at a drift stage, optionally already looking up
    arrive(o) {
      o = o || {};
      try {
        if (typeof G === 'undefined' || !G) G = newGame(); // standalone (a test fight with no game loaded)
        // the battle's last pleas carry over onto the page-sky (optional: o.from from the Stories side, or o.pleas)
        PANEL.pleas = Array.isArray(o.pleas) && o.pleas.length ? o.pleas.slice(0, 4).map(String) : o.from ? PLEAS : null;
        if (o.drift) D.drift = o.drift;
        DLG = null;
        if (typeof G !== 'undefined' && G) {
          G.inside = null;
          G.x = STAND[0];
          G.y = STAND[1];
          G.dir = 'down';
        }
        if (mode !== 'walk') setMode('walk');
        if (o.look) openPanel(!!o.stopped);
      } catch (e) {
        note(e);
      }
    },
    lookUp: stopped => {
      PANEL.pleas = null;
      openPanel(!!stopped);
    },
    panel: PANEL,
    door: {
      bookHooks: [], // fn(state, drift) -> lines to replace the plain book's look
      drawHooks: [], // fn(x, y) world px: draw over the plain book on the bench
      onLookUp: [], // fn(state, drift) when the player sits and looks up
      onSolved: [], // fn(state, fromStage) when the place has come back to stage 1
    },
    _dbg: { P, LIVE, here, talk, bookLook, benchLook, openBook, recognise, drawPanel, skyDate, sunMoon, altaz, lst, STARS },
  });
  // live getters (Object.assign would copy their values once)
  Object.defineProperty(D, 'drift', {
    get: () => drift(),
    set: v => {
      const s = S();
      s.drift = Math.max(1, Math.min(5, v | 0));
      if (s.drift > 1) s.solved = 0;
      save();
    },
  });
  Object.defineProperty(D, 'solved', { get: () => !!S().solved });
  return D;
})();
