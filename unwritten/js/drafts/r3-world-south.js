'use strict';
// =====================================================================
//  DRAFT r3-world-south (game bots, round 3, World of Antigo, World Builder South). Hidden: loads only with
//  ?draft=r3-world-south. "The Kove on a December morning": the coffee shop that shares 610 Century Ave with Gina's
//  Pizzeria, as a living hub (drift stage 1). Christian's room from his photos (core/kove.js) is kept exactly: not one
//  table, chair, board or door is moved. The draft only adds people, what they do through the day, a working corkboard,
//  and big menus.
//
//  WHAT YOU DO
//   - The regulars keep routines through the day (Antigo's clock, as the game already keeps it): the MORNING RUSH (5-10,
//     the plow driver off the night shift, a line on the mat, the morning table), the AFTERNOON LULL (11-2, the retired
//     teacher tutoring a tech-college student, a dad on a laptop), AFTER FOUR (3-6, the plow driver back before his next
//     shift, the student) and CLOSING UP (7 pm on: chairs up, a lamp on, the man who stacks them without being asked).
//     The reader in the window corner is there all day. Sit in an olive armchair to let the Kove's day move on (an inn's
//     rest, inside these walls only; the town outside keeps its own clock). Preview: &hour=8 / 12 / 16 / 21.
//   - The corkboard is the town's notice board. Five cards are questions regulars pinned, each pointing out the door to a
//     real place (the museum, the Palace, Volm). Take a tab and that place is picked for you the next time you open
//     PLACES (M). Nobody hands you the answer: you have to go and look at the real thing there (the 440, the 1922
//     History's page on the first train, the school room, the Palace's attendant, Volm's lobby). What you read goes in
//     your notes, and you bring it back: tell the person, or, if they're not in, pencil it under their card (finishable at
//     any hour). Each answer changes what that person does next, not only what they say.
//   - Notices that point outward with no task: the cook-off and parade, a Spudfest poster, a found mitten, the ice, and a
//     "something to do in winter?" sheet you can add to, but only with a place you have actually been.
//   - Little actions: buy the plow driver's coffee (and learn who already does), settle the morning table's bet.
//
//  HOW TO REACH IT: NEW GAME > EXPLORE TOWN, then M (map) > M (PLACES) > "The Kove" (fourth in the list) > A to ride
//  there; walk up into the door. Inside: the counter and barista at the back (face the counter on the black mat), the
//  corkboard is the pinned board low on the right wall, the armchairs on the left.
//
//  THE DOOR FOR THE STORIES SIDE (Daimon is the hinge): DRAFT_SOUTH_KOVE.door. One card on the corkboard is pinned face
//  to the cork. At stage 1 the back is blank: a pinhole, and, if you rub a pencil over it, the dents of handwriting
//  pressed through from some other card, too faint to read. The barista says it was up before she started. A Stories
//  draft can push a function onto DRAFT_SOUTH_KOVE.door.hooks (or set KOVE_STORY.backCard): called as fn(state, 'turn'
//  | 'rub'); if it returns lines, they show instead (stage 2: the card now says something; whose hand?). Undoing it is
//  already built in next to it: the cards around it are true and sourced. South's doors so far: a ninth bell (r1), a blank
//  newest page (r2), a card nobody wrote (r3). Also honoured: KOVE_STORY.board notes (shown as cards) and
//  KOVE_STORY.barista (a "Something else" choice at the counter).
//
//  STATE: nothing new is written to G except what the game already does (G.visited gets "The Kove" when you arrive,
//  as for any place; a bought coffee or a given cinnamon roll goes through the game's own cash and bag). Notes, answers,
//  tabs and talks live in DRAFT_SOUTH_KOVE and in localStorage 'unwritten-draft-r3-world-south' only (try/catch, works
//  without it). Without the flag the game is unchanged.
//
//  A BUG FOUND (base game, not touched here): in core/kove.js every look in the Kove fails, because the rows the inside
//  mode reads hold '#' for kv_ tiles, so look() never sees 'kv_board' and the counter never reaches the barista. With the
//  flag the draft reads the real tile (roomT). The public fix is one line in kove.js: use roomT(Fm, x, y) in look().
//
//  SOURCES (every fact; in our own words, quotes only from works printed before 1931):
//   - The first train, Aug. 15, 1881, and the barrel of lemonade in "a strong temperance village": Dessureau, History of
//     Langlade County (1922), p. 26 (public domain), as already shown in js/core/museum.js (railroad room, research room).
//   - The 440: Baldwin, December 1900, Union Pacific No. 1660; a compound; No. 440 from 1915; Kansas and Nebraska branch
//     lines to 1955; arrived in Antigo Oct. 31, 2005; C&NW colours it never wore; cousin of No. 175, the last steam
//     through Antigo in 1957 (claude/historical-society.md: Mid-Continent Railway Museum; Wikimedia/society text).
//   - The first school, 1879: basswood seats "split in twain", no backs, a box stove: Dessureau p. 38 (museum.js).
//   - The Palace: pictures on Fifth since 1907; this building opened Christmas Day 1913, 700 seats (ADJ, Dec. 20, 1913,
//     p. 1; WNI, Dec. 26, 1913, p. 1; claude/fifth-avenue-history.md; js/core/palace.js).
//   - Volm: started 1954 as a family-run general store in Bryant; burlap potato bags; moved to Antigo; builds baggers and
//     balers (js/core/industry.js, claude/potatoes-and-timber.md).
//   - The Chili Cook-Off on Fifth, first week of December, one roaster per team, sampling at dusk, then the Christmas
//     Parade (claude/chili-book.md, "The real event"). Spudfest, a downtown potato festival, August 2026; the county fair in
//     late July; "something to do in winter that isn't a bar" as the town's top wish for three years (claude/
//     story-checklist.md, the Antigo Information group, themes only). Ice from about Dec. 10 (the game's SKY.frozen).
//   - The 610 Century Ave address, the shared building and the room: core/kove.js (Christian, Nov 21).
//   - The traditions, each in its own terms: Lutheran vocation (a farmer's work as a calling, Luther); the Catholic Advent
//     wreath (four candles, one a week); a secular "keep your own score"; Techno-Puritan in the Collinses' own framing
//     (technology embraced, a Sabbath of discipline, building for the children: claude/techno-puritan-lens.md).
//   Rules kept: everyone is generic and made up (no real staff, no owner named); Gina's and the Kove are never villains;
//   nothing states the game's purpose; no daily hooks, streaks or real-clock drift (the hours only choose who is in).
//
//  OPEN QUESTIONS (for Christian, not asserted in the game): the Kove's real hours; whether it has regulars' rituals of
//  its own he'd want instead; whether a coffee shop in Antigo would carry a church's or the Chamber's flyers (only the
//  public Chamber events are named here); whether Spudfest returns in 2027 (the poster only says 2026), and
//  where downtown it was held (the card says only "downtown"; its map pointer goes to the county fair's grounds).
//  ART WAITING: see the prompt at the bottom of this file.
// =====================================================================
const DRAFT_SOUTH_KOVE = (() => {
  const KEY = 'unwritten-draft-r3-world-south';
  const S = {
    on: false,
    notes: {}, // what you've read out in town: id -> 1
    solved: {}, // card id -> 1 (told in person) or 2 (pencilled under the card)
    seenPencil: {}, // card id -> 1 once its owner has seen your pencil answer
    tabs: {}, // card id -> 1 (a tab taken)
    talks: {}, // person id -> times talked
    winter: [], // places you added to the winter sheet
    plowPaid: 0, // 1 you tried to buy his coffee
    boardSeen: false,
    tabPlace: null, // the place on the last tab you took (picked for you in PLACES)
    shift: 0, // inside the Kove only: how far the day has moved while you sat (not saved)
    door: {
      id: 'r3-south-backward-card',
      where: 'The Kove (610 Century Ave), the corkboard on the right wall: the one card pinned face to the cork',
      what: 'a blank index card; a pinhole; under pencil, the dents of handwriting pressed through from another card',
      seen: false,
      rubbed: false,
      hooks: [], // Stories drafts: push (state, 'turn' | 'rub') => lines | null; non-null lines show instead
    },
  };
  function load() {
    try {
      const o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!o || typeof o !== 'object') return;
      for (const k of ['notes', 'solved', 'seenPencil', 'tabs', 'talks'])
        if (o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) S[k] = o[k];
      if (Array.isArray(o.winter)) S.winter = o.winter.filter(s => typeof s === 'string').slice(0, 8);
      S.plowPaid = o.plowPaid ? 1 : 0;
      S.boardSeen = !!o.boardSeen;
      S.tabPlace = typeof o.tabPlace === 'string' ? o.tabPlace : null;
      S.door.seen = !!o.seen;
      S.door.rubbed = !!o.rubbed;
    } catch (e) {}
  }
  function save() {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          notes: S.notes,
          solved: S.solved,
          seenPencil: S.seenPencil,
          tabs: S.tabs,
          talks: S.talks,
          winter: S.winter,
          plowPaid: S.plowPaid,
          boardSeen: S.boardSeen,
          tabPlace: S.tabPlace,
          seen: S.door.seen,
          rubbed: S.door.rubbed,
        })
      );
    } catch (e) {}
  }
  load();
  S.save = save;
  return S;
})();

