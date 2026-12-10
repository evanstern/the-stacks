---
id: TASK-0399
title: 'Trigger register: deferred maybes, each with a named trigger'
status: To Do
assignee: []
created_date: '2026-12-10T04:59:00Z'
labels:
  - revisit
  - register
  - deferred
  - replan-2026-12
milestone: m-18
dependencies: []
type: chore
ordinal: 379000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Later held one card per deferred maybe, and each waited for a trigger nobody was assigned to watch. The 2026-12 rework (TASK-0396) merged the trigger-gated ones here, under decision D12 (a maybe gets a revisit task with a trigger). Each criterion names the archived card or cards and the trigger. Review the list at every milestone gate. When a trigger fires, restore the archived card with backlog task restore, give it a milestone, and tick the criterion.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 TASK-0136 shared presence store: a second server process is planned
- [ ] #2 TASK-0155 windowed event fetch on the debug page: a session log passes a few thousand rows, or the debug page loads slowly
- [ ] #3 TASK-0160 and TASK-0344 one-off test flakes: events.integration T018 or the web node --test run fails a second time
- [ ] #4 TASK-0305 encounter and fog edge rules from specs 099 and 100: a playtest finding or a player complaint names one of them
- [ ] #5 TASK-0311 check stage in jobs_stage_valid: the next migration that touches the jobs table
- [ ] #6 TASK-0352 and TASK-0353 params-key strips beyond dm.react: a schema mismatch on dm.interpret or dm.companion caused by an invented key, or an operator needs strips on the debug page
- [ ] #7 TASK-0232 house-rule group checks: a table-rules settings UI exists
- [ ] #8 TASK-0035 sub-1024 embedding models: a self-hoster's embedding model is not 1024-dimensional
<!-- AC:END -->
