// Drawing base of the character library: SVG path strings on a 2D canvas, one ink colour, one light (upper left), flat cel shadow.
export type G = CanvasRenderingContext2D;
export type P2 = [number, number];
export const INK = "#241726", TAU = Math.PI * 2;
export const rad = (d: number) => (d * Math.PI) / 180;
export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------------- colour ----------------
const rgb = (c: string) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const hex = (v: number[]) => "#" + v.map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join("");
export const mix = (a: string, b: string, t: number) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
export const mul = (c: string, m: number[]) => hex(rgb(c).map((v, i) => v * m[i]));
export const luma = (c: string) => { const [r, g, b] = rgb(c); return (0.3 * r + 0.59 * g + 0.11 * b) / 255; };
/** the shadow side of a cloth, hair or metal colour */
export const dk = (c: string, k = 1) => (luma(c) > 0.8 ? mix(c, "#4a4a90", 0.19 * k) : mix(c, mul(c, [0.72, 0.68, 0.8]), k));
/** the lit streak of a colour */
export const lt = (c: string, k = 1) => mix(c, "#ffffff", 0.3 * k);
/** the shadow side of skin: warm, never grey */
export const skinDk = (c: string, k = 1) => mul(c, [0.95 ** k, 0.855 ** k, 0.79 ** k]);

