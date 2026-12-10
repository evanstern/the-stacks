---
id: TASK-0397
title: 'Design round: UI and UX review of the hosted app, with prototype proposals'
status: Done
assignee: []
created_date: '2026-12-10T04:54:00Z'
updated_date: '2026-12-10T07:38:00Z'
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
- [x] #2 Round 1 shows each proposal as an HTML prototype with a thesis, a risk and the milestone or card it lands on
- [x] #3 Each prototype uses the B5b tokens and materials and real seed copy, has no modal, and renders at 1280px and 390px in light and dark
- [x] #4 A decision record holds the operator's selection, the rejections and the reasons
- [x] #5 Each accepted proposal has a board card on the ladder
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 All tests and checks run green
- [x] #2 All acceptance criteria are met or explicitly bypassed with notes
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

Round 1 (2026-12-10): eight proposals as HTML prototypes, commits 879bde74 and badcb865.
Files: docs/design/ux-review-2026-12/round-1/ (open index.html). Published copy: https://claude.ai/artifact/PBJzXhouKv5LVBi5ZCpRU8
Binding constraints: findings.md section 5 (B5b materials, Margin layout, no modal, click drafts and never sends).

Directions, each beside today's table on the same content:
- P1 Beats, not rows. Options A beat card, B ledger gutter, C prose first. Risk: A puts roll numbers on stone, a B5b change. Engine half: one paragraph per monster round.
- P2 Turn banner and targeting. Options A under the header, B on the composer. Amends turn-order placement (spec 090), the status strip and target order (spec 134).
- P3 Where am I. Zone graph in the margin, click drafts a move. Risk: 379 px tall at 240 px wide.
- P4 Table shelf and first scene. Risk: the list route returns title, role and date only (rides TASK-0279).
- P5 Shell diet. Options A icon rail, B no sidebar at the table. One-line header, one table menu.
- P6 Waiting made legible. One activity row. Variant amends spec 066 and TASK-0188: a whole Intent skips the quiet window and the confirm.
- P7 Goal, clock and endings. Risk: a public clock is new; trackers are DM-only today.
- P8 Ledger for people. Depends on the shared roll renderer (TASK-0393).

Finding from the combined margin page: P2, P3 and P7 together do not fit the 240 px margin at 1280x800 (880 to 1117 px needed, 549 to 590 visible). Today's margin does not fit either in a seven-combatant fight (863 needed, 562 visible). One variant fits: P2-A, a three-line Where panel, the zone graph in the Open map slide-out.

Checked: 190 views render with no script error and no horizontal overflow (every option, state, width and theme). Text contrast meets AA at 1280 and 390 in light and dark against the flat ground colours; textures were not sampled. Every quoted line traces to evidence-stream-5ab0b173.md.

Also this turn: PR #247 merged and main merged into this branch. D10 ruled: the Debug link already opens a new tab; the solo hold is TASK-0400.

Asked of the operator: accept, reject or change each of P1 to P8; the option for P1, P2 and P5; allow or hold the amendments in P2 and P6; card or drop the three engine halves; whether the margin may scroll. No decision record, spec or build before the answer.

2026-12-10, selection. The operator accepted all eight proposals: P1-A beat card; P2-B banner on the composer; P3 zone graph and room block; P4 shelf, slide-out, run-throughs grouped; P5-A icon rail with one Table menu; P6 with its variant; P7 with a public clock, more marks and the closing block; P8 with raw access left as it is. Margin ruling: it must fit, short Where panel, goal then party, panels fold. Record: docs/design/ux-review-2026-12/decision.md. Round 2, one frame: round-1/r2-margin.html measures the chosen margin. Option 2-B fits at 1280 by 800 only with Party and Turn order both folded (531 of 590 px); option 2-A fits with every panel open (531 of 549 px). Cards: TASK-0406 to TASK-0418 in RP Polish Pass; two maybes on the trigger register TASK-0399. AC4 stays open: decision.md section 7 holds four questions for the operator (2-B or 2-A; allow P2's changes to specs 090 and 134; P1's engine half; the Where panel's two states). The pull request waits on those answers. Advisor consulted at design-pre-spec after the record was committed; its findings were adopted (link colour, unsourced claims, question count, fit assumptions). The session cannot read the advisor's served model id, so no Advisor: line is written.

2026-12-10, rulings. The operator answered the four round-2 questions: keep 2-B with panels that fold themselves; allow proposal 2's changes to specs 090 and 134; card proposal 1's engine half (TASK-0419); the Where panel is one panel with two states. decision.md is decided in full (section 7). Cards: TASK-0406 to TASK-0419.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Design round complete. A review of the vm-104 deploy logged 37 findings and 16 defects (docs/design/ux-review-2026-12/findings.md). Round 1 showed eight proposals as HTML prototypes; the operator accepted all eight on 2026-12-10 and ruled on four round-2 questions the same day. The decision record is docs/design/ux-review-2026-12/decision.md: P1-A beat card, P2-B banner on the composer with a margin that folds itself, one Where panel with two states, the table shelf, P5-A icon rail with one Table menu, the activity row and its variant, the scene card with public clocks, marks and a closing block, and the ledger in table language. Five amendments to ratified rules are listed there; each takes effect in its own card's pull request. Cards: TASK-0406 to TASK-0419 in RP Polish Pass, two maybes on TASK-0399, defects on TASK-0400 to TASK-0404. No application code changed. Merged as PR #248, merge commit 1b10fddf; all five checks passed. Not verified: the published artifact was never viewed in a browser, and textures were not sampled in the contrast check.
<!-- SECTION:FINAL_SUMMARY:END -->
