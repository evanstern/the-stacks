# TASK-0389 decision record: B5b — Mechanics

Status: decided. Date: 2026-12-09. Decided by: the operator.
Next step: author a Spec Kit spec against this record (design-rounds Phase 5).

## 1. Decision

The operator chose **B5b — Mechanics**.

- Option file: `round-5/b5b-mechanics.html`.
- Live URL: http://localhost:8389/design-system/round-5/b5b-mechanics.html#state=2&theme=light
- Base: **B — Ledger** (round 1). Type encodes provenance:
  - serif for story;
  - sans for people and the interface;
  - mono for engine numbers;
  - small caps headings over 2px accent rules.
- Rule that B5b adds: **stone is the numbers, parchment is the words meant to be read.**

## 2. The chosen system in one page

### Four grounds

| Ground | Token | Use |
|---|---|---|
| Page | `--page` (`--bg`) | The window background. Carries the page texture. Everything else sits on it as an object. |
| Paper | `--surface`, `--sunk` | The table and the engine. Flat. Never textured. |
| Parchment | `--parchment` | The world and the words meant to be read. Warm. Textured. |
| Stone | `--stone` | The numbers: live state, stat blocks and citation chips. Pale grey-blue slate. Textured, except chips. |

### Material assignment in B5b

| Material | Holds |
|---|---|
| Stone | Party panel. Turn order and conditions. Status strip. Mini-strip. Noun expansion stat block. Stat-block source card. Citation chips (flat fill, no texture). |
| Fibre parchment | Narration. DM voice. Room block. Prose source cards. Table source cards. |
| Mottled parchment | Any tight parchment block. B5b has none outside the list above, so this is a rule for new surfaces. |
| Paper (flat) | Talk. Table talk. Asides. Confirm rows. Rolls. Initiative. Turn banner. Composer. Interrupted rows. The Ask question and answer. The Library. The chrome. |

Long blocks get fibre. Tight blocks get mottle. Fibre looks busy in tight areas.

Roll rows and initiative rows stay paper in B5b, even though they carry numbers. Stone is for live state, stat blocks and chips. This is as built and as chosen.

### Frames

- **Double frame** on every parchment and stone block: 1px border plus a 1px inset outline in `--frame` (parchment) or `--stone-frame` (stone).
- **Lift:** `box-shadow: 0 4px 10px var(--shadow)`.
- **End caps:** muted 2px rules with 5px diamonds.
  - They appear on **room blocks and stat blocks only**.
  - Stat blocks are the noun expansion and the stat-block source card.
  - Capped blocks use top and bottom rules in place of the double frame.
  - Caps use `--cap` on parchment and `--stone-cap` on stone.
- Section headings keep the 2px `--accent` underline on both materials.
- Edge vignette: `radial-gradient(ellipse at 50% 40%, transparent 55%, var(--parchment-vignette | --stone-vignette) 100%)`.

### Textures

- Textures are inline SVG `feTurbulence` noise in `data:` URIs. There is no network request, no asset and no CDN.
- Every tile holds a whole number of noise cycles, with `stitchTiles='stitch'`. Tiles join without a seam.
- The page texture is **one 2048px tile**, set with `background-attachment: fixed`. It does not repeat inside a normal window.
- Layer keys: `fibre` (long parchment), `parchment-mottle` (tight parchment), `stone-mottle` (all stone), `page` (body).
- Material recipe: `background: <texture layers>, <vignette>, var(--parchment | --stone);`.
- Page recipe: `background: <page layers>, var(--page); background-attachment: fixed;`.

### Token tables

The source of truth is in `round-5/`. Do not copy values from this file.

| File | Holds |
|---|---|
| `round-5/palettes.json` | Every colour token, light and dark, and the `floor-*` contrast floors. |
| `round-5/textures.json` | The texture layers per theme (`fibre`, `parchment-mottle`, `stone-mottle`, `page`). |
| `round-5/texture-gen.py` | The generator for `textures.json`. |
| `round-5/contrast-check.py` | The contrast check. `python3 contrast-check.py palettes.json` prints `fails 0`. |

## 3. Path to the choice

