---
id: TASK-0349
title: 'Scripted-DM rehearsal: Intent path coverage and fresh-stack rule'
status: In Progress
assignee:
  - '@qa-engineer'
created_date: '2026-11-15T03:29:00Z'
updated_date: '2026-11-29T23:59:57Z'
labels:
  - playtest
  - ws:tooling
milestone: m-10
dependencies: []
ordinal: 333000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-0338 rehearsal (docs/playtests/2026-11-14-combat-smoke-rehearsal.md) and hosted log (docs/playtests/2026-11-14-combat-smoke-hosted.md findings 7, 9). No shipped DM script exercises the Intent path (/attack, /move). Strict scripts desync on leftover or retried jobs, so each rehearsal needs a fresh stack; playtest-run section 3 does not say so. PW_ACTION_ID must match scripted action ids. local-table.mjs cannot post party-scope actions or comments. runbook-b2-reed-camp act-cast fails at interpret (party scope, actor null). A second connected seat breaks act-rush. dm.companion logs errorKind config under DM_FAKE_SCRIPT.

Spec: specs/139-scripted-dm-intent-rehearsal
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A shipped DM script plays a reed-camp fight through typed /move, /attack and /end Intents
- [ ] #2 playtest-run section 3 states that a strict script needs a fresh stack per rehearsal
- [ ] #3 local-table.mjs can post party-scope declares and comments, or the b2 act-cast step is rewritten to a path it can post
- [x] #4 Spec phase: Phase 1 — Script and replay test (FR-001, FR-002)
- [x] #5 Spec phase: Phase 2 — Docs and tooling (FR-003, FR-004)
- [ ] #6 Spec phase: Phase 3 — Gates
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m]

spec-bridge sync: Phase 1 — Script and replay test (FR-001, FR-002): 2/2 · Phase 2 — Docs and tooling (FR-003, FR-004): 2/2 · Phase 3 — Gates: 0/1
<!-- SECTION:NOTES:END -->
