
(function () {
  const { C, cel, oval, box, move, fluff, rng } = Sketch;
  const D = {
    books: [240, 200, p => {
      p.shape('M34 196 L34 168 L200 166 L202 194Z', { fill: '#c98aa0', hatch: '#8d4b68', h: { a: 0.3 } }); p.line('M52 168 L52 195 M184 167 L184 194', { w: 1.5 });
      p.shape('M48 167 L46 140 L190 137 L192 165Z', { fill: '#b7c79a', hatch: C.mossDark, h: { a: 0.35 } }); p.line('M66 141 L67 166', { w: 1.5 });
      p.shape('M40 139 L40 112 L186 110 L188 136Z', { fill: '#f6d3a8', hatch: '#c98f5c', h: { a: 0.3 } });
      p.text('math', 114, 125, 17); p.text('cs', 120, 152, 17); p.text('cornell', 118, 181, 17, { c: '#fff8f3' });
      p.shape('M66 100 L118 82 L170 98 L120 116Z', { fill: '#7a4a62' }); p.shape('M92 106 L92 90 C104 82 134 82 146 89 L146 105 L120 115Z', { fill: '#90597a', w: 1.8 });
      p.shape('M58 82 L118 60 L180 80 L120 102Z', { fill: '#7a4a62', hatch: '#4d2a42', h: { a: 0.4 }, w: 2.2 });
      p.line('M118 81 C140 82 164 86 166 92 L166 112', { w: 1.8, c: '#e2a13f' }); p.shape('M161 110 L171 110 L174 128 L159 128Z', { fill: C.glow, w: 1.4 });
      p.blossom(70, 104, 14, 0.3);
    }],
    laptop: [260, 200, p => {
      p.shape('M44 44 C44 38 48 36 54 36 L206 34 C212 34 216 38 216 44 L218 150 L42 152Z', { fill: '#f3d3da', w: 2.4 });
      p.shape('M56 48 L204 46 L206 140 L55 141Z', { fill: '#6b4560', w: 1.7, wash: { base: '#6b4560' } });
      const cols = ['#ffd98a', '#f9c9d4', '#c4d6a4', '#fff0dc'];
      [[68, 44, 0], [80, 60, 1], [80, 38, 2], [94, 66, 3], [80, 30, 1], [68, 22, 0]].forEach(([x, l, c], i) => { p.line(`M${x} ${62 + i * 13} L${x + l} ${62 + i * 13}`, { w: 3.4, c: cols[c], passes: 1 }); if (i % 2) p.line(`M${x + l + 8} ${62 + i * 13} L${x + l + 30} ${62 + i * 13}`, { w: 3.4, c: cols[(c + 1) % 4], passes: 1 }); });
      p.blossom(180, 118, 15, 0.2);
      p.shape('M42 152 L218 150 L246 186 C246 194 240 196 234 196 L26 197 C18 197 14 194 15 187Z', { fill: '#fbe6ea', w: 2.4 });
      for (let r = 0; r < 3; r++) for (let k = 0; k < 11; k++) p.line(`M${50 - r * 6 + k * (14.4 + r)} ${159 + r * 8} L${59 - r * 6 + k * (14.4 + r)} ${159 + r * 8}`, { w: 4, c: '#c593a4', passes: 1, a: 0.8, wob: 0.4 });
      p.line('M104 184 L156 184 L160 194 M104 184 L100 194', { w: 1.5 });
    }],
    notebook: [220, 200, p => {
      p.shape('M28 192 L44 66 L186 74 L176 199Z', { fill: '#fffaf3' }); p.shape('M24 186 L40 60 L182 68 L172 193Z', { fill: '#f7bfcb', hatch: C.rose, h: { gap: 9, a: 0.25 }, w: 2.4 });
      p.shape('M66 92 L152 97 L148 140 L61 134Z', { fill: C.white, w: 1.7 }); p.text('class', 107, 108, 17, { rot: 0.06 }); p.text('notes', 105, 125, 17, { rot: 0.06 });
      for (let i = 0; i < 8; i++) p.line(`M${50 - i * 2} ${72 + i * 14.5} C${28 - i * 2} ${66 + i * 14.5} ${26 - i * 2} ${82 + i * 14.5} ${46 - i * 2} ${78 + i * 14.5}`, { w: 2 });
      p.text('∑', 80, 164, 24, { c: '#a13c60' }); p.text('λ', 110, 167, 22, { c: '#a13c60' }); p.text('∫', 138, 168, 24, { c: '#a13c60' });
      p.shape('M196 60 L206 66 L166 174 L152 187 L154 168Z', { fill: '#ffd98a' }); p.line('M154 168 L166 174', { w: 1.5 }); p.shape('M196 60 L200 49 L210 54 L206 66Z', { fill: C.petalDeep, w: 1.7 });
    }],
    teacup: [220, 200, p => {
      p.shape(oval(104, 186, 82, 12), { fill: '#fde4e8', w: 2.2 });
      p.shape('M160 116 C202 104 206 160 148 164 L152 152 C184 150 184 122 158 128Z', { fill: C.white, w: 2 });
      p.shape('M44 96 C44 146 62 180 86 184 L124 184 C148 180 164 146 164 96Z', { fill: '#fff', hatch: C.petalDeep, h: { gap: 13, a: 0.25 }, w: 2.5 });
      p.shape(oval(104, 96, 60, 13), { fill: '#d9a77f', w: 2.2 }); p.blossom(92, 95, 9, 0.4);
      p.blossom(86, 142, 17, 0.1); p.blossom(124, 152, 11, 0.7); p.blossom(134, 128, 7, 0.2);
      ['M84 74 C72 58 98 48 86 28', 'M106 72 C94 52 122 42 108 18', 'M128 75 C118 60 140 52 130 34'].forEach(d => p.line(d, { w: 2.2, c: C.soft, a: 0.55, wob: 2 }));
    }],
    yomikaki: [260, 180, p => {
      p.shape('M20 148 L24 50 L130 60 L236 48 L242 148 L132 160Z', { fill: '#c98aa0' });
      p.shape('M130 58 C100 36 60 36 30 46 L28 140 C60 130 100 132 130 152Z', { fill: C.white }); p.shape('M130 58 C160 36 200 36 230 44 L234 138 C200 130 160 132 130 152Z', { fill: '#fff8f0' });
      p.wash(box(48, 58, 34, 33), C.petalLight, { base: null }); p.text('読', 66, 74, 29); p.text('み', 104, 78, 27); p.text('書', 160, 78, 28); p.text('き', 202, 74, 27);
      for (let i = 0; i < 3; i++) { p.line(`M44 ${102 + i * 10} Q80 ${98 + i * 10} 116 ${110 + i * 10}`, { w: 1.6, c: C.soft, passes: 1 }); p.line(`M146 ${110 + i * 10} Q180 ${98 + i * 10} 218 ${101 + i * 10}`, { w: 1.6, c: C.soft, passes: 1 }); }
      p.shape('M184 45 L198 43 L199 74 L192 66 L186 75Z', { fill: C.rose, w: 1.5 }); p.blossom(30, 30, 13, 0.4); p.blossom(228, 164, 11, 0.9);
    }],
    harbor: [260, 180, p => {
      p.line('M36 36 Q46 24 56 36 Q66 24 76 34', { w: 1.8 }); p.shape(oval(206, 38, 18), { fill: '#ffdca0', c: '#d99550', w: 1.6 });
      p.shape('M20 126 L26 70 L46 70 L52 126Z', { fill: C.white }); p.wash('M24 100 L48 100 L50 114 L22 114Z', C.petalDeep, { base: null }); p.shape(box(25, 55, 22, 15), { fill: C.glow, w: 1.6 }); p.shape('M22 56 L36 42 L50 56Z', { fill: C.rose, w: 1.7 });
      p.shape('M112 96 L114 64 L172 64 L174 96Z', { fill: '#fff4e4' }); p.shape(box(124, 73, 16, 14), { fill: '#bcd9dc', w: 1.6 }); p.shape(box(148, 73, 16, 14), { fill: '#bcd9dc', w: 1.6 }); p.shape('M106 65 L112 55 L176 55 L182 65Z', { fill: C.petalDeep, w: 1.9 });
      p.line('M142 55 L142 26', { w: 2.2 }); p.shape('M143 27 L166 34 L143 42Z', { fill: C.rose, w: 1.5 });
      p.shape('M80 94 L214 92 C208 118 196 132 184 138 L104 138 C92 130 84 114 80 94Z', { fill: '#d98f73', hatch: '#985345', h: { ang: 0.05, gap: 10, a: 0.4 }, w: 2.3 });
      for (let r = 0; r < 3; r++) { const y = 126 + r * 15, o = r * 12; let d = `M4 ${y}`; for (let x = 4; x < 246; x += 28) d += ` Q${x + 8 + o * 0.3} ${y - 12} ${x + 28} ${y}`; p.wash(d + ` L256 176 L4 176Z`, ['#b9dbe0', '#a3cdd6', '#8fbfcc'][r], { base: null, a: 0.85, pool: '#4f8b9c' }); p.line(d, { w: 1.9, c: '#4f8b9c' }); }
    }],
    catstronaut: [260, 180, p => {
      for (let i = 0; i < 15; i++) { const x = 14 + p.r() * 232, y = 10 + p.r() * 156, r = 2 + p.r() * 4; p.line(`M${x - r} ${y} L${x + r} ${y} M${x} ${y - r} L${x} ${y + r}`, { w: 1.4, c: '#d99550', passes: 1, wob: 0.3 }); }
      p.shape(oval(214, 44, 17), { fill: '#d9bfe0', w: 1.8 }); p.line('M190 52 C196 62 238 40 238 32', { w: 2 });
      p.shape('M88 166 C86 138 104 128 130 128 C156 128 174 138 172 166Z', { fill: C.white, w: 2.2 }); p.shape(box(114, 146, 32, 15), { fill: C.petal, w: 1.5 }); p.dot(122, 153, 2.6, C.rose); p.dot(134, 153, 2.6, '#e2a13f');
      p.shape(oval(130, 80, 62, 57), { fill: '#eaf4f4', w: 2.4 });
      p.shape('M88 90 C86 74 88 58 92 40 L112 54 C124 50 136 50 148 54 L168 40 C172 58 174 74 172 90 C168 116 150 124 130 124 C110 124 92 116 88 90Z', { fill: '#f7c79a', hatch: '#cf8b58', h: { gap: 10, a: 0.3 }, w: 2.1 });
      p.line('M130 54 L130 66 M121 56 L122 65 M139 56 L138 65', { w: 2.2, c: '#b8713f' });
      for (const x of [112, 148]) { p.dot(x, 86, 6, '#46292c'); p.dot(x - 2, 83, 2, '#fff'); p.dot(x + (x < 130 ? -8 : 8), 99, 6, '#f7a3ac', 0.55); }
      p.shape('M126 94 L134 94 L130 98Z', { fill: C.rose, w: 1.2 }); p.line('M120 101 Q125 107 130 100 Q135 107 140 101', { w: 1.7, wob: 0.3 }); p.line('M96 92 L80 89 M97 98 L82 101 M164 92 L180 89 M163 98 L178 101', { w: 1.3, passes: 1 });
      p.line('M84 58 C90 44 98 36 108 32', { w: 4, c: '#fff', wob: 0.6 }); p.shape('M92 126 C110 138 150 138 168 126 L170 136 C150 146 110 146 90 136Z', { fill: C.petalDeep, w: 1.7 });
    }],
    anagrams: [260, 180, p => {
      const T = [['O', 28, 70, -0.12, '#fff0dc'], ['C', 72, 58, 0.08, C.petalLight], ['A', 118, 66, -0.05, '#e3ebcd'], ['M', 164, 56, 0.1, '#fff0dc'], ['L', 208, 68, -0.08, C.petalLight]];
      T.forEach(([l, x, y, r, c]) => { p.shape(move(box(-21, -23, 46, 48), x + 3, y + 5, 1, r), { fill: '#d9a77f', w: 1.7 }); p.shape(move(box(-22, -24, 44, 46), x, y, 1, r), { fill: c, w: 2.1 }); p.text(l, x, y, 30, { rot: r }); });
      p.shape('M20 134 L238 132 L246 156 L14 158Z', { fill: C.wood, hatch: '#8c5140', h: { ang: 0.04, gap: 8, a: 0.4 }, w: 2.2 });
      p.line('M118 100 C120 112 140 112 142 122', { w: 1.8, c: C.rose }); p.line('M135 117 L143 124 L148 114', { w: 1.8, c: C.rose }); p.blossom(226, 122, 12, 0.4); p.blossom(32, 124, 10, 0.4);
    }],
    room: [1100, 330, p => {
      
      p.shape(box(400, 24, 300, 236), { fill: '#e7eef0', w: 2.8 });
      p.wash('M402 200 C470 170 560 190 698 168 L698 258 L402 258Z', '#cdd6a8', { base: null }); p.line('M700 60 C640 70 560 90 480 74', { w: 9, w1: 2, c: C.bark });
      const r = rng(5); for (let i = 0; i < 26; i++) p.blossom(470 + r() * 218, 40 + r() * 62, 9 + r() * 9, i, { fill: i % 3 ? C.petal : '#fff' });
      p.line('M550 26 L550 258 M402 142 L698 142', { w: 7, c: '#dba98c', a: 1 }); p.line('M546 26 L546 258 M554 26 L554 258 M402 138 L698 138 M402 146 L698 146', { w: 1.5 });
      const cur = 'M384 14 C392 90 390 170 372 262 C396 268 420 262 440 254 C436 180 452 90 476 14Z'; p.shape(cur, { fill: '#fbd9df', hatch: C.petalDeep, h: { ang: 1.5, gap: 13, a: 0.45 } }); p.shape(move(cur, 1100, 0, 1, 0, -1), { fill: '#fbd9df', hatch: C.petalDeep, h: { ang: 1.5, gap: 13, a: 0.45 } });
      p.line('M360 14 L740 12', { w: 6, c: C.bark, a: 1 }); p.shape(box(378, 260, 344, 13), { fill: '#f3d3b8' });
      
      p.line('M150 40 L185 14 L220 40', { w: 1.6 }); p.shape(box(120, 40, 130, 100), { fill: C.wood }); p.shape(box(132, 51, 106, 78), { fill: C.white, w: 1.6 });
      p.shape('M140 124 L172 80 L186 94 L196 84 L230 124Z', { fill: '#d9bfe0', w: 1.6 }); p.wash('M161 96 L172 80 L186 94 L178 97Z', '#fff', { base: '#fff', edge: 0 }); p.dot(214, 68, 7, C.petalDeep);
      p.shape(box(276, 76, 70, 84), { fill: '#f0b9c4' }); p.shape(box(285, 85, 52, 66), { fill: C.white, w: 1.5 }); p.shape(fluff(311, 118, 15, 14, 10, 5, rng(2)), { fill: C.white, w: 1.5 }); p.dot(306, 116, 1.9); p.dot(316, 116, 1.9); p.dot(311, 121, 1.9);
      p.shape(box(60, 208, 280, 13), { fill: C.wood }); p.shape('M84 208 L80 176 L116 176 L112 208Z', { fill: '#d98f73' });
      for (let i = 0; i < 7; i++) p.shape(move('M0 0 C4 -9 18 -9 24 0 C18 8 4 6 0 0Z', 98, 176, 1, -0.2 - i * 0.44), { fill: C.moss, w: 1.4 });
      [[150, 22, 58, '#c98aa0'], [174, 17, 66, '#b7c79a'], [193, 24, 52, '#f6d3a8'], [219, 16, 62, '#d9bfe0']].forEach(([x, w, h, c]) => { p.shape(box(x, 208 - h, w, h), { fill: c, w: 1.8 }); p.line(`M${x + 3} ${220 - h} L${x + w - 3} ${220 - h}`, { w: 1.4, passes: 1 }); });
      p.shape('M268 208 C262 184 272 178 272 166 L296 166 C296 178 306 184 300 208Z', { fill: '#cfe0e0' }); p.line('M284 168 C282 140 296 128 304 104 M288 140 C278 128 272 122 268 112', { w: 2.4, c: C.bark }); [[304, 104], [268, 112], [294, 128], [282, 148]].forEach(([x, y], i) => p.blossom(x, y, 10, i));
      
      [[820, 62, 34, '#ffe3b8'], [908, 104, 42, '#fbd0d8'], [1006, 60, 36, '#fff0dc']].forEach(([x, y, R, c]) => { p.line(`M${x} 0 L${x} ${y - R}`, { w: 1.6 }); p.shape(oval(x, y, R, R * 0.92), { fill: c, w: 2.1 }); [-0.5, 0, 0.5].forEach(k => p.line(`M${x - R * 0.86} ${y + k * R} Q${x} ${y + k * R + 7} ${x + R * 0.86} ${y + k * R}`, { w: 1.1, c: C.petalDeep, passes: 1 })); p.shape(box(x - 9, y + R * 0.88, 18, 6), { fill: C.bark, w: 1.4 }); });
      p.shape(box(790, 176, 104, 84), { fill: '#f6d3a8', w: 2 }); p.text('come', 842, 204, 23, { rot: -0.03 }); p.text('sit a while', 842, 232, 18, { rot: -0.03 }); p.dot(842, 183, 3.5, C.rose);
      p.shape(oval(984, 210, 40), { fill: C.white, w: 2.6 }); p.line('M984 210 L984 184 M984 210 L1003 218', { w: 2.4 }); [[984, 178], [1016, 210], [984, 242], [952, 210]].forEach(([x, y]) => p.dot(x, y, 2.4)); p.blossom(1016, 176, 13, 0.4);
    }],
    lantern: [60, 78, p => lantern(p, '#fff0e2', C.petalDeep)],
    lanternLit: [60, 78, p => lantern(p, '#ffd486', '#e08a4a')],
    petal: [26, 26, p => { p.shape(Sketch.petalPath('M0 .95 C-.72 .5 -.72 -.6 -.2 -.95 L0 -.7 L.2 -.95 C.72 -.6 .72 .5 0 .95Z', 13, 13, 12, 0.35), { fill: C.petal, c: C.rose, w: 1.5, wob: 0.5 }); }],
    flower: [90, 90, p => p.blossom(45, 45, 38, 0.25)]
  };

 
  function lantern(p, fill, rib) {
    p.line('M30 -8 L30 8', { w: 1.8 }); p.shape(box(20, 8, 20, 6), { fill: C.bark, w: 1.4 });
    p.shape('M20 14 C2 20 0 52 20 60 L40 60 C60 52 58 20 40 14Z', { fill, w: 2.2 });
    p.line('M9 26 Q30 31 51 26 M6 48 Q30 53 54 48', { w: 1.1, c: rib, passes: 1, a: 0.7 });
    p.shape(box(20, 60, 20, 5), { fill: C.bark, w: 1.4 }); p.line('M30 65 L30 76 M27 66 L26 74 M33 66 L34 74', { w: 1.5, c: C.rose, passes: 1 });
  }
  function branch(w, h, x, nodes, scale) {
    let d = `M${x + 60} -20 C${x + 30} 10 ${x} 30 ${x} 80`, y = 80, k = 0;
    const at = v => { if (v < 80) return x; const u = (v - 80) / 150, t = u % 1; return x + (Math.floor(u) % 2 ? 1 : -1) * 72 * t * (1 - t); };
    while (y < h - 40) { const s = k++ % 2 ? 1 : -1, n = Math.min(h - 20, y + 150); d += ` C${x + s * 24} ${y + 50} ${x + s * 24} ${n - 50} ${x} ${n}`; y = n; }
    return cel(w, h, scale, p => {
      const r = rng(77);
      p.line(d, { w: 11, w1: 3, c: C.bark, a: 1, wob: 2 }); p.line(d, { w: 1.8, c: C.barkDark, wob: 3.5 });
      for (let y = 90; y < h - 60; y += 62) {
        const x = at(y), s = r() < 0.5 ? -1 : 1, l = (26 + r() * 34) * (w < 700 && s > 0 ? 0.45 : 1), ex = x + s * l, ey = y + 34 + r() * 26;
        p.line(`M${x} ${y} Q${x + s * l * 0.8} ${y + 4} ${ex} ${ey}`, { w: 3.4, w1: 1, c: C.bark, a: 1 });
        p.blossom(ex, ey, 8 + r() * 7, r() * 6, { fill: r() < 0.4 ? '#fff' : C.petal });
        if (r() < 0.6) p.blossom(x + s * l * 0.55, y + 12, 6 + r() * 5, r() * 6);
        else p.shape(move('M0 0 C5 -8 18 -8 24 0 C18 7 5 6 0 0Z', x, y + 20, 0.8, s > 0 ? 0.5 : 2.6), { fill: C.moss, w: 1.2 });
      }
    }, { variants: 1, seed: 78, pad: 24 });
  }
  window.Objects = { D, branch };
})();
