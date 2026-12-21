'use strict';
// =====================================================================
//  DRAFT r16-story-shadow · "The page of blanks" (game bots, round 16, Stories, Dec 19, 2026)
//  The complete-the-collection pull (addiction-research rule 14), on Daimon's side of the line, made physical in town.
//  Hidden: loads only with ?draft=r16-story-shadow. It never touches the public Bestiary or the map legend.
//  EVERY LINE OF STORY, NPC, VOICE AND BATTLE TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE. Dialog-box lines
//  carry "(Stand-in.)", which the game strips in view; battle lines can't carry it on screen, so they sit under
//  /* STAND-IN */ comments and are all listed in r16-story-shadow.md. THE PAGE OF BLANKS is a working title.
//
//  1. THE PLACE (real, public). Kingsbury Park, the pocket park on the south side of Fifth Avenue just before Superior
//     (the gap between 715 and 705 Fifth): a public spot with no building behind it, on the walk east from the Fig Tree.
//     From the Fifth sidewalk you see the page; from the north side, blank slips of paper blowing across Fifth.
//  2. THE PERSON (invented). An old man in a long coat with a pencil and a page taller than he is, ticking off everything
//     that passes ("Pigeon. Got it."). He has been there since fall, at every hour. His name is said once, at the end.
//  3. THE TOWN AROUND HIM (invented, unnamed; the widest voices). Eight people in and by the little park in the daytime, each on their
//     own errand, each in their own words and tradition. Nobody is asked the same question, nothing they say is counted,
//     kept or used as a weapon: you just meet them.
//  4. THE FIGHT (a rule you read). The page holds up one blank at a time.
//       First: something here, now (a cardinal, the plow, your breath): STAY WITH IT. Something true (where the town's
//       name came from): GO READ IT, where it is kept, in person. TICK IT OFF and STRIKE always feed it.
//       Then the rule turns: the page has only him left. Read him, not the page. Pencil up: STAND WITH HIM. Staring at
//       the last box: LISTEN. The last box stays blank whatever anybody says.
//     LEAVE is first in every menu and always works. Integrated, not destroyed: the page folds to a pocket notebook with
//     one box still empty in it, and he goes for his ride.
//  5. THE DOORS. World: handed back at the little park on Fifth; afterwards he stands there watching one bird. Daimon: an unnumbered
//     square of stiff paper with one empty box drawn on it. Hooks: window.DRAFT_R16_STORY_SHADOW.
//  RULES KEPT: never saves while it runs (saveGame is held); party, bag and levels put back; draft state only in
//  localStorage 'unwritten-draft-r16-story-shadow', tied to G.started; no counts, totals, ranks or blanks for the player to fill.
//  No new image files: all art is code on whole pixels, 1 px #1a1410 ink, flat tones; stills drawn at 1:1 and shown at 2x.
// =====================================================================
const DRAFT_R16SS = (() => {
  if (typeof extend !== 'function' || typeof MODES === 'undefined' || !MODES.walk || typeof battleStart !== 'function' || typeof solidM !== 'function') return null;
  const ID = 'r16-story-shadow',
    LK = 'unwritten-draft-r16-story-shadow',
    K = '#1a1410';
  const SI = s => (/Stand-in/.test(s) ? s : s + ' (Stand-in.)');
  const sa = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', SI(l)] : [l[0], SI(l[1])])), then);
  const qa = (prompt, opts) => ask(SI(prompt), opts);
  const Q = new URLSearchParams(location.search);
  const D = { err: '' };
  const note = e => (D.err = String(e && e.stack ? e.stack : e));
  const shuffle = a => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const any = a => a[Math.floor(Math.random() * a.length)];

  // ================================================================== GEOMETRY (walking cells; Kingsbury Park, 781-784 x 962-970)
  const PAGE = [
    [781, 964],
    [782, 964],
  ]; // the page stands on its torn edge in the middle of the little park, against nothing
  const MAN = [783, 965]; // he stands beside it, facing it
  const STAND = [782, 963]; // the park's front, from the Fifth sidewalk side
  const HAND = { place: 'Kingsbury Park, the pocket park on the south side of Fifth Avenue, Antigo', x: 783, y: 962, dir: 'down' };
  const near = (x, y) => x >= 756 && x <= 806 && y >= 946 && y <= 978;
  const PARK = [778, 961, 788, 970]; // where the town's wanderers give him room (the park and its stretch of sidewalk)
  const inC = (L, x, y) => L.some(c => c[0] === x && c[1] === y);

  // ================================================================== STATE (own key, tied to the save; never in the save)
  const blank = () => ({ talks: {}, man: 0, solved: 0, lost: 0, left: 0, card: 0, read: {} });
  let ST = null;
  const saveId = () => (typeof G !== 'undefined' && G && G.started ? String(G.started) : null);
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
    return ST;
  }
  function save() {
    if (RUN.temp || RUN.sim) return;
    try {
      localStorage.setItem(LK, JSON.stringify(S()));
    } catch (e) {}
  }

  // ================================================================== THE CLOCK (people only; the page never waits on it)
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
  if (HOUR_FIX !== null && !Q.has('sun') && typeof sunElevation === 'function' && typeof SKY !== 'undefined') {
    try {
      const n = new Date();
      SKY.sunFix = sunElevation(new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 0, 0) + (HOUR_FIX + 6) * 3600e3));
      SKY.next = 0;
      skyUpdate();
    } catch (e) {}
  }
  function hr() {
    if (HOUR_FIX !== null) return HOUR_FIX;
    try {
      return antigoNow().hr;
    } catch (e) {
      const d = new Date();
      return d.getHours() + d.getMinutes() / 60;
    }
  }
  const SNOWY = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : typeof SKY !== 'undefined' && SKY.phase === 'snow');
  const daytime = () => hr() >= 8 && hr() < 18.5;

  // ================================================================== WHAT YOU REALLY READ (read-only; never the save)
  // The museum doesn't record which page you read, so while the flag is on the draft notices, in its own key, when the
  // museum shows you one of the true things the page asks for. The cabin also counts if the game's own record says you
  // looked at it (G.seen, read only). Nothing is shown, counted or kept on screen: the answer just carries further.
  const READS = [
    ['WHERE THE NAME CAME FROM', /received its name from Nequi-Antigo-Seebeh/],
    ['WHERE THE SURVEY STARTED', /began his first survey/],
    ['WHEN THE OLD LIBRARY OPENED', /opened (on November 7, )?(in )?1905/],
    ['THE FIRST HOUSE', /DELEGLISE CABIN · built in 1878|The Deleglise cabin, built in 1878/],
  ];
  extend('say', function (next, lines, then) {
    try {
      if (!RUN.on && Array.isArray(lines) && typeof G !== 'undefined' && G) {
        const txt_ = lines.map(l => (Array.isArray(l) ? l[1] : l)).join(' ');
        for (const [cap, re] of READS)
          if (re.test(txt_) && !S().read[cap]) {
            S().read[cap] = 1;
            save();
          }
      }
    } catch (e) {}
    return next(lines, then);
  });
  function readIt(cap) {
    try {
      if (RUN.sim) return !!(RUN.simRead && RUN.simRead[cap]);
      if (S().read && S().read[cap]) return true;
      if (cap === 'THE FIRST HOUSE' && typeof MUS_CABIN !== 'undefined' && MUS_CABIN && G && G.seen && G.seen[MUS_CABIN.id]) return true;
    } catch (e) {}
    return false;
  }

  // ================================================================== THE TOWN AROUND HIM (invented, unnamed; STAND-IN)
  // Each on their own errand, each in their own words. Nobody is asked anything; nothing here is counted or kept.
  // sh: [winter sheet, other seasons sheet, variant] from the game's own townsfolk sheets
  /* STAND-IN */
  const P = {
    gm: {
      name: 'A grandmother with large-print books',
      at: [778, 961],
      dir: 'right',
      sh: ['winter_ew', 'elder_w', 0],
      first: ['Large print. Mysteries. I’ve read most of them twice and I still don’t remember who did it. That’s the nice part of eighty.'],
      second: [
        'See these? My mother’s rosary. The same beads every morning since I was nine.',
        'She moves one bead along with her thumb, and waits for the light to change before she moves the next.',
        'That man by the paper thing used to sit in the back at the eight o’clock. Now he stands out here and writes down who walks by.',
      ],
      after: ['Mind the ice by the curb. It doesn’t care how old you are.'],
    },
    fa: {
      name: 'A retired farmer, waiting',
      at: [780, 968],
      dir: 'up',
      sh: ['winter_em', 'farmer', 0],
      first: ['I’m his ride. Been his ride since his truck quit. I’ll wait.'],
      second: [
        'Pastor read a verse at the fall dinner once, and the whole hall laughed, it was so true: “the eye is not satisfied with seeing, nor the ear filled with hearing.” Ecclesiastes.',
        'Forty years I farmed. In December I still drive out and stand at the edge of the field a while. Nothing to do out there. I stand there.',
        'His wife could name every bird on the line. He’d just nod. He never wrote one down, back then.',
      ],
      after: ['I’ll wait. Waiting’s half of farming.'],
      solved: ['Took him for coffee yesterday. He talked the whole way about a little brown bird going round a tree.'],
    },
    jw: {
      name: 'A woman with a library bag',
      at: [787, 961],
      dir: 'left',
      sh: ['winter_w', 'townwoman', 2],
      first: ['Three cookbooks and a book about bees. I don’t keep bees. I like knowing somebody does.'],
      second: [
        'In the Ethics of the Fathers, Ben Zoma asks: who is rich? And he answers: the one who is glad of his portion.',
        'My portion today is bees. Tomorrow, soup.',
        'I brought him soup in the fall. He wrote down that I brought soup. He didn’t eat it.',
      ],
      after: ['Shabbat’s Friday. I’ll be home before sundown with the candles out on the table.'],
    },
    mf: {
      name: 'A father and his little girl',
      at: [784, 969],
      dir: 'up',
      sh: ['winter_m', 'townsman', 0],
      first: ['She’s catching snowflakes on her mitten and naming them. That one’s Bob, apparently.'],
      second: [
        'The Prophet, peace be upon him, said riches aren’t having a lot of things. Real riches are a heart that’s content.',
        'I tell myself that in the store when she wants everything. Then I tell her. Then she wants everything anyway. She’s four.',
        '...Bob melted. She’s okay about it. She’s naming the next one.',
      ],
      after: ['Say bye to the snow, habibti. ...She says bye.'],
    },
    ev: {
      name: 'A woman carrying a hotdish',
      at: [775, 961],
      dir: 'right',
      sh: ['winter_w', 'townwoman', 0],
      first: ['Tater tot hotdish for the family on Fourth. New baby. We’ve got a meal train going.'],
      second: [
        'Jesus said, “For where your treasure is, there will your heart be also.” Matthew six.',
        'So my treasure’s in a nine-by-thirteen, I guess. You can’t hoard hotdish. It goes cold.',
        'I’d put that man on our prayer list if I knew his last name. He’s been out here every day since the leaves came down.',
      ],
      after: ['Gotta run. Hotdish waits for no one.'],
    },
    bu: {
      name: 'A man returning a book late',
      at: [780, 962],
      dir: 'down',
      sh: ['winter_m', 'townsman', 2],
      first: ['I’m bringing this back a week late. I read it slowly on purpose.'],
      second: [
        'There’s an old translation of the Dhammapada I like. One line: “There is no satisfying lusts, even by a shower of gold pieces.”',
        'He turns the book over in his hands, opens it to a dog-eared page, reads a line to himself, and closes it again.',
      ],
      after: ['Late is fine. They’re still glad when it comes back.'],
    },
    bd: {
      name: 'A woman with binoculars',
      at: [784, 963],
      dir: 'left',
      sh: ['winter_w', 'hiker', 1],
      first: ['Waxwings in the crabapples on Fifth, if the crabapples hold out. They come through in a crowd and strip a tree in an afternoon.'],
      second: [
        'Thoreau wrote that a man is rich in proportion to the number of things he can afford to let alone.',
        'That man there taught me the brown creeper. Little bark-coloured thing, goes up a trunk in a spiral, then drops to the foot of the next tree and starts again. He’d watch one for an hour.',
        'Now he doesn’t look up long enough to see it go round.',
      ],
      after: ['There. Up and round, up and round. Then down to the next tree.'],
      solved: ['He was out here this morning with no pencil, watching the tree by the wall. Up and round, I told him. He said, I know.'],
    },
    ym: {
      name: 'A young man carrying a sewing machine',
      at: [781, 967],
      dir: 'up',
      sh: ['winter_m', 'townsman', 3],
      first: ['My aunt’s sewing machine. Taking it to get fixed. She says it’s older than me and it’ll outlast me. Heavy enough.'],
      second: [
        'I had this game where the whole point was to have one of everything. I got one of everything.',
        'Felt like nothing. Like closing the fridge.',
        'So I sold it and started fixing things instead. Started with this machine. Didn’t fix it. That’s why I’m carrying it.',
      ],
      after: ['Setting it down a second. Okay. Okay. Up.'],
    },
  };
  const PEOPLE = Object.keys(P);
  const here = id => daytime() && !(RUN.on && RUN.from !== 'world');
  function face(o, dir) {
    o.look = dir;
    o.lookT = frame;
  }
  const dirTo = at => {
    const dx = G.x - at[0],
      dy = G.y - at[1];
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
  };
  function talk(id) {
    const s = S(),
      p = P[id],
      n = (s.talks[id] = (s.talks[id] | 0) + 1);
    face(p, dirTo(p.at));
    save();
    const L = s.solved && p.solved && n > 2 ? p.solved : n === 1 ? p.first : n === 2 ? p.second : p.after;
    sa(L.map(l => [p.name, l]));
  }

  // ================================================================== THE MAN WITH THE PENCIL
  const HIM = { name: 'A man with a pencil', at: MAN, dir: 'left' };
  const manHere = () => !S().solved || daytime();
  /* STAND-IN */
  function manTalk() {
    const s = S();
    face(HIM, dirTo(MAN));
    if (s.solved) {
      s.man = (s.man | 0) + 1;
      save();
      const L = s.man % 3 === 1 ? ['Cardinal. Might be the same one as yesterday.'] : s.man % 3 === 2 ? ['Len. I don’t think I ever said. Len.'] : ['Go on. I’m just going to stand here a minute and watch it.'];
      return sa(L.map(l => ['LEN', l]));
    }
    const night = !daytime();
    const first = !s.man;
    s.man = (s.man | 0) + 1;
    save();
    const L = first
      ? [
          [HIM.name, night ? 'Streetlight. Got it. Kid, out late. Got it.' : 'Kid. Afternoon. Got it.'],
          'He writes it down without looking up.',
          [HIM.name, 'Sorry. Can’t stop. There’s a box for everything. Pigeon. Got it. Plow. Got it.'],
          [HIM.name, 'Every one I fill, two more open under it. That’s how you know it’s working.'],
          'Behind him a page stands up out of the snow, taller than he is. Rows and rows of empty boxes. A few have ticks in them. More open at the bottom while you watch.',
        ]
      : [[HIM.name, 'Kid. Again. Got it.'], 'The page behind him has grown another row since you looked.'];
    sa(L, () =>
      qa('The man and the page.', [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Look at the page', f: () => enterPage('world') },
      ])
    );
  }
  function pageLook() {
    if (S().solved) return sa(['The little park. Where the page stood the snow is smooth, like nothing was ever written on it.']);
    return manTalk();
  }

  // ================================================================== RUN STATE (never saved; party and bag put back)
  const RUN = { on: 0, temp: 0, st: 'off', t: 0, from: 'world', snapP: null, snapB: null, sim: 0, simEnd: null, ending: null };
  const listeners = { hand: [], note: [] };
  extend('saveGame', function (next) {
    if (RUN.on || RUN.temp) return; // nothing this draft does is ever written to the save
    return next();
  });
  function snap() {
    partyEnsure();
    RUN.snapP = JSON.stringify(G.party);
    RUN.snapB = JSON.stringify(G.bag || {});
    RUN.on = 1;
  }
  function setParty(kind, L) {
    const PP = G.party;
    if (kind === 'own') return partyRestore();
    const lead = PP.order[0] || 'hero';
    const ids = kind === 'alone' ? [lead] : [lead].concat(['danny', 'robin', 'cecil'].filter(x => x !== lead)).slice(0, kind === 'two' ? 2 : 3);
    PP.order = ids.slice();
    for (const id of ids) PP.joined[id] = 1;
    for (const id of ids) {
      const M = PP.m[id];
      M.lv = L;
      M.und = RULES.need(L);
      M.hp = M.cl = null;
      M.picks = [];
    }
  }
  function unsnap() {
    if (G && RUN.snapP) {
      G.party = JSON.parse(RUN.snapP);
      G.bag = JSON.parse(RUN.snapB);
    }
    RUN.snapP = RUN.snapB = null;
    RUN.on = 0;
  }
  function enterPage(from, kind, lv) {
    DLG = null;
    RUN.from = from || 'world';
    snap();
    const rpg = typeof isRPG === 'function' && isRPG();
    setParty(kind || (rpg ? 'own' : 'alone'), lv || 1);
    RUN.st = 'page';
    RUN.t = 0;
    RUN.ending = null;
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    setMode('r16a');
    pageIntro();
  }
  /* STAND-IN */
  function pageIntro() {
    sa(
      [
        'Up close, the page goes down farther than the park does.',
        'Under every box, a few words in his small careful hand: a cardinal. the plow. where the name came from. the first house. a kid.',
        'At the very bottom there is one box with nothing written under it at all.',
        ['THE PAGE OF BLANKS', 'Almost done! Just a few more! Then you’ll have all of it, and you can stop!'],
        'He doesn’t look up. The pencil keeps going.',
      ],
      () =>
        qa(
          'The page.',
          // EXPLORE TOWN promises no battles (round 17 fix): there the page offers only Leave it, never Stay (the fight)
          [
            { t: 'Leave it', f: () => out('left') },
            { t: 'Stay', f: fight },
          ].slice(0, G && G.explore ? 1 : 2)
        )
    );
  }
  function out(how) {
    RUN.ending = how;
    RUN.st = 'street';
    RUN.t = 0;
    const s = S();
    if (how === 'left') s.left = (s.left | 0) + 1;
    save();
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    unsnap();
    streetWords(how);
  }
  /* STAND-IN */
  function streetWords(how) {
    const snowy = SNOWY();
    const L =
      how === 'won'
        ? ['The little park on Fifth. The same ' + (snowy ? 'snow' : 'sky') + ' as everywhere else.', 'Across the street a door opens and somebody laughs at something.', 'A cardinal lands on the lamp post, looks at you, and goes.']
        : how === 'lost'
          ? ['You’re standing at the edge of the little park, ' + (snowy ? 'snow on your sleeves' : 'grit on your knees') + '. Nobody wrote anything down. Nothing is lost.', 'He’s still at the page. It can wait.']
          : ['You step back out onto the Fifth Avenue sidewalk. The page doesn’t follow. It doesn’t need to; it’s patient.', 'Fifth Avenue. A plow goes by.'];
    sa(L, () => {
      for (const f of listeners.hand)
        try {
          f({ how, place: HAND.place, x: HAND.x, y: HAND.y });
        } catch (e) {}
      home();
    });
  }
  function home() {
    RUN.st = 'off';
    if (RUN.temp) {
      RUN.temp = 0;
      G = null;
      setMode('title');
      return;
    }
    if (G) {
      G.inside = null;
      if (RUN.ending === 'lost' || RUN.from !== 'world' || solidM(G.x, G.y)) {
        G.x = HAND.x;
        G.y = HAND.y;
        G.dir = HAND.dir;
      }
      setMode('walk');
    } else setMode('title');
  }

  // ================================================================== THE FIGHT
  const FOE = 'r16a_page';
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r16a;
  const unit = () => (BT && BT.units ? BT.units.find(u => u.side === 'f' && u.id === FOE) : null);
  /* STAND-IN */
  // the blanks it holds up: something here, now, or something true (read where it is kept, in person)
  const BLANKS = [
    {
      k: 'here',
      cap: 'A CARDINAL',
      plain: ['on the lamp post', 'A cardinal on the lamp post, red against all that white, head tipped, looking right at you.'],
      ok: 'You stay with it. Red all over, a black mask, a crest that lifts when it turns its head. It looks at you; you look at it. Then it goes. The box stays empty.',
    },
    {
      k: 'here',
      cap: 'THE PLOW',
      plain: ['on Fifth', 'The plow comes down Fifth slow, the blade ringing on the road. The driver lifts two fingers off the wheel at you.'],
      ok: 'You stay and watch it all the way past, and lift two fingers back. He saw you. The box stays empty.',
    },
    {
      k: 'here',
      cap: 'A KID WITH A SLED',
      plain: ['on the sidewalk', 'A kid drags an empty sled along the sidewalk, talking to it like a dog. “Come ON, Sled.”'],
      ok: 'You stay and listen. The sled’s name is Sled. It has been a good sled all winter. The box stays empty.',
    },
    {
      k: 'here',
      cap: 'YOUR BREATH',
      plain: ['right here', 'You can see your breath. It hangs there a second, and goes.'],
      ok: 'You stay with it: in, and out, and in. It was never going to fit in a box.',
    },
    {
      k: 'here',
      cap: 'THE BELL',
      plain: ['from somewhere', 'A bell somewhere is ringing the hour.'],
      ok: 'You stay till the last ring dies away. You lost count. That’s fine. The box stays empty.',
    },
    {
      k: 'true',
      cap: 'WHERE THE NAME CAME FROM',
      plain: ['where it is kept', 'The 1922 county History, on the shelf at the museum on Superior Street. Page 99.'],
      ok: 'You go and read it yourself, page 99: “Antigo received its name from Nequi-Antigo-Seebeh, the Chippewa Indian name of Spring River, signifying balsam evergreen river.” You read the next line too. Nobody ticks anything.',
      known: 'You don’t have to go. You stood in the museum and read it yourself, off the page: balsam evergreen river. You say it the way you read it, and the box has nothing to hold.',
    },
    {
      k: 'true',
      cap: 'WHERE THE SURVEY STARTED',
      plain: ['where it is kept', 'The same old History at the museum, the same page, if you go and turn to it.'],
      ok: 'You go and read it in the book itself: Deleglise began his first survey “at the south end of what is known today as Virginia street on October 12, 1878,” “with the single assistance of his daughter, Virginia.” A father and a daughter and a chain. Nobody ticks anything.',
      known: 'You don’t have to go. You read that page yourself, in the old History: the south end of Virginia Street, a father, a daughter, a chain. You say it like a place you’ve been, and the box has nothing to hold.',
    },
    {
      k: 'true',
      cap: 'THE FIRST HOUSE',
      plain: ['where it is kept', 'Out back of the museum on Superior Street: the cabin itself.'],
      ok: 'You go and stand at it, and read it there: the Deleglise cabin, built in 1878, the first house in Antigo. Elm log walls. You look in the window a while.',
      known: 'You don’t have to go. You’ve stood at that cabin yourself and looked in. Elm logs. You say it like somebody who was there, and the box has nothing to hold.',
    },
    {
      k: 'true',
      cap: 'WHEN THE OLD LIBRARY OPENED',
      plain: ['where it is kept', 'The museum on Superior Street is the old library. It keeps its own story.'],
      ok: 'You go and read it in the building itself: Andrew Carnegie’s gift built it, it opened on November 7, 1905, and it was the library until 1997. You stand in the front hall a minute.',
      known: 'You don’t have to go. You’ve stood in that front hall and heard it there: Carnegie’s gift, 1905, the library until 1997. You say it like something you were told to your face, and the box has nothing to hold.',
    },
  ];
  // the man, once the page has only him left: something passing (pencil up), or the last box (staring)
  const PASSING = ['the cardinal on the lamp post', 'the plow going by', 'the kid with the sled', 'the snow coming down'];
  const BEATS = [
    'He talks without looking up. “She knew all of them. She’d say brown creeper, and I’d say mm-hm. Forty-one years of mm-hm.”',
    '“After, I bought the book. I thought if I wrote every one down, I wouldn’t lose any more of them.”',
    '“Then birds weren’t enough. The plow. Dates. Who sat where at church. Every box I filled, two more.”',
    '“There’s one at the bottom I can’t fill. I don’t even know what goes there.”',
  ];
  const TX = {
    rule1: 'Read the blank. Something here, now: STAY WITH IT. Something true: GO READ IT, where it is kept. Ticking it off only feeds it.',
    rule2: 'Read him, not the page. Pencil up: STAND WITH HIM. Staring at the last box: LISTEN.',
    line1: 'HERE: STAY WITH IT · TRUE: GO READ IT',
    line2: 'READ HIM, NOT THE PAGE',
    to2: ['The page runs out of things to want. It has only him left.', 'He stands in front of it with the pencil. The last box at the bottom stays empty, whatever anybody says.'],
    loud: {
      here: ['GOT IT? Tick it! Look it up later! NEXT!', 'Don’t look at it, it’ll go! Tick it before it goes!', 'Quick! Write it down! There are so many more!'],
      true: ['Just guess! Close enough! Tick!', 'Who has time to go and read it? Tick it and move on!', 'Everybody knows that one. Tick!'],
      man: ['Next! Next! Don’t look up!', 'Almost done! Just one more!', 'Don’t stop now, you’ll lose your place!'],
    },
    badHere: 'You look it up instead of looking at it. By the time you find the page, it has gone. The page ticks it anyway.',
    badTrue: 'You stand and stare and guess. A guess is just a tick with feelings. The page takes it.',
    tick1: 'You tick it off. Two new boxes open under it, hungry.',
    tick2: 'He ticks it. Two more boxes open under it.',
    strike: ['You tear a corner off the page. It grows back with more boxes on it.', 'You swing at the page. It turns, and there’s a fresh one underneath, all empty.'],
    standOk: w => 'You stand next to him and look at ' + w + ' too. Neither of you says anything. He forgets to tick it.',
    standBad: 'You stand next to him and stare at the empty box too. It gets bigger the longer you both look.',
    listenBad: w => 'You wait for him to talk. He’s busy. “' + w.replace(/^the /, '').replace(/^./, c => c.toUpperCase()) + '. Got it.”',
    grow: 'Nobody met it. The page opens another row.',
  };
  const SK = {};
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  function mkSkill(name) {
    const id = 'r16a_' + slug(name);
    if (!SKILLS[id]) SKILLS[id] = { name, tgt: 'self', kind: 'mind', power: 0, anim: 'idle', fx: ['dmg'], desc: '' };
    SK[name] = id;
    return id;
  }
  SKILLS.r16a_leave = { name: 'LEAVE', tgt: 'self', anim: 'idle', quiet: 1, fx: [], desc: 'Step back out onto the sidewalk.' };
  SKILLS.r16a_strike = { name: 'STRIKE', tgt: 'foe', kind: 'phys', aspect: 'force', power: 6, anim: 'attack', fx: ['dmg'], desc: '' };
  for (const n of ['STAY WITH IT', 'GO READ IT', 'TICK IT OFF', 'STAND WITH HIM', 'LISTEN']) mkSkill(n);
  /* STAND-IN */
  FOES[FOE] = {
    name: 'PAGE OF BLANKS',
    arch: 'WANTING ALL OF IT',
    boss: 1,
    lv: 1,
    guard: 0,
    art: FOE,
    bg: 'r16a',
    kind: 'mind',
    m: { hp: 1.2, mag: 0.7, atk: 0.6 },
    weak: [],
    resist: [],
    absorb: [],
    skills: ['r16a_p1', 'r16a_p2'],
    ai: [{ use: 'random' }],
    drops: [],
    intro: ['THE PAGE OF BLANKS turns toward you. Every box on it is empty, and every box wants something.'],
    rule: { tell: TX.rule1 },
    named: 'It has no eyes. Only boxes, and two of them are dark.',
    listen: 'Under the noise, very quietly: “If I miss one, I lose it.”',
    freed: 'The page folds itself small.',
    r16: 1,
  };
  Object.assign(FSKILLS, {
    r16a_p1: { name: 'NEXT!', line: 'It turns a fresh page at you. Every box on it is empty. It hurts to look at that many.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r16a_p2: { name: 'ALMOST DONE', line: '“Just one more, and then you’re done!” It is never one more.', kind: 'mind', power: 5, tgt: 'all', fx: ['dmg'] },
  });

  function fight() {
    RUN.st = 'fight';
    try {
      const ids = partyIds(),
        avg = ids.reduce((a, id) => a + (G.party.m[id].lv || 1), 0) / Math.max(1, ids.length);
      FOES[FOE].lv = Math.max(1, Math.min(60, Math.round(avg)));
    } catch (e) {}
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    battleStart(
      { foes: [FOE], bg: 'r16a', boss: 1, noEscape: 1, r16a: 1 },
      {
        practice: true,
        ret: 'r16a',
        onLose: () => {
          if (RUN.sim) return (RUN.simEnd = 'lost');
          const s = S();
          s.lost = (s.lost | 0) + 1;
          save();
          partyRestore();
          out('lost');
        },
      }
    );
    BT.r16 = { m: 1, met: 1, net: 1, beat: 0, lastB: -1, blank: null, up: 1, pass: PASSING[0] };
    newBlank();
  }
  const R6 = () => BT.r16;
  // a new blank each round, never the same one twice running; in the second movement, the man's state each round
  function newBlank() {
    const r = R6();
    if (r.m === 1) {
      let i;
      do i = Math.floor(Math.random() * BLANKS.length);
      while (i === r.lastB);
      r.lastB = i;
      r.blank = BLANKS[i];
    } else {
      r.up = Math.random() < 0.5 ? 1 : 0;
      r.pass = any(PASSING);
      // at the very end he stops looking at things going by, until everything he has left to say gets said
      const P_ = unit();
      if (P_ && P_.hp <= 2 && r.beat < BEATS.length) r.up = 0;
    }
  }
  function board() {
    const r = R6();
    if (r.m === 1) return { m: 1, k: r.blank.k, cap: r.blank.cap, plain: r.blank.plain, loud: any(TX.loud[r.blank.k]) };
    return { m: 2, up: r.up, pass: r.pass, loud: any(TX.loud.man), plain: r.up ? ['what he is looking at', 'His pencil is up. He’s looking at ' + r.pass + ', about to tick it.'] : ['what he is looking at', 'His pencil is down. He’s staring at the last box, the one with nothing under it.'] };
  }
  extend('btMenuOpen', function (next, u) {
    const r = next(u);
    try {
      if (inMine() && BT.menu) {
        const B0 = board();
        const items =
          B0.m === 1
            ? [
                { t: 'STRIKE', sk: 'r16a_strike', r16: 'strike' },
                { t: 'TICK IT OFF', sk: SK['TICK IT OFF'], r16: 'tick' },
                { t: 'STAY WITH IT', sk: SK['STAY WITH IT'], r16: 'stay' },
                { t: 'GO READ IT', sk: SK['GO READ IT'], r16: 'read' },
              ]
            : [
                { t: 'STRIKE', sk: 'r16a_strike', r16: 'strike' },
                { t: 'TICK IT OFF', sk: SK['TICK IT OFF'], r16: 'tick' },
                { t: 'STAND WITH HIM', sk: SK['STAND WITH HIM'], r16: 'standby' },
                { t: 'LISTEN', sk: SK['LISTEN'], r16: 'listen' },
              ];
        BT.menu.list = [{ t: 'LEAVE', sk: 'r16a_leave', r16: 'leave' }].concat(shuffle(items));
        // never on LEAVE, and never on a row that feeds it: the cursor always opens on the same way of meeting it (STAY WITH IT,
        // then STAND WITH HIM), so it gives nothing away and pressing A without reading is no better than guessing one way
        BT.menu.i = Math.max(1, BT.menu.list.findIndex(x => x.r16 === (B0.m === 1 ? 'stay' : 'standby')));
        BT.menu.r16 = B0;
        BT.menu.r16t = 0;
        BT.menu.r16open = frame;
      }
    } catch (e) {
      note(e);
    }
    return r;
  });
  extend('btCommit', function (next, tgts) {
    if (inMine() && BT.menu) {
      const m = BT.menu,
        e = m.list[m.i] || {};
      if (m.sk === SKILLS.r16a_leave) {
        BT.r16leave = 1;
        BT.menu = null;
        return;
      }
      const r = next(tgts);
      try {
        const q = BT.queue[BT.queue.length - 1];
        if (q) q.r16 = { kind: e.r16, b: m.r16 };
      } catch (e2) {}
      return r;
    }
    return next(tgts);
  });
  extend('btMenuUpdate', function (next) {
    const m = BT && BT.menu;
    if (inMine() && m && m.r16open != null && frame - m.r16open < 6 && pressed.a) return;
    return next();
  });
  // healing with no number popped (this fight shows no numbers at all)
  function quietHeal(u, n) {
    if (u && u.hp > 0) u.hp = Math.min(u.st.hpMax, u.hp + Math.max(0, n | 0));
  }
  function dent(u, n) {
    n = Math.max(1, Math.round(n));
    u.hp = Math.max(1, u.hp - n);
    pop(u, 'MET', '#fff8d0', true); // a word, never a number
    u.flash = 8;
    u.shake = 10;
  }
  function feed(u, n) {
    u.hp = Math.min(u.st.hpMax, u.hp + Math.max(1, Math.round(n)));
    u.r16grow = (u.r16grow || 0) + 1;
    pop(u, 'FED', '#e87a5a');
  }
  extend('applyHit', function (next, a) {
    if (!inMine() || !a.u || a.u.side !== 'p' || a.counter) return next(a);
    const r = R6(),
      tag = a.r16 || {},
      b = tag.b || board(),
      P_ = unit();
    if (!P_) return next(a);
    const before = P_.hp,
      m1 = r.m,
      beat0 = r.beat;
    const duo = livingParty().length >= 2;
    const piece = P_.st.hpMax / (b.m === 1 ? 6.4 : 7.6);
    const hurtMe = k => hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * k * (duo ? 1.2 : 0.7))), P_, '#e87a5a');
    let line = '';
    const kind = tag.kind;
    if (kind === 'strike') {
      hurtMe(0.12);
      feed(P_, piece * 0.6);
      r.net = (r.net | 0) - 1;
      line = any(TX.strike);
    } else if (kind === 'tick') {
      hurtMe(0.14);
      feed(P_, piece * 0.6);
      r.net = (r.net | 0) - 1;
      line = b.m === 1 ? TX.tick1 : TX.tick2;
    } else if (b.m === 1 && (kind === 'stay' || kind === 'read')) {
      const want = b.k === 'here' ? 'stay' : 'read';
      const blk = BLANKS.find(x => x.cap === b.cap);
      if (kind === want) {
        // what you really went and read, this save, carries further (unseen, unnumbered)
        const known = want === 'read' && blk && blk.known && readIt(blk.cap);
        dent(P_, piece * (known ? 1.5 : 1));
        quietHeal(a.u, Math.round(a.u.st.hpMax * (known ? 0.16 : 0.1)));
        line = blk ? (known ? blk.known : blk.ok) : '';
        r.met = 1;
        r.net = (r.net | 0) + 1;
      } else {
        hurtMe(0.16);
        feed(P_, piece * (duo ? 1 : 0.75));
        r.net = (r.net | 0) - 1;
        line = b.k === 'here' ? TX.badHere : TX.badTrue;
      }
    } else if (b.m === 2 && (kind === 'standby' || kind === 'listen')) {
      const want = b.up ? 'standby' : 'listen';
      if (kind === want) {
        dent(P_, piece);
        quietHeal(a.u, Math.round(a.u.st.hpMax * 0.12));
        if (kind === 'standby') line = TX.standOk(b.pass);
        else {
          line = BEATS[Math.min(r.beat, BEATS.length - 1)];
          r.beat++;
        }
        r.met = 1;
        r.net = (r.net | 0) + 1;
      } else {
        hurtMe(0.16);
        feed(P_, piece * (duo ? 1 : 0.75));
        r.net = (r.net | 0) - 1;
        line = kind === 'listen' ? TX.listenBad(b.pass) : TX.standBad;
      }
    } else {
      // a command from the other movement (a menu opened just before the turn): it simply misses
      hurtMe(0.1);
      line = b.m === 1 ? TX.badTrue : TX.standBad;
    }
    if (line) bmsg(line);
    progress();
    if (r.m === m1 && !r.done) newBlank();
    const moved = P_.hp < before || r.m !== m1 || r.beat > beat0;
    r.flat = moved ? 0 : (r.flat || 0) + 1;
    r.flatMax = Math.max(r.flatMax || 0, r.flat);
    RUN.flatMax = r.flatMax;
  });
  function progress() {
    const r = R6(),
      P_ = unit();
    if (!P_) return;
    if (r.m === 1 && P_.hp <= P_.st.hpMax * 0.55) {
      r.m = 2;
      r.met = 1;
      r.net = 1;
      newBlank();
      for (const l of TX.to2) bmsg(l);
      bmsg('RULE: ' + TX.rule2);
      return;
    }
    if (r.m === 2 && P_.hp <= 1 && r.beat >= BEATS.length) {
      r.done = 1;
      P_.understood = 1;
      freeFoe(P_);
      // in this fight nobody is told they understood: the page just lets go
      for (const q of BT.msgs) if (/ lets go\. Understood\.$/.test(q.text)) q.text = 'The page lets go.';
    } else if (r.m === 2 && P_.hp <= 1) P_.hp = 2; // it holds on until he has said enough
  }
  // the page's turn: an unmet round grows it; then it pushes
  extend('foeChoose', function (next, u) {
    if (!inMine() || !u.f || !u.f.r16) return next(u);
    const r = R6();
    if (r.done) return null;
    u.turn++;
    // a round with more misses than meetings grows it (with two of you, one right answer doesn't cover a wrong one)
    if ((r.net | 0) <= 0 && u.turn > 1) {
      bmsg(TX.grow);
      u.hp = Math.min(u.st.hpMax, u.hp + Math.round(u.st.hpMax / 10));
      u.r16grow = (u.r16grow || 0) + 1;
    }
    r.met = 0;
    r.net = 0;
    const solo = livingParty().length < 2,
      g = Math.min(solo ? 3 : 6, u.r16grow || 0);
    const sid = u.turn % 3 === 0 ? 'r16a_p2' : 'r16a_p1',
      base = FSKILLS[sid];
    const sk = Object.assign({}, base, { power: base.power + g - (solo ? 1 : 0) });
    return { u, sk, sid, tgts: foeTargets(u, sk) };
  });
  extend('battleWon', function (next) {
    if (!inMine()) return next();
    BT.phase = 'r16brk';
    BT.endT = 0;
    if (typeof SND !== 'undefined') SND.play('free');
  });
  extendMethod(MODES.battle, 'update', function (next) {
    const B = BT;
    if (B && B.F && B.F.r16a && B.phase === 'r16brk') {
      B.t++;
      animateUnits();
      if (B.msg) {
        B.msg.t++;
        if (pressed.a && B.msg.t > 8) B.msg.t = 9999;
        if (B.msg.t > msgDur(B.msg)) B.msg = null;
      }
      if (!B.msg && B.msgs.length) B.msg = B.msgs.shift();
      if (++B.endT > 60 && !B.msg) won();
      return;
    }
    if (B && B.F && B.F.r16a && B.r16leave) return leaveFight();
    if (B && B.F && B.F.r16a && B.menu) B.menu.r16t = (B.menu.r16t || 0) + 1;
    return next.call(this);
  });
  function leaveFight() {
    BT = null;
    if (typeof SND !== 'undefined' && SND.resume) SND.resume();
    if (RUN.sim) return (RUN.simEnd = 'left');
    partyRestore();
    setMode('r16a');
    out('left');
  }
  function won() {
    BT = null;
    if (typeof SND !== 'undefined' && SND.resume) SND.resume();
    if (RUN.sim) return (RUN.simEnd = 'won');
    partyRestore();
    RUN.st = 'after';
    RUN.t = 0;
    setMode('r16a');
    integrate();
  }
  /* STAND-IN */
  const CARD = 'One empty box, drawn in long thin strokes. Nothing else.';
  const ENDING = [
    'The page stops opening boxes.',
    'He is still holding the pencil. He looks at it as if he isn’t sure whose it is.',
    'The page folds once, and again, and again, until it is the size of a pocket notebook, and he is holding it.',
    'He opens it. Most of the pages are gone. On the last one there is one box left, empty, with nothing written under it.',
    'He looks at it a long time. Then he closes the book and puts it in his coat, the box still empty.',
    'Out on Fifth somebody calls, “Len! You want that ride or not?”',
    'He lifts a hand. He goes. He doesn’t write it down.',
    'Where the page stood, a square of stiff paper is pressed face up into the snow.',
  ];
  function integrate() {
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    sa(ENDING, () => {
      const s = S();
      s.solved = 1;
      s.man = 0;
      save();
      qa('Something in the snow.', [
        { t: 'Leave it', f: () => out('won') },
        {
          t: 'Look at it',
          f: () => {
            s.card = 1;
            save();
            for (const f of listeners.note)
              try {
                f(CARD);
              } catch (e) {}
            RUN.cardShow = 1;
            sa([CARD, 'The snow starts to cover it again.'], () => {
              RUN.cardShow = 0;
              out('won');
            });
          },
        },
      ]);
    });
  }

  // ================================================================== ART (code only: whole pixels, 1 px ink, flat tones)
  // Every still is designed on its own grid at 1:1 and shown at exactly 2x (the boss box is 150x140, so 2x is the cap).
  function paint(W, H, fn) {
    const px = new Array(W * H).fill(null);
    const put = (x, y, c) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
    };
    const fill = (x, y, w, h, c) => {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c);
    };
    const get = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : px[y * W + x]);
    fn({ put, fill });
    const out_ = px.slice();
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        if (px[y * W + x]) continue;
        if (get(x - 1, y) || get(x + 1, y) || get(x, y - 1) || get(x, y + 1)) out_[y * W + x] = K;
      }
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d'),
      im = g.createImageData(W, H);
    for (let i = 0; i < W * H; i++) {
      const v = out_[i];
      if (!v) continue;
      const n = parseInt(v.slice(1), 16);
      im.data[i * 4] = n >>> 16;
      im.data[i * 4 + 1] = (n >>> 8) & 255;
      im.data[i * 4 + 2] = n & 255;
      im.data[i * 4 + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    return c;
  }
  const PAPER = ['#c2b08c', '#e2d4b2', '#f6eedc'],
    RIB = ['#7a2428', '#a83a3a', '#d05a4a'],
    COAT = ['#3a3430', '#5a5048', '#7a6e62'],
    SKIN = ['#a8745a', '#d09a7a', '#e8bc9a'],
    CAP = ['#2a3040', '#3e4a5e', '#56667e'];
  // a box on the page: 1 px ink frame, paper inside; a tick drawn in ink if it has one
  function box(fill, put, x, y, w, h, tick, dark) {
    fill(x, y, w, 1, K);
    fill(x, y + h - 1, w, 1, K);
    fill(x, y, 1, h, K);
    fill(x + w - 1, y, 1, h, K);
    fill(x + 1, y + 1, w - 2, h - 2, dark ? '#2a2030' : PAPER[2]);
    if (dark) {
      put(x + 2, y + 2, '#f6eedc');
      fill(x + 1, y + h - 2, w - 2, 1, '#3e3046');
    }
    if (tick) {
      put(x + 2, y + 3, K);
      put(x + 3, y + 4, K);
      put(x + 4, y + 3, K);
      put(x + 5, y + 2, K);
      put(x + 6, y + 1, K);
    }
  }
  // THE PAGE OF BLANKS: a ledger page standing on its torn edge, pages fanned behind it, two dark boxes for eyes,
  // the ribbon bookmark hanging out of the torn edge like a tongue. The bottom-right box is always empty.
  function paintPage(hl) {
    return paint(68, 70, ({ fill, put }) => {
      // the pages fanned behind (more of them, always)
      fill(16, 0, 46, 60, PAPER[0]);
      fill(12, 3, 46, 60, PAPER[1]);
      fill(12, 3, 46, 1, PAPER[2]);
      // the page itself
      fill(6, 6, 50, 56, PAPER[1]);
      fill(6, 6, 50, 2, PAPER[2]);
      fill(6, 6, 3, 56, PAPER[0]); // the gutter, where it was torn from its book
      fill(53, 8, 3, 54, PAPER[0]);
      for (let y = 10; y < 60; y += 4) put(7, y, '#a89878'); // stitch holes
      // the dog-eared corner
      fill(50, 6, 6, 6, null);
      for (let i = 0; i < 6; i++) fill(50, 6 + i, 6 - i, 1, null);
      for (let i = 0; i < 6; i++) fill(50 + i, 6 + i, 1, 6 - i, PAPER[0]);
      // the grid of boxes: four across, five down; two up top are its eyes
      const bx = [11, 21, 31, 41],
        by = [12, 21, 30, 39, 48];
      by.forEach((y, r) =>
        bx.forEach((x, c) => {
          const eye = r === 0 && (c === 1 || c === 2);
          const tick = !eye && (r * 4 + c) % 5 === 2 && !(r === 4 && c === 3);
          box(fill, put, x, y, 9, 7, tick, eye);
          if (hl && hl[0] === c && hl[1] === r) {
            fill(x + 1, y + 1, 7, 5, '#fff8d0');
          }
          // a line of tiny scribble under each (never a letter: three ink dots and a dash)
          fill(x + 1, y + 8, 4, 1, '#8a7c64');
          put(x + 6, y + 8, '#8a7c64');
        })
      );
      // the torn bottom edge, like teeth
      for (let x = 6; x < 56; x += 4) {
        fill(x, 59, 2, 3, null);
        put(x + 2, 59, PAPER[0]);
      }
      fill(6, 58, 50, 1, PAPER[0]);
      // the ribbon bookmark, hanging out like a tongue
      fill(28, 56, 5, 4, RIB[1]);
      fill(28, 56, 1, 4, RIB[2]);
      fill(32, 56, 1, 4, RIB[0]);
      fill(28, 60, 2, 1, RIB[1]);
      fill(31, 60, 2, 1, RIB[1]);
      // loose blank slips blowing off it
      fill(60, 20, 6, 5, PAPER[2]);
      fill(61, 21, 4, 3, PAPER[1]);
      fill(0, 34, 5, 4, PAPER[2]);
    });
  }
  // the man in the long coat: pencil up (looking aside, about to tick), pencil down (head bowed at the last box), or
  // at the end (hands in his coat, the little notebook in one)
  function paintMan(pose) {
    return paint(24, 40, ({ fill, put }) => {
      // legs and boots
      fill(8, 31, 3, 7, '#2a2a36');
      fill(13, 31, 3, 7, '#2a2a36');
      fill(7, 37, 5, 2, '#1e1e28');
      fill(12, 37, 5, 2, '#1e1e28');
      // the long coat
      fill(6, 13, 12, 20, COAT[1]);
      fill(6, 13, 2, 20, COAT[2]);
      fill(16, 13, 2, 20, COAT[0]);
      fill(11, 14, 1, 18, COAT[0]);
      fill(7, 13, 10, 2, '#8a3a34'); // a scarf
      // head: bowed (down) or turned aside (up), cap on
      const hx = pose === 'down' ? 9 : pose === 'up' ? 7 : 8,
        hy = pose === 'down' ? 6 : 4;
      fill(hx, hy, 7, 7, SKIN[1]);
      fill(hx, hy + 5, 7, 2, SKIN[0]);
      fill(hx - 1, hy - 2, 9, 3, CAP[1]);
      fill(hx - 1, hy - 2, 9, 1, CAP[2]);
      if (pose === 'up') fill(hx - 2, hy, 2, 1, CAP[0]); // the brim, turned toward what's passing
      if (pose !== 'down') {
        put(hx + (pose === 'up' ? 1 : 2), hy + 3, K);
        if (pose !== 'up') put(hx + 4, hy + 3, K);
      } else fill(hx + 1, hy + 4, 5, 1, SKIN[0]);
      fill(hx + 1, hy + 6, 4, 1, '#d8d8d8'); // a white stubble line
      if (pose === 'up') {
        // the arm raised with the pencil
        fill(17, 9, 3, 8, COAT[1]);
        fill(17, 7, 3, 2, SKIN[1]);
        fill(18, 1, 1, 6, '#e0b040');
        put(18, 0, '#3a3a3a');
        fill(3, 15, 3, 10, COAT[1]);
      } else if (pose === 'down') {
        fill(3, 15, 3, 12, COAT[1]);
        fill(18, 15, 3, 12, COAT[1]);
        fill(18, 27, 3, 2, SKIN[1]);
        fill(19, 29, 1, 5, '#e0b040'); // the pencil hanging, still in his hand
      } else {
        // hands in pockets, the notebook in one, held to his chest
        fill(9, 18, 6, 7, '#5a4430');
        fill(10, 19, 4, 5, '#7a6048');
        fill(10, 21, 4, 1, PAPER[2]);
        fill(4, 15, 3, 9, COAT[1]);
        fill(17, 15, 3, 9, COAT[1]);
      }
    });
  }
  // the little notebook it folds into, open, one box empty (the ending's picture)
  function paintBook() {
    return paint(30, 22, ({ fill, put }) => {
      fill(1, 2, 28, 18, '#5a4430');
      fill(2, 3, 12, 16, PAPER[2]);
      fill(16, 3, 12, 16, PAPER[2]);
      fill(14, 3, 2, 16, PAPER[0]);
      box(fill, put, 19, 9, 7, 6, false, false);
      for (let y = 6; y < 17; y += 3) fill(4, y, 8, 1, '#c8bca0');
    });
  }
  const ART = {};
  try {
    const reg = (id, c) => {
      const im = new Image();
      im.src = c.toDataURL('image/png');
      if (id) BIMG.foe[id] = im;
      return im;
    };
    ART.page = reg(FOE, paintPage(null));
    ART.hl = [];
    for (const [c, r] of [
      [0, 1],
      [3, 2],
      [1, 3],
      [2, 2],
    ])
      ART.hl.push(reg(null, paintPage([c, r])));
    ART.up = reg(null, paintMan('up'));
    ART.down = reg(null, paintMan('down'));
    ART.end = reg(null, paintMan('end'));
    ART.book = reg(null, paintBook());
  } catch (e) {
    note(e);
  }
  const blit = (im, x, y) => {
    if (!(im && im.complete && im.naturalWidth)) return;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, Math.round(x), Math.round(y), im.naturalWidth * 2, im.naturalHeight * 2);
  };

  // the backdrop: the same little park at the uncanny-to-storied edge: a white winter sky with blank slips falling instead of
  // snow, the far roofs of Fifth, and the snow on the ground ruled into boxes
  function paintGround(c, w, h, hz) {
    const g = c.getContext('2d');
    const r = (x, y, ww, hh, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh));
    };
    ['#c8ccd8', '#d4d8e2', '#e0e2ea'].forEach((col, i) => r(0, Math.round((hz * i) / 3), w, Math.ceil(hz / 3) + 1, col));
    // the far roofs of the block, flat, in cool greys (no signs, no names)
    let x = 0;
    while (x < w) {
      const hh = hash(x, 161) >>> 0,
        bw = 34 + (hh % 30),
        bh = 18 + ((hh >>> 5) % 22);
      r(x, hz - bh - 1, bw, bh + 1, K);
      r(x + 1, hz - bh, bw - 2, bh, (hh >>> 3) % 2 ? '#8a8494' : '#7a7686');
      r(x + 1, hz - bh, bw - 2, 2, '#a8a4b2');
      for (let wx = x + 6; wx < x + bw - 8; wx += 10) r(wx, hz - bh + 7, 5, 6, '#5a5668');
      x += bw + 2;
    }
    // the snow, ruled into boxes that get bigger toward you
    r(0, hz, w, h - hz, '#e6eaf2');
    r(0, hz, w, 1, '#c4c8d4');
    let y = hz + 6,
      step = 7;
    while (y < h) {
      r(0, y, w, 1, '#b8bccc');
      y += step;
      step += 4;
    }
    const cx = Math.round(w / 2);
    for (let k = -14; k <= 14; k++) {
      for (let yy = hz; yy < h; yy++) {
        const xx = Math.round(cx + (k * 26 * (yy - hz + 8)) / 40);
        if (xx >= 0 && xx < w) r(xx, yy, 1, 1, '#b8bccc');
      }
    }
  }
  const BG = {};
  try {
    const c = document.createElement('canvas');
    c.width = SW;
    c.height = FH;
    paintGround(c, SW, FH, 92);
    BG.fight = c;
  } catch (e) {
    note(e);
  }
  function slips(t, hgt) {
    // blank slips of paper drifting down like snow: 3x2, ink-edged, whole pixels
    for (let i = 0; i < 16; i++) {
      const hh = hash(i, 707) >>> 0,
        x = (hh % SW) + Math.round(Math.sin(t / 50 + i) * 4),
        y = (((hh >>> 8) % hgt) + Math.floor(t / 4)) % hgt;
      R(x - 1, y - 1, 6, 5, K);
      R(x, y, 4, 3, i % 3 ? '#f6eedc' : '#e2d4b2');
    }
  }
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r16a') return next(kind);
    if (BG.fight) ctx.drawImage(BG.fight, 0, 0);
    slips(BT ? BT.t : frame, FH);
  });

  // ---------- the battlefield: the blank it holds up, the man in front of it, the plain world under the noise ----------
  const HLMAP = { 'A CARDINAL': 0, 'THE PLOW': 1, 'A KID WITH A SLED': 2, 'YOUR BREATH': 3, 'THE BELL': 0, 'WHERE THE NAME CAME FROM': 1, 'WHERE THE SURVEY STARTED': 2, 'THE FIRST HOUSE': 3, 'WHEN THE OLD LIBRARY OPENED': 0 };
  const lastBoard = () => (BT && BT.menu && BT.menu.r16) || null;
  // the page's art lights the box it is holding up (whole-pixel stills; the foe image is swapped, never scaled)
  extend('foeArt', function (next, u) {
    const A = next(u);
    try {
      if (A && inMine() && u && u.id === FOE && BT.r16 && BT.r16.m === 1 && BT.r16.blank) {
        const im = ART.hl[HLMAP[BT.r16.blank.cap] | 0];
        if (im && im.complete && im.naturalWidth) A.im = im;
      }
    } catch (e) {}
    return A;
  });
  // the page stands a little back and right, so the man can stand in front of it, between it and you
  extend('foePos', function (next, u) {
    const r = next(u);
    if (!inMine() || !u || !u.f || !u.f.r16) return r;
    return [300, 148];
  });
  extend('btDraw', function (next) {
    next();
    if (!inMine() || !BT.r16 || BT.phase !== 'run') return;
    try {
      drawBoard();
    } catch (e) {
      note(e);
    }
  });
  function drawBoard() {
    const r = BT.r16,
      b = lastBoard() || board0(),
      m = BT.menu;
    const hits = (BT.r16hit = []);
    // the rule, plainly, top left (hidden while a message is showing, so it never covers one)
    if (!BT.msg) {
      const rl = r.m === 1 ? TX.line1 : TX.line2;
      ctx.font = SMALL;
      const rw = Math.ceil(ctx.measureText(rl).width) + 10;
      R(3, 3, rw, 12, K);
      R(4, 4, rw - 2, 10, '#1e2230');
      txt(rl, 8, 6, '#d8e4ff', 'left', SMALL);
    }
    // the man, in front of the page, on its left
    const P_ = unit();
    const fx = P_ ? foePos(P_)[0] : 280;
    if (r.m === 2 && b && b.m === 2) {
      blit(b.up ? ART.up : ART.down, fx - 104, 132 - 80);
      hits.push({ x: fx - 106, y: 54, w: 52, h: 84, kind: b.up ? 'standby' : 'listen' });
    } else if (b && b.m === 1) {
      blit(ART.up, fx - 104, 132 - 80);
      hits.push({ x: fx - 68, y: 8, w: 136, h: 124, kind: b.k === 'here' ? 'stay' : 'read' });
    }
    if (!m || m.lvl !== 'cmd' || BT.msg || !b) return;
    // the loud voice: top left, restless
    const t = m.r16t || BT.t;
    const bw = 178,
      bx = 4 + ((t >>> 2) % 6 === 0 ? 1 : 0),
      by = 18;
    const L = wrap(b.loud, bw - 8, SMALL).slice(0, 3),
      bh = 12 + L.length * 8;
    R(bx, by, bw, bh, K);
    R(bx + 1, by + 1, bw - 2, bh - 2, '#4a2a18');
    R(bx + 1, by + bh - 2, bw - 2, 1, '#f0c060');
    txt('THE PAGE OF BLANKS', bx + 4, by + 3, '#f0c060', 'left', SMALL);
    L.forEach((l, k) => txt(l, bx + 4, by + 11 + k * 8, '#ffffff', 'left', SMALL));
    hits.push({ x: bx, y: by, w: bw, h: bh, kind: 'tick' });
    // the plain world under it: no colour, no hurry
    if (b.plain) {
      const want = b.m === 1 ? (b.k === 'here' ? 'stay' : 'read') : b.up ? 'standby' : 'listen';
      const tall = typeof btTall === 'function' && btTall();
      const [, line] = b.plain;
      const who = b.m === 1 ? (b.k === 'here' ? 'HERE, NOW · ' : 'TRUE · ') + b.cap : b.up ? 'PENCIL UP' : 'STARING AT THE LAST BOX';
      const wc = (b.m === 1 ? b.k === 'here' : b.up) ? '#f0d890' : '#a8c8ff';
      if (tall) {
        const ly = FH + 98,
          x = 146,
          w = SW - x - 6,
          y = ly + 46,
          L2 = wrap(line, w - 12, FONT).slice(0, 7),
          ph = 16 + L2.length * 12;
        R(x, y, w, ph, '#0c0c10');
        txt(who, x + 6, y + 4, wc, 'left', SMALL);
        L2.forEach((l, k) => txt(l, x + 6, y + 14 + k * 12, '#f0f0f0', 'left', FONT));
        hits.unshift({ x, y, w, h: ph, kind: want });
      } else {
        const px0 = 132,
          L2 = wrap(line, SW - px0 - 16, FONT).slice(0, 3),
          ph = 14 + L2.length * 11,
          py = FH - (pcfg().order ? 17 : 3) - ph;
        R(px0, py, SW - px0 - 4, ph, '#0c0c10');
        txt(who, px0 + 6, py + 3, wc, 'left', SMALL);
        L2.forEach((l, k) => txt(l, px0 + 6, py + 12 + k * 11, '#f0f0f0', 'left', FONT));
        hits.unshift({ x: px0, y: py, w: SW - px0 - 4, h: ph, kind: want });
      }
    }
  }
  let B0 = null,
    B0k = '';
  function board0() {
    const r = BT.r16,
      k = r.m + '|' + (r.blank && r.blank.cap) + '|' + r.up + '|' + r.pass;
    if (k !== B0k) {
      B0k = k;
      B0 = board();
    }
    return B0;
  }
  // taps: the plain world and the tag pick what they ask for; the loud voice picks what it pushes
  cv.addEventListener('pointerdown', e => {
    try {
      if (mode !== 'battle' || !inMine()) return;
      const B = BT,
        m = B.menu;
      if (!m || m.lvl !== 'cmd' || !m.r16 || B.phase !== 'run' || B.msg || B.msgs.length || B.act || B.queue.length) return;
      const rc = cv.getBoundingClientRect(),
        x = ((e.clientX - rc.left) / rc.width) * SW,
        y = ((e.clientY - rc.top) / rc.height) * SH;
      for (const h of B.r16hit || []) {
        if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) {
          const i = m.list.findIndex(it => it.r16 === h.kind);
          if (i > 0) m.i = i;
          return;
        }
      }
    } catch (e2) {}
  });

  // ---------- the mode: the page up close, the ending, and the street handed back ----------
  let SCN = null;
  function scnCanvas() {
    if (!SCN || SCN.height !== SH) {
      SCN = document.createElement('canvas');
      SCN.width = SW;
      SCN.height = SH;
      paintGround(SCN, SW, SH, Math.round(SH * 0.42));
    }
    return SCN;
  }
  const endI = () => (RUN.st === 'after' && DLG && DLG.lines && DLG.lines[0] && /^The page stops/.test(DLG.lines[0][1]) ? DLG.i : RUN.st === 'after' ? 99 : -1);
  function drawScene() {
    ctx.drawImage(scnCanvas(), 0, 0);
    const hz = Math.round(SH * 0.42),
      i = endI();
    const base = hz + 70;
    if (i < 0) {
      blit(ART.page, SW / 2 - 4, base - 140);
      blit((RUN.t >> 5) % 5 === 0 ? ART.down : ART.up, SW / 2 - 92, base - 80);
      slips(RUN.t, SH);
    } else if (i < 2) {
      blit(ART.page, SW / 2 - 4, base - 140);
      blit(ART.down, SW / 2 - 92, base - 80);
    } else if (i < 3) {
      // folding
      const im = ART.page;
      if (im && im.complete) {
        ctx.imageSmoothingEnabled = false;
        const f = Math.min(3, (RUN.t >> 4) % 4);
        const w = [68, 50, 34, 20][f],
          h = [70, 50, 34, 20][f];
        // the fold: the still is cropped, never resized, so its pixels stay the size of every other pixel
        ctx.drawImage(im, 68 - w, 0, w, h, Math.round(SW / 2 - 4 + (68 - w) * 2), Math.round(base - 140), w * 2, h * 2);
      }
      blit(ART.down, SW / 2 - 92, base - 80);
    } else if (i < 6) {
      blit(ART.end, SW / 2 - 92, base - 80);
      if (i >= 3 && i < 5) {
        // a close-up of what he is holding, in a plain frame beside him
        const bx = SW / 2 - 12,
          by = base - 74;
        R(bx - 3, by - 3, 66, 50, K);
        R(bx - 2, by - 2, 64, 48, '#2a2c3a');
        blit(ART.book, bx + 2, by + 2);
      }
    } else if (i < 7) {
      blit(ART.end, SW / 2 - 92 - Math.min(80, RUN.t >> 1), base - 80);
    }
    if (RUN.cardShow) {
      // the square of stiff paper, close up: one tall empty box in long thin strokes that run past its corners
      const cx = Math.round(SW / 2) - 40,
        cy = base - 104;
      R(cx - 1, cy - 1, 82, 82, K);
      R(cx, cy, 80, 80, '#ece2c8');
      R(cx, cy, 80, 2, '#f8f2e2');
      R(cx + 78, cy + 2, 2, 78, '#d0c4a4');
      R(cx + 28, cy + 10, 1, 62, K);
      R(cx + 52, cy + 8, 1, 64, K);
      R(cx + 25, cy + 13, 30, 1, K);
      R(cx + 27, cy + 69, 29, 1, K);
    }
  }
  // Fifth, handed back: from inside the little park, looking north between its two side walls, across Fifth Avenue to the
  // fronts on the far side (generic: no sign, no name, no business shown); a bench, the lamp post; snow by the season
  function drawStreet() {
    const snowy = SNOWY(),
      w = SW,
      h = SH,
      t = RUN.t;
    const sky = snowy ? ['#8e9ab2', '#9eaac0', '#b0bccf'] : ['#6e96c4', '#84a8d0', '#9cbcdc'];
    R(0, 0, w, 36, sky[0]);
    R(0, 36, w, 26, sky[1]);
    R(0, 62, w, 26, sky[2]);
    // the far side of Fifth: a row of two-storey fronts, flat roofs, upper windows only (no signs)
    let x = 0;
    const cols = ['#9a5a44', '#b08a5a', '#8a6a56', '#a86e52'];
    for (let k = 0; x < w; k++) {
      const bw = 58 + ((hash(k, 3) >>> 0) % 22),
        bh = 70 + ((hash(k, 5) >>> 0) % 14);
      R(x, 140 - bh - 1, bw, bh + 1, K);
      R(x + 1, 140 - bh, bw - 2, bh, cols[k % 4]);
      R(x + 1, 140 - bh, bw - 2, 3, '#c8b494');
      if (snowy) R(x + 1, 140 - bh - 2, bw - 2, 2, '#f8fbff');
      for (let wx = x + 7; wx < x + bw - 12; wx += 14) {
        R(wx - 1, 140 - bh + 11, 10, 14, K);
        R(wx, 140 - bh + 12, 8, 12, '#3a4a66');
      }
      R(x + 6, 116, bw - 12, 22, K);
      R(x + 7, 117, bw - 14, 20, '#2e3a50');
      R(x + 7, 117, bw - 14, 2, '#5a6a8a');
      x += bw;
    }
    // Fifth Avenue, and a plow's clean stripe down it
    R(0, 140, w, 6, snowy ? '#cfd6e0' : '#b8b4aa');
    R(0, 146, w, 34, '#5a5a62');
    for (let xx = 8; xx < w; xx += 26) R(xx, 162, 12, 1, '#d8c060');
    R(0, 180, w, 6, snowy ? '#cfd6e0' : '#b8b4aa');
    // the little park, near, between its two neighbours' side walls
    R(0, 186, w, h - 186, snowy ? '#e6ecf4' : '#7aaa60');
    for (const [wx, ww] of [
      [0, 74],
      [w - 74, 74],
    ]) {
      R(wx, 120, ww, h - 120, K);
      R(wx + (wx ? 1 : 0), 121, ww - 1, h - 121, '#8a5a44');
      for (let yy = 128; yy < h; yy += 6) R(wx + (wx ? 1 : 0), yy, ww - 1, 1, '#7a4c3a');
    }
    // the path, the bench, the lamp post with its cardinal
    R(150, 186, 84, h - 186, snowy ? '#cfd6e0' : '#c8bca0');
    R(96, 236, 44, 5, K);
    R(97, 237, 42, 3, '#8a5a34');
    R(100, 241, 3, 9, K);
    R(133, 241, 3, 9, K);
    if (snowy) R(97, 236, 42, 1, '#f8fbff');
    R(262, 150, 3, 106, K);
    R(263, 150, 1, 106, '#4a4a52');
    R(257, 144, 13, 8, K);
    R(258, 145, 11, 6, '#f0e0a0');
    if (t < 160) {
      R(268, 139, 6, 5, K);
      R(269, 140, 4, 3, '#c0302a');
      R(270, 139, 1, 1, '#c0302a');
    }
    if (snowy)
      for (let i = 0; i < 26; i++) {
        const hh = hash(i, 33) >>> 0,
          sx = (hh % w) + Math.round(Math.sin(t / 40 + i) * 3),
          sy = (((hh >>> 8) % h) + Math.floor(t / 3)) % h;
        R(sx, sy, 2, 2, '#ffffff');
      }
  }
  MODES.r16a = {
    enter() {
      RUN.t = 0;
    },
    update() {
      RUN.t++;
      if (DLG) dlgUpdate();
      if (DLG || mode !== 'r16a') return;
      // B closed a menu without a choice: the gentlest way out, never a dead end
      if (RUN.st === 'page') return RUN.on ? out('left') : setMode('title');
      if (RUN.st === 'after') return out('won');
      if (RUN.st === 'street') return home();
    },
    draw() {
      try {
        if (RUN.st === 'street') drawStreet();
        else drawScene();
      } catch (e) {
        note(e);
        R(0, 0, SW, SH, '#0c0a14');
      }
      if (DLG) dlgDraw();
    },
  };

  // ================================================================== THE PLACE IN TOWN (world art and walking)
  const pick = id => (typeof TFS !== 'undefined' && TFS.find(q => q.id === id)) || null;
  // the page in the little park: a sheet of paper taller than a man, standing on its torn edge in the snow, rows of boxes
  function drawWorldPage() {
    const x0 = PAGE[0][0] * T + 2,
      yb = (PAGE[0][1] + 1) * T - 4,
      w = T * 2 - 4,
      hgt = Math.round(T * 2.3);
    const snowy = SNOWY(),
      sway = (frame >> 5) % 8 === 0 ? 1 : 0;
    F('rgba(0,0,0,.22)', x0 + 2, yb - 3, w - 2, 6);
    // pages fanned behind
    F(K, x0 + 5 + sway, yb - hgt - 4, w - 4, hgt);
    F(PAPER[0], x0 + 6 + sway, yb - hgt - 3, w - 6, hgt - 2);
    // the page
    F(K, x0 - 1, yb - hgt - 1, w + 2, hgt + 2);
    F(PAPER[1], x0, yb - hgt, w, hgt);
    F(PAPER[2], x0, yb - hgt, w, 2);
    F(PAPER[0], x0, yb - hgt, 3, hgt);
    // boxes: four across, six down; the bottom-right one is empty however long you look
    for (let r = 0; r < 6; r++)
      for (let c = 0; c < 4; c++) {
        const bx = x0 + 6 + c * 13,
          by = yb - hgt + 6 + r * 10;
        F(K, bx, by, 10, 7);
        F(PAPER[2], bx + 1, by + 1, 8, 5);
        if ((r * 4 + c) % 3 === 1 && !(r === 5 && c === 3)) {
          F(K, bx + 2, by + 3, 1, 1);
          F(K, bx + 3, by + 4, 1, 1);
          F(K, bx + 4, by + 3, 1, 1);
          F(K, bx + 5, by + 2, 1, 1);
          F(K, bx + 6, by + 1, 1, 1);
        }
        F('#8a7c64', bx + 1, by + 8, 5, 1);
      }
    // torn edge in the snow
    for (let x = x0; x < x0 + w; x += 6) F(snowy ? '#f0f4fa' : '#9a968e', x, yb - 3, 3, 3);
    if (snowy) F('#f8fbff', x0 - 1, yb - hgt - 3, w + 2, 2);
  }
  // blank slips of paper blown out of the park, skittering west across Fifth: the cue from the north sidewalk
  function drawSlips() {
    for (let i = 0; i < 8; i++) {
      const hh = hash(i, 4242) >>> 0,
        span = 20 * T,
        run = (frame * (1 + (hh % 2)) + (hh % span)) % span,
        x = Math.round(782 * T - run),
        y = Math.round((956 + ((hh >>> 4) % 5)) * T + Math.sin((frame + i * 40) / 14) * 5);
      F(K, x - 1, y - 1, 11, 8);
      F(i % 2 ? PAPER[2] : PAPER[1], x, y, 9, 6);
      F('#8a7c64', x + 2, y + 2, 4, 1);
    }
  }
  // Len's own colours: the elder sheet with its greys warmed to an old brown car coat and its colours turned, so he is never
  // mistaken for another draft's man on the same sheet (made once per sheet, from the game's own image, whole pixels)
  const LEN = new Map();
  function lenSheet(d) {
    if (!d || !d.im || !d.im.width) return d;
    if (LEN.has(d)) return LEN.get(d);
    try {
      const c = document.createElement('canvas');
      c.width = d.im.width;
      c.height = d.im.height;
      const g = c.getContext('2d');
      g.drawImage(d.im, 0, 0);
      const D = g.getImageData(0, 0, c.width, c.height),
        q = D.data;
      for (let i = 0; i < q.length; i += 4) {
        if (!q[i + 3]) continue;
        const r = q[i],
          gg = q[i + 1],
          b = q[i + 2],
          mx = Math.max(r, gg, b),
          mn = Math.min(r, gg, b);
        if (mx < 40) continue; // the ink stays
        if (mx - mn < 30 && mx < 200) {
          // greys (coat, trousers, cap): warm brown
          q[i] = Math.min(255, Math.round(mx * 0.95 + 18));
          q[i + 1] = Math.round(mx * 0.72 + 8);
          q[i + 2] = Math.round(mx * 0.48);
        } else if (b > r + 20) {
          // blues: a deep green
          q[i] = Math.round(r * 0.6);
          q[i + 1] = Math.min(255, Math.round(b * 0.8));
          q[i + 2] = Math.round(gg * 0.6);
        }
      }
      g.putImageData(D, 0, 0);
      const out_ = Object.assign({}, d, { im: c, var: {} });
      LEN.set(d, out_);
      return out_;
    } catch (e) {
      LEN.set(d, d);
      return d;
    }
  }
  function drawHim() {
    const s = S(),
      x = Math.round((MAN[0] + 0.5) * T),
      y = Math.round((MAN[1] + 1) * T);
    const d = lenSheet(pick(SNOWY() ? 'winter_em' : 'elder_m') || pick('winter_em'));
    F('rgba(0,0,0,.22)', x - 8, y - 3, 16, 4);
    const dir = HIM.lookT != null && frame - HIM.lookT < 240 ? HIM.look : s.solved ? 'up' : 'left';
    if (d && typeof tfsDraw === 'function') tfsDraw({ d, v: 0 }, x, y, dir, 0);
    if (!s.solved && !(HIM.lookT != null && frame - HIM.lookT < 240)) {
      // the pencil, ticking
      const k = (frame >> 3) % 6 < 3 ? 0 : 2;
      F(K, x - 12, y - 30 - k, 3, 9);
      F('#e0b040', x - 11, y - 29 - k, 1, 7);
    }
  }
  function drawPerson(id) {
    const p = P[id],
      d = pick(SNOWY() ? p.sh[0] : p.sh[1]) || pick(p.sh[0]);
    const x = Math.round((p.at[0] + 0.5) * T),
      y = Math.round((p.at[1] + 1) * T);
    F('rgba(0,0,0,.22)', x - 8, y - 3, 16, 4);
    const dir = p.lookT != null && frame - p.lookT < 240 ? p.look : p.dir;
    if (d && typeof tfsDraw === 'function') tfsDraw({ d, v: p.sh[2] }, x, y, dir, 0);
    if (id === 'mf') {
      // his daughter, beside him, catching snow on a mitten
      const c = pick(SNOWY() ? 'winter_c' : 'child_b');
      if (c && typeof tfsDraw === 'function') tfsDraw({ d: c, v: 0 }, x - 14, y + 2, 'up', (frame >> 6) % 2);
    }
    if (id === 'ym') {
      // the sewing machine in its case, held in front of him
      F(K, x - 9, y - 22, 18, 12);
      F('#5a3a2a', x - 8, y - 21, 16, 10);
      F('#7a5038', x - 8, y - 21, 16, 2);
      F(K, x - 2, y - 25, 4, 3);
    }
    if (id === 'ev') {
      // the hotdish, under foil
      F(K, x - 7, y - 18, 14, 5);
      F('#d8dce4', x - 6, y - 17, 12, 3);
    }
  }
  extend('visibleProps', function (next) {
    const v = next();
    try {
      if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return v;
      if (!near(camX + SW / T / 2, camY + SH / T / 2)) return v;
      const add = [];
      if (!S().solved) {
        add.push({ k: 'r16a', page: 1, x: PAGE[0][0] + 1, y: PAGE[0][1] + 0.97 });
        add.push({ k: 'r16a', slips: 1, x: 780, y: 961 }); // a few blank slips, blowing out across Fifth
      }
      if (manHere()) add.push({ k: 'r16a', him: 1, x: MAN[0] + 0.5, y: MAN[1] + 1 });
      for (const id of PEOPLE) if (here(id)) add.push({ k: 'r16a', who: id, x: P[id].at[0] + 0.5, y: P[id].at[1] + 1 });
      return v.concat(add).sort((a, b) => a.y - b.y);
    } catch (e) {
      note(e);
      return v;
    }
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r16a') return next(p);
    try {
      if (p.page) return drawWorldPage();
      if (p.slips) return drawSlips();
      if (p.him) return drawHim();
      if (p.who) return drawPerson(p.who);
    } catch (e) {
      note(e);
    }
  });
  function personAt(x, y) {
    for (const id of PEOPLE) if (here(id) && P[id].at[0] === x && P[id].at[1] === y) return id;
    return null;
  }
  const blocked = (x, y) => personAt(x, y) || (manHere() && x === MAN[0] && y === MAN[1]) || (!S().solved && inC(PAGE, x, y));
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && near(G.x, G.y)) {
      try {
        const id = personAt(x, y);
        if (id) return talk(id);
        if (manHere() && x === MAN[0] && y === MAN[1]) return manTalk();
        if (inC(PAGE, x, y)) return pageLook();
      } catch (e) {
        note(e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && near(G.x, G.y)) {
      const [dx, dy] = DIRS[dir];
      if (blocked(G.x + dx, G.y + dy)) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });
  if (typeof tfOut === 'function')
    extend('tfOut', function (next, n) {
      if (n && n.x >= PARK[0] && n.x <= PARK[2] && n.y >= PARK[1] && n.y <= PARK[3]) return false;
      return next(n);
    });

  // ================================================================== THE TESTERS' DOOR (title screen, flag only)
  /* STAND-IN */
  const OPT = 'THE PAGE OF BLANKS';
  function testStart() {
    const has = !!loadGame();
    const opts = [
      { t: 'Back', f: () => setMode('title') },
      { t: 'Alone, level 1', f: () => go('alone') },
      { t: 'Two, level 1', f: () => go('two') },
    ];
    if (has) opts.push({ t: 'My own party, as it is', f: () => go('own') });
    RUN.st = 'page';
    setMode('r16a');
    ask('(Test) The page of blanks, by flag. Who goes? Nothing is saved, and everything is put back after. (Stand-in.)', opts);
    function go(kind) {
      let g = loadGame();
      RUN.temp = g ? 0 : 1;
      if (!g) {
        g = newGame({ g: 'girl', name: 'Wren' }, false);
        g.story = 1;
      }
      G = g;
      enterPage('title', kind, 1);
    }
  }
  extendMethod(MODES.title, 'enter', function (next) {
    const r = next.call(this);
    if (this.opts && !this.opts.includes(OPT)) this.opts.splice(Math.max(0, this.opts.indexOf('NEW GAME')) + 1, 0, OPT);
    return r;
  });
  extendMethod(MODES.title, 'update', function (next) {
    if (!this.confirm && pressed.a && this.opts && this.opts[this.sel] === OPT) return testStart();
    return next.call(this);
  });

  // ================================================================== THE DOORS (window.DRAFT_R16_STORY_SHADOW)
  function simFight(policy, kind, lv, maxF, simRead) {
    // headless: the real battle engine, driven frame by frame with a policy over the menu the player would see
    const keepG = G,
      keepMode = mode;
    RUN.sim = 1;
    RUN.simEnd = null;
    RUN.flatMax = 0;
    RUN.simRead = simRead || null;
    let g = newGame({ g: 'girl', name: 'Wren' }, false);
    g.story = 1;
    G = g;
    partyEnsure();
    setParty(kind, lv);
    const cfg = G.party.cfg || (G.party.cfg = Object.assign({}, PARTY_CFG));
    cfg.challenge = 'medium';
    cfg.timing = 'off';
    let frames = 0,
      acts = { right: 0, wrong: 0 },
      n = 0;
    try {
      fight();
      while (!RUN.simEnd && frames < (maxF || 60000)) {
        frames++;
        frame++;
        for (const k in pressed) delete pressed[k];
        const B = BT;
        if (!B) break;
        if (B.phase === 'lose') {
          RUN.simEnd = 'lost';
          break;
        }
        const m = B.menu;
        const ready = m && m.lvl === 'cmd' && m.r16 && !B.msg && !B.msgs.length && !B.act && B.queue.length === 0 && frame - m.r16open >= 6;
        if (policy === 'mash') pressed.a = frames % 2 === 0;
        else if (m && m.lvl === 'tgt') pressed.a = frames % 3 === 0;
        else if (B.phase === 'intro' || B.msg) pressed.a = frames % 9 === 0;
        else if (ready) {
          const b = m.r16;
          const want = b.m === 1 ? (b.k === 'here' ? 'stay' : 'read') : b.up ? 'standby' : 'listen';
          let i;
          if (policy === 'read' || policy === 'mostly') {
            n++;
            if (policy === 'mostly' && n % 5 === 0) i = any(m.list.map((x, j) => j).filter(j => j > 0 && m.list[j].r16 !== want));
            else i = m.list.findIndex(x => x.r16 === want);
          } else if (policy === 'strike') i = m.list.findIndex(x => x.r16 === 'strike');
          else if (policy === 'tick') i = m.list.findIndex(x => x.r16 === 'tick');
          else if (policy === 'random') i = 1 + Math.floor(Math.random() * (m.list.length - 1));
          else if (policy === 'stay') i = Math.max(m.list.findIndex(x => x.r16 === 'stay'), m.list.findIndex(x => x.r16 === 'standby'));
          else if (policy === 'readonly') i = Math.max(m.list.findIndex(x => x.r16 === 'read'), m.list.findIndex(x => x.r16 === 'listen'));
          m.i = i;
          if (m.list[i].r16 === want) acts.right++;
          else acts.wrong++;
          pressed.a = true;
        }
        MODES.battle.update();
      }
    } catch (e) {
      note(e);
      RUN.simEnd = 'error: ' + e;
    }
    const res = { end: RUN.simEnd || 'timeout', frames, acts, m: BT && BT.r16 ? BT.r16.m : null, flat: RUN.flatMax };
    BT = null;
    RUN.sim = 0;
    RUN.on = 0;
    G = keepG;
    for (const k in pressed) delete pressed[k];
    if (keepMode && MODES[keepMode]) mode = keepMode;
    return res;
  }
  Object.assign(D, {
    id: ID,
    state: () => ({ on: RUN.on, st: RUN.st, solved: !!S().solved, left: S().left | 0, lost: S().lost | 0, card: !!S().card }),
    // the World side: where the page stands, where you stand to look at it, and where you are handed back
    world: {
      place: 'Kingsbury Park, the pocket park on the south side of Fifth Avenue just before Superior Street',
      page: PAGE.map(c => c.slice()),
      man: { x: MAN[0], y: MAN[1] },
      stand: { x: STAND[0], y: STAND[1], dir: 'up' },
      handBack: Object.assign({}, HAND),
      onHandBack(f) {
        if (typeof f === 'function') listeners.hand.push(f);
      },
    },
    daimon: {
      note: CARD,
      series: 'unnumbered, no teaser',
      onRead(f) {
        if (typeof f === 'function') listeners.note.push(f);
      },
    },
    start(o) {
      o = o || {};
      if (typeof G === 'undefined' || !G) return false;
      enterPage('world', o.party || 'own', o.lv || 1);
      return true;
    },
    _test: { RUN, P, S, talk, manTalk, enterPage, fight, simFight, board, PAGE, MAN, STAND, BLANKS, drawStreet, drawScene },
  });
  // Christian, Dec 21, 2026 ("yes" to proposal 139): the Kingsbury Park ride set you one cell north of him, facing down,
  // so the kid's sprite covered his head. While he's there, the ride stops at the park's front instead (STAND), looking
  // down at the page with him beside it. No words change.
  if (typeof rideTo === 'function') {
    extend('rideTo', function (next, p) {
      const r = next(p);
      try {
        if (p && p.name === 'Kingsbury Park' && manHere() && Math.abs(G.x - MAN[0]) + Math.abs(G.y - MAN[1]) <= 1) {
          G.x = STAND[0];
          G.y = STAND[1];
          G.dir = 'down';
        }
      } catch (e) {
        note(e);
      }
      return r;
    });
  }
  window.DRAFT_R16_STORY_SHADOW = D;
  return D;
})();
