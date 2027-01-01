// Limbs of the character library: two bones with a real joint, tubes with an even ink line.
import { G, P2, INK, S, L, clip, poly, dk, dot, clamp, pen } from "./draw";

/** the outline of a body */
export const OL = 8;
export const dist = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const lerp = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** where the elbow or knee is: bones a and b between A and B; `to` = the side the joint points to. The bones never get longer than 4 % */
export const joint = (A: P2, B: P2, a: number, b: number, to: P2): P2 => {
  const d0 = dist(A, B) || 1, k = d0 > (a + b) * 0.996 ? d0 / ((a + b) * 0.996) : 1, p = a * k, q = b * k, d = Math.max(d0, Math.abs(p - q) + 1), ux = (B[0] - A[0]) / d0, uy = (B[1] - A[1]) / d0, x = (p * p - q * q + d * d) / (2 * d), h = Math.sqrt(Math.max(0, p * p - x * x));
  const s = -uy * to[0] + ux * to[1] >= 0 ? 1 : -1; return [A[0] + ux * x - uy * h * s, A[1] + uy * x + ux * h * s];
};
/** the line shoulder - elbow - wrist as points; soft = how round the joint is */
export const elbowLine = (A: P2, J: P2, B: P2, soft = 0.2): P2[] => {
  const p1 = lerp(J, A, soft), p2 = lerp(J, B, soft), o: P2[] = [], n = 44;
  for (let i = 0; i < 12; i++) o.push(lerp(A, p1, i / 12)); for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; o.push([s * s * p1[0] + 2 * s * t * J[0] + t * t * p2[0], s * s * p1[1] + 2 * s * t * J[1] + t * t * p2[1]]); } for (let i = 1; i <= 12; i++) o.push(lerp(p2, B, i / 12)); return o;
};
/** the angle of a joint in degrees: 180 = straight */
export const bend = (A: P2, J: P2, B: P2) => { const a = Math.atan2(A[1] - J[1], A[0] - J[0]), b = Math.atan2(B[1] - J[1], B[0] - J[0]); let d = Math.abs(a - b); if (d > Math.PI) d = Math.PI * 2 - d; return (d * 180) / Math.PI; };
export const bones = (A: P2, B: P2, a: number, b: number, to: P2, soft = 0.2): P2[] => elbowLine(A, joint(A, B, a, b, to), B, soft);
export const lengthOf = (pts: P2[]) => { let T = 0; for (let i = 1; i < pts.length; i++) T += dist(pts[i], pts[i - 1]); return T; };
/** part of a line by length (0..1) */
export const sub = (pts: P2[], t0: number, t1: number): P2[] => { const L0 = [0]; for (let i = 1; i < pts.length; i++) L0.push(L0[i - 1] + dist(pts[i], pts[i - 1])); const T = L0[L0.length - 1], q = (t: number): P2 => { const v = clamp(t) * T; let i = 1; while (i < pts.length - 1 && L0[i] < v) i++; return lerp(pts[i - 1], pts[i], (v - L0[i - 1]) / (L0[i] - L0[i - 1] || 1)); }, o = [q(t0)]; for (let i = 0; i < pts.length; i++) if (L0[i] > t0 * T + 2 && L0[i] < t1 * T - 2) o.push(pts[i]); o.push(q(t1)); return o; };
export const grow = (pts: P2[], a: number, b: number): P2[] => { const o = pts.map((p) => [...p] as P2), n = o.length - 1, d0 = dist(o[0], o[1]) || 1, d1 = dist(o[n], o[n - 1]) || 1; o[0] = [o[0][0] - ((o[1][0] - o[0][0]) / d0) * a, o[0][1] - ((o[1][1] - o[0][1]) / d0) * a]; o[n] = [o[n][0] + ((o[n][0] - o[n - 1][0]) / d1) * b, o[n][1] + ((o[n][1] - o[n - 1][1]) / d1) * b]; return o; };
/** cut a and b units off the two ends, measured along the line */
export const trim = (pts: P2[], a: number, b: number): P2[] => { const T = lengthOf(pts); return a <= 0 && b <= 0 ? pts : sub(pts, a / T, 1 - b / T); };
/** only draw inside a wide band along a line, starting with a straight cut; made of blocks, so a tight bend cannot fold it over itself */
export const band = (g: G, pts: P2[], r: number, fn: () => void) => { const p = new Path2D(); for (let i = 1; i < pts.length; i++) { const [a, c] = [pts[i - 1], pts[i]], d = dist(a, c) || 1, x = (c[0] - a[0]) / d, y = (c[1] - a[1]) / d, ex = c[0] + x * 9, ey = c[1] + y * 9; p.moveTo(a[0] - y * r, a[1] + x * r); p.lineTo(ex - y * r, ey + x * r); p.lineTo(ex + y * r, ey - x * r); p.lineTo(a[0] + y * r, a[1] - x * r); p.closePath(); } g.save(); g.clip(p); fn(); g.restore(); };
/** a tube whose half width goes evenly from w0 to w1 along the length */
const edges = (pts: P2[], w0: number, w1: number): [P2[], P2[]] => { const n = pts.length - 1, T = lengthOf(pts) || 1, A: P2[] = [], B: P2[] = []; let run = 0; for (let i = 0; i <= n; i++) { if (i) run += dist(pts[i], pts[i - 1]); const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = dist(a, b) || 1, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l, w = w0 + ((w1 - w0) * run) / T; A.push([pts[i][0] + x * w, pts[i][1] + y * w]); B.push([pts[i][0] - x * w, pts[i][1] - y * w]); } return [A, B]; };
const tubeL = (pts: P2[], w0: number, w1: number) => { const [A, B] = edges(pts, w0, w1); return poly([...A, ...B.reverse()]); };
/** in a very tight bend the inner edge of a wide tube runs backwards and the shape gets a hole there: these pieces close it */
const patchL = (pts: P2[], A: P2[], B: P2[]) => { let d = ""; for (let i = 1; i < pts.length; i++) { const x = pts[i][0] - pts[i - 1][0], y = pts[i][1] - pts[i - 1][1], back = (e: P2[]) => (e[i][0] - e[i - 1][0]) * x + (e[i][1] - e[i - 1][1]) * y < 0; if (back(A) || back(B)) for (const t of [[A[i - 1], A[i], B[i]], [A[i - 1], B[i], B[i - 1]]]) { const area = (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]); d += poly(area < 0 ? [t[0], t[2], t[1]] : t); } } return d; };
type LimbO = { /** only cover the hairline that a cut from a to b leaves on this tube (see band) */ heal?: [P2, P2]; sh?: string; cap0?: boolean; cap1?: boolean; open0?: boolean; ball?: boolean; ol?: number; inside?: (part?: 0 | 1) => void; ramp?: [number, number] };
/** a tube with an even ink line, half widths w0 -> w1; round or straight ends; open0 = no ink at the start; ball = a round start without ink (a shoulder); inside = details, cut off at the edge; ramp = the shade grows between these two distances from the start */
export const limb = (g: G, pts: P2[], w0: number, w1: number, col: string, o: LimbO = {}) => {
  const k = ((o.ol ?? OL) * pen(g)) / 2, sh = o.sh ?? dk(col), n = pts.length - 1, F0 = (p: P2[], A: P2[], B: P2[], c: string) => { const z = patchL(p, A, B); S(g, poly([...A, ...[...B].reverse()]), c, 0); if (z) S(g, z, c, 0); }, T0 = (p: P2[], a: number, b: number, c: string) => F0(p, ...edges(p, a, b), c), cap = (i: number, r: number, c: string, dx = 0, dy = 0) => dot(g, pts[i][0] + dx, pts[i][1] + dy, r, c);
  if (!o.heal) { T0(grow(pts, o.cap0 || o.open0 ? 0 : k, o.cap1 ? 0 : k), w0 + k, w1 + k, INK); if (o.cap0) cap(0, w0 + k, INK); if (o.cap1) cap(n, w1 + k, INK); }
  const inn = trim(pts, o.cap0 || o.open0 ? 0 : k, o.cap1 ? 0 : k); if (!o.heal) { T0(inn, w0 - k, w1 - k, sh); if (o.cap0 || o.ball) cap(0, w0 - k, sh); if (o.cap1) cap(n, w1 - k, sh); }
  const m = Math.min(5, w1 * 0.24), N = inn.length - 1, P1: P2[] = [], P3: P2[] = []; const TN = lengthOf(inn) || 1; let run = 0;
  for (let i = 0; i <= N; i++) { if (i) run += dist(inn[i], inn[i - 1]); const v = o.ramp ? clamp((run - o.ramp[0]) / (o.ramp[1] - o.ramp[0])) : 1, f = m * v * v * (3 - 2 * v), a = inn[Math.max(0, i - 1)], b = inn[Math.min(N, i + 1)], l = dist(a, b) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, w = w0 + ((w1 - w0) * run) / TN - k - f, ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l, al = -f * ux - f * 0.5 * uy, cut = (o.cap1 ? 0 : Math.max(0, al - (TN - run))) + (o.cap0 || o.ball || o.open0 ? 0 : Math.min(0, al + run)), x = inn[i][0] - f - ux * cut, y = inn[i][1] - f * 0.5 - uy * cut; P1.push([x + nx * w, y + ny * w]); P3.push([x - nx * w, y - ny * w]); }
  if (o.heal) { const [a, b] = o.heal, l = (area: string, c: string, wd: number) => clip(g, area, () => { g.strokeStyle = c; g.lineWidth = wd; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }); l(tubeL(inn, w0 - k, w1 - k), sh, 2.2); l(poly([...P1, ...[...P3].reverse()]), col, 4.6); return; }
  F0(inn, P1, P3, col); const m0 = o.ramp ? 0 : m; if (o.cap0 || o.ball) cap(0, w0 - k - m0, col, -m0, -m0 * 0.5); if (o.cap1) cap(n, w1 - k - m, col, -m, -m * 0.5);
  if (o.inside) clip(g, tubeL(inn, w0 - k, w1 - k), () => o.inside!());
};
/** the fold in the cloth on the inside of a bent elbow or knee */
export const fold = (g: G, A: P2, J: P2, B: P2, w: number, col = INK, size = 1) => {
  const a = Math.atan2(A[1] - J[1], A[0] - J[0]), b = Math.atan2(B[1] - J[1], B[0] - J[0]); let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; if (Math.abs(d) > 2.5) return;
  const m = a + d / 2, r = Math.min(w / Math.max(0.5, Math.sin(Math.abs(d) / 2)), w * 1.7), x = Math.cos(m), y = Math.sin(m), p: P2 = [J[0] + x * r, J[1] + y * r], q: P2 = [J[0] + x * (r - w * 0.95 * size), J[1] + y * (r - w * 0.95 * size)], k = Math.sign(d) * w * 0.16;
  L(g, `M${p[0]},${p[1]} Q${(p[0] + q[0]) / 2 - y * k},${(p[1] + q[1]) / 2 + x * k} ${q[0]},${q[1]}`, 5, col);
};
/** a limb with a joint in the middle: when it is bent hard (J = the joint), the lower half lies on the upper half with its own line; low = only the lower half */
export const limb2 = (g: G, pts: P2[], w0: number, w1: number, col: string, o: LimbO = {}, J?: P2, low = false) => {
  if (J) { const T = lengthOf(pts); let run = 0, best = 0, bd = 1e9; for (let i = 1; i < pts.length; i++) { run += dist(pts[i], pts[i - 1]); const d = dist(pts[i], J); if (d < bd) { bd = d; best = run; } } const t = best / T; if (t > 0.06 && t < 0.94) { const wm = w0 + (w1 - w0) * t, A = sub(pts, 0, t), B = sub(pts, t, 1), s = (p: P2[]) => [p[0], ...[0.25, 0.5, 0.75].map((v) => lerp(p[0], p[p.length - 1], v)), p[p.length - 1]]; A[A.length - 1] = J; B[0] = J; const ins = o.inside; if (!low) limb(g, s(A), w0, wm, col, { ...o, cap1: true, inside: ins && (() => ins(0)) }); limb(g, s(B), wm, w1, col, { ...o, cap0: true, open0: false, ball: false, ramp: undefined, inside: ins && (() => ins(1)) }); return; } }
  limb(g, pts, w0, w1, col, o);
};
