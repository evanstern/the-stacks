// Raster texture fallback (spec 142, T016, research R16, operator ruling
// 2026-12-09). Run: pnpm --filter @the-stacks/web textures:raster
//   1. Regenerate textures.css from texture-gen.mjs (its tile names are hashes).
//   2. Render each tile in Playwright Chromium at DPR 1: grain tiles as alpha,
//      big layers opaque on their ground colour at 1/BIG_SCALE size.
//   3. Encode with cwebp (-q 70 -m 6; lossless for dark stone) into
//      public/textures/, write manifest.json, remove stale files.
// Needs the `cwebp` binary on PATH (brew install webp).

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { buildCss, tiles } from "./texture-gen.mjs";

export const BUDGET_BYTES = 600 * 1024;
const OUT = fileURLToPath(new URL("../public/textures/", import.meta.url));
const CSS = fileURLToPath(
  new URL("../app/styles/textures.css", import.meta.url),
);

writeFileSync(CSS, buildCss());
mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "texture-raster-"));
const manifest = {};
const keep = new Set(["manifest.json"]);
let total = 0;
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({
    deviceScaleFactor: 1,
    viewport: { width: 1100, height: 1100 },
  });
  const page = await ctx.newPage();
  for (const t of tiles()) {
    const px = t.size / t.scale;
    await page.setContent(
      `<style>body{margin:0;background:transparent}#t{width:${px}px;height:${px}px;` +
        `background-image:${t.svgs.join(",")};background-size:${px}px;` +
        `${t.bake ? `background-color:${t.bake};` : ""}}</style><div id="t"></div>`,
      { waitUntil: "load" },
    );
    await page.waitForTimeout(600);
    const png = join(tmp, `${t.name}.png`);
    writeFileSync(
      png,
      await page.locator("#t").screenshot({ omitBackground: !t.bake }),
    );
    const file = `${t.name}.webp`;
    execFileSync("cwebp", [
      "-quiet",
      "-q",
      String(t.quality),
      "-m",
      "6",
      ...(t.lossless ? ["-lossless"] : []),
      ...(t.bake ? ["-noalpha"] : []),
      png,
      "-o",
      OUT + file,
    ]);
    const buf = readFileSync(OUT + file);
    manifest[file] = {
      bytes: buf.length,
      sha256: createHash("sha256").update(buf).digest("hex"),
      px,
      bake: t.bake,
      lossless: t.lossless,
      quality: t.quality,
    };
    keep.add(file);
    total += buf.length;
    console.log(
      `${file}  ${px}px  ${t.bake ? `opaque ${t.bake}` : "alpha"}${t.lossless ? " lossless" : ""}  ${buf.length} B`,
    );
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}
for (const f of readdirSync(OUT)) if (!keep.has(f)) rmSync(OUT + f);
writeFileSync(
  `${OUT}manifest.json`,
  `${JSON.stringify({ totalBytes: total, files: manifest }, null, 2)}\n`,
);
console.log(
  `total ${total} B (${(total / 1024).toFixed(1)} KB), budget ${BUDGET_BYTES} B`,
);
if (total > BUDGET_BYTES) {
  console.error("over the 600 KB budget");
  process.exit(1);
}
