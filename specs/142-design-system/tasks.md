# Tasks: Design system — B5b Mechanics (spec 142, TASK-0389)

**Input**: `spec.md`, `plan.md`, `research.md`, `contracts/tokens.md`, `contracts/materials.md`,
`contracts/texture-gates.md` in this directory. The design input is
`docs/design/design-system/decision.md`.

**Format**: `[ID] [P?] [Story] [owner] Description`. Done conditions follow each task.

- `[P]`: can run in parallel with the other `[P]` tasks in its phase.
- Owner tags:
  - `[haiku]` or `[sonnet]`: the cheapest implementer tier that can hold the task.
  - `[orchestrator]`: the sweep orchestrator does it (board, artifact, operator contact).
  - `[OPERATOR]`: an operator checkpoint. Work that depends on it waits for the recorded answer.
- Every implementer task ends with `pnpm ci:check` green in the worktree, unless it says otherwise.
- Never `git push` and never run a `gh` write. GitHub writes go through the connector tools.
- No modals. Use the slide-out panel (`apps/web/app/components/panel.tsx`) for anything modal-shaped.
- Use Brave for any manual look. The scripts use Playwright's bundled engines.

## Phase 1: Setup — tooling and the texture generator

- [x] T001 [orchestrator] [OPERATOR] Ask the operator's go to download Playwright's browser builds
      (`chromium`, `webkit`, `firefox`) with `pnpm --filter @the-stacks/web exec playwright install
      chromium webkit firefox`. Name the source (Playwright's download host) and the approximate
      size. Record the answer on the card. **Done:** the go is in the card notes.
- [x] T002 [haiku] Add `playwright` as a devDependency of `apps/web/package.json`. Add the scripts
      `textures:gen`, `textures:measure`, `textures:perf` and `design:states` named in
      `contracts/texture-gates.md`. Add Playwright's output folders to `.gitignore`. Update
      `pnpm-lock.yaml`. **Done:** `pnpm install --frozen-lockfile` passes. `ci:check` is green
      without browsers installed.
- [x] T003 [sonnet] Write `apps/web/scripts/texture-gen.mjs`, a Node port of
      `docs/design/design-system/round-5/texture-gen.py`. Emit all four keys per theme: `fibre`,
      `parchment-mottle` (`mottle(PL, .75)` light, `mottle(PD, 1.5)` dark), `stone-mottle` and
      `page` (research R1). Reproduce Python's `urllib.parse.quote` with
      `safe=" ='/:.,-()"` exactly. Write `apps/web/app/styles/textures.css` with `--tex-fibre`,
      `--tex-parchment-mottle`, `--tex-stone-mottle` and `--tex-page` in three blocks shaped like
      `app.css` (dark blocks byte-identical). Add `--json <path>` to write the `textures.json`
      shape and `--check` to exit 1 when `textures.css` is stale. **Done:**
      `node apps/web/scripts/texture-gen.mjs --check` exits 0.
- [x] T004 [P] [haiku] Edit `docs/design/design-system/round-5/texture-gen.py`. Rename its `mottle`
      key to `stone-mottle`, and update the swatch mode's references to that key. Add
      `parchment-mottle` as `mottle(PL, .75)` (light) and `mottle(PD, 1.5)` (dark). Do not change any
      other value. **Done:** `python3 -I texture-gen.py <scratch>/t.json` writes a file equal to
      `textures.json`. `python3 -I texture-gen.py <scratch>/s.html` still writes the swatch page.
- [x] T005 [haiku] Create `apps/web/test/textures.test.mjs` (node:test). Assert that the generator's
      `--json` output equals `docs/design/design-system/round-5/textures.json` for all 8 values. Assert
      that `textures.css` equals the generator's output. **Done:** the test passes. Changing one
      strength in `texture-gen.mjs` makes it fail.

## Phase 2: Foundational — tokens, materials, type tokens

No story work starts before this phase is done.

- [x] T006 [sonnet] Rewrite the three token blocks of `apps/web/app/app.css` per
      `contracts/tokens.md`. Remove every Daylight value and the Daylight comment. Add the
      `--color-*` aliases in `@theme inline` for each new colour token. Import
      `./styles/textures.css` and `./styles/materials.css` directly after `@import "tailwindcss";`
      (CSS requires every `@import` before other rules). **Done:** the app builds. Every token in the
      contract is present in all three blocks.
- [x] T007 [P] [sonnet] Create `apps/web/test/tokens.test.mjs`. For each row of
      `contracts/tokens.md`, assert that the `app.css` value equals its source (`palettes.json`
      key, or the reference `<style>` value). Move the dark-blocks byte-identical assertion here from
      `contrast.test.mjs`. Extend the existing hex-only parser to read `rgba(...)` values, which
      `--shadow` and the vignettes use. **Done:** the test passes. Changing one token value makes it
      fail.
- [x] T008 [P] [sonnet] Rewrite `apps/web/test/contrast.test.mjs` per "Contrast pairs" in
      `contracts/tokens.md`. Port the rules of `round-5/contrast-check.py` and add the extra pairs.
      Read palette pairs from `palettes.json` and extra pairs from `app.css`. **Done:** the test
      reports every failing pair by name and ratio, and passes with zero failures.
- [x] T009 [P] [sonnet] Create `apps/web/app/styles/materials.css` per `contracts/materials.md`.
      Wrap every rule in `@layer components` ("Cascade" in the contract). Include the six classes, the page recipe on `body` (with `background-size: max(2048px, 100vw, 100vh)`),
      and the accessibility drop block. Remove `bg-background` from the `body` rule in `app.css`, so
      the page recipe owns it. **Done:** a page with one block per class matches
      `round-5/b5b-mechanics.html` by eye in Brave, light and dark. `ci:check` is green.
- [x] T010 [P] [haiku] In `app.css` `@theme`, add `--font-serif` with the reference's system serif
      stack. Keep `--font-sans` and `--font-mono`. **Done:** the Tailwind class `font-serif`
      resolves to `--font-serif`.

**Checkpoint:** the app runs with B5 colours on paper. No component carries a material yet.

**Rule for T021-T024 and T026.** When a surface gains a material class, remove its `bg-*`,
`border*`, `rounded-*`, `shadow-*` and padding utilities. Utilities sit above `@layer components`
and would override the material ("Cascade" in `contracts/materials.md`).

## Phase 3: US5 — texture gates, cross-engine, performance

Run this phase before Phase 8. Phases 5 to 7 may run beside it.

- [ ] T011 [sonnet] [US5] Write `apps/web/scripts/texture-harness.mjs` with the `grounds`, `stream`
      and `wide` modes in `contracts/texture-gates.md`. Read tokens from `app.css` with the token
      test's regexes. Inline `textures.css` and `materials.css`. Use copy from the
      `greyhollow-ford-duo` seed. **Done:** each mode's HTML opens in Brave and shows the expected
      blocks.
- [ ] T012 [sonnet] [US5] Write `apps/web/scripts/measure-textures.mjs` per Gate 1. Run it after
      T001's go. Commit `apps/web/app/styles/texture-measurements.json` and the shots under
      `docs/design/design-system/build/measure/`. **Done:** the file holds 48 samples, both `wide`
      entries, `webkitFixedAt390` and the accessibility drop values.
- [ ] T013 [sonnet] [US5] Extend `apps/web/test/textures.test.mjs` with the Gate 1 check: hash
      freshness, 48 samples present, light floors, dark ceilings, wide coverage and the
      accessibility drop. Compare by luminance. **Done:** the test passes on the committed file. A
      one-byte edit to `materials.css` makes it fail with the re-measure message.
- [ ] T014 [P] [sonnet] [US5] Write `apps/web/scripts/perf-textures.mjs` per Gate 3. Run it. Commit
      `docs/design/design-system/build/perf.json`. **Done:** the file holds every engine × viewport ×
      ratio result, the wide run and the machine description.
- [ ] T015 [sonnet] [US5] Run Gate 2. Commit the shots under
      `docs/design/design-system/build/cross-engine/` and the report
      `docs/design/design-system/build/cross-engine.md`. **Done:** the report shows pass or fail for
      WebKit and Firefox against Chromium, for every ground and theme.
- [ ] T016 [sonnet] [US5] **Conditional: run only if T014 or T015 fails.** Write
      `apps/web/scripts/rasterize-textures.mjs` (research R16). Write the WebP tiles to
      `apps/web/public/textures/`. Switch `textures.css` to `image-set()` URLs on the app's own
      origin. Re-run T012 and T014. **Done:** total tile bytes ≤ 600 KB. Gates 1 and 3 pass in every
      engine. If T014 and T015 pass, mark this task "not needed" with the reason.
- [ ] T017 [orchestrator] [US5] Read `cross-engine.md` and `perf.json`. Record on the card: SVG kept
      or raster fallback shipped, with the numbers. Record any texture strength change made under
      Gate 1's failure rule. **Done:** a card note names the outcome.

## Phase 4: US3 — serif checkpoint

This phase runs beside Phases 5 to 8. Only T034 waits for it.

- [ ] T018 [orchestrator] [OPERATOR] Pick three candidates from the longlist in research R17 by its
      criteria. Ask the operator's go to download them, naming each family, its upstream source
      (the type foundry's or project's own repository) and its licence file. Record the go on the
      card. **Done:** the go is in the card notes.
- [ ] T019 [sonnet] [US3] Build `docs/design/design-system/serif/`:
      - `fonts/<family>/` with the WOFF2 files (Latin subset) and the upstream `OFL.txt`;
      - one copy of `round-5/b5b-mechanics.html` per candidate, with only `--font-serif` and an
        `@font-face` block changed, as `serif/<family-slug>.html`;
      - `serif/index.html`: a table of family, licence (with the line of `OFL.txt` that names
        OFL-1.1), files, total bytes, and links to each copy at `#state=2&theme=light` and
        `#state=6&theme=dark`.
      Verify each licence at its upstream licence file. Drop any candidate that is not OFL-1.1 or
      exceeds 200 KB. **Done:** `index.html` lists 2-3 candidates, each with a verified licence.
      No page requests another origin.
- [ ] T020 [orchestrator] [OPERATOR] Show the operator `serif/index.html` (served at
      `http://localhost:8389/design-system/serif/index.html`). The operator picks one family. Record
      the pick as ruling OQ4 in `docs/design/design-system/decision.md` §5 "Rulings", with the date
      and the operator's words. **Done:** the decision record names the family. No font file ships
      before this.

## Phase 5: US1 — the stream in B5b materials

- [ ] T021 [P] [sonnet] [US1] Edit `apps/web/app/play/components/room-block.tsx`. Apply
      `.parchment-fibre .end-caps`. Make the heading a `.section-heading`. Set the description in
      `font-serif` and the ways and party line in `font-sans`. **Done:**
      `test/play/room-block.test.tsx` asserts the classes and passes.
- [ ] T022 [P] [sonnet] [US1] Edit `apps/web/app/play/components/transcript.tsx`. Make each
      `narration` and `narration-stream` row one `.parchment-fibre` block, with a sans speaker
      label and serif prose and dialogue. Make each `talk` row of kind `npc_say` a
      `.parchment-fibre` block (research R14). Set in-character player talk in italic serif on
      paper. Keep every other row paper. Keep `max-width: 68ch` on parchment rows. Give the
      transcript list a gap of at least 10px. **Done:** `test/play/transcript-stream.test.tsx` and
      `test/play/npc-say.test.tsx` assert the classes and pass.
- [ ] T023 [P] [sonnet] [US1] Apply `.stone` to `party-panel.tsx`, `turn-order.tsx`,
      `status-strip.tsx`, `mini-strip.tsx` and each section of `margin.tsx` (one block per section,
      10px gap) in `apps/web/app/play/components/`. Make section headings `.section-heading`. Set
      engine numbers (HP, AC, initiative) in `font-mono tabular-nums`. Keep every status word.
      **Done:** `test/play/party-panel.test.tsx`, `turn-order.test.tsx`, `status-strip.test.tsx`
      and `margin.test.tsx` assert the class and pass. Add a mini-strip assertion to
      `margin.test.tsx` or a new `test/play/mini-strip.test.tsx`.
- [ ] T024 [sonnet] [US1] Edit `apps/web/app/play/components/noun-text.tsx`. Render the expansion as
      a block-level `.stone .end-caps` element after the noun, max width 520px, in `font-sans`.
      Show the entry's facts as they are today, one per line. Add no field (CR-003). Keep "Talk to"
      and "Attack". **Done:** `test/play/noun-text.test.tsx` asserts the classes and the unchanged
      facts, and passes.
- [ ] T025 [haiku] [US1] Create `apps/web/test/paper-surfaces.test.mjs`. For every file the
      materials contract lists as paper only (every row for that file is paper), assert that it
      contains none of the class tokens `parchment-fibre`, `parchment-mottle`, `stone`, `stone-chip`
      and `end-caps`, matched as whole class tokens (so `stone` does not match `milestone`), and no
      `--tex-` reference. Skip files with both paper and material rows (`transcript.tsx`,
      `ask.tsx`); T022 and T027 cover those with per-row render assertions. **Done:** the test
      passes. Adding `stone` to `roll-row.tsx` makes it fail.

**Checkpoint:** `/play/fixtures/<name>` shows B5b materials at 1280px and 390px.

## Phase 6: US2 — book surfaces

- [ ] T026 [sonnet] [US2] Edit `apps/web/app/routes/ask.tsx`. Render the source pane's passage as a
      source card: `.stone .end-caps` for kind `statBlock`, `.parchment-fibre` for every other kind.
      Add the breadcrumb band from `citation.book` and `citation.section` only, joined by ` › `
      (research R10). Show the kind label as a small chip. Set prose in `font-serif`; keep
      `font-mono` for `table`. Keep the quote `<mark>`. Render each `[n]` marker as a
      `.stone-chip` with the numeral in `font-mono` and `--rubric`. Set answer text in
      `font-serif`. Export the source card and the marker so tests can render them. **Done:**
      `/ask` renders without error at 1280px and 390px.
- [ ] T027 [sonnet] [US2] Create `apps/web/test/ask-surfaces.test.tsx` (vitest). Assert the
      material per passage kind, the chip class on markers, and the breadcrumb text. Assert that no
      rendered source card matches `/\bp(g)?\.\s?\d+/`, using fixture citations whose section names
      contain digits. **Done:** the test passes.
- [ ] T028 [P] [sonnet] [US2] Make page and section headings `.section-heading` in
      `apps/web/app/routes/books.tsx`, `apps/web/app/components/sources.tsx`,
      `apps/web/app/routes/settings.tsx` and `apps/web/app/routes/about.tsx`. Keep every surface
      paper. In `apps/web/app/components/ui/sheet.tsx`, change the panel's `bg-background` to
      `bg-card`, so slide-out panels are paper and not flat page. Keep every status pill's word. **Done:** `test/books.test.mjs` and
      `test/settings-invite.test.tsx` pass. `test/paper-surfaces.test.mjs` passes.

## Phase 7: US4 — entity links and possessives

- [ ] T029 [sonnet] [US4] Create `apps/web/app/components/entity-link.tsx`. Props: `kind` (one of
      the six), `name`, and the button props `NounText` passes today. Render the glyph (✦ ◐ ➤ § ⚒ ☠)
      with `aria-hidden`, the name in `text-[var(--entity-<kind>)]` with a dotted underline, and a
      visually hidden kind word after the name. **Done:** the component renders all six kinds.
- [ ] T030 [sonnet] [US4] Edit `apps/web/app/play/components/noun-text.tsx` and
      `apps/web/app/play/glossary.ts` only if a helper is needed. Render `monster` entries as
      `EntityLink` kind `monster`. Render `character` and `npc` entries as person nouns (dotted
      underline, inherited colour, no glyph). Wrap the noun and a following `'s`, `’s`, or `'`
      after a final `s` in one `whitespace-nowrap` span, with the suffix outside the button
      (FR-027). **Done:** narration "Snag's" renders as one no-wrap unit.
- [ ] T031 [sonnet] [US4] Create `apps/web/test/play/entity-link.test.tsx`: glyph per kind,
      `aria-hidden` on the glyph, the hue token per kind, the hidden kind word. Extend
      `apps/web/test/play/noun-text.test.tsx`: "Snag's", "Snag’s" and "Bors'" each sit in one
      no-wrap unit, and the button's accessible name excludes the suffix. **Done:** both tests pass.

## Phase 8: Specimen route and state shots (Gate 4)

Needs Phase 3 done.

- [ ] T032 [sonnet] Create `apps/web/app/routes/design-specimen.tsx` at `/design`, wrapped in
      `OperatorOnly` (`apps/web/app/shell/operator-only.tsx`). Register it in
      `apps/web/app/routes.ts`. Render real components with fixture data: a room block, narration
      with a monster noun ("Snag's") and an open expansion, an `npc_say` row, player talk, a roll
      row, a confirm row, the party panel, turn order, the status strip and mini-strip, an Ask
      answer with `[n]` markers, one source card per passage kind (a table card directly above a
      stat-block card), the six entity kinds, and Library rows in each status. Take copy from the
      `greyhollow-ford-duo` seed and `packages/srd`. **Done:** `/design` renders for the operator and
      refuses a player. `test/no-dialog.test.mjs` and `test/play-surfaces.test.mjs` pass.
- [ ] T033 [sonnet] Write `apps/web/scripts/render-states.mjs` per Gate 4. Run it on a worktree
      stack (`pnpm env:up`). Fix any gap under 10px in the container that stacks the blocks. Commit
      the shots and `docs/design/design-system/build/states.json`. Run `pnpm env:down` after.
      **Done:** `states.json` shows every gap ≥ 10px, every material block with its ground colour and
      a texture (chips excepted), a textured page region, stone in view at 390px, and zero
      cross-origin requests.

## Phase 9: US3 — the serif ships

Needs T020.

- [ ] T034 [sonnet] [US3] Copy the picked family's WOFF2 files (regular, italic, semibold or bold;
      Latin subset) and its `OFL.txt` from `docs/design/design-system/serif/fonts/<family>/` to
      `apps/web/public/fonts/<family>/`. Write `apps/web/app/styles/fonts.css` with `@font-face`
      rules (`font-display: swap`, `unicode-range` for the subset, `src` on `/fonts/` only). Import
      it in `app.css`. Set `--font-serif` to the family, then the system serif stack. Preload the
      regular file in `apps/web/app/root.tsx` `links`. **Done:** `/play/fixtures/<name>` loads the
      serif from `/fonts/` on the app's origin.
