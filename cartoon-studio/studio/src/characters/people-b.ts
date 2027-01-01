// People of our later films.
import { Look } from "./body";
import { Person, L, group, R, B, Y, A, GR, TE, V, PK, O, N, BR, CR, W, K, GY, DB, SK, WN, h1, h2, h3, h4, h5, h6, h7, s0, s1, s2, s3, s4 } from "./people-a";
export const PEOPLE_B: Person[] = [];
let add = group(PEOPLE_B, "shark");

// ---------------- The 392 year old shark
add("diver", "Deep diver", L("man", { hat: "diver", hair: "none", mous: "walrus", hairCol: h7, skin: s1 }, "diver", "#e0a030", { glove: BR, shoes: "boot", shoe: DB }), { ex: "happy", arms: ["wave", "raise:flash:38"] });
add("prince", "Mughal prince", L("slim", { hat: "pagri", hatCol: R, hatCol2: Y, hair: "side", hairCol: h2, mous: "handlebar", skin: s2, earring: "#ffc52e" }, "sherwani", "#fffaf0", { c2: GR, pants: O, shoes: "point", shoe: Y, belt: GR, extra: ["pearls", "waist:#2fa56a"] }), { ex: "smug", arms: ["back", "raise:flowers:8"] });
add("court0", "Court man, surprised", L("man", { hat: "turban", hatCol: Y, hatCol2: B, hair: "crew", hairCol: h2, skin: s3 }, "kurta", B, { c2: Y, pants: CR, shoes: "point", shoe: R, extra: ["waist:#fffaf0"] }), { ex: "shock", arms: ["mouth", "point"] });
add("court1", "Court man, moustache", L("stout", { hat: "turban", hatCol: TE, hatCol2: Y, hair: "crew", hairCol: h1, mous: "handlebar", skin: s2 }, "sherwani", A, { c2: TE, pants: CR, shoes: "point", shoe: R, extra: ["waist:#fffaf0"] }), { ex: "think", arms: ["fold", "chin"] });
add("court2", "Court man, namaste", L("slim", { hat: "turban", hatCol: "#ff8a5a", hatCol2: V, hair: "crew", hairCol: h2, beard: "trim", skin: s3 }, "kurta", V, { c2: "#ff8a5a", pants: CR, shoes: "point", shoe: R, extra: ["waist:#fffaf0"] }), { ex: "calm", arms: ["pray", "pray"] });

