/* "Order this book" on a title's page: writes the email or text to the shop for the reader, with the title already in
   it. Nothing is charged here; the shop answers with a price first. app.js places orderBlock(s) above "Go deeper" and
   falls back to its plain "Want this?" line for anything that gets no box. */
(function () {
  'use strict';
  const EMAIL = 'owner@theblessedfigtree.com';
  const PHONE = '+17156280468';
  const GET = ['Pick it up at the shop', 'Have it mailed'];
  const isManga = WORD.kind === 'manga';

  // The Christmas guide also lists films, songs and shows, which the shop doesn't sell. 18+ titles get
  // no box, since the shop checks ID for those.
  const canOrder = s => !isAdult(s) && (!s.kind || s.kind === 'book');

  const author = s =>
    isManga ? '' : (s.creators || []).filter(c => c.role === 'Author').map(c => c.name)[0] || '';

  function message(box) {
    const by = box.dataset.author ? ` by ${box.dataset.author}` : '';
    const vols = box.querySelector('[name="vols"]');
    return [
      `Hi, I'd like to order ${box.dataset.title}${by}.`,
      vols && `Volumes: ${vols.value.trim() || 'not sure yet'}`,
      `How I'd like it: ${box.querySelector('[name="get"]').value}`,
      'Please tell me the price before I pay.',
    ]
      .filter(Boolean)
      .join('\n');
  }

  function hrefs(box) {
    const body = encodeURIComponent(message(box));
    const subject = encodeURIComponent(`Book order: ${box.dataset.title}`);
    box.querySelector('.order-mail').href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    // "?&body=" is the one form both iPhones and Android phones read.
    box.querySelector('.order-text').href = `sms:${PHONE}?&body=${body}`;
  }

  window.orderBlock = s => {
    if (!canOrder(s)) return '';
    return `<section class="fnbox order" data-title="${esc(s.title)}" data-author="${esc(author(s))}">
      <p class="eyebrow">Order this ${isManga ? 'series' : 'book'} from us</p>
      <p>We'll check our shelves first, then our suppliers, and answer with a price. You pay nothing until you say yes.</p>
      <div class="order-row">
        ${isManga ? '<label>Which volumes?<input name="vols" type="text" placeholder="1 to 3, or the whole set" autocomplete="off"></label>' : ''}
        <label>How would you like it?<select name="get">${GET.map(g => `<option>${g}</option>`).join('')}</select></label>
      </div>
      <p class="order-go"><a class="order-mail" href="mailto:${EMAIL}">Email this order</a><a class="order-text" href="sms:${PHONE}">Text this order</a></p>
      <p class="note">Or call <a href="tel:${PHONE}">715-628-0468</a>, or stop in at 800 5th Ave, Antigo.</p></section>`;
  };

  // The links are written at the moment they are used, so they always match what the reader has chosen.
  for (const type of ['pointerdown', 'focusin', 'click'])
    document.addEventListener(
      type,
      e => {
        const a = e.target.closest && e.target.closest('.order-go a');
        if (a) hrefs(a.closest('.order'));
      },
      true
    );
})();
