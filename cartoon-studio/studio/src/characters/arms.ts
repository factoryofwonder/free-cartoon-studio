// Arms of the character library: shoulder ball, elbow, wrist and hand. Every hand has four fingers and a thumb, every thing is held at its real grip point.
// Body space as in body.ts. Gestures give the middle of the hand for the RIGHT side of the picture (x > 0 = outside); the other side is mirrored.
import { G, P2, INK, S, L, at, clip, dk, lt, mix, skinDk, clamp, dot, spy, pen } from "./draw";
import { OL, dist, lerp, joint, elbowLine, bend, sub, grow, band, limb, limb2, fold, lengthOf } from "./limbs";
import { HANDS, HandArt, HandName, Poly, Around, place, placeAll, paintHand, skinGroup, disc, gripBack, gripPalm, paintPray, PRAY, CLAP, HAND, WRIST } from "./hands";
import { THINGS } from "./items";
import { HOLD, Hold1 } from "./holds";

/** what an arm needs to know about its body. C = middle of the shoulder ball (right side), hk = size of the hand */
export type Rig = { C: P2; a1: number; a2: number; aw: number; hk: number; u: number; sw: number; ww: number; hw: number; T: number; W: number; H: number; hy: number; hs: number; chin: number };
export type Arm = string | { g?: string; x?: number; y?: number; dx?: number; dy?: number; hand?: HandName | "none"; a?: number; r?: number; item?: string; ir?: number; is?: number; ic?: string; ix?: number; iy?: number; el?: P2; fore?: number; flip?: boolean };
/** x, y = middle of the hand (or of the fist around a thing); a = direction of the fingers (0 = up, 90 = outside, 180 = down, minus = inside), without it the hand follows the forearm, bent by r; el = where the elbow points to; fore = the arm points to the viewer, so it looks shorter; flip = the thumb is on the other side; up = the direction of the upper arm (0 = up, 90 = outside, 180 = down): if the hand can be reached from there, the elbow stays exactly there and the forearm looks shorter */
export type Hold = { x: number; y: number; hand: HandName | "none"; a?: number; r?: number; el?: P2; fore?: number; flip?: boolean; up?: number; /** 1 = the finger tips stay at their place (face, hat, keys) although the hand is small, 0 = the middle of the hand does */ tip?: number };

