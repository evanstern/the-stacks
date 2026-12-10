# TASK-0389 design system — research (2026-12-09)

Three inputs ground round 1: the app as built, comparable products (VTTs, AI-DM tools, MUD clients,
text games), and D&D Beyond's sourcebook reader as the look-and-feel reference for books and
citations. Claims marked [forum] or [vendor] are self-reported.

## 1. The app as built (main at 8c3e34cb)

Surfaces: sign-in and invite redeem; shell (sidebar `w-60`/`w-16`, bottom tab bar at `narrow:` ≤700px);
**Ask** (chat + source pane, streaming / done / refused / stopped / interrupted states, `[n]` citation
buttons); **Library** `/books` (dropzone, upload card, status pills Ready / Ingesting · stage / Failed /
Search-only, extract → parse → store → embed stepper); **Table** landing; **Play** `/play/:id`
(the MUD stream); fixtures; operator debug view (3-column job / event / state); About (SRD 5.2.1
attribution); Settings (theme radios, invites).

Play stream row kinds (`apps/web/app/play/stream.ts`): `room`, `roll` (collapsed `<details>`),
`rules`, `reaction` (timer offer), `rollRequest`, `talk` (IC / Table talk / Asks the DM / whisper chips),
`aside` (DM aside), `confirm`, `intent`, `floor`, `narration-stream`, `narration`, `action`
(Declared / Discussed / Committed / Resolved / Withdrawn). Chrome: table header with presence,
mode badge, floor controls, connection text; turn banner with Action/Bonus pips; Margin (party
vitals, turn order, conditions); mini-strip and status strip; quiet ring (8 segments); composer
(speaker select, `/` `@` autocomplete, `((` OOC, intent pill preview, history); action bar.

Visual language today: the **Daylight** palette (teal `#0f6f63` / `#4fd1c0`, neutral greys,
`ok` / `proc` / `destructive` status pairs, `ring` `#1a5fb4` / `#8ec2ff`), `--radius .625rem`,
system-ui and ui-monospace stacks, no spacing tokens, mostly `text-sm`/`text-xs`, hand-drawn SVG
icons, five shadcn primitives (button, card, input, label, sheet). Prefs: theme and sidebar only.

Citations exist in Ask only: `{n, book, section[], quote, passage{kind: heading|prose|list|table|statBlock|sidebar, text}, quoteInPassage}`. No page numbers — location is book + section breadcrumb.

## 2. Binding constraints

