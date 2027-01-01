// Drawing kit of the space film: painted sets in depth layers, one ink line, people from the character library.
import { G, INK, TAU, S, L, cel, clip, at, both, ell, rr, poly, dot, star, lobes as lobes0, bend, tube, dk, lt, mix, P2 } from "../../characters/draw";
import { person, Look, Pose } from "../../characters/body";
import { PEOPLE_A } from "../../characters/people-a";
import { PEOPLE_B } from "../../characters/people-b";
import { PEOPLE_NEW } from "../../characters/people-new";
import { THINGS } from "../../characters/items";
import { CREATURES } from "../../characters/creatures";
import { face } from "../../characters/head";
import { continents, streaks, dusk } from "./globe";
export { INK, TAU, S, L, cel, clip, at, both, ell, rr, poly, dot, star, bend, tube, dk, lt, mix, face };
/** puffs; a puff that is still smaller than its outline is left out (a negative radius stopped a render) */
export const lobes = (g: G, list: [number, number, number][], ...r: any[]) => { const l = list.filter((v) => v[2] > 12); if (l.length) (lobes0 as any)(g, l, ...r); };
export type { G, P2, Pose };
/** t = film time in seconds, cam = camera of the shot */
export type C = { g: G; t: number; cam: { x: number; y: number; z: number } };
export const W = 1920, H = 1080;
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const io = (x: number) => { const u = cl(x); return u * u * u * (u * (6 * u - 15) + 10); };
export const out = (x: number) => 1 - (1 - cl(x)) ** 3;
export const pop = (u: number, d = 0.32) => (u <= 0 ? 0 : u >= d * 2 ? 1 : 1 - Math.exp((-6 * u) / d) * Math.cos((u / d) * 5));
export const mx = (a: number, b: number, u: number) => a + (b - a) * u;
export const rnd = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
export const alpha = (g: G, a: number, fn: () => void) => { if (a <= 0.004) return; g.save(); g.globalAlpha *= Math.min(1, a); fn(); g.restore(); };
export const put = (g: G, x: number, y: number, s: number, fn: () => void, rot = 0) => { if (s <= 0.01) return; at(g, x, y, rot, s, fn); };
/** a layer at depth d: 0 = does not move with the camera (sky), 1 = the main plane, more = in front */
export const layer = (c: C, d: number, fn: () => void) => { const { g, cam } = c, z = 1 + (cam.z - 1) * d; g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2 - cam.x * d, -H / 2 - cam.y * d); fn(); g.restore(); };
export const vgrad = (g: G, y0: number, y1: number, ...cs: string[]) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((v, i) => q.addColorStop(i / (cs.length - 1), v)); return q; };
export const glow = (g: G, x: number, y: number, r: number, col: string, a = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, col.slice(0, 7) + "00"); alpha(g, a, () => { g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }); };

// ---------------- words on the picture ----------------
export type TO = { ol?: number; al?: CanvasTextAlign; font?: string; rot?: number; s?: number };
export const T = (g: G, s: string, x: number, y: number, size: number, col = "#fff", o: TO = {}) => put(g, x, y, o.s ?? 1, () => { g.font = o.font ? `900 ${size}px ${o.font}` : `400 ${size}px Impact`; g.textAlign = o.al ?? "center"; g.textBaseline = "middle"; g.lineJoin = "round"; const w = o.ol ?? size * 0.17; if (w) { g.lineWidth = w; g.strokeStyle = INK; g.strokeText(s, 0, 0); } g.fillStyle = col; g.fillText(s, 0, 0); }, o.rot ?? 0);
export const TB = (g: G, s: string, x: number, y: number, size: number, col = INK, o: TO = {}) => T(g, s, x, y, size, col, { ol: 0, font: "'Trebuchet MS'", ...o });
/** a rubber stamp that lands: u = seconds since it lands */
export const stamp = (g: G, s: string, x: number, y: number, size: number, col: string, u: number, rot = -4) => { if (u <= 0) return; alpha(g, u / 0.06, () => T(g, s, x, y, size, col, { rot, s: 1 + 1.2 * Math.max(0, 1 - u / 0.14) ** 2 })); };

