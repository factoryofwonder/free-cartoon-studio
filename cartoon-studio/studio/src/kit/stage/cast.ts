// The heroes of the studio as real 3D models with a drawn face: Pip (a Short with legs) and the robot chef. Metres; front = +z.
import { Walk, step, going, bob } from "./gait";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { V, RB, M4 } from "./real";
import { NOINK } from "./ink";
import { ctex } from "./models";
import { std } from "./parts";
import { Live } from "./cards";
import { Pen } from "../pen/toon";
import { face as pface, Ex, C } from "../pip/kit";
import { T } from "../paint/kit";
export const INKC = "#2a1b30", TAU = Math.PI * 2;
const rad = Math.PI / 180;
export const rbox = (w: number, h: number, d: number, r: number, n = 6) => new RoundedBoxGeometry(w, h, d, n, Math.min(r, w / 2.02, h / 2.02, d / 2.02));
/** a rounded plate: w x h, thickness d, big corners r, soft edges b */
export const plate = (w: number, h: number, d: number, r: number, b = 0.02) => { const W = w / 2 - b, H = h / 2 - b, R = Math.max(0.001, r - b), s = new THREE.Shape(); s.moveTo(-W + R, -H); s.lineTo(W - R, -H); s.absarc(W - R, -H + R, R, -Math.PI / 2, 0, false); s.lineTo(W, H - R); s.absarc(W - R, H - R, R, 0, Math.PI / 2, false); s.lineTo(-W + R, H); s.absarc(-W + R, H - R, R, Math.PI / 2, Math.PI, false); s.lineTo(-W, -H + R); s.absarc(-W + R, -H + R, R, Math.PI, 1.5 * Math.PI, false); const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * b), bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 6, curveSegments: 24 }); g.translate(0, 0, -d / 2 + b); return g; };
/** context for the drawing tools of the 2D film */
export const ctx = (g: CanvasRenderingContext2D, k: number, t: number): C => ({ g, p: new Pen(g), t, k, img: {} }) as unknown as C;
const mesh = (p: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, ink = true) => { const e = new THREE.Mesh(g, m); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; if (!ink) e.layers.set(NOINK); p.add(e); return e; };

// ---------------- hands: four fingers and a thumb, fingers point to +y, the palm looks to +z ----------------
export type HandK = "open" | "fist" | "flat";
const handGeo = (k: HandK) => { const b = new RB(), m = std("#fff"), cap = (x0: number, y0: number, x1: number, y1: number, r: number, z = 0) => { const a = V(x0, y0, z), c = V(x1, y1, z), d = c.clone().sub(a), L = d.length(); b.add(new THREE.CapsuleGeometry(r, L, 8, 18), m, new THREE.Matrix4().compose(a.clone().add(c).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))); };
  b.add(new THREE.SphereGeometry(0.058, 28, 20), m, M4(0, 0.045, 0, 1, 1.05, 0.62)); b.add(new THREE.TorusGeometry(0.036, 0.016, 12, 28).rotateX(Math.PI / 2), m, M4(0, -0.012, 0));
  if (k === "fist") { for (let i = 0; i < 4; i++) cap(-0.042 + i * 0.028, 0.088, -0.042 + i * 0.028, 0.062, 0.0185, 0.022); cap(-0.058, 0.03, -0.018, 0.05, 0.018, 0.042); }
  else { const sp = k === "flat" ? 0.25 : 1; [[-0.042, -0.34, 0.052], [-0.015, -0.1, 0.066], [0.014, 0.12, 0.063], [0.041, 0.38, 0.046]].forEach(([x, a, l]) => cap(x, 0.082, x + Math.sin(a * sp) * l, 0.082 + Math.cos(a * sp) * l, 0.0165)); cap(-0.046, 0.034, -0.098, 0.066, 0.0185, 0.008); }
  const g = new THREE.Group(); b.build(g); return (g.children[0] as THREE.Mesh).geometry; };
const HG = new Map<HandK, THREE.BufferGeometry>(); const hg = (k: HandK) => { let g = HG.get(k); if (!g) { g = handGeo(k); HG.set(k, g); } return g; };

/** a bendy limb from a to b with an elbow; its geometry is made again for every pose */
class Limb { m: THREE.Mesh; key = ""; constructor(p: THREE.Object3D, mat: THREE.Material, public r: number) { this.m = mesh(p, new THREE.BufferGeometry(), mat); this.m.frustumCulled = false; }
  set(a: THREE.Vector3, e: THREE.Vector3, b: THREE.Vector3) { const k = [a, e, b].map((v) => v.toArray().map((n) => n.toFixed(3)).join()).join("|"); if (k === this.key) return; this.key = k; this.m.geometry.dispose(); this.m.geometry = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, e, b), 22, this.r, 14); } }