- [ ] T035 [haiku] [US3] Create `apps/web/test/fonts.test.mjs`. Assert: every `@font-face` `src`
      starts with `/fonts/`; no `http:` or `https:` URL appears in any CSS under `apps/web/app/`;
      `OFL.txt` sits beside the files; total serif bytes ≤ 200 KB; `root.tsx` preloads one file
      under `/fonts/`. **Done:** the test passes.
- [ ] T036 [haiku] [US3] Re-run `render-states.mjs` with the serif. Commit the new shots and
      `states.json`. **Done:** zero cross-origin requests; gaps still ≥ 10px.

## Phase 10: Final visual review

- [ ] T037 [orchestrator] [OPERATOR] Show the operator the state shots beside
      `round-5/b5b-full/`, plus `cross-engine.md`, `perf.json` and any texture strength change.
      Ask OQ-A (dark materials against the page; give the measured p50 ratios), OQ-B (stone at
      390px) and OQ-C (person nouns). Record each ruling, dated and in the operator's words, in
      `docs/design/design-system/decision.md` §5 "Rulings". If a ruling asks for a change, card it
      or add a task here before Phase 12. **Done:** OQ-A, OQ-B and OQ-C are ruled in the decision
      record.

## Phase 11: Records and the Design System artifact

- [ ] T038 [P] [haiku] Amend `docs/design/chat-ui/decision.md`. Add a status line: "Amended
      2026-12 by TASK-0389 (spec 142)". Under "Palette: Daylight in both modes", state that B5b
      (`docs/design/design-system/decision.md`) supersedes Daylight. In "Constraints", change "no
      CDN, no webfonts, the `system-ui` font stack" to "no CDN; one bundled OFL serif for story text
      (TASK-0389 OQ1); sans and mono stay system stacks". Leave every other line. Do not edit old
      specs or runbooks. **Done:** the diff touches only those lines.
