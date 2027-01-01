/* The free section: pick a game and get a prompt, and a video that only plays while you can see it. */
(() => {
  const $ = (id) => document.getElementById(id), { starters } = window.SHOP, groups = window.REPOS, url = (path) => 'https://github.com/' + path;
  const el = (tag, text, ...kids) => { const e = document.createElement(tag); if (text) e.textContent = text; e.append(...kids); return e; };
  const link = (path, ...kids) => { const a = el('a', '', ...kids); a.href = url(path); a.target = '_blank'; a.rel = 'noopener'; return a; };
  const all = Object.fromEntries(groups.flatMap((g) => g.repos).map((r) => [r.name, r.path]));

  /* pick a game */
  let text = '';
  const pick = (n) => {
    const s = starters[n];
    [...$('picks').children].forEach((b, k) => b.setAttribute('aria-pressed', k === n));
    text = `Build ${s.ask}.\n\nUse these free tools:\n${s.tools.map((name) => `- ${name}: ${url(all[name])}`).join('\n')}\n\nTell me your plan in five lines, and ask me before you install anything. Start with a rough version I can play, then we'll improve it together.`;
    $('prompt').textContent = text;
    $('uses').replaceChildren('Uses ', ...s.tools.flatMap((name, k) => [k ? (k === s.tools.length - 1 ? ' and ' : ', ') : '', link(all[name], name)]), '.');
    $('copyPrompt').parentNode.querySelector('.done').textContent = '';
  };
  $('picks').append(...starters.map((s, n) => { const b = el('button', s.name); b.type = 'button'; b.onclick = () => pick(n); return b; }));
  pick(0);

  const copies = (id, get) => $(id).addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(get()); } catch {
      const t = el('textarea'); t.value = get(); t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); $(id).focus();
    }
    $(id).parentNode.querySelector('.done').textContent = ok ? 'Copied. Paste it into your AI.' : 'Your browser blocked copying.';
  });
  copies('copyPrompt', () => text);

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (const v of [$('freeVid')]) { let mine = false; new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!mine || v.dataset.auto) v.play().catch(() => {}); mine = true; delete v.dataset.auto; }
    else if (!v.paused) { v.dataset.auto = 1; v.pause(); }
  }, { threshold: 0.3 }).observe(v); }
})();
