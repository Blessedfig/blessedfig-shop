/* The home page's layout from site.json, which the store app (Downtown Stube, Website screen) writes.
   - order:  the home page sections in the order the owner picked (only the ids listed in "sections" move;
             "Find us" with the footer and the game stay where they are)
   - hidden: sections the owner turned off for now (their menu links go too)
   - notice: one line at the top of the page (holiday hours, an event), shown until the date given (Antigo time)
   Without site.json, or if it can't load, the page stays exactly as written. */
(function () {
  'use strict';
  var safeLink = function (s) {
    s = String(s || '').trim();
    return /^https:\/\/[^\s"'<>]+$/.test(s) ||
      /^(\/|#)[^\s"'<>]*$/.test(s) ||
      /^[a-z0-9-]+\/[^\s"'<>]*$/i.test(s)
      ? s
      : '';
  };
  function apply(d) {
    var movable = (d.sections || [])
      .map(function (s) {
        return s.id;
      })
      .filter(function (id) {
        return /^[a-z0-9-]+$/.test(id);
      });
    var order = (d.order || []).filter(function (id) {
      return movable.indexOf(id) >= 0;
    });
    movable.forEach(function (id) {
      if (order.indexOf(id) < 0) order.push(id);
    });
    var els = order
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(function (e) {
        return e && e.tagName === 'SECTION';
      });
    if (els.length > 1) {
      var first = null; // the earliest of them on the page as written: the new order starts there
      els.forEach(function (e) {
        if (!first || first.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING) first = e;
      });
      var mark = document.createComment('site.json order');
      first.parentNode.insertBefore(mark, first);
      els.forEach(function (e) {
        mark.parentNode.insertBefore(e, mark);
      });
      mark.parentNode.insertBefore(mark, els[0]);
      // the jump bar follows the same order
      var bar = document.querySelector('.snav-links');
      if (bar)
        order
          .slice()
          .reverse()
          .forEach(function (id) {
            var a = bar.querySelector('a[href="#' + id + '"]');
            if (a) bar.insertBefore(a, bar.firstChild);
          });
    }
    (d.hidden || []).forEach(function (id) {
      if (movable.indexOf(id) < 0) return;
      var s = document.getElementById(id);
      if (s) s.hidden = true;
      document.querySelectorAll('a[href="#' + id + '"]').forEach(function (a) {
        if (a.closest('.snav-links, #sitenav, .cta-row') || a.classList.contains('jarribbon'))
          a.hidden = true;
      });
    });
    var n = d.notice || {},
      text = String(n.text || '')
        .trim()
        .slice(0, 240);
    if (text) {
      var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());
      if (!n.until || today <= n.until) {
        var hero = document.querySelector('.hero > div');
        if (hero) {
          var p = document.createElement('p');
          p.className = 'sitenotice';
          p.setAttribute('role', 'note');
          p.style.cssText =
            'margin:0 0 14px;padding:10px 14px;max-width:34em;border-left:4px solid #e8b23a;background:rgba(0,0,0,.55);color:#fff3d6;border-radius:6px;font-size:1rem;line-height:1.45';
          var link = safeLink(n.link);
          if (link) {
            var a = document.createElement('a');
            a.href = link;
            a.textContent = text;
            a.style.color = '#F6D77A';
            if (/^https:/.test(link)) {
              a.target = '_blank';
              a.rel = 'noopener';
            }
            p.appendChild(a);
          } else p.textContent = text;
          hero.insertBefore(p, hero.firstChild);
        }
      }
    }
  }
  fetch('site.json', { cache: 'no-store' })
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (d) {
      if (d) apply(d);
    })
    .catch(function () {});
})();
