# The stage: how a scene is written

A film is a list of scenes (`src/shorts/inky/film.ts` is a complete one):
```ts
["This octopus broke", (k, at, u, len) => { ... }]   // starts with the line that begins with these words
```
- The function draws ONE frame. Nothing is remembered from the frame before: every place is computed from the time. So each frame can be made alone, and always looks the same.
- `u` = seconds since the scene started, `len` = its length, `k.t` = seconds of the film. `at("Inky was gone")` = seconds since that line started (negative = not yet), `at("His tank had|small")` = since that word.
- Helpers in `kit/stage/story.ts`: `cl` (keeps a number between 0 and 1), `io` (slow start, slow end), `easeOut`, `mx(a, b, q)` (from a to b), `rnd(i, k)` (always the same random number). Never use `Math.random` or the clock of the computer.

Order in a scene: first the place, then people and things, then the lens (`k.view`), then the words.

## Metres
x to the right, y up, z towards the lens. The floor is y = 0, a grown-up is about 1.8 m.
```ts
k.view([0.5, 2.2, 6.2], [0, 1.7, 0], [0.3, 2.2, 5.8], [0, 1.8, 0], q)   // eye, target -> eye, target; q = 0..1, without it the whole scene
```
In 9:16 the picture is narrow: at 6 m it shows about 2.2 m from left to right. Two people side by side need 7 m or more. Keep the hero between 25 and 45 % of the picture width.
**Words and bodies in 9:16:** the words need the height from 0.62 to 0.75. Aim low (target y about 0.5), then a standing person moves up and the words lie under the feet. Or put the words over the head: `{ y: 0.2 }`.
Options of view: `{ roll: [0, 2], blur: 2, focus: 5, band: 0.4 }` (blur = soft background, focus = sharp distance in metres).

## Places
| Call | Place |
|---|---|
| `k.square({ dusk, cal: false })` | a town square with two doors and a calendar (`cal: false` takes it away; `grow`, `open`, `glow` move the doors; the words on them are in `sets.ts`) |
| `k.kitchen()` | a warm kitchen |
| `k.aqua({ lid, trail })` | the aquarium at night, lid 0 to 1.7, trail = wet spots 0 to 1 |
| `k.drain3()` | a pipe cut open, way = `Pr.PC.getPointAt(0..1)` |
| `k.sea3()` | under the sea |
| `k.theatre3(leave, half)` | a theatre with 100 guests |
| `k.st(top, bottom, "rays" or "dots" or "grid", floor)` | a coloured studio for signs and explanations (px places) |
| `k.room({ wall, floor, win })`, `k.archive()`, `k.clean()` | a room, a wall of books, a white hall (px places, people with `k.who(id, x, y, height in px, pose)`) |
| `k.space()` + `k.earth(x, y, r)`, `k.ball("mars", x, y, r)`, `k.probe(x, y, 0.8)` | space with planets and a spacecraft (px places, the spacecraft in sizes from 0.1 to 1) |
| `k.coast(10, 1.6)` | grass and palms at the sea |

A new place = one function like `buildAqua` in `kit/stage/props3.ts`, used with `this.place("name", build)` in `px3.ts`. Loaded free models have short names (`KN`, `QN`, `NN` in `real.ts`) and are placed with `put(b, kit, "chair", x, y, z, height, turn)`.
Three layers in every picture: something near, the action, a rich background.

## People, animals, things
```ts
k.folk("dad", "life/dad", 0.4, 0, { ex: "shock", arms: ["face", "point"], talk: 0.5 }, { s: 1 })   // key, id, x, z, pose, options (y = jump, the shadow stays down)
k.ink3(x, y, z, height, { ex: "smug", look: 0.8, armsUp: 0.5 }, { key: "inky" })                      // the octopus
k.toon("cat", x, 0, z, 1000, 1140, 0.0008, (c) => beast(c, "animals/cat", 0, 0, 1, { noShadow: true }), { still: "1" })   // any animal or thing of the list
k.pip(x, z, { ex: "wow", arms: [30, 90], look: 1 }, { s: 1, yaw: 0.3 }), k.chef(...)                  // two hosts as real 3D models. They belong to our channel: use them to learn, then make your own
k.put3("glass", Pr.magnifier, [x, y, z], { s: 0.24, r: [0, 0, 0] })                                   // a model from props3.ts
k.signM("sign", [x, y, z], 700, 400, 0.002, (c) => T(c, "OPEN", 0, 0, 160))                          // a board with a drawing
words(k, ["A SMALL GAP"], u)   k.dust(x, z, width, u)   k.confetti(1)   k.blob(x, 0, z, width)         // words, dust (width 2 or more; for one runner add `, 8, 0.4`), confetti, shadow spot
```
- **The key belongs to one person or thing for the whole scene.** Two things with one key are one thing.
- Walking from x0 to x1 (q = 0..1): `k.folk("dad", "life/dad", mx(x0, x1, q), z, { dir: 1 }, { go: line(x0, z, x1, z, q) })` with `import { line } from "../../kit/stage/gait"` (`dir: -1` = to the left). The steps are computed from the distance, so no foot slides. Never move a standing person sideways.
- `look` -1..1 left/right, `up` -1..1. Faces are listed in `CHARACTERS.md`.
- Everybody alive moves a little: breath, blink, eyes. Nobody stands like a doll for more than a second.

## Light
`k.look` is set by the place (`LOOKS3` in `set3.ts`: day, dusk, kitchen, night, sea, hall, stage). An own light: `k.look = { ...LOOKS3.day, sunI: 2 }` after the place. Lamps: `k.lamps3.push({ p: [x, y, z], c: "#ffd9a0", k: 8, d: 7 })`, three at most.

## 16:9
`size: [1920, 1080]` in `film.ts`. Everything else stays. The px places (`k.who`, `k.P`, `k.R`, `k.st`) are px of the picture: (0, 0) top left.

## Sounds
`sounds.json`: `["pop", "first words of a line|word", seconds after it]`. Names: pop whoosh tick ding stamp splat slide wrong clank bubbles splash tada. A new one is one line in `tools/sound.py`. Moods of the tune: bounce drive sneak soft. Two or three effects in ten seconds are enough.
