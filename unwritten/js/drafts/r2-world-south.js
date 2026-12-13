'use strict';
// =====================================================================
//  DRAFT r2-world-south (game bots, round 2, World of Antigo, World Builder South). Hidden: loads only with
//  ?draft=r2-world-south. "The library on a December afternoon": the Antigo Public Library at 617 Clermont, drift stage 1,
//  laid out as rooms you can tell apart inside its real 45 m x 51 m outline (the game's footprint, 1 m tiles): the
//  stacks with Dewey ranges you can read off their end signs, a fiction wall, a children's corner with a story rug, a
//  community jigsaw table, a newspaper lounge, public computers, the circulation desk with a returns cart, and a LOCAL
//  HISTORY ROOM in the back east corner (old card catalog, a reader opened to Antigo's digitized papers, a vertical file,
//  the 1922 county history, two framed pictures).
//
//  WHAT YOU DO: four people in the library have a question about Antigo, pinned to the question board by the door. Nobody
//  hands you the answer. The catalog drawers only tell you WHERE to look (a page, a paper and date, a folder); you go
//  there, read it, and it goes in your notes. Then you tell the person, choosing from what you have actually read
//  (wrong notes get a gentle "not what I asked"). Also: shelve four returned books by Dewey number (the fairy tales go
//  in the 300s, a surprise), help finish the 1886 bird's-eye-view jigsaw, read the 1897 library rules by the desk.
//  Everyone has a first and a second thing to say, and a third once you've helped them.
//  WHO IS THERE (time of day, as the game already does; never the drift): the librarian always; by day the man with the
//  paper, the newcomer at the jigsaw, and a parent and kid at the story rug; from 3 pm and into the evening a high-school
//  student at the computers. Preview: add &sun=30 (the game's own daylight preview) and/or &hour=16.
//
//  HOW TO REACH IT: NEW GAME > EXPLORE TOWN (you start at the Fig Tree's door). Walk up Clermont (north) one block on
//  the east sidewalk; the library's door faces Clermont, so step right (east) into it. Or M (the map) > the Places list >
//  Antigo Public Library, then step right. Inside: the desk is right of the door, the question board left of it, the
//  local history room is the back right corner.
//
//  THE DOOR FOR THE STORIES SIDE (Daimon is the hinge): DRAFT_SOUTH_LIB.door. On the reader in the local history room,
//  the last choice is "The newest page". Past the newest scanned page of Antigo's papers the reader shows one more
//  page: newsprint-coloured, no masthead, no date, nothing printed. At stage 1 it is only the slot where the next issue
//  will go (the librarian says so). A Stories draft can push a function onto DRAFT_SOUTH_LIB.door.hooks; if one returns
//  lines, they are shown on that blank page instead (stage 2: a page printed before it happened, a ledger, a name).
//  Undoing it is already built in: the same reader holds the real dated pages. Cross-link to r1-world-south: 617 Clermont
//  was the 1900 City Hall's address, where the "nine slow taps" bell of the Sept. 1899 proposal would have rung.
//
//  STATE: nothing here writes to G or the game's storage keys. Notes found, questions answered, books shelved and jigsaw
//  pieces live in DRAFT_SOUTH_LIB and in localStorage under 'unwritten-draft-r2-world-south' only (try/catch; works
//  without it). The draft's layout replaces the library's stand-in grid only while the flag is on. Without the flag the
//  game is unchanged.
//
//  SOURCES (every fact; told in our own words, quotes only from works printed before 1931):
//   - 617 Clermont was the 1900 City Hall's address for about 90 years (ADJ, Jan. 29, 1991, p. 3); in use by Feb. 1900,
//     finishing work resumed May 1900 (ADJ, May 12, 1900, p. 5); approved 1899, $10,000 in 20-year bonds (AR, Sept. 14,
//     1899, p. 4; WNI, Sept. 23, 1899, p. 7); the proposed curfew, the "city fire bell nine slow taps" at 9 p.m. (AR,
//     Sept. 14, 1899, p. 4; PROBABLE reading of a cut-off excerpt; whether it passed is OPEN). By 2014 617 Clermont was
//     the library's address (ADJ, Nov. 17, 2014, p. 2). UNCERTAIN, said so in the game: whether the library uses the
//     1900 City Hall building itself. All from claude/fifth-avenue-history.md.
//   - The Carnegie library opened Nov. 7, 1905, at Seventh and Superior; Carnegie grant approved at $12,500, raised to
//     $15,000; architect Allan D. Conover (National Register nomination, 1978, NRIS 78000115, via
//     claude/historical-society.md). It is the county historical museum at 404 Superior now. The library left that
//     building in 1997 (Wikipedia, "Antigo Public Library", checked Dec 13, 2026; also js/core/museum.js). Where it went
//     next, and when it reached 617 Clermont, is NOT in our sources: the game does not say.
//   - The first free library, 1897: opened April 17 with 172 volumes; open Tuesdays and Saturdays; the three rules
//     (Dessureau, History of Langlade County, 1922, pp. 40-41, public domain; the same quotes as js/core/museum.js).
//     "Equipped then with but 1529 volumes, it now has 11,525 volumes" (same, p. 41). Photo cards lib1922 and bird1886
//     are the book's plates (assets/museum, already in the game).
//   - Street names (Dessureau 1922, p. 99, public domain, as quoted in museum.js): Clermont for Fulton's steamboat; Fulton;
//     Watson and the planet Vulcan (the pencil note: Watson's 22 real asteroids; Vulcan never confirmed).
//   - The 1886 bird's-eye view's key: Weed's saw and planing mill, a broom handle factory, a hub and spoke factory, the
//     Pioneer Iron Works, the roundhouse (museum.js; Norris, Wellge & Co., 1886, Library of Congress).
//   - Papers on the reader (all claude/fifth-avenue-history.md): "Our annual fire was a little late" (AR, Jan. 5, 1893,
//     p. 1; a saloon and three stores, by the county history's count); Wigderson's formal opening Sat. Dec. 3, 1910, "the
//     doors had to be locked" four times (DJ, Dec. 5, 1910, p. 3); the new Palace opened Christmas Day 1913 with 700 seats
//     (ADJ, Dec. 20, 1913, p. 1; WNI, Dec. 26, 1913, p. 1); Feb. 1922 blizzards, no trains on the Ashland division Feb. 23,
//     first trains through Feb. 28 (ADJ, Feb. 23 and Feb. 28, 1922, p. 1).
//   - The library's digitized Antigo newspapers, 1882 onward (antigopl.historyarchives.online; the project's own research
//     used it, claude/fifth-avenue-history.md "Sources"). That it is opened on a reader in a local history room is a
//     STAND-IN (the real room, the card catalog and every object's place are invented until Christian has photos).
//   - Dewey numbers: 398.2 folk and fairy tales (300s), 635 gardening, 155 differential psychology, 977.5 Wisconsin;
//     the game's own DEWEY table (shops.js) for the classes.
//   Rules kept: library staff generic ("the librarian"); patrons generic and made up; no business or institution a
//   villain; no deaths, crimes or private names; nothing states the game's purpose; no real-clock drift, no daily hooks.
//
//  OPEN FOR CHRISTIAN: every line (all stand-ins); photos of the real library to replace the invented layout; whether the
//  library sits in the 1900 City Hall building (open check 8 in fifth-avenue-history.md); whether the library would like
//  to be shown with a local history room and a reader at all; what (if anything) prints on the blank page at stage 2.
//  ART WAITING (no ChatGPT this round; props are canvas-drawn): see the prompt at the bottom of this file.
// =====================================================================
const DRAFT_SOUTH_LIB = (() => {
  const KEY = 'unwritten-draft-r2-world-south';
  const S = {
    on: false,
    cards: {}, // notes read: id -> 1
    talks: {}, // person id -> times talked
    solved: {}, // person id -> 1
    shelved: {}, // book id -> 1
    carry: null, // book id in hand
    puzzle: 0, // pieces placed, of 24
    pinned: {}, // person id -> 1 answered on the board while away, 2 they've seen it
    openRead: {}, // pencil cards read in the OPEN QUESTIONS drawer
    pageSeen: false,
    door: {
      id: 'r2-south-blank-page',
      where: 'Antigo Public Library (617 Clermont), local history room, the newspaper reader: "The newest page"',
      what: 'one page past the newest scanned issue: newsprint-coloured, no masthead, no date, nothing printed',
      seen: false,
      open: ['same walls: is the library the 1900 City Hall building?', 'the 1899 nine-slow-taps curfew bell: did it pass?'], // the OPEN QUESTIONS drawer
      hooks: [], // Stories drafts: push (state) => lines | null; non-null lines are shown on the blank page instead
    },
  };
  function load() {
    try {
      const o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (o && typeof o === 'object') {
        for (const k of ['cards', 'talks', 'solved', 'shelved', 'pinned', 'openRead']) if (o[k] && typeof o[k] === 'object') S[k] = o[k];
        S.carry = typeof o.carry === 'string' ? o.carry : null;
        S.puzzle = Math.max(0, Math.min(24, o.puzzle | 0));
        S.door.seen = !!o.seen;
      }
    } catch (e) {}
  }
  function save() {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          cards: S.cards,
          talks: S.talks,
          solved: S.solved,
          shelved: S.shelved,
          pinned: S.pinned,
          openRead: S.openRead,
          carry: S.carry,
          puzzle: S.puzzle,
          seen: S.door.seen,
        })
      );
    } catch (e) {}
  }
  load();
  S.save = save;
  return S;
})();

