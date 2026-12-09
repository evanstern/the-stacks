// Node port of docs/design/design-system/round-5/texture-gen.py (spec 142, T003).
// Writes apps/web/app/styles/textures.css. Flags: --json <path>, --check.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PATHS, read, tokenBlocks } from "./texture-source.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const CSS_PATH = resolve(HERE, "../app/styles/textures.css");

// Python: urllib.parse.quote(s, safe=" ='/:.,-()")
const SAFE = new Set(" ='/:.,-()");
const quote = (s) => {
  let out = "";
  for (const ch of s) {
    if (/[A-Za-z0-9_.~-]/.test(ch) || SAFE.has(ch)) out += ch;
    else
      for (const b of Buffer.from(ch, "utf8"))
        out += `%${b.toString(16).toUpperCase().padStart(2, "0")}`;
  }
  return out;
};

// Python '%.10g'
const g10 = (x) => {
  const s = Number(x).toPrecision(10);
  if (s.includes("e")) {
    const [m, e] = s.split("e");
    const mant = m.includes(".") ? m.replace(/0+$/, "").replace(/\.$/, "") : m;
    const n = Number(e);
    return `${mant}e${n < 0 ? "-" : "+"}${String(Math.abs(n)).padStart(2, "0")}`;
  }
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\.$/, "") : s;
};
// Python f"{k:.3f}"
// toFixed rounds exact ties up; Python rounds them half-to-even, so handle ties here.
const f3 = (x) => {
  const full = Math.abs(x).toFixed(80);
  const dot = full.indexOf(".");
  const tail = full.slice(dot + 4);
  const head = full.slice(0, dot + 4);
  if (/^50*$/.test(tail)) {
    const even = Number(head[head.length - 1]) % 2 === 0;
    const body = even
      ? head
      : (Number(head.replace(".", "")) + 1)
          .toString()
          .padStart(4, "0")
          .replace(/(\d{3})$/, ".$1");
    return (x < 0 ? "-" : "") + body;
  }
  return x.toFixed(3);
};

