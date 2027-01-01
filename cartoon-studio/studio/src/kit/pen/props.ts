// Hand props and creature cards of the penicillin story, all flat ink-and-fill drawings in the same style as the cast.
import { Pen, INK } from "./toon";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
/** one smooth closed (or open) canvas path: fill, then one confident ink line */
export const shape = (p: Pen, fill: string | null, ol: number, path: (g: G) => void, ink = INK) => { const g = p.g; g.beginPath(); path(g); if (fill) { g.fillStyle = fill; g.fill(); } if (ol) { g.strokeStyle = ink; g.lineWidth = ol; g.lineJoin = g.lineCap = "round"; g.stroke(); } };
const clipTo = (p: Pen, path: (g: G) => void, fn: () => void) => { const g = p.g; g.save(); g.beginPath(); path(g); g.clip(); fn(); g.restore(); };
const SIL = "#d3dce6", SIL_D = "#a3b1c4", GOLD = "#ffc52e", GOLD_L = "#ffe48a", GOLD_D = "#e59a1c";
export const num = (p: Pen, s: string, x: number, y: number, size: number, col: string, ol = 0) => { const g = p.g; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${size}px Impact`; g.lineJoin = "round"; if (ol) { g.lineWidth = ol; g.strokeStyle = INK; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); };

/** a spoon from the side, 1200 x 460: bowl left, handle right; fill 0 = empty, 1 = heaped; its handle's grip is at (930, 214) */
export const fxSpoon = (p: Pen, fill: number) => {
  shape(p, SIL, 16, (g) => { g.moveTo(470, 226); g.bezierCurveTo(600, 170, 760, 212, 930, 196); g.bezierCurveTo(1060, 180, 1180, 160, 1180, 206); g.bezierCurveTo(1180, 256, 1050, 236, 930, 236); g.bezierCurveTo(760, 246, 610, 224, 470, 276); g.closePath(); });
  const heap = (g: G) => { g.moveTo(52, 236); g.bezierCurveTo(90, 236 - 120 * fill, 170, 236 - 210 * fill, 268, 236 - 212 * fill); g.bezierCurveTo(370, 236 - 210 * fill, 440, 236 - 120 * fill, 480, 236); g.closePath(); };
  if (fill > 0.05) { shape(p, GOLD, 15, heap); clipTo(p, heap, () => { shape(p, GOLD_D, 0, (g) => g.ellipse(400, 250, 210, 210 * fill, 0.2, 0, TAU)); shape(p, GOLD, 0, (g) => g.ellipse(220, 236, 224, 210 * fill, 0, 0, TAU)); shape(p, GOLD_L, 0, (g) => g.ellipse(190, 236 - 120 * fill, 62, 34 * fill, -0.5, 0, TAU)); }); shape(p, null, 15, heap); }
  const bowl = (g: G) => { g.moveTo(30, 230); g.bezierCurveTo(40, 350, 150, 420, 270, 420); g.bezierCurveTo(400, 420, 490, 340, 506, 230); g.closePath(); };
  shape(p, SIL, 0, bowl); clipTo(p, bowl, () => { shape(p, SIL_D, 0, (g) => g.ellipse(330, 420, 270, 110, -0.25, 0, TAU)); shape(p, "#ffffff", 0, (g) => g.ellipse(120, 290, 20, 48, 0.5, 0, TAU)); }); shape(p, null, 16, bowl);
};
/** the precious jar, wrapped in a cloth with a bow; a golden drop on its tag. 520 x 640 */
export const fxJar = (p: Pen) => {
  const body = (g: G) => { g.moveTo(120, 230); g.bezierCurveTo(40, 290, 44, 580, 90, 604); g.bezierCurveTo(180, 626, 340, 626, 430, 604); g.bezierCurveTo(476, 580, 480, 290, 400, 230); g.closePath(); };
  shape(p, "#5fb8d6", 0, body); clipTo(p, body, () => { shape(p, "#3f93b8", 0, (g) => g.ellipse(470, 460, 130, 240, 0, 0, TAU)); for (const x of [150, 370]) shape(p, null, 8, (g) => { g.moveTo(x + (x < 260 ? 40 : -40), 230); g.quadraticCurveTo(x, 330, x, 440); }, "#2f7a9c"); }); shape(p, null, 17, body);
  shape(p, "#7fd0ea", 16, (g) => { g.moveTo(170, 200); g.quadraticCurveTo(90, 120, 110, 60); g.quadraticCurveTo(160, 100, 190, 40); g.quadraticCurveTo(230, 90, 260, 30); g.quadraticCurveTo(290, 90, 330, 40); g.quadraticCurveTo(360, 100, 410, 60); g.quadraticCurveTo(430, 120, 350, 200); g.closePath(); });
  for (const s of [-1, 1]) shape(p, "#e2453c", 13, (g) => { g.moveTo(260, 218); g.bezierCurveTo(260 + s * 60, 140, 260 + s * 170, 160, 260 + s * 160, 222); g.bezierCurveTo(260 + s * 170, 290, 260 + s * 60, 290, 260, 218); });
  shape(p, "#c8322c", 13, (g) => g.ellipse(260, 220, 34, 32, 0, 0, TAU));
  shape(p, "#fffaf0", 14, (g) => g.arc(260, 440, 96, 0, TAU)); shape(p, GOLD, 12, (g) => { g.moveTo(260, 366); g.bezierCurveTo(286, 416, 316, 440, 316, 466); g.arc(260, 466, 56, 0, Math.PI); g.bezierCurveTo(204, 440, 234, 416, 260, 366); });
};
/** fever thermometer, 240 x 900; v 0..1 */
export const fxThermo = (p: Pen, v: number) => {
  shape(p, "#fdfdfb", 17, (g) => { g.moveTo(76, 90); g.arc(120, 90, 44, Math.PI, 0); g.lineTo(164, 690); g.arc(120, 770, 92, -1.05, Math.PI + 1.05); g.closePath(); });
  const c = v > 0.6 ? "#f0402f" : v > 0.35 ? "#ff8a2a" : "#3f9fdc"; shape(p, c, 0, (g) => g.arc(120, 770, 62, 0, TAU)); shape(p, c, 0, (g) => { const y = 690 - 570 * v; g.roundRect(100, y, 40, 770 - y, 20); });
  shape(p, "#ffffff", 0, (g) => g.ellipse(94, 748, 13, 20, 0.5, 0, TAU)); for (let i = 0; i < 7; i++) p.stroke([[164, 140 + i * 82], [i % 2 ? 140 : 128, 140 + i * 82]], 9);
};
/** medicine bottles that did not help, 220 x 320 */
export const fxCure = (p: Pen, k: number) => {
  const c = ["#8c5ab8", "#2fa58a", "#e2653c", "#3f7fd0", "#c24a78"][k % 5]; shape(p, "#c9a06a", 11, (g) => g.roundRect(82, 12, 56, 50, 10)); shape(p, c, 13, (g) => { g.moveTo(84, 60); g.lineTo(136, 60); g.lineTo(136, 92); g.quadraticCurveTo(196, 106, 196, 156); g.lineTo(196, 280); g.quadraticCurveTo(196, 306, 170, 306); g.lineTo(50, 306); g.quadraticCurveTo(24, 306, 24, 280); g.lineTo(24, 156); g.quadraticCurveTo(24, 106, 84, 92); g.closePath(); });
  shape(p, "#fff8e8", 9, (g) => g.rect(46, 164, 128, 96)); p.stroke([[86, 186], [134, 238]], 15, "#e2453c"); p.stroke([[134, 186], [86, 238]], 15, "#e2453c");
};
/** hanging drip bottle, 340 x 560; gold 0..1 = penicillin mixed in. Its mouth (open top) is at (170, 70) */
export const fxDrip = (p: Pen, gold: number) => {
  const b = (g: G) => { g.moveTo(112, 70); g.lineTo(228, 70); g.lineTo(228, 120); g.quadraticCurveTo(306, 140, 306, 210); g.lineTo(306, 400); g.quadraticCurveTo(306, 470, 210, 484); g.lineTo(196, 540); g.lineTo(144, 540); g.lineTo(130, 484); g.quadraticCurveTo(34, 470, 34, 400); g.lineTo(34, 210); g.quadraticCurveTo(34, 140, 112, 120); g.closePath(); };
  shape(p, "#e6f5fb", 0, b); clipTo(p, b, () => { shape(p, "#a9dcf0", 0, (g) => g.rect(0, 210, 340, 400)); if (gold > 0) shape(p, GOLD, 0, (g) => g.rect(0, 540 - 330 * gold, 340, 400)); shape(p, "#ffffff", 0, (g) => g.roundRect(62, 190, 24, 190, 12)); }); shape(p, null, 15, b);
  shape(p, "#c3ccd4", 13, (g) => g.roundRect(92, 48, 156, 34, 14));
};
/** 1940s delivery van facing right, 1500 x 940; the cab window is a hole, so the driver stands behind the card */
export const fxVan = (p: Pen, spin: number) => {
  const g = p.g, body = (q: G) => { q.moveTo(90, 720); q.lineTo(70, 260); q.quadraticCurveTo(70, 130, 200, 126); q.lineTo(900, 126); q.quadraticCurveTo(1010, 130, 1060, 230); q.lineTo(1140, 420); q.quadraticCurveTo(1390, 430, 1420, 560); q.lineTo(1430, 720); q.closePath(); };
  shape(p, "#2f9e8f", 0, body); clipTo(p, body, () => { shape(p, "#fff3d6", 0, (q) => q.rect(0, 100, 1500, 260)); shape(p, "#23806f", 0, (q) => q.rect(0, 640, 1500, 200)); shape(p, "#e2453c", 0, (q) => q.rect(0, 360, 1500, 26)); }); shape(p, null, 20, body);
  g.save(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.moveTo(800, 190); g.lineTo(930, 190); g.quadraticCurveTo(985, 196, 1010, 250); g.lineTo(1070, 400); g.lineTo(800, 400); g.closePath(); g.fill(); g.restore();
  shape(p, null, 16, (q) => { q.moveTo(800, 190); q.lineTo(930, 190); q.quadraticCurveTo(985, 196, 1010, 250); q.lineTo(1070, 400); q.lineTo(800, 400); q.closePath(); });
  p.stroke([[770, 170], [770, 700]], 10); p.stroke([[790, 470], [850, 470]], 14);
  // a pill as the company's sign
  g.save(); g.translate(420, 470); g.rotate(-0.5); shape(p, "#ffffff", 0, (q) => q.roundRect(-150, -62, 300, 124, 62)); clipTo(p, (q) => q.roundRect(-150, -62, 300, 124, 62), () => shape(p, "#ffb62e", 0, (q) => q.rect(0, -80, 200, 160))); shape(p, null, 15, (q) => q.roundRect(-150, -62, 300, 124, 62)); p.stroke([[0, -60], [0, 60]], 12); g.restore();
  shape(p, "#ffe88a", 13, (q) => q.ellipse(1384, 560, 34, 44, 0, 0, TAU)); shape(p, "#c3ccd4", 13, (q) => q.roundRect(1300, 700, 170, 46, 20)); shape(p, "#c3ccd4", 13, (q) => q.roundRect(40, 700, 130, 46, 20));
  for (const x of [350, 1150]) { shape(p, "#1c5f55", 16, (q) => { q.arc(x, 730, 172, Math.PI, 0); q.closePath(); }); shape(p, "#3a3348", 16, (q) => q.arc(x, 760, 134, 0, TAU)); shape(p, "#f4efe2", 12, (q) => q.arc(x, 760, 76, 0, TAU)); for (let i = 0; i < 5; i++) { const a = spin * TAU + (i * TAU) / 5; p.stroke([[x + 26 * Math.cos(a), 760 + 26 * Math.sin(a)], [x + 60 * Math.cos(a), 760 + 60 * Math.sin(a)]], 11); } shape(p, "#c3ccd4", 9, (q) => q.arc(x, 760, 20, 0, TAU)); }
};
/** smooth scalloped blob outline round (x, y) */
const fluff = (x: number, y: number, r: number, n: number, d: number, sq = 1) => (g: G) => { for (let i = 0; i <= 240; i++) { const a = (i / 240) * TAU, q = r + d * Math.abs(Math.sin((a * n) / 2)); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * sq); } g.closePath(); };
type Mood = "smug" | "happy" | "sad" | "wow" | "proud";
const face = (p: Pen, x: number, y: number, k: number, m: Mood) => {
  const w = 15 * k;
  for (const s of [-1, 1]) { const ex = x + s * 62 * k; if (m === "proud") p.arc(ex, y + 10 * k, 34 * k, 28 * k, 200, 340, w); else { shape(p, "#fff", w * 0.8, (g) => g.ellipse(ex, y, 40 * k, (m === "wow" ? 52 : 44) * k, 0, 0, TAU)); shape(p, INK, 0, (g) => g.arc(ex + (m === "smug" ? 10 : 0) * k, y + (m === "sad" ? 12 : 2) * k, (m === "wow" ? 13 : 20) * k, 0, TAU)); if (m !== "wow") shape(p, "#fff", 0, (g) => g.arc(ex - 6 * k, y - 8 * k, 7 * k, 0, TAU)); }
    if (m === "smug") p.stroke([[ex - 40 * k, y - 34 * k], [ex + 40 * k, y - 34 * k]], w * 1.1); if (m === "sad") p.stroke([[ex - s * 34 * k, y - 76 * k], [ex + s * 34 * k, y - 60 * k]], w); }
  const my = y + 92 * k;
  if (m === "happy" || m === "proud") { const lips = (g: G) => { g.moveTo(x - 58 * k, my - 14 * k); g.quadraticCurveTo(x, my, x + 58 * k, my - 14 * k); g.quadraticCurveTo(x + 46 * k, my + 56 * k, x, my + 58 * k); g.quadraticCurveTo(x - 46 * k, my + 56 * k, x - 58 * k, my - 14 * k); g.closePath(); }; shape(p, "#5a1e28", 0, lips); clipTo(p, lips, () => shape(p, "#e86e78", 0, (g) => g.ellipse(x, my + 58 * k, 34 * k, 26 * k, 0, 0, TAU))); shape(p, null, w * 0.85, lips); }
  else if (m === "smug") p.arc(x + 8 * k, my - 14 * k, 40 * k, 22 * k, 10, 160, w); else if (m === "sad") p.arc(x, my + 26 * k, 38 * k, 24 * k, 200, 340, w); else shape(p, "#5a1e28", w * 0.8, (g) => g.ellipse(x, my + 8 * k, 26 * k, 34 * k, 0, 0, TAU));
};
/** a petri dish with a living mould colony, 600 x 600 */
export const fxDish = (p: Pen, k: number, m: Mood) => {
  const c = ["#5fb878", "#5a9fd8", "#e88ab0"][k % 3], d = ["#3f9058", "#3f78b0", "#c2608a"][k % 3];
  shape(p, "#eef7fb", 18, (g) => g.arc(300, 300, 280, 0, TAU)); shape(p, "#ffe9b8", 11, (g) => g.arc(300, 300, 240, 0, TAU));
  const f = fluff(300, 306, 158, [14, 11, 17][k % 3], 24); shape(p, "#ffffff", 0, fluff(300, 306, 178, [14, 11, 17][k % 3], 26)); shape(p, c, 0, f); clipTo(p, f, () => shape(p, d, 0, (g) => { g.ellipse(400, 420, 160, 120, -0.6, 0, TAU); })); shape(p, null, 13, f);
  for (const [x, y, r] of [[120, 190, 20], [470, 170, 26], [130, 420, 24]]) shape(p, c, 9, (g) => g.arc(x, y, r, 0, TAU)); face(p, 300, 280, 0.92, m); p.arc(300, 300, 262, 262, 205, 245, 12, "#ffffff");
};
/** the rotten melon, 1000 x 1100: cantaloupe body, clean net lines, blue-green mould, a face; dress = sash + crown; stink wobble w */
export const fxMelon = (p: Pen, m: Mood, dress: boolean, w = 0, limbs = true) => {
  const cx = 500, cy = 560, body = (g: G) => g.ellipse(cx, cy, 372, 340, 0, 0, TAU);
  if (limbs) { for (const s of [-1, 1]) { p.stroke([[cx + s * 130, 860], [cx + s * 140, 1040]], 34); p.stroke([[cx + s * 136, 1040], [cx + s * 200, 1040]], 42); const h = dress ? 300 + 24 * Math.sin(w * TAU) : 700; const q: [number, number][] = []; for (let i = 0; i <= 24; i++) { const u = i / 24, v = 1 - u; q.push([v * v * (cx + s * 340) + 2 * v * u * (cx + s * 470) + u * u * (cx + s * 450), v * v * 560 + 2 * v * u * (dress ? 540 : 620) + u * u * h]); } p.stroke(q, 32); p.dot(cx + s * 450, h, 30); } }
  shape(p, "#efb765", 0, body);
  clipTo(p, body, () => {
    shape(p, "#d9964a", 0, (g) => g.ellipse(cx + 180, cy + 190, 380, 260, -0.5, 0, TAU)); shape(p, "#efb765", 0, (g) => g.ellipse(cx - 60, cy - 50, 350, 320, 0, 0, TAU));
    for (const x of [-300, -190, -70, 70, 190, 300]) shape(p, null, 9, (g) => g.ellipse(cx, cy, Math.abs(x), 340, 0, x < 0 ? Math.PI / 2 : -Math.PI / 2, x < 0 ? (3 * Math.PI) / 2 : Math.PI / 2), "#f8dba0"); for (const y of [-210, -90, 40, 170]) shape(p, null, 9, (g) => g.ellipse(cx, cy + y, 372, 60, 0, 0, Math.PI), "#f8dba0");
    for (const [x, y, r, n] of [[230, 380, 96, 11], [770, 400, 120, 13], [250, 780, 110, 12], [740, 800, 92, 10], [520, 250, 70, 9]]) { shape(p, "#eafbf2", 0, fluff(x, y, r + 22, n, 18)); shape(p, "#5fb8a0", 0, fluff(x, y, r, n, 16)); shape(p, "#3f8f86", 0, fluff(x + r * 0.12, y + r * 0.12, r * 0.55, n - 3, 9)); }
  });
  shape(p, null, 22, body); shape(p, "#7a9a3a", 14, (g) => { g.moveTo(470, 228); g.quadraticCurveTo(470, 150, 540, 120); g.lineTo(572, 160); g.quadraticCurveTo(530, 180, 530, 228); g.closePath(); });
  face(p, cx, dress ? 460 : 520, dress ? 1.4 : 1.6, m);
  if (dress) {
    const sash = (g: G) => { g.moveTo(120, 700); g.lineTo(170, 600); g.quadraticCurveTo(470, 850, 860, 700); g.lineTo(860, 800); g.quadraticCurveTo(470, 960, 120, 700); g.closePath(); };
    clipTo(p, body, () => { shape(p, "#e2453c", 15, sash); }); const st = (x: number, y: number, r: number) => shape(p, "#ffe07a", 0, (g) => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.closePath(); }); st(290, 744, 32); st(490, 822, 32); st(690, 812, 32);
    shape(p, "#ffc52e", 17, (g) => { g.moveTo(330, 236); g.lineTo(300, 50); g.lineTo(410, 140); g.lineTo(500, 20); g.lineTo(590, 140); g.lineTo(700, 50); g.lineTo(670, 236); g.quadraticCurveTo(500, 270, 330, 236); g.closePath(); }); for (const [x, c] of [[410, "#e2453c"], [500, "#3f8fdc"], [590, "#e2453c"]] as [number, string][]) shape(p, c, 9, (g) => g.arc(x, 200, 19, 0, TAU));
  }
};
/** curly stink line, 160 x 400 */
export const fxStink = (p: Pen, u: number) => { const q: [number, number][] = []; for (let i = 0; i <= 60; i++) q.push([80 + 44 * Math.sin(i / 60 * 9 + u * TAU), 380 - i * 6]); p.stroke(q, 30); p.stroke(q, 15, "#9fd06a"); };
/** a vial of penicillin with a baby face, 220 x 380 */
export const fxVial = (p: Pen, k: number) => {
  const b = (g: G) => { g.moveTo(72, 80); g.lineTo(148, 80); g.lineTo(148, 112); g.quadraticCurveTo(200, 124, 200, 170); g.lineTo(200, 330); g.quadraticCurveTo(200, 364, 166, 364); g.lineTo(54, 364); g.quadraticCurveTo(20, 364, 20, 330); g.lineTo(20, 170); g.quadraticCurveTo(20, 124, 72, 112); g.closePath(); };
  shape(p, "#eef8fc", 0, b); clipTo(p, b, () => { shape(p, GOLD, 0, (g) => g.rect(0, 190, 220, 200)); shape(p, GOLD_L, 0, (g) => g.ellipse(110, 192, 100, 18, 0, 0, TAU)); }); shape(p, null, 14, b); shape(p, ["#e2453c", "#3f8fdc", "#2fa56a"][k % 3], 13, (g) => g.roundRect(56, 22, 108, 62, 14));
  for (const s of [-1, 1]) shape(p, INK, 0, (g) => g.ellipse(110 + s * 36, 256, 11, 15, 0, 0, TAU)); p.arc(110, 280, 22, 16, 15, 165, 9);
};
/** score paddle, 300 x 420 */
export const fxScore = (p: Pen, s: string, col: string) => { p.stroke([[150, 260], [150, 400]], 34); p.stroke([[150, 260], [150, 396]], 18, "#c9945a"); shape(p, "#fffaf0", 15, (g) => g.arc(150, 146, 130, 0, TAU)); num(p, s, 150, 152, 180, col); };
/** birthday cake, 900 x 560 */
export const fxCake = (p: Pen) => {
  shape(p, "#e6edf3", 14, (g) => g.ellipse(450, 500, 430, 46, 0, 0, TAU)); for (const [x, y, w, h, c, d] of [[110, 270, 680, 226, "#ff9ab8", "#e8789c"], [230, 90, 440, 190, "#fff1d6", "#ecd2a4"]] as [number, number, number, number, string, string][]) {
    const b = (g: G) => { g.moveTo(x, y); g.lineTo(x, y + h - 20); g.quadraticCurveTo(x + w / 2, y + h + 28, x + w, y + h - 20); g.lineTo(x + w, y); g.closePath(); }; shape(p, c, 0, b); clipTo(p, b, () => shape(p, d, 0, (g) => g.rect(x + w * 0.76, y, w, h + 40))); shape(p, null, 15, b);
    shape(p, "#ffffff", 13, (g) => { g.moveTo(x - 12, y - 6); g.quadraticCurveTo(x + w / 2, y - 48, x + w + 12, y - 6); const n = Math.round(w / 80), s = (w + 24) / n; for (let i = 0; i < n; i++) { const x1 = x + w + 12 - i * s; g.quadraticCurveTo(x1 - s * 0.05, y + (i % 2 ? 58 : 82), x1 - s / 2, y + (i % 2 ? 58 : 82)); g.quadraticCurveTo(x1 - s * 0.95, y + (i % 2 ? 58 : 82), x1 - s, y + 6); } g.closePath(); }); }
  for (let i = 0; i < 6; i++) shape(p, "#e2453c", 11, (g) => g.arc(170 + i * 112, 254, 25, 0, TAU));
};
export const fxBalloon = (p: Pen, k: number) => { const c = ["#e2453c", "#ffb62e", "#3f8fdc", "#2fa56a", "#ff7ab0"][k % 5]; p.stroke(Array.from({ length: 41 }, (_, i) => [150 + 9 * Math.sin(i / 6.4), 330 + i * 6.5] as [number, number]), 7); shape(p, c, 14, (g) => { g.moveTo(150, 336); g.bezierCurveTo(30, 260, 20, 24, 150, 24); g.bezierCurveTo(280, 24, 270, 260, 150, 336); }); shape(p, "#ffffff", 0, (g) => g.ellipse(100, 110, 17, 36, 0.5, 0, TAU)); shape(p, c, 11, (g) => { g.moveTo(150, 330); g.lineTo(130, 360); g.lineTo(170, 360); g.closePath(); }); };
export const fxFly = (p: Pen, u: number) => { for (const s of [-1, 1]) shape(p, "#e6f5fb", 7, (g) => g.ellipse(60 + s * 24, 40 - 8 * Math.sin(u * TAU), 26, 15, s * 0.6, 0, TAU)); shape(p, "#3a3f52", 7, (g) => g.ellipse(60, 66, 26, 20, 0, 0, TAU)); };
/** ice bag on a hot head, 360 x 260 */
export const fxIce = (p: Pen) => { shape(p, "#8fd4f4", 14, (g) => { g.moveTo(24, 200); g.bezierCurveTo(10, 100, 120, 80, 150, 70); g.lineTo(210, 70); g.bezierCurveTo(250, 80, 350, 100, 336, 200); g.bezierCurveTo(300, 250, 60, 250, 24, 200); }); shape(p, "#e2453c", 12, (g) => g.roundRect(132, 26, 96, 54, 16)); shape(p, "#d8f2fc", 0, (g) => g.ellipse(100, 150, 34, 16, -0.6, 0, TAU)); };
/** soft red cushion with gold tassels, 760 x 300 */
export const fxCushion = (p: Pen) => { shape(p, "#c8322c", 0, (g) => { g.moveTo(40, 90); g.quadraticCurveTo(380, 30, 720, 90); g.quadraticCurveTo(690, 170, 720, 250); g.quadraticCurveTo(380, 300, 40, 250); g.quadraticCurveTo(70, 170, 40, 90); }); shape(p, "#e2554a", 0, (g) => g.ellipse(380, 120, 300, 56, 0, 0, TAU)); shape(p, null, 16, (g) => { g.moveTo(40, 90); g.quadraticCurveTo(380, 30, 720, 90); g.quadraticCurveTo(690, 170, 720, 250); g.quadraticCurveTo(380, 300, 40, 250); g.quadraticCurveTo(70, 170, 40, 90); }); for (const [x, y] of [[40, 90], [720, 90], [40, 250], [720, 250]]) shape(p, "#ffc52e", 10, (g) => g.arc(x, y, 24, 0, TAU)); };
/** a clean question mark: one round stroke and a round dot, 420 x 620 */
export const fxQuest = (p: Pen) => { const q: [number, number][] = []; for (let i = 0; i <= 40; i++) { const a = Math.PI * (1.02 + (i / 40) * 1.32); q.push([210 + 118 * Math.cos(a), 190 + 118 * Math.sin(a)]); } q.push([228, 330], [212, 372], [210, 412]); for (const [w, c] of [[124, INK], [80, "#ffe07a"]] as [number, string][]) { p.stroke(q, w, c); p.dot(210, 536, w * 0.53, c); } };
/** a little steamer with a clean wake, 420 x 260 */
export const fxBoat = (p: Pen, k: number) => { shape(p, "#ffffff", 9, (g) => g.rect(150, 90, 130, 70)); shape(p, ["#e2453c", "#ffb62e"][k % 2], 9, (g) => g.rect(196, 34, 40, 56)); shape(p, ["#2f4a7a", "#c8322c"][k % 2], 11, (g) => { g.moveTo(50, 158); g.lineTo(370, 158); g.lineTo(326, 226); g.lineTo(92, 226); g.closePath(); }); for (const x of [178, 215, 252]) p.dot(x, 126, 11, "#7fbdf0"); p.stroke([[20, 238], [120, 246], [300, 246], [400, 238]], 12, "#ffffff"); };
/** one clean cartoon cloud with a flat base, 700 x 320 */
export const fxSky = (p: Pen) => { const c = (d: number) => (g: G) => { g.moveTo(90, 280 + d); g.bezierCurveTo(10, 280 + d, 10, 170 + d, 110, 168 + d); g.bezierCurveTo(120, 70 + d, 250, 50 + d, 296, 120 + d); g.bezierCurveTo(340, 10 + d, 520, 30 + d, 524, 150 + d); g.bezierCurveTo(660, 130 + d, 700, 280 + d, 600, 280 + d); g.closePath(); }; shape(p, "#ffffff", 0, c(0)); clipTo(p, c(0), () => shape(p, "#d5e6f7", 0, (g) => { g.moveTo(0, 240); g.quadraticCurveTo(350, 200, 700, 240); g.lineTo(700, 320); g.lineTo(0, 320); g.closePath(); })); shape(p, null, 11, c(0)); };

// ================================================================ the gorilla story
export type GPose = "stand" | "beat" | "wave" | "five" | "cheer" | "walk" | "hide";
export type GExpr = "calm" | "grin" | "wow" | "wink";
const FUR = "#4d4668", FUR_D = "#393353", SKN = "#b7a3b4", SKN_D = "#9a8499";
/** the gorilla, 940 x 900 (centre x = 470), soles at y = 880; k = 0..1 motion cycle; ghost = han it looks inside the lung film (pale, white outline) */
export const fxGorilla = (p: Pen, pose: GPose, ex: GExpr, k: number, ghost = false, look = 0) => {
  const g = p.g, ink = ghost ? "#e4f3ff" : INK, fur = ghost ? "#5f97d2" : FUR, furD = ghost ? "#4f84be" : FUR_D, skn = ghost ? "#a5cdf2" : SKN, sknD = ghost ? "#86b4e0" : SKN_D, ol = 17, sw = Math.sin(k * TAU), cx = 470;
  const limb = (q: [number, number][], w: number, c: string) => { p.stroke(q, w + ol * 2, ink); p.stroke(q, w, c); };
  const bend = (a: [number, number], b: [number, number], c: [number, number]) => { const q: [number, number][] = []; for (let i = 0; i <= 30; i++) { const u = i / 30, v = 1 - u, m: [number, number] = [2 * b[0] - (a[0] + c[0]) / 2, 2 * b[1] - (a[1] + c[1]) / 2]; q.push([v * v * a[0] + 2 * v * u * m[0] + u * u * c[0], v * v * a[1] + 2 * v * u * m[1] + u * u * c[1]]); } return q; };
  // legs and feet
  for (const s of [-1, 1]) { const up = pose === "walk" ? 46 * Math.max(0, s * sw) : 0; limb([[cx + s * 88, 690], [cx + s * 104, 820 - up]], 104, furD); shape(p, skn, ol * 0.8, (q) => q.ellipse(cx + s * 124, 850 - up, 82, 34, 0, 0, TAU), ink); }
  // arms: shoulder, elbow, hand; the hand is a round fist or an open palm
  const arm = (s: number) => {
    const S: [number, number] = [cx + s * 158, 440]; let E: [number, number] = [cx + s * 268, 590], H: [number, number] = [cx + s * 232 + s * 6 * sw, 762], open = false;
    if (pose === "walk") { E = [cx + s * 262, 590]; H = [cx + s * 226 + 40 * sw * s, 752 - 22 * Math.max(0, -s * sw)]; }
    if (pose === "beat") { const h = s * sw > 0 ? 1 : 0; E = [cx + s * 286, 552]; H = [cx + s * (92 + 60 * (1 - h)), 508 - 26 * (1 - h)]; }
    if (pose === "cheer" || ((pose === "wave" || pose === "five") && s > 0)) { E = [cx + s * 286, 360]; H = [cx + s * (250 + 26 * sw), 176 + (pose === "five" ? 0 : 10 * Math.abs(sw))]; open = true; }
    limb(bend(S, E, H), 92, fur);
    if (open) { shape(p, ink, 0, (q) => q.arc(H[0], H[1], 66 + ol * 0.75, 0, TAU)); const a0 = -Math.PI / 2 + s * 0.12 + 0.12 * sw; for (let i = 0; i < 5; i++) { const a = a0 + (i - 2) * 0.46 * s, r = i === 0 ? 92 : 112; p.stroke([[H[0], H[1]], [H[0] + r * Math.cos(a), H[1] + r * Math.sin(a)]], 38 + ol * 1.5, ink); } for (let i = 0; i < 5; i++) { const a = a0 + (i - 2) * 0.46 * s, r = i === 0 ? 92 : 112; p.stroke([[H[0], H[1]], [H[0] + r * Math.cos(a), H[1] + r * Math.sin(a)]], 38, skn); } shape(p, skn, 0, (q) => q.arc(H[0], H[1], 66, 0, TAU)); }
    else { shape(p, skn, ol * 0.8, (q) => q.ellipse(H[0], H[1] + 8, 58, 52, 0, 0, TAU), ink); }
  };
  if (pose !== "beat") for (const s of [-1, 1]) arm(s);
  // body
  const body = (q: G) => { q.moveTo(cx - 120, 370); q.bezierCurveTo(cx - 260, 410, cx - 250, 640, cx - 196, 740); q.bezierCurveTo(cx - 130, 812, cx + 130, 812, cx + 196, 740); q.bezierCurveTo(cx + 250, 640, cx + 260, 410, cx + 120, 370); q.closePath(); };
  shape(p, fur, 0, body); clipTo(p, body, () => { shape(p, furD, 0, (q) => q.ellipse(cx + 190, 700, 170, 260, 0.3, 0, TAU)); shape(p, skn, 0, (q) => q.ellipse(cx, 520, 146, 104, 0, 0, TAU)); shape(p, sknD, 0, (q) => q.ellipse(cx, 700, 128, 104, 0, 0, TAU)); p.arc(cx - 66, 520, 62, 44, 20, 160, 9, ghost ? ink : "#7d6880"); p.arc(cx + 66, 520, 62, 44, 20, 160, 9, ghost ? ink : "#7d6880"); }); shape(p, null, ol, body, ink);
  if (pose === "beat") for (const s of [-1, 1]) arm(s);
  // head: ears, tall crown, face plate, brow, muzzle
  g.save(); g.translate(cx, 300); g.rotate(0.05 * sw); g.translate(-cx, -300);
  for (const s of [-1, 1]) { shape(p, skn, ol * 0.8, (q) => q.ellipse(cx + s * 160, 270, 36, 44, 0, 0, TAU), ink); }
  const head = (q: G) => { q.moveTo(cx, 60); q.bezierCurveTo(cx + 96, 62, cx + 158, 170, cx + 164, 280); q.bezierCurveTo(cx + 166, 400, cx + 84, 440, cx, 440); q.bezierCurveTo(cx - 84, 440, cx - 166, 400, cx - 164, 280); q.bezierCurveTo(cx - 158, 170, cx - 96, 62, cx, 60); q.closePath(); };
  shape(p, fur, 0, head); clipTo(p, head, () => shape(p, furD, 0, (q) => q.ellipse(cx + 150, 330, 90, 190, 0.1, 0, TAU))); shape(p, null, ol, head, ink);
  const plate = (q: G) => { q.moveTo(cx, 208); q.bezierCurveTo(cx + 40, 168, cx + 128, 176, cx + 126, 254); q.bezierCurveTo(cx + 124, 296, cx + 128, 300, cx + 122, 344); q.bezierCurveTo(cx + 110, 420, cx - 110, 420, cx - 122, 344); q.bezierCurveTo(cx - 128, 300, cx - 124, 296, cx - 126, 254); q.bezierCurveTo(cx - 128, 176, cx - 40, 168, cx, 208); q.closePath(); };
  shape(p, skn, 0, plate); const dk = ghost ? "#1d4a86" : INK;
  for (const s of [-1, 1]) { const ex_ = cx + s * 58, ey = 254; if (ex === "wink" && s > 0) p.arc(ex_, ey + 14, 34, 26, 200, 340, 13, dk); else if (ex === "grin") p.arc(ex_, ey + 16, 34, 32, 200, 340, 13, dk); else { const r = ex === "wow" ? 42 : 34; shape(p, "#ffffff", ghost ? 0 : 9, (q) => q.ellipse(ex_, ey, r, r * 1.06, 0, 0, TAU)); shape(p, dk, 0, (q) => q.arc(ex_ + look * 13, ey + 3, ex === "wow" ? 13 : 17, 0, TAU)); } }
  for (const s of [-1, 1]) p.arc(cx + s * 64, ex === "wow" ? 196 : 216, 46, ex === "wow" ? 26 : 16, 205, 335, 17, dk);
  for (const s of [-1, 1]) shape(p, dk, 0, (q) => q.ellipse(cx + s * 19, 314, 11, 8, s * 0.4, 0, TAU));
  if (ex === "grin" || ex === "wink") { const m = (q: G) => { q.moveTo(cx - 66, 340); q.quadraticCurveTo(cx, 358, cx + 66, 340); q.quadraticCurveTo(cx + 52, 398, cx, 400); q.quadraticCurveTo(cx - 52, 398, cx - 66, 340); q.closePath(); }; shape(p, "#ffffff", 0, m); clipTo(p, m, () => shape(p, "#5a1e28", 0, (q) => q.rect(cx - 90, 374, 180, 60))); shape(p, null, 9, m, dk); }
  else if (ex === "wow") shape(p, "#5a1e28", 8, (q) => q.ellipse(cx, 368, 24, 28, 0, 0, TAU), dk); else p.arc(cx, 340, 50, 24, 25, 155, 11, dk);
  g.restore();
};
/** basketball, 200 x 200 */
export const fxBall = (p: Pen, r: number) => { const g = p.g; g.save(); g.translate(100, 100); g.rotate(r * TAU); shape(p, "#f58a34", 0, (q) => q.arc(0, 0, 86, 0, TAU)); clipTo(p, (q) => q.arc(0, 0, 86, 0, TAU), () => { p.stroke([[-90, 0], [90, 0]], 9); p.stroke([[0, -90], [0, 90]], 9); shape(p, null, 9, (q) => q.arc(-108, 0, 82, 0, TAU)); shape(p, null, 9, (q) => q.arc(108, 0, 82, 0, TAU)); }); shape(p, null, 13, (q) => q.arc(0, 0, 86, 0, TAU)); g.restore(); };
/** a lung lump: small, round, worried. 200 x 200 */
export const fxLump = (p: Pen, m: "happy" | "wow") => { shape(p, "#fff3dc", 0, (g) => g.arc(100, 100, 84, 0, TAU)); clipTo(p, (g) => g.arc(100, 100, 84, 0, TAU), () => shape(p, "#f2d3b0", 0, (g) => g.ellipse(134, 142, 84, 66, -0.5, 0, TAU))); shape(p, null, 13, (g) => g.arc(100, 100, 84, 0, TAU)); face(p, 100, 84, 0.52, m); };
/** butterfly net, 400 x 1000: hoop at the top, grip at (200, 800) */
export const fxNet = (p: Pen) => { p.stroke([[200, 330], [200, 960]], 38); p.stroke([[200, 330], [200, 958]], 19, "#c98f56"); const bag = (g: G) => { g.moveTo(40, 170); g.bezierCurveTo(50, 330, 130, 400, 200, 400); g.bezierCurveTo(270, 400, 350, 330, 360, 170); g.closePath(); }; shape(p, "#eaf6fb", 0, bag); clipTo(p, bag, () => { for (let i = -6; i < 14; i++) { p.stroke([[i * 40, 150], [i * 40 + 260, 410]], 6, "#8fb8cc"); p.stroke([[i * 40 + 260, 150], [i * 40, 410]], 6, "#8fb8cc"); } }); shape(p, null, 13, bag); shape(p, "#dff0f7", 0, (g) => g.ellipse(200, 170, 160, 60, 0, 0, TAU)); p.arc(200, 170, 160, 60, 0, 360, 34); p.arc(200, 170, 160, 60, 0, 360, 15, "#e2453c"); };
/** the brain with a flashlight, 900 x 900, soles at y = 880; its lamp is at (806, 520) */
export const fxBrain = (p: Pen, look: number, k: number) => {
  const cx = 380, cy = 380; for (const s of [-1, 1]) { p.stroke([[cx + s * 90, 600], [cx + s * 100, 860]], 34); p.stroke([[cx + s * 94, 864], [cx + s * 154, 864]], 40); }
  p.stroke([[cx - 270, 440], [cx - 350, 540], [cx - 250, 620]], 32); p.dot(cx - 250, 620, 28);
  const b = fluff(cx, cy, 268, 13, 34, 0.86); shape(p, "#ff9fb4", 0, b); clipTo(p, b, () => { shape(p, "#ec7f9b", 0, (g) => g.rect(0, 0, 900, 900)); shape(p, "#ff9fb4", 0, (g) => g.ellipse(cx - 62, cy - 52, 318, 292, 0, 0, TAU));
    for (const s of [-1, 1]) for (const [x, y, w, h] of [[60, -190, 90, 50], [170, -120, 80, 60], [230, 0, 60, 70], [70, -100, 60, 40]]) shape(p, null, 13, (g) => { g.moveTo(cx + s * (x - w * 0.7), cy + y); g.bezierCurveTo(cx + s * (x - w * 0.4), cy + y - h, cx + s * (x + w * 0.5), cy + y - h, cx + s * (x + w * 0.6), cy + y + h * 0.3); }, "#d8607f"); p.stroke([[cx, cy - 250], [cx - 10, cy - 170], [cx + 4, cy - 100]], 13, "#d8607f"); }); shape(p, null, 18, b);
  for (const s of [-1, 1]) { shape(p, "#ffffff", 12, (g) => g.ellipse(cx + s * 70, cy + 20, 50, 56, 0, 0, TAU)); shape(p, INK, 0, (g) => g.arc(cx + s * 70 + look * 22, cy + 26, 22, 0, TAU)); p.stroke([[cx + s * 30, cy - 46], [cx + s * 112, cy - 58]], 16); } p.arc(cx + 14, cy + 104, 46, 22, 15, 165, 14);
  p.stroke([[cx + 262, 470], [cx + 320, 560 + 4 * Math.sin(k * TAU)], [690, 520]], 32); shape(p, "#3f8fdc", 13, (g) => g.roundRect(640, 488, 120, 62, 14)); shape(p, "#ffc52e", 13, (g) => { g.moveTo(752, 488); g.lineTo(810, 462); g.lineTo(810, 576); g.lineTo(752, 550); g.closePath(); }); p.dot(686, 524, 30);
};
/** the glow of the flashlight, 800 x 500, from the left middle */
export const fxCone = (p: Pen) => { const g = p.g, s = g.createLinearGradient(0, 0, 800, 0); s.addColorStop(0, "rgba(255,240,170,.85)"); s.addColorStop(1, "rgba(255,240,170,.35)"); g.fillStyle = s; g.beginPath(); g.moveTo(0, 215); g.lineTo(640, 20); g.quadraticCurveTo(800, 250, 640, 480); g.lineTo(0, 285); g.closePath(); g.fill(); };
/** glue pot and brush, 260 x 360 */
export const fxGlue = (p: Pen) => { p.stroke([[150, 170], [214, 30]], 30); p.stroke([[150, 170], [214, 32]], 14, "#c98f56"); shape(p, "#fffaf0", 13, (g) => g.roundRect(30, 150, 190, 190, 26)); shape(p, "#e2453c", 0, (g) => g.rect(36, 222, 178, 62)); shape(p, "#ffffff", 12, (g) => { g.moveTo(18, 170); g.quadraticCurveTo(18, 128, 60, 128); g.lineTo(190, 128); g.quadraticCurveTo(232, 128, 232, 170); g.quadraticCurveTo(214, 226, 192, 178); g.quadraticCurveTo(160, 170, 150, 200); g.quadraticCurveTo(130, 240, 112, 184); g.quadraticCurveTo(60, 180, 18, 170); g.closePath(); }); };
/** eye-tracker sight: ring and cross, 300 x 300 */
export const fxSight = (p: Pen) => { for (const [w, c] of [[36, INK], [18, "#ff4a3a"]] as [number, string][]) { p.arc(150, 150, 104, 104, 0, 360, w, c); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.stroke([[150 + x * 74, 150 + y * 74], [150 + x * 136, 150 + y * 136]], w, c); } p.dot(150, 150, 17, INK); p.dot(150, 150, 10, "#ff4a3a"); };
/** a big clean cross or tick, 200 x 200 */
export const fxMark = (p: Pen, ok: boolean) => { const q: [number, number][][] = ok ? [[[34, 104], [84, 156], [168, 46]]] : [[[44, 44], [156, 156]], [[156, 44], [44, 156]]]; for (const [w, c] of [[62, INK], [34, ok ? "#3fc26a" : "#ff4a3a"]] as [number, string][]) for (const l of q) p.stroke(l, w, c); };
export const fxPopcorn = (p: Pen) => { for (const [x, y] of [[60, 70], [110, 48], [160, 66], [86, 96], [138, 98]]) shape(p, "#fff3c8", 10, fluff(x, y, 26, 5, 9)); shape(p, "#fffaf0", 12, (g) => { g.moveTo(30, 100); g.lineTo(190, 100); g.lineTo(168, 280); g.lineTo(52, 280); g.closePath(); }); for (const x of [64, 110, 156]) p.stroke([[x, 108], [110 + (x - 110) * 0.76, 272]], 18, "#e2453c"); };

// ================================================================ the Greenland shark story
export type SExpr = "calm" | "grin" | "wow" | "wink" | "sly" | "sad";
const SK = "#8f8ba2", SK_D = "#706c86", SK_L = "#ddd6df", HAIR = "#fbf8f1", HAIR_D = "#d5d0dc";
type SOpt = { beard?: boolean; baby?: boolean; hat?: "cap" | "grad" | "party"; tie?: boolean; look?: number };
const eyeS = (p: Pen, x: number, y: number, r: number, ex: SExpr, side: number, look: number) => {
  if (ex === "grin" || (ex === "wink" && side > 0)) { p.arc(x, y + r * 0.35, r * 0.92, r * 0.85, 200, 340, r * 0.36); return; }
  const R = ex === "wow" ? r * 1.2 : r; shape(p, "#ffffff", r * 0.28, (g) => g.ellipse(x, y, R, R * 1.05, 0, 0, TAU)); shape(p, INK, 0, (g) => g.arc(x + look * R * 0.38, y + R * 0.08, ex === "wow" ? R * 0.36 : R * 0.52, 0, TAU)); shape(p, "#ffffff", 0, (g) => g.arc(x + look * R * 0.38 - R * 0.16, y - R * 0.14, R * 0.16, 0, TAU));
  if (ex === "sly" || ex === "sad") { clipTo(p, (g) => g.ellipse(x, y, R + 1, R * 1.05 + 1, 0, 0, TAU), () => { shape(p, SK, 0, (g) => g.rect(x - 2 * R, y - 2 * R, 4 * R, R * 1.55)); p.stroke([[x - 2 * R, y - R * 0.42], [x + 2 * R, y - R * 0.42]], r * 0.26); }); shape(p, null, r * 0.28, (g) => g.ellipse(x, y, R, R * 1.05, 0, 0, TAU)); }
};
/** the shark upright, 1100 x 1200 (centre x = 550), standing on its tail at y = 1180. fins: angle in degrees from hanging down (0) to straight up (180), [left, right] */
export const fxSharkF = (p: Pen, ex: SExpr, fins: [number, number], k: number, o: SOpt = {}) => {
  const cx = 550, ol = 18, sw = Math.sin(k * TAU), g = p.g;
  // tail lobes
  for (const s of [-1, 1]) shape(p, SK_D, ol, (q) => { q.moveTo(cx, 1040); q.quadraticCurveTo(cx + s * 90, 1080, cx + s * 210, 1150 - 14 * s * sw); q.quadraticCurveTo(cx + s * 110, 1200, cx, 1160); q.closePath(); });
  // dorsal fin behind the crown
  shape(p, SK_D, ol, (q) => { q.moveTo(cx - 60, 190); q.quadraticCurveTo(cx - 10, 60, cx + 70, 40); q.quadraticCurveTo(cx + 50, 120, cx + 90, 200); q.closePath(); });
  const fin = (s: number, a: number) => { g.save(); g.translate(cx + s * 226, 640); g.rotate(s * (-a * Math.PI) / 180); const leaf = (q: G) => { q.moveTo(-54, -30); q.quadraticCurveTo(-70, 150, s * 34, 270); q.quadraticCurveTo(76, 130, 54, -30); q.closePath(); }; shape(p, SK, 0, leaf); clipTo(p, leaf, () => shape(p, SK_D, 0, (q) => q.ellipse(s * 70, 150, 60, 200, 0, 0, TAU))); shape(p, null, ol, leaf); g.restore(); };
  fin(-1, fins[0]); fin(1, fins[1]);
  const body = (q: G) => { q.moveTo(cx, 110); q.bezierCurveTo(cx + 170, 110, cx + 268, 260, cx + 272, 460); q.bezierCurveTo(cx + 276, 760, cx + 170, 980, cx + 76, 1100); q.quadraticCurveTo(cx, 1140, cx - 76, 1100); q.bezierCurveTo(cx - 170, 980, cx - 276, 760, cx - 272, 460); q.bezierCurveTo(cx - 268, 260, cx - 170, 110, cx, 110); q.closePath(); };
  shape(p, SK, 0, body); clipTo(p, body, () => { shape(p, SK_D, 0, (q) => { q.moveTo(cx + 150, 60); q.bezierCurveTo(cx + 250, 420, cx + 210, 800, cx + 40, 1200); q.lineTo(cx + 400, 1200); q.lineTo(cx + 400, 60); q.closePath(); }); shape(p, SK_L, 0, (q) => { q.moveTo(cx, 560); q.bezierCurveTo(cx + 190, 560, cx + 196, 700, cx + 120, 900); q.quadraticCurveTo(cx + 60, 1060, cx, 1080); q.quadraticCurveTo(cx - 60, 1060, cx - 120, 900); q.bezierCurveTo(cx - 196, 700, cx - 190, 560, cx, 560); q.closePath(); });
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.stroke([[cx + s * (232 - i * 6), 520 + i * 40], [cx + s * (196 - i * 4), 540 + i * 40]], 11, "#524e68"); });
  shape(p, null, ol, body);
  const muzzle = (q: G) => q.ellipse(cx, 480, 196, 118, 0, 0, TAU); shape(p, SK_L, 0, muzzle);
  for (const s of [-1, 1]) shape(p, INK, 0, (q) => q.ellipse(cx + s * 38, 410, 13, 9, s * 0.4, 0, TAU));
  if (o.beard) { const b = (q: G) => { q.moveTo(cx - 188, 520); q.bezierCurveTo(cx - 230, 640, cx - 170, 760, cx - 130, 780); q.quadraticCurveTo(cx - 96, 850, cx - 60, 850); q.quadraticCurveTo(cx - 24, 930, cx + 8 * sw, 940); q.quadraticCurveTo(cx + 24, 930, cx + 60, 850); q.quadraticCurveTo(cx + 96, 850, cx + 130, 780); q.bezierCurveTo(cx + 170, 760, cx + 230, 640, cx + 188, 520); q.quadraticCurveTo(cx, 640, cx - 188, 520); q.closePath(); }; shape(p, HAIR, 0, b); clipTo(p, b, () => { for (const [x0, x1] of [[-96, -66], [-34, -18], [34, 18], [96, 66]]) { const L: [number, number][] = []; for (let i = 0; i <= 16; i++) { const v = i / 16; L.push([cx + x0 + (x1 - x0) * v + 8 * Math.sin(v * 5), 640 + 210 * v]); } p.stroke(L, 11, HAIR_D); } }); shape(p, null, ol * 0.85, b); }
  // mouth
  if (ex === "wow") shape(p, "#5a1e28", 12, (q) => q.ellipse(cx, 512, 44, 50, 0, 0, TAU)); else if (ex === "sad") p.arc(cx, 552, 84, 40, 205, 335, 15); else if (ex === "calm" || ex === "sly") p.arc(cx, 474, 104, 48, 25, 155, 15);
  else { const m = (q: G) => { q.moveTo(cx - 128, 470); q.quadraticCurveTo(cx, 500, cx + 128, 470); q.quadraticCurveTo(cx + 104, 580, cx, 584); q.quadraticCurveTo(cx - 104, 580, cx - 128, 470); q.closePath(); }; shape(p, "#5a1e28", 0, m); clipTo(p, m, () => { shape(p, "#ff8a9a", 0, (q) => q.ellipse(cx, 590, 66, 34, 0, 0, TAU)); for (let i = -5; i < 5; i++) shape(p, "#ffffff", 0, (q) => { const x = cx + i * 27; q.moveTo(x, 460); q.lineTo(x + 27, 460); q.lineTo(x + 13.5, 516); q.closePath(); }); }); shape(p, null, 13, m); }
  const er = o.baby ? 62 : 50; for (const s of [-1, 1]) eyeS(p, cx + s * 132, 320, er, ex, s, o.look ?? 0);
  if (o.beard) for (const s of [-1, 1]) { const y = ex === "wow" ? 206 : 236, b = (q: G) => { q.moveTo(cx + s * 60, y + 18); q.quadraticCurveTo(cx + s * 110, y - 44, cx + s * 214, y + 4); q.quadraticCurveTo(cx + s * 226, y + 34, cx + s * 196, y + 34); q.quadraticCurveTo(cx + s * 120, y + 10, cx + s * 74, y + 44); q.quadraticCurveTo(cx + s * 54, y + 40, cx + s * 60, y + 18); q.closePath(); }; shape(p, HAIR, 13, b); }
  if (o.baby) { shape(p, "#ff9ab8", 12, (q) => q.ellipse(cx, 512, 58, 40, 0, 0, TAU)); shape(p, "#ffd23a", 12, (q) => q.arc(cx, 512, 22, 0, TAU)); p.arc(cx, 556, 30, 30, 0, 360, 26); p.arc(cx, 556, 30, 30, 0, 360, 11, "#ffd23a"); }
  if (o.tie) { shape(p, "#e2453c", 13, (q) => { q.moveTo(cx - 34, 612); q.lineTo(cx + 34, 612); q.lineTo(cx + 20, 660); q.lineTo(cx + 46, 830); q.lineTo(cx, 880); q.lineTo(cx - 46, 830); q.lineTo(cx - 20, 660); q.closePath(); }); p.stroke([[cx - 21, 660], [cx + 21, 660]], 11); }
  if (o.hat === "cap") { const c = (q: G) => { q.moveTo(cx - 196, 200); q.bezierCurveTo(cx - 190, 60, cx + 190, 60, cx + 196, 200); q.quadraticCurveTo(cx, 150, cx - 196, 200); q.closePath(); }; shape(p, "#e2453c", 0, c); clipTo(p, c, () => { shape(p, "#ffc52e", 0, (q) => { q.moveTo(cx - 70, 40); q.lineTo(cx + 70, 40); q.lineTo(cx + 84, 230); q.lineTo(cx - 84, 230); q.closePath(); }); }); shape(p, null, ol * 0.8, c); p.stroke([[cx, 92], [cx, 40]], 20); for (const s of [-1, 1]) shape(p, s > 0 ? "#3f8fdc" : "#2fa56a", 12, (q) => q.ellipse(cx + s * (16 + 58 * Math.abs(Math.cos(k * TAU))), 38, 14 + 54 * Math.abs(Math.cos(k * TAU)), 17, 0, 0, TAU)); }
  if (o.hat === "grad") { shape(p, "#2f3550", 14, (q) => { q.moveTo(cx - 150, 150); q.lineTo(cx + 150, 150); q.lineTo(cx + 140, 214); q.quadraticCurveTo(cx, 170, cx - 140, 214); q.closePath(); }); shape(p, "#3b4468", 15, (q) => { q.moveTo(cx, 40); q.lineTo(cx + 270, 112); q.lineTo(cx, 184); q.lineTo(cx - 270, 112); q.closePath(); }); p.stroke([[cx, 112], [cx + 210, 128], [cx + 214 + 10 * sw, 250]], 12, "#ffc52e"); p.dot(cx + 214 + 10 * sw, 262, 20, "#ffc52e"); }
  if (o.hat === "party") { const c = (q: G) => { q.moveTo(cx - 100, 160); q.lineTo(cx + 6, 12); q.lineTo(cx + 100, 160); q.quadraticCurveTo(cx, 124, cx - 100, 160); q.closePath(); }; shape(p, "#ffc52e", 0, c); clipTo(p, c, () => { for (let i = 0; i < 4; i++) p.stroke([[cx - 140, 210 - i * 52], [cx + 140, 150 - i * 52]], 20, "#e2453c"); }); shape(p, null, 14, c); shape(p, "#ffffff", 11, (q) => q.arc(cx + 6, 20, 20, 0, TAU)); }
};
/** the shark from the side, facing right, 1600 x 760 */
export const fxSharkS = (p: Pen, ex: SExpr, k: number, o: SOpt = {}) => {
  const ol = 18, sw = 26 * Math.sin(k * TAU);
  shape(p, SK_D, ol, (g) => { g.moveTo(300, 372); g.quadraticCurveTo(190, 300 + sw * 0.4, 90, 130 + sw); g.quadraticCurveTo(70, 250 + sw, 130, 380 + sw * 0.6); g.quadraticCurveTo(80, 500 + sw, 120, 600 + sw); g.quadraticCurveTo(220, 520 + sw * 0.4, 310, 440); g.closePath(); });
  shape(p, SK_D, ol, (g) => { g.moveTo(690, 232); g.quadraticCurveTo(700, 140, 640, 92); g.quadraticCurveTo(780, 110, 850, 212); g.closePath(); }); shape(p, SK_D, ol, (g) => { g.moveTo(400, 318); g.quadraticCurveTo(396, 262, 352, 232); g.quadraticCurveTo(450, 244, 500, 292); g.closePath(); });
  const body = (g: G) => { g.moveTo(270, 370); g.bezierCurveTo(480, 270, 760, 190, 1060, 190); g.bezierCurveTo(1300, 190, 1490, 270, 1496, 392); g.bezierCurveTo(1490, 500, 1330, 580, 1080, 600); g.bezierCurveTo(760, 620, 480, 520, 270, 440); g.closePath(); };
  shape(p, SK, 0, body); clipTo(p, body, () => { shape(p, SK_D, 0, (g) => { g.moveTo(240, 400); g.bezierCurveTo(620, 500, 900, 520, 1140, 510); g.lineTo(1140, 700); g.lineTo(240, 700); g.closePath(); }); shape(p, SK_L, 0, (g) => { g.moveTo(560, 640); g.bezierCurveTo(800, 520, 1000, 500, 1160, 490); g.quadraticCurveTo(1380, 480, 1560, 430); g.lineTo(1560, 700); g.lineTo(560, 700); g.closePath(); }); for (let i = 0; i < 5; i++) { const x = 1010 - i * 36, q: [number, number][] = []; for (let j = 0; j <= 14; j++) q.push([x - 14 * Math.sin((j / 14) * Math.PI), 330 + j * 9]); p.stroke(q, 12, "#524e68"); } });
  shape(p, null, ol, body);
  shape(p, SK_D, ol, (g) => { g.moveTo(800, 500); g.quadraticCurveTo(730, 610 + sw * 0.5, 640, 690 + sw); g.quadraticCurveTo(840, 690 + sw * 0.6, 960, 520); g.closePath(); });
  shape(p, INK, 0, (g) => g.ellipse(1440, 330, 12, 9, 0.4, 0, TAU));
  if (o.beard) { const b = (g: G) => { g.moveTo(1130, 520); g.bezierCurveTo(1100, 600, 1130, 700, 1190, 720); g.quadraticCurveTo(1240, 740, 1262, 690); g.quadraticCurveTo(1330, 690, 1360, 610); g.quadraticCurveTo(1400, 560, 1404, 500); g.quadraticCurveTo(1280, 560, 1130, 520); g.closePath(); }; shape(p, HAIR, 15, b); p.stroke([[1206, 580], [1200, 670]], 11, HAIR_D); p.stroke([[1290, 580], [1270, 650]], 11, HAIR_D); }
  if (ex === "grin" || ex === "wink") { const m = (g: G) => { g.moveTo(1190, 440); g.quadraticCurveTo(1340, 480, 1452, 430); g.quadraticCurveTo(1420, 540, 1300, 546); g.quadraticCurveTo(1210, 540, 1190, 440); g.closePath(); }; shape(p, "#5a1e28", 0, m); clipTo(p, m, () => { for (let i = 0; i < 11; i++) shape(p, "#ffffff", 0, (g) => { const x = 1180 + i * 27; g.moveTo(x, 430); g.lineTo(x + 27, 430); g.lineTo(x + 13, 494); g.closePath(); }); }); shape(p, null, 13, m); } else if (ex === "wow") shape(p, "#5a1e28", 12, (g) => g.ellipse(1370, 480, 34, 40, 0, 0, TAU)); else { const q: [number, number][] = []; for (let j = 0; j <= 20; j++) q.push([1190 + j * 13, 452 + 42 * Math.sin((j / 20) * Math.PI) - j * 0.8]); p.stroke(q, 15); }
  eyeS(p, 1250, 320, o.baby ? 66 : 52, ex === "wink" ? "grin" : ex, 1, o.look ?? 0.6);
  if (o.beard) shape(p, HAIR, 13, (g) => { g.moveTo(1160, 246); g.quadraticCurveTo(1220, 186, 1340, 232); g.quadraticCurveTo(1354, 262, 1322, 262); g.quadraticCurveTo(1230, 236, 1184, 276); g.quadraticCurveTo(1156, 276, 1160, 246); g.closePath(); });
};
/** a wall of shark with one enormous eye, 1400 x 2400, the skin edge on the left */
export const fxSharkEye = (p: Pen, look: number, lid: number) => {
  p.g.translate(0, 300); const skin = (g: G) => { g.moveTo(1420, -330); g.lineTo(900, -330); g.quadraticCurveTo(720, -170, 560, -20); g.bezierCurveTo(240, 260, 60, 620, 70, 960); g.bezierCurveTo(80, 1300, 260, 1600, 520, 1820); g.quadraticCurveTo(640, 1960, 800, 2130); g.lineTo(1420, 2130); g.closePath(); }; shape(p, SK, 0, skin); clipTo(p, skin, () => { shape(p, SK_D, 0, (g) => { g.moveTo(1060, -330); g.bezierCurveTo(1260, 500, 1260, 1200, 960, 2130); g.lineTo(1500, 2130); g.lineTo(1500, -330); g.closePath(); }); for (const [x, y, r] of [[330, 420, 20], [420, 330, 13], [960, 300, 20], [1080, 420, 13], [330, 1430, 18], [420, 1520, 12], [900, 1560, 20]]) p.dot(x, y, r, SK_D); }); shape(p, null, 26, skin);
  const E = (g: G) => g.ellipse(620, 860, 380, 400, 0, 0, TAU); shape(p, "#ffffff", 0, E); clipTo(p, E, () => { const ix = 620 + look * 90; shape(p, "#2fa5a0", 18, (g) => g.ellipse(ix, 880, 248, 262, 0, 0, TAU)); for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; p.stroke([[ix + 160 * Math.cos(a), 880 + 168 * Math.sin(a)], [ix + 218 * Math.cos(a), 880 + 230 * Math.sin(a)]], 13, "#6fd0c4"); } shape(p, INK, 0, (g) => g.ellipse(ix, 880, 142, 150, 0, 0, TAU)); shape(p, "#ffffff", 0, (g) => g.ellipse(ix - 70, 790, 50, 56, 0, 0, TAU)); shape(p, "#ffffff", 0, (g) => g.ellipse(ix + 62, 966, 22, 25, 0, 0, TAU));
    if (lid > 0) { shape(p, SK, 0, (g) => g.rect(200, 440, 840, 840 * lid)); p.stroke([[200, 440 + 840 * lid], [1040, 440 + 840 * lid]], 24); } }); shape(p, null, 30, E);
  shape(p, HAIR, 20, (g) => { g.moveTo(250, 420); g.quadraticCurveTo(440, 190, 960, 300); g.quadraticCurveTo(1040, 380, 960, 410); g.quadraticCurveTo(560, 310, 340, 500); g.quadraticCurveTo(230, 500, 250, 420); g.closePath(); });
};
/** the lens of an eye cut open, 1200 x 1200: n layers around the core, the core glowing */
export const fxOnion = (p: Pen, n: number, glowK: number) => {
  const C = ["#fff0a8", "#ffe07a", "#ffcf5a", "#ffbe48", "#f8aa3e", "#ee9636", "#e08330", "#cf712c"], N = 8, r0 = 170, dr = 48;
  for (let i = Math.ceil(n); i >= 1; i--) { const u = Math.min(1, n - i + 1), r = r0 + dr * (i - 1 + u); shape(p, C[i - 1], 15, (g) => g.arc(600, 600, r, 0, TAU)); if (u > 0.9) p.arc(600, 600, r - 20, r - 20, 205, 245, 9, "#fff6d8"); } void N;
  const s = p.g.createRadialGradient(600, 600, 20, 600, 600, r0); s.addColorStop(0, "#ffffff"); s.addColorStop(1, glowK > 0.5 ? "#c8f4ff" : "#e4faff"); p.g.fillStyle = s; p.g.beginPath(); p.g.arc(600, 600, r0, 0, TAU); p.g.fill(); shape(p, null, 17, (g) => g.arc(600, 600, r0, 0, TAU));
};
/** an amber lens like a marble, 200 x 200, with a happy face */
export const fxMarble = (p: Pen, faceOn: boolean) => { const c = (g: G) => g.arc(100, 100, 82, 0, TAU); shape(p, "#ffd25a", 0, c); clipTo(p, c, () => { shape(p, "#f2a83a", 0, (g) => g.ellipse(140, 146, 84, 66, -0.5, 0, TAU)); }); shape(p, null, 13, c); shape(p, "#fff6d8", 0, (g) => g.ellipse(66, 58, 20, 14, -0.6, 0, TAU)); if (faceOn) face(p, 100, 92, 0.5, "happy"); };
/** a lidded jar with a lens in it, 200 x 260 */
export const fxLensJar = (p: Pen, happy: boolean) => { const b = (g: G) => g.roundRect(22, 52, 156, 196, 30); shape(p, "#e6f7fd", 0, b); clipTo(p, b, () => { shape(p, "#a8e2f2", 0, (g) => g.rect(0, 104, 200, 170)); const c = (g: G) => g.arc(100, 172, 54, 0, TAU); shape(p, "#ffc94a", 0, c); clipTo(p, c, () => shape(p, "#f2a83a", 0, (g) => g.ellipse(128, 202, 56, 44, -0.5, 0, TAU))); shape(p, null, 10, c); face(p, 100, 166, 0.34, happy ? "happy" : "wow"); p.stroke([[44, 84], [44, 150]], 11, "#ffffff"); }); shape(p, null, 13, b); shape(p, "#e2653c", 12, (g) => g.roundRect(34, 14, 132, 44, 12)); };
/** the dating machine, 900 x 1000: a slot, a dial and a wave; on = lit */
export const fxMachine = (p: Pen, on: boolean, k: number) => {
  for (const x of [130, 690]) shape(p, "#3b4468", 14, (g) => g.rect(x, 900, 90, 86)); const b = (g: G) => g.roundRect(50, 130, 800, 790, 60); shape(p, "#4fb0a4", 0, b); clipTo(p, b, () => shape(p, "#3c9088", 0, (g) => g.rect(660, 100, 300, 900))); shape(p, null, 20, b);
  shape(p, "#e9eef2", 16, (g) => { g.moveTo(330, 134); g.lineTo(290, 20); g.lineTo(610, 20); g.lineTo(570, 134); g.closePath(); });
  shape(p, "#1d3a4a", 18, (g) => g.roundRect(130, 220, 640, 330, 34)); const L: [number, number][] = []; for (let i = 0; i <= 90; i++) { const v = i / 90, x = 160 + 580 * v; L.push([x, 480 - (on ? 200 * Math.exp(-(((v - 0.5) / 0.09) ** 2)) + 14 * Math.sin(v * 40 + k * TAU) : 10 * Math.sin(v * 30 + k * TAU))]); } p.stroke(L, 15, on ? "#8dff9a" : "#4f9a8a");
  for (let i = 0; i < 4; i++) shape(p, on && Math.floor(k * 8 + i) % 2 ? "#ffe23a" : ["#e2453c", "#ffb62e", "#3f8fdc", "#8c5ab8"][i], 13, (g) => g.arc(190 + i * 100, 650, 34, 0, TAU)); shape(p, "#fffaf0", 15, (g) => g.arc(680, 700, 86, 0, TAU)); const a = on ? -0.4 + 0.3 * Math.sin(k * TAU) : -2.4; p.stroke([[680, 700], [680 + 62 * Math.cos(a), 700 + 62 * Math.sin(a)]], 15, "#e2453c"); p.dot(680, 700, 15);
  shape(p, "#2b2f48", 15, (g) => g.roundRect(150, 760, 380, 90, 20));
};
/** round fishbowl, 700 x 760; the tenant is drawn between back and front */
export const fxBowl = (p: Pen, k: number) => {
  const b = (g: G) => { g.moveTo(210, 90); g.bezierCurveTo(-40, 230, -10, 640, 200, 700); g.lineTo(500, 700); g.bezierCurveTo(710, 640, 740, 230, 490, 90); g.closePath(); }; shape(p, "#e9f8fd", 0, b);
  clipTo(p, b, () => { const y = (x: number) => 220 + 9 * Math.sin(x / 50 + k * TAU); shape(p, "#7fd2ea", 0, (g) => { g.moveTo(0, 760); for (let x = 0; x <= 700; x += 20) g.lineTo(x, y(x)); g.lineTo(700, 760); g.closePath(); }); shape(p, "#5bbcd8", 0, (g) => g.ellipse(620, 520, 150, 330, 0.2, 0, TAU)); shape(p, "#f2d79a", 0, (g) => g.ellipse(350, 730, 330, 80, 0, 0, TAU)); p.g.save(); p.g.translate(350 - 550 * 0.5, 215 + 10 * Math.sin(k * TAU)); p.g.scale(0.5, 0.5); p.g.translate(0, -90); fxSharkF(p, k > 0.9 ? "grin" : "calm", [40 + 30 * Math.sin(k * TAU), 40 - 30 * Math.sin(k * TAU)], k, { baby: true }); p.g.restore(); for (const [x, y0, r] of [[150, 420, 15], [560, 330, 19], [580, 460, 12]]) p.arc(x, y0 - 60 * k, r, r, 0, 360, 8, "#ffffff"); });
  shape(p, null, 20, b); shape(p, "#e9f8fd", 17, (g) => g.ellipse(350, 90, 156, 34, 0, 0, TAU)); const h: [number, number][] = []; for (let i = 0; i <= 20; i++) { const a = 2.5 + i * 0.045; h.push([350 + 270 * Math.cos(a), 420 - 250 * Math.sin(a)]); } p.stroke(h, 20, "#ffffff");
};
/** birthday cake with one candle for every few years, 900 x 760 (plate at y = 720); lit = share of the candles that burn */
export const fxCakeBig = (p: Pen, lit: number, k: number) => { const cs = ["#3f8fdc", "#ffd23a", "#2fa56a", "#ff7ab0", "#8c5ab8"]; const row = (n: number, x0: number, x1: number, y: number, h: number, s: number) => { for (let i = 0; i < n; i++) { const v = i / (n - 1), x = x0 + (x1 - x0) * v, dy = 16 * (2 * v - 1) ** 2; p.stroke([[x, y + dy], [x, y - h + dy]], 27); p.stroke([[x, y + dy], [x, y - h + dy]], 14, cs[(i + s) % 5]); if ((i * 7 + s * 3) % n < lit * n) { const f = 5 * Math.sin(k * TAU + i * 2); shape(p, "#ffb62e", 7, (g) => { g.moveTo(x + f, y - h - 54 + dy); g.quadraticCurveTo(x + 22, y - h - 14 + dy, x, y - h - 6 + dy); g.quadraticCurveTo(x - 22, y - h - 14 + dy, x + f, y - h - 54 + dy); g.closePath(); }); } } }; p.g.save(); p.g.translate(0, 180); row(11, 250, 650, 80, 86, 0); fxCake(p); row(5, 128, 212, 268, 70, 1); row(5, 688, 772, 268, 70, 2); p.g.restore(); };
export const fxFish = (p: Pen, c: string, k: number) => { const w = 12 * Math.sin(k * TAU); shape(p, c, 11, (g) => { g.moveTo(70, 90); g.lineTo(16, 46 + w); g.quadraticCurveTo(34, 90, 16, 136 + w); g.closePath(); }); const b = (g: G) => g.ellipse(150, 90, 92, 54, 0, 0, TAU); shape(p, c, 0, b); clipTo(p, b, () => { for (const x of [110, 156]) p.stroke([[x, 20], [x, 160]], 17, "#ffffff"); }); shape(p, null, 12, b); shape(p, "#ffffff", 7, (g) => g.arc(202, 78, 17, 0, TAU)); p.dot(206, 80, 8); };
export const fxBubble = (p: Pen) => { shape(p, "rgba(214,246,255,.75)", 0, (g) => g.arc(100, 100, 82, 0, TAU)); p.arc(100, 100, 82, 82, 0, 360, 13, "#ffffff"); p.arc(100, 100, 54, 54, 200, 250, 15, "#ffffff"); };
export const fxPoolSplash = (p: Pen, u: number) => { const q = (g: G) => { g.moveTo(20, 190); for (let i = 0; i < 9; i++) { const x = 20 + i * 95.5, h = [60, 110, 80, 130, 90, 120, 76, 104, 60][i] * (0.75 + 0.25 * Math.sin(u * TAU + i * 1.7)); g.quadraticCurveTo(x + 20, 190 - h, x + 48, 190 - h); g.quadraticCurveTo(x + 78, 190 - h, x + 95.5, 190 - 24); } g.quadraticCurveTo(450, 260, 20, 190); g.closePath(); }; shape(p, "#e9fbff", 13, q); };
export const fxDate = (p: Pen, k: number) => { shape(p, "#ffffff", 12, (g) => g.roundRect(20, 40, 180, 190, 16)); shape(p, ["#e2453c", "#3f8fdc", "#2fa56a"][k % 3], 0, (g) => g.roundRect(27, 47, 166, 50, 8)); p.stroke([[27, 98], [193, 98]], 9); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) p.dot(56 + i * 36, 128 + j * 34, 9, (i + j * 4) % 5 === k % 5 ? "#e2453c" : "#c9cdd8"); };
export const fxRuler = (p: Pen) => { shape(p, "#ffd25a", 13, (g) => g.roundRect(20, 20, 110, 960, 12)); for (let i = 1; i < 16; i++) p.stroke([[24, 20 + i * 60], [i % 2 ? 58 : 82, 20 + i * 60]], 9); };
/** red-carpet cushion under the bowl, 760 x 200 */

// ---------------- the stepwell story ----------------
export type MExpr = "calm" | "grin" | "wow" | "wink" | "sly" | "sleep";
/** cartoon eye pair part: lid = the colour behind the eyes */
const eyeC = (p: Pen, x: number, y: number, r: number, ex: MExpr, side: number, look: number, lid: string) => {
  if (ex === "grin" || (ex === "wink" && side > 0)) { p.arc(x, y + r * 0.35, r * 0.92, r * 0.85, 200, 340, r * 0.36); return; }
  if (ex === "sleep") { p.arc(x, y - r * 0.3, r * 0.92, r * 0.8, 20, 160, r * 0.34); return; }
  const R = ex === "wow" ? r * 1.2 : r; shape(p, "#ffffff", r * 0.28, (g) => g.ellipse(x, y, R, R * 1.05, 0, 0, TAU)); shape(p, INK, 0, (g) => g.arc(x + look * R * 0.38, y + R * 0.08, ex === "wow" ? R * 0.36 : R * 0.52, 0, TAU)); shape(p, "#ffffff", 0, (g) => g.arc(x + look * R * 0.38 - R * 0.16, y - R * 0.14, R * 0.16, 0, TAU));
  if (ex === "sly") { clipTo(p, (g) => g.ellipse(x, y, R + 1, R * 1.05 + 1, 0, 0, TAU), () => { shape(p, lid, 0, (g) => g.rect(x - 2 * R, y - 2 * R, 4 * R, R * 1.55)); p.stroke([[x - 2 * R, y - R * 0.42], [x + 2 * R, y - R * 0.42]], r * 0.26); }); shape(p, null, r * 0.28, (g) => g.ellipse(x, y, R, R * 1.05, 0, 0, TAU)); }
};
const mouthC = (p: Pen, x: number, y: number, w: number, ex: MExpr) => {
  if (ex === "wow") { shape(p, "#5a1e28", w * 0.1, (g) => g.ellipse(x, y + w * 0.16, w * 0.24, w * 0.3, 0, 0, TAU)); return; }
  if (ex === "calm" || ex === "sly" || ex === "sleep") { p.arc(x, y - w * 0.12, w * (ex === "sleep" ? 0.26 : 0.5), w * 0.28, 25, 155, w * 0.09); return; }
  const m = (g: G) => { g.moveTo(x - w * 0.6, y - w * 0.08); g.quadraticCurveTo(x, y + w * 0.06, x + w * 0.6, y - w * 0.08); g.quadraticCurveTo(x + w * 0.5, y + w * 0.56, x, y + w * 0.58); g.quadraticCurveTo(x - w * 0.5, y + w * 0.56, x - w * 0.6, y - w * 0.08); g.closePath(); };
  shape(p, "#5a1e28", 0, m); clipTo(p, m, () => { shape(p, "#ffffff", 0, (g) => g.rect(x - w, y - w * 0.2, 2 * w, w * 0.32)); shape(p, "#ff8a9a", 0, (g) => g.ellipse(x, y + w * 0.6, w * 0.32, w * 0.22, 0, 0, TAU)); }); shape(p, null, w * 0.09, m);
};
const hand = (p: Pen, x: number, y: number, r = 24) => p.ell(x, y, r, r, INK, 0);
const MUD = "#96613c", MUD_D = "#744728", MUD_L = "#b98052", NOTE = "#b7a4e4", NOTE_D = "#9580cc", NOTE_L = "#dccff6", STONE = "#e6b878", STONE_D = "#bd8748", STONE_L = "#f6d8a4";
/** a cartoon hundred with a face, arms and legs: clearly not a banknote (no emblem, portrait, bank name or serial number). 1300 x 1000,
 *  feet at y = 970. back = the side with a little drawing of the stepwell; arms = degrees up from hanging [left, right] */
export const fxNote = (p: Pen, back: boolean, ex: MExpr, arms: [number, number], k: number, look = 0, legs = true) => {
  const sw = Math.sin(k * TAU), x0 = 150, y0 = 190, W = 1000, H = 540;
  if (legs) for (const s of [-1, 1]) { p.stroke([[650 + s * 170, 700], [650 + s * (178 + 6 * sw), 940]], 24); p.stroke([[650 + s * 172, 950], [650 + s * 236, 954]], 34); }
  for (const s of [-1, 1]) { const a = ((s < 0 ? arms[0] : arms[1]) * Math.PI) / 180, sx = 650 + s * (W / 2 - 6), sy = 500, ex2 = sx + s * Math.sin(a) * 60 + s * 26, ey = sy + Math.cos(a) * 95, hx = ex2 + s * Math.sin(a * 1.12) * 62, hy = ey + Math.cos(a * 1.12) * 98; p.stroke([[sx, sy], [ex2, ey], [hx, hy]], 24); hand(p, hx, hy, 27); }
  const e = 13 * sw, b = (g: G) => { g.moveTo(x0 + 34, y0); g.bezierCurveTo(x0 + 330, y0 - 26 - e, x0 + 640, y0 + 30 + e, x0 + W - 34, y0); g.quadraticCurveTo(x0 + W, y0, x0 + W, y0 + 36); g.lineTo(x0 + W, y0 + H - 36); g.quadraticCurveTo(x0 + W, y0 + H, x0 + W - 34, y0 + H); g.bezierCurveTo(x0 + 640, y0 + H + 30 + e, x0 + 330, y0 + H - 26 - e, x0 + 34, y0 + H); g.quadraticCurveTo(x0, y0 + H, x0, y0 + H - 36); g.lineTo(x0, y0 + 36); g.quadraticCurveTo(x0, y0, x0 + 34, y0); g.closePath(); };
  shape(p, NOTE, 0, b); clipTo(p, b, () => { shape(p, NOTE_D, 0, (g) => { g.moveTo(x0, y0 + H - 70); g.quadraticCurveTo(650, y0 + H - 34, x0 + W, y0 + H - 70); g.lineTo(x0 + W, y0 + H + 60); g.lineTo(x0, y0 + H + 60); g.closePath(); });
    p.g.strokeStyle = NOTE_L; p.g.lineWidth = 13; p.g.beginPath(); p.g.roundRect(x0 + 40, y0 + 44, W - 80, H - 100, 26); p.g.stroke();
    if (back) { // our own little stepwell: walls, stairs going down, pillars
      const q = (g: G) => g.roundRect(330, 270, 640, 370, 26); shape(p, "#fff3dc", 0, q); clipTo(p, q, () => { shape(p, "#a9dcf4", 0, (g) => g.rect(330, 270, 640, 110)); shape(p, "#8ccc64", 0, (g) => g.rect(330, 372, 640, 40)); for (let i = 0; i < 6; i++) shape(p, i % 2 ? STONE_D : STONE, 6, (g) => { const m = i * 46; g.moveTo(352 + m, 408 + i * 38); g.lineTo(948 - m, 408 + i * 38); g.lineTo(948 - m, 660); g.lineTo(352 + m, 660); g.closePath(); }); for (const x of [470, 600, 700, 830]) { shape(p, STONE_L, 7, (g) => g.rect(x - 15, 352, 30, 120)); shape(p, STONE, 7, (g) => g.rect(x - 28, 336, 56, 22)); } shape(p, STONE, 7, (g) => g.rect(430, 312, 440, 26)); }); shape(p, null, 12, q); } });
  shape(p, null, 19, b);
  if (back) { num(p, "100", 235, 335, 118, "#ffffff", 20); num(p, "100", 1068, 610, 118, "#ffffff", 20); return; }
  num(p, "100", 262, 330, 138, "#ffffff", 22); num(p, "100", 1040, 616, 138, "#ffffff", 22);
  for (const s of [-1, 1]) { eyeC(p, 650 + s * 112, 420, 54, ex, s, look, NOTE); shape(p, "#e59ac8", 0, (g) => g.ellipse(650 + s * 210, 512, 38, 24, 0, 0, TAU)); } mouthC(p, 650, 520, 130, ex);
};
/** the hero of the story: a friendly heap of river mud. 1200 x 1100, base at y = 1060; arms = degrees up from hanging */
export const fxMud = (p: Pen, ex: MExpr, arms: [number, number], k: number, o: { cape?: boolean; medal?: boolean; look?: number } = {}) => {
  const sw = Math.sin(k * TAU), cw = Math.cos(k * TAU), cx = 600;
  if (o.cape) { const c = (g: G) => { g.moveTo(cx - 170, 470); g.bezierCurveTo(cx - 420, 560, cx - 520 + 24 * sw, 760, cx - 560 + 34 * sw, 930); g.quadraticCurveTo(cx - 470, 900, cx - 420 + 20 * cw, 960); g.quadraticCurveTo(cx - 330, 920, cx - 250, 985); g.lineTo(cx + 250, 985); g.quadraticCurveTo(cx + 330, 920, cx + 420 + 20 * cw, 960); g.quadraticCurveTo(cx + 470, 900, cx + 560 + 34 * sw, 930); g.bezierCurveTo(cx + 520 + 24 * sw, 760, cx + 420, 560, cx + 170, 470); g.closePath(); }; shape(p, "#e2453c", 0, c); clipTo(p, c, () => { for (const s of [-1, 1]) shape(p, "#b22f30", 0, (g) => { g.moveTo(cx + s * 200, 500); g.quadraticCurveTo(cx + s * 380, 720, cx + s * 400, 1000); g.lineTo(cx + s * 330, 1000); g.quadraticCurveTo(cx + s * 320, 740, cx + s * 180, 560); g.closePath(); }); }); shape(p, null, 19, c); }
  for (const s of [-1, 1]) { const a = ((s < 0 ? arms[0] : arms[1]) * Math.PI) / 180, sx = cx + s * 236, sy = 640, mx = sx + s * (Math.sin(a) * 90 + 34), my = sy + Math.cos(a) * 118, hx = mx + s * Math.sin(a * 1.15) * 84, hy = my + Math.cos(a * 1.15) * 112; p.stroke([[sx, sy], [mx, my], [hx, hy]], 78); p.stroke([[sx - s * 30, sy], [mx, my], [hx, hy]], 44, MUD); shape(p, MUD, 17, (g) => g.arc(hx, hy, 50, 0, TAU)); }
  const b = (g: G) => { g.moveTo(cx, 170 + 8 * sw); g.bezierCurveTo(cx + 90, 150 + 8 * sw, cx + 250, 250, cx + 270, 440); g.bezierCurveTo(cx + 284, 600, cx + 300, 720, cx + 360, 830); g.quadraticCurveTo(cx + 480, 880, cx + 500, 970); g.quadraticCurveTo(cx + 500, 1062, cx + 380, 1058); g.lineTo(cx - 380, 1058); g.quadraticCurveTo(cx - 500, 1062, cx - 500, 970); g.quadraticCurveTo(cx - 480, 880, cx - 360, 830); g.bezierCurveTo(cx - 300, 720, cx - 284, 600, cx - 270, 440); g.bezierCurveTo(cx - 250, 250, cx - 90, 150 + 8 * sw, cx, 170 + 8 * sw); g.closePath(); };
  shape(p, MUD, 0, b); clipTo(p, b, () => { shape(p, MUD_D, 0, (g) => { g.moveTo(cx + 130, 120); g.bezierCurveTo(cx + 250, 420, cx + 190, 780, cx + 300, 1100); g.lineTo(cx + 620, 1100); g.lineTo(cx + 620, 120); g.closePath(); }); for (const [x, y, w, h] of [[cx - 150, 300, 50, 30], [cx - 290, 900, 84, 28], [cx + 40, 960, 110, 26]]) shape(p, MUD_L, 0, (g) => g.ellipse(x, y, w, h, -0.3, 0, TAU)); });
  shape(p, null, 20, b);
  for (const s of [-1, 1]) shape(p, s < 0 ? "#5fb04e" : "#7fcb5e", 14, (g) => { const y = 176 + 8 * sw; g.moveTo(cx, y - 46); g.bezierCurveTo(cx + s * 20, y - 130, cx + s * 100, y - 160 + 6 * cw, cx + s * 150, y - 128 + 10 * cw); g.bezierCurveTo(cx + s * 130, y - 60, cx + s * 60, y - 34, cx, y - 46); g.closePath(); }); p.stroke([[cx, 184 + 8 * sw], [cx, 122 + 8 * sw]], 22); // a seedling: he is good soil
  for (const [x, y, r] of [[cx - 330, 962, 26], [cx + 300, 1000, 22], [cx - 90, 1012, 18]]) shape(p, "#d9b48a", 10, (g) => g.ellipse(x, y, r * 1.25, r, 0.2, 0, TAU));
  // one drip rolling down the brow
  const dy = 40 * ((k * 1) % 1); shape(p, MUD_L, 0, (g) => g.ellipse(cx + 190, 300 + dy, 16, 26, 0, 0, TAU));
  for (const s of [-1, 1]) eyeC(p, cx + s * 98, 440, 60, ex, s, o.look ?? 0, MUD); mouthC(p, cx, 560, 140, ex);
  if (o.cape) { shape(p, "#ffc52e", 13, (g) => g.arc(cx, 712, 44, 0, TAU)); p.stroke([[cx - 44, 700], [cx - 212, 640]], 28); p.stroke([[cx + 44, 700], [cx + 212, 640]], 28); p.stroke([[cx - 46, 700], [cx - 210, 641]], 10, "#e2453c"); p.stroke([[cx + 46, 700], [cx + 210, 641]], 10, "#e2453c"); }
  if (o.medal) { for (const s of [-1, 1]) { p.stroke([[cx + s * 150, 660], [cx, 800]], 44); p.stroke([[cx + s * 150, 660], [cx, 800]], 24, s < 0 ? "#3f8fdc" : "#ffffff"); } shape(p, GOLD, 16, (g) => g.arc(cx, 838, 74, 0, TAU)); shape(p, GOLD_L, 0, (g) => g.arc(cx, 838, 48, 0, TAU)); shape(p, GOLD_D, 0, (g) => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i / 10) * TAU, r = i % 2 ? 15 : 36; g.lineTo(cx + r * Math.cos(a), 838 + r * Math.sin(a)); } g.closePath(); }); }
};
/** the late king: a framed cartoon portrait with a marigold garland. 700 x 900 */
export const fxPortrait = (p: Pen) => {
  shape(p, GOLD, 18, (g) => g.roundRect(60, 40, 580, 760, 60)); shape(p, GOLD_D, 0, (g) => g.roundRect(100, 80, 500, 680, 40)); const q = (g: G) => g.roundRect(116, 96, 468, 648, 34); shape(p, "#8fd0c4", 0, q);
  clipTo(p, q, () => { shape(p, "#a9e0d4", 0, (g) => g.arc(350, 380, 230, 0, TAU)); shape(p, "#e2653c", 16, (g) => { g.moveTo(130, 780); g.quadraticCurveTo(160, 590, 350, 580); g.quadraticCurveTo(540, 590, 570, 780); g.closePath(); }); shape(p, GOLD, 10, (g) => g.arc(350, 640, 24, 0, TAU)); shape(p, "#d59a68", 17, (g) => g.ellipse(350, 420, 146, 152, 0, 0, TAU)); });
  shape(p, "#c8322c", 17, (g) => { g.moveTo(190, 352); g.bezierCurveTo(180, 190, 300, 150, 350, 150); g.bezierCurveTo(400, 150, 520, 190, 510, 352); g.quadraticCurveTo(350, 300, 190, 352); g.closePath(); }); shape(p, GOLD, 12, (g) => g.ellipse(350, 248, 30, 38, 0, 0, TAU)); shape(p, "#2fa56a", 0, (g) => g.arc(350, 248, 14, 0, TAU));
  for (const s of [-1, 1]) { p.arc(350 + s * 58, 410, 27, 24, 200, 340, 12); shape(p, INK, 0, (g) => { g.moveTo(350, 466); g.quadraticCurveTo(350 + s * 50, 446, 350 + s * 92, 486); g.quadraticCurveTo(350 + s * 104, 458, 350 + s * 112, 452); g.quadraticCurveTo(350 + s * 100, 508, 350 + s * 48, 494); g.closePath(); }); } p.arc(350, 492, 44, 28, 25, 155, 11);
  shape(p, null, 13, q); for (let i = 0; i <= 22; i++) { const v = i / 22, x = 60 + 580 * v, y = 60 + 640 * Math.sin(v * Math.PI) ** 0.62; shape(p, i % 2 ? "#ffb62e" : "#ff8a2e", 9, (g) => g.arc(x, y + 60, 31, 0, TAU)); }
};
/** a stone temple tower seen from the front, 1000 x 1100, ground line at y = 1080 */
export const fxTemple = (p: Pen, ex: MExpr | null) => {
  const lv: [number, number, number][] = [[430, 1080, 960], [370, 960, 830], [306, 830, 700], [240, 700, 570], [178, 570, 450], [118, 450, 340], [66, 340, 246]]; // seven tiers
  lv.forEach(([w, y1, y0], i) => { shape(p, i % 2 ? STONE : STONE_L, 16, (g) => { g.moveTo(500 - w, y1); g.lineTo(500 - w * 0.93, y0); g.lineTo(500 + w * 0.93, y0); g.lineTo(500 + w, y1); g.closePath(); }); shape(p, STONE_D, 0, (g) => { g.moveTo(500 + w * 0.62, y1 - 8); g.lineTo(500 + w * 0.6, y0 + 8); g.lineTo(500 + w * 0.93 - 9, y0 + 8); g.lineTo(500 + w - 9, y1 - 8); g.closePath(); });
    const n = 6 - i; for (let j = 0; j < n; j++) { const x = 500 + (j - (n - 1) / 2) * 118; if (i === 0 && ex) continue; shape(p, "#8a5a34", 10, (g) => { g.moveTo(x - 30, y1 - 16); g.lineTo(x - 30, y0 + 56); g.quadraticCurveTo(x - 28, y0 + 26, x, y0 + 20); g.quadraticCurveTo(x + 28, y0 + 26, x + 30, y0 + 56); g.lineTo(x + 30, y1 - 16); g.closePath(); }); } });
  shape(p, GOLD, 13, (g) => g.ellipse(500, 214, 52, 34, 0, 0, TAU)); shape(p, GOLD, 13, (g) => { g.moveTo(474, 190); g.quadraticCurveTo(500, 150, 500, 90); g.quadraticCurveTo(500, 150, 526, 190); g.closePath(); });
};
/** a brown river wave, 1800 x 900 */
export const fxWave = (p: Pen, k: number) => {
  const s = 30 * Math.sin(k * TAU), b = (g: G) => { g.moveTo(0, 900); g.lineTo(0, 330 + s); g.bezierCurveTo(140, 180 + s, 300, 190, 420, 300 - s); g.bezierCurveTo(520, 120, 760, 60 + s, 900, 200); g.bezierCurveTo(1040, 60 + s, 1280, 120, 1380, 300 + s); g.bezierCurveTo(1500, 190, 1660, 180 - s, 1800, 330 - s); g.lineTo(1800, 900); g.closePath(); };
  shape(p, "#5fa8c8", 0, b); clipTo(p, b, () => { shape(p, "#a87a50", 0, (g) => { g.moveTo(0, 900); g.lineTo(0, 560 - s); g.bezierCurveTo(300, 440, 500, 640, 900, 500 + s); g.bezierCurveTo(1300, 420, 1500, 660, 1800, 540); g.lineTo(1800, 900); g.closePath(); }); shape(p, MUD, 0, (g) => { g.moveTo(0, 900); g.lineTo(0, 740 + s); g.bezierCurveTo(400, 620, 700, 800, 1000, 690 - s); g.bezierCurveTo(1300, 620, 1600, 800, 1800, 720); g.lineTo(1800, 900); g.closePath(); }); });
  shape(p, null, 20, b); const f = (x: number, y: number, r: number) => shape(p, "#ffffff", 14, (g) => g.arc(x, y, r, 0, TAU)); const F: [number, number, number][] = [[60, 330 + s, 60], [170, 262 + s, 52], [290, 248, 58], [420, 312 - s, 56], [560, 214, 62], [690, 150 + s, 66], [800, 160, 54], [900, 214, 60], [1010, 158, 56], [1120, 148 + s, 66], [1250, 212, 62], [1380, 312 + s, 56], [1510, 248, 58], [1630, 256 - s, 52], [1740, 330 - s, 60]]; for (const a of F) f(...a); for (const [x, y, r] of F) shape(p, "#ffffff", 0, (g) => g.arc(x, y, r - 5, 0, TAU));
};
/** a goat standing on something, 700 x 620, hooves at y = 600; k = chewing */
export const fxGoat = (p: Pen, k: number, ex: MExpr) => {
  const c = 8 * Math.sin(k * TAU), W = "#fff6e6", D = "#e2cfb0"; for (const x of [210, 268, 402, 456]) { p.stroke([[x, 400], [x, 580]], 46); p.stroke([[x, 400], [x, 560]], 20, W); }
  p.stroke([[150, 300], [96, 236]], 46); p.stroke([[150, 300], [98, 240]], 20, W); const b = (g: G) => g.ellipse(332, 340, 206, 118, 0, 0, TAU); shape(p, W, 0, b); clipTo(p, b, () => shape(p, D, 0, (g) => g.ellipse(332, 470, 220, 90, 0, 0, TAU))); shape(p, null, 17, b); shape(p, "#c98a4e", 0, (g) => g.ellipse(290, 292, 70, 34, 0, 0, TAU));
  for (const s of [-1, 1]) { p.stroke([[530 + s * 34, 110], [520 + s * 62, 40], [488 + s * 70, 14]], 34); p.stroke([[530 + s * 34, 110], [520 + s * 62, 42], [492 + s * 70, 18]], 14, "#a8845a"); shape(p, D, 14, (g) => g.ellipse(530 + s * 108, 158, 52, 22, s * 0.35, 0, TAU)); }
  const h = (g: G) => { g.moveTo(530, 88); g.bezierCurveTo(640, 90, 626, 200, 598, 262 + c); g.quadraticCurveTo(530, 312 + c, 462, 262 + c); g.bezierCurveTo(434, 200, 420, 90, 530, 88); g.closePath(); }; shape(p, W, 17, h); shape(p, D, 13, (g) => { g.moveTo(502, 288 + c); g.quadraticCurveTo(530, 390 + c, 558, 288 + c); g.closePath(); });
  for (const s of [-1, 1]) eyeC(p, 530 + s * 42, 170, 25, ex, s, 0.3, W); p.arc(530, 236 + c, 26, 16, 20, 160, 10); p.stroke([[556, 250 + c], [612, 270 + c], [640, 250 + c]], 11, "#4c9c54");
};
/** one sandstone dancer in a pointed niche, 1000 x 1300 */
export const fxRelief = (p: Pen, ex: MExpr) => {
  const g0 = p.g, L = "#a8703a"; shape(p, STONE, 18, (g) => g.rect(30, 30, 940, 1240)); for (const x of [92, 908]) { shape(p, STONE_L, 13, (g) => g.rect(x - 40, 60, 80, 1180)); for (let i = 0; i < 6; i++) shape(p, STONE_D, 0, (g) => { const y = 160 + i * 196; g.moveTo(x, y - 44); g.lineTo(x + 26, y); g.lineTo(x, y + 44); g.lineTo(x - 26, y); g.closePath(); }); }
  const n = (g: G) => { g.moveTo(168, 1220); g.lineTo(168, 430); g.bezierCurveTo(168, 230, 380, 190, 500, 84); g.bezierCurveTo(620, 190, 832, 230, 832, 430); g.lineTo(832, 1220); g.closePath(); }; shape(p, "#9a6636", 0, n); clipTo(p, n, () => shape(p, "#ad7640", 0, (g) => g.arc(500, 560, 290, 0, TAU))); shape(p, null, 16, n); g0.lineJoin = "round";
  // legs in a dancing bend, on a lotus
  shape(p, STONE_L, 14, (g) => { g.moveTo(290, 1216); for (let i = 0; i < 6; i++) { const x = 290 + i * 70; g.quadraticCurveTo(x + 4, 1130, x + 35, 1112); g.quadraticCurveTo(x + 66, 1130, x + 70, 1216); } g.closePath(); });
  const limb = (q: [number, number][], w: number) => { p.stroke(q, w + 28); p.stroke(q, w, STONE_L); }; limb([[455, 840], [362, 960], [440, 1096]], 66); limb([[545, 840], [640, 950], [560, 1096]], 66);
  limb([[420, 560], [300, 640], [278, 480]], 44); limb([[580, 560], [716, 610], [742, 760]], 44); for (const [x, y] of [[278, 462], [744, 776]]) shape(p, STONE_L, 13, (g) => g.arc(x, y, 34, 0, TAU));
  shape(p, STONE_L, 15, (g) => { g.moveTo(410, 540); g.quadraticCurveTo(500, 500, 590, 540); g.quadraticCurveTo(570, 680, 556, 730); g.quadraticCurveTo(640, 800, 630, 900); g.quadraticCurveTo(500, 950, 370, 900); g.quadraticCurveTo(360, 800, 444, 730); g.quadraticCurveTo(430, 680, 410, 540); g.closePath(); });
  shape(p, STONE_D, 12, (g) => { g.moveTo(376, 838); g.quadraticCurveTo(500, 900, 624, 838); g.lineTo(630, 900); g.quadraticCurveTo(500, 956, 370, 900); g.closePath(); }); for (let i = 0; i < 5; i++) shape(p, STONE_L, 8, (g) => g.arc(420 + i * 40, 892 + 12 * Math.sin((i / 4) * Math.PI), 13, 0, TAU)); for (let i = 0; i < 7; i++) shape(p, STONE_D, 8, (g) => g.arc(430 + i * 23.3, 556 + 42 * Math.sin((i / 6) * Math.PI), 12, 0, TAU));
  shape(p, STONE_L, 16, (g) => g.ellipse(500, 390, 112, 122, 0, 0, TAU)); shape(p, STONE_D, 14, (g) => { g.moveTo(384, 350); g.quadraticCurveTo(400, 250, 440, 262); g.quadraticCurveTo(470, 176, 500, 160); g.quadraticCurveTo(530, 176, 560, 262); g.quadraticCurveTo(600, 250, 616, 350); g.quadraticCurveTo(500, 290, 384, 350); g.closePath(); }); shape(p, STONE_L, 9, (g) => g.arc(500, 258, 20, 0, TAU)); for (const s of [-1, 1]) { shape(p, STONE_D, 11, (g) => g.arc(500 + s * 122, 440, 25, 0, TAU)); }
  if (ex === "sleep") for (const s of [-1, 1]) p.arc(500 + s * 46, 384, 26, 20, 20, 160, 11, L); else for (const s of [-1, 1]) p.arc(500 + s * 46, 398, 26, 24, 200, 340, 12); p.arc(500, 432, 40, 28, 25, 155, 11);
};
/** a sheet of wet mud over a wall: 900 x 1400, its ragged top edge at u (0 = covers all, 1 = gone below); k = drip phase */
export const fxMudSheet = (p: Pen, u: number, k: number) => {
  const y = -60 + 1500 * u, q = (g: G) => { g.moveTo(-40, 1440); g.lineTo(-40, y); for (let i = 0; i < 6; i++) { const x = -40 + i * 163, d = [60, 130, 40, 150, 80, 110][i]; g.bezierCurveTo(x + 34, y + d, x + 60, y + d + 20 * Math.sin(k * TAU + i), x + 82, y + d * 0.4); g.bezierCurveTo(x + 104, y - 30, x + 140, y - 20, x + 163, y); } g.lineTo(940, 1440); g.closePath(); };
  shape(p, MUD, 0, q); clipTo(p, q, () => { for (let i = 0; i < 16; i++) if (!(u < 0.01 && Math.abs(40 + ((i * 257) % 830) - 450) < 230 && Math.abs(((i * 397) % 1300) - 620) < 330)) shape(p, i % 2 ? MUD_L : MUD_D, 0, (g) => g.ellipse(40 + ((i * 257) % 830), y + 170 + ((i * 397) % 1300), 60 + 12 * (i % 3), 17, -0.1, 0, TAU)); }); if (u > 0.01) shape(p, null, 13, q);
};
/** the front of a shirt pocket, 1300 x 1000 */
export const fxPocket = (p: Pen) => { const q = (g: G) => { g.moveTo(90, 60); g.lineTo(1210, 60); g.lineTo(1210, 720); g.quadraticCurveTo(1200, 800, 1130, 830); g.lineTo(650, 960); g.lineTo(170, 830); g.quadraticCurveTo(100, 800, 90, 720); g.closePath(); }; shape(p, "#ff9a4a", 0, q); clipTo(p, q, () => { shape(p, "#e87c30", 0, (g) => g.rect(980, 0, 400, 1000)); shape(p, "#ffb877", 0, (g) => g.rect(60, 40, 1200, 130)); }); shape(p, null, 22, q); p.stroke([[90, 176], [1210, 176]], 15); p.g.setLineDash([46, 30]); p.g.strokeStyle = "#fff3dc"; p.g.lineWidth = 12; p.g.lineCap = "round"; p.g.beginPath(); p.g.moveTo(136, 220); p.g.lineTo(136, 716); p.g.quadraticCurveTo(146, 772, 188, 790); p.g.lineTo(650, 914); p.g.lineTo(1112, 790); p.g.quadraticCurveTo(1154, 772, 1164, 716); p.g.lineTo(1164, 220); p.g.stroke(); p.g.setLineDash([]); shape(p, "#fff3dc", 14, (g) => g.arc(650, 116, 34, 0, TAU)); for (const s of [-1, 1]) shape(p, INK, 0, (g) => g.arc(650 + s * 11, 116, 6, 0, TAU)); };
/** a digger's wide brush, 300 x 700, bristles down */
export const fxBrush = (p: Pen) => { shape(p, "#c98f56", 15, (g) => g.roundRect(118, 20, 64, 380, 30)); shape(p, "#8fb4d0", 15, (g) => g.rect(50, 390, 200, 90)); shape(p, "#ffe2a0", 15, (g) => { g.moveTo(50, 480); g.lineTo(250, 480); g.lineTo(272, 660); g.quadraticCurveTo(150, 690, 28, 660); g.closePath(); }); for (let i = 0; i < 5; i++) p.stroke([[84 + i * 33, 510], [78 + i * 36, 640]], 9, "#d9a860"); };
/** a sun or moon with a face, 300 x 300 */
export const fxOrb = (p: Pen, moon: boolean) => { if (!moon) for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; shape(p, "#ffb62e", 10, (g) => { g.moveTo(150 + 92 * Math.cos(a - 0.2), 150 + 92 * Math.sin(a - 0.2)); g.lineTo(150 + 140 * Math.cos(a), 150 + 140 * Math.sin(a)); g.lineTo(150 + 92 * Math.cos(a + 0.2), 150 + 92 * Math.sin(a + 0.2)); g.closePath(); }); } shape(p, moon ? "#eef3ff" : "#ffe23a", 13, (g) => g.arc(150, 150, 94, 0, TAU)); if (moon) for (const [x, y, r] of [[110, 110, 15], [190, 196, 19], [196, 112, 10]]) shape(p, "#cdd8f0", 0, (g) => g.arc(x, y, r, 0, TAU)); for (const s of [-1, 1]) p.arc(150 + s * 32, 150, 17, 15, 200, 340, 10); p.arc(150, 168, 32, 20, 25, 155, 10); };
// ---------------- Chicago ----------------
const SHOPC: [string, string, string, string][] = [["#e0654a", "#b84a38", "#3f8fdc", "#ffffff"], ["#f0b544", "#cc8f2a", "#2fa56a", "#fff3dc"], ["#5fa8b8", "#43838f", "#e2453c", "#fff3dc"]];
const CREAM = "#fff1d6", CREAM_D = "#e0c79c";
/** one brick shop with a face in its upper windows, 640 x 1420, ground line at y = 1400; open = the door stands open */
export const fxShop = (p: Pen, v: number, ex: MExpr, look: number, k: number, open = false) => {
  const [B, BD, A, A2] = SHOPC[v % 3], bob = 5 * Math.sin(k * TAU), up = ex === "wow" ? 26 : ex === "sly" ? -6 : 0;
  shape(p, B, 16, (g) => g.rect(24, 120, 592, 1280)); shape(p, BD, 0, (g) => g.rect(520, 128, 88, 1264)); for (const [x, y] of [[70, 200], [470, 190], [300, 250], [60, 660], [500, 640], [90, 560], [520, 520], [280, 740]]) for (const o of [0, 1]) shape(p, BD, 0, (g) => g.roundRect(x + o * 34, y + o * 26, 58, 17, 5));
  shape(p, CREAM, 15, (g) => g.rect(4, 40, 632, 92)); shape(p, CREAM_D, 0, (g) => g.rect(14, 96, 612, 28)); for (let i = 0; i < 6; i++) shape(p, CREAM_D, 9, (g) => g.rect(54 + i * 100, 132, 34, 40)); shape(p, CREAM, 14, (g) => { g.moveTo(190, 42); g.quadraticCurveTo(320, -34, 450, 42); g.closePath(); });
  for (const s of [-1, 1]) { const x = 320 + s * 128, w = (g: G) => { g.moveTo(x - 86, 520); g.lineTo(x - 86, 350); g.quadraticCurveTo(x - 80, 262, x, 258); g.quadraticCurveTo(x + 80, 262, x + 86, 350); g.lineTo(x + 86, 520); g.closePath(); }; shape(p, CREAM, 13, w); shape(p, "#bfe4f6", 9, (g) => { g.moveTo(x - 64, 500); g.lineTo(x - 64, 356); g.quadraticCurveTo(x - 58, 284, x, 280); g.quadraticCurveTo(x + 58, 284, x + 64, 356); g.lineTo(x + 64, 500); g.closePath(); }); eyeC(p, x, 408 + bob * 0.5, 50, ex, s, look, "#bfe4f6"); shape(p, CREAM, 12, (g) => g.rect(x - 98, 512, 196, 30)); p.arc(x, 262 - up, 96, 46, 212, 328, 24, INK); }
  mouthC(p, 320, 618 + bob, 150, ex);
  shape(p, CREAM, 14, (g) => g.roundRect(48, 762, 544, 116, 14)); // the sign: a picture of what the shop sells
  if (v % 3 === 0) { shape(p, "#3b3f52", 9, (g) => { g.rect(278, 780, 84, 62); }); shape(p, "#e2453c", 0, (g) => g.rect(283, 824, 74, 14)); shape(p, "#3b3f52", 9, (g) => g.ellipse(320, 850, 78, 13, 0, 0, TAU)); }
  else if (v % 3 === 1) { shape(p, "#a8602f", 9, (g) => { g.moveTo(278, 780); g.lineTo(326, 780); g.lineTo(328, 824); g.quadraticCurveTo(384, 830, 386, 862); g.lineTo(278, 862); g.closePath(); }); p.stroke([[278, 794], [326, 794]], 8, "#e0b050"); }
  else { shape(p, "#e2453c", 9, (g) => { g.moveTo(276, 806); g.lineTo(356, 806); g.quadraticCurveTo(362, 864, 316, 864); g.quadraticCurveTo(270, 864, 276, 806); g.closePath(); }); p.stroke([[356, 824], [386, 808]], 13); p.arc(268, 828, 18, 18, 80, 280, 9); shape(p, "#e2453c", 8, (g) => g.arc(316, 798, 10, 0, TAU)); }
  shape(p, "#8a5a3c", 13, (g) => g.rect(52, 1000, 316, 300)); shape(p, "#ffe9b0", 9, (g) => g.rect(74, 1022, 272, 236)); // window and goods
  for (let i = 0; i < 3; i++) { const x = 122 + i * 88; p.stroke([[x, 1250], [x, 1172]], 13); if (v % 3 === 0) { shape(p, ["#e2453c", "#3f8fdc", "#2fa56a"][i], 8, (g) => g.roundRect(x - 24, 1108, 48, 50, 8)); shape(p, ["#e2453c", "#3f8fdc", "#2fa56a"][i], 8, (g) => g.ellipse(x, 1164, 42, 9, 0, 0, TAU)); } else if (v % 3 === 1) shape(p, ["#a8602f", "#3b3f52", "#c8322c"][i], 8, (g) => { g.moveTo(x - 22, 1100); g.lineTo(x + 6, 1100); g.lineTo(x + 8, 1140); g.quadraticCurveTo(x + 38, 1146, x + 38, 1168); g.lineTo(x - 22, 1168); g.closePath(); }); else shape(p, ["#ffffff", "#ffc52e", "#8fcbe8"][i], 8, (g) => { g.moveTo(x - 28, 1116); g.lineTo(x + 28, 1116); g.quadraticCurveTo(x + 26, 1168, x, 1168); g.quadraticCurveTo(x - 26, 1168, x - 28, 1116); g.closePath(); }); }
  shape(p, open ? "#4a2d1c" : "#7a4a2c", 13, (g) => g.rect(410, 1000, 160, 372)); if (open) { shape(p, "#ffe9b0", 0, (g) => g.rect(440, 1014, 118, 350)); shape(p, "#7a4a2c", 11, (g) => { g.moveTo(410, 1000); g.lineTo(446, 1026); g.lineTo(446, 1360); g.lineTo(410, 1372); g.closePath(); }); } else { shape(p, "#bfe4f6", 9, (g) => g.rect(438, 1028, 104, 150)); shape(p, "#ffc52e", 8, (g) => g.arc(540, 1218, 12, 0, TAU)); }
  for (let i = 0; i < 8; i++) shape(p, i % 2 ? A2 : A, 11, (g) => { const x = 28 + i * 73; g.moveTo(x + 8, 884); g.lineTo(x + 81, 884); g.lineTo(x + 73, 986); g.arc(x + 36.5, 986, 36.5, 0, Math.PI); g.closePath(); });
  shape(p, "#b9a58c", 14, (g) => g.rect(14, 1370, 612, 34));
};
/** the villain: cholera's germ really is comma-shaped, with one tail. 900 x 900 */
export const fxGerm = (p: Pen, ex: MExpr, k: number) => {
  const w = 24 * Math.sin(k * TAU), T: [number, number][] = []; for (let i = 0; i <= 30; i++) T.push([560 + i * 10, 720 + i * 3 + Math.sin(i * 0.5 + k * TAU) * (6 + i * 1.3)]); p.stroke(T, 40); p.stroke(T, 18, "#7fc84a");
  const b = (g: G) => { g.moveTo(170, 330); g.bezierCurveTo(150, 130, 420, 60, 560, 190); g.bezierCurveTo(740, 350, 760, 640, 640, 780 + w * 0.4); g.bezierCurveTo(600, 830, 520, 800, 520, 740); g.bezierCurveTo(530, 640, 470, 560, 360, 540); g.bezierCurveTo(250, 520, 180, 440, 170, 330); g.closePath(); };
  shape(p, "#8fd64f", 0, b); clipTo(p, b, () => { shape(p, "#6fb035", 0, (g) => { g.moveTo(600, 150); g.bezierCurveTo(700, 420, 660, 640, 560, 860); g.lineTo(860, 860); g.lineTo(860, 150); g.closePath(); }); for (const [x, y, r] of [[560, 520, 30], [600, 640, 22], [470, 190, 26]]) shape(p, "#c2f08a", 0, (g) => g.arc(x, y, r, 0, TAU)); }); shape(p, null, 20, b);
  for (const [x, y, c, d] of [[196, 220, -58, -34], [330, 104, -14, -64], [500, 120, 34, -56], [690, 420, 62, -16]]) p.stroke([[x, y], [x + c + w * 0.3, y + d]], 22);
  for (const s of [-1, 1]) { eyeC(p, 350 + s * 84, 300, 56, ex, s, -0.4, "#8fd64f"); p.stroke([[350 + s * 34, 232], [350 + s * 132, 196]], 24); } mouthC(p, 350, 424, 130, ex);
};
/** one home's window at night, 320 x 360: lit = somebody is in; else dark, curtain drawn */
export const fxHome = (p: Pen, lit: boolean, v: number, scared: boolean) => {
  shape(p, "#fff1d6", 13, (g) => g.rect(24, 24, 272, 296)); const q = (g: G) => g.rect(50, 50, 220, 244); shape(p, lit ? "#ffd766" : "#39406a", 10, q);
  clipTo(p, q, () => { if (!lit) { for (const s of [-1, 1]) shape(p, "#4d5688", 9, (g) => { g.moveTo(160 + s * 116, 40); g.lineTo(160 + s * 6, 40); g.quadraticCurveTo(160 + s * 30, 190, 160 + s * 20, 300); g.lineTo(160 + s * 116, 300); g.closePath(); }); return; } shape(p, "#fff0b0", 0, (g) => g.arc(160, 160, 96, 0, TAU));
    const c = ["#e2453c", "#3f8fdc", "#2fa56a", "#8c5ab8"][v % 4], sk = ["#ffe2c2", "#f5c9a0", "#c98d5c", "#8f5f3f"][(v * 3) % 4], h = ["#5a3826", "#2a201a", "#e0b050", "#a8502f"][(v * 5 + 1) % 4]; shape(p, c, 11, (g) => { g.moveTo(84, 310); g.quadraticCurveTo(90, 232, 160, 228); g.quadraticCurveTo(230, 232, 236, 310); g.closePath(); }); if (v % 2) shape(p, h, 11, (g) => g.ellipse(160, 172, 70, 76, 0, 0, TAU)); shape(p, sk, 11, (g) => g.ellipse(160, 170, 56, 60, 0, 0, TAU)); shape(p, h, 10, (g) => { g.moveTo(104, 158); g.quadraticCurveTo(106, 100, 160, 98); g.quadraticCurveTo(214, 100, 216, 158); g.quadraticCurveTo(160, 118, 104, 158); g.closePath(); });
    for (const s of [-1, 1]) if (scared) shape(p, INK, 0, (g) => g.arc(160 + s * 22, 172, 7, 0, TAU)); else p.arc(160 + s * 22, 176, 11, 10, 200, 340, 7); if (scared) p.arc(160, 212, 13, 9, 200, 340, 7); else p.arc(160, 190, 20, 14, 25, 155, 7); });
  shape(p, "#fff1d6", 11, (g) => g.rect(12, 308, 296, 30));
};
/** a new brick sewer in section, 800 x 800, with water running at the bottom */
export const fxSewer = (p: Pen, k: number) => {
  const c = (r: number) => (g: G) => g.arc(400, 400, r, 0, TAU); shape(p, "#d9694a", 0, c(360)); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; p.stroke([[400 + 262 * Math.cos(a), 400 + 262 * Math.sin(a)], [400 + 352 * Math.cos(a), 400 + 352 * Math.sin(a)]], 10, "#8f3a2a"); } shape(p, null, 20, c(360)); shape(p, "#5a4a5e", 0, c(262));
  clipTo(p, c(262), () => { const s = 14 * Math.sin(k * TAU); shape(p, "#6b5a70", 0, (g) => g.arc(400, 350, 190, 0, TAU)); shape(p, "#4fb4d8", 0, (g) => { g.moveTo(100, 760); g.lineTo(100, 520 + s); g.bezierCurveTo(260, 480, 330, 560, 460, 516 - s); g.bezierCurveTo(560, 484, 620, 548, 700, 512 + s); g.lineTo(700, 760); g.closePath(); }); p.stroke([[230, 580 + s], [330, 588 + s]], 14, "#c4ecf8"); p.stroke([[420, 610 - s], [560, 598 - s]], 14, "#c4ecf8"); }); shape(p, null, 18, c(262));
};
/** the plank front of an old wooden house, 860 x 780: eyes in its two windows, a mouth and a door */
export const fxPlank = (p: Pen, v: number, ex: MExpr, look: number) => {
  const [W, WD, D] = ([["#f2c987", "#d8a55e", "#3f8fdc"], ["#e8a868", "#c98548", "#e2453c"], ["#f6dca8", "#dcb67a", "#2fa56a"]] as [string, string, string][])[v % 3];
  shape(p, W, 16, (g) => g.rect(14, 14, 832, 752)); for (let i = 1; i < 8; i++) p.stroke([[24, 14 + i * 94], [836, 14 + i * 94]], 8, WD); for (let i = 0; i < 9; i++) { const y = 14 + (i % 8) * 94, x = 90 + ((i * 317) % 700); p.stroke([[x, y + 8], [x, y + 86]], 7, WD); }
  for (const s of [-1, 1]) { const x = 430 + s * 210; shape(p, CREAM, 14, (g) => g.rect(x - 118, 82, 236, 250)); shape(p, "#bfe4f6", 11, (g) => g.rect(x - 88, 112, 176, 192)); eyeC(p, x, 212, 64, ex, s, look, "#bfe4f6"); shape(p, CREAM, 13, (g) => g.rect(x - 134, 326, 268, 34)); }
  mouthC(p, 430, 442, 176, ex); shape(p, D, 14, (g) => g.rect(640, 470, 150, 296)); shape(p, "#ffc52e", 8, (g) => g.arc(668, 626, 13, 0, TAU));
};
/** only a face, 700 x 460, for the front of a kit house */
export const fxFace = (p: Pen, ex: MExpr, look: number, lid: string) => { for (const s of [-1, 1]) eyeC(p, 350 + s * 130, 150, 78, ex, s, look, lid); mouthC(p, 350, 310, 170, ex); };
/** a hanging shop sign that says OPEN, 460 x 360 */
export const fxOpen = (p: Pen) => { p.stroke([[90, 120], [230, 24], [370, 120]], 16); shape(p, "#2fa56a", 17, (g) => g.roundRect(24, 116, 412, 200, 28)); p.g.strokeStyle = "#d8f4e2"; p.g.lineWidth = 9; p.g.beginPath(); p.g.roundRect(46, 138, 368, 156, 18); p.g.stroke(); num(p, "OPEN", 230, 222, 128, "#ffffff"); shape(p, GOLD, 10, (g) => g.arc(230, 26, 16, 0, TAU)); };
export const fxCup = (p: Pen) => { p.arc(196, 96, 34, 30, -90, 90, 28); p.arc(196, 96, 34, 30, -90, 90, 10, "#ffffff"); shape(p, "#ffffff", 13, (g) => { g.moveTo(40, 50); g.lineTo(200, 50); g.quadraticCurveTo(196, 160, 120, 160); g.quadraticCurveTo(44, 160, 40, 50); g.closePath(); }); shape(p, "#e2453c", 0, (g) => g.rect(50, 74, 142, 16)); shape(p, "#ffffff", 12, (g) => g.ellipse(120, 176, 104, 18, 0, 0, TAU)); };
export const fxLampH = (p: Pen) => { p.stroke([[150, 0], [150, 130]], 14); shape(p, GOLD, 14, (g) => { g.moveTo(40, 230); g.quadraticCurveTo(60, 120, 150, 116); g.quadraticCurveTo(240, 120, 260, 230); g.closePath(); }); shape(p, "#fff6c0", 12, (g) => g.arc(150, 246, 34, 0, Math.PI)); };
export const fxHatS = (p: Pen, v: number) => { const c = ["#e2453c", "#3f8fdc", "#2fa56a", "#8c5ab8", "#3b3f52"][v % 5]; shape(p, c, 13, (g) => (v % 2 ? g.arc(150, 150, 84, Math.PI, 0) : g.roundRect(84, 30, 132, 126, 12))); shape(p, "#fff3dc", 0, (g) => g.rect(v % 2 ? 72 : 90, 122, v % 2 ? 156 : 120, 22)); shape(p, c, 13, (g) => g.ellipse(150, 160, 134, 22, 0, 0, TAU)); };
export const fxNoteM = (p: Pen) => { p.stroke([[70, 170], [70, 40], [160, 20], [160, 146]], 18); p.ell(48, 172, 32, 24, INK, 0); p.ell(138, 148, 32, 24, INK, 0); };
export const PAL9 = { MUD, MUD_D, MUD_L, STONE, STONE_D, STONE_L };

export const sharkPalette = { SK, SK_D, SK_L };

// ---------------- the Mars rover story ----------------
export type RExpr = MExpr | "sad" | "tired";
const RUST = "#d08a52", RUST_D = "#a9643a", CRM = "#f6f3ea";
const faceR = (p: Pen, x: number, y: number, r: number, gap: number, my: number, mw: number, ex: RExpr, look: number, lid: string) => {
  const e: MExpr = ex === "sad" ? "calm" : ex === "tired" ? "sly" : ex; for (const s of [-1, 1]) eyeC(p, x + s * gap, y, r, e, s, look, lid);
  if (ex === "sad") for (const s of [-1, 1]) p.stroke([[x + s * (gap - r * 0.8), y - r * 1.62], [x + s * (gap + r * 0.9), y - r * 1.2]], r * 0.26);
  if (ex === "sad" || ex === "tired") p.arc(x, my + mw * 0.34, mw * 0.42, mw * 0.3, 205, 335, mw * 0.11); else mouthC(p, x, my, mw, e);
};
const wheelR = (p: Pen, x: number, y: number, r: number, a: number, c: string) => { shape(p, c, 17, (g) => g.arc(x, y, r, 0, TAU)); for (let i = 0; i < 10; i++) { const k = a + (i / 10) * TAU; p.stroke([[x + Math.cos(k) * r * 0.74, y + Math.sin(k) * r * 0.74], [x + Math.cos(k) * r * 0.9, y + Math.sin(k) * r * 0.9]], 13, "#a8a0c0"); } shape(p, "#d8d2e6", 12, (g) => g.arc(x, y, r * 0.46, 0, TAU)); for (let i = 0; i < 3; i++) { const k = a + (i / 3) * TAU; p.stroke([[x, y], [x + Math.cos(k) * r * 0.34, y + Math.sin(k) * r * 0.34]], 12); } };
/** the rover, 1300 x 1200, wheels on y = 1160. dust 0..1; spin = wheel angle (rad); arm = degrees up from hanging; hat = party hat colour or -1 */
export const fxRover = (p: Pen, ex: RExpr, o: { look?: number; dust?: number; spin?: number; arm?: number; hat?: number } = {}) => {
  const g = p.g, d = o.dust ?? 0, sp = o.spin ?? 0, look = o.look ?? 0;
  for (const x of [380, 700, 1020]) wheelR(p, x, 1030, 82, sp, "#4a4460");
  for (const pts of [[[250, 1040], [430, 890], [640, 1040]], [[430, 890], [880, 890], [1030, 1040]]] as [number, number][][]) { p.stroke(pts, 48); p.stroke(pts, 20, "#c4bdd4"); }
  shape(p, "#ffc052", 0, (q) => q.roundRect(370, 730, 580, 200, 40)); clipTo(p, (q) => q.roundRect(370, 730, 580, 200, 40), () => { shape(p, "#e39a2e", 0, (q) => q.rect(360, 868, 620, 90)); shape(p, "#ffe09a", 0, (q) => q.roundRect(410, 790, 120, 26, 13)); }); shape(p, null, 18, (q) => q.roundRect(370, 730, 580, 200, 40));
  shape(p, "#e6e2ee", 12, (q) => q.roundRect(700, 795, 180, 86, 18)); for (const x of [740, 790, 840]) shape(p, ["#ff5a4a", "#ffe23a", "#3fbf8a"][(x - 740) / 50], 8, (q) => q.arc(x, 838, 15, 0, TAU));
  for (const x of [230, 640, 1050]) wheelR(p, x, 1050, 104, sp, "#6a6282");
  // solar deck
  const dk = (q: G) => { q.moveTo(60, 730); q.lineTo(180, 610); q.lineTo(1120, 610); q.lineTo(1240, 730); q.closePath(); };
  shape(p, "#3f74d8", 0, dk); clipTo(p, dk, () => { for (let i = 0; i <= 10; i++) p.stroke([[180 + i * 94, 610], [60 + i * 118, 730]], 8, "#9cc0f4"); p.stroke([[100, 666], [1200, 666]], 8, "#9cc0f4"); if (d > 0.02) { g.globalAlpha = Math.min(1, d * 1.15); shape(p, RUST, 0, (q) => q.rect(0, 600, 1300, 140)); g.globalAlpha = 1; } }); shape(p, null, 17, dk);
  shape(p, "#e6e2ee", 16, (q) => q.roundRect(48, 724, 1204, 40, 16));
  if (d > 0.55) for (const [x, w, h] of [[250, 200, 60], [960, 260, 76]]) shape(p, RUST, 14, (q) => { q.moveTo(x - w / 2, 700); q.quadraticCurveTo(x, 700 - h * 2, x + w / 2, 700); q.quadraticCurveTo(x, 716, x - w / 2, 700); q.closePath(); });
  // dish antenna
  p.stroke([[1060, 640], [1060, 520]], 38); p.stroke([[1060, 640], [1060, 520]], 16, "#c4bdd4"); shape(p, "#ffffff", 16, (q) => q.ellipse(1060, 498, 104, 48, -0.38, 0, TAU)); shape(p, "#ff8a4a", 10, (q) => q.arc(1072, 470, 17, 0, TAU));
  // robot arm
  { const a = ((o.arm ?? 25) * Math.PI) / 180, s: [number, number] = [380, 820], e: [number, number] = [s[0] - Math.sin(a) * 170, s[1] + Math.cos(a) * 170], b = a + 0.7, h: [number, number] = [e[0] - Math.sin(b) * 150, e[1] + Math.cos(b) * 150]; p.stroke([s, e, h], 50); p.stroke([s, e, h], 22, "#d8d2e6"); shape(p, "#ff8a4a", 13, (q) => q.arc(e[0], e[1], 28, 0, TAU)); shape(p, "#ff8a4a", 14, (q) => q.arc(h[0], h[1], 40, 0, TAU)); }
  // mast and head
  p.stroke([[600, 650], [600, 420]], 76); p.stroke([[600, 650], [600, 420]], 42, "#e6e2ee");
  for (const s of [-1, 1]) shape(p, "#ff8a4a", 15, (q) => q.roundRect(600 + s * 290 - 30, 200, 60, 130, 22));
  const hd = (q: G) => q.roundRect(320, 84, 560, 360, 92); shape(p, CRM, 0, hd); clipTo(p, hd, () => { shape(p, "#d9d4e4", 0, (q) => q.rect(300, 396, 600, 60)); }); shape(p, null, 20, hd);
  faceR(p, 600, 228, 80, 134, 340, 134, ex, look, CRM);
  if (d > 0.55) shape(p, RUST, 15, (q) => { q.moveTo(392, 94); q.quadraticCurveTo(470, 34, 560, 52); q.quadraticCurveTo(690, 14, 812, 94); q.quadraticCurveTo(600, 118, 392, 94); q.closePath(); });
  if ((o.hat ?? -1) >= 0) { const c = ["#e2453c", "#3f8fdc", "#2fa56a", "#8c5ab8", "#ff7ab0"][o.hat! % 5]; shape(p, c, 16, (q) => { q.moveTo(470, 96); q.lineTo(600, -78); q.lineTo(730, 96); q.quadraticCurveTo(600, 128, 470, 96); q.closePath(); }); shape(p, "#ffe23a", 11, (q) => q.arc(600, -78, 27, 0, TAU)); }
  if (d > 0.02) { g.save(); g.globalCompositeOperation = "source-atop"; g.globalAlpha = d * 0.26; g.fillStyle = "#b8683a"; g.fillRect(0, -120, 1300, 1320); g.restore(); }
};
/** battery and moon icons of the famous line */
const lineIcons = (p: Pen) => {
  shape(p, "#ffffff", 20, (g) => g.roundRect(142, 160, 310, 180, 34)); shape(p, INK, 0, (g) => g.roundRect(452, 210, 34, 80, 12)); shape(p, "#ff4a3a", 0, (g) => g.roundRect(168, 186, 58, 128, 14));
  const m = (g: G) => { g.arc(668, 250, 104, 0.62, TAU - 1.02); g.arc(722, 214, 84, TAU - 1.55, 1.2, true); g.closePath(); }; shape(p, "#ffc52e", 17, m); for (const [x, y, r] of [[762, 226, 22], [728, 320, 14]]) shape(p, "#ffc52e", 0, (g) => { for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, q = i % 2 ? r * 0.4 : r * 1.3; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); });
};
/** the famous line as a speech bubble without words, 900 x 640; the tail points down at (400, 620) */
export const fxSay = (p: Pen, crack: boolean) => {
  shape(p, "#ffffff", 22, (g) => { g.moveTo(160, 30); g.arcTo(870, 30, 870, 250, 130); g.arcTo(870, 470, 700, 470, 130); g.lineTo(500, 470); g.lineTo(400, 616); g.lineTo(336, 470); g.arcTo(30, 470, 30, 250, 130); g.arcTo(30, 30, 160, 30, 130); g.closePath(); });
  lineIcons(p); if (crack) { p.stroke([[520, 34], [486, 130], [560, 210], [500, 300], [560, 380], [520, 468]], 20); p.stroke([[560, 210], [640, 176]], 14); p.stroke([[500, 300], [420, 372]], 14); }
};
export const fxShard = (p: Pen, i: number) => { const Q: [number, number][][] = [[[40, 60], [220, 30], [260, 170], [120, 260]], [[60, 40], [250, 90], [180, 260], [40, 200]], [[30, 120], [170, 30], [270, 200], [90, 250]]]; shape(p, "#ffffff", 18, (g) => { Q[i % 3].forEach((v) => g.lineTo(v[0], v[1])); g.closePath(); }); shape(p, i % 2 ? "#ff4a3a" : "#ffc52e", 0, (g) => g.arc(150, 145, 30, 0, TAU)); };
/** Mars with a face, 1000 x 1000; u = han much of it the dust has swallowed (0..1) */
export const fxMars = (p: Pen, ex: RExpr, u: number, k: number, look = 0) => {
  const c = (g: G) => g.arc(500, 500, 440, 0, TAU); shape(p, "#e2743f", 0, c);
  clipTo(p, c, () => {
    for (const [x, y, a, b] of [[250, 330, 170, 60], [700, 300, 190, 54], [420, 800, 230, 70], [820, 640, 120, 60], [150, 620, 110, 50]]) shape(p, "#c65b30", 0, (g) => g.ellipse(x, y, a, b, 0.1, 0, TAU)); for (const [x, y, r] of [[270, 700, 44], [740, 780, 34], [820, 430, 28]]) { shape(p, "#c65b30", 9, (g) => g.arc(x, y, r, 0, TAU)); } shape(p, "#fff6ea", 12, (g) => { g.moveTo(280, 60); g.quadraticCurveTo(360, 170, 470, 130); g.quadraticCurveTo(600, 190, 720, 60); g.closePath(); });
    if (u > 0.01) { const X = 20 + u * 1080, f = (g: G) => { g.moveTo(0, 0); g.lineTo(X, 0); for (let y = 0; y <= 1000; y += 20) g.lineTo(X + 44 * Math.sin(y / 74 + k * TAU) + 20 * Math.sin(y / 31 - k * TAU), y); g.lineTo(0, 1000); g.closePath(); }; shape(p, "#e0b070", 15, f); clipTo(p, f, () => { for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) { const x = ((i * 300 + j * 137 + k * 300) % 1200) - 100, y = 110 + j * 132; p.stroke(Array.from({ length: 21 }, (_, n) => { const v = n / 20; return [x + v * 210, y + 24 * Math.sin(v * 6)] as [number, number]; }), 22, j % 2 ? "#c98f4e" : "#f0cd98"); } }); }
  }); shape(p, null, 24, c); faceR(p, 500, 450, 88, 158, 620, 200, ex, look, u > 0.5 ? "#e0b070" : "#e2743f");
};
/** airbag ball of the landing, 800 x 800 */
export const fxAir = (p: Pen) => { for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2; shape(p, i % 2 ? "#f3e4c6" : "#e2cda4", 17, (g) => g.arc(400 + Math.cos(a) * 220, 400 + Math.sin(a) * 220, 158, 0, TAU)); } shape(p, "#fbf1da", 17, (g) => g.arc(400, 400, 172, 0, TAU)); p.arc(400, 400, 100, 100, 200, 340, 13, "#cdb488"); p.arc(400, 400, 60, 60, 20, 160, 13, "#cdb488"); };
/** a battery with a face, 360 x 600; lv = charge 0..1 */
export const fxBat = (p: Pen, ex: RExpr, lv: number) => { const b = (g: G) => g.roundRect(34, 70, 292, 500, 60); shape(p, "#c4bdd4", 17, (g) => g.roundRect(120, 24, 120, 70, 20)); shape(p, "#ffffff", 0, b); clipTo(p, b, () => { shape(p, lv > 0.5 ? "#3fbf6a" : lv > 0.22 ? "#ffb62e" : "#ff4a3a", 0, (g) => g.rect(30, 570 - 500 * lv, 300, 520)); shape(p, "rgba(255,255,255,.4)", 0, (g) => g.roundRect(62, 110, 26, 420, 13)); }); shape(p, null, 19, b); faceR(p, 180, 262, 46, 70, 366, 92, ex, 0, "#ffffff"); };
/** a radio dish with a face, tilted to the right, 1200 x 1400, foot at y = 1370 */
export const fxTele = (p: Pen, ex: RExpr) => {
  const g = p.g; shape(p, "#c4bdd4", 18, (q) => { q.moveTo(430, 1370); q.lineTo(520, 780); q.lineTo(640, 780); q.lineTo(730, 1370); q.closePath(); }); p.stroke([[480, 1150], [680, 1150]], 16); p.stroke([[500, 980], [660, 980]], 16); shape(p, "#8f86ac", 18, (q) => q.roundRect(360, 1310, 440, 66, 20));
  g.save(); g.translate(560, 560); g.rotate(0.42);
  const bw = (q: G) => { q.moveTo(-470, -40); q.bezierCurveTo(-420, 200, -230, 330, 0, 330); q.bezierCurveTo(230, 330, 420, 200, 470, -40); q.closePath(); }; shape(p, "#ffffff", 0, bw); clipTo(p, bw, () => shape(p, "#d9d4e4", 0, (q) => q.ellipse(0, 400, 420, 150, 0, 0, TAU))); shape(p, null, 21, bw);
  shape(p, "#b9d4f4", 19, (q) => q.ellipse(0, -40, 470, 82, 0, 0, TAU)); for (const x of [-330, 330, 0]) p.stroke([[x, x ? -50 : 20], [0, -350]], 20); shape(p, "#ff5a4a", 17, (q) => q.arc(0, -360, 48, 0, TAU)); faceR(p, 0, 128, 56, 104, 218, 116, ex, 0.6, "#ffffff"); g.restore();
};
export const fxSig = (p: Pen) => { p.arc(200, 300, 170, 170, 218, 322, 60); p.arc(200, 300, 170, 170, 218, 322, 30, "#ffe23a"); };
export const fxHeart = (p: Pen) => shape(p, "#ff4a5e", 17, (g) => { g.moveTo(150, 262); g.bezierCurveTo(-20, 150, 40, 20, 150, 92); g.bezierCurveTo(260, 20, 320, 150, 150, 262); g.closePath(); });
/** what the rover really sent: rows of digits and an almost empty battery, 1200 x 760 */
export const fxData = (p: Pen, k: number, low: boolean) => {
  const g = p.g; shape(p, "#14345f", 0, (q) => q.rect(0, 0, 1200, 760)); g.font = "900 74px Consolas, monospace"; g.textAlign = "left"; g.textBaseline = "middle"; for (let j = 0; j < 8; j++) for (let i = 0; i < 11; i++) { const v = Math.floor(Math.abs(Math.sin((i + 1) * 12.9 + (j + k) * 78.2) * 4375.5)) % 10; g.fillStyle = (i + j + k) % 5 ? "#6dd8b8" : "#ffe23a"; g.fillText(String(v), 46 + i * 62, 62 + j * 92); }
  shape(p, "#1d4a84", 14, (q) => q.roundRect(800, 120, 300, 520, 50), "#e6f3fb"); shape(p, "#e6f3fb", 0, (q) => q.roundRect(890, 72, 120, 50, 14)); shape(p, low ? "#ff4a3a" : "#ffb62e", 0, (q) => q.roundRect(826, low ? 566 : 440, 248, low ? 48 : 174, 16));
};
export const fxPlane = (p: Pen, c: string) => shape(p, c, 0, (g) => g.rect(0, 0, 100, 100));
export { RUST_D };

// ---------------- the pitch drop story ----------------
export type PExpr = "sly" | "wow" | "grin" | "sad" | "calm" | "sleep";
export const PIT = "#43375e", PIT_D = "#33294a", PIT_L = "#7d6ba6";
/** a face for a dark (or blue) blob: white eyes, light mouth. r = blob radius */
const faceP = (p: Pen, x: number, y: number, r: number, ex: PExpr, look: number, lid: string, mc = "#fff3dc", brow = "#fff3dc") => {
  const e = r * 0.31, w = Math.max(7, r * 0.085);
  for (const s of [-1, 1]) { const X = x + s * r * 0.4, Y = y - r * 0.12;
    if (ex === "sleep") { p.arc(X, Y - e * 0.2, e * 0.8, e * 0.6, 20, 160, w, mc); continue; }
    if (ex === "grin") { p.arc(X, Y + e * 0.35, e * 0.8, e * 0.85, 200, 340, w * 1.15, mc); continue; }
    const k = ex === "wow" ? 1.18 : 1; shape(p, "#ffffff", w * 0.8, (g) => g.arc(X, Y, e * k, 0, TAU)); shape(p, INK, 0, (g) => g.arc(X + look * e * 0.42, Y + (ex === "sad" ? e * 0.2 : 0), e * (ex === "wow" ? 0.4 : 0.52), 0, TAU)); shape(p, "#ffffff", 0, (g) => g.arc(X + look * e * 0.42 - e * 0.16, Y - e * 0.2, e * 0.15, 0, TAU));
    if (ex === "sly") { clipTo(p, (g) => g.arc(X, Y, e * k + w * 0.5, 0, TAU), () => shape(p, lid, 0, (g) => g.rect(X - e * 1.4, Y - e * 1.5, e * 2.8, e * 1.12))); p.stroke([[X - e * 0.98, Y - e * 0.36], [X + e * 0.98, Y - e * 0.36]], w * 0.9); }
    if (ex === "sad") p.stroke([[X - s * e * 0.8, Y - e * 1.65], [X + s * e * 0.9, Y - e * 1.2]], w, brow);
  }
  const my = y + r * 0.42; if (ex === "wow") shape(p, "#ff6a7a", w * 0.9, (g) => g.ellipse(x, my + r * 0.04, r * 0.15, r * 0.2, 0, 0, TAU), mc); else if (ex === "grin") shape(p, "#ff6a7a", w * 0.9, (g) => { g.moveTo(x - r * 0.34, my - r * 0.08); g.quadraticCurveTo(x, my + r * 0.02, x + r * 0.34, my - r * 0.08); g.quadraticCurveTo(x + r * 0.24, my + r * 0.3, x, my + r * 0.3); g.quadraticCurveTo(x - r * 0.24, my + r * 0.3, x - r * 0.34, my - r * 0.08); g.closePath(); }, mc);
  else if (ex === "sad") p.arc(x, my + r * 0.16, r * 0.2, r * 0.14, 205, 335, w, mc); else if (ex === "sly") p.stroke(Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [x - r * 0.16 + u * r * 0.42, my + r * 0.06 + Math.sin(u * Math.PI) * r * 0.07 - u * u * r * 0.12] as [number, number]; }), w, mc); else p.arc(x, my - r * 0.06, r * 0.2, r * 0.13, 25, 155, w, mc);
};
export type PitchO = { len?: number; fall?: number; splat?: number; lvl?: number; look?: number; dome?: boolean; fill?: number; hang?: boolean; sway?: number };
/** the experiment, 1000 x 1500, base on y = 1450: glass dome, brass stand, funnel of pitch, a drop with a face, a beaker.
 *  len = han far the drop hangs (0..1); fall = 0..1 on its way down; splat = seconds since it landed (it sits in the beaker) */
export const fxPitch = (p: Pen, ex: PExpr, o: PitchO = {}) => {
  const len = o.len ?? 0.5, dome = o.dome ?? true, look = o.look ?? 0, fill = o.fill ?? 1, landed = o.splat !== undefined, falling = o.fall !== undefined, hang = (o.hang ?? true) && !landed && !falling;
  shape(p, "#c98f56", 20, (g) => g.roundRect(90, 1366, 820, 84, 26)); shape(p, "#e6b878", 0, (g) => g.roundRect(108, 1380, 784, 20, 10));
  const D = (g: G) => { g.moveTo(150, 1366); g.lineTo(150, 470); g.bezierCurveTo(150, 220, 300, 110, 500, 110); g.bezierCurveTo(700, 110, 850, 220, 850, 470); g.lineTo(850, 1366); g.closePath(); };
  if (dome) { shape(p, "#ffc52e", 17, (g) => g.arc(500, 78, 40, 0, TAU)); shape(p, "#e2f4fc", 0, D); clipTo(p, D, () => { shape(p, "#cbe8f6", 0, (g) => { g.moveTo(760, 90); g.quadraticCurveTo(800, 500, 760, 1370); g.lineTo(870, 1370); g.lineTo(870, 90); g.closePath(); }); }); }
  // brass stand
  for (const s of [-1, 1]) { p.stroke([[500 + s * 262, 1362], [500 + s * 214, 470]], 40); p.stroke([[500 + s * 262, 1362], [500 + s * 214, 470]], 18, "#ffc52e"); }
  // beaker back and what lies in it
  const B = (g: G) => { g.moveTo(330, 1040); g.lineTo(344, 1264); g.quadraticCurveTo(346, 1290, 374, 1290); g.lineTo(626, 1290); g.quadraticCurveTo(654, 1290, 656, 1264); g.lineTo(670, 1040); g.closePath(); }; shape(p, "#e6b878", 17, (g) => g.roundRect(306, 1292, 388, 76, 14)); shape(p, "#ffffff", 0, B);
  const lv = 1290 - 60 * (o.lvl ?? 0.6); clipTo(p, B, () => { shape(p, PIT, 13, (g) => { g.moveTo(300, 1400); g.lineTo(300, lv + 10); g.quadraticCurveTo(500, lv - 26, 700, lv + 10); g.lineTo(700, 1400); g.closePath(); }); });
  if (landed) { const q = Math.exp(-o.splat! * 9) * Math.cos(o.splat! * 34), rx = 128 * (1 + 0.24 * q), ry = 112 * (1 - 0.3 * q), cy = 1274 - ry; shape(p, PIT, 17, (g) => g.ellipse(500, cy, rx, ry, 0, 0, TAU)); shape(p, PIT_L, 0, (g) => g.ellipse(430, cy - ry * 0.62, 26, 13, -0.6, 0, TAU)); faceP(p, 500, cy, 112, ex, look, PIT); }
  // the hanging or falling drop (a falling one is drawn in front of the beaker, so no line crosses its face)
  const drop = () => { const r = 116 + (hang ? 6 * len : 0), cx = 500 + (o.sway ?? 0), cy = falling ? 930 + 230 * o.fall! ** 2 : 840 + 72 * len, top = falling ? cy - r * 1.75 : 700, nk = falling ? 4 : 50 - 30 * len; const q = (g: G) => { g.moveTo(500 - nk, top); g.bezierCurveTo(500 - nk, cy - r * 1.3, cx - r, cy - r * 0.95, cx - r, cy); g.bezierCurveTo(cx - r, cy + r * 1.33, cx + r, cy + r * 1.33, cx + r, cy); g.bezierCurveTo(cx + r, cy - r * 0.95, 500 + nk, cy - r * 1.3, 500 + nk, top); g.closePath(); };
    shape(p, PIT, 0, q); clipTo(p, q, () => shape(p, PIT_D, 0, (g) => { g.moveTo(cx - r, cy + r * 0.62); g.quadraticCurveTo(cx, cy + r * 1.05, cx + r, cy + r * 0.3); g.lineTo(cx + r, cy + r * 1.5); g.lineTo(cx - r, cy + r * 1.5); g.closePath(); })); shape(p, null, 18, q); shape(p, PIT_L, 0, (g) => g.ellipse(cx - r * 0.56, cy - r * 0.6, 24, 12, -0.8, 0, TAU)); faceP(p, cx, cy + 4, r, ex, look, PIT); };
  if (hang) drop();
  if (!hang && fill > 0.5) shape(p, PIT, 15, (g) => { g.moveTo(452, 740); g.quadraticCurveTo(460, 806, 500, 812); g.quadraticCurveTo(540, 806, 548, 740); g.closePath(); });
  // funnel
  const F = (g: G) => { g.moveTo(262, 330); g.lineTo(738, 330); g.lineTo(560, 610); g.lineTo(560, 764); g.lineTo(440, 764); g.lineTo(440, 610); g.closePath(); }; shape(p, "#ffffff", 0, F); if (fill > 0.02) clipTo(p, F, () => { const y = 770 - 390 * fill; shape(p, PIT, 0, (g) => g.rect(200, y, 600, 800)); shape(p, PIT_L, 0, (g) => g.rect(200, y, 600, 15)); shape(p, PIT_D, 0, (g) => { const X = y < 610 ? 520 + ((610 - y) / 280) * 120 : 520; g.moveTo(X, y); g.lineTo(520, Math.max(y, 610)); g.lineTo(520, 770); g.lineTo(760, 770); g.lineTo(760, y); g.closePath(); }); shape(p, PIT_L, 0, (g) => g.rect(200, y, 600, 15)); }); shape(p, null, 19, F);
  shape(p, "#ffffff", 15, (g) => g.roundRect(236, 308, 528, 38, 19)); p.stroke([[336, 400], [436, 556]], 17, "rgba(255,255,255,.55)"); p.stroke([[286, 480], [390, 480]], 40); p.stroke([[610, 480], [714, 480]], 40); p.stroke([[286, 480], [390, 480]], 18, "#ffc52e"); p.stroke([[610, 480], [714, 480]], 18, "#ffc52e");
  // beaker front, dome edge
  shape(p, null, 17, B); p.stroke([[326, 1040], [674, 1040]], 24); p.stroke([[328, 1040], [672, 1040]], 8, "#ffffff"); if (!landed) for (let i = 0; i < 3; i++) p.stroke([[612, 1110 + i * 48], [648, 1110 + i * 48]], 9); if (falling) drop();
  if (dome) { shape(p, null, 21, D); p.stroke([[204, 1250], [204, 500]], 26, "#ffffff"); p.stroke([[206, 432], [218, 384]], 26, "#ffffff"); }
};
/** a drop as a walking character, 500 x 640, feet on y = 620 */
export const fxTear = (p: Pen, water: boolean, ex: PExpr, k: number, o: { run?: boolean; look?: number; arms?: number; bow?: number } = {}) => {
  const [c, d, l] = water ? ["#5ab8f2", "#3a94d8", "#d2f0ff"] : [PIT, PIT_D, PIT_L], a = k * TAU;
  for (const s of [-1, 1]) { const w = o.run ? 46 * Math.sin(a + (s > 0 ? Math.PI : 0)) : 0, u = o.run ? 26 * Math.max(0, Math.cos(a + (s > 0 ? Math.PI : 0))) : 0; p.stroke([[250 + s * 54, 500], [250 + s * 54 + w * 0.5, 566 - u * 0.4], [250 + s * 54 + w, 610 - u]], 21); p.stroke([[250 + s * 54 + w - 6, 612 - u], [250 + s * 54 + w + 34, 612 - u]], 25); const h = (o.arms ?? 0) * 150; p.stroke([[250 + s * 150, 390], [250 + s * 206, 440 - h * 0.5], [250 + s * 226, 480 - h + (o.run ? 40 * Math.sin(a + (s > 0 ? 0 : Math.PI)) : 0)]], 20); }
  const q = (g: G) => { g.moveTo(250, 40); g.bezierCurveTo(280, 170, 426, 230, 426, 376); g.bezierCurveTo(426, 590, 74, 590, 74, 376); g.bezierCurveTo(74, 230, 220, 170, 250, 40); g.closePath(); };
  shape(p, c, 0, q); clipTo(p, q, () => shape(p, d, 0, (g) => { g.moveTo(60, 460); g.quadraticCurveTo(250, 560, 440, 410); g.lineTo(440, 640); g.lineTo(60, 640); g.closePath(); })); shape(p, null, 19, q); shape(p, l, 0, (g) => g.ellipse(152, 280, 26, 13, -0.9, 0, TAU)); faceP(p, 250, 370, 158, ex, o.look ?? 0, c, water ? INK : "#fff3dc", water ? INK : "#fff3dc");
};
/** a lump of pitch, 1000 x 700, floor on y = 660: u 0 = a hard block, 1 = slumped like honey */
export const fxLumpP = (p: Pen, u: number, ex: PExpr, look: number) => {
  const W = 230 + 150 * u, H = 480 - 230 * u, n = 5.5 - 3.3 * u, q = (g: G) => { for (let i = 0; i <= 90; i++) { const a = Math.PI - (i / 90) * Math.PI, c = Math.cos(a), s = Math.sin(a); g.lineTo(500 + Math.sign(c) * Math.abs(c) ** (2 / n) * W, 660 - Math.abs(s) ** (2 / n) * H); } g.closePath(); };
  shape(p, PIT, 0, q); clipTo(p, q, () => { shape(p, PIT_D, 0, (g) => { g.moveTo(500 + W * 0.62, 0); g.lineTo(500 + W * (0.5 + 0.2 * u), 700); g.lineTo(1000, 700); g.lineTo(1000, 0); g.closePath(); }); shape(p, PIT_L, 0, (g) => g.roundRect(500 - W * 0.74, 660 - H * 0.88, W * 0.5, 24, 12)); }); shape(p, null, 21, q); faceP(p, 500 - 10, 660 - H * 0.5, 150 - 28 * u, ex, look, PIT);
};
/** a webcam on a tripod with a face on its screen, 600 x 1000, feet on y = 980 */
export const fxWebcam = (p: Pen, dead: boolean, k: number) => {
  for (const x of [130, 300, 470]) { p.stroke([[300, 520], [x, 970]], 36); p.stroke([[300, 520], [x, 970]], 15, "#a3b1c4"); }
  shape(p, "#3b4668", 18, (g) => g.roundRect(250, 420, 100, 120, 24)); shape(p, "#e9eef6", 20, (g) => g.roundRect(60, 110, 480, 330, 60)); const s = (g: G) => g.roundRect(104, 154, 392, 242, 34); shape(p, dead ? "#2a2f45" : "#7fe0c4", 0, s);
  if (dead) { clipTo(p, s, () => { for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) if (Math.sin(i * 12.9 + j * 78.2 + k * 37.7) > 0.25) shape(p, (i + j) % 2 ? "#8f9ab8" : "#5b6588", 0, (g) => g.rect(104 + i * 44, 154 + j * 41, 44, 41)); }); for (const X of [-84, 84]) for (const [a, c] of [[-1, 1], [1, 1]]) { p.stroke([[300 + X - 34, 256 - 34 * a], [300 + X + 34 * c, 256 + 34 * a]], 40); } for (const X of [-84, 84]) for (const a of [-1, 1]) p.stroke([[300 + X - 34, 256 - 34 * a], [300 + X + 34, 256 + 34 * a]], 18, "#ffffff"); p.arc(300, 372, 46, 28, 205, 335, 36); p.arc(300, 372, 46, 28, 205, 335, 16, "#ffffff"); }
  else { for (const X of [-84, 84]) { shape(p, "#ffffff", 13, (g) => g.arc(300 + X, 252, 46, 0, TAU)); shape(p, INK, 0, (g) => g.arc(300 + X + 18, 254, 23, 0, TAU)); } p.arc(300, 312, 40, 26, 25, 155, 15); }
  shape(p, null, 15, s); shape(p, dead ? "#8a8fa6" : "#ff4a3a", 10, (g) => g.arc(300, 84, 24, 0, TAU));
};
/** a hot pot of pitch, tipped to the right, 520 x 460; the lip is at (470, 190) */
export const fxPot = (p: Pen) => { p.stroke([[90, 214], [26, 236]], 46); p.stroke([[90, 214], [30, 235]], 22, "#c98f56"); shape(p, "#9aa8bc", 0, (g) => { g.moveTo(90, 60); g.lineTo(480, 190); g.quadraticCurveTo(420, 400, 260, 400); g.quadraticCurveTo(30, 360, 90, 60); g.closePath(); }); clipTo(p, (g) => { g.moveTo(90, 60); g.lineTo(480, 190); g.quadraticCurveTo(420, 400, 260, 400); g.quadraticCurveTo(30, 360, 90, 60); g.closePath(); }, () => shape(p, "#76849c", 0, (g) => { g.moveTo(40, 250); g.quadraticCurveTo(220, 380, 460, 290); g.lineTo(460, 460); g.lineTo(40, 460); g.closePath(); })); shape(p, null, 19, (g) => { g.moveTo(90, 60); g.lineTo(480, 190); g.quadraticCurveTo(420, 400, 260, 400); g.quadraticCurveTo(30, 360, 90, 60); g.closePath(); }); shape(p, PIT, 15, (g) => { g.moveTo(96, 56); g.lineTo(484, 186); g.quadraticCurveTo(470, 216, 400, 206); g.quadraticCurveTo(180, 160, 96, 56); g.closePath(); }); };
/** Australia on a sea-blue plate with a pin on Brisbane, 1024 x 860 */
export const fxOz = (p: Pen) => {
  shape(p, "#8fd0e8", 22, (g) => g.roundRect(20, 20, 984, 820, 70)); const P: [number, number][] = [[150, 400], [240, 340], [320, 270], [390, 200], [440, 230], [500, 160], [590, 165], [575, 240], [660, 300], [700, 215], [722, 130], [765, 240], [815, 330], [880, 430], [900, 530], [850, 640], [770, 690], [680, 680], [620, 620], [560, 610], [510, 560], [420, 555], [320, 610], [230, 640], [175, 610], [185, 530], [140, 460]];
  const m = (a: [number, number], c: [number, number]): [number, number] => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; shape(p, "#ffc052", 18, (g) => { g.moveTo(...m(P[P.length - 1], P[0])); P.forEach((v, i) => { const e = m(v, P[(i + 1) % P.length]); g.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); g.closePath(); }); shape(p, "#ffc052", 15, (g) => g.ellipse(770, 768, 40, 28, 0, 0, TAU));
  p.stroke([[874, 500], [874, 420]], 22); shape(p, "#e2453c", 16, (g) => g.arc(874, 372, 52, 0, TAU));
};
/** an empty red cinema seat, 440 x 560, feet on y = 540 */
export const fxSeat = (p: Pen) => {
  for (const x of [110, 330]) p.stroke([[x, 420], [x, 530]], 34); const b = (g: G) => g.roundRect(70, 24, 300, 370, 84); shape(p, "#e2453c", 0, b); clipTo(p, b, () => { shape(p, "#b92f30", 0, (g) => g.rect(300, 0, 90, 400)); shape(p, "#ff8272", 0, (g) => g.roundRect(108, 66, 26, 170, 13)); }); shape(p, null, 19, b);
  shape(p, "#f0604e", 19, (g) => g.roundRect(62, 330, 316, 112, 46)); for (const x of [18, 362]) shape(p, "#5a3448", 17, (g) => g.roundRect(x, 250, 60, 200, 26));
};

// ---------------- the Otis story ----------------
const RP = "#ecc682", RP_D = "#b98746", STEEL = "#8fa3bd", STEEL_D = "#647894", STEEL_L = "#d5e2f0";
/** the rope as a character, 600 x 1600, 170 px thick around x = 300. part 0 = whole, 1 = upper half (with the face), 2 = lower half */
export const fxRopeF = (p: Pen, ex: PExpr, part: number, look = 0) => {
  const y0 = part === 2 ? 1010 : -40, y1 = part === 1 ? 1000 : 1640, b = (g: G) => g.rect(215, y0, 170, y1 - y0);
  if (part) { const y = part === 1 ? 1000 : 1010, s = part === 1 ? 1 : -1; for (const [dx, l, b2] of [[-68, 110, -46], [-34, 150, -16], [0, 120, 8], [34, 156, 24], [68, 104, 52]]) { const q: [number, number][] = [[300 + dx, y - s * 20], [300 + dx + b2 * 0.4, y + s * l * 0.6], [300 + dx + b2, y + s * l]]; p.stroke(q, 46); p.stroke(q, 22, RP); } }
  shape(p, RP, 0, b); clipTo(p, b, () => { for (let y = -120; y < 1700; y += 96) p.stroke([[190, y + 88], [410, y - 4]], 19, RP_D); }); p.stroke([[215, y0], [215, y1]], 20); p.stroke([[385, y0], [385, y1]], 20); if (part) { const y = part === 1 ? 960 : 1050; shape(p, "#e2453c", 17, (g) => g.roundRect(196, y - 34, 208, 58, 20)); }
  if (part !== 2) { shape(p, RP, 20, (g) => g.ellipse(300, 760, 172, 158, 0, 0, TAU)); faceP(p, 300, 764, 168, ex, look, RP, INK, INK); if (ex === "wow" || ex === "sad") for (const [x, y] of [[104, 640], [506, 690]]) shape(p, "#7fd0f6", 12, (g) => { g.moveTo(x, y - 46); g.bezierCurveTo(x + 40, y + 6, x + 26, y + 40, x, y + 40); g.bezierCurveTo(x - 26, y + 40, x - 40, y + 6, x, y - 46); g.closePath(); }); }
};
/** an axe, 900 x 420, handle along y = 250 from the grip (40) to the head (right end), the blade on the upper side */
export const fxAxe = (p: Pen) => {
  p.stroke([[50, 250], [830, 250]], 62); p.stroke([[52, 250], [828, 250]], 32, "#c98f56"); p.stroke([[80, 242], [560, 242]], 8, "#e6b878");
  const h = (g: G) => { g.moveTo(690, 300); g.lineTo(690, 200); g.quadraticCurveTo(660, 120, 590, 60); g.quadraticCurveTo(730, 10, 870, 60); g.quadraticCurveTo(810, 120, 800, 200); g.lineTo(800, 300); g.closePath(); }; shape(p, "#e2453c", 0, h); clipTo(p, h, () => { shape(p, STEEL_L, 0, (g) => { g.moveTo(560, 0); g.lineTo(900, 0); g.lineTo(900, 84); g.quadraticCurveTo(730, 40, 560, 84); g.closePath(); }); shape(p, "#b92f30", 0, (g) => g.rect(770, 90, 60, 260)); }); shape(p, null, 20, h);
};
/** the wagon spring on top of the lift, 1840 x 760 for 1.84 m: u 0 = pulled up into a bow by the rope, 1 = open, hooks in the teeth. The bar it sits on is at y = 640 */
export const fxSpringW = (p: Pen, u: number, ex: PExpr, look = 0) => {
  const X = 560 + 262 * u, bow = 230 * (1 - u) + 34 * u, yb = 470, end = (s: number): [number, number] => [920 + s * X, yb + bow * 0.55];
  const arc = (k: number, dy: number) => Array.from({ length: 41 }, (_, i) => { const v = (i / 40) * 2 - 1; return [920 + v * X * k, yb + dy + bow * 0.55 * (v * k) ** 2 * 1 - bow * 0.45 * (1 - (v * k) ** 2)] as [number, number]; });
  for (const s of [-1, 1]) { const [x, y] = end(s); p.stroke([[920 + s * 300, 640], [920 + s * (X * 0.62), yb + 150], [x - s * 24, y + 22]], 44); p.stroke([[920 + s * 300, 640], [920 + s * (X * 0.62), yb + 150], [x - s * 24, y + 22]], 20, STEEL_D); }
  for (const [k, dy, c] of [[1, 0, STEEL_L], [0.76, 40, STEEL], [0.52, 80, STEEL_D]] as [number, number, string][]) { p.stroke(arc(k, dy), 58); p.stroke(arc(k, dy), 32, c); }
  for (const s of [-1, 1]) { const [x, y] = end(s); shape(p, "#e2453c", 18, (g) => { g.moveTo(x - s * 56, y - 54); g.lineTo(x + s * 34, y - 46); g.lineTo(x + s * 78, y + 36); g.lineTo(x + s * 14, y + 26); g.lineTo(x - s * 46, y + 58); g.closePath(); }); shape(p, STEEL_L, 9, (g) => g.arc(x - s * 18, y + 2, 14, 0, TAU)); }
  const cy = yb + 34 - bow * 0.45; p.stroke([[920, cy - 60], [920, cy - 190]], 52); p.stroke([[920, cy - 60], [920, cy - 186]], 24, STEEL); p.arc(920, cy - 226, 44, 44, 0, 360, 46); p.arc(920, cy - 226, 44, 44, 0, 360, 20, STEEL);
  const f = (g: G) => g.roundRect(920 - 190, cy - 128, 380, 268, 84); shape(p, "#ffc52e", 0, f); clipTo(p, f, () => { shape(p, "#e59a1c", 0, (g) => g.rect(700, cy + 92, 440, 60)); shape(p, "#ffe48a", 0, (g) => g.roundRect(766, cy - 98, 90, 20, 10)); }); shape(p, null, 20, f); faceP(p, 920, cy + 2, 150, ex, look, "#ffc52e", INK, INK);
};
/** a show poster: the man, the rope and the axe, 700 x 960 */
export const fxPoster = (p: Pen) => {
  shape(p, "#fff1d0", 20, (g) => g.roundRect(20, 20, 660, 920, 24)); shape(p, "#e2453c", 0, (g) => g.rect(40, 40, 620, 190)); num(p, "TODAY!", 350, 142, 156, "#ffe23a", 22); shape(p, "#bfe4f6", 13, (g) => g.rect(70, 262, 560, 640)); p.stroke([[350, 268], [350, 520]], 34); p.stroke([[350, 270], [350, 520]], 14, RP);
  p.stroke([[150, 850], [150, 530], [550, 530], [550, 850]], 34); p.stroke([[150, 850], [150, 530], [550, 530], [550, 850]], 14, "#c98f56"); p.stroke([[130, 850], [570, 850]], 44); p.stroke([[130, 850], [570, 850]], 22, "#c98f56"); shape(p, "#2f8a6a", 13, (g) => g.roundRect(292, 700, 116, 132, 40)); shape(p, "#ffe2c2", 13, (g) => g.arc(350, 656, 56, 0, TAU)); shape(p, "#3b3f52", 12, (g) => g.rect(312, 556, 76, 56)); p.stroke([[290, 614], [410, 614]], 18); p.arc(350, 664, 26, 20, 25, 155, 8);
  for (const x of [330, 370]) p.ell(x, 650, 7, 8, INK, 0); p.g.save(); p.g.translate(585, 330); p.g.rotate(-2.6); p.g.scale(0.36, 0.36); p.g.translate(-700, -200); fxAxe(p); p.g.restore();
};
/** a big speaking trumpet pointing right, 620 x 420 */
export const fxHorn = (p: Pen) => { const h = (g: G) => { g.moveTo(40, 176); g.lineTo(480, 40); g.lineTo(480, 380); g.lineTo(40, 244); g.closePath(); }; shape(p, "#ffc52e", 0, h); clipTo(p, h, () => shape(p, "#e59a1c", 0, (g) => { g.moveTo(40, 226); g.lineTo(500, 300); g.lineTo(500, 400); g.lineTo(40, 400); g.closePath(); })); shape(p, null, 20, h); shape(p, "#fff1c0", 20, (g) => g.ellipse(486, 210, 52, 172, 0, 0, TAU)); shape(p, "#e2453c", 17, (g) => g.roundRect(18, 160, 44, 100, 18)); };
/** a shopping bag / hat box, 300 x 360 */
export const fxBag = (p: Pen, k: number) => { const c = ["#e2453c", "#3f8fdc", "#ffb62e"][k % 3]; p.arc(150, 120, 62, 74, 180, 360, 30); p.arc(150, 120, 62, 74, 180, 360, 11, "#fff1d0"); shape(p, c, 16, (g) => g.roundRect(40, 112, 220, 220, 18)); shape(p, "#fff1d0", 0, (g) => g.rect(48, 190, 204, 46)); };
/** the floor dial over the lift door, 900 x 500; k = 0..1 along the arc */
export const fxDial = (p: Pen, k: number) => { shape(p, "#ffc52e", 20, (g) => { g.arc(450, 430, 390, Math.PI, 0); g.closePath(); }); shape(p, "#fff6e0", 14, (g) => { g.arc(450, 430, 320, Math.PI, 0); g.closePath(); }); for (let i = 0; i < 5; i++) { const a = Math.PI * (1 + (i + 0.5) / 5); num(p, String(i + 1), 450 + 250 * Math.cos(a), 430 + 250 * Math.sin(a), 92, INK); } const a = Math.PI * (1 + 0.1 + 0.8 * k); p.stroke([[450, 420], [450 + 180 * Math.cos(a), 420 + 180 * Math.sin(a)]], 30, "#e2453c"); shape(p, "#e2453c", 14, (g) => g.arc(450, 420, 40, 0, TAU)); };

// ---------------- the Violet Jessop story ----------------
export type LinerK = "oly" | "tit" | "bri";
/** a chunky ocean liner, bow to the right, 1800 x 1400, waterline at y = 1150 */
export const fxLiner = (p: Pen, kind: LinerK, night = false) => {
  const wh = kind === "bri", c = (d: string, n: string) => (night ? n : d), HU = wh ? "#fbf8f0" : c("#3a3f5e", "#2a2c4c"), HD = wh ? "#d3dbe6" : c("#292d47", "#1e2038"), UP = c("#fffaf0", "#b9b6dc"), UD = c("#d9dfea", "#8f8cba"), FU = c("#f0a94a", "#a8744e"), FD = c("#cf8330", "#7d5444"), WI = night ? "#ffe07a" : "#5aa9dc", RED = c("#c9483c", "#7a3450");
  for (const [x, y0] of [[318, 240], [1440, 210]]) { p.stroke([[x, 730], [x - 14, y0]], 24); p.stroke([[x, 730], [x - 14, y0]], 9, c("#c98f56", "#7d5c58")); }
  for (let i = 0; i < 4; i++) { const x = 478 + i * 206, f = (g: G) => { g.moveTo(x - 62, 560); g.lineTo(x - 84, 190); g.lineTo(x + 46, 190); g.lineTo(x + 68, 560); g.closePath(); }; shape(p, FU, 0, f); clipTo(p, f, () => { shape(p, FD, 0, (g) => { g.moveTo(x + 22, 180); g.lineTo(x + 80, 180); g.lineTo(x + 90, 570); g.lineTo(x + 34, 570); g.closePath(); }); shape(p, INK, 0, (g) => g.rect(x - 110, 170, 220, 92)); }); shape(p, null, 18, f); }
  const tier = (x0: number, x1: number, y0: number, y1: number, n: number, r: number) => { const f = (g: G) => g.roundRect(x0, y0, x1 - x0, y1 - y0, r); shape(p, UP, 0, f); clipTo(p, f, () => shape(p, UD, 0, (g) => g.rect(x0, y1 - 24, x1 - x0, 30))); shape(p, null, 17, f); for (let i = 0; i < n; i++) shape(p, WI, 8, (g) => g.roundRect(x0 + 34 + (i * (x1 - x0 - 68 - 42)) / (n - 1), y0 + 28, 42, 40, 8)); };
  tier(1190, 1370, 436, 540, 3, 12); tier(370, 1390, 530, 640, 12, 14); tier(268, 1480, 628, 750, 14, 14);
  const h = (g: G) => { g.moveTo(74, 690); g.lineTo(300, 735); g.lineTo(1480, 735); g.quadraticCurveTo(1640, 712, 1742, 640); g.quadraticCurveTo(1690, 900, 1672, 1400); g.lineTo(250, 1400); g.quadraticCurveTo(230, 960, 74, 690); g.closePath(); };
  shape(p, HU, 0, h); clipTo(p, h, () => { shape(p, HD, 0, (g) => g.rect(0, 1010, 1800, 400)); shape(p, RED, 0, (g) => g.rect(0, 1092, 1800, 320)); if (wh) shape(p, "#3fae62", 0, (g) => g.rect(0, 806, 1800, 58)); else p.stroke([[60, 716], [300, 770], [1490, 770], [1760, 690]], 13, c("#ffc52e", "#b08a4a")); }); shape(p, null, 22, h);
  for (let i = 0; i < 14; i++) for (const y of [wh ? 930 : 850, wh ? 0 : 950]) if (y) shape(p, WI, 8, (g) => g.arc(330 + i * 92, y, 17, 0, TAU));
};
/** the warship, a grey cruiser with a ram bow, bow to the right, 1300 x 1000, waterline at y = 760 */
export const fxCruiser = (p: Pen) => {
  const A = "#9fb0c4", B = "#7688a2", L = "#c8d4e2"; p.stroke([[470, 480], [470, 90]], 24); p.stroke([[470, 480], [470, 96]], 9, "#c98f56"); p.stroke([[410, 190], [530, 190]], 20); shape(p, "#ffffff", 13, (g) => g.rect(300, 96, 160, 100)); p.stroke([[300, 146], [460, 146]], 22, "#e2453c"); p.stroke([[380, 98], [380, 194]], 22, "#e2453c");
  for (const x of [610, 780]) { const f = (g: G) => g.rect(x - 50, 220, 100, 290); shape(p, L, 0, f); clipTo(p, f, () => { shape(p, INK, 0, (g) => g.rect(x - 60, 210, 120, 62)); shape(p, A, 0, (g) => g.rect(x + 14, 272, 50, 300)); }); shape(p, null, 17, f); }
  shape(p, L, 17, (g) => g.roundRect(330, 420, 560, 110, 14)); for (let i = 0; i < 5; i++) shape(p, "#5aa9dc", 8, (g) => g.arc(400 + i * 104, 474, 18, 0, TAU)); p.stroke([[930, 470], [1090, 438]], 40); p.stroke([[930, 470], [1086, 439]], 18, B); shape(p, A, 16, (g) => { g.arc(930, 520, 66, Math.PI, 0); g.closePath(); });
  const h = (g: G) => { g.moveTo(60, 500); g.lineTo(1120, 520); g.lineTo(1150, 700); g.lineTo(1262, 790); g.lineTo(1140, 840); g.lineTo(1100, 1000); g.lineTo(180, 1000); g.quadraticCurveTo(110, 760, 60, 500); g.closePath(); }; shape(p, A, 0, h); clipTo(p, h, () => { shape(p, B, 0, (g) => g.rect(0, 660, 1300, 400)); shape(p, "#c9483c", 0, (g) => g.rect(0, 730, 1300, 300)); }); shape(p, null, 20, h); for (let i = 0; i < 9; i++) shape(p, L, 8, (g) => g.arc(220 + i * 98, 600, 16, 0, TAU));
};
/** the iceberg, 1300 x 1500, waterline at y = 1250 */
export const fxBerg = (p: Pen) => {
  const h = (g: G) => { g.moveTo(60, 1500); g.lineTo(150, 980); g.lineTo(290, 800); g.lineTo(380, 420); g.lineTo(560, 150); g.lineTo(720, 330); g.lineTo(800, 290); g.lineTo(980, 640); g.lineTo(1080, 720); g.lineTo(1240, 1500); g.closePath(); }; shape(p, "#dcecfb", 0, h);
  clipTo(p, h, () => { const f = (c: string, q: [number, number][]) => shape(p, c, 0, (g) => { q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); }); f("#a9c4ec", [[560, 150], [640, 620], [540, 1000], [700, 1500], [1300, 1500], [1300, 300], [800, 290], [720, 330]]); f("#8aa6dc", [[800, 290], [860, 760], [780, 1100], [900, 1500], [1300, 1500], [1300, 300]]); f("#ffffff", [[380, 420], [560, 150], [600, 420], [440, 700], [290, 800]]); }); shape(p, null, 22, h);
  for (const q of [[[640, 620], [540, 1000]], [[860, 760], [780, 1100]], [[440, 700], [330, 900]]] as [number, number][][]) p.stroke(q, 11, "#6f8cc8");
};
/** a sea mine, 500 x 500 */
export const fxMine = (p: Pen) => { for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2; p.stroke([[250 + 150 * Math.cos(a), 250 + 150 * Math.sin(a)], [250 + 212 * Math.cos(a), 250 + 212 * Math.sin(a)]], 50); p.stroke([[250 + 150 * Math.cos(a), 250 + 150 * Math.sin(a)], [250 + 208 * Math.cos(a), 250 + 208 * Math.sin(a)]], 24, "#e2453c"); } const c = (g: G) => g.arc(250, 250, 160, 0, TAU); shape(p, "#5a617e", 0, c); clipTo(p, c, () => { shape(p, "#454b66", 0, (g) => g.arc(300, 330, 170, 0, TAU)); shape(p, "#8f97b4", 0, (g) => g.ellipse(196, 176, 36, 20, -0.7, 0, TAU)); }); shape(p, null, 20, c); };
/** a column of water, 700 x 1300, base at the bottom, u 0..1 grows then thins */
export const fxColumn = (p: Pen, u: number) => {
  const k = u < 0.4 ? Math.sin((u / 0.4) * Math.PI * 0.5) : 1 - 0.55 * ((u - 0.4) / 0.6) ** 1.6, H = 900 * k, s = 0.55 + 0.45 * Math.min(1, u / 0.4), Y = 1290 - H; if (H < 40) return;
  const C: [number, number, number][] = [[350, Y, 132], [210, Y + 78, 104], [492, Y + 74, 108], [268, Y + 150, 96], [440, Y + 156, 98], [200, 1262, 92], [508, 1262, 92], [350, 1244, 108]].map(([x, y, r]) => [350 + (x - 350) * s, y, r * s] as [number, number, number]);
  const stem = (g: G) => { g.moveTo(350 - 150 * s, 1300); g.quadraticCurveTo(350 - 70 * s, 1290 - H * 0.5, 350 - 120 * s, Y + 90); g.lineTo(350 + 120 * s, Y + 90); g.quadraticCurveTo(350 + 70 * s, 1290 - H * 0.5, 350 + 150 * s, 1300); g.closePath(); };
  shape(p, "#eefaff", 40, stem); for (const [x, y, r] of C) shape(p, INK, 0, (g) => g.arc(x, y, r + 20, 0, TAU)); shape(p, "#eefaff", 0, stem); for (const [x, y, r] of C) shape(p, "#eefaff", 0, (g) => g.arc(x, y, r, 0, TAU));
  clipTo(p, stem, () => shape(p, "#a9dcf6", 0, (g) => g.rect(350 + 24 * s, Y + 140, 60 * s, H))); p.arc(350 + 60 * s, Y + 10, 60 * s, 56 * s, -50, 60, 16, "#a9dcf6"); p.arc(492 * s + 350 * (1 - s), Y + 84, 52 * s, 50 * s, -30, 80, 16, "#a9dcf6");
  for (const [x, y, r] of [[80, 120, 24], [622, 90, 28], [46, 330, 18], [650, 320, 20]] as [number, number, number][]) shape(p, "#eefaff", 13, (g) => g.arc(350 + (x - 350) * (0.6 + 0.4 * u), Y + y - 60 + 330 * u * u, r * (1 - 0.4 * u), 0, TAU));
};
/** bronze propeller, 1400 x 1400, three blades */
export const fxScrew = (p: Pen) => { for (let i = 0; i < 3; i++) { p.g.save(); p.g.translate(700, 700); p.g.rotate((i / 3) * TAU); const b = (g: G) => { g.moveTo(-70, -60); g.bezierCurveTo(-300, -330, -250, -640, 40, -660); g.bezierCurveTo(230, -640, 210, -330, 80, -60); g.closePath(); }; shape(p, "#e8a94a", 0, b); clipTo(p, b, () => { shape(p, "#c47d2e", 0, (g) => { g.moveTo(70, -700); g.quadraticCurveTo(20, -340, 0, 0); g.lineTo(300, 0); g.lineTo(300, -700); g.closePath(); }); shape(p, "#ffd58a", 0, (g) => g.ellipse(-130, -470, 26, 92, 0.25, 0, TAU)); }); shape(p, null, 24, b); p.g.restore(); } shape(p, "#c47d2e", 24, (g) => g.arc(700, 700, 124, 0, TAU)); shape(p, "#ffd58a", 14, (g) => g.arc(700, 700, 56, 0, TAU)); };
/** the hull over the propeller, 1600 x 2000: white, a green band, red below */
export const fxStern = (p: Pen) => { const h = (g: G) => { g.moveTo(-40, -40); g.lineTo(1500, -40); g.quadraticCurveTo(1420, 620, 1010, 900); g.quadraticCurveTo(760, 1080, 720, 2040); g.lineTo(-40, 2040); g.closePath(); }; shape(p, "#fbf8f0", 0, h); clipTo(p, h, () => { shape(p, "#3fae62", 0, (g) => g.rect(-40, 330, 1700, 110)); shape(p, "#c9483c", 0, (g) => { g.moveTo(-40, 860); g.lineTo(1700, 860); g.lineTo(1700, 2100); g.lineTo(-40, 2100); g.closePath(); }); shape(p, "#a83a36", 0, (g) => g.rect(-40, 1250, 1700, 900)); for (let i = 0; i < 6; i++) shape(p, "#5aa9dc", 12, (g) => g.arc(180 + i * 210, 190, 38, 0, TAU)); p.stroke([[-40, 620], [1300, 620]], 7, "#ccd4e0"); }); shape(p, null, 26, h); };
/** a swaddled baby, 420 x 300 */
export const fxBaby = (p: Pen, awake = false) => { const b = (g: G) => { g.moveTo(60, 150); g.bezierCurveTo(60, 40, 180, 20, 250, 60); g.quadraticCurveTo(400, 110, 396, 190); g.quadraticCurveTo(370, 280, 200, 272); g.bezierCurveTo(110, 270, 60, 230, 60, 150); g.closePath(); }; shape(p, "#fff6df", 0, b); clipTo(p, b, () => { shape(p, "#ffcf6a", 0, (g) => { g.moveTo(250, 40); g.lineTo(300, 40); g.lineTo(250, 300); g.lineTo(196, 300); g.closePath(); }); shape(p, "#ead9b4", 0, (g) => g.rect(40, 236, 400, 60)); }); shape(p, null, 17, b); shape(p, "#ffe2c2", 14, (g) => g.ellipse(146, 146, 66, 62, 0, 0, TAU)); if (awake) for (const x of [124, 168]) p.ell(x, 142, 7, 9, INK, 0); else for (const x of [122, 170]) p.arc(x, 138, 13, 9, 10, 170, 8); p.arc(146, 166, 12, 9, 10, 170, 7); p.stroke([[140, 88], [152, 74], [160, 86]], 9, "#8a5a3c"); };
/** a row of wave crests, 2000 x 200, flat below */
export const fxCrest = (p: Pen, c: string, l: string) => { const h = (g: G) => { g.moveTo(-20, 220); g.lineTo(-20, 90); for (let i = 0; i < 8; i++) { const x = i * 250; g.bezierCurveTo(x + 60, 90, x + 90, 26, x + 150, 26); g.bezierCurveTo(x + 176, 26, x + 190, 90, x + 250, 90); } g.lineTo(2020, 220); g.closePath(); }; shape(p, c, 0, h); shape(p, null, 13, h); for (let i = 0; i < 8; i++) p.stroke([[i * 250 + 92, 92], [i * 250 + 146, 58]], 13, l); };
/** a framed picture of one of the sisters, 900 x 820 */
export const fxFrame = (p: Pen, kind: LinerK) => { shape(p, "#ffc52e", 24, (g) => g.roundRect(20, 20, 860, 780, 26)); shape(p, "#e59a1c", 0, (g) => g.rect(46, 740, 808, 34)); const f = (g: G) => g.rect(86, 86, 728, 640); shape(p, "#bfe4f6", 0, f); clipTo(p, f, () => { p.g.save(); p.g.translate(72, 128); p.g.scale(0.42, 0.42); fxLiner(p, kind); p.g.restore(); shape(p, "#3f97d8", 13, (g) => { g.moveTo(40, 760); g.lineTo(40, 610); for (let i = 0; i < 7; i++) g.quadraticCurveTo(100 + i * 120, 570, 160 + i * 120, 610); g.lineTo(900, 780); g.closePath(); }); }); shape(p, null, 16, f); };
/** the night sky, 1600 x 1200: stars only (there was no moon that night) */
export const fxStars = (p: Pen) => { for (let i = 0; i < 46; i++) { const x = 40 + ((i * 397) % 1520), y = 30 + ((i * 263) % 1120), r = 5 + (i % 3) * 3; shape(p, i % 4 ? "#fff6d8" : "#ffe07a", 0, (g) => { for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, q = k % 2 ? r * 0.45 : r * 1.5; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.closePath(); }); } };
/** a small suitcase, 360 x 300 */
export const fxCase = (p: Pen) => { p.arc(180, 80, 50, 46, 180, 360, 34); p.arc(180, 80, 50, 46, 180, 360, 14, "#c98f56"); shape(p, "#a8602f", 17, (g) => g.roundRect(30, 80, 300, 200, 26)); for (const x of [88, 246]) shape(p, "#ffc52e", 9, (g) => g.rect(x, 80, 28, 200)); };

// ---------------- the secret skyscraper ----------------
export type Tone = "day" | "night" | "storm";
const TN: Record<Tone, [string, string, string, string]> = { day: ["#eef3f8", "#c3cedd", "#6fb8e8", "#a8dcf6"], night: ["#9aa3d0", "#7a82b4", "#ffd766", "#ffe9a0"], storm: ["#c3ccdb", "#98a4ba", "#5f8fb8", "#86b0d0"] };
/** our tower with a face, 900 x 2000, ground at y = 1960: slanted roof, bright bands, legs under the middle of each side */
export const fxTower = (p: Pen, ex: MExpr, o: { look?: number; tone?: Tone; knock?: number; k?: number } = {}) => {
  const [B, BD, W, WL] = TN[o.tone ?? "day"], lk = o.look ?? 0, kn = o.knock ?? 0, bob = 5 * Math.sin((o.k ?? 0) * TAU);
  shape(p, BD, 16, (g) => g.rect(330, 1400, 240, 540)); // the core
  const leg = (x: number, w: number, d: number) => { const q: [number, number][] = Array.from({ length: 13 }, (_, i) => [x + d * Math.sin((i / 12) * Math.PI), 1420 + (i / 12) * 490]); p.stroke(q, w + 34); p.stroke(q, w, d === 0 && x === 450 ? B : BD); };
  leg(165, 62, -kn); leg(735, 62, kn); leg(450, 92, 0);
  for (const [x, w] of [[165, 78], [735, 78], [450, 104]]) shape(p, "#a8552f", 15, (g) => { g.moveTo(x - w, 1962); g.quadraticCurveTo(x - w, 1884, x - 8, 1884); g.lineTo(x + 8, 1884); g.quadraticCurveTo(x + w, 1884, x + w, 1962); g.closePath(); });
  const body = (g: G) => { g.moveTo(90, 1450); g.lineTo(90, 520); g.lineTo(810, 60); g.lineTo(810, 1450); g.closePath(); }; shape(p, B, 0, body);
  clipTo(p, body, () => { for (let y = 590; y < 1440; y += 74) { shape(p, W, 0, (g) => g.rect(90, y, 720, 36)); shape(p, WL, 0, (g) => g.rect(150, y, 90, 36)); } shape(p, "#ffffff", 0, (g) => { g.moveTo(90, 520); g.lineTo(810, 60); g.lineTo(810, 112); g.lineTo(90, 572); g.closePath(); });
    shape(p, B, 0, (g) => g.roundRect(150, 640, 560, 420, 70)); shape(p, BD, 0, (g) => g.rect(738, 0, 90, 1460)); for (let y = 590; y < 1440; y += 74) shape(p, W, 0, (g) => g.rect(738, y, 80, 36)); shape(p, "rgba(40,40,90,.18)", 0, (g) => g.rect(738, 0, 90, 1460)); });
  shape(p, null, 22, body);
  for (const s of [-1, 1]) { eyeC(p, 430 + s * 122, 780 + bob * 0.4, 74, ex, s, lk, B); const up = ex === "wow" ? 34 : ex === "sly" ? -4 : 6; p.stroke([[430 + s * 60, 672 - up + (ex === "wow" ? 0 : 10)], [430 + s * 186, 672 - up + (ex === "wow" ? 26 : 0)]], 26); }
  mouthC(p, 430, 936 + bob, 190, ex);
};
/** red zone on the ground, 900 x 900 */
export const fxZone = (p: Pen, k: number) => { shape(p, "rgba(244,70,58,.42)", 0, (g) => g.arc(450, 450, 420, 0, TAU)); for (let i = 0; i < 18; i++) p.arc(450, 450, 410, 410, i * 20 + k * 20, i * 20 + 12 + k * 20, 44, "#f0302a"); };
/** Manhattan from above, 1400 x 2500; r = radius of the red circle in px */
export const fxBlocks = (p: Pen, r: number) => {
  shape(p, "#f3ead6", 0, (g) => g.rect(0, 0, 1400, 2500)); const C = ["#d9c9a8", "#cfc0de", "#bfd8c4", "#e6bfa8", "#c4d2e6"], cx = 700, cy = 1080;
  for (let i = -1; i < 7; i++) for (let j = -1; j < 14; j++) { const x = 24 + i * 214, y = 20 + j * 186, inn = Math.hypot(x + 88 - cx, y + 74 - cy) < r; shape(p, inn ? "#ff9a8a" : C[(i * 3 + j * 2 + 20) % 5], 11, (g) => g.roundRect(x, y, 176, 148, 14), inn ? "#a82a2a" : "#6a5a6a"); if ((i + j * 3) % 7 === 0) shape(p, inn ? "#ffb8a8" : "#8fce7a", 0, (g) => g.roundRect(x + 22, y + 22, 132, 104, 10)); else for (const [a, b] of [[28, 24], [96, 24], [28, 84], [96, 84]]) shape(p, inn ? "#ffc2b4" : "rgba(255,255,255,.5)", 0, (g) => g.rect(x + a, y + b, 50, 40)); }
  shape(p, "#6cc0ea", 0, (g) => { g.moveTo(1400, 0); g.lineTo(1290, 0); g.bezierCurveTo(1210, 700, 1330, 1500, 1230, 2500); g.lineTo(1400, 2500); g.closePath(); }); p.stroke(Array.from({ length: 30 }, (_, i) => [1290 - 34 * Math.sin(i / 4.5) - i * 1.5, i * 87] as [number, number]), 14);
  if (r > 10) { shape(p, "rgba(240,50,45,.2)", 0, (g) => g.arc(cx, cy, r, 0, TAU)); for (let i = 0; i < 24; i++) p.arc(cx, cy, r, r, i * 15, i * 15 + 9, 30, "#e8302c"); }
  p.g.save(); p.g.translate(cx - 135, cy - 330); p.g.scale(0.3, 0.3); fxTower(p, "wow", {}); p.g.restore();
};
/** a yellow taxi, 760 x 330, wheels on y = 316 */
export const fxTaxi = (p: Pen, k: number) => {
  shape(p, "#ffc52e", 16, (g) => { g.moveTo(30, 260); g.lineTo(34, 168); g.quadraticCurveTo(120, 144, 210, 140); g.lineTo(276, 56); g.lineTo(500, 56); g.lineTo(580, 140); g.quadraticCurveTo(700, 146, 728, 176); g.lineTo(730, 260); g.closePath(); }); shape(p, "#bfe4f6", 11, (g) => { g.moveTo(244, 140); g.lineTo(296, 76); g.lineTo(380, 76); g.lineTo(380, 140); g.closePath(); }); shape(p, "#bfe4f6", 11, (g) => { g.moveTo(402, 140); g.lineTo(402, 76); g.lineTo(486, 76); g.lineTo(542, 140); g.closePath(); });
  for (let i = 0; i < 16; i++) shape(p, i % 2 ? "#ffffff" : INK, 0, (g) => g.rect(120 + i * 32, 182, 32, 20)); shape(p, "#fff3dc", 10, (g) => g.roundRect(346, 18, 90, 38, 8)); shape(p, "#fff0b0", 9, (g) => g.ellipse(712, 196, 16, 20, 0, 0, TAU)); for (const x of [180, 590]) { shape(p, "#3b3f52", 14, (g) => g.arc(x, 258, 56, 0, TAU)); shape(p, "#d3dce6", 9, (g) => g.arc(x, 258, 26, 0, TAU)); p.stroke([[x - 20 * Math.cos(k * TAU), 258 - 20 * Math.sin(k * TAU)], [x + 20 * Math.cos(k * TAU), 258 + 20 * Math.sin(k * TAU)]], 9); }
};
/** two steel braces meet, 1000 x 1000. mode 0 = one smooth weld, 1 = a row of worried bolts, 2 = a new plate being welded over (u = 0..1) */
export const fxJoint = (p: Pen, mode: 0 | 1 | 2, ex: MExpr, u: number, k: number) => {
  const S = "#8ea6c8", SD = "#6a82a8", SL = "#b8cbe4", bar = (a: number) => { const g = p.g; g.save(); g.translate(500, 500); g.rotate(a); shape(p, S, 20, (q) => q.rect(-720, -120, 1440, 240)); shape(p, SL, 0, (q) => q.rect(-720, -108, 1440, 44)); shape(p, SD, 0, (q) => q.rect(-720, 62, 1440, 46)); g.restore(); };
  void bar; void SL; void SD;
  const plate = (g: G) => g.roundRect(215, 285, 570, 430, 40); shape(p, "#a9bfdc", 20, plate); shape(p, "#cfdef0", 0, (g) => g.roundRect(240, 306, 520, 44, 20));
  if (mode === 0) { const q: [number, number][] = Array.from({ length: 41 }, (_, i) => [260 + i * 12, 500 + (i % 2 ? 16 : -16)]); p.stroke(q, 74); p.stroke(q, 46, "#ffb62e"); p.stroke(q, 16, "#fff3b0"); }
  if (mode >= 1) for (const [i, x, y] of [[0, 310, 440], [1, 500, 440], [2, 690, 440], [3, 310, 610], [4, 500, 610], [5, 690, 610]]) { const Y = y + (ex === "wow" ? 7 * Math.sin(k * TAU * 2 + i) : 0); shape(p, "#ffc52e", 15, (g) => { for (let a = 0; a < 6; a++) g.lineTo(x + 78 * Math.cos((a / 6) * TAU), Y + 72 * Math.sin((a / 6) * TAU)); g.closePath(); }); for (const s of [-1, 1]) { shape(p, "#ffffff", 7, (g) => g.arc(x + s * 25, Y - 8, 20, 0, TAU)); shape(p, INK, 0, (g) => g.arc(x + s * 25 + (ex === "wow" ? 0 : 5), Y - 6, 9, 0, TAU)); } if (ex === "wow") p.arc(x, Y + 40, 15, 12, 200, 340, 8); else p.arc(x, Y + 20, 18, 13, 25, 155, 8); }
  if (mode === 2 && u > 0) { const w = 640 * u; shape(p, "#5fc4a8", 18, (g) => g.roundRect(180, 330, w, 340, 24)); shape(p, "#9fe6d0", 0, (g) => g.roundRect(196, 346, Math.max(4, w - 32), 36, 14)); const q: [number, number][] = Array.from({ length: Math.max(2, Math.round(w / 14)) }, (_, i) => [186 + i * 14, 670 + (i % 2 ? 9 : -9)]); p.stroke(q, 44); p.stroke(q, 24, "#ffb62e"); }
};
/** wind gauge, 900 x 620; v = miles an hour */
export const fxGauge = (p: Pen, v: number) => {
  shape(p, "#fffaf0", 24, (g) => { g.arc(450, 470, 400, Math.PI, 0); g.lineTo(850, 580); g.lineTo(50, 580); g.closePath(); }); for (const [a, b, c] of [[180, 235, "#7fd06a"], [235, 290, "#ffc52e"], [290, 360, "#f0403a"]] as [number, number, string][]) p.arc(450, 470, 316, 316, a, b, 74, c);
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 + i / 10); p.stroke([[450 + 276 * Math.cos(a), 470 + 276 * Math.sin(a)], [450 + 350 * Math.cos(a), 470 + 350 * Math.sin(a)]], 11); }
  const a = Math.PI * (1 + v / 100); p.stroke([[450, 470], [450 + 300 * Math.cos(a), 470 + 300 * Math.sin(a)]], 40); p.stroke([[450, 470], [450 + 290 * Math.cos(a), 470 + 290 * Math.sin(a)]], 18, "#e2453c"); shape(p, "#3b3f52", 14, (g) => g.arc(450, 470, 46, 0, TAU));
};
/** the coast by New York on a wall map, 1400 x 2500 */
export const fxCoast = (p: Pen) => {
  shape(p, "#5fb8e8", 0, (g) => g.rect(0, 0, 1400, 2500)); for (let j = 0; j < 17; j++) for (let i = 0; i < 4; i++) { const x = 60 + i * 370 + (j % 2) * 160, y = 80 + j * 150; p.stroke([[x, y], [x + 36, y - 18], [x + 74, y], [x + 110, y - 14]], 12, "#8ed2f4"); }
  const L = (g: G) => { g.moveTo(-40, -40); g.lineTo(1440, -40); g.lineTo(1440, 180); g.bezierCurveTo(1240, 250, 1160, 330, 1010, 420); g.bezierCurveTo(900, 470, 720, 520, 640, 640); g.bezierCurveTo(560, 760, 540, 900, 470, 1040); g.bezierCurveTo(400, 1200, 330, 1260, 330, 1420); g.bezierCurveTo(330, 1600, 220, 1760, 120, 1920); g.bezierCurveTo(60, 2060, 20, 2300, -40, 2540); g.closePath(); };
  shape(p, "#f5e2a8", 54, L, "#f5e2a8"); shape(p, "#8fce7a", 20, L); for (const [x, y, r] of [[180, 300, 80], [420, 180, 60], [700, 160, 70], [150, 800, 70], [260, 1100, 50], [90, 1500, 46], [1000, 150, 54]]) shape(p, "#76b862", 0, (g) => g.ellipse(x, y, r * 1.4, r, 0, 0, TAU));
  shape(p, "#e2453c", 17, (g) => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i / 10) * TAU, r = i % 2 ? 34 : 78; g.lineTo(640 + r * Math.cos(a), 610 + r * Math.sin(a)); } g.closePath(); }); num(p, "NEW YORK", 400, 470, 128, "#ffffff", 30);
};
/** the hurricane, 900 x 900: arms turn with k, the face stays */
export const fxStorm = (p: Pen, ex: MExpr, k: number, look = 0) => {
  const arm = (w: number, c: string) => { for (let i = 0; i < 4; i++) { const q: [number, number][] = Array.from({ length: 85 }, (_, m) => { const j = m / 4, a = -k * (TAU / 4) + (i / 4) * TAU - (j / 21) * 1.45, r = 190 + j * 11; return [450 + r * Math.cos(a), 450 + r * Math.sin(a)]; }); for (let j = 0; j < 84; j++) p.stroke([q[j], q[j + 1]], w * (1 - 0.72 * (j / 84)), c); } }; arm(210, INK); arm(168, "#c9d6ec");
  shape(p, "#e9f0fb", 20, (g) => g.arc(450, 450, 262, 0, TAU)); shape(p, "#c9d6ec", 0, (g) => { g.arc(450, 450, 250, 0.15, 2.2); g.quadraticCurveTo(520, 610, 698, 480); g.closePath(); }); for (const s of [-1, 1]) { eyeC(p, 450 + s * 88, 420, 56, ex, s, look, "#e9f0fb"); p.stroke(ex === "wow" ? [[450 + s * 50, 318], [450 + s * 140, 332]] : [[450 + s * 34, 366], [450 + s * 146, 312]], 24); } mouthC(p, 450, 540, 130, ex);
};
/** progress bar, 1000 x 240 */
export const fxBar = (p: Pen, u: number) => { shape(p, "#fffaf0", 22, (g) => g.roundRect(20, 30, 960, 180, 50)); if (u > 0.02) shape(p, "#5fc46a", 0, (g) => g.roundRect(48, 58, 904 * u, 124, 34)); num(p, Math.round(u * 100) + "%", 500, 124, 120, "#ffffff", 26); };
/** the plan on the wall, 1000 x 1000: the tower from above, wind on its corners; ok = a tick */
export const fxPlan = (p: Pen, u: number, ok: boolean) => {
  shape(p, "#2f6fb0", 24, (g) => g.roundRect(20, 20, 960, 960, 30)); for (let i = 1; i < 8; i++) { p.stroke([[40, 20 + i * 120], [960, 20 + i * 120]], 5, "#4f8cc8"); p.stroke([[20 + i * 120, 40], [20 + i * 120, 960]], 5, "#4f8cc8"); }
  shape(p, null, 20, (g) => g.rect(320, 320, 360, 360), "#ffffff"); for (const [x, y] of [[500, 320], [500, 680], [320, 500], [680, 500]]) shape(p, "#ffffff", 0, (g) => g.rect(x - 34, y - 34, 68, 68));
  for (const [sx, sy] of [[-1, -1], [1, 1]]) { if (u < 0.15) continue; const a = 500 + sx * (430 - 170 * u), b = 500 + sy * (430 - 170 * u), e = 500 + sx * (400 - 170 * u) , f = 500 + sy * (400 - 170 * u); void e; void f; p.stroke([[500 + sx * 440, 500 + sy * 440], [a, b]], 34, "#ffc52e"); p.stroke([[a + sx * 86, b], [a, b], [a, b + sy * 86]], 34, "#ffc52e"); }
  if (ok) { p.stroke([[290, 510], [450, 680], [760, 300]], 130); p.stroke([[290, 510], [450, 680], [760, 300]], 84, "#7fe06a"); }
};
/** the two crossing braces behind the joint, 2000 x 2000, running out of the picture */
export const fxBeams = (p: Pen) => { for (const a of [0.72, -0.72]) { const g = p.g; g.save(); g.translate(1000, 1000); g.rotate(a); shape(p, "#8ea6c8", 20, (q) => q.rect(-1300, -120, 2600, 240)); shape(p, "#b8cbe4", 0, (q) => q.rect(-1300, -108, 2600, 44)); shape(p, "#6a82a8", 0, (q) => q.rect(-1300, 62, 2600, 46)); g.restore(); } };
/** a 1970s handset, 160 x 320 */
export const fxPhone = (p: Pen) => { p.stroke([[80, 40], [104, 160], [80, 280]], 64); p.stroke([[80, 40], [104, 160], [80, 280]], 38, "#e2453c"); for (const y of [44, 276]) shape(p, "#e2453c", 13, (g) => g.ellipse(62, y, 42, 34, 0, 0, TAU)); };
/** the secret file, 300 x 230 */
export const fxFile = (p: Pen) => { shape(p, "#f0c878", 14, (g) => { g.moveTo(14, 40); g.lineTo(110, 40); g.lineTo(134, 64); g.lineTo(286, 64); g.lineTo(286, 216); g.lineTo(14, 216); g.closePath(); }); p.g.save(); p.g.translate(150, 142); p.g.rotate(-0.1); shape(p, null, 9, (g) => g.rect(-112, -34, 224, 68), "#d8322c"); num(p, "SECRET", 0, 3, 58, "#d8322c"); p.g.restore(); };
export const fxMug = (p: Pen) => { p.arc(150, 110, 34, 34, -90, 90, 30); p.arc(150, 110, 34, 34, -90, 90, 10, "#ffffff"); shape(p, "#ffffff", 13, (g) => g.roundRect(34, 50, 116, 126, 16)); shape(p, "#e2453c", 0, (g) => g.rect(41, 96, 102, 26)); };
export const fxGust = (p: Pen) => { for (const [y, l, r] of [[140, 640, 54], [240, 780, 40], [340, 560, 46]]) { const q: [number, number][] = [[20, y]]; for (let i = 0; i <= 16; i++) { const a = Math.PI / 2 - (i / 16) * 4.4; q.push([l + r * Math.cos(a), y - r + r * Math.sin(a)]); } p.stroke(q, 22, "#ffffff"); } };
export const fxMoonWin = (p: Pen) => { shape(p, "#fff1d6", 16, (g) => g.rect(16, 16, 368, 468)); shape(p, "#2f3578", 12, (g) => g.rect(46, 46, 308, 408)); shape(p, "#fff3c0", 0, (g) => g.arc(230, 170, 62, 0, TAU)); shape(p, "#2f3578", 0, (g) => g.arc(262, 154, 54, 0, TAU)); for (const [x, y] of [[100, 110], [130, 300], [290, 330], [90, 220]]) shape(p, "#ffffff", 0, (g) => g.arc(x, y, 7, 0, TAU)); for (const [x, h] of [[52, 90], [118, 130], [190, 70], [252, 120]]) shape(p, "#4a52a0", 0, (g) => g.rect(x, 454 - h, 56, h)); p.stroke([[200, 46], [200, 454]], 18, "#fff1d6"); };
export const fxCoin = (p: Pen) => { shape(p, "#ffc52e", 16, (g) => g.arc(100, 100, 84, 0, TAU)); shape(p, null, 9, (g) => g.arc(100, 100, 62, 0, TAU), "#e59a1c"); num(p, "$", 100, 106, 110, "#a86a14"); };
export const fxTorch = (p: Pen) => { p.stroke([[30, 170], [150, 90], [230, 90]], 44); p.stroke([[30, 170], [150, 90], [226, 90]], 22, "#e2653c"); };

// ---------------- Howrah Bridge ----------------
export type BTone = "day" | "dusk" | "night";
const BT: Record<BTone, [string, string, string]> = { day: ["#c3cfde", "#93a3bb", "#e6edf5"], dusk: ["#c9aecb", "#9a7fa8", "#ecd4e2"], night: ["#949cd2", "#6c74ae", "#bcc2ea"] };
const plateFace = (p: Pen, x: number, y: number, ex: MExpr, look: number, k: number, C: [string, string, string]) => {
  const bob = 5 * Math.sin(k * TAU); shape(p, C[2], 24, (g) => g.roundRect(x - 330, y - 250, 660, 500, 70)); shape(p, C[0], 0, (g) => g.roundRect(x - 306, y + 160, 612, 66, 40)); for (const [a, b] of [[-280, -204], [280, -204], [-280, 196], [280, 196], [0, -212]]) shape(p, C[1], 9, (g) => g.arc(x + a, y + b, 20, 0, TAU));
  for (const s of [-1, 1]) { eyeC(p, x + s * 132, y - 34 + bob * 0.4, 82, ex, s, look, C[2]); const u = ex === "wow" ? 34 : ex === "sly" ? -8 : 4; p.stroke([[x + s * 64, y - 150 - u + (ex === "wow" ? 0 : 10)], [x + s * 200, y - 150 - u + (ex === "wow" ? 28 : 0)]], 28); } mouthC(p, x, y + 116 + bob, 200, ex);
};
/** the bridge with a face, 2400 x 1700, waterline y = 1600, roadway y = 1200 */
export const fxHowrah = (p: Pen, ex: MExpr, o: { look?: number; tone?: BTone; k?: number } = {}) => {
  const C = BT[o.tone ?? "day"], top = (x: number) => { const d = Math.abs(x - 1200); return d > 600 ? 330 + ((d - 600) / 600) * 640 : 330 + 430 * (1 - d / 600) ** 0.8; };
  const S: [number, number][][] = [], xs = Array.from({ length: 17 }, (_, i) => i * 150);
  for (let i = 0; i < 16; i++) { const a = xs[i], b = xs[i + 1]; S.push([[a, top(a)], [b, top(b)]]); S.push([[a, 1100], [b, 1100]]); const up = (i < 4 || (i >= 8 && i < 12)); S.push(up ? [[a, 1100], [b, top(b)]] : [[a, top(a)], [b, 1100]]); } for (const x of xs) S.push([[x, top(x)], [x, 1200]]);
  for (const x of [600, 1800]) { shape(p, "#b98a5a", 20, (g) => g.roundRect(x - 130, 1470, 260, 240, 20)); shape(p, "#d8ab76", 0, (g) => g.rect(x - 118, 1482, 236, 40)); }
  for (const s of S) p.stroke(s, 40); for (const x of [600, 1800]) p.stroke([[x, 320], [x, 1480]], 92); for (const s of S) p.stroke(s, 20, C[1]); for (const x of [600, 1800]) { p.stroke([[x, 324], [x, 1476]], 64, C[0]); shape(p, C[2], 16, (g) => g.roundRect(x - 70, 270, 140, 90, 20)); }
  shape(p, C[0], 20, (g) => g.rect(-40, 1196, 2480, 70)); shape(p, C[2], 0, (g) => g.rect(-40, 1206, 2480, 18)); plateFace(p, 1200, 900, ex, o.look ?? 0, o.k ?? 0, C);
};
/** the bridge's face plate alone, 720 x 560 */
export const fxPlate = (p: Pen, ex: MExpr, look: number, k: number) => plateFace(p, 360, 280, ex, look, k, BT.day);
/** the spit: a brown-red splat with a paan leaf on its head, 700 x 700 */
export const fxSplat = (p: Pen, ex: MExpr, v: number, look = 0) => {
  const N = 11, b = (g: G) => { for (let i = 0; i < N; i++) { const a0 = (i / N) * TAU + v, a1 = ((i + 0.5) / N) * TAU + v, a2 = ((i + 1) / N) * TAU + v, R = 268 + 46 * Math.sin(i * 2.4 + v * 3), r = 200; const P = (a: number, d: number): [number, number] => [350 + d * Math.cos(a), 380 + d * 0.94 * Math.sin(a)]; if (i === 0) g.moveTo(...P(a0, r)); const c1 = P(a0 + 0.1, R * 1.02), m = P(a1, R), c2 = P(a2 - 0.1, R * 1.02), e = P(a2, r); g.bezierCurveTo(...c1, ...P(a1 - 0.17, R), ...m); g.bezierCurveTo(...P(a1 + 0.17, R), ...c2, ...e); } g.closePath(); };
  shape(p, "#a83e22", 0, b); clipTo(p, b, () => { shape(p, "#86301c", 0, (g) => { g.arc(350, 380, 330, 0.1, 2.3); g.quadraticCurveTo(420, 520, 680, 420); g.closePath(); }); shape(p, "#cf6a45", 0, (g) => g.ellipse(230, 250, 54, 30, -0.7, 0, TAU)); }); shape(p, null, 22, b);
  shape(p, "#5fb84a", 16, (g) => { g.moveTo(350, 200); g.bezierCurveTo(190, 190, 200, 60, 350, 20); g.bezierCurveTo(500, 60, 510, 190, 350, 200); g.closePath(); }); p.stroke([[350, 196], [350, 56]], 9, "#3f8a34"); p.stroke([[350, 150], [286, 108]], 7, "#3f8a34"); p.stroke([[350, 150], [414, 108]], 7, "#3f8a34");
  for (const s of [-1, 1]) { eyeC(p, 350 + s * 86, 350, 56, ex, s, look, "#a83e22"); p.stroke(ex === "wow" || ex === "calm" ? [[350 + s * 40, 268], [350 + s * 134, 280]] : [[350 + s * 34, 290], [350 + s * 140, 256]], 22); } mouthC(p, 350, 462, 140, ex);
};
/** the steel cover at a pillar's foot, 800 x 1160, floor at y = 1140; stain 0..1; wrap 0..1 of yellow fibreglass; helm = knight */
export const fxHood = (p: Pen, ex: MExpr, look: number, k: number, stain: number, wrap: number, helm = false) => {
  const S = "#aebdd2", SD = "#8597b2", b = (g: G) => { g.moveTo(90, 1140); g.lineTo(120, 150); g.quadraticCurveTo(124, 90, 190, 90); g.lineTo(610, 90); g.quadraticCurveTo(676, 90, 680, 150); g.lineTo(710, 1140); g.closePath(); }, bob = 4 * Math.sin(k * TAU);
  shape(p, S, 0, b); clipTo(p, b, () => { shape(p, "#cddaea", 0, (g) => g.rect(90, 90, 640, 40)); shape(p, SD, 0, (g) => g.rect(610, 90, 110, 1060)); for (const y of [170, 640, 1080]) for (let i = 0; i < 6; i++) shape(p, SD, 8, (g) => g.arc(170 + i * 88, y, 15, 0, TAU));
    if (stain > 0) { shape(p, "#a83e22", 15, (g) => { const h = 1140 - 420 * stain; g.moveTo(60, 1170); g.lineTo(60, h + 60); for (let i = 0; i < 8; i++) g.quadraticCurveTo(110 + i * 88, h + (i % 2 ? 90 : -30), 154 + i * 88, h + 40 + (i % 3) * 18); g.lineTo(760, 1170); g.closePath(); }); }
    if (wrap > 0) { const h = 1140 - 1060 * wrap; shape(p, "#ffcf4a", 18, (g) => g.rect(40, h, 720, 1200)); for (let i = -4; i < 14; i++) p.stroke([[40 + i * 90, 1160], [40 + i * 90 + 420, h + 10]], 15, "#f0b22e"); shape(p, "#ffe48a", 0, (g) => g.rect(110, h + 12, 580, 22)); } });
  shape(p, null, 24, b);
  if (wrap < 1) { /* bare steel face */ } else shape(p, "#ffe9a8", 14, (g) => g.roundRect(170, 250, 440, 330, 60));
  if (helm) { shape(p, "#e2453c", 16, (g) => { g.moveTo(350, 40); g.bezierCurveTo(330, -120, 560, -130, 690, 0); g.bezierCurveTo(600, -40, 500, -40, 440, 50); g.closePath(); }); shape(p, "#c3cfde", 20, (g) => { g.moveTo(70, 262); g.bezierCurveTo(70, 30, 240, 20, 395, 20); g.bezierCurveTo(550, 20, 724, 30, 724, 262); g.closePath(); }); shape(p, "#a9b7cc", 16, (g) => g.rect(56, 214, 682, 52)); for (let i = 0; i < 7; i++) shape(p, "#eef3f9", 7, (g) => g.arc(110 + i * 96, 240, 11, 0, TAU)); }
  for (const s of [-1, 1]) { eyeC(p, 390 + s * 116, 380 + bob * 0.4, 70, ex, s, look, wrap >= 1 ? "#ffe9a8" : S); if (!helm) { const u = ex === "wow" ? 30 : 4; p.stroke([[390 + s * 56, 276 - u], [390 + s * 176, 276 - u + (ex === "wow" ? 24 : -8)]], 24); } } mouthC(p, 390, 510 + bob, 170, ex);
};
/** a hex nut (0) or a bolt (1) with a sad face, 500 x 620 */
export const fxNutBolt = (p: Pen, bolt: boolean, ex: MExpr) => {
  const C = bolt ? ["#f0b544", "#cc8f2a"] : ["#8fb4e0", "#6a90c0"]; if (bolt) { shape(p, C[1], 20, (g) => g.rect(180, 330, 140, 270)); for (let i = 0; i < 5; i++) p.stroke([[182, 380 + i * 46], [318, 356 + i * 46]], 13); }
  const h = (g: G) => { for (let i = 0; i < 6; i++) g.lineTo(250 + 220 * Math.cos((i / 6) * TAU), 210 + 196 * Math.sin((i / 6) * TAU)); g.closePath(); }; shape(p, C[0], 0, h); clipTo(p, h, () => shape(p, C[1], 0, (g) => g.rect(0, 320, 500, 120))); shape(p, null, 22, h); for (const s of [-1, 1]) { eyeC(p, 250 + s * 74, 190, 48, ex, s, 0, C[0]); p.stroke([[250 + s * 30, 116], [250 + s * 118, 134]], 20); } mouthC(p, 250, 284, 110, ex); if (!bolt) for (const s of [-1, 1]) { p.stroke([[250 + s * 90, 398], [250 + s * 100, 560]], 22); shape(p, INK, 0, (g) => g.ellipse(250 + s * 112, 566, 36, 18, 0, 0, TAU)); }
};
/** a girder, 1600 x 900, with n smiling rivets driven in so far */
export const fxGirder = (p: Pen, n: number, k: number) => {
  shape(p, "#93a3bb", 24, (g) => g.rect(-60, 130, 1720, 640)); shape(p, "#c3cfde", 20, (g) => g.rect(-60, 60, 1720, 120)); shape(p, "#c3cfde", 20, (g) => g.rect(-60, 720, 1720, 120)); shape(p, "#e6edf5", 0, (g) => g.rect(-60, 74, 1720, 28));
  for (let i = 0; i < 8; i++) { const x = 395 + (i % 4) * 270, y = i < 4 ? 318 : 566; if (i >= n) { shape(p, "#5f6f8a", 13, (g) => g.arc(x, y, 40, 0, TAU)); continue; } const b = 4 * Math.sin(k * TAU + i); shape(p, "#e2653c", 20, (g) => g.arc(x, y, 96, 0, TAU)); shape(p, "#f39a6a", 0, (g) => g.ellipse(x - 40, y - 58, 30, 17, -0.6, 0, TAU)); for (const s of [-1, 1]) eyeC(p, x + s * 38, y - 10, 25, i === n - 1 ? "wow" : "grin", s, 0, "#e2653c"); mouthC(p, x, y + 40 + b, 58, i === n - 1 ? "wow" : "grin"); }
};
/** a slice of the steel cover between a caliper's jaws, 1200 x 1000; mm = thickness */
export const fxSlice = (p: Pen, mm: number, ex: MExpr, k: number) => {
  const w = mm * 78, L = 600 - w / 2, R = 600 + w / 2, bob = 4 * Math.sin(k * TAU); shape(p, "#aebdd2", 24, (g) => g.roundRect(L, 90, w, 700, 24)); shape(p, "#cddaea", 0, (g) => g.rect(L + 22, 110, Math.max(10, w * 0.16), 650)); if (mm < 5.6) { shape(p, "#a83e22", 14, (g) => { g.moveTo(R - 4, 170); for (let i = 0; i < 6; i++) g.quadraticCurveTo(R + 66, 210 + i * 96, R - 4, 262 + i * 96); g.closePath(); }); }
  const e = Math.min(62, w * 0.17); for (const s of [-1, 1]) eyeC(p, 600 + s * w * 0.21, 350 + bob * 0.4, e, ex, s, 0, "#aebdd2"); mouthC(p, 600, 480 + bob, w * 0.34, ex);
  shape(p, "#ffc52e", 22, (g) => g.roundRect(120, 850, 960, 110, 26)); for (let i = 0; i < 17; i++) p.stroke([[170 + i * 54, 866], [170 + i * 54, i % 4 ? 896 : 920]], 9); for (const [x, s] of [[L, -1], [R, 1]]) shape(p, "#ffc52e", 22, (g) => { g.moveTo(x, 640); g.lineTo(x, 900); g.lineTo(x + s * 120, 900); g.lineTo(x + s * 100, 740); g.closePath(); });
};
/** a yellow Kolkata cab from the side, 760 x 340, wheels on y = 326 */
export const fxCab = (p: Pen, k: number) => {
  shape(p, "#ffc52e", 17, (g) => { g.moveTo(26, 270); g.quadraticCurveTo(20, 176, 90, 164); g.quadraticCurveTo(160, 150, 214, 146); g.quadraticCurveTo(250, 50, 380, 48); g.quadraticCurveTo(500, 50, 552, 146); g.quadraticCurveTo(700, 150, 730, 200); g.lineTo(734, 270); g.closePath(); }); shape(p, "#bfe4f6", 11, (g) => { g.moveTo(246, 146); g.quadraticCurveTo(276, 78, 368, 74); g.lineTo(368, 146); g.closePath(); }); shape(p, "#bfe4f6", 11, (g) => { g.moveTo(394, 146); g.lineTo(394, 74); g.quadraticCurveTo(480, 80, 514, 146); g.closePath(); }); p.stroke([[40, 218], [722, 218]], 13, "#3f8fdc"); shape(p, "#fff0b0", 10, (g) => g.arc(708, 196, 21, 0, TAU));
  for (const x of [176, 592]) { shape(p, "#3b3f52", 15, (g) => g.arc(x, 268, 57, 0, TAU)); shape(p, "#d3dce6", 9, (g) => g.arc(x, 268, 26, 0, TAU)); p.stroke([[x - 20 * Math.cos(k * TAU), 268 - 20 * Math.sin(k * TAU)], [x + 20 * Math.cos(k * TAU), 268 + 20 * Math.sin(k * TAU)]], 9); }
};
export const fxBus = (p: Pen, k: number) => { shape(p, "#3f8fdc", 18, (g) => g.roundRect(20, 40, 1160, 420, 50)); shape(p, "#fff1d6", 0, (g) => g.rect(30, 270, 1140, 60)); for (let i = 0; i < 6; i++) { const x = 70 + i * 160; shape(p, "#bfe4f6", 11, (g) => g.roundRect(x, 90, 132, 140, 14)); shape(p, ["#c98d5c", "#a8703f", "#e0b080"][i % 3], 9, (g) => g.arc(x + 66, 178, 38, 0, TAU)); shape(p, "#2a201a", 0, (g) => { g.arc(x + 66, 170, 40, Math.PI, 0); g.closePath(); }); shape(p, "#bfe4f6", 0, (g) => g.rect(x + 20, 218, 92, 8)); } shape(p, "#bfe4f6", 11, (g) => g.roundRect(1040, 90, 116, 170, 14)); for (const x of [240, 930]) { shape(p, "#3b3f52", 16, (g) => g.arc(x, 460, 70, 0, TAU)); shape(p, "#d3dce6", 10, (g) => g.arc(x, 460, 30, 0, TAU)); p.stroke([[x - 24 * Math.cos(k * TAU), 460 - 24 * Math.sin(k * TAU)], [x + 24 * Math.cos(k * TAU), 460 + 24 * Math.sin(k * TAU)]], 10); } };
export const fxRay = (p: Pen) => { const g = p.g; for (let i = 0; i < 24; i++) { const s = g.createLinearGradient(0, 1600, 0, 0), k = 1 - i * 0.036; s.addColorStop(0, "rgba(255,250,214,.045)"); s.addColorStop(0.75, "rgba(255,250,214,.02)"); s.addColorStop(1, "rgba(255,250,214,0)"); g.fillStyle = s; g.beginPath(); g.moveTo(200 - 24 * k, 1600); g.lineTo(200 - 180 * k, 0); g.lineTo(200 + 180 * k, 0); g.lineTo(200 + 24 * k, 1600); g.fill(); } };
export const fxNo = (p: Pen) => { for (const [w, c] of [[64, INK], [36, "#f0403a"]] as [number, string][]) { p.stroke([[60, 60], [340, 340]], w, c); p.stroke([[340, 60], [60, 340]], w, c); } };

// ---------------- Hubble ----------------
export type HExpr = MExpr | "squint";
const faceH = (p: Pen, x: number, y: number, ex: HExpr, look: number, k: number, lid: string, z = 1) => {
  const bob = 5 * Math.sin(k * TAU) * z;
  for (const s of [-1, 1]) {
    if (ex === "squint") { shape(p, "#ffffff", 22 * z, (g) => g.ellipse(x + s * 140 * z, y, 88 * z, 34 * z, 0, 0, TAU)); shape(p, INK, 0, (g) => g.arc(x + s * 140 * z + look * 34 * z, y, 27 * z, 0, TAU)); p.stroke([[x + s * 52 * z, y - 66 * z], [x + s * 224 * z, y - 104 * z]], 26 * z); }
    else { eyeC(p, x + s * 140 * z, y + bob * 0.4, 82 * z, ex, s, look, lid); const u = ex === "wow" ? 34 : 4; p.stroke([[x + s * 66 * z, y - (122 + u) * z], [x + s * 206 * z, y - (122 + u - (ex === "wow" ? 28 : -6)) * z]], 26 * z); }
  }
  if (ex === "squint") p.stroke([[x - 70 * z, y + 168 * z], [x - 24 * z, y + 150 * z], [x + 24 * z, y + 172 * z], [x + 70 * z, y + 152 * z]], 20 * z); else mouthC(p, x, y + 150 * z + bob, 190 * z, ex);
};
/** Hubble as a cartoon: silver tube, open lid, two golden solar wings. 1400 x 1500; eyes at y = 640, +-140 from x = 700 */
export const fxHubble = (p: Pen, ex: HExpr, look: number, k: number, hatch = false) => {
  const S = "#cdd8e6", D = "#93a5bf", L = "#eef4fb";
  for (const s of [-1, 1]) { const X = (a: number) => 700 + s * a; p.stroke([[X(280), 760], [X(420), 760]], 44); p.stroke([[X(280), 760], [X(420), 760]], 18, D); shape(p, "#f0b23a", 20, (g) => g.rect(s > 0 ? 1100 : 60, 420, 240, 680)); for (let i = 1; i < 5; i++) p.stroke([[X(410), 420 + i * 136], [X(630), 420 + i * 136]], 11); p.stroke([[X(520), 430], [X(520), 1090]], 11); for (let i = 0; i < 5; i++) for (const c of [0, 1]) p.stroke([[X(434 + c * 112), 446 + i * 136], [X(470 + c * 112), 446 + i * 136]], 10, "#ffe08a"); }
  shape(p, L, 20, (g) => { g.moveTo(430, 236); g.lineTo(392, 60); g.quadraticCurveTo(390, 26, 430, 24); g.lineTo(900, 60); g.quadraticCurveTo(940, 66, 930, 100); g.lineTo(890, 236); g.closePath(); }); shape(p, "#2b2d52", 20, (g) => g.ellipse(700, 246, 260, 58, 0, 0, TAU));
  const b = (g: G) => { g.moveTo(440, 246); g.quadraticCurveTo(700, 350, 960, 246); g.lineTo(960, 1010); g.lineTo(1010, 1060); g.lineTo(1010, 1390); g.quadraticCurveTo(700, 1490, 390, 1390); g.lineTo(390, 1060); g.lineTo(440, 1010); g.closePath(); };
  shape(p, S, 0, b); clipTo(p, b, () => { shape(p, D, 0, (g) => g.rect(900, 200, 130, 1300)); shape(p, L, 0, (g) => g.rect(470, 300, 34, 700)); p.stroke([[380, 1034], [700, 1086], [1020, 1034]], 17); p.stroke([[430, 930], [700, 980], [970, 930]], 9, D); for (let i = 0; i < 4; i++) p.stroke([[470 + i * 150, 1090], [470 + i * 150, 1430]], 9, D); shape(p, "#f0b23a", 0, (g) => g.rect(380, 1330, 640, 30)); });
  shape(p, null, 24, b); if (hatch) { shape(p, "#2b2d52", 18, (g) => g.roundRect(560, 1120, 280, 200, 22)); }
  faceH(p, 700, 640, ex, look, k, S);
};
/** big red spectacles, 1000 x 460; ring centres at x = 500 +- 175, y = 230 */
export const fxSpecs = (p: Pen) => {
  for (const s of [-1, 1]) { p.stroke([[500 + s * 320, 200], [500 + s * 460, 168]], 62); p.stroke([[500 + s * 320, 200], [500 + s * 456, 169]], 34, "#ff3f4f"); }
  p.arc(500, 236, 46, 44, 200, 340, 58); for (const s of [-1, 1]) { shape(p, null, 66, (g) => g.arc(500 + s * 175, 230, 150, 0, TAU)); shape(p, null, 38, (g) => g.arc(500 + s * 175, 230, 150, 0, TAU), "#ff3f4f"); p.arc(500 + s * 175, 230, 152, 152, 200, 250, 12, "#ffb0b4"); } p.arc(500, 236, 46, 44, 200, 340, 30, "#ff3f4f");
};
/** a cartoon astronaut, 800 x 1000; arms = degrees up from hanging [left, right]; v = skin */
export const fxAstro = (p: Pen, ex: MExpr, arms: [number, number], k: number, v: number, look = 0) => {
  const W = "#f7f9fd", D = "#c6d0e2", SK = ["#ffd9b8", "#a8703f"][v % 2], sw = 12 * Math.sin(k * TAU), ST = ["#3f8fdc", "#ff8a3a"][v % 2];
  shape(p, "#b4c0d6", 20, (g) => g.roundRect(250, 470, 300, 300, 40)); for (const s of [-1, 1]) { const K: [number, number][] = [[400 + s * 66, 760], [400 + s * (92 + sw * 0.4), 860], [400 + s * (84 - sw), 940]]; p.stroke(K, 112); p.stroke(K, 78, W); shape(p, ST, 17, (g) => g.ellipse(400 + s * (96 - sw), 952, 62, 34, 0, 0, TAU)); }
  shape(p, W, 20, (g) => g.roundRect(280, 480, 240, 310, 90)); shape(p, D, 0, (g) => g.rect(474, 540, 30, 190)); shape(p, ST, 12, (g) => g.roundRect(336, 600, 128, 78, 12)); for (let i = 0; i < 3; i++) shape(p, ["#ff5a4a", "#ffd23a", "#5fd080"][i], 0, (g) => g.arc(366 + i * 34, 638, 11, 0, TAU));
  arms.forEach((a, i) => { const s = i ? 1 : -1, r = (a * Math.PI) / 180, S: [number, number] = [400 + s * 104, 548], H: [number, number] = [S[0] + s * Math.sin(r) * 215, S[1] + Math.cos(r) * 215]; p.stroke([S, H], 100); p.stroke([S, H], 66, W); const m = 0.7; p.ell(S[0] + (H[0] - S[0]) * m, S[1] + (H[1] - S[1]) * m, 36, 36, ST, 0); p.ell(H[0], H[1], 50, 50, ST, 17); });
  shape(p, W, 24, (g) => g.arc(400, 280, 226, 0, TAU)); shape(p, D, 0, (g) => { g.arc(400, 280, 212, -0.5, 1.2); g.quadraticCurveTo(560, 400, 586, 178); g.closePath(); }); const f = (g: G) => g.ellipse(400, 290, 172, 152, 0, 0, TAU); shape(p, SK, 0, f); clipTo(p, f, () => { shape(p, "#3a2a24", 0, (g) => { g.ellipse(400, 128, 190, 66, 0, 0, TAU); }); });
  for (const s of [-1, 1]) { eyeC(p, 400 + s * 66, 280, 40, ex, s, look, SK); p.stroke([[400 + s * 34, 214], [400 + s * 98, 210]], 13); } mouthC(p, 400, 356, 92, ex); shape(p, null, 20, f); p.arc(400, 290, 150, 128, 205, 245, 16, "#ffffff");
};
/** the round Earth seen from orbit, 1600 x 1600 */
export const fxGlobe = (p: Pen) => {
  shape(p, "rgba(140,210,255,.28)", 0, (g) => g.arc(800, 800, 790, 0, TAU)); const b = (g: G) => g.arc(800, 800, 740, 0, TAU); shape(p, "#3f9fe6", 0, b);
  clipTo(p, b, () => { const L = (q: [number, number][], c: string) => shape(p, c, 11, (g) => { const n = q.length, m = (i: number): [number, number] => [(q[i % n][0] + q[(i + 1) % n][0]) / 2, (q[i % n][1] + q[(i + 1) % n][1]) / 2]; g.moveTo(...m(0)); for (let i = 1; i <= n; i++) g.quadraticCurveTo(q[i % n][0], q[i % n][1], ...m(i)); g.closePath(); });
    L([[250, 250], [470, 170], [640, 260], [600, 400], [470, 430], [430, 560], [300, 470], [200, 400]], "#6cc05a"); L([[900, 130], [1180, 160], [1380, 330], [1330, 470], [1140, 420], [1040, 330], [880, 300]], "#6cc05a"); L([[930, 480], [1140, 500], [1210, 660], [1090, 900], [980, 880], [900, 660]], "#e3c06a"); L([[480, 700], [640, 760], [610, 980], [500, 1120], [420, 900]], "#6cc05a");
    for (const [x, y, w] of [[620, 130, 210], [330, 330, 170], [1220, 260, 200], [820, 420, 190], [1180, 560, 150], [560, 610, 180]]) { p.stroke([[x - w / 2, y], [x + w / 2, y]], 46, "#ffffff"); p.stroke([[x - w / 4, y - 34], [x + w / 4, y - 34]], 44, "#ffffff"); } });
  shape(p, null, 20, b);
};
/** what the telescope sees: a round view of a galaxy; blur in px. 900 x 900 */
export const fxView = (p: Pen, blur: number, r: number, face = true) => {
  const g = p.g, b = (q: G) => q.arc(450, 450, 410, 0, TAU); shape(p, "#262a63", 0, b);
  clipTo(p, b, () => { g.save(); if (blur > 0) g.filter = `blur(${blur}px)`; for (let i = 0; i < 16; i++) { const a = i * 2.4, d = 120 + ((i * 97) % 270); shape(p, i % 3 ? "#fff6d8" : "#8fe0ff", 0, (q) => { for (let j = 0; j < 8; j++) { const e = (j / 8) * TAU, R = j % 2 ? 7 : 20; q.lineTo(450 + d * Math.cos(a) + R * Math.cos(e), 450 + d * Math.sin(a) + R * Math.sin(e)); } q.closePath(); }); }
    g.translate(450, 450); g.scale(1, 0.72); g.rotate(r); for (const [w, c] of [[74, "#8a6cf0"], [40, "#ff8ad0"], [15, "#fff0c0"]] as [number, string][]) for (const s of [0, Math.PI]) { const Q: [number, number][] = []; for (let j = 0; j <= 40; j++) { const u = j / 40, a = s + u * 4.6, d = 60 + u * 235; Q.push([d * Math.cos(a), d * Math.sin(a)]); } p.stroke(Q, w, c); } g.restore(); g.save(); if (blur > 0) g.filter = `blur(${blur}px)`; shape(p, "#ffe07a", blur > 0 ? 0 : 16, (q) => q.arc(450, 450, 96, 0, TAU)); if (face) { for (const s of [-1, 1]) eyeC(p, 450 + s * 34, 436, 21, blur > 0 ? "calm" : "grin", s, 0, "#ffe07a"); mouthC(p, 450, 482, 46, blur > 0 ? "calm" : "grin"); } g.restore(); });
  shape(p, null, 44, b); shape(p, null, 20, b, "#dfe8f4");
};
/** the great mirror on its ring, 1200 x 1200; bad 0..1 = the too flat edge glows red */
export const fxMirrorG = (p: Pen, ex: MExpr, bad: number, k: number) => {
  for (const s of [-1, 1]) { p.stroke([[600 + s * 300, 1000], [600 + s * 400, 1180]], 66); p.stroke([[600 + s * 300, 1000], [600 + s * 398, 1176]], 34, "#8494b0"); } shape(p, "#8494b0", 24, (g) => g.arc(600, 560, 520, 0, TAU)); const b = (g: G) => g.arc(600, 560, 452, 0, TAU); shape(p, "#c4e8f8", 0, b); clipTo(p, b, () => { p.stroke([[180, 700], [700, 100]], 70, "#e6f8ff"); p.stroke([[330, 800], [860, 190]], 26, "#e6f8ff"); if (bad > 0) shape(p, null, 130, b, `rgba(255,74,74,${(0.85 * bad).toFixed(2)})`); }); shape(p, null, 18, b); faceH(p, 600, 510, ex, 0, k, "#c4e8f8", 1.05);
};
/** one hair, far too close: 500 x 1500 */
export const fxHairG = (p: Pen, ex: MExpr, k: number) => { const b = (g: G) => { g.moveTo(40, -40); g.quadraticCurveTo(70, 700, 40, 1540); g.lineTo(460, 1540); g.quadraticCurveTo(430, 700, 460, -40); g.closePath(); }; shape(p, "#8a5a36", 0, b); clipTo(p, b, () => { shape(p, "#6c4226", 0, (g) => g.rect(380, -40, 100, 1600)); shape(p, "#a87448", 0, (g) => g.rect(92, -40, 34, 1600)); for (let i = 0; i < 9; i++) p.stroke([[30, 130 + i * 170], [160, 170 + i * 170], [330, 120 + i * 170], [470, 176 + i * 170]], 11, "#5c371f"); }); shape(p, null, 24, b); faceH(p, 250, 640, ex, 0.7, k, "#8a5a36", 0.86); };
/** the test tool: a frame with two lenses; off 0..1 = the lower lens sits too low. 900 x 1300 */
export const fxTool = (p: Pen, ex: MExpr, off: number, k: number) => {
  const lens = (y: number, c: string) => { shape(p, c, 20, (g) => g.ellipse(450, y, 250, 58, 0, 0, TAU)); p.stroke([[300, y - 16], [430, y - 28]], 14, "#ffffff"); }; for (const s of [-1, 1]) { p.stroke([[450 + s * 320, 110], [450 + s * 320, 1240]], 78); p.stroke([[450 + s * 320, 114], [450 + s * 320, 1236]], 48, "#ffb62e"); } for (const y of [100, 1240]) { shape(p, "#ffb62e", 22, (g) => g.roundRect(70, y - 46, 760, 92, 24)); }
  shape(p, "#ffcf5a", 22, (g) => g.roundRect(150, 170, 600, 520, 60)); faceH(p, 450, 380, ex, 0, k, "#ffcf5a", 1.0); const y1 = 950 + off * 90; p.stroke([[170, y1], [730, y1]], 30); lens(780, "#9fdcf6"); lens(y1, "#9fdcf6");
  if (off > 0.05) { for (const [w, c] of [[34, INK], [16, "#ff4a4a"]] as [number, string][]) { p.stroke([[80, 950], [250, 950]], w, c); p.stroke([[80, y1 + 2], [250, y1 + 2]], w, c); } }
};
/** a small corrective mirror with a face, 400 x 460 */
export const fxMini = (p: Pen, ex: MExpr, k: number) => { p.stroke([[200, 330], [200, 430]], 44); p.stroke([[200, 330], [200, 426]], 20, "#8494b0"); shape(p, "#8494b0", 17, (g) => g.roundRect(110, 414, 180, 38, 14)); shape(p, "#ffcf5a", 19, (g) => g.arc(200, 186, 168, 0, TAU)); shape(p, "#c4e8f8", 14, (g) => g.arc(200, 186, 132, 0, TAU)); p.stroke([[110, 210], [212, 92]], 20, "#e6f8ff"); faceH(p, 200, 170, ex, 0, k, "#c4e8f8", 0.36); };
/** the error and its opposite meet and cancel; u 0..1. 1400 x 620 */
export const fxCancel = (p: Pen, u: number) => { shape(p, "#24356e", 24, (g) => g.roundRect(20, 20, 1360, 580, 50)); for (let i = 1; i < 9; i++) p.stroke([[i * 155, 40], [i * 155, 580]], 5, "#34488c"); for (let i = 1; i < 4; i++) p.stroke([[40, i * 155], [1360, i * 155]], 5, "#34488c"); const C = (s: number): [number, number][] => Array.from({ length: 61 }, (_, i) => { const x = i / 60, e = Math.sin(x * Math.PI) * 170 * (1 - u); return [110 + x * 1180, 310 + s * (e + 40 * (1 - u))]; }); if (u < 1) { p.stroke(C(-1), 36, "#ff5a5a"); p.stroke(C(1), 36, "#4ac8ff"); } else { p.stroke(C(1), 60, INK); p.stroke(C(1), 38, "#6fe08a"); } };
/** a television with a laughing host, 1200 x 1050 */
export const fxTV = (p: Pen, k: number, ha: boolean) => {
  p.stroke([[600, 150], [420, 20]], 22); p.stroke([[600, 150], [790, 10]], 22); shape(p, "#a8683c", 26, (g) => g.roundRect(40, 140, 1120, 800, 70)); for (const s of [-1, 1]) p.stroke([[600 + s * 400, 940], [600 + s * 440, 1036]], 40); const b = (g: G) => g.roundRect(110, 210, 800, 660, 90); shape(p, "#4b3a9a", 0, b);
  clipTo(p, b, () => { for (let i = 0; i < 9; i++) shape(p, "#ffd97a", 0, (g) => g.arc(150 + ((i * 97) % 740), 250 + ((i * 53) % 190), 11, 0, TAU)); const y = ha ? 16 * Math.abs(Math.sin(k * TAU)) : 0; shape(p, "#2f3f6a", 20, (g) => g.roundRect(210, 580 - y, 300, 340, 90)); shape(p, "#ffffff", 0, (g) => { g.moveTo(310, 584 - y); g.lineTo(410, 584 - y); g.lineTo(360, 690 - y); g.closePath(); }); shape(p, "#ff4a5e", 9, (g) => { g.moveTo(344, 600 - y); g.lineTo(376, 600 - y); g.lineTo(384, 700 - y); g.lineTo(360, 730 - y); g.lineTo(336, 700 - y); g.closePath(); }); shape(p, "#ffd9b8", 20, (g) => g.ellipse(360, 440 - y, 150, 142, 0, 0, TAU)); shape(p, "#5a3a22", 17, (g) => { g.moveTo(212, 420 - y); g.quadraticCurveTo(220, 270 - y, 380, 276 - y); g.quadraticCurveTo(510, 290 - y, 508, 420 - y); g.quadraticCurveTo(440, 340 - y, 212, 420 - y); g.closePath(); }); for (const s of [-1, 1]) eyeC(p, 360 + s * 56, 440 - y, 30, ha ? "grin" : "calm", s, 0.6, "#ffd9b8"); mouthC(p, 360, 500 - y, 110, ha ? "grin" : "calm");
    shape(p, "#fff1d0", 18, (g) => g.roundRect(570, 290, 290, 290, 24)); p.g.save(); p.g.translate(585, 300); p.g.scale(0.186, 0.186); p.g.filter = "blur(2px)"; fxHubble(p, "squint", 0, 0); p.g.restore(); shape(p, "#c98f56", 20, (g) => g.rect(60, 780, 900, 140)); });
  shape(p, null, 26, b); for (const y of [320, 460]) { shape(p, "#e6d2a8", 16, (g) => g.arc(1035, y, 48, 0, TAU)); p.stroke([[1035, y], [1062, y - 24]], 13); } for (let i = 0; i < 5; i++) p.stroke([[985, 600 + i * 46], [1085, 600 + i * 46]], 14);
};
/** a cartoon space shuttle on its tank, 1000 x 1500, nozzles at y = 1330; Hubble looks out of the window */
export const fxShuttle = (p: Pen, ex: MExpr, k: number, fire: boolean) => {
  if (fire) for (const [x, w] of [[230, 70], [770, 70], [500, 96]]) { const h = 150 + 26 * Math.sin(k * TAU * 2 + x); for (const [m, c] of [[1, "#ff8a2a"], [0.55, "#ffe07a"]] as [number, string][]) shape(p, c, m === 1 ? 16 : 0, (g) => { g.moveTo(x - w * m, 1290); g.quadraticCurveTo(x - w * m, 1290 + h * m, x, 1310 + h * 1.0 * m); g.quadraticCurveTo(x + w * m, 1290 + h * m, x + w * m, 1290); g.closePath(); }); }
  shape(p, "#e8873a", 24, (g) => { g.moveTo(320, 1230); g.lineTo(320, 330); g.quadraticCurveTo(330, 120, 500, 40); g.quadraticCurveTo(670, 120, 680, 330); g.lineTo(680, 1230); g.closePath(); }); for (const s of [-1, 1]) { const x = 500 + s * 270; shape(p, "#f7f9fd", 22, (g) => { g.moveTo(x - 72, 1290); g.lineTo(x - 72, 420); g.quadraticCurveTo(x - 60, 300, x, 240); g.quadraticCurveTo(x + 60, 300, x + 72, 420); g.lineTo(x + 72, 1290); g.closePath(); }); shape(p, "#c6d0e2", 0, (g) => g.rect(x + 34, 430, 28, 846)); for (const y of [520, 1150]) p.stroke([[x - 72, y], [x + 72, y]], 16); }
  shape(p, "#f7f9fd", 24, (g) => { g.moveTo(130, 1250); g.lineTo(350, 900); g.lineTo(350, 420); g.quadraticCurveTo(370, 240, 500, 200); g.quadraticCurveTo(630, 240, 650, 420); g.lineTo(650, 900); g.lineTo(870, 1250); g.closePath(); }); shape(p, "#3b3f52", 0, (g) => { g.moveTo(150, 1236); g.lineTo(230, 1110); g.lineTo(770, 1110); g.lineTo(850, 1236); g.closePath(); }); shape(p, "#3b3f52", 14, (g) => { g.moveTo(410, 340); g.quadraticCurveTo(500, 300, 590, 340); g.lineTo(570, 396); g.quadraticCurveTo(500, 372, 430, 396); g.closePath(); }); shape(p, "#cdd8e6", 22, (g) => g.roundRect(362, 470, 276, 400, 60)); faceH(p, 500, 620, ex, 0, k, "#cdd8e6", 0.52); for (const x of [430, 570]) shape(p, "#8494b0", 16, (g) => { g.moveTo(x - 34, 1240); g.lineTo(x + 34, 1240); g.lineTo(x + 54, 1310); g.lineTo(x - 54, 1310); g.closePath(); });
};
export const fxPuffC = (p: Pen) => { shape(p, "#ffffff", 16, (g) => g.arc(100, 100, 88, 0, TAU)); p.arc(100, 100, 62, 62, 20, 80, 13, "#d5dcea"); };

// ---------------- Clever Hans ----------------
export type HoExpr = "calm" | "grin" | "wow" | "worry" | "flat";
const cups = (p: Pen, cy: number) => { p.stroke([[262, cy - 96], [450, cy - 128], [638, cy - 96]], 50); p.stroke([[262, cy - 96], [450, cy - 128], [638, cy - 96]], 24, "#e2453c"); for (const s of [-1, 1]) { shape(p, "#5f68ae", 24, (g) => { g.moveTo(450 + s * 92, cy - 110); g.quadraticCurveTo(450 + s * 236, cy - 150, 450 + s * 250, cy); g.quadraticCurveTo(450 + s * 236, cy + 132, 450 + s * 120, cy + 104); g.quadraticCurveTo(450 + s * 150, cy, 450 + s * 92, cy - 110); g.closePath(); }); p.stroke([[450 + s * 176, cy - 74], [450 + s * 206, cy], [450 + s * 178, cy + 66]], 14, "#8f95c4"); p.ell(450 + s * 226, cy - 90, 15, 15, "#ffc23a", 10); } };
/** big blinkers on their own, 900 x 420 */
export const fxCups = (p: Pen) => cups(p, 200);
/** Hans, a horse seen from the front, 900 x 1400, hooves at y = 1360. tap = right foreleg up 0..1; nod in design units */
export const fxHans = (p: Pen, ex: HoExpr, o: { tap?: number; look?: number; cups?: boolean; nod?: number; blink?: boolean } = {}) => {
  const B = "#a8683c", D = "#8a5230", L = "#c4865a", M = "#4a3040", tp = o.tap ?? 0, lk = o.look ?? 0, n = o.nod ?? 0;
  const leg = (q: [number, number][], c: string, hoof = true) => { const e = q[q.length - 1], a = q[q.length - 2], l = Math.hypot(e[0] - a[0], e[1] - a[1]), ux = (e[0] - a[0]) / l, uy = (e[1] - a[1]) / l, W = 92, sk: [number, number] = [e[0] - ux * 86, e[1] - uy * 86]; p.stroke(q, W + 44); p.stroke(q, W, c); p.stroke([sk, e], W, "#fff3dc"); if (hoof) { p.g.save(); p.g.translate(e[0], e[1]); p.g.rotate(Math.atan2(uy, ux) - Math.PI / 2); shape(p, "#4a3a48", 22, (g) => { g.moveTo(-50, -14); g.lineTo(50, -14); g.lineTo(66, 58); g.lineTo(-66, 58); g.closePath(); }); p.stroke([[-34, 4], [-42, 40]], 10, "#7a687a"); p.g.restore(); } };
  for (const s of [-1, 1]) leg([[450 + s * 170, 900], [450 + s * 182, 1100], [450 + s * 176, 1270]], D);
  const b = (g: G) => { g.moveTo(450, 560); g.bezierCurveTo(690, 560, 722, 780, 700, 930); g.bezierCurveTo(676, 1060, 580, 1096, 450, 1096); g.bezierCurveTo(320, 1096, 224, 1060, 200, 930); g.bezierCurveTo(178, 780, 210, 560, 450, 560); g.closePath(); };
  shape(p, B, 0, b); clipTo(p, b, () => { shape(p, D, 0, (g) => { g.moveTo(760, 600); g.quadraticCurveTo(700, 1040, 380, 1110); g.lineTo(780, 1130); g.closePath(); }); shape(p, L, 0, (g) => g.ellipse(440, 850, 120, 96, 0, 0, TAU)); }); shape(p, null, 26, b);
  leg([[368, 1000], [364, 1140], [366, 1298]], B); leg(tp > 0.02 ? [[534, 1000], [548 + 16 * tp, 1140 - 70 * tp], [540 - 6 * tp, 1298 - 250 * tp]] : [[532, 1000], [536, 1140], [534, 1298]], B);
  p.g.save(); p.g.translate(0, n);
  for (const s of [-1, 1]) shape(p, M, 24, (g) => { g.moveTo(450 + s * 90, 170); g.bezierCurveTo(450 + s * 260, 240, 450 + s * 262, 470, 450 + s * 236, 700); g.lineTo(450 + s * 196, 640); g.lineTo(450 + s * 168, 730); g.lineTo(450 + s * 100, 620); g.closePath(); });
  for (const s of [-1, 1]) { const e = (k: number, X = 0) => (g: G) => { g.moveTo(450 + s * (92 + X), 190); g.quadraticCurveTo(450 + s * (96 - 10 * k), 70, 450 + s * (176 - 6 * X * 0.1), 26 + X); g.quadraticCurveTo(450 + s * (242 - X), 120, 450 + s * (190 - X), 220); g.closePath(); }; shape(p, B, 24, e(1)); shape(p, "#e8a08a", 0, e(1, 26)); }
  const h = (g: G) => { g.moveTo(450, 140); g.bezierCurveTo(610, 140, 660, 230, 646, 350); g.bezierCurveTo(636, 450, 590, 500, 588, 570); g.bezierCurveTo(640, 640, 630, 790, 450, 794); g.bezierCurveTo(270, 790, 260, 640, 312, 570); g.bezierCurveTo(310, 500, 264, 450, 254, 350); g.bezierCurveTo(240, 230, 290, 140, 450, 140); g.closePath(); };
  shape(p, B, 0, h); clipTo(p, h, () => { shape(p, D, 0, (g) => { g.moveTo(680, 200); g.quadraticCurveTo(600, 480, 640, 800); g.lineTo(760, 800); g.lineTo(760, 200); g.closePath(); }); shape(p, "#fff3dc", 0, (g) => { g.moveTo(450, 200); g.quadraticCurveTo(506, 330, 484, 560); g.lineTo(416, 560); g.quadraticCurveTo(394, 330, 450, 200); g.closePath(); }); shape(p, "#e9bd98", 0, (g) => { g.moveTo(230, 640); g.quadraticCurveTo(300, 560, 450, 560); g.quadraticCurveTo(600, 560, 670, 640); g.lineTo(670, 820); g.lineTo(230, 820); g.closePath(); }); shape(p, "#d29d78", 0, (g) => { g.moveTo(650, 600); g.quadraticCurveTo(600, 760, 430, 800); g.lineTo(680, 820); g.closePath(); }); }); shape(p, null, 26, h);
  p.stroke([[300, 548], [450, 572], [600, 548]], 48); p.stroke([[300, 548], [450, 572], [600, 548]], 24, "#e2453c");
  for (const s of [-1, 1]) shape(p, INK, 0, (g) => g.ellipse(450 + s * 72, 652, 22, 15, s * 0.5, 0, TAU));
  if (ex === "grin") { const m = (g: G) => { g.moveTo(352, 692); g.quadraticCurveTo(450, 726, 548, 692); g.quadraticCurveTo(530, 772, 450, 774); g.quadraticCurveTo(370, 772, 352, 692); g.closePath(); }; shape(p, "#fffaf0", 0, m); clipTo(p, m, () => { for (const x of [402, 450, 498]) p.stroke([[x, 690], [x, 780]], 11); }); shape(p, null, 20, m); } else if (ex === "wow") shape(p, "#5a1e28", 20, (g) => g.ellipse(450, 728, 36, 30, 0, 0, TAU)); else if (ex === "worry") p.stroke([[388, 736], [418, 722], [450, 738], [482, 722], [512, 736]], 20); else if (ex === "flat") p.stroke([[392, 730], [508, 730]], 20); else p.arc(450, 706, 66, 30, 20, 160, 20);
  const r0 = ex === "wow" ? 88 : 76; for (const s of [-1, 1]) { const x = 450 + s * 110, y = 340; if (o.blink) p.arc(x, y - 10, r0 * 0.9, 50, 20, 160, 26); else if (ex === "grin") p.arc(x, y + 34, r0 * 0.86, r0 * 0.86, 200, 340, 28); else { shape(p, "#ffffff", 22, (g) => g.arc(x, y, r0, 0, TAU)); shape(p, INK, 0, (g) => g.arc(x + lk * 34, y + 6, ex === "wow" ? 28 : 38, 0, TAU)); shape(p, "#ffffff", 0, (g) => g.arc(x + lk * 34 - 14, y - 10, 11, 0, TAU)); if (ex === "flat") { clipTo(p, (g) => g.arc(x, y, r0 + 1, 0, TAU), () => { shape(p, L, 0, (g) => g.rect(x - 110, y - 120, 220, 112)); p.stroke([[x - 110, y - 8], [x + 110, y - 8]], 20); }); shape(p, null, 22, (g) => g.arc(x, y, r0, 0, TAU)); } if (ex === "worry") p.stroke([[x - 58, y - 96 - s * 22], [x + 58, y - 96 + s * 22]], 26); } }
  if (o.cups) cups(p, 340);
  shape(p, M, 24, (g) => { g.moveTo(372, 150); g.quadraticCurveTo(450, 60, 540, 146); g.lineTo(520, 236); g.lineTo(486, 206); g.lineTo(452, 290); g.lineTo(424, 212); g.lineTo(392, 250); g.closePath(); }); p.g.restore();
};
/** a blackboard on an easel, 1000 x 1700, feet at y = 1660 */
export const fxEasel = (p: Pen, txt: string) => { for (const [a, b] of [[[250, 700], [150, 1650]], [[750, 700], [850, 1650]], [[500, 700], [500, 1560]]] as [number, number][][]) { p.stroke([a as [number, number], b as [number, number]], 62); p.stroke([a as [number, number], b as [number, number]], 30, "#c98a4a"); } p.stroke([[150, 860], [850, 860]], 74); p.stroke([[150, 860], [850, 860]], 42, "#c98a4a"); shape(p, "#c98a4a", 26, (g) => g.roundRect(30, 40, 940, 780, 40)); shape(p, "#2f6a58", 20, (g) => g.roundRect(96, 106, 808, 648, 20)); const g = p.g; g.fillStyle = "#fffdf4"; g.font = `${txt.length > 6 ? 230 : 280}px Impact`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 500, 436); };
/** a bar drawn to scale: v out of 100, 520 x 1500 */
export const fxHanBar = (p: Pen, v: number) => { const y0 = 1420, H = 1180, y = y0 - (H * v) / 100, c = v > 50 ? "#3fbf6a" : "#ff5a4a"; shape(p, "#fff6e0", 26, (g) => g.roundRect(80, y0 - H - 40, 360, H + 80, 50)); for (let k = 1; k < 10; k++) p.stroke([[120, y0 - (H * k) / 10], [k === 5 ? 230 : 180, y0 - (H * k) / 10]], 10, "#c9b48f"); clipTo(p, (g) => g.roundRect(80, y0 - H - 40, 360, H + 80, 50), () => { shape(p, c, 0, (g) => g.rect(60, y, 400, 1500 - y)); shape(p, "rgba(255,255,255,.3)", 0, (g) => g.rect(120, y + 24, 44, Math.max(0, y0 - y - 24))); p.stroke([[60, y], [460, y]], 22); }); shape(p, null, 26, (g) => g.roundRect(80, y0 - H - 40, 360, H + 80, 50)); };
/** a thought bubble with a short text, 700 x 640; the small bubbles go down to the left (dir = -1) or right */
export const fxThink = (p: Pen, txt: string, dir: number) => { const g = p.g, cs: [number, number, number][] = [[350, 230, 180], [190, 250, 120], [510, 250, 120], [270, 150, 110], [430, 150, 110], [270, 330, 110], [430, 330, 110]]; for (const [col, e] of [[INK, 14], ["#ffffff", -10]] as [string, number][]) { g.fillStyle = col; for (const [x, y, r] of cs) { g.beginPath(); g.arc(x, y, r + e, 0, TAU); g.fill(); } } p.ell(350 + dir * 130, 510, 40, 34, "#ffffff", 22); p.ell(350 + dir * 190, 590, 24, 20, "#ffffff", 20); num(p, txt, 350, 246, txt.length > 2 ? 170 : 250, "#ffe23a", txt.length > 2 ? 26 : 34); };
/** little motion arcs beside a head, 600 x 500 */
export const fxNod = (p: Pen) => { for (const k of [0, 1]) { const a = 142; p.arc(300, 250, 214 + k * 44, 178 + k * 40, a, a + 76, 34); p.arc(300, 250, 214 + k * 44, 178 + k * 40, a, a + 76, 15, "#ffe23a"); } };
/** Hans in a gold frame, 900 x 1050 */
export const fxFrameH = (p: Pen, k: number) => { shape(p, "#ffc23a", 28, (g) => g.roundRect(30, 30, 840, 990, 40)); shape(p, "#e09a1e", 0, (g) => g.roundRect(66, 66, 768, 918, 24)); shape(p, "#9fd8e8", 22, (g) => g.rect(110, 110, 680, 830)); clipTo(p, (g) => g.rect(110, 110, 680, 830), () => { p.g.save(); p.g.translate(0, 130); fxHans(p, "grin", { nod: 6 * Math.sin(k * TAU) }); p.g.restore(); }); shape(p, null, 22, (g) => g.rect(110, 110, 680, 830)); };
