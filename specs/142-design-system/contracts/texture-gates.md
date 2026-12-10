# Contract: texture gates (spec 142)

Three gates guard the textures: the measurement, the cross-engine parity check and the performance
bar. The browser-driven scripts run on the operator's machine. Their outputs are committed. CI
checks the committed outputs without a browser (research R4).

## Scripts and outputs

| Script (`apps/web/scripts/`) | `pnpm --filter @the-stacks/web` name | Output |
|---|---|---|
| `texture-gen.mjs` | `textures:gen` (`--check` to verify) | `apps/web/app/styles/textures.css` (names of the raster tiles) |
| `rasterize-textures.mjs` | `textures:raster` (regenerates `textures.css` first) | `apps/web/public/textures/*.webp` and `manifest.json` |
| `texture-harness.mjs` | (module, used by the two below) | an HTML string |
| `measure-textures.mjs` | `textures:measure` | `apps/web/app/styles/texture-measurements.json`, shots under `docs/design/design-system/build/measure/` |
| `perf-textures.mjs` | `textures:perf` | `docs/design/design-system/build/perf.json` |
| `render-states.mjs` | `design:states` | shots under `docs/design/design-system/build/states/`, `docs/design/design-system/build/states.json` |

All scripts use Playwright with its bundled `chromium`, `webkit` and `firefox`.

## The harness

`texture-harness.mjs` builds one static HTML page. It contains:

- the three token blocks copied from `apps/web/app/app.css` by the same regexes the token test uses;
- `apps/web/app/styles/textures.css` and `apps/web/app/styles/materials.css`, inlined. The page is
  served over loopback HTTP so the tiles load from `/textures/*.webp` in `apps/web/public/`;
- a `data-theme` attribute set to `light` or `dark`.

It has three modes:

- **`grounds`**: one block per ground, with text present and `color: transparent`.
  - `parchment-fibre`: 720×400 CSS px.
  - `parchment-mottle`: 360×200 CSS px.
  - `stone`: 360×300 CSS px.
  - `page`: an empty page, sampled over the whole viewport (1280×900).
- **`stream`**: a 300-row stream inside an `overflow-y: auto` container, shaped like
  `table-view.tsx`. The mix: 110 `.parchment-fibre` narration rows (3-6 lines each), 20
  `.parchment-fibre.end-caps` room blocks, 30 `.stone.end-caps` stat blocks, 20 `.stone` panels,
  120 paper rows, and 60 `.stone-chip` chips inside parchment rows. Use real copy from the
  `greyhollow-ford-duo` seed.
- **`wide`**: the `page` mode at a given viewport.

## Gate 1: measurement

### Method

1. Render `grounds` mode in each engine, at device pixel ratio 1 and 2, in light and dark.
2. Take a PNG screenshot at full device resolution. Never use JPEG.
3. For each block, sample the box inset 8 CSS px from its border edge. This excludes the frame,
   the inset outline, the caps and the lift. It keeps the vignette.
4. Compute WCAG relative luminance for each pixel. Sort the pixels by it.
5. Take the pixels at the 0.5th, 50th and 99.5th percentiles (index `floor(q × (n − 1))`).
6. Record each as a hex colour, with `n`.
7. Render `wide` mode at 2560×1440 and 3840×2160 in Chromium, light and dark. Record the page's
   computed `background-size`, whether one tile covers the viewport, and the page's p0.5, p50 and
   p99.5.
8. In WebKit at 390×844, scroll a 3000px-tall page by 1000px. Record whether the page texture
   pixels at a fixed viewport point are unchanged (`fixed` holds) or moved.
9. Emulate `forcedColors: 'active'`, then `contrast: 'more'`, in each engine that supports the
   emulation. Record the luminance standard deviation inside each block. Record an engine that
   does not support an emulation as `"unsupported"`, not as a number.

### Output (`texture-measurements.json`)

```json
{
  "sourceSha256": "<sha256 of: the three app.css token blocks as the token test extracts them, then textures.css, then materials.css>",
  "measuredAt": "<ISO date>",
  "machine": "<os and cpu, no user names>",
  "engines": {
    "chromium": {
      "dpr1": {
        "light": { "parchment-fibre": { "p0.5": "#rrggbb", "p50": "#rrggbb", "p99.5": "#rrggbb", "n": 0 },
                   "parchment-mottle": {}, "stone": {}, "page": {} },
        "dark":  {}
      },
      "dpr2": {}
    },
    "webkit": {},
    "firefox": {}
  },
  "wide": { "2560x1440": { "backgroundSize": "", "tileCoversViewport": true,
                          "light": { "p0.5": "", "p50": "", "p99.5": "" }, "dark": {} },
            "3840x2160": {} },
  "webkitFixedAt390": true,
  "accessibilityDrop": { "<engine>": { "forced-colors": { "<ground>": 0.0 }, "contrast-more": {} } }
}
```

### Check (`apps/web/test/textures.test.mjs`, browser-free, in `pnpm test`)

- `sourceSha256` MUST equal the hash of the current `app.css` token blocks, `textures.css` and
  `materials.css`. A palette edit changes the grounds, so it must force a re-measure. On a
  mismatch, fail with: "Textures changed. Run `pnpm --filter @the-stacks/web textures:measure`."
- All 3 engines × 2 ratios × 2 themes × 4 grounds MUST be present (48 samples).
- **Light floors.** For each sample, the luminance of `p0.5` MUST be at or above the luminance of
  the declared floor: `floor-parchment` for both parchment grounds, `floor-stone` for stone,
  `floor-page` for the page (`palettes.json`, `B5.light`).
