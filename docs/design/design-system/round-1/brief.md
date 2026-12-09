# TASK-0389 design round 1 — brief

Inputs: `../research.md` (app inventory, VTT/MUD research, D&D Beyond vocabulary), the MUD-UX
decision (`docs/design/mud-ux/decision.md`) and the chat-ui decision (`docs/design/chat-ui/decision.md`).

## The axis

**How much "book" shows through the table.** Layout, states, copy and markup are held constant.
Only the stylesheet changes between options: palette, type, surfaces, rules and frames.

| Option | File | Thesis | Risk |
|---|---|---|---|
| A — Daylight | `a-daylight.html` | Keep today's Daylight palette and system sans. Add only what is missing: entity-type rule links, a citation marker, and stat-block and table treatments for Ask. The "change least" bound. | The table and the books look like the same generic app. Nothing says tabletop RPG, and narration and mechanics share one voice. |
| B — Ledger | `b-ledger.html` | Type encodes provenance. Serif is the story (the DM and book prose). Sans is people and the interface. Mono is the engine's numbers. Book furniture (heading rules, framed callouts, stat blocks) appears only where a book is quoted. Warm paper neutrals with an oxblood rule colour and ink-blue for interaction. | It needs three families held with discipline. It depends on system serif stacks, which vary by OS (see the floor toggle). |
| C — Folio | `c-folio.html` | The whole app is a sourcebook. It uses a parchment tint and serif everywhere. Headings are small caps over stepped red rules. Narration is boxed read-aloud text, room blocks are sidebars, and rolls read like stat-block lines. The "too far" bound. | It is skeuomorphic and dense chrome. It risks reading as a D&D Beyond imitation, and it is the most dependent on font quality. Its warm tints compete with entity-link hues. |

**This round reopens Daylight.** Daylight was ratified in the chat-ui decision (2026-09-29) and
required again by mud-ux (2026-11-04). The violet "Nightshift" palette was rejected then and is not
reconsidered. Option A keeps Daylight, so "change less" is a selectable answer.

## Binding constraints (every option)

- **No modals.** Never use `<dialog>`, `showModal` or a centred overlay with a backdrop. Use slide-out panels, inline expansion or autocomplete dropdowns.
- **Self-contained HTML.** No external fonts, scripts, images or CDNs. Use system font stacks only: no CDN and no webfont (chat-ui decision, constitution IX).
- **Two themes.** Support light and dark through `prefers-color-scheme` plus a `[data-theme]` override.
- **Exact token values.** Use the values in `palettes.json` exactly. `contrast-check.py palettes.json` passes with zero failures; do not change any value.
- **Status is never colour alone.** Every status carries a word. Every entity link carries a glyph.
- **Width.** Pages work at 1280px and at 390px. The single breakpoint is `max-width: 700px`.
- **Keyboard and focus.** Every control is reachable by keyboard. The focus ring is `outline: 3px solid var(--ring); outline-offset: 2px`.
- **Real copy only.** Use the copy below verbatim and never write lorem. Book text comes from `packages/srd/data` (SRD 5.2.1, CC-BY-4.0). Never use D&D Beyond text, faces, colours or assets.
- **Citations.** Ask citations carry a book and a section breadcrumb. SRD passages may show their page, because the SRD data has one.

## One skeleton, three stylesheets

- `a-daylight.html` is built first. Its `<body>` markup is **the skeleton**: semantic class names, every state, and all copy.
- `b-ledger.html` and `c-folio.html` copy that `<body>` byte for byte. Two parts may differ:
  - the `<style>` element;
  - the text of the banner's thesis and risk, inside `<p class="thesis">` and `<p class="risk">`.
- The orchestrator diffs the bodies and rejects any other difference.
- Style only through classes and custom properties. Never put inline `style=` in the skeleton.

### Page chrome (identical in all three options)

The header shows:
- the option name;
- the thesis and risk;
- a state switcher: a row of buttons, `aria-pressed`;
- a **Theme** toggle: System, Light or Dark;
- a **Font floor** toggle. It sets `data-floor` on `<html>`, which forces `--font-serif: serif` and `--font-sans: sans-serif`, so the operator sees the worst-case fallback.

The page reads and writes the hash, in the form `#state=N&theme=light|dark&floor=1`, so screenshots are scriptable. A small inline script switches states by toggling `hidden` on elements that carry `data-s="…"`.

## Tokens per option

Colours come from `palettes.json`. Map them to custom properties of the same name:
`--bg --surface --sunk --ink --muted --link --accent --accent-fill --on-accent --ok --proc --danger --ring --input`, plus the entity hues `--spell --condition --action --rule --item --monster`.