(function r2South() {
  const S = DRAFT_SOUTH_LIB;
  const HOOK = typeof ROOM_HOOK !== 'undefined' && ROOM_HOOK['Antigo Public Library'];
  if (!HOOK || typeof extend !== 'function') return;
  S.on = true;
  const K = '#1a1410'; // the outline

  // ---------- time of day: who is in (the game's daylight, plus the Antigo clock hour; never the drift) ----------
  const qs = new URLSearchParams(location.search);
  function hourNow() {
    const q = qs.get('hour');
    if (q != null && /^\d{1,2}$/.test(q)) return +q % 24;
    try {
      return (
        +new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', hour12: false }).format(
          new Date()
        ) % 24
      );
    } catch (e) {
      return new Date().getHours();
    }
  }
  const day = () => typeof SKY === 'undefined' || (SKY.d || 0) < 0.35;
  const late = () => {
    const h = hourNow();
    return h >= 23 || h < 5;
  };
  const afterSchool = () => !late() && (hourNow() >= 15 || !day());
  const snowy = () => typeof SKY === 'undefined' || SKY.phase === 'snow';
  // a greeting that follows the clock and the sky (round 1's "Morning!" after dark must not happen here)
  function greet() {
    const h = hourNow();
    if (h >= 23 || h < 5) return 'Up late, huh.'; // STAND-IN (Christian writes this)
    if (!day() || h >= 17) return 'Evening.'; // STAND-IN
    return h < 12 ? 'Morning.' : 'Afternoon.'; // STAND-IN
  }

  // ---------- notes you can find (each read in a real source in the room) ----------
  const CARDS = {
    clermont: { t: 'Clermont: a steamboat' },
    watson: { t: 'Watson St. and Vulcan' },
    carnegie: { t: 'The 1905 Carnegie library' },
    rules1897: { t: 'The 1897 library rules' },
    cityhall: { t: '617 Clermont: City Hall' },
    bell1899: { t: '1899: nine slow taps' },
    fire1893: { t: '1893: the annual fire' },
    wig1910: { t: 'Dec 1910: doors locked' },
    palace1913: { t: 'Dec 1913: the Palace' },
    blizzard: { t: 'Feb 1922: no trains' },
  };
  function note(id) {
    if (!CARDS[id] || S.cards[id]) return;
    S.cards[id] = 1;
    S.save();
  }

  // ---------- the people (generic and made up; looks via FOLKS, the game's own generator) ----------
  Object.assign(FOLKS, {
    r2s_reader: {
      skin: '#e2b48e',
      hair: '#c8c4bc',
      shirt: '#5a6a3a',
      shirt2: '#c8b898',
      pants: '#4a4a52',
      shoes: '#3a2a20',
      glasses: 1,
      look: { age: 'elder', top: 'sweater' },
    },
    r2s_student: {
      skin: '#a8714e',
      hair: '#1e1612',
      shirt: '#2a3a5a',
      shirt2: '#e8c030',
      pants: '#3a3a44',
      shoes: '#e8e4dc',
      sc: 0.92,
    },
    r2s_newcomer: {
      skin: '#f0c8a8',
      hair: '#a8642a',
      shirt: '#a8281f',
      shirt2: '#eef1f6',
      pants: '#2a3a5a',
      shoes: '#5a3a22',
      look: { neck: 'scarf' },
    },
    r2s_parent: {
      skin: '#d9a77c',
      hair: '#5a3a24',
      shirt: '#4f7a3a',
      shirt2: '#2e4a24',
      pants: '#3a4458',
      shoes: '#2a2224',
    },
    r2s_kid: {
      skin: '#ecc19c',
      hair: '#8a5a2a',
      shirt: '#3a8ad8',
      shirt2: '#e8c030',
      pants: '#2a3a5a',
      shoes: '#e84a3a',
      sc: 0.8,
      look: { hat: 'beanie', hc: '#e84a3a' },
    },
  });
  // STAND-IN (Christian writes every line below)
  const PEOPLE = [
    {
      id: 'reader',
      folk: 'r2s_reader',
      name: 'Man with the paper',
      at: [39, 30],
      when: () => day() && !late(),
      card: 'cityhall',
      first: () => [
        // STAND-IN (Christian writes this)
        ['Man with the paper', greet() + ' I read the paper here. It’s warmer than my kitchen and somebody else pays the heat.'],
      ],
      second: [
        // STAND-IN (Christian writes this)
        [
          'Man with the paper',
          'My dad always called this corner “City Hall.” Was it ever? Or is that one of his stories? I pinned it on the board.',
        ],
      ],
      ask: 'Man with the paper: So. Was this City Hall?',
      // STAND-IN (Christian writes this): when you answered their card on the board while they were away
      pinned: [['Man with the paper', 'Somebody wrote under my card: City Hall, 617 Clermont, about ninety years. In pencil. Neat hand. Was that you?']],
      right: [
        // STAND-IN (Christian writes this). Facts: ADJ Jan. 29, 1991, p. 3; ADJ May 12, 1900, p. 5 (fifth-avenue-history.md)
        ['', 'You tell him what the 1991 Journal said: City Hall stood at 617 Clermont for about ninety years, in use by 1900.'],
        ['Man with the paper', 'Ninety years. Huh. So the old man was right about the address.'],
        [
          'Man with the paper',
          'Whether these are the same walls, the paper doesn’t say? Then that’s a question for somebody to look up. Maybe me.',
        ],
      ],
      after: [
        // STAND-IN (Christian writes this)
        [['Man with the paper', 'I told my sister. She says Dad was wrong about everything else, so it evens out.']],
        [['Man with the paper', 'The sports page is on the rack if you want it. I already know how it ends.']],
      ],
    },
    {
      id: 'student',
      folk: 'r2s_student',
      name: 'Student',
      at: [37, 40],
      when: afterSchool,
      card: 'clermont',
      first: [
        // STAND-IN (Christian writes this)
        ['Student', 'Shh, I’m “researching.” Which means the internet keeps telling me about some city in France.'],
      ],
      second: [
        // STAND-IN (Christian writes this)
        [
          'Student',
          'History project: why is it called Clermont Street? There’s no Mr. Clermont in Antigo that I can find.',
        ],
      ],
      ask: 'Student: Did you figure out Clermont?',
      // STAND-IN (Christian writes this): when you answered their card on the board while they were away
      pinned: [['Student', 'Somebody answered my card. A STEAMBOAT. I would never have guessed a boat.']],
      right: [
        // STAND-IN (Christian writes this). Fact: Dessureau 1922, p. 99 (public domain)
        ['', 'You read it out of the 1922 History: “Clermont—In honor of Robert Fulton’s steamboat, The Clermont.”'],
        ['Student', 'A BOAT? The street is named after a boat?'],
        ['Student', 'Wait. Fulton Street is right there too. Edison. Morse. Somebody was naming the whole town after inventions.'],
      ],
      after: [
        // STAND-IN (Christian writes this)
        [['Student', 'I’m citing a book from 1922. My teacher is going to think I time-traveled.']],
        [['Student', 'Fun fact for you: there’s a Watson Street too. Look it up. It gets weird.']],
      ],
    },
    {
      id: 'newcomer',
      folk: 'r2s_newcomer',
      name: 'Newcomer',
      at: [18, 33],
      when: day,
      card: 'carnegie',
      first: [
        // STAND-IN (Christian writes this)
        ['Newcomer', 'We moved up in October. Somebody said the puzzle table is how you meet people here. So far, I’ve met the puzzle.'],
      ],
      second: [
        // STAND-IN (Christian writes this)
        ['Newcomer', 'A woman at church told me this isn’t Antigo’s first library. Where was the old one? Is it still standing?'],
      ],
      ask: 'Newcomer: Did you find where the old library was?',
      // STAND-IN (Christian writes this): when you answered their card on the board while they were away
      pinned: [['Newcomer', 'Somebody answered my card: the old library is the museum now. I’m going this week.']],
      right: [
        // STAND-IN (Christian writes this). Facts: National Register nomination 1978; Wikipedia (1997)
        [
          '',
          'You tell her: the Carnegie library opened November 7, 1905, at Seventh and Superior. The library moved out in 1997.',
        ],
        ['Newcomer', 'And the building? ... The museum? The one with the train out front? I drove past it twice this week.'],
        ['Newcomer', 'I’m going to go in. On purpose this time.'],
      ],
      after: [
        // STAND-IN (Christian writes this)
        [['Newcomer', 'I’ve met two people and a steam engine this week. I think I live here now.']],
        [['Newcomer', 'Edge pieces first. That’s the only rule I know for certain.']],
      ],
    },
    {
      id: 'kid',
      folk: 'r2s_kid',
      name: 'Kid',
      at: [6, 34],
      when: () => day() && !late(),
      card: 'blizzard',
      first: () => [
        // STAND-IN (Christian writes this)
        snowy()
          ? ['Kid', 'It’s snowing SO much. Do you think school gets canceled? Do you think EVERYTHING gets canceled?']
          : ['Kid', 'I’m waiting for snow. The library has a whole shelf about snow. I checked.'],
      ],
      second: [
        // STAND-IN (Christian writes this)
        ['Kid', 'Has it ever snowed so much that the trains stopped? Like, all the trains? Mom says go ask the librarian. I’m asking you.'],
      ],
      ask: 'Kid: Did the trains ever stop?',
      // STAND-IN (Christian writes this): when you answered their card on the board while they were away
      pinned: [['Kid', 'Somebody wrote on my card! 1922! Five days! Mom read it to me TWICE.']],
      right: [
        // STAND-IN (Christian writes this). Fact: ADJ Feb. 23 and Feb. 28, 1922, p. 1
        ['', 'You tell the kid: February 1922. Two blizzards. On the 23rd no trains ran on the whole division. They got through on the 28th.'],
        ['Kid', 'FIVE DAYS?! In a book? You read it in a REAL paper?'],
        ['Kid', 'Mom! Mom. It was 1922 and nobody could go anywhere and it’s in the computer.'],
      ],
      after: [
        // STAND-IN (Christian writes this)
        [['Kid', 'I’m going to be a snow scientist. Or a train driver. Or both on the same day.']],
        [['Kid', 'Mom says five days was a long time ago and to stop hoping.']],
      ],
    },
  ];
  const PARENT = {
    id: 'parent',
    folk: 'r2s_parent',
    name: 'Parent',
    at: [9, 37],
    when: () => day() && !late(),
  };

  // ---------- the returns cart: four books to shelve by number ----------
  const BOOKS = [
    { id: 'potato', t: 'a book on growing potatoes', n: '635', c: 6 },
    { id: 'fairy', t: 'a big book of fairy tales', n: '398.2', c: 3 },
    { id: 'jung', t: 'a book about personality types', n: '155', c: 1 },
    { id: 'wis', t: 'a history of Wisconsin', n: '977.5', c: 9 },
  ];

  // ---------- the layout (only while the flag is on): rooms you can tell apart in the real outline ----------
  const baseLayout = HOOK.layout,
    baseLook = HOOK.look;
  Object.defineProperty(HOOK, 'line', {
    configurable: true,
    enumerable: true,
    get: () =>
      // STAND-IN (Christian writes this)
      'The Antigo Public Library, 617 Clermont. ' +
      (snowy() ? 'Boot mats dark with snowmelt, the heat up high, ' : 'The doors sigh shut behind you, ') +
      (day() && !late() ? (hourNow() < 12 ? 'a morning hush.' : 'an afternoon hush.') : 'the windows dark, the lamps on.'),
  });
  HOOK.layout = function (F, c) {
    const r = baseLayout ? baseLayout.call(this, F, c) : undefined;
    if (F.W < 44 || F.H < 50 || c.fx0 !== 1 || c.fy0 !== 1 || c.xs !== 29) return r; // a different outline: keep the stand-in
    const R = F.R;
    const lib = (F.npcs || []).find(n => n.folk === 'librarian') || { folk: 'librarian' };
    for (let v = 1; v <= 49; v++) for (let u = 1; u <= 43; u++) if ('WOe '.indexOf(R[v][u]) < 0) R[v][u] = '.';
    const set = (u, v, ch) => {
      if (R[v] && R[v][u] === '.') R[v][u] = ch;
    };
    // fiction along the west wall; large print and audiobooks along the east wall
    for (let v = 1; v <= 27; v++) set(1, v, 'K');
    for (let v = 14; v <= 27; v++) set(43, v, 'K');
    // the local history room, back east corner: a partition with an opening
    for (let v = 1; v <= 12; v++) R[v][33] = 'W';
    for (let u = 33; u <= 43; u++) R[12][u] = 'W';
    R[12][38] = '.';
    for (let u = 34; u <= 37; u++) set(u, 1, 'L');
    set(40, 1, 'i'); // the 1886 bird's-eye view, framed
    set(42, 1, 'i'); // the 1922 library photo, framed
    set(35, 4, 'C');
    set(36, 4, 'C');
    set(40, 4, 'R');
    set(42, 7, 'F');
    set(42, 8, 'F');
    set(35, 8, 'T');
    set(36, 8, 'T');
    set(35, 9, 'h');
    set(36, 7, 'h');
    // the stacks: horizontal ranges; Dewey class by order, back to front, left to right
    const ranges = [];
    const blocks = [
      [3, 9, [3, 5, 7, 9, 11]],
      [11, 17, [3, 5, 7, 9, 11]],
      [19, 25, [3, 5, 7, 9, 11]],
      [3, 9, [15, 17, 19, 21, 23, 25]],
      [11, 17, [15, 17, 19, 21, 23, 25]],
      [19, 25, [15, 17, 19, 21, 23, 25]],
      [32, 41, [15, 17, 19, 21, 23, 25]],
    ];
    for (const [x0, x1, rows] of blocks) for (const y of rows) ranges.push({ x0, x1, y });
    ranges.forEach((g, i) => {
      g.c = Math.floor((i * 10) / ranges.length);
      g.sign = i === 0 || ranges[i - 1].c !== g.c || ranges[i - 1].x0 !== g.x0;
      for (let u = g.x0; u <= g.x1; u++) set(u, g.y, 'K');
    });
    // the children's corner: picture-book bins, the story rug, beanbags
    for (let u = 2; u <= 11; u++) if (u !== 7) set(u, 29, 'G');
    for (let v = 32; v <= 36; v++) for (let u = 4; u <= 9; u++) if (R[v][u] === '.') R[v][u] = 'g';
    set(3, 39, 'h');
    set(5, 39, 'h');
    set(2, 31, 'P');
    // the jigsaw table, reading tables
    set(16, 33, 'J');
    set(17, 33, 'J');
    set(16, 32, 'h');
    for (const [u, v] of [
      [14, 40],
      [20, 40],
      [14, 44],
      [20, 44],
    ]) {
      set(u, v, 'T');
      set(u + 1, v, 'T');
      set(u, v + 1, 'h');
      set(u + 1, v - 1, 'h');
    }
    // the newspaper lounge and the computers (east)
    set(42, 29, 'l');
    set(42, 30, 'l');
    set(37, 32, 'h');
    set(38, 32, 'T');
    set(39, 32, 'h');
    set(41, 34, 'P');
    for (const u of [34, 36, 38, 40]) set(u, 39, 'd');
    // the circulation desk (right of the door), the returns cart, the question board, the 1897 rules, the boot tray
    for (const u of [32, 33, 34]) set(u, 45, 'c');
    set(35, 45, 'k');
    for (const u of [32, 34, 35]) set(u, 44, 'x');
    set(37, 47, 'u');
    set(25, 46, 'b');
    set(35, 48, 'a');
    set(31, 49, 'z');
    set(27, 49, 'z');
    set(2, 48, 'P');
    set(42, 48, 'P');
    // the people
    lib.x = 33;
    lib.y = 44;
    const npcs = [lib];
    const free = (u, v) => R[v] && (R[v][u] === '.' || R[v][u] === 'g');
    for (const p of PEOPLE.concat([PARENT])) {
      const [u, v] = p.at;
      if (!free(u, v)) continue;
      npcs.push({ x: u, y: v, folk: p.folk, name: p.name, when: p.when, r2s: p.id });
    }
    F.npcs = npcs;
    F.r2s = { ranges };
    for (const n of F.npcs) if (n.r2s) n.talk = () => talk(n.r2s);
    // the librarian: the tour stays, local history and the cart join it
    const tour = lib.talk;
    lib.talk = () => librarianTalk(tour);
    return r;
  };
  HOOK.zone = (F, x, y) => {
    if (!F.r2s) return null;
    if (x >= 34 && y <= 11) return 'LOCAL HISTORY';
    if (x <= 12 && y >= 29 && y <= 41) return 'CHILDREN';
    if (x >= 34 && y >= 28 && y <= 36) return 'NEWSPAPERS';
    if (x >= 33 && y >= 37 && y <= 42) return 'COMPUTERS';
    if (x === 2 && y <= 27) return 'FICTION A-Z';
    if (y <= 26) {
      const g = F.r2s.ranges.find(q => (q.y === y || q.y === y + 1 || q.y === y - 1) && x >= q.x0 - 1 && x <= q.x1 + 1);
      if (g) return 'STACKS · ' + g.c + '00s';
      return 'STACKS';
    }
    return null;
  };

  // ---------- talking ----------
  function person(id) {
    return PEOPLE.find(p => p.id === id);
  }
  function talk(id) {
    if (id === 'parent') {
      // STAND-IN (Christian writes this)
      const k = (S.talks.parent = (S.talks.parent || 0) + 1);
      S.save();
      return say(
        S.solved.kid
          ? [['Parent', 'Thank you. That’s the first fact all week that made it home without me having to say it twice.']]
          : k % 2
            ? [['Parent', 'Story time’s done, but we’re not ready for the cold yet. Five more minutes. It’s always five more minutes.']]
            : [['Parent', 'If you see a red mitten, it’s ours. There’s always one red mitten somewhere.']]
      );
    }
    const p = person(id);
    const k = S.talks[id] || 0;
    S.talks[id] = k + 1;
    S.save();
    if (S.solved[id] && S.pinned && S.pinned[id] === 1) {
      S.pinned[id] = 2;
      S.save();
      return say(p.pinned);
    }
    if (S.solved[id]) return say(p.after[k % p.after.length]);
    if (k === 0) return say(typeof p.first === 'function' ? p.first() : p.first);
    if (k === 1) return say(p.second, () => askAbout(p));
    return askAbout(p);
  }
  function askAbout(p) {
    const ids = Object.keys(S.cards).filter(k => CARDS[k]);
    const opts = ids.map(k => ({ t: CARDS[k].t, f: () => answer(p, k) }));
    // STAND-IN (Christian writes this)
    opts.push({ t: ids.length ? 'Not yet' : 'I haven’t looked yet' });
    ask(p.ask, opts);
  }
  function answer(p, k) {
    if (k !== p.card)
      // STAND-IN (Christian writes this)
      return say([[p.name, 'Huh. That’s interesting. It’s just not what I asked.']]);
    S.solved[p.id] = 1;
    S.save();
    say(p.right);
  }
  function librarianTalk(tour) {
    const n = Object.keys(S.solved).length;
    const opts = [
      { t: 'The library tour', f: () => (tour ? tour() : null) },
      { t: 'Local history?', f: localHelp },
      { t: 'The returns cart', f: cartHelp },
      { t: 'My notes', f: notes },
      { t: 'Thanks' },
    ];
    // STAND-IN (Christian writes this)
    const hello =
      n >= 4
        ? 'Librarian: ' + greet() + ' You answered every card on the board. Usually that takes us a week.'
        : !day() || late()
          ? 'Librarian: ' + greet() + ' It gets quiet after dark. Good reading weather, though.'
          : 'Librarian: ' + greet() + (snowy() ? ' Stamp the snow off.' : '') + ' What can I help you find?';
    ask(hello, opts);
  }
  function localHelp() {
    // STAND-IN (Christian writes this)
    say([
      ['Librarian', 'Back corner, on the right. Antigo’s papers are scanned, back to the 1880s. The reader’s open to them.'],
      [
        'Librarian',
        'Start at the old card catalog. The drawers won’t tell you the answer. They tell you where it is. That part’s yours.',
      ],
    ]);
  }
  function cartHelp() {
    const left = BOOKS.filter(b => !S.shelved[b.id]).length;
    // STAND-IN (Christian writes this)
    say(
      left
        ? [
            ['Librarian', 'Returns. Take one, read the number on the spine, and find the range with that number on its end sign.'],
            ['Librarian', 'Fiction goes by author, along the west wall. Everything with a number goes in the stacks.'],
          ]
        : [['Librarian', 'Cart’s empty. You’ve got a shelver’s eye. The fairy tales fool everybody the first time.']]
    );
  }
  function notes() {
    const ids = Object.keys(S.cards).filter(k => CARDS[k]);
    if (!ids.length)
      // STAND-IN (Christian writes this)
      return say([['', 'Your notes are empty. Try the local history room, back right.']]);
    say([['', 'Your notes: ' + ids.map(k => CARDS[k].t).join('; ') + '.']]);
  }

  // ---------- looking at things ----------
  function rangeAt(F, x, y) {
    return F.r2s && F.r2s.ranges.find(g => g.y === y && x >= g.x0 && x <= g.x1);
  }
  HOOK.look = function (F, x, y, t, n) {
    if (!F.r2s) return baseLook ? baseLook.call(this, F, x, y, t, n) : false;
    if (n) return false; // people answer for themselves
    switch (t) {
      case 'K':
        return lookShelf(F, x, y);
      case 'G':
        // STAND-IN (Christian writes this)
        say([['', 'Picture books in low bins, face out. A dinosaur, a moose in a sweater, a lighthouse, a bear asleep.']]);
        return true;
      case 'L':
        return lookLocal();
      case 'C':
        return lookCatalog();
      case 'R':
        return lookReader();
      case 'F':
        return lookFile();
      case 'i':
        return lookFrame(x);
      case 'J':
        return lookPuzzle();
      case 'u':
        return lookCart();
      case 'b':
        return lookBoard();
      case 'a':
        note('rules1897');
        say([
          ['', 'A framed card by the desk: THE FIRST FREE LIBRARY, 1897. It opened April 17 with 172 volumes.'],
          ['', '“The library was open two times a week, Tuesdays and Saturdays.”'],
          [
            '',
            '“Rules were: 1.—No one allowed behind desk except librarian. 2.—No cards issued to children under 12. 3.—Unnecessary conversation prohibited.”',
          ],
        ]);
        if (DLG) DLG.credit = 'Dessureau, 1922. Public domain.';
        return true;
      case 'l':
        // STAND-IN (Christian writes this)
        say([['', 'The newspaper rack: today’s papers on wooden poles, the local one on top, already a little rumpled.']]);
        return true;
      case 'z':
        // STAND-IN (Christian writes this)
        say([['', 'A boot tray full of melting snow, and a coat tree hung with scarves. One red mitten on the floor.']]);
        return true;
      case 'g':
        return false;
      case 'd':
        // STAND-IN (Christian writes this)
        say([['', 'A public computer. Somebody left the library’s catalog open, searching “snowmobile trails.”']]);
        return true;
    }
    return baseLook ? baseLook.call(this, F, x, y, t, n) : false;
  };
  function lookShelf(F, x, y) {
    if (x === 1) {
      say([['', 'Fiction, A to Z by author, all down the west wall.']]); // STAND-IN (Christian writes this)
      return true;
    }
    if (x === 43) {
      say([['', 'Large-print books and audiobooks.']]); // STAND-IN (Christian writes this)
      return true;
    }
    const g = rangeAt(F, x, y);
    if (!g) return false;
    const D = typeof DEWEY !== 'undefined' ? DEWEY[g.c] : [g.c + '00', '', ''];
    if (S.carry) {
      const b = BOOKS.find(q => q.id === S.carry);
      if (b && b.c === g.c) {
        S.shelved[b.id] = 1;
        S.carry = null;
        S.save();
        const left = BOOKS.filter(q => !S.shelved[q.id]).length;
        // STAND-IN (Christian writes this)
        say([
          ['', 'You slide ' + b.t + ' (' + b.n + ') into the ' + D[0] + 's, between its neighbors. It fits.'],
          [
            '',
            b.id === 'fairy'
              ? 'Folk and fairy tales live at 398, with customs and folklore, in the social sciences. Not with the novels.'
              : left
                ? left + ' left on the cart.'
                : 'That was the last one on the cart.',
          ],
        ]);
        return true;
      }
      // STAND-IN (Christian writes this)
      say([['', 'The end sign says ' + D[0] + 's: ' + D[1] + '. The spine says ' + (b ? b.n : '?') + '. Not here.']]);
      return true;
    }
    say([
      ['', 'Shelf ' + D[0] + 's: ' + D[1] + '.'],
      ['', D[2]],
    ]);
    return true;
  }
  function lookCart() {
    if (S.carry) {
      const b = BOOKS.find(q => q.id === S.carry);
      say([['', 'You’re carrying ' + (b ? b.t + ', spine ' + b.n : 'a book') + '. Find its range.']]); // STAND-IN
      return true;
    }
    const b = BOOKS.find(q => !S.shelved[q.id]);
    if (!b) {
      say([['', 'The returns cart is empty. Somebody will fill it again by closing.']]); // STAND-IN
      return true;
    }
    ask('The returns cart. On top: ' + b.t + '. The spine says ' + b.n + '.', [
      {
        t: 'Take it to shelve',
        f: () => {
          S.carry = b.id;
          S.save();
          say([['', 'You take ' + b.t + '. ' + b.n + ': the stacks are behind the reading tables.']]); // STAND-IN
        },
      },
      { t: 'Leave it' },
    ]);
    return true;
  }
  function lookBoard() {
    const open = PEOPLE.filter(p => !S.solved[p.id]);
    // STAND-IN (Christian writes this)
    const Q = {
      reader: 'WAS THIS EVER CITY HALL?',
      student: 'WHY “CLERMONT” STREET??',
      newcomer: 'WHERE WAS THE OLD LIBRARY?',
      kid: 'DID TRAINS EVER STOP FOR SNOW?',
    };
    if (!open.length) {
      say([['', 'The question board. Every card has an answer on it now, and somebody drew a little star.']]);
      return true;
    }
    const here = id => {
      const F = typeof ROOMS !== 'undefined' && G && G.inside && ROOMS[G.inside.f],
        n = F && F.npcs.find(q => q.r2s === id);
      return !!(n && !roomNpcGone(n));
    };
    // the board is finishable at any hour: an away person's card can be answered in pencil, from your own notes
    ask(
      'The question board. Index cards in different handwriting. Pencil on a string. Which card?',
      open
        .map(p => ({
          t: Q[p.id],
          f: () => {
            if (here(p.id)) return say([['', 'Whoever wrote that one is here in the library. Ask them yourself.']]);
            const ids = Object.keys(S.cards).filter(k => CARDS[k]);
            if (!ids.length) return say([['', 'You don’t have anything to write yet. The local history room is back right.']]);
            ask(
              'Write an answer under “' + Q[p.id] + '”',
              ids
                .map(k => ({
                  t: CARDS[k].t,
                  f: () => {
                    if (k !== p.card) return say([['', 'You hold the pencil over the card. That doesn’t answer it.']]);
                    S.solved[p.id] = 1;
                    S.pinned[p.id] = 1;
                    S.save();
                    say([['', 'You write it under the question, with where you read it, and pin the card back up.']]);
                  },
                }))
                .concat([{ t: 'Not yet' }])
            );
          },
        }))
        .concat([{ t: 'Done' }])
    );
    return true;
  }
  function lookCatalog() {
    // STAND-IN prop (an old card catalog relabeled for local history is invented); the pointers are the real sources
    ask('An old oak card catalog. Brass pulls, typed labels. Which drawer?', [
      {
        t: 'ANTIGO: STREETS',
        f: () =>
          say([
            ['', 'A typed card: Antigo, streets, names of. SEE: Dessureau, History of Langlade County (1922), page 99.'],
            ['', 'Pencilled under it: “Local history shelf, top row.”'],
          ]),
      },
      {
        t: 'ANTIGO: CITY HALL',
        f: () =>
          say([
            ['', 'A card: City Hall, 1899 to about 1990. SEE: Antigo Daily Journal, January 29, 1991, page 3.'],
            ['', 'And: Antigo Republican, September 14, 1899, page 4. “Papers on the reader.”'],
          ]),
      },
      {
        t: 'ANTIGO: LIBRARIES',
        f: () => say([['', 'A card: Antigo Public Library, history of. SEE: the vertical file, folder LIBRARY.']]),
      },
      { t: 'OPEN QUESTIONS', f: openQuestions },
      {
        t: 'ANTIGO: WEATHER',
        f: () =>
          say([
            ['', 'A card: Storms and blizzards. SEE: Antigo Daily Journal, February 23, 1922, page 1.'],
            ['', 'In pencil: “and Feb. 28.”'],
          ]),
      },
      { t: 'Close it' },
    ]);
    return true;
  }
  // the OPEN QUESTIONS drawer (folded in from World Builder North's round-2 draft): pencil cards for what the record
  // leaves open. Facts: ADJ Jan. 29, 1991, p. 3 and ADJ Nov. 17, 2014, p. 2 (the address); AR Sept. 14, 1899, p. 4
  // (the proposed curfew; probable reading of a cut-off excerpt; whether it passed is open). fifth-avenue-history.md
  function openQuestions() {
    ask('A drawer at the bottom, hand-lettered OPEN QUESTIONS. Pencil cards, not typed. Which one?', [
      {
        t: 'SAME WALLS?',
        f: () => {
          S.openRead.walls = 1;
          S.save();
          // STAND-IN (Christian writes this)
          say([
            ['', 'In pencil: “617 Clermont was City Hall’s address for about ninety years. It is the library’s address now.”'],
            ['', '“Is this the same building, or a new one on the same spot? Not found yet. If you find it, write it here.”'],
          ]);
        },
      },
      {
        t: 'THE 1899 BELL',
        f: () => {
          S.openRead.bell = 1;
          S.save();
          // STAND-IN (Christian writes this)
          const L = [
            ['', 'In pencil: “Sept. 14, 1899, Antigo Republican, page 4: a curfew proposed. The city fire bell, nine slow taps, 9 p.m.”'],
            ['', '“The scan is cut off. Did it pass? Did the bell ever ring nine? Not found yet.”'],
          ];
          if (typeof DRAFT_SOUTH !== 'undefined' && DRAFT_SOUTH.door && DRAFT_SOUTH.door.heard)
            L.push(['', '(You heard a ninth ring on Fifth Avenue, once. Lower than the rest. From up this way.)']);
          say(L);
        },
      },
      { t: 'Close it' },
    ]);
  }
  function lookLocal() {
    ask('The local history shelf. A worn green book: History of Langlade County, 1922.', [
      {
        t: 'Page 99: the streets',
        f: () => {
          note('clermont');
          say([
            ['', 'Page 99, the names of the streets.'],
            ['', '“Clermont—In honor of Robert Fulton’s steamboat, The Clermont.” “Fulton—After Robert Fulton, inventor of the steam boat.”'],
          ]);
          if (DLG) DLG.credit = 'Dessureau, 1922. Public domain.';
        },
      },
      {
        t: 'Page 99, further down',
        f: () => {
          note('watson');
          say([
            [
              '',
              '“Watson—Named after an eminent Wisconsin astronomer, discoverer of the planet Vulcan and others.”',
            ],
            // the margin note is the game's own (museum.js), not the book's
            ['', 'A pencil note in the margin: Watson found 22 real asteroids. Nobody ever confirmed Vulcan. It isn’t there.'],
          ]);
        },
      },
      {
        t: 'Page 41: the library',
        f: () => {
          say([
            ['', 'THE ANTIGO PUBLIC LIBRARY ERECTED IN 1904.'],
            ['', '“Equipped then with but 1529 volumes, it now has 11,525 volumes at the command of the Langlade County reading public.”'],
          ]);
          if (DLG) {
            DLG.photos = ['lib1922'];
            DLG.credit = 'Dessureau, 1922. Public domain.';
          }
        },
      },
      { t: 'Put it back' },
    ]);
    return true;
  }
  function lookFile() {
    ask('A gray vertical file. Folders, alphabetical. Which one?', [
      {
        t: 'LIBRARY',
        f: () => {
          note('carnegie');
          say([
            [
              '',
              'A copy of the 1978 National Register form: the Carnegie library at Seventh and Superior opened November 7, 1905.',
            ],
            ['', 'The Carnegie grant was approved at $12,500 and raised to $15,000. Architect: Allan D. Conover.'],
            ['', 'A newer clipping, stapled on: the library moved out of that building in 1997. It’s the county museum now.'],
          ]);
          if (DLG) {
            DLG.photos = ['lib1922', 'lib1922', 'lib1922'];
            DLG.credit = 'The library in 1922. Dessureau. Public domain.';
          }
        },
      },
      {
        t: 'CITY HALL',
        f: () => say([['', 'Empty, except a note: “Clippings are on the reader now. See the catalog.”']]), // STAND-IN
      },
      { t: 'Close it' },
    ]);
    return true;
  }
  function lookFrame(x) {
    if (x === 40) {
      say([
        [
          '',
          'A framed print: “A bird’s eye view of Antigo, showing industrial, commercial and residential sections as they were in 1886.”',
        ],
        ['', 'The same picture as the jigsaw on the table out front, only finished.'],
      ]);
      if (DLG) {
        DLG.photos = ['bird1886', 'bird1886'];
        DLG.credit = 'Norris, Wellge & Co., 1886. Public domain.';
      }
    } else {
      say([['', 'A framed photograph: the library in 1922, the brick one with the white columns, at Seventh and Superior.']]);
      if (DLG) {
        DLG.photos = ['lib1922'];
        DLG.credit = 'Dessureau, 1922. Public domain.';
      }
    }
    return true;
  }

  // ---------- the reader: Antigo's own papers (facts and pages: claude/fifth-avenue-history.md) ----------
  const PAPERS = [
    {
      t: 'Jan 1893',
      card: 'fire1893',
      name: 'THE ANTIGO REPUBLICAN',
      date: 'January 5, 1893 · page 1',
      l: [
        '“Our annual fire was a little late.” That is how the story opens.',
        'A fire began in a saloon and spread next door. The county history counts the saloon and three stores.',
      ],
    },
    {
      t: 'Sep 1899',
      card: 'bell1899',
      name: 'THE ANTIGO REPUBLICAN',
      date: 'September 14, 1899 · page 4',
      l: [
        'The council approves a city hall: $10,000, raised by 20-year bonds.',
        'And a proposed curfew: the “city fire bell nine slow taps” at 9 p.m. (The scan is cut off. Whether it passed, the page doesn’t say.)',
      ],
    },
    {
      t: 'Dec 1910',
      card: 'wig1910',
      name: 'THE DAILY JOURNAL',
      date: 'December 5, 1910 · page 3',
      l: [
        'Wigderson’s new department store, in the new brick Hill Building, held its formal opening Saturday, December 3.',
        'So many came that “the doors had to be locked” four times, so the clerks could catch up.',
      ],
    },
    {
      t: 'Dec 1913',
      card: 'palace1913',
      name: 'ANTIGO DAILY JOURNAL',
      date: 'December 20, 1913 · page 1',
      l: [
        'The new Palace theatre will open on Christmas Day, with 700 seats.',
        'A note clipped to the screen: the lot is where the city clerk’s store burned in 1891, the city’s records with it.', // ADJ May 17, 1913, p. 1; county history
      ],
    },
    {
      t: 'Feb 1922',
      card: 'blizzard',
      name: 'ANTIGO DAILY JOURNAL',
      date: 'February 23, 1922 · page 1',
      l: [
        'The second blizzard of the month. No trains are running on the Ashland division today.',
        'February 28, page 1: the first trains get through.',
      ],
    },
    {
      t: 'Jan 1991',
      card: 'cityhall',
      name: 'ANTIGO DAILY JOURNAL',
      date: 'January 29, 1991 · page 3',
      l: [
        'City Hall stood at 617 Clermont for about ninety years.',
        'An older page, May 12, 1900: the new City Hall was in use by February, and finishing work began again in May.',
        'Whether today’s library is that same building, these pages don’t say.', // OPEN: check 8 in fifth-avenue-history.md
      ],
    },
  ];
  function lookReader() {
    const opts = PAPERS.map(p => ({ t: p.t + (S.cards[p.card] ? ' *' : ''), f: () => readPaper(p) }));
    opts.push({ t: 'The newest page', f: blankPage });
    opts.push({ t: 'Done' });
    // STAND-IN (Christian writes this)
    ask('A reader opened to Antigo’s own papers, scanned, from the 1880s on. Which page?', opts);
    return true;
  }
  function readPaper(p) {
    note(p.card);
    const L = p.l.map(s => ['', s]);
    if (
      p.card === 'bell1899' &&
      typeof DRAFT_SOUTH !== 'undefined' &&
      DRAFT_SOUTH.door &&
      DRAFT_SOUTH.door.heard
    )
      L.push(['', '(The ninth ring you heard on Fifth came from up this way.)']); // STAND-IN: the r1-world-south bell
    say(L);
    if (DLG) DLG.r2s = { kind: 'paper', name: p.name, date: p.date, seed: p.t.length * 7 + p.date.length };
  }
  function blankPage() {
    S.door.seen = true;
    S.save();
    let L = null;
    for (const h of S.door.hooks)
      try {
        const r = h(S);
        if (r && r.length) {
          L = r;
          break;
        }
      } catch (e) {}
    // STAND-IN (Christian writes this). Stage 1: only the slot where the next issue goes.
    say(
      L || [
        ['', 'Past the newest scanned page, the reader shows one more. Newsprint gray. No masthead. No date. Nothing printed.'],
        ['', 'A little note in the corner of the screen: next issue.'],
      ].concat(
        S.openRead.walls || S.openRead.bell
          ? [['', 'You think of the pencil cards in the drawer behind you. Questions waiting for a page like this one.']]
          : []
      )
    );
    if (DLG) DLG.r2s = { kind: 'paper', blank: true };
  }

  // ---------- the jigsaw: the 1886 bird's-eye view, a handful (a sixth of it) a look ----------
  const PIECE = [
    'sky and a smudge of mill smoke',
    'a corner of Weed’s saw and planing mill',
    'the railroad’s roundhouse',
    'a row of false-front stores',
    'the broom handle factory',
    'the hub and spoke factory',
    'the Pioneer Iron Works',
    'plain blue sky. The worst kind of piece.',
  ];
  function lookPuzzle() {
    if (S.puzzle >= 24) {
      say([
        ['', 'The jigsaw is finished: Antigo in 1886, one year after it became a city. Nobody wants to be the one to take it apart.'],
      ]); // STAND-IN
      if (DLG) {
        DLG.photos = ['bird1886'];
        DLG.credit = 'Norris, Wellge & Co., 1886. Public domain.';
      }
      return true;
    }
    const was = S.puzzle;
    S.puzzle = Math.min(24, was + 4);
    S.save();
    const a = PIECE[(was / 4) % PIECE.length],
      b = PIECE[(was / 4 + 3) % PIECE.length];
    // STAND-IN (Christian writes this)
    say(
      S.puzzle >= 24
        ? [
            ['', 'The last piece: ' + a + '. It clicks in.'],
            ['', 'Antigo, 1886. Mills, smokestacks, a main street of wooden fronts. The box says 500 pieces. It felt like more.'],
          ]
        : [['', 'You fit a handful of pieces: ' + a + ', and ' + b + '. About ' + (24 - S.puzzle) / 4 + ' handfuls to go.']]
    );
    if (DLG) DLG.r2s = { kind: 'puzzle', n: S.puzzle };
    return true;
  }

  // ---------- panels over the dialog: a newspaper page, the jigsaw ----------
  extend('dlgDraw', function (next, ...a) {
    try {
      if (DLG && DLG.r2s) drawPanel(DLG.r2s);
    } catch (e) {}
    return next.apply(this, a);
  });
  function drawPanel(P) {
    const w = 240,
      h = 168,
      x = Math.round((SW - w) / 2),
      y = 10;
    win(x, y, w, h);
    if (P.kind === 'paper') {
      F(K, x + 14, y + 8, w - 28, h - 16);
      F(P.blank ? '#d8d4ca' : '#efe8d8', x + 15, y + 9, w - 30, h - 18);
      if (P.blank) return;
      ctx.fillStyle = K;
      ctx.font = FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(P.name, x + w / 2, y + 16, w - 40);
      F(K, x + 22, y + 28, w - 44, 1);
      ctx.font = SMALL;
      ctx.fillText(P.date, x + w / 2, y + 32, w - 40);
      F(K, x + 22, y + 41, w - 44, 1);
      // columns of type, by eye
      for (let col = 0; col < 3; col++)
        for (let r = 0; r < 13; r++) {
          const q = hash(P.seed + col * 31, r * 7),
            cx = x + 24 + col * 66,
            len = r === 0 ? 40 : 34 + (q % 26);
          F(r === 0 ? '#5a4a3a' : '#9a9080', cx, y + 48 + r * 8, Math.min(58, len), r === 0 ? 3 : 2);
        }
      ctx.textAlign = 'left';
    } else if (P.kind === 'puzzle') {
      const im = typeof LM_IMG !== 'undefined' && LM_IMG.bird1886;
      F('#5a3a22', x + 20, y + 8, 200, 152);
      const ox = x + 24,
        oy = y + 12;
      const order = [0, 5, 18, 23, 1, 2, 3, 4, 6, 11, 12, 17, 19, 20, 21, 22, 7, 8, 9, 10, 13, 14, 15, 16]; // edges first
      const have = new Set(order.slice(0, P.n));
      for (let i = 0; i < 24; i++) {
        const cx = (i % 6) * 32,
          cy = Math.floor(i / 6) * 36;
        if (have.has(i) && im && im.complete && im.naturalWidth) ctx.drawImage(im, cx, cy, 32, 36, ox + cx, oy + cy, 32, 36);
        else {
          F('#3a2a1a', ox + cx, oy + cy, 32, 36);
          F('#4a3a28', ox + cx + 1, oy + cy + 1, 30, 34);
        }
      }
    }
  }

  // ---------- floors: oak in the local history room, one story rug (not a tile repeat) in the children's corner ----------
  extend('roomFloorTile', function (next, Fm, t, x, y) {
    if (!Fm || !Fm.r2s) return next(Fm, t, x, y);
    const X = x * 24,
      Y = y * 24,
      Q = (c, a, b, w, h) => qp(c, X + a, Y + b, w, h);
    if (t === 'g') {
      next(Fm, '.', x, y);
      const g = (u, v) => roomT(Fm, u, v) === 'g',
        L = !g(x - 1, y),
        Rr = !g(x + 1, y),
        U = !g(x, y - 1),
        D = !g(x, y + 1);
      Q('#5b2a4a', 0, 0, 24, 24);
      if (U) Q('#e8b23a', 0, 2, 24, 3);
      if (D) Q('#e8b23a', 0, 19, 24, 3);
      if (L) Q('#e8b23a', 2, 0, 3, 24);
      if (Rr) Q('#e8b23a', 19, 0, 3, 24);
      if (!U && !D && !L && !Rr && (x + y) % 2 === 0) {
        Q('#4f7a3a', 8, 8, 8, 8);
        Q('#eef1f6', 10, 10, 4, 4);
      }
      return;
    }
    if (x >= 34 && x <= 43 && y >= 1 && y <= 11 && t !== 'W') {
      Q('#8a5a30', 0, 0, 24, 24);
      for (let i = 0; i < 24; i += 6) Q('#7a4e28', 0, i + 5, 24, 1);
      Q('#6a4428', ((y * 7 + x * 3) % 4) * 6, 0, 1, 24);
      if (t === 'e') return next(Fm, t, x, y);
      return;
    }
    return next(Fm, t, x, y);
  });

  // ---------- props: canvas-drawn in the game's palette, #1a1410 outline ----------
  extend('roomProp', function (next, Fm, t, x, y) {
    if (!Fm || !Fm.r2s) return next(Fm, t, x, y);
    const X = x * 24,
      Y = y * 24,
      Q = (c, a, b, w, h) => qp(c, X + a, Y + b, w, h),
      sh = () => Q('rgba(0,0,0,.22)', 1, 19, 22, 4);
    switch (t) {
      case 'K': {
        next(Fm, t, x, y);
        const g = rangeAt(Fm, x, y);
        if (g && g.sign && x === g.x0) {
          Q(K, 2, -20, 20, 9);
          Q('#eef1f6', 3, -19, 18, 7);
          ctx.fillStyle = K;
          ctx.font = SMALL;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(g.c + '00', QX + X + 12, QY + Y - 18);
          ctx.textAlign = 'left';
        }
        return;
      }
      case 'L': {
        sh();
        Q(K, 0, -15, 24, 36);
        Q('#3a2414', 1, -14, 22, 34);
        for (let r = 0; r < 4; r++) {
          Q(K, 1, -6 + r * 8, 22, 1);
          for (let i = 0; i < 6; i++)
            Q(['#4f7a3a', '#a8281f', '#5b2a4a', '#c8b898'][hash(x + i, r) % 4], 2 + i * 3 + (r % 2), -12 + r * 8, 2, 6);
        }
        Q('#e8b23a', 9, 14, 6, 2);
        return;
      }
      case 'C': {
        sh();
        Q(K, 0, -10, 24, 30);
        Q('#a8743a', 1, -9, 22, 28);
        for (let r = 0; r < 5; r++)
          for (let i = 0; i < 3; i++) {
            Q('#7a5428', 2 + i * 7, -8 + r * 5, 6, 4);
            Q('#e8b23a', 4 + i * 7, -6 + r * 5, 2, 1);
          }
        Q('#5a3a22', 1, 17, 22, 2);
        return;
      }
      case 'R': {
        sh();
        Q(K, 0, 0, 24, 19);
        Q('#8a5a30', 1, 1, 22, 17);
        Q(K, 4, -16, 16, 15);
        Q('#2a2c34', 5, -15, 14, 13);
        Q('#efe8d8', 7, -13, 10, 9);
        for (let i = 0; i < 4; i++) Q('#9a9080', 8, -11 + i * 2, 8 - (i % 2) * 2, 1);
        Q('#2a2c34', 11, -2, 2, 3);
        return;
      }
      case 'i': {
        // a framed picture on an easel: a tiny copy of the plate
        Q(K, 11, 6, 2, 14);
        Q(K, 3, -12, 18, 18);
        Q('#e8b23a', 4, -11, 16, 16);
        const key = x === 40 ? 'bird1886' : 'lib1922',
          im = typeof LM_IMG !== 'undefined' && LM_IMG[key];
        if (im && im.complete && im.naturalWidth) ctx.drawImage(im, QX + X + 6, QY + Y - 9, 12, 12);
        else Q('#c8b898', 6, -9, 12, 12);
        return;
      }
      case 'J': {
        const first = roomT(Fm, x - 1, y) !== 'J';
        Q('rgba(0,0,0,.2)', 1, 17, 22, 4);
        Q(K, first ? 1 : 0, 2, first ? 23 : 23, 14);
        Q('#8a5a30', first ? 2 : 0, 3, first ? 22 : 22, 12);
        Q(K, first ? 3 : 20, 15, 2, 6);
        // pieces down on the board, more as the puzzle fills
        const n = S.puzzle;
        for (let i = 0; i < 12; i++) {
          const on = i < n / 2;
          Q(on ? ['#6a8ab0', '#c8b898', '#8a6a4a', '#4f7a3a'][hash(i + x, y) % 4] : '#a87a4a', 3 + (i % 6) * 3, 5 + Math.floor(i / 6) * 4, 3, 3);
        }
        if (!first) {
          Q(K, 12, -2, 10, 7);
          Q('#a8281f', 13, -1, 8, 5);
        } // the box lid
        return;
      }
      case 'u': {
        Q('rgba(0,0,0,.2)', 3, 18, 18, 3);
        Q(K, 3, -4, 18, 20);
        Q('#8a8f98', 4, -3, 16, 18);
        Q(K, 4, 4, 16, 1);
        const left = BOOKS.filter(b => !S.shelved[b.id] && S.carry !== b.id).length;
        for (let i = 0; i < left; i++) Q(['#a8281f', '#4f7a3a', '#5b2a4a', '#e8b23a'][i], 5 + i * 4, -2, 3, 6);
        Q(K, 4, 18, 3, 3);
        Q(K, 17, 18, 3, 3);
        return;
      }
      case 'b': {
        Q(K, 5, 6, 2, 14);
        Q(K, 17, 6, 2, 14);
        Q(K, 1, -14, 22, 20);
        Q('#b8885a', 2, -13, 20, 18);
        const open = PEOPLE.filter(p => !S.solved[p.id]).length;
        for (let i = 0; i < 4; i++) {
          Q(i < open ? '#eef1f6' : '#d8e8c8', 3 + (i % 2) * 10, -11 + Math.floor(i / 2) * 8, 8, 6);
          Q(i < open ? '#a8281f' : '#4f7a3a', 6 + (i % 2) * 10, -11 + Math.floor(i / 2) * 8, 2, 2);
        }
        return;
      }
      case 'a': {
        Q(K, 11, 6, 2, 14);
        Q(K, 4, -10, 16, 16);
        Q('#5a3a22', 5, -9, 14, 14);
        Q('#efe8d8', 7, -7, 10, 10);
        for (let i = 0; i < 4; i++) Q('#9a9080', 8, -5 + i * 2, 8, 1);
        return;
      }
      case 'l': {
        sh();
        Q(K, 2, -8, 20, 28);
        Q('#7a5434', 3, -7, 18, 26);
        for (let r = 0; r < 3; r++) {
          Q('#5a3a22', 3, -4 + r * 8, 18, 1);
          Q('#d8d4ca', 5 + r, -3 + r * 8, 14, 6);
          Q('#9a9080', 7 + r, -1 + r * 8, 9, 1);
        }
        return;
      }
      case 'z': {
        // a boot tray in snowmelt, and a coat tree
        Q('#5a6068', 1, 13, 22, 8);
        Q('rgba(150,190,230,.45)', 3, 15, 18, 4);
        Q(K, 4, 9, 5, 8);
        Q(K, 13, 10, 6, 7);
        Q('#eef1f6', 5, 9, 3, 1);
        Q(K, 11, -18, 2, 28);
        Q('#a8281f', 5, -14, 6, 9);
        Q('#4f7a3a', 13, -13, 6, 11);
        return;
      }
    }
    return next(Fm, t, x, y);
  });
})();