| Round | Shown | Operator's words | Changed next |
|---|---|---|---|
| 1 | A Daylight, B Ledger, C Folio. Axis: how much book shows through the table. Nine states, light and dark, 1280px and 390px. | "I like B -- Ledger most. I would like to see more sourcebook style parchment color used throughout, particularly when citing, displaying character information (party), and I'd also like to see it in narration." | A and C dropped. Parchment added to citations, party and narration. |
| 2 | B2a Vellum, B2b Parchment, B2c Ground. Axis: parchment intensity. All flat tints. | "I'm not seeing anything that looks like parchment." Then: "give a look at how D&D beyond handles their 'parchment'. I'd like something more akin to that." Then: "Yes, build round 3". | Measured D&D Beyond (research.md §5). Parchment became lifted, framed, grained objects on a near-white page. Dark mode lamplit. |
| 3 | B3a Stone, B3b Sidebar, B3c Aged. Axis: tan versus stone, and age. | "I don't see the noise … they still look drab and flat." "Stone's borders and parchment colors are about right." "I like the caps on the borders, but … they are heavy and stand out a bit much. Maybe only use in very select places and turn them down from bold black?" | Kept B3a Stone. Replaced grain with a measured, visible texture. Caps muted and limited. |
| 4 | B4a Mottled, B4b Fibrous, B4c Laid (adds page texture). Axis: texture amount and placement. | "I actually like b4c's background being mottled (although it repeats jaringly)." "We could use both b4b's fiber AND b4a for different things … in tight areas the fiber looks busy but for longer blocks it looks very nice." "I'd also perhaps tone the colors down just a touch." "For the 'stone' mottled look — maybe we can use it if we change it into a pale gray-blue (light slate) color as actual 'stone'." | Two parchment textures by block length. Colours toned down. New slate stone. Page tile rebuilt as whole noise cycles. |
| 5 | B5a Stone for state, B5b Stone for mechanics, B5c Stone for books. Axis: what goes on stone. | Chose B5b — Mechanics (2026-12-09). | Decision record, then the spec. |

Notes on the path:

- The round-2 dark parchment `#2a241b` measured 1.1:1 against the page. That was a palette defect, not only taste.
- The round-3 grain varied the ground by about 1 level in 255 (SD 0.76). The operator was right that it was invisible.
- Round 5 build 1 used 1013px and 1427px page tiles. The 1013px tile showed a seam. Whole noise cycles per tile fixed it (seam step 0.07 levels).

## 4. Rejected, and why

A later editor must not reintroduce any item below without new evidence. New evidence means a new operator look at a rendered option, or a new measurement. A preference in a chat turn is not evidence.

### Round 1

| Rejected | Reason |
|---|---|
| **A — Daylight** | Stated risk of the option (from its round index); the operator gave no reason. Stated risk: generic; narration and mechanics share one voice. |
| **C — Folio** | Stated risk of the option (from its round index); the operator gave no reason. Stated risk: skeuomorphic, dense chrome, reads as a D&D Beyond imitation. |

Reintroducing a single-voice type system or a whole-app sourcebook skin needs a new operator look. The rejection was a choice of B, not a measured failure.

### Round 2

| Rejected | Reason |
|---|---|
| **B2a Vellum** (`#f6efdf` flat tint) | The operator saw no parchment. It reads as warm cards. |
| **B2b Parchment** (`#efe3c6`, 2px accent top rule) | Same. Busy when stacked in a long stream. |
| **B2c Ground** (parchment page, paper cards) | Same. Table rows look pasted on. Closest to Folio. |
| Dark parchment `#2a241b` | 1.1:1 against the dark page. The surface was invisible. |

Do not reintroduce flat tints as the parchment treatment. Do not ship a dark surface under 1.5:1 against its page. Round 3's lamplit dark tan measured 1.55:1.

### Round 3

| Rejected | Reason |
|---|---|
| Heavy near-black sidebar rules and caps on every block | Too loud. The operator liked caps but asked to turn them down and use them in select places. |
| **B3b/B3c tan sidebar split** (tan for the world, stone for books) | The operator said "Stone's borders and parchment colors are about right" and chose to develop B3a Stone. The tan material was dropped in favour of Stone's colours. The record gives no reason against the tan split itself. |
| Grain at alpha .05 | Measured invisible (SD 0.76 of 255). The operator saw it as drab and flat. |