- [ ] T039 [P] [haiku] In `docs/design/design-system/decision.md` §7, append to each open item a
      pointer to its resolution: the spec 142 requirement, research entry or card. Do not change any
      ruling. **Done:** each of the 12 items has a pointer.
- [ ] T040 [orchestrator] Create follow-up cards with the `backlog` CLI, each with an ordered place
      or a revisit trigger (constitution XIII):
      - the SRD Cover table bug: the Three-Quarters row split in two in `packages/srd` `rule.json`;
      - entity links for spells, conditions, actions, rules and items (research R11);
      - structured table and stat-block rendering of passage text (research R12);
      - a roll row "why" grid with a rule citation chip (research R12).
      **Done:** four card ids are in the TASK-0389 notes.
- [ ] T041 [orchestrator] Update the Design System artifact
      (https://claude.ai/artifact/NZP2fCE3fPZPK2hz5mRWQA, slug
      `ae9549c1-2b50-4e12-ad3e-bc8c81de2093`) with the artifact tools. Include: the token tables
      from `contracts/tokens.md` with values read from `palettes.json`; the four grounds and the
      material assignment; type roles and the picked serif; the components (room block, narration,
      noun expansion, stone panels, source card, citation chip, entity link with glyphs); and a
      README (how to regenerate textures, measure, and run the checks). Run after T020 and T037.
      Implementers never do this task. **Done:** card AC #4 is ticked with the artifact version id
      in the notes.

