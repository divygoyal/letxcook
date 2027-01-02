/* The console: shop links, the shell drawing, clips on the big screen, Penalty Shot on the small one. */
{
  const $ = (id) => document.getElementById(id), SHOP = window.SHOP, still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- shop links ---------- */
  const sale = SHOP.sale || {}, ends = sale.ends ? new Date(sale.ends + 'T00:00:00+05:30') : null, on = !!sale.code && !(ends && Date.now() >= ends), price = on ? sale.price : SHOP.price;
  $('sale').hidden = $('then').hidden = $('ladder').hidden = $('left').hidden = !on;
  if (on) {
    const last = ends ? new Date(ends - 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' }) : '', { total, booked } = sale.slots, free = total - booked;
    $('saleName').textContent = `${free} of ${total} slots left at ${sale.price},`; $('saleText').textContent = `then ${sale.next}. ${sale.off} off${last ? ` until ${last}` : ''} with code`; $('saleCode').textContent = sale.code;
    /* one segment for each slot: booked ones are filled, the next free one blinks */
    const row = (cls, a, b) => { const p = document.createElement('p'); p.className = cls; p.append(Object.assign(document.createElement('b'), { textContent: a }), Object.assign(document.createElement('span'), { textContent: b })); return p; };
    const meter = document.createElement('div'); meter.className = 'meter'; meter.setAttribute('role', 'img'); meter.setAttribute('aria-label', `${booked} of ${total} slots booked`);
    for (let n = 0; n < total; n++) { const i = document.createElement('i'); i.className = n < booked ? 'taken' : n === booked ? 'nextup' : ''; i.style.setProperty('--n', n); meter.append(i); }
    $('left').append(row('slottop', `Only ${free} slots left`, ''), meter, row('slotnote', `${booked} of ${total} booked`, `Next price ${sale.next}`));
    $('then').textContent = `Code ${sale.code} is added for you at checkout${last ? ` until ${last}, midnight India time` : ''}.`;
    const step = (cls, ...cells) => { const li = document.createElement('li'); li.className = cls; cells.forEach((t) => li.append(Object.assign(document.createElement('span'), { textContent: t }))); $('ladder').append(li); return li; };
    step('gone', sale.before.price, `${sale.before.sold} slots, sold out`);
    const bar = document.createElement('i'); bar.style.setProperty('--full', booked / total); step('now', sale.price, `${booked} of ${total} booked, ${free} left`).append(bar);
    step('next', sale.next, 'Next price');
    $('saleCode').onclick = async () => { try { await navigator.clipboard.writeText(sale.code); $('saleDone').textContent = 'Copied'; } catch { $('saleDone').textContent = 'Select it and copy'; } setTimeout(() => ($('saleDone').textContent = ''), 2000); };
  }
  document.querySelectorAll('[data-full]').forEach((e) => { e.hidden = !on; e.textContent = SHOP.price; });
  document.querySelectorAll('[data-price]').forEach((e) => (e.textContent = price));
  document.querySelectorAll('[data-buy]').forEach((a) => {
    /* Gumroad takes a code from the end of the product link: /l/name/CODE */
    if (SHOP.gumroad) { const u = new URL(SHOP.gumroad); if (on) u.pathname = u.pathname.replace(/\/$/, '') + '/' + sale.code; u.searchParams.set('wanted', 'true'); a.href = u.href; }
    else a.onclick = (e) => { e.preventDefault(); $('soon').showModal(); };
  });

  /* ---------- the AI apps it works with ---------- */
  const app = ({ name, logo }) => { const s = document.createElement('span'); s.className = 'ai'; if (SHOP.logos) s.append(Object.assign(new Image(20, 20), { src: `media/logos/${logo}.svg`, alt: '' })); s.append(name); return s; };
  $('works').append(...SHOP.apps.map(app));
  for (const folder of new Set(SHOP.apps.map((a) => a.folder))) {
    const mine = SHOP.apps.filter((a) => a.folder === folder), box = document.createElement('div'), row = document.createElement('p'), code = document.createElement('code'), say = document.createElement('p');
    row.append(...mine.map(app)); code.textContent = folder; say.textContent = 'For ' + mine.map((a) => a.exact).join(', ').replace(/, ([^,]*)$/, ' and $1') + '.'; box.append(row, code, say); $('where').append(box);
  }

  /* ---------- the circuit board that shows through the shell ---------- */
  let seed = 11; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let s = '';
  const trace = (x, y, dx) => { let d = `M${x} ${y}`; for (let k = 0; k < 4; k++) { const l = 14 + r() * 34, t = 8 + r() * 16, v = r() < 0.5 ? -1 : 1; d += `h${dx * l}l${dx * t} ${v * t}`; } return `<path d="${d}"/><circle cx="${x}" cy="${y}" r="3.6"/>`; };
  for (let k = 0; k < 26; k++) s += trace(20 + r() * 150, 500 + r() * 280, r() < 0.5 ? -1 : 1) + trace(630 + r() * 150, 500 + r() * 280, r() < 0.5 ? -1 : 1);
  for (let k = 0; k < 14; k++) s += trace(200 + k * 30, 764 + r() * 12, 1);
  s = `<g fill="none" stroke="#8FB8FF" stroke-opacity=".6" stroke-width="2.200">${s}`;
  for (const [x, y] of [[158, 684], [640, 744], [30, 540]]) for (let q = 6; q < 26; q += 5) s += `<circle cx="${x}" cy="${y}" r="${q}" stroke="#C6DCFF"/>`;
  s += '</g>';
  for (const [x, y, w, h] of [[140, 728, 40, 28], [628, 590, 22, 54], [744, 694, 26, 38]]) {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#0B2272" opacity=".85"/>`;
    for (let q = 4; q < w - 3; q += 7) s += `<path d="M${x + q} ${y - 5}v5M${x + q} ${y + h}v5" stroke="#D5E4FF" stroke-width="2.600"/>`;
  }
  $('pcb').innerHTML = s;
  $('screws').innerHTML = [[38, 508], [762, 508], [44, 690], [757, 664]].map(([x, y], k) => `<g transform="translate(${x} ${y}) rotate(${k * 37})"><circle r="10" fill="#0A236F"/><circle r="8.500" fill="url(#screw)"/><path d="M-5 0H5M0-5V5" stroke="#38435F" stroke-width="2.400" stroke-linecap="round"/></g>`).join('');
  let holes = ''; for (let y = -2; y <= 2; y++) for (let x = -4; x <= 4; x++) if (x * x / 16 + y * y / 5 <= 1.05) holes += `<circle cx="${104 + x * 9}" cy="${742 + y * 8}" r="2.700"/>`;
  $('holes').innerHTML = holes;
  const HUES = ['#FF5A4E', '#E9D9BF', '#8FB8FF', '#F2D3B0', '#5B7FE0', '#fff'];

  /* ---------- sound, made in code ---------- */
  let ac, mute = false;
  const beep = (f, to, d, type = 'triangle', v = 0.16, at = 0) => {
    if (mute) return; ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type;
    o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
  };

  /* ---------- big screen: the clips play one after another ---------- */
  const CLIPS = SHOP.clips, big = $('big'), hold = $('hold'); let clip = 0, paused = still, inView = true;
  const films = CLIPS.map((c, n) => {
    const v = document.createElement('video'); Object.assign(v, { src: `media/games/${c.file}.mp4`, poster: `media/games/${c.file}.jpg`, preload: 'none', muted: true, playsInline: true });
    v.setAttribute('aria-label', `${c.name}, a game clip by @${c.by}`); v.onended = () => show(clip + 1); big.append(v);
    const li = document.createElement('li'), b = document.createElement('button'), i = document.createElement('img'), bar = document.createElement('i');
    b.type = 'button'; i.src = `media/games/${c.file}-thumb.jpg`; i.alt = ''; b.append(i, bar, c.name); b.onclick = () => { show(n); lookUp(); }; li.append(b); $('clips').append(li);
    v.ontimeupdate = () => n === clip && bar.style.setProperty('--p', v.currentTime / (v.duration || 8));
    return v;
  });
  const roll = () => { films.forEach((v, n) => (n === clip && !paused && inView ? v.play().catch(() => {}) : v.pause())); hold.toggleAttribute('data-off', paused); hold.setAttribute('aria-label', paused ? 'Play the clip' : 'Pause the clip'); };
  const show = (n) => {
    clip = (n + CLIPS.length) % CLIPS.length; const c = CLIPS[clip];
    films.forEach((v, k) => { v.classList.toggle('on', k === clip); $('clips').children[k].firstChild.setAttribute('aria-current', k === clip); $('clips').children[k].querySelector('i').style.setProperty('--p', 0); });
    $('capName').textContent = c.name; $('capBy').textContent = 'Clip by @' + c.by; $('capBy').href = `https://x.com/${c.by}/status/${c.post}`;
    films[clip].currentTime = 0; films[(clip + 1) % CLIPS.length].preload = 'auto'; roll();
  };
  /* On a phone the list is below the console, so bring the big screen back into view. */
  const lookUp = () => { const q = big.getBoundingClientRect(); if (q.top < 0 || q.bottom > innerHeight) $('console').scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); };
  hold.onclick = () => { paused = !paused; roll(); };
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; roll(); }).observe(big);
  show(0);

  /* The clip lights the room: a tiny copy of the picture, blurred by the stylesheet. Each pass is faint, so clips melt into each other. */
  const room = $('room').getContext('2d');
  const light = (from, amount) => { room.globalAlpha = amount; room.drawImage(from, 0, 0, 64, 36); };
  const first = new Image(); first.onload = () => light(first, 1); first.src = `media/games/${CLIPS[0].file}-thumb.jpg`;
  setInterval(() => { const v = films[clip]; if (inView && !document.hidden && v.readyState > 1) light(v, 0.14); }, 70);

  $('facts').replaceChildren(...SHOP.facts.filter(([, v]) => v).map(([k, v]) => { const d = document.createElement('div'), t = document.createElement('dt'), x = document.createElement('dd'); t.textContent = k; x.append(...[v].flat().map((line) => Object.assign(document.createElement('span'), { textContent: line }))); d.append(t, x); return d; }));
  [...new Set(CLIPS.map((c) => c.by))].forEach((by, k, all) => { const a = document.createElement('a'); a.href = 'https://x.com/' + by; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '@' + by; $('credits').append(k ? (k === all.length - 1 ? ' and ' : ', ') : '', a); });

  /* ---------- small screen: Penalty Shot ---------- */
  const cv = $('mini'), c = cv.getContext('2d'), W = 404, H = 232, ICE = 74, GOAL = { l: 137, r: 267, t: 52, b: 112 };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = (a, b) => a + Math.random() * (b - a);
  const touch = matchMedia('(pointer: coarse)').matches, HELLO = touch ? 'Tap Start to play, then tap where you want to shoot.' : 'Press Start to play. Arrows aim, A or Space shoots, B is sound.', HOW = touch ? 'Tap the net to shoot. Aim for the corners.' : 'Arrows aim, A or Space shoots. Aim for the corners.';
  $('hint').textContent = HELLO;
  let mode = 'demo', aim, puck, keeper, goals, left, say, sayT, lamp, swing, bits, think, clock = 0, best = 0;
  try { best = +localStorage.getItem('penalty-shot/best') || 0; } catch { /* saving is blocked */ }
  const reset = () => { aim = { x: 202, y: 74, tx: 202, ty: 74 }; puck = null; keeper = { x: 202, v: 0 }; goals = 0; left = 10; say = ''; sayT = 0; lamp = 0; swing = 0; bits = []; think = 0.7; };
  reset();
  const held = {};
  const start = () => { reset(); mode = 'play'; beep(440, 440, 0.1); beep(660, 660, 0.14, 'triangle', 0.16, 0.1); $('hint').textContent = HOW; };
  const loud = () => mode === 'play';
  const shoot = () => {
    if (mode !== 'play' && mode !== 'demo') return start();
    if (puck || (mode === 'play' && left < 1)) return;
    puck = { t: 0, x0: 224 + (aim.x - 202) * 0.3, y0: 206, x: aim.x + rnd(-3, 3), y: aim.y + rnd(-2, 2), done: 0 }; swing = 1; if (mode === 'play') left--; if (loud()) beep(190, 60, 0.12, 'square', 0.2);
  };
  const press = (k) => {
    if (k === 'a') return mode === 'play' ? shoot() : start();
    if (k === 'start') return mode === 'play' ? ((mode = 'demo'), reset(), ($('hint').textContent = HELLO)) : start();
    if (k === 'b') { mute = !mute; $('kB').toggleAttribute('data-mute', mute); beep(520, 780, 0.1); return; }
    if (mode !== 'play' && (k === 'left' || k === 'right')) { beep(300, 420, 0.06, 'square', 0.06); show(clip + (k === 'left' ? -1 : 1)); return; }
    held[k] = true;
  };
  const land = () => {
    const wide = puck.x < GOAL.l + 4 || puck.x > GOAL.r - 4 || puck.y < GOAL.t + 3, stop = Math.abs(puck.x - keeper.x) < 23 && puck.y > 60;
    if (wide) { say = 'Wide'; puck.off = true; if (loud()) beep(1500, 1300, 0.3, 'sine', 0.14); }
    else if (stop) { say = 'Saved'; puck.back = true; if (loud()) beep(150, 80, 0.14, 'square', 0.16); }
    else { say = 'Goal!'; goals++; lamp = 1.2; for (let k = 0; k < 44; k++) bits.push({ x: puck.x, y: puck.y, vx: rnd(-130, 130), vy: rnd(-150, 10), l: 1, c: HUES[k % 6], a: rnd(0, 6) }); if (loud()) [523, 659, 784, 1046].forEach((f, k) => beep(f, f, 0.16, 'square', 0.07, k * 0.08)); }
    sayT = 0.95; puck.done = 0.0001;
  };
  const step = (dt) => {
    clock += dt; lamp = Math.max(0, lamp - dt); sayT = Math.max(0, sayT - dt); swing = Math.max(0, swing - dt * 2.6);
    if (mode === 'demo') {
      think -= dt; aim.x += (aim.tx - aim.x) * dt * 5; aim.y += (aim.ty - aim.y) * dt * 5;
      if (think < 0 && !puck) { if (aim.set) { shoot(); aim.set = 0; think = 1.5; } else { aim.tx = rnd(0, 1) < 0.5 ? rnd(146, 176) : rnd(228, 258); aim.ty = rnd(62, 100); aim.set = 1; think = 0.8; } }
    } else if (mode === 'play') {
      aim.x = clamp(aim.x + ((held.right ? 1 : 0) - (held.left ? 1 : 0)) * 170 * dt, 126, 278); aim.y = clamp(aim.y + ((held.down ? 1 : 0) - (held.up ? 1 : 0)) * 120 * dt, 46, 106);
    }
    const quick = 62 + goals * 9, to = puck && !puck.done ? clamp(puck.x, 160, 244) : 202 + Math.sin(clock * (1.5 + goals * 0.08)) * 38, was = keeper.x;
    keeper.x += clamp(to - keeper.x, -quick * dt * (puck ? 1.25 : 1), quick * dt * (puck ? 1.25 : 1)); keeper.v += ((keeper.x - was) / dt / 90 - keeper.v) * Math.min(1, dt * 9);
    if (puck) { if (!puck.done) { puck.t += dt / 0.4; if (puck.t >= 1) land(); } else { puck.done += dt; if (puck.done > 0.95) { puck = null; if (mode === 'play' && left < 1) { mode = 'over'; if (goals > best) { best = goals; try { localStorage.setItem('penalty-shot/best', best); } catch { /* saving is blocked */ } } $('hint').textContent = `You scored ${goals} of 10. Press Start to go again.`; } } } }
    bits = bits.filter((b) => (b.l -= dt * 0.9) > 0); for (const b of bits) { b.vy += 260 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += dt * 6; }
  };

  const box = (x, y, w, h, q, f) => { c.beginPath(); c.roundRect(x, y, w, h, q); c.fillStyle = f; c.fill(); };
  const oval = (x, y, a, b, f, t = 0) => { c.beginPath(); c.ellipse(x, y, a, b, t, 0, 7); c.fillStyle = f; c.fill(); };
  const line = (p, f, w) => { c.beginPath(); p.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = f; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
  const type = (t, x, y, size, f, al = 'center') => { c.font = `800 ${size}px Hanken Grotesk, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = f; c.fillText(t, x, y); };
  /* the rink never moves, so it is painted once */
  const rink = document.createElement('canvas');
  const paintRink = (k) => {
    rink.width = W * k; rink.height = H * k; const g = rink.getContext('2d'); g.scale(k, k); seed = 5;
    g.fillStyle = '#0E2268'; g.fillRect(0, 0, W, 60);
    for (let y = 0; y < 5; y++) for (let x = 0; x < 42; x++) { const px = x * 10 + (y % 2) * 5 + r() * 2, py = 6 + y * 10; g.fillStyle = HUES[Math.floor(r() * 6)]; g.globalAlpha = 0.5 + y * 0.1; g.beginPath(); g.roundRect(px - 5, py + 3, 10, 11, 4); g.fill(); g.fillStyle = ['#F2D3B0', '#C68B5E', '#8A5636'][Math.floor(r() * 3)]; g.beginPath(); g.arc(px, py, 3.6, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.fillStyle = 'rgba(200,225,255,.24)'; g.fillRect(0, 34, W, 22); g.fillStyle = '#fff'; g.fillRect(0, 54, W, 18); g.fillStyle = '#F6E3C8'; g.fillRect(0, 69, W, 5); g.fillStyle = '#2F6BFF'; g.fillRect(0, 52, W, 3);
    const ice = g.createLinearGradient(0, ICE, 0, H); ice.addColorStop(0, '#CFE4FA'); ice.addColorStop(0.45, '#F1F8FF'); ice.addColorStop(1, '#DDEBFB'); g.fillStyle = ice; g.fillRect(0, ICE, W, H);
    g.fillStyle = '#E5372B'; g.fillRect(0, 110, W, 3.5);
    g.fillStyle = 'rgba(77,146,255,.42)'; g.beginPath(); g.ellipse(202, 112, 88, 26, 0, 0, Math.PI); g.fill(); g.strokeStyle = '#E5372B'; g.lineWidth = 2; g.stroke();
    g.strokeStyle = 'rgba(229,55,43,.65)'; g.lineWidth = 3; for (const x of [44, 360]) { g.beginPath(); g.ellipse(x, 176, 62, 25, 0, 0, 7); g.stroke(); g.fillStyle = '#E5372B'; g.beginPath(); g.ellipse(x, 176, 7, 3, 0, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(120,165,215,.35)'; g.lineWidth = 1; for (let k2 = 0; k2 < 34; k2++) { const x = r() * W, y = 118 + r() * 110; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y + r() * 12 - 6, x + 30 + r() * 40, y + r() * 14 - 7); g.stroke(); }
  };
  const drawGoal = () => {
    const { l, r: q, t, b } = GOAL, hit = puck?.done && !puck.off && !puck.back ? Math.max(0, 1 - puck.done * 2.5) : 0;
    c.fillStyle = 'rgba(214,230,248,.85)'; c.fillRect(l, t, q - l, b - t); c.strokeStyle = '#8FA9CC'; c.lineWidth = 0.8; c.beginPath();
    const bend = (x, y) => { const d = hit ? Math.exp(-((x - puck.x) ** 2 + (y - puck.y) ** 2) / 260) * 7 * hit : 0; return [x, y - d]; };
    for (let x = l; x <= q; x += 8) for (let y = t; y <= b; y += 6) { const p = bend(x, y); y === t ? c.moveTo(...p) : c.lineTo(...p); }
    for (let y = t; y <= b; y += 7) for (let x = l; x <= q; x += 6) { const p = bend(x, y); x === l ? c.moveTo(...p) : c.lineTo(...p); }
    c.stroke(); line([[l, b], [l, t], [q, t], [q, b]], '#A81F15', 7); line([[l, b], [l, t], [q, t], [q, b]], '#FF4B3E', 4.500);
    oval(202, 38, 7, 7, lamp > 0 && Math.sin(clock * 30) > -0.2 ? '#FF3B2E' : '#7A1B18'); if (lamp > 0) { c.globalAlpha = 0.3; oval(202, 38, 22, 22, '#FF5A4E'); c.globalAlpha = 1; }
  };
  const drawKeeper = () => {
    c.save(); c.translate(keeper.x, 116); oval(0, 1, 27, 4.5, 'rgba(20,50,110,.28)'); c.rotate(clamp(keeper.v, -1, 1) * 0.16);
    box(-21, -25, 17, 25, 5, '#fff'); box(4, -25, 17, 25, 5, '#fff'); for (const x of [-21, 4]) { box(x, -19, 17, 4, 1, '#17B890'); box(x, -9, 17, 4, 1, '#17B890'); }
    box(-17, -46, 34, 25, 9, '#0E7C62'); box(-17, -31, 34, 5, 0, '#fff'); box(-28, -42, 14, 14, 6, '#0E7C62'); box(14, -42, 14, 14, 6, '#0E7C62');
    box(-34, -38, 13, 15, 5, '#8A5636'); box(21, -40, 14, 20, 3, '#fff'); box(23, -37, 10, 3, 1, '#17B890'); line([[27, -28], [12, -3], [-7, -1]], '#C99B5A', 3.500);
    oval(0, -53, 9.5, 10, '#fff'); box(-6, -56, 12, 9, 3, '#24304F'); line([[-6, -52], [6, -52]], '#E9EEF8', 1.4); line([[0, -56], [0, -47]], '#E9EEF8', 1.4); c.restore();
  };
  const drawSkater = () => {
    const x = 190 + (aim.x - 202) * 0.3, k = swing > 0.72 ? (1 - swing) / 0.28 : swing > 0 ? swing / 0.72 : 0, bob = Math.sin(clock * 3) * 1.2;
    oval(x, 226, 36, 6, 'rgba(20,50,110,.26)'); c.save(); c.translate(x, 226 + bob); c.rotate((aim.x - 202) * 0.0012 + k * 0.05);
    const a = 0.25 - k * 1.7, hx = 25, hy = -52, tx = hx + Math.sin(a) * 4 + Math.cos(a) * 16, ty = hy + 38 + Math.sin(-a) * 12 - k * 60;
    line([[-10, -32], [-15, -14], [-14, -3]], '#17213F', 12); line([[10, -32], [14, -14], [15, -3]], '#17213F', 12); line([[-15, -13], [-14.5, -9]], '#FF5A4E', 12); line([[14, -13], [14.5, -9]], '#FF5A4E', 12);
    line([[-20, 0], [-8, 0]], '#8FA2CC', 2.500); line([[9, 0], [21, 0]], '#8FA2CC', 2.500);
    line([[-14, -66], [2, -72], [hx, hy], [tx, ty]], '#0000', 1); line([[4, -80], [hx, hy], [tx, ty]], '#D9A85C', 3.600); line([[tx, ty], [tx + 13 - k * 5, ty + 2 - k * 8]], '#17213F', 5);
    box(-20, -78, 40, 50, 13, '#E5372B'); box(-20, -42, 40, 6, 0, '#fff'); box(-20, -34, 40, 7, 4, '#17213F'); type('7', 0, -59, 25, '#fff');
    line([[17, -70], [27, -62], [hx, hy]], '#E5372B', 11); line([[-17, -70], [-24, -57], [-13, -47]], '#E5372B', 11); oval(hx, hy, 6, 6, '#17213F'); oval(-12, -47, 6, 6, '#17213F');
    oval(0, -87, 12.500, 12.500, '#E5372B'); box(-12.500, -86, 25, 5, 2, '#B5241A'); oval(-4, -92, 4, 2.400, 'rgba(255,255,255,.5)', -0.4); c.restore();
  };
  const drawPuck = () => {
    if (!puck) { if (swing <= 0) { const x = 224 + (aim.x - 202) * 0.3; oval(x + 3, 211, 6.5, 3, '#10131F'); } return; }
    const t = Math.min(1, puck.t), z = 1 - t * 0.5; let x = puck.x0 + (puck.x - puck.x0) * t, y = puck.y0 + (puck.y - puck.y0) * t - Math.sin(t * 3.14) * 10;
    if (puck.done) { if (puck.back) { x += (puck.x < 202 ? -1 : 1) * puck.done * 90; y += puck.done * 60; } else if (puck.off) { x += (puck.x < 202 ? -1 : 1) * puck.done * 150; } else y = Math.min(108, y + puck.done * 90); }
    else for (let k = 1; k < 6; k++) { const q = Math.max(0, t - k * 0.05); c.globalAlpha = 0.16; oval(puck.x0 + (puck.x - puck.x0) * q, puck.y0 + (puck.y - puck.y0) * q - Math.sin(q * 3.14) * 10, 6 * z, 4 * z, '#2F6BFF'); c.globalAlpha = 1; }
    oval(x, y + 1.500, 7 * z, 4 * z, '#000'); oval(x, y, 7 * z, 4 * z, '#2A3045');
  };
  const draw = () => {
    const k = cv.width / W; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(rink, 0, 0); c.setTransform(k, 0, 0, k, 0, 0);
    drawGoal(); if (puck?.done && !puck.back) drawPuck(); drawKeeper();
    if (!puck && mode !== 'over') { const p = 9 + Math.sin(clock * 6); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.arc(aim.x, aim.y, p, 0, 7); c.stroke(); c.strokeStyle = '#2F6BFF'; c.lineWidth = 2.600; c.stroke(); oval(aim.x, aim.y, 2.400, 2.400, '#2F6BFF'); }
    drawSkater(); if (!puck?.done || puck.back) drawPuck();
    for (const b of bits) { c.save(); c.globalAlpha = Math.min(1, b.l * 2); c.translate(b.x, b.y); c.rotate(b.a); c.fillStyle = b.c; c.fillRect(-3, -2, 6, 4); c.restore(); }
    if (mode === 'play') { box(10, 9, 72, 26, 13, '#0D1B52'); type(`${goals} goal${goals === 1 ? '' : 's'}`, 46, 22.500, 15, '#fff'); box(W - 128, 9, 118, 26, 13, '#0D1B52'); for (let n = 0; n < 10; n++) oval(W - 114 + n * 10, 22, 3.800, 3.800, n < left ? '#F6E3C8' : 'rgba(255,255,255,.22)'); }
    if (mode === 'demo') { box(10, 9, 98, 26, 13, '#0D1B52'); type('Penalty Shot', 59, 22.500, 15, '#fff'); if (still || clock % 1.2 < 0.8) { box(W - 104, 9, 94, 26, 13, '#F6E3C8'); type('Press Start', W - 57, 22.500, 15, '#0D1B52'); } }
    if (sayT > 0) { c.save(); const z = 1 + Math.max(0, sayT - 0.75) * 2; c.translate(202, 142); c.scale(z, z); c.font = '900 38px Hanken Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = '#0D1B52'; c.strokeText(say, 0, 0); c.fillStyle = say === 'Goal!' ? '#F6E3C8' : '#fff'; c.fillText(say, 0, 0); c.restore(); }
    if (mode === 'over') { c.fillStyle = 'rgba(13,27,82,.86)'; c.fillRect(0, 0, W, H); type(`${goals} of 10`, 202, 88, 58, '#F6E3C8'); type(goals && goals === best ? 'Your best so far' : `Your best is ${best}`, 202, 134, 19, '#fff'); type('Press Start', 202, 168, 19, '#8FB8FF'); }
  };

  const keys = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', ' ': 'a', a: 'a', A: 'a', Enter: 'start', b: 'b', B: 'b' };
  let seen = true;
  const mark = (k, on) => { if (k === 'a' || k === 'b') $(k === 'a' ? 'kA' : 'kB').toggleAttribute('data-on', on); else if (k !== 'start') on ? ($('pad').dataset.on = k) : delete $('pad').dataset.on; };
  addEventListener('keydown', (e) => {
    const k = keys[e.key]; if (!k || !seen || e.ctrlKey || e.metaKey || e.altKey || $('soon').open || e.target.matches('input,summary')) return;
    if ((e.key === ' ' || e.key === 'Enter') && e.target.closest('button,a')) return; /* let the focused control do its own job */
    if (mode !== 'play' && (e.key === ' ' || k === 'up' || k === 'down')) return; /* the page still scrolls when nobody plays */
    e.preventDefault(); if (!e.repeat) { press(k); mark(k, true); }
  });
  addEventListener('keyup', (e) => { const k = keys[e.key]; if (k) { held[k] = false; mark(k, false); } });
  addEventListener('blur', () => { for (const k in held) held[k] = false; });
  $('pad').querySelectorAll('button').forEach((b) => {
    const k = b.dataset.k, up = () => { held[k] = false; mark(k, false); };
    b.onpointerdown = (e) => { b.setPointerCapture(e.pointerId); press(k); mark(k, true); }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = up;
    b.onclick = (e) => { if (e.detail === 0) { press(k); setTimeout(up, 120); } };
  });
  $('kA').onclick = () => press('a'); $('kB').onclick = () => press('b'); $('kSta').onclick = () => press('start');
  $('kSel').onclick = () => { beep(300, 420, 0.06, 'square', 0.06); show(clip + 1); };
  cv.onpointerdown = (e) => { if (mode !== 'play') return start(); if (puck) return; const q = cv.getBoundingClientRect(); aim.x = clamp((e.clientX - q.left) / q.width * W, 126, 278); aim.y = clamp((e.clientY - q.top) / q.height * H, 46, 106); shoot(); };

  const size = () => { const k = Math.min(3, Math.max(1.5, cv.clientWidth / W * devicePixelRatio)); cv.width = W * k; cv.height = H * k; paintRink(k); draw(); };
  new ResizeObserver(size).observe(cv); document.fonts.ready.then(() => draw());
  let last = 0; const loop = (t) => { const dt = Math.min(0.033, (t - last) / 1000 || 0.016); last = t; if (still && mode === 'demo') { draw(); return; } step(dt); draw(); if (seen) requestAnimationFrame(loop); };
  if (still) ['kA', 'kSta'].forEach((id) => $(id).addEventListener('click', () => requestAnimationFrame(loop)));
  const eye = new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (!seen) for (const k in held) held[k] = false; if (seen && !was) requestAnimationFrame(loop); }); eye.observe(cv);
  requestAnimationFrame(loop);
}