function svg(size, freq, oct, rgb, k, c, seed = 3) {
  const [r, g, b] = rgb;
  const s =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>` +
    `<filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='${oct}' seed='${seed}' stitchTiles='stitch'/>` +
    `<feColorMatrix values='0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} ${f3(k)} 0 0 0 ${f3(c)}'/></filter>` +
    `<rect width='100%' height='100%' filter='url(#n)'/></svg>`;
  return `url("data:image/svg+xml,${quote(s)}")`;
}

const PL = [0.5, 0.38, 0.22],
  PD = [0.08, 0.05, 0.02];
const SL = [0.26, 0.31, 0.37],
  SD = [0.01, 0.015, 0.025];

const fibre = (rgb, s) => [
  svg(180, g10(135 / 180), 2, rgb, 0.5 * s, -0.16 * s, 7),
  svg(300, `${g10(9 / 300)} ${g10(210 / 300)}`, 2, rgb, 0.5 * s, -0.2 * s, 11),
  svg(1024, g10(6 / 1024), 4, rgb, 0.75 * s, -0.27 * s),
];
const mottle = (rgb, s) => [
  svg(180, g10(135 / 180), 2, rgb, 0.45 * s, -0.15 * s, 5),
  svg(1024, g10(7 / 1024), 4, rgb, 0.8 * s, -0.29 * s, 9),
];
const page = (rgb, s) => [
  svg(2048, g10(10 / 2048), 4, rgb, 0.75 * s, -0.27 * s, 21),
  svg(2048, g10(9 / 2048), 3, rgb, 0.6 * s, -0.22 * s, 33),
];

// Each key holds its layer list. Arrays, not joined strings, so buildCss can lay them out.
// Strengths per theme and key. Keep equal to round-5/texture-gen.py (the
// test compares the output to textures.json).
export const STRENGTH = {
  light: {
    fibre: 0.75,
    "parchment-mottle": 0.75,
    "stone-mottle": 0.62,
    page: 0.4,
  },
  dark: { fibre: 1.2, "parchment-mottle": 1.5, "stone-mottle": 1.5, page: 0.4 },
};
const layers = () => ({
  light: {
    fibre: fibre(PL, STRENGTH.light.fibre),
    "parchment-mottle": mottle(PL, STRENGTH.light["parchment-mottle"]),
    "stone-mottle": mottle(SL, STRENGTH.light["stone-mottle"]),
    page: page(PL, STRENGTH.light.page),
  },
  dark: {
    fibre: fibre(PD, STRENGTH.dark.fibre),
    "parchment-mottle": mottle(PD, STRENGTH.dark["parchment-mottle"]),
    "stone-mottle": mottle(SD, STRENGTH.dark["stone-mottle"]),
    page: page(PD, STRENGTH.dark.page),
  },
});

const joinTheme = (theme) =>
  Object.fromEntries(Object.entries(theme).map(([k, v]) => [k, v.join(", ")]));

export const textures = () => {
  const L = layers();
  return { light: joinTheme(L.light), dark: joinTheme(L.dark) };
};

const KEYS = ["fibre", "parchment-mottle", "stone-mottle", "page"];

// ---- Raster form (spec 142, T016, research R16, operator ruling 2026-12-09).
// The SVG above stays the source. rasterize-textures.mjs renders each tile in
// Chromium and encodes WebP into public/textures/. Per key:
//   grain tiles (180px, 300px): alpha, 1x, plain.
//   big layer (1024px; the page's two 2048px layers merge into one): opaque,
//   flattened onto its ground token, rendered at 1/BIG_SCALE, one file for
//   every DPR (CSS scales it back up). Dark stone is lossless.
// A tile file is named by the hash of everything that shaped its pixels, the
// baked ground colour included, so a token change renames the file.
export const TILE_DIR = "/textures";
export const BIG_SCALE = 2;
export const WEBP_QUALITY = 70; // grain tiles
// Opaque big tiles: q70 left a 1-2 level step across the wrap (independent
// quantisation of the first and last column), a visible seam on light grounds.
export const OPAQUE_QUALITY = 100;
// The ground each key's opaque tile is flattened onto.
export const BAKE_TOKEN = {
  fibre: "parchment",
  "parchment-mottle": "parchment",
  "stone-mottle": "stone",
  page: "background",
};
export const isLossless = (theme, key) =>
  theme === "dark" && key === "stone-mottle";
const sizeOf = (u) => Number(u.match(/width='(\d+)'/)[1]);
const urlCss = (name) => `url("${TILE_DIR}/${name}.webp")`;

// Ground colours from the app.css token blocks: { light: {parchment, stone, background}, dark: {...} }.
export function bakedGrounds(appCss) {
  const b = tokenBlocks(appCss);
  const pick = (block) =>
    Object.fromEntries(
      ["parchment", "stone", "background"].map((n) => {
        const m = block.match(new RegExp(`--${n}:\\s*([^;]+);`));
        if (!m) throw new Error(`--${n} not found in an app.css token block`);
        return [n, m[1].trim().toLowerCase()];
      }),
    );
  return { light: pick(b.light), dark: pick(b.dark) };
}

const tileName = (spec) =>
  createHash("sha256")
    .update(
      JSON.stringify([
        spec.svgs,
        spec.size,
        spec.scale,
        spec.bake,
        spec.lossless,
        spec.quality,
      ]),
    )
    .digest("hex")
    .slice(0, 12);

// One key, one theme: its SVG layer list in, tile specs and token values out.
// `svgs` is a list of `url("data:...")` strings; `bake` the ground colour.
export function rasterTokens(key, svgs, { bake, lossless = false }) {
  const spec = (list, big) => {
    const s = {
      svgs: list,
      size: sizeOf(list[0]),
      scale: big ? BIG_SCALE : 1,
      bake: big ? bake : null,
      lossless: big ? lossless : false,
      quality: big ? OPAQUE_QUALITY : WEBP_QUALITY,
    };
    return { ...s, name: tileName(s) };
  };
  const grain = svgs
    .filter((u) => sizeOf(u) < 1024)
    .map((u) => spec([u], false));
  const big = spec(
    svgs.filter((u) => sizeOf(u) >= 1024),
    true,
  );
  const tokens =
    key === "page"
      ? { "tex-page": urlCss(big.name) }
      : {
          [`tex-${key}`]: grain.map((g) => urlCss(g.name)).join(", "),
          [`tex-${key}-lf`]: urlCss(big.name),
        };
  return { tokens, specs: [...grain, big] };
}

// Every theme and key, for the CSS and the rasteriser.
export function rasterAll(bakes = bakedGrounds(read(PATHS.appCss))) {
  const L = layers();
  const out = {};
  for (const theme of ["light", "dark"])
    out[theme] = Object.fromEntries(
      KEYS.map((k) => [
        k,
        rasterTokens(k, L[theme][k], {
          bake: bakes[theme][BAKE_TOKEN[k]],
          lossless: isLossless(theme, k),
        }),
      ]),
    );
  return out;
}

// Distinct tile specs across both themes.
export function tiles(bakes) {
  const seen = new Map();
  for (const theme of Object.values(rasterAll(bakes)))
    for (const { specs } of Object.values(theme))
      for (const s of specs) seen.set(s.name, s);
  return [...seen.values()];
}

export function buildCss(bakes) {
  const R = rasterAll(bakes);
  // Biome form: past 80 columns a list breaks after the colon, then one layer per line.
  const decl = (indent, name, value) => {
    const one = `${indent}--${name}: ${value};`;
    if (one.length <= 80 || !value.includes(", ")) return `${one}\n`;
    const two = `${indent}--${name}:\n${indent}  ${value};`;
    if (two.split("\n")[1].length <= 80) return `${two}\n`;
    return `${indent}--${name}:\n${value
      .split(", ")
      .map((l) => `${indent}  ${l}`)
      .join(",\n")};\n`;
  };
  const decls = (theme, indent) =>
    KEYS.flatMap((k) =>
      Object.entries(R[theme][k].tokens).map(([name, value]) =>
        decl(indent, name, value),
      ),
    ).join("");
  return (
    `/*\n * GENERATED by apps/web/scripts/texture-gen.mjs. Do not hand-edit.\n` +
    ` * Each url() is a Chromium raster of an SVG feTurbulence tile, named by the hash of its\n` +
    ` * SVG, size, scale, baked ground colour and encoding. Files: apps/web/public/textures/.\n` +
    ` * Regenerate with: pnpm --filter @the-stacks/web textures:raster\n` +
    ` * Same three-block shape as app.css: light, dark by media query, dark by [data-theme].\n */\n` +
    `:root {\n${decls("light", "  ")}}\n\n` +
    `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n${decls("dark", "    ")}  }\n}\n\n` +
    `:root[data-theme="dark"] {\n${decls("dark", "  ")}}\n`
  );
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const args = process.argv.slice(2);
  const ji = args.indexOf("--json");
  if (ji >= 0) {
    if (!args[ji + 1]) {
      console.error("--json needs a path");
      process.exit(2);
    }
    writeFileSync(args[ji + 1], JSON.stringify(textures(), null, 1));
  } else if (args.includes("--check")) {
    let cur = "";
    try {
      cur = readFileSync(CSS_PATH, "utf8");
    } catch {}
    if (cur !== buildCss()) {
      console.error(
        "textures.css is stale. Run: pnpm --filter @the-stacks/web textures:raster",
      );
      process.exit(1);
    }
  } else {
    writeFileSync(CSS_PATH, buildCss());
  }
}