// ---------------- shapes ----------------
const cache = new Map<string, Path2D>();
export const P = (d: string) => { let v = cache.get(d); if (!v) { v = new Path2D(d); if (cache.size > 6000) cache.clear(); cache.set(d, v); } return v; };
/** ONE line thickness in the whole picture: unit = pixels per unit for a normal line (0 = off). A part that is drawn larger or smaller gets a thinner or thicker pen, so the finished line is the same */
/** fat = how many times thicker than in the library the lines are (a film on a phone: 1.25); the skin patches that join a thumb to its hand grow with it */
export const PEN = { unit: 0, fat: 1 };
export const pen = (g: G) => { if (!PEN.unit) return 1; const m = g.getTransform(), k = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)); return k ? clamp(PEN.unit / k, 0.34, 1.9) : 1; };
let under = "";
/** the corrected width of a line: thin lines follow the pen; a wide ink line is the rim of a coloured line that comes on top, so only the rim follows; a colour on top of its rim keeps its width */
const wide = (g: G, d: string, w: number, col: string) => { const q = pen(g); if (col === INK) { under = d; return q === 1 ? w : w > 9.2 ? w - 2 * Math.min(6.5, w * 0.27) * (1 - q) : w * q; } return w <= 9 && under !== d ? w * q : w; };
/** filled shape with an ink line */
export const S = (g: G, d: string, fill: string | null, ol = 8, ink = INK) => { const p = P(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (ol) { g.strokeStyle = ink; g.lineWidth = fill ? ol * pen(g) : wide(g, d, ol, ink); g.lineJoin = g.lineCap = "round"; g.stroke(p); } };
/** line only */
export const L = (g: G, d: string, w = 7, col = INK) => { g.strokeStyle = col; g.lineWidth = wide(g, d, w, col); g.lineJoin = g.lineCap = "round"; g.stroke(P(d)); };
/** a shift that always goes to the lower right of the PICTURE, also inside turned or mirrored drawings (one light for everything) */
export const light = (g: G, dx: number, dy: number): P2 => { const m = g.getTransform(), det = m.a * m.d - m.b * m.c; if (!det) return [dx, dy]; const k = Math.sqrt(Math.abs(det)) / det; return [(m.d * dx - m.c * dy) * k, (m.a * dy - m.b * dx) * k]; };
/** the main brush: base colour, a flat shadow crescent on the lower right (the shape itself, moved), then the ink line. `inside` draws details clipped to the shape */
export const cel = (g: G, d: string, base: string, o: { sh?: string; dx?: number; dy?: number; ol?: number; inside?: () => void } = {}) => {
  const p = P(d), [dx, dy] = light(g, o.dx ?? 13, o.dy ?? 7); g.save(); g.clip(p); g.fillStyle = o.sh ?? dk(base); g.fill(p); g.translate(-dx, -dy); g.fillStyle = base; g.fill(p); g.translate(dx, dy); o.inside?.(); g.restore();
  if (o.ol !== 0) { g.strokeStyle = INK; g.lineWidth = (o.ol ?? 8) * pen(g); g.lineJoin = g.lineCap = "round"; g.stroke(p); }
};
export const clip = (g: G, d: string, fn: () => void) => { g.save(); g.clip(P(d)); fn(); g.restore(); };
export const at = (g: G, x: number, y: number, rot: number, s: number | P2, fn: () => void) => { g.save(); g.translate(x, y); if (rot) g.rotate(rad(rot)); if (typeof s === "number") { if (s !== 1) g.scale(s, s); } else g.scale(s[0], s[1]); fn(); g.restore(); };
/** draw something on both sides (mirrored); fn gets -1 for the left copy, 1 for the right */
export const both = (g: G, fn: (s: number) => void) => { for (const s of [-1, 1]) { g.save(); g.scale(s, 1); fn(s); g.restore(); } };
export const ell = (x: number, y: number, rx: number, ry = rx) => `M${x - rx},${y} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0Z`;
export const rr = (x: number, y: number, w: number, h: number, r: number) => { const q = Math.min(r, w / 2, h / 2); return `M${x + q},${y} h${w - 2 * q} a${q},${q} 0 0 1 ${q},${q} v${h - 2 * q} a${q},${q} 0 0 1 ${-q},${q} h${-(w - 2 * q)} a${q},${q} 0 0 1 ${-q},${-q} v${-(h - 2 * q)} a${q},${q} 0 0 1 ${q},${-q}Z`; };
export const poly = (pts: P2[], close = true) => "M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L") + (close ? "Z" : "");
export const dot = (g: G, x: number, y: number, r: number, col = INK) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
/** a union of circles with one ink line around all of them (curly hair, clouds, fur) */
export const lobes = (g: G, list: [number, number, number][], col: string, ol0 = 8, sh = dk(col), sx = 9, sy = 6) => {
  const ol = ol0 * pen(g), [dx, dy] = light(g, sx, sy); g.fillStyle = INK; for (const [x, y, r] of list) { g.beginPath(); g.arc(x, y, r + ol / 2, 0, TAU); g.fill(); }
  const all = (k: number) => { g.beginPath(); for (const [x, y, r] of list) { g.moveTo(x + r - ol / 2, y); g.arc(x, y, r - ol / 2 + k, 0, TAU); } };
  g.save(); all(0); g.clip(); g.fillStyle = sh; all(0.5); g.fill(); g.translate(-dx, -dy); g.fillStyle = col; all(0.5); g.fill(); g.restore();
};
/** quadratic curve a -> b that passes near m, as points */
export const bend = (a: P2, m: P2, b: P2, n = 20): P2[] => { const c: P2 = [2 * m[0] - (a[0] + b[0]) / 2, 2 * m[1] - (a[1] + b[1]) / 2], o: P2[] = []; for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; o.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]); } return o; };
/** a limb: the outline of a line with half width w0 at its start and w1 at its end */
export const tube = (pts: P2[], w0: number, w1: number, from = 0, to = 1): string => {
  const n = pts.length - 1, A: P2[] = [], B: P2[] = [], i0 = Math.round(from * n), i1 = Math.round(to * n);
  for (let i = i0; i <= i1; i++) { const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, w = w0 + ((w1 - w0) * i) / n; A.push([p[0] + nx * w, p[1] + ny * w]); B.push([p[0] - nx * w, p[1] - ny * w]); }
  return poly([...A, ...B.reverse()]);
};
export const text = (g: G, s: string, x: number, y: number, size: number, col: string, ol = 0, font = "Impact") => { g.textAlign = "center"; g.textBaseline = "middle"; g.font = `${font === "Impact" ? 400 : 900} ${size}px ${font}`; g.lineJoin = "round"; if (ol) { g.lineWidth = ol * pen(g); g.strokeStyle = INK; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); };
export const star = (x: number, y: number, r: number, r2 = r * 0.45, n = 5, rot = -90) => poly(Array.from({ length: n * 2 }, (_, i) => { const a = rad(rot + (i * 180) / n), q = i % 2 ? r2 : r; return [x + q * Math.cos(a), y + q * Math.sin(a)] as P2; }));
/** for checking only: the middle and the size of every hand that was painted, in pixels of the picture (see "hands" in page.ts) */
export const SPY: { hands: [number, number, number][] | null; what: number } = { hands: null, what: 1 };
/** what = 1 a hand, 2 a face */
export const spy = (g: G, x: number, y: number, r: number, what = 1) => { if (!SPY.hands || SPY.what !== what) return; const m = g.getTransform(); SPY.hands.push([m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f, r * Math.sqrt(Math.abs(m.a * m.d - m.b * m.c))]); };
