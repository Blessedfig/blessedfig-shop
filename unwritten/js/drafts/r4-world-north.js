'use strict';
// =====================================================================
//  DRAFT r4-world-north (game bots, round 4, World of Antigo, World Builder North). Hidden: loads only with
//  ?draft=r4-world-north. "An Antigo winter Saturday outdoors": PEACEFUL VALLEY PARK (420 Field Street) as a small living
//  winter sandbox at drift stage 1. The city's free rinks are on the snow: the big rink, the hockey rink with boards,
//  and the ice that runs in under the pavilion roof, joined by ice paths, with the warming house beside them.
//
//  WHAT YOU DO
//   - SKATE. Borrow a pair of outgrown skates from the parent at the big rink, lace up on a bench or in the warming house,
//     and the ice plays differently: you glide, you pick up speed the longer you go, you can't stop on a dime (push the
//     other way to dig in), and you bump the boards. Your blade lines stay on the ice until the crew floods it at night.
//   - PEOPLE WHO CHANGE AFTER YOU HELP (each person's next place and lines change, not only a thank-you):
//       the LEARNER won't leave the edge. Skate her a lap of the big rink, slowly (go too fast and she lets go). After,
//         she skates on her own, her parent sits down on the bench, and later she's out on the ice paths alone.
//       the OLD-TIMER skated the big Antigo Lake rink in the 1950s and 60s and can't get to the pavilion on this footing.
//         Go and look for yourself whether the doors are up and the ice runs in under the roof, and tell him what you
//         actually saw (it changes with the hour and the snow). Tell him true and he gets up and walks over to see it.
//       the PICKUP HOCKEY players lost their only puck over the boards. Find it in the snow by the brook yourself, and
//         choose who hands it back: you, or the kid who has been standing at the boards all afternoon.
//       the BIRDWATCHER keeps a winter list. Four sets of tracks are out in the snow; look at each one close up and match
//         it, by its shape, to the six on her card. Nothing names the tracks for you. When her card is full she is out
//         by the brook showing the learner the rabbit tracks.
//   - The park's own past, found by looking: digging for the puck you can turn up a lump of coal first. Show the old-timer.
//   - ROUTINES through the day (Antigo's clock, as the game keeps it; the SKY button's DAY/NIGHT is honoured): EARLY (the
//     crew scraping last night's snow off, a skier on the trail, the birdwatcher), MIDDAY (families, the old-timer, the
//     learner), LATE (pickup hockey, the low sun), UNDER THE LIGHTS (evening skating), and NIGHT (warming house locked,
//     the crew flooding). "Warm up" in the warming house lets the park's day move on (inside the park only); at night,
//     "go home till morning". Preview: &hour=7 / 12 / 15 / 19 / 23. Active in the snow season (&season=snow to preview).
//   - Chickadees in the trees, crows on the light poles, everybody's breath in the cold.
//
//  HOW TO REACH IT: NEW GAME > EXPLORE TOWN, then M (map) > M (PLACES) > "Peaceful Valley Park" > A to ride there. With
//  the flag you arrive beside the warming house (the small building off Field Street), looking west over the big rink.
//
//  THE DOOR FOR THE STORIES SIDE (Daimon is the hinge): DRAFT_NORTH_PV.door. Each night the crew floods the big rink, and
//  your blade lines are gone. In the EARLY part of the day there is already one line on the fresh ice that nobody saw
//  made: one long loop, crossing itself, like a hand that writes without lifting. At stage 1 it reads as nothing ("Kids
//  hop the bank before it sets"). A Stories draft can push fn(state, 'look') onto DRAFT_NORTH_PV.door.hooks (non-null
//  lines show instead), and set DRAFT_NORTH_PV.door.text = 'SOME WORDS' to have the loop draw those letters on the ice.
//  Undoing it is already next to it: the player's own lines, made by doing, and the crew who floods it all away.
//
//  STATE: nothing is written to G (the save) except where you walk. Skates, quests, tracks and talks live in DRAFT_NORTH_PV
//  and in localStorage 'unwritten-draft-r4-world-north' (try/catch; the draft works without it). Without the flag the
//  game is unchanged; saves from either load in the other.
//
//  SOURCES (facts told in our own words; every line below is a stand-in for Christian):
//   - The three rinks at Peaceful Valley (a figure/large rink, a hockey rink, the pavilion ice), joined by ice trails to
//     the warming house; free for all ages; city crews keep them from November; liners under the pavilion and the hockey
//     rink give early ice; the hockey rink's boards came from a rink off First Avenue "a few years" before 2020: Langlade
//     County news, "Get moving and try ice skating at the Peaceful Valley complex of rinks, trails", Feb. 25, 2020.
//   - The rink at 420 Field Street; a heated warming house with restrooms, lit for evening skating, posted hours and a
//     door that locks itself at a set time; the Railway Activity Park rink off First Avenue built by the city and youth
//     hockey; youth hockey's start at the old outdoor rink at Lake Park; the indoor rink at the fairgrounds paid for
//     largely by community fundraising (chicken dumpling soup, thousands of pretzels at the concession); the big rink on
//     Antigo Lake in the 1950s and 60s (warming house, lights, music, hundreds a day); pick-up games over Christmas break;
//     park improvements built largely with volunteer labor: Langlade County news, "Ice skating ... great way to enjoy
//     winter", Feb. 2, 2015.
//   - Peaceful Valley was the railroad beltline: industrial businesses, a coal yard and an oil co-op (unnamed here, as
//     story-structure.md asks); Spring Brook flooded it, most recently late March 2004; a brownfield grant; contaminated
//     ground capped with a blacktop lot; the bike path to the Spring Brook trail: Langlade County EDC, "Antigo's Peaceful
//     Valley Transformed" (2012); claude/story-structure.md (ADJ, Dec. 28, 2015).
//   - The pavilion: all-season, open-sided, garage-style doors lowered in bad weather; ribbon cut June 2017; a family's
//     gift, a foundation, a $224,000 DNR stewardship grant and the city; Saturday farmers market and Music in the Park
//     moving under it in bad weather: Langlade County news, June 27, 2017. Farmers market Saturdays 8 to noon, early June
//     to late September: js/core/almanac.js.
//   - Springbrook Trail in winter (ski, snowshoe, walk; 1,800 feet of boardwalk in city limits); the youth cross-country
//     ski program's second year, from Jan. 6, 2020, at the Springbrook ski trail off Byrne Road; the sled hill at 1011
//     First Avenue got a stairway in fall 2019; Winter Fun and Family Wellness Day, Sunday Feb. 9, 2020, 11 to 1, sleigh
//     rides, campfires, s'mores: Langlade County news, "Antigo adds more recreational opportunities", Jan. 29, 2020.
//   - "Nequi-Antigo-Seebeh", Dessureau's Chippewa name of Spring River, "balsam evergreen river" (History of Langlade
//     County, 1922, p. 99; claude/fifth-avenue-history.md). The Nov. 1880 petition, "Antigo" over "Springbrook", 50 to 9
//     (claude/design-notes.md). Spring Brook runs under the 600 block; a reporter walked it in waders in 2005
//     (claude/newspaper-culture.md).
//   - Animals: black-capped chickadees, American crows, grey squirrels, eastern cottontails, red foxes and white-tailed
//     deer all live in Wisconsin the year round (state natural history, general knowledge); the track shapes are the
//     standard field-guide patterns. Which of them use this park is not asserted: the tracks are placed, as a game.
//
//  OPEN QUESTIONS (for Christian; not asserted as fact in the game):
//   - Where exactly each rink and ice path lies in the park (placed here on open lawn, clear of the real trees and the
//     playground); whether the small building at 420 Field St on the map is the warming house (it is used as it here).
//   - The warming house's real hours and the time the rink lights go off (stand-in: open to 9 pm, the lights with it).
//   - Whether the crew floods at night; whether the rinks are open this season and the ice trails still made.
//   - Whether Spring Brook stays open water through the park in winter (the game only shows it white).
//   - The lump of coal is a found object, invented; the coal yard is real (EDC). Fine to keep, or cut?
//   - The pavilion's family name is public, but left out of the game text; say if you want it in.
//   - The First Avenue rink the boards came from (2020) is taken to be the Railway Activity Park rink the city and youth
//     hockey built (2015). Confirm.
//  ART WAITING: see the prompt at the bottom of this file.
// =====================================================================
const DRAFT_NORTH_PV = (() => {
  const KEY = 'unwritten-draft-r4-world-north';
  const S = {
    on: false,
    // saved
    skates: 0, // 0 none, 1 borrowed
    laced: 0, // 1 skates on your feet
    learner: 0, // 0 at the edge, 1 a lap together
    oq: 0, // old-timer: 0 not asked, 1 asked to look, 2 told true
    saw: '', // what you saw at the pavilion: 'up' | 'down' (when you looked)
    coal: 0, // 0 in the snow, 1 carried, 2 shown
    hq: 0, // hockey: 0, 1 asked about the puck
    puck: 0, // 0 in the snow, 1 carried, 2 back in play
    shy: 0, // 1 the kid at the boards is in the game
    shyGave: 0, // 1 he handed it back himself
    card: 0, // 1 the birdwatcher's card in hand
    tr: {}, // track id -> 1 matched
    cardDone: 0,
    segs: {}, // ice segments skated
    talks: {},
    // memory only
    marks: [],
    spray: [],
    mom: null,
    speed: 0,
    follow: null, // the learner's lap
    fix: null, // { phase, sun } while the park's day has moved on
    door: {
      id: 'r4-north-loops-on-the-ice',
      where: 'Peaceful Valley Park, the big rink, in the early part of the day, before anyone is on it',
      what: 'one long looping blade line on the fresh-flooded ice that nobody saw made; at stage 1 it reads as nothing',
      text: null, // a Stories draft sets this, and the loop draws these letters
      hooks: [], // (state, 'look') => lines | null
      seen: false,
    },
  };
  const SAVED = [
    'skates',
    'laced',
    'learner',
    'oq',
    'saw',
    'coal',
    'hq',
    'puck',
    'shy',
    'shyGave',
    'card',
    'cardDone',
  ];
  function load() {
    try {
      const o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!o || typeof o !== 'object') return;
      for (const k of SAVED) if (typeof o[k] === typeof S[k]) S[k] = o[k];
      for (const k of ['tr', 'segs', 'talks'])
        if (o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) S[k] = o[k];
      S.door.seen = !!o.seen;
    } catch (e) {}
  }
  S.save = function () {
    try {
      const o = { seen: S.door.seen, tr: S.tr, segs: S.segs, talks: S.talks };
      for (const k of SAVED) o[k] = S[k];
      localStorage.setItem(KEY, JSON.stringify(o));
    } catch (e) {}
  };
  load();
  return S;
})();

