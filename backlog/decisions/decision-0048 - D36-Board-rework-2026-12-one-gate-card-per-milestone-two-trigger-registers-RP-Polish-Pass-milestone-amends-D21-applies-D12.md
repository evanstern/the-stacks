---
id: decision-0048
title: >-
  D36 Board rework 2026-12: one gate card per milestone, two trigger registers,
  RP Polish Pass milestone (amends D21, applies D12)
date: '2026-12-10T05:03:00Z'
status: proposed
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
One month after the 2026-11 replan (D21, decision-0029) the board held 156 open cards. 33 had
no milestone. 17 depended on a card in a later milestone. Four epics depended on themselves.
Six To Do cards had a merged pull request. Playtest findings repeated one another, and revisit
cards sat inside R1 and R2 with triggers that no card owned. The operator asked on 2026-12-09
for the cards to be pared and combined, and organized into milestones with a strategy for each.
The operator ruled by question card the same day: paring depth "Merge, defer, flag cuts";
ladder "Amend R1-R8 as needed". The full map is
docs/design/replan-2026-12/board-rework-map.md (TASK-0396).
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
1. **No wanted feature leaves the plan.** 47 cards merge into survivors and are archived with
   their records. Eight cards whose work had merged are closed. 156 open cards become 101.
2. **One gate card per milestone.** The gate carries the demo, the exit criteria and the
   playtest log. Epics EP-1, EP-3, EP-4, EP-5, EP-7 and EP-8 fold into their gate cards. EP-2
   and EP-6 become the R2 and R6 gates. A milestone groups its cards; no epic card is needed.
3. **Two trigger registers apply D12.** TASK-0398 lists the seven revisit triggers that the
   CP-7 playtest decides. TASK-0399 lists ten trigger-gated maybes in Later. Each trigger is one
   acceptance criterion. When a trigger fires, the archived card is restored and placed on the
   ladder. A maybe still has a task and a trigger, so D12 (decision-0020) holds.
4. **RP Polish Pass (m-19) joins the ladder** between R1 and R2 and runs beside R2. It holds
   the proposals of the TASK-0397 design round and the web-only debt that had no milestone.
   This amends D21's ladder; R1-R8 keep their order, scope and gates otherwise.
5. **TASK-0090 moves from R8 to R7,** because R7's first exit criterion needs the
   multi-session auditor.
6. **Research joins the card it feeds** where that card is its only consumer (TASK-0121 into
   TASK-0286, TASK-0122 into TASK-0320).
7. **Open for the operator's ruling:** cut TASK-0130 (labelled droppable since 2026-11-08).
   It stays open with the label cut-candidate until ruled.

Source: operator question card, 2026-12-09. Ratified when the TASK-0396 pull request merges.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
- docs/design/milestones.md (M0-M9) is marked as history and points to the current ladder.
- Card ids cited in specs and docs still resolve: an archived card stays readable by id.
- Labels ep-1 to ep-8 on cards remain as history; the milestone is the grouping.
- A sweep runbook reads its milestone's gate card for exit criteria, not an epic.
- Each gate reviews TASK-0399. CP-7 also records TASK-0398.
- Six In Progress cards with merged pull requests were not touched; their owners close them.
- Undo: backlog task restore for any merged card; each rework step is one commit.
<!-- SECTION:CONSEQUENCES:END -->
