// The NYXR core: one light that stays with you through the page. It moves, spreads into a voice wave and turns day
// into night where the sections ask for it: data-core="x,y,size" plus data-wave, data-day. 2D canvas, no library.
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);
const GLYPH = 'M18 15H35L65 57V15H82V85H65L35 43V85H18Z'; // exactly centred on 50,50
const NIGHT = [111, 205, 255], DAY = [8, 58, 140];

function sprite(size, paint) { const c = document.createElement('canvas'); c.width = c.height = size; paint(c.getContext('2d'), size / 2); return c; }
const glow = () => sprite(512, (g, m) => { const r = g.createRadialGradient(m, m, 0, m, m, m); for (const [at, a] of [[0, 0.75], [0.16, 0.5], [0.34, 0.2], [0.62, 0.06], [1, 0]]) r.addColorStop(at, `rgba(44,142,255,${a})`); g.fillStyle = r; g.fillRect(0, 0, 512, 512); });
const ball = () => sprite(640, (g, m) => {
  const R = 300, body = g.createRadialGradient(m - 70, m - 90, 20, m, m, R); body.addColorStop(0, '#174b92'); body.addColorStop(0.45, '#0a2350'); body.addColorStop(0.86, '#04102a'); body.addColorStop(1, '#0c3a7c');
  g.fillStyle = body; g.beginPath(); g.arc(m, m, R, 0, TAU); g.fill();
  const rim = g.createLinearGradient(m - R, m - R, m + R, m + R); rim.addColorStop(0, '#dff3ff'); rim.addColorStop(0.35, '#4db8ff'); rim.addColorStop(0.7, '#1553b8'); rim.addColorStop(1, '#6fd0ff');
  g.strokeStyle = rim; g.lineWidth = 9; g.beginPath(); g.arc(m, m, R - 5, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(111,208,255,.22)'; g.lineWidth = 2; g.beginPath(); g.arc(m, m, R * 0.8, 0, TAU); g.stroke();
  const k = 3.05; g.translate(m - 50 * k, m - 50 * k); g.scale(k, k); const n = new Path2D(GLYPH);
  g.shadowColor = '#3aa9ff'; g.shadowBlur = 46; g.fillStyle = '#f2faff'; g.fill(n); g.shadowBlur = 0; g.fill(n);
});

export function startCore(canvas) {
  const g = canvas.getContext('2d'), halo = glow(), orb = ball(), still = matchMedia('(prefers-reduced-motion: reduce)');
  const now = { x: 0.74, y: 0.52, r: 0.2, wave: 0, day: 0, a: 0 }; let scenes = [], W = 0, H = 0, frame = 0, last = 0, clock = 0, mx = 0, my = 0, lx = 0, ly = 0, dead = false, first = true;
  const dust = Array.from({ length: 230 }, (_, i) => ({ a: Math.random() * TAU, d: 1.55 + Math.random() ** 1.6 * 2.6, v: 0.05 + Math.random() * 0.12, h: (Math.random() - 0.5) * 0.5, s: 1 + Math.random() * 1.9, u: i / 230, k: i % 3 }));
  const quiet = () => still.matches || document.documentElement.dataset.motion === 'off';
  function scan() {
    scenes = [...document.querySelectorAll('[data-core]')].map((e) => { const [x, y, r] = e.dataset.core.split(',').map(Number), b = e.getBoundingClientRect(); return { top: b.top + scrollY, end: b.bottom + scrollY, x, y, r, a: r > 0 && !(innerWidth < 820 && (r < 0.1 || e.dataset.phone === 'off')) ? 1 : 0, wave: +(e.dataset.wave || 0), day: 0, el: e }; }).sort((p, q) => p.top - q.top);
  }
  function size() { W = innerWidth; H = innerHeight; canvas.width = W; canvas.height = H; scan(); wake(); }
  function target() {
    if (!scenes.length) return { ...now, a: 0 };
    const mid = scrollY + H * 0.5; let i = scenes.findIndex((s) => mid < s.end); if (i < 0) i = scenes.length - 1;
    const s = scenes[i], span = H * 0.42; let from = s, to = s, t = 0;
    if (i + 1 < scenes.length && s.end - mid < span) { from = s; to = scenes[i + 1]; t = 0.5 - (s.end - mid) / span / 2; }
    else if (i > 0 && mid - s.top < span) { from = scenes[i - 1]; to = s; t = 0.5 + (mid - s.top) / span / 2; }
    t = ease(clamp(t)); const out = {}; for (const k of ['x', 'y', 'r', 'a', 'wave']) out[k] = mix(from[k], to[k], t);
    if (!from.a && to.a) { out.x = to.x; out.y = to.y; out.r = to.r; } if (from.a && !to.a) { out.x = from.x; out.y = from.y; out.r = from.r; }
    const foot = document.querySelector('.foot'); if (foot) out.a *= clamp((foot.getBoundingClientRect().top - H * 0.5) / (H * 0.42));
    if (W < 820) { // on a phone the core travels with its own chapter, above the words
      const off = (s.top > scrollY ? s.top - scrollY : Math.min(0, s.end - H - scrollY)) / H; Object.assign(out, { x: 0.64, y: 0.285 + off, r: Math.min(0.235, s.r) * 1.85, wave: s.wave, a: s.a * clamp(1 - Math.abs(off) * 2.2), now: true }); }
    return out;
  }
  function draw(dt) {
    const T = target(), q = first || quiet() ? 1 : 1 - Math.exp(-dt * 5.5); first = false;
    for (const k of ['x', 'y', 'r', 'a', 'wave']) now[k] = mix(now[k], T[k], T.now ? 1 : q);
    now.day = parseFloat(document.documentElement.style.getPropertyValue('--day')) || 0; lx = mix(lx, mx, 1 - Math.exp(-dt * 3)); ly = mix(ly, my, 1 - Math.exp(-dt * 3));
    g.clearRect(0, 0, W, H); if (now.a < 0.01) return; if (!quiet()) clock += dt;
    const R = now.r * Math.min(H, W * 0.62), cx = now.x * W + lx * R * 0.12, cy = now.y * H + ly * R * 0.12, c = NIGHT.map((v, i) => Math.round(mix(v, DAY[i], now.day))).join(','), A = now.a;
    canvas.dataset.at = `${Math.round(cx)},${Math.round(cy)},${Math.round(R)}`;
    document.documentElement.style.setProperty('--cx', `${cx}px`); document.documentElement.style.setProperty('--cy', `${cy}px`);
    g.globalAlpha = A * (1 - now.day * 0.85) * (0.86 + Math.sin(clock * 1.1) * 0.1); g.drawImage(halo, cx - R * 3.4, cy - R * 3.4, R * 6.8, R * 6.8);
    // dust: a slow swarm around the core, or the lines of a voice
    for (let k = 0; k < 3; k++) { g.fillStyle = `rgba(${c},${[0.85, 0.5, 0.28][k]})`; g.globalAlpha = A;
      for (const p of dust) { if (p.k !== k) continue; const a = p.a + clock * p.v, ox = cx + Math.cos(a) * p.d * R, oy = cy + Math.sin(a) * p.d * R * 0.42 + p.h * R * 2 + Math.cos(a) * R * 0.5; let x = ox, y = oy;
        if (now.wave > 0.01) { const env = Math.sin(p.u * Math.PI), wx = p.u * W * 1.04 - W * 0.02, wy = cy + Math.sin(p.u * 15 + clock * 2.6 + k * 0.9) * env * H * (0.11 + 0.05 * Math.sin(clock * 1.7 + p.u * 5)) * (1 - k * 0.24); x = mix(ox, wx, now.wave); y = mix(oy, wy, now.wave); }
        if (now.wave > 0.01 && W >= 820) g.globalAlpha = A * mix(1, clamp((x / W - 0.3) * 6, 0) * 0.9 + 0.1, now.wave); // quiet behind the words
        const s = p.s * (1 + now.wave * 0.9) * (W < 820 ? 0.65 : 1); g.fillRect(x - s / 2, y - s / 2, s, s); } }
    const spin = clock * 0.16, rings = [[2.05, 0.62, -0.5, 0.52], [1.86, 0.5, 0.62, -0.38], [2.5, 0.44, 0.12, 0.24]];
    const half = (front) => { for (const [rx, ry, tilt, v] of rings) { const turn = tilt + Math.sin(spin + rx) * 0.07; g.globalAlpha = A * (front ? 1 : 0.45); g.strokeStyle = `rgba(${c},.9)`; g.lineWidth = Math.max(1.4, R * 0.02); g.beginPath(); g.ellipse(cx, cy, rx * R, ry * R, turn, front ? 0 : Math.PI, front ? Math.PI : TAU); g.stroke();
      const a = (((clock * v) % TAU) + TAU) % TAU; if (a < Math.PI === front) for (let i = 9; i >= 0; i--) { const b = a - i * 0.035 * Math.sign(v), px = Math.cos(b) * rx * R, py = Math.sin(b) * ry * R; g.globalAlpha = A * (1 - i / 10) ** 2; g.fillStyle = now.day > 0.5 ? '#0a4bb0' : '#e8f7ff'; g.beginPath(); g.arc(cx + px * Math.cos(turn) - py * Math.sin(turn), cy + px * Math.sin(turn) + py * Math.cos(turn), R * 0.045 * (1 - i / 14), 0, TAU); g.fill(); } } };
    half(false);
    g.globalAlpha = A; g.drawImage(orb, cx - R * (640 / 600), cy - R * (640 / 600), R * (1280 / 600), R * (1280 / 600));
    g.strokeStyle = `rgba(${c},.75)`; g.lineWidth = Math.max(1.5, R * 0.02);
    for (const [r, from, to, v] of [[1.17, 0.2, 1.7, 0.35], [1.17, 3.3, 4.5, 0.35], [1.3, 0, 0.7, -0.22], [1.3, 2.2, 3.9, -0.22], [1.3, 4.9, 5.5, -0.22]]) { g.beginPath(); g.arc(cx, cy, R * r, from + clock * v, to + clock * v); g.stroke(); }
    g.lineWidth = Math.max(1, R * 0.008); g.strokeStyle = `rgba(${c},.45)`; g.beginPath(); for (let i = 0; i < 72; i++) { const a = (i / 72) * TAU + clock * 0.06, o = i % 6 ? 1.43 : 1.5; g.moveTo(cx + Math.cos(a) * R * 1.39, cy + Math.sin(a) * R * 1.39); g.lineTo(cx + Math.cos(a) * R * o, cy + Math.sin(a) * R * o); } g.stroke(); g.globalAlpha = 1;
  }
  function tick(t) { frame = 0; if (dead) return; const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; draw(dt); if (!document.hidden && !quiet() && (now.a > 0.01 || target().a > 0.01)) frame = requestAnimationFrame(tick); else last = 0; }
  function wake() { if (!frame && !dead) frame = requestAnimationFrame(tick); }
  const move = (e) => { mx = (e.clientX / W - now.x) * 2; my = (e.clientY / H - now.y) * 2; };
  const grow = new ResizeObserver(() => { scan(); wake(); }); grow.observe(document.body);
  const flips = new MutationObserver(wake); flips.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  addEventListener('resize', size); addEventListener('scroll', wake, { passive: true }); addEventListener('pointermove', move, { passive: true }); document.addEventListener('visibilitychange', wake); size();
  return { scan: () => { first = true; scan(); wake(); }, stop() { dead = true; cancelAnimationFrame(frame); grow.disconnect(); flips.disconnect(); removeEventListener('resize', size); removeEventListener('scroll', wake); removeEventListener('pointermove', move); document.removeEventListener('visibilitychange', wake); } };
}
