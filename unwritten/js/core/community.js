'use strict';
// The Dexter Hohensee Memorial Community Center, in the old grocery at Superior Street and 10th Ave (Christian, Dec 1, 2026).
// Jason Hohensee, Antigo's wrestling coach, is opening it, and asked for a Wise Old Man somewhere in the building, like the old man in
// the cave at the start of the first Zelda game: white hair and beard, between two flames, who gives an item or a bit of advice.
// The words and the gift are stand-ins for Christian (and Jason) to rewrite. WISE_STORY is the hook:
//   WISE_STORY.gift = { id, name, note }     the item he gives, once (null: advice only)
//   WISE_STORY.first = 'line'                what he says the first time
//   WISE_STORY.advice.push('line')           what he says after that, one line per visit
var WISE_STORY = window.WISE_STORY || {
  gift: {
    id: 'cc_headgear',
    name: 'Worn wrestling headgear',
    note: 'Scuffed, well loved, and still holds tight. A gift from the Wise Old Man.',
  },
  first: 'The road ahead is a long one to walk alone. Take this, and find your people.',
  advice: [
    'Every match is won in the practice room, long before anyone is watching.',
    'Strength is good. Showing up is better.',
    'When you get knocked down, the mat is a fine place to think. Then get up.',
    'Nobody gets strong alone. Look around this room.',
  ],
};
ITEMS[WISE_STORY.gift ? WISE_STORY.gift.id : 'cc_none'] = WISE_STORY.gift
  ? { name: WISE_STORY.gift.name, kind: 'goods', note: WISE_STORY.gift.note }
  : { name: '', kind: 'goods' };
