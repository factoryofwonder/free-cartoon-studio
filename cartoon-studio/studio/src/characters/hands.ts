// Hands of the character library: every hand has four fingers and a thumb, drawn as one outline together with the wrist.
// Hand space: the wrist is (0, 0), the forearm comes from below (+y), the fingers go up (-y), the thumb is on the right (+x).
// A hand is about 118 long and 64 wide in hand space, the wrist is 31 wide (without the line). On the body everything is multiplied by hk (a grown man: HAND = 0.8).
// Skin shapes are polygons, so the rig can turn them, mirror them and join them with the forearm into ONE outline.
import { G, P2, INK, PEN, skinDk, light, rad, pen } from "./draw";

/** open = no ink between the last and the first point (the base of a finger that grows out of the hand) */
export type Poly = P2[] & { open?: boolean };
/** one hand: groups are painted in order, each group is one outline; "arm" = the group that is joined with the forearm */
export type HandArt = {
  arm: Poly[];
  /** groups in front of the first one: curled fingers, the thumb */
  over?: Poly[][];
  /** skin without a line: hides the line where a finger grows out of the hand */
  melt?: Poly[];
  /** ink lines and soft skin lines */
  ink?: [Poly, number][];
  soft?: [Poly, number][];
};

// ---------------- shapes ----------------
/** points of a path with M L C Q Z (absolute numbers) */
export const flat = (d: string, n = 14): Poly => {
  const t = d.match(/[MLCQZ]|-?\d*\.?\d+/g) ?? [], o: Poly = []; let i = 0, c = "", p: P2 = [0, 0]; const num = () => Number(t[i++]), pt = (): P2 => [num(), num()];
  while (i < t.length) {
    if (/[A-Z]/.test(t[i])) c = t[i++]; if (c === "Z") continue;
    if (c === "M" || c === "L") { p = pt(); o.push(p); }
    else if (c === "C") { const a = p, b = pt(), e = pt(), q = pt(); for (let k = 1; k <= n; k++) { const v = k / n, w = 1 - v; o.push([0, 1].map((j) => w * w * w * a[j] + 3 * w * w * v * b[j] + 3 * w * v * v * e[j] + v * v * v * q[j]) as P2); } p = q; }
    else { const a = p, b = pt(), q = pt(); for (let k = 1; k <= n; k++) { const v = k / n, w = 1 - v; o.push([0, 1].map((j) => w * w * a[j] + 2 * w * v * b[j] + v * v * q[j]) as P2); } p = q; }
  }
  return o;
};
const area = (p: Poly) => { let a = 0; for (let i = 0; i < p.length; i++) { const [x, y] = p[i], [u, v] = p[(i + 1) % p.length]; a += x * v - u * y; } return a; };
/** all shapes turn the same way round, so overlapping ones become one shape */
export const cw = (p: Poly): Poly => { if (area(p) >= 0) return p; const q: Poly = [...p].reverse(); q.open = p.open; return q; };
/** a smooth line through all points */
const through = (p: Poly, n = 9): Poly => {
  if (p.length < 3) return p; const q: Poly = [[2 * p[0][0] - p[1][0], 2 * p[0][1] - p[1][1]], ...p, [2 * p[p.length - 1][0] - p[p.length - 2][0], 2 * p[p.length - 1][1] - p[p.length - 2][1]]], o: Poly = [p[0]];
  for (let i = 1; i < q.length - 2; i++) for (let k = 1; k <= n; k++) { const t = k / n, a = q[i - 1], b = q[i], c = q[i + 1], d = q[i + 2]; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)) as P2); }
  return o;
};
const arc = (c: P2, r: number, a0: number, a1: number, n = 10): Poly => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as P2; });
/** a finger: line from the base to the tip, half widths at the base and at the tip, round tip; round = also round at the base */
export const fin = (line: Poly, w0: number, w1 = w0, round = false): Poly => {
  const p = through(line), n = p.length - 1, A: Poly = [], B: Poly = []; let len = 0; const at = [0]; for (let i = 1; i <= n; i++) at.push((len += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])));
  let dir = 0; for (let i = 0; i <= n; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[0] - a[0]) / l, y = (b[1] - a[1]) / l, w = w0 + (w1 - w0) * (at[i] / (len || 1)); A.push([p[i][0] - y * w, p[i][1] + x * w]); B.push([p[i][0] + y * w, p[i][1] - x * w]); dir = Math.atan2(y, x); }
  const d0 = Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]);
  const r: Poly = [...A, ...arc(p[n], w1, dir + Math.PI / 2, dir - Math.PI / 2), ...B.reverse(), ...(round ? arc(p[0], w0, d0 - Math.PI / 2, d0 - 1.5 * Math.PI) : [])]; r.open = !round; return cw(r);
};
/** a short finger piece with two round ends */
export const roll = (x0: number, y0: number, x1: number, y1: number, w: number) => fin([[x0, y0], [x1, y1]], w, w, true);
export const disc = (x: number, y: number, r: number): Poly => cw(arc([x, y], r, 0, Math.PI * 2, 26));
export const pathOf = (l: Poly[], ends = false) => l.map((p) => "M" + p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join("L") + (ends && p.open ? "" : "Z")).join("");
const lineOf = (p: Poly) => "M" + p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join("L");

