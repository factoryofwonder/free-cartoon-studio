// Real-look kit ("v2" worlds, real materials): painted PBR surfaces built from CC0 trim sheets
// (public/real), rounded timbers with grain along their length, twisted hemp rope, a steel leaf spring that
// really bends, saw-tooth rails, brass, and a small warm room that metals reflect. Characters stay flat cards with ink.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { staticFile } from "remotion";
import { untone } from "./shade";

export type Kit = Record<string, THREE.Object3D>;
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

// ---------------- textures ----------------
const T: Record<string, THREE.Texture> = {};
const COL = ["floor", "deck", "wall", "beam", "beam2", "dark", "brick", "brickd", "plaster", "metal", "hemp"];
const loadTextures = async () => {
  const L = new THREE.TextureLoader();
  await Promise.all(COL.flatMap((n) => (n === "metal" ? [`${n}_c`] : [`${n}_c`, `${n}_n`])).map(async (k) => {
    const t = await L.loadAsync(staticFile(`real/${k}.jpg`));
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = k.endsWith("_c") ? THREE.SRGBColorSpace : THREE.NoColorSpace; T[k] = t;
  }));
};

// ---------------- materials (cached) ----------------
const mats = new Map<string, THREE.Material>();
const mk = <M extends THREE.Material>(k: string, f: () => M): M => { let m = mats.get(k); if (!m) { m = f(); mats.set(k, m); } return m as M; };
type Std = THREE.MeshStandardMaterial;
export const wood = (n = "beam", tint = "#ffffff", rough = 0.72, ns = 0.9): Std => mk(`w|${n}|${tint}|${rough}|${ns}`, () => new THREE.MeshStandardMaterial({ map: T[n + "_c"], normalMap: T[n + "_n"], normalScale: new THREE.Vector2(ns, ns), color: tint, roughness: rough, metalness: 0, envMapIntensity: 0.55 }));
export const wall = (n: string, tint = "#ffffff", ns = 1): Std => mk(`wl|${n}|${tint}`, () => new THREE.MeshStandardMaterial({ map: T[n + "_c"], normalMap: T[n + "_n"], normalScale: new THREE.Vector2(ns, ns), color: tint, roughness: 0.92, metalness: 0, envMapIntensity: 0.4 }));
export const iron = (tint = "#59626d", rough = 0.46, metal = 0.72): Std => mk(`i|${tint}|${rough}|${metal}`, () => new THREE.MeshStandardMaterial({ map: T.metal_c, color: tint, roughness: rough, metalness: metal }));
export const paint = (hex: string, rough = 0.6, metal = 0): Std => mk(`p|${hex}|${rough}|${metal}`, () => new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal, side: THREE.DoubleSide, envMapIntensity: 0.6 }));
export const brass = (hex = "#e0ab4c"): Std => mk(`b|${hex}`, () => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.27, metalness: 1 }));
export const hemp = (): Std => mk("hemp", () => new THREE.MeshStandardMaterial({ map: T.hemp_c, normalMap: T.hemp_n, normalScale: new THREE.Vector2(1.1, 1.1), color: "#fff0d6", roughness: 0.95, metalness: 0, envMapIntensity: 0.5 }));
/** self-lit surface (lamp glass, window panes): the colour is the on-screen target, k > 1 blooms */
export const lit = (hex: string, k = 1, map?: THREE.Texture): THREE.MeshBasicMaterial => mk(`g|${hex}|${k}|${map?.uuid ?? ""}`, () => new THREE.MeshBasicMaterial({ color: untone(hex).multiplyScalar(k), map: map ?? null, side: THREE.DoubleSide }));

