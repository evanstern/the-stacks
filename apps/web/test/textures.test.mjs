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
