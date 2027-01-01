/* The prompt box: paste a link to one of our videos and get its prompts in the order of the video.
   Every video is one file, prompts/<YouTube id>.json. js/videos.js lists the ones shown as pictures. */
(() => {
  const $ = (id) => document.getElementById(id), { list, same } = window.VIDEOS;
  const el = (tag, cls, text, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; e.append(...kids); return e; };
  const clock = (s) => (s >= 3600 ? Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') : Math.floor(s / 60)) + ':' + String(s % 60).padStart(2, '0');
  const say = (text) => ($('askSay').textContent = text);
  let now = null;

  /* the video id and the start time in any kind of YouTube link, or a bare id */
  const read = (text) => {
    const s = text.trim(), id = /(?:youtu\.be\/|[?&]v=|\/(?:shorts|live|embed|v)\/)([\w-]{11})(?![\w-])/.exec(s)?.[1] || /^[\w-]{11}$/.exec(s)?.[0];
    const t = /[?&#](?:t|start)=(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?/.exec(s);
    return id && { id: same[id] || id, t: t ? (+t[1] || 0) * 3600 + (+t[2] || 0) * 60 + (+t[3] || 0) : 0 };
  };
  const at = (t) => `https://youtu.be/${now.id}?t=${t}`;

  /* the whole set as one text, for the two files and the copy button */
  const text = (md) => {
    const out = [(md ? '# ' : '') + now.title, `https://youtu.be/${now.id}`, ''];
    let group = '';
    for (const p of now.prompts) {
      if (p.g && p.g !== group) { group = p.g; out.push((md ? '## ' : '') + (md ? p.g : p.g.toUpperCase()), ''); }
      out.push(`${md ? '### ' : ''}${clock(p.t)} ${p.n}`, '', p.x, '', '');
    }
    return out.join('\n').trimEnd() + '\n';
  };
  const save = (ext) => {
    const name = now.title.toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/[-.]+$/, '') + '-prompts.' + ext;
    const a = el('a'); a.href = URL.createObjectURL(new Blob([text(ext === 'md')], { type: (ext === 'md' ? 'text/markdown' : 'text/plain') + ';charset=utf-8' })); a.download = name;
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); $('fDone').textContent = 'Saved as ' + name;
  };
  const copy = async (words, back, spot) => {
    let ok = true;
    try { await navigator.clipboard.writeText(words); } catch {
      const t = el('textarea'); t.value = words; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); back.focus();
    }
    spot.textContent = ok ? 'Copied' : 'Your browser blocked copying';
  };

  /* the sheet over the page: 'all' shows the videos, 'one' shows the prompts of the chosen video */
  const sheet = (view) => {
    $('vids').hidden = view === 'one'; $('found').hidden = view !== 'one';
    if (!$('sheet').open) $('sheet').showModal();
    $('sheet').scrollTop = 0; document.documentElement.style.overflow = 'hidden';
  };

  const show = (t) => {
    sheet('one');
    const { title, seconds, prompts, id } = now, rows = [];
    $('fThumb').src = `media/videos/${id}.jpg`; $('fThumb').hidden = false; $('fThumb').onerror = () => ($('fThumb').hidden = true);
    $('fTitle').textContent = title; $('fCount').textContent = `${prompts.length} prompts, in the order of the video`; $('fDone').textContent = '';
    const line = $('fLine'), box = $('fList'); line.replaceChildren(); box.replaceChildren();
    let group = '';
    prompts.forEach((p, n) => {
      if (p.g && p.g !== group) box.append(el('h3', '', (group = p.g)));
      const time = el('a', 'when', clock(p.t)); time.href = at(p.t); time.target = '_blank'; time.rel = 'noopener'; time.title = 'Watch this part'; time.setAttribute('aria-label', `Watch at ${clock(p.t)} on YouTube`);
      const open = el('button', 'name', p.n), body = el('div', 'body'), one = el('button', 'btn slim line', 'Copy this prompt'), done = el('span', 'done'), tick = el('i');
      open.type = one.type = 'button'; body.id = 'p' + n; open.setAttribute('aria-controls', body.id); done.setAttribute('role', 'status');
      body.append(el('p', 'words', p.x), el('p', 'foundget', '', one, done));
      const row = el('div', 'row', '', time, open, body); tick.style.left = (p.t / seconds) * 100 + '%';
      const set = (on) => { body.hidden = !on; open.setAttribute('aria-expanded', on); tick.toggleAttribute('data-on', on); };
      open.onclick = () => set(body.hidden); one.onclick = () => copy(p.x, one, done); tick.onclick = () => { set(true); row.scrollIntoView({ block: 'center' }); };
      set(false); rows.push({ t: p.t, row, set }); box.append(row); line.append(tick);
    });
    const first = rows.findLast((r) => r.t <= t + 2) || rows[0]; first.set(true);
    $('fTitle').focus({ preventScroll: true }); if (t) first.row.scrollIntoView({ block: 'center', behavior: 'instant' });
  };

  const get = async (link, quiet) => {
    const v = read(link);
    if (!v) return say(link.trim() ? "That isn't a YouTube video link. It should look like https://youtu.be/GOgdkmYQ2dE" : 'Paste a link first, or see all videos.');
    if (!quiet) say('Looking for it...');
    try {
      const r = await fetch(`prompts/${v.id}.json`);
      if (r.status === 404) return say("We don't have prompts for this video yet. See all videos that have them.");
      if (!r.ok) throw r.status;
      now = await r.json();
    } catch { return say('The prompts could not be loaded. Check your connection and try again.'); }
    say(''); show(v.t); history.replaceState(null, '', `?v=${now.id}`);
  };

  $('vids').append(...list.map(({ id, title, count }) => {
    const img = el('img'); img.src = `media/videos/${id}.jpg`; img.width = 480; img.height = 270; img.alt = ''; img.loading = 'lazy';
    const b = el('button', '', '', img, el('b', '', title), el('span', '', `${count} prompts`)); b.type = 'button';
    b.onclick = () => get(id, true); return el('li', '', '', b);
  }));
  $('ask').addEventListener('submit', (e) => { e.preventDefault(); get($('link').value); });
  $('link').addEventListener('paste', () => setTimeout(() => read($('link').value) && get($('link').value)));
  $('fMd').onclick = () => save('md'); $('fTxt').onclick = () => save('txt'); $('fAll').onclick = () => copy(text(true), $('fAll'), $('fDone'));
  $('askAll').onclick = () => { say(''); sheet('all'); }; $('fBack').onclick = () => sheet('all');
  $('navFree').onclick = (e) => { e.preventDefault(); $('prompts').scrollIntoView({ block: 'center' }); $('link').focus({ preventScroll: true }); };
  $('fShut').onclick = () => $('sheet').close(); $('sheet').onclick = (e) => e.target === $('sheet') && $('sheet').close();
  $('sheet').addEventListener('close', () => { if ($('sheet').open) return; document.documentElement.style.overflow = ''; history.replaceState(null, '', location.pathname); });
  $('link').onfocus = () => $('link').select();
  const start = new URLSearchParams(location.search); if (start.get('v')) { $('link').value = `https://youtu.be/${start.get('v')}`; get(`https://youtu.be/${start.get('v')}?t=${start.get('t') || 0}`, true); }
})();
