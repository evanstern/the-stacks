// Texture generator contract (spec 142, TASK-0389 T005). The generator's --json
// output must equal round-5/textures.json, and the committed textures.css must
// equal what the generator produces now.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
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

test("committed textures.css equals the generator output", async () => {
  const { buildCss } = await import(GEN);
  assert.equal(readFileSync(CSS, "utf8"), buildCss());
  const run = spawnSync(process.execPath, [GEN, "--check"], {
    encoding: "utf8",
  });
  assert.equal(run.status, 0, run.stderr);
});
