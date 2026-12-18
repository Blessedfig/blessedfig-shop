'use strict';
// =====================================================================
//  DRAFT r15-world-inner (game bots, round 15, World of Antigo). Hidden: loads only with ?draft=r15-world-inner.
//  "A Friday in December" (working title): the front of Antigo High School across one school day.
//  Code only: no image file is added or changed, and nothing is written to the game's save. The draft's own state lives in
//  localStorage 'unwritten-draft-r15-world-inner', tied to the save it was played in (G.started), so a NEW GAME starts it fresh.
//
//  1. THE PLACE. The front entrance of Antigo High School (1914 10th Ave in the game's parcel data, the door on the south
//     face), home of the Red Robins, maroon and white. With the flag, the PLACES ride sets you down on the apron three steps
//     west of the door, facing the school, so the door, the crosswalk, the flagpoles and whoever is out front are in view.
//  2. STAGE 1, ALIVE. Gated to school days (Mon-Fri, not winter break or summer) and to the hour: the custodian salting
//     the walk before light; buses, a crossing helper, a senior in her last December and an eighth grader in the big coat
//     at arrival; a parent with a forgotten trombone and a grandfather come for a feverish kid in the morning; a
//     Techno-Puritan junior out for ten quiet minutes at lunch; a father forty minutes early for pickup; dismissal;
//     after rehearsal and practice, a coach waiting with the last kid for her ride; the second-shift custodian in the
//     evening; nobody at night. Weekends: an empty lot and a girl learning to park. Carry what the senior said to the
//     eighth grader (or the other way), and the one you tell walks over.
//     The flags fly sunrise to sunset; at sundown the second-shift custodian lowers one and asks you to take the other end
//     (folded in from the rival draft).
//  3. THE DOOR FOR THE STORIES SIDE: a yearbook lying open in the snow by the flagpoles, dry and warm, from a year that
//     hasn't happened; everyone out front is in it, captioned, finished. Turning its pages costs (people stop and face the
//     camera; caption plates; the front of the school becomes a photograph). A lesser fiction (write what everybody
//     writes) settles it at a small cost. The true answer is your own: breathe on the glass beside the door (any hour,
//     any season). Hooks: window.DRAFT_R15_WORLD_INNER.
//  Preview: &hour=7.5 (0-24, also moves the sun), &day=fri (sun..sat; a set day ignores the break calendar),
//  &drift=1..3 (once per save per page load).
//  ALL TEXT IS A STAND-IN for Christian to rewrite. No real person: everyone here is invented and unnamed.
// =====================================================================
const DRAFT_R15_WORLD_INNER = (() => {
  if (typeof extend !== 'function' || typeof PROPS === 'undefined' || typeof solidM !== 'function' || typeof MODES === 'undefined' || !MODES.walk) return null;
  const LK = 'unwritten-draft-r15-world-inner';
  const K = '#1a1410'; // ink
  const D = (window.DRAFT_R15_WORLD_INNER = { err: '' });
  const note = e => (D.err = String(e && e.stack ? e.stack : e));

  // ------------------------------------------------------------------ state: own key, tied to the save it was played in
  const blank = () => ({ k: {}, met: {}, talks: {}, told: null, done: 0, fed: 0, solved: 0, lesser: 0 });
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

  // ------------------------------------------------------------------ the clock (who is out front; the door never waits on it)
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
  // school days: Monday to Friday, not over winter break or summer (the dates are unverified: the district sets its own
  // calendar). A day set with &day= is taken as a school week, so a preview always shows the day.
  function schoolDay() {
    const c = clock();
    if (c.dow === 0 || c.dow === 6) return false;
    if (DAY_FIX !== null) return true;
    if (c.md >= '12-23' || c.md <= '01-01') return false;
    if (c.md >= '06-10' && c.md <= '08-31') return false;
    return true;
  }
  const weekend = () => {
    const d = clock().dow;
    return d === 0 || d === 6;
  };
  const friday = () => clock().dow === 5;
  const SNOWY = () => typeof SKY !== 'undefined' && SKY.phase === 'snow';
  const WINTER = () => (typeof tfsSeason === 'function' ? tfsSeason() === 'winter' : SNOWY());
  const between = (a, b) => h() >= a && h() < b;
  const elev = () => (typeof SKY !== 'undefined' && isFinite(SKY.elev) ? SKY.elev : h() >= 7.5 && h() < 16.3 ? 10 : -10);
  const evening = () => h() >= 12;
  const sunsetWindow = () => evening() && elev() <= 1.5 && elev() > -3; // about twenty minutes around a December sunset
  const foldedToday = () => S().fold === clock().day;
  const flagUp = () => elev() > 1.5 || (sunsetWindow() && !foldedToday());
  let folding = false; // while the fold plays, the west flag is in your hands, not on the pole
  // west pole (340, 1167): folded with you; east pole (343, 1167): she brings it down herself when the window ends
  const flagUpAt = px => elev() > 1.5 || (sunsetWindow() && (px >= 342 || (!foldedToday() && !folding)));
  // where the second-shift custodian stands: at the west flagpole in the sunset window, until it's folded
  const atFlag = () => sunsetWindow() && !foldedToday() && here('ncu');
  const atEast = () => sunsetWindow() && foldedToday() && here('ncu'); // after the fold: at the other pole
  const EASTSPOT = [344, 1167];
  const FLAGSPOT = [341, 1167];

  // ================================================================== 1. GEOMETRY (walking cells, from the game's own data)
  const DOOR = [341, 1164]; // the front door (building 13, 1914 10th Ave, face S)
  const LAND = [338, 1165]; // the ride sets you down here, on the apron three steps west of the door, facing the school (the lead bus whole in view)
  const GLASS = [
    [340, 1164],
    [342, 1164],
  ]; // the glass beside the door
  const BOOK = [342, 1167]; // the yearbook, on the snow strip between the flagpoles
  const BUS1 = [333, 1166], // the first bus: three cells long, nose east
    BUS2 = [329, 1166];
  const CAR = [335, 1167]; // the weekend learner's car: two cells
  const FRONT = [338, 1166];
  const nearFront = (x, y) => Math.abs(x - FRONT[0]) < 22 && Math.abs(y - FRONT[1]) < 18;
  const inC = (L, x, y) => L.some(c => c[0] === x && c[1] === y);
  const busOut = () => schoolDay() && (between(7.2, 7.95) || between(15.05, 15.75));
  const busCells = () => (busOut() ? [0, 1, 2].flatMap(i => [[BUS1[0] + i, BUS1[1]], [BUS2[0] + i, BUS2[1]]]) : []);
  const carOut = () => weekend() && between(10, 15);
  const carCells = () => (carOut() ? [[CAR[0], CAR[1]], [CAR[0] + 1, CAR[1]]] : []);

  // ================================================================== 2. PEOPLE (all invented; every line a STAND-IN)
  // sheets: [winter sheet, other seasons sheet, variant]; the game's own townsfolk sheets, recoloured by variant.
  // tag: a tradition or lens; the drift never speaks through anyone tagged (their held lines are plain narration).
  const P = {
    cust: { name: 'The custodian', at: [344, 1165], dir: 'left', sh: ['winter_em', 'elder_m', 1] },
    sen: { name: 'A senior with no coat', at: [336, 1166], dir: 'down', sh: ['student_g', 'student_g', 0] },
    eig: { name: 'An eighth grader in a big coat', at: [337, 1168], dir: 'up', sh: ['winter_c', 'student_g', 2] },
    cro: { name: 'A crossing helper', at: [340, 1168], dir: 'down', sh: ['winter_ew', 'elder_w', 0], tag: 'Catholic' },
    drv: { name: 'The bus driver', at: [335, 1167], dir: 'left', sh: ['winter_w', 'townwoman', 1], tag: 'Lutheran' },
    mom: { name: 'A woman with a trombone case', at: [342, 1165], dir: 'up', sh: ['winter_w', 'townwoman', 0] },
    gpa: { name: 'A grandfather, keys in hand', at: [342, 1165], dir: 'up', sh: ['winter_em', 'elder_m', 3] },
    tpj: { name: 'A junior with a notebook', at: [337, 1165], dir: 'down', sh: ['winter_w', 'townwoman', 3], tag: 'Techno-Puritan' },
    dad: { name: 'A father by the curb', at: [344, 1168], dir: 'up', sh: ['winter_m', 'townsman', 3] },
    cch: { name: 'A coach with a clipboard', at: [342, 1166], dir: 'down', sh: ['winter_m', 'townsman', 0], tag: 'Stoic' },
    wgl: { name: 'A girl with a music folder', at: [343, 1166], dir: 'down', sh: ['winter_c', 'student_g', 0] },
    ncu: { name: 'The second-shift custodian', at: [343, 1165], dir: 'left', sh: ['winter_w', 'townwoman', 2] },
    lgl: { name: 'A girl with a learner\'s permit', at: [334, 1167], dir: 'right', sh: ['student_g', 'student_g', 1] },
    ldd: { name: 'Her dad, holding the cones', at: [338, 1167], dir: 'left', sh: ['winter_m', 'townsman', 2] },
  };
  // when each is out front (school days unless noted). Arrival about 7:15 to 8, dismissal about 3:05 to 3:45 (unverified).
  P.cust.when = () => schoolDay() && between(5, 15.5);
  P.sen.when = () => schoolDay() && (between(7.3, 7.95) || between(15.05, 15.75) || between(16.9, 18.6)); // also after rehearsal, waiting for rides
  P.eig.when = P.sen.when;
  P.cro.when = () => schoolDay() && (between(7.15, 8) || between(15, 15.8));
  P.drv.when = () => busOut();
  P.mom.when = () => schoolDay() && between(8.2, 9.6);
  P.gpa.when = () => schoolDay() && between(9.6, 11.2);
  P.tpj.when = () => schoolDay() && between(11.2, 12.75);
  P.dad.when = () => schoolDay() && between(14.25, 15.6);
  P.cch.when = () => schoolDay() && between(17.4, 18.6);
  P.wgl.when = () => schoolDay() && between(16.9, 18.6);
  P.ncu.when = () => schoolDay() && between(15.5, 23);
  P.lgl.when = () => carOut();
  P.ldd.when = P.lgl.when;
  const here = id => P[id].when();

  const LIVE = {};
  for (const id of Object.keys(P)) LIVE[id] = { x: P[id].at[0], y: P[id].at[1], dir: P[id].dir, route: null, i: 0 };
  // once the senior and the eighth grader have met, they come and go together
  const TOGETHER = { sen: [336, 1166], eig: [337, 1166] };
  const BYDOOR = { sen: [340, 1166], eig: [341, 1166] }; // the first school-day morning after they met: by the front door
  function byDoor() {
    const s = S(),
      c = clock();
    if (!s.done || !s.doneDay || c.day === s.doneDay || !schoolDay() || !between(7.3, 7.95)) return false;
    if (!s.doorDay) {
      s.doorDay = c.day; // the town remembers once, then lets it go
      save();
    }
    return s.doorDay === c.day;
  }
  function placePair() {
    const s = S();
    for (const id of ['sen', 'eig']) {
      const L = LIVE[id];
      if (L.route) continue;
      const at = s.done ? (byDoor() ? BYDOOR[id] : TOGETHER[id]) : s.told && s.told === id ? MEET[id] : P[id].at;
      L.x = at[0];
      L.y = at[1];
    }
  }
  const MEET = { sen: [337, 1167], eig: [336, 1167] }; // where the one told walks to

  // ------------------------------------------------------------------ the drift (0 = none, up to 3)
  const fed = () => Math.min(3, S().fed | 0);
  const solved = () => !!S().solved;
  const spell = () => fed() > 0 && !solved();
  // who the yearbook has hold of: the two kids first, then the grown-ups, then everyone but the custodian
  const held = id => spell() && id !== 'cust' && id !== 'ncu' && ((id === 'sen' || id === 'eig') ? fed() >= 1 : fed() >= 2);

  const snowWord = () => (SNOWY() ? 'snow' : 'cold');
  const LINES = {
    cust: {
      first: () => [
        between(5, 7.3)
          ? '(Stand-in.) He is walking the front with a bucket, throwing salt in wide, even fans, the way you\'d feed chickens. "First one here, last one to the buses. Fortieth December I\'ve salted this walk."'
          : '(Stand-in.) He leans on a push broom by the door. "Fortieth December I\'ve done this walk. Started when I was twenty-two. My hair was a different color and so was the building."',
        '(Stand-in.) "I know who comes in first. Kid off the early bus who always grabs the rail with both hands. Girl who\'s always late, always running, always laughing about it. They don\'t know I know. That\'s fine."',
      ],
      again: () => [
        '(Stand-in.) "Every spring they get their yearbooks and write \'never change\' in each other\'s. And every fall they come back changed." He throws another fan of salt. "Good. That\'s what the building\'s for."',
      ],
      third: () => [
        '(Stand-in.) "Lost-and-found\'s by the office. Forty years, the thing nobody comes back for is the yearbook. They don\'t want it till they\'re forty. Then they want it bad."',
      ],
      spell: () => [
        '(Stand-in.) He looks over at the book in the ' + snowWord() + ', and doesn\'t go near it. "That one\'s wrong. They\'re all wrong by June. That\'s how you know the kids are alive."',
        '(Stand-in.) "You want to know what\'s real out here, breathe on the glass by the door. A picture don\'t fog up."',
      ],
    },
    ncu: {
      first: () => [
        '(Stand-in.) She is dragging two bins of recycling out to the curb, one in each hand. "Second shift. I do the halls after everybody\'s gone."',
        '(Stand-in.) "You\'d be surprised what an empty hall sounds like. Like a big room letting its breath out. Then at seven tomorrow it breathes in again."',
      ],
      again: () => ['(Stand-in.) "Somebody always leaves one glove on the radiator by the gym. Every winter. I put it in the box. Somebody always comes back for it."'],
      spell: () => ['(Stand-in.) She stops with a bin in each hand and looks at the book in the ' + snowWord() + '. "Huh. Nobody\'s been out here to drop that." She doesn\'t pick it up. "Glass by the door\'ll tell you if you\'re still here. Mine fogs every night."'],
    },
    sen: {
      first: () => [
        between(16.9, 18.6)
          ? '(Stand-in.) No coat, a hoodie, her hands pulled up into the sleeves, waiting on a ride after rehearsal. "Seniors don\'t wear coats. It\'s a rule nobody made."'
          : '(Stand-in.) No coat, a hoodie, her hands pulled up into the sleeves. "Seniors don\'t wear coats. It\'s a rule nobody made."',
        '(Stand-in.) "This is my last December here. Everything\'s a last now. Last first snow. Last winter concert. I keep trying to feel each one hard enough to keep it, and then it\'s over, and I spent it trying."',
      ],
      again: () => [
        '(Stand-in.) "Freshman year I went the wrong way around the whole building. For a week. I ended up in the shop room twice. Now I could do it with my eyes shut. Five more months of it."',
        '(Stand-in.) She shows you a note on her phone titled LASTS. It\'s long.',
      ],
      tellText: 'She goes the long way to band so nobody sees her not know',
      told: () => [
        '(Stand-in.) "The long way?" She looks across the drive at the kid in the big coat for a while. "That was me. Exactly that."',
        '(Stand-in.) She pulls her hands out of her sleeves and walks over.',
      ],
      after: () => [
        '(Stand-in.) "Monday, seven-forty, by the trophy case. I\'ll be early." She puts the phone away without opening the note. "That one\'s not a last."',
      ],
      spell: () => ['(Stand-in.) She stands very still, chin up, the way you do for a picture. "If I don\'t move, it stays like this. Last December, always. That\'s what I wanted, right?"'],
    },
    eig: {
      first: () => [
        between(16.9, 18.6)
          ? '(Stand-in.) The coat is two sizes big, zipped to the nose; a band folder under one arm. "Rehearsal ran long. Mom made me wear this. Nobody else wears one."'
          : '(Stand-in.) The coat is two sizes big, zipped to the nose. "Mom made me. Nobody else wears one."',
        '(Stand-in.) "Eighth grade\'s in the high school now. Everybody\'s so big. The seniors walk like they know where everything is."',
      ],
      again: () => [
        '(Stand-in.) "I have band in the room by the gym. I go the long way, outside the cafeteria, so nobody sees me not know the short way."',
        '(Stand-in.) "I blinked in my school picture. They said I could retake it. I said no. That\'s what I looked like that day."',
      ],
      tellText: 'She went the wrong way around the whole building for a week',
      told: () => [
        '(Stand-in.) "The wrong way? Her? For a week?" A laugh gets out of the coat before she can stop it.',
        '(Stand-in.) She crosses the drive to the senior, looking both ways twice.',
      ],
      after: () => ['(Stand-in.) "There\'s a short way to band. Past the trophy case. I know it now." She has unzipped the coat to the chin.'],
      spell: () => ['(Stand-in.) She has turned toward the street and stopped, smiling with her mouth shut. "Don\'t blink," she says to herself. "Don\'t blink this time."'],
    },
    cro: {
      first: () => [
        '(Stand-in.) An orange vest over a long coat, and a hand-held STOP paddle. "Twenty-one years at this crosswalk. Retired from the phone company, couldn\'t sit still."',
        '(Stand-in.) "I say a Hail Mary for every bus that pulls out. Takes just about as long as a bus takes to clear the drive."' + (friday() ? ' "Friday. Everybody walks lighter on a Friday."' : ''),
      ],
      again: () => ['(Stand-in.) "My grandson\'s in there. A junior. He walks right past me like he doesn\'t know me." She laughs. "He\'s supposed to. I\'d worry if he didn\'t."'],
      spell: () => ['(Stand-in.) She stands at the crosswalk with the paddle held up and level, facing the street, smiling at nothing. Nobody crosses. She doesn\'t lower it.'],
    },
    drv: {
      first: () => [
        '(Stand-in.) She stands at the bus door with her hands in her armpits, counting under her breath. "Twenty-two on in the morning, twenty-two off at night. Out past the potato fields and back."',
        '(Stand-in.) "Luther says daily bread means everything you need for the day. Food, clothes, good weather, faithful neighbors. I always figured that includes twenty-two kids on a bus."',
      ],
      again: () => ['(Stand-in.) "I don\'t pull out till I\'ve counted twice. Nobody\'s ever been mad about the extra minute. Not once in nineteen years."'],
      spell: () => ['(Stand-in.) She stands at the bus door with her hand raised in a half-wave, as if for a camera. She has stopped counting.'],
    },
    mom: {
      first: () => [
        '(Stand-in.) She has a trombone case in one hand and is pressing the office buzzer with the other. "Third time this month. I said I wouldn\'t bring it. I brought it."',
        '(Stand-in.) "Winter concert\'s Thursday. If he doesn\'t practice in sectionals, he\'s lost, and if he\'s lost he\'s miserable, and if he\'s miserable, so am I. So." She lifts the case.',
      ],
      again: () => ['(Stand-in.) "My mother never once brought me anything I forgot. I turned out fine. I just don\'t want him to have to." The buzzer clicks and she pulls the door.'],
      spell: () => ['(Stand-in.) She holds the case up beside her face, like a picture for the paper, and doesn\'t press the buzzer.'],
    },
    gpa: {
      first: () => [
        '(Stand-in.) He has his truck keys in his hand and the engine running at the curb. "Nurse called. Fever. Her mom\'s at work in Wausau, so they called me. I\'m third on the card."',
        '(Stand-in.) "I came out of this door in nineteen sixty-something. Same door, I think. Painted."',
      ],
      again: () => ['(Stand-in.) "She\'ll be mad I brought the truck with no heat. She\'ll be asleep before we hit the corner." He pulls the door for whoever\'s coming out.'],
      spell: () => ['(Stand-in.) He stands at the door with the keys up in his hand, very still, and doesn\'t go in. The truck at the curb keeps running.'],
    },
    tpj: {
      first: () => [
        '(Stand-in.) She is writing in a small paper notebook with a pencil, a thermometer clipped to its cover. "Lunch is the loudest twenty-five minutes of the day. I come out for ten."',
        '(Stand-in.) "In our house the kids record their own results. Not our parents\'. Minus four, ten past eleven. Tuesday it was minus six." She shows you the page: dates, temperatures, and one line that just says "quiet."',
      ],
      again: () => [
        '(Stand-in.) "No phone till sixteen. People think we\'re strange. Mostly it just means I write things down."',
        '(Stand-in.) "My dad says don\'t take his word for anything. Not even that. So I measure."',
      ],
      spell: () => ['(Stand-in.) She stands with the notebook open and the pencil up, looking down the drive at nothing. She hasn\'t written today\'s number.'],
    },
    dad: {
      first: () => [
        '(Stand-in.) "Forty minutes early for a four-minute drive. I get the front spot." He has the truck parked right there with the heater on high.',
        '(Stand-in.) "She says she can take the bus. I know she can. She\'s sixteen in March. Then she drives herself, and then she\'s off to wherever she\'s going."',
      ],
      again: () => [
        between(15.05, 15.6)
          ? '(Stand-in.) "There she is." He doesn\'t wave, because she\'d hate that. He just opens the passenger door from the inside and leaves it open.'
          : '(Stand-in.) "I don\'t talk on the drive. She does. Four minutes, she tells me everything. If I ask, she tells me nothing. Took me a year to figure that out."',
      ],
      spell: () => ['(Stand-in.) He stands by the truck with his hand on the door, looking at the school as if it were a photo of itself. The truck has stopped running.'],
    },
    cch: {
      first: () => [
        '(Stand-in.) He has a clipboard and a whistle he isn\'t using. "Practice is done at five-thirty. I wait out here till the last one\'s picked up. Every night."',
        '(Stand-in.) "I can\'t control when their rides come. I can control that I\'m standing here." He shrugs. "Some old Greek said that, more or less. Epictetus. A slave, then a teacher."',
      ],
      again: () => ['(Stand-in.) "Rehearsal runs long on Fridays, so there\'s always a few of them out here with me and her." He nods at the custodian with the bins. "Somebody\'s ride always comes. Never once been more than twenty minutes."'],
      spell: () => ['(Stand-in.) He stands with the clipboard up against his chest, facing the street, straight as a team photo. He has stopped looking for headlights.'],
    },
    wgl: {
      first: () => [
        '(Stand-in.) A black music folder held against her coat. "Winter concert rehearsal. Second altos. We have one bar that\'s still a disaster."',
        '(Stand-in.) "Mom works till six. She comes straight from work in her scrubs and always says sorry. She doesn\'t have to."',
      ],
      again: () => ['(Stand-in.) She hums the disaster bar under her breath, stops, tries it again, a little different. "Closer."'],
      spell: () => ['(Stand-in.) She stands with the folder held in front of her like a sign, smiling. "If she doesn\'t come, I never have to go home and practice," she says, and frowns at herself.'],
    },
    lgl: {
      first: () => [
        '(Stand-in.) "Empty lot on a Saturday. Dad\'s teaching me to parallel park." She points at a lunch tray and a coffee can in the snow. "Those are cars."',
        '(Stand-in.) "I\'ve hit the coffee can four times. Dad says the coffee can forgives me."',
      ],
      again: () => ['(Stand-in.) "In there I\'m a junior. Out here I\'m nobody. I kind of like being nobody in the parking lot."'],
      spell: () => ['(Stand-in.) She stands by the car with the keys held up, the way you\'d hold them up for a picture. She doesn\'t get in.'],
    },
    ldd: {
      first: () => [
        '(Stand-in.) "I learned in this exact lot. Different car. Same coffee can, probably." He sets the tray straight with his boot.',
        '(Stand-in.) "My dad yelled. I swore I wouldn\'t. So far I\'m keeping it." He breathes out, long. "So far."',
      ],
      again: () => ['(Stand-in.) "She\'ll be gone in two years. I keep thinking that. Then I think, well, she\'s here today, and she\'s about to hit the coffee can again."'],
      spell: () => ['(Stand-in.) He holds the coffee can under his arm and smiles at the school, standing perfectly still.'],
    },
  };
  // a held person who carries a tradition is shown, not voiced: their spell lines above are narration only (no quotes).

  // ------------------------------------------------------------------ talking
  function face(id) {
    const L = LIVE[id];
    const dx = G.x - L.x,
      dy = G.y - L.y;
    L.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
  }
  const PAIR = ['sen', 'eig'];
  const other = id => (id === 'sen' ? 'eig' : 'sen');
  function talk(id) {
    const s = S(),
      L = LINES[id],
      nm = P[id].name;
    const lines = x => x.map(l => [nm, l]);
    if (LIVE[id].route) return say([['', '(Stand-in.) She\'s on her way over.']]);
    if (id === 'ncu' && atFlag()) return flagAsk();
    if (id === 'ncu' && atEast()) return say([[P.ncu.name, '(Stand-in.) She is bringing the second one down by herself, hand over hand. "I\'ve got this one."']]);
    if (held(id) && L.spell) return say(lines(L.spell()));
    if (!held(id)) face(id);
    if (PAIR.includes(id) && s.done) return say(lines(L.after()));
    if (id === 'cust' && spell()) {
      s.k.cust = 1;
      save();
      return say(lines(L.spell()));
    }
    if (id === 'ncu' && spell()) {
      s.k.cust = 1;
      save();
      return say(lines(L.spell()));
    }
    const first = !s.met[id];
    s.met[id] = 1;
    s.talks[id] = (s.talks[id] | 0) + 1;
    if (id === 'eig' && !first) s.k.blink = 1;
    if (id === 'cust' && s.talks.cust >= 2) s.k.cust = 1;
    save();
    const ls = first ? L.first() : s.talks[id] >= 3 && L.third ? L.third() : L.again();
    say(lines(ls), () => {
      if (!PAIR.includes(id) || s.done || s.told || spell()) return;
      const o = other(id);
      // you can tell what one said once you have heard it: the senior's week of wrong turns (her second talk),
      // or the eighth grader's long way to band (her second talk)
      // what one of them told you is theirs: you ask before you pass it on (s.ok[x]: x said yes)
      if (!s.ok) s.ok = {};
      const opts = [{ t: 'Let them be', f: () => (DLG = null) }];
      if ((s.talks[id] | 0) >= 2 && !s.ok[id] && here(o)) opts.push({ t: 'Ask: "Okay if I tell her?"', f: () => consent(id) });
      if (s.ok[o] && (s.talks[o] | 0) >= 2 && here(o)) opts.push({ t: 'Tell: "' + L.tellText + '"', f: () => tell(id) });
      if (opts.length > 1) ask(nm + '.', opts);
    });
  }
  const CONSENT = {
    eig: ['(Stand-in.) She thinks about it, coat zipped to her nose. A shrug. "...Fine. She won\'t laugh?"', '(Stand-in.) "Okay. You can tell her."'],
    sen: ['(Stand-in.) "The shop room thing?" She laughs. "Tell her. It\'s a good story now. It wasn\'t then."'],
  };
  function consent(id) {
    const s = S();
    if (!s.ok) s.ok = {};
    s.ok[id] = 1;
    save();
    say(CONSENT[id].map(l => [P[id].name, l]));
  }
  function tell(id) {
    const s = S();
    s.told = id;
    save();
    say(LINES[id].told().map(l => [P[id].name, l]), () => startWalk(id));
  }
  function blockedFor(self, x, y) {
    if (solidM(x, y) || (x === BOOK[0] && y === BOOK[1]) || inC(busCells(), x, y)) return true;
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
        if (prev.has(k) || a < 326 || a > 356 || b < 1165 || b > 1174 || blockedFor(self, a, b)) continue;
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
    pendingClose = id;
  }
  const CLOSE = {
    sen: () => [
      [P.sen.name, '(Stand-in.) "Hey. Band room\'s by the gym, right?"'],
      [P.eig.name, '(Stand-in.) "...Yeah."'],
      [P.sen.name, '(Stand-in.) "There\'s a short way. Past the trophy case, left at the drinking fountain that doesn\'t work. I\'ll show you Monday. Seven-forty, before first bell."'],
      [P.eig.name, '(Stand-in.) "Okay." Then, quieter: "Okay."'],
      ['', '(Stand-in.) The senior takes out her phone, opens the note titled LASTS, and at the bottom types: Mon 7:40 trophy case.'],
    ],
    eig: () => [
      [P.eig.name, '(Stand-in.) "Did you really go the wrong way around the whole building? For a week?"'],
      [P.sen.name, '(Stand-in.) "For a WEEK. I ended up in the shop room twice. The shop teacher gave me safety glasses the second time, like I was staying." She laughs. "Where do you get lost?"'],
      [P.eig.name, '(Stand-in.) "Band. By the gym."'],
      [P.sen.name, '(Stand-in.) "Short way\'s past the trophy case. I\'ll show you Monday. Seven-forty." She takes out her phone, opens the note titled LASTS, and at the bottom types: Mon 7:40 trophy case.'],
    ],
  };
  function playClose(id) {
    const s = S();
    s.done = 1;
    s.doneDay = clock().day;
    save();
    say(CLOSE[id]());
  }

  // ------------------------------------------------------------------ the flag at sunset (folded in from the rival draft)
  function flagAsk() {
    face('ncu');
    say([[P.ncu.name, '(Stand-in.) She has the halyard unwound from the cleat and the flag coming down hand over hand. "Grab the other end? Keep it off the snow."']], () =>
      ask(P.ncu.name + '.', [
        { t: 'Leave it', f: () => (DLG = null) }, // first: mashing A never makes you do anything
        { t: 'Take the other end', f: fold },
      ])
    );
  }
  function fold() {
    folding = true;
    say([
      ['', '(Stand-in.) The cloth comes down into your hands, cold and stiff at the edges. You back up until it\'s straight between you.'],
      ['', '(Stand-in.) Long way, once. Long way, twice. Then the triangles, corner over corner, walking toward each other, until only the blue shows.'],
      ['', '(Stand-in.) She tucks the end in, nods once, and walks over to the other pole with it under her arm.'],
    ], () => {
      folding = false;
      const s = S();
      s.fold = clock().day;
      save();
    });
    if (DLG) DLG.r15fold = 1;
  }

  // ================================================================== 3. THE YEARBOOK (the door into the drift)
  const READS = [
    '(Stand-in.) Under every picture, a line in neat maroon type. MOST LIKELY TO STAY EXACTLY LIKE THIS. MOST LIKELY TO NEVER HAVE TO DECIDE. "You don\'t have to become anybody. You already are somebody. It\'s printed."',
    '(Stand-in.) Your page. Your picture, the good one, the one where your hair did the thing. Your caption: EVERYBODY LIKED YOU. "Finished. Isn\'t that a relief? Nobody can get it wrong now. Not even you."',
    '(Stand-in.) "Hold still. Smile. Hold it. Hold it. Hold it."',
  ];
  const T0 = { solvedAt: -1e9, fog: -1e9 }; // animation times (frames), not saved
  const door = (D.door = { hooks: [], drawHooks: [], onSolved: [], onFeed: [] });
  const knowsReal = () => {
    const k = S().k;
    return !!(k.glass || k.cust || k.blink);
  };
  const fire = (L, ...a) => {
    for (const fn of L)
      try {
        fn(...a);
      } catch (e) {
        note(e);
      }
  };
  function costLine() {
    const n = fed();
    if (n === 1)
      return here('sen') || here('eig')
        ? '(Stand-in.) Across the front, the senior and the eighth grader stop where they are and turn toward the street, chins up, the way you stand for a picture. Neither of them is looking at anything.'
        : flagUp()
          ? '(Stand-in.) The front of the school goes very still. Even the flags hang without moving.'
          : '(Stand-in.) The front of the school goes very still. Nothing moves, not even the snow on the walk.';
    if (n === 2) return '(Stand-in.) Everyone out front has turned to face the same way, smiling the same smile. Under each of them, on the ground, a small white caption plate. The snow on the walk doesn\'t blow.';
    return '(Stand-in.) A wide white border lies on the ground across the front of the school, square-cornered, like the edge of a photograph.';
  }
  function feed() {
    const s = S();
    if (s.fed < 3) s.fed++;
    s.lesser = 0;
    s.solved = 0;
    save();
    fire(door.onFeed, s, fed());
  }
  function bookLook() {
    const s = S();
    for (const hk of door.hooks) {
      try {
        const r = hk(s, fed());
        if (r && r.length) return say(r.map(l => (typeof l === 'string' ? ['', l] : l)));
      } catch (e) {
        note(e);
      }
    }
    if (solved())
      return say([['', '(Stand-in.) Nothing in the ' + snowWord() + ' now but salt and a boot print. The custodian took the yearbook in to lost-and-found, where it will wait twenty years for somebody.']]);
    const n = fed();
    const head = s.lesser
      ? ['(Stand-in.) A yearbook, closed now, lying in the ' + snowWord() + ' by the flagpoles. Somewhere inside, small, in your own handwriting: Never change.']
      : [
          '(Stand-in.) A yearbook lies open in the ' + snowWord() + ' between the flagpoles, maroon and white. The pages are dry. They are warm. The year on the cover hasn\'t happened yet.',
          '(Stand-in.) Every page is somebody out here, right now, smiling the right way, with a caption underneath.',
        ];
    if (n) head.push('(Stand-in.) ' + ['', 'Out front, the two kids are standing for their picture.', 'Everyone out front is standing for their picture.', 'You are inside the picture.'][n]);
    say(
      head.map(l => ['', l]),
      () => {
        const opts = [{ t: 'Leave it', f: () => (DLG = null) }]; // first, so mashing A never feeds it
        opts.push({ t: s.lesser ? 'Open it again' : 'Turn the pages', f: readIt });
        if (!s.lesser) opts.push({ t: 'Find your own picture', f: findIt });
        if (!s.lesser) opts.push({ t: 'Write what everybody writes', f: lesser });
        if (knowsReal()) opts.push({ t: 'It\'s only a picture', f: truth });
        else opts.push({ t: 'Something about it is wrong', f: dunno });
        ask('The yearbook.', opts);
      }
    );
  }
  function readIt() {
    const n = fed();
    if (n >= 3) return say([['', READS[2]], ['', '(Stand-in.) It has nothing left to say. It waits for you to hold still.']]);
    feed();
    say([['', READS[n]], ['', costLine()]]);
  }
  function findIt() {
    if (fed() >= 3) return say([['', READS[2]]]);
    feed();
    if (fed() < 2) feed();
    say([['', READS[1]], ['', costLine()]]);
  }
  // a lesser fiction: the thing everybody writes. It settles the front of the school, and it costs a little: your words
  // stay in the book, and the book stays.
  function lesser() {
    const s = S();
    s.fed = 0;
    s.lesser = 1;
    save();
    const who = here('cust') ? 'cust' : here('ncu') ? 'ncu' : null;
    say(
      [
        ['', '(Stand-in.) There\'s a pen in the gutter of the book. You write what everybody writes, small, in a corner: Never change. Have a great summer.'],
        ['', '(Stand-in.) The people out front blink and move again, and the book closes itself on your words, softly, like a door somebody else shut.'],
      ].concat(who ? [[P[who].name, '(Stand-in.) "Everybody writes that one." Not unkindly. "Nobody ever means the first part."']] : [])
    );
  }
  function dunno() {
    say([
      ['', '(Stand-in.) You can\'t say what yet. It reads like something you always wanted somebody to say about you.'],
      ['', '(Stand-in.) Look at something out here that isn\'t a picture. Or ask somebody who has been out here every morning for years.'],
    ]);
  }
  function truth() {
    const s = S(),
      was = fed() || s.lesser,
      from = fed();
    s.solved = 1;
    s.fed = 0;
    s.lesser = 0;
    save();
    T0.solvedAt = typeof frame !== 'undefined' ? frame : 0;
    const out = [
      ['', '(Stand-in.) You think of the glass by the door: your breath on it, the fog, and the fog going. A picture doesn\'t breathe.'],
      [
        '',
        from >= 3
          ? '(Stand-in.) The white border on the ground is only the edge of the snow. The caption plates are salt. Everybody out front lets their breath out at once.'
          : from >= 1
            ? '(Stand-in.) Everybody out front lets their breath out at once, and moves, and is cold again.'
            : was
              ? '(Stand-in.) The pages you wrote on are only damp paper. Your "never change" has run in the wet. Somebody dropped this last spring.'
              : '(Stand-in.) The pages are only damp paper. The cover is last spring\'s. Somebody dropped it.',
      ],
    ];
    // each person here recognises one real thing (first two who are out front)
    const REC = {
      sen: [P.sen.name, '(Stand-in.) "My hands are freezing." She blows on them and laughs. "Okay. Good."'],
      eig: [P.eig.name, '(Stand-in.) "I blinked in mine," she says, to nobody. "I\'m keeping it."'],
      drv: [P.drv.name, '(Stand-in.) "...nineteen, twenty, twenty-one, twenty-two." She counts again from one.'],
      cro: [P.cro.name, '(Stand-in.) She lowers the paddle, looks both ways, and waves the next kid across.'],
      dad: [P.dad.name, '(Stand-in.) He looks at his watch. "Three-oh-eight." He opens the passenger door from inside and leaves it open.'],
      cch: [P.cch.name, '(Stand-in.) Headlights turn in off Tenth. "That\'s yours," he says to the girl. "Go on."'],
      wgl: [P.wgl.name, '(Stand-in.) She hums the disaster bar once more. "Closer."'],
      tpj: [P.tpj.name, '(Stand-in.) She writes the number down: minus four. Under it, in small letters: "picture in the snow. wasn\'t."'],
      mom: [P.mom.name, '(Stand-in.) She presses the buzzer. "Third time this month," she says to the speaker, and the door clicks.'],
      gpa: [P.gpa.name, '(Stand-in.) He pulls the door open. "Come on, kiddo. Truck\'s warm. Ish."'],
      lgl: [P.lgl.name, '(Stand-in.) She gets back in the car. "Coffee can. Round five."'],
      ldd: [P.ldd.name, '(Stand-in.) He sets the coffee can back down in its spot. "Round five."'],
    };
    const rec = Object.keys(REC).filter(here).slice(0, 2).map(id => REC[id]);
    if (rec.length) out.push(...rec);
    else out.push(['', '(Stand-in.) The snow comes down on the empty front of the school, the way it does.']);
    if (here('cust') || here('ncu'))
      out.push(['', here('cust') ? '(Stand-in.) The custodian picks the book up, knocks the snow off it against his knee, and takes it in to lost-and-found.' : '(Stand-in.) The second-shift custodian picks the book up, knocks the snow off it against her knee, and takes it in to lost-and-found.']);
    else out.push(['', '(Stand-in.) In the morning the custodian will find it and take it in to lost-and-found.']);
    say(out);
    fire(door.onSolved, s, from);
  }
  // the glass beside the door: your own reflection, and your own breath (any hour, any season; this is how you know)
  function glassLook() {
    const s = S();
    s.k.glass = 1;
    save();
    T0.fog = typeof frame !== 'undefined' ? frame : 0;
    T0.fogAt = inC([GLASS[0]], G.x + DIRS[G.dir][0], G.y + DIRS[G.dir][1]) ? GLASS[0] : GLASS[1];
    const hall = between(7, 16) && schoolDay() ? 'a hall full of coats and somebody\'s backpack spilled open' : between(16, 23) && schoolDay() ? 'a long hall with every other light on, and a mop bucket' : 'a dark hall, the exit sign red at the far end';
    say([
      ['', '(Stand-in.) The glass beside the door. Behind it, ' + hall + '. On it, faintly, you.'],
      ['', spell() ? '(Stand-in.) You lean in and breathe. Even now, the glass fogs where your breath hits it, and then the fog goes, from the edges in.' : '(Stand-in.) You lean in close and breathe. A round patch of fog, and then it goes, from the edges in.'],
    ]);
  }

  // ================================================================== 4. THE PLACES RIDE: at the front door, facing the school
  const ARRIVE = () => {
    if (weekend()) return between(10, 15) ? 'An empty parking lot on a weekend, except for one car going very slowly.' : 'The school, closed for the weekend.';
    if (!schoolDay()) return 'The school, closed for the break.';
    const t = h();
    if (t < 5 || t >= 23) return 'Nobody out front. The building asleep, the flagpoles bare.';
    if (t < 7.2) return 'Before light. One man out front with a bucket of salt.';
    if (t < 8) return 'Buses along the front, and a crossing helper in an orange vest.';
    if (t < 11.2) return 'The front of the school in the middle of the morning, everybody inside.';
    if (t < 12.75) return 'Lunch. Somebody has come out for a quiet minute.';
    if (t < 15.05) return 'The early pickup cars, waiting with their engines on.';
    if (t < 15.8) return 'Dismissal. Buses, kids, and the crossing helper.';
    if (atFlag()) return 'Sundown. The second-shift custodian is at the flagpole, bringing the flag down.';
    if (t < 18.6) return 'After school. Practice and rehearsal letting out.';
    return 'The school after dark. The second-shift custodian, taking the bins out.';
  };
  extend('rideTo', function (next, p) {
    const r = next(p);
    try {
      if (p && p.name === 'Antigo High School' && typeof G !== 'undefined' && G && !solidM(LAND[0], LAND[1])) {
        G.x = LAND[0];
        G.y = LAND[1];
        G.dir = 'up';
        if (DLG && DLG.lines) DLG.lines.push(['', '(Stand-in.) ' + ARRIVE()]);
      }
    } catch (e) {
      note(e);
    }
    return r;
  });

  // ================================================================== 5. STEPPING PEOPLE
  let tick = 0;
  let resumed = null;
  function stepPeople() {
    tick++;
    if (folding && (!DLG || !DLG.r15fold)) {
      // the fold's lines were closed some other way: it still happened
      folding = false;
      const s = S();
      s.fold = clock().day;
      save();
    }
    {
      const L = LIVE.ncu,
        at = atFlag() ? FLAGSPOT : atEast() ? EASTSPOT : P.ncu.at;
      L.x = at[0];
      L.y = at[1];
      if (atFlag() || atEast()) L.dir = 'left';
    }
    if (resumed !== saveId()) {
      resumed = saveId();
      placePair();
      // a preview stage, once per save per page load
      const dq = +Q.get('drift');
      if (dq >= 1 && dq <= 3) {
        const s = S();
        s.fed = dq;
        s.solved = 0;
        s.lesser = 0;
        save();
      }
    }
    if (tick % 10) return;
    for (const id of PAIR) {
      const L = LIVE[id];
      if (!L.route) continue;
      if (!here(id)) {
        L.x = MEET[id][0];
        L.y = MEET[id][1];
        arrive(id);
        continue;
      }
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
    if (pendingClose && !DLG && mode === 'walk' && G && nearFront(G.x, G.y)) {
      const id = pendingClose;
      pendingClose = null;
      playClose(id);
    }
    // the pair stands together once they've met (after you've walked off, or on another day)
    if (S().done && !pendingClose && G && !nearFront(G.x, G.y)) placePair();
  }
  extendMethod(MODES.walk, 'update', function (next) {
    const r = next.call(this);
    if (!DLG && typeof G !== 'undefined' && G && !G.inside)
      try {
        stepPeople();
      } catch (e) {
        note(e);
      }
    return r;
  });

  // ================================================================== 6. DRAWING (world px; whole pixels, flat fills, 1 px ink)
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
  const fr = () => (typeof frame !== 'undefined' ? frame : tick);
  // the flags out front: only from sunrise to sunset (the Flag Code; they aren't lit). In the evening's sunset window the
  // second-shift custodian lowers them; after that, or once folded, only the poles stand.
  function drawFold() {
    if (!folding || !DLG || !DLG.r15fold || !G) return;
    const i = Math.min(2, DLG.i | 0),
      L = LIVE.ncu;
    const ax = (G.x + 0.5) * T,
      ay = (G.y + 1) * T - 18,
      bx = (L.x + 0.5) * T,
      by = (L.y + 1) * T - 18;
    const cx = Math.round((ax + bx) / 2),
      cy = Math.round((ay + by) / 2);
    if (i === 0) {
      // open, held straight between you: seven stripes and the blue canton, flat
      const w = 26,
        h = 14,
        x = cx - 13,
        y = cy - 7;
      F(K, x - 1, y - 1, w + 2, h + 2);
      for (let k = 0; k < 7; k++) F(k % 2 ? '#f2f1ea' : '#b8323a', x, y + k * 2, w, 2);
      F('#2a3a7a', x, y, 11, 8);
    } else if (i === 1) {
      // folded the long way twice: a narrow band, blue showing
      F(K, cx - 14, cy - 3, 28, 6);
      F('#2a3a7a', cx - 13, cy - 2, 14, 4);
      F('#b8323a', cx + 1, cy - 2, 12, 2);
      F('#f2f1ea', cx + 1, cy, 12, 2);
    } else {
      // the triangle, stars out, stepped (no anti-aliasing)
      const x = Math.round(bx) - 14,
        y = Math.round(by) + 2;
      for (let r = 0; r < 6; r++) {
        F(K, x + r, y + r, 13 - r * 2 + 2, 1);
        F('#2a3a7a', x + r + 1, y + r, Math.max(0, 13 - r * 2), 1);
      }
      F('#f2f1ea', x + 6, y + 1, 1, 1);
      F('#f2f1ea', x + 4, y + 2, 1, 1);
    }
  }
  function flagPole(p) {
    const m = v => Math.round(v * PM),
      x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    F('rgba(0,0,0,.2)', x - 2, y - 1, 5, 2); // the game's own pole (streetlife.js), without the cloth
    F('#d8dce0', x - 1, y - m(5.5), 2, m(5.5));
    F('#e8c048', x - 1, y - m(5.5) - 2, 3, 2);
  }
  // the school bus, seen from above and a little south: yellow body, black rub rails, a window row, a red stop arm out
  function drawBus(cx, cy, lead) {
    const x = Math.round(cx * T),
      y = Math.round(cy * T),
      W = 3 * T - 4,
      H = 22;
    const y0 = y + T - H - 4;
    F('rgba(0,0,0,.22)', x + 2, y0 + H - 2, W, 5); // the game's own ground shadow convention
    F(K, x, y0 - 8, W + 2, H + 9); // outline (body and roof)
    F('#f0c850', x + 1, y0 - 7, W, 7); // roof, lit
    F('#e8b020', x + 1, y0, W, H - 1); // side
    F('#c08a18', x + 1, y0 + H - 6, W, 4); // lower side, shade
    F(K, x + 1, y0 + 8, W, 1); // rub rails
    F(K, x + 1, y0 + 13, W, 1);
    for (let i = 0; i < 9; i++) {
      F(K, x + 6 + i * 9, y0 + 1, 8, 6);
      F(i === 8 ? '#8ab0d0' : '#3a4a5a', x + 7 + i * 9, y0 + 2, 6, 4);
    }
    // the nose (east end): hood and windshield
    F(K, x + W - 4, y0 - 4, 6, H + 2);
    F('#e8b020', x + W - 3, y0 - 3, 4, H - 2);
    F('#8ab0d0', x + W - 3, y0 - 3, 2, 7);
    // wheels
    for (const wx of [x + 10, x + W - 18]) {
      F(K, wx, y0 + H - 3, 9, 5);
      F('#3a3a40', wx + 2, y0 + H - 2, 5, 3);
    }
    if (lead) {
      // the stop arm, out (flat red octagon, stepped) and the red lamps blinking in turn
      const sx = x + W - 26,
        sy = y0 + 2;
      F(K, sx - 1, sy - 9, 9, 10);
      F('#c82020', sx, sy - 8, 7, 8);
      F('#c82020', sx + 1, sy - 9, 5, 1);
      F('#f0ece2', sx + 1, sy - 5, 5, 1);
      const on = (fr() >> 4) & 1;
      F(K, x + W - 2, y0 - 9, 4, 3);
      F(on ? '#ff4030' : '#6a1a14', x + W - 1, y0 - 8, 2, 1);
      F(K, x + 1, y0 - 9, 4, 3);
      F(on ? '#6a1a14' : '#ff4030', x + 2, y0 - 8, 2, 1);
    }
  }
  // the weekend car: a small sedan from above, and a lunch tray and a coffee can for cones
  function drawCar(cx, cy) {
    const x = Math.round(cx * T) + 4,
      y = Math.round(cy * T) + 8,
      W = 2 * T - 8,
      H = 18;
    F('rgba(0,0,0,.22)', x + 2, y + H - 2, W, 4);
    for (const wx of [x + 6, x + W - 14]) F(K, wx, y + H - 2, 8, 4); // tyres
    F(K, x, y, W, H);
    F('#4a6a8a', x + 1, y + 1, W - 2, H - 2);
    F('#5a7a9a', x + 1, y + 1, W - 2, 4);
    F(K, x + 13, y + 2, W - 28, H - 4); // the cabin
    F('#3a5a7a', x + 14, y + 3, W - 30, H - 6);
    F('#8ab0d0', x + 14, y + 3, 4, H - 6); // windshield
    F('#8ab0d0', x + W - 20, y + 3, 3, H - 6); // rear window
    F('#f0ece2', x + W - 6, y + 3, 4, 3); // the STUDENT DRIVER magnet, crooked
    F('#c82020', x + W - 6, y + 4, 4, 1);
    const tx = x + W + 10;
    F(K, tx, y + 6, 10, 4);
    F('#c8a040', tx + 1, y + 7, 8, 2); // the tray
    F(K, tx + 16, y + 4, 6, 8);
    F('#b83a2a', tx + 17, y + 5, 4, 6); // the coffee can
    F('#8a8e94', tx + 17, y + 5, 4, 1);
  }
  // the yearbook: maroon and white (the school's colours), open, a page of little photo squares; dry on the snow
  function drawBook() {
    const s = S();
    if (solved()) return;
    const x = Math.round(BOOK[0] * T) + 8,
      y = Math.round(BOOK[1] * T) + 14;
    const n = fed();
    if (n >= 2) {
      F('#fff8d8', x - 2, y - 2, 20, 14); // a flat lit rim, no alpha
    }
    F(K, x - 1, y - 1, 18, 12);
    if (s.lesser) {
      F('#7a1e2a', x, y, 16, 10);
      F('#9a2e3a', x, y, 16, 3);
      F('#f0ece2', x + 6, y + 4, 4, 2); // the white A on the cover, plain
    } else {
      F('#7a1e2a', x, y, 16, 10); // cover edge
      F('#f4f0e4', x + 1, y + 1, 6, 8);
      F('#f4f0e4', x + 9, y + 1, 6, 8);
      F(K, x + 8, y, 1, 10); // the gutter
      for (const [px, py] of [
        [2, 2],
        [4, 2],
        [2, 5],
        [4, 5],
        [10, 2],
        [12, 2],
        [10, 5],
        [12, 5],
      ])
        F(n ? '#8a7a9a' : '#9a948a', x + px, y + py, 2, 2);
    }
    for (const fn of door.drawHooks)
      try {
        fn(x, y);
      } catch (e) {
        note(e);
      }
  }
  // the photograph's edge: a white square-cornered border on the ground around the front (stage 3)
  function drawBorder() {
    if (fed() < 3 || solved()) return;
    // ground layer only: sorted before everyone standing out front, and clipped below the wall row (1164), so it never
    // crosses the school's wall, windows or door
    ctx.save();
    ctx.beginPath();
    ctx.rect(Math.round(330 * T), Math.round(1165.4 * T), Math.round(20 * T), Math.round(8 * T));
    ctx.clip();
    try {
      drawBorderIn();
    } finally {
      ctx.restore();
    }
  }
  function drawBorderIn() {
    const x0 = Math.round(333.2 * T),
      y0 = Math.round(1165.6 * T),
      x1 = Math.round(343.8 * T),
      y1 = Math.round(1170.5 * T);
    F(K, x0 - 1, y0 - 1, x1 - x0 + 2, 8);
    F(K, x0 - 1, y1 - 7, x1 - x0 + 2, 8);
    F(K, x0 - 1, y0 - 1, 8, y1 - y0 + 2);
    F(K, x1 - 7, y0 - 1, 8, y1 - y0 + 2);
    F('#f4f0e4', x0, y0, x1 - x0, 6);
    F('#f4f0e4', x0, y1 - 6, x1 - x0, 6);
    F('#f4f0e4', x0, y0, 6, y1 - y0);
    F('#f4f0e4', x1 - 6, y0, 6, y1 - y0);
  }
  // fog on the glass beside the door after you breathe on it (flat, stepped, shrinking from the edges in)
  function drawFog() {
    const t = fr() - T0.fog;
    if (t < 0 || t > 150) return;
    const r = Math.max(0, 6 - Math.floor(t / 25));
    if (!r) return;
    const gx = T0.fogAt;
    if (!gx) return;
    const x = Math.round((gx[0] + 0.5) * T),
      y = Math.round(gx[1] * T) + 8;
    F('#dce4ea', x - r, y - r + 2, r * 2, r * 2 - 4);
    F('#dce4ea', x - r + 2, y - r, r * 2 - 4, r * 2);
  }
  function drawPerson(id) {
    const L = LIVE[id],
      sh = P[id].sh,
      pk = pick(WINTER() ? sh[0] : sh[1], sh[2]);
    const x = Math.round((L.x + 0.5) * T),
      y = Math.round((L.y + 1) * T);
    groundMark(x, y);
    const moving = !!L.route;
    let dir = L.dir;
    const isHeld = !moving && held(id);
    if (isHeld) dir = 'down'; // facing the camera
    if (pk) tfsDraw(pk, x, y, dir, moving ? (tick >> 3) & 3 : isHeld ? 0 : (tick >> 6) % 7 === 0 ? 3 : 0);
    if (isHeld && fed() >= 2) {
      // the caption plate under each of them, flat white with one grey line
      F(K, x - 9, y + 1, 18, 6);
      F('#f4f0e4', x - 8, y + 2, 16, 4);
      F('#8a7a9a', x - 6, y + 3, 12, 1);
    }
    if (moving) return;
    const props = {
      cust: () => {
        F(K, x + 6, y - 12, 7, 9);
        F('#e0dcd0', x + 7, y - 11, 5, 7); // the salt bucket
        F('#b8b4aa', x + 7, y - 11, 5, 2);
      },
      cro: () => {
        F(K, x + 6, y - 30, 2, 22); // the paddle's stick
        F(K, x + 3, y - 38, 9, 9);
        F('#c82020', x + 4, y - 37, 7, 7);
        F('#f0ece2', x + 5, y - 34, 5, 1);
        F(K, x - 7, y - 24, 14, 1); // the vest's band
        F('#f08a20', x - 6, y - 23, 12, 2);
      },
      mom: () => {
        F(K, x + 5, y - 16, 6, 15);
        F('#2a2a30', x + 6, y - 15, 4, 13); // the trombone case
        F('#8a8e94', x + 7, y - 9, 2, 1);
      },
      gpa: () => {
        F(K, x + 6, y - 15, 3, 3);
        F('#c8b060', x + 7, y - 14, 1, 1); // keys
      },
      tpj: () => {
        F(K, x + 5, y - 19, 7, 8);
        F('#e8e0c8', x + 6, y - 18, 5, 6);
        F('#c82020', x + 6, y - 18, 1, 6); // the thermometer clipped on
      },
      cch: () => {
        F(K, x - 11, y - 21, 7, 10);
        F('#a87448', x - 10, y - 20, 5, 8);
        F('#f0ece2', x - 9, y - 18, 3, 5);
      },
      wgl: () => {
        F(K, x - 6, y - 17, 12, 8);
        F('#1e1e24', x - 5, y - 16, 10, 6); // the black music folder
      },
      sen: () => {
        if (S().done) return;
        F(K, x + 5, y - 19, 4, 6);
        F('#8ad0f0', x + 6, y - 18, 2, 4); // her phone (the LASTS note)
      },
    };
    if (props[id]) props[id]();
  }
  extend('visibleProps', function (next) {
    const v = next();
    if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return v;
    const cx = camX + SW / T / 2,
      cy = camY + SH / T / 2;
    if (!nearFront(cx, cy)) return v;
    const add = [];
    add.push({ k: 'r15a', ground: 1, x: 339.5, y: 1165.02 }); // the photograph's edge: on the ground, under everyone
    add.push({ k: 'r15a', book: 1, x: BOOK[0] + 0.5, y: BOOK[1] + 0.6 });
    add.push({ k: 'r15a', fog: 1, x: 341, y: 1164.95 });
    if (busOut()) {
      add.push({ k: 'r15a', bus: 1, lead: 1, x: BUS1[0], y: BUS1[1] + 1 });
      add.push({ k: 'r15a', bus: 2, x: BUS2[0], y: BUS2[1] + 1 });
    }
    if (carOut()) add.push({ k: 'r15a', car: 1, x: CAR[0], y: CAR[1] + 1 });
    if (folding) add.push({ k: 'r15a', fold: 1, x: 341, y: 1168.2 }); // the cloth in your hands, drawn in front of you both
    for (const id of Object.keys(P)) if (here(id)) add.push({ k: 'r15a', who: id, x: LIVE[id].x + 0.5, y: LIVE[id].y + 1 });
    return v.concat(add).sort((a, b) => a.y - b.y);
  });
  extend('drawProp', function (next, p) {
    if (p.k === 'yd_flag' && Math.abs(p.x - 342) < 5 && Math.abs(p.y - 1167.6) < 2) {
      try {
        if (!flagUpAt(p.x)) return flagPole(p);
      } catch (e) {
        note(e);
      }
      return next(p);
    }
    if (p.k !== 'r15a') return next(p);
    try {
      if (p.ground) return drawBorder();
      if (p.book) return drawBook();
      if (p.fog) return drawFog();
      if (p.fold) return drawFold();
      if (p.bus) return drawBus(p.bus === 1 ? BUS1[0] : BUS2[0], p.bus === 1 ? BUS1[1] : BUS2[1], p.lead);
      if (p.car) return drawCar(CAR[0], CAR[1]);
      if (p.who) return drawPerson(p.who);
    } catch (e) {
      note(e);
    }
  });

  // ================================================================== 7. LOOKING AND TALKING (A)
  function personAt(x, y) {
    for (const id of Object.keys(P)) if (here(id) && LIVE[id].x === x && LIVE[id].y === y) return id;
    return null;
  }
  const busAt = (x, y) => inC(busCells(), x, y);
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && nearFront(G.x, G.y)) {
      try {
        const id = personAt(x, y);
        if (id) return talk(id);
        if (x === BOOK[0] && y === BOOK[1] && !solved()) return bookLook();
        if (inC(GLASS, x, y)) return glassLook();
        if (busAt(x, y))
          return say([['', held('drv') ? '(Stand-in.) A school bus with its stop arm out and its lamps blinking. Nobody is getting on.' : '(Stand-in.) A school bus with its stop arm out, the engine idling. It smells like every bus you ever rode.']]);
        if (inC(carCells(), x, y)) return say([['', '(Stand-in.) A small sedan with a STUDENT DRIVER magnet on the trunk, crooked.']]);
      } catch (e) {
        note(e);
      }
    }
    return next(x, y);
  });
  extend('tryMove', function (next, dir) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && nearFront(G.x, G.y)) {
      const [dx, dy] = DIRS[dir],
        tx = G.x + dx,
        ty = G.y + dy;
      if (personAt(tx, ty) || (tx === BOOK[0] && ty === BOOK[1] && !solved()) || busAt(tx, ty) || inC(carCells(), tx, ty)) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });
  // the town's wandering townsfolk keep clear of the front of the school, so nobody is doubled or walled in (flag only)
  if (typeof tfOut === 'function')
    extend('tfOut', function (next, n) {
      if (n && n.x >= 326 && n.x <= 350 && n.y >= 1164 && n.y <= 1172) return false;
      return next(n);
    });

  // ================================================================== 8. THE DOOR FOR THE STORIES SIDE
  Object.assign(D, {
    place: 'Antigo High School, the front door (1914 10th Ave)',
    book: BOOK.slice(),
    glass: GLASS.map(c => c.slice()),
    stand: { x: LAND[0], y: LAND[1], dir: 'up' },
    state: S,
    clock,
    schoolDay,
    // put the player out front, facing the school (out of any room, in walk mode), optionally at a drift stage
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
    _dbg: { P, LIVE, here, held, talk, tell, playClose, bookLook, glassLook, truth, lesser, busCells, MEET },
  });
  // live getters (Object.assign would copy them as fixed values)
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