// ---------------- people ----------------
const LOOKS = new Map([...PEOPLE_A, ...PEOPLE_B, ...PEOPLE_NEW].map((p) => [p.id, p.look]));
const LK = (build: string, head: Look["head"], top: Look["top"], c: string, o: Partial<Look> = {}): Look => ({ build, head, top, c, ...o });
/** own faces of this film, built from library parts; nobody is drawn after a photo */
const OWN: Record<string, Look> = {
  flandro: LK("slim", { hair: "side", hairCol: "#6a4028", specs: "round" }, "shirt", "#ffffff", { sleeve: "short", tie: "#c7402f", pants: "#4f5a86", shoe: "#4a3428" }),
  astro: LK("man", { hair: "quiff", hairCol: "#3a2a2c" }, "blazer", "#b9834a", { shirt: "#e2653c", pants: "#6a4a3a", shoe: "#4a3428" }),
  lead: LK("woman", { hair: "bob", hairCol: "#d8d4e4", specs: "half", lash: true, earring: "#ffc52e" }, "blazer", "#2f8f8a", { shirt: "#ffffff", pants: "#3b4256", shoes: "heel", shoe: "#3a3248" }),
  nick: LK("kid", { hair: "bowl", hairCol: "#6a4028", freckles: true }, "tee", "#e2453c", { c2: "#ffffff", legs: "shorts", pants: "#3f5a9a", sock: "#ffffff", shoes: "sneaker", shoe: "#3f8fdc" }),
  bach: LK("stout", { hair: "perm", hairCol: "#ece8f2" }, "frock", "#8a3a4a", { c2: "#ffc52e", shirt: "#ffffff", legs: "breeches", pants: "#5a2f3c", sock: "#ffffff", shoes: "buckle", shoe: "#3a3248" }),
  rock: LK("slim", { hair: "slick", hairCol: "#241c22", mous: "pencil", skin: "#8a5636" }, "suit", "#c9405a", { shirt: "#ffffff", bow: "#2c2a40", pants: "#c9405a" }),
  gamelan: LK("woman", { hair: "bun", hairCol: "#2c2430", flower: "#ffd23a", lash: true, earring: "#ffc52e", skin: "#d89a68" }, "dress", "#1f9a8a", { c2: "#ffc52e", skirt: "slim", belt: "#ffc52e", shoes: "sandal", shoe: "#7a5a3a" }),
  mariachi: LK("stout", { hat: "straw", mous: "droop", hairCol: "#2c2430", skin: "#d89a68" }, "jacket", "#33304c", { c2: "#ffc52e", shirt: "#ffffff", bow: "#e2453c", pants: "#33304c", shoes: "boot", shoe: "#4a3428", belt: "#ffc52e" }),
  drummer: LK("man", { hair: "crew", hairCol: "#241c22", beard: "trim", skin: "#7a4a32" }, "kurta", "#f0a02e", { c2: "#2fa56a", pants: "#f0a02e", shoes: "sandal", shoe: "#5a3a26" }),
  bengali: LK("man", { hair: "side", hairCol: "#2c2430", specs: "round", skin: "#c98a5c" }, "kurta", "#f4efe2", { c2: "#3f8fdc", pants: "#fbf8f0", shoes: "sandal", shoe: "#7a5a3a" }),
  punjabi: LK("man", { hat: "pagri", hatCol: "#e2653c", beard: "trim", mous: "handlebar", hairCol: "#2c2430", skin: "#c98a5c" }, "kurta", "#2fa56a", { c2: "#ffc52e", pants: "#fbf8f0", shoes: "sandal", shoe: "#7a5a3a" }),
  swedish: LK("woman", { hair: "flip", hairCol: "#f0c25a", lash: true, blush: true }, "dress", "#3f8fdc", { c2: "#ffd23a", skirt: "a", shoes: "heel", shoe: "#ffd23a" }),
};
/** a person of the library: "eng4" = "voyager/eng4", or the full name "life/singer" */
export const look = (id: string): Look => { const v = OWN[id] ?? LOOKS.get(id.includes("/") ? id : "voyager/" + id); if (!v) throw new Error("no person " + id); return v; };
/** a thing of the library, drawn alone; its grip is at (x, y) */
export const thing = (g: G, id: string, x: number, y: number, s: number, rot = 0, col?: string) => put(g, x, y, s, () => THINGS[id].draw(g, undefined, col), rot);
const CREA = new Map(CREATURES.map((v) => [v.id, v]));
/** an animal, planet or object with a face from the library; (x, y) = the ground under it, about 900 high at s = 1 */
export const crea = (g: G, id: string, x: number, y: number, s: number, rot = 0) => { const v = CREA.get(id); if (!v) throw new Error("no creature " + id); put(g, x, y, s, () => { g.translate(-v.w / 2, -(v.h - 60)); v.draw(g); }, rot); };
/** a library person; (x, y) = the ground under the feet, h = height in px. Blinks and breathes alone */
export const man = (c: C, id: string, x: number, y: number, h: number, p: Pose = {}, flip = false) => {
  const { g, t } = c, n = id.charCodeAt(id.length - 1) * 1.7 + x * 0.013, b = (t + n) % 3.1, blink = b < 0.13 ? 1 : 0, k = h / 1150;
  alpha(g, 0.24, () => { g.fillStyle = INK; g.beginPath(); g.ellipse(x, y + 2, h * 0.17, h * 0.022, 0, 0, TAU); g.fill(); });
  put(g, x, y, 1, () => { g.scale(flip ? -k : k, k * (1 + 0.004 * Math.sin(t * 2.2 + n))); person(g, look(id), { tilt: 2.2 * Math.sin(t * 1.3 + n), blink, ...p }); });
};

