# TASK-0389 design round 2 — brief

## What changed since round 1

The operator selected **B — Ledger** (2026-12-09, recorded on the card) and asked for:

> "more sourcebook style parchment color used throughout, particularly when citing, displaying
> character information (party), and I'd also like to see it in narration."

A (Daylight) and C (Folio) are set aside. OQ1–OQ3 from round 1 are still open.

## The rule parchment encodes

Parchment marks **the world and the books**: citations, characters, and the DM's narration.
Plain paper (`--bg`, `--surface`) marks **the table and the engine**: players talking, table talk,
confirm rows, rolls, the composer and the page chrome.

This extends Ledger's thesis ("type encodes provenance") to colour. The reader can tell, by the
ground a line sits on, whether it is story or book (parchment) or the table and the engine (paper).
Ledger's three families are unchanged.

## The axis

**How strongly parchment shows.** Everything else is held constant: markup, states, copy, B's type
system, and which elements get parchment.

| Variant | File | Thesis | Risk |
|---|---|---|---|
| B2a — Vellum | `b2a-vellum.html` | A pale parchment tint (`#f6efdf`) on the parchment elements, with flat fills and a hairline `--parch-rule` border. The page stays paper. The quietest version of the ask. | It may read as "slightly warm cards" rather than as sourcebook. |
| B2b — Parchment | `b2b-parchment.html` | A stronger parchment (`#efe3c6`) on the parchment elements. Each parchment surface gets a 1px `--parch-rule` border and a 2px `--accent` top rule, like a page edge. The page stays paper. | The parchment-on-paper contrast is busier, and many framed blocks stack up in a long stream. |
| B2c — Ground | `b2c-ground.html` | The whole page ground becomes parchment (`--bg` = `#efe3c6`). Paper (`--surface`) is reserved for the table and the engine: talk, rolls, confirm rows and the composer sit on white paper cards. The inverse of B2b. | It is the most sourcebook-like but closest to Folio. The table's own rows now look "pasted on". |

## Source and constraints

- **Start from `../round-1/b-ledger.html`** and copy it. Its `<body>` is the skeleton, byte for byte.
- Only these may differ:
  - the `<style>` element;
  - `<title>`;
  - `h1.option-name`, `p.thesis` and `p.risk`.
- Every round-1 constraint holds: no modals, no external resources, system font stacks, light and dark, 1280px and 390px, and status words.
- Colours come from `palettes.json` exactly. `contrast-check.py palettes.json` returns `fails 0`.
- Each variant adds three tokens:
  - `--parch` is the parchment fill;
  - `--parch-sunk` is the second tone (ability-score label cells, table stripes, breadcrumb band);
  - `--parch-rule` is the parchment hairline. It is decorative only and never a control border.
- Keep every other B rule from round 1:
  - B's type stacks, small-caps headings, the 2px and 1px `--accent` heading rules, and the 4px radius;
  - no shadows;
  - mono `tabular-nums` for engine numbers;
  - the initiative tag strip.

## Which elements get parchment (all three variants)

| Group | Skeleton selectors | Treatment |
|---|---|---|
| Narration | `.line-narration`, `.line-dm-voice`, `article.room` | `--parch` fill, padded like a block (12px 14px). Serif prose as in B. The speaker label stays sans small caps in `--muted`. |
| Citations | `aside.source-pane .source-card` (prose, table and stat block), `button.cite`, the `span.cite-text` in the roll row | Source cards: `--parch` fill. Their breadcrumb sits on a `--parch-sunk` band. Passage tables stripe with `--parch-sunk`. `button.cite` becomes a small parchment chip: `--parch` fill, 1px `--parch-rule`, `--accent` numeral. |
| Character information | `aside.margin .panel` (Party, Turn order and conditions), `p.strip`, `p.mini-strip`, `.noun-expansion` | `--parch` fill. Ability grid label cells use `--parch-sunk`. |
| Stays paper | `.line-ic`, `.line-ooc`, `.line-aside`, `.confirm-row`, `.roll-row` (except its citation chip), `.initiative`, `p.turn-banner`, `form.composer`, `.interrupted`, `.status-box`, `.question`, `.answer`, the Library and the chrome | As in round-1 B. In B2c "paper" means `--surface` cards on the parchment ground. |

### How the variants differ, within the table above

**B2a — Vellum**
- Parchment elements are flat `--parch` with a 1px `--parch-rule` border.
- There is no top rule.

**B2b — Parchment**
- Same as B2a, plus a 2px solid `--accent` top border on each parchment block. The block's 1px `--parch-rule` border stays on the other three sides.
- The margin panel titles keep B's heading rule.

**B2c — Ground**
- `--bg` is parchment. The parchment elements become borderless sections on the ground: no fill change.
- Narration is set apart by a 1px `--parch-rule` rule above and below it instead.
- Paper elements become `--surface` cards with a 1px `--border`.
- The source pane cards keep `--parch` with a `--parch-rule` border, so they still read as a page.

## States and delivery

- The states are the same nine as round 1, with the same copy, switcher, theme toggle and font floor.
- Write the files in `docs/design/design-system/round-2/`:
  - `b2a-vellum.html`, `b2b-parchment.html`, `b2c-ground.html`;
  - `index.html`. Copy round 1's index structure. It holds this round's axis table, the parchment rule, a link to `../round-1/b-ledger.html` as the baseline, and the still-open OQ1–OQ3.
- Take screenshots with headless Brave over CDP (`~/.cache/stacks-sweep/cdp-shoot.mjs`, using a `CDP_PORT` of its own). Save them in `round-2/shots/`:
  - states 1, 2, 4, 6 and 7 at 1280 light;
  - states 2 and 6 at 1280 dark;
  - state 4 at 390 light.
- Do not commit and do not run `git push`. Brave only, never Chrome.
