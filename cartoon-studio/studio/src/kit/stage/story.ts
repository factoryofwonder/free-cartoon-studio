// The clock of a film. The voice decides everything: tools/voice.py writes lines.json, and every scene starts with the first words of a line.
import type { S4 } from "./px3";
import { VIEW } from "./view";
export const FPS = 30;
export type V3 = [number, number, number];
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
export const io = (x: number) => { const u = cl(x); return u * u * u * (u * (6 * u - 15) + 10); };
export const easeOut = (x: number) => 1 - (1 - cl(x)) ** 3;
export const mx = (a: number, b: number, u: number) => a + (b - a) * u;
export const rnd = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

/** one spoken line: text, start and end in seconds */
export type Line = { text: string; s: number; e: number };
/** draws one frame of a scene. k = the stage. at("words") = seconds since the line that begins with these words started (negative = not yet).
 *  at("line|word") = seconds since that word inside the line. u = seconds since the scene started, len = its length */
export type Draw = (k: S4, at: (words: string) => number, u: number, len: number) => void;
export type Short = { id: string; size: [number, number]; lines: Line[]; /** seconds after the last word */ tail: number; /** [first words of the line where the scene starts, drawing] */ scenes: [string, Draw][] };

const norm = (s: string) => s.replace(/[“”"]/g, "").trim();
export const framesOf = (s: Short) => Math.ceil((s.lines[s.lines.length - 1].e + s.tail) * FPS);
let cur: { id: string; first: number[]; start: number[]; s: Short; memo: Map<string, number>[] } | null = null;
/** the film that is played now */
export const play = (s: Short) => {
  if (cur?.id === s.id) return; VIEW.w = s.size[0]; VIEW.h = s.size[1];
  const first: number[] = [], start: number[] = [];
  for (const [key] of s.scenes) { const from = first.length ? first[first.length - 1] + 1 : 0, i = s.lines.findIndex((l, j) => j >= from && norm(l.text).startsWith(key)); if (i < 0) throw new Error(`no line starts with "${key}"`); first.push(i); start.push(start.length ? Math.round((s.lines[i].s - 0.16) * FPS) : 0); }
  cur = { id: s.id, first, start, s, memo: s.scenes.map(() => new Map()) };
};
export const sceneAt = (f: number) => {
  const c = cur!; let i = c.start.length - 1; while (i && f < c.start[i]) i--;
  const at = (key: string) => { let v = c.memo[i].get(key); if (v === undefined) { const [k, w] = key.split("|"), l = c.s.lines.find((q, j) => j >= c.first[i] && norm(q.text).startsWith(k)); if (!l) throw new Error(`no line starts with "${k}"`); v = l.s; if (w) { const q = norm(l.text), n = q.indexOf(w); if (n < 0) throw new Error(`"${w}" is not in "${q}"`); v += ((l.e - l.s) * n) / q.length; } c.memo[i].set(key, v); } return v; };
  return { i, a: c.start[i], b: c.start[i + 1] ?? framesOf(c.s), draw: c.s.scenes[i][1], from: at };
};
