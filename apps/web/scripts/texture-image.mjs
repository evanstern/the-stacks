// PNG decoding and region statistics for the texture gates (spec 142).
// Decodes 8-bit, non-interlaced RGB and RGBA PNGs, which is what Playwright's
// three engines produce. Percentiles are by WCAG relative luminance.

import { inflateSync } from "node:zlib";
import { luminance } from "./texture-source.mjs";

export function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error("not a PNG");
  let off = 8;
  let w = 0;
  let h = 0;
  let depth = 0;
  let ctype = 0;
  let interlace = 0;
  const idat = [];
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString("ascii", off + 4, off + 8);
    const body = buf.subarray(off + 8, off + 8 + len);
    if (type === "IHDR") {
      w = body.readUInt32BE(0);
      h = body.readUInt32BE(4);
      depth = body[8];
      ctype = body[9];
      interlace = body[12];
    } else if (type === "IDAT") idat.push(body);
    else if (type === "IEND") break;
    off += 12 + len;
  }
  if (depth !== 8 || interlace !== 0 || (ctype !== 2 && ctype !== 6)) {
    throw new Error(`unsupported PNG: depth ${depth} type ${ctype}`);
  }
  const ch = ctype === 6 ? 4 : 3;
  const stride = w * ch;
  const raw = inflateSync(Buffer.concat(idat));
  const data = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)];
    const src = y * (stride + 1) + 1;
    const dst = y * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= ch ? data[dst + x - ch] : 0;
      const b = y > 0 ? data[dst - stride + x] : 0;
      const c = x >= ch && y > 0 ? data[dst - stride + x - ch] : 0;
      let v = raw[src + x];
      if (f === 1) v += a;
      else if (f === 2) v += b;
      else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      data[dst + x] = v & 255;
    }
  }
  return { w, h, ch, data };
}

const srgbEncode = (y) =>
  y <= 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055;
const grey = (lum) => 255 * srgbEncode(lum);
const hex = (k) => `#${k.toString(16).padStart(6, "0")}`;

// Stats over the pixel rectangle [x0,x1) x [y0,y1) of a decoded image.
// Returns p0.5, p50, p99.5 as hex colours, n, the p50 as an sRGB grey level
// (0..255), and `std`, the standard deviation of grey levels (0..255).
export function regionStats(img, x0, y0, x1, y1) {
  x0 = Math.max(0, Math.round(x0));
  y0 = Math.max(0, Math.round(y0));
  x1 = Math.min(img.w, Math.round(x1));
  y1 = Math.min(img.h, Math.round(y1));
  const counts = new Map();
  let n = 0;
  for (let y = y0; y < y1; y++) {
    let i = (y * img.w + x0) * img.ch;
    for (let x = x0; x < x1; x++, i += img.ch) {
      const k = (img.data[i] << 16) | (img.data[i + 1] << 8) | img.data[i + 2];
      counts.set(k, (counts.get(k) ?? 0) + 1);
      n++;
    }
  }
  const entries = [...counts.entries()].map(([k, c]) => ({
    k,
    c,
    lum: luminance((k >> 16) & 255, (k >> 8) & 255, k & 255),
  }));
  entries.sort((a, b) => a.lum - b.lum);
  const at = (q) => {
    const target = Math.floor(q * (n - 1));
    let cum = 0;
    for (const e of entries) {
      cum += e.c;
      if (cum > target) return e;
    }
    return entries[entries.length - 1];
  };
  let sum = 0;
  let sumSq = 0;
  for (const e of entries) {
    const g = grey(e.lum);
    sum += g * e.c;
    sumSq += g * g * e.c;
  }
  const mean = sum / n;
  const p50 = at(0.5);
  return {
    "p0.5": hex(at(0.005).k),
    p50: hex(p50.k),
    "p99.5": hex(at(0.995).k),
    n,
    p50Grey: Number(grey(p50.lum).toFixed(3)),
    std: Number(Math.sqrt(Math.max(0, sumSq / n - mean * mean)).toFixed(4)),
  };
}
