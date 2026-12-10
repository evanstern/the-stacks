# Feature Specification: Design system — B5b Mechanics

**Feature Branch**: `task-0389-design-system`
**Created**: 2026-12-09
**Status**: Draft
**Input**: TASK-0389 card AC #4 and #5. The operator chose **B5b — Mechanics** on 2026-12-09
(`docs/design/design-system/decision.md`, the decision record). The decision record is the only
design input. Every requirement below traces to a section of it, written as `[D§n]`.

Scope-Paths: specs/142-design-system/, docs/design/design-system/, docs/design/chat-ui/decision.md, apps/web/, package.json, pnpm-lock.yaml, .gitignore

## Background

- **The chosen look.** B5b puts four grounds in the app [D§2]:
  - **page**: the window background, with the page texture;
  - **paper**: the table and the engine, flat, never textured;
  - **parchment**: the world and the words meant to be read, warm, textured;
  - **stone**: the numbers (live state, stat blocks, citation chips), pale slate, textured except chips.
- **Textures.** Long parchment blocks get **fibre**. Tight parchment blocks get **mottle**. All
  stone gets stone mottle. The page gets one 2048px tile, fixed to the window [D§2 Textures].
- **Frames.** Parchment and stone blocks get a double frame and a lift. **End caps** replace the
  double frame on room blocks and stat blocks only [D§2 Frames].
- **Type.** Serif is for story, sans is for people and the interface, and mono is for engine
  numbers. Headings are small caps over a 2px accent rule [D§1].
- **Reference implementation.** `docs/design/design-system/round-5/b5b-mechanics.html`. Its
  `<style>` element is the reference for the look. Its state shots and measurements are in
  `round-5/b5b-full/`.
- **Token sources.** `round-5/palettes.json` holds every colour token and the declared floors and
  ceilings. `round-5/textures.json` holds the texture layers. `round-5/texture-gen.py` generates
  them. `round-5/contrast-check.py` checks them [D§2 Token tables].
- **The app today** (`docs/design/design-system/research.md` §1):
  - `apps/web/app/app.css` holds the Daylight palette in shadcn token names, three blocks.
  - `apps/web/test/contrast.test.mjs` checks those blocks.
  - There are five shadcn primitives under `apps/web/app/components/ui/`.
  - The one slide-out panel is `apps/web/app/components/panel.tsx`.
  - Play stream row kinds are in `apps/web/app/play/stream.ts`.
  - Citations exist in Ask only. They locate a passage by book and section breadcrumb. They have no
    page number.
- **Vocabulary.** This spec uses the decision record's words: page, paper, parchment, stone, fibre,
  mottle, end caps, floor, ceiling. A **floor** is a texture's darkest point (the light-theme
  worst case). A **ceiling** is a texture's lightest point (the dark-theme worst case) [D§6 rule 1].

## Settled inputs (not reopened by this spec)

- The B5b material assignment [D§2].
- Muted end caps on room blocks and stat blocks only [D§2 Frames, D§6 rule 3].
- Fibre on long parchment blocks; mottle on tight ones [D§2].
- Paper rows are never textured [D§6 rule 2].
- Six entity hues, each with a glyph (OQ2) [D§5 Rulings].
- One house style for all books; no per-book theming hooks (OQ3) [D§5 Rulings].
- One bundled OFL serif, self-hosted, no CDN; sans and mono stay system stacks (OQ1) [D§5 Rulings].
- No modals; slide-out panels only [D§6].

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A player reads the table in B5b materials (Priority: P1)

A player at `/play/:sessionId` reads the stream. Room blocks, narration and DM voice sit on fibre
parchment. The party panel, turn order, conditions, the status strip, the mini-strip and an open
noun expansion sit on stone. Talk, rolls, confirm rows, the turn banner and the composer stay on
flat paper. The window background carries the page texture.

**Why this priority**: The stream is the product's main surface and the reason the operator chose
B5b. Every later story reuses its tokens and material classes.

**Independent Test**: Open the operator fixture route `/play/fixtures/<name>` at 1280px and 390px in
light and dark. Compare it with `round-5/b5b-full/b5b-s1..s5-*.png`. Run the component tests named
in `contracts/materials.md`.

