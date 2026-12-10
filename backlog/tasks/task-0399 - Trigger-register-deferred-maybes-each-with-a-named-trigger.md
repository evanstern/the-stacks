---
id: TASK-0399
title: 'Trigger register: deferred maybes, each with a named trigger'
status: To Do
assignee: []
created_date: '2026-12-10T04:59:00Z'
updated_date: '2026-12-10T07:14:00Z'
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
- [ ] #9 Layout customisation from the TASK-0397 round (pin, unpin and drag to reorder Table-menu items; reorder margin panels): TASK-0411 and TASK-0409 have shipped and a player asks to move a control or a panel
- [ ] #10 Compass directions on the Where panel from the TASK-0397 round (N, E, S, W from where you stand): a drawn map with positions exists (TASK-0068 MapPlan, R5)
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Rework 2026-12 (TASK-0396): absorbs TASK-0035 (Gateway: accept sub-1024 embedding models by padding to the schema width); TASK-0136 (Revisit: shared presence store for more than one server process); TASK-0155 (Revisit: windowed event fetch on the debug page for long sessions); TASK-0160 (Revisit: events.integration T018 (50 concurrent appends, gapless) flaked once); TASK-0232 (House-rule group checks behind tableRules.groupChecks); TASK-0305 (Revisit: encounter and fog edge rules from specs 099 and 100); TASK-0311 (Revisit: add a check stage to jobs_stage_valid); TASK-0344 (Revisit: web node --test failed 1 of 341 once on the TASK-0337 branch, name not captured); TASK-0352 (Strip invented params keys on dm.interpret and dm.companion bodies); TASK-0353 (Show params strips on the web debug page). Each archived card keeps its record; read it with backlog task view.
<!-- SECTION:NOTES:END -->
