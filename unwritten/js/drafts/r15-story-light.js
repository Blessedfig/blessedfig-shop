'use strict';
// =====================================================================
//  DRAFT r15-story-light · "The gate in the park" (game bots, round 15, Stories, Dec 18, 2026)
//  Christian's Dec 14 words on death (claude/disordered-loves-frame.md, section 6): the graveyard, the Fleer and the
//  Doom, and "what will you live for". A drift scene with a fight in THE STORY. Hidden: loads only with ?draft=r15-story-light.
//  EVERY LINE OF STORY, NPC, VOICE AND BATTLE TEXT IN THIS FILE IS A STAND-IN FOR CHRISTIAN TO REWRITE. Dialog-box lines
//  carry "(Stand-in.)", which the game strips in view (pubText); battle lines can't carry it on screen, so they sit under
//  /* STAND-IN */ comments and are all listed in r15-story-light.md. THE FLEER and THE DOOM are working titles.
//
//  1. THE PLACE (real, calm). City Park East, Antigo, on the path that crosses the park, south of East 8th Avenue. North
//     across 8th, past the trees, the old cemetery: the game's own, untouched (no names, no wrongness, no fight there).
//  2. THE PEOPLE (invented, unnamed). Nine townsfolk in the park (one, a man with his dog, only in the evening), in their own words: a grandmother (Catholic: the Ash
//     Wednesday words and the resurrection), a farmer waiting on his grandkids (Lutheran: Ecclesiastes 3), a nurse
//     walking home (secular; a paraphrase of the man who came back from the camps; and help, said plainly), a teenager
//     ("I don't know yet"), a man doing laps (Stoic: Marcus Aurelius, Long's 1862 translation), a man at a bird feeder
//     (Buddhist: the last words, Rhys Davids' 1910 translation), a retired teacher (Jewish: Rabbi Tarfon,
//     Pirkei Avot, paraphrased), a father at the playground (Muslim: Qur'an 2:156 and the hadith of five before five). Talk twice and each says what they live for. Nothing
//     tells you that you "got" it: no count, no list. In the graveyard their answers are yours.
//  3. THE DOOR INTO THE DRIFT. An iron cemetery gate standing by itself on the snow, south of the path, with no fence on
//     either side. You can walk round it. Through its bars it is a different evening: a sun stuck halfway down. "Leave it"
//     first, always. Behind it: a book-world graveyard, the stones closed books standing on end, no titles, no names.
//  4. THE FIGHT (a rule you read). THE FLEER runs from death (hourglasses, mirrors, monuments to itself); THE DOOM sits
//     ("why bother"). They lean in one at a time.
//       First: look at what runs (LOOK AT IT); answer what sits with a person's answer (CALL SOMEBODY, or what someone told
//       you). Striking always feeds the runner; the sitting one is never moved by looking or hitting, only by people.
//       Then the rule turns: the two come to one blank stone, and their voices start telling you the right thing at the
//       wrong time. Read the stone, not them: snow on its face, LOOK; face clear, ANSWER.
//     LEAVE is first in every menu and always works. Integrated, not destroyed: the one who ran sits down, the one who sat
//     stands up, and the stuck sun finishes setting.
//  5. THE DOORS. World: the hand-back to the park, with the real cemetery quiet across 8th, and your own phone buzzing.
//     Daimon: an unnumbered card in a tall slanting hand. Hooks: window.DRAFT_R15_STORY_LIGHT.
//  RULES KEPT: never saves while it runs (saveGame is held) and puts party, bag and levels back; draft state only in
//  localStorage 'unwritten-draft-r15-story-light', tied to G.started; never reads the real date; the people keep daylight
//  hours by the game's own clock (&hour=N previews). No business, church, school or real cemetery is shown as the pull.
//  The Doom never offers an ending as an answer. No new image files: all art is code, whole pixels, 1 px #1a1410 ink.
// =====================================================================
const DRAFT_R15SA = (() => {
  if (typeof extend !== 'function' || typeof MODES === 'undefined' || !MODES.walk || typeof battleStart !== 'function' || typeof solidM !== 'function') return null;
  const ID = 'r15-story-light',
    LK = 'unwritten-draft-r15-story-light',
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

  // ================================================================== GEOMETRY (walking cells; City Park East)
  const GATE = [
    [1040, 1114],
    [1041, 1114],
  ]; // the gate's two cells, on open ground three steps south of the park path
  const STAND = [1040, 1115]; // where you stand to look through it (south of it, facing up)
  const LAND = [1036, 1110]; // the PLACES ride to City Park East sets you down here, on the path, the gate in view
  const HAND = { place: 'City Park East, Antigo, on the path, with the old cemetery quiet north across East 8th Avenue', x: 1040, y: 1111, dir: 'up' };
  const nearPark = (x, y) => x >= 1012 && x <= 1068 && y >= 1080 && y <= 1132;
  const inC = (L, x, y) => L.some(c => c[0] === x && c[1] === y);

  // ================================================================== STATE (own key, tied to the save; never in the save)
  const blank = () => ({ talks: {}, ans: {}, solved: 0, lost: 0, left: 0, card: 0 });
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
    if (RUN.temp) return; // a tester's throwaway game leaves nothing behind
    try {
      localStorage.setItem(LK, JSON.stringify(S()));
    } catch (e) {}
  }

  // ================================================================== THE CLOCK (people only; the gate never waits on it)
  const HOUR_FIX = Q.has('hour') && isFinite(+Q.get('hour')) ? ((+Q.get('hour') % 24) + 24) % 24 : null;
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
  const daylight = () => hr() >= 7.5 && hr() < 20.5;

  // ================================================================== THE PEOPLE (all invented, unnamed; every line a STAND-IN)
  // sheets: [winter sheet, other seasons sheet, variant] from the game's own townsfolk sheets
  /* STAND-IN */
  const P = {
    gm: {
      name: 'A grandmother with a cane',
      at: [1033, 1110],
      dir: 'right',
      sh: ['winter_ew', 'elder_w', 2],
      cmd: 'THE GRANDMA',
      first: ['This is the only path in the park they keep clear properly. I come the long way round just to use it.', 'My knees are eighty-one. The rest of me is about forty.'],
      answer: [
        'You want to know something? Every Ash Wednesday the priest puts the ashes on my forehead and says, “Remember, man, that thou art dust, and unto dust thou shalt return.”',
        'Eighty-one years I’ve heard it. I’m not scared of the dust. I believe in the resurrection. I lean on it.',
        'And in between the dust and the rising, there’s seven grandkids. Somebody has to knit mittens for seven grandkids.',
      ],
      after: ['Go on, now. Hat on. You’ll catch your death, my mother used to say. She lived to ninety-four.'],
      fight: 'You say it the way the grandmother did: “Dust, and then the rising. In between, seven grandkids who need mittens.”',
    },
    fa: {
      name: 'A farmer, waiting',
      at: [1046, 1103],
      dir: 'left',
      sh: ['winter_m', 'farmer', 0],
      cmd: 'THE FARMER',
      first: ['Grandkids are over at the playground. I’m the ride home. Somebody’s got to stand here and be the ride home.'],
      answer: [
        'My dad farmed out east of town. His dad before him. They’re both gone, and the field’s still there, and I still plant it.',
        'Pastor read the same thing for both of them: “To every thing there is a season… a time to plant, and a time to pluck up that which is planted.” Ecclesiastes. Didn’t make it hurt less. Made it make sense.',
        'So I live for the next planting. And supper after. “Eat thy bread with joy,” it says in there too. I do.',
      ],
      after: ['Kids! Five minutes! ...They never hear five minutes.'],
      fight: 'You say what the farmer said: “A time to plant, and a time to pluck up.” The next planting. Supper after.',
    },
    nu: {
      name: 'A nurse walking home',
      at: [1053, 1110],
      dir: 'left',
      sh: ['winter_w', 'townwoman', 1],
      cmd: 'THE NURSE',
      first: ['Twelve-hour shift at the hospital up the road. My feet think it’s still going.', 'I walk home through the park so my head can catch up with the rest of me.'],
      answer: [
        'I’ve held a lot of hands near the end. You know what nobody asks for? More work. More stuff. They ask who’s coming.',
        'A doctor who lived through the camps in the war wrote that it isn’t for us to ask what we want from life. Life asks us. Every shift I get asked.',
        'So that’s mine. I live for the people who come. And to be one of them.',
        'And hey. If it ever gets heavy, thinking about all this, you tell somebody you trust. A teacher, a friend’s mom, anybody. Or call or text 988, any hour. That’s what it’s there for.',
      ],
      after: ['Bed. Then soup. Then bed again. Night, kiddo.'],
      fight: 'You say what the nurse said: life asks you. The people who come, and being one of them.',
    },
    te: {
      name: 'A teenager on a break',
      at: [1037, 1119],
      dir: 'up',
      sh: ['winter_c', 'student_g', 1],
      cmd: 'THE TEENAGER',
      first: ['My little brother made me push him on the swings, like, nine hundred times. I’m on break. He doesn’t know that yet.'],
      answer: ['What am I living for? I’m sixteen. I don’t know yet.', '...My brother thinks I’m cool, though. He’s wrong. But he thinks it. That’s kind of enough for this week.'],
      after: ['Okay, okay! I’m coming! ...Nine hundred and one.'],
      fight: 'You say what the teenager said: “I don’t know yet.” And a little brother who thinks you’re cool. Enough for this week.',
    },
    wa: {
      name: 'A man doing laps',
      at: [1028, 1104],
      dir: 'down',
      sh: ['winter_em', 'elder_m', 1],
      cmd: 'THE WALKER',
      first: ['Lap six. Doctor says walk, so I walk. Laps of the park, every day it isn’t a blizzard.'],
      answer: [
        'Every morning I read a page of an old Roman emperor. Marcus Aurelius. Wrote notes to himself in a tent, out on campaign.',
        'One of them goes: “Do not act as if thou wert going to live ten thousand years. Death hangs over thee. While thou livest, while it is in thy power, be good.”',
        'So. Lap seven. Then my neighbor’s porch step, it’s loose. That’s today’s while-it’s-in-my-power.',
      ],
      after: ['Lap eight. Don’t tell my doctor I counted.'],
      fight: 'You say what the walker said: “While it is in thy power, be good.” Lap seven. A neighbor’s loose step.',
    },
    bi: {
      name: 'A man at a bird feeder',
      at: [1030, 1097],
      dir: 'right',
      sh: ['winter_m', 'townsman', 2],
      cmd: 'THE FEEDER MAN',
      first: ['Chickadees first. Always the chickadees. Then the nuthatch, upside down. Then the squirrel, who was not invited.'],
      answer: [
        'I sit every morning, twenty minutes, before work. Buddhist. Since my thirties. My mother’s still getting used to it.',
        'The Buddha’s last words, in the old translation: “Decay is inherent in all component things! Work out your salvation with diligence!”',
        'Everything comes apart. The feeder, the birds, me. So I fill it now, while it’s here. And so am I.',
      ],
      after: ['Shh. Nuthatch.'],
      fight: 'You say what the man at the feeder said: “Decay is inherent in all component things.” So you fill it now, while it’s here.',
    },
    dw: {
      name: 'A man walking his dog',
      at: [1034, 1108],
      dir: 'right',
      sh: ['winter_m', 'townsman', 1],
      hrs: [20.5, 23],
      cmd: 'THE DOG MAN',
      first: ['She gets one more lap after supper. Every night. Rain, snow, doesn’t matter to her. Matters to me some.'],
      answer: [
        'Grew up Methodist. One verse stuck: “What doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?” Micah.',
        'Took me about forty years to notice it says walk.',
        'So I drive the church van Sundays for folks who can’t drive any more. And I walk her. That’s most of it.',
      ],
      after: ['Night, now. Get home safe.'],
      fight: 'You say what the man with the dog said: do justly, love mercy, walk humbly. A van on Sundays. One more lap after supper.',
    },
    tu: {
      name: 'A retired teacher, out walking',
      at: [1044, 1112],
      dir: 'left',
      sh: ['winter_ew', 'elder_w', 1],
      cmd: 'THE TUTOR',
      first: ['Thirty-one years of second grade. Now I tutor reading, two kids a week. Today I sit and watch that man lose his birdseed to a squirrel.'],
      answer: [
        'In the Ethics of the Fathers, Rabbi Tarfon says: the day is short, and the work is great.',
        'And then: it isn’t on you to finish the work. But you aren’t free to walk away from it, either.',
        'My grandmother said it over the dishes. I say it over spelling words. So: the kids who can’t read yet. Somebody will finish after me. That’s allowed.',
      ],
      after: ['Go on. Read something tonight. Out loud, if anybody’s listening.'],
      fight: 'You say what the teacher said: “It isn’t on you to finish the work. You aren’t free to walk away from it, either.” The kids who can’t read yet.',
    },
    da: {
      name: 'A father at the playground',
      at: [1050, 1117],
      dir: 'up',
      sh: ['winter_m', 'townsman', 0],
      cmd: 'THE FATHER',
      first: ['She wants to go down the slide “one more time.” That was six one-more-times ago. I’m not complaining.'],
      answer: [
        'When we lose something, even a small thing, we say: Inna lillahi wa inna ilayhi raji’un. We belong to God, and to Him we return. It’s in the Qur’an.',
        'And the Prophet, peace be upon him, said to take hold of five things before five others: your youth before you’re old, your health before you’re sick, your free time before you’re busy, your plenty before you’re poor, your life before your death.',
        'So. My life, before my death: this one, on the slide. One more time.',
      ],
      after: ['Okay, habibti, last one! ...That’s what I said last time.'],
      fight: 'You say what the father at the playground said: “Your life, before your death.” One more time down the slide.',
    },
  };
  const PEOPLE = Object.keys(P);
  const here = id => (P[id].hrs ? hr() >= P[id].hrs[0] && hr() < P[id].hrs[1] : daylight()) && !(RUN.on && RUN.from !== 'world');
  function face(id, dir) {
    P[id].look = dir;
    P[id].lookT = frame;
  }
  function talk(id) {
    const s = S(),
      p = P[id],
      n = (s.talks[id] = (s.talks[id] | 0) + 1);
    const dx = G.x - p.at[0],
      dy = G.y - p.at[1];
    face(id, Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
    let L;
    if (n === 1) L = p.first;
    else if (n === 2) {
      L = p.answer;
      s.ans[id] = 1; // remembered quietly: nothing on screen says so
    } else L = p.after;
    save();
    sa(L.map(l => [p.name, l]));
  }

  // ================================================================== THE GATE IN THE PARK
  /* STAND-IN */
  function gateLook() {
    const s = S(),
      ground = SNOWY() ? 'snow' : 'grass';
    if (s.solved) {
      return sa(['The iron gate stands open now. Through it, only the park.'], () =>
        qa('The gate, open.', [
          { t: 'Leave it', f: () => (DLG = null) },
          { t: 'Go through', f: () => sa(['You go through. It’s the park on the other side, the same as this side.']) },
        ])
      );
    }
    sa(['An iron gate, the kind a cemetery has, standing by itself on the ' + ground + '. No fence on either side. You could walk round it.', 'Through the bars it is a different evening. The sun is stuck halfway down.'], () =>
      qa('The gate.', [
        { t: 'Leave it', f: () => (DLG = null) },
        { t: 'Walk round it', f: () => sa(['You walk round it. Behind it is the park, the same as ever.', 'From this side, through the bars: the same different evening.']) },
        { t: 'Go through', f: () => enterYard('world') },
      ])
    );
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
  // into the yard: from the gate in the park (world), from the title (tester), or from another draft (start())
  function enterYard(from, kind, lv) {
    DLG = null;
    RUN.from = from || 'world';
    snap();
    const rpg = typeof isRPG === 'function' && isRPG();
    setParty(kind || (rpg ? 'own' : 'alone'), lv || 1);
    RUN.st = 'yard';
    RUN.t = 0;
    RUN.ending = null;
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    setMode('r15a');
    yardIntro();
  }
  // the stories this save has really freed, from the game's own record (G.party.best); none on a new save
  function freedNames() {
    try {
      const B = (G && G.party && G.party.best) || {};
      return Object.keys(B)
        .filter(id => B[id] && B[id].freed > 0 && FOES[id] && !/^r15a_/.test(id))
        .map(id => String(FOES[id].name || '').toUpperCase())
        .sort()
        .filter((n, i, L) => n && L.indexOf(n) === i)
        .slice(0, 2);
    } catch (e) {
      return [];
    }
  }
  /* STAND-IN */
  function yardIntro() {
    RUN.freed = freedNames();
    const named = RUN.freed.length ? ['Except a few, near the front, where somebody has carved a name after all: ' + RUN.freed.join('. ') + '.'] : [];
    sa(
      [
        'Behind the gate it is a different evening. The sun is stuck halfway down, and has been for a long time.',
        'The stones are books, standing on end. No titles. No names.',
        ...named,
        'On every one, an hourglass. Something keeps running past and turning them over.',
        ['THE FLEER', 'Don’t stop! Don’t look down! There’s still time! There’s always more time if you keep moving!'],
        'It carries mirrors. Your face is in every one, a little younger in each.',
        ['THE DOOM', '...Why’d you even come in. Everybody ends up here. Every book closes.'],
        'The two of them are the same size. When one leans in, the other leans back.',
      ],
      () =>
        qa('The yard behind the gate.', [
          { t: 'Leave it', f: () => out('left') },
          { t: 'Stay', f: fight },
        ])
    );
  }
  // every way out ends in the park (or the title, for a tester's throwaway game)
  function out(how) {
    RUN.ending = how;
    RUN.st = 'park';
    RUN.t = 0;
    const s = S();
    if (how === 'left') s.left = (s.left | 0) + 1;
    save();
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    unsnap();
    parkWords(how);
  }
  /* STAND-IN */
  function parkWords(how) {
    const snowy = SNOWY();
    const L =
      how === 'won'
        ? [
            'Out through the gate. City Park, and the same sky as everywhere else.',
            snowy ? 'North across East 8th Avenue, past the trees, the old cemetery lies quiet under the snow. Somebody’s footprints go out to it across the snow, and come back.' : 'North across East 8th Avenue, past the trees, the old cemetery lies quiet. A robin on the lawn is minding its own business.',
            'Somewhere in the park somebody is calling a kid home.',
            'Then your phone buzzes. A friend: “Where’d you go? We’re all at the hill.”',
            'You write back: “On my way.”',
          ]
        : how === 'lost'
          ? ['You come to sitting on a bench in the park, ' + (snowy ? 'snow on your knees' : 'grass on your knees') + '. Somebody’s dog is sniffing your boot. Nothing is lost.', 'The gate is still standing there. It can wait.']
          : ['You turn round and walk back out through the gate. Nobody stops you.', 'The park. Somebody on the swings is yelling about how high they are. Your phone buzzes. A friend: “You coming or what?”'];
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
      if (RUN.ending === 'lost' || RUN.from !== 'world') {
        G.x = HAND.x;
        G.y = HAND.y;
        G.dir = HAND.dir;
      }
      if (!solidM(G.x, G.y)) setMode('walk');
      else {
        G.x = HAND.x;
        G.y = HAND.y;
        setMode('walk');
      }
    } else setMode('title');
  }

  // ================================================================== THE FIGHT
  const FLEER = 'r15a_fleer',
    DOOM = 'r15a_doom';
  const inMine = () => typeof BT !== 'undefined' && BT && BT.F && BT.F.r15a;
  const unit = id => (BT && BT.units ? BT.units.find(u => u.side === 'f' && u.id === id) : null);
  /* STAND-IN */
  const TX = {
    rule1: 'They lean in one at a time. What runs: stop, and look at it. What sits: answer it with a person.',
    rule2: 'Read the stone, not them. Snow on its face: LOOK AT IT. Face clear: answer it.',
    to2: [
      'The runner stops running. The one sitting stands up. They come together at one stone in the middle: a book on end, with nothing written on it.',
      'From both sides at once, the same question: what are you living for?',
    ],
    loud: {
      fleer: ['RUN! There’s still time! There’s always more if you keep moving!', 'Build something with your name on it! Something that lasts!', 'Don’t look down. Don’t look back. Don’t look.', 'Stay young! Stay new! Turn the glass over!'],
      doom: ['Why bother. Everybody ends up here.', 'Every book closes. Yours too.', 'Nothing you do is going to last. So sit.', 'It’s all the same in the end. All of it.'],
      // the turn: their voices tell you the right thing at the wrong time
      snow: ['Don’t look! Just answer! Something big! Quick!', 'Say something they’ll carve! Hurry! Don’t look first!'],
      clear: ['Look at it. Keep looking. There’s nothing else.', 'Look. Look longer. Don’t say anything.'],
    },
    plain: {
      // under the noise, the ordinary world: when the runner leans in, it says stop and look; when the sitter does, people
      fleer: [
        ['your breath', 'You can see your breath. It hangs there, then goes.'],
        ['a crow', 'A crow on the gatepost, looking right at you, not in any hurry at all.'],
        ['the snow', 'It is coming down straight, slow, the big flakes. You could stop and watch it.'],
        ['your boots', 'Your boots are soaked through. You’ve been standing in the same place a while.'],
        ['from the park', 'Somebody rolling down the hill: “LOOK OUT BELOW!” Then laughing.'],
      ],
      doom: [
        ['from the park', 'Through the gate somebody calls: “You okay in there? Holler if you want company.”'],
        ['your pocket', 'Your phone buzzes. Somebody is thinking about you.'],
        ['from the park', 'Somebody is calling a kid in for supper, the way people do when supper is ready.'],
        ['your pocket', 'Your phone, buzzing again. Somebody who knows your number.'],
        ['from the park', 'A kid on the swings: “Watch me! Are you watching? Watch!”'],
      ],
    },
    look: {
      ok1: 'You stop. You look at it straight. A stone, snow on it, evening. The runner stumbles.',
      bad1: 'You look and look. The sitting one looks back. Looking alone isn’t an answer, not to this one.',
      ok2: 'You brush the snow off its face and look. Nothing written there. Not yet.',
      bad2: 'You look at the blank stone until it is all there is. The sitting one nods: see?',
    },
    answerBad1: 'The runner snatches your answer, carves it on a monument and runs off with it. One more thing that has to last.',
    answerBad2: 'You answer without looking, too fast, like a line from a speech. The runner catches it and carves it.',
    answerOk1: 'The sitting one lifts its head.',
    answerOk2: 'The stone stays blank. That’s all right. It isn’t yours yet.',
    // never assumes a home or parents: a friend, a neighbor, an aunt, a cousin, a coach (one picked at random each time)
    call: [
      'You call your friend. “Hey. What’s up?” “Nothing. Just wanted to hear somebody.” “Okay. I’m here. Want to come over?”',
      'You call the neighbor lady who always waves. “Well, hi there! You need anything?” “No. Just saying hi.” “Then hi back. Come by Saturday, I’m baking.”',
      'You call your aunt. She picks up on the second ring. “There you are. Talk to me, kiddo. I’ve got all night.”',
      'You call your cousin. “You okay?” “Sort of.” “Sort of is fine. Stay on the line a while.”',
      'You call your old coach. “Hey, you. Rough day? …Yeah. Those happen. Walk me through it.”',
    ],
    strike: ['You smash an hourglass. Sand everywhere. The runner whoops and turns over another: MORE TIME!', 'You swing at the sitting one. The runner cheers: “Yes! Hit it! Hit everything! Then run!” and runs faster.', 'You hit the stone. Your hand hurts. The runner laughs and carves the dent into a monument.'],
    run: 'You run with it. The stones go by and by. The sun doesn’t move at all.',
    bother: 'You stop bothering. Everything gets heavier, you too.',
    grow: { fleer: 'Nobody stopped it. It turns over every glass in the yard.', doom: 'Nobody answered it. It sinks a little deeper into its stone.' },
  };
  // the commands, as skills (offered only inside this fight)
  const SK = {};
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  function mkSkill(name, extra) {
    const id = 'r15a_' + slug(name);
    if (!SKILLS[id]) SKILLS[id] = Object.assign({ name, tgt: 'self', kind: 'mind', power: 0, anim: 'idle', fx: ['dmg'], desc: '' }, extra || {});
    SK[name] = id;
    return id;
  }
  SKILLS.r15a_leave = { name: 'LEAVE', tgt: 'self', anim: 'idle', quiet: 1, fx: [], desc: 'Walk back out through the gate.' };
  SKILLS.r15a_strike = { name: 'STRIKE', tgt: 'foe', kind: 'phys', aspect: 'force', power: 6, anim: 'attack', fx: ['dmg'], desc: '' };
  mkSkill('LOOK AT IT');
  mkSkill('KEEP RUNNING');
  mkSkill('WHY BOTHER');
  mkSkill('CALL SOMEBODY');
  for (const id of PEOPLE) mkSkill(P[id].cmd);
  /* STAND-IN */
  FOES[FLEER] = {
    name: 'THE FLEER',
    arch: 'THE FEAR OF DEATH, RUNNING',
    boss: 1,
    lv: 1,
    guard: 0,
    art: FLEER,
    bg: 'r15a',
    kind: 'mind',
    m: { hp: 1.0, mag: 0.7, atk: 0.6 },
    weak: [],
    resist: [],
    absorb: [],
    skills: ['r15a_f1', 'r15a_f2'],
    ai: [{ use: 'random' }],
    drops: [],
    intro: ['THE FLEER runs circles round the stones with an armful of hourglasses, turning each one over as it passes.'],
    rule: { tell: TX.rule1 },
    named: 'Not a monster: the wish to be here, running so hard it never is.',
    listen: 'Under the noise, very quietly: “If I stop, I end.”',
    freed: 'The runner sits down.',
    r15: 'fleer',
  };
  FOES[DOOM] = {
    name: 'THE DOOM',
    arch: 'DESPAIR, SITTING',
    boss: 1,
    lv: 1,
    guard: 0,
    art: DOOM,
    bg: 'r15a',
    kind: 'mind',
    m: { hp: 1.0, mag: 0.7, atk: 0.6 },
    weak: [],
    resist: [],
    absorb: [],
    skills: ['r15a_d1', 'r15a_d2'],
    ai: [{ use: 'random' }],
    drops: [],
    intro: ['THE DOOM sits on a stone with its hands hanging between its knees, and doesn’t look up.'],
    rule: null,
    named: 'Not a monster: knowing it ends, with nobody to tell.',
    listen: 'Under the noise, very quietly: “Is anybody coming?”',
    freed: 'The sitting one stands up.',
    r15: 'doom',
  };
  Object.assign(FSKILLS, {
    r15a_f1: { name: 'MORE TIME', line: 'It shoves an hourglass into your hands. “Don’t let it run out!” It runs out.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r15a_f2: { name: 'THE MIRROR', line: 'It holds up a mirror: you, a little younger. “Stay like this!” You can’t. It hurts to try.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r15a_d1: { name: 'WHY BOTHER', line: 'It says it again, quietly. The words weigh more than words should.', kind: 'mind', power: 6, tgt: 'one', fx: ['dmg'] },
    r15a_d2: { name: 'THE WEIGHT', line: 'It doesn’t move. Somehow all of you feel heavier.', kind: 'mind', power: 5, tgt: 'all', fx: ['dmg'] },
  });

  function fight() {
    RUN.st = 'fight';
    // the pair meets the party you bring: its level is theirs (a reader wins at LV1 or LV40)
    try {
      const ids = partyIds(),
        avg = ids.reduce((a, id) => a + (G.party.m[id].lv || 1), 0) / Math.max(1, ids.length),
        lv = Math.max(1, Math.min(60, Math.round(avg)));
      FOES[FLEER].lv = FOES[DOOM].lv = lv;
    } catch (e) {}
    if (typeof MUSIC !== 'undefined') MUSIC.force = null;
    battleStart(
      { foes: [FLEER, DOOM], bg: 'r15a', boss: 1, noEscape: 1, r15a: 1 },
      {
        practice: true,
        ret: 'r15a',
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
    BT.r15 = { m: 1, lean: Math.random() < 0.5 ? 'fleer' : 'doom', streak: 1, snow: 1, ans: 1, said: {}, calls: 0 };
  }
  const pairState = () => BT.r15;
  // somebody different each call, never the same one twice running
  function callLine(R5) {
    let i;
    do i = Math.floor(Math.random() * TX.call.length);
    while (i === R5.lastCall && TX.call.length > 1);
    R5.lastCall = i;
    return TX.call[i];
  }
  // movement one's floor: a foe already down to the middle never leans in while the other still has a way to go
  const atFloor = id => {
    const u = unit(id === 'fleer' ? FLEER : DOOM);
    return !u || u.hp <= u.st.hpMax * 0.6;
  };
  function fixLean() {
    const R5 = pairState(),
      other = R5.lean === 'fleer' ? 'doom' : 'fleer';
    if (R5.m === 1 && atFloor(R5.lean) && !atFloor(other)) {
      R5.lean = other;
      R5.streak = 1;
    }
  }
  // once per round (a round ends on the leaning foe's turn): after a right answer, or on its turn if nobody answered
  function roll() {
    const R5 = pairState();
    if (R5.rolled) return fixLean();
    R5.rolled = 1;
    let to = Math.random() < 0.5 ? 'fleer' : 'doom';
    if (to === R5.lean && R5.streak >= 2) to = to === 'fleer' ? 'doom' : 'fleer';
    R5.streak = to === R5.lean ? R5.streak + 1 : 1;
    R5.lean = to;
    fixLean();
  }
  // the answers in your menu: CALL SOMEBODY always, and one thing somebody in town told you (a different one each turn)
  function answerItems() {
    const s = RUN.sim ? { ans: RUN.simAns || {} } : S();
    const got = PEOPLE.filter(id => s.ans && s.ans[id]);
    const out_ = [{ t: 'CALL SOMEBODY', sk: SK['CALL SOMEBODY'], r15: 'answer', who: 'call' }];
    if (got.length) {
      const id = got[(BT.r15.turnN || 0) % got.length];
      out_.push({ t: P[id].cmd, sk: SK[P[id].cmd], r15: 'answer', who: id });
    }
    return out_;
  }
  function board() {
    const R5 = pairState();
    const loudWho = R5.m === 1 ? R5.lean : R5.snow ? 'fleer' : 'doom';
    const loudLine = R5.m === 1 ? any(TX.loud[R5.lean]) : any(R5.snow ? TX.loud.snow : TX.loud.clear);
    const plain = R5.m === 1 ? any(TX.plain[R5.lean]) : null;
    return { m: R5.m, lean: R5.lean, snow: R5.snow, loudWho, loudLine, plain };
  }
  extend('btMenuOpen', function (next, u) {
    const r = next(u);
    try {
      if (inMine() && BT.menu) {
        BT.r15.turnN = (BT.r15.turnN || 0) + 1;
        fixLean();
        const B0 = board();
        const items = [
          { t: 'STRIKE', sk: 'r15a_strike', r15: 'strike' },
          { t: 'LOOK AT IT', sk: SK['LOOK AT IT'], r15: 'look' },
          { t: 'KEEP RUNNING', sk: SK['KEEP RUNNING'], r15: 'run' },
          { t: 'WHY BOTHER', sk: SK['WHY BOTHER'], r15: 'bother' },
        ].concat(answerItems());
        BT.menu.list = [{ t: 'LEAVE', sk: 'r15a_leave', r15: 'leave' }].concat(shuffle(items));
        BT.menu.i = 1; // never on LEAVE by default, so a stray A doesn't walk you out
        BT.menu.r15 = B0;
        BT.menu.r15t = 0;
        BT.menu.r15open = frame;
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
      if (m.sk === SKILLS.r15a_leave) {
        BT.r15leave = 1;
        BT.menu = null;
        return;
      }
      const r = next(tgts);
      try {
        const q = BT.queue[BT.queue.length - 1];
        if (q) q.r15 = { kind: e.r15, who: e.who, b: m.r15 };
      } catch (e2) {}
      return r;
    }
    return next(tgts);
  });
  // the A that cleared a message doesn't also pick a command
  extend('btMenuUpdate', function (next) {
    const m = BT && BT.menu;
    if (inMine() && m && m.r15open != null && frame - m.r15open < 6 && pressed.a) return;
    return next();
  });
  // a dent in the pull (never to nothing until the end: the two go together)
  function dent(u, n) {
    if (!u) return;
    n = Math.max(1, Math.round(n));
    u.hp = Math.max(1, u.hp - n);
    pop(u, n, '#fff8d0', true);
    u.flash = 8;
    u.shake = 10;
  }
  function feed(u, n) {
    if (!u) return;
    u.hp = Math.min(u.st.hpMax, u.hp + Math.max(1, Math.round(n)));
    u.r15grow = (u.r15grow || 0) + 1;
    pop(u, 'FED', '#e87a5a');
  }
  extend('applyHit', function (next, a) {
    if (!inMine() || !a.u || a.u.side !== 'p' || a.counter) return next(a);
    const R5 = pairState(),
      tag = a.r15 || {},
      b = tag.b || board(),
      F_ = unit(FLEER),
      D_ = unit(DOOM);
    if (!F_ || !D_) return next(a);
    const left = () => (R5.m === 1 ? Math.max(0, F_.hp - F_.st.hpMax * 0.6) + Math.max(0, D_.hp - D_.st.hpMax * 0.6) : F_.hp + D_.hp - 2) + (R5.m === 1 ? 1e6 : 0) + (R5.m === 2 && R5.snow ? 0.5 : 0);
    const before = left();
    const duo = livingParty().length >= 2;
    const piece1 = u => u.st.hpMax / 4.6,
      piece2 = u => u.st.hpMax / 5.2;
    const hurtMe = k => hurt(a.u, Math.max(3, Math.round(a.u.st.hpMax * k * (duo ? 1.2 : 0.7))), b.m === 1 ? unit(b.lean === 'fleer' ? FLEER : DOOM) : F_, '#e87a5a');
    const right = () => {
      R5.ans = 1;
      roll();
    };
    let line = '';
    const kind = tag.kind;
    if (kind === 'strike') {
      // striking always feeds the runner (a fight against the end is its favourite thing)
      hurtMe(0.12);
      feed(F_, piece1(F_) * 0.6);
      line = b.m === 2 ? TX.strike[2] : b.lean === 'doom' ? TX.strike[1] : TX.strike[0];
    } else if (kind === 'run') {
      hurtMe(0.16);
      feed(F_, piece1(F_) * 0.6);
      line = TX.run;
    } else if (kind === 'bother') {
      hurtMe(0.16);
      feed(D_, piece1(D_) * 0.6);
      line = TX.bother;
    } else if (kind === 'look') {
      if (b.m === 1 && b.lean === 'fleer') {
        dent(F_, piece1(F_));
        healUnit(a.u, Math.round(a.u.st.hpMax * 0.08));
        line = TX.look.ok1;
        right();
      } else if (b.m === 1) {
        hurtMe(0.14);
        feed(D_, piece1(D_) * 0.5);
        line = TX.look.bad1;
      } else if (b.snow) {
        R5.snow = 0;
        dent(F_, 2);
        dent(D_, 2);
        line = TX.look.ok2;
        R5.ans = 1;
      } else {
        hurtMe(0.14);
        feed(D_, piece2(D_) * 0.5);
        line = TX.look.bad2;
      }
    } else if (kind === 'answer') {
      const who = tag.who,
        said = who === 'call' ? callLine(R5) : P[who] ? P[who].fight : callLine(R5);
      const ok = b.m === 1 ? b.lean === 'doom' : !b.snow;
      if (ok) {
        const extra = who !== 'call' ? 1.25 : 1; // what somebody told you to your face carries a little further
        if (b.m === 1) {
          dent(D_, piece1(D_) * extra);
          line = said + ' ' + TX.answerOk1;
          right();
        } else {
          dent(F_, piece2(F_) * extra);
          dent(D_, piece2(D_) * extra);
          line = said + ' ' + TX.answerOk2;
          R5.ans = 1;
          R5.snow = Math.random() < 0.55 ? 1 : 0; // sometimes the snow comes back; sometimes it takes more than one answer
        }
        healUnit(a.u, Math.round(a.u.st.hpMax * (who !== 'call' ? 0.16 : 0.1)));
      } else {
        hurtMe(0.14);
        feed(F_, piece1(F_) * 0.5);
        line = b.m === 1 ? TX.answerBad1 : TX.answerBad2;
      }
    }
    if (line) bmsg(line);
    progress();
    const moved = left() < before || R5.m === 2 && before >= 1e6;
    R5.flat = moved ? 0 : (R5.flat || 0) + 1;
    R5.flatMax = Math.max(R5.flatMax || 0, R5.flat);
    RUN.flatMax = R5.flatMax;
  });
  // movement one ends when both have come down to the middle; movement two when both are down to nothing
  function progress() {
    const R5 = pairState(),
      F_ = unit(FLEER),
      D_ = unit(DOOM);
    if (!F_ || !D_) return;
    if (R5.m === 1 && F_.hp <= F_.st.hpMax * 0.6 && D_.hp <= D_.st.hpMax * 0.6) {
      R5.m = 2;
      R5.snow = 1;
      R5.ans = 1;
      for (const l of TX.to2) bmsg(l);
      bmsg('RULE: ' + TX.rule2);
      return;
    }
    if (R5.m === 2 && F_.hp <= 1 && D_.hp <= 1) {
      R5.done = 1;
      F_.understood = D_.understood = 1;
      freeFoe(F_);
      freeFoe(D_);
    }
  }
  // the foes' turns: only the one leaning in acts (the other leans back); an unanswered lean grows
  extend('foeChoose', function (next, u) {
    if (!inMine() || !u.f || !u.f.r15) return next(u);
    const R5 = pairState();
    const loud = R5.m === 1 ? R5.lean : R5.snow ? 'fleer' : 'doom';
    if (u.f.r15 !== loud || R5.done) return null;
    u.turn++;
    if (!R5.ans && u.turn > 1) {
      bmsg(TX.grow[loud]);
      u.hp = Math.min(u.st.hpMax, u.hp + Math.round(u.st.hpMax / 12));
      u.r15grow = (u.r15grow || 0) + 1;
    }
    R5.ans = 0;
    const solo = livingParty().length < 2,
      g = Math.min(solo ? 3 : 6, u.r15grow || 0);
    const ids = loud === 'fleer' ? ['r15a_f1', 'r15a_f2'] : u.turn % 3 === 0 ? ['r15a_d2'] : ['r15a_d1'];
    const sid = any(ids),
      base = FSKILLS[sid];
    const sk = Object.assign({}, base, { power: base.power + g - (solo ? 1 : 0) });
    if (R5.m === 1) roll();
    R5.rolled = 0; // the round ends here
    return { u, sk, sid, tgts: foeTargets(u, sk) };
  });
  extend('battleWon', function (next) {
    if (!inMine()) return next();
    BT.phase = 'r15brk';
    BT.endT = 0;
    if (typeof SND !== 'undefined') SND.play('free');
  });
  extendMethod(MODES.battle, 'update', function (next) {
    const B = BT;
    if (B && B.F && B.F.r15a && B.phase === 'r15brk') {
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
    if (B && B.F && B.F.r15a && B.r15leave) return leaveFight();
    if (B && B.F && B.F.r15a && B.menu) B.menu.r15t = (B.menu.r15t || 0) + 1;
    return next.call(this);
  });
  function leaveFight() {
    BT = null;
    if (typeof SND !== 'undefined' && SND.resume) SND.resume();
    if (RUN.sim) return (RUN.simEnd = 'left');
    partyRestore();
    setMode('r15a');
    out('left');
  }
  function won() {
    BT = null;
    if (typeof SND !== 'undefined' && SND.resume) SND.resume();
    if (RUN.sim) return (RUN.simEnd = 'won');
    partyRestore();
    RUN.st = 'after';
    RUN.t = 0;
    setMode('r15a');
    integrate();
  }
  /* STAND-IN */
  const CARD = 'Make them afraid of the end, and they will build anything I ask. Make them sure it doesn’t matter, and they won’t stop me building.';
  function integrate() {
    if (typeof MUSIC !== 'undefined') MUSIC.force = 'dream';
    RUN.afterDLG = null;
    sa(
      [
        'The runner stops. It has been running so long it doesn’t know how to stand still. It sets the hourglasses down in the snow one by one, on their sides.',
        ['THE FLEER', 'If I stop, I end.'],
        'The sitting one stands up.',
        ['THE DOOM', 'You do. So do I. So does everybody.'],
        'The one who ran sits down on a book. The one who sat holds out a hand to it, and stays.',
        'The stuck sun finishes going down, the way it is supposed to: once.',
        'The stones were books standing on end. They close, one after another, the way a book closes when somebody has finished it.',
        'The two of them go out through the gate ahead of you, side by side. In the park they are two long shadows, and then not even that.',
        'Where the tallest monument stood, something is left on the snow: a card, written in a tall slanting hand.',
      ],
      () => {
        RUN.afterDLG = null;
        const s = S();
        s.solved = 1;
        save();
        qa('A card on the snow.', [
          { t: 'Leave it', f: () => out('won') },
          {
            t: 'Read it',
            f: () => {
              s.card = 1;
              save();
              for (const f of listeners.note)
                try {
                  f(CARD);
                } catch (e) {}
              sa([['A CARD, IN A TALL SLANTING HAND', CARD], 'You put it in your pocket. Somebody ought to see this.'], () => out('won'));
            },
          },
        ]);
      }
    );
  }

  // ---------- the battlefield: the voice that leans in, the plain world under it, the stone ----------
  const lastBoard = () => (BT && BT.menu && BT.menu.r15) || (BT && BT.r15 ? board0() : null);
  let B0cache = null,
    B0key = '';
  function board0() {
    const R5 = BT.r15,
      k = R5.m + R5.lean + R5.snow;
    if (k !== B0key) {
      B0key = k;
      B0cache = board();
    }
    return B0cache;
  }
  if (typeof drawTurnOrder === 'function')
    extend('drawTurnOrder', function (next) {
      if (!inMine() || !BT.r15) return next();
      const R5 = BT.r15,
        loud = R5.m === 1 ? (lastBoard() || R5).lean : R5.snow ? 'fleer' : 'doom',
        quiet = unit(loud === 'fleer' ? DOOM : FLEER),
        was = quiet ? quiet.freed : null;
      if (quiet && !R5.done) quiet.freed = 1; // drawn as if absent, for the bar only (restored at once)
      try {
        return next();
      } finally {
        if (quiet) quiet.freed = was;
      }
    });
  extend('foePos', function (next, u) {
    const r = next(u);
    if (!inMine() || !u || !u.f || !u.f.r15 || !BT.r15) return r;
    const R5 = BT.r15,
      fl = u.f.r15 === 'fleer';
    if (R5.m === 2) return fl ? [228, 132] : [342, 134];
    const lean = (lastBoard() || R5).lean,
      inn = lean === u.f.r15;
    return fl ? [inn ? 226 : 242, 132] : [inn ? 322 : 338, 134];
  });
  extend('btDraw', function (next) {
    next();
    if (!inMine() || !BT.r15 || BT.phase !== 'run') return;
    try {
      drawBoard();
    } catch (e) {
      note(e);
    }
  });
  function drawBoard() {
    const R5 = BT.r15,
      b = lastBoard() || board(),
      m = BT.menu,
      t = (m && m.r15t) || BT.t;
    const hits = (BT.r15hit = []);
    // the rule, plainly, at the top left
    const rl = R5.m === 1 ? 'LOOK AT WHAT RUNS · ANSWER WHAT SITS' : 'READ THE STONE, NOT THEM';
    ctx.font = SMALL;
    const rw = Math.ceil(ctx.measureText(rl).width) + 10;
    R(3, 3, rw, 12, K);
    R(4, 4, rw - 2, 10, '#1e2230');
    txt(rl, 8, 6, '#d8e4ff', 'left', SMALL);
    // the stone (movement two), between them and in front
    if (R5.m === 2) {
      const sx = 270,
        sy = 98;
      R(sx - 1, sy - 1, 30, 40, K);
      R(sx, sy, 28, 38, '#5a4a3a');
      R(sx, sy, 28, 3, '#7a6a52');
      R(sx + 3, sy + 4, 22, 32, b.snow ? '#eef2f8' : '#8a7c68');
      if (b.snow) {
        R(sx + 3, sy + 30, 22, 6, '#c8d4e4');
        R(sx + 5, sy + 8, 6, 1, '#c8d4e4');
        R(sx + 14, sy + 16, 8, 1, '#c8d4e4');
        R(sx - 1, sy - 3, 30, 3, '#f8fbff');
      } else {
        R(sx + 3, sy + 4, 22, 1, '#a09078');
        R(sx + 24, sy + 4, 1, 32, '#6a5c4a');
      }
      const lab = b.snow ? 'SNOW ON ITS FACE' : 'ITS FACE, CLEAR';
      ctx.font = SMALL;
      const lw = Math.ceil(ctx.measureText(lab).width) + 8,
        lx = Math.round(sx + 14 - lw / 2),
        ly = sy + 42;
      R(lx - 1, ly - 1, lw + 2, 12, K);
      R(lx, ly, lw, 10, b.snow ? '#2a3a5a' : '#3a3428');
      txt(lab, lx + 4, ly + 2, b.snow ? '#e8f0ff' : '#f0e8d0', 'left', SMALL);
      hits.push({ x: sx - 4, y: sy - 4, w: 36, h: 60, kind: b.snow ? 'look' : 'answer' });
    }
    if (!m || m.lvl !== 'cmd' || BT.msg) return;
    // the loud voice: top right, restless
    const fl = b.loudWho === 'fleer',
      col = fl ? ['#f0c060', '#4a3010'] : ['#a8a8c8', '#22222e'];
    const bw = 186,
      bx = 4 + ((t >>> 2) % 6 === 0 && fl ? 1 : 0),
      by = 18;
    const L = wrap(b.loudLine, bw - 8, SMALL).slice(0, 3),
      bh = 12 + L.length * 8;
    R(bx, by, bw, bh, K);
    R(bx + 1, by + 1, bw - 2, bh - 2, col[1]);
    R(bx + 1, by + bh - 2, bw - 2, 1, col[0]);
    txt(b.m === 1 ? (fl ? 'THE FLEER · RUNNING' : 'THE DOOM · SITTING') : fl ? 'THE FLEER' : 'THE DOOM', bx + 4, by + 3, col[0], 'left', SMALL);
    L.forEach((l, k) => txt(l, bx + 4, by + 11 + k * 8, '#ffffff', 'left', SMALL));
    hits.push({ x: bx, y: by, w: bw, h: bh, kind: fl ? 'run' : 'bother' });
    // the plain world under it (movement one): no colour, no hurry
    if (b.plain) {
      const tall = typeof btTall === 'function' && btTall();
      const [who, line] = b.plain;
      if (tall) {
        const ly = FH + 98,
          x = 146,
          w = SW - x - 6,
          y = ly + 46,
          L2 = wrap(line, w - 12, FONT).slice(0, 7),
          ph = 16 + L2.length * 12;
        R(x, y, w, ph, '#0c0c10');
        txt(who, x + 6, y + 4, '#a0a0a0', 'left', SMALL);
        L2.forEach((l, k) => txt(l, x + 6, y + 14 + k * 12, '#f0f0f0', 'left', FONT));
        hits.unshift({ x, y, w, h: ph, kind: b.lean === 'fleer' ? 'look' : 'answer' });
      } else {
        const px0 = 132,
          L2 = wrap(line, SW - px0 - 16, FONT).slice(0, 3),
          ph = 14 + L2.length * 11,
          py = FH - (pcfg().order ? 17 : 3) - ph;
        R(px0, py, SW - px0 - 4, ph, '#0c0c10');
        txt(who, px0 + 6, py + 3, '#a0a0a0', 'left', SMALL);
        L2.forEach((l, k) => txt(l, px0 + 6, py + 12 + k * 11, '#f0f0f0', 'left', FONT));
        hits.unshift({ x: px0, y: py, w: SW - px0 - 4, h: ph, kind: b.lean === 'fleer' ? 'look' : 'answer' });
      }
    }
  }
  // taps: the plain world picks what it asks for; the loud voice picks what it pushes; the stone, what it shows
  cv.addEventListener('pointerdown', e => {
    try {
      if (mode !== 'battle' || !inMine()) return;
      const B = BT,
        m = B.menu;
      if (!m || m.lvl !== 'cmd' || !m.r15 || B.phase !== 'run' || B.msg || B.msgs.length || B.act || B.queue.length) return;
      const r = cv.getBoundingClientRect(),
        x = ((e.clientX - r.left) / r.width) * SW,
        y = ((e.clientY - r.top) / r.height) * SH;
      for (const h of B.r15hit || []) {
        if (x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h) {
          const i = m.list.findIndex(it => it.r15 === h.kind);
          if (i > 0) m.i = i;
          return;
        }
      }
    } catch (e2) {}
  });

  // ================================================================== ART (code only: whole pixels, 1 px ink, flat tones)
  // drawn on a design grid and set down at scale k (whole pixels: every fill snaps to the smaller grid before the ink pass)
  function paint(W0, H0, fn, k) {
    k = k || 1;
    const W = Math.round(W0 * k),
      H = Math.round(H0 * k);
    const px = new Array(W * H).fill(null);
    const put = (x, y, c) => {
      if (x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
    };
    const set = (x, y, c) => put(Math.floor(x * k), Math.floor(y * k), c);
    const fill = (x, y, w, h, c) => {
      const x0 = Math.floor(x * k),
        y0 = Math.floor(y * k),
        x1 = Math.max(x0 + 1, Math.floor((x + w) * k)),
        y1 = Math.max(y0 + 1, Math.floor((y + h) * k));
      for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) put(i, j, c);
    };
    const disc = (cx, cy, r, c) => {
      const R0 = Math.max(1, Math.round(r * k)),
        X = Math.round(cx * k),
        Y = Math.round(cy * k);
      for (let y = -R0; y <= R0; y++) for (let x = -R0; x <= R0; x++) if (x * x + y * y <= R0 * R0 + R0 * 0.6) put(X + x, Y + y, c);
    };
    const get = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? null : px[y * W + x]);
    fn({ set, fill, disc, get, W: W0, H: H0 });
    // the outline pass: 1 px ink round everything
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
  const GLD = ['#8a6420', '#d0a040', '#f8e080'],
    SND_ = ['#a8844a', '#d8b878', '#f0dca8'],
    SLV = ['#5a6a7a', '#9aaabb', '#dfeaf4'],
    GRY = ['#3a3c4c', '#5c5e70', '#8a8ca0'],
    BRN = ['#3a2a1e', '#5a4430', '#7a6048'],
    SNW = ['#b8c4d8', '#dce4f0', '#f8fbff'];
  // THE FLEER: a runner with an hourglass for a body and a mirror for a face, a laurel round it, arms full, mid-stride
  function paintFleer() {
    return paint(56, 66, ({ fill, set, disc }) => {
      // the trailing legs, mid-stride (facing left, toward the party)
      for (let i = 0; i < 12; i++) {
        fill(26 - Math.round(i * 0.7), 44 + i, 3, 1, '#2a2a3a'); // front leg reaching
        fill(31 + Math.round(i * 0.9), 44 + i, 3, 1, '#3a3a4c'); // back leg pushing off
      }
      fill(16, 56, 6, 2, '#1e1e2a');
      fill(41, 55, 6, 2, '#2a2a38');
      // the hourglass body: two glass bulbs in a gold frame, sand running
      fill(19, 20, 18, 2, GLD[1]);
      fill(19, 20, 18, 1, GLD[2]);
      fill(19, 42, 18, 2, GLD[1]);
      fill(19, 44, 18, 1, GLD[0]);
      fill(19, 22, 2, 20, GLD[0]);
      fill(35, 22, 2, 20, GLD[1]);
      for (let y = 22; y < 42; y++) {
        const h = y < 32 ? 32 - y : y - 31,
          w = Math.min(12, 2 + Math.round(h * 1.2));
        fill(28 - (w >> 1), y, w, 1, SLV[2]);
      }
      for (let y = 24; y < 31; y++) {
        const w = Math.max(1, Math.round((31 - y) * 1.1));
        fill(28 - (w >> 1), y, w, 1, SND_[1]); // the top bulb nearly empty
      }
      fill(28, 31, 1, 6, SND_[2]); // the thread of sand
      for (let y = 37; y < 42; y++) {
        const w = 4 + (y - 37) * 2;
        fill(28 - (w >> 1), y, w, 1, y === 37 ? SND_[2] : SND_[1]);
      }
      fill(23, 41, 10, 1, SND_[0]);
      // the mirror face, oval, stepped, with your face in it (two eyes, small)
      disc(28, 11, 7, SLV[1]);
      disc(27, 10, 5, SLV[2]);
      fill(25, 9, 1, 2, '#3a3a4c');
      fill(29, 9, 1, 2, '#3a3a4c');
      fill(26, 13, 3, 1, '#b07a5a');
      fill(23, 6, 2, 1, '#ffffff');
      // a gold laurel round the mirror: a monument to itself
      for (const [x, y] of [[20, 9], [20, 12], [21, 15], [35, 9], [35, 12], [34, 15], [22, 5], [33, 5]]) fill(x, y, 2, 2, GLD[2]);
      // arms: one flung forward with a hand mirror, one back with another hourglass
      for (let i = 0; i < 9; i++) fill(18 - i, 24 + (i >> 1), 2, 1, '#2a2a3a');
      disc(7, 30, 3, SLV[1]);
      set(6, 29, '#ffffff');
      fill(8, 33, 1, 3, GLD[0]);
      for (let i = 0; i < 9; i++) fill(37 + i, 23 + (i >> 1), 2, 1, '#3a3a4c');
      fill(45, 22, 7, 2, GLD[1]);
      fill(45, 32, 7, 2, GLD[1]);
      for (let y = 24; y < 32; y++) fill(46 + Math.abs(28 - y) / 2, y, Math.max(1, 6 - Math.abs(28 - y)), 1, y < 28 ? SND_[2] : SND_[1]);
      // speed lines behind it (it never stops)
      for (const [x, y, w] of [[42, 40, 10], [44, 46, 8], [46, 52, 7], [40, 17, 9]]) fill(x, y, w, 2, '#7a6aa0');
    }, 0.75);
  }
  // THE DOOM: a heavy hooded figure sitting on a closed book on end, head down, hands hanging, snow on its shoulders
  function paintDoom() {
    return paint(62, 66, ({ fill, disc }) => {
      // the book-stone it sits on
      fill(14, 46, 34, 20, BRN[1]);
      fill(14, 46, 34, 2, BRN[2]);
      fill(15, 49, 3, 16, BRN[0]); // the spine edge
      fill(44, 49, 3, 16, '#e0d4b4'); // page edges
      for (let y = 50; y < 64; y += 3) fill(44, y, 3, 1, '#b8a888');
      // the body: a great slumped cloak
      for (let y = 14; y < 48; y++) {
        const w = Math.min(40, 18 + Math.round((y - 14) * 0.9));
        fill(31 - (w >> 1), y, w, 1, y < 30 ? GRY[1] : GRY[0]);
      }
      for (let y = 30; y < 48; y++) fill(31 - Math.min(20, 18 + Math.round((y - 14) * 0.9)) / 2 + 2, y, 2, 1, GRY[1]);
      // the hood, bowed forward: you see the top of it, a dark opening low down
      disc(31, 14, 9, GRY[1]);
      disc(30, 13, 7, GRY[2]);
      fill(26, 19, 10, 4, '#14141c');
      // knees and the hands hanging between them
      fill(16, 40, 12, 6, GRY[1]);
      fill(34, 40, 12, 6, GRY[1]);
      fill(16, 40, 12, 1, GRY[2]);
      fill(34, 40, 12, 1, GRY[2]);
      fill(27, 42, 3, 8, GRY[2]);
      fill(32, 42, 3, 8, GRY[2]);
      fill(27, 50, 3, 2, '#9a9aa8');
      fill(32, 50, 3, 2, '#9a9aa8');
      // snow settled on the shoulders and hood (it has been here a long time)
      fill(23, 6, 14, 2, SNW[2]);
      fill(12, 26, 8, 2, SNW[1]);
      fill(42, 26, 8, 2, SNW[1]);
      fill(13, 26, 6, 1, SNW[2]);
      fill(43, 26, 6, 1, SNW[2]);
      // the feet, flat on the ground
      fill(18, 62, 8, 4, '#2a2a36');
      fill(36, 62, 8, 4, '#2a2a36');
    }, 0.75);
  }
  // the ending's poses (same ink, same tones): the runner sat down on a book, hourglass on its side in its lap
  function paintFleerSit() {
    return paint(56, 66, ({ fill, set, disc }) => {
      fill(12, 50, 34, 14, BRN[1]);
      fill(12, 50, 34, 2, BRN[2]);
      fill(42, 52, 3, 12, '#e0d4b4');
      fill(19, 24, 18, 2, GLD[1]);
      fill(19, 44, 18, 2, GLD[1]);
      fill(19, 26, 2, 18, GLD[0]);
      fill(35, 26, 2, 18, GLD[1]);
      for (let y = 26; y < 44; y++) {
        const h = y < 35 ? 35 - y : y - 34,
          w = Math.min(12, 2 + Math.round(h * 1.2));
        fill(28 - (w >> 1), y, w, 1, SLV[2]);
      }
      for (let y = 38; y < 44; y++) fill(28 - (y - 36), y, (y - 36) * 2, 1, SND_[1]); // the sand has all run down, and that's all right
      disc(28, 15, 7, SLV[1]);
      disc(27, 14, 5, SLV[2]);
      fill(25, 13, 1, 2, '#3a3a4c');
      fill(29, 13, 1, 2, '#3a3a4c');
      fill(26, 17, 3, 1, '#b07a5a');
      // thighs forward, shins down: sitting
      fill(20, 46, 16, 3, '#2a2a3a');
      fill(20, 49, 3, 12, '#2a2a3a');
      fill(33, 49, 3, 12, '#2a2a3a');
      fill(17, 61, 7, 2, '#1e1e2a');
      fill(32, 61, 7, 2, '#1e1e2a');
      // hands in the lap round one hourglass, laid on its side
      fill(16, 30, 3, 14, '#2a2a3a');
      fill(37, 30, 3, 14, '#2a2a3a');
      fill(22, 41, 12, 5, GLD[0]);
      fill(24, 42, 8, 3, SND_[1]);
    }, 0.75);
  }
  // the one who sat, standing: hood up, face turned out (a dark opening, no features), arms at its sides
  function paintDoomUp() {
    return paint(62, 76, ({ fill, disc }) => {
      for (let y = 18; y < 70; y++) {
        const w = Math.min(30, 16 + Math.round((y - 18) * 0.35));
        fill(31 - (w >> 1), y, w, 1, y < 40 ? GRY[1] : GRY[0]);
      }
      fill(31 - 9, 40, 3, 30, GRY[1]);
      disc(31, 12, 8, GRY[1]);
      disc(30, 11, 6, GRY[2]);
      fill(26, 10, 10, 8, '#14141c');
      fill(14, 30, 4, 26, GRY[1]);
      fill(44, 30, 4, 26, GRY[1]);
      fill(14, 56, 4, 3, '#9a9aa8');
      fill(44, 56, 4, 3, '#9a9aa8');
      fill(23, 4, 14, 2, SNW[2]);
      fill(18, 22, 6, 2, SNW[1]);
      fill(38, 22, 6, 2, SNW[1]);
      fill(22, 70, 8, 4, '#2a2a36');
      fill(32, 70, 8, 4, '#2a2a36');
      // its book, standing beside it now, closed
      fill(50, 52, 10, 22, BRN[1]);
      fill(50, 52, 10, 2, BRN[2]);
      fill(57, 54, 2, 20, '#e0d4b4');
    }, 0.75);
  }
  const ART = {};
  try {
    const reg = (id, c) => {
      const im = new Image();
      im.src = c.toDataURL('image/png');
      BIMG.foe[id] = im;
      return im;
    };
    ART.fleer = reg(FLEER, paintFleer());
    ART.doom = reg(DOOM, paintDoom());
    const im = c => {
      const x = new Image();
      x.src = c.toDataURL('image/png');
      return x;
    };
    ART.fleerSit = im(paintFleerSit());
    ART.doomUp = im(paintDoomUp());
  } catch (e) {
    note(e);
  }
  // the yard: a dusk that never ends, rows of closed books on end, an hourglass on each, a monument to nobody in particular
  function paintYard(c, w, h, hz, settled) {
    const g = c.getContext('2d');
    const r = (x, y, ww, hh, col) => {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(ww), Math.round(hh));
    };
    const bands = settled ? ['#0e1430', '#141c3c', '#1c2448', '#242c52', '#2e3458'] : ['#2a1e3a', '#3e2448', '#5a2c4a', '#8a3c44', '#c0603a'];
    const bh = Math.ceil(hz / bands.length);
    bands.forEach((col, i) => r(0, i * bh, w, bh, col));
    if (settled) {
      for (let i = 0; i < 40; i++) {
        const hh = hash(i, 515) >>> 0;
        r(hh % w, (hh >>> 9) % Math.max(1, hz - 10), 1, 1, i % 5 ? '#c8d0f0' : '#ffffff');
      }
    } else {
      // the sun, stuck halfway down: a half disc on the horizon, stepped
      const cx = Math.round(w * 0.42);
      for (let y = -22; y <= 0; y++) {
        const ww = Math.round(Math.sqrt(22 * 22 - y * y));
        r(cx - ww, hz + y, ww * 2, 1, y < -15 ? '#e88a4a' : y < -7 ? '#f0a858' : '#f8d078');
      }
    }
    // the ground, violet snow in three flat tones
    r(0, hz, w, h - hz, settled ? '#3a3e58' : '#6a6478');
    r(0, hz, w, 2, settled ? '#4a4e6a' : '#8a849a');
    for (let y = hz + 14; y < h; y += 22) r(0, y, w, 1, settled ? '#343850' : '#5e586c');
    // a tall monument at the back right: an obelisk to itself (gone, once it's over)
    if (!settled) {
      const ox = Math.round(w * 0.07);
      r(ox - 1, hz - 66, 14, 66, K);
      r(ox, hz - 64, 12, 64, '#8a8496');
      r(ox, hz - 64, 4, 64, '#aaa4b6');
      for (let k = 0; k < 6; k++) r(ox + 6 - k, hz - 70 + k, 1 + k * 2 - 6 + 6, 1, '#8a8496');
      r(ox - 4, hz - 4, 20, 4, '#5e586c');
    }
    // rows of books on end: far rows small, near rows bigger; never a title, never a name
    const cols = ['#5a3a3a', '#3a4a5a', '#4a5a3a', '#5a4a3a', '#4a3a5a', '#3a3a3a'];
    const rows = [
      [hz + 4, 6, 9, 15],
      [hz + 18, 9, 13, 26],
      [hz + 36, 12, 18, 38],
    ];
    rows.forEach(([y, bw, bh2, step], ri) => {
      for (let x = (ri * 7) % step; x < w; x += step) {
        const hh = hash(x, ri * 31 + 3) >>> 0;
        if (hh % 5 === 0) continue;
        if (h === FH && ri === 2 && x < 160) continue; // in battle, nothing stands in front of the party's feet
        const col = cols[hh % cols.length],
          top = y - (settled ? Math.round(bh2 * 0.35) : bh2);
        const H2 = settled ? Math.round(bh2 * 0.35) : bh2;
        r(x - 1, top - 1, bw + 2, H2 + 2, K);
        r(x, top, bw, H2, col);
        r(x, top, bw, 1, SNW[1]);
        r(x + bw - 2, top + 1, 1, H2 - 1, '#d8ccb0'); // page edges on one side
        if (!settled) {
          // the hourglass on top (two tiny triangles in a gold frame)
          const hx = x + (bw >> 1) - 2;
          r(hx, top - 6, 5, 1, GLD[1]);
          r(hx + 1, top - 5, 3, 1, SNW[2]);
          r(hx + 2, top - 4, 1, 1, SND_[2]);
          r(hx + 1, top - 3, 3, 1, SND_[1]);
          r(hx, top - 2, 5, 1, GLD[1]);
          if (hh % 7 === 1) {
            // a mirror leaning on it, catching the sun
            r(x + bw + 1, top + 2, 4, 6, K);
            r(x + bw + 2, top + 3, 2, 4, '#c8e0f0');
          }
        } else if (hh % 3 === 0) {
          // the hourglasses, laid on their sides in the snow
          r(x + bw + 1, y - 3, 5, 3, GLD[0]);
          r(x + bw + 2, y - 2, 3, 1, SND_[1]);
        }
      }
    });
  }
  const BG = {};
  try {
    for (const k of ['run', 'set']) {
      const c = document.createElement('canvas');
      c.width = SW;
      c.height = FH;
      paintYard(c, SW, FH, 96, k === 'set');
      BG[k] = c;
    }
  } catch (e) {
    note(e);
  }
  extend('bgDraw', function (next, kind) {
    if (kind !== 'r15a') return next(kind);
    if (BG.run) ctx.drawImage(BG.run, 0, 0);
    // snow, falling the same in both worlds
    const t = BT ? BT.t : frame;
    for (let i = 0; i < 18; i++) {
      const hh = hash(i, 77) >>> 0,
        x = (hh % SW) + Math.round(Math.sin(t / 40 + i) * 3),
        y = (((hh >>> 8) % FH) + Math.floor(t / 3)) % FH;
      R(x, y, 2, 2, '#f8fbff');
    }
  });

  // ---------- the mode: the yard's intro, the ending in the yard, and the park handed back ----------
  let YARD = {};
  function yardCanvas(settled) {
    const k = settled ? 'set' : 'run';
    if (!YARD[k] || YARD[k].height !== SH) {
      const c = document.createElement('canvas');
      c.width = SW;
      c.height = SH;
      paintYard(c, SW, SH, Math.round(SH * 0.46), settled);
      YARD[k] = c;
    }
    return YARD[k];
  }
  const isAfterDLG = () => DLG && DLG.lines && DLG.lines[0] && /^The runner stops\./.test(DLG.lines[0][1]);
  const blit = (im, x, y) => im && im.complete && im.naturalWidth && ctx.drawImage(im, Math.round(x), Math.round(y), im.naturalWidth * 2, im.naturalHeight * 2);
  function drawYard() {
    // in the ending, the lines decide the picture: the pair turning (0-1), changed places (2-6), the sun gone (5 on), gone out (7 on)
    const i = RUN.st === 'after' ? (isAfterDLG() ? DLG.i : 99) : -1;
    const settled = i >= 5;
    ctx.drawImage(yardCanvas(settled), 0, 0);
    const hz = Math.round(SH * 0.46);
    // near the front, the stories this save has freed (folded in from the rival draft), by name only, in no ranked order
    (RUN.freed || []).forEach((n, k) => {
      const w = 74,
        x = 112 + k * 84,
        y = hz - 44,
        L = wrap(n, w - 8, SMALL).slice(0, 2),
        hgt = settled ? 18 : 44;
      R(x - 1, y + 44 - hgt - 1, w + 2, hgt + 1, K);
      R(x, y + 44 - hgt, w, hgt, '#5a4a3a');
      R(x, y + 44 - hgt, w, 2, '#7a6a52');
      R(x + w - 4, y + 44 - hgt + 2, 2, hgt - 2, '#d8ccb0');
      if (!settled) {
        R(x + 3, y + 4, w - 10, 36, '#8a7c68');
        L.forEach((l, j) => txt(l, x + (w - 4) / 2, y + (L.length > 1 ? 12 : 17) + j * 9, '#f0e8d0', 'center', SMALL));
      }
    });
    if (i < 0) {
      // the pair, in the yard: the runner circling, the one on its stone
      const ph = (RUN.t % 240) / 240,
        fx = Math.round(60 + Math.sin(ph * Math.PI * 2) * 40);
      blit(ART.fleer, fx, hz - 30);
      blit(ART.doom, SW - 122, hz - 22);
    } else if (i < 2) {
      blit(ART.fleer, 96, hz - 30);
      blit(ART.doom, SW - 150, hz - 22);
    } else if (i < 7) {
      blit(ART.fleerSit, 104, hz - 20);
      blit(ART.doomUp, SW - 160, hz - 40);
    }
    for (let i = 0; i < 24; i++) {
      const hh = hash(i, 91) >>> 0,
        x = (hh % SW) + Math.round(Math.sin(RUN.t / 40 + i) * 3),
        y = (((hh >>> 8) % SH) + Math.floor(RUN.t / 3)) % SH;
      R(x, y, 2, 2, '#f8fbff');
    }
  }
  // the park, handed back: looking north from the path, over East 8th Avenue to the old cemetery, quiet (stage 1, true)
  function pine(x, base, hgt, snowy, dark) {
    const tiers = Math.max(3, Math.round(hgt / 9));
    R(x - 2, base - 6, 4, 6, '#4a3424');
    for (let k = 0; k < tiers; k++) {
      const y = base - 6 - Math.round(((k + 1) * (hgt - 6)) / tiers),
        ww = Math.max(3, Math.round((hgt * 0.55 * (tiers - k)) / tiers)),
        th = Math.round((hgt - 6) / tiers) + 3;
      R(x - ww - 1, y - 1, ww * 2 + 2, th + 1, K);
      R(x - ww, y, ww * 2, th - 1, dark ? '#1e3a2a' : '#2e5a3a');
      R(x - ww, y + th - 3, ww * 2, 1, dark ? '#16301e' : '#24482e');
      if (snowy) R(x - ww + 1, y, ww * 2 - 2, 2, SNW[2]);
    }
  }
  function bareTree(x, base, hgt) {
    R(x - 1, base - hgt, 3, hgt, '#3a2a1e');
    R(x - 1, base - hgt, 1, hgt, '#5a4430');
    for (let k = 0; k < 5; k++) {
      const y = base - hgt + 4 + k * Math.round(hgt / 7),
        len = 6 + ((k * 5) % 9),
        dir = k % 2 ? 1 : -1;
      for (let i = 0; i < len; i++) R(x + dir * (i + 1), y - (i >> 1), 1, 1, '#3a2a1e');
    }
  }
  function drawPark() {
    const snowy = SNOWY(),
      w = SW,
      h = SH,
      t = RUN.t;
    const sky = snowy ? ['#8e9ab2', '#9eaac0', '#b0bccf'] : ['#6e96c4', '#84a8d0', '#9cbcdc'];
    R(0, 0, w, 34, sky[0]);
    R(0, 34, w, 28, sky[1]);
    R(0, 62, w, 30, sky[2]);
    // the far treeline behind the cemetery: pines and bare trees, dark against the sky
    for (let x = -4; x < w + 10; x += 17) {
      const hh = hash(x, 12) >>> 0;
      if (hh % 3 === 0) bareTree(x + 6, 80, 22 + (hh % 10));
      else pine(x + 8, 80, 20 + (hh % 14), snowy, true);
    }
    // the cemetery, farther back: its stones in rows, small, plain, quiet, nothing written (the game's own way)
    R(0, 80, w, 26, snowy ? SNW[1] : '#6a9a56');
    for (let row = 0; row < 3; row++)
      for (let x = (row * 9) % 20; x < w; x += 20) {
        const y = 83 + row * 7,
          hh = hash(x, row + 40) >>> 0;
        if (hh % 4 === 0) continue;
        R(x - 1, y - 1, 6, 7, K);
        R(x, y, 4, 5, (hh >>> 3) % 2 ? '#8a8a92' : '#a09a90');
        R(x, y, 1, 5, (hh >>> 3) % 2 ? '#9e9ea6' : '#b4aea4');
        if (snowy) R(x, y, 4, 1, SNW[2]);
      }
    // between it and the street, open lawn and bare trees; somebody's footprints going toward the stones, and back
    R(0, 106, w, 22, snowy ? SNW[2] : '#78a65e');
    R(0, 106, w, 1, snowy ? '#e2e8f0' : '#6a9a56');
    for (const tx of [30, 120, 214, 300, 366]) bareTree(tx, 126, 30 + (tx % 7));
    if (snowy)
      for (let k = 0; k < 9; k++) {
        const fx = Math.round(w * 0.62) - k;
        R(fx, 124 - k * 3, 2, 1, '#9aa6b8');
        R(fx + 6, 123 - k * 3, 2, 1, '#9aa6b8');
      }
    // the sidewalk and East 8th Avenue
    R(0, 128, w, 8, snowy ? '#cfd6e0' : '#b8b4aa');
    R(0, 136, w, 28, '#5a5a62');
    for (let x = 6; x < w; x += 24) R(x, 149, 12, 1, '#8a8a92');
    R(0, 164, w, 8, snowy ? '#cfd6e0' : '#b8b4aa');
    // the park, near: ground, the path, a big pine, a bare tree, a lamp, a bench
    R(0, 172, w, h - 172, snowy ? SNW[2] : '#7aaa60');
    for (let y = 186; y < h; y += 18) R(0, y, w, 1, snowy ? '#e4eaf2' : '#6e9e56');
    for (let y = 0; y < h - 190; y++) R(150 - Math.round(y * 0.5), 190 + y, 64, 1, snowy ? '#e2e8f0' : '#c8bca0');
    if (snowy) {
      // two long shadows on the snow, side by side, the same length
      for (let i = 0; i < 70; i++) {
        R(250 + Math.round(i * 1.4), 196 + (i >> 2), 3, 1, '#c4ccda');
        R(262 + Math.round(i * 1.4), 196 + (i >> 2), 3, 1, '#c4ccda');
      }
    }
    pine(36, 236, 74, snowy, false);
    bareTree(338, 214, 52);
    R(96, 160, 3, 54, K);
    R(97, 160, 1, 54, '#4a4a52');
    R(92, 154, 11, 7, K);
    R(93, 155, 9, 5, '#f0e0a0');
    R(300, 228, 42, 5, K);
    R(301, 229, 40, 3, '#8a5a34');
    R(304, 233, 3, 9, K);
    R(335, 233, 3, 9, K);
    if (snowy) R(301, 228, 40, 1, SNW[2]);
    // falling snow
    if (snowy)
      for (let i = 0; i < 30; i++) {
        const hh = hash(i, 33) >>> 0,
          x = (hh % w) + Math.round(Math.sin(t / 40 + i) * 3),
          y = (((hh >>> 8) % h) + Math.floor(t / 3)) % h;
        R(x, y, 2, 2, '#ffffff');
      }
  }
  MODES.r15a = {
    enter() {
      RUN.t = 0;
    },
    update() {
      RUN.t++;
      if (DLG) dlgUpdate();
      if (DLG || mode !== 'r15a') return;
      // B closed a menu without a choice: that is the gentlest way out, never a dead end
      if (RUN.st === 'yard') return RUN.on ? out('left') : setMode('title');
      if (RUN.st === 'after') return out('won');
      if (RUN.st === 'park') return home();
    },
    draw() {
      try {
        if (RUN.st === 'park') drawPark();
        else drawYard();
      } catch (e) {
        note(e);
        R(0, 0, SW, SH, '#0c0a14');
      }
      if (DLG) dlgDraw();
    },
  };

  // ================================================================== THE PLACE IN TOWN (world art and walking)
  const pick = id => {
    const d = typeof TFS !== 'undefined' && TFS.find(q => q.id === id);
    return d || null;
  };
  function drawGate() {
    const s = S(),
      x0 = Math.round(GATE[0][0] * T),
      yb = Math.round((GATE[0][1] + 1) * T) - 3,
      w = T * 2,
      hgt = Math.round(T * 2.4);
    const snowy = SNOWY();
    F('rgba(0,0,0,.22)', x0 + 2, yb - 3, w - 4, 5);
    const ox = x0 + 9,
      ow = w - 18,
      oy = yb - hgt + 14,
      oh = hgt - 16;
    if (!s.solved) {
      // through the bars: a different evening (only inside the opening)
      const bands = ['#3e2448', '#5a2c4a', '#8a3c44', '#c0603a'];
      const hz = oy + Math.round(oh * 0.55);
      bands.forEach((c, i) => F(c, ox, oy + Math.round(((hz - oy) * i) / 4), ow, Math.ceil((hz - oy) / 4) + 1));
      for (let y = -6; y <= 0; y++) {
        const ww = Math.round(Math.sqrt(36 - y * y));
        F(y < -3 ? '#f0a858' : '#f8d078', ox + 18 - ww, hz + y, ww * 2, 1);
      }
      F('#6a6478', ox, hz, ow, yb - 2 - hz);
      F('#8a849a', ox, hz, ow, 1);
      for (let k = 0; k < 5; k++) {
        const bx = ox + 2 + k * 9,
          by = hz + 3 + (k % 2) * 4;
        F(K, bx - 1, by - 1, 5, 7);
        F(['#5a3a3a', '#3a4a5a', '#4a5a3a', '#5a4a3a', '#4a3a5a'][k], bx, by, 3, 5);
        F(GLD[1], bx, by - 3, 3, 1);
        F(SND_[1], bx + 1, by - 2, 1, 1);
      }
    }
    // two stone posts
    for (const px of [x0 + 1, x0 + w - 9]) {
      F(K, px, yb - hgt + 6, 8, hgt - 6);
      F('#8a8496', px + 1, yb - hgt + 7, 6, hgt - 8);
      F('#aaa4b6', px + 1, yb - hgt + 7, 2, hgt - 8);
      F(K, px - 1, yb - hgt + 3, 10, 4);
      F('#9a94a6', px, yb - hgt + 4, 8, 2);
      if (snowy) F(SNW[2], px, yb - hgt + 2, 8, 2);
    }
    if (!s.solved) {
      // iron bars, shut, and an arch with no words on it
      for (let x = ox + 1; x < ox + ow - 1; x += 5) {
        F(K, x, oy - 2, 2, oh + 2);
        F('#3a3a46', x, oy, 1, oh);
      }
      F(K, ox, oy + 4, ow, 2);
      F(K, ox, yb - 10, ow, 2);
      F(K, ox + Math.round(ow / 2) - 1, oy - 2, 2, oh + 2);
      for (let k = 0; k < 8; k++) F(K, ox + 2 + k * 2, oy - 4 - Math.min(k, 7 - k), 2, 1);
      for (let k = 0; k < 8; k++) F(K, ox + ow - 18 + k * 2, oy - 4 - Math.min(k, 7 - k), 2, 1);
      F(K, ox + Math.round(ow / 2) - 2, oy - 9, 4, 4);
      F('#5a5a6a', ox + Math.round(ow / 2) - 1, oy - 8, 2, 2);
    } else {
      // open: the two leaves swung back against the posts; through it, only the park
      for (const lx of [x0 + 9, x0 + w - 13]) {
        F(K, lx, oy - 2, 4, oh + 2);
        F('#3a3a46', lx + 1, oy, 2, oh);
      }
    }
  }
  function drawPerson(id) {
    const p = P[id],
      d = pick(SNOWY() ? p.sh[0] : p.sh[1]) || pick(p.sh[0]);
    const x = Math.round((p.at[0] + 0.5) * T),
      y = Math.round((p.at[1] + 1) * T);
    F('rgba(0,0,0,.22)', x - 8, y - 3, 16, 4);
    const dir = p.lookT != null && frame - p.lookT < 240 ? p.look : p.dir;
    if (d && typeof tfsDraw === 'function') tfsDraw({ d, v: p.sh[2] }, x, y, dir, (frame >> 6) % 9 === 0 ? 3 : 0);
    if (id === 'dw') {
      // his dog, nose down (1 px ink, flat tones)
      const dx = x + 12,
        sniff = (frame >> 4) % 6 < 4 ? 1 : 0;
      F(K, dx - 1, y - 10, 16, 7);
      F('#8a5a34', dx, y - 9, 14, 5);
      F('#a87448', dx, y - 9, 14, 1);
      F(K, dx + 13, y - 11 + sniff * 2, 5, 5);
      F('#8a5a34', dx + 14, y - 10 + sniff * 2, 3, 3);
      F(K, dx - 3, y - 13, 2, 4);
      for (const lx of [dx + 1, dx + 4, dx + 9, dx + 12]) F(K, lx, y - 4, 2, 3);
      F(K, x + 4, y - 14, 8, 1); // the leash
    }
    if (id === 'bi') {
      // the feeder on its pole, beside him
      const fx = x + 18;
      F(K, fx, y - 40, 3, 40);
      F('#5a4430', fx + 1, y - 39, 1, 38);
      F(K, fx - 6, y - 48, 15, 9);
      F('#a87448', fx - 5, y - 47, 13, 7);
      F('#e0c890', fx - 4, y - 43, 11, 2);
      if (SNOWY()) F(SNW[2], fx - 5, y - 49, 13, 2);
      if ((frame >> 5) % 4 !== 0) {
        F(K, fx - 9, y - 46, 5, 4);
        F('#4a4a4a', fx - 8, y - 45, 3, 2);
        F('#f0f0f0', fx - 8, y - 44, 3, 1);
      }
    }
  }
  extend('visibleProps', function (next) {
    const v = next();
    try {
      if (mode !== 'walk' || typeof G === 'undefined' || !G || G.inside) return v;
      if (!nearPark(camX + SW / T / 2, camY + SH / T / 2)) return v;
      const add = [{ k: 'r15a', gate: 1, x: GATE[0][0] + 1, y: GATE[0][1] + 0.98 }];
      for (const id of PEOPLE) if (here(id)) add.push({ k: 'r15a', who: id, x: P[id].at[0] + 0.5, y: P[id].at[1] + 1 });
      return v.concat(add).sort((a, b) => a.y - b.y);
    } catch (e) {
      note(e);
      return v;
    }
  });
  extend('drawProp', function (next, p) {
    if (p.k !== 'r15a') return next(p);
    try {
      if (p.gate) return drawGate();
      if (p.who) return drawPerson(p.who);
    } catch (e) {
      note(e);
    }
  });
  function personAt(x, y) {
    for (const id of PEOPLE) if (here(id) && P[id].at[0] === x && P[id].at[1] === y) return id;
    return null;
  }
  extend('lookAt', function (next, x, y) {
    if (mode === 'walk' && typeof G !== 'undefined' && G && !G.inside && nearPark(G.x, G.y)) {
      try {
        const id = personAt(x, y);
        if (id) return talk(id);
        if (inC(GATE, x, y)) return gateLook();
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
      if (personAt(tx, ty) || inC(GATE, tx, ty)) {
        G.dir = dir;
        return false;
      }
    }
    return next(dir);
  });
  if (typeof tfOut === 'function')
    extend('tfOut', function (next, n) {
      if (n && n.x >= 1024 && n.x <= 1058 && n.y >= 1094 && n.y <= 1122) return false;
      return next(n);
    });
  // the PLACES ride to City Park East sets you down on the path, the gate in view
  extend('rideTo', function (next, p) {
    const r = next(p);
    try {
      if (p && p.name === 'City Park East' && typeof G !== 'undefined' && G && !solidM(LAND[0], LAND[1])) {
        G.x = LAND[0];
        G.y = LAND[1];
        G.dir = 'right';
      }
    } catch (e) {
      note(e);
    }
    return r;
  });

  // ================================================================== THE TESTERS' DOOR (title screen, flag only)
  /* STAND-IN */
  const OPT = 'THE GATE IN THE PARK';
  function testStart() {
    const has = !!loadGame();
    const opts = [
      { t: 'Back', f: () => setMode('title') },
      { t: 'Alone, level 1', f: () => go('alone') },
      { t: 'Two, level 1', f: () => go('two') },
    ];
    if (has) opts.push({ t: 'My own party, as it is', f: () => go('own') });
    RUN.st = 'yard';
    setMode('r15a');
    ask('(Test) The gate in the park, by flag. Who goes through? Nothing is saved, and everything is put back after. (Stand-in.)', opts);
    function go(kind) {
      let g = loadGame();
      RUN.temp = g ? 0 : 1;
      if (!g) {
        g = newGame({ g: 'girl', name: 'Wren' }, false);
        g.story = 1;
      }
      G = g;
      enterYard('title', kind, 1);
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

  // ================================================================== THE DOORS (window.DRAFT_R15_STORY_LIGHT)
  function simFight(policy, kind, lv, ans, maxF) {
    // headless: the real battle engine, driven frame by frame with a policy over the menu the player would see
    const keepG = G,
      keepMode = mode;
    RUN.sim = 1;
    RUN.simEnd = null;
    RUN.simAns = ans || {};
    RUN.flatMax = 0;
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
      wrongEvery = policy === 'mostly' ? 5 : 0,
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
        const ready = m && m.lvl === 'cmd' && m.r15 && !B.msg && !B.msgs.length && !B.act && B.queue.length === 0 && frame - m.r15open >= 6;
        if (policy === 'mash') pressed.a = frames % 2 === 0;
        else if (m && m.lvl === 'tgt') pressed.a = frames % 3 === 0;
        else if (B.phase === 'intro' || B.msg) pressed.a = frames % 9 === 0;
        else if (ready) {
          const b = m.r15;
          const want = b.m === 1 ? (b.lean === 'fleer' ? 'look' : 'answer') : b.snow ? 'look' : 'answer';
          let i;
          if (policy === 'read' || policy === 'mostly') {
            n++;
            const kinds = m.list.map(x => x.r15);
            if (wrongEvery && n % wrongEvery === 0) {
              const bad = m.list.map((x, j) => j).filter(j => j > 0 && m.list[j].r15 !== want);
              i = any(bad);
            } else {
              const js = m.list.map((x, j) => j).filter(j => kinds[j] === want);
              i = js[js.length - 1];
            }
          } else if (policy === 'strike') i = m.list.findIndex(x => x.r15 === 'strike');
          else if (policy === 'random') i = 1 + Math.floor(Math.random() * (m.list.length - 1));
          else if (policy === 'look') i = m.list.findIndex(x => x.r15 === 'look');
          else if (policy === 'call') i = m.list.findIndex(x => x.r15 === 'answer');
          m.i = i;
          if (m.list[i].r15 === want) acts.right++;
          else acts.wrong++;
          pressed.a = true;
        }
        MODES.battle.update();
      }
    } catch (e) {
      note(e);
      RUN.simEnd = 'error: ' + e;
    }
    const hpL = BT && BT.units ? BT.units.filter(u => u.side === 'p').map(u => Math.round((100 * Math.max(0, u.hp)) / u.st.hpMax)) : null;
    const res = { end: RUN.simEnd || 'timeout', frames, acts, m: BT && BT.r15 ? BT.r15.m : null, hpL, flat: RUN.flatMax };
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
    // the World side: the gate (walking cells), where you stand to look through it, and the place you are handed back to
    world: {
      place: 'City Park East, Antigo: the park path south of East 8th Avenue (the old cemetery is across 8th, untouched)',
      gate: GATE.map(c => c.slice()),
      stand: { x: STAND[0], y: STAND[1], dir: 'up' },
      land: { x: LAND[0], y: LAND[1] },
      handBack: Object.assign({}, HAND),
      // fn({how: 'won' | 'left' | 'lost', place, x, y}) when the player is back in the park
      onHandBack(f) {
        if (typeof f === 'function') listeners.hand.push(f);
      },
    },
    // the Daimon side: the Kefka figure's card, left where the tallest monument stood
    daimon: {
      note: CARD,
      series: 'unnumbered, no teaser (council, round 15)',
      onRead(f) {
        if (typeof f === 'function') listeners.note.push(f);
      },
    },
    // start it from elsewhere: start({party: 'own' | 'alone' | 'two', lv}); hands back to the park
    start(o) {
      o = o || {};
      if (typeof G === 'undefined' || !G) return false;
      enterYard('world', o.party || 'own', o.lv || 1);
      return true;
    },
    // what a person in the park told you, if they did (for a World draft that wants to remember them)
    answers: () => Object.keys(S().ans || {}).filter(k => S().ans[k]),
    _test: { RUN, P, S, talk, gateLook, enterYard, fight, simFight, board, GATE, STAND, LAND, drawPark, drawYard },
  });
  window.DRAFT_R15_STORY_LIGHT = D;
  return D;
})();