**Acceptance Scenarios**:

1. **Given** a scene start, **When** the room block renders, **Then** it has fibre parchment, end
   caps in `--cap`, no double frame, and a small-caps heading over a 2px `--rubric` rule.
2. **Given** a narration row or a DM-voice row, **When** it renders, **Then** it has fibre
   parchment, the double frame in `--frame`, the lift, a sans speaker label and serif prose.
3. **Given** a talk, table-talk, aside, confirm, roll, initiative, floor, rules, reaction,
   roll-request or interrupted row, **When** it renders, **Then** it carries no texture and no
   material class.
4. **Given** a party panel, turn order, conditions panel, status strip or mini-strip, **When** it
   renders, **Then** it has stone mottle with the double frame in `--stone-frame`, and every engine
   number in it is mono with tabular figures.
5. **Given** a monster noun in narration, **When** the player opens it, **Then** the noun expansion
   renders as a stone stat block with end caps in `--stone-cap`. **And** it shows only the facts the
   projection already gives that viewer.
6. **Given** a 390px window, **When** the table renders, **Then** the margin is hidden, and the
   status strip and mini-strip stay in view on stone below the stream.

---

### User Story 2 - The operator reads a cited answer on book surfaces (Priority: P1)

The operator asks a rules question at `/ask`. Citation markers are stone chips with a flat fill.
The source pane shows the cited passage as a source card. A stat-block passage sits on stone with
end caps. Every other passage kind sits on fibre parchment. The card's breadcrumb names the book
and the section path, and never a page number.

**Why this priority**: Citations are constitution X's visible proof. The operator asked for
sourcebook material on citations first (round 1 note on the card).

**Independent Test**: Open the operator-only design specimen route `/design` (FR-030). It renders
the Ask answer and one source card per passage kind from fixture citations. Run `ask` component
tests and the page-number guard test.

**Acceptance Scenarios**:

1. **Given** an answer with citations, **When** it renders, **Then** each `[n]` marker is a stone
   chip: `--stone` fill, `--stone-frame` border, `--rubric` numeral, no texture, no lift.
2. **Given** a cited passage of kind `statBlock`, **When** the source pane shows it, **Then** the
   card is stone mottle with end caps in `--stone-cap`.
3. **Given** a cited passage of kind `prose`, `heading`, `list`, `table` or `sidebar`, **When** the
   source pane shows it, **Then** the card is fibre parchment with the double frame.
4. **Given** any source card, **When** it renders, **Then** its breadcrumb band reads
   `<book> › <section 1> › … › <section n>`. **And** no text matching `p. <digits>` or
   `pg. <digits>` appears in it.
5. **Given** the Library at `/books`, **When** it renders, **Then** every row is paper and every
   status pill carries its word (Ready, Ingesting · stage, Failed, Search-only).

---

### User Story 3 - Story text reads in one bundled serif (Priority: P2)

Narration, DM voice, in-character talk, room descriptions, source-card prose and Ask answers use
one OFL serif. The app serves the font from its own container. No request leaves for a CDN. The
operator picks the font from 2-3 candidates rendered in B5b, before any font ships.

**Why this priority**: The OQ1 ruling makes the serif part of the look. The pick needs an operator
look, so it runs beside the P1 stories and lands after them.

**Independent Test**: Load `/play/fixtures/<name>` with the network panel open. Confirm the serif
loads from `/fonts/` on the app's own origin. Run `apps/web/test/fonts.test.mjs`.

**Acceptance Scenarios**:

1. **Given** the serif candidates page, **When** the operator opens it, **Then** it shows 2-3 OFL
   serifs, each rendered in a copy of `b5b-mechanics.html`, in light and dark, with licence and size.
2. **Given** the operator's pick, **When** the font ships, **Then** its files, its `OFL.txt` and its
   `@font-face` rules live in `apps/web/`. **And** no `@font-face` `src` or `<link>` names another
   origin.
3. **Given** a story surface, **When** it renders, **Then** its body text uses `--font-serif`.
   **And** speakers, headings and interface text use `--font-sans`. **And** engine numbers use
   `--font-mono`.