const R = (q: Rig) => q.a1 + q.a2 + 40 * q.hk, belly = (q: Rig) => Math.max(0, q.ww - q.sw), side = (q: Rig, m = 122) => m * q.hs;
/** the hand when the upper arm points to A and the forearm to B (0 = up, 90 = outside, 180 = down); fore = how long the forearm looks. at least `clear` away from the middle (the head) */
const fk = (q: Rig, A: number, B: number, fore = 1, clear = 0) => { const a = (A * Math.PI) / 180, b = (B * Math.PI) / 180, k = q.a2 * fore + 40 * q.hk, ex = q.C[0] + q.a1 * Math.sin(a), ey = q.C[1] - q.a1 * Math.cos(a); return { x: Math.max(clear, ex + k * Math.sin(b)), y: ey - k * Math.cos(b), up: A }; };
/** arms hang further out around a big belly */
const wide = (q: Rig) => Math.min(24, belly(q) * 0.75);
export const GEST: Record<string, (q: Rig) => Hold> = {
  rest: (q) => ({ ...fk(q, 167 - wide(q), 184), hand: "rest" }),
  out: (q) => ({ ...fk(q, 140, 126), hand: "open" }),
  hip: (q) => ({ x: q.ww + 14 * q.u, y: q.W + 34 * q.u, hand: "flat", a: -118, el: [1, 0], tip: 0.5 }),
  wave: (q) => ({ ...fk(q, 124, 10, 1, side(q) + 50 * q.hk), hand: "open", a: 12 }),
  cheer: (q) => ({ ...fk(q, 42, 6, 1, side(q) + 42 * q.hk), hand: "fist", el: [1, 0] }),
  high: (q) => ({ ...fk(q, 50, 4, 1, side(q) + 48 * q.hk), hand: "open", el: [1, 0] }),
  point: (q) => ({ ...fk(q, 99, 90), hand: "point" }),
  pointup: (q) => ({ ...fk(q, 150, 12, 1, side(q) + 38 * q.hk), hand: "point", a: 5 }),
  skyward: (q) => ({ ...fk(q, 56, 46), hand: "point" }),
  shrug: (q) => ({ ...fk(q, 164, 58), hand: "open", a: 68 }),
  chin: (q) => ({ x: 90 * q.hs, y: q.hy + 136 * q.hs, hand: "point", a: -8, up: 166 - wide(q) }),
  hold: (q) => ({ ...fk(q, 153 - wide(q), -64, 0.5), hand: "fist" }),
  carry: (q) => ({ x: q.ww * 0.7, y: q.W - 16 * q.u, hand: "fist", up: 154 - wide(q) }),
  side: (q) => ({ ...fk(q, 166 - wide(q), 177), hand: "fist" }),
  low: (q) => ({ ...fk(q, 168 - wide(q), 179), hand: "fist" }),
  pole: (q) => ({ ...fk(q, 160, 44), hand: "fist" }),
  raise: (q) => ({ ...fk(q, 156, 20, 1, side(q) + 40 * q.hk), hand: "fist" }),
  /** a thing that hangs from the hand (lantern, bag, bucket) is held out to the side, so the forearm stays free */
  lift: (q) => ({ ...fk(q, 140, 58), hand: "fist" }),
  belly: (q) => ({ x: 2 * q.u, y: q.W - 26 * q.u, hand: "flat", a: -84, up: 148 - wide(q) }),
  /** running: the front arm and the back arm */
  runf: (q) => ({ ...fk(q, 152, 44), hand: "fist" }),
  runb: (q) => ({ ...fk(q, 132, 208, 0.82), hand: "fist" }),
  /** both arms: two hands seen from the thumb side, open like a V (paintPray) */
  clap: (q) => ({ x: 0, y: q.C[1] + 124 * q.u, hand: "none", el: [1, 0.3], up: 152 }),
  /** typing: the fingers lie on the keys, the machine stands in front */
  type: (q) => ({ x: 38 * q.hk, y: q.W + 14 * q.u, hand: "keys", a: 188, up: 156 - wide(q), tip: 1 }),
  clasp: (q) => ({ x: -12 * q.hk, y: q.W + 62 * q.u, hand: "flat", a: -104, el: [1, 0.3], fore: 0.96 }),
  fold: (q) => ({ x: (-60 * q.hk) / HAND, y: q.C[1] + 84 * q.u, hand: "flat", a: -82, el: [1, 0.4], tip: 1 }),
  pray: (q) => ({ x: 0, y: q.C[1] + 104 * q.u, hand: "none", el: [1, 0.3], up: 152 }),
  receive: (q) => ({ x: 36 * q.hk, y: q.C[1] + 92 * q.u, hand: "receive", a: 0, up: 152, flip: true }),
  salute: (q) => ({ x: 146 * q.hs, y: q.hy - 2 * q.hs, hand: "stop", a: -50, el: [1, 0.2], tip: 1 }),
  face: (q) => ({ x: 100 * q.hs, y: q.hy + 62 * q.hs, hand: "flat", a: -4, el: [1, 0.6], flip: true }),
  mouth: (q) => ({ x: 14 * q.hk, y: q.hy + 88 * q.hs, hand: "flat", a: -72, el: [1, 0.6] }),
  ear: (q) => ({ x: 124 * q.hs, y: q.hy + 18 * q.hs, hand: "stop", a: -16, el: [1, 0.4], flip: true }),
  /** thumb and first finger close exactly on the nose, the hand comes from below, the eyes stay free */
  nose: (q) => ({ x: 0, y: q.hy + 34 * q.hs, hand: "nip", a: 40, el: [0.6, 1] }),
  brow: (q) => ({ x: 74 * q.hs, y: q.hy - 58 * q.hs, hand: "flat", a: -78, el: [1, 0.2], tip: 1 }),
  hat: (q) => ({ x: 124 * q.hs, y: q.hy - 62 * q.hs, hand: "pinch", a: -18, el: [1, 0.2], tip: 1 }),
  stop: (q) => ({ ...fk(q, 158, 14), hand: "stop", a: 4 }),
  flex: (q) => ({ ...fk(q, 82, -5), hand: "fist" }),
  pocket: (q) => ({ x: q.hw * 0.98, y: q.H + 12 * q.u, hand: "flat", a: 188, el: [1, 0], tip: 0.5 }),
  give: (q) => ({ ...fk(q, 160, 70), hand: "receive", a: 76 }),
  thumb: (q) => ({ ...fk(q, 162, 56), hand: "thumb", a: 82 }),
  heart: (q) => ({ x: 4 * q.u, y: q.C[1] + 58 * q.u, hand: "flat", a: -70, el: [1, 0.6], up: 146 }),
  fly: (q) => ({ ...fk(q, 90, 78), hand: "open" }),
  book: (q) => ({ ...fk(q, 154 - wide(q), -66, 0.46), hand: "fist" }),
  ok: (q) => ({ ...fk(q, 156, 14, 1, side(q) + 44 * q.hk), hand: "ok", a: 5 }),
  peace: (q) => ({ ...fk(q, 156, 14, 1, side(q) + 44 * q.hk), hand: "peace", a: 7 }),
  // a thing at the face (its point `pt` goes exactly there), and work with both hands
  eye: (q) => ({ x: 40 * q.hs, y: q.hy - 3 * q.hs, hand: "fist", el: [1, 0.5] }),
  lips: (q) => ({ x: 24 * q.hs, y: q.hy + 62 * q.hs, hand: "fist", el: [1, 0.5] }),
  eyes: (q) => ({ x: 60 * q.hs, y: q.hy - 3 * q.hs, hand: "fist", el: [1, 0.8] }),
  /** the pen writes on the paper in the other hand */
  write: (q) => ({ x: 10 * q.u, y: q.C[1] + 104 * q.u, hand: "write", up: 152 - wide(q) }),
  /** a long tool before the body, leaning outwards; the other arm says "also" and closes around the same tool lower down */
  tool: (q) => ({ x: 52 * q.u + belly(q) * 0.5, y: q.C[1] + 82 * q.u, hand: "fist", up: 142 - wide(q) * 0.5 }),
  also: () => ({ x: 0, y: 0, hand: "fist", el: [1, 0.7] }),
  /** the left hand of a guitar player */
  neck: (q) => ({ x: q.C[0] + 62 * q.u, y: q.C[1] + 46 * q.u, hand: "fist", el: [1, 0.9] }),
  /** drawing a bow: the bow arm is straight, the other hand pulls the string to the chest */
  aim: (q) => ({ ...fk(q, 94, 90), y: q.C[1] + 22 * q.u, hand: "fist" }),
  pull: (q) => ({ x: 34 * q.u, y: q.C[1] + 22 * q.u, hand: "fist", el: [1, -0.1] }),
  /** a big pot on the hip: the arm goes around it */
  waist: (q) => ({ x: q.ww + 34 * q.u, y: q.W + 4 * q.u, hand: "flat", el: [1, 0.2] }),
  /** a boxer: both fists in front of the chin, the elbows are down */
  guard: (q) => ({ x: 72 * q.u, y: q.C[1] + 2 * q.u, hand: "fist", up: 164 - wide(q) }),
  /** a baby in both arms */
  cradle: (q) => ({ x: 0, y: q.C[1] + 118 * q.u, hand: "flat", el: [1, 0.7] }),
};
GEST.back = GEST.clasp;
/** both arms belong together */
export const PAIR = new Set(["pray", "clasp", "fold", "back"]);

export type Kind = "under" | "free" | "back" | "palm" | "card" | "tray" | "pinch" | "hug" | "wear";
export type Plan = { s: number; g: string; q: Rig; kind: Kind; C: P2; E: P2; W: P2; pts: P2[]; art?: HandArt; behind: Poly[][]; item?: (g: G) => void; two?: boolean; sleeveOnly?: boolean; front?: boolean;
  /** shares = both arms hold the same thing; late = painted after the other arm (a pen on a paper); frame = where the thing stands; far = the hand cannot reach its place */
  shares?: boolean; late?: boolean; frame?: { O: P2; ir: number; k: number; mx: number }; far?: boolean };
const deg = (x: number, y: number) => (Math.atan2(x, -y) * 180) / Math.PI, dir = (a: number): P2 => [Math.sin((a * Math.PI) / 180), -Math.cos((a * Math.PI) / 180)], turn = (p: P2, a: number): P2 => { const c = Math.cos((a * Math.PI) / 180), n = Math.sin((a * Math.PI) / 180); return [p[0] * c - p[1] * n, p[0] * n + p[1] * c]; };
/** the thumb looks up on a hand that lies flat, and to the body on a hand that is up or down */
const thumbSide = (a: number, s: number, flip?: boolean) => { const r = (a * Math.PI) / 180, x = Math.sin(r), c = Math.cos(r), m = Math.abs(x) > 0.62 ? -Math.sign(x) : c > 0 ? -s : s; return flip ? -m : m; };

