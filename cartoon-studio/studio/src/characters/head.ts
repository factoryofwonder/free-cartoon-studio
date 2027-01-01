// Heads of the character library: face shapes, expressions, noses, hair, beards, glasses.
// Head space: centre (0, 0), half width 100, crown at y = -112, chin at y = 113. Everything is scaled by the body.
import { G, INK, S, L, P, cel, clip, both, at, ell, rr, dk, lt, mix, mul, luma, skinDk, dot, lobes, poly, star, clamp, rad, pen, spy } from "./draw";
import { HATS } from "./hats";

export type Shape = "egg" | "round" | "long" | "jaw" | "heart" | "kid";
/** crown, chin, crown width, side handles up / down, jaw width, height of the widest point */
const FACE: Record<Shape, number[]> = {
  egg: [112, 113, 76, 58, 76, 56, 0], round: [106, 105, 68, 60, 62, 62, 6], long: [122, 126, 72, 66, 84, 54, 0],
  jaw: [108, 116, 74, 58, 96, 78, 0], heart: [112, 110, 80, 60, 60, 44, -4], kid: [106, 97, 80, 66, 56, 62, 14],
};
export const headPath = (s: Shape) => { const [T, B, kx, ku, kd, jx, m] = FACE[s]; return `M0,${-T} C${kx},${-T} 101,${m - ku} 100,${m} C99,${m + kd} ${jx},${B} 0,${B} C${-jx},${B} -99,${m + kd} -100,${m} C-101,${m - ku} ${-kx},${-T} 0,${-T}Z`; };
export const headSize = (s: Shape) => ({ top: FACE[s][0], chin: FACE[s][1] });

export type Ex = "neutral" | "calm" | "smile" | "happy" | "grin" | "laugh" | "proud" | "smug" | "wink" | "bored" | "stern" | "angry" | "shout" | "worry" | "nervous" | "scared" | "shock" | "sad" | "cry"
  | "tired" | "sleep" | "dizzy" | "think" | "focus" | "evil" | "love" | "star" | "squint" | "talk" | "whistle" | "pained" | "cool";
type Eye = "open" | "soft" | "lid" | "half" | "slant" | "sad" | "happy" | "closed" | "squeeze" | "wide" | "spiral" | "heart" | "star";
type Mouth = "flat" | "smile" | "big" | "smirk" | "frown" | "grin" | "laugh" | "o" | "O" | "shout" | "teeth" | "uneasy" | "small" | "talk" | "cry";
/** eyes [left, right], brows [inner, outer] height change (+ = down), mouth. Rule: both eyes are always the same (only a wink is not), the pupils are never hidden, the mouth is a clean, level shape in the middle */
const EX: Record<Ex, [[Eye, Eye], [number, number], Mouth]> = {
  neutral: [["open", "open"], [0, 0], "flat"], calm: [["open", "open"], [0, 0], "smile"], smile: [["open", "open"], [-3, -3], "big"], happy: [["happy", "happy"], [-5, -3], "big"], grin: [["open", "open"], [-5, -5], "grin"],
  laugh: [["happy", "happy"], [-8, -6], "laugh"], proud: [["soft", "soft"], [-7, -7], "big"], smug: [["lid", "lid"], [1, -7], "smirk"], wink: [["open", "happy"], [-6, -6], "grin"], bored: [["half", "half"], [2, 3], "flat"],
  stern: [["slant", "slant"], [9, -4], "frown"], angry: [["slant", "slant"], [13, -7], "teeth"], shout: [["slant", "slant"], [13, -8], "shout"], worry: [["sad", "sad"], [-10, 5], "frown"], nervous: [["open", "open"], [-10, 4], "uneasy"],
  scared: [["wide", "wide"], [-16, -3], "teeth"], shock: [["wide", "wide"], [-16, -13], "O"], sad: [["sad", "sad"], [-12, 6], "frown"], cry: [["sad", "sad"], [-13, 7], "cry"], tired: [["half", "half"], [-6, 5], "frown"],
  sleep: [["closed", "closed"], [2, 2], "o"], dizzy: [["spiral", "spiral"], [-6, 3], "o"], think: [["open", "open"], [3, -8], "small"], focus: [["soft", "soft"], [6, -2], "small"], evil: [["slant", "slant"], [11, -9], "grin"],
  love: [["heart", "heart"], [-6, -4], "big"], star: [["star", "star"], [-10, -8], "grin"], squint: [["lid", "lid"], [6, -3], "flat"], talk: [["open", "open"], [-4, -4], "talk"], whistle: [["open", "open"], [-8, -6], "o"],
  pained: [["squeeze", "squeeze"], [8, -2], "teeth"], cool: [["lid", "lid"], [-2, -5], "smirk"],
};
/** one raised brow */
const RAISE = new Set(["smug", "think"]);
/** the expression names of the old engine still work */
export const OLD_EX: Record<string, Ex> = { relief: "happy", relief_open: "laugh", dazed: "dizzy", smile_closed: "happy", lick: "focus", sneer: "evil", gape: "shock", haha: "laugh" };

export type Nose = "u" | "round" | "long" | "wide" | "dot" | "red";
export type Mous = "chevron" | "handlebar" | "walrus" | "pencil" | "thin" | "droop";
export type Beard = "full" | "trim" | "long" | "goatee" | "chops" | "chin" | "stubble" | "braid" | "point" | "post";
export type Specs = "round" | "square" | "half" | "sun" | "goggles" | "monocle" | "patch" | "gold";
export type Hair = keyof typeof HAIR;
export type Hat = keyof typeof HATS;
/** usual colours of each hat, so a look only has to name its own */
const HATCOL: Record<string, [string, string?]> = { liberty: ["#7fbfa8"], baker: ["#f7f1e4"], topper: ["#3a3248", "#e2453c"], stovepipe: ["#3a3248", "#6a5a9a"], bowler: ["#4a4258", "#c9a25a"], fedora: ["#8a5a3c", "#3a3248"], flat: ["#8a7a6a"], ball: ["#e2453c", "#ffffff"], hard: ["#ffc52e"], miner: ["#ffc52e"], kettle: ["#b9c2d2"], crown: ["#ffc52e", "#e2453c"], royal: ["#ffc52e", "#c23a4a"], tiara: ["#ffc52e", "#e2453c"], cavalier: ["#4a4468", "#e2453c"], turban: ["#f08a2e", "#e2453c"], pagri: ["#e2453c", "#ffc52e"], bonnet: ["#f4d28a", "#4a90d9"], straw: ["#f2cf7a", "#e2453c"], toque: ["#ffffff"], nurse: ["#ffffff", "#e2453c"], peaked: ["#33507a", "#ffc52e"], cadet: ["#7a8a5a", "#ffc52e"], sailor: ["#ffffff", "#33507a"], pompom: ["#33507a", "#e2453c"], tricorn: ["#33304a", "#ffc52e"], cocked: ["#33304a", "#ffc52e"], bicorne: ["#33304a", "#ffc52e"], viking: ["#b9c2d2", "#ffc52e"], knight: ["#c3cad8", "#e2453c"], coif: ["#b9c2d2"], linen: ["#fff3dc"], greatcoif: ["#c3cad8"], crowncoif: ["#ffc52e", "#e2453c"], fire: ["#e2453c", "#ffc52e"], pith: ["#ead9b0", "#8a5a3c"], mortar: ["#33304a", "#ffc52e"], beret: ["#c23a4a"], beanie: ["#3f8fdc", "#ffffff"], fez: ["#c23a4a", "#33304a"], diver: ["#e0a63c"], bubble: ["#ffffff", "#e2453c"], scuba: ["#ffc52e", "#f08a2e"], hood: ["#7a5a3a"], scarf: ["#e2453c", "#ffffff"], hijab: ["#3aa59a"], nun: ["#33304a"], laurel: ["#5aa84a"], nemes: ["#ffc52e", "#3f6fc0"], jester: ["#e2453c", "#7a4ac0"], cowboy: ["#a8713f", "#3a3248"], party: ["#3f8fdc", "#ffc52e"], aviator: ["#8a5a3c", "#c4bdd4"], cone: ["#ead08a"], ranger: ["#c9a870", "#5a3a2a"], pillbox: ["#e2453c", "#ffc52e"], garden: ["#f2cf7a", "#d8347a"], galea: ["#e0a63c", "#d63b3b"], topi: ["#ffffff"], matka: ["#c8693a", "#e2453c"], souwester: ["#ffc52e"], gele: ["#f08a2e", "#ffd35a"], train: ["#ffffff", "#3f6fc0"], plague: ["#33304a", "#c9a25a"], ushanka: ["#7a7f5a", "#8a6a4a"], wizard: ["#4a4ac0", "#ffc52e"], shako: ["#33304a", "#ffc52e"], mob: ["#ffffff", "#e8a0b8"], num: ["#3f8fdc", "#ffffff"], bandana: ["#e2453c", "#ffffff"], steel: ["#7a8a5a"], bobby: ["#2f3a5a", "#ffc52e"], capotain: ["#33304a", "#ffc52e"], santa: ["#e2453c"], bearskin: ["#33304a"], surgeon: ["#8fd0c8"], weld: ["#5a5470", "#f08a2e"], mukut: ["#ffc52e", "#e2453c"] };
const hatC = (h: HeadLook): [string, string] => { const v = HATCOL[(h.hat as string) ?? ""] ?? ["#8a5a3c"]; return [h.hatCol ?? v[0], h.hatCol2 ?? v[1] ?? "#ffc52e"]; };
export type HeadLook = {
  skin?: string; shape?: Shape; nose?: Nose; ears?: false; lash?: boolean; blush?: boolean; freckles?: boolean; scar?: boolean; old?: boolean;
  hair?: Hair; hairCol?: string; tie?: string; brow?: "thin" | "thick" | "bushy"; browCol?: string;
  mous?: Mous; beard?: Beard; beardCol?: string; specs?: Specs; specCol?: string; /** coloured glass in round spectacles */ lens?: string; /** a bandage under the chin and over the cheeks, its two ends go up under the hat */ wrap?: string; earring?: string;
  hat?: Hat; hatCol?: string; hatCol2?: string; headset?: string; boom?: false; flower?: string; bindi?: string; mask?: "bandit" | "surgeon" | "plain" | "caveman"; maskCol?: string;
};
export type FaceOpt = { ex?: Ex; look?: number; up?: number; blink?: number; turn?: number; talk?: number; /** a hand lies over the mouth */ noMouth?: boolean };

