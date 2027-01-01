// Browser side of tools/characters.mjs: draws the character library on canvases and posts PNG pictures and review sheets back.
import { PEN, SPY } from "./draw";
export type G = CanvasRenderingContext2D;
export type Item = {
  id: string; name: string; set: string; w: number; h: number; draw: (g: G) => void;
  /** same drawing scale for a whole row (people keep their real size next to each other); undefined = fit the cell */
  unit?: number; note?: string; no?: number;
};
type Box = { x0: number; y0: number; x1: number; y1: number };
const post = async (path: string, body: BodyInit) => { const r = await fetch(path, { method: "POST", body }); if (!r.ok) throw new Error("post " + path); };
const blob = (c: HTMLCanvasElement, type = "image/png", q = 0.95) => new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("no picture"))), type, q));
const canvas = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };

/** where the ink is, in design units (drawn small first, with a margin so nothing is lost outside the card) */
const M = 0.25;
export const inkBox = (it: Item): Box => {
  const k = 260 / Math.max(it.w, it.h), W = Math.ceil(it.w * k * (1 + 2 * M)), H = Math.ceil(it.h * k * (1 + 2 * M)), c = canvas(W, H), g = c.getContext("2d", { willReadFrequently: true })!;
  g.translate(it.w * k * M, it.h * k * M); g.scale(k, k); it.draw(g);
  const d = g.getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 16) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { x0: (x0 - 1) / k - it.w * M, y0: (y0 - 1) / k - it.h * M, x1: (x1 + 2) / k - it.w * M, y1: (y1 + 2) / k - it.h * M };
};

/** one line thickness for people, animals, places and things: a person of 1150 units with lines of 8 units is the measure */
const LINE = 1 / 1150;
const drawIn = (g: G, it: Item, b: Box, cx: number, base: number, k: number) => { g.save(); g.translate(cx - ((b.x0 + b.x1) / 2) * k, base - b.y1 * k); g.scale(k, k); it.draw(g); g.restore(); };

const single = async (it: Item, H: number) => {
  const b = inkBox(it), w = b.x1 - b.x0, h = b.y1 - b.y0, pad = 0.04 * Math.max(w, h), k = Math.min(H / (h + 2 * pad), (1.6 * H) / (w + 2 * pad)), c = canvas((w + 2 * pad) * k, (h + 2 * pad) * k), g = c.getContext("2d")!;
  g.setTransform(k, 0, 0, k, (pad - b.x0) * k, (pad - b.y0) * k); PEN.unit = H * LINE * 1.06; it.draw(g); PEN.unit = 0; await post(`/png?id=${encodeURIComponent(it.id)}`, await blob(c));
};

