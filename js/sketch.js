(function () {
  const C = {
    paper: '#fff6f1', white: '#fffdfa', ink: '#5a3444', soft: '#8d6272',
    petal: '#f9c9d4', petalLight: '#fde4e8', petalDeep: '#ee9db1', rose: '#d4577a',
    bark: '#8a6153', barkDark: '#5f3f3a', moss: '#a9bd8b', mossDark: '#7d9566',
    glow: '#ffd98a', cream: '#fff0dc', skin: '#fde3d2', wood: '#d9a77f'
  };

  function rng(seed) {
    let a = (seed * 2654435761) >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  
  function noise(seed) {
    const h = i => {
      const s = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
      return (s - Math.floor(s)) * 2 - 1;
    };
    return x => {
      const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
      return h(i) * (1 - u) + h(i + 1) * u;
    };
  }

  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const memo = new Map();
  function sample(d) {
    if (memo.has(d)) return memo.get(d);
    const out = d.split(/(?=M)/).filter(s => s.trim()).map(s => {
      probe.setAttribute('d', s);
      const len = probe.getTotalLength(), n = Math.max(3, Math.ceil(len / 3.5)), pts = [];
      for (let i = 0; i <= n; i++) {
        const q = probe.getPointAtLength((len * i) / n);
        pts.push([q.x, q.y]);
      }
      return { pts, len, closed: /z\s*$/i.test(s) };
    });
    if (memo.size > 4000) memo.clear();
    memo.set(d, out);
    return out;
  }

  const f = n => n.toFixed(1);
  function move(d, x = 0, y = 0, s = 1, rot = 0, sx = 1) {
    const co = Math.cos(rot) * s, si = Math.sin(rot) * s;
    return d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (_, a, b) => {
      a = +a * sx; b = +b;
      return f(a * co - b * si + x) + ' ' + f(a * si + b * co + y);
    });
  }
  function oval(x, y, rx, ry = rx) {
    const k = 0.552, a = rx * k, b = ry * k;
    return `M${f(x)} ${f(y - ry)} C${f(x + a)} ${f(y - ry)} ${f(x + rx)} ${f(y - b)} ${f(x + rx)} ${f(y)} ` +
      `C${f(x + rx)} ${f(y + b)} ${f(x + a)} ${f(y + ry)} ${f(x)} ${f(y + ry)} ` +
      `C${f(x - a)} ${f(y + ry)} ${f(x - rx)} ${f(y + b)} ${f(x - rx)} ${f(y)} ` +
      `C${f(x - rx)} ${f(y - b)} ${f(x - a)} ${f(y - ry)} ${f(x)} ${f(y - ry)}Z`;
  }
  const box = (x, y, w, h) => `M${f(x)} ${f(y)} L${f(x + w)} ${f(y)} L${f(x + w)} ${f(y + h)} L${f(x)} ${f(y + h)}Z`;
 
  function fluff(x, y, rx, ry, n, amp, r = () => 0.5) {
    const P = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + (r() - 0.5) * (2 / n);
      P.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry, a]);
    }
    let d = `M${f(P[0][0])} ${f(P[0][1])}`;
    P.forEach((p, i) => {
      const q = P[(i + 1) % n], a = p[2] + Math.PI / n, k = amp * (0.8 + r() * 0.5);
      d += ` Q${f((p[0] + q[0]) / 2 + Math.cos(a) * k)} ${f((p[1] + q[1]) / 2 + Math.sin(a) * k)} ${f(q[0])} ${f(q[1])}`;
    });
    return d + 'Z';
  }

 
  let grain;
  function grainTile() {
    if (grain) return grain;
    grain = document.createElement('canvas');
    grain.width = grain.height = 256;
    const g = grain.getContext('2d'), im = g.createImageData(256, 256), r = rng(7);
    for (let i = 0; i < im.data.length; i += 4) {
      const v = r();
      im.data[i] = 255; im.data[i + 1] = 246; im.data[i + 2] = 240;
      im.data[i + 3] = v > 0.55 ? (v - 0.55) * 200 : 0;
    }
    g.putImageData(im, 0, 0);
    return grain;
  }

  class Pen {
    constructor(ctx, seed = 1, variant = 0) {
      this.c = ctx; this.seed = seed; this.v = variant; this.n = 0; this.r = rng(seed);
    }
    wob(pts, amp, extra = 0) {
      const k = this.seed * 17 + this.n * 3 + extra * 101;
      const a = noise(k), b = noise(k + 1), c = noise(k + 500 + this.v * 37), d = noise(k + 700 + this.v * 41);
      return pts.map(([x, y], i) => [
        x + a(i * 0.11) * amp + c(i * 0.2) * amp * 0.4,
        y + b(i * 0.11) * amp + d(i * 0.2) * amp * 0.4
      ]);
    }
    trace(pts, close) {
      const c = this.c;
      c.beginPath();
      pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
      if (close) c.closePath();
    }
    
    line(d, o = {}) {
      const { w = 2, c = C.ink, a = 0.88, wob = 1.1, passes = 2, w1 = null } = o, g = this.c;
      for (const s of sample(d)) {
        this.n++;
        for (let k = 0; k < passes; k++) {
          const pts = this.wob(s.pts, wob * (k ? 1.7 : 1), k), N = pts.length - 1;
          const pr = noise(this.seed + this.n * 5 + k * 9), L = [], R = [];
          for (let i = 0; i <= N; i++) {
            const p = pts[Math.max(0, i - 1)], q = pts[Math.min(N, i + 1)];
            let dx = q[0] - p[0], dy = q[1] - p[1];
            const m = Math.hypot(dx, dy) || 1, t = i / N;
            const end = w1 === null ? Math.min(1, 0.35 + Math.min(t, 1 - t) * s.len / 14) : 1;
            const base = w1 === null ? w : w + (w1 - w) * t;
            const h = base * (k ? 0.45 : 1) * (0.78 + 0.34 * pr(i * 0.14)) * end * 0.5;
            dx *= h / m; dy *= h / m;
            L.push([pts[i][0] - dy, pts[i][1] + dx]);
            R.push([pts[i][0] + dy, pts[i][1] - dx]);
          }
          g.globalAlpha = a * (k ? 0.5 : 1); g.fillStyle = c;
          this.trace(L.concat(R.reverse()), true); g.fill();
        }
      }
      g.globalAlpha = 1;
      return this;
    }
    
    wash(d, color, o = {}) {
      const { a = 1, off = [2, -1.5], base = C.paper, edge = 0.2, pool = C.rose, bloom = 0.35 } = o, g = this.c;
      for (const s of sample(d)) {
        this.n++;
        const pts = this.wob(s.pts, 1);
        if (base) { this.trace(pts, true); g.fillStyle = base; g.fill(); }
        g.save();
        g.translate(off[0], off[1]);
        this.trace(pts, true);
        g.globalAlpha = a; g.fillStyle = color; g.fill();
        g.clip();
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        const size = Math.max(x1 - x0, y1 - y0), r = rng(this.seed + this.n);
        for (let i = 0; i < 4; i++) {
          const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), q = size * (0.2 + r() * 0.3);
          const gr = g.createRadialGradient(x, y, 0, x, y, q), light = i % 2;
          gr.addColorStop(0, light ? `rgba(255,255,255,${bloom})` : 'rgba(170,80,110,.13)');
          gr.addColorStop(1, light ? 'rgba(255,255,255,0)' : 'rgba(170,80,110,0)');
          g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8);
        }
        g.globalAlpha = edge * a; g.strokeStyle = pool; g.lineWidth = Math.min(7, size * 0.09);
        this.trace(pts, true); g.stroke();
        g.restore();
      }
      return this;
    }
   
    hatch(d, color, o = {}) {
      const { ang = -0.9, gap = 6, w = 1.5, a = 0.35 } = o, g = this.c;
      for (const s of sample(d)) {
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (const [x, y] of s.pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + 4;
        const co = Math.cos(ang), si = Math.sin(ang), r = rng(this.seed + this.n + 50);
        g.save(); this.trace(s.pts, true); g.clip();
        for (let t = -R; t < R; t += gap * (0.7 + r() * 0.6)) {
          const l0 = -R * (0.75 + r() * 0.25), l1 = R * (0.6 + r() * 0.4), b = (r() - 0.5) * 6;
          const mid = (l0 + l1) / 2, P = (u, v) => f(cx + u * co - v * si) + ' ' + f(cy + u * si + v * co);
          this.line(`M${P(l0, t)} Q${P(mid, t + b)} ${P(l1, t)}`, { w, c: color, a, passes: 1, wob: 0.8 });
        }
        g.restore();
      }
      return this;
    }
    shape(d, o = {}) {
      if (o.fill) this.wash(d, o.fill, o.wash);
      if (o.hatch) this.hatch(d, o.hatch, o.h);
      if (o.w !== 0) this.line(d, { w: o.w || 2, c: o.c || C.ink, wob: o.wob ?? 1.1 });
      return this;
    }
    blossom(x, y, r, rot = 0, o = {}) {
      const P = 'M0 0 C-.62 -.3 -.56 -.98 -.16 -1 L0 -.82 L.16 -1 C.56 -.98 .62 -.3 0 0Z';
      const col = o.fill || C.petal, lw = o.w || Math.max(0.9, r * 0.075);
      for (let i = 0; i < 5; i++) {
        const d = petalPath(P, x, y, r, rot + (i * Math.PI * 2) / 5);
        this.wash(d, col, { off: [r * 0.04, -r * 0.03], edge: 0.28 });
        this.line(d, { w: lw, c: o.c || C.rose, a: 0.75, wob: r * 0.035 });
      }
      for (let i = 0; i < 7; i++) {
        const a = rot + i * 0.9, q = r * (0.3 + (i % 3) * 0.06), ex = x + Math.cos(a) * q, ey = y + Math.sin(a) * q;
        this.line(`M${f(x)} ${f(y)} L${f(ex)} ${f(ey)}`, { w: lw * 0.8, c: C.rose, passes: 1, wob: 0.2, a: 0.7 });
        this.dot(ex, ey, Math.max(0.8, r * 0.055), '#e2a13f');
      }
      return this;
    }
    dot(x, y, r, c = C.ink, a = 1) {
      const g = this.c; g.globalAlpha = a; g.fillStyle = c;
      g.beginPath(); g.ellipse(x, y, r, r * 0.92, 0.3, 0, 7); g.fill(); g.globalAlpha = 1;
      return this;
    }
    text(s, x, y, size, o = {}) {
      const g = this.c;
      g.save(); g.translate(x, y); g.rotate(o.rot || 0);
      g.font = `${o.weight || 600} ${size}px "Klee One", cursive`;
      g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.fillStyle = o.c || C.ink;
      g.fillText(s, 0, 0); g.restore();
      return this;
    }
  }
  
  function petalPath(P, x, y, r, rot) {
    const co = Math.cos(rot) * r, si = Math.sin(rot) * r;
    return P.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (_, a, b) =>
      (a * co - b * si + x).toFixed(2) + ' ' + (a * si + b * co + y).toFixed(2));
  }

  function tooth(ctx, w, h) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = ctx.createPattern(grainTile(), 'repeat');
    ctx.fillRect(0, 0, w, h); ctx.restore();
  }

 
  function cel(w, h, scale, draw, { variants = 3, seed = 1, pad = 10, grain = true } = {}) {
    const frames = [];
    for (let v = 0; v < variants; v++) {
      const cv = document.createElement('canvas');
      cv.width = Math.ceil((w + pad * 2) * scale); cv.height = Math.ceil((h + pad * 2) * scale);
      const g = cv.getContext('2d');
      g.scale(scale, scale); g.translate(pad, pad);
      g.lineJoin = g.lineCap = 'round';
      draw(new Pen(g, seed, v));
      if (grain) tooth(g, cv.width, cv.height);
      frames.push(cv);
    }
    return {
      w, h, frames,
      flow(ctx, x, y, i, from, shift) {
        const im = frames[i % frames.length], full = w + pad * 2, H = h + pad * 2, a = from + pad;
        ctx.drawImage(im, 0, 0, im.width, a * scale, x - pad, y - pad, full, a);
        for (let v = a; v < H; v += 4) {
          const n = Math.min(4.6, H - v);
          ctx.drawImage(im, 0, v * scale, im.width, n * scale, x - pad + shift((v - a) / (H - a)), y - pad + v, full, n);
        }
      },
      draw(ctx, x = 0, y = 0, i = 0) {
        ctx.drawImage(frames[i % frames.length], x - pad, y - pad, w + pad * 2, h + pad * 2);
      }
    };
  }

  window.Sketch = {
    C, Pen, rng, noise, cel, tooth, move, oval, box, fluff, petalPath,
    sample, dpr: () => Math.min(2, window.devicePixelRatio || 1),
    calm: matchMedia('(prefers-reduced-motion: reduce)').matches
  };
})();