// ---------------- space ----------------
export const stars = (c: C, n: number, k: number, r0: number, r1: number, drift = 0) => { const { g, t } = c; for (let i = 0; i < n; i++) { const x = ((((rnd(i, k) * 2600 - drift) % 2600) + 2600) % 2600) - 340, y = rnd(i, k + 1) * 1560 - 240, q = rnd(i, k + 2), r = mx(r0, r1, q * q), tw = 0.65 + 0.35 * Math.sin(t * (1 + 2 * rnd(i, k + 3)) + i);
  g.globalAlpha = tw; dot(g, x, y, r, ["#ffffff", "#ffe9b8", "#bfe0ff", "#ffffff"][i % 4]); if (q > 0.93) { g.globalAlpha = tw * 0.8; L(g, `M${x - r * 4},${y} h${r * 8} M${x},${y - r * 4} v${r * 8}`, 2, "#ffffff"); } } g.globalAlpha = 1; };
export const space = (c: C, o: { a?: string; b?: string; neb?: string; drift?: number } = {}) => { const { g } = c; g.fillStyle = vgrad(g, 0, H, o.a ?? "#0b0c26", "#1b1546", o.b ?? "#33205f"); g.fillRect(-10, -10, W + 20, H + 20);
  layer(c, 0.12, () => { const n = o.neb ?? "#8c5ad8"; glow(g, 420, 860, 760, n, 0.32); glow(g, 1500, 180, 700, "#3f8fdc", 0.26); glow(g, 1080, 620, 560, "#e2609a", 0.13);
    g.save(); g.translate(960, 540); g.rotate(-0.42); for (let i = 0; i < 260; i++) { const x = (rnd(i, 71) - 0.5) * 2900, y = (rnd(i, 72) + rnd(i, 73) + rnd(i, 74) - 1.5) * 330; g.globalAlpha = 0.16 + 0.4 * rnd(i, 75); dot(g, x, y, 1 + 1.5 * rnd(i, 76), "#e9dcff"); } g.restore(); });
  layer(c, 0.18, () => stars(c, 190, 1, 1, 3.4, (o.drift ?? 0) * 0.2)); layer(c, 0.4, () => stars(c, 46, 11, 2.4, 5.6, (o.drift ?? 0) * 0.5)); };
