
(function () {
  const { C, Pen, cel, rng, oval, box, fluff, move, tooth, calm, dpr } = Sketch;
  const ground = x => 676 - 18 * Math.cos((x - 1000) / 380);
  function hill(fn, x0, x1, bottom, step = 40) {
    let d = `M${x0} ${bottom} L${x0} ${fn(x0).toFixed(1)}`;
    for (let x = x0 + step; x < x1 + step; x += step) d += ` L${x.toFixed(1)} ${fn(x).toFixed(1)}`;
    return d + ` L${(x1 + step).toFixed(1)} ${bottom}Z`;
  }

  
  function clusters(scale) {
    const stamps = [];
    for (let i = 0; i < 9; i++)
      stamps.push(cel(44, 44, scale, p => p.blossom(22, 22, 13 + (i % 3) * 3, i * 0.7, { fill: [C.petal, '#fff3f3', C.petalLight][i % 3] }), { variants: 1, seed: 80 + i, pad: 2 }));
    return [1, 2, 3, 4].map(k => cel(320, 250, scale, p => {
      const r = rng(k * 9), tint = ['#f8c1ce', '#fbd5dc', '#f4adbf', '#fde6ea'];
      for (let i = 0; i < 11; i++) {
        const a = r() * 6.28, q = Math.sqrt(r());
        const x = 160 + Math.cos(a) * q * 92, y = 125 + Math.sin(a) * q * 60, R = 38 + r() * 26;
        p.wash(fluff(x, y, R, R * 0.8, 9, 11, r), tint[i % 4], { base: null, a: 0.82, edge: 0.14, off: [0, 0] });
      }
      for (let i = 0; i < 16; i++) {
        const a = r() * 6.28, x = 160 + Math.cos(a) * (95 + r() * 32), y = 125 + Math.sin(a) * (60 + r() * 28), s = 8 + r() * 9;
        p.line(`M${x - s} ${y} Q${x - s * 0.6} ${y - s * 1.2} ${x} ${y - s * 0.2} Q${x + s * 0.7} ${y - s * 1.1} ${x + s} ${y + 2}`, { w: 1.3, c: C.rose, a: 0.55, passes: 1 });
      }
      for (let i = 0; i < 46; i++) {
        const a = r() * 6.28, q = Math.sqrt(r()), x = 160 + Math.cos(a) * q * 126, y = 125 + Math.sin(a) * q * 90, s = 0.62 + r() * 0.5;
        p.c.save(); p.c.translate(x + p.v * 0.5, y); p.c.rotate(r() * 6 + p.v * 0.04); p.c.scale(s, s);
        stamps[Math.floor(r() * 9)].draw(p.c, -22, -22); p.c.restore();
      }
    }, { variants: 2, seed: 40 + k }));
  }

  const TRUNK = 'M1138 694 C1174 644 1180 560 1172 480 C1165 420 1140 360 1090 300 L1110 288 C1150 330 1180 360 1196 390 C1200 330 1204 270 1230 190 L1256 196 C1240 280 1236 340 1240 384 C1262 350 1300 310 1352 270 L1364 288 C1312 340 1272 400 1263 470 C1257 560 1268 644 1312 694 C1270 688 1250 700 1226 692 C1196 702 1170 688 1138 694Z';
  function tree(p) {
    p.line('M1104 298 C1010 215 870 170 710 128 C610 102 520 84 420 74', { w: 17, w1: 3, c: C.bark, a: 1 });
    p.line('M1104 298 C1010 215 870 170 710 128 C610 102 520 84 420 74', { w: 2, c: C.barkDark, wob: 3 });
    p.line('M900 178 C850 200 800 226 770 262', { w: 7, w1: 2, c: C.bark, a: 1 });
    p.line('M640 110 C610 134 590 156 580 186', { w: 5, w1: 1.5, c: C.bark, a: 1 });
    p.shape(TRUNK, { fill: C.bark, hatch: C.barkDark, h: { ang: 1.45, gap: 8, a: 0.5, w: 1.8 }, c: C.barkDark, w: 2.6, wash: { pool: C.barkDark, edge: 0.35 } });
    ['M1190 480 C1196 560 1192 620 1170 676', 'M1218 420 C1214 520 1222 600 1236 684', 'M1244 470 C1238 560 1250 630 1280 684'].forEach(d => p.line(d, { w: 1.8, c: C.barkDark, a: 0.7 }));
    p.line(oval(1214, 530, 9, 15), { w: 2, c: C.barkDark }); p.line(oval(1214, 531, 4, 8), { w: 1.4, c: C.barkDark });
  }

 
  const PANES = [box(222, 226, 40, 50), box(268, 226, 40, 50)];
  function cottage(p) {
    p.shape('M244 88 L244 26 L282 26 L282 88Z', { fill: '#d9a193', hatch: '#a8685f', h: { ang: 0, gap: 11, a: 0.55 } });
    p.shape(box(238, 18, 50, 12), { fill: '#e8b8a8' });
    p.shape('M192 188 L342 190 L340 332 L192 332Z', { fill: '#fdebd7', hatch: '#e3b9a0', h: { ang: 0.05, gap: 15, a: 0.45 } });
    p.shape('M42 332 L42 190 L116 92 L192 190 L192 332Z', { fill: '#fff4e4', hatch: '#e8c4aa', h: { ang: 1.5, gap: 17, a: 0.4 } });
    const roof = 'M112 70 C170 74 230 66 288 72 C308 116 336 160 370 206 C312 212 256 204 204 210 C176 160 146 114 112 70Z';
    p.shape(roof, { fill: '#e58ca0', w: 2.6, hatch: '#b95773', h: { ang: 1.05, gap: 9, a: 0.28 } });
    for (let row = 0; row < 6; row++) {
      const t = (row + 0.7) / 6.6, x0 = 112 + 92 * t, x1 = 288 + 82 * t, y = 71 + 136 * t, n = 8;
      let d = `M${x0 + 4} ${y}`;
      for (let i = 0; i < n; i++) { const w = (x1 - x0 - 8) / n; d += ` Q${x0 + 4 + w * (i + 0.5)} ${y + 13} ${x0 + 4 + w * (i + 1)} ${y}`; }
      p.line(d, { w: 1.5, c: '#93405b', a: 0.75, passes: 1 });
    }
    p.shape('M112 66 C84 104 52 150 16 198 L36 212 C62 176 90 138 115 104 C142 138 170 174 200 214 L216 204 C184 156 148 108 112 66Z', { fill: '#f0a5b4', w: 2.4 });
   
    p.shape(oval(116, 172, 17), { fill: '#cfe0e0', w: 2.2 }); p.line('M116 155 L116 189 M99 172 L133 172', { w: 1.6 });
   
    const door = 'M88 332 L88 256 C90 222 142 222 144 256 L144 332Z';
    p.shape(door, { fill: '#c98263', hatch: '#8c5140', h: { ang: 1.57, gap: 8, a: 0.45 }, w: 2.4 });
    p.shape(oval(116, 258, 10), { fill: '#cfe0e0', w: 1.6 }); p.dot(134, 290, 3.4, C.glow);
    p.line(oval(134, 290, 3.6), { w: 1.2, passes: 1 });
    p.blossom(116, 283, 8, 0.4);
    p.shape(box(80, 330, 72, 8), { fill: '#dcc3b4' });
   
    p.shape(box(215, 219, 100, 64), { fill: '#fffaf2' });
    PANES.forEach(d => p.shape(d, { fill: '#cfe0e0', w: 1.7 }));
    p.line('M242 226 L242 276 M222 250 L262 250 M288 226 L288 276 M268 250 L308 250', { w: 1.3 });
    p.shape(box(210, 284, 110, 17), { fill: C.wood });
    for (let i = 0; i < 9; i++) { p.line(`M${218 + i * 12} 285 Q${215 + i * 12} 277 ${219 + i * 12} 271`, { w: 1.5, c: C.mossDark, passes: 1 }); if (i % 2 === 0) p.blossom(219 + i * 12, 272, 7, i); }
   
    p.shape('M54 334 L50 310 L78 310 L74 334Z', { fill: '#d98f73' });
    for (const [x, y] of [[56, 300], [66, 293], [74, 301]]) { p.line(`M64 312 L${x} ${y}`, { w: 1.6, c: C.mossDark }); p.blossom(x, y, 8, x); }
    p.line('M338 332 C330 300 344 270 334 240 C330 226 338 216 336 210', { w: 2, c: C.mossDark });
    for (let i = 0; i < 9; i++) p.shape(move('M0 0 C4 -7 13 -7 16 0 C12 6 4 5 0 0Z', 336 - (i % 2) * 4, 318 - i * 12, 0.75, i % 2 ? 3.4 : -0.4), { fill: C.moss, w: 1.1 });
    p.line('M156 236 L168 236 L168 243', { w: 1.8 }); p.shape(oval(168, 252, 7, 9), { fill: C.cream, w: 1.6 });
  }
  function windowsLit(p) {
    [...PANES, oval(116, 172, 16), oval(116, 258, 9), oval(168, 252, 6.5, 8.5)].forEach(d => p.wash(d, '#ffd27a', { base: '#ffe9ad', edge: 0.3, pool: '#f09a4c' }));
    p.line('M242 226 L242 276 M222 250 L262 250 M288 226 L288 276 M268 250 L308 250 M116 155 L116 189 M99 172 L133 172', { w: 1.6 });
  }
  function glow(ctx, x, y, r, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,205,115,${a})`); g.addColorStop(1, 'rgba(255,205,115,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  function tufts(p, x0, x1, y1, n, c) {
    for (let i = 0; i < n; i++) {
      const x = x0 + p.r() * (x1 - x0), g = ground(x), y = g + 8 + p.r() * (y1 - g), s = 5 + p.r() * 9;
      p.line(`M${x} ${y} Q${x - 2} ${y - s} ${x - s * 0.6} ${y - s * 1.2} M${x + 2} ${y} L${x + 3} ${y - s * 1.4} M${x + 4} ${y} Q${x + 6} ${y - s * 0.8} ${x + 5 + s * 0.6} ${y - s}`, { w: 1.5, c, a: 0.7, passes: 1, wob: 0.5 });
    }
  }
  function backdrop(p, v) {
    const { x0, x1, y0, y1 } = v;
    p.wash(oval(310, 205, 62), '#fbd0c4', { base: null, a: 0.55, edge: 0.12 });
    p.line(oval(310, 205, 64, 62), { w: 1.6, c: C.petalDeep, a: 0.5, wob: 3 });
    const far = x => 560 - 62 * Math.sin((x + 120) / 260) - 24 * Math.sin(x / 97);
    const mid = x => 622 - 34 * Math.sin((x - 210) / 210);
    p.wash(hill(far, x0 - 60, x1 + 60, y1 + 60), '#f6d9e2', { base: null, a: 0.75, edge: 0.1 });
    p.line(hill(far, x0 - 60, x1 + 60, y1 + 60), { w: 1.5, c: C.petalDeep, a: 0.6 });
    p.wash(hill(mid, x0 - 60, x1 + 60, y1 + 60), '#dfe3c6', { base: null, a: 0.85, edge: 0.1 });
    p.line(hill(mid, x0 - 60, x1 + 60, y1 + 60), { w: 1.6, c: C.mossDark, a: 0.6 });
    for (let i = 0; i < 9; i++) { // far-off little trees
      const x = 60 + i * 74 + p.r() * 30, y = mid(x) + 4, s = 12 + p.r() * 11;
      p.line(`M${x} ${y} L${x} ${y - s}`, { w: 2, c: C.bark });
      p.shape(fluff(x, y - s * 1.7, s, s * 0.85, 8, 6, p.r), { fill: i % 3 ? C.petal : '#f4b2c2', c: C.rose, w: 1.1 });
    }
    const front = hill(ground, x0 - 60, x1 + 60, y1 + 60);
    p.wash(front, '#cdd6a8', { base: '#e9ebcf', edge: 0.08 });
    p.hatch(front, C.mossDark, { ang: -0.35, gap: 15, a: 0.2, w: 1.7 });
    p.line(front, { w: 2.4, c: '#6f8258' });
    const path = 'M912 674 C900 696 930 712 902 734 C870 760 800 776 770 830 L1010 830 C1000 780 1010 750 990 726 C968 706 982 690 970 674Z';
    p.wash(path, '#f3dcc6', { edge: 0.12 }); p.line(path, { w: 1.6, c: C.bark, a: 0.7 });
    [[930, 702, 15], [954, 722, 17], [926, 744, 20], [962, 766, 23], [900, 784, 25]].forEach(([x, y, r]) => p.shape(oval(x, y, r, r * 0.4), { fill: '#e6cdbf', w: 1.5, c: C.bark }));
   
    for (let x = 1330; x < x1 + 40; x += 30) p.shape(`M${x} 712 L${x} 664 L${x + 7} 655 L${x + 14} 664 L${x + 14} 712Z`, { fill: C.white, w: 1.7 });
    p.line(`M1322 680 L${x1 + 40} 678 M1322 698 L${x1 + 40} 696`, { w: 3, c: C.soft });
    tufts(p, x0, x1, y1, 80, '#6f8258');
    for (let i = 0; i < 26; i++) {
      const x = x0 + p.r() * (x1 - x0), y = ground(x) + 24 + p.r() * (y1 - ground(x) - 24);
      if (x > 780 && x < 1010) continue;
      p.line(`M${x} ${y} L${x + 1} ${y - 13}`, { w: 1.4, c: C.mossDark, passes: 1 });
      p.blossom(x + 1, y - 15, 5 + p.r() * 3, i, { fill: i % 2 ? '#fff' : C.petal });
    }
  }

  const CLOUDS = [ // x, y, size, kind, layer(0 = behind trunk)
    [1010, 170, 1.25, 0, 0], [1190, 90, 1.5, 1, 0], [1390, 150, 1.45, 2, 0], [1290, 250, 1.1, 3, 0], [850, 90, 1, 1, 0],
    [1120, 230, 0.9, 2, 1], [1360, 300, 0.95, 0, 1], [1260, 160, 1.05, 3, 1], [960, 70, 1.05, 3, 1], [890, 185, 0.72, 0, 1],
    [735, 115, 0.72, 1, 1], [765, 262, 0.36, 3, 1], [605, 80, 0.62, 2, 1], [578, 188, 0.3, 1, 1], [470, 60, 0.5, 0, 1], [1440, 60, 1.2, 1, 1], [1100, 30, 1.2, 0, 1]
  ];

  const hero = (function () {
    const cv = document.getElementById('scene'), ctx = cv.getContext('2d'), wrap = document.getElementById('home');
    let W, H, s, tx, ty, view, art, key = '', landed = [];
    const st = { shake: 0, lit: 0, litTo: 0, wave: 0, waveTo: 0, waveEnd: 0, happy: 0, nextBlink: 2, gx: 0, gy: 0, tilt: 0, act: 'idle', actEnd: 0, nextAct: 0 };
    const pup = { x: 820, to: 820, dir: 1, walk: false, until: 0, step: 0 }, pupBtn = document.getElementById('poke-dog');
    let pupHeld = false; pupBtn.addEventListener('pointerenter', () => (pupHeld = true)); pupBtn.addEventListener('pointerleave', () => (pupHeld = false));
    function act(t, name) { st.act = name; st.actEnd = t + { wave: 3, look: 2.6, bounce: 1.5, dog: 3 }[name]; if (name === 'wave') st.waveEnd = st.actEnd - 0.4; st.nextAct = st.actEnd + 1.6 + Math.random() * 2.6; }
    function direct(t, dt) {
      if (calm) return;
      if (!st.nextAct) { st.nextAct = t + 1.4; st.first = true; pup.until = t + 3.5; }
      if (t > st.actEnd) st.act = 'idle';
      if (t > st.nextAct) { const r = Math.random(); act(t, st.first || r < 0.42 ? 'wave' : r < 0.62 ? 'look' : r < 0.8 ? 'bounce' : 'dog'); st.first = false; }
      if (pup.walk) {
        if (pupHeld || t < st.happy) { pup.walk = false; pup.until = t + 2.5; }
        else { const d = dt * 1.05; pup.x += pup.dir * d; pup.step += d * 0.13; if ((pup.to - pup.x) * pup.dir <= 0) { pup.walk = false; pup.until = t + 2.5 + Math.random() * 4; } }
      } else if (t > pup.until && t > st.happy && !pupHeld) {
        const lo = Math.max(540, view.x0 + 60), hi = Math.min(1120, view.x1 - 70); let to = pup.x;
        for (let n = 0; n < 12 && (Math.abs(to - pup.x) < 110 || Math.abs(to - 705) < 92); n++) to = lo + Math.random() * (hi - lo);
        if (Math.abs(to - pup.x) >= 110) { pup.to = to; pup.dir = Math.sign(to - pup.x); pup.walk = true; } else pup.until = t + 2;
      }
      pupBtn.style.transform = `translateX(${((pup.x - 820) * s).toFixed(1)}px)`;
    }
    function layout() {
      W = wrap.clientWidth; H = wrap.clientHeight;
      const k = dpr(), tall = W < 820 || W < H;
      s = tall ? W / 770 : Math.min(W / 1440, H / 810);
      if (tall) s = Math.min(s, H * 0.52 / 800);
      tx = tall ? W / 2 - 1000 * s : W - 1440 * s; ty = H - 810 * s;
      view = { x0: -tx / s, x1: (W - tx) / s, y0: -ty / s, y1: 810, tall };
      const nk = W + 'x' + H + 'x' + k; if (nk === key) return; key = nk;
      cv.width = W * k; cv.height = H * k;
      const q = s * k, back = document.createElement('canvas'); back.width = cv.width; back.height = cv.height;
      const b = back.getContext('2d'); b.setTransform(q, 0, 0, q, tx * k, ty * k); b.lineJoin = 'round';
      backdrop(new Pen(b, 3), view); tooth(b, back.width, back.height);
      art = { back, clouds: clusters(q * 1.1), tree: cel(1440, 720, q, tree, { variants: 2, seed: 5 }), house: cel(380, 340, q, cottage, { seed: 6 }),
        lit: cel(380, 340, q, windowsLit, { variants: 1, seed: 6 }), michelle: Characters.michelle(q * 0.76), dog: Characters.dog(q * 0.78) };
      landed = landed.slice(-40);
      if (!landed.length) for (let i = 0; i < 46; i++) { const x = view.x0 + Math.random() * (view.x1 - view.x0); settle(x, ground(x) + 10 + Math.random() * 110); }
      place('tree', tall ? [1140, 60, 260, 330] : [840, 20, 580, 340]); place('house', [806, 360, 360, 312]); place('michelle', [620, 484, 170, 266]); place('dog', [762, 648, 116, 112]);
    }
    function settle(x, y) { landed.push({ x, y, k: Math.floor(Math.random() * 4), r: Math.random() * 7, s: 0.4 + Math.random() * 0.4 }); if (landed.length > 170) landed.shift(); }
    function place(id, [x, y, w, h]) {
      const e = document.getElementById('poke-' + id).style;
      e.left = x * s + tx + 'px'; e.top = y * s + ty + 'px'; e.width = w * s + 'px'; e.height = h * s + 'px';
    }
    const ease = (a, b, k) => a + (b - a) * k;
    function cloud(t, i, x, y, z, kind, n) {
      const j = st.shake * Math.sin(t * 34 + n) * 0.035;
      ctx.save(); ctx.translate(x + Math.sin(t * 0.7 + n) * 5, y + Math.sin(t * 0.9 + n * 2) * 3);
      ctx.rotate(Math.sin(t * 0.55 + n * 1.3) * 0.028 + j); ctx.scale(z * (n % 2 ? -1 : 1), z);
      art.clouds[kind].draw(ctx, -160, -125, i); ctx.restore();
    }
    function draw(t, dt) {
      const k = dpr(), q = s * k, i = calm ? 0 : Math.floor(t * 4.5);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(art.back, 0, 0);
      ctx.setTransform(q, 0, 0, q, tx * k, ty * k);
      st.shake *= Math.pow(0.95, dt); st.lit = ease(st.lit, st.litTo, 0.05 * dt);
      st.wave = ease(st.wave, t < st.waveEnd ? 1 : 0, 0.12 * dt);
      const r = cv.getBoundingClientRect(), m = Petals.mouse, mx = (m.x - r.left - tx) / s, my = (m.y - r.top - ty) / s, on = m.x > -900;
      direct(t, dt);
      const aim = { wave: [0, 0, 0.07], look: [0.55, -1, 0.1], bounce: [0, 0, 0], dog: [Math.max(-1, Math.min(1, (pup.x - 705) / 90)), 1, 0] }[st.act];
      st.tilt = ease(st.tilt, aim ? aim[2] : 0, 0.08 * dt);
      if (aim) { st.gx = ease(st.gx, aim[0], 0.1 * dt); st.gy = ease(st.gy, aim[1], 0.1 * dt); }
      else st.gx = ease(st.gx, on ? Math.max(-1, Math.min(1, (mx - 705) / 260)) : Math.sin(t * 0.4) * 0.5, 0.08 * dt);
      if (!aim) st.gy = ease(st.gy, on ? Math.max(-1, Math.min(1, (my - 580) / 220)) : -0.1, 0.08 * dt);
      CLOUDS.forEach((c, n) => c[4] || cloud(t, i, c[0], c[1], c[2], c[3], n));
      ctx.save(); ctx.translate(1220, 690); ctx.rotate(Math.sin(t * 0.5) * 0.0025 + st.shake * Math.sin(t * 34) * 0.004); art.tree.draw(ctx, -1220, -690, i >> 1); ctx.restore();
      art.house.draw(ctx, 804, 342, i >> 1);
      smoke(t);
      CLOUDS.forEach((c, n) => c[4] && cloud(t, i, c[0], c[1], c[2], c[3], n));
      if (view.tall) [[view.x0 + 60, view.y0 + 10, 0.95, 0], [view.x0 + 280, view.y0 - 20, 0.75, 2], [view.x1 - 60, view.y0, 1.05, 1], [view.x1 - 290, view.y0 - 30, 0.8, 3]].forEach((c, n) => cloud(t, i, ...c, n + 30));
      else if (view.x0 < -20 || view.y0 < -60) [[view.x0 + 60, view.y0, 0.8, 0], [view.x1 - 100, view.y0, 1.3, 1], [view.x1 - 420, view.y0 - 10, 1.1, 2]].forEach((c, n) => cloud(t, i, ...c, n + 30));
      for (const p of landed) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(p.s, p.s * 0.6); Petals.sprites[p.k].draw(ctx, -14, -14); ctx.restore(); }
      shadow(705, 750, 62); shadow(pup.x, 754, pup.walk ? 50 : 44);
      if (t > st.nextBlink + 0.14) st.nextBlink = t + 1.8 + Math.random() * 3.5;
      const spring = st.act === 'bounce' ? Math.abs(Math.sin((st.actEnd - t) * 6.3)) : st.act === 'wave' && st.hopTo > t ? Math.abs(Math.sin((st.hopTo - t) * 6.3)) : 0;
      ctx.save(); ctx.translate(705 - 120 * 0.76, 752 - 352 * 0.76 - spring * 13); ctx.scale(0.76, 0.76);
      art.michelle(ctx, i, { t, gx: st.gx, gy: st.gy, wave: st.wave, tilt: st.tilt, hop: spring, blink: t > st.nextBlink, grin: st.wave > 0.3 || st.act === 'bounce', joy: st.act === 'bounce' || (st.act === 'wave' && st.actEnd - t < 1.5 && st.actEnd - t > 0.7) }); ctx.restore();
      const hop = t < st.happy ? Math.abs(Math.sin((st.happy - t) * 7)) * 26 * Math.min(1, st.happy - t) : 0;
      ctx.save(); ctx.translate(pup.x - 80 * 0.78, 756 - 148 * 0.78 - hop); ctx.scale(0.78, 0.78);
      art.dog(ctx, i + 1, { t, walk: pup.walk, dir: pup.dir, step: pup.step, gx: st.gx, happy: t < st.happy, blink: Math.sin(t * 1.1) > 0.985 }); ctx.restore();
      if (t < st.happy) for (let n = 0; n < 3; n++) { const u = ((st.happy - t) * 0.9 + n / 3) % 1; heart(ctx, pup.x - 20 + n * 24, 640 - (1 - u) * 60, 7, u); }
      if (st.lit > 0.01) {
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.34 * st.lit; ctx.fillStyle = '#9a6a9c'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.restore();
        ctx.save(); ctx.globalAlpha = st.lit; art.lit.draw(ctx, 804, 342); ctx.globalCompositeOperation = 'lighter';
        const fl = 0.3 + Math.sin(t * 3) * 0.02; glow(ctx, 1069, 594, 150, fl); glow(ctx, 920, 514, 80, fl); glow(ctx, 972, 594, 70, fl); glow(ctx, 920, 700, 130, fl * 0.6); ctx.restore();
      }
    }
    function shadow(x, y, r) { ctx.fillStyle = 'rgba(90,80,60,.2)'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.2, 0, 0, 7); ctx.fill(); }
    function smoke(t) {
      for (let n = 0; n < 5; n++) {
        const u = (t * 0.11 + n / 5) % 1, x = 1067 + Math.sin(u * 6 + n) * 9 - u * 34, y = 352 - u * 110, r = 5 + u * 15;
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.75; ctx.strokeStyle = C.soft; ctx.fillStyle = 'rgba(255,250,247,.75)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(x, y, r, n, n + 5.2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 1, y, r * 0.45, n + 2, n + 5.6); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    Petals.land(p => {
      if (scrollY > H || p.y + scrollY < H * 0.6) return false;
      const x = (p.x - tx) / s, y = (p.y + scrollY - ty) / s;
      if (y > ground(x) + 14 + p.rest * 105) { settle(x, y); return true; }
      return false;
    });
    addEventListener('pointermove', e => { // sweep fallen petals back into the air
      if (scrollY > H || calm) return;
      const m = Petals.mouse, sp = Math.hypot(m.vx, m.vy); if (sp < 14) return;
      const x = (e.clientX - tx) / s, y = (e.clientY + scrollY - ty) / s;
      landed = landed.filter(p => { if (Math.hypot(p.x - x, p.y - y) > 46) return true; Petals.add(p.x * s + tx, p.y * s + ty - scrollY, { vx: m.vx * 0.12, vy: -2.5 - Math.random() * 2 }); return false; });
    }, { passive: true });
    return {
      el: cv, layout, draw,
      shake() { st.shake = 1; for (const [x, y] of [[960, 180], [1180, 200], [1340, 220], [740, 130]]) Petals.burst(x * s + tx, y * s + ty - scrollY, view.tall ? 9 : 22, 130 * s); },
      light() { st.litTo = st.litTo ? 0 : 1; if (calm) st.lit = st.litTo; return !!st.litTo; },
      wave(t, hop) { if (calm) return; if (st.act !== 'wave' || hop) act(t, 'wave'); if (hop) st.hopTo = t + 1; }, pet(t) { st.happy = t + 2.2; },
      get state() { return { act: st.act, wave: st.wave, dog: pup.x, walking: pup.walk }; }
    };
  })();

  function heart(ctx, x, y, r, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(r, r); ctx.beginPath();
    ctx.moveTo(0, 1); ctx.bezierCurveTo(-1.7, -0.2, -0.9, -1.4, 0, -0.5); ctx.bezierCurveTo(0.9, -1.4, 1.7, -0.2, 0, 1);
    ctx.fillStyle = C.petalDeep; ctx.fill(); ctx.lineWidth = 0.18; ctx.strokeStyle = C.rose; ctx.stroke(); ctx.restore();
  }

  const dusk = (function () {
    const cv = document.getElementById('dusk'), ctx = cv.getContext('2d');
    let W, H, art, key = '', s;
    function layout() {
      W = cv.clientWidth; H = cv.clientHeight; const k = dpr(), nk = W + 'x' + H; if (nk === key) return; key = nk;
      cv.width = W * k; cv.height = H * k; s = W < 700 ? 0.62 : 0.95;
      const q = s * k, w = W / s, h = H / s;
      art = { w, h, clouds: clusters(q), dog: Characters.sleepingDog(q), house: cel(380, 340, q, p => { cottage(p); const c = p.c; c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(74,44,96,.45)'; c.fillRect(-10, -10, 400, 360); c.restore(); }, { seed: 6 }),
        lit: cel(380, 340, q, windowsLit, { variants: 1, seed: 6 }),
        back: cel(w, h, q, p => {
          for (let i = 0; i < 46; i++) { const x = p.r() * w, y = p.r() * h * 0.6, r = 2 + p.r() * 4; p.line(`M${x - r} ${y} L${x + r} ${y} M${x} ${y - r} L${x} ${y + r}`, { w: 1.3, c: '#ffe9c4', a: 0.8, passes: 1, wob: 0.3 }); }
          p.shape('M70 60 C30 76 30 140 78 150 C98 153 114 142 120 128 C86 134 62 100 70 60Z', { fill: '#ffe6b0', c: '#fff3d6', w: 1.6, wash: { base: null } });
          p.line(`M${w + 20} 196 C${w - 120} 150 ${w - 260} 186 ${w - 440} 142`, { w: 10, w1: 2, c: '#6b4350', a: 1 });
          const a = x => h - 150 - 40 * Math.sin(x / 210 + 1), b = x => h - 74 - 16 * Math.sin(x / 260 + 2.4);
          p.wash(hill(a, -40, w + 40, h + 30), '#8d6288', { base: '#8d6288', pool: '#5d3a63' }); p.line(hill(a, -40, w + 40, h + 30), { w: 1.8, c: '#c79abb' });
          p.wash(hill(b, -40, w + 40, h + 30), '#6d5a72', { base: '#6d5a72', pool: '#43304d' }); p.hatch(hill(b, -40, w + 40, h + 30), '#4d3c57', { ang: -0.35, gap: 13, a: 0.4 });
          p.line(hill(b, -40, w + 40, h + 30), { w: 2.2, c: '#c79abb' });
        }, { variants: 1, seed: 71, pad: 0, grain: false }) };
    }
    function draw(t) {
      const k = dpr(), i = calm ? 0 : Math.floor(t * 4), { w, h } = art, q = s * k;
      ctx.setTransform(q, 0, 0, q, 0, 0); ctx.clearRect(0, 0, w, h); art.back.draw(ctx);
      const x = w - 400, y = h - 372;
      art.house.draw(ctx, x, y, i >> 1);
      art.lit.draw(ctx, x, y); ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const fl = 0.36 + Math.sin(t * 3) * 0.03; glow(ctx, x + 265, y + 252, 150, fl); glow(ctx, x + 116, y + 172, 80, fl); glow(ctx, x + 116, y + 330, 120, fl * 0.7); ctx.restore();
      [[w - 20, 190, 1.05, 1], [w - 215, 165, 0.8, 0], [w - 385, 150, 0.5, 2]].forEach((c, n) => {
        ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(Math.sin(t * 0.6 + n) * 0.03); ctx.scale(c[2], c[2]); art.clouds[c[3]].draw(ctx, -160, -125, i >> 1); ctx.restore();
      });
      const br = 1 + Math.sin(t * 1.6) * 0.02, dx = x - 165;
      ctx.save(); ctx.translate(dx, h - 22); ctx.scale(0.85 / br, 0.85 * br); art.dog.draw(ctx, 0, -104, i >> 1); ctx.restore();
      ctx.fillStyle = '#ffe9c4';
      for (let n = 0; n < 3; n++) { const u = (t * 0.22 + n / 3) % 1; ctx.globalAlpha = Math.sin(u * Math.PI); ctx.font = `600 ${14 + u * 13}px "Klee One", cursive`; ctx.fillText('z', dx + 26 - u * 26 + Math.sin(u * 7) * 5, h - 92 - u * 62); }
      ctx.globalAlpha = 1;
    }
    return { el: cv, layout, draw };
  })();
  window.Scene = { hero, dusk };
})();