// the old man: white hair and long beard, a plain dark-red robe, a cane (a generic old hermit, not a copy of any game's sprite)
FOLKS.wiseman = {
  skin: '#e8b890',
  hair: '#ecece6',
  shirt: '#8a2a22',
  shirt2: '#6a1e18',
  pants: '#6a1e18',
  shoes: '#4a3424',
  look: { age: 'elder', hs: 'long', beard: 1, top: 'dress', aid: 'cane' },
};
FOLKS.cc_kid = {
  skin: '#ecc19c',
  hair: '#6a4a2a',
  shirt: '#b8202a',
  shirt2: '#e8e8ea',
  pants: '#2a2a30',
  shoes: '#e8e8ea',
  sc: 0.8,
};
FOLKS.cc_kid2 = {
  skin: '#c99878',
  hair: '#2a1e18',
  shirt: '#e8e8ea',
  shirt2: '#b8202a',
  pants: '#2a2a30',
  shoes: '#2a2a30',
  sc: 0.8,
};
ROOM_STYLE.community = [
  ['concrete', '#b8b6b0', '#aaa8a2'],
  ['#ece8e0', '#b8202a'],
];
KIND_ZONE.community = 'COMMUNITY CENTER';
ROOM_WALK.add('cc_mat');
ROOM_WALK.add('cc_matc');
ROOM_WALK.add('cc_dark');
const CC_NAME = 'Dexter Hohensee Memorial Community Center';
ROOM_HOOK[CC_NAME] = {
  kind: 'community',
  title: 'HOHENSEE CENTER',
  line: 'The Dexter Hohensee Memorial Community Center. Wrestling mats on the floor where the grocery aisles used to be.',
  layout: (F, c) => {
    const R = F.R,
      { fx0, fx1, fy0, fy1 } = c,
      Wd = fx1 - fx0 + 1,
      Ht = fy1 - fy0 + 1;
    const ok = (u, v) =>
      R[v] &&
      R[v][u] !== undefined &&
      R[v][u] !== 'W' &&
      R[v][u] !== ' ' &&
      R[v][u] !== 'e' &&
      !/^D/.test(R[v][u]);
    for (let v = fy0; v <= fy1; v++) for (let u = fx0; u <= fx1; u++) if (ok(u, v)) R[v][u] = '.';
    F.npcs.length = 0;
    const put = (u, v, t) => {
      if (ok(u, v)) R[v][u] = t;
    };
    // the banner along the back wall
    for (let u = fx0 + 1; u <= Math.min(fx1 - 7, fx0 + 9); u++) put(u, fy0, 'cc_banner');
    // the Wise Old Man's corner, back right: a dark nook, two flames, the old man between them
    const wu = fx1 - 3,
      wv = fy0 + 1;
    for (let v = fy0; v <= fy0 + 3; v++) for (let u = fx1 - 6; u <= fx1; u++) put(u, v, 'cc_dark');
    put(wu - 2, wv, 'cc_fire');
    put(wu + 2, wv, 'cc_fire');
    R[wv][wu] = 'N';
    F.npcs.push({ x: wu, y: wv, folk: 'wiseman', name: 'Wise Old Man', talk: wiseTalk });
    // two wrestling mats in the middle of the floor
    const mat = (u0, v0, w, h) => {
      for (let v = v0; v < v0 + h; v++) for (let u = u0; u < u0 + w; u++) put(u, v, 'cc_mat');
      put(u0 + (w >> 1), v0 + (h >> 1), 'cc_matc');
    };
    const mw = Math.max(5, Math.min(10, Math.floor((Wd - 6) / 3))),
      mh = Math.max(5, Math.min(10, Ht - 12));
    for (let k = 0, u = fx0 + 2; k < 3 && u + mw <= fx1 - 1; k++, u += mw + 1) mat(u, fy0 + 6, mw, mh);
    // benches along the west wall, a water fountain, a board by the door
    for (let v = fy0 + 4; v <= Math.min(fy1 - 2, fy0 + 12); v += 2) put(fx0, v, 'cc_bench');
    put(fx1, fy0 + 6, 'cc_water');
    put(fx1, fy0 + 8, 'cc_board');
    // kids practicing
    for (const [u, v, f] of [
      [fx0 + 3, fy0 + 6, 'cc_kid'],
      [fx0 + 4, fy0 + 6, 'cc_kid2'],
    ])
      if (R[v] && (R[v][u] === 'cc_mat' || R[v][u] === '.')) {
        R[v][u] = 'N';
        F.npcs.push({
          x: u,
          y: v,
          folk: f,
          name: 'Wrestler',
          talk: () =>
            say([
              [
                'Wrestler',
                [
                  "Coach says drill it till it's boring. Then drill it more.",
                  'Wanna see a single-leg? ...Maybe later.',
                ][(u + v) % 2],
              ],
            ]),
        });
      }
  },
  look: (Fm, x, y, t) => {
    const L = {
      cc_banner: 'A red and white banner: DEXTER HOHENSEE MEMORIAL COMMUNITY CENTER.',
      cc_mat: 'A wrestling mat. It smells like hard work.',
      cc_matc: 'The center circle of the mat.',
      cc_fire: 'A flame flickers in an iron bowl. Odd, for a community center.',
      cc_dark: 'The light is dim back here.',
      cc_bench: 'A long bench for waiting your turn.',
      cc_water: 'A water fountain. Stay hydrated.',
      cc_board: 'A board of practice times, youth leagues and a sign-up sheet.',
    };
    if (L[t]) {
      say([['', L[t]]]);
      return true;
    }
    return false;
  },
};
function wiseTalk() {
  if (WISE_STORY.gift && !G.wiseGift) {
    return say([['Wise Old Man', WISE_STORY.first]], () => {
      bagAdd(WISE_STORY.gift.id);
      G.wiseGift = 1;
      saveGame();
      say([['', 'You got: ' + WISE_STORY.gift.name + ". It's in your bag."]]);
    });
  }
  const A = WISE_STORY.advice.length ? WISE_STORY.advice : [WISE_STORY.first];
  G.wiseN = ((G.wiseN || 0) + 1) % A.length;
  saveGame();
  say([['Wise Old Man', A[G.wiseN]]]);
}
{
  const _rp = roomProp;
  roomProp = function (Fm, t, x, y) {
    if (typeof t !== 'string' || t.slice(0, 3) !== 'cc_') return _rp(Fm, t, x, y);
    const X = x * 24,
      Y = y * 24,
      h = hash(x * 5, y * 11),
      sh = () => qp('rgba(0,0,0,.18)', X + 2, Y + 19, 20, 4);
    switch (t) {
      case 'cc_fire': {
        sh();
        qp('#2a2624', X + 5, Y + 10, 14, 8);
        qp('#4a4440', X + 4, Y + 9, 16, 2);
        const f = (frame >> 3) & 1,
          o = f ? 1 : -1;
        qp('#e04a1a', X + 7, Y - 2, 10, 12);
        qp('#f08a20', X + 8 + o, Y - 6, 8, 12);
        qp('#f8d050', X + 10, Y + 0 - f * 2, 4, 7);
        qp('#fff0b0', X + 11, Y + 3, 2, 3);
        break;
      }
      case 'cc_banner':
        qp('#b8202a', X, Y - 14, 24, 16);
        qp('#f0ece4', X, Y - 11, 24, 2);
        qp('#f0ece4', X, Y - 3, 24, 2);
        for (let i = 0; i < 3; i++) qp('#f0ece4', X + 3 + i * 7, Y - 8, 4, 3);
        break;
      case 'cc_bench':
        sh();
        qp('#6a4a30', X + 1, Y + 4, 22, 6);
        qp('#8a6440', X + 1, Y + 4, 22, 2);
        qp('#3a3a3e', X + 3, Y + 10, 2, 8);
        qp('#3a3a3e', X + 19, Y + 10, 2, 8);
        break;
      case 'cc_water':
        sh();
        qp('#b8bcc0', X + 4, Y - 4, 16, 20);
        qp('#d8dce0', X + 6, Y - 2, 12, 5);
        qp('#5a8ac8', X + 10, Y - 1, 4, 2);
        break;
      case 'cc_board':
        qp('#5a3a22', X, Y - 6, 24, 18);
        qp('#ece8dc', X + 2, Y - 4, 20, 14);
        for (let i = 0; i < 4; i++) qp('#8a8478', X + 4, Y - 2 + i * 3, 10 + ((h >> i) % 6), 1);
        qp('#b8202a', X + 16, Y - 3, 4, 4);
        break;
    }
  };
}
// the floor pass: mats and the dark nook are walked on, so they are floor, not things
{
  const _ft = roomFloorTile;
  roomFloorTile = function (Fm, t, x, y) {
    if (t === 'N' && Fm.kind === 'community' && x >= Fm.W - 8 && y <= 4) t = 'cc_dark'; // under the old man
    if (typeof t !== 'string' || t.slice(0, 3) !== 'cc_') return _ft(Fm, t, x, y);
    const X = x * 24,
      Y = y * 24,
      h = hash(x * 5, y * 11);
    if (t === 'cc_mat' || t === 'cc_matc') {
      qp('#2c4c8c', X, Y, 24, 24);
      qp('#284684', X, Y + 23, 24, 1);
      qp('#284684', X + 23, Y, 1, 24);
      if (t === 'cc_matc') {
        qp('#f0f0f0', X + 4, Y + 4, 16, 2);
        qp('#f0f0f0', X + 4, Y + 18, 16, 2);
        qp('#f0f0f0', X + 4, Y + 4, 2, 16);
        qp('#f0f0f0', X + 18, Y + 4, 2, 16);
        qp('#c8202a', X + 10, Y + 10, 4, 4);
      }
      return;
    }
    if (t === 'cc_dark' || t === 'cc_fire') {
      qp('#3a3632', X, Y, 24, 24);
      qp('#34302c', X + (h % 12), Y + (h % 9), 6, 2);
      return;
    }
    _ft(Fm, t, x, y);
  };
}
{
  const _re = roomEligible;
  roomEligible = function (b) {
    if (b && b.name === CC_NAME && !b.gone) return true;
    return !!b && !b.gone && _re(b);
  };
}
if (typeof BRANDSIGNS !== 'undefined') {
  BRANDSIGNS.push({
    x: 3180,
    y: 4722,
    text: 'COMMUNITY CENTER',
    bg: '#b8202a',
    fg: '#f2ead8',
    style: 'monument',
  });
}
