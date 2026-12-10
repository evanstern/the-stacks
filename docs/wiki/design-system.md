---
name: design-system
description: The web design system (TASK-0389, specs/142-design-system) - the B5 palette tokens in app.css, the generated texture tokens and raster tiles, the material classes (parchment-fibre, parchment-mottle, stone, stone-chip, end-caps, section-heading), the Literata serif, the accessibility drop, the texture and state gates, and the operator-only /design specimen route.
kind: component
sources:
  - apps/web/app/app.css
  - apps/web/app/styles/materials.css
  - apps/web/app/styles/textures.css
  - apps/web/app/styles/fonts.css
  - apps/web/app/routes/design-specimen.tsx
  - apps/web/scripts/texture-gen.mjs
  - apps/web/scripts/texture-source.mjs
  - apps/web/scripts/rasterize-textures.mjs
  - apps/web/scripts/render-states.mjs
verified_against: a3c2ae21c65360f59d82d1525ba9bc21ee9cba97
---

# Design system

TASK-0389 (specs/142-design-system) replaces the Daylight theme with the B5 look: warm paper
tokens, a story serif, and a small set of textured "materials". The reference is the round-5 page
`docs/design/design-system/round-5/b5b-mechanics.html`; the operator's rulings are in
`docs/design/design-system/decision.md`. Component use is described where each surface lives
([[chat-ui]] for Ask and the source card, [[play-route]] for the stream and margin,
[[party-panel]] for party rows).

## Tokens

`app.css` imports `styles/fonts.css`, `styles/textures.css` and `styles/materials.css`, then holds
the palette in the same three blocks as before: `:root` (light), the `prefers-color-scheme: dark`
block guarded by `:not([data-theme="light"])`, and `:root[data-theme="dark"]` (the last two
byte-identical; `test/tokens.test.mjs` asserts every row of `specs/142-design-system/contracts/tokens.md`
against its source). Beyond the shadcn tokens it adds `--link`, `--rubric`, `--parchment` and
`--stone` with `--frame`/`--stone-frame`, `--cap`/`--stone-cap`, `--cell`/`--cell2`,
`--stone-cell`/`--stone-cell2`, the two vignettes, `--shadow`/`--lift`, and six `--entity-*` colours
(spell, condition, action, rule, item, monster). `--radius` is 4px and `--radius-material` 6px.
`@theme` maps each to a `--color-*` utility and sets `--font-serif` to Literata with a system
fallback. `body` no longer takes `bg-background` from `@apply`; the ground is set in `materials.css`.

## Textures

`styles/textures.css` is **generated** by `scripts/texture-gen.mjs` (a Node port of the round-5
`texture-gen.py`; flags `--json <path>`, `--check`). It declares `--tex-fibre`, `--tex-fibre-lf`,
`--tex-parchment-mottle(-lf)`, `--tex-stone-mottle(-lf)` and `--tex-page` in the same three-block
shape, each a `url("/textures/<hash>.webp")`. The tiles are raster files in `apps/web/public/textures/`
named by a hash of the SVG source, size, scale, ground colour and encoding.
`scripts/rasterize-textures.mjs` (`pnpm --filter @the-stacks/web textures:raster`) renders each
feTurbulence tile in Playwright Chromium, encodes it with `cwebp` and removes stale files; it needs
`cwebp` on `PATH`. `scripts/texture-source.mjs` holds the shared readers (`PATHS`, token-block
extraction, source hash, floors, `seamOk`). `test/textures.test.mjs` requires the generator output to
equal round-5 `textures.json` and the committed CSS to equal a fresh generation. Never hand-edit
`textures.css`.

## Materials

`styles/materials.css` puts every rule in `@layer components`, so a Tailwind utility overrides it; a
surface that takes a material drops its own `bg-*`, `border*`, `rounded-*`, `shadow-*` and padding.
`parchment-fibre`, `parchment-mottle` and `stone` share one ground (texture, vignette, low-frequency
tile, base colour), a frame border plus inset outline, `--radius-material`, `--lift` and `12px 16px`
padding; each sets its own `--tex`, `--vig`, `--base`, `--fr`, `--c1`, `--c2` and `--capc`.
`stone-chip` is a flat 3px-radius chip (the citation marker). `end-caps` (use with a material)
replaces the border with top and bottom `--capc` rules and diamond caps via `::before`/`::after`.
`section-heading` is sans, all-small-caps, tracked, over a 2px `--rubric` rule. `body` gets the fixed
`--tex-page` ground. Under `forced-colors: active` or `prefers-contrast: more`, all of these drop
their background image and shadow (flat grounds only). `test/paper-surfaces.test.mjs` requires that
surfaces the materials contract lists as paper hold no material class or `--tex-` reference.

## Ask surfaces

In `routes/ask.tsx` (T026): `CitationMarker` is a `stone-chip` button: numeral `[n]` in `font-mono` and `--rubric`, `aria-pressed` outlined in rubric, label from `citationLabel`. `SourceCard` renders the source pane body: a `stone end-caps` card for a `statBlock` passage (`data-source-card="stone"`), `parchment-fibre` for every other kind (`"parchment"`). Its breadcrumb is book and section only, no page number (research R10), a `stone-chip` shows the kind label, and the passage is `font-serif` (`font-mono` for a `table`) with the quote in `<mark>`. An answer turn's text is `font-serif`. The Ask, Library, Settings and About headings carry the `section-heading` class.

## Fonts

`styles/fonts.css` declares Literata (regular, italic, 600) as `@font-face` with `font-display: swap`
and a Latin `unicode-range`, served from `public/fonts/literata/` with its OFL licence: no CDN.
`root.tsx` preloads the regular face ([[react-router-app]]). `test/fonts.test.mjs` gates origin,
licence, size budget and the preload.

## Gates and the /design specimen

`routes/design-specimen.tsx` (route `design`, [[react-router-app]]) renders the real components
(`CitationMarker`, `SourceCard`, `MiniStrip`, `NounText`, `PartyPanel`, `StatusStrip`, `Transcript`)
on fixture data (the greyhollow-ford-duo seed and `packages/srd` copy). It is operator-only
(`OperatorOnly` for anyone else) and sends nothing. The gate scripts in `apps/web/scripts/` write
committed evidence under `docs/design/design-system/build/`: `textures:measure` (Gate 1, floors and
ceilings in three engines), `textures:cross-engine` (Gate 2, WebKit and Firefox against Chromium),
`textures:perf` (Gate 3, with a `contrast: more` control) and `design:states`
(`scripts/render-states.mjs`, Gate 4: logs in as the operator on a worktree stack, shoots `/design`
states and measures gaps; it takes the operator password from `OPERATOR_PASSWORD` and never stores
it). `specs/142-design-system/contracts/texture-gates.md` defines the thresholds.
