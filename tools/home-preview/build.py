"""Builds home-preview.html from index.html: the fig tree becomes the menu.

Run from the repo root:  python3 tools/home-preview/build.py tools/home-preview/signs.json
signs.json (optional) holds the sign centres measured from the art, as percentages:
  {"visit": [x, y], "books": [x, y], "stay": [x, y], "play": [x, y], "w": art width, "h": art height}
"""
import json, re, sys

src = open('index.html', encoding='utf-8').read()
signs = {'visit': [20, 32], 'books': [80, 32], 'stay': [22, 63], 'play': [78, 63], 'w': 384, 'h': 256}
if len(sys.argv) > 1:
    signs.update({k: [float(x) for x in v] if isinstance(v, list) else v for k, v in json.load(open(sys.argv[1])).items()})

LANES = [
    ('visit', 'Visit', [
        ('#visit', 'Hours and visiting'),
        ('#find', 'Find us and parking'),
        ('tel:+17156280468', 'Call or text 715-628-0468'),
        ('#shelves', 'What we carry'),
    ]),
    ('books', 'Books', [
        ('books/', 'Search every guide'),
        ('manga-guide/', 'Manga guide for parents'),
        ('classics-guide/', 'Classics guide'),
        ('school-guide/', 'School reading'),
        ('christmas-guide/', 'Christmas books and films'),
        ('#bookjar', 'Give a kid a book'),
    ]),
    ('stay', 'Stay', [
        ('#stay', 'The rooms upstairs'),
        ('https://stays.theblessedfigtree.com', 'Book a stay'),
    ]),
    ('play', 'Explore & Play', [
        ('unwritten/', 'Play the game (beta)'),
        ('chili/', 'The Chili Cook-Off story'),
        ('#explore', 'Explore Antigo'),
        ('foraging/', 'Foraging map'),
        ('almanac/', 'Antigo almanac'),
        ('#shop', 'Shirts, mugs and more'),
    ]),
]
# Each sign's tap area is a whole quarter of the tree, so it is easy to hit on a phone.
QUAD = {'visit': (0, 0), 'books': (50, 0), 'stay': (0, 62), 'play': (50, 62)}
SPLIT = 62


def quad_style(key):
    qx, qy = QUAD[key]
    qh = SPLIT if qy == 0 else 100 - SPLIT
    x, y = signs[key]
    lx = (x - qx) / 50 * 100
    ly = (y - qy) / qh * 100
    return f'left:{qx}%;top:{qy}%;width:50%;height:{qh}%;--lx:{lx:.1f}%;--ly:{ly:.1f}%'


def ext(h):
    return ' target="_blank" rel="noopener"' if h.startswith('http') else ''


signs_html = '\n'.join(
    f'      <button class="tm-sign" type="button" data-lane="{k}" aria-expanded="false" aria-controls="lane-{k}" style="{quad_style(k)}"><span>{esc}</span></button>'
    for k, esc in [(k, t.replace('&', '&amp;')) for k, t, _ in LANES]
)
leaves_html = '\n'.join(
    f'    <div class="tm-leaves" id="lane-{k}" hidden><h2>{t.replace("&", "&amp;")}</h2><ul>'
    + ''.join(f'<li><a href="{h}"{ext(h)}>{label}</a></li>' for h, label in links)
    + '</ul></div>'
    for k, t, links in LANES
)
tree_menu = f'''<div class="treemenu">
    <figure class="tm-tree">
      <img class="tm-art" src="img/menu-tree.png" width="{signs['w']}" height="{signs['h']}" alt="A pixel-art fig tree with four hanging wooden signs: Visit, Books, Stay, and Explore and Play">
      <nav class="tm-branches" aria-label="Main menu">
{signs_html}
      </nav>
    </figure>
{leaves_html}
  </div>'''

# 1. Header: the tree sits beside the logo and is the menu (the old button rows are hidden).
logo_end = src.index('</a>', src.index('<a class="mark mark-logo"')) + 4
src = src[:logo_end] + '\n    ' + tree_menu + src[logo_end:]

