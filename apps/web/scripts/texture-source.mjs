// Shared source readers for the texture gates (spec 142, contracts/
// texture-gates.md). Used by the harness, the measure, cross-engine and perf
// scripts, and textures.test.mjs, so the token-block extraction and the source
// hash are defined once.

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const here = (rel) => new URL(rel, import.meta.url);

export const PATHS = {
  appCss: here("../app/app.css"),
  texturesCss: here("../app/styles/textures.css"),
  materialsCss: here("../app/styles/materials.css"),
  palettes: here("../../../docs/design/design-system/round-5/palettes.json"),
  seed: here("../../server/seeds/greyhollow-ford-duo.json"),
  measurements: here("../app/styles/texture-measurements.json"),
  buildDir: here("../../../docs/design/design-system/build/"),
};

export const read = (url) => readFileSync(url, "utf8");

// The same regexes tokens.test.mjs uses to find the three token blocks.
const BLOCKS = {
  light: /^:root\s*\{/m,
  dark: /@media\s*\(prefers-color-scheme:\s*dark\)\s*\{\s*:root:not\(\[data-theme=["']?light["']?\]\)\s*\{/,
  themeDark: /:root\[data-theme=["']?dark["']?\]\s*\{/,
};

// Body of the first `{ ... }` whose opening matches `opener`, brace-balanced.
function blockAfter(src, opener) {
  const start = src.search(opener);
  if (start < 0) throw new Error(`token block not found: ${opener}`);
  const open = src.indexOf(
    "{",
    start + src.slice(start).match(opener)[0].length - 1,
  );
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    if (src[i] === "{") depth++;
    else if (src[i] === "}" && --depth === 0) return src.slice(open + 1, i);
  }
  throw new Error(`unbalanced token block: ${opener}`);
}

export function tokenBlocks(appCss = read(PATHS.appCss)) {
  return {
    light: blockAfter(appCss, BLOCKS.light),
    dark: blockAfter(appCss, BLOCKS.dark),
    themeDark: blockAfter(appCss, BLOCKS.themeDark),
  };
}

// sha256 of: the light, dark (media query) and dark ([data-theme]) token block
// bodies as extracted above, then textures.css, then materials.css. Each part
// is followed by a NUL byte so the parts cannot run together.
export function sourceSha256() {
  const b = tokenBlocks();
  const parts = [
    b.light,
    b.dark,
    b.themeDark,
    read(PATHS.texturesCss),
    read(PATHS.materialsCss),
  ];
  const h = createHash("sha256");
  for (const p of parts) h.update(`${p}\0`);
  return h.digest("hex");
}

export function floors() {
  const b5 = JSON.parse(read(PATHS.palettes)).B5;
  return {
    light: {
      "parchment-fibre": b5.light["floor-parchment"],
      "parchment-mottle": b5.light["floor-parchment"],
      stone: b5.light["floor-stone"],
      page: b5.light["floor-page"],
    },
    dark: {
      "parchment-fibre": b5.dark["ceil-parchment"],
      "parchment-mottle": b5.dark["ceil-parchment"],
      stone: b5.dark["ceil-stone"],
      page: b5.dark["ceil-page"],
    },
  };
}

// WCAG relative luminance of a hex colour.
export function luminanceOfHex(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  return luminance((n >> 16) & 255, (n >> 8) & 255, n & 255);
}

const lin = (c) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
export function luminance(r, g, b) {
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

// Seam gate (spec 142, T016): a tile's wrap step (last column to first, last
// row to first) must be at most 1 grey level, or at most 2x the mean step
// between neighbouring columns (rows). Measured by texture-seams.mjs.
export const SEAM_GATE = { wrapMax: 1, adjacentFactor: 2 };
export const seamOk = (wrap, adjacent) =>
  wrap <= SEAM_GATE.wrapMax || wrap <= SEAM_GATE.adjacentFactor * adjacent;
