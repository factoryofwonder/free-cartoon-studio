// The 3D world: light, lens and the stage; every scene tells the stage what stands where.
import * as THREE from "three";
import { Kit, loadAll, makeEnv, V } from "./real";
import { CHAR, untone } from "./shade";
import { NOINK } from "./ink";
import { Person, Live } from "./cards";
import { PEN } from "../../characters/draw";
import { overlay, OV, LookL } from "./stage";
import { S4 } from "./px3";
import { VIEW } from "./view";
import { FPS, sceneAt, io, V3 } from "./story";
let kitP: Promise<Kit> | null = null;
export const loadKit = () => (kitP ??= loadAll());
/** cards = detail of the drawings (0.5 in the small preview) */
export const Q = { cards: 1, text: true };
export class World {
  root = new THREE.Group(); private hemi = new THREE.HemisphereLight(); private sun = new THREE.DirectionalLight(); private lamps = [0, 1, 2].map(() => new THREE.PointLight("#fff", 0, 30, 1.6)); private fog = new THREE.Fog("#fff", 1, 2); k: S4;
  constructor(kit: Kit, gl: THREE.WebGLRenderer) { this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096); this.root.add(this.hemi, this.sun, this.sun.target, ...this.lamps); this.k = new S4(this, kit, makeEnv(gl)); this.root.add(this.k.root); }
  newLive(w: number, h: number, k: number) { return new Live(w, h, k); }
  newPerson(p: THREE.Object3D, k = 0.95) { return new Person(p, k * (k > 0.9 ? Q.cards : Math.sqrt(Q.cards))); }
  get small() { return Q.cards < 1; }
  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const s = sceneAt(f), t = f / FPS, k = this.k, g = overlay().getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, VIEW.w * OV.k, VIEW.h * OV.k); g.setTransform(OV.k, 0, 0, OV.k, 0, 0); g.globalAlpha = 1; PEN.fat = 1; PEN.unit = 0; k.g = g as never;
    k.start("s" + s.i, s.a, f, (f - s.a) / Math.max(1, s.b - s.a), t); s.draw(k, (key) => t - s.from(key), (f - s.a) / FPS, (s.b - s.a) / FPS); k.finish(); PEN.unit = 0;
    const hit = 1 + 0.03 * (1 - io((f - s.a) / 8)) * (s.i ? 1 : 0); cam.position.copy(k.eye); cam.up.set(0, 1, 0); cam.lookAt(k.tgt); cam.rotateZ(k.roll); cam.fov = k.fov / hit; cam.near = 0.15; cam.far = 1600; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK); this.applyLook(k.look, scene); this.lamps.forEach((l, i) => { const q = k.lamps3[i]; l.intensity = q ? q.k : 0; if (q) { l.position.set(...q.p); l.color.set(q.c); l.distance = q.d; } });
    return { blur: k.blur, band: k.band, focus: k.focus, look: k.tgt.toArray() as V3 };
  }
  private applyLook(L: LookL, scene: THREE.Scene) { const aim = V(...L.aim); this.hemi.color.set(L.sky); this.hemi.groundColor.set(L.ground); this.hemi.intensity = L.hemi; this.sun.color.set(L.sun); this.sun.intensity = L.sunI; this.sun.target.position.copy(aim); this.sun.position.copy(aim).addScaledVector(V(...L.dir).normalize(), 40); const c = this.sun.shadow.camera; c.left = c.bottom = -L.R; c.right = c.top = L.R; c.near = 5; c.far = 90; c.updateProjectionMatrix(); this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = L.nb ?? 0.025; CHAR.uCharTint.value.set(...L.tint); CHAR.uCharShade.value = L.shade; CHAR.uGrad.value = 0.06; CHAR.uBodyGrad.value = 0.2; CHAR.uSideTint.value.set(...L.side); if (L.fog) { untone(L.fog[0], this.fog.color); this.fog.near = L.fog[1]; this.fog.far = L.fog[2]; } scene.fog = L.fog ? this.fog : null; scene.background = new THREE.Color("#8fd0fa"); }
}
