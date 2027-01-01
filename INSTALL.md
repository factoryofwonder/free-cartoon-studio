# How to install the studio

You need a computer with about 3 GB free space and 8 GB memory (16 GB is better). A normal gaming laptop is fine. We tested it on Windows 11. Mac and Linux should work too, but we have not tested them.

## 1. Four programs
| Program | What for | Where |
|---|---|---|
| Claude Code | your co-worker (needs a paid Claude plan) | https://claude.com/claude-code |
| Node.js, version 20 or newer | runs the studio | https://nodejs.org |
| Python, version 3.10 to 3.13 | voice and sound | https://www.python.org/downloads (Windows: tick "Add to PATH") |
| ffmpeg | puts film and sound together | https://ffmpeg.org/download.html |

On Windows, Node, Python and ffmpeg also come with three lines in the Terminal:
```
winget install OpenJS.NodeJS.LTS
winget install Python.Python.3.12
winget install Gyan.FFmpeg
```
Close the Terminal and open it again after that.

## 2. The skill
1. On this page: green button **Code**, then **Download ZIP**. Unpack it.
2. Copy the folder **`cartoon-studio`** (only this one) into Claude's skills folder:
   - Windows: `C:\Users\YOUR-NAME\.claude\skills\`
   - Mac and Linux: `~/.claude/skills/`

   If there is no folder `skills`, make one.
3. Check: the file `.claude/skills/cartoon-studio/SKILL.md` is there. (Not `cartoon-studio/cartoon-studio`.)

## 3. Start
Open a new Claude Code and say:

> Make a cartoon Short about an octopus who escaped.

Claude asks where your studio should live, sets it up (about 10 minutes, it loads a free voice of 350 MB and a small browser of 130 MB), and shows you the first picture. After that, tell your own story.

## By hand, without Claude
In a copy of `cartoon-studio/studio`:
```
npm install
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt     (Mac and Linux: .venv/bin/python)
.venv\Scripts\python tools/voice.py --get
node tools/stills.mjs Inky 0,200
node tools/render.mjs Inky
```
The film is in `out/Inky/`. The example already has its voice and sound, so the last two lines also work without Python.

## If something does not work
- **"ffmpeg is not recognized"**: open a new Terminal. Still wrong? Restart the computer.
- **It stops with "memory free"**: close the browser and other big programs, then start the same line again. Finished parts are kept.
- **Very slow**: a laptop with two graphics chips must be plugged in. Windows: power mode "Best performance".
- **The letters look different**: the words use the fonts Impact and Trebuchet MS. Windows and Mac have them. On Linux install them, or change the name in `src/kit/paint/kit.ts` and `src/kit/pip/kit.ts`.
- **An old picture is still in the film**: start the render with `new` at the end.
- Anything else: copy the red text to Claude and ask.
