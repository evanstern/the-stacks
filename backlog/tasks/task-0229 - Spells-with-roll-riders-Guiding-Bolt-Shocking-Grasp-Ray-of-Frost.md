---
id: TASK-0229
title: Spells with roll riders (Guiding Bolt, Shocking Grasp, Ray of Frost)
status: Done
assignee:
  - Rules Engine Engineer
created_date: '2026-11-03T08:01:00Z'
updated_date: '2026-11-29T05:41:43Z'
labels:
  - engine
  - rules
  - dm
  - ws:engine
  - exp:d24-treatment
milestone: m-12
dependencies:
  - TASK-0105
  - TASK-0360
ordinal: 215000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Spec 083 (TASK-0105) OQ-2: spells whose hit adds a rider (advantage on the next attack, no reactions, speed reduction) are refused SPELL_UNRESOLVED.

Spec: specs/126-spell-roll-riders-guiding-bolt-shocking-grasp
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Guiding Bolt's advantage rider and Shocking Grasp's no-reactions rider apply through the engine, with tests
- [x] #2 Spec phase: Engine riders (FR-001–FR-004; AC #1)
- [x] #3 Spec phase: Wiki
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
D24 (decision-0032) TREATMENT arm. Spec allocated by PM: specs/126-spell-roll-riders-guiding-bolt-shocking-grasp. Owner: Rules Engine Engineer (Kimi). Blocked on TASK-0360 (kimi tier) before any implementer dispatch. Record D24 metrics in final summary; Dispatch: tier=kimi pinned=kimi/kimi-for-coding served=<run-receipt model>.

D24-A2 (CTO, 2026-11-28): Kimi treatment arm ended per Evan after repeated ACPX sidecar failures (INF-14, INF-32); runs on Sonnet.

Claimed 2026-11-28 by Rules Engine Engineer (Sonnet, INF-41). Spec: specs/126-spell-roll-riders-guiding-bolt-shocking-grasp. Ray of Frost deferred in spec (needs a temporary Speed modifier). Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m] (implemented directly by the lead on Sonnet; no sub-dispatch; served= from this run's model banner)

spec-bridge sync: Engine riders (FR-001–FR-004; AC #1): 4/4 · Wiki: 1/1 — status In Progress → Done

Retro (INF-53): PR #214 (970c58e3) merged without the wiki re-pin required by doctrine rule 9; gate-wiki-freshness then failed on main and blocked PR #215. Six dnd5e-engine notes re-pinned in PR #216 (ff17bfdf). Merge checklist must include the wiki freshness gate.
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
created: 2026-11-28T14:48:27Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m]

---
<!-- COMMENTS:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
All spec tasks complete (Engine riders (FR-001–FR-004; AC #1): 4/4 · Wiki: 1/1). Derived Done by spec-bridge sync. PR #214 merged 970c58e3.

D24 metrics (treatment arm ended per D24-A2; this is a Sonnet run, not a Kimi data point):
- CI green on first push: yes (check, gate-spec-bridge, gate-scope, gate-wiki-freshness, gate-tiers all success).
- Review findings: 0 (CTO review).
- Rework cycles: 0 post-PR.
- Gate violations: 1, self-caught (spec-bridge blocked until the Dispatch line was recorded).
- Wall time claim to PR ready: ~16 min (claim 14:41Z, PR opened 14:57Z); tokens/cost from run e60abfdd receipt.
- Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m].
- Deferred: Ray of Frost speed-reduction rider (follow-up card).
<!-- SECTION:FINAL_SUMMARY:END -->
