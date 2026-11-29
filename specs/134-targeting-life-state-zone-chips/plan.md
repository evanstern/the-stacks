# Plan — spec 134
1. `play/glossary.ts`: extend `GlossaryEntry` with optional `band` and `hpWord`; `completions()` sorts `@` by band then label; `Completion` gains `note` (HP word, out-of-reach). Band comes from `@the-stacks/space` `band()` over `p.spatial` placements.
2. `play/life-state.ts` (new, pure): `hpWord`, `lifeLabel`, margin rows incl. conditions with duration and death saves.
3. `components/margin.tsx`: life-state section and zone chips; chips call the `draft(seed)` handed down from the table view (091 OQ-A9).
4. `components/composer.tsx`: render `note` in listbox options (the options already have role=option).
5. Tests alongside `test/play/{glossary,margin,composer}`; wiki re-pin (`play-route`, `scene-panels`, `party-panel`, `chat-ui` as touched).
Sequencing: lands after TASK-0275 (PR #231) merges; same composer/table hotspot.
