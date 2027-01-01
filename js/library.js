/* The free library: pick a subject or search, then copy one line. The data is in js/repos.js. */
(() => {
  const $ = (id) => document.getElementById(id), groups = window.REPOS, all = groups.flatMap((g) => g.repos.map((r) => ({ ...r, group: g }))), url = (r) => 'https://github.com/' + r.path;
  const el = (tag, cls, text, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; e.append(...kids); return e; };
  const copy = async (words, button) => {
    let ok = true;
    try { await navigator.clipboard.writeText(words); } catch { const t = el('textarea'); t.value = words; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); button.focus(); }
    $('libDone').textContent = ok ? (button.dataset.say || 'Copied.') : 'Your browser blocked copying.'; button.dataset.done = ok ? 'Copied' : 'Blocked'; setTimeout(() => delete button.dataset.done, 1800);
  };
  const ask = (r) => `Use ${r.name} in my project: ${url(r)}\n\nFirst read its README and check the licence. Tell me in three short sentences what it does for us. Ask me before you install anything.`;

  const row = (r) => {
    const img = el('img'); img.src = `media/repos/${r.path.split('/')[0].toLowerCase()}.webp`; img.width = img.height = 40; img.alt = ''; img.loading = 'lazy';
    const name = el('a', '', r.name); name.href = url(r); name.target = '_blank'; name.rel = 'noopener'; name.title = 'Open on GitHub';
    const facts = el('p', 'facts'), stars = el('span', '', '★ ' + r.stars); stars.setAttribute('aria-label', r.stars + ' stars on GitHub'); facts.append(stars); if (r.skills > 1) facts.append(el('span', '', r.skills + ' skills')); if (r.licence) facts.append(el('span', '', r.licence));
    const b = el('button', 'take'); b.type = 'button';
    if (r.group.skill) { const line = 'npx skills add ' + r.path; b.append(el('span', '', 'Copy install line')); b.title = line; b.setAttribute('aria-label', 'Copy the install command: ' + line); b.dataset.say = 'Copied. Paste it into your terminal.'; b.onclick = () => copy(line, b); }
    else { b.append(el('span', '', 'Copy for my AI')); b.setAttribute('aria-label', `Copy a message about ${r.name} for your AI`); b.dataset.say = 'Copied. Paste it into your AI.'; b.onclick = () => copy(ask(r), b); }
    return el('li', '', '', img, el('div', 'what', '', el('h4', '', '', name), facts, el('p', '', r.does)), b);
  };

  const list = $('libList'), find = $('libFind'); let now = groups[0];
  const draw = () => {
    const q = find.value.trim().toLowerCase(), hits = q ? all.filter((r) => q.split(/\s+/).every((w) => `${r.name} ${r.path} ${r.does} ${r.group.name}`.toLowerCase().includes(w))) : now.repos.map((r) => ({ ...r, group: now }));
    $('libName').textContent = q ? (hits.length ? `${hits.length} for “${find.value.trim()}”` : `Nothing for “${find.value.trim()}”`) : now.name; $('libNote').textContent = q ? (hits.length ? '' : 'Try a shorter word, for example “sound” or “blender”.') : now.note;
    $('libHow').hidden = !!q || !now.skill; list.replaceChildren(...hits.map(row)); [...$('libTabs').children].forEach((b) => b.setAttribute('aria-pressed', !q && b.dataset.id === now.id));
  };
  $('libTabs').append(...groups.map((g) => { const b = el('button', '', g.name, el('span', '', String(g.repos.length))); b.type = 'button'; b.dataset.id = g.id; b.onclick = () => { now = g; find.value = ''; $('libDone').textContent = ''; draw(); if (innerWidth <= 900) b.scrollIntoView({ inline: 'center', block: 'nearest' }); }; return b; }));
  document.querySelectorAll('[data-repos]').forEach((e) => (e.textContent = all.length)); find.oninput = draw; draw();

  $('copyFree').dataset.say = 'Copied. Paste it into your AI.'; $('copyFree').onclick = () => copy('I want to make a game or a film with your help. First ask me what I want to make and what computer I have. Then pick at most three things from this list, tell me why, and check their licences. Ask me before you install anything.\n\n'
    + groups.map((g) => g.name + ':\n' + g.repos.map((r) => `- ${r.name}: ${r.does}. ${url(r)}`).join('\n')).join('\n\n'), $('copyFree'));
})();
