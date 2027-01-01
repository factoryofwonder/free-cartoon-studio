// The browser that draws the frames: Remotion loads its own small Chrome once. CHROME=<path> in front takes another one.
import { ensureBrowser } from "@remotion/renderer"; import { bundle } from "@remotion/bundler"; import path from "node:path"; import { fileURLToPath } from "node:url"; import fs from "node:fs"; import cp from "node:child_process"; import { syncBuiltinESMExports } from "node:module";
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."); process.chdir(ROOT);
// laptops with two graphics chips: ask for the strong one (only for the browsers that these tools start)
const o = cp.spawn; cp.spawn = (c, a, ...r) => o(c, Array.isArray(a) && /chrome/i.test(String(c)) ? ["--force_high_performance_gpu", ...a] : a, ...r); syncBuiltinESMExports();
export const browser = async () => { if (process.env.CHROME) return process.env.CHROME; const b = await ensureBrowser(); return b.path ?? null; };
export const opts = { chromiumOptions: { gl: process.env.GL ?? "angle" }, timeoutInMilliseconds: 180000, logLevel: "error" };
/** packs the code; the models are linked again only when something changed */
export const pack = async (name) => { const out = path.join(ROOT, "out", "bundle-" + name); fs.mkdirSync(path.dirname(out), { recursive: true }); return bundle({ entryPoint: path.join(ROOT, "src/index.tsx"), publicDir: path.join(ROOT, "public"), outDir: out, onProgress: () => {} }); };
export const onBrowserLog = (l) => { if ((l.type === "error" && !/deprecated|PCFSoft|THREE.Clock/.test(l.text)) || /kit model missing/.test(l.text)) console.log(`[${l.type}]`, l.text.slice(0, 300)); };
