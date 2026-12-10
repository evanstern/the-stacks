# UI and UX review of the hosted app — findings and proposal shortlist

Card: TASK-0397 (design round). Date: 2026-12-10. Reviewed build: commit 77b121d6 on the
vm-104 dev deploy (`https://vm-104.tailb3c1b6.ts.net:8443`), signed in as `operator`.

This file is the input to round 1. It records what was examined, what was found, and which
findings become prototypes. It does not choose a direction; the operator does.

Real copy for prototypes is in [evidence-stream-5ab0b173.md](evidence-stream-5ab0b173.md).

## 1. What was examined

| Surface | Route | How |
|---|---|---|
| Shell | all | sidebar, bottom nav, tab title, unknown route |
| Ask | `/ask` | empty state, one live query, citation and source pane |
| Library | `/books` | list with one imported book |
| Table list | `/play` | 15 existing tables |
| Table, live | `/play/5ab0b173…` | new table, start scene, 6 player inputs, one fight to its end |
| Table, history | `/play/6031b671…`, `/play/0106e608…`, `/play/50a81139…` | read only |
| Table panels | Party, Ledger, DM seat, Start scene, Pending proposals | opened each |
| Fixtures | `turn-mode-combat`, `dm-approvals`, `spatial-fog`, `unknown-and-invalid`, `secret-tracker`, `turn-floor`, `group-signoff` | 7 of 10, DM view; one as Player 1 |
| Debug | `/play/:id/debug` | job timeline, state, cost |
| Specimen | `/design` | component specimen |
| Settings, About | `/settings`, `/about` | read only |

**Viewports.** 1440×900 for most of the walk. 1266 wide for the last third (the pane was
resized; it is just under the 1280 target). 375×812 and 390×844 for the narrow checks.

**Themes.** Dark everywhere. Light on one table route only, by toggling `data-theme` in the
page; no setting was changed.

**Live play and spend.** One throwaway table, seed `greyhollow-ford`, solo with two AI
companions. Spend $0.64 of the $5 ceiling, over 41 model jobs. One `/ask` query; the app shows
no cost for it. The table is at rest in free mode.

**Not examined.** A second human at the table, a human DM seat, whispers, a cast spell by the
player, a reaction prompt, a downed player character on the current build, the invite flow,
and three fixtures (`talk-only`, `free-mode-action`, `commit-authority`).

## 2. Binding constraints for every prototype

From `docs/design/design-system/decision.md` (B5b), `docs/design/mud-ux/decision.md`
(Direction B, "Margin"), the card and operator memory:

- Four grounds. Parchment holds words meant to be read. Stone holds numbers and live state.
  Paper rows carry no texture.
- Type shows provenance: serif for story, sans for people and interface, mono for engine numbers.
- Double frames, lift shadow and end caps belong to room blocks and stat blocks only.
- Status is never colour alone. Entity links carry a glyph.
- Every ruling shows a why: rule, DC, engine primitive.
- WCAG AA in light and dark. 1280 px and 390 px.
- No CDN. One bundled serif.
- No modal. Panels slide out; pickers are autocomplete dropdowns.
- Real copy from the Greyhollow Ford seed and `packages/srd`.
- The stream owns the width; the right margin stays slim; the map lives in a slide-out.
- Rejected and not to return without a new operator look: Scroll layout, Split layout, Board
  layout, MUD verb grammar, triggers, draggable panes.

## 3. What works and should stay

- The room block with end caps, and narration on parchment. The page reads as a book at rest.
- Filter chips and the single stream.
- The quiet-window line (`The DM reads the table in 8 s. Keep talking to wait.`) and
  `Send — interrupts the DM`. The idea is right; the placement is easy to miss.
- Legal-action chips that shrink after the Action is spent, and the economy pips.
- Click-to-draft from a zone chip, with a plain preview (`Move → causeway`).
- Roll rows that expand to dice, modifier, total and target number.
- Ask's source pane: breadcrumb, passage on parchment, cited span marked.
- Light and dark hold together.
- Fixtures with View as and a sequence scrubber: a zero-spend bench for every state.

## 4. Findings

Source tags: **live** = table 5ab0b173, current build. **old** = table 6031b671, played before
the TASK-0354 fix; its looping prose and duplicate rows are not counted here. **fix** = a
fixture. Certainty: **seen** unless marked **unverified**.