# 2. Hero: hours today, the address and one search box replace the two buttons.
today = '''<p class="today" id="today"><b>Open Tuesday through Sunday.</b> 800 5th Ave, Antigo</p>
      <form class="findbook" action="books/" method="get" role="search">
        <label for="findq">Find a book</label>
        <span class="fb-row"><input id="findq" name="q" type="search" autocomplete="off" placeholder="A title or author, e.g. Little Women"><button class="btn" type="submit">Search</button></span>
        <small>Searches the manga, classics, school and Christmas guides at once.</small>
      </form>'''
src, n = re.subn(r'<div class="cta-row">.*?</div>', lambda m: today, src, count=1, flags=re.S)
assert n == 1, 'cta row'

# 3. Header and sticky nav: the same four lanes.
lane_links = ''.join(f'<a href="#lane-{k}" data-open="{k}">{t.replace("&", "&amp;")}</a>' for k, t, _ in LANES)
src, n = re.subn(r'(<nav id="sitenav" aria-label="Sections">).*?(</nav>)', lambda m: m.group(1) + '\n      ' + lane_links + '\n    ' + m.group(2), src, count=1, flags=re.S)
assert n == 1, 'sitenav'
src, n = re.subn(r'(<div class="snav-links">).*?(</div>)', lambda m: m.group(1) + lane_links + '<a class="snav-book" href="books/">Find a book</a>' + m.group(2), src, count=1, flags=re.S)
assert n == 1, 'snav'

# 4. Order by who visits most: the merch shop moves below Play.
shop = re.search(r'<section id="shop">.*?</section>\n', src, flags=re.S)
src = src.replace(shop.group(0), '', 1)
play_end = src.index('</section>', src.index('<section id="play">')) + len('</section>\n')
src = src[:play_end] + '\n' + shop.group(0) + src[play_end:]

# 5. Footer: every page in one plain list, so nothing is lost from the old menu.
every = ('<nav class="every" aria-label="Every page"><b>Every page</b> '
         + ' &middot; '.join(f'<a href="{h}"{ext(h)}>{label}</a>' for _, _, links in LANES for h, label in links)
         + ' &middot; <a href="book-guide/">Old book guide</a></nav>')
src = src.replace('<div>The Blessed Fig Tree LLC</div>', '<div>The Blessed Fig Tree LLC</div>\n        ' + every, 1)

# 6. Not for search engines while it is a preview.
src = src.replace('<head>', '<head>\n<meta name="robots" content="noindex">', 1)

