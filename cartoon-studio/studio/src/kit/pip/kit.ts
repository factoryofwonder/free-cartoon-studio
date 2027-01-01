// Drawing kit of the long 2D explainer "Why Our Short Died at 1,222 Views": Pip, objects with faces, people, cards, charts.
// Everything is drawn on one 1920 x 1080 canvas with the channel's thick plum outline.
import { Pen, bodyFront, Outfit, FrontOpts, INK, SKINS } from "../pen/toon";
import { shape, num } from "../pen/props";
export { INK, SKINS, shape, num };
export type { Outfit };
export type G = CanvasRenderingContext2D;
export type Ex = "happy" | "grin" | "wow" | "sad" | "worry" | "flat" | "angry" | "sleep" | "proud" | "dizzy";
export type C = { g: G; p: Pen; t: number; k: number; img: Record<string, HTMLImageElement> };
export const TAU = Math.PI * 2;
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const io = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
export const out = (x: number) => 1 - (1 - cl(x)) ** 3;
/** pops in with a small overshoot; 0 before u = 0 */
export const pop = (u: number, d = 0.32) => (u <= 0 ? 0 : u >= d * 2 ? 1 : 1 - Math.exp((-6 * u) / d) * Math.cos((u / d) * 5));
export const mixn = (a: number, b: number, u: number) => a + (b - a) * u;
export const rnd = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
export const at = (c: C, x: number, y: number, s: number, rot: number, fn: () => void) => { if (s <= 0.12) return; c.g.save(); c.g.translate(x, y); if (rot) c.g.rotate(rot); if (s !== 1) c.g.scale(s, s); fn(); c.g.restore(); };
export const alpha = (c: C, a: number, fn: () => void) => { if (a <= 0) return; c.g.save(); c.g.globalAlpha *= a; fn(); c.g.restore(); };

// ---------------- text ----------------
type TO = { ol?: number; al?: CanvasTextAlign; font?: string; rot?: number; s?: number; ink?: string };
/** headline: Impact with a thick outline */
export const T = (c: C, s: string, x: number, y: number, size: number, col = "#fff", o: TO = {}) => at(c, x, y, o.s ?? 1, o.rot ?? 0, () => { const g = c.g; g.font = `900 ${size}px ${o.font ?? "Impact"}`; g.textAlign = o.al ?? "center"; g.textBaseline = "middle"; g.lineJoin = "round"; const w = o.ol ?? size * 0.2; if (w) { g.lineWidth = w; g.strokeStyle = o.ink ?? INK; g.strokeText(s, 0, 0); } g.fillStyle = col; g.fillText(s, 0, 0); });
/** plain label text */
export const TB = (c: C, s: string, x: number, y: number, size: number, col = INK, o: TO = {}) => T(c, s, x, y, size, col, { ol: 0, font: "'Trebuchet MS'", ...o });
export const src = (c: C, s: string) => { c.g.font = "700 26px 'Trebuchet MS'"; const w = c.g.measureText(s).width + 44; shape(c.p, "rgba(36,23,38,.82)", 0, (g) => g.roundRect(36, 1008, w, 46, 23)); TB(c, s, 58, 1032, 26, "#fff", { al: "left" }); };

// ---------------- surfaces ----------------
export const bg = (c: C, a: string, b: string, kind: "dots" | "rays" | "floor" | "grid" | "plain" = "dots", floor = 860) => {
  const { g, p, t } = c; g.fillStyle = a; g.fillRect(-200, -200, 2320, 1480);
  if (kind === "dots" || kind === "floor") { g.fillStyle = b; const o = (t * 14) % 120; for (let j = -1; j < 11; j++) for (let i = -1; i < 18; i++) { g.beginPath(); g.arc(i * 120 + (j % 2 ? 60 : 0) + o, j * 120 + o * 0.5, 15, 0, TAU); g.fill(); } }
  if (kind === "rays") { g.fillStyle = b; for (let i = 0; i < 16; i++) { const A = (i / 16) * TAU + t * 0.08; g.beginPath(); g.moveTo(960, 540); g.lineTo(960 + 1500 * Math.cos(A), 540 + 1500 * Math.sin(A)); g.lineTo(960 + 1500 * Math.cos(A + 0.19), 540 + 1500 * Math.sin(A + 0.19)); g.fill(); } }
  if (kind === "grid") { g.strokeStyle = b; g.lineWidth = 3; for (let x = 0; x <= 1920; x += 80) { g.beginPath(); g.moveTo(x, -50); g.lineTo(x, 1130); g.stroke(); } for (let y = 20; y <= 1080; y += 80) { g.beginPath(); g.moveTo(-50, y); g.lineTo(1970, y); g.stroke(); } }
  void p; void floor;
};
export const floorAt = (c: C, y: number, col: string, dark: string) => { c.g.fillStyle = col; c.g.fillRect(-200, y, 2320, 700); c.p.stroke([[-200, y], [2120, y]], 12); c.g.fillStyle = dark; for (let i = 0; i < 9; i++) c.g.fillRect(i * 240 + 40 - ((i * 57) % 90), y + 60 + ((i * 83) % 130), 120, 10); };
/** a card with a solid drop shadow */
export const card = (c: C, x: number, y: number, w: number, h: number, fill = "#fff", r = 34, ol = 12) => { shape(c.p, "rgba(36,23,38,.28)", 0, (g) => g.roundRect(x + 14, y + 16, w, h, r)); shape(c.p, fill, ol, (g) => g.roundRect(x, y, w, h, r)); };
export const shadow = (c: C, x: number, y: number, w: number) => shape(c.p, "rgba(36,23,38,.22)", 0, (g) => g.ellipse(x, y, w, w * 0.15, 0, 0, TAU));
/** one of our own Shorts on a phone card, h px high, centred */
export const shot = (c: C, name: string, x: number, y: number, h: number, rot = 0, s = 1, ol = 12) => at(c, x, y, s, rot, () => { const w = h * 0.5625, r = h * 0.05; shape(c.p, "rgba(36,23,38,.28)", 0, (g) => g.roundRect(-w / 2 + 12, -h / 2 + 14, w, h, r)); c.g.save(); c.g.beginPath(); c.g.roundRect(-w / 2, -h / 2, w, h, r); c.g.clip(); const im = c.img[name]; if (im) c.g.drawImage(im, -w / 2, -h / 2, w, h); c.g.restore(); shape(c.p, null, ol, (g) => g.roundRect(-w / 2, -h / 2, w, h, r)); });

