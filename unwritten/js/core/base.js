'use strict';
// =====================================================================
//  THE UNWRITTEN (rebuild, Nov 2026) · base: screen, drawing, text, input, loop.
//  Screen is 384x288 logical pixels, drawn at the device's full pixel density.
//  One global game state G (saved), one mode string, one update/draw per mode.
// =====================================================================
const SW = 384;
let SH = 288;
// Nov 26 (UX pass, Fitts's Law): on a phone held upright the 384x288 picture filled only the top third of the screen.
// Use the room above the touch pad: a taller view (more of the town, dialogs nearer the thumbs). Set once at load.
(function () {
  const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (touch && innerHeight > innerWidth) {
    const s = innerWidth / SW,
      avail = (innerHeight - 230) / s;
    SH = Math.max(288, Math.min(480, Math.floor(avail / 16) * 16));
  }
})(); // Nov 10: up from 320x240 with the bigger tiles, so the view still holds 16 x 12 tiles like FF6
// Scale. Outdoors the town is drawn at PM = 8 px per real metre, so one walking step (CELL = 4 m, one cell of the
// town data) is a T = 32 px tile; the kid steps one tile at a time, FF6-style. Indoors is 24 px per metre.
// (It began at 4 px per metre and grew twice, Nov 10, so the hand-made sprites draw at their own pixel size.)
const PM = 8,
  T = 4 * PM,
  CELL = 4,
  CPD = 4 / CELL;
const cv = document.getElementById('game'),
  ctx = cv.getContext('2d');
let DPR = 1;
function fit() {
  // on a phone held upright, leave the bottom of the screen for the touch pad (touch.js)
  const padH = typeof padPortrait === 'function' && padPortrait() ? PAD_H : 0;
  const s = Math.max(0.5, Math.min(innerWidth / SW, (innerHeight - padH) / SH));
  DPR = Math.max(1, Math.round(s * (window.devicePixelRatio || 1)));
  cv.width = SW * DPR;
  cv.height = SH * DPR;
  cv.style.width = Math.floor(SW * s) + 'px';
  cv.style.height = Math.floor(SH * s) + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.imageSmoothingEnabled = false;
}
addEventListener('resize', fit);
fit();

// ---------- drawing ----------
function R(x, y, w, h, c) {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, w, h);
}
const FONT = '8px "Press Start 2P", monospace',
  SMALL = '6px "Press Start 2P", monospace';
function txt(s, x, y, c = '#fff', al = 'left', f = FONT) {
  ctx.font = f;
  ctx.textAlign = al;
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#000';
  ctx.fillText(s, x + 1, y + 1);
  ctx.fillStyle = c;
  ctx.fillText(s, x, y);
}
// Dec 6: notes to Christian, like "(Stand-in: Christian writes this.)", stay in the source for him but never reach players.
// Add ?notes=1 to the game's address to see them again while writing.
const SHOW_NOTES = (() => {
  try {
    return /[?&]notes=1\b/.test(location.search);
  } catch (e) {
    return false;
  }
})();
function pubText(s) {
  s = String(s);
  if (SHOW_NOTES) return s;
  s = s
    .replace(/\s*Stand-in[^()]*?(?=\))/g, '') // "(Arrows to walk ... Stand-in opening: Christian writes this.)"
    .replace(/\s*\([^()]*\b(?:[Ss]tand-ins?|placeholder|Christian (?:writes|will|can))\b[^()]*\)/g, '') // whole note in brackets
    .replace(/\s*\((?:Your own sprite sheets will add more\.)\)/g, '')
    .replace(/ The layout here is a stand-in for now\./g, '')
    .replace(/[^.!?()]*\bstand-ins? for Christian[^.!?]*[.!?]/g, '')
    .replace(/\s*\(\s*\)/g, '')
    .replace(/\s+\)/g, ')')
    .replace(/ {2,}/g, ' ')
    .trim();
  return s;
}
// a name that already ends in a period ("Harper's Mercantile Co.") doesn't get a second one
const endDot = n => (/[.!?]$/.test(n) ? n : n + '.');
function wrap(s, maxW, f = FONT) {
  ctx.font = f;
  const out = [];
  for (const para of pubText(s).split('\n')) {
    let cur = '';
    for (const w of para.split(' ')) {
      const t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && cur) {
        out.push(cur);
        cur = w;
      } else cur = t;
    }
    out.push(cur);
  }
  return out;
}
function win(x, y, w, h) {
  // the classic blue window
  R(x, y, w, h, '#f0f0f8');
  R(x + 1, y + 1, w - 2, h - 2, '#1a1c4a');
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#2c3a8c');
  g.addColorStop(1, '#141850');
  ctx.fillStyle = g;
  ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
}
// a small hash for stable per-tile variation
function hash(x, y) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return (h ^ (h >>> 16)) >>> 0;
}

// ---------- input: keys and a basic gamepad, as buttons pressed this frame ----------
const KEYMAP = {
  ArrowUp: 'up',
  KeyW: 'up',
  ArrowDown: 'down',
  KeyS: 'down',
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  Enter: 'a',
  KeyZ: 'a',
  Space: 'a',
  Escape: 'b',
  KeyX: 'b',
  Backspace: 'b',
  KeyM: 'map',
  Tab: 'map',
  KeyC: 'menu',
  KeyQ: 'menu',
};
const held = {},
  pressed = {};