// ---------------- The stepwell on the 100 rupee note
add = group(PEOPLE_B, "stepwell");
add("queen", "Queen of the stepwell", L("woman", { hat: "mukut", hair: "long", hairCol: h2, bindi: "#e2453c", lash: true, blush: true, earring: "#ffc52e", skin: s2 }, "sari", "#d8347a", { c2: Y, extra: ["necklace"], shoes: "sandal", shoe: Y }), { ex: "proud", arms: ["hip", "point"] });
const dhoti = (o: Partial<Look> = {}): Partial<Look> => ({ legs: "wide", pants: CR, sleeve: "roll", shoes: "sandal", shoe: BR, ...o });
add("mason0", "Stone mason, chisel", L("man", { hat: "turban", hatCol: O, hatCol2: CR, hair: "crew", hairCol: h2, skin: s3 }, "kurta", CR, dhoti({ c2: TE, extra: ["waist:#2fa58a"] })), { ex: "focus", arms: ["hold:chisel:150", "raise:hammer:-20"] });
add("mason1", "Stone mason, big", L("stout", { hat: "turban", hatCol: TE, hatCol2: CR, hair: "crew", hairCol: h2, mous: "handlebar", skin: s2 }, "kurta", A, dhoti({ c2: R, extra: ["waist:#c8322c"] })), { ex: "proud", arms: ["carry", "carry:crate"] });
add("mason2", "Stone mason, bucket", L("slim", { hat: "turban", hatCol: Y, hatCol2: R, hair: "crew", hairCol: h2, skin: s4 }, "tunic", SK, dhoti({ c2: O })), { ex: "whistle", arms: ["side:bucket", "hip"] });
add("mason3", "Stone mason, old", L("old", { hat: "turban", hatCol: R, hatCol2: CR, hair: "crew", hairCol: h6, beard: "full", mous: "chevron", old: true, skin: s2 }, "kurta", "#f4efe2", dhoti({ c2: B, extra: ["waist:#3f8fdc"] })), { ex: "squint", arms: ["chin", "pole:staff"] });
const saf = (o: Partial<Look> = {}): Partial<Look> => ({ extra: ["single", "pockets", "strap"], belt: DB, c2: BR, pants: "#a88a58", legs: "breeches", sock: "#c9a878", shoes: "boot", shoe: DB, ...o });
add("expl0", "Explorer, lantern", L("man", { hat: "pith", hatCol: "#f6e6c0", hair: "crew", hairCol: h1, beard: "full", mous: "chevron" }, "uniform", "#d9bd84", saf()), { ex: "focus", look: 0.7, arms: ["hip", "raise:lantern"] });
add("expl1", "Explorer, map", L("stout", { hat: "pith", hatCol: "#f6e6c0", hair: "crew", hairCol: h4, mous: "walrus", nose: "round", blush: true }, "uniform", "#d9bd84", saf()), { ex: "star", arms: ["pointup", "hold:map"] });
add("dig", "Digger", L("strong", { hat: "hard", hair: "crew", hairCol: h2, mous: "chevron", skin: s3 }, "tee", B, { c2: W, pants: "#c9a06a", shoes: "boot", shoe: DB }), { ex: "grin", arms: ["hip", "pole:shovel"] });

// ---------------- The city that was lifted (1857)
add = group(PEOPLE_B, "chicago");
add("lady", "Lady 1857", L("woman", { hat: "bonnet", hatCol: Y, hatCol2: "#d8347a", hair: "victorian", hairCol: h1, lash: true, blush: true }, "dress", "#d8347a", { c2: W, skirt: "bell", extra: ["lace"] }), { ex: "smile", arms: ["hip", { g: "raise", item: "parasol", dx: 40, dy: 10, ir: 16 }] });
add("keeper", "Shopkeeper", L("stout", { hair: "comb", hairCol: h1, mous: "walrus", nose: "round", skin: s1, blush: true }, "apron", "#fff8ea", { shirt: "#cfe0f0", bow: GR, pants: "#3b4256" }), { ex: "happy", arms: ["hip", "raise:cup"] });
add("gent0", "Gentleman, blue", L("man", { hat: "topper", hatCol: "#3b3f52", hatCol2: R, hair: "side", hairCol: h1, mous: "chevron" }, "coat", "#3f5fa8", { c2: Y, shirt: W, tie: R, pants: "#c9a06a" }), { ex: "proud", arms: ["back", "side:cane"] });
add("gent1", "Gentleman, newspaper", L("stout", { hat: "topper", hatCol: "#3b3f52", hatCol2: Y, hair: "side", hairCol: h1, beard: "chops", skin: s1 }, "coat", V, { c2: Y, shirt: W, tie: Y, pants: "#c9a06a" }), { ex: "focus", up: -0.6, arms: ["book", "book:news"] });
add("gent2", "Gentleman, greeting", L("slim", { hat: "bowler", hatCol: "#3b3f52", hair: "side", hairCol: h1, mous: "thin", skin: s2 }, "coat", "#2f8a6a", { c2: Y, shirt: W, bow: W, pants: "#c9a06a" }), { ex: "happy", tilt: 6, arms: ["hat", "hip"] });
const jack = (o: Partial<Look> = {}): Partial<Look> => ({ pants: "#4a5a78", shoes: "boot", shoe: DB, sleeve: "roll", ...o });
add("crew0", "Jack crew, whistle", L("man", { hat: "flat", hatCol: "#5a6a8a", hair: "crew", hairCol: h1 }, "vest", BR, jack({ shirt: R, c2: Y })), { ex: "whistle", arms: ["skyward", "lips:whistle"] });
add("crew1", "Jack crew, wrench", L("strong", { hair: "side", hairCol: h4, mous: "chevron", skin: s1 }, "overalls", "#4a6a9a", jack({ shirt: B, c2: Y, pants: "#4a6a9a" })), { ex: "grin", arms: ["hip", "raise:wrench:14"] });
add("crew2", "Jack crew, pushing up", L("man", { hat: "flat", hatCol: "#6b4a6a", hair: "crew", hairCol: h2, skin: s2 }, "shirt", A, jack()), { ex: "pained", legs: "wide", arms: ["high", "high"] });
add("crew3", "Jack crew, tired", L("slim", { hat: "flat", hatCol: BR, hair: "crew", hairCol: h1, freckles: true, skin: s0 }, "overalls", "#6a5a4a", jack({ shirt: GR, pants: "#6a5a4a", c2: Y })), { ex: "tired", arms: ["brow", "hip"] });
add("crew4", "Jack crew, thumbs up", L("stout", { hat: "beanie", hatCol: "#c8553f", hair: "crew", hairCol: h7, beard: "full", skin: s1 }, "vest", "#4a5a78", jack({ shirt: "#ff9a5a", c2: Y })), { ex: "laugh", arms: ["thumb", "side:sledge"] });
add("boss", "Building boss", L("stout", { hat: "topper", hatCol: "#3b3f52", hatCol2: Y, hair: "side", hairCol: h4, beard: "full", mous: "chevron", skin: s1 }, "coat", "#3b4a78", { c2: Y, shirt: W, bow: R, pants: "#c9a06a" }), { ex: "shout", arms: ["hip", "lips:horn"] });