/** Earth from space, radius r, land turning slowly */
export const earth = (c: C, x: number, y: number, r: number, o: { face?: Parameters<typeof face>[4]; look?: number; big?: boolean } = {}) => { const { g, t } = c, e = o.big ? -32 : 14, k = o.big ? 0.32 : 1; glow(g, x, y, r * 1.55, "#8fd6ff", 0.55); put(g, x, y, r / 300, () => {
  cel(g, ell(0, 0, 300), "#2f86d2", { sh: "#235fa8", dx: 74, dy: 46, ol: 9 * k, inside: () => { g.fillStyle = "#2f86d2"; g.fillRect(-320, -320, 640, 640); continents(g, t, e, k); alpha(g, 0.8, () => streaks(g, t, [[48, 20, 34, 15], [44, 40, 22, 11], [8, 95, 30, 14], [4, 110, 24, 10], [-32, 170, 40, 15], [-38, 185, 24, 11], [22, 250, 28, 13], [-52, 300, 50, 16], [-14, 330, 26, 12]].map(([a, b, n, w]) => [a, b, n, w * (o.big ? 0.5 : 1)] as [number, number, number, number]), "#ffffff", 8 * k, e)); dusk(g); } });
  if (!o.big) L(g, "M-236,-104 C-212,-168 -168,-212 -110,-238", 17, "rgba(255,255,255,.6)"); if (o.face) face(g, 0, 10, 1.9, o.face, { skin: "#3f9fe0", brow: null, blush: true, look: o.look ?? 0 }); }); };
/** radio rings that leave (x, y) into direction `dir` (degrees); broken = nonsense symbols ride on them */
export const waves = (c: C, x: number, y: number, dir: number, o: { r0?: number; r1?: number; n?: number; col?: string; sp?: number; a?: number; w?: number } = {}) => { const { g, t } = c, n = o.n ?? 5, r0 = o.r0 ?? 60, r1 = o.r1 ?? 620; for (let i = 0; i < n; i++) { const u = (i / n + t * (o.sp ?? 0.35)) % 1, r = mx(r0, r1, u), a = (dir * Math.PI) / 180, h = 0.42; g.globalAlpha = (o.a ?? 0.9) * Math.sin(Math.PI * u) ** 0.7; g.strokeStyle = o.col ?? "#7dffb0"; g.lineWidth = o.w ?? 9; g.lineCap = "round"; g.beginPath(); g.arc(x, y, r, a - h, a + h); g.stroke(); } g.globalAlpha = 1; };

