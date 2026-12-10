// Seam measurement for the raster tiles (spec 142, T016). A tiled background
// shows a seam when the step across the tile's wrap (last column to first,
// last row to first) is larger than the step between neighbouring columns or
// rows. Each shipped file in public/textures/ is decoded in Chromium; alpha
// tiles use the alpha channel (0..255), opaque tiles the grey level
// (0.299 R + 0.587 G + 0.114 B).
// Gate (texture-source.mjs): wrap step <= 1 level, or <= 2x the mean adjacent step, on both axes.

import { ENGINES } from "./texture-browser.mjs";
import { rasterAll } from "./texture-gen.mjs";
import { servePage } from "./texture-server.mjs";
import { seamOk } from "./texture-source.mjs";

// file name -> label, from the generator's own tile list.
export function tileLabels() {
  const out = {};
  for (const [theme, keys] of Object.entries(rasterAll()))
    for (const [key, { specs }] of Object.entries(keys))
      for (const s of specs)
        out[`${s.name}.webp`] =
          `${theme}/${key}/${s.bake ? `opaque ${s.size / s.scale}px` : `grain ${s.size}px`}`;
  return out;
}

export async function measureSeams() {
  const labels = tileLabels();
  const browser = await ENGINES.chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(await servePage("<!doctype html><title>seams</title>"));
    const raw = await page.evaluate(
      async (files) => {
        const res = {};
        for (const [file, opaque] of Object.entries(files)) {
          const img = new Image();
          img.src = `/textures/${file}`;
          await img.decode();
          const c = document.createElement("canvas");
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          const g = c.getContext("2d", { willReadFrequently: true });
          g.drawImage(img, 0, 0);
          const {
            data,
            width: w,
            height: h,
          } = g.getImageData(0, 0, c.width, c.height);
          const v = (x, y) => {
            const i = (y * w + x) * 4;
            return opaque
              ? 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
              : data[i + 3];
          };
          let wrapX = 0;
          let wrapY = 0;
          let adjX = 0;
          let adjY = 0;
          for (let y = 0; y < h; y++) {
            wrapX += Math.abs(v(w - 1, y) - v(0, y));
            for (let x = 0; x < w - 1; x++)
              adjX += Math.abs(v(x + 1, y) - v(x, y));
          }
          for (let x = 0; x < w; x++) {
            wrapY += Math.abs(v(x, h - 1) - v(x, 0));
            for (let y = 0; y < h - 1; y++)
              adjY += Math.abs(v(x, y + 1) - v(x, y));
          }
          res[file] = {
            w,
            h,
            wrapX: wrapX / h,
            adjX: adjX / (h * (w - 1)),
            wrapY: wrapY / w,
            adjY: adjY / (w * (h - 1)),
          };
        }
        return res;
      },
      Object.fromEntries(Object.entries(tileOpaque()).map(([f, o]) => [f, o])),
    );
    const out = {};
    for (const [file, r] of Object.entries(raw)) {
      const round = (n) => Number(n.toFixed(3));
      out[file] = {
        label: labels[file],
        px: `${r.w}x${r.h}`,
        wrapX: round(r.wrapX),
        adjacentX: round(r.adjX),
        wrapY: round(r.wrapY),
        adjacentY: round(r.adjY),
        pass: seamOk(r.wrapX, r.adjX) && seamOk(r.wrapY, r.adjY),
      };
    }
    return out;
  } finally {
    await browser.close();
  }
}

function tileOpaque() {
  const out = {};
  for (const keys of Object.values(rasterAll()))
    for (const { specs } of Object.values(keys))
      for (const s of specs) out[`${s.name}.webp`] = Boolean(s.bake);
  return out;
}

if (process.argv[1]?.endsWith("texture-seams.mjs")) {
  const r = await measureSeams();
  for (const [f, v] of Object.entries(r))
    console.log(
      `${v.pass ? "ok  " : "SEAM"} ${f} ${v.label} wrapX ${v.wrapX} (adj ${v.adjacentX}) wrapY ${v.wrapY} (adj ${v.adjacentY})`,
    );
  process.exit(0);
}
