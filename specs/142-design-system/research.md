# Research: Design system — B5b Mechanics (spec 142)

Each entry states what the sources say, the decision, and why. Sources are cited by path. `[D§n]`
cites `docs/design/design-system/decision.md`.

## R1. The texture generator does not emit `parchment-mottle`

- **Found.** `round-5/texture-gen.py` emits three keys per theme: `fibre`, `mottle` and `page`.
  `round-5/textures.json` holds four: `fibre`, `parchment-mottle`, `stone-mottle` and `page`.
  `stone-mottle` equals the script's `mottle`. `parchment-mottle` matches no script output.
- **Recovered.** `parchment-mottle` equals `mottle(PL, 0.75)` in light and `mottle(PD, 1.5)` in dark,
  byte for byte (checked 2026-12-09 by sweeping the strength in steps of 0.01).
- **Decision.** Port the generator to Node with all four keys. Fix the Python script to emit
  `parchment-mottle` and rename its `mottle` key to `stone-mottle`. Test the Node output against
  `textures.json`.
- **Why.** The decision record says "re-measure when a texture changes" [D§6 rule 1]. That needs a
  generator that reproduces every committed value.

## R2. Token names collide between shadcn and the decision record

- **Found.** `app.css` uses shadcn names. In shadcn, `--accent` is a hover fill and `--muted` is a
  surface. In `palettes.json`, `accent` is the oxblood heading rule and `muted` is a text colour.
  `--primary` and `--destructive` have no direct palette key.
- **Decision.** Keep the shadcn names for the roles shadcn components consume, and map each to a
  palette key (`contracts/tokens.md`). Add new roles under the decision record's names. Rename two
  palette keys on the way in: `accent` becomes `--rubric`, and the six entity hues get an `entity-`
  prefix.
- **Why.** shadcn primitives and about 30 components use `bg-accent`, `bg-muted` and
  `text-muted-foreground`. Renaming them all is churn with no design value. A cheap-tier implementer
  who reads `--accent` from the decision record would paint hover fills oxblood. "Rubric" is the
  manuscript word for red heading text, which is what the token does. The `entity-` prefix keeps
  `--rule` and `--item` from reading as generic names.

## R3. Some tokens exist only in the reference `<style>`

- **Found.** `border`, `mark`, `ok-surface`, `proc-surface`, `danger-surface`, `lift`, the 4px
  radius and the font stacks are in `b5b-mechanics.html`. They are not in `palettes.json`.
  `contrast-check.py` never checks the status colours on their surfaces or ink on `mark`.
- **Computed (2026-12-09).** `ok`, `proc` and `danger` on their surfaces pass at 6.4 to 7.8:1 in
  both themes. Ink on `mark` passes at 13.3:1 (light) and 8.6:1 (dark). `--rubric` on `mark` passes
  at 6.5:1 (light) and 4.8:1 (dark).
- **Decision.** Take these values from the reference `<style>`. List them in `contracts/tokens.md`.
  Add their pairs to the app's contrast test.

## R4. Where the contrast checks run

- **Found.** CI runs `pnpm ci:check` on `ubuntu-latest` with no browser installed
  (`.github/workflows/ci.yml`). The repo has no Playwright or Puppeteer dependency. The round-5
  shots used a private CDP script against Brave.
- **Decision.** Split the gate in two.
  - A browser-free check in `pnpm test` (part of `ci:check`). It reads `palettes.json` and the
    committed measurement file.
  - A browser-driven script on the operator's machine (Playwright, three engines). It writes the
    measurement file with a hash of the texture and material CSS.
- **Why.** CI then fails on a stale measurement without needing browsers. The hash makes
  "re-measure when a texture changes" mechanical.

## R5. How to measure a floor and a ceiling

- **Found.** Round 5 measured p0.5 per block from full-resolution PNG shots with text hidden
  (`round-5/b5b-full/measurements.json`). It measured dark p99.5 but no light p99.5. It has no
  `parchment-mottle` sample, because B5b has no tight parchment block. Every shot used device pixel
  ratio 1.
- **Decision.** Measure every ground in every engine at device pixel ratios 1 and 2, in both
  themes. Record p0.5, p50 and p99.5. Compare floors and ceilings by WCAG relative luminance, never
  per channel. The method is in `contracts/texture-gates.md`.
- **Why.** Ratio 2 renders the noise at a finer grain, which can move the tails. Luminance is what
  the 4.5:1 check uses.
- **Transitivity.** In light themes every text token is darker than its ground. A measured floor at
  or above the declared floor's luminance therefore gives text at least the declared contrast. The
  same holds for dark themes with ceilings.