4. **Given** the font has not loaded, **When** text renders, **Then** it shows in the system serif
   stack (`font-display: swap`). **And** the text stays readable.

---

### User Story 4 - Entity links carry a hue, a glyph and their possessive (Priority: P2)

A rule term in the stream or a source card is an entity link. It has its kind's hue and glyph:
spell ✦, condition ◐, action ➤, rule §, item ⚒, monster ☠. A possessive such as "Snag's" never
breaks from its name at a line end.

**Why this priority**: OQ2 kept the six hues. Constitution IX says status is never colour alone, so
the glyph is required with the hue. Round 1 noted the possessive break.

**Independent Test**: Run `apps/web/test/play/entity-link.test.tsx` and the possessive cases in
`apps/web/test/play/noun-text.test.tsx`. Open `/design` at 390px and confirm "Snag's" wraps as one
unit.

**Acceptance Scenarios**:

1. **Given** an entity link of any of the six kinds, **When** it renders, **Then** it shows the
   kind's glyph (hidden from screen readers), the name in the kind's hue, and a dotted underline.
   **And** a screen reader hears the name followed by the kind word.
2. **Given** a monster noun in narration, **When** it renders, **Then** it is an entity link of kind
   `monster`.
3. **Given** the text "Snag's", "Snag’s" or "Bors'", **When** it renders in a narrow column,
   **Then** the glyph, the name and the possessive suffix never split across lines. **And** the
   suffix is not part of the link's accessible name.
4. **Given** a character or NPC noun, **When** it renders, **Then** it is a person noun: dotted
   underline in the surrounding text colour, with no hue and no glyph.

---

### User Story 5 - Contrast stays true by script, in every engine (Priority: P1)

A maintainer changes a token or a texture. A check in `pnpm ci:check` fails if any text colour
drops under 4.5:1 on a texture floor (light) or ceiling (dark). A browser-driven script measures
the floors and ceilings in Chromium, WebKit and Gecko. Textures drop under forced colours and high
contrast. A long stream stays smooth.

**Why this priority**: The decision record requires that "AA checked by script" stays true [D§7
item 10]. Every render so far is Chromium [D§7 item 9]. A misrender found late would force a
rework of every material.

**Independent Test**: Run `pnpm --filter @the-stacks/web textures:measure` and
`pnpm --filter @the-stacks/web textures:perf`, then `pnpm ci:check`. Edit one texture strength
without re-measuring and confirm `ci:check` fails on the stale hash.

**Acceptance Scenarios**:

1. **Given** the committed measurement file, **When** `pnpm ci:check` runs, **Then** it fails if
   the file's source hash differs from the current token blocks, texture CSS and material CSS.
2. **Given** the measurement file, **When** `pnpm ci:check` runs, **Then** it fails if any light
   p0.5 is darker than its declared floor, or any dark p99.5 is lighter than its declared ceiling,
   in any engine at any device pixel ratio.
3. **Given** `palettes.json`, **When** `pnpm ci:check` runs, **Then** every text token passes
   4.5:1 on every paper, parchment and stone ground and on every declared floor and ceiling.
4. **Given** `forced-colors: active` or `prefers-contrast: more`, **When** any material block or
   the page renders, **Then** it has no background image.
5. **Given** the 300-row long-stream harness, **When** the perf script scrolls it in Chromium,
   WebKit and Gecko, **Then** each run meets the performance bar in `contracts/texture-gates.md`.

---

### Edge Cases

- **Windows wider than 2048px.** The page tile scales up to cover the window. It never repeats
  inside the window (FR-016).
- **Abutting material blocks.** Two adjacent material blocks keep at least 10px between them, so a
  parchment card never touches a stone card [D§7 item 11] (FR-017).
- **390px stone.** The margin is hidden at 390px. Stone appears in the status strip, the mini-strip,
  citation chips and inline stat blocks. This spec rules that this is enough (research R9). The
  final visual review asks the operator to confirm it (OQ-B).
- **WebKit and `background-attachment: fixed`.** Mobile WebKit may treat `fixed` as `scroll`. The
  play stream scrolls inside its own container, so the page does not scroll on `/play`. On other
  routes the tile scrolls and still joins without a seam (research R7).