// ---------------- Voyager 1 ----------------
const truss = (g: G, a: P2, b: P2, w: number, n: number, col = "#c9b78a") => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = (-dy / l) * w, ny = (dx / l) * w, p = (u: number, s: number) => `${(a[0] + dx * u + nx * s).toFixed(1)},${(a[1] + dy * u + ny * s).toFixed(1)}`; let z = `M${p(0, 1)}`; for (let i = 1; i <= n; i++) z += ` L${p(i / n, i % 2 ? -1 : 1)}`; const rails = `M${p(0, 1)} L${p(1, 1)} M${p(0, -1)} L${p(1, -1)}`; L(g, rails + z, 15); L(g, z, 5, dk(col)); L(g, rails, 6.5, col); };
export type VO = { ex?: Parameters<typeof face>[4]; look?: number; up?: number; blink?: number; dead?: number; noFace?: boolean };
/** the probe, dish looking to the left; (0, 0) = middle of the dish, about 1100 wide at s = 1 */
export const voyager = (c: C, x: number, y: number, s: number, rot = 0, o: VO = {}) => { const { g } = c; put(g, x, y, s, () => {
  const gold = "#e0a83a", wh = "#f7f5fb", met = "#aeb3cc";
  // magnetometer boom, far side; two whip aerials
  truss(g, [250, 60], [820, 330], 13, 26, "#e6cf96"); cel(g, rr(806, 308, 54, 44, 10), wh, { dx: 6 }); L(g, "M240,120 L560,560", 11); L(g, "M240,120 L560,560", 4.5, "#e8e4f2"); L(g, "M240,130 L60,600", 11); L(g, "M240,130 L60,600", 4.5, "#e8e4f2");
  // science boom, up: cameras
  truss(g, [250, -70], [520, -330], 17, 11, "#d8b86a"); cel(g, rr(488, -430, 128, 104, 14), wh, { dx: 14, inside: () => S(g, rr(488, -354, 128, 40, 0), gold, 6) }); for (const [a, b, r] of [[470, -404, 27], [474, -346, 21]]) { cel(g, rr(a - 34, b - r, 62, 2 * r, 9), met, { dx: 6 }); cel(g, ell(a - 36, b, r * 0.5, r), "#2c3560", { dx: 4, ol: 7 }); }
  cel(g, rr(330, -238, 64, 54, 9), gold, { dx: 8 }); cel(g, rr(402, -310, 52, 48, 9), wh, { dx: 8 });
  // power boom, down: three generators with fins
  truss(g, [280, 110], [400, 210], 15, 5, "#d8b86a"); for (let i = 0; i < 3; i++) put(g, 432 + i * 82, 240 + i * 66, 1, () => { cel(g, rr(-40, -46, 80, 92, 12), "#4a4668", { sh: "#332f4d", dx: 14 }); for (const q of [-24, 0, 24]) L(g, `M${q},-44 V44`, 5, "#24213a"); cel(g, rr(-50, -54, 100, 17, 7), "#8c88ae", { dx: 6, dy: 4 }); cel(g, rr(-50, 38, 100, 17, 7), "#8c88ae", { dx: 6, dy: 4 }); }, 39);
  // ten-sided body with gold foil, vents and the golden record
  cel(g, "M150,-170 L262,-150 L330,-84 L346,20 L318,120 L240,168 L150,176Z", wh, { sh: "#c8c6de", dx: 26, dy: 16, inside: () => { S(g, "M140,-60 L352,-40 L352,52 L140,64Z", gold, 7); L(g, "M160,-20 L200,14 L236,-24 L270,20 L306,-20 L340,14 M160,30 L190,44 L240,28 L300,42", 4.5, "#b97f22"); L(g, "M212,-180 L204,190 M278,-150 L272,170", 6); for (let i = 0; i < 4; i++) L(g, `M286,${-124 + i * 15} h34`, 5, "#8a88a8"); } });
  put(g, 240, 6, 1, () => { cel(g, ell(0, 0, 56, 62), "#ffd23a", { sh: "#d9962a", dx: 9 }); for (const r of [43, 32]) L(g, ell(0, 0, r * 0.9, r), 4, "#c98a24"); S(g, ell(0, 0, 13, 14), "#fff3c4", 5); L(g, "M-34,-30 Q-20,-46 0,-49", 7, "rgba(255,255,255,.85)"); });
  // dish: rim, bowl, feed on three struts
  cel(g, "M-8,-286 C120,-250 196,-120 196,0 C196,120 120,250 -8,286 C60,190 80,100 80,0 C80,-100 60,-190 -8,-286Z", "#d9d8ea", { sh: "#aaa8c8", dx: 26 });
  cel(g, ell(-14, 0, 196, 288), wh, { sh: "#cfcde4", dx: -24, dy: -14, ol: 10, inside: () => { L(g, ell(-14, 0, 176, 262), 5, "#dcdaec"); L(g, "M-14,-280 V-150 M-14,150 V280 M-204,0 H-130 M110,0 H180", 5, "#dcdaec"); } });
  if (!o.noFace) { g.save(); g.translate(-6, 8); g.scale(0.84, 1); face(g, 0, 0, 2.05, o.ex ?? "calm", { skin: wh, brow: "#5a5478", blush: true, look: o.look ?? 0, up: o.up ?? 0, blink: o.blink ?? 0 }); g.restore(); }
  for (const d of ["M-60,-270 L-330,-22", "M-60,270 L-330,22"]) { L(g, d, 17); L(g, d, 7.5, "#c9c6dc"); } cel(g, "M-352,-40 L-300,-58 L-300,58 L-352,40Z", met, { dx: 8 }); cel(g, ell(-356, 0, 17, 42), "#e2453c", { dx: 5, ol: 8 });
}, rot); };

