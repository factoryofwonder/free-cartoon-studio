# Mistakes we really made

Left what went wrong, right the rule that stops it. Read it before every check.

## Work
- Said "checked" after looking at small pictures. The user found broken hands. -> Only what was seen large counts. Say what you did not look at.
- Did more than was asked, removed something that was approved. -> Approved things stay. If a sentence can mean "add" or "remove", ask.
- Started a long render before the pictures were right. -> Type check, pictures, look, fix, small preview, look, final.
- Gave a finishing time after three frames. -> Measure 20 or more, then name a time.
- Trusted a script with wrong facts. -> Sources first, then the voice. A new voice costs the whole timing.
- Kept the old copy of the film beside the fixed one. -> After a fix, replace every copy.
- Repaired one drawing where the shared part was wrong. -> The same fault on three drawings = fix the hand, the hat or the sleeve once, for all.
- Changed a shared part and looked at one person only. -> Look at everybody who uses it.
- Two renders and a browser ate the memory, the computer stopped them. -> One render, in parts.
- An old picture part stayed in the film after a change. -> Render with `new`.
- Wrote a moving number into the script (views, prices). -> Read it again on the day of the voice and on the day of the upload.

## Bodies
- Seven arms on an octopus. -> Count. Octopus 8, spider 8, insect 6, crab 2 claws and 8 legs, hand 4 fingers and a thumb.
- Hands like mittens, thumbs on the wrong side, a finger that grows out of a thumb. -> See `DRAWING.md`, four questions before every pose.
- A thing floats beside the hand. -> The hand closes round it at the place where a real hand would. Look at every grip at 400 %.
- Elbow flips in the middle of a movement. -> Look at the frames between, not only at both ends.
- Hand crosses the face from one pose to the next. -> Lead the arm around the outside.
- Two mouths: a thin moustache or a strap under the nose. -> One mouth, nothing across eyes or mouth.
- **People walked on the spot and slid ("moonwalk").** -> Steps come from the distance. The foot on the floor stays on its place in the world. Look at the feet of every walking scene, 4 frames apart.
- The shadow jumped together with the person. -> The shadow belongs to the floor.
- Somebody hung in the air during a pull. -> Feet stay on the floor unless the story says jump.
- Eyes closed in the moment of a shock. -> No blink in wide-open faces.
- Background people without a movement. -> Small steps, a look, a breath, never all at the same time.
- Faces became pale through light on glass. -> Faces and screens are matt.

## Things
- A ladder, rope or cable ended in the air. -> Follow every line to both ends.
- Two rings lay on each other instead of hanging in each other. -> Build it the way it works.
- Glass that nobody saw. -> It needs a drawn edge and two white lines.
- A key thing that nobody could name after one second. -> Bigger, simpler, own colour. Ask: what else could this be?
- A dumpling looked like a foot, a mask like a real face, a hole like a mouth. -> The same question.
- A lid without a hinge, a door without a frame. -> How does it work?
- Two surfaces at exactly the same height flickered. -> Leave a few millimetres or centimetres between them.
- Wrong size: a cup as big as a head. -> Compare with the hand.
- Straw, stones or lamps in exact rows. -> Shift and turn each one a little (`rnd`).

## Pictures
- Empty floor and a plain wall. -> Three layers: near, action, background. Something small lives in the back.
- Brown clothes in front of brown wood. -> Light in front of dark or dark in front of light.
- The hero was too small or cut by the edge. -> 25 to 45 % of the width, feet and hands inside or clearly outside.
- Words lay on a face, a hand or the joke. -> Look at start, middle and end of each scene with the words on.
- Something to find was behind the title. -> 1.5 to 2 seconds uncovered.
- A camera that pushes in cut off a hat at the end. -> Judge the LAST frame of a move.
- A thing appeared from nothing in one frame. -> It comes in from the side, grows in 4 frames or comes out of dust.
- A light changed three times in a second. -> Big flashes at most every 12 frames: they can hurt people.
- A star or a glitter lay on a face. -> Effects stay behind heads.
- The first frame was quiet. -> Something big moves in frame 0.
- Every picture in the same size and from the same side. -> Change distance or angle at every cut.

## Story in the pictures
- The voice said "the engine was still running", the picture showed it standing. -> Make a table: facts down the side, scenes across. Look at every box.
- A gesture gave away the end. -> Check faces and thumbs against what is told later.
- On a cut a rope was whole again. -> Compare the last frame before with the first frame after a cut.
- A dark or evening scene in the middle of one afternoon. -> One light for one time of day.

## Sound
- The effect covered the key word. -> 0.2 seconds later, or quieter.
- The tune was as loud as the voice. -> `tools/sound.py` keeps it 15 dB below. Leave it there.
- A name was spoken wrongly and nobody noticed. -> The user listens to the voice before the scenes are built.

## Look at every picture (the list)
1. What does it say without sound? Is it the line that is spoken now?
2. Count arms, legs, fingers, mouths.
3. Every hand: what does it hold, where does it touch?
4. Every foot: on the floor, with a shadow under it?
5. Every rope, stick, cable: both ends?
6. Is a face, a hand or the joke covered by words or by a thing in front?
7. What stands exactly behind each head? (Ears, horns, a halo?)
8. Is somebody cut by the edge?
9. Is one part of the picture empty?
10. Could it be something else?