Do not reintroduce near-black rules or caps on every block. Do not set texture strength by eye on a single screen. Measure it.

### Round 4

| Rejected | Reason |
|---|---|
| Fibre on every block (B4b used everywhere) | Busy in tight areas. Fibre is for long blocks only. |
| Round-4 colour saturation | The operator asked to tone it down a touch. Round 5 lowered saturation and strength about 20%. |
| Page tile that repeats (B4c) | The operator said it "repeats jaringly". The round-5 page is one 2048px fixed tile with whole noise cycles. |
| Warm-tan "stone" | The operator asked for a pale grey-blue slate. `--stone` now means slate. `--parchment` means the warm material. |

Do not put fibre in a tight block. Do not use a page tile that is not a whole number of noise cycles.

### Round 5

| Rejected | Reason |
|---|---|
| **B5a — Stone for state** | Stated risk of the option (from its round index); the operator gave no reason. Stated risk: stat blocks on parchment sit close to narration and may blur together. |
| **B5c — Stone for books** | Stated risk of the option (from its round index); the operator gave no reason. Stated risk: long prose source cards on slate may read cold. |

Moving stat blocks back to parchment, or putting prose and table source cards on stone, needs a new operator look. The rejection was a choice of B5b, not a measured failure.

## 5. Modifications requested on top of B5b

None. B5b is chosen as built.

The back link in the mockup reads "← Round 1". That text is a mockup artifact, not a design choice. Do not carry it into the app.

### Rulings

The operator ruled OQ1-OQ3 on 2026-12-09, by question card.

| Id | Ruling |
|---|---|
| OQ1 fonts | Bundle one open-licence (OFL) serif, self-hosted from the app's own container, for narration and book text. There is still no CDN. The sans and mono stay system stacks. This amends "no CDN and no webfont" to "no CDN; one bundled OFL serif". |
| OQ2 entity hues | Keep the six hues (spell, condition, action, rule, item, monster), each with its glyph. Every hue passes 4.5:1 on paper, parchment, stone and their texture floors. The glyph keeps colour from being the only cue. |
| OQ3 book themes | One house style for all books. The spec defines no per-book theming hooks. A later card may add them if a real imported book needs it. |
| OQ-A dark materials | Accept B5b dark as built and amend the round-2 rule. Ruled 2026-12-09 by question card at the T037 final review; the operator's answer was "Accept, amend the rule". Measured textured p50 against the dark page: parchment 1.39:1, stone 1.21:1. The amended rule: blocks separate from the page by frame, shadow and end caps; the ground-to-page ratio is advisory, not a gate. |
| OQ-B stone at 390px | Enough as built. Ruled 2026-12-09 at T037; the operator's answer was "Enough as built". At 390px, stone appears in the status strip, mini-strip, chips and inline stat blocks. Research R9 stands. |
| OQ-C person nouns | Confirmed. Ruled 2026-12-09 at T037; the operator's answer was "Confirm plain people". Character and NPC nouns render with a dotted underline, no hue and no glyph. Monsters keep the glyph and hue. |
| Sign-off | The operator signed off the built look against B5b on 2026-12-09 at T037 ("Signed off"), with `build/review.html` and the Gate 1-4 outputs in front of them. |
| OQ4 serif | Literata. Ruled 2026-12-09 by question card, from `serif/index.html` (T020); the operator's answer was "Literata". Candidates: Source Serif 4, Literata and Crimson Pro, each OFL-1.1 and verified at its upstream licence file. Literata is the heaviest and widest of the three, and the most legible on fibre parchment; it wraps to more lines. Its Latin subset (regular, italic, semibold) is 101,588 B. |

## 6. Binding constraints

### Phase 2 constraints (from the card, still binding)

- No modals. Use slide-out panels only.
- WCAG AA in light and dark, computed (`round-1/contrast-check.py`).
- Status is never colour alone.
- Support 1280px and 390px.
- Screen-reader parity with the stream.
- No CDN. One bundled OFL serif, self-hosted from the app's own container, for narration and book text (OQ1 ruling; amends the chat-ui "no CDN and no webfont" constraint). The sans and mono stay system stacks.
- Every ruling shows a why (rule, DC, primitive).
- Library citations carry book, section and quote span.
- No proprietary content. D&D Beyond is vocabulary only.
- Use real copy from the greyhollow-ford-duo seed and `packages/srd`.