## Phase 12: Close

- [ ] T042 [sonnet] Run `/grounding-wiki:wiki-update` in the worktree. Expect at least the `chat-ui`,
      `play-route` and `party-panel` notes to need re-verification. Re-pin every note whose sources
      changed. **Done:** the wiki freshness check passes on the branch.
- [ ] T043 [orchestrator] Run `pnpm ci:check`, the tiers check (`tiers.mjs --check`) and the
      spec-bridge gate. Confirm one `Dispatch:` line per dispatch on the card. Run
      `spec-bridge:sync`. **Done:** all gates green; the card's phase criteria match this file.

## Dependencies and execution order

- Phase 1 → Phase 2 → everything else.
- Phase 3 starts after Phase 2. Phase 8 waits for Phase 3 (the textures must be final).
- Phases 5, 6 and 7 start after Phase 2 and run in parallel. T030 waits for T029 and T024.
- Phase 4 starts any time. T034 (Phase 9) waits for T020.
- Phase 10 waits for Phases 3, 5 to 9.
- T041 waits for T020 and T037.
- Phase 12 is last.

## Operator checkpoints

| Task | What the operator decides |
|---|---|
| T001 | Go to download Playwright's browser builds |
| T018 | Go to download the three serif candidates |
| T020 | Which serif ships (OQ4) |
| T037 | OQ-A, OQ-B, OQ-C, and sign-off of the look against `b5b-full/` |

T016 needs no operator: the gate numbers decide it. A texture strength change under Gate 1's
failure rule needs no operator before it lands; T037 shows it.