// ---------------- batch: merge by material ----------------
type G = THREE.BufferGeometry;
const f32 = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, size: number) => { const o = new Float32Array(a.count * size); for (let i = 0; i < a.count; i++) for (let k = 0; k < size; k++) o[i * size + k] = k < a.itemSize ? a.getComponent(i, k) : 1; return new THREE.Float32BufferAttribute(o, size); };
export class RB {
  private g = new Map<THREE.Material, G[]>();
  add(geo: G, mat: THREE.Material, m?: THREE.Matrix4) {
    const s = geo.index ? geo.toNonIndexed() : geo, x = new THREE.BufferGeometry();
    x.setAttribute("position", f32(s.attributes.position, 3)); if (s.attributes.normal) x.setAttribute("normal", f32(s.attributes.normal, 3)); else x.computeVertexNormals();
    x.setAttribute("uv", s.attributes.uv ? f32(s.attributes.uv, 2) : new THREE.Float32BufferAttribute(new Float32Array(s.attributes.position.count * 2), 2));
    if ((mat as Std).vertexColors) x.setAttribute("color", s.attributes.color ? f32(s.attributes.color, 3) : new THREE.Float32BufferAttribute(new Float32Array(s.attributes.position.count * 3).fill(1), 3));
    if (m) { x.applyMatrix4(m); if (m.determinant() < 0) { const n = x.attributes.position.count; for (const k of Object.keys(x.attributes)) { const a = x.attributes[k] as THREE.BufferAttribute, z = a.itemSize; for (let i = 0; i < n; i += 3) for (let c = 0; c < z; c++) { const q = a.array[(i + 1) * z + c]; a.array[(i + 1) * z + c] = a.array[(i + 2) * z + c]; a.array[(i + 2) * z + c] = q; } } } }
    const l = this.g.get(mat); if (l) l.push(x); else this.g.set(mat, [x]);
  }
  obj(o: THREE.Object3D, m: THREE.Matrix4) { o.updateMatrixWorld(true); o.traverse((c) => { const e = c as THREE.Mesh; if (e.isMesh) this.add(e.geometry, Array.isArray(e.material) ? e.material[0] : e.material, new THREE.Matrix4().multiplyMatrices(m, e.matrixWorld)); }); }
  build(parent: THREE.Object3D, cast = true, receive = true) { for (const [mat, l] of this.g) { const e = new THREE.Mesh(mergeGeometries(l, false), mat); e.castShadow = cast; e.receiveShadow = receive; e.matrixAutoUpdate = false; parent.add(e); } this.g.clear(); return parent; }
}
export const M4 = (x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(sx, sy, sz));