### 4.1 The stream is fragmented by machine exhaust

- **F1 (live).** One player check writes seven rows: talk, confirm, roll, narration, then
  `Deed: … /check investigation #ferry-house`, `DM ruling: accept: …`, `Difficulty: medium`,
  `State: Anyone may act.` Four grey lines trail every beat.
- **F2 (live).** One fight opening writes seven initiative rows and then an eighth line that
  repeats the order.
- **F3 (live).** Each monster turn is its own roll row, divider, parchment block, `Reach:` line
  and `State:` line. A three-monster round is about 15 rows and three paragraphs of prose.
  Wishlist W-410 asks for one block per monster round; it is not built.
- **F4 (live).** Attack, hit and damage are split across an action card, a roll row and an HP
  line. Wishlist W-404 asks for one card; it is not built.
- **F5 (live).** While the DM narrates, facts and prose share one parchment block
  (`THE DM IS NARRATING`). On settle the block splits and reorders. The page jumps.
- **F6 (live).** Turn dividers land in the wrong place: `YOUR TURN` sits above the previous
  actor's narration; `DM'S TURN` appears twice in a row.
- **F7 (live).** 140 rows after six inputs. There is no jump-to-latest, no round marker to
  jump by, and no "new since you looked" line.

### 4.2 The player is shown engine language

- **F8 (live).** Own lines echo as slash text: `You /move #causeway`,
  `You /attack @goblin-2 with Longsword`.
- **F9 (live).** Companion action cards lead with slash text:
  `/cast healing-word @kestrel slot=1 -- Odo murmurs…`.
- **F10 (fix).** A refusal reads `Outcome: refused (D20_TERM_REQUIRED)`.
- **F11 (fix).** A turn divider reads `00000000-0000-4000-8000-000000000003'S TURN`.
- **F12 (live).** The Start scene picker shows seed slugs and test names:
  `Greyhollow Ford: the reed-camp, solo (R1 run-through Scenario A, AI companions)`.
- **F13 (live).** `Investigation 14 ✓ success at a cost` against DC 15. The band is designed
  (spec 070); the row does not say what the cost was.
- **F14 (live).** The Ledger panel is a field dump: `hp.current: none → 13`,
  `deathSaves.failures: none → 0`, raw JSON for ways and cast.

### 4.3 Combat is hard to read at a glance

- **F15 (live).** The same vitals appear in four places at once: Party panel, Life state
  panel, status strip, and the room block's party line at the top of the stream.
- **F16 (live).** The turn order is a wrapped chip list. Dead combatants stay in it, unmarked.
- **F17 (live).** The target list is alphabetical. It includes the attacker, allies, the dead,
  two non-combatants and `Snag` twice. Wishlist W-403 asks for distance order with HP word.
- **F18 (live).** Nothing says where anyone is. Zones are bare chips with no occupants and no
  "you are here". The room block does not change after a move. The zone map (W-201, ratified
  in the MUD-UX decision) is not built.
- **F19 (live).** A critical hit, a kill and the end of the fight have the same weight as any
  other line. `State: The fight is over. Anyone may act.` is the whole ending.
