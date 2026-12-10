---
id: TASK-0389
title: >-
  Design rounds: a new design system for the-stacks (tokens, type, components,
  sourcebook/citation language)
status: Done
assignee: []
created_date: '2026-12-09T07:15:00Z'
updated_date: '2026-12-10T04:38:00Z'
labels:
  - design
  - ui
dependencies: []
priority: medium
ordinal: 371000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Design a new, coherent design system for the-stacks before further UI build-out. The direction is not knowable until the operator has seen options, so this runs as pdlc:design-rounds. Inputs: the existing app surfaces (Ask, Library, Table/MUD stream, margin, composer, citations), vision.md goals (AI DM, assisted DM, multiplayer, codex, maps), research on VTTs (Foundry, Roll20, Owlbear, DDB Game Log) and MUD clients, and D&D Beyond's sourcebook reader as the look-and-feel reference for books and citations (vocabulary only, never its brand or assets). Deliverables: round option files under docs/design/design-system/, a decision record, the published Design System artifact (https://claude.ai/artifact/NZP2fCE3fPZPK2hz5mRWQA), then a spec written against the chosen direction.

Spec: specs/142-design-system
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Each round lands as a commit with comparable option files under docs/design/design-system/ and a note on this card
- [x] #2 Every option renders the same real states (stream rows, roll, citation, refusal, error, empty) in light and dark at 1280px and 390px
- [x] #3 The operator's selection is recorded in docs/design/design-system/decision.md with rejected directions and constraints
- [x] #4 The Design System artifact holds the chosen tokens, type, components and README
- [x] #5 A Spec Kit spec is authored against the decision and linked with spec-bridge:link
- [x] #6 Spec phase: Setup — tooling and the texture generator
- [x] #7 Spec phase: Foundational — tokens, materials, type tokens
- [x] #8 Spec phase: US5 — texture gates, cross-engine, performance
- [x] #9 Spec phase: US3 — serif checkpoint
- [x] #10 Spec phase: US1 — the stream in B5b materials
- [x] #11 Spec phase: US2 — book surfaces
- [x] #12 Spec phase: US4 — entity links and possessives
- [x] #13 Spec phase: Specimen route and state shots (Gate 4)
- [x] #14 Spec phase: US3 — the serif ships
- [x] #15 Spec phase: Final visual review
- [x] #16 Spec phase: Records and the Design System artifact
- [x] #17 Spec phase: Close
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Long-running design-rounds worktree: .worktrees/task-0389, branch task-0389-design-system (cut from origin/main 8c3e34cb). Resume here; do not start over. Spec number deliberately unclaimed until the decision exists (design-rounds Phase 5). Design System artifact: https://claude.ai/artifact/NZP2fCE3fPZPK2hz5mRWQA (slug ae9549c1-2b50-4e12-ad3e-bc8c81de2093).

Phase 2 binding constraints (checked by every round): no modals (slide-out panel only); WCAG AA in light and dark, computed (round-1/contrast-check.py); status never colour alone; 1280px and 390px; screen-reader parity with the stream; no CDN and no webfont, system-ui stacks (chat-ui decision; bundled fonts is OQ1); every ruling shows a why (rule, DC, primitive); library citations carry book, section and quote span; no proprietary content, D&D Beyond is vocabulary only; real copy from the greyhollow-ford-duo seed and packages/srd. Round 1 reopens the ratified Daylight palette; option A keeps it as the change-least bound. Finding: packages/srd rule.json Cover table splits the Three-Quarters row in two. Branch is local only: this session has no GitHub connector and the project forbids git push.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Round 1 (654d885c, docs/design/design-system/round-1/index.html). Axis: how much book shows through the table; one skeleton, three stylesheets, 9 states, real seed and SRD copy, light/dark, 1280/390, font-floor toggle. A Daylight = keep today's palette and sans, add entity links and citation marker (risk: generic, narration and mechanics share one voice). B Ledger = type encodes provenance: serif story, sans people/UI, mono engine numbers; book furniture only where a book is quoted (risk: three families, OS-dependent serif). C Folio = whole app as sourcebook: parchment, serif everywhere, small-caps over stepped red rules, read-aloud narration boxes (risk: skeuomorphic, dense, DDB-adjacent). Asked of the operator: pick a direction (or a hybrid) and rule OQ1 bundled fonts, OQ2 entity colour coding, OQ3 per-book theming. Noted: C's 66ch measure can split an entity link from its possessive; bind them in the real build.