// ---------------- kit models ----------------
const Qp = "assets/quaternius/fantasy-props-megakit/Exports/glTF/", Kn = "assets/kenney/";
const QN: string[] = ["Book_Stack_1", "Book_Stack_2", "BookGroup_Medium_1", "BookGroup_Medium_2", "BookGroup_Medium_3", "BookGroup_Small_1", "BookGroup_Small_2", "Mug", "Table_Large", "Pot_1", "Pot_1_Lid", "Bottle_1", "SmallBottles_1", "Barrel_Apples", "Crate_Wooden", "FarmCrate_Carrot", "Bucket_Metal", "Lantern_Wall", "Vase_2", "Vase_4", "Shelf_Simple", "Stool", "Table_Plate", "Carrot"];
const Np = "assets/quaternius/stylized-nature-megakit/glTF/";
const NN: string[] = ["Grass_Wispy_Tall", "Grass_Common_Tall", "Grass_Common_Short", "CommonTree_1", "CommonTree_3", "CommonTree_5", "Bush_Common", "Bush_Common_Flowers", "Flower_3_Group", "Flower_4_Group", "Plant_7"];
const FK = "furniture-kit/Models/GLTF format/", NK = "nature-kit/Models/GLTF format/", CK = "city-kit-suburban/Models/GLB format/", TK = "fantasy-town-kit/Models/GLB format/";
const KN: Record<string, string> = { chair: FK + "chairDesk", mon: FK + "computerScreen", keyb: FK + "computerKeyboard", mouse: FK + "computerMouse", plant: FK + "pottedPlant", books: FK + "books", lamp: FK + "lampRoundTable", shelf: FK + "bookcaseOpen", rockA: NK + "rock_largeA", rockC: NK + "rock_largeC", rockE: NK + "rock_largeE", rockS: NK + "rock_smallB", rockT: NK + "rock_smallG", box: FK + "cardboardBoxClosed", boxo: FK + "cardboardBoxOpen", tv: FK + "televisionVintage", desk: FK + "desk", lampF: FK + "lampRoundFloor", speaker: FK + "speaker", laptop: FK + "laptop", trash: FK + "trashcan", shelfW: FK + "bookcaseClosedWide", palm: NK + "tree_palm", palmB: NK + "tree_palmBend", palmT: NK + "tree_palmTall", bush: NK + "plant_bushLarge", hA: CK + "building-type-a", hB: CK + "building-type-c", hC: CK + "building-type-f", hD: CK + "building-type-k", hE: CK + "building-type-n", hF: CK + "building-type-s", fountain: TK + "fountain-round-detail", lantern: TK + "lantern", stall: TK + "stall-red", stallG: TK + "stall-green", cart: TK + "cart", hedge: TK + "hedge", bench: FK + "bench", stove: FK + "kitchenStove", cab: FK + "kitchenCabinet", cabD: FK + "kitchenCabinetDrawer", cabU: FK + "kitchenCabinetUpperDouble", sink: FK + "kitchenSink", fridge: FK + "kitchenFridgeLarge", hood: FK + "hoodLarge", toaster: FK + "toaster", coffee: FK + "kitchenCoffeeMachine" };
/** every file of a kit that this film loads */
export const FILES = [...QN.map((n) => `${Qp}${n}.gltf`), ...NN.map((n) => `${Np}${n}.gltf`), ...Object.values(KN).map((p) => `${Kn}${p}.glb`)];
export const loadAll = async (): Promise<Kit> => {
  const L = new GLTFLoader(), shT = new Map<string, THREE.Texture>(), shM = kitMats;
  // the pack belongs to the key: every Kenney pack calls its colour picture "colormap", and the one that arrived first used to win (another colour in every render part)
  const share = (t: THREE.Texture | null, pack: string) => { if (!t) return t; const k = pack + "|" + (t.name || t.uuid) + t.colorSpace, h = shT.get(k); if (h) return h; t.anisotropy = 4; shT.set(k, t); return t; };
  const one = async (n: string, url: string, q: boolean) => {
    const g = await L.loadAsync(staticFile(url)), pack = url.split(/\/(?:Models|Exports|glTF)\//)[0];
    g.scene.traverse((o) => { const e = o as THREE.Mesh; if (!e.isMesh) return; const mix = url.startsWith(Qp); if (mix && !e.geometry.attributes.color) e.geometry.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(e.geometry.attributes.position.count * 3).fill(1), 3)); const m = (Array.isArray(e.material) ? e.material[0] : e.material) as Std, key = q ? pack + "|" + m.name : `K|${n}|${m.name}|${m.color?.getHexString()}`;
      let s = shM.get(key) as Std | undefined;
      if (!s) { s = m.clone() as Std; s.name = m.name; s.map = share(m.map, pack); s.normalMap = share(m.normalMap, pack); s.roughnessMap = share(m.roughnessMap, pack); s.metalnessMap = share(m.metalnessMap, pack); s.aoMap = null; if (mix) s.vertexColors = true; if (s.normalMap) s.normalScale.set(Math.abs(m.normalScale.x), -Math.abs(m.normalScale.y)); if (NEW[`${n}|${m.name}`] ?? NEW[m.name]) s.color.set(NEW[`${n}|${m.name}`] ?? NEW[m.name]); s.envMapIntensity = 0.7; if (!q) { s.metalness = 0; s.roughness = 0.8; } shM.set(key, s); }
      e.material = s; });
    return [n, g.scene] as const;
  };
  const list = await Promise.all([loadTextures().then(() => null), ...QN.map((n) => one(n, `${Qp}${n}.gltf`, true).catch(() => { console.warn("kit model missing: " + n); return null; })), ...NN.map((n) => one(n, `${Np}${n}.gltf`, true).catch(() => { console.warn("kit model missing: " + n); return null; })), ...Object.entries(KN).map(([n, p]) => one(n, `${Kn}${p}.glb`, false).catch(() => { console.warn("kit model missing: " + n); return null; }))]);
  return Object.fromEntries(list.filter((e): e is readonly [string, THREE.Group] => !!e).map(([n, s]) => [n, s]));
};
/** new colours for kit materials: the desert rocks have no grass on top, plants are leaf green */
const NEW: Record<string, string> = { grass: "#e3b890", dirt: "#c08a6a", plant: "#4fa860", metal: "#d5d2ec", leafsGreen: "#4fae5a", "bush|grass": "#58ac58" };
const kitMats = new Map<string, THREE.Material>();
/** give every surface the room to reflect (one GL context: call once per World) */
export const applyEnv = (env: THREE.Texture, extra: THREE.Material[] = []) => { for (const m of [...mats.values(), ...kitMats.values(), ...extra]) if ((m as Std).isMeshStandardMaterial) { (m as Std).envMap = env; m.needsUpdate = true; } };
const kbox = new Map<string, THREE.Box3>();
/** kit model centred on (x, z), base at y, height h, yaw */
export const put = (b: RB, kit: Kit, n: string, x: number, y: number, z: number, h: number, yaw = 0, rx = 0, rz = 0) => {
  const o = kit[n]; if (!o) { console.warn("kit model missing: " + n); return; } let bb = kbox.get(n); if (!bb) { o.updateMatrixWorld(true); bb = new THREE.Box3().setFromObject(o); kbox.set(n, bb); }
  const s = h / Math.max(0.01, bb.max.y - bb.min.y), c = bb.getCenter(V(0, 0, 0)); b.obj(o, M4(x, y, z, 1, 1, 1, rx, yaw, rz).multiply(M4(-c.x * s, -bb.min.y * s, -c.z * s, s, s, s)));
};

