// People of the 3D film: the same library people as in the 2D film, a little bigger in the head, drawn on lit cards.
import * as THREE from "three";
import { person, BUILD, Look, Pose } from "../../characters/body";
import { PEN, G } from "../../characters/draw";
import { look } from "../flat/kit";
export type { Pose, Look };
/** metres per unit of the library; ink line on the cards against the library */
export const U = 0.0016, LINE = 1.15;
const cache = new Map<string, Look>();
export const who = (id: string): Look => { let l = cache.get(id); if (!l) { const o = look(id), b = o.build ?? "man"; BUILD[b + "_v3"] ??= { ...BUILD[b], hs: BUILD[b].hs * 1.14 }; l = { ...o, build: b + "_v3", linen: false }; cache.set(id, l); } return l; };
export const BOX = [1500, 1500] as const, FOOT = 44;
export const GEO = (() => { const g = new THREE.PlaneGeometry(BOX[0] * U, BOX[1] * U); g.translate(0, (BOX[1] / 2 - FOOT) * U, 0); return g; })();
/** card uv -> the head and body zones of cardshade.ts */
export const ZONE = (() => { const sx = (BOX[0] * 0.2) / 135, sy = BOX[1] * 0.00078; return new THREE.Vector4(sx, sy, 0.5 - 0.5 * sx, 0.58 - (FOOT + 640) * 0.00078); })();
export const drawPerson = (g: G, k: number, id: string, o: Pose) => { PEN.fat = LINE; g.save(); g.setTransform(k, 0, 0, k, 0, 0); PEN.unit = k * LINE; g.translate(BOX[0] / 2, BOX[1] - FOOT); person(g, who(id), o); PEN.unit = 0; g.restore(); };
