"""The sound: voice + a small tune + effects, all made by numbers, nothing is downloaded, so nobody can claim it.

    python tools/sound.py inky        reads voice.wav, lines.json and sounds.json of the Short, writes mix.wav beside them (-14 LUFS)

sounds.json: {"music": {"bpm": 110, "chords": "Am Dm E Am", "mood": "sneak", "seed": 28, "until": "Because"}, "effects": [["pop", "This octopus broke", 0.1], ...]}
  mood     bounce (happy) | drive (fast, with a drum) | sneak (secret) | soft (warm)       chords: C F G Am Dm Em E Bb A D
  effects  [name, first words of the line, seconds after the line starts]; "line|word" = at that word. Names: see SOUNDS below."""
import json, os, re, subprocess, sys, wave
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "audio"))
import numpy as np
from dsp import SR, ns, rng, pan, fades, lp, hp, bp, colored, dbg
import instruments as I, sfx_gen as G
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F = I.m2f


def put(b, x, t, g=1.0, p=0.0):
    x = np.asarray(x, np.float32); x = pan(x, p).astype(np.float32) if x.ndim == 1 else x; a = int(t * SR)
    if a < 0: x = x[:, -a:]; a = 0
    n = min(x.shape[1], b.shape[1] - a)
    if n > 0: b[:, a:a + n] += g * x[:, :n]


# ---------------- the tune
CH = {'C': (36, [60, 64, 67]), 'F': (41, [60, 65, 69]), 'G': (43, [59, 62, 67]), 'Am': (45, [60, 64, 69]), 'Dm': (38, [62, 65, 69]), 'Em': (40, [59, 64, 67]), 'E': (40, [59, 64, 68]), 'Bb': (46, [62, 65, 70]), 'A': (45, [61, 64, 69]), 'D': (38, [62, 66, 69])}
MAJOR, MINOR = [67, 69, 72, 74, 76, 79, 81, 84], [64, 67, 69, 71, 72, 76, 79, 81]


def melody(seed, scale, bars, dens):
    r = rng(seed); o = []; i = 4; mot = [(0, 0), (1, 1), (1.5, -1), (2.5, 2)], [(0, 1), (.5, 1), (1.5, -2), (3, 1)]
    for k in range(bars):
        for bt, s in mot[k // 2 % 2]:
            i = min(len(scale) - 1, max(0, i + s + int(r.integers(-1, 2))))
            if r.random() < dens + .3: o.append((k * 4 + bt, scale[i]))
    return o


def loop(bpm=110, chords="C F G C", mood="bounce", seed=1, lead=None, **_):
    prog = chords.split(); q = 60 / bpm; r = rng(seed); D = len(prog) * 4 * q; b = np.zeros((2, ns(D) + ns(3)), np.float32); lead = lead or {"sneak": "vibes", "soft": "vibes"}.get(mood, "pluck")
    for k, c in enumerate(prog):
        root, tn = CH[c]; t = k * 4 * q
        for h in range(4):
            if mood in ('bounce', 'drive'):
                if h % 2 == 0: put(b, I.pluck(F(root + (7 if h else 0)), .75, r, dur=.55, bright=.25), t + h * q)
                else:
                    for j, m in enumerate(tn): put(b, I.pluck(F(m), .42, r, dur=.3, bright=.55), t + h * q + .004 * j, .8, -.3 + .3 * j)
                if mood == 'drive':
                    for j in (0, .5): put(b, I.pluck(F(root + 12), .4, r, dur=.25, bright=.35), t + (h + j) * q, .6)
                    if h % 2 == 0: put(b, np.sin(2 * np.pi * np.cumsum(50 + 90 * np.exp(-np.arange(ns(.18)) / SR / .025)) / SR) * np.exp(-np.arange(ns(.18)) / SR / .06), t + h * q, .55)
                if h % 2: put(b, I.brush(.55, r), t + h * q, .5, .15)
            elif mood == 'sneak':
                put(b, I.pluck(F(root + [0, 7, 3 if 'm' in c else 4, 7][h]), .6, r, dur=.4, bright=.2), t + h * q, .95)
                if h == 3: put(b, I.pluck(F(tn[1]), .4, r, dur=.25, bright=.6), t + 3.5 * q, .8, .25)
            else:
                put(b, I.vibes(F(tn[h % 3]), .4, r, dur=1.2), t + h * q, .55, [-.3, 0, .3][h % 3])
                if h == 0: put(b, I.pluck(F(root), .6, r, dur=1.2, bright=.2), t, .9)
            if mood != 'soft': put(b, hp(colored(ns(.05), r) * np.exp(-np.arange(ns(.05)) / SR / .012), 6000), t + (h + .5) * q, .1, -.2)
        if mood == 'soft': put(b, I.pad([F(m) for m in tn], 4 * q, .4, r), t, .35)
    for bt, m in melody(seed * 3 + 2, MINOR if 'm' in prog[0] else MAJOR, len(prog), .3 if mood == 'soft' else .5):
        x = I.glock(F(m) * 2, .35, r, 1.0) if lead == 'glock' else I.vibes(F(m), .5, r, 1.0) if lead == 'vibes' else I.pluck(F(m), .7, r, .5, .6); put(b, x, bt * q, .5 if lead == 'glock' else .75, .12)
    n = ns(D); e = b[:, n:]; b = b[:, :n].copy(); b[:, :e.shape[1]] += e; return b


# ---------------- effects
R = rng(77); env = lambda n, k: np.exp(-np.arange(n) / SR / k); sweep = lambda f0, f1, d, k: np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, ns(d))) / SR) * env(ns(d), k)
def noise(d, k, lo, hi): return bp(colored(ns(d), R), lo, hi) * env(ns(d), k)
def unit(x): x = np.asarray(x, np.float32); return x / (np.abs(x).max() + 1e-9)
def whoosh(s): w = np.asarray(G.whoosh(.35, rng(s), peak=.4)); return unit(w[0] if w.ndim > 1 else w)
def bubbles():
    b = np.zeros(ns(1.2))
    for i in range(11): x = sweep(300 + 60 * (i % 4), 900 + 90 * (i % 5), .07, .03); a = ns(.09 * i + R.uniform(0, .04)); b[a:a + len(x)] += x * R.uniform(.4, 1)
    return unit(b)