(function r3South() {
  const S = DRAFT_SOUTH_KOVE;
  const HOOK = typeof ROOM_HOOK !== 'undefined' && ROOM_HOOK['The Kove'];
  if (!HOOK || typeof extend !== 'function') return;
  S.on = true;
  const K = '#1a1410'; // the outline
  const BIG = typeof BIGFONT !== 'undefined' ? BIGFONT : FONT;
  const KS = typeof KOVE_STORY !== 'undefined' ? KOVE_STORY : null;

  // ---------- the Kove's day: Antigo's clock (as the game keeps it), plus however long you sat ----------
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
  // the sky the town is showing: the SKY button's DAY or NIGHT (daynight.js), or a ?sun= preview, wins over the clock,
  // so the room never says "closing up" under a forced noon, or "afternoon lull" under a forced night
  function skyForced() {
    if (typeof SKY === 'undefined') return null;
    if (SKY.mode === 'day') return 'day';
    if (SKY.mode === 'night') return 'night';
    if (SKY.sunFix != null) return SKY.sunFix >= 4 ? 'day' : SKY.sunFix <= -6 ? 'night' : null;
    return null;
  }
  function basePhase() {
    const h = hourNow();
    const p = h >= 5 && h < 11 ? 0 : h >= 11 && h < 15 ? 1 : h >= 15 && h < 19 ? 2 : 3;
    const f = skyForced();
    if (f === 'day' && p === 3) return 1; // a forced day at night: the afternoon lull
    if (f === 'night' && p === 1) return 3; // a forced night at midday: closing up
    return p;
  }
  const phase = () => (basePhase() + S.shift) % 4;
  const PHASE = ['MORNING RUSH', 'AFTERNOON LULL', 'AFTER FOUR', 'CLOSING UP'];
  const snowy = () => typeof SKY === 'undefined' || SKY.phase === 'snow';
  const frozen = () => typeof SKY !== 'undefined' && !!SKY.frozen;
  const inKove = () => {
    const F = G && G.inside && typeof ROOMS !== 'undefined' && ROOMS[G.inside.f];
    return F && F.r3s ? F : null;
  };

  // ---------- the Kove in PLACES (only with the flag): ride there from the map ----------
  (function addPlace() {
    if (typeof PL === 'undefined' || typeof BLD === 'undefined' || PL.some(p => p.name === 'The Kove')) return;
    const b = BLD.find(q => q.name === 'The Kove' && !q.gone);
    if (!b) return;
    if (typeof PCAT !== 'undefined' && !PCAT.cafe) PCAT.cafe = ['#d8a878', 'Café'];
    const p = {
      id: PL.length,
      name: 'The Kove',
      cat: 'cafe',
      x: (b.pxMin + b.pxMax) / 2,
      y: (b.pyMin + b.pyMax) / 2,
      // STAND-IN (Christian rewrites)
      note: '610 Century Ave · coffee, and the town notice board',
      b,
      r: Math.hypot(b.pxMax - b.pxMin, b.pyMax - b.pyMin) / 2 + 5,
    };
    const at = PL.findIndex(q => q.name === 'Respawn Gaming Lounge');
    PL.splice(at >= 0 ? at + 1 : PL.length, 0, p);
  })();
  // a tab you took picks its place in the PLACES list the next time you open it
  if (typeof MODES !== 'undefined' && MODES.map && typeof extendMethod === 'function')
    extendMethod(MODES.map, 'update', function (next) {
      const had = !!this.list;
      const r = next.call(this);
      if (!had && this.list && S.tabPlace && typeof PL !== 'undefined') {
        const i = PL.findIndex(p => p.name === S.tabPlace);
        if (i >= 0) this.list.sel = i;
      }
      return r;
    });

  // ---------- notes: you read them out in town, in the game's own places (never handed to you here) ----------
  const NOTES = {
    lemonade: { t: '1881: a barrel of lemonade', re: /great barrel of lemonade/i, where: 'the 1922 History, at the museum' },
    engine440: { t: 'The 440: built 1900, came 2005', re: /Union Pacific No\. 1660/, where: 'the 440, at the museum' },
    school1879: { t: '1879: basswood, split in twain', re: /split in twain/i, where: 'the 1922 History, at the museum' },
    palace1913: { t: 'The Palace: Christmas Day, 1913', re: /Christmas Day,? 1913/i, where: 'the Palace attendant' },
    volm1954: { t: 'Volm: a general store, 1954', re: /general store in Bryant/i, where: "Volm's lobby" },
  };
  extend('say', function (next, lines, then) {
    let add = null;
    try {
      const text = (lines || []).map(l => (typeof l === 'string' ? l : l && l[1]) || '').join(' ');
      for (const id in NOTES)
        if (!S.notes[id] && NOTES[id].re.test(text)) {
          S.notes[id] = 1;
          S.save();
          // STAND-IN (Christian rewrites)
          if (S.boardSeen) add = ['', '(That answers a card on the Kove’s board. You keep it in mind.)'];
        }
    } catch (e) {}
    return next(add ? lines.concat([add]) : lines, then);
  });

  // ---------- the people (generic and made up; looks from the game's own generator) ----------
  Object.assign(FOLKS, {
    r3s_plow: {
      skin: '#d9a77c',
      hair: '#5a3a24',
      shirt: '#e8781a',
      shirt2: '#e8d040',
      pants: '#2a3a5a',
      shoes: '#3a2a20',
      look: { hat: 'beanie', hc: '#2a2a34' },
    },
    r3s_farmer: {
      skin: '#e2b48e',
      hair: '#c8c4bc',
      shirt: '#7a2a24',
      shirt2: '#2a2a2a',
      pants: '#3a4a6a',
      shoes: '#4a3020',
      look: { age: 'elder', hat: 'cap', hc: '#4f7a3a' },
    },
    r3s_teacher: {
      skin: '#f0c8a8',
      hair: '#e8e4dc',
      shirt: '#5b2a4a',
      shirt2: '#e8d8c8',
      pants: '#3a3a44',
      shoes: '#2a2224',
      glasses: 1,
      look: { age: 'elder', top: 'sweater', neck: 'scarf' },
    },
    r3s_mill: {
      skin: '#c99878',
      hair: '#8a8a88',
      shirt: '#4a5a6a',
      shirt2: '#3a4858',
      pants: '#4a4238',
      shoes: '#3a2a20',
      look: { age: 'elder' },
    },
    r3s_reader: {
      skin: '#a8714e',
      hair: '#1e1612',
      shirt: '#4f7a3a',
      shirt2: '#e8c030',
      pants: '#2a2a34',
      shoes: '#5a3a22',
      look: { top: 'sweater' },
    },
    r3s_student: {
      skin: '#ecc19c',
      hair: '#a8642a',
      shirt: '#2a3a5a',
      shirt2: '#e8781a',
      pants: '#3a3a44',
      shoes: '#e8e4dc',
      sc: 0.95,
      look: { hat: 'beanie', hc: '#a8281f' },
    },
    r3s_dad: {
      skin: '#e2b48e',
      hair: '#3a2a1a',
      shirt: '#3a4a3a',
      shirt2: '#c8c0b0',
      pants: '#26262c',
      shoes: '#5a3a24',
      glasses: 1,
    },
    r3s_line: {
      skin: '#d9a77c',
      hair: '#2a1e18',
      shirt: '#a8281f',
      shirt2: '#eef1f6',
      pants: '#2a3a5a',
      shoes: '#2a2224',
      look: { neck: 'scarf' },
    },
  });
  // which of the game's townsfolk sheets each one wears indoors (folksheets.js; the procedural look is the fallback)
  if (typeof TFS_IN !== 'undefined')
    Object.assign(TFS_IN, {
      r3s_plow: 'worker',
      r3s_line: 'winter_w',
      r3s_farmer: 'farmer',
      r3s_mill: 'elder_m',
      r3s_teacher: 'elder_w',
      r3s_reader: 'student_g',
      r3s_student: 'gamer',
      r3s_dad: 'townsman',
    });
  // where each one stands, by part of the day (0 rush, 1 lull, 2 after four, 3 closing). None stands on a doorway or
  // the path to the counter, the board or the chairs.
  const where = {
    plow: { 0: [5, 4], 2: [5, 4] },
    line: { 0: [6, 4] },
    farmer: { 0: [3, 7] },
    teacher: { 0: [5, 8], 1: [8, 8] },
    mill: { 0: [7, 8], 2: [9, 10], 3: [10, 9] },
    reader: { 0: [2, 8], 1: [2, 8], 2: [2, 8], 3: [2, 8] }, // and by the front window once she knows (below)
    student: { 1: [11, 8], 2: [12, 7] },
    dad: { 1: [3, 11] },
  };
  // after the bet, the man from the morning table comes in for the lull too, reading by the window (a mind changed shows
  // in what he does: he went and read it)
  const millAfter = [5, 12];

  // STAND-IN (Christian rewrites): every line of every person below
  const PEOPLE = {
    plow: {
      name: 'Plow driver',
      folk: 'r3s_plow',
      first: () =>
        phase() === 0
          ? [['Plow driver', 'Off at six. Twelve hours of Century Avenue in the dark. The first cup is the best part of my day.']]
          : [['Plow driver', 'Back on at seven. Coffee in, then the truck. ' + (snowy() ? 'Snow doesn’t care what you think of it. You just go.' : 'No snow, they’ll still send us. Salt and sand.')]],
      second: [
        ['Plow driver', 'Found a little red mitten on Superior this morning. Pinned a card. It’s in the basket by the register.'],
        ['Plow driver', 'Somebody’ll come. They always come.'],
      ],
      faith: [['Plow driver', 'My dad said: do the next thing. Then the next. That’s how you plow a city. Works on most else, too.']],
      after: [
        [['Plow driver', 'Same booth, same cup, same streets. I could drive the north side with my eyes shut. I don’t.']],
        [['Plow driver', 'You see the morning table? They argue like it’s their job. Best show in town.']],
      ],
    },
    line: {
      name: 'In line',
      folk: 'r3s_line',
      first: () => [['In line', 'Sorry, I’m just here for a large. And a cinnamon roll. And a minute where nobody needs me.']],
      second: [['In line', 'The scones go by eight. The cinnamon rolls go by nine. You learn.']],
      after: [[['In line', 'Large. Roll. Minute. Got all three.']]],
    },
    farmer: {
      name: 'Retired farmer',
      folk: 'r3s_farmer',
      card: 'bet',
      first: () => [['Retired farmer', 'Seed potatoes, forty-one years. Now I farm this table. Better yield.']],
      second: [
        ['Retired farmer', 'He says the lemonade is a tall tale. The first train, 1881? There was a barrel of lemonade. My grandpa said so.'],
        ['Retired farmer', 'We shook on it. Done, done. It’s on the board. Loser buys.'],
      ],
      ask: 'Retired farmer: So? Lemonade or no lemonade?',
      right: [
        ['', 'You tell them what the 1922 History says, page 26: the first train came August 15, 1881. “Antigo was then a strong temperance village.”'],
        ['', '“Instead a great barrel of lemonade was provided by the womenfolk...”'],
        ['Retired farmer', 'HA. Grandpa. Never doubted him.'],
        ['Man from the mill', '...A temperance village. Antigo. Huh. All right. I said tall tale, and it wasn’t. I was wrong.'],
        ['Man from the mill', 'Loser buys. Here, kid. It’s yours, you did the reading.'],
        ['', 'He sets a cinnamon roll in front of you. (Into your bag.)'],
      ],
      faith: [['Retired farmer', 'Pastor says a farmer’s work is a calling, same as his. I say mine started earlier in the morning.']],
      after: [
        [['Retired farmer', 'He went and read the rest of it, you know. Couldn’t stand not knowing. I respect that in a man.']],
        [['Retired farmer', 'Silt loam. Best soil in the state. They made it the state soil and named it for us. I didn’t even have to argue.']],
      ],
    },
    mill: {
      name: 'Man from the mill',
      folk: 'r3s_mill',
      card: 'bet',
      first: () =>
        phase() === 3
          ? [['Man from the mill', 'Nobody asked me to stack the chairs. Nobody has to. She’s been on her feet since five.']]
          : [['Man from the mill', 'Thirty years at the mill. Now I drink coffee and tell him he’s wrong. Same hours, less sawdust.']],
      second: [['Man from the mill', 'Lemonade. At a railroad party. In a lumber town. Come on. That’s a story somebody’s grandpa tells.']],
      ask: 'Man from the mill: You find out about the lemonade?',
      faith: [
        ['Man from the mill', 'Far as I can tell, nobody up there is keeping score. So I keep my own. Walk gets shoveled. Chairs get stacked.'],
      ],
      after: [
        [['Man from the mill', 'Page 26. Lemonade. Then I read page 27. Then I couldn’t stop. The museum keeps the whole 1922 book in its research room. I went back twice.']],
        [['Man from the mill', 'Don’t tell him I’m reading it. He’ll be unbearable.']],
      ],
    },
    teacher: {
      name: 'Retired teacher',
      folk: 'r3s_teacher',
      card: 'school',
      first: () =>
        phase() === 1
          ? [['Retired teacher', 'Tuesdays and Thursdays I tutor. He knows more about engines than I ever will. I know more about commas.']]
          : [['Retired teacher', 'Thirty-four years of fourth grade. I still wake up at six and grade nothing.']],
      second: [
        ['Retired teacher', 'My grandkids complain about their desks. I told them the first school here had seats made from logs. They don’t believe me.'],
        ['Retired teacher', 'I put it on the board. Somebody find me proof. A grandmother needs proof now.'],
      ],
      ask: 'Retired teacher: Did you find the first school?',
      right: [
        ['', 'You tell her: the first Antigo school, 1879. The 1922 History says the seats were basswood trees “split in twain.” No backs.'],
        ['Retired teacher', '“Split in twain.” Oh, that’s going on the fridge.'],
        ['Retired teacher', 'And it’s in the museum’s school room? Then they’re coming with me. Saturday. No phones in the school room. My rules.'],
      ],
      faith: [
        ['Retired teacher', 'It’s Advent. Four candles, one a week. You light one and you wait. The kids hate waiting. That’s rather the point.'],
      ],
      after: [
        [['Retired teacher', 'The grandkids sat on the floor at home to see what “no backs” feels like. Ten minutes. Pioneers.']],
        [['Retired teacher', 'He’s starting the welding certificate in January. Don’t let him tell you he isn’t smart. He isn’t a comma person. Different thing.']],
      ],
    },
    student: {
      name: 'Tech student',
      folk: 'r3s_student',
      card: 'engine440',
      first: () => [['Tech student', 'Machine shop at the tech college. I like things you can take apart and put back and they still go.']],
      second: [
        ['Tech student', 'That steam engine by the museum. The 440. Is that an Antigo train? Like, did it run here? I pinned a card.'],
        ['Tech student', 'I drive past it every day and I never stopped.'],
      ],
      ask: 'Tech student: The 440. Is it from here?',
      right: [
        ['', 'You tell him: Baldwin built it in December 1900, as Union Pacific No. 1660. It ran in Kansas and Nebraska. It came to Antigo on October 31, 2005.'],
        ['', 'It wears North Western colours it never wore at work. Its close cousin, No. 175, was the last steam through Antigo, in 1957.'],
        ['Tech student', 'So not from here. Adopted. That’s better, honestly.'],
        ['Tech student', 'A compound. It used its steam twice. Okay. I need a napkin.'],
      ],
      faith: [['Tech student', 'My mom prays for me. I fix her car. I figure that’s a trade.']],
      after: [
        [['Tech student', 'High-pressure cylinder, then low-pressure. I drew it. My instructor said, “Where’d you see that?” I said, in person.']],
        [['Tech student', 'I stopped at the museum. On purpose this time. It’s bigger when you stand next to it.']],
      ],
    },
    reader: {
      name: 'Reader',
      folk: 'r3s_reader',
      card: 'palace',
      first: () =>
        phase() === 3
          ? [['Reader', 'Five more pages. She lets me stay till the chairs are up. Then I’m a pumpkin.']]
          : [['Reader', 'Book three of nine. Don’t tell me anything. A good book is a room you can walk into.']],
      second: [
        ['Reader', 'My grandma saw her first picture show at the Palace, on a Christmas. She always said “the new Palace.” New when?'],
        ['Reader', 'I pinned it up. I’d look myself, but... chapter twelve.'],
      ],
      ask: 'Reader: The Palace. New when?',
      right: [
        ['', 'You tell her: there were pictures on Fifth since 1907, and the Palace you can walk into now opened on Christmas Day, 1913, with 700 seats.'],
        ['Reader', 'Christmas Day. On a CHRISTMAS. She wasn’t telling a story. She was telling me what happened.'],
        ['', 'She marks her page and closes the book. She looks out the window for a while.'],
      ],
      faith: [['Reader', 'I believe in chapter one. Everything’s still possible in chapter one.']],
      after: [
        [['Reader', 'I walked past the Palace last night on purpose. Seven hundred seats. I counted the windows instead.']],
        [['Reader', 'Book three of nine. Still. But I read it at the window now, so I see who comes in.']],
      ],
    },
    dad: {
      name: 'Dad on a laptop',
      folk: 'r3s_dad',
      card: 'volm',
      first: () => [['Dad on a laptop', 'Remote work, four kids, one Kove. This table is my office from eleven to two. Then pickup.']],
      second: [
        ['Dad on a laptop', 'My oldest asked how the bag company up on Edison started. “It was always there,” I said. Bad answer. I put it on the board.'],
        ['Dad on a laptop', 'Nothing was always there. Somebody built it.'],
      ],
      ask: 'Dad on a laptop: Find out how the bag company started?',
      right: [
        ['', 'You tell him: Volm started in 1954 as a family-run general store in Bryant. Potato farmers needed bags, so it stocked burlap ones.'],
        ['', 'Then it moved to Antigo, made its own bags, and now it builds machines that fill them.'],
        ['Dad on a laptop', 'A general store. Selling what the neighbours needed, then making it, then building the machine that makes it. In one family.'],
        ['', 'He folds a napkin into a square and shims the wobbly three-cornered table by the door. It stops wobbling.'],
        ['Dad on a laptop', 'That’s the whole plan, right there. Thanks.'],
      ],
      faith: [
        ['Dad on a laptop', 'We keep a Sabbath. Sundays the screens go in a drawer, everything else stays on. Tools are good. The discipline’s the hard part.'],
      ],
      after: [
        [['Dad on a laptop', 'Told my oldest. She asked what a general store was. We’re going to the museum. One thing at a time.']],
        [['Dad on a laptop', 'Two o’clock. Pickup. If I’m late, four people tell me.']],
      ],
    },
  };
  PEOPLE.mill.right = PEOPLE.farmer.right;

  // ---------- the corkboard: questions people pinned, and notices that point out the door ----------
  // STAND-IN (Christian rewrites): every card's words
  const CARDS = [
    {
      id: 'bet',
      title: 'BET: FIRST TRAIN, 1881',
      body: [
        'Two hands, one card. “Was there a BARREL OF LEMONADE at the first train or not?” “Tall tale.” “Loser buys.” “Done! Done!”',
      ],
      owner: ['farmer', 'mill'],
      note: 'lemonade',
      place: 'Historical Society Museum',
      hint: 'The museum keeps the 1922 History. The railroad room is upstairs.',
    },
    {
      id: 'engine440',
      title: 'IS THE 440 FROM HERE?',
      body: ['“The steam engine at the museum. Did it run in Antigo? Asking for real.” Neat block capitals, a doodle of a wheel.'],
      owner: ['student'],
      note: 'engine440',
      place: 'Historical Society Museum',
      hint: 'It stands outside the museum, under its own roof. Walk up and look at it.',
    },
    {
      id: 'school',
      title: 'THE FIRST SCHOOL, 1879',
      body: ['“What did the first schoolchildren sit on? My grandchildren need PROOF.” Cursive, the kind they don’t teach now.'],
      owner: ['teacher'],
      note: 'school1879',
      place: 'Historical Society Museum',
      hint: 'The museum has a school room upstairs, and the 1922 History in its research room.',
    },
    {
      id: 'palace',
      title: 'THE “NEW” PALACE: NEW WHEN?',
      body: ['“My grandma saw her first picture at the new Palace, on a Christmas. When was it new?” Purple ink, a bookmark doodle.'],
      owner: ['reader'],
      note: 'palace1913',
      place: 'McKenzie Palace Theatre',
      hint: 'The attendant at the Palace’s counter knows its story.',
    },
    {
      id: 'volm',
      title: 'HOW DID THE BAG CO. START?',
      body: ['“The bag company on Edison. Nothing was always there. How did it start? For my kids.” Typed, printed, trimmed square.'],
      owner: ['dad'],
      note: 'volm1954',
      place: 'Volm Companies',
      hint: 'Volm’s lobby tells its own story.',
    },
    {
      id: 'chili',
      title: 'CHILI COOK-OFF & PARADE',
      body: [
        'A flyer, a little sauce on one corner: the Chili Cook-Off on Fifth Avenue, the first week of December. One roaster per team, cooked right there. Sampling at dusk. Then the Christmas Parade.',
        'Somebody wrote under it: “Roughneck division or nothing.”',
      ],
      place: 'The Blessed Fig Tree',
    },
    {
      id: 'winter',
      title: 'SOMETHING TO DO IN WINTER?',
      body: ['A sheet of lined paper, eight hands, eight pens. At the top: “Something to do in winter that ISN’T A BAR. GO.”'],
      sheet: true,
    },
    {
      id: 'mitten',
      title: 'FOUND: ONE RED MITTEN',
      body: ['“Found on Superior St. Little. Red. Left hand. It’s in the basket by the register. —the plow guy”'],
      mitten: true,
    },
    {
      id: 'spud',
      title: 'SPUDFEST POSTER',
      body: [
        'A poster from August: SPUDFEST, downtown. A cartoon potato in sunglasses. The corners are curling and nobody has taken it down.',
        'Under it, smaller: the county fair, late July. The whole summer pinned under one thumbtack.',
      ],
      place: 'Langlade County Fairgrounds',
      placeLabel: 'Where’s the fair?', // Spudfest's own spot downtown is an open question (header)
    },
    {
      id: 'ice',
      title: () => (frozen() ? 'ICE: IN' : 'ICE: NOT YET'),
      body: () =>
        frozen()
          ? ['A card in marker: “Antigo Lake’s iced in. CHECK IT YOURSELF before you trust it.” Underlined twice.']
          : ['A card in marker: “NOT YET. Stay off Antigo Lake.” Underlined twice.'],
      place: 'Antigo Lake',
    },
  ];
  const cardOf = id => CARDS.find(c => c.id === id);
  const val = v => (typeof v === 'function' ? v() : v);
  const openCards = () => CARDS.filter(c => c.owner && !S.solved[c.id]);
  // the winter sheet: what others wrote (all real places in the game), then yours
  const WINTER_OTHERS = [
    'the library. warm. free. —R',
    'museum, it’s FREE and there’s a train',
    'Respawn!!! (golf sim)',
    'the Palace, two screens',
    'UMA, kids’ classes',
    'the Fig Tree, read in the window',
  ];
  const WINTER_CAN = [
    ['Antigo Public Library', 'the library, the old papers are scanned'],
    ['Historical Society Museum', 'the museum. Look at the 440 up close'],
    ['McKenzie Palace Theatre', 'the Palace, the 1913 one'],
    ['Respawn Gaming Lounge', 'Respawn, the retro lounge'],
    ['Unified Martial Arts', 'UMA, try a class'],
    ['The Blessed Fig Tree', 'the Fig Tree, upstairs reading room'],
    ['Antigo Depot', 'walk past the 1907 depot'],
    ['Antigo Lake', 'Antigo Lake, once the ice is in'],
    ['Volm Companies', 'Volm’s lobby, the bag story'],
    ['Langlade County Courthouse', 'the courthouse, 1905, just look at it'],
  ];

  // ---------- big menus, readable and tappable on a phone ----------
  function bigAsk(title, body, opts) {
    ask(title, opts);
    DLG.r3 = { title, body: body || [] };
  }
  function drawBig(D) {
    const P = D.r3,
      x = 6,
      w = SW - 12,
      rowH = typeof IS_TOUCH !== 'undefined' && IS_TOUCH ? 26 : 22, // a fingertip's height on a phone
      lineH = 11;
    ctx.font = FONT;
    const body = [];
    for (const s of P.body) for (const l of wrap(s, w - 20, FONT)) body.push(l);
    const showBody = body.slice(0, 9);
    // the title wraps (up to three lines) instead of being cut short
    const tLines = wrap(P.title, w - 20, BIG).slice(0, 3),
      tH = tLines.length * 13 + 10;
    const maxRows = Math.max(3, Math.floor((SH - 16 - tH - 2 - showBody.length * lineH - 10) / rowH));
    const n = D.opts.length,
      rows = Math.min(n, maxRows),
      top = Math.max(0, Math.min(n - rows, D.sel - Math.floor(rows / 2)));
    const h = tH + (showBody.length ? showBody.length * lineH + 6 : 0) + rows * rowH + 8,
      y = Math.max(4, Math.round((SH - h) / 2));
    win(x, y, w, h);
    // the title, wrapped to fit
    tLines.forEach((l, i) => txt(l, x + 10, y + 8 + i * 13, '#ffd860', 'left', BIG));
    let yy = y + tH;
    showBody.forEach((l, i) => txt(l, x + 10, yy + i * lineH, '#e8e4dc', 'left', FONT));
    if (showBody.length) yy += showBody.length * lineH + 6;
    P.hits = [];
    for (let i = 0; i < rows; i++) {
      const k = top + i,
        o = D.opts[k],
        ry = yy + i * rowH,
        sel = k === D.sel;
      R(x + 6, ry, w - 12, rowH - 3, sel ? 'rgba(255,216,96,.22)' : 'rgba(255,255,255,.06)');
      if (sel) {
        R(x + 6, ry, w - 12, 1, '#ffd860');
        R(x + 6, ry + rowH - 4, w - 12, 1, '#ffd860');
      }
      let s = o.t;
      ctx.font = BIG;
      while (ctx.measureText('▶ ' + s).width > w - 30 && s.length > 4) s = s.slice(0, -2);
      if (s !== o.t) s = s.slice(0, -1) + '…';
      txt((sel ? '▶ ' : '  ') + s, x + 12, ry + Math.round((rowH - 13) / 2), sel ? '#ffd860' : '#fff', 'left', BIG);
      P.hits.push([k, ry, ry + rowH - 3]);
    }
    if (top > 0) txt('▲', x + w - 16, yy - 9, '#9aa0c8', 'left', SMALL);
    if (top + rows < n) txt('▼', x + w - 16, yy + rows * rowH - 2, '#9aa0c8', 'left', SMALL);
  }
  extend('dlgDraw', function (next, ...a) {
    if (DLG && DLG.r3 && DLG.opts) {
      try {
        if (DLG.r3s) drawPanel(DLG.r3s);
        return drawBig(DLG);
      } catch (e) {}
    }
    try {
      if (DLG && DLG.r3s) drawPanel(DLG.r3s);
    } catch (e) {}
    return next.apply(this, a);
  });
  // tap (or click) a row to choose it. The game already reads any tap on the picture as A (touch.js); here a tap chooses
  // the row under the finger, and a tap that misses every row does nothing (so a stray tap never picks for you)
  (function taps() {
    const cv = typeof ctx !== 'undefined' && ctx.canvas;
    if (!cv) return;
    cv.addEventListener(
      'pointerdown',
      e => {
        const D = DLG;
        if (!D || !D.r3 || !D.opts || !D.r3.hits) return;
        const r = cv.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const ly = ((e.clientY - r.top) * SH) / r.height,
          lx = ((e.clientX - r.left) * SW) / r.width;
        const hit = lx >= 6 && lx <= SW - 6 && D.r3.hits.find(h => ly >= h[1] && ly <= h[2]);
        e.preventDefault();
        if (!hit) {
          delete pressed.a;
          return;
        }
        D.sel = hit[0];
        pressed.a = true;
      },
      { passive: false }
    );
  })();

  // ---------- the layout: Christian's room as he built it; only the people change ----------
  const baseLayout = HOOK.layout,
    baseLook = HOOK.look;
  Object.defineProperty(HOOK, 'line', {
    configurable: true,
    enumerable: true,
    get: () =>
      // STAND-IN (Christian rewrites)
      [
        'The Kove, morning rush. The espresso machine hissing, a line on the mat, ' +
          (snowy() ? 'boots stamping off snow.' : 'the door going all the time.'),
        'The Kove, the afternoon lull. Low talk, the cooler humming, sun on the olive chairs.',
        'The Kove, after four. The light going blue on Century Avenue, the shift-change crowd.',
        'The Kove, closing up. Chairs going up on the tables. One lamp still on in the window corner.',
      ][phase()],
  });
  HOOK.layout = function (F, c) {
    const r = baseLayout ? baseLayout.call(this, F, c) : undefined;
    if (F.W !== 15 || F.H !== 15 || c.fx0 !== 1 || c.fy0 !== 1) return r; // a different outline: keep Christian's as is
    const R = F.R;
    const barista = F.npcs.find(n => n.folk === 'server');
    // the stand-in regulars step aside for the draft's people (their tiles go back to floor; no furniture moves)
    for (const n of F.npcs) if (n !== barista && R[n.y] && R[n.y][n.x] === 'N') R[n.y][n.x] = '.';
    F.npcs = barista ? [barista] : [];
    for (const id in where) {
      const p = PEOPLE[id];
      const spots = where[id];
      // one NPC per spot and part of day, so each person stands where their routine puts them
      const seen = new Set();
      for (const k of [0, 1, 2, 3]) {
        const at = spots[k];
        if (!at || seen.has(at.join())) continue;
        seen.add(at.join());
        const ks = [0, 1, 2, 3].filter(q => spots[q] && spots[q].join() === at.join());
        F.npcs.push({
          x: at[0],
          y: at[1],
          folk: p.folk,
          name: p.name,
          r3s: id,
          when: () =>
            ks.includes(phase()) &&
            !(id === 'mill' && millRead() && phase() === 1) &&
            !(id === 'reader' && S.solved.palace && (phase() === 1 || phase() === 2)),
        });
      }
    }
    // the man from the mill, reading by the window in the lull once the bet is settled
    F.npcs.push({
      x: millAfter[0],
      y: millAfter[1],
      folk: PEOPLE.mill.folk,
      name: PEOPLE.mill.name,
      r3s: 'mill',
      when: () => millRead() && phase() === 1,
    });
    // the reader, at the front window in the lull and after four once she knows about her grandma's Palace
    F.npcs.push({
      x: 7,
      y: 12,
      folk: PEOPLE.reader.folk,
      name: PEOPLE.reader.name,
      r3s: 'reader',
      when: () => !!S.solved.palace && (phase() === 1 || phase() === 2),
    });
    for (const n of F.npcs) if (n.r3s) n.talk = () => talk(n.r3s);
    if (barista) barista.talk = baristaTalk;
    F.r3s = true;
    return r;
  };
  const millRead = () => !!S.solved.bet;
  HOOK.zone = (F, x, y) => (F.r3s && y > 3 ? 'CAFÉ · ' + PHASE[phase()] : null);

  // ---------- talking ----------
  function talk(id) {
    const p = PEOPLE[id];
    const k = S.talks[id] || 0;
    S.talks[id] = k + 1;
    S.save();
    const c = p.card && cardOf(p.card);
    if (c && S.solved[c.id] === 2 && !S.seenPencil[c.id]) {
      S.seenPencil[c.id] = 1;
      S.save();
      // STAND-IN (Christian rewrites)
      return say(
        [[p.name, 'Somebody pencilled an answer under my card. Neat hand. With where they read it, even. Was that you?']].concat(
          id === 'farmer' || id === 'mill' ? (giveRoll(), [['', 'Loser buys: a cinnamon roll for you. (Into your bag.)']]) : []
        )
      );
    }
    if (c && S.solved[c.id]) {
      const A = p.after.concat(p.faith ? [p.faith] : []);
      return say(A[k % A.length]);
    }
    if (k === 0) return say(p.first());
    if (k === 1) return say(p.second, c ? () => askAbout(id) : null);
    // the third time: what they hold to, in their own words; after that, the question (or their routine talk)
    if (k === 2 && p.faith) return say(p.faith, c ? () => askAbout(id) : null);
    if (c) return askAbout(id);
    return say(p.after[k % p.after.length]);
  }
  function askAbout(id) {
    const p = PEOPLE[id];
    const ids = Object.keys(S.notes).filter(k => NOTES[k]);
    const opts = ids.map(k => ({ t: NOTES[k].t, f: () => answer(id, k) }));
    // STAND-IN (Christian rewrites)
    opts.push({ t: ids.length ? 'Not yet' : 'I haven’t looked yet' });
    bigAsk(p.ask, ids.length ? ['Tell them what you read out in town:'] : [], opts);
  }
  function answer(id, k) {
    const p = PEOPLE[id],
      c = cardOf(p.card);
    // STAND-IN (Christian rewrites)
    if (k !== c.note) return say([[p.name, 'Huh. That’s a good one. It’s just not what I asked.']]);
    S.solved[c.id] = 1;
    S.seenPencil[c.id] = 1;
    if (S.tabPlace === c.place && !openCards().some(q => q.place === c.place)) S.tabPlace = null;
    S.save();
    if (c.id === 'bet') giveRoll();
    say(p.right);
  }
  function giveRoll() {
    try {
      if (typeof ITEMS !== 'undefined' && !ITEMS.kv_cinn)
        itemDef('kv_cinn', { name: 'Cinnamon roll', price: 425, kind: 'food', from: 'The Kove' });
      bagAdd('kv_cinn', 1);
    } catch (e) {}
  }
  function baristaTalk() {
    const ph = phase();
    // STAND-IN (Christian rewrites)
    const hello = [
      snowy() ? 'Morning! Stamp it off, the mat can take it. What can I get started?' : 'Morning! What can I get started?',
      'Hey. Quiet time. Sit anywhere, the sun’s on the armchairs.',
      'Hi hi. Shift-change crowd. What are we having?',
      'We’re closing up, but I’ll pour you a last one. Don’t mind the chairs.',
    ][ph];
    const opts = [
      { t: 'See the menu', f: () => menuOpen('The Kove', MENUS.kove, typeof LISTED_NOTE !== 'undefined' ? LISTED_NOTE : undefined) },
      { t: 'Who comes in?', f: whoWho },
      { t: 'The corkboard?', f: boardTalk },
    ];
    if (where.plow[ph]) opts.push({ t: 'Buy the plow guy’s coffee', f: buyPlow });
    if (KS && typeof KS.barista === 'function') opts.push({ t: 'Something else', f: () => KS.barista() });
    opts.push({ t: 'Just looking' });
    bigAsk('Barista: ' + hello, [], opts);
  }
  function whoWho() {
    // STAND-IN (Christian rewrites): the routines, so the player can find people
    say([
      ['Barista', 'Plow guy’s in at six, off the night shift, and back around four before the next one.'],
      ['Barista', 'The morning table’s the farmer, the teacher and the man from the mill. Six-thirty to ten. They argue. They tip.'],
      ['Barista', 'Lull, the teacher’s back to tutor her tech student, and the laptop dad takes the high-top till pickup.'],
      ['Barista', 'The reader is here from open to close. Same chair. I think she’s on book three.'],
      ['Barista', 'Last one out’s usually the man from the mill. He stacks the chairs. I never asked him to.'],
    ]);
  }
  function boardTalk() {
    const left = openCards().length;
    // STAND-IN (Christian rewrites)
    say(
      left
        ? [
            ['Barista', 'It’s the town’s, not ours. People pin a question, somebody answers it. Take a tab if you’re going that way.'],
            ['Barista', 'Answers go under the card in pencil. With where you read it. House rule. No “my cousin said.”'],
          ]
        : [
            ['Barista', 'You answered every question on the board. Usually that takes the whole winter.'],
            ['Barista', 'Except the backwards one. That one was up before I started. We just leave it.'],
          ]
    );
  }
  function buyPlow() {
    // STAND-IN (Christian rewrites). Actions over words: the farmer never mentions it; the barista lets it slip.
    if (!S.plowPaid) {
      S.plowPaid = 1;
      S.save();
      return say([
        ['Barista', 'Already paid. Every morning and every afternoon. Since last winter.'],
        ['Barista', '...The farmer. Don’t tell him I told you. He’d hate it.'],
      ]);
    }
    say([['Barista', 'Still paid. Still the farmer. Still a secret. You’re bad at secrets, I can tell.']]);
  }

  // ---------- the corkboard ----------
  function board() {
    S.boardSeen = true;
    S.save();
    const opts = CARDS.map(c => ({
      t: (c.owner ? (S.solved[c.id] ? '✓ ' : S.tabs[c.id] ? '• ' : '? ') : '  ') + val(c.title),
      f: () => readCard(c),
    }));
    if (KS && Array.isArray(KS.board))
      KS.board.forEach((s, i) => {
        // STAND-IN (Christian rewrites)
        if (typeof s === 'string') opts.push({ t: '  A NOTE' + (KS.board.length > 1 ? ' ' + (i + 1) : ''), f: () => say([['', s]]) });
      });
    opts.push({ t: '  A CARD, PINNED BACKWARDS', f: backCard });
    opts.push({ t: 'Done' });
    const open = openCards().length;
    // STAND-IN (Christian rewrites)
    bigAsk(
      'THE CORKBOARD',
      [open ? open + ' questions still open. ? asked · • tab taken · ✓ answered' : 'Every question answered. A little star on each card.'],
      opts
    );
  }
  function readCard(c) {
    const body = val(c.body).slice();
    if (c.owner && S.solved[c.id])
      // STAND-IN (Christian rewrites)
      body.push(S.solved[c.id] === 2 ? 'Under it, in your pencil: the answer, and where you read it.' : 'Under it, in pencil: “ANSWERED, thank you!” and a little star.');
    if (c.sheet) return winterSheet(c);
    if (c.mitten) return mittenCard(c);
    const opts = [];
    if (c.owner && !S.solved[c.id]) {
      if (!S.tabs[c.id]) opts.push({ t: 'Take a tab', f: () => takeTab(c) });
      else opts.push({ t: 'Where to look?', f: () => say([['', c.hint]]) });
      opts.push({ t: 'Pencil an answer', f: () => pencil(c) });
    } else if (c.place) opts.push({ t: c.placeLabel || 'Where is it?', f: () => placeTab(c) });
    opts.push({ t: 'Back', f: board });
    bigAsk(val(c.title), body, opts);
  }
  function takeTab(c) {
    S.tabs[c.id] = 1;
    S.tabPlace = c.place;
    S.save();
    // STAND-IN (Christian rewrites)
    say([
      ['', 'You tear off a tab. On it, in the same hand: ' + c.place + '.'],
      ['', '(Open the map, M, then PLACES: it’s picked for you.)'],
    ]);
  }
  function placeTab(c) {
    S.tabPlace = c.place;
    S.save();
    // STAND-IN (Christian rewrites)
    say([['', 'You note it: ' + c.place + '. (In PLACES on the map, it’s picked for you.)']]);
  }
  function pencil(c) {
    const here = c.owner.some(id => {
      const F = inKove();
      return F && F.npcs.some(n => n.r3s === id && !roomNpcGone(n));
    });
    // STAND-IN (Christian rewrites)
    if (here) return say([['', 'Whoever pinned this one is here right now. Tell them yourself.']]);
    const ids = Object.keys(S.notes).filter(k => NOTES[k]);
    if (!ids.length)
      return say([['', 'You have nothing to write yet. The answer is out there: ' + c.place + '.']]);
    bigAsk(
      'Pencil it under the card',
      ['From what you read yourself:'],
      ids
        .map(k => ({
          t: NOTES[k].t,
          f: () => {
            if (k !== c.note) return say([['', 'You hold the pencil over the card. That doesn’t answer it.']]);
            S.solved[c.id] = 2;
            if (S.tabPlace === c.place && !openCards().some(q => q.place === c.place)) S.tabPlace = null;
            S.save();
            say([['', 'You write it under the question, with where you read it (' + NOTES[k].where + '), and pin the card back up.']]);
          },
        }))
        .concat([{ t: 'Not yet' }])
    );
  }
  function winterSheet(c) {
    const lines = WINTER_OTHERS.concat(S.winter.map(s => s + ' (you)'));
    const can = WINTER_CAN.filter(([n]) => G && G.visited && G.visited[n] && !S.winter.includes(WINTER_CAN.find(q => q[0] === n)[1]));
    const opts = [];
    if (S.winter.length < 4)
      opts.push({
        t: 'Add a line',
        f: () => {
          // STAND-IN (Christian rewrites)
          if (!can.length)
            return say([['', 'You hold the pen. You’d want to have been somewhere first. Nothing you could vouch for yet.']]);
          bigAsk(
            'Add a line (only places you’ve been)',
            [],
            can.map(([n, s]) => ({
              t: n,
              f: () => {
                S.winter.push(s);
                S.save();
                say([['', 'You write: “' + s + '.” Your handwriting looks strange next to everybody else’s. Good strange.']]);
              },
            })).concat([{ t: 'Not now' }])
          );
        },
      });
    opts.push({ t: 'Back', f: board });
    bigAsk(val(c.title), val(c.body).concat(lines.map(s => '— ' + s)), opts);
  }
  function mittenCard(c) {
    bigAsk(val(c.title), val(c.body), [
      {
        t: 'Look in the basket',
        f: () =>
          // STAND-IN (Christian rewrites)
          say([
            ['', 'A wicker basket by the register: a scarf, one glove, a library card, and the little red mitten. Left hand.'],
            ['Barista', 'Somebody’ll come for it. They always come.'],
          ]),
      },
      { t: 'Back', f: board },
    ]);
  }
  // the door: the card pinned face to the cork
  function backCard() {
    S.door.seen = true;
    S.save();
    const L = doorLines('turn');
    // STAND-IN (Christian rewrites). Stage 1: nothing at all, which is the point.
    bigAsk(
      'A CARD, PINNED BACKWARDS',
      L || [
        'An index card pinned face to the cork. You turn it over.',
        'Blank. A pinhole near the top. No name, no date. The pin has rusted a little ring into it.',
      ],
      [
        { t: 'Rub a pencil over it', f: rubCard },
        { t: 'Ask about it', f: () => say([['Barista', 'That one? It was up before I started. Nobody knows whose it is. We just leave it.']]) },
        { t: 'Pin it back', f: board },
      ]
    );
  }
  function rubCard() {
    S.door.rubbed = true;
    S.save();
    const L = doorLines('rub');
    // STAND-IN (Christian rewrites)
    say(
      (L || [
        'You shade it lightly with a pencil, the way you’d rub a coin under paper.',
        'Dents come up: handwriting, pressed through from some other card that was written on top of this one. Lines, loops. Too faint to read.',
        'Not a word you can make out. Not yet.',
      ]).map(s => (typeof s === 'string' ? ['', s] : s))
    );
    if (DLG) DLG.r3s = { kind: 'card', rub: true };
  }
  function doorLines(step) {
    const hooks = S.door.hooks.slice();
    if (KS && typeof KS.backCard === 'function') hooks.push(KS.backCard);
    for (const h of hooks)
      try {
        const r = h(S, step);
        if (r && r.length) return r;
      } catch (e) {}
    return null;
  }

  // ---------- sitting a while: the Kove's day moves on (inside these walls only) ----------
  function sit() {
    const ph = phase();
    // STAND-IN (Christian rewrites)
    bigAsk('An olive armchair. Very sit-in-able.', [], [
      {
        t: 'Sit a while',
        f: () => {
          S.shift = (S.shift + 1) % 4;
          const nx = phase();
          say([
            [
              '',
              [
                'You sit. The window light goes from blue to gold. The bell over the door rings, and rings. When you look up, it’s morning: the rush.',
                'You sit until the rush thins out. The line on the mat is gone. The afternoon lull.',
                'You sit while the light slides down the wall. Shift change: after four.',
                'You sit until the chairs start going up. Closing time.',
              ][nx],
            ],
          ].concat(ph === 3 ? [['Barista', '(gently) You fell asleep in my chair. It happens. Coffee’s on.']] : []));
        },
      },
      { t: 'Not now' },
    ]);
  }

  // ---------- looking at things: the real tile (the base look reads a '#' for these; see the header) ----------
  HOOK.look = function (F, x, y, t, n) {
    if (!F.r3s) return baseLook ? baseLook.call(this, F, x, y, t, n) : false;
    if (n) return false; // people answer for themselves
    const real = typeof roomT === 'function' ? roomT(F, x, y) : t;
    switch (real) {
      case 'kv_board':
        board();
        return true;
      case 'kv_ctr':
      case 'kv_case': {
        const b = F.npcs.find(q => q.folk === 'server');
        if (b && Math.abs(b.x - x) <= 3) {
          baristaTalk();
          return true;
        }
        break;
      }
      case 'kv_arm':
        sit();
        return true;
      case 'kv_ledge':
        // STAND-IN (Christian rewrites)
        say([
          [
            '',
            'Century Avenue through the glass. ' +
              [
                snowy() ? 'A plow’s wing blade throwing a white wave onto the curb.' : 'Headlights, then a school bus.',
                'Gina’s side of the building is quiet till the lunch crowd. Then it isn’t.',
                'The streetlights come on one at a time down Century.',
                'Dark, except the pizza sign next door and your own face in the window.',
              ][phase()],
          ],
        ]);
        return true;
      case 'kv_tab':
      case 'kv_tri': {
        const ph = phase();
        // STAND-IN (Christian rewrites)
        const s =
          real === 'kv_tri'
            ? S.solved.volm
              ? 'The three-cornered table. A folded napkin under one foot. It doesn’t wobble anymore.'
              : 'The three-cornered table. It wobbles when you lean on it.'
            : ph === 3
              ? 'A walnut table, wiped down, a chair upside down on top.'
              : x >= 9 && y <= 8 && S.solved.engine440 && (ph === 1 || ph === 2)
                ? 'A napkin with a drawing on it: one small cylinder, one big one, arrows between. “STEAM TWICE.”'
                : x <= 6 && y <= 8 && ph === 0
                ? 'The morning table: three cups, a crossword half done in two different pens, and a napkin that says LEMONADE?? in block letters.'
                : 'A walnut table. Rings from somebody’s mug.';
        say([['', s]]);
        return true;
      }
    }
    return baseLook ? baseLook.call(this, F, x, y, real, n) : false;
  };

  // reset the Kove's own day when you leave (the town outside kept its clock)
  extend('roomLeave', function (next, Fm) {
    if (Fm && Fm.r3s) S.shift = 0;
    return next(Fm);
  });

  // ---------- drawing: the day in the room (no furniture moves) ----------
  extend('roomPaint', function (next, Fm, ...a) {
    if (Fm && Fm.r3s) Fm.dim = phase() === 3 ? 0.22 : 0;
    const r = next(Fm, ...a);
    if (Fm && Fm.r3s) {
      try {
        paintLife(Fm);
      } catch (e) {}
    }
    return r;
  });
  function paintLife(Fm) {
    const ph = phase();
    // steam over the morning table's cups, and the lamp's glow at closing
    if (ph <= 1)
      for (const [u, v] of ph === 0 ? [[5, 7], [6, 7]] : [[9, 7], [10, 7]]) {
        const X = QX + u * 24,
          Y = QY + v * 24;
        for (let i = 0; i < 3; i++) {
          const k = (frame / 6 + i * 7 + u * 3) % 18;
          ctx.fillStyle = 'rgba(255,255,255,' + (0.5 - k / 40) + ')';
          ctx.fillRect(X + 8 + i * 4 + Math.round(Math.sin((frame + i * 20) / 14) * 1.5), Y - 2 - k, 2, 2);
        }
      }
    if (ph === 3) {
      // dark outside the front windows at closing
      for (let u = 0; u < Fm.W; u++)
        if (roomT(Fm, u, Fm.H - 1) === 'O') {
          ctx.fillStyle = 'rgba(14,20,44,.55)';
          ctx.fillRect(QX + u * 24, QY + (Fm.H - 1) * 24, 24, 24);
        }
    }
    if (ph === 3) {
      const X = QX + 1 * 24 + 12,
        Y = QY + 8 * 24 - 4;
      const g = ctx.createRadialGradient(X, Y, 2, X, Y, 70);
      g.addColorStop(0, 'rgba(255,220,150,.32)');
      g.addColorStop(1, 'rgba(255,220,150,0)');
      ctx.fillStyle = g;
      ctx.fillRect(X - 70, Y - 70, 140, 140);
    }
  }
  extend('roomProp', function (next, Fm, t, x, y) {
    if (!Fm || !Fm.r3s) return next(Fm, t, x, y);
    // closing up: the chairs go up on their tables (drawn upside down where they stand)
    if (t === 'kv_ch' && phase() === 3) {
      const X = x * 24,
        Y = y * 24;
      qp('rgba(0,0,0,.18)', X + 2, Y + 19, 20, 4);
      qp('#4a2c18', X + 5, Y - 4, 2, 6);
      qp('#4a2c18', X + 17, Y - 4, 2, 6);
      qp('#9a9a98', X + 5, Y + 2, 14, 7);
      qp('#4a2c18', X + 5, Y + 9, 14, 3);
      return;
    }
    // the corkboard: the backwards card, plain cream with a rust ring, low on the board
    const r = next(Fm, t, x, y);
    if (t === 'kv_board' && y === 13) {
      const X = x * 24,
        Y = y * 24;
      qp(K, X + 13, Y + 1, 8, 7);
      qp('#e8dcc0', X + 14, Y + 2, 6, 5);
      qp('#8a5a32', X + 16, Y + 2, 2, 1);
    }
    return r;
  });
  function drawPanel(P) {
    if (P.kind !== 'card') return;
    // the rubbed card: grey pencil shading with pale dents you can't read
    const w = 200,
      h = 120,
      x = Math.round((SW - w) / 2),
      y = 10;
    win(x, y, w, h);
    F(K, x + 14, y + 10, w - 28, h - 20);
    F('#efe6cf', x + 15, y + 11, w - 30, h - 22);
    // graphite, laid on in slanted strokes
    F('rgba(96,96,108,.5)', x + 18, y + 14, w - 36, h - 28);
    for (let i = 0; i < 70; i++) {
      const q = hash(i * 13, 5),
        sx = x + 18 + ((i * 7) % (w - 40)),
        sy = y + 14 + (q % (h - 34));
      for (let j = 0; j < 6; j++) F('rgba(60,60,72,.35)', sx + j, sy + 6 - j, 2, 1);
    }
    // the dents: pale strokes where a pen pressed through from another card, too broken to read
    for (let r = 0; r < 4; r++)
      for (let i = 0; i < 9; i++) {
        const q = hash(r * 31 + i, 77);
        if (q % 5 === 0) continue;
        F('rgba(250,246,236,.9)', x + 26 + i * 16 + (q % 5), y + 30 + r * 18 + ((q >> 4) % 4), 5 + (q % 8), 1);
        if (q % 3 === 0) F('rgba(250,246,236,.9)', x + 28 + i * 16 + (q % 5), y + 27 + r * 18, 1, 4);
      }
    F('#8a5a32', x + w / 2 - 2, y + 14, 4, 4);
  }
})();

/* ART WAITING (one hyper-specific ChatGPT prompt; the brief's art parameters; attach unwritten/assets/townfolk sheet as the
reference for grid and scale):
"Pixel art character sprite sheet in the style of a 1994 Super Nintendo JRPG (Final Fantasy VI townsfolk), crisp
1-pixel dark outline #1a1410 on every shape, no anti-aliasing, no blur, no gradients, flat 3-tone shading, at most 16
colours per figure. Flat magenta background #ff00ff. A 4 x 4 grid of 32 x 48 pixel cells (128 x 192 pixels total), rows
facing down, left, right, up; columns stand, step left, stand, step right; feet on one baseline 2 px above each cell's
bottom; left and right rows exact mirrors. The figure: a county snowplow driver, about 45, stocky, adult height as in the
reference sheet, a hi-vis orange work jacket (#e8781a, shade #b85a10) with two yellow reflective bands (#e8d040), dark navy
insulated bib overalls (#2a3a5a), black knit beanie (#2a2a34), brown work boots (#3a2a20), a steel thermos (#8a8f98) in
the right hand, short brown hair (#5a3a24), warm skin (#d9a77c). No text, letters, numbers, logos, brand names,
reflective-tape lettering, watermarks or borders. One image." */