export const SKIN = { fair: "#ffe0bd", peach: "#f8cda2", tan: "#e3ac78", brown: "#b97c4e", deep: "#8d5a3a", pale: "#fdeadb" };

// ---------------- eyes, mouth, nose ----------------
const eye = (g: G, kind: Eye, x: number, y: number, rx: number, ry: number, side: number, look: number, up: number, skin: string, blink: number, lidCol = skinDk(skin)) => {
  const W = 7.5;
  if (blink >= 0.75 && kind !== "happy" && kind !== "squeeze" && kind !== "spiral") kind = "closed";
  if (kind === "happy") { L(g, `M${x - rx},${y + 9} Q${x},${y - 25} ${x + rx},${y + 9}`, 9); return; }
  if (kind === "closed") { L(g, `M${x - rx},${y - 2} Q${x},${y + 20} ${x + rx},${y - 2}`, 9); return; }
  if (kind === "squeeze") { L(g, `M${x + side * 20},${y - 16} L${x - side * 16},${y} L${x + side * 20},${y + 15}`, 9); return; }
  if (kind === "spiral") { const p: [number, number][] = []; for (let t = 0; t < 15; t += 0.25) p.push([x + Math.cos(t) * t * 1.75, y + Math.sin(t) * t * 1.75]); S(g, ell(x, y, rx + 2, ry), "#ffffff", W); L(g, poly(p, false), 5); return; }
  const wide = kind === "wide" ? 1.18 : 1, RX = rx * wide, RY = ry * wide, e = ell(x, y, RX, RY);
  S(g, e, "#ffffff", 0);
  clip(g, e, () => {
    const px = x + clamp(look, -1, 1) * RX * 0.4, py = y + 2 + clamp(up, -1, 1) * -RY * 0.36, k = kind === "wide" ? 0.62 : 1;
    if (kind === "heart") S(g, `M${x},${y + 19} C${x - 34},${y - 2} ${x - 17},${y - 24} ${x},${y - 9} C${x + 17},${y - 24} ${x + 34},${y - 2} ${x},${y + 19}Z`, "#ff4a5e", 0);
    else if (kind === "star") S(g, star(x, y + 1, 21, 10), "#ffc52e", 5);
    else { g.fillStyle = INK; g.beginPath(); g.ellipse(px, py, 14 * k, 16.4 * k, 0, 0, 7); g.fill(); dot(g, px - 4.8 * k, py - 6 * k, 5 * k, "#ffffff"); }
    const lid = Math.max(kind === "soft" ? 0.13 : kind === "lid" ? 0.25 : kind === "half" ? 0.42 : kind === "slant" ? 0.24 : kind === "sad" ? 0.19 : 0, blink);
    if (lid > 0) { const a = kind === "slant" ? side * -0.34 : kind === "sad" ? side * 0.32 : 0, yl = y - RY + 2 * RY * lid; g.save(); g.translate(x, yl); g.rotate(a); g.fillStyle = lidCol; g.fillRect(-60, -70, 120, 70); g.strokeStyle = INK; g.lineWidth = W * pen(g); g.beginPath(); g.moveTo(-60, 0); g.lineTo(60, 0); g.stroke(); g.restore(); }
  });
  S(g, e, null, W);
};

const D = {
  grin: "M-42,-12 Q0,4 42,-12 Q40,36 0,38 Q-40,36 -42,-12Z", laugh: "M-50,-18 Q0,0 50,-18 Q50,50 0,52 Q-50,50 -50,-18Z", shout: "M-34,24 Q-42,-19 0,-21 Q42,-19 34,24 Q0,17 -34,24Z", uneasy: "M-31,-8 Q0,-4 31,-8 Q36,2 30,10 Q0,15 -30,10 Q-36,2 -31,-8Z",
  teeth: "M-34,-11 Q0,-17 34,-11 Q40,6 33,15 Q0,21 -33,15 Q-40,6 -34,-11Z", talk: "M-21,-6 Q0,-10 21,-6 Q20,22 0,23 Q-20,22 -21,-6Z", cry: "M-24,22 Q-26,-12 0,-12 Q26,-12 24,22 Q0,12 -24,22Z",
};
const LINE: Partial<Record<Mouth, string>> = { flat: "M-23,0 L23,0", small: "M-15,0 L15,0", smile: "M-25,-5 Q0,17 25,-5", big: "M-38,-9 Q0,29 38,-9", smirk: "M-27,1 Q6,15 29,-10", frown: "M-23,9 Q0,-9 23,9" };
const MO = "#5a1e28", TO = "#ff8a94";
/** how far each mouth reaches down, so it never leaves the chin */
const LOW: Partial<Record<Mouth, number>> = { laugh: 52, grin: 38, O: 35, shout: 25, cry: 24, talk: 23, teeth: 20 };
const mouth = (g: G, k: Mouth, x: number, y: number, s: number, onBeard: string | null, skin: string) => at(g, x, y, 0, s, () => {
  const line = LINE[k];
  if (line) {
    if (onBeard) S(g, "M-37,1 C-37,-17 37,-17 37,1 C37,24 -37,24 -37,1Z", mix(skin, "#e2653c", 0.12), 0); at(g, 0, onBeard ? 2 : 0, 0, onBeard ? 0.82 : 1, () => L(g, line, onBeard ? 9.5 : 8.5));
    return;
  }
  if (k === "o") { if (onBeard) S(g, ell(0, 2, 25, 18), mix(skin, "#e2653c", 0.12), 0); S(g, ell(0, 2, 10, 11), MO, 7.5); return; }
  if (k === "O") { S(g, ell(0, 8, 21, 27), MO, 0); clip(g, ell(0, 8, 21, 27), () => S(g, ell(0, 34, 16, 14), TO, 0)); S(g, ell(0, 8, 21, 27), null, 8); return; }
  const d = D[k as keyof typeof D]; S(g, d, k === "teeth" || k === "uneasy" ? "#ffffff" : MO, 0);
  clip(g, d, () => {
    if (k === "teeth") { L(g, "M-40,2 L40,2 M-17,-20 L-17,24 M0,-20 L0,24 M17,-20 L17,24", 4); return; }
    if (k === "uneasy") { L(g, "M-40,2 Q0,6 40,2 M-15,-20 L-15,24 M0,-20 L0,24 M15,-20 L15,24", 4); return; }
    if (k === "shout" || k === "cry") S(g, k === "shout" ? "M-60,-40 L60,-40 L60,-8 Q0,-12 -60,-8Z" : "M-60,-40 L60,-40 L60,-3 Q0,-7 -60,-3Z", "#ffffff", 0);
    if (k === "grin" || k === "laugh") { const h = k === "laugh" ? 9 : 8; S(g, `M-60,-40 L60,-40 L60,${h - 13} Q0,${h + 6} -60,${h - 13}Z`, "#ffffff", 4.5); }
    if (k === "talk") S(g, "M-60,-40 L60,-40 L60,-2 Q0,-2 -60,-2Z", "#ffffff", 0);
    S(g, ell(0, k === "laugh" ? 54 : k === "talk" ? 26 : k === "grin" ? 41 : 30, k === "talk" ? 13 : 25, 14), TO, 0);
  });
  S(g, d, null, 8.5);
});