SOUNDS = {  # name: (loudness in dB, how it is made)
    "pop": (-7, lambda: unit(sweep(392, 900, .09, .03))), "whoosh": (-11, lambda: whoosh(2)), "tick": (-6, lambda: unit(I.glock(F(88), .6, R, .8)[:ns(.7)])), "ding": (-6, lambda: unit(I.glock(F(91), .7, R, 1.2))),
    "stamp": (-2, lambda: unit(sweep(140, 60, .25, .06) + .5 * unit(noise(.25, .03, 200, 3000)))), "splat": (-3, lambda: unit(noise(.35, .05, 120, 1400) + .7 * sweep(260, 60, .35, .06))),
    "slide": (-9, lambda: unit(sweep(900, 220, .7, .5))), "wrong": (-9, lambda: unit(np.sign(sweep(150, 110, .28, .2)) * .5 + sweep(75, 60, .28, .2))), "clank": (-6, lambda: unit(sum(sweep(f, f, .6, .12) * g for f, g in ((420, 1), (1130, .7), (1890, .5), (2870, .3))))),
    "bubbles": (-9, bubbles), "splash": (-5, lambda: unit(noise(.9, .22, 300, 6000) + .5 * noise(.9, .1, 80, 500))), "tada": (-7, lambda: unit(sum(np.pad(I.glock(F(m), .5, R, 1.2)[:ns(1.0)], (ns(.08 * i), ns(.3) - ns(.08 * i))) for i, m in enumerate((79, 84, 88)))))}


def lufs(f):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; s = r[r.rindex("Summary"):]
    return float(re.search(r"I:\s+(-?[\d.]+)", s)[1]), float(re.search(r"Peak:\s+(-?[\d.]+)", s)[1])


def save(p, x): subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", p], input=np.clip(x, -1.5, 1.5).astype("<f4").T.copy().tobytes(), check=True)


def main(name):
    d = os.path.join(ROOT, "src", "shorts", name) + os.sep; lines = json.load(open(d + "lines.json", encoding="utf8")); S = json.load(open(d + "sounds.json", encoding="utf8"))
    def at(key):
        k, _, w = key.partition("|"); l = next((l for l in lines if l["text"].startswith(k)), None)
        if l is None: sys.exit(f"sounds.json: no line starts with '{k}'")
        return l["s"] + ((l["e"] - l["s"]) * l["text"].index(w) / len(l["text"]) if w else 0)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", d + "voice.wav", "-ar", str(SR), "-ac", "1", d + "_v.wav"], check=True); w = wave.open(d + "_v.wav"); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close(); os.remove(d + "_v.wav")
    N = int(max(len(v), (lines[-1]["e"] + S.get("tail", .12)) * SR)); v = np.pad(v, (0, N - len(v))); m = np.zeros((2, N), np.float32); fx = np.zeros((2, N), np.float32)
    M = S.get("music")
    if M:
        x = loop(**M); n = min(N, int(at(M["until"]) * SR)) if M.get("until") else N; m[:, :n] = np.tile(x, (1, n // x.shape[1] + 1))[:, :n]; f = min(n, ns(.25)); m[:, n - f:n] *= np.linspace(1, 0, f)
        h = ns(.02); on = np.sqrt((v[:N // h * h].reshape(-1, h) ** 2).mean(1)) > .008; g = np.convolve(on.astype(float), np.hanning(25) / np.hanning(25).sum(), "same"); m *= np.interp(np.arange(N), np.arange(len(g)) * h, dbg(-4.0 * g)).astype(np.float32)  # the tune steps back while somebody speaks
    for i, (k, line, dt) in enumerate(S.get("effects", [])):
        if k not in SOUNDS: sys.exit(f"sounds.json: no sound '{k}'. There are: " + ", ".join(SOUNDS))
        put(fx, fades(SOUNDS[k][1](), .001, .01), at(line) + dt, .32 * dbg(SOUNDS[k][0]), [-.15, .15][i % 2])
    rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-9; loud = v[np.abs(v) > .02]
    if M: m *= rms(loud) / rms(m) * dbg(-15.0)
    x = np.stack([v, v]) + m + fx * (rms(loud) / .09); save(d + "_mix.wav", x); gain = -14 - lufs(d + "_mix.wav")[0]
    for _ in range(3):
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", d + "_mix.wav", "-af", f"volume={gain}dB,aresample=96000,alimiter=limit=0.82:level=0:attack=4:release=60,aresample=48000", "-c:a", "pcm_s16le", d + "mix.wav"], check=True); l, pk = lufs(d + "mix.wav")
        if abs(l + 14) < .2: break
        gain += -14 - l
    os.remove(d + "_mix.wav"); print(f"{d}mix.wav  {N / SR:.1f} s, {l} LUFS, peak {pk} dBFS")


main(sys.argv[1]) if len(sys.argv) > 1 else print(__doc__)