// ---------------- The Mars rover
add = group(PEOPLE_B, "mars");
const ctrl = (o: Partial<Look> = {}): Partial<Look> => ({ c2: W, sleeve: "short", pants: "#3b4256", extra: ["lanyard:#ffffff"], ...o });
add("team0", "Rover team, crying", L("woman", { hair: "bob", hairCol: h1, boom: false, headset: "#e2453c", lash: true }, "shirt", R, ctrl()), { ex: "cry", arms: ["mouth", "heart"] });
add("team1", "Rover team, tablet", L("man", { hair: "side", hairCol: h2, headset: "#3f8fdc", specs: "square", skin: s1 }, "shirt", B, ctrl({ tie: Y })), { ex: "focus", arms: ["ear", "hold:tablet"] });
add("team2", "Rover team, shocked", L("lady", { hair: "wavy", hairCol: h3, boom: false, headset: "#8c5ab8", lash: true, blush: true }, "shirt", A, ctrl({ legs: "skirt", skirt: "knee", pants: "#3b4256", shoes: "heel", shoe: K, sock: s0 })), { ex: "shock", arms: ["face", "face"] });
add("team3", "Rover team, coffee", L("stout", { hair: "curly", hairCol: h4, headset: "#ffc52e", specs: "round", beard: "trim", skin: s1 }, "shirt", GR, ctrl()), { ex: "calm", arms: ["rest", "hold:mug"] });
add("team4", "Rover team, cheering", L("woman", { hair: "perm", hairCol: h2, headset: "#ffffff", lash: true, skin: s4 }, "shirt", V, ctrl()), { ex: "laugh", arms: ["cheer", "cheer"] });
add("reporter", "Reporter", L("man", { hair: "quiff", hairCol: h1, specs: "square", skin: s1 }, "suit", B, { shirt: W, tie: Y, pants: "#3b4256" }), { ex: "talk", arms: ["point", "lips:mic:18"] });