const nose = (g: G, k: Nose, x: number, y: number, skin: string) => at(g, x, y, 0, 1, () => {
  if (k === "u") L(g, "M-13,-3 Q0,14 13,-3", 7.5); else if (k === "dot") L(g, "M-7,0 Q0,7 7,0", 7);
  else if (k === "round" || k === "red") { const c = k === "red" ? "#f0604e" : mix(skin, "#e2653c", 0.3); cel(g, ell(0, 0, 24, 19), c, { dx: 7, dy: 5, ol: 7.5, sh: mul(c, [0.9, 0.8, 0.78]) }); g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(-8, -7, 6, 4, -0.5, 0, 7); g.fill(); }
  else if (k === "long") cel(g, "M-10,-38 C-13,-18 -24,-4 -21,8 C-17,20 14,21 20,9 C23,-2 12,-16 9,-38", mix(skin, "#e2653c", 0.1), { dx: 6, dy: 3, ol: 7.5, sh: skinDk(skin) });
  else L(g, "M-21,-6 C-25,6 -14,10 -8,5 Q0,13 8,5 C14,10 25,6 21,-6", 7);
});

// ---------------- hair ----------------
type Part = (g: G, c: string, c2: string) => void;
const hi = (g: G, d: string, c: string, w = 7) => L(g, d, w, lt(c, 0.75));
const strand = (g: G, d: string, c: string, w = 5) => L(g, d, w, mix(c, INK, 0.5));
const OUT = "M-105,-8 C-122,-98 -68,-141 4,-141 C76,-141 122,-98 105,-8"; // the smooth outside of short hair
export const HAIR: Record<string, { back?: Part; front?: Part; free?: boolean }> = {
  none: {},
  side: { front: (g, c) => { cel(g, `${OUT} C101,-38 90,-58 60,-69 C16,-60 -22,-68 -43,-88 C-62,-64 -95,-46 -105,-8Z`, c); hi(g, "M-60,-108 C-42,-122 -18,-127 6,-126", c); } },
  crew: { front: (g, c) => { cel(g, `${OUT} C103,-34 100,-46 88,-50 C86,-68 76,-76 60,-75 C30,-82 -30,-82 -60,-75 C-76,-76 -86,-68 -88,-50 C-100,-46 -103,-34 -105,-8Z`, c); hi(g, "M-60,-108 C-42,-121 -18,-126 6,-125", c); } },
  slick: { front: (g, c) => { cel(g, `${OUT} C102,-40 86,-62 54,-70 C32,-76 14,-68 0,-50 C-14,-68 -32,-76 -54,-70 C-86,-62 -102,-40 -105,-8Z`, c); strand(g, "M-36,-86 C-42,-106 -36,-122 -24,-132 M36,-86 C42,-106 36,-122 24,-132 M0,-72 L0,-134", c); } },
  quiff: { front: (g, c) => { cel(g, "M-105,-8 C-119,-70 -108,-104 -86,-116 C-96,-154 -40,-176 12,-167 C68,-174 118,-132 101,-97 C114,-76 110,-40 105,-8 C102,-36 97,-54 85,-66 C60,-58 32,-62 12,-80 C-4,-60 -40,-54 -68,-70 C-92,-56 -100,-36 -105,-8Z", c); hi(g, "M-58,-128 C-40,-148 -10,-154 18,-149", c); strand(g, "M-30,-98 C-6,-104 24,-108 52,-126", c); } },
  tuft: { front: (g, c) => { cel(g, "M-105,-6 C-120,-78 -88,-126 -38,-134 C-46,-154 -28,-170 -4,-174 C-10,-158 0,-146 14,-140 C26,-158 48,-164 66,-154 C52,-148 48,-138 52,-130 C96,-116 119,-74 105,-6 C101,-34 95,-48 84,-58 C76,-46 62,-41 48,-42 C55,-53 56,-63 51,-72 C34,-50 10,-41 -16,-42 C-5,-54 -2,-65 -5,-76 C-26,-52 -58,-41 -82,-46 C-94,-38 -101,-26 -105,-6Z", c); hi(g, "M-66,-96 C-52,-112 -34,-119 -14,-120", c); } },
  bowl: { back: (g, c) => S(g, "M-108,20 C-126,-90 -72,-144 0,-144 C72,-144 126,-90 108,20 C104,48 90,58 78,60 L-78,60 C-90,58 -104,48 -108,20Z", dk(c)), front: (g, c) => { cel(g, "M-110,30 C-130,-92 -74,-146 0,-146 C74,-146 130,-92 110,30 C102,36 90,34 84,26 C90,0 88,-22 81,-40 C32,-29 -32,-29 -81,-40 C-88,-22 -90,0 -84,26 C-90,34 -102,36 -110,30Z", c); strand(g, "M-40,-60 C-44,-84 -34,-108 -20,-124 M0,-56 L0,-126 M40,-60 C44,-84 34,-108 20,-124", c); } },
  bald: { front: (g, c) => { both(g, () => cel(g, "M97,-44 C118,-46 130,-16 120,16 C114,34 97,30 93,14 C99,-4 99,-24 97,-44Z", c, { ol: 7.5 })); g.globalAlpha *= 0.75; L(g, "M-56,-78 C-42,-95 -22,-102 -4,-103", 9, "#ffffff"); g.globalAlpha /= 0.75; } },
  shaved: { front: (g) => { g.globalAlpha *= 0.75; L(g, "M-56,-78 C-42,-95 -22,-102 -4,-103", 9, "#ffffff"); g.globalAlpha /= 0.75; } },
  comb: { front: (g, c) => { both(g, () => cel(g, "M97,-44 C118,-46 130,-16 120,16 C114,34 97,30 93,14 C99,-4 99,-24 97,-44Z", c, { ol: 7.5 })); L(g, "M-88,-62 C-50,-104 20,-112 84,-70 M-82,-74 C-44,-116 24,-122 76,-84 M-72,-86 C-36,-126 24,-132 62,-98", 12); L(g, "M-88,-62 C-50,-104 20,-112 84,-70 M-82,-74 C-44,-116 24,-122 76,-84 M-72,-86 C-36,-126 24,-132 62,-98", 5, c); } },
  wild: { back: (g, c) => lobes(g, [[-104, -56, 34], [-130, -20, 34], [-126, 22, 30], [-100, -92, 28], [104, -56, 34], [130, -20, 34], [126, 22, 30], [100, -92, 28]], c), front: (g, c) => { both(g, () => S(g, "M72,-88 C96,-84 108,-50 106,-6 C98,2 92,-18 88,-34 C84,-52 78,-70 72,-88Z", c, 0)); L(g, "M-12,-110 C-16,-134 -4,-150 14,-156 M10,-112 C14,-130 28,-142 44,-144 M-30,-106 C-40,-122 -40,-136 -34,-148", 12); L(g, "M-12,-110 C-16,-134 -4,-150 14,-156 M10,-112 C14,-130 28,-142 44,-144 M-30,-106 C-40,-122 -40,-136 -34,-148", 5, c); } },
  tonsure: { front: (g, c) => { cel(g, "M-107,20 C-123,-18 -117,-58 -93,-79 C-60,-94 60,-94 93,-79 C117,-58 123,-18 107,20 C102,-4 97,-22 86,-35 C46,-51 -46,-51 -86,-35 C-97,-22 -102,-4 -107,20Z", c); strand(g, "M-52,-84 C-56,-74 -56,-62 -54,-52 M0,-88 L0,-56 M52,-84 C56,-74 56,-62 54,-52", c); L(g, "M-36,-99 C-24,-104 -10,-106 2,-106", 7, "rgba(255,255,255,.75)"); } },
  curly: { front: (g, c) => { lobes(g, [[-95, -26, 21], [-104, -58, 25], [-88, -96, 30], [-50, -124, 32], [-4, -134, 34], [44, -126, 32], [86, -98, 30], [104, -58, 25], [95, -26, 21], [-58, -78, 26], [-20, -86, 26], [20, -86, 26], [58, -78, 26], [0, -106, 36], [-40, -100, 30], [40, -100, 30]], c); strand(g, "M-70,-104 a14,14 0 0 1 22,-12 M-16,-124 a14,14 0 0 1 24,-6 M44,-108 a14,14 0 0 1 22,-4", c, 6); } },
  afro: { back: (g, c) => lobes(g, [[-128, -10, 44], [-138, -66, 48], [-112, -122, 50], [-62, -160, 50], [0, -174, 52], [62, -160, 50], [112, -122, 50], [138, -66, 48], [128, -10, 44], [0, -90, 116]], c), front: (g, c) => { lobes(g, [[-92, -42, 22], [-74, -74, 26], [-38, -92, 28], [0, -98, 28], [38, -92, 28], [74, -74, 26], [92, -42, 22]], c, 0, c); strand(g, "M-104,-104 a18,18 0 0 1 26,-14 M-20,-146 a18,18 0 0 1 28,-8 M76,-118 a18,18 0 0 1 26,-2", c, 7); } },
  perm: { back: (g, c) => lobes(g, [[-112, 24, 25], [-124, -14, 27], [124, -14, 27], [112, 24, 25]], c), front: (g, c) => { lobes(g, [[-104, -46, 28], [-94, -86, 30], [-62, -118, 32], [-20, -134, 33], [24, -134, 33], [66, -116, 32], [96, -84, 30], [104, -44, 28], [-62, -76, 26], [-24, -86, 27], [16, -86, 27], [58, -76, 26], [0, -100, 40], [-46, -100, 32], [46, -100, 32]], c); strand(g, "M-104,-86 a12,12 0 0 1 20,-9 M-62,-118 a13,13 0 0 1 22,-8 M-6,-128 a13,13 0 0 1 22,-6 M54,-112 a13,13 0 0 1 22,-4 M-46,-80 a12,12 0 0 1 20,-8 M12,-84 a12,12 0 0 1 20,-6", c, 6); } },
  // longer hair
  mane: { back: (g, c) => cel(g, "M-108,-16 C-132,-112 -72,-148 0,-148 C72,-148 132,-112 108,-16 C118,30 116,60 138,86 C128,112 96,120 74,108 L-74,108 C-96,120 -128,112 -138,86 C-116,60 -118,30 -108,-16Z", c), front: (g, c) => { cel(g, "M-107,26 C-126,-94 -70,-146 0,-146 C70,-146 126,-94 107,26 C100,-22 84,-54 44,-70 C24,-78 8,-88 0,-102 C-8,-88 -24,-78 -44,-70 C-84,-54 -100,-22 -107,26Z", c); strand(g, "M-20,-104 C-44,-92 -66,-76 -80,-52 M20,-104 C44,-92 66,-76 80,-52", c); } },
  long: { back: (g, c) => { cel(g, "M-110,-20 C-134,-112 -72,-150 0,-150 C72,-150 134,-112 110,-20 C120,60 126,130 140,196 C112,214 76,206 60,186 L-60,186 C-76,206 -112,214 -140,196 C-126,130 -120,60 -110,-20Z", c); }, front: (g, c) => { cel(g, "M-108,34 C-128,-92 -72,-146 0,-146 C72,-146 128,-92 108,34 C102,-16 78,-58 0,-94 C-78,-58 -102,-16 -108,34Z", c); hi(g, "M-70,-98 C-52,-116 -32,-124 -12,-127", c); } },
  wavy: { back: (g, c) => cel(g, "M-110,-20 C-136,-116 -72,-152 0,-152 C72,-152 136,-116 110,-20 C138,14 112,50 134,86 C156,122 126,152 142,188 C110,216 74,196 62,172 L-62,172 C-74,196 -110,216 -142,188 C-126,152 -156,122 -134,86 C-112,50 -138,14 -110,-20Z", c), front: (g, c) => { cel(g, "M-108,26 C-128,-94 -70,-148 6,-148 C80,-148 128,-94 108,26 C104,-24 90,-54 44,-88 C6,-56 -70,-52 -96,-18 C-102,-6 -106,8 -108,26Z", c); hi(g, "M-66,-104 C-46,-120 -22,-127 4,-129", c); } },
  bob: { back: (g, c) => cel(g, "M-110,-12 C-134,-112 -72,-150 0,-150 C72,-150 134,-112 110,-12 C126,32 134,66 124,98 C98,118 62,108 48,94 L-48,94 C-62,108 -98,118 -124,98 C-134,66 -126,32 -110,-12Z", c), front: (g, c) => { cel(g, "M-109,34 C-130,-90 -74,-148 0,-148 C74,-148 130,-90 109,34 C98,8 95,-28 88,-60 C44,-54 -8,-58 -48,-80 C-64,-60 -88,-34 -92,4 C-95,22 -101,32 -109,34Z", c); hi(g, "M-66,-104 C-46,-120 -22,-127 4,-129", c); } },
  flip: { back: (g, c) => cel(g, "M-110,-12 C-134,-112 -72,-150 0,-150 C72,-150 134,-112 110,-12 C116,30 118,62 148,76 C132,108 84,114 56,90 L-56,90 C-84,114 -132,108 -148,76 C-118,62 -116,30 -110,-12Z", c), front: (g, c) => { cel(g, "M-108,26 C-128,-94 -70,-148 6,-148 C80,-148 128,-94 108,26 C104,-24 90,-54 44,-88 C6,-56 -70,-52 -96,-18 C-102,-6 -106,8 -108,26Z", c); hi(g, "M-66,-104 C-46,-120 -22,-127 4,-129", c); } },
  bun: { back: (g, c, c2) => { cel(g, ell(0, -160, 46, 40), c); L(g, "M-30,-134 Q0,-122 30,-134", 15); L(g, "M-30,-134 Q0,-122 30,-134", 6, c2); }, front: (g, c) => { cel(g, "M-106,6 C-122,-92 -70,-142 0,-142 C70,-142 122,-92 106,6 C96,-40 62,-70 0,-78 C-62,-70 -96,-40 -106,6Z", c); strand(g, "M-52,-84 C-46,-106 -30,-124 -12,-132 M52,-84 C46,-106 30,-124 12,-132", c); } },
  sidebun: { back: (g, c, c2) => { cel(g, ell(-112, 44, 40, 38), c); lobes(g, [[-126, 12, 11], [-108, 6, 11], [-90, 10, 11], [-142, 24, 11]], c2, 6); }, front: (g, c) => { cel(g, "M-108,22 C-126,-92 -70,-144 0,-144 C70,-144 126,-92 108,22 C100,-26 72,-60 0,-98 C-72,-60 -100,-26 -108,22Z", c); hi(g, "M-70,-98 C-52,-116 -32,-124 -12,-127", c); } },
  pony: { back: (g, c, c2) => { cel(g, "M56,-128 C128,-172 196,-116 182,-26 C178,22 154,60 132,86 C134,40 122,4 104,-26 C92,-56 74,-92 56,-128Z", c); at(g, 78, -118, 32, 1, () => S(g, rr(-22, -11, 44, 22, 10), c2, 7)); }, front: (g, c) => { cel(g, "M-106,6 C-122,-92 -70,-142 0,-142 C70,-142 122,-92 106,6 C98,-32 88,-52 60,-68 C16,-58 -22,-66 -44,-88 C-66,-62 -96,-44 -106,6Z", c); hi(g, "M-60,-106 C-42,-120 -18,-126 6,-125", c); } },
  pigtails: { back: (g, c, c2) => both(g, () => { cel(g, "M94,-44 C150,-72 188,-24 178,40 C172,78 150,98 132,92 C138,56 122,14 94,-2Z", c); S(g, "M112,-52 L92,-72 Q82,-58 88,-40Z M108,-34 L124,-10 Q138,-22 134,-42Z", c2, 7); dot(g, 108, -42, 10, INK); dot(g, 108, -42, 6, c2); }), front: (g, c) => { cel(g, "M-106,4 C-122,-92 -70,-144 0,-144 C70,-144 122,-92 106,4 C98,-24 90,-42 80,-54 C54,-42 24,-44 0,-66 C-24,-44 -54,-42 -80,-54 C-90,-42 -98,-24 -106,4Z", c); strand(g, "M0,-140 L0,-78", c); } },
  victorian: { back: (g, c) => { cel(g, "M-108,30 C-134,-70 -116,-128 -62,-146 C-40,-186 40,-186 62,-146 C116,-128 134,-70 108,30Z", c); }, front: (g, c) => { both(g, () => { for (const [y, r] of [[78, 13], [58, 15], [36, 16]] as const) cel(g, ell(102, y, r, 13), c, { dx: 5, dy: 3, ol: 7 }); }); cel(g, "M-108,26 C-128,-74 -112,-124 -60,-142 C-36,-152 36,-152 60,-142 C112,-124 128,-74 108,26 C100,-24 86,-48 50,-60 C24,-48 8,-60 0,-80 C-8,-60 -24,-48 -50,-60 C-86,-48 -100,-24 -108,26Z", c); strand(g, "M-14,-86 C-30,-104 -52,-116 -78,-114 M14,-86 C30,-104 52,-116 78,-114", c); } },
  wig: { back: (g, c) => cel(g, "M-106,-30 C-132,-116 -70,-150 0,-150 C70,-150 132,-116 106,-30 C130,20 128,90 118,150 C96,160 76,154 68,140 L-68,140 C-76,154 -96,160 -118,150 C-128,90 -130,20 -106,-30Z", c), front: (g, c) => { both(g, () => { for (const y of [-30, 2, 34, 66, 98]) cel(g, ell(108, y, 26, 17), c, { dx: 6, dy: 4, ol: 7 }); }); lobes(g, [[-84, -72, 27], [-52, -104, 30], [-8, -118, 31], [36, -110, 30], [76, -80, 27], [0, -92, 32], [-34, -90, 26], [40, -84, 26]], c); strand(g, "M-64,-104 a13,13 0 0 1 22,-8 M-16,-116 a13,13 0 0 1 22,-6 M34,-104 a13,13 0 0 1 22,-4", c, 6); } },
  powder: { back: (g, c, c2) => { cel(g, "M-26,60 C-60,120 -54,170 -30,196 L30,196 C54,170 60,120 26,60Z", c); void c2; }, front: (g, c) => { both(g, () => { for (const y of [-12, 16]) cel(g, rr(84, y - 14, 50, 28, 14), c, { dx: 5, dy: 4, ol: 7 }); }); cel(g, "M-104,-14 C-124,-112 -72,-156 0,-156 C72,-156 124,-112 104,-14 C98,-46 84,-64 56,-72 C24,-80 -24,-80 -56,-72 C-84,-64 -98,-46 -104,-14Z", c); strand(g, "M-40,-86 C-36,-112 -22,-130 -6,-140 M40,-86 C36,-112 22,-130 6,-140", c); } },
  topknot: { back: (g, c, c2) => { cel(g, "M-20,-128 C-34,-170 -14,-186 6,-184 C28,-184 40,-164 20,-128Z", c); L(g, "M-17,-134 Q0,-126 17,-134", 14); L(g, "M-17,-134 Q0,-126 17,-134", 6, c2); }, front: (g, c) => { cel(g, `${OUT} C102,-40 90,-62 66,-72 C30,-82 -30,-82 -66,-72 C-90,-62 -102,-40 -105,-8Z`, c); strand(g, "M-44,-86 C-38,-108 -22,-124 -8,-132 M44,-86 C38,-108 22,-124 8,-132", c); } },
  mohawk: { front: (g, c) => { both(g, () => S(g, "M100,-20 C108,-60 96,-88 74,-100 C84,-74 90,-48 92,-22Z", dk(c, 0.4), 0)); cel(g, "M-30,-96 C-56,-150 -52,-196 -26,-214 C-22,-196 -10,-190 0,-190 C8,-206 26,-212 40,-206 C36,-190 40,-178 46,-170 C40,-140 34,-116 30,-96 C10,-104 -10,-104 -30,-96Z", c); strand(g, "M-14,-108 C-24,-140 -24,-166 -20,-184 M12,-108 C16,-140 20,-160 26,-182", c); } },
};

