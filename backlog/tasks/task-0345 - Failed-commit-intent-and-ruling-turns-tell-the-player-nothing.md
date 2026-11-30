---
id: TASK-0345
title: Failed commit, intent and ruling turns tell the player nothing
status: Done
assignee:
  - '@ai-dm-systems-engineer'
created_date: '2026-11-14T07:15:00Z'
updated_date: '2026-11-29T23:59:45Z'
labels:
  - bug
  - ws:narration
milestone: m-10
dependencies: []
priority: medium
ordinal: 329000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Found while specifying TASK-0336 (spec 114 OQ-1). Spec 114 makes a failed talk (dm.react) turn append a public ai:dm out-of-character notice. A failed commit, intent or ruling turn still writes only the DM-only failure notice, so the player sees silence. Scope: the same public notice for those triggers, without duplicating a notice the talk path already wrote.

Spec: specs/130-failed-turn-public-notice
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A failed commit, intent or ruling turn appends one public notice telling the player the DM could not answer, with a test per trigger
- [ ] #2 No turn writes two public failure notices for one failure
- [x] #3 Spec phase: Implementation
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Spec: specs/130-failed-turn-public-notice. No sub-agent dispatch: change was ~30 lines in worker.ts and implemented directly by the lead (tier sonnet, served=cc/claude-sonnet-5-5[1m]). Public notice now for talk/commit/intent/ruling via one readNotice helper; tests in apps/server/test/dm/failed-turn-notice.integration.test.ts. test/dm: 1218 pass.

spec-bridge sync: Implementation: 3/3 — status In Progress → Done
<!-- SECTION:NOTES:END -->

## Comments

<!-- COMMENTS:BEGIN -->
created: 2026-11-29T05:54:21Z

---

Dispatch: tier=sonnet pinned=cc/claude-sonnet-5-5[1m] served=cc/claude-sonnet-5-5[1m] (implemented inline by the lead on the same model; served= from the session model id, no sub-agent used)

---

created: 2026-11-29T05:54:28Z

---

Dispatch: tier=sonnet pinned=claude-sonnet-5-5 served=claude-sonnet-5-5

---
<!-- COMMENTS:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
All spec tasks complete (Implementation: 3/3). Derived Done by spec-bridge sync.
<!-- SECTION:FINAL_SUMMARY:END -->
