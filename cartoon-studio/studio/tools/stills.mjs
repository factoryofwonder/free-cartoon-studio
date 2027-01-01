// Big pictures to look at BEFORE a render.   node tools/stills.mjs Inky            one picture in the middle of every spoken line
//                                            node tools/stills.mjs Inky 0,45,300 1  chosen frames, 1 = full size (default 0.5)
import path from "node:path"; import fs from "node:fs"; import { ROOT, browser, opts, pack, onBrowserLog } from "./browser.mjs"; import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
const [id = "Inky", what = "lines", scale = "0.5"] = process.argv.slice(2), T = Date.now(), out = path.join(ROOT, "out", id, "stills"); fs.mkdirSync(out, { recursive: true });
const browserExecutable = await browser(), serveUrl = await pack("stills"), o = { ...opts, browserExecutable, serveUrl, inputProps: {} }; console.log("ready after", ((Date.now() - T) / 1000).toFixed(0) + "s");
const puppeteerInstance = await openBrowser("chrome", o), composition = await selectComposition({ ...o, id, puppeteerInstance }), dir = path.join(ROOT, "src/shorts", id.toLowerCase());
const frames = what === "lines" ? JSON.parse(fs.readFileSync(path.join(dir, "lines.json"), "utf8")).map((l) => Math.round((l.s + 0.6 * (l.e - l.s)) * composition.fps)) : what.split(",").map(Number);
for (const f of frames) { const t = Date.now(); await renderStill({ ...o, composition, puppeteerInstance, frame: Math.min(f, composition.durationInFrames - 1), output: path.join(out, String(f).padStart(5, "0") + ".jpg"), imageFormat: "jpeg", jpegQuality: 90, scale: Number(scale), onBrowserLog }); console.log("picture", f, ((Date.now() - t) / 1000).toFixed(1) + "s"); }
await puppeteerInstance.close({ silent: true }); console.log("look at", out); process.exit(0);