/** hair drawn over the shoulders: braids */
export const overBody = (g: G, h: HeadLook) => { if (h.hair !== "mane" || !h.tie) return; const c = h.hairCol ?? "#c98a3a"; both(g, () => { for (let i = 0; i < 5; i++) cel(g, ell(92 + (i % 2) * 4, 92 + i * 26, 20 - i, 17), c, { dx: 6, dy: 4, ol: 7 }); S(g, rr(80, 214, 30, 15, 7), h.tie!, 6); cel(g, "M84,230 Q80,262 95,270 Q110,262 106,230Z", c, { dx: 5, ol: 7 }); }); };

// ---------------- beards and moustaches ----------------
const BEARD: Record<Beard, (g: G, c: string) => void> = {
  full: (g, c) => cel(g, "M-101,-6 C-98,30 -88,52 -66,54 C-48,54 -40,36 -22,34 C-8,33 8,33 22,34 C40,36 48,54 66,54 C88,52 98,30 101,-6 C110,60 98,96 78,106 C74,132 48,142 30,132 C16,150 -16,150 -30,132 C-48,142 -74,132 -78,106 C-98,96 -110,60 -101,-6Z", c),
  trim: (g, c) => cel(g, "M-102,-8 C-98,34 -86,58 -66,58 C-48,58 -42,38 -24,35 C-8,33 8,33 24,35 C42,38 48,58 66,58 C86,58 98,34 102,-8 C108,72 66,126 0,126 C-66,126 -108,72 -102,-8Z", c),
  long: (g, c) => { cel(g, "M-101,-6 C-98,32 -88,54 -66,55 C-48,55 -40,36 -22,34 C-8,33 8,33 22,34 C40,36 48,55 66,55 C88,54 98,32 101,-6 C114,70 98,130 72,162 C62,198 36,216 24,250 C16,234 6,246 -4,264 C-14,238 -30,226 -44,198 C-66,170 -114,90 -101,-6Z", c); strand(g, "M-46,104 C-42,142 -30,170 -20,196 M38,104 C36,140 28,166 18,190 M-6,120 C-8,150 -4,180 0,206", c); },
  post: (g, c) => cel(g, "M-13,94 L13,94 L20,178 Q0,194 -20,178Z", c, { dx: 5, dy: 3, ol: 7.5, inside: () => L(g, "M-30,116 L30,116 M-30,136 L30,136 M-30,156 L30,156 M-30,176 L30,176", 5.5, "#ffc52e") }),
  goatee: (g, c) => cel(g, "M-30,82 C-16,72 16,72 30,82 C36,106 16,136 0,142 C-16,136 -36,106 -30,82Z", c, { dx: 6, dy: 4, ol: 7.5 }),
  point: (g, c) => cel(g, "M-24,84 C-10,76 10,76 24,84 C24,116 8,150 0,170 C-8,150 -24,116 -24,84Z", c, { dx: 5, dy: 4, ol: 7.5 }),
  chops: (g, c) => both(g, () => cel(g, "M103,-24 C98,14 88,40 58,50 C52,72 70,92 86,82 C108,62 112,14 103,-24Z", c, { dx: 6, dy: 4, ol: 7.5 })),
  chin: (g, c) => cel(g, "M-103,-10 C-96,60 -62,88 0,90 C62,88 96,60 103,-10 C116,70 80,150 0,150 C-80,150 -116,70 -103,-10Z", c),
  stubble: (g) => { g.save(); g.globalAlpha *= 0.17; S(g, "M-97,18 C-84,34 -64,36 -46,38 C-28,28 -12,31 0,36 C12,31 28,28 46,38 C64,36 84,34 97,18 C98,66 60,110 0,110 C-60,110 -98,66 -97,18Z", INK, 0); g.restore(); },
  braid: (g, c) => { cel(g, "M-101,-6 C-98,30 -88,52 -66,54 C-48,54 -40,36 -22,34 C-8,33 8,33 22,34 C40,36 48,54 66,54 C88,52 98,30 101,-6 C112,66 98,112 74,124 C40,150 -40,150 -74,124 C-98,112 -112,66 -101,-6Z", c); both(g, () => { for (let i = 0; i < 3; i++) cel(g, ell(34 + i * 2, 146 + i * 22, 18 - i * 2, 14), c, { dx: 5, dy: 3, ol: 7 }); S(g, rr(24, 202, 28, 14, 6), "#ffc52e", 6); cel(g, "M28,218 Q26,240 39,246 Q52,240 49,218Z", c, { dx: 4, ol: 6.5 }); }); },
};
const MOUS: Record<Mous, (g: G, c: string) => void> = { // drawn around (0, 0) = just under the nose
  chevron: (g, c) => cel(g, "M0,2 C-16,-12 -46,-8 -58,18 C-36,26 -14,20 0,12 C14,20 36,26 58,18 C46,-8 16,-12 0,2Z", c, { dx: 5, dy: 4, ol: 7.5 }),
  handlebar: (g, c) => cel(g, "M0,1 C-16,-12 -40,-7 -55,7 C-63,12 -72,5 -66,-9 C-86,2 -80,30 -52,27 C-30,26 -12,22 0,13 C12,22 30,26 52,27 C80,30 86,2 66,-9 C72,5 63,12 55,7 C40,-7 16,-12 0,1Z", c, { dx: 5, dy: 4, ol: 7.5 }),
  walrus: (g, c) => { cel(g, "M0,-6 C-24,-20 -62,-2 -72,36 C-52,38 -40,32 -30,34 C-20,34 -8,30 0,24 C8,30 20,34 30,34 C40,32 52,38 72,36 C62,-2 24,-20 0,-6Z", c, { dx: 6, dy: 4, ol: 8 }); strand(g, "M-20,-2 C-28,6 -34,16 -36,24 M20,-2 C28,6 34,16 36,24", c, 5); },
  pencil: (g, c) => { L(g, "M-5,8 Q-22,2 -40,12 M5,8 Q22,2 40,12", 8, mix(c, INK, 0.35)); },
  thin: (g, c) => cel(g, "M0,4 C-14,-5 -34,-2 -50,12 C-30,16 -12,16 0,12 C12,16 30,16 50,12 C34,-2 14,-5 0,4Z", c, { dx: 4, dy: 3, ol: 7 }),
  droop: (g, c) => cel(g, "M0,1 C-20,-11 -50,-4 -56,26 C-58,44 -62,60 -66,72 C-50,70 -42,52 -38,30 C-28,18 -10,18 0,12 C10,18 28,18 38,30 C42,52 50,70 66,72 C62,60 58,44 56,26 C50,-4 20,-11 0,1Z", c, { dx: 5, dy: 4, ol: 7.5 }),
};

