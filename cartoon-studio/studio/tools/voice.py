"""The voice: reads src/shorts/<name>/script.txt and writes voice.wav, lines.json (the clock of the film) and captions.srt beside it.

    python tools/voice.py --get                     load the free voice model once (350 MB, into the folder models/)
    python tools/voice.py inky                      speak the script
    python tools/voice.py inky --voice af_heart --speed 1.1
    python tools/voice.py --list                    names of all English voices

script.txt: one sentence per line, an empty line = a longer pause. {Reykjavik|Ray-kya-vik} says the right side, the captions show the left side.
Write numbers as words. The model Kokoro is free (Apache 2.0) and runs on your own computer."""
import argparse, json, os, re, sys, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SR = 24000
MODELS = os.environ.get("KOKORO_DIR") or os.path.join(ROOT, "models")
URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
FILES = ("kokoro-v1.0.onnx", "voices-v1.0.bin")
SAY = re.compile(r"\{([^|{}]+)\|([^{}]+)\}")


def get():
    os.makedirs(MODELS, exist_ok=True)
    for f in FILES:
        p = os.path.join(MODELS, f)
        if os.path.exists(p): print("ready", p); continue
        def show(n, b, t): sys.stdout.write(f"\r{f} {min(100, 100 * n * b // max(t, 1))} %"); sys.stdout.flush()
        urllib.request.urlretrieve(URL + f, p + ".part", show); os.replace(p + ".part", p); print()


def trim(x, np):
    """cut the silence at both ends: the pauses are ours"""
    on = np.nonzero(np.abs(x) > 0.012)[0]
    return x if len(on) == 0 else x[max(0, on[0] - int(0.02 * SR)):min(len(x), on[-1] + int(0.06 * SR))]


def stamp(t): return f"{int(t // 3600):02d}:{int(t // 60 % 60):02d}:{int(t % 60):02d},{int(t * 1000 % 1000):03d}"


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("short", nargs="?"); a.add_argument("--voice", default="am_michael"); a.add_argument("--speed", type=float, default=1.15)
    a.add_argument("--pause", type=float, default=0.22, help="seconds between two lines"); a.add_argument("--long-pause", type=float, default=0.45, help="seconds at an empty line")
    a.add_argument("--get", action="store_true"); a.add_argument("--list", action="store_true"); a = a.parse_args()
    if a.get: return get()
    if not all(os.path.exists(os.path.join(MODELS, f)) for f in FILES): sys.exit("The voice model is missing. Run once: python tools/voice.py --get")
    import numpy as np, soundfile as sf
    from kokoro_onnx import Kokoro
    k = Kokoro(*(os.path.join(MODELS, f) for f in FILES))
    if a.list: return print(", ".join(v for v in sorted(k.get_voices()) if v[:2] in ("af", "am", "bf", "bm")))
    if not a.short: sys.exit(__doc__)
    d = os.path.join(ROOT, "src", "shorts", a.short); t = 0.1; out = [np.zeros(int(t * SR), np.float32)]; lines = []; gap = 0.0
    for raw in open(os.path.join(d, "script.txt"), encoding="utf8").read().strip().split("\n"):
        raw = raw.strip()
        if not raw: gap = a.long_pause; continue
        if lines: out.append(np.zeros(int(gap * SR), np.float32)); t += len(out[-1]) / SR
        x, _ = k.create(SAY.sub(r"\2", raw), voice=a.voice, speed=a.speed, lang="en-gb" if a.voice[0] == "b" else "en-us"); x = trim(np.asarray(x, np.float32), np)
        lines.append({"text": SAY.sub(r"\1", raw), "s": round(t, 3), "e": round(t + len(x) / SR, 3)}); out.append(x); t += len(x) / SR; gap = a.pause
    w = np.concatenate(out); w *= 0.89 / max(1e-6, float(np.abs(w).max())); sf.write(os.path.join(d, "voice.wav"), w, SR, subtype="PCM_16")
    json.dump(lines, open(os.path.join(d, "lines.json"), "w", encoding="utf8"), indent=1, ensure_ascii=False)
    open(os.path.join(d, "captions.srt"), "w", encoding="utf8").write("\n".join(f"{i + 1}\n{stamp(l['s'])} --> {stamp(l['e'])}\n{l['text']}\n" for i, l in enumerate(lines)))
    n = sum(len(l["text"].split()) for l in lines); print(f"{len(lines)} lines, {n} words, {t:.1f} s -> {d}")
    if t > 35: print("Longer than 35 s: for a Short, cut the explanation first.")


main()