Round 1 selection (operator, 2026-12-09): "I like B -- Ledger most. I would like to see more sourcebook style parchment color used throughout, particularly when citing, displaying character information (party), and I'd also like to see it in narration." A and C not chosen; OQ1-OQ3 not yet ruled. Round 2 develops B with parchment on citation surfaces, party and character surfaces, and narration.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Round 2 (c0d038ed, docs/design/design-system/round-2/index.html; served at http://localhost:8389/design-system/round-2/index.html). Responds to the round-1 selection: parchment now encodes the world and the books (narration, room blocks, citations and source cards, party panels, status strip, noun stat blocks) while paper stays the table and the engine (talk, rolls, confirm, composer). Axis: parchment intensity. B2a Vellum #f6efdf flat tint (risk: reads as warm cards). B2b Parchment #efe3c6 with a 2px accent page-edge rule (risk: busy when stacked). B2c Ground: parchment page, paper cards for table rows (risk: closest to Folio, rows look pasted on). Contrast fails 0. Asked of the operator: pick a variant or hybrid; OQ1-OQ3 still open.

Round 2 feedback (operator, 2026-12-09): "I'm not seeing anything that looks like parchment" (pane was in system dark mode; dark parchment #2a241b was ~1.1:1 on the page, a palette defect). Then: "give a look at how D&D beyond handles their 'parchment'. I'd like something more akin to that." Findings in research.md section 5 (dabce471). Operator approved round 3: "Yes, build round 3" — framed, lifted, grained parchment objects on a near-white page, lamplit dark mode, variants of frame and grain strength.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Round 3 (2a8b5fd8, docs/design/design-system/round-3/index.html; http://localhost:8389/design-system/round-3/index.html). Responds to the D&D Beyond parchment request: parchment as lifted, framed, grained objects on a near-white page; lamplit dark mode (dark tan 1.55:1 vs page, was 1.1:1). Axis: tan versus stone, and age. B3a Stone: one material, double frame (risk: may read as cards). B3b Sidebar: tan with heavy rules and diamond end caps for the world, stone double frame for books (risk: loud in a long stream). B3c Aged: B3b plus page grain and edge vignette (risk: busiest). Grain-aware contrast check fails 0. Asked: pick a variant; OQ1-OQ3 still open.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Round 4 (c080253c, http://localhost:8389/design-system/round-4/index.html). Feedback on round 3: no visible noise, drab and flat; Stone borders and colours about right; caps liked but too heavy. Measured cause: round-3 grain varied the ground ~1/255 (SD 0.76). Round 4 keeps B3a Stone and adds tuned SVG texture (SD ~5 light, floor #e1d1b3 vs contrast floor #d8cbae); six light text tokens darkened to pass on it. Caps: 2px muted brown (#8f7a5a light) with 5px diamonds, on room blocks and stat blocks only. Axis: texture amount and placement. B4a Mottled (risk: stained), B4b Fibrous (risk: streaks vs text), B4c Laid adds page texture (risk: busiest; dark page clouds are strong). Back link still reads Round 1 (in body; identity rule). Asked: pick a variant; OQ1-OQ3 still open.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Round 5 (57177464, http://localhost:8389/design-system/round-5/index.html; swatch.html shows the materials). Round-4 feedback: keep B4c's mottled page but lose the jarring repeat; fibre for long blocks, mottle for tight ones; tone colours down a touch; make stone a pale grey-blue slate. Round 5: parchment #f5f0e6 (texture desaturated, ~20% weaker), fibre on long blocks and plain mottle on tight ones; new slate stone #e6e9eb with blue-grey mottle; page mottle is one 2048px tile, fixed to the window. Build 1 showed a seam at the 1013px tile. Fix: whole noise cycles per tile; seam step now 0.07 levels. Axis: what goes on stone. B5a stone for live state (party, turn order, strips). B5b adds stat blocks and citation chips. B5c is stone for every book source card. Contrast check fails 0. Measured light floors are at or above the check floors. Asked: pick a variant; OQ1-OQ3 still open.

Round 5 selection (operator, 2026-12-09): "B5b — Mechanics". B5a and B5c not chosen. Decision record being written at docs/design/design-system/decision.md; OQ1-OQ3 still open and needed before the spec.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
OQ rulings (operator, 2026-12-09, question card): OQ1 bundle one self-hosted OFL serif (no CDN; amends no-webfont); OQ2 keep six entity hues plus glyphs; OQ3 one house style, no per-book hooks. Decision record 3a82971c, amended with rulings.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Advisor: phase=design-pre-spec served=unreported outcome=adopted
(The advisor tool returns no model id, so served is unreported rather than guessed.) Findings adopted: (1) decision.md rejection reasons for A, C, B5a and B5c were stated risks, not operator reasons; relabelled. (2) The dark contrast worst case is the texture's lightest point; ceil-* added to the check. (3) Every B5b state shot in both themes, at full resolution (8a7d8f6e). This found light stone p0.5 at #c2c8ce, under the floor; texture weakened, now #c7ccd2. (4) Serif choice deferred to an operator checkpoint in the spec. Next: claim spec 142 (origin/main fetched; highest is 141); spec authoring at the opus-implementer tier needs an operator checkpoint first.

Operator checkpoint (2026-12-09): spec authoring escalated to opus-implementer tier — operator: "Yes, use Opus". Spec number 142 claimed (origin/main highest 141 at fetch).

Dispatch: tier=opus pinned=cc/claude-opus-5-5[1m] served=claude-opus-5-5
Spec 142 authored (d77c1221, ae9f2c02): specs/142-design-system/ — 5 user stories, 12 phases, 43 tasks. Operator checkpoints: T001 (Playwright browser download), T018 (serif candidate download), T020 (serif pick, OQ4), T037 (final visual review; rules OQ-A dark surfaces 1.37:1 vs page, OQ-B stone at 390, OQ-C person nouns without hue).

Spec 142 linked (spec-bridge:link): Spec marker on the description, 12 phase ACs seeded; gate check ok. AC #4 (Design System artifact) waits on spec task T041, after the serif pick and the final review. Next: implementation per specs/142-design-system/tasks.md, starting with T001 (operator go to download Playwright's browsers).

T001 operator go (2026-12-09): "Yes, download" — Playwright browser builds (chromium, webkit, firefox) from Playwright's download host, roughly 300-400 MB total, installed after T002 adds the dependency.

Operator (2026-12-09): "When done, please ensure we create the actual design system for Claude for the-stacks." Plan: after Phase 1 lands, publish a first full version of the Design System artifact (AC #4, T041) from decision.md and round-5 tokens. Story serif is the system serif for now. T041 updates it again after T020 (serif pick) and T037 (final review).

Dispatch: tier=haiku pinned=cc/claude-haiku-5-5 served=claude-haiku-5-5
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Phase 1: T002 (0a72c9c9, playwright 1.65.2), T003 (3c08f8dc, Node generator; Python half-even rounding reproduced), T004 (75e48de4). ci:check failed only on biome format errors in texture-gen.mjs and textures.css. The 18 other lint findings are warnings that predate this work. T005 dispatched with the format fix. Playwright browsers installing (T001 go).

spec-bridge sync: Setup — tooling and the texture generator: 5/5 · Foundational — tokens, materials, type tokens: 0/5 · US5 — texture gates, cross-engine, performance: 0/7 · US3 — serif checkpoint: 0/3 · US1 — the stream in B5b materials: 0/5 · US2 — book surfaces: 0/3 · US4 — entity links and possessives: 0/3 · Specimen route and state shots (Gate 4): 0/2 · US3 — the serif ships: 0/3 · Final visual review: 0/1 · Records and the Design System artifact: 0/4 · Close: 0/2

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Design System artifact published (version 1796836837-bf25, https://claude.ai/artifact/NZP2fCE3fPZPK2hz5mRWQA). Contents: tokens.json (53 tokens, light and dark, app names per spec 142 contracts/tokens.md), a brand-book README, 13 components with previews (Parchment, Stone, RoomBlock, Narration, StatBlock, SourceCard, CitationChip, EntityLink, PartyPanel, StatusStrip, RollRow, TalkRow, Composer), bundle.css with textures, and a cover. Serif marked pending T020; OQ-A noted as open. T041 still refreshes it after T020 and T037.

spec-bridge sync: Setup — tooling and the texture generator: 5/5 · Foundational — tokens, materials, type tokens: 5/5 · US5 — texture gates, cross-engine, performance: 0/7 · US3 — serif checkpoint: 0/3 · US1 — the stream in B5b materials: 0/5 · US2 — book surfaces: 0/3 · US4 — entity links and possessives: 0/3 · Specimen route and state shots (Gate 4): 0/2 · US3 — the serif ships: 0/3 · Final visual review: 0/1 · Records and the Design System artifact: 0/4 · Close: 0/2

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Phase 2 done: T006 309cb8e8, T010 a8c73933 (folded into the T006 dispatch because both edit app.css), T009 437c1e1e, T007 93d71a43, T008 c253e358 (437 contrast pairs, 0 failures). ci:check green.

Hosted-dev deploy (operator go on both exact commands, 2026-12-09): branch shipped to vm-104 as a git bundle (~/task-0389.bundle), checked out in ~/deploy-task-0389 (a clone of the runner checkout, which was only read). deploy-dev.mjs deploy 882e6613 --allow-stale exited 0. /health reports commit 882e6613, status ok. Drift reports until the next main deploy; a merge to main will deploy over it. Clean up ~/task-0389.bundle and ~/deploy-task-0389 on vm-104 after merge, with a fresh go.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Phase 3 first pass (T011 1917601d, T012 3f51259e, T014 69814568, T015 2fa24a52). Gate 1: light floors pass in all engines. Dark fibre weakened 1.5 to 1.2 and dark page .55 to .4 under the failure rule. Dark stone exceeds ceil-stone in Firefox (#2e3438) and WebKit (#283538), and weakening cannot fix it. Gate 3 FAIL: WebKit adds 590-740 ms load and p95 30-51 ms at 1280; Firefox adds ~360 ms load. Gate 2 FAIL: WebKit renders the dark page posterised (std ratio 1.291), stone 1.252. T013 test held outside the tree until Gate 1 passes. Orchestrator ruling: T016's condition is met; dispatching the raster fallback (R16), then re-running Gates 1-3.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
T016 first run stopped on the 600 KB budget: lossless-alpha WebP at 1x and 2x totals 22-30 MB. It committed nothing. A byte probe (opaque tiles, reduced render size, 1x only) is running before the operator rules on R16. Operator go (2026-12-09) to run Phases 5-7 alongside Phase 3; three parallel lanes, owning disjoint files. T030 and the noun-text half of T031 are dispatched after T024 and T029 land.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Phase 5 landed (T021 3da41375, T022 db6fd3a6, T023 ecef676c, T024 27a241da, T025 aea18b1d + 45cd022e), ci:check green. Notes: T022 added an optional npcSay flag to the talk TranscriptItem in view-model.ts. T024 renders facts one per line. TurnOrder gained an embedded prop so stone does not nest in stone. Phase 6 landed (T026 + T027 3ec3a5ce, T028 52d7febb); SheetTitle carries .section-heading for every panel. T029 landed 57111345. T030 dispatched.

spec-bridge sync: Setup — tooling and the texture generator: 5/5 · Foundational — tokens, materials, type tokens: 5/5 · US5 — texture gates, cross-engine, performance: 0/7 · US3 — serif checkpoint: 0/3 · US1 — the stream in B5b materials: 5/5 · US2 — book surfaces: 3/3 · US4 — entity links and possessives: 3/3 · Specimen route and state shots (Gate 4): 0/2 · US3 — the serif ships: 0/3 · Final visual review: 0/1 · Records and the Design System artifact: 0/4 · Close: 0/2

T030 + T031 landed 6c319551; ci:check green on the tree.

Operator rulings 2026-12-09 (T016 / R16):
1. Ship raster tiles in the probe's M2 config: opaque tiles flattened onto their ground colour; the 180px and 300px grain layers stay 1x alpha; the 1024 and 2048 layers render at 1/2 size, one file for both DPRs; dark stone encoded lossless; cwebp -q 70 -m 6. Total 280,068 B (budget 600 KB). The vignette now composites over the opaque tile. The tiles bake in the ground tokens, so their freshness hash must include them. The operator accepted softer grain at dpr2 and faint block patches on the dark page; T037 shows both. This amends R16 (native size, 1x and 2x) and texture-gates.md.
2. Dark stone ceiling in Firefox: halve stone's noise colour SD (.02,.03,.05 -> .01,.015,.025). The probe passed this in all three engines. Raising ceil-stone was declined.
3. Keep dark fibre 1.2 and dark page .55->.4. Original strengths leave the page with no margin unless it is lossless (M4, 544 KB), which was not chosen.
Probe: ~/.cache/stacks-sweep/t0389/probe/. Operator go on the hosted-dev deploy of b1645490 (same two commands, announced).

Hosted-dev redeployed at b1645490 (Phases 1, 2 and 5-7). deploy-dev exit 0; /health ok, commit b1645490.

T016 implemented in M2 config (3a5b29fa, 228e0baa; re-measure 1b3ed48d; T013 4039e846; perf 0654ed31; cross-engine 5fdaefe8; R16 and contracts amended 2c7c5c2d). Total 302,054 B. Gates 1, 2 and 3 pass in Chromium, WebKit and Firefox, and Firefox dark stone passes after halving the noise colour. WebKit 390@2 absolute bar waived because the control also misses; deltas pass. Defect found: the tiles do not wrap seamlessly, with a 2-5 level step at each 1024 boundary, visible as a grid in materials wider than 1024px. It comes from the SVG filter region, not the raster. Orchestrator ruling: source bug, fix it and add a seam gate; no look change. Same agent, same dispatch.

T017 (Phase 3 outcome): raster fallback shipped, SVG retired at runtime. M2 config per operator ruling. 16 WebP tiles, 380,714 B against the 600 KB budget. Opaque tiles moved from q70 to q100: lossy q70 left a 1-2 level wrap step at the tile edge, and q100 stays within budget. That is an orchestrator call within the ruling's intent; T037 shows it. Seam fix b77dd483: the SVG filter region is pinned to the tile so stitchTiles wraps on the tile period. A new seam gate fails CI if any tile's wrap step exceeds max(1 level, 2x adjacent). Before the fix the wrap step was 2-5 levels; after it, 0.1-0.6 on the opaque tiles. Gate 1 passes in Chromium, WebKit and Firefox; dark stone in all three is at most #2e3235 against #2e3236 after the noise-colour halving. Gate 2 passes, with the WebKit page std ratio at 1.000. Gate 3 passes; WebKit load fell from +687 ms to +16 ms, and Firefox's from +366 ms to +17 ms. Strength changes under Gate 1's failure rule: dark fibre 1.5 to 1.2 and dark page .55 to .4. The stone noise colour SD was halved by operator ruling. Commits: 3a5b29fa 228e0baa 1b3ed48d 4039e846 0654ed31 5fdaefe8 2c7c5c2d 9004d87a b77dd483 75ac0f7e c5e01be3 647e2798 91bf1fcb.

spec-bridge sync: Setup — tooling and the texture generator: 5/5 · Foundational — tokens, materials, type tokens: 5/5 · US5 — texture gates, cross-engine, performance: 7/7 · US3 — serif checkpoint: 0/3 · US1 — the stream in B5b materials: 5/5 · US2 — book surfaces: 3/3 · US4 — entity links and possessives: 3/3 · Specimen route and state shots (Gate 4): 0/2 · US3 — the serif ships: 0/3 · Final visual review: 0/1 · Records and the Design System artifact: 0/4 · Close: 0/2

Hosted-dev redeployed at 0d93a75d (Phases 1-3 and 5-7, raster tiles and seam fix), on the operator's instruction to deploy once the seam fix landed. deploy-dev exit 0; /health ok, commit 0d93a75d. A texture tile is served at /textures/*.webp (200 image/webp).

T018: three serif candidates picked from the R17 longlist.
- Source Serif 4: github.com/adobe-fonts/source-serif, licence file LICENSE.md, OFL-1.1. A text face with optical sizes and the most neutral of the three.
- Literata: github.com/googlefonts/literata, OFL.txt. Designed for long-form e-reading.
- Crimson Pro: github.com/Fonthausen/CrimsonPro, OFL.txt. An old-style book face, the most 'sourcebook' of the three.
Passed over: Alegreya (calligraphic, busy at 16.5px), Spectral (light colour on dark parchment), EB Garamond (small x-height at 16.5px), Newsreader (close to Source Serif, which covers that niche).
Operator go to download (2026-12-09, 'Yes, download'), given on the T018 checkpoint question. T019 verifies each licence at its upstream file and drops any that is not OFL-1.1.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5

T019 landed bd622ce4: serif/index.html lists Source Serif 4 (71 KB), Literata (102 KB) and Crimson Pro (79 KB), each OFL-1.1 and verified at upstream. No other-origin requests. Awaiting the operator pick (T020).

T020: operator picked Literata (2026-12-09, question card). Recorded as OQ4 in decision.md §5 Rulings.

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=claude-sonnet-5-5
Phases 9 and 8 are in one dispatch: T034 ships Literata, then T035, T032, T033 and T036. T035 and T036 are tagged haiku but folded into the sonnet dispatch, since they depend on T034 and T033 in the same run.

T037: operator signed off the built look (2026-12-09). OQ-A: accept, amend the 1.5:1 rule; dark materials separate by frame, shadow and caps (p50 parchment 1.39:1, stone 1.21:1). OQ-B: stone at 390px is enough as built. OQ-C: person nouns stay plain. Recorded in decision.md §5. No change was requested, so no follow-up cards.

T040 follow-up cards: TASK-0390 SRD Cover table row split (bug, next data-fix sweep); TASK-0391 entity links for the other five kinds (trigger: stream names them); TASK-0392 structured table and stat-block passages (trigger: ingest keeps structure); TASK-0393 roll-row why grid with a rule chip (trigger: engine attaches a rule citation).

T041: Design System artifact updated to version 1796858535-4679 (https://claude.ai/artifact/NZP2fCE3fPZPK2hz5mRWQA). Changes: Literata in the type tokens and README; textures described as raster WebP tiles with the seam gate; OQ-A rule amended; a regenerate/measure/check section. The font binaries are not in the artifact, so its previews render the serif fallback. Card AC #4 was already ticked at first publish.

T042: wiki re-ground 57b6c95f. Notes re-verified: chat-ui, play-route, party-panel, turn-floor, react-router-app, client-identity, srd-data, ddb-parser. New note: design-system. Freshness: OK, 68 notes fresh.
T043: pnpm ci:check green. Spec-bridge gate green. Dispatch lines are recorded per dispatch. The tiers check (tiers.mjs --check) exits 1, reporting all four agents 'replaced'. This failure predates the branch: main fails it identically, and the branch does not touch .claude/. Left for the operator: regenerating the agent definitions requires a session restart.

spec-bridge sync: Setup — tooling and the texture generator: 5/5 · Foundational — tokens, materials, type tokens: 5/5 · US5 — texture gates, cross-engine, performance: 7/7 · US3 — serif checkpoint: 3/3 · US1 — the stream in B5b materials: 5/5 · US2 — book surfaces: 3/3 · US4 — entity links and possessives: 3/3 · Specimen route and state shots (Gate 4): 2/2 · US3 — the serif ships: 3/3 · Final visual review: 1/1 · Records and the Design System artifact: 4/4 · Close: 2/2. All spec tasks complete; the Done flip is held until the PR merges. The branch is local only: this session has no GitHub connector to push or open the PR.

Hosted-dev redeployed at e22747de (spec 142 complete: Literata, /design specimen), with the operator's go on both announced commands. deploy-dev exit 0; /health ok, commit e22747de; /fonts/literata/Literata-Regular.woff2 returns 200 font/woff2.

spec-bridge sync: Setup — tooling and the texture generator: 5/5 · Foundational — tokens, materials, type tokens: 5/5 · US5 — texture gates, cross-engine, performance: 7/7 · US3 — serif checkpoint: 3/3 · US1 — the stream in B5b materials: 5/5 · US2 — book surfaces: 3/3 · US4 — entity links and possessives: 3/3 · Specimen route and state shots (Gate 4): 2/2 · US3 — the serif ships: 3/3 · Final visual review: 1/1 · Records and the Design System artifact: 4/4 · Close: 2/2 — status In Progress → Done

Merged: PR #245 as merge commit 015a7388 (2026-12-09).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
All spec tasks complete (Setup — tooling and the texture generator: 5/5 · Foundational — tokens, materials, type tokens: 5/5 · US5 — texture gates, cross-engine, performance: 7/7 · US3 — serif checkpoint: 3/3 · US1 — the stream in B5b materials: 5/5 · US2 — book surfaces: 3/3 · US4 — entity links and possessives: 3/3 · Specimen route and state shots (Gate 4): 2/2 · US3 — the serif ships: 3/3 · Final visual review: 1/1 · Records and the Design System artifact: 4/4 · Close: 2/2). Derived Done by spec-bridge sync.
<!-- SECTION:FINAL_SUMMARY:END -->