const UPY = V(0, 1, 0);
/** arms in degrees from hanging; fwd swings the hand to the front (radians) */
export type Pose3 = { ex?: Ex; look?: number; up?: number; talk?: number; arms?: [number, number]; fwd?: [number, number]; hands?: [HandK, HandK]; walk?: Walk; sq?: number; lean?: number; tilt?: number };

abstract class Hero {
  root = new THREE.Group(); body = new THREE.Group(); protected live!: Live; private key = ""; private arms: Limb[]; private legs: Limb[]; private hands: THREE.Mesh[]; private shoes: THREE.Group[]; hand: [THREE.Vector3, THREE.Vector3] = [V(0, 0, 0), V(0, 0, 0)];
  constructor(limb: THREE.Material, glove: THREE.Material, private o: { sh: [number, number, number]; len: number; r: number; hip: [number, number]; lr: number; hs: number; shoe: string; sole: string; foot: number }) {
    this.root.add(this.body); this.arms = [0, 1].map(() => new Limb(this.body, limb, o.r)); this.legs = [0, 1].map(() => new Limb(this.root, limb, o.lr)); this.hands = [0, 1].map(() => mesh(this.body, hg("open"), glove));
    this.shoes = [0, 1].map(() => { const g = new THREE.Group(), b = new RB(), c = std(o.shoe, 0.45), s = std(o.sole, 0.5); b.add(new THREE.SphereGeometry(1, 32, 20, 0, TAU, 0, Math.PI / 2), c, M4(0, 0.03, 0.035, 0.07, 0.075, 0.11)); b.add(new THREE.CapsuleGeometry(0.066, 0.07, 8, 24).rotateX(Math.PI / 2), s, M4(0, 0.02, 0.035, 1.12, 0.34, 1.06)); b.add(new THREE.CylinderGeometry(0.044, 0.056, 0.06, 24), c, M4(0, 0.095, -0.015)); b.build(g); g.scale.setScalar(o.foot); this.root.add(g); return g; });
  }
  protected abstract drawFace(c: C, q: Pose3): void;
  pose(q: Pose3, t: number) { const W = q.walk, sc = this.root.scale.x, yaw = this.root.rotation.y, go = W ? going(W) : 0, up = W ? (W.run ? 0.045 : 0.028) * (bob(W) - 1) * go : 0; this.body.position.y = up; const { sh, len, hip, hs } = this.o, sq = q.sq ?? 0; this.body.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5); this.body.rotation.set(q.lean ?? 0, 0, q.tilt ?? 0);
    [0, 1].forEach((i) => { const e = i ? 1 : -1, a = (q.arms?.[i] ?? 18) * rad, f = (q.fwd?.[i] ?? 0.12) + (W ? 3.2 * go * (step(W, 1 - i).e / W.L) : 0), d = V(e * Math.sin(a), -Math.cos(a), 0), S = V(e * sh[0], sh[1], sh[2]); d.applyAxisAngle(V(1, 0, 0), -f * (Math.cos(a) > 0 ? 1 : -1)); const H = S.clone().addScaledVector(d, len), E = S.clone().addScaledVector(d, len * 0.5).add(V(e * 0.05 * Math.abs(Math.cos(a)), -0.05 * Math.abs(Math.sin(a)), 0.02)); this.arms[i].set(S, E, H); this.hand[i].copy(H);
      const h = this.hands[i], dir = H.clone().sub(E).normalize(), up = d.y > -0.2; h.geometry = hg(q.hands?.[i] ?? "open"); h.position.copy(H); h.quaternion.setFromUnitVectors(UPY, dir); const mir = (up ? -e : e) * hs; h.scale.set(-mir * (up ? 1 : 1), hs, hs); if (!up) h.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(UPY, e * 0.9)); });
    [0, 1].forEach((i) => { const e = i ? 1 : -1, S = W ? step(W, i) : null, D = S && W ? W.to(S.e) : [0, 0], T = W ? W.to(0.01) : [0, 0.01], turn = (a: number[]) => [(a[0] * Math.cos(yaw) - a[1] * Math.sin(yaw)) / sc, (a[0] * Math.sin(yaw) + a[1] * Math.cos(yaw)) / sc], [lx, z] = turn(D), [hx, hz] = turn(T), y = S ? (W!.run ? 0.15 : 0.1) * S.lift : 0, fx = e * (hip[0] + 0.015) + lx, F = V(fx, 0.09 + y, z), H = V(e * hip[0], hip[1] + up, 0), kn = 0.03 + (S ? 0.09 * S.lift : 0); this.legs[i].set(H, V((H.x + fx) / 2 + e * 0.012 + kn * go * Math.sin(Math.atan2(hx, hz)), (hip[1] + 0.09 + y) / 2 + (S ? 0.03 * S.lift : 0), z * 0.5 + kn), F); this.shoes[i].position.set(fx, y, z); this.shoes[i].rotation.set(S ? 0.45 * S.roll * go : 0, e * 0.25 * (1 - 0.7 * go) + go * 0.8 * Math.atan2(hx, hz), 0, "YXZ"); });
    const bl = Math.floor(t * 30) % 88 < 4, k = JSON.stringify([q.ex, Math.round((q.look ?? 0) * 20), Math.round((q.up ?? 0) * 20), Math.round((q.talk ?? 0) * 8), bl, q.ex === "sleep" ? Math.round(t * 30) : 0]); if (k !== this.key) { this.key = k; this.live.draw((g) => this.drawFace(ctx(g, this.live.k, bl ? BLINK : 0.7), q)); } }
}
/** a time at which the 2D face blinks / does not blink */
const BLINK = -1;
/** the 2D face adds its own x to the blink phase: give it the time at which its eyes are surely open (or shut) */
const faceT = (x: number, shut: boolean) => { for (let i = 0; i < 400; i++) { const t = (2 * Math.PI * (i + 60) + (shut ? Math.PI / 2 : 0) - x) / 1.9; if (Math.sin(t * 0.83 + 2) < 0.9) return t; } return 1; };
const glass = (l: Live) => new THREE.MeshStandardMaterial({ map: l.tex, emissive: "#ffffff", emissiveMap: l.tex, emissiveIntensity: 0.38, roughness: 0.85, envMapIntensity: 0.08 });