- **Forced colours.** Textures, vignettes and the lift drop. Frames stay as system-colour borders.
  Status words stay.
- **Font fails to load.** The system serif stack renders. No layout breaks.
- **Long stream.** 300 textured and paper rows must meet the performance bar. If they do not, the
  raster fallback ships (FR-014).
- **Dark material against the page.** Dark parchment measures 1.37:1 and dark stone 1.36:1 against
  the dark page (flat tokens). The decision record's round-2 rule says not to ship a dark surface
  under 1.5:1 [D§4 Round 2]. B5b was chosen as built [D§5]. This spec does not change the palette.
  The measurement records p50 of each material and the page, and the final visual review asks the
  operator to rule (OQ-A).

## Requirements *(mandatory)*

### Functional Requirements

**Tokens**

- **FR-001**: `apps/web/app/app.css` MUST hold the B5 palette from `round-5/palettes.json` in its
  three token blocks, under the names in `contracts/tokens.md`. The Daylight values MUST be gone.
- **FR-002**: The two dark blocks MUST stay byte-identical (the existing SC-006 rule).
- **FR-003**: Tokens that exist only in the reference `<style>` (`border`, `mark`, `ok-surface`,
  `proc-surface`, `danger-surface`, `lift`, the radii) MUST take their values from
  `b5b-mechanics.html`, as listed in `contracts/tokens.md`.
- **FR-004**: The decision record's `--accent` (the oxblood heading rule and citation numeral) MUST
  be named `--rubric` in the app. The shadcn `--accent` MUST keep its shadcn meaning (hover fill).
- **FR-005**: The six entity hues MUST be named `--entity-spell`, `--entity-condition`,
  `--entity-action`, `--entity-rule`, `--entity-item` and `--entity-monster`.

**Textures**

- **FR-006**: A Node generator, `apps/web/scripts/texture-gen.mjs`, MUST produce all four texture
  keys (`fibre`, `parchment-mottle`, `stone-mottle`, `page`) per theme. Its output MUST equal
  `round-5/textures.json` byte for byte.
- **FR-007**: The generator MUST write `apps/web/app/styles/textures.css`. A `--check` mode MUST
  exit nonzero when that file differs from the generator's output.
- **FR-008**: `round-5/texture-gen.py` MUST also emit `parchment-mottle`, so the design record is
  regenerable (research R1).
- **FR-009**: Textures MUST stay inline SVG `data:` URIs unless FR-014 fires. They MUST make no
  network request.

**Materials**

- **FR-010**: `apps/web/app/styles/materials.css` MUST define the material classes and recipes in
  `contracts/materials.md`: page, parchment fibre, parchment mottle, stone, stone chip, end caps and
  section heading.
- **FR-011**: Every surface MUST carry the material that `contracts/materials.md` assigns it.
  Surfaces the mockup does not show MUST be paper.
- **FR-012**: Paper surfaces MUST carry no material class and no background image.
- **FR-013**: End caps MUST appear on room blocks, noun expansions and stat-block source cards
  only. Capped blocks MUST use top and bottom rules in place of the double frame.

**Gates and fallbacks**

- **FR-014**: If the cross-engine gate in `contracts/texture-gates.md` fails, the textures MUST
  switch to bundled raster tiles served from the app's own origin. The floors and ceilings MUST then
  be re-measured.
- **FR-015**: Under `forced-colors: active` and under `prefers-contrast: more`, every material block
  and the page MUST drop all background images. The flat ground colour MUST stay under
  `prefers-contrast: more`.
- **FR-016**: The page texture MUST use `background-size: max(2048px, 100vw, 100vh)`. A window of
  2048px or less MUST render exactly as the reference. A wider or taller window MUST show one
  scaled tile with no repeat.
- **FR-017**: Any container that stacks material blocks MUST keep at least 10px between adjacent
  blocks.

**Type**

- **FR-018**: `--font-serif`, `--font-sans` and `--font-mono` MUST exist as theme tokens. Until the
  serif ships, `--font-serif` MUST hold the reference's system serif stack.
- **FR-019**: Story text MUST use `--font-serif`: narration, DM voice, in-character talk (italic),
  room descriptions, source-card prose and Ask answers.
