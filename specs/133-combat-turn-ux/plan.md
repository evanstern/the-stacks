# Plan — spec 133
1. `view-model.ts`: derive `banner` (round, active label, pips from `p.engine.encounter.economy`) and
   `actionBar` (verbs legal now) from the projections. Pure; web does not import the engine.
2. `components/turn-banner.tsx`, `components/action-bar.tsx`; mount in `table-view.tsx` above the composer.
   The bar calls the existing `draft` (FR-019a).
3. `send.ts`: off-turn refusal for non-DM players in turn mode (FR-003); `labels.ts` supplies the words.
4. Tests: `view-model`, `send`, banner and bar markup. Wiki re-pin for touched pinned sources.