css = '''<style>
/* Tree menu (preview) */
.menu-btn, nav#sitenav, nav#sitenav.open { display: none !important; }
header.top { align-items: flex-start; }
header.top .mark-logo { align-self: flex-start; }
.treemenu { display: grid; gap: 12px; flex: 1 1 340px; max-width: 520px; margin-top: 6px; }
.tm-tree { container-type: inline-size; }
.hero > div { display: flex; flex-direction: column; }
.hero > div > * { margin-left: 0; }
.findbook { background: rgba(36, 20, 10, 0.55); border: 0; border-left: 6px solid var(--gold); padding: 12px 16px 14px; grid-template-columns: 1fr; }
@media (max-width: 800px) {
  .treemenu { flex-basis: 100%; max-width: none; }
  .tm-tree { margin-inline: -12px; }
}
.hero > div > .today { order: -2; margin-top: 0; }
.hero > div > .findbook { order: -1; margin: 10px 0 22px; max-width: 560px; }
.tm-tree { position: relative; margin: 0; }
.tm-art { display: block; width: 100%; height: auto; image-rendering: pixelated; }
.tm-branches { position: absolute; inset: 0; display: block; }
.tm-sign { position: absolute; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; }
.tm-sign span { position: absolute; left: var(--lx); top: var(--ly); transform: translate(-50%, -50%); white-space: nowrap;
  font-family: var(--font-body); font-weight: 800; font-size: 3.7cqw; color: #3b2412;
  text-shadow: 0 1px 0 #fbe5b2; letter-spacing: 0.01em; pointer-events: none; }
.tm-sign[data-lane="play"] span { font-size: 3.05cqw; letter-spacing: 0; }
.tm-sign:hover span, .tm-sign[aria-expanded="true"] span { color: #7b3f80; }
.tm-sign:focus-visible { outline: 4px solid var(--gold); outline-offset: -4px; }
.tm-leaves { background: rgba(36, 20, 10, 0.82); border: 4px solid var(--wood-dark); box-shadow: inset 0 3px 0 var(--wood-light); padding: 14px 16px 16px; }
.tm-leaves h2 { color: var(--gold); font-size: 1.35rem; margin-bottom: 10px; }
.tm-leaves ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
.tm-leaves a { display: inline-block; color: #fff8e6; background: #2b7634; border: 3px solid #123a2a; box-shadow: inset 0 3px 0 #6aaa43;
  padding: 7px 14px 9px; font-weight: 700; text-decoration: none; border-radius: 0 14px 0 14px; text-shadow: 1px 1px 0 #123a2a; }
.tm-leaves a:hover, .tm-leaves a:focus-visible { background: #439238; }
.today { margin-top: 18px; color: var(--cream); font-size: 1.1rem; text-shadow: 1px 1px 0 #24140a; }
.today b { color: var(--gold); }
.findbook { margin-top: 16px; display: grid; gap: 6px; }
.findbook label { font-family: var(--font-display); color: var(--cream); font-size: 1.4rem; text-shadow: 2px 2px 0 var(--wood-dark); }
.fb-row { display: flex; gap: 8px; }
.findbook input { flex: 1; min-width: 0; font: 600 1.05rem var(--font-body); padding: 12px 14px; border: 4px solid var(--wood-dark); background: #fffaf0; color: #24140a; border-radius: 0; }
.findbook small { color: var(--cream); opacity: .85; }
footer .every { margin-top: 14px; line-height: 1.8; }
@media (prefers-reduced-motion: no-preference) { .tm-leaves:not([hidden]) { animation: tm-grow .18s ease-out; } }
@keyframes tm-grow { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
</style>
'''
js = '''<script>
(function () {
  // Branches open their leaves in place; one lane open at a time.
  var signs = document.querySelectorAll('.tm-sign');
  function open(k, focus) {
    signs.forEach(function (b) {
      var on = b.dataset.lane === k && b.getAttribute('aria-expanded') !== 'true';
      if (b.dataset.lane === k && focus) on = true;
      b.setAttribute('aria-expanded', on);
      document.getElementById('lane-' + b.dataset.lane).hidden = !on;
      if (on && focus) { var p = document.getElementById('lane-' + k); p.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); var a = p.querySelector('a'); if (a) a.focus({ preventScroll: true }); }
    });
  }
  signs.forEach(function (b) { b.addEventListener('click', function () { open(b.dataset.lane); }); });
  document.querySelectorAll('[data-open]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); var nav = document.getElementById('sitenav'); var mb = document.querySelector('.menu-btn');
      if (mb && mb.getAttribute('aria-expanded') === 'true') mb.click();
      document.querySelector('.treemenu').scrollIntoView({ block: 'start', behavior: 'smooth' }); open(a.dataset.open, true); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') signs.forEach(function (b) { if (b.getAttribute('aria-expanded') === 'true') { open(b.dataset.lane); b.focus(); } }); });
  // Today's hours, read from the hours card so there is one source.
  try {
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], hrs = {};
    document.querySelectorAll('.hours dt').forEach(function (dt) { hrs[dt.textContent.trim()] = dt.nextElementSibling.textContent.trim(); });
    var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' })), d = now.getDay(), h = hrs[days[d]] || '';
    var m = h.match(/(\\d+) AM to (\\d+) PM/), t = document.getElementById('today'), line;
    if (m && now.getHours() < +m[2] + 12 && now.getHours() >= +m[1]) line = '<b>Open now until ' + m[2] + ' PM.</b>';
    else if (m && now.getHours() < +m[1]) line = '<b>Opens today at ' + m[1] + ' AM.</b>';
    else { for (var i = 1; i < 8; i++) { var nd = days[(d + i) % 7], nh = hrs[nd] || ''; var nm = nh.match(/(\\d+) AM/); if (nm) { line = '<b>Closed now. Opens ' + (i === 1 ? 'tomorrow' : nd) + ' at ' + nm[1] + ' AM.</b>'; break; } } }
    if (line) t.innerHTML = line + ' 800 5th Ave, Antigo';
  } catch (x) {}
})();
</script>
'''
src = src.replace('</head>', css + '</head>', 1)
src = src.replace('</body>', js + '</body>', 1)
open('home-preview.html', 'w', encoding='utf-8').write(src)
print('ok', len(src))