// ---------------- ground sets ----------------
/** the giant night dish of the Deep Space Network: a = how far it is raised (degrees), base on (x, y) */
export const bigDish = (c: C, x: number, y: number, s: number, a: number) => { const { g, t } = c; put(g, x, y, s, () => { const w = "#eef0fb", st = "#a9afcc";
  cel(g, rr(-250, -70, 500, 80, 10), "#8d93b4", { dx: 20 }); for (let i = 0; i < 6; i++) S(g, rr(-222 + i * 78, -48, 40, 34, 5), i === 1 || i === 4 ? "#ffdf7a" : "#5d6488", 6);
  for (const q of [-1, 1]) { L(g, `M${q * 190},-70 L${q * 70},-330`, 36); L(g, `M${q * 190},-70 L${q * 70},-330`, 20, st); } L(g, "M-165,-130 L118,-240 M165,-130 L-118,-240 M-118,-240 H118", 17); L(g, "M-165,-130 L118,-240 M165,-130 L-118,-240 M-118,-240 H118", 7, "#cfd4ea"); cel(g, rr(-96, -390, 192, 108, 22), st, { dx: 18 }); L(g, "M-24,-70 V-284 M24,-70 V-284 M-24,-105 h48 M-24,-145 h48 M-24,-185 h48 M-24,-225 h48 M-24,-265 h48", 7);
  put(g, 0, -400, 1, () => { // the dish looks along -y before it turns
    L(g, "M-150,-60 L0,40 L150,-60 M-90,-40 L0,40 L90,-40", 20); L(g, "M-150,-60 L0,40 L150,-60 M-90,-40 L0,40 L90,-40", 9, "#cfd4ea");
    cel(g, "M-430,-250 C-370,-90 -190,-14 0,-14 C190,-14 370,-90 430,-250 Q0,-170 -430,-250Z", w, { sh: "#b4b9d8", dx: 44, dy: 18, inside: () => { for (const q of [-300, -200, -100, 0, 100, 200, 300]) L(g, `M${q * 1.32},-250 Q${q * 1.05},-90 ${q * 0.3},0`, 5, "#c3c8e2"); } }); cel(g, ell(0, -250, 432, 78), "#dfe6fb", { sh: "#a4add6", dx: 60, dy: -14 }); L(g, ell(0, -240, 300, 46), 5, "#b9c2e4");
    for (const q of ["M-330,-236 L0,-560", "M330,-236 L0,-560", "M0,-186 L0,-560"]) { L(g, q, 15); L(g, q, 6, "#dfe3f4"); } cel(g, rr(-52, -612, 104, 62, 16), st, { dx: 12 }); cel(g, ell(0, -624, 17), Math.sin(t * 6) > 0 ? "#ff5a4a" : "#8f2a2a", { dx: 4, dy: 3, ol: 7 }); }, a); }); };