Each option adds a `--border`:

| Option | Light | Dark |
|---|---|---|
| A | `#d7dbe0` | `#343b3f` |
| B | `#dcd5c8` | `#38332c` |
| C | `#d6c9ad` | `#3d352b` |

It also adds tinted status surfaces:
- **A** reuses the Daylight values: `ok-surface` `#e3f3e8`/`#1c3327`, `proc-surface` `#fbeecb`/`#3a2f14`, `danger-surface` `#fbe7e2`/`#3a1f1a`, `mark` `#cfeee7`/`#2c4a44`.
- **B and C** use the same three status surfaces. Their `mark` is `#f3e3b5`/`#4a3d1c`.

### Type stacks

| | A — Daylight | B — Ledger | C — Folio |
|---|---|---|---|
| `--font-serif` | (unused) | `ui-serif, "Iowan Old Style", Charter, "Bitstream Charter", Cambria, Georgia, serif` | same as B |
| `--font-sans` | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | same as A | same as A |
| `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | same | same |
| Narration and book prose | sans 15px/1.5 | serif 16.5px/1.6, max 68ch | serif 16.5px/1.65, max 66ch |
| UI, people, talk | sans 15px/1.5 | sans 14.5px/1.45 | serif 15px/1.5 |
| Engine numbers (totals, dice, HP, AC) | mono 13px | mono 13px, `tabular-nums` | serif with `font-variant-numeric: lining-nums tabular-nums` |
| Section headings (room name, panel titles, passage titles) | sans 600 | sans 600, `font-variant-caps: all-small-caps`, letter-spacing .06em | serif 600, `all-small-caps`, letter-spacing .08em, colour `--accent` |
| Heading rule (under h1/h2/h3 of book surfaces and room names) | none | 2px / 1px / 1px `--accent` | 3px / 2px / 1px `--accent` |
| `--radius` | `.625rem` | `4px` | `2px` |
| Shadows | Daylight's existing shadow (dropdowns only) | none; hairline borders | none; double-rule frames (`border` + `outline: 1px solid var(--border); outline-offset: -4px`) |

## Element treatments (what differs per option)

| Element | A — Daylight | B — Ledger | C — Folio |
|---|---|---|---|
| Room block | Card, 3px top border `--accent`, mono heading in `--accent` | `--surface`, hairline border; small-caps heading over a 2px rule; ways on in sans | Rules-sidebar frame: `--sunk` fill, 3px top and bottom `--ink` rules, 1px side rules `--border`; small-caps heading |
| DM narration | `proc-surface` fill, 3px left border `--proc` (as built today) | Plain prose on `--bg` in serif, no box; a "DM" margin label in sans 12px `--muted` | Read-aloud box: `--surface` fill, double-rule frame, serif |
| Player in character | Card, 3px left `--accent` | Sans; speaker bold; the line in serif italic quotes | Serif; speaker in small caps |
| Table talk (OOC) | Italic `--muted`, dashed border | Sans `--muted`, no box, a "table talk" chip | Serif italic `--muted`, 1px side rules only (the quote-box frame) |
| DM aside | Muted, left border | Sans 13.5px `--muted`, left hairline | Serif 14px italic `--muted`, small-caps "aside" label |
| Confirm row | 2px `--ring` border, header band in `--ring` | 1px `--ink` border, header in small caps on `--sunk` | Double-rule frame, header in small caps `--accent` |
| Roll row, collapsed | One line; mono total | One line; sans label, mono total, outcome word | One line set like a stat-block line: small-caps label, serif lining numerals |
| Roll row, expanded ("why") | Muted list | Label/value grid with uppercase 11px sans micro-labels, 1px `--accent` rule above | Same grid, 2px `--accent` dividers above and below (stat-block style) |
| Entity link | Colour hue + glyph, dotted underline | Same | Same, with hues taken from C's palette |
| Citation marker `[n]` | Bordered chip in `--link` | Superscript numeral in `--accent`, no box; `aria-label` as built | Superscript numeral plus a small "§" in `--accent` |
| Noun expansion (Snag) | Bordered card in `--proc` | Mini stat block: name, meta line in italic, a label/value grid, 1px `--accent` rules | Full mini stat block: double frame, 2px `--accent` dividers, ability grid with score and modifier in two tones (`--surface` and `--sunk`) |
| Initiative | Ordered list, current in bold `--accent` | Horizontal strip of name tags: current tag filled `--accent-fill` with `--on-accent` text, plus "now" and "next" words | Ledger table: two columns (Order, Name), current row `--sunk` with "now" |
| Margin, status strip | `--sunk`, mono values | `--surface`, sans labels, mono values | `--sunk`, small-caps labels, serif numerals |
| Composer | Today's input and Send `--accent-fill` | Hairline input; Send in `--accent-fill` with `--on-accent` | Input with bottom rule only; Send in `--accent-fill` with `--on-accent` |
| Ask source pane | Card; quote in `<mark>` | Book page: small-caps breadcrumb, h2 with rule, serif prose, `<mark>` in `--mark` | Same as B with C's rules and frames |
| Tables (passage kind `table`) | Plain striped | Sans 13.5px, header small caps, 1px rules, rows striped with `--sunk` | Sans 13.5px, header small caps in `--accent`, striped `--sunk` |
| Library pills | As built: ok, proc and danger surfaces with words | Same words, square 4px corners | Same words, small caps, 2px corners |

### Entity glyphs (all options)

The glyph sits before the link text and is `aria-hidden`; the link text carries the meaning.

| Entity | Glyph |
|---|---|
| spell | ✦ |
| condition | ◐ |
| action/skill | ➤ |
| rule | § |
| item | ⚒ |
| monster | ☠ |

## Cast and copy (seed `greyhollow-ford-duo`, from the mud-ux round)

**Cast**
- Viewer: **Kestrel** (Rogue, you, HP 9/9, AC 14).
- **Tamsin Vale** (Fighter, human, HP 13/13, AC 16).
- **Brother Odo** (Cleric, AI, HP 10/10, AC 16, 1st-level slots ×2).
- **Wenna Marsh**, the ferry keeper.
- **Snag**, the goblin boss.

**Copy**
- Room: **Greyhollow Ford ferry-house** — "A slate-roofed ferry-house on stilts above a brown, fast river. Its bell rope hangs cut a yard above the floor." Ways on: ladder to the loft · causeway downriver · ferry.
- Narration: "The party reaches Greyhollow Ford as the light goes amber. The ferry is chained, the ferry-house door hangs open, and the bell that should have rung for them is silent."

## States (same order, same copy, every option)

### 1. Arrival
- Shows the room block, the narration above, the status strip ("Kestrel · HP 9/9 · AC 14 · Conditions: none · Turn: free play"), and the margin with the party.

### 2. Talk + noun
- Tamsin, in character: "Wenna? We heard the bell's gone quiet. We're here to help."
- Table talk from Kestrel: "brb, getting tea".
- DM narration: "Wenna jerks her chin at the smoke rising from the reeds downriver. “That's Snag's lot. They took the clapper off my bell, by the old water.”" Snag is a monster entity link (☠).
- The link is expanded. It shows a mini stat block:
  - "Snag — Goblin Boss";
  - meta line "Small Fey (Goblinoid), Chaotic Neutral";
  - AC 17 · HP 21 (6d6) · Speed 30 ft.;
  - ability grid STR 10 +0, DEX 15 +2, CON 10 +0, INT 10 +0, WIS 8 −1, CHA 10 +0;
  - "Carries a bell clapper on a thong.";
  - source line "SRD 5.2.1 · Monsters A–Z · p. 290".

### 3. Confirm + roll
- DM confirm row: "Kestrel climbs the ladder to the loft, quietly — Stealth. Is this right?", with 👍 Yes and Not quite.
- Then "✓ Confirmed by Kestrel."
- Then the roll row, collapsed: "Kestrel — Stealth 17 · Check passed".
- Then a DM aside: "Wenna's line keeps her eyes on the door, not the ladder."
- Then Wenna, in the DM voice: "Who's asking? …Three of you. Fine. Come up slow."

### 4. Combat
- Room block: **The reed-camp** — "A mud island thirty feet across, ringed by reeds; the fire gives half cover to anyone behind it." Ways on: back along the causeway · into the reeds. "half cover" is a rule entity link (§).
- Initiative: Kestrel (now) › Snag (next) › Tamsin › Goblin lookout › Brother Odo › Goblin with a pot-helm › Goblin by the fire.
- Turn banner: "Round 1 · Kestrel's turn · Action ○ · Bonus ○ · Move 30 ft".
- The roll row is **expanded**:
  - Line: "Kestrel — Shortbow vs Goblin lookout · 19 · Hit".
  - Why grid:
    - Attack: d20 (14) + 5 = 19
    - Bonus: DEX +3, Proficiency +2
    - Target: AC 15 (Goblin Warrior) · no cover
    - Damage: 1d6 (4) + 3 = 7 Piercing
    - Rule: Ranged attack roll ⟶ citation chip [1] "SRD 5.2.1 › Weapons › Shortbow, p. 91"
    - Engine: `attack.ranged` ⟶ `damage.apply`

### 5. Interrupted + refusal (table)
- Narration row, partial: "Snag hisses something in Goblin and the lookout drops—". It is marked **Interrupted**, with "The DM stopped mid-narration." and a Retry button.
- Composer intent-pill refusal, `role=alert`: "Can't do that yet: it isn't your turn. Kestrel acts after Snag."

### 6. Ask · prose citation
- Question (operator): "Does the fire give the goblins cover against my shortbow?"
- Answer, in streamed-done state:
  - "Yes — half cover, if the fire is between you and the goblin. Half cover gives +2 to AC and Dexterity saving throws [1]. Cover counts only when the attack comes from the far side of the obstacle [2]. Degrees don't stack; only the most protective applies [2]."
  - [1] → the table passage; [2] → the prose passage.
- Source pane, open on [2]:
  - breadcrumb "SRD 5.2.1 › Playing the Game › Combat › Cover · p. 15", with passage kind "prose";
  - h2 "Cover";
  - both Cover paragraphs, with the quoted span "A target can benefit from cover only when an attack or other effect originates on the opposite side of the cover." in `<mark>`.

### 7. Ask · table and stat block
- The source pane is open on [1], the Cover table. Use three rows; the SRD data splits the Three-Quarters row in two, so merge it:

  | Degree | Benefit to Target | Offered By … |
  |---|---|---|
  | Half | +2 bonus to AC and Dexterity saving throws | Another creature or an object that covers at least half of the target |
  | Three-Quarters | +5 bonus to AC and Dexterity saving throws | An object that covers at least three-quarters of the target |
  | Total | Can't be targeted directly | An object that covers the whole target |

  The "Half" row is in `<mark>`.
- Below it, a second pane section shows a `statBlock` passage: Goblin Boss, in full.
  - Actions: Multiattack, Scimitar, Shortbow.
  - Bonus action: Nimble Escape.
  - Reaction: Redirect Attack.
  - Use exact text from `packages/srd/data/monster.json` id `goblin-boss`.

### 8. Ask · refused + interrupted
- Refused: question "What's the goblin boss's lair action?", answered by a calm status box: "Nothing in your library covers this. Try rephrasing, or import the book it's from."
- Interrupted: answer partial "A Goblin Boss can use Nimble Escape to Disengage or", marked Interrupted, with "Connection lost." and Retry.

### 9. Library
- Title "Library", subtitle "Rulebooks you've imported. Only you can see them."
- Three rows:
  - "SRD 5.2.1" — Ready.
  - "Player's Handbook (2024)" — Ingesting · embed; the stepper shows extract ✓ parse ✓ store ✓ embed (current).
  - "Homebrew — The Old Water" — Failed; error "Couldn't parse page 12."
- The entity legend: one link of each of the six entity types with its glyph — Guiding Bolt (spell), Prone (condition), Hide (action), Cover (rule), Shortbow (item), Goblin Boss (monster).

### 10. 390px
- No separate state. Every state reflows at 390px:
  - the margin hides;
  - a mini-strip shows "Kestrel 9/9 · Tamsin 13/13 · Odo 10/10 · Order: Kestrel › Snag › …";
  - the Ask source pane stacks under the answer, with a "Back to answer" link.

## Delivery

- Write the files in `docs/design/design-system/round-1/`:
  - `a-daylight.html`, `b-ledger.html`, `c-folio.html`, `index.html`.
  - `index.html` holds the axis table, thesis and risk, links, the Daylight-reopened note and the open questions below.
- Do not commit. Do not run `git push`; GitHub writes go only through the connector. Write files only. The orchestrator commits.
- Take screenshots with headless **Brave** (`/Applications/Brave Browser.app/Contents/MacOS/Brave Browser`), not Chrome. Save them to `round-1/shots/<option>-s<state>-<w>-<theme>[-floor].png`. Take:
  - states 2, 4, 6 and 7 at 1280 light;
  - states 4 and 6 at 1280 dark;
  - states 4 and 6 at 390 light;
  - states 2 and 6 at 1280 light with the floor on.

## Open questions for the operator

- **OQ1 — Bundled fonts.** Should the app ship self-hosted OFL font files from its own container? That means no CDN, but it does amend the "no webfont" line. It would make B and C look the same on every OS. The floor toggle shows the cost of not doing it.
- **OQ2 — Entity colour coding.** Is coding rule links by entity type (six hues plus glyphs) worth its palette cost, or should one link colour plus a glyph do?
- **OQ3 — Book themes.** Should imported books get per-book theming hooks (rule colour, display face), as the D&D Beyond research suggests, or one house style for all books?