/** the base of a hand is round and lies inside the end of the arm, so no corner sticks out when the wrist is bent */
const square = (h: HandArt): HandArt => ({ ...h, arm: h.arm.map((p) => { if (!p.open) return p.map(([x, y]) => { const l = Math.hypot(x, y); return (y > 0 && l > WRIST - 0.3 ? [(x * (WRIST - 0.3)) / l, (y * (WRIST - 0.3)) / l] : [x, y]) as P2; }); const q: Poly = p.map(([x, y]) => (y > -2 ? [Math.max(-WRIST + 0.3, Math.min(WRIST - 0.3, x)), -2] : [x, y]) as P2); q.open = true; return q; }) });
export const planArm = (q: Rig, s: number, spec: Arm, mate?: Arm): Plan => {
  const read = (a: Arm) => (typeof a === "string" ? (() => { const [n, item, ir, is, ic] = a.split(":"); return { g: n, item: item || undefined, ir: ir ? Number(ir) : undefined, is: is ? Number(is) : undefined, ic }; })() : { ...a }) as Exclude<Arm, string>;
  const o = read(spec), m = mate === undefined ? undefined : read(mate); if (o.g === "raise" && o.item && (HOLD[o.item]?.k === "loop" || o.item === "money" || o.item === "sack")) o.g = "lift"; const g = o.g ?? "rest", b = GEST[g]?.(q); if (!b) throw new Error("no gesture " + g);
  const { hk, u } = q, C: P2 = [s * q.C[0], q.C[1]], fore = o.fore ?? b.fore ?? 1, a1 = q.a1 * (0.5 + 0.5 * fore), a2 = q.a2 * fore, el0 = o.el ?? b.el ?? [1, 0.6], el: P2 = [s * el0[0], el0[1]];
  const up = o.el ? undefined : b.up, upAt = (v: number): P2 => [C[0] + s * q.a1 * Math.sin((v * Math.PI) / 180), C[1] - q.a1 * Math.cos((v * Math.PI) / 180)], E0: P2 | undefined = up === undefined ? undefined : upAt(up);
  /** with a fixed upper arm: it swings outwards until enough of the forearm is seen */
  const elbow = (W: P2): P2 => { if (E0) { let v = up!, X = E0, d = dist(X, W); while (d < q.a2 * 0.54 && v > 114) { v -= 2; X = upAt(v); d = dist(X, W); } if (d >= q.a2 * 0.34 && d <= q.a2 * 1.07) return X; if (d < q.a2 * 0.34) return joint(C, W, q.a1, q.a2 * 0.42, el); return joint(C, W, q.a1, q.a2, [W[0] - C[0] > 0 === s > 0 && W[1] < C[1] + 20 ? s * 0.4 : s, 1]); } return joint(C, W, a1, a2, el); };
  let pos: P2 = [o.x ?? s * b.x, o.y ?? b.y]; pos = [pos[0] + (o.dx ?? 0) * u, pos[1] + (o.dy ?? 0) * u];
  const own = !!o.item, mi = m?.item, both1 = mi && HOLD[mi] ? HOLD[mi].k === "edge" || (HOLD[mi].r ?? 0) > 48 : false, my1 = o.item && HOLD[o.item] ? HOLD[o.item].k === "edge" || (HOLD[o.item].r ?? 0) > 48 : false;
  const two = !!m && m.g === g && !(o.item && mi) && (g === "carry" || g === "book" || g === "eyes" || (g === "hold" && (both1 || my1))), name = o.item ?? (two ? mi : undefined), src = own ? o : m;
  if (name && !THINGS[name]) throw new Error("no item " + name); if (name && !HOLD[name]) throw new Error("no hold for " + name);
  // the hand is small: its finger tips stay where the gesture needs them
  if (b.tip && o.x === undefined && o.y === undefined && (!name || g === "type")) { const h0 = o.hand ?? b.hand, a0 = s * (o.a ?? b.a ?? 0), c = h0 === "point" ? [26, -73] : h0 === "pinch" ? [65, -23] : [0, -60], v = turn([c[0] * thumbSide(a0, s, o.flip ?? b.flip), c[1]], a0), z = (hk / HAND - hk) * b.tip; pos = [pos[0] + v[0] * z, pos[1] + v[1] * z]; }
  let frame: Plan["frame"]; const done = (kind: Kind, E: P2, W: P2, x: Partial<Plan> = {}): Plan => ({ s, g, q, kind, C, E, W, pts: elbowLine(C, E, W, 0.2), behind: [], two, frame, far: dist(C, W) > (q.a1 + q.a2) * 1.05, ...x });
  /** a hand at `pos`: wrist, elbow and direction belong together */
  const free = (hand: HandName, a?: number, r = 0, at0: P2 = pos): { E: P2; W: P2; a: number } => {
    let ph = a ?? deg(at0[0] - C[0], at0[1] - C[1]), W: P2 = at0, E: P2 = at0;
    for (let i = 0; i < 7; i++) { const d = dir(ph); W = [at0[0] - d[0] * 40 * hk, at0[1] - d[1] * 40 * hk]; const far = dist(C, W), max = (a1 + a2) * 1.03; if (far > max) W = lerp(C, W, max / far); E = elbow(W); if (a !== undefined) break; ph = deg(W[0] - E[0], W[1] - E[1]) + r * s; }
    void hand; return { E, W, a: ph };
  };
  const onHand = (h: HandName, W: P2, a: number, flip?: boolean) => { const mm = thumbSide(a, s, flip); return { art: place(square(HANDS[h]()), W[0], W[1], a, mm * hk, hk), m: mm, at: (x: number, y: number): P2 => { const t = turn([x * mm * hk, y * hk], a); return [W[0] + t[0], W[1] + t[1]]; } }; };
  const abs = o.a !== undefined ? s * o.a : b.a !== undefined ? s * b.a : undefined;

  /** a fist around a stick, an edge or a handle at P; th = direction of its axis, undefined = the best one (a handle turns) */
  const fist = (P: P2, th: number | undefined, half: number, only?: "back" | "palm", ar: Around = {}) => {
    let E = E0 ?? joint(C, P, a1, a2 + 44 * hk, el), W = P, kind: "back" | "palm" = only ?? "back", w: P2 = [44, 0], t = th ?? 0;
    for (let i = 0; i < 8; i++) {
      if (th === undefined) { const d: P2 = [E[0] - P[0], E[1] - P[1]]; t = (Math.atan2(d[1] * s, d[0] * s) * 180) / Math.PI; const c = Math.abs(t); if (c < 42) t = Math.sign(t || 1) * 42; else if (c > 138) t = Math.sign(t) * 138; }
      const l = turn([E[0] - P[0], E[1] - P[1]], -t), al = (Math.atan2(l[1], l[0] * s) * 180) / Math.PI; if (!only) kind = Math.abs(al) <= 91 ? "back" : "palm"; // 91: a tool in line with the forearm always shows the back of the hand
      const A = ((kind === "back" ? clamp(al, -62, 62) : clamp(al < 0 ? al + 360 : al, 118, 242)) * Math.PI) / 180; w = kind === "back" ? [44 * Math.cos(A) + half - 11, 44 * Math.sin(A)] : [46 * Math.cos(A) - (half - 11) * 0.7, 46 * Math.sin(A) + (ar.r ?? 0) * 0.25];
      const v = turn([w[0] * s * hk, w[1] * hk], t); W = [P[0] + v[0], P[1] + v[1]]; E = elbow(W);
    }
    if (kind === "back") { const b1 = gripBack(w, half, ar); return { E, W, kind, art: place(b1.hand, P[0], P[1], t, s * hk, hk), behind: b1.behind.map((v) => placeAll(v, P[0], P[1], t, s * hk, hk)) }; }
    return { E, W, kind, art: place(gripPalm(w, half, ar), P[0], P[1], t, s * hk, hk), behind: [] as Poly[][] };
  };

  const NEAR = new Set(["chin", "face", "mouth", "nose", "brow", "hat", "ear", "salute", "heart", "stop", "thumb"]);
  if (g === "also") {
    const mp = mate === undefined ? undefined : planArm(q, -s, mate), F = mp?.frame, H2 = mi ? HOLD[mi] : undefined; if (!F || !H2) throw new Error("also: the other hand holds nothing"); const w2 = H2.two ?? { x: H2.x, y: H2.y + 84, half: H2.half, ax: H2.ax }, v = turn([w2.x * F.k * F.mx, w2.y * F.k], F.ir), P: P2 = [F.O[0] + v[0], F.O[1] + v[1]];
    if (w2.flat) { const f = free("flat", s * -100, 0, P), h = onHand("flat", f.W, f.a); return done("hug", f.E, f.W, { art: h.art, shares: true }); }
    const f = fist(P, F.ir + (w2.ax ?? 0) * F.mx, (w2.half * F.k) / hk); return done(f.kind, f.E, f.W, { art: f.art, behind: f.behind, shares: true });
  }
  const tipAt = (P: P2, a: number, mm: number): P2 => { const v = turn([65 * mm * hk, -63 * hk], a); return [P[0] - v[0], P[1] - v[1]]; };
  if (!name) {
    if (g === "nose") { const a = s * b.a!, W = tipAt(pos, a, -s), E = elbow(W); return done("free", E, W, { art: place(square(HANDS.nip()), W[0], W[1], a, -s * hk, hk), front: true }); }
    if (g === "pray" || g === "clap") { const B = g === "clap" ? CLAP : PRAY, W: P2 = [s * B[0] * hk, pos[1] + B[1] * hk], E = elbow(W); return done("free", E, W); }
    const hand = o.hand ?? b.hand; if (hand === "none") { const f = free("rest", abs, 0); return done("free", f.E, f.W); }
    const f = free(hand, abs, o.r ?? b.r ?? 0), h = onHand(hand, f.W, f.a, o.flip ?? b.flip); return done("free", f.E, f.W, { art: h.art, front: o.x !== undefined || o.y !== undefined || NEAR.has(g) || g === "pull", late: g === "pull" });
  }

  // ---- with a thing
  const T = THINGS[name], H = HOLD[name], k = src!.is ?? (g === "cradle" ? 1.4 : (hk < 0.8 * HAND && !["pole", "type"].includes(g) ? 0.86 : 1) * (H.k === "round" && H.r! <= 48 ? 0.86 : 1)), own1 = own ? s : -s, near = g === "hold" || g === "carry" || g === "side" || g === "low" || g === "book", hang = g === "side" || g === "low";
  let mx = T.flip && !H.mir && own1 < 0 ? -1 : 1, ir = src!.ir ?? (H.up || H.k === "edge" || H.k === "round" ? 0 : hang ? s * 104 : H.deg !== undefined ? s * H.deg : g === "raise" ? s * 16 : g === "tool" ? s * 34 : g === "neck" ? s * 60 : 0);
  /** where a point of the thing is when the thing stands at (ox, oy) */
  const pt = (x: number, y: number): P2 => turn([x * k * mx, y * k], ir);
  const drawAt = (ox: number, oy: number) => (frame = { O: [ox + (own ? o.ix ?? 0 : 0), oy + (own ? o.iy ?? 0 : 0)], ir, k, mx }, own) ? (c: G) => at(c, ox + (o.ix ?? 0), oy + (o.iy ?? 0), ir, [k * mx, k], () => T.draw(c, name === "flag" && g !== "pole" ? 130 : name === "longbow" ? (Math.abs(ox) + 34 * u) / k : Math.max(60, -oy / k - 4), o.ic, near)) : undefined;
  const put = (P: P2, x: number, y: number) => { const v = pt(x, y); return drawAt(P[0] - v[0], P[1] - v[1]); };

  // the point of the thing that belongs to the face goes exactly there
  if (H.pt && (g === "eye" || g === "lips" || g === "ear")) { const f: P2 = g === "ear" ? [s * 112 * q.hs, q.hy + 4 * q.hs] : [s * b.x, b.y], a = pt(H.x, H.y), c = pt(H.pt[0], H.pt[1]); pos = [(o.x ?? f[0]) + (o.dx ?? 0) * u + a[0] - c[0], (o.y ?? f[1]) + (o.dy ?? 0) * u + a[1] - c[1]]; }
  if (g === "write") {
    if (!H.pen) throw new Error("no pen: " + name); let T1: P2 = pos; const mp = mi && mate !== undefined ? planArm(q, -s, mate) : undefined, F = mp?.frame, bx = mi ? HOLD[mi]?.box : undefined;
    if (F && bx) { const v = turn([((bx[0] + bx[2]) / 2) * F.k * F.mx, ((bx[1] + bx[3]) / 2) * F.k], F.ir); T1 = [F.O[0] + v[0] + (s * 4 + (o.dx ?? 0)) * u, F.O[1] + v[1] + (o.dy ?? 0) * u]; }
    const a = s * (o.a ?? -84), mm = -s, v = turn([42 * mm * hk, -101 * hk], a), W: P2 = [T1[0] - v[0], T1[1] - v[1]], E = elbow(W), [px, py, pd] = H.pen;
    return done("palm", E, W, { art: place(square(HANDS.write()), W[0], W[1], a, mm * hk, hk), late: true, item: (c) => at(c, W[0], W[1], a, [mm * hk, hk], () => at(c, 42, -101, pd, k / hk, () => { c.translate(-px, -py); T.draw(c, 60, o.ic, true); })) });
  }
  if (g === "type") { const f = free("keys", abs, 0), h = onHand("keys", f.W, f.a); return done("under", f.E, f.W, { art: h.art, shares: true, item: put([0, q.W + 62 * u], H.x, H.y) }); }
  if (g === "cradle") { if (own1 < 0) mx = -1; const f = free("flat", s * (own ? -70 : -88), 0, own ? [s * 60 * u, pos[1] + 16 * u] : [s * -4 * u, pos[1] + 72 * u]), h = onHand("flat", f.W, f.a); return done("hug", f.E, f.W, { art: h.art, shares: true, item: put([0, pos[1] - 10 * u], H.x, H.y) }); }
  if (H.k === "wear") { const f = free("fist", abs, 0), a = f.a; ir = a; return done("wear", f.E, f.W, { item: put(f.W, H.x, H.y) }); }
  const box = H.box;
  if (H.k === "round") {
    const r = (H.r! * k) / hk;
    if (two) { const c: P2 = [((own ? o : m!).dx ?? 0) * u, pos[1]], f = fist(c, 0, r, "back", { r }); return done("back", f.E, f.W, { art: f.art, behind: f.behind, item: put(c, H.x, H.y) }); }
    if (H.r! > 48 && hang) { const f = free("flat", s * 166), h = onHand("flat", f.W, f.a), t = h.at(2, -84), c = pt(H.x, H.y); return done("hug", f.E, f.W, { art: h.art, item: drawAt(t[0] - c[0], t[1] + H.r! * k * 0.8 - c[1]) }); }
    if (H.r! > 48 && g !== "hold") { const f0 = free("tray", abs, 0), a = clamp(f0.a, -14, 14), f = free("tray", a), h = onHand("tray", f.W, a), t = h.at(4, -47), c = pt(H.x, H.y + H.r!); return done("tray", f.E, f.W, { art: h.art, item: drawAt(t[0] - c[0], t[1] - c[1]) }); }
    // a big ball in one hand sits on the hip: the arm lies around it, the flat hand is on its front (nobody closes one hand around a ball)
    if (H.r! > 48 && g === "hold") {
      const R0 = H.r! * k, B: P2 = [s * (q.hw + R0 * 0.2), q.W + R0 * 0.72], W: P2 = [B[0] + s * R0 * 0.8, B[1] - R0 * 0.08], E = joint(C, W, q.a1, q.a2 * 0.7, [s, 0]), h = onHand("flat", W, deg(W[0] - E[0], W[1] - E[1]) + s * 38);
      return done("hug", E, W, { art: h.art, item: put(B, H.x, H.y) });
    }
    if (g === "hold") pos = [pos[0] - s * (r - 11) * hk * 0.8, pos[1]];
    const f = fist(pos, 0, r, undefined, { r }); return done(f.kind, f.E, f.W, { art: f.art, behind: f.behind, item: put(pos, H.x, H.y) });
  }
  if (two || (H.k === "edge" && near)) {
    if (!box) throw new Error("no box for two hands: " + name);
    // the thing hangs before the body, the hands close around its side edges
    const [x0, y0, x1, y1] = box, mid: P2 = [(x0 + x1) / 2, (y0 + y1) / 2], c = pt(mid[0], mid[1]), O: P2 = two ? [((o.g ? o.dx ?? 0 : 0)) * u - c[0], pos[1] - c[1]] : hang ? [pos[0] - c[0], pos[1] - c[1]] : [s * 8 * u - c[0], pos[1] - 6 * u - c[1]], X = s * mx > 0 ? x1 : x0, gy = y0 + (y1 - y0) * (two ? 0.6 : 0.62), e = pt(X, gy), v = turn([-s * 11 * hk, 0], ir), P: P2 = [O[0] + e[0] + v[0], O[1] + e[1] + v[1]];
    if (hang) { const f = free("card", s * 180), h = onHand("card", f.W, f.a), t = h.at(6, -54), e2 = pt(mid[0], y0); return done("card", f.E, f.W, { art: h.art, item: drawAt(t[0] - e2[0], t[1] - e2[1]) }); }
    const f = fist(P, ir, 11, "back"); return done("back", f.E, f.W, { art: f.art, behind: f.behind, item: drawAt(O[0], O[1]) });
  }
  if (H.k === "edge") { const f0 = free("card", abs, 0), a = clamp(f0.a, -34, 34), f = free("card", a), h = onHand("card", f.W, a), t = h.at(5, -56), e = pt((box![0] + box![2]) / 2, box![3]); return done("card", f.E, f.W, { art: h.art, item: drawAt(t[0] - e[0], t[1] - e[1]) }); }
  if (H.k === "tray") { const f0 = free("tray", abs, 0), a = clamp(f0.a, -14, 14), f = free("tray", a), h = onHand("tray", f.W, a), t = h.at(4, -47), c = pt(H.x, H.y); return done("tray", f.E, f.W, { art: h.art, item: drawAt(t[0] - c[0], t[1] - c[1]) }); }
  if (H.k === "pinch" && H.pt && g === "lips") { const a = s * 14, W = tipAt(pos, a, -s), E = elbow(W); return done("pinch", E, W, { art: place(square(HANDS.pinch()), W[0], W[1], a, -s * hk, hk), item: put(pos, H.x, H.y) }); }
  if (name === "coin") { const f = free("rim", abs, 0), h = onHand("rim", f.W, f.a), t = h.at(62, -60); return done("hug", f.E, f.W, { art: h.art, item: put(t, H.x, H.y) }); }
  if (H.k === "pinch") { const f = free("pinch", abs, 0), h = onHand("pinch", f.W, f.a), t = h.at(65, -63); return done("pinch", f.E, f.W, { art: h.art, item: put(t, H.x, H.y) }); }
  if (H.k === "hug") { const f = free("flat", s * -76), h = onHand("flat", f.W, f.a); return done("hug", f.E, f.W, { art: h.art, item: put([pos[0], pos[1]], H.x, H.y) }); }
  // a stick or a handle
  if (g === "hold" && H.half > 24) pos = [pos[0] - s * ((H.half * k) / hk - 11) * hk * 0.8, pos[1]];
  const loop = H.k === "loop"; const run = () => fist(pos, loop ? undefined : ir + (H.ax ?? 0) * mx, (H.half * k) / hk, undefined, H.tip !== undefined ? { tip: H.tip } : {}); let f = run();
  if (H.mir) { const want = (f.kind === "back" ? -s : s) as 1 | -1; if (mx !== want) { mx = want; f = run(); } }
  return done(f.kind, f.E, f.W, { art: f.art, behind: f.behind, item: put(pos, H.x, H.y) });
};

