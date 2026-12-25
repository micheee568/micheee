
(function () {
  const { C, cel, petalPath, calm, dpr } = Sketch;
  const cv = document.getElementById('petals'), g = cv.getContext('2d');
  const SHAPES = ['M0 .9 C-.7 .5 -.75 -.55 -.2 -.95 L0 -.72 L.2 -.95 C.75 -.55 .7 .5 0 .9Z', 'M0 .9 C-.5 .6 -.95 -.3 -.35 -.9 C0 -.75 .5 -.9 .6 -.4 C.7 .1 .4 .6 0 .9Z'];
  const sprites = [C.petal, C.petalLight, C.petalDeep, '#fbd3dc'].map((c, i) =>
    cel(28, 28, 2, p => {
      const d = petalPath(SHAPES[i % 2], 14, 14, 12, 0);
      p.wash(d, c, { off: [0.6, -0.5], edge: 0.35 }); p.line(d, { w: 1.1, c: C.rose, a: 0.7, wob: 0.6 });
      p.line('M14 23 Q15 16 14 9', { w: 0.8, c: C.rose, a: 0.45, passes: 1, wob: 0.4 });
    }, { variants: 1, seed: 60 + i, pad: 2 }));
  let W, H, list = [], onLand = null, scroll = scrollY;
  const m = { x: -999, y: -999, vx: 0, vy: 0 };
  function size() {
    W = innerWidth; H = innerHeight; const k = dpr();
    cv.width = W * k; cv.height = H * k; g.setTransform(k, 0, 0, k, 0, 0);
  }
  const ambient = () => (W < 700 ? 16 : 38);
  function make(x, y, o = {}) {
    return { x, y, vx: o.vx || 0, vy: o.vy || 0.6, s: 0.45 + Math.random() * 0.5, r: Math.random() * 7, vr: (Math.random() - 0.5) * 0.05,
      f: Math.random() * 7, k: Math.floor(Math.random() * 4), ph: Math.random() * 7, extra: !!o.extra, rest: Math.random() };
  }
  function burst(x, y, n, spread = 120) {
    if (calm) return;
    for (let i = 0; i < n && list.length < 260; i++)
      list.push(make(x + (Math.random() - 0.5) * spread * 2, y + (Math.random() - 0.5) * spread, { vx: (Math.random() - 0.5) * 5, vy: -Math.random() * 2, extra: true }));
  }
  function step(t, dt) {
    const sy = scrollY, ds = sy - scroll; scroll = sy;
    g.clearRect(0, 0, W, H);
    const wind = 0.55 + Math.sin(t * 0.23) * 0.45 + Math.max(0, Math.sin(t * 0.61)) ** 6 * 1.8;
    list = list.filter(p => {
      p.y -= ds * (0.55 + p.s * 0.5);
      const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
      if (d < 130) {
        const k = (1 - d / 130) * 0.5 * dt;
        p.vx += (dx / (d + 1)) * k + m.vx * 0.022 * k * 2; p.vy += (dy / (d + 1)) * k + m.vy * 0.022 * k * 2;
      }
      p.vx += (-wind + Math.sin(t * 1.4 + p.ph) * 0.8 - p.vx) * 0.025 * dt;
      p.vy += (0.65 + p.s * 0.75 + Math.cos(t * 1.9 + p.ph) * 0.35 - p.vy) * 0.03 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.r += (p.vr + p.vx * 0.006) * dt; p.f += 0.035 * dt;
      if (onLand && onLand(p)) { if (p.extra) return false; Object.assign(p, make(Math.random() * W * 1.2, -20)); }
      if (p.y > H + 30 || p.y < -H * 0.6 || p.x < -40) {
        if (p.extra) return false;
        const side = Math.random() < 0.35;
        Object.assign(p, make(side ? W + 20 : Math.random() * W * 1.25, side ? Math.random() * H * 0.7 : -20));
      }
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.scale(p.s, p.s * (0.35 + 0.65 * Math.abs(Math.cos(p.f))));
      g.globalAlpha = 0.92; sprites[p.k].draw(g, -14, -14); g.restore();
      return true;
    });
    m.vx *= 0.9; m.vy *= 0.9;
  }
  addEventListener('pointermove', e => { m.vx = e.clientX - m.x; m.vy = e.clientY - m.y; if (Math.abs(m.vx) > 300) m.vx = m.vy = 0; m.x = e.clientX; m.y = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => { m.x = m.y = -999; });
  addEventListener('resize', size);
  size();
  if (!calm) for (let i = 0; i < ambient(); i++) list.push(make(Math.random() * W, Math.random() * H));
  window.Petals = { step, burst, sprites, mouse: m, land: fn => (onLand = fn), add: (x, y, o) => list.length < 260 && list.push(make(x, y, { ...o, extra: true })) };
})();
