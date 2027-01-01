/* The game kits: one big screen, a tab for every kit. The kits are listed in js/config.js. */
(() => {
  const $ = (id) => document.getElementById(id), kits = window.SHOP.kits, still = matchMedia('(prefers-reduced-motion: reduce)').matches, v = $('kitVid');
  const el = (tag, cls, text, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; e.append(...kids); return e; };
  let now = -1, seen = false;
  const show = (n, go) => {
    if (n === now) return; now = n; const k = kits[n];
    [...$('kitTabs').children].forEach((b, i) => { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; });
    v.pause(); v.poster = `media/kits/${k.id}.jpg`; v.src = `media/kits/${k.id}.mp4`; v.setAttribute('aria-label', k.alt); if ((go || seen) && !still) v.play().catch(() => {});
    $('kitName').textContent = k.name; $('kitLine').textContent = k.line; $('kitPlay').hidden = !k.play; if (k.play) { $('kitGo').href = k.play; $('kitGo').setAttribute('aria-label', `Play ${k.name.replace(' kit', '')} now, opens in a new tab`); } $('kitShow').style.setProperty('--kit', k.colour); $('kitShow').setAttribute('aria-labelledby', 'tab-' + k.id);
    $('kitHas').replaceChildren(...k.has.map(([what, more]) => el('li', '', '', el('b', '', what), el('span', '', more))));
    $('kitPages').replaceChildren(...k.pages.map(([file, alt]) => { const i = el('img'); i.src = `media/kits/${file}`; i.alt = alt; i.width = 540; i.height = 710; i.loading = 'lazy'; return i; }));
  };
  $('kitTabs').append(...kits.map((k, n) => {
    const i = el('img'); i.src = `media/kits/${k.id}-thumb.jpg`; i.alt = ''; i.width = 320; i.height = 180; i.loading = 'lazy'; const b = el('button', '', '', i, el('b', '', k.tab)); b.type = 'button'; b.id = 'tab-' + k.id; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'kitShow'); b.style.setProperty('--kit', k.colour); b.onclick = () => show(n, true); return b;
  }));
  $('kitTabs').onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (now + d + kits.length) % kits.length; show(n, true); $('kitTabs').children[n].focus(); };
  show(0);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (still) return; if (seen) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 }).observe(v);
})();

/* The bundle: guides, skills and things to open, from the same file. */
(() => {
  const $ = (id) => document.getElementById(id), { guides, skills, tiles } = window.SHOP, el = (tag, text, ...kids) => { const e = document.createElement(tag); if (text) e.textContent = text; e.append(...kids); return e; };
  const pic = (file, w, h) => { const i = el('img'); i.src = 'media/kits/' + file; i.alt = ''; i.width = w; i.height = h; i.loading = 'lazy'; return i; };
  $('shelf').append(...guides.map(([file, name, what, pages]) => el('li', '', pic(file, 540, 710), el('b', name), what, el('i', pages + ' pages'))));
  $('skills').append(...skills.map(([name, what]) => el('div', '', el('dt', name), el('dd', what))));
  $('tiles').append(...tiles.map(([file, name, what]) => el('li', '', pic(file, 640, 400), el('b', name), what)));
})();
