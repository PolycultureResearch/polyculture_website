// The questions page (questions.html). The questions, offers and labels
// come from content/questions.md by way of the #q-data block.
// The question in view is the URL's hash: /questions/#numbers
(() => {
  const data = JSON.parse(document.getElementById('q-data').textContent);
  const qs = data.questions, offers = data.offers;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const bubble = q => `<a class="q-bubble q-bubble--${esc(q.color)}" href="#${esc(q.id)}" data-k="${esc(q.id)}">\u201c${esc(q.question)}\u201d</a>`;

  // Bubble cloud: the biggest questions sit in the middle, the rest pack around them.
  // Sizes are in px at full width, in page order, with the contact bubble last.
  const sizes = [...qs.map(q => q.size), data.other.size];
  const cloud = () => {
    const box = $('q-cloud'), W = box.clientWidth;
    if (!W) return;
    const small = W < 620, mid = !small && W < 1000, els = [...box.children], gap = small ? 10 : 15, put = [];
    box.classList.add('is-packed');
    els.forEach((e, i) => {
      const f = small ? 16 + (sizes[i] - 17) * .55 : mid ? (14.5 + (sizes[i] - 17) * .5) * W / 680 : sizes[i];
      e.style.setProperty('--f', f + 'px');
      e.style.setProperty('--m', mid ? '10.2em' : '12.5em');
      e.style.setProperty('--t', 3 + i % 5 * .6 + 's');
      e.style.setProperty('--w', i * .04 + 's');
    });
    if (small) {
      // Phones are too narrow to pack, so bubbles keep their order and drift side to side.
      let y = 0;
      els.forEach((e, i) => {
        const w = e.offsetWidth, h = e.offsetHeight + 18;
        put.push({ e, w, h, y, x: (W - w) * [0, 1, .25, .9, .1, .75][i % 6] });
        y += h + 4;
      });
    } else {
      els.map((e, i) => ({ e, i, w: e.offsetWidth, h: e.offsetHeight + 18 }))
        .sort((a, b) => sizes[b.i] - sizes[a.i])
        .forEach(o => {
          // Try every spot on an 8px grid and keep the free one nearest the middle.
          let best = null;
          for (let y = -1100; y < 1100; y += 8) for (let x = 0; x <= W - o.w; x += 8) {
            const dx = x + o.w / 2 - W / 2, dy = y + o.h / 2, s = dx * dx * (mid ? .8 : .3) + dy * dy;
            if (best && s >= best.s) continue;
            if (put.some(p => x < p.x + p.w + gap && p.x < x + o.w + gap && y < p.y + p.h + gap && p.y < y + o.h + gap)) continue;
            best = { s, x, y };
          }
          put.push({ ...o, ...(best || { x: 0, y: 0 }) });
        });
    }
    const top = Math.min(...put.map(p => p.y)), end = Math.max(...put.map(p => p.y + p.h));
    for (const p of put) { p.e.style.left = p.x + 'px'; p.e.style.top = p.y - top + 'px'; }
    box.style.height = end - top + 'px';
  };
  new ResizeObserver(cloud).observe($('q-field'));
  document.fonts?.ready.then(cloud);

  // Show one question's path, or the cloud when x is null.
  let cur = null;
  const show = x => {
    $('q-field').hidden = !!x;
    $('q-path').hidden = !x;
    if (!x) { cloud(); return; }
    $('q-big').className = `q-bubble q-path__big q-bubble--${x.color}`;
    $('q-big').textContent = `\u201c${x.question}\u201d`;
    $('q-why').textContent = x.why;
    $('q-how').textContent = x.how;
    $('q-fork').innerHTML = x.start.map((s, i) => {
      const o = offers[s.offer];
      return `<div class="q-opt"><div class="q-if">${esc(s.if)}</div><div class="q-card"><h3>${esc(o.name)}</h3><p class="q-card__meta">${esc(o.meta)}</p><p>${esc(s.body)}</p><a class="button ${i ? 'button--secondary' : 'button--primary'}" href="${esc(o.url)}">${esc(o.cta)}</a></div></div>`;
    }).join('');
    $('q-related').innerHTML = x.related.map(id => qs.find(q => q.id === id)).filter(Boolean).map(bubble).join('');
  };

  // Follow the hash. The picked bubble morphs into the big one where the browser can do that.
  const go = first => {
    const x = qs.find(q => '#' + q.id === location.hash) || null, prev = cur;
    if (!first && x === prev) return;
    cur = x;
    const find = (q, box) => q && $(box).querySelector(`[data-k="${q.id}"]`);
    const from = x && find(x, prev ? 'q-related' : 'q-cloud');
    const swap = () => {
      if (from) from.style.viewTransitionName = '';
      $('q-big').style.viewTransitionName = '';
      show(x);
      const to = !x && find(prev, 'q-cloud');
      if (first) return;
      if (to) { to.style.viewTransitionName = 'q'; to.focus({ preventScroll: true }); to.scrollIntoView({ block: 'center' }); }
      else { scrollTo(0, 0); if (x) $('q-big').focus({ preventScroll: true }); }
      return to;
    };
    if (first || !document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) {
      const t = swap();
      if (t) t.style.viewTransitionName = '';
      return;
    }
    if (from) { if (prev) $('q-big').style.viewTransitionName = 'none'; from.style.viewTransitionName = 'q'; }
    let to;
    const v = document.startViewTransition(() => { to = swap(); });
    v.finished.catch(() => {}).then(() => { if (to) to.style.viewTransitionName = ''; });
  };
  addEventListener('hashchange', () => go(false));
  go(true);
})();
