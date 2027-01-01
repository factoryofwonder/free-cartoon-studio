# The 502 characters

327 people, 49 animals, and places, machines and things with faces. `CHARACTER_LIST.md` has every number, name and id. Pictures: folder `characters/` of the package, or make them yourself:
```
node tools/characters.mjs list
node tools/characters.mjs sheet out/cast 347,12,230       many on one picture
node tools/characters.mjs png out/cast 347 1200           PNG with a see-through background
```
In a scene: people `k.folk("key", "life/dad", x, z, pose)`; all others `k.toon("key", x, 0, z, 1000, 1140, 0.0008, (c) => beast(c, "animals/cat", 0, 0, 1, { noShadow: true }), { still: "1" })`. The octopus also has a moving version: `k.ink3`.

## A new person = one line (at the end of `src/characters/people-new.ts`, then all old numbers stay)
```ts
add("teaseller", "Tea seller", L("man", { hair: "side", hairCol: h2, mous: "chevron", skin: s3 }, "vest", "#b4552f", { shirt: "#dfe8f0", pants: "#6a5a7a", shoes: "sandal", extra: ["scarf:#e2453c"] }), { ex: "grin", arms: ["side:teapot", "raise:chaiglass"] });
```
Look at it alone and large before it goes into a film. Read `DRAWING.md` first.

**Make a host that only this user has:** choose a build, a hat, a colour that nobody else in the film wears, one thing they always carry, and a name. Check it as a black shape: do you still know who it is?

## The pose
`{ ex, look, up, blink, talk, turn, tilt, lean, legs, arms: [left, right] }`. An arm is `"gesture"`, `"gesture:thing"` or an object `{ g, item, dx, dy, el }`. Use as few numbers as possible: elbow, wrist and grip are found by the engine. `dx` moves the hand to the right of the picture for BOTH arms.

## Names you can use
- **Builds:** man slim stout strong plump old woman lady granny teen kid girl tot
- **Clothes (40):** tee shirt suit blazer lab coat uniform vest overalls apron armour tabard tunic gi (karate) kurta sherwani robe dress sari sweater hoodie jacket jump scrubs space diver wet fur toga hivis doublet frock gown tank fire parka kimono rain santa bare
- **Shoes:** shoe sneaker buckle boot heel sandal bare fin point moon clog. `glove: "#colour"` = gloves; closed suits (space, fire, diver, winter) always get them
- **Extras** (value after `:` = colour): steth medals badge badgeL lanyard sash waist scarf pearls necklace whistle goldkey chaincross strap bag tools tape ribbon shawl collar buttons jabot life ruff stripe rope open fur plain pockets single xbelt high lace square crew hem hanky swing (seat of a swing between two `swingrope`)
- **Gestures (57):** rest out hip wave cheer high point pointup skyward shrug chin hold carry side low pole raise lift belly heart clap clasp back fold pray (namaste) receive give salute face mouth ear nose brow hat stop flex pocket thumb ok peace fly book runf runb; with a thing at the face: eye (telescope) eyes (binoculars) lips (trumpet, whistle); both hands at work: type, write (pen on the paper in the other hand), tool + also (long tool), neck (guitar), aim + pull (bow), waist (big pot on the hip), cradle (baby), guard (boxer)
- **Hands (17):** open stop receive flat rest fist point thumb peace ok pinch rim (coin) nip (nose) write card cup tray
- **Legs:** stand wide walk run sit tip jump kick cross in
- **Things to hold (171):** hammer mallet sledge wrench pick shovel axe saw brush roller screw drill broom mop rake fork bucket trowel scissors torch flash lantern candle flask tube petri syringe magnify scope binos clip tablet plan calc slab book open back news map scroll letter paper pencil quill mic horn camera phone (screen seen) phoneb (back seen) whistle typewriter oldphone walkie clapper bell drum tambour laptop bat bball racket guitar dumbbell skate pad selfie pizza jball tball boxglove scutum helmet wow pipe plunger club lasso baby weldgun choc trumpet shipplan cup mug chaiglass teapot coffeepot beer bottle milk ice pop apple banana lemon bread cake ladle spoon pan pin cloche tray basket flowers umbrella parasol cane stick staff crook bag case trunk sack money shopping swingrope coin cash gift box crate tiffin ballon kite ball teddy yoyo trophy king fishrod fish net sword sabre spear halberd shield round bow longbow (drawn, with arrow) musket pot flag whiteflag sceptre orb wand stopsign board hose wheel valve gear rope chisel ruler sextant watch hour sign mask record remote lunch leash worldmap bubblewrap heartpump
- **Hats:** topper stovepipe bowler fedora flat ball hard miner kettle crown royal liberty tiara cavalier turban pagri bonnet straw baker toque nurse mirror peaked cadet sailor pompom tricorn cocked steel bobby capotain santa bearskin surgeon weld mukut bicorne viking knight coif linen greatcoif crowncoif fire pith mortar beret beanie fez diver bubble scuba hood scarf hijab nun laurel nemes jester cowboy party aviator garden pillbox ranger galea topi matka souwester gele train plague cone ushanka wizard shako mob num bandana
- **Hair:** none side crew slick quiff tuft bowl bald shaved comb wild tonsure curly afro perm mane (with `tie` = two braids) long wavy bob flip bun sidebun pony pigtails victorian wig powder topknot mohawk
- **Moustaches:** chevron handlebar walrus pencil thin droop. **Beards:** full trim long goatee chops chin stubble braid point post. **Glasses:** round square half sun goggles monocle patch gold. **Masks:** bandit surgeon plain caveman (rubber mask over a real head)
- **Faces:** neutral calm smile happy grin laugh proud smug wink bored stern angry shout worry nervous scared shock sad cry tired sleep dizzy think focus evil love star squint talk whistle pained cool