- **Dark ceilings.** The luminance of `p99.5` MUST be at or below the luminance of `ceil-parchment`,
  `ceil-stone` or `ceil-page` (`B5.dark`).
- Both `wide` entries MUST have `tileCoversViewport: true`. Their light p0.5 and dark p99.5 MUST
  meet `floor-page` and `ceil-page` by the same rules.
- Every numeric `accessibilityDrop` value MUST be under 0.5. Chromium MUST report numbers for both
  emulations. Another engine may report `"unsupported"`.
- Independently of the browser, `materials.css` MUST contain the accessibility drop block, and its
  selector list MUST name every material class and `body`.

### When a check fails

- Weaken the texture's strength in `texture-gen.mjs` (and in `round-5/texture-gen.py`). Never move a
  text token (research R6).
- Regenerate, re-measure, and commit both.
- Add a dated line to the decision record's §6 rule 1 history.
- List the change for the final visual review (T037).

## Gate 2: cross-engine parity

Run after Gate 1, before any component work depends on the textures.

- Shoot `grounds` mode in all 3 engines, both themes, ratio 1. Save the shots under
  `docs/design/design-system/build/cross-engine/`.
- For each ground and theme, compare WebKit and Firefox with Chromium:
  - the `p50` luminance MUST differ by no more than 2 levels of 255 (as sRGB grey equivalent);
  - the luminance standard deviation MUST be within ±25% of Chromium's.
- Write `docs/design/design-system/build/cross-engine.md`: a table of every comparison, the
  shot paths, and a pass or fail per engine.
- A fail in either engine, or a performance fail below, triggers the raster fallback (T016). The
  fallback shipped (operator ruling 2026-12-09, TASK-0389 card), so Chromium's render is the raster
  itself and this gate compares WebKit and Firefox with it.

## Gate 3: performance bar

Run `stream` mode in each engine, headless, at 1280×900 and at 390×844, at ratio 1 and 2.

1. Load the page. Record the time from navigation start to the second `requestAnimationFrame`
   callback after `load`.
2. Scroll the container from top to bottom at 3000 px/s, driven by `requestAnimationFrame`.
3. Record every frame interval. Drop the first 500 ms.
4. Repeat 3 times. Use the median run.
5. Repeat the whole run with `contrast: 'more'` emulated. That drops the textures and gives the
   control.

**Pass**, per engine, viewport and ratio:

- textured p95 frame interval ≤ 20 ms;
- textured maximum frame interval ≤ 50 ms;
- textured p95 minus control p95 ≤ 4 ms;
- textured load time minus control load time ≤ 150 ms.

If the control run also misses an absolute bar (p95 ≤ 20 ms or max ≤ 50 ms), the textures are not
the cause. Apply only the two delta rules for that engine, viewport and ratio, and record
`"absoluteBarWaived": "control also misses"` in `perf.json`.

Also run `wide` mode at 2560×1440 in Chromium with the stream inside it. The same bar applies.

Record every number in `perf.json`, with the machine description. A fail triggers the raster
fallback (T016).

## Raster form (shipped, operator ruling 2026-12-09, TASK-0389 card)

The gates run against the raster tiles, served as files:

- the tile files total at most 600 KB (`public/textures/manifest.json` records bytes and hashes);
- the 1024px layers, and the page layers merged into one, are opaque tiles flattened onto their
  ground colour, rendered at half size, one file for every device pixel ratio;
- the grain tiles (180px, 300px) are alpha, 1× only;
- the dark stone tile is lossless; the grain tiles use `cwebp -q 70 -m 6`; the other opaque tiles
  use `-q 100`;
- the seam gate: each tile's wrap step (last column to first, last row to first) is at most 1 grey
  level, or at most 2x the mean adjacent step. `measure-textures.mjs` records it per tile in
  `texture-measurements.json` and `textures.test.mjs` checks it;
- the vignettes stay CSS and composite over the opaque tile;
- `sourceSha256` covers `textures.css`, whose tile names hash the baked ground colours, so a token
  change fails the Gate 1 check and the tile freshness test.

## Gate 4: states and gaps (`render-states.mjs`)

Run against a worktree stack (`pnpm env:up`, then the dev server).

- Sign in as the seeded operator. Use the project's seed or example-config credentials. Never type
  a real password.
- Shoot `/design`, `/play/fixtures/<name>`, `/ask` (empty state) and `/books` at 1280×900 and
  390×844, light and dark. Shoot `/design` at 2560×1440 light.
- For each element with a material class, record its computed `background-image` and
  `background-color`. `background-image` MUST NOT be `none`, except on `.stone-chip`.
  `background-color` MUST equal the computed value of its ground token (`--parchment` or
  `--stone`).
- Record the computed `background-image` of `body`. Sample a 200×200 CSS px region of the main area
  that holds no block. Its luminance standard deviation MUST be above 0.5, so the page texture
  shows.
- For each pair of DOM-adjacent elements that both carry a material class, record the gap between
  their border boxes. Every gap MUST be at least 10px.
- At 390×844 on `/play/fixtures/<name>`, at least one `.stone` element MUST be in the viewport.
- Record every request whose origin differs from the app's origin. The count MUST be 0.
- Write `states.json` with the gaps, the 390 stone check and the cross-origin count.