/* ART WAITING (one hyper-specific ChatGPT prompt; brief's art parameters; attach unwritten/assets/townfolk reference):
"Pixel art game prop sheet in the style of a 1994 Super Nintendo JRPG interior (FF6 town interiors), top-down
three-quarter view like Chrono Trigger, crisp 1-pixel dark outline #1a1410 on every shape, no anti-aliasing, no blur, no
gradients, flat 3-tone shading, about 24 colours. A horizontal strip 288 x 48 pixels on a transparent background: six
cells of 48 x 48, each one object for a small-town public library in winter, in this order: (1) an old oak card catalog,
three columns by five rows of small drawers, brass pulls (#e8b23a), on short legs; (2) a wooden desk with a computer
monitor showing a cream newspaper page (#efe8d8) with grey lines for text, a stool tucked under; (3) a folding table with
a half-finished jigsaw puzzle on it and a red box lid (#a8281f) leaning on the edge, pieces scattered; (4) a grey metal
book cart, two shelves, four books with plain coloured spines (#a8281f, #4f7a3a, #5b2a4a, #e8b23a); (5) a cork board on
two wooden legs with four white index cards pinned by red pins; (6) a black rubber boot tray with melting snow and two
pairs of winter boots, a coat tree behind it with a red scarf and a green coat. Palette also: bark brown #5a3a22, snow
#eef1f6, oak #a8743a, steel #8a8f98. No text, letters, numbers, logos, brand names, people, watermarks or borders. One
image." */