// ---------------- faces ----------------
/** a face about 200 wide around (x, y), for Pip and for every object that acts */
export const face = (c: C, x: number, y: number, s: number, ex: Ex, look = 0, talk = 0, lid = "#fff3dc") => at(c, x, y, s, 0, () => {
  const { p, t } = c, bl = Math.sin(t * 1.9 + x) > 0.988 || Math.sin(t * 0.83 + 2) > 0.996;
  for (const e of [-1, 1]) { const X = e * 50, Y = -46;
    if (ex === "grin" || ex === "proud") p.arc(X, Y + 16, 32, 32, 200, 340, 14);
    else if (ex === "sleep" || bl) p.arc(X, Y - 6, 32, 20, 20, 160, 13);
    else if (ex === "dizzy") { p.stroke([[X - 24, Y - 24], [X + 24, Y + 24]], 13); p.stroke([[X + 24, Y - 24], [X - 24, Y + 24]], 13); }
    else { const r = ex === "wow" ? 45 : 37; shape(p, "#fff", 11, (g) => g.arc(X, Y, r, 0, TAU)); shape(p, INK, 0, (g) => g.arc(X + look * 15, Y + (ex === "sad" ? 8 : 3), ex === "wow" ? 13 : 19, 0, TAU)); shape(p, "#fff", 0, (g) => g.arc(X + look * 15 - 7, Y - 5, 5.5, 0, TAU));
      if (ex === "flat") { c.g.save(); c.g.beginPath(); c.g.arc(X, Y, r + 0.5, 0, TAU); c.g.clip(); c.g.fillStyle = lid; c.g.fillRect(X - 60, Y - 70, 120, 62); p.stroke([[X - 60, Y - 8], [X + 60, Y - 8]], 10); c.g.restore(); shape(p, null, 11, (g) => g.arc(X, Y, r, 0, TAU)); }
      if (ex === "angry") p.stroke([[X - e * 40 * -1, Y - 58], [X - e * 34, Y - 34]], 15);
      if (ex === "sad" || ex === "worry") p.stroke([[X + e * 36, Y - 44], [X - e * 26, Y - 62]], 13); } }
  const m = (d: (g: G) => void, f: string | null = "#5a1e28") => shape(p, f, 11, d), op = 10 + 26 * talk;
  if (ex === "happy" || ex === "proud") { if (talk > 0.12) { m((g) => { g.moveTo(-38, 26); g.quadraticCurveTo(0, 40, 38, 26); g.quadraticCurveTo(30, 40 + op * 1.5, 0, 42 + op * 1.5); g.quadraticCurveTo(-30, 40 + op * 1.5, -38, 26); g.closePath(); }); } else p.arc(0, 18, 38, 24, 20, 160, 12); }
  else if (ex === "grin") { m((g) => { g.moveTo(-50, 18); g.quadraticCurveTo(0, 36, 50, 18); g.quadraticCurveTo(42, 78, 0, 80); g.quadraticCurveTo(-42, 78, -50, 18); g.closePath(); }); shape(p, "#ff8a9a", 0, (g) => g.ellipse(0, 66, 22, 9, 0, 0, TAU)); shape(p, null, 11, (g) => { g.moveTo(-50, 18); g.quadraticCurveTo(0, 36, 50, 18); g.quadraticCurveTo(42, 78, 0, 80); g.quadraticCurveTo(-42, 78, -50, 18); g.closePath(); }); }
  else if (ex === "wow") m((g) => g.ellipse(0, 48, 22 + 6 * talk, 28 + 10 * talk, 0, 0, TAU));
  else if (ex === "sad") p.arc(0, 62, 34, 24, 200, 340, 12);
  else if (ex === "worry" || ex === "dizzy") p.stroke([[-38, 44], [-19, 34], [0, 46], [19, 34], [38, 44]], 12);
  else if (ex === "sleep") m((g) => g.ellipse(0, 40, 12, 9 + 5 * Math.sin(t * 2.4), 0, 0, TAU));
  else if (ex === "angry") p.arc(0, 60, 36, 20, 200, 340, 13); else p.stroke([[-32, 40], [32, 40]], 12);
});
export type PO = { ex?: Ex; look?: number; talk?: number; arms?: [number, number]; step?: number; rot?: number; sq?: number; body?: string; screen?: string; noShadow?: boolean; hop?: number };
/** Pip, a Short with legs. (x, y) = the ground under the feet; s = 1 is 580 px high. arms = degrees up from hanging (left, right) */
export const pip = (c: C, x: number, y: number, s: number, o: PO = {}) => { const { p } = c, hop = o.hop ?? 0, sq = o.sq ?? 0; if (!o.noShadow) shadow(c, x, y + 6 * s, 130 * s * (1 - hop / 700)); at(c, x, y - hop * s, s, o.rot ?? 0, () => {
  const st = o.step ?? 0, B = o.body ?? "#ff6b57"; for (const e of [-1, 1]) { const d = e * st * 60; p.stroke([[e * 58, -140], [e * 62 + d * 0.5, -70], [e * 62 + d, -14 - Math.max(0, e * st) * 16]], 24); p.stroke([[e * 62 + d - 4 * e, -10 - Math.max(0, e * st) * 16], [e * 62 + d + 30 * e, -8 - Math.max(0, e * st) * 16]], 30); }
  c.g.save(); c.g.translate(0, -120); c.g.scale(1 + sq * 0.5, 1 - sq); const A = o.arms ?? [18, 18];
  const arm = (i: 0 | 1) => { const e = i ? 1 : -1, r = (A[i] * Math.PI) / 180, X = e * 126, Y = -190, hx = X + e * Math.sin(r) * 136, hy = Y + Math.cos(r) * 136, mx = (X + hx) / 2 + e * 16 * Math.cos(r), my = (Y + hy) / 2 + 14; p.stroke([[X, Y], [mx, my], [hx, hy]], 22); p.ell(hx, hy, 21, 21, INK, 0); }; arm(0); arm(1);
  shape(p, B, 15, (g) => g.roundRect(-138, -450, 276, 458, 50)); shape(p, "rgba(36,23,38,.16)", 0, (g) => { g.moveTo(130, -420); g.quadraticCurveTo(142, -20, 96, 0); g.lineTo(-90, 0); g.quadraticCurveTo(80, -20, 108, -430); g.closePath(); }); shape(p, null, 15, (g) => g.roundRect(-138, -450, 276, 458, 50));
  shape(p, o.screen ?? "#fff3dc", 11, (g) => g.roundRect(-108, -410, 216, 330, 26)); p.stroke([[-26, -431], [26, -431]], 9, "#9c3a30"); shape(p, "#fff", 9, (g) => g.arc(0, -38, 24, 0, TAU)); shape(p, B, 0, (g) => { g.moveTo(-8, -51); g.lineTo(14, -38); g.lineTo(-8, -25); g.closePath(); });
  shape(p, "rgba(255,120,120,.4)", 0, (g) => { g.ellipse(-78, -210, 20, 13, 0, 0, TAU); g.ellipse(78, -210, 20, 13, 0, 0, TAU); }); face(c, 0, -236, 0.94, o.ex ?? "happy", o.look ?? 0, o.talk ?? 0, o.screen ?? "#fff3dc"); c.g.restore(); }); };