// ---------------- geometry ----------------
/** rounded timber / plate; u runs along the grain (metres / L), v across the face, so painted worn edges land on real edges */
export const timber = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o: { r?: number; axis?: 0 | 1 | 2; L?: number; tile?: number } = {}): G => {
  const d = [x1 - x0, y1 - y0, z1 - z0], ax = o.axis ?? (d[0] >= d[1] && d[0] >= d[2] ? 0 : d[1] >= d[2] ? 1 : 2), r = Math.min(o.r ?? 0.013, ...d.map((k) => k / 2.02)), L = o.L ?? 1.6;
  const s = new RoundedBoxGeometry(d[0], d[1], d[2], 2, r), g = s.index ? s.toNonIndexed() : s, p = g.attributes.position, uv = new Float32Array(p.count * 2), a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0), off = hash(x0 * 3.1 + y0 * 7.7 + z0 * 5.3 + d[ax]);
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); const n = b.clone().sub(a).cross(c.clone().sub(a)), an = [Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)], f = an[0] >= an[1] && an[0] >= an[2] ? 0 : an[1] >= an[2] ? 1 : 2, oth = [0, 1, 2].filter((k) => k !== f), ua = oth.includes(ax) ? ax : oth[0], va = oth.find((k) => k !== ua)!;
    [a, b, c].forEach((q, k) => { uv[(i + k) * 2] = q.getComponent(ua) / L + off + f * 0.31; uv[(i + k) * 2 + 1] = o.tile ? q.getComponent(va) / o.tile + off : q.getComponent(va) / d[va] + 0.5; });
  }
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
};
/** flat quad a,b,c,d (counter-clockwise from its front) with uv in tiles */
export const quad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, u = 1, v = 1): G => { const g = new THREE.BufferGeometry(), n = b.clone().sub(a).cross(d.clone().sub(a)).normalize(); g.setAttribute("position", new THREE.Float32BufferAttribute([a, b, c, a, c, d].flatMap((q) => [q.x, q.y, q.z]), 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(Array.from({ length: 6 }, () => [n.x, n.y, n.z]).flat(), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, u, 0, u, v, 0, 0, u, v, 0, v], 2)); return g; };
/** dome-headed bolt on a washer, axis along +z (or +y with up) */
export const bolt = (b: RB, m: THREE.Material, x: number, y: number, z: number, r = 0.022, up = false) => { const q = M4(x, y, z, 1, 1, 1, up ? -Math.PI / 2 : 0); b.add(new THREE.CylinderGeometry(r * 1.45, r * 1.5, r * 0.45, 24).rotateX(Math.PI / 2), m, q); b.add(new THREE.SphereGeometry(r, 20, 10, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, 0.72), m, q.clone().multiply(M4(0, 0, r * 0.2))); };

