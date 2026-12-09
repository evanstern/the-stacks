// Gate 3: performance bar (spec 142, contracts/texture-gates.md).
// Run: pnpm --filter @the-stacks/web textures:perf
// Stream mode in each engine, headless, at 1280x900 and 390x844, ratio 1 and
// 2, light theme; plus the wide run at 2560x1440 in Chromium. Each point is
// the median of 3 runs. The control repeats the run with contrast: 'more'
// emulated, which drops the textures.

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ENGINES, machine } from "./texture-browser.mjs";
import { buildHarness } from "./texture-harness.mjs";
import { PATHS } from "./texture-source.mjs";

const OUT = fileURLToPath(new URL("perf.json", PATHS.buildDir));
const SPEED = 3000; // px/s
const RUNS = 3;
const BAR = { p95: 20, max: 50, p95Delta: 4, loadDelta: 150 };

const dir = mkdtempSync(join(tmpdir(), "texture-perf-"));
const file = join(dir, "stream.html");
writeFileSync(file, buildHarness({ mode: "stream", theme: "light" }));
const url = pathToFileURL(file).href;

const pct = (sorted, q) => sorted[Math.floor(q * (sorted.length - 1))];
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

async function runOnce(browser, vp, dpr, control) {
  const ctx = await browser.newContext({
    viewport: { width: vp[0], height: vp[1] },
    deviceScaleFactor: dpr,
  });
  const page = await ctx.newPage();
  await page.emulateMedia({
    colorScheme: "light",
    ...(control ? { contrast: "more" } : {}),
  });
  await page.addInitScript(() => {
    window.addEventListener("load", () =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          window.__loadMs = performance.now();
        }),
      ),
    );
  });
  await page.goto(url, { waitUntil: "load" });
  await page.waitForFunction(() => window.__loadMs !== undefined);
  const loadMs = await page.evaluate(() => window.__loadMs);
  await page.waitForTimeout(300);
  const frames = await page.evaluate(
    (speed) =>
      new Promise((resolve) => {
        const el = document.getElementById("stream-scroll");
        const max = el.scrollHeight - el.clientHeight;
        const stamps = [];
        let t0 = null;
        const tick = (t) => {
          if (t0 === null) t0 = t;
          stamps.push(t);
          const y = ((t - t0) / 1000) * speed;
          el.scrollTop = Math.min(y, max);
          if (y < max) requestAnimationFrame(tick);
          else resolve(stamps);
        };
        requestAnimationFrame(tick);
      }),
    SPEED,
  );
  await ctx.close();
  const first = frames[0];
  const intervals = [];
  for (let i = 1; i < frames.length; i++) {
    if (frames[i] - first < 500) continue; // drop the first 500 ms
    intervals.push(frames[i] - frames[i - 1]);
  }
  const sorted = [...intervals].sort((a, b) => a - b);
  return {
    loadMs: Number(loadMs.toFixed(1)),
    frames: intervals.length,
    p95: Number(pct(sorted, 0.95).toFixed(2)),
    max: Number(sorted[sorted.length - 1].toFixed(2)),
  };
}

async function point(browser, vp, dpr, control) {
  const runs = [];
  for (let i = 0; i < RUNS; i++)
    runs.push(await runOnce(browser, vp, dpr, control));
  const mid = [...runs].sort((a, b) => a.p95 - b.p95)[1];
  return {
    ...mid,
    loadMs: median(runs.map((r) => r.loadMs)),
    runs,
  };
}

function judge(t, c) {
  const absTextured = t.p95 <= BAR.p95 && t.max <= BAR.max;
  const absControl = c.p95 <= BAR.p95 && c.max <= BAR.max;
  const waived = !absControl;
  const p95Delta = Number((t.p95 - c.p95).toFixed(2));
  const loadDelta = Number((t.loadMs - c.loadMs).toFixed(1));
  const checks = {
    p95: waived || t.p95 <= BAR.p95,
    max: waived || t.max <= BAR.max,
    p95Delta: p95Delta <= BAR.p95Delta,
    loadDelta: loadDelta <= BAR.loadDelta,
  };
  return {
    p95Delta,
    loadDelta,
    absoluteBarWaived: waived ? "control also misses" : undefined,
    absTextured,
    checks,
    pass: Object.values(checks).every(Boolean),
  };
}

const result = {
  measuredAt: new Date().toISOString(),
  machine: machine(),
  engineVersions: {},
  theme: "light",
  bar: BAR,
  scrollSpeedPxPerS: SPEED,
  runsPerPoint: RUNS,
  engines: {},
  wide: {},
};

try {
  for (const [name, type] of Object.entries(ENGINES)) {
    const browser = await type.launch();
    result.engineVersions[name] = browser.version();
    result.engines[name] = {};
    const points = [
      [[1280, 900], 1],
      [[1280, 900], 2],
      [[390, 844], 1],
      [[390, 844], 2],
    ];
    for (const [vp, dpr] of points) {
      const textured = await point(browser, vp, dpr, false);
      const control = await point(browser, vp, dpr, true);
      const verdict = judge(textured, control);
      result.engines[name][`${vp[0]}x${vp[1]}@${dpr}`] = {
        textured,
        control,
        ...verdict,
      };
      console.log(
        `${name} ${vp.join("x")}@${dpr}: tex p95 ${textured.p95} max ${textured.max} load ${textured.loadMs} | ctl p95 ${control.p95} max ${control.max} load ${control.loadMs} | ${verdict.pass ? "PASS" : "FAIL"}`,
      );
    }
    if (name === "chromium") {
      const vp = [2560, 1440];
      const textured = await point(browser, vp, 1, false);
      const control = await point(browser, vp, 1, true);
      const verdict = judge(textured, control);
      result.wide["2560x1440@1"] = { textured, control, ...verdict };
      console.log(
        `chromium wide 2560x1440: tex p95 ${textured.p95} max ${textured.max} | ctl p95 ${control.p95} max ${control.max} | ${verdict.pass ? "PASS" : "FAIL"}`,
      );
    }
    await browser.close();
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}

result.pass =
  Object.values(result.engines).every((e) =>
    Object.values(e).every((p) => p.pass),
  ) && Object.values(result.wide).every((p) => p.pass);
mkdirSync(fileURLToPath(PATHS.buildDir), { recursive: true });
writeFileSync(OUT, `${JSON.stringify(result, null, 2)}\n`);
console.log(`wrote ${OUT}; overall ${result.pass ? "PASS" : "FAIL"}`);
