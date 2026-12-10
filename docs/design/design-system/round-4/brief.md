# TASK-0389 design round 4 — brief

## What changed since round 3

The operator's round-3 feedback:

- "I don't see the noise … they still look drab and flat."
- "Stone's borders and parchment colors are about right."
- "I like the caps on the borders, but … they are heavy and stand out a bit much. Maybe only use in very select places and turn them down from bold black?"

Measured cause: round 3's grain varied the ground by about 1 level in 255 (pixel SD 0.76). It was present but invisible. The parchment had no tonal variation, so it read as flat.

Round 4 therefore:

- keeps **B3a Stone** as the base: its colours, its double frame and its lift;
- replaces the grain with a **visible texture**: low-frequency mottling plus fine grain, tuned on swatches until it read as paper;
- keeps the **end caps** in two places only, recoloured from near-black to a muted brown and made thinner.

## What stays

- Copy `../round-3/b3a-stone.html` as the starting file. It has round-1 B's skeleton. Only `<title>`, `h1.option-name`, `p.thesis`, `p.risk` and the `<style>` element may differ from `../round-1/b-ledger.html`.
- Round 2's parchment and paper assignment, the detail rules in `../round-3/brief.md` (padding, ability grid, passage tables, breadcrumb band, citation chips), and every constraint: no modals, system font stacks, light and dark, 1280px and 390px, status words, no external resources.

## Tokens (`palettes.json`)

`python3 contrast-check.py palettes.json` prints `fails 0`. `texture-floor` is the darkest point the texture may reach. Every text colour passes 4.5:1 on it.

Changes from round 3:

| Token | Light | Dark | Note |
|---|---|---|---|
| `--muted` | `#5a544b` | unchanged | darkened to pass on texture |
| `--ok` | `#276039` | unchanged | darkened |
| `--proc` | `#754d09` | unchanged | darkened |
| `--condition` | `#425d08` | unchanged | darkened |
| `--action` | `#15613b` | unchanged | darkened |
| `--rule` | `#6f5005` | unchanged | darkened |
| `--cap` | `#8f7a5a` | `#8a7656` | new: muted rule and end-cap colour |
| `--tan`, `--heavy-rule` | removed | removed | |

Copy every value in `palettes.json` into the variant's custom properties.

## Texture (`textures.json`)

`textures.json` holds the exact CSS background layers. Copy them verbatim. Do not retune them.

- `mottle.light` / `mottle.dark`: fine grain over large soft mottling.
- `fibre.light` / `fibre.dark`: the same, plus horizontal paper fibres.
- `page.light` / `page.dark`: faint mottling for the page ground (B4c only).

Apply a texture as the leading background layers over the ground colour, for example `background: <layers>, var(--stone);`. Light layers are warm brown; dark layers are a burn that darkens. Each SVG is an inline data URI. The `xmlns` URL is a namespace, not a fetch.

Apply the texture to the large parchment objects: narration and DM-voice lines, the room block, party and turn-order panels, the status strip and mini-strip, source cards and the noun expansion. Citation chips and table cells keep flat fills.

Add a soft edge darkening on those objects as one more background layer under the texture:
- light: `radial-gradient(ellipse at 50% 40%, transparent 55%, rgba(90,60,25,.10) 100%)`;
- dark: `radial-gradient(ellipse at 50% 40%, transparent 55%, rgba(0,0,0,.28) 100%)`.

## End caps (all variants)

- Use caps on two object types only: the **room block** (`article.room`) and **stat-block source cards** (the source card whose kind is `statBlock`, plus the noun expansion's stat block).
- On those objects, replace the double frame with a top rule and a bottom rule: `2px solid var(--cap)`, no side borders.
- Each rule end gets a 5px diamond cap filled `var(--cap)`.
- Port the cap technique from `../round-3/b3b-sidebar.html` (`::before` / `::after` strips with a `clip-path` polygon), with the new size and colour.
- Every other parchment object keeps B3a's double frame.

## The axis

**How much texture, and where.**

| Variant | File | Thesis | Risk |
|---|---|---|---|
| B4a — Mottled | `b4a-mottled.html` | Stone objects carry `mottle` texture and the edge darkening. The page stays flat near-white, so the parchment reads as sheets laid on a clean table. | Mottling without fibre may read as stained rather than as paper. |
| B4b — Fibrous | `b4b-fibrous.html` | B4a with `fibre` texture instead of `mottle`. The fibres read as a sheet of paper. | Horizontal streaks may compete with lines of text. |
| B4c — Laid | `b4c-laid.html` | B4b, plus `page` texture on the page ground. Everything is on a table; nothing is flat. | Busiest. The page texture may make paper rows (talk, rolls) look dirty. |

## States and delivery

- The nine states are the same as rounds 1 to 3.
- Write these files in `docs/design/design-system/round-4/`: `b4a-mottled.html`, `b4b-fibrous.html`, `b4c-laid.html` and `index.html`.
- Model `index.html` on round 3's index. Include this round's axis table, the round-3 feedback and the measured cause, a baseline link to `../round-3/b3a-stone.html#state=2&theme=light`, and OQ1–OQ3.
- Index links carry the hash `#state=2&theme=light`.
- Fix the back link on each variant so its text names round 4 (round 3's text said "← Round 1").
- Take screenshots with headless Brave over CDP: `ROUND=round-4 node ~/.cache/stacks-sweep/cdp-shoot.mjs <variant> <extras>`. Save them in `round-4/shots/`. Shoot these:
  - states 1, 2, 4, 6 and 7 at 1280 light;
  - states 2 and 6 at 1280 dark;
  - state 2 at 390 light.
- View the shots. Report whether the texture is visible at 100% in light and in dark.
- Measure the texture floor: in one light screenshot and one dark screenshot, take the 0.5th-percentile pixel of a text-free parchment area. Report it. In light it must be at least as light as `#d8cbae`.
- Do not commit. Never run `git push` or any `gh` write. Use Brave only.
