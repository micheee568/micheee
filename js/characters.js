
(function () {
  const { C, cel, oval, fluff, move, rng } = Sketch;
  const LOOK = {
    hair: '#85563f', hairDark: '#4f2f2a', highlight: '#d9a272', highlight2: '#b57c55',
    sweater: '#f6b3c2', knit: '#dd7f98', skirt: '#a9788b', shoe: '#8a5a4c'
  };

  const BACK = 'M116 24 C64 22 37 62 37 112 C37 150 34 190 38 222 C42 252 62 270 92 264 C84 258 82 250 84 238 L156 238 C158 250 156 258 148 264 C178 270 198 252 202 222 C206 190 203 150 203 112 C203 62 168 24 116 24Z';
  const MIDL = 'M42 126 C34 156 24 184 29 208 C34 230 54 238 72 226 C61 223 56 214 57 200 C58 176 60 150 58 126Z';
  const MIDR = 'M198 126 C206 156 216 184 211 208 C206 230 186 238 168 226 C179 223 184 214 183 200 C182 176 180 150 182 126Z';
  const FACE = 'M62 108 C61 148 84 175 120 176 C156 175 179 148 178 108 C178 70 152 46 120 46 C88 46 62 70 62 108Z';
  // two long face-framing layers falling from a soft side part, no bangs
  const LEFT = 'M106 28 C68 32 44 66 45 112 C45 138 40 158 45 174 C50 190 68 195 84 184 C75 181 71 173 72 160 C73 142 66 126 69 108 C73 82 92 64 106 28Z';
  const RIGHT = 'M104 28 C152 20 195 58 196 112 C196 138 201 158 196 174 C191 190 173 195 157 184 C166 181 170 173 169 160 C168 142 175 126 171 108 C164 78 134 66 104 28Z';
  const SWEATER = 'M88 180 C76 188 68 210 65 240 C63 254 63 264 66 272 C100 281 140 281 174 272 C177 264 177 254 175 240 C172 210 164 188 152 180 C140 188 100 188 88 180Z';
  const SLEEVE = 'M-12 -4 C-19 18 -19 42 -15 58 C-6 64 8 64 15 57 C17 38 15 14 10 -6 C4 -13 -8 -12 -12 -4Z';

  function strands(p, list, c, w, a) { list.forEach(d => p.line(d, { c, w, a, passes: 1, wob: 1 })); }

  function michelle(scale) {
    const back = cel(240, 352, scale, p => {
      p.shape(BACK, { fill: LOOK.hair, hatch: LOOK.hairDark, h: { ang: 1.5, gap: 8, a: 0.3 }, c: LOOK.hairDark, w: 2.2, wash: { base: '#b98a6e', pool: LOOK.hairDark, bloom: 0 } });
      strands(p, ['M50 200 C48 232 58 252 76 258', 'M66 214 C64 238 70 252 82 260', 'M190 200 C192 232 182 252 164 258', 'M174 214 C176 238 170 252 158 260'], LOOK.highlight, 4, 0.8);
      for (const d of [MIDL, MIDR]) p.shape(d, { fill: LOOK.hair, c: LOOK.hairDark, w: 2, wash: { base: '#b98a6e', pool: LOOK.hairDark, bloom: 0 } });
      strands(p, ['M46 140 C40 168 34 190 38 208 C42 220 50 226 60 226', 'M53 146 C50 176 46 196 50 212', 'M194 140 C200 168 206 190 202 208 C198 220 190 226 180 226', 'M187 146 C190 176 194 196 190 212'], LOOK.highlight, 4, 0.8);
    }, { seed: 11 });

    const body = cel(240, 352, scale, p => {
      for (const x of [101, 139]) {
        p.shape(`M${x - 8} 300 L${x - 7} 340 L${x + 8} 340 L${x + 8} 300Z`, { fill: C.skin, w: 1.8 });
        p.shape(`M${x - 9} 320 L${x - 8} 341 L${x + 9} 341 L${x + 9} 320Z`, { fill: C.white, w: 1.6 });
        p.shape(`M${x - 12} 344 C${x - 13} 332 ${x + 12} 332 ${x + 13} 344 C${x + 12} 352 ${x - 12} 352 ${x - 12} 344Z`, { fill: LOOK.shoe, w: 1.9 });
      }
      const skirt = 'M74 266 C68 284 62 298 57 308 C96 319 146 319 184 308 C179 296 173 282 167 266Z';
      p.shape(skirt, { fill: LOOK.skirt, hatch: '#7c4f64', h: { ang: 1.4, gap: 8, a: 0.4 } });
      ['M92 278 L82 312', 'M112 280 L108 315', 'M130 280 L134 315', 'M150 277 L160 312'].forEach(d => p.line(d, { w: 1.2, passes: 1 }));
      p.shape(SWEATER, { fill: LOOK.sweater, hatch: LOOK.knit, h: { ang: 1.3, gap: 7, a: 0.3 } });
      for (let x = 72; x < 172; x += 7) p.line(`M${x} 264 L${x} 274`, { w: 1.1, c: LOOK.knit, passes: 1 });
      p.line('M67 262 C100 270 140 270 174 262', { w: 1.3 });
      p.shape('M96 178 C104 192 136 192 144 178 C150 186 144 199 120 200 C96 199 90 186 96 178Z', { fill: LOOK.sweater, w: 1.7 });
      p.blossom(120, 230, 13, 0.3, { fill: C.white });
    }, { seed: 12 });

    const arm = cel(60, 110, scale, p => {
      p.shape(oval(30, 91, 8.5, 9), { fill: C.skin, w: 1.8 });
      p.shape(move(SLEEVE, 30, 26), { fill: LOOK.sweater, hatch: LOOK.knit, h: { ang: 1.4, gap: 7, a: 0.3 } });
      p.line('M16 76 C24 81 38 81 45 75', { w: 1.2 });
    }, { seed: 13 });

    const head = cel(240, 352, scale, p => {
      p.shape(FACE, { fill: C.skin, w: 2, wash: { edge: 0.1 } });
      for (const x of [82, 158]) {
        p.dot(x, 148, 11, '#f7a3ac', 0.38);
        [-5, 0, 5].forEach(k => p.line(`M${x + k + 2} 143 L${x + k - 2} 152`, { w: 1.3, c: C.rose, a: 0.55, passes: 1, wob: 0.3 }));
      }
      p.line('M118 142 Q120 144 122 142', { w: 1.6, c: '#c98672', passes: 1, wob: 0.2 });
      p.line('M86 102 Q95 97 104 101', { w: 2, c: LOOK.hair, wob: 0.4 });
      p.line('M137 101 Q146 97 155 102', { w: 2, c: LOOK.hair, wob: 0.4 });
      for (const d of [LEFT, RIGHT])
        p.shape(d, { fill: LOOK.hair, c: LOOK.hairDark, w: 2, wash: { base: '#b98a6e', pool: LOOK.hairDark, bloom: 0 } });
      strands(p, ['M98 42 C70 58 56 86 56 118 C56 146 50 160 55 172 C58 182 66 186 74 184', 'M92 58 C74 74 63 94 63 120 C64 140 62 156 65 172',
        'M122 38 C160 46 183 80 185 118 C185 146 191 160 186 172 C183 182 175 186 167 184', 'M134 52 C160 66 175 90 178 120 C177 140 179 156 176 172'], LOOK.highlight, 4.6, 0.8);
      strands(p, ['M100 36 C66 48 51 80 51 116', 'M116 32 C164 36 189 74 190 116', 'M126 46 C156 58 171 84 176 104', 'M86 70 C70 88 66 100 65 116'], LOOK.highlight2, 3.4, 0.8);
      strands(p, ['M106 30 C84 44 72 60 66 80', 'M106 30 C130 46 150 56 164 76'], LOOK.hairDark, 1.6, 0.8);
      p.blossom(176, 74, 15, 0.2, { fill: '#fff' });
      p.blossom(191, 90, 8, 0.8, { fill: C.petal });
    }, { seed: 14 });

    const smile = cel(240, 352, scale, p => p.line('M111 152 Q120 162 129 152', { w: 2, wob: 0.4 }), { seed: 17 });
    const grin = cel(240, 352, scale, p => {
      p.shape('M108 150 Q120 155 132 150 C131 168 109 168 108 150Z', { fill: '#b5485f', w: 1.9, wob: 0.4 });
      p.wash('M113 161 Q120 156 127 161 Q120 167 113 161Z', '#f59aa6', { base: null, off: [0, 0] });
    }, { seed: 18 });
    const hello = cel(70, 120, scale, p => {
      p.shape('M25 88 C22 96 22 104 25 110 C27 115 31 114 31 109 C32 117 37 118 38 110 C40 116 45 114 44 107 C48 110 51 106 48 101 C46 96 44 92 42 87Z', { fill: C.skin, w: 1.7, wob: 0.5 });
      p.shape('M26 92 C18 90 14 95 17 99 C20 102 24 101 27 98Z', { fill: C.skin, w: 1.6, wob: 0.4 });
      p.shape(move(SLEEVE, 34, 26), { fill: LOOK.sweater, hatch: LOOK.knit, h: { ang: 1.4, gap: 7, a: 0.3 } }); p.line('M20 76 C28 81 42 81 49 75', { w: 1.2 });
    }, { seed: 19 });
    const eyes = cel(240, 352, scale, p => {
      for (const [x, s] of [[95, -1], [145, 1]]) {
        p.wash(oval(x, 125, 9.5, 13), '#4a2a28', { base: '#4a2a28', off: [0, 0], edge: 0 });
        p.wash(oval(x, 131, 6, 6), '#94594a', { base: null, off: [0, 0], a: 0.8, edge: 0 });
        p.line(`M${x - 11 * s * -1 * -1} 117 Q${x} 107 ${x + 12 * s} 118 L${x + 15 * s} 114`, { w: 2.6, c: LOOK.hairDark, wob: 0.4 });
        p.dot(x - 3, 120, 3.6, '#fff'); p.dot(x + 3.5, 131, 1.9, '#fff');
      }
    }, { seed: 15, grain: false });
    const shut = cel(240, 352, scale, p => {
      p.line('M84 125 Q95 134 106 125', { w: 2.6, c: LOOK.hairDark, wob: 0.4 });
      p.line('M134 125 Q145 134 156 125', { w: 2.6, c: LOOK.hairDark, wob: 0.4 });
    }, { seed: 16 });

    function limb(ctx, x, y, a, i, flip) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(flip, 1); arm.draw(ctx, -30, -26, i); ctx.restore();
    }
    return function draw(ctx, i, o) {
      const breathe = Math.sin(o.t * 2.1) * 1.8, lean = Math.sin(o.t * 0.95) * 0.028 + o.gx * 0.012;
      const turn = Math.sin(o.t * 0.95 - 0.7) * 0.035 + o.gx * 0.04 + o.tilt, squash = 1 - Math.sin(o.t * 2.1) * 0.006 + o.hop * 0.03;
      const drift = u => (Math.sin(o.t * 1.5 - u * 2.2) * 5 + Math.sin(o.t * 0.95 - 1.5) * 4) * u * u - o.gx * 2 * u;
      ctx.save();
      ctx.translate(120, 350); ctx.transform(1, 0, -lean, squash, 0, 0); ctx.translate(-120, -350);
      ctx.save(); ctx.translate(120, 180); ctx.rotate(turn * 0.8); ctx.translate(-120, -180); back.flow(ctx, 0, breathe, i, 110, drift); ctx.restore();
      body.draw(ctx, 0, 0, i);
      limb(ctx, 79, 198 + breathe * 0.5, 0.24 + Math.sin(o.t * 1.9) * 0.09 + o.hop * 0.5, i, 1);
      if (o.wave < 0.02) limb(ctx, 161, 198 + breathe * 0.5, -0.24 + Math.sin(o.t * 1.9 + 0.8) * 0.09 - o.hop * 0.5, i, -1);
      ctx.save(); ctx.translate(120, 180); ctx.rotate(turn); ctx.translate(-120, -180 + breathe);
      head.draw(ctx, 0, 0, i);
      (o.blink || o.joy ? shut : eyes).draw(ctx, o.gx * 3.5, o.gy * 2.5, i);
      (o.grin ? grin : smile).draw(ctx, o.gx * 1.6, o.gy, i);
      ctx.restore();
      if (o.wave >= 0.02) {
        ctx.save(); ctx.translate(165, 200); ctx.rotate(-0.24 - o.wave * (2.12 + Math.sin(o.t * 10) * 0.3)); ctx.scale(-1.16, 1.16); hello.draw(ctx, -34, -26, i); ctx.restore();
      }
      ctx.restore();
    };
  }

  function dog(scale) {
    const FUR = { fill: C.white, hatch: '#e3c9cf', h: { ang: 1, gap: 11, a: 0.35, w: 1.3 }, w: 2, wash: { pool: '#c99aa8', edge: 0.18 } };
    const tail = cel(60, 60, scale, p => p.shape(fluff(30, 26, 14, 18, 8, 9, rng(4)), FUR), { seed: 21 });
    const body = cel(160, 150, scale, p => {
      p.shape(fluff(80, 106, 37, 33, 13, 9, rng(5)), FUR);
      for (const x of [65, 95]) {
        p.shape(fluff(x, 136, 12, 8, 7, 5, rng(6)), FUR);
        p.line(`M${x - 3} 138 L${x - 3} 143 M${x + 3} 138 L${x + 3} 143`, { w: 1.2, passes: 1, wob: 0.2 });
      }
      ['M70 102 Q75 108 80 102', 'M84 112 Q89 118 94 112', 'M66 116 Q70 121 75 117'].forEach(d => p.line(d, { w: 1.2, c: C.soft, passes: 1, a: 0.6 }));
    }, { seed: 22 });
    const face = open => cel(160, 150, scale, p => {
      p.shape(fluff(80, 54, 34, 28, 13, 9, rng(8)), FUR);
      p.shape(fluff(43, 56, 10, 19, 8, 6, rng(9)), { ...FUR, fill: '#fdeee6' });
      p.shape(fluff(117, 56, 10, 19, 8, 6, rng(10)), { ...FUR, fill: '#fdeee6' });
      p.shape(fluff(80, 28, 15, 8, 7, 7, rng(12)), { ...FUR, hatch: null, w: 1.6 });
      if (open) for (const x of [66, 94]) { p.dot(x, 55, 5, '#46292c'); p.dot(x - 1.4, 53, 1.7, '#fff'); }
      else { p.line('M60 55 Q66 60 72 55 M88 55 Q94 60 100 55', { w: 2.2, wob: 0.3 }); }
      p.dot(57, 66, 6, '#f7a3ac', 0.45); p.dot(103, 66, 6, '#f7a3ac', 0.45);
      p.shape('M80 76 C74 78 74 88 80 88 C86 88 86 78 80 76Z', { fill: '#f3909f', w: 1.4 });
      p.line('M70 72 Q75 79 80 73 Q85 79 90 72', { w: 1.9, wob: 0.3 });
      p.wash(oval(80, 65, 5.5, 4), '#46292c', { base: '#46292c', off: [0, 0], edge: 0 }); p.dot(78.5, 63.6, 1.2, '#fff');
      p.line('M58 87 C70 95 90 95 102 87', { w: 4.5, c: C.rose, wob: 0.6 });
      p.shape(oval(80, 97, 5.5), { fill: C.glow, w: 1.4 });
    }, { seed: 23 });
    const open = face(true), shut = face(false);
    const side = cel(180, 150, scale, p => {
      p.shape(fluff(92, 92, 45, 27, 14, 9, rng(15)), FUR);
      ['M70 88 Q75 94 80 88', 'M92 98 Q97 104 102 98', 'M78 104 Q83 109 88 104'].forEach(d => p.line(d, { w: 1.2, c: C.soft, passes: 1, a: 0.6 }));
    }, { seed: 24 });
    const leg = cel(40, 50, scale, p => p.shape('M12 4 C10 18 10 28 11 35 C13 43 28 43 30 36 C29 26 29 14 28 4Z', FUR), { seed: 25 });
    return function draw(ctx, i, o) {
      if (o.walk) {
        const st = o.step, bob = Math.abs(Math.sin(st)) * 3.2;
        const foot = (x, ph) => { ctx.save(); ctx.translate(x, 108 - bob * 0.5); ctx.rotate(Math.sin(st + ph) * 0.42); leg.draw(ctx, -20, -4 - Math.max(0, Math.cos(st + ph)) * 4, i); ctx.restore(); };
        ctx.save(); if (o.dir < 0) { ctx.translate(160, 0); ctx.scale(-1, 1); } ctx.translate(-12, 0);
        foot(72, Math.PI); foot(124, 0);
        ctx.save(); ctx.translate(50, 84 - bob); ctx.rotate(-0.55 + Math.sin(o.t * 13) * 0.28); tail.draw(ctx, -30, -46, i); ctx.restore();
        side.draw(ctx, 0, -bob, i); foot(60, 0); foot(112, Math.PI);
        ctx.save(); ctx.translate(132, 84 - bob); ctx.rotate(0.05 + Math.sin(st * 2) * 0.03); ctx.translate(-80, -90); (o.blink ? shut : open).draw(ctx, 0, 0, i); ctx.restore();
        ctx.restore(); return;
      }
      const wag = Math.sin(o.t * (o.happy ? 20 : 5)) * (o.happy ? 0.55 : 0.2);
      ctx.save(); ctx.translate(114, 122); ctx.rotate(0.75 + wag); tail.draw(ctx, -30, -46, i); ctx.restore();
      body.draw(ctx, 0, 0, i);
      ctx.save(); ctx.translate(80, 90); ctx.rotate(Math.sin(o.t * 0.9) * 0.035 + o.gx * 0.05 + (o.happy ? Math.sin(o.t * 8) * 0.06 : 0)); ctx.translate(-80, -90);
      (o.blink || o.happy ? shut : open).draw(ctx, 0, Math.sin(o.t * 2.4) * 0.8, i);
      ctx.restore();
    };
  }

  function sleepingDog(scale) {
    const FUR = { fill: C.white, hatch: '#d9bccb', h: { ang: 1, gap: 10, a: 0.4, w: 1.3 }, w: 2, wash: { pool: '#a77a98', edge: 0.22 } };
    return cel(190, 110, scale, p => {
      p.shape(fluff(108, 66, 62, 33, 16, 10, rng(31)), FUR);
      p.shape(fluff(160, 84, 22, 13, 9, 7, rng(32)), FUR);
      p.shape(fluff(52, 72, 32, 25, 12, 8, rng(33)), FUR);
      p.shape(fluff(78, 66, 10, 18, 8, 6, rng(34)), { ...FUR, fill: '#fbe6e4' });
      p.line('M34 72 Q40 77 46 72 M54 73 Q59 78 65 73', { w: 2.2, wob: 0.3 });
      p.dot(47, 80, 4.2, '#46292c'); p.dot(33, 83, 5.5, '#f7a3ac', 0.5); p.dot(65, 84, 5.5, '#f7a3ac', 0.5);
      p.line('M41 87 Q44 90 47 86 Q50 90 53 87', { w: 1.6, wob: 0.2 });
    }, { seed: 35 });
  }
  window.Characters = { michelle, dog, sleepingDog };
})();
