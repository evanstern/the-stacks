# Contract: materials (spec 142)

The reference for every recipe is the round-5 block of the `<style>` element in
`docs/design/design-system/round-5/b5b-mechanics.html` (the rules after the comment
`round 5: two materials`). Match it. Where this contract and the reference differ, this contract
wins and the difference is listed under "Deviations".

## Classes (`apps/web/app/styles/materials.css`)

| Class | Ground | Texture token | Vignette | Frame | Lift | Radius |
|---|---|---|---|---|---|---|
| `.parchment-fibre` | `--parchment` | `--tex-fibre` | `--parchment-vignette` | double, `--frame` | `--lift` | `--radius-material` |
| `.parchment-mottle` | `--parchment` | `--tex-parchment-mottle` | `--parchment-vignette` | double, `--frame` | `--lift` | `--radius-material` |
| `.stone` | `--stone` | `--tex-stone-mottle` | `--stone-vignette` | double, `--stone-frame` | `--lift` | `--radius-material` |
| `.stone-chip` | `--stone` | none | none | 1px `--stone-frame` | none | 3px |
| `.end-caps` (with a material class) | as its material | as its material | as its material | top and bottom 2px rules in `--cap` (parchment) or `--stone-cap` (stone), plus 5px diamonds at each end | `--lift` | 0 |
| `.section-heading` | inherits | none | none | 2px `--rubric` bottom rule | none | none |

### Cascade

- Import `textures.css` and `materials.css` at the top of `app.css`, directly after
  `@import "tailwindcss";`. CSS requires every `@import` before other rules.
- Wrap every rule in `materials.css` in `@layer components`.
- Tailwind utilities sit above that layer. A surface that gains a material class MUST drop its
  `bg-*`, `border*`, `rounded-*`, `shadow-*` and padding utilities, or they override the material.
- Gate 4 checks the computed `background-image` and `background-color` of every material block, so
  a leftover utility fails there even when a class-presence test passes.

### Recipes

- **Material background.** `background: var(<texture>), radial-gradient(ellipse at 50% 40%,
  transparent 55%, var(<vignette>) 100%), var(<ground>);`
- **Double frame.** `border: 1px solid <frame>; outline: 1px solid <frame>; outline-offset: -4px;`
- **End caps.** Copy the reference's `::before` and `::after` rules (the `clip-path` diamond).
  Set `border: 0`, `border-top` and `border-bottom` to `2px solid <cap>`, `outline: 0`,
  `border-radius: 0`.
- **Cells.** Inside a parchment block, use `--cell` and `--cell2` for table and grid cells and
  `--frame` for row rules. Inside a stone block, use `--stone-cell`, `--stone-cell2` and
  `--stone-frame`.
- **Section heading.** `font-variant-caps: all-small-caps; letter-spacing: .06em;
  border-bottom: 2px solid var(--rubric);` in `--font-sans`.
- **Page.** On `body`: `background: var(--tex-page), var(--background);
  background-attachment: fixed; background-size: max(2048px, 100vw, 100vh);`. Apply the size to
  the texture layers only. Do not change any layer's tile size.
- **Padding.** Uncapped material blocks use `12px 16px` (reference). Capped blocks keep the same
  padding.

### Accessibility drop

Write one block at the end of `materials.css`:

```css
@media (forced-colors: active), (prefers-contrast: more) {
  /* every material class and body */ { background-image: none; box-shadow: none; }
}
```

Keep `background-color` (the flat ground) under `prefers-contrast: more`. Do not set colours under
`forced-colors: active`; the browser sets them.

## Assignment

The tests named in the last column assert the class. "Paper" means: no material class and no
background image. Paper surfaces keep their current `bg-card`, `bg-muted` or `bg-background`
classes; their values change through the tokens.

### Play stream (`apps/web/app/play/components/`)

