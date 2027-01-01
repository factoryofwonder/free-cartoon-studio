// One walk for everybody: a foot on the floor stays on its spot of the world, only the lifted foot goes forward.
// The steps come from the distance gone, never from the clock.
import { cl, smooth } from "./story";
/** d = metres gone, D = whole way (none = endless), L = metres of two steps, to(e) = where the body is e metres further on [x, z] */
export type Walk = { d: number; D?: number; L: number; run?: boolean; to: (e: number) => [number, number] };
/** straight way, q = 0..1 of it; the steps are fitted so that both feet stand side by side at the start and at the end */
export const line = (x0: number, z0: number, x1: number, z1: number, q: number, L = 0.72, run = false): Walk => { const X = x1 - x0, Z = z1 - z0, D = Math.max(1e-6, Math.hypot(X, Z)), n = Math.max(1, Math.round((2 * D) / L)); return { d: D * cl(q), D, L: (2 * D) / n, run, to: (e) => [(X / D) * e, (Z / D) * e] }; };
/** foot i: e = metres before (+) or behind (-) the body, lift 0..1, roll 1 = toes down .. -1 = toes up */
export const step = (w: Walk, i: number) => { const b = w.run ? 0.42 : 0.6, c = w.d / w.L + b / 2 + i * 0.5, n = Math.floor(c), p = c - n, at = (n - i * 0.5) * w.L, k = w.D === undefined ? 1 : cl(Math.min(w.d, w.D - w.d) / (w.L * 0.22)); if (p < b) return { e: at - w.d, lift: 0, roll: 0 }; const g = (p - b) / (1 - b); return { e: at + w.L * smooth(g) - w.d, lift: Math.sin(Math.PI * g) * k, roll: Math.cos(Math.PI * g) * k }; };
/** 1 while walking, 0 at both ends */
export const going = (w: Walk) => (w.D === undefined ? 1 : cl(Math.min(w.d, w.D - w.d) / (w.L * 0.25)));
/** height of the body: up when it stands over one foot, down between two steps (0..1) */
export const bob = (w: Walk) => 0.5 + 0.5 * Math.cos((4 * Math.PI * w.d) / w.L);
/** feet of a library card: the spot on the floor is looked at from the lens and marked on the card. unit = metres of one drawing unit */
export const cardFeet = (w: Walk, x: number, fl: number, z: number, unit: number, dir: number, eye: { x: number; y: number; z: number }) => { const r = Math.atan2(eye.x - x, eye.z - z), nx = Math.sin(r), nz = Math.cos(r); return [0, 1].map((i) => { const s = step(w, i), [dx, dz] = w.to(s.e), px = x + dx, pz = z + dz, t = ((x - eye.x) * nx + (z - eye.z) * nz) / ((px - eye.x) * nx + (pz - eye.z) * nz), qx = eye.x + t * (px - eye.x), qy = eye.y + t * (fl - eye.y), qz = eye.z + t * (pz - eye.z); return [(dir * ((qx - x) * nz - (qz - z) * nx)) / unit, -(qy - fl) / unit - s.lift * (w.run ? 92 : 52), s.lift > 0 ? 10 + 24 * s.roll : 0] as [number, number, number]; }) as [[number, number, number], [number, number, number]]; };
/** pose of a walking card */
export const cardWalk = (w: Walk, dir: number) => ({ legs: w.run ? "run" : "walk", dir, phase: (2 * Math.PI * w.d) / w.L + Math.PI / 2 });
