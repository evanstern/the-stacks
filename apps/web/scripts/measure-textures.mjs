// Gate 1: measure the texture floors and ceilings (spec 142, contracts/
// texture-gates.md). Run: pnpm --filter @the-stacks/web textures:measure
// Needs Playwright's chromium, webkit and firefox builds.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  ENGINES,
  INSET,
  load,
  machine,
  shootGrounds,
  shootPage,
  THEMES,
} from "./texture-browser.mjs";
import { decodePng } from "./texture-image.mjs";
import { measureSeams } from "./texture-seams.mjs";
import { PATHS, sourceSha256 } from "./texture-source.mjs";

const OUT_JSON = fileURLToPath(PATHS.measurements);
const SHOTS = fileURLToPath(new URL("measure/", PATHS.buildDir));
mkdirSync(SHOTS, { recursive: true });

const strip = ({ n, "p0.5": a, p50, "p99.5": b, std }) => ({
  "p0.5": a,
  p50,
  "p99.5": b,
  n,
  std,
});

const result = {
  sourceSha256: sourceSha256(),
  measuredAt: new Date().toISOString(),
  machine: machine(),
  engineVersions: {},
  insetCssPx: INSET,
  stdUnit: "sRGB grey levels, 0..255",
  seams: await measureSeams(),
  engines: {},
  wide: {},
  webkitFixedAt390: null,
  accessibilityDrop: {},
};

for (const [name, type] of Object.entries(ENGINES)) {
  const browser = await type.launch();
  result.engineVersions[name] = browser.version();
  result.engines[name] = {};
  for (const dpr of [1, 2]) {
    const ctx = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: dpr,
    });
    const page = await ctx.newPage();
    const byTheme = {};
    for (const theme of THEMES) {
      await page.emulateMedia({ colorScheme: theme });
      const g = await shootGrounds(page, dpr, { theme });
      const p = await shootPage(page, { theme });
      byTheme[theme] = {};
      for (const [k, v] of Object.entries(g.stats))
        byTheme[theme][k] = strip(v);
      byTheme[theme].page = strip(p.stats);
      console.log(
        `${name} dpr${dpr} ${theme}:`,
        Object.entries(byTheme[theme])
          .map(([k, v]) => `${k} ${v["p0.5"]}/${v["p99.5"]}`)
          .join("  "),
      );
      if (dpr === 1) {
        writeFileSync(`${SHOTS}${name}-${theme}-dpr1-grounds.png`, g.shot);
      }
      if (dpr === 2) {
        const crop = await page.screenshot({
          type: "png",
          clip: { x: 0, y: 0, width: 400, height: 300 },
        });
        writeFileSync(`${SHOTS}${name}-${theme}-dpr2-page-crop.png`, crop);
      }
    }
    result.engines[name][`dpr${dpr}`] = byTheme;
    await ctx.close();
  }

  // Accessibility drop (dpr 1). Blocks carry no text here: forced colours
  // would repaint transparent text, and the drop is about the textures.
  result.accessibilityDrop[name] = {};
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 1,
  });
  for (const [label, media, query] of [
    ["forced-colors", { forcedColors: "active" }, "(forced-colors: active)"],
    ["contrast-more", { contrast: "more" }, "(prefers-contrast: more)"],
  ]) {
    const page = await ctx.newPage();
    let supported = true;
    try {
      await page.emulateMedia(media);
      supported = await page.evaluate((q) => matchMedia(q).matches, query);
    } catch {
      supported = false;
    }
    if (!supported) {
      result.accessibilityDrop[name][label] = "unsupported";
      await page.close();
      continue;
    }
    const worst = {};
    for (const theme of THEMES) {
      await page.emulateMedia({ ...media, colorScheme: theme });
      const g = await shootGrounds(page, 1, { theme, text: false });
      const p = await shootPage(page, { theme });
      for (const [k, v] of Object.entries({ ...g.stats, page: p.stats })) {
        worst[k] = Math.max(worst[k] ?? 0, v.std);
      }
    }
    result.accessibilityDrop[name][label] = worst;
    console.log(name, label, worst);
    await page.close();
  }
  await ctx.close();

  // Wide windows (Chromium only) and the WebKit fixed-attachment check.
  if (name === "chromium") {
    for (const [w, h] of [
      [2560, 1440],
      [3840, 2160],
    ]) {
      const ctx = await browser.newContext({
        viewport: { width: w, height: h },
      });
      const page = await ctx.newPage();
      const entry = {};
      for (const theme of THEMES) {
        await page.emulateMedia({ colorScheme: theme });
        const p = await shootPage(page, { theme });
        const bs = await page.evaluate(
          () => getComputedStyle(document.body).backgroundSize,
        );
        const px = bs.match(/[\d.]+px/g)?.map(Number.parseFloat) ?? [];
        const covers = px.length > 0 && px.every((v) => v >= Math.max(w, h));
        entry.backgroundSize = bs;
        entry.tileCoversViewport = (entry.tileCoversViewport ?? true) && covers;
        entry[theme] = {
          "p0.5": p.stats["p0.5"],
          p50: p.stats.p50,
          "p99.5": p.stats["p99.5"],
        };
        console.log(`wide ${w}x${h} ${theme}`, bs, entry[theme]);
      }
      result.wide[`${w}x${h}`] = entry;
      await ctx.close();
    }
  }
  if (name === "webkit") {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const page = await ctx.newPage();
    await load(page, { mode: "wide", theme: "light", height: 3000 });
    const clip = { x: 0, y: 0, width: 390, height: 400 };
    const a = decodePng(await page.screenshot({ type: "png", clip }));
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(400);
    const scrolled = await page.evaluate(() => window.scrollY);
    const b = decodePng(await page.screenshot({ type: "png", clip }));
    result.webkitFixedAt390 = scrolled > 0 && a.data.equals(b.data);
    result.webkitFixedScrollY = scrolled;
    console.log("webkit fixed at 390:", result.webkitFixedAt390, scrolled);
    await ctx.close();
  }
  await browser.close();
}

writeFileSync(OUT_JSON, `${JSON.stringify(result, null, 2)}\n`);
console.log(`wrote ${OUT_JSON}`);