- **F20 (live).** The scene goal and its clock are invisible. The seed summary ("…before full
  dark") is not shown after scene start, and both trackers are DM-only.

### 4.4 Waiting is long and quiet

- **F21 (live).** Free mode: 10 s quiet window, then 5–14 s of model work, then a confirm
  click, then narration. Send to prose was 15–25 s. Wishlist W-104 asks for the mechanical
  result in under 1 s; in turn mode a slash attack does land at once.
- **F22 (live).** A clicked zone chip is a complete, typed Intent. It still waits the quiet
  window and then asks `THE DM ASKS /move #causeway  Yes / Not quite`.
- **F23 (live).** Wait states are three different small texts in three places: header
  (`Scene start queued.`), under the status strip (countdown), and the Send button label.
- **F24 (live, unverified cause).** `Tamsin Vale: roll Investigation. [Roll it]` resolved with
  no click inside about 10 s.

### 4.5 Getting to a table

- **F25 (live).** `/play` lists 15 rows that read `The Bell at Greyhollow Ford · Player · date`.
  No party, no last line, no state, no "your turn", nothing to tell them apart.
- **F26 (live).** A new table opens empty: `No scene yet`, `Nothing said yet.`,
  `You control no party character, so you cannot send a line.` The way forward is a small
  `Start scene` button, fourth of five in the header.
- **F27 (live).** Start scene is two selects and a line of text. It does not show the premise,
  the party, or who the companions are.

### 4.6 Shell and narrow screens

- **F28 (live).** The sidebar is 243 px wide for three links. At 1440 it takes 17% of the
  width on the table route, where the stream needs it.
- **F29 (live).** The table header holds up to ten controls on one line. The title truncates
  to `The Bell at Greyhollo…` at 1440 in turn mode and to `T` at 1266 and at 390.
- **F30 (live).** At 390 the stream gets about half the height in free mode and less on the
  player's turn: header is three rows, and two stone strips, the round row, the chip row, the
  composer and the bottom nav stack below. The DM view adds two more header rows.
- **F31 (live).** Panels open as a right sheet over a dimmed page at every width. Wishlist
  W-111 asks for bottom sheets at 390.
- **F32 (live).** The Party panel repeats the margin and adds only "Your character" and
  "AI companion". There is no character sheet (TASK-0282, R3).
- **F33 (live).** Settings and About are not in the bottom nav at 390 (TASK-0097).

### 4.7 Ask and Library

- **F34 (live).** Ask is one empty page until a question is typed. No example questions, no
  history (TASK-0039, Later).
- **F35 (live).** Answers show raw Markdown: `- ` bullets and `*not*`.
- **F36 (live).** Ask cannot be reached from the table without leaving the table.
- **F37 (live).** Library shows `1075h ago`, pipeline chips and
  `no embedding purpose configured`.

## 5. Three buckets

### Bucket 1 — defects. Card only; no prototype.

| # | Defect | Source | Certainty |
|---|---|---|---|
| D1 | Unknown route (`/table`) shows an unstyled `Error / Something went wrong.`; route changes flash an unstyled `Loading…` | live | seen |
| D2 | The browser tab title is empty on every route | live | seen |
| D3 | Table title truncates to one letter at 1266 and 390 (F29) | live | seen |
| D4 | `/attack @goblin-2` shows `missing target` with a target present; it cleared after ` with Longsword` was typed | live | seen; cause not established |
| D5 | The End turn chip drafts `/end` and needs Enter; the header End turn button sits beside it | live | chip seen; header button not pressed |
| D6 | Target list includes self, the dead, non-combatants and a duplicate (F17) | live | seen |
| D7 | The streaming block shows a monster's exact HP (`takes 4 (10→6 HP)`); the margin shows only `hurt` | live | seen; which one is intended is not established |
| D8 | Turn dividers out of order, doubled, or showing a raw id (F6, F11) | live, fix | seen |
| D9 | Dead combatants stay unmarked in the turn order (F16) | live | seen |
| D10 | Opening Debug in the same tab makes the player "away". After 30 s the turn passes. On this solo table the AI then played two rounds alone ($0.26). The pass is designed (spec 049); the same-tab link and the solo case are the hazard | live | seen |
| D11 | Raw Markdown in Ask answers (F35) | live | seen |
| D12 | Header panel buttons had no accessible name in the accessibility tree | live | unverified; one read |
| D13 | NPC speech is bold in some narration blocks and grey italic in others | live | seen |
| D14 | Library copy: `1075h ago`, `no embedding purpose configured` (F37) | live | seen |
| D15 | Settings and About missing from the 390 nav | live | seen; TASK-0097 holds it |
| D16 | Debug page showed `seq 0 / No jobs yet` on first paint of a long table | old | unverified; likely load timing |

D10 needs an operator ruling before it is carded: a new-tab link is a web fix; holding a solo
table instead of passing changes the turn-floor contract.

### Bucket 2 — already decided or already carded. Point at the card; no new choice.

| Finding | Where it lives |
|---|---|
| Roll row "why" with a rule citation; one shared renderer (F13) | TASK-0393 (RP) |
| Intent pill wording (F8, F9 in part) | TASK-0372 (RP) |
| Entity links for spells, conditions, rules (F36 in part) | TASK-0391 (RP) |
| Narrow-screen nav (F33) | TASK-0097 (RP) |
| Character sheet as an action surface (F32) | TASK-0282 (R3), W-301, W-302 |
| Onboarding and account recovery | TASK-0285 (R3) |
| DM console and proposal rows | TASK-0284 (R3), W-801 |
| Ask history | TASK-0039 (Later) |
| Library management | TASK-0038 (Later) |
| Operator Stop button | TASK-0376 (R1) |

RP is milestone m-19 from the board rework; it exists once PR #247 merges.

### Bucket 3 — needs the operator's choice. These become round-1 prototypes.

Each prototype shows the same content: rows 8–15 (a check), rows 22–46 (fight opening and one
turn each), rows 47–61 (a monster round) and the refusal from the `turn-mode-combat` fixture
(`refused (D20_TERM_REQUIRED)`), at 1280 and 390, light and dark.

| # | Proposal | Thesis | Risk | Lands on | Options to show |
|---|---|---|---|---|---|
| P1 | **Beats, not rows** | A turn is one unit: who did what, what the dice said, what changed, then the prose. Machine lines fold into the beat's why. A monster round is one beat. Initiative is one row. | Folding can hide the why the design system requires; the streaming block must settle in place with no jump. | W-404, W-410, TASK-0393, TASK-0372; RP | A: beat card (stone header, parchment body). B: ledger gutter (mono facts in a slim left column beside the prose). C: prose first (facts as inline stone chips under the paragraph). |
| P2 | **Turn banner and targeting** | Combat state belongs in one place: a banner with round, whose turn, economy pips and your HP; an initiative track that marks the dead; a target list ordered by reach, foes first, with HP word. The status strip and the duplicate panels go. | The banner costs height at 390; the engine must expose reach order to the picker. | W-401, W-402, W-403, W-407; RP | A: banner under the header with a horizontal track. B: banner docked on the composer, track in the margin. |
| P3 | **Where am I** | The Zones panel becomes a small zone graph: each zone names who is in it, yours is marked, a click drafts a move. The full map opens in the slide-out already ratified. The room block re-issues when the party moves. | Per-viewer fog must hold (TASK-0340); a graph of seven zones must stay legible in a 240 px margin. | W-108, W-201; MUD-UX decision; RP | One direction. |
| P4 | **Table shelf and first scene** | `/play` is a shelf of table cards: scene, party, last line, state, "your turn". Creating a table and starting a scene is one slide-out with seed cards that show premise, seats and companions. An empty table says what to do in the stream. | Card state needs table metadata the list route may not return; test seeds need a label, not a place on the player's shelf. | W-1101, TASK-0285, TASK-0279; RP for the web half | One direction. |
| P5 | **Shell diet** | On the table route the sidebar is an icon rail and the header is one line: title, mode, one table menu. Panels are bottom sheets at 390. The title never truncates. | A rail hides labels; one menu adds a click for the DM's five controls. | TASK-0097, W-111; RP | A: icon rail. B: no sidebar on the table route, with a back link. |
| P6 | **Waiting made legible** | One activity row at the tail of the stream says what the DM is doing (reading → ruling → rolling → narrating) and counts the quiet window. Facts land first and stay put; prose streams into its final block. A typed Intent from a click may skip the quiet window and the confirm. | Skipping the window or the confirm changes the table-read contract (spec 066, W-106) and needs its own ruling; show it as a marked variant. | W-104, W-106; RP for the row, contract change carded apart | One direction, with the skip as a variant. |
| P7 | **Goal, clock and endings** | The margin carries a scene card: the goal in one line and any clock the DM has made public. A crit, a kill and the end of a fight get a mark of their own. The fight ends with a closing block: who fell, what it cost. | Trackers are DM-only today; a public clock is a seed and visibility change, and a wrong default spoils secrets. | W-802, W-408, W-407; web half RP, tracker visibility R2 or R3 | One direction. |
| P8 | **Ledger for people** | The Ledger panel lists rolls and changes in table language: `Kestrel HP 9 → 4 · Dagger · Goblin by the fire · round 1`, filterable by actor and kind, each row linking to its beat. | Two renderers drift unless it shares TASK-0393's renderer. | TASK-0393; RP | One direction. |

P1 and P2 carry the most weight: they change what the player looks at on every turn. P6's
skip and P7's public clock are the two items that reach past the web app.

## 6. What round 1 asks of the operator

For each of P1–P8: accept, reject or change. For P1, P2 and P5: which option. For D10 and the
two contract variants (P6 skip, P7 public clock): a ruling on whether to card the engine half.

Each accepted proposal gets its own board card on the ladder (AC5); the card departs from
design-rounds Phase 5 in that way, as its notes record.