- **FR-020**: Speakers, headings, people and interface text MUST use `--font-sans`.
- **FR-021**: Engine numbers MUST use `--font-mono` with tabular figures: party stats, roll totals,
  citation numerals and stat-block numbers.
- **FR-022**: Section headings on parchment and stone MUST be small caps over a 2px `--rubric`
  rule.
- **FR-023**: The bundled serif MUST be the operator's pick from the serif checkpoint (task T020).
  No font file MUST ship before that pick is recorded in the decision record.
- **FR-024**: The serif MUST ship as WOFF2 files under `apps/web/public/fonts/`, with its `OFL.txt`
  beside them. The total serif bytes MUST NOT exceed 200 KB.

**Entity links**

- **FR-025**: An `EntityLink` component MUST render the six kinds with their hue token and glyph
  (✦ ◐ ➤ § ⚒ ☠). The glyph MUST be `aria-hidden`. The kind word MUST follow the name for screen
  readers only.
- **FR-026**: Monster nouns in `NounText` MUST render as `EntityLink` kind `monster`. Character and
  NPC nouns MUST render as person nouns (no hue, no glyph).
- **FR-027**: A noun followed by `'s`, `’s` or a bare `'` after a final `s` MUST render inside one
  no-wrap unit with that suffix. The suffix MUST stay outside the button.

**Citations**

- **FR-028**: A source card's breadcrumb MUST be built from `Citation.book` and `Citation.section[]`
  only. The app MUST NOT render a page number (research R10).
- **FR-029**: Citation markers in Ask MUST render as stone chips (flat fill, no texture, no lift).

**Specimen and records**

- **FR-030**: An operator-only route `/design` MUST render every material surface with real
  components and fixture data drawn from the `greyhollow-ford-duo` seed and `packages/srd`. It MUST
  be the harness for state shots and the gap check.
- **FR-031**: `docs/design/chat-ui/decision.md` MUST carry an amendment: B5b supersedes the Daylight
  palette, and "no CDN, no webfonts" becomes "no CDN; one bundled OFL serif".