(function r4North() {
  const S = DRAFT_NORTH_PV;
  if (typeof SKY === 'undefined' || typeof extend !== 'function' || typeof SPR === 'undefined') return;
  const OUTC = '#1a1410';
  const BIG = typeof BIGFONT !== 'undefined' ? BIGFONT : FONT;
  const qs = new URLSearchParams(location.search);
  const active = () => SKY.phase === 'snow';
  const frozen = () => !!SKY.frozen;
  S.on = active();

  // ---------- the park on the grid (4 m tiles) ----------
  // Peaceful Valley: Spring Brook on the west between fieldstone walls, Sixth Ave north, Seventh south, Field St east.
  const BR = { x0: 838, x1: 846, y0: 1018, y1: 1026 }; // the big rink
  const HR = { x0: 839, x1: 848, y0: 1029, y1: 1032 }; // the hockey rink (inside the boards)
  const ICE = new Map(); // "x,y" -> segment id
  const addIce = (x, y, seg) => ICE.set(x + ',' + y, seg);
  for (let y = BR.y0; y <= BR.y1; y++) for (let x = BR.x0; x <= BR.x1; x++) addIce(x, y, 'big');
  for (let y = HR.y0; y <= HR.y1; y++) for (let x = HR.x0; x <= HR.x1; x++) addIce(x, y, 'hockey');
  for (let x = 830; x <= 836; x++) addIce(x, 1009, 'pavilion'); // the ice that runs in under the roof
  for (let y = 1009; y <= 1018; y++) addIce(837, y, 'north'); // the ice path to the pavilion
  for (let x = 847; x <= 853; x++) addIce(x, 1022, 'east'); // to the warming house
  for (let y = 1023; y <= 1031; y++) addIce(850, y, 'loop'); // round to the hockey rink
  addIce(849, 1031, 'loop'); // its east gate
  addIce(843, 1027, 'south');
  addIce(843, 1028, 'south'); // its north gate
  const SEGS = ['big', 'hockey', 'pavilion', 'north', 'east', 'loop', 'south'];
  const isIce = (x, y) => S.on && frozen() && ICE.has(x + ',' + y);
  // the boards round the hockey rink: solid, two gates
  const BOARDS = new Set();
  for (let x = HR.x0 - 1; x <= HR.x1 + 1; x++) {
    BOARDS.add(x + ',' + (HR.y0 - 1));
    BOARDS.add(x + ',' + (HR.y1 + 1));
  }
  for (let y = HR.y0 - 1; y <= HR.y1 + 1; y++) {
    BOARDS.add(HR.x0 - 1 + ',' + y);
    BOARDS.add(HR.x1 + 1 + ',' + y);
  }
  BOARDS.delete('843,1028');
  BOARDS.delete('849,1031');
  const GOALS = [
    [839, 1030, 1],
    [848, 1030, -1],
  ];
  const isGoal = (x, y) => GOALS.some(g => g[0] === x && g[1] === y);
  const POLES = [
    [847, 1017],
    [837, 1026],
    [851, 1033],
  ]; // the rink lights
  const BENCHES = [[853, 1018]]; // the bench by the warming house (stand-in)
  const PARK = { x0: 826, x1: 860, y0: 1000, y1: 1036 };
  const inPark = (x, y, m) =>
    x >= PARK.x0 - (m || 0) && x <= PARK.x1 + (m || 0) && y >= PARK.y0 - (m || 0) && y <= PARK.y1 + (m || 0);
  const TFZONE = { x0: 829, x1: 853, y0: 1009, y1: 1034 };
  const WH =
    typeof BLD !== 'undefined'
      ? BLD.find(b => b && b.addr === '420 FIELD ST' && !b.name && b.pxMin > 853 && b.pxMin < 855)
      : null;
  const PAV =
    typeof BLD !== 'undefined'
      ? BLD.find(b => b && b.name === 'Farmers Market' && b.addr === '420 FIELD ST')
      : null;
  // where things lie in the snow (looked at, never named until you look)
  const PUCK = [837, 1030],
    COAL = [836, 1025];
  const TRACKS = [
    { id: 'sq', x: 849, y: 1017, dir: [0, -1] }, // toward the tree
    { id: 'rab', x: 833, y: 1021, dir: [-1, 0] },
    { id: 'crow', x: 841, y: 1015, dir: [1, 0] },
    { id: 'dog', x: 853, y: 1027, dir: [0, 1] },
  ];
  const trackAt = (x, y) => TRACKS.find(t => t.x === x && t.y === y);

  // ---------- the park's day: Antigo's clock, the SKY button, and (inside the park) however long you warmed up ----------
  function hourNow() {
    const q = qs.get('hour');
    if (q != null && /^\d{1,2}$/.test(q)) return +q % 24;
    try {
      return (
        +new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Chicago',
          hour: 'numeric',
          hour12: false,
        }).format(new Date()) % 24
      );
    } catch (e) {
      return new Date().getHours();
    }
  }
  const EARLY = 0,
    MIDDAY = 1,
    LATE = 2,
    EVENING = 3,
    NIGHT = 4;
  const PHASE_NAME = ['EARLY', 'MIDDAY', 'LATE AFTERNOON', 'UNDER THE LIGHTS', 'NIGHT'];
  const PHASE_SUN = [3, 20, 5, -14, -30]; // a December sun over Antigo for each part of the day
  function basePhase() {
    const h = hourNow();
    let p =
      h >= 6 && h < 9
        ? EARLY
        : h >= 9 && h < 14
          ? MIDDAY
          : h >= 14 && h < 17
            ? LATE
            : h >= 17 && h < 21
              ? EVENING
              : NIGHT;
    if (SKY.mode === 'day' && p >= EVENING) p = MIDDAY;
    if (SKY.mode === 'night' && p <= LATE) p = EVENING;
    if (SKY.mode !== 'day' && SKY.mode !== 'night' && SKY.urlSun != null)
      p = SKY.urlSun >= 4 ? (p >= EVENING ? MIDDAY : p) : SKY.urlSun <= -6 ? (p <= LATE ? EVENING : p) : p;
    return p;
  }
  const phase = () => (S.fix ? S.fix.phase : basePhase());
  function moveDayTo(p) {
    S.fix = { phase: p, sun: PHASE_SUN[p] };
    SKY.sunFix = S.fix.sun;
    SKY.next = 0;
    if (typeof skyUpdate === 'function') skyUpdate();
    S.flooded = p === EARLY; // a night has passed: fresh ice
    if (p === EARLY) S.marks.length = 0;
  }
  function releaseDay() {
    if (!S.fix) return;
    const mine = SKY.sunFix === S.fix.sun;
    S.fix = null;
    if (mine && typeof skySet === 'function') skySet(SKY.mode || 'auto', false);
  }
  const lightsOn = () => phase() === EVENING || (phase() === LATE && (SKY.d || 0) > 0.3);
  const whOpen = () => phase() !== NIGHT;
  const snowing = () => (typeof wxSnowing === 'function' ? wxSnowing() : 0);
  const doorsUp = () => phase() <= LATE && snowing() < 0.6; // the pavilion's big doors
  const dark = () => (SKY.d || 0) > 0.35;
  const weekend = () => {
    try {
      const d = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short' }).format(
        new Date()
      );
      return d === 'Sat' || d === 'Sun';
    } catch (e) {
      return true;
    }
  };

  // ---------- the people (all invented, generic; no real person) ----------
  const look = L => SPR.norm(L);
  const LOOKS = {
    crew: look({
      age: 'adult',
      build: 2,
      skin: '#d9a77c',
      hair: '#5a3a24',
      hs: 'short',
      beard: 1,
      top: 'workvest',
      c1: '#3a4a5a',
      c2: '#f08a30',
      pc: '#3a3a44',
      hat: 'beanie',
      hc: '#f08a30',
      mitts: '#2a2a30',
      sh: '#2a2224',
    }),
    parent: look({
      age: 'adult',
      build: 1,
      skin: '#c99878',
      hair: '#2a1e18',
      hs: 'ponytail',
      top: 'coat',
      c1: '#4a7a8a',
      c2: '#e8e4dc',
      neck: 'scarf',
      pc: '#26262c',
      hat: 'beanie',
      hc: '#e8e4dc',
      mitts: '#c83a3a',
    }),
    kid: look({
      age: 'kid',
      skin: '#c99878',
      hair: '#2a1e18',
      hs: 'bob',
      top: 'coat',
      c1: '#e86aa0',
      c2: '#f4f2ee',
      pc: '#3a4458',
      hat: 'beanie',
      hc: '#8a5ad8',
      hc2: '#f4f2ee',
      mitts: '#8a5ad8',
      blush: 1,
    }),
    old: look({
      age: 'elder',
      build: 1,
      skin: '#ecc19c',
      hair: '#e8e4dc',
      hs: 'bald',
      gl: 1,
      top: 'coat',
      c1: '#6a4a2a',
      c2: '#4a3a2a',
      neck: 'scarf',
      pc: '#5a5040',
      hat: 'cap',
      hc: '#2a4a3a',
      aid: 'cane',
      mitts: '#5a4a3a',
    }),
    bird: look({
      age: 'adult',
      build: 0,
      skin: '#e2b48e',
      hair: '#b8b4ac',
      hs: 'bob',
      gl: 1,
      top: 'coat',
      c1: '#4e5a34',
      c2: '#8a7a58',
      pc: '#4a3a2a',
      hat: 'beanie',
      hc: '#d8a030',
      hold: 'bino',
      mitts: '#5a4a3a',
      bag: 'side',
      bc: '#7a6a4a',
    }),
    h1: look({
      age: 'adult',
      build: 2,
      skin: '#e2b48e',
      hair: '#8a5a2a',
      hs: 'short',
      top: 'coat',
      c1: '#a8322a',
      c2: '#f4f2ee',
      pc: '#2a2a30',
      hat: 'helmet',
      hc: '#2a2a30',
      mitts: '#2a2a30',
    }),
    h2: look({
      age: 'adult',
      build: 1,
      skin: '#8a5a3a',
      hair: '#141214',
      hs: 'buzz',
      top: 'coat',
      c1: '#2a3a5a',
      c2: '#e8c030',
      pc: '#2a2a30',
      hat: 'helmet',
      hc: '#e8e4dc',
      mitts: '#2a3a5a',
    }),
    shy: look({
      age: 'teen',
      skin: '#f2d0b0',
      hair: '#c87a3a',
      hs: 'messy',
      top: 'coat',
      c1: '#3a8ad8',
      c2: '#2a3a5a',
      pc: '#3a4a6a',
      hat: 'beanie',
      hc: '#3ab06a',
      mitts: '#3ab06a',
    }),
    ski: look({
      age: 'adult',
      build: 0,
      skin: '#a8714e',
      hair: '#2a1e18',
      hs: 'bun',
      top: 'run',
      c1: '#2ac0c0',
      c2: '#2a2a30',
      pc: '#2a2a30',
      hat: 'headband',
      hc: '#e84a3a',
      mitts: '#2a2a30',
    }),
    sk1: look({
      age: 'adult',
      build: 1,
      skin: '#ecc19c',
      hair: '#d8b060',
      hs: 'long',
      top: 'coat',
      c1: '#e8e4dc',
      c2: '#3a5a8a',
      neck: 'scarf',
      pc: '#3a4a6a',
      hat: 'beanie',
      hc: '#3a5a8a',
      mitts: '#3a5a8a',
    }),
    sk2: look({
      age: 'teen',
      skin: '#6a4430',
      hair: '#141214',
      hs: 'curly',
      top: 'coat',
      c1: '#f08a30',
      c2: '#2a2a30',
      pc: '#26262c',
      hat: 'beanie',
      hc: '#2a2a30',
      mitts: '#e8e4dc',
    }),
  };
  const P0 = () => ({ t: 0, mx: 0, my: 0, talking: false, wait: 20, stuck: 0, glide: 0 });
  const NPC = [
    { id: 'pv_crew', who: 'Rink Crew', look: 'crew', seed: 11, x: 852, y: 1020 },
    { id: 'pv_parent', who: 'Parent', look: 'parent', seed: 23, x: 844, y: 1017 },
    { id: 'pv_kid', who: 'Learner', look: 'kid', seed: 37, x: 844, y: 1018, skater: 1 },
    { id: 'pv_old', who: 'Old-timer', look: 'old', seed: 41, x: 853, y: 1019 },
    { id: 'pv_bird', who: 'Birdwatcher', look: 'bird', seed: 53, x: 834, y: 1019 },
    { id: 'pv_h1', who: 'Hockey Player', look: 'h1', seed: 61, x: 841, y: 1030, skater: 1 },
    { id: 'pv_h2', who: 'Hockey Player', look: 'h2', seed: 67, x: 846, y: 1031, skater: 1 },
    { id: 'pv_shy', who: 'Kid at the Boards', look: 'shy', seed: 71, x: 851, y: 1032, skater: S.shy ? 1 : 0 },
    { id: 'pv_ski', who: 'Skier', look: 'ski', seed: 79, x: 835, y: 1023 },
    { id: 'pv_sk1', who: 'Skater', look: 'sk1', seed: 83, x: 840, y: 1024, skater: 1 },
    { id: 'pv_sk2', who: 'Skater', look: 'sk2', seed: 89, x: 845, y: 1020, skater: 1 },
  ].map(n => Object.assign(n, P0(), { hx: n.x, hy: n.y, dir: 'down' }));
  const byId = id => NPC.find(n => n.id === id);
  S.npc = NPC;

  // who is out, by the part of the day (and what has changed)
  function present(n) {
    if (!S.on) return false;
    const p = phase();
    switch (n.id) {
      case 'pv_crew':
        return true;
      case 'pv_parent':
        return p === MIDDAY || p === LATE;
      case 'pv_kid':
        return (p === MIDDAY || p === LATE) && frozen();
      case 'pv_old':
        return p === MIDDAY || p === LATE;
      case 'pv_bird':
        return p === EARLY || p === MIDDAY || (p === LATE && S.cardDone && S.learner);
      case 'pv_h1':
      case 'pv_h2':
        return (p === LATE || p === EVENING || (p === MIDDAY && weekend())) && frozen();
      case 'pv_shy':
        return (p === LATE || p === EVENING || (p === MIDDAY && weekend())) && frozen();
      case 'pv_ski':
        return p === EARLY || p === MIDDAY;
      case 'pv_sk1':
        return (p === MIDDAY || p === LATE || p === EVENING) && frozen();
      case 'pv_sk2':
        return (p === LATE || p === EVENING) && frozen();
    }
    return false;
  }
  // where each one belongs right now
  function home(n) {
    const p = phase();
    switch (n.id) {
      case 'pv_crew':
        return p === EARLY
          ? null
          : p === MIDDAY
            ? [852, 1020]
            : p === LATE
              ? [838, 1008]
              : p === EVENING
                ? [848, 1027]
                : null;
      case 'pv_parent':
        return S.learner ? [843, 1016] : [844, 1017];
      case 'pv_old':
        return S.oq === 2 ? [833, 1010] : [853, 1019];
      case 'pv_bird':
        return p === LATE && S.cardDone && S.learner ? [835, 1021] : [834, 1019];
      case 'pv_shy':
        return S.shy ? null : [851, 1032];
    }
    return null;
  }

  // ---------- collision: the town sees our people, we see the town ----------
  const tfAt0 = typeof tfAt === 'function' ? tfAt : () => null;
  function pvAt(x, y) {
    if (!S.on || typeof G === 'undefined' || !G || G.inside) return null;
    return NPC.find(n => present(n) && n.x === x && n.y === y) || null;
  }
  extend('tfAt', function (next, x, y) {
    return next(x, y) || pvAt(x, y);
  });
  // the town's own passers-by keep out of the rinks while the ice is in (they stand elsewhere in the park)
  if (typeof tfOut === 'function')
    extend('tfOut', function (next, n) {
      if (S.on && n && n.hx >= TFZONE.x0 && n.hx <= TFZONE.x1 && n.hy >= TFZONE.y0 && n.hy <= TFZONE.y1)
        return false;
      return next(n);
    });
  // the boards and the goals are solid; everything else stays as the town has it
  extend('solidM', function (next, x, y) {
    if (S.on && frozen() && (BOARDS.has(x + ',' + y) || isGoal(x, y))) return true;
    return next(x, y);
  });
  function freeFor(n, x, y) {
    if (solidM(x, y)) return false;
    if (G && G.x === x && G.y === y) return false;
    if (tfAt0(x, y)) return false;
    if (
      typeof NPCS !== 'undefined' &&
      NPCS.some(m => m.x === x && m.y === y && (typeof npcHere !== 'function' || npcHere(m)))
    )
      return false;
    if (S.follow && S.follow.at && S.follow.at[0] === x && S.follow.at[1] === y && n.id !== 'pv_kid')
      return false;
    return !NPC.some(m => m !== n && present(m) && m.x === x && m.y === y);
  }
  function step(n, dx, dy) {
    const nx = n.x + dx,
      ny = n.y + dy;
    if (!freeFor(n, nx, ny)) return false;
    n.x = nx;
    n.y = ny;
    n.mx = -dx;
    n.my = -dy;
    n.t = 1;
    n.dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
    return true;
  }
  function walkTo(n, tx, ty) {
    if (n.x === tx && n.y === ty) return true;
    const dx = Math.sign(tx - n.x),
      dy = Math.sign(ty - n.y);
    const first =
      Math.abs(tx - n.x) >= Math.abs(ty - n.y)
        ? [
            [dx, 0],
            [0, dy],
          ]
        : [
            [0, dy],
            [dx, 0],
          ];
    for (const [a, b] of first) if ((a || b) && step(n, a, b)) return ((n.stuck = 0), false);
    if (++n.stuck > 4) {
      const side = hash(frame, n.seed) % 2 ? 1 : -1;
      if (dx ? step(n, 0, side) : step(n, side, 0)) n.stuck = 0;
    }
    return false;
  }
  // put someone on their spot at once (when they are off screen), never onto another person
  function place(n, x, y) {
    if (n.x === x && n.y === y) return true;
    if (!freeFor(n, x, y)) return false;
    n.x = x;
    n.y = y;
    n.t = n.mx = n.my = 0;
    return true;
  }
  const onScreen = n => G && Math.abs(n.x - G.x) < 8 && Math.abs(n.y - G.y) < 7;
  const near = (n, r) => G && Math.abs(G.x - n.x) + Math.abs(G.y - n.y) <= r;

  // ---------- routines ----------
  let lastPhase = -1;
  function think(n) {
    if (n.t > 0) {
      n.t -= n.skater && isIce(n.x, n.y) ? 1 / 9 : 1 / 16;
      if (n.t <= 0) n.t = n.mx = n.my = 0;
      return;
    }
    if (n.talking) return;
    if (n.wait-- > 0) return;
    const p = phase();
    const h = home(n);
    switch (n.id) {
      case 'pv_crew': {
        if (p === EARLY || p === NIGHT) {
          // EARLY: scraping last night's snow off, row by row; NIGHT: the hose, back and forth, a thin coat at a time
          if (
            !isIce(n.x, n.y) &&
            !(n.x >= BR.x0 - 1 && n.x <= BR.x1 + 1 && n.y >= BR.y0 - 1 && n.y <= BR.y1 + 1)
          ) {
            if (!onScreen(n)) place(n, BR.x0, BR.y0);
            else walkTo(n, BR.x0, BR.y0);
            n.wait = 6;
            return;
          }
          n.row = n.row == null ? BR.y0 : n.row;
          const goRight = (n.row - BR.y0) % 2 === 0;
          const tx = goRight ? BR.x1 : BR.x0;
          if (n.y !== n.row) {
            walkTo(n, n.x, n.row);
          } else if (n.x !== tx) {
            if (!step(n, goRight ? 1 : -1, 0)) n.stuck++;
            if (p === NIGHT) wetAt(n.x, n.y);
          } else n.row = n.row >= BR.y1 ? BR.y0 : n.row + 1;
          n.wait = p === NIGHT ? 34 : 26;
          return;
        }
        if (h) {
          if (!onScreen(n)) place(n, h[0], h[1]);
          else if (!walkTo(n, h[0], h[1])) return void (n.wait = 8);
        }
        n.dir = p === LATE ? 'up' : p === EVENING ? 'left' : 'down';
        n.wait = 90;
        return;
      }
      case 'pv_old':
        if (S.oq === 2 && (n.x !== 833 || n.y !== 1010)) {
          // round the rinks, not across them: north of the big rink, then along to the pavilion
          if (!onScreen(n)) return void place(n, 833, 1010);
          const wp =
            n.y > 1016 ? [n.x, 1016] : n.x > 838 ? [838, 1016] : n.y > 1010 ? [838, 1010] : [833, 1010];
          walkTo(n, wp[0], wp[1]);
          n.wait = 24;
          return;
        }
      // falls through
      case 'pv_parent':
      case 'pv_shy': {
        if (n.id === 'pv_shy' && S.shy) return glideAbout(n, ['hockey'], 9);
        if (!h) return;
        if (n.x !== h[0] || n.y !== h[1]) {
          if (!onScreen(n)) place(n, h[0], h[1]);
          else walkTo(n, h[0], h[1]);
          n.wait = n.id === 'pv_old' ? 22 : 10;
          return;
        }
        n.dir =
          n.id === 'pv_old'
            ? S.oq === 2
              ? 'up'
              : 'left'
            : n.id === 'pv_shy'
              ? hash(frame, n.seed) % 3
                ? 'up'
                : 'left'
              : 'down';
        n.wait = 80;
        return;
      }
      case 'pv_bird': {
        if (n.x !== h[0] || n.y !== h[1]) {
          if (!onScreen(n)) place(n, h[0], h[1]);
          else walkTo(n, h[0], h[1]);
          n.wait = 12;
          return;
        }
        n.dir = p === LATE ? 'down' : hash(frame, n.seed) % 4 ? 'left' : 'up';
        n.wait = 70;
        return;
      }
      case 'pv_kid': {
        if (S.follow) return; // on the lap with you (followUpdate)
        if (!S.learner) {
          // at the edge of the big rink, near her parent
          if (!onScreen(n)) place(n, 844, 1018);
          else if (n.x !== 844 || n.y !== 1018) walkTo(n, 844, 1018);
          n.dir = 'down';
          n.wait = 60;
          return;
        }
        if (p === LATE && S.cardDone) {
          // out by the brook with the birdwatcher, looking at rabbit tracks
          if (!onScreen(n)) place(n, 834, 1022);
          else if (n.x !== 834 || n.y !== 1022) walkTo(n, 834, 1022);
          n.dir = 'left';
          n.wait = 50;
          return;
        }
        // on her own now: slow wobbly laps of the big rink, then out along the ice paths later in the day
        glideAbout(n, p === LATE ? ['big', 'east', 'loop', 'south'] : ['big'], 26);
        return;
      }
      case 'pv_h1':
      case 'pv_h2':
        glideAbout(n, ['hockey'], 8);
        return;
      case 'pv_sk1':
        glideRing(n, 12);
        return;
      case 'pv_sk2':
        glideAbout(n, ['big', 'east', 'loop', 'south'], 10);
        return;
      case 'pv_ski': {
        // up and down the trail along the brook
        const R = SKI_ROUTE;
        if (!R.length) return;
        n.leg = n.leg || 0;
        n.k = n.k == null ? 0 : n.k;
        const [tx, ty] = R[n.k];
        if (n.x === tx && n.y === ty) {
          const nk = n.k + (n.leg ? -1 : 1);
          if (nk < 0 || nk >= R.length) {
            n.leg = 1 - n.leg;
            n.wait = 120;
            return;
          }
          n.k = nk;
        } else if (!onScreen(n) && Math.abs(n.x - tx) + Math.abs(n.y - ty) > 3) place(n, tx, ty);
        else walkTo(n, tx, ty);
        n.wait = 10;
        return;
      }
    }
  }
  // skaters: glide tile to tile on their own ice, turning now and then
  function glideAbout(n, segs, pause) {
    if (!isIce(n.x, n.y) || !segs.includes(ICE.get(n.x + ',' + n.y))) {
      // back onto the ice (off screen at once)
      for (const [k, s] of ICE)
        if (segs.includes(s)) {
          const [x, y] = k.split(',').map(Number);
          if (place(n, x, y)) break;
        }
      n.wait = 20;
      return;
    }
    const ds = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    let d = n.gd || ds[hash(frame, n.seed) % 4];
    const ok = ([a, b]) => {
      const s = ICE.get(n.x + a + ',' + (n.y + b));
      return s && segs.includes(s) && freeFor(n, n.x + a, n.y + b);
    };
    if (!ok(d) || hash(frame + n.x, n.seed) % 7 === 0) {
      const opts = ds.filter(ok);
      if (!opts.length) return void (n.wait = 20);
      d = opts[hash(frame, n.seed + n.y) % opts.length];
    }
    n.gd = d;
    step(n, d[0], d[1]);
    n.wait = hash(frame, n.seed) % 9 === 0 ? pause * 4 : pause;
  }
  // round the edge of the big rink, counter-clockwise, like everyone does
  function glideRing(n, pause) {
    if (!isIce(n.x, n.y) || ICE.get(n.x + ',' + n.y) !== 'big') {
      if (!place(n, BR.x0 + 1, BR.y1)) place(n, BR.x0 + 2, BR.y1);
      return;
    }
    const x0 = BR.x0 + 1,
      x1 = BR.x1 - 1,
      y0 = BR.y0 + 1,
      y1 = BR.y1;
    let d;
    if (n.y >= y1 && n.x < x1) d = [1, 0];
    else if (n.x >= x1 && n.y > y0) d = [0, -1];
    else if (n.y <= y0 && n.x > x0) d = [-1, 0];
    else d = [0, 1];
    if (n.x < x0) d = [1, 0];
    if (!step(n, d[0], d[1])) n.wait = 30;
    else n.wait = pause;
  }
  const SKI_ROUTE = (() => {
    // the trail beside the brook: the first path tile east of the water, row by row
    const out = [];
    if (typeof tAt !== 'function' || typeof TL === 'undefined') return out;
    for (let y = 1011; y <= 1034; y++) {
      let w = -1;
      for (let x = 818; x < 845; x++)
        if (tAt(x, y) === TL.WATER) {
          w = x;
          break;
        }
      if (w < 0) continue;
      for (let x = w + 1; x < w + 7; x++)
        if (tAt(x, y) === TL.PATH && !ICE.has(x + ',' + y) && !BOARDS.has(x + ',' + y)) {
          out.push([x, y]);
          break;
        }
    }
    return out;
  })();

  // ---------- the learner's lap: she follows your blade line, one step behind ----------
  const CORNERS = [
    [BR.x0, BR.y0],
    [BR.x1, BR.y0],
    [BR.x1, BR.y1],
    [BR.x0, BR.y1],
  ];
  function startLap() {
    const k = byId('pv_kid');
    // a corner counts only after you have been away from it: the one you start beside isn't free
    const away = {};
    CORNERS.forEach((c, i) => {
      if (Math.abs(G.x - c[0]) > 2 || Math.abs(G.y - c[1]) > 2) away[i] = 1;
    });
    S.follow = { trail: [], got: {}, away, at: [k.x, k.y], fell: 0 };
  }
  function followUpdate() {
    const F = S.follow;
    if (!F) return;
    const k = byId('pv_kid');
    if (!present(k)) return void (S.follow = null);
    F.at = [k.x, k.y];
    // corners: near enough counts (she is one step behind)
    CORNERS.forEach((c, i) => {
      const nearC = Math.abs(G.x - c[0]) <= 1 && Math.abs(G.y - c[1]) <= 1;
      if (!nearC && (Math.abs(G.x - c[0]) > 2 || Math.abs(G.y - c[1]) > 2)) F.away[i] = 1;
      if (nearC && F.away[i]) F.got[i] = 1;
    });
    if (k.t > 0) {
      k.t -= 1 / 10;
      if (k.t <= 0) k.t = k.mx = k.my = 0;
      return;
    }
    if (F.fell) {
      if (--F.fell === 0) {
        S.follow = null; // she let go: talk to her again
        k.wait = 30;
      }
      return;
    }
    if (S.speed >= 3) {
      F.fell = 90;
      k.dir = 'down';
      // STAND-IN (Christian rewrites)
      say([[k.who, 'Too fast! I let go!']]);
      DLG.n4 = 1;
      return;
    }
    while (F.trail.length && !isIce(F.trail[0][0], F.trail[0][1])) F.trail.shift();
    const last = F.trail[0];
    if (
      last &&
      !(last[0] === G.x && last[1] === G.y) &&
      !(last[0] === k.x && last[1] === k.y) &&
      isIce(last[0], last[1]) &&
      !NPC.some(m => m !== k && present(m) && m.x === last[0] && m.y === last[1]) &&
      !tfAt0(last[0], last[1])
    ) {
      const dx = last[0] - k.x,
        dy = last[1] - k.y;
      k.x = last[0];
      k.y = last[1];
      if (Math.abs(dx) + Math.abs(dy) === 1) {
        k.mx = -dx;
        k.my = -dy;
        k.t = 1;
      }
      k.dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
      F.trail.shift();
    }
    if (Object.keys(F.got).length >= 4 && Math.abs(G.x - k.x) + Math.abs(G.y - k.y) <= 2 && !DLG) lapDone();
  }
  function lapDone() {
    S.follow = null;
    S.learner = 1;
    S.save();
    const k = byId('pv_kid'),
      pa = byId('pv_parent');
    if (typeof SFX !== 'undefined' && SFX.level) SFX.level();
    // STAND-IN (Christian rewrites)
    nsay(
      [
        [k.who, 'A whole lap! I did a whole lap!'],
        [pa.who, 'I saw! I saw the whole thing!'],
        [k.who, "You can let go now. I mean, you weren't holding on. I know. I can go by myself."],
        ['', 'She pushes off, wobbles, and doesn’t fall.'],
        ['', 'Her parent lets out a long breath and whispers thank you. To you, or to someone.'],
      ],
      () => (S.talks.pv_kid = 0)
    );
  }

  // ---------- each frame ----------
  function update() {
    S.on = active();
    if (!S.on || typeof G === 'undefined' || !G || G.inside || mode !== 'walk') return;
    if (S.fix && (!inPark(G.x, G.y, 12) || SKY.sunFix !== S.fix.sun)) releaseDay();
    const p = phase();
    if (p !== lastPhase) {
      if (lastPhase === NIGHT && p === EARLY) S.marks.length = 0;
      lastPhase = p;
      for (const n of NPC) n.wait = Math.min(n.wait, 10);
    }
    if (!inPark(G.x, G.y, 14)) return;
    // the player's steps: blade lines, the learner's trail, the ice segments you've been on
    const here = G.x + ',' + G.y;
    if (S.lastG !== here) {
      if (S.lastG) {
        const [lx, ly] = S.lastG.split(',').map(Number);
        if (S.follow) {
          S.follow.trail.push([lx, ly]);
          if (S.follow.trail.length > 3) S.follow.trail.shift();
        }
        if (S.laced && isIce(lx, ly) && isIce(G.x, G.y)) {
          const j = () => (Math.random() - 0.5) * 10;
          S.marks.push([
            lx * T + T / 2 + j(),
            ly * T + T * 0.75 + j() * 0.5,
            G.x * T + T / 2 + j(),
            G.y * T + T * 0.75 + j() * 0.5,
          ]);
          if (S.marks.length > 500) S.marks.shift();
        }
      }
      S.lastG = here;
      const seg = isIce(G.x, G.y) && ICE.get(here);
      if (seg && S.laced && !S.segs[seg]) {
        S.segs[seg] = 1;
        S.save();
      }
    }
    for (const n of NPC) if (present(n)) think(n);
    followUpdate();
    // boot prints don't show on the ice
    if (typeof WX !== 'undefined' && WX.prints && WX.prints.length)
      WX.prints = WX.prints.filter(q => !isIce(q.x, q.y));
    for (const q of S.spray) {
      q.x += q.vx;
      q.y += q.vy;
      q.vy += 0.1;
      q.life--;
    }
    S.spray = S.spray.filter(q => q.life > 0);
    birdsUpdate();
    // the sounds of the rinks: a puck off a stick or the boards, now and then, louder the nearer you are
    if (
      typeof tone === 'function' &&
      frozen() &&
      present(byId('pv_h1')) &&
      frame % 70 === 0 &&
      hash(frame, 41) % 3
    ) {
      const d = Math.abs(G.x - 844) + Math.abs(G.y - 1030);
      if (d < 16) {
        const v = 0.02 * (1 - d / 16);
        tone(hash(frame, 7) % 2 ? 1250 : 330, 0.03, 'square', v);
        if (hash(frame, 9) % 3 === 0) tone(180, 0.06, 'triangle', v, 0.05);
      }
    }
  }
  extend('npcUpdate', function (next) {
    next();
    try {
      update();
    } catch (e) {
      if (typeof loopErr === 'function') loopErr(e);
    }
  });
  function wetAt(x, y) {
    // the hose lays a thin coat: the lines under it go
    const x0 = x * T,
      y0 = y * T;
    S.marks = S.marks.filter(
      m =>
        !(
          (m[0] >= x0 - 4 && m[0] < x0 + T + 4 && m[1] >= y0 - 4 && m[1] < y0 + T + 4) ||
          (m[2] >= x0 - 4 && m[2] < x0 + T + 4 && m[3] >= y0 - 4 && m[3] < y0 + T + 4)
        )
    );
    S.wet = S.wet || {};
    S.wet[x + ',' + y] = 240;
  }

  // ---------- skating: glide, speed, stop by digging in, bump the boards ----------
  const OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };
  let suppress = false;
  extend('dirHeld', function (next) {
    return suppress ? null : next();
  });
  function sprayAt(x, y, dir, n) {
    const [dx, dy] = DIRS[dir] || [0, 0];
    for (let i = 0; i < (n || 6); i++)
      S.spray.push({
        x: x * T + T / 2 + dx * 8,
        y: y * T + T - 4 + dy * 4,
        vx: dx * (0.6 + Math.random()) + (Math.random() - 0.5) * 1.2,
        vy: -0.8 - Math.random() * 1.2,
        life: (18 + Math.random() * 8) | 0,
      });
  }
  function scrape(v) {
    if (typeof tone !== 'function') return;
    tone(1800 + Math.random() * 400, 0.06, 'sawtooth', v || 0.008);
    tone(900, 0.08, 'triangle', (v || 0.008) * 0.6);
  }
  extendMethod(MODES.walk, 'update', function (next) {
    const sk = S.on && G && !G.inside && S.laced && isIce(G.x, G.y) && !DLG;
    if (sk && P.t === 0) {
      const d = dirHeld();
      if (S.mom) {
        if (d && d === OPP[S.mom]) {
          // dig in: a hockey stop
          sprayAt(G.x, G.y, S.mom, 8);
          scrape(0.012);
          S.mom = null;
          S.speed = 0;
        } else {
          if (d && d !== S.mom) {
            S.mom = d;
            S.speed = Math.max(1, S.speed - 1);
          }
          const [dx, dy] = DIRS[S.mom],
            nx = G.x + dx,
            ny = G.y + dy;
          if (isIce(nx, ny) && tryMove(S.mom)) {
            S.speed = d === S.mom ? Math.min(4, S.speed + 0.5) : Math.max(1, S.speed - 0.25);
            if (hash(frame, 3) % 3 === 0) scrape(0.004);
          } else {
            // the edge of the ice, the boards, or someone: stop
            if (BOARDS.has(nx + ',' + ny) && S.speed >= 2) {
              if (typeof SFX !== 'undefined' && SFX.bump) SFX.bump();
              S.shake = 8;
            } else if (S.speed >= 1.5) scrape(0.01);
            sprayAt(G.x, G.y, S.mom, S.speed >= 2 ? 6 : 3);
            G.dir = S.mom;
            S.mom = null;
            S.speed = 0;
          }
        }
        suppress = true;
      } else if (d) {
        const [dx, dy] = DIRS[d];
        if (isIce(G.x + dx, G.y + dy)) {
          if (tryMove(d)) {
            S.mom = d;
            S.speed = 1;
          }
          suppress = true;
        }
      }
    } else if (!sk && P.t === 0) {
      S.mom = null;
      S.speed = 0;
    }
    try {
      next();
    } finally {
      suppress = false;
    }
    if (S.on && G && !G.inside && P.t > 0) {
      if (sk && S.mom) P.t = Math.max(0, P.t - [0, 0.02, 0.05, 0.08, 0.11][Math.floor(S.speed)] || 0);
      else if (S.laced && !isIce(G.x, G.y)) P.t = Math.min(1, P.t + 1 / 24); // walking on blade guards: slow
      if (P.t <= 0) {
        P.t = 0;
        P.mx = P.my = 0;
      }
    }
  });
  // no walking up into the boards or onto our people; never talk on a bump
  extend('tryMove', function (next, dir) {
    if (S.on && G && !G.inside && DIRS[dir]) {
      const [dx, dy] = DIRS[dir],
        n = pvAt(G.x + dx, G.y + dy);
      if (n && n.id === 'pv_kid' && S.follow && !S.follow.fell && n.t === 0) {
        // the learner holding on behind you: you change places, she doesn't block you
        n.x = G.x;
        n.y = G.y;
        S.follow.trail.length = 0;
      } else if (n) {
        G.dir = dir;
        return false;
      }
      // without skates the ice is slick: now and then you slide one more
      const ok = next(dir);
      if (
        ok &&
        !S.laced &&
        isIce(G.x, G.y) &&
        isIce(G.x + dx, G.y + dy) &&
        hash(G.x * 7 + G.steps, G.y) % 6 === 0
      )
        S.slip = dir;
      return ok;
    }
    return next(dir);
  });
  extendMethod(MODES.walk, 'update', function (next) {
    next();
    if (S.slip && P.t === 0 && !DLG) {
      const d = S.slip;
      S.slip = null;
      const [dx, dy] = DIRS[d];
      if (isIce(G.x + dx, G.y + dy) && tryMove(d)) {
        if (typeof SFX !== 'undefined' && SFX.cursor) SFX.cursor();
      }
    }
  });

  // ---------- big dialogs, readable and tappable on a phone ----------
  function nsay(lines, then) {
    say(lines, then);
    DLG.n4 = 1;
  }
  function nask(prompt, opts, who) {
    ask(prompt, opts);
    DLG.n4 = 1;
    if (who) DLG.lines = [[who, prompt]];
  }
  // a line or two, then a choice
  function talkAsk(lines, prompt, opts, who) {
    if (!lines.length) return nask(prompt, opts, who);
    nsay(lines, () => nask(prompt, opts, who));
  }
  const touch = () => typeof IS_TOUCH !== 'undefined' && IS_TOUCH;
  function drawN4(D) {
    const [who, s0] = D.lines[Math.min(D.i, D.lines.length - 1)];
    const s = String(s0);
    const fx = 12,
      lineH = 13;
    const all = wrap(s, SW - 16 - fx - 4, BIG),
      shown = wrap(s.slice(0, D.ch), SW - 16 - fx - 4, BIG);
    const h = Math.min(SH - 20, (who ? 22 : 10) + Math.max(3, all.length) * lineH + 8),
      y = SH - h - 4;
    win(4, y, SW - 8, h);
    if (who) txt(who, fx, y + 6, '#ffd860', 'left', BIG);
    shown.forEach((l, i) => txt(l, fx, y + (who ? 22 : 8) + i * lineH, '#fff', 'left', BIG));
    if (D.ch >= s.length && !D.opts && frame % 40 < 26)
      txt('▼', SW - 18, y + h - 14, '#ffd860', 'left', FONT);
    D.hits = null;
    if (D.opts && D.i === D.lines.length - 1 && D.n4panel && D.n4panel.kind === 'card')
      return drawCardChoice(D, y);
    if (D.opts && D.i === D.lines.length - 1) {
      const rowH = touch() ? 28 : 22,
        n = D.opts.length,
        oh = n * rowH + 10,
        ow = SW - 8,
        oy = Math.max(2, y - oh - 4);
      win(4, oy, ow, oh);
      D.hits = [];
      D.opts.forEach((o, i) => {
        const ry = oy + 5 + i * rowH,
          sel = i === D.sel;
        R(10, ry, ow - 12, rowH - 3, sel ? 'rgba(255,216,96,.22)' : 'rgba(255,255,255,.05)');
        if (sel) {
          R(10, ry, ow - 12, 1, '#ffd860');
          R(10, ry + rowH - 4, ow - 12, 1, '#ffd860');
        }
        let t = o.t;
        ctx.font = BIG;
        while (ctx.measureText('▶ ' + t).width > ow - 26 && t.length > 4) t = t.slice(0, -2);
        if (t !== o.t) t = t.slice(0, -1) + '…';
        txt(
          (sel ? '▶ ' : '  ') + t,
          14,
          ry + Math.round((rowH - 13) / 2) + 1,
          sel ? '#ffd860' : '#fff',
          'left',
          BIG
        );
        D.hits.push([i, 4, ry, SW - 4, ry + rowH - 3]);
      });
    }
  }
  extend('dlgDraw', function (next, ...a) {
    if (DLG && DLG.n4panel && DLG.n4panel.kind !== 'card') {
      try {
        drawPanel(DLG.n4panel);
      } catch (e) {}
    }
    if (DLG && DLG.n4) {
      try {
        return drawN4(DLG);
      } catch (e) {}
    }
    return next.apply(this, a);
  });
  (function taps() {
    const cv = ctx && ctx.canvas;
    if (!cv) return;
    cv.addEventListener(
      'pointerdown',
      e => {
        const D = DLG;
        if (!D || !D.n4 || !D.opts || !D.hits) return;
        const r = cv.getBoundingClientRect();
        if (!r.width) return;
        const ly = ((e.clientY - r.top) * SH) / r.height,
          lx = ((e.clientX - r.left) * SW) / r.width;
        const hit = D.hits.find(h => lx >= h[1] && lx <= h[3] && ly >= h[2] && ly <= h[4]);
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

  // ---------- talk ----------
  function nth(id) {
    const k = S.talks[id] || 0;
    S.talks[id] = k + 1;
    S.save();
    return k;
  }
  function face(n) {
    const dx = G.x - n.x,
      dy = G.y - n.y;
    n.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
  }
  function hello() {
    // STAND-IN (Christian rewrites)
    const p = phase();
    return p === EARLY ? 'Morning.' : p === NIGHT || p === EVENING ? 'Evening.' : 'Hi there.';
  }
  function talk(n) {
    n.talking = true;
    face(n);
    const back = () => {
      n.talking = false;
      n.wait = 40;
    };
    const k = nth(n.id);
    const p = phase();
    const W = n.who;
    const L = arr => arr.map(l => (Array.isArray(l) ? l : [W, l]));
    switch (n.id) {
      case 'pv_crew': {
        if (p === NIGHT) {
          // STAND-IN (Christian rewrites)
          const t = [
            [
              'Flooding. Thin coats, one at a time, or it freezes lumpy.',
              "Stay off where it's shiny. It needs an hour.",
            ],
            [
              "Everybody's lines from today, gone under a sixteenth of an inch of water. Clean page by morning.",
            ],
            ['Quiet out here this late. Just the hose and the brook.'],
            // a Stoic, in his own plain words, by what he does: STAND-IN (Christian rewrites)
            [
              ['', 'Snow starts again on the fresh coat. He doesn’t look up at it.'],
              'Weather isn’t mine. The hose is. I do the hose, and the rest does what it does.',
            ],
          ][k % 4];
          return nsay(L(t), back);
        }
        if (p === EARLY) {
          // STAND-IN (Christian rewrites)
          const t = [
            [
              hello() + " Scraping last night's snow off before anybody's on it.",
              'Three sheets to do. The big rink, the hockey rink, and the ice under the pavilion roof.',
            ],
            [
              'Somebody was out before me again. See the loop in the middle?',
              'Kids. They hop the bank before it sets.',
            ],
            [
              'We start in November. There are liners under the hockey rink and the pavilion floor, so those two freeze first.',
            ],
          ][k % 3];
          return nsay(L(t), back);
        }
        const all = SEGS.every(s => S.segs[s]);
        // STAND-IN (Christian rewrites)
        const t = [
          [
            hello() + ' Skating is free here. Any age. Nobody checks a ticket.',
            'The paths between the rinks are ice too. You can go rink to rink and never take your skates off.',
          ],
          [
            'The boards on the hockey rink came over from the old rink off First Avenue.',
            'That one the city and the youth hockey folks built together.',
          ],
          [
            p === EVENING
              ? 'Lights stay on till the warming house locks up. It locks itself.'
              : 'Warming house has heat and restrooms. Go thaw out your toes.',
          ],
          all
            ? [
                "You've been on every foot of ice in this park today. I watched you.",
                'Most people go round the big rink and home.',
              ]
            : ['Ever take the ice path out to the pavilion? Ice right in under the roof.'],
        ][k % 4];
        return nsay(L(t), back);
      }
      case 'pv_parent': {
        if (S.learner) {
          // STAND-IN (Christian rewrites)
          const t = [
            ['Now I’ll never get her off the ice.', "My feet are frozen and I don't even care."],
            [
              'In summer that pavilion has the farmers market, Saturday mornings, eight to noon.',
              'And when it rains on Music in the Park, the music just moves under the roof.',
            ],
            [
              'A family gave a big piece of the money for that roof. A foundation, a state grant, and the city did the rest.',
              'Volunteers built a lot of this park too. You can kind of tell. Everything is a little bit loved.',
            ],
          ][k % 3];
          return nsay(L(t), back);
        }
        if (!S.skates) {
          // STAND-IN (Christian rewrites)
          return talkAsk(
            L([
              hello() + " She wants to skate. She just won't leave the edge.",
              'Do you skate? My oldest outgrew these. They look about your size.',
            ]),
            'Borrow the skates?',
            [
              {
                t: 'BORROW THEM',
                f: () => {
                  S.skates = 1;
                  S.save();
                  if (typeof SFX !== 'undefined') SFX.ok();
                  // STAND-IN (Christian rewrites)
                  nsay(
                    [
                      ['', 'You got a pair of hockey skates, laces tied together, blade guards on.'],
                      [W, 'Lace up on a bench, or in the warming house where it’s warm.'],
                      [W, 'And if she asks you to go around with her... I would owe you.'],
                    ],
                    back
                  );
                },
              },
              { t: 'NOT RIGHT NOW', f: back },
            ],
            W
          );
        }
        // STAND-IN (Christian rewrites)
        const t = [
          [
            S.laced
              ? 'Look at you. Ask her. She won’t say yes to me.'
              : 'Lace up on the bench. The skates won’t bite.',
          ],
          [
            'I tell her the ice is the same in the middle as at the edge. She doesn’t believe me.',
            'She’d believe a kid.',
          ],
          // a parent's prayer, and her eyes never leave the ice: STAND-IN (Christian rewrites)
          [
            [
              '',
              'She shuts her eyes a second, lips moving. Then she opens them, and doesn’t take them off her daughter.',
            ],
            'I asked God to keep her upright. I’m still watching. I don’t think He minds the help.',
          ],
        ][k % 3];
        return nsay(L(t), back);
      }
      case 'pv_kid': {
        if (S.learner) {
          // STAND-IN (Christian rewrites)
          const t = [
            ['Look! I can turn now! Kind of!'],
            p === LATE
              ? ['I went on the ice path! The whole way to the little house!']
              : ['Mom says I can come every time it’s cold.', 'It’s always cold.'],
            S.cardDone
              ? [
                  'The bird lady showed me rabbit feet in the snow!',
                  'The big ones go in front. That’s so weird.',
                ]
              : ['Falling doesn’t even hurt. Much.'],
          ][k % 3];
          return nsay(L(t), back);
        }
        if (S.follow) return nsay(L(['Not too fast. Go round the corners. All four.']), back);
        if (!S.laced) {
          // STAND-IN (Christian rewrites)
          const t = [
            ["I'm not scared. I'm just staying by the edge."],
            ['The middle is too far from everything.'],
          ][k % 2];
          return nsay(L(t), back);
        }
        // STAND-IN (Christian rewrites)
        return talkAsk(
          L(['You have skates on.', 'Will you go around with me? Slow?']),
          'Take her round the big rink?',
          [
            {
              t: 'GO ROUND SLOWLY',
              f: () => {
                startLap();
                back();
                // STAND-IN (Christian rewrites)
                nsay([
                  [
                    '',
                    'She lets go of the edge. Touch all four corners of the big rink. If you go fast, she can’t keep up.',
                  ],
                ]);
              },
            },
            { t: 'NOT YET', f: back },
          ],
          W
        );
      }
      case 'pv_old':
        return oldTalk(n, k, back);
      case 'pv_bird':
        return birdTalk(n, k, back);
      case 'pv_h1':
      case 'pv_h2':
        return hockeyTalk(n, k, back);
      case 'pv_shy':
        return shyTalk(n, k, back);
      case 'pv_ski': {
        // STAND-IN (Christian rewrites)
        const t = [
          [
            hello() +
              ' This is the Springbrook Trail. In winter you can ski it, snowshoe it, or just walk it.',
            'There are eighteen hundred feet of boardwalk on it inside the city.',
          ],
          [
            'The real ski trail is out off Byrne Road.',
            'They started a kids’ ski program out there. January 2020 was its second winter.',
          ],
          ['Wax for the cold today. The snow’s squeaky.'],
        ][k % 3];
        return nsay(L(t), back);
      }
      case 'pv_sk1': {
        // STAND-IN (Christian rewrites)
        const t = [
          ['Counter-clockwise, everybody. Nobody wrote it down. Everybody knows.'],
          ['I come at lunch. Ten laps and back to work.'],
        ][k % 2];
        return nsay(L(t), back);
      }
      case 'pv_sk2': {
        // STAND-IN (Christian rewrites)
        const t = [
          ['Race you to the pavilion! ...Kidding. Mostly.'],
          ['The ice paths are the best part. It’s like a road just for skates.'],
        ][k % 2];
        return nsay(L(t), back);
      }
    }
    back();
  }
  extend('npcTalk', function (next, n) {
    if (n && typeof n.id === 'string' && n.id.startsWith('pv_')) return talk(n);
    return next(n);
  });

  // the old-timer
  function oldTalk(n, k, back) {
    const W = n.who;
    if (S.coal === 1) {
      S.coal = 2;
      S.save();
      // STAND-IN (Christian rewrites)
      return nsay(
        [
          ['', 'You show him the lump of coal.'],
          [W, 'Ha. Well, look at that. Coal.'],
          [
            W,
            'You know what this was, before it was a park? The railroad’s beltline. Tracks, sheds, a coal yard, an oil co-op.',
          ],
          [
            W,
            'And when Spring Brook came over its banks, this is where it came. Last time was March of 2004.',
          ],
          [
            W,
            'Then the city turned the flood ground into this. The worst of the old dirt is under the blacktop lot. Capped, they say.',
          ],
          [W, 'Keep that. Not everybody gets to hold the last of a coal yard.'],
        ],
        back
      );
    }
    if (S.oq === 2) {
      // STAND-IN (Christian rewrites)
      const t = [
        [
          'A roof over the ice. When I was a boy the ice was wherever the cold put it.',
          'Thank you for going to look. You could have just said "sure."',
        ],
        [
          'The town was almost called Springbrook, you know. A petition, November 1880. Antigo won, fifty to nine.',
        ],
        [
          'Antigo comes from the old name for this water. Nequi-Antigo-Seebeh.',
          'A history from 1922 says it means "balsam evergreen river."',
        ],
        // Catholic, in his own words: Mass first, then the ice. STAND-IN (Christian rewrites)
        [
          'Sundays I go to the nine o’clock Mass first. Then the ice.',
          'My mother’s rule. God first, then skates. Never the skates instead.',
          ['', 'He pats his coat pocket. A rosary clicks against his house keys.'],
        ],
      ][k % 4];
      return nsay(
        t.map(l => (Array.isArray(l) ? l : [W, l])),
        back
      );
    }
    if (S.oq === 1) {
      // STAND-IN (Christian rewrites)
      return talkAsk([[W, 'Well? Did you go see?']], 'Tell him what the pavilion looked like.', [
        { t: 'DOORS UP, ICE RIGHT IN UNDER THE ROOF', f: () => oldAnswer(n, 'up', back) },
        { t: 'DOORS DOWN, THE WALLS SHUT', f: () => oldAnswer(n, 'down', back) },
        {
          t: "I HAVEN'T BEEN YET",
          f: () => nsay([[W, "Take your time. I've got a bench and nowhere to be."]], back),
        },
      ]);
    }
    // first meeting
    if (k === 0) {
      // STAND-IN (Christian rewrites)
      return nsay(
        [
          [W, hello() + ' Sit, if you want. This bench is warmer than it looks. It isn’t warm.'],
          [W, 'When I was your age the big rink was out on Antigo Lake. A warming house, lights, music.'],
          [
            W,
            'Hundreds of us a day, round and round. Fifties, sixties. I can still hear the music if I don’t try to.',
          ],
        ],
        back
      );
    }
    // STAND-IN (Christian rewrites)
    return talkAsk(
      [
        [W, 'They tell me the ice runs right in under the pavilion roof now. Doors up and everything.'],
        [W, "I can't get over there on this footing. Not with the cane."],
      ],
      'Go and look for him?',
      [
        {
          t: "I'LL GO LOOK",
          f: () => {
            S.oq = 1;
            S.saw = '';
            S.save();
            nsay([[W, "Don't tell me what you think. Tell me what you see."]], back);
          },
        },
        { t: 'MAYBE LATER', f: back },
      ]
    );
  }
  function oldAnswer(n, said, back) {
    const W = n.who;
    if (!S.saw) {
      // STAND-IN (Christian rewrites)
      return nsay(
        [
          [W, 'Hm. You came from the wrong direction for that.'],
          [W, 'Go on over. I’ll be right here.'],
        ],
        back
      );
    }
    if (said !== S.saw) {
      // STAND-IN (Christian rewrites)
      return nsay(
        [
          [W, 'Is that what you saw? Or what you figured?'],
          [W, 'Go have another look. Things change out here.'],
        ],
        back
      );
    }
    S.oq = 2;
    S.save();
    if (typeof SFX !== 'undefined' && SFX.free) SFX.free();
    // STAND-IN (Christian rewrites)
    const lines =
      said === 'up'
        ? [
            [W, 'Doors up. Ice under a roof.'],
            [W, "Then I'm going to go and see it. Slow, but I'm going."],
            ['', 'He gets up, sets his cane, and starts across the snow toward the pavilion.'],
          ]
        : [
            [W, 'Doors down. Too cold for them today, or the snow’s blowing in.'],
            [W, "Then I'll go stand where they'll open. I've waited longer for less."],
            ['', 'He gets up, sets his cane, and starts across the snow toward the pavilion.'],
          ];
    nsay(lines, back);
  }

  // the hockey players and the kid at the boards
  function hockeyTalk(n, k, back) {
    const W = n.who;
    if (S.puck === 1) {
      // STAND-IN (Christian rewrites)
      return talkAsk(
        [[W, 'Is that our puck? Where was it?']],
        'The puck.',
        [
          {
            t: 'HAND IT BACK',
            f: () => {
              S.puck = 2;
              S.save();
              if (typeof SFX !== 'undefined') SFX.ok();
              // STAND-IN (Christian rewrites)
              talkAsk(
                [[W, 'In the brook wall? Of course it was. Thanks. Game on.']],
                'The kid at the boards has watched all afternoon.',
                [
                  {
                    t: 'ASK IF HE CAN PLAY',
                    f: () => {
                      shyIn(false);
                      nsay(
                        [
                          [W, "Him? He's been standing there an hour. Why didn't he say?"],
                          [W, 'Hey! You! Get your skates on, we need a fourth.'],
                        ],
                        back
                      );
                    },
                  },
                  { t: 'SAY NOTHING', f: back },
                ],
                W
              );
            },
          },
          { t: 'NOT YET', f: back },
        ],
        W
      );
    }
    if (S.puck === 2 || S.shy) {
      // STAND-IN (Christian rewrites)
      const t = [
        [
          'Home for break. We played pickup every Christmas break in high school.',
          S.shy ? 'The new kid’s got a better wrist than me.' : 'Nobody’s ever too old for a pickup game.',
        ],
        [
          'Youth hockey started out on the old outdoor rink at Lake Park, my dad says.',
          'Then the town built the indoor rink at the fairgrounds. Paid for it with soup and pretzels.',
        ],
        ['Chicken dumpling soup and thousands of pretzels at the concession stand. I’m not kidding.'],
      ][k % 3];
      return nsay(
        t.map(l => [W, l]),
        back
      );
    }
    S.hq = 1;
    S.save();
    // STAND-IN (Christian rewrites)
    const t = [
      [W, 'Our only puck went over the boards. Way over. Toward the brook.'],
      [
        W,
        n.id === 'pv_h1' ? 'Somebody shot it like they were mad at it.' : 'He shot it. He knows what he did.',
      ],
      [W, 'If you see a black thing in the snow, that’s probably it. Probably.'],
    ];
    return nsay(t, back);
  }
  function shyIn(gave) {
    S.shy = 1;
    S.shyGave = gave ? 1 : 0;
    S.save();
    const s = byId('pv_shy');
    s.skater = 1;
    s.wait = 30;
  }
  function shyTalk(n, k, back) {
    const W = n.who;
    if (S.shy) {
      // STAND-IN (Christian rewrites)
      const t = [
        [
          S.shyGave
            ? 'I gave it back and they just... let me play. Just like that.'
            : 'They asked me in. I was going to ask. Probably.',
        ],
        ['My skates were in my bag the whole time.'],
        ['Outdoor ice is better. Don’t tell the indoor rink.'],
      ][k % 3];
      return nsay(
        t.map(l => [W, l]),
        back
      );
    }
    if (S.puck === 1) {
      // STAND-IN (Christian rewrites)
      return talkAsk(
        [
          [W, 'You found their puck?'],
          [W, 'You should give it back to them.'],
        ],
        'Give the puck to him?',
        [
          {
            t: 'YOU TAKE IT TO THEM',
            f: () => {
              S.puck = 2;
              shyIn(true);
              if (typeof SFX !== 'undefined' && SFX.free) SFX.free();
              // STAND-IN (Christian rewrites)
              nsay(
                [
                  ['', 'He holds the puck like it might bite. Then he goes through the gate with it.'],
                  ['Hockey Player', 'Hey, you found it! You play? Get your skates on, we need a fourth.'],
                ],
                back
              );
            },
          },
          { t: 'KEEP IT FOR NOW', f: back },
        ],
        W
      );
    }
    // STAND-IN (Christian rewrites)
    const t = [
      ["I'm just watching."],
      ['I have skates. They’re in my bag. I’m just watching.'],
      ['They’re home from college. They’re really good.'],
    ][k % 3];
    return nsay(
      t.map(l => [W, l]),
      back
    );
  }

  // the birdwatcher and the tracks
  const TRACK_INFO = {
    // STAND-IN (Christian rewrites)
    sq: [
      'Grey squirrel',
      'Four prints in a bunch, the two big back feet landing ahead of the small front ones, and the line runs to a tree.',
    ],
    rab: [
      'Cottontail rabbit',
      'A Y: two small front prints one behind the other, then the two long back feet side by side out in front.',
    ],
    crow: ['Crow', 'Three toes forward and one back, one foot after the other. Walking, not hopping.'],
    dog: ['Dog', 'Four toes and claw marks, wandering everywhere at once. And boot prints right beside it.'],
    fox: ['Red fox', 'Small neat prints in one straight line, each foot set right where the last one was.'],
    deer: ['White-tailed deer', 'Two halves of a pointed heart, the hoof split down the middle.'],
  };
  const GUIDE = ['sq', 'rab', 'crow', 'dog', 'fox', 'deer'];
  const SHORT = { sq: 'SQUIRREL', rab: 'RABBIT', crow: 'CROW', dog: 'DOG', fox: 'FOX', deer: 'DEER' };
  function birdTalk(n, k, back) {
    const W = n.who;
    if (phase() === LATE && S.cardDone && S.learner) {
      // STAND-IN (Christian rewrites)
      return nsay(
        [
          [W, 'She found the rabbit tracks before I did. I didn’t say a word.'],
          [W, 'That’s the whole trick. Don’t say a word. Let them look.'],
        ],
        back
      );
    }
    if (S.cardDone) {
      // STAND-IN (Christian rewrites)
      const t = [
        ['Black-capped chickadees. They stay all winter. Listen: they say their own name.'],
        [
          'This brook runs right under the 600 block of Fifth, you know. A reporter walked it in waders in 2005.',
        ],
        ['The tracks are new every snow. The card is the same. That’s the good part.'],
        // quiet attention, a secular voice in its own words: STAND-IN (Christian rewrites)
        [
          [
            '',
            'A chickadee lands a yard from her boot. She doesn’t lift the binoculars. She just goes still.',
          ],
          'My father called paying attention the nearest thing he had to prayer.',
          'I never decided if he was right. I just kept paying it.',
        ],
      ][k % 4];
      return nsay(
        t.map(l => (Array.isArray(l) ? l : [W, l])),
        back
      );
    }
    const got = Object.keys(S.tr).length;
    if (S.card) {
      if (got >= 4) {
        S.cardDone = 1;
        S.save();
        if (typeof SFX !== 'undefined' && SFX.level) SFX.level();
        // STAND-IN (Christian rewrites)
        return nsay(
          [
            [W, 'All four. Squirrel, rabbit, crow, dog.'],
            [
              W,
              'You know what you did? You looked at the thing itself. Most people look at the card and decide.',
            ],
            [W, 'Keep the card. Next snow, they’ll all be new.'],
          ],
          back
        );
      }
      // STAND-IN (Christian rewrites)
      return nsay(
        [
          [W, got + ' of 4 so far. Look close, then look at the card.'],
          [W, 'Snow’s best near the trees, the brook, the paths. Anywhere something wanted to go.'],
        ],
        back
      );
    }
    // STAND-IN (Christian rewrites)
    return talkAsk(
      [
        [W, hello() + ' I keep a winter list. Birds, mostly. Anything, really.'],
        [W, 'Fresh snow last night. Everybody who came through the park wrote their name in it.'],
        [W, 'Four sets of tracks out there. Want my card? Six kinds on it. Not all of them came by.'],
      ],
      'Take the track card?',
      [
        {
          t: 'TAKE THE CARD',
          f: () => {
            S.card = 1;
            S.save();
            if (typeof SFX !== 'undefined') SFX.ok();
            // STAND-IN (Christian rewrites)
            nsay(
              [
                ['', 'You got a worn index card with six sets of tracks drawn on it.'],
                [
                  W,
                  'When you find tracks, look at them close up. Then match the shape. Not the guess. The shape.',
                ],
              ],
              back
            );
          },
        },
        { t: 'NOT NOW', f: back },
      ],
      W
    );
  }

  // ---------- the panels: a close look at tracks, and the card ----------
  // drawn track patterns, in panel pixels, each a list of prints
  function drawPrint(kind, x, y, s, col) {
    const c = col || '#5a6a82';
    const dot = (a, b, w, h) =>
      R(
        Math.round(x + a * s),
        Math.round(y + b * s),
        Math.max(1, Math.round(w * s)),
        Math.max(1, Math.round(h * s)),
        c
      );
    if (kind === 'paw') {
      dot(-2, 0, 4, 3);
      dot(-3, -3, 1, 1);
      dot(-1, -4, 1, 1);
      dot(1, -4, 1, 1);
      dot(3, -3, 1, 1);
    } else if (kind === 'pawc') {
      // with claws
      dot(-2, 0, 4, 3);
      dot(-3, -3, 1, 2);
      dot(-1, -4, 1, 2);
      dot(1, -4, 1, 2);
      dot(3, -3, 1, 2);
    } else if (kind === 'small') dot(-1, -1, 2, 2);
    else if (kind === 'long') dot(-1, -3, 2, 6);
    else if (kind === 'bird') {
      dot(0, -4, 1, 5);
      dot(-2, -3, 1, 1);
      dot(-1, -2, 1, 1);
      dot(2, -3, 1, 1);
      dot(1, -2, 1, 1);
      dot(0, 1, 1, 2);
    } else if (kind === 'hoof') {
      dot(-2, -2, 2, 4);
      dot(0, -2, 2, 4);
      dot(-1, -3, 1, 1);
      dot(0, -3, 1, 1);
    } else if (kind === 'boot') {
      dot(-1, -3, 3, 4);
      dot(-1, 2, 3, 2);
    }
  }
  // a whole trail of one animal, along +y (up the panel is ahead)
  function drawTrail(id, cx, cy, s, len) {
    const P = (kind, a, b) => drawPrint(kind, cx + a * s, cy + b * s, s);
    const top = -len / (2 * s) + 4,
      bot = len / (2 * s) - 4;
    if (id === 'sq')
      for (let b = bot; b > top; b -= 14) {
        P('small', -3, b);
        P('small', 3, b);
        P('paw', -4, b - 6);
        P('paw', 4, b - 6);
      }
    else if (id === 'rab')
      for (let b = bot; b > top + 4; b -= 16) {
        P('small', 0, b);
        P('small', 0, b - 4);
        P('long', -3, b - 10);
        P('long', 3, b - 10);
      }
    else if (id === 'crow') for (let b = bot, i = 0; b > top; b -= 7, i++) P('bird', i % 2 ? 2 : -2, b);
    else if (id === 'dog') {
      const wob = [0, 3, -2, 5, 1, -4, 2, -1, 4];
      for (let b = bot, i = 0; b > top; b -= 6, i++) P('pawc', wob[i % wob.length] + (i % 2 ? 3 : -3), b);
      for (let b = bot - 2, i = 0; b > top; b -= 9, i++) P('boot', -11 + (i % 2 ? 2 : -1), b);
    } else if (id === 'fox') for (let b = bot; b > top; b -= 6) P('paw', 0, b);
    else if (id === 'deer') for (let b = bot, i = 0; b > top; b -= 9, i++) P('hoof', i % 2 ? 2 : -2, b);
  }
  // the close look: a strip of snow with the tracks running across it (no name)
  function closeStrip(id, x, y, w, h) {
    win(x - 4, y - 4, w + 8, h + 8);
    R(x, y, w, h, '#eef2f7');
    for (let i = 0; i < 50; i++) {
      const q = hash(i * 13, id.length * 7);
      R(x + (q % w), y + ((q >> 7) % h), 3, 1, '#dbe3ee');
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(-Math.PI / 2);
    drawTrail(id, 0, 0, 2, w + 40);
    ctx.restore();
  }
  function drawPanel(pn) {
    if (pn.kind === 'close') {
      const w = Math.min(SW - 24, 300),
        h = 70,
        x = (SW - w) >> 1,
        y = Math.max(8, Math.round((SH - 90 - h) / 2));
      closeStrip(pn.id, x, y, w, h);
    }
  }
  // the birdwatcher's card as the choice itself: the tracks in the snow on top, her six drawings below, tap one
  function drawCardChoice(D, boxY) {
    const pn = D.n4panel,
      x0 = 8,
      W = SW - 16;
    const stripH = 50;
    closeStrip(pn.id, x0 + 4, 8, W - 8, stripH);
    const top = 8 + stripH + 10,
      laterH = touch() ? 26 : 20,
      avail = boxY - top - laterH - 10,
      ch = Math.max(60, Math.min(124, Math.floor(avail / 2))),
      cols = 3,
      cw = Math.floor(W / cols);
    R(x0 - 2, top - 2, cw * cols + 4, ch * 2 + 4, OUTC);
    R(x0 - 1, top - 1, cw * cols + 2, ch * 2 + 2, '#f4ecd8');
    D.hits = [];
    GUIDE.forEach((id, i) => {
      const cx = x0 + (i % cols) * cw,
        cy = top + Math.floor(i / cols) * ch;
      const sel = D.sel === i;
      if (sel) R(cx + 1, cy + 1, cw - 2, ch - 2, 'rgba(216,160,48,.38)');
      R(cx + cw - 1, cy, 1, ch, '#cbbd9e');
      R(cx, cy + ch - 1, cw, 1, '#cbbd9e');
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx + 2, cy + 2, cw - 4, ch - 20);
      ctx.clip();
      ctx.translate(cx + cw / 2, cy + (ch - 18) / 2);
      ctx.rotate(-Math.PI / 2);
      drawTrail(id, 0, 0, 2, cw + 30);
      ctx.restore();
      txt(SHORT[id], cx + cw / 2, cy + ch - 15, sel ? '#8a1e26' : '#3a2a1a', 'center', BIG);
      if (sel) {
        R(cx + 1, cy + 1, cw - 2, 1, '#8a1e26');
        R(cx + 1, cy + ch - 2, cw - 2, 1, '#8a1e26');
      }
      D.hits.push([i, cx, cy, cx + cw, cy + ch]);
    });
    // the seventh choice: not now
    const ly = top + ch * 2 + 6,
      sel = D.sel === GUIDE.length,
      lw = 176;
    win(SW - lw - 8, ly, lw, laterH);
    txt(
      (sel ? '▶ ' : '  ') + D.opts[GUIDE.length].t,
      SW - lw,
      ly + Math.round((laterH - 12) / 2),
      sel ? '#ffd860' : '#fff',
      'left',
      BIG
    );
    D.hits.push([GUIDE.length, SW - lw - 8, ly, SW - 8, ly + laterH]);
  }
  function lookTracks(t) {
    const rot = 0;
    if (S.tr[t.id]) {
      // STAND-IN (Christian rewrites)
      nsay([['', TRACK_INFO[t.id][0] + '. ' + TRACK_INFO[t.id][1]]]);
      DLG.n4panel = { kind: 'close', id: t.id, rot };
      return;
    }
    if (!S.card) {
      // STAND-IN (Christian rewrites)
      nsay([
        ['', 'Tracks in the fresh snow. Something came through here since last night.'],
        ['', 'You look at them a long time. You don’t know whose they are.'],
      ]);
      DLG.n4panel = { kind: 'close', id: t.id, rot };
      return;
    }
    // STAND-IN (Christian rewrites)
    nsay([['', 'Tracks in the fresh snow. You crouch and look close.']], () => {
      nask(
        'Which ones on the card match?',
        GUIDE.map(id => ({ t: SHORT[id], f: () => matchTrack(t, id) })).concat([
          { t: 'NOT SURE YET', f: () => {} },
        ])
      );
      DLG.n4panel = { kind: 'card', id: t.id };
    });
    DLG.n4panel = { kind: 'close', id: t.id, rot };
  }
  function matchTrack(t, id) {
    if (id === t.id) {
      S.tr[t.id] = 1;
      S.save();
      if (typeof SFX !== 'undefined') SFX.ok();
      const got = Object.keys(S.tr).length;
      // STAND-IN (Christian rewrites)
      nsay([
        ['', 'You pencil a tick by the ' + TRACK_INFO[id][0].toLowerCase() + '. ' + TRACK_INFO[id][1]],
        ['', got + ' of 4 found.' + (got >= 4 ? ' Show the birdwatcher.' : '')],
      ]);
      DLG.n4panel = { kind: 'close', id: t.id, rot: 0 };
      return;
    }
    if (typeof SFX !== 'undefined' && SFX.no) SFX.no();
    // a hint about how to look, never which one it is
    // STAND-IN (Christian rewrites)
    const hints = [
      'Count how many feet came down together.',
      'Look at the toes. How many, and which way?',
      'Is it one straight line, or all over the place?',
      'Look at what is next to the tracks, too.',
    ];
    nsay([
      ['', 'You hold the card beside the snow. Not quite.'],
      ['', hints[(t.x + t.y + id.length) % hints.length]],
    ]);
    DLG.n4panel = { kind: 'close', id: t.id, rot: 0 };
  }

  // ---------- looking at things in the park ----------
  function lookHere(x, y) {
    const tr = trackAt(x, y);
    if (tr) return (lookTracks(tr), true);
    if (x === PUCK[0] && y === PUCK[1] && S.puck === 0 && frozen()) {
      S.puck = 1;
      S.save();
      if (typeof SFX !== 'undefined') SFX.ok();
      // STAND-IN (Christian rewrites)
      nsay([
        ['', 'Something black in the snow on top of the brook’s stone wall. You dig it out.'],
        ['', 'A hockey puck, cold as a stone.' + (S.hq ? '' : ' Somebody will want it.')],
      ]);
      return true;
    }
    if (x === COAL[0] && y === COAL[1] && S.coal === 0) {
      S.coal = 1;
      S.save();
      if (typeof SFX !== 'undefined') SFX.ok();
      // STAND-IN (Christian rewrites)
      nsay([
        ['', 'Something black in the snow. You dig it out.'],
        ['', 'Not a puck. A lump of coal, black and light, with a shine where it broke.'],
        ['', 'You put it in your pocket.'],
      ]);
      return true;
    }
    if (BOARDS.has(x + ',' + y) && frozen()) {
      // STAND-IN (Christian rewrites)
      nsay([
        ['', 'The boards. Scuffed black at puck height, the paint chipped where the gate swings.'],
        ['', 'They came here from the old rink off First Avenue.'],
      ]);
      return true;
    }
    if (isGoal(x, y)) {
      nsay([['', 'A hockey net, frozen stiff. The mesh rings like a bell if you flick it.']]); // STAND-IN (Christian rewrites)
      return true;
    }
    if (POLES.some(q => q[0] === x && q[1] === y)) {
      // STAND-IN (Christian rewrites)
      nsay([
        [
          '',
          lightsOn()
            ? 'The rink lights, on. The ice under them goes gold.'
            : 'A rink light on a tall pole. The rinks are lit for evening skating.',
        ],
      ]);
      return true;
    }
    if (
      isIce(x, y) &&
      ICE.get(x + ',' + y) === 'big' &&
      loopsShow() &&
      Math.abs(x - 842) <= 2 &&
      Math.abs(y - 1022) <= 2
    ) {
      lookLoops();
      return true;
    }
    return false;
  }
  function lookIce(x, y) {
    if (isIce(x, y)) {
      const seg = ICE.get(x + ',' + y);
      // STAND-IN (Christian rewrites)
      const say1 = {
        big:
          'The big rink. ' +
          (S.marks.length > 20
            ? 'Your own blade lines are all over it now.'
            : 'Scratched white by a day of skates.'),
        hockey: 'The hockey rink. Pucks have chipped little moons into the ice.',
        pavilion: doorsUp()
          ? 'The ice runs right in under the pavilion roof. The big doors are up.'
          : 'The ice runs up to the pavilion. Its big doors are down.',
        north: 'An ice path, one skate wide and a half. It runs to the pavilion.',
        east: 'The ice path to the warming house. Somebody has dropped a mitten on it, and somebody else has put it on a snowbank.',
        loop: 'An ice path round to the hockey rink. You can hear the pucks from here.',
        south: 'The short ice path between the big rink and the boards.',
      }[seg];
      if (say1) {
        if (seg === 'pavilion') pavilionSeen();
        nsay([['', say1]]);
        return true;
      }
    }
    return false;
  }
  function pavilionSeen() {
    if (S.oq === 1) {
      S.saw = doorsUp() ? 'up' : 'down';
      S.save();
    }
  }
  function lookPavilion() {
    pavilionSeen();
    const up = doorsUp();
    // STAND-IN (Christian rewrites)
    nsay([
      [
        '',
        up
          ? 'The pavilion. Its big garage-style doors are rolled up, and the ice runs right in under the roof.'
          : 'The pavilion. Its big garage-style doors are down, the walls shut against the weather.',
      ],
      ['', 'In summer this is the farmers market and the band concerts. The roof went up in 2017.'],
    ]);
  }
  function lookLoops() {
    const D = S.door;
    D.seen = true;
    S.save();
    for (const h of D.hooks) {
      try {
        const r = h(S, 'look');
        if (r) return nsay(r);
      } catch (e) {}
    }
    // STAND-IN (Christian rewrites)
    nsay([
      [
        '',
        'One blade line on the fresh ice. It loops and crosses itself and loops again, without ever lifting.',
      ],
      ['', 'From here it almost looks like handwriting.'],
      ['', 'It doesn’t say anything.'],
    ]);
  }
  const loopsShow = () => frozen() && phase() === EARLY;

  // the warming house
  function warmingHouse() {
    const p = phase();
    if (!whOpen()) {
      // STAND-IN (Christian rewrites)
      return talkAsk(
        [['', 'The warming house is dark. The door locked itself at closing.']],
        'Night in the park.',
        [
          ...(S.laced ? [{ t: 'TAKE YOUR SKATES OFF', f: () => unlace() }] : []),
          {
            t: 'GO HOME TILL MORNING',
            f: () => {
              moveDayTo(EARLY);
              S.marks.length = 0;
              // STAND-IN (Christian rewrites)
              nsay([
                [
                  '',
                  'You go home. Behind you the crew runs the hose over the big rink in the dark, a thin coat at a time.',
                ],
                ['', 'Morning. The ice is new.'],
              ]);
            },
          },
          { t: 'STAY OUT A WHILE', f: () => {} },
        ]
      );
    }
    const nextP = p === EVENING ? NIGHT : p + 1;
    const until = ['', 'till midday', 'till the light goes', 'till the lights come on', 'till closing'][
      nextP
    ];
    const opts = [
      {
        t: 'WARM UP ' + until.toUpperCase(),
        f: () => {
          moveDayTo(nextP);
          // STAND-IN (Christian rewrites)
          nsay([
            [
              '',
              [
                '',
                'The heater ticks. Somebody’s boots steam on the mat. You thaw out your toes.',
                'The window fogs. When you wipe it, the shadows on the snow are long and blue.',
                'You warm up. Outside, the rink lights come on, one pole, then the next.',
                'You warm up till a voice says ten minutes to close. The door will lock itself.',
              ][nextP],
            ],
          ]);
        },
      },
    ];
    if (S.skates)
      opts.push(
        S.laced
          ? { t: 'TAKE YOUR SKATES OFF', f: () => unlace() }
          : { t: 'LACE UP YOUR SKATES', f: () => lace() }
      );
    opts.push({ t: 'READ THE WALL', f: () => readWall() });
    opts.push({ t: 'BACK OUT', f: () => {} });
    // STAND-IN (Christian rewrites)
    talkAsk(
      [
        [
          '',
          p === EARLY
            ? 'The warming house. The heater just kicked on. Benches, a rubber mat, restrooms in back.'
            : 'The warming house. Heat, benches, a rubber mat chewed by a thousand blades, restrooms in back.',
        ],
      ],
      'The warming house (' + PHASE_NAME[p].toLowerCase() + ').',
      opts
    );
  }
  function lace() {
    S.laced = 1;
    S.save();
    if (typeof SFX !== 'undefined') SFX.ok();
    nsay([
      ['', 'You lace the skates tight, pull the guards off, and stand up a whole inch taller.'],
      ['', 'On the ice: push to glide. Push the other way to stop.'],
    ]); // STAND-IN (Christian rewrites)
  }
  function unlace() {
    S.laced = 0;
    S.mom = null;
    S.save();
    nsay([['', 'You unlace the skates. Your feet feel enormous and slow.']]); // STAND-IN (Christian rewrites)
  }
  function readWall() {
    // STAND-IN (Christian rewrites)
    nsay([
      ['', 'HOURS are posted by the door. Under them: the door locks automatically at closing.'],
      [
        '',
        'An old flyer, sun-faded: Winter Fun and Family Wellness Day, Sunday, Feb. 9, 2020, 11 to 1. Sleigh rides, campfires, s’mores.',
      ],
      ['', 'Another: the sled hill off First Avenue got a stairway in fall 2019.'],
      ['', 'And one in kid handwriting: LOST, ONE MITTEN, RED. FOUND, ONE MITTEN, BLUE.'],
    ]);
  }
  function atWH(x, y) {
    return (
      !!WH &&
      x >= Math.floor(WH.pxMin) &&
      x <= Math.ceil(WH.pxMax) - 1 &&
      y >= Math.floor(WH.pyMin) &&
      y <= Math.ceil(WH.pyMax) - 1
    );
  }
  function benchAt(x, y) {
    if (BENCHES.some(q => q[0] === x && q[1] === y)) return true;
    return (
      typeof PROPS !== 'undefined' &&
      PROPS.some(q => q.k === 'bench' && Math.floor(q.x) === x && Math.floor(q.y) === y)
    );
  }

  extend('lookAt', function (next, x, y) {
    if (S.on && G && !G.inside && inPark(x, y, 2)) {
      try {
        if (pvAt(x, y)) return next(x, y);
        if (lookHere(x, y)) return;
        const b = typeof bldgAtM === 'function' ? bldgAtM(x, y) : null;
        if ((b && WH && b === WH) || atWH(x, y)) return warmingHouse();
        if (b && PAV && b === PAV && frozen() && y >= 1008) return lookPavilion();
        if (lookIce(x, y)) return;
        if (S.skates && benchAt(x, y)) {
          // STAND-IN (Christian rewrites)
          return talkAsk([['', 'A park bench, a cap of snow on it.']], 'Sit a minute?', [
            S.laced
              ? { t: 'TAKE YOUR SKATES OFF', f: () => unlace() }
              : { t: 'LACE UP YOUR SKATES', f: () => lace() },
            { t: 'GET UP', f: () => {} },
          ]);
        }
      } catch (e) {
        if (typeof loopErr === 'function') loopErr(e);
      }
    }
    return next(x, y);
  });
  // riding over from the map: arrive by the warming house, looking out over the big rink (not on the Field St sidewalk)
  if (typeof rideTo === 'function')
    extend('rideTo', function (next, pl) {
      const out = next(pl);
      try {
        if (
          S.on &&
          pl &&
          pl.name === 'Peaceful Valley Park' &&
          G &&
          !G.inside &&
          !solidM(851, 1019) &&
          !tfAt(851, 1019)
        ) {
          G.x = 851;
          G.y = 1019;
          G.dir = 'left';
          if (typeof camFollow === 'function') camFollow();
          if (DLG && DLG.lines)
            // STAND-IN (Christian rewrites)
            DLG.lines.push([
              '',
              frozen()
                ? phase() === NIGHT
                  ? 'The rinks are dark. Somewhere out on the big one, a hose is running.'
                  : 'The rinks are in. Blades scraping, a puck on the boards, somebody laughing.'
                : 'The crew has the hoses out. The rinks aren’t in yet.',
            ]);
        }
      } catch (e) {}
      return out;
    });
  // the warming house's name on the map, with the flag only
  if (WH && S.on) WH.name = 'Warming House';

  // ---------- birds: chickadees in the trees, crows on the poles ----------
  const BIRDS = [];
  const PERCH = [
    [848.8, 1019.2],
    [851.5, 1025.2],
    [834.8, 1010.2],
    [832.5, 1011.2],
  ];
  function birdsUpdate() {
    if (dark()) {
      BIRDS.length = 0;
      return;
    }
    if (!BIRDS.length) {
      for (let i = 0; i < 5; i++)
        BIRDS.push({
          k: 'chick',
          p: i % 2,
          x: PERCH[i % 2][0] + (Math.random() - 0.5) * 1.6,
          y: PERCH[i % 2][1] - 1.6 - Math.random() * 1.2,
          tx: 0,
          ty: 0,
          fly: 0,
          ph: Math.random() * 6,
        });
      BIRDS.push({ k: 'crow', x: POLES[0][0] + 0.1, y: POLES[0][1] - 2.4, fly: 0, ph: 0 });
    }
    for (const b of BIRDS) {
      b.ph += 0.05;
      if (b.k === 'chick') {
        if (b.fly > 0) {
          b.fly--;
          b.x += (b.tx - b.x) * 0.08;
          b.y += (b.ty - b.y) * 0.08 - Math.sin((b.fly / 40) * Math.PI) * 0.02;
          continue;
        }
        const far = G && Math.hypot(G.x + 0.5 - b.x, G.y + 1 - (b.y + 1.8)) < 1.6;
        if (far || Math.random() < 0.004) {
          b.p = ((b.p + 1 + Math.random() * 3) | 0) % PERCH.length;
          b.tx = PERCH[b.p][0] + (Math.random() - 0.5) * 1.6;
          b.ty = PERCH[b.p][1] - 1.6 - Math.random() * 1.2;
          b.fly = 40;
          if (far && typeof tone === 'function') tone(3900, 0.04, 'sine', 0.006);
        } else if (Math.random() < 0.01) {
          b.x += (Math.random() - 0.5) * 0.25; // a hop along the branch
          if (
            Math.random() < 0.25 &&
            typeof tone === 'function' &&
            G &&
            Math.abs(G.x - b.x) < 7 &&
            Math.abs(G.y - b.y) < 6
          ) {
            // "chick-a-dee-dee"
            tone(3700, 0.05, 'sine', 0.005);
            tone(3200, 0.04, 'sine', 0.004, 0.07);
            tone(2700, 0.06, 'sine', 0.004, 0.14);
            tone(2700, 0.06, 'sine', 0.004, 0.24);
          }
        }
      } else if (
        b.k === 'crow' &&
        Math.random() < 0.002 &&
        typeof tone === 'function' &&
        G &&
        Math.abs(G.x - b.x) < 9
      ) {
        tone(380, 0.18, 'sawtooth', 0.01);
        tone(360, 0.18, 'sawtooth', 0.008, 0.26);
      }
    }
  }

  // ---------- drawing ----------
  const r = (c, x, y, w, h) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  function iceCols() {
    const p = phase();
    if (p === EVENING) return ['#9fb6cc', '#c8d8e6', '#7f98b2', '#f0e0b0'];
    if (p === NIGHT) return ['#a8c0d6', '#d0e2ee', '#8aa4bc', '#ffffff'];
    if (p === EARLY || p === LATE) return ['#bccfe0', '#e2ecf4', '#98b0c8', '#ffe8c8'];
    return ['#c4d8e8', '#eaf2f8', '#9db8cf', '#ffffff'];
  }
  // the ice, the snowbanks round it, the blade lines and the loop, all on the ground before anybody is drawn
  extend('drawTown', function (next) {
    next();
    if (!S.on || !frozen() || mode !== 'walk' || !G || G.inside || !inPark(G.x, G.y, 16)) return;
    const ox = -Math.round(camX * T),
      oy = -Math.round(camY * T);
    const [c0, c1, c2, cg] = iceCols();
    for (const [k] of ICE) {
      const [tx, ty] = k.split(',').map(Number);
      const x = tx * T + ox,
        y = ty * T + oy;
      if (x > SW || x + T < 0 || y > SH || y + T < 0) continue;
      r(c0, x, y, T, T);
      // a soft glare in wide diagonal bands, continuous from tile to tile
      for (let j = 0; j < T; j += 2)
        for (let i = 0; i < T; i += 2) {
          const d = (tx * T + i + (ty * T + j)) % 96;
          if (d < 10) r(c1, x + i, y + j, 2, 2);
          else if (d < 14 && (i + j) % 4 === 0) r(c1, x + i, y + j, 1, 1);
        }
      // old skate scratches: short shallow arcs, and a few white chips
      for (let i = 0; i < 3; i++) {
        const h = hash(tx * 31 + i, ty * 17),
          sx = x + (h % (T - 10)),
          sy = y + 2 + ((h >> 6) % (T - 6)),
          len = 5 + ((h >> 11) % 6),
          slope = ((h >> 14) % 3) - 1;
        for (let k = 0; k < len; k++) r(c2, sx + k, sy + Math.round((slope * k * k) / (len * 2)), 1, 1);
      }
      if (hash(tx, ty * 3) % 3 === 0)
        r('#ffffff', x + (hash(ty, tx) % (T - 2)), y + (hash(tx + 9, ty) % (T - 2)), 1, 1);
      // the edge where the ice meets the snow, a little blue lip
      const nb = (a, b) => ICE.has(tx + a + ',' + (ty + b)) || BOARDS.has(tx + a + ',' + (ty + b));
      if (!nb(0, -1)) {
        r(c2, x, y, T, 2);
        r('#f6f8fb', x, y - 2, T, 2);
      }
      if (!nb(0, 1)) {
        r(c2, x, y + T - 2, T, 2);
        r('#f6f8fb', x, y + T, T, 1);
      }
      if (!nb(-1, 0)) {
        r(c2, x, y, 2, T);
        r('#f6f8fb', x - 2, y, 2, T);
      }
      if (!nb(1, 0)) {
        r(c2, x + T - 2, y, 2, T);
        r('#f6f8fb', x + T, y, 2, T);
      }
      // freshly flooded: a wet shine
      const wet = S.wet && S.wet[k];
      if (wet) {
        ctx.globalAlpha = Math.min(0.5, wet / 300);
        r('#ffffff', x + 2, y + 2, T - 4, T - 4);
        ctx.globalAlpha = 1;
        S.wet[k] = wet - 1;
        if (S.wet[k] <= 0) delete S.wet[k];
      }
    }
    // the warm glare of the rink lights on the ice (drawn under the night shade, which then lifts it: see drawNight)
    if (lightsOn())
      for (const [px, py] of POLES) {
        const x = px * T + ox + T / 2,
          y = py * T + oy + T;
        if (x < -80 || x > SW + 80 || y < -80 || y > SH + 80) continue;
        ctx.globalAlpha = 0.35;
        for (let i = 0; i < 6; i++) r(cg, x - 10 + i * 3, y + 6 + i * 4, 4, 2);
        ctx.globalAlpha = 1;
      }
    // snowbanks: the snow pushed off the big rink, piled round its edge
    for (let x = BR.x0 - 1; x <= BR.x1 + 1; x++)
      for (const y of [BR.y0 - 1, BR.y1 + 1])
        if (!ICE.has(x + ',' + y)) bankTile(x, y, ox, oy, y < BR.y0 ? 1 : -1, 0);
    for (let y = BR.y0; y <= BR.y1; y++)
      for (const x of [BR.x0 - 1, BR.x1 + 1])
        if (!ICE.has(x + ',' + y)) bankTile(x, y, ox, oy, 0, x < BR.x0 ? 1 : -1);
    // blade lines: yours, and anybody's who skated today
    ctx.save();
    ctx.translate(ox, oy);
    ctx.globalAlpha = 0.7;
    ctx.strokeStyle = '#f6fbff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const m of S.marks) {
      ctx.moveTo(Math.round(m[0]) + 0.5, Math.round(m[1]) + 0.5);
      ctx.lineTo(Math.round(m[2]) + 0.5, Math.round(m[3]) + 0.5);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
    // the loop on the fresh ice (the door)
    if (loopsShow()) drawLoops();
    ctx.restore();
    // the tracks, the puck and the coal, as they lie in the snow
    for (const t of TRACKS) drawSnowTracks(t, ox, oy);
    if (S.puck === 0 && frozen()) lump(PUCK, ox, oy, '#141416');
    if (S.coal === 0) lump(COAL, ox, oy, '#2a2a2e');
  });
  function bankTile(tx, ty, ox, oy, sy, sx) {
    const x = tx * T + ox,
      y = ty * T + oy;
    if (x > SW || x + T < 0 || y > SH || y + T < 0) return;
    for (let i = 0; i < T; i++) {
      const lump = 3 + ((Math.sin((tx * T + i) / 5 + ty) * 2 + 2) | 0);
      if (sy) {
        const yy = sy > 0 ? y + T - lump - 2 : y;
        r('#f8fafc', x + i, yy, 1, lump);
        r('#d6dee9', x + i, sy > 0 ? y + T - 3 : y + lump - 1, 1, 1);
      }
      if (sx) {
        const xx = sx > 0 ? x + T - lump - 2 : x;
        r('#f8fafc', xx, y + i, lump, 1);
        r('#d6dee9', sx > 0 ? x + T - 3 : x + lump - 1, y + i, 1, 1);
      }
    }
  }
  function lump([tx, ty], ox, oy, c) {
    const x = tx * T + ox + 12,
      y = ty * T + oy + 18;
    if (x > SW || x < -10 || y > SH || y < -10) return;
    r('#d6dee9', x - 2, y + 3, 10, 2);
    r(OUTC, x - 1, y - 1, 8, 5);
    r(c, x, y, 6, 3);
    r('#5a5a62', x + 1, y, 2, 1);
    r('#f6f8fb', x - 1, y - 2, 4, 2); // snow over it
  }
  function drawSnowTracks(t, ox, oy) {
    const x = t.x * T + ox + T / 2,
      y = t.y * T + oy + T / 2;
    if (x > SW + 20 || x < -20 || y > SH + 20 || y < -20) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(t.dir[0], -t.dir[1]));
    ctx.globalAlpha = 0.75;
    drawTrail(t.id, 0, 0, 1, T * 1.7);
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  // one long cursive-like line that never lifts (or, at stage 2, the letters a Stories draft gives)
  function drawLoops() {
    const cx = 842 * T + T / 2,
      cy = 1022 * T + T / 2;
    ctx.strokeStyle = 'rgba(250,252,255,.95)';
    ctx.lineWidth = 1;
    if (S.door.text) {
      ctx.font = 'italic 14px Georgia, serif';
      ctx.fillStyle = 'rgba(250,252,255,.9)';
      ctx.textAlign = 'center';
      ctx.fillText(String(S.door.text).slice(0, 24), cx, cy);
      ctx.textAlign = 'left';
      return;
    }
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const t = i / 260,
        a = t * Math.PI * 9;
      const x = cx - 100 + t * 200 + Math.cos(a) * 12 + Math.sin(a * 0.37) * 6,
        y = cy + Math.sin(a) * 9 + Math.sin(t * 7) * 10;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // the people, the boards, the goals, the light poles, the birds: sorted with the town's props
  extend('visibleProps', function (next) {
    const v = next();
    if (!S.on || mode !== 'walk' || !G || G.inside || !inPark(G.x, G.y, 16)) return v;
    const add = [];
    for (const n of NPC)
      if (present(n)) add.push({ k: 'pvN', n, x: n.x + n.mx * n.t + 0.5, y: n.y + n.my * n.t + 1 });
    if (frozen()) {
      for (const k of BOARDS) {
        const [x, y] = k.split(',').map(Number);
        add.push({ k: 'pvBoard', bx: x, by: y, x: x + 0.5, y: y + 0.98 });
      }
      for (const g of GOALS) add.push({ k: 'pvGoal', g, x: g[0] + 0.5, y: g[1] + 0.9 });
    }
    for (const [x, y] of POLES) add.push({ k: 'pvPole', x: x + 0.5, y: y + 0.9 });
    for (const [x, y] of BENCHES) add.push({ k: 'pvBench', x: x + 0.5, y: y + 0.7 });
    for (const b of BIRDS) add.push({ k: 'pvBird', b, x: b.x, y: b.y + 2.5 });
    return v.concat(add).sort((a, b) => a.y - b.y);
  });
  extend('drawProp', function (next, p) {
    if (p.k === 'pvN') return drawNpc(p);
    if (p.k === 'pvBoard') return drawBoard(p);
    if (p.k === 'pvGoal') return drawGoal(p);
    if (p.k === 'pvPole') return drawPole(p);
    if (p.k === 'pvBird') return drawBird(p.b);
    if (p.k === 'pvBench') return drawBench(p);
    return next(p);
  });
  function drawNpc(p) {
    const n = p.n,
      x = Math.round(p.x * T),
      y = Math.round(p.y * T) - 1;
    const L = LOOKS[n.look],
      kid = L.age === 'kid';
    const onIce = isIce(n.x, n.y) && (n.skater || n.id === 'pv_kid');
    const moving = n.t > 0;
    const fr = onIce
      ? moving
        ? n.t > 0.6
          ? 1
          : 0
        : SPR.idleFrame(frame, n.seed)
      : n.t > 0.3
        ? (n.x + n.y) & 1
          ? 1
          : 2
        : n.t > 0
          ? 0
          : SPR.idleFrame(frame, n.seed);
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, kid ? 5 : 7, 2.5, 0, 0, 6.29);
    ctx.fill();
    // the learner wobbles; the fallen learner sits
    let dx = 0;
    if (n.id === 'pv_kid' && !S.learner && !S.follow) dx = Math.round(Math.sin(frame / 9 + n.seed) * 1);
    if (n.id === 'pv_kid' && S.follow && S.follow.fell) {
      SPR.draw(L, 'o', x, y + 6, 'down', 0);
      return breath(x, y - 10, n.seed, 1, 1.4);
    }
    SPR.draw(L, 'o', x + dx, y, n.dir || 'down', fr);
    if (onIce) blades(x + dx, y, n.dir);
    if (n.id === 'pv_crew') crewTool(n, x, y);
    if ((n.id === 'pv_h1' || n.id === 'pv_h2' || (n.id === 'pv_shy' && S.shy)) && onIce) stick(n, x, y);
    const side = n.dir === 'left' ? -1 : n.dir === 'right' ? 1 : 0;
    breath(
      x + side * 4,
      y - (kid ? 17 : L.age === 'elder' ? 22 : L.age === 'teen' ? 21 : 23),
      n.seed,
      side || (n.seed & 1 ? 1 : -1),
      onIce && moving ? 1.6 : 1
    );
  }
  function blades(x, y, dir) {
    const side = dir === 'left' || dir === 'right';
    if (side) {
      r('#c8d0da', x - 5, y, 10, 1);
      r(OUTC, x - 5, y + 1, 10, 1);
    } else {
      r('#c8d0da', x - 4, y - 1, 1, 3);
      r('#c8d0da', x + 3, y - 1, 1, 3);
    }
  }
  function stick(n, x, y) {
    const s = n.dir === 'left' ? -1 : 1;
    for (let i = 0; i < 9; i++) r(i < 1 ? OUTC : '#c89a5a', x + s * (3 + i), y - 13 + i, 1, 1);
    r('#2a2a30', x + s * 12, y - 4, s > 0 ? 4 : -4, 2);
  }
  function crewTool(n, x, y) {
    const p = phase();
    const s = n.dir === 'left' ? -1 : 1;
    if (p === EARLY) {
      // a wide snow scraper, pushed ahead, with a curl of snow on its blade
      for (let i = 0; i < 9; i++) r('#8a5e34', x + s * (2 + i), y - 13 + i, 1, 1);
      r(OUTC, x + s * 10 - 1, y - 7, 2, 10);
      r('#9aa4b0', x + s * 10, y - 6, 2, 8);
      r('#f6f8fb', x + s * 12, y - 6, s > 0 ? 3 : -3, 8);
    } else if (p === NIGHT) {
      // the hose, back to the warming house, water fanning out
      ctx.strokeStyle = '#2a5a3a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 2, y - 10);
      ctx.quadraticCurveTo(x + 30, y + 10, (853 * T) | 0, (1022 * T + 16) | 0);
      ctx.stroke();
      if (frame % 4 < 3)
        for (let i = 0; i < 4; i++) {
          const a = hash(frame + i, 5) % 12;
          r('rgba(220,240,255,.8)', x + s * (8 + a), y - 2 + (i % 2), 2, 1);
        }
    } else if (p === MIDDAY) {
      r(OUTC, x + 5, y - 15, 5, 6);
      r('#e8e4dc', x + 6, y - 14, 3, 4); // a cup
      if (frame % 60 < 30) r('rgba(255,255,255,.6)', x + 7, y - 18, 1, 2);
    }
  }
  function breath(x, y, seed, dir, rate) {
    const per = Math.round(150 / (rate || 1)),
      ph = (frame + seed * 37) % per;
    if (ph > 36) return;
    const a = 1 - ph / 36,
      up = ph / 6,
      out = (ph / 5) * dir,
      s = ph < 10 ? 2 : ph < 22 ? 3 : 4;
    ctx.fillStyle = `rgba(238,243,250,${(a * 0.85).toFixed(2)})`;
    ctx.fillRect(Math.round(x + out), Math.round(y - up), s, s - 1);
  }
  function drawBoard(p) {
    const x = p.bx * T,
      y = p.by * T;
    const H = 12; // a hockey board is chest-high on a kid
    const hz = !BOARDS.has(p.bx + ',' + (p.by - 1)) && !BOARDS.has(p.bx + ',' + (p.by + 1));
    const top = p.by === HR.y0 - 1,
      bot = p.by === HR.y1 + 1;
    if (top || bot) {
      // a run seen face on
      const yy = y + T - H;
      r(OUTC, x, yy - 1, T, H + 2);
      r('#f4f2ee', x, yy, T, H - 3);
      r('#d8d6d0', x, yy + H - 6, T, 3);
      r('#e8c030', x, yy + H - 3, T, 2); // the kick plate
      r('#3a5a8a', x, yy, T, 2); // the cap rail
      if (hash(p.bx, 7) % 3 === 0) r('#2a2a30', x + (hash(p.bx, 9) % (T - 6)), yy + H - 7, 4, 2); // puck marks
    } else {
      // a side run, seen from above: its cap rail joins the next tile's, its face shows at the bottom
      const xx = x + T / 2 - 2,
        below = BOARDS.has(p.bx + ',' + (p.by + 1));
      r(OUTC, xx - 1, y - H, 6, T + (below ? 0 : 2));
      r('#f4f2ee', xx, y - H, 4, T);
      r('#3a5a8a', xx + 1, y - H, 2, T);
      if (!below) {
        r('#d8d6d0', xx, y + T - H, 4, H - 3);
        r('#e8c030', xx, y + T - 3, 4, 2);
      }
    }
    void hz;
  }
  function drawGoal(p) {
    const [gx, gy, f] = p.g;
    const x = gx * T + T / 2,
      y = gy * T + T - 4;
    r(OUTC, x - 9, y - 15, 18, 16);
    r('#c8323a', x - 8, y - 14, 16, 2);
    r('#c8323a', x - 8, y - 14, 2, 14);
    r('#c8323a', x + 6, y - 14, 2, 14);
    for (let i = 0; i < 12; i += 3) for (let j = 0; j < 12; j += 3) r('#e8eef4', x - 6 + i, y - 12 + j, 1, 1);
    void f;
  }
  function drawPole(p) {
    const x = Math.round(p.x * T),
      y = Math.round(p.y * T);
    r('rgba(0,0,0,.25)', x - 3, y - 1, 7, 2);
    r(OUTC, x - 2, y - 74, 4, 74);
    r('#6a6e78', x - 1, y - 74, 2, 74);
    r(OUTC, x - 9, y - 80, 18, 7);
    r('#3a3e48', x - 8, y - 79, 16, 5);
    const on = lightsOn();
    r(on ? '#fff4c8' : '#8a96a8', x - 7, y - 75, 6, 2);
    r(on ? '#fff4c8' : '#8a96a8', x + 1, y - 75, 6, 2);
  }
  function drawBench(p) {
    const x = Math.round(p.x * T) - 14,
      y = Math.round(p.y * T);
    r('rgba(0,0,0,.22)', x, y, 28, 3);
    r(OUTC, x - 1, y - 13, 30, 12);
    r('#8a5e34', x, y - 12, 28, 3); // the back
    r('#6a4426', x, y - 9, 28, 1);
    r('#9a6e44', x, y - 7, 28, 3); // the seat
    r('#f6f8fb', x, y - 14, 28, 2); // a cap of snow
    r('#f6f8fb', x + 2, y - 8, 10, 1);
    r(OUTC, x + 2, y - 4, 2, 4);
    r(OUTC, x + 24, y - 4, 2, 4);
  }
  function drawBird(b) {
    const x = Math.round(b.x * T),
      y = Math.round(b.y * T);
    if (b.k === 'crow') {
      r(OUTC, x - 4, y - 5, 9, 6);
      r('#1e1e26', x - 3, y - 4, 7, 4);
      r('#3a3a4a', x - 3, y - 4, 2, 1);
      r('#4a4a52', x + 4, y - 3, 2, 1); // beak
      return;
    }
    const fl = b.fly > 0 && frame % 6 < 3;
    r(OUTC, x - 3, y - 4, 6, 5);
    r('#8a8a8a', x - 2, y - 2, 4, 2); // body
    r('#f4f2ee', x - 2, y - 1, 3, 1); // buff belly
    r('#141416', x - 2, y - 4, 3, 2); // the black cap
    r('#f4f2ee', x - 2, y - 3, 1, 1); // the white cheek
    r('#141416', x - 1, y - 2, 1, 1); // the bib
    if (fl) r('#6a6a6a', x - 4, y - 5, 2, 1);
  }

  // the kid on skates: a glide pose, blades, and breath
  extend('drawKid', function (next, kid, px, py, dir, moving, ts, noShadow) {
    if (!S.on || mode !== 'walk' || !G || G.inside || ts !== T)
      return next(kid, px, py, dir, moving, ts, noShadow);
    const gliding = S.laced && isIce(G.x, G.y) && S.mom && S.speed >= 1.5;
    let sx = 0;
    if (S.shake > 0) {
      sx = S.shake % 2 ? 2 : -2;
      S.shake--;
    }
    const out = next(kid, px + sx, py, dir, gliding ? false : moving, ts, noShadow);
    if (!noShadow && S.laced && inPark(G.x, G.y, 2)) blades(px + T / 2 + sx, py + T - 1, dir);
    const side = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    if (!noShadow && inPark(G.x, G.y, 10))
      breath(px + T / 2 + side * 4, py + T - 26, 5, side || 1, gliding ? 1.8 : 1);
    return out;
  });
  // the ice spray, and the HUD line for skating
  extendMethod(MODES.walk, 'draw', function (next) {
    next();
    if (!S.on || !G || G.inside) return;
    if (S.spray.length) {
      const ox = -Math.round(camX * T),
        oy = -Math.round(camY * T);
      for (const q of S.spray) {
        ctx.globalAlpha = Math.min(1, q.life / 10);
        r('#f6fbff', q.x + ox, q.y + oy, 2, 2);
      }
      ctx.globalAlpha = 1;
    }
    if (S.laced && isIce(G.x, G.y) && !DLG && inPark(G.x, G.y)) {
      // STAND-IN (Christian rewrites)
      const s = S.follow ? 'LAP: ' + Object.keys(S.follow.got).length + '/4 CORNERS' : 'SKATING';
      ctx.font = FONT;
      const w = Math.ceil(ctx.measureText(s).width) + 14;
      const hx = Math.round((SW - w - 32) / 2);
      win(hx, 4, w + 32, 18);
      txt(s, hx + 7, 9, '#ffd860', 'left', FONT);
      for (let i = 0; i < 4; i++)
        R(hx + w + 2 + i * 7, 10, 5, 7, i < Math.floor(S.speed) ? '#ffd860' : 'rgba(255,255,255,.18)');
    }
  });
  // the rink lights shine through the night shade; the warming house window glows till closing
  extend('drawNight', function (next) {
    next();
    if (!S.on || !G || G.inside || mode !== 'walk' || !inPark(G.x, G.y, 16) || (SKY.d || 0) <= 0.15) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const sc = ctx.canvas.width / SW;
    ctx.scale(sc, sc);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(1, (SKY.d - 0.15) / 0.4);
    if (lightsOn() && frozen()) {
      // the lit ice reads as a lit place: a faint warm wash over every sheet and path
      ctx.fillStyle = 'rgba(64,58,40,.5)';
      for (const [k] of ICE) {
        const [tx, ty] = k.split(',').map(Number);
        const sx = (tx - camX) * T,
          sy = (ty - camY) * T;
        if (sx > SW || sx + T < 0 || sy > SH || sy + T < 0) continue;
        ctx.fillRect(Math.round(sx), Math.round(sy), T, T);
      }
      // each light throws its pool out over the ice it stands beside, not round its own foot
      const AIM = [
        [(BR.x0 + BR.x1) / 2 + 0.5, (BR.y0 + BR.y1) / 2 + 0.5],
        [(BR.x0 + BR.x1) / 2 + 0.5, (BR.y0 + BR.y1) / 2 + 1.5],
        [(HR.x0 + HR.x1) / 2 + 0.5, (HR.y0 + HR.y1) / 2 + 0.5],
      ];
      POLES.forEach(([px, py], i) => {
        const sx = (px + 0.5 - camX) * T,
          sy = (py + 0.9 - camY) * T,
          ax = (AIM[i][0] - camX) * T,
          ay = (AIM[i][1] - camY) * T,
          gx = sx + (ax - sx) * 0.55,
          gy = sy + (ay - sy) * 0.55;
        if (gx < -200 || gx > SW + 200 || gy < -200 || gy > SH + 200) return;
        const ga = ctx.globalAlpha;
        ctx.globalAlpha = ga * 0.32;
        ctx.drawImage(glowImg(150, 'rgba(255,232,180,A)'), gx - 150, gy - 150);
        ctx.globalAlpha = ga * 0.7;
        ctx.drawImage(glowImg(40, 'rgba(255,240,200,A)'), sx - 40, sy - 70 - 40);
        ctx.globalAlpha = ga;
        ctx.drawImage(glowImg(12, 'rgba(255,250,230,A)'), sx - 12, sy - 76 - 12);
      });
    }
    if (whOpen() && WH) {
      const sx = (WH.pxMin - camX) * T,
        sy = ((WH.pyMin + WH.pyMax) / 2 - camY) * T;
      ctx.drawImage(glowImg(30, 'rgba(255,200,120,A)'), sx - 30, sy - 30);
    }
    ctx.restore();
  });

  // the pavilion's big doors: rolled up by day with ice running in, shut at night and in a storm
  if (PAV)
    extend('drawBuilding', function (next, b) {
      next(b);
      if (b !== PAV || !S.on || !frozen() || mode !== 'walk') return;
      const base = Math.round(b.pyMax * T),
        x0 = Math.round(b.pxMin * T) + 6,
        x1 = Math.round(b.pxMax * T) - 6;
      const up = doorsUp(),
        bays = 4,
        bw = Math.floor((x1 - x0) / bays);
      for (let i = 0; i < bays; i++) {
        const bx = x0 + i * bw + 2,
          w = bw - 4,
          h = 30;
        r(OUTC, bx - 1, base - h - 1, w + 2, h + 1);
        if (up) {
          r('#2a3040', bx, base - h, w, h); // the shade under the roof
          r('#9fb6cc', bx, base - 8, w, 8); // ice inside
          r('#c8d8e6', bx + 3, base - 6, w - 10, 1);
          r('#5a6070', bx, base - h, w, 5); // the door, rolled up
          r('#7a8090', bx, base - h + 1, w, 1);
        } else {
          r('#9aa0aa', bx, base - h, w, h);
          for (let yy = base - h + 5; yy < base; yy += 6) r('#7a8090', bx, yy, w, 1);
          r('#2a3a52', bx + 3, base - h + 8, w - 6, 4); // a row of glass panes
        }
      }
    });

  // a save from outside the flag never has our keys; ours never touches G, so either loads in the other
  S.phase = phase;
  S.moveDayTo = moveDayTo;
  S.isIce = isIce;
  S.SKI_ROUTE = SKI_ROUTE;
})();

// ART WAITING (one prompt, for ChatGPT when Christian's Chrome is reachable; save to
// unwritten/assets/drafts/r4-world-north/skaters.png and check with tools/check/artcheck.py):
// "1994 Super Nintendo JRPG sprite sheet in the style of Final Fantasy VI. A 4x4 walk sheet on a flat magenta #FF00FF
//  background, each cell 32x48 px, one character: a generic small-town kid in a puffy winter coat, knit hat and mittens,
//  wearing ice skates. Rows: facing down, up, left, right. Columns: stand, glide (one leg back, arms out for balance),
//  glide (other leg), a wobble (arms up). Crisp 1 px #1a1410 outline, no anti-aliasing, flat 3-tone shading, a limited
//  palette matching muted SNES colours (coat #4a7a8a, hat #8a5ad8, skin #c99878, blades #c8d0da); feet on one baseline;
//  left and right rows mirror each other exactly; no text, letters, logos, real people or watermarks."