### Rules derived from the rounds

1. Contrast on textures:
   - Light themes: every text colour passes 4.5:1 on each texture's darkest point (`floor-parchment`, `floor-stone`, `floor-page` in `round-5/palettes.json`).
   - Dark themes: every text colour also passes on each texture's lightest point (`ceil-parchment`, `ceil-stone`, `ceil-page`), because light text is worst there.
   - Measure both at full resolution, from PNG and never JPEG, with text hidden.
   - Re-measure when a texture changes.
   - History: full-resolution measurement found the light stone texture at `#c2c8ce`, under its floor. Its strength was weakened from .8 to .62. It now measures `#c7ccd2` (`round-5/b5b-full/measurements.json`).
2. Paper rows never get texture.
3. End caps appear only on room blocks and stat blocks.
4. Status is never colour alone. Every status carries a word. Every entity link carries a glyph.

## 7. Open implementation questions for the spec

OQ1-OQ3 are ruled (see "Rulings" in section 5). These questions stay open. Each is stated without an answer.

1. Inline SVG noise, or pre-rendered bundled texture images. What does rendering cost on long streams. Resolved: research R16 as amended; the raster tiles shipped (T016), by operator ruling 2026-12-09.
2. Texture under forced-colors and high-contrast mode. It should drop. Resolved: the accessibility drop in `specs/142-design-system/contracts/materials.md` (FR-015), measured at 0 by Gate 1.
3. Windows wider than 2048px, where the fixed page tile can repeat. Resolved: FR-016 sets `background-size: max(2048px, 100vw, 100vh)`; Gate 1 wide entries check it (`specs/142-design-system/contracts/texture-gates.md`).
4. Stone at 390px. The party and turn-order panels are hidden there. Only the status strip and mini-strip carry stone, with chips and stat blocks inline. Whether that is enough stone at 390px is open. Resolved: OQ-B ruling in §5 (2026-12-09), enough as built.
5. How to bind an entity link to its possessive ("Snag's") so a line break cannot split them. Round 1 noted this. Resolved: FR-027 in `specs/142-design-system/spec.md`, implemented by T030.
6. The SRD Cover table data bug. In `packages/srd` `rule.json`, the Three-Quarters row is split in two. This is a separate defect, not a design question. Resolved: follow-up card TASK-0390 (T040).
7. **Which OFL serif.** The operator ruled "bundle one" but did not choose which. Every approved mockup rendered a system serif. The spec must include an operator checkpoint that shows 2-3 candidates in B5b before any font ships. Resolved: OQ4 in §5, Literata.
8. **Page numbers.** Mockup breadcrumbs show "p. 15" and "p. 290". The app's citation model has a book and section breadcrumb and no page number (research.md section 1). The spec must not invent page numbers. Treat them as a mockup artifact unless the ingest adds them. Resolved: research R10; no page numbers rendered; the T027 test.
9. **Cross-engine rendering.** Every render so far is Chromium (Brave). Check the SVG noise and the fixed page background in WebKit and Gecko. Bundled raster textures are the fallback. Resolved: Gate 2, `docs/design/design-system/build/cross-engine.md`.
10. **Scripted measurement.** Texture floors and ceilings are hand-measured constants. The spec should make the measurement a script, so that "AA checked by script" stays true. Resolved: Gate 1 `apps/web/scripts/measure-textures.mjs` and `apps/web/test/textures.test.mjs`.
11. **Stacked source cards.** At 1280px in state 7, the parchment table card and the stone stat-block card abut with no gap between the two materials. Resolved: the 10px gap rule (FR-017), verified by Gate 4 `states.json`.
12. **Superseded decisions to amend.** `docs/design/chat-ui/decision.md` holds the Daylight palette and the "no webfonts" line. The current constitution (3.0.0, `.specify/memory/constitution.md`) has no font rule. The webfont line lives in the chat-ui decision. Resolved: T038 amended `docs/design/chat-ui/decision.md` (status line, B5b pointer, font clause); the font rule is OQ1 and FR-018 and FR-024.
