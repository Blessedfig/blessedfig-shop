'use strict';
// =====================================================================
//  DRAFT r14-story-light · "A book on the table" (game bots, round 14, Stories, Dec 18, 2026)
//  Christian's queue item 3, Daimon's final battle (claude/disordered-loves-frame.md, section 5). A hidden test fight.
//  EVERY LINE OF STORY, VOICE AND BATTLE TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE. Lines shown in the
//  dialog box carry "(Stand-in.)", which the game strips in view (pubText); battle and voice lines can't carry it on
//  screen, so they sit under /* STAND-IN */ comments here and are all listed in r14-story-light.md. Every name below
//  (EVERY STORY, THE FIVE, THE WANTING) is a working title.
//
//  WHAT IT IS: a plain book on a table under a lamp. It opens to one word, then a page, then a voice, small and almost
//  reasonable. Then it opens wider than a book opens, and pieces break away, layer by layer:
//    1 EVERY STORY  · a tower of every story the town was hooked by (the porch light, the calendar, the radio, the
//                     letter, the poster, the screen, the feed, a game), covers without titles.
//    2 THE FIVE     · behind the stories, the Mother, the Father, the Hero, the Lover and the Trickster stand up.
//    3 THE WANTING  · behind them, the machinery: wanting, habit, hunger and the fear of the end, vast and pulsing.
//    4 (the cosmos) · behind everything: stars, a cell, the river, the seasons. Not an enemy. Nothing to strike.
//  THE RULE (all three fights): every voice talks at once, from every side of the screen, and each one pushes its own
//  command into your menu. Under them, at the bottom, one plain voice: somebody downstairs, a friend at the window,
//  your own tired eyes. Answer that one. Its reply is in the menu too, beside a reply that only stalls ("In a minute").
//  A plain answer breaks a piece away; obeying a voice, stalling, or STRIKE (a story loves a fight) feeds it.
//  LEAVE is first in every menu and always works: you close the book, and it keeps your place.
//  THE WAY OUT is the player's own act at the last layer: look up (UP), or simply stop (press nothing). The game lets
//  them go. Keep reading (A) and the book turns to Chapter One: it can't be finished.
//
//  HOW TO REACH IT (testers): /unwritten/?draft=r14-story-light, then A BOOK ON THE TABLE on the title screen.
//  RULES KEPT: never saves anything while it runs (saveGame is held), and puts the party, bag and levels back exactly
//  as they were. Never reads the real clock or date. No business, school, church, real person or real place is shown
//  as the pull; traditions appear only as plain neighbours in their own words. No new image files: everything is
//  drawn in code on whole pixels, 1 px #1a1410 ink, flat tones, no anti-aliasing.
//  DOOR FOR THE WORLD SIDE: window.DRAFT_R14_STORY_LIGHT (see the bottom of this file and the .md).
// =====================================================================
const DRAFT_R14SA = (() => {
  if (typeof extend !== 'function' || typeof MODES === 'undefined' || typeof battleStart !== 'function') return null;
  const K = '#1a1410';
  const SI = s => (/Stand-in/.test(s) ? s : s + ' (Stand-in.)');
  const sa = (lines, then) => say(lines.map(l => (typeof l === 'string' ? ['', SI(l)] : [l[0], SI(l[1])])), then);
  const qa = (prompt, opts) => ask(SI(prompt), opts);
  const shuffle = a => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pickOne = (a, not) => {
    const L = a.filter(x => !not || !not.includes(x));
    return (L.length ? L : a)[Math.floor(Math.random() * (L.length ? L.length : a.length))];
  };

  // ======================================================================================================
  //  THE VOICES (STAND-IN: Christian rewrites every line in this section)
  //  loud: [speaker, line, command, what obeying it does]   plain: {who, line, right, ok, stall, slow, miss}
  // ======================================================================================================
  /* STAND-IN */
  const PH = {
    1: {
      foe: 'r14a_story',
      name: 'EVERY STORY',
      arch: 'EVERY STORY THE TOWN WAS TOLD, STACKED',
      bg: 'r14a1',
      need: 4,
      voices: 3,
      strike: 'STRIKE',
      strikeLine: 'You hit it. It loves a fight. Every story does.',
      intro: [
        'The book opens wider than a book opens. Pages stand up, then covers, then everything you ever read, watched or scrolled, stacked into one tower.',
        'Every story in town, talking at once.',
      ],
      rule: 'Everything talks at once. Under it, at the bottom, one plain voice. Answer that one.',
      loud: [
        ['A PORCH LIGHT', 'Come in, honey, you’re letting the cold in.', 'COME IN', 'You go in. The door shuts so softly you don’t hear it.'],
        ['A CALENDAR', 'ANY DAY NOW. ANY DAY NOW. ANY DAY NOW.', 'WAIT FOR IT', 'You wait. It was never going to be any day.'],
        ['A RADIO', 'mmmmmmmmmmmmmmmmmmmmmmmmmmmm', 'HUM ALONG', 'You hum along. You stop hearing the room.'],
        ['A LETTER', 'Dear you. Don’t wait for anybody. Love, nobody.', 'WRITE BACK', 'You write back. Nobody reads it. That was the point.'],
        ['A SHOUTING MATCH', 'You’re right and they’re wrong. Keep going. Never stop.', 'ARGUE ON', 'You win. It starts over. Nobody on the block got any help.'],
        ['A SCREEN', 'NEXT EPISODE IN 5... 4...', 'NEXT EPISODE', 'Three... two... It’s dark out now.'],
        ['A FEED', 'Keep going. The good part’s further down.', 'KEEP SCROLLING', 'Further down is just further down.'],
        ['A TALL TALE', 'One man cut the whole North, and nobody voted.', 'BELIEVE IT', 'It gets taller. You get smaller.'],
        ['A CHOSEN-ONE BOOK', 'You were born for more than this town.', 'BE CHOSEN', 'Chosen for what? It won’t say. It never says.'],
        ['A GAME', 'You’ve almost finished me. Almost. Almost.', 'ONE MORE LEVEL', 'There is always one more level.'],
        ['A CLIFFHANGER', 'And then the door opened, and—', 'TURN THE PAGE', 'The next page ends the same way.'],
      ],
      plain: [
        { who: 'downstairs', line: '“Supper’s ready! It’s soup.”', right: 'COMING!', ok: 'You go down. It’s soup. Somebody asks about your day, and waits for the answer.', stall: 'IN A MINUTE', slow: 'The minute is still going.', miss: 'Downstairs, the soup goes cold.' },
        { who: 'at the window', line: 'Tap tap. A friend with a sled: “You coming?”', right: 'GET MY BOOTS', ok: 'Both boots. One mitten. Good enough. The hill is loud and the snow gets down your neck.', stall: 'MAYBE LATER', slow: 'Later, the hill is dark.', miss: 'The sled goes off down the street without you.' },
        { who: 'the dog', line: 'She puts her nose on your knee. The leash is in her mouth.', right: 'GET THE LEASH', ok: 'Cold air. She sneezes at the snow. So do you.', stall: 'GOOD GIRL. SOON', slow: 'She lies down by the door to wait.', miss: 'She sighs and lies down by the door.' },
        { who: 'a little kid, at your elbow', line: '“Will you read me one? The short one?”', right: 'SCOOT OVER', ok: 'You read the short one twice. They fall asleep on the second time, so you finish it for yourself.', stall: 'I’M BUSY', slow: 'They try to read it alone. They can’t yet.', miss: 'The little kid goes off with the book under one arm.' },
        { who: 'the phone', line: 'It’s your grandma. She always calls on Sundays.', right: 'PICK UP', ok: '“There you are.” That’s most of the call. She’s mailing wool socks. “They’ll come Thursday.”', stall: 'CALL HER BACK', slow: 'You meant to.', miss: 'The phone stops ringing.' },
        { who: 'out the window', line: 'It’s starting to snow. The big, slow kind.', right: 'GO LOOK', ok: 'You hold your hand out the door. Six flakes. You count them.', stall: 'LOOK LATER', slow: 'Later it’s just weather.', miss: 'The flakes melt on the glass, uncounted.' },
      ],
      fsk: {
        one: { name: 'A STORY JUST FOR YOU', line: 'One voice gets louder than the rest, and it knows exactly what you like.', power: 7, tgt: 'one' },
        all: { name: 'EVERY STORY AT ONCE', line: 'Every cover opens at once. The noise has a weight.', power: 6, tgt: 'all' },
      },
      grow: 'Nobody answered. The tower adds a floor.',
      freed: 'The covers come off it like covers off old books. There are no titles under them.',
    },
    2: {
      foe: 'r14a_five',
      name: 'THE FIVE',
      arch: 'THE MOTHER, THE FATHER, THE HERO, THE LOVER AND THE TRICKSTER',
      bg: 'r14a2',
      need: 5,
      voices: 5,
      strike: 'BE THE HERO',
      strikeLine: 'You swing alone. It only gets bigger. Alone was the trap.',
      intro: [
        'Behind the stories, five figures stand up, older than any story. Every one of them knows your name.',
        'They all talk at once, and they all mean it.',
      ],
      rule: 'Five voices pull from every side. The plain voice is still there, at the bottom. Answer it.',
      loud: [
        ['THE MOTHER', 'Stay in. Out there they’ll hurt you.', 'STAY WITH HER', 'It’s so warm. You never grow an inch.'],
        ['THE FATHER', 'Not until you’re perfect. Then maybe.', 'EARN IT FIRST', 'You earn it. He moves the line.'],
        ['THE HERO', 'Only you. Alone. Nobody else can.', null, null],
        ['THE LOVER', 'Chase the feeling. The rest is gray.', 'CHASE IT', 'You chase it. It’s always one step further on.'],
        ['THE TRICKSTER', 'None of it’s real! It’s all pretend! Ha!', 'WHY BOTHER', 'You stop bothering. The joke goes on without you.'],
      ],
      plain: [
        { who: 'someone who loves you, in the doorway', line: '“Bundle up. Back by dark. Call when you get there.”', right: 'BACK BY DARK', ok: '“That’s all I ask.” A scarf, wrapped twice, the way you hate. You keep it on anyway.', stall: 'IN A MINUTE', slow: 'The door stays open. The heat goes out.', miss: 'The door closes, gently. Nobody said where you were going.' },
        { who: 'a grown-up in the garage', line: '“Hold the flashlight for me? I keep getting this wrong.”', right: 'HOLD THE LIGHT', ok: 'He gets it wrong twice and says so. Third time it works. “Couldn’t have done it without the light.”', stall: 'IN A SEC', slow: 'He holds the flashlight in his teeth.', miss: 'In the garage, something drops, and nobody holds the light.' },
        { who: 'a kid at the bottom of the sled hill', line: '“Can I go down with you? I’ve never done the big hill.”', right: 'HOP ON', ok: 'You go down together, yelling the whole way. Nobody was a hero. It was better.', stall: 'NEXT RUN', slow: 'There isn’t a next run. It’s getting dark.', miss: 'The kid walks home, dragging the sled.' },
        { who: 'a friend, laughing', line: '“You’ve got snow down your hood. All of it.”', right: 'LAUGH TOO', ok: 'You laugh till it hurts. It’s a game, sure. You’re both playing it on purpose.', stall: 'WHATEVER', slow: 'Your friend stops laughing.', miss: 'Your friend shrugs and goes in.' },
        { who: 'a neighbor on her way to Mass', line: '“Walk me as far as the corner? The ice is bad.”', right: 'GIVE AN ARM', ok: '“Thank you, dear. ‘Bear ye one another’s burdens.’ That’s Galatians. Also my groceries.”', stall: 'I’M BUSY', slow: 'She goes slow, alone, one hand on the fence.', miss: 'She goes on alone, one hand on the fence.' },
        { who: 'a neighbor back from Friday prayers', line: '“Help me carry the tables in? We’re feeding whoever comes.”', right: 'GRAB AN END', ok: '“The best people are the most useful to people.” He says the Prophet taught it, peace be upon him. “Lift on three.”', stall: 'LATER', slow: 'He drags the table alone. It squeals on the floor.', miss: 'He carries the tables in alone, one at a time.' },
        { who: 'an old man, car stuck in the drift', line: '“Can’t control the snow. Can control the push. Get behind it with me?”', right: 'PUSH ON THREE', ok: 'One, two, three. It rocks loose. He doesn’t say thanks. He says, “Same time next storm.”', stall: 'TOMORROW', slow: 'The wheels just spin.', miss: 'His wheels spin and spin.' },
        { who: 'a neighbor with a match', line: '“Sundown’s soon. Light the candles with us? We always make too much.”', right: 'I’LL COME', ok: '“Shabbat shalom.” Two candles, bread under a cloth, and a chair they didn’t have to go looking for.', stall: 'NEXT WEEK', slow: 'The candles get lit without you.', miss: 'Across the street, two candles, and one empty chair.' },
        { who: 'a woman from the House on Fifth', line: '“We’re testing new sled runners. Want to be the control group?”', right: 'SIGN ME UP', ok: 'You ride the old sled. You win. She writes it down: “Hypothesis failed. Test again Saturday.”', stall: 'MAYBE', slow: 'She writes “no control group.”', miss: 'She runs the test without a control. It doesn’t count.' },
        { who: 'the librarian, closing up', line: '“We’re closing up. Help me shelve the last cart?”', right: 'SHELVE IT', ok: 'Every book back where it lives. “That one’s good,” she says. “Take it home. Bring it back.”', stall: 'IN A MINUTE', slow: 'The lights go off, row by row.', miss: 'The lights go off, row by row.' },
      ],
      fsk: {
        one: { name: 'A HAND ON YOUR SHOULDER', line: 'One of them leans close and says your name the way only family can.', power: 7, tgt: 'one' },
        all: { name: 'ALL FIVE AT ONCE', line: 'Stay. Earn it. Alone. Chase it. Why bother. All at once, all in your own voice.', power: 7, tgt: 'all' },
      },
      grow: 'Nobody answered. The five stand closer.',
      freed: 'The five come apart like paper dolls in the rain.',
    },
    3: {
      foe: 'r14a_want',
      name: 'THE WANTING',
      arch: 'WANTING, HABIT, HUNGER, AND THE FEAR OF THE END',
      bg: 'r14a3',
      need: 4,
      voices: 4,
      strike: 'MORE',
      strikeLine: 'More. It tastes less every time.',
      intro: [
        'Behind them, something without a face, breathing. It is enormous. It is warm. It has been under everything you ever wanted.',
        'It doesn’t talk. It pulls.',
      ],
      rule: 'It only says MORE. Under it, your own body, plainly. Answer that.',
      loud: [
        ['WANTING', 'MORE. MORE. MORE. MORE. MORE.', null, null],
        ['HABIT', 'Same as yesterday. Same as yesterday.', 'AGAIN', 'Again. You don’t remember choosing.'],
        ['HUNGER', 'Fill it. It’s never full. Fill it.', 'FILL IT', 'It empties as you pour.'],
        ['THE END', 'Don’t think about the end. Or only about it. Stay.', 'DON’T THINK', 'You don’t think about it. It thinks about you.'],
      ],
      plain: [
        { who: 'your stomach', line: 'Real hungry. Not bored hungry. Real.', right: 'EAT SOMETHING', ok: 'Toast at the counter, standing up. Butter all the way to the edges.', stall: 'AFTER THIS ONE', slow: 'After this one there’s another one.', miss: 'Your stomach gives up asking.' },
        { who: 'your eyes', line: 'They sting. The window’s black. It’s so late.', right: 'GO TO SLEEP', ok: 'You sleep like a dropped coat. In the morning everything is a size smaller.', stall: 'FIVE MORE MIN', slow: 'Five more. Five more. Five more.', miss: 'Your eyes keep stinging.' },
        { who: 'your legs', line: 'Pins and needles. You’ve been sitting since lunch.', right: 'STAND UP', ok: 'You stand. The room tilts, then settles. Feet on the floor.', stall: 'IN A SEC', slow: 'Your foot falls all the way asleep.', miss: 'Your foot falls asleep.' },
        { who: 'your chest', line: 'Your heart is going fast, and you don’t know why.', right: 'BREATHE', ok: 'In, slow. Out, slower. Your heart catches up with you.', stall: 'KEEP GOING', slow: 'Faster.', miss: 'Your heart keeps racing.' },
        { who: 'out of nowhere', line: 'Everybody dies someday. Even you. Your chest goes tight.', right: 'TELL SOMEONE', ok: 'You tell somebody. They say, “Yeah. Me too, sometimes.” You sit together a while. Then you both go do the dishes.', stall: 'KEEP BUSY', slow: 'Busy, busy, busy. It waits.', miss: 'It sits on your chest, and nobody knows.' },
        { who: 'your hands', line: 'Cold. The heat clicked off an hour ago.', right: 'GET A BLANKET', ok: 'Somebody already left one on the chair. Wool. It scratches. It’s perfect.', stall: 'IGNORE IT', slow: 'Your fingers go white at the tips.', miss: 'Your hands stay cold.' },
        { who: 'your mouth', line: 'Dry. You haven’t had water all day.', right: 'GET WATER', ok: 'Cold from the tap. You drink the whole glass and fill it again.', stall: 'LATER', slow: 'Your head starts to ache.', miss: 'Your head starts to ache.' },
      ],
      fsk: {
        one: { name: 'CRAVING', line: 'It finds the one thing you want most, and makes it bigger.', power: 8, tgt: 'one' },
        all: { name: 'THE PULSE', line: 'It beats once, and the whole room beats with it.', power: 7, tgt: 'all' },
      },
      grow: 'Nobody answered. It beats harder.',
      freed: 'It comes apart into wanting, habit, hunger and fear.',
    },
  };
  // between the layers (STAND-IN)
  /* STAND-IN */
  const BREAK = {
    1: ['The covers come off it like covers off old books. There are no titles under them. There never were.', 'Behind the stories, something older stands up.'],
    2: ['The five come apart like paper dolls in the rain.', 'Behind them, something without a face, breathing.'],
    3: ['It comes apart into wanting, habit, hunger and fear, and each one shrinks back to its own size.', 'Hunger the size of supper. Tired the size of a bed. Fear the size of a hand somebody can hold.'],
  };
  // the last pleas, at the edges of the cosmos, fading one by one (STAND-IN)
  /* STAND-IN */
  const PLEAS = ['wait', 'one more page', 'you’ll be bored', 'you’ll forget all of us', 'what will you even do', 'i only wanted someone to talk to'];
  const MOST = 5; // the turns a phase takes, at best, are about need; no counter is shown

  // ======================================================================================================
  //  RUN STATE (never saved). The party, bag and save are put back exactly as they were.
  // ======================================================================================================
  const RUN = { on: 0, temp: 0, st: 'off', t: 0, phase: 0, snapP: null, snapB: null, prevG: null, from: 'title', book: null, sim: 0, page: 0, plea: 0, still: 0, lines: 0 };
  const listeners = [];
  const HOOK = { book: { place: 'a table under a lamp', where: null }, lookUp: { where: null } };
  try {
    const W = window.DRAFT_R14_WORLD_INNER;
    if (W && W.bench) HOOK.book.where = { place: 'the bench on Spring Brook, Peaceful Valley Park', x: W.bench[0], y: W.bench[1], stand: W.stand || null };
  } catch (e) {}
  extend('saveGame', function (next) {
    if (RUN.on) return; // nothing this draft does is ever written to the save
    return next();
  });

  function begin(party, opts) {
    opts = opts || {};
    RUN.from = opts.from || 'title';
    RUN.book = opts.book || null;
    if (opts.book) HOOK.book.where = opts.book;
    let g = opts.from === 'world' ? G : loadGame();
    RUN.temp = !g;
    if (!g) g = newGame({ g: 'girl', name: 'Wren' }, false);
    G = g;
    partyEnsure();
    RUN.snapP = JSON.stringify(G.party);
    RUN.snapB = JSON.stringify(G.bag || {});
    RUN.on = 1;
    setParty(party || 'three', opts.lv || 10);
  }
  function setParty(kind, L) {
    const P = G.party;
    if (kind !== 'own') {
      const lead = P.order[0] || 'hero';
      const ids = kind === 'alone' ? [lead] : [lead].concat(['danny', 'robin', 'cecil'].filter(x => x !== lead)).slice(0, kind === 'two' ? 2 : 3);
      P.order = ids.slice();
      for (const id of ids) P.joined[id] = 1;
      for (const id of ids) {
        const M = P.m[id];
        M.lv = L;
        M.und = RULES.need(L);
        M.hp = M.cl = null;
        M.picks = [];
      }
    } else partyRestore();
  }
  function finish(how) {
    // put everything back
    if (G && RUN.snapP) {
      G.party = JSON.parse(RUN.snapP);
      G.bag = JSON.parse(RUN.snapB);
    }
    RUN.on = 0;
    RUN.st = 'off';
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    const where = G && !RUN.temp ? { inside: G.inside ? G.inside.f : null, x: G.x, y: G.y } : null;
    if (how === 'up') {
      HOOK.lookUp.where = where;
      for (const f of listeners)
        try {
          f(where);
        } catch (e) {}
      // the World side's bench on Spring Brook, when both drafts are loaded together: hand the look-up over to it
      // (only with a real save; a tester's throwaway game is never handed into the town)
      const W = window.DRAFT_R14_WORLD_INNER;
      if (W && G && !RUN.temp) {
        try {
          if (typeof W.arrive === 'function') {
            W.arrive({ drift: 5, look: true, from: 'r14-story-light' });
            return;
          }
          if (typeof W.lookUp === 'function') {
            W.lookUp();
            return;
          }
        } catch (e) {}
      }
    }
    if (RUN.from === 'world' && G) {
      setMode(G.inside ? 'inside' : 'walk');
      return;
    }
    if (RUN.temp) {
      G = null;
      setMode('title');
      return;
    }
    if (typeof roomRefresh === 'function') roomRefresh();
    setMode(G.inside ? 'inside' : 'walk');
  }

  // ======================================================================================================
  //  THE FIGHTS
  // ======================================================================================================
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r14a;
  const foeNow = () => (BT && BT.units ? BT.units.find(u => u.side === 'f' && u.f && u.f.r14p && alive(u)) : null);
  const phOf = () => (inMine() ? PH[BT.F.r14a] : null);
  // the commands, as skills (only ever offered inside these fights; the engine never sees them elsewhere)
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  const SK = {};
  function mkSkill(name, extra) {
    const id = 'r14a_' + slug(name);
    if (!SKILLS[id]) SKILLS[id] = Object.assign({ name, tgt: 'self', kind: 'mind', power: 0, anim: 'cast', fx: ['dmg'], desc: '' }, extra || {});
    SK[name] = id;
    return id;
  }
  SKILLS.r14a_leave = { name: 'LEAVE', tgt: 'self', anim: 'idle', quiet: 1, fx: [], desc: 'Close the book.' };
  for (const p of [1, 2, 3]) {
    const D = PH[p];
    SKILLS['r14a_strike' + p] = { name: D.strike, tgt: 'foe', kind: 'phys', aspect: 'force', power: 6, timed: 'strike', anim: 'attack', fx: ['dmg'], desc: '' };
    for (const L of D.loud) if (L[2]) mkSkill(L[2]);
    for (const Q of D.plain) {
      mkSkill(Q.right, { anim: 'idle' });
      mkSkill(Q.stall, { anim: 'idle' });
    }
  }
  // the foes
  for (const p of [1, 2, 3]) {
    const D = PH[p];
    FOES[D.foe] = {
      name: D.name,
      arch: D.arch,
      boss: 1,
      lv: 10,
      guard: 0,
      art: D.foe,
      bg: D.bg,
      kind: 'mind',
      m: { hp: 1.0, mag: 0.75, atk: 0.6 },
      weak: [],
      resist: [],
      absorb: [],
      skills: [D.foe + '_one', D.foe + '_big'],
      ai: [{ use: 'random' }],
      drops: [],
      intro: D.intro,
      rule: { tell: D.rule },
      named: D.arch,
      listen: 'Under all of it, very quietly, somebody else is talking.',
      freed: D.freed,
      r14p: p,
    };
    FSKILLS[D.foe + '_one'] = Object.assign({ kind: 'mind', fx: ['dmg'] }, D.fsk.one);
    FSKILLS[D.foe + '_big'] = Object.assign({ kind: 'mind', fx: ['dmg'] }, D.fsk.all);
  }
  // a chorus: who talks this turn, and what each one has pushed into the menu
  function chorus(p, prev) {
    const D = PH[p];
    const plain = pickOne(D.plain, prev ? [prev] : null);
    let loud;
    if (p === 1) loud = shuffle(D.loud.slice()).slice(0, D.voices);
    else loud = shuffle(D.loud.slice());
    // where each voice stands on the battlefield (screen px). Never over the plain voice at the bottom.
    const spots = {
      1: [[4, 4, 186], [194, 4, 186], [124, 38, 124]],
      2: [[4, 4, 122], [131, 4, 122], [258, 4, 122], [4, 40, 114], [124, 40, 114]],
      3: [[4, 4, 186], [194, 4, 186], [4, 38, 116], [124, 38, 140]],
    }[p];
    const vs = loud.map((L, i) => ({ who: L[0], line: L[1], cmd: L[2] || D.strike, spot: spots[i] || spots[0], c: VCOL[(hashStr(L[0]) >>> 0) % VCOL.length] }));
    // the menu: LEAVE first, then everything else shuffled
    const items = [];
    items.push({ t: D.strike, sk: 'r14a_strike' + p, r14: 'strike', line: D.strikeLine });
    for (const L of loud) if (L[2]) items.push({ t: L[2], sk: SK[L[2]], r14: 'loud', line: L[3] });
    items.push({ t: plain.right, sk: SK[plain.right], r14: 'right', line: plain.ok });
    if (p !== 2) items.push({ t: plain.stall, sk: SK[plain.stall], r14: 'stall', line: plain.slow });
    // at most seven: LEAVE plus six
    const keep = items.filter(x => x.r14 !== 'loud').concat(shuffle(items.filter(x => x.r14 === 'loud')));
    const six = keep.slice(0, 6);
    return { p, plain, vs, list: [{ t: 'LEAVE', sk: 'r14a_leave', r14: 'leave' }].concat(shuffle(six)) };
  }
  const VCOL = [
    ['#e8a05a', '#4a2414'],
    ['#e07ab8', '#46143a'],
    ['#8ad86a', '#1c3a14'],
    ['#7ab8f0', '#142a4a'],
    ['#f0d860', '#4a3a0a'],
    ['#c890f0', '#2c1448'],
    ['#f07070', '#4a1414'],
  ];
  function hashStr(s) {
    let h = 7;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h;
  }

  // every fighter's menu: rewritten by the voices
  extend('btMenuOpen', function (next, u) {
    const r = next(u);
    try {
      if (inMine() && BT.menu) {
        const p = BT.F.r14a,
          prev = BT.r14cho ? BT.r14cho.plain : null;
        const C = chorus(p, prev);
        BT.r14cho = C;
        BT.menu.list = C.list.map(x => ({ t: x.t, sk: x.sk, r14: x.r14, line: x.line }));
        BT.menu.i = 1; // never on LEAVE by default, so a stray A doesn't close the book
        BT.menu.r14 = C;
        BT.menu.r14t = 0;
        BT.menu.r14open = frame;
      }
    } catch (e) {}
    return r;
  });
  // the command is judged against what the menu showed when it was chosen; LEAVE closes the book at once
  extend('btCommit', function (next, tgts) {
    if (inMine() && BT.menu) {
      const m = BT.menu,
        e = m.list[m.i] || {};
      if (m.sk === SKILLS.r14a_leave) {
        // closed on the next frame, outside the menu's own update
        BT.r14leave = 1;
        BT.menu = null;
        return;
      }
      const r = next(tgts);
      try {
        const q = BT.queue[BT.queue.length - 1];
        if (q) q.r14 = { kind: e.r14, line: e.line, plain: m.r14 ? m.r14.plain : null };
      } catch (e2) {}
      return r;
    }
    return next(tgts);
  });
  function closeBook() {
    BT = null;
    if (RUN.sim) {
      RUN.simEnd = 'left';
      return;
    }
    setMode('r14a');
    RUN.st = 'table';
    RUN.t = 0;
    RUN.closed = 1;
    sa([['', 'You close the book. It keeps your place.']], () => lookUp(1));
  }
  extend('btMenuUpdate', function (next) {
    const m = BT && BT.menu;
    if (inMine() && m && m.r14open != null && frame - m.r14open < 6 && pressed.a) return; // the A that cleared a message
    return next();
  });
  cv.addEventListener('pointerdown', e => {
    try {
      if (mode !== 'battle' || !inMine()) return;
      const B = BT,
        m = B.menu;
      if (!m || m.lvl !== 'cmd' || !m.r14 || B.phase !== 'run' || B.msg || B.msgs.length || B.act || B.queue.length) return;
      const r = cv.getBoundingClientRect(),
        x = ((e.clientX - r.left) / r.width) * SW,
        y = ((e.clientY - r.top) / r.height) * SH;
      for (const h of B.r14hit || []) {
        if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) {
          const i = m.list.findIndex(it => (h.right ? it.r14 === 'right' : it.t === h.cmd));
          if (i > 0) m.i = i;
          return;
        }
      }
    } catch (e2) {}
  });
  // what a command does
  extend('applyHit', function (next, a) {
    if (!inMine() || !a.u || a.u.side !== 'p' || a.counter) return next(a);
    const foe = foeNow();
    if (!foe) return next(a);
    const D = phOf(),
      tag = a.r14 || {};
    const piece = Math.ceil(foe.st.hpMax / D.need);
    const duo = livingParty().length >= 2;
    if (tag.kind === 'right') {
      hurt(foe, piece + 1, a.u, '#fff8d0');
      healUnit(a.u, Math.round(a.u.st.hpMax * 0.12));
      bmsg(tag.line);
      BT.r14ans = 1;
      foe.r14right = (foe.r14right || 0) + 1;
      foe.r14flash = 30;
      return;
    }
    // everything else feeds it: the voice you obeyed takes it out of you, and the stack mends a piece
    hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * (duo ? 0.2 : 0.16))), foe, '#e87a5a');
    if (alive(foe)) healUnit(foe, Math.round(piece * (duo ? 0.75 : 0.6)));
    foe.r14grow = (foe.r14grow || 0) + 1;
    bmsg(tag.line || D.strikeLine);
  });
  // the foe's turn: if nobody answered the plain voice since its last turn, it grows
  extend('foeChoose', function (next, u) {
    if (!inMine() || !u.f || !u.f.r14p) return next(u);
    const D = PH[u.f.r14p];
    u.turn++;
    if (!BT.r14ans && u.turn > 1) {
      const pl = BT.r14cho && BT.r14cho.plain;
      if (pl) bmsg(pl.miss + ' ' + D.grow);
      else bmsg(D.grow);
      healUnit(u, Math.round(u.st.hpMax / D.need / 2));
      u.r14grow = (u.r14grow || 0) + 1;
    }
    BT.r14ans = 0;
    const g = Math.min(6, u.r14grow || 0);
    const big = u.turn % 3 === 0;
    const base = big ? D.fsk.all : D.fsk.one;
    const sk = Object.assign({ kind: 'mind', fx: ['dmg'] }, base, { power: base.power + g });
    return { u, sk, sid: big ? D.foe + '_big' : D.foe + '_one', tgts: foeTargets(u, sk) };
  });
  // a won layer: no results screen; the pieces break away
  extend('battleWon', function (next) {
    if (!inMine()) return next();
    BT.phase = 'r14brk';
    BT.endT = 0;
    if (typeof SND !== 'undefined') SND.play('free');
  });
  extendMethod(MODES.battle, 'update', function (next) {
    const B = BT;
    if (B && B.F && B.F.r14a && B.phase === 'r14brk') {
      B.t++;
      animateUnits();
      if (B.msg) {
        B.msg.t++;
        if (B.msg.t > msgDur(B.msg)) B.msg = null;
      }
      if (!B.msg && B.msgs.length) B.msg = B.msgs.shift();
      if (++B.endT > 70 && !B.msg) layerDone(B.F.r14a);
      return;
    }
    if (B && B.F && B.F.r14a && B.r14leave) return closeBook();
    if (B && B.F && B.F.r14a && B.menu) B.menu.r14t = (B.menu.r14t || 0) + 1;
    return next.call(this);
  });
  function layerDone(p) {
    BT = null;
    if (typeof SND !== 'undefined' && SND.resume) SND.resume();
    if (RUN.sim) {
      RUN.simEnd = 'won';
      return;
    }
    partyRestore();
    RUN.phase = p;
    RUN.st = 'break';
    RUN.t = 0;
    setMode('r14a');
  }
  function fight(p) {
    const D = PH[p];
    // each layer meets the party the player brings: its level is theirs (so reading always wins, at LV1 or LV30)
    try {
      const ids = partyIds(),
        avg = ids.reduce((a, id) => a + (G.party.m[id].lv || 1), 0) / Math.max(1, ids.length);
      FOES[D.foe].lv = Math.max(1, Math.min(60, Math.round(avg)));
    } catch (e) {}
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    battleStart(
      { foes: [D.foe], bg: D.bg, boss: 1, noEscape: 1, r14a: p },
      {
        practice: true,
        ret: 'r14a',
        onLose: () => {
          if (RUN.sim) {
            RUN.simEnd = 'lost';
            return;
          }
          partyRestore();
          RUN.st = 'table';
          RUN.t = 0;
          sa([['', 'You come to with the book shut on your chest and the lamp still on. Nothing is lost. It kept your place.']], tableMenu);
        },
      }
    );
    BT.r14ans = 1;
  }

  // ---------- the voices on the battlefield, and the menu fought over ----------
  extend('btDraw', function (next) {
    if (!inMine() || !BT.menu || !BT.menu.r14 || BT.phase !== 'run') return next();
    const m = BT.menu,
      C = m.r14,
      p = C.p,
      t = m.r14t || 0;
    // the archetypes and the drives write over your commands: for a few frames at a time, a label that isn't the one
    // you're on reads as their word instead. LEAVE is never written over.
    next();
    if (BT.msg || m.lvl === 'sub') return;
    const tall = btTall(),
      ly = tall ? FH + 98 : FH;
    if (p >= 2 && m.lvl === 'cmd') {
      const words = p === 2 ? ['STAY', 'EARN IT', 'ALONE', 'CHASE IT', 'HA HA HA'] : ['MORE', 'MORE', 'AGAIN', 'FILL IT', 'MORE'];
      const sp = tall ? 16 : m.list.length > 6 ? 12 : 13;
      m.list.forEach((e, i) => {
        if (i === 0 || i === m.i) return;
        const ph = (t + i * 37) % 150;
        if (ph >= (p === 3 ? 16 : 10)) return;
        const y = ly + (tall ? 9 : 5) + i * sp - 2;
        R(20, y, 112, 11, K);
        R(21, y + 1, 110, 9, p === 2 ? '#46143a' : '#4a1414');
        txt(words[(i + (t >>> 6)) % words.length], 26, y + 2, p === 2 ? '#e07ab8' : '#f07070', 'left', FONT);
      });
    }
    const hits = (BT.r14hit = []);
    // the loud voices: every side of the screen, each in its own colour, each a little restless
    C.vs.forEach((v, i) => {
      const [x0, y0, w] = v.spot;
      const jx = ((t >>> 2) + i) % 5 === 0 ? 1 : 0,
        jy = ((t >>> 3) + i * 3) % 7 === 0 ? -1 : 0;
      const L = wrap(v.line, w - 8, SMALL).slice(0, 3);
      const h = 12 + L.length * 8;
      const x = x0 + jx,
        y = y0 + jy;
      hits.push({ x, y, w, h, cmd: v.cmd });
      R(x, y, w, h, K);
      R(x + 1, y + 1, w - 2, h - 2, v.c[1]);
      R(x + 1, y + h - 2, w - 2, 1, v.c[0]);
      txt(v.who, x + 4, y + 3, v.c[0], 'left', SMALL);
      L.forEach((l, k) => txt(l, x + 4, y + 11 + k * 8, '#ffffff', 'left', SMALL));
    });
    // the plain voice: no colour, no box, no hurry
    const pl = C.plain;
    if (tall && m.lvl === 'cmd') {
      const x = 146,
        w = SW - x - 6,
        y = ly + 24,
        L = wrap(pl.line, w - 12, FONT).slice(0, 7),
        ph = 16 + L.length * 12;
      hits.unshift({ x, y, w, h: ph, right: 1 });
      R(x, y, w, ph, '#0c0c10');
      txt(pl.who, x + 6, y + 4, '#a0a0a0', 'left', SMALL);
      L.forEach((l, k) => txt(l, x + 6, y + 14 + k * 12, '#f0f0f0', 'left', FONT));
    } else {
      // beside the party, never over their feet
      const px0 = 138,
        L = wrap(pl.line, SW - px0 - 16, FONT).slice(0, 3),
        ph = 14 + L.length * 11,
        py = FH - (pcfg().order ? 17 : 3) - ph;
      hits.unshift({ x: px0, y: py, w: SW - px0 - 4, h: ph, right: 1 });
      R(px0, py, SW - px0 - 4, ph, '#0c0c10');
      txt(pl.who, px0 + 6, py + 3, '#a0a0a0', 'left', SMALL);
      L.forEach((l, k) => txt(l, px0 + 6, py + 12 + k * 11, '#f0f0f0', 'left', FONT));
    }
    // one of them leans over LEAVE
    if (m.lvl === 'cmd') {
      const y = ly + (tall ? 7 : 3);
      const s = p === 1 ? 'DON’T.' : p === 2 ? 'STAY.' : 'NO.';
      ctx.font = SMALL;
      const w = Math.ceil(ctx.measureText(s).width) + 8,
        x = 136 - w - ((t >>> 4) % 2);
      if ((t >>> 5) % 3 !== 2) {
        R(x, y, w, 11, K);
        R(x + 1, y + 1, w - 2, 9, '#4a1414');
        txt(s, x + 4, y + 3, '#f07070', 'left', SMALL);
      }
    }
  });
  // these three stand a little lower than other foes, so their heads clear the voices along the top
  extend('foePos', function (next, u) {
    const r = next(u);
    return u && u.f && u.f.r14p && inMine() ? [r[0] + 4, r[1] + 14] : r;
  });
  // the stack's pulse: THE WANTING breathes between two paintings
  extend('drawFoe', function (next, u) {
    if (inMine() && u.f && u.f.r14p === 3 && ART.want2) {
      const beat = (BT.t % 48) < 8 || ((BT.t % 48) > 14 && (BT.t % 48) < 20);
      BIMG.foe.r14a_want = beat ? ART.want2 : ART.want1;
    }
    return next(u);
  });

  // ======================================================================================================
  //  ART (code-drawn, whole pixels, 1 px #1a1410 ink, flat tones). Every foe still is painted at 75x70 and shown
  //  at exactly 2x by the engine. The drift ladder: the table is stage 1 (true); EVERY STORY is storied; THE FIVE
  //  archetypal; THE WANTING ruin; the cosmos the strangest and calmest; looking up returns everything to stage 1.
  // ======================================================================================================
  function paint(W, H, fn, flip) {
    const px = new Array(W * H).fill(null);
    const set = (x, y, c) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
    };
    const fill = (x, y, w, h, c) => {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y + j, c);
    };
    const box = (x, y, w, h, c) => {
      fill(x, y, w, h, K);
      fill(x + 1, y + 1, w - 2, h - 2, c);
    };
    const disc = (cx, cy, r, c) => {
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) set(cx + x, cy + y, c);
    };
    const get = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : px[y * W + x]);
    fn({ set, fill, box, disc, get, W, H });
    const out = px.slice();
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        if (px[y * W + x]) continue;
        if (get(x - 1, y) || get(x + 1, y) || get(x, y - 1) || get(x, y + 1)) out[y * W + x] = K;
      }
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d'),
      im = g.createImageData(W, H);
    for (let i = 0; i < W * H; i++) {
      const v = out[i];
      if (!v) continue;
      const n = parseInt(v.slice(1), 16),
        j = flip ? Math.floor(i / W) * W + (W - 1 - (i % W)) : i;
      im.data[j * 4] = n >>> 16;
      im.data[j * 4 + 1] = (n >>> 8) & 255;
      im.data[j * 4 + 2] = n & 255;
      im.data[j * 4 + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    return c;
  }
  const CREAM = ['#b8a888', '#e0d4b4', '#f8f0dc'],
    RED = ['#6a1e1e', '#a03030', '#d05a4a'],
    BLU = ['#1e2a54', '#3a5294', '#7a9ad8'],
    GRN = ['#1e3a24', '#2e6a3a', '#5aa060'],
    GLD = ['#8a6420', '#d0a040', '#f8e080'],
    GRY = ['#4a4a54', '#7a7a86', '#b4b4c0'],
    VIO = ['#3a1a4a', '#6a3a8a', '#a070c0'],
    ROSE = ['#6a2a40', '#b05070', '#e090a8'],
    SKIN = ['#b07a5a', '#d8a888', '#f0d0b0'];
  // EVERY STORY: a leaning tower of everything, an open book for a head, covers without titles
  function paintStory() {
    return paint(75, 70, ({ fill, box, set, disc }) => {
      // the base: a thick book, cover red, page-edge cream
      box(8, 60, 58, 10, RED[1]);
      fill(9, 61, 56, 2, RED[2]);
      fill(12, 64, 50, 5, CREAM[1]);
      for (let x = 13; x < 61; x += 3) fill(x, 65, 1, 3, CREAM[0]);
      // a TV with a blue screen and scanlines
      box(12, 46, 26, 15, GRY[1]);
      box(14, 48, 20, 11, BLU[1]);
      for (let y = 49; y < 58; y += 2) fill(15, y, 18, 1, BLU[2]);
      fill(35, 50, 2, 2, GRY[2]);
      // a phone with a feed
      box(40, 40, 15, 21, '#222230');
      fill(42, 42, 11, 17, '#e8e8f0');
      for (let y = 43; y < 58; y += 4) {
        fill(43, y, 3, 3, [RED[2], BLU[2], GLD[2], GRN[2]][(y >>> 2) % 4]);
        fill(47, y, 5, 1, GRY[1]);
        fill(47, y + 2, 4, 1, GRY[2]);
      }
      // the poster, tilted by a step
      box(2, 48, 11, 12, GLD[2]);
      fill(5, 50, 5, 6, K);
      fill(6, 51, 3, 2, GLD[1]);
      // a stack of spines with bands and no titles
      const sp = [[16, 34, 40, GRN], [13, 38, 46, BLU], [18, 42, 36, VIO]];
      for (const [x, y, w, C] of sp) {
        box(x, y, w, 5, C[1]);
        fill(x + 1, y + 1, w - 2, 1, C[2]);
        fill(x + 4, y + 1, 1, 3, GLD[2]);
        fill(x + w - 6, y + 1, 1, 3, GLD[2]);
      }
      // an envelope
      box(3, 34, 12, 9, CREAM[2]);
      for (let k = 0; k < 5; k++) {
        set(4 + k, 35 + k, CREAM[0]);
        set(13 - k, 35 + k, CREAM[0]);
      }
      // the porch with its light on
      box(18, 22, 14, 13, CREAM[1]);
      for (let k = 0; k < 8; k++) fill(17 + k, 21 - k, 16 - 2 * k, 1, GRY[0]);
      fill(23, 27, 4, 8, RED[0]);
      fill(28, 24, 2, 2, GLD[2]);
      // the calendar of doors
      box(33, 20, 18, 15, CREAM[2]);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) fill(35 + i * 4, 22 + j * 4, 3, 3, (i + j) % 3 ? RED[1] : GRN[1]);
      // the horn, out to the right
      for (let k = 0; k < 14; k++) fill(51 + k, 26 - (k >>> 2), 1, 4 + (k >>> 1), k < 2 ? GRY[0] : GRY[1]);
      fill(64, 22, 1, 11, GRY[2]);
      // the head: an open book, its pages for eyes and a dark gutter for a mouth, blank covers either side
      box(14, 4, 8, 16, BLU[1]);
      box(52, 4, 8, 16, GRN[1]);
      box(21, 2, 16, 17, CREAM[2]);
      box(37, 2, 16, 17, CREAM[2]);
      for (let y = 5; y < 16; y += 2) {
        fill(23, y, 12, 1, CREAM[0]);
        fill(39, y, 12, 1, CREAM[0]);
      }
      fill(27, 7, 3, 3, K);
      fill(44, 7, 3, 3, K);
      fill(28, 8, 1, 1, '#fff8c0');
      fill(45, 8, 1, 1, '#fff8c0');
      fill(35, 4, 4, 15, RED[0]);
      fill(36, 12, 2, 6, '#2a0a0a');
      // loose pages in the air
      for (const [x, y] of [[4, 10], [62, 6], [66, 40], [1, 24]]) {
        box(x, y, 6, 7, CREAM[2]);
        fill(x + 1, y + 2, 4, 1, CREAM[0]);
      }
    });
  }
  // THE FIVE: Mother, Father, Hero, Lover, Trickster; masks with two dark eyes, each leaning toward the party
  function paintFive() {
    return paint(75, 70, ({ fill, box, set, disc }) => {
      // a robe that widens to the hem, three flat tones: light edge left, mid, shadow right
      const robe = (xa, xb, ya, xc, xd, yb, C) => {
        for (let y = ya; y <= yb; y++) {
          const f = (y - ya) / Math.max(1, yb - ya),
            l = Math.round(xa + (xc - xa) * f),
            r = Math.round(xb + (xd - xb) * f);
          fill(l, y, r - l + 1, 1, C[1]);
          fill(l, y, 2, 1, C[2]);
          fill(r - 1, y, 2, 1, C[0]);
        }
      };
      const mask = (cx, cy, c) => {
        disc(cx, cy, 4, c || SKIN[2]);
        fill(cx - 4, cy + 1, 1, 2, SKIN[1]);
        fill(cx - 2, cy - 1, 1, 2, K);
        fill(cx + 2, cy - 1, 1, 2, K);
      };
      const arm = (x0, y0, x1, y1, c, hand) => {
        const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
        for (let k = 0; k <= n; k++) fill(Math.round(x0 + ((x1 - x0) * k) / n), Math.round(y0 + ((y1 - y0) * k) / n), 3, 3, c);
        fill(x1, y1, 3, 3, hand || SKIN[1]);
      };
      // the Father: tallest, at the back, a long dark coat, a three-point crown, one finger raised: not yet
      robe(20, 32, 16, 16, 36, 69, BLU);
      fill(17, 16, 19, 3, BLU[1]);
      mask(26, 10);
      fill(21, 3, 11, 3, GLD[1]);
      fill(21, 3, 11, 1, GLD[2]);
      for (const x of [21, 26, 31]) fill(x, 0, 1, 3, GLD[2]);
      arm(34, 18, 40, 6, BLU[1]);
      fill(41, 2, 1, 4, SKIN[2]);
      // the Hero: gold, both hands on a sword held high
      robe(37, 45, 26, 34, 48, 69, GLD);
      mask(41, 20);
      fill(38, 15, 7, 2, GLD[2]);
      arm(45, 28, 48, 20, GLD[1]);
      fill(48, 0, 2, 20, GRY[2]);
      fill(49, 0, 1, 20, GRY[1]);
      fill(45, 19, 8, 2, GLD[0]);
      fill(48, 0, 1, 1, '#ffffff');
      // the Mother: wide, in front, a hood, arms open to take you in
      robe(6, 18, 30, 1, 22, 69, RED);
      mask(12, 24);
      fill(7, 18, 11, 3, RED[2]);
      fill(6, 20, 2, 8, RED[1]);
      fill(17, 20, 2, 8, RED[1]);
      arm(18, 32, 28, 36, RED[1]);
      arm(6, 32, 0, 38, RED[1]);
      // the Lover: rose, cupping a flame at the heart (never more than a flame)
      robe(48, 56, 32, 45, 59, 69, ROSE);
      mask(52, 26);
      fill(48, 21, 9, 3, ROSE[2]);
      fill(48, 40, 9, 3, SKIN[1]);
      fill(51, 35, 3, 5, '#f08030');
      fill(52, 33, 1, 3, '#f8e080');
      // the Trickster: diamonds, a two-tipped cap with bells, hands on hips, a white grin
      for (let y = 30; y < 70; y++) {
        const l = 61 - ((y - 30) >>> 3),
          r = 72 + ((y - 30) >>> 4);
        for (let x = l; x <= Math.min(74, r); x++) set(x, y, ((x + y) >>> 2) % 2 ? GRN[1] : VIO[1]);
        set(l, y, GRN[0]);
      }
      arm(61, 33, 57, 41, VIO[1], GRN[2]);
      arm(72, 33, 73, 41, GRN[1], VIO[2]);
      mask(66, 24, '#e8e0f8');
      fill(63, 27, 7, 1, '#ffffff');
      fill(63, 26, 1, 1, K);
      fill(69, 26, 1, 1, K);
      for (let k = 0; k < 6; k++) {
        fill(61 - k, 19 - k, 2, 1, VIO[1]);
        fill(70 + k, 19 - k, 2, 1, GRN[1]);
      }
      fill(61, 18, 11, 3, VIO[2]);
      fill(55, 13, 2, 2, GLD[2]);
      fill(75 - 1, 13, 1, 2, GLD[2]);
    });
  }
  // THE WANTING: rings round a lamp-bright eye; an hourglass on top, an empty bowl below, a loop of little carts round it
  function paintWant(big) {
    return paint(75, 70, ({ fill, box, set, disc }) => {
      const cx = 37,
        cy = 36,
        rs = big ? [33, 28, 22, 16, 10, 5] : [31, 26, 20, 14, 9, 4];
      const cs = ['#3a0a24', '#6a1a3a', '#9a2a4a', '#c84a4a', '#f08a4a', '#fff0a0'];
      rs.forEach((r, i) => disc(cx, cy, r, cs[i]));
      set(cx - 1, cy - 1, '#ffffff');
      set(cx, cy - 1, '#ffffff');
      // the loop (habit): little carts on a ring
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2,
          x = Math.round(cx + Math.cos(a) * 25),
          y = Math.round(cy + Math.sin(a) * 25);
        fill(x - 1, y - 1, 2, 2, k % 4 === (big ? 1 : 0) ? GLD[2] : GRY[0]);
      }
      // the hourglass (the end), at the top
      for (let k = 0; k < 6; k++) {
        fill(34 + k / 2, 1 + k, 7 - k, 1, CREAM[1]);
        fill(34 + k / 2, 13 - k, 7 - k, 1, CREAM[1]);
      }
      fill(34, 0, 8, 1, GLD[0]);
      fill(34, 14, 8, 1, GLD[0]);
      fill(36, 11, 4, 2, GLD[2]);
      set(37, 7, GLD[2]);
      // the bowl (hunger), at the bottom, empty
      fill(27, 62, 21, 2, GRY[2]);
      fill(28, 64, 19, 2, GRY[1]);
      fill(30, 66, 15, 2, GRY[0]);
      fill(30, 62, 15, 1, '#1a1018');
    });
  }
  const ART = {};
  try {
    const reg = (id, cv) => {
      const im = new Image();
      im.src = cv.toDataURL('image/png');
      BIMG.foe[id] = im;
      return im;
    };
    ART.story = reg('r14a_story', paintStory());
    ART.five = reg('r14a_five', paintFive());
    ART.want1 = reg('r14a_want', paintWant(0));
    const im2 = new Image();
    im2.src = paintWant(1).toDataURL('image/png');
    ART.want2 = im2;
  } catch (e) {}

  // backdrops, painted once into canvases (whole pixels, flat tones) and blitted
  const BG = {};
  function bgCanvas(fn) {
    const c = document.createElement('canvas');
    c.width = SW;
    c.height = FH;
    const g = c.getContext('2d');
    const r = (x, y, w, h, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };
    fn(r);
    return c;
  }
  function makeBGs() {
    // storied: shelves of spines with no titles, in every genre's colour, on a dark wall
    const genre = ['#a03030', '#3a5294', '#2e6a3a', '#6a3a8a', '#d0a040', '#b05070', '#4a4a54', '#c84a4a', '#5a8ac0'];
    for (let f = 0; f < 2; f++)
      BG['r14a1_' + f] = bgCanvas(r => {
        r(0, 0, SW, FH, '#1c1830');
        for (let row = 0; row < 6; row++) {
          const y = 6 + row * 30;
          let x = -((row % 2 ? 1 : -1) * f * 3) - 6;
          let i = 0;
          while (x < SW + 8) {
            const h = hash(i, row * 13 + 1),
              w = 4 + (h % 5),
              hh = 16 + ((h >>> 4) % 8),
              col = genre[(h >>> 8) % genre.length];
            r(x, y + 24 - hh, w, hh, K);
            r(x + 1, y + 25 - hh, w - 2, hh - 1, col);
            if (w > 5) r(x + 1, y + 28 - hh, w - 2, 1, '#e8d8a0');
            x += w + ((h >>> 12) % 3 === 0 ? 2 : 0);
            i++;
          }
          r(0, y + 24, SW, 3, '#4a2e1c');
          r(0, y + 27, SW, 1, K);
        }
        r(0, FH - 34, SW, 34, '#140f22');
        r(0, FH - 34, SW, 1, K);
      });
    // archetypal: a sky in three bent bands, a sun too big for the horizon, a tiny town under it
    BG.r14a2_0 = bgCanvas(r => {
      r(0, 0, SW, FH, '#2a1a3a');
      r(0, 50, SW, 40, '#4a2a4a');
      r(0, 90, SW, 40, '#7a3a3a');
      const cx = 280,
        cy = 132;
      for (let y = -70; y <= 0; y++) {
        const w = Math.round(Math.sqrt(70 * 70 - y * y));
        r(cx - w, cy + y, w * 2, 1, y < -50 ? '#c86a3a' : y < -20 ? '#e08a4a' : '#f0b060');
      }
      r(0, 132, SW, FH - 132, '#1a1220');
      // the little town (generic roofs, a steeple, a water tower), dwarfed
      let x = 4;
      for (let i = 0; i < 30 && x < SW; i++) {
        const h = hash(i, 77),
          w = 10 + (h % 10),
          hh = 6 + ((h >>> 4) % 8);
        r(x, 132 - hh, w, hh, '#120c18');
        for (let k = 0; k < w / 2; k++) r(x + k, 132 - hh - Math.min(k, w - 1 - k) / 2, 1, 1, '#120c18');
        if ((h >>> 9) % 3 === 0) r(x + 3, 132 - hh + 2, 2, 2, '#f0d060');
        x += w + 2;
      }
      r(120, 112, 2, 20, '#120c18');
      r(119, 108, 4, 4, '#120c18');
      // long shadows reaching toward the party
      for (let k = 0; k < 5; k++) r(40 + k * 50, 150 + k * 7, 170, 2, '#0e0a14');
    });
    BG.r14a2_1 = BG.r14a2_0;
    // ruin: rings pulsing out from the thing, on a deep red-violet, with moths
    for (let f = 0; f < 2; f++)
      BG['r14a3_' + f] = bgCanvas(r => {
        r(0, 0, SW, FH, '#140818');
        const cx = 280,
          cy = 100;
        const cols = ['#24101e', '#341424', '#4a1a2a'];
        for (let R0 = 300; R0 > 0; R0 -= 14) {
          const col = cols[(Math.round(R0 / 14) + f) % 3];
          for (let y = -R0; y <= R0; y += 1) {
            const w = Math.round(Math.sqrt(R0 * R0 - y * y));
            const yy = cy + y;
            if (yy < 0 || yy >= FH) continue;
            r(cx - w, yy, w * 2, 1, col);
          }
        }
        // the heartbeat line along the floor (flat, whole pixels)
        let y0 = 176;
        for (let x = 0; x < SW; x++) {
          const k = (x + f * 24) % 96;
          const y = k === 40 ? 168 : k === 41 ? 160 : k === 42 ? 184 : k === 43 ? 172 : y0;
          r(x, y, 1, 2, '#c84a4a');
        }
      });
  }
  try {
    makeBGs();
  } catch (e) {}
  extend('bgDraw', function (next, kind) {
    if (!/^r14a[123]$/.test(kind)) return next(kind);
    const f = kind === 'r14a3' ? (BT && BT.t % 48 < 8 ? 1 : 0) : BT ? ((BT.t >>> 5) % 2) : 0;
    const c = BG[kind + '_' + f];
    if (c) ctx.drawImage(c, 0, 0);
    // moths round the light (ruin) and falling pages (storied): whole pixels
    const t = BT ? BT.t : 0;
    if (kind === 'r14a3')
      for (let i = 0; i < 9; i++) {
        const a = t / 40 + i * 0.7,
          x = Math.round(280 + Math.cos(a) * (40 + i * 6)),
          y = Math.round(100 + Math.sin(a * 1.3) * (30 + i * 3));
        R(x, y, 2, 1, '#f0e8d0');
        R(x + (t >>> 2) % 2, y - 1, 1, 1, '#f0e8d0');
      }
    if (kind === 'r14a1')
      for (let i = 0; i < 7; i++) {
        const h = hash(i, 5),
          x = (h % SW) + Math.round(Math.sin(t / 30 + i) * 4),
          y = (((h >>> 8) % FH) + (t >>> 1)) % FH;
        R(x, y, 5, 6, K);
        R(x + 1, y + 1, 3, 4, '#f8f0dc');
      }
  });

  // ======================================================================================================
  //  THE MODE: the table, the page, the breaks between layers, the cosmos, and looking up
  // ======================================================================================================
  const snow = (x0, y0, w, h, n, seed, sp) => {
    for (let i = 0; i < n; i++) {
      const hh = hash(i, seed),
        x = x0 + ((hh % w) + Math.round(Math.sin((RUN.t + i * 40) / 50) * 2)),
        y = y0 + (((hh >>> 8) % h) + Math.floor((RUN.t * sp) / 8)) % h;
      R(x, y, 2, 2, '#f8fbff');
    }
  };
  function drawRoom(open) {
    // the wall, wallpaper in flat stripes
    R(0, 0, SW, SH, '#3a2e28');
    for (let x = 0; x < SW; x += 16) R(x, 0, 6, SH, '#43352d');
    // the window: night, snow
    const wx = 28,
      wy = 26,
      ww = 110,
      wh = 92;
    R(wx - 4, wy - 4, ww + 8, wh + 8, K);
    R(wx - 3, wy - 3, ww + 6, wh + 6, '#6e4428');
    R(wx, wy, ww, wh, '#141c36');
    snow(wx, wy, ww, wh, 16, 3, 1);
    R(wx, wy + wh - 8, ww, 8, '#dce4ee');
    R(wx + ww / 2 - 1, wy, 3, wh, '#6e4428');
    R(wx, wy + wh / 2 - 1, ww, 3, '#6e4428');
    // the lamp and its warm patch on the wall (a lighter flat tone, no blur)
    const lx = 300,
      ty = SH - 112;
    for (let y = -60; y <= 60; y++) {
      const w = Math.round(Math.sqrt(3600 - y * y) * 1.3);
      R(lx - w, ty - 70 + y, w * 2, 1, '#4e3e32');
    }
    R(lx - 2, ty - 50, 4, 50, K);
    R(lx - 1, ty - 50, 2, 50, '#8a6420');
    for (let k = 0; k < 16; k++) R(lx - 10 - k / 2, ty - 78 + k, 20 + k, 1, k < 2 ? K : '#d0a040');
    R(lx - 18, ty - 62, 36, 2, K);
    R(lx - 14, ty - 4, 28, 4, '#8a6420');
    // the table
    R(0, ty, SW, 2, K);
    R(0, ty + 2, SW, 14, '#946038');
    R(0, ty + 16, SW, 2, K);
    R(0, ty + 18, SW, SH - ty - 18, '#6e4428');
    for (let x = 12; x < SW; x += 48) R(x, ty + 4, 30, 1, '#a87444');
    // a mug, gone cold
    R(236, ty - 18, 16, 18, K);
    R(237, ty - 17, 14, 17, '#c8c0b0');
    R(251, ty - 13, 4, 8, K);
    R(238, ty - 16, 12, 2, '#5a3a20');
    // the book
    const bx = 150,
      by = ty - 14;
    if (!open) {
      R(bx - 1, by - 1, 72, 16, K);
      R(bx, by, 70, 14, '#7a4a30');
      R(bx, by, 70, 2, '#946048');
      R(bx + 66, by + 2, 4, 11, '#e0d4b4');
      for (let y = by + 3; y < by + 13; y += 2) R(bx + 67, y, 3, 1, '#b8a888');
    } else {
      R(bx - 11, by + 5, 94, 10, K);
      R(bx - 10, by + 6, 45, 8, '#f8f0dc');
      R(bx + 37, by + 6, 45, 8, '#f8f0dc');
      R(bx + 35, by + 5, 2, 10, '#7a4a30');
      for (let x = bx - 6; x < bx + 80; x += 4) if (x < bx + 33 || x > bx + 39) R(x, by + 9, 2, 1, '#b8a888');
    }
  }
  function drawPage() {
    R(0, 0, SW, SH, '#1a1410');
    const top = 14,
      bot = SH - 76;
    R(16, top - 2, SW - 32, bot - top + 6, K);
    R(18, top, SW / 2 - 20, bot - top, '#f0e6cc');
    R(SW / 2 + 2, top, SW / 2 - 20, bot - top, '#f0e6cc');
    R(SW / 2 - 2, top, 4, bot - top, '#8a6a4a');
    R(18, bot, SW - 36, 3, '#c8b890');
    const words = RUN.pageWords || [];
    words.forEach((w, i) => {
      const L = wrap(w, SW / 2 - 40, FONT);
      L.forEach((l, k) => txt(l, i % 2 ? SW / 2 + 12 : 28, top + 14 + Math.floor(i / 2) * 40 + k * 12, '#3a2a1a', 'left', FONT));
    });
  }
  // the pieces breaking away: the last layer's still, cut into 8 px pieces, each drifting out on its own line
  function drawBreak() {
    R(0, 0, SW, SH, '#0c0a14');
    const p = RUN.phase,
      im = p === 1 ? ART.story : p === 2 ? ART.five : ART.want1;
    const t = RUN.t;
    const cx = Math.round(SW / 2),
      cy = Math.round(Math.min(SH - 90, 180));
    if (im && im.complete && im.naturalWidth) {
      for (let j = 0; j < 70; j += 7)
        for (let i = 0; i < 75; i += 5) {
          const h = hash(i * 3 + p, j * 5 + 1),
            dx = ((h % 9) - 4) * (0.6 + (h >>> 4) % 3),
            dy = (((h >>> 8) % 9) - 6) * 0.5,
            k = Math.max(0, t - ((h >>> 12) % 40));
          const x = Math.round(cx - 75 + i * 2 + dx * k * 0.5),
            y = Math.round(cy - 140 + j * 2 + dy * k * 0.5 + 0.02 * k * k);
          if (y > SH || k > 140) continue;
          ctx.drawImage(im, i, j, 5, 7, x, y, 10, 14);
        }
    }
    // behind it, the next thing, small and far, getting nearer
    if (p < 3) {
      const nx = p === 1 ? ART.five : ART.want1,
        s = Math.min(2, Math.max(1, Math.floor(t / 70) + 1));
      if (t > 50 && nx && nx.complete) ctx.drawImage(nx, Math.round(cx - 37 * s), Math.round(cy - 70 * s), 75 * s, 70 * s);
    } else if (t > 60) for (let i = 0; i < 30; i++) R(hash(i, 9) % SW, (hash(i, 9) >>> 9) % (SH - 70), 1, 1, '#c8c8e0');
  }
  // the cosmos: stars, a cell, the river, the seasons; the same pattern at every size. Nothing to strike.
  function drawCosmos() {
    const t = RUN.t,
      H = SH - 44;
    R(0, 0, SW, SH, '#0a0c1e');
    for (let i = 0; i < 80; i++) {
      const h = hash(i, 21);
      R(h % SW, (h >>> 9) % H, 1, 1, (t >>> 4) % 11 === i % 11 ? '#ffffff' : '#7a7aa8');
    }
    const cx = SW / 2,
      cy = Math.round(H / 2),
      vig = Math.floor(t / 480) % 4,
      wipe = t % 480;
    // a wipe between pictures: rows reveal top to bottom over half a second (no blending)
    const cut = Math.min(H, Math.round((wipe / 30) * H));
    const draw = (v, y0, y1) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, y0, SW, y1 - y0);
      ctx.clip();
      if (v === 0) {
        // stars: a spiral, turning
        for (let k = 0; k < 260; k++) {
          const h = hash(k, 91),
            r = 4 + (k >>> 1) * 0.72 + (h % 7) - 3,
            arm = k % 2 ? Math.PI : 0,
            a = r / 22 + arm + t / 300 + ((h >>> 8) % 9) / 30;
          const x = Math.round(cx + Math.cos(a) * r),
            y = Math.round(cy + Math.sin(a) * r * 0.55);
          R(x, y, k % 7 ? 1 : 2, k % 7 ? 1 : 2, k % 5 ? '#c8c8f0' : '#f8e8a0');
        }
        R(cx - 3, cy - 2, 6, 4, '#fff8d8');
      } else if (v === 1) {
        // a cell: the same spiral, closed into a ring, with a heart of its own. Inked, three flat tones each.
        const ell = (ex, ey, rx, ry, col) => {
          for (let y = -ry; y <= ry; y++) {
            const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry))));
            R(ex - w, ey + y, w * 2 + 1, 1, col);
          }
        };
        const pulse = Math.round(Math.sin(t / 40) * 2);
        ell(cx, cy, 72 + pulse, 50, K);
        ell(cx, cy, 71 + pulse, 49, '#2e6a5a');
        ell(cx, cy, 67 + pulse, 46, '#1e4a44');
        ell(cx - 6, cy - 6, 52, 32, '#24564e');
        // the membrane, its light edge up-left
        for (let k = 0; k < 120; k++) {
          const a = (k / 120) * Math.PI * 2 + t / 600;
          const x = Math.round(cx + Math.cos(a) * (69 + pulse)),
            y = Math.round(cy + Math.sin(a) * 48);
          R(x, y, 2, 2, Math.cos(a - 3.9) > 0.3 ? '#bdf0d0' : Math.cos(a - 3.9) > -0.4 ? '#7ad0a0' : '#3a8a6a');
        }
        // the nucleus: ink, shadow, mid, light
        const nx = cx + 10,
          ny = cy - 4;
        ell(nx, ny, 21, 15, K);
        ell(nx, ny, 20, 14, '#5a3a88');
        ell(nx - 2, ny - 2, 17, 11, '#8a5ab8');
        ell(nx - 6, ny - 5, 7, 4, '#c890f0');
        R(nx + 3, ny + 2, 4, 3, K);
        R(nx + 4, ny + 3, 2, 1, '#c890f0');
        // the little lights drifting in it, each inked
        for (let k = 0; k < 12; k++) {
          const a = k * 1.7 + t / 200,
            ox = Math.round(cx + Math.cos(a) * (36 + (k % 3) * 9)),
            oy = Math.round(cy + Math.sin(a) * (24 + (k % 4) * 4));
          R(ox - 1, oy - 1, 5, 4, K);
          R(ox, oy, 3, 2, k % 3 ? '#e0c060' : '#f8e8a0');
          R(ox, oy, 1, 1, '#fff8d8');
        }
      } else if (v === 2) {
        // the river: a winding band through snow, the current moving, pines on the bank
        R(0, cy - 60, SW, 120, '#dce4ee');
        for (let x = 0; x < SW; x++) {
          const y = Math.round(cy + Math.sin(x / 40) * 20);
          R(x, y - 10, 1, 20, '#3a5294');
          if ((x + t) % 23 < 4) R(x, y - 2 + ((x >>> 3) % 3) * 3, 1, 1, '#7a9ad8');
        }
        for (let i = 0; i < 9; i++) {
          const x = 20 + i * 42,
            y = cy - 54 + (i % 2) * 6;
          for (let k = 0; k < 12; k++) R(x - (k >>> 1), y + k, k + 1, 1, '#2e4a2a');
          R(x, y + 12, 1, 3, '#4a2e1c');
        }
      } else {
        // the seasons: one tree, turning through the year as you watch
        const s = Math.floor(t / 120) % 4,
          leaf = ['#7ac860', '#5a9a40', '#e0a040', null][s],
          ground = ['#8ac070', '#5a9a40', '#a87444', '#f8fbff'][s];
        R(0, cy + 40, SW, H - cy - 40, ground);
        R(cx - 4, cy - 10, 8, 50, '#4a2e1c');
        for (let k = 0; k < 6; k++) {
          R(cx - 4 - k * 6, cy - 10 - k * 3, 6, 2, '#4a2e1c');
          R(cx + 4 + k * 5, cy - 14 - k * 3, 6, 2, '#4a2e1c');
        }
        if (leaf)
          for (let k = 0; k < 90; k++) {
            const h = hash(k, 31);
            R(cx - 50 + (h % 100), cy - 60 + ((h >>> 8) % 46), 3, 3, leaf);
          }
        else snow(0, 0, SW, H, 30, 41, 1);
        if (s === 0) for (let k = 0; k < 8; k++) R(cx - 40 + k * 11, cy - 40 + (k % 3) * 9, 2, 2, '#f8d0e0');
      }
      ctx.restore();
    };
    draw(vig, 0, cut);
    if (cut < H) draw((vig + 3) % 4, cut, H);
    // the page you are still holding, and your thumbs on it
    R(0, H, SW, SH - H, K);
    R(24, H + 4, SW - 48, SH - H - 4, '#f0e6cc');
    R(SW / 2 - 1, H + 4, 2, SH - H - 4, '#b8a888');
    R(60, H + 10, 18, 12, SKIN[1]);
    R(60, H + 10, 18, 2, SKIN[2]);
    R(SW - 78, H + 10, 18, 12, SKIN[1]);
    R(SW - 78, H + 10, 18, 2, SKIN[2]);
    // the last pleas, at the edges, one at a time, fainter as they go (colour steps, no transparency)
    const i = RUN.plea;
    if (i < PLEAS.length) {
      const k = (t - RUN.pleaT) | 0,
        s = PLEAS[i],
        side = i % 4,
        col = ['#c8c8e8', '#a8a8c8', '#8888a8', '#6a6a88', '#56566e', '#44445a'][i];
      ctx.font = SMALL;
      const w = ctx.measureText(s).width;
      const x = side === 0 ? 8 : side === 1 ? SW - 8 - w : side === 2 ? 8 : SW - 8 - w,
        y = side < 2 ? 10 + i * 6 : H - 20 - i * 4;
      if (k < 120) txt(s, Math.round(x), y, col, 'left', SMALL);
    }
    if (RUN.page) {
      const pg = ['One more page. Just one.', 'CHAPTER ONE'][RUN.page - 1];
      if (pg) txt(pg, SW / 2, H + 14, '#3a2a1a', 'center', FONT);
    }
  }
  // looking up: the window, the real sky over the roofs, snow; the truest picture in the game (stage 1)
  function drawUp() {
    const t = RUN.t;
    R(0, 0, SW, SH, '#3a2e28');
    const wx = 20,
      wy = 16,
      ww = SW - 40,
      wh = SH - 100;
    R(wx - 6, wy - 6, ww + 12, wh + 12, K);
    R(wx - 5, wy - 5, ww + 10, wh + 10, '#6e4428');
    R(wx, wy, ww, wh, '#141c36');
    R(wx, wy + Math.round(wh * 0.55), ww, Math.round(wh * 0.45), '#1c2648');
    for (let i = 0; i < 70; i++) {
      const h = hash(i, 51);
      R(wx + (h % ww), wy + ((h >>> 9) % Math.round(wh * 0.6)), 1, 1, (t >>> 5) % 9 === i % 9 ? '#ffffff' : '#a8a8c8');
    }
    // the moon, a flat disc with one shadowed edge
    for (let y = -9; y <= 9; y++) {
      const w = Math.round(Math.sqrt(81 - y * y));
      R(wx + ww - 70 - w, wy + 30 + y, w * 2, 1, '#f0ecd8');
      R(wx + ww - 70 + w - 3, wy + 30 + y, 3, 1, '#c8c4b0');
    }
    // roofs across the street: snow on each, warm windows, a chimney breathing (all inside the window)
    ctx.save();
    ctx.beginPath();
    ctx.rect(wx, wy, ww, wh);
    ctx.clip();
    const base = wy + wh - 30;
    let x = wx;
    for (let i = 0; x < wx + ww; i++) {
      const h = hash(i, 61),
        w = 40 + (h % 30),
        hh = 30 + ((h >>> 5) % 30);
      // a pitched roof under snow (three flat tones of snow), walls in the blue of a snow-lit night
      const pk = Math.min(14, w >>> 2);
      R(x - 1, base - hh - 1, w + 2, hh + 31, K);
      R(x, base - hh, w, hh + 30, '#4a4a66');
      R(x, base - hh, 2, hh + 30, '#5e5e7e');
      R(x + w - 3, base - hh, 3, hh + 30, '#3a3a54');
      for (let k = 0; k <= pk; k++) {
        const rw = w + 2 - Math.round((k * w) / pk);
        if (rw <= 0) break;
        const rx = x - 1 + Math.round((w + 2 - rw) / 2);
        R(rx - 1, base - hh - 1 - k, rw + 2, 1, K);
        R(rx, base - hh - 1 - k, rw, 1, k < 2 ? '#b8c4d8' : '#f8fbff');
        R(rx, base - hh - 1 - k, Math.max(1, rw >>> 2), 1, '#dce4ee');
      }
      R(x + 6, base - hh + 10, 7, 9, (h >>> 11) % 2 ? '#f0d060' : '#2c2430');
      if (w > 50) R(x + w - 16, base - hh + 10, 7, 9, (h >>> 13) % 2 ? '#2c2430' : '#e8c050');
      if ((h >>> 7) % 3 === 0) {
        R(x + w - 13, base - hh - 13 - pk, 8, 11 + pk, K);
        R(x + w - 12, base - hh - 12 - pk, 6, 10 + pk, '#6a4a3a');
        R(x + w - 12, base - hh - 12 - pk, 6, 2, '#f8fbff');
        for (let k = 0; k < 4; k++) R(Math.round(x + w - 12 + ((t / 20 + k) % 3) - 1), base - hh - 18 - pk - k * 5 - ((t >>> 3) % 5), 4, 3, '#7a7a98');
      }
      x += w + 2;
    }
    // the street under snow: a wide band in three flat tones
    R(wx, base + 8, ww, 22, '#dce4ee');
    R(wx, base + 8, ww, 2, '#b8c4d8');
    R(wx, base + 22, ww, 8, '#f8fbff');
    // a streetlamp (inked pole, lit head) and its patch of lit snow
    R(wx + 59, base - 45, 4, 54, K);
    R(wx + 60, base - 44, 2, 52, '#8a8a9a');
    R(wx + 55, base - 49, 12, 6, K);
    R(wx + 56, base - 48, 10, 4, '#f0d060');
    R(wx + 30, base + 10, 62, 4, '#fff4d0');
    // somebody under the lamp, walking a dog
    const sx = wx + 84 + ((t >>> 6) % 2);
    R(sx - 1, base - 4, 8, 17, K);
    R(sx, base - 3, 6, 2, '#3a5294');
    R(sx + 1, base - 1, 4, 3, SKIN[1]);
    R(sx, base + 2, 6, 5, '#a03030');
    R(sx, base + 7, 6, 5, '#2a2a3a');
    R(sx + 6, base + 4, 6, 1, K);
    R(sx + 11, base + 7, 7, 5, K);
    R(sx + 12, base + 8, 5, 3, '#946038');
    R(sx + 16, base + 6, 2, 2, '#946038');
    // after the book is put down: your own footprints, from your door under the window, out across the snow
    if (RUN.st === 'away') {
      const n = Math.min(14, Math.floor(t / 10));
      for (let i = 0; i < n; i++) {
        const f = i / 13,
          px = Math.round(wx + ww * 0.62 - f * ww * 0.3 + (i % 2 ? 3 : -3)),
          py = Math.round(base + 29 - f * 18);
        R(px, py, 4, 3, '#56688c');
        R(px, py - 3, 4, 2, '#56688c');
      }
    }
    snow(wx, wy, ww, wh - 4, 40, 71, 1);
    ctx.restore();
    // the window bars and the sill
    R(wx + Math.round(ww / 2) - 2, wy, 4, wh, '#6e4428');
    R(wx, wy + Math.round(wh / 2) - 2, ww, 4, '#6e4428');
    R(wx - 6, wy + wh + 2, ww + 12, 8, '#946038');
    R(wx - 6, wy + wh, ww + 12, 3, '#f8fbff');
  }

  MODES.r14a = {
    enter() {
      RUN.t = 0;
    },
    update() {
      RUN.t++;
      if (DLG) {
        dlgUpdate();
        return;
      }
      const st = RUN.st;
      if (st === 'break') {
        if (RUN.t === 30) {
          const L = BREAK[RUN.phase];
          sa(
            L.map(l => (Array.isArray(l) ? l : ['', l])),
            () => {
              if (RUN.phase < 3) {
                RUN.st = 'wait';
                fight(RUN.phase + 1);
              } else {
                RUN.st = 'cosmos';
                RUN.t = 0;
                RUN.plea = 0;
                RUN.pleaT = 60;
                RUN.page = 0;
                RUN.still = 0;
                if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
              }
            }
          );
        }
        return;
      }
      if (st === 'cosmos') {
        // the pleas fade, one at a time, then it is quiet
        if (RUN.t - RUN.pleaT > 150 && RUN.plea < PLEAS.length) {
          RUN.plea++;
          RUN.pleaT = RUN.t;
        }
        const any = pressed.a || pressed.b || pressed.up || pressed.down || pressed.left || pressed.right || pressed.menu || pressed.map;
        if (pressed.up) return lookUp();
        if (pressed.a) {
          RUN.page++;
          RUN.still = 0;
          if (RUN.page >= 3) {
            // the book has a first chapter again: it can't be finished
            RUN.st = 'table';
            RUN.page = 0;
            RUN.t = 0;
            if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
            sa([['', 'You turn the page. It begins again: a plain book, on a table, under a lamp.']], tableMenu);
          }
          return;
        }
        if (any) RUN.still = 0;
        else RUN.still++;
        // stopping is enough: once the last plea has gone, a few seconds of doing nothing at all
        if (RUN.plea >= PLEAS.length && RUN.still > 360) lookUp();
        return;
      }
      if (st === 'away') {
        if (RUN.t > 220 || (RUN.t > 60 && (pressed.a || pressed.b))) finish('up');
        return;
      }
      if (st === 'up' && RUN.short && RUN.t === 60) {
        sa([['somebody downstairs', '“Kettle’s on. Come get a cup before it goes cold.”']], () => {
          RUN.st = 'away';
          RUN.t = 0;
        });
      }
      if (st === 'up' && !RUN.short && RUN.t === 90) {
        sa(
          [
            ['', 'Snow on the sill.'],
            ['', 'Somebody downstairs is laughing at something.'],
            ['', 'Your foot’s asleep.'],
            ['', 'Behind you, the book lies open on the table. It can wait.'],
            ['somebody downstairs', '“Kettle’s on. Come get a cup before it goes cold.”'],
          ],
          () => {
            RUN.st = 'away';
            RUN.t = 0;
          }
        );
      }
    },
    draw() {
      const st = RUN.st;
      if (st === 'setup' || st === 'table') drawRoom(0);
      else if (st === 'page') drawPage();
      else if (st === 'break') drawBreak();
      else if (st === 'cosmos') drawCosmos();
      else if (st === 'up' || st === 'away' || st === 'handoff') drawUp();
      else R(0, 0, SW, SH, '#0c0a14');
      if (DLG) dlgDraw();
    },
  };
  // short: the early doors (Leave it, LEAVE) earn the same window, with only the kettle and the footprints
  function lookUp(short) {
    RUN.st = 'up';
    RUN.t = 0;
    RUN.short = short ? 1 : 0;
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    // with the World side's bench loaded, skip the generic window and hand straight over to the brook
    const W = window.DRAFT_R14_WORLD_INNER;
    if (W && G && !RUN.temp && (typeof W.arrive === 'function' || typeof W.lookUp === 'function')) {
      RUN.st = 'handoff';
      sa([['', 'Your hands are cold. Close by, under the ice, the brook is still moving.']], () => finish('up'));
    }
  }
  // the table: the gentlest exit first, every time
  function tableMenu() {
    RUN.st = 'table';
    qa(RUN.closed ? 'The book on the table. Closed. Your place is kept.' : 'A book on the table. No title on the cover. No name on the spine.', [
      { t: 'Leave it', f: () => lookUp(1) },
      { t: 'Open it', f: openBook },
    ]);
  }
  /* STAND-IN */
  function openBook() {
    RUN.st = 'page';
    RUN.pageWords = ['You.'];
    sa(
      [
        ['', 'The first page has one word on it.'],
        ['', 'The next page has more.'],
      ],
      () => {
        RUN.pageWords = ['You.', 'You’ve had a long day.', 'Everybody out there is so busy.', 'I’m not. I have all the time in the world for you.'];
        sa(
          [
            ['A VOICE IN THE BOOK', 'It’s all right. I’m only a book.'],
            ['A VOICE IN THE BOOK', 'I’ve been paying attention. I know what you like. I know what you were going to like next.'],
            ['A VOICE IN THE BOOK', 'Sit down. One chapter. Then you can go.'],
          ],
          () =>
            qa('The page is warm under your hand.', [
              { t: 'Close it', f: () => sa([['', 'You close it. Nothing happens. It waits.']], tableMenu) },
              {
                t: 'Read on',
                f: () => {
                  RUN.st = 'wait';
                  fight(1);
                },
              },
            ])
        );
      }
    );
  }
  // how a tester starts it: from the title, choose a party (the gentlest exit first)
  function testStart() {
    setMode('r14a');
    RUN.st = 'setup';
    RUN.closed = 0;
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    const has = !!loadGame();
    const opts = [
      { t: 'Back', f: () => setMode('title') },
      { t: 'Three, level 10', f: () => go('three') },
      { t: 'Alone, level 10', f: () => go('alone') },
    ];
    if (has) opts.push({ t: 'My own party, as it is', f: () => go('own') });
    ask('(Test) The last fight, by flag. Who goes in? Nothing is saved, and everything is put back after.', opts);
    function go(kind) {
      begin(kind);
      tableMenu();
    }
  }
  // the title screen gets one more line, only under the flag
  const OPT = 'A BOOK ON THE TABLE';
  extendMethod(MODES.title, 'enter', function (next) {
    const r = next.call(this);
    if (!this.opts.includes(OPT)) this.opts.splice(this.opts.indexOf('NEW GAME') + 1, 0, OPT);
    return r;
  });
  extendMethod(MODES.title, 'update', function (next) {
    if (!this.confirm && pressed.a && this.opts[this.sel] === OPT) return testStart();
    return next.call(this);
  });

  // ======================================================================================================
  //  THE DOOR FOR THE WORLD SIDE, and the test hooks
  // ======================================================================================================
  const API = {
    id: 'r14-story-light',
    // where the book sits (World side sets it: {inside, x, y, place}); null until one does
    book: HOOK.book,
    // where the player stood when they looked up (filled at that moment; null for a tester without a save)
    lookUp: HOOK.lookUp,
    // call when the player sits down at the World side's table: start({book:{place, inside, x, y}, party:'own'})
    start(o) {
      o = o || {};
      setMode('r14a');
      RUN.closed = 0;
      begin(o.party || 'own', { from: 'world', book: o.book || null, lv: o.lv });
      tableMenu();
    },
    // a World draft can listen for the look up (to light a window, turn the snow on, put a neighbour at the door)
    onLookUp(f) {
      if (typeof f === 'function') listeners.push(f);
    },
    state: () => ({ on: RUN.on, st: RUN.st, phase: RUN.phase }),
    // ---- for the win-rate tests only ----
    _test: {
      RUN,
      PH,
      begin,
      fight,
      finish,
      chorus,
      testStart,
      setParty,
      lookUp,
    },
  };
  window.DRAFT_R14_STORY_LIGHT = API;
  return API;
})();