// the name of the game's A or B button for the input in hand: on a keyboard A is Z (or Enter) and B is X (or Esc), since
// the A key itself walks left; on the phone pad they are the A and B buttons (game bots round 16)
function btnName(b) {
  return typeof IS_TOUCH !== 'undefined' && IS_TOUCH ? b.toUpperCase() : b === 'a' ? 'Z' : 'X';
}
// one line of controls for the title and new-game screens (back: whether B does anything there)
function ctrlLine(back) {
  return typeof IS_TOUCH !== 'undefined' && IS_TOUCH
    ? 'PAD · A OK' + (back ? ' · B BACK' : '')
    : 'ARROWS · Z/ENTER OK' + (back ? ' · X BACK' : '');
}
addEventListener('keydown', e => {
  const k = KEYMAP[e.code];
  if (!k) return;
  e.preventDefault();
  if (!held[k]) pressed[k] = true;
  held[k] = true;
});
addEventListener('keyup', e => {
  const k = KEYMAP[e.code];
  if (k) held[k] = false;
});
function pollPad() {
  const p = navigator.getGamepads ? [...navigator.getGamepads()].find(Boolean) : null;
  if (!p) return;
  const b = i => p.buttons[i] && p.buttons[i].pressed,
    ax = p.axes || [];
  const st = {
    a: b(0),
    b: b(1),
    menu: b(9) || b(3),
    map: b(8) || b(2),
    up: b(12) || ax[1] < -0.5,
    down: b(13) || ax[1] > 0.5,
    left: b(14) || ax[0] < -0.5,
    right: b(15) || ax[0] > 0.5,
  };
  for (const k in st) {
    if (st[k] && !pollPad.last[k]) pressed[k] = true;
    held[k] = st[k] || (held[k] && !pollPad.last[k] ? held[k] : st[k]);
  }
  pollPad.last = st;
}
pollPad.last = {};
function dirHeld() {
  return held.up ? 'up' : held.down ? 'down' : held.left ? 'left' : held.right ? 'right' : null;
}

// ---------- extending a shared function from a feature file ----------
// The game is many small feature files over a few shared functions (lookAt, enterRoom, roomProp, drawBuilding…).
// A feature adds its behaviour by extending the function. It gets the version before it as `next`,
// handles what is its own, and passes everything else on:
//
//   extend('lookAt', function (next, x, y) {
//     if (isMyThing(x, y)) return say(['A thing.']);
//     return next(x, y);
//   });
//
// Files load in the order of the <script> tags in index.html, so later files extend earlier ones.
// EXTENSIONS lists, for each function, the files that extend it, in load order (try it in the console).
const EXTENSIONS = {};
function extend(name, fn) {
  const next = window[name];
  if (typeof next !== 'function') throw new Error(`extend('${name}'): no such function has loaded yet`);
  window[name] = function (...args) {
    return fn.call(this, next, ...args);
  };
  noteExtension(name);
}
// The same for a method on an object, such as a mode's update: extendMethod(MODES.walk, 'update', function (next) {…}).
function extendMethod(obj, key, fn) {
  const next = obj[key];
  if (typeof next !== 'function') throw new Error(`extendMethod(…, '${key}'): no such method has loaded yet`);
  obj[key] = function (...args) {
    return fn.call(this, next, ...args);
  };
  noteExtension('.' + key);
}
function noteExtension(name) {
  const src = document.currentScript && document.currentScript.src;
  (EXTENSIONS[name] = EXTENSIONS[name] || []).push(src ? src.slice(src.indexOf('/js/') + 4) : '?');
}

// ---------- modes and the loop ----------
const MODES = {}; // name -> {update(), draw()}
let mode = 'title',
  frame = 0;
function setMode(m) {
  mode = m;
  if (MODES[m] && MODES[m].enter) MODES[m].enter();
}
let last = 0,
  acc = 0;
// Nov 27 (a customer froze in the library): one error in a mode's update or draw used to stop the loop for good, freezing the
// game. Now the error is logged (once per message) and the loop keeps running, so a bad sprite can't strand a player.
const LOOP_ERRS = new Set();
function loopErr(e) {
  const m = String((e && e.message) || e);
  if (!LOOP_ERRS.has(m)) {
    LOOP_ERRS.add(m);
    console.error('game loop:', e);
  }
}
function loop(t) {
  acc += Math.min(100, t - last);
  last = t;
  while (acc >= 1000 / 60) {
    pollPad();
    frame++;
    const M = MODES[mode];
    try {
      if (M && M.update) M.update();
    } catch (e) {
      loopErr(e);
    }
    for (const k in pressed) delete pressed[k];
    acc -= 1000 / 60;
  }
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.imageSmoothingEnabled = false;
  const M = MODES[mode];
  try {
    if (M && M.draw) M.draw();
  } catch (e) {
    loopErr(e);
    ctx.globalAlpha = 1;
  }
  requestAnimationFrame(loop);
}