/** three-strand laid rope from (0,0,0) up along +y; R0 = strand offset, r1 = strand radius */
export const ropeGeo = (len: number, R0 = 0.0205, r1 = 0.0252, pitch = 0.19, per = 14): G => {
  const n = Math.ceil((len / pitch) * per), m = 9, out: G[] = [];
  for (let k = 0; k < 3; k++) {
    const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = [];
    for (let i = 0; i <= n; i++) {
      const y = (i / n) * len, th = (y / pitch) * TAU + (k * TAU) / 3, c = V(R0 * Math.cos(th), y, R0 * Math.sin(th)), t = V(-R0 * Math.sin(th) * (TAU / pitch), 1, R0 * Math.cos(th) * (TAU / pitch)).normalize(), e = V(Math.cos(th), 0, Math.sin(th)), f = t.clone().cross(e).normalize();
      for (let j = 0; j <= m; j++) { const a = (j / m) * TAU, q = e.clone().multiplyScalar(Math.cos(a)).addScaledVector(f, Math.sin(a)); P.push(c.x + q.x * r1, c.y + q.y * r1, c.z + q.z * r1); N.push(q.x, q.y, q.z); U.push((j / m) * 0.62, y / 0.21); if (i < n && j < m) { const o = i * (m + 1) + j; I.push(o, o + 1, o + m + 1, o + 1, o + m + 2, o + m + 1); } }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); out.push(g);
  }
  return mergeGeometries(out, false);
};
/** the eye at the end of a hoist rope (hangs in the x-y plane) and the iron link that goes THROUGH it and stands in the clamp below; both as centre lines */
export const EYE_R = 0.03, LINK_R = 0.0135, EYE_YB = 0.143;
export const eyeLine = () => new THREE.CatmullRomCurve3([[-0.017, 0.312], [-0.03, 0.272], [-0.056, 0.222], [-0.051, 0.166], [0, EYE_YB], [0.051, 0.166], [0.056, 0.222], [0.03, 0.272], [0.017, 0.312]].map(([x, y]) => V(x, y, 0)), false, "centripetal");
export const linkLine = (yaw = 1.2, h = 0.054) => { const top = EYE_YB + EYE_R + LINK_R + 0.002, yc = top - h, P: THREE.Vector3[] = [], at = (u: number, y: number) => P.push(V(u * Math.cos(yaw), y, u * Math.sin(yaw))); at(-h, 0.07); at(-h, (0.07 + yc) / 2); for (let i = 0; i <= 12; i++) { const a = Math.PI - (i / 12) * Math.PI; at(h * Math.cos(a), yc + h * Math.sin(a)); } at(h, (0.07 + yc) / 2); at(h, 0.07); return new THREE.CatmullRomCurve3(P, false, "centripetal"); };
/** three-strand laid rope along a flat curve in the x-y plane (same twist as ropeGeo) */
export const ropeAlong = (cv: THREE.Curve<THREE.Vector3>, R0 = 0.0135, r1 = 0.0165, pitch = 0.125, n = 90): G => {
  const len = cv.getLength(), m = 9, out: G[] = [], at = (u: number, k: number) => { const p = cv.getPointAt(u), t = cv.getTangentAt(u), th = ((u * len) / pitch) * TAU + (k * TAU) / 3, e = V(t.y, -t.x, 0).multiplyScalar(Math.cos(th)).add(V(0, 0, Math.sin(th))); return { c: p.addScaledVector(e, R0), e }; };
  for (let k = 0; k < 3; k++) {
    const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, { c, e } = at(u, k), t = at(Math.min(1, u + 0.002), k).c.sub(at(Math.max(0, u - 0.002), k).c).normalize(), f = t.clone().cross(e).normalize();
      for (let j = 0; j <= m; j++) { const a = (j / m) * TAU, q = e.clone().multiplyScalar(Math.cos(a)).addScaledVector(f, Math.sin(a)); P.push(c.x + q.x * r1, c.y + q.y * r1, c.z + q.z * r1); N.push(q.x, q.y, q.z); U.push((j / m) * 0.62, (u * len) / 0.21); if (i < n && j < m) { const o = i * (m + 1) + j; I.push(o, o + 1, o + m + 1, o + 1, o + m + 2, o + m + 1); } }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); out.push(g);
  }
  return mergeGeometries(out, false);
};
/** burst yarns at a cut rope end, growing along +y */
export const frayGeo = (n = 26, len = 0.2, spread = 0.11, seed = 1): G => mergeGeometries(Array.from({ length: n }, (_, i) => {
  const a = (i / n) * TAU * 3 + hash(i + seed) * 1.5, r = 0.012 + 0.024 * hash(i * 3 + seed), l = len * (0.55 + 0.6 * hash(i * 7 + seed)), s = spread * (0.25 + hash(i * 5 + seed)), tw = 0.9 * (hash(i * 11 + seed) - 0.5), c = Math.cos(a), q = Math.sin(a), c2 = Math.cos(a + tw), q2 = Math.sin(a + tw);
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(r * c, -0.03, r * q), V(r * c * 1.15, l * 0.3, r * q * 1.15), V((r + s * 0.45) * c2, l * 0.72, (r + s * 0.45) * q2), V((r + s) * c2, l * (0.86 + 0.2 * hash(i * 13 + seed)), (r + s) * q2)]), 10, 0.0042 + 0.0022 * hash(i * 17 + seed), 6, false);
}), false);