// ---------------- painting ----------------
/** one outline around all shapes together, flat skin, flat shadow on the lower right of the picture (also when the hand is turned or mirrored) */
export const skinGroup = (g: G, list: Poly[], col: string, ink: number, sh = skinDk(col), k = 1) => {
  const p = new Path2D(pathOf(list.map(cw))), [dx, dy] = light(g, 3.4 * k, 2.2 * k);
  g.lineJoin = g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = ink * 2 * pen(g); g.stroke(new Path2D(pathOf(list, true)));
  g.save(); g.clip(p); g.fillStyle = sh; g.fill(p); g.translate(-dx, -dy); g.fillStyle = col; g.lineWidth = 0.8; g.strokeStyle = col; g.fill(p); g.restore();
};
/** paint the details that lie on a hand */
export const details = (g: G, h: HandArt, col: string, k = 1) => {
  g.lineJoin = g.lineCap = "round";
  for (const [p, w] of h.soft ?? []) { g.strokeStyle = skinDk(col, 1.5); g.lineWidth = w * k; g.stroke(new Path2D(lineOf(p))); }
  for (const [p, w] of h.ink ?? []) { g.strokeStyle = INK; g.lineWidth = w * k * pen(g); g.stroke(new Path2D(lineOf(p))); }
};
/** inside `region` all shapes are painted again as ONE piece: no line where a finger grows out of the hand, and the shadow goes on */
const meltIn = (g: G, region: Poly[], all: Poly[], col: string, k: number) => { const p = new Path2D(pathOf(all.map(cw))), [dx, dy] = light(g, 3.4 * k, 2.2 * k); const R = new Path2D(pathOf(region.map(cw)));
  g.save(); g.clip(R); g.clip(p); g.fillStyle = skinDk(col); g.fill(p); g.translate(-dx, -dy); g.fillStyle = col; g.fill(p); g.restore();
  // the edge of the area must not show as a hairline
  g.save(); g.clip(p); g.translate(-dx, -dy); g.clip(p); g.translate(dx, dy); g.strokeStyle = col; g.lineWidth = 1.6; g.stroke(R); g.restore(); };
/** the whole hand: first group (with the forearm that is joined to it), the groups on top, the joints, the lines. "arm" / "over" = only the part behind / in front of a thing */
export const paintHand = (g: G, h: HandArt, col: string, ink: number, joined: Poly[] = [], k = 1, part: "all" | "arm" | "over" = "all", sleeve?: Poly) => {
  if (part !== "over") skinGroup(g, [...joined, ...h.arm], col, ink, undefined, k);
  if (part !== "arm") { for (const o of h.over ?? []) skinGroup(g, o, col, ink, undefined, k); if (h.melt?.length) { g.save(); if (sleeve) { const no = new Path2D("M-5000,-5000 L5000,-5000 L5000,5000 L-5000,5000Z" + pathOf([sleeve])); g.clip(no, "evenodd"); } meltIn(g, h.melt, [...joined, ...h.arm, ...(h.over ?? []).flat()], col, k); g.restore(); } details(g, h, col, k); }
};
/** move a hand: scale (negative x scale = mirrored), turn in degrees, then shift */
export const place = (h: HandArt, x: number, y: number, deg: number, sx: number, sy: number): HandArt => {
  const c = Math.cos(rad(deg)), s = Math.sin(rad(deg)), T = (p: Poly): Poly => { const q: Poly = p.map(([a, b]) => { const u = a * sx, v = b * sy; return [x + u * c - v * s, y + u * s + v * c] as P2; }); q.open = p.open; return q; };
  return { arm: h.arm.map(T), over: h.over?.map((o) => o.map(T)), melt: h.melt?.map(T), ink: h.ink?.map(([p, w]) => [T(p), w] as [Poly, number]), soft: h.soft?.map(([p, w]) => [T(p), w] as [Poly, number]) };
};