// ---------------- glasses ----------------
const specs = (g: G, k: Specs, xl: number, xr: number, y: number, c?: string) => {
  const col = c ?? INK, two = [xl, xr];
  const rim = (d: string, w: number, inner?: string) => { if (inner) S(g, d, inner, 0); if (col !== INK) { S(g, d, null, w + 8); S(g, d, null, w, col); } else S(g, d, null, w); };
  if (k === "patch") { L(g, `M-101,-30 L${xl + 12},-14 M${xl + 16},-30 L101,-66`, 9); S(g, `M${xl - 34},${y - 22} Q${xl},${y - 40} ${xl + 34},${y - 24} Q${xl + 32},${y + 34} ${xl},${y + 36} Q${xl - 32},${y + 32} ${xl - 34},${y - 22}Z`, "#3a3248", 8); return; }
  if (k === "monocle") { S(g, ell(xr, y, 37, 38), null, 13); S(g, ell(xr, y, 37, 38), null, 5.5, "#ffc52e"); L(g, `M${xr + 34},${y + 16} C${xr + 60},${y + 60} ${xr + 44},${y + 110} ${xr + 30},${y + 150}`, 8); L(g, `M${xr + 34},${y + 16} C${xr + 60},${y + 60} ${xr + 44},${y + 110} ${xr + 30},${y + 150}`, 3.5, "#ffc52e"); return; }
  if (k === "sun") { L(g, `M${xl},${y - 14} L${xr},${y - 14} M-100,${y - 12} L${xl - 30},${y - 14} M100,${y - 12} L${xr + 30},${y - 14}`, 9); for (const x of two) { const d = `M${x - 36},${y - 20} Q${x},${y - 28} ${x + 36},${y - 20} Q${x + 36},${y + 28} ${x},${y + 30} Q${x - 36},${y + 28} ${x - 36},${y - 20}Z`; S(g, d, c ?? "#33304a", 8); clip(g, d, () => L(g, `M${x - 22},${y + 14} L${x + 4},${y - 24}`, 8, "rgba(255,255,255,.4)")); } return; }
  if (k === "goggles") { const s = `M-104,${y - 8} L${xl - 30},${y - 4} M104,${y - 8} L${xr + 30},${y - 4}`; L(g, s, 26); L(g, s, 14, c ?? "#8a5a3c"); for (const x of two) { S(g, ell(x, y, 39, 37), null, 18); S(g, ell(x, y, 39, 37), null, 9, "#c4bdd4"); L(g, `M${x - 24},${y - 6} Q${x - 20},${y - 20} ${x - 8},${y - 25}`, 5, "rgba(255,255,255,.9)"); } return; }
  if (k === "half") { const l = xl - 6, r = xr + 6, a = `M${l + 30},${y + 20} C${l + 34},${y - 4} ${r - 34},${y - 4} ${r - 30},${y + 20} M-102,${y - 6} L${l - 30},${y + 20} M102,${y - 6} L${r + 30},${y + 20}`; for (const [w, q] of col === INK ? ([[7, INK]] as const) : ([[13, INK], [5, col]] as const)) { L(g, a, w, q); for (const x of [l, r]) S(g, `M${x - 30},${y + 20} L${x + 30},${y + 20} Q${x + 29},${y + 47} ${x},${y + 49} Q${x - 29},${y + 47} ${x - 30},${y + 20}Z`, null, w, q); } return; }
  L(g, `M${xl + 33},${y - 4} Q0,${y - 14} ${xr - 33},${y - 4} M-101,${y - 8} L${xl - 35},${y - 6} M101,${y - 8} L${xr + 35},${y - 6}`, col === INK ? 7.5 : 12); if (col !== INK) L(g, `M${xl + 33},${y - 4} Q0,${y - 14} ${xr - 33},${y - 4} M-101,${y - 8} L${xl - 35},${y - 6} M101,${y - 8} L${xr + 35},${y - 6}`, 4.5, col);
  for (const x of two) if (k === "square") rim(rr(x - 36, y - 32, 72, 64, 17), 7.5); else rim(ell(x, y, 36, 36), k === "gold" ? 6 : 7.5);
};