/** toothed safety rail: flat ledges on TOP of every tooth, slope below (it lets the lift climb and stops it falling); teeth point to +x */
export const toothRail = (y0: number, y1: number, pitch = 0.17, dep = 0.105, th = 0.1): G => {
  const s = new THREE.Shape(), n = Math.round((y1 - y0) / pitch); s.moveTo(-0.03, y0); for (let i = 0; i < n; i++) { const y = y0 + i * pitch; s.lineTo(0.004, y + 0.012); s.lineTo(dep - 0.006, y + pitch - 0.035); s.quadraticCurveTo(dep, y + pitch - 0.03, dep, y + pitch - 0.018); s.lineTo(dep, y + pitch); s.lineTo(0.004, y + pitch); } s.lineTo(-0.03, y1); s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelThickness: 0.007, bevelSize: 0.006, bevelSegments: 2 });
};

/** steel leaf spring (wagon spring) that bends: rise = how far the rope lifts its middle above its ends (0 = straight) */
export class LeafSpring {
  group = new THREE.Group(); ends: [THREE.Group, THREE.Group]; mid = new THREE.Group(); half: number;
  private parts: { g: G; s: Float32Array; oy: Float32Array; z: Float32Array; n: Float32Array }[] = [];
  constructor(half: number, steel: THREE.Material, w = 0.12, leaves = 4, th = 0.02) {
    this.half = half;
    for (let k = 0; k < leaves; k++) {
      const A = half - k * (half * 0.2), t0 = k * (th + 0.001), c = 0.005, sec: [number, number][] = [[t0, -w / 2 + c], [t0 + c, -w / 2], [t0 + th - c, -w / 2], [t0 + th, -w / 2 + c], [t0 + th, w / 2 - c], [t0 + th - c, w / 2], [t0 + c, w / 2], [t0, w / 2 - c]], S: number[] = [], O: number[] = [], Z: number[] = [], N: number[] = [], U: number[] = [], N0 = 48;
      const push = (s: number, y: number, z: number, ny: number, nz: number, u: number, v: number) => { const e = 1 - 0.3 * Math.max(0, Math.min(1, (Math.abs(s) - A + 0.05) / 0.05)); S.push(s); O.push(y); Z.push(z * e); N.push(0, ny, nz); U.push(u, v); };
      for (let j = 0; j < sec.length; j++) { const a = sec[j], b = sec[(j + 1) % sec.length], dy = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dy, dz), ny = dz / l, nz = -dy / l; for (let i = 0; i < N0; i++) { const s0 = -A + (2 * A * i) / N0, s1 = -A + (2 * A * (i + 1)) / N0, q: [number, [number, number], number][] = [[s0, a, 0], [s1, b, 1], [s1, a, 0], [s0, a, 0], [s0, b, 1], [s1, b, 1]]; for (const [s, e, v] of q) push(s, e[0], e[1], ny, nz, s * 2, v); } }
      for (const sd of [-1, 1]) for (let j = 1; j + 1 < sec.length; j++) { const tri = sd > 0 ? [sec[0], sec[j], sec[j + 1]] : [sec[0], sec[j + 1], sec[j]]; for (const e of tri) { push(sd * A, e[0], e[1], 0, 0, 0, 0); N[N.length - 3] = sd; } }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(S.length * 3), 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(new Float32Array(S.length * 3), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
      this.parts.push({ g, s: new Float32Array(S), oy: new Float32Array(O), z: new Float32Array(Z), n: new Float32Array(N) }); const m = new THREE.Mesh(g, steel); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.group.add(m);
    }
    this.ends = [new THREE.Group(), new THREE.Group()]; this.group.add(this.mid, ...this.ends); this.set(0.19);
  }
  /** the ends stay at y = 0; the middle rises */
  set(rise: number) {
    const A = this.half; let k = (2 * rise) / (A * A); for (let i = 0; i < 6; i++) { const f = (1 - Math.cos(k * A)) / Math.max(1e-6, k) - rise, d = (A * Math.sin(k * A)) / Math.max(1e-6, k) - (1 - Math.cos(k * A)) / Math.max(1e-6, k * k); if (Math.abs(d) < 1e-9 || k < 1e-5) break; k = Math.max(1e-6, k - f / d); }
    const flat = k < 1e-4, X = (s: number) => (flat ? s : Math.sin(k * s) / k), Y = (s: number) => (flat ? rise : rise - (1 - Math.cos(k * s)) / k);
    for (const p of this.parts) { const a = p.g.attributes.position.array as Float32Array, n = p.g.attributes.normal.array as Float32Array; for (let i = 0; i < p.s.length; i++) { const s = p.s[i], c = Math.cos(k * s), q = Math.sin(k * s); a[i * 3] = X(s) + q * p.oy[i]; a[i * 3 + 1] = Y(s) + c * p.oy[i]; a[i * 3 + 2] = p.z[i]; const nx = p.n[i * 3], ny = p.n[i * 3 + 1]; n[i * 3] = q * ny + c * nx; n[i * 3 + 1] = c * ny - q * nx; n[i * 3 + 2] = p.n[i * 3 + 2]; } p.g.attributes.position.needsUpdate = p.g.attributes.normal.needsUpdate = true; }
    this.mid.position.set(0, rise, 0); this.ends.forEach((e, i) => { const sd = i ? 1 : -1; e.position.set(sd * X(A), Y(A), 0); e.rotation.z = -sd * k * A; e.scale.x = sd; });
  }
}

