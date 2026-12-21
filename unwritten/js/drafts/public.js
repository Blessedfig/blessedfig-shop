'use strict';
// ---------- Public drafts: hide the testers' title-screen doors (Dec 19, 2026) ----------
// The public drafts (DRAFTS_PUBLIC in loader.js) each added a title-screen line for testers. In the public game the
// player meets them in town instead, so those lines are taken off the title, unless the same draft was opened by its
// own ?draft= flag (then the testers' door stays, as before).
(function () {
  if (typeof MODES === 'undefined' || !MODES.title || typeof extendMethod !== 'function') return;
  const TESTER_LINES = { 'r16-story-shadow': 'THE PAGE OF BLANKS', 'r14-story-light': 'A BOOK ON THE TABLE', 'r19-story-a': 'THE SECRET SHELF' };
  const hide = DRAFTS_PUBLIC.filter(id => id !== DRAFT_ON && TESTER_LINES[id]).map(id => TESTER_LINES[id]);
  if (!hide.length) return;
  extendMethod(MODES.title, 'enter', function (next) {
    const r = next.call(this);
    if (this.opts) this.opts = this.opts.filter(o => !hide.includes(o));
    if (this.opts && this.sel >= this.opts.length) this.sel = this.opts.length - 1;
    return r;
  });
})();