// ---------------- the whole head ----------------
const HOLE: Partial<Record<string, number>> = { diver: 0.8, bubble: 0.86, knight: 0.86, coif: 0.92, hood: 0.94, scarf: 0.95, nun: 0.92, hijab: 0.94 };
/** hats with a wide brim: no hair shows above the brim */
const BRIM = new Set(["topper", "stovepipe", "bowler", "fedora", "kettle", "cavalier", "straw", "garden", "pith", "capotain", "cowboy", "ranger", "souwester", "cone", "wizard", "tricorn", "cocked", "bicorne"]);
/** hair that lies over the ears */
const COVER = new Set(["bob", "long", "wavy", "flip", "mane", "bowl", "wig", "victorian"]);
/** hair with a knot on top: the knot is gone under a hat */
const KNOT = new Set(["bun", "topknot", "victorian"]);
/** back part (behind the body): long hair, hat frames */
export const headBack = (g: G, h: HeadLook) => {
  const c = h.hairCol ?? "#5a3826", H = h.hair ? HAIR[h.hair] : undefined, T = h.hat ? HATS[h.hat] : undefined, k = headSize(h.shape ?? "egg").top / 112;
  T?.back?.(g, ...hatC(h)); if (T?.full) return; const hat = h.hat as string, lid = !T || (h.hair === "pony" && ["topper", "stovepipe", "bowler"].includes(hat)) ? 0 : BRIM.has(hat) ? T.cut + 4 : KNOT.has(h.hair as string) && (T.cut > -400 || hat === "bonnet" || hat === "fez") ? (hat === "topi" ? -84 : -112) : 0;
  g.save(); if (lid) { g.beginPath(); g.rect(-400, lid, 800, 1400); g.clip(); } at(g, 0, 0, 0, [1, k], () => { if (h.hair === "mane" && h.tie) cel(g, "M-108,-16 C-132,-112 -72,-148 0,-148 C72,-148 132,-112 108,-16 C113,20 110,54 104,84 L-104,84 C-110,54 -113,20 -108,-16Z", c); else H?.back?.(g, c, h.tie ?? "#e2453c"); }); g.restore();
};
/** two streams down the cheeks. No flying drops beside the head */
const tears = (g: G, xl: number, xr: number, ey: number) => { for (const [x, s] of [[xl, -1], [xr, 1]] as const) { const a = x + s * 9, y = ey + 19; cel(g, `M${a - 9},${y} C${a - 12},${y + 26} ${a - 13},${y + 46} ${a - 14 - s * 2},${y + 64} Q${a - s * 2},${y + 78} ${a + 14 - s * 2},${y + 64} C${a + 13},${y + 46} ${a + 12},${y + 26} ${a + 9},${y}Z`, "#8fdcf5", { sh: "#5fb8e0", dx: 4, dy: 2, ol: 6 }); } };
/** the same eyes, brows and mouth for animals and things: 0,0 = between the eyes, eyes 40 away from it, mouth 62 below */
export const face = (g: G, x: number, y: number, k: number, ex: Ex, o: { gap?: number; skin?: string; my?: number; mk?: number; mx?: number; brow?: string | null; bw?: number; lash?: boolean; blush?: boolean; mouth?: boolean; look?: number; up?: number; blink?: number; eye?: number } = {}) => at(g, x, y, 0, k, () => {
  const e = EX[ex]; if (!e) throw new Error("no face called " + ex); const q = o.gap ?? 40, skin = o.skin ?? "#ffffff", z = o.eye ?? 1, lx = o.look ?? 0, lu = o.up ?? (ex === "think" ? 0.8 : 0), bl = o.blink ?? 0;
  if (o.blush) for (const s of [-1, 1]) S(g, ell(s * (q + 24), 40, 17, 11), "rgba(255,146,152,.78)", 0);
  if (o.mouth !== false) mouth(g, e[2], o.mx ?? 0, o.my ?? 62, o.mk ?? 1, null, skin);
  for (const s of [-1, 1]) { const kind = e[0][s < 0 ? 0 : 1]; eye(g, kind, s * q, 0, 25 * z, 27.5 * z, s, lx, lu, skin, bl, dk(skin));
    if (o.lash && kind !== "happy" && kind !== "squeeze" && kind !== "closed") L(g, `M${s * (q + 17 * z)},${-20 * z} L${s * (q + 27 * z)},${-31 * z} M${s * (q + 24 * z)},${-9 * z} L${s * (q + 37 * z)},${-16 * z}`, 6.5);
    if (o.brow !== null) { const [a, b] = e[1], up = s > 0 && RAISE.has(ex) ? -7 : 0, y0 = -42 - (z - 1) * 28; L(g, `M${s * (q - 18)},${y0 + a + up} Q${s * (q + 4)},${y0 + (a + b) / 2 - 7 + up} ${s * (q + 24)},${y0 + b + up + 2}`, o.bw ?? 10.5, o.brow ?? INK); } }
  if (ex === "cry") tears(g, -q, q, 0);
});
const MASKCOL: Record<string, string> = { plain: "#f6f0e6", caveman: "#c98f5e" };
export const drawHead = (g: G, h: HeadLook, f: FaceOpt) => {
  const paper = h.mask === "plain" || h.mask === "caveman"; spy(g, 0, 4, 118, 2);
  // a wrong word must say its own name instead of crashing somewhere deep
  if (f.ex && !EX[f.ex]) throw new Error("no face called " + f.ex); if (h.hair && h.hair !== "none" && !(h.hair in HAIR)) throw new Error("no hair called " + h.hair); if (h.hat && !HATS[h.hat]) throw new Error("no hat called " + h.hat);
  const skin = h.skin ?? SKIN.fair, shape = h.shape ?? "egg", d = headPath(shape), ex = EX[f.ex ?? "calm"], turn = clamp(f.turn ?? 0, -1, 1), kid = shape === "kid", T = h.hat ? HATS[h.hat] : undefined, H = h.hair ? HAIR[h.hair] : undefined;
  const hc = h.hairCol ?? "#5a3826", bc = h.browCol ?? (h.hair === "bowl" || h.hair === "bob" || h.hair === "tuft" ? mix(hc, INK, 0.6) : luma(hc) > 0.72 ? mix(hc, "#8a7a86", 0.35) : luma(hc) < 0.2 ? hc : mix(hc, INK, 0.25)), hole = T ? HOLE[h.hat as string] ?? 1 : 1, ky = headSize(shape).top / 112;
  const covered = !T && COVER.has(h.hair as string), ear = (s: number) => { const x = s * 103 + (turn * s < 0 ? -s * 30 * Math.abs(turn) : -s * 16 * Math.abs(turn)), y = kid ? 14 : 4; cel(g, ell(x, y, 17, 22), skinDk(skin), { ol: 7.5, dx: 4, dy: 2 }); if (h.earring) { dot(g, x, y + 29, 10.5); dot(g, x, y + 29, 6.5, h.earring); } };
  if (h.ears !== false && !T?.full && !covered) { ear(-1); ear(1); }
  cel(g, d, skin, { sh: skinDk(skin), dx: 15, dy: 5 });
  // everything on the face slides with the turn
  const fx = turn * 27, far = 1 - 0.2 * Math.abs(turn), ey = kid ? 8 : -3, rx = kid ? 27 : 25, ry = kid ? 30 : 27.5, eg = 40;
  const xl = fx - eg * (turn < 0 ? far : 1), xr = fx + eg * (turn > 0 ? far : 1), ny = (kid ? 34 : 26) + (h.specs === "half" ? 8 : 0), my = (kid ? 60 : 61) + (shape === "long" ? 6 : 0) + (h.nose === "long" || h.nose === "round" || h.nose === "red" ? 5 : 0);
  at(g, 0, hole < 1 ? 6 : 0, 0, hole, () => {
    clip(g, d, () => {
      if (h.blush) for (const x of [xl - 22, xr + 22]) S(g, ell(x, ey + 41, 17, 11), "rgba(255,110,110,.38)", 0);
      if (h.freckles) for (const x of [xl - 18, xr + 18]) for (const [a, b] of [[-9, 0], [0, 7], [9, -1]]) dot(g, x + a, ey + 39 + b, 3.4, mul(skin, [0.8, 0.62, 0.5]));
      if (h.old) { L(g, `M${xl - 27},${ey + 36} Q${xl - 4},${ey + 45} ${xl + 16},${ey + 36} M${xr + 27},${ey + 36} Q${xr + 4},${ey + 45} ${xr - 16},${ey + 36}`, 5, mul(skin, [0.82, 0.68, 0.6])); }
      if (h.mask === "bandit") S(g, `M-120,${ey - 34} Q0,${ey - 50} 120,${ey - 34} L120,${ey + 36} Q60,${ey + 44} ${fx},${ey + 22} Q-60,${ey + 44} -120,${ey + 36}Z`, h.maskCol ?? "#33304a", 7);
    });
    if (paper) { // a mask on a rubber band: the real skin, the ears and the hair are seen around it
      const mc = h.maskCol ?? MASKCOL[h.mask as string]; clip(g, d, () => { const e = "M-130,-20 L-80,-12 M130,-20 L80,-12"; L(g, e, 14); L(g, e, 6, "#ffffff"); }); cel(g, "M-80,-58 C-54,-84 54,-84 80,-58 C97,-10 91,46 58,80 Q0,108 -58,80 C-91,46 -97,-10 -80,-58Z", mc, { dx: 10, dy: 5, ol: 7.5 });
      if (h.mask === "caveman") cel(g, "M-91,6 C-74,28 -60,40 -46,48 Q0,36 46,48 C60,40 74,28 91,6 C100,46 88,78 70,96 L56,86 L46,112 L27,99 L14,124 L0,105 L-14,124 L-27,99 L-46,112 L-56,86 L-70,96 C-88,78 -100,46 -91,6Z", h.beardCol ?? "#6a4226", { dx: 9, dy: 4, ol: 7.5 });
    }
    if (h.scar) L(g, `M${xr + 26},${ey + 30} L${xr + 6},${ey + 58} M${xr + 6},${ey + 38} L${xr + 24},${ey + 50}`, 5, "#b0524a");
    if (h.beard) at(g, fx * 0.35, h.beard === "goatee" || h.beard === "point" ? 9 : 0, 0, 1, () => BEARD[h.beard!](g, h.beardCol ?? hc));
    const tip = h.beard === "goatee" || h.beard === "point"; const onBeard = h.beard && ["full", "trim", "long", "braid"].includes(h.beard) ? h.beardCol ?? hc : null, ms = f.talk ? 1 : 1;
    const mk = f.talk !== undefined && f.talk > 0.15 ? "talk" : ex[2], mz = ms * (mk === "laugh" ? (kid ? 0.72 : h.mous ? 0.78 : 0.84) : (tip ? 0.76 : 1) * (kid ? 0.92 : h.mous ? 0.86 : 1)), m0 = my + (tip ? (h.mous ? 9 : -3) : h.mous ? (h.mous === "walrus" ? 17 : 13) : onBeard ? 4 : 0);
    if (h.mask !== "surgeon" && !f.noMouth) mouth(g, mk, fx * 1.12, Math.min(m0, headSize(shape).chin - 11 - (LOW[mk] ?? 0) * mz), mz, onBeard, skin);
    if (h.mous) at(g, fx * 1.12, (kid ? 46 : 41) + (shape === "long" ? 5 : 0), 0, 1, () => MOUS[h.mous!](g, h.beardCol ?? hc));
    const lx = f.look ?? 0, lu = f.up ?? (f.ex === "think" ? 0.8 : 0), bl = f.blink ?? 0;
    eye(g, ex[0][0], xl, ey, rx * (turn < 0 ? far : 1), ry, -1, lx + turn * 0.4, lu, skin, bl); eye(g, ex[0][1], xr, ey, rx * (turn > 0 ? far : 1), ry, 1, lx + turn * 0.4, lu, skin, bl);
    if (h.lash) for (const [x, s, k] of [[xl, -1, ex[0][0]], [xr, 1, ex[0][1]]] as const) if (!((k === "happy" || k === "squeeze" || k === "closed") || (f.blink ?? 0) >= 0.75)) L(g, `M${x + s * 17},${ey - 23} L${x + s * 27},${ey - 34} M${x + s * 24},${ey - 12} L${x + s * 37},${ey - 19}`, 6.5);
    if (f.ex === "cry") tears(g, xl, xr, ey);
    if (h.mask === "surgeon") cel(g, `M${-78 + fx},22 Q${fx},4 ${78 + fx},22 Q${84 + fx},92 ${fx},104 Q${-84 + fx},92 ${-78 + fx},22Z`, h.maskCol ?? "#a9dcec", { ol: 7.5 });
    if (h.mask !== "surgeon") nose(g, h.nose ?? "u", fx * 1.3, ny, paper ? h.maskCol ?? MASKCOL[h.mask as string] : skin);
    if (h.lens) for (const x of [xl, xr]) { S(g, ell(x, ey, 34, 34), h.lens, 0); L(g, `M${x - 20},${ey - 8} Q${x - 15},${ey - 21} ${x - 3},${ey - 24}`, 6, "rgba(255,255,255,.85)"); }
    if (h.specs) specs(g, h.specs, xl, xr, ey, h.specCol ?? (h.specs === "gold" ? "#ffc52e" : undefined));
    if (h.bindi) dot(g, fx, ey - 44, 6.5, h.bindi);
  });
  // hair, then brows (always readable), then the hat
  /** curls under a cap: only whole round curls below its edge */
  const puff = T && !T.full && T.cut > -400 && ["curly", "afro", "perm"].includes(h.hair as string);
  if (puff) lobes(g, [-1, 1].flatMap((s) => [[s * 105, T.cut + 8, 24], [s * 102, T.cut + 36, 18]] as [number, number, number][]), hc);
  else if (H?.front && !T?.full) { g.save(); if (T) { g.beginPath(); g.rect(-260, T.cut, 520, 700); g.clip(); } g.scale(1, ky); H.front(g, hc, h.tie ?? "#e2453c"); g.restore(); }
  if (covered && h.earring) for (const e of [-1, 1]) { const x = e * 104, y = (kid ? 14 : 4) + 40; dot(g, x, y, 11); dot(g, x, y, 7, h.earring); }
  if (h.mask === "caveman") cel(g, "M-94,-30 L-106,-60 L-86,-62 L-88,-88 L-64,-78 L-50,-102 L-32,-82 L-14,-106 L2,-82 L22,-106 L36,-82 L56,-100 L64,-76 L88,-86 L86,-60 L106,-56 L94,-30 C82,-52 68,-46 58,-58 C44,-44 30,-60 18,-52 C6,-44 -8,-60 -20,-52 C-34,-44 -46,-60 -58,-52 C-70,-46 -84,-52 -94,-30Z", h.beardCol ?? "#6a4226", { dx: 9, dy: 5, ol: 7.5 });
  const browY = (T?.brow ?? 0) + ey - 42, bw = h.brow === "bushy" ? 18 : h.brow === "thick" ? 14 : h.brow === "thin" ? 7 : 10.5;
  if (h.specs !== "sun") at(g, 0, hole < 1 ? 6 : 0, 0, hole, () => { for (const [x, s] of [[xl, -1], [xr, 1]] as const) { if (h.specs === "patch" && s < 0) continue; const [i, o] = ex[1], up = s > 0 && RAISE.has(f.ex ?? "") ? -7 : 0, a = `M${x - s * 18},${browY + i + up} Q${x + s * 4},${browY + (i + o) / 2 - 7 + up} ${x + s * 24},${browY + o + up + 2}`; if (bw > 12) { L(g, a, bw + 8); } L(g, a, bw, bc); } });
  if (h.flower) { const y = -78; lobes(g, [[-92, y - 15, 13], [-78, y - 3, 13], [-83, y + 13, 13], [-101, y + 13, 13], [-106, y - 4, 13]], h.flower, 6); dot(g, -92, y + 1, 9, "#ffc52e"); }
  // the bandage lies over hair and ears, its ends go up under the hat
  if (h.wrap) { const top = T ? "M-116,-76 " : "M-116,-76 C-100,-146 100,-146 116,-76 ", w = (T ? top + "C-121,10 -92,124 0,131 C92,124 121,10 116,-76 L84,-76 C93,10 66,100 0,103 C-66,100 -93,10 -84,-76Z" : "M-117,-20 C-120,-160 120,-160 117,-20 C117,40 86,125 0,131 C-86,125 -117,40 -117,-20Z M-84,-20 C-88,40 -62,100 0,103 C62,100 88,40 84,-20 C84,-122 -84,-122 -84,-20Z");
    if (!T) for (const q of [-1, 1]) cel(g, `M0,-124 C${q * 20},-168 ${q * 74},-178 ${q * 70},-146 C${q * 68},-122 ${q * 26},-114 0,-124Z`, h.wrap, { ol: 8, dx: 4 });
    if (T) cel(g, w, h.wrap, { dx: 9, dy: 3, ol: 8 }); else { const e = new Path2D(w); g.save(); g.lineJoin = "round"; g.lineWidth = 16 * pen(g); g.strokeStyle = INK; g.stroke(e); g.fillStyle = h.wrap; g.fill(e, "evenodd"); g.restore(); dot(g, 0, -122, 15); dot(g, 0, -122, 9, h.wrap); }
    for (const q of [-1, 1]) L(g, `M${q * 100},-34 C${q * 106},20 ${q * 80},92 ${q * 26},117`, 5, "#c9bfd6"); }
  if (T) at(g, 0, 0, 0, [1, T.full ? 1 : ky], () => T.front(g, ...hatC(h)));
  if (h.headset) { L(g, "M-104,-6 C-120,-150 120,-150 104,-6", 20); L(g, "M-104,-6 C-120,-150 120,-150 104,-6", 9, "#e9eef3"); if (h.boom !== false) { L(g, "M-104,22 C-103,50 -88,64 -64,64", 8); dot(g, -62, 64, 10); } both(g, () => cel(g, rr(90, -28, 30, 58, 14), h.headset!, { dx: 5, ol: 7.5 })); }
};
export const _rad = rad;
