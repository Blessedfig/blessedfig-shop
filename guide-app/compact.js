/* The short title page: what a parent needs first, in about four phone screens, and everything else in closed drawers.
   It regroups the page that app.js, story.js and the guide's own scripts have built, so load it last. A block this
   file doesn't know stays on the page, below the ones it does. Ids stay the same, so the code that fills a block
   later (the essay, the cast list, the grade reasons) still finds it. */
(function () {
  'use strict';
  const section = (cls, title, note = '') => {
    const el = document.createElement('section');
    el.className = cls;
    el.innerHTML = `<p class="eyebrow">${title}</p>${note}`;
    return el;
  };
  function drawer(title, hint, blocks, open) {
    blocks = blocks.filter(Boolean);
    if (!blocks.length) return null;
    const t = document.createElement('template');
    t.innerHTML = sect(title, hint, '', open);
    const el = t.content.firstElementChild;
    el.lastElementChild.append(...blocks);
    return el;
  }

  // What's in it: the content notes and the topics in one box, without repeating the warning at the top of the page
  function contents(s, content, topics) {
    const box = section('agebox', "What's in it");
    const lines = content?.querySelectorAll('.cnotes li') || [],
      top = topContent(s.entry)[0];
    const saidAbove = !s.warning && top && contentSay(top).length <= GLANCE_NOTE;
    if (saidAbove && lines.length > 1) lines[0].remove();
    const keep = saidAbove && lines.length === 1 ? [] : [content?.querySelector('.cnotes, .cnotes-none')];
    const list = topics?.querySelector('.topics');
    box.append(...[...keep, list].filter(Boolean));
    box.insertAdjacentHTML(
      'beforeend',
      `<p class="note">${list ? TOPIC_LIMITS + ' ' : ''}<a href="#" data-open="What is on the page">Every content score</a></p>`
    );
    return box;
  }

  function regroup(s, html) {
    const t = document.createElement('template');
    t.innerHTML = html;
    const page = t.content.querySelector('.stack');
    const take = sel => {
      const el = page.querySelector(sel);
      if (el) el.remove();
      return el;
    };
    const drawers = page.querySelector(':scope > .stack:last-child');
    page.querySelectorAll(':scope > .eyebrow').forEach(el => el.remove()); // "Go deeper"

    const essay = drawers.querySelector('#fullentry'),
      store = drawers.querySelector('.storeline');
    const cast = take('#castbox'),
      creator = take('#creatorbox'),
      intent = take('.intent'),
      story = take('.fnbox.story'),
      turns = take('.turns'),
      actions = take('.actions'),
      ask = take('.ask'),
      preview = take('.preview'),
      verdict = take('.verdict'),
      older = take('.oldernote'),
      content = take('.agebox[aria-label="Age and content"]'),
      topics = take('.agebox[aria-label="What\'s in it"]'),
      author = take('.authorbox');
    take('[role="note"]'); // the content warning, already at the top
    const main = take('.fnbox');
    main?.querySelector('.message')?.remove(); // already at the top, under "What it teaches"
    const label = main?.querySelector('.eyebrow');
    if (label) label.textContent = 'The main idea';
    const who = main?.querySelector('.scroll');
    who?.remove();

    const buy = section('buy', 'Where to read or buy it');
    if (preview) buy.append(...[...preview.children].filter(el => !el.classList.contains('eyebrow')));
    if (store) buy.append(store);
    buy.insertAdjacentHTML(
      'beforeend',
      '<p class="note">These guides are free. You can <a href="../bookjar/">buy a kid a book through the book jar</a> or <a href="https://www.paypal.me/blessedfigtree" target="_blank" rel="noopener">support the shop and this site</a>.</p>'
    );

    const e = s.entry,
      premise = e.premise || s.more?.premise;
    const opening = document.createElement('div');
    opening.id = 'storybox';
    if (story) opening.append(story);
    else opening.innerHTML = window.storyBlock?.(premise) || '';

    const grade = drawer('Grade for your family', state.profile ? esc(pName(state.profile)) : 'Optional: pick a faith or outlook', [verdict], !!state.profile);
    const change = drawer('Where minds change, and who carries each idea', 'Gives away the story', [turns, actions, who]);
    const makers = drawer(author ? 'About the author' : 'What the makers said', '', [author, intent, creator]);
    const people = drawer("Who's who", 'Every character and the names they go by', [cast]);
    const rest = [...drawers.children].filter(el => el !== essay);
    const facts = rest.pop();
    const reached = drawer(
      'How we reached this',
      'The scores, every tradition\u2019s grade, the evidence and the sources',
      [content && Object.assign(document.createElement('p'), { className: 'chips', innerHTML: mcChip(s) + confChip(s) }), content?.querySelector('p:last-child .note'), ...rest]
    );
    drawers.replaceChildren(...[grade, change, makers, people, essay, facts, reached].filter(Boolean));
    drawers.before(...[older, opening, contents(s, content, topics), main, ask, buy].filter(Boolean));
    return t.innerHTML;
  }

  const base = window.viewSeries;
  window.viewSeries = s => (s.entry ? regroup(s, base(s)) : base(s));

  // Where the review is an essay in its own file, the story summary arrives with it.
  const load = window.loadMd;
  window.loadMd = async slug => {
    await load(slug);
    const box = document.getElementById('storybox');
    if (!box || box.childElementCount) return;
    const lead = [...document.querySelectorAll('#md p > strong:first-child')].find(b => /^Premise\b/i.test(b.textContent));
    if (lead) box.innerHTML = window.storyBlock(lead.parentElement.textContent.slice(lead.textContent.length).trim());
  };

  // On a title's page the long list of our other sites folds up; compact.css hides the second shop note there.
  // The list comes after this script in the page, so it waits for the whole page.
  addEventListener('DOMContentLoaded', () => {
    const links = document.querySelector('.bft-family');
    if (!links) return;
    const fold = document.createElement('details');
    fold.innerHTML = '<summary>More from The Blessed Fig Tree</summary>';
    links.querySelector('.bft-h').remove();
    fold.append(...links.children);
    links.append(fold);
    const fit = () => (fold.open = !/^#[se]-/.test(location.hash));
    addEventListener('hashchange', fit);
    fit();
  });
  if (typeof D !== 'undefined' && D && /^#[se]-/.test(location.hash)) render();
})();
