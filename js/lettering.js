(function () {
  const { C, sample, noise, Pen, calm, dpr } = Sketch;
  const STROKES = [
    'M-128 -92 C-160 -92 -166 -40 -128 -22 C-84 -4 -34 -52 -4 -92 C6 -104 20 -102 20 -84 C20 -56 20 -28 20 0',
    'M20 -26 C30 -66 54 -102 72 -102 C84 -102 84 -90 84 -76 C84 -50 84 -26 84 0',
    'M84 -26 C94 -66 118 -102 136 -102 C148 -102 148 -90 148 -76 C148 -58 146 -40 147 -24 C148 -6 158 2 170 -2 C190 -10 206 -56 218 -98 C217 -74 215 -48 216 -24 C217 -6 228 2 240 -2 C258 -9 272 -38 288 -66',
    'M324 -80 C328 -98 304 -110 286 -90 C262 -62 258 -2 294 -1 C322 0 344 -36 362 -70 C388 -120 420 -196 420 -242 C420 -272 400 -270 392 -240 C384 -206 384 -110 384 0',
    'M384 -26 C394 -66 420 -102 438 -102 C450 -102 450 -90 450 -76 C450 -58 448 -40 449 -24 C450 -6 460 2 472 -2 C496 -10 540 -50 540 -82 C540 -106 512 -108 500 -78 C486 -40 492 -1 522 -1 C548 -1 570 -36 588 -72 C612 -122 640 -200 640 -244 C640 -274 620 -272 612 -242 C602 -204 602 -100 604 -40 C605 -10 616 0 630 -2 C650 -6 666 -38 682 -72 C706 -122 736 -204 736 -250 C736 -282 714 -280 706 -248 C696 -206 696 -100 698 -40 C699 -10 710 0 724 -2 C750 -8 792 -50 792 -82 C792 -106 764 -108 752 -78 C738 -40 744 0 776 0 C826 0 858 -66 912 -84 C948 -96 968 -66 940 -46 C880 -4 700 34 540 44 C420 52 320 48 250 36'
  ];
  const SLANT = 0.42, W = 1190, H = 350, OX = 150, OY = 280;
  const lines = STROKES.map(d => {
    const { pts, len } = sample(d)[0], P = pts.map(([x, y]) => [x - y * SLANT + OX, y + OY]), n = P.length;
    const raw = P.map((_, i) => {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], v = (b[1] - a[1]) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
      const u = Math.max(0, Math.min(1, (v - 0.12) / 0.75)); return 3.4 + 15.5 * u * u * (3 - 2 * u);
    });
    const w = raw.map((_, i) => { let s = 0, k = 0; for (let j = -7; j <= 7; j++) { const q = raw[Math.max(0, Math.min(n - 1, i + j))], g = 8 - Math.abs(j); s += q * g; k += g; } return s / k; });
    return { P, w, len };
  });
  const total = lines.reduce((s, l) => s + l.len, 0);

  function ink(g, upto, v, color, dx = 0, dy = 0, grow = 0) {
    let left = upto; g.fillStyle = color;
    lines.forEach((l, k) => {
      if (left <= 0) return;
      const n = Math.min(l.P.length - 1, Math.floor((left / l.len) * (l.P.length - 1))); left -= l.len; if (n < 2) return;
      const nx = noise(k * 7 + 3), ny = noise(k * 7 + 90 + v * 31), A = [], B = [];
      for (let i = 0; i <= n; i++) {
        const a = l.P[Math.max(0, i - 1)], b = l.P[Math.min(n, i + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const ends = Math.min(1, 0.4 + Math.min(i, l.P.length - 1 - i) / 9), h = (l.w[i] * ends * (1 + nx(i * 0.13) * 0.09) + grow) / 2;
        const x = l.P[i][0] + dx + nx(i * 0.05) * 1.1 + ny(i * 0.09) * 0.8, y = l.P[i][1] + dy + ny(i * 0.07 + 9) * 0.8, ux = ((b[0] - a[0]) / m) * h, uy = ((b[1] - a[1]) / m) * h;
        A.push([x - uy, y + ux]); B.push([x + uy, y - ux]);
      }
      g.beginPath(); A.concat(B.reverse()).forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.fill();
    });
  }
  function mount(el) {
    const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.setAttribute('aria-hidden', 'true'); el.append(cv);
    let start = 0, last = '', k = 1;
    const size = () => { k = (el.clientWidth / W) * dpr(); cv.width = Math.round(W * k); cv.height = Math.round(H * k); last = ''; };
    size(); addEventListener('resize', () => { size(); it.draw(performance.now() / 1000); });
    const it = {
      enter() { start ||= performance.now() / 1000 + 0.3; },
      draw(t) {
        const u = calm ? 1 : Math.max(0, Math.min(1, (t - start) / 3.4)), e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u), v = calm ? 0 : Math.floor(t * 2.6) % 3, id = u < 1 ? '' : 'v' + v;
        if (id && id === last) return; last = id;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(k, 0, 0, k, 0, 0);
        const L = total * (e * 0.5 + u * 0.5);
        ink(g, L, v, 'rgba(246,169,187,.75)', 5, 4, 5);
        const gr = g.createLinearGradient(0, 20, 0, H); gr.addColorStop(0, '#c04a70'); gr.addColorStop(0.55, '#9b2f56'); gr.addColorStop(1, '#c65a7d');
        ink(g, L, v, gr);
        const b = calm ? 1 : Math.max(0, Math.min(1, (t - start - 1.6) / 0.6)); if (b > 0) { g.save(); g.translate(218 + 148 * SLANT + OX, OY - 148); g.scale(b, b); g.rotate((1 - b) * 2); new Pen(g, 5, v).blossom(0, 0, 21, 0.2, { fill: C.petal }); g.restore(); }
      }
    };
    return it;
  }
  window.Lettering = { mount };
})();