// ---------------- people (the channel's bean-head cast) ----------------
const cache = new Map<string, HTMLCanvasElement>();
export const sprite = (key: string, w: number, h: number, k: number, draw: (p: Pen) => void) => { let v = cache.get(key); if (v) { cache.delete(key); cache.set(key, v); return v; } v = document.createElement("canvas"); v.width = Math.ceil(w * k); v.height = Math.ceil(h * k); const g = v.getContext("2d")!; g.scale(k, k); draw(new Pen(g)); cache.set(key, v); if (cache.size > 220) cache.delete(cache.keys().next().value!); return v; };
export const OUT: Outfit[] = [
  { jacket: "#e2453c", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#5a3826", skin: SKINS[0] }, { jacket: "#3f8fdc", pants: "#3b3f52", boots: INK, hat: "bob", hair: "#e0b050", skin: SKINS[1] },
  { jacket: "#ffb62e", pants: "#4a5a78", boots: INK, hat: "hair", hair: "#2a201a", skin: SKINS[3] }, { jacket: "#2fa56a", pants: "#3b3f52", boots: INK, hat: "bob", hair: "#a8502f", skin: SKINS[0] },
  { jacket: "#8c5ab8", pants: "#4a5a78", boots: INK, hat: "cap", cap: "#ffb62e", hair: "#5a3826", skin: SKINS[2] }, { jacket: "#ff7ab0", pants: "#3b3f52", boots: INK, hat: "bob", hair: "#2f2430", skin: SKINS[3] },
  { jacket: "#28b0b8", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#d8903a", skin: SKINS[1] }, { jacket: "#fff3dc", pants: "#4a5a78", boots: INK, hat: "hair", hair: "#8a8896", skin: SKINS[0] },
];
export const COOK: Outfit = { jacket: "#fbf8f0", pants: "#4a5a78", boots: INK, hat: "hair", hair: "#5a3826", moustache: "#5a3826", buttons: "#e2453c", skin: SKINS[0] };
export const PROF: Outfit = { jacket: "#f6f3ea", pants: "#3b4256", boots: INK, hat: "hair", hair: "#9a98a4", suit: "#8c5ab8", glasses: true, skin: SKINS[0] };
const qn = (v: number, n: number) => Math.round(v * n) / n;
/** a person; (x, y) = ground, h = height of the 1000-unit design card in px (the figure is about 0.88 h) */
export const man = (c: C, key: string, o: Outfit, x: number, y: number, h: number, f: FrontOpts & { flip?: boolean; rot?: number } = {}) => { const { flip, rot, ...q } = f, s = h / 1000, bl = Math.sin(c.t * 1.7 + key.length * 1.3 + x) > 0.985; const O: FrontOpts = { mode: "stand", ...q, blink: bl, phase: qn(((q.phase ?? 0) % 1 + 1) % 1, 12), look: qn(q.look ?? 0, 4), headTilt: qn(q.headTilt ?? 0, 1), tilt: qn(q.tilt ?? 0, 1), gk: q.gk === undefined ? undefined : qn(q.gk % 1, 10), seed: q.seed ?? key.charCodeAt(0) }; const k = Math.min(2, Math.max(0.25, Math.ceil(s * c.k * 8) / 8)); const v = sprite(`${key}|${JSON.stringify(O)}|${k}`, 700, 1000, k, (p) => { p.g.translate(50, 0); bodyFront(p, o, O); }); c.g.save(); c.g.translate(x, y); c.g.rotate((rot ?? 0) + 0.014 * Math.sin(c.t * 1.7 + x)); if (flip) c.g.scale(-1, 1); c.g.drawImage(v, -350 * s, -975 * s, 700 * s, 1000 * s); c.g.restore(); };

// ---------------- things ----------------
export const star = (c: C, x: number, y: number, r: number, col = "#ffe23a", rot = 0, ol = 8) => shape(c.p, col, ol, (g) => { for (let i = 0; i < 10; i++) { const a = rot + (i / 10) * TAU - TAU / 4, R = i % 2 ? r * 0.45 : r; g.lineTo(x + R * Math.cos(a), y + R * Math.sin(a)); } g.closePath(); });
export const cross = (c: C, x: number, y: number, r: number, u: number) => { const k = pop(u); at(c, x, y, k, 0, () => { for (const [w, col] of [[r * 0.62, INK], [r * 0.38, "#ff4a4a"]] as [number, string][]) { c.p.stroke([[-r, -r], [r, r]], w, col); } for (const [w, col] of [[r * 0.62, INK], [r * 0.38, "#ff4a4a"]] as [number, string][]) c.p.stroke([[r, -r], [-r, r]], w, col); c.p.stroke([[-r, -r], [r, r]], r * 0.38, "#ff4a4a"); }); };
export const tick = (c: C, x: number, y: number, r: number, u: number) => at(c, x, y, pop(u), 0, () => { for (const [w, col] of [[r * 0.66, INK], [r * 0.4, "#3fcf6a"]] as [number, string][]) c.p.stroke([[-r, 0], [-r * 0.25, r * 0.75], [r, -r * 0.8]], w, col); });
export const stamp = (c: C, s: string, x: number, y: number, size: number, col: string, u: number, rot = -0.14) => { if (u <= 0) return; const k = 1 + 1.6 * Math.max(0, 1 - u / 0.12); at(c, x, y, k, rot, () => { c.g.font = `900 ${size}px Impact`; const w = c.g.measureText(s).width + size * 0.7; shape(c.p, "#fffaf0", 0, (g) => g.roundRect(-w / 2, -size * 0.75, w, size * 1.5, 20)); c.g.strokeStyle = col; c.g.lineWidth = size * 0.13; c.g.beginPath(); c.g.roundRect(-w / 2, -size * 0.75, w, size * 1.5, 20); c.g.stroke(); T(c, s, 0, size * 0.04, size, col, { ol: 0 }); }); };
export const arrow = (c: C, x0: number, y0: number, x1: number, y1: number, w: number, col: string) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < w * 1.5) return; at(c, x0, y0, 1, a, () => shape(c.p, col, 10, (g) => { const h = w * 1.35; g.moveTo(0, -w / 2); g.lineTo(L - h, -w / 2); g.lineTo(L - h, -w * 1.05); g.lineTo(L, 0); g.lineTo(L - h, w * 1.05); g.lineTo(L - h, w / 2); g.lineTo(0, w / 2); g.closePath(); })); };
export const glass = (c: C, x: number, y: number, s: number, rot = 0) => at(c, x, y, s, rot, () => { c.p.stroke([[70, 70], [170, 170]], 52); c.p.stroke([[78, 78], [168, 168]], 28, "#c9763f"); shape(c.p, "rgba(190,232,255,.55)", 0, (g) => g.arc(0, 0, 96, 0, TAU)); c.p.arc(0, 0, 96, 96, 0, 360, 36); c.p.arc(0, 0, 96, 96, 0, 360, 17, "#ffd23a"); c.p.arc(0, 0, 62, 62, 200, 250, 12, "#fff"); });
export const bubble = (c: C, x: number, y: number, w: number, h: number, tx: number, ty: number, fill = "#fff") => { const d = (g: G) => { g.roundRect(x, y, w, h, 40); }; const cx = cl(tx, x + 90, x + w - 90), top = ty < y, by = top ? y : y + h; shape(c.p, INK, 24, (g) => { d(g); g.moveTo(cx - 40, by); g.lineTo(tx, ty); g.lineTo(cx + 40, by); g.closePath(); }); shape(c.p, fill, 0, (g) => { d(g); }); shape(c.p, fill, 0, (g) => { g.moveTo(cx - 36, by + (top ? 6 : -6)); g.lineTo(tx, ty); g.lineTo(cx + 36, by + (top ? 6 : -6)); g.closePath(); }); };
/** a pot of soup; (x, y) = ground */
export const pot = (c: C, x: number, y: number, s: number, ex?: Ex, look = 0) => { shadow(c, x, y, 250 * s); at(c, x, y, s, 0, () => { const p = c.p; for (const e of [-1, 1]) { p.arc(e * 236, -210, 46, 40, 0, 360, 46); p.arc(e * 236, -210, 46, 40, 0, 360, 20, "#8a93b8"); } shape(p, "#aab3d6", 15, (g) => { g.moveTo(-230, -300); g.lineTo(230, -300); g.lineTo(214, -50); g.quadraticCurveTo(200, 0, 140, 0); g.lineTo(-140, 0); g.quadraticCurveTo(-200, 0, -214, -50); g.closePath(); }); shape(p, "#8a93b8", 0, (g) => { g.moveTo(150, -290); g.lineTo(222, -290); g.lineTo(206, -50); g.quadraticCurveTo(190, -8, 130, -8); g.lineTo(60, -8); g.quadraticCurveTo(150, -40, 150, -290); g.closePath(); }); shape(p, "#c9d0ea", 14, (g) => g.ellipse(0, -300, 236, 46, 0, 0, TAU)); shape(p, "#ff8a3c", 11, (g) => g.ellipse(0, -298, 206, 32, 0, 0, TAU)); for (let i = 0; i < 4; i++) shape(p, ["#ffd23a", "#57b84a"][i % 2], 6, (g) => g.arc(-120 + i * 78, -300 + 8 * Math.sin(c.t * 3 + i * 2), 13, 0, TAU)); if (ex) face(c, 0, -140, 1, ex, look, 0, "#aab3d6"); }); for (let i = 0; i < 3; i++) { const u = (c.t * 0.5 + i / 3) % 1; alpha(c, 0.75 * Math.sin(u * Math.PI), () => c.p.stroke(Array.from({ length: 14 }, (_, k) => [x + (i - 1) * 95 * s + 15 * s * Math.sin(k * 0.6 + c.t * 3 + i), y - (340 + 130 * u + k * 9) * s] as [number, number]), 15 * s, "#fff")); } };
export const spoon = (c: C, x: number, y: number, s: number, rot = 0, full = true) => at(c, x, y, s, rot, () => { c.p.stroke([[40, 0], [210, 0]], 32); c.p.stroke([[40, 0], [208, 0]], 13, "#c9d0ea"); shape(c.p, "#c9d0ea", 11, (g) => g.ellipse(0, 0, 56, 38, 0, 0, TAU)); if (full) shape(c.p, "#ff8a3c", 7, (g) => g.ellipse(0, -2, 40, 24, 0, 0, TAU)); });
export const bowl = (c: C, x: number, y: number, s: number) => at(c, x, y, s, 0, () => { shape(c.p, "#3f8fdc", 11, (g) => { g.moveTo(-70, -50); g.lineTo(70, -50); g.quadraticCurveTo(60, 14, 0, 14); g.quadraticCurveTo(-60, 14, -70, -50); g.closePath(); }); shape(c.p, "#ff8a3c", 10, (g) => g.ellipse(0, -50, 70, 16, 0, 0, TAU)); });
export const toque = (c: C, x: number, y: number, s: number) => at(c, x, y, s, 0, () => { shape(c.p, "#fff", 14, (g) => { g.moveTo(-86, 0); g.lineTo(-86, -70); g.bezierCurveTo(-170, -90, -150, -200, -70, -180); g.bezierCurveTo(-50, -240, 50, -240, 70, -180); g.bezierCurveTo(150, -200, 170, -90, 86, -70); g.lineTo(86, 0); g.closePath(); }); c.p.stroke([[-84, -34], [84, -34]], 9); });
/** a hand: thumb up, four fingers curled, wrist and sleeve to the lower right; the thumb tip is at (x, y) */
export const thumb = (c: C, x: number, y: number, s: number, rot = 0) => at(c, x, y, s, rot + 0.3, () => { const p = c.p, SK = "#ffd2a8", SH = "#f2b483", W = 15;
  shape(p, "#3f8fdc", W, (g) => g.roundRect(330, 238, 620, 226, 40)); shape(p, "#2f74bd", 0, (g) => g.roundRect(400, 392, 540, 62, 26)); shape(p, "#fff", W, (g) => g.roundRect(290, 222, 74, 258, 30));
  const hand = (g: G) => { g.moveTo(-52, 6); g.bezierCurveTo(-54, -62, 50, -66, 56, 4); g.bezierCurveTo(60, 90, 84, 140, 130, 176); g.bezierCurveTo(170, 206, 230, 226, 300, 238); g.lineTo(300, 466); g.bezierCurveTo(240, 486, 190, 508, 120, 508); g.lineTo(-20, 508); g.bezierCurveTo(-66, 500, -72, 440, -66, 400); g.bezierCurveTo(-72, 340, -70, 260, -44, 214); g.bezierCurveTo(-50, 140, -52, 70, -52, 6); g.closePath(); };
  shape(p, SK, W, hand); c.g.save(); c.g.beginPath(); hand(c.g); c.g.clip(); shape(p, SH, 0, (g) => { g.moveTo(320, 420); g.quadraticCurveTo(180, 470, 60, 520); g.lineTo(330, 540); g.closePath(); }); c.g.restore(); shape(p, null, W, hand);
  for (let i = 0; i < 4; i++) { const w = [196, 208, 200, 172][i]; shape(p, SK, W - 2, (g) => g.roundRect(-126 + [6, 0, 4, 18][i], 206 + i * 76, w, 80, 40)); p.stroke([[-126 + w - 46, 246 + i * 76], [-126 + w - 14, 246 + i * 76]], 0.01, SH); }
  shape(p, "#fff3e6", 9, (g) => { g.moveTo(-28, 14); g.bezierCurveTo(-30, -38, 30, -40, 32, 12); g.bezierCurveTo(34, 44, -26, 46, -28, 14); g.closePath(); }); });
