# TASK-0397 decision record: UI and UX review, round 1

Status: decided. Date: 2026-12-10. Decided by: the operator.
Next step: each card in section 8 gets its own spec when it is swept.

## 1. Decision

The operator accepted all eight proposals of round 1, with the options and changes below.

| # | Proposal | Chosen | Option file | Card |
|---|---|---|---|---|
| 1 | Beats, not rows | **A · Beat card**, and one paragraph for a monster round | `round-1/p1-beats.html` | TASK-0406, TASK-0419 |
| 2 | Turn banner and targeting | **B · On the composer** (confirmed, see 7.1) | `round-1/p2-turn.html` | TASK-0407 |
| 3 | Where am I | One Where panel: short at rest, the zone graph when opened. A room block after a move. | `round-1/p3-where.html` | TASK-0408 |
| 4 | Table shelf and first scene | Shelf cards, the New table slide-out, run-throughs in their own group | `round-1/p4-shelf.html` | TASK-0410 |
| 5 | Shell diet | **A · Icon rail**, with a one-line header and one Table menu | `round-1/p5-shell.html` | TASK-0411 |
| 6 | Waiting made legible | The activity row, **and the variant** | `round-1/p6-waiting.html` | TASK-0412, TASK-0413 |
| 7 | Goal, clock and endings | Scene card, public clock, marks, closing block | `round-1/p7-goal.html` | TASK-0414 to TASK-0417 |
| 8 | Ledger for people | Accepted | `round-1/p8-ledger.html` | TASK-0418 |
| 9 | The margin | It must fit. Short Where panel. Goal, then party. Panels fold, and fold themselves on overflow. | `round-1/r2-margin.html` | TASK-0409 |

Published copy of the option files: https://claude.ai/artifact/PBJzXhouKv5LVBi5ZCpRU8

## 2. Path to the choice

1. **Review.** One scene of The Bell at Greyhollow Ford was played on the dev deploy, from
   the start to the end of a fight. `findings.md` logs 37 findings and 16 defects.
2. **Round 1.** Eight proposals, each an HTML prototype beside today's table, on the same
   lines from that scene. A combined page showed that proposals 2, 3 and 7 do not fit the
   margin together.
3. **Selection.** The operator answered in the session on 2026-12-10. The answers are
   sections 1, 3 and 4 of this record.
4. **Round 2, one frame.** `round-1/r2-margin.html` shows the margin the operator chose and
   measures it. Its numbers are in section 7.1.
5. **Rulings.** The operator answered the four questions that frame raised, on the same day.
   They are section 7.

## 3. Rejected

The operator gave no reasons for the option choices. The note column says what each
rejected option would have kept or cost, so that a later editor does not restore it unaware.

| Rejected | In favour of | Note |
|---|---|---|
| P1-B, ledger gutter | P1-A | B kept roll numbers on paper. A needs the design-system change in section 5. |
| P1-C, prose first | P1-A | C needed no design-system change. |
| P2-A, banner and track under the header | P2-B | A is the only option measured to fit the margin with every panel open. The operator saw the numbers and kept B with panels that fold themselves (7.1). |
| P5-B, no sidebar at the table | P5-A, icon rail | B gave the stream the most room. With A the bottom nav stays at 390 px. |
| Hiding run-through seeds from players (asked on the proposal 4 page) | Grouping them | "Run-throughs in own group." |
| A margin that scrolls | A margin that fits | "I accept but the margin must fit." |
| Open map as a chip in the move row | A control that looks different | "Very hard to distinguish from the location chips." |

## 4. Changes the operator asked for

**Proposal 2 and the margin.**
- Each margin panel folds. Party folds away. Turn order folds to the current player. Zones
  fold in the same way.
- The composer area also folds.
- The margin order is goal, then party. Reordering by the player is a maybe (section 8).

**Proposal 3.**
- A compass direction for each place (N, E, S, W from where you stand) is a maybe. It needs a
  drawn map (section 8).

**Proposal 5.**
- Every header control may go in the Table menu.
- Pinning a menu item to the header, and dragging to reorder, are maybes (section 8).

**Proposal 7.**
- A clock is public by default. The DM gets a control to hide one (TASK-0416).
- Marks cover many more events: an ability-check success and failure, a critical failure, and
  others. A critical hit gets special ceremony.
- The closing block may say somewhat more than the prototype shows.

**Proposal 8.**
- Access to the raw record stays as it is for now.

## 5. Amendments to ratified rules

Each line names the rule it changes. The amendment takes effect when the card's own pull
request merges, and that pull request edits the named source.