## R6. Thin margins

- **Found.** `muted` measures 4.58:1 on the light stone floor. `muted` measures 4.63:1 on the dark
  parchment ceiling.
- **Decision.** When a measured floor or ceiling fails, weaken the texture strength in the
  generator. Never move a text token. Record the change in the decision record's history line.
  Show it at the final visual review.
- **Why.** The decision record did the same: the light stone strength went from .8 to .62
  [D§6 rule 1, History]. Text tokens are shared by every ground; a texture strength is local.

## R7. `background-attachment: fixed` and wide windows

- **Found.** The page tile is 2048px, fixed to the window [D§2 Textures]. A wider or taller window
  repeats it. The operator called a visible repeat "jarring" [D§4 Round 4]. Mobile WebKit may treat
  `fixed` as `scroll`. On `/play` the stream scrolls inside its own `overflow-y-auto` container
  (`apps/web/app/play/table-view.tsx`), so the body does not scroll there.
- **Decision.** Set `background-size: max(2048px, 100vw, 100vh)` on the page layers. One square
  tile always covers the window. At 2048px or less nothing changes.
- **Why.** Scaling never repeats. Scaling smooths the noise slightly, which moves the tails toward
  the mean, so floors get lighter and ceilings get darker. The measurement still checks it at
  2560×1440 and 3840×2160.
- **WebKit check.** The measurement script records whether `fixed` holds in WebKit at 390px. If it
  does not, the tile scrolls. Stitching keeps the join seamless. No action follows unless the
  measured seam step exceeds 1 level of 255.

## R8. Forced colours and high contrast

- **Found.** Under `forced-colors: active`, browsers force background colours but may keep
  background images. The decision record says textures should drop [D§7 item 2].
- **Decision.** Under `@media (forced-colors: active), (prefers-contrast: more)`, set
  `background-image: none` on every material class and the page. Keep the flat ground colour under
  `prefers-contrast: more`. Frames stay as borders. The lift drops (forced colours removes
  `box-shadow`; `prefers-contrast: more` sets `box-shadow: none`).
- **Why.** A texture lowers contrast at its floor. A user who asks for more contrast should not
  get it.

## R9. Stone at 390px

- **Found.** At 390px the margin (party, turn order, conditions) is hidden [D§7 item 4]. In the
  mockup the page scrolls, so states 2 and 3 show no stone in the first viewport
  (`round-5/b5b-full/_390-stone-report.json`). In the app the stream scrolls inside its container,
  and the turn banner, mini-strip and status strip sit below it (`table-view.tsx`). Both strips are
  always in view at 390px.
- **Decision.** This is enough. Do not add stone at 390px.
- **Why.** B5b's rule is "stone is the numbers" [D§1]. The hidden panels' numbers live in the
  strips at 390px, and the strips are stone and always in view. Adding stone elsewhere would break
  the rule. The final visual review asks the operator to confirm (OQ-B).

## R10. Page numbers

- **Found.** Mockup breadcrumbs show "p. 15", "p. 91" and "p. 290". `Citation` has `book`,
  `section[]`, `quote`, `passage` and spans. It has no page field (`apps/web/app/ask/types.ts`).
- **Decision.** The breadcrumb is `book › section…`. A test fails on any `p. N` or `pg. N` text.
- **Why.** The decision record says not to invent page numbers [D§7 item 8].

## R11. Entity kinds that have data today

- **Found.** The glossary has kinds `character`, `monster` and `npc` only
  (`apps/web/app/play/glossary.ts`). `monster` covers every non-party combatant. Conditions show as
  text in the margin and the status strip. No stream row names a spell, action, rule or item as
  data. The mockup shows NPC names (for example "Wenna") as plain text.
- **Decision.** Build `EntityLink` for all six kinds. Wire `monster` in `NounText` now. Render
  characters and NPCs as person nouns: dotted underline, no hue, no glyph. Card the wiring of the
  other five kinds (T040).
- **Why.** Wiring new kinds needs new glossary data, which is a feature, not a style. The glyph rule
  ("every entity link carries a glyph") applies to the six kinds [D§6 rule 4]. OQ-C asks the
  operator to confirm the person-noun style.

## R12. Mockup content the app has no data for

- **Found.** The mockup shows a full stat block in the noun expansion, a passage table as a real
  table, and a roll "why" grid with a rule citation chip. The app's noun expansion holds fact strings
  (monsters show an HP word, not numbers, by design). Passages are plain text. Roll rows have no
  rule citation.
- **Decision.** Style what exists. The noun expansion becomes a stone stat block with end caps
  around its existing facts. Card the rest (T040).