/** the same move for a plain list of shapes */
export const placeAll = (l: Poly[], x: number, y: number, deg: number, sx: number, sy: number): Poly[] => place({ arm: l }, x, y, deg, sx, sy).arm;

/** the smallest round shape around a list of points (the back of a hand between the knuckles and the wrist) */
export const hull = (pts: Poly): Poly => { const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), x = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (l: Poly) => { const h: P2[] = []; for (const q of l) { while (h.length > 1 && x(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; }; return cw([...half(p), ...half([...p].reverse())]); };
const open = (d: string): Poly => { const p: Poly = flat(d); p.open = true; return p; };

// ---------------- the hands ----------------
const F = 6.6; // half width of a finger; fingers lie 17.4 apart, so the line between them is about 4
const ln = (d: string, w = 5): [Poly, number] => [flat(d), w];
/** how big hands are on every character */
export const HAND = 0.8;
/** half width of the wrist, every hand starts with it; the arm keeps its width although the hand is small */
export const WRIST = 15.5;
const W = WRIST, X4 = [-26.1, -8.7, 8.7, 26.1];
/** the palm from the wrist up to the first finger joints */
const palm = (l = -32.7, r = 32.7, top = -52, web = 0) => flat(`M-${W},16 L-${W},4 C-17,-6 ${l + 1},-16 ${l},-34 L${l},${top} L-17,${top - web} L0,${top - 2 - web * 1.3} L17,${top - 1 - web} L${r},${top - 2} L${r},-36 C${r + 1},-22 23,-6 ${W},4 L${W},16Z`);
/** a closed hand, thumb side with the root of the thumb */
const heel = (l: number, r: number, top = -44, root = 40.5) => flat(`M-${W},16 L-${W},4 C-20,-3 ${l},-12 ${l},-30 L${l},${top} L${r},${top} L${root - 4},-34 L${root},-24 C${root - 0.5},-10 22,-1 ${W},4 L${W},16Z`);
/** the thumb of a closed hand: grows out of the wrist and bends over the fingers; same outside line as heel() */
const thumbOver = (root = 40.5, tip = 1) => open(`M${W},4 C22,-1 ${root - 0.5},-10 ${root},-24 C${root + 0.5},-34 ${root - 7},-38.5 ${root - 16},-38.5 L${tip},-36.5 C${tip - 9},-36 ${tip - 9},-23 ${tip},-23 L16,-22.6`);
const rootSkin = (root = 40.5) => flat(`M30,16 L${root + 12},-2 L${root + 9},-30 L${root - 8},-30 L17,-23.4 L12,-14 L0,2 L0,16Z`);
const creaseOver = ln("M8,-19.8 L16,-19.6 Q22.5,-18.8 21.5,-12.5", 6);
const palmLines = [ln("M-21,-32 Q-6,-43 12,-41", 4), ln("M2,-14 C2,-27 10,-36 22,-41", 4)];
const joints = (xs: number[], ys: number[], w = 8) => xs.map((x, i) => ln(`M${x - w / 2},${ys[i]} Q${x},${ys[i] + 2} ${x + w / 2},${ys[i]}`, 3));
export const HANDS = {
  /** palm to the viewer, fingers spread: wave, high five, here! */
  open: (): HandArt => ({
    arm: [palm(-33, 31, -55, 9), fin([[-25.5, -46], [-37, -68], [-47, -86]], F, F * 0.86), fin([[-9.5, -50], [-17, -80], [-22.5, -104]], F, F * 0.94), fin([[8, -50], [7.6, -84], [7, -113]], F, F * 0.96), fin([[24.2, -48], [31.5, -78], [37.5, -102]], F, F * 0.94), fin([[10.5, -11], [38, -33], [63, -54]], 12, 6.9)],
    soft: palmLines,
  }),
  /** palm to the viewer, fingers together */
  stop: (): HandArt => ({
    arm: [palm(), fin([[-26.1, -46], [-26.6, -84]], F, F * 0.92), fin([[X4[1], -50], [X4[1], -103]], F, F * 0.96), fin([[X4[2], -50], [X4[2], -110]], F, F * 0.96), fin([[X4[3], -48], [26.4, -100]], F, F * 0.96), fin([[10.5, -11], [39, -34], [59, -58]], 12, 6.9)],
    soft: palmLines,
  }),
  /** two of these next to each other receive something: palm up, fingers a little bent */
  receive: (): HandArt => ({
    arm: [palm(-32.7, 33, -48), fin([[-26.1, -42], [-29, -62], [-27, -76]], F, F * 0.92), fin([[X4[1], -46], [-10.4, -72], [-8, -92]], F, F * 0.96), fin([[X4[2], -46], [8.8, -76], [9.6, -99]], F, F * 0.96), fin([[X4[3], -44], [28.4, -70], [26.4, -90]], F, F * 0.96), fin([[10.5, -11], [41, -33], [54, -62]], 12, 6.9)],
    ink: [ln("M-24,-45 Q-6,-52 13,-49", 4), ln("M1,-9 C3,-26 14,-37 29,-40", 4)], soft: [ln("M-20,-30 Q-8,-36 4,-33", 4), ...joints([-28.6, -10, 8.8, 28], [-61, -68, -72, -66])],
  }),
  /** back of the hand, fingers together, thumb a little away: lies on a hip, a chest, a table */
  flat: (): HandArt => ({
    arm: [palm(), fin([[-26.1, -46], [-26.8, -66], [-24, -81]], F, F * 0.9), fin([[X4[1], -48], [-9.2, -76], [-7.6, -97]], F, F * 0.96), fin([[X4[2], -48], [8.4, -80], [8.8, -102]], F, F * 0.96), fin([[X4[3], -48], [26.2, -74], [25.4, -94]], F, F * 0.94), fin([[10.5, -11], [37, -31], [50, -57]], 12, 6.8)],
    ink: [ln("M-17.4,-56 L-17,-43", 4.4), ln("M0,-58 L0,-43", 4.4), ln("M17.4,-56 L16.8,-44", 4.4)],
  }),
  /** the arm hangs down: fingers a little bent and together, the thumb hangs apart with an open gap; the first finger starts at the palm, never behind the thumb */
  rest: (): HandArt => ({
    arm: [flat(`M-${W},16 L-${W},4 C-17,-6 -37.6,-15 -38.6,-32 L-38.6,-46 L23,-48 L25,-34 L21,-14 L${W},4 L${W},16Z`), fin([[-32, -40], [-34.4, -57], [-31.6, -73]], F, F * 0.9), fin([[-15.4, -42], [-17.8, -67], [-14.2, -87]], F, F * 0.94), fin([[1, -42], [-0.6, -70], [3, -91]], F, F * 0.94), fin([[16.6, -40], [17, -65], [19.4, -82]], F, F * 0.92), fin([[10, -10], [44, -27], [54, -59]], 12, 6.7)],
    ink: [ln("M-25,-50 L-23.6,-37", 4.4), ln("M-8.2,-52 L-7.1,-38", 4.4), ln("M8.5,-52 L8.9,-39", 4.4)],
  }),
  /** on a keyboard: the same fingers, the short thumb lies beside the palm */
  keys: (): HandArt => ({
    arm: [flat(`M-${W},16 L-${W},4 C-17,-6 -37.6,-15 -38.6,-32 L-38.6,-46 L23,-48 L25,-34 L21,-14 L${W},4 L${W},16Z`), fin([[-32, -40], [-34.4, -57], [-31.6, -73]], F, F * 0.9), fin([[-15.4, -42], [-17.8, -67], [-14.2, -87]], F, F * 0.94), fin([[1, -42], [-0.6, -70], [3, -91]], F, F * 0.94), fin([[16.6, -40], [17, -65], [19.4, -82]], F, F * 0.92), fin([[10, -9], [35, -20], [39, -42]], 11, 6.4)],
    ink: [ln("M-25,-50 L-23.6,-37", 4.4), ln("M-8.2,-52 L-7.1,-38", 4.4), ln("M8.5,-52 L8.9,-39", 4.4)],
  }),
  /** closed hand, palm side to the viewer, the thumb across the fingers */
  fist: (): HandArt => ({
    arm: [heel(-33, 33)],
    over: [[roll(-26.4, -33, -26.4, -52, F), roll(-8.8, -34, -8.8, -57, F), roll(8.8, -34, 8.8, -58, F), roll(26.4, -34, 26.4, -54, F)], [thumbOver()]], melt: [rootSkin()], ink: [creaseOver],
  }),
  /** the first finger points, the thumb lies over the bent fingers */
  point: (): HandArt => ({
    arm: [heel(-35.4, 31, -40, 39), fin([[24.6, -34], [25.2, -76], [26.4, -113]], F + 0.4, F * 0.96)],
    over: [[roll(-28.8, -31, -28.8, -46, F), roll(-11.4, -32, -11.4, -52, F), roll(6, -32, 6, -55, F)], [thumbOver(39, -3)]], melt: [rootSkin(39)], ink: [creaseOver],
  }),
  /** thumb up: the hand axis lies flat, so this one is turned by a quarter */
  thumb: (): HandArt => ({
    arm: [flat(`M-${W},16 L-${W},4 C-20,-3 -35,-12 -35,-30 L-35,-44 L31,-44 L34,-26 C30,-10 21,-3 ${W},4 L${W},16Z`), fin([[10, -10], [38, -21], [74, -28]], 12, 6.9)],
    over: [[roll(-28.4, -32, -28.4, -51, F), roll(-10.8, -32, -10.8, -56, F), roll(6.8, -32, 6.8, -57, F), roll(24.4, -32, 24.4, -54, F)]],
  }),
  /** two fingers up */
  peace: (): HandArt => ({
    arm: [heel(-33, 33), fin([[8.8, -40], [4, -78], [-3, -112]], F, F * 0.96), fin([[25, -40], [34, -76], [44, -106]], F, F * 0.96)],
    over: [[roll(-26.4, -33, -26.4, -52, F), roll(-8.8, -34, -8.8, -57, F)], [thumbOver(40.5, -7)]], melt: [rootSkin()], ink: [creaseOver],
  }),
  /** thumb and first finger make a ring, three fingers up */
  ok: (): HandArt => ({
    arm: [palm(-33, 30, -50), fin([[-26.1, -44], [-37, -68], [-43, -88]], F, F * 0.88), fin([[-8.7, -48], [-14, -80], [-14, -107]], F, F * 0.95), fin([[8.7, -48], [13, -82], [21, -110]], F, F * 0.96), fin([[24.4, -44], [39, -72], [57, -73], [62, -55]], F, F * 0.94), fin([[10.5, -10], [38, -23], [58, -42]], 12, 6.9)],
    soft: [palmLines[0]],
  }),
  /** thumb and first finger hold a small thing at (64, -63); the thing goes between back and front */
  pinch: (): HandArt => ({
    arm: [palm(-33, 30, -50), fin([[-26.1, -44], [-34, -66], [-35, -84]], F, F * 0.88), fin([[-8.7, -48], [-12.6, -78], [-10, -103]], F, F * 0.95), fin([[8.7, -48], [12.4, -80], [21, -104]], F, F * 0.96), fin([[24.4, -44], [38.5, -70], [57, -76]], F, F * 0.94)],
    over: [[open(`M${W},4 C24,-3 34,-9 45,-20 C54,-29 63,-38 68.4,-46.6 C73,-56 62,-64 55.6,-56 C50,-48 43,-42 33,-37`)]], melt: [flat(`M30,16 L64,-8 L46,-26 L34,-36 L24,-38 L10,-20 L0,2 L0,16Z`)],
    ink: [ln("M37,-43 L31.5,-39.9 Q27,-37 23.5,-30", 6)], soft: [palmLines[0]],
  }),
  /** a coin at (62, -60) stands between the tips of thumb and first finger, three fingers are up; the coin is painted first */
  rim: (): HandArt => ({
    arm: [palm(-33, 30, -50), fin([[-26.1, -44], [-35, -67], [-38, -86]], F, F * 0.88), fin([[-8.7, -48], [-14, -79], [-13, -105]], F, F * 0.95), fin([[8.7, -48], [10, -82], [15, -111]], F, F * 0.96), fin([[24.4, -44], [31, -70], [44, -87], [59, -86]], F, F * 0.94), fin([[10.5, -9], [36, -15], [61, -33]], 12, 6.9)],
    soft: [palmLines[0]],
  }),
  /** thumb and first finger close on something small (a nose), the other fingers are bent */
  nip: (): HandArt => ({
    arm: [heel(-34, 31, -42, 34), fin([[24.4, -42], [38.5, -70], [57, -76]], F, F * 0.94)],
    over: [[roll(-27, -32, -27, -48, F), roll(-9.6, -33, -9.6, -53, F), roll(7.8, -34, 7.8, -56, F)], [open(`M${W},4 C24,-3 34,-9 45,-20 C54,-29 63,-38 68.4,-46.6 C73,-56 62,-64 55.6,-56 C50,-48 43,-42 33,-37`)]], melt: [flat(`M30,16 L64,-8 L46,-26 L34,-36 L24,-30 L10,-20 L0,2 L0,16Z`)],
    ink: [ln("M37,-43 L31.5,-39.9 Q27,-37 23.5,-28", 6)],
  }),
  /** writing: thumb and first finger hold the pen near its point; the pen lies between back and front. Its point is at (42, -101), its other end goes to (-52, -18) */
  write: (): HandArt => ({
    arm: [flat(`M-${W},16 L-${W},4 C-18,-10 -27,-24 -31,-40 C-34,-55 -31,-70 -21,-77 L2,-70 L17,-58 C24,-47 23,-36 19,-26 C15,-15 13,-7 ${W},4 L${W},16Z`), roll(27, -33, 29, -55, F), roll(8, -38, 14, -66, F), fin([[-22.5, -66], [-15, -86], [11, -90]], F, F * 0.94)],
    over: [[fin([[2.4, 3], [15.6, -34], [15, -78]], 10.6, 7)]], melt: [flat(`M${W + 6},18 L32,-6 L30,-27 L3,-27 L-9,-24 L-24,-12 L-24,18Z`)], ink: [ln("M0.8,-29.5 Q-0.8,-21 -5,-14", 6)],
  }),
  /** the hand is behind a flat thing, the thumb lies on its front at (22, -72) */
  card: (): HandArt => ({
    arm: [flat(`M-${W},16 L-${W},4 C-17,-6 -31.7,-16 -32.7,-34 L-32.7,-52 L32.7,-54 L43,-30 C40,-12 22,-2 ${W},4 L${W},16Z`), fin([[-26.1, -46], [-26.6, -84]], F, F * 0.92), fin([[X4[1], -50], [X4[1], -103]], F, F * 0.96), fin([[X4[2], -50], [X4[2], -110]], F, F * 0.96), fin([[X4[3], -48], [26.4, -100]], F, F * 0.96)],
    over: [[open(`M${W},4 C22,-2 40,-12 43,-30 C44,-42 37,-60 31,-76 C27.5,-85 15,-81 17,-71 C19.5,-58 20.5,-46 19,-36`)]], melt: [flat(`M30,16 L58,-8 L54,-34 L34,-39 L19,-36 L12,-18 L0,2 L0,16Z`)],
    ink: [ln("M16.6,-46 L15.8,-36.5 Q15,-32 11,-27", 6)], soft: [ln("M-21,-34 Q-10,-41 2,-40", 4)],
  }),
  /** open hand under a ball: the palm is up, the finger tips are in front of the ball. The ball touches (0, -40) */
  cup: (): HandArt => ({
    arm: [flat(`M-${W},16 L-${W},4 C-20,-2 -32.6,-10 -33.4,-26 L-33.4,-38 L34,-38 L36,-28 C34,-12 21,-3 ${W},4 L${W},16Z`), fin([[-26.7, -30], [-28, -46], [-27.4, -59]], F, F * 0.94), fin([[-8.9, -32], [-9.4, -52], [-9.1, -68]], F, F * 0.97), fin([[8.9, -32], [9.2, -52], [9, -69]], F, F * 0.97), fin([[26.7, -30], [28, -48], [27.2, -62]], F, F * 0.95), fin([[10.5, -8], [42, -21], [54, -47]], 12, 6.9)],
    ink: [ln("M-17.6,-42 L-16.6,-27", 4.4), ln("M0,-43 L0,-28", 4.4), ln("M17.8,-42 L16,-27", 4.4)],
  }),
  /** five finger tips carry a tray from below; the bottom of the tray lies at y = -47 */
  tray: (): HandArt => ({
    arm: [flat(`M-${W},16 L-${W},4 C-18,-4 -31,-12 -34,-24 L-24,-34 L-4,-37 L16,-36 L33,-28 C33,-14 21,-3 ${W},4 L${W},16Z`), fin([[-24, -20], [-40, -32], [-52, -45]], F, F * 0.92), fin([[-9, -24], [-19, -40], [-25, -51]], F, F * 0.96), fin([[7, -24], [7, -42], [6, -53]], F, F * 0.96), fin([[21, -22], [31, -38], [36, -50]], F, F * 0.96), fin([[9.5, -6], [40, -17], [61, -41]], 11.5, 6.9)],
  }),
};
export type HandName = keyof typeof HANDS;
// ---- hands around a thing. Space of the thing: its stick or edge runs up and down through (0, 0), the outside of the body is on the right.
const Y4 = [-26.1, -8.7, 8.7, 26.1];
/** how a hand lies around a thing: tip = how far the finger ends reach over the edge of a flat thing (a phone), r = radius of a ball in hand units (the finger ends follow the round edge) */
export type Around = { tip?: number; r?: number };
const edgeAt = (r: number, y: number) => Math.sqrt(Math.max(r * r * 0.12, r * r - y * y));
/** the thumb over the edge of a ball: never longer than a thumb */
const ballThumb = (c: number, x: number): Poly => { const a = Math.asin(Math.min(0.9, 18 / (c + 2))), b = Math.min(1.5, a + 50 / (c + 2)), on = (t: number, r: number): P2 => [r * Math.cos(t), -r * Math.sin(t)]; return [[x - 4, -18], on((a + b) / 2, c + 3), on(b, c + 2)]; };
/** back of the hand to the viewer: the wrist is outside, four fingers go over the front, the thumb is behind. half = half width of the thing, wrist = where the arm comes in */
export const gripBack = (wrist: P2, half = 11, o: Around = {}): { behind: Poly[][]; hand: HandArt } => {
  const e = half - 11, tips = [-13, -16.5, -15, -9.5], R = 15 + e, c = o.r ?? 0;
  if (o.tip !== undefined || c) { // only the finger ends lie on the front: the thing stays visible
    const ex = Y4.map((y) => (c ? edgeAt(c, y) : half)), rx = ex.map((x) => x + 5), reach = o.tip ?? Math.min(24, c * 0.52);
    const back = hull([...disc(rx[0], Y4[0], F), ...disc(rx[1] + 3, -9, F), ...disc(rx[2] + 3, 9, F), ...disc(rx[3], Y4[3], F), ...disc(wrist[0], wrist[1], W)]);
    return { behind: [[fin(c ? ballThumb(c, rx[1]) : [[half - 2, -17], [half - 8, -34], [half - 24, -40]], 8, 6.8)]], hand: { arm: [back, ...Y4.map((y, i) => fin([[rx[i], y], [ex[i] - reach + (i === 0 || i === 3 ? 3 : 0), y * (c ? 0.94 : 1)]], F, F))], ink: [-17.4, 0, 17.4].map((y, i) => { const a = Math.min(rx[i], rx[i + 1]) - (i === 1 ? 14 : 8); return [[[a, y], [a + 8, y], [a + (i === 1 ? 20 : 15), y * 0.95]], 4.3] as [Poly, number]; }) } };
  }
  const back = hull([...disc(R, Y4[0], F), ...disc(R + 3, -9, F), ...disc(R + 3, 9, F), ...disc(R, Y4[3], F), ...disc(wrist[0], wrist[1], W)]);
  return { behind: [[fin([[R - 5, -17], [R - 16, -36], [-20 + Math.min(e, 14), -40.5]], 8, 6.8)]], hand: { arm: [back, ...Y4.map((y, i) => fin([[R, y], [tips[i] + e, y]], F, F))], ink: [-17.4, 0, 17.4].map((y) => [[[R - 12, y], [R - 2, y], [R + 6, y * 0.95]], 4.3] as [Poly, number]) } };
};
/** palm side to the viewer: the wrist is inside or below, the hand is behind the thing, finger ends and thumb are in front */
export const gripPalm = (wrist: P2, half = 11, o: Around = {}): HandArt => {
  const fat = PEN.fat - 1, e = half - 11, bend = [15, 18.5, 17.5, 13], thin = half < 17, bx = -23 - e, by = 4, c = o.r ?? 0;
  if (o.tip !== undefined || c) { // a phone or a ball: finger ends on one side, the thumb on the other side, the thing stays visible
    const ex = Y4.map((y) => (c ? edgeAt(c, y) : half)), t = o.tip ?? 9, out = [3.5, 7, 6, 2], tx = c ? -c - 6 : -half - 8.4;
    const thumb: Poly = c ? [[tx + 4, 31], [tx - 1, 4], [-c * 0.64, -c * 0.62]] : [[tx, 18], [tx + 0.6, -10], [tx + 10, -38]];
    return {
      arm: [hull([...disc(-half * 0.72, 24, 9), ...disc(-half * 0.6, -14, 9), ...disc(half * 0.5, -24, F), ...disc(half * 0.62, 24, F), ...disc(wrist[0], wrist[1], W)]), hull([...disc(tx + (c ? 4 : 0), c ? 31 : 18, 8.4), ...disc(-half * 0.6, c ? 42 : 34, 8), ...disc(wrist[0], wrist[1], W)])],
      over: [Y4.map((y, i) => roll(ex[i] - t, y, ex[i] + out[i], y, F)), [fin(thumb, 8.4, 6.8)]],
      melt: [c ? flat(`M${tx - 26},56 L${tx - 26},23 L${-edgeAt(c, 23) - 0.4},23 L${-edgeAt(c, 34) - 0.4},34 L${-edgeAt(c, 34) + 6},56Z`) : flat(`M${tx - 26},40 L${tx - 26},9 L${-half - 0.4},9 L${-half - 0.4},40Z`)],
    };
  }
  return {
    arm: [hull([...disc(-16 - e * 0.6, -20, 9), ...disc(-14 - e * 0.6, 22, 9), ...disc(12 + e, -24, F), ...disc(10 + e, 24, F), ...disc(wrist[0], wrist[1], W)]), fin([[bx, by + 7], [bx, by - 10]], 8.2, 8.2, true)],
    over: [Y4.map((y, i) => roll(-11 + e + (i === 3 ? 2 : 0), y, bend[i] + e, y, F)), [thin ? fin([[bx, by], [bx + 1, by - 22], [-9, -38], [9, -42.5]], 8.2, 6.8) : fin([[bx, by], [bx + 1.5, by - 20], [bx + 10, by - 44]], 8.2, 6.8)]],
    // thicker lines need a longer patch (the round ends of the thumb line reach further down), and it runs out along the line of the stick, without a step
    melt: [flat(`M${bx - 30},${by + 8.4 + fat * 84} L${bx - 30},${by - 22} L${bx - 8.6},${by - 22} L${bx - 8.6},${by - 7} L${-half - 4.5},${by - 7} L${-half - 4.5},${by + 8.4 + fat * 16} L${-half - 4.5 - fat * 36},${by + 8.4 + fat * 84}Z`)],
  };
};
// ---- two hands together
const halfHand = (s: number, list: Poly[]): Poly[] => list.map((p) => { const q: Poly = p.map(([x, y]) => [x * s, y] as P2); q.open = p.open; return cw(q); });
/** one hand seen from the side of its thumb: a flat, narrow shape. No single fingers */
const EDGE = flat("M0,16 L0,-111 C0,-119 10,-119 11.5,-110 C14,-92 15,-80 19,-62 C23,-46 31,-34 36,-16 C38,-8 36,6 30,18Z"), EDGE_THUMB = open("M26,-2 C27,-16 22,-30 15.4,-44 C11,-52 1.6,-49 3.4,-40 C6,-28 6,-14 3.4,-2");
/** the wrists of a prayer are at (-PRAY[0], PRAY[1]) and (PRAY[0], PRAY[1]), those of a clap at CLAP */
export const PRAY: P2 = [27, 6], CLAP: P2 = [29.2, 11.5];
/** both palms together (namaste, a prayer), seen from the front: one pointed shape, one line in the middle, two thumbs; the tips are up at (0, -118).
 *  clap = the same two hands open like a V, with three short strokes above. `move` puts the hands on the body, `joined` = the two forearms (already on the body) */
export const paintPray = (g: G, col: string, ink: number, joined: Poly[], k = 1, move: (l: Poly[]) => Poly[] = (l) => l, clap = false) => {
  const lean = (n: number, l: Poly[]) => { const h = halfHand(n, l); return clap ? placeAll(h, n * 4, 0, n * 12, 1, 1) : h; }, all = [...joined, ...move([...lean(-1, [EDGE]), ...lean(1, [EDGE])])];
  skinGroup(g, all, col, ink, undefined, k);
  for (const n of [-1, 1]) skinGroup(g, move(lean(n, [EDGE_THUMB])), col, ink * 0.72, undefined, k);
  meltIn(g, move(clap ? [-1, 1].flatMap((n) => lean(n, [flat("M0,18 L0,-7 L35,-7 L35,18Z")])) : [flat("M-34,16 L-34,-7 L34,-7 L34,16Z")]), all, col, k);
  const lines: [string, number][] = clap ? [["M0,-118 L0,-138", 6.5], ["M25,-130 L31,-144", 6.5], ["M-25,-130 L-31,-144", 6.5]] : [["M0,-118 L0,14", 5]];
  details(g, { arm: [], ink: lines.map(([d, w]) => [move([flat(d)])[0], w] as [Poly, number]) }, col, k);
};