| Amends | Change | Allowed by | Card |
|---|---|---|---|
| B5b, material assignment: "Roll rows and initiative rows stay paper in B5b, even though they carry numbers." | Inside a beat, roll facts sit on stone. Roll rows outside a beat stay paper. | Choice of P1-A | TASK-0406 |
| B5b, materials: end caps only on room blocks and stat blocks; mottle for tight parchment blocks | The closing block is a new framed mottled-parchment block with no end caps. No rule is broken; one surface is added. | Acceptance of P7 | TASK-0417 |
| Spec 066, MUD-UX OQ4, the TASK-0188 decision: every line gets the quiet window and a confirm | An Intent that parses whole skips both. Speech keeps both. | "Allow the variant" | TASK-0413 |
| Trackers are DM-only | A tracker is public unless a seed or the DM hides it. | "Clock public with DM option to hide"; "Card the tracker change" | TASK-0414, TASK-0416 |
| Spec 090 (turn order in the margin), the status strip, spec 134 FR-004 (the margin's life-state list) and its target list order | Life words merge into the Turn order panel. The separate Life state list goes. The target list groups by reach. Spec 133 FR-001 already puts the banner above the composer, so option B does not amend it. | "Allow both" (7.2) | TASK-0407 |

## 6. Binding constraints

Every card in section 8 is checked against these.

- **B5b materials** (`docs/design/design-system/decision.md`). Page textured. Paper flat,
  never textured. Parchment for words meant to be read. Stone for numbers and live state.
  Double frame and lift on parchment and stone blocks. Section headings in small caps over a
  2 px rubric rule. Serif for story, sans for the interface, mono for engine numbers.
- **Status never by colour alone.** A word or a glyph carries it.
- **No modal.** A slide-out panel, a bottom sheet at 390 px, or a dropdown. A slide-out does
  not dim the page.
- **A click drafts and never sends.** Enter sends.
- **Screen-reader parity.** Every fact in the margin or the map is also stream text.
- **No raw monster HP** in any player-facing row (spec 134).
- **No CDN.** Fonts and textures ship with the app.
- **WCAG AA**, at 1280 px and 390 px, in light and dark.
- **The margin fits in its resting state** at 1280 by 800 in a seven-combatant fight. Party
  and Turn order fold themselves when it would not (operator, this record). With the Where
  panel opened to the graph it scrolls; the spec says what happens then.

## 7. Rulings on the round-2 questions, and what the specs owe

### Ruled by the operator, 2026-12-10

**7.1 Option 2-B stays, and the margin folds itself.** Measured in
`round-1/r2-margin.html`, at 1280 by 800, round 4 of the live fight, seven combatants, a
party of three and one public clock:

| Margin | Needs | Has | |
|---|---|---|---|
| 2-B, every panel open | 769 px | 590 px | 179 px over |
| 2-B, Turn order folded to the current player | 606 px | 590 px | 16 px over |
| 2-B, Turn order and Party both folded | 531 px | 590 px | fits, 59 px spare |
| 2-B, every panel open, Where opened to the zone graph | 971 px | 590 px | 381 px over |
| 2-A, every panel open | 531 px | 549 px | fits, 18 px spare |
| 2-A, Open map as a full-width button on its own row | 576 px | 549 px | 27 px over |

Each further public clock adds 54 px. The operator was shown these numbers and ruled:
"Keep 2-B, auto-fold." Party and Turn order fold themselves when the margin would overflow.

**7.2 Proposal 2's amendments are allowed.** Specs 090 and 134 change as section 5 says.
"Allow both."

**7.3 Proposal 1's engine half is carded.** One narration paragraph for a whole monster
round: TASK-0419. "Card it."

**7.4 The Where panel is one panel with two states.** Short at rest, the zone graph when
opened, and the graph large in the Open map slide-out. "Yes, one panel."

### For the specs

- **The fold rule.** Which panel folds first. What the margin does when the player opens a
  panel the rule folded, and when the Where panel is opened to the graph (971 px). TASK-0409.

- **Marks.** Round 1 showed two marks. The TASK-0417 spec owes the full list and a frame of
  each, and says what "special ceremony" is for a critical hit.
- **The closing block.** What more it says.
- **Open map.** The frame draws a link on the label row. A full-width button costs about
  46 px; under option B with Party and Turn order folded that leaves 13 px spare.
- **The composer fold.** Asked for; not shown in any frame.
- **Shelf data.** The list route returns title, role and date. TASK-0410 adds fields or
  waits on TASK-0279.
- **Clock default.** Round 1 drew a clock as public only where the seed or the DM says so.
  The operator's words, "public with DM option to hide", read as public unless hidden.
  TASK-0414 takes the operator's words, and checks every seed for a secret clock.
- **Whole Intents.** The variant frame showed a clicked move only. The TASK-0413 spec says
  whether a typed attack or a spell also skips the confirm.
- **Fold state.** Where it is stored, and whether it follows the player across devices.

## 8. Cards

All in RP Polish Pass (m-19), as decision-0048 (D36) rules for this round's proposals.

| Card | Holds | Depends on |
|---|---|---|
| TASK-0406 | P1-A beat card | TASK-0393 |
| TASK-0407 | P2-B banner, merged turn order, grouped targets | – |
| TASK-0408 | P3 Where panel, zone graph, room block, Open map | – |
| TASK-0409 | Folding margin panels; the margin fits | TASK-0407, TASK-0408, TASK-0415 |
| TASK-0410 | P4 shelf, New table slide-out, first-scene prompt | TASK-0279 for full data |
| TASK-0411 | P5-A icon rail, one-line header, Table menu | – |
| TASK-0412 | P6 activity row | – |
| TASK-0413 | P6 variant: a whole Intent skips the read and the confirm | – |
| TASK-0414 | Trackers public by default; a seed can hide one | – |
| TASK-0415 | P7 scene card: goal and public clocks | TASK-0414 |
| TASK-0416 | DM hides or shows a clock from the Table menu | TASK-0411, TASK-0414 |
| TASK-0417 | P7 marks and closing block | TASK-0406 |
| TASK-0418 | P8 ledger in table language | TASK-0393 |
| TASK-0419 | P1 engine half: one narration paragraph for a whole monster round | – |

**Maybes**, on the trigger register TASK-0399, each with its trigger:
- layout customisation: pin, unpin and reorder Table-menu items, and reorder margin panels;
- compass directions on the Where panel.

**Defects** from the same review: TASK-0401 to TASK-0404. D3 moved to TASK-0411; D6's
grouping and D9 moved to TASK-0407. The solo-table hold is TASK-0400.