- **Why.** Constitution III/V: a view may show only facts the projection gives the viewer. A style
  spec must not add data.

## R13. Which surfaces the mockup does not show

- **Found.** The mockup has no `rules`, `reaction`, `rollRequest`, `intent` or action card row, no
  slide-out panel body, and no sign-in or Settings screen.
- **Decision.** All of them are paper.
- **Why.** The decision record lists paper as "the table and the engine" and lists "the chrome"
  [D§2]. None of these is a long block of words meant to be read, live state, or a stat block.

## R14. DM voice in the app

- **Found.** The mockup's `line-dm-voice` is an NPC line voiced by the DM ("Wenna Marsh · DM
  voice"). In the app it is a `talk` item of kind `npc_say` with an NPC actor
  (`apps/web/test/play/npc-say.test.tsx`). Narration also carries `dialogue` segments
  (`narration-rows.ts`).
- **Decision.** A narration row (with its dialogue segments) is one fibre block. An `npc_say` talk
  row is a fibre block. Player talk stays paper.

## R15. Dark materials against the page

- **Found.** As flat tokens, dark parchment `#38312a` and dark stone `#2e3235` measure 1.37:1 and
  1.36:1 against the dark page `#1b1916`. The decision record's round-2 entry says "Do not ship a
  dark surface under 1.5:1 against its page" [D§4 Round 2]. The operator chose B5b as built [D§5].
  The frames measure 2.7:1 and 2.9:1 against the page.
- **Decision.** Do not change the palette. Do not add a 1.5:1 gate. Record p50 of each material
  and of the page in the measurement file. Ask the operator at the final visual review (OQ-A).

## R16. Raster fallback

- **Trigger.** The cross-engine and performance gates failed on the inline SVG textures
  (`contracts/texture-gates.md`): WebKit added 590–740 ms of load time and posterised the dark page,
  and Firefox added about 360 ms. The fallback shipped.
- **Decision** (operator ruling 2026-12-09, TASK-0389 card). Rasterise each SVG tile in Chromium
  and serve WebP from `apps/web/public/textures/`:
  - the total wire size stays at or under 600 KB;
  - the 1024px layers (and the page's two 2048px layers, merged into one) are **opaque tiles**,
    flattened onto their ground colour (`--parchment`, `--stone`, `--background`);
  - the opaque tiles render at **half size** and display at full size through `background-size`;
  - each opaque tile is **one file for every device pixel ratio**, with no 2× file;
  - the 180px and 300px grain tiles stay alpha, 1× only;
  - the dark stone tile is **lossless**; the grain tiles use `cwebp -q 70 -m 6`; the other opaque
    tiles use `-q 100` (seam fix below);
  - the vignettes stay CSS gradients and composite over the opaque tile;
  - a tile file name hashes its SVG, size, scale, baked ground colour and encoding, so a token
    change renames the file and the freshness test fails with the regenerate message.
  - The dark stone noise colour is halved to (.01, .015, .025) in the three sources.
- **Seam fix** (coordinator ruling after the first raster, TASK-0389 card). The SVG filter region
  is pinned to the tile (`x=0 y=0 width=100% height=100%`), so `stitchTiles` wraps on the tile
  period. Lossy q70 still left a 1-2 level step across the wrap of opaque tiles, so they use q100.
  The seam gate (`texture-seams.mjs`, checked in `textures.test.mjs`) holds each tile's wrap step
  at 1 grey level or less, or within 2x the mean adjacent step. The total is 380,714 B.
- **Why.** The decision record names bundled raster textures as the fallback [D§7 item 9]. The app
  container serves them, so constitution XII holds. A probe showed full alpha tiles at 1× and 2×
  total 21 MB, and opaque tiles with these levers total about 300 KB. Lossy 4:2:0 chroma pushed
  dark stone over its ceiling by one level, so that one tile is lossless.

## R17. Serif candidates

- **Criteria** (the candidates task scores each one):
  - licence OFL-1.1, verified at the upstream licence file;
  - regular, italic and a semibold or bold upright;
  - Latin subset, WOFF2, with the shipped set at or under 200 KB;
  - not a face the research names as D&D Beyond's (Mrs Eaves, Scala, Bookmania, Tiamat)
    (`research.md` §4);
  - readable at 16.5px / 1.6 in light and dark on fibre parchment.
- **Longlist** (a starting point, not a pick): Source Serif 4, Literata, Newsreader, Crimson Pro,
  Alegreya, Spectral, EB Garamond.
- **Decision.** The spec does not pick. T019 renders three candidates. The operator picks at T020.
