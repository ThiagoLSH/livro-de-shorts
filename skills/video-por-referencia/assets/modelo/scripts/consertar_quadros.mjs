// A GPU às vezes devolve um quadro "ladrilhado" (a imagem repetida em blocos de 742x351 px).
// Este script acha esses quadros em out/frames e renderiza de novo só eles, até não sobrar nenhum.
// usage: node scripts/consertar_quadros.mjs
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";

const dir = process.env.DIR || "out/frames";
const ruins = () => JSON.parse(execFileSync(".venv/bin/python", ["-c", `
import glob, json, re, numpy as np
from PIL import Image
bad = []
for f in sorted(glob.glob("${dir}/*.jpeg") + glob.glob("${dir}/*.jpg")):
    a = np.asarray(Image.open(f).convert("L"), np.int16)
    if a.std() > 6 and (np.abs(a[:, 742:] - a[:, :-742]).mean() < 2.0 or np.abs(a[351:] - a[:-351]).mean() < 2.0):
        bad.append(f)
print(json.dumps(bad))
`]).toString());

let bad = ruins();
console.log("quadros ruins:", bad.length);
if (bad.length) {
  const browserExecutable = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  const chromiumOptions = { gl: "angle" };
  const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
  const composition = await selectComposition({ serveUrl, id: process.env.COMP || "Greccio", browserExecutable, chromiumOptions });
  for (let volta = 1; volta <= 6 && bad.length; volta++) {
    for (const f of bad) {
      const frame = Number(path.basename(f).match(/(\d+)\.jpe?g$/)[1]);
      // um navegador novo por quadro: a falha aparece depois que o contexto da GPU já rodou um tempo
      const puppeteerInstance = await openBrowser("chrome", { browserExecutable, chromiumOptions });
      await renderStill({ composition, serveUrl, frame, output: f, imageFormat: "jpeg", jpegQuality: 95, scale: 4 / 3, puppeteerInstance, overwrite: true, timeoutInMilliseconds: 180000 });
      await puppeteerInstance.close({ silent: true });
    }
    bad = ruins();
    console.log(`volta ${volta}: restam ${bad.length}`);
  }
}
fs.writeFileSync("out/quadros_ruins.json", JSON.stringify(bad));
process.exit(bad.length ? 1 : 0);