// ---------------- The slowest experiment
add = group(PEOPLE_B, "pitch");
const kp = (o: Partial<Look> = {}): Partial<Look> => ({ c2: Y, shirt: W, tie: B, pants: "#3b4256", ...o });
add("keeper0", "Pitch keeper, young", L("man", { hair: "side", hairCol: "#6a4028", specs: "round", skin: s1 }, "vest", R, kp()), { ex: "grin", arms: ["hip", "raise:watch"] });
add("keeper1", "Pitch keeper, older", L("man", { hair: "side", hairCol: h5, mous: "chevron", specs: "round", skin: s1 }, "vest", R, kp()), { ex: "think", arms: ["fold", "chin"] });
add("keeper2", "Pitch keeper, old", L("old", { hair: "comb", hairCol: h6, mous: "walrus", specs: "round", old: true, skin: s1 }, "vest", R, kp()), { ex: "smile", arms: ["side:stick", "raise:cup"] });
add("prof", "Professor 1927", L("slim", { hair: "slick", hairCol: h2, mous: "handlebar" }, "suit", BR, { shirt: W, bow: GR, pants: "#3b4256" }), { ex: "proud", arms: ["pointup", "hold:flask"] });

// ---------------- Otis and the safe lift
add = group(PEOPLE_B, "otis");
add("otis", "Otis", L("man", { hat: "topper", hatCol: "#3b3650", hatCol2: "#d04a38", hair: "side", hairCol: h1, mous: "handlebar" }, "coat", "#2f8268", { c2: Y, shirt: W, tie: R, pants: "#9a7748" }), { ex: "grin", arms: ["high", "hip"] });
add("boss", "Hoist boss", L("stout", { hat: "bowler", hair: "crew", hairCol: h2, beard: "full", mous: "chevron", brow: "bushy", skin: s1 }, "vest", BR, { c2: Y, shirt: "#cfe0f0", sleeve: "roll", pants: K }), { ex: "stern", arms: ["hip", "raise:axe:18"] });
add("worker", "Unlucky worker", L("slim", { hat: "flat", hatCol: GY, hair: "crew", hairCol: h4, freckles: true }, "overalls", "#4a6ab0", { shirt: "#f2c14e", c2: Y, pants: "#4a6ab0", shoes: "boot", shoe: DB }), { ex: "scared", legs: "in", arms: ["face", "face"] });
add("lady", "Shopper 1857", L("lady", { hat: "bonnet", hatCol: SK, hatCol2: V, hair: "victorian", hairCol: h3, lash: true, blush: true }, "dress", V, { c2: Y, skirt: "bell", extra: ["lace"] }), { ex: "happy", arms: ["wave", "hold:bag"] });

// ---------------- Violet and the three ships
add = group(PEOPLE_B, "violet");
add("violet", "Violet", L("woman", { hair: "bun", hairCol: h4, lash: true, blush: true }, "dress", "#a565d6", { c2: W, skirt: "a", extra: ["lace"], shoe: K, sock: W }), { ex: "smile", arms: ["side:case", "wave"] });
add("violetnurse", "Violet, nurse", L("woman", { hat: "nurse", hair: "bun", hairCol: h4, lash: true, blush: true }, "dress", "#fbf8f0", { c2: R, belt: R, skirt: "a", extra: ["high"], shoe: W, sock: W }), { ex: "focus", arms: ["heart", "raise:lantern"] });
add("violetold", "Violet, older", L("granny", { hair: "bun", hairCol: h5, specs: "half", old: true, lash: true, blush: true }, "dress", "#a565d6", { c2: W, skirt: "a", extra: ["high", "pearls"], shoe: K, sock: W }), { ex: "wink", arms: ["pointup", "hold:cup"] });
add("officer", "Ship's officer", L("man", { hat: "peaked", hatCol: N, hatCol2: Y, hair: "crew", hairCol: h1, beard: "trim", skin: s1 }, "uniform", N, { c2: Y, extra: ["stripes", "double"], pants: "#2b3558" }), { ex: "stern", arms: ["back", "salute"] });
add("mother", "Mother with baby", L("woman", { hair: "bob", hairCol: h2, lash: true, skin: s1 }, "dress", TE, { c2: W, skirt: "a", extra: ["square"], shoe: K, sock: W }), { ex: "happy", tilt: 6, arms: ["cradle", "cradle:baby"] });
add("man0", "Dock man, rope", L("strong", { hat: "flat", hatCol: "#5a6a8a", hair: "crew", hairCol: h1, beard: "stubble", skin: s1 }, "sweater", "#3f6fb5", { c2: W, pants: "#3b3f52", shoes: "boot", shoe: DB }), { ex: "squint", arms: ["hip", "hold:rope"] });
add("man1", "Dock man, trunk", L("stout", { hat: "flat", hatCol: BR, hair: "crew", hairCol: h4, mous: "walrus", nose: "round" }, "vest", WN, { c2: Y, shirt: CR, sleeve: "roll", pants: "#3b3f52" }), { ex: "pained", arms: ["low:trunk", "hip"] });
add("man2", "Dock man, waving", L("slim", { hat: "flat", hatCol: "#6b4a6a", hair: "crew", hairCol: h2, skin: s3 }, "overalls", "#5d7a3a", { shirt: CR, c2: Y, pants: "#5d7a3a", shoes: "boot", shoe: DB }), { ex: "laugh", arms: ["high", "hip"] });