export const hills = (g: G, y: number, a: number, k: number, col: string, ol = 9) => { let d = `M-500,${y + 900} L-500,${y}`; for (let i = 0; i < 9; i++) d += ` Q${-500 + i * 340 + 170},${y - a * (0.5 + rnd(i, k))} ${-500 + (i + 1) * 340},${y - a * 0.2 * rnd(i, k + 1)}`; cel(g, d + ` L2560,${y + 900}Z`, col, { dx: 0, dy: -16, sh: lt(col, 0.45), ol }); };
export const joshua = (g: G, x: number, y: number, s: number, col = "#2c5a56") => put(g, x, y, s, () => { L(g, "M0,0 C6,-70 -6,-120 0,-190 M0,-100 C40,-120 60,-140 64,-200 M0,-130 C-40,-140 -62,-170 -66,-220", 34); L(g, "M0,0 C6,-70 -6,-120 0,-190 M0,-100 C40,-120 60,-140 64,-200 M0,-130 C-40,-140 -62,-170 -66,-220", 18, "#6a5570"); for (const [a, b] of [[0, -206], [66, -214], [-68, -234]]) S(g, star(a, b, 56, 26, 9), col, 7); });
/** a desk; (x, y) = middle of the front edge on the ground */
export const desk = (g: G, x: number, y: number, w: number, h: number, col = "#c98a52") => put(g, x, y, 1, () => { cel(g, rr(-w / 2 + 26, -h, w - 52, h, 8), dk(col, 0.7), { dx: 20, inside: () => { for (const q of [-1, 1]) { S(g, rr(q > 0 ? w / 2 - 240 : -w / 2 + 50, -h + 50, 190, (h - 80) / 2, 8), col, 6); S(g, rr(q > 0 ? w / 2 - 240 : -w / 2 + 50, -h / 2 + 24, 190, (h - 80) / 2, 8), col, 6); for (const v of [-h * 0.68, -h * 0.26]) L(g, `M${q * (w / 2 - 145) - 24},${v} h48`, 13, "#ffd98a"); } } }); cel(g, rr(-w / 2, -h - 34, w, 44, 14), col, { dx: 0, dy: 12, sh: lt(col, 0.5) }); });
/** a monitor with a picture; fn draws the inside, 0..w x 0..h */
export const screen = (g: G, x: number, y: number, w: number, h: number, fn: () => void, col = "#3b4270") => { cel(g, rr(x - 20, y - 20, w + 40, h + 40, 24), col, { dx: 14 }); g.save(); g.beginPath(); g.roundRect(x, y, w, h, 12); g.clip(); g.translate(x, y); g.fillStyle = "#0f2434"; g.fillRect(0, 0, w, h); fn(); g.restore(); S(g, rr(x, y, w, h, 12), null, 7); };
export const trace = (g: G, w: number, y: number, fn: (x: number) => number, col = "#5dff9c", lw = 7) => { const d = Array.from({ length: 121 }, (_, i) => `${i ? "L" : "M"}${((i / 120) * w).toFixed(1)},${(y + fn(i / 120)).toFixed(1)}`).join(" "); g.save(); g.lineJoin = "round"; g.lineCap = "round"; const p = new Path2D(d); g.strokeStyle = col; g.globalAlpha = 0.22; g.lineWidth = lw * 3.4; g.stroke(p); g.globalAlpha = 1; g.lineWidth = lw; g.stroke(p); g.restore(); };
/** the control room of today: windows of data at the back, a glossy floor */
export const control = (c: C, big: () => void) => { const { g, t } = c; g.fillStyle = vgrad(g, 0, H, "#1d2350", "#2c3a78", "#3b4f94"); g.fillRect(-10, -10, W + 20, H + 20);
  layer(c, 0.6, () => { for (let i = 0; i < 15; i++) S(g, rr(-260 + i * 170, -200, 150, 1040, 6), i % 2 ? "#2a3570" : "#263066", 5); S(g, "M-400,-60 H2320 V20 H-400Z", "#1a2048", 7); for (let i = 0; i < 9; i++) { cel(g, rr(-180 + i * 280, 2, 150, 28, 12), "#fff3c4", { sh: "#ffe08a", dx: 0 }); glow(g, -105 + i * 280, 40, 230, "#ffe9a8", 0.2); }
    screen(g, 470, 90, 980, 520, big, "#4a5290"); for (const s of [0, 1]) for (const j of [0, 1]) { const X = s ? 1540 : 50, Y = 100 + j * 276; screen(g, X, Y, 330, 220, () => { if (j === s) { for (let i = 0; i < 6; i++) { const v = 0.35 + 0.6 * Math.abs(Math.sin(t * 0.7 + i * 1.7 + s)); S(g, rr(24 + i * 50, 196 - 150 * v, 34, 150 * v, 5), ["#ffc52e", "#5dd0ff", "#ff7a6a"][i % 3], 0); } } else { L(g, "M0,55 H330 M0,110 H330 M0,165 H330 M82,0 V220 M165,0 V220 M248,0 V220", 2, "#2f5a6a"); trace(g, 330, 110, (u) => 46 * Math.sin(u * 12 + t * 3 + j) * Math.sin(u * 3), "#ffc52e", 5); } }, "#4a5290"); } });
  layer(c, 0.85, () => { g.fillStyle = vgrad(g, 760, 1080, "#5a6db4", "#3f4d92"); g.fillRect(-500, 770, 2900, 700); L(g, "M-500,770 H2400", 9); for (let i = 0; i < 14; i++) L(g, `M${960 + (i - 6.5) * 130},770 L${960 + (i - 6.5) * 330},1300`, 3, "#7488cc"); L(g, "M-500,850 H2400 M-500,970 H2400", 3, "#7488cc"); }); };
/** light sweep in front of every shot: soft dark corners */
export const vignette = (g: G, a = 0.3) => { const q = g.createRadialGradient(960, 540, 620, 960, 540, 1230); q.addColorStop(0, "rgba(12,8,30,0)"); q.addColorStop(1, `rgba(12,8,30,${a})`); g.fillStyle = q; g.fillRect(0, 0, W, H); };
