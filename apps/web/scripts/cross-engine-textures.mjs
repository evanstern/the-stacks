// Gate 2: cross-engine parity (spec 142, contracts/texture-gates.md).
// Run: pnpm --filter @the-stacks/web textures:cross-engine
// Shoots grounds mode (and the empty page) in all three engines, both themes,
// ratio 1. Compares WebKit and Firefox with Chromium: p50 grey level within 2
// of 255, luminance standard deviation within +/-25% of Chromium's.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  ENGINES,
  machine,
  shootGrounds,
  shootPage,
  THEMES,
} from "./texture-browser.mjs";
import { GROUND_BLOCKS } from "./texture-harness.mjs";
import { PATHS } from "./texture-source.mjs";

const BUILD = fileURLToPath(PATHS.buildDir);
const SHOTS = `${BUILD}cross-engine/`;
mkdirSync(SHOTS, { recursive: true });
const GROUNDS = [...GROUND_BLOCKS.map((g) => g.ground), "page"];

const data = {};
const versions = {};
for (const [name, type] of Object.entries(ENGINES)) {
  const browser = await type.launch();
  versions[name] = browser.version();
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  data[name] = {};
  for (const theme of THEMES) {
    await page.emulateMedia({ colorScheme: theme });
    const g = await shootGrounds(page, 1, { theme });
    const p = await shootPage(page, { theme });
    writeFileSync(`${SHOTS}${name}-${theme}-grounds.png`, g.shot);
    const crop = await page.screenshot({
      type: "png",
      clip: { x: 0, y: 0, width: 640, height: 400 },
    });
    writeFileSync(`${SHOTS}${name}-${theme}-page.png`, crop);
    data[name][theme] = { ...g.stats, page: p.stats };
  }
  await browser.close();
}

const rows = [];
let allPass = true;
const verdict = { webkit: true, firefox: true };
for (const theme of THEMES) {
  for (const ground of GROUNDS) {
    const ref = data.chromium[theme][ground];
    for (const eng of ["webkit", "firefox"]) {
      const s = data[eng][theme][ground];
      const dP50 = Number((s.p50Grey - ref.p50Grey).toFixed(2));
      const stdRatio = Number((s.std / ref.std).toFixed(3));
      const okP50 = Math.abs(dP50) <= 2;
      const okStd = stdRatio >= 0.75 && stdRatio <= 1.25;
      const pass = okP50 && okStd;
      if (!pass) {
        verdict[eng] = false;
        allPass = false;
      }
      rows.push({
        theme,
        ground,
        eng,
        ref,
        s,
        dP50,
        stdRatio,
        okP50,
        okStd,
        pass,
      });
    }
  }
}

const f = (n) => n.toFixed(2);
let md = `# Gate 2: cross-engine parity (spec 142)\n\n`;
md += `Measured ${new Date().toISOString()} on ${machine()}.\n`;
md += `Engines: ${Object.entries(versions)
  .map(([k, v]) => `${k} ${v}`)
  .join(", ")}. Ratio 1, 1280x900, hidden-text grounds mode.\n\n`;
md += `Limits: p50 grey level within 2 of 255 of Chromium; luminance standard deviation (sRGB grey levels) within +/-25% of Chromium.\n\n`;
md += `**Result: WebKit ${verdict.webkit ? "PASS" : "FAIL"}. Firefox ${verdict.firefox ? "PASS" : "FAIL"}. Overall ${allPass ? "PASS" : "FAIL"}.**\n\n`;
md += `| Theme | Ground | Engine | p50 grey (Chromium) | p50 grey (engine) | diff | std (Chromium) | std (engine) | ratio | Result |\n|---|---|---|---|---|---|---|---|---|---|\n`;
for (const r of rows) {
  md += `| ${r.theme} | ${r.ground} | ${r.eng} | ${f(r.ref.p50Grey)} | ${f(r.s.p50Grey)} | ${r.dP50 > 0 ? "+" : ""}${f(r.dP50)} | ${f(r.ref.std)} | ${f(r.s.std)} | ${r.stdRatio.toFixed(3)} | ${r.pass ? "pass" : `FAIL${r.okP50 ? "" : " (p50)"}${r.okStd ? "" : " (std)"}`} |\n`;
}
md += `\n## Shots\n\nGrounds mode: \`docs/design/design-system/build/cross-engine/<engine>-<theme>-grounds.png\`. Page ground (top-left 640x400 crop): \`<engine>-<theme>-page.png\`.\n`;
md += `The p50 and standard deviation come from full-viewport samples (page) and the block interiors inset 8 CSS px (the others), taken from the same shots before cropping.\n`;
writeFileSync(`${BUILD}cross-engine.md`, md);
writeFileSync(
  `${BUILD}cross-engine.json`,
  `${JSON.stringify({ versions, rows }, null, 2)}\n`,
);
console.log(md);
