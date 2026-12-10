# TASK-0389 design round 5 — brief

## What changed since round 4

The operator's round-4 feedback:

- "I actually like b4c's background being mottled (although it repeats jaringly)."
- "We could use both b4b's fiber AND b4a for different things … in tight areas the fiber looks busy but for longer blocks it looks very nice."
- "I'd also perhaps tone the colors down just a touch."
- "For the 'stone' mottled look — maybe we can use it if we change it into a pale gray-blue (light slate) color as actual 'stone'."

Round 5 therefore has two materials and a textured page:

- **Parchment** is warm, toned down a touch: the base is `#f5f0e6` and the texture is less saturated and about 20% weaker.
  - Long blocks get **fibre** parchment.
  - Tight blocks get **mottled** parchment, which has no fibres.
- **Stone** is a new material: pale grey-blue slate with a mottled texture.
- **The page** keeps B4c's mottle. It is now one 2048px tile pinned to the window (`background-attachment: fixed`). Every texture uses whole noise cycles per tile, so tiles join without a seam. (A first build used 1013px and 1427px tiles; the 1013px tile showed a seam.)

Token naming changes: `--parchment` is the warm material (round 4 called it `--stone`). `--stone` now means slate.

The texture values were tuned on a swatch page (`swatch.html`). The darkest points were measured from that page, and every text colour passes 4.5:1 on them.

## What stays

- Copy `../round-4/b4b-fibrous.html` as the starting file. Only `<title>`, `h1.option-name`, `p.thesis`, `p.risk` and the `<style>` element may differ from `../round-1/b-ledger.html`.
- Leave the back link text as it is. It lives in the body.
- Round 2's parchment and paper assignment stays: paper rows (talk, rolls, initiative, composer, Ask question and answer, Library, chrome) stay flat `--surface`, with no texture.
- Round 3's detail rules stay (padding, ability grid, passage tables, breadcrumb band, citation chips), and so does every constraint.
- Round 4's end caps stay on the same objects: the room block and stat blocks (the stat-block source card and the noun expansion).
  - Caps on parchment use `--cap`.
  - Caps on stone use `--stone-cap`.

## Tokens (`palettes.json`)

`python3 contrast-check.py palettes.json` prints `fails 0`. Copy every value into the variant's custom properties.

New tokens:

| Token | Light | Dark | Use |
|---|---|---|---|
| `--parchment` | `#f5f0e6` | `#38312a` | Warm material ground |
| `--stone` | `#e6e9eb` | `#2e3235` | Slate material ground |
| `--stone-frame` | `#a0a9b1` | `#5a636b` | Double frame on stone |
| `--stone-cap` | `#7f8992` | `#6c7680` | Rules and caps on stone stat blocks |
| `--stone-cell` / `--stone-cell2` | `#dde2e5` / `#dbe0e3` | `#353a3e` / `#363b3f` | Ability-grid and table cells on stone |
| `--parchment-vignette` | `rgba(90,60,25,.09)` | `rgba(0,0,0,.28)` | Edge darkening on parchment |
| `--stone-vignette` | `rgba(30,45,60,.10)` | `rgba(0,0,0,.28)` | Edge darkening on stone |

The `floor-*` values are the contrast check's worst cases. They are not CSS.

## Texture (`textures.json`)

Copy the layers verbatim. Do not retune them.

| Key | Goes on |
|---|---|
| `fibre` | Long parchment blocks |
| `parchment-mottle` | Tight parchment blocks |
| `stone-mottle` | Every stone block |
| `page` | `body` (the page ground), in every variant |

- Material background: `background: <texture layers>, radial-gradient(ellipse at 50% 40%, transparent 55%, var(--parchment-vignette or --stone-vignette) 100%), var(--parchment or --stone);`.
- Page background: `background: <page layers>, var(--page); background-attachment: fixed;`. The page texture is one 2048px tile pinned to the window, so it never repeats inside a normal window.
- Every parchment and stone block keeps the double frame and the lift (`0 4px 10px var(--shadow)`). Exception: capped blocks get top and bottom rules instead of the frame.
- On stone, the frame uses `--stone-frame`, cells use `--stone-cell` and `--stone-cell2`, and row rules use `--stone-frame`.
- Section headings keep the 2px `--accent` underline on both materials.

**Long** blocks: narration and DM-voice lines, the room block, and prose and table source cards.
**Tight** blocks: the party and turn-order panels, the status strip and mini-strip, the noun expansion, the stat-block source card, and citation chips. Citation chips get a flat fill, with no texture.

## The axis

**What goes on stone.**

| Variant | File | Stone | Parchment | Thesis | Risk |
|---|---|---|---|---|---|
| B5a — Stone for state | `b5a-state.html` | Party and turn-order panels, status strip, mini-strip | Everything else (fibre if long, mottle if tight) | Stone is the table's live state: who is here, whose turn, what is wrong. Parchment is the story and the books. | Stat blocks on parchment sit close to narration and may blur together. |
| B5b — Stone for mechanics | `b5b-mechanics.html` | B5a's set, plus the noun expansion, the stat-block source card and citation chips | Narration, DM voice, room, prose and table source cards | Stone is the numbers: state plus stat blocks plus citation chips. Parchment is only words meant to be read. | A citation chip on stone inside a parchment paragraph may look like a foreign object. |
| B5c — Stone for books | `b5c-books.html` | Every source card (prose, table, stat block), the noun expansion, citation chips | Narration, DM voice, room, party, turn order, strips | D&D Beyond's split with slate: the world is parchment, the rulebook is carved in stone. | Long prose source cards on slate may read cold. |

## States and delivery

- The nine states are the same as before.
- Write these files in `docs/design/design-system/round-5/`: `b5a-state.html`, `b5b-mechanics.html`, `b5c-books.html` and `index.html`.
- Model `index.html` on round 4's index. Include the round-4 feedback, this round's axis table, a link to `swatch.html`, baseline links to `../round-4/b4b-fibrous.html` and `../round-4/b4c-laid.html` (both with `#state=2&theme=light`), and OQ1–OQ3.
- Index links carry the hash `#state=2&theme=light`.
- Take screenshots with headless Brave over CDP: `ROUND=round-5 node ~/.cache/stacks-sweep/cdp-shoot.mjs`. Save them in `round-5/shots/`. Shoot these:
  - states 1, 2, 4, 6 and 7 at 1280 light;
  - states 2 and 7 at 1280 dark;
  - state 2 at 390 light.
- View the shots. Report:
  - whether the page mottle shows any visible repeat;
  - how each material reads in light and dark.
- Measure the light floors: the 0.5th-percentile pixel of a text-free area of fibre parchment, of stone and of the page. Each must be no darker than its `floor-*` value. If one is darker, stop and report.
- Do not commit. Never run `git push` or any `gh` write. Use Brave only.
