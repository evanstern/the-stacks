import type { LifeRow } from "../life-state.ts";
import { type PartyRow, vitals } from "../party.ts";
import type { ModeView } from "../view-model.ts";
import { TurnOrder } from "./turn-order.tsx";

const TONE: Record<LifeRow["tone"], string> = {
  ok: "text-muted-foreground",
  stable: "text-amber-600",
  down: "text-orange-600",
  dead: "text-red-600 line-through",
};

export interface ConditionLine {
  name: string;
  text: string;
}

/**
 * The right margin (specs/090-table-margin, plan D4): party vitals, turn order and conditions.
 * Hidden at `narrow:`, where the mini-strip carries the same facts. Holds no state.
 */
export function Margin({
  party,
  mode,
  conditions,
  life = [],
  zones = [],
  draft,
}: {
  party: readonly PartyRow[];
  mode: ModeView;
  /** Combatants that carry at least one condition. */
  conditions: readonly ConditionLine[];
  /** Life state per combatant (spec 134 FR-004). */
  life?: readonly LifeRow[];
  /** Revealed zones; a chip drafts a move (spec 134 FR-005). */
  zones?: readonly { id: string; name: string }[];
  draft?: (seed: string) => void;
}) {
  return (
    <aside
      aria-label="Table state"
      className="flex w-60 shrink-0 flex-col gap-2.5 overflow-y-auto p-3 text-sm narrow:hidden"
    >
      <section className="stone">
        <h3 className="section-heading mb-1 font-semibold">Party</h3>
        {party.length === 0 ? (
          <p className="text-muted-foreground">No party yet.</p>
        ) : (
          <ul className="flex flex-col gap-1.5">
            {party.map((row) => (
              <li key={row.characterId}>
                <span className="font-medium">{row.name}</span>
                <p className="font-mono tabular-nums text-xs text-muted-foreground">
                  {vitals(row)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="stone">
        {mode.mode === "turn" && mode.order.length > 0 ? (
          <>
            <h3 className="section-heading mb-1 font-semibold">Turn order</h3>
            <TurnOrder order={mode.order} label="Turn order" embedded />
          </>
        ) : (
          <p className="text-muted-foreground">Not in combat.</p>
        )}
      </section>
      {life.length > 0 && (
        <section className="stone">
          <h3 className="section-heading mb-1 font-semibold">Life state</h3>
          <ul className="flex flex-col gap-1">
            {life.map((r) => (
              <li key={r.id} data-tone={r.tone} className={TONE[r.tone]}>
                {r.name}: <span className="font-medium">{r.word}</span>
                {r.saves !== null && ` (${r.saves})`}
              </li>
            ))}
          </ul>
        </section>
      )}
      {zones.length > 0 && (
        <section className="stone">
          <h3 className="section-heading mb-1 font-semibold">Zones</h3>
          <ul className="flex flex-wrap gap-1">
            {zones.map((z) => (
              <li key={z.id}>
                <button
                  type="button"
                  data-zone={z.id}
                  disabled={!draft}
                  onClick={() => draft?.(`/move #${z.id}`)}
                  className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs hover:bg-accent disabled:opacity-50"
                >
                  {z.name}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="stone">
        <h3 className="section-heading mb-1 font-semibold">Conditions</h3>
        {conditions.length === 0 ? (
          <p className="text-muted-foreground">Conditions: none.</p>
        ) : (
          <ul className="flex flex-col gap-1">
            {conditions.map((c) => (
              <li key={c.name} className="text-muted-foreground">
                {c.name}: {c.text}
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  );
}
