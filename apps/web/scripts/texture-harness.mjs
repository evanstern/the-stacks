// Texture harness (spec 142, contracts/texture-gates.md). Builds one static
// HTML page in one of three modes:
//   grounds  one block per material ground, text present and transparent
//   stream   a 300-row stream inside an overflow-y container (table-view.tsx)
//   wide     an empty page (the page ground), optionally `height` px tall
// The token blocks come from app.css by the token test's regexes. textures.css
// and materials.css are inlined. Copy comes from the greyhollow-ford-duo seed.
//
// CLI: node texture-harness.mjs <grounds|stream|wide> <light|dark> <out.html>
// Open the file in Brave to look at it.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { PATHS, read, tokenBlocks } from "./texture-source.mjs";

// Block sizes in CSS px (contract).
export const GROUND_BLOCKS = [
  { ground: "parchment-fibre", cls: "parchment-fibre", w: 720, h: 400 },
  { ground: "parchment-mottle", cls: "parchment-mottle", w: 360, h: 200 },
  { ground: "stone", cls: "stone", w: 360, h: 300 },
];
export const GROUNDS_CLIP = { x: 0, y: 0, width: 1152, height: 772 };

function seedCopy() {
  const out = [];
  const walk = (o) => {
    if (typeof o === "string") {
      if (o.length >= 30 && /[a-z]/.test(o) && !/TASK-|SRD|licen/i.test(o))
        out.push(o.trim());
    } else if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === "object") Object.values(o).forEach(walk);
  };
  walk(JSON.parse(read(PATHS.seed)));
  return [...new Set(out)];
}

// Deterministic PRNG so a harness page is the same every time.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function css() {
  const b = tokenBlocks();
  return `
:root{${b.light}}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${b.dark}}}
:root[data-theme="dark"]{${b.themeDark}}
${read(PATHS.texturesCss)}
${read(PATHS.materialsCss)}
:root{--font-serif:ui-serif,"Iowan Old Style",Charter,Cambria,Georgia,serif;--font-sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
*{box-sizing:border-box}
body{margin:0;color:var(--foreground);font:14.5px/1.45 var(--font-sans)}
.g{overflow:hidden;font-family:var(--font-serif);font-size:16.5px;line-height:1.6}
.hidden-text,.hidden-text *{color:transparent !important;text-decoration:none !important}
.paper{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:6px 10px}
.stone-chip{display:inline-block;padding:0 6px;color:var(--muted-foreground);font-size:.75rem}
p{margin:2px 0}
`;
}

function page({ theme, body, bodyStyle = "", extraCss = "" }) {
  return `<!doctype html>
<html lang="en" data-theme="${theme}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>texture harness</title>
<style>${css()}${extraCss}</style></head>
<body style="${bodyStyle}">${body}</body></html>`;
}

function groundsBody({ text }) {
  const copy = seedCopy();
  const blocks = GROUND_BLOCKS.map((g, i) => {
    const paras = [0, 1, 2, 3, 4, 5]
      .map((k) => `<p>${esc(copy[(i * 7 + k * 3) % copy.length])}</p>`)
      .join("");
    return `<div class="g ${g.cls} hidden-text" data-ground="${g.ground}" style="width:${g.w}px;height:${g.h}px">${text ? paras : ""}</div>`;
  }).join("");
  return `<div id="grounds" style="padding:24px;display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start;width:1152px">${blocks}</div>`;
}

function streamBody() {
  const copy = seedCopy();
  const rand = rng(142);
  const pick = () => copy[Math.floor(rand() * copy.length)];
  const para = (min, max) => {
    const n = min + Math.floor(rand() * (max - min + 1));
    // About 90 characters per line at 68ch; 3 to 6 lines.
    let s = "";
    while (s.length < n * 80) s += `${pick()} `;
    return s.trim();
  };
  const rows = [];
  for (let i = 0; i < 110; i++) {
    const chips =
      i < 60
        ? ` <span class="stone-chip">${esc(pick().split(" ").slice(0, 2).join(" "))}</span>`
        : "";
    rows.push(
      `<div class="g parchment-fibre" style="max-width:68ch"><p>${esc(para(3, 6))}${chips}</p></div>`,
    );
  }
  for (let i = 0; i < 20; i++) {
    rows.push(
      `<div class="g parchment-fibre end-caps"><h2 class="section-heading">${esc(pick().split(" ").slice(0, 4).join(" "))}</h2><p>${esc(para(3, 5))}</p></div>`,
    );
  }
  for (let i = 0; i < 30; i++) {
    rows.push(
      `<div class="g stone end-caps" style="max-width:520px"><h2 class="section-heading">${esc(pick().split(" ").slice(0, 3).join(" "))}</h2><p>${esc(para(3, 5))}</p></div>`,
    );
  }
  for (let i = 0; i < 20; i++) {
    rows.push(`<div class="g stone"><p>${esc(para(3, 4))}</p></div>`);
  }
  for (let i = 0; i < 120; i++) {
    rows.push(`<div class="paper"><p>${esc(para(1, 3))}</p></div>`);
  }
  // Deterministic shuffle.
  for (let i = rows.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [rows[i], rows[j]] = [rows[j], rows[i]];
  }
  // Shape of table-view.tsx: a flex column, an overflow-y-auto region with
  // padding, a centred max-w-5xl list with a 10px gap.
  return `<div style="display:flex;height:100vh;flex-direction:column"><div id="stream-scroll" style="min-height:0;flex:1;overflow-y:auto;padding:12px"><div style="margin:0 auto;width:100%;max-width:64rem;display:flex;flex-direction:column;gap:10px">${rows.join("")}</div></div></div>`;
}

export function buildHarness({
  mode = "grounds",
  theme = "light",
  text = true,
  height,
} = {}) {
  if (theme !== "light" && theme !== "dark") throw new Error("bad theme");
  if (mode === "grounds") {
    return page({ theme, body: groundsBody({ text }) });
  }
  if (mode === "stream") {
    return page({
      theme,
      body: streamBody(),
      bodyStyle: "height:100vh;overflow:hidden",
    });
  }
  if (mode === "wide") {
    return page({
      theme,
      body: `<div style="height:${height ? `${height}px` : "100vh"}"></div>`,
    });
  }
  throw new Error(`unknown mode: ${mode}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [mode, theme, out] = process.argv.slice(2);
  if (!mode || !theme || !out) {
    console.error(
      "usage: node texture-harness.mjs <grounds|stream|wide> <light|dark> <out.html>",
    );
    process.exit(2);
  }
  // A file:// page cannot reach /textures/, so point the tiles at the public dir.
  const publicDir = fileURLToPath(new URL("../public", import.meta.url));
  writeFileSync(
    out,
    buildHarness({ mode, theme }).replaceAll(
      'url("/textures/',
      `url("file://${publicDir}/textures/`,
    ),
  );
  console.log(`wrote ${out}`);
}
