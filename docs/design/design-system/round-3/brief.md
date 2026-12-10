# TASK-0389 design round 3 — brief

## What changed since round 2

Round 2 used flat tints. The operator reported: "I'm not seeing anything that looks like parchment." The pane was in system dark mode, where round 2's dark parchment sat about 1.1:1 against the page. That was a palette defect. Light mode was also too flat.

The operator asked for something "more akin to" D&D Beyond's parchment and approved this round. Measured findings are in `../research.md` §5.

D&D Beyond's parchment is built from five things:
- **objects** on a near-white page;
- **lift** from a drop shadow;
- **a frame**: either a double rule or heavy top and bottom rules;
- **a warm tan** for sidebar-like blocks and **warm stone** for stat blocks;
- **grain**.

We take that vocabulary with our own values, and use no D&D Beyond images, art, faces or text.

## What stays from rounds 1 and 2

- B — Ledger's type system is unchanged: serif story, sans for people and the UI, mono for engine numbers, small-caps headings. So are its ink-blue interaction colour and its oxblood `--accent`.
- Round 2's assignment is unchanged. **Parchment** covers narration, room blocks, citations and source cards, party and turn-order panels, the status strip and mini-strip, and the noun stat block. **Paper** covers player talk, table talk, DM asides, confirm rows, rolls (except their citation chip), initiative, the turn banner, the composer, interrupted rows, the Ask question and answer, the Library and the chrome.
- The skeleton is unchanged: copy `../round-1/b-ledger.html`. Only `<title>`, `h1.option-name`, `p.thesis`, `p.risk` and the `<style>` element may differ.
- Every constraint is unchanged: no modals, system font stacks, light and dark, 1280px and 390px, status words, and no external resources.

## Tokens (`palettes.json`, all three variants share it)

`contrast-check.py palettes.json` prints `fails 0`. It checks every text colour on every ground, including the grain's worst case.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` / `--page` | `#faf8f4` | `#1b1916` | Page ground (near-white warm / lamplit dark) |
| `--surface` | `#fffdf8` | `#24211d` | Paper cards (talk, rolls, composer) |
| `--stone` | `#f6f1e7` | `#38312a` | Stat blocks, source cards, citation chips, noun expansion |
| `--tan` | `#f1e0c8` | `#43392b` | Sidebar-like parchment (variant-dependent, see below) |
| `--cell` / `--cell2` | `#efe7d8` / `#ebe1cf` | `#3f372d` / `#423a2f` | Ability-grid label cells and value cells; table stripes; breadcrumb band |
| `--frame` | `#b9ab95` | `#6b5c45` | Parchment frame lines (decorative) |
| `--heavy-rule` | `#1f1c18` | `#8a7656` | Heavy top and bottom sidebar rules (decorative) |
| `--shadow` | `rgba(60,40,20,.18)` | `rgba(0,0,0,.55)` | Lift |
| `--input` (dark changed) | `#857d70` | `#9a9080` | Control borders |

All other colours are round-1 B values. Ledger's "no shadows" rule is **lifted for parchment objects only**: `box-shadow: 0 4px 10px var(--shadow)`. Paper cards stay flat.

### Grain (self-contained, no file, no network)

Put grain on a pseudo-element or a second background layer over the ground colour. Use exactly this data URI.

**Light** (brown noise, alpha coefficient .05):

```
url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .1 0 0 0 .05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")
```

**Dark**: the same, with the matrix `'0 0 0 0 1 0 0 0 0 .9 0 0 0 0 .7 0 0 0 .05 0'` (warm light noise).

- Never raise the alpha coefficient above `.05`.
- The `xmlns` URL is a namespace, not a fetch. It is the one allowed `http` string in the file.

### Frames

- **Double frame:** `border: 1px solid var(--frame); outline: 1px solid var(--frame); outline-offset: -4px; border-radius: 6px`.
- **Sidebar frame:**
  - `border-top: 3px solid var(--heavy-rule)` and `border-bottom: 3px solid var(--heavy-rule)`, with no side borders and no radius;
  - an end cap at each end of both rules: a 7px square rotated 45°, filled `var(--heavy-rule)`, drawn with `::before` and `::after` and placed half-overlapping the rule's ends;
  - the bottom-rule caps may use a box-shadow trick or a background gradient, because each element has only two pseudo-elements.
- **Section headings inside parchment** keep B's small caps over a `2px solid var(--accent)` underline, as D&D Beyond's stat-block headers do.

## The axis

**How much tan versus stone, and how aged.**

| Variant | File | Thesis | Risk |
|---|---|---|---|
| B3a — Stone | `b3a-stone.html` | Every parchment object is warm stone with a double frame, lift and grain. One material, like the 2024 stat block. `--tan` is unused. | Stone is close to the page (1.06:1), so the frame and shadow carry all the separation. It may still read as "cards". |
| B3b — Sidebar | `b3b-sidebar.html` | Two materials, matching D&D Beyond's split. **Tan with the sidebar frame** (heavy rules and end caps) is for the world: narration, room blocks, the party and turn-order panels, the status strip and mini-strip. **Stone with a double frame** is for the books: source cards, the noun stat block and citation chips. All of it has lift and grain. | Heavy rules on every narration block may feel loud in a long stream. |
| B3c — Aged | `b3c-aged.html` | B3b, plus grain on the page itself (`--page` under the same grain) and an inset edge vignette on tan objects: `box-shadow: inset 0 0 24px rgba(120,80,30,.16), 0 4px 10px var(--shadow)` in light, and `inset 0 0 24px rgba(0,0,0,.35)` plus the lift in dark. It is the most "found in a dungeon" of the three. | Busiest. The vignette darkens edges, so text keeps at least 14px padding from every edge. |

### Detail rules (all variants)

- Padding on parchment objects is 12px 16px; on tan objects it is 16px 18px.
- Vertical gap between stream rows is 10px.
- **Ability grid:**
  - the label cell (`b`) on `--cell`, the value (`.num`) on `--cell2`;
  - 1px `--frame` between cells;
  - the grid sits between 2px `--accent` dividers.
- **Passage tables:** header row on `--cell` in small caps; body rows stripe `--stone` and `--cell2`; 1px `--frame` row rules.
- **Source-card breadcrumb:** a band on `--cell` across the top of the card, inside the frame.
- **Citation chips (`button.cite`):**
  - `--stone` fill, 1px `--frame` border, 3px radius, `--accent` numeral;
  - no shadow, because they are too small to lift;
  - the `.cite-text` in the roll row gets the same chip.
- **Dark mode:** the same structure with lamplit values; the shadow uses the dark `--shadow`.

## States and delivery

- The nine states are the same as rounds 1 and 2.
- Write the files in `docs/design/design-system/round-3/`:
  - `b3a-stone.html`, `b3b-sidebar.html`, `b3c-aged.html`;
  - `index.html`. Model it on round 2's index. It holds this round's axis table, a "What we took from D&D Beyond" paragraph (lift, frame, tan versus stone, grain; our own values; no D&D Beyond assets), baseline links to `../round-2/` and `../round-1/b-ledger.html`, and the open questions OQ1–OQ3.
- Index links carry the hash `#state=2&theme=light`, so the first view is the light Talk + noun state.
- Take screenshots with headless Brave over CDP. Save them in `round-3/shots/`:
  - states 1, 2, 4, 6 and 7 at 1280 light;
  - states 2 and 6 at 1280 dark;
  - state 2 at 390 light.
- Do not commit and do not run `git push`. Brave only.