/** scissors, pivot at (0, 0), blades up; open = half angle (0.05 closed .. 0.42 open) */
export const scissors = (c: C, x: number, y: number, s: number, rot: number, open: number) => at(c, x, y, s, rot, () => { const p = c.p; for (const e of [-1, 1]) at(c, 0, 0, 1, e * open, () => {
  p.stroke([[0, 0], [-e * 24, 60], [-e * 58, 118]], 50); p.arc(-e * 72, 186, 48, 60, 0, 360, 48); p.arc(-e * 72, 186, 48, 60, 0, 360, 24, "#ff6b57"); p.stroke([[0, 4], [-e * 24, 60], [-e * 52, 116]], 26, "#ff6b57");
  shape(p, "#dfe5f5", 12, (g) => { g.moveTo(-e * 20, 34); g.lineTo(-e * 6, -300); g.quadraticCurveTo(e * 40, -190, e * 34, 20); g.quadraticCurveTo(e * 8, 48, -e * 20, 34); g.closePath(); }); shape(p, "#aab4d2", 0, (g) => { g.moveTo(-e * 1, -262); g.quadraticCurveTo(e * 33, -180, e * 28, 14); g.lineTo(e * 12, 18); g.quadraticCurveTo(e * 18, -150, -e * 1, -262); g.closePath(); }); });
  p.ell(0, 0, 19, 19, "#ffd23a", 10); p.stroke([[-7, 7], [7, -7]], 6); });
