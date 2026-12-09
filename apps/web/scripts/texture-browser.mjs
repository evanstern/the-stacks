// Playwright helpers shared by the texture gate scripts (spec 142).

import os from "node:os";
import { chromium, firefox, webkit } from "playwright";
import {
  buildHarness,
  GROUND_BLOCKS,
  GROUNDS_CLIP,
} from "./texture-harness.mjs";
import { decodePng, regionStats } from "./texture-image.mjs";
import { servePage } from "./texture-server.mjs";

export const ENGINES = { chromium, webkit, firefox };
export const THEMES = ["light", "dark"];
export const INSET = 8; // CSS px, contract Gate 1 step 3

export function machine() {
  const cpus = os.cpus();
  return `${os.type()} ${os.release()} ${os.arch()}, ${cpus[0]?.model ?? "unknown cpu"}, ${cpus.length} cores`;
}

// Load harness HTML over HTTP (the tiles are /textures/*.webp files) and wait
// until the backgrounds have painted.
export async function load(page, opts) {
  await page.goto(await servePage(buildHarness(opts)), { waitUntil: "load" });
  await page.evaluate(
    () =>
      new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
  );
  await page.waitForTimeout(600);
}

// Hide-text grounds blocks: shoot, then stats per block inset INSET px.
// Returns { shot: Buffer, stats: { ground: stats } }.
export async function shootGrounds(page, dpr, opts) {
  await load(page, { mode: "grounds", ...opts });
  const rects = await page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll("[data-ground]")].map((el) => {
        const r = el.getBoundingClientRect();
        return [el.dataset.ground, [r.x, r.y, r.width, r.height]];
      }),
    ),
  );
  const shot = await page.screenshot({ type: "png", clip: GROUNDS_CLIP });
  const img = decodePng(shot);
  const stats = {};
  for (const g of GROUND_BLOCKS) {
    const [x, y, w, h] = rects[g.ground];
    stats[g.ground] = regionStats(
      img,
      (x + INSET) * dpr,
      (y + INSET) * dpr,
      (x + w - INSET) * dpr,
      (y + h - INSET) * dpr,
    );
  }
  return { shot, stats };
}

// The page ground: an empty page, sampled over the whole viewport.
export async function shootPage(page, opts = {}) {
  await load(page, { mode: "wide", ...opts });
  const shot = await page.screenshot({ type: "png" });
  return { shot, stats: regionStats(decodePng(shot), 0, 0, 1e9, 1e9) };
}