| Surface | File | Material | Caps | Test |
|---|---|---|---|---|
| Room block | `room-block.tsx` | `.parchment-fibre` | yes, `--cap` | `test/play/room-block.test.tsx` |
| Narration row (prose and dialogue segments) | `transcript.tsx` | `.parchment-fibre` | no | `test/play/transcript-stream.test.tsx` |
| Narration-stream row (in progress) | `transcript.tsx` | `.parchment-fibre` | no | `test/play/transcript-stream.test.tsx` |
| DM voice: `talk` row of kind `npc_say` | `transcript.tsx` | `.parchment-fibre` | no | `test/play/npc-say.test.tsx` |
| Player talk, table talk, whisper, Asks the DM | `transcript.tsx` | paper | no | `test/play/transcript-stream.test.tsx` |
| Aside | `transcript.tsx` | paper | no | same |
| Floor line | `transcript.tsx` | paper | no | same |
| Intent row | `transcript.tsx` | paper | no | same |
| Rules row | `transcript.tsx` | paper | no | same |
| Confirm row | `confirm-row.tsx` | paper | no | `test/play/confirm-row.test.tsx` |
| Roll row | `roll-row.tsx` | paper | no | `test/play/roll-row.test.tsx` |
| Reaction row | `reaction-row.tsx` | paper | no | `test/play/reaction-rows.test.tsx` |
| Roll-request row | `roll-request-row.tsx` | paper | no | `test/play/reaction-rows.test.tsx` |
| Action card | `action-card.tsx` | paper | no | `test/play/action-card.test.tsx` |
| Turn banner | `turn-banner.tsx` | paper | no | `test/play/turn-banner.test.tsx` |
| Composer, action bar, intent pill | `composer.tsx`, `action-bar.tsx`, `intent-pill.tsx` | paper | no | `test/play/composer.test.tsx` |
| Filter chips, read ring, presence strip, mode badge | `filter-chips.tsx`, `read-ring.tsx`, `presence-strip.tsx`, `mode-badge.tsx` | paper | no | existing tests |
| Table header, floor controls | `table-header.tsx`, `floor-controls.tsx` | paper | no | existing tests |
| Noun expansion (monster, character, NPC) | `noun-text.tsx` | `.stone` | yes, `--stone-cap` | `test/play/noun-text.test.tsx` |
| Party panel | `party-panel.tsx` | `.stone` | no | `test/play/party-panel.test.tsx` |
| Turn order | `turn-order.tsx` | `.stone` | no | `test/play/turn-order.test.tsx` |
| Margin sections (party, turn order, conditions) | `margin.tsx` | `.stone`, one block per section | no | `test/play/margin.test.tsx` |
| Status strip | `status-strip.tsx` | `.stone` | no | `test/play/status-strip.test.tsx` |
| Mini-strip | `mini-strip.tsx` | `.stone` | no | `test/play/margin.test.tsx` or a new `test/play/mini-strip.test.tsx` |
| Slide-out panel bodies (ledger, approvals, scene, table mode, DM seat, start scene) | `ledger-list.tsx`, `proposal-list.tsx`, `scene-panel.tsx`, `table-mode-panel.tsx`, `dm-seat-panel.tsx`, `start-scene-panel.tsx` | paper | no | existing tests |

### Ask, Library and chrome

| Surface | File | Material | Caps | Test |
|---|---|---|---|---|
| Question and answer turns | `apps/web/app/routes/ask.tsx` | paper | no | `test/turns.test.mjs`, `test/ssr.test.mjs` |
| Citation marker `[n]` | `apps/web/app/routes/ask.tsx` | `.stone-chip` | no | `test/ask-surfaces.test.tsx` (new) |
| Source card, passage kind `statBlock` | `apps/web/app/routes/ask.tsx` | `.stone` | yes, `--stone-cap` | `test/ask-surfaces.test.tsx` |
| Source card, any other passage kind | `apps/web/app/routes/ask.tsx` | `.parchment-fibre` | no | `test/ask-surfaces.test.tsx` |
| Source card breadcrumb band | `apps/web/app/routes/ask.tsx` | band in `--cell` (parchment) or `--stone-cell` (stone) | no | `test/ask-surfaces.test.tsx` |
| Library rows, upload card, stepper | `apps/web/app/routes/books.tsx` | paper | no | `test/books.test.mjs` |
| Sources button and panel body | `apps/web/app/components/sources.tsx` | paper | no | existing |
| Shell, sidebar, bottom tab bar | `apps/web/app/shell/shell.tsx` | paper | no | existing |
| Settings, sign-in, invite redeem, About | `routes/settings.tsx`, `sign-in.tsx`, `invite-section.tsx`, `routes/about.tsx` | paper | no | existing |
| Panel (Sheet) | `apps/web/app/components/panel.tsx`, `apps/web/app/components/ui/sheet.tsx` (change `bg-background` to `bg-card`) | paper | no | `test/no-dialog.test.mjs` |
| Page | `apps/web/app/app.css` (`body`) | page | no | `test/textures.test.mjs` |

### Tight parchment

B5b has no tight parchment block [D§2]. `.parchment-mottle` exists for new surfaces. A new
parchment block narrower than 40ch or shorter than three lines of body text MUST use it.

## Gaps

Every container that stacks material blocks MUST set a gap of at least 10px between children. The
transcript list, the margin and the source pane are such containers.

## Deviations from the reference

- `background-size: max(2048px, 100vw, 100vh)` on the page (research R7).
- The accessibility drop block (research R8).
- The reference's `.room` is an `<article>` with an `<h2>`. Keep the app's current element and
  heading level; apply the classes only.
- Mockup artifacts that do not ship: the "← Round 1" back link [D§5], page numbers in breadcrumbs
  [D§7 item 8], and the font-floor toggle.
