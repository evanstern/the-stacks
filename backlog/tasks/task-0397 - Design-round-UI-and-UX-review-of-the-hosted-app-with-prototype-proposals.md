---
id: TASK-0397
title: 'Design round: UI and UX review of the hosted app, with prototype proposals'
status: In Progress
assignee: []
created_date: '2026-12-10T04:54:00Z'
updated_date: '2026-12-10T05:36:00Z'
labels:
  - ws:table-ux
  - design
  - ux
milestone: m-19
dependencies: []
type: spike
ordinal: 377000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The operator asked on 2026-12-09 for a review of the interface and experience on the vm-104 deploy, with suggested improvements shown as minimal HTML prototypes and short writeups. Goals in the operator's words: more functional, easier to get at a glance, more fun to play with, as polished as it can be. The B5b design system (TASK-0389) is the base; changes to it are allowed where they are necessary or add value. Scope is unconstrained: UI, UX, new features and design changes. Operator rulings of 2026-12-09 (question card): live play on vm-104 is allowed on one throwaway table under a $5 model-spend ceiling ('Live play, $5 ceiling'); the prototypes are built inline in the orchestrating session ('This session, inline'), which is the operator checkpoint the tier doctrine requires. This card departs from design-rounds Phase 5 in one way: the round yields many proposals across milestones, so each accepted proposal gets its own board card and spec instead of one spec on this branch.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A findings log records what was examined on vm-104: routes, states, viewports, live turns and spend
- [ ] #2 Round 1 shows each proposal as an HTML prototype with a thesis, a risk and the milestone or card it lands on
- [ ] #3 Each prototype uses the B5b tokens and materials and real seed copy, has no modal, and renders at 1280px and 390px in light and dark
- [ ] #4 A decision record holds the operator's selection, the rejections and the reasons
- [ ] #5 Each accepted proposal has a board card on the ladder
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 All tests and checks run green
- [ ] #2 All acceptance criteria are met or explicitly bypassed with notes
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Claimed 2026-12-09. Long-running worktree: .claude/worktrees/lucid-feistel-921273, branch task-0397-ux-design-round. Inline: operator checkpoint 2026-12-09 ('This session, inline'); served=claude-fable-5-2. No implementer dispatch. Live-play ceiling on vm-104: $5 (operator, 2026-12-09).

2026-12-10 Phase 2 (ground) and the walkthrough are done; commit a78ba6b3.
Findings: docs/design/ux-review-2026-12/findings.md. Real copy: docs/design/ux-review-2026-12/evidence-stream-5ab0b173.md.
Examined on vm-104 at 77b121d6: every route, 7 of 10 fixtures, 1440/1266/390, dark everywhere and light on the table route, one live table (5ab0b173) played to the end of a fight. Spend 0.64 USD of the 5 USD ceiling, plus one /ask query.
Binding constraints are restated in findings section 2 (B5b, MUD-UX Direction B, no modal, real copy, 1280 and 390, light and dark).
Findings sort into 16 defects (card only), 10 items already carded, and 8 proposals for round 1: P1 beats not rows (3 options), P2 turn banner and targeting (2 options), P3 zone graph, P4 table shelf and first scene, P5 shell diet (2 options), P6 waiting made legible, P7 goal, clock and endings, P8 ledger for people.
Three items need an operator ruling beyond the web app: D10 (a solo table plays on while the player is away), the P6 skip of the quiet window, the P7 public clock.
Next: round 1 prototypes, built in a new session on this worktree once the design plugins are enabled. The inline-build checkpoint of 2026-12-09 extends to that session. No defect is carded yet; the cards follow the operator's selection (AC5).

2026-12-10 Correction and addition to the note above; commit 0c162d05.
Correction: defect cards do not wait for the operator's selection. They wait for PR #247 to merge, because the RP milestone exists only then. Group them into four cards: shell, composer and targeting, stream and turn rows, Ask and Library copy.
Each proposal in findings section 5 now says whether it extends or amends a ratified element (MUD-UX decision; specs 049, 066, 090, 091, 133, 134). The amendments are in P2 (turn order placement, status strip, foes-first target order) and the P6 variant (skip of the quiet window and confirm for a clicked Intent).
30 screenshots are in docs/design/ux-review-2026-12/shots/. Zero-spend baseline URLs are in findings section 1.
D10 is confirmed against docs/wiki/presence.md and docs/wiki/turn-floor.md: leaving the table route drops presence, and under an AI seat the absent player's turn passes after 30 s. The live table played two rounds alone while the tab was on its debug page.
Checkpoint: the operator's handoff message of 2026-12-10 (start a new session once the design plugins are loaded) is the basis for building round 1 inline in that session.
<!-- SECTION:NOTES:END -->