// ---------------- The skyscraper that could fall
add = group(PEOPLE_B, "citicorp");
add("engineer", "Building engineer", L("man", { hair: "side", hairCol: h7, specs: "square" }, "shirt", "#8fb8e0", { tie: R, sleeve: "roll", pants: "#3b4256" }), { ex: "think", arms: ["chin", "hold:plan"] });
add("student", "Student", L("woman", { hair: "afro", hairCol: h1, lash: true, skin: s3 }, "hoodie", O, { c2: W, pants: "#3f5a9a", shoes: "sneaker", shoe: W }), { ex: "think", arms: ["pointup", "hold:book"] });
add("cop", "Policeman", L("strong", { hat: "peaked", hatCol: N, hatCol2: Y, hair: "crew", hairCol: h1, mous: "chevron", skin: s1 }, "uniform", N, { c2: Y, extra: ["single", "pockets", "badge:#ffc52e"], pants: "#2b3558", belt: K }), { ex: "shout", arms: ["stop", "hip"] });
add("city", "City man", L("man", { hair: "comb", hairCol: h2, specs: "half" }, "suit", "#6b5a8a", { shirt: W, tie: Y, pants: "#4a4060" }), { ex: "talk", arms: ["pocket", "ear:oldphone"] });
add("welder", "Welder", L("strong", { hat: "weld", hair: "crew", hairCol: h1, beard: "stubble", skin: s1 }, "jump", O, { c2: "#b9601c", glove: BR, pants: O, shoes: "boot", shoe: DB }), { ex: "focus", arms: ["hip", "raise:weldgun"] });

