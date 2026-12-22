// quadros de conferência: node scripts/fotos.mjs Composicao 1,3.5,8  -> conferencia/fotos_Composicao.jpg
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
const [comp, tempos] = [process.argv[2], process.argv[3].split(",").map(Number)];
const browserExecutable = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const chromiumOptions = { gl: "angle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions });
const puppeteerInstance = await openBrowser("chrome", { browserExecutable, chromiumOptions });
fs.mkdirSync("out/fotos", { recursive: true });
fs.mkdirSync("conferencia", { recursive: true });
for (const f of fs.readdirSync("out/fotos")) fs.unlinkSync("out/fotos/" + f);
for (const [i, s] of tempos.entries())
  await renderStill({ composition, serveUrl, frame: Math.round(s * 30), output: `out/fotos/${String(i).padStart(2, "0")}.jpg`, imageFormat: "jpeg", scale: 0.5, puppeteerInstance });
await puppeteerInstance.close({ silent: true });
const cols = Math.min(6, tempos.length), lin = Math.ceil(tempos.length / cols);
execFileSync("ffmpeg", ["-v", "error", "-y", "-pattern_type", "glob", "-i", "out/fotos/*.jpg", "-vf", `scale=360:640,tile=${cols}x${lin}:padding=8:color=white`, "-frames:v", "1", "-q:v", "3", `conferencia/fotos_${comp}.jpg`]);
console.log(`conferencia/fotos_${comp}.jpg`);