/** opening angle for scissors that cut at the times in `cuts` */
export const snip = (u: number, cuts: number[]) => { let k = 0; for (const t of cuts) { const d = u - t; k = Math.max(k, d < 0 ? io(1 + d / 0.16) : io(1 - (d - 0.05) / 0.22)); } return 0.05 + 0.37 * (1 - k); };
/** a waste bin with a real opening; draw what falls in between back and front. (x, y) = ground */
export const binBack = (c: C, x: number, y: number, s: number) => { shadow(c, x, y + 4, 210 * s); at(c, x, y, s, 0, () => shape(c.p, "#4a5478", 14, (g) => g.ellipse(0, -430, 232, 44, 0, 0, TAU))); };
export const binFront = (c: C, x: number, y: number, s: number) => at(c, x, y, s, 0, () => { const p = c.p, f = (g: G) => { g.moveTo(-216, -424); g.ellipse(0, -430, 218, 44, 0, Math.PI, 0, true); g.lineTo(172, -30); g.ellipse(0, -30, 172, 32, 0, 0, Math.PI, false); g.closePath(); };
  shape(p, "#8a93b8", 14, f); c.g.save(); c.g.beginPath(); f(c.g); c.g.clip(); shape(p, "#6f789e", 0, (g) => { g.moveTo(96, -420); g.lineTo(240, -460); g.lineTo(200, 20); g.lineTo(78, 20); g.closePath(); }); shape(p, "#aab3d6", 0, (g) => { g.moveTo(-190, -420); g.lineTo(-140, -400); g.lineTo(-116, 20); g.lineTo(-160, 20); g.closePath(); }); for (const k of [-0.62, -0.22, 0.22, 0.62]) p.stroke([[k * 206, -330 + 20 * (1 - k * k)], [k * 172, -52 + 24 * (1 - k * k)]], 13, "#55608a"); c.g.restore(); shape(p, null, 14, f);
  p.arc(0, -430, 226, 48, 0, 180, 50); p.arc(0, -430, 226, 48, 0, 180, 24, "#c3cbe6"); });
