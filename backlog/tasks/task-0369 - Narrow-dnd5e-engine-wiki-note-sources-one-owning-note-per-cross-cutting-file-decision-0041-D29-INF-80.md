---
id: TASK-0369
title: >-
  Narrow dnd5e-engine wiki note sources: one owning note per cross-cutting file
  (decision-0041 D29, INF-80)
status: In Progress
assignee:
  - '@rules-engine-engineer'
created_date: '2026-11-29T06:29:20Z'
updated_date: '2026-12-10T05:02:00Z'
labels:
  - wiki
  - debt
milestone: m-10
dependencies: []
priority: high
ordinal: 351000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Re-scope the sources in docs/wiki/dnd5e-engine*.md so that each source file (attacks.ts, state.ts, spells.ts, commands/spells.ts, encounter.ts) is listed in at most 2 notes. Non-owning notes link to the owning note instead. Re-pin via /grounding-wiki:wiki-update. Wiki-only PR, landed by merge commit.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 No packages/dnd5e-engine source file is listed in more than 2 notes
- [ ] #2 wiki-freshness and the size budget pass; INDEX/CAPSULES updated
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dispatch: tier=none (done by lead, judgment work). Sources narrowed: no engine src file in >2 dnd5e-engine* notes; freshness passes for the six notes (playtest-harness stale is pre-existing from #222, not in scope).
<!-- SECTION:NOTES:END -->
