"""python tools/check.py out/Inky/Inky_final_2k.mp4     looks for black or frozen pictures and silence, reads size and loudness. It cannot see bad drawings: look at them yourself."""
import re, subprocess, sys
f = sys.argv[1] if len(sys.argv) > 1 else sys.exit(__doc__)
info = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate,nb_frames,duration", "-of", "compact=p=0", f], capture_output=True, text=True).stdout
e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-vf", "blackdetect=d=0.05:pix_th=0.08,freezedetect=n=-60dB:d=0.5", "-af", "silencedetect=n=-50dB:d=1,ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
bad = re.findall(r"black_start:[^\n]*|freeze_start: [\d.]+|silence_start: [\d.]+", e); print(info.strip())
i = re.findall(r"I:\s+(-?[\d.]+) LUFS", e); p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)
if i: print("loudness", i[-1], "LUFS (good: about -14), peak", p[-1] if p else "?", "dBFS (good: under -1)")
print("FOUND: " + "; ".join(bad) if bad else "no black picture, no frozen picture, no silence")