/** an open tin of spam; (x, y) = ground, about 560 wide and 640 high */
export const spamCan = (c: C, x: number, y: number, s: number, rot = 0) => { shadow(c, x, y + 6, 300 * s); at(c, x, y, s, rot, () => { const p = c.p, W = 262, ry = 58, H = 500, g = c.g;
  at(c, 150, -H - 66, 1, 0.42, () => { shape(p, "#c3cbe6", 14, (q) => q.ellipse(40, -92, 218, 128, 0, 0, TAU)); shape(p, "#e6ebf8", 9, (q) => q.ellipse(40, -92, 172, 96, 0, 0, TAU)); p.arc(40, -92, 46, 34, 0, 360, 30); p.arc(40, -92, 46, 34, 0, 360, 13, "#8a93b8"); });
  const body = (q: G) => { q.moveTo(-W, -H); q.lineTo(-W, -ry); q.ellipse(0, -ry, W, ry, 0, Math.PI, 0, true); q.lineTo(W, -H); q.closePath(); }; shape(p, "#c3cbe6", 0, body); g.save(); g.beginPath(); body(g); g.clip();
  const band = (a: number, b: number, col: string, ol = 0) => shape(p, col, ol, (q) => { q.moveTo(-W, a); q.ellipse(0, a, W, ry, 0, Math.PI, 0, true); q.lineTo(W, b); q.ellipse(0, b, W, ry, 0, 0, Math.PI, false); q.closePath(); });
  band(-H + 40, -ry - 44, "#e8483f", 12); band(-H + 64, -H + 84, "#ffd23a"); band(-ry - 88, -ry - 68, "#ffd23a"); shape(p, "rgba(255,255,255,.34)", 0, (q) => q.rect(-W + 34, -H - 40, 34, H + 80)); shape(p, "rgba(255,255,255,.22)", 0, (q) => q.rect(-W + 80, -H - 40, 12, H + 80)); shape(p, "rgba(36,23,38,.18)", 0, (q) => q.rect(W - 84, -H - 40, 110, H + 90)); p.arc(0, -ry - 20, W, ry, 0, 180, 8, "#8a93b8"); g.restore(); shape(p, null, 15, body);
  shape(p, "#fff6dc", 12, (q) => q.ellipse(0, -H / 2 + 14, 206, 98, -0.05, 0, TAU)); T(c, "SPAM", 0, -H / 2 + 20, 132, "#e8483f", { ol: 0, rot: -0.05 });
  shape(p, "#e6ebf8", 15, (q) => q.ellipse(0, -H, W + 6, ry + 4, 0, 0, TAU)); shape(p, "#ff9d8f", 11, (q) => q.ellipse(0, -H + 6, W - 34, ry - 16, 0, 0, TAU)); shape(p, "#ffb9ae", 0, (q) => q.ellipse(-50, -H, 110, 16, 0, 0, TAU)); }); };

