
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
    music: [260, 200, p => {
      p.shape('M96 22 L176 14 L184 104 L104 110Z', { fill: '#fbd0d8', w: 1.9 }); p.blossom(162, 38, 12, 0.3);
      p.shape('M30 20 L122 14 L128 110 L36 114Z', { fill: '#a78bc9', hatch: '#6f5298', h: { gap: 9, a: 0.35 }, w: 2.3 });
      p.shape('M80 84 C58 70 48 58 54 46 C60 36 74 38 79 50 C82 37 98 34 103 44 C108 57 98 70 80 84Z', { fill: '#dcc8f2', c: '#5a3f80', w: 2 }); p.text('bts', 79, 58, 17, { c: '#5a3f80', rot: -0.05 });
      p.shape('M18 146 L46 104 L214 104 L242 146Z', { fill: '#efc8a4', w: 2.3 }); p.shape('M18 146 L242 146 L238 186 L22 186Z', { fill: C.wood, hatch: '#a86e4c', h: { ang: 0.02, gap: 8, a: 0.35 }, w: 2.4 });
      p.shape(box(34, 186, 22, 9), { fill: C.bark, w: 1.5 }); p.shape(box(204, 186, 22, 9), { fill: C.bark, w: 1.5 });
      p.shape(oval(116, 125, 72, 18), { fill: '#4d3348', w: 2.2, wash: { base: '#4d3348', bloom: 0.2 } }); p.line(oval(116, 125, 58, 14), { w: 1, c: '#c9a3bb', passes: 1, a: 0.6 }); p.line(oval(116, 125, 44, 10.5), { w: 1, c: '#c9a3bb', passes: 1, a: 0.6 });
      p.shape(oval(116, 125, 25, 6.5), { fill: C.petalDeep, w: 1.5 }); p.dot(116, 125, 2.2);
      p.shape(oval(212, 116, 11, 5), { fill: C.cream, w: 1.6 }); p.line('M212 114 L214 98 M213 102 C206 112 190 122 170 128', { w: 3.4, c: C.soft }); p.shape('M163 125 L174 123 L175 131 L164 133Z', { fill: C.rose, w: 1.3 });
      p.shape(oval(196, 166, 9), { fill: C.cream, w: 1.6 }); p.line('M196 166 L200 160', { w: 1.6 }); p.shape(oval(220, 166, 6), { fill: C.petal, w: 1.4 }); for (let i = 0; i < 6; i++) p.line(`M${40 + i * 9} 158 L${40 + i * 9} 175`, { w: 2, c: C.barkDark, passes: 1 });
      [[202, 76, 1], [238, 48, 0.8]].forEach(([x, y, s]) => { p.shape(oval(x, y, 8 * s, 6 * s), { fill: C.rose, w: 1.6 }); p.line(`M${x + 7 * s} ${y} L${x + 8 * s} ${y - 34 * s} C${x + 12 * s} ${y - 22 * s} ${x + 24 * s} ${y - 22 * s} ${x + 18 * s} ${y - 8 * s}`, { w: 2.6 }); });
      p.shape(oval(198, 34, 6, 4.6), { fill: '#a78bc9', w: 1.4 }); p.shape(oval(218, 29, 6, 4.6), { fill: '#a78bc9', w: 1.4 }); p.line('M203 34 L203 9 M223 29 L223 4', { w: 2 }); p.line('M203 10 L223 5', { w: 4.4 });
    }],
    matcha: [240, 200, p => {
      p.line('M104 72 L122 6', { w: 7, c: C.petalDeep, a: 1 }); p.line('M100 72 L118 5 M108 73 L126 7', { w: 1.3, passes: 1 });
      p.wash('M36 58 L46 192 L118 192 L128 58Z', '#fffdfa', { edge: 0.05 }); p.wash('M43 134 C64 144 92 126 121 136 L117 190 L47 190Z', '#fff3e2', { base: null });
      p.wash('M39 74 L125 74 L121 138 C104 124 92 158 76 140 C64 130 56 150 43 138Z', '#a9c277', { base: '#a9c277', pool: '#5f7d3c' }); p.hatch('M39 74 L125 74 L121 130 L43 130Z', '#6f8f48', { gap: 10, a: 0.35 });
      [[52, 82, -0.2], [82, 78, 0.25], [66, 104, 0.1]].forEach(([x, y, r]) => p.shape(move(box(0, 0, 20, 18), x, y, 1, r), { fill: '#d6e4b4', c: '#6f8f48', w: 1.4 }));
      p.line('M39 74 Q82 80 125 74', { w: 1.8, c: '#6f8f48' }); p.line('M36 58 L46 192 L118 192 L128 58', { w: 2.4 }); p.line(oval(82, 58, 46, 7), { w: 2 }); p.line('M52 96 L58 170', { w: 3.4, c: '#fff', passes: 1, a: 0.8 });
      p.shape(oval(178, 186, 54, 10), { fill: C.petalLight, w: 2.2 });
      p.shape('M132 178 C130 160 142 150 156 150 C170 150 182 160 180 178 C166 184 146 184 132 178Z', { fill: '#fbc3cf', w: 2 }); p.shape('M145 152 C140 142 148 136 156 142 C164 134 174 142 168 153 C160 158 152 158 145 152Z', { fill: '#e2566f', w: 1.7 }); p.line('M151 146 L152 148 M159 145 L159 147 M164 149 L164 151', { w: 1.4, c: '#ffe3b8', passes: 1 });
      p.line('M196 186 L212 92', { w: 3, c: C.bark, a: 1 }); [[199, 166, '#b7cf8e'], [203, 141, '#fffaf3'], [207, 116, '#f9b8c6']].forEach(([x, y, c]) => p.shape(oval(x, y, 15, 14), { fill: c, w: 2 }));
    }],
    window: [380, 290, p => {
      p.shape(box(40, 24, 300, 236), { fill: '#d9ebf3', w: 2.8 }); p.wash('M42 90 L338 90 L338 150 L42 150Z', '#fde3d2', { base: null, a: 0.75, edge: 0 }); p.dot(142, 122, 19, '#ffd08a'); p.line(oval(142, 122, 19), { w: 1.4, c: '#d99550' });
      p.shape('M176 142 L232 84 L254 108 L280 72 L338 128 L338 146 L176 146Z', { fill: '#cdbfdf', w: 1.6, c: C.soft }); p.wash('M268 88 L280 72 L296 87 L284 92 L278 86Z', '#fff', { base: '#fff', edge: 0 });
      p.shape(box(42, 142, 296, 116), { fill: '#a3cdd6', w: 0 }); p.line('M42 142 L338 142', { w: 1.6, c: '#4f8b9c' });
      [[72, 154, 40], [128, 152, 30], [92, 168, 52], [160, 172, 40], [76, 186, 44], [138, 192, 50], [96, 206, 60]].forEach(([x, y, l]) => p.line(`M${x} ${y} Q${x + l / 4} ${y - 5} ${x + l / 2} ${y} Q${x + l * 0.75} ${y + 4} ${x + l} ${y - 1}`, { w: 1.6, c: x % 3 ? '#4f8b9c' : '#fff', passes: 1 }));
      p.shape('M92 148 L122 147 L116 156 L98 156Z', { fill: C.rose, w: 1.5 }); p.shape('M106 146 L106 118 L124 143Z', { fill: C.white, w: 1.5 });
      p.shape('M338 132 C304 138 284 160 254 170 C232 178 214 194 200 216 C240 232 290 240 338 238Z', { fill: C.moss, hatch: C.mossDark, h: { gap: 9, a: 0.35 }, w: 2 });
      p.line('M236 226 C262 214 230 200 258 194 C290 188 262 176 288 170 C306 166 300 156 318 148', { w: 5, w1: 1.6, c: '#fbe3c4', a: 1 });
      [[284, 208, 1], [308, 200, 1.2], [300, 224, 0.9]].forEach(([x, y, s]) => { p.line(`M${x} ${y} L${x} ${y - 8}`, { w: 3, c: C.bark }); p.shape(`M${x - 10 * s} ${y - 6} L${x} ${y - 34 * s} L${x + 10 * s} ${y - 6}Z`, { fill: C.mossDark, w: 1.5 }); });
      p.wash('M42 222 C110 206 180 214 236 226 C280 234 310 238 338 236 L338 258 L42 258Z', '#f8dfbd', { base: '#f8dfbd' }); p.line('M42 220 Q70 210 98 217 Q128 206 156 215 Q188 208 212 220', { w: 4, c: '#fff' });
      p.shape(fluff(98, 244, 9, 6, 6, 3), { fill: '#f9b8c6', w: 1.3 }); p.line('M136 242 L142 246 M160 236 L165 239', { w: 1.6, c: C.soft, passes: 1 });
      p.line('M212 116 Q218 108 224 115 Q230 107 237 113 M70 122 Q76 115 81 121 Q87 114 93 119', { w: 1.7 });
      p.line('M340 40 C290 46 210 66 120 48', { w: 8, w1: 2, c: C.bark }); [[112, 50, 12], [148, 66, 10], [172, 44, 13], [216, 62, 12], [246, 44, 11], [276, 64, 13]].forEach(([x, y, q], i) => p.blossom(x, y, q, i, { fill: i % 3 ? C.petal : '#fff' }));
      p.line('M190 26 L190 258 M42 98 L338 98', { w: 7, c: '#dba98c', a: 1 }); p.line('M186 26 L186 258 M194 26 L194 258 M42 94 L338 94 M42 102 L338 102', { w: 1.4 });
      const cur = 'M22 14 C34 90 36 130 32 158 C28 200 20 236 14 262 C32 269 50 267 66 259 C62 214 56 180 54 160 C78 120 88 60 90 14Z'; for (const q of [cur, move(cur, 380, 0, 1, 0, -1)]) p.shape(q, { fill: '#fbd9df', hatch: C.petalDeep, h: { ang: 1.5, gap: 12, a: 0.45 } });
      p.shape('M28 154 L58 152 L58 164 L27 166Z', { fill: C.rose, w: 1.6 }); p.shape('M322 152 L352 154 L353 166 L322 164Z', { fill: C.rose, w: 1.6 });
      p.line('M4 14 L376 12', { w: 6, c: C.bark, a: 1 }); p.dot(4, 14, 6, C.bark); p.dot(376, 12, 6, C.bark); p.shape(box(16, 262, 348, 14), { fill: '#f3d3b8' });
    }],
    flag: [220, 330, p => {
      p.line('M46 328 L112 6', { w: 7, c: '#f7eee9', a: 1 }); p.line('M42 328 L108 6 M50 329 L116 7', { w: 1.6 }); p.dot(112, 6, 6, C.rose); p.dot(46, 326, 5.5, C.rose);
      const silk = 'M110 18 C132 2 156 40 210 16 C200 54 216 92 200 146 C168 168 138 126 82 156Z';
      p.shape(silk, { fill: '#cf4a63', hatch: '#8e2743', h: { gap: 9, a: 0.3 }, w: 2.4 });
      p.wash('M101 60 C132 40 160 82 206 56 L206 88 C164 112 134 72 95 92Z', '#fff3ec', { base: '#fff3ec' }); p.wash('M95 92 C134 72 164 112 206 88 L207 104 C164 128 134 88 92 108Z', '#f6a9bb', { base: '#f6a9bb' });
      p.blossom(150, 78, 25, 0.2); p.blossom(184, 42, 9, 0.5, { fill: '#fff' }); p.blossom(116, 128, 10, 0.9, { fill: '#fff' });
      p.line('M132 20 C126 62 138 100 126 138 M178 28 C170 66 184 106 174 148', { w: 1.5, a: 0.5 });
      [[0.62, 14], [0.8, 14]].forEach(([u, l]) => p.line(`M${112 - 66 * u} ${6 + 322 * u} L${112 - 66 * u - l * 0.2} ${6 + 322 * u + l}`, { w: 8, c: C.petalDeep, a: 1 }));
      p.line('M168 188 C184 194 194 206 194 222 M150 190 C168 198 178 212 178 228', { w: 1.8, c: C.soft, a: 0.6 });
    }],
    shoes: [180, 300, p => {
      const satin = '#f8bdc6', tie = (d, w = 8) => { p.line(d, { w: w + 2.6, c: C.ink, passes: 1, wob: 0.5, a: 0.75 }); p.line(d, { w, c: '#fbd0d8', passes: 1, wob: 0.5, a: 1 }); };
      tie('M92 22 C60 60 36 100 42 166'); tie('M90 22 C88 70 78 120 80 166'); tie('M90 22 C94 70 102 120 100 172'); tie('M90 22 C120 60 146 110 138 172');
      for (const [x, y, a] of [[60, 164, 0.07], [120, 170, -0.08]]) {
        const q = d => move(d, x, y, 1, a);
        p.shape(q('M-22 0 C-29 40 -25 86 -15 116 C-9 124 9 124 15 116 C25 86 29 40 22 0 C15 -13 -15 -13 -22 0Z'), { fill: satin, hatch: '#dc8398', h: { ang: 1.35, gap: 8, a: 0.35 }, w: 2.4 });
        p.shape(q('M-15 4 C-18 34 -10 56 0 59 C10 56 18 34 15 4 C9 -5 -9 -5 -15 4Z'), { fill: '#fff0e6', hatch: '#c98f7c', h: { gap: 6, a: 0.45 }, w: 1.9 });
        p.shape(q('M-14 112 C-8 105 8 105 14 112 C10 124 -10 124 -14 112Z'), { fill: '#fde4e8', w: 1.6 });
        p.line(q('M0 60 C-10 54 -13 64 0 61 C10 54 13 64 0 61 M0 61 L-5 71 M0 61 L5 70'), { w: 1.5, wob: 0.4 }); p.line(q('M-14 78 C-12 90 -11 98 -9 104 M14 78 C12 90 11 98 9 104'), { w: 1.2, passes: 1, a: 0.6 }); p.line(q('M-16 74 C-15 88 -13 94 -12 100'), { w: 3.4, c: '#fff', passes: 1, a: 0.75 });
      }
      p.shape('M90 24 C66 4 46 14 54 28 C60 38 78 32 90 24Z', { fill: '#fbd0d8', w: 2 }); p.shape('M90 24 C114 4 134 14 126 28 C120 38 102 32 90 24Z', { fill: '#fbd0d8', w: 2 }); p.shape(oval(90, 24, 8, 7), { fill: C.petalDeep, w: 1.8 });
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
    globe: [260, 180, p => {
      p.shape('M66 142 L194 142 L206 170 L54 170Z', { fill: C.wood, hatch: '#a86e4c', h: { ang: 0.03, gap: 8, a: 0.35 }, w: 2.3 }); p.shape(oval(130, 140, 73, 12), { fill: '#ffd98a', w: 2.1 });
      const dome = 'M64 136 C38 70 74 12 130 12 C186 12 222 70 196 136 C176 146 84 146 64 136Z';
      p.shape(dome, { fill: '#dcebf5', w: 0, wash: { pool: '#8fb3dd' } }); p.wash('M66 134 C88 114 172 114 194 134 C174 146 86 146 66 134Z', '#fff', { base: '#fff', edge: 0.08, flat: true }); p.line('M68 132 C90 114 170 114 192 132', { w: 1.5, c: '#8fb3dd' });
      p.shape(oval(78, 95, 7), { fill: '#fff', w: 1.7 }); p.shape(oval(102, 95, 7), { fill: '#fff', w: 1.7 });
      p.shape(oval(119, 94, 7), { fill: '#8fbfe6', w: 1.7 }); p.shape(oval(143, 94, 7), { fill: '#8fbfe6', w: 1.7 });
      p.shape('M162 100 C150 78 154 62 161 62 C168 64 170 82 168 99Z', { fill: '#ffe699', w: 1.7 }); p.shape('M172 99 C172 80 178 62 185 65 C190 70 184 88 178 101Z', { fill: '#ffe699', w: 1.7 });
      for (const [x, c] of [[90, '#fff'], [131, '#fff'], [170, '#ffe699']]) {
        p.shape(oval(x, 112, 19, 17), { fill: c, w: 2 }); p.dot(x - 6, 110, 2.1); p.dot(x + 6, 110, 2.1); p.dot(x - 11, 116, 3, '#f7a3ac', 0.75); p.dot(x + 11, 116, 3, '#f7a3ac', 0.75); p.line(`M${x - 4} 115 Q${x - 2} 119 ${x} 115 Q${x + 2} 119 ${x + 4} 115`, { w: 1.3, passes: 1, wob: 0.2 });
      }
      p.wash('M118 101 C122 94 140 94 144 101 L131 99Z', '#8fbfe6', { base: null, flat: true });
      [[92, 44, 3.4], [118, 30, 2.8], [150, 38, 3.6], [176, 58, 3], [78, 70, 2.8], [108, 64, 3.2], [138, 62, 2.6], [128, 80, 2.6], [96, 80, 2.2], [160, 26, 2.2]].forEach(([x, y, r]) => { p.dot(x, y, r + 0.9, '#a9c4e2'); p.dot(x, y, r, '#fff'); });
      p.line(dome, { w: 2.4 }); p.line('M74 84 C70 58 84 36 102 26', { w: 4, c: '#fff', wob: 0.6 });
      p.blossom(62, 164, 12, 0.3); p.blossom(200, 160, 9, 0.8, { fill: '#fff' });
    }],
    algos: [260, 180, p => {
      const N = { s: [34, 92], a: [92, 42], b: [94, 140], c: [160, 48], d: [156, 134], t: [222, 90] };
      const edge = (u, v, o) => p.line(`M${N[u].join(' ')} L${N[v].join(' ')}`, o), plain = { w: 2.2, c: C.soft };
      edge('s', 'a', plain); edge('a', 'b', plain); edge('a', 'c', plain); edge('b', 'd', plain); edge('c', 'd', plain);
      for (const [u, v] of [['s', 'b'], ['b', 'c'], ['c', 't']]) { edge(u, v, { w: 9, c: '#f9b8c6', a: 0.9, passes: 1 }); edge(u, v, { w: 2.8, c: C.rose }); }
      for (let i = 0; i < 4; i++) { const u = 0.2 + i * 0.12, x = 156 + 66 * u, y = 134 - 44 * u; p.line(`M${x} ${y} L${x + 4.6} ${y - 3}`, { w: 2, c: C.soft, passes: 1 }); }
      [['4', 54, 58], ['2', 56, 126], ['5', 126, 34], ['1', 118, 88], ['7', 125, 150], ['3', 198, 58]].forEach(([n, x, y]) => p.text(n, x, y, 15, { c: C.soft }));
      for (const [k, c] of [['s', '#ffd98a'], ['a', '#e3ebcd'], ['b', C.petal], ['c', C.petal], ['d', '#d9cbe8'], ['t', '#ffd98a']]) { p.shape(oval(...N[k], 15), { fill: c, w: 2.2 }); p.text(k, N[k][0], N[k][1], 17); }
      p.shape('M190 118 L198 111 L238 152 L230 160Z', { fill: '#ffd98a', w: 1.9 }); p.shape('M190 118 L184 105 L198 111Z', { fill: '#fdebd7', w: 1.6 }); p.dot(186, 107.5, 2); p.shape('M230 160 L238 152 L246 160 L238 168Z', { fill: C.petalDeep, w: 1.7 });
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
    climb: [170, 290, p => {
      p.shape('M14 14 L158 8 L152 262 L98 274 L18 264Z', { fill: '#cbbccb', hatch: '#8f7a92', h: { gap: 11, a: 0.28 }, w: 2.5 }); p.line('M16 178 L64 150 L154 172 M64 150 L70 12', { w: 1.3, a: 0.45, passes: 1 });
      for (let i = 0; i < 26; i++) p.dot(28 + (i % 5) * 28 + (Math.floor(i / 5) % 2) * 6, 30 + Math.floor(i / 5) * 42, 1.5, C.soft, 0.7);
      const hold = (d, x, y, s, r, c) => { p.shape(move(d, x, y, s, r), { fill: c, w: 1.9 }); p.dot(x, y, 2.2); };
      const a = 'M-14 2 C-15 -10 -4 -15 6 -12 C17 -9 16 4 9 10 C0 16 -12 13 -14 2Z', b = 'M-14 -8 L12 -13 L16 4 L-2 15Z', c = 'M-18 4 C-14 -9 12 -10 18 1 C14 11 -12 13 -18 4Z';
      hold(a, 40, 44, 1, 0.2, '#b9d25a'); hold(b, 132, 42, 0.95, 0.1, '#a78bc9'); hold(c, 42, 98, 0.95, -0.2, '#ee7fa4'); hold(a, 132, 106, 1.1, 1.2, '#f5c552'); hold(b, 38, 148, 0.8, 0.6, '#f5c552'); hold(a, 128, 162, 0.9, 2.4, '#b9d25a'); hold(c, 46, 204, 1.05, 0.15, '#a78bc9'); hold(a, 128, 232, 1.05, 0.6, '#e8705f'); hold(b, 42, 244, 0.7, 1.4, '#ee7fa4');
      const rope = (d, w = 7.5) => { p.line(d, { w: w + 3, w1: w + 3, c: C.ink, passes: 1, wob: 0, a: 0.85 }); p.line(d, { w, w1: w, c: '#e2566f', passes: 1, wob: 0, a: 1 }); };
      rope('M88 4 C92 50 84 100 88 146'); rope('M88 214 C82 246 106 260 100 288');
      rope('M88 146 C68 156 70 176 88 181 C108 186 108 208 88 214'); rope('M88 146 C108 156 106 176 88 181 C68 186 68 208 88 214');
      for (let i = 0; i < 9; i++) p.line(`M85 ${16 + i * 14} L91 ${20 + i * 14}`, { w: 1.4, c: '#ffd9df', passes: 1, wob: 0.3 });
      const biner = 'M72 30 C66 10 106 6 106 28 L103 58 C100 72 80 72 77 58Z'; p.line(biner, { w: 9, w1: 9, c: C.ink, passes: 1, wob: 0, a: 0.9 }); p.line(biner, { w: 5.6, w1: 5.6, c: '#ffd98a', passes: 1, wob: 0, a: 1 });
      p.blossom(148, 16, 14, 0.4); p.blossom(130, 8, 8, 0.9, { fill: '#fff' });
    }],
    snow: [180, 330, p => {
      const q = d => move(d, 94, 164, 1, 0.13), deck = 'M-31 -112 C-31 -166 31 -166 31 -112 C25 -40 25 40 31 112 C31 166 -31 166 -31 112 C-25 40 -25 -40 -31 -112Z';
      p.shape(q(deck), { fill: '#6d98d8', hatch: '#345c9e', h: { gap: 9, a: 0.3 }, w: 2.6 });
      p.wash(q('M-27 -44 C-10 -54 10 -36 27 -46 L26 46 C10 54 -10 36 -27 44Z'), '#5b4668', { base: '#5b4668', bloom: 0.2 });
      p.line(q('M-14 -84 L14 -84 L0 -108Z M-8 -88 L8 -88 L0 -101Z'), { w: 1.8, c: '#fff' }); p.line(q('M-20 92 C-8 80 -2 104 8 92 C14 86 18 90 21 94 M-20 102 C-8 90 -2 114 8 102 C14 96 18 100 21 104'), { w: 2, c: '#fff' });
      const [bx, by] = q('M0 -130').slice(1).split(' ').map(Number); p.blossom(bx, by, 14, 0.4);
      for (const [y, r] of [[-54, -0.22], [50, 0.2]]) {
        const s = d => q(move(d, 0, y, 1, r));
        p.shape(s('M-36 -13 C-36 -19 34 -19 36 -13 L36 13 C34 19 -36 19 -36 13Z'), { fill: '#f6a9bb', hatch: C.rose, h: { gap: 7, a: 0.35 }, w: 2.2 }); p.shape(s('M-40 -18 L-28 -20 L-28 20 L-40 18Z'), { fill: '#fde4e8', w: 2 });
        p.shape(s('M-16 -22 L-4 -22 L-4 22 L-16 22Z'), { fill: '#7a4a62', w: 1.8 }); p.shape(s('M12 -21 L23 -21 L23 21 L12 21Z'), { fill: '#7a4a62', w: 1.8 }); p.shape(s('M-14 -4 L-6 -4 L-6 5 L-14 5Z'), { fill: C.glow, w: 1.2 });
      }
      p.shape('M8 324 C10 308 28 306 38 310 C46 294 74 296 82 308 C94 300 112 304 116 314 C128 312 136 318 136 324Z', { fill: '#fff', c: '#8aa5c4', w: 2, wash: { pool: '#8fb3dd', base: '#fff' } });
      [[28, 70, 9], [156, 214, 10], [24, 190, 7], [164, 120, 6]].forEach(([x, y, r]) => { for (let i = 0; i < 3; i++) { const a = i * 1.047 + 0.2, u = Math.cos(a) * r, v = Math.sin(a) * r; p.line(`M${x - u} ${y - v} L${x + u} ${y + v}`, { w: 1.8, c: '#8fb3dd', passes: 1, wob: 0.3 }); } });
    }],
    room: [1180, 420, p => {
      let d = 'M0 8'; const N = 6, W = 1180 / N, bulbs = []; for (let i = 0; i < N; i++) { d += ` Q${(i + 0.5) * W} 46 ${(i + 1) * W} 8`; for (const t of [0.14, 0.38, 0.62, 0.86]) bulbs.push([(i + t) * W, 8 + 76 * t * (1 - t)]); }
      p.line(d, { w: 2, c: C.barkDark }); bulbs.forEach(([x, y], i) => { if (i % 4 === 3) return p.blossom(x, y + 3, 9, i); p.dot(x, y + 11, 13, '#ffd98a', 0.22); p.shape(box(x - 3, y, 6, 5), { fill: C.bark, w: 1.2 }); p.shape(oval(x, y + 12, 5.5, 7.5), { fill: i % 2 ? '#ffd98a' : '#fbd0d8', w: 1.5 }); });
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
      for (let y = 90; y < h - 60; y += 104) {
        const x = at(y), s = r() < 0.5 ? -1 : 1, l = (26 + r() * 34) * (w < 700 && s > 0 ? 0.45 : 1), ex = x + s * l, ey = y + 34 + r() * 26;
        p.line(`M${x} ${y} Q${x + s * l * 0.8} ${y + 4} ${ex} ${ey}`, { w: 3.4, w1: 1, c: C.bark, a: 1 });
        p.blossom(ex, ey, 11 + r() * 6, r() * 6, { fill: r() < 0.4 ? '#fff' : C.petal });
        if (r() < 0.25) p.blossom(x + s * l * 0.55, y + 12, 6 + r() * 5, r() * 6);
        else p.shape(move('M0 0 C5 -8 18 -8 24 0 C18 7 5 6 0 0Z', x, y + 20, 0.8, s > 0 ? 0.5 : 2.6), { fill: C.moss, w: 1.2 });
      }
    }, { variants: 1, seed: 78, pad: 24 });
  }
  window.Objects = { D, branch };
})();