- No modals (`no-dialog.test.mjs`); slide-out panel component only (`components/panel.tsx`).
- Contrast: WCAG AA in all token blocks (`contrast.test.mjs`); status never colour alone (constitution IX).
- 1280px and 390px; one `narrow:` breakpoint; keyboard-reachable; screen-reader parity — every fact in the margin or map is also text in the stream.
- **No CDN, no webfont, the system-ui stack** (chat-ui decision, "Constitution IX" line; frontend-stack runbook AC #5). A direction wanting bundled font files must raise it as a ruling.
- Every ruling shows a "why": rule cited, DC, engine primitive (IX). Library claims carry book, section and quote span (X).
- No proprietary content; DDB is a vocabulary reference only, never its brand, faces or assets (XI).
- Light and dark from the start; dark block byte-identical across media query and `[data-theme]`.

## 3. Comparable products

- **Foundry VTT** — explicit IC / OOC / emote / whisper; OOC outlined in player colour; rolls expand to dice on click; combat tracker shows now + next. https://foundryvtt.com/article/chat/ · https://foundryvtt.com/article/combat/
- **Roll20** — roll templates as styled cards; [forum] crit green, fumble red. https://wiki.roll20.net/Rolltemplate
- **D&D Beyond Game Log / Maps** — total first, detail on expand; initiative as portrait flags; [forum] complaints: sidebar eats a third of the sheet, 8–12 s dice theatre, no session sectioning. https://www.dndbeyond.com/changelog/937-share-your-dice-rolls-digital-dice-open-beta
- **Owlbear Rodeo** — shrink the interface so content draws the eye; motion designed, short. https://blog.owlbear.rodeo/designing-for-fun/
- **Friends & Fables** [vendor] — auto-scroll stops at the top of a long message. https://fables.gg/patch-notes/narration-114-new-dice-roller-quest-tags
- **AI Dungeon** — typed composer modes (Do / Say / Story / See). https://help.aidungeon.com/faq/say-mode
- **Mudlet / MUSHclient** — room name + exits + prompt is the mapper's anchor; chat capture into tabs against combat spam; combat condensed to per-target sums. https://wiki.mudlet.org/w/Manual:Mapper · https://github.com/demonnic/EMCO
- **MUME** — ~50 semantic colour fields (room-desc, exits, say, damage, prompt…). https://mume.org/help/ansi
- **Achaea / Nexus** — the prompt line is the HUD. https://www.achaea.com/game-help?id=112
- **Evennia** — server-tagged message types routed to panes. https://www.evennia.com/docs/1.x/Components/Webclient.html
- **Fallen London** — storylet cards; stakes (stat, difficulty) shown before commit. https://fallenlondon.wiki/wiki/Storylets
- **80 Days** — two or three paragraphs per beat. https://www.gamedeveloper.com/design/how-to-remove-the-frustration-of-reading-in-games

Lessons: a closed message-type vocabulary styled by token; mechanics as compact cards apart from
prose; total first, dice on expand; outcome colour plus a word or glyph; status strip as the HUD;
the zone graph has MUD-mapper precedent; never yank scroll mid-read; show stakes (DC, modifier)
before commit.

## 4. D&D Beyond sourcebook reader (vocabulary, fetched CSS 2026-12-09)

Sources: https://www.dndbeyond.com/sources/dnd/free-rules/playing-the-game ·
https://www.dndbeyond.com/spells/2618887-fireball · compendium and skin CSS ·
Homebrewery PHB theme https://github.com/naturalcrit/homebrewery/blob/master/themes/V3/5ePHB/style.less

- Web reader body is sans (Roboto 16/30); book faces are layered per book through a CSS hook. Print 5e splits **serif for prose, sans for reference** (tables, sidebars, stat blocks).
- **Heading rule** is the signature: a full-measure bar under h1–h3 stepping 3 / 2 / 1 px.
- **Three callouts told apart by frame:** rules sidebar (tinted fill, heavy top and bottom rules, uppercase title), read-aloud (framed box), quote (side rules only).
- **Rule-term links colour-coded by entity type** (spell, condition, action/skill, rule, item, monster, sense), hover tooltip, deep anchor per h2/h3.
- **Stat blocks:** label/value grids, uppercase micro-labels, red dividers, ability score vs modifier in two tones, double-line frame.
- Detail pages carry a source line ("Book, pg. N"); breadcrumbs Home › Sources › Book › Chapter.
- No compendium dark mode — a gap to beat.

Takeaways for an original take: own serif/sans pairing (never Mrs Eaves, Scala, Bookmania, Tiamat);
one game-data red distinct from link colour; entity-type hues each with a glyph; parchment as a
tint, never a texture; 65–75ch measure; dark mode designed, not inverted.

## 5. D&D Beyond parchment, measured live (2026-12-09, after round 2)

The operator found round 2's flat tints did not read as parchment and asked for something closer
to D&D Beyond. Measured with computed styles on the 2024 Basic Rules pages
(https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game and …/creature-stat-blocks) and
the compendium CSS:

- **Parchment is mostly texture, not colour.** The site body is `#f9f9f9` plus a repeating
  `background_texture.png` and per-book edge art (`compendium-phb-2k.png`). Read-aloud, rules-text
  and quote boxes in older books are `border-image` PNGs with `fill`, so the image paints both the
  frame and the mottled interior. Older stat blocks are `#fefcef` plus `mm_statbg_sm.jpg`.
- **The text column itself stays near-white.** Parchment appears as *objects on the page*, not as
  the page.
- **2024 rules sidebar:** solid warm tan `#ebd6c1`, heavy dark top and bottom rules with ornament
  end caps, lifted by `filter: drop-shadow(0 5px 8px #ccc)`.
- **2024 stat block:** warm stone `#f6f3ee`, `1px #a7a3a0` border plus an inset outline at
  `-4px` (a double frame), `8px` radius, `box-shadow: 0 5px 8px #aaa`. Section headers carry a
  `2px #7a3c2f` oxblood underline. Ability table cells are tinted `#ede6d9` / `#ded4cc` /
  `#d8dad1` / `#d0caca`.

What round 2 lacked, in order of effect: **lift** (the drop shadow; Ledger had banned shadows),
**the frame** (double rule or heavy top and bottom rules), **a warmer, pinker tan** for sidebars,
**tinted table cells**, and **grain**.

Grain without an image file: an inline SVG `feTurbulence` noise as a `data:` URI background at low
opacity is self-contained (no network, no asset, no CDN), so it stays inside constitution XII and
the no-external-resources rule. Colours here are measured for reference; our tokens stay our own.
