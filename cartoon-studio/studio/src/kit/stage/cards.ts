// Cards of the 3D film: a picture that is drawn again (Live) and a drawn library person that stands in the world (Person).
import * as THREE from "three";
import { NOINK } from "./ink";
import { cardShade, blobMaterial, CARD_K } from "./cardshade";
import { Pen, fxContact } from "../pen/toon";
import { GEO, ZONE, BOX, drawPerson, Pose } from "./folk";
import { PEN } from "../../characters/draw";
import { ctex } from "./models";
import { VIEW } from "./view";
type C2 = CanvasRenderingContext2D;
/** a picture that is drawn again for every frame */
export class Live { cv = document.createElement("canvas"); tex: THREE.CanvasTexture; mat: THREE.MeshBasicMaterial; constructor(public w: number, public h: number, public k = 1, gain = 1) { this.cv.width = w * k; this.cv.height = h * k; this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; this.mat = new THREE.MeshBasicMaterial({ map: this.tex, color: new THREE.Color(gain, gain, gain), fog: false }); }
  draw(fn: (g: C2) => void) { const g = this.cv.getContext("2d")!; g.setTransform(this.k, 0, 0, this.k, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, this.w, this.h); PEN.unit = this.k; fn(g); PEN.unit = 0; this.tex.needsUpdate = true; } }
/** one person on a lit card */
const UNSEEN = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
export class Person { cv = document.createElement("canvas"); tex: THREE.CanvasTexture; mesh: THREE.Mesh; blob: THREE.Mesh; cast: THREE.Mesh; key = "";
  constructor(parent: THREE.Object3D, public k: number) { this.cv.width = Math.round(BOX[0] * k); this.cv.height = Math.round(BOX[1] * k); this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    const m = cardShade(new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide }), { value: ZONE.clone() }); this.mesh = new THREE.Mesh(GEO, m); this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide }); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.renderOrder = 1; this.mesh.layers.set(NOINK);
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / VIEW.h; };
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5).rotateX(-Math.PI / 2), blobMaterial(contact())); this.blob.renderOrder = 0.5; this.blob.layers.set(NOINK); parent.add(this.mesh, this.blob);
    // a jump: the person goes up, the shadows stay on the floor; this unseen copy of the card throws the sun shadow from the floor
    this.cast = new THREE.Mesh(GEO, UNSEEN); this.cast.customDepthMaterial = this.mesh.customDepthMaterial; this.cast.castShadow = true; this.cast.visible = false; this.cast.layers.set(NOINK); this.blob.add(this.cast); }
  set(id: string, x: number, y: number, z: number, s: number, o: Pose, cam: THREE.Vector3, ox: number, floor = 0) { const q = JSON.stringify([id, o], (_k, v) => (typeof v === "number" ? Math.round(v * 60) / 60 : v)); if (q !== this.key) { this.key = q; const g = this.cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); drawPerson(g, this.k, id, JSON.parse(q)[1]); this.tex.needsUpdate = true; } this.mesh.position.set(x, y, z); this.mesh.scale.setScalar(s); this.mesh.rotation.y = Math.atan2(cam.x - ox - x, cam.z - z); this.blob.position.set(x, floor + 0.015, z); this.blob.scale.setScalar(s); const up = y - floor > 1e-4 && this.blob.userData.on !== false; this.mesh.castShadow = !up; this.cast.visible = up; this.cast.position.y = -0.015 / Math.max(s, 1e-3); this.cast.rotation.y = this.mesh.rotation.y; } }
let blobT: THREE.CanvasTexture | null = null;
export const contact = () => { if (!blobT) { blobT = ctex(128, 128, (g) => fxContact(new Pen(g), "#5a5a78")); blobT.generateMipmaps = false; blobT.minFilter = THREE.LinearFilter; } return blobT; };
export { cardShade };