/** Pip: 1.32 m high at scale 1 */
export class Pip3 extends Hero {
  constructor(k = 2) { super(std(INKC, 0.5), std("#ffffff", 0.55), { sh: [0.3, 0.8, 0], len: 0.34, r: 0.027, hip: [0.125, 0.34], lr: 0.03, hs: 1.12, shoe: "#ffffff", sole: "#ff6b57", foot: 1.12 });
    const B = this.body, red = std("#f8604c", 0.32), dk = std(INKC, 0.4), y = 0.81; mesh(B, plate(0.63, 1.04, 0.17, 0.115, 0.035), red, 0, y, 0); mesh(B, plate(0.535, 0.79, 0.02, 0.075, 0.006), dk, 0, y + 0.05, 0.082, false);
    this.live = new Live(490, 745, k); const m = mesh(B, new THREE.PlaneGeometry(0.49, 0.745), glass(this.live), 0, y + 0.05, 0.0935, false); (m.material as THREE.MeshStandardMaterial).transparent = true; (m.material as THREE.MeshStandardMaterial).alphaTest = 0.5; m.castShadow = false;
    mesh(B, plate(0.13, 0.022, 0.01, 0.011, 0.003), std("#8e2f26", 0.5), 0, y + 0.483, 0.085, false); mesh(B, new THREE.CylinderGeometry(0.05, 0.05, 0.018, 48).rotateX(Math.PI / 2), dk, 0, y - 0.428, 0.085, false); mesh(B, new THREE.CylinderGeometry(0.041, 0.041, 0.026, 48).rotateX(Math.PI / 2), std("#ffffff", 0.4), 0, y - 0.428, 0.085, false);
    const s = new THREE.Shape(); s.moveTo(-0.014, -0.022); s.lineTo(0.025, 0); s.lineTo(-0.014, 0.022); s.closePath(); mesh(B, new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: false }), std("#f8604c", 0.5), 0, y - 0.428, 0.0985, false);
    mesh(B, plate(0.018, 0.13, 0.05, 0.008, 0.004), std("#c94a3a", 0.4), 0.316, y + 0.25, 0); mesh(B, plate(0.018, 0.08, 0.05, 0.008, 0.004), std("#c94a3a", 0.4), -0.316, y + 0.28, 0); }
  protected drawFace(c: C, q: Pose3) { const g = c.g; g.fillStyle = "#fff3dc"; g.beginPath(); g.roundRect(0, 0, 490, 745, 58); g.fill(); const h = g.createLinearGradient(0, 0, 0, 745); h.addColorStop(0, "rgba(255,255,255,.5)"); h.addColorStop(0.5, "rgba(255,255,255,0)"); h.addColorStop(1, "rgba(255,190,140,.35)"); g.fillStyle = h; g.fill(); const Y = 380 - 70 * (q.up ?? 0), X = 245 + 16 * (q.look ?? 0); for (const e of [-1, 1]) { g.fillStyle = "rgba(255,110,110,.42)"; g.beginPath(); g.ellipse(X + e * 176, Y + 58, 42, 27, 0, 0, TAU); g.fill(); } pface({ ...c, t: faceT(X, c.t === BLINK) } as C, X, Y, 2.12, q.ex ?? "happy", q.look ?? 0, q.talk ?? 0, "#fff3dc"); }
}
/** the robot chef: 1.42 m, 1.9 m with the hat */
export class Chef3 extends Hero {
  constructor(k = 2) { super(std("#aeb8da", 0.35, 0.35), std("#ffe9dc", 0.5), { sh: [0.33, 0.66, 0.02], len: 0.4, r: 0.036, hip: [0.15, 0.2], lr: 0.05, hs: 1.3, shoe: "#5b6590", sole: "#3e4670", foot: 1.35 });
    const B = this.body, O = std("#d97757", 0.38), dk = std(INKC, 0.4), W = std("#fffaf4", 0.7), S = std("#aeb8da", 0.35, 0.35); mesh(B, rbox(0.66, 0.6, 0.44, 0.12), O, 0, 0.46, 0); mesh(B, rbox(0.86, 0.64, 0.5, 0.17, 8), O, 0, 1.09, 0); mesh(B, new THREE.CylinderGeometry(0.13, 0.15, 0.1, 40), S, 0, 0.77, 0); for (const e of [-1, 1]) { mesh(B, new THREE.SphereGeometry(0.062, 28, 18), S, e * 0.335, 0.66, 0.02); mesh(B, new THREE.CylinderGeometry(0.085, 0.085, 0.05, 36).rotateZ(Math.PI / 2), S, e * 0.445, 1.08, 0); }
    mesh(B, plate(0.7, 0.51, 0.02, 0.125, 0.006), dk, 0, 1.085, 0.247, false); this.live = new Live(660, 470, k); const m = mesh(B, new THREE.PlaneGeometry(0.66, 0.47), glass(this.live), 0, 1.085, 0.2585, false); (m.material as THREE.MeshStandardMaterial).transparent = true; (m.material as THREE.MeshStandardMaterial).alphaTest = 0.5; m.castShadow = false;
    // apron with its name and a pocket
    mesh(B, plate(0.5, 0.53, 0.03, 0.07, 0.012), W, 0, 0.44, 0.225); const ap = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.49), new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.8, map: ctex(920, 980, (g) => { const c = ctx(g, 1, 1); g.save(); g.translate(460, 490); T(c, "CHEF", 0, -180, 215, "#d97757", { ol: 0 }); g.fillStyle = "#f1e4d6"; g.strokeStyle = INKC; g.lineWidth = 16; g.lineJoin = "round"; g.beginPath(); g.roundRect(-190, 40, 380, 270, 46); g.fill(); g.stroke(); g.setLineDash([26, 18]); g.lineWidth = 8; g.strokeStyle = "#cdb79f"; g.beginPath(); g.moveTo(-160, 82); g.lineTo(160, 82); g.stroke(); g.restore(); }) })); ap.position.set(0, 0.44, 0.2415); ap.receiveShadow = true; ap.layers.set(NOINK); B.add(ap);
    // chef hat: band and soft folds
    mesh(B, new THREE.CylinderGeometry(0.2, 0.185, 0.17, 56), W, 0, 1.485, 0); const b = new RB(); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + 0.22; b.add(new THREE.SphereGeometry(0.125, 32, 22), W, M4(0.15 * Math.sin(a), 1.655, 0.15 * Math.cos(a), 1, 1.08, 1)); } b.add(new THREE.SphereGeometry(0.2, 36, 24), W, M4(0, 1.72, 0, 1, 0.75, 1)); b.build(B); }
  protected drawFace(c: C, q: Pose3) { const g = c.g; g.fillStyle = "#fff6ec"; g.beginPath(); g.roundRect(0, 0, 660, 470, 108); g.fill(); const X = 330 + 16 * (q.look ?? 0), Y = 238 - 40 * (q.up ?? 0); for (const e of [-1, 1]) { g.fillStyle = "rgba(255,130,110,.34)"; g.beginPath(); g.ellipse(X + e * 214, Y + 52, 42, 27, 0, 0, TAU); g.fill(); } pface({ ...c, t: faceT(X, c.t === BLINK) } as C, X, Y, 2.15, q.ex ?? "happy", q.look ?? 0, q.talk ?? 0, "#fff6ec"); }
}