/** close-ups of every painted hand (opt.hands = 1) or face (opt.hands = 2), `cols` in a row, cells of cw x cw, each with the number of its character */
const handSheet = async (name: string, items: Item[], o: SheetOpt) => {
  const H = 1400, shots: { no: string; c: HTMLCanvasElement }[] = [];
  for (const it of items) {
    const b = inkBox(it), w = b.x1 - b.x0, h = b.y1 - b.y0, pad = 0.04 * Math.max(w, h), k = Math.min(H / (h + 2 * pad), (1.6 * H) / (w + 2 * pad)), c = canvas((w + 2 * pad) * k, (h + 2 * pad) * k), g = c.getContext("2d")!;
    g.fillStyle = "#bcdcef"; g.fillRect(0, 0, c.width, c.height); g.setTransform(k, 0, 0, k, (pad - b.x0) * k, (pad - b.y0) * k); PEN.unit = H * LINE * 1.06; SPY.hands = []; SPY.what = o.hands ?? 1; it.draw(g); PEN.unit = 0; const all = SPY.hands; SPY.hands = null;
    const one: [number, number, number][] = []; for (const v of all) if (!one.some((q) => Math.hypot(q[0] - v[0], q[1] - v[1]) < v[2] * 0.5)) one.push(v);
    for (const [x, y, r] of one) { const s = canvas(o.cw, o.cw), q = s.getContext("2d")!; q.fillStyle = "#bcdcef"; q.fillRect(0, 0, o.cw, o.cw); q.imageSmoothingQuality = "high"; q.drawImage(c, x - r, y - r, 2 * r, 2 * r, 0, 0, o.cw, o.cw); shots.push({ no: String(it.no ?? ""), c: s }); }
  }
  const rows = Math.ceil(shots.length / o.cols), c = canvas(o.cols * (o.cw + 6) + 6, rows * (o.cw + 6) + 6), g = c.getContext("2d", { alpha: false })!; g.fillStyle = "#f4efe4"; g.fillRect(0, 0, c.width, c.height);
  shots.forEach((s, i) => { const x = 6 + (i % o.cols) * (o.cw + 6), y = 6 + Math.floor(i / o.cols) * (o.cw + 6); g.drawImage(s.c, x, y); g.fillStyle = "#e2453c"; g.fillRect(x, y, 34, 19); g.fillStyle = "#fff"; g.font = "700 15px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s.no, x + 17, y + 10); });
  await post(`/sheet?id=${encodeURIComponent(name)}`, await blob(c, "image/jpeg", 0.93));
};
export type SheetOpt = { hands?: number; cols: number; cw: number; ch: number; bg?: [string, string]; title?: string; label?: boolean };
const sheet = async (name: string, items: Item[], o: SheetOpt) => {
  const rows = Math.ceil(items.length / o.cols), top = o.title ? 92 : 20, W = o.cols * o.cw + 40, H = top + rows * o.ch + 20, c = canvas(W, H), g = c.getContext("2d", { alpha: false })!, [A, B] = o.bg ?? ["#cfe6f5", "#b9d9ee"];
  g.fillStyle = "#f4efe4"; g.fillRect(0, 0, W, H);
  if (o.title) { g.fillStyle = "#241726"; g.font = "700 46px 'Trebuchet MS'"; g.textBaseline = "middle"; g.textAlign = "left"; g.fillText(o.title, 34, 50); }
  for (let i = 0; i < items.length; i++) {
    const it = items[i], x = 20 + (i % o.cols) * o.cw, y = top + Math.floor(i / o.cols) * o.ch, lab = o.label === false ? 0 : 50;
    g.fillStyle = (i + Math.floor(i / o.cols)) % 2 && o.cols % 2 === 0 ? B : i % 2 ? B : A; g.beginPath(); g.roundRect(x + 6, y + 6, o.cw - 12, o.ch - 12, 20); g.fill();
    const b = inkBox(it), w = b.x1 - b.x0, h = b.y1 - b.y0, fit = Math.min((o.cw - 44) / w, (o.ch - 40 - lab) / h), k = it.unit ? Math.min(fit, it.unit * ((o.ch - 40 - lab) / 1000)) : fit, base = y + o.ch - 18 - lab;
    g.fillStyle = "rgba(36,23,38,.15)"; g.beginPath(); g.ellipse(x + o.cw / 2, base - 3, Math.min(0.46 * w * k, o.cw * 0.42), 9, 0, 0, Math.PI * 2); g.fill();
    PEN.unit = (o.ch - 40 - lab) * LINE * 1.06; drawIn(g, it, b, x + o.cw / 2, base, k); PEN.unit = 0;
    if (lab) { const n = it.no ? String(it.no) : ""; let s = 25; g.textBaseline = "middle"; g.textAlign = "left"; const fw = () => { g.font = `700 ${s}px 'Trebuchet MS'`; return g.measureText(it.name).width + (n ? 46 : 0); }; while (fw() > o.cw - 30 && s > 13) s--; const tw = fw(), x0 = x + (o.cw - tw) / 2, yy = y + o.ch - 32;
      if (n) { g.fillStyle = "#e2453c"; g.beginPath(); g.roundRect(x0 - 2, yy - 16, 42, 32, 9); g.fill(); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "700 20px 'Trebuchet MS'"; g.fillText(n, x0 + 19, yy + 1); }
      g.textAlign = "left"; g.fillStyle = "#241726"; g.font = `700 ${s}px 'Trebuchet MS'`; g.fillText(it.name, x0 + (n ? 46 : 0), yy + 1); }
  }
  await post(`/sheet?id=${encodeURIComponent(name)}`, await blob(c, "image/jpeg", 0.93));
};

/** job from the script: { png: [ids], H, sheets: [{ name, ids, opt }] } */
export const run = async (all: Item[]) => {
  try {
    const job = await (await fetch("/job")).json() as { list?: boolean; png?: string[]; H?: number; sheets?: { name: string; ids: string[]; opt: SheetOpt }[] };
    const by = new Map(all.map((i) => [i.id, i])); if (by.size !== all.length) { const seen = new Set<string>(); for (const i of all) { if (seen.has(i.id)) throw new Error("two characters share the id " + i.id); seen.add(i.id); } }
    if (job.list) { await post("/list", JSON.stringify(all.map(({ id, name, set, no, note }) => ({ id, name, set, no, note })))); await post("/done", "listed"); return; }
    const pick = (ids: string[]) => ids.map((i) => { const v = by.get(i); if (!v) throw new Error("no character " + i); return v; });
    for (const it of pick(job.png ?? [])) await single(it, job.H ?? 1200);
    for (const s of job.sheets ?? []) await (s.opt.hands ? handSheet : sheet)(s.name, pick(s.ids), s.opt);
    await post("/done", "ok");
  } catch (e) { await fetch("/error", { method: "POST", body: String((e && (e as Error).stack) || e) }); }
};
