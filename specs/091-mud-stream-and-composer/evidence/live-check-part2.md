# Live check, spec 091 part 2 (TASK-0329, T116)

Run 2026-11-29 (INF-78, QA). Brave 1.100.59 (Chromium 158), headless, driven with playwright-core 1.63.0
(`BRAVE_BIN`, `PLAYWRIGHT_CORE`). Stack: INF-72 worktree, branch
`INF-72-task-0329-intent-pills-spec-091-part-2-addendum-no-new-number`, commit `3107524a`
(`pnpm env:up`, http://dind:6271). Script mode `greyhollow-live` (8 calls). Seeds `greyhollow-ford`
(operator seated as Tamsin) and `greyhollow-ford-reed-camp` (Tamsin + Kestrel). Viewports 1280x800 and
390x844, one isolated context each. No source change. Screenshots were taken under `/tmp/t116/shots`
(not committed; binary push is not possible through the connector).

## Results (identical at 1280 and 390 unless noted)

| Check | Result | Notes |
|---|---|---|
| Pill, plain prose | pass | "hello there": pill region empty |
| Pill, parsed | pass | `/move #causeway` shows "Move → causeway"; `/to @odo hi` shows "say_to → Brother Odo" |
| Pill, refused | pass with notes | `/bogusverb x` shows "Unknown command: /bogusverb" + detail; `/attack @` shows "That command needs more. missing target" |
| Dropdown | pass | `/` lists 42 options (`/say`, `/to`, `/me`, `/ask`, `/ooc`, `/p`, `/w`, `/do`, `/check`, `/save`, `/contest`, `/attack`, ... `/?`). ArrowDown+Enter inserts `/say `, focus stays in the input. Escape closes it. `@` lists Brother Odo, Kestrel, Tamsin Vale, DM |
| Tab | pass | `/mo` + Tab completes to `/move `. Tab on an empty line is not intercepted (focus leaves the input, WCAG 2.1.2) |
| `/?` and `?` | pass | `/?` + Enter opens the Help section and clears the line. `?` on an empty line toggles Help and is not typed |
| Way button | pass | "causeway downriver" drafts `/move #causeway`, pill "Move → causeway", focus in the input, nothing sent. Ways are `<button>`s |
| Noun expansion | pass, partial | "Kestrel" in the room description is a `button[aria-expanded]`; click expands "Rogue 1; HP 9/9; AC 14; Conditions: none", second click collapses. **Not exercised:** "Talk to" and "Attack" stubs, because they only appear for NPC/monster nouns and no seed room text names one (character nouns have none). I patched one sentence in the container's copy of `greyhollow-ford-reed-camp.json` to get a noun; no repo change |
| Layout | pass | 390: `scrollWidth` = `clientWidth` = 390; 1280: 1280 = 1280. 0 dialogs (`[role=dialog]`, `[aria-modal]`, `dialog[open]`) |

## Findings (minor, none block P6)

1. Refused pill text reads "Unknown command: /bogusverbunknown verb: /bogusverb": `words` and `detail` render as adjacent spans with no separator in the text (only a margin), so a screen reader hears them run together, and the detail repeats the words. `components/intent-pill.tsx`.
2. Pill label for `/to` is the raw kind id "say_to" (not a `KIND_LABEL` word); the dropdown hints also show raw ids: `/to say_to`, `/ask ask_dm`, `/ooc ooc`, `/p party`, `/w whisper`.
3. A bare `/` shows the red "Unknown command: /" pill while the verb dropdown is open; it is noise at that moment.
4. `/help` shows "That command needs more. missing target": correct (`/help` is the SRD Help action, `/?` is composer help), but the pill gives no hint that `/?` is the composer help.

## Not run live

- "Talk to" and "Attack" noun stubs (no NPC/monster noun reachable in the scripted seeds).
- Send of a drafted line through `routeSend` (the pill is client-only; not in T116's scope).