// ---------------- The bridge and the spit
add = group(PEOPLE_B, "howrah");
add("kol0", "Kolkata man, kurta", L("stout", { hair: "side", hairCol: h2, mous: "handlebar", skin: s2 }, "kurta", "#e2653c", { c2: Y, legs: "wide", pants: "#fbf8f0", shoes: "sandal", shoe: BR }), { ex: "smug", arms: ["hip", "thumb"] });
add("kol1", "Kolkata lady, pink sari", L("woman", { hair: "bun", hairCol: h2, bindi: "#e2453c", lash: true, earring: "#ffc52e", skin: s3 }, "sari", "#d8347a", { c2: Y, extra: ["necklace"], shoes: "sandal", shoe: Y }), { ex: "happy", arms: ["wave", "hold:basket"] });
add("kol2", "Kolkata man, newspaper", L("slim", { hair: "side", hairCol: h2, specs: "round", skin: s3 }, "shirt", TE, { pants: "#3b3f52" }), { ex: "think", up: -0.7, arms: ["book", "book:news"] });
add("kol3", "Kolkata lady, purple sari", L("plump", { hair: "sidebun", hairCol: h2, bindi: "#e2453c", lash: true, specs: "half", skin: s2 }, "sari", V, { c2: "#ff9a5a", extra: ["necklace"], shoes: "sandal", shoe: BR }), { ex: "stern", arms: ["hip", "hip"] });
add("kol4", "Kolkata man, office", L("man", { hair: "slick", hairCol: h2, mous: "chevron", skin: s2 }, "shirt", "#8fc4e8", { tie: R, sleeve: "short", pants: "#3b3f52" }), { ex: "smile", arms: ["side:case", { g: "raise", item: "umbrella", dx: 40, dy: 10, ir: 14 }] });
add("kol5", "Kolkata lady, namaste", L("woman", { hair: "long", hairCol: h2, bindi: "#e2453c", lash: true, blush: true, skin: s2 }, "sari", "#e0a030", { c2: R, extra: ["necklace"], shoes: "sandal", shoe: BR }), { ex: "calm", arms: ["pray", "pray"] });
add("kol6", "Kolkata man, tea", L("man", { hair: "quiff", hairCol: h2, beard: "trim", skin: s3 }, "kurta", "#f4efe2", { c2: R, pants: "#fbf8f0", shoes: "sandal", shoe: BR }), { ex: "laugh", arms: ["hip", "raise:cup"] });
add("kol7", "Kolkata lady, phone", L("lady", { hair: "long", hairCol: h2, bindi: "#e2453c", lash: true, skin: s2 }, "kurta", GR, { c2: Y, pants: CR, extra: ["scarf:#ffc52e"], shoes: "sandal", shoe: Y }), { ex: "laugh", arms: ["hip", "ear:phoneb"] });
add("work0", "Bridge painter", L("man", { hat: "hard", hatCol: CR, hair: "crew", hairCol: h2, mous: "chevron", skin: s2 }, "jump", O, { c2: "#ffd9a0", pants: O, shoes: "boot", shoe: DB }), { ex: "whistle", arms: ["side:bucket", "raise:brush:-12"] });
add("work1", "Bridge painter, shocked", L("stout", { hat: "hard", hatCol: CR, hair: "crew", hairCol: h2, beard: "stubble", skin: s3 }, "jump", B, { c2: "#bfe0f8", pants: B, shoes: "boot", shoe: DB }), { ex: "shock", arms: ["face", "raise:roller"] });

// ---------------- Hubble's wrong mirror
add = group(PEOPLE_B, "hubble");
add("lab0", "Mirror engineer, ruler", L("man", { hair: "crew", hairCol: h1, specs: "round" }, "lab", W, { tie: R, shirt: W, pants: "#3b4a6a" }), { ex: "squint", arms: ["chin", "raise:ruler"] });
add("lab1", "Mirror engineer, shocked", L("woman", { hair: "bun", hairCol: h2, lash: true, skin: s1 }, "lab", W, { shirt: SK, bow: R, legs: "skirt", pants: "#3b4a6a", shoes: "heel", shoe: K, sock: s1 }), { ex: "shock", arms: ["mouth", "hold:clip"] });
add("lab2", "Mirror engineer, guilty", L("man", { hair: "quiff", hairCol: h3, mous: "chevron", skin: s0 }, "lab", W, { tie: B, shirt: W, pants: "#3b4a6a" }), { ex: "whistle", look: -0.9, up: 0.6, arms: ["back", "back"] });
add("lab3", "Mirror engineer, stern", L("lady", { hair: "sidebun", hairCol: h2, lash: true, specs: "square", skin: s3 }, "lab", W, { shirt: Y, pants: "#3b4a6a" }), { ex: "stern", arms: ["fold", "fold"] });
add("fan0", "Star watcher, man", L("man", { hair: "wild", hairCol: h1, beard: "trim" }, "hoodie", B, { c2: Y, pants: "#3b4a6a", shoes: "sneaker", shoe: R }), { ex: "star", up: 0.8, arms: ["hip", "eye:scope"] });
add("fan1", "Star watcher, lady", L("woman", { hair: "pony", hairCol: h3, tie: GR, lash: true, blush: true, skin: s0 }, "jacket", GR, { shirt: W, c2: Y, pants: "#3b4a6a", shoes: "boot", shoe: "#a8713f" }), { ex: "love", up: 0.8, arms: ["heart", "skyward"] });