/** a warm hall for metals to reflect: bright tall windows left and ahead, dark wood low, a cool strip for contrast */
export const makeEnv = (gl: THREE.WebGLRenderer): THREE.Texture => {
  const s = new THREE.Scene(), add = (w: number, h: number, d: number, x: number, y: number, z: number, c: string, k: number, side: THREE.Side = THREE.FrontSide) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side })); m.position.set(x, y, z); s.add(m); };
  add(20, 12, 20, 0, 3, 0, "#b98f66", 0.55, THREE.BackSide); add(19.8, 0.2, 19.8, 0, -2.9, 0, "#5a3520", 0.5); add(19.8, 0.2, 19.8, 0, 8.9, 0, "#ffe9c6", 0.9);
  for (let i = 0; i < 4; i++) { add(0.1, 6, 2.2, -9.8, 3.4, -7 + i * 4.4, "#fff0cf", 5.5); add(2.2, 6, 0.1, -7 + i * 4.4, 3.4, 9.8, "#ffe7bd", 3.2); add(0.1, 5, 1.2, 9.8, 3, -7 + i * 4.4, "#a9c6ea", 1.6); add(1.8, 5, 0.1, -7 + i * 4.4, 3.6, -9.8, "#ffdfae", 2.4); }
  const pm = new THREE.PMREMGenerator(gl), rt = pm.fromScene(s, 0.02); pm.dispose(); return rt.texture;
};