- **FR-032**: The Design System artifact (https://claude.ai/artifact/NZP2fCE3fPZPK2hz5mRWQA) MUST
  hold the chosen tokens, type, components and a README (card AC #4).

### Constitution-Driven Requirements *(mandatory)*

- **CR-003** (III/V. One state): The noun expansion and every restyled surface MUST show only facts
  the projection already gives that viewer. This spec adds no data to any view.
- **CR-007** (IX. UX quality bar): Every restyled view MUST use no modal, work at 1280px and 390px,
  stay keyboard-reachable, and keep every status word. Entity hues MUST pair with glyphs.
- **CR-008** (X. Citations): Source cards MUST keep book, section and quote span. The quote `<mark>`
  MUST stay.
- **CR-009** (XI. Operator-owned content): The spec MUST ship no proprietary faces, colours or
  assets. D&D Beyond stays vocabulary only. The serif MUST be OFL. Fixture copy MUST come from the
  seed and `packages/srd`.
- **CR-010** (XII. Self-hostable): Fonts and any raster textures MUST be served from the app
  container. `docker compose up` from a clean clone MUST still work.

### Key Entities

- **Ground**: one of page, paper, parchment, stone. Each has a token and, except paper, a texture.
- **Texture**: a generated layer stack per theme: `fibre`, `parchment-mottle`, `stone-mottle`,
  `page`.
- **Declared floor / ceiling**: per ground, from `palettes.json` (`floor-*` light, `ceil-*` dark).
  Text tokens are checked against them.
- **Measured floor / ceiling**: p0.5 (light) and p99.5 (dark) of a rendered, text-free block, per
  engine and device pixel ratio. They must not be worse than the declared values.
- **Entity kind**: spell, condition, action, rule, item, monster. Each has a hue token and a glyph.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `pnpm ci:check` passes with the B5 tokens, and the token check reports zero contrast
  failures over every pair in `contracts/tokens.md`.
- **SC-002**: The texture generator's output equals `round-5/textures.json` for all 8 values
  (4 keys × 2 themes).
- **SC-003**: The measurement file covers 3 engines × 2 device pixel ratios × 2 themes × 4 grounds
  (48 samples). Every light p0.5 is at or above its declared floor's luminance. Every dark p99.5 is
  at or below its declared ceiling's luminance.
- **SC-004**: Under `forced-colors: active` and `prefers-contrast: more`, the standard deviation of
  luminance inside every material block is under 0.5 levels of 255 in every engine whose emulation
  Playwright supports (at least Chromium). `materials.css` drops textures for every material class
  and `body` in one media block.
- **SC-005**: The 300-row harness meets the performance bar in `contracts/texture-gates.md` in all
  3 engines, at 1280×900 and 390×844, at device pixel ratios 1 and 2.
- **SC-006**: At 2560×1440 and 3840×2160 the page shows no tile boundary inside the viewport.
- **SC-007**: On `/design` and `/play/fixtures/<name>`, every gap between adjacent material blocks
  is at least 10px at 1280px and 390px.
- **SC-008**: No rendered breadcrumb or source card matches `/\bp(g)?\.\s?\d+/`.
- **SC-009**: The app requests zero cross-origin resources on `/play/fixtures/<name>`, `/ask`,
  `/books` and `/design` (checked by the state-render script).
- **SC-010**: The operator signs off the final visual review against `round-5/b5b-full/`, with
  OQ-A and OQ-B ruled and recorded in the decision record.

## Out of Scope

- The SRD Cover table data bug: in `packages/srd` `rule.json`, the Three-Quarters row is split in
  two [D§7 item 6]. It is a data defect. T040 cards it.
- Per-book theming and any per-book hook [D§5 OQ3].
- Wiring entity links for spells, conditions, actions, rules and items. The app has no data that
  names those kinds in the stream today (research R11). T040 cards it.
- Structured rendering of `table` and `statBlock` passage text as tables and ability grids. Passages
  are plain text today (research R12). T040 cards it.
- A roll row "why" grid with a rule citation chip. Roll rows carry no rule citation today. T040
  cards it.
- Page numbers in citations, unless a later ingest adds them [D§7 item 8].
- Any new font for sans or mono.
- Retuning colours or textures for taste. A texture strength change is allowed only to restore a
  failed floor or ceiling (contracts/texture-gates.md).

## Choices this spec makes

The decision record does not settle these. The spec settles them; T037 shows the visible ones to the
operator.

- The operator-only `/design` specimen route, and `playwright` as a devDependency (plan.md,
  Complexity Tracking).
- `--rubric` as the app name for the decision record's `--accent` (research R2).
- The page tile scales up past 2048px (`background-size: max(2048px, 100vw, 100vh)`). The operator
  has not seen a scaled tile (research R7).
- Every noun expansion (monster, character, NPC) is a stone stat block with end caps. The mockup
  shows only a monster's. Character and NPC facts are words (role, appearance), not numbers.
- Thresholds: serif ≤ 200 KB, raster fallback ≤ 600 KB, 10px between material blocks, tight
  parchment under 40ch or three lines, and the performance bar numbers in
  `contracts/texture-gates.md`.
- The seven-family serif longlist (research R17). It is a starting point, not a pick.

## Open questions for the operator

These do not block implementation. The final visual review (T037) asks them.

- **OQ-A**: Dark parchment (1.37:1) and dark stone (1.36:1) sit under the round-2 "1.5:1 against
  the page" rule as flat tokens. The textured p50 values are in the measurement file. Rule one:
  accept B5b as chosen and amend the round-2 rule, or raise the dark materials.
- **OQ-B**: At 390px, stone appears only in the strips, chips and inline stat blocks. This spec
  rules it enough (research R9). Confirm or ask for more.
- **OQ-C**: Character and NPC nouns render as person nouns with no hue and no glyph. The mockup
  shows NPC names as plain text. Confirm.

## Assumptions

- The operator's machine runs the browser-driven scripts. CI stays browser-free (research R4).
- The serif candidates and the Playwright browsers are downloaded only after the operator's go.
- Fixture copy for `/design` comes from `greyhollow-ford-duo` and `packages/srd`.
- Old specs and runbooks that cite Daylight or "no webfonts" stay as written. They are history
  (constitution, Governance: Historical numbering).
