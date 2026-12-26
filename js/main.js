(function () {
  const { C, Pen, cel, rng, calm, dpr, tooth } = Sketch, { D, branch } = Objects;
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
  document.documentElement.classList.toggle('calm', calm);
  const now = () => performance.now() / 1000, live = new Set(), seen = new Map();
  const io = new IntersectionObserver(es => es.forEach(e => { const it = seen.get(e.target); if (e.isIntersecting) { it.enter && it.enter(); live.add(it); if (calm) requestAnimationFrame(ms => frame(ms)); } else live.delete(it); }), { rootMargin: '80px' });
  const watch = (el, it) => { seen.set(el, it); io.observe(el); };

  const cels = {};
  function mount(el) {
    const name = el.dataset.draw, [w, h, fn] = D[name], cv = document.createElement('canvas'), pad = 10;
    cv.setAttribute('aria-hidden', 'true'); el.append(cv);
    const k = dpr() * (name === 'room' ? 1.15 : name === 'petal' ? 1 : 1.25); let last = -1, off = Math.floor(Math.random() * 3), g;
    cv.style.aspectRatio = `${w + pad * 2} / ${h + pad * 2}`;
    watch(el, {
      enter() { if (g) return; const c = (cels[name] ||= cel(w, h, k, fn, { variants: name === 'room' ? 2 : 3, seed: name.length * 7 + 3, pad })); cv.width = c.frames[0].width; cv.height = c.frames[0].height; g = cv.getContext('2d'); this.draw(0); },
      draw(t) { const i = Math.floor(t * 3.2) + off; if (i === last || !g) return; last = i; g.clearRect(0, 0, cv.width, cv.height); const f = cels[name].frames; g.drawImage(f[i % f.length], 0, 0); }
    });
  }

  let boxSeed = 100;
  function paper(el) {
    const cv = document.createElement('canvas'), seed = boxSeed++, kind = el.dataset.box; cv.className = 'boxart'; cv.setAttribute('aria-hidden', 'true'); el.prepend(cv);
    new ResizeObserver(() => {
      const w = el.offsetWidth, h = el.offsetHeight, k = dpr(); if (!w) return;
      cv.width = (w + 28) * k; cv.height = (h + 28) * k; cv.style.width = w + 28 + 'px'; cv.style.height = h + 28 + 'px';
      const g = cv.getContext('2d'); g.scale(k, k); g.translate(14, 14); const p = new Pen(g, seed);
      const d = kind === 'nav' ? `M14 1 L${w - 12} 3 C${w + 3} 6 ${w + 3} ${h - 5} ${w - 14} ${h - 1} L12 ${h} C-3 ${h - 6} -2 6 14 1Z` : `M2 3 L${w * 0.5} 0 L${w - 1} 4 L${w - 3} ${h - 2} L${w * 0.4} ${h} L0 ${h - 3}Z`;
      if (kind !== 'nav') { g.globalAlpha = 0.16; g.fillStyle = '#8d4b68'; g.save(); g.translate(5, 7); g.beginPath(); g.rect(2, 3, w - 3, h - 4); g.fill(); g.restore(); g.globalAlpha = 1; }
      p.wash(d, '#fffaf5', { base: '#fffaf5', edge: 0.1, off: [0, 0] });
      if (kind === 'note') for (let y = 70; y < h - 14; y += 30) p.line(`M16 ${y} L${w - 16} ${y + 1}`, { w: 1, c: C.petalDeep, a: 0.32, passes: 1 });
      if (kind === 'page') for (let x = 16; x < w - 8; x += 19) { p.dot(x, 12, 3.6, '#e9b9c4'); p.line(`M${x} 12 C${x - 5} -2 ${x + 6} -8 ${x + 4} 6`, { w: 1.6, passes: 1 }); }
      p.line(d, { w: 2, wob: 1.8 });
      if (kind === 'note') { p.blossom(w - 16, h - 14, 17, 0.4); p.blossom(w - 42, h - 6, 10, 0.9, { fill: '#fff' }); p.wash(`M${w / 2 - 44} -9 L${w / 2 + 42} -12 L${w / 2 + 45} 12 L${w / 2 - 41} 15Z`, C.petalDeep, { base: null, a: 0.7 }); }
      tooth(g, cv.width, cv.height);
    }).observe(el);
  }

  const relabel = [];
  function title(el) {
    let text = el.textContent; const light = el.classList.contains('light');
    el.innerHTML = `<span>${text}</span>`; const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); el.append(cv);
    let frames, start = 0, done = false, last = -1, P = 18;
    function build() {
      const w = el.offsetWidth, h = el.offsetHeight, k = dpr(); if (!w) { frames = null; return; } const fs = parseFloat(getComputedStyle(el).fontSize), font = `400 ${fs}px ${getComputedStyle(el).fontFamily}`;
      cv.style.cssText = `left:${-P}px;top:${-P}px;width:${w + P * 2}px;height:${h + P * 2}px;max-width:none`; cv.width = (w + P * 2) * k; cv.height = (h + P * 2) * k;
      const m = document.createElement('canvas').getContext('2d'); m.font = font;
      frames = [0, 1, 2].map(v => {
        const mask = document.createElement('canvas'); mask.width = cv.width; mask.height = cv.height; const out = mask.cloneNode(); const g = mask.getContext('2d'), o = out.getContext('2d');
        for (const c of [g, o]) { c.scale(k, k); c.translate(P, P); c.font = font; c.textBaseline = 'middle'; c.lineJoin = 'round'; }
        const each = (c, fn) => { const r = rng(text.length * 5 + 1), rv = rng(v + 20); [...text].forEach((ch, i) => { const x = m.measureText(text.slice(0, i)).width, cw = m.measureText(ch).width; c.save(); c.translate(x + cw / 2, h * 0.53 + (r() - 0.5) * fs * 0.07 + (rv() - 0.5) * 1.1); c.rotate((r() - 0.5) * 0.12 + (rv() - 0.5) * 0.012); c.textAlign = 'center'; fn(ch, c); c.restore(); }); };
        each(g, (ch, c) => { c.fillStyle = light ? '#ffe3e6' : '#f6a9bb'; c.fillText(ch, 0, 0); });
        g.globalCompositeOperation = 'source-atop';
        const p = new Pen(g, 9, v); p.hatch(`M-10 -10 L${w + 10} -10 L${w + 10} ${h + 10} L-10 ${h + 10}Z`, light ? '#f19bb0' : '#d4577a', { ang: -0.95, gap: 5, w: 2.2, a: 0.6 });
        each(o, (ch, c) => { c.fillStyle = light ? '#8a5782' : '#fff8f3'; c.fillText(ch, 0, 0); });
        o.drawImage(mask, -P + 2.5, -P - 2, w + P * 2, h + P * 2);
        each(o, (ch, c) => { c.strokeStyle = light ? '#fff6ee' : C.ink; c.lineWidth = Math.max(1.6, fs * 0.022); c.strokeText(ch, 0, 0); c.globalAlpha = 0.4; c.lineWidth *= 0.6; c.strokeText(ch, 1.6, 1.1); });
        tooth(o, out.width, out.height); return out;
      });
      last = -1;
    }
    build(); let w0 = innerWidth; addEventListener('resize', () => { if (innerWidth !== w0) { w0 = innerWidth; build(); this_.draw(now()); } });
    const this_ = {
      enter() { if (!start) start = now() + 0.15; if (calm) this.draw(start + 9); },
      draw(t) {
        if (!frames) return;
        const u = calm ? 1 : Math.max(0, Math.min(1, (t - start) / 1.3)), i = calm ? 0 : Math.floor(t * 3.5) % 3; if (done && i === last) return; last = i; done = u === 1;
        const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height); g.save(); g.beginPath(); const X = cv.width * u * 1.15; g.moveTo(0, 0); g.lineTo(X, 0); g.lineTo(X - cv.height * 0.35, cv.height); g.lineTo(0, cv.height); g.clip(); g.drawImage(frames[i], 0, 0); g.restore();
      }
    };
    watch(el, this_);
    relabel.push(() => { text = el.firstElementChild.textContent; build(); start = now(); done = false; if (calm) this_.draw(now()); });
  }

  const twig = (() => {
    const wrap = $('.branch'), cv = $('#branch'), g = cv.getContext('2d'), items = $$('.branch li'); let art, flower, w, h, x, ys, grown = 0, pops = items.map(() => 0);
    function layout() {
      w = wrap.clientWidth; h = wrap.clientHeight; const k = dpr() > 1.5 ? 1.5 : dpr(); x = innerWidth < 820 ? 30 : w / 2;
      cv.width = w * k; cv.height = h * k; cv.style.width = w + 'px'; cv.style.height = h + 'px'; g.setTransform(k, 0, 0, k, 0, 0);
      ys = items.map(li => li.offsetTop + li.parentNode.offsetTop + 34); art = branch(w, h, x, ys, k); flower ||= cel(90, 90, 1.6 * dpr(), D.flower[2], { seed: 4 }); this.dirty = true;
    }
    return { layout, dirty: true, draw(t, dt) {
      const r = wrap.getBoundingClientRect(), to = calm ? h : Math.max(grown, Math.min(h, innerHeight * 0.78 - r.top)); grown += (to - grown) * (calm ? 1 : Math.min(1, 0.09 * dt)); if (h - grown < 1) grown = h;
      g.clearRect(0, 0, w, h); g.save(); g.beginPath(); g.rect(0, 0, w, grown); g.clip(); art.draw(g); g.restore();
      ys.forEach((y, i) => { if (grown < y) return; items[i].classList.add('bloom'); pops[i] = calm ? 1 : Math.min(1, pops[i] + 0.022 * dt);
        const u = pops[i], s = (1 - Math.pow(1 - u, 3)) * (1 + Math.sin(u * Math.PI) * 0.25) * (innerWidth < 820 ? 0.62 : 0.85);
        g.save(); g.translate(x, y); g.rotate((1 - u) * -2 + Math.sin(t * 0.9 + i) * 0.06); g.scale(s, s); flower.draw(g, -45, -45, calm ? 0 : Math.floor(t * 3)); g.restore(); });
    } };
  })();

  function lines() {
    const wrap = $('.line'), cv = $('#string'), k = dpr(), W = wrap.clientWidth, H = wrap.clientHeight, g = cv.getContext('2d');
    cv.width = (W + 80) * k; cv.height = H * k; cv.style.width = W + 80 + 'px'; cv.style.height = H + 'px'; cv.style.left = '-40px'; g.scale(k, k); g.translate(40, 0);
    const p = new Pen(g, 55), rows = {}; $$('.page', wrap).forEach(b => (rows[Math.round(b.offsetTop / 80)] ||= []).push(b));
    const list = []; Object.values(rows).flat().sort((a, b) => a.offsetTop - b.offsetTop).forEach(b => { const r = list.find(r => Math.abs(r[0].offsetTop - b.offsetTop) < 70); r ? r.push(b) : list.push([b]); });
    list.forEach(r => {
      r.sort((a, b) => a.offsetLeft - b.offsetLeft); const pts = r.map(b => [b.offsetLeft + b.offsetWidth / 2, b.offsetTop - 12]); let d = `M-40 ${pts[0][1] - 34} Q${pts[0][0] / 2} ${pts[0][1] - 8} ${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) d += ` Q${(pts[i][0] + pts[i - 1][0]) / 2} ${Math.max(pts[i][1], pts[i - 1][1]) + 12} ${pts[i][0]} ${pts[i][1]}`;
      const l = pts.at(-1); d += ` Q${(l[0] + W + 40) / 2} ${l[1] - 6} ${W + 40} ${l[1] - 34}`; p.line(d, { w: 2.6, c: C.bark });
      pts.forEach(([x, y], i) => { p.shape(`M${x - 6} ${y - 14} L${x + 5} ${y - 14} L${x + 7} ${y + 24} L${x - 7} ${y + 24}Z`, { fill: C.wood, w: 1.7 }); p.line(`M${x - 7} ${y + 3} L${x + 7} ${y + 3}`, { w: 2 }); if (i) { const q = (x + pts[i - 1][0]) / 2, z = (y + pts[i - 1][1]) / 2 + 7; p.blossom(q, z, 12, i); p.blossom(q + 17, z + 2, 8, i + 1, { fill: '#fff' }); } });
    });
    tooth(g, cv.width, cv.height);
    const desk = $('.desk'); $$('.plank', desk).forEach(e => e.remove()); const done = [];
    $$('button:not(.view)', desk).filter(b => getComputedStyle(b).position !== 'absolute').forEach(b => {
      const i = $('i', b), y = b.offsetTop + i.offsetTop + i.offsetHeight; if (done.some(v => Math.abs(v - y) < 40)) return; done.push(y);
      const w = desk.clientWidth, c = cel(w, 30, k, p => { p.shape(`M4 2 L${w - 6} 0 L${w - 1} 21 L0 23Z`, { fill: '#e2b48e', hatch: '#a86e4c', h: { ang: 0.01, gap: 6, a: 0.4 }, w: 2.4 }); }, { variants: 1, seed: 90, pad: 4 }).frames[0];
      c.className = 'plank'; c.style.cssText = `top:${y - 15}px;left:-4px;width:${w + 8}px`; c.setAttribute('aria-hidden', 'true'); desk.append(c);
    });
  }

  function layout() { Scene.hero.layout(); Scene.dusk.layout(); twig.layout(); lines(); }
  function wire() {
    const hint = $('#hint'); let said = hint.textContent; const say = s => { said = s; hint.textContent = I18n.t(s); };
    $('#poke-tree').onclick = () => { Scene.hero.shake(); say('petal shower! now try the house.'); };
    $('#poke-house').onclick = e => { const on = Scene.hero.light(); e.currentTarget.setAttribute('aria-pressed', on); say(on ? 'someone put the kettle on.' : 'good morning again!'); };
    $('#poke-michelle').onclick = () => { Scene.hero.wave(now(), true); say('hello, hello!'); };
    $('#poke-dog').onclick = () => { Scene.hero.pet(now()); say('best friend made.'); };
    $('#poke-michelle').onpointerenter = () => Scene.hero.wave(now());
    $$('[data-open]').forEach(b => (b.onclick = () => { $('#' + b.dataset.open).showModal(); const r = b.getBoundingClientRect(); Petals.burst(r.left + r.width / 2, r.top + r.height / 3, 12, 60); }));
    $$('dialog').forEach(d => (d.onclick = e => { if (e.target === d || e.target.closest('.close')) d.close(); }));
    const lamps = $$('.lanterns button');
    const speak = async l => {
      if (!(await I18n.set(l))) return;
      lamps.forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === I18n.lang)); say(said);
      relabel.forEach(f => f()); layout(); if (calm) frame(performance.now());
    };
    lamps.forEach(b => (b.onclick = () => { speak(b.dataset.lang); const r = b.getBoundingClientRect(); Petals.burst(r.left + 20, r.top + 50, 10, 50); }));
    if (I18n.saved !== 'en') speak(I18n.saved);
    new IntersectionObserver(([e]) => $('.lanterns').classList.toggle('tucked', !e.isIntersecting), { rootMargin: '-30% 0px 0px' }).observe($('#home'));
    const links = $$('nav a'), spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => { const on = a.hash === '#' + e.target.id; a.classList.toggle('here', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); }), { rootMargin: '-45% 0px -50%' });
    $$('main section').forEach(s => spy.observe(s));
    let timer; const again = () => { clearTimeout(timer); timer = setTimeout(() => { layout(); if (calm) frame(performance.now()); }, 180); };
    addEventListener('resize', again); const ro = new ResizeObserver(again); ['.desk', '.branch', '.line'].forEach(q => ro.observe($(q)));
  }

  let prev = 0;
  function frame(ms) {
    const t = ms / 1000, dt = Math.min(3, (ms - prev) / 16.7 || 1); prev = ms;
    live.forEach(it => it.draw(t, dt)); if (!calm) Petals.step(t, dt);
  }
  function start() {
    $$('[data-draw]').forEach(mount); $$('[data-box]').forEach(paper); $$('[data-title]').forEach(title); I18n.collect(); watch($('#script'), Lettering.mount($('#script'))); layout(); wire();
    watch(Scene.hero.el, Scene.hero); watch(Scene.dusk.el, Scene.dusk); watch($('.branch'), twig);
    if (calm) { // a still picture: redraw only when something is poked or scrolled into view
      const still = () => requestAnimationFrame(() => frame(performance.now())); setTimeout(still, 80); addEventListener('scroll', still, { passive: true }); addEventListener('click', () => { still(); setTimeout(still, 60); });
    } else (function loop(ms) { if (!document.hidden) frame(ms); requestAnimationFrame(loop); })(performance.now());
  }
  const fonts = ['400 40px "Cherry Bomb One"', '700 20px Gaegu', '600 20px "Klee One"'].map(f => document.fonts.load(f, 'michelle'));
  fonts.push(document.fonts.load('600 20px "Klee One"', '読み書き∑λ∫'), document.fonts.load('400 40px "Cherry Bomb One"', 'ミシェル・ヤン'));
  Promise.race([Promise.allSettled(fonts), new Promise(r => setTimeout(r, 2500))]).then(start);
})();
