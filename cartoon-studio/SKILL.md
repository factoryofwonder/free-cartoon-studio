---
name: cartoon-studio
description: Make a 3D cartoon Short (9:16) or a longer cartoon video with drawn characters in a 3D world - script, voice, casting from 502 ready characters, scenes in three.js + Remotion, sound, check, final 2K film. Everything runs on the user's own computer, no AI video generator. Use when the user wants a cartoon Short, a cartoon video, an animated story, a character from the library, or says "use the cartoon studio".
---

# Cartoon studio

Drawn people and animals with a thick clean outline stand in a painted 3D world with real light. The voice is the clock: every scene starts with a spoken line.

Files beside this one: `studio/` (the project: engine, characters, tools, one finished example), `references/` (read the one you need, when you need it):
- `STORY.md` before the script. `CHARACTERS.md` and `CHARACTER_LIST.md` before the casting. `STAGE.md` before the first scene. `DRAWING.md` before drawing anything new. `MISTAKES.md` before every check: these are faults we really made.

## Rules that never bend
1. **The user decides.** Show the script, then the pictures, then the small preview, and wait for a yes each time. Upload or publish nothing by yourself.
2. **True stories need sources.** Find two good sources for every fact and give the user the links. If two sources disagree, say only what both agree on.
3. **Never say "checked" without looking.** A program finds black pictures, not ugly ones. Open every picture large, count arms, fingers and legs, and say what you did not look at.
4. **Do what was asked, nothing extra.** What is approved stays as it is.
5. **The example is for learning.** Never hand it over as the user's video. Many channels with the same template cannot earn money on YouTube, so every film needs the user's own story, own host and own jokes.
6. No real person's likeness, no copied cartoon characters, no brand marks. Promise no views and no money.

## First time: set up (about 10 minutes, most of it is loading)
1. Check: `node --version` (20 or newer), `python --version` (3.10 to 3.13 is safe), `ffmpeg -version`. If one is missing, tell the user what it is for and how to install it (`INSTALL.md` of the package), and wait.
2. Ask where the studio should live, for example `~/cartoon-studio`. Copy the folder `studio/` there. Never work inside the skills folder.
3. In the copy: `npm install`. Then a Python environment: `python -m venv .venv`, and with its Python `-m pip install -r requirements.txt`. Then `python tools/voice.py --get` (loads the free voice once, 350 MB).
4. Test: `node tools/stills.mjs Inky 0,200 0.5`, open both pictures. An octopus climbs out of a tank: the studio works.
Below, `python` means the Python of `.venv` (`.venv/Scripts/python` on Windows, `.venv/bin/python` on Mac and Linux).

## The six steps of a film
Folder of a film: `src/shorts/<name>/` with `script.txt`, `film.ts`, `sounds.json`. Start: copy `src/shorts/inky`, change the `id` in `film.ts` (letters and digits, the folder has the same name in small letters), add it to `src/shorts/index.ts`.

**1. Story** (`references/STORY.md`). Find the facts, write 60 to 95 words. Show the script with sources. Wait for a yes.

**2. Voice.** One sentence per line in `script.txt`, an empty line is a longer pause. `python tools/voice.py <name>` writes `voice.wav`, `lines.json` (the clock) and `captions.srt`. The user listens: you cannot hear a wrong name. A hard name is written `{Reykjavik|Ray-kya-vik}`. Over 35 seconds: cut the explanation, not the pauses.

**3. Casting** (`references/CHARACTERS.md`). Look in `CHARACTER_LIST.md` before drawing anybody new. Give the user the numbers and make a sheet: `node tools/characters.mjs sheet out/cast 347,12,230`. Change colour, hat or name, so that the host belongs only to this user.

**4. Scenes** (`references/STAGE.md`). One entry in `scenes` for every shot, 6 to 10 shots in 30 seconds. Write first, for every line: what does a viewer see with the sound off? Then build it. After each change: `npx tsc --noEmit`.

**5. Look.** `node tools/stills.mjs <Id>` makes one picture for every spoken line. Open each one and go through the list at the end of `MISTAKES.md`. Fix, make them again, look again. At least two rounds. Then show them to the user.

**6. Sound, preview, final.** Fill `sounds.json`, `python tools/sound.py <name>`. Then `node tools/render.mjs <Id>` (small preview). Watch pictures of every jump, throw and entry 4 frames apart. Show the preview, wait for a yes. Only then `node tools/render.mjs <Id> final` (2K) and `python tools/check.py out/<Id>/<Id>_final_2k.mp4`.

After a change in the pictures, start a render with `new` at the end, or old parts stay in the film. A stopped render goes on where it was.

## Speed and memory
- Measure before you promise: time 90 frames, then name the time.
- One render at a time, in the foreground. With less than 1 GB free memory, ask the user to close programs; never close them yourself.
- The preview is small and fast on purpose. Never render 2K to look for faults.
- A render that takes longer than two minutes: tell the user how far it is.

## When the user finds a fault
Find the reason, fix it in the shared part, look for the same fault in every other scene, and write one line into `NOTES.md` of their studio: what went wrong, and the rule that stops it. Read `NOTES.md` before the next film. That is how this skill was made.

## Handing over
Give the user: the final film, `captions.srt`, a title, a short description with the sources, and one line about the AI voice for the description. Remind them: "Narration: AI voice" is honest, and YouTube asks about altered content only for realistic scenes. They read the rule and decide.

Credits: first version of this skill by Mr omi (MIT, github.com/mromidev/claude-animated-shorts). Studio, stage and characters by Factory of Wonder (MIT).