// ---------------- painting ----------------
export type Dress = { /** a strong man with bare arms: round shoulder, biceps, triceps, thick forearm */ muscle?: boolean; aw: number; slv: string; col: string; cuff?: string; c2: string; skin: string; glove?: string; pat?: string; patCol?: string; flare?: boolean; ring?: string; linen?: string; bandCol?: string };
/** a tube outline as a skin shape, open at the start */
const tubePoly = (pts: P2[], w0: number, w1: number): Poly => { const n = pts.length - 1, T = lengthOf(pts) || 1, A: Poly = [], B: Poly = []; let run = 0; for (let i = 0; i <= n; i++) { if (i) run += dist(pts[i], pts[i - 1]); const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l, w = w0 + ((w1 - w0) * run) / T; A.push([pts[i][0] + x * w, pts[i][1] + y * w]); B.push([pts[i][0] - x * w, pts[i][1] - y * w]); } const r: Poly = [...A, ...B.reverse()]; r.open = true; return r; };
/** the pattern of the cloth goes around the sleeve */
const cloth = (g: G, pts: P2[], w: number, kind?: string, col = "#ffffff", J?: P2, part?: 0 | 1) => { if (!kind) return; const T = lengthOf(pts);
  let run = 0, dJ = 0, near = 1e9; if (J) for (let i = 1; i < pts.length; i++) { run += dist(pts[i], pts[i - 1]); const d = dist(pts[i], J); if (d < near) { near = d; dJ = run; } } if (near > w * 1.2) dJ = 0; const mine = (d: number) => part === undefined || !dJ || (part === 0 ? d < dJ - 12 : d > dJ - 12);
  const first = (step: number, d0: number) => (dJ ? dJ - Math.floor((dJ - 8) / step) * step : d0), ring = (d: number, lw: number) => { if (!mine(d)) return; const [p, q] = sub(pts, d / T, Math.min(1, (d + 6) / T)), l = dist(p, q) || 1, x = -(q[1] - p[1]) / l, y = (q[0] - p[0]) / l; L(g, `M${p[0] + x * w * 1.4},${p[1] + y * w * 1.4} L${p[0] - x * w * 1.4},${p[1] - y * w * 1.4}`, lw, col); };
  if (kind === "quilt") for (let d = first(44, 46); d < T - 10; d += 44) ring(d, 5.5);
  else if (kind === "stripe") for (let d = first(40, 24); d < T; d += 40) ring(d, 17); else if (kind === "check") { g.save(); g.globalAlpha *= 0.6; for (let d = first(42, 20); d < T; d += 42) ring(d, 13); L(g, "M" + pts.map((p) => p.join(",")).join(" L"), 13, col); g.restore(); }
  else if (kind === "vstripe") for (const o of [-0.5, 0, 0.5]) L(g, "M" + pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = dist(a, b) || 1; return [p[0] - ((b[1] - a[1]) / l) * w * o * 1.7, p[1] + ((b[0] - a[0]) / l) * w * o * 1.7].join(","); }).join(" L"), 7, col);
  else if (kind === "dots") for (let d = 14, r = 0; d < T; d += 26, r++) { const [p, q] = sub(pts, d / T, Math.min(1, (d + 6) / T)), l = dist(p, q) || 1, x = -(q[1] - p[1]) / l, y = (q[0] - p[0]) / l; for (const o of r % 2 ? [-0.5, 0.5] : [0]) dot(g, p[0] + x * w * o, p[1] + y * w * o, 6, col); }
};
/** paints one arm. from = "elbow": only the forearm, the hand and the thing (they lie over everything that was drawn before); "all" without the thing: the first pass */
export const paintArm = (g: G, p: Plan, d: Dress, o: { from?: "elbow" | number; thing?: boolean; part?: "under" | "top" } = {}) => {
  const { hk } = p.q, T = lengthOf(p.pts), tE = dist(p.C, p.E) / (dist(p.C, p.E) + dist(p.E, p.W)), half = o.from !== undefined, bare = d.slv === "none" || d.slv === "short" || d.slv === "roll" || d.slv === "puff", t0 = typeof o.from === "number" ? o.from : half ? Math.min(0.94, tE + (bare ? 0.05 : 0.02)) : 0, ink = OL * 0.92, hc = d.glove ?? d.skin, wr = WRIST * hk, aw = d.aw;
  const cutAt = bare ? 0 : 1 - (d.slv === "wide" ? 26 : 17) * hk / T, w0 = d.slv === "none" ? aw - OL / 2 : aw * 0.7, mus = !!d.muscle && bare, wMid = mus ? w0 * 0.86 : w0 + (wr - w0) * 0.62;
  const wAt = (t: number) => (t < tE ? w0 + (wMid - w0) * (t / tE) : wMid + (wr - wMid) * ((t - tE) / (1 - tE)) + (mus && t < tE + 0.36 ? (aw / 6.5) * Math.sin((Math.PI * (t - tE)) / 0.36) ** 2 : 0));
  const tight = bend(p.C, p.E, p.W) < (d.pat && d.pat !== "dots" && !bare ? 84 : 48), J = tight ? p.E : undefined, straight = (a: P2, b: P2): P2[] => [a, lerp(a, b, 0.5), b], upperSkin = (): Poly[] => [disc(p.C[0], p.C[1], w0), tubePoly(straight(p.C, p.E), w0, wMid), disc(p.E[0], p.E[1], wMid), ...muscles];
  const at1 = (t: number): P2 => (t > 0.995 ? p.W : sub(p.pts, t, Math.min(1, t + 0.01))[0]);
  const skinPart = (a: number, z = 1): Poly[] => { if (tight && a < tE + 0.06) return [disc(p.E[0], p.E[1], wMid), tubePoly(straight(p.E, at1(z)), wMid, wAt(z))]; const z0 = Math.max(a, tE - 0.14), z1 = Math.min(z, tE + (mus ? 0.38 : 0.14)); if (z1 - z0 < 0.02) return [tubePoly(sub(p.pts, a, z), wAt(a), wAt(z))]; const l: Poly[] = [], n = Math.ceil(((z1 - z0) * T) / 3); for (let i = 0; i <= n; i++) { const t = z0 + ((z1 - z0) * i) / n; l.push(disc(...at1(t), wAt(t))); } if (a < z0 - 0.01) l.push(tubePoly(sub(p.pts, a, z0 + 0.012), wAt(a), wAt(z0))); if (z > z1 + 0.01) l.push(tubePoly(sub(p.pts, z1 - 0.012, z), wAt(z1), wAt(z))); return l; };
  
  /** the muscles of a strong man: t along the upper arm (146 = the elbow), v across it (plus = the side of the forearm, the biceps) */
  const lu = dist(p.C, p.E) || 1, ux = (p.E[0] - p.C[0]) / lu, uy = (p.E[1] - p.C[1]) / lu, ns = uy * (p.W[0] - p.E[0]) - ux * (p.W[1] - p.E[1]) >= 0 ? 1 : -1, loc = (t: number, v: number): P2 => [p.C[0] + ux * t * (lu / 146) + uy * ns * v * (aw / 36), p.C[1] + uy * t * (lu / 146) - ux * ns * v * (aw / 36)];
  const blob = (t: number, v: number, a: number, b: number): Poly => Array.from({ length: 48 }, (_, i) => loc(t + a * Math.cos((i * Math.PI) / 24), v + b * Math.sin((i * Math.PI) / 24))), muscles: Poly[] = mus ? [blob(12, 10, 42, 36), blob(92, 17, 46, 33), blob(82, -10, 56, 31)] : [];
  /** a real elbow instead of the bend of a pipe */
  const cap: Poly[] = mus && !tight ? Array.from({ length: 11 }, (_, i) => { const m = lerp(lerp(lerp(p.E, p.C, 0.08), p.E, i / 10), lerp(p.E, lerp(p.E, p.W, 0.08), i / 10), i / 10); return disc(m[0], m[1], wMid - 0.4); }) : [];
  const musLines = () => {
    const m = (l: P2[]) => { const [a, b, c] = l.map(([t, v]) => loc(t, v)); return `M${a} Q${b} ${c}`; }, b = bend(p.C, p.E, p.W);
    L(g, m([[114, 6], [92, -10], [64, -6]]), 5, skinDk(d.skin, 2)); L(g, m([[48, 31], [50, 12], [36, -6]]), 5.5); if (tight) return;
    if (b > 75 && b < 112) L(g, m([[122.5, 43], [128, 30], [126, 14]]), 5.5); else fold(g, p.C, p.E, p.W, wMid, skinDk(d.skin, 2.2), 0.8);
  };
  const root = bare && !half && !tight ? [disc(p.C[0], p.C[1], w0)] : [], joint1: Poly[] = [disc(p.W[0], p.W[1], wr)];
  const g1 = Math.max(0, 1 - 34 * hk / T), joined: Poly[] = d.glove ? [...skinPart(Math.max(t0, g1)), ...joint1] : [...root, ...(half || tight ? [] : [...muscles, ...cap]), ...skinPart(bare ? t0 : Math.max(t0, cutAt - 0.1)), ...joint1];
  const skin0 = (part: "all" | "arm" | "over") => {
    if (tight && bare && !half && part !== "over") { skinGroup(g, upperSkin(), d.skin, ink, undefined, hk); if (mus) musLines(); }
    if (d.glove && bare && part !== "over") { skinGroup(g, [...root, ...skinPart(t0)], d.skin, ink, undefined, hk); }
    if (p.art && part === "over" && !bare && !d.glove) { // the skin patch at the root of the thumb never lies over the end of the sleeve (only the patch: fingers may)
      const [a, b] = sub(p.pts, cutAt - 0.012, cutAt), n = dist(a, b) || 1, ex = (b[0] - a[0]) / n, ey = (b[1] - a[1]) / n, r = (OL * pen(g)) / 2, w = Math.max(aw * 0.74, wr + 8 * hk) + r + 4, q = (t: number, v: number): P2 => [b[0] + ex * t - ey * v, b[1] + ey * t + ex * v];
      paintHand(g, p.art, hc, ink, joined, hk, part, [q(r, -w), q(r, w), q(-60, w), q(-60, -w)]);
    } else if (p.art) paintHand(g, p.art, hc, ink, joined, hk, part); else if (part !== "over" && p.kind !== "wear") skinGroup(g, joined, hc, ink, undefined, hk);
    if (d.glove && part !== "over") { limb(g, sub(p.pts, Math.max(0, g1 - 0.02), g1 + (13 * hk) / T), wr * 1.32, wr * 1.26, hc, { ol: 6.5 }); }
    if (bare && part !== "over" && !d.glove && !tight) { if (!mus) fold(g, p.C, p.E, p.W, wMid, skinDk(d.skin, 2.2), 0.8); else if (!half) musLines(); }
  };
  /** second pass of a bare arm: it begins at a straight cut, so no round line runs across the elbow */
  const skin = (part: "all" | "arm" | "over") => {
    if (!half || !bare || tight || typeof o.from === "number") return skin0(part);
    const c = at1(t0), n = dist(p.E, p.W) || 1, x = ((p.W[0] - p.E[0]) / n) * 1200, y = ((p.W[1] - p.E[1]) / n) * 1200;
    clip(g, `M${c[0] - y},${c[1] + x} L${c[0] - y + x},${c[1] + x + y} L${c[0] + y + x},${c[1] - x + y} L${c[0] + y},${c[1] - x}Z`, () => skin0(part));
  };
  const sleeve = () => {
    if (d.slv === "none" || (half && bare)) return; const c = d.col, ends = { ball: true, open0: true, ramp: [aw * 0.9, aw * 2.3] as [number, number] }, pat = (pts: P2[], w: number) => (part?: 0 | 1) => cloth(g, pts, w, d.pat, d.patCol, p.E, part);
    const body = () => {
      if (d.slv === "wide") { const pts = sub(p.pts, 0, cutAt); limb2(g, pts, aw, aw * 1.5, c, { ...ends, inside: pat(pts, aw * 1.5) }, J, half); if (bend(p.C, p.E, p.W) > 92) fold(g, p.C, p.E, p.W, aw * 1.2); limb(g, sub(p.pts, cutAt - 0.09, cutAt), aw * 1.46, aw * 1.54, d.ring ?? c, { ol: 6.5 }); return; }
      if (d.slv === "puff") { const t = (68 / T) * (aw / 20); limb(g, sub(p.pts, 0, t), aw * 1.36, aw * 1.3, c, ends); limb(g, sub(p.pts, t - 0.02, t + 14 / T), aw * 0.98, aw * 0.94, d.cuff ?? d.c2, { ol: 6.5 }); return; }
      if (bare) { const t = (d.slv === "roll" ? 0.36 : 0.33), pts = sub(p.pts, 0, t), w1 = aw * (d.slv === "roll" ? 0.96 : 1.02); limb(g, pts, aw, w1, c, { ...ends, inside: pat(pts, aw) }); if (d.slv === "roll") limb(g, sub(p.pts, t - 0.05, t + 0.015), aw * 1.06, aw * 1.06, lt(c, 0.3), { ol: 6.5 }); else L(g, seam(pts, w1, 11), 4.5, mix(c, INK, 0.42)); return; }
      const pts = sub(p.pts, 0, cutAt), w1 = Math.max(aw * 0.74, wr + 8 * hk); limb2(g, pts, aw, d.flare ? aw * 1.05 : w1, c, { ...ends, inside: pat(pts, aw) }, J, half); if (!tight) fold(g, p.C, p.E, p.W, (aw + w1) / 2 - 1);
      if (d.linen) limb(g, sub(p.pts, cutAt - 0.02, cutAt + (8 * hk) / T), wr + 5 * hk, wr + 5 * hk, d.linen, { ol: 6.5 });
      if (d.linen) { limb(g, sub(p.pts, cutAt - 0.1, cutAt), aw + (w1 - aw) * 0.9, w1, c); clip(g, bandArea(sub(p.pts, Math.max(0, cutAt - 0.14), cutAt - 0.06), aw), () => limb2(g, pts, aw, w1, c, { ...ends, inside: pat(pts, aw) }, J, half)); }
      if (d.bandCol) { const b = sub(p.pts, cutAt - (46 * hk) / T, cutAt - (20 * hk) / T); limb(g, b, w1 + 1, w1 + 0.5, d.bandCol, { ol: 6.5 }); }
      if (d.cuff) limb(g, sub(p.pts, cutAt - (d.flare ? 50 : 24) / T, cutAt), d.flare ? aw * 1.12 : w1 + 2.5, d.flare ? aw * 1.24 : w1 + 2.5, d.cuff, { ol: 6.5 }); else L(g, seam(pts, d.flare ? aw * 1.05 : w1, 13), 4.5, mix(c, INK, 0.42));
    };
    if (half) band(g, grow(sub(p.pts, t0, 1), 0, 40), aw * (d.slv === "wide" ? 1.7 : d.flare ? 1.36 : 1.14) + 8, body); else body();
    if (half && !d.pat && !d.flare && d.slv !== "wide") { // the cut across the sleeve must not show as a hairline
      const [a, b] = sub(p.pts, t0, 1), l = dist(a, b) || 1, x = (-(b[1] - a[1]) / l) * aw * 1.3, y = ((b[0] - a[0]) / l) * aw * 1.3; limb2(g, sub(p.pts, 0, cutAt), aw, Math.max(aw * 0.74, wr + 8 * hk), c, { ...ends, heal: [[a[0] + x, a[1] + y], [a[0] - x, a[1] - y]] }, J, true); if (!tight) fold(g, p.C, p.E, p.W, (aw + Math.max(aw * 0.74, wr + 8 * hk)) / 2 - 1); }
  };
  if (p.sleeveOnly) { sleeve(); return; }
  if (p.kind === "wear") spy(g, p.W[0], p.W[1], 100 * hk); else if (p.art) { let x = 0, y = 0, n = 0; for (const l of [...p.art.arm, ...(p.art.over ?? []).flat()]) for (const v of l) { x += v[0]; y += v[1]; n++; } spy(g, x / n, y / n, 84 * hk); }
  const thing = o.thing === false ? undefined : p.item, arm = () => { skin("all"); sleeve(); };
  const split = p.kind === "palm" || p.kind === "card" || p.kind === "pinch";
  if (p.kind === "under") { if (o.part !== "top") arm(); return; }
  if (o.part === "under") { if (split) { skin("arm"); sleeve(); } else if (p.kind === "back") for (const b of p.behind) skinGroup(g, b, hc, ink, undefined, hk); return; }
  if (o.part === "top") { if (split) skin("over"); else arm(); return; }
  if (o.thing === false && p.kind !== "free") { // first pass: the shape of the arm, the grip comes later
    if (p.kind === "back" || p.kind === "hug") { arm(); return; } skin("arm"); sleeve(); return; }
  if (p.kind === "back") { for (const b of p.behind) skinGroup(g, b, hc, ink, undefined, hk); thing?.(g); arm(); }
  else if (p.kind === "hug") { thing?.(g); arm(); }
  else if (p.kind === "tray" || p.kind === "wear") { arm(); thing?.(g); }
  else if (p.kind === "free") arm(); else { skin("arm"); sleeve(); thing?.(g); skin("over"); }
};
/** the area of a piece of the sleeve, with room around it */
const bandArea = (pts: P2[], w: number) => { const [a, b] = [pts[0], pts[pts.length - 1]], l = dist(a, b) || 1, x = (-(b[1] - a[1]) / l) * w * 1.6, y = ((b[0] - a[0]) / l) * w * 1.6; return `M${a[0] + x},${a[1] + y} L${b[0] + x},${b[1] + y} L${b[0] - x},${b[1] - y} L${a[0] - x},${a[1] - y}Z`; };
/** a thin sewing line across the sleeve, d units before its end */
const seam = (pts: P2[], w: number, d: number) => { const T = lengthOf(pts), [p, q] = sub(pts, 1 - (d + 5) / T, 1 - d / T), l = dist(p, q) || 1, x = -(q[1] - p[1]) / l, y = (q[0] - p[0]) / l, k = w - OL / 2; return `M${p[0] + x * k},${p[1] + y * k} L${p[0] - x * k},${p[1] - y * k}`; };
/** a thing in both hands: what lies behind it, the thing, then what lies over it */
export const paintTwo = (g: G, ps: Plan[], d: Dress) => { for (const p of ps) paintArm(g, p, d, { from: "elbow", part: "under" }); for (const p of ps) p.item?.(g); for (const p of ps) paintArm(g, p, d, { from: "elbow", part: "top" }); };
/** both palms together in front of the chest; the sleeves come after this */
export const paintPalms = (g: G, ps: Plan[], d: Dress) => { const { hk } = ps[0].q, clap = ps[0].g === "clap", y = ps[0].W[1] - (clap ? CLAP : PRAY)[1] * hk, wr = WRIST * hk; spy(g, 0, y - 50 * hk, 90 * hk); paintPray(g, d.glove ?? d.skin, OL * 0.92, ps.flatMap((p) => { const T = lengthOf(p.pts); return [tubePoly(sub(p.pts, d.slv === "long" || d.slv === "wide" ? 1 - (44 * hk) / T : 0.56, 1), wr * 1.12, wr), disc(p.W[0], p.W[1], wr)]; }), hk, (l) => placeAll(l, 0, y, 0, hk, hk), clap); };
void dk; void S; void mix; export type { Hold1 };
