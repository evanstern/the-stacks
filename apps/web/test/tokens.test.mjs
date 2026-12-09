// Token source test (spec 142, T007, contracts/tokens.md). Every row of the
// contract's tables is asserted: the app.css value equals its source, in each
// block the contract requires. Sources: palettes.json (P:), the reference
// page's <style> blocks (R:), the reference's texture values (T:, via
// textures.css). Values are compared after normalising whitespace, hex case
// and leading zeros, because Biome rewrites `rgba(60,40,20,.18)` to
// `rgba(60, 40, 20, 0.18)`.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  BAKE_TOKEN,
  isLossless,
  rasterTokens,
} from "../scripts/texture-gen.mjs";

const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
const appCss = read("../app/app.css");
const texCss = read("../app/styles/textures.css");
const refHtml = read(
  "../../../docs/design/design-system/round-5/b5b-mechanics.html",
);
const palettes = JSON.parse(
  read("../../../docs/design/design-system/round-5/palettes.json"),
).B5;

// Declarations in order: `--name: value;`. Values are hex, rgba(...), lengths,
// var() chains, font stacks, or url("data:...") texture lists.
function decls(block) {
  const out = [];
  for (const m of block.matchAll(
    /--([\w-]+)\s*:\s*((?:url\("[^"]*"\)|[^;])+?)\s*;/g,
  )) {
    out.push([m[1], m[2]]);
  }
  return out;
}

function norm(v) {
  return v
    .replace(/\s+/g, "")
    .toLowerCase()
    .replace(/(?<![\d.])0\.(\d)/g, ".$1")
    .replace(/(\.\d*[1-9])0+(?!\d)/g, "$1");
}

// Body of the first `{ ... }` whose opening matches `opener`, brace-balanced.
function blockAfter(src, opener) {
  const start = src.search(opener);
  assert.ok(start >= 0, `block not found: ${opener}`);
  const open = src.indexOf(
    "{",
    start + src.slice(start).match(opener)[0].length - 1,
  );
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    if (src[i] === "{") depth++;
    else if (src[i] === "}" && --depth === 0) return src.slice(open + 1, i);
  }
  assert.fail(`unbalanced block: ${opener}`);
}

const BLOCKS = {
  light: /^:root\s*\{/m,
  dark: /@media\s*\(prefers-color-scheme:\s*dark\)\s*\{\s*:root:not\(\[data-theme=["']?light["']?\]\)\s*\{/,
  themeDark: /:root\[data-theme=["']?dark["']?\]\s*\{/,
};

function blocksOf(src) {
  return {
    light: blockAfter(src, BLOCKS.light),
    dark: blockAfter(src, BLOCKS.dark),
    themeDark: blockAfter(src, BLOCKS.themeDark),
  };
}

const app = blocksOf(appCss);
const tex = blocksOf(texCss);
const ref = blocksOf(refHtml);
const toMap = (b) => Object.fromEntries(decls(b));
const appMap = {
  light: toMap(app.light),
  dark: toMap(app.dark),
  themeDark: toMap(app.themeDark),
};
const texMap = {
  light: toMap(tex.light),
  dark: toMap(tex.dark),
  themeDark: toMap(tex.themeDark),
};
const refMap = {
  light: toMap(ref.light),
  dark: toMap(ref.dark),
  themeDark: toMap(ref.themeDark),
};
const paletteTheme = { light: "light", dark: "dark", themeDark: "dark" };

const P = (key) => (theme) => palettes[paletteTheme[theme]][key];
const R = (name) => (theme) => refMap[theme][name];

// [app token, source function]. All three blocks unless listed in ROOT_ONLY.
const ROWS = [
  ["background", P("page")],
  ["foreground", P("ink")],
  ["card", P("surface")],
  ["card-foreground", P("ink")],
  ["popover", P("surface")],
  ["popover-foreground", P("ink")],
  ["primary", P("accent-fill")],
  ["primary-foreground", P("on-accent")],
  ["secondary", P("sunk")],
  ["secondary-foreground", P("ink")],
  ["muted", P("sunk")],
  ["muted-foreground", P("muted")],
  ["accent", P("sunk")],
  ["accent-foreground", P("ink")],
  ["destructive", P("danger")],
  ["destructive-surface", R("danger-surface")],
  ["ok", P("ok")],
  ["ok-surface", R("ok-surface")],
  ["proc", P("proc")],
  ["proc-surface", R("proc-surface")],
  ["queued-surface", P("sunk")],
  ["border", R("border")],
  ["input", P("input")],
  ["ring", P("ring")],
  ["mark", R("mark")],
  ["mark-foreground", P("ink")],
  ["sidebar", P("surface")],
  ["sidebar-foreground", P("ink")],
  ["sidebar-primary", P("accent-fill")],
  ["sidebar-primary-foreground", P("on-accent")],
  ["sidebar-accent", P("sunk")],
  ["sidebar-accent-foreground", P("ink")],
  ["sidebar-border", R("border")],
  ["sidebar-ring", P("ring")],
  ["link", P("link")],
  ["rubric", P("accent")],
  ["parchment", P("parchment")],
  ["stone", P("stone")],
  ["frame", P("frame")],
  ["stone-frame", P("stone-frame")],
  ["cap", P("cap")],
  ["stone-cap", P("stone-cap")],
  ["cell", P("cell")],
  ["cell2", P("cell2")],
  ["stone-cell", P("stone-cell")],
  ["stone-cell2", P("stone-cell2")],
  ["parchment-vignette", P("parchment-vignette")],
  ["stone-vignette", P("stone-vignette")],
  ["shadow", P("shadow")],
  ["lift", R("lift")],
  ["entity-spell", P("spell")],
  ["entity-condition", P("condition")],
  ["entity-action", P("action")],
  ["entity-rule", P("rule")],
  ["entity-item", P("item")],
  ["entity-monster", P("monster")],
];

// Tokens that are not colours exist only in :root (contract rule: colour
// tokens go in all three blocks).
const ROOT_ONLY = [
  ["radius", () => refMap.light.radius],
  ["radius-material", () => "6px"],
];

const TEXTURES = [
  "tex-fibre",
  "tex-parchment-mottle",
  "tex-stone-mottle",
  "tex-page",
];

// The texture reference is round-5/textures.json, which texture-gen.py writes.
// The frozen mockup keeps the pre-measurement textures (Gate 1 strengths, the
// stone colour, the seam fix), so it is no longer the texture source.
const texturesJson = JSON.parse(
  read("../../../docs/design/design-system/round-5/textures.json"),
);
const JSON_KEY = {
  "tex-fibre": "fibre",
  "tex-parchment-mottle": "parchment-mottle",
  "tex-stone-mottle": "stone-mottle",
  "tex-page": "page",
};

for (const theme of ["light", "dark", "themeDark"]) {
  test(`${theme}: every contract row equals its source`, () => {
    for (const [token, source] of ROWS) {
      const want = source(theme);
      assert.ok(
        want !== undefined,
        `no source value for --${token} (${theme})`,
      );
      const got = appMap[theme][token];
      assert.ok(
        got !== undefined,
        `--${token} missing from app.css (${theme})`,
      );
      assert.equal(
        norm(got),
        norm(want),
        `--${token} (${theme}): app.css has ${got}, source has ${want}`,
      );
    }
  });

  test(`${theme}: textures.css tokens are the raster of the reference textures`, () => {
    // The reference SVG layers (round-5/textures.json, which texture-gen.py writes;
    // the frozen mockup predates the Gate 1 and seam fixes) go through the generator's raster naming with the ground
    // colours from app.css. The names hash the SVG, so a tile not derived from
    // the reference SVG, or baked on another ground colour, cannot match.
    for (const token of TEXTURES) {
      const key = JSON_KEY[token];
      const svgs =
        texturesJson[theme === "light" ? "light" : "dark"][key].split(
          /,\s*(?=url\()/,
        );
      const { tokens } = rasterTokens(key, svgs, {
        bake: appMap[theme][BAKE_TOKEN[key]].toLowerCase(),
        lossless: isLossless(theme === "light" ? "light" : "dark", key),
      });
      for (const [name, want] of Object.entries(tokens)) {
        const got = texMap[theme][name];
        assert.ok(
          got !== undefined,
          `--${name} missing from textures.css (${theme})`,
        );
        assert.equal(
          norm(got),
          norm(want),
          `--${name} (${theme}) differs from its source`,
        );
      }
    }
  });
}

test("root-only tokens equal their source and stay out of the dark blocks", () => {
  for (const [token, source] of ROOT_ONLY) {
    assert.equal(
      norm(appMap.light[token] ?? ""),
      norm(source()),
      `--${token}: app.css :root differs from its source`,
    );
    for (const theme of ["dark", "themeDark"]) {
      assert.equal(
        appMap[theme][token],
        undefined,
        `--${token} must not appear in the ${theme} block`,
      );
    }
  }
});

test("no stray colour tokens: each app block holds exactly the contract's tokens", () => {
  const expected = new Set([
    ...ROWS.map(([t]) => t),
    ...ROOT_ONLY.map(([t]) => t),
  ]);
  for (const theme of ["light", "dark", "themeDark"]) {
    for (const name of Object.keys(appMap[theme])) {
      assert.ok(
        expected.has(name),
        `--${name} (${theme}) is not in the contract`,
      );
    }
  }
});

test("the two dark blocks are byte-identical (SC-006)", () => {
  const flat = (b) => decls(b).map(([n, v]) => [n, norm(v)]);
  assert.deepEqual(flat(app.dark), flat(app.themeDark), "app.css dark blocks");
  assert.deepEqual(
    flat(tex.dark),
    flat(tex.themeDark),
    "textures.css dark blocks",
  );
  const dedent = (s) =>
    s
      .split("\n")
      .map((l) => l.trim())
      .join("\n");
  assert.equal(dedent(app.dark), dedent(app.themeDark));
});

test("@theme font stacks equal the reference", () => {
  const theme = toMap(blockAfter(appCss, /@theme\s*\{/));
  for (const name of ["font-serif", "font-sans", "font-mono"]) {
    assert.ok(theme[name], `--${name} missing from @theme`);
    // contracts/tokens.md: after T034 the serif is "Literata" (OQ4), then the reference stack.
    const expected =
      name === "font-serif"
        ? `"Literata", ${refMap.light[name]}`
        : refMap.light[name];
    assert.equal(norm(theme[name]), norm(expected), `--${name}`);
  }
});

test("@theme inline aliases every colour token, and --radius-sm floors at 2px", () => {
  const inline = toMap(blockAfter(appCss, /@theme inline\s*\{/));
  const colour = /^(#[0-9a-f]{3,8}|rgba?\()/i;
  for (const [name, value] of Object.entries(appMap.light)) {
    if (!colour.test(value)) continue;
    assert.equal(
      inline[`color-${name}`],
      `var(--${name})`,
      `--color-${name} alias missing or wrong`,
    );
  }
  assert.equal(
    norm(inline["radius-sm"]),
    norm("max(2px, calc(var(--radius) - 4px))"),
  );
});
