// Texture generator contract (spec 142, TASK-0389 T005). The generator's --json
// output must equal round-5/textures.json, and the committed textures.css must
// equal what the generator produces now.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import {
  floors,
  luminanceOfHex,
  seamOk,
  sourceSha256,
} from "../scripts/texture-source.mjs";

const GEN = new URL("../scripts/texture-gen.mjs", import.meta.url).pathname;
const CSS = new URL("../app/styles/textures.css", import.meta.url).pathname;
const EXPECTED = new URL(
  "../../../docs/design/design-system/round-5/textures.json",
  import.meta.url,
).pathname;

const KEYS = ["fibre", "parchment-mottle", "stone-mottle", "page"];
const THEMES = ["light", "dark"];

test("generator --json equals round-5 textures.json for all 8 values", () => {
  const dir = mkdtempSync(join(tmpdir(), "textures-"));
  try {
    const out = join(dir, "textures.json");
    const run = spawnSync(process.execPath, [GEN, "--json", out], {
      encoding: "utf8",
    });
    assert.equal(run.status, 0, run.stderr);
    const got = JSON.parse(readFileSync(out, "utf8"));
    const want = JSON.parse(readFileSync(EXPECTED, "utf8"));
    for (const theme of THEMES) {
      for (const key of KEYS) {
        assert.equal(
          got[theme][key],
          want[theme][key],
          `${theme}/${key} differs`,
        );
      }
    }
    assert.deepEqual(got, want);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

const REGEN =
  "Textures are stale. Run `pnpm --filter @the-stacks/web textures:raster`.";

test("committed textures.css equals the generator output", async () => {
  const { buildCss } = await import(GEN);
  assert.equal(readFileSync(CSS, "utf8"), buildCss(), REGEN);
  const run = spawnSync(process.execPath, [GEN, "--check"], {
    encoding: "utf8",
  });
  assert.equal(run.status, 0, run.stderr);
});

// ---- Raster form (spec 142, T016): the tiles in public/textures/ are the
// files textures.css names, each as rasterised, within the 600 KB budget.

const TEX_DIR = new URL("../public/textures/", import.meta.url);
const manifest = JSON.parse(
  readFileSync(new URL("manifest.json", TEX_DIR), "utf8"),
);

test("textures.css names every tile file, and every tile file is named", () => {
  const named = new Set(
    [
      ...readFileSync(CSS, "utf8").matchAll(/url\("\/textures\/([^"]+)"\)/g),
    ].map((m) => m[1]),
  );
  const onDisk = new Set(
    readdirSync(TEX_DIR).filter((f) => f !== "manifest.json"),
  );
  assert.deepEqual([...named].sort(), [...onDisk].sort(), REGEN);
  assert.deepEqual(
    [...onDisk].sort(),
    Object.keys(manifest.files).sort(),
    REGEN,
  );
});

test("each tile file matches its recorded hash (no hand edits, no partial writes)", () => {
  for (const [file, rec] of Object.entries(manifest.files)) {
    const buf = readFileSync(new URL(file, TEX_DIR));
    assert.equal(buf.length, rec.bytes, `${file}: size changed. ${REGEN}`);
    assert.equal(
      createHash("sha256").update(buf).digest("hex"),
      rec.sha256,
      `${file}: content changed. ${REGEN}`,
    );
  }
});

test("total tile bytes stay within the 600 KB budget", () => {
  const total = Object.values(manifest.files).reduce((n, r) => n + r.bytes, 0);
  assert.equal(total, manifest.totalBytes);
  assert.ok(total <= 600 * 1024, `${total} B exceeds 600 KB`);
});

test("a ground token change renames the tiles baked on it", async () => {
  // The baked ground colour is part of each opaque tile's name, so the
  // freshness comparison above fails when --parchment, --stone or --background
  // changes in app.css.
  const { buildCss, bakedGrounds } = await import(GEN);
  const bakes = bakedGrounds(
    readFileSync(new URL("../app/app.css", import.meta.url), "utf8"),
  );
  for (const [theme, token] of [
    ["light", "parchment"],
    ["light", "stone"],
    ["light", "background"],
    ["dark", "parchment"],
    ["dark", "stone"],
    ["dark", "background"],
  ]) {
    const changed = structuredClone(bakes);
    changed[theme][token] = "#010203";
    assert.notEqual(
      buildCss(changed),
      buildCss(bakes),
      `${theme} --${token} is not baked into a tile name`,
    );
  }
});

// ---- Gate 1 (spec 142, T013): the committed measurement, checked without a
// browser. Re-measure with `pnpm --filter @the-stacks/web textures:measure`.

const measured = JSON.parse(
  readFileSync(
    new URL("../app/styles/texture-measurements.json", import.meta.url),
    "utf8",
  ),
);
const LIMITS = floors();
const GROUNDS = ["parchment-fibre", "parchment-mottle", "stone", "page"];
const ENGINE_NAMES = ["chromium", "webkit", "firefox"];

test("Gate 1: measurements are fresh for the current tokens, textures and materials", () => {
  assert.equal(
    measured.sourceSha256,
    sourceSha256(),
    "Textures changed. Run `pnpm --filter @the-stacks/web textures:measure`.",
  );
});

test("Gate 1: all 3 engines x 2 ratios x 2 themes x 4 grounds are present (48 samples)", () => {
  let count = 0;
  for (const engine of ENGINE_NAMES) {
    for (const dpr of ["dpr1", "dpr2"]) {
      for (const theme of ["light", "dark"]) {
        for (const ground of GROUNDS) {
          const s = measured.engines?.[engine]?.[dpr]?.[theme]?.[ground];
          assert.ok(s, `missing sample ${engine}/${dpr}/${theme}/${ground}`);
          assert.ok(
            s.n > 0,
            `empty sample ${engine}/${dpr}/${theme}/${ground}`,
          );
          count++;
        }
      }
    }
  }
  assert.equal(count, 48);
});

test("Gate 1: light floors hold (p0.5 luminance at or above the declared floor)", () => {
  const fails = [];
  for (const [engine, byDpr] of Object.entries(measured.engines)) {
    for (const [dpr, themes] of Object.entries(byDpr)) {
      for (const ground of GROUNDS) {
        const s = themes.light[ground];
        const floor = LIMITS.light[ground];
        if (luminanceOfHex(s["p0.5"]) < luminanceOfHex(floor)) {
          fails.push(
            `${engine}/${dpr}/light/${ground}: p0.5 ${s["p0.5"]} below floor ${floor}`,
          );
        }
      }
    }
  }
  assert.deepEqual(fails, []);
});

test("Gate 1: dark ceilings hold (p99.5 luminance at or below the declared ceiling)", () => {
  const fails = [];
  for (const [engine, byDpr] of Object.entries(measured.engines)) {
    for (const [dpr, themes] of Object.entries(byDpr)) {
      for (const ground of GROUNDS) {
        const s = themes.dark[ground];
        const ceil = LIMITS.dark[ground];
        if (luminanceOfHex(s["p99.5"]) > luminanceOfHex(ceil)) {
          fails.push(
            `${engine}/${dpr}/dark/${ground}: p99.5 ${s["p99.5"]} above ceiling ${ceil}`,
          );
        }
      }
    }
  }
  assert.deepEqual(fails, []);
});

test("Gate 1: both wide windows are covered by one tile and meet the page limits", () => {
  for (const size of ["2560x1440", "3840x2160"]) {
    const w = measured.wide?.[size];
    assert.ok(w, `missing wide entry ${size}`);
    assert.equal(w.tileCoversViewport, true, `${size}: tile does not cover`);
    assert.ok(
      luminanceOfHex(w.light["p0.5"]) >= luminanceOfHex(LIMITS.light.page),
      `${size} light p0.5 ${w.light["p0.5"]} below floor-page`,
    );
    assert.ok(
      luminanceOfHex(w.dark["p99.5"]) <= luminanceOfHex(LIMITS.dark.page),
      `${size} dark p99.5 ${w.dark["p99.5"]} above ceil-page`,
    );
  }
});

test("Gate 1: the accessibility drop leaves no texture (every number under 0.5)", () => {
  for (const [engine, byQuery] of Object.entries(measured.accessibilityDrop)) {
    for (const [query, grounds] of Object.entries(byQuery)) {
      if (grounds === "unsupported") {
        assert.notEqual(engine, "chromium", "chromium must report numbers");
        continue;
      }
      for (const [ground, v] of Object.entries(grounds)) {
        assert.ok(
          typeof v === "number" && v < 0.5,
          `${engine}/${query}/${ground}: ${v}`,
        );
      }
    }
  }
  for (const query of ["forced-colors", "contrast-more"]) {
    assert.equal(
      typeof measured.accessibilityDrop.chromium?.[query],
      "object",
      `chromium has no numbers for ${query}`,
    );
  }
});

test("materials.css drops textures for forced colours and more contrast on every material class and body", () => {
  const src = readFileSync(
    new URL("../app/styles/materials.css", import.meta.url),
    "utf8",
  );
  const m = src.match(
    /@media\s*\(forced-colors:\s*active\),\s*\(prefers-contrast:\s*more\)\s*\{([^{}]*)\{([^}]*)\}/,
  );
  assert.ok(m, "accessibility drop block missing from materials.css");
  const selectors = m[1].split(",").map((s) => s.trim());
  for (const cls of [
    ".parchment-fibre",
    ".parchment-mottle",
    ".stone",
    ".stone-chip",
    ".end-caps",
    "body",
  ]) {
    assert.ok(selectors.includes(cls), `drop block omits ${cls}`);
  }
  assert.match(m[2], /background-image:\s*none/);
});

test("Gate 1: no tile has a seam (wrap step at most 1 level or 2x the adjacent step, both axes)", () => {
  const files = Object.keys(manifest.files).sort();
  assert.deepEqual(Object.keys(measured.seams ?? {}).sort(), files, REGEN);
  const fails = [];
  for (const [file, s] of Object.entries(measured.seams)) {
    if (!seamOk(s.wrapX, s.adjacentX) || !seamOk(s.wrapY, s.adjacentY)) {
      fails.push(
        `${file} ${s.label}: wrapX ${s.wrapX} (adjacent ${s.adjacentX}), wrapY ${s.wrapY} (adjacent ${s.adjacentY})`,
      );
    }
  }
  assert.deepEqual(fails, []);
});
