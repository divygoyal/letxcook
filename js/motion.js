/* Film Studio: a stack of five live layers that opens as you scroll, and the before / after slider. */
{
  const $ = (id) => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = window.DUNE, raw = atob(D.light), video = $('dune'), CW = 800, CH = 450;
  const ctx = Object.fromEntries(['lLight', 'lShape', 'lCode', 'lSound'].map((id) => { const c = $(id); c.width = CW; c.height = CH; return [id, c.getContext('2d')]; }));

  /* brightness of the film at a grid point, 0 to 1, blended between two measured frames */
  let f0 = 0, f1 = 0, mix = 0;
  const seek = (t) => { const f = (t * D.fps) % D.frames; f0 = Math.floor(f); f1 = (f0 + 1) % D.frames; mix = f - f0; };
  const at = (x, y) => { const i = y * D.w + x, n = D.w * D.h; return (raw.charCodeAt(f0 * n + i) * (1 - mix) + raw.charCodeAt(f1 * n + i) * mix) / 255; };

  function drawLight(c) {
    c.fillStyle = '#140C08';
    c.fillRect(0, 0, CW, CH);
    const gap = CW / 40;
    for (let y = 0; y < 22; y++) {
      for (let x = 0; x < 40; x++) {
        const l = at(Math.round(x * 1.41), Math.round(y * 1.47));
        const size = gap * 0.56 * l ** 1.9;
        const heat = 18 + l * 28;
        c.fillStyle = `hsl(${heat} 95% ${24 + l * 70}%)`;
        c.beginPath();
        c.arc((x + 0.5) * gap, (y + 0.5) * gap, size, 0, 7);
        c.fill();
      }
    }
  }

  function drawShape(c) {
    c.fillStyle = '#120D0A'; c.fillRect(0, 0, CW, CH); c.lineWidth = 1.3; c.lineJoin = 'round';
    const px = (x) => (x / (D.w - 1)) * (CW + 20) - 10, py = (x, y) => 78 + (y / (D.h - 1)) * (CH - 74) - at(x, y) * 76;
    for (let y = 0; y < D.h; y++) {
      c.beginPath(); for (let x = 0; x < D.w; x++) c.lineTo(px(x), py(x, y));
      c.strokeStyle = `rgba(255,${208 + y},${150 + y * 2},${0.35 + y / D.h * 0.6})`; c.lineTo(CW + 20, CH + 20); c.lineTo(-20, CH + 20); c.closePath(); c.fill(); c.stroke();
      if (y) { c.beginPath(); for (let x = 0; x < D.w; x += 1) { c.moveTo(px(x), py(x, y - 1)); c.lineTo(px(x), py(x, y)); } c.globalAlpha = 0.45; c.stroke(); c.globalAlpha = 1; }
    }
  }

  function drawCode(c) {
    c.fillStyle = '#100C0A'; c.fillRect(0, 0, CW, CH); c.font = '600 19px ui-monospace, Consolas, monospace'; c.textBaseline = 'top';
    drawLight.toString().split('\n').forEach((s, k) => {
      const y = 20 + k * 25.5; c.fillStyle = '#7A6350'; c.fillText(String(k + 1).padStart(2), 22, y);
      c.fillStyle = /for|const|function/.test(s) ? '#FFC98A' : '#F1E2CC'; c.fillText(s.replace(/^ {2}/, ''), 66, y);
    });
  }

  function drawSound(c, t) {
    c.fillStyle = '#100C0A'; c.fillRect(0, 0, CW, CH); const n = D.loud.length, w = (CW - 60) / n, now = (t / (D.frames / D.fps)) * n;
    D.loud.forEach((v, k) => { const h = 10 + v ** 1.6 * 300, near = Math.max(0, 1 - Math.abs(k - now) / 5); c.fillStyle = k < now ? '#FFD9A8' : '#7C5F47'; c.beginPath(); c.roundRect(30 + k * w, CH / 2 - h / 2 - near * 16, w * 0.55, h + near * 32, 4); c.fill(); });
  }
  drawCode(ctx.lCode);

  /* ---------- the stack ---------- */
  const rig = $('rig'), slabs = [...rig.children], tags = [...$('tags').children], pin = document.querySelector('.pin'), scene = $('scene'), track = document.querySelector('.track');
  const lerp = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);
  let W = 560, open = -1, on = false, paint = 0;
  const measure = () => { const w = scene.clientWidth, h = scene.clientHeight, thin = innerWidth <= 900; W = Math.min(w * (thin ? 0.7 : 0.6), h * 0.7); rig.style.setProperty('--W', W + 'px'); open = -1; };
  const place = () => {
    const gone = -track.getBoundingClientRect().top / (track.offsetHeight - pin.offsetHeight); /* 0 when the scene locks, 1 when it lets go */
    const p = still ? 1 : ease(Math.max(0, Math.min(1, (gone - 0.08) / 0.66)));
    if (Math.abs(p - open) < 0.0005) return; open = p;
    const thin = innerWidth <= 900, gap = lerp(W * 0.017, W * (thin ? 0.27 : 0.235), p);
    rig.style.setProperty('--rx', lerp(thin ? 50 : 52, thin ? 38 : 37, p) + '%');
    rig.style.transform = `rotateX(${lerp(3, 57, p)}deg) rotateY(${lerp(-24, 0, p)}deg) rotateZ(${lerp(0, -17, p)}deg) scale(${lerp(thin ? 1.15 : 1, 0.9, p)})`;
    slabs.forEach((s, k) => (s.style.transform = `translateZ(${(k - 2) * gap}px)`));
    const o = scene.getBoundingClientRect(), a = Math.max(0, (p - 0.72) / 0.28);
    tags.forEach((t, k) => { const q = slabs[k].getBoundingClientRect(); t.style.opacity = a; t.style.transform = `translate(${q.right - o.left - 2 + (1 - a) * 20}px,${q.top + q.height * 0.36 - o.top - 16}px)`; });
  };
  const tick = (now) => {
    if (!on) return; place();
    if (open > 0.02 && now - paint > 40) { paint = now; const t = video.currentTime; seek(t); drawLight(ctx.lLight); drawShape(ctx.lShape); drawSound(ctx.lSound, t); }
    requestAnimationFrame(tick);
  };
  new ResizeObserver(() => { measure(); place(); }).observe(scene);
  const run = (v) => { if (!still) v.play().catch(() => {}); };
  const eye = new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { run(video); requestAnimationFrame(tick); } else if (!on) video.pause(); }, { rootMargin: '100px' });
  eye.observe(pin); measure(); place(); seek(0); drawLight(ctx.lLight); drawShape(ctx.lShape); drawSound(ctx.lSound, 0);

  /* ---------- first prompt / final prompt: one file, two halves, always in step ---------- */
  const two = $('cmpVid'), cv = $('cmp'), g = cv.getContext('2d'), range = $('cmpAt'), poster = new Image(); let show = false;
  const cut = () => {
    const src = two.readyState > 1 ? two : poster; if (src === poster && !poster.naturalWidth) return;
    const sw = src.videoWidth || src.naturalWidth, sh = (src.videoHeight || src.naturalHeight) / 2, top = sh * 0.03, hh = sh - top, x = (range.value / 100) * cv.width, use = Math.min(sw, hh * cv.width / cv.height), sx = Math.max(0, sw * 0.42 - use / 2), z = use / cv.width;
    if (x > 0) g.drawImage(src, sx, sh + top, x * z, hh, 0, 0, x, cv.height);
    if (x < cv.width) g.drawImage(src, sx + x * z, top, (cv.width - x) * z, hh, x, 0, cv.width - x, cv.height);
  };
  let mine = still; const slide = () => { $('split').style.setProperty('--at', range.value + '%'); };
  range.oninput = () => { mine = true; slide(); cut(); };
  range.onpointerdown = () => (mine = true);
  /* as many pixels as the screen really shows, and the big file only where those pixels are needed */
  const shape = () => { const b = $('split'), d = Math.min(devicePixelRatio || 1, 2.5), h = Math.min(1164, Math.round(b.clientHeight * d)); cv.height = h; cv.width = Math.round(h * b.clientWidth / b.clientHeight); g.imageSmoothingQuality = 'high'; cut(); };
  const near = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; near.disconnect(); two.src = $('split').clientWidth * (devicePixelRatio || 1) > 1500 ? two.dataset.big : two.dataset.small; two.preload = 'auto'; two.load(); if (show) run(two); }, { rootMargin: '900px' }); near.observe($('split'));
  poster.onload = cut; poster.src = two.poster; two.onloadeddata = cut; new ResizeObserver(shape).observe($('split'));
  /* the handle drifts by itself until somebody takes it */
  const film = (now) => { if (!show) return; if (!mine) { range.value = 44 + Math.sin(now / 1700) * 30; slide(); } cut(); requestAnimationFrame(film); };
  const eye2 = new IntersectionObserver(([e]) => { const was = show; show = e.isIntersecting; if (show && !was) { run(two); requestAnimationFrame(film); } else if (!show) two.pause(); }); eye2.observe($('split'));
}
