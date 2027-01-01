// Example film: Inky the octopus (a true story, New Zealand 2016). 9:16, about 23 seconds, the end leads back to the beginning.
// Places are in metres: x to the right, y up, z towards the lens. k.view(eye, target, eye at the end, target at the end).
import * as THREE from "three";
import type { S4 } from "../../kit/stage/px3";
import type { Short } from "../../kit/stage/story";
import { cl, io, mx } from "../../kit/stage/story";
import * as Pr from "../../kit/stage/props3";
import type { CEx } from "../../kit/paint/kit";
import { words } from "../../kit/stage/words";
import LINES from "./lines.json";

/** Inky pushes the lid up and climbs out: q goes from 0 to 1 */
const escape = (k: S4, q: number, ex: CEx = "smug") => { const e = io(q); k.aqua({ lid: 0.5 + 1.25 * e }); k.ink3(-0.1, mx(1.2, 2.02, e) + 0.03 * Math.sin(k.t * 3), 0.42, 1.2, { ex, look: 0.8, speed: 1.6 }, { key: "esc" }); };
/** Inky swims through the pipe: v goes from 0 to 1 */
const inPipe = (k: S4, v: number): THREE.Vector3 => { const p = Pr.PC.getPointAt(cl(v)); k.ink3(p.x, p.y - 0.34, 0.12, 0.6, { ex: "grin", speed: 3 }, { key: "pipe" }); return p; };

export const inky: Short = {
  id: "Inky", size: [1080, 1920], lines: LINES, tail: 0.12,
  scenes: [
    ["This octopus broke", (k, _at, u) => {
      escape(k, 0.8 + u / 5);
      k.view([0.5, 2.25, 6.2], [0, 1.75, 0], [0.3, 2.25, 5.8], [0, 1.8, 0]);
      words(k, ["THIS OCTOPUS", "BROKE OUT"], 1);
    }],
    ["But all he", (k, _at, u) => {
      k.aqua({ lid: 1.4, trail: cl(u / 1.4) });
      k.view([2.2, 2.0, 5.6], [2.2, 0.5, 0.4], [3.6, 1.8, 5.0], [3.5, 0.35, 0.5], io(u / 1.8));
      words(k, ["ONLY A", "WET TRAIL"], u - 0.5, { y: 0.24 });
    }],
    ["His tank had", (k, at) => {
      const s = at("Inky squeezed"), f = at("Inky squeezed|and climbed");
      if (s < 0) {
        k.aqua({ lid: 0.9 }); k.ink3(0, 1.0, 0.2, 1.0, { ex: "smug", up: -1 }, { key: "esc" });
        k.view([0.9, 2.3, 5.0], [0, 1.95, 0], [0.7, 2.3, 4.5], [0, 2.0, 0]);
        words(k, ["A SMALL GAP"], at("His tank had|small"), { y: 0.17 });
      } else if (f < 0) {
        escape(k, s / 1.6, "focus");
        k.view([0.5, 2.25, 6.0], [0, 1.75, 0], [0.3, 2.25, 5.6], [0, 1.8, 0]);
        words(k, ["HE SQUEEZED", "THROUGH"], s - 0.2);
      } else {
        const q = io(f / 1.4); k.aqua({ lid: 1.7 });
        k.ink3(mx(1.8, 2.2, q), mx(1.8, 0.02, q * q), 0.95, 1.05, { ex: "focus", speed: 3 }, { key: "esc", rot: -0.5 * Math.sin(q * Math.PI) });
        if (q > 0.6) k.blob(2.2, 0, 0.95, 1.2 * (q - 0.6) * 2.5);
        k.view([2.0, 2.4, 7.0], [1.75, 1.75, 0.4], [2.25, 1.8, 5.6], [2.2, 0.5, 0.5], io(f / 1.5));
        words(k, ["DOWN TO", "THE FLOOR"], f - 0.2, { y: 0.73 });
      }
    }],
    ["Then he found", (k, at, u) => {
      const p = at("Fifty metres"), o = at("And at the end|the Pacific");
      if (p < 0) {
        const x = mx(3.2, 3.95, io(u / 1.1)); k.aqua({ lid: 1.4, trail: 0.8 });
        k.ink3(x, 0.02, 0.75, 0.95, { ex: "shock", look: 0.9, speed: 3 }, { key: "esc" }); k.blob(x, 0, 0.75, 1.1);
        k.view([4.1, 1.9, 5.4], [3.95, 0.45, 0.8], [4.3, 1.8, 4.9], [4.2, 0.4, 0.8]);
        words(k, ["A DRAIN!"], u - 0.5, { y: 0.74 });
      } else if (o < 0) {
        k.drain3(); const P = inPipe(k, 0.1 + 0.86 * cl(p / Math.max(0.5, p - o)));
        k.view([P.x + 0.2, P.y + 0.5, 6.0], [P.x + 0.2, P.y - 0.35, 0]);
        words(k, ["50 METRES", "OF PIPE"], p - 0.1);
      } else {
        k.sea3(); k.ink3(0, 0.55 + 0.1 * Math.sin(k.t * 2), 0.6, 1.75, { ex: "laugh", armsUp: 0.5 + 0.4 * Math.sin(k.t * 5) }, { key: "sea" });
        k.view([0.3, 1.3, 7.4], [0, 1.0, 0], [0.1, 1.3, 6.8], [0, 1.0, 0]);
        words(k, ["THE OCEAN!"], o - 0.1);
      }
    }],
    ["They searched", (k, at, u) => {
      const g = at("Inky was gone"), i = at("So if you"), b = at("Because");
      if (g < 0) {
        k.aqua({ lid: 1.4, trail: 0.9 }); k.view([4.4, 1.8, 4.6], [4.4, 0.55, 0.8], [4.4, 1.7, 4.2], [4.4, 0.5, 0.8]);
        k.put3("mg", Pr.magnifier, [4.3 + 0.25 * Math.sin(k.t * 3), 0.8, 1.4], { s: 0.24, r: [-0.25, 0, 0] });
        words(k, ["THEY LOOKED", "FOR HIM"], u - 0.1, { y: 0.24 });
      } else if (i < 0) {
        k.aqua({ lid: 0 }); k.view([0.4, 1.9, 6.0], [0, 1.4, 0], [0.2, 1.9, 5.5], [0, 1.4, 0]);
        words(k, ["GONE."], g - 0.1);
      } else if (b < 0) {
        k.aqua({ lid: 1.1 * (1 - io(i / 1.7)) }); k.view([0.6, 2.3, 5.8], [0, 1.6, 0], [0.3, 2.2, 5.3], [0, 1.6, 0]);
        words(k, ["CLOSE", "THE LID!"], i - 1.2);
      } else {
        // the last second leads into the first picture: "Because... this octopus broke out"
        escape(k, 0.8 * io(b / 0.7)); k.view([0.5, 2.25, 6.2], [0, 1.75, 0]);
        words(k, ["BECAUSE..."], b, { y: 0.74 });
      }
    }],
  ],
};