// ---------------- charts ----------------
/** Pip's own graph: fast climb, flat after three hours. h = hours 0..24 */
export const curve = (h: number) => 1222 * (h >= 3 ? 1 : 1 - (1 - h / 3) ** 2.4);
export const graph = (c: C, x: number, y: number, w: number, h: number, upto: number, o: { col?: string; dead?: boolean; axis?: boolean } = {}) => { const { p } = c; if (o.axis !== false) { for (const [v, s] of [[0, "0"], [500, "500"], [1000, "1,000"]] as [number, string][]) { const Y = y + h - (v / 1400) * h; p.stroke([[x, Y], [x + w, Y]], 5, "rgba(36,23,38,.2)"); TB(c, s, x - 18, Y, 34, INK, { al: "right" }); } p.stroke([[x, y], [x, y + h], [x + w, y + h]], 12); } const pts: [number, number][] = []; for (let i = 0; i <= 150; i++) { const H = (i / 150) * upto; pts.push([x + (H / 24) * w, y + h - (curve(H) / 1400) * h]); } if (upto > 0) { p.stroke(pts, 30); p.stroke(pts, 15, o.col ?? "#ff6b57"); } return pts[pts.length - 1]; };
/** ring gauge */
export const ring = (c: C, x: number, y: number, r: number, v: number, col: string, w = 60) => { c.p.arc(x, y, r, r, 0, 360, w + 22); c.p.arc(x, y, r, r, 0, 360, w, "#e9dfd0"); const q = ((w / 2 / r) * 180) / Math.PI; if (v > 6) c.p.arc(x, y, r, r, -90 + q, -90 + 3.6 * v - q, w, col); };
export const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, ",");
export const clock = (c: C, x: number, y: number, r: number, h: number, ex?: Ex) => { const p = c.p; shape(p, "#ffd23a", r * 0.09, (g) => g.arc(x, y, r, 0, TAU)); shape(p, "#fffaf0", r * 0.07, (g) => g.arc(x, y, r * 0.82, 0, TAU)); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; p.stroke([[x + r * 0.7 * Math.cos(a), y + r * 0.7 * Math.sin(a)], [x + r * 0.76 * Math.cos(a), y + r * 0.76 * Math.sin(a)]], r * 0.05); } if (ex) face(c, x, y + r * 0.1, r / 190, ex, 0, 0, "#fffaf0"); const A = (h / 12) * TAU - TAU / 4, B = h * TAU - TAU / 4; if (!ex) { p.stroke([[x, y], [x + r * 0.42 * Math.cos(A), y + r * 0.42 * Math.sin(A)]], r * 0.1); p.stroke([[x, y], [x + r * 0.62 * Math.cos(B), y + r * 0.62 * Math.sin(B)]], r * 0.07); } };
/** a person holding a phone out in front (faces right; flip = faces left) */
export const holder = (c: C, key: string, o: Outfit, x: number, y: number, h: number, expr: FrontOpts["expr"], flip = false) => { man(c, key, o, x, y, h, { expr, look: 0.9, gest: "point", flip, rot: -0.014 * Math.sin(c.t * 1.7 + x) }); at(c, x + (flip ? -1 : 1) * 0.25 * h, y - 0.56 * h, h / 900, flip ? -0.12 : 0.12, () => { shape(c.p, INK, 0, (g) => g.roundRect(-44, -76, 88, 152, 18)); shape(c.p, "#9fe0ff", 0, (g) => g.roundRect(-33, -62, 66, 124, 8)); shape(c.p, "#fff", 0, (g) => { g.moveTo(-10, -18); g.lineTo(20, 0); g.lineTo(-10, 18); g.closePath(); }); }); };
/** where pip()'s right hand ends up: same x, y, s, sq and arm angle (degrees) as the pip() call */
export const hand = (x: number, y: number, s: number, deg: number, sq = 0): [number, number] => { const r = (deg * Math.PI) / 180; return [x + s * (1 + sq * 0.5) * (126 + Math.sin(r) * 136), y + s * (-120 + (1 - sq) * (-190 + Math.cos(r) * 136))]; };
/** a person with a spoon in the right hand: q = 0 spoon held low, 1 = bowl at the mouth */
export const taster = (c: C, key: string, o: Outfit, x: number, y: number, h: number, q: number, full: boolean, f: FrontOpts) => { const k = Math.round(cl(q) * 10) / 10, s = h / 1000, m = s / 0.00216, hx = mixn(0.36, 0.3, k), hy = mixn(0.72, 1.2, k); man(c, key, o, x, y, h, { ...f, hands: [null, [hx, hy, 0.1]] }); at(c, x, y, 1, 0.014 * Math.sin(c.t * 1.7 + x), () => { const X = hx * m, Yy = -hy * m, th = mixn(2.2, 0.35, k), S = 0.72 * s; spoon(c, X - 196 * S * Math.cos(th), Yy - 196 * S * Math.sin(th), S, th, full); c.p.dot(X, Yy, 13 * s); }); };
