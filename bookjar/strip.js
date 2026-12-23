/* Ways to give, near the bottom of every page: the book jar's chalkboard (books for kids, through Shopify), and under it
   a plain panel for the shop and the site themselves (PayPal). Two funds, so each panel says what its money is for.
   One file, shared by the whole site. Pages carry only <aside data-bookjar-strip>, placed by scripts/bookjar_strip.py;
   its plain link is what shows if this script can't run. Styles live in a shadow root, so no page's CSS reaches in. */
(function () {
  var host = document.querySelector('[data-bookjar-strip]');
  if (!host || !host.attachShadow || host.shadowRoot) return;

  // The stays site loads this file from the shop's site, so links go back to where the file came from.
  var HOME = new URL(document.currentScript.src).origin;
  var AWAY = HOME !== location.origin;

  // The same Shopify checkout links the book jar page uses.
  var CART = 'https://shop.blessedfigtree.com/cart/';
  var GIFTS = [
    [5, '53915243544858'],
    [10, '53915243807002'],
    [25, '53915243839770'],
  ];
  var buttons = GIFTS.map(function (g) {
    return (
      '<a href="' +
      CART +
      g[1] +
      ':1?channel=buy_button" aria-label="Give $' +
      g[0] +
      ' to the book jar">Give $' +
      g[0] +
      '</a>'
    );
  }).join('');

  // The shop's own PayPal page, the same one the list of sites links to.
  var PAYPAL = 'https://www.paypal.me/blessedfigtree';

  var css =
    ':host{all:initial;display:block;clear:both;container-type:inline-size;box-sizing:border-box;max-width:1100px;margin:32px auto 24px;padding:0 20px;text-align:left}' +
    ':host([data-bookjar-strip=flush]){padding:0}' +
    '*{box-sizing:border-box}' +
    '.board{display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:6px 22px;align-items:center;padding:18px 22px;border:8px solid #B7793F;border-radius:6px;' +
    'background:linear-gradient(160deg,#2E4A3B,#26402F);color:#F4F1E8;font:400 16px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}' +
    'svg{display:block;width:76px;height:auto}' +
    'h2{margin:0 0 2px;font-size:22px;line-height:1.2;font-weight:700;color:#F6D77A}' +
    'p{margin:0;max-width:56ch}' +
    '.more,.fine{font-size:14px}' +
    '.fine{opacity:.85}' +
    '.more a{display:inline-flex;align-items:center;min-height:44px;color:#F6D77A;text-underline-offset:3px}' +
    '.give{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}' +
    '.give a{display:flex;align-items:center;justify-content:center;min-height:46px;padding:4px 16px;border-radius:6px;background:#F6D77A;color:#2A1D14;' +
    'font-weight:700;text-decoration:none;white-space:nowrap}' +
    '.give a:hover{background:#FFE9A3}' +
    '.give a.any{background:none;color:#F4F1E8;box-shadow:inset 0 0 0 2px rgba(244,241,232,.75)}' +
    '.give a.any:hover{background:rgba(244,241,232,.14)}' +
    'a:focus-visible{outline:3px solid #F6D77A;outline-offset:3px}' +
    '.shop{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px 22px;align-items:center;margin-top:12px;padding:16px 22px;border:3px solid #B7793F;border-radius:6px;' +
    'background:#FFF9E8;color:#2A1D14;font:400 16px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '.shop h2{font-size:19px;color:#6B2A14}' +
    '.shop .pay{display:flex;align-items:center;justify-content:center;min-height:46px;padding:4px 18px;border-radius:6px;background:#6B2A14;color:#FFF9E8;font-weight:700;text-decoration:none}' +
    '.shop .pay:hover{background:#87391D}' +
    '.shop a:focus-visible{outline-color:#6B2A14}' +
    '@container (max-width:700px){.board{grid-template-columns:52px minmax(0,1fr);gap:12px 14px;padding:16px 14px}svg{width:52px;align-self:start}.give{grid-column:1/-1}.shop{grid-template-columns:1fr;padding:16px 14px}}' +
    '@media print{:host{display:none}}';

  var jar =
    '<svg viewBox="0 0 76 88" aria-hidden="true"><rect x="17" y="4" width="42" height="11" rx="3" fill="#D49A5C"/>' +
    '<path d="M20 15h36c0 7 12 8 12 19v42c0 5-3 8-8 8H16c-5 0-8-3-8-8V34c0-11 12-12 12-19z" fill="rgba(244,241,232,.12)" stroke="#F4F1E8" stroke-width="2.5"/>' +
    '<g stroke="#26402F"><rect x="15" y="70" width="42" height="9" rx="1.5" fill="#F4A7A0"/><rect x="19" y="61" width="42" height="9" rx="1.5" fill="#9FCDEB"/>' +
    '<rect x="14" y="52" width="38" height="9" rx="1.5" fill="#F6D77A"/><rect x="21" y="43" width="36" height="9" rx="1.5" fill="#A8DDB5"/></g></svg>';

  host.attachShadow({ mode: 'open' }).innerHTML =
    '<style>' +
    css +
    '</style><div class="board">' +
    jar +
    '<div><h2>Give a kid a book</h2>' +
    '<p id="line">The book jar buys a book for any kid who can\u2019t afford one today. They pick it, no questions asked.</p>' +
    '<p class="more"><a href="' +
    HOME +
    '/bookjar/">See the jar and how it works</a></p>' +
    '<p class="fine">We\u2019re a small business, not a charity, so gifts aren\u2019t tax-deductible.</p></div>' +
    '<div class="give">' +
    buttons +
    '<a class="any" href="' +
    HOME +
    '/bookjar/#any">Any amount</a></div></div>' +
    '<div class="shop"><div><h2>Keep the shop and ' +
    (AWAY ? 'our sites' : 'this site') +
    ' going</h2>' +
    (AWAY
      ? '<p>Your support helps pay for our free guides and websites, and for running the bookstore.</p>'
      : '<p>Everything on this site is free. Your support helps pay for it and for running the store.</p>') +
    '<p class="fine">This is separate from the book jar, and isn\u2019t tax-deductible either.</p></div>' +
    '<a class="pay" href="' +
    PAYPAL +
    '" target="_blank" rel="noopener">Support us on PayPal</a></div>';

  // The running total, from the same file the book jar page reads. Without it, the strip still works.
  fetch(HOME + '/bookjar/jar.json', { cache: 'no-cache' })
    .then(function (r) {
      return r.json();
    })
    .then(function (d) {
      if (!(d.given > 0)) return;
      var total = '$' + d.given.toLocaleString('en-US', { maximumFractionDigits: 2 });
      host.shadowRoot.getElementById('line').textContent += ' Neighbors have given ' + total + ' so far.';
    })
    .catch(function () {});
})();
