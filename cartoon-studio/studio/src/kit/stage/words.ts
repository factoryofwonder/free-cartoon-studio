import type { S4 } from "./px3";
import { T } from "../paint/kit";
import { pop } from "../pip/kit";
import { VIEW } from "./view";
/** big words over the picture: one or two short rows, the second one yellow. u = seconds since they appear.
 *  y = middle of the first row as a part of the picture height; 0.62 to 0.70 stays clear of the buttons of YouTube and Instagram */
export const words = (k: S4, rows: string[], u: number, o: { y?: number; size?: number } = {}) => {
  if (u <= 0) return; const size = o.size ?? VIEW.w * 0.13, y = (o.y ?? (rows.length > 1 ? 0.64 : 0.67)) * VIEW.h;
  rows.forEach((s, i) => T(k.c, s, VIEW.w / 2, y + i * size * 1.12, size, i % 2 ? "#ffe23a" : "#fff", { s: pop(u) }));
};