// ---------------- Hans, the horse that could count (1904)
add = group(PEOPLE_B, "hans");
add("lady0", "Lady 1904, flower hat", L("woman", { hat: "garden", hair: "victorian", hairCol: h1, lash: true, blush: true }, "dress", "#d8347a", { c2: W, skirt: "a", extra: ["high"] }), { ex: "laugh", arms: ["mouth", "hold:bag"] });
add("lady1", "Lady 1904, parasol", L("lady", { hat: "bonnet", hatCol: "#ffd98a", hatCol2: V, hair: "victorian", hairCol: h4, lash: true, freckles: true }, "dress", V, { c2: Y, skirt: "a", extra: ["high"] }), { ex: "wink", arms: ["hip", { g: "raise", item: "parasol", dx: 40, dy: 10, ir: 16 }] });
add("lady2", "Lady 1904, clapping", L("plump", { hat: "mob", hatCol2: TE, hair: "bun", hairCol: h2, lash: true, skin: s2 }, "dress", TE, { c2: W, skirt: "a", extra: ["high", "pearls"] }), { ex: "star", arms: ["clap", "clap"] });
add("gent0", "Gent 1904, watch", L("man", { hat: "topper", hatCol: "#4a4e68", hatCol2: R, hair: "side", hairCol: h1, mous: "walrus" }, "coat", "#3f6fc8", { c2: Y, shirt: W, tie: R, pants: "#c9a06a" }), { ex: "squint", arms: ["back", "raise:watch"] });
add("gent1", "Gent 1904, monocle", L("slim", { hat: "topper", hatCol: "#4a4e68", hatCol2: Y, hair: "side", hairCol: h1, specs: "monocle", shape: "long", skin: s1 }, "coat", "#c9603a", { c2: Y, shirt: W, tie: Y, pants: "#c9a06a" }), { ex: "think", arms: ["chin", "side:cane"] });
add("gent2", "Gent 1904, amazed", L("stout", { hat: "bowler", hatCol: "#4a4e68", hair: "side", hairCol: h1, mous: "handlebar", skin: s2 }, "coat", "#7a5ab0", { c2: Y, shirt: W, bow: W, pants: "#c9a06a" }), { ex: "shock", arms: ["face", "point"] });
add("ask", "Question man", L("man", { hair: "side", hairCol: h1, mous: "handlebar" }, "suit", "#3f6fc8", { shirt: W, tie: R, pants: "#c9a06a" }), { ex: "talk", arms: ["pointup", { g: "raise", item: "board", dx: 26, ir: 8 }] });
add("worker", "Stable worker", L("strong", { hat: "flat", hatCol: BR, hair: "crew", hairCol: h4, skin: s1 }, "vest", "#6a4630", { c2: Y, shirt: A, sleeve: "roll", pants: "#4a5a78", shoes: "boot", shoe: DB }), { ex: "happy", arms: ["side:bucket", "pole:broom"] });
add("prof", "Professor 1904", L("slim", { hair: "slick", hairCol: h1, specs: "round", mous: "chevron", beard: "goatee" }, "suit", "#4f7fc0", { shirt: W, tie: Y, pants: "#3b4256" }), { ex: "think", arms: ["chin", { g: "hold", item: "open" }] });

// ---------------- Long video: why our Short got stuck
add = group(PEOPLE_B, "long");
add("cook", "Cook", L("stout", { hat: "toque", hair: "crew", hairCol: h1, mous: "chevron", nose: "round", blush: true }, "apron", "#fbf8f0", { shirt: "#d9e6f2", tie: R, pants: "#4a5a78" }), { ex: "grin", arms: ["hip", "raise:cloche"] });
add("prof", "Professor", L("man", { hair: "wild", hairCol: h5, specs: "round", brow: "bushy", mous: "chevron" }, "blazer", "#6a5a9a", { shirt: W, bow: V, pants: "#3b4256" }), { ex: "happy", arms: ["pointup", "hold:book"] });
