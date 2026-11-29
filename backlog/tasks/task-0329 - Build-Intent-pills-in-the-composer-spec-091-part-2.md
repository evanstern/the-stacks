---
id: TASK-0329
title: 'Build: Intent pills in the composer (spec 091 part 2)'
status: Done
assignee:
  - '@frontend-engineer'
created_date: '2026-11-13T14:27:00Z'
updated_date: '2026-11-29T10:40:52Z'
labels:
  - web
  - ux
  - ws:table-ux
milestone: m-10
dependencies:
  - TASK-0247
ordinal: 313000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Split from TASK-0247 by the operator's C-AMD ruling 2026-11-13 ("Approve all", spec 091 OQ-A1). Builds the pill half of the amended spec 091 (specs/091-mud-stream-and-composer, amendment 2026-11): the Intent pill at commit draft with PARSE_* wording, draft(seed: Intent | string), the / verb dropdown and /?, Tab completion, the Send resolver, history of own Intents, keep-until-echo, glossary, noun expansions and way buttons. Folds in TASK-0318 (OQ-A12). Cites the spec 091 amendment; no second C-AMD. UI: no modals.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Clicking a noun or way drafts an Intent pill at draft state; nothing is sent until the player sends it (TASK-0247 AC #2).
- [x] #2 Slash commands parse through the N-01 text grammar to Intents, shown as a pill with Tab completion and inline PARSE_* wording, with a test (TASK-0247 AC #3, narrowed by spec 066 OQ-3).
- [x] #3 The composer keeps a line's draft until its echo lands, with a test (TASK-0247 AC #6).
- [x] #4 Nouns, ways and Tab completion draft Intent pills per the spec 091 amendment (TASK-0247 AC #1).
- [x] #5 The shared listbox returns focus to its trigger after a keyboard pick; the Speaker listbox follows the same rule, one test each (TASK-0318, OQ-A12).
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 All tests and checks run green
- [x] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Spec: specs/091-mud-stream-and-composer (addendum, no new number). Tasks: tasks.md T101-T116.

Phases P1-P5 and T115 done on branch INF-72. Implemented directly by the Frontend Engineer (no sub-agent dispatch): Dispatch: tier=none pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m] (lead ran the build in-session; served from the run's model envelope). Gates: pnpm ci:check exit 0; wiki freshness OK (67 notes); tiers.mjs --check exit 0; spec-bridge check fails only on TASK-0247 Done vs P6 unchecked (T116 live Brave check is orchestrator-owned and open). Open: T116 live check at 1280/390 px.

T116 live Brave check run 2026-11-29 (INF-78) at 1280 px and 390 px on commit 3107524a: pill, dropdown, Tab, /? help, way button, noun expansion (Kestrel) all pass; layout no overflow; no modals. Not exercised: Talk to / Attack stubs (no NPC/monster noun in scripted seeds). 4 minor findings (pill wording runs together, raw kind ids as labels, bare / shows red pill, /help hint). Evidence: specs/091-mud-stream-and-composer/evidence/live-check-part2.md
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Merged PR #226 (8622d7e2). Intent pills, composer listbox, draft(seed), nouns/ways, glossary; T116 live Brave check passed (INF-78, evidence/live-check-part2.md); minor findings carried on TASK-0372. Dispatch: tier=none pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m].
<!-- SECTION:FINAL_SUMMARY:END -->
